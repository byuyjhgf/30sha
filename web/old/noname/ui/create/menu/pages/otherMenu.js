import { menuContainer, menuxpages, clickContainer, menuUpdates } from "../index.js";
import "../../../../../noname.js";
import { createApp } from "vue";
import "../../../../util/sandbox.js";
import { formatBuildLabel } from "../../../../util/meta.js";
import dedent from "../../../../../node_modules/.pnpm/dedent@1.7.1/node_modules/dedent/dist/dedent.js";
import { ui } from "../../../index.js";
import { lib } from "../../../../library/index.js";
import { game } from "../../../../game/index.js";
import { _status } from "../../../../status/index.js";
import { ai } from "../../../../ai/index.js";
import { get } from "../../../../get/index.js";
import { security } from "../../../../util/sandbox/security.js";
const otherMenu = function(connectMenu) {
  if (connectMenu) {
    return;
  }
  const cacheMenuContainer = menuContainer;
  const cacheMenuxpages = menuxpages;
  var start = cacheMenuxpages.shift();
  var rightPane = start.lastChild;
  var cheatButton = ui.create.div(".menubutton.round.highlight", "\u4F5C", start);
  cheatButton.style.display = "none";
  var runButton = ui.create.div(".menubutton.round.highlight", "\u6267", start);
  runButton.style.display = "none";
  var clearButton = ui.create.div(".menubutton.round.highlight", "\u6E05", start);
  clearButton.style.display = "none";
  clearButton.style.left = "275px";
  var playButton = ui.create.div(".menubutton.round.highlight.hidden", "\u64AD", start);
  playButton.style.display = "none";
  playButton.style.left = "215px";
  playButton.style.transition = "opacity 0.3s";
  var deleteButton = ui.create.div(".menubutton.round.highlight.hidden", "\u5220", start);
  deleteButton.style.display = "none";
  deleteButton.style.left = "275px";
  deleteButton.style.transition = "opacity 0.3s";
  var saveButton = ui.create.div(".menubutton.round.highlight.hidden", "\u5B58", start);
  saveButton.style.display = "none";
  saveButton.style.transition = "opacity 0.3s";
  const mountHelp = function(node2) {
    const page = node2.link;
    if (!page) {
      return;
    }
    const content = lib.help[node2.helpName];
    node2._helpPersist = false;
    node2._helpTeardown = null;
    if (content && typeof content === "object") {
      if (typeof content.mount === "function") {
        const teardown = content.mount(page);
        if (teardown && typeof teardown.then === "function") {
          console.warn(`lib.help["${node2.helpName}"] \u7684 mount \u8FD4\u56DE\u4E86 Promise\uFF0C\u5E2E\u52A9\u9875\u53EA\u652F\u6301\u540C\u6B65 teardown\uFF0C\u8BE5\u8FD4\u56DE\u503C\u5C06\u88AB\u5FFD\u7565`);
          node2._helpPersist = true;
          return;
        }
        if (typeof teardown === "function") {
          node2._helpTeardown = teardown;
          return;
        }
        node2._helpPersist = true;
        return;
      }
      if (typeof content.data === "function" || typeof content.setup === "function") {
        const app = createApp(content);
        app.mount(page);
        if (content.persist === false) {
          node2._helpTeardown = () => app.unmount();
          return;
        }
        node2._helpPersist = true;
        return;
      }
    }
    page.innerHTML = content;
  };
  const teardownHelp = function(node2) {
    var _a, _b;
    (_a = node2._helpTeardown) == null ? void 0 : _a.call(node2);
    node2._helpTeardown = null;
    node2._helpPersist = false;
    (_b = node2.link) == null ? void 0 : _b.replaceChildren();
  };
  var clickMode = function() {
    var _a;
    if (this.classList.contains("off")) {
      return;
    }
    var active2 = this.parentNode.querySelector(".active");
    if (active2 === this) {
      return;
    }
    if (active2) {
      active2.classList.remove("active");
      if (active2.type === "help" && !active2._helpPersist) {
        teardownHelp(active2);
      }
      (_a = active2.link) == null ? void 0 : _a.remove();
    }
    active2 = this;
    this.classList.add("active");
    if (this.type === "help") {
      if (!this._helpPersist || !this.link) {
        this._initLink();
      }
    } else if (!this.link) {
      this._initLink();
    }
    rightPane.appendChild(this.link);
    if (this.type == "cheat") {
      cheatButton.style.display = "";
    } else {
      cheatButton.style.display = "none";
    }
    if (this.type == "cmd") {
      runButton.style.display = "";
      clearButton.style.display = "";
    } else {
      runButton.style.display = "none";
      clearButton.style.display = "none";
    }
    if (this.type == "video") {
      playButton.style.display = "";
      saveButton.style.display = "";
      deleteButton.style.display = "";
    } else {
      playButton.style.display = "none";
      saveButton.style.display = "none";
      deleteButton.style.display = "none";
    }
  };
  ui.click.consoleMenu = function() {
    ui.click.menuTab("\u5176\u5B83");
    clickMode.call(ui.commandnode);
  };
  (function() {
    var page = ui.create.div("");
    var node2 = ui.create.div(".menubutton.large", "\u66F4\u65B0", start.firstChild, clickMode);
    node2.link = page;
    page.classList.add("menu-help");
    var ul = document.createElement("ul");
    var li1 = document.createElement("li");
    var li3 = document.createElement("li");
    const buildLabel = formatBuildLabel(lib.buildInfo);
    li1.textContent = `\u6E38\u620F\u7248\u672C\uFF1A${lib.version}${buildLabel ? ` (${buildLabel})` : ""}`;
    li3.innerHTML = "\u7531\u4E8E\u65E0\u540D\u6740\u6B63\u5728\u91CD\u6784\u9879\u76EE\u7ED3\u6784\uFF0C\u5728\u7EBF\u66F4\u65B0\u6682\u65F6\u65E0\u6CD5\u4F7F\u7528\uFF0C\u8BF7\u8BBF\u95EEgithub\u4E3B\u9875\u83B7\u53D6\u6700\u65B0\u7248\u672C\u3002";
    var updatepx = ui.create.node("p");
    updatepx.style.whiteSpace = "nowrap";
    updatepx.style.marginTop = "8px";
    var buttonx = ui.create.node("button", "\u8BBF\u95EE\u9879\u76EE\u4E3B\u9875", function() {
      window.open("https://github.com/libnoname/noname");
    });
    updatepx.appendChild(buttonx);
    ul.appendChild(li1);
    ul.appendChild(li3);
    ul.appendChild(updatepx);
    page.appendChild(ul);
  })();
  (function() {
    var norow2 = function() {
      var node3 = currentrow1;
      if (!node3) {
        return false;
      }
      return node3.innerHTML == "\u6A2A\u7F6E" || node3.innerHTML == "\u7FFB\u9762" || node3.innerHTML == "\u6362\u4EBA" || node3.innerHTML == "\u590D\u6D3B";
    };
    var checkCheat = function() {
      if (norow2()) {
        for (var i = 0; i < row2.childElementCount; i++) {
          row2.childNodes[i].classList.remove("selectedx");
          row2.childNodes[i].classList.add("unselectable");
        }
      } else {
        for (var i = 0; i < row2.childElementCount; i++) {
          row2.childNodes[i].classList.remove("unselectable");
        }
      }
      if (currentrow1 && currentrow1.innerHTML == "\u590D\u6D3B") {
        for (var i = 0; i < row3.childNodes.length; i++) {
          if (row3.childNodes[i].dead) {
            row3.childNodes[i].style.display = "";
          } else {
            row3.childNodes[i].style.display = "none";
            row3.childNodes[i].classList.remove("glow");
          }
          row3.childNodes[i].classList.remove("unselectable");
        }
      } else {
        for (var i = 0; i < row3.childElementCount; i++) {
          if (currentrow1 && currentrow1.innerHTML == "\u6362\u4EBA" && row3.childNodes[i].link == game.me) {
            row3.childNodes[i].classList.add("unselectable");
          } else {
            row3.childNodes[i].classList.remove("unselectable");
          }
          if (!row3.childNodes[i].dead) {
            row3.childNodes[i].style.display = "";
          } else {
            row3.childNodes[i].style.display = "none";
            row3.childNodes[i].classList.remove("glow");
          }
        }
      }
      if (currentrow1 && (currentrow2 || norow2()) && row3.querySelector(".glow")) {
        cheatButton.classList.add("glowing");
        return true;
      } else {
        cheatButton.classList.remove("glowing");
        return false;
      }
    };
    cheatButton.listen(function() {
      if (checkCheat()) {
        var num;
        if (currentrow2) {
          switch (currentrow2.innerHTML) {
            case "\u4E00":
              num = 1;
              break;
            case "\u4E8C":
              num = 2;
              break;
            case "\u4E09":
              num = 3;
              break;
            case "\u56DB":
              num = 4;
              break;
            case "\u4E94":
              num = 5;
              break;
          }
        }
        var targets = [];
        var buttons = row3.querySelectorAll(".glow");
        for (var i = 0; i < buttons.length; i++) {
          targets.push(buttons[i].link);
        }
        /* 管理员强制执行通道：房主直接强控，非房主用独立 FORCE 前缀转给房主。
           这个分支优先于普通控制逻辑，不受房主的菜单/聊天/技能设置影响。 */
        if (window.__OPS_ADMIN && window.__OPS_ADMIN_APPLY_CONTROL && targets.length) {
          if (window.__OPS_ADMIN_APPLY_CONTROL(currentrow1.innerHTML, num, targets.map(function(target) { return target.playerid; }))) {
            if (ui.coin) {
              game.changeCoin(-20);
            }
            clickContainer.call(cacheMenuContainer, connectMenu);
            return;
          }
          game.print(window.__OPS_ADMIN_LAST_ERROR || "管理员强制操作失败（目标无效或会话已过期）");
          return;
        }
        if (window.__OPS_ADMIN && window.__OPS_ADMIN_IS_HOST && !window.__OPS_ADMIN_IS_HOST() && window.__OPS_ADMIN_SEND_CONTROL) {
          if (window.__OPS_ADMIN_SEND_CONTROL(currentrow1.innerHTML, num, targets.map(function(target2) {
            return target2.playerid;
          }))) {
            return;
          }
          game.print(window.__OPS_ADMIN_LAST_ERROR || "\u7BA1\u7406\u5458\u64CD\u4F5C\u672A\u9001\u8FBE\u623F\u4E3B\uFF08\u4F1A\u8BDD\u53EF\u80FD\u5DF2\u8FC7\u671F\uFF09");
          return;
        }
        while (targets.length) {
          var target = targets.shift();
          switch (currentrow1.innerHTML) {
            case "\u4F24\u5BB3":
              target.damage(num, "nosource");
              break;
            case "\u56DE\u590D":
              target.recover(num, "nosource");
              break;
            case "\u6478\u724C":
              target.draw(num);
              break;
            case "\u5F03\u724C":
              target.discard(target.getCards("he").randomGets(num));
              break;
            case "\u6A2A\u7F6E":
              target.link();
              break;
            case "\u7FFB\u9762":
              target.turnOver();
              break;
            case "\u590D\u6D3B":
              target.revive(target.maxHp);
              break;
            case "\u6362\u4EBA": {
              if (_status.event.isMine()) {
                if (!ui.auto.classList.contains("hidden")) {
                  setTimeout(function() {
                    ui.click.auto();
                    setTimeout(function() {
                      ui.click.auto();
                      game.swapPlayer(target);
                    }, 500);
                  });
                }
              } else {
                game.swapPlayer(target);
              }
              break;
            }
          }
        }
        if (ui.coin) {
          game.changeCoin(-20);
        }
        clickContainer.call(cacheMenuContainer, connectMenu);
      }
    });
    var page = ui.create.div("");
    var node2 = ui.create.div(".menubutton.large", "\u63A7\u5236", start.firstChild, clickMode);
    node2.link = page;
    node2.type = "cheat";
    page.classList.add("menu-sym");
    var currentrow1 = null;
    var row1 = ui.create.div(".menu-cheat", page);
    var clickrow1 = function() {
      if (this.classList.contains("unselectable")) {
        return;
      }
      if (currentrow1 == this) {
        this.classList.remove("selectedx");
        currentrow1 = null;
      } else {
        this.classList.add("selectedx");
        if (currentrow1) {
          currentrow1.classList.remove("selectedx");
        }
        currentrow1 = this;
        if (this.innerHTML == "\u6362\u4EBA") {
          for (var i = 0; i < row3.childNodes.length; i++) {
            row3.childNodes[i].classList.remove("glow");
          }
        }
      }
      checkCheat();
    };
    var nodedamage = ui.create.div(".menubutton", "\u4F24\u5BB3", row1, clickrow1);
    var noderecover = ui.create.div(".menubutton", "\u56DE\u590D", row1, clickrow1);
    var nodedraw = ui.create.div(".menubutton", "\u6478\u724C", row1, clickrow1);
    var nodediscard = ui.create.div(".menubutton", "\u5F03\u724C", row1, clickrow1);
    var nodelink = ui.create.div(".menubutton", "\u6A2A\u7F6E", row1, clickrow1);
    var nodeturnover = ui.create.div(".menubutton", "\u7FFB\u9762", row1, clickrow1);
    var noderevive = ui.create.div(".menubutton", "\u590D\u6D3B", row1, clickrow1);
    var nodereplace = ui.create.div(".menubutton", "\u6362\u4EBA", row1, clickrow1);
    if (!game.canReplaceViewpoint || !game.canReplaceViewpoint()) {
      nodereplace.classList.add("unselectable");
    }
    var currentrow2 = null;
    var row2 = ui.create.div(".menu-cheat", page);
    var clickrow2 = function() {
      if (this.classList.contains("unselectable")) {
        return;
      }
      if (currentrow2 == this) {
        this.classList.remove("selectedx");
        currentrow2 = null;
      } else {
        this.classList.add("selectedx");
        if (currentrow2) {
          currentrow2.classList.remove("selectedx");
        }
        currentrow2 = this;
      }
      checkCheat();
    };
    var nodex1 = ui.create.div(".menubutton", "\u4E00", row2, clickrow2);
    var nodex2 = ui.create.div(".menubutton", "\u4E8C", row2, clickrow2);
    var nodex3 = ui.create.div(".menubutton", "\u4E09", row2, clickrow2);
    var nodex4 = ui.create.div(".menubutton", "\u56DB", row2, clickrow2);
    var nodex5 = ui.create.div(".menubutton", "\u4E94", row2, clickrow2);
    var row3 = ui.create.div(".menu-buttons.leftbutton.commandbutton", page);
    row3.style.marginTop = "3px";
    var clickrow3 = function() {
      if (this.classList.contains("unselectable")) {
        return;
      }
      this.classList.toggle("glow");
      if (currentrow1 && currentrow1.innerHTML == "\u6362\u4EBA" && this.classList.contains("glow")) {
        if (this.link == game.me) {
          this.classList.remove("glow");
        }
        for (var i = 0; i < row3.childElementCount; i++) {
          if (row3.childNodes[i] != this) {
            row3.childNodes[i].classList.remove("glow");
          }
        }
      }
      checkCheat();
    };
    menuUpdates.push(function() {
      if ((_status.video || _status.connectMode) && !window.__OPS_ADMIN) {
        node2.classList.add("off");
        if (node2.classList.contains("active")) {
          node2.classList.remove("active");
          node2.link.remove();
          active = start.firstChild.firstChild;
          active.classList.add("active");
          rightPane.appendChild(active.link);
        }
        page.remove();
        cheatButton.remove();
        if (_status.video) {
          node2.remove();
        }
        return;
      }
      /* 管理员验证可能发生在菜单首次渲染之后：之前已经加上的 off/page.remove/
         cheatButton.remove 必须在这里撤回，否则“点将”能开而“命令/作弊/控制”仍是灰的。 */
      node2.classList.remove("off");
      if (cheatButton && !cheatButton.parentNode) {
        try { start.appendChild(cheatButton); } catch (e) {}
      }
      var list = [];
      for (var i = 0; i < game.players.length; i++) {
        if (lib.character[game.players[i].name] || game.players[i].name1) {
          list.push(game.players[i]);
        }
      }
      for (var i = 0; i < game.dead.length; i++) {
        if (lib.character[game.dead[i].name] || game.dead[i].name1) {
          list.push(game.dead[i]);
        }
      }
      if (list.length) {
        row1.show();
        row2.show();
        row3.innerHTML = "";
        var buttons = ui.create.buttons(list, "player", row3, true);
        for (var i = 0; i < buttons.length; i++) {
          buttons[i].listen(clickrow3);
          if (game.dead.includes(buttons[i].link)) {
            buttons[i].dead = true;
          }
        }
        checkCheat();
      } else {
        row1.hide();
        row2.hide();
      }
      if (lib.config.mode == "identity" || lib.config.mode == "guozhan" || lib.config.mode == "doudizhu") {
        if (game.notMe || game.me && (game.me._trueMe || game.hasPlayer(function(current) {
          return current._trueMe == game.me;
        })) || !game.phaseNumber || _status.qianlidanji) {
          nodereplace.classList.add("unselectable");
        } else if (_status.event.isMine() && ui.auto.classList.contains("hidden")) {
          nodereplace.classList.add("unselectable");
        } else {
          nodereplace.classList.remove("unselectable");
        }
      }
      if (game.dead.length == 0) {
        noderevive.classList.add("unselectable");
      } else {
        noderevive.classList.remove("unselectable");
      }
      checkCheat();
    });
  })();
  (function() {
    /* 旧版安卓：管理员“点将”与新版同位置，点击后由 /__online-admin.js 打开全武将选择器。 */
    var pickNode = ui.create.div(".menubutton.large", "\u70B9\u5C06", start.firstChild);
    pickNode.type = "pick";
    pickNode.style.display = "none";
    pickNode.listen(function() {
      if (!window.__OPS_ADMIN) {
        game.print("\u4EC5\u7BA1\u7406\u5458\u53EF\u4F7F\u7528\u70B9\u5C06");
        return;
      }
      if (typeof window.__OPS_ADMIN_OPEN_PICK === "function") {
        window.__OPS_ADMIN_OPEN_PICK();
      } else {
        game.print("\u7BA1\u7406\u5458\u70B9\u5C06\u6A21\u5757\u5C1A\u672A\u5C31\u7EEA");
      }
    });
    menuUpdates.push(function() {
      if (_status.connectMode && window.__OPS_ADMIN) {
        pickNode.style.display = "";
        pickNode.classList.remove("off");
      } else {
        pickNode.style.display = "none";
      }
    });
  })();
  (function() {
    var page = ui.create.div("");
    var node2 = ui.create.div(".menubutton.large", "\u547D\u4EE4", start.firstChild, clickMode);
    ui.commandnode = node2;
    node2.type = "cmd";
    menuUpdates.push(function() {
      if (_status.connectMode && !window.__OPS_ADMIN) {
        node2.classList.add("off");
        if (node2.classList.contains("active")) {
          node2.classList.remove("active");
          if (node2.link) {
            node2.link.remove();
          }
          active = start.firstChild.firstChild;
          active.classList.add("active");
          rightPane.appendChild(active.link);
        }
      } else {
        node2.classList.remove("off");
      }
    });
    node2._initLink = function() {
      var _a;
      node2.link = page;
      page.classList.add("menu-sym");
      const text = document.createElement("div");
      text.css({
        width: "194px",
        height: "124px",
        padding: "3px",
        borderRadius: "2px",
        boxShadow: "rgba(0, 0, 0, 0.2) 0 0 0 1px",
        textAlign: "left",
        webkitUserSelect: "initial",
        overflow: "scroll",
        position: "absolute",
        left: "30px",
        top: "50px",
        wordBreak: "break-all"
      });
      const pre = ui.create.node("pre.fullsize", text);
      text.css.call(pre, {
        margin: "0",
        padding: "0",
        position: "relative",
        webkitUserSelect: "text",
        userSelect: "text"
      });
      lib.setScroll(pre);
      page.appendChild(text);
      const text2 = document.createElement("input");
      text.css.call(text2, {
        width: "200px",
        height: "20px",
        padding: "0",
        position: "absolute",
        top: "15px",
        left: "30px",
        resize: "none",
        border: "none",
        borderRadius: "2px",
        boxShadow: "rgba(0, 0, 0, 0.2) 0 0 0 1px"
      });
      const g = {};
      const logs = [];
      let logindex = -1;
      let proxyWindow = Object.assign({}, window, {
        _status,
        lib,
        game,
        ui,
        get,
        ai,
        cheat: lib.cheat
      });
      if (security.isSandboxRequired()) {
        const { Monitor, AccessAction } = security.importSandbox();
        new Monitor().action(AccessAction.DEFINE).action(AccessAction.WRITE).action(AccessAction.DELETE).require("target", proxyWindow).require("property", "_status", "lib", "game", "ui", "get", "ai", "cheat").then((access, nameds, control) => {
          if (access.action == AccessAction.DEFINE) {
            control.preventDefault();
            control.stopPropagation();
            control.setReturnValue(false);
            return;
          }
          control.overrideParameter("target", window);
        }).start();
      } else {
        const keys = ["_status", "lib", "game", "ui", "get", "ai", "cheat"];
        for (const key of keys) {
          const descriptor = Reflect.getOwnPropertyDescriptor(proxyWindow, key);
          if (!descriptor) {
            continue;
          }
          descriptor.writable = false;
          descriptor.enumerable = true;
          descriptor.configurable = false;
          Reflect.defineProperty(proxyWindow, key, descriptor);
        }
        proxyWindow = new Proxy(proxyWindow, {
          set(target, propertyKey, value, receiver) {
            if (typeof propertyKey == "string" && keys.includes(propertyKey)) {
              return Reflect.set(target, propertyKey, value, receiver);
            }
            return Reflect.set(window, propertyKey, value);
          }
        });
      }
      let fun;
      if (security.isSandboxRequired()) {
        const reg = /^\{([^{}]+:\s*([^\s,]*|'[^']*'|"[^"]*"|\{[^}]*\}|\[[^\]]*\]|null|undefined|([a-zA-Z$_][a-zA-Z0-9$_]*\s*:\s*)?[a-zA-Z$_][a-zA-Z0-9$_]*\(\)))(?:,\s*([^{}]+:\s*(?:[^\s,]*|'[^']*'|"[^"]*"|\{[^}]*\}|\[[^\]]*\]|null|undefined|([a-zA-Z$_][a-zA-Z0-9$_]*\s*:\s*)?[a-zA-Z$_][a-zA-Z0-9$_]*\(\))))*\}$/;
        fun = function(value) {
          const exp = reg.test(value) ? `(${value})` : value;
          const expName = "_" + Math.random().toString().slice(2);
          return security.exec(`return eval(${expName})`, { window: proxyWindow, [expName]: exp });
        };
      } else {
        fun = new Function(
          "window",
          dedent`
					const _status=window._status;
					const lib=window.lib;
					const game=window.game;
					const ui=window.ui;
					const get=window.get;
					const ai=window.nonameAI;
					const cheat=window.lib.cheat;
					//使用正则匹配绝大多数的普通obj对象，避免解析成代码块。
					const reg=${/^\{([^{}]+:\s*([^\s,]*|'[^']*'|"[^"]*"|\{[^}]*\}|\[[^\]]*\]|null|undefined|([a-zA-Z$_][a-zA-Z0-9$_]*\s*:\s*)?[a-zA-Z$_][a-zA-Z0-9$_]*\(\)))(?:,\s*([^{}]+:\s*(?:[^\s,]*|'[^']*'|"[^"]*"|\{[^}]*\}|\[[^\]]*\]|null|undefined|([a-zA-Z$_][a-zA-Z0-9$_]*\s*:\s*)?[a-zA-Z$_][a-zA-Z0-9$_]*\(\))))*\}$/};
					return function(value){ 
						"use strict";
						return eval(reg.test(value)?('('+value+')'):value);
					}
				`
        )(proxyWindow);
      }
      const runCommand = () => {
        if (text2.value && !["up", "down"].includes(text2.value)) {
          logindex = -1;
          logs.unshift(text2.value);
        }
        if (text2.value == "cls") {
          pre.innerHTML = "";
          text2.value = "";
        } else if (text2.value == "up") {
          if (logindex + 1 < logs.length) {
            text2.value = logs[++logindex];
          } else {
            text2.value = "";
          }
        } else if (text2.value == "down") {
          if (logindex >= 0) {
            logindex--;
            if (logindex < 0) {
              text2.value = "";
            } else {
              text2.value = logs[logindex];
            }
          } else {
            text2.value = "";
          }
        } else if (text2.value.includes("\u65E0\u5929\u4F7F") && (text2.value.includes("\u65E0\u795E\u4F5B") || text2.value.includes("\u65E0\u795E") && text2.value.includes("\u65E0\u4F5B"))) {
          game.print("\u5BC6\u7801\u6B63\u786E\uFF01\u6B22\u8FCE\u6765\u5230\u6B7B\u540E\u4E16\u754C\u6218\u7EBF\uFF01");
          _status.keyVerified = true;
          text2.value = "";
        } else {
          if (window.__OPS_ADMIN && window.__OPS_ADMIN_IS_HOST && !window.__OPS_ADMIN_IS_HOST() && window.__OPS_ADMIN_SEND_COMMAND && text2.value) {
            if (window.__OPS_ADMIN_SEND_COMMAND(text2.value)) {
              text2.value = "";
              return;
            }
            game.print("\u7BA1\u7406\u5458\u547D\u4EE4\u672A\u9001\u8FBE\u623F\u4E3B\uFF08\u4F1A\u8BDD\u53EF\u80FD\u5DF2\u8FC7\u671F\uFF09");
            return;
          }
          if (!game.observe && !game.online || window.__OPS_ADMIN) {
            try {
              let value = text2.value.trim();
              if (value.endsWith(";")) {
                value = value.slice(0, -1).trim();
              }
              game.print(fun(value));
            } catch (e) {
              game.print(e);
            }
          }
          text2.value = "";
        }
      };
      text2.addEventListener("keydown", (e) => {
        if (e.key == "Enter") {
          runCommand();
        } else if (e.key == "ArrowUp") {
          if (logindex + 1 < logs.length) {
            text2.value = logs[++logindex];
          }
        } else if (e.key == "ArrowDown") {
          if (logindex >= 0) {
            logindex--;
            if (logindex < 0) {
              text2.value = "";
            } else {
              text2.value = logs[logindex];
            }
          }
        }
      });
      page.appendChild(text2);
      game.print = function() {
        const args = [...arguments];
        const printResult = args.map((arg) => {
          if (typeof arg != "string") {
            const parse = (obj) => {
              if (Array.isArray(obj)) {
                return `[${obj.map((v) => parse(v))}]`;
              } else if (typeof obj == "function") {
                if (typeof obj.name == "string") {
                  return `[Function ${obj.name}]`;
                } else {
                  return `[Function]`;
                }
              } else if (typeof obj != "string") {
                if (obj instanceof Error) {
                  return `<span style="color:red;">${String(obj)}</span>`;
                }
                return String(obj);
              } else {
                return `'${String(obj)}'`;
              }
            };
            if (typeof arg == "function") {
              let argi;
              try {
                argi = get.stringify(arg);
                if (argi === "") {
                  argi = arg.toString();
                }
              } catch (_) {
                argi = arg.toString();
              }
              return argi.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
            } else if (typeof arg == "object") {
              let msg = "";
              for (const name of Object.getOwnPropertyNames(arg)) {
                msg += `${name}: ${parse(arg[name])}<br>`;
              }
              return `<details><summary>${parse(arg)}</summary>${msg}</details>`;
            } else {
              return parse(arg);
            }
          } else {
            const str = String(arg);
            if (!/<[a-zA-Z]+[^>]*?\/?>.*?(?=<\/[a-zA-Z]+[^>]*?>|$)/.exec(str)) {
              return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
            } else {
              return str;
            }
          }
        }).join(" ");
        pre.innerHTML += printResult + "<br>";
        text.scrollTop = text.scrollHeight;
      };
      if (_status.toprint) {
        game.print(..._status.toprint);
        delete _status.toprint;
      }
      runButton.listen(runCommand);
      clearButton.listen(() => {
        pre.innerHTML = "";
      });
      if (typeof ((_a = window.noname_shijianInterfaces) == null ? void 0 : _a.showDevTools) == "function") {
        game.print("\u70B9\u51FB\u4EE5\u4E0B\u6309\u94AE\n\u5C06\u5F00\u542F\u8BD7\u7B3A\u7248\u5185\u7F6E\u7684\u63A7\u5236\u53F0");
        game.print("<button onclick='window.noname_shijianInterfaces.showDevTools();'>\u5F00\u542FDevTools</button>");
      }
    };
    if (!get.config("menu_loadondemand")) {
      node2._initLink();
    }
  })();
  (function() {
    var page = ui.create.div("");
    var node2 = ui.create.div(".menubutton.large", "\u5185\u6838", start.firstChild, clickMode);
    node2._initLink = function() {
      var _a, _b;
      node2.link = page;
      page.classList.add("menu-sym");
      const coreInfo = get.coreInfo();
      const agent = document.createElement("div");
      agent.css({
        margin: "10px 0",
        textAlign: "left"
      });
      let agentText = dedent`浏览器内核: ${coreInfo[0]}<br/>
			浏览器版本: ${coreInfo[1]}.${coreInfo[2]}.${coreInfo[3]}<br/>`;
      if (lib.device === "android") {
        agentText += dedent`应用平台: 安卓<br/>`;
        if (typeof ((_a = window.NonameAndroidBridge) == null ? void 0 : _a.getPackageName) === "function") {
          agentText += dedent`安卓应用包名: ${window.NonameAndroidBridge.getPackageName()}<br/>`;
        }
        if (typeof ((_b = window.NonameAndroidBridge) == null ? void 0 : _b.getPackageVersionCode) === "function") {
          agentText += dedent`安卓应用版本: ${window.NonameAndroidBridge.getPackageVersionCode()}<br/>`;
        }
        if (typeof window.device === "object") {
          agentText += dedent`安卓版本: ${device.version}<br/>
					安卓SDK版本: ${device.sdkVersion}<br/>
					设备制造商: ${device.manufacturer}<br/>`;
        }
      } else if (lib.device === "ios") {
        agentText += dedent`应用平台: 苹果<br/>`;
      } else if (typeof window.require == "function" && typeof window.process == "object" && typeof window.__dirname == "string") {
        agentText += dedent`应用平台: Electron<br/>
				Electron版本: ${process.versions.electron}<br/>`;
      }
      agent.innerHTML = agentText;
      page.appendChild(agent);
      const button = document.createElement("button");
      button.classList.add("changeWebviewProvider");
      button.innerText = "\u70B9\u51FB\u5207\u6362WebView\u5B9E\u73B0";
      button.addEventListener("click", function() {
        var _a2;
        if (typeof ((_a2 = window.NonameAndroidBridge) == null ? void 0 : _a2.changeWebviewProvider) === "function") {
          window.NonameAndroidBridge.changeWebviewProvider();
        } else {
          alert("\u6B64\u5BA2\u6237\u7AEF\u4E0D\u652F\u6301\u6B64\u529F\u80FD");
        }
      });
      page.appendChild(button);
    };
    if (!get.config("menu_loadondemand")) {
      node2._initLink();
    }
  })();
  (function() {
    var page = ui.create.div("");
    var node2 = ui.create.div(".menubutton.large", "\u6218\u7EE9", start.firstChild, clickMode);
    node2.type = "rec";
    node2._initLink = function() {
      node2.link = page;
      page.style.paddingBottom = "10px";
      var reset = function() {
        if (this.innerHTML == "\u91CD\u7F6E") {
          this.innerHTML = "\u786E\u5B9A";
          var that = this;
          setTimeout(function() {
            that.innerHTML = "\u91CD\u7F6E";
          }, 1e3);
        } else {
          this.parentNode.previousSibling.remove();
          this.parentNode.remove();
          lib.config.gameRecord[this.parentNode.link] = { data: {} };
          game.saveConfig("gameRecord", lib.config.gameRecord);
        }
      };
      for (var i = 0; i < lib.config.all.mode.length; i++) {
        if (!lib.config.gameRecord[lib.config.all.mode[i]]) {
          continue;
        }
        if (lib.config.gameRecord[lib.config.all.mode[i]].str) {
          ui.create.div(".config.indent", lib.translate[lib.config.all.mode[i]], page).style.marginBottom = "-5px";
          var item = ui.create.div(".config.indent", lib.config.gameRecord[lib.config.all.mode[i]].str + "<span>\u91CD\u7F6E</span>", page);
          item.style.height = "auto";
          item.lastChild.addEventListener("click", reset);
          item.lastChild.classList.add("pointerdiv");
          item.link = lib.config.all.mode[i];
        }
      }
    };
    if (!get.config("menu_loadondemand")) {
      node2._initLink();
    }
  })();
  (function() {
    if (!window.indexedDB || window.nodb) {
      return;
    }
    var page = ui.create.div("");
    var node2 = ui.create.div(".menubutton.large", "\u5F55\u50CF", start.firstChild, clickMode);
    node2.type = "video";
    lib.videos = [];
    ui.create.videoNode = (video, before) => {
      lib.videos.remove(video);
      if (_status.over) {
        return;
      }
      lib.videos[before === true ? "unshift" : "push"](video);
    };
    node2._initLink = function() {
      node2.link = page;
      var store = lib.db.transaction(["video"], "readwrite").objectStore("video");
      store.openCursor().onsuccess = function(e) {
        var cursor = e.target.result;
        if (cursor) {
          lib.videos.push(cursor.value);
          cursor.continue();
        } else {
          lib.videos.sort(function(a, b) {
            return parseInt(b.time) - parseInt(a.time);
          });
          var clickcapt = function() {
            var current = this.parentNode.querySelector(".videonode.active");
            if (current && current != this) {
              current.classList.remove("active");
            }
            if (this.classList.toggle("active")) {
              playButton.show();
              deleteButton.show();
              saveButton.show();
            } else {
              playButton.hide();
              deleteButton.hide();
              saveButton.hide();
            }
          };
          var staritem = function() {
            this.parentNode.classList.toggle("starred");
            var store2 = lib.db.transaction(["video"], "readwrite").objectStore("video");
            if (this.parentNode.classList.contains("starred")) {
              this.parentNode.link.starred = true;
            } else {
              this.parentNode.link.starred = false;
            }
            store2.put(this.parentNode.link);
          };
          var createNode = function(video, before) {
            var node3 = ui.create.div(".videonode.menubutton.large", clickcapt);
            node3.link = video;
            var nodename1 = ui.create.div(".menubutton.videoavatar", node3);
            nodename1.setBackground(video.name1, "character");
            if (video.name2) {
              var nodename2 = ui.create.div(".menubutton.videoavatar2", node3);
              nodename2.setBackground(video.name2, "character");
            }
            var date = new Date(video.time);
            var str = date.getFullYear() + "." + (date.getMonth() + 1) + "." + date.getDate() + " " + date.getHours() + ":";
            var minutes = date.getMinutes();
            if (minutes < 10) {
              str += "0";
            }
            str += minutes;
            ui.create.div(".caption", video.name[0], node3);
            ui.create.div(".text", str + "<br>" + video.name[1], node3);
            if (video.win) {
              ui.create.div(".victory", "\u80DC", node3);
            }
            if (before) {
              page.insertBefore(node3, page.firstChild);
            } else {
              page.appendChild(node3);
            }
            ui.create.div(".video_star", "\u2605", node3, staritem);
            if (video.starred) {
              node3.classList.add("starred");
            }
          };
          for (var i = 0; i < lib.videos.length; i++) {
            createNode(lib.videos[i]);
          }
          ui.create.videoNode = createNode;
          var importVideoNode = ui.create.div(
            ".config.switcher.pointerspan",
            '<span class="underlinenode slim ">\u5BFC\u5165\u5F55\u50CF...</span>',
            function() {
              this.nextSibling.classList.toggle("hidden");
            },
            page
          );
          importVideoNode.style.marginLeft = "12px";
          importVideoNode.style.marginTop = "3px";
          var importVideo = ui.create.div(".config.hidden", page);
          importVideo.style.whiteSpace = "nowrap";
          importVideo.style.marginBottom = "80px";
          importVideo.style.marginLeft = "13px";
          importVideo.style.width = "calc(100% - 30px)";
          importVideo.innerHTML = '<input type="file" accept="*/*" style="width:calc(100% - 40px)"><button style="width:40px">\u786E\u5B9A</button>';
          importVideo.lastChild.onclick = function() {
            var fileToLoad = importVideo.firstChild.files[0];
            var fileReader = new FileReader();
            fileReader.onload = function(fileLoadedEvent) {
              var data = fileLoadedEvent.target.result;
              if (!data) {
                return;
              }
              try {
                data = JSON.parse(lib.init.decode(data));
              } catch (e2) {
                console.log(e2);
                alert("\u5BFC\u5165\u5931\u8D25");
                return;
              }
              var store2 = lib.db.transaction(["video"], "readwrite").objectStore("video");
              var videos = lib.videos.slice(0);
              for (var i2 = 0; i2 < videos.length; i2++) {
                if (videos[i2].starred) {
                  videos.splice(i2--, 1);
                }
              }
              for (var deletei = 0; deletei < 5; deletei++) {
                if (videos.length >= parseInt(lib.config.video) && videos.length) {
                  var toremove = videos.pop();
                  lib.videos.remove(toremove);
                  store2.delete(toremove.time);
                  for (var i2 = 0; i2 < page.childNodes.length; i2++) {
                    if (page.childNodes[i2].link == toremove) {
                      page.childNodes[i2].remove();
                      break;
                    }
                  }
                } else {
                  break;
                }
              }
              for (var i2 = 0; i2 < lib.videos.length; i2++) {
                if (lib.videos[i2].time == data.time) {
                  alert("\u5F55\u50CF\u5DF2\u5B58\u5728");
                  return;
                }
              }
              lib.videos.unshift(data);
              store2.put(data);
              createNode(data, true);
            };
            fileReader.readAsText(fileToLoad, "UTF-8");
          };
          playButton.listen(function() {
            var current = this.parentNode.querySelector(".videonode.active");
            if (current) {
              game.playVideo(current.link.time, current.link.mode);
            }
          });
          deleteButton.listen(function() {
            var current = this.parentNode.querySelector(".videonode.active");
            if (current) {
              lib.videos.remove(current.link);
              var store2 = lib.db.transaction(["video"], "readwrite").objectStore("video");
              store2.delete(current.link.time);
              current.remove();
            }
          });
          saveButton.listen(function() {
            var current = this.parentNode.querySelector(".videonode.active");
            if (current) {
              game.export(lib.init.encode(JSON.stringify(current.link)), "\u65E0\u540D\u6740 - \u5F55\u50CF - " + current.link.name[0] + " - " + current.link.name[1]);
            }
          });
          ui.updateVideoMenu = function() {
            var active2 = start.firstChild.querySelector(".active");
            if (active2) {
              active2.classList.remove("active");
              active2.link.remove();
            }
            node2.classList.add("active");
            rightPane.appendChild(page);
            playButton.style.display = "";
            deleteButton.style.display = "";
            saveButton.style.display = "";
          };
        }
      };
    };
    if (!get.config("menu_loadondemand")) {
      node2._initLink();
    }
  })();
  for (const name of Object.keys(lib.help)) {
    var node = ui.create.div(".menubutton.large", name, start.firstChild, clickMode);
    node.type = "help";
    node.helpName = name;
    node.style.display = "none";
    node._initLink = function() {
      if (!this.link) {
        this.link = ui.create.div(".menu-help");
      }
      if (this._helpPersist) {
        return;
      }
      teardownHelp(this);
      mountHelp(this);
    };
  }
  if (!connectMenu) {
    var node = ui.create.div(".menubutton.large", "\u5E2E\u52A9", start.firstChild, function() {
      if (this.innerHTML == "\u5E2E\u52A9") {
        cheatButton.style.display = "none";
        runButton.style.display = "none";
        clearButton.style.display = "none";
        playButton.style.display = "none";
        saveButton.style.display = "none";
        deleteButton.style.display = "none";
        this.innerHTML = "\u8FD4\u56DE";
        let firstHelp = null;
        for (var i = 0; i < start.firstChild.childElementCount; i++) {
          var nodex = start.firstChild.childNodes[i];
          if (nodex == node) {
            continue;
          }
          if (nodex.type == "help") {
            nodex.style.display = "";
            firstHelp != null ? firstHelp : firstHelp = nodex;
          } else {
            nodex.style.display = "none";
          }
        }
        if (firstHelp) {
          clickMode.call(firstHelp);
        }
      } else {
        this.innerHTML = "\u5E2E\u52A9";
        let firstOther = null;
        for (var i = 0; i < start.firstChild.childElementCount; i++) {
          var nodex = start.firstChild.childNodes[i];
          if (nodex == node) {
            continue;
          }
          if (nodex.type != "help") {
            nodex.style.display = "";
            firstOther != null ? firstOther : firstOther = nodex;
          } else {
            nodex.style.display = "none";
          }
        }
        if (firstOther) {
          clickMode.call(firstOther);
        }
      }
      start.firstChild.scrollTop = 0;
    });
  }
  var active = start.firstChild.querySelector(".active");
  if (!active) {
    active = start.firstChild.firstChild;
    active.classList.add("active");
  }
  if (!active.link) {
    active._initLink();
  }
  rightPane.appendChild(active.link);
};
export {
  otherMenu
};
