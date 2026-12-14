/**
 * client-sdk.js —— 客户端联机接管层
 *
 * 部署：/mnt/sdcard/WMX-1.11.6/client-sdk.js，以 <script type="module" src="/client-sdk.js"> 注入。
 * 作用：把内核的 WebSocket 出口换成任意传输（长轮询 / WS / 测试中继），
 *      其余全部复用原生 lib.message.client.* 的 UI 重建逻辑。
 */
import * as m from "noname";

const { game, lib, _status } = m;
window.__M = m;
try { window.__G = m; } catch (e) {}
const __opsHostPage = /(?:[?&])hostclient=1(?:&|$)/.test(location.search);
window.__OPS_HOST_CLIENT = __opsHostPage;

/* [ops] 浏览器会持久化 lib.config.characters。联机测试把 25 个包写进去后，再开单机
   就会出现“配置里 23 个包、实际只 import 了 0 个”的空池，chooseCharacter 直接报
   randomRemove。单机页在入口处收回标准包，联机页才由下面的全包补丁接管。 */
const __opsFullPackPageEarly = /(?:[?&])(?:join|hostclient|core)=/.test(location.search);
if (!__opsFullPackPageEarly) {
  try {
    lib.config.characters = ["standard"];
    lib.config.cards = ["standard"];
    if (lib.config.all) {
      lib.config.all.characters = ["standard"];
      lib.config.all.sgscharacters = ["standard"];
      lib.config.all.cards = ["standard"];
      lib.config.all.sgscards = ["standard"];
    }
  } catch (e) {}
}

/* [ops] 轻客户端启动时只 import 了 standard；房间设置能列出所有包，但原生菜单/选将
   没有 shenhua 等模块的数据。这里按需补齐所有包并重新注册，菜单和选将才会真正可用。 */
const OPS_CHAR_PACKS = ["standard","shenhua","extra","yijiang","refresh","sp","sp2","newjiang","onlyOL","yingbian","clan","huicui","xianding","mobile","shiji","sb","bingshi","tw","collab","old","offline","jsrg","sxrm","sixiang","diy","key"];
const OPS_CARD_PACKS = ["standard","extra","guozhan","yingbian","yongjian","sp","zhulu","huodong","xianxia"];
let __opsPacksLoading = null;
async function opsLoadAllPacks() {
  if (__opsPacksLoading) return __opsPacksLoading;
  /* [ops] 1.2s 时内核可能还没 boot 完（房主页尤其慢），直接读 lib.config 会抛
     “Cannot set properties of undefined (setting 'characters')”，而且 Promise 会永久缓存失败。
     这里等到基础容器就绪再补包，失败后也清空缓存重试。 */
  if (!lib || !lib.config || !lib.characterPack || !lib.cardPack || !lib.imported) {
    __opsPacksLoading = new Promise((resolve) => setTimeout(resolve, 350)).then(() => {
      __opsPacksLoading = null;
      return opsLoadAllPacks();
    });
    return __opsPacksLoading;
  }
  __opsPacksLoading = (async () => {
    try {
      const loading = await import("/noname/init/loading.js");
      lib.config.characters = OPS_CHAR_PACKS.slice();
      lib.config.cards = OPS_CARD_PACKS.slice();
      /* 并行加载，避免房主一进等待室就开菜单时还停在 standard */
      const charBatch = [];
      for (const name of OPS_CHAR_PACKS) {
        if (lib.imported.character && lib.imported.character[name]) continue;
        charBatch.push(import("/character/" + name + ".js").catch(() => {}));
      }
      await Promise.all(charBatch);
      if (_status.importing && _status.importing.character) await Promise.allSettled(_status.importing.character.slice());
      for (const name of OPS_CHAR_PACKS) {
        const pack = lib.imported.character && lib.imported.character[name];
        if (pack && !lib.characterPack[name]) { try { loading.loadCharacter(pack); } catch (e) {} }
      }
      /* [ops] loadCharacter 只登记 lib.characterPack，不会合并进 lib.character；
         联机端选将池实际读 lib.character，所以必须显式合并，否则只有 standard 的 33 个。 */
      try {
        Object.keys(lib.characterPack || {}).forEach((n) => {
          if (n.indexOf("mode_") === 0) return;
          Object.assign(lib.character, lib.characterPack[n] || {});
        });
      } catch (e) {}
      const cardMods = {};
      for (const name of OPS_CARD_PACKS) {
        if (lib.imported.card && lib.imported.card[name]) continue;
        cardMods[name] = import("/card/" + name + ".js").catch(() => null);
      }
      await Promise.all(Object.values(cardMods));
      if (_status.importing && _status.importing.card) await Promise.allSettled(_status.importing.card.slice());
      for (const name of OPS_CARD_PACKS) {
        let mod = cardMods[name] ? await cardMods[name] : null;
        const pack = (mod && mod.default) || (lib.imported.card && lib.imported.card[name]);
        if (pack && !lib.cardPack[name]) { try { loading.loadCard(pack); } catch (e) { SDK._trace("loadCard:" + name + ":" + String(e && e.message || e).slice(0, 60)); } }
      }
      /* [ops] 原生菜单是在启动时按 lib.config.all 建标签的；动态补包后必须同步 all，
         否则菜单仍然只显示 standard。 */
      try {
        const all = lib.config.all || (lib.config.all = {});
        const charKeys = Object.keys(lib.characterPack || {}).filter((k) => !k.startsWith("mode_"));
        const cardKeys = Object.keys(lib.cardPack || {}).filter((k) => !k.startsWith("mode_"));
        all.characters = charKeys;
        all.sgscharacters = charKeys.slice();
        all.cards = cardKeys;
        all.sgscards = cardKeys.slice();
        if (!Array.isArray(all.stockextension)) all.stockextension = Object.keys(lib.extensionPack || {});
        if (ui && ui.updateCharacterPackMenu) ui.updateCharacterPackMenu.forEach((f) => f());
      } catch (e) {}
      SDK._trace("packs:" + Object.keys(lib.characterPack || {}).join(","));
    } catch (e) {
      SDK._trace("packsErr:" + String(e && e.message || e).slice(0, 120));
      __opsPacksLoading = null;
      setTimeout(opsLoadAllPacks, 1200);
    }
  })();
  return __opsPacksLoading;
}
/* [ops] 单机 /play 不跑全包补丁：单人身份局只支持标准分组，强行塞入全部包会让
   StepCompiler 的 chooseCharacter 读到未分组角色并报 randomRemove。联机/内核页才补全包。 */
