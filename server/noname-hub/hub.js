#!/usr/bin/env node
/**
 * 无名杀 6070 启动器/中转（不加载任何游戏代码）
 *
 *  - /            启动页
 *  - /single/*    -> 127.0.0.1:16070（原版单机内核，独立 systemd 服务）
 *  - /online/*    -> 127.0.0.1:16071（原版联机内核，独立 systemd 服务）
 *  - /ws, /lobby  -> 127.0.0.1:6071（联机大厅）
 *
 * 两个内核各自是原版的完整副本，仅按入口裁剪；6070 只负责唤醒、
 * 路径前缀剥离、根路径归属判定和联机大厅 WebSocket 转发。
 */
"use strict";

const net = require("net");
const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");
const crypto = require("crypto");

const PORTS = String(process.env.PORTS || "6070")
  .split(",")
  .map((s) => Number(s.trim()))
  .filter((n) => Number.isInteger(n) && n > 0 && n < 65536);
const PORT = PORTS[0] || 6070;
const BIND_HOST = process.env.BIND_HOST || "0.0.0.0";
const HERE = __dirname;
const KEY_FILE = path.join(HERE, "key.pem");
const CERT_FILE = path.join(HERE, "cert.pem");
const LAUNCH_FILE = path.join(HERE, "launch.html");
const ORIGINAL_DIR = process.env.ORIGINAL_DIR || "/mnt/sdcard/WMX-1.11.6";
const LOBBY_PORT = Number(process.env.LOBBY_PORT || 6071);
const LAUNCH_ASSET_ROOT = ORIGINAL_DIR;
const LAUNCHER_CONFIG_FILE = path.join(HERE, "launcher.json");
const ANNOUNCEMENT_FILE = process.env.ANNOUNCEMENT_FILE || "/mnt/sdcard/WMX-1.11.6/announcement.json";
const ADMIN_AUTH_FILE = process.env.ADMIN_AUTH_FILE || "/root/noname-server/data/admin.auth.json";
const ADMIN_SESSION_TTL = Number(process.env.ADMIN_SESSION_TTL || 30 * 60 * 1000);
const ADMIN_DEVICE_COOKIE = "noname_admin_device";
const ADMIN_LOGIN_CHALLENGE_TTL = Number(process.env.ADMIN_LOGIN_CHALLENGE_TTL || 60 * 1000);
const ADMIN_LOGIN_RATE_WINDOW = 5 * 60 * 1000;
const adminSessions = new Map(); // 会话令牌 -> { user, exp, created, device, uaHash }，只在服务端内存
const adminDevices = new Map(); // 设备令牌 -> { user, exp, created, sessionToken, uaHash }，只在服务端内存
const adminRelayTokens = new Map(); // 游戏转发令牌 -> { user, exp, created, sessionToken }，只允许房主验令
const adminLoginChallenges = new Map(); // 登录挑战 -> { nonce, exp, used, uaHash, ipHash }
const adminLoginRate = new Map(); // 登录/挑战限速桶
const optionGates = new Map(); // token -> { windowStart, count, last }，管理菜单服务器门禁
/* 登录挑战使用进程内 RSA 密钥对：私钥永不出服务端；重启后旧挑战自动失效。 */
const ADMIN_LOGIN_KEYS = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicExponent: 0x10001,
});
const ADMIN_LOGIN_PUBLIC_JWK = ADMIN_LOGIN_KEYS.publicKey.export({ format: "jwk" });
const ADMIN_LOGIN_KEY_ID = crypto.randomBytes(8).toString("hex");
const ADMIN_LOGIN_PADDING = crypto.constants.RSA_PKCS1_OAEP_PADDING;
const ACCOUNT_FILE = process.env.ACCOUNT_FILE || "/root/noname-server/data/accounts.json";
/* 账号文件硬上限：100MB。只限制新增注册，不影响已有账号登录。 */
const ACCOUNT_FILE_MAX_BYTES = (() => {
  const n = Number(process.env.ACCOUNT_FILE_MAX_BYTES || 100 * 1024 * 1024);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 100 * 1024 * 1024;
})();
const ACCOUNT_TTL = Number(process.env.ACCOUNT_TTL || 30 * 24 * 60 * 60 * 1000);
const PLAYER_DATA_FILE = process.env.PLAYER_DATA_FILE || "/root/noname-server/data/player-data.json";
const REPLAY_DIR = process.env.REPLAY_DIR || "/root/noname-server/data/replays";
const PLAYER_COOKIE = "noname_player";
const PLAYER_NAME_COOKIE = "noname_player_name";
const ADMIN_SCRYPT = { N: 16384, r: 8, p: 1, keylen: 64 };
const DEFAULT_LAUNCHER = {
  title: "无名杀",
  subtitle: "原 版 · 双 内 核",
  announcement: "欢迎来到无名杀，选择单机或联机开始。",
};

const CORES = {
  single: {
    port: Number(process.env.SINGLE_PORT || 16070),
    unit: "noname-single",
    base: "/single",
    aliases: ["/single2"],
    support: [],
  },
  online: {
    port: Number(process.env.ONLINE_PORT || 16071),
    unit: "noname-online",
    base: "/online",
    aliases: ["/online2", "/legacy2", "/single-legacy"],
    support: ["noname-lobby"],
  },
};
const CORE_NAMES = Object.keys(CORES);
const START_WAIT_MS = Number(process.env.START_WAIT_MS || 25000);

function log(...args) {
  console.log(new Date().toISOString().replace("T", " ").slice(0, 19), ...args);
}
function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

function readJsonFile(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); }
  catch (e) { return fallback; }
}
function cleanText(value, max) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
    .trim()
    .slice(0, max);
}

function writeJsonFile(file, value) {
  const tmp = file + ".tmp-" + process.pid + "-" + Date.now();
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2) + "\n", { mode: 0o600 });
  fs.renameSync(tmp, file);
}

/* ---------------- 管理员凭据：只保存 scrypt 哈希，网页拿不到明文 ---------------- */
function makeAdminAuth(username, password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(String(password), salt, ADMIN_SCRYPT.keylen, {
    N: ADMIN_SCRYPT.N, r: ADMIN_SCRYPT.r, p: ADMIN_SCRYPT.p,
  });
  return {
    version: 2,
    username: String(username),
    algo: "scrypt",
    N: ADMIN_SCRYPT.N,
    r: ADMIN_SCRYPT.r,
    p: ADMIN_SCRYPT.p,
    keylen: ADMIN_SCRYPT.keylen,
    salt: salt.toString("hex"),
    hash: hash.toString("hex"),
  };
}
function verifyAdminPassword(auth, password) {
  try {
    if (!auth || !auth.hash || !auth.salt) return false;
    const expected = Buffer.from(String(auth.hash), "hex");
    const actual = crypto.scryptSync(String(password), Buffer.from(String(auth.salt), "hex"), expected.length, {
      N: Number(auth.N) || ADMIN_SCRYPT.N,
      r: Number(auth.r) || ADMIN_SCRYPT.r,
      p: Number(auth.p) || ADMIN_SCRYPT.p,
    });
    return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
  } catch (e) { return false; }
}

