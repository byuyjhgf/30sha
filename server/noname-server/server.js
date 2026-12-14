#!/usr/bin/env node
/**
 * 无名杀 · 运营服务端（独立程序）
 *
 * 设计边界（GPLv3 合规）：
 *  - 本文件不 import、不复制无名杀任何代码
 *  - 与客户端只通过 HTTP/JSON 公开协议通信
 *  - 只管理"运营参数"，不承载游戏规则逻辑
 *  - 游戏本体（客户端）保持完整可玩，本服务不参与游戏运行
 */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT || 6080);
const HOST = process.env.HOST || "127.0.0.1";
const DATA_DIR = path.join(__dirname, "data");
const CONFIG_FILE = path.join(DATA_DIR, "config.json");
const GAME_CONFIG_FILE = path.join(DATA_DIR, "game-config.json");
const TOKEN_FILE = path.join(DATA_DIR, "admin.token");
const AUTH_FILE = path.join(DATA_DIR, "admin.auth.json");
const ACCOUNT_FILE = path.join(DATA_DIR, "accounts.json");
const ACCOUNT_LIMIT = 200;
const ACCOUNT_TTL = 30 * 24 * 60 * 60 * 1000;
const ADMIN_HTML = path.join(__dirname, "admin.html");

// 登录会话（内存，重启后失效）
const sessions = new Map(); // token -> { user, exp }
/* [ops] 玩家账号会话（明文口令、无验证码；仅用于亲友内网局） */
const accountSessions = new Map(); // token -> { username, exp }
/* [ops] 登录失败限速：同 IP 10 分钟内 5 次失败先锁 10 分钟，防止公网被撞库 */
const loginFails = new Map(); // ip -> { n, first, until }
const SESSION_TTL = 24 * 60 * 60 * 1000;

function log(...a) {
  console.log(new Date().toISOString().replace("T", " ").slice(0, 19), ...a);
}

/* ---------------- 默认参数（运营层，非游戏规则） ---------------- */

const DEFAULTS = {
  siteName: "无名杀",
  subtitle: "运营版",
  announcement: "",
  announcementLevel: "info", // info | warn
  welcome: "",
  idleMinutes: 5,
  branding: {
    primaryColor: "",
    footer: "",
  },
  online: {
    enabled: false,
    note: "联机服务尚未启用",
    wsPath: "/ws",
  },
  lobby: {
    enabled: true,
    maxRooms: 20,
    maxPlayers: 8,
    roomIdLength: 6,
    allowObserver: true,
    motd: "欢迎来到联机大厅",
  },
  game: {
    unlockAll: true,
    allowAllModes: true,
  },
  feature: {
    allowGuest: true,
    showVersion: true,
  },
  updatedAt: null,
  updatedBy: null,
};