try {
  const __opsFullPackPage = /(?:[?&])(?:join|hostclient|core)=/.test(location.search);
  if (__opsFullPackPage) setTimeout(opsLoadAllPacks, 1200);
} catch (e) {}

const SDK = (window.__SDK = {
  ready: false,
  /** @type {(data:string)=>void} */
  uplink: () => {},
  log: [],
  _trace(e) {
    this.log.push(e);
    if (this.log.length > 200) this.log.shift();
  },

  /** 清掉页面自动开局/残留旧局 */
  reset() {
    try {
      const em = _status.eventManager;
      if (em) {
        em.eventStack.length = 0;
        em.tempEvent = undefined;
        em.rootEvent = undefined;
      }
    } catch (e) {}
    try {
      game.players.length = 0;
      game.dead.length = 0;
    } catch (e) {}
    try {
      if (game.clearArena) game.clearArena();
    } catch (e) {}
    try {
      localStorage.removeItem(lib.configprefix + "directstart");
      lib.config.show_splash = "off";
      try { lib.configOL.choose_timeout = "120"; } catch (e2) {}
      lib.config.new_tutorial = true;
      clearTimeout(window.resetGameTimeout);
      delete window.resetGameTimeout;
    } catch (e) {}
    /* [ops] 轻客户端同样要保留 lib.node/lib.playerOL：init 与 waitForPlayer 都会直接读取 */
    try {
      lib.node = lib.node || {};
      for (const k of ["clients", "banned", "observing"]) if (!Array.isArray(lib.node[k])) lib.node[k] = [];
      for (const k of ["torespond", "torespondtimeout", "waitForResult"]) if (!lib.node[k] || typeof lib.node[k] !== "object") lib.node[k] = {};
      lib.playerOL = {};
    } catch (e) {}
    try {
      game.players.length = 0;
      game.dead.length = 0;
      _status.over = false;
      _status.gameStarted = false;
      _status.auto = false;
      window.__OPS_USER_AUTO = false;
      game.notMe = false;
    } catch (e) {}
    // 清掉页面自动开局留下的弹窗/控件，否则会盖住联机 UI
    try {
      if (ui.dialog) ui.dialog.close();
    } catch (e) {}
    try {
      while (ui.controls && ui.controls.length) ui.controls[0].close();
    } catch (e) {}
    try {
      ui.arena.classList.remove("only_dialog");
      ui.arena.classList.remove("choose-character");
      ui.arena.classList.remove("playerhidden");
      ui.auto.show();
      ui.pause.show();
    } catch (e) {}
    this._trace("reset");
  },

  /** 建立传输层：所有 game.send / client.send 都从这里出去 */
  attach() {
    window.__OPS_DEBUG_CHOOSE = true;
    const self = this;
    game.ws = {
      readyState: 1,
      send(payload) {
        try { if (String(payload).indexOf('"result"') >= 0) self._trace("send-result:" + String(payload).slice(0, 180)); } catch (e) {}
        self.uplink(String(payload));
      },
      close() {
        self._trace("ws.close");
      },
      on() {},
    };
    game.online = true;
    _status.connectMode = true;
    this._trace("attach");
  },

  /** 收到服务端帧后喂给内核原生分发器 */
  feed(raw, force) {
    try {
      /* [ops] 断线重连会从 since=0 重放整段帧，重复的 init 会把等待室/按钮再建一遍；
         但“对局结束原地重开”会故意重发同 id 的 init，用 __opsRoomEpoch 区分。 */
      let head = null;
      try { head = JSON.parse(raw); } catch (e) {}
      const nextEpoch = head && head[2] && head[2].__opsRoomEpoch;
      const epochChanged = !!(nextEpoch && String(nextEpoch) !== String(game.__opsRoomEpoch));
      if (!force && !epochChanged && Array.isArray(head) && head[0] === "init" && this._entered && game.onlineID === head[1]) {
        return { ok: true, dup: true };
      }
      /* [ops] 同一个 init 若只是重放，不能再 reset；epoch 变了才是新房间。 */
      if (epochChanged && this._entered) {
        this._entered = false;
      }
      // 服务端第一条 init 帧到达时自动完成接管（此前只有测试脚本手动调 enter）
      if (!this._entered) {
        let msg = null;
        try {
          msg = JSON.parse(raw);
        } catch (e) {}
        // 服务端首帧可能是 init（新玩家）或 reinit（重连/已分配位）；两种都要触发接管
        if (Array.isArray(msg) && (msg[0] === "init" || msg[0] === "reinit")) {
          this._entered = true;
          let pid = "", cfg = null, rid = "";
          if (msg[0] === "init") {
            pid = msg[1]; cfg = msg[2]; rid = msg[5] || "";
          } else {
            pid = msg[5] || game.onlineID || window.__OPS_ME?.playerId || "";
            cfg = msg[1];
            rid = game.roomId || window.__OPS_JOIN_ROOM || "";
          }
          this._trace("auto-enter:" + msg[0] + ":" + pid);
          return this.enter(pid, cfg, rid, raw);
        }
      }
      this._trace("dispatch:" + raw.slice(0, 60));
      lib.element.ws.onmessage.call(game.ws, { data: raw });
      this._trace("dispatched");
      return { ok: true };
    } catch (e) {
      this._trace("feedErr:" + String(e).slice(0, 120) + "\n" + String(e && e.stack || "").slice(0, 500));
      return { ok: false, err: String(e).slice(0, 200) };
    }
  },

  /** 进入房间：id/config/roomId 来自服务端 init 帧 */
  enter(id, config, roomId, firstRaw) {
    /* [ops] 客户端没有真实 ws；denied 分支会调用 game.ws.close()，补一个空壳避免二次异常 */
    try {
      if (!game.ws) game.ws = { close() {}, send() {}, onmessage: null, closed: false, readyState: 1 };
    } catch (e) {}
    // 内核还没初始化完（lib.config / lib.init.start 未就绪）时不能喂 init 帧，
    // 否则会连抛 reconnect_info undefined、playerOL 未建、setIdentity 不存在等错。
    // [ops] boot 完成后 lib.init.start 会被删除；客户端进房只要求 config/UI 就绪，
    // 不能再等 lib.init.start，否则 init 帧永远进不了原生分发器。
    if (!(lib && lib.config && lib.init && m.ui && m.ui.window && m.ui.create)) {
      this._trace("wait-init");
      if (!this._waiting) {
        this._waiting = true;
        setTimeout(() => {
          this._waiting = false;
          this.enter(id, config, roomId, firstRaw);
        }, 300);
      }
      return { ok: false, wait: true };
    }
    this._waiting = false;
    this.reset();
    // init 流程里会读 _status.event.parent，必须保证它是个有效 GameEvent
    try {
      _status.event = lib.element.GameEvent.initialGameEvent();
    } catch (e) {
      this._trace("eventSeedErr:" + String(e).slice(0, 80));
    }
    this.attach();
    game.onlineID = id;
    game.roomId = roomId;
    try { game.__opsRoomEpoch = (config && config.__opsRoomEpoch) || game.__opsRoomEpoch; } catch (e) {}
    this._trace("enter:" + id);
    // 直接喂服务端原始首帧（init 含 id/config/ip/roomId；reinit 含 config/arenaState/gameState），
    // 不能伪造 init 帧，否则缺 arenaState/gameState，客户端永远建不出 player。
    if (firstRaw) return this.feed(firstRaw, true);
    return this.feed(JSON.stringify(["init", id, config, null, false, roomId]));
  },

  snapshot() {
    return {
      online: !!game.online,
      onlineID: game.onlineID,
      roomId: game.roomId,
      connectMode: !!_status.connectMode,
      players: (game.players || []).map((p) => ({ id: p.playerid, char: p.character, seat: p.seat })),
      playerOL: Object.keys(lib.playerOL || {}),
      me: game.me ? game.me.playerid : null,
      event: _status.event ? _status.event.name : null,
      over: !!_status.over,
      hasRoomInfo: !!game.roomInfo,
      paused: !!_status.paused,
    };
  },
});

