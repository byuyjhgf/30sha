/* 联机页玩家昵称 + 战绩/录像同步 + 云端录像播放。
   账号本身只在服务端校验；页面只接收公开昵称，不接收密码/令牌。 */
(function () {
  "use strict";
function loadNonameModule(url) {
    if (typeof window.importShim === "function") return window.importShim(url);
    if (typeof importShim === "function") return importShim(url);
    /* 动态 import 的字面量语法会让老浏览器整段脚本解析失败；放进 Function 里延迟到运行时。 */
    try {
      return (new Function("u", "return import(u)"))(url);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  function __opsIsOnlinePage() {
    if (/^\/(?:online2?|legacy2)(?:\/|$)/.test(location.pathname)) return true;
    /* [ops] 真实对局页是 /play?join= / /play?core= / /play?hostclient=，
       账号昵称、战绩和等待室增强必须在这条链路上也生效。 */
    return /^\/(?:play|index\.html)?$/.test(location.pathname) && /[?&](?:join|hostclient)=/.test(location.search);
  }
  if (!__opsIsOnlinePage()) return;

  function readCookie(name) {
    try {
      var m = String(document.cookie || "").match(new RegExp("(?:^|;\\s*)" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)"));
      return m ? decodeURIComponent(m[1]) : "";
    } catch (e) { return ""; }
  }
  function cleanName(value) {
    return String(value || "").replace(/[<>&"'`]/g, "").replace(/[\r\n\t]/g, " ").trim().slice(0, 12);
  }
  var name = cleanName(readCookie("noname_player_name"));
  if (name) {
    window.__OPS_PLAYER_NAME = name;
    try {
      var key = "noname_0.9_config";
      var cfg = {};
      try { cfg = JSON.parse(localStorage.getItem(key) || "{}") || {}; } catch (e) { cfg = {}; }
      cfg.connect_nickname = name;
      localStorage.setItem(key, JSON.stringify(cfg));
    } catch (e) {}
  }
  fetch("/__account/me", { credentials: "same-origin", cache: "no-store" })
    .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
    .then(function (x) {
      var user = x && x.ok && x.body && x.body.ok && x.body.data && x.body.data.user;
      if (!user) return;
      var n = cleanName(user.nickname || user.username);
      if (!n) return;
      window.__OPS_PLAYER_NAME = n;
      window.__OPS_PLAYER_ACCOUNT = user.username || "";
    })
    .catch(function () {});

  function postJson(url, data) {
    return fetch(url, {
      method: "POST", credentials: "same-origin", cache: "no-store",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify(data || {})
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); });
  }

  var syncing = false;
  function syncGameData(m) {
    if (!window.__OPS_PLAYER_ACCOUNT || syncing) return;
    syncing = true;
    var cfg = m && m.lib && m.lib.config && m.lib.config.gameRecord;
    var video = m && m.lib && m.lib.videos && m.lib.videos[0];
    var tasks = [];
    /* 原版 gameRecord 会预置所有模式，即使一局没打也有 11 项空数据。
       只上传真正有统计数据的模式，避免账号页显示“11 个模式有战绩”。 */
    var cleaned = null;
    if (cfg && typeof cfg === "object") {
      cleaned = {};
      Object.keys(cfg).forEach(function (mode) {
        var row = cfg[mode];
        var data = row && row.data;
        if (data && typeof data === "object" && Object.keys(data).length) cleaned[mode] = row;
      });
    }
    if (cleaned && Object.keys(cleaned).length) {
      tasks.push(postJson("/__account/records", { gameRecord: cleaned }).catch(function () {}));
    }
    if (video && video.time != null) {
      tasks.push(postJson("/__account/replays", { video: video }).catch(function () {}));
    }
    Promise.all(tasks).then(function () { syncing = false; }, function () { syncing = false; });
  }

  function enableOnlineRecording(m) {
    try {
      var g = m && m.game;
      if (!g || typeof g.addVideo !== "function" || g.addVideo.__opsRecordWrapped) return;
      var orig = g.addVideo;
      g.addVideo = function (type, player, content) {
        if (!g.online) return orig.apply(this, arguments);
        /* 原版 addVideo 在联机模式直接 return，导致 lib.video 是空的。
           只在调用期间临时关闭 online 标记，调用后原样恢复。 */
        var wasOnline = g.online;
        try {
          g.online = false;
          return orig.apply(this, arguments);
        } finally {
          g.online = wasOnline;
        }
      };
      g.addVideo.__opsRecordWrapped = true;
    } catch (e) {}
  }

  /* 兜底：部分联机模式的 game.over 不会调用/挂载 addRecord。
     原版各模式的战绩结构不同：身份局按身份、斗地主按地主/农民、国战按势力、
     对决按人数。这里按模式补记，已有变化则完全跳过，避免重复计数。 */
  function ensureRecordSaved(m, result, before) {
    try {
      var g = m.game, l = m.lib;
      if (!g || !l || !l.config) return;
      var mode = String(l.config.mode || "");
      if (!mode) return;
      if (JSON.stringify(l.config.gameRecord || {}) !== before) return;
      var me = g.me || (g.players && g.players[0]);
      if (!me || !me.identity) return;
      var records = l.config.gameRecord;
      if (!records || typeof records !== "object") records = {};
      var rec = records[mode];
      if (!rec || typeof rec !== "object") rec = { data: {} };
      if (!rec.data || typeof rec.data !== "object") rec.data = {};
      var tr = l.translate || {};
      function label(k) { return tr[k + "2"] || tr[k] || k; }
      var key, labels;
      if (mode === "identity") {
        key = me.identity === "mingzhong" ? "zhong" : String(me.identity);
        labels = ["zhu", "zhong", "nei", "fan", "commoner"];
      } else if (mode === "doudizhu") {
        key = String(me.identity);
        labels = ["zhu", "fan"];
      } else if (mode === "guozhan") {
        key = String(me.identity);
        labels = (Array.isArray(l.group) ? l.group.slice() : []).concat(["ye"]);
        labels = labels.filter(function (id) { return id && id !== "shen" && id !== "western"; });
      } else if (mode === "versus") {
        var number = (l.storage && parseInt(l.storage.number, 10)) || 1;
        key = (l.get && typeof l.get.cnNumber === "function" ? l.get.cnNumber(number) : String(number)) + "人";
        labels = ["一人", "两人", "三人"];
      } else {
        return;
      }
      if (!key || key === "undefined") return;
      var arr = rec.data[key];
      if (!Array.isArray(arr)) arr = [0, 0];
      var win = result === true || String(result || "").indexOf("胜") >= 0;
      arr[win ? 0 : 1] = (parseInt(arr[win ? 0 : 1], 10) || 0) + 1;
      rec.data[key] = arr;
      var str = "";
      labels.forEach(function (id) {
        var row = rec.data[id];
        if (!row || !row.length) return;
        str += (mode === "versus" ? id : label(id)) + "：" + (row[0] || 0) + "胜 " + (row[1] || 0) + "负<br>";
      });
      rec.str = str;
      records[mode] = rec;
      l.config.gameRecord = records;
      try { if (g.saveConfig) g.saveConfig("gameRecord", records); } catch (e) {}
      window.__OPS_RECORD_DEBUG = { mode: mode, key: key, data: rec.data, str: rec.str };
    } catch (e) {
      try { window.__OPS_RECORD_DEBUG = { error: String(e && e.stack || e) }; } catch (e2) {}
    }
  }

  /* 兜底：部分联机模式的 game.over 不会把 lib.video 写入 lib.videos。
     如果原版已经写入则跳过；否则按原版结构补一条，并写入 IndexedDB。 */
  function ensureReplaySaved(m, result, previousTop) {
    try {
      var g = m.game, l = m.lib;
      window.__OPS_REPLAY_DEBUG = { step: "enter", videoLen: l && l.video && l.video.length, videos: l && l.videos && l.videos.length };
      if (!g || !l || !l.video || !l.video.length) return;
      l.videos = l.videos || [];
      if (l.videos[0] && l.videos[0] !== previousTop) { window.__OPS_REPLAY_DEBUG.step = "already"; return; }
      var me = g.me || (g.players && g.players[0]) || null;
      var who = "";
      try {
        if (me) who = l.translate[me.name1 || me.name] || me.name1 || me.name || "";
      } catch (e) {}
      var title = null;
      try { if (typeof g.getVideoName === "function") title = g.getVideoName(); } catch (e) {}
      if (!title || !title.length) title = [who || "联机对局", "联机对局"];
      var cloned;
      try {
        cloned = (typeof structuredClone === "function" ? structuredClone(l.video) : JSON.parse(JSON.stringify(l.video)));
      } catch (cloneErr) {
        window.__OPS_REPLAY_DEBUG.cloneError = String(cloneErr && cloneErr.stack || cloneErr);
        try { cloned = JSON.parse(JSON.stringify(l.video)); } catch (e2) { window.__OPS_REPLAY_DEBUG.jsonError = String(e2); return; }
      }
      var replay = {
        name: title,
        mode: l.config.mode,
        video: cloned,
        win: String(result || "").indexOf("胜") >= 0,
        name1: me && (me.name1 || me.name),
        name2: me && me.name2,
        time: l.getUTC ? l.getUTC(new Date()) : Date.now()
      };
      l.videos.unshift(replay);
      window.__OPS_REPLAY_DEBUG.step = "unshifted";
      window.__OPS_REPLAY_DEBUG.title = title;
      window.__OPS_REPLAY_DEBUG.afterLength = l.videos.length;
      try {
        var store = l.db.transaction(["video"], "readwrite").objectStore("video");
        store.put(replay);
      } catch (e) {}
    } catch (e) {
      try { window.__OPS_REPLAY_DEBUG = window.__OPS_REPLAY_DEBUG || {}; window.__OPS_REPLAY_DEBUG.error = String(e && e.stack || e); } catch (e2) {}
    }
  }

  function whenGameReady(m, cb, tries) {
    tries = tries || 0;
    try {
      if (m && m.game && m.lib && m.lib.db && m.lib.videos && m.ui && m.ui.arena) {
        cb();
        return;
      }
    } catch (e) {}
    if (tries < 80) setTimeout(function () { whenGameReady(m, cb, tries + 1); }, 250);
  }

  function maybePlayCloudReplay(m) {
    var params;
    try { params = new URLSearchParams(location.search); } catch (e) { return; }
    var id = params.get("cloudReplay") || "";
    var token = params.get("shareReplay") || "";
    if (!id && !token) return;
    var url = token
      ? "/__share/replay/" + encodeURIComponent(token) + "/data"
      : "/__account/replays/" + encodeURIComponent(id);
    /* 分享令牌必须留在地址栏：回放会 reload，未登录用户再次进入时
       服务端仍需靠它放行。用 sessionStorage 防止 reload 后重复拉取和重复 playVideo。 */
    var bootKey = (token ? "share:" : "id:") + (token || id);
    try { if (sessionStorage.getItem("noname_ops_replay_boot") === bootKey) return; } catch (e) {}
    whenGameReady(m, function () {
      fetch(url, { credentials: "same-origin", cache: "no-store" })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
        .then(function (x) {
          var video = x && x.ok && x.body && x.body.ok && x.body.data && x.body.data.video;
          if (!video || video.time == null) throw new Error("录像不存在");
          try { m.lib.videos = m.lib.videos || []; } catch (e) {}
          var store = m.lib.db.transaction(["video"], "readwrite").objectStore("video");
          var req = store.put(video);
          req.onerror = function () {};
          req.onsuccess = function () {
            try { sessionStorage.setItem("noname_ops_replay_boot", bootKey); } catch (e) {}
            setTimeout(function () { m.game.playVideo(video.time, video.mode); }, 180);
          };
        })
        .catch(function (err) {
          try { console.warn("[ops] 读取云端录像失败", err); } catch (e) {}
        });
    });
  }

  function boot() {
    loadNonameModule(new URL("noname.js", document.baseURI).href).then(function (m) {
      if (!m || !m.game) return;
      /* 调试/自动化用；页面本身已通过 import 拿到同一模块，不扩大权限。 */
      window.__OPS_GAME = m.game;
      window.__OPS_LIB = m.lib;
      window.__OPS_UI = m.ui;
      window.__OPS_STATUS = m._status;
      window.__OPS_MODULE = m;
      window.__OPS_SYNC_GAME_DATA = function () { syncGameData(m); };
      window.__OPS_ENSURE_RECORD = function (mm, result, before) { ensureRecordSaved(mm, result, before); };
      try {
        var g = m.game;
        enableOnlineRecording(m);
        if (g.over && !g.over.__opsSyncWrapped) {
          var origOver = g.over;
          g.over = function () {
            var previousTop = m.lib && m.lib.videos && m.lib.videos[0];
            var recordBefore = JSON.stringify(m.lib && m.lib.config && m.lib.config.gameRecord || {});
            var result = origOver.apply(this, arguments);
            ensureReplaySaved(m, arguments[0], previousTop);
            ensureRecordSaved(m, arguments[0], recordBefore);
            setTimeout(function () { syncGameData(m); }, 2200);
            return result;
          };
          g.over.__opsSyncWrapped = true;
        }
      } catch (e) {}
      maybePlayCloudReplay(m);
    }).catch(function (err) {
      try { console.warn("[ops] 模块载入失败", err); } catch (e) {}
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else setTimeout(boot, 0);
})();
