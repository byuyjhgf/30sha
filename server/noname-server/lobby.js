#!/usr/bin/env node
"use strict";
/**
 * 无名杀联机大厅
 * ------------------------------------------------------------
 * 独立进程，只负责「房间号分配 / 房间列表 / 消息转发」，
 * 不包含、不引用任何游戏代码（GPL 边界干净）。
 *
 * 协议与无名杀客户端约定一致（JSON 数组，首元素为消息类型）：
 *   客户端 -> 大厅   ["server","create", key, nick, avatar, config, mode]
 *                   ["server","enter", roomId, nick, avatar]
 *                   ["server","key", [onlineKey, version]]
 *                   ["server","config", cfg]
 *                   ["server","status", str]
 *   大厅 -> 客户端   ["createroom", roomId, config, mode]
 *                   ["enterroomfailed"]
 *                   ["roomlist", rooms, events, clients, wsid]
 *                   ["updaterooms", rooms, clients]
 *                   ["denied", reason]
 *                   "heartbeat"（裸字符串）
 *   房主 <-> 玩家   ["onconnection", wsid] / ["onmessage", wsid, msg] / ["onclose", wsid]
 *                   ["server","send", wsid, msg] / ["server","close", wsid]
 */

const http = require("http");
const crypto = require("crypto");
const fs = require("fs");

const PORT = Number(process.env.LOBBY_PORT || 6071);
const CONFIG_PATH = process.env.OPS_CONFIG || "/root/noname-server/data/config.json";
const ACCOUNT_FILE = process.env.ACCOUNT_FILE || "/root/noname-server/data/accounts.json";
const WS_MAGIC = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
const MAX_PAYLOAD = 4 * 1024 * 1024;
const HEARTBEAT_MS = 20000;
const KEY_WAIT_MS = 3000;
/* 伪服务器权威：默认只做影子校验，确认稳定后再开 PSEUDO_ENFORCE=1。 */
const PSEUDO_ENFORCE = process.env.PSEUDO_ENFORCE === "1";
const PSEUDO_MAX_RECEIPTS = 600;

/* ---------------- 官方客户端轻校验 ----------------
 * 网页版：只要求 WebSocket 的 Origin/Referer 是我的外网域名；不限制浏览器/UA/版本。
 * APK：MainActivity 在页面里注入 WebSocket 包装器，给 /ws 追加 HMAC 短令牌；
 *      UA 带 NonameAPK/<版本> 时必须带有效令牌。
 * 这是“防误用/防随手拿别的客户端连”的轻校验，不是强 DRM：密钥仍在 APK 内，
 * 有能力的逆向者可以提取；要强认证需要服务器下发账号级凭据/设备证书。
 */
const APK_SECRET_FILE = process.env.APK_SECRET_FILE || (__dirname + "/data/apk-client.secret");
const APK_TS_SKEW = 300;
const OFFICIAL_ORIGIN_HOSTS = new Set([
  "www.rhfjmqsvd.nyat.app",
  "rhfjmqsvd.nyat.app",
  "appassets.androidplatform.net",
  ...String(process.env.LOBBY_OFFICIAL_HOSTS || "")
    .split(",").map((x) => x.trim().toLowerCase()).filter(Boolean),
]);

const rooms = new Map();   // roomId -> room
const clients = new Map(); // wsid   -> conn
let nextWsid = 1;

function log(...a) {
  console.log(new Date().toISOString().replace("T", " ").slice(0, 19), ...a);
}

/* ---------------- 运营参数（管理员改的联机设置从这里读） ---------------- */
function loadOps() {
  try {
    const j = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
    return j && j.data ? j.data : j;
  } catch (e) {
    return {};
  }
}
let ops = loadOps();
setInterval(() => { ops = loadOps(); }, 5000); // 管理后台改完几秒内生效