SDK.uplink = (data) => {
  try {
    if (window.__SDK_SEND) window.__SDK_SEND(data);
    else if (window.parent !== window) window.parent.postMessage({ t: "client", data }, "*");
  } catch (e) {}
};

// 持续守护：任何时刻都不允许 only_dialog/playerhidden 隐藏玩家与手牌
setInterval(() => {
  try {
    const arena = m.ui && m.ui.arena;
    if (!arena) return;
    if (arena.classList.contains("only_dialog")) arena.classList.remove("only_dialog");
    if (arena.classList.contains("playerhidden")) arena.classList.remove("playerhidden");
    // 强制显示玩家区（服务端权威模式下 ui.players 未登记，ui.update 不生效）
    const ps = arena.querySelectorAll(".player");
    for (const p of ps) {
      if (getComputedStyle(p).opacity === "0") p.style.opacity = "1";
      if (getComputedStyle(p).visibility === "hidden") p.style.visibility = "visible";
    }
    const me = document.getElementById("me");
    if (me && getComputedStyle(me).opacity === "0") me.style.opacity = "1";
    const hand = document.getElementById("hand");
    if (hand) {
      if (getComputedStyle(hand).opacity === "0") hand.style.opacity = "1";
      if (getComputedStyle(hand).display === "none") hand.style.display = "block";
    }
  } catch (e) {}
}, 400);