function deepMerge(base, patch) {
  const out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
  for (const k of Object.keys(patch || {})) {
    const v = patch[k];
    if (v && typeof v === "object" && !Array.isArray(v) && base && typeof base[k] === "object") {
      out[k] = deepMerge(base[k], v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

/* ---------------- 存储 ---------------- */

function ensureData() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(TOKEN_FILE)) {
    const token = crypto.randomBytes(24).toString("hex");
    fs.writeFileSync(TOKEN_FILE, token, { mode: 0o600 });
    log("========================================");
    log("首次启动，已生成管理密钥：");
    log("  " + token);
    log("（保存于 " + TOKEN_FILE + "，可随时查看）");
    log("========================================");
  }
  if (!fs.existsSync(AUTH_FILE)) {
    // 登录制账号，可在 data/admin.auth.json 里直接改。
    // 开源仓库不内置默认口令：可用 INIT_ADMIN_USER / INIT_ADMIN_PASSWORD
    // 环境变量指定首次账号；未指定时生成一次性随机密码并在启动日志打印。
    const initialPassword =
      process.env.INIT_ADMIN_PASSWORD || crypto.randomBytes(12).toString("hex");
    const auth = {
      username: process.env.INIT_ADMIN_USER || "root",
      password: initialPassword,
    };
    fs.writeFileSync(AUTH_FILE, JSON.stringify(auth, null, 2), { mode: 0o600 });
    log("已创建登录账号：" + auth.username);
    if (!process.env.INIT_ADMIN_PASSWORD) {
      log("首次启动随机初始密码（仅显示一次，也可直接编辑 data/admin.auth.json）：");
      log("  " + initialPassword);
    }
  }
}

function readAuth() {
  try {
    const j = JSON.parse(fs.readFileSync(AUTH_FILE, "utf8"));
    return { username: String(j.username || "root"), password: String(j.password || "") };
  } catch (e) {
    return { username: "root", password: "" };
  }
}

function readToken() {
  try {
    return fs.readFileSync(TOKEN_FILE, "utf8").trim();
  } catch (e) {
    return "";
  }
}

/* ---------------- 玩家账号（明文，无验证码，上限 200） ---------------- */

function readAccounts() {
  try {
    const j = JSON.parse(fs.readFileSync(ACCOUNT_FILE, "utf8"));
    if (j && Array.isArray(j.accounts)) return j;
  } catch (e) {}
  return { accounts: [] };
}

function writeAccounts(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = ACCOUNT_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, ACCOUNT_FILE);
}

function accountPublic(a) {
  return { username: a.username, nickname: a.nickname || a.username };
}

function accountToken(a, db) {
  const token = crypto.randomBytes(24).toString("hex");
  const exp = Date.now() + ACCOUNT_TTL;
  accountSessions.set(token, { username: a.username, exp });
  /* 盒子每天 06:30 会重启：令牌必须落到 accounts.json，否则所有账号每天都要重登 */
  a.token = token;
  a.tokenExp = exp;
  if (db) writeAccounts(db);
  return token;
}

function accountFromReq(req) {
  const auth = String(req.headers.authorization || "");
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token) return null;
  const rec = accountSessions.get(token);
  if (rec && rec.exp >= Date.now()) {
    const db0 = readAccounts();
    const a0 = db0.accounts.find((x) => x.username === rec.username);
    if (a0) return a0;
  }
  if (rec) accountSessions.delete(token);
  /* 服务重启后内存表为空，用持久化令牌恢复会话 */
  const db = readAccounts();
  const a = db.accounts.find((x) => x.token === token && Number(x.tokenExp || 0) > Date.now());
  if (!a) return null;
  accountSessions.set(token, { username: a.username, exp: Number(a.tokenExp) });
  return a;
}

function normAccountName(v, max) {
  return String(v == null ? "" : v)
    .replace(/[\u0000-\u001f\u007f<>"'`&]/g, "")
    .trim()
    .slice(0, max || 16);
}

function readConfig() {
  let stored = {};
  try {
    stored = JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"));
  } catch (e) {
    stored = {};
  }
  return deepMerge(DEFAULTS, stored);
}

function writeConfig(obj, by) {
  const next = deepMerge(DEFAULTS, obj || {});
  next.updatedAt = new Date().toISOString();
  next.updatedBy = by || "admin";
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = CONFIG_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(next, null, 2));
  fs.renameSync(tmp, CONFIG_FILE);
  return next;
}

/* ---------------- 工具 ---------------- */

function readGameConfig() {
  try {
    const o = JSON.parse(fs.readFileSync(GAME_CONFIG_FILE, "utf8"));
    return o && typeof o === "object" ? o : {};
  } catch (e) {
    return {};
  }
}

function writeGameConfig(patch, by) {
  const cur = readGameConfig();
  const next = Object.assign({}, cur, patch || {});
  next.updatedAt = new Date().toISOString();
  next.updatedBy = by || "admin";
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = GAME_CONFIG_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(next, null, 2));
  fs.renameSync(tmp, GAME_CONFIG_FILE);
  return next;
}

function sendJson(res, obj, code) {
  const body = JSON.stringify(obj);
  res.writeHead(code || 200, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "content-length": Buffer.byteLength(body),
  });
  res.end(body);
}

function sendFile(res, file, type) {
  fs.readFile(file, (err, buf) => {
    if (err) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      return res.end("404");
    }
    res.writeHead(200, {
      "content-type": type || "text/html; charset=utf-8",
      "cache-control": "no-store",
      "content-length": buf.length,
    });
    res.end(buf);
  });
}

