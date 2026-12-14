/* 联机管理员识别：管理员只从 6070 启动页登录，联机页仅使用 HttpOnly 设备/会话 Cookie。
   选项菜单始终像原版一样开放；第一次打开时向服务端验证管理员+设备，本标签页随后不再重复验证。
   验证通过才启用管理员模式；非管理员的“控制/命令”保持原版灰色不可用，“点将”不注入。 */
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

  /* [ops] 实际联机对局页是 /play?join=... / /play?core=... / /play?hostclient=...，
   旧条件只认 /online2//legacy2/，导致管理员脚本在真正对局页直接返回，点将/命令/作弊全失效。 */
  var OPS_ADMIN_ROOT_BOOT = !!window.__opsAdminScriptRequested;
  if (!/^\/(?:online2?|legacy2|single-legacy)\//.test(location.pathname) &&
      !(/^\/(?:play|index\.html)?$/.test(location.pathname) && /[?&](?:join|hostclient|core)=/.test(location.search)) &&
      !(OPS_ADMIN_ROOT_BOOT && (location.pathname === "/" || location.pathname === "/index.html"))) return;

  var ADMIN = false;
  /* 这里保存的是服务端单独签发的“游戏转发限权令牌”，不是管理员会话令牌。
     它只能让房主验证一次非房主操作，不能访问任何管理员接口。 */
  var TOKEN = "";
  var LAST_ERROR = "";

  function setLastError(message) {
    LAST_ERROR = message ? String(message) : "";
    try { window.__OPS_ADMIN_LAST_ERROR = LAST_ERROR; } catch (e) {}
    return LAST_ERROR;
  }

  function getToken() {
    return TOKEN || "";
  }
  function adminDiag(stage, extra) {
    try {
      var m = currentGame();
      var g = m && m.game;
      var data = {
        stage: String(stage || ""),
        admin: !!ADMIN,
        host: isHost(),
        observe: !!(g && g.observe),
        online: !!(g && g.online),
        onlineroom: !!(g && g.onlineroom),
        onlinezhu: g && g.onlinezhu,
        onlineID: g && g.onlineID,
        me: g && g.me && g.me.playerid,
        ws: g && g.ws ? g.ws.readyState : null,
        createdRoom: !!(window.__OPS_HOST_CREATED_ROOM || window.__OPS_HOST_ROOM_ID),
        token: !!getToken(),
        extra: extra || {}
      };
      try { window.__OPS_ADMIN_LAST_DIAG = data; } catch (e) {}
      try {
        if (g && typeof g.print === "function") {
          var __printedExtra = {
            h: data.host,
            admin: data.admin,
            observe: data.observe,
            online: data.online,
            room: data.onlineroom,
            z: data.onlinezhu,
            oid: data.onlineID,
            me: data.me,
            ws: data.ws,
            created: data.createdRoom,
            token: data.token
          };
          if (data.extra) {
            for (var __k in data.extra) __printedExtra[__k] = data.extra[__k];
          }
          g.print("[管理诊断] " + data.stage + " " + JSON.stringify(__printedExtra));
        }
      } catch (e2) {}
    } catch (e) {}
  }
  /* 房主只验证“这张转发令牌是否真实且未过期”，不要求房主浏览器也有管理员设备 Cookie。 */
  function relaySession(token) {
    if (!token) return Promise.resolve({ ok: false, body: {} });
    return fetch("/__admin/relay-auth", {
      method: "POST",
      credentials: "same-origin",
      headers: { Authorization: "Bearer " + token },
      cache: "no-store"
    }).then(function (r) {
      return r.json().then(function (j) { return { ok: r.ok && !!(j && j.ok), body: j || {} }; });
    }).catch(function () { return { ok: false, body: {} }; });
  }

  function currentGame() {
    /* [ops] 联机页可能先加载 online-admin、后 boot 游戏；也可能由 client-sdk/core-agent
       把真正的模块挂在 window.__G。两者都取一次，避免管理员菜单有按钮但操作拿到空对象。 */
    var m = window.__OPS_ADMIN_GAME;
    if (!m || !m.game) m = window.__G || m;
    if ((!m || !m.game) && window.game && window.lib) {
      m = { game: window.game, lib: window.lib, ui: window.ui, get: window.get, ai: window.ai };
    }
    return m || null;
  }

  function applyOnlineDefaults(m) {
    try {
      /* 根页面同时也是单机页；只在真正的联机入口应用联机默认项，避免污染单机设置。 */
      if (location.pathname === "/" || location.pathname === "/index.html") return;
      var KEY = "ops_online_defaults_v1";
      if (localStorage.getItem(KEY)) return;
      var defaults = {
        show_splash: "off",
        skip_shan: true,
        glass_ui: true,
        background_music: "music_random",
        equip_audio: true
      };
      localStorage.setItem(KEY, "1");
      var g = m.game;
      for (var k in defaults) {
        try {
          if (g && typeof g.saveConfig === "function") g.saveConfig(k, defaults[k]);
        } catch (e) {}
      }
      try { if (m.ui && m.ui.window) m.ui.window.classList.add("glass_ui"); } catch (e) {}
      try { if (g && typeof g.playBackgroundMusic === "function") g.playBackgroundMusic(); } catch (e) {}
    } catch (e) {}
  }

  function killModeHover() {
    try {
      var m = window.__OPS_ADMIN_GAME;
      if (!m || !m.ui) return;
      var cfg = m.ui.config2;
      if (cfg) {
        cfg._poppedfunc = null;
        if (cfg._uiintro) {
          try { cfg._uiintro.delete(); } catch (e) {}
          delete cfg._uiintro;
        }
      }
      var cur = m.ui.currentpopped;
      if (cur && cur._uiintro) {
        try { cur._uiintro.delete(); } catch (e) {}
        delete cur._uiintro;
      }
      for (var i = 0; i < document.querySelectorAll(".hoverdialog .newgame").length; i++) {
        var d = document.querySelectorAll(".hoverdialog .newgame")[i];
        var box = d.closest(".hoverdialog");
        if (box && box.parentNode) box.parentNode.removeChild(box);
      }
    } catch (e) {}
  }


  function localAuthoritativeGame() {
    try {
      var m = currentGame();
      var g = m && m.game;
      if (!g || !g.me || !Array.isArray(g.players) || g.players.indexOf(g.me) < 0) return false;
      var st = m._status || {};
      if (st.connectMode === true || g.online || g.onlineroom || g.onlineID) return false;
      if (g.onlinezhu !== null && g.onlinezhu !== undefined && g.onlinezhu !== "") return false;
      if (g.ws && g.ws.readyState === 1) return false;
      return true;
    } catch (e) {
      return false;
    }
  }
  function isHost() {
    try {
      var m = currentGame();
      var g = m && m.game;
      if (!g) return false;
      if (localAuthoritativeGame()) return true;
      /* [ops] core=1（含 local=1 的房主全内核页）由网关直接标记为房主；
         不能只比 game.onlinezhu，因为伪权威/服务端权威下 onlinezhu 可能是房主客户端 id，
         与本地内核的 game.me.playerid 不是同一个编号，会把房主误判成普通玩家。 */
      if (window.__OPS_IS_HOST) return true;
      /* [ops] 不能把 onlineroom && !online 当成房主：进房客机同样满足，
         会把管理员自己也误判成房主，命令只在本地创建 GameEvent、根本不会发给房主。
         只有 onlinezhu 真的为空时，才把本页视为尚未写入房主 id 的房主页。 */
      if (g.onlineroom && !g.online && (g.onlinezhu === null || g.onlinezhu === undefined || g.onlinezhu === "")) return true;
      var z = g.onlinezhu;
      var me = g.me;
      if (window.__OPS_HOST_ID && me && String(window.__OPS_HOST_ID) === String(me.playerid)) return true;
      if (z === true || z === "true") return true;
      return !!(z && me && String(z) === String(me.playerid));
    } catch (e) { return false; }
  }
  function createdLobbyHost() {
    try { return window.__OPS_HOST_CREATED_ROOM === true; } catch (e) { return false; }
  }
  function targetById(id) {
    try {
      var m = currentGame();
      var g = m && m.game;
      if (!g) return null;
      var lists = [g.players || [], g.dead || [], g.connectPlayers || []];
      for (var i = 0; i < lists.length; i++) {
        for (var j = 0; j < lists[i].length; j++) {
          if (lists[i][j] && String(lists[i][j].playerid) === String(id)) return lists[i][j];
        }
      }
      return m.lib.playerOL && m.lib.playerOL[String(id)] || null;
    } catch (e) { return null; }
  }
  function resolveTarget(idOrPlayer) {
    if (idOrPlayer && typeof idOrPlayer === "object") return idOrPlayer;
    return targetById(idOrPlayer);
  }
  function applyCheat(payload) {
    try {
      var m = currentGame();
      var g = m && m.game;
      if (!g) return false;
      var action = String(payload.action || "");
      var num = parseInt(payload.num, 10);
      if (!num || isNaN(num)) num = 1;
      var ids = Array.isArray(payload.targets) ? payload.targets : [];
      var targets = [];
      if (ids.indexOf("__all__") >= 0) {
        var seen = {};
        var all = [].concat(g.players || [], g.dead || [], g.connectPlayers || []);
        for (var i = 0; i < all.length; i++) {
          if (all[i] && !seen[all[i].playerid]) { seen[all[i].playerid] = 1; targets.push(all[i]); }
        }
      } else {
        for (var j = 0; j < ids.length; j++) {
          var t = targetById(ids[j]);
          if (t) targets.push(t);
        }
      }
      for (var k = 0; k < targets.length; k++) {
        var target = targets[k];
        try {
          switch (action) {
            case "伤害": target.damage(num, "nosource"); break;
            case "回复": target.recover(num, "nosource"); break;
            case "摸牌": target.draw(num); break;
            case "弃牌": target.discard(target.getCards("he").randomGets(num)); break;
            case "横置": target.link(); break;
            case "翻面": target.turnOver(); break;
            case "复活": target.revive(target.maxHp); break;
          }
        } catch (e) {}
      }
      try { g.print("管理员操作：" + action + " × " + targets.length); } catch (e) {}
      return targets.length > 0;
    } catch (e) { return false; }
  }

  /* ==== 管理员强制执行通道（高于游戏机制/房主设置） ====
     这里的“强制”不是改按钮颜色，而是：
     - 点将：临时解除禁将、隐藏将、武将包开关过滤后直接提交选将结果；
     - 控制/作弊：由房主执行 forceControl()，伤害忽略护甲/减伤/触发技能，回复跳过回复限制，
       摸牌/弃牌绕过普通 draw/discard 触发链；
     - 非房主：用独立的 __OPS_ADMIN_FORCE_* 消息前缀发给房主，避免普通聊天/房主菜单限制。 */
  function forceTargetList(ids) {
    var m = currentGame(), g = m && m.game, out = [], seen = {};
    if (!g) return out;
    function add(t) {
      if (!t || seen[t.playerid]) return;
      seen[t.playerid] = 1;
      out.push(t);
    }
    var idList = Array.isArray(ids) ? ids : [];
    if (idList.indexOf("__all__") >= 0) {
      var all = [].concat(g.players || [], g.dead || [], g.connectPlayers || []);
      for (var i = 0; i < all.length; i++) add(all[i]);
    } else {
      for (var j = 0; j < idList.length; j++) add(resolveTarget(idList[j]));
    }
    return out;
  }
  function forceTargetUsable(t, action) {
    if (!t) return false;
    try {
      if (action === "复活") return !!(t.isDead && t.isDead());
      if (t.isDead && t.isDead()) return false;
      return true;
    } catch (e) { return false; }
  }
  function forceCards(num) {
    var m = currentGame();
    try {
      if (m && m.get && typeof m.get.cards === "function") return m.get.cards(num);
    } catch (e) {}
    try {
      if (typeof get !== "undefined" && get && typeof get.cards === "function") return get.cards(num);
    } catch (e) {}
    return [];
  }
  function forceControl(action, num, ids) {
    try {
      var m = currentGame(), g = m && m.game;
      if (!g) return false;
      var n = parseInt(num, 10);
      if (!n || isNaN(n)) n = 1;
      var targets = forceTargetList(ids), count = 0;
      for (var i = 0; i < targets.length; i++) {
        var t = targets[i];
        if (!forceTargetUsable(t, action)) continue;
        try {
          switch (String(action || "")) {
            case "伤害":
              /* notrigger/nohujia：跳过卖血、减伤、护甲、受伤触发；保留正常濒死/死亡结算。 */
              t.damage(n, "nosource", "nocard", "nohujia", "notrigger");
              break;
            case "回复":
              /* changeHp 不走 recover 技能链，不会被“不能回复”类技能拦住；仍受最大体力上限约束。 */
              t.changeHp(n, false);
              break;
            case "摸牌": {
              var cards = forceCards(n);
              if (cards && cards.length) t.gain(cards, "draw");
              break;
            }
            case "弃牌": {
              var cs = t.getCards("he").randomGets(n);
              if (cs && cs.length) t.lose(cs, "he", "visible");
              break;
            }
            case "横置":
              t.link();
              break;
            case "翻面":
              t.turnOver();
              break;
            case "复活":
              t.revive(t.maxHp);
              break;
            case "换人":
              if (t !== g.me) g.swapPlayer(t);
              break;
          }
          count++;
        } catch (e) {
          var __forceErr = String(e && e.message || e);
          try { setLastError("强制操作执行异常：" + __forceErr); } catch (e0) {}
          try { adminDiag("force-control-throw", { action: String(action || ""), error: __forceErr }); } catch (e1) {}
          try { g.print("管理员强制操作失败：" + __forceErr); } catch (e2) {}
        }
      }
      if (count) {
        try { g.print("管理员强制操作：" + action + " × " + count + "（无视房主设置/武将开关）"); } catch (e) {}
      }
      return count > 0;
    } catch (e) { return false; }
  }
  function applyControl(action, num, ids) {
    setLastError("");
    var idSummary = (ids || []).map(function (x) {
      return x && typeof x === "object" ? String(x.playerid) : String(x);
    });
    adminDiag("apply-control", { action: action, num: num, targets: idSummary });
    if (!ADMIN) {
      setLastError("客机尚未通过管理员验证，原版控制不会同步到房主");
      return false;
    }
    try {
      var m = currentGame(), g = m && m.game;
      if (!g) {
        try { game.print("管理员控制：游戏对象尚未就绪"); } catch (e) {}
        setLastError("游戏对象尚未就绪");
        return false;
      }
      /* 房主优先本地强制；若本地对象是轻客户端、改不到权威内核，再走一次 relay 通道。 */
      if (isHost()) {
        var localCount = 0;
        try { localCount = forceControl(action, num, ids) ? 1 : 0; } catch (eForce) {
          adminDiag("host-local-throw", { error: String(eForce && eForce.message || eForce) });
        }
        /* forceControl 内部按实际目标计数；这里只用于诊断是否进入本地路径。 */
        if (localCount) {
          adminDiag("host-local-accepted", { action: action });
          return true;
        }
        adminDiag("host-local-no-target", {
          players: (g.players || []).length,
          dead: (g.dead || []).length,
          connectPlayers: (g.connectPlayers || []).length,
          playerOL: m.lib && m.lib.playerOL ? Object.keys(m.lib.playerOL).length : 0,
          ids: idSummary
        });
        /* 6071 大厅只把客机消息转发给房主；房主自己发出的 chat 不会再转回房主内核。
           对“本页确实创建过房间”的确定性房主，继续 g.send 只会制造 send-called 假成功。 */
        if (createdLobbyHost()) {
          if (!LAST_ERROR) setLastError("房主本地未找到目标，或当前操作在该游戏阶段不能执行");
          return false;
        }
        if (!g.ws || g.ws.readyState !== 1) {
          setLastError("房主本地未找到可控制目标，且没有可用的联机转发通道");
          return false;
        }
        return sendControl(action, num, ids);
      }
      if (g.observe) {
        setLastError("当前处于观战状态，控制消息会被原版拦截；请退出房间后重连回原座位");
        return false;
      }
      if (!g.ws || g.ws.readyState !== 1) {
        setLastError("与房主的连接尚未就绪，请等待重连完成后再试");
        return false;
      }
      return sendControl(action, num, ids);
    } catch (e) {
      adminDiag("apply-throw", { error: String(e && e.message || e) });
      setLastError(String(e && e.message || e));
      return false;
    }
  }
  function withAdminForce(fn) {
    var prev = window.__OPS_ADMIN_FORCE_ACTIVE;
    window.__OPS_ADMIN_FORCE_ACTIVE = true;
    try { return fn(); } finally { window.__OPS_ADMIN_FORCE_ACTIVE = prev; }
  }
  function hookHost() {
    try {
      var m = currentGame();
      var g = m && m.game;
      var server = m && m.lib && m.lib.message && m.lib.message.server;
      if (!server || typeof server.chat !== "function" || server.__opsAdminCheatHooked) return;
      var prefixes = [
        { prefix: "__OPS_ADMIN_FORCE_EXEC__:", exec: true, force: true },
        { prefix: "__OPS_ADMIN_FORCE_CHEAT__:", exec: false, force: true },
        { prefix: "__OPS_ADMIN_FORCE_PICK__:", pick: true, force: true },
        { prefix: "__OPS_ADMIN_EXEC__:", exec: true, force: false },
        { prefix: "__OPS_ADMIN_CHEAT__:", exec: false, force: false },
        { prefix: "__OPS_ADMIN_PICK__:", pick: true, force: false }
      ];
      var orig = server.chat;
      server.chat = function (id, str) {
        /* [ops] 在进入异步回调前保存 Client 连接，回调里的 this 不再是它。 */
        var __client = this;
        var __sender = __client;
        var hit = null;
        if (typeof str === "string") {
          for (var i = 0; i < prefixes.length; i++) {
            if (str.indexOf(prefixes[i].prefix) === 0) { hit = prefixes[i]; break; }
          }
        }
        if (!hit) return orig.apply(this, arguments);
        var payload = null;
        try { payload = JSON.parse(str.slice(hit.prefix.length)); } catch (e) {}
        /* [ops] 管理员消息的权限边界是 relayToken，不是 this.id === id。
           房主/伪权威/服务端权威下 this.id 是连接 id，id 是 playerid，两者不保证相等；
           旧代码在这里直接 return，导致房主自己发的强制消息被静默丢掉。
           仍然要求 id 能在玩家表里找到，避免完全空 id 的消息进入。 */
        if (!payload) return;
        var __senderOk = false;
        var __gm = currentGame();
        var __gg = __gm && __gm.game;
        try {
          function __knownAdminSender(pid) {
            if (pid === null || pid === undefined || String(pid) === "") return false;
            var sid = String(pid);
            if (__gm && __gm.lib && __gm.lib.playerOL && __gm.lib.playerOL[sid]) return true;
            var lists = [__gg && __gg.players, __gg && __gg.dead, __gg && __gg.connectPlayers];
            for (var li = 0; li < lists.length; li++) {
              var arr = lists[li];
              if (!arr) continue;
              for (var lj = 0; lj < arr.length; lj++) {
                if (arr[lj] && String(arr[lj].playerid) === sid) return true;
              }
            }
            return false;
          }
          __senderOk = __knownAdminSender(id) || __knownAdminSender(__client && __client.id);
        } catch (eSender) {}
        adminDiag("host-chat-hit", {
          prefix: hit.prefix,
          id: String(id),
          clientId: __client && __client.id ? String(__client.id) : null,
          senderOk: __senderOk
        });
        if (!__senderOk) {
          try { __gg && __gg.print && __gg.print("[管理通道] 房主收到消息但找不到发送者座位：" + String(id)); } catch (ePrint) {}
          return;
        }
        relaySession(String(payload.token || "")).then(function (x) {
          function reply(text) {
            try {
              if (__sender && typeof __sender.send === "function") {
                __sender.send(function (t) { try { game.print(t); } catch (e) {} }, text);
              }
            } catch (e) {}
          }
          if (!x.ok) {
            adminDiag("host-relay-invalid", { prefix: hit.prefix });
            try { m.game.print("[管理通道] 房主拒绝执行：转发令牌无效或已过期"); } catch (ePrint) {}
            reply("房主未执行控制：转发令牌无效或已过期，请在客机重新打开选项菜单完成验证");
            return;
          }
          adminDiag("host-relay-ok", { prefix: hit.prefix });
          var force = hit.force || !!payload.force;
          if (hit.exec) {
            var __run = function () {
              var __result = undefined;
              var __error = null;
              try {
                var fn = new Function("game", "lib", "_status", "ui", "get", "ai", "cheat", "code", "return eval(code);");
                __result = fn(m.game, m.lib, m._status, m.ui, m.get, m.ai, m.lib.cheat, String(payload.code || ""));
              } catch (e) {
                __error = e;
                try { m.game.print(e); } catch (e2) {}
              }
              /* [ops] 命令由房主执行；把结果定向回传给发起命令的管理员，
                 否则客机管理员只能看到“已发送”，无法判断命令是否真的执行。 */
              var __text;
              if (__error) {
                __text = "管理员命令失败：" + String(__error && __error.message || __error);
              } else {
                var __out;
                try { __out = typeof __result === "string" ? __result : JSON.stringify(__result); }
                catch (e3) { try { __out = String(__result); } catch (e4) { __out = "[无法序列化]"; } }
                __text = "管理员命令：" + __out;
                try { m.game.print(__text); } catch (e5) {}
              }
              try {
                if (__sender && typeof __sender.send === "function") {
                  __sender.send(function (t) { try { game.print(t); } catch (e6) {} }, __text);
                }
              } catch (e7) {}
            };
            /* 命令本身已经在房主上下文执行；force 标记让命令里的强制调用也走优先语义。 */
            if (force) withAdminForce(__run); else __run();
            if (force) { try { m.game.print("管理员强制命令已执行（无视房主设置）"); } catch (e) {} }
          } else if (hit.pick) {
            /* 点将目标只能是消息发送者自己，防止伪造其他玩家 id。 */
            payload.target = String(id);
            if (force) withAdminForce(function () { forcePick(payload); });
            else forcePick(payload);
          } else if (force) {
            var __controlCount = forceControl(payload.action, payload.num, payload.targets);
            if (__controlCount) {
              reply("房主已执行控制：" + String(payload.action || "") + " × " + __controlCount);
            } else {
              reply("房主未找到可控制的存活目标，或目标当前不能执行该操作");
            }
          } else {
            applyCheat(payload);
          }
        });
        return;
      };
      server.__opsAdminCheatHooked = true;
    } catch (e) {}
  }
  function markCreatedHost(source, detail) {
    try {
      window.__OPS_IS_HOST = true;
      window.__OPS_HOST_CREATED_ROOM = true;
      if (detail && detail.roomId) window.__OPS_HOST_ROOM_ID = String(detail.roomId);
      adminDiag("host-mark-" + String(source || "unknown"), detail || {});
    } catch (e) {}
  }
  function hookHostIdentity() {
    try {
      var m = currentGame();
      var g = m && m.game;
      var client = m && m.lib && m.lib.message && m.lib.message.client;
      if (client && typeof client.createroom === "function" && !client.createroom.__opsHostIdentityHooked) {
        var origCreateRoom = client.createroom;
        client.createroom = function (roomId) {
          markCreatedHost("createroom", { roomId: roomId ? String(roomId) : "" });
          return origCreateRoom.apply(this, arguments);
        };
        client.createroom.__opsHostIdentityHooked = true;
      }
      /* 兜底：某些入口可能在 client 消息对象可包装前已经发出 create。
         包装 game.send，直接识别 ["server","create",...]。 */
      if (g && typeof g.send === "function" && !g.__opsHostCreateHooked) {
        g.__opsHostCreateHooked = true;
        var origSend = g.send;
        var wrappedSend = function () {
          try {
            if (arguments[0] === "server" && arguments[1] === "create") {
              markCreatedHost("send-create", { roomId: arguments[2] ? String(arguments[2]) : "" });
            }
          } catch (e) {}
          return origSend.apply(this, arguments);
        };
        wrappedSend.__opsHostCreateHooked = true;
        try { g.send = wrappedSend; } catch (eAssign) {}
      }
    } catch (e) {}
  }
  function sendControl(action, num, ids) {
    try {
      var m = currentGame();
      var g = m && m.game;
      if (!ADMIN || !g || !g.me) {
        setLastError("管理员状态或游戏对象尚未就绪");
        return false;
      }
      if (g.observe) {
        setLastError("当前处于观战状态，控制消息会被原版拦截");
        return false;
      }
      if (!g.ws || g.ws.readyState !== 1) {
        setLastError("与房主的连接尚未就绪");
        return false;
      }
      /* relayToken 过期/缺失时不要假装发送成功，否则菜单会显示成功但房主会拒绝。 */
      if (!getToken()) {
        setLastError("管理员转发令牌缺失，请重新打开选项菜单验证");
        return false;
      }
      var targetIds = (ids || []).map(function (x) {
        return x && typeof x === "object" ? String(x.playerid) : String(x);
      });
      adminDiag("send-control", { action: action, targets: targetIds });
      /* 独立强制前缀：房主 hook 会在普通聊天/菜单逻辑之前截获，普通聊天被限制也不影响。 */
      g.send("chat", g.me.playerid, "__OPS_ADMIN_FORCE_CHEAT__:" + JSON.stringify({
        action: String(action || ""),
        num: parseInt(num, 10) || 1,
        targets: targetIds,
        token: getToken(),
        force: true,
        v: 3
      }));
      setLastError("");
      adminDiag("send-control-called", { action: action });
      return true;
    } catch (e) {
      setLastError(String(e && e.message || e));
      return false;
    }
  }
  function sendCommand(code) {
    try {
      var m = currentGame();
      var g = m && m.game;
      if (!ADMIN || !g || !g.me || isHost()) return false;
      if (!code || !getToken()) return false;
      g.send("chat", g.me.playerid, "__OPS_ADMIN_EXEC__:" + JSON.stringify({
        code: String(code),
        token: getToken(),
        force: true,
        v: 2
      }));
      return true;
    } catch (e) { return false; }
  }
  function pickResult(keys) {
    return {
      bool: true,
      links: keys.slice(),
      buttons: keys.map(function (key) { return { link: key }; })
    };
  }
  function forcePick(payload) {
    try {
      var m = currentGame(), g = m && m.game;
      if (!g) return false;
      var keys = (Array.isArray(payload.characters) ? payload.characters : [])
        .map(String)
        .filter(function (key) { return !!(m.lib.character && m.lib.character[key]); });
      var target = targetById(String(payload.target || ""));
      if (!target || !keys.length) return false;
      var result = pickResult(keys);
      /* 房主当前正等待该玩家的选将结果：直接解除等待，强制使用指定武将。 */
      if (m.lib.node && m.lib.node.torespond && (String(target.playerid) in m.lib.node.torespond)) {
        target.unwait(result);
        try { g.print("管理员强制点将：" + keys.map(function (key) { return m.get.translation(key) || key; }).join(" / ")); } catch (e) {}
        return true;
      }
      /* 选将事件还没走到等待点：短时排队，等该玩家下一次 wait 时自动提交。 */
      g.__opsPendingPick = g.__opsPendingPick || {};
      g.__opsPendingPick[String(target.playerid)] = {
        characters: keys,
        exp: Date.now() + 20000
      };
      try { g.print("管理员点将已排队，等待选将开始"); } catch (e) {}
      return true;
    } catch (e) { return false; }
  }
  function flushPendingPick(target) {
    try {
      var m = currentGame(), g = m && m.game;
      var queue = g && g.__opsPendingPick;
      var key = target && String(target.playerid);
      var item = queue && key ? queue[key] : null;
      if (!item) return false;
      if (item.exp < Date.now()) {
        delete queue[key];
        return false;
      }
      if (!(m.lib.node && m.lib.node.torespond && (key in m.lib.node.torespond))) return false;
      delete queue[key];
      target.unwait(pickResult(item.characters));
      try { g.print("管理员强制点将：" + item.characters.map(function (k) { return m.get.translation(k) || k; }).join(" / ")); } catch (e) {}
      return true;
    } catch (e) { return false; }
  }
  function hookPickWait() {
    try {
      var m = currentGame();
      var P = m && m.lib && m.lib.element && m.lib.element.Player;
      if (!P || !P.prototype || P.prototype.__opsPickWaitHooked) return;
      var orig = P.prototype.wait;
      if (typeof orig !== "function") return;
      P.prototype.wait = function () {
        var ret = orig.apply(this, arguments);
        try {
          var self = this;
          setTimeout(function () { flushPendingPick(self); }, 0);
        } catch (e) {}
        return ret;
      };
      P.prototype.__opsPickWaitHooked = true;
    } catch (e) {}
  }
  function sendPick(keys) {
    try {
      var m = currentGame();
      var g = m && m.game;
      if (!ADMIN || !g || !g.me || isHost()) return false;
      if (!keys || !keys.length || !getToken()) {
        setLastError("管理员验证或点将武将数据未就绪");
        return false;
      }
      if (!g.ws || g.ws.readyState !== 1) {
        setLastError("当前没有可用的房主联机通道；若这是单机局，请直接在选将界面重试点将");
        adminDiag("send-pick-no-ws", { keys: keys.length });
        return false;
      }
      adminDiag("send-pick", { keys: keys.length, target: String(g.me.playerid) });
      g.send("chat", g.me.playerid, "__OPS_ADMIN_FORCE_PICK__:" + JSON.stringify({
        target: String(g.me.playerid),
        characters: keys.map(String),
        token: getToken(),
        force: true,
        v: 3
      }));
      return true;
    } catch (e) { return false; }
  }

  /* 管理员点将：管理员标签页打开全武将选择器；房主执行强制提交。
     管理员不是房主时通过 relayToken 走管理员通道，不依赖房主本地菜单权限。 */
  function pickToast(msg) {
    var t = document.getElementById("ops-pick-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "ops-pick-toast";
      t.style.cssText = "position:fixed;left:50%;bottom:190px;transform:translateX(-50%);z-index:100003;background:rgba(25,18,12,.96);color:#f3e6cf;border:1px solid rgba(216,181,115,.6);border-radius:10px;padding:8px 14px;font:600 14px/1.4 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.5);max-width:82vw;text-align:center;";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.display = "block";
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.style.display = "none"; }, 2200);
  }
  function pickFindKey(m, name) {
    try {
      var lib = m.lib, n = String(name || "").trim();
      if (!n) return "";
      if (lib.character && lib.character[n]) return n;
      for (var k in (lib.character || {})) {
        if (String(lib.translate && lib.translate[k] || "") === n) return k;
        try { if (String(m.get.translation(k)) === n) return k; } catch (e) {}
      }
      /* 兜底：当前选将对话框里的按钮自带 link / 名字 */
      try {
        var bs = (m.ui.dialog && m.ui.dialog.buttons) || [];
        for (var i = 0; i < bs.length; i++) {
          var b = bs[i], lk = b && b.link;
          if (!lk) continue;
          var txt = "";
          try { txt = String(b.node && b.node.name ? b.node.name.textContent : b.textContent || "").trim(); } catch (e) {}
          if (txt === n) return lk;
          try { if (String(m.get.translation(lk)) === n) return lk; } catch (e) {}
        }
      } catch (e) {}
    } catch (e) {}
    return "";
  }
  function pickEvent(m) {
    try { return (m.get && m.get.event && m.get.event()) || (m._status && m._status.event) || null; } catch (e) { return null; }
  }
  function pickSelecting(m) {
    try {
      var ev = pickEvent(m), st = m._status || {};
      if (st.over) return false;
      if (ev && (ev.name === "chooseButton" || ev.name === "chooseCharacter")) return true;
      var arena = document.querySelector("#arena");
      if (arena && arena.classList.contains("choose-character")) return true;
      var bs = document.querySelectorAll(".button.character");
      for (var i = 0; i < bs.length; i++) if (bs[i].offsetWidth > 0) return true;
    } catch (e) {}
    return false;
  }
  function pickEventLooksCharacter(m, ev) {
    try {
      if (!ev) return false;
      if (ev.name === "chooseCharacter") return true;
      if (ev.name !== "chooseButton") return false;
      if (Array.isArray(ev.canChoose)) {
        for (var c = 0; c < ev.canChoose.length; c++) {
          if (ev.canChoose[c] && m.lib && m.lib.character && m.lib.character[ev.canChoose[c]]) return true;
        }
      }
      var buttons = (ev.dialog && ev.dialog.buttons) || [];
      for (var i = 0; i < buttons.length; i++) {
        var link = buttons[i] && buttons[i].link;
        if (link && m.lib && m.lib.character && m.lib.character[link]) return true;
      }
      var args = ev.createDialog;
      if (Array.isArray(args)) {
        for (var j = 0; j < args.length; j++) {
          if (args[j] === "character") return true;
          if (Array.isArray(args[j])) {
            for (var k = 0; k < args[j].length; k++) {
              if (typeof args[j][k] === "string" && m.lib.character && m.lib.character[args[j][k]]) return true;
            }
          }
        }
      }
      return false;
    } catch (e) {
      return false;
    }
  }
  function pickApply(m, text, silent) {
    var ev = pickEvent(m);
    if (!ev || (ev.name !== "chooseButton" && ev.name !== "chooseCharacter")) {
      if (!silent) pickToast("当前不在选将阶段");
      return false;
    }
    if (!pickEventLooksCharacter(m, ev)) {
      if (!silent) pickToast("当前等待的不是武将选择，请在选将界面重试");
      return false;
    }
    var names = String(text || "").split(/[,，]+/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (!names.length) { pickToast("请输入武将名"); return false; }
    var keys = [];
    for (var i = 0; i < names.length; i++) {
      var k = pickFindKey(m, names[i]);
      if (!k) { pickToast("未找到武将：" + names[i]); return false; }
      keys.push(k);
    }
    var need = 1;
    try { if (m.lib.configOL && m.lib.configOL.double_character) need = 2; } catch (e) {}
    try {
      if (ev.selectButton && m.get && m.get.select) {
        var range = m.get.select(ev.selectButton);
        if (range && range[1]) need = Math.max(1, parseInt(range[1], 10) || 1);
      }
    } catch (e) {}
    if (keys.length < need) { pickToast("该模式需要 " + need + " 名武将，请用逗号分隔"); return false; }
    try {
      m.ui.selected = m.ui.selected || { buttons: [], cards: [], targets: [] };
      m.ui.selected.buttons.length = 0;
      for (var j = 0; j < need; j++) m.ui.selected.buttons.push({ link: keys[j] });
      if (!m.ui.click || typeof m.ui.click.ok !== "function") throw new Error("确定按钮不可用");
      m.ui.click.ok();
      pickToast("已点将：" + names.slice(0, need).join(" / "));
      return true;
    } catch (e) {
      pickToast("点将失败：" + String(e && e.message || e));
      return false;
    }
  }
  var pickLayer = null;
  var pickDialog = null;
  var pickPicked = [];
  var pickPending = [];
  var pickEscHandler = null;

  function pickNeed(m) {
    var need = 1;
    try { if (m.lib.configOL && m.lib.configOL.double_character) need = 2; } catch (e) {}
    try {
      var ev = pickEvent(m);
      if (ev && ev.selectButton && m.get && m.get.select) {
        var range = m.get.select(ev.selectButton);
        if (range && range[1]) need = Math.max(1, parseInt(range[1], 10) || 1);
      }
    } catch (e) {}
    return need;
  }
  function pickName(m, key) {
    try { return String(m.get.translation(key) || key); } catch (e) { return String(key); }
  }
  function pickApplyLayout() {
    var dialog = pickDialog;
    if (!dialog) return;
    try {
      dialog.style.setProperty("position", "fixed", "important");
      dialog.style.setProperty("left", "50%", "important");
      dialog.style.setProperty("top", "50%", "important");
      dialog.style.setProperty("transform", "translate(-50%, -50%)", "important");
      dialog.style.setProperty("margin", "0", "important");
      dialog.style.setProperty("width", "92%", "important");
      dialog.style.setProperty("max-width", "1120px", "important");
      dialog.style.setProperty("height", "82%", "important");
      dialog.style.setProperty("max-height", "680px", "important");
      dialog.style.setProperty("box-sizing", "border-box", "important");
      dialog.style.setProperty("z-index", "100004", "important");
      dialog.style.setProperty("overflow", "hidden", "important");
    } catch (e) {}
  }
  function pickClose() {
    if (pickEscHandler) {
      try { document.removeEventListener("keydown", pickEscHandler, true); } catch (e) {}
      pickEscHandler = null;
    }
    if (pickLayer && pickLayer.parentNode) pickLayer.parentNode.removeChild(pickLayer);
    pickLayer = null;
    pickDialog = null;
    pickPicked = [];
    var oldMask = document.getElementById("ops-admin-pick-mask");
    if (oldMask && oldMask.parentNode) oldMask.parentNode.removeChild(oldMask);
  }
  function pickCommit(m, keys) {
    if (!keys || !keys.length) return;
    var names = keys.map(function (k) { return pickName(m, k); }).join(" / ");
    if (pickSelecting(m)) {
      if (isHost()) {
        var __pickG = m && m.game;
        var __pickOk = false;
        var __pickTarget = __pickG && __pickG.me ? String(__pickG.me.playerid) : "";
        var __pickEv = pickEvent(m);
        var __characterEvent = pickEventLooksCharacter(m, __pickEv);
        var __waitingResponse = !!(m.lib && m.lib.node && m.lib.node.torespond &&
          __pickTarget && (__pickTarget in m.lib.node.torespond));
        adminDiag("pick-commit", {
          selecting: true,
          keys: keys.length,
          target: __pickTarget,
          ev: __pickEv && __pickEv.name,
          step: __pickEv && __pickEv.step,
          paused: !!(m._status && m._status.paused),
          characterEvent: __characterEvent,
          torespond: __waitingResponse
        });
        /* 房主本人的选将由 game.pause()/ui.click.ok() 本地恢复，
           不会登记到 lib.node.torespond；必须优先走原版确定流程。 */
        if (__characterEvent) {
          try { __pickOk = pickApply(m, keys.join(",")); } catch (ePickUi) {
            adminDiag("host-ui-pick-throw", { error: String(ePickUi && ePickUi.message || ePickUi) });
          }
        }
        /* 远程玩家或旧链路已经在等待结果时，才直接解除 wait。 */
        if (!__pickOk && __waitingResponse) {
          try {
            __pickOk = forcePick({ target: __pickTarget, characters: keys });
          } catch (ePickForce) {
            adminDiag("host-force-pick-throw", { error: String(ePickForce && ePickForce.message || ePickForce) });
          }
        }
        if (!__pickOk && __characterEvent) {
          /* 选将子事件可能尚未走到可提交状态；交给 pickTick 短暂重试，不写无法消费的 wait 队列。 */
          pickPending = keys.slice();
          adminDiag("pick-retry-pending", { keys: keys.length, ev: __pickEv && __pickEv.name });
        }
        adminDiag("host-pick-result", { ok: __pickOk, pending: pickPending.length, torespond: __waitingResponse });
        if (__pickOk) {
          pickPending = [];
          pickClose();
        } else if (!__characterEvent) {
          pickToast("当前没有打开的武将选择；请等选将界面出现后再点将");
        } else {
          pickToast("点将指令已保留，将在当前选将步骤可提交时自动重试");
        }
      } else if (sendPick(keys)) {
        pickClose();
        pickToast("已通过管理员通道提交点将：" + names);
      } else {
        pickToast(window.__OPS_ADMIN_LAST_ERROR || "管理员强制通道不可用，点将未发送");
      }
      return;
    }
    pickPending = keys.slice();
    pickToast(isHost() ? "已记录点将：" + names + "，选将开始时自动应用" : "已记录点将：" + names + "，选将开始时发送房主");
    pickClose();
  }
  /* 管理员点将：临时解除禁将、隐藏将和全部武将过滤，生成“全武将”对话框。
     对话框只在同步构建时读取这些表，退出后立刻恢复，不会污染普通玩家/房主配置。 */
  function pickAllCharacters(m, fn) {
    var L = m.lib, cfg = L && L.config, savedBanned, savedFilter, flags = [];
    try {
      if (L) {
        savedBanned = cfg ? cfg.banned : undefined;
        savedFilter = L.characterFilter;
        if (cfg) cfg.banned = [];
        L.characterFilter = {};
        if (L.character) {
          for (var id in L.character) {
            if (!Object.prototype.hasOwnProperty.call(L.character, id)) continue;
            var ch = L.character[id];
            if (!ch || typeof ch !== "object") continue;
            flags.push([ch, ch[4]]);
            try { ch[4] = false; } catch (e) {}
          }
        }
      }
      return fn();
    } finally {
      for (var i = 0; i < flags.length; i++) {
        try { flags[i][0][4] = flags[i][1]; } catch (e) {}
      }
      if (L) {
        try { L.characterFilter = savedFilter; } catch (e) {}
        if (cfg) { try { cfg.banned = savedBanned; } catch (e) {} }
      }
    }
  }
  function pickOpen() {
    if (!ADMIN) return;
    if (pickLayer) return;
    var m = window.__OPS_ADMIN_GAME;
    if (!m || !m.ui) { pickToast("游戏尚未就绪"); return; }
    var __charCount = 0;
    try { __charCount = m.lib && m.lib.character ? Object.keys(m.lib.character).length : 0; } catch (e) {}
    if (!__charCount) { pickToast("当前不在选将阶段，点将需等武将选择开始"); return; }
    var dialog, restoreMax = false, oldMax;
    try {
      /* 原版 characterDialog 只有在 showMax_character_number 有值时才建分页；
         这里临时兜底为每页 20 个，避免一次铺开两千多张武将卡导致页面不可用。 */
      oldMax = m.lib.config.showMax_character_number;
      if (!(parseInt(oldMax, 10) > 0)) {
        m.lib.config.showMax_character_number = 20;
        restoreMax = true;
      }
      try {
        /* 直接用原版 characterDialog：搜索、字母、势力、武将包和分页全部保留。 */
        dialog = pickAllCharacters(m, function () { return m.ui.create.characterDialog(); });
      } finally {
        if (restoreMax) m.lib.config.showMax_character_number = oldMax;
      }
    } catch (e) {
      pickToast("原版点将页面打开失败：" + String(e && e.message || e));
      return;
    }
    try {
      /* 关闭原版选项菜单，让点将页面独占屏幕。 */
      if (m.ui.click && typeof m.ui.click.configMenu === "function") m.ui.click.configMenu();
    } catch (e) {}
    var layer = document.createElement("div");
    layer.id = "ops-pick-layer";
    /* 旧设备没有 CSS inset / min()，会导致弹层塌到左上角；这里用全量四边定位兼容。 */
    layer.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;width:100%;height:100%;z-index:100003;background:rgba(0,0,0,.62);display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-align:center;-webkit-align-items:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;justify-content:center;padding:3vh 3vw;box-sizing:border-box;overflow:hidden;";
    dialog.classList.add("pointerdialog");
    var close = document.createElement("button");
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", "关闭点将");
    close.style.cssText = "position:fixed;right:18px;top:16px;z-index:100005;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,235,200,.45);background:rgba(24,17,11,.92);color:#f4e6cf;font:400 28px/1 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif;cursor:pointer;";
    close.onclick = function (e) { e.preventDefault(); e.stopPropagation(); pickClose(); };
    layer.appendChild(dialog);
    layer.appendChild(close);
    document.body.appendChild(layer);
    try { m.ui.refresh(layer); } catch (e) {}
    /* ui.refresh 会重新写游戏内部的 top/left，刷新后再固定一次位置。 */
    pickDialog = dialog;
    pickApplyLayout();
    setTimeout(pickApplyLayout, 60);
    pickLayer = layer;
    pickDialog = dialog;
    pickPicked = [];
    layer.addEventListener("click", function (e) { if (e.target === layer) pickClose(); });
    dialog.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(".button.character") : null;
      if (!btn || !dialog.contains(btn)) return;
      e.preventDefault();
      e.stopPropagation();
      var key = btn.link;
      if (!key) return;
      var need = pickNeed(m);
      if (need <= 1) {
        pickCommit(m, [key]);
        return;
      }
      var at = pickPicked.indexOf(key);
      if (at >= 0) {
        pickPicked.splice(at, 1);
        btn.classList.remove("selected");
        return;
      }
      if (pickPicked.length >= need) {
        var old = pickPicked.shift();
        var oldBtn = dialog.querySelector('.button.character[data-ops-pick-key="' + String(old).replace(/"/g, '\\"') + '"]');
        if (oldBtn) oldBtn.classList.remove("selected");
      }
      pickPicked.push(key);
      btn.classList.add("selected");
      btn.setAttribute("data-ops-pick-key", key);
      if (pickPicked.length >= need) pickCommit(m, pickPicked.slice());
      else pickToast("再选一名武将");
    }, true);
    pickEscHandler = function (e) { if (e.key === "Escape") pickClose(); };
    document.addEventListener("keydown", pickEscHandler, true);
  }
  function pickEnsureOptionButton() {
    /* 点将入口已收进“其它 → 控制”二级菜单，不再在“其它”标签旁注入悬浮按钮。 */
    var legacy = document.getElementById("ops-admin-pick");
    if (legacy && legacy.parentNode) legacy.parentNode.removeChild(legacy);
    var btn = document.getElementById("ops-admin-pick-options");
    if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
  }
  function pickAdoptIntro() {
    if (!pickLayer) return;
    try {
      var list = document.querySelectorAll("#nodeintro.popped");
      for (var i = 0; i < list.length; i++) {
        var n = list[i];
        if (!n || n.parentNode === pickLayer) continue;
        /* 资料浮窗原本挂在 #window 下，会被点将层的遮罩盖住；提到点将层内并压到最上层。 */
        pickLayer.appendChild(n);
        n.style.setProperty("position", "fixed", "important");
        n.style.setProperty("left", "50%", "important");
        n.style.setProperty("top", "50%", "important");
        n.style.setProperty("transform", "translate(-50%, -50%) scale(1)", "important");
        n.style.setProperty("z-index", "100006", "important");
        n.style.setProperty("width", "300px", "important");
        n.style.setProperty("max-width", "calc(100vw - 20px)", "important");
        n.style.setProperty("max-height", "82vh", "important");
      }
    } catch (e) {}
  }
  function pickTick() {
    pickEnsureOptionButton();
    pickApplyLayout();
    pickAdoptIntro();
    if (!ADMIN) { pickClose(); return; }
    var m = window.__OPS_ADMIN_GAME;
    if (m && pickPending.length && pickSelecting(m)) {
      var keys = pickPending.slice();
      if (isHost()) {
        if (pickApply(m, keys.join(","), true)) {
          pickPending = [];
          pickToast("已自动点将：" + keys.map(function (k) { return pickName(m, k); }).join(" / "));
        }
      } else {
        var __tickG = m && m.game;
        if (__tickG && __tickG.ws && __tickG.ws.readyState === 1 && sendPick(keys)) {
          pickPending = [];
          pickToast("已通过管理员通道提交点将：" + keys.map(function (k) { return pickName(m, k); }).join(" / "));
        }
      }
    }
    if (pickLayer && !document.body.contains(pickLayer)) {
      pickLayer = null;
      pickDialog = null;
      pickPicked = [];
    }
  }
  setInterval(pickTick, 600);
  pickTick();


  /* 管理员灰度测试：在管理员标签页注入独立分区“灰度测试”。
     不依赖房主是否开启 DIY 包，也不污染普通玩家的选将池。 */
  function injectGrayCharacter(m) {
    try {
      if (!ADMIN || !m || !m.lib) return;
      var L = m.lib, ID = "diy_huanggai", GROUP = "diy_graytest";
      var info = { sex: "male", group: "wu", hp: 1, skills: ["diy_tianrou"] };
      L.character = L.character || {};
      L.characterPack = L.characterPack || {};
      L.characterPack.diy = L.characterPack.diy || {};
      L.character[ID] = L.character[ID] || info;
      L.characterPack.diy[ID] = L.character[ID];
      L.characterSort = L.characterSort || {};
      L.characterSort.diy = L.characterSort.diy || {};
      for (var g in L.characterSort.diy) {
        if (g === GROUP) continue;
        var arr = L.characterSort.diy[g];
        if (Array.isArray(arr)) {
          var at = arr.indexOf(ID);
          if (at >= 0) arr.splice(at, 1);
        }
      }
      L.characterSort.diy[GROUP] = [ID];
      L.translate = L.translate || {};
      L.translate[GROUP] = "灰度测试";
      L.translate[ID] = L.translate[ID] || "黄盖";
      L.characterTitle = L.characterTitle || {};
      L.characterTitle[ID] = L.characterTitle[ID] || "#g管理员灰度";
      L.characterIntro = L.characterIntro || {};
      L.characterIntro[ID] = L.characterIntro[ID] || "黄盖的DIY变体。只有1点体力，却把“苦肉”做成了无限续杯的甜肉——只要别人打不死他，他就能把别人打死。";
      L.characterFilter = L.characterFilter || {};
      L.characterFilter[ID] = function () { return !!window.__OPS_ADMIN; };
      /* 让管理员本地的点将“武将包”筛选里出现 DIY；房主房间的包配置仍由 configOL 决定。 */
      try {
        var ccp = L.connectCharacterPack;
        if (ccp && typeof ccp.includes === "function" && !ccp.includes("diy")) {
          if (typeof ccp.add === "function") ccp.add("diy");
          else if (typeof ccp.push === "function") ccp.push("diy");
        }
      } catch (e) {}

      try {
        var ch = L.config && L.config.characters;
        if (ch && typeof ch.includes === "function" && !ch.includes("diy")) {
          if (typeof ch.add === "function") ch.add("diy");
          else if (typeof ch.push === "function") ch.push("diy");
        }
      } catch (e) {}
      /* 房主没开 DIY 包时，角色包可能没有完整加载；这里给管理员补一份最小可用定义。 */
      L.skill = L.skill || {};
      if (!L.skill.diy_tianrou) {
        L.skill.diy_tianrou = {
          enable: "phaseUse",
          selectTarget: 1,
          filterTarget: function (card, player, target) {
            return target !== player && target.isIn() && !target.hasSkill("diy_tianrou_dying");
          },
          prompt: "令一名其他角色失去1点体力，然后你摸两张牌",
          content: function(event, trigger, player) {
            var target = event.target;
            player.logSkill("diy_tianrou", target);
            var finish = function() {
              if (target.isIn()) target.addTempSkill("diy_tianrou_dying", "roundStart");
              player.draw(2);
            };
            var loseEvent = target.loseHp(1);
            /* 旧版 WebView 没有 async/await 语法，这里用 then 兼容异步事件。 */
            if (loseEvent && typeof loseEvent.then === "function") loseEvent.then(finish);
            else finish();
          }
        };
      }
      if (!L.skill.diy_tianrou_dying) {
        L.skill.diy_tianrou_dying = {
          mark: true,
          intro: { content: "本轮不能再成为〖甜肉〗的目标。" }
        };
      }
      L.translate.diy_tianrou = L.translate.diy_tianrou || "甜肉";
      L.translate.diy_tianrou_info = L.translate.diy_tianrou_info || "出牌阶段，你可以令一名其他角色失去1点体力，然后你摸两张牌。若该角色因此进入濒死状态，则本轮你不能再对其发动〖甜肉〗。";
      L.translate.diy_tianrou_dying = L.translate.diy_tianrou_dying || "甜肉·濒死";
      L.translate.diy_tianrou_dying_info = L.translate.diy_tianrou_dying_info || "本轮不能再成为〖甜肉〗的目标。";
    } catch (e) {}
  }
  function hookGrayPool(m) {
    try {
      if (!ADMIN || !m || !m.get) return;
      var g = m.get;
      if (g.__opsGrayPoolHooked) return;
      var orig = g.charactersOL;
      if (typeof orig !== "function") return;
      g.charactersOL = function (func) {
        try {
          var ch0 = m.lib.config && m.lib.config.characters;
          if (Array.isArray(ch0) && ch0.indexOf("diy") < 0) ch0.push("diy");
        } catch (e) {}
        var list = orig.apply(this, arguments) || [];
        try {
          if (window.__OPS_ADMIN && m.lib.character && m.lib.character.diy_huanggai) {
            if ((typeof func !== "function" || !func("diy_huanggai")) && list.indexOf("diy_huanggai") < 0) {
              list.push("diy_huanggai");
            }
          }
        } catch (e) {}
        return list;
      };
      try {
        var ch = m.lib.config && m.lib.config.characters;
        if (Array.isArray(ch) && ch.indexOf("diy") < 0) ch.push("diy");
      } catch (e) {}
      g.__opsGrayPoolHooked = true;
    } catch (e) {}
  }

  var installed = false;
  /* 本标签页只验证一次：第一次打开选项时问服务端，之后直接用缓存结果。
     管理员验证通过后才启用管理员模式；非管理员照常打开原版选项菜单。 */
  var optionGateState = "idle"; /* idle | checking | allowed | denied */
  var optionGatePromise = null;
  function activateAdmin(token, user, meta) {
    ADMIN = true;
    TOKEN = token || "";
    window.__OPS_ADMIN = true;
    window.__OPS_ADMIN_FORCE_RULE = true;
    window.__OPS_ADMIN_USER = user || "";
    if (meta) {
      window.__OPS_ADMIN_EXPIRES_AT = Number(meta.expiresAt) || 0;
      window.__OPS_ADMIN_SERVER_TIME = Number(meta.serverTime) || 0;
    }
    /* 不在 window / sessionStorage 暴露管理员会话令牌；TOKEN 仅是转发限权令牌。 */
    try { document.documentElement.classList.add("ops-admin"); } catch (e) {}
    var m = currentGame();
    if (m) { injectGrayCharacter(m); hookGrayPool(m); }
    startHeartbeat();
  }
  function requestOptionGate() {
    if (optionGateState === "allowed") return Promise.resolve(true);
    if (optionGateState === "denied") return Promise.resolve(false);
    if (optionGatePromise) return optionGatePromise;
    optionGateState = "checking";
    /* 不带 Bearer：让服务端用两枚 HttpOnly Cookie（管理员会话 + 设备令牌）
       做一次成对校验，页面 JS 不接触管理员会话令牌。 */
    optionGatePromise = fetch("/__admin/option-gate", {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store"
    }).then(function (r) {
      return r.json().then(function (j) { return { ok: r.ok && !!(j && j.ok), status: r.status, body: j || {} }; });
    }).catch(function () {
      return { ok: false, status: 0, body: {} };
    }).then(function (x) {
      var data = x.body && x.body.data;
      if (!x.ok || !data || data.allow !== true) {
        optionGateState = "denied";
        window.__OPS_OPTION_GATE = "denied";
        window.__OPS_OPTION_GATE_ERROR = (x.body && x.body.error) || "gate-failed";
        return false;
      }
      optionGateState = "allowed";
      window.__OPS_OPTION_GATE = "allow";
      window.__OPS_OPTION_GATE_TICKET = String(data.ticket || "");
      window.__OPS_OPTION_GATE_EXPIRES_AT = Number(data.expiresAt) || 0;
      window.__OPS_OPTION_GATE_SERVER_TIME = Number(data.serverTime) || 0;
      /* 只有这里验证通过才启动管理员模式。 */
      activateAdmin(String(data.relayToken || ""), data.user, data);
      return true;
    }).catch(function () {
      optionGateState = "denied";
      window.__OPS_OPTION_GATE = "denied";
      window.__OPS_OPTION_GATE_ERROR = "gate-failed";
      return false;
    });
    return optionGatePromise;
  }
  function optionsMenuVisible(ui) {
    try {
      var c = ui && ui.menuContainer;
      return !!(c && c.classList && !c.classList.contains("hidden"));
    } catch (e) { return false; }
  }
  function hookAdminMenu() {
    try {
      var ui = window.__OPS_ADMIN_GAME && window.__OPS_ADMIN_GAME.ui;
      if (!ui || !ui.click) return;
      if (typeof ui.click.configMenu === "function" && !ui.click.configMenu.__opsAdminMenuWrapped) {
        var origMenu = ui.click.configMenu;
        ui.click.configMenu = function () {
          var self = this, args = arguments;
          /* 已经打开时直接走原版关闭逻辑，不发请求。 */
          if (optionsMenuVisible(ui)) return origMenu.apply(self, args);
          /* 首次验证进行中，忽略连点，避免菜单被重复打开/关闭。 */
          if (optionGateState === "checking") return;
          requestOptionGate().then(function () {
            if (!optionsMenuVisible(ui)) origMenu.apply(self, args);
          });
        };
        ui.click.configMenu.__opsAdminMenuWrapped = true;
      }
    } catch (e) {}
  }
  function install(m) {
    if (installed) return;
    installed = true;
    window.__OPS_ADMIN_GAME = m;
    if (ADMIN) { injectGrayCharacter(m); hookGrayPool(m); }
    window.__OPS_ADMIN_IS_HOST = isHost;
    window.__OPS_ADMIN_SEND_CONTROL = sendControl;
    window.__OPS_ADMIN_SEND_COMMAND = sendCommand;
    window.__OPS_ADMIN_APPLY_CONTROL = applyControl;
    window.__OPS_ADMIN_FORCE_CONTROL = forceControl;
    window.__OPS_ADMIN_LAST_ERROR = "";
    window.__OPS_ADMIN_GET_LAST_ERROR = function () { return LAST_ERROR; };
    window.__OPS_ADMIN_WITH_FORCE = withAdminForce;
    window.__OPS_ADMIN_SEND_PICK = sendPick;
    window.__OPS_ADMIN_OPEN_PICK = pickOpen;
    window.__OPS_ADMIN_PICK_READY = true;
    applyOnlineDefaults(m);
    killModeHover();
    hookHost();
    hookHostIdentity();
    hookPickWait();
    setInterval(function () {
      try { hookHost(); } catch (e) {}
      try { hookHostIdentity(); } catch (e2) {}
      try { hookAdminMenu(); } catch (e3) {}
      try { hookPickWait(); } catch (e4) {}
    }, 700);
    setInterval(killModeHover, 500);
    hookAdminMenu();
  }
  function ensureInstall() {
    if (installed) return;
    /* 这个脚本在原版 importmap 之前加载；必须等 DOM 解析完成，动态 import 才能解析 vue 等裸模块。 */
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { ensureInstall(); }, { once: true });
      return;
    }
    loadNonameModule(new URL("noname.js", document.baseURI).href).then(install).catch(function (err) {
      try { console.warn("[ops] 管理员模块载入失败", err); } catch (e) {}
    });
  }

  var heartbeatTimer = null;
  var heartbeatBusy = false;
  function stopAdmin() {
    ADMIN = false;
    TOKEN = "";
    setLastError("管理员登录已过期，请重新打开选项菜单验证");
    /* 允许下一次打开选项时重新请求票据，不能停留在 allowed 缓存而继续使用空令牌。 */
    optionGateState = "idle";
    optionGatePromise = null;
    window.__OPS_ADMIN = false;
    window.__OPS_ADMIN_FORCE_RULE = false;
    window.__OPS_ADMIN_USER = "";
    window.__OPS_ADMIN_EXPIRES_AT = 0;
    try { document.documentElement.classList.remove("ops-admin"); } catch (e) {}
    try { if (pickLayer) pickClose(); } catch (e) {}
    try {
      var b = document.getElementById("ops-admin-pick-options");
      if (b && b.parentNode) b.parentNode.removeChild(b);
    } catch (e) {}
    if (heartbeatTimer) {
      clearInterval(heartbeatTimer);
      heartbeatTimer = null;
    }
  }
  function serverHeartbeat() {
    if (!ADMIN || heartbeatBusy) return;
    heartbeatBusy = true;
    fetch("/__admin/heartbeat", {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store"
    }).then(function (r) {
      if (r.status === 401) {
        /* 服务端已判定过期/设备不匹配：立即撤掉管理员 UI，不在客户端自行续期。 */
        stopAdmin();
        return null;
      }
      return r.json().catch(function () { return null; });
    }).then(function (j) {
      if (j && j.ok && j.data) {
        window.__OPS_ADMIN_EXPIRES_AT = Number(j.data.expiresAt) || 0;
        window.__OPS_ADMIN_SERVER_TIME = Number(j.data.serverTime) || 0;
      }
    }).catch(function () {}).then(function () { heartbeatBusy = false; });
  }
  function startHeartbeat() {
    if (heartbeatTimer) clearInterval(heartbeatTimer);
    setTimeout(serverHeartbeat, 2500);
    heartbeatTimer = setInterval(serverHeartbeat, 60000);
  }
  /* 页面启动时不自动启用管理员模式：只预载游戏模块。
     第一次打开“选项”时由 requestOptionGate() 做服务端管理员+设备校验，
     校验通过才 activateAdmin()；非管理员则按原版菜单正常打开。 */
  ensureInstall();

})();