/* [ops] 对局结束“返回房间”不再 location.reload。
   房主端只给服务端内核发一条私有 chat，内核原地重建等待室并把所有人重新挂回；
   客机只等内核下发新的 init 帧，避免所有人各刷一次整页、也避免刷新期间留下僵尸房。
   这里只改 restart 控件，不拦“退出房间”，退出/换房仍然走原生逻辑。 */
(function () {
  function isRoomOver() {
    try { return !!(game && game.onlineroom && _status && _status.over); } catch (e) { return false; }
  }
  function toast(text) {
    try {
      var el = document.getElementById("ops-soft-return-tip");
      if (!el) {
        el = document.createElement("div");
        el.id = "ops-soft-return-tip";
        el.style.cssText = "position:fixed;left:50%;bottom:180px;transform:translateX(-50%);z-index:100003;background:rgba(20,14,9,.94);color:#f0dfc2;border:1px solid rgba(216,181,115,.5);border-radius:10px;padding:8px 14px;font:600 14px/1.4 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif;box-shadow:0 6px 22px rgba(0,0,0,.45);";
        document.body.appendChild(el);
      }
      el.textContent = text;
      el.style.display = "block";
      clearTimeout(el._t);
      el._t = setTimeout(function () { el.style.display = "none"; }, 2500);
    } catch (e) {}
  }
  function softReturn() {
    if (!isRoomOver()) return;
    if (__opsHostPage || (game.onlineID && game.onlinezhu && String(game.onlineID) === String(game.onlinezhu))) {
      try {
        game.send("chat", game.onlineID, "__OPS_RETURN_ROOM__", "");
        toast("正在原地重建房间…");
      } catch (e) { toast("返回房间失败，请稍后重试"); }
      return;
    }
    toast("等待房主返回房间…");
  }
  function hook() {
    try {
      if (!ui || !ui.restart) return;
      if (ui.restart.__opsSoftReturn) return;
      /* 原生 restart 控件可能通过 addEventListener 绑定；用捕获阶段拦截，
         在任何原生 handler 之前吃掉点击，避免又走到 game.reload。 */
      ui.restart.__opsSoftReturn = true;
      ui.restart.addEventListener("click", function (e) {
        if (!isRoomOver()) return;
        try { e.preventDefault(); e.stopImmediatePropagation(); } catch (e2) {}
        softReturn();
      }, true);
      ui.restart.onclick = function (e) {
        try { if (e && e.preventDefault) e.preventDefault(); } catch (e2) {}
        softReturn();
        return false;
      };
    } catch (e) {}
  }
  setInterval(hook, 350);
})();


