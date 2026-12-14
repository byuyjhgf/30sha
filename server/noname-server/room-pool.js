#!/usr/bin/env node
/**
 * 房间内核池（按需启动，不再常驻 3 间）
 *
 * 设计目标：
 *  1. 不预先开房。只有真的有房间需要服务端内核时才开 target，空闲时连 chromium 都不启动。
 *  2. 容量按内存动态计算：MemAvailable 低于 800MB 视为满房，不再接新房。
 *  3. 旧房自动清理：没人、房主也长时间不在的房间直接关闭并从房间服务删除。
 *
 * 对外 HTTP（127.0.0.1:9445）：
 *   GET  /stats            -> {rooms, memAvailableMB, capacity, browser}
 *   POST /open  {roomId,num,mode}
 *   POST /close {roomId}
 */
const { spawn } = require("child_process");
const http = require("http");
const fs = require("fs");
const WebSocket = require("ws");

const CDP_PORT = parseInt(process.env.CDP_PORT || "9444", 10);
const API_PORT = parseInt(process.env.POOL_PORT || "9445", 10);
const CHROME_BIN = process.env.CHROME_BIN || "/usr/bin/chromium";
/* [ops] 1.11.x 全量包 + 718 个模块在 320MB V8 堆下可能崩溃；盒子按内存可调 */
const CHROME_HEAP_MB = parseInt(process.env.CHROME_HEAP_MB || "320", 10);
const BASE = process.env.GAME_BASE || "https://127.0.0.1:6070";
const ROOM_API = process.env.ROOM_API || "http://127.0.0.1:6081";

/* 内存策略：剩余低于 FLOOR_MB 视为满房；每间房按 PER_ROOM_MB 估算 */
const FLOOR_MB = parseInt(process.env.POOL_FLOOR_MB || "850", 10);
/* [ops] 300MB/房估得太乐观：一间房是完整 chromium 页面 + 游戏内核，实测 350~500MB，
   估小了会连开多房把盒子 OOM 打死（本轮就踩过）。420MB + 硬上限 3 房更稳。 */
const PER_ROOM_MB = parseInt(process.env.POOL_ROOM_MB || "420", 10);
const MAX_ROOMS = parseInt(process.env.POOL_MAX_ROOMS || "3", 10);

/* 清理策略 */
const IDLE_CLOSE_SEC = parseInt(process.env.POOL_IDLE_CLOSE || "600", 10);
const EMPTY_CLOSE_SEC = parseInt(process.env.POOL_EMPTY_CLOSE || "180", 10);  // 无玩家 3 分钟关内核；手机锁屏/切后台回来还能接上
const IDLE_ROOM_SEC = parseInt(process.env.POOL_IDLE_ROOM || "1800", 10);    // 无玩家且房主 30 分钟不在，删房间
const HOST_GONE_SEC = parseInt(process.env.POOL_HOST_GONE || "12", 10);      // 房主 12 秒没心跳视为不在，可接管

let browserWS = null;
let proc = null;
let starting = null;
let msgId = 0;
const pending = new Map();
const targets = new Map(); // roomId -> {targetId, sessionId, url, openedAt, lastActive, misses}

function log(...a) {
  console.log(new Date().toISOString().slice(11, 19), ...a);
}

function httpGet(url, timeout = 5000) {
  return new Promise((res, rej) => {
    const req = http.get(url, r => {
      let d = "";
      r.on("data", c => (d += c));
      r.on("end", () => res(d));
    });
    req.on("error", rej);
    req.setTimeout(timeout, () => { req.destroy(); rej(new Error("http timeout")); });
  });
}

function httpPost(url, body, timeout = 8000) {
  return new Promise((res, rej) => {
    const data = JSON.stringify(body || {});
    const u = new URL(url);
    const req = http.request({
      hostname: u.hostname, port: u.port, path: u.pathname + u.search, method: "POST",
      headers: { "content-type": "application/json", "content-length": Buffer.byteLength(data) },
    }, r => {
      let d = "";
      r.on("data", c => (d += c));
      r.on("end", () => res(d));
    });
    req.on("error", rej);
    req.setTimeout(timeout, () => { req.destroy(); rej(new Error("http timeout")); });
    req.write(data);
    req.end();
  });
}

