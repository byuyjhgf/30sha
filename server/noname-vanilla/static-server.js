#!/usr/bin/env node
/**
 * 极简静态服务器（零依赖），只监听 127.0.0.1，由网关按需拉起
 * 用法: node static-server.js <root> <port>
 */
"use strict";

const http = require("http");
const https = require("https");
const net = require("net");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(process.argv[2] || ".");
const PORT = parseInt(process.argv[3] || "18080", 10);
const ADMIN_HOST = process.env.ADMIN_HOST || "127.0.0.1";
const ADMIN_PORT = parseInt(process.env.ADMIN_PORT || "6072", 10);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".htm": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".cjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".ts": "text/plain; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".bmp": "image/bmp",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".m4a": "audio/mp4",
  ".wav": "audio/wav",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".eot": "application/vnd.ms-fontobject",
  ".apk": "application/vnd.android.package-archive",
  ".zip": "application/zip",
};

function cacheHeader(fp, ext) {
  const base = path.basename(fp).toLowerCase();
  if (ext === ".html" || base === "service-worker.js") return "no-cache";
  // 代码必须走协商缓存：强缓存会把一次坏响应锁死在用户浏览器里一整天
  if ([".js", ".mjs", ".css", ".json", ".map"].includes(ext)) return "no-cache";
  return "public, max-age=604800";
}