/* ---------------- 玩家账号：联机 WebSocket 必须携带有效会话 ---------------- */
function readAccounts() {
  try {
    const db = JSON.parse(fs.readFileSync(ACCOUNT_FILE, "utf8"));
    return db && Array.isArray(db.accounts) ? db.accounts : [];
  } catch (e) {
    return [];
  }
}
function cookieValue(req, name) {
  const raw = String(req.headers.cookie || "");
  const m = raw.match(new RegExp("(?:^|;\\s*)" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)"));
  if (!m) return "";
  try { return decodeURIComponent(m[1]); } catch (e) { return ""; }
}
function accountFromUpgrade(req) {
  const token = cookieValue(req, "noname_player");
  if (!token) return null;
  const account = readAccounts().find((a) =>
    String(a.token || "") === token && Number(a.tokenExp || 0) > Date.now()
  );
  if (!account) return null;
  return {
    username: String(account.username || ""),
    nickname: String(account.nickname || account.username || ""),
  };
}
function rejectUpgrade(socket, status, text) {
  const body = Buffer.from(String(text || "unauthorized"), "utf8");
  const reason = status === 403 ? "Forbidden" : status === 401 ? "Unauthorized" : "Error";
  try {
    socket.write(
      "HTTP/1.1 " + status + " " + reason + "\r\n" +
      "Connection: close\r\n" +
      "Content-Type: text/plain; charset=utf-8\r\n" +
      "Cache-Control: no-store\r\n" +
      "Content-Length: " + body.length + "\r\n\r\n"
    );
    socket.write(body);
  } catch (e) {}
  try { socket.destroy(); } catch (e) {}
}

function readApkSecret() {
  try {
    const hex = fs.readFileSync(APK_SECRET_FILE, "utf8").trim().toLowerCase();
    if (/^[0-9a-f]{64}$/.test(hex)) return Buffer.from(hex, "hex");
  } catch (e) {}
  return null;
}

function normalizeOrigin(value) {
  try {
    const u = new URL(String(value || ""));
    return u && u.origin && u.origin !== "null" ? u : null;
  } catch (e) {
    return null;
  }
}

function requestOrigin(req) {
  const h = req && req.headers ? req.headers : {};
  return normalizeOrigin(h.origin) || normalizeOrigin(h.referer);
}

function isOfficialHost(origin) {
  if (!origin) return false;
  return OFFICIAL_ORIGIN_HOSTS.has(String(origin.hostname || "").toLowerCase());
}

function apkTokenFromReq(req) {
  try {
    return new URL(String(req.url || "/"), "http://127.0.0.1").searchParams.get("__apk_token") || "";
  } catch (e) {
    return "";
  }
}

function apkDeviceFromReq(req) {
  try {
    return String(new URL(String(req.url || "/"), "http://127.0.0.1").searchParams.get("__apk_device") || "").slice(0, 80);
  } catch (e) {
    return "";
  }
}

/* 官方 APK 已通过 HMAC 短令牌校验；没有玩家 Cookie 时给一个稳定的设备访客身份。
   网页端不会走到这里，仍必须登录玩家账号。 */
function apkGuestAccount(req) {
  const dev = apkDeviceFromReq(req);
  const ip = String(req.headers["x-forwarded-for"] || (req.socket && req.socket.remoteAddress) || "");
  const seed = dev || ip || "apk-guest";
  const hash = crypto.createHash("sha256").update(seed).digest("hex").slice(0, 8);
  return { username: "apk_" + hash, nickname: "APK玩家" + hash.slice(0, 3), guest: true };
}

function verifyApkToken(token) {
  const secret = readApkSecret();
  if (!secret) return false;
  const raw = String(token || "").trim();
  const parts = raw.split(".");
  if (parts.length !== 3) return false;
  const ts = Number(parts[0]);
  const nonce = parts[1];
  const sig = parts[2].toLowerCase();
  if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > APK_TS_SKEW) return false;
  if (!/^[0-9a-f]{8}$/.test(nonce) || !/^[0-9a-f]{64}$/.test(sig)) return false;
  const expected = crypto.createHmac("sha256", secret).update(ts + "." + nonce).digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(sig, "hex"));
  } catch (e) {
    return false;
  }
}