function memAvailableMB() {
  try {
    const txt = fs.readFileSync("/proc/meminfo", "utf8");
    const m = /MemAvailable:\s+(\d+)\s+kB/.exec(txt);
    if (m) return Math.round(parseInt(m[1], 10) / 1024);
  } catch (e) {}
  return 0;
}

function capacity() {
  const avail = memAvailableMB();
  if (!avail) return { capacity: 0, avail, reason: "meminfo unavailable" };
  if (avail < FLOOR_MB) return { capacity: 0, avail, reason: "below floor" };
  const slots = Math.floor((avail - FLOOR_MB) / PER_ROOM_MB);
  const capped = Math.min(Math.max(0, slots), MAX_ROOMS);
  return { capacity: capped, avail, reason: capped > 0 ? "ok" : (slots <= 0 ? "no slot" : "max rooms") };
}

async function waitCDP(timeoutMs = 30000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try {
      const j = JSON.parse(await httpGet(`http://127.0.0.1:${CDP_PORT}/json/version`));
      if (j.webSocketDebuggerUrl) return j.webSocketDebuggerUrl;
    } catch (e) {}
    await new Promise(r => setTimeout(r, 500));
  }
  throw new Error("CDP not ready on " + CDP_PORT);
}

function cdpSend(method, params = {}, sessionId) {
  const id = ++msgId;
  const msg = { id, method, params };
  if (sessionId) msg.sessionId = sessionId;
  browserWS.send(JSON.stringify(msg));
  return new Promise((res, rej) => {
    pending.set(id, { res, rej });
    setTimeout(() => {
      if (pending.has(id)) { pending.delete(id); rej(new Error("cdp timeout: " + method)); }
    }, 30000);
  });
}

async function startBrowser() {
  if (browserWS) return;
  if (starting) return starting;
  starting = (async () => {
    log("启动 chromium（按需）");
    // [ops] 清掉上次遗留、仍占着调试端口的 chromium，否则会连到不受控的旧浏览器
    try { require("child_process").execSync("fuser -k " + CDP_PORT + "/tcp 2>/dev/null || true"); } catch (e) {}
    await new Promise(r => setTimeout(r, 300));
    proc = spawn(CHROME_BIN, [
      "--headless=new", "--no-sandbox", "--disable-gpu",
      "--no-first-run", "--no-default-browser-check", "--ignore-certificate-errors",
      "--disable-background-timer-throttling", "--disable-renderer-backgrounding",
      "--disable-features=site-per-process,IsolateOrigins,TranslateUI",
      `--remote-debugging-port=${CDP_PORT}`,
      "--js-flags=--max-old-space-size=" + CHROME_HEAP_MB,
      "--disk-cache-dir=/dev/shm/noname-chrome-cache",
      "--disk-cache-size=268435456",
      "--media-cache-size=67108864",
      "about:blank",
    ], { stdio: ["ignore", "ignore", "pipe"] });
    proc.stderr.on("data", d => {
      const s = d.toString();
      if (!s.includes("dbus") && !s.includes("UPower")) process.stderr.write("[chromium] " + s);
    });
    proc.on("exit", code => {
      log("chromium exited", code);
      browserWS = null;
      proc = null;
      targets.clear();
    });
    const wsUrl = await waitCDP();
    browserWS = new WebSocket(wsUrl);
    await new Promise((res, rej) => { browserWS.on("open", res); browserWS.on("error", rej); });
    browserWS.on("message", raw => {
      const m = JSON.parse(raw);
      if (m.id && pending.has(m.id)) {
        const { res, rej } = pending.get(m.id);
        pending.delete(m.id);
        m.error ? rej(new Error(m.error.message)) : res(m.result);
      }
    });
    log("chromium 就绪", wsUrl);
  })().finally(() => { starting = null; });
  return starting;
}

async function stopBrowserIfIdle() {
  if (targets.size > 0 || !browserWS) return;
  try { browserWS.close(); } catch (e) {}
  try { if (proc) proc.kill("SIGTERM"); } catch (e) {}
  browserWS = null;
  proc = null;
  log("无房间，chromium 已退出");
}