/* ---------------- 浏览器版文件系统后端 API ---------------- */
const FS_ROUTES = new Set([
  "/checkFile", "/readFile", "/getFileList", "/writeFile",
  "/createDir", "/removeFile", "/removeDir",
]);
function fsSendJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "content-length": Buffer.byteLength(body),
  });
  res.end(body);
}
function fsSafePath(rel) {
  if (typeof rel !== "string" || rel.includes("\0")) return null;
  const clean = rel.replace(/^[/\\]+/, "");
  const fp = path.resolve(ROOT, clean || ".");
  if (fp !== ROOT && !fp.startsWith(ROOT + path.sep)) return null;
  return fp;
}
function fsReadBody(req, limit = 20 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error("request body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}
function handleFsApi(req, res) {
  let u;
  try { u = new URL(req.url || "/", "http://localhost"); }
  catch { return false; }
  if (!FS_ROUTES.has(u.pathname)) return false;

  (async () => {
    const route = u.pathname;
    try {
      if (route === "/checkFile") {
        const fp = fsSafePath(u.searchParams.get("fileName"));
        if (!fp) return fsSendJson(res, 400, { success: false, errorMsg: "invalid path" });
        let st;
        try { st = fs.statSync(fp); }
        catch (e) {
          if (e.code === "ENOENT" || e.code === "ENOTDIR") return fsSendJson(res, 200, { success: true, data: null });
          throw e;
        }
        return fsSendJson(res, 200, { success: true, data: st.isFile() ? "file" : st.isDirectory() ? "directory" : null });
      }

      if (route === "/readFile") {
        const fp = fsSafePath(u.searchParams.get("fileName"));
        if (!fp) return fsSendJson(res, 400, { success: false, errorMsg: "invalid path" });
        const buf = fs.readFileSync(fp);
        /* 浏览器端支持 base64 字符串；小文件走 base64，避免 JSON 字节数组膨胀 */
        return fsSendJson(res, 200, { success: true, data: buf.toString("base64") });
      }

      if (route === "/getFileList") {
        const fp = fsSafePath(u.searchParams.get("dir"));
        if (!fp) return fsSendJson(res, 400, { success: false, errorMsg: "invalid path" });
        let entries;
        try { entries = fs.readdirSync(fp, { withFileTypes: true }); }
        catch (e) {
          if (e.code === "ENOENT" || e.code === "ENOTDIR") return fsSendJson(res, 200, { success: true, data: { folders: [], files: [] } });
          throw e;
        }
        const folders = [], files = [];
        for (const ent of entries) {
          if (ent.isDirectory()) folders.push(ent.name);
          else if (ent.isFile()) files.push(ent.name);
        }
        return fsSendJson(res, 200, { success: true, data: { folders, files } });
      }

      /* 写入类接口先做成只读兼容：不修改公网共享的游戏目录。
         原版配置本身走 IndexedDB；这里返回成功只为让扩展/菜单流程不崩。 */
      if (req.method === "POST" && route === "/writeFile") {
        await fsReadBody(req);
        return fsSendJson(res, 200, { success: true, data: null });
      }
      if (route === "/createDir" || route === "/removeFile" || route === "/removeDir") {
        return fsSendJson(res, 200, { success: true, data: null });
      }
      return fsSendJson(res, 405, { success: false, errorMsg: "method not allowed" });
    } catch (e) {
      return fsSendJson(res, 500, { success: false, errorMsg: String(e && e.message || e) });
    }
  })();
  return true;
}

function proxyAdminHttp(req, res) {
  let u;
  try { u = new URL(req.url || "/", "http://localhost"); }
  catch { return false; }
  /* 管理员接口与玩家账号接口共用 6072；账号接口必须在 6070 同源可达，
     否则联机入口无法读取/写入 HttpOnly 会话 Cookie。 */
  if (!u.pathname.startsWith("/__admin/") && !u.pathname.startsWith("/__account/") &&
      u.pathname !== "/__online-admin.js") return false;

  const headers = Object.assign({}, req.headers);
  headers.host = req.headers.host || "www.rhfjmqsvd.nyat.app:62464";
  const forwardedProto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim();
  headers["x-forwarded-proto"] = forwardedProto || (req.socket && req.socket.encrypted ? "https" : "http");
  headers["x-forwarded-for"] = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress || "";

  const preq = http.request({
    hostname: ADMIN_HOST,
    port: ADMIN_PORT,
    path: req.url,
    method: req.method,
    headers,
  }, (pres) => {
    res.writeHead(pres.statusCode || 502, pres.headers);
    pres.pipe(res);
  });
  preq.on("error", () => {
    if (!res.headersSent) {
      res.writeHead(502, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
    }
    res.end(JSON.stringify({ ok: false, error: "account service unavailable" }));
  });
  req.pipe(preq);
  return true;
}

function serveInline(res, body, type) {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(String(body), "utf8");
  res.writeHead(200, {
    "content-type": type || "text/javascript; charset=utf-8",
    "cache-control": "no-cache",
    "content-length": buf.length,
  });
  res.end(buf);
}

function serveVueModule(res) {
  const fp = path.join(ROOT, "node_modules/.pnpm/vue@3.5.28/node_modules/vue/dist/vue.esm-browser.js");
  fs.readFile(fp, (err, data) => {
    if (err) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      return res.end("404 Not Found: vue");
    }
    serveInline(res, data, "text/javascript; charset=utf-8");
  });
}

const httpServer = http.createServer((req, res) => {
  if (proxyAdminHttp(req, res)) return;
  if (handleFsApi(req, res)) return;
  let p;
  try {
    p = decodeURIComponent((req.url || "/").split("?")[0]);
  } catch (e) {
    res.writeHead(400);
    return res.end("400");
  }
  /* [legacy-removed] 2026-12-13: /legacy2 与 /single-legacy 已移出网站目录。
     老 Android WebView 不再分流到旧版，直接进入新版入口；兼容层后续单独处理。 */
  /* 原版浏览器启动钩子与裸模块兜底：6070 直接对外时也必须可达。 */
  if (p === "/preload.js" || p.endsWith("/preload.js")) {
    return serveInline(res, 'export { default } from "/noname/init/browser.js";\n');
  }
  if (p === "/jit-test.ts" || p.endsWith("/jit-test.ts")) {
    return serveInline(res, 'export const text = "ok";\n');
  }
  if (p === "/vue") {
    return serveVueModule(res);
  }
  if (p.endsWith("/")) p += "index.html";

  const rel = path.normalize(p).replace(/^(\.\.[/\\])+/, "");
  const fp = path.join(ROOT, rel);
  if (!fp.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("403");
  }

  fs.stat(fp, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      return res.end("404 Not Found: " + p);
    }
    const ext = path.extname(fp).toLowerCase();
    const type = MIME[ext] || "application/octet-stream";
    const cache = cacheHeader(fp, ext);
    const range = req.headers.range;
    /* [ops] 代码走协商缓存：ETag 基于 size+mtime，命中直接 304，省掉公网重复传输。
       图片/字体已有 7 天强缓存，这里只对 no-cache 的代码/HTML 做 304。 */
    const etag = 'W/"' + st.size.toString(16) + '-' + Math.floor(st.mtimeMs || 0).toString(16) + '"';
    if (!range && req.headers["if-none-match"] === etag) {
      res.writeHead(304, { etag, "cache-control": cache });
      return res.end();
    }

    if (range) {
      const m = /bytes=(\d*)-(\d*)/.exec(range);
      let start = m && m[1] ? parseInt(m[1], 10) : 0;
      let end = m && m[2] ? parseInt(m[2], 10) : st.size - 1;
      if (!isFinite(start) || start < 0) start = 0;
      if (!isFinite(end) || end >= st.size) end = st.size - 1;
      if (start > end) {
        res.writeHead(416, { "content-range": `bytes */${st.size}` });
        return res.end();
      }
      res.writeHead(206, {
        "content-type": type,
        "content-range": `bytes ${start}-${end}/${st.size}`,
        "content-length": end - start + 1,
        "accept-ranges": "bytes",
        "cache-control": cache,
        etag,
      });
      return fs.createReadStream(fp, { start, end }).pipe(res);
    }

    res.writeHead(200, {
      "content-type": type,
      "content-length": st.size,
      "accept-ranges": "bytes",
      "cache-control": cache,
      etag,
    });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(fp).pipe(res);
  });
});

