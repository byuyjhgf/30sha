/**
 * client-bridge.js —— 玩家客户端页与 room-service 的长轮询桥
 * 部署：/mnt/sdcard/WMX-1.11.6/client-bridge.js
 * 用法：玩家打开 /play?join=<roomId>，本脚本 join 房间后把下行帧喂给 __SDK，把上行帧 POST 回服务。
 *
 * 断线恢复：sid 存 sessionStorage（同标签页刷新可续），clientKey 存 localStorage（换标签页也能复用座位）。
 */
(function () {
  if (window.__CLIENT_BRIDGE) return;
  window.__CLIENT_BRIDGE = true;
  window.__CB_STAGE = "init";

  const qs = new URLSearchParams(location.search);
  const roomId = qs.get("join") || localStorage.getItem("ops_join_room");
  if (!roomId) return;
  localStorage.setItem("ops_join_room", roomId);

  window.__OPS_JOIN_ROOM = roomId;
  const IS_HOST_CLIENT = qs.get("hostclient") === "1";
  const HOST_HK = qs.get("hk") || "";
  /* [ops] 房主浏览器页面心跳：页面关掉后 45s 内房间与池内 Chromium 一起回收；
     内核常驻轮询不再计入，避免“人走了空房还占满 3 个池位”。 */
  function hostPageAlive(){
    if (!IS_HOST_CLIENT) return;
    try{
      fetch("/room/api/host/alive?roomId=" + encodeURIComponent(roomId) + "&hk=" + encodeURIComponent(HOST_HK), {cache:"no-store", keepalive:true}).catch(function(){});
    }catch(e){}
  }
  if (IS_HOST_CLIENT){ hostPageAlive(); setInterval(hostPageAlive, 10000); }
  const SID_KEY = "ops_sid_" + roomId + (IS_HOST_CLIENT ? ":host" : ":guest");
  const KEY_KEY = "ops_ck";
  let ck = localStorage.getItem(KEY_KEY);
  if (!ck) {
    ck = "k" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    localStorage.setItem(KEY_KEY, ck);
  }
  /* [ops] 房主和客人在同一浏览器 origin 会共享 ops_ck；加角色后缀，避免客人
     用同一个 key 直接 resume 到房主的 client 座位。 */
  if (IS_HOST_CLIENT) ck += ":host";

  let sid = null;
  try { sid = sessionStorage.getItem(SID_KEY) || null; } catch (e) {}
  let since = 0;
  let sending = false;
  let dead = false;   // 被管理员移出：不再自动重试
  const outq = [];

  window.__CB_ERR = null;

  function withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms)),
    ]);
  }
  function post(url, body, ms) {
    try {
      return withTimeout(
        fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body || {}),
        }).then((r) => r.json()),
        ms || 20000
      ).catch((e) => { window.__CB_ERR = "post:" + String(e).slice(0, 80); return null; });
    } catch (e) {
      window.__CB_ERR = "post-sync:" + String(e).slice(0, 80);
      return Promise.resolve(null);
    }
  }

  window.__SDK_SEND = function (raw) {
    outq.push(raw);
    flush();
  };

  // 主动退房：通知服务端立刻移除座位（房主端会把该玩家转 AI 托管）
  window.__CB_LEAVE = function () {
    try {
      if (!sid) return;
      fetch("/room/api/client/leave?roomId=" + encodeURIComponent(roomId) + "&sid=" + encodeURIComponent(sid), {
        method: "POST",
        keepalive: true,
      }).catch(function () {});
    } catch (e) {}
  };

  async function flush() {
    if (sending || !outq.length || !sid) return;
    sending = true;
    try {
      while (outq.length) {
        const batch = outq.splice(0, 40);
        await post("/room/api/client/send?roomId=" + encodeURIComponent(roomId) + "&sid=" + sid, { frames: batch }, 15000);
      }
    } finally {
      sending = false;
    }
  }


  /* [ops] 进房失败时给个明确提示，而不是一直白屏重试 */
  function errOverlay(msg, retry) {
    try {
      var el = document.getElementById("__cb_err");
      if (!el) {
        el = document.createElement("div");
        el.id = "__cb_err";
        /* [ops] 游戏样式会让无宽度的 fixed 元素按 0 宽收缩，中文就被挤成每行一个字。
           这里显式给 max-content + horizontal-tb，保证提示横向完整可读。 */
        el.style.cssText = "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483000;" +
          "width:max-content;min-width:220px;max-width:82vw;box-sizing:border-box;" +
          "writing-mode:horizontal-tb;-webkit-writing-mode:horizontal-tb;direction:ltr;text-orientation:mixed;" +
          "padding:20px 22px;border-radius:20px;color:#eef2f8;text-align:center;" +
          "font:14px/1.6 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif;" +
          "background:linear-gradient(160deg,rgba(30,36,48,.92),rgba(18,22,30,.94));" +
          "border:1px solid rgba(255,255,255,.18);box-shadow:0 18px 50px rgba(0,0,0,.55);" +
          "backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)";
        document.body.appendChild(el);
      }
      el.innerHTML = '<div style="font-size:34px;line-height:1;margin-bottom:10px">⏳</div>' +
        '<div style="font-weight:650;margin-bottom:6px;white-space:normal;overflow-wrap:anywhere">' + msg + '</div>' +
        (retry === false ? '' : '<div style="color:#9aa6b8;font-size:12.5px;white-space:normal">正在自动重试，房间空出来会自动进入</div>') +
        '<a href="/online" style="display:inline-block;margin-top:12px;padding:7px 18px;border-radius:10px;' +
        'color:#c9b68f;border:1px solid rgba(200,160,100,.35);text-decoration:none;font-size:12.5px">返回联机大厅</a>';
    } catch (e) {}
  }
  function clearErr() {
    try { var el = document.getElementById("__cb_err"); if (el) el.remove(); } catch (e) {}
  }

  function cachedAccount() {
    try {
      var a = JSON.parse(localStorage.getItem("ops_account") || "null");
      return a && a.user ? a : null;
    } catch (e) { return null; }
  }

  async function accountProfile() {
    var a = cachedAccount();
    var adminToken = "";
    try { adminToken = localStorage.getItem("noname_ops_token") || ""; } catch (e) {}
    if (a && a.user) {
      return {
        nickname: a.user.nickname || a.user.username || "玩家",
        owner: String(a.user.username || a.user.id || ""),
        adminToken: adminToken,
      };
    }
    var tk = "";
    try { tk = localStorage.getItem("ops_account_token") || ""; } catch (e) {}
    if (tk) {
      try {
        const r = await fetch("/api/account/me", { headers: { Authorization: "Bearer " + tk }, cache: "no-store" });
        const j = await r.json();
        if (j && j.ok && j.data && j.data.user) {
          try { localStorage.setItem("ops_account", JSON.stringify({ token: tk, user: j.data.user })); } catch (e) {}
          return {
            nickname: j.data.user.nickname || j.data.user.username || "玩家",
            owner: String(j.data.user.username || j.data.user.id || ""),
            adminToken: adminToken,
          };
        }
      } catch (e) {}
    }
    /* 没账号/令牌失效：回账号页，登录后从当前房间链接原路返回 */
    try {
      var here = location.pathname + location.search;
      location.href = "/account?next=" + encodeURIComponent(here);
    } catch (e) {}
    return { nickname: qs.get("nick") || "玩家", owner: "", adminToken: adminToken };
  }

  async function join() {
    const profile = await accountProfile();
    const nickname = profile.nickname;
    const __hostClient = IS_HOST_CLIENT;
    const __hk = __hostClient ? (qs.get("hk") || "") : "";
    const j = await post("/room/api/client/join?roomId=" + encodeURIComponent(roomId),
      { nickname: nickname, key: ck, hk: __hk, owner: profile.owner, adminToken: profile.adminToken || "" }, 20000);
    if (j && j.sid) {
      sid = j.sid;
      since = 0;
      try { sessionStorage.setItem(SID_KEY, sid); } catch (e) {}
      window.__OPS_ME = { sid: j.sid, playerId: j.playerId, key: ck };
      window.__CB_STAGE = "joined:" + j.playerId + (j.resumed ? ":resumed" : "");
      /* [ops] 房主轻客户端向内核声明自己的 playerid；内核据此修正 onlinezhu 与座位映射 */
      if (__hostClient) {
        const __claimHost = function () {
          try {
            post("/room/api/client/send?roomId=" + encodeURIComponent(roomId) + "&sid=" + encodeURIComponent(sid),
              { frames: [["chat", String(j.playerId), "__OPS_HOST__"]] }, 10000).catch(function () {});
          } catch (e) {}
        };
        setTimeout(__claimHost, 300);
        setTimeout(__claimHost, 1500);
        setTimeout(__claimHost, 4000);
      }
      clearErr();
      console.log("[client-bridge] joined", j.playerId, j.sid, j.resumed ? "(resumed)" : "");
      return true;
    }
    window.__CB_ERR = "join-fail:" + JSON.stringify(j).slice(0, 120);
    window.__CB_STAGE = "join-fail";
    var je = String((j && j.error) || "");
    if (je === "kicked") {
      dead = true;
      errOverlay("你已被移出该房间", false);
      try {
        var el = document.getElementById("__cb_err");
        if (el && !document.getElementById("__cb_home")) {
          var a = document.createElement("a");
          a.id = "__cb_home"; a.href = "/play"; a.textContent = "返回大厅";
          a.style.cssText = "display:inline-block;margin-top:12px;padding:9px 22px;border-radius:12px;" +
            "color:#0d1117;background:linear-gradient(135deg,#8fe3c6,#6fc7ff);text-decoration:none;font-weight:700";
          el.appendChild(a);
        }
      } catch (e) {}
      return false;
    }
    errOverlay(je.indexOf("full") >= 0 ? "房间已满" : (je.indexOf("host") >= 0 ? "房间正在启动" : "房间还不存在"));
    return false;
  }

  async function poll() {
    try {
      if (dead) return;
      if (!sid) {
        if (!(await join())) {
          setTimeout(poll, 1200);
          return;
        }
      }
      const r = await withTimeout(fetch("/room/api/client/poll?roomId=" + encodeURIComponent(roomId) +
        "&sid=" + encodeURIComponent(sid) + "&since=" + since + "&wait=6"), 14000);
      if (r.status === 409) {
        /* [ops] 同账号在另一台设备/另一个 origin 接管了座位：本页停止重连，避免两边来回抢座 */
        var j409 = null;
        try { j409 = await r.json(); } catch (e) {}
        if (j409 && j409.error === "superseded") {
          dead = true;
          errOverlay("该账号已在另一台设备进入房间", false);
          return;
        }
      }
      if (r.status === 404) {
        // 座位已失效（服务端清理/房间重建）：清 sid 重入
        sid = null;
        since = 0;
        try { sessionStorage.removeItem(SID_KEY); } catch (e) {}
        window.__CB_ERR = "sid-gone";
        window.__CB_STAGE = "rejoin";
        window.__CB_404 = (window.__CB_404 || 0) + 1;
        if (window.__CB_404 >= 4) {
          dead = true;  // 房间确实没了，停止每 3 秒一次的无效重试
          errOverlay("房间已关闭");
          try {
            var el = document.getElementById("__cb_err");
            if (el && !document.getElementById("__cb_home")) {
              var a = document.createElement("a");
              a.id = "__cb_home"; a.href = "/play"; a.textContent = "返回大厅";
              a.style.cssText = "display:inline-block;margin-top:12px;padding:9px 22px;border-radius:12px;" +
                "color:#0d1117;background:linear-gradient(135deg,#8fe3c6,#6fc7ff);text-decoration:none;font-weight:700";
              el.appendChild(a);
            }
          } catch (e) {}
          setTimeout(poll, 3000);
          return;
        }
        errOverlay("连接已断开，正在重连");
        setTimeout(poll, 500);
        return;
      }
      const j = await r.json();
      if (j && typeof j.cursor === "number") {
        window.__CB_404 = 0;
        since = j.cursor;
        if (j.playerId && !window.__OPS_ME) {
          window.__OPS_ME = { sid: sid, playerId: j.playerId, key: ck, resumed: true };
        }
        const fr = j.frames || [];
        if (fr.length) {
          (window.__CB_LOG = window.__CB_LOG || []).push({ t: Date.now(), n: fr.length });
          if (window.__CB_LOG.length > 60) window.__CB_LOG.shift();
        }
        for (const raw of fr) {
          try {
            try { if (String(raw).indexOf("chooseButton") >= 0) console.log("[ops-raw-choose]" + String(raw).slice(0, 120)); } catch (e) {}
            if (window.__SDK) window.__SDK.feed(raw);
            else window.__CB_ERR = "no-sdk";
          } catch (e) {
            window.__CB_ERR = "feed:" + String(e).slice(0, 120);
          }
        }
        if (fr.length && window.__CB_STAGE !== "polling") window.__CB_STAGE = "polling";
      } else if (j && j.error) {
        window.__CB_ERR = "poll:" + j.error;
      }
    } catch (e) {
      window.__CB_ERR = "poll-ex:" + String(e).slice(0, 80);
    }
    setTimeout(poll, 30);
  }

  // 关键：本脚本是动态 <script> 注入，加载完成时页面 load 可能已经触发，
  // 此时再 addEventListener("load") 永远不会回调，poll 一次都不会跑。
  function startPoll() {
    if (window.__CB_POLL_STARTED) return;
    window.__CB_POLL_STARTED = true;
    window.__CB_STAGE = "wait-sdk";
    const t = setInterval(() => {
      if (window.__SDK) {
        clearInterval(t);
        window.__CB_STAGE = "polling";
        poll();
      }
    }, 300);
  }
  if (document.readyState === "complete") setTimeout(startPoll, 0);
  else {
    window.addEventListener("load", startPoll);
    setTimeout(startPoll, 10000);
  }
})();