/* ---------------- 玩家账号：仅用于联机昵称，普通账号按需求明文存储 ---------------- */
function readAccounts() {
  const db = readJsonFile(ACCOUNT_FILE, { accounts: [] }) || {};
  if (!Array.isArray(db.accounts)) db.accounts = [];
  return db;
}
function writeAccounts(db) { writeJsonFile(ACCOUNT_FILE, db); }
function publicAccount(a) {
  return { username: String(a.username || ""), nickname: String(a.nickname || a.username || "") };
}
function normUsername(value, max) {
  return cleanText(value, max).replace(/\s+/g, "");
}
function normNickname(value, max) {
  return cleanText(value, max).replace(/[<>&"']/g, "").replace(/\s+/g, " ").trim();
}
function makeAccountToken(a, db) {
  const token = crypto.randomBytes(24).toString("hex");
  a.token = token;
  a.tokenExp = Date.now() + ACCOUNT_TTL;
  writeAccounts(db);
  return token;
}
function accountFromReq(req) {
  const token = cookieValue(req, PLAYER_COOKIE) || bearerToken(req);
  if (!token) return null;
  const db = readAccounts();
  const a = db.accounts.find((x) => String(x.token || "") === token && Number(x.tokenExp || 0) > Date.now());
  return a || null;
}
function setPlayerCookies(req, res, account, clear) {
  const secure = Boolean(req.socket && req.socket.encrypted) ||
    String(req.headers["x-forwarded-proto"] || "").toLowerCase().includes("https");
  const tokenParts = clear
    ? [PLAYER_COOKIE + "=", "Path=/", "Max-Age=0", "HttpOnly", "SameSite=Lax"]
    : [PLAYER_COOKIE + "=" + encodeURIComponent(account.token), "Path=/", "Max-Age=" + Math.floor(ACCOUNT_TTL / 1000), "HttpOnly", "SameSite=Lax"];
  const nameParts = clear
    ? [PLAYER_NAME_COOKIE + "=", "Path=/", "Max-Age=0", "SameSite=Lax"]
    : [PLAYER_NAME_COOKIE + "=" + encodeURIComponent(account.nickname || account.username), "Path=/", "Max-Age=" + Math.floor(ACCOUNT_TTL / 1000), "SameSite=Lax"];
  if (secure) { tokenParts.push("Secure"); nameParts.push("Secure"); }
  res.setHeader("Set-Cookie", [tokenParts.join("; "), nameParts.join("; ")]);
}

/* ---------------- 玩家战绩 / 录像：账号维度落服务端 ---------------- */
function ensureDir(dir) {
  try { fs.mkdirSync(dir, { recursive: true, mode: 0o700 }); } catch (e) {}
}
function readPlayerData() {
  const db = readJsonFile(PLAYER_DATA_FILE, { version: 1, users: {} }) || {};
  if (!db.users || typeof db.users !== "object") db.users = {};
  db.version = 1;
  return db;
}
function writePlayerData(db) {
  ensureDir(path.dirname(PLAYER_DATA_FILE));
  writeJsonFile(PLAYER_DATA_FILE, db);
}
function playerKey(username) {
  return String(username || "").trim().toLowerCase();
}
function playerDataFor(username, create) {
  const db = readPlayerData();
  const key = playerKey(username);
  if (!key) return null;
  let item = db.users[key];
  if (!item) {
    if (!create) return null;
    item = { username: String(username), records: {}, replays: [], updatedAt: new Date().toISOString() };
    db.users[key] = item;
  }
  if (!item.records || typeof item.records !== "object") item.records = {};
  if (!Array.isArray(item.replays)) item.replays = [];
  return { db, item };
}
function savePlayerDataFor(username, item) {
  const db = readPlayerData();
  db.users[playerKey(username)] = item;
  writePlayerData(db);
}
function replayOwnerDir(username) {
  return path.join(REPLAY_DIR, crypto.createHash("sha1").update(playerKey(username)).digest("hex"));
}
function replayFile(username, id) {
  return path.join(replayOwnerDir(username), String(id).replace(/[^A-Za-z0-9_-]/g, "") + ".json");
}
function publicReplay(meta) {
  return {
    id: String(meta.id || ""),
    time: meta.time,
    name: Array.isArray(meta.name) ? meta.name : [String(meta.name || "录像"), ""],
    mode: String(meta.mode || ""),
    win: !!meta.win,
    createdAt: meta.createdAt || "",
    shared: !!meta.shared,
    shareId: meta.shareId || "",
    size: Number(meta.size || 0),
  };
}
function cleanRecordPayload(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  var out = {};
  var keys = Object.keys(value).slice(0, 80);
  for (var i = 0; i < keys.length; i++) {
    var k = String(keys[i]).slice(0, 60);
    var v = value[keys[i]];
    if (!v || typeof v !== "object" || Array.isArray(v)) continue;
    var row = {};
    if (v.str != null) row.str = String(v.str).slice(0, 240);
    if (v.data && typeof v.data === "object" && !Array.isArray(v.data)) {
      try {
        var raw = JSON.stringify(v.data);
        if (raw.length <= 20000) row.data = JSON.parse(raw);
      } catch (e) {}
    }
    out[k] = row;
  }
  return out;
}
function cleanVideo(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  var raw;
  try { raw = JSON.stringify(value); } catch (e) { return null; }
  if (raw.length > 12 * 1024 * 1024) return null;
  var video;
  try { video = JSON.parse(raw); } catch (e) { return null; }
  if (video.time == null || !video.name) return null;
  return video;
}
function findReplayById(username, id) {
  const pd = playerDataFor(username, false);
  if (!pd) return null;
  const meta = pd.item.replays.find((r) => String(r.id) === String(id));
  if (!meta) return null;
  try {
    const video = JSON.parse(fs.readFileSync(replayFile(username, meta.id), "utf8"));
    return { item: pd.item, meta, video };
  } catch (e) { return null; }
}
function findShareReplay(token) {
  if (!token || !/^[A-Za-z0-9_-]{12,80}$/.test(String(token))) return null;
  const db = readPlayerData();
  const keys = Object.keys(db.users);
  for (let i = 0; i < keys.length; i++) {
    const item = db.users[keys[i]];
    if (!item || !Array.isArray(item.replays)) continue;
    const meta = item.replays.find((r) => r.shared && String(r.shareId || "") === String(token));
    if (!meta) continue;
    try {
      const video = JSON.parse(fs.readFileSync(replayFile(item.username || keys[i], meta.id), "utf8"));
      return { username: item.username || keys[i], item, meta, video };
    } catch (e) { return null; }
  }
  return null;
}
function accountCount() { return readAccounts().accounts.length; }
function accountFileBytes() {
  try { return fs.statSync(ACCOUNT_FILE).size; }
  catch (e) { return 0; }
}
function accountStorageInfo() {
  return { limitBytes: ACCOUNT_FILE_MAX_BYTES, usedBytes: accountFileBytes() };
}
function accountProfile(account) {
  const pd = playerDataFor(account.username, false);
  return {
    user: publicAccount(account),
    records: pd ? pd.item.records || {} : {},
    replays: pd ? pd.item.replays.map(publicReplay) : [],
    count: accountCount(),
    ...accountStorageInfo(),
  };
}

function readLauncherConfig() {
  const saved = readJsonFile(LAUNCHER_CONFIG_FILE, {}) || {};
  return {
    title: cleanText(saved.title, 40) || DEFAULT_LAUNCHER.title,
    subtitle: cleanText(saved.subtitle, 60) || DEFAULT_LAUNCHER.subtitle,
    announcement: cleanText(saved.announcement, 500),
  };
}
function writeLauncherConfig(patch) {
  const cur = readLauncherConfig();
  const next = {
    title: cleanText(patch.title, 40) || cur.title,
    subtitle: cleanText(patch.subtitle, 60) || cur.subtitle,
    announcement: cleanText(patch.announcement, 500),
  };
  fs.writeFileSync(LAUNCHER_CONFIG_FILE, JSON.stringify(next, null, 2) + "\n", { mode: 0o600 });
  return next;
}
function writeAnnouncementConfig(patch) {
  const title = cleanText(patch && patch.title, 80) || "30杀公告";
  const text = cleanText(patch && patch.text, 6000);
  if (!text) throw new Error("公告正文不能为空");
  const next = { title, text };
  const tmp = ANNOUNCEMENT_FILE + ".tmp-" + process.pid + "-" + Date.now();
  fs.writeFileSync(tmp, JSON.stringify(next, null, 2) + "\n", { mode: 0o644 });
  fs.renameSync(tmp, ANNOUNCEMENT_FILE);
  return next;
}
function hubJson(res, status, value) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  res.end(JSON.stringify(value));
}
function readHubBody(req, limit = 8192) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) { reject(new Error("body too large")); req.destroy(); return; }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}
function cookieValue(req, name) {
  const raw = String(req.headers.cookie || "");
  const match = raw.match(new RegExp("(?:^|;\\s*)" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)"));
  return match ? decodeURIComponent(match[1]) : "";
}
function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}
function sha256Hex(value) {
  return crypto.createHash("sha256").update(String(value == null ? "" : value)).digest("hex");
}
function requestUaHash(req) {
  return sha256Hex(String(req.headers["user-agent"] || ""));
}
function requestIpHash(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return sha256Hex(forwarded || String(req.socket && req.socket.remoteAddress || ""));
}
function sameOrigin(req) {
  /* 同源页面 fetch 会带 Origin；没有 Origin 的旧客户端只依赖 SameSite Cookie 兜底。 */
  const origin = String(req.headers.origin || "");
  if (!origin) return true;
  try { return new URL(origin).host.toLowerCase() === String(req.headers.host || "").toLowerCase(); }
  catch (e) { return false; }
}
function adminRateLimit(req, name, limit, windowMs) {
  const now = Date.now();
  /* 只按来源 IP 计数，避免攻击者轮换 User-Agent 绕过限速。 */
  const key = name + ":" + requestIpHash(req);
  let bucket = adminLoginRate.get(key);
  if (!bucket || now - bucket.start > windowMs) {
    bucket = { start: now, count: 0, blockedUntil: 0 };
    adminLoginRate.set(key, bucket);
  }
  if (bucket.blockedUntil > now) {
    return { ok: false, retryAfter: Math.ceil((bucket.blockedUntil - now) / 1000) };
  }
  if (bucket.count >= limit) {
    bucket.blockedUntil = now + windowMs;
    return { ok: false, retryAfter: Math.ceil(windowMs / 1000) };
  }
  bucket.count += 1;
  return { ok: true };
}
function adminLoginDelay() {
  return new Promise((resolve) => setTimeout(resolve, 180 + Math.floor(Math.random() * 160)));
}
function purgeAdminAuth(now) {
  for (const [key, value] of adminSessions) {
    if (!value || value.exp <= now) adminSessions.delete(key);
  }
  for (const [key, value] of adminDevices) {
    if (!value || value.exp <= now) adminDevices.delete(key);
  }
  for (const [key, value] of adminRelayTokens) {
    if (!value || value.exp <= now) adminRelayTokens.delete(key);
  }
  for (const [key, value] of adminLoginChallenges) {
    if (!value || value.exp <= now) adminLoginChallenges.delete(key);
  }
  for (const [key, value] of adminLoginRate) {
    if (!value || now - value.start > 10 * 60 * 1000) adminLoginRate.delete(key);
  }
  for (const [key, value] of optionGates) {
    if (!value || now - value.windowStart > 10 * 60 * 1000) optionGates.delete(key);
  }
}
setInterval(function () { try { purgeAdminAuth(Date.now()); } catch (e) {} }, 60 * 1000).unref();
function issueAdminChallenge(req) {
  const challengeId = crypto.randomBytes(18).toString("hex");
  const nonce = crypto.randomBytes(24).toString("hex");
  const now = Date.now();
  adminLoginChallenges.set(challengeId, {
    challengeId: challengeId,
    nonce: nonce,
    exp: now + ADMIN_LOGIN_CHALLENGE_TTL,
    used: false,
    uaHash: requestUaHash(req),
    ipHash: requestIpHash(req),
    created: now,
  });
  purgeAdminAuth(now);
  return {
    challengeId: challengeId,
    nonce: nonce,
    alg: "RSA-OAEP-256",
    keyId: ADMIN_LOGIN_KEY_ID,
    publicKey: ADMIN_LOGIN_PUBLIC_JWK,
    expiresIn: Math.floor(ADMIN_LOGIN_CHALLENGE_TTL / 1000),
    serverTime: now,
  };
}
function issueRelayToken(sessionToken, user, exp) {
  /* 每次开门签发一张只用于“非房主管理员 -> 房主内核”的限权令牌。
     多标签页各自持有一张，互不影响；它不是管理员会话令牌，
     不能访问任何 /__admin 管理接口，并随会话一起过期。 */
  const token = crypto.randomBytes(32).toString("hex");
  adminRelayTokens.set(token, {
    user: String(user || ""),
    exp: Number(exp) || (Date.now() + ADMIN_SESSION_TTL),
    created: Date.now(),
    sessionToken: String(sessionToken || ""),
  });
  return token;
}
function readAdminAuth() {
  const auth = readJsonFile(ADMIN_AUTH_FILE, null);
  if (!auth || !auth.username) return null;
  if (auth.hash && auth.salt) return auth;
  /* 兼容旧文件：只在首次启动迁移，迁移后磁盘上不再保留密码明文。 */
  if (auth.password) {
    const migrated = makeAdminAuth(auth.username, auth.password);
    try { writeJsonFile(ADMIN_AUTH_FILE, migrated); } catch (e) {}
    return migrated;
  }
  return null;
}
function bearerToken(req) {
  const raw = String(req.headers.authorization || "");
  const m = raw.match(/^Bearer\s+(.+)$/i);
  return m ? m[1].trim() : "";
}
function adminSessionToken(req) {
  /* 只从 HttpOnly 会话 Cookie 取令牌：管理员会话令牌不再暴露给页面 JS，
     也不接受 Bearer，避免 XSS 或旧 sessionStorage 令牌绕过设备绑定。 */
  return cookieValue(req, "noname_admin");
}
function adminDevice(req) {
  return cookieValue(req, ADMIN_DEVICE_COOKIE);
}
function adminSessionInfo(req) {
  const token = adminSessionToken(req);
  if (!token) return null;
  const session = adminSessions.get(token);
  if (!session) return null;
  const now = Date.now();
  if (session.exp <= now) { adminSessions.delete(token); return null; }
  /* 设备绑定由服务端校验：令牌必须和登录时下发的设备 Cookie 成对出现，
     并且设备记录本身未过期、仍指向同一个会话。 */
  const device = adminDevice(req);
  const deviceInfo = device ? adminDevices.get(device) : null;
  if (!deviceInfo || deviceInfo.exp <= now) return null;
  if (!session.device || device !== session.device) return null;
  if (deviceInfo.sessionToken !== token) return null;
  if (String(deviceInfo.user || "") !== String(session.user || "")) return null;
  /* 同一会话换到另一浏览器（UA 变化）时直接失效；手机浏览器升级 UA 很少发生。 */
  if (session.uaHash && session.uaHash !== requestUaHash(req)) return null;
  return { token, session };
}
function adminUser(req) {
  const info = adminSessionInfo(req);
  return info ? String(info.session.user || "") : "";
}
function adminSessionPayload(info) {
  const now = Date.now();
  return {
    user: info.session.user,
    created: info.session.created,
    expiresAt: info.session.exp,
    expiresIn: Math.max(0, Math.floor((info.session.exp - now) / 1000)),
    serverTime: now,
  };
}
function setAdminCookie(req, res, token, clear, device) {
  /* 管理员会话只允许 HTTPS：不依赖反代是否补 X-Forwarded-Proto，
     即使 hub 本地收到的是明文 HTTP，Set-Cookie 也必须带 Secure。 */
  const secure = true;
  const maxAge = Math.max(0, Math.floor(ADMIN_SESSION_TTL / 1000));
  const parts = [];
  const adminParts = clear
    ? ["noname_admin=", "Path=/", "Max-Age=0", "HttpOnly", "SameSite=Strict"]
    : ["noname_admin=" + encodeURIComponent(token), "Path=/", "Max-Age=" + maxAge, "HttpOnly", "SameSite=Strict"];
  /* 设备令牌单独一枚 HttpOnly Cookie，服务端记录并和会话绑定；
     旧 noname_ops_token 不再下发，同时清掉历史遗留值。 */
  const deviceParts = clear
    ? [ADMIN_DEVICE_COOKIE + "=", "Path=/", "Max-Age=0", "HttpOnly", "SameSite=Strict"]
    : [ADMIN_DEVICE_COOKIE + "=" + encodeURIComponent(device || ""), "Path=/", "Max-Age=" + maxAge, "HttpOnly", "SameSite=Strict"];
  const legacyParts = ["noname_ops_token=", "Path=/", "Max-Age=0", "HttpOnly", "SameSite=Lax"];
  if (secure) { adminParts.push("Secure"); deviceParts.push("Secure"); legacyParts.push("Secure"); }
  parts.push(adminParts.join("; "), deviceParts.join("; "), legacyParts.join("; "));
  res.setHeader("Set-Cookie", parts);
}