/* [ops] 管理员在联机页改动原生菜单配置时，把键值同步给服务端内核。
   内核写入 GAME_ROOT/ops-global-config.json，所有房间/重启后继续生效。
   单机页 game.online=false，不触发；普通玩家没有 __OPS_ADMIN，也不会触发。 */
(function () {
  if (window.__OPS_CORE_PAGE) return;
  /* [ops] 只有“用户刚刚在设置界面里点了/输入了”才算管理员改默认。
     无名杀启动时有一批自动迁移会调用 saveConfig（例如补全 characters），
     如果照单全收，每进一次房都会把全局默认改回自动迁移的值。 */
  var __lastUserEdit = 0;
  var markEdit = function () { __lastUserEdit = Date.now(); };
  try {
    document.addEventListener("pointerdown", function (e) {
      var t = e.target;
      if (t && t.closest && t.closest(".menu-container,#ops-room-setup,.menu")) markEdit();
    }, true);
    document.addEventListener("input", function (e) {
      var t = e.target;
      if (t && t.closest && t.closest(".menu-container,#ops-room-setup,.menu")) markEdit();
    }, true);
  } catch (e) {}
  var install = function () {
    var M = window.__M;
    var g = M && M.game;
    if (!g || typeof g.saveConfig !== "function" || g.__opsAdminConfigHooked) return false;
    g.__opsAdminConfigHooked = true;
    var orig = g.saveConfig;
    g.saveConfig = function (key, value, local, callback) {
      var ret = orig.apply(this, arguments);
      try {
        if (window.__OPS_ADMIN && g.online && !window.__OPS_CORE_PAGE && Date.now() - __lastUserEdit < 4000) {
          g.send("opsAdminConfig", String(key), value, typeof local === "string" ? local : (local ? "__mode__" : ""));
        }
      } catch (e) {}
      return ret;
    };
    return true;
  };
  var timer = setInterval(function () { if (install()) clearInterval(timer); }, 800);
  install();
})();

/* [ops] 管理员点将：选将阶段在右下角出现「点将」按钮。
   走 chat 协议到服务端内核，由内核鉴权后直接注入 chooseButton 结果，
   因此不受房间 free_choose / 候选数量限制，也不会把 2500+ 武将一次性塞进手机 DOM。 */
