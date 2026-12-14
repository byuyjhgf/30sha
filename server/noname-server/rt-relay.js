/**
 * rt-relay.js —— HTTP 长轮询 ⇄ WebSocket 桥
 *
 * 为什么需要：
 *   现用 FRP 穿透（frp-box.com:62464 / *.nyat.app:62464）实测不支持 WebSocket 升级
 *   （Upgrade 请求返回 HTTP/2 404），公网无法直接跑 WS。长轮询是唯一能穿透的方案。
 *
 * 角色：
 *   浏览器侧：POST /rt/open、GET /rt/poll、POST /rt/send、POST /rt/close
 *   上游侧：手写 WS 客户端，连到 core 页面（或过渡期连 lobby）
 *
 * 与游戏协议无关，纯传输。后续 room/core 服务直接复用。
 */
"use strict";

const http = require("http");
const net = require("net");
const crypto = require("crypto");

const PORT = Number(process.env.RT_PORT || 6072);
const MAGIC = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
const POLL_HOLD_MS = Number(process.env.RT_POLL_HOLD || 25000);
const MAX_BODY = 1024 * 1024;
const SESSION_IDLE_MS = 10 * 60 * 1000;

const sessions = new Map(); // sid -> session
let nextSid = 1;

function log(...a) {
  console.log(new Date().toISOString(), "[rt]", ...a);
}

/* ---------------- WS 帧编解码 ---------------- */
function encodeFrame(opcode, payload, mask) {
  const len = payload.length;
  let head;
  if (len < 126) {
    head = Buffer.alloc(2 + (mask ? 4 : 0));
    head[1] = len;
  } else if (len < 65536) {
    head = Buffer.alloc(4 + (mask ? 4 : 0));
    head[1] = 126;
    head.writeUInt16BE(len, 2);
  } else {
    head = Buffer.alloc(10 + (mask ? 4 : 0));
    head[1] = 127;
    head.writeBigUInt64BE(BigInt(len), 2);
  }
  head[0] = 0x80 | opcode;
  if (mask) {
    head[1] |= 0x80;
    const mk = crypto.randomBytes(4);
    mk.copy(head, head.length - 4);
    const out = Buffer.alloc(len);
    for (let i = 0; i < len; i++) out[i] = payload[i] ^ mk[i % 4];
    return Buffer.concat([head, out]);
  }
  return Buffer.concat([head, payload]);
}

function parseFrames(buf) {
  const frames = [];
  let off = 0;
  while (off + 2 <= buf.length) {
    const b0 = buf[off];
    const b1 = buf[off + 1];
    const op = b0 & 0x0f;
    const masked = (b1 & 0x80) !== 0;
    let len = b1 & 0x7f;
    let hl = 2;
    if (len === 126) {
      if (off + 4 > buf.length) break;
      len = buf.readUInt16BE(off + 2);
      hl = 4;
    } else if (len === 127) {
      if (off + 10 > buf.length) break;
      len = Number(buf.readBigUInt64BE(off + 2));
      hl = 10;
    }
    if (masked) hl += 4;
    if (off + hl + len > buf.length) break;
    let payload = buf.subarray(off + hl, off + hl + len);
    if (masked) {
      const mk = buf.subarray(off + hl - 4, off + hl);
      const cp = Buffer.alloc(len);
      for (let i = 0; i < len; i++) cp[i] = payload[i] ^ mk[i % 4];
      payload = cp;
    }
    frames.push({ op, payload });
    off += hl + len;
  }
  return { frames, rest: buf.subarray(off) };
}

/* ---------------- 会话 ---------------- */
function push(s, text) {
  s.seq++;
  s.buffer.push({ seq: s.seq, data: text });
  if (s.buffer.length > 4000) s.buffer.splice(0, s.buffer.length - 4000);
  wake(s);
}

function wake(s) {
  const waiters = s.waiters;
  s.waiters = [];
  for (const w of waiters) {
    try { w(); } catch (e) {}
  }
}

function dropSession(sid, reason) {
  const s = sessions.get(sid);
  if (!s) return;
  s.closed = true;
  sessions.delete(sid);
  try { s.sock && s.sock.destroy(); } catch (e) {}
  push(s, JSON.stringify({ t: "rt.close", d: { reason: reason || "closed" } }));
  wake(s);
  log("close", sid, reason || "");
}

