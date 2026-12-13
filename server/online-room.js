/* 联机等待室增强：隐藏联机地址、移除分享房间、空位补人机、座位三点菜单。 */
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

  var GAME = null;
  var LIB = null;
  var UI = null;
  var GET = null;
  var booted = false;
  var menuEl = null;

  function myId() {
    try {
      var g = GAME && GAME.game;
      if (!g) return "";
      if (g.me && g.me.playerid != null) return String(g.me.playerid);
      if (g.onlineID != null) return String(g.onlineID);
      /* 房主在等待室里没有 game.me / onlineID；只有 onlinezhu 为真时，
         0 号座位才是“我”，否则访客会把自己的座位错认成房主。 */
      if (g.onlineroom && !g.online && (g.onlinezhu === true || g.onlinezhu === "1" || g.onlinezhu === 1) && g.connectPlayers && g.connectPlayers[0]) {
        return String(g.connectPlayers[0].playerid || "");
      }
      return "";
    } catch (e) { return ""; }
  }
  function isHost() {
    try {
      var g = GAME && GAME.game;
      if (!g) return false;
      var zhu = g.onlinezhu;
      if (zhu === true || zhu === "1" || zhu === 1) return true;
      if (zhu == null || zhu === false) return false;
      if (g.me && g.me.playerid != null && String(zhu) === String(g.me.playerid)) return true;
      if (g.onlineID != null && String(zhu) === String(g.onlineID)) return true;
      return false;
    } catch (e) { return false; }
  }
  function isAI(p) {
    try { return !!(p && (p.__opsAI || p.classList.contains("ops-ai"))); } catch (e) { return false; }
  }
  function ensureStyle() {
    if (document.getElementById("ops-room-style")) return;
    var st = document.createElement("style");
    st.id = "ops-room-style";
    st.textContent = [
      ".ops-seat-more{display:flex!important;align-items:center;justify-content:center;position:absolute;right:5px;top:4px;z-index:9999;width:28px;height:28px;border:1px solid rgba(201,164,92,.55);",
      "border-radius:8px;background:rgba(12,10,8,.78);color:#f0d9a8;font:20px/23px sans-serif;text-align:center;",
      "cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.35);user-select:none}",
      ".ops-seat-more:hover{background:rgba(50,40,28,.94)}",
      ".ops-seat-menu{position:fixed;z-index:99999;min-width:112px;padding:5px;border:1px solid rgba(201,164,92,.5);",
      "border-radius:9px;background:rgba(20,16,12,.98);box-shadow:0 12px 30px rgba(0,0,0,.6)}",
      ".ops-seat-menu button{display:block;width:100%;border:0;border-radius:6px;padding:8px 11px;background:transparent;",
      "color:#ecdec6;font:13px/1.3 -apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;text-align:left;cursor:pointer}",
      ".ops-seat-menu button:hover{background:rgba(201,164,92,.18)}",
      ".ops-seat-menu button.danger{color:#e6a18e}",
      ".connect.ops-ai .nameol{color:#d8bd88}",
      ".ops-ai-bar{position:fixed;right:14px;bottom:18px;z-index:40;display:flex;gap:8px;align-items:center;",
      "padding:7px 8px;border:1px solid rgba(201,164,92,.35);border-radius:12px;background:rgba(12,10,8,.72);",
      "box-shadow:0 8px 24px rgba(0,0,0,.35);backdrop-filter:blur(8px)}",
      ".ops-ai-bar button{border:1px solid rgba(201,164,92,.45);border-radius:8px;padding:8px 13px;",
      "background:rgba(40,31,21,.9);color:#ecd6a8;font:13px/1.2 -apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;cursor:pointer}",
      ".ops-ai-bar button:hover{background:rgba(78,59,36,.95)}",
      ".ops-ai-bar button:disabled{opacity:.35;cursor:not-allowed}",
      ".ops-ai-bar .ops-ai-count{color:#bfa880;font:12px/1 sans-serif;margin:0 2px}",
    ].join("");
    document.head.appendChild(st);
  }

  function hideRoomChrome() {
    try {
      if (UI && UI.connectStartBar) UI.connectStartBar.style.display = "none";
      if (UI && UI.connectShareButton) {
        try { UI.connectShareButton.delete(); } catch (e) {}
        delete UI.connectShareButton;
      }
    } catch (e) {}
  }

  /* [ops] 联机页的“开始”菜单只保留“联机”一个模式入口。
     这里只处理标准菜单 UI.menuContainer（页签为 开始/选项/武将/卡牌/扩展/其它），
     房间内的“模式/武将/卡牌”菜单不能动，否则房主无法选身份/国战等玩法。 */
  function hideOfflineModes() {
    try {
      if (!/^\/(?:online2?|legacy2)(?:\/|$)/.test(location.pathname)) return;
      var root = UI && UI.menuContainer;
      if (!root) return;
      var nodes = root.querySelectorAll(".menubutton.large");
      var hasConnect = false;
      for (var i = 0; i < nodes.length; i++) {
        if (nodes[i].mode === "connect") hasConnect = true;
      }
      if (!hasConnect) return;
      for (var j = 0; j < nodes.length; j++) {
        var n = nodes[j];
        if (n.mode) n.style.display = n.mode === "connect" ? "" : "none";
      }
      /* 如果用户上次停在别的模式，隐藏其余按钮后右侧仍会显示别的模式配置。
         这里只在第一次发现时切到“联机”；clickMode 只改菜单，不会直接开局。 */
      var active = root.querySelector(".menubutton.large.active");
      if (active && active.mode && active.mode !== "connect" && !root.__opsPickConnect) {
        var connect = null;
        for (var k = 0; k < nodes.length; k++) {
          if (nodes[k].mode === "connect") { connect = nodes[k]; break; }
        }
        if (connect) {
          root.__opsPickConnect = true;
          try { connect.click(); } catch (e) {}
        }
      }
    } catch (e) {}
  }

  function closeMenu() {
    if (menuEl && menuEl.parentNode) menuEl.parentNode.removeChild(menuEl);
    menuEl = null;
  }
  function openMenu(player, anchor) {
    closeMenu();
    var rect = anchor.getBoundingClientRect();
    var menu = document.createElement("div");
    menu.className = "ops-seat-menu";
    var real = !!(!isAI(player) && player.playerid);
    var self = !!(myId() && String(player.playerid) === myId());
    if (real && !self) {
      var b1 = document.createElement("button");
      b1.textContent = "转移房主";
      b1.onclick = function (ev) { ev.stopPropagation(); closeMenu(); transferHost(player); };
      menu.appendChild(b1);
    }
    if (!self) {
      var b2 = document.createElement("button");
      b2.className = "danger";
      b2.textContent = "踢出";
      b2.onclick = function (ev) { ev.stopPropagation(); closeMenu(); kickPlayer(player); };
      menu.appendChild(b2);
    }
    if (!menu.firstChild) return;
    menu.style.left = Math.max(6, rect.right - 120) + "px";
    menu.style.top = Math.min(window.innerHeight - 100, rect.bottom + 4) + "px";
    document.body.appendChild(menu);
    menuEl = menu;
    setTimeout(function () {
      document.addEventListener("click", function onDoc(ev) {
        if (menu && menu.parentNode && !menu.contains(ev.target)) {
          closeMenu();
          document.removeEventListener("click", onDoc);
        }
      });
    }, 0);
  }

  function transferHost(player) {
    if (!isHost() || !player.playerid) return;
    var id = String(player.playerid);
    setHostLocal(id);
    try {
      GAME.game.broadcast(function (id2) {
        game.onlinezhu = id2;
        if (game.connectPlayers) {
          for (var i = 0; i < game.connectPlayers.length; i++) {
            var p = game.connectPlayers[i];
            if (p.playerid == id2) p.setIdentity("zhu");
            else if (p.node && p.node.identity && p.node.identity.firstChild) p.node.identity.firstChild.innerHTML = "";
          }
        }
        if (ui.connectStartButton) ui.connectStartButton.innerHTML = "开始游戏";
      }, id);
    } catch (e) {}
    refresh();
  }
  function setHostLocal(id) {
    try {
      var g = GAME.game;
      g.onlinezhu = id;
      for (var i = 0; i < g.connectPlayers.length; i++) {
        var p = g.connectPlayers[i];
        if (String(p.playerid) === String(id)) p.setIdentity("zhu");
        else if (p.node && p.node.identity && p.node.identity.firstChild) p.node.identity.firstChild.innerHTML = "";
      }
      if (UI.connectStartButton) UI.connectStartButton.innerHTML = "开始游戏";
    } catch (e) {}
  }

  function kickPlayer(player) {
    if (!isHost() || !player) return;
    if (isAI(player)) {
      try {
        player.uninitOL();
        delete player.playerid;
        delete player.__opsAI;
        player.classList.remove("ops-ai");
        GAME.game.updateWaiting();
      } catch (e) {}
      refresh();
      return;
    }
    if (!player.ws) return;
    if (!confirm("是否踢出" + (player.nickname || "该玩家") + "？")) return;
    try {
      var id = GET.get.id();
      player.ws.send(function (id2) {
        if (game.ws) {
          game.ws.close();
          game.saveConfig("reconnect_info");
          game.saveConfig("banned_info", id2);
        }
      }, id);
      if (LIB.node && LIB.node.banned) LIB.node.banned.push(id);
    } catch (e) {}
  }

  function addAI(player) {
    if (!isHost() || !player || player.playerid) return;
    try {
      var seats = GAME.game.connectPlayers || [];
      var idx = seats.indexOf(player);
      var avatars = ["caocao", "guanyu", "lvbu", "diaochan", "zhaoyun", "zhugeliang", "sunquan", "liubei"];
      var id = "ops_ai_" + idx;
      var aiCount = seats.filter(isAI).length + 1;
      player.playerid = id;
      player.nickname = "电脑" + aiCount;
      player.avatar = avatars[idx % avatars.length];
      player.initOL(player.nickname, player.avatar);
      player.__opsAI = true;
      player.classList.add("ops-ai");
      player.classList.remove("unselectable2");
      GAME.game.updateWaiting();
    } catch (e) {}
    refresh();
  }

  function ensureMore(player) {
    if (!player || !player.classList || !player.classList.contains("connect")) return;
    if (!isHost()) {
      var old = player.querySelector && player.querySelector(".ops-seat-more");
      if (old) old.remove();
      return;
    }
    if (!player.playerid || !player.querySelector) return;
    if (myId() && String(player.playerid) === myId()) {
      var selfMore = player.querySelector(".ops-seat-more");
      if (selfMore) selfMore.remove();
      return;
    }
    if (player.querySelector(".ops-seat-more")) return;
    var more = document.createElement("div");
    more.className = "ops-seat-more";
    /* 原版对 .connect 的直接子 div 有 display:none 的高优先级规则，内联 !important 才能稳定显示。 */
    more.style.setProperty("display", "flex", "important");
    more.style.setProperty("visibility", "visible", "important");
    more.style.setProperty("opacity", "1", "important");
    more.textContent = "⋮";
    more.title = "管理座位";
    more.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      openMenu(player, more);
    });
    player.appendChild(more);
  }

  var aiBar = null;
  function removeAIControls() {
    if (aiBar && aiBar.parentNode) aiBar.parentNode.removeChild(aiBar);
    aiBar = null;
  }
  function hasWaitingRoom() {
    try {
      if (!GAME || !GAME.game || !GAME.game.connectPlayers) return false;
      for (var i = 0; i < GAME.game.connectPlayers.length; i++) {
        if (GAME.game.connectPlayers[i].classList && GAME.game.connectPlayers[i].classList.contains("connect")) return true;
      }
    } catch (e) {}
    return false;
  }
  function updateAIControls() {
    if (!hasWaitingRoom() || !isHost()) { removeAIControls(); return; }
    if (!aiBar) {
      aiBar = document.createElement("div");
      aiBar.className = "ops-ai-bar";
      var add = document.createElement("button");
      add.type = "button";
      add.textContent = "添加AI";
      add.title = "在第一个空位加入电脑玩家";
      add.onclick = function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        addFirstAI();
      };
      var del = document.createElement("button");
      del.type = "button";
      del.textContent = "删除AI";
      del.title = "移除最后一个电脑玩家";
      del.onclick = function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        removeLastAI();
      };
      aiBar.appendChild(add);
      aiBar.appendChild(del);
      document.body.appendChild(aiBar);
    }
    var seats = GAME.game.connectPlayers || [];
    var empty = seats.some(function (p) { return !p.playerid; });
    var ai = seats.filter(isAI).length;
    var buttons = aiBar.querySelectorAll("button");
    if (buttons[0]) buttons[0].disabled = !isHost() || !empty;
    if (buttons[1]) buttons[1].disabled = !isHost() || ai === 0;
  }
  function addFirstAI() {
    try {
      var seats = GAME.game.connectPlayers || [];
      for (var i = 0; i < seats.length; i++) {
        if (!seats[i].playerid) { addAI(seats[i]); break; }
      }
    } catch (e) {}
  }
  function removeLastAI() {
    if (!isHost()) return;
    try {
      var seats = GAME.game.connectPlayers || [];
      for (var i = seats.length - 1; i >= 0; i--) {
        if (isAI(seats[i])) {
          try {
            seats[i].uninitOL();
            delete seats[i].playerid;
            delete seats[i].__opsAI;
            seats[i].classList.remove("ops-ai");
          } catch (e) {}
          GAME.game.updateWaiting();
          break;
        }
      }
    } catch (e) {}
    refresh();
  }
  function refresh() {
    hideRoomChrome();
    try {
      if (!GAME || !GAME.game || !GAME.game.connectPlayers) { removeAIControls(); return; }
      for (var i = 0; i < GAME.game.connectPlayers.length; i++) ensureMore(GAME.game.connectPlayers[i]);
      updateAIControls();
    } catch (e) {}
  }

  /* ---------------- 伪服务器权威：客户端状态回执 ----------------
     房主执行 broadcastAll 时，所有客机都会在本地执行同一段内核函数；
     这里在两端分别计算「公开状态摘要」，经 /ops/receipt 交给大厅比对。
     服务器不加载游戏代码、不跑内核，只做 digest / 状态摘要的一致性校验。 */
  var pseudoInstalled = false;
  function pseudoHash(str) {
    var h1 = 2166136261 >>> 0, h2 = 2246822519 >>> 0;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      h1 ^= c;
      h1 = (h1 + (h1 << 1) + (h1 << 4) + (h1 << 7) + (h1 << 8) + (h1 << 24)) >>> 0;
      h2 ^= (c + i);
      h2 = (h2 + (h2 << 1) + (h2 << 4) + (h2 << 7) + (h2 << 8) + (h2 << 24)) >>> 0;
    }
    var a = ("00000000" + h1.toString(16)).slice(-8);
    var d = ("00000000" + h2.toString(16)).slice(-8);
    return a + d;
  }
  function pseudoStateHash() {
    try {
      var g = GAME && GAME.game;
      if (!g || !g.players || g.players.length < 2) return "";
      var rows = [];
      for (var i = 0; i < g.players.length; i++) {
        var p = g.players[i];
        if (!p) continue;
        var hand = 0;
        try { hand = p.countCards ? p.countCards("h") : (p.handcards ? p.handcards.length : 0); } catch (e) {}
        rows.push([
          String(p.playerid == null ? "" : p.playerid),
          p.hp == null ? "" : p.hp,
          p.maxHp == null ? "" : p.maxHp,
          p.hujia == null ? 0 : p.hujia,
          hand,
          p.equips ? p.equips.length : 0,
          p.judges ? p.judges.length : 0,
          (p.isAlive && p.isAlive()) ? 1 : 0
        ].join(","));
      }
      rows.sort();
      /* 不能把 game.me 放进摘要：房主/客人的 me 天然不同，会制造假分歧。 */
      return pseudoHash(rows.join("|") + "#" + ((g.dead && g.dead.length) || 0));
    } catch (e) { return ""; }
  }
  function pseudoWire(func, args) {
    try {
      var a = [];
      if (typeof func === "function") {
        a.push("exec");
        a.push(GET.stringifiedResult(func));
      } else {
        a.push(func);
      }
      for (var i = 0; i < args.length; i++) a.push(GET.stringifiedResult(args[i]));
      return JSON.stringify(a);
    } catch (e) { return ""; }
  }
  function pseudoReport(wire, stateHash) {
    try {
      var g = GAME && GAME.game;
      if (!g || !g.roomId || !g.wsid || !wire || !stateHash) return;
      var role = isHost() ? "host" : "guest";
      fetch("/ops/receipt", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({
          roomId: String(g.roomId),
          wsid: String(g.wsid),
          role: role,
          digest: pseudoHash(wire),
          stateHash: stateHash
        })
      }).catch(function () {});
    } catch (e) {}
  }
  function pseudoInstall() {
    if (pseudoInstalled) return;
    pseudoInstalled = true;
    try {
      var g = GAME && GAME.game;
      if (!g) return;
      /* 只对 broadcastAll 做房主回执：普通 Client.send 里有一部分是房主稍后才在本地执行的 UI/私聊帧，
         提前取摘要会制造假分歧。客机仍会对收到的 exec 帧回执，服务器只在同一 digest 有房主记录时才比对。 */
      var origBA = g.broadcastAll;
      if (typeof origBA === "function" && !origBA.__opsPseudoWrapped) {
        g.broadcastAll = function (func) {
          var args = Array.prototype.slice.call(arguments, 1);
          var wire = "";
          try { wire = pseudoWire(func, args); } catch (e) {}
          window.__OPS_PSEUDO_IN_BROADCAST = true;
          var r;
          try { r = origBA.apply(this, arguments); } finally { window.__OPS_PSEUDO_IN_BROADCAST = false; }
          if (wire) {
            var h = pseudoStateHash();
            if (h) setTimeout(function () { pseudoReport(wire, h); }, 0);
          }
          return r;
        };
        g.broadcastAll.__opsPseudoWrapped = true;
      }
      var wsHandler = GAME.lib && GAME.lib.element && GAME.lib.element.ws;
      if (wsHandler && typeof wsHandler.onmessage === "function" && !wsHandler.onmessage.__opsPseudoWrapped) {
        var origMsg = wsHandler.onmessage;
        wsHandler.onmessage = function (ev) {
          var raw = ev && ev.data;
          var r = origMsg.apply(this, arguments);
          try {
            if (typeof raw === "string" && raw.charAt(0) === "[") {
              var arr = JSON.parse(raw);
              if (arr && arr[0] === "exec") {
                /* 关键：摘要必须在消息刚执行完的同步点取，不能等 setTimeout 后状态又前进。 */
                var h = pseudoStateHash();
                if (h) setTimeout(function () { pseudoReport(raw, h); }, 0);
              }
            }
          } catch (e) {}
          return r;
        };
        wsHandler.onmessage.__opsPseudoWrapped = true;
        /* 已连接页面：原 onmessage 已被赋值为旧函数，显式换成包装后的版本。 */
        try { if (g.ws) g.ws.onmessage = wsHandler.onmessage; } catch (e) {}
      }
    } catch (e) {}
  }


  function removeUiNode(name) {
    try {
      var el = UI && UI[name];
      if (!el) return;
      if (typeof el.close === "function") el.close();
      else if (typeof el.remove === "function") el.remove();
      try { delete UI[name]; } catch (e) {}
    } catch (e) {}
  }

  /* [ops] 退出房间时必须清掉旧房间的自动重进信息。
     只清游戏状态不够：native roomlist 会读 tmp_user_roomId / tmp_owner_roomId，
     如果服务端已经解散旧房，它们会把客机反复拉回一个不存在的房间。 */
  function clearSavedRoom() {
    try {
      var g = GAME && GAME.game;
      if (g && typeof g.saveConfig === "function") {
        g.saveConfig("tmp_user_roomId");
        g.saveConfig("tmp_owner_roomId");
        g.saveConfig("reconnect_info");
      }
    } catch (e) {}
    try {
      if (LIB && LIB.config) {
        delete LIB.config.tmp_user_roomId;
        delete LIB.config.tmp_owner_roomId;
        delete LIB.config.reconnect_info;
      }
    } catch (e) {}
    try {
      if (LIB && LIB.configprefix) localStorage.removeItem(LIB.configprefix + "directstart");
      else localStorage.removeItem("noname_0.9_directstart");
    } catch (e) {}
  }

  function lobbyBase() {
    try {
      if (window.__OPS_LEGACY_HALL) return "/legacy2/";
      if (/^\/legacy2(?:\/|$)/.test(location.pathname)) return "/legacy2/";
      if (/^\/online2?(?:\/|$)/.test(location.pathname)) return "/online2/";
      var saved = sessionStorage.getItem("__ops_lobby_base");
      if (saved === "/legacy2/" || saved === "/online2/") return saved;
      if (/\/legacy2(?:\/|$)/.test(document.referrer || "")) return "/legacy2/";
      return "/online2/";
    } catch (e) {
      return "/online2/";
    }
  }

  function isInRoom() {
    try {
      var g = GAME && GAME.game;
      return !!(g && (g.onlineroom || g.roomId));
    } catch (e) { return false; }
  }

  /* 服务端已经关房（roomlist/selfclose）或本端主动离开时的硬返回。
     页面级跳转会销毁旧内核的定时器、事件链和牌桌，比在已结束的对局里
     硬拆 DOM 更适合“旧内核返回大厅”的场景。 */
  function hardReturnToLobby(opts) {
    var g = GAME && GAME.game;
    if (!g) return false;
    opts = opts || {};
    clearSavedRoom();
    try { g.__opsLeaveRequested = true; } catch (e) {}
    try {
      g.onlineroom = false;
      g.online = false;
      g.onlinehall = false;
      g.servermode = false;
      g.roomId = null;
      g.onlineID = null;
      g.onlinezhu = null;
      g.wsid = null;
      g.me = null;
    } catch (e) {}
    if (opts.closeWs) {
      try { if (g.ws) g.ws.close(); } catch (e) {}
    }
    var base = lobbyBase();
    setTimeout(function () {
      try { location.replace(base); } catch (e) {
        try { location.href = base; } catch (e2) {}
      }
    }, 30);
    return true;
  }

  function cleanupRoomUi() {
    clearSavedRoom();
    try { removeAIControls(); } catch (e) {}
    removeUiNode("roomInfo");
    removeUiNode("chat");
    removeUiNode("exitroom");
    removeUiNode("exit");
    /* [ops] “重新开始”的 control 属于上一局；回大厅/重开时必须一起收掉，
       否则旧按钮会盖在新等待室上。 */
    removeUiNode("restart");
    removeUiNode("continue_game");
    removeUiNode("connectStartButton");
    removeUiNode("connectStartBar");
    removeUiNode("connectShareButton");
    try {
      if (GAME && GAME.game && GAME.game.connectPlayers) {
        for (var i = 0; i < GAME.game.connectPlayers.length; i++) GAME.game.connectPlayers[i].delete();
      }
    } catch (e) {}
    try { if (GAME && GAME.game) delete GAME.game.connectPlayers; } catch (e) {}
    try { if (UI.auto) UI.auto.hide(); } catch (e) {}
    try { if (UI.pause) UI.pause.hide(); } catch (e) {}
    try { UI.window.classList.remove("connecting"); } catch (e) {}
    try { UI.window.classList.remove("shortcutpaused"); } catch (e) {}
    try { UI.window.classList.remove("more_room"); } catch (e) {}
    try { UI.arena.classList.remove("only_dialog"); } catch (e) {}
    try { UI.arena.classList.remove("playerhidden"); } catch (e) {}
    try { UI.arena.classList.remove("observe"); } catch (e) {}
    /* 回大厅时把对局棋盘整体收起，避免残留牌桌盖住联机大厅。 */
    try { UI.arena.style.display = "none"; } catch (e) {}
    try { UI.control.style.display = "none"; } catch (e) {}
    try { UI.arenalog.style.display = "none"; } catch (e) {}
    try { UI.sidebar.style.display = "none"; } catch (e) {}
    try {
      var g = GAME && GAME.game;
      if (g) {
        g.onlineroom = false;
        g.roomId = null;
        g.onlineID = null;
        g.onlinezhu = null;
        g.wsid = null;
        g.me = null;
        try { g.players.length = 0; } catch (e) {}
        try { g.dead.length = 0; } catch (e) {}
      }
    } catch (e) {}
    try { if (LIB) LIB.configOL = { mode: (LIB.config && LIB.config.mode) || "identity" }; } catch (e) {}
    try {
      var S = (GAME && GAME._status) || window._status;
      if (S) {
        S.over = false;
        S.waitingForPlayer = false;
        S.gameStarted = false;
        S.paused = false;
      }
    } catch (e) {}
  }

  /* [ops] 联机退出统一入口。
     - 对局已结束：原地清 UI，等服务端 roomlist 回大厅；
     - 等待室/对局中：先发 leave，再页面级回大厅，避免旧内核的事件链
       在已经拆掉的牌桌上继续跑。
     无论哪条路径都先清 tmp_user_roomId / tmp_owner_roomId，杜绝旧房重连。 */
  function softLeave() {
    var g = GAME && GAME.game;
    var S = (GAME && GAME._status) || window._status;
    if (!g || !isInRoom()) return false;

    var over = !!(S && S.over && !(S.waitingForPlayer && !S.gameStarted));
    var base = lobbyBase();

    if (over) {
      try {
        var ws = g.ws;
        try { g.__opsRoomListSeen = false; } catch (e) {}
        if (ws && (!ws.readyState || ws.readyState < 2)) {
          try { g.send("server", "leave"); } catch (e) {}
        }
        clearSavedRoom();
        cleanupRoomUi();
        g.online = false;
        g.onlinehall = false;
        g.servermode = false;
        if (LIB) {
          LIB.playerOL = {};
          LIB.cardOL = {};
          LIB.vcardOL = {};
          LIB.node = null;
          LIB.wsOL = {};
        }
        try { g.clearArena(); } catch (e) {}
        try { g.clearConnect(); } catch (e) {}
        try { UI.create.connecting(true); } catch (e) {}
        /* 服务端若因为旧角色/旧连接没有回 roomlist，不能让页面卡在连接层。 */
        setTimeout(function () {
          try {
            if (g && (g.onlinehall || g.onlineroom || g.roomId || g.__opsRoomListSeen)) return;
            hardReturnToLobby();
          } catch (e) {}
        }, 2600);
        return true;
      } catch (e) {
        return hardReturnToLobby();
      }
    }

    /* 等待室或对局中：发送 leave 后离开这个内核页。 */
    try { g.__opsLeaveRequested = true; } catch (e) {}
    try {
      var ws2 = g.ws;
      if (ws2 && (!ws2.readyState || ws2.readyState < 2)) {
        try { g.send("server", "leave"); } catch (e) {}
      }
    } catch (e) {}
    clearSavedRoom();
    try {
      g.onlineroom = false;
      g.online = false;
      g.onlinehall = false;
      g.servermode = false;
      g.roomId = null;
      g.onlineID = null;
      g.onlinezhu = null;
      g.wsid = null;
      g.me = null;
    } catch (e) {}
    setTimeout(function () {
      try { location.replace(base); } catch (e) {
        try { location.href = base; } catch (e2) {}
      }
    }, 40);
    return true;
  }

  /* [ops] 对局结束后房主点“重新开始”：不刷新内核页，原地回到大厅并
     用同一套房间配置自动新建一个房间，随后落在等待室。
     旧实现是保存 tmp_owner_roomId 后 game.reload()，每局都要重载整个页面。
     注意：这里不尝试复用旧 roomId（大厅 create 协议不接收外部 id）；
     客机会收到 roomlist 回大厅，房主会直接出现在新房间等待室。 */
  function softRestart() {
    var g = GAME && GAME.game;
    var S = (GAME && GAME._status) || window._status;
    if (!g || !g.onlineroom || !S || !S.over) return false;
    if (!isHost()) return false;
    var cfg = {};
    try { cfg = Object.assign({}, (LIB && LIB.configOL) || {}); } catch (e) { cfg = {}; }
    var mode = cfg.mode || (LIB && LIB.config.mode) || "identity";
    var nick = "";
    try {
      nick = (typeof window.__OPS_PLAYER_NAME === "string" && window.__OPS_PLAYER_NAME) ||
        (GET && GET.get && typeof GET.get.connectNickname === "function" && GET.get.connectNickname()) ||
        (LIB && LIB.config && (LIB.config.connect_nickname || LIB.config.nickname)) || "房主";
    } catch (e) { nick = "房主"; }
    var avatar = "";
    try {
      avatar = (LIB && LIB.config && (LIB.config.connect_avatar || LIB.config.avatar)) || "caocao";
    } catch (e) { avatar = "caocao"; }
    if (!softLeave()) return false;
    setTimeout(function () {
      try {
        if (!g || !g.ws || (g.ws.readyState && g.ws.readyState > 1)) return;
        /* cleanupRoomUi 把 configOL 重置成只剩 mode；新建房前恢复原配置，
           否则新房间会丢掉刚选的武将包/卡牌包。 */
        if (LIB) LIB.configOL = cfg;
        /* create(key, nickname, avatar, config, mode)：第一个 key 仅占位，
           不能把昵称塞进 key，否则新房间会用头像当昵称、配置当头像。 */
        g.send("server", "create", g.onlineID || g.roomId || "", nick, avatar, cfg, mode);
      } catch (e) {}
    }, 1100);
    return true;
  }

  function hookRoomList() {
    try {
      if (!LIB || !LIB.message || !LIB.message.client || LIB.message.client.__opsRoomListWrapped) return;
      var orig = LIB.message.client.roomlist;
      LIB.message.client.roomlist = function () {
        var S = (GAME && GAME._status) || window._status;
        var g = GAME && GAME.game;
        try { if (g) g.__opsRoomListSeen = true; } catch (e) {}
        /* 对局/等待室收到 roomlist，说明服务端已经把这个房间解散。
           此时不能把 roomlist 交给原生代码去拆正在跑的事件链；直接回大厅页，
           旧内核页会在跳转时整体销毁。 */
        var guest = !isHost();
        if (g && g.onlineroom && S && (
          (guest && (S.over || S.gameStarted || S.waitingForPlayer)) ||
          (!S.over && (S.gameStarted || S.waitingForPlayer))
        )) {
          return hardReturnToLobby();
        }
        /* 只有“从真实房间/对局回到大厅”才需要清残留 UI。
           首次进入联机大厅时 g.onlineroom 为 false，若也无条件 cleanup 会把
           ui.arena 设成 display:none，随后 roomlist 虽已建好却完全看不见。 */
        var leavingRoom = !!(g && g.onlineroom && g.roomId && S && (S.over || S.gameStarted));
        if (leavingRoom) { try { cleanupRoomUi(); } catch (e) {} }
        var __r = orig.apply(this, arguments);
        /* cleanupRoomUi 会隐藏棋盘容器；roomlist 的新内容仍挂在 arena 内，
           这里必须恢复显示，否则就是“房间列表直接消失”。 */
        try { if (UI && UI.arena) UI.arena.style.display = ""; } catch (e) {}
        try { if (UI && UI.roombase) UI.roombase.style.display = ""; } catch (e) {}
        return __r;
      };
      LIB.message.client.__opsRoomListWrapped = true;
    } catch (e) {}
  }

  function bindSoftExit(el) {
    if (!el || el.__opsSoftExitBound) return;
    el.__opsSoftExitBound = true;
    el.addEventListener("click", function (e) {
      /* “返回房间”不是退出房间，保留原生行为，避免把房主送回大厅。 */
      if (el === (UI && UI.exit) && el.stay) return;
      if (!softLeave()) return;
      try { e.preventDefault(); e.stopImmediatePropagation(); } catch (e2) {}
    }, true);
  }

  /* [ops] 原生悬浮球/快捷圆盘的“退出”是 game.exit 的早期引用：
     ui.create.div(..., game.exit) 在 online-room 安装前就绑定了原函数，
     所以后面替换 game.exit 不会影响这个按钮。这里在父容器捕获阶段拦截。 */
  function bindShortcutExit() {
    try {
      var sc = UI && UI.shortcut;
      if (!sc || sc.__opsShortcutExitBound) return;
      sc.__opsShortcutExitBound = true;
      sc.addEventListener("click", function (e) {
        var t = e.target;
        while (t && t !== sc) {
          if (t.classList && t.classList.contains("menubutton") && /退出/.test(String(t.textContent || ""))) {
            if (softLeave()) {
              try { e.preventDefault(); e.stopImmediatePropagation(); } catch (e2) {}
            }
            return;
          }
          t = t.parentNode;
        }
      }, true);
    } catch (e) {}
  }

  function hookSoftExit() {
    try {
      if (!UI || !UI.click) return;
      if (!UI.click.__opsSoftExitWrapped) {
        var orig = UI.click.exit;
        UI.click.exit = function () {
          /* 这里的“返回房间”仍走原逻辑：它需要保存房主原房号并刷新回等待室。 */
          if (UI.exit && UI.exit.stay) return orig.apply(this, arguments);
          if (softLeave()) return;
          return orig.apply(this, arguments);
        };
        UI.click.__opsSoftExitWrapped = true;
      }
      bindSoftExit(UI.exit);
      bindSoftExit(UI.exitroom);
      bindShortcutExit();
    } catch (e) {}
  }

  /* [ops] 原生 game.exit：浏览器里是 window.close()，APK WebView 里也会被壳层
     当成关闭页面。联机房间内覆盖为回大厅；单机/大厅保持原行为。 */
  function hookGameExit() {
    try {
      var g = GAME && GAME.game;
      if (!g || typeof g.exit !== "function" || g.exit.__opsExitWrapped) return;
      var orig = g.exit;
      g.exit = function () {
        if (softLeave()) return;
        return orig.apply(this, arguments);
      };
      g.exit.__opsExitWrapped = true;
    } catch (e) {}
  }

  /* [ops] 服务端发 selfclose（房主掉线/关房）时，原生 selfclose 会保存
     tmp_user_roomId 后 reload；旧房已经不存在了，必须直接回大厅。 */
  function hookSelfClose() {
    try {
      if (!LIB || !LIB.message || !LIB.message.client || !LIB.message.client.selfclose) return;
      if (LIB.message.client.__opsSelfCloseWrapped) return;
      var orig = LIB.message.client.selfclose;
      LIB.message.client.selfclose = function () {
        var g = GAME && GAME.game;
        if (g && (g.onlineroom || g.roomId)) return hardReturnToLobby();
        return orig.apply(this, arguments);
      };
      LIB.message.client.__opsSelfCloseWrapped = true;
    } catch (e) {}
  }

  /* [ops] socket 在主动退出或房间已结束时断开，不再让原生 onclose 把页面
     重新送回旧房间。对局中的普通网络抖动仍保留原生重连。 */
  function hookWsClose() {
    try {
      var wsHandler = LIB && LIB.element && LIB.element.ws;
      var g = GAME && GAME.game;
      if (!wsHandler || typeof wsHandler.onclose !== "function" || wsHandler.onclose.__opsCloseWrapped) return;
      var orig = wsHandler.onclose;
      wsHandler.onclose = function () {
        var S = (GAME && GAME._status) || window._status;
        var gg = GAME && GAME.game;
        if (gg && (gg.onlineroom || gg.roomId) &&
            (gg.__opsLeaveRequested || (S && (S.over || (S.waitingForPlayer && !S.gameStarted))))) {
          return hardReturnToLobby();
        }
        return orig.apply(this, arguments);
      };
      wsHandler.onclose.__opsCloseWrapped = true;
      try { if (g && g.ws) g.ws.onclose = wsHandler.onclose; } catch (e) {}
    } catch (e) {}
  }

  /* [ops] 原生“重新开始”有两个入口：底部 restart 控件（显示“重新开始”）
     和右上角 replay 系统按钮（显示“重来”）。两者都要拦，否则漏掉一个就会
     触发 game.reload()。只在联机房间且本局结束时接管。 */
  function bindSoftRestart(el) {
    if (!el || el.__opsSoftRestartBound) return;
    el.__opsSoftRestartBound = true;
    el.addEventListener("click", function (e) {
      if (!softRestart()) return;
      try { e.preventDefault(); e.stopImmediatePropagation(); } catch (e2) {}
    }, true);
  }
  function hookSoftRestart() {
    try {
      if (!UI) return;
      bindSoftRestart(UI.restart);
      bindSoftRestart(UI.replay);
    } catch (e) {}
  }

  function hookSwitchMode() {
    try {
      if (!GAME || !GAME.game || GAME.game.__opsSwitchWrapped) return;
      var g = GAME.game;
      var orig = g.switchMode;
      if (typeof orig !== "function") return;
      g.switchMode = function () {
        try {
          if (UI.arena) UI.arena.style.display = "";
          if (UI.control) UI.control.style.display = "";
          if (UI.arenalog) UI.arenalog.style.display = "";
          if (UI.sidebar) UI.sidebar.style.display = "";
        } catch (e) {}
        return orig.apply(this, arguments);
      };
      g.__opsSwitchWrapped = true;
    } catch (e) {}
  }

  function install(m) {
    if (booted) return;
    booted = true;
    GAME = m; LIB = m.lib; UI = m.ui; GET = m.get;
    window.__OPS_ROOM_INSTALLED = true;
    window.__OPS_ROOM_DEBUG = function () {
      var g = GAME && GAME.game;
      return {
        onlinezhu: g && g.onlinezhu,
        online: g && g.online,
        onlineroom: g && g.onlineroom,
        onlineID: g && g.onlineID,
        me: g && g.me && g.me.playerid,
        host: isHost(),
        seats: (g && g.connectPlayers || []).map(function (p) {
          return { id: p.playerid, nickname: p.nickname, ai: isAI(p), cls: String(p.className) };
        })
      };
    };
    ensureStyle();
    try {
      if (/^\/legacy2(?:\/|$)/.test(location.pathname)) sessionStorage.setItem("__ops_lobby_base", "/legacy2/");
      else if (/^\/online2?(?:\/|$)/.test(location.pathname)) sessionStorage.setItem("__ops_lobby_base", "/online2/");
    } catch (e) {}
    try {
      var orig = UI.create.connectPlayers;
      if (orig && !orig.__opsRoomWrapped) {
        UI.create.connectPlayers = function () {
          var r = orig.apply(this, arguments);
          setTimeout(refresh, 0);
          setTimeout(refresh, 120);
          return r;
        };
        UI.create.connectPlayers.__opsRoomWrapped = true;
      }
    } catch (e) {}
    setInterval(refresh, 700);
    setInterval(hideOfflineModes, 250);
    setInterval(hookSoftExit, 400);
    setInterval(hookSoftRestart, 400);
    setInterval(hookRoomList, 500);
    setInterval(hookSwitchMode, 1000);
    setInterval(hookGameExit, 400);
    setInterval(hookSelfClose, 700);
    setInterval(hookWsClose, 700);
    hookSoftExit();
    hookSoftRestart();
    hookRoomList();
    hookSwitchMode();
    hideOfflineModes();
    hookGameExit();
    hookSelfClose();
    hookWsClose();
    refresh();
    pseudoInstall();
  }

  function boot() {
    loadNonameModule(new URL("noname.js", document.baseURI).href).then(install).catch(function (err) {
      try { console.warn("[ops] 等待室模块载入失败", err); } catch (e) {}
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else setTimeout(boot, 0);
})();