function portOpen(port) {
  return new Promise((resolve) => {
    const s = net.connect({ host: "127.0.0.1", port }, () => { s.destroy(); resolve(true); });
    s.setTimeout(700, () => { s.destroy(); resolve(false); });
    s.on("error", () => resolve(false));
  });
}

// 端口已监听不代表静态服务已 READY；等一次 HTTP 200 再放行，避免首屏 502
function coreHttpReady(port) {
  return new Promise((resolve) => {
    const req = https.get({ hostname: "127.0.0.1", port, path: "/", rejectUnauthorized: false, timeout: 1200 }, (res) => {
      res.resume();
      resolve(res.statusCode === 200);
    });
    req.on("error", () => resolve(false));
    req.on("timeout", () => { req.destroy(); resolve(false); });
  });
}

const startState = Object.create(null);
function ensureCore(name) {
  const core = CORES[name];
  if (!core) return Promise.resolve(false);
  if (startState[name]) return startState[name];
  startState[name] = (async () => {
    if (await portOpen(core.port)) return true;
    log("启动内核", name, core.unit);
    const units = [core.unit, ...(core.support || [])];
    const ok = await new Promise((resolve) => {
      execFile("systemctl", ["start", ...units], { timeout: 20000 }, (err) => {
        if (err) log("!! systemctl start 失败", units.join(","), String(err.message || err));
        resolve(!err);
      });
    });
    const deadline = Date.now() + START_WAIT_MS;
    while (Date.now() < deadline) {
      if ((await portOpen(core.port)) && (await coreHttpReady(core.port))) return true;
      await sleep(250);
    }
    log("!! 内核启动超时", name, "ok=" + ok);
    return false;
  })().finally(() => { setTimeout(() => { delete startState[name]; }, 1500); });
  return startState[name];
}

function readLaunch() {
  try { return fs.readFileSync(LAUNCH_FILE, "utf8"); }
  catch (e) { return "<!doctype html><meta charset='utf-8'><title>无名杀</title><h1>无名杀</h1><p><a href='/single/'>单机</a> · <a href='/online/'>联机</a></p>"; }
}
const LAUNCH_HTML = readLaunch();

function pathnameOf(req) {
  return String((req.url || "/").split("?")[0]);
}

function coreFromPath(pathname) {
  for (const name of CORE_NAMES) {
    const bases = [CORES[name].base].concat(CORES[name].aliases || []);
    for (const base of bases) {
      if (pathname === base || pathname.startsWith(base + "/")) return name;
    }
  }
  return null;
}

function cookieCore(req) {
  try {
    const m = String(req.headers.cookie || "").match(/(?:^|;\s*)noname_core=(single|online)(?:;|$)/);
    return m ? m[1] : null;
  } catch (e) { return null; }
}

function coreFromRequest(req) {
  const pathname = pathnameOf(req);
  const direct = coreFromPath(pathname);
  if (direct) return direct;
  try {
    const ref = new URL(String(req.headers.referer || ""));
    const fromRef = coreFromPath(ref.pathname);
    if (fromRef) return fromRef;
  } catch (e) {}
  return cookieCore(req);
}

function stripBase(core, rawUrl) {
  const u = new URL(String(rawUrl || "/"), "http://hub.local");
  const bases = [CORES[core].base].concat(CORES[core].aliases || []);
  let pathname = u.pathname;
  // 旧版兼容入口：静态目录本身就是 /legacy2 或 /single-legacy，不能像别名那样剥掉前缀
  if (core === "online" && (pathname === "/legacy2" || pathname.startsWith("/legacy2/") ||
      pathname === "/single-legacy" || pathname.startsWith("/single-legacy/"))) {
    return pathname + u.search;
  }
  for (const prefix of bases) {
    if (pathname === prefix || pathname.startsWith(prefix + "/")) {
      pathname = pathname.slice(prefix.length) || "/";
      break;
    }
  }
  return pathname + u.search;
}

function addCookie(headers, core) {
  const list = []
    .concat(headers["set-cookie"] || [])
    .filter(Boolean)
    .map((x) => String(x));
  list.push(`noname_core=${core}; Path=/; SameSite=Lax`);
  headers["set-cookie"] = list;
}

