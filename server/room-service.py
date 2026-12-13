#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
无名杀服务端权威房间服务（中继 + 房间治理）
- 房主页（core-agent 跑内核）通过 /api/host/* 接入
- 玩家页（client-sdk 渲染）通过 /api/client/* 接入
- 服务端不跑游戏逻辑，只做权威转发、断线恢复与房间治理
- 传输为长轮询：有帧立即返回，无帧最多挂起 wait 秒
"""
import json, os, random, threading, time, uuid, urllib.request, urllib.parse, gzip
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs

PORT = int(os.environ.get("ROOM_PORT", "6081"))
LOCK = threading.Condition()
ROOMS = {}

CLIENT_IDLE = 90      # 客户端无 poll 超过该秒数视为掉线
HOST_IDLE = 35        # 房主进程无活动超过该秒数删房（兼容旧页面）
PAGE_IDLE = 16        # 房主页面心跳超时：10s 心跳，16s 未收到即回收，避免空房占池
ROOM_TTL = 21600      # 房间最长存活（6h，别把长局/挂机房在 2h 整点删掉）


def log(*a):
    print(time.strftime("%H:%M:%S"), *a, flush=True)


class Room:
    def __init__(self, rid, max_players=2, host_key=None, mode="identity", engine="server"):
        self.rid = rid
        self.host_key = host_key  # [ops] 房主令牌：没有它不能冒充 host 发帧/改人数
        self.mode = mode or "identity"
        # [ops] engine=local：房主浏览器跑完整内核；engine=server：旧池内 Chromium。
        # 池子 janitor 必须跳过 local，否则房主心跳一抖就会又拉起一个 Chromium。
        self.engine = "local" if str(engine or "").lower() in ("local", "host", "browser") else "server"
        self.host_down = []    # 发给房主的帧（客户端上行 + 系统事件）
        self.host_ready = False
        self.clients = {}      # sid -> {id, nickname, key, up, lastSeen, owner}
        self.keymap = {}       # 断线恢复：key -> pid，掉线后同 key 回来仍坐原座位
        self.owner_map = {}    # [ops] 账号 -> pid：同账号跨内网/外网 origin 时复用座位
        self.superseded = set()  # [ops] 被同账号新页面顶替的旧 sid，旧页面收到 409 后停止重连
        self.banned = set()    # [ops] 被管理员踢出的 key，本房间生命周期内不许再自动重进
        self.started = False   # [ops] 开局后禁止房主踢人，避免打断对局
        self.created = time.time()
        self.host_seen = time.time()
        self.page_seen = time.time()   # [ops] 房主“浏览器页面”心跳，与内核轮询分开
        self.page_hb = False           # [ops] 是否已收到新页面心跳；旧页面仍回退 host_seen
        try:
            self.max_players = max(2, min(8, int(max_players)))
        except Exception:
            self.max_players = 2

    # ---- 客户端管理 ----
    def _alloc_pid(self, exclude=None):
        used = {c["id"] for c in self.clients.values()} | set(self.keymap.values()) | set(exclude or ())
        i = 1
        while ("p%d" % i) in used:
            i += 1
        return "p%d" % i

    def _drop(self, sid, reason="", forget=False):
        c = self.clients.pop(sid, None)
        if c:
            # [ops] 踢人时必须抹掉 key->pid，否则客户端 404 后带着同一个 key 又坐回原位
            if forget and c.get("key"):
                self.keymap.pop(c["key"], None)
            if c.get("owner"):
                self.owner_map.pop(c["owner"], None)
            self.host_down.append({"kind": "remove", "id": c["id"], "reason": reason})
            log("[%s] drop %s(%s) %s" % (self.rid, c["id"], sid, reason))

    def sweep_clients(self):
        now = time.time()
        for sid, c in list(self.clients.items()):
            if now - c.get("lastSeen", 0) > CLIENT_IDLE:
                self._drop(sid, "idle")

    def add_client(self, nickname, key=None, host_key=None, owner=None, admin_token=None):
        """返回 (sid, pid, resumed, err)；err: ok/full/banned"""
        self.sweep_clients()
        __is_host = bool(host_key and self.host_key and str(host_key) == str(self.host_key))
        owner = str(owner or "").strip()[:64] or None
        admin_token = str(admin_token or "").strip()[:256] or None
        if key and key in self.banned:
            log("[%s] reject banned key %s" % (self.rid, (key or "")[:8]))
            return None, None, False, "banned"
        if key:
            for sid, c in self.clients.items():
                if c.get("key") == key:
                    c["lastSeen"] = time.time()
                    if admin_token:
                        c["adminToken"] = admin_token
                    if owner:
                        c["owner"] = owner
                        self.owner_map[owner] = c["id"]
                    if admin_token:
                        self.host_down.append({"kind": "admin", "id": c["id"], "token": admin_token})
                    log("[%s] resume %s/%s" % (self.rid, c["id"], key[:8]))
                    return sid, c["id"], True, "ok"
            # [ops] 掉线超过 CLIENT_IDLE 后 key 仍记得原 pid：先让内核清掉旧 client，
            # 再用同一个 id add，server.init 会走 reinit 分支，对局中也能接回原武将/手牌
            old_pid = self.keymap.get(key)
            if old_pid and not any(c["id"] == old_pid for c in self.clients.values()):
                if len(self.clients) < self.max_players:
                    sid = "c" + uuid.uuid4().hex[:10]
                    self.clients[sid] = {"id": old_pid, "nickname": nickname or old_pid, "key": key,
                                         "up": [], "lastSeen": time.time(), "host": __is_host, "owner": owner,
                                         "adminToken": admin_token}
                    if owner:
                        self.owner_map[owner] = old_pid
                    self.host_down.append({"kind": "remove", "id": old_pid, "reason": "reclaim"})
                    self.host_down.append({"kind": "add", "id": old_pid,
                                           "nickname": nickname or old_pid, "avatar": "", "host": __is_host,
                                           "adminToken": admin_token or ""})
                    log("[%s] reclaim %s/%s" % (self.rid, old_pid, (key or "")[:8]))
                    return sid, old_pid, True, "ok"
        # [ops] 同一账号跨 origin（内网/外网）会生成不同 ck。若该账号已坐了一个
        # 普通玩家座位，就让新页面接管同一 pid，避免旧座位变成“幽灵”把房间挤满。
        # 房主自己的 client 座位不在此列，防止客人用同账号把房主 UI 顶掉。
        if owner:
            old_sid = self.owner_map.get(owner)
            old = self.clients.get(old_sid) if old_sid else None
            if old and not old.get("host"):
                old_pid = old.get("id")
                self.clients.pop(old_sid, None)
                self.superseded.add(old_sid)
                sid = "c" + uuid.uuid4().hex[:10]
                self.clients[sid] = {"id": old_pid, "nickname": nickname or old_pid, "key": key,
                                     "up": [], "lastSeen": time.time(), "host": False, "owner": owner,
                                     "adminToken": admin_token}
                self.owner_map[owner] = old_pid
                if key:
                    self.keymap[key] = old_pid
                if admin_token:
                    self.host_down.append({"kind": "admin", "id": old_pid, "token": admin_token})
                log("[%s] takeover %s/%s owner=%s" % (self.rid, old_pid, (key or "")[:8], owner))
                return sid, old_pid, True, "ok"
        if len(self.clients) >= self.max_players:
            # 满员再挤一次：踢最久未活动的
            if self.clients:
                sid, c = min(self.clients.items(), key=lambda kv: kv[1].get("lastSeen", 0))
                if time.time() - c.get("lastSeen", 0) > 15:
                    self._drop(sid, "evict", forget=True)
        if len(self.clients) >= self.max_players:
            return None, None, False, "full"
        sid = "c" + uuid.uuid4().hex[:10]
        # [ops] 房主轻客户端可能晚于客人就绪；在房主 client 尚未出现时把 p1 预留给房主，
        # 否则客人先占 p1，房主只能坐 p2，身份/主公与预期不一致。
        reserve_host_seat = bool(
            self.host_key
            and not __is_host
            and not any(c.get("host") for c in self.clients.values())
        )
        pid = self._alloc_pid({"p1"} if reserve_host_seat else None)
        self.clients[sid] = {"id": pid, "nickname": nickname or pid, "key": key,
                             "up": [], "lastSeen": time.time(), "host": __is_host, "owner": owner,
                             "adminToken": admin_token}
        if key:
            self.keymap[key] = pid
        if owner:
            self.owner_map[owner] = pid
        self.host_down.append({"kind": "add", "id": pid, "nickname": nickname or pid, "avatar": "",
                               "host": __is_host, "adminToken": admin_token or ""})
        log("[%s] join %s/%s key=%s" % (self.rid, pid, nickname, (key or "")[:8]))
        return sid, pid, False, "ok"

    # ---- 帧路由 ----
    def host_send(self, frames):
        n = 0
        for f in frames or []:
            if not isinstance(f, dict):
                continue
            t = f.get("t")
            if t == "client":
                cid = str(f.get("id") or "")
                for c in self.clients.values():
                    if c["id"] == cid:
                        c["up"].append(f.get("data"))
                        if len(c["up"]) > 4000:
                            c["up"] = c["up"][-2000:]
                        n += 1
            elif t in ("state", "ready"):
                pass
            else:
                for c in self.clients.values():
                    c["up"].append(json.dumps(f, ensure_ascii=False))
                    n += 1
        self.host_seen = time.time()
        if n:
            with LOCK:
                LOCK.notify_all()

    def client_send(self, sid, frames):
        c = self.clients.get(sid)
        if not c:
            return False
        for raw in frames or []:
            self.host_down.append({"kind": "client", "id": c["id"], "data": raw})
        if len(self.host_down) > 8000:
            self.host_down = self.host_down[-4000:]
        c["lastSeen"] = time.time()
        if frames:
            with LOCK:
                LOCK.notify_all()
        return True

    def host_poll(self, since, wait=0.0):
        deadline = time.time() + wait
        self.host_seen = time.time()
        with LOCK:
            while True:
                if since > len(self.host_down):
                    since = 0
                frames = self.host_down[since:]
                cursor = len(self.host_down)
                if frames or time.time() >= deadline:
                    return {"frames": frames[-500:], "cursor": cursor,
                            "hostReady": self.host_ready,
                            "clients": [{"id": c["id"], "nickname": c["nickname"]} for c in self.clients.values()]}
                LOCK.wait(min(0.5, max(0.02, deadline - time.time())))

    def client_poll(self, sid, since, wait=0.0):
        deadline = time.time() + wait
        with LOCK:
            while True:
                c = self.clients.get(sid)
                if not c:
                    return None
                c["lastSeen"] = time.time()
                if since > len(c["up"]):
                    since = 0
                frames = c["up"][since:]
                cursor = len(c["up"])
                if frames or time.time() >= deadline:
                    data = frames[-300:]
                    if cursor - since > 300:
                        since = cursor - 300
                    return {"frames": data, "cursor": cursor, "hostReady": self.host_ready,
                            "playerId": c["id"]}
                LOCK.wait(min(0.5, max(0.02, deadline - time.time())))


def _close_pool(rid):
    """[ops] 房间过期后同时杀池内 Chromium，否则空房会一直占 target，后来者建房直接“房间已满”。"""
    try:
        data = json.dumps({"roomId": rid}).encode()
        req = urllib.request.Request("http://127.0.0.1:9445/close", data=data, method="POST",
                                     headers={"Content-Type": "application/json"})
        urllib.request.urlopen(req, timeout=2).read()
    except Exception:
        pass

def janitor():
    while True:
        # 僵尸房清理周期：从 15s 降到 2s，页面关掉后最快 16s、最慢 18s 回收
        time.sleep(2)
        now = time.time()
        expired = []
        with LOCK:
            for rid, r in list(ROOMS.items()):
                r.sweep_clients()
                age = now - (r.page_seen if getattr(r, "page_hb", False) else r.host_seen)
                if now - r.created > ROOM_TTL or age > (PAGE_IDLE if getattr(r, "page_hb", False) else HOST_IDLE):
                    del ROOMS[rid]
                    expired.append((rid, getattr(r, "engine", "server")))
                    log("[%s] room expired hb=%s age=%ds" % (rid, getattr(r, "page_hb", False), int(age)))
        for rid, engine in expired:
            if engine != "local":
                _close_pool(rid)


class H(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def _send(self, obj, code=200):
        b = json.dumps(obj, ensure_ascii=False, separators=(",", ":")).encode()
        enc = False
        # [ops] 联机帧以中文 JSON 为主，超过 1KB 的轮询响应 gzip 后通常只剩 1/3；小响应不压，避免反增
        if len(b) > 1024 and "gzip" in (self.headers.get("Accept-Encoding") or ""):
            b = gzip.compress(b, 5)
            enc = True
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Vary", "Accept-Encoding")
        if enc:
            self.send_header("Content-Encoding", "gzip")
        self.end_headers()
        try:
            self.wfile.write(b)
        except Exception:
            pass

    def _body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if not n:
            return {}
        try:
            return json.loads(self.rfile.read(n).decode() or "{}")
        except Exception:
            return {}

    def log_message(self, *a):
        pass

    def do_GET(self):
        u = urlparse(self.path)
        q = parse_qs(u.query)
        g = lambda k, d="": (q.get(k) or [d])[0]
        if u.path == "/health":
            with LOCK:
                return self._send({"ok": True, "rooms": len(ROOMS),
                                   "detail": {r: {"clients": len(x.clients), "hostReady": x.host_ready,
                                                  "max": x.max_players} for r, x in ROOMS.items()}})
        if u.path == "/api/room/list":
            with LOCK:
                return self._send({"rooms": [{"rid": r, "clients": len(x.clients),
                                              "max": x.max_players, "hostReady": x.host_ready,
                                              "mode": getattr(x, "mode", "identity"),
                                              "engine": getattr(x, "engine", "server"),
                                              "hostIdle": int(time.time() - x.host_seen),
                                              "players": [{"id": c["id"], "nickname": c.get("nickname", c["id"])}
                                                          for c in x.clients.values()]}
                                             for r, x in ROOMS.items()]})
        if u.path == "/api/host/alive":
            room = ROOMS.get(g("roomId"))
            if not room:
                return self._send({"ok": False, "error": "no room"}, 404)
            hk = g("hk")
            if room.host_key and hk != room.host_key:
                return self._send({"ok": False, "error": "host key"}, 403)
            with LOCK:
                room.page_seen = time.time()
                room.page_hb = True
            return self._send({"ok": True})
        if u.path == "/api/host/return":
            # 对局结束原地返回等待室：不销毁房间，只解除“已开局”锁定并清掉旧上行帧。
            room = ROOMS.get(g("roomId"))
            if not room:
                return self._send({"ok": False, "error": "no room"}, 404)
            hk = g("hk")
            if room.host_key and hk != room.host_key:
                return self._send({"ok": False, "error": "host key"}, 403)
            with LOCK:
                room.started = False
                room.page_seen = time.time()
                room.page_hb = True
                room.host_down.clear()
                for c in room.clients.values():
                    c["up"] = []
            log("[%s] HOST return" % room.rid)
            return self._send({"ok": True})
        if u.path == "/api/room/hostkey":
            # [ops] 只给本机池子做“房主掉线接管”用；网关必须屏蔽这个路径
            room = ROOMS.get(g("roomId"))
            if not room:
                return self._send({"error": "no room"}, 404)
            return self._send({"ok": True, "hostKey": room.host_key or ""})
        if u.path == "/api/room/kick":
            rid, pid = g("roomId"), g("id")
            reason = g("reason") or "管理员移出"
            room = ROOMS.get(rid)
            if not room:
                return self._send({"ok": False, "error": "no room"}, 404)
            with LOCK:
                sid = next((s for s, c in room.clients.items() if c.get("id") == pid), None)
                if not sid:
                    return self._send({"ok": False, "error": "no client"}, 404)
                c = room.clients.get(sid)
                if c and c.get("key"):
                    room.banned.add(c["key"])
                room._drop(sid, reason, forget=True)
            log("[%s] ADMIN kick %s (%s)" % (rid, pid, reason))
            return self._send({"ok": True, "roomId": rid, "id": pid})
        if u.path == "/api/host/poll":
            rid = g("roomId")
            _r0 = ROOMS.get(rid)
            if _r0 and _r0.host_key and g("hk") != _r0.host_key:
                return self._send({"error": "host key"}, 403)
            since = int(g("since", "0") or 0)
            wait = min(25.0, max(0.0, float(g("wait", "0") or 0)))
            room = ROOMS.get(rid)
            if not room:
                return self._send({"error": "no room"}, 404)
            return self._send(room.host_poll(since, wait))
        if u.path == "/api/client/poll":
            rid = g("roomId")
            sid = g("sid")
            since = int(g("since", "0") or 0)
            wait = min(25.0, max(0.0, float(g("wait", "0") or 0)))
            room = ROOMS.get(rid)
            if not room:
                return self._send({"error": "no room"}, 404)
            r = room.client_poll(sid, since, wait)
            if r is None:
                if sid in room.superseded:
                    return self._send({"error": "superseded"}, 409)
                return self._send({"error": "no sid"}, 404)
            return self._send(r)
        self._send({"error": "not found"}, 404)

    def do_POST(self):
        u = urlparse(self.path)
        q = parse_qs(u.query)
        g = lambda k, d="": (q.get(k) or [d])[0]
        body = self._body()
        if u.path == "/api/room/close":
            rid = g("roomId") or body.get("roomId")
            with LOCK:
                room = ROOMS.pop(rid, None)
            if not room:
                # [ops] 房间已被删但池里可能还有 Chromium（例如重复关房/服务重启），也顺手回收
                _close_pool(rid)
                return self._send({"ok": False, "error": "no room"}, 404)
            log("[%s] room closed" % rid)
            _close_pool(rid)
            return self._send({"ok": True, "roomId": rid})
        if u.path == "/api/room/create":
            rid = body.get("roomId") or str(random.randint(100, 999))
            room = Room(rid, body.get("maxPlayers") or 2, None,
                        body.get("mode") or "identity", body.get("engine") or "server")
            with LOCK:
                ROOMS[rid] = room
            log("[%s] create max=%d" % (rid, room.max_players))
            return self._send({"roomId": rid, "maxPlayers": room.max_players})
        if u.path == "/api/host/ready":
            rid = g("roomId")
            num = g("num", "2")
            hk = g("hk")
            mode = g("mode", "identity") or "identity"
            engine = g("engine", "server") or "server"
            with LOCK:
                room = ROOMS.get(rid)
                if not room:
                    room = Room(rid, num, hk or None, mode, engine)
                    ROOMS[rid] = room
                else:
                    # [ops] 已有房间必须带对房主令牌；空令牌只在首次绑定时接受
                    if room.host_key and hk != room.host_key:
                        return self._send({"ok": False, "error": "host key"}, 403)
                    if not room.host_key and hk:
                        room.host_key = hk
                    try:
                        room.max_players = max(2, min(8, int(num)))
                    except Exception:
                        pass
                    # 只有服务端内核房需要池子；伪权威房主页面自己跑内核，永不拉起 Chromium
                    if engine:
                        room.engine = "local" if str(engine).lower() in ("local", "host", "browser") else "server"
                room.host_ready = True
                room.host_seen = time.time()
                try: room.mode = mode
                except Exception: pass
            log("[%s] host ready num=%s" % (rid, num))
            return self._send({"ok": True, "maxPlayers": room.max_players})
        if u.path == "/api/host/kick":
            rid = g("roomId")
            pid = g("id")
            hk = g("hk")
            room = ROOMS.get(rid)
            if not room:
                return self._send({"ok": False, "error": "no room"}, 404)
            if room.host_key and hk != room.host_key:
                return self._send({"ok": False, "error": "host key"}, 403)
            if room.started:
                return self._send({"ok": False, "error": "game started"}, 409)
            with LOCK:
                sid = next((s for s, c in room.clients.items() if c.get("id") == pid), None)
                if not sid:
                    return self._send({"ok": False, "error": "no client"}, 404)
                c = room.clients.get(sid)
                if c and c.get("key"):
                    room.banned.add(c["key"])
                room._drop(sid, "房主移出", forget=True)
            log("[%s] HOST kick %s" % (rid, pid))
            return self._send({"ok": True, "roomId": rid, "id": pid})
        if u.path == "/api/host/started":
            rid = g("roomId")
            hk = g("hk")
            room = ROOMS.get(rid)
            if not room:
                return self._send({"ok": False, "error": "no room"}, 404)
            if room.host_key and hk != room.host_key:
                return self._send({"ok": False, "error": "host key"}, 403)
            room.started = True
            log("[%s] HOST started" % rid)
            return self._send({"ok": True, "roomId": rid})
        if u.path == "/api/host/close":
            rid = g("roomId")
            hk = g("hk")
            room = ROOMS.get(rid)
            if not room:
                # 房间对象已经没了，但旧池子里的 Chromium 可能还挂着。
                _close_pool(rid)
                return self._send({"ok": False, "error": "no room"}, 404)
            if room.host_key and hk != room.host_key:
                return self._send({"ok": False, "error": "host key"}, 403)
            with LOCK:
                room = ROOMS.pop(rid, None)
            # [ops] 房主退出必须同时回收服务端内核，不能只删房间对象。
            _close_pool(rid)
            log("[%s] HOST close" % rid)
            return self._send({"ok": True, "roomId": rid})
        if u.path == "/api/host/send":
            rid = g("roomId")
            room = ROOMS.get(rid)
            if not room:
                return self._send({"error": "no room"}, 404)
            if room.host_key and g("hk") != room.host_key:
                return self._send({"error": "host key"}, 403)
            room.host_send(body.get("frames") or [])
            return self._send({"ok": True})
        if u.path == "/api/client/join":
            rid = g("roomId")
            room = ROOMS.get(rid)
            if not room:
                return self._send({"error": "no room"}, 404)
            if not room.host_ready:
                return self._send({"error": "host not ready"}, 409)
            sid, pid, resumed, jerr = room.add_client(body.get("nickname"), body.get("key"),
                                                      body.get("hk"), body.get("owner"),
                                                      body.get("adminToken"))
            if not sid:
                if jerr == "banned":
                    return self._send({"error": "kicked", "reason": "管理员移出"}, 403)
                return self._send({"error": "room full", "max": room.max_players}, 409)
            return self._send({"sid": sid, "playerId": pid, "roomId": rid, "resumed": resumed})
        if u.path == "/api/client/send":
            rid = g("roomId")
            sid = g("sid")
            room = ROOMS.get(rid)
            if not room:
                return self._send({"error": "no room"}, 404)
            return self._send({"ok": room.client_send(sid, body.get("frames") or [])})
        if u.path == "/api/client/leave":
            rid = g("roomId")
            sid = g("sid")
            room = ROOMS.get(rid)
            if room and sid:
                with LOCK:
                    room._drop(sid, "leave")
                log("[%s] client leave %s" % (rid, sid[:8]))
            return self._send({"ok": True})
        self._send({"error": "not found"}, 404)


if __name__ == "__main__":
    log("room-service :%d" % PORT)
    threading.Thread(target=janitor, daemon=True).start()
    ThreadingHTTPServer(("0.0.0.0", PORT), H).serve_forever()
