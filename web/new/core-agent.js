/**
 * core-agent.js —— 服务器权威联机的「内核侧代理」
 *
 * 部署：/mnt/sdcard/WMX-1.11.6/core-agent.js，以 <script type="module" src="/core-agent.js"> 注入。
 * 职责：
 *   1. 把页面从「自动开局/残留旧局」清成干净状态（事件树、竞技场、directstart）
 *   2. 以 connectMode 建立房间（走原生 lib.message.client.createroom）
 *   3. 为每个远程玩家伪造一个 Client（假 ws，send 走 relay 上行）
 *   4. 把远程意图喂给 lib.message.server.result → player.unwait
 *
 * 协议（与 room-service 之间，经 rt-relay 长轮询）：
 *   下行 core 收：{t:"client", id, data:"[...]"}  → 转给对应假 ws 的 onmessage
 *                {t:"player.add", id, nickname, avatar}
 *                {t:"game.start"}
 *                {t:"room.dispose"}
 *   上行 core 发：{t:"client", id, data:"[...]"}  → 该玩家的下行帧
 *                {t:"state", ...}
 *                {t:"ready"}
 */
import * as m from "./noname.js";

const { game, lib, _status, get, ai } = m;
// 调试入口
window.__M = m;
try { window.__G = m; } catch (e) {}

