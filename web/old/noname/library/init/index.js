var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var _promises;
import { rootURL } from "../../../noname.js";
import { LibInitPromises } from "./promises.js";
import "../element/gameEvent.js";
import "../../util/sandbox.js";
import { lib } from "../index.js";
import { game } from "../../game/index.js";
import { _status } from "../../status/index.js";
import { security } from "../../util/sandbox/security.js";
import { get } from "../../get/index.js";
import { ui } from "../../ui/index.js";
import compiler from "../element/GameEvent/compilers/ContentCompiler.js";
class LibInit {
  constructor() {
    __privateAdd(this, _promises);
    __publicField(this, "startOnline", [
      async (event) => {
        event._resultid = null;
        event._result = null;
        game.pause();
      },
      async (event) => {
        if (event._result) {
          if (event._resultid) {
            event._result.id = event._resultid;
          }
          game.send("result", event._result);
        }
        event.goto(0);
      }
    ]);
  }
  /**
   * 部分函数的Promise版本
   */
  get promises() {
    if (!__privateGet(this, _promises)) __privateSet(this, _promises, new LibInitPromises());
    return __privateGet(this, _promises);
  }
  reset() {
    if (window.__OPS_NO_AUTO_RESET || window.inSplash) {
      return;
    }
    if (window.resetExtension) {
      if (confirm("\u6E38\u620F\u4F3C\u4E4E\u672A\u6B63\u5E38\u8F7D\u5165\uFF0C\u6709\u53EF\u80FD\u56E0\u4E3A\u90E8\u5206\u6269\u5C55\u672A\u6B63\u5E38\u8F7D\u5165\uFF0C\u6216\u8005\u56E0\u4E3A\u90E8\u5206\u6269\u5C55\u672A\u8F7D\u5165\u5B8C\u6BD5\u3002\n\u662F\u5426\u7981\u7528\u6269\u5C55\u5E76\u91CD\u65B0\u6253\u5F00\uFF1F")) {
        window.resetExtension();
        window.location.reload();
      }
    } else {
      if (lib.device) {
        if (navigator.notification) {
          navigator.notification.confirm(
            "\u6E38\u620F\u4F3C\u4E4E\u672A\u6B63\u5E38\u8F7D\u5165\uFF0C\u662F\u5426\u91CD\u7F6E\u6E38\u620F\uFF1F",
            function(index) {
              if (index == 2) {
                localStorage.removeItem("noname_inited");
                window.location.reload();
              } else if (index == 3) {
                var noname_inited = localStorage.getItem("noname_inited");
                var onlineKey2 = localStorage.getItem(lib.configprefix + "key");
                localStorage.clear();
                if (noname_inited) {
                  localStorage.setItem("noname_inited", noname_inited);
                }
                if (onlineKey2) {
                  localStorage.setItem(lib.configprefix + "key", onlineKey2);
                }
                if (indexedDB) {
                  indexedDB.deleteDatabase(lib.configprefix + "data");
                }
                setTimeout(function() {
                  window.location.reload();
                }, 200);
              }
            },
            "\u786E\u8BA4\u9000\u51FA",
            ["\u53D6\u6D88", "\u91CD\u65B0\u4E0B\u8F7D", "\u91CD\u7F6E\u8BBE\u7F6E"]
          );
        } else {
          if (confirm("\u6E38\u620F\u4F3C\u4E4E\u672A\u6B63\u5E38\u8F7D\u5165\uFF0C\u662F\u5426\u91CD\u7F6E\u6E38\u620F\uFF1F")) {
            localStorage.removeItem("noname_inited");
            window.location.reload();
          }
        }
      } else {
        if (confirm("\u6E38\u620F\u4F3C\u4E4E\u672A\u6B63\u5E38\u8F7D\u5165\uFF0C\u662F\u5426\u91CD\u7F6E\u6E38\u620F\uFF1F")) {
          var onlineKey = localStorage.getItem(lib.configprefix + "key");
          localStorage.clear();
          if (onlineKey) {
            localStorage.setItem(lib.configprefix + "key", onlineKey);
          }
          if (indexedDB) {
            indexedDB.deleteDatabase(lib.configprefix + "data");
          }
          setTimeout(function() {
            window.location.reload();
          }, 200);
        }
      }
    }
  }
  onfree() {
    if (lib.onfree) {
      clearTimeout(window.resetGameTimeout);
      delete window.resetGameTimeout;
      if (!game.syncMenu) {
        delete window.resetExtension;
        localStorage.removeItem(lib.configprefix + "disable_extension");
      }
      if (game.removeFile && lib.config.brokenFile.length) {
        while (lib.config.brokenFile.length) {
          game.removeFile(lib.config.brokenFile.shift());
        }
        game.saveConfigValue("brokenFile");
      }
      var onfree = lib.onfree;
      delete lib.onfree;
      var loop = function() {
        if (onfree.length) {
          onfree.shift()();
          setTimeout(loop, 100);
        }
      };
      setTimeout(loop, 500);
      if (!_status.new_tutorial) {
        game.saveConfig("menu_loadondemand", true, lib.config.mode);
      }
    }
  }
  connection(ws) {
    const client = new lib.element.Client(ws);
    lib.node.clients.push(client);
    ws.on("message", function(messagestr) {
      var message;
      try {
        message = JSON.parse(messagestr);
        if (!Array.isArray(message) || typeof lib.message.server[message[0]] !== "function") {
          throw new Error("err");
        }
        if (client.sandbox) {
          security.enterSandbox(client.sandbox);
        }
        try {
          for (var i = 1; i < message.length; i++) {
            message[i] = get.parsedResult(message[i]);
          }
        } finally {
          if (client.sandbox) {
            security.exitSandbox();
          }
        }
      } catch (e) {
        console.log(e);
        console.log("invalid message: " + messagestr);
        return;
      }
      lib.message.server[message.shift()].apply(client, message);
    });
    ws.on("close", function() {
      client.close();
    });
    client.send("opened");
  }
  sheet() {
    var style = document.createElement("style");
    document.head.appendChild(style);
    for (var i = 0; i < arguments.length; i++) {
      if (typeof arguments[i] == "string") {
        style.sheet.insertRule(arguments[i], 0);
      }
    }
    return style;
  }
  css(path, file, before) {
    const style = document.createElement("link");
    style.rel = "stylesheet";
    if (path) {
      if (path[path.length - 1] == "/") {
        path = path.slice(0, path.length - 1);
      }
      if (file) {
        path = `${path}${/^db:extension-[^:]*$/.test(path) ? ":" : "/"}${file}.css`;
      }
      (path.startsWith("db:") ? game.getDB("image", path.slice(3)).then(get.objectURL) : new Promise((resolve) => resolve(path))).then(
        (resolvedPath) => {
          style.href = resolvedPath;
          if (typeof before == "function") {
            style.addEventListener("load", before);
            document.head.appendChild(style);
          } else if (before) {
            document.head.insertBefore(style, before);
          } else {
            document.head.appendChild(style);
          }
        }
      );
    }
    return style;
  }
  js(path, file, onLoad, onError) {
    if (path[path.length - 1] == "/") {
      path = path.slice(0, path.length - 1);
    }
    if (path == `${lib.assetURL}mode` && lib.config.all.stockmode.indexOf(file) == -1) {
      Promise.resolve(lib.init[`setMode_${file}`]()).then(onLoad);
      return;
    }
    if (Array.isArray(file)) {
      file.forEach((value) => lib.init.js(path, value, onLoad, onError));
      return;
    }
    let scriptSource = file ? `${path}${/^db:extension-[^:]*$/.test(path) ? ":" : "/"}${file}.js` : path;
    if (path.startsWith("http")) {
      scriptSource += `?rand=${get.id()}`;
    } else if (lib.config.fuck_sojson && !_status.connectMode && scriptSource.includes("extension") != -1 && scriptSource.startsWith(lib.assetURL)) {
      const pathToRead = scriptSource.slice(lib.assetURL.length);
      const alertMessage = `\u68C0\u6D4B\u5230\u60A8\u5B89\u88C5\u4E86\u4F7F\u7528\u514D\u8D39\u7248sojson\u8FDB\u884C\u52A0\u5BC6\u7684\u6269\u5C55\u3002\u8BF7\u8C28\u614E\u4F7F\u7528\u8FD9\u4E9B\u6269\u5C55\uFF0C\u907F\u514D\u6E38\u620F\u6570\u636E\u906D\u5230\u7834\u574F\u3002
\u6269\u5C55\u6587\u4EF6\uFF1A${pathToRead}`;
      if (typeof game.readFileAsText == "function") {
        game.readFileAsText(
          pathToRead,
          (result) => {
            if (result.includes("sojson") || result.includes("jsjiami") || result.includes("var _0x")) {
              alert(alertMessage);
            }
          },
          () => void 0
        );
      } else if (location.origin != "file://") {
        lib.init.req(
          pathToRead,
          (result) => {
            if (result.includes("sojson") || result.includes("jsjiami") || result.includes("var _0x")) {
              alert(alertMessage);
            }
          },
          () => void 0
        );
      }
    }
    const script = document.createElement("script");
    (scriptSource.startsWith("db:") ? game.getDB("image", scriptSource.slice(3)).then(get.objectURL) : new Promise((resolve) => resolve(scriptSource))).then((resolvedScriptSource) => {
      script.src = resolvedScriptSource;
      if (path.startsWith("http")) {
        script.addEventListener("load", () => script.remove());
      }
      document.head.appendChild(script);
      if (typeof onLoad == "function") {
        script.addEventListener("load", onLoad);
      }
      if (typeof onError == "function") {
        script.addEventListener("error", onError);
      }
    });
    return script;
  }
  req(str, onload, onerror, master) {
    let sScriptURL;
    if (str.startsWith("http")) {
      sScriptURL = str;
    } else if (str.startsWith("local:")) {
      if (lib.assetURL.length == 0 && location.origin == "file://" && typeof game.readFile == "undefined") {
        const e = new Error("\u6D4F\u89C8\u5668file\u534F\u8BAE\u4E0B\u65E0\u6CD5\u4F7F\u7528\u6B64api\uFF0C\u8BF7\u5728http/https\u534F\u8BAE\u4E0B\u4F7F\u7528\u6B64api");
        if (typeof onerror == "function") {
          onerror(e);
        } else {
          throw e;
        }
        return;
      }
      sScriptURL = lib.assetURL + str.slice(6);
    } else {
      let url = get.url(master);
      if (url[url.length - 1] != "/") {
        url += "/";
      }
      sScriptURL = url + str;
    }
    const oReq = new XMLHttpRequest();
    if (typeof onload == "function") {
      oReq.addEventListener("load", (result) => {
        if (![0, 200].includes(oReq.status)) {
          if (typeof onerror == "function") {
            onerror(new Error(oReq.statusText || oReq.status));
          }
          return;
        }
        onload(oReq.responseText);
      });
    }
    if (typeof onerror == "function") {
      oReq.addEventListener("error", onerror);
    }
    oReq.open("GET", sScriptURL);
    oReq.send();
  }
  json(url, onload, onerror) {
    const oReq = new XMLHttpRequest();
    if (typeof onload == "function") {
      oReq.addEventListener("load", () => {
        if (![0, 200].includes(oReq.status)) {
          if (typeof onerror == "function") {
            onerror(new Error(oReq.statusText || oReq.status));
          }
          return;
        }
        let result;
        try {
          result = JSON.parse(oReq.responseText);
          if (!result) {
            throw new Error("err");
          }
        } catch (e) {
          if (typeof onerror == "function") {
            onerror(e);
          }
          return;
        }
        onload(result);
      });
    }
    if (typeof onerror == "function") {
      oReq.addEventListener("error", onerror);
    }
    oReq.open("GET", url);
    oReq.send();
  }
  cssstyles() {
    if (ui.css.styles) {
      ui.css.styles.remove();
    }
    ui.css.styles = lib.init.sheet();
    ui.css.styles.sheet.insertRule(
      "#arena .player>.name,#arena .button.character>.name {font-family: " + (lib.config.name_font || "xinwei") + ",xinwei}",
      0
    );
    ui.css.styles.sheet.insertRule(
      "#arena .player>.name,.button.character>.name {font-family: " + (lib.config.name_font || "xinwei") + ",xinwei}",
      0
    );
    ui.css.styles.sheet.insertRule("#arena .player .identity>div {font-family: " + (lib.config.identity_font || "huangcao") + ",xinwei}", 0);
    ui.css.styles.sheet.insertRule(
      ".button.character.newstyle>.identity {font-family: " + (lib.config.identity_font || "huangcao") + ",xinwei}",
      0
    );
    if (lib.config.cardtext_font && lib.config.cardtext_font != "default") {
      ui.css.styles.sheet.insertRule(".card div:not(.info):not(.background) {font-family: " + lib.config.cardtext_font + ";}", 0);
    }
    if (lib.config.global_font && lib.config.global_font != "default") {
      ui.css.styles.sheet.insertRule("#window {font-family: " + lib.config.global_font + ",xinwei}", 0);
      ui.css.styles.sheet.insertRule(
        "#window #control{font-family: STHeiti,SimHei,Microsoft JhengHei,Microsoft YaHei,WenQuanYi Micro Hei,Suits,Helvetica,Arial,sans-serif}",
        0
      );
    }
    switch (lib.config.glow_phase) {
      case "yellow":
        ui.css.styles.sheet.insertRule(
          "#arena .player:not(.selectable):not(.selected).glow_phase {box-shadow: rgba(0, 0, 0, 0.3) 0 0 0 1px, rgb(217, 152, 62) 0 0 15px, rgb(217, 152, 62) 0 0 15px !important;}",
          0
        );
        break;
      case "green":
        ui.css.styles.sheet.insertRule(
          "#arena .player:not(.selectable):not(.selected).glow_phase {box-shadow: rgba(0, 0, 0, 0.3) 0 0 0 1px, rgba(10, 155, 67, 1) 0 0 15px, rgba(10, 155, 67, 1) 0 0 15px !important;}",
          0
        );
        break;
      case "purple":
        ui.css.styles.sheet.insertRule(
          "#arena .player:not(.selectable):not(.selected).glow_phase {box-shadow: rgba(0, 0, 0, 0.3) 0 0 0 1px, rgb(189, 62, 170) 0 0 15px, rgb(189, 62, 170) 0 0 15px !important;}",
          0
        );
        break;
    }
  }
  layout(layout, nosave) {
    const loadingScreen = ui.create.div(".loading-screen", document.body), loadingScreenStyle = loadingScreen.style;
    loadingScreenStyle.animationDuration = "1s";
    loadingScreenStyle.animationFillMode = "forwards";
    loadingScreenStyle.animationName = "opacity-0-1";
    if (layout == "default") {
      layout = "mobile";
    }
    if (!nosave) {
      game.saveConfig("layout", layout);
    }
    game.layout = layout;
    ui.arena.hide();
    new Promise((resolve) => setTimeout(resolve, 500)).then(() => {
      if (game.layout == "default") {
        ui.css.layout.href = "";
      } else {
        ui.css.layout.href = lib.assetURL + "layout/" + game.layout + "/layout.css";
      }
      if (game.layout == "mobile" || game.layout == "long") {
        ui.arena.classList.add("mobile");
      } else {
        ui.arena.classList.remove("mobile");
      }
      if (game.layout == "mobile" || game.layout == "long" || game.layout == "long2" || game.layout == "nova") {
        if (game.me && game.me.node.handcards2.childNodes.length) {
          while (game.me.node.handcards2.childNodes.length) {
            game.me.node.handcards1.appendChild(game.me.node.handcards2.firstChild);
          }
        }
      }
      if (game.layout == "default") {
        ui.arena.classList.add("oldlayout");
      } else {
        ui.arena.classList.remove("oldlayout");
      }
      if (lib.config.cardshape == "oblong" && (game.layout == "long" || game.layout == "mobile" || game.layout == "long2" || game.layout == "nova")) {
        ui.arena.classList.add("oblongcard");
        ui.window.classList.add("oblongcard");
      } else {
        ui.arena.classList.remove("oblongcard");
        ui.window.classList.remove("oblongcard");
      }
      if (game.layout == "long" || game.layout == "mobile") {
        ui.arena.classList.add("textequip");
      } else {
        ui.arena.classList.remove("textequip");
      }
      if (get.is.phoneLayout()) {
        ui.css.phone.href = lib.assetURL + "layout/default/phone.css";
        ui.arena.classList.add("phone");
      } else {
        ui.css.phone.href = "";
        ui.arena.classList.remove("phone");
      }
      for (var i = 0; i < game.players.length; i++) {
        if (get.is.linked2(game.players[i])) {
          if (game.players[i].classList.contains("linked")) {
            game.players[i].classList.remove("linked");
            game.players[i].classList.add("linked2");
          }
        } else {
          if (game.players[i].classList.contains("linked2")) {
            game.players[i].classList.remove("linked2");
            game.players[i].classList.add("linked");
          }
        }
      }
      if (game.layout == "long" || game.layout == "long2") {
        ui.arena.classList.add("long");
      } else {
        ui.arena.classList.remove("long");
      }
      if (lib.config.player_border != "wide" || game.layout == "long" || game.layout == "long2") {
        ui.arena.classList.add("slim_player");
      } else {
        ui.arena.classList.remove("slim_player");
      }
      if (lib.config.player_border == "normal" && lib.config.mode != "brawl" && (game.layout == "long" || game.layout == "long2")) {
        ui.arena.classList.add("lslim_player");
      } else {
        ui.arena.classList.remove("lslim_player");
      }
      if (lib.config.player_border == "slim") {
        ui.arena.classList.add("uslim_player");
      } else {
        ui.arena.classList.remove("uslim_player");
      }
      if (lib.config.player_border == "narrow") {
        ui.arena.classList.add("mslim_player");
      } else {
        ui.arena.classList.remove("mslim_player");
      }
      ui.updatej();
      ui.updatem();
      return new Promise((resolve) => setTimeout(resolve, 100));
    }).then(() => {
      ui.arena.show();
      if (game.me) {
        game.me.update();
      }
      return new Promise((resolve) => setTimeout(resolve, 500));
    }).then(() => {
      ui.updatex();
      ui.updatePlayerPositions();
      return new Promise((resolve) => setTimeout(resolve, 500));
    }).then(() => {
      ui.updatec();
      loadingScreenStyle.animationName = "opacity-1-0";
      loadingScreen.addEventListener("animationend", (animationEvent) => animationEvent.target.remove());
    });
  }
  background() {
    if (lib.config.image_background_random) {
      var list = [];
      for (var i in lib.configMenu.appearence.config.image_background.item) {
        if (i == "default") {
          continue;
        }
        list.push(i);
      }
      list.remove(lib.config.image_background);
      localStorage.setItem(lib.configprefix + "background", JSON.stringify(list));
    } else if (lib.config.image_background && lib.config.image_background != "default" && !lib.config.image_background.startsWith("custom_")) {
      localStorage.setItem(lib.configprefix + "background", lib.config.image_background);
    } else if (lib.config.image_background == "default" && lib.config.theme == "simple") {
      localStorage.setItem(lib.configprefix + "background", "ol_bg");
    } else {
      localStorage.removeItem(lib.configprefix + "background");
    }
  }
  /**
   * @deprecated
   */
  parsex(item, scope) {
    if (scope) {
      throw new Error("parsex\u5DF2\u7ECF\u88AB\u62C6\u5206\uFF0C\u4E0D\u518D\u652F\u6301scope\u7684\u4F7F\u7528");
    }
    return compiler.compile(item);
  }
  encode(strUni) {
    var strUtf = strUni.replace(/[\u0080-\u07ff]/g, function(c) {
      var cc = c.charCodeAt(0);
      return String.fromCharCode(192 | cc >> 6, 128 | cc & 63);
    });
    strUtf = strUtf.replace(/[\u0800-\uffff]/g, function(c) {
      var cc = c.charCodeAt(0);
      return String.fromCharCode(224 | cc >> 12, 128 | cc >> 6 & 63, 128 | cc & 63);
    });
    return btoa(strUtf);
  }
  decode(str) {
    var strUtf = atob(str);
    var strUni = strUtf.replace(/[\u00e0-\u00ef][\u0080-\u00bf][\u0080-\u00bf]/g, function(c) {
      var cc = (c.charCodeAt(0) & 15) << 12 | (c.charCodeAt(1) & 63) << 6 | c.charCodeAt(2) & 63;
      return String.fromCharCode(cc);
    });
    strUni = strUni.replace(/[\u00c0-\u00df][\u0080-\u00bf]/g, function(c) {
      var cc = (c.charCodeAt(0) & 31) << 6 | c.charCodeAt(1) & 63;
      return String.fromCharCode(cc);
    });
    return strUni;
  }
  stringify(obj) {
    var str = "{";
    for (var i in obj) {
      str += '"' + i + '":';
      if (Object.prototype.toString.call(obj[i]) == "[object Object]") {
        str += lib.init.stringify(obj[i]);
      } else if (typeof obj[i] == "function") {
        str += obj[i].toString();
      } else {
        str += JSON.stringify(obj[i]);
      }
      str += ",";
    }
    str += "}";
    return str;
  }
  stringifySkill(obj) {
    var str = "";
    for (var i in obj) {
      str += i + ":";
      if (Object.prototype.toString.call(obj[i]) == "[object Object]") {
        str += "{\n" + lib.init.stringifySkill(obj[i]) + "}";
      } else if (typeof obj[i] == "function") {
        str += obj[i].toString().replace(/\t/g, "");
      } else {
        str += JSON.stringify(obj[i]);
      }
      str += ",\n";
    }
    return str;
  }
  /**
   * 在返回当前加载的esm模块相对位置。
   * @param {*} url 传入import.meta.url
   */
  getCurrentFileLocation(url) {
    let head = window.location.href.slice(0, window.location.href.lastIndexOf("/") + 1);
    let ret = url.replace(head, "");
    return decodeURIComponent(ret);
  }
  /**
   * @param {string | URL} link - 需要解析的路径
   * @param {((item: string) => string) | null} [defaultHandle] - 在给定路径不符合可用情况（或基于无名杀相关默认情况）时，处理路径的函数，返回的路径应是相对于根目录的相对路径，默认为`null`，当且仅当无法解析成`URL`时会调用该回调
   * @param {((item: URL) => unknown) | null} [loadAsDataUrlCallback] - 若存在值，则将资源加载为[Data URL](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Basics_of_HTTP/Data_URLs)，然后传入进回调函数
   * @param {boolean} [dbNow] - 此刻是否在解析数据库中的内容，请勿直接使用
   * @returns {URL}
   */
  parseResourceAddress(link, defaultHandle = null, loadAsDataUrlCallback = null, dbNow = false) {
    if (!link) {
      throw new Error(dbNow ? "\u4F20\u5165\u7684\u6570\u636E\u5E93\u94FE\u63A5\u4E2D\u4E0D\u5B58\u5728\u5185\u5BB9" : "\u8BF7\u4F20\u5165\u9700\u8981\u89E3\u6790\u7684\u94FE\u63A5");
    }
    let linkString = link instanceof URL ? link.href : link;
    if (linkString.startsWith("data:")) {
      let result = new URL(linkString);
      if (loadAsDataUrlCallback) {
        loadAsDataUrlCallback(result);
      }
      return result;
    }
    let resultUrl;
    if (linkString.startsWith("ext:")) {
      let resultLink = `extension/${linkString.slice(4)}`;
      resultUrl = new URL(resultLink, rootURL);
    } else if (URL.canParse(linkString)) {
      resultUrl = new URL(linkString);
    } else if (dbNow) {
      let content = new Blob([linkString], { type: "text/plain" });
      get.dataUrlAsync(content).then(loadAsDataUrlCallback);
      return;
    } else {
      let resultLink = defaultHandle == null ? linkString : defaultHandle(linkString);
      resultUrl = new URL(resultLink, rootURL);
    }
    if (loadAsDataUrlCallback != null) {
      if (resultUrl.protocol == "db:") {
        game.getDB("image", linkString.slice(3)).then(
          (storeResult) => this.parseResourceAddress(storeResult, defaultHandle, loadAsDataUrlCallback, true)
        );
      } else {
        get.blobFromUrl(resultUrl).then((blob) => get.dataUrlAsync(blob)).then(loadAsDataUrlCallback);
      }
    }
    return resultUrl;
  }
}
_promises = /* @__PURE__ */ new WeakMap();
export {
  LibInit
};