function rewriteLocation(core, location) {
  const loc = String(location || "");
  if (!loc.startsWith("/")) return loc;
  const base = CORES[core].base;
  if (loc === base || loc.startsWith(base + "/")) return loc;
  if (loc === "/legacy2" || loc.startsWith("/legacy2/")) return loc;
  if (loc === "/single-legacy" || loc.startsWith("/single-legacy/")) return loc;
  if (loc === "/") return base + "/";
  return base + loc;
}

function proxyToLobbyHttp(req, res, targetPath) {
  const headers = Object.assign({}, req.headers);
  headers.host = "127.0.0.1:" + LOBBY_PORT;
  const preq = http.request({
    hostname: "127.0.0.1",
    port: LOBBY_PORT,
    path: targetPath || "/",
    method: req.method,
    headers,
  }, (pres) => {
    res.writeHead(pres.statusCode || 200, pres.headers);
    pres.pipe(res);
  });
  preq.on("error", (e) => {
    log("!! lobby HTTP 反代失败", targetPath, e.message);
    if (!res.headersSent) {
      res.writeHead(502, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
      res.end(JSON.stringify({ ok: false, error: "lobby-unavailable" }));
    } else res.destroy();
  });
  req.pipe(preq);
}

function proxyToCore(req, res, core, targetPath) {
  const c = CORES[core];
  const headers = Object.assign({}, req.headers);
  headers.host = "127.0.0.1:" + c.port;
  headers["x-forwarded-prefix"] = c.base;
  headers["x-forwarded-host"] = String(req.headers.host || "");
  if (!headers["x-forwarded-for"]) headers["x-forwarded-for"] = String(req.socket.remoteAddress || "");
  const preq = https.request({
    hostname: "127.0.0.1",
    port: c.port,
    path: targetPath || "/",
    method: req.method,
    headers,
    rejectUnauthorized: false,
  }, (pres) => {
    const h = Object.assign({}, pres.headers);
    if (h.location) h.location = rewriteLocation(core, h.location);
    addCookie(h, core);
    res.writeHead(pres.statusCode || 200, h);
    pres.pipe(res);
  });
  preq.on("error", (e) => {
    log("!! 反代失败", core, targetPath, e.message);
    if (!res.headersSent) {
      res.writeHead(502, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      res.end(waitingPage(core, "内核连接失败，正在重试…"));
    } else res.destroy();
  });
  req.pipe(preq);
}

function waitingPage(core, message) {
  const base = CORES[core] ? CORES[core].base : "/";
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>无名杀 · 正在启动</title>
<style>html,body{height:100%;margin:0}body{display:flex;align-items:center;justify-content:center;
background:radial-gradient(circle at 50% 35%,#2a1f18,#120e0b 72%);color:#e8d9c5;
font:15px/1.7 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif}
.box{text-align:center;padding:28px 22px}.ring{width:52px;height:52px;margin:0 auto 20px;
border-radius:50%;border:3px solid rgba(200,160,100,.18);border-top-color:#c8a064;animation:spin .9s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}h1{font-size:22px;letter-spacing:.16em;margin:0 0 8px}
p{color:#9a8b78;margin:0 0 18px}a{color:#e6c885;text-decoration:none}
</style></head><body><div class="box"><div class="ring"></div><h1>无名杀</h1>
<p>${message}</p><p id="tip">首次进入约需几秒</p><a href="${base}/">手动重试</a></div>
<script>var n=0;setInterval(function(){n++;document.getElementById('tip').textContent='正在启动 '+n+'s';},1000);
setTimeout(function(){location.replace(location.href);},1800);</script></body></html>`;
}

const PRELOAD_SW = `self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(){});`;

function serveLaunchAsset(req, res, pathname) {
  const rel = decodeURIComponent(pathname.slice("/__launch-assets/".length));
  const file = path.resolve(LAUNCH_ASSET_ROOT, rel);
  if (file !== LAUNCH_ASSET_ROOT && !file.startsWith(LAUNCH_ASSET_ROOT + path.sep)) {
    res.writeHead(403); return res.end("Forbidden");
  }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not Found"); }
    const ext = path.extname(file).toLowerCase();
    const type = ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" :
      ext === ".svg" ? "image/svg+xml" : ext === ".gif" ? "image/gif" : "image/jpeg";
    res.writeHead(200, { "content-type": type, "cache-control": "public, max-age=86400" });
    res.end(data);
  });
}

function needsLegacyOnlineRedirect(req, pathname) {
  /* [legacy-removed] 2026-12-13: 旧版目录已清理，禁止再 302 到已删除路径。 */
  return false;
}

function needsLegacySingleRedirect(req, pathname) {
  /* [legacy-removed] 2026-12-13: 旧版目录已清理，禁止再 302 到已删除路径。 */
  return false;
}

async function handle(req, res) {
  const pathname = pathnameOf(req);

  // 账号/管理接口允许 WebView 的 data: 页面和跨源页面调用；普通静态资源仍按原逻辑。
  if (pathname.startsWith("/__account/") || pathname.startsWith("/__admin/")) {
    const apiOrigin = req.headers.origin;
    const allowedApiOrigin = !apiOrigin || apiOrigin === "null" ||
      apiOrigin === "https://www.rhfjmqsvd.nyat.app:62464";
    if (allowedApiOrigin) {
      res.setHeader("Access-Control-Allow-Origin", apiOrigin || "*");
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Credentials", "true");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
      res.setHeader("Access-Control-Max-Age", "600");
    }
    if (req.method === "OPTIONS") {
      res.writeHead(204, { "cache-control": "no-store" });
      return res.end();
    }
  }

  if (pathname === "/__alive") { res.writeHead(204, { "cache-control": "no-store" }); return res.end(); }

  // 临时 APK 上传入口：令牌校验，流式写临时文件，完成后原子改名。
  if (pathname === "/__apk_upload") {
    if (String(req.headers["x-upload-token"] || "") !== "87749920124f1b3870d46c4fad41bd18") {
      res.writeHead(403, { "content-type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify({ ok: false, error: "forbidden" }));
    }
    try { req.setTimeout(0); } catch (e) {}
    const dir = "/mnt/sdcard/WMX-1.11.6-online/apk";
    const tmp = dir + "/noname-full.apk.part";
    const dst = dir + "/noname-full.apk";
    const ws = fs.createWriteStream(tmp);
    let bytes = 0;
    req.on("data", c => { bytes += c.length; });
    req.pipe(ws);
    ws.on("finish", () => {
      try {
        fs.renameSync(tmp, dst);
        res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
        res.end(JSON.stringify({ ok: true, bytes }));
      } catch (e) {
        res.writeHead(500); res.end(JSON.stringify({ ok: false, error: String(e.message || e) }));
      }
    });
    ws.on("error", e => {
      try { res.writeHead(500); res.end(JSON.stringify({ ok: false, error: String(e.message || e) })); } catch (e2) {}
    });
    return;
  }

  /* 管理员写接口统一的同源检查；SameSite=Strict Cookie 之外再加一层 Origin 校验。 */
  if (req.method === "POST" && (
    pathname === "/__admin/login" || pathname === "/__admin/option-gate" ||
    pathname === "/__admin/heartbeat" || pathname === "/__admin/logout" ||
    pathname === "/__admin/launcher" || pathname === "/__admin/announcement" ||
    pathname === "/__admin/relay-auth"
  ) && !sameOrigin(req)) {
    return hubJson(res, 403, { ok: false, error: "bad-origin" });
  }

  if (pathname.startsWith("/ops/")) {
    return proxyToLobbyHttp(req, res, req.url);
  }

  if (pathname === "/__status") {
    const out = {};
    for (const name of CORE_NAMES) out[name] = { port: CORES[name].port, up: await portOpen(CORES[name].port) };
    res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
    return res.end(JSON.stringify(out));
  }

  /* APK 云更新专用：直接返回启动/更新页原始文件，不能被 gateway 的 HTML 注入改写，
     否则清单里的 SHA-256 与下载内容不一致，更新会一直失败。 */
  if ((pathname === "/apk-launcher-raw" || pathname === "/apk-update-raw") && req.method === "GET") {
    const fileName = pathname === "/apk-update-raw" ? "update.html" : "launcher.html";
    try {
      const raw = fs.readFileSync("/mnt/sdcard/WMX-1.11.6-online/" + fileName);
      res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "content-length": raw.length });
      return res.end(raw);
    } catch (e) {
      res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
      return res.end(fileName + " not found");
    }
  }

  /* v5 更新清单：固定从在线根 apk/ 读取，避免被其他静态路由带到旧副本。 */
  if ((pathname === "/online2/apk/manifest.json" || pathname === "/online2/apk/manifest.json.gz") && req.method === "GET") {
    const isGz = pathname.endsWith(".gz");
    const manifestPath = "/mnt/sdcard/WMX-1.11.6-online/apk/manifest.json" + (isGz ? ".gz" : "");
    try {
      const raw = fs.readFileSync(manifestPath);
      res.writeHead(200, {
        "content-type": isGz ? "application/gzip" : "application/json; charset=utf-8",
        "cache-control": "no-store",
        "content-length": raw.length,
      });
      return res.end(raw);
    } catch (e) {
      res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
      return res.end("manifest not found");
    }
  }

  /* v5 插件下载：插件 APK 放在 online2/apk/plugins/，只允许安全文件名。 */
  if (pathname.startsWith("/apk-plugin-") && req.method === "GET") {
    const pluginName = pathname.slice("/apk-plugin-".length);
    if (!/^[A-Za-z0-9._-]+\.apk$/.test(pluginName)) {
      res.writeHead(400, { "content-type": "text/plain; charset=utf-8" });
      return res.end("bad plugin name");
    }
    try {
      const raw = fs.readFileSync("/mnt/sdcard/WMX-1.11.6-online/online2/apk/plugins/" + pluginName);
      res.writeHead(200, {
        "content-type": "application/vnd.android.package-archive",
        "cache-control": "no-store",
        "content-length": raw.length,
      });
      return res.end(raw);
    } catch (e) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      return res.end("plugin not found");
    }
  }

  if (pathname === "/__launcher/config" && req.method === "GET") {
    return hubJson(res, 200, { ok: true, data: readLauncherConfig() });
  }

  if (pathname === "/__admin/login-challenge" && req.method === "GET") {
    const rate = adminRateLimit(req, "challenge", 30, 60 * 1000);
    if (!rate.ok) {
      res.setHeader("Retry-After", String(rate.retryAfter || 60));
      return hubJson(res, 429, { ok: false, error: "too-many-requests" });
    }
    return hubJson(res, 200, { ok: true, data: issueAdminChallenge(req) });
  }

  if (pathname === "/__admin/login" && req.method === "POST") {
    const auth = readAdminAuth();
    if (!auth) return hubJson(res, 503, { ok: false, error: "管理员账号未配置" });
    const rate = adminRateLimit(req, "login", 12, ADMIN_LOGIN_RATE_WINDOW);
    if (!rate.ok) {
      res.setHeader("Retry-After", String(rate.retryAfter || 300));
      await adminLoginDelay();
      return hubJson(res, 429, { ok: false, error: "尝试次数过多，请稍后再试" });
    }
    let body;
    try { body = JSON.parse((await readHubBody(req)) || "{}"); }
    catch (e) { return hubJson(res, 400, { ok: false, error: "请求格式错误" }); }
    /* 只接受挑战密文；明文用户名/密码请求一律拒绝，防止旧客户端绕过加密链路。 */
    const challengeId = String(body.challengeId || "");
    const envelope = body.envelope && typeof body.envelope === "object" ? body.envelope : null;
    if (!/^[a-f0-9]{16,64}$/.test(challengeId) || !envelope ||
        !envelope.iv || !envelope.data || !envelope.key ||
        String(envelope.iv).length > 128 || String(envelope.data).length > 4096 ||
        String(envelope.key).length > 1024) {
      await adminLoginDelay();
      return hubJson(res, 400, { ok: false, error: "需要安全登录" });
    }
    const challenge = adminLoginChallenges.get(challengeId);
    if (!challenge || challenge.used || challenge.exp <= Date.now() ||
        challenge.uaHash !== requestUaHash(req)) {
      await adminLoginDelay();
      return hubJson(res, 401, { ok: false, error: "登录挑战已失效，请重试" });
    }
    /* 无论后续解密/密码是否成功，挑战都只允许消费一次。 */
    challenge.used = true;
    adminLoginChallenges.delete(challengeId);
    let packet = null;
    try {
      /* 混合加密：AES-256-GCM 加密登录包，RSA-OAEP 只封装一次性 AES 密钥。
         这样密码长度不受 RSA 单块上限影响，密文完整性由 GCM 认证标签保证。 */
      const iv = Buffer.from(String(envelope.iv || ""), "base64");
      const data = Buffer.from(String(envelope.data || ""), "base64");
      const wrappedKey = Buffer.from(String(envelope.key || ""), "base64");
      if (iv.length !== 12 || data.length < 17 || wrappedKey.length < 128 || wrappedKey.length > 512) {
        throw new Error("bad envelope");
      }
      const rawKey = crypto.privateDecrypt({
        key: ADMIN_LOGIN_KEYS.privateKey,
        padding: ADMIN_LOGIN_PADDING,
        oaepHash: "sha256",
      }, wrappedKey);
      if (rawKey.length !== 32) throw new Error("bad key");
      const decipher = crypto.createDecipheriv("aes-256-gcm", rawKey, iv);
      decipher.setAuthTag(data.subarray(data.length - 16));
      const plain = Buffer.concat([decipher.update(data.subarray(0, data.length - 16)), decipher.final()]);
      packet = JSON.parse(plain.toString("utf8"));
    } catch (e) {
      await adminLoginDelay();
      return hubJson(res, 401, { ok: false, error: "用户名或密码错误" });
    }
    if (!packet || String(packet.cid || "") !== challengeId ||
        String(packet.n || "") !== challenge.nonce) {
      await adminLoginDelay();
      return hubJson(res, 401, { ok: false, error: "用户名或密码错误" });
    }
    const username = String(packet.u == null ? "" : packet.u).slice(0, 64);
    const password = String(packet.p == null ? "" : packet.p).slice(0, 128);
    const okUser = safeEqual(username, auth.username);
    const okPass = verifyAdminPassword(auth, password);
    if (!okUser || !okPass) {
      await adminLoginDelay();
      return hubJson(res, 401, { ok: false, error: "用户名或密码错误" });
    }
    const now = Date.now();
    const token = crypto.randomBytes(32).toString("hex");
    const device = crypto.randomBytes(32).toString("hex");
    const uaHash = requestUaHash(req);
    const exp = now + ADMIN_SESSION_TTL;
    adminSessions.set(token, { user: auth.username, exp: exp, created: now, device: device, uaHash: uaHash });
    adminDevices.set(device, { user: auth.username, exp: exp, created: now, sessionToken: token, uaHash: uaHash });
    setAdminCookie(req, res, token, false, device);
    /* 登录成功后重置本设备的失败计数，避免正常重登被自己之前的失败拖住。 */
    adminLoginRate.delete("login:" + requestIpHash(req));
    return hubJson(res, 200, {
      ok: true,
      data: {
        user: auth.username,
        expiresAt: exp,
        expiresIn: Math.floor(ADMIN_SESSION_TTL / 1000),
        serverTime: now
      }
    });
  }

  if (pathname === "/__admin/option-gate" && req.method === "POST") {
    const info = adminSessionInfo(req);
    if (!info) {
      if (adminSessionToken(req)) setAdminCookie(req, res, "", true);
      return hubJson(res, 401, { ok: false, error: "unauthorized" });
    }
    let body = {};
    try { body = JSON.parse((await readHubBody(req)) || "{}"); } catch (e) { body = {}; }
    const now = Date.now();
    let gate = optionGates.get(info.token);
    if (!gate || now - gate.windowStart > 10000) {
      gate = { windowStart: now, count: 0, last: 0 };
      optionGates.set(info.token, gate);
    }
    /* 防止误触/脚本连点：10 秒内最多放行 12 次，超过只拒绝本次，不注销会话。 */
    if (gate.count >= 12) {
      return hubJson(res, 429, { ok: false, error: "too-many-requests", data: adminSessionPayload(info) });
    }
    gate.count += 1;
    gate.last = now;
    /* 一次性票据只用于“已经过服务器”的证明，10 秒有效；游戏菜单本身仍在本地打开。 */
    const ticket = crypto.randomBytes(12).toString("hex");
    const tickets = global.__opsOptionTickets || (global.__opsOptionTickets = new Map());
    tickets.set(ticket, { token: info.token, exp: now + 10000, room: String(body.roomId || "").slice(0, 64) });
    for (const [k, v] of tickets) { if (!v || v.exp <= now) tickets.delete(k); }
    const relayToken = issueRelayToken(info.token, info.session.user, info.session.exp);
    return hubJson(res, 200, {
      ok: true,
      data: Object.assign({ allow: true, ticket, expiresIn: 10, relayToken: relayToken }, adminSessionPayload(info))
    });
  }

  /* 房主侧验证非房主管理员发来的“游戏转发令牌”。
     只校验令牌本身是否真实、未过期、作用域是否正确；它不是管理员会话令牌，
     不能访问 /__admin/session、/__admin/launcher 等管理接口。 */
  if (pathname === "/__admin/relay-auth" && req.method === "POST") {
    const token = bearerToken(req);
    const relay = token ? adminRelayTokens.get(token) : null;
    if (!relay || relay.exp <= Date.now()) {
      if (relay) adminRelayTokens.delete(token);
      return hubJson(res, 401, { ok: false, error: "unauthorized" });
    }
    return hubJson(res, 200, {
      ok: true,
      data: { user: relay.user, scope: "game-relay", expiresAt: relay.exp, serverTime: Date.now() }
    });
  }

  if (pathname === "/__admin/session" && req.method === "GET") {
    const info = adminSessionInfo(req);
    if (!info) {
      if (adminSessionToken(req)) setAdminCookie(req, res, "", true);
      return hubJson(res, 401, { ok: false, error: "unauthorized" });
    }
    return hubJson(res, 200, { ok: true, data: adminSessionPayload(info) });
  }

  if (pathname === "/__admin/heartbeat" && req.method === "POST") {
    const info = adminSessionInfo(req);
    if (!info) {
      if (adminSessionToken(req)) setAdminCookie(req, res, "", true);
      return hubJson(res, 401, { ok: false, error: "unauthorized" });
    }
    /* 心跳只验证和回传服务端剩余时效，不在客户端续期；有效期仍以登录后 30 分钟为准。 */
    return hubJson(res, 200, { ok: true, data: adminSessionPayload(info) });
  }

  if (pathname === "/__admin/game-token" && req.method === "GET") {
    const info = adminSessionInfo(req);
    if (!info) {
      if (adminSessionToken(req)) setAdminCookie(req, res, "", true);
      return hubJson(res, 401, { ok: false, error: "unauthorized" });
    }
    /* 兼容旧调用：只发游戏转发限权令牌，绝不把管理员会话令牌交给页面 JS。 */
    const relayToken = issueRelayToken(info.token, info.session.user, info.session.exp);
    return hubJson(res, 200, {
      ok: true,
      data: Object.assign({ relayToken: relayToken }, adminSessionPayload(info))
    });
  }

  if (pathname === "/__admin/logout" && req.method === "POST") {
    const token = adminSessionToken(req);
    const device = adminDevice(req);
    if (token) {
      const session = adminSessions.get(token);
      if (session && session.device) adminDevices.delete(session.device);
      for (const [key, value] of adminRelayTokens) {
        if (value && value.sessionToken === token) adminRelayTokens.delete(key);
      }
      adminSessions.delete(token);
    }
    if (device) adminDevices.delete(device);
    setAdminCookie(req, res, "", true);
    return hubJson(res, 200, { ok: true });
  }

  if (pathname === "/__admin/launcher" && req.method === "POST") {
    if (!adminUser(req)) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    try {
      const patch = JSON.parse((await readHubBody(req)) || "{}");
      const data = writeLauncherConfig(patch || {});
      return hubJson(res, 200, { ok: true, data });
    } catch (e) {
      return hubJson(res, 400, { ok: false, error: "保存失败" });
    }
  }

  if (pathname === "/__admin/announcement" && req.method === "POST") {
    if (!adminUser(req)) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    try {
      const patch = JSON.parse((await readHubBody(req, 16384)) || "{}");
      const data = writeAnnouncementConfig(patch || {});
      return hubJson(res, 200, { ok: true, data, user: adminUser(req) });
    } catch (e) {
      return hubJson(res, 400, { ok: false, error: String(e && e.message || "保存失败") });
    }
  }

  /* ---------------- 玩家账号：注册 / 登录 / 当前账号 / 退出 ---------------- */
  if (pathname === "/__account/count" && req.method === "GET") {
    return hubJson(res, 200, { ok: true, data: Object.assign({ count: readAccounts().accounts.length }, accountStorageInfo()) });
  }

  if (pathname === "/__account/register" && req.method === "POST") {
    let body;
    try { body = JSON.parse((await readHubBody(req)) || "{}"); }
    catch (e) { return hubJson(res, 400, { ok: false, error: "请求格式错误" }); }
    const username = normUsername(body.username, 24);
    const nickname = normNickname(body.nickname, 12) || username;
    const password = String(body.password == null ? "" : body.password).slice(0, 64);
    if (username.length < 2) return hubJson(res, 400, { ok: false, error: "账号至少 2 个字符" });
    if (!/^[A-Za-z0-9_\u4e00-\u9fa5.-]+$/.test(username)) {
      return hubJson(res, 400, { ok: false, error: "账号只能使用中文、字母、数字、下划线、点和横线" });
    }
    if (!nickname) return hubJson(res, 400, { ok: false, error: "名称不能为空" });
    const db = readAccounts();
    if (db.accounts.some((a) => String(a.username || "").toLowerCase() === username.toLowerCase())) {
      return hubJson(res, 409, { ok: false, error: "账号已存在" });
    }
    const account = {
      username,
      nickname,
      password,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    };
    /* 账号文件和新增记录都计入 100MB 上限；预留 4KB 覆盖 token 与格式化空白。 */
    const projected = accountFileBytes() + Buffer.byteLength(JSON.stringify(account, null, 2), "utf8") + 4096;
    if (projected > ACCOUNT_FILE_MAX_BYTES) {
      return hubJson(res, 409, { ok: false, error: "账号文件已达到 100MB 上限，暂时无法注册" });
    }
    db.accounts.push(account);
    makeAccountToken(account, db);
    setPlayerCookies(req, res, account, false);
    return hubJson(res, 200, { ok: true, data: Object.assign({ user: publicAccount(account), count: db.accounts.length }, accountStorageInfo()) });
  }

  if (pathname === "/__account/login" && req.method === "POST") {
    let body;
    try { body = JSON.parse((await readHubBody(req)) || "{}"); }
    catch (e) { return hubJson(res, 400, { ok: false, error: "请求格式错误" }); }
    const username = normUsername(body.username, 24);
    const password = String(body.password == null ? "" : body.password).slice(0, 64);
    if (!username) return hubJson(res, 400, { ok: false, error: "请输入账号" });
    const db = readAccounts();
    const account = db.accounts.find((a) => String(a.username || "").toLowerCase() === username.toLowerCase());
    if (!account) return hubJson(res, 401, { ok: false, error: "账号不存在" });
    if (String(account.password || "") && String(account.password) !== password) {
      return hubJson(res, 401, { ok: false, error: "账号或密码不正确" });
    }
    account.lastLoginAt = new Date().toISOString();
    makeAccountToken(account, db);
    setPlayerCookies(req, res, account, false);
    return hubJson(res, 200, { ok: true, data: Object.assign({ user: publicAccount(account), count: db.accounts.length }, accountStorageInfo()) });
  }

  if (pathname === "/__account/me" && req.method === "GET") {
    const account = accountFromReq(req);
    if (!account) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    return hubJson(res, 200, { ok: true, data: { user: publicAccount(account) } });
  }

  if (pathname === "/__account/logout" && req.method === "POST") {
    const token = cookieValue(req, PLAYER_COOKIE) || bearerToken(req);
    if (token) {
      const db = readAccounts();
      const account = db.accounts.find((a) => String(a.token || "") === token);
      if (account) {
        delete account.token;
        delete account.tokenExp;
        writeAccounts(db);
      }
    }
    setPlayerCookies(req, res, {}, true);
    return hubJson(res, 200, { ok: true });
  }


  /* ---------------- 玩家账号：战绩 / 录像（账号维度，服务端存储） ---------------- */
  if (pathname === "/__account/profile" && req.method === "GET") {
    const account = accountFromReq(req);
    if (!account) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    return hubJson(res, 200, { ok: true, data: accountProfile(account) });
  }

  if (pathname === "/__account/records" && req.method === "POST") {
    const account = accountFromReq(req);
    if (!account) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    let body;
    try { body = JSON.parse((await readHubBody(req, 256 * 1024)) || "{}"); }
    catch (e) { return hubJson(res, 400, { ok: false, error: "请求格式错误" }); }
    const records = cleanRecordPayload(body.gameRecord || body.records || {});
    if (!records) return hubJson(res, 400, { ok: false, error: "战绩数据格式错误" });
    const pd = playerDataFor(account.username, true);
    pd.item.records = records;
    pd.item.updatedAt = new Date().toISOString();
    savePlayerDataFor(account.username, pd.item);
    return hubJson(res, 200, { ok: true, data: { records } });
  }

  if (pathname === "/__account/replays" && req.method === "POST") {
    const account = accountFromReq(req);
    if (!account) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    let body;
    try { body = JSON.parse((await readHubBody(req, 13 * 1024 * 1024)) || "{}"); }
    catch (e) { return hubJson(res, 400, { ok: false, error: "录像数据过大或格式错误" }); }
    const video = cleanVideo(body.video || body);
    if (!video) return hubJson(res, 400, { ok: false, error: "录像数据格式错误" });
    const pd = playerDataFor(account.username, true);
    const key = String(video.time);
    let meta = pd.item.replays.find((r) => String(r.time) === key);
    if (!meta) {
      if (pd.item.replays.length >= 100) {
        const old = pd.item.replays.pop();
        try { fs.unlinkSync(replayFile(account.username, old.id)); } catch (e) {}
      }
      meta = {
        id: crypto.randomBytes(10).toString("hex"),
        time: video.time,
        name: Array.isArray(video.name) ? video.name.slice(0, 2).map((x) => cleanText(x, 80)) : [cleanText(video.name, 80), ""],
        mode: String(video.mode || "").slice(0, 40),
        win: !!video.win,
        createdAt: new Date().toISOString(),
        shared: false,
        shareId: "",
        size: 0,
      };
      pd.item.replays.unshift(meta);
    }
    ensureDir(replayOwnerDir(account.username));
    const file = replayFile(account.username, meta.id);
    fs.writeFileSync(file, JSON.stringify(video), { mode: 0o600 });
    try { meta.size = fs.statSync(file).size; } catch (e) {}
    pd.item.updatedAt = new Date().toISOString();
    savePlayerDataFor(account.username, pd.item);
    return hubJson(res, 200, { ok: true, data: { replay: publicReplay(meta), count: pd.item.replays.length } });
  }

  if (pathname.startsWith("/__account/replays/") && req.method === "GET") {
    const account = accountFromReq(req);
    if (!account) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    const id = decodeURIComponent(pathname.slice("/__account/replays/".length));
    const found = findReplayById(account.username, id);
    if (!found) return hubJson(res, 404, { ok: false, error: "录像不存在" });
    return hubJson(res, 200, { ok: true, data: { replay: publicReplay(found.meta), video: found.video } });
  }

  if (pathname.startsWith("/__account/replays/") && pathname.endsWith("/share") && req.method === "POST") {
    const account = accountFromReq(req);
    if (!account) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    const id = decodeURIComponent(pathname.slice("/__account/replays/".length, -"/share".length));
    const found = findReplayById(account.username, id);
    if (!found) return hubJson(res, 404, { ok: false, error: "录像不存在" });
    let body = {};
    try { body = JSON.parse((await readHubBody(req)) || "{}"); } catch (e) {}
    const shared = body.shared !== false;
    found.meta.shared = shared;
    if (shared && !found.meta.shareId) found.meta.shareId = crypto.randomBytes(18).toString("hex");
    if (!shared) found.meta.shareId = "";
    found.item.replays = found.item.replays.map((r) => String(r.id) === String(found.meta.id) ? found.meta : r);
    savePlayerDataFor(account.username, found.item);
    return hubJson(res, 200, { ok: true, data: {
      replay: publicReplay(found.meta),
      shareUrl: shared ? "/__share/replay/" + found.meta.shareId : "",
    } });
  }

  if (pathname.startsWith("/__account/replays/") && req.method === "DELETE") {
    const account = accountFromReq(req);
    if (!account) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    const id = decodeURIComponent(pathname.slice("/__account/replays/".length));
    const pd = playerDataFor(account.username, false);
    if (!pd) return hubJson(res, 404, { ok: false, error: "录像不存在" });
    const idx = pd.item.replays.findIndex((r) => String(r.id) === String(id));
    if (idx < 0) return hubJson(res, 404, { ok: false, error: "录像不存在" });
    pd.item.replays.splice(idx, 1);
    try { fs.unlinkSync(replayFile(account.username, id)); } catch (e) {}
    savePlayerDataFor(account.username, pd.item);
    return hubJson(res, 200, { ok: true, data: { count: pd.item.replays.length } });
  }

  /* ---------------- 管理员：账号列表 / 删除账号 / 清理战绩录像 ---------------- */
  if (pathname === "/__admin/accounts" && req.method === "GET") {
    if (!adminUser(req)) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    const db = readAccounts();
    const pdb = readPlayerData();
    const list = db.accounts.map((a) => {
      const pd = pdb.users[playerKey(a.username)] || { records: {}, replays: [] };
      return {
        username: String(a.username || ""), nickname: String(a.nickname || a.username || ""),
        createdAt: a.createdAt || "", lastLoginAt: a.lastLoginAt || "",
        records: pd.records || {}, replayCount: Array.isArray(pd.replays) ? pd.replays.length : 0,
        replayBytes: Array.isArray(pd.replays) ? pd.replays.reduce((n, r) => n + Number(r.size || 0), 0) : 0,
      };
    });
    list.sort((a, b) => String(b.lastLoginAt || "").localeCompare(String(a.lastLoginAt || "")));
    return hubJson(res, 200, { ok: true, data: Object.assign({ accounts: list, count: list.length }, accountStorageInfo()) });
  }

  if (pathname === "/__admin/account/profile" && req.method === "POST") {
    if (!adminUser(req)) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    let body;
    try { body = JSON.parse((await readHubBody(req)) || "{}"); } catch (e) { return hubJson(res, 400, { ok: false, error: "请求格式错误" }); }
    const db = readAccounts();
    const account = db.accounts.find((a) => String(a.username || "").toLowerCase() === String(body.username || "").toLowerCase());
    if (!account) return hubJson(res, 404, { ok: false, error: "账号不存在" });
    return hubJson(res, 200, { ok: true, data: accountProfile(account) });
  }

  if (pathname === "/__admin/account/delete" && req.method === "POST") {
    if (!adminUser(req)) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    let body;
    try { body = JSON.parse((await readHubBody(req)) || "{}"); } catch (e) { return hubJson(res, 400, { ok: false, error: "请求格式错误" }); }
    const username = String(body.username || "");
    const db = readAccounts();
    const idx = db.accounts.findIndex((a) => String(a.username || "").toLowerCase() === username.toLowerCase());
    if (idx < 0) return hubJson(res, 404, { ok: false, error: "账号不存在" });
    db.accounts.splice(idx, 1);
    writeAccounts(db);
    const pdb = readPlayerData();
    delete pdb.users[playerKey(username)];
    writePlayerData(pdb);
    try { fs.rmSync(replayOwnerDir(username), { recursive: true, force: true }); } catch (e) {}
    return hubJson(res, 200, { ok: true, data: Object.assign({ count: db.accounts.length }, accountStorageInfo()) });
  }

  if (pathname === "/__admin/account/records/reset" && req.method === "POST") {
    if (!adminUser(req)) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    let body;
    try { body = JSON.parse((await readHubBody(req)) || "{}"); } catch (e) { return hubJson(res, 400, { ok: false, error: "请求格式错误" }); }
    const pd = playerDataFor(body.username, true);
    if (!pd) return hubJson(res, 404, { ok: false, error: "账号不存在" });
    pd.item.records = {};
    pd.item.updatedAt = new Date().toISOString();
    savePlayerDataFor(body.username, pd.item);
    return hubJson(res, 200, { ok: true, data: { records: {} } });
  }

  if (pathname === "/__admin/account/replay/share" && req.method === "POST") {
    if (!adminUser(req)) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    let body;
    try { body = JSON.parse((await readHubBody(req)) || "{}"); } catch (e) { return hubJson(res, 400, { ok: false, error: "请求格式错误" }); }
    const pd = playerDataFor(body.username, false);
    if (!pd) return hubJson(res, 404, { ok: false, error: "账号不存在" });
    const found = findReplayById(pd.item.username || body.username, body.id);
    if (!found) return hubJson(res, 404, { ok: false, error: "录像不存在" });
    const shared = body.shared !== false;
    found.meta.shared = shared;
    if (shared && !found.meta.shareId) found.meta.shareId = crypto.randomBytes(18).toString("hex");
    if (!shared) found.meta.shareId = "";
    found.item.replays = found.item.replays.map((r) => String(r.id) === String(found.meta.id) ? found.meta : r);
    savePlayerDataFor(found.item.username || pd.item.username || body.username, found.item);
    return hubJson(res, 200, { ok: true, data: {
      replay: publicReplay(found.meta),
      shareUrl: shared ? "/__share/replay/" + found.meta.shareId : "",
    } });
  }

  if (pathname === "/__admin/account/replay/delete" && req.method === "POST") {
    if (!adminUser(req)) return hubJson(res, 401, { ok: false, error: "unauthorized" });
    let body;
    try { body = JSON.parse((await readHubBody(req)) || "{}"); } catch (e) { return hubJson(res, 400, { ok: false, error: "请求格式错误" }); }
    const pd = playerDataFor(body.username, false);
    if (!pd) return hubJson(res, 404, { ok: false, error: "账号不存在" });
    const idx = pd.item.replays.findIndex((r) => String(r.id) === String(body.id));
    if (idx < 0) return hubJson(res, 404, { ok: false, error: "录像不存在" });
    pd.item.replays.splice(idx, 1);
    try { fs.unlinkSync(replayFile(pd.item.username || body.username, body.id)); } catch (e) {}
    savePlayerDataFor(pd.item.username || body.username, pd.item);
    return hubJson(res, 200, { ok: true, data: { count: pd.item.replays.length } });
  }

  /* ---------------- 公开分享页：只读，不暴露账号密码 ---------------- */
  if (pathname.startsWith("/__share/replay/") && req.method === "GET") {
    const rest = pathname.slice("/__share/replay/".length);
    const token = decodeURIComponent(rest.split("/")[0] || "");
    const sub = rest.slice(rest.indexOf("/") >= 0 ? rest.indexOf("/") + 1 : rest.length);
    const found = findShareReplay(token);
    if (!found) {
      res.writeHead(404, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      return res.end("<!doctype html><meta charset='utf-8'><title>录像不存在</title><body style='background:#12100d;color:#e8d8bc;font-family:sans-serif;padding:40px'>录像不存在或分享已取消。</body>");
    }
    if (sub === "data") {
      return hubJson(res, 200, { ok: true, data: { replay: publicReplay(found.meta), video: found.video } });
    }
    const title = cleanText((found.meta.name || [])[0] || "无名杀录像", 60);
    const dateStr = String(found.meta.createdAt || "").replace("T", " ").slice(0, 16);
    const html = "<!doctype html><html lang='zh-CN'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>" +
      "<title>" + title + " · 无名杀录像</title><body style='margin:0;background:#12100d;color:#eadcc6;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Microsoft YaHei,sans-serif'>" +
      "<main style='max-width:560px;margin:0 auto;padding:28px 20px'><p style='color:#9e8b6e;font-size:12px;letter-spacing:.16em'>无名杀 · 云端录像</p>" +
      "<h1 style='font-size:24px;margin:8px 0 4px'>" + title + "</h1>" +
      "<p style='color:#b6a58b;font-size:13px'>" + dateStr + " · 分享者 " + cleanText(found.username, 40) + "</p>" +
      "<div style='margin:24px 0;padding:18px;border:1px solid rgba(201,164,92,.28);border-radius:12px;background:rgba(255,255,255,.03);line-height:1.9;font-size:14px'>" +
      "模式：" + cleanText(found.meta.mode || "未知", 40) + "<br>对局：" + cleanText((found.meta.name || [])[1] || "", 80) + "<br>结果：" + (found.meta.win ? "胜利" : "失败") + "</div>" +
      "<a href='/online2/?shareReplay=" + encodeURIComponent(token) + "' style='display:block;text-align:center;padding:13px;border-radius:9px;background:#c9a45c;color:#1a1510;text-decoration:none;font-weight:700'>在无名杀中观看</a>" +
      "<p style='color:#7f705d;font-size:11px;margin-top:16px'>打开后会载入该录像；分享链接无需登录即可观看。</p></main></body></html>";
    res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
    return res.end(html);
  }

  if (pathname === "/__online-account.js" || pathname === "/__online-room.js") {
    const file = pathname === "/__online-room.js" ? "online-room.js" : "online-account.js";
    fs.readFile(path.join(HERE, file), (err, data) => {
      if (err) { res.writeHead(404, { "cache-control": "no-store" }); return res.end("Not Found"); }
      res.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" });
      res.end(data);
    });
    return;
  }

  if (pathname === "/__online-admin.js") {
    fs.readFile(path.join(HERE, "online-admin.js"), (err, data) => {
      if (err) { res.writeHead(404, { "cache-control": "no-store" }); return res.end("Not Found"); }
      res.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" });
      res.end(data);
    });
    return;
  }

  if (pathname.startsWith("/__launch-assets/")) return serveLaunchAsset(req, res, pathname);

  // 浏览器请求 /single、/single/ 时补斜杠，避免相对路径跑到根目录
  if (pathname === "/single" || pathname === "/single/") {
    res.writeHead(302, { location: "/single2/" + (req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : ""), "cache-control": "no-store" });
    return res.end();
  }
  if (pathname === "/online" || pathname === "/online/") {
    res.writeHead(302, { location: "/online2/" + (req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : ""), "cache-control": "no-store" });
    return res.end();
  }
  /* 旧 Android（Chrome <84）直接送到旧版兼容入口，避免新版语法错误页。 */
  if (needsLegacySingleRedirect(req, pathname)) {
    const suffix = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
    res.writeHead(302, { location: "/single-legacy/" + suffix, "cache-control": "no-store" });
    return res.end();
  }
  if (needsLegacyOnlineRedirect(req, pathname)) {
    const suffix = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
    res.writeHead(302, { location: "/legacy2/" + suffix, "cache-control": "no-store" });
    return res.end();
  }

  if (pathname === "/single2" || pathname === "/online2" || pathname === "/legacy2" || pathname === "/single-legacy") {
    res.writeHead(308, { location: pathname + "/" + (req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : ""), "cache-control": "no-store" });
    return res.end();
  }

  if (pathname === "/" || pathname === "/index.html") {
    res.writeHead(200, {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "x-frame-options": "DENY",
      "referrer-policy": "no-referrer",
      "permissions-policy": "camera=(), microphone=(), geolocation=()",
    });
    return res.end(LAUNCH_HTML);
  }

  // 原版 1.11.6 的浏览器启动钩子；放在前缀下时必须是相对导入
  if (pathname.endsWith("/preload.js")) {
    res.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache" });
    return res.end('export { default } from "./noname/init/browser.js";\n');
  }
  if (pathname.endsWith("/jit-test.ts") || pathname === "/jit-test.ts") {
    res.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache" });
    return res.end('export const text = "ok";\n');
  }
  if (pathname.endsWith("/service-worker.js") || pathname === "/service-worker.js") {
    res.writeHead(200, { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-cache" });
    return res.end(PRELOAD_SW);
  }

  /* 旧 Android（Chrome <84）直接送到旧版兼容入口，避免新版语法错误页。 */
  if (needsLegacyOnlineRedirect(req, pathname)) {
    const suffix = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
    res.writeHead(302, { location: "/legacy2/" + suffix, "cache-control": "no-store" });
    return res.end();
  }

  /* 联机入口要求先有玩家账号；分享录像链接是只读例外。 */
  if ((pathname === "/online2/" || pathname === "/online2/index.html" ||
       pathname === "/online/" || pathname === "/online/index.html" ||
       pathname === "/legacy2/" || pathname === "/legacy2/index.html" ||
       pathname === "/online2/legacy2/" || pathname === "/online2/legacy2/index.html") &&
      req.method === "GET" && String(req.headers.accept || "").toLowerCase().includes("text/html") && !accountFromReq(req)) {
    let shareOk = false;
    try {
      const shareToken = new URL(String(req.url || "/"), "http://hub.local").searchParams.get("shareReplay") || "";
      shareOk = !!findShareReplay(shareToken);
    } catch (e) {}
    if (!shareOk) {
      const next = pathname;
      res.writeHead(302, { location: "/?account=1&next=" + next, "cache-control": "no-store" });
      return res.end();
    }
  }

  /* [ops] 兼容旧版缓存页：旧页面在根路径下按 /extension、/noname 等相对路径取资源，
     没有 noname_core Cookie 时不能直接 404；统一转到 legacy2 的旧版资源目录。 */
  if (!coreFromRequest(req) && (pathname === "/noname.js" || /^\/(?:extension|character|card|mode|noname|image|audio|background|theme)\//.test(pathname))) {
    const okLegacy = await ensureCore("online");
    if (!okLegacy) {
      res.writeHead(503, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      return res.end(waitingPage("online", "旧版内核启动失败，正在重试…"));
    }
    proxyToCore(req, res, "online", "/legacy2" + req.url);
    return;
  }
  const core = coreFromRequest(req);
  if (!core) {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    return res.end("Not Found");
  }
  const ok = await ensureCore(core);
  if (!ok) {
    res.writeHead(503, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
    return res.end(waitingPage(core, "内核启动失败，正在重试…"));
  }
  proxyToCore(req, res, core, stripBase(core, req.url));
}

function httpHandler(req, res) {
  const host = String(req.headers.host || "127.0.0.1").toLowerCase().split(":")[0];
  const forwardedHttps = String(req.headers["x-forwarded-proto"] || "").toLowerCase().includes("https");
  const lan = forwardedHttps || host === "localhost" || host === "127.0.0.1" || host === "::1" ||
    /^192\.168\./.test(host) || /^10\./.test(host) || /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(host);
  if (lan) {
    handle(req, res).catch((e) => {
      log("!! 请求异常", e && e.stack || e);
      if (!res.headersSent) res.writeHead(500);
      res.end("hub error");
    });
    return;
  }
  const hostOnly = String(req.headers.host || "").split(":")[0];
  const portPart = String(req.headers.host || "").includes(":") ? ":" + String(req.headers.host).split(":").pop() : ":" + PORT;
  const loc = "https://" + hostOnly + portPart + (req.url || "/");
  res.writeHead(301, { Location: loc, "content-type": "text/plain; charset=utf-8" });
  res.end("正在跳转到安全连接：" + loc);
}

function httpsHandler(req, res) {
  handle(req, res).catch((e) => {
    log("!! HTTPS 请求异常", e && e.stack || e);
    if (!res.headersSent) res.writeHead(500);
    res.end("hub error");
  });
}

function handleUpgrade(req, socket, head) {
  const pathname = pathnameOf(req);
  // 联机大厅：无论哪个内核页面，统一走 6071
  if (pathname === "/ws" || pathname === "/lobby") {
    ensureCore("online").then((ok) => {
      if (!ok) return socket.destroy();
      const up = net.connect(LOBBY_PORT, "127.0.0.1", () => {
        let hs = "GET " + req.url + " HTTP/1.1\r\n";
        const h = req.headers;
        for (const k of Object.keys(h)) hs += k + ": " + h[k] + "\r\n";
        hs += "\r\n";
        up.write(hs);
        if (head && head.length) up.write(head);
        socket.pipe(up); up.pipe(socket);
      });
      up.on("error", () => socket.destroy());
      socket.on("error", () => up.destroy());
      up.setNoDelay(true); socket.setNoDelay(true);
    }).catch(() => socket.destroy());
    return;
  }

  const core = coreFromRequest(req);
  if (!core) return socket.destroy();
  ensureCore(core).then((ok) => {
    if (!ok) return socket.destroy();
    const c = CORES[core];
    const up = net.connect(c.port, "127.0.0.1", () => {
      let hs = "GET " + stripBase(core, req.url) + " HTTP/1.1\r\n";
      const h = req.headers;
      for (const k of Object.keys(h)) hs += k + ": " + h[k] + "\r\n";
      hs += "\r\n";
      up.write(hs);
      if (head && head.length) up.write(head);
      socket.pipe(up); up.pipe(socket);
    });
    up.on("error", () => socket.destroy());
    socket.on("error", () => up.destroy());
    up.setNoDelay(true); socket.setNoDelay(true);
  }).catch(() => socket.destroy());
}

const tlsOpts = { key: fs.readFileSync(KEY_FILE), cert: fs.readFileSync(CERT_FILE) };
const secureServer = https.createServer(tlsOpts, httpsHandler);
secureServer.requestTimeout = 0;
const plainServer = http.createServer(httpHandler);
plainServer.requestTimeout = 0;
for (const s of [secureServer, plainServer]) { s.keepAliveTimeout = 65000; s.headersTimeout = 70000; }
secureServer.on("upgrade", handleUpgrade);
plainServer.on("upgrade", handleUpgrade);
secureServer.on("tlsClientError", () => {});

for (const p of PORTS) {
  const demux = net.createServer((socket) => {
    socket.on("error", () => {});
    socket.once("data", (buf) => {
      socket.pause();
      socket.unshift(buf);
      if (buf[0] === 0x16) secureServer.emit("connection", socket);
      else plainServer.emit("connection", socket);
      process.nextTick(() => socket.resume());
    });
  });
  demux.on("error", (e) => log("!! 端口 " + p + " 监听失败:", e.message));
  demux.listen(p, BIND_HOST, () => log("启动器监听 " + BIND_HOST + ":" + p));
}
log("单机内核:", CORES.single.port, "联机内核:", CORES.online.port, "大厅:", LOBBY_PORT);