const CORE = (window.__CORE = {
  ready: false,
  roomId: null,
  /* [ops] 房主令牌：内核页 URL 自带；房主顺延时只发给新宿主，不进广播配置 */
  hostKey: (() => {
    try { return new URLSearchParams(location.search).get("hk") || ""; } catch (e) { return ""; }
  })(),
  clients: Object.create(null),
  /** @type {(msg:any)=>void} */
  uplink: () => {},
  log: [],

  _adminCache: Object.create(null),
  _adminIds: new Set(),

  /* [ops] 把管理员标记落到内核玩家对象上：身份局选将阶段据此放开全量候选。
     令牌只在内核本地校验，客机无法通过伪造布尔值获得权限。 */
  setPlayerAdmin(id, token) {
    id = String(id || "");
    token = String(token || "");
    if (!id || !token) return Promise.resolve(false);
    const mark = () => {
      let hit = false;
      const apply = (p) => {
        if (!p || String(p.playerid || "") !== id) return;
        try { p.__opsAdmin = true; } catch (e) {}
        try { if (p.ws) p.ws.isAdmin = true; } catch (e) {}
        hit = true;
      };
      try { (game.connectPlayers || []).forEach(apply); } catch (e) {}
      try { (game.players || []).forEach(apply); } catch (e) {}
      try { apply(lib.playerOL && lib.playerOL[id]); } catch (e) {}
      const c = this.clients[id];
      if (c) { try { c.isAdmin = true; } catch (e) {} }
      return hit;
    };
    return this._authorizeAdmin({ token }).then((ok) => {
      if (!ok) { this._trace("adminPlayerDenied:" + id); return false; }
      this._adminIds.add(id);
      mark();
      /* 玩家对象可能在 add 之后才由 createRoom/选将流程创建，补几次标记 */
      [400, 1200, 3000, 6000].forEach((ms) => setTimeout(() => { try { mark(); } catch (e) {} }, ms));
      this._trace("adminPlayer:" + id);
      return true;
    }).catch(() => false);
  },

  _authorizeAdmin(payload) {
    payload = payload || {};
    const hk = String(payload.hk || "");
    if (hk && this.hostKey && hk === String(this.hostKey)) return Promise.resolve(true);
    const token = String(payload.token || "");
    if (!token || token.length < 16) return Promise.resolve(false);
    const hit = this._adminCache[token];
    if (hit && hit.exp > Date.now()) return Promise.resolve(true);
    /* [ops] 这里可能收到两种令牌：
       1) 启动页账号会话令牌（client-sdk 的点将按钮用），只能走 /api/admin/session；
       2) 联机页 option-gate 签发的 relayToken（online-admin 的控制/命令用），只能走 /__admin/relay-auth。
       两条都校验，任一通过即可；不能只认其中一种，否则控制生效时点将会失效，反之亦然。 */
    const check = (url, options) => fetch(url, options).then((r) => r.json().then((j) => {
      return { ok: r.ok && !!(j && j.ok), status: r.status };
    }).catch(() => ({ ok: false, status: r.status }))).catch(() => ({ ok: false, status: 0 }));
    const relayReq = check("/__admin/relay-auth", {
      method: "POST",
      cache: "no-store",
      headers: { Authorization: "Bearer " + token },
    });
    const sessionReq = check("/api/admin/session", {
      cache: "no-store",
      headers: { Authorization: "Bearer " + token },
    });
    return Promise.all([relayReq, sessionReq]).then(([relay, session]) => {
      const ok = !!(relay.ok || session.ok);
      if (ok) this._adminCache[token] = { exp: Date.now() + 60000 };
      return ok;
    }).catch(() => false);
  },

  _adminTargets(payload) {
    const ids = Array.isArray(payload.targets) ? payload.targets.map(String) : [];
    const out = [];
    for (const id of ids) {
      let p = null;
      try { p = lib.playerOL && lib.playerOL[id]; } catch (e) {}
      if (!p) {
        try { p = game.players.concat(game.dead || []).find((x) => String(x.playerid) === id); } catch (e) {}
      }
      if (p && !out.includes(p)) out.push(p);
    }
    return out;
  },

  _applyAdminCheat(payload) {
    const action = String(payload.action || "");
    let num = parseInt(payload.num, 10);
    if (!num || isNaN(num)) num = 1;
    const targets = this._adminTargets(payload);
    if (!targets.length) return { ok: false, err: "no target" };
    for (const target of targets) {
      try {
        switch (action) {
          case "伤害":
            /* 管理员强制：跳过护甲、减伤、卖血和受伤触发，但保留濒死/死亡结算。 */
            target.damage(num, "nosource", "nocard", "nohujia", "notrigger");
            break;
          case "回复":
            /* 不走 recover 技能链，避免“不能回复”类技能拦截。 */
            if (typeof target.changeHp === "function") target.changeHp(num, false);
            else target.recover(num, "nosource");
            break;
          case "摸牌": {
            /* directgain 绕过摸牌技能与“摸牌阶段”限制，并主动广播给其他客户端。 */
            const cards = get.cards(num);
            if (cards && cards.length) target.directgain(cards);
            break;
          }
          case "弃牌": {
            const cs = target.getCards("he").randomGets(num);
            if (cs && cs.length) target.lose(cs, "he", "visible");
            break;
          }
          case "横置": target.link(); break;
          case "翻面": target.turnOver(); break;
          case "复活": target.revive(target.maxHp); break;
          case "换人":
            if (target !== game.me && typeof game.swapPlayer === "function") game.swapPlayer(target);
            break;
          default: break;
        }
      } catch (e) { this._trace("adminCheat:" + action + ":" + String(e && e.message || e)); }
    }
    try { game.print("管理员操作：" + action + " × " + targets.length); } catch (e) {}
    return { ok: true, action, n: targets.length };
  },

  /* [ops] 管理员强制点将：在选将等待态直接注入 chooseButton 结果。
     不依赖候选列表大小，因此房间关闭自由选将也能指定任意武将。 */
  _applyAdminPick(payload, senderId) {
    const raw = String((payload && payload.name) || "").trim();
    let names = Array.isArray(payload && payload.characters) ? payload.characters.map(String)
      : Array.isArray(payload && payload.names) ? payload.names.map(String)
      : raw.split(/[,，\s]+/).filter(Boolean);
    names = names.map((x) => x.trim()).filter(Boolean);
    const findKey = (name) => {
      if (!name) return "";
      try { if (lib.character[name]) return name; } catch (e) {}
      try {
        for (const k in lib.character) {
          if (String(lib.translate[k] || "") === name) return k;
          try { if (String(m.get.translation(k)) === name) return k; } catch (e) {}
        }
      } catch (e) {}
      return "";
    };
    const keys = names.map(findKey).filter(Boolean);
    if (!keys.length) {
      try { game.print("管理员点将失败：未找到「" + raw + "」"); } catch (e) {}
      this._trace("adminPickMiss:" + raw);
      return { ok: false, err: "character not found" };
    }
    const targetId = String((payload && payload.target) || senderId || "");
    let target = null;
    /* [ops] 必须先取 game.players 里的真实 Player。lib.playerOL 在服务端内核里
       可能指向 client 包装对象，对它 init 不会改到 game.players 的座位。 */
    try { target = (game.players || []).concat(game.connectPlayers || []).find((p) => String(p.playerid) === targetId); } catch (e) {}
    if (!target) {
      try { target = lib.playerOL && lib.playerOL[targetId]; } catch (e) {}
    }
    if (!target) {
      try { game.print("管理员点将失败：玩家不在座位上"); } catch (e) {}
      return { ok: false, err: "no player" };
    }
    try { target.__opsAdmin = true; } catch (e) {}
    try { if (target.ws) target.ws.isAdmin = true; } catch (e) {}
    const need = (lib.configOL && lib.configOL.double_character) ? 2 : 1;
    const links = keys.slice(0, need);
    /* [ops] 无名杀的 Player 没有 isAI() 方法；AI 标记在 client.ws.isAI 上。
       之前 target.isAI() 直接抛异常被 catch，导致 AI 分支永远不生效。 */
    /* [ops] 不再依赖 Player.isAI（无名杀根本没有这个方法，AI 也没有可靠 ws 标记）。
       管理员点将的对象只要不是内核房主自己，就视为服务端可控座位：选将阶段直接
       re-init 成指定武将；真人客人若已经点完，也会被管理员覆盖，符合“点将”语义。 */
    /* [ops] 包住目标的 init：身份局 step5 可能再次 init AI（随机补将），
       管理员指定值要在选将窗口内始终覆盖，而不是只覆盖第一次。 */
    try {
      if (!target.__opsPickPatched) {
        const self = this;
        const origInit = target.init;
        target.init = function (name) {
          try {
            if (this.__opsAdminPick && (!this.__opsAdminPickUntil || Date.now() < this.__opsAdminPickUntil)) {
              name = this.__opsAdminPick;
            }
            self._trace("adminInitCall:" + targetId + ":arg=" + String(name) + ":keep=" + String(this.__opsAdminPick || ""));
          } catch (e) {}
          return origInit.apply(this, arguments);
        };
        target.__opsPickPatched = true;
      }
      target.__opsAdminPick = links[0];
      target.__opsAdminPickUntil = Date.now() + 20000;
      setTimeout(function () {
        try {
          if (!target.__opsAdminPickUntil || Date.now() >= target.__opsAdminPickUntil) {
            target.__opsAdminPick = null;
            target.__opsAdminPickUntil = 0;
          }
        } catch (e) {}
      }, 21000);
    } catch (e) { this._trace("adminPickPatchErr:" + String(e && e.message || e)); }
    try {
      const evName = String((_status.event && _status.event.name) || "");
      if (target !== game.me && !_status.over && /choose/i.test(evName)) {
        if (typeof target.init !== "function") throw new Error("target init not function");
        target.init(links[0]);
        try { game.broadcastAll(function (p, n) { try { p.init(n); } catch (e) {} }, target, links[0]); } catch (e) {}
        try { game.print("管理员点将：" + names.slice(0, need).join(" / ")); } catch (e) {}
        this._trace("adminPickDirect:" + targetId + ":" + links.join(",") + ":ev=" + evName + ":inGame=" + (game.players || []).includes(target) + ":name=" + target.name);
        setTimeout(() => { try { this._trace("adminPickFinal:" + targetId + ":" + target.name + ":started=" + game.started); } catch (e) {} }, 5000);
        return { ok: true, target: targetId, names: keys, direct: true };
      }
      this._trace("adminPickCtx:" + targetId + ":ev=" + evName + ":isMe=" + (target === game.me) + ":init=" + (typeof target.init) + ":name=" + target.name);
    } catch (e) { this._trace("adminPickDirectErr:" + String(e && e.message || e)); }
    let tries = 0;
    const fire = () => {
      try {
        /* 真人目标如果正停在 chooseButton，仍然走原来的 unwait 注入 */
        if (target === game.me && target.playerid in lib.node.torespond) {
          target.unwait({ bool: true, links: links.slice(), buttons: links.map(function (key) { return { link: key }; }) });
          try { game.print("管理员点将：" + names.slice(0, need).join(" / ")); } catch (e) {}
          return;
        }
        /* AI 目标：等它被 init；最多 12 秒后只报告，不强行改已完成的将 */
        if (target.name) {
          if (String(target.name) === String(links[0])) {
            try { game.print("管理员点将：" + names.slice(0, need).join(" / ")); } catch (e) {}
          } else {
            this._trace("adminPickLate:" + targetId + ":" + target.name);
          }
          return;
        }
      } catch (e) { this._trace("adminPickErr:" + String(e && e.message || e)); }
      if (++tries < 240) setTimeout(fire, 50);
    };
    setTimeout(fire, 0);
    this._trace("adminPick:" + targetId + ":" + keys.join(","));
    return { ok: true, target: targetId, names: keys };
  },

  _applyAdminExec(payload) {
    let code = String(payload.code || "").trim();
    if (!code) return { ok: false, err: "empty" };
    if (code.endsWith(";")) code = code.slice(0, -1);
    const args = ["game", "lib", "ui", "_status", "get", "ai"];
    const vals = [game, lib, m.ui, _status, m.get, m.ai];
    try {
      let r;
      try {
        r = new Function(...args, "return (" + code + ");")(...vals);
      } catch (e1) {
        r = new Function(...args, code)(...vals);
      }
      try { game.print("管理员命令：" + (typeof r === "string" ? r : JSON.stringify(r))); } catch (e) {}
      return { ok: true };
    } catch (e) {
      try { game.print("管理员命令失败：" + String(e && e.message || e)); } catch (e2) {}
      return { ok: false, err: String(e && e.message || e) };
    }
  },

  _trace(evt) {
    this.log.push({ t: Date.now(), evt });
    if (this.log.length > 300) this.log.shift();
    /* [ops] 内核主线程一旦被死循环卡住，CDP Runtime 也进不去；标题是最后可见的步骤标记 */
    try { document.title = "CORE|" + String(evt).slice(0, 120); } catch (e) {}
  },

  /** 清成干净状态：结束旧局、清事件树、清竞技场 */
  reset() {
    try {
      if (_status.eventManager) {
        const em = _status.eventManager;
        em.eventStack.length = 0;
        em.tempEvent = undefined;
        em.rootEvent = undefined;
      }
    } catch (e) {}
    try {
      game.players = [];
      game.dead = [];
    } catch (e) {}
    try {
      if (game.clearArena) game.clearArena();
    } catch (e) {}
    try {
      localStorage.removeItem(lib.configprefix + "directstart");
      /* [ops] 内核页不要开始界面：show_splash=always 会顺带挂一个 10s 的 lib.init.reset 定时器，
         等待室刚建好就被它重置/跳转，表现为主线程冻结、host/poll 停在 H1 */
      lib.config.show_splash = "off";
      try { lib.configOL.choose_timeout = "120"; } catch (e) {}
      lib.config.new_tutorial = true;
      try { clearTimeout(window.resetGameTimeout); delete window.resetGameTimeout; } catch (e) {}
    } catch (e) {}
    _status.connectMode = true;
    _status.paused = false;
    /* [ops] randomMapOL 会写 lib.playerOL；内核 reset 后它可能尚未初始化 */
    try { lib.playerOL = lib.playerOL || {}; } catch (e) {}
    /* [ops] 诊断：记录谁把等待室 resume 了（正常只应来自 startGame） */
    try {
      if (!game.__opsPausePatched) {
        var __op = game.pause.bind(game), __or = game.resume.bind(game);
        game.pause = function () { console.log("[ops-pause] pause before=" + _status.paused); var r = __op.apply(null, arguments); try { console.log("[ops-pause] pause after started=" + _status.pauseManager.pause.isStarted); } catch (e) {} return r; };
        game.resume = function () {
          console.log("[ops-pause] resume paused=" + !!_status.paused + " stack=" + (new Error().stack || "").split("\n").slice(1, 4).join(" <- "));
          return __or.apply(null, arguments);
        };
        game.__opsPausePatched = true;
      }
    } catch (e) {}
    // 防御：randomMapOL 依赖 lib.node 上的数组
    lib.node = lib.node || {};
    for (const k of ["clients", "banned", "observing"]) {
      if (!Array.isArray(lib.node[k])) lib.node[k] = [];
    }
    for (const k of ["torespond", "torespondtimeout", "waitForResult"]) {
      if (!lib.node[k] || typeof lib.node[k] !== "object") lib.node[k] = {};
    }
    // prepareArena 不清空 game.players，重复调用会累加；这里包一层保证幂等
    if (!game.__opsPreparePatched) {
      const origPrepare = game.prepareArena.bind(game);
      game.prepareArena = function (...args) {
        try {
          game.players.length = 0;
          game.dead.length = 0;
        } catch (e) {}
        return origPrepare(...args);
      };
      game.__opsPreparePatched = true;
    }
    this._trace("reset");
    return true;
  },

  /**
   * [ops] 服务端内核默认只加载 lib.config.characters 里的标准包；
   * 联机房间如果沿用它，非标准武将包会在选将页显示数量但没有任何武将。
   * 这里把已 import 的全部武将/卡牌包重新注册一遍，再据此填 configOL。
   */
  async _ensureAllPacks(mode) {
    try {
      const loading = await import("/noname/init/loading.js");
      /* [ops] 单机房间和单机页一样只允许标准包；全包会让单机身份局的分组池变空，
         chooseCharacter 直接报 randomRemove。 */
      const __opsSingle = false; /* [ops] 单机也要全武将包；只在标准包会让单机只剩 33 将 */
      const chars = __opsSingle
        ? ["standard"]
        : ["standard","shenhua","extra","yijiang","refresh","sp","sp2","newjiang","onlyOL","yingbian","clan","huicui","xianding","mobile","shiji","sb","bingshi","tw","collab","old","offline","jsrg","sxrm","sixiang","diy","key"];
      const cards = __opsSingle
        ? ["standard"]
        : ["standard","extra","guozhan","yingbian","yongjian","sp","zhulu","huodong","xianxia"];
      /* [ops] 这里只负责把全部包 import 进来，不能改 lib.config.characters/cards。
         否则管理员在原生菜单保存的默认包会被重新写成全量，下次进房又变回全开。 */
      for (const name of chars) {
        if (lib.imported.character && lib.imported.character[name]) continue;
        try { await import("/character/" + name + ".js"); } catch (e) { this._trace("impChar:" + name); }
      }
      if (_status.importing && _status.importing.character) await Promise.allSettled(_status.importing.character.slice());
      for (const name of chars) {
        const pack = lib.imported.character && lib.imported.character[name];
        if (pack && !lib.characterPack[name]) {
          try { loading.loadCharacter(pack); } catch (e) { this._trace("loadChar:" + name + ":" + String(e && e.message || e).slice(0, 100)); }
        }
      }
      const cardMods = {};
      for (const name of cards) {
        if (lib.imported.card && lib.imported.card[name]) continue;
        cardMods[name] = import("/card/" + name + ".js").catch((e) => { this._trace("impCard:" + name); return null; });
      }
      await Promise.all(Object.values(cardMods));
      if (_status.importing && _status.importing.card) await Promise.allSettled(_status.importing.card.slice());
      for (const name of cards) {
        const mod = cardMods[name] ? await cardMods[name] : null;
        const pack = (mod && mod.default) || (lib.imported.card && lib.imported.card[name]);
        if (pack && !lib.cardPack[name]) {
          try { loading.loadCard(pack); } catch (e) { this._trace("loadCard:" + name + ":" + String(e && e.message || e).slice(0, 100)); }
        }
      }
      this._trace("packs:" + Object.keys(lib.characterPack || {}).join(","));
    } catch (e) {
      this._trace("packsErr:" + String(e && e.message || e).slice(0, 180));
    }
  },

  /** 建房并等到 waitForPlayer 的座位界面 */
  /** [ops] 把已 import 的 26 个武将包全部并入 lib.character。
      无名杀启动时 lib.character 只按 lib.config.characters 初始化；仅调用
      loading.loadCharacter(pack) 只注册 lib.characterPack，不会填 lib.character，
      结果选将池仍然只有 standard（33 名）。 */
  _forceAllPacks() {
    try {
      const names = Object.keys(lib.characterPack || {}).filter((k) => k.indexOf("mode_") !== 0);
      if (!names.length) return [];
      for (const n of names) {
        try { Object.assign(lib.character, lib.characterPack[n] || {}); } catch (e) {}
      }
      names.sort((a, b) => (a === "standard" ? -1 : b === "standard" ? 1 : a.localeCompare(b)));
      /* [ops] 保留管理员已选的默认包；只把“已载入但配置里还没有”的包视为可选项，
         绝不再无条件写回全量。全局配置由 createRoom 的 loadGlobalConfig 先行应用。 */
      const __selChars = (Array.isArray(lib.config.characters) ? lib.config.characters : []).filter(function (k) { return lib.characterPack && lib.characterPack[k]; });
      lib.config.characters = (__selChars.length ? __selChars : names).slice();
      try {
        const cardNames = Object.keys(lib.cardPack || {}).filter(function (k) { return k.indexOf("mode_") !== 0; });
        const __selCards = (Array.isArray(lib.config.cards) ? lib.config.cards : []).filter(function (k) { return lib.cardPack && lib.cardPack[k]; });
        if (cardNames.length) lib.config.cards = (__selCards.length ? __selCards : cardNames).slice();
      } catch (e) {}
      /* [ops] 房主/管理员在本局选的包必须保留：只有还没有房间包时才用全量默认。
         之前 startGame 每次都把 configOL.characterPack 重置成全部，房间设置形同虚设。 */
      const keep = (lib.configOL && Array.isArray(lib.configOL.characterPack) && lib.configOL.characterPack.length)
        ? lib.configOL.characterPack.filter((k) => lib.characterPack && lib.characterPack[k])
        : null;
      lib.connectCharacterPack = (keep && keep.length ? keep : names).slice();
      if (lib.configOL && (!keep || !keep.length)) lib.configOL.characterPack = names.slice();
      return names;
    } catch (e) { return []; }
  },

  async createRoom(roomId, configOL, mode) {
    // 等游戏内核初始化完成（lib.config 由 lib.init.start 创建）
    for (let i = 0; i < 120; i++) {
      /* [ops] lib.init.start 在 boot 完成后会被 delete，不能只认它；
         必须等 ui.window 建好，否则 createroom 里的 Create.connecting 会撞 undefined.classList */
      if (lib.config && lib.init && m.ui && m.ui.window && m.ui.create) break;
      await new Promise((r) => setTimeout(r, 250));
    }
    if (!lib.config) lib.config = {};
    this.reset();
    this.roomId = String(roomId);
    await this.loadGlobalConfig();
    await this._ensureAllPacks(mode);
    this._forceAllPacks();
    /* [ops] 新房间必须先继承管理员在原生设置里保存的全局默认。
       之前这里直接把 configOL.characterPack 填成全量，导致全局默认里的
       characters/cards/free_choose 对新建房间完全无效。只有房主后续在
       「房间设置」里明确改动时，才通过 changeRoomConfig 覆盖本局。 */
    const __globalCfg = (this._globalConfig && this._globalConfig.config) || {};
    const __validPacks = (arr, pool) => (Array.isArray(arr) ? arr.filter((k) => pool && pool[k]) : []);
    const __allChars = Object.keys(lib.characterPack || {}).filter(function (k) { return k.indexOf("mode_") !== 0; });
    const __allCards = Object.keys(lib.cardPack || {}).filter(function (k) { return k.indexOf("mode_") !== 0; });
    /* [ops] 全局配置缺 characters/cards 时，回落到本次实际载入的全量包，
       而不是只留 standard；房间设置面板第一次打开才能看到真正的默认全包。 */
    const __globalChars = __validPacks(__globalCfg.characters, lib.characterPack).length
      ? __validPacks(__globalCfg.characters, lib.characterPack)
      : (__validPacks(lib.config.characters, lib.characterPack).length ? __validPacks(lib.config.characters, lib.characterPack) : __allChars);
    const __globalCards = __validPacks(__globalCfg.cards, lib.cardPack).length
      ? __validPacks(__globalCfg.cards, lib.cardPack)
      : (__validPacks(lib.config.cards, lib.cardPack).length ? __validPacks(lib.config.cards, lib.cardPack) : __allCards);
    const __globalFree = typeof __globalCfg.free_choose === "boolean" ? __globalCfg.free_choose : false;
    // 原生 createroom 只有在 mode.connect 存在时才补全 configOL；这里直接给足默认值
    lib.configOL = Object.assign(
      {
        mode: mode || "identity",
        number: 2,
        // 缺 choose_timeout 会让 player.wait 的 setTimeout 变成 NaN，内核会立刻 unwait("ai") 并把真人踢成 AI
        choose_timeout: "30",
        identity_mode: "normal",
        banned: [],
        bannedcards: [],
        /* [ops] 空数组代表“还没选包”，由下面的全局默认补全；显式选包时 configOL 会覆盖 */
        characterPack: __globalChars.slice(),
        cardPack: __globalCards.slice(),
        free_choose: __globalFree,
        enable_commoner: false,
        double_nei: false,
        enable_year_limit: false,
        enhance_zhu: "off",
        special_identity: false,
        zhong_card: false,
        gameStarted: false,
        // 选将数量：缺这些字段会让 list3.randomGets(undefined) 返回空列表
        choice_zhu: 5,
        choice_fan: 5,
        choice_nei: 5,
        choice_zhong: 5,
        choice_mingzhong: 5,
        choice_commoner: 5,
        limit_zhu: "off",
        double_character: false,
      },
      configOL || {}
    );
    if (!lib.configOL.mode) lib.configOL.mode = mode || "identity";
    // characterPack/cardPack 为空会让联机选将池彻底为空（libCharacter 不填充）
    try {
      /* [ops] 大厅默认只传 ["standard"]，不能把它当成房主的选择；
         否则客户端菜单是全包，实际选将池仍只有标准。 */
      const __opsOnlyStandard = (arr) => !Array.isArray(arr) || !arr.length || (arr.length === 1 && arr[0] === "standard");
      const __opsDefaultCards = (arr) => !Array.isArray(arr) || !arr.length || arr.every(function (x) { return x === "standard" || x === "zhanfa"; });
      if (false) {
        lib.configOL.characterPack = ["standard"];
        lib.configOL.cardPack = ["standard"];
      } else {
        if (__opsOnlyStandard(lib.configOL.characterPack)) {
          lib.configOL.characterPack = (__globalChars.length ? __globalChars : Object.keys(lib.characterPack || {}).filter(function (k) { return k.indexOf("mode_") !== 0; }));
        }
        if (__opsDefaultCards(lib.configOL.cardPack)) {
          lib.configOL.cardPack = (__globalCards.length ? __globalCards : Object.keys(lib.cardPack || {}).filter(function (k) { return k.indexOf("mode_") !== 0; }));
        }
      }
      if (!lib.configOL.banned) lib.configOL.banned = [];
      if (!lib.configOL.bannedcards) lib.configOL.bannedcards = [];
      // [ops] 单挑/对决等子模式在联机下必须显式给默认值，否则 switchMode 读不到会直接回大厅
      if (!lib.configOL.single_mode) lib.configOL.single_mode = "normal";
      if (!lib.configOL.versus_mode) lib.configOL.versus_mode = "1v1";
      if (!lib.configOL.choice_num) lib.configOL.choice_num = 2;
      if (!lib.configOL.replace_number) lib.configOL.replace_number = 0;
      if (typeof lib.configOL.double_character === "undefined") lib.configOL.double_character = false;
      if (typeof lib.configOL.change_card === "undefined") lib.configOL.change_card = true;
      if (typeof lib.configOL.replace_handcard === "undefined") lib.configOL.replace_handcard = true;
      if (typeof lib.configOL.enable_jin === "undefined") lib.configOL.enable_jin = false;
      if (typeof lib.configOL.olfeiyang_four === "undefined") lib.configOL.olfeiyang_four = false;
      // [ops] 联机统一用快节奏动画，长局不至于拖到十分钟
      try { lib.config.game_speed = "vfast"; } catch (e) {}
    } catch (e) {}
    this.applyGlobalPacks();
    lib.db = null; // 联机不依赖 IndexedDB，避免 switchMode 回调悬挂
    /* [ops] 不能直接 lib.node = {}：server.init 首行就读 lib.node.banned.includes，
       清空后第一个玩家加入会抛 Cannot read properties of undefined (reading 'includes')。
       只重置联机运行时容器。 */
    lib.node = lib.node || {};
    for (const k of ["clients", "banned", "observing"]) {
      if (!Array.isArray(lib.node[k])) lib.node[k] = [];
    }
    for (const k of ["torespond", "torespondtimeout", "waitForResult"]) {
      if (!lib.node[k] || typeof lib.node[k] !== "object") lib.node[k] = {};
    }
    /* [ops] 身份模式的 onload 会弹“欢迎来到无名杀”向导并 await 点击；服务端内核没人点会卡死建房。
       必须在 switchMode 之前把 new_tutorial 设为 true，事后设置已经晚于该事件。 */
    try { lib.config.new_tutorial = true; } catch (e) {}
    this._trace("createRoom:" + roomId);
    try {
      lib.message.client.createroom(this.roomId, lib.configOL, mode || lib.configOL.mode);
    } catch (e) {
      this._trace("createErr:" + String(e && e.message || e).slice(0, 180));
      throw e;
    }
    const ok = await this._waitFor(() => !!_status.waitingForPlayer && !!game.connectPlayers, 20000);
    this._trace("waiting:" + ok);
    // [ops] 服务端内核不是玩家：清掉 createroom 自动占的本地座位，把「房主」身份留给第一个真人客户端
    this._detachLocalSeat();
    this._trace("detached");
    this.watchGlobalConfig();
    this.uplink({ t: "ready", ok, roomId: this.roomId });
    this._showRoomBar();
    this._trace("roomBar");
    return ok;
  },

  _detachLocalSeat() {
    try {
      if (!game.connectPlayers) return;
      let cleared = 0;
      for (let i = 0; i < game.connectPlayers.length; i++) {
        const p = game.connectPlayers[i];
        if (p.playerid && !this.clients[p.playerid]) {
          try { p.uninitOL(); } catch (e) {}
          delete p.playerid;
          p.classList.remove("unselectable2");
          cleared++;
        }
      }
      /* [ops] 本地 game.me 也必须摘掉：它只是内核页自己的座位对象，
         留着会让 identity 开局把「无名玩家」当成真人加进 game.players，
         客机随后一直停在 waitingForPlayer/选将前。 */
      try {
        if (game.me) {
          try { game.me.uninitOL(); } catch (e) {}
          try { delete game.me.playerid; } catch (e) {}
        }
        game.me = null;
      } catch (e) {}
      game.onlinezhu = null;
      game.onlineID = null;
      try { game.updateWaiting(); } catch (e) {}
      this._trace("detachLocalSeat:" + cleared);
    } catch (e) {
      this._trace("detachLocalSeat-err:" + String(e).slice(0, 80));
    }
  },

  _showRoomBar() {
    try {
      var old = document.getElementById("ops-room-bar");
      if (old) old.remove();
      var rid = String(this.roomId);
      var bar = document.createElement("div");
      bar.id = "ops-room-bar";
      bar.style.cssText = [
        "position:fixed", "left:50%", "top:4px", "transform:translateX(-50%)",
        "z-index:99999", "background:rgba(18,13,9,.9)",
        "border:1px solid rgba(216,181,115,.55)", "color:#f0e2cd",
        "font:600 15px/1.5 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif",
        "padding:4px 14px", "border-radius:16px", "letter-spacing:.05em",
        "cursor:pointer", "white-space:nowrap", "box-shadow:0 2px 10px rgba(0,0,0,.4)"
      ].join(";");
      function label() { bar.textContent = "房间号 " + rid + " · 点此复制"; }
      label();
      bar.onclick = function () {
        var done = function () {
          bar.textContent = "已复制 " + rid;
          setTimeout(label, 1200);
        };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(rid).then(done, done);
          } else {
            var ta = document.createElement("textarea");
            ta.value = rid; document.body.appendChild(ta); ta.select();
            document.execCommand("copy"); ta.remove(); done();
          }
        } catch (e) { done(); }
      };
      document.body.appendChild(bar);
    } catch (e) {}
  },

  _waitFor(fn, timeout) {
    return new Promise((resolve) => {
      const t0 = Date.now();
      const tick = () => {
        let v = false;
        try {
          v = !!fn();
        } catch (e) {}
        if (v) return resolve(true);
        if (Date.now() - t0 > timeout) return resolve(false);
        setTimeout(tick, 120);
      };
      tick();
    });
  },

  /** 伪造一个远程玩家并占座 */
  addPlayer(id, nickname, avatar, isAI, isHost, adminToken) {
    id = String(id);
    isAI = !!isAI;
    isHost = !!isHost;
    adminToken = String(adminToken || "");
    if (isHost) {
      this.hostClientId = id;
      try { window.__OPS_HOST_ID = id; } catch (e) {}
    }
    if (this.clients[id]) {
      if (adminToken) this.setPlayerAdmin(id, adminToken);
      return { ok: true, already: true };
    }
    const self = this;
    const fakeWs = {
      wsid: id,
      isAI: isAI,
      readyState: 1,
      send(payload) {
        try { if (String(payload).indexOf("chooseButton") >= 0) self._trace("fakeSend-choose:" + id + ":" + String(payload).slice(0, 60)); } catch (e) {}
        self.uplink({ t: "client", id, data: String(payload) });
      },
      close() {},
      on() {},
    };
    const client = new lib.element.Client(fakeWs, true);
    client.id = id;
    client.wsid = id;
    /* [ops] 供 returnRoom 重开时恢复昵称/头像/管理员标记 */
    try { client.nickname = nickname || id; client.avatar = avatar || ""; client.adminToken = adminToken || ""; } catch (e) {}
    this.clients[id] = client;
    /* [ops] 关键顺序：server.init 内部用 lib.node.clients.length 判断满员，
       必须先 init 再入列，否则第一个客户端之后的每次加入都会被误判为「房间已满」 */
    try {
      lib.message.server.init.call(
        client,
        lib.versionOL,
        {
          id,
          onlineKey: id,
          avatar: avatar || "",
          nickname: nickname || id,
          versionLocal: lib.version,
          extension: false,
        },
        null
      );
    } catch (e) {
      /* 出错不能把半个 client 留在 map 里；否则下一次 add 直接 already，永远补不上座位 */
      delete this.clients[id];
      this._trace("addErr:" + id + ":" + String(e && e.message || e).slice(0, 160));
      return { ok: false, err: String(e && e.message || e) };
    }
    if (client.closed) {
      delete this.clients[id];
      this._trace("addDenied:" + id);
      return { ok: false, err: "denied" };
    }
    lib.node.clients.push(client);
    lib.message.server.inited.call(client);
    /* [ops] AI 是本地行为，不能保留 inited 标记：否则 isOnline() 为真，
       内核会把 AI 的选将/出牌请求发进假 ws，30 秒无人应答，真人永远轮不到。 */
    /* [ops] 真实玩家必须 inited=true：player.isOnline() 依赖 ws.inited，
       否则内核会把真人当成离线/托管；只有 AI 才关掉 inited。 */
    try { client.inited = !isAI; client.isAI = isAI; fakeWs.inited = !isAI; } catch (e) {}
    if (isHost) {
      try { game.onlinezhu = id; client.isHost = true; } catch (e) {}
    }
    this._trace("addPlayer:" + id);
    if (adminToken) this.setPlayerAdmin(id, adminToken);
    this.uplink({ t: "state", kind: "join", id, roomId: this.roomId });
    return { ok: true, id };
  },

  removePlayer(id) {
    id = String(id);
    const c = this.clients[id];
    if (!c) return { ok: false };
    try {
      c.close();
    } catch (e) {}
    delete this.clients[id];
    /* [ops] 掉线必须把座位一起清空：只删 client 会留下带 playerid 的幽灵座位，
       重连/新玩家加入时 server.init 找不到空位，表现为“进房了却一直空场地” */
    try {
      if (game.connectPlayers && !_status.gameStarted) {
        for (let i = 0; i < game.connectPlayers.length; i++) {
          const p = game.connectPlayers[i];
          if (p.playerid === id) {
            try { p.uninitOL(); } catch (e) {}
            delete p.playerid;
            p.classList.remove("connect-ai");
            p.classList.remove("unselectable2");
          }
        }
        game.updateWaiting();
      }
    } catch (e) {}
    /* [ops] 房主离开等待室：原生 c.close() 通常已经把 onlinezhu 顺延给下一个玩家；
       这里兜底 null 的情况，并把房主令牌私下发给当前宿主（换人后房间人数上限还能同步） */
    try {
      if (_status.waitingForPlayer) {
        let current = game.onlinezhu;
        if (!current || current === id) {
          current = Object.keys(this.clients)[0] || null;
          game.onlinezhu = current;
          game.broadcastAll(function (zid) {
            game.onlinezhu = zid;
            /* 只改房主自己的按钮；非房主保持“退出联机”，否则会被诱导点开始然后退房 */
            try {
              if (ui.connectStartButton && !ui.connectStartButton.clicked && game.onlineID === zid) {
                ui.connectStartButton.innerHTML = "开始游戏";
              }
            } catch (e) {}
          }, current);
        }
        if (current && current !== id && this.hostKey && this.clients[current]) {
          this.clients[current].send(function (hk) {
            try { window.__OPS_HOST_KEY = hk; } catch (e) {}
          }, this.hostKey);
        }
        this._trace("hostPromote:" + current);
      }
    } catch (e) {}
    /* [ops] 对局中掉线：把这名玩家交给 AI 托管，否则他的回合会一直卡住全场 */
    try {
      if (_status.gameStarted && lib.playerOL && lib.playerOL[id]) {
        const pl = lib.playerOL[id];
        pl.isAuto = true;
        pl.ws = null;
        try { game.update(); } catch (e) {}
      }
    } catch (e) {}
    this._trace("removePlayer:" + id);
    return { ok: true };
  },

  /** 接收某个玩家的下行帧（来自客户端 game.send / lib.message.server.*） */
  fromClient(id, raw) {
    const c = this.clients[String(id)];
    if (!c) return { ok: false, err: "noclient" };
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch (e) {
      return { ok: false, err: "badjson" };
    }
    if (!Array.isArray(msg) || typeof lib.message.server[msg[0]] !== "function") {
      return { ok: false, err: "badtype" };
    }
    /* [ops] 防止客机伪造 init 里的 config.id 抢占别人的 player.ws（服务端权威下的越权入口） */
    if (msg[0] === "chat" && String(msg[1]) !== String(c.id)) {
      return { ok: false, err: "chat-spoof" };
    }
    /* [ops] 对局结束后房主点“返回房间”：原地重建等待室，不重载内核页。
       只允许房主/当前 onlinezhu 触发，避免普通玩家把全房间踢回等待室。 */
    if (msg[0] === "chat" && String(msg[1]) === String(c.id) && String(msg[2] || "") === "__OPS_RETURN_ROOM__") {
      const isHostNow = !!(c.isHost || (game.onlinezhu && String(game.onlinezhu) === String(c.id)));
      if (!isHostNow) return { ok: false, err: "not-host" };
      this.returnRoom();
      return { ok: true, returning: true };
    }
    /* [ops] 房主轻客户端在 join 后发一条带自身 id 的私有标记；不依赖 room-service 重启即可纠正 onlinezhu */
    if (msg[0] === "chat" && String(msg[1]) === String(c.id) && String(msg[2] || "") === "__OPS_HOST__") {
      try {
        game.onlinezhu = String(c.id);
        c.isHost = true;
        this.hostClientId = String(c.id);
        window.__OPS_HOST_ID = String(c.id);
        this._trace("hostMark:" + c.id);
      } catch (e) {}
      return { ok: true };
    }
    if (msg[0] === "chat" && typeof msg[2] === "string") {
      /* [ops] 管理员消息兼容两种协议：
         1) online-admin.js 现状：三参数 chat，前缀和 JSON 拼在同一字符串；
         2) 早期/其他客户端：四参数 chat，前缀单独一个参数、JSON 在 msg[3]。
         旧代码只认第 2 种，导致控制/命令/点将全部落进普通聊天，服务端内核静默不执行。 */
      const __adminPrefixes = [
        ["__OPS_ADMIN_FORCE_CHEAT__", "cheat"],
        ["__OPS_ADMIN_FORCE_EXEC__", "exec"],
        ["__OPS_ADMIN_FORCE_PICK__", "pick"],
        ["__OPS_ADMIN_CHEAT__", "cheat"],
        ["__OPS_ADMIN_EXEC__", "exec"],
        ["__OPS_ADMIN_PICK__", "pick"],
      ];
      const __raw = msg[2];
      let __kind = "";
      let __payloadText = "";
      for (const [__prefix, __k] of __adminPrefixes) {
        if (__raw === __prefix) { __kind = __k; __payloadText = String(msg[3] || "{}"); break; }
        if (__raw.startsWith(__prefix + ":")) { __kind = __k; __payloadText = __raw.slice(__prefix.length + 1); break; }
      }
      if (__kind) {
        let __payload = null;
        try { __payload = JSON.parse(__payloadText || "{}"); } catch (e) { __payload = null; }
        if (!__payload) return { ok: false, err: "badadmin" };
        const __force = __raw.indexOf("__OPS_ADMIN_FORCE_") === 0;
        this._authorizeAdmin(__payload).then((ok) => {
          if (!ok) { this._trace("adminDenied:" + c.id); return; }
          if (__kind === "cheat") this._applyAdminCheat(__payload);
          else if (__kind === "pick") this._applyAdminPick(__payload, c.id);
          else this._applyAdminExec(__payload);
        });
        return { ok: true, admin: true, force: __force };
      }
    }
    if (msg[0] === "init") {
      let cfg = msg[2];
      if (typeof cfg === "string") {
        try { cfg = JSON.parse(cfg); } catch (e) { cfg = null; }
      }
      cfg = cfg && typeof cfg === "object" ? cfg : null;
      if (cfg && cfg.id && String(cfg.id) !== String(c.id)) {
        this._trace("initSpoof:" + c.id + "->" + cfg.id);
        return { ok: false, err: "spoof" };
      }
    }
    const __m0 = msg[0];
    if (__m0 === "result") this._trace("recv-result:" + JSON.stringify(msg).slice(0, 160));
    for (let i = 1; i < msg.length; i++) msg[i] = m.get.parsedResult(msg[i]);
    try {
      lib.message.server[msg.shift()].apply(c, msg);
    } catch (e) {
      this._trace("dispatchErr:" + String(e).slice(0, 80));
      return { ok: false, err: String(e).slice(0, 120) };
    }
    /* [ops] 第一个真实客户端就是房主：内核本地座位已摘掉，server.init 不会再设 onlinezhu */
    try {
      if (__m0 === "init" && !game.onlinezhu && !c.closed) game.onlinezhu = String(c.id);
    } catch (e) {}
    return { ok: true };
  },


  /* [ops] 全局运营配置：管理员在原生菜单改的任意配置，落盘到 GAME_ROOT，
     新房间启动时加载，已运行房间定时拉取。这样不依赖 room-service 重启，也不会只作用于当前房间。 */
  _globalConfig: null,
  _globalVersion: 0,
  _globalTimer: null,

  _decodeGlobalFile(j) {
    if (!j || !j.success || !j.data) return null;
    try {
      const bin = atob(j.data);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) { return null; }
  },

  async loadGlobalConfig() {
    try {
      const r = await fetch("/readFile?fileName=" + encodeURIComponent("ops-global-config.json"), { cache: "no-store" });
      const j = await r.json();
      const obj = this._decodeGlobalFile(j);
      if (obj) this.applyGlobalConfig(obj);
    } catch (e) {}
  },

  applyGlobalConfig(obj) {
    if (!obj || typeof obj !== "object") return;
    this._globalConfig = obj;
    this._globalVersion = Number(obj.version) || 0;
    const cfg = obj.config && typeof obj.config === "object" ? obj.config : {};
    for (const k in cfg) {
      try { lib.config[k] = cfg[k]; } catch (e) {}
    }
    const modeCfg = obj.modeConfig && typeof obj.modeConfig === "object" ? obj.modeConfig : {};
    for (const mode in modeCfg) {
      try {
        lib.config.mode_config = lib.config.mode_config || {};
        lib.config.mode_config[mode] = Object.assign(lib.config.mode_config[mode] || {}, modeCfg[mode] || {});
      } catch (e) {}
    }
    this.applyGlobalPacks();
  },

  applyGlobalPacks() {
    try {
      if (!lib.configOL) return;
      const cfg = (this._globalConfig && this._globalConfig.config) || {};
      /* 只有管理员明确把 characters/cards 写进全局配置时才覆盖房间选包；
         否则会抹掉房主在房间设置里选的子集。 */
      /* [ops] 全局配置里的 characters 默认只有 standard；它会在每次同步时把房主
         已选的全量包覆盖回 standard（configOL.characterPack 只剩 standard 的根因）。
         只在房间还没有选包时初始化，之后一律尊重房间自己的配置。 */
      if (Array.isArray(cfg.characters) && (!lib.configOL.characterPack || !lib.configOL.characterPack.length)) {
        const valid = cfg.characters.filter(function (x) { return lib.characterPack && lib.characterPack[x]; });
        if (valid.length) lib.configOL.characterPack = valid.slice();
      }
      if (Array.isArray(cfg.cards) && (!lib.configOL.cardPack || !lib.configOL.cardPack.length)) {
        const valid = cfg.cards.filter(function (x) { return lib.cardPack && lib.cardPack[x]; });
        if (valid.length) lib.configOL.cardPack = valid.slice();
      }
    } catch (e) {}
  },

  async saveGlobalConfig(key, value, local) {
    const obj = this._globalConfig || { version: 0, config: {}, modeConfig: {} };
    obj.config = obj.config || {};
    obj.modeConfig = obj.modeConfig || {};
    if (local) {
      const mode = String(local);
      obj.modeConfig[mode] = obj.modeConfig[mode] || {};
      obj.modeConfig[mode][key] = value;
    } else {
      obj.config[key] = value;
    }
    /* [ops] 历史文件里出现过 2222222222222 这种远大于 Date.now() 的版本号；
       如果继续写 Date.now()，watchGlobalConfig 的 `>` 判断会永远忽略后续保存。
       这里同时读取磁盘上的当前版本，保证 内存/磁盘/新进程 三方都严格单调递增。
       否则一个尚未加载全局文件的旧内核会把版本写回更小值，后续修改又会被吞掉。 */
    let __diskVersion = 0;
    try {
      const rr = await fetch("/readFile?fileName=" + encodeURIComponent("ops-global-config.json") + "&_=" + Date.now(), { cache: "no-store" });
      const jj = await rr.json();
      const dd = this._decodeGlobalFile(jj);
      if (dd) __diskVersion = Number(dd.version) || 0;
    } catch (e) {}
    obj.version = Math.max(Date.now(), (Number(this._globalVersion) || 0) + 1, __diskVersion + 1);
    this._globalConfig = obj;
    this._globalVersion = obj.version;
    try {
      if (key === "characters" || key === "cards") this.applyGlobalPacks();
    } catch (e) {}
    try {
      const bytes = Array.from(new TextEncoder().encode(JSON.stringify(obj)));
      await fetch("/writeFile", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ path: "ops-global-config.json", data: bytes }),
      });
    } catch (e) {}
  },

  watchGlobalConfig() {
    if (this._globalTimer) return;
    const self = this;
    this._globalTimer = setInterval(async function () {
      try {
        const r = await fetch("/readFile?fileName=" + encodeURIComponent("ops-global-config.json") + "&_=" + Date.now(), { cache: "no-store" });
        const j = await r.json();
        const obj = self._decodeGlobalFile(j);
        if (obj && (Number(obj.version) || 0) > self._globalVersion) self.applyGlobalConfig(obj);
      } catch (e) {}
    }, 9000);
  },

  /** 对局结束不重载内核页：重建同一房间并把原客户端重新挂回等待室。
      客户端收到带 __opsRoomEpoch 的新 init 帧后会原地 reset，不再 location.reload。 */
  async returnRoom() {
    if (this._returning) return { ok: true, already: true };
    this._returning = true;
    const saved = [];
    try {
      for (const id of Object.keys(this.clients)) {
        const c = this.clients[id];
        if (!c) continue;
        saved.push({
          id: String(id),
          nickname: String(c.nickname || (c.player && c.player.nickname) || id),
          avatar: String(c.avatar || ""),
          isAI: !!c.isAI,
          isHost: !!c.isHost,
          adminToken: String(c.adminToken || ""),
        });
      }
      const cfg = Object.assign({}, lib.configOL || {});
      cfg.__opsRoomEpoch = Date.now();
      try {
        if (this.roomId && this.hostKey) {
          await fetch("/room/api/host/return?roomId=" + encodeURIComponent(this.roomId) +
            "&hk=" + encodeURIComponent(this.hostKey), { method: "POST", cache: "no-store" });
        }
      } catch (e) {}
      /* 旧 Client 对象不能继续留在 map：native createroom 会重建 lib.node.clients，
         这里让 addPlayer 重新走 server.init，客户端才会收到新房间的 init 帧。 */
      this.clients = Object.create(null);
      this._trace("returnRoom:start:" + this.roomId);
      const ok = await this.createRoom(this.roomId, cfg, cfg.mode || "identity");
      for (const x of saved) {
        try {
          this.addPlayer(x.id, x.nickname, x.avatar, x.isAI, x.isHost, x.adminToken);
        } catch (e) { this._trace("returnAddErr:" + x.id + ":" + String(e && e.message || e).slice(0, 100)); }
      }
      /* 房主座位在 addPlayer 时已经重新认领；清掉可能残留的本地空位 */
      this._detachLocalSeat();
      this._showRoomBar();
      this._trace("returnRoom:done:" + saved.length);
      return { ok: !!ok, reused: saved.length };
    } catch (e) {
      this._trace("returnRoom:err:" + String(e && e.message || e).slice(0, 160));
      return { ok: false, err: String(e && e.message || e).slice(0, 200) };
    } finally {
      this._returning = false;
    }
  },

  /** 房主开始游戏 */
  async startGame() {
    try {
      /* [ops] 开局前把 room-service 里已经在座的真人补进内核：
         房主点“开始游戏”可能比客人 add 帧的处理早几十毫秒，内核只拿到 p1 就开局，
         客人整局停在等待室、选将也永远收不到。先按房间名单补 add，再 resume。 */
      if (!this._starting && this.roomId) {
        this._starting = true;
        try {
          const rr = await fetch("/room/api/room/list?_=" + Date.now(), { cache: "no-store" });
          const rj = await rr.json();
          const room = (rj.rooms || []).find((x) => String(x.rid) === String(this.roomId));
          if (room) {
            const players = room.players || [];
            for (let i = 0; i < players.length; i++) {
              const pl = players[i];
              const pid = String(pl.id || "");
              if (!pid || this.clients[pid]) continue;
              this.addPlayer(pid, pl.nickname || pid, "", false, !this.hostClientId && i === 0);
            }
            /* 给 add 帧的内核 init/下行留一拍，避免 start 又抢在 init 前 */
            await new Promise((r) => setTimeout(r, 120));
          }
        } catch (e) {
          this._trace("startSyncErr:" + String(e && e.message || e).slice(0, 100));
        }
        this._starting = false;
      }
      /* [ops] 先告诉 room-service 对局已开始：此后房主端踢人接口会被拒绝 */
      try {
        if (this.roomId && this.hostKey) {
          fetch("/room/api/host/started?roomId=" + encodeURIComponent(this.roomId) +
            "&hk=" + encodeURIComponent(this.hostKey), { method: "POST" }).catch(function () {});
        }
      } catch (e) {}
      this._forceAllPacks();
      /* [ops] 开局前按本局 room config 重建选将池与牌堆。
         _forceAllPacks 只保证所有包已载入，不能代替“只启用勾选包”；
         否则房间设置里的武将包/手牌包开关在真正开局时会被全量池覆盖。 */
      try { game.initCharacterList(); } catch (e) {}
      try {
        var __cards = [];
        var __packs = (lib.configOL && lib.configOL.cardPack) || [];
        for (var __ci = 0; __ci < __packs.length; __ci++) {
          var __cp = __packs[__ci];
          var __src = (lib.cardPackList && lib.cardPackList[__cp]) || (lib.cardPile && lib.cardPile[__cp]) || [];
          if (__src && __src.length) __cards = __cards.concat(__src);
        }
        lib.card.list = __cards;
      } catch (e) {}
      window.__OPS_SELECT_AI = false;
      try { window.__OPS_HOST_ID = this.hostClientId || game.onlinezhu || ""; } catch (e) {}
      /* [ops] 房主也是真人：只有房主客户端没接上时才临时托管。
         之前无条件把 game.me 设成 isAuto 会让房主在选将/出牌阶段被内核自动操作。 */
      try {
        if (game.me) {
          const __hostWs = game.me.ws;
          const __hostOnline = !!(__hostWs && !__hostWs.closed && !__hostWs.isAI && __hostWs.inited !== false);
          game.me.isAuto = !__hostOnline;
          if (__hostWs && __hostOnline) __hostWs.inited = true;
        }
      } catch (e) {}
      /* [ops] 每次开局前把真实在线客户端从粘滞的托管状态里拉回来：
         旧逻辑一旦在某个回合把 player.isAuto 置 true，后续 unauto 可能因 id 错位失效，
         表现为“关了托管下一回合又自动打开”。 */
      try {
        for (const __p of (game.players || [])) {
          const __ws = __p && __p.ws;
          const __real = !!(__ws && !__ws.closed && !__ws.isAI && !(__ws.ws && __ws.ws.isAI));
          if (__real) {
            __p.isAuto = false;
            __ws.inited = true;
            if (__ws.ws) __ws.ws.inited = true;
          }
        }
      } catch (e) {}
      game.resume();
      this._trace("resume");
      /* [ops] 页面刚就绪时 pauseManager 可能还没真正挂起，单次 resume 会被吞掉；
         这里在 150/600/1500ms 各补一次，只有仍处于 paused 才 resume。 */
      [150, 600, 1500].forEach((ms) => setTimeout(() => {
        try { if (_status.paused) { game.resume(); this._trace("resume-retry:" + ms); } } catch (e) {}
      }, ms));
      return { ok: true };
    } catch (e) {
      return { ok: false, err: String(e).slice(0, 120) };
    }
  },

  snapshot() {
    return {
      roomId: this.roomId,
      waiting: !!_status.waitingForPlayer,
      paused: !!_status.paused,
      connectMode: !!_status.connectMode,
      players: (game.players || []).map((p) => ({
        id: p.playerid,
        name: p.name,
        char: p.character,
        seat: p.seat,
        hp: p.hp,
      })),
      seats: game.connectPlayers ? game.connectPlayers.map((p) => p.playerid || null) : null,
      clients: Object.keys(this.clients),
      meId: game.me ? game.me.playerid : null,
      playerIds: (game.players || []).map((p) => p.playerid),
      event: _status.event ? _status.event.name : null,
      phase: game.phase,
      over: !!_status.over,
    };
  },
});

// 由宿主页面注入 uplink：如果存在 postMessage 通道则默认走它
CORE.uplink = (msg) => {
  try {
    if (window.__CORE_SEND) window.__CORE_SEND(msg);
    else if (window.parent !== window) window.parent.postMessage(msg, "*");
  } catch (e) {}
};

CORE.ready = true;
window.dispatchEvent(new CustomEvent("core-agent-ready"));