function openSession(target) {
  const sid = String(nextSid++);
  const s = {
    sid,
    buffer: [],
    seq: 0,
    waiters: [],
    closed: false,
    sock: null,
    raw: Buffer.alloc(0),
    lastActive: Date.now(),
  };
  sessions.set(sid, s);

  let host;
  let port;
  let path;
  try {
    const u = new URL(target);
    host = u.hostname;
    port = Number(u.port || 80);
    path = u.pathname + u.search;
  } catch (e) {
    s.closed = true;
    sessions.delete(sid);
    return { ok: false, err: "bad-url" };
  }

  const sock = net.connect(port, host);
  s.sock = sock;
  sock.setNoDelay(true);

  const key = crypto.randomBytes(16).toString("base64");
  let handshook = false;

  sock.on("connect", () => {
    sock.write(
      `GET ${path} HTTP/1.1\r\n` +
        `Host: ${host}:${port}\r\n` +
        `Upgrade: websocket\r\n` +
        `Connection: Upgrade\r\n` +
        `Sec-WebSocket-Key: ${key}\r\n` +
        `Sec-WebSocket-Version: 13\r\n\r\n`
    );
  });

  sock.on("data", (chunk) => {
    s.raw = Buffer.concat([s.raw, chunk]);
    if (!handshook) {
      const idx = s.raw.indexOf("\r\n\r\n");
      if (idx < 0) return;
      const head = s.raw.subarray(0, idx).toString("latin1");
      s.raw = s.raw.subarray(idx + 4);
      if (!/^HTTP\/1\.1 101/.test(head)) {
        log("upstream reject", sid, head.split("\r\n")[0]);
        dropSession(sid, "upstream-reject");
        return;
      }
      handshook = true;
      push(s, JSON.stringify({ t: "rt.open", d: { ok: true } }));
    }
    const { frames, rest } = parseFrames(s.raw);
    s.raw = rest;
    for (const f of frames) {
      if (f.op === 0x1) push(s, f.payload.toString("utf8"));
      else if (f.op === 0x8) {
        dropSession(sid, "upstream-close");
        return;
      } else if (f.op === 0x9) {
        try { sock.write(encodeFrame(0xa, f.payload, true)); } catch (e) {}
      }
    }
  });

  sock.on("error", (e) => {
    log("upstream error", sid, e.code || e.message);
    dropSession(sid, "upstream-error");
  });
  sock.on("close", () => dropSession(sid, "upstream-eof"));

  // 心跳，防代理断流
  const hb = setInterval(() => {
    const sess = sessions.get(sid);
    if (!sess || sess.closed) {
      clearInterval(hb);
      return;
    }
    try { sock.write(encodeFrame(0x9, Buffer.alloc(0), true)); } catch (e) {}
    if (Date.now() - sess.lastActive > SESSION_IDLE_MS) dropSession(sid, "idle");
  }, 30000);
  s.heartbeat = hb;

  return { ok: true, sid };
}

/* ---------------- HTTP ---------------- */
function readBody(req, limit) {
  return new Promise((resolve) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        req.destroy();
        resolve("");
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", () => resolve(""));
  });
}

function sendJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "content-type",
    "access-control-allow-methods": "GET,POST,OPTIONS",
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const p = url.pathname;

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "access-control-allow-origin": "*",
      "access-control-allow-headers": "content-type",
      "access-control-allow-methods": "GET,POST,OPTIONS",
    });
    return res.end();
  }

  if (p === "/health") {
    return sendJson(res, 200, { ok: true, sessions: sessions.size });
  }

  if (p === "/rt/open" && req.method === "POST") {
    const body = await readBody(req, MAX_BODY);
    let target = "";
    try { target = JSON.parse(body || "{}").url || ""; } catch (e) {}
    if (!target) return sendJson(res, 400, { ok: false, err: "missing-url" });
    const r = openSession(target);
    if (!r.ok) return sendJson(res, 502, r);
    return sendJson(res, 200, r);
  }

  if (p === "/rt/poll" && req.method === "GET") {
    const sid = url.searchParams.get("sid") || "";
    const since = Number(url.searchParams.get("since") || 0);
    const s = sessions.get(sid);
    if (!s) return sendJson(res, 404, { ok: false, err: "no-session" });
    s.lastActive = Date.now();

    const flush = () => {
      const msgs = s.buffer.filter((m) => m.seq > since);
      sendJson(res, 200, { ok: true, seq: s.seq, msgs: s.closed && !msgs.length ? msgs : msgs, closed: s.closed });
    };

    if (s.buffer.some((m) => m.seq > since) || s.closed) return flush();

    let done = false;
    const timer = setTimeout(() => {
      if (done) return;
      done = true;
      s.lastActive = Date.now();
      sendJson(res, 200, { ok: true, seq: s.seq, msgs: [], closed: s.closed });
    }, POLL_HOLD_MS);

    s.waiters.push(() => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      const msgs = s.buffer.filter((m) => m.seq > since);
      sendJson(res, 200, { ok: true, seq: s.seq, msgs, closed: s.closed });
    });

    res.on("close", () => {
      done = true;
      clearTimeout(timer);
    });
    return;
  }

  if (p === "/rt/send" && req.method === "POST") {
    const sid = url.searchParams.get("sid") || "";
    const s = sessions.get(sid);
    if (!s || s.closed) return sendJson(res, 404, { ok: false, err: "no-session" });
    const body = await readBody(req, MAX_BODY);
    let data = "";
    try { data = JSON.parse(body || "{}").data || ""; } catch (e) {}
    if (!data) return sendJson(res, 400, { ok: false, err: "empty" });
    s.lastActive = Date.now();
    try {
      s.sock.write(encodeFrame(0x1, Buffer.from(String(data), "utf8"), true));
    } catch (e) {
      dropSession(sid, "write-error");
      return sendJson(res, 502, { ok: false, err: "write" });
    }
    return sendJson(res, 200, { ok: true });
  }

  if (p === "/rt/close" && req.method === "POST") {
    const sid = url.searchParams.get("sid") || "";
    dropSession(sid, "client-close");
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { ok: false, err: "not-found" });
});

server.listen(PORT, "127.0.0.1", () => log("listening 127.0.0.1:" + PORT));

process.on("SIGTERM", () => {
  for (const sid of Array.from(sessions.keys())) dropSession(sid, "shutdown");
  server.close(() => process.exit(0));
});