function readBody(req, limit) {
  const max = limit || 1024 * 1024;
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > max) {
        reject(new Error("请求体过大"));
        req.destroy();
      } else {
        chunks.push(c);
      }
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function timingSafeEqual(a, b) {
  const ba = Buffer.from(String(a || ""));
  const bb = Buffer.from(String(b || ""));
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

function currentUser(req) {
  const auth = String(req.headers.authorization || "");
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";

  // 1) 登录会话
  if (token) {
    const s = sessions.get(token);
    if (s) {
      if (s.exp > Date.now()) return s.user;
      sessions.delete(token);
    }
  }
  // 2) 兼容旧的管理密钥
  const legacy = readToken();
  if (legacy && token && timingSafeEqual(token, legacy)) return "root";
  return null;
}

function isAdmin(req) {
  return Boolean(currentUser(req));
}


/* [ops] 内部服务调用：房间服务(6081) / 房间池(9445)。只在本机回环，不经公网。 */
function internalJson(method, port, pathname, bodyObj) {
  return new Promise((resolve) => {
    const payload = bodyObj === undefined ? null : JSON.stringify(bodyObj);
    const req = http.request(
      { hostname: "127.0.0.1", port, path: pathname, method,
        headers: payload ? { "content-type": "application/json", "content-length": Buffer.byteLength(payload) } : {} },
      (r) => {
        let d = "";
        r.on("data", (c) => (d += c));
        r.on("end", () => {
          let j = null;
          try { j = JSON.parse(d); } catch (e) {}
          resolve({ code: r.statusCode || 0, json: j, raw: d });
        });
      }
    );
    req.on("error", (e) => resolve({ code: 0, error: String(e && e.message || e) }));
    req.setTimeout(4000, () => req.destroy(new Error("timeout")));
    if (payload) req.write(payload);
    req.end();
  });
}

/* ---------------- 路由 ---------------- */

const server = http.createServer(async (req, res) => {
  const parsed = new URL(req.url || "/", "http://localhost");
  const p = parsed.pathname;

  // 公开：运营参数（供客户端拉取）
  if (p === "/api/config" && req.method === "GET") {
    const cfg = readConfig();
    return sendJson(res, { ok: true, data: cfg });
  }

  // 公开：全局游戏配置（管理员在游戏内改的设置，所有玩家共用）
  if (p === "/api/game/config" && req.method === "GET") {
    return sendJson(res, { ok: true, data: readGameConfig() });
  }

  // 管理：写入全局游戏配置（合并 patch）
  if (p === "/api/game/config" && req.method === "POST") {
    if (!isAdmin(req)) return sendJson(res, { ok: false, error: "unauthorized" }, 401);
    try {
      const raw = await readBody(req, 2 * 1024 * 1024);
      const body = JSON.parse(raw || "{}");
      const patch = body && typeof body.patch === "object" && body.patch ? body.patch : body;
      const next = writeGameConfig(patch, currentUser(req) || "admin");
      return sendJson(res, { ok: true, data: next });
    } catch (e) {
      return sendJson(res, { ok: false, error: String((e && e.message) || e) }, 400);
    }
  }

  // 健康检查
  if (p === "/api/health") {
    return sendJson(res, { ok: true, ts: Date.now() });
  }

  /* ---------------- 玩家账号：注册 / 登录 / 会话 ---------------- */
  if (p === "/api/account/count" && req.method === "GET") {
    const db = readAccounts();
    return sendJson(res, { ok: true, data: { count: db.accounts.length, limit: ACCOUNT_LIMIT } });
  }

  if (p === "/api/account/register" && req.method === "POST") {
    try {
      const body = JSON.parse((await readBody(req)) || "{}");
      const username = normAccountName(body.username, 16);
      const password = String(body.password == null ? "" : body.password).slice(0, 32);
      const nickname = normAccountName(body.nickname, 16) || username;
      if (username.length < 2) return sendJson(res, { ok: false, error: "账号至少 2 个字符" }, 400);
      if (!password) return sendJson(res, { ok: false, error: "密码不能为空" }, 400);
      const db = readAccounts();
      if (db.accounts.length >= ACCOUNT_LIMIT) {
        return sendJson(res, { ok: false, error: "账号已满（上限 " + ACCOUNT_LIMIT + " 个）" }, 409);
      }
      if (db.accounts.some((a) => String(a.username).toLowerCase() === username.toLowerCase())) {
        return sendJson(res, { ok: false, error: "账号已存在" }, 409);
      }
      const a = {
        username,
        password,
        nickname,
        createdAt: new Date().toISOString(),
        lastLoginAt: null,
      };
      db.accounts.push(a);
      writeAccounts(db);
      const token = accountToken(a, db);
      log("玩家注册", username, "总数", db.accounts.length);
      return sendJson(res, { ok: true, data: { token, user: accountPublic(a), count: db.accounts.length, limit: ACCOUNT_LIMIT } });
    } catch (e) {
      return sendJson(res, { ok: false, error: String((e && e.message) || e) }, 400);
    }
  }

  if (p === "/api/account/login" && req.method === "POST") {
    try {
      const body = JSON.parse((await readBody(req)) || "{}");
      const username = normAccountName(body.username, 16);
      const password = String(body.password == null ? "" : body.password).slice(0, 32);
      const db = readAccounts();
      const a = db.accounts.find((x) => String(x.username).toLowerCase() === username.toLowerCase());
      if (!a || String(a.password) !== password) {
        return sendJson(res, { ok: false, error: "账号或密码不正确" }, 401);
      }
      a.lastLoginAt = new Date().toISOString();
      const token = accountToken(a, db);
      log("玩家登录", username);
      return sendJson(res, { ok: true, data: { token, user: accountPublic(a), count: db.accounts.length, limit: ACCOUNT_LIMIT } });
    } catch (e) {
      return sendJson(res, { ok: false, error: String((e && e.message) || e) }, 400);
    }
  }

  if (p === "/api/account/me" && req.method === "GET") {
    const a = accountFromReq(req);
    if (!a) return sendJson(res, { ok: false, error: "unauthorized" }, 401);
    return sendJson(res, { ok: true, data: { user: accountPublic(a) } });
  }

  if (p === "/api/account/logout" && req.method === "POST") {
    const auth = String(req.headers.authorization || "");
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (token) {
      accountSessions.delete(token);
      const db = readAccounts();
      const a = db.accounts.find((x) => x.token === token);
      if (a) { delete a.token; delete a.tokenExp; writeAccounts(db); }
    }
    return sendJson(res, { ok: true });
  }

  // 登录 / 登出 / 会话检查
  if (p === "/api/admin/login" && req.method === "POST") {
    try {
      const raw = await readBody(req);
      const body = JSON.parse(raw || "{}");
      const auth = readAuth();
      const okUser = String(body.username || "") === auth.username;
      const okPass = timingSafeEqual(body.password, auth.password);
      const ip = (String(req.headers["x-forwarded-for"] || "").split(",")[0].trim()) ||
        String(req.socket.remoteAddress || "");
      const now = Date.now();
      const rec = loginFails.get(ip);
      if (rec && rec.until > now) {
        return sendJson(res, { ok: false, error: "尝试过于频繁，请 10 分钟后再试" }, 429);
      }
      if (!okUser || !okPass) {
        const cur = rec && now - rec.first < 10 * 60 * 1000 ? rec : { n: 0, first: now, until: 0 };
        cur.n++;
        if (cur.n >= 5) cur.until = now + 10 * 60 * 1000;
        loginFails.set(ip, cur);
        log("登录失败", String(body.username || ""), ip, "n=" + cur.n);
        return sendJson(res, { ok: false, error: "用户名或密码错误" }, 401);
      }
      loginFails.delete(ip);
      const token = crypto.randomBytes(24).toString("hex");
      sessions.set(token, { user: auth.username, exp: Date.now() + SESSION_TTL });
      log("管理员登录", auth.username, req.socket.remoteAddress);
      return sendJson(res, {
        ok: true,
        data: { token, user: auth.username, expiresIn: SESSION_TTL },
      });
    } catch (e) {
      return sendJson(res, { ok: false, error: "请求格式错误" }, 400);
    }
  }

  if (p === "/api/admin/logout" && req.method === "POST") {
    const auth = String(req.headers.authorization || "");
    const t = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (t) sessions.delete(t);
    return sendJson(res, { ok: true });
  }

  if (p === "/api/admin/session" && req.method === "GET") {
    const u = currentUser(req);
    return u
      ? sendJson(res, { ok: true, data: { user: u } })
      : sendJson(res, { ok: false, error: "unauthorized" }, 401);
  }


  /* ---------------- 超管：在线房间管控（踢人 / 关闭） ---------------- */
  if (p === "/api/admin/rooms" && req.method === "GET") {
    if (!isAdmin(req)) return sendJson(res, { ok: false, error: "unauthorized" }, 401);
    const r = await internalJson("GET", 6081, "/api/room/list");
    if (!r.json) return sendJson(res, { ok: false, error: r.error || "room service down" }, 502);
    return sendJson(res, { ok: true, data: r.json.rooms || [] });
  }

  if (p === "/api/admin/rooms/kick" && req.method === "POST") {
    if (!isAdmin(req)) return sendJson(res, { ok: false, error: "unauthorized" }, 401);
    try {
      const body = JSON.parse((await readBody(req)) || "{}");
      const rid = String(body.roomId || "").slice(0, 40);
      const pid = String(body.id || "").slice(0, 40);
      if (!rid || !pid) throw new Error("缺 roomId / id");
      const r = await internalJson("GET", 6081,
        "/api/room/kick?roomId=" + encodeURIComponent(rid) + "&id=" + encodeURIComponent(pid) +
        "&reason=" + encodeURIComponent("管理员移出"));
      log("管理员踢人", rid, pid, r.code);
      return sendJson(res, r.json || { ok: false, error: r.error || "kick failed" }, r.code || 502);
    } catch (e) {
      return sendJson(res, { ok: false, error: String(e && e.message || e) }, 400);
    }
  }

  if (p === "/api/admin/rooms/close" && req.method === "POST") {
    if (!isAdmin(req)) return sendJson(res, { ok: false, error: "unauthorized" }, 401);
    try {
      const body = JSON.parse((await readBody(req)) || "{}");
      const rid = String(body.roomId || "").slice(0, 40);
      if (!rid) throw new Error("缺 roomId");
      await internalJson("POST", 9445, "/close?roomId=" + encodeURIComponent(rid), {});
      const r = await internalJson("POST", 6081, "/api/room/close?roomId=" + encodeURIComponent(rid), {});
      log("管理员关房", rid, r.code);
      return sendJson(res, { ok: true, roomId: rid });
    } catch (e) {
      return sendJson(res, { ok: false, error: String(e && e.message || e) }, 400);
    }
  }

  // 管理页
  if (p === "/admin" || p === "/admin/") {
    return sendFile(res, ADMIN_HTML);
  }

  // 管理接口：读取
  if (p === "/api/admin/config" && req.method === "GET") {
    if (!isAdmin(req)) return sendJson(res, { ok: false, error: "unauthorized" }, 401);
    return sendJson(res, { ok: true, data: readConfig() });
  }

  // 管理接口：保存
  if (p === "/api/admin/config" && req.method === "POST") {
    if (!isAdmin(req)) return sendJson(res, { ok: false, error: "unauthorized" }, 401);
    try {
      const raw = await readBody(req);
      const patch = JSON.parse(raw);
      if (!patch || typeof patch !== "object") throw new Error("参数必须是对象");
      const saved = writeConfig(patch, "admin");
      log("参数已更新：", Object.keys(patch).join(","));
      return sendJson(res, { ok: true, data: saved });
    } catch (e) {
      return sendJson(res, { ok: false, error: String((e && e.message) || e) }, 400);
    }
  }

  sendJson(res, { ok: false, error: "not found" }, 404);
});

server.listen(PORT, HOST, () => {
  ensureData();
  log("运营服务端监听 " + HOST + ":" + PORT);
  log("管理后台：https://<你的域名>/admin");
  const cfg = readConfig();
  log("当前站点名：" + cfg.siteName + "，空闲阈值 " + cfg.idleMinutes + " 分钟");
});

process.on("SIGTERM", () => process.exit(0));
process.on("SIGINT", () => process.exit(0));