function officialClientGate(req) {
  /* [v17] 去除官方客户端/房间认证：网页、APK、内网一律放行 */
  return { ok: true, mode: "open" };
  if (process.env.LOBBY_SKIP_OFFICIAL_CHECK === "1") {
    return { ok: true, mode: "bypass" };
  }
  const ua = String((req.headers && req.headers["user-agent"]) || "");
  const apkMatch = /NonameAPK\/(\d+)/i.exec(ua);
  const origin = requestOrigin(req);
  if (apkMatch) {
    if (!verifyApkToken(apkTokenFromReq(req))) {
      return { ok: false, code: 403, reason: "apk-token", msg: "官方客户端校验失败，请安装最新官方 APK" };
    }
    return { ok: true, mode: "apk", version: apkMatch[1], origin: origin && origin.origin };
  }
  if (!isOfficialHost(origin)) {
    return { ok: false, code: 403, reason: "origin", msg: "仅限通过官方外网链接进入联机大厅" };
  }
  return { ok: true, mode: "web", origin: origin.origin };
}

function lobbySettings() {
  const l = (ops && ops.lobby) || {};
  return {
    enabled: l.enabled !== false,
    maxRooms: Math.max(1, Math.min(200, Number(l.maxRooms) || 20)),
    maxPlayers: Math.max(2, Math.min(16, Number(l.maxPlayers) || 8)),
    roomIdLength: Math.max(3, Math.min(8, Number(l.roomIdLength) || 3)),
    allowObserver: l.allowObserver !== false,
    motd: String(l.motd || ""),
  };
}

/* ---------------- WebSocket 帧 ---------------- */
function encodeFrame(opcode, payload) {
  const len = payload.length;
  let head;
  if (len < 126) {
    head = Buffer.alloc(2);
    head[1] = len;
  } else if (len < 65536) {
    head = Buffer.alloc(4);
    head[1] = 126;
    head.writeUInt16BE(len, 2);
  } else {
    head = Buffer.alloc(10);
    head[1] = 127;
    head.writeBigUInt64BE(BigInt(len), 2);
  }
  head[0] = 0x80 | opcode;
  return Buffer.concat([head, payload]);
}

function sendRaw(conn, opcode, payload) {
  if (!conn || conn.closed || !conn.sock.writable) return;
  try {
    conn.sock.write(encodeFrame(opcode, payload));
  } catch (e) {
    dropConn(conn, "write-error");
  }
}

function sendText(conn, text) {
  sendRaw(conn, 0x1, Buffer.from(String(text), "utf8"));
}

function sendl(conn) {
  const args = Array.from(arguments).slice(1);
  sendText(conn, JSON.stringify(args));
}

// 从缓冲里切出完整帧
function consumeFrames(conn) {
  const buf = conn.buf;
  let off = 0;
  while (off + 2 <= buf.length) {
    const b0 = buf[off];
    const b1 = buf[off + 1];
    const opcode = b0 & 0x0f;
    const masked = (b1 & 0x80) !== 0;
    let len = b1 & 0x7f;
    let p = off + 2;
    if (len === 126) {
      if (p + 2 > buf.length) break;
      len = buf.readUInt16BE(p); p += 2;
    } else if (len === 127) {
      if (p + 8 > buf.length) break;
      const big = buf.readBigUInt64BE(p);
      if (big > BigInt(MAX_PAYLOAD)) { dropConn(conn, "too-large"); return; }
      len = Number(big); p += 8;
    }
    if (len > MAX_PAYLOAD) { dropConn(conn, "too-large"); return; }
    let mask = null;
    if (masked) {
      if (p + 4 > buf.length) break;
      mask = buf.slice(p, p + 4); p += 4;
    }
    if (p + len > buf.length) break;
    let payload = buf.slice(p, p + len);
    if (masked && len) {
      const out = Buffer.alloc(len);
      for (let i = 0; i < len; i++) out[i] = payload[i] ^ mask[i & 3];
      payload = out;
    }
    off = p + len;
    handleFrame(conn, opcode, payload);
    if (conn.closed) return;
  }
  conn.buf = buf.slice(off);
}

function handleFrame(conn, opcode, payload) {
  switch (opcode) {
    case 0x1: // text
      handleText(conn, payload.toString("utf8"));
      break;
    case 0x8: // close
      dropConn(conn, "client-close");
      break;
    case 0x9: // ping
      sendRaw(conn, 0xA, payload);
      break;
    case 0xA: // pong
      conn.pong = true;
      break;
    default:
      break;
  }
}

/* ---------------- 连接生命周期 ---------------- */
function newWsid() {
  let id;
  do {
    id = String(Math.floor(100000000 + Math.random() * 900000000));
  } while (clients.has(id));
  return id;
}

