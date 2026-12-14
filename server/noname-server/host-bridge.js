/**
 * host-bridge.js —— 房主页与 room-service 的长轮询桥
 * 部署：/mnt/sdcard/WMX-1.11.6/host-bridge.js
 * 用法：房主打开 /play?core=1&host=<roomId>&num=2，本脚本把内核上行帧 POST 到服务，
 *      并轮询下行帧喂给 __CORE.fromClient。
 */
(function () {
  if (window.__HOST_BRIDGE) return;
  window.__HOST_BRIDGE = true;

  const qs = new URLSearchParams(location.search);
  const roomId = qs.get("host") || localStorage.getItem("ops_host_room") || "default";
  const num = qs.get("num") || "2";
  const hk = qs.get("hk") || "";   // [ops] 房主令牌，host 写接口必须带
  localStorage.setItem("ops_host_room", roomId);

  let since = 0;
  let sending = false;
  const outq = [];
  window.__HOST_ERR = null;
  window.__HOST_POLLS = 0;
  window.__HOST_STAGE = "boot";

  function withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms)),
    ]);
  }
  function post(url, body, ms) {
    try {
      return withTimeout(
        fetch(url + (url.indexOf("?") >= 0 ? "&" : "?") + "hk=" + encodeURIComponent(hk), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body || {}),
        }).then((r) => r.json()),
        ms || 20000
      ).catch(() => null);
    } catch (e) {
      return Promise.resolve(null);
    }
  }

  window.__CORE_SEND = function (m) {
    outq.push(m);
    flush();
  };

  async function flush() {
    if (sending || !outq.length) return;
    sending = true;
    try {
      while (outq.length) {
        const batch = outq.splice(0, 40);
        await post("/room/api/host/send?roomId=" + encodeURIComponent(roomId), { frames: batch }, 15000);
      }
    } finally {
      sending = false;
    }
  }

  async function poll() {
    try {
      window.__HOST_POLLS++;
      console.log("[ops-poll] start #" + window.__HOST_POLLS + " t=" + Date.now());
      /* 调试时不要覆盖 CORE 标题：内核卡死时标题是唯一能看到的最后一步；把 poll 次数附在后面 */
      try {
        var _base = String(document.title || "").replace(/\|H\d+.*$/, "");
        document.title = _base + "|H" + window.__HOST_POLLS + (window.__HOST_ERR ? ("|" + window.__HOST_ERR) : "");
      } catch (e) {}
      const r = await withTimeout(fetch("/room/api/host/poll?roomId=" + encodeURIComponent(roomId) +
        "&since=" + since + "&wait=6&hk=" + encodeURIComponent(hk)), 14000);
      console.log("[ops-poll] response #" + window.__HOST_POLLS + " status=" + r.status);
      if (!r.ok) window.__HOST_ERR = "poll:" + r.status;
      const j = await r.json();
      console.log("[ops-poll] json #" + window.__HOST_POLLS + " cursor=" + (j && j.cursor) + " frames=" + ((j && j.frames && j.frames.length) || 0));
      if (j && typeof j.cursor === "number") {
        since = j.cursor;
        for (const f of j.frames || []) {
          try {
            if (f && f.kind === "client" && window.__CORE) window.__CORE.fromClient(f.id, f.data);
            else if (f && f.kind === "add") window.__CORE.addPlayer(f.id, f.nickname, f.avatar || "", false, !!f.host, f.adminToken || "");
            else if (f && f.kind === "admin" && window.__CORE) window.__CORE.setPlayerAdmin(f.id, f.token || "");
            else if (f && f.kind === "start") window.__CORE.startGame();
            else if (f && f.kind === "remove") window.__CORE.removePlayer(f.id);
          } catch (e) {
            console.warn("[host-bridge] frame err", e, f);
          }
        }
      }
    } catch (e) { window.__HOST_ERR = "poll-ex:" + String(e).slice(0, 120); }
    setTimeout(poll, 20);
  }

  function start() {
    if (window.__HOST_STARTED) return;
    window.__HOST_STARTED = true;
    const t = setInterval(() => {
      /* [ops] boot 完成后 lib.init.start 会被删除，旧条件会让内核对永远不建房；
         但也不能在 ui.window 建好前建房：Create.connecting 会直接读 ui.window.classList 崩溃。
         以 lib.config + game + ui.window + ui.create 为准。 */
      const M = window.__M;
      if (window.__CORE && M && M.lib && M.lib.config && M.game && M.ui && M.ui.window && M.ui.create) {
        clearInterval(t);
        (async () => {
          /* [ops] 先在内核里把房间建好，再向 room-service 报 ready：
             否则客户端会在 createRoom 的等待期进房，add 帧落到空座位上直接丢人 */
          try {
            const cfg = { number: Number(num), mode: qs.get("mode") || "identity" };
            const r = await window.__CORE.createRoom(roomId, cfg, cfg.mode);
            console.log("[host-bridge] room created", roomId, r);
          } catch (e) {
            console.warn("[host-bridge] createRoom failed", e);
          }
          const rr = await post("/room/api/host/ready?roomId=" + encodeURIComponent(roomId) + "&num=" + encodeURIComponent(num) +
            "&mode=" + encodeURIComponent(qs.get("mode") || "identity"), {});
          window.__HOST_STAGE = "ready:" + JSON.stringify(rr);
          poll();
        })();
        console.log("[host-bridge] attached, room", roomId, "num", num);
      }
    }, 400);
  }
  /* [ops] 诊断心跳：主线程彻底停住时，最后一条 beat 就是冻结时刻 */
  (function(){ var n=0; setInterval(function(){ n++; console.log("[ops-beat] " + n + " t=" + Date.now()); }, 1000); })();
  // 动态注入的脚本可能晚于 load，不能只依赖 load 事件
  if (document.readyState === "complete") setTimeout(start, 0);
  else {
    window.addEventListener("load", start);
    setTimeout(start, 10000);
  }
})();