(function () {
  if (window.__OPS_CORE_PAGE) return;
  function token() {
    try { return window.__OPS_ADMIN_TOKEN || localStorage.getItem("noname_ops_token") || ""; } catch (e) { return ""; }
  }
  function toast(msg) {
    var t = document.getElementById("ops-pick-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "ops-pick-toast";
      t.style.cssText = "position:fixed;left:50%;bottom:210px;transform:translateX(-50%);z-index:100002;background:rgba(25,18,12,.96);color:#f3e6cf;border:1px solid rgba(216,181,115,.6);border-radius:10px;padding:8px 14px;font:600 14px/1.4 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.5);max-width:82vw;text-align:center;";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.display = "block";
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.style.display = "none"; }, 2200);
  }
  function findKey(name) {
    try {
      if (lib.character[name]) return name;
      for (var k in lib.character) {
        if (String(lib.translate[k] || "") === name) return k;
        try { if (String(m.get.translation(k)) === name) return k; } catch (e) {}
      }
      /* 兜底：当前选将对话框里的按钮自带 link / 名字，翻译表异常时也能命中 */
      try {
        var bs = (m.ui.dialog && m.ui.dialog.buttons) || [];
        for (var i = 0; i < bs.length; i++) {
          var b = bs[i], lk = b && b.link;
          if (!lk) continue;
          var txt = "";
          try { txt = String(b.node && b.node.name ? b.node.name.textContent : b.textContent || "").trim(); } catch (e) {}
          if (txt === name) return lk;
          try { if (String(m.get.translation(lk)) === name) return lk; } catch (e) {}
        }
      } catch (e) {}
      try { console.log("[ops-pick] miss", name, Object.keys(lib.character).length, !!lib.translate, lib.translate && lib.translate["shen_caocao"]); } catch (e) {}
    } catch (e) {}
    return "";
  }
  function applyLocal(name) {
    try {
      var ev = m.get && m.get.event();
      if (!ev || ev.name !== "chooseButton") return false;
      var names = String(name || "").split(/[,，\s]+/).map(function (x) { return x.trim(); }).filter(Boolean);
      var need = (lib.configOL && lib.configOL.double_character) ? 2 : 1;
      var keys = [];
      for (var i = 0; i < names.length && keys.length < need; i++) {
        var k = findKey(names[i]);
        if (!k) { toast("未找到武将：" + names[i]); return true; }
        keys.push(k);
      }
      if (!keys.length) { toast("请输入武将名"); return true; }
      /* 直接把目标武将塞进当前 chooseButton 的已选集合，再走原生确定逻辑。
         这样结果从客户端正常上行，不会绕过 chooseButton 的 callback。 */
      m.ui.selected.buttons.length = 0;
      for (var j = 0; j < keys.length; j++) m.ui.selected.buttons.push({ link: keys[j] });
      m.ui.click.ok();
      toast("已点将：" + names.slice(0, keys.length).join(" / "));
      return true;
    } catch (e) {
      toast("点将失败：" + String(e && e.message || e));
      return true;
    }
  }
  function sendPick(name) {
    if (applyLocal(name)) return true;
    /* [ops] 浮钮比 chooseButton 事件早出现几十毫秒时，不能直接走已知会报 links 错的服务端注入；
       这里短轮询等待原生 chooseButton 就绪，再走客户端本地点将。 */
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (applyLocal(name)) {
        clearInterval(timer);
        return;
      }
      if (tries >= 10) {
        clearInterval(timer);
        toast("选将尚未就绪，请稍后重新点将");
      }
    }, 350);
    toast("正在等待选将…");
    return true;
  }
  function targetOptions() {
    var out = [], seen = {};
    function add(p) {
      try {
        if (!p || !p.playerid || seen[p.playerid]) return;
        seen[p.playerid] = 1;
        var label = "";
        try { label = String(p.nickname || "").trim(); } catch (e) {}
        if (!label) { try { label = p.name ? String(m.get.translation(p.name) || p.name) : ""; } catch (e) {} }
        if (!label) label = String(p.playerid);
        try { if (/^\d+$/.test(label)) label = "AI " + label; } catch (e) {}
        if (game.me && p.playerid === game.me.playerid) label += "（我）";
        out.push({ id: String(p.playerid), label: label });
      } catch (e) {}
    }
    add(game.me);
    try { (game.players || []).forEach(add); } catch (e) {}
    try { (game.connectPlayers || []).forEach(add); } catch (e) {}
    return out;
  }
  function sendAdminPick(name, target) {
    try {
      var me = game.me && game.me.playerid;
      if (!me) { toast("点将失败：尚未进入房间"); return false; }
      var payload = { name: String(name || ""), target: String(target || ""), token: token() };
      game.send("chat", me, "__OPS_ADMIN_PICK__", JSON.stringify(payload));
      toast("已发送点将：" + name);
      return true;
    } catch (e) {
      toast("点将发送失败：" + String(e && e.message || e));
      return false;
    }
  }

  function openPanel() {
    if (document.getElementById("ops-pick-mask")) return;
    var mask = document.createElement("div");
    mask.id = "ops-pick-mask";
    mask.style.cssText = "position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:18px;";
    var card = document.createElement("div");
    card.style.cssText = "width:min(340px,86vw);background:linear-gradient(160deg,#241b13,#15100c);border:1px solid rgba(216,181,115,.55);border-radius:14px;box-shadow:0 18px 60px rgba(0,0,0,.7);padding:16px;color:#f0e2cd;font:500 15px/1.5 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif;";
    var tops = targetOptions();
    var opts = tops.map(function (x) { return '<option value="' + x.id.replace(/"/g, "&quot;") + '">' + x.label.replace(/</g, "&lt;") + '</option>'; }).join("");
    card.innerHTML = '<div style="font-weight:700;font-size:17px;letter-spacing:.08em;margin-bottom:4px;color:#e8c98b">管理员点将</div>'
      + '<div style="font-size:12px;opacity:.7;margin-bottom:8px">指定座位和武将；例如 神曹操 / shencaocao</div>'
      + '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">'
      + '<span style="font-size:12px;color:#d9c6a5;white-space:nowrap">目标</span>'
      + '<select id="ops-pick-target" style="flex:1;min-width:0;background:#0f0b08;border:1px solid rgba(216,181,115,.45);border-radius:8px;color:#fff;padding:8px 10px;font-size:14px;outline:none">' + opts + '</select>'
      + '</div>'
      + '<input id="ops-pick-name" placeholder="武将名 / ID" style="width:100%;box-sizing:border-box;background:#0f0b08;border:1px solid rgba(216,181,115,.45);border-radius:8px;color:#fff;padding:9px 12px;font-size:15px;outline:none;">'
      + '<div style="display:flex;gap:10px;margin-top:12px">'
      + '<button id="ops-pick-ok" style="flex:1;background:linear-gradient(180deg,#b98a3f,#8b5f24);border:0;border-radius:8px;color:#fff;padding:10px;font-weight:700;font-size:15px">确定</button>'
      + '<button id="ops-pick-cancel" style="flex:1;background:#2b2118;border:1px solid rgba(216,181,115,.35);border-radius:8px;color:#d9c6a5;padding:10px;font-size:15px">取消</button>'
      + '</div>';
    mask.appendChild(card);
    document.body.appendChild(mask);
    var input = document.getElementById("ops-pick-name");
    setTimeout(function () { try { input.focus(); } catch (e) {} }, 50);
    function close() { mask.remove(); }
    function ok() {
      var name = String(input.value || "").trim();
      if (!name) { input.focus(); return; }
      var sel = document.getElementById("ops-pick-target");
      var target = sel ? String(sel.value || "") : "";
      var me = game.me && game.me.playerid;
      if (target && me && target !== me) {
        if (sendAdminPick(name, target)) close();
        return;
      }
      if (sendPick(name)) close();
    }
    document.getElementById("ops-pick-ok").onclick = ok;
    document.getElementById("ops-pick-cancel").onclick = close;
    mask.onclick = function (e) { if (e.target === mask) close(); };
    input.onkeydown = function (e) { if (e.key === "Enter") ok(); };
  }
  function syncAiButtons() {
    try {
      var G = window.__M; if (!G || !G.game) return;
      var cps = G.game.connectPlayers || [];
      var hasEmpty = false, hasAI = false;
      for (var i = 0; i < cps.length; i++) {
        var p = cps[i];
        if (!p || !p.playerid) hasEmpty = true;
        else if (/^(ai|computer)/i.test(String(p.playerid)) || (p.isAI && p.isAI())) hasAI = true;
      }
      var btns = document.querySelectorAll("#window>.menubutton.highlight.pointerdiv:not(.connectbutton)");
      for (var j = 0; j < btns.length; j++) {
        var b = btns[j], t = String(b.textContent || "").replace(/\s+/g, "");
        var show = false;
        if (t.indexOf("添加AI") >= 0) show = hasEmpty;
        else if (t.indexOf("移除AI") >= 0) show = !hasEmpty && hasAI;
        b.style.setProperty("display", show ? "block" : "none", "important");
      }
    } catch (e) {}
  }

  function updateSelectBadge() {
    try {
      var arena = document.querySelector("#arena");
      var __st = window.__M && window.__M._status;
      var __dlg = window.__M && window.__M.ui && window.__M.ui.dialog;
      var selecting = !!(arena && arena.classList.contains("choose-character"))
        || !!document.querySelector("#arena>.dialog .button.character, #window>.dialog .button.character")
        || !!(__st && __st.event && __st.event.name === "chooseButton" && __dlg && __dlg.buttons && __dlg.buttons.length);
      try { if (__st && __st.over) selecting = false; } catch (e) {}
      if (__st && __st.over && arena && arena.classList.contains("choose-character")) {
        arena.classList.remove("choose-character");
      }
      var badge = document.getElementById("ops-sel-badge");
      if (!selecting) { if (badge) badge.remove(); return; }
      var n = document.querySelectorAll(".button.character").length;
      var t = document.querySelector("#timer");
      var tt = t ? String(t.innerText || t.textContent || "").replace(/[^0-9]/g, "").slice(0, 3) : "";
      var txt = (tt ? "选将 " + tt + "s" : "选择武将") + (n ? " · " + n + " 名" : "");
      if (!badge) {
        badge = document.createElement("div");
        badge.id = "ops-sel-badge";
        badge.style.cssText = "position:fixed;left:50%;top:34px;transform:translateX(-50%);z-index:99997;pointer-events:none;background:rgba(18,19,24,.94);border:1px solid rgba(228,196,135,.55);border-radius:13px;color:#f3dfb4;font:700 12px/24px -apple-system,'PingFang SC','Microsoft YaHei',sans-serif;height:24px;padding:0 11px;box-shadow:0 3px 12px rgba(0,0,0,.5);white-space:nowrap;";
        document.body.appendChild(badge);
      }
      if (badge.textContent !== txt) badge.textContent = txt;
    } catch (e) {}
  }

  function tick() {
    syncAiButtons();
    updateSelectBadge();
    try {
      if (!window.__OPS_ADMIN) return;
      var arena = document.querySelector("#arena");
      var __st = window.__M && window.__M._status;
      var __dlg = window.__M && window.__M.ui && window.__M.ui.dialog;
      /* [ops] 单机选将的 dialog 不一定给 #arena 加 choose-character，
         但可见的 .button.character 已经说明正在选将；否则管理员点将按钮不会出现。 */
      var selecting = !!(arena && arena.classList.contains("choose-character"))
        || !!document.querySelector("#arena>.dialog .button.character, #window>.dialog .button.character")
        || !!(__st && __st.event && __st.event.name === "chooseButton" && __dlg && __dlg.buttons && __dlg.buttons.length);
      try { if (__st && __st.over) selecting = false; } catch (e) {}
      var btn = document.getElementById("ops-admin-pick");
      if (!selecting) { if (btn) btn.remove(); return; }
      if (btn) return;
      btn = document.createElement("div");
      btn.id = "ops-admin-pick";
      btn.textContent = "点将";
      btn.style.cssText = "position:fixed;right:8px;top:34px;bottom:auto;z-index:99998;background:linear-gradient(180deg,rgba(190,146,74,.96),rgba(128,84,32,.96));border:1px solid rgba(240,214,160,.65);border-radius:15px;color:#fff8e8;font:700 13px/1 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif;padding:7px 10px;box-shadow:0 3px 12px rgba(0,0,0,.45);cursor:pointer;letter-spacing:.06em;";
      btn.onclick = openPanel;
      document.body.appendChild(btn);
    } catch (e) {}
  }
  setInterval(tick, 600);
  tick();
})();

SDK.ready = true;
window.dispatchEvent(new CustomEvent("client-sdk-ready"));