httpServer.on("clientError", (err, socket) => {
  if (socket.writable) socket.end("HTTP/1.1 400 Bad Request\r\n\r\n");
});

httpServer.keepAliveTimeout = 65000;
httpServer.headersTimeout = 70000;

const TLS_KEY = path.join(__dirname, "key.pem");
const TLS_CERT = path.join(__dirname, "cert.pem");
const httpsServer = https.createServer(
  { key: fs.readFileSync(TLS_KEY), cert: fs.readFileSync(TLS_CERT) },
  httpServer.listeners("request")[0]
);
httpsServer.keepAliveTimeout = 65000;
httpsServer.headersTimeout = 70000;
httpsServer.on("tlsClientError", (err, socket) => {
  if (socket && socket.writable) socket.destroy();
});

/* ---------------- WebSocket 大厅反向代理 ---------------- */
const LOBBY_HOST = process.env.LOBBY_HOST || "127.0.0.1";
const LOBBY_PORT = parseInt(process.env.LOBBY_PORT || "6071", 10);
function proxyLobbyUpgrade(req, socket, head) {
  let pathname = "/";
  try { pathname = new URL(req.url || "/", "http://localhost").pathname; } catch {}
  if (pathname !== "/ws") {
    socket.destroy();
    return;
  }
  socket.setNoDelay(true);
  socket.setTimeout(0);
  const upstream = net.connect(LOBBY_PORT, LOBBY_HOST);
  upstream.on("connect", () => {
    let raw = `${req.method} ${req.url} HTTP/${req.httpVersion}\r\n`;
    for (let i = 0; i < req.rawHeaders.length; i += 2) {
      raw += `${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}\r\n`;
    }
    raw += "\r\n";
    upstream.write(raw);
    if (head && head.length) upstream.write(head);
    socket.pipe(upstream);
    upstream.pipe(socket);
  });
  upstream.on("error", () => socket.destroy());
  upstream.on("close", () => socket.destroy());
  socket.on("error", () => upstream.destroy());
  socket.on("close", () => upstream.destroy());
}
httpServer.on("upgrade", proxyLobbyUpgrade);
httpsServer.on("upgrade", proxyLobbyUpgrade);

/* 6070 同时接受 HTTP 和 HTTPS：按首字节区分 TLS 握手与明文 HTTP */
const demux = net.createServer((socket) => {
  socket.on("error", () => {});
  socket.once("data", (buf) => {
    socket.pause();
    socket.unshift(buf);
    if (buf[0] === 0x16) httpsServer.emit("connection", socket);
    else httpServer.emit("connection", socket);
    process.nextTick(() => socket.resume());
  });
});
demux.on("error", (e) => console.error("LISTEN ERROR", e.message));
demux.listen(PORT, "0.0.0.0", () => {
  console.log("READY " + PORT + " HTTP+HTTPS root=" + ROOT);
});