function dropConn(conn, reason) {
  if (!conn || conn.closed) return;
  conn.closed = true;
  try { conn.sock.destroy(); } catch (e) {}

  // 房主离开：解散房间
  if (conn.room && rooms.has(conn.room)) {
    const room = rooms.get(conn.room);
    if (room.owner === conn) {
      /* [ops] 房主掉线/关房时不能只给客机发 selfclose。
         selfclose 会让客户端保存 tmp_user_roomId 后重新载入，旧房已经被删掉，
         结果就是客机报错或无限重连旧房。直接发 roomlist，让客机走回大厅路径。 */
      rooms.delete(conn.room);
      const list = roomList();
      const cl = clientList();
      for (const p of room.players) {
        p.room = null;
        p.owner = null;
        if (p !== conn && !p.closed) sendl(p, "roomlist", list, [], cl, p.wsid);
      }
      log("房间解散", conn.room, reason);
    } else if (room.players.delete(conn)) {
      if (!room.owner.closed) sendl(room.owner, "onclose", conn.wsid);
    }
  }

  clients.delete(conn.wsid);
  clearInterval(conn.heartbeat);
  broadcastRooms();
}

function pruneRooms() {
  let changed = false;
  for (const [id, room] of Array.from(rooms.entries())) {
    const owner = room.owner;
    /* 房主连接已断，或房主已经改挂到别的房间：立即解散，避免遗留僵尸房。 */
    if (!owner || owner.closed || owner.room !== id) {
      rooms.delete(id);
      const list = roomList();
      const cl = clientList();
      for (const p of room.players) {
        p.room = null;
        p.owner = null;
        if (!p.closed) sendl(p, "roomlist", list, [], cl, p.wsid);
      }
      changed = true;
      log("房间清扫", id, !owner ? "no-owner" : owner.closed ? "owner-closed" : "owner-moved");
    }
  }
  if (changed) broadcastRooms();
}

function broadcastRooms() {
  const list = roomList();
  const cl = clientList();
  for (const c of clients.values()) {
    if (c.room && c.owner) continue; // 已在房间里的不刷大厅
    sendl(c, "updaterooms", list, cl);
  }
}

function roomList() {
  const out = [];
  for (const room of rooms.values()) {
    if (room.owner.closed) continue;
    out.push([
      room.owner.nickname || "房主",
      room.owner.avatar || "caocao",
      room.config || {},
      room.players.size + 1,
      room.id,
    ]);
  }
  return out;
}

function clientList() {
  const out = [];
  for (const c of clients.values()) {
    out.push([
      c.nickname || "玩家",
      c.avatar || "caocao",
      !c.room,
      c.status,
      c.wsid,
      c.onlineKey,
    ]);
  }
  return out;
}

