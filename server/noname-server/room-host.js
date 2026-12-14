#!/usr/bin/env node
/* 服务端内核宿主：一个 chromium 进程承载多个房间（CDP 多 target） */
const { spawn } = require("child_process");
const http = require("http");
const WebSocket = require("ws");

const PORT = parseInt(process.env.CDP_PORT || "9444", 10);
const BASE = process.env.GAME_BASE || "https://127.0.0.1:6070";
const MAX_ROOMS = parseInt(process.env.MAX_ROOMS || "3", 10);

let browserWS = null;
let proc = null;
let msgId = 0;
const pending = new Map();
const targets = new Map();

function httpGet(url) {
  return new Promise((res, rej) => {
    const req = http.get(url, r => {
      let d = "";
      r.on("data", c => (d += c));
      r.on("end", () => res(d));
    });
    req.on("error", rej);
    req.setTimeout(5000, () => { req.destroy(); rej(new Error("http timeout")); });
  });
}

async function waitCDP(timeoutMs = 25000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try {
      const j = JSON.parse(await httpGet(`http://127.0.0.1:${PORT}/json/version`));
      if (j.webSocketDebuggerUrl) return j.webSocketDebuggerUrl;
    } catch (e) {}
    await new Promise(r => setTimeout(r, 500));
  }
  throw new Error("CDP not ready on " + PORT);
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
  proc = spawn("/usr/bin/chromium", [
    "--headless=new", "--no-sandbox", "--disable-gpu",
    "--disable-dev-shm-usage", "--no-first-run", "--no-default-browser-check", "--ignore-certificate-errors",
    "--disable-background-timer-throttling", "--disable-renderer-backgrounding",
    "--disable-features=site-per-process,IsolateOrigins,TranslateUI",
    `--remote-debugging-port=${PORT}`,
    "--js-flags=--max-old-space-size=320",
    "about:blank",
  ], { stdio: ["ignore", "ignore", "pipe"] });
  proc.stderr.on("data", d => {
    const s = d.toString();
    if (!s.includes("dbus") && !s.includes("UPower")) process.stderr.write("[chromium] " + s);
  });
  proc.on("exit", code => { console.log("[host] chromium exited", code); browserWS = null; });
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
  console.log("[host] browser up:", wsUrl);
  return wsUrl;
}

async function openRoom(room) {
  if (targets.has(room.id)) return targets.get(room.id);
  if (targets.size >= MAX_ROOMS) throw new Error("room limit reached: " + MAX_ROOMS);
  if (!browserWS) throw new Error("browser not started");
  const { targetId } = await cdpSend("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdpSend("Target.attachToTarget", { targetId, flatten: true });
  await cdpSend("Page.enable", {}, sessionId);
  await cdpSend("Runtime.enable", {}, sessionId);
  const url = `${BASE}/play?core=1&host=${encodeURIComponent(room.id)}&num=${room.num || 2}&mode=${room.mode || "identity"}`;
  await cdpSend("Page.navigate", { url }, sessionId);
  const rec = { targetId, sessionId, url, openedAt: Date.now(), room };
  targets.set(room.id, rec);
  console.log("[host] room opened:", room.id);
  return rec;
}

async function closeRoom(roomId) {
  const rec = targets.get(roomId);
  if (!rec) return false;
  try { await cdpSend("Target.closeTarget", { targetId: rec.targetId }); } catch (e) {}
  targets.delete(roomId);
  console.log("[host] room closed:", roomId);
  return true;
}

async function probe(roomId) {
  const rec = targets.get(roomId);
  if (!rec) return null;
  try {
    const r = await cdpSend("Runtime.evaluate", {
      expression: "({core:!!window.__CORE, g:!!window.__G, seats:(window.__CORE&&__CORE.snapshot)?__CORE.snapshot().seats.filter(Boolean).length:null, url:location.href})",
      returnByValue: true,
    }, rec.sessionId);
    return r.result.value;
  } catch (e) { return { err: String(e.message || e) }; }
}

async function stats() {
  const list = [];
  for (const [id, rec] of targets) {
    const p = await probe(id);
    list.push({ id, uptime: Math.round((Date.now() - rec.openedAt) / 1000), ...(p || {}) });
  }
  return { count: list.length, max: MAX_ROOMS, rooms: list };
}

module.exports = { startBrowser, openRoom, closeRoom, probe, stats, targets, cdpSend };

if (require.main === module) {
  (async () => {
    await startBrowser();
    const n = parseInt(process.argv[2] || "2", 10);
    for (let i = 0; i < n; i++) {
      await openRoom({ id: "t" + i, num: 2, mode: "identity" });
      await new Promise(r => setTimeout(r, 3000));
    }
    for (let k = 0; k < 6; k++) {
      await new Promise(r => setTimeout(r, 8000));
      console.log("[host] stats:", JSON.stringify(await stats()));
    }
    process.exit(0);
  })().catch(e => { console.error("FATAL", e); process.exit(1); });
}