async function openRoom(room) {
  const rid = String(room.roomId || room.id || "");
  if (!rid) return { ok: false, error: "roomId required" };
  if (targets.has(rid)) {
    const old = targets.get(rid);
    return { ok: true, already: true, roomId: rid, hostKey: old.hostKey || "" };
  }
  const cap = capacity();
  if (targets.size >= cap.capacity) {
    log(`拒绝开房 ${rid}：容量已满 slots=${cap.capacity} avail=${cap.avail}MB`);
    return { ok: false, error: "full", availMB: cap.avail, capacity: cap.capacity };
  }
  await startBrowser();
  const { targetId } = await cdpSend("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdpSend("Target.attachToTarget", { targetId, flatten: true });
  await cdpSend("Page.enable", {}, sessionId);
  await cdpSend("Runtime.enable", {}, sessionId);
  const hk = String(room.hostKey || "");
  const url = `${BASE}/play?core=1&k=1&host=${encodeURIComponent(rid)}&num=${room.num || 2}&mode=${room.mode || "identity"}` +
    (hk ? `&hk=${encodeURIComponent(hk)}` : "");
  await cdpSend("Page.navigate", { url }, sessionId);
  targets.set(rid, { targetId, sessionId, url, hostKey: hk, openedAt: Date.now(), lastActive: Date.now(), misses: 0 });
  log("开房", rid, "num=", room.num || 2, "mode=", room.mode || "identity");
  return { ok: true, roomId: rid };
}

async function closeRoom(rid, reason) {
  const rec = targets.get(String(rid));
  if (!rec) return { ok: false, error: "not found" };
  try { await cdpSend("Target.closeTarget", { targetId: rec.targetId }); } catch (e) {}
  targets.delete(String(rid));
  await closeRoomInService(rid);
  log("关房", rid, reason || "");
  setTimeout(stopBrowserIfIdle, 300);
  return { ok: true, roomId: String(rid) };
}

async function listRooms() {
  try {
    const j = JSON.parse(await httpGet(ROOM_API + "/api/room/list"));
    return j.rooms || [];
  } catch (e) {
    return null;
  }
}

async function closeRoomInService(rid) {
  try {
    await httpPost(`${ROOM_API}/api/room/close?roomId=${encodeURIComponent(rid)}`, {});
    log("删除旧房间", rid);
  } catch (e) {}
}

/* 每 10 秒巡检：按需接管 + 旧房清理 + 内存压力回收 */
async function janitor() {
  const rooms = await listRooms();
  if (!rooms) return;
  const byId = new Map(rooms.map(r => [r.rid, r]));

  for (const [rid, rec] of targets) {
    const room = byId.get(rid);
    if (!room) {
      rec.misses++;
      // [ops] 新内核要经历 chromium 启动 + 游戏加载 + host/ready，给 90s 宽限
      if (Date.now() - (rec.openedAt || 0) < 90000) continue;
      if (rec.misses >= 3) await closeRoom(rid, "房间不存在");
      continue;
    }
    rec.misses = 0;
    const noPlayers = (room.clients || 0) === 0;
    // [ops] 服务端权威：内核自己就是“房主”，hostIdle 永远很小；空房必须按“连续无人时长”回收
    /* [ops] 冷启动阶段（内核还没 host/ready）不能按空房计时回收，
       否则 90s 的 chromium 启动正好撞上 EMPTY_CLOSE 被误杀；超过 3 分钟还没就绪才当死房 */
    if (noPlayers && (room.hostReady || Date.now() - (rec.openedAt || 0) > 180000)) {
      if (!rec.emptySince) rec.emptySince = Date.now();
      /* [ops] rec.emptySince 是毫秒时间戳，EMPTY_CLOSE_SEC 是秒；不乘 1000 会变成 180ms 就误杀空房 */
      if (Date.now() - rec.emptySince > EMPTY_CLOSE_SEC * 1000) {
        await closeRoom(rid, "连续 " + EMPTY_CLOSE_SEC + " 秒无玩家");
        continue;
      }
    } else {
      rec.emptySince = 0;
    }
    const hostGone = (room.hostIdle || 0) > IDLE_CLOSE_SEC;
    if (noPlayers && hostGone) {
      await closeRoom(rid, "无玩家且房主离开");
    }
  }

  /* 房主掉线但房里还有玩家：接管成服务端内核 */
  for (const room of rooms) {
    if (room.engine === "local") continue; // 伪权威房主自跑内核，池子绝不接管
    if (targets.has(room.rid)) continue;
    if ((room.clients || 0) <= 0) continue;
    if ((room.hostIdle || 0) < HOST_GONE_SEC) continue;
    if (!room.hostReady) continue;
    const cap = capacity();
    if (targets.size >= cap.capacity) {
      log("需要接管但容量不足", room.rid);
      break;
    }
    let hk = "";
    try {
      const j = JSON.parse(await httpGet(`${ROOM_API}/api/room/hostkey?roomId=${encodeURIComponent(room.rid)}`));
      hk = j.hostKey || "";
    } catch (e) {}
    await openRoom({ roomId: room.rid, num: room.max || 2, mode: room.mode || "identity", hostKey: hk });
  }

  /* 没人且房主长时间不在的房间：从房间服务删除 */
  for (const room of rooms) {
    if (room.engine === "local") continue;
    if (targets.has(room.rid)) continue;
    if ((room.clients || 0) > 0) continue;
    if ((room.hostIdle || 0) > IDLE_ROOM_SEC) {
      await closeRoomInService(room.rid);
    }
  }

  /* 内存吃紧：先关没人的内核 */
  const cap = capacity();
  if (cap.avail < FLOOR_MB + PER_ROOM_MB) {
    const idle = [...targets.entries()].filter(([rid]) => (byId.get(rid) || {}).clients === 0);
    idle.sort((a, b) => a[1].lastActive - b[1].lastActive);
    while (capacity().avail < FLOOR_MB + PER_ROOM_MB && idle.length && targets.size > 1) {
      const [rid] = idle.shift();
      await closeRoom(rid, "内存回收");
    }
  }
}

function stats() {
  const cap = capacity();
  return {
    ok: true,
    browser: !!browserWS,
    rooms: [...targets.entries()].map(([rid, r]) => ({
      roomId: rid, uptime: Math.round((Date.now() - r.openedAt) / 1000), misses: r.misses,
    })),
    count: targets.size,
    capacity: cap.capacity,
    memAvailableMB: cap.avail,
    floorMB: FLOOR_MB,
    perRoomMB: PER_ROOM_MB,
  };
}

function serve() {
  const srv = http.createServer((req, res) => {
    const u = new URL(req.url, "http://127.0.0.1");
    const send = (obj, code = 200) => {
      const body = JSON.stringify(obj);
      res.writeHead(code, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      res.end(body);
    };
    if (req.method === "GET" && u.pathname === "/stats") return send(stats());
    if (req.method !== "POST") return send({ ok: false, error: "not found" }, 404);
    let raw = "";
    req.on("data", c => (raw += c));
    req.on("end", async () => {
      let body = {};
      try { body = JSON.parse(raw || "{}"); } catch (e) {}
      try {
        if (u.pathname === "/open") {
          const r = await openRoom(body);
          return send(r, r.ok ? 200 : 503);
        }
        if (u.pathname === "/close") {
          return send(await closeRoom(body.roomId, "api"));
        }
        return send({ ok: false, error: "not found" }, 404);
      } catch (e) {
        return send({ ok: false, error: String(e.message || e) }, 500);
      }
    });
  });
  srv.listen(API_PORT, "127.0.0.1", () => log("pool api on", API_PORT));
}

if (require.main === module) {
  /* [ops] 池子被 systemd 重启时，上一代 chromium 可能成了孤儿并继续吃内存；
     它占着 9444，不清理的话下一次 startBrowser 之前盒子一直背着这份开销 */
  try {
    require("child_process").execSync("pkill -f 'remote-debugging-port=9444' || true", { timeout: 5000 });
  } catch (e) {}
  serve();
  setInterval(() => { janitor().catch(e => log("janitor error", String(e.message || e))); }, 10000);
  janitor().catch(() => {});
  process.on("SIGTERM", async () => {
    for (const rid of [...targets.keys()]) { try { await closeRoom(rid, "shutdown"); } catch (e) {} }
    try { if (proc) proc.kill("SIGTERM"); } catch (e) {}
    process.exit(0);
  });
}

module.exports = { openRoom, closeRoom, stats, capacity, memAvailableMB };