function normNick(s) {
  /* 账号昵称是服务端身份字段，禁止把 HTML 元字符带进房间列表。 */
  return typeof s === "string" ? s.replace(/[<>&"']/g, "").slice(0, 12) : "无名玩家";
}

/* ---------------- 房间逻辑 ---------------- */
function genRoomId() {
  const len = lobbySettings().roomIdLength;
  const min = Math.pow(10, len - 1);
  const max = Math.pow(10, len) - 1;
  let id;
  let guard = 0;
  do {
    id = String(Math.floor(min + Math.random() * (max - min)));
    guard++;
  } while (rooms.has(id) && guard < 200);
  return id;
}

function pseudoValidHash(v) {
  return typeof v === "string" && /^[0-9a-f]{8,32}$/i.test(v);
}
function pseudoTrim(room) {
  const m = room.pseudo.receipts;
  while (m.size > PSEUDO_MAX_RECEIPTS) {
    const first = m.keys().next();
    if (first.done) break;
    m.delete(first.value);
  }
}
function pseudoReceipt(body) {
  const rid = String(body && body.roomId || "").trim();
  const wsid = String(body && body.wsid || "").trim();
  const role = String(body && body.role || "").trim();
  const digest = String(body && body.digest || "").trim();
  const stateHash = String(body && body.stateHash || "").trim().toLowerCase();
  if (!rid || !wsid || !digest || !pseudoValidHash(digest) || !pseudoValidHash(stateHash)) {
    return { code: 400, body: { ok: false, error: "bad-receipt" } };
  }
  const room = rooms.get(rid);
  if (!room) return { code: 404, body: { ok: false, error: "no-room" } };
  const conn = clients.get(wsid);
  if (!conn || conn.closed) return { code: 404, body: { ok: false, error: "no-client" } };
  if (role === "host") {
    if (conn !== room.owner) return { code: 403, body: { ok: false, error: "not-host" } };
  } else {
    if (conn.owner !== room.owner || conn.room !== room.id) return { code: 403, body: { ok: false, error: "not-guest" } };
  }
  const p = room.pseudo;
  let rec = p.receipts.get(digest);
  if (!rec) {
    rec = { host: "", guests: new Map(), t: Date.now() };
    p.receipts.set(digest, rec);
  }
  if (role === "host") {
    if (rec.host && rec.host !== stateHash) {
      p.diverged += 1;
      p.last = { digest, at: Date.now(), reason: "host-replay", old: rec.host, now: stateHash };
    }
    rec.host = stateHash;
  } else {
    const old = rec.guests.get(wsid);
    if (old && old !== stateHash) {
      p.diverged += 1;
      p.last = { digest, at: Date.now(), reason: "guest-replay", old, now: stateHash };
    }
    rec.guests.set(wsid, stateHash);
  }
  /* 只比较同一 digest 下各端的结果；host 和至少一个 guest 都有记录才判定。 */
  const hashes = [];
  if (rec.host) hashes.push(rec.host);
  for (const h of rec.guests.values()) if (h) hashes.push(h);
  if (hashes.length >= 2) {
    const uniq = new Set(hashes);
    if (uniq.size === 1) {
      p.matches += 1;
    } else {
      p.diverged += 1;
      p.last = { digest, at: Date.now(), reason: "mismatch", hashes: hashes.slice(0, 12) };
      log("[pseudo] 状态不一致", rid, digest.slice(0, 12), JSON.stringify(p.last));
    }
  }
  pseudoTrim(room);
  return { code: 200, body: { ok: true, data: {
    matches: p.matches, diverged: p.diverged, enforce: PSEUDO_ENFORCE,
    last: p.last, receipts: p.receipts.size
  } } };
}
function readHttpBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > (limit || 8192)) { reject(new Error("body-too-large")); req.destroy(); return; }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

const messages = {
  create(key, nickname, avatar, config, mode) {
    const s = lobbySettings();
    if (!s.enabled) return sendl(this, "denied", "lobby-off");
    if (rooms.size >= s.maxRooms) return sendl(this, "denied", "full");

    const id = genRoomId();
    const room = {
      id,
      owner: this,
      config: Object.assign({ mode: mode || "identity", version: "1.11.6", number: 8, cardPack: [], gameStarted: false }, config || {}),
      mode: mode || "",
      players: new Set(),
      createdAt: Date.now(),
      /* 伪权威影子账本：digest -> {host, guests:Map<wsid,hash>, t}；服务器不算内核，只比对各端状态摘要。 */
      pseudo: { receipts: new Map(), matches: 0, diverged: 0, last: null },
    };
    rooms.set(id, room);
    this.room = id;
    this.nickname = normNick(this.account ? this.account.nickname : nickname);
    this.avatar = avatar || "caocao";
    this.status = undefined;
    sendl(this, "createroom", id, room.config, room.mode);
    log("建房", id, this.nickname);
    broadcastRooms();
  },

  enter(key, nickname, avatar) {
    const s = lobbySettings();
    if (!s.enabled) return sendl(this, "enterroomfailed");

    const room = rooms.get(String(key == null ? "" : key).trim());
    if (!room || room.owner.closed) return sendl(this, "enterroomfailed");
    if (room.players.size + 1 >= s.maxPlayers) return sendl(this, "enterroomfailed");

    this.room = room.id;
    this.owner = room.owner;
    this.nickname = normNick(this.account ? this.account.nickname : nickname);
    this.avatar = avatar || "caocao";
    this.status = undefined;
    room.players.add(this);
    sendl(room.owner, "onconnection", this.wsid);
    log("进房", room.id, this.nickname, "人数", room.players.size + 1);
    broadcastRooms();
  },

  config(cfg) {
    const room = rooms.get(this.room);
    if (room && room.owner === this) {
      room.config = cfg;
      room.mode = (cfg && cfg.mode) || room.mode;
      for (const p of room.players) {
        if (!p.closed) sendl(p, "config", cfg);
      }
      broadcastRooms();
    }
  },

  leave() {
    const room = rooms.get(this.room);
    if (room) {
      if (room.owner === this) {
        rooms.delete(room.id);
        const list = roomList();
        const cl = clientList();
        for (const p of room.players) {
          p.room = null;
          p.owner = null;
          if (!p.closed) sendl(p, "roomlist", list, [], cl, p.wsid);
        }
      } else {
        room.players.delete(this);
        if (!room.owner.closed) sendl(room.owner, "onclose", this.wsid);
      }
    }
    this.room = null;
    this.owner = null;
    sendl(this, "roomlist", roomList(), [], clientList(), this.wsid);
    broadcastRooms();
  },

  status(str) {
    if (typeof str === "string") this.status = str;
    else this.status = undefined;
  },

  changeAvatar(nickname, avatar) {
    this.nickname = normNick(this.account ? this.account.nickname : nickname);
    this.avatar = avatar || this.avatar;
    broadcastRooms();
  },

  key(ids) {
    if (Array.isArray(ids)) this.onlineKey = ids[0];
    clearTimeout(this.keyTimer);
    this.keyTimer = null;
  },

  send(id, message) {
    const target = clients.get(String(id));
    if (!target || target.closed) return;
    if (target.owner !== this) return; // 只能给本房间的人发
    sendText(target, message);
  },

  close(id) {
    const target = clients.get(String(id));
    if (target && target.owner === this) {
      /* 先让被移出的客机看到房间列表，再断 socket；不然客户端只收到 onclose，
         会按 native 逻辑重新载入旧 roomId。 */
      try { sendl(target, "roomlist", roomList(), [], clientList(), target.wsid); } catch (e) {}
      dropConn(target, "owner-close");
    }
  },

  getroomlist() {
    sendl(this, "updaterooms", roomList(), clientList());
  },
};

function handleText(conn, text) {
  if (text === "heartbeat") {
    conn.pong = true;
    return sendText(conn, "heartbeat");
  }
  let arr;
  try {
    arr = JSON.parse(text);
    if (!Array.isArray(arr)) throw new Error("bad");
  } catch (e) {
    return dropConn(conn, "bad-json");
  }

  /* [ops] 已进房玩家发来的 server leave 必须由大厅处理，不能被“房间内消息
     全部转发给房主”的分支吃掉；否则客机退出后房间仍记着它，重连/房间列表
     就会出现幽灵座位。 */
  if (Array.isArray(arr) && arr[0] === "server" && arr[1] === "leave") {
    try { messages.leave.apply(conn, arr.slice(2)); } catch (e) { log("! 处理 leave 失败", e.message); }
    return;
  }

  // 已在房间里（玩家）：全部转发给房主
  if (conn.owner && !conn.owner.closed) {
    /* 影子模式只记录；PSEUDO_ENFORCE=1 时，一旦本房出现状态分歧，
       后续玩家操作不再转发，避免把已经不一致的结果继续推进。 */
    if (PSEUDO_ENFORCE && conn.room) {
      const room = rooms.get(conn.room);
      if (room && room.pseudo && room.pseudo.diverged > 0) {
        sendl(conn, "denied", "pseudo");
        return;
      }
    }
    sendl(conn.owner, "onmessage", conn.wsid, text);
    return;
  }

  if (arr[0] === "server") {
    const fn = messages[arr[1]];
    if (typeof fn === "function") {
      try {
        fn.apply(conn, arr.slice(2));
      } catch (e) {
        log("! 处理失败", arr[1], e.message);
      }
    }
    return;
  }
  // 其他（如 ["init",...]）在未进房时无意义，忽略
}

/* ---------------- HTTP + 升级 ---------------- */
const server = http.createServer(async (req, res) => {
  const u = new URL(String(req.url || "/"), "http://127.0.0.1");
  if (u.pathname === "/health") {
    res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" });
    return res.end(JSON.stringify({
      ok: true,
      rooms: rooms.size,
      clients: clients.size,
      settings: lobbySettings(),
      pseudo: { enforce: PSEUDO_ENFORCE },
    }));
  }
  if (u.pathname === "/ops/receipt" && req.method === "POST") {
    try {
      const raw = await readHttpBody(req, 8192);
      const body = JSON.parse(raw || "{}");
      const r = pseudoReceipt(body);
      res.writeHead(r.code, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      return res.end(JSON.stringify(r.body));
    } catch (e) {
      res.writeHead(400, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      return res.end(JSON.stringify({ ok: false, error: "bad-json" }));
    }
  }
  if (u.pathname === "/ops/status" && req.method === "GET") {
    const rid = String(u.searchParams.get("roomId") || "").trim();
    const room = rid ? rooms.get(rid) : null;
    const data = room ? {
      roomId: room.id,
      players: room.players.size + 1,
      started: !!room.config.gameStarted,
      pseudo: {
        matches: room.pseudo.matches,
        diverged: room.pseudo.diverged,
        last: room.pseudo.last,
        receipts: room.pseudo.receipts.size,
        enforce: PSEUDO_ENFORCE,
      },
    } : { rooms: rooms.size, enforce: PSEUDO_ENFORCE };
    res.writeHead(room || !rid ? 200 : 404, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
    return res.end(JSON.stringify(room || !rid ? { ok: true, data } : { ok: false, error: "no-room" }));
  }
  res.writeHead(426, { "content-type": "text/plain; charset=utf-8" });
  res.end("requires websocket upgrade");
});

server.on("upgrade", (req, socket, head) => {
  const key = req.headers["sec-websocket-key"];
  if (!key) {
    socket.destroy();
    return;
  }
  const gate = officialClientGate(req);
  if (!gate.ok) {
    rejectUpgrade(socket, gate.code, gate.msg);
    log("拒绝客户端", gate.code, gate.reason,
      "origin=" + String((req.headers && (req.headers.origin || req.headers.referer)) || "-").slice(0, 120),
      "ua=" + String((req.headers && req.headers["user-agent"]) || "-").slice(0, 80));
    return;
  }
  let account = accountFromUpgrade(req);
  /* [v17] 没有玩家 Cookie 时按设备/IP 生成访客，不再要求登录 */
  if (!account) account = apkGuestAccount(req);
  const accept = crypto
    .createHash("sha1")
    .update(key + WS_MAGIC)
    .digest("base64");

  socket.setNoDelay(true);
  socket.setTimeout(0);
  socket.write(
    "HTTP/1.1 101 Switching Protocols\r\n" +
    "Upgrade: websocket\r\n" +
    "Connection: Upgrade\r\n" +
    "Sec-WebSocket-Accept: " + accept + "\r\n\r\n"
  );

  const conn = {
    wsid: newWsid(),
    sock: socket,
    buf: head && head.length ? Buffer.from(head) : Buffer.alloc(0),
    account: account,
    nickname: normNick(account.nickname || account.username),
    avatar: "",
    room: null,
    owner: null,
    onlineKey: null,
    status: undefined,
    closed: false,
    pong: true,
    heartbeat: null,
    keyTimer: null,
  };
  clients.set(conn.wsid, conn);
  log("连接", conn.wsid, "在线", clients.size);

  // 握手后立刻推房间列表
  sendl(conn, "roomlist", roomList(), [], clientList(), conn.wsid);

  conn.heartbeat = setInterval(() => {
    if (!conn.pong) return dropConn(conn, "heartbeat-timeout");
    conn.pong = false;
    try { socket.write(encodeFrame(0x9, Buffer.alloc(0))); } catch (e) {}
    sendText(conn, "heartbeat");
  }, HEARTBEAT_MS);

  socket.on("data", (chunk) => {
    conn.buf = conn.buf.length ? Buffer.concat([conn.buf, chunk]) : chunk;
    consumeFrames(conn);
  });
  socket.on("error", () => dropConn(conn, "socket-error"));
  socket.on("close", () => dropConn(conn, "socket-close"));
  socket.on("timeout", () => dropConn(conn, "socket-timeout"));
});

setInterval(pruneRooms, 2000);

server.listen(PORT, "127.0.0.1", () => {
  log("联机大厅已启动 127.0.0.1:" + PORT, "配置:", JSON.stringify(lobbySettings()));
});

process.on("SIGTERM", () => {
  for (const c of clients.values()) dropConn(c, "shutdown");
  server.close(() => process.exit(0));
});
