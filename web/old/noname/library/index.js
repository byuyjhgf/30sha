var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var _relatedTrigger, _poptip, _zhanfa;
import "../../noname.js";
import { LibInit } from "./init/index.js";
import { Announce } from "./announce/index.js";
import { experimental } from "./experimental/index.js";
import "./element/index.js";
import { updateURLs } from "./update-urls.js";
import { defaultHooks } from "./hooks/index.js";
import "../util/sandbox.js";
import { assetURL, userAgentLowerCase, characterDefaultPicturePath } from "../util/index.js";
import { defaultSplashs } from "../init/onload/index.js";
import dedent from "../../node_modules/.pnpm/dedent@1.7.1/node_modules/dedent/dist/dedent.js";
import { PoptipManager } from "./poptip.js";
import { ZhanfaManager } from "./zhanfa.js";
import skills from "./skill.js";
import { FileSystem } from "./fs/index.js";
import help from "./help/index.js";
import { ui } from "../ui/index.js";
import { get } from "../get/index.js";
import { _status } from "../status/index.js";
import { game } from "../game/index.js";
import { security } from "../util/sandbox/security.js";
import { DefaultFileSystemAdapter } from "./fs/adapter.js";
import { ai } from "../ai/index.js";
import { Character } from "./element/character.js";
import { NodeWS } from "./element/nodeWS.js";
import { Client } from "./element/client.js";
import { Control } from "./element/control.js";
import { Dialog } from "./element/dialog.js";
import { GameEvent } from "./element/gameEvent.js";
import { Button } from "./element/button.js";
import { VCard } from "./element/vcard.js";
import { Card } from "./element/card.js";
import { Player } from "./element/player.js";
import { Content } from "./element/content.js";
import { ErrorManager } from "../util/sandbox/error.js";
const html = dedent;
class Library {
  constructor() {
    __publicField(this, "configprefix", "noname_0.9_");
    __publicField(this, "versionOL", 27);
    __publicField(this, "updateURLS", updateURLs);
    __publicField(this, "updateURL", updateURLs.github);
    __publicField(this, "mirrorURL", updateURLs.coding);
    __publicField(this, "hallURL", "");
    __publicField(this, "assetURL", assetURL);
    __publicField(this, "userAgent", userAgentLowerCase);
    __publicField(this, "characterDefaultPicturePath", characterDefaultPicturePath);
    __publicField(this, "changeLog", []);
    __publicField(this, "updates", []);
    __publicField(this, "canvasUpdates", []);
    __publicField(this, "video", []);
    __publicField(this, "skilllist", []);
    __publicField(this, "connectBanned", []);
    __publicField(this, "characterIntro", {});
    __publicField(this, "characterTitle", {});
    __publicField(this, "characterPack", new Proxy(
      {},
      {
        get(target, prop, receiver) {
          if (typeof prop == "string" && prop.startsWith("mode_extension_")) {
            prop = prop.slice("mode_extension_".length);
          }
          return Reflect.get(target, prop, receiver);
        },
        set(target, prop, newValue) {
          if (typeof prop == "string") {
            if (!["mode_favourite", "mode_banned"].includes(prop) && !Reflect.has(target, prop)) {
              Promise.resolve().then(() => {
                ui.updateCharacterPackMenu.forEach((fun) => fun(prop));
              });
            }
            if (prop.startsWith("mode_extension_")) {
              prop = prop.slice("mode_extension_".length);
            }
          }
          const newPack = new Proxy(
            {},
            {
              set(target2, prop2, newValue2) {
                return Reflect.set(target2, prop2, get.convertedCharacter(newValue2));
              }
            }
          );
          Object.assign(newPack, newValue);
          return Reflect.set(target, prop, newPack);
        },
        defineProperty(target, prop, descriptor) {
          if (typeof prop == "string" && prop.startsWith("mode_extension_")) {
            prop = prop.slice("mode_extension_".length);
          }
          return Reflect.defineProperty(target, prop, descriptor);
        }
      }
    ));
    __publicField(this, "characterFilter", {});
    __publicField(this, "characterSort", new Proxy(
      {},
      {
        get(target, prop, receiver) {
          if (typeof prop == "string" && prop.startsWith("mode_extension_")) {
            prop = prop.slice("mode_extension_".length);
          }
          return Reflect.get(target, prop, receiver);
        },
        set(target, prop, value, receiver) {
          if (typeof prop == "string" && prop.startsWith("mode_extension_")) {
            prop = prop.slice("mode_extension_".length);
          }
          return Reflect.set(target, prop, value, receiver);
        },
        defineProperty(target, prop, descriptor) {
          if (typeof prop == "string" && prop.startsWith("mode_extension_")) {
            prop = prop.slice("mode_extension_".length);
          }
          return Reflect.defineProperty(target, prop, descriptor);
        }
      }
    ));
    __publicField(this, "characterReplace", {});
    __publicField(this, "characterSubstitute", {});
    __publicField(this, "characterAppend", {});
    __publicField(this, "characterInitFilter", {});
    __publicField(this, "characterGuozhanFilter", ["mode_guozhan"]);
    __publicField(this, "dynamicTranslate", {});
    __publicField(this, "cardPack", new Proxy(
      {},
      {
        get(target, prop, receiver) {
          if (typeof prop == "string" && prop.startsWith("mode_extension_")) {
            prop = prop.slice("mode_extension_".length);
          }
          return Reflect.get(target, prop, receiver);
        },
        set(target, prop, newValue) {
          if (typeof prop == "string") {
            if (!Reflect.has(target, prop)) {
              Promise.resolve().then(() => {
                ui.updateCardPackMenu.forEach((fun) => fun(prop));
              });
            }
          }
          if (prop.startsWith("mode_extension_")) {
            prop = prop.slice("mode_extension_".length);
          }
          return Reflect.set(target, prop, newValue);
        },
        defineProperty(target, prop, descriptor) {
          if (typeof prop == "string" && prop.startsWith("mode_extension_")) {
            prop = prop.slice("mode_extension_".length);
          }
          return Reflect.defineProperty(target, prop, descriptor);
        }
      }
    ));
    __publicField(this, "cardBingzhu", {});
    __publicField(this, "duplicatePrefix", {
      sb: "\u8C0B",
      re: "\u754C",
      xin: "\u65B0",
      std: "\u6807",
      jd: "\u9F0E",
      jsrg: "\u6545",
      sxrm: "\u9B54",
      mb: "\u624B\u6740",
      mobile: "\u624B\u6740",
      tw: "TW",
      dc: "\u65B0\u6740",
      decade: "\u65B0\u6740",
      ol: "OL"
    });
    __publicField(this, "cardPackInfo", {});
    __publicField(this, "skin", {});
    __publicField(this, "onresize", []);
    __publicField(this, "onphase", []);
    __publicField(this, "onwash", []);
    __publicField(this, "onround", [
      function roundSkillCheck(event) {
        return !event.skill;
      }
    ]);
    __publicField(this, "onover", []);
    __publicField(this, "ondb", []);
    __publicField(this, "ondb2", []);
    __publicField(this, "chatHistory", []);
    __publicField(this, "animate", {
      skill: {},
      card: {}
    });
    __publicField(this, "onload", []);
    __publicField(this, "onload2", []);
    __publicField(this, "onprepare", []);
    __publicField(this, "arenaReady", [
      //提前缓存表情包
      function() {
        if (typeof game.getFileList !== "function") return;
        _status.emotion_cache = {};
        const findFiles = function(name2) {
          const srcBase2 = `${lib.assetURL}image/emotion/${name2}/`;
          game.getFileList(
            srcBase2,
            function(folders, files) {
              if (!files.length) {
                return;
              }
              _status.emotion_cache[name2] = files.sort((a, b) => parseInt(a.split(".")[0]) - parseInt(b.split(".")[0]));
            },
            () => {
            }
          );
        };
        const srcBase = `${lib.assetURL}image/emotion/`;
        game.getFileList(
          srcBase,
          function(folders, files) {
            if (!folders.length) {
              return;
            }
            for (const folder of folders) {
              if (folder == "throw_emotion") {
                continue;
              }
              _status.emotion_cache[folder] = [];
              findFiles(folder);
            }
          },
          () => {
          }
        );
      },
      //增加ui.window的监听
      function() {
        lib.poptip.init();
      },
      //预处理技能拥有者
      function() {
        var _a, _b;
        _status.skillOwner = {};
        let packSort = [
          "standard",
          "shenhua",
          "yijiang",
          "refresh",
          "extra",
          "sp",
          "xinghuoliaoyuan",
          "sp2",
          "mobile",
          "tw",
          "yingbian",
          "offline",
          "sb",
          "clan",
          "huicui",
          "shiji",
          "bingshi",
          "xianding",
          "jsrg",
          "onlyOL",
          "newjiang",
          "sixiang",
          "sxrm"
        ];
        packSort = packSort.reverse();
        const packs = Object.keys(lib.characterPack).sort((a, b) => {
          return packSort.indexOf(b) - packSort.indexOf(a);
        });
        const map = /* @__PURE__ */ new Map();
        for (let i of packs) {
          for (let j in lib.characterPack[i]) {
            const info = get.character(j);
            if (!info || ((_a = info[4]) == null ? void 0 : _a.includes("unseen"))) {
              continue;
            }
            if (((_b = info[3]) == null ? void 0 : _b.length) > 0) {
              let skills2 = info[3].slice(0);
              for (const skill of skills2) {
                const skillInfo = lib.skill[skill];
                if (!skillInfo) {
                  continue;
                }
                if (!_status.skillOwner[skill]) {
                  _status.skillOwner[skill] = j;
                }
                if (skillInfo.derivation) {
                  const der = skillInfo.derivation.slice(0);
                  for (const skillx of Array.isArray(der) ? der : [der]) {
                    if (!_status.skillOwner[skillx]) {
                      if (!map.has(skillx)) {
                        map.set(skillx, []);
                      }
                      map.get(skillx).add(j);
                    }
                  }
                }
              }
            }
          }
        }
        for (const skill of map.keys()) {
          if (!_status.skillOwner[skill]) {
            _status.skillOwner[skill] = map.get(skill)[0];
          }
        }
      },
      //fullimage卡背css属性载入（决定卡背）
      function() {
        let url = "";
        switch (lib.config.cardback_style) {
          case "official":
            url = "theme/style/cardback/image/official.png";
            break;
          case "feicheng":
            url = "theme/style/cardback/image/feicheng.png";
            break;
          case "liusha":
            url = "theme/style/cardback/image/liusha.png";
            break;
          case "ol":
            url = "theme/style/cardback/image/ol.png";
            break;
          case "new":
            url = "theme/style/cardback/image/new.png";
            break;
          case "wood":
            url = "theme/woodden/wood.jpg";
            break;
          case "music":
            url = "theme/music/wood3.png";
            break;
          case "custom":
            game.getDB("image", "cardback_style", function(fileToLoad) {
              if (!fileToLoad) {
                return;
              }
              var fileReader = new FileReader();
              fileReader.onload = function(fileLoadedEvent) {
                if (ui.css.cardback_stylesheet) {
                  ui.css.cardback_stylesheet.remove();
                }
                ui.css.cardback_stylesheet = lib.init.sheet(
                  ".card:empty,.card.infohidden{background-image:url(" + fileLoadedEvent.target.result + ")}"
                );
                document.documentElement.style.setProperty("--cardback-url", `url(${fileLoadedEvent.target.result})`);
                game.getDB("image", "cardback_style2", function(fileToLoad2) {
                  if (!fileToLoad2) {
                    return;
                  }
                  var fileReader2 = new FileReader();
                  fileReader2.onload = function(fileLoadedEvent2) {
                    if (ui.css.cardback_stylesheet2) {
                      ui.css.cardback_stylesheet2.remove();
                    }
                    ui.css.cardback_stylesheet2 = lib.init.sheet(
                      ".card.infohidden:not(.infoflip){background-image:url(" + fileLoadedEvent2.target.result + ")}"
                    );
                    document.documentElement.style.setProperty("--cardback-url", `url(${fileLoadedEvent2.target.result})`);
                  };
                  fileReader2.readAsDataURL(fileToLoad2, "UTF-8");
                });
              };
              fileReader.readAsDataURL(fileToLoad, "UTF-8");
            });
            return;
          case "default":
          default:
            document.documentElement.style.removeProperty("--cardback-url");
            return;
        }
        document.documentElement.style.setProperty("--cardback-url", `url(${lib.assetURL}/${url})`);
      }
    ]);
    __publicField(this, "onfree", []);
    __publicField(this, "inpile", []);
    __publicField(this, "inpile_nature", []);
    __publicField(this, "extensions", []);
    __publicField(this, "extensionPack", {});
    __publicField(this, "onloadSplashes", [...defaultSplashs]);
    __publicField(this, "cardType", {});
    __publicField(this, "hook", { globalskill: {} });
    __publicField(this, "tempSortSeat");
    __publicField(this, "device");
    __publicField(this, "version");
    __publicField(this, "buildInfo", null);
    __publicField(this, "videos");
    __publicField(this, "node");
    __publicField(this, "playerOL");
    __publicField(this, "db");
    __publicField(this, "hooks", { ...defaultHooks });
    __publicField(this, "announce", new Announce(new EventTarget(), /* @__PURE__ */ new WeakMap()));
    __publicField(this, "objectURL", /* @__PURE__ */ new Map());
    __publicField(this, "hookmap", {});
    __privateAdd(this, _relatedTrigger, {
      get phaseAny() {
        return lib.phaseName;
      }
      //loseAsync: ["lose", "gain", "addToExpansion", "addJudge", "eqiup"],
    });
    __publicField(this, "imported", {});
    __publicField(this, "layoutfixed", ["chess", "tafang", "stone"]);
    __publicField(this, "pinyins", {
      _metadata: {
        shengmu: ["zh", "ch", "sh", "b", "p", "m", "f", "d", "t", "l", "n", "g", "k", "h", "j", "q", "x", "r", "z", "c", "s", "y", "w"],
        special_shengmu: ["j", "q", "x", "y"],
        feijiemu: {
          i: ["ing", "iu", "ie", "in"],
          u: ["ui", "un"],
          \u00FC: ["\xFCe", "\xFCn"]
        },
        zhengtirendu: ["zhi", "chi", "shi", "ri", "zi", "ci", "si"],
        yunjiao: {
          \u4E00\u9EBB: ["a", "ia", "ua"],
          \u4E8C\u6CE2: ["o", "e", "uo"],
          \u4E09\u7686: ["ie", "\xFCe"],
          \u56DB\u5F00: ["ai", "uai"],
          \u4E94\u5FAE: ["ei", "ui"],
          \u516D\u8C6A: ["ao", "iao"],
          \u4E03\u5C24: ["ou", "iu"],
          \u516B\u5BD2: ["an", "ian", "uan", "\xFCan"],
          \u4E5D\u6587: ["en", "in", "un", "\xFCn"],
          \u5341\u5510: ["ang", "iang", "uang"],
          \u5341\u4E00\u5E9A: ["eng", "ing", "ong", "ung"],
          \u5341\u4E8C\u9F50: ["i", "er", "\xFC"],
          \u5341\u4E09\u652F: ["-i"],
          \u5341\u56DB\u59D1: ["u"]
        }
      }
    });
    __publicField(this, "yingbian", {
      condition: {
        color: /* @__PURE__ */ new Map([
          ["zhuzhan", "wood"],
          ["kongchao", "soil"],
          ["fujia", "orange"],
          ["canqu", "fire"],
          ["force", "metal"]
        ]),
        complex: /* @__PURE__ */ new Map([
          [
            "zhuzhan",
            function(evt) {
              const yingbianZhuzhan = game.createEvent("yingbianZhuzhan");
              yingbianZhuzhan.player = evt.player;
              yingbianZhuzhan.card = evt.card;
              yingbianZhuzhan._trigger = evt;
              yingbianZhuzhan.yingbianZhuzhanAI = evt.yingbianZhuzhanAI;
              yingbianZhuzhan.afterYingbianZhuzhan = evt.afterYingbianZhuzhan;
              yingbianZhuzhan.setContent([
                async (event) => {
                  event._global_waiting = true;
                  event.send = (player, card, source, targets, id, id2, yingbianZhuzhanAI, skillState) => {
                    if (skillState) {
                      player.applySkills(skillState);
                    }
                    var type = get.type2(card), str = get.translation(source);
                    if (targets && targets.length) {
                      str += `\u5BF9${get.translation(targets)}`;
                    }
                    str += `\u4F7F\u7528\u4E86${get.translation(card)}\uFF0C\u662F\u5426\u5F03\u7F6E\u4E00\u5F20${get.translation(type)}\u4E3A\u5176\u52A9\u6218\uFF1F`;
                    player.chooseCard({
                      filterCard: (card2, player2) => get.type2(card2) == type && lib.filter.cardDiscardable(card2, player2),
                      prompt: str,
                      position: "h",
                      _global_waiting: true,
                      id,
                      id2,
                      ai: typeof yingbianZhuzhanAI == "function" ? yingbianZhuzhanAI(player, card, source, targets) : (cardx) => {
                        var info = get.info(card);
                        if (info && info.ai && info.ai.yingbian) {
                          var ai2 = info.ai.yingbian(card, source, targets, player);
                          if (!ai2) {
                            return 0;
                          }
                          return ai2 - get.value(cardx);
                        } else if (get.attitude(player, source) <= 0) {
                          return 0;
                        }
                        return 5 - get.value(cardx);
                      }
                    });
                    if (!game.online) {
                      return;
                    }
                    _status.event._resultid = id;
                    game.resume();
                  };
                },
                async (event, trigger, player) => {
                  var type = get.type2(event.card);
                  event.list = game.filterPlayer(
                    (current) => current != player && current.countCards("h") > 0 && (_status.connectMode || current.hasCard((cardx) => get.type2(cardx) == type, "h"))
                  ).sortBySeat(_status.currentPhase || player);
                  event.id = get.id();
                },
                async (event, trigger, player) => {
                  if (!event.list.length) {
                    event.finish();
                  } else if (_status.connectMode && (event.list[0].isOnline() || event.list[0] == game.me)) {
                    event.goto(4);
                  } else {
                    event.send(
                      event.current = event.list.shift(),
                      event.card,
                      player,
                      trigger.targets,
                      event.id,
                      trigger.parent.id,
                      trigger.yingbianZhuzhanAI
                    );
                  }
                },
                async (event) => {
                  if (event._result.bool) {
                    event.zhuzhanresult = event.current;
                    event.zhuzhanresult2 = event._result;
                    if (event.current != game.me) {
                      game.delayx();
                    }
                    event.goto(8);
                  } else {
                    event.goto(2);
                  }
                },
                async (event, trigger, player) => {
                  var id = event.id, sendback = (result, player2) => {
                    if (result && result.id == id && !event.zhuzhanresult && result.bool) {
                      event.zhuzhanresult = player2;
                      event.zhuzhanresult2 = result;
                      game.broadcast("cancel", id);
                      if (_status.event.id == id && _status.event.name == "chooseCard" && _status.paused) {
                        return () => {
                          event.resultOL = _status.event.resultOL;
                          ui.click.cancel();
                          if (ui.confirm) {
                            ui.confirm.close();
                          }
                        };
                      }
                    } else if (_status.event.id == id && _status.event.name == "chooseCard" && _status.paused) {
                      return () => event.resultOL = _status.event.resultOL;
                    }
                  }, withme = false, withol = false, list = event.list;
                  for (var i = 0; i < list.length; i++) {
                    var current = list[i];
                    if (current.isOnline()) {
                      withol = true;
                      current.wait(sendback);
                      current.send(
                        event.send,
                        current,
                        event.card,
                        player,
                        trigger.targets,
                        event.id,
                        trigger.parent.id,
                        trigger.yingbianZhuzhanAI,
                        get.skillState(current)
                      );
                      list.splice(i--, 1);
                    } else if (current == game.me) {
                      withme = true;
                      event.send(
                        current,
                        event.card,
                        player,
                        trigger.targets,
                        event.id,
                        trigger.parent.id,
                        trigger.yingbianZhuzhanAI
                      );
                      list.splice(i--, 1);
                    }
                  }
                  if (!withme) {
                    event.goto(6);
                  }
                  if (_status.connectMode && (withme || withol)) {
                    game.players.forEach((value) => {
                      if (value != player) {
                        value.showTimer();
                      }
                    });
                  }
                  event.withol = withol;
                },
                async (event) => {
                  if (!event._result || !event._result.bool || event.zhuzhanresult) {
                    return;
                  }
                  game.broadcast("cancel", event.id);
                  event.zhuzhanresult = game.me;
                  event.zhuzhanresult2 = event._result;
                },
                async (event) => {
                  if (event.withol && !event.resultOL) {
                    game.pause();
                  }
                },
                async (event) => {
                  game.players.forEach((value) => value.hideTimer());
                },
                async (event, trigger, player) => {
                  if (event.zhuzhanresult) {
                    var target = event.zhuzhanresult;
                    target.line(player, "green");
                    target.modedDiscard(event.zhuzhanresult2.cards);
                    if (typeof event.afterYingbianZhuzhan == "function") {
                      event.afterYingbianZhuzhan(event, trigger);
                    }
                    var yingbianCondition = event.name.slice(8).toLowerCase(), yingbianConditionTag = `yingbian_${yingbianCondition}_tag`;
                    target.popup(yingbianConditionTag, lib.yingbian.condition.color.get(yingbianCondition));
                    game.log(target, "\u54CD\u5E94\u4E86", player, "\u53D1\u8D77\u7684", yingbianConditionTag);
                    target.addExpose(0.2);
                    event.result = {
                      bool: true
                    };
                  } else {
                    event.result = {
                      bool: false
                    };
                  }
                }
              ]);
              yingbianZhuzhan._args = Array.from(arguments);
              return yingbianZhuzhan;
            }
          ]
        ]),
        simple: /* @__PURE__ */ new Map([
          ["kongchao", (event) => !event.player.countCards("h")],
          ["fujia", (event) => event.player.isMaxHandcard()],
          ["canqu", (event) => event.player.getHp() == 1]
        ])
      },
      effect: /* @__PURE__ */ new Map([
        [
          "add",
          (event, trigger, player) => {
            trigger.yingbian_addTarget = true;
          }
        ],
        [
          "remove",
          (event, trigger, player) => {
            trigger.yingbian_removeTarget = true;
          }
        ],
        [
          "damage",
          (event, trigger, player) => {
            if (typeof trigger.baseDamage != "number") {
              trigger.baseDamage = 1;
            }
            trigger.baseDamage++;
            game.log(event.card, "\u7684\u4F24\u5BB3\u503C\u57FA\u6570+1");
          }
        ],
        [
          "draw",
          (event, trigger, player) => {
            player.draw();
          }
        ],
        [
          "gain",
          (event, trigger, player) => {
            const cardx = trigger.respondTo;
            if (cardx && cardx[1] && cardx[1].cards && cardx[1].cards.filterInD("od").length) {
              player.gain(cardx[1].cards.filterInD("od"), "gain2");
            }
          }
        ],
        [
          "hit",
          (event, trigger, player) => {
            trigger.directHit.addArray(game.players).addArray(game.dead);
            game.log(event.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
          }
        ],
        [
          "all",
          (event, trigger, player) => {
            event.card.yingbian_all = true;
            game.log(event.card, "\u6267\u884C\u6240\u6709\u9009\u9879");
          }
        ]
      ]),
      prompt: /* @__PURE__ */ new Map([
        ["add", "\u76EE\u6807+1"],
        ["remove", "\u76EE\u6807-1"],
        ["damage", "\u4F24\u5BB3+1"],
        ["draw", "\u6478\u4E00\u5F20\u724C"],
        ["gain", "\u83B7\u5F97\u54CD\u5E94\u7684\u724C"],
        ["hit", "\u6B64\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94"],
        ["all", "\u65E0\u89C6\u6761\u4EF6\u6267\u884C\u6240\u6709\u9009\u9879"]
      ])
    });
    __publicField(this, "stratagemBuff", {
      cost: /* @__PURE__ */ new Map([
        ["sha", 1],
        ["shan", 1],
        ["juedou", 2],
        ["huogong", 2],
        ["tao", 3]
      ]),
      // step hook
      effect: /* @__PURE__ */ new Map([
        [
          "sha",
          (event, option) => {
            if (event.step != 0 || option.state != "end") {
              return;
            }
            game.log(event.player, "\u89E6\u53D1\u4E86\u5F3A\u5316\u6548\u679C");
            game.log(
              event.card,
              "\u62B5\u6D88\u6240\u9700\u8981\u7684",
              new lib.element.VCard({
                name: "shan"
              }),
              "\u6570+1"
            );
            const map = event.customArgs;
            game.players.concat(game.dead).forEach((current) => {
              const id = current.playerid;
              if (!map[id]) {
                map[id] = {};
              }
              if (typeof map[id].shanRequired == "number") {
                map[id].shanRequired++;
              } else {
                map[id].shanRequired = 2;
              }
            });
          }
        ],
        [
          "shan",
          (event, option) => {
            if (event.step != 0 || option.state != "end") {
              return;
            }
            game.log(event.player, "\u89E6\u53D1\u4E86\u5F3A\u5316\u6548\u679C");
            game.log(
              "\u4F7F\u7528",
              event.card,
              "\u65F6\u89C6\u4E3A\u4E24\u5F20",
              new lib.element.VCard({
                name: "shan"
              }),
              "\u7684\u6548\u679C"
            );
            event.player.when("useCard").filter((evt) => evt == event).step(async (event2, trigger, player) => {
              const evt = trigger.getParent(2);
              if (!evt.shanRequired) {
                evt.shanRequired = 0;
              }
              evt.shanRequired--;
            });
          }
        ],
        [
          "juedou",
          (event, option) => {
            if (event.step != 0 || option.state != "end") {
              return;
            }
            game.log(event.player, "\u89E6\u53D1\u4E86\u5F3A\u5316\u6548\u679C");
            game.log("\u5BF9", event.card, "\u7684\u76EE\u6807\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F24\u5BB3+1");
            event.player.when({
              source: "damageBegin1"
            }).filter((evt) => evt.getParent(2) == event && event.targets.includes(evt.player)).step(async (event2, trigger) => {
              trigger.num++;
            });
          }
        ],
        [
          "huogong",
          (event, option) => {
            if (event.step != 0 || option.state != "end") {
              return;
            }
            game.log(event.player, "\u89E6\u53D1\u4E86\u5F3A\u5316\u6548\u679C");
            game.log(event.card, "\u9020\u6210\u7684\u4F24\u5BB3+1");
            event.baseDamage++;
          }
        ],
        [
          "tao",
          (event, option) => {
            if (event.step != 0 || option.state != "end") {
              return;
            }
            game.log(event.player, "\u89E6\u53D1\u4E86\u5F3A\u5316\u6548\u679C");
            game.log(event.card, "\u56DE\u590D\u7684\u4F53\u529B+1");
            event.baseDamage++;
          }
        ]
      ]),
      prompt: /* @__PURE__ */ new Map([
        [
          "sha",
          /**
           * @type {() => string}
           */
          () => `\u62B5\u6D88\u6240\u9700\u8981\u7684\u3010${get.translation("shan")}\u3011\u6570+1\u3002`
        ],
        [
          "shan",
          /**
           * @type {() => string}
           */
          () => `\u4F7F\u7528\u65F6\u89C6\u4E3A\u4E24\u5F20\u3010${get.translation("shan")}\u3011\u7684\u6548\u679C\u3002`
        ],
        ["juedou", () => "\u5BF9\u6B64\u724C\u7684\u76EE\u6807\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F24\u5BB3+1\u3002"],
        ["huogong", () => "\u9020\u6210\u7684\u4F24\u5BB3+1\u3002"],
        ["tao", () => "\u56DE\u590D\u7684\u4F53\u529B+1\u3002"]
      ])
    });
    __publicField(this, "actualCardName", /* @__PURE__ */ new Map([
      ["\u631F\u4EE4", "\u631F\u5929\u5B50\u4EE5\u4EE4\u8BF8\u4FAF"],
      ["\u9739\u96F3\u6295\u77F3\u8F66", "\u9739\u96F3\u8F66"],
      ["\u91D1\u7B8D\u68D2", "\u5982\u610F\u91D1\u7B8D\u68D2"],
      ["\u6251\u514B", ""]
    ]));
    __publicField(this, "respondMap", {
      sha: ["shan"],
      wanjian: ["shan"],
      qizhengxiangsheng: ["sha", "shan"],
      juedou: ["sha"],
      nanman: ["sha"],
      jiedao: ["sha"],
      //所有锦囊都可以用无懈可击响应
      trick: ["wuxie"],
      //所有伤害牌都可以用草船借箭响应
      damage: ["caochuan"],
      //所有基本牌或普通锦囊牌都可以响应
      all: [],
      //也可以放函数
      khquanjiu: ["jiu", (card, player) => get.number(card, player) == 9]
    });
    __privateAdd(this, _poptip, new PoptipManager());
    __publicField(this, "commonArea", /* @__PURE__ */ new Map([
      [
        "renku",
        {
          /**翻译名 */
          translate: "\u4EC1\u5E93",
          /** 存牌的区域名，_status.renku即是仁库这一区域 */
          areaStatusName: "renku",
          /** #player.lose和game.cardsGotoSpecial中的参数名，用于指向区域 */
          toName: "toRenku",
          /** #player.gain/.addToExpansion中的参数名，表示来源区域 */
          fromName: "fromRenku",
          /** 处理添加到相应区域中的卡牌，由于仁库需要处理溢出，所以采用事件的content*/
          async addHandeler(event, trigger, player) {
            const { cards } = event;
            _status.renku.addArray(
              cards.filter(function(card) {
                return !card.willBeDestroyed("renku", null, event.relatedEvent);
              })
            );
            if (_status.renku.length > 6) {
              const cards2 = _status.renku.splice(0, _status.renku.length - 6);
              game.log(cards2, "\u4ECE\u4EC1\u5E93\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
              await game.cardsDiscard(cards2).set("outRange", true).set("fromRenku", true);
            }
            game.updateRenku();
          },
          /** 处理从相应区域中移出的卡牌*/
          async removeHandeler(event, trigger, player) {
            _status.renku.removeArray(event.cards);
            game.updateRenku();
          }
        }
      ]
    ]));
    __publicField(this, "characterDialogGroup", {
      \u6536\u85CF: function(name2, capt) {
        return lib.config.favouriteCharacter.includes(name2) ? capt : null;
      },
      \u6700\u8FD1: function(name2, capt) {
        var list = get.config("recentCharacter") || [];
        return list.includes(name2) ? capt : null;
      }
    });
    __publicField(this, "configMenu", {
      general: {
        name: "\u901A\u7528",
        config: {
          low_performance: {
            name: "\u6D41\u7545\u6A21\u5F0F",
            init: false,
            intro: "\u51CF\u5C11\u90E8\u5206\u6E38\u620F\u7279\u6548\uFF0C\u63D0\u9AD8\u6E38\u620F\u901F\u5EA6",
            onclick(bool) {
              game.saveConfig("low_performance", bool);
              if (bool) {
                ui.window.classList.add("low_performance");
              } else {
                ui.window.classList.remove("low_performance");
              }
            }
          },
          compatible: {
            name: "\u517C\u5BB9\u6A21\u5F0F",
            init: true,
            intro: "\u63D0\u4F9B\u90E8\u5206\u5373\u5C06\u5E9F\u5F03api\u7684\u5B9E\u73B0\uFF0C\u4F7F\u7528\u8001\u6269\u5C55\u65F6\u5EFA\u8BAE\u5F00\u542F\u3002<br/>\u6CE8\uFF1A\u8FD9\u4E9Bapi\u5C06\u5728\u4E0B\u4E2A\u7248\u672C\u79FB\u9664\uFF0C\u6269\u5C55\u4F5C\u8005\u8BF7\u5173\u95ED\u6B64\u9009\u9879\u4EE5\u8FDB\u884C\u9002\u914D\u3002\uFF08\u91CD\u542F\u540E\u751F\u6548\uFF09",
            restart: true
          },
          ignore_error: {
            name: "\u65E0\u89C6\u62A5\u9519",
            init: false,
            intro: "\u4E0D\u4EE5\u5F39\u7A97\u5F62\u5F0F\u62A5\u9519\u3002<br/>\u6CE8\uFF1A\u6B64\u9009\u9879\u4EC5\u4FDD\u8BC1\u90E8\u5206\u4E0D\u5F71\u54CD\u8FD0\u884C\u7684\u9519\u8BEF\u4E0D\u4F1A\u4EE4\u6E38\u620F\u5361\u6B7B\uFF0C\u4E0D\u4FDD\u8BC1\u62A5\u9519\u540E\u7ED3\u7B97\u6B63\u5E38\u3002\u5F71\u54CD\u6E38\u620F\u8FD0\u884C\u7684\u9519\u8BEF\u8BF7\u901A\u77E5\u6269\u5C55\u4F5C\u8005\u9002\u914D\u3002"
          },
          confirm_exit: {
            name: "\u786E\u8BA4\u9000\u51FA",
            init: false,
            intro: "\u79BB\u5F00\u6E38\u620F\u524D\u5F39\u51FA\u786E\u8BA4\u5BF9\u8BDD\u6846"
          },
          show_splash: {
            name: "\u663E\u793A\u5F00\u59CB\u754C\u9762",
            intro: "\u6E38\u620F\u5F00\u59CB\u524D\u8FDB\u5165\u6A21\u5F0F\u9009\u62E9\u753B\u9762",
            init: "init",
            item: {
              off: "\u5173\u95ED",
              init: "\u9996\u6B21\u542F\u52A8",
              always: "\u4FDD\u6301\u5F00\u542F"
            }
          },
          game_speed: {
            name: "\u6E38\u620F\u901F\u5EA6",
            init: "mid",
            item: {
              vslow: "\u6162",
              slow: "\u8F83\u6162",
              mid: "\u4E2D",
              fast: "\u8F83\u5FEB",
              vfast: "\u5FEB",
              vvfast: "\u5F88\u5FEB"
            },
            intro: "\u8BBE\u7F6E\u4E0D\u540C\u6E38\u620F\u64CD\u4F5C\u95F4\u7684\u65F6\u95F4\u95F4\u9694"
          },
          sync_speed: {
            name: "\u9650\u5236\u7ED3\u7B97\u901F\u5EA6",
            intro: "\u5728\u52A8\u753B\u7ED3\u7B97\u5B8C\u6210\u524D\u4E0D\u6267\u884C\u4E0B\u4E00\u6B65\u64CD\u4F5C\uFF0C\u5F00\u542F\u540E\u6E38\u620F\u64CD\u4F5C\u7684\u95F4\u9694\u66F4\u957F\u4F46\u753B\u9762\u66F4\u6D41\u7545\uFF0C\u5728\u6E38\u620F\u8F83\u5361\u65F6\u5EFA\u8BAE\u5F00\u542F",
            init: true
          },
          keep_awake: {
            name: "\u5C4F\u5E55\u5E38\u4EAE",
            init: false,
            unfrequent: true,
            intro: "\u9632\u6B62\u5C4F\u5E55\u81EA\u52A8\u5173\u95ED<br>\u6CE8\uFF1A\u65E7\u7248\u672C\u901A\u8FC7NoSleep.js\u5B9E\u73B0\u7684\u5C4F\u5E55\u5E38\u4EAE\u53EF\u80FD\u4F1A\u5F71\u54CD\u5916\u7F6E\u97F3\u9891\u7684\u97F3\u91CF",
            onclick(bool) {
              game.saveConfig("keep_awake", bool);
              if (bool) {
                if (window.plugins && window.plugins.insomnia) {
                  window.plugins.insomnia.keepAwake();
                } else if (window.noSleep) {
                  document.addEventListener(
                    lib.config.touchscreen ? "touchend" : "click",
                    function enableNoSleepX() {
                      document.removeEventListener(lib.config.touchscreen ? "touchend" : "click", enableNoSleepX, false);
                      window.noSleep.enable();
                    },
                    false
                  );
                }
              } else {
                if (window.plugins && window.plugins.insomnia) {
                  window.plugins.insomnia.allowSleepAgain();
                } else if (window.noSleep) {
                  window.noSleep.disable();
                }
              }
            }
          },
          mount_combine: {
            name: "\u5408\u5E76\u5750\u9A91\u680F",
            init: false,
            unfrequent: true,
            intro: "<li>\u5C06\u8FDB\u653B\u5750\u9A91\u680F\u548C\u9632\u5FA1\u5750\u9A91\u680F\u5408\u5E76\u4E3A\u540C\u4E00\u4E2A\u4F4D\u7F6E\uFF08\u91CD\u542F\u540E\u751F\u6548\uFF09\u3002",
            restart: true
          },
          auto_confirm: {
            name: "\u81EA\u52A8\u786E\u8BA4",
            init: true,
            unfrequent: true,
            intro: "\u5F53\u5019\u9009\u76EE\u6807\u53EA\u67091\u4E2A\u65F6\uFF0C\u70B9\u51FB\u76EE\u6807\u540E\u65E0\u9700\u518D\u70B9\u51FB\u786E\u8BA4"
          },
          skip_shan: {
            name: "\u65E0\u95EA\u81EA\u52A8\u53D6\u6D88",
            init: false,
            unfrequent: true,
            intro: "\u5F53\u81EA\u5DF1\u9700\u8981\u4F7F\u7528\u6216\u6253\u51FA\u3010\u95EA\u3011\u65F6\uFF0C\u82E5\u81EA\u5DF1\u6CA1\u6709\u3010\u95EA\u3011\uFF0C\u5219\u8DF3\u8FC7\u8BE5\u6B65\u9AA4"
          },
          unauto_choose: {
            name: "\u62C6\u987A\u624B\u724C\u9009\u62E9",
            init: false,
            unfrequent: true,
            intro: "\u62C6\u724C\u6216\u8005\u987A\u724C\u65F6\uFF0C\u5C31\u7B97\u53EA\u80FD\u9009\u62E9\u5BF9\u65B9\u7684\u624B\u724C\u4F9D\u7136\u624B\u52A8\u9009\u62E9"
          },
          wuxie_self: {
            name: "\u4E0D\u65E0\u61C8\u81EA\u5DF1",
            init: true,
            unfrequent: true,
            intro: "\u81EA\u5DF1\u4F7F\u7528\u7684\u5355\u76EE\u6807\u666E\u901A\u9526\u56CA\u5373\u5C06\u751F\u6548\u65F6\uFF0C\u4E0D\u8BE2\u95EE\u65E0\u61C8"
          },
          tao_enemy: {
            name: "\u4E0D\u5BF9\u654C\u65B9\u51FA\u6843",
            init: false,
            intro: "\u53CC\u65B9\u9635\u8425\u660E\u786E\u7684\u6A21\u5F0F\u4E2D\uFF08\u5982\u5BF9\u51B3\uFF09\uFF0C\u654C\u65B9\u89D2\u8272\u6FD2\u6B7B\u65F6\u4E0D\u8BE2\u95EE\u51FA\u6843",
            unfrequent: true
          },
          enable_drag: {
            name: "\u542F\u7528\u62D6\u62FD",
            init: true,
            intro: "\u6309\u4F4F\u5361\u724C\u540E\u53EF\u5C06\u5361\u724C\u62D6\u81F3\u76EE\u6807",
            unfrequent: true
          },
          enable_dragline: {
            name: "\u62D6\u62FD\u6307\u793A\u7EBF",
            init: true,
            unfrequent: true,
            intro: "\u62D6\u62FD\u65F6\u663E\u793A\u865A\u7EBF\uFF0C\u53EF\u80FD\u964D\u4F4E\u6E38\u620F\u901F\u5EA6"
          },
          enable_touchdragline: {
            name: "\u62D6\u62FD\u6307\u793A\u7EBF",
            init: false,
            unfrequent: true,
            intro: "\u62D6\u62FD\u65F6\u663E\u793A\u865A\u7EBF\uFF0C\u53EF\u80FD\u964D\u4F4E\u6E38\u620F\u901F\u5EA6"
          },
          // enable_pressure:{
          // 	name:'启用压感',
          // 	init:false,
          // 	intro:'开启后可通过按压执行操作',
          // 	unfrequent:true,
          // },
          // pressure_taptic:{
          // 	name:'触觉反馈',
          // 	init:false,
          // 	intro:'开启后按压操作执行时将产生震动',
          // 	unfrequent:true,
          // },
          // pressure_click:{
          // 	name:'按压操作',
          // 	init:'pause',
          // 	intro:'在空白区域按压时的操作',
          // 	unfrequent:true,
          // 	item:{
          // 		pause:'暂停',
          // 		config:'选项',
          // 		auto:'托管',
          // 	}
          // },
          touchscreen: {
            name: "\u89E6\u5C4F\u6A21\u5F0F",
            init: false,
            restart: true,
            unfrequent: true,
            intro: "\u5F00\u542F\u540E\u53EF\u4F7F\u89E6\u5C4F\u8BBE\u5907\u53CD\u5E94\u66F4\u5FEB\uFF0C\u4F46\u65E0\u6CD5\u4F7F\u7528\u9F20\u6807\u64CD\u4F5C",
            onclick(bool) {
              if (get.is.nomenu("touchscreen", bool)) {
                return false;
              }
              game.saveConfig("touchscreen", bool);
            }
          },
          swipe: {
            name: "\u6ED1\u52A8\u624B\u52BF",
            init: true,
            unfrequent: true,
            intro: "\u5728\u975E\u6EDA\u52A8\u533A\u57DF\u5411\u56DB\u4E2A\u65B9\u5411\u6ED1\u52A8\u53EF\u6267\u884C\u5BF9\u5E94\u64CD\u4F5C"
          },
          swipe_down: {
            name: "\u4E0B\u5212\u64CD\u4F5C",
            init: "menu",
            unfrequent: true,
            intro: "\u5411\u4E0B\u6ED1\u52A8\u65F6\u6267\u884C\u7684\u64CD\u4F5C",
            item: {
              system: "\u663E\u793A\u6309\u94AE",
              menu: "\u6253\u5F00\u83DC\u5355",
              pause: "\u5207\u6362\u6682\u505C",
              auto: "\u5207\u6362\u6258\u7BA1",
              chat: "\u663E\u793A\u804A\u5929",
              off: "\u5173\u95ED"
            },
            onclick(item) {
              if (get.is.nomenu("swipe_down", item)) {
                return false;
              }
              game.saveConfig("swipe_down", item);
            }
          },
          swipe_up: {
            name: "\u4E0A\u5212\u64CD\u4F5C",
            intro: "\u5411\u4E0A\u6ED1\u52A8\u65F6\u6267\u884C\u7684\u64CD\u4F5C",
            init: "auto",
            unfrequent: true,
            item: {
              system: "\u663E\u793A\u6309\u94AE",
              menu: "\u6253\u5F00\u83DC\u5355",
              pause: "\u5207\u6362\u6682\u505C",
              auto: "\u5207\u6362\u6258\u7BA1",
              chat: "\u663E\u793A\u804A\u5929",
              off: "\u5173\u95ED"
            },
            onclick(item) {
              if (get.is.nomenu("swipe_up", item)) {
                return false;
              }
              game.saveConfig("swipe_up", item);
            }
          },
          swipe_left: {
            name: "\u5DE6\u5212\u64CD\u4F5C",
            intro: "\u5411\u5DE6\u6ED1\u52A8\u65F6\u6267\u884C\u7684\u64CD\u4F5C",
            init: "system",
            unfrequent: true,
            item: {
              system: "\u663E\u793A\u6309\u94AE",
              menu: "\u6253\u5F00\u83DC\u5355",
              pause: "\u5207\u6362\u6682\u505C",
              auto: "\u5207\u6362\u6258\u7BA1",
              chat: "\u663E\u793A\u804A\u5929",
              off: "\u5173\u95ED"
            },
            onclick(item) {
              if (get.is.nomenu("swipe_left", item)) {
                return false;
              }
              game.saveConfig("swipe_left", item);
            }
          },
          swipe_right: {
            name: "\u53F3\u5212\u64CD\u4F5C",
            intro: "\u5411\u53F3\u6ED1\u52A8\u65F6\u6267\u884C\u7684\u64CD\u4F5C",
            init: "system",
            unfrequent: true,
            item: {
              system: "\u663E\u793A\u6309\u94AE",
              menu: "\u6253\u5F00\u83DC\u5355",
              pause: "\u5207\u6362\u6682\u505C",
              auto: "\u5207\u6362\u6258\u7BA1",
              chat: "\u663E\u793A\u804A\u5929",
              off: "\u5173\u95ED"
            },
            onclick(item) {
              if (get.is.nomenu("swipe_right", item)) {
                return false;
              }
              game.saveConfig("swipe_right", item);
            }
          },
          round_menu_func: {
            name: "\u89E6\u5C4F\u6309\u94AE\u64CD\u4F5C",
            intro: "\u70B9\u51FB\u5C4F\u5E55\u4E2D\u5706\u5F62\u6309\u94AE\u65F6\u6267\u884C\u7684\u64CD\u4F5C",
            init: "system",
            unfrequent: true,
            item: {
              system: "\u663E\u793A\u6309\u94AE",
              menu: "\u6253\u5F00\u83DC\u5355",
              pause: "\u5207\u6362\u6682\u505C",
              auto: "\u5207\u6362\u6258\u7BA1"
            },
            onclick(item) {
              if (get.is.nomenu("round_menu_func", item)) {
                return false;
              }
              game.saveConfig("round_menu_func", item);
            }
          },
          enable_vibrate: {
            name: "\u5F00\u542F\u9707\u52A8",
            intro: "\u56DE\u5408\u5F00\u59CB\u65F6\u4F7F\u624B\u673A\u9707\u52A8",
            init: false
          },
          right_click: {
            name: "\u53F3\u952E\u64CD\u4F5C",
            init: "pause",
            intro: "\u5728\u7A7A\u767D\u533A\u57DF\u70B9\u51FB\u53F3\u952E\u65F6\u7684\u64CD\u4F5C",
            unfrequent: true,
            item: {
              pause: "\u6682\u505C",
              shortcut: "\u5DE5\u5177",
              config: "\u9009\u9879",
              auto: "\u6258\u7BA1"
            },
            onclick(item) {
              if (get.is.nomenu("right_click", item)) {
                return false;
              }
              game.saveConfig("right_click", item);
            }
          },
          longpress_info: {
            name: "\u957F\u6309\u663E\u793A\u4FE1\u606F",
            init: true,
            unfrequent: true,
            restart: true,
            intro: "\u957F\u6309\u540E\u5F39\u51FA\u83DC\u5355"
          },
          right_info: {
            name: "\u53F3\u952E\u663E\u793A\u4FE1\u606F",
            init: true,
            unfrequent: true,
            restart: true,
            intro: "\u53F3\u952E\u70B9\u51FB\u540E\u5F39\u51FA\u83DC\u5355"
          },
          hover_all: {
            name: "\u60AC\u505C\u663E\u793A\u4FE1\u606F",
            init: true,
            unfrequent: true,
            restart: true,
            intro: "\u60AC\u505C\u540E\u5F39\u51FA\u83DC\u5355"
          },
          hover_handcard: {
            name: "\u60AC\u505C\u624B\u724C\u663E\u793A\u4FE1\u606F",
            init: true,
            unfrequent: true,
            intro: "\u60AC\u505C\u624B\u724C\u540E\u5F39\u51FA\u83DC\u5355"
          },
          hoveration: {
            name: "\u60AC\u505C\u83DC\u5355\u5F39\u51FA\u65F6\u95F4",
            unfrequent: true,
            intro: "\u9F20\u6807\u79FB\u81F3\u76EE\u6807\u5230\u5F39\u51FA\u83DC\u5355\u7684\u65F6\u95F4\u95F4\u9694",
            init: "1000",
            item: {
              500: "0.5\u79D2",
              700: "0.7\u79D2",
              1e3: "1\u79D2",
              1500: "1.5\u79D2",
              2500: "2.5\u79D2"
            }
          },
          doubleclick_intro: {
            name: "\u53CC\u51FB\u663E\u793A\u6B66\u5C06\u8D44\u6599",
            init: true,
            unfrequent: true,
            intro: "\u53CC\u51FB\u6B66\u5C06\u5934\u50CF\u540E\u663E\u793A\u5176\u8D44\u6599\u5361"
          },
          choose_all_button: {
            name: "\u542F\u7528\u5168\u9009/\u53CD\u9009\u6309\u94AE",
            init: true,
            unfrequent: true,
            intro: "\u5728\u9009\u62E9\u5927\u91CF\u7684\u724C\u65F6\u63D0\u4F9B\u5168\u9009/\u53CD\u9009\u529F\u80FD<br><br>\u5BF9\u4E8E\u90E8\u5206\u6280\u80FD\u53EF\u80FD\u4F1A\u56E0\u4E3A\u5176\u4E3B\u52A8\u9650\u5236\u6216\u8005\u5B58\u5728\u590D\u6742\u7684\u9009\u62E9\u60C5\u51B5\u800C\u5931\u6548"
          },
          clear_FavoriteCharacter: {
            name: "\u6E05\u9664\u5DF2\u6536\u85CF\u6B66\u5C06",
            clear: true,
            unfrequent: true,
            onclick() {
              if (this.innerHTML == "<span>\u786E\u8BA4\u6E05\u9664</span>") {
                game.saveConfig("favouriteCharacter", [], true);
                alert("\u5DF2\u6E05\u9664\u6240\u6709\u6536\u85CF\u6B66\u5C06");
              } else {
                this.innerHTML = "<span>\u786E\u8BA4\u6E05\u9664</span>";
                var that = this;
                setTimeout(function() {
                  that.innerHTML = "<span>\u6E05\u9664\u5DF2\u6536\u85CF\u6B66\u5C06</span>";
                }, 1e3);
              }
            }
          },
          clear_BanCharacter: {
            name: "\u6E05\u9664\u5DF2\u7981\u7528\u6B66\u5C06",
            clear: true,
            unfrequent: true,
            onclick() {
              var _a, _b;
              if (this.innerHTML == "<span>\u786E\u8BA4\u6E05\u9664</span>") {
                if (confirm("\u70B9\u51FB\u786E\u5B9A\u6E05\u9664\u5168\u6A21\u5F0F\u7981\u7528\u6B66\u5C06\uFF0C\u5426\u5219\u6E05\u9664\u5F53\u524D\u6A21\u5F0F\u7981\u7528\u6B66\u5C06")) {
                  lib.config.all.mode.forEach((mode) => game.saveConfig(`${mode}_banned`, [], mode));
                  alert("\u5168\u6A21\u5F0F\u7981\u7528\u6B66\u5C06\u5DF2\u6E05\u9664\uFF01");
                  return;
                }
                game.saveConfig(`${get.mode()}_banned`, [], true);
                alert(`${(_b = (_a = lib.mode[get.mode()]) == null ? void 0 : _a.name) != null ? _b : "\u672C"}\u6A21\u5F0F\u7981\u7528\u6B66\u5C06\u5DF2\u6E05\u9664\uFF01`);
              } else {
                this.innerHTML = "<span>\u786E\u8BA4\u6E05\u9664</span>";
                var that = this;
                setTimeout(function() {
                  that.innerHTML = "<span>\u6E05\u9664\u5DF2\u7981\u7528\u6B66\u5C06</span>";
                }, 1e3);
              }
            }
          },
          clear_RecentCharacter: {
            name: "\u6E05\u9664\u6700\u8FD1\u4F7F\u7528\u6B66\u5C06",
            clear: true,
            unfrequent: true,
            onclick() {
              var _a, _b;
              if (this.innerHTML == "<span>\u786E\u8BA4\u6E05\u9664</span>") {
                if (confirm("\u70B9\u51FB\u786E\u5B9A\u6E05\u9664\u5168\u6A21\u5F0F\u6700\u8FD1\u9009\u5C06\u8BB0\u5F55\uFF0C\u5426\u5219\u6E05\u9664\u5F53\u524D\u6A21\u5F0F\u6700\u8FD1\u9009\u5C06\u8BB0\u5F55")) {
                  lib.config.all.mode.forEach((mode) => game.saveConfig("recentCharacter", [], mode));
                  alert("\u5168\u6A21\u5F0F\u6700\u8FD1\u9009\u5C06\u8BB0\u5F55\u5DF2\u6E05\u9664\uFF01");
                  return;
                }
                game.saveConfig("recentCharacter", [], true);
                alert(`${(_b = (_a = lib.mode[get.mode()]) == null ? void 0 : _a.name) != null ? _b : "\u672C"}\u6A21\u5F0F\u6700\u8FD1\u9009\u5C06\u8BB0\u5F55\u5DF2\u6E05\u9664\uFF01`);
              } else {
                this.innerHTML = "<span>\u786E\u8BA4\u6E05\u9664</span>";
                var that = this;
                setTimeout(function() {
                  that.innerHTML = "<span>\u6E05\u9664\u6700\u8FD1\u4F7F\u7528\u6B66\u5C06</span>";
                }, 1e3);
              }
            }
          },
          video: {
            name: "\u4FDD\u5B58\u5F55\u50CF",
            init: "20",
            intro: "\u6E38\u620F\u7ED3\u675F\u540E\u4FDD\u5B58\u5F55\u50CF\u5728\u6700\u5927\u6761\u6570\uFF0C\u8D85\u8FC7\u540E\u5C06\u4ECE\u6700\u65E9\u7684\u5F55\u50CF\u5F00\u59CB\u5220\u9664\uFF08\u5DF2\u6536\u85CF\u7684\u5F55\u50CF\u4E0D\u8BA1\u5165\u6761\u6570\uFF09",
            item: {
              0: "\u5173\u95ED",
              5: "\u4E94\u5C40",
              10: "\u5341\u5C40",
              20: "\u4E8C\u5341\u5C40",
              50: "\u4E94\u5341\u5C40",
              1e4: "\u65E0\u9650"
            },
            unfrequent: true
          },
          video_default_play_speed: {
            name: "\u9ED8\u8BA4\u5F55\u50CF\u64AD\u653E\u901F\u5EA6",
            init: "1x",
            intro: "\u8BBE\u7F6E\u64AD\u653E\u6E38\u620F\u5F55\u50CF\u65F6\u9ED8\u8BA4\u7684\u64AD\u653E\u901F\u5EA6",
            item: {
              "0.25x": "0.25\u500D\u901F",
              "0.5x": "0.5\u500D\u901F",
              "1x": "\u539F\u901F",
              "1.5x": "1.5\u500D\u901F",
              "2x": "2\u500D\u901F",
              "4x": "4\u500D\u901F"
            },
            unfrequent: true
          },
          max_loadtime: {
            name: "\u6700\u957F\u8F7D\u5165\u65F6\u95F4",
            intro: "\u8BBE\u7F6E\u6E38\u620F\u4ECE\u542F\u52A8\u5230\u5B8C\u6210\u8F7D\u5165\u6240\u9700\u7684\u6700\u957F\u65F6\u95F4\uFF0C\u8D85\u8FC7\u6B64\u65F6\u95F4\u672A\u5B8C\u6210\u8F7D\u5165\u4F1A\u62A5\u9519\uFF0C\u82E5\u8BBE\u5907\u8F83\u6162\u6216\u5B89\u88C5\u4E86\u8F83\u591A\u6269\u5C55\u53EF\u9002\u5F53\u5EF6\u957F\u6B64\u65F6\u95F4",
            init: "5000",
            unfrequent: true,
            item: {
              5e3: "5\u79D2",
              1e4: "10\u79D2",
              2e4: "20\u79D2",
              6e4: "60\u79D2"
            },
            onclick(item) {
              game.saveConfig("max_loadtime", item);
              if (item === "5000") {
                localStorage.removeItem(lib.configprefix + "loadtime");
              } else {
                localStorage.setItem(lib.configprefix + "loadtime", item);
              }
            }
          },
          mousewheel: {
            name: "\u6EDA\u8F6E\u63A7\u5236\u624B\u724C",
            init: true,
            unfrequent: true,
            intro: "\u5F00\u542F\u540E\u6EDA\u8F6E\u53EF\u4F7F\u624B\u724C\u6A2A\u5411\u6EDA\u52A8\uFF0C\u5728mac\u7B49\u53EF\u6A2A\u5411\u6EDA\u52A8\u7684\u8BBE\u5907\u4E0A\u5EFA\u8BAE\u5173\u95ED",
            onclick(bool) {
              game.saveConfig("mousewheel", bool);
              if (lib.config.touchscreen) {
                return;
              }
              if (lib.config.mousewheel) {
                ui.handcards1Container.onmousewheel = ui.click.mousewheel;
                ui.handcards2Container.onmousewheel = ui.click.mousewheel;
              } else {
                ui.handcards1Container.onmousewheel = null;
                ui.handcards2Container.onmousewheel = null;
              }
            }
          },
          auto_check_update: {
            name: "\u81EA\u52A8\u68C0\u67E5\u6E38\u620F\u66F4\u65B0",
            intro: "\u8FDB\u5165\u6E38\u620F\u65F6\u68C0\u67E5\u66F4\u65B0",
            init: false,
            unfrequent: true
          },
          lucky_star: {
            name: "\u5E78\u8FD0\u661F\u6A21\u5F0F",
            intro: "\u5728\u6D89\u53CA\u968F\u673A\u6570\u7B49\u7684\u6280\u80FD\u4E2D\uFF0C\u5FC5\u5B9A\u5F97\u5230\u6548\u679C\u6700\u597D\u7684\u7ED3\u679C\u3002\uFF08\u8054\u673A\u6A21\u5F0F\u65E0\u6548\uFF09",
            init: false,
            unfrequent: true
          },
          dev: {
            name: "\u5F00\u53D1\u8005\u6A21\u5F0F",
            intro: "\u5F00\u542F\u540E\u53EF\u4F7F\u7528\u6D4F\u89C8\u5668\u63A7\u5236\u53F0\u63A7\u5236\u6E38\u620F\uFF0C\u540C\u65F6\u53EF\u66F4\u65B0\u5230\u5F00\u53D1\u7248",
            init: false,
            onclick(bool) {
              var _a, _b, _c, _d;
              game.saveConfig("dev", bool);
              if (_status.connectMode) {
                return;
              }
              if (bool) {
                (_b = (_a = window.noname_shijianInterfaces) == null ? void 0 : _a.showDebugButton) == null ? void 0 : _b.call(_a);
                lib.cheat.i();
              } else {
                (_d = (_c = window.noname_shijianInterfaces) == null ? void 0 : _c.hideDebugButton) == null ? void 0 : _d.call(_c);
                delete window.cheat;
                delete window.game;
                delete window.ui;
                delete window.get;
                delete window.nonameAI;
                delete window.lib;
                delete window._status;
              }
            },
            unfrequent: true
          },
          extension_auto_import: {
            name: "\u81EA\u52A8\u5BFC\u5165\u6269\u5C55",
            intro: dedent`
						开启后无名杀会自动导入扩展目录下的扩展（以此法导入的扩展默认关闭）
						<br />
						※ 如果你的运行环境不支持文件操作，则该选项无效
						<br />
						※ 鉴于不同平台下文件操作的性能区别，开启后可能会降低加载速度
					`,
            init: false,
            async onclick(bool) {
              await game.promises.saveConfig("extension_auto_import", bool);
            },
            unfrequent: true
          },
          fuck_sojson: {
            name: "\u68C0\u6D4B\u52A0\u5BC6\u6269\u5C55",
            init: false,
            unfrequent: true
          },
          update_link: {
            name: "\u66F4\u65B0\u5730\u5740",
            init: "coding",
            unfrequent: true,
            item: {
              coding: "URC",
              github: "GitHub"
            },
            onclick(item) {
              game.saveConfig("update_link", item);
              lib.updateURL = lib.updateURLS[item] || lib.updateURLS.coding;
            }
          },
          extension_source: {
            name: "\u83B7\u53D6\u6269\u5C55\u5730\u5740",
            init: "GitHub Proxy",
            unfrequent: true,
            item: {},
            intro: () => `\u83B7\u53D6\u5728\u7EBF\u6269\u5C55\u65F6\u7684\u5730\u5740\u3002\u5F53\u524D\u5730\u5740\uFF1A${document.createElement("br").outerHTML}${lib.config.extension_sources[lib.config.extension_source]}`
          },
          extension_create: {
            name: "\u6DFB\u52A0\u83B7\u53D6\u6269\u5C55\u5730\u5740",
            clear: true,
            unfrequent: true,
            onclick() {
              game.prompt("\u8BF7\u8F93\u5165\u5730\u5740\u540D\u79F0", function(str) {
                if (str) {
                  var map = lib.config.extension_sources;
                  game.prompt("\u8BF7\u8F93\u5165" + str + "\u7684\u5730\u5740", function(str2) {
                    if (str2) {
                      delete map[str];
                      map[str] = str2;
                      game.saveConfig("extension_sources", map);
                      game.saveConfig("extension_source", str);
                      var nodexx = ui.extension_source;
                      nodexx.updateInner();
                      var nodeyy = nodexx._link.menu;
                      var nodezz = nodexx._link.config;
                      for (var i = 0; i < nodeyy.childElementCount; i++) {
                        if (nodeyy.childNodes[i]._link == str) {
                          nodeyy.childNodes[i].remove();
                          break;
                        }
                      }
                      var textMenu = ui.create.div("", str, nodeyy, function() {
                        var node = this.parentNode._link;
                        var config = node._link.config;
                        node._link.current = this.link;
                        var tmpName = node.lastChild.innerHTML;
                        node.lastChild.innerHTML = config.item[this._link];
                        if (config.onclick) {
                          if (config.onclick.call(node, this._link, this) === false) {
                            node.lastChild.innerHTML = tmpName;
                          }
                        }
                        if (config.update) {
                          config.update();
                        }
                      });
                      textMenu._link = str;
                      nodezz.item[name] = str;
                      alert("\u5DF2\u6DFB\u52A0\u6269\u5C55\u5730\u5740\uFF1A" + str);
                    }
                  });
                }
              });
            }
          },
          extension_delete: {
            name: "\u5220\u9664\u5F53\u524D\u6269\u5C55\u5730\u5740",
            clear: true,
            unfrequent: true,
            onclick() {
              var bool = false, map = lib.config.extension_sources;
              for (var i in map) {
                if (i != lib.config.extension_source) {
                  bool = true;
                  break;
                }
              }
              if (!bool) {
                alert("\u4E0D\u80FD\u5220\u9664\u6700\u540E\u4E00\u4E2A\u6269\u5C55\u5730\u5740\uFF01");
                return;
              }
              var name2 = lib.config.extension_source;
              game.saveConfig("extension_source", i);
              delete map[name2];
              game.saveConfig("extension_sources", map);
              var nodexx = ui.extension_source;
              nodexx.updateInner();
              var nodeyy = nodexx._link.menu;
              var nodezz = nodexx._link.config;
              for (var i = 0; i < nodeyy.childElementCount; i++) {
                if (nodeyy.childNodes[i]._link == name2) {
                  nodeyy.childNodes[i].remove();
                  break;
                }
              }
              delete nodezz.item[name2];
              alert("\u5DF2\u5220\u9664\u6269\u5C55\u5730\u5740\uFF1A" + name2);
            }
          },
          update: function(config, map) {
            if ("ontouchstart" in document) {
              map.touchscreen.show();
            } else {
              map.touchscreen.hide();
            }
            if (lib.device || lib.node) {
              map.auto_check_update.show();
            } else {
              map.auto_check_update.hide();
            }
            if (lib.device) {
              map.enable_vibrate.show();
              map.keep_awake.show();
            } else {
              map.enable_vibrate.hide();
              map.keep_awake.hide();
            }
            if (lib.config.touchscreen) {
              map.mousewheel.hide();
              map.hover_all.hide();
              map.hover_handcard.hide();
              map.hoveration.hide();
              map.right_info.hide();
              map.right_click.hide();
              map.longpress_info.show();
              map.swipe.show();
              if (lib.config.swipe) {
                map.swipe_up.show();
                map.swipe_down.show();
                map.swipe_left.show();
                map.swipe_right.show();
              } else {
                map.swipe_up.hide();
                map.swipe_down.hide();
                map.swipe_left.hide();
                map.swipe_right.hide();
              }
            } else {
              map.mousewheel.show();
              map.hover_all.show();
              map.right_info.show();
              map.right_click.show();
              map.longpress_info.hide();
              if (!config.hover_all) {
                map.hover_handcard.hide();
                map.hoveration.hide();
              } else {
                map.hover_handcard.show();
                map.hoveration.show();
              }
              map.swipe.hide();
              map.swipe_up.hide();
              map.swipe_down.hide();
              map.swipe_left.hide();
              map.swipe_right.hide();
            }
            if (lib.config.enable_drag) {
              if (lib.config.touchscreen) {
                map.enable_dragline.hide();
                map.enable_touchdragline.show();
              } else {
                map.enable_dragline.show();
                map.enable_touchdragline.hide();
              }
            } else {
              map.enable_dragline.hide();
              map.enable_touchdragline.hide();
            }
            if (!get.is.phoneLayout()) {
              map.round_menu_func.hide();
            } else {
              map.round_menu_func.show();
            }
            if (!lib.node && lib.device != "ios") {
              map.confirm_exit.show();
            } else {
              map.confirm_exit.hide();
            }
          }
        }
      },
      appearence: {
        name: "\u5916\u89C2",
        config: {
          theme: {
            name: "\u4E3B\u9898",
            init: "woodden",
            item: {},
            visualMenu: function(node, link) {
              if (!node.menu) {
                node.className = "button character themebutton " + link;
                node.menu = ui.create.div(node, "", "<div></div><div></div><div></div><div></div>");
              }
            },
            onclick: async (theme) => {
              game.saveConfig("theme", theme);
              ui.arena.hide();
              lib.init.background();
              if (lib.config.autostyle) {
                if (theme === "simple") {
                  lib.configMenu.appearence.config.player_border.onclick("slim");
                } else {
                  lib.configMenu.appearence.config.player_border.onclick("normal");
                }
              }
              lib.announce.publish("Noname.Apperaence.Theme.onChanging", theme);
              await new Promise((resolve) => setTimeout(resolve, 500));
              const deletingTheme = ui.css.theme;
              ui.css.theme = lib.init.css(lib.assetURL + "theme/" + lib.config.theme, "style");
              deletingTheme.remove();
              lib.announce.publish("Noname.Apperaence.Theme.onChanged", theme);
              await new Promise((resolve) => setTimeout(resolve, 100));
              ui.arena.show();
              lib.announce.publish("Noname.Apperaence.Theme.onChangeFinished", theme);
            }
          },
          layout: {
            name: "\u5E03\u5C40",
            init: "mobile",
            item: {
              //default:'旧版',
              newlayout: "\u5BF9\u79F0",
              mobile: "\u9ED8\u8BA4",
              long: "\u5BBD\u5C4F",
              long2: "\u624B\u6740",
              nova: "\u65B0\u7248"
            },
            visualMenu: function(node, link) {
              node.className = "button character themebutton " + lib.config.theme;
              if (!node.created) {
                node.created = true;
                node.style.overflow = "hidden";
                node.firstChild.style.display = "none";
                var me = ui.create.div(node);
                me.style.top = "auto";
                if (link == "default" || link == "newlayout") {
                  me.style.width = "calc(100% - 6px)";
                  me.style.left = "3px";
                  me.style.bottom = "3px";
                  me.style.height = "25px";
                  if (link == "newlayout") {
                    me.style.height = "23px";
                    me.style.bottom = "4px";
                  }
                } else if (link == "long2" || link == "nova") {
                  me.style.display = "none";
                } else {
                  me.style.width = "120%";
                  me.style.left = "-10%";
                  me.style.bottom = "0";
                  me.style.height = "22px";
                }
                me.style.borderRadius = "2px";
                var list = ["re_caocao", "re_liubei", "sp_zhangjiao", "sunquan"];
                for (var i = 0; i < 4; i++) {
                  var player = ui.create.div(".fakeplayer", node);
                  ui.create.div(".avatar", player).setBackground(list.randomRemove(), "character");
                  player.style.borderRadius = "2px";
                  if (i != 3) {
                    player.style.top = "auto";
                  }
                  if (link == "default") {
                    player.style.height = "19px";
                    player.style.width = "38px";
                    player.classList.add("oldlayout");
                  } else if (link == "mobile" || link == "newlayout") {
                    player.style.width = "24px";
                    player.style.height = "29px";
                  } else if (link == "nova") {
                    player.style.width = "20px";
                    player.style.height = "24px";
                  } else {
                    player.style.width = "20px";
                    player.style.height = "34px";
                  }
                  if (i == 1) {
                    player.style.left = "3px";
                  }
                  if (i == 2) {
                    player.style.left = "auto";
                    player.style.right = "3px";
                  }
                  if (i == 3) {
                    player.style.top = "3px";
                  }
                  if (link == "default") {
                    if (i == 0) {
                      player.style.bottom = "6px";
                    }
                    if (i == 0 || i == 3) {
                      player.style.left = "calc(50% - 18px)";
                    }
                    if (i == 1 || i == 2) {
                      player.style.bottom = "36px";
                    }
                  } else if (link == "newlayout") {
                    if (i == 0) {
                      player.style.bottom = "1px";
                    }
                    if (i == 0 || i == 3) {
                      player.style.left = "calc(50% - 12px)";
                    }
                    if (i == 1 || i == 2) {
                      player.style.bottom = "32px";
                    }
                  } else if (link == "mobile") {
                    if (i == 0 || i == 3) {
                      player.style.left = "calc(50% - 12px)";
                    }
                    if (i == 1 || i == 2) {
                      player.style.bottom = "30px";
                    }
                  } else if (link == "long") {
                    if (i == 0 || i == 3) {
                      player.style.left = "calc(50% - 10px)";
                    }
                    if (i == 1 || i == 2) {
                      player.style.bottom = "45px";
                    }
                  } else if (link == "long2") {
                    if (i == 0) {
                      player.style.bottom = "2px";
                      player.style.left = "3px";
                    }
                    if (i == 3) {
                      player.style.left = "calc(50% - 10px)";
                    }
                    if (i == 1 || i == 2) {
                      player.style.bottom = "45px";
                    }
                  } else if (link == "nova") {
                    if (i == 0) {
                      player.style.bottom = "2px";
                      player.style.left = "3px";
                    }
                    if (i == 3) {
                      player.style.left = "calc(50% - 10px)";
                    }
                    if (i == 1 || i == 2) {
                      player.style.left = "3px";
                      player.style.bottom = i * 30 + "px";
                    }
                  }
                  if (i == 0 && (link == "mobile" || link == "long")) {
                    player.classList.add("me");
                    player.style.borderRadius = "0px";
                    player.style.width = "25px";
                    player.style.height = "25px";
                    player.style.bottom = "-3px";
                    player.style.left = "-3px";
                  }
                }
              }
            },
            onclick(layout) {
              if (lib.layoutfixed.includes(lib.config.mode)) {
                game.saveConfig("layout", layout);
              } else {
                lib.init.layout(layout);
              }
            }
          },
          splash_style: {
            name: "\u542F\u52A8\u9875",
            init: "style1",
            item: {
              style1: "\u6837\u5F0F\u4E00",
              style2: "\u6837\u5F0F\u4E8C"
            },
            visualMenu: async (node, link) => {
              let splash = lib.onloadSplashes.find((item) => item.id == link);
              if (splash) {
                await splash.preview(node);
              }
            }
          },
          // fewplayer:{
          //     name:'启用人数',
          // 	intro:'设置启用新版布局的最小人数（不足时切换至默认布局）',
          //     init:'3',
          //     // unfrequent:true,
          //     item:{
          //      			'2':'两人',
          //      			'3':'三人',
          //      			'4':'四人',
          //      			'5':'五人',
          //      			'6':'六人',
          //      			'7':'七人',
          //      			'8':'八人',
          //     },
          //     onclick(item){
          //      			game.saveConfig('fewplayer',item);
          //      			if(ui.arena) ui.arena.setNumber(ui.arena.dataset.number);
          //     }
          // },
          player_height: {
            name: "\u89D2\u8272\u9AD8\u5EA6",
            init: "default",
            // unfrequent:true,
            item: {
              short: "\u77EE",
              default: "\u4E2D",
              long: "\u9AD8"
            },
            onclick(item) {
              game.saveConfig("player_height", item);
              ui.arena.dataset.player_height = item;
            }
          },
          player_height_nova: {
            name: "\u89D2\u8272\u9AD8\u5EA6",
            init: "short",
            item: {
              // auto:'自动',
              short: "\u77EE",
              default: "\u4E2D",
              long: "\u9AD8"
            },
            onclick(item) {
              game.saveConfig("player_height_nova", item);
              ui.arena.dataset.player_height_nova = item;
            }
          },
          // background_color_music:{
          // 	name:'背景色',
          // 	init:'black',
          // 	item:{
          // 		blue:'蓝色',
          // 		black:'黑色',
          // 	},
          // 	onclick(color){
          // 		game.saveConfig('background_color_music',color);
          // 		document.body.dataset.background_color_music=color;
          // 	}
          // },
          // background_color_wood:{
          // 	name:'背景色',
          // 	init:'blue',
          // 	item:{
          // 		blue:'蓝色',
          // 		black:'黑色',
          // 	},
          // 	onclick(color){
          // 		game.saveConfig('background_color_wood',color);
          // 		document.body.dataset.background_color_wood=color;
          // 	}
          // },
          // theme_color_music:{
          // 	name:'主题色',
          // 	init:'black',
          // 	item:{
          // 		blue:'蓝色',
          // 		black:'黑色',
          // 	},
          // 	onclick(color){
          // 		game.saveConfig('theme_color_music',color);
          // 		document.body.dataset.theme_color_music=color;
          // 	}
          // },
          ui_zoom: {
            name: "\u754C\u9762\u7F29\u653E",
            intro: "\u586B\u516550~300\u4EE5\u5185\u7684\u6574\u6570\u4F5C\u4E3A\u754C\u9762\u7F29\u653E\u6BD4\u4F8B\uFF08\u7CFB\u7EDF\u4F1A\u8F6C\u6362\u4E3A\u5BF9\u5E94\u7F29\u653E\u767E\u5206\u6BD4\uFF09",
            init: "100%",
            input: true,
            restart: true,
            onblur(e) {
              const text = e.target;
              const zoom = Number.parseInt(text.innerText);
              const originalValue = lib.config.ui_zoom;
              const originalZoom = Number.parseInt(originalValue);
              if (Number.isNaN(zoom)) {
                alert("\u8BF7\u586B\u5199\u6570\u503C\uFF01");
                text.innerText = originalValue;
                return;
              }
              if (zoom < 50 || zoom > 300) {
                alert("\u8BF7\u586B\u516550~300\u4EE5\u5185\u7684\u6574\u6570\uFF01");
                text.innerText = originalValue;
                return;
              }
              const zoomText = `${zoom}%`;
              const confirmed = confirm(`\u786E\u5B9A\u8981\u5C06\u754C\u9762\u7F29\u653E\u6BD4\u4F8B\u4FEE\u6539\u4E3A ${zoomText} \u5417\uFF1F`);
              if (!confirmed) {
                text.innerText = originalValue;
                return;
              }
              const applyZoom = (value) => {
                game.documentZoom = game.deviceZoom * value / 100;
                ui.updatez();
                if (Array.isArray(lib.onresize)) {
                  lib.onresize.forEach((fun) => {
                    if (typeof fun === "function") {
                      fun();
                    }
                  });
                }
              };
              text.innerText = zoomText;
              applyZoom(zoom);
              const popupContainer = ui.create.div(".popup-container", ui.window);
              const dialogContainer = ui.create.div(".prompt-container", popupContainer);
              const dialog = ui.create.div(".menubg", ui.create.div(dialogContainer));
              const countdownNode = ui.create.div("", dialog);
              const controls = ui.create.div(dialog);
              const deadline = Date.now() + 1e4;
              let settled = false;
              let countdownInterval;
              let rollbackTimeout;
              const finish = (keep) => {
                if (settled) return;
                settled = true;
                clearInterval(countdownInterval);
                clearTimeout(rollbackTimeout);
                popupContainer.remove();
                if (keep) {
                  game.saveConfig("ui_zoom", zoomText);
                } else {
                  text.innerText = originalValue;
                  applyZoom(originalZoom);
                }
              };
              const updateCountdown = () => {
                const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1e3));
                countdownNode.innerHTML = `\u662F\u5426\u4FDD\u7559 ${zoomText} \u7684\u754C\u9762\u7F29\u653E\uFF1F<br>\u82E5\u4E0D\u64CD\u4F5C\uFF0C\u5C06\u5728 ${remaining} \u79D2\u540E\u81EA\u52A8\u6062\u590D\u3002`;
              };
              ui.create.div(".menubutton.large", "\u4FDD\u7559\u8BBE\u7F6E", controls, () => finish(true));
              ui.create.div(".menubutton.large", "\u64A4\u9500", controls, () => finish(false));
              dialog.addEventListener("click", (event) => event.stopPropagation());
              popupContainer.addEventListener("click", () => finish(false));
              updateCountdown();
              countdownInterval = setInterval(updateCountdown, 250);
              rollbackTimeout = setTimeout(() => finish(false), 1e4);
            }
          },
          image_background: {
            name: "\u6E38\u620F\u80CC\u666F",
            init: "default",
            item: {},
            visualBar: function(node, item, create) {
              if (node.created) {
                node.lastChild.classList.remove("active");
                return;
              }
              node.created = true;
              var fileInput = ui.create.filediv(".menubutton", "\u6DFB\u52A0\u80CC\u666F", node, function(file) {
                var files = this.files;
                if (files && files.length > 0) {
                  var fileList = Array.from(files);
                  var totalFiles = fileList.length;
                  var processedFiles = 0;
                  fileList.forEach(function(file2, index) {
                    if (file2) {
                      var name2 = file2.name;
                      if (name2.includes(".")) {
                        name2 = name2.slice(0, name2.indexOf("."));
                      }
                      var link = (game.writeFile ? "cdv_" : "custom_") + name2;
                      if (item[link]) {
                        for (var i = 1; i < 1e3; i++) {
                          if (!item[link + "_" + i]) {
                            link = link + "_" + i;
                            break;
                          }
                        }
                      }
                      item[link] = name2;
                      var callback = function() {
                        create(link, node.parentNode.defaultNode);
                        node.parentNode.updateBr();
                        lib.config.customBackgroundPack.add(link);
                        game.saveConfig("customBackgroundPack", lib.config.customBackgroundPack);
                        processedFiles++;
                        if (processedFiles === totalFiles && node.lastChild.classList.contains("active")) {
                          editbg.call(node.lastChild);
                        }
                      };
                      if (game.writeFile) {
                        game.writeFile(file2, "image/background", link + ".jpg", callback);
                      } else {
                        game.putDB("image", link, file2, callback);
                      }
                    }
                  });
                }
              });
              fileInput.inputNode.accept = "image/*";
              fileInput.inputNode.multiple = true;
              var editbg = function() {
                this.classList.toggle("active");
                var page = this.parentNode.parentNode;
                for (var i = 0; i < page.childElementCount; i++) {
                  if (page.childNodes[i].classList.contains("button")) {
                    var link = page.childNodes[i]._link;
                    if (link && link != "default") {
                      var str;
                      if (this.classList.contains("active")) {
                        if (link.startsWith("custom_") || link.startsWith("cdv_")) {
                          str = "\u5220\u9664";
                        } else {
                          str = "\u9690\u85CF";
                        }
                      } else {
                        str = item[link];
                      }
                      page.childNodes[i].firstChild.innerHTML = get.verticalStr(str);
                    }
                  }
                }
              };
              ui.create.div(".menubutton", "\u7F16\u8F91\u80CC\u666F", node, editbg);
            },
            visualMenu: function(node, link, name2, config) {
              node.className = "button character";
              node.style.backgroundImage = "";
              node.style.backgroundSize = "";
              if (node.firstChild) {
                node.firstChild.innerHTML = get.verticalStr(name2);
              }
              if (link == "default" || link.startsWith("custom_")) {
                node.style.backgroundImage = "none";
                node.classList.add("dashedmenubutton");
                if (link.startsWith("custom_")) {
                  game.getDB("image", link, function(fileToLoad) {
                    if (!fileToLoad) {
                      return;
                    }
                    var fileReader = new FileReader();
                    fileReader.onload = function(fileLoadedEvent) {
                      var data = fileLoadedEvent.target.result;
                      node.style.backgroundImage = "url(" + data + ")";
                      node.style.backgroundSize = "cover";
                      node.classList.remove("dashedmenubutton");
                    };
                    fileReader.readAsDataURL(fileToLoad, "UTF-8");
                  });
                } else {
                  node.parentNode.defaultNode = node;
                }
              } else {
                node.setBackgroundImage("image/background/" + link + ".jpg");
                node.style.backgroundSize = "cover";
              }
            },
            onclick(background, node) {
              if (node && node.firstChild) {
                var menu = node.parentNode;
                if (node.firstChild.innerHTML == get.verticalStr("\u9690\u85CF")) {
                  menu.parentNode.noclose = true;
                  node.remove();
                  menu.updateBr();
                  if (!lib.config.prompt_hidebg) {
                    alert("\u9690\u85CF\u7684\u80CC\u666F\u53EF\u901A\u8FC7\u9009\u9879-\u5176\u5B83-\u91CD\u7F6E\u9690\u85CF\u5185\u5BB9\u6062\u590D");
                    game.saveConfig("prompt_hidebg", true);
                  }
                  lib.config.hiddenBackgroundPack.add(background);
                  game.saveConfig("hiddenBackgroundPack", lib.config.hiddenBackgroundPack);
                  delete lib.configMenu.appearence.config.image_background.item[background];
                  if (lib.config.image_background == background) {
                    background = "default";
                    this.lastChild.innerHTML = "\u9ED8\u8BA4";
                  } else {
                    this.lastChild.innerHTML = lib.configMenu.appearence.config.image_background.item[lib.config.image_background];
                    return;
                  }
                } else if (node.firstChild.innerHTML == get.verticalStr("\u5220\u9664")) {
                  menu.parentNode.noclose = true;
                  if (confirm("\u662F\u5426\u5220\u9664\u6B64\u80CC\u666F\uFF1F\uFF08\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF09")) {
                    node.remove();
                    menu.updateBr();
                    lib.config.customBackgroundPack.remove(background);
                    game.saveConfig("customBackgroundPack", lib.config.customBackgroundPack);
                    if (background.startsWith("cdv_")) {
                      game.removeFile("image/background/" + background + ".jpg");
                    } else {
                      game.deleteDB("image", background);
                    }
                    delete lib.configMenu.appearence.config.image_background.item[background];
                    if (lib.config.image_background == background) {
                      background = "default";
                      this.lastChild.innerHTML = "\u9ED8\u8BA4";
                    } else {
                      this.lastChild.innerHTML = lib.configMenu.appearence.config.image_background.item[lib.config.image_background];
                      return;
                    }
                  }
                }
              }
              game.saveConfig("image_background", background);
              lib.init.background();
              game.updateBackground();
            }
          },
          image_background_random: {
            name: "\u968F\u673A\u80CC\u666F",
            init: false,
            onclick(bool) {
              game.saveConfig("image_background_random", bool);
              lib.init.background();
            }
          },
          image_background_blur: {
            name: "\u80CC\u666F\u6A21\u7CCA",
            init: false,
            onclick(bool) {
              game.saveConfig("image_background_blur", bool);
              if (lib.config.image_background_blur) {
                ui.background.style.filter = "blur(8px)";
                ui.background.style.webkitFilter = "blur(8px)";
                ui.background.style.transform = "scale(1.05)";
              } else {
                ui.background.style.filter = "";
                ui.background.style.webkitFilter = "";
                ui.background.style.transform = "";
              }
            }
          },
          phonelayout: {
            name: "\u89E6\u5C4F\u5E03\u5C40",
            init: false,
            onclick(bool) {
              if (get.is.nomenu("phonelayout", bool)) {
                return false;
              }
              game.saveConfig("phonelayout", bool);
              if (get.is.phoneLayout()) {
                ui.css.phone.href = lib.assetURL + "layout/default/phone.css";
                ui.arena.classList.add("phone");
              } else {
                ui.css.phone.href = "";
                ui.arena.classList.remove("phone");
              }
            }
          },
          change_skin: {
            name: "\u5F00\u542F\u6362\u80A4",
            init: true,
            intro: "\u5728\u6B66\u5C06\u8D44\u6599\u5361\u754C\u9762\u6362\u80A4\uFF0C\u76AE\u80A4\u6DFB\u52A0\u65B9\u6CD5\u67E5\u770Bdocs/skin-guide.md\u6587\u4EF6",
            onclick(item) {
              game.saveConfig("change_skin", item);
              if (item == false) {
                game.broadcastAll(() => {
                  lib.config.skin = {};
                  game.saveConfig("skin", lib.config.skin);
                });
              }
            }
          },
          change_skin_auto: {
            name: "\u81EA\u52A8\u6362\u80A4",
            init: "off",
            item: {
              off: "\u5173\u95ED",
              3e4: "\u534A\u5206\u949F",
              6e4: "\u4E00\u5206\u949F",
              12e4: "\u4E24\u5206\u949F",
              3e5: "\u4E94\u5206\u949F"
            },
            intro: "\u6E38\u620F\u6BCF\u8FDB\u884C\u4E00\u6BB5\u65F6\u95F4\u81EA\u52A8\u4E3A\u4E00\u4E2A\u968F\u673A\u89D2\u8272\u66F4\u6362\u76AE\u80A4",
            onclick(item) {
              game.saveConfig("change_skin_auto", item);
              clearTimeout(_status.skintimeout);
              if (item != "off") {
                _status.skintimeout = setTimeout(ui.click.autoskin, parseInt(item));
              }
            }
          },
          card_style: {
            name: "\u5361\u724C\u6837\u5F0F",
            init: "default",
            intro: "\u8BBE\u7F6E\u6B63\u9762\u671D\u4E0A\u7684\u5361\u724C\u7684\u6837\u5F0F",
            item: {
              wood: "\u6728\u7EB9",
              music: "\u97F3\u4E50",
              simple: "\u539F\u7248",
              ol: "\u624B\u6740",
              // new:'新版',
              custom: "\u81EA\u5B9A",
              default: "\u9ED8\u8BA4"
            },
            visualBar: function(node, item, create, switcher) {
              if (node.created) {
                return;
              }
              var button;
              for (var i = 0; i < node.parentNode.childElementCount; i++) {
                if (node.parentNode.childNodes[i]._link == "custom") {
                  button = node.parentNode.childNodes[i];
                }
              }
              if (!button) {
                return;
              }
              node.created = true;
              var deletepic;
              ui.create.filediv(".menubutton", "\u6DFB\u52A0\u56FE\u7247", node, function(file) {
                if (file) {
                  game.putDB("image", "card_style", file, function() {
                    game.getDB("image", "card_style", function(fileToLoad) {
                      if (!fileToLoad) {
                        return;
                      }
                      var fileReader = new FileReader();
                      fileReader.onload = function(fileLoadedEvent) {
                        var data = fileLoadedEvent.target.result;
                        button.style.backgroundImage = "url(" + data + ")";
                        button.className = "button card fullskin";
                        node.classList.add("showdelete");
                      };
                      fileReader.readAsDataURL(fileToLoad, "UTF-8");
                    });
                  });
                }
              }).inputNode.accept = "image*";
              deletepic = ui.create.div(".menubutton.deletebutton", "\u5220\u9664\u56FE\u7247", node, function() {
                if (confirm("\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u56FE\u7247\uFF1F\uFF08\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF09")) {
                  game.deleteDB("image", "card_style");
                  button.style.backgroundImage = "none";
                  button.className = "button character dashedmenubutton";
                  node.classList.remove("showdelete");
                  if (lib.config.card_style == "custom") {
                    lib.configMenu.appearence.config.card_style.onclick("default");
                    switcher.lastChild.innerHTML = "\u9ED8\u8BA4";
                  }
                  button.classList.add("transparent");
                }
              });
            },
            visualMenu: function(node, link, name2, config) {
              node.className = "button card fullskin";
              node.style.backgroundSize = "100% 100%";
              switch (link) {
                case "default":
                case "custom": {
                  if (lib.config.theme == "simple") {
                    node.style.backgroundImage = "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4))";
                    node.className = "button character";
                  } else {
                    node.style.backgroundImage = "none";
                    node.className = "button character dashedmenubutton";
                  }
                  break;
                }
                case "new":
                  node.setBackgroundImage("theme/style/card/image/new.png");
                  break;
                case "ol":
                  node.setBackgroundImage("theme/style/card/image/ol.png");
                  break;
                case "wood":
                  node.setBackgroundImage("theme/woodden/wood.jpg");
                  node.style.backgroundSize = "initial";
                  break;
                case "music":
                  node.setBackgroundImage("theme/music/wood3.png");
                  break;
                case "simple":
                  node.setBackgroundImage("theme/simple/card.png");
                  break;
              }
              if (link == "custom") {
                node.classList.add("transparent");
                game.getDB("image", "card_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    var data = fileLoadedEvent.target.result;
                    node.style.backgroundImage = "url(" + data + ")";
                    node.className = "button card fullskin";
                    node.parentNode.lastChild.classList.add("showdelete");
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              }
            },
            onclick(layout) {
              game.saveConfig("card_style", layout);
              var style = ui.css.card_style;
              ui.css.card_style = lib.init.css(lib.assetURL + "theme/style/card", lib.config.card_style);
              style.remove();
              if (ui.css.card_stylesheet) {
                ui.css.card_stylesheet.remove();
                delete ui.css.card_stylesheet;
              }
              if (layout == "custom") {
                game.getDB("image", "card_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    if (ui.css.card_stylesheet) {
                      ui.css.card_stylesheet.remove();
                    }
                    ui.css.card_stylesheet = lib.init.sheet(
                      ".card:not(*:empty){background-image:url(" + fileLoadedEvent.target.result + ")}"
                    );
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              }
            },
            unfrequent: true
          },
          cardback_style: {
            name: "\u5361\u80CC\u6837\u5F0F",
            intro: "\u8BBE\u7F6E\u80CC\u9762\u671D\u4E0A\u7684\u5361\u724C\u7684\u6837\u5F0F",
            init: "default",
            item: {
              // wood:'木纹',
              // music:'音乐',
              official: "\u539F\u7248",
              // new:'新版',
              feicheng: "\u5E9F\u57CE",
              liusha: "\u6D41\u6C99",
              ol: "\u624B\u6740",
              custom: "\u81EA\u5B9A",
              default: "\u9ED8\u8BA4"
            },
            visualBar(node, item, create, switcher) {
              if (node.created) {
                return;
              }
              var button;
              for (var i = 0; i < node.parentNode.childElementCount; i++) {
                if (node.parentNode.childNodes[i]._link == "custom") {
                  button = node.parentNode.childNodes[i];
                }
              }
              if (!button) {
                return;
              }
              node.created = true;
              ui.create.filediv(".menubutton", "\u6DFB\u52A0\u56FE\u7247", node, function(file) {
                if (file) {
                  game.putDB("image", "cardback_style", file, function() {
                    game.getDB("image", "cardback_style", function(fileToLoad) {
                      if (!fileToLoad) {
                        return;
                      }
                      var fileReader = new FileReader();
                      fileReader.onload = function(fileLoadedEvent) {
                        var data = fileLoadedEvent.target.result;
                        button.style.backgroundImage = "url(" + data + ")";
                        button.className = "button character";
                        node.classList.add("showdelete");
                      };
                      fileReader.readAsDataURL(fileToLoad, "UTF-8");
                    });
                  });
                }
              }).inputNode.accept = "image/*";
              ui.create.filediv(".menubutton.deletebutton.addbutton", "\u6DFB\u52A0\u7FFB\u8F6C\u56FE\u7247", node, function(file) {
                if (file) {
                  game.putDB("image", "cardback_style2", file, function() {
                    node.classList.add("hideadd");
                  });
                }
              }).inputNode.accept = "image/*";
              ui.create.div(".menubutton.deletebutton", "\u5220\u9664\u56FE\u7247", node, function() {
                if (confirm("\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u56FE\u7247\uFF1F\uFF08\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF09")) {
                  game.deleteDB("image", "cardback_style");
                  game.deleteDB("image", "cardback_style2");
                  button.style.backgroundImage = "none";
                  button.className = "button character dashedmenubutton";
                  node.classList.remove("showdelete");
                  node.classList.remove("hideadd");
                  if (lib.config.cardback_style == "custom") {
                    lib.configMenu.appearence.config.cardback_style.onclick("default");
                    switcher.lastChild.innerHTML = "\u9ED8\u8BA4";
                  }
                  button.classList.add("transparent");
                }
              });
            },
            visualMenu(node, link, name2, config) {
              node.style.backgroundSize = "100% 100%";
              switch (link) {
                case "default":
                case "custom":
                  node.style.backgroundImage = "none";
                  node.className = "button character dashedmenubutton";
                  break;
                case "new":
                  node.className = "button character";
                  node.setBackgroundImage("theme/style/cardback/image/new.png");
                  break;
                case "feicheng":
                  node.className = "button character";
                  node.setBackgroundImage("theme/style/cardback/image/feicheng.png");
                  break;
                case "official":
                  node.className = "button character";
                  node.setBackgroundImage("theme/style/cardback/image/official.png");
                  break;
                case "liusha":
                  node.className = "button character";
                  node.setBackgroundImage("theme/style/cardback/image/liusha.png");
                  break;
                case "ol":
                  node.className = "button character";
                  node.setBackgroundImage("theme/style/cardback/image/ol.png");
                  break;
                case "wood":
                  node.className = "button card fullskin";
                  node.setBackgroundImage("theme/woodden/wood.jpg");
                  node.style.backgroundSize = "initial";
                  break;
                case "music":
                  node.className = "button card fullskin";
                  node.setBackgroundImage("theme/music/wood3.png");
                  break;
              }
              if (link == "custom") {
                node.classList.add("transparent");
                game.getDB("image", "cardback_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    var data = fileLoadedEvent.target.result;
                    node.style.backgroundImage = "url(" + data + ")";
                    node.className = "button character";
                    node.parentNode.lastChild.classList.add("showdelete");
                    game.getDB("image", "cardback_style2", function(file) {
                      if (file) {
                        node.parentNode.lastChild.classList.add("hideadd");
                      }
                    });
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              }
            },
            onclick(layout) {
              game.saveConfig("cardback_style", layout);
              var style = ui.css.cardback_style;
              ui.css.cardback_style = lib.init.css(lib.assetURL + "theme/style/cardback", lib.config.cardback_style);
              style.remove();
              if (ui.css.cardback_stylesheet) {
                ui.css.cardback_stylesheet.remove();
                delete ui.css.cardback_stylesheet;
              }
              if (ui.css.cardback_stylesheet2) {
                ui.css.cardback_stylesheet2.remove();
                delete ui.css.cardback_stylesheet2;
              }
              let url = "";
              switch (layout) {
                case "official":
                  url = "theme/style/cardback/image/official.png";
                  break;
                case "feicheng":
                  url = "theme/style/cardback/image/feicheng.png";
                  break;
                case "liusha":
                  url = "theme/style/cardback/image/liusha.png";
                  break;
                case "ol":
                  url = "theme/style/cardback/image/ol.png";
                  break;
                case "new":
                  url = "theme/style/cardback/image/new.png";
                  break;
                case "wood":
                  url = "theme/woodden/wood.jpg";
                  break;
                case "music":
                  url = "theme/music/wood3.png";
                  break;
                case "custom":
                  game.getDB("image", "cardback_style", function(fileToLoad) {
                    if (!fileToLoad) {
                      return;
                    }
                    var fileReader = new FileReader();
                    fileReader.onload = function(fileLoadedEvent) {
                      if (ui.css.cardback_stylesheet) {
                        ui.css.cardback_stylesheet.remove();
                      }
                      ui.css.cardback_stylesheet = lib.init.sheet(
                        ".card:empty,.card.infohidden{background-image:url(" + fileLoadedEvent.target.result + ")}"
                      );
                      document.documentElement.style.setProperty("--cardback-url", `url(${fileLoadedEvent.target.result})`);
                      game.getDB("image", "cardback_style2", function(fileToLoad2) {
                        if (!fileToLoad2) {
                          return;
                        }
                        var fileReader2 = new FileReader();
                        fileReader2.onload = function(fileLoadedEvent2) {
                          if (ui.css.cardback_stylesheet2) {
                            ui.css.cardback_stylesheet2.remove();
                          }
                          ui.css.cardback_stylesheet2 = lib.init.sheet(
                            ".card.infohidden:not(.infoflip){background-image:url(" + fileLoadedEvent2.target.result + ")}"
                          );
                          document.documentElement.style.setProperty("--cardback-url", `url(${fileLoadedEvent2.target.result})`);
                        };
                        fileReader2.readAsDataURL(fileToLoad2, "UTF-8");
                      });
                    };
                    fileReader.readAsDataURL(fileToLoad, "UTF-8");
                  });
                  return;
                case "default":
                default:
                  document.documentElement.style.removeProperty("--cardback-url");
                  return;
              }
              document.documentElement.style.setProperty("--cardback-url", `url(${lib.assetURL}/${url})`);
            },
            unfrequent: true
          },
          hp_style: {
            name: "\u4F53\u529B\u6761\u6837\u5F0F",
            init: "default",
            item: {
              default: "\u9ED8\u8BA4",
              // official:'勾玉',
              emotion: "\u8868\u60C5",
              glass: "\u52FE\u7389",
              round: "\u56FD\u6218",
              ol: "\u624B\u6740",
              xinglass: "\u53CC\u9C7C",
              xinround: "OL",
              custom: "\u81EA\u5B9A"
            },
            visualBar: function(node, item, create, switcher) {
              if (node.created) {
                return;
              }
              var button;
              for (var i = 0; i < node.parentNode.childElementCount; i++) {
                if (node.parentNode.childNodes[i]._link == "custom") {
                  button = node.parentNode.childNodes[i];
                }
              }
              if (!button) {
                return;
              }
              node.created = true;
              var deletepic;
              ui.create.filediv(".menubutton.addbutton", "\u6DFB\u52A0\u56FE\u7247", node, function(file) {
                if (file && node.currentDB) {
                  game.putDB("image", "hp_style" + node.currentDB, file, function() {
                    game.getDB("image", "hp_style" + node.currentDB, function(fileToLoad) {
                      if (!fileToLoad) {
                        return;
                      }
                      var fileReader = new FileReader();
                      fileReader.onload = function(fileLoadedEvent) {
                        var data = fileLoadedEvent.target.result;
                        button.childNodes[node.currentDB - 1].style.backgroundImage = "url(" + data + ")";
                        button.classList.add("shown");
                        node.classList.add("showdelete");
                        node.currentDB++;
                        if (node.currentDB > 4) {
                          node.classList.add("hideadd");
                          button.classList.remove("transparent");
                          delete node.currentDB;
                        }
                      };
                      fileReader.readAsDataURL(fileToLoad, "UTF-8");
                    });
                  });
                }
              }).inputNode.accept = "image/*";
              deletepic = ui.create.div(".menubutton.deletebutton", "\u5220\u9664\u56FE\u7247", node, function() {
                if (confirm("\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u56FE\u7247\uFF1F\uFF08\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF09")) {
                  game.deleteDB("image", "hp_style1");
                  game.deleteDB("image", "hp_style2");
                  game.deleteDB("image", "hp_style3");
                  game.deleteDB("image", "hp_style4");
                  for (var i2 = 0; i2 < button.childElementCount; i2++) {
                    button.childNodes[i2].style.backgroundImage = "none";
                  }
                  node.classList.remove("showdelete");
                  node.classList.remove("hideadd");
                  if (lib.config.hp_style == "custom") {
                    lib.configMenu.appearence.config.hp_style.onclick("default");
                    switcher.lastChild.innerHTML = "\u9ED8\u8BA4";
                  }
                  button.classList.add("transparent");
                  button.classList.remove("shown");
                  node.currentDB = 1;
                }
              });
            },
            visualMenu: function(node, link, name2, config) {
              node.className = "button hpbutton dashedmenubutton";
              node.innerHTML = "";
              for (var i = 1; i <= 4; i++) {
                var div = ui.create.div(node);
                if (link == "default") {
                  ui.create.div(div);
                } else if (link != "custom") {
                  div.setBackgroundImage("theme/style/hp/image/" + link + i + ".png");
                }
                if (i == 4) {
                  div.style.webkitFilter = "grayscale(1)";
                }
              }
              if (link == "custom") {
                node.classList.add("transparent");
                var getDB = function(num) {
                  node.parentNode.lastChild.currentDB = num;
                  game.getDB("image", "hp_style" + num, function(fileToLoad) {
                    if (!fileToLoad) {
                      return;
                    }
                    var fileReader = new FileReader();
                    fileReader.onload = function(fileLoadedEvent) {
                      var data = fileLoadedEvent.target.result;
                      node.childNodes[num - 1].style.backgroundImage = "url(" + data + ")";
                      node.classList.add("shown");
                      node.parentNode.lastChild.classList.add("showdelete");
                      if (num < 4) {
                        getDB(num + 1);
                      } else {
                        node.parentNode.lastChild.classList.add("hideadd");
                        node.classList.remove("transparent");
                        delete node.parentNode.firstChild.currentDB;
                      }
                    };
                    fileReader.readAsDataURL(fileToLoad, "UTF-8");
                  });
                };
                getDB(1);
              }
            },
            onclick(layout) {
              game.saveConfig("hp_style", layout);
              var style = ui.css.hp_style;
              ui.css.hp_style = lib.init.css(lib.assetURL + "theme/style/hp", lib.config.hp_style);
              style.remove();
              if (ui.css.hp_stylesheet1) {
                ui.css.hp_stylesheet1.remove();
                delete ui.css.hp_stylesheet1;
              }
              if (ui.css.hp_stylesheet2) {
                ui.css.hp_stylesheet2.remove();
                delete ui.css.hp_stylesheet2;
              }
              if (ui.css.hp_stylesheet3) {
                ui.css.hp_stylesheet3.remove();
                delete ui.css.hp_stylesheet3;
              }
              if (ui.css.hp_stylesheet4) {
                ui.css.hp_stylesheet4.remove();
                delete ui.css.hp_stylesheet4;
              }
              if (layout == "custom") {
                game.getDB("image", "hp_style1", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    if (ui.css.hp_stylesheet1) {
                      ui.css.hp_stylesheet1.remove();
                    }
                    ui.css.hp_stylesheet1 = lib.init.sheet(
                      '.hp:not(.text):not(.actcount)[data-condition="high"]>div:not(.lost){background-image:url(' + fileLoadedEvent.target.result + ")}"
                    );
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
                game.getDB("image", "hp_style2", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    if (ui.css.hp_stylesheet2) {
                      ui.css.hp_stylesheet2.remove();
                    }
                    ui.css.hp_stylesheet2 = lib.init.sheet(
                      '.hp:not(.text):not(.actcount)[data-condition="mid"]>div:not(.lost){background-image:url(' + fileLoadedEvent.target.result + ")}"
                    );
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
                game.getDB("image", "hp_style3", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    if (ui.css.hp_stylesheet3) {
                      ui.css.hp_stylesheet3.remove();
                    }
                    ui.css.hp_stylesheet3 = lib.init.sheet(
                      '.hp:not(.text):not(.actcount)[data-condition="low"]>div:not(.lost){background-image:url(' + fileLoadedEvent.target.result + ")}"
                    );
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
                game.getDB("image", "hp_style4", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    if (ui.css.hp_stylesheet4) {
                      ui.css.hp_stylesheet4.remove();
                    }
                    ui.css.hp_stylesheet4 = lib.init.sheet(
                      ".hp:not(.text):not(.actcount)>.lost{background-image:url(" + fileLoadedEvent.target.result + ")}"
                    );
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              }
            },
            unfrequent: true
          },
          player_style: {
            name: "\u89D2\u8272\u80CC\u666F",
            init: "default",
            intro: "\u8BBE\u7F6E\u89D2\u8272\u7684\u80CC\u666F\u56FE\u7247",
            item: {
              wood: "\u6728\u7EB9",
              music: "\u97F3\u4E50",
              simple: "\u7B80\u7EA6",
              custom: "\u81EA\u5B9A",
              default: "\u9ED8\u8BA4"
            },
            visualBar: function(node, item, create, switcher) {
              if (node.created) {
                return;
              }
              var button;
              for (var i = 0; i < node.parentNode.childElementCount; i++) {
                if (node.parentNode.childNodes[i]._link == "custom") {
                  button = node.parentNode.childNodes[i];
                }
              }
              if (!button) {
                return;
              }
              node.created = true;
              var deletepic;
              ui.create.filediv(".menubutton", "\u6DFB\u52A0\u56FE\u7247", node, function(file) {
                if (file) {
                  game.putDB("image", "player_style", file, function() {
                    game.getDB("image", "player_style", function(fileToLoad) {
                      if (!fileToLoad) {
                        return;
                      }
                      var fileReader = new FileReader();
                      fileReader.onload = function(fileLoadedEvent) {
                        var data = fileLoadedEvent.target.result;
                        button.style.backgroundImage = "url(" + data + ")";
                        button.className = "button character";
                        button.style.backgroundSize = "100% 100%";
                        node.classList.add("showdelete");
                      };
                      fileReader.readAsDataURL(fileToLoad, "UTF-8");
                    });
                  });
                }
              }).inputNode.accept = "image/*";
              deletepic = ui.create.div(".menubutton.deletebutton", "\u5220\u9664\u56FE\u7247", node, function() {
                if (confirm("\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u56FE\u7247\uFF1F\uFF08\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF09")) {
                  game.deleteDB("image", "player_style");
                  button.style.backgroundImage = "none";
                  button.className = "button character dashedmenubutton";
                  node.classList.remove("showdelete");
                  if (lib.config.player_style == "custom") {
                    lib.configMenu.appearence.config.player_style.onclick("default");
                    switcher.lastChild.innerHTML = "\u9ED8\u8BA4";
                  }
                  button.classList.add("transparent");
                }
              });
            },
            visualMenu: function(node, link, name2, config) {
              node.className = "button character";
              node.style.backgroundSize = "";
              node.style.height = "108px";
              switch (link) {
                case "default":
                case "custom": {
                  node.style.backgroundImage = "none";
                  node.className = "button character dashedmenubutton";
                  break;
                }
                case "wood":
                  node.setBackgroundImage("theme/woodden/wood.jpg");
                  break;
                case "music":
                  node.style.backgroundImage = "linear-gradient(#4b4b4b, #464646)";
                  break;
                case "simple":
                  node.style.backgroundImage = "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4))";
                  break;
              }
              if (link == "custom") {
                node.classList.add("transparent");
                game.getDB("image", "player_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    var data = fileLoadedEvent.target.result;
                    node.style.backgroundImage = "url(" + data + ")";
                    node.className = "button character";
                    node.parentNode.lastChild.classList.add("showdelete");
                    node.style.backgroundSize = "100% 100%";
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              }
            },
            onclick(layout) {
              game.saveConfig("player_style", layout);
              if (ui.css.player_stylesheet) {
                ui.css.player_stylesheet.remove();
                delete ui.css.player_stylesheet;
              }
              if (layout == "custom") {
                game.getDB("image", "player_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    if (ui.css.player_stylesheet) {
                      ui.css.player_stylesheet.remove();
                    }
                    ui.css.player_stylesheet = lib.init.sheet(
                      '#window .player{background-image:url("' + fileLoadedEvent.target.result + '");background-size:100% 100%;}'
                    );
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              } else if (layout != "default") {
                var str = "";
                switch (layout) {
                  case "wood":
                    str = 'url("' + lib.assetURL + 'theme/woodden/wood.jpg")';
                    break;
                  case "music":
                    str = "linear-gradient(#4b4b4b, #464646)";
                    break;
                  case "simple":
                    str = "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4))";
                    break;
                }
                ui.css.player_stylesheet = lib.init.sheet("#window .player{background-image:" + str + "}");
              }
            },
            unfrequent: true
          },
          zhishixian: {
            name: "\u6307\u793A\u7EBF",
            intro: "\u8BBE\u7F6E\u5361\u724C\u3001\u6280\u80FD\u7684\u6307\u793A\u7279\u6548",
            init: "default",
            unfrequent: true,
            item: {
              default: "\u9ED8\u8BA4",
              Mohua: "\u6C34\u58A8",
              Xiangong: "\u5148\u653B",
              Zhuzhang: "\u7AF9\u6756",
              // Shuimo: "幻彩",
              Anhei: "\u9ED1\u6697",
              Mozhua: "\u9B54\u722A",
              Shenjian: "\u795E\u5251",
              Yujian: "\u5FA1\u5251",
              Jianfeng: "\u5251\u950B",
              Jinjian: "\u91D1\u7BAD",
              Jinlong: "\u91D1\u9F99",
              Yuexian: "\u4E50\u4ED9",
              Xingdie: "\u661F\u8776",
              Luoying: "\u843D\u82F1",
              Shezhang: "\u86C7\u6756"
            },
            onclick(items) {
              game.saveConfig("zhishixian", items);
              if (items == "default") {
                game.linexy = game.zsOriginLineXy;
              } else {
                game.linexy = game["zs" + items + "LineXy"];
              }
            }
          },
          border_style: {
            name: "\u89D2\u8272\u8FB9\u6846",
            init: "default",
            intro: "\u8BBE\u7F6E\u89D2\u8272\u8FB9\u6846\u7684\u6837\u5F0F\uFF0C\u5F53\u8BBE\u4E3A\u81EA\u52A8\u65F6\uFF0C\u6837\u5F0F\u5C06\u968F\u7740\u4E00\u5C40\u6E38\u620F\u4E2D\u4F24\u5BB3\u6216\u51FB\u6740\u7684\u6570\u91CF\u81EA\u52A8\u6539\u53D8",
            item: {
              gold: "\u91D1\u6846",
              silver: "\u94F6\u6846",
              bronze: "\u94DC\u6846",
              dragon_gold: "\u91D1\u9F99",
              dragon_silver: "\u94F6\u9F99",
              dragon_bronze: "\u7389\u9F99",
              custom: "\u81EA\u5B9A",
              auto: "\u81EA\u52A8",
              default: "\u9ED8\u8BA4"
            },
            visualBar: function(node, item, create, switcher) {
              if (node.created) {
                return;
              }
              var button;
              for (var i = 0; i < node.parentNode.childElementCount; i++) {
                if (node.parentNode.childNodes[i]._link == "custom") {
                  button = node.parentNode.childNodes[i];
                }
              }
              if (!button) {
                return;
              }
              node.created = true;
              var deletepic;
              ui.create.filediv(".menubutton", "\u6DFB\u52A0\u56FE\u7247", node, function(file) {
                if (file) {
                  game.putDB("image", "border_style", file, function() {
                    game.getDB("image", "border_style", function(fileToLoad) {
                      if (!fileToLoad) {
                        return;
                      }
                      var fileReader = new FileReader();
                      fileReader.onload = function(fileLoadedEvent) {
                        var data = fileLoadedEvent.target.result;
                        button.style.backgroundImage = "url(" + data + ")";
                        button.className = "button character";
                        button.style.backgroundSize = "100% 100%";
                        node.classList.add("showdelete");
                      };
                      fileReader.readAsDataURL(fileToLoad, "UTF-8");
                    });
                  });
                }
              }).inputNode.accept = "image/*";
              deletepic = ui.create.div(".menubutton.deletebutton", "\u5220\u9664\u56FE\u7247", node, function() {
                if (confirm("\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u56FE\u7247\uFF1F\uFF08\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF09")) {
                  game.deleteDB("image", "border_style");
                  button.style.backgroundImage = "none";
                  button.className = "button character dashedmenubutton";
                  node.classList.remove("showdelete");
                  if (lib.config.border_style == "custom") {
                    lib.configMenu.appearence.config.border_style.onclick("default");
                    switcher.lastChild.innerHTML = "\u9ED8\u8BA4";
                  }
                  button.classList.add("transparent");
                }
              });
            },
            visualMenu: function(node, link, name2, config) {
              node.className = "button character";
              node.style.backgroundSize = "";
              node.style.height = "108px";
              node.dataset.decoration = "";
              if (link == "default" || link == "custom" || link == "auto") {
                node.style.backgroundImage = "none";
                node.className = "button character dashedmenubutton";
              } else {
                if (link.startsWith("dragon_")) {
                  link = link.slice(7);
                  node.dataset.decoration = link;
                }
                node.setBackgroundImage("theme/style/player/" + link + "1.png");
                node.style.backgroundSize = "100% 100%";
              }
              if (link == "custom") {
                node.classList.add("transparent");
                game.getDB("image", "border_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    var data = fileLoadedEvent.target.result;
                    node.style.backgroundImage = "url(" + data + ")";
                    node.className = "button character";
                    node.parentNode.lastChild.classList.add("showdelete");
                    node.style.backgroundSize = "100% 100%";
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              }
            },
            onclick(layout) {
              game.saveConfig("border_style", layout);
              if (ui.css.border_stylesheet) {
                ui.css.border_stylesheet.remove();
                delete ui.css.border_stylesheet;
              }
              if (layout == "custom") {
                game.getDB("image", "border_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    if (ui.css.border_stylesheet) {
                      ui.css.border_stylesheet.remove();
                    }
                    ui.css.border_stylesheet = lib.init.sheet();
                    ui.css.border_stylesheet.id = "ui.css.border";
                    ui.css.border_stylesheet.sheet.insertRule(
                      '#window .player>.framebg{display:block;background-image:url("' + fileLoadedEvent.target.result + '")}',
                      0
                    );
                    ui.css.border_stylesheet.sheet.insertRule(
                      ".player>.count{z-index: 3 !important;border-radius: 2px !important;text-align: center !important;}",
                      0
                    );
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              } else if (layout != "default" && layout != "auto") {
                ui.css.border_stylesheet = lib.init.sheet();
                if (layout.startsWith("dragon_")) {
                  layout = layout.slice(7);
                  ui.arena.dataset.framedecoration = layout;
                } else {
                  ui.arena.dataset.framedecoration = "";
                }
                ui.css.border_stylesheet.sheet.insertRule(
                  '#window .player>.framebg,#window #arena.long.mobile:not(.fewplayer) .player[data-position="0"]>.framebg{display:block;background-image:url("' + lib.assetURL + "theme/style/player/" + layout + '1.png")}',
                  0
                );
                ui.css.border_stylesheet.sheet.insertRule(
                  '#window #arena.long:not(.fewplayer) .player>.framebg, #arena.oldlayout .player>.framebg{background-image:url("' + lib.assetURL + "theme/style/player/" + layout + '3.png")}',
                  0
                );
                ui.css.border_stylesheet.sheet.insertRule(
                  ".player>.count{z-index: 3 !important;border-radius: 2px !important;text-align: center !important;}",
                  0
                );
              }
            },
            unfrequent: true
          },
          autoborder_count: {
            name: "\u8FB9\u6846\u5347\u7EA7\u65B9\u5F0F",
            intro: "<strong>\u51FB\u6740</strong> \u6BCF\u51FB\u6740\u4E00\u4EBA\uFF0C\u8FB9\u6846\u63D0\u5347\u4E24\u7EA7<br><strong>\u4F24\u5BB3</strong> \u6BCF\u9020\u62102\u70B9\u4F24\u5BB3\uFF0C\u8FB9\u6846\u63D0\u5347\u4E00\u7EA7<br><strong>\u6DF7\u5408</strong> \u51FB\u6740\u91CF\u51B3\u5B9A\u8FB9\u6846\u989C\u8272\uFF0C\u4F24\u5BB3\u91CF\u51B3\u5B9A\u8FB9\u6846\u88C5\u9970",
            init: "kill",
            item: {
              kill: "\u51FB\u6740",
              damage: "\u4F24\u5BB3",
              mix: "\u6DF7\u5408"
            },
            unfrequent: true
          },
          autoborder_start: {
            name: "\u57FA\u7840\u8FB9\u6846\u989C\u8272",
            init: "bronze",
            item: {
              bronze: "\u94DC",
              silver: "\u94F6",
              gold: "\u91D1"
            },
            unfrequent: true
          },
          player_border: {
            name: "\u8FB9\u6846\u5BBD\u5EA6",
            init: "normal",
            intro: "\u8BBE\u7F6E\u89D2\u8272\u7684\u8FB9\u6846\u5BBD\u5EA6",
            unfrequent: true,
            item: {
              slim: "\u7EC6",
              narrow: "\u7A84",
              normal: "\u4E2D",
              wide: "\u5BBD"
            },
            onclick(item) {
              game.saveConfig("player_border", item);
              if (item != "wide" || game.layout == "long" || game.layout == "long2") {
                ui.arena.classList.add("slim_player");
              } else {
                ui.arena.classList.remove("slim_player");
              }
              if (item == "slim") {
                ui.arena.classList.add("uslim_player");
              } else {
                ui.arena.classList.remove("uslim_player");
              }
              if (item == "narrow") {
                ui.arena.classList.add("mslim_player");
              } else {
                ui.arena.classList.remove("mslim_player");
              }
              if (item == "normal" && lib.config.mode != "brawl" && (game.layout == "long" || game.layout == "long2")) {
                ui.arena.classList.add("lslim_player");
              } else {
                ui.arena.classList.remove("lslim_player");
              }
              ui.window.dataset.player_border = item;
            }
          },
          menu_style: {
            name: "\u83DC\u5355\u80CC\u666F",
            init: "default",
            item: {
              wood: "\u6728\u7EB9",
              music: "\u97F3\u4E50",
              simple: "\u7B80\u7EA6",
              custom: "\u81EA\u5B9A",
              default: "\u9ED8\u8BA4"
            },
            visualBar: function(node, item, create, switcher) {
              if (node.created) {
                return;
              }
              var button;
              for (var i = 0; i < node.parentNode.childElementCount; i++) {
                if (node.parentNode.childNodes[i]._link == "custom") {
                  button = node.parentNode.childNodes[i];
                }
              }
              if (!button) {
                return;
              }
              node.created = true;
              var deletepic;
              ui.create.filediv(".menubutton", "\u6DFB\u52A0\u56FE\u7247", node, function(file) {
                if (file) {
                  game.putDB("image", "menu_style", file, function() {
                    game.getDB("image", "menu_style", function(fileToLoad) {
                      if (!fileToLoad) {
                        return;
                      }
                      var fileReader = new FileReader();
                      fileReader.onload = function(fileLoadedEvent) {
                        var data = fileLoadedEvent.target.result;
                        button.style.backgroundImage = "url(" + data + ")";
                        button.style.backgroundSize = "cover";
                        button.className = "button character";
                        node.classList.add("showdelete");
                      };
                      fileReader.readAsDataURL(fileToLoad, "UTF-8");
                    });
                  });
                }
              }).inputNode.accept = "image/*";
              deletepic = ui.create.div(".menubutton.deletebutton", "\u5220\u9664\u56FE\u7247", node, function() {
                if (confirm("\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u56FE\u7247\uFF1F\uFF08\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF09")) {
                  game.deleteDB("image", "menu_style");
                  button.style.backgroundImage = "none";
                  button.style.backgroundSize = "auto";
                  button.className = "button character dashedmenubutton";
                  node.classList.remove("showdelete");
                  if (lib.config.menu_style == "custom") {
                    lib.configMenu.appearence.config.menu_style.onclick("default");
                    switcher.lastChild.innerHTML = "\u9ED8\u8BA4";
                  }
                  button.classList.add("transparent");
                }
              });
            },
            visualMenu: function(node, link, name2, config) {
              node.className = "button character";
              node.style.backgroundSize = "auto";
              switch (link) {
                case "default":
                case "custom": {
                  node.style.backgroundImage = "none";
                  node.classList.add("dashedmenubutton");
                  break;
                }
                case "wood":
                  node.setBackgroundImage("theme/woodden/wood2.png");
                  break;
                case "music":
                  node.style.backgroundImage = "linear-gradient(#4b4b4b, #464646)";
                  break;
                case "simple":
                  node.style.backgroundImage = "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4))";
                  break;
              }
              if (link == "custom") {
                node.classList.add("transparent");
                game.getDB("image", "menu_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    var data = fileLoadedEvent.target.result;
                    node.style.backgroundImage = "url(" + data + ")";
                    node.style.backgroundSize = "cover";
                    node.className = "button character";
                    node.parentNode.lastChild.classList.add("showdelete");
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              }
            },
            onclick(layout) {
              game.saveConfig("menu_style", layout);
              if (ui.css.menu_stylesheet) {
                ui.css.menu_stylesheet.remove();
                delete ui.css.menu_stylesheet;
              }
              if (layout == "custom") {
                game.getDB("image", "menu_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    if (ui.css.menu_stylesheet) {
                      ui.css.menu_stylesheet.remove();
                    }
                    ui.css.menu_stylesheet = lib.init.sheet(
                      'html #window>.dialog.popped,html .menu,html .menubg{background-image:url("' + fileLoadedEvent.target.result + '");background-size:cover}'
                    );
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              } else if (layout != "default") {
                var str = "";
                switch (layout) {
                  case "wood":
                    str = 'url("' + lib.assetURL + 'theme/woodden/wood2.png")';
                    break;
                  case "music":
                    str = "linear-gradient(#4b4b4b, #464646);color:white;text-shadow:black 0 0 2px";
                    break;
                  case "simple":
                    str = "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4));color:white;text-shadow:black 0 0 2px";
                    break;
                }
                ui.css.menu_stylesheet = lib.init.sheet(
                  "html #window>.dialog.popped,html .menu,html .menubg{background-image:" + str + "}"
                );
              }
            },
            unfrequent: true
          },
          control_style: {
            name: "\u6309\u94AE\u80CC\u666F",
            init: "default",
            item: {
              wood: "\u6728\u7EB9",
              music: "\u97F3\u4E50",
              simple: "\u7B80\u7EA6",
              custom: "\u81EA\u5B9A",
              default: "\u9ED8\u8BA4"
            },
            visualBar: function(node, item, create, switcher) {
              if (node.created) {
                return;
              }
              var button;
              for (var i = 0; i < node.parentNode.childElementCount; i++) {
                if (node.parentNode.childNodes[i]._link == "custom") {
                  button = node.parentNode.childNodes[i];
                }
              }
              if (!button) {
                return;
              }
              node.created = true;
              var deletepic;
              ui.create.filediv(".menubutton", "\u6DFB\u52A0\u56FE\u7247", node, function(file) {
                if (file) {
                  game.putDB("image", "control_style", file, function() {
                    game.getDB("image", "control_style", function(fileToLoad) {
                      if (!fileToLoad) {
                        return;
                      }
                      var fileReader = new FileReader();
                      fileReader.onload = function(fileLoadedEvent) {
                        var data = fileLoadedEvent.target.result;
                        button.style.backgroundImage = "url(" + data + ")";
                        button.className = "button character controlbutton";
                        node.classList.add("showdelete");
                      };
                      fileReader.readAsDataURL(fileToLoad, "UTF-8");
                    });
                  });
                }
              }).inputNode.accept = "image/*";
              deletepic = ui.create.div(".menubutton.deletebutton", "\u5220\u9664\u56FE\u7247", node, function() {
                if (confirm("\u786E\u5B9A\u5220\u9664\u81EA\u5B9A\u4E49\u56FE\u7247\uFF1F\uFF08\u6B64\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF09")) {
                  game.deleteDB("image", "control_style");
                  button.style.backgroundImage = "none";
                  button.className = "button character controlbutton dashedmenubutton";
                  node.classList.remove("showdelete");
                  if (lib.config.control_style == "custom") {
                    lib.configMenu.appearence.config.control_style.onclick("default");
                    switcher.lastChild.innerHTML = "\u9ED8\u8BA4";
                  }
                  button.classList.add("transparent");
                }
              });
            },
            visualMenu: function(node, link, name2, config) {
              node.className = "button character controlbutton";
              node.style.backgroundSize = "";
              switch (link) {
                case "default":
                case "custom": {
                  node.style.backgroundImage = "none";
                  node.classList.add("dashedmenubutton");
                  break;
                }
                case "wood":
                  node.setBackgroundImage("theme/woodden/wood.jpg");
                  break;
                case "music":
                  node.style.backgroundImage = "linear-gradient(#4b4b4b, #464646)";
                  break;
                case "simple":
                  node.style.backgroundImage = "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4))";
                  break;
              }
              if (link == "custom") {
                node.classList.add("transparent");
                game.getDB("image", "control_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    var data = fileLoadedEvent.target.result;
                    node.style.backgroundImage = "url(" + data + ")";
                    node.className = "button character controlbutton";
                    node.parentNode.lastChild.classList.add("showdelete");
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              }
            },
            onclick(layout) {
              game.saveConfig("control_style", layout);
              if (ui.css.control_stylesheet) {
                ui.css.control_stylesheet.remove();
                delete ui.css.control_stylesheet;
              }
              if (layout == "custom") {
                game.getDB("image", "control_style", function(fileToLoad) {
                  if (!fileToLoad) {
                    return;
                  }
                  var fileReader = new FileReader();
                  fileReader.onload = function(fileLoadedEvent) {
                    if (ui.css.control_stylesheet) {
                      ui.css.control_stylesheet.remove();
                    }
                    ui.css.control_stylesheet = lib.init.sheet(
                      '#window .control,.menubutton:not(.active):not(.highlight):not(.red):not(.blue),#window #system>div>div{background-image:url("' + fileLoadedEvent.target.result + '")}'
                    );
                  };
                  fileReader.readAsDataURL(fileToLoad, "UTF-8");
                });
              } else if (layout != "default") {
                var str = "";
                switch (layout) {
                  case "wood":
                    str = 'url("' + lib.assetURL + 'theme/woodden/wood.jpg")';
                    break;
                  case "music":
                    str = "linear-gradient(#4b4b4b, #464646);color:white;text-shadow:black 0 0 2px";
                    break;
                  case "simple":
                    str = "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4));color:white;text-shadow:black 0 0 2px";
                    break;
                }
                if (layout == "wood") {
                  ui.css.control_stylesheet = lib.init.sheet(
                    "#window .control,#window .menubutton,#window #system>div>div,#window #system>div>.pressdown2{background-image:" + str + "}"
                  );
                } else {
                  ui.css.control_stylesheet = lib.init.sheet(
                    "#window .control,.menubutton:not(.active):not(.highlight):not(.red):not(.blue),#window #system>div>div{background-image:" + str + "}"
                  );
                }
              }
            },
            unfrequent: true
          },
          custom_button: {
            name: "\u81EA\u5B9A\u4E49\u6309\u94AE\u9AD8\u5EA6",
            init: false,
            unfrequent: true,
            onclick(bool) {
              if (bool !== "skip") {
                game.saveConfig("custom_button", bool);
              }
              if (ui.css.buttonsheet) {
                ui.css.buttonsheet.remove();
              }
              if (lib.config.custom_button) {
                var cbnum1 = 6 + (parseInt(lib.config.custom_button_system_top) || 0);
                var cbnum2 = 6 + (parseInt(lib.config.custom_button_system_bottom) || 0);
                var cbnum3 = 3 + (parseInt(lib.config.custom_button_control_top) || 0);
                var cbnum4 = 3 + (parseInt(lib.config.custom_button_control_bottom) || 0);
                var cbnum5 = 2;
                var cbnum6 = 2;
                if (cbnum3 < 0) {
                  cbnum5 += cbnum3;
                  cbnum3 = 0;
                }
                if (cbnum4 < 0) {
                  cbnum6 += cbnum4;
                  cbnum4 = 0;
                }
                ui.css.buttonsheet = lib.init.sheet(
                  "#system>div>div, .caption>div>.tdnode{padding-top:" + cbnum1 + "px !important;padding-bottom:" + cbnum2 + "px !important}",
                  "#control>.control>div{padding-top:" + cbnum3 + "px;padding-bottom:" + cbnum4 + "px}",
                  "#control>.control{padding-top:" + cbnum5 + "px;padding-bottom:" + cbnum6 + "px}"
                );
              }
            }
          },
          custom_button_system_top: {
            name: "\u83DC\u5355\u4E0A\u90E8\u9AD8\u5EA6",
            init: "0x",
            item: {
              "-5x": "-5px",
              "-4x": "-4px",
              "-3x": "-3px",
              "-2x": "-2px",
              "-1x": "-1px",
              "0x": "\u9ED8\u8BA4",
              "1x": "1px",
              "2x": "2px",
              "3x": "3px",
              "4x": "4px",
              "5x": "5px"
            },
            unfrequent: true,
            onclick(item) {
              game.saveConfig("custom_button_system_top", item);
              lib.configMenu.appearence.config.custom_button.onclick("skip");
            }
          },
          custom_button_system_bottom: {
            name: "\u83DC\u5355\u4E0B\u90E8\u9AD8\u5EA6",
            init: "0x",
            item: {
              "-5x": "-5px",
              "-4x": "-4px",
              "-3x": "-3px",
              "-2x": "-2px",
              "-1x": "-1px",
              "0x": "\u9ED8\u8BA4",
              "1x": "1px",
              "2x": "2px",
              "3x": "3px",
              "4x": "4px",
              "5x": "5px"
            },
            unfrequent: true,
            onclick(item) {
              game.saveConfig("custom_button_system_bottom", item);
              lib.configMenu.appearence.config.custom_button.onclick("skip");
            }
          },
          custom_button_control_top: {
            name: "\u6280\u80FD\u4E0A\u90E8\u9AD8\u5EA6",
            init: "0x",
            item: {
              "-5x": "-5px",
              "-4x": "-4px",
              "-3x": "-3px",
              "-2x": "-2px",
              "-1x": "-1px",
              "0x": "\u9ED8\u8BA4",
              "1x": "1px",
              "2x": "2px",
              "3x": "3px",
              "4x": "4px",
              "5x": "5px"
            },
            unfrequent: true,
            onclick(item) {
              game.saveConfig("custom_button_control_top", item);
              lib.configMenu.appearence.config.custom_button.onclick("skip");
            }
          },
          custom_button_control_bottom: {
            name: "\u6280\u80FD\u4E0B\u90E8\u9AD8\u5EA6",
            init: "0x",
            item: {
              "-5x": "-5px",
              "-4x": "-4px",
              "-3x": "-3px",
              "-2x": "-2px",
              "-1x": "-1px",
              "0x": "\u9ED8\u8BA4",
              "1x": "1px",
              "2x": "2px",
              "3x": "3px",
              "4x": "4px",
              "5x": "5px"
            },
            unfrequent: true,
            onclick(item) {
              game.saveConfig("custom_button_control_bottom", item);
              lib.configMenu.appearence.config.custom_button.onclick("skip");
            }
          },
          radius_size: {
            name: "\u5706\u89D2\u5927\u5C0F",
            init: "default",
            item: {
              off: "\u5173\u95ED",
              reduce: "\u51CF\u5C0F",
              default: "\u9ED8\u8BA4",
              increase: "\u589E\u5927"
            },
            unfrequent: true,
            onclick(item) {
              game.saveConfig("radius_size", item);
              ui.window.dataset.radius_size = item;
            }
          },
          glow_phase: {
            name: "\u5F53\u524D\u56DE\u5408\u89D2\u8272\u9AD8\u4EAE",
            unfrequent: true,
            init: "green",
            intro: "\u8BBE\u7F6E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u7684\u8FB9\u6846\u989C\u8272",
            item: {
              none: "\u65E0",
              yellow: "\u9EC4\u8272",
              green: "\u7EFF\u8272",
              purple: "\u7D2B\u8272"
            },
            onclick(bool) {
              game.saveConfig("glow_phase", bool);
              lib.init.cssstyles();
            }
          },
          fold_card: {
            name: "\u6298\u53E0\u624B\u724C",
            init: true,
            unfrequent: true
          },
          fold_mode: {
            name: "\u6298\u53E0\u6A21\u5F0F\u83DC\u5355",
            intro: "\u5173\u95ED\u540E\u6A21\u5F0F\u83DC\u5355\u4E2D\u201C\u66F4\u591A\u201D\u5185\u7684\u9879\u76EE\u5C06\u76F4\u63A5\u5C55\u5F00",
            init: true,
            unfrequent: true
          },
          seperate_control: {
            name: "\u5206\u79BB\u9009\u9879\u6761",
            init: true,
            unfrequent: true,
            intro: "\u5F00\u542F\u540E\u73A9\u5BB6\u5728\u8FDB\u884C\u9009\u62E9\u65F6\u4E0D\u540C\u7684\u9009\u9879\u5C06\u5206\u5F00\uFF0C\u800C\u4E0D\u662F\u8FDE\u5728\u4E00\u8D77"
          },
          blur_ui: {
            name: "\u6A21\u7CCA\u6548\u679C",
            intro: "\u5728\u6682\u505C\u6216\u6253\u5F00\u83DC\u5355\u65F6\u5F00\u542F\u6A21\u7CCA\u6548\u679C",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("blur_ui", bool);
              if (bool) {
                ui.window.classList.add("blur_ui");
              } else {
                ui.window.classList.remove("blur_ui");
              }
            }
          },
          glass_ui: {
            name: "\u73BB\u7483\u4E3B\u9898",
            intro: "\u4E3A\u6E38\u620F\u4E3B\u9898\u6253\u5F00\u73BB\u7483\u6548\u679C\uFF08\u624B\u673A\u6682\u4E0D\u652F\u6301\uFF09",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("glass_ui", bool);
              if (bool) {
                ui.window.classList.add("glass_ui");
              } else {
                ui.window.classList.remove("glass_ui");
              }
            }
          },
          damage_shake: {
            name: "\u4F24\u5BB3\u6296\u52A8",
            intro: "\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u65F6\u7684\u6296\u52A8\u6548\u679C",
            init: true,
            unfrequent: true
          },
          button_press: {
            name: "\u6309\u94AE\u6548\u679C",
            intro: "\u9009\u9879\u6761\u88AB\u6309\u4E0B\u65F6\u5C06\u6709\u6309\u4E0B\u6548\u679C",
            init: true,
            unfrequent: true
          },
          jiu_effect: {
            name: "\u559D\u9152\u6548\u679C",
            init: true,
            unfrequent: true
          },
          animation: {
            name: "\u6E38\u620F\u7279\u6548",
            intro: "\u5F00\u542F\u540E\u51FA\u73B0\u5C5E\u6027\u4F24\u5BB3\u3001\u56DE\u590D\u4F53\u529B\u7B49\u60C5\u51B5\u65F6\u4F1A\u663E\u793A\u52A8\u753B",
            init: false,
            unfrequent: true
          },
          spread_card: {
            name: "\u624B\u724C\u5C55\u5F00",
            intro: "\u624B\u724C\u6298\u53E0\u65F6\uFF0C\u70B9\u51FB\u5361\u724C\u4F1A\u5C55\u5F00\u5468\u56F4\u7684\u624B\u724C",
            init: true,
            unfrequent: false
          },
          card_animation_info: {
            name: "\u5361\u724C\u52A8\u753B\u4FE1\u606F(Beta)",
            intro: "\u5F00\u542F\u540E\u4F1A\u5728\u5361\u724C\u52A8\u753B\u4E2D\u663E\u793A\u4E00\u4E9B\u4FE1\u606F\u6765\u6E90\u5E76\u542F\u7528\u865A\u62DF\u724C\u52A8\u753B(Beta\u6D4B\u8BD5\u529F\u80FD\uFF0C\u5982\u9047\u5F02\u5E38\u53EF\u5173\u95ED\u8BE5\u529F\u80FD)",
            init: false,
            unfrequent: false
          },
          animation_choose_to_move: {
            name: "\u79FB\u52A8\u5361\u724C\u52A8\u753B",
            intro: "\u5F00\u542F\u540E\u5C06\u542F\u7528chooseToMove\uFF08\u89C2\u661F\u7C7B\uFF09\u7684\u52A8\u753B",
            init: true,
            unfrequent: false
          },
          skill_animation_type: {
            name: "\u6280\u80FD\u7279\u6548",
            intro: "\u5F00\u542F\u540E\u89C9\u9192\u6280\u3001\u9650\u5B9A\u6280\u5C06\u663E\u793A\u5168\u5C4F\u6587\u5B57",
            init: "default",
            unfrequent: true,
            item: {
              default: "\u9ED8\u8BA4",
              old: "\u65E7\u7248",
              off: "\u5173\u95ED"
            }
          },
          die_move: {
            name: "\u9635\u4EA1\u6548\u679C",
            intro: "\u9635\u4EA1\u540E\u6B66\u5C06\u7684\u663E\u793A\u6548\u679C",
            init: "off",
            unfrequent: true,
            item: {
              off: "\u5173\u95ED",
              move: "\u79FB\u52A8",
              flip: "\u7FFB\u9762"
            }
          },
          target_shake: {
            name: "\u76EE\u6807\u6548\u679C",
            intro: "\u4E00\u540D\u73A9\u5BB6\u6210\u4E3A\u5361\u724C\u6216\u6280\u80FD\u7684\u76EE\u6807\u65F6\u7684\u663E\u793A\u6548\u679C",
            init: "off",
            item: {
              off: "\u5173\u95ED",
              zoom: "\u7F29\u653E",
              shake: "\u6296\u52A8"
            },
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("target_shake", bool);
              ui.arena.dataset.target_shake = bool;
            }
          },
          turned_style: {
            name: "\u7FFB\u9762\u6587\u5B57",
            intro: "\u89D2\u8272\u88AB\u7FFB\u9762\u65F6\u663E\u793A\u201C\u7FFB\u9762\u201D",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("turned_style", bool);
              if (bool) {
                ui.arena.classList.remove("hide_turned");
              } else {
                ui.arena.classList.add("hide_turned");
              }
            }
          },
          link_style2: {
            name: "\u6A2A\u7F6E\u6837\u5F0F",
            intro: "\u8BBE\u7F6E\u89D2\u8272\u88AB\u6A2A\u7F6E\u65F6\u7684\u6837\u5F0F",
            init: "chain",
            unfrequent: true,
            item: {
              chain: "\u94C1\u7D22",
              rotate: "\u6A2A\u7F6E",
              mark: "\u6807\u8BB0"
            },
            onclick(style) {
              var list = [];
              for (var i = 0; i < game.players.length; i++) {
                if (game.players[i].isLinked()) {
                  list.push(game.players[i]);
                }
              }
              game.saveConfig("link_style2", style);
              for (var i = 0; i < list.length; i++) {
                if (get.is.linked2(list[i])) {
                  list[i].classList.add("linked2");
                  list[i].classList.remove("linked");
                } else {
                  list[i].classList.add("linked");
                  list[i].classList.remove("linked2");
                }
              }
              if (style == "chain") {
                ui.arena.classList.remove("nolink");
              } else {
                ui.arena.classList.add("nolink");
              }
              ui.updatem();
            }
          },
          cardshape: {
            name: "\u624B\u724C\u663E\u793A",
            intro: "\u5C06\u624B\u724C\u8BBE\u7F6E\u4E3A\u6B63\u65B9\u5F62\u6216\u957F\u65B9\u5F62",
            init: "default",
            unfrequent: true,
            item: {
              default: "\u9ED8\u8BA4",
              oblong: "\u957F\u65B9"
            },
            onclick(item) {
              var linked = false;
              if (game.me && game.me.isLinked()) {
                linked = true;
              }
              game.saveConfig("cardshape", item);
              if (item == "oblong" && (game.layout == "long" || game.layout == "mobile" || game.layout == "long2" || game.layout == "nova")) {
                ui.arena.classList.add("oblongcard");
                ui.window.classList.add("oblongcard");
              } else {
                ui.arena.classList.remove("oblongcard");
                ui.window.classList.remove("oblongcard");
              }
              if (linked) {
                if (get.is.linked2(game.me)) {
                  game.me.classList.remove("linked");
                  game.me.classList.add("linked2");
                } else {
                  game.me.classList.add("linked");
                  game.me.classList.remove("linked2");
                }
              }
            }
          },
          cardtempname: {
            name: "\u89C6\u4E3A\u5361\u724C\u540D\u79F0\u663E\u793A",
            intro: "\u663E\u793A\u5F3A\u5236\u89C6\u4E3A\u7C7B\u5361\u724C\uFF08\u5982\u6B66\u9B42\uFF09\uFF0C\u5305\u62EC\u62C6\u987A\u5BF9\u8BDD\u6846\u5185\u7684\u5224\u5B9A\u724C\uFF08\u56FD\u8272\uFF09\u8F6C\u6362\u7B49\u540D\u79F0\u7684\u663E\u793A\u65B9\u5F0F",
            init: "image",
            unfrequent: true,
            item: {
              default: "\u7EB5\u5411",
              horizon: "\u6A2A\u5411",
              image: "\u56FE\u7247",
              off: "\u7981\u7528"
            },
            onclick(item) {
              game.saveConfig("cardtempname", item);
              if (!game.me || !game.me.getCards) {
                return;
              }
              var hs = game.me.getCards("h");
              for (var i = 0; i < hs.length; i++) {
                if (hs[i]._tempName) {
                  switch (item) {
                    case "default":
                    case "horizon":
                    case "image":
                      ui.create.cardTempName(hs[i]);
                      break;
                    default:
                      hs[i]._tempName.delete();
                      delete hs[i]._tempName;
                  }
                }
              }
            }
          },
          /*textequip:{
          	name:'装备显示',
          	init:'image',
          	unfrequent:true,
          	item:{
          		image:'图片',
          		text:'文字',
          	},
          	onclick(item){
          		game.saveConfig('textequip',item);
          		if(item=='text'&&(game.layout=='long'||game.layout=='mobile')){
          			ui.arena.classList.add('textequip');
          		}
          		else{
          			ui.arena.classList.remove('textequip');
          		}
          	}
          },*/
          buttoncharacter_style: {
            name: "\u9009\u5C06\u6837\u5F0F",
            init: "default",
            item: {
              default: "\u9ED8\u8BA4",
              simple: "\u7CBE\u7B80",
              old: "\u65E7\u7248"
            },
            unfrequent: true
          },
          buttoncharacter_prefix: {
            name: "\u6B66\u5C06\u524D\u7F00",
            init: "default",
            item: {
              default: "\u9ED8\u8BA4",
              simple: "\u4E0D\u663E\u793A\u989C\u8272",
              off: "\u4E0D\u663E\u793A\u524D\u7F00"
            },
            unfrequent: true
          },
          cursor_style: {
            name: "\u9F20\u6807\u6307\u9488",
            init: "auto",
            intro: "\u8BBE\u7F6E\u4E3A\u56FA\u5B9A\u540E\u9F20\u6807\u6307\u9488\u5C06\u4E0D\u968F\u79FB\u52A8\u5230\u7684\u533A\u57DF\u800C\u53D8\u5316",
            unfrequent: true,
            item: {
              auto: "\u81EA\u52A8",
              pointer: "\u56FA\u5B9A"
            },
            onclick(item) {
              game.saveConfig("cursor_style", item);
              if (item == "pointer") {
                ui.window.classList.add("nopointer");
              } else {
                ui.window.classList.remove("nopointer");
              }
            }
          },
          name_font: {
            name: "\u4EBA\u540D\u5B57\u4F53",
            init: "xingkai",
            unfrequent: true,
            item: {},
            textMenu: function(node, link) {
              if (link != "default") {
                node.style.fontFamily = link;
              }
              node.style.fontSize = "20px";
            },
            onclick(font) {
              game.saveConfig("name_font", font);
              lib.init.cssstyles();
            }
          },
          identity_font: {
            name: "\u8EAB\u4EFD\u5B57\u4F53",
            init: "huangcao",
            unfrequent: true,
            item: {},
            textMenu: function(node, link) {
              if (link != "default") {
                node.style.fontFamily = link;
              }
              node.style.fontSize = "20px";
            },
            onclick(font) {
              game.saveConfig("identity_font", font);
              lib.init.cssstyles();
            }
          },
          cardtext_font: {
            name: "\u5361\u724C\u5B57\u4F53",
            init: "default",
            unfrequent: true,
            item: {},
            textMenu: function(node, link) {
              if (link != "default") {
                node.style.fontFamily = link;
              }
              node.style.fontSize = "20px";
            },
            onclick(font) {
              game.saveConfig("cardtext_font", font);
              lib.init.cssstyles();
            }
          },
          global_font: {
            name: "\u754C\u9762\u5B57\u4F53",
            init: "default",
            unfrequent: true,
            item: {},
            textMenu: function(node, link) {
              if (link != "default") {
                node.style.fontFamily = link;
              } else {
                node.style.fontFamily = "'STHeiti','SimHei','Microsoft JhengHei','Microsoft YaHei','WenQuanYi Micro Hei','Suits',Helvetica,Arial,sans-serif";
              }
              node.style.fontSize = "20px";
            },
            onclick(font) {
              game.saveConfig("global_font", font);
              lib.init.cssstyles();
            }
          },
          suits_font: {
            name: "\u66FF\u6362\u82B1\u8272\u5B57\u4F53",
            init: true,
            unfrequent: true,
            intro: "\u4F7F\u7528\u5168\u89D2\u5B57\u7B26\u7684\u82B1\u8272\u66FF\u4EE3\u7CFB\u7EDF\u81EA\u5E26\u7684\u82B1\u8272\uFF08\u91CD\u542F\u6E38\u620F\u540E\u751F\u6548\uFF09",
            onclick(bool) {
              game.saveConfig("suits_font", bool);
            }
          },
          update: function(config, map) {
            if (lib.config.custom_button) {
              map.custom_button_system_top.show();
              map.custom_button_system_bottom.show();
              map.custom_button_control_top.show();
              map.custom_button_control_bottom.show();
            } else {
              map.custom_button_system_top.hide();
              map.custom_button_system_bottom.hide();
              map.custom_button_control_top.hide();
              map.custom_button_control_bottom.hide();
            }
            if (lib.config.change_skin) {
              map.change_skin_auto.show();
            } else {
              map.change_skin_auto.hide();
            }
            if (lib.config.image_background_random) {
              map.image_background_blur.show();
              map.image_background.hide();
            } else {
              map.image_background.show();
              if (lib.config.image_background == "default") {
                map.image_background_blur.hide();
              } else {
                map.image_background_blur.show();
              }
            }
            if (lib.config.layout == "long" || lib.config.layout == "mobile") {
              map.cardshape.show();
              map.phonelayout.show();
            } else {
              if (lib.config.layout == "long2" || lib.config.layout == "nova") {
                map.phonelayout.show();
                map.cardshape.show();
              } else {
                map.phonelayout.hide();
                map.cardshape.hide();
              }
            }
            if (lib.config.layout == "long") {
              map.player_height.show();
            } else {
              if (lib.config.layout == "long2") {
                map.player_height.show();
              } else {
                map.player_height.hide();
              }
            }
            if (lib.config.layout == "nova") {
              map.player_height_nova.show();
            } else {
              map.player_height_nova.hide();
            }
            if (lib.config.touchscreen) {
              map.cursor_style.hide();
            } else {
              map.cursor_style.show();
            }
            if (lib.config.border_style == "auto") {
              map.autoborder_count.show();
              map.autoborder_start.show();
            } else {
              map.autoborder_count.hide();
              map.autoborder_start.hide();
            }
          }
        }
      },
      view: {
        name: "\u663E\u793A",
        config: {
          update: function(config, map) {
            if (lib.config.mode == "versus" || lib.config.mode == "chess" || lib.config.mode == "tafang" || lib.config.mode == "boss") {
              map.show_handcardbutton.show();
            } else {
              map.show_handcardbutton.hide();
            }
            if (lib.config.touchscreen) {
              map.pop_logv.hide();
            } else {
              map.pop_logv.show();
            }
            if (lib.device) {
              if (lib.device == "android") {
                map.show_statusbar_android.show();
                map.show_statusbar_ios.hide();
              } else if (lib.device == "ios") {
                map.show_statusbar_ios.show();
                map.show_statusbar_android.hide();
              }
              if (!game.download) {
                setTimeout(function() {
                  if (!window.StatusBar) {
                  }
                }, 5e3);
              }
            } else {
              map.show_statusbar_ios.hide();
              map.show_statusbar_android.hide();
            }
            if (get.is.phoneLayout()) {
              map.remember_round_button.show();
              map.popequip.show();
              map.filternode_button.show();
              map.show_pause.hide();
              map.show_auto.hide();
              map.show_replay.hide();
              map.show_round_menu.show();
            } else {
              map.show_pause.show();
              map.show_auto.show();
              map.show_replay.show();
              map.show_round_menu.hide();
              map.remember_round_button.hide();
              map.popequip.hide();
              map.filternode_button.hide();
            }
            if (lib.config.show_card_prompt) {
              map.hide_card_prompt_basic.show();
              map.hide_card_prompt_equip.show();
            } else {
              map.hide_card_prompt_basic.hide();
              map.hide_card_prompt_equip.hide();
            }
            if (lib.config.show_log != "off") {
              map.clear_log.show();
            } else {
              map.clear_log.hide();
            }
            if (lib.config.show_charactercard) {
              map.show_charactercardMode.show();
            } else {
              map.show_charactercardMode.hide();
            }
            if (get.is.phoneLayout()) {
              map.show_time2.show();
              map.show_time.hide();
              if (lib.config.show_time2) {
                map.watchface.show();
              } else {
                map.watchface.hide();
              }
            } else {
              map.show_time2.hide();
              map.show_time.show();
              map.watchface.hide();
            }
            if (lib.config.show_extensionmaker) {
              map.show_extensionshare.show();
            } else {
              map.show_extensionshare.hide();
            }
          },
          show_history: {
            name: "\u51FA\u724C\u8BB0\u5F55\u680F",
            init: "off",
            intro: "\u5728\u5C4F\u5E55\u5DE6\u4FA7\u6216\u53F3\u4FA7\u663E\u793A\u51FA\u724C\u8BB0\u5F55",
            unfrequent: true,
            item: {
              off: "\u5173\u95ED",
              left: "\u9760\u5DE6",
              right: "\u9760\u53F3"
            },
            onclick(bool) {
              if (lib.config.show_history == "right") {
                ui.window.addTempClass("rightbar2");
              }
              game.saveConfig("show_history", bool);
              if (_status.video || !_status.prepareArena) {
                return;
              }
              if (bool == "left") {
                ui.window.classList.add("leftbar");
                ui.window.classList.remove("rightbar");
              } else if (bool == "right") {
                ui.window.classList.remove("leftbar");
                ui.window.classList.add("rightbar");
              } else {
                ui.window.classList.remove("leftbar");
                ui.window.classList.remove("rightbar");
              }
            }
          },
          pop_logv: {
            name: "\u81EA\u52A8\u5F39\u51FA\u8BB0\u5F55",
            init: false,
            unfrequent: true
          },
          show_log: {
            name: "\u5386\u53F2\u8BB0\u5F55\u680F",
            init: "off",
            intro: "\u5728\u5C4F\u5E55\u4E2D\u90E8\u663E\u793A\u51FA\u724C\u6587\u5B57\u8BB0\u5F55",
            unfrequent: true,
            item: {
              off: "\u5173\u95ED",
              left: "\u9760\u5DE6",
              center: "\u5C45\u4E2D",
              right: "\u9760\u53F3"
            },
            onclick(bool) {
              game.saveConfig("show_log", bool);
              if (lib.config.show_log != "off") {
                ui.arenalog.style.display = "";
                ui.arenalog.dataset.position = bool;
              } else {
                ui.arenalog.style.display = "none";
                ui.arenalog.innerHTML = "";
              }
            }
          },
          clear_log: {
            name: "\u81EA\u52A8\u6E05\u9664\u5386\u53F2\u8BB0\u5F55",
            init: false,
            unfrequent: true,
            intro: "\u5F00\u542F\u540E\u5C06\u5B9A\u65F6\u6E05\u9664\u5386\u53F2\u8BB0\u5F55\u680F\u7684\u6761\u76EE\uFF08\u800C\u4E0D\u662F\u7B49\u8BB0\u5F55\u680F\u6EE1\u540E\u518D\u6E05\u9664\uFF09"
          },
          log_highlight: {
            name: "\u5386\u53F2\u8BB0\u5F55\u9AD8\u4EAE",
            init: true,
            unfrequent: true,
            intro: "\u5F00\u542F\u540E\u5386\u53F2\u8BB0\u5F55\u4E0D\u540C\u7C7B\u522B\u7684\u4FE1\u606F\u5C06\u4EE5\u4E0D\u540C\u989C\u8272\u663E\u793A"
          },
          show_time: {
            name: "\u663E\u793A\u65F6\u95F4",
            intro: "\u5728\u5C4F\u5E55\u9876\u90E8\u663E\u793A\u5F53\u524D\u65F6\u95F4",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_time", bool);
              if (bool) {
                ui.time.style.display = "";
              } else {
                ui.time.style.display = "none";
              }
            }
          },
          show_time2: {
            name: "\u663E\u793A\u65F6\u95F4",
            intro: "\u5728\u89E6\u5C4F\u6309\u94AE\u5904\u663E\u793A\u5F53\u524D\u65F6\u95F4",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_time2", bool);
              if (bool) {
                ui.roundmenu.classList.add("clock");
              } else {
                ui.roundmenu.classList.remove("clock");
              }
            }
          },
          watchface: {
            name: "\u8868\u76D8\u6837\u5F0F",
            init: "none",
            unfrequent: true,
            item: {
              none: "\u9ED8\u8BA4",
              simple: "\u7B80\u7EA6"
            },
            onclick(item) {
              game.saveConfig("watchface", item);
              ui.roundmenu.dataset.watchface = item;
            }
          },
          show_time3: {
            name: "\u663E\u793A\u6E38\u620F\u65F6\u95F4",
            init: false,
            unfrequent: true
          },
          show_statusbar_android: {
            name: "\u663E\u793A\u72B6\u6001\u680F",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_statusbar_android", bool);
              if (window.StatusBar && lib.device == "android") {
                if (bool) {
                  window.StatusBar.overlaysWebView(false);
                  window.StatusBar.backgroundColorByName("black");
                  window.StatusBar.show();
                } else {
                  window.StatusBar.hide();
                }
              }
            }
          },
          show_statusbar_ios: {
            name: "\u663E\u793A\u72B6\u6001\u680F",
            init: "off",
            unfrequent: true,
            item: {
              default: "\u9ED8\u8BA4",
              overlay: "\u5D4C\u5165",
              auto: "\u81EA\u52A8",
              off: "\u5173\u95ED"
            },
            onclick(bool) {
              game.saveConfig("show_statusbar_ios", bool);
              if (window.StatusBar && lib.device == "ios") {
                if (bool != "off" && bool != "auto") {
                  if (lib.config.show_statusbar_ios == "default") {
                    window.StatusBar.overlaysWebView(false);
                    document.body.classList.remove("statusbar");
                  } else {
                    window.StatusBar.overlaysWebView(true);
                    document.body.classList.add("statusbar");
                  }
                  window.StatusBar.backgroundColorByName("black");
                  window.StatusBar.show();
                } else {
                  document.body.classList.remove("statusbar");
                  window.StatusBar.hide();
                }
              }
            }
          },
          show_card_prompt: {
            name: "\u663E\u793A\u51FA\u724C\u4FE1\u606F",
            intro: "\u51FA\u724C\u65F6\u5728\u4F7F\u7528\u8005\u4E0A\u663E\u793A\u5361\u724C\u540D\u79F0",
            init: true,
            unfrequent: true
          },
          hide_card_prompt_basic: {
            name: "\u9690\u85CF\u57FA\u672C\u724C\u4FE1\u606F",
            intro: "\u4E0D\u663E\u793A\u57FA\u672C\u724C\u540D\u79F0",
            init: false,
            unfrequent: true
          },
          hide_card_prompt_equip: {
            name: "\u9690\u85CF\u88C5\u5907\u724C\u4FE1\u606F",
            intro: "\u4E0D\u663E\u793A\u88C5\u5907\u724C\u540D\u79F0",
            init: false,
            unfrequent: true
          },
          show_phase_prompt: {
            name: "\u663E\u793A\u9636\u6BB5\u4FE1\u606F",
            intro: "\u5728\u5F53\u524D\u56DE\u5408\u4E0D\u540C\u9636\u6BB5\u5F00\u59CB\u65F6\u663E\u793A\u9636\u6BB5\u540D\u79F0",
            init: true,
            unfrequent: true
          },
          show_phaseuse_prompt: {
            name: "\u51FA\u724C\u9636\u6BB5\u63D0\u793A",
            intro: "\u5728\u4F60\u51FA\u724C\u65F6\u663E\u793A\u63D0\u793A\u6587\u5B57",
            init: true,
            unfrequent: true
          },
          auto_popped_config: {
            name: "\u81EA\u52A8\u5F39\u51FA\u9009\u9879",
            intro: "\u9F20\u6807\u79FB\u81F3\u9009\u9879\u6309\u94AE\u65F6\u5F39\u51FA\u6A21\u5F0F\u9009\u62E9\u83DC\u5355",
            init: true,
            unfrequent: true
          },
          auto_popped_history: {
            name: "\u81EA\u52A8\u5F39\u51FA\u5386\u53F2",
            intro: "\u9F20\u6807\u79FB\u81F3\u6682\u505C\u6309\u94AE\u65F6\u5F39\u51FA\u5386\u53F2\u8BB0\u5F55\u83DC\u5355",
            init: false,
            unfrequent: true
          },
          show_round_menu: {
            name: "\u663E\u793A\u89E6\u5C4F\u6309\u94AE",
            init: true,
            unfrequent: true,
            onclick(bool) {
              if (get.is.nomenu("show_round_menu", bool)) {
                return false;
              }
              game.saveConfig("show_round_menu", bool);
              if (bool && ui.roundmenu) {
                ui.roundmenu.style.display = "";
              } else {
                ui.roundmenu.style.display = "none";
                alert("\u5173\u95ED\u89E6\u5C4F\u6309\u94AE\u540E\u53EF\u901A\u8FC7\u624B\u52BF\u6253\u5F00\u83DC\u5355\uFF08\u9ED8\u8BA4\u4E3A\u4E0B\u5212\uFF09");
              }
            }
          },
          remember_round_button: {
            name: "\u8BB0\u4F4F\u6309\u94AE\u4F4D\u7F6E",
            intro: "\u91CD\u65B0\u5F00\u59CB\u540E\u89E6\u5C4F\u6309\u94AE\u5C06\u4FDD\u5B58\u7684\u4E0A\u4E00\u5C40\u7684\u4F4D\u7F6E",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("remember_round_button", bool);
              if (!bool) {
                ui.click.resetround();
              }
            }
          },
          remember_dialog: {
            name: "\u8BB0\u4F4F\u5BF9\u8BDD\u6846\u4F4D\u7F6E",
            intro: "\u79FB\u52A8\u5BF9\u8BDD\u6846\u540E\u65B0\u7684\u5BF9\u8BDD\u6846\u4E5F\u5C06\u5728\u79FB\u52A8\u540E\u7684\u4F4D\u7F6E\u663E\u793A",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("remember_dialog", bool);
              if (!bool) {
                if (ui.dialog) {
                  var dialog = ui.dialog;
                  dialog.style.transform = "";
                  dialog._dragtransform = [0, 0];
                  dialog.style.transition = "all 0.3s";
                  dialog._dragtouches;
                  dialog._dragorigin;
                  dialog._dragorigintransform;
                  setTimeout(function() {
                    dialog.style.transition = "";
                  }, 500);
                }
                game.saveConfig("dialog_transform", [0, 0]);
              }
            }
          },
          transparent_dialog: {
            name: "\u5806\u53E0\u5BF9\u8BDD\u6846\u865A\u5316",
            init: false,
            intro: "\u5F53\u5177\u6709static\u5C5E\u6027\u7684\u5BF9\u8BDD\u6846\u5806\u53E0\uFF08\u5982\u4E94\u8C37\u4E30\u767B\u5BF9\u8BDD\u6846\u4E2D\u63D0\u793A\u65E0\u61C8\u53EF\u51FB\uFF09\u65F6\uFF0C\u5C06\u540E\u65B9\u7684\u5BF9\u8BDD\u6846\u53D8\u4E3A\u534A\u900F\u660E",
            onclick(bool) {
              game.saveConfig("transparent_dialog", bool);
              if (bool) {
                for (var i = 0; i < ui.dialogs.length; i++) {
                  if (ui.dialogs[i] != ui.dialog && ui.dialogs[i].static) {
                    ui.dialogs[i].unfocus();
                  }
                }
              } else {
                for (var i = 0; i < ui.dialogs.length; i++) {
                  if (ui.dialogs[i] != ui.dialog && ui.dialogs[i].static) {
                    ui.dialogs[i].refocus();
                  }
                }
              }
            }
          },
          show_rarity: {
            name: "\u663E\u793A\u6B66\u5C06\u8BC4\u7EA7",
            init: false,
            intro: "\u4EC5\u4F9B\u5A31\u4E50\uFF0C\u91CD\u542F\u540E\u751F\u6548",
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_rarity", bool);
            }
          },
          mark_identity_style: {
            name: "\u6807\u8BB0\u8EAB\u4EFD\u64CD\u4F5C",
            intro: "\u8BBE\u7F6E\u5355\u51FB\u8EAB\u4EFD\u6309\u94AE\u65F6\u7684\u64CD\u4F5C",
            unfrequent: true,
            init: "menu",
            item: {
              menu: "\u83DC\u5355",
              click: "\u5355\u51FB"
            }
          },
          character_dialog_tool: {
            name: "\u81EA\u7531\u9009\u5C06\u663E\u793A",
            intro: "\u70B9\u51FB\u81EA\u7531\u9009\u5C06\u65F6\u9ED8\u8BA4\u663E\u793A\u7684\u6761\u76EE",
            init: "\u6700\u8FD1",
            item: {
              \u6536\u85CF: "\u6536\u85CF",
              \u6700\u8FD1: "\u6700\u8FD1",
              all: "\u5168\u90E8"
            },
            unfrequent: true
          },
          recent_character_number: {
            name: "\u6700\u8FD1\u4F7F\u7528\u6B66\u5C06",
            intro: "\u81EA\u7531\u9009\u5C06\u5BF9\u8BDD\u6846\u4E2D\u6700\u8FD1\u4F7F\u7528\u6B66\u5C06\u7684\u6570\u91CF",
            init: 12,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("recent_character_number", num);
            }
          },
          showMax_character_number: {
            name: "\u6700\u5927\u6B66\u5C06\u6570\u663E\u793A",
            intro: "\u8BBE\u7F6E\u81EA\u7531\u9009\u5C06\u5BF9\u8BDD\u6846\u4E00\u9875\u663E\u793A\u7684\u6700\u5927\u6B66\u5C06\u6570<br><span class=firetext>\u6CE8\u610F\u4E8B\u9879\uFF1A<br><li>\u66F4\u6539\u6B64\u9009\u9879\u540E\uFF0C\u9700\u8981\u91CD\u542F\u6E38\u620F\u4EE5\u4F7F\u7528\u65B0\u9009\u9879\u914D\u7F6E<br><li>\u63A8\u8350\u5C06\u6B64\u9009\u9879\u8BBE\u7F6E\u4E3A\u504F\u5C0F\u6570\u503C\uFF0C\u53EF\u964D\u4F4E\u52A0\u8F7D\u8FC7\u591A\u6B66\u5C06\u65F6\u5BFC\u81F4\u7684\u6027\u80FD\u635F\u8017</span>",
            init: 10,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("showMax_character_number", num);
            }
          },
          popequip: {
            name: "\u89E6\u5C4F\u88C5\u5907\u9009\u62E9",
            intro: "\u8BBE\u7F6E\u89E6\u5C4F\u5E03\u5C40\u4E2D\u9009\u62E9\u88C5\u5907\u7684\u65B9\u5F0F",
            init: true,
            unfrequent: true
          },
          filternode_button: {
            name: "\u89E6\u5C4F\u7B5B\u9009\u6309\u94AE",
            intro: "\u8BBE\u7F6E\u81EA\u7531\u9009\u5C06\u5BF9\u8BDD\u6846\u4E2D\u7B5B\u9009\u6309\u94AE\u7684\u6837\u5F0F",
            init: true,
            unfrequent: true
          },
          show_charactercard: {
            name: "\u663E\u793A\u6B66\u5C06\u8D44\u6599",
            intro: "\u5728\u6B66\u5C06\u754C\u9762\u5355\u51FB\u65F6\u5F39\u51FA\u6B66\u5C06\u8D44\u6599\u5361",
            init: true,
            unfrequent: true
          },
          show_charactercardMode: {
            name: "\u6B66\u5C06\u8D44\u6599\u9ED8\u8BA4\u9875",
            intro: "\u5F39\u51FA\u6B66\u5C06\u8D44\u6599\u5361\u65F6\u9ED8\u8BA4\u6253\u5F00\u7684\u9875\u9762",
            init: "intro",
            item: {
              intro: "\u4ECB\u7ECD",
              skill: "\u6280\u80FD"
            },
            unfrequent: true
          },
          show_favourite: {
            name: "\u663E\u793A\u6DFB\u52A0\u6536\u85CF",
            intro: "\u5728\u89D2\u8272\u7684\u53F3\u952E\u83DC\u5355\u4E2D\u663E\u793A\u6DFB\u52A0\u6536\u85CF",
            init: false,
            unfrequent: true
          },
          show_favmode: {
            name: "\u663E\u793A\u6A21\u5F0F\u6536\u85CF",
            intro: "\u5FEB\u6377\u83DC\u5355\u4E2D\u663E\u793A\u6536\u85CF\u6A21\u5F0F",
            init: true,
            unfrequent: true
          },
          show_favourite_menu: {
            name: "\u663E\u793A\u6536\u85CF\u83DC\u5355",
            intro: "\u5728\u9009\u9879-\u6B66\u5C06\u4E2D\u663E\u793A\u6536\u85CF\u4E00\u680F",
            init: true,
            unfrequent: true
          },
          show_ban_menu: {
            name: "\u663E\u793A\u7981\u5C06\u83DC\u5355",
            intro: "\u5728\u9009\u9879-\u6B66\u5C06\u4E2D\u663E\u793A\u7981\u5C06\u4E00\u680F",
            init: false,
            unfrequent: true
          },
          right_range: {
            name: "\u663E\u793A\u8DDD\u79BB\u4FE1\u606F",
            intro: "\u5728\u89D2\u8272\u7684\u53F3\u952E\u83DC\u5355\u4E2D\u663E\u793A\u8DDD\u79BB\u7B49\u4FE1\u606F",
            init: true,
            unfrequent: true
          },
          hide_card_image: {
            name: "\u9690\u85CF\u5361\u724C\u80CC\u666F",
            intro: "\u6240\u6709\u5361\u724C\u5C06\u4F7F\u7528\u6587\u5B57\u4F5C\u4E3A\u80CC\u666F",
            init: false,
            unfrequent: true,
            restart: true
          },
          show_name: {
            name: "\u663E\u793A\u89D2\u8272\u540D\u79F0",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_name", bool);
              if (bool) {
                ui.arena.classList.remove("hide_name");
              } else {
                ui.arena.classList.add("hide_name");
              }
            }
          },
          show_sex: {
            name: "\u663E\u793A\u89D2\u8272\u6027\u522B",
            intro: "\u5728\u89D2\u8272\u7684\u53F3\u952E\u83DC\u5355\u4E2D\u663E\u793A\u89D2\u8272\u6027\u522B",
            init: true,
            unfrequent: true
          },
          show_group: {
            name: "\u663E\u793A\u89D2\u8272\u52BF\u529B",
            intro: "\u5728\u89D2\u8272\u7684\u53F3\u952E\u83DC\u5355\u4E2D\u663E\u793A\u89D2\u8272\u52BF\u529B",
            init: true,
            unfrequent: true
          },
          show_replay: {
            name: "\u663E\u793A\u91CD\u6765\u6309\u94AE",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_replay", bool);
              if (lib.config.show_replay) {
                ui.replay.style.display = "";
              } else {
                ui.replay.style.display = "none";
              }
            }
          },
          show_playerids: {
            name: "\u663E\u793A\u8EAB\u4EFD\u6309\u94AE",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_playerids", bool);
              if (lib.config.show_playerids) {
                ui.playerids.style.display = "";
              } else {
                ui.playerids.style.display = "none";
              }
            }
          },
          show_sortcard: {
            name: "\u663E\u793A\u6574\u7406\u624B\u724C\u6309\u94AE",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_sortcard", bool);
              if (lib.config.show_sortcard) {
                ui.sortCard.style.display = "";
              } else {
                ui.sortCard.style.display = "none";
              }
            }
          },
          show_pause: {
            name: "\u663E\u793A\u6682\u505C\u6309\u94AE",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_pause", bool);
              if (lib.config.show_pause) {
                ui.pause.style.display = "";
              } else {
                ui.pause.style.display = "none";
              }
            }
          },
          show_auto: {
            name: "\u663E\u793A\u6258\u7BA1\u6309\u94AE",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_auto", bool);
              if (lib.config.show_auto) {
                ui.auto.style.display = "";
              } else {
                ui.auto.style.display = "none";
              }
            }
          },
          show_volumn: {
            name: "\u663E\u793A\u97F3\u91CF\u6309\u94AE",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_volumn", bool);
              if (lib.config.show_volumn) {
                ui.volumn.style.display = "";
              } else {
                ui.volumn.style.display = "none";
              }
            }
          },
          show_cardpile: {
            name: "\u663E\u793A\u724C\u5806\u6309\u94AE",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_cardpile", bool);
              if (bool) {
                ui.cardPileButton.style.display = "";
              } else {
                ui.cardPileButton.style.display = "none";
              }
            }
          },
          show_commonCardpile: {
            name: "\u663E\u793A\u516C\u5171\u533A\u57DF\u6309\u94AE",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_commonCardpile", bool);
              if (bool) {
                ui.commonCardPileButton.style.display = "";
              } else {
                ui.commonCardPileButton.style.display = "none";
              }
            }
          },
          show_cardpile_number: {
            name: "\u663E\u793A\u5269\u4F59\u724C\u6570",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_cardpile_number", bool);
              if (bool) {
                ui.cardPileNumber.style.display = "";
              } else {
                ui.cardPileNumber.style.display = "none";
              }
            }
          },
          show_handcardbutton: {
            name: "\u663E\u793A\u624B\u724C\u6309\u94AE",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_handcardbutton", bool);
            }
          },
          show_giveup: {
            name: "\u663E\u793A\u6295\u964D\u6309\u94AE",
            init: true,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_giveup", bool);
            }
          },
          show_tip: {
            name: "\u663E\u793Atip\u6807\u8BB0",
            intro: "\u663E\u793A\u7C7B\u4F3C\u624B\u6740\u7684\u6B66\u5C06\u6807\u8BB0\u6548\u679C\uFF0C\u5982\uFF1A<br><li>\u84BA\u85DC 5<br><li>\u653E\u9010 \u6280\u80FD\u5931\u6548<br><li>\u6E10\u8425 \u26657",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_tip", bool);
              document.documentElement.style.setProperty("--tip-display", bool ? "flex" : "none");
            }
          },
          show_sortPack: {
            name: "\u663E\u793A\u6B66\u5C06\u5206\u5305",
            intro: "\u5F00\u542F\u540E\uFF0C\u957F\u6309/\u53F3\u952E\u67E5\u770B\u6B66\u5C06\u4FE1\u606F\u65F6\u5C06\u663E\u793A\u6B66\u5C06\u6240\u5728\u5206\u5305",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_sortPack", bool);
            }
          },
          show_deckMonitor: {
            name: "\u663E\u793A\u8BB0\u724C\u5668",
            init: true,
            unfrequent: true,
            onclick(bool) {
              if (_status.connectMode) {
              } else {
                game.saveConfig("show_deckMonitor", bool);
                if (lib.config.show_deckMonitor) {
                  ui.deckMonitor.style.display = "";
                } else {
                  ui.deckMonitor.style.display = "none";
                }
              }
            }
          },
          /*show_deckMonitor_online: {
          	name: "联机显示记牌器",
          	intro: "如果你是房主，此设置对所有人生效",
          	init: false,
          	unfrequent: true,
          	onclick(bool) {
          		if (_status.connectMode) {
          			if (confirm("当前为联机模式，修改此设置须重启，是否重启？")) {
          				game.saveConfig("show_deckMonitor_online", bool);
          				game.reload();
          			} else {
          				this.classList.toggle("on");
          			}
          		} else {
          			game.saveConfig("show_deckMonitor_online", bool);
          		}
          	},
          },*/
          show_wuxie: {
            name: "\u663E\u793A\u65E0\u61C8\u6309\u94AE",
            intro: "\u5728\u53F3\u4E0A\u89D2\u663E\u793A\u4E0D\u8BE2\u95EE\u65E0\u61C8",
            init: false,
            unfrequent: true,
            onclick(bool) {
              game.saveConfig("show_wuxie", bool);
              if (lib.config.show_wuxie) {
                ui.wuxie.style.display = "";
              } else {
                ui.wuxie.style.display = "none";
              }
            }
          },
          wuxie_right: {
            name: "\u65E0\u61C8\u6309\u94AE\u9760\u5DE6",
            init: true,
            unfrequent: true
          },
          show_discardpile: {
            name: "\u6682\u505C\u65F6\u663E\u793A\u5F03\u724C\u5806",
            init: false,
            unfrequent: true
          },
          show_extensionmaker: {
            name: "\u663E\u793A\u5236\u4F5C\u6269\u5C55",
            init: true,
            unfrequent: true
          },
          show_extensionshare: {
            name: "\u663E\u793A\u5206\u4EAB\u6269\u5C55",
            init: true,
            unfrequent: true
          },
          show_characternamepinyin: {
            name: "\u663E\u793A\u6B66\u5C06\u540D\u6CE8\u89E3",
            intro: "\u5728\u6B66\u5C06\u8D44\u6599\u5361\u663E\u793A\u6B66\u5C06\u540D\u53CA\u5176\u6CE8\u89E3\u3001\u6027\u522B\u3001\u52BF\u529B\u3001\u4F53\u529B\u7B49\u4FE1\u606F",
            init: "showCodeIdentifier",
            unfrequent: true,
            item: {
              doNotShow: "\u4E0D\u663E\u793A",
              showPinyin: "\u62FC\u97F3(\u6837\u5F0F\u4E00)",
              showCodeIdentifier: "\u4EE3\u7801ID(\u6837\u5F0F\u4E00)",
              showPinyin2: "\u62FC\u97F3(\u6837\u5F0F\u4E8C)",
              showCodeIdentifier2: "\u4EE3\u7801ID(\u6837\u5F0F\u4E8C)"
            },
            visualMenu: (node, link, name2) => {
              node.classList.add("button", "character");
              const style = node.style;
              style.alignItems = "center";
              style.animation = "background-position-left-center-right-center-left-center 15s ease infinite";
              style.background = "linear-gradient(-45deg, #EE7752, #E73C7E, #23A6D5, #23D5AB)";
              style.backgroundSize = "400% 400%";
              style.display = "flex";
              style.height = "60px";
              style.justifyContent = "center";
              style.width = "180px";
              const firstChild = node.firstChild;
              firstChild.removeAttribute("class");
              firstChild.style.position = "initial";
              if (link == "doNotShow") {
                return;
              }
              const ruby = document.createElement("ruby");
              ruby.textContent = name2;
              const rt = document.createElement("rt");
              rt.style.fontSize = "smaller";
              if (link == "showPinyin2" || link == "showCodeIdentifier2") {
                rt.textContent = link == "showCodeIdentifier2" ? "[" + link + "]" : "[" + get.pinyin(name2) + "]";
                ruby.appendChild(rt);
              } else {
                const leftParenthesisRP = document.createElement("rp");
                leftParenthesisRP.textContent = "\uFF08";
                ruby.appendChild(leftParenthesisRP);
                rt.textContent = link == "showCodeIdentifier" ? link : get.pinyin(name2).join(" ");
                ruby.appendChild(rt);
                const rightParenthesisRP = document.createElement("rp");
                rightParenthesisRP.textContent = "\uFF09";
                ruby.appendChild(rightParenthesisRP);
              }
              firstChild.innerHTML = ruby.outerHTML;
            }
          },
          show_skillnamepinyin: {
            name: "\u663E\u793A\u6280\u80FD\u540D\u6CE8\u89E3",
            intro: "\u5728\u6B66\u5C06\u8D44\u6599\u5361\u663E\u793A\u6280\u80FD\u540D\u6CE8\u89E3",
            get init() {
              return lib.configMenu.view.config.show_characternamepinyin.init;
            },
            set init(newVal) {
              lib.configMenu.view.config.show_characternamepinyin.init = newVal;
            },
            get unfrequent() {
              return lib.configMenu.view.config.show_characternamepinyin.unfrequent;
            },
            set unfrequent(newVal) {
              lib.configMenu.view.config.show_characternamepinyin.unfrequent = newVal;
            },
            get item() {
              return lib.configMenu.view.config.show_characternamepinyin.item;
            },
            set item(newVal) {
              lib.configMenu.view.config.show_characternamepinyin.item = newVal;
            },
            get visualMenu() {
              return lib.configMenu.view.config.show_characternamepinyin.visualMenu;
            },
            set visualMenu(newVal) {
              lib.configMenu.view.config.show_characternamepinyin.visualMenu = newVal;
            }
          }
        }
      },
      audio: {
        name: "\u97F3\u6548",
        config: {
          update: function(config, map) {
            if (lib.config.background_music == "music_custom" && (lib.device || lib.node)) {
              map.import_music.show();
            } else {
              map.import_music.hide();
            }
            map.clear_background_music[get.is.object(lib.config.customBackgroundMusic) ? "show" : "hide"]();
            ui.background_music_setting = map.background_music;
            map.background_music._link.config.updatex.call(map.background_music, []);
          },
          background_music: {
            updatex: function() {
              this.lastChild.innerHTML = this._link.config.item[lib.config.background_music];
              var menu = this._link.menu;
              for (var i = 0; i < menu.childElementCount; i++) {
                if (!["music_off", "music_custom", "music_random"].concat(lib.config.all.background_music).includes(menu.childNodes[i]._link)) {
                  menu.childNodes[i].delete();
                }
              }
            },
            name: "\u80CC\u666F\u97F3\u4E50",
            init: true,
            item: {
              music_default: "\u9ED8\u8BA4"
            },
            onclick(item) {
              game.saveConfig("background_music", item);
              game.playBackgroundMusic();
            }
          },
          import_music: {
            name: '<div style="white-space:nowrap;width:calc(100% - 5px)"><input type="file" style="width:calc(100% - 40px)" accept="audio/*"><button style="width:40px">\u786E\u5B9A</button></div>',
            clear: true
          },
          background_audio: {
            name: "\u6E38\u620F\u97F3\u6548",
            init: true
          },
          background_speak: {
            name: "\u4EBA\u7269\u914D\u97F3",
            init: true
          },
          equip_audio: {
            name: "\u88C5\u5907\u914D\u97F3",
            init: false
          },
          repeat_audio: {
            name: "\u64AD\u653E\u91CD\u590D\u8BED\u97F3",
            init: false
          },
          volumn_audio: {
            name: "\u97F3\u6548\u97F3\u91CF",
            init: 8,
            item: {
              0: "\u3007",
              1: "\u4E00",
              2: "\u4E8C",
              3: "\u4E09",
              4: "\u56DB",
              5: "\u4E94",
              6: "\u516D",
              7: "\u4E03",
              8: "\u516B"
            },
            onclick(volume) {
              game.saveConfig("volumn_audio", parseInt(volume));
            }
          },
          volumn_background: {
            name: "\u97F3\u4E50\u97F3\u91CF",
            init: 8,
            item: {
              0: "\u3007",
              1: "\u4E00",
              2: "\u4E8C",
              3: "\u4E09",
              4: "\u56DB",
              5: "\u4E94",
              6: "\u516D",
              7: "\u4E03",
              8: "\u516B"
            },
            onclick(volume) {
              game.saveConfig("volumn_background", parseInt(volume));
              ui.backgroundMusic.volume = volume / 8;
            }
          },
          clear_background_music: {
            name: "\u6E05\u9664\u81EA\u5B9A\u4E49\u80CC\u666F\u97F3\u4E50",
            clear: true,
            onclick() {
              if (confirm("\u662F\u5426\u6E05\u9664\u5DF2\u5BFC\u5165\u7684\u6240\u6709\u81EA\u5B9A\u4E49\u80CC\u666F\u97F3\u4E50\uFF1F\uFF08\u8BE5\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF01\uFF09")) {
                for (var i in lib.config.customBackgroundMusic) {
                  lib.config.all.background_music.remove(i);
                  if (i.startsWith("cdv_")) {
                    game.removeFile("audio/background/" + i + ".mp3");
                  } else {
                    game.deleteDB("audio", i);
                  }
                }
                lib.config.customBackgroundMusic = null;
                game.saveConfig("customBackgroundMusic", null);
                game.saveConfig("background_music", "music_off");
                if (!_status._aozhan) {
                  game.playBackgroundMusic();
                }
              }
            }
          }
        }
      },
      skill: {
        name: "\u6280\u80FD",
        config: {
          update: function(config, map) {
            for (var i in map) {
              if (map[i]._link.config.type == "autoskill") {
                if (!lib.config.autoskilllist.includes(i)) {
                  map[i].classList.add("on");
                } else {
                  map[i].classList.remove("on");
                }
              } else if (map[i]._link.config.type == "banskill") {
                if (!lib.config.forbidlist.includes(i)) {
                  map[i].classList.add("on");
                } else {
                  map[i].classList.remove("on");
                }
              }
            }
          }
        }
      },
      others: {
        name: "\u5176\u5B83",
        config: {
          // reset_database:{
          // 	name:'重置游戏',
          // 	onclick(){
          // 		var node=this;
          // 		if(node._clearing){
          // 			if(indexedDB) indexedDB.deleteDatabase(lib.configprefix+'data');
          // 			game.reload();
          // 			return;
          // 		}
          // 		node._clearing=true;
          // 		node.innerHTML='单击以确认 (3)';
          // 		setTimeout(function(){
          // 			node.innerHTML='单击以确认 (2)';
          // 			setTimeout(function(){
          // 				node.innerHTML='单击以确认 (1)';
          // 				setTimeout(function(){
          // 					node.innerHTML='重置游戏录像';
          // 					delete node._clearing;
          // 				},1000);
          // 			},1000);
          // 		},1000);
          // 	},
          // 	clear:true
          // },
          reset_game: {
            name: "\u91CD\u7F6E\u6E38\u620F\u8BBE\u7F6E",
            onclick() {
              var node = this;
              if (node._clearing) {
                var noname_inited = localStorage.getItem("noname_inited");
                var onlineKey = localStorage.getItem(lib.configprefix + "key");
                localStorage.clear();
                if (noname_inited) {
                  localStorage.setItem("noname_inited", noname_inited);
                }
                if (onlineKey) {
                  localStorage.setItem(lib.configprefix + "key", onlineKey);
                }
                game.deleteDB("config");
                game.deleteDB("data");
                game.reload();
                return;
              }
              node._clearing = true;
              node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (3)";
              setTimeout(function() {
                node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (2)";
                setTimeout(function() {
                  node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (1)";
                  setTimeout(function() {
                    node.firstChild.innerHTML = "\u91CD\u7F6E\u6E38\u620F\u8BBE\u7F6E";
                    delete node._clearing;
                  }, 1e3);
                }, 1e3);
              }, 1e3);
            },
            clear: true
          },
          reset_hiddenpack: {
            name: "\u91CD\u7F6E\u9690\u85CF\u5185\u5BB9",
            onclick() {
              if (this.firstChild.innerHTML != "\u5DF2\u91CD\u7F6E") {
                this.firstChild.innerHTML = "\u5DF2\u91CD\u7F6E";
                game.saveConfig("hiddenModePack", []);
                game.saveConfig("hiddenCharacterPack", []);
                game.saveConfig("hiddenCardPack", []);
                game.saveConfig("hiddenPlayPack", []);
                game.saveConfig("hiddenBackgroundPack", []);
                var that = this;
                setTimeout(function() {
                  that.firstChild.innerHTML = "\u91CD\u7F6E\u9690\u85CF\u5185\u5BB9";
                  setTimeout(function() {
                    if (confirm("\u662F\u5426\u91CD\u65B0\u542F\u52A8\u4F7F\u6539\u53D8\u751F\u6548\uFF1F")) {
                      game.reload();
                    }
                  });
                }, 500);
              }
            },
            clear: true
          },
          reset_tutorial: {
            name: "\u91CD\u7F6E\u65B0\u624B\u5411\u5BFC",
            onclick() {
              if (this.firstChild.innerHTML != "\u5DF2\u91CD\u7F6E") {
                this.firstChild.innerHTML = "\u5DF2\u91CD\u7F6E";
                game.saveConfig("new_tutorial", false);
                game.saveConfig("prompt_hidebg");
                game.saveConfig("prompt_hidepack");
                var that = this;
                setTimeout(function() {
                  that.firstChild.innerHTML = "\u91CD\u7F6E\u65B0\u624B\u5411\u5BFC";
                }, 500);
              }
            },
            clear: true
          },
          import_data: {
            name: "\u5BFC\u5165\u6E38\u620F\u8BBE\u7F6E",
            onclick() {
              ui.import_data_button.classList.toggle("hidden");
            },
            clear: true
          },
          import_data_button: {
            name: '<div style="white-space:nowrap;width:calc(100% - 10px)"><input type="file" accept="*/*" style="width:calc(100% - 40px)"><button style="width:40px">\u786E\u5B9A</button></div>',
            clear: true
          },
          export_data: {
            name: "\u5BFC\u51FA\u6E38\u620F\u8BBE\u7F6E",
            onclick() {
              var data;
              var export_data = function(data2) {
                game.export(lib.init.encode(JSON.stringify(data2)), "\u65E0\u540D\u6740 - \u6570\u636E - " + (/* @__PURE__ */ new Date()).toLocaleString());
              };
              if (!lib.db) {
                data = {};
                for (var i in localStorage) {
                  if (i.startsWith(lib.configprefix)) {
                    data[i] = localStorage[i];
                  }
                }
                export_data(data);
              } else {
                game.getDB("config", null, function(data1) {
                  game.getDB("data", null, function(data2) {
                    export_data({
                      config: data1,
                      data: data2
                    });
                  });
                });
              }
            },
            clear: true
          },
          remove_extension_onfig: {
            name: "\u91CD\u7F6E\u65E0\u6548\u6269\u5C55",
            clear: true,
            async onclick() {
              if (this.firstChild.innerHTML != "\u5DF2\u91CD\u7F6E") {
                let config = lib.config;
                if (get.is.object(config)) {
                  let extensionList = config.extensions;
                  for (let name2 of extensionList) {
                    let num = await game.promises.checkDir(`extension/${name2}`);
                    if (num !== 1) {
                      game.removeExtension(name2);
                    } else {
                      let all = await game.promises.getFileList(`extension/${name2}`);
                      if (all == null ? void 0 : all[1].length) {
                        const hasExtensionJs = all[1].includes("extension.js");
                        const hasInfoJson = all[1].includes("info.json");
                        if (!hasExtensionJs) {
                          const message = hasInfoJson ? `\u6269\u5C55${name2}\u6709 info.json \u4F46\u7F3A\u5C11 extension.js \u6587\u4EF6` : `\u6269\u5C55${name2}\u7F3A\u5C11\u5FC5\u987B\u7684 extension.js \u6587\u4EF6`;
                          console.error(message);
                          game.removeExtension(name2);
                        }
                      }
                    }
                  }
                }
                this.firstChild.innerHTML = "\u5DF2\u91CD\u7F6E";
                const that = this;
                setTimeout(function() {
                  that.firstChild.innerHTML = "\u91CD\u7F6E\u65E0\u6548\u6269\u5C55";
                  setTimeout(function() {
                    let ret = confirm(`\u68C0\u6D4B\u5B8C\u6210\uFF0C\u5DF2\u4E3A\u4F60\u6E05\u9664\u65E0\u6548\u914D\u7F6E\uFF0C\u662F\u5426\u91CD\u542F\uFF1F`);
                    if (ret) {
                      game.reload();
                    }
                  });
                }, 500);
              }
            }
          },
          redownload_game: {
            name: "\u91CD\u65B0\u4E0B\u8F7D\u6E38\u620F",
            onclick() {
              var node = this;
              if (node._clearing) {
                localStorage.removeItem("noname_inited");
                game.reload();
                return;
              }
              node._clearing = true;
              node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (3)";
              setTimeout(function() {
                node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (2)";
                setTimeout(function() {
                  node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (1)";
                  setTimeout(function() {
                    node.firstChild.innerHTML = "\u91CD\u65B0\u4E0B\u8F7D\u6E38\u620F";
                    delete node._clearing;
                  }, 1e3);
                }, 1e3);
              }, 1e3);
            },
            clear: true
          },
          update: function(config, map) {
            if (lib.device || lib.node) {
              map.redownload_game.show();
            } else {
              map.redownload_game.hide();
            }
          }
          // trim_game:{
          // 	name:'隐藏非官方扩展包',
          // 	onclick(){
          // 		if(this.innerHTML!='已隐藏'){
          // 			this.innerHTML='已隐藏';
          //      						 var pack=lib.config.all.cards.slice(0);
          //      						 if(Array.isArray(lib.config.hiddenCardPack)){
          //      									  for(var i=0;i<lib.config.hiddenCardPack.length;i++){
          //      															pack.add(lib.config.hiddenCardPack[i]);
          //      									  }
          //      						 }
          //      						 for(var i=0;i<pack.length;i++){
          //      									  if(lib.config.all.sgscards.includes(pack[i])){
          //      															pack.splice(i--,1);
          //      									  }
          //      						 }
          // 			game.saveConfig('hiddenCardPack',pack);
          //
          //      						 var pack=lib.config.all.characters.slice(0);
          //      						 if(Array.isArray(lib.config.hiddenCharacterPack)){
          //      									  for(var i=0;i<lib.config.hiddenCharacterPack.length;i++){
          //      															pack.add(lib.config.hiddenCharacterPack[i]);
          //      									  }
          //      						 }
          //      						 for(var i=0;i<pack.length;i++){
          //      									  if(lib.config.all.sgscharacters.includes(pack[i])){
          //      															pack.splice(i--,1);
          //      									  }
          //      						 }
          // 			game.saveConfig('hiddenCharacterPack',pack);
          //
          //      						 var pack=lib.config.all.mode.slice(0);
          //      						 if(Array.isArray(lib.config.hiddenModePack)){
          //      									  for(var i=0;i<lib.config.hiddenModePack.length;i++){
          //      															pack.add(lib.config.hiddenModePack[i]);
          //      									  }
          //      						 }
          //      						 for(var i=0;i<pack.length;i++){
          //      									  if(lib.config.all.sgsmodes.includes(pack[i])){
          //      															pack.splice(i--,1);
          //      									  }
          //      						 }
          // 			game.saveConfig('hiddenModePack',pack);
          //
          // 			var that=this;
          // 			setTimeout(function(){
          // 				that.innerHTML='隐藏非官方扩展包';
          // 			},500);
          // 		}
          // 	},
          // 	clear:true
          // }
        }
      }
    });
    __publicField(this, "extensionMenu", {
      cardpile: {
        enable: {
          name: "\u5F00\u542F",
          init: false,
          restart: true
        },
        intro: {
          name: "\u5C06\u6740\u95EA\u7B49\u724C\u5728\u724C\u5806\u4E2D\u7684\u6BD4\u4F8B\u7EF4\u6301\u5728\u4E0E\u519B\u4E89\u724C\u5806\u76F8\u540C\uFF0C\u9632\u6B62\u5F00\u542F\u6269\u5C55\u5305\u540E\u88AB\u8FC7\u591A\u5730\u7A00\u91CA",
          clear: true,
          nopointer: true
        },
        sha: {
          name: "\u6740",
          init: "1",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        huosha: {
          name: "\u706B\u6740",
          init: "1",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        leisha: {
          name: "\u96F7\u6740",
          init: "1",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        shan: {
          name: "\u95EA",
          init: "1",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        tao: {
          name: "\u6843",
          init: "0",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        jiu: {
          name: "\u9152",
          init: "0",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        wuxie: {
          name: "\u65E0\u61C8\u53EF\u51FB",
          init: "0.5",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        nanman: {
          name: "\u5357\u86EE\u5165\u4FB5",
          init: "0",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        wanjian: {
          name: "\u4E07\u7BAD\u9F50\u53D1",
          init: "0",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        guohe: {
          name: "\u8FC7\u6CB3\u62C6\u6865",
          init: "0",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        shunshou: {
          name: "\u987A\u624B\u7275\u7F8A",
          init: "0",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        tiesuo: {
          name: "\u94C1\u7D22\u8FDE\u73AF",
          init: "0",
          item: {
            1: "\u8865\u5145\u5168\u90E8",
            0.5: "\u8865\u5145\u4E00\u534A",
            0: "\u4E0D\u8865\u5145"
          }
        },
        hide: {
          name: "\u9690\u85CF\u6B64\u6269\u5C55",
          clear: true,
          onclick() {
            if (this.firstChild.innerHTML == "\u9690\u85CF\u6B64\u6269\u5C55") {
              this.firstChild.innerHTML = "\u6B64\u6269\u5C55\u5C06\u5728\u91CD\u542F\u540E\u9690\u85CF";
              lib.config.hiddenPlayPack.add("cardpile");
              if (!lib.config.prompt_hidepack) {
                alert("\u9690\u85CF\u7684\u6269\u5C55\u5305\u53EF\u901A\u8FC7\u9009\u9879-\u5176\u5B83-\u91CD\u7F6E\u9690\u85CF\u5185\u5BB9\u6062\u590D");
                game.saveConfig("prompt_hidepack", true);
              }
            } else {
              this.firstChild.innerHTML = "\u9690\u85CF\u6B64\u6269\u5C55";
              lib.config.hiddenPlayPack.remove("cardpile");
            }
            game.saveConfig("hiddenPlayPack", lib.config.hiddenPlayPack);
          }
        }
      },
      boss: {
        enable: {
          name: "\u5F00\u542F",
          init: false,
          restart: true,
          onswitch: function(bool) {
            if (bool) {
              var storage = { boss: {}, versus: {}, translate: {} };
              var loadversus = function() {
                game.loadModeAsync("versus", function(mode) {
                  for (var i in mode.translate) {
                    storage.translate[i] = mode.translate[i];
                  }
                  for (var i in mode.jiangeboss) {
                    if (mode.jiangeboss[i].isBossAllowed) {
                      storage.versus[i] = mode.jiangeboss[i];
                    }
                  }
                  localStorage.setItem("boss_storage_playpackconfig", JSON.stringify(storage));
                });
              };
              game.loadModeAsync("boss", function(mode) {
                for (var i in mode.translate) {
                  storage.translate[i] = mode.translate[i];
                }
                for (var i in mode.characterPack.mode_boss) {
                  if (mode.characterPack.mode_boss[i].isBossAllowed) {
                    storage.boss[i] = mode.characterPack.mode_boss[i];
                  }
                }
                loadversus();
              });
            } else {
              localStorage.removeItem("boss_storage_playpackconfig");
            }
          }
        },
        intro: {
          name: "\u5C06\u5251\u9601\u548C\u6311\u6218\u6A21\u5F0F\u7684\u6B66\u5C06\u6DFB\u52A0\u5230\u5176\u5B83\u6A21\u5F0F",
          clear: true,
          nopointer: true
        },
        enableai: {
          name: "\u968F\u673A\u9009\u5C06\u53EF\u7528",
          init: false
        },
        hide: {
          name: "\u9690\u85CF\u6B64\u6269\u5C55",
          clear: true,
          onclick() {
            if (this.firstChild.innerHTML == "\u9690\u85CF\u6B64\u6269\u5C55") {
              this.firstChild.innerHTML = "\u6B64\u6269\u5C55\u5C06\u5728\u91CD\u542F\u540E\u9690\u85CF";
              lib.config.hiddenPlayPack.add("boss");
              if (!lib.config.prompt_hidepack) {
                alert("\u9690\u85CF\u7684\u6269\u5C55\u5305\u53EF\u901A\u8FC7\u9009\u9879-\u5176\u5B83-\u91CD\u7F6E\u9690\u85CF\u5185\u5BB9\u6062\u590D");
                game.saveConfig("prompt_hidepack", true);
              }
            } else {
              this.firstChild.innerHTML = "\u9690\u85CF\u6B64\u6269\u5C55";
              lib.config.hiddenPlayPack.remove("boss");
            }
            game.saveConfig("hiddenPlayPack", lib.config.hiddenPlayPack);
          }
        }
      },
      coin: {
        enable: {
          name: "\u5F00\u542F",
          init: false,
          restart: true,
          onclick(bool) {
            if (bool) {
              lib.config.plays.add("coin");
            } else {
              lib.config.plays.remove("coin");
            }
            game.saveConfig("plays", lib.config.plays);
          }
        },
        intro: {
          name: "\u6BCF\u5B8C\u6210\u4E00\u6B21\u5BF9\u5C40\uFF0C\u53EF\u83B7\u5F97\u4E00\u5B9A\u6570\u91CF\u7684\u91D1\u5E01\uFF1B\u91D1\u5E01\u53EF\u7528\u4E8E\u8D2D\u4E70\u6E38\u620F\u7279\u6548",
          clear: true,
          nopointer: true
        },
        display: {
          name: "\u91D1\u5E01\u663E\u793A",
          init: "text",
          item: {
            symbol: "\u7B26\u53F7",
            text: "\u6587\u5B57"
          },
          onclick(item) {
            game.saveConfig("coin_display_playpackconfig", item);
            if (game.changeCoin) {
              game.changeCoin(0);
            }
          }
        },
        canvas: {
          name: "\u7279\u6548\u7F6E\u9876",
          init: false,
          onclick(bool) {
            game.saveConfig("coin_canvas_playpackconfig", bool);
            if (bool) {
              ui.window.classList.add("canvas_top");
            } else {
              ui.window.classList.remove("canvas_top");
            }
          }
        },
        hide: {
          name: "\u9690\u85CF\u6B64\u6269\u5C55",
          clear: true,
          onclick() {
            if (this.firstChild.innerHTML == "\u9690\u85CF\u6B64\u6269\u5C55") {
              this.firstChild.innerHTML = "\u6B64\u6269\u5C55\u5C06\u5728\u91CD\u542F\u540E\u9690\u85CF";
              lib.config.hiddenPlayPack.add("coin");
              if (!lib.config.prompt_hidepack) {
                alert("\u9690\u85CF\u7684\u6269\u5C55\u5305\u53EF\u901A\u8FC7\u9009\u9879-\u5176\u5B83-\u91CD\u7F6E\u9690\u85CF\u5185\u5BB9\u6062\u590D");
                game.saveConfig("prompt_hidepack", true);
              }
            } else {
              this.firstChild.innerHTML = "\u9690\u85CF\u6B64\u6269\u5C55";
              lib.config.hiddenPlayPack.remove("coin");
            }
            game.saveConfig("hiddenPlayPack", lib.config.hiddenPlayPack);
          }
        }
      }
    });
    __publicField(this, "mode", {
      identity: {
        name: "\u8EAB\u4EFD",
        connect: {
          update: function(config, map) {
            if (config.connect_identity_mode == "stratagem") {
              map.connect_round_one_use_fury.show();
            } else {
              map.connect_round_one_use_fury.hide();
            }
            if (config.connect_identity_mode == "zhong") {
              map.connect_player_number.hide();
              map.connect_choice_zhu.hide();
              map.connect_limit_zhu.hide();
              map.connect_enhance_zhu.hide();
              map.connect_enable_mingcha.hide();
              map.connect_choice_zhong.hide();
              map.connect_choice_fan.hide();
              map.connect_choice_nei.hide();
              map.connect_double_nei.hide();
              map.connect_enable_commoner.hide();
              map.connect_choice_commoner.hide();
              map.connect_enable_year_limit.show();
              map.connect_zhong_card.show();
              map.connect_special_identity.hide();
              map.connect_double_character.show();
            } else if (config.connect_identity_mode == "stratagem") {
              map.connect_double_character.show();
              map.connect_player_number.show();
              map.connect_choice_zhu.show();
              map.connect_limit_zhu.hide();
              map.connect_enhance_zhu.hide();
              map.connect_enable_mingcha.hide();
              map.connect_choice_zhong.show();
              map.connect_choice_fan.show();
              map.connect_choice_nei.show();
              map.connect_double_nei.hide();
              map.connect_enable_commoner.hide();
              map.connect_choice_commoner.hide();
              map.connect_enable_year_limit.show();
              map.connect_zhong_card.hide();
              map.connect_special_identity.hide();
            } else if (config.connect_identity_mode == "purple") {
              map.connect_player_number.hide();
              map.connect_choice_zhu.hide();
              map.connect_limit_zhu.hide();
              map.connect_enhance_zhu.hide();
              map.connect_enable_mingcha.hide();
              map.connect_choice_zhong.hide();
              map.connect_choice_fan.hide();
              map.connect_choice_nei.hide();
              map.connect_double_nei.hide();
              map.connect_enable_commoner.hide();
              map.connect_choice_commoner.hide();
              map.connect_enable_year_limit.hide();
              map.connect_zhong_card.hide();
              map.connect_special_identity.hide();
              map.connect_double_character.hide();
            } else {
              map.connect_double_character.show();
              map.connect_player_number.show();
              map.connect_choice_zhu.show();
              map.connect_limit_zhu.show();
              map.connect_enhance_zhu.show();
              map.connect_enable_mingcha.show();
              map.connect_choice_zhong.show();
              map.connect_choice_fan.show();
              map.connect_choice_nei.show();
              map.connect_double_nei[config.connect_player_number != "2" && !config.connect_enable_commoner ? "show" : "hide"]();
              map.connect_enable_commoner[config.connect_player_number != "2" && !config.connect_double_nei ? "show" : "hide"]();
              map.connect_choice_commoner[config.connect_enable_commoner ? "show" : "hide"]();
              map.connect_enable_year_limit.show();
              map.connect_zhong_card.hide();
              if (config.connect_player_number == "8") {
                map.connect_special_identity.show();
              } else {
                map.connect_special_identity.hide();
              }
            }
          },
          connect_identity_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "normal",
            item: {
              normal: "\u6807\u51C6",
              zhong: "\u660E\u5FE0",
              stratagem: "\u8C0B\u653B",
              purple: "3v3v2"
            },
            restart: true,
            frequent: true,
            intro: "\u660E\u5FE0\u6A21\u5F0F\u548C3v3v2\u6A21\u5F0F\u8BE6\u89C1\u5E2E\u52A9"
          },
          connect_player_number: {
            name: "\u6E38\u620F\u4EBA\u6570",
            init: "8",
            get item() {
              return lib.mode.identity.config.player_number.item;
            },
            frequent: true,
            restart: true
          },
          connect_choice_zhu: {
            name: "\u4E3B\u516C\u5019\u9009\u6B66\u5C06\u6570",
            init: 3,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("connect_choice_zhu", num, "identity");
            }
          },
          connect_limit_zhu: {
            name: "\u5E38\u5907\u4E3B\u5019\u9009\u6B66\u5C06\u6570",
            init: "group",
            restart: true,
            item: {
              off: "\u4E0D\u9650\u5236",
              group: "\u6309\u52BF\u529B\u7B5B\u9009",
              number: "\u81EA\u9009\u6570\u503C"
            },
            async onclick(item) {
              if (item !== "number") {
                await game.promises.saveConfig("connect_limit_zhu", item, "identity");
                return;
              }
              while (true) {
                const result = await game.promises.prompt("\u8BF7\u8F93\u5165\u5E38\u5907\u4E3B\u5019\u9009\u6B66\u5C06\u6570");
                if (!result) {
                  break;
                }
                if (/^-?\d+(\.\d+)?$/.test(result)) {
                  const number = Number(result);
                  if (number > 0 && Number.isInteger(number)) {
                    this.querySelector("div").innerHTML = result;
                    await game.promises.saveConfig("connect_limit_zhu", result, "identity");
                    break;
                  }
                }
                alert("\u8BF7\u8F93\u5165\u5927\u4E8E0\u7684\u6574\u6570");
              }
            }
          },
          connect_choice_zhong: {
            name: "\u5FE0\u81E3\u5019\u9009\u6B66\u5C06\u6570",
            init: 4,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("connect_choice_zhong", num, "identity");
            }
          },
          connect_zhong_card: {
            name: "\u660E\u5FE0\u5361\u724C\u66FF\u6362",
            init: true,
            frequent: true,
            restart: true
          },
          connect_choice_fan: {
            name: "\u53CD\u8D3C\u5019\u9009\u6B66\u5C06\u6570",
            init: 3,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("connect_choice_fan", num, "identity");
            }
          },
          connect_choice_nei: {
            name: "\u5185\u5978\u5019\u9009\u6B66\u5C06\u6570",
            init: 6,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("connect_choice_nei", num, "identity");
            }
          },
          connect_double_nei: {
            name: "\u53CC\u5185\u5978",
            init: false,
            restart: true,
            // frequent:true,
            get intro() {
              return lib.mode.identity.config.double_nei.intro;
            }
          },
          connect_enable_commoner: {
            name: "\u542F\u7528\u5E73\u6C11",
            init: false,
            restart: true,
            frequent: false,
            get intro() {
              return lib.mode.identity.config.enable_commoner.intro;
            }
          },
          connect_choice_commoner: {
            name: "\u5E73\u6C11\u5019\u9009\u6B66\u5C06\u6570",
            init: 4,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("connect_choice_commoner", num, "identity");
            }
          },
          connect_double_character: {
            name: "\u53CC\u5C06\u6A21\u5F0F",
            init: false,
            frequent: true,
            restart: true
          },
          connect_change_card: {
            name: "\u542F\u7528\u624B\u6C14\u5361",
            init: false,
            frequent: true,
            restart: true
          },
          connect_special_identity: {
            name: "\u7279\u6B8A\u8EAB\u4EFD",
            init: false,
            restart: true,
            frequent: true,
            intro: "\u5F00\u542F\u540E\u6E38\u620F\u4E2D\u5C06\u589E\u52A0\u519B\u5E08\u3001\u5927\u5C06\u3001\u8D3C\u9996\u4E09\u4E2A\u8EAB\u4EFD"
          },
          connect_enable_year_limit: {
            name: "\u542F\u7528\u5E74\u673A\u5236",
            init: false,
            restart: true,
            frequent: false,
            get intro() {
              return lib.mode.identity.config.enable_year_limit.intro;
            }
          },
          connect_round_one_use_fury: {
            name: "\u5F00\u542F\u9996\u8F6E\u5F3A\u5316\u5361\u724C",
            init: false,
            frequent: false,
            restart: true,
            intro: "\u8C0B\u653B\u7BC7\u89C4\u5219\u4E3A\u7B2C\u4E8C\u8F6E\u5F00\u59CB\u624D\u53EF\u4F7F\u7528\u6012\u6C14\u5F3A\u5316\u5361\u724C\uFF0C\u5F00\u542F\u6B64\u9009\u9879\u4ECE\u6E38\u620F\u5F00\u59CB\u5373\u53EF\u5F3A\u5316\u5361\u724C\u3002"
          },
          connect_enhance_zhu: {
            name: "\u52A0\u5F3A\u4E3B\u516C",
            init: "off",
            item: {
              sixiang: "\u56DB\u8C61\u6807\u8BB0",
              specific: "\u4E13\u5C5E\u6280\u80FD",
              off: "\u5173\u95ED"
            },
            restart: true,
            intro: "\u4E3A\u4E3B\u516C\u589E\u52A0\u4E00\u4E2A\u989D\u5916\u6280\u80FD\u3002<br><li>\u56DB\u8C61\u6807\u8BB0\uFF1A\u4E3B\u516C\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u56DB\u8C61\u6807\u8BB0\uFF08\u9650\u53D1\u52A8\u4E00\u6B21\uFF09\uFF1B\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u573A\u4E0A\u6CA1\u6709\u53CD\u8D3C\uFF0C\u4E3B\u516C\u5931\u53BB\u6B64\u6807\u8BB0\u3002<br><li>\u4E13\u5C5E\u6280\u80FD\uFF1A\u81F3\u5C11\u4E09\u540D\u53CD\u8D3C\u7684\u8EAB\u4EFD\u573A\uFF0C\u4E3B\u516C\u83B7\u5F97\u4E00\u4E2A\u4E13\u5C5E\u6280\u80FD\uFF08\u65E0\u5219\u6539\u4E3A\u3016\u5929\u547D\u3017\uFF09\uFF1B\u4E00\u540D\u89D2\u8272\u9635\u4EA1\u540E\uFF0C\u82E5\u5B58\u6D3B\u53CD\u8D3C\u6570\u5C0F\u4E8E3\uFF0C\u4E3B\u516C\u5931\u53BB\u6B64\u6280\u80FD\u3002"
          },
          connect_enable_mingcha: {
            name: "\u542F\u7528\u660E\u5BDF",
            init: false,
            restart: true,
            frequent: false,
            get intro() {
              return lib.mode.identity.config.enable_mingcha.intro;
            }
          }
        },
        config: {
          update: function(config, map) {
            if (config.identity_mode == "stratagem") {
              map.round_one_use_fury.show();
              map.nei_auto_mark_camouflage.show();
            } else {
              map.round_one_use_fury.hide();
              map.nei_auto_mark_camouflage.hide();
            }
            if (config.identity_mode == "zhong") {
              map.player_number.hide();
              map.enhance_zhu.hide();
              map.enable_mingcha.hide();
              map.double_nei.hide();
              map.auto_identity.hide();
              map.choice_zhu.hide();
              map.limit_zhu.hide();
              map.choice_zhong.hide();
              map.choice_nei.hide();
              map.choice_fan.hide();
              map.enable_commoner.hide();
              map.choice_commoner.hide();
              map.enable_year_limit.show();
              map.ban_identity.hide();
              map.ban_identity2.hide();
              map.ban_identity3.hide();
              map.zhong_card.show();
              map.special_identity.hide();
              map.choose_group.show();
              map.change_choice.show();
              map.auto_mark_identity.show();
              map.double_character.show();
              map.free_choose.show();
              map.change_identity.show();
              if (config.double_character) {
                map.double_hp.show();
              } else {
                map.double_hp.hide();
              }
              map.continue_game.show();
            } else if (config.identity_mode == "stratagem") {
              map.continue_game.show();
              map.player_number.show();
              map.enhance_zhu.hide();
              map.enable_mingcha.hide();
              map.auto_identity.hide();
              if (config.player_number != "2") {
                map.double_nei.show();
              } else {
                map.double_nei.hide();
              }
              map.choice_zhu.show();
              map.limit_zhu.hide();
              map.choice_zhong.show();
              map.choice_nei.show();
              map.choice_fan.show();
              map.enable_commoner.hide();
              map.choice_commoner.hide();
              map.enable_year_limit.show();
              map.ban_identity.show();
              if (config.ban_identity == "off") {
                map.ban_identity2.hide();
              } else {
                map.ban_identity2.show();
              }
              if (config.ban_identity == "off" || config.ban_identity2 == "off") {
                map.ban_identity3.hide();
              } else {
                map.ban_identity3.show();
              }
              map.zhong_card.hide();
              map.choose_group.show();
              map.auto_mark_identity.hide();
              map.change_choice.show();
              map.free_choose.show();
              map.change_identity.show();
              map.special_identity.hide();
              map.double_character.show();
              if (config.double_character) {
                map.double_hp.show();
              } else {
                map.double_hp.hide();
              }
            } else if (config.identity_mode == "purple") {
              map.player_number.hide();
              map.enhance_zhu.hide();
              map.enable_mingcha.hide();
              map.double_nei.hide();
              map.auto_identity.hide();
              map.choice_zhu.hide();
              map.limit_zhu.hide();
              map.choice_zhong.hide();
              map.choice_nei.hide();
              map.choice_fan.hide();
              map.enable_commoner.hide();
              map.choice_commoner.hide();
              map.enable_year_limit.hide();
              map.ban_identity.hide();
              map.ban_identity2.hide();
              map.ban_identity3.hide();
              map.zhong_card.hide();
              map.special_identity.hide();
              map.double_character.hide();
              map.double_hp.hide();
              map.choose_group.hide();
              map.auto_mark_identity.hide();
              map.change_choice.hide();
              map.free_choose.hide();
              map.change_identity.hide();
              map.continue_game.hide();
            } else {
              map.continue_game.show();
              map.player_number.show();
              map.enhance_zhu.show();
              map.enable_mingcha.show();
              map.auto_identity.show();
              map.double_nei[config.player_number != "2" && !config.enable_commoner ? "show" : "hide"]();
              map.choice_zhu.show();
              map.limit_zhu.show();
              map.choice_zhong.show();
              map.choice_nei.show();
              map.choice_fan.show();
              map.enable_commoner[config.player_number != "2" && !config.double_nei ? "show" : "hide"]();
              map.choice_commoner[config.enable_commoner ? "show" : "hide"]();
              map.enable_year_limit.show();
              map.ban_identity.show();
              if (config.ban_identity == "off") {
                map.ban_identity2.hide();
              } else {
                map.ban_identity2.show();
              }
              if (config.ban_identity == "off" || config.ban_identity2 == "off") {
                map.ban_identity3.hide();
              } else {
                map.ban_identity3.show();
              }
              map.zhong_card.hide();
              map.choose_group.show();
              map.auto_mark_identity.show();
              map.change_choice.show();
              map.free_choose.show();
              map.change_identity.show();
              if (config.player_number == "8") {
                map.special_identity.show();
              } else {
                map.special_identity.hide();
              }
              map.double_character.show();
              if (config.double_character) {
                map.double_hp.show();
              } else {
                map.double_hp.hide();
              }
            }
          },
          identity_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "normal",
            item: {
              normal: "\u6807\u51C6",
              zhong: "\u660E\u5FE0",
              stratagem: "\u8C0B\u653B",
              purple: "3v3v2"
            },
            restart: true,
            frequent: true,
            intro: "\u660E\u5FE0\u6A21\u5F0F\u4E0E\u8C0B\u653B\u6A21\u5F0F\u8BE6\u89C1\u5E2E\u52A9"
          },
          player_number: {
            name: "\u6E38\u620F\u4EBA\u6570",
            init: "8",
            get item() {
              const minimumNumberOfPlayers = 2, maximumNumberOfPlayers = Math.max(_status.maximumNumberOfPlayers || 10, minimumNumberOfPlayers), item = {};
              for (let playerNumber = minimumNumberOfPlayers; playerNumber <= maximumNumberOfPlayers; playerNumber++) {
                item[playerNumber] = `${get.cnNumber(playerNumber)}\u4EBA`;
              }
              return item;
            },
            frequent: true,
            restart: true
          },
          double_nei: {
            name: "\u53CC\u5185\u5978",
            init: false,
            restart: true,
            frequent: true,
            intro: "\u82E5\u6E38\u620F\u4EBA\u6570\u4E0D\u5927\u4E8E9\uFF0C\u5219\u5F00\u542F\u540E\u6E38\u620F\u4E2D\u5C06\u6709\u4E24\u4E2A\u5185\u5978\uFF08\u5185\u5978\u80DC\u5229\u6761\u4EF6\u4ECD\u4E3A\u4E3B\u51851v1\u65F6\u51FB\u6740\u4E3B\u516C\uFF09"
          },
          choose_group: {
            name: "\u795E\u6B66\u5C06\u9009\u62E9\u52BF\u529B",
            init: true,
            restart: true,
            frequent: true,
            intro: "\u82E5\u5F00\u542F\u6B64\u9009\u9879\uFF0C\u9009\u62E9\u795E\u6B66\u5C06\u7684\u73A9\u5BB6\u9700\u5728\u4EAE\u51FA\u81EA\u5DF1\u7684\u6B66\u5C06\u724C\u4E4B\u524D\u4E3A\u81EA\u5DF1\u9009\u62E9\u4E00\u4E2A\u52BF\u529B\u3002"
          },
          nei_fullscreenpop: {
            name: "\u4E3B\u5185\u5355\u6311\u7279\u6548",
            intro: "\u5728\u8FDB\u5165\u4E3B\u5185\u5355\u6311\u65F6\uFF0C\u5F39\u51FA\u5168\u5C4F\u6587\u5B57\u7279\u6548",
            init: true,
            unfrequent: true
          },
          double_character: {
            name: "\u53CC\u5C06\u6A21\u5F0F",
            init: false,
            frequent: true,
            restart: true
          },
          special_identity: {
            name: "\u7279\u6B8A\u8EAB\u4EFD",
            init: false,
            restart: true,
            frequent: true,
            intro: "\u5F00\u542F\u540E\u6E38\u620F\u4E2D\u5C06\u589E\u52A0\u519B\u5E08\u3001\u5927\u5C06\u3001\u8D3C\u9996\u4E09\u4E2A\u8EAB\u4EFD"
          },
          zhong_card: {
            name: "\u660E\u5FE0\u5361\u724C\u66FF\u6362",
            init: true,
            frequent: true,
            restart: true
          },
          double_hp: {
            name: "\u53CC\u5C06\u4F53\u529B\u4E0A\u9650",
            init: "pingjun",
            item: {
              hejiansan: "\u548C\u51CF\u4E09",
              pingjun: "\u5E73\u5747\u503C",
              zuidazhi: "\u6700\u5927\u503C",
              zuixiaozhi: "\u6700\u5C0F\u503C",
              zonghe: "\u76F8\u52A0"
            },
            restart: true
          },
          auto_identity: {
            name: "\u81EA\u52A8\u663E\u793A\u8EAB\u4EFD",
            item: {
              off: "\u5173\u95ED",
              one: "\u4E00\u8F6E",
              two: "\u4E24\u8F6E",
              three: "\u4E09\u8F6E",
              always: "\u59CB\u7EC8"
            },
            init: "off",
            onclick(bool) {
              game.saveConfig("auto_identity", bool, this._link.config.mode);
              if (get.config("identity_mode") == "zhong") {
                return;
              }
              var num;
              switch (bool) {
                case "\u4E00\u8F6E":
                  num = 1;
                  break;
                case "\u4E24\u8F6E":
                  num = 2;
                  break;
                case "\u4E09\u8F6E":
                  num = 3;
                  break;
                default:
                  num = 0;
                  break;
              }
              if (num & !_status.identityShown && game.phaseNumber > game.players.length * num && game.showIdentity) {
                _status.identityShown = true;
                game.showIdentity(false);
              }
            },
            intro: "\u6E38\u620F\u8FDB\u884C\u82E5\u5E72\u8F6E\u5C06\u81EA\u52A8\u663E\u793A\u6240\u6709\u89D2\u8272\u7684\u8EAB\u4EFD"
          },
          auto_mark_identity: {
            name: "\u81EA\u52A8\u6807\u8BB0\u8EAB\u4EFD",
            init: false,
            intro: "\u6839\u636E\u89D2\u8272\u7684\u51FA\u724C\u884C\u4E3A\u81EA\u52A8\u6807\u8BB0\u53EF\u80FD\u7684\u8EAB\u4EFD"
          },
          enhance_zhu: {
            name: "\u52A0\u5F3A\u4E3B\u516C",
            init: "off",
            item: {
              off: "\u5173\u95ED",
              sixiang: "\u56DB\u8C61\u6807\u8BB0",
              specific: "\u4E13\u5C5E\u6280\u80FD"
            },
            restart: true,
            intro: "\u4E3A\u4E3B\u516C\u589E\u52A0\u4E00\u4E2A\u989D\u5916\u6280\u80FD\u3002<br><li>\u56DB\u8C61\u6807\u8BB0\uFF1A\u4E3B\u516C\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u56DB\u8C61\u6807\u8BB0\uFF08\u9650\u53D1\u52A8\u4E00\u6B21\uFF09\uFF1B\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u573A\u4E0A\u6CA1\u6709\u53CD\u8D3C\uFF0C\u4E3B\u516C\u5931\u53BB\u6B64\u6807\u8BB0\u3002<br><li>\u4E13\u5C5E\u6280\u80FD\uFF1A\u81F3\u5C11\u4E09\u540D\u53CD\u8D3C\u7684\u8EAB\u4EFD\u573A\uFF0C\u4E3B\u516C\u83B7\u5F97\u4E00\u4E2A\u4E13\u5C5E\u6280\u80FD\uFF08\u65E0\u5219\u6539\u4E3A\u3016\u5929\u547D\u3017\uFF09\uFF1B\u4E00\u540D\u89D2\u8272\u9635\u4EA1\u540E\uFF0C\u82E5\u5B58\u6D3B\u53CD\u8D3C\u6570\u5C0F\u4E8E3\uFF0C\u4E3B\u516C\u5931\u53BB\u6B64\u6280\u80FD\u3002"
          },
          free_choose: {
            name: "\u81EA\u7531\u9009\u5C06",
            init: true,
            onclick(bool) {
              game.saveConfig("free_choose", bool, this._link.config.mode);
              if (get.mode() != this._link.config.mode || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat2 && get.config("free_choose")) {
                ui.create.cheat2();
              } else if (ui.cheat2 && !get.config("free_choose")) {
                ui.cheat2.close();
                delete ui.cheat2;
              }
            }
          },
          change_identity: {
            name: "\u81EA\u7531\u9009\u62E9\u8EAB\u4EFD\u548C\u5EA7\u4F4D",
            init: true,
            onclick(bool) {
              game.saveConfig("change_identity", bool, this._link.config.mode);
              if (get.mode() != "identity" || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              var dialog;
              if (ui.cheat2 && ui.cheat2.backup) {
                dialog = ui.cheat2.backup;
              } else {
                dialog = _status.event.dialog;
              }
              if (!_status.brawl || !_status.brawl.noAddSetting) {
                if (!dialog.querySelector("table") && get.config("change_identity")) {
                  _status.event.getParent().addSetting(dialog);
                } else {
                  _status.event.getParent().removeSetting(dialog);
                }
              }
              ui.update();
            }
          },
          change_choice: {
            name: "\u5F00\u542F\u6362\u5C06\u5361",
            init: true,
            onclick(bool) {
              game.saveConfig("change_choice", bool, this._link.config.mode);
              if (get.mode() != "identity" || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat && get.config("change_choice")) {
                ui.create.cheat();
              } else if (ui.cheat && !get.config("change_choice")) {
                ui.cheat.close();
                delete ui.cheat;
              }
            }
          },
          change_card: {
            name: "\u5F00\u542F\u624B\u6C14\u5361",
            init: "disabled",
            item: {
              disabled: "\u7981\u7528",
              once: "\u4E00\u6B21",
              twice: "\u4E24\u6B21",
              unlimited: "\u65E0\u9650"
            }
          },
          round_one_use_fury: {
            name: "\u5F00\u542F\u9996\u8F6E\u5F3A\u5316\u5361\u724C",
            init: false,
            frequent: false,
            restart: true,
            intro: "\u8C0B\u653B\u7BC7\u89C4\u5219\u4E3A\u7B2C\u4E8C\u8F6E\u5F00\u59CB\u624D\u53EF\u4F7F\u7528\u6012\u6C14\u5F3A\u5316\u5361\u724C\uFF0C\u5F00\u542F\u6B64\u9009\u9879\u4ECE\u6E38\u620F\u5F00\u59CB\u5373\u53EF\u5F3A\u5316\u5361\u724C\u3002"
          },
          nei_auto_mark_camouflage: {
            name: "\u5185\u5978\u81EA\u52A8\u6807\u8BB0\u4F2A\u88C5\u53CD\u8D3C",
            intro: "\u73A9\u5BB6\u5185\u5978\u5728\u6E38\u620F\u5F00\u59CB\u6D1E\u5BDF\u7ED3\u675F\u540E\uFF0C\u81EA\u52A8\u5C06\u88AB\u6D1E\u5BDF\u89D2\u8272\u6807\u8BB0\u4E3A\u53CD\u8D3C\u3002",
            init: false,
            unfrequent: true
          },
          continue_game: {
            name: "\u663E\u793A\u518D\u6218",
            init: false,
            onclick(bool) {
              game.saveConfig("continue_game", bool, this._link.config.mode);
              if (get.config("continue_game") && get.mode() == "identity") {
                if (!ui.continue_game && _status.over && !_status.brawl && !game.no_continue_game) {
                  ui.continue_game = ui.create.control("\u518D\u6218", game.reloadCurrent);
                }
              } else if (ui.continue_game) {
                ui.continue_game.close();
                delete ui.continue_game;
              }
            },
            intro: "\u6E38\u620F\u7ED3\u675F\u540E\u53EF\u9009\u62E9\u7528\u76F8\u540C\u7684\u6B66\u5C06\u518D\u8FDB\u884C\u4E00\u5C40\u6E38\u620F"
          },
          dierestart: {
            name: "\u6B7B\u4EA1\u540E\u663E\u793A\u91CD\u6765",
            init: true,
            onclick(bool) {
              game.saveConfig("dierestart", bool, this._link.config.mode);
              if (get.config("dierestart") && get.mode() == "identity") {
                if (!ui.restart && game.me.isDead() && !_status.connectMode) {
                  ui.restart = ui.create.control("restart", game.reload);
                }
              } else if (ui.restart) {
                ui.restart.close();
                delete ui.restart;
              }
            }
          },
          revive: {
            name: "\u6B7B\u4EA1\u540E\u663E\u793A\u590D\u6D3B",
            init: false,
            onclick(bool) {
              game.saveConfig("revive", bool, this._link.config.mode);
              if (get.config("revive") && get.mode() == "identity") {
                if (!ui.revive && game.me.isDead()) {
                  ui.revive = ui.create.control("revive", ui.click.dierevive);
                }
              } else if (ui.revive) {
                ui.revive.close();
                delete ui.revive;
              }
            }
          },
          ban_identity: {
            name: "\u5C4F\u853D\u8EAB\u4EFD",
            init: "off",
            item: {
              off: "\u5173\u95ED",
              zhu: "\u4E3B\u516C",
              zhong: "\u5FE0\u81E3",
              nei: "\u5185\u5978",
              fan: "\u53CD\u8D3C"
            }
          },
          ban_identity2: {
            name: "\u5C4F\u853D\u8EAB\u4EFD2",
            init: "off",
            item: {
              off: "\u5173\u95ED",
              zhu: "\u4E3B\u516C",
              zhong: "\u5FE0\u81E3",
              nei: "\u5185\u5978",
              fan: "\u53CD\u8D3C"
            }
          },
          ban_identity3: {
            name: "\u5C4F\u853D\u8EAB\u4EFD3",
            init: "off",
            item: {
              off: "\u5173\u95ED",
              zhu: "\u4E3B\u516C",
              zhong: "\u5FE0\u81E3",
              nei: "\u5185\u5978",
              fan: "\u53CD\u8D3C"
            }
          },
          ai_strategy: {
            name: "\u5185\u5978\u7B56\u7565",
            init: "ai_strategy_1",
            item: {
              ai_strategy_1: "\u5747\u8861",
              ai_strategy_2: "\u504F\u53CD",
              ai_strategy_3: "\u504F\u5FE0",
              ai_strategy_4: "\u9171\u6CB9",
              ai_strategy_5: "\u5929\u4F7F",
              ai_strategy_6: "\u4EC7\u4E3B"
            },
            intro: "\u8BBE\u7F6E\u5185\u5978\u5BF9\u4E3B\u5FE0\u53CD\u7684\u6001\u5EA6"
          },
          difficulty: {
            name: "AI\u5BF9\u4EBA\u7C7B\u6001\u5EA6",
            init: "normal",
            item: {
              easy: "\u53CB\u597D",
              normal: "\u4E00\u822C",
              hard: "\u4EC7\u89C6"
            }
          },
          choice_zhu: {
            name: "\u4E3B\u516C\u5019\u9009\u6B66\u5C06\u6570",
            init: 3,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("choice_zhu", num, "identity");
            }
          },
          limit_zhu: {
            name: "\u5E38\u5907\u4E3B\u5019\u9009\u6B66\u5C06\u6570",
            init: "group",
            restart: true,
            item: {
              off: "\u4E0D\u9650\u5236",
              group: "\u6309\u52BF\u529B\u7B5B\u9009",
              number: "\u81EA\u9009\u6570\u503C"
            },
            async onclick(item) {
              if (item !== "number") {
                await game.promises.saveConfig("limit_zhu", item, "identity");
                return;
              }
              while (true) {
                const result = await game.promises.prompt("\u8BF7\u8F93\u5165\u5E38\u5907\u4E3B\u5019\u9009\u6B66\u5C06\u6570");
                if (!result) {
                  break;
                }
                if (/^-?\d+(\.\d+)?$/.test(result)) {
                  const number = Number(result);
                  if (number > 0 && Number.isInteger(number)) {
                    this.querySelector("div").innerHTML = result;
                    await game.promises.saveConfig("limit_zhu", result, "identity");
                    break;
                  }
                }
                alert("\u8BF7\u8F93\u5165\u5927\u4E8E0\u7684\u6574\u6570");
              }
            }
          },
          choice_zhong: {
            name: "\u5FE0\u81E3\u5019\u9009\u6B66\u5C06\u6570",
            init: 4,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("choice_zhong", num, "identity");
            }
          },
          choice_nei: {
            name: "\u5185\u5978\u5019\u9009\u6B66\u5C06\u6570",
            init: 6,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("choice_nei", num, "identity");
            }
          },
          choice_fan: {
            name: "\u53CD\u8D3C\u5019\u9009\u6B66\u5C06\u6570",
            init: 3,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("choice_fan", num, "identity");
            }
          },
          enable_commoner: {
            name: "\u542F\u7528\u5E73\u6C11",
            init: false,
            restart: true,
            frequent: false,
            intro: "\u5F00\u542F\u540E\u6E38\u620F\u4E2D\u5C06\u6709\u4E00\u4E2A\u5E73\u6C11\uFF08\u8EAB\u4EFD\uFF09\u52A0\u5165\u6E38\u620F\u3002<br>\u5177\u4F53\u89C4\u5219\u8BF7\u67E5\u770B\u5E2E\u52A9\u3002"
          },
          choice_commoner: {
            name: "\u5E73\u6C11\u5019\u9009\u6B66\u5C06\u6570",
            init: 4,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("choice_commoner", num, "identity");
            }
          },
          enable_year_limit: {
            name: "\u542F\u7528\u5E74\u673A\u5236",
            init: false,
            restart: true,
            frequent: false,
            intro: "\u5F00\u542F\u540E\u5C06\u4F1A\u52A0\u5165\u5E74\u673A\u5236\u3002<br>\u5E74\u673A\u5236\u7684\u5177\u4F53\u89C4\u5219\u8BF7\u67E5\u770B\u5E2E\u52A9\u3002"
          },
          enable_mingcha: {
            name: "\u542F\u7528\u660E\u5BDF",
            init: false,
            restart: true,
            frequent: false,
            intro: "\u5F00\u542F\u540E\u4E3B\u516C\u5C06\u83B7\u5F97\u6280\u80FD\u3016\u660E\u5BDF\u3017\u3002"
          }
        }
      },
      guozhan: {
        name: "\u56FD\u6218",
        connect: {
          connect_guozhan_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "normal",
            item: {
              normal: "\u52BF\u5907",
              yingbian: "\u5E94\u53D8",
              old: "\u6000\u65E7"
            },
            frequent: true,
            restart: true,
            intro: "<li>\u52BF\u5907\uFF1A\u9ED8\u8BA4\u6A21\u5F0F\uFF0C\u4F7F\u7528\u7EBF\u4E0B\u300A\u541B\u4E34\u5929\u4E0B\xB7\u52BF\u5907\u7BC7\u300B\u7684\u724C\u5806\u8FDB\u884C\u6E38\u620F\u3002<br><li>\u5E94\u53D8\uFF1A\u4F7F\u7528OL\u7684\u5E94\u53D8\u56FD\u6218\u724C\u5806\u8FDB\u884C\u6E38\u620F\u3002<br><li>\u6000\u65E7\uFF1A\u4F7F\u7528\u4F20\u7EDF\u56FD\u6218\u7684\u724C\u5806\u8FDB\u884C\u6E38\u620F\u3002"
          },
          connect_player_number: {
            name: "\u6E38\u620F\u4EBA\u6570",
            init: "8",
            get item() {
              return lib.mode.guozhan.config.player_number.item;
            },
            frequent: true,
            restart: true
          },
          connect_aozhan: {
            name: "\u93D6\u6218\u6A21\u5F0F",
            init: true,
            intro: "\u82E5\u5F00\u542F\u6B64\u9009\u9879\uFF0C\u5219\u5C06\u5728\u6E38\u620F\u4E2D\u5F15\u5165\u201C\u93D6\u6218\u6A21\u5F0F\u201D\u7684\u89C4\u5219\uFF1A<br>\u5F53\u6E38\u620F\u4E2D\u4EC5\u5269\u56DB\u540D\u6216\u66F4\u5C11\u89D2\u8272\u65F6\uFF08\u4E03\u4EBA\u4EE5\u4E0B\u6E38\u620F\u65F6\u6539\u4E3A\u4E09\u540D\u6216\u66F4\u5C11\uFF09\uFF0C\u82E5\u6B64\u65F6\u5168\u573A\u6CA1\u6709\u8D85\u8FC7\u4E00\u540D\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\uFF0C\u5219\u4ECE\u4E00\u4E2A\u65B0\u7684\u56DE\u5408\u5F00\u59CB\uFF0C\u6E38\u620F\u8FDB\u5165\u93D6\u6218\u6A21\u5F0F\u76F4\u81F3\u6E38\u620F\u7ED3\u675F\u3002<br>\u25C7\u5728\u93D6\u6218\u6A21\u5F0F\u4E0B\uFF0C\u3010\u6843\u3011\u53EA\u80FD\u5F53\u505A\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u4E0D\u80FD\u7528\u6765\u56DE\u590D\u4F53\u529B\u3002<br>\u6CE8\uFF1A\u8FDB\u5165\u93D6\u6218\u6A21\u5F0F\u540E\uFF0C\u5373\u4F7F\u4E4B\u540E\u6709\u4E24\u540D\u6216\u8005\u66F4\u591A\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u51FA\u73B0\uFF0C\u4ECD\u7136\u4E0D\u4F1A\u53D6\u6D88\u93D6\u6218\u6A21\u5F0F\u3002",
            frequent: true,
            restart: true
          },
          get connect_separatism() {
            return lib.mode.guozhan.config.separatism;
          },
          get connect_shenInGuozhan() {
            return lib.mode.guozhan.config.shenInGuozhan;
          },
          connect_initshow_draw: {
            name: "\u9996\u4EAE\u5956\u52B1",
            item: {
              off: "\u5173\u95ED",
              draw: "\u6478\u724C",
              mark: "\u6807\u8BB0"
            },
            init: "mark",
            frequent: true,
            intro: "\u7B2C\u4E00\u4E2A\u660E\u7F6E\u6B66\u5C06\u724C\u7684\u89D2\u8272\u53EF\u83B7\u5F97\u9996\u4EAE\u5956\u52B1"
          },
          connect_viewnext: {
            name: "\u89C2\u770B\u4E0B\u5BB6\u526F\u5C06",
            init: false,
            intro: "\u82E5\u5F00\u542F\u6B64\u9009\u9879\uFF0C\u6240\u6709\u7684\u73A9\u5BB6\u5C06\u5728\u6311\u9009\u6B66\u5C06\u540E\uFF0C\u5206\u53D1\u8D77\u59CB\u624B\u724C\u4E4B\u524D\uFF0C\u5206\u522B\u89C2\u770B\u81EA\u5DF1\u4E0B\u5BB6\u7684\u526F\u5C06\u3002"
          },
          connect_zhulian: {
            name: "\u73E0\u8054\u74A7\u5408",
            init: true,
            // frequent:true,
            intro: "\u4E3B\u5C06\u548C\u526F\u5C06\u90FD\u660E\u7F6E\u540E\uFF0C\u82E5\u4E3A\u7279\u5B9A\u7EC4\u5408\uFF0C\u53EF\u83B7\u5F97\u3010\u73E0\u8054\u74A7\u5408\u3011\u6807\u8BB0"
          },
          connect_junzhu: {
            name: "\u66FF\u6362\u541B\u4E3B",
            init: true,
            // frequent:true,
            restart: true,
            intro: "\u82E5\u5F00\u542F\u6B64\u9009\u9879\uFF0C\u73A9\u5BB6\u7684\u7B2C\u4E00\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u4E3B\u6B66\u5C06\u724C\u6709\u5BF9\u5E94\u7684\u541B\u4E3B\u6B66\u5C06\u724C\u4E14\u573A\u4E0A\u6CA1\u6709\u540C\u52BF\u529B\u7684\u541B\u4E3B\uFF0C\u5219\u5176\u53EF\u4EE5\u5C06\u6B64\u6B66\u5C06\u724C\u66FF\u6362\u4E3A\u5BF9\u5E94\u7684\u541B\u4E3B\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u91CD\u65B0\u8C03\u6574\u4F53\u529B\u4E0A\u9650\u3002\u82E5\u73A9\u5BB6\u7684\u4F53\u529B\u4E0A\u9650\u56E0\u6B64\u589E\u5927\uFF0C\u5219\u73A9\u5BB6\u56DE\u590D\u7B49\u91CF\u7684\u4F53\u529B\u3002"
          },
          connect_jinEx: {
            name: "\u6587\u5FB7\u6B66\u5907",
            init: true,
            restart: true,
            intro: "\u82E5\u5F00\u542F\u6B64\u9009\u9879\uFF0C\u664B\u52BF\u529B\u6B66\u5C06\u5C06\u4F7F\u7528OL\u3010\u6587\u5FB7\u6B66\u5907\u3011\u7248\u672C\uFF1B\u5426\u5219\u4F7F\u7528\u7EBF\u4E0B\u3010\u7D2B\u6C14\u4E1C\u6765\u3011\u3010\u53D7\u547D\u4E8E\u5929\u3011\u7248\u672C\u3002"
          },
          connect_change_card: {
            name: "\u542F\u7528\u624B\u6C14\u5361",
            init: false,
            frequent: true,
            restart: true
          }
        },
        config: {
          update: function(config, map) {
            if (config.onlyguozhan) {
              map.junzhu.show();
            } else {
              map.junzhu.hide();
            }
            ui.aozhan_bgm = map.aozhan_bgm;
            map.aozhan_bgm._link.config.updatex.call(map.aozhan_bgm, []);
          },
          guozhan_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "normal",
            item: {
              normal: "\u52BF\u5907",
              yingbian: "\u5E94\u53D8",
              old: "\u6000\u65E7",
              free: "\u81EA\u7531"
            },
            frequent: true,
            restart: true,
            intro: "<li>\u52BF\u5907\uFF1A\u9ED8\u8BA4\u6A21\u5F0F\uFF0C\u4F7F\u7528\u7EBF\u4E0B\u300A\u541B\u4E34\u5929\u4E0B\xB7\u52BF\u5907\u7BC7\u300B\u7684\u724C\u5806\u8FDB\u884C\u6E38\u620F\u3002<br><li>\u5E94\u53D8\uFF1A\u4F7F\u7528OL\u7684\u5E94\u53D8\u56FD\u6218\u724C\u5806\u8FDB\u884C\u6E38\u620F\u3002<br><li>\u6000\u65E7\uFF1A\u4F7F\u7528\u4F20\u7EDF\u56FD\u6218\u7684\u724C\u5806\u8FDB\u884C\u6E38\u620F\u3002<br><li>\u81EA\u7531\uFF1A\u4F7F\u7528\u73A9\u5BB6\u7684\u81EA\u5B9A\u4E49\u724C\u5806\u8FDB\u884C\u6E38\u620F\u3002"
          },
          player_number: {
            name: "\u6E38\u620F\u4EBA\u6570",
            init: "8",
            get item() {
              const minimumNumberOfPlayers = 2, maximumNumberOfPlayers = Math.max(_status.maximumNumberOfPlayers || 12, minimumNumberOfPlayers), item = {};
              for (let playerNumber = minimumNumberOfPlayers; playerNumber <= maximumNumberOfPlayers; playerNumber++) {
                item[playerNumber] = `${get.cnNumber(playerNumber)}\u4EBA`;
              }
              return item;
            },
            frequent: true,
            restart: true
          },
          aozhan: {
            name: "\u93D6\u6218\u6A21\u5F0F",
            init: true,
            frequent: true,
            restart: true,
            intro: "\u82E5\u5F00\u542F\u6B64\u9009\u9879\uFF0C\u5219\u5C06\u5728\u6E38\u620F\u4E2D\u5F15\u5165\u201C\u93D6\u6218\u6A21\u5F0F\u201D\u7684\u89C4\u5219\uFF1A<br>\u5F53\u6E38\u620F\u4E2D\u4EC5\u5269\u56DB\u540D\u6216\u66F4\u5C11\u89D2\u8272\u65F6\uFF08\u4E03\u4EBA\u4EE5\u4E0B\u6E38\u620F\u65F6\u6539\u4E3A\u4E09\u540D\u6216\u66F4\u5C11\uFF09\uFF0C\u82E5\u6B64\u65F6\u5168\u573A\u6CA1\u6709\u8D85\u8FC7\u4E00\u540D\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\uFF0C\u5219\u4ECE\u4E00\u4E2A\u65B0\u7684\u56DE\u5408\u5F00\u59CB\uFF0C\u6E38\u620F\u8FDB\u5165\u93D6\u6218\u6A21\u5F0F\u76F4\u81F3\u6E38\u620F\u7ED3\u675F\u3002<br>\u25C7\u5728\u93D6\u6218\u6A21\u5F0F\u4E0B\uFF0C\u3010\u6843\u3011\u53EA\u80FD\u5F53\u505A\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u4E0D\u80FD\u7528\u6765\u56DE\u590D\u4F53\u529B\u3002<br>\u6CE8\uFF1A\u8FDB\u5165\u93D6\u6218\u6A21\u5F0F\u540E\uFF0C\u5373\u4F7F\u4E4B\u540E\u6709\u4E24\u540D\u6216\u8005\u66F4\u591A\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u51FA\u73B0\uFF0C\u4ECD\u7136\u4E0D\u4F1A\u53D6\u6D88\u93D6\u6218\u6A21\u5F0F\u3002"
          },
          separatism: {
            name: "\u7FA4\u96C4\u5272\u636E",
            init: false,
            frequent: true,
            restart: true,
            intro: "\u5F00\u653E\u4E0D\u540C\u52BF\u529B\u7EC4\u5408\uFF0C\u4EE5\u4F18\u5148\u4EAE\u51FA\u7684\u6B66\u5C06\u724C\u4F5C\u4E3A\u81EA\u5DF1\u7684\u52BF\u529B\uFF0C\u53CC\u52BF\u529B\u6B66\u5C06\u5219\u4F7F\u7528\u5217\u8868\u7684\u7B2C\u4E00\u4E2A\u52BF\u529B"
          },
          banGroup: {
            name: "\u52BF\u529B\u7981\u7528",
            init: false,
            frequent: true,
            restart: true,
            intro: "\u9009\u5C06\u524D\u5C06\u968F\u673A\u7981\u7528\u4E00\u4E2A\u52BF\u529B"
          },
          shenInGuozhan: {
            name: "\u795E\u6B66\u5C06\u9009\u62E9\u52BF\u529B",
            init: false,
            frequent: true,
            restart: true,
            intro: `\u7EBF\u4E0B\u62D3\u5C55\u5305\u3010\u56FD\u6218\u65E0\u53CC\u3011\u7684\u673A\u5236\uFF0C\u542F\u7528\u540E\u795E\u5C06\u52BF\u529B\u89C4\u5219\u6539\u4E3A\uFF1A<span style="font-family:xinwei">
						<br>\u2460\u795E\u52BF\u529B\u6B66\u5C06\u724C\u5355\u72EC\u660E\u7F6E\u65F6\uFF0C\u82E5\u5F53\u524D\u52BF\u529B\u4E3A\u795E\u6216\u7531\u795E\u52BF\u529B\u63D0\u4F9B\uFF0C\u53EF\u81EA\u9009\u52BF\u529B
						<br>\u2461\u4E24\u5F20\u795E\u52BF\u529B\u6B66\u5C06\u724C\u540C\u65F6\u660E\u7F6E\u65F6\uFF0C\u53EF\u81EA\u9009\u52BF\u529B
						<br>\u2462\u795E\u52BF\u529B\u6B66\u5C06\u724C\u548C\u786E\u5B9A\u52BF\u529B\u7684\u6B66\u5C06\u724CA\u540C\u65F6\u660E\u7F6E\u65F6\uFF0C\u52BF\u529B\u4E3AA\u6B66\u5C06\u724C\u7684\u52BF\u529B`
          },
          initshow_draw: {
            name: "\u9996\u4EAE\u5956\u52B1",
            item: {
              off: "\u5173\u95ED",
              draw: "\u6478\u724C",
              mark: "\u6807\u8BB0"
            },
            init: "mark",
            frequent: true,
            intro: "\u7B2C\u4E00\u4E2A\u660E\u7F6E\u8EAB\u4EFD\u724C\u7684\u89D2\u8272\u53EF\u83B7\u5F97\u6478\u724C\u5956\u52B1"
          },
          viewnext: {
            name: "\u89C2\u770B\u4E0B\u5BB6\u526F\u5C06",
            init: false,
            intro: "\u82E5\u5F00\u542F\u6B64\u9009\u9879\uFF0C\u6240\u6709\u7684\u73A9\u5BB6\u5C06\u5728\u6311\u9009\u6B66\u5C06\u540E\uFF0C\u5206\u53D1\u8D77\u59CB\u624B\u724C\u4E4B\u524D\uFF0C\u5206\u522B\u89C2\u770B\u81EA\u5DF1\u4E0B\u5BB6\u7684\u526F\u5C06\u3002"
          },
          aozhan_bgm: {
            updatex: function() {
              this.lastChild.innerHTML = this._link.config.item[lib.config.mode_config.guozhan.aozhan_bgm];
              if (!Array.isArray(_status.aozhanBGMToRemove)) {
                return;
              }
              const menu = this._link.menu;
              for (let i = 0; i < menu.childElementCount; i++) {
                const link = menu.childNodes[i]._link;
                if (["disabled", "random"].includes(link) || !_status.aozhanBGMToRemove.includes(link)) {
                  continue;
                }
                _status.aozhanBGMToRemove.remove(link);
                menu.childNodes[i].delete();
              }
            },
            name: "\u93D6\u6218\u80CC\u666F\u97F3\u4E50",
            item: {
              disabled: "\u4E0D\u542F\u7528",
              shousha: "\u9010\u9E7F\u5929\u4E0B",
              online: "Online",
              rewrite: "Rewrite",
              chaoming: "\u6F6E\u9E23",
              random: "\u968F\u673A\u64AD\u653E"
            },
            init: "rewrite",
            onclick(item) {
              game.saveConfig("aozhan_bgm", item, this._link.config.mode);
              if (_status._aozhan == true) {
                game.playBackgroundMusic();
              }
            }
          },
          zhulian: {
            name: "\u73E0\u8054\u74A7\u5408",
            init: true,
            // frequent:true,
            intro: "\u4E3B\u5C06\u548C\u526F\u5C06\u90FD\u660E\u7F6E\u540E\uFF0C\u82E5\u4E3A\u7279\u5B9A\u7EC4\u5408\uFF0C\u53EF\u83B7\u5F97\u3010\u73E0\u8054\u74A7\u5408\u3011\u6807\u8BB0"
          },
          changeViceType: {
            name: "\u526F\u5C06\u53D8\u66F4\u65B9\u5F0F",
            init: "default",
            item: {
              default: "\u53D1\u73B0\u5F0F",
              online: "\u968F\u673A\u5F0F"
            },
            frequent: true,
            restart: true
          },
          onlyguozhan: {
            name: "\u4F7F\u7528\u56FD\u6218\u6B66\u5C06",
            init: true,
            frequent: true,
            restart: true,
            intro: "\u5F00\u542F\u6B66\u5C06\u6280\u80FD\u5C06\u66FF\u6362\u4E3A\u56FD\u6218\u7248\u672C\u5E76\u7981\u7528\u975E\u56FD\u6218\u6B66\u5C06"
          },
          guozhanSkin: {
            name: "\u4F7F\u7528\u56FD\u6218\u76AE\u80A4",
            init: true,
            frequent: true,
            restart: true,
            intro: "\u5F00\u542F\u6B64\u9009\u9879\u540E\uFF0C\u5C06\u4F1A\u628A\u6709\u56FD\u6218\u4E13\u5C5E\u76AE\u80A4\u7684\u6B66\u5C06\u66FF\u6362\u4E3A\u56FD\u6218\u76AE\u80A4"
          },
          junzhu: {
            name: "\u66FF\u6362\u541B\u4E3B",
            init: true,
            // frequent:true,
            restart: true,
            intro: "\u82E5\u5F00\u542F\u6B64\u9009\u9879\uFF0C\u73A9\u5BB6\u7684\u7B2C\u4E00\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u4E3B\u6B66\u5C06\u724C\u6709\u5BF9\u5E94\u7684\u541B\u4E3B\u6B66\u5C06\u724C\uFF0C\u5219\u5176\u53EF\u4EE5\u5C06\u6B64\u6B66\u5C06\u724C\u66FF\u6362\u4E3A\u5BF9\u5E94\u7684\u541B\u4E3B\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u91CD\u65B0\u8C03\u6574\u4F53\u529B\u4E0A\u9650\u3002\u82E5\u73A9\u5BB6\u7684\u4F53\u529B\u4E0A\u9650\u56E0\u6B64\u589E\u5927\uFF0C\u5219\u73A9\u5BB6\u56DE\u590D\u7B49\u91CF\u7684\u4F53\u529B\u3002"
          },
          jinEx: {
            name: "\u6587\u5FB7\u6B66\u5907",
            init: true,
            restart: true,
            intro: "\u82E5\u5F00\u542F\u6B64\u9009\u9879\uFF0C\u664B\u52BF\u529B\u6B66\u5C06\u5C06\u4F7F\u7528OL\u3010\u6587\u5FB7\u6B66\u5907\u3011\u7248\u672C\uFF1B\u5426\u5219\u4F7F\u7528\u7EBF\u4E0B\u3010\u7D2B\u6C14\u4E1C\u6765\u3011\u3010\u53D7\u547D\u4E8E\u5929\u3011\u7248\u672C\u3002"
          },
          double_hp: {
            name: "\u53CC\u5C06\u4F53\u529B\u4E0A\u9650",
            init: "pingjun",
            item: {
              hejiansan: "\u548C\u51CF\u4E09",
              pingjun: "\u5E73\u5747\u503C",
              zuidazhi: "\u6700\u5927\u503C",
              zuixiaozhi: "\u6700\u5C0F\u503C",
              zonghe: "\u76F8\u52A0"
            },
            restart: true
          },
          free_choose: {
            name: "\u81EA\u7531\u9009\u5C06",
            init: true,
            onclick(bool) {
              game.saveConfig("free_choose", bool, this._link.config.mode);
              if (get.mode() != this._link.config.mode || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat2 && get.config("free_choose")) {
                ui.create.cheat2();
              } else if (ui.cheat2 && !get.config("free_choose")) {
                ui.cheat2.close();
                delete ui.cheat2;
              }
            }
          },
          onlyguozhanexpand: {
            name: "\u9ED8\u8BA4\u5C55\u5F00\u81EA\u7531\u9009\u5C06",
            init: false,
            restart: true,
            intro: "\u5F00\u542F\u540E\u81EA\u7531\u9009\u5C06\u5BF9\u8BDD\u6846\u5C06\u9ED8\u8BA4\u663E\u793A\u5168\u90E8\u6B66\u5C06"
          },
          change_identity: {
            name: "\u81EA\u7531\u9009\u62E9\u5EA7\u4F4D",
            init: true,
            onclick(bool) {
              game.saveConfig("change_identity", bool, this._link.config.mode);
              if (get.mode() != "guozhan" || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              var dialog;
              if (ui.cheat2 && ui.cheat2.backup) {
                dialog = ui.cheat2.backup;
              } else {
                dialog = _status.event.dialog;
              }
              if (!_status.brawl || !_status.brawl.noAddSetting) {
                if (!dialog.querySelector("table") && get.config("change_identity")) {
                  _status.event.getParent().addSetting(dialog);
                } else {
                  _status.event.getParent().removeSetting(dialog);
                }
              }
              ui.update();
            }
          },
          change_choice: {
            name: "\u5F00\u542F\u6362\u5C06\u5361",
            init: true,
            onclick(bool) {
              game.saveConfig("change_choice", bool, this._link.config.mode);
              if (get.mode() != "guozhan" || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat && get.config("change_choice")) {
                ui.create.cheat();
              } else if (ui.cheat && !get.config("change_choice")) {
                ui.cheat.close();
                delete ui.cheat;
              }
            }
          },
          change_card: {
            name: "\u5F00\u542F\u624B\u6C14\u5361",
            init: "disabled",
            item: {
              disabled: "\u7981\u7528",
              once: "\u4E00\u6B21",
              twice: "\u4E24\u6B21",
              unlimited: "\u65E0\u9650"
            }
          },
          continue_game: {
            name: "\u663E\u793A\u518D\u6218",
            init: true,
            intro: "\u6E38\u620F\u7ED3\u675F\u540E\u53EF\u9009\u62E9\u7528\u76F8\u540C\u7684\u6B66\u5C06\u518D\u8FDB\u884C\u4E00\u5C40\u6E38\u620F",
            onclick(bool) {
              game.saveConfig("continue_game", bool, this._link.config.mode);
              if (get.config("continue_game") && get.mode() == "guozhan") {
                if (!ui.continue_game && _status.over && !_status.brawl && !game.no_continue_game) {
                  ui.continue_game = ui.create.control("\u518D\u6218", game.reloadCurrent);
                }
              } else if (ui.continue_game) {
                ui.continue_game.close();
                delete ui.continue_game;
              }
            }
          },
          dierestart: {
            name: "\u6B7B\u4EA1\u540E\u663E\u793A\u91CD\u6765",
            init: true,
            onclick(bool) {
              game.saveConfig("dierestart", bool, this._link.config.mode);
              if (get.config("dierestart") && get.mode() == "guozhan") {
                if (!ui.restart && game.me.isDead() && !_status.connectMode) {
                  ui.restart = ui.create.control("restart", game.reload);
                }
              } else if (ui.restart) {
                ui.restart.close();
                delete ui.restart;
              }
            }
          },
          revive: {
            name: "\u6B7B\u4EA1\u540E\u663E\u793A\u590D\u6D3B",
            init: false,
            onclick(bool) {
              game.saveConfig("revive", bool, this._link.config.mode);
              if (get.config("revive") && get.mode() == "guozhan") {
                if (!ui.revive && game.me.isDead()) {
                  ui.revive = ui.create.control("revive", ui.click.dierevive);
                }
              } else if (ui.revive) {
                ui.revive.close();
                delete ui.revive;
              }
            }
          },
          difficulty: {
            name: "AI\u5BF9\u4EBA\u7C7B\u6001\u5EA6",
            init: "normal",
            item: {
              easy: "\u53CB\u597D",
              normal: "\u4E00\u822C",
              hard: "\u4EC7\u89C6"
            }
          },
          choice_num: {
            name: "\u5019\u9009\u6B66\u5C06\u6570",
            init: "7",
            restart: true,
            item: {
              5: "\u4E94",
              6: "\u516D",
              7: "\u4E03",
              8: "\u516B",
              9: "\u4E5D",
              10: "\u5341"
            }
          }
        }
      },
      versus: {
        name: "\u5BF9\u51B3",
        connect: {
          update: function(config, map) {
            if (config.connect_versus_mode == "1v1") {
              map.connect_choice_num.show();
              map.connect_replace_number.show();
            } else {
              map.connect_choice_num.hide();
              map.connect_replace_number.hide();
            }
            if (config.connect_versus_mode == "2v2" || config.connect_versus_mode == "3v3") {
              map.connect_replace_handcard.show();
              if (config.connect_versus_mode == "2v2") {
                map.connect_olfeiyang_four.show();
              } else {
                map.connect_olfeiyang_four.hide();
              }
            } else {
              map.connect_replace_handcard.hide();
              map.connect_olfeiyang_four.hide();
            }
          },
          connect_versus_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "1v1",
            item: {
              "1v1": "1v1",
              "2v2": "2v2",
              "3v3": "3v3",
              "4v4": "4v4",
              guandu: "\u5B98\u6E21"
            },
            frequent: true
          },
          connect_replace_handcard: {
            name: "\u56DB\u53F7\u4F4D\u4FDD\u62A4",
            init: true,
            frequent: true,
            intro: "\u6700\u540E\u884C\u52A8\u7684\u89D2\u8272\u8D77\u59CB\u624B\u724C\u6570+1"
          },
          connect_olfeiyang_four: {
            name: "\u56DB\u53F7\u4F4D\u83B7\u5F97\u3010\u98DE\u626C\u3011",
            init: true,
            frequent: true,
            intro: "\u6700\u540E\u884C\u52A8\u7684\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u3010\u98DE\u626C\u3011\uFF08\u9650\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u5224\u5B9A\u533A\u7684\u4E00\u5F20\u724C\uFF09"
          },
          connect_choice_num: {
            name: "\u5019\u9009\u6B66\u5C06\u6570",
            init: "20",
            frequent: true,
            item: {
              12: "12\u4EBA",
              16: "16\u4EBA",
              20: "20\u4EBA",
              24: "24\u4EBA",
              40: "40\u4EBA"
            }
          },
          connect_replace_number: {
            name: "\u66FF\u8865\u4EBA\u6570",
            init: "2",
            frequent: true,
            item: {
              0: "\u65E0",
              1: "1\u4EBA",
              2: "2\u4EBA",
              3: "3\u4EBA",
              4: "4\u4EBA",
              5: "5\u4EBA"
            }
          }
        },
        config: {
          update: function(config, map) {
            if (config.versus_mode == "four") {
              map.change_choice.hide();
              map.ladder.show();
              if (config.ladder) {
                map.ladder_monthly.show();
                map.ladder_reset.show();
              } else {
                map.ladder_monthly.hide();
                map.ladder_reset.hide();
              }
              map.enable_all.show();
              map.enable_all_cards_four.show();
              map.four_assign.show();
              map.four_phaseswap.show();
              map.expand_dialog.show();
              map.fouralign.show();
              map.edit_character_four.show();
              map.reset_character_four.show();
            } else {
              map.change_choice.show();
              map.ladder.hide();
              map.ladder_monthly.hide();
              map.ladder_reset.hide();
              map.enable_all.hide();
              map.enable_all_cards_four.hide();
              map.four_assign.hide();
              map.four_phaseswap.hide();
              map.expand_dialog.hide();
              map.fouralign.hide();
              map.edit_character_four.hide();
              map.reset_character_four.hide();
            }
            if (config.versus_mode == "three") {
              map.edit_character_three.show();
              map.reset_character_three.show();
            } else {
              map.edit_character_three.hide();
              map.reset_character_three.hide();
            }
            if (config.versus_mode == "three" || config.versus_mode == "one") {
              map.enable_all_three.show();
              map.enable_all_cards.show();
            } else {
              map.enable_all_three.hide();
              map.enable_all_cards.hide();
            }
            if (config.versus_mode == "jiange" || config.versus_mode == "two" || config.versus_mode == "endless" || config.versus_mode == "three" || config.versus_mode == "one" || config.versus_mode == "siguo") {
              map.free_choose.show();
            } else {
              map.free_choose.hide();
            }
            if (config.versus_mode == "jiange") {
              map.double_character_jiange.show();
            } else {
              map.double_character_jiange.hide();
            }
            if (config.versus_mode == "two") {
              map.replace_handcard_two.show();
              map.olfeiyang_four.show();
              map.replace_character_two.show();
              map.two_assign.show();
              map.two_phaseswap.show();
            } else {
              map.replace_handcard_two.hide();
              map.olfeiyang_four.hide();
              map.replace_character_two.hide();
              map.two_assign.hide();
              map.two_phaseswap.hide();
            }
            if (config.versus_mode == "two" || config.versus_mode == "siguo" || config.versus_mode == "four") {
              if (config.versus_mode == "four" && (config.four_assign || config.four_phaseswap)) {
                map.change_identity.hide();
              } else {
                map.change_identity.show();
              }
            } else {
              map.change_identity.hide();
            }
            if (config.versus_mode == "siguo") {
              map.siguo_character.show();
            } else {
              map.siguo_character.hide();
            }
          },
          versus_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "two",
            item: {
              four: "\u5BF9\u6297",
              three: "\u7EDF\u7387",
              two: "\u6B22\u4E50",
              guandu: "\u5B98\u6E21",
              jiange: "\u5251\u9601",
              siguo: "\u56DB\u56FD",
              standard: "\u81EA\u7531"
              // endless:'无尽',
              // triple:'血战',
              // one:'<span style="display:inline-block;width:100%;text-align:center">1v1</span>',
            },
            restart: true,
            frequent: true
          },
          ladder: {
            name: "\u5929\u68AF\u6A21\u5F0F",
            init: true,
            frequent: true,
            restart: true
          },
          ladder_monthly: {
            name: "\u6BCF\u6708\u91CD\u7F6E\u5929\u68AF",
            init: true,
            frequent: true
          },
          enable_all: {
            name: "\u542F\u7528\u5168\u90E8\u6B66\u5C06",
            init: false,
            frequent: true,
            restart: true
          },
          enable_all_cards_four: {
            name: "\u542F\u7528\u5168\u90E8\u5361\u724C",
            init: false,
            frequent: true,
            restart: true
          },
          enable_all_three: {
            name: "\u542F\u7528\u5168\u90E8\u6B66\u5C06",
            init: false,
            frequent: true,
            restart: true
          },
          enable_all_cards: {
            name: "\u542F\u7528\u5168\u90E8\u5361\u724C",
            init: false,
            frequent: true,
            restart: true
          },
          four_assign: {
            name: "\u4EE3\u66FF\u961F\u53CB\u9009\u5C06",
            init: false,
            restart: true
          },
          four_phaseswap: {
            name: "\u4EE3\u66FF\u961F\u53CB\u884C\u52A8",
            init: false,
            restart: true
          },
          two_assign: {
            name: "\u4EE3\u66FF\u961F\u53CB\u9009\u5C06",
            init: false,
            restart: true
          },
          two_phaseswap: {
            name: "\u4EE3\u66FF\u961F\u53CB\u884C\u52A8",
            init: false,
            restart: true
          },
          free_choose: {
            name: "\u81EA\u7531\u9009\u5C06",
            init: true,
            frequent: true,
            onclick(bool) {
              game.saveConfig("free_choose", bool, this._link.config.mode);
              if (!ui.create.cheat2) {
                return;
              }
              if (get.mode() != this._link.config.mode || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat2 && get.config("free_choose")) {
                ui.create.cheat2();
              } else if (ui.cheat2 && !get.config("free_choose")) {
                ui.cheat2.close();
                delete ui.cheat2;
              }
            }
          },
          fouralign: {
            name: "\u81EA\u7531\u9009\u62E9\u9635\u578B",
            init: false
          },
          change_identity: {
            name: "\u81EA\u7531\u9009\u62E9\u5EA7\u4F4D",
            init: true,
            onclick(bool) {
              game.saveConfig("change_identity", bool, this._link.config.mode);
              if (!_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (_status.mode == "four") {
                if (get.config("four_assign") || get.config("four_phaseswap")) {
                  return;
                }
                if (bool) {
                  if (_status.event.parent.addSetting) {
                    _status.event.parent.addSetting();
                  }
                } else {
                  var seats = _status.event.parent.seatsbutton;
                  if (seats) {
                    while (seats.length) {
                      seats.shift().remove();
                    }
                    delete _status.event.parent.seatsbutton;
                  }
                }
              } else {
                var dialog;
                if (ui.cheat2 && ui.cheat2.backup) {
                  dialog = ui.cheat2.backup;
                } else {
                  dialog = _status.event.dialog;
                }
                if (!_status.brawl || !_status.brawl.noAddSetting) {
                  if (!dialog.querySelector("table") && get.config("change_identity")) {
                    _status.event.getParent().addSetting(dialog);
                  } else {
                    _status.event.getParent().removeSetting(dialog);
                  }
                }
                ui.update();
              }
            }
          },
          change_choice: {
            name: "\u5F00\u542F\u6362\u5C06\u5361",
            init: true,
            onclick(bool) {
              game.saveConfig("change_choice", bool, this._link.config.mode);
              if (!_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat && get.config("change_choice")) {
                ui.create.cheat();
              } else if (ui.cheat && !get.config("change_choice")) {
                ui.cheat.close();
                delete ui.cheat;
              }
            },
            frequent: true
          },
          double_character_jiange: {
            name: "\u53CC\u5C06\u6A21\u5F0F",
            init: false,
            frequent: true
          },
          replace_handcard_two: {
            name: "\u56DB\u53F7\u4F4D\u4FDD\u62A4",
            init: true,
            frequent: true,
            intro: "\u6700\u540E\u884C\u52A8\u7684\u89D2\u8272\u8D77\u59CB\u624B\u724C+1"
          },
          olfeiyang_four: {
            name: "\u56DB\u53F7\u4F4D\u83B7\u5F97\u3010\u98DE\u626C\u3011",
            init: true,
            frequent: true,
            intro: "\u6700\u540E\u884C\u52A8\u7684\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u3010\u98DE\u626C\u3011\uFF08\u9650\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u5224\u5B9A\u533A\u7684\u4E00\u5F20\u724C\uFF09"
          },
          replace_character_two: {
            name: "\u66FF\u8865\u6A21\u5F0F",
            init: false,
            frequent: true,
            intro: "\u6BCF\u4E2A\u989D\u5916\u9009\u62E9\u4E00\u540D\u6B66\u5C06\uFF0C\u6B7B\u4EA1\u540E\u7528\u8BE5\u6B66\u5C06\u4EE3\u66FF\u91CD\u65B0\u4E0A\u573A\uFF0C\u66FF\u8865\u6B66\u5C06\u7528\u5B8C\u65F6\u5931\u8D25"
          },
          expand_dialog: {
            name: "\u9ED8\u8BA4\u5C55\u5F00\u9009\u5C06\u6846",
            intro: "\u9009\u5C06\u6846\u6253\u5F00\u65F6\u76F4\u63A5\u663E\u793A\u5168\u90E8\u6B66\u5C06\uFF08\u53EF\u80FD\u4F7F\u6E38\u620F\u5728\u5F00\u59CB\u65F6\u5361\u987F\uFF09",
            init: false
          },
          siguo_character: {
            name: "\u4E13\u5C5E\u6B66\u5C06\u51FA\u573A\u7387",
            init: "increase",
            item: {
              increase: "\u5927\u6982\u7387",
              normal: "\u9ED8\u8BA4\u6982\u7387",
              off: "\u4E0D\u51FA\u73B0"
            },
            frequent: true
          },
          ladder_reset: {
            name: "\u91CD\u7F6E\u5929\u68AF\u6570\u636E",
            onclick() {
              var node = this;
              if (node._clearing) {
                game.save("ladder", {
                  current: 900,
                  top: 900,
                  month: (/* @__PURE__ */ new Date()).getMonth()
                });
                ui.ladder.innerHTML = "\u536B\u58EB\u4E94";
                clearTimeout(node._clearing);
                node.firstChild.innerHTML = "\u91CD\u7F6E\u5929\u68AF\u6570\u636E";
                delete node._clearing;
                return;
              }
              node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (3)";
              node._clearing = setTimeout(function() {
                node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (2)";
                node._clearing = setTimeout(function() {
                  node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (1)";
                  node._clearing = setTimeout(function() {
                    node.firstChild.innerHTML = "\u91CD\u7F6E\u5929\u68AF\u6570\u636E";
                    delete node._clearing;
                  }, 1e3);
                }, 1e3);
              }, 1e3);
            },
            clear: true
          },
          edit_character_three: {
            name: "\u7F16\u8F91\u7EDF\u7387\u5C06\u6C60",
            clear: true,
            onclick() {
              if (get.mode() != "versus") {
                alert("\u8BF7\u8FDB\u5165\u5BF9\u51B3\u6A21\u5F0F\uFF0C\u7136\u540E\u518D\u7F16\u8F91\u5C06\u6C60");
                return;
              }
              var map = get.config("character_three") || lib.choiceThree;
              ui.create.editor({
                language: "json",
                value: JSON.stringify(map, null, 2),
                saveInput: (result) => {
                  const character = JSON.parse(result);
                  if (!Array.isArray(character)) {
                    throw new Error("\u4EE3\u7801\u683C\u5F0F\u6709\u9519\u8BEF\uFF0C\u8BF7\u5BF9\u6BD4\u793A\u4F8B\u4EE3\u7801\u4ED4\u7EC6\u68C0\u67E5");
                  }
                  game.saveConfig("character_three", character, "versus");
                }
              });
            }
          },
          reset_character_three: {
            name: "\u91CD\u7F6E\u7EDF\u7387\u5C06\u6C60",
            intro: "\u5C06\u7EDF\u7387\u4E09\u519B\u6A21\u5F0F\u4E0B\u7684\u5C06\u6C60\u91CD\u7F6E\u4E3A\u9ED8\u8BA4\u5C06\u6C60",
            clear: true,
            onclick() {
              if (confirm("\u8BE5\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF01\u662F\u5426\u6E05\u9664\u7EDF\u7387\u4E09\u519B\u6A21\u5F0F\u7684\u81EA\u5B9A\u4E49\u5C06\u6C60\uFF0C\u5E76\u5C06\u5176\u91CD\u7F6E\u4E3A\u9ED8\u8BA4\u5C06\u6C60\uFF1F")) {
                game.saveConfig("character_three", null, "versus");
                alert("\u5C06\u6C60\u5DF2\u91CD\u7F6E");
              }
            }
          },
          edit_character_four: {
            name: "\u7F16\u8F914v4\u5C06\u6C60",
            clear: true,
            onclick() {
              if (get.mode() != "versus") {
                alert("\u8BF7\u8FDB\u5165\u5BF9\u51B3\u6A21\u5F0F\uFF0C\u7136\u540E\u518D\u7F16\u8F91\u5C06\u6C60");
                return;
              }
              var map = get.config("character_four") || lib.choiceFour;
              ui.create.editor({
                language: "json",
                value: JSON.stringify(map, null, 2),
                saveInput: (result) => {
                  const character = JSON.parse(result);
                  if (!Array.isArray(character)) {
                    throw new Error("\u4EE3\u7801\u683C\u5F0F\u6709\u9519\u8BEF\uFF0C\u8BF7\u5BF9\u6BD4\u793A\u4F8B\u4EE3\u7801\u4ED4\u7EC6\u68C0\u67E5");
                  }
                  game.saveConfig("character_four", character, "versus");
                }
              });
            }
          },
          reset_character_four: {
            name: "\u91CD\u7F6E4v4\u5C06\u6C60",
            intro: "\u5C064v4\u6A21\u5F0F\u4E0B\u7684\u5C06\u6C60\u91CD\u7F6E\u4E3A\u9ED8\u8BA4\u5C06\u6C60",
            clear: true,
            onclick() {
              if (confirm("\u8BE5\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF01\u662F\u5426\u6E05\u96644v4\u6A21\u5F0F\u7684\u81EA\u5B9A\u4E49\u5C06\u6C60\uFF0C\u5E76\u5C06\u5176\u91CD\u7F6E\u4E3A\u9ED8\u8BA4\u5C06\u6C60\uFF1F")) {
                game.saveConfig("character_four", null, "versus");
                alert("\u5C06\u6C60\u5DF2\u91CD\u7F6E");
              }
            }
          }
        }
      },
      connect: {
        name: "\u8054\u673A",
        config: {
          connect_nickname: {
            name: "\u8054\u673A\u6635\u79F0",
            input: true,
            frequent: true,
            onclick(item) {
              game.saveConfig("connect_nickname", item);
              game.saveConfig("connect_avatar", item, "connect");
            }
          },
          connect_avatar: {
            name: "\u8054\u673A\u5934\u50CF",
            init: "caocao",
            input: true,
            frequent: true,
            onclick(item) {
              game.saveConfig("connect_avatar", item);
              game.saveConfig("connect_avatar", item, "connect");
            },
            onblur() {
              const input = this;
              const value = input.innerHTML.replace(/<br>/g, "").trim();
              if (!value) {
                const currentId = lib.config.connect_avatar || "caocao";
                const currentName = lib.translate[currentId] || "\u66F9\u64CD";
                input.innerHTML = currentName;
                return;
              }
              const matches = [];
              const searchReg = new RegExp(value, "i");
              for (let id in lib.character) {
                const name2 = lib.translate[id];
                if (!name2) continue;
                if (searchReg.test(name2) || searchReg.test(id) || searchReg.test(lib.translate[id + "_ab"])) {
                  matches.push(id);
                }
              }
              if (matches.length === 0) {
                alert(`\u672A\u627E\u5230\u6B66\u5C06"${value}"`);
                const currentId = lib.config.connect_avatar || "caocao";
                const currentName = lib.translate[currentId] || "\u66F9\u64CD";
                input.innerHTML = currentName;
              } else if (matches.length === 1) {
                const id = matches[0];
                game.saveConfig("connect_avatar", id);
                game.saveConfig("connect_avatar", id, "connect");
                input.innerHTML = lib.translate[id];
              } else {
                game.closeMenu();
                const dialog = ui.create.dialog("\u9009\u62E9\u5934\u50CF", [matches, "character"], "hidden");
                dialog.classList.add("fixed");
                for (let i = 0; i < dialog.buttons.length; i++) {
                  const button = dialog.buttons[i];
                  const characterId = button.link;
                  button.classList.add("pointerdiv");
                  button.listen(function() {
                    game.saveConfig("connect_avatar", characterId);
                    game.saveConfig("connect_avatar", characterId, "connect");
                    input.innerHTML = lib.translate[characterId];
                    dialog.close();
                  });
                }
                dialog.open();
              }
            }
          },
          hall_ip: {
            name: "\u8054\u673A\u5927\u5385",
            input: true,
            frequent: true
          },
          hall_button: {
            name: "\u8054\u673A\u5927\u5385\u6309\u94AE",
            init: true,
            frequent: true,
            onclick(bool) {
              game.saveConfig("hall_button", bool, "connect");
              if (ui.hall_button) {
                if (bool) {
                  ui.hall_button.style.display = "";
                } else {
                  ui.hall_button.style.display = "none";
                }
              }
            }
          },
          wss_mode: {
            name: "\u4F7F\u7528WSS\u534F\u8BAE",
            init: false,
            intro: "\u5728\u7528\u6237\u586B\u5199\u7684IP\u5730\u5740\u6CA1\u6709\u76F4\u63A5\u6307\u5B9A\u4F7F\u7528WS/WSS\u534F\u8BAE\u7684\u60C5\u51B5\u4E0B\uFF0C\u9ED8\u8BA4\u4F7F\u7528WSS\u534F\u8BAE\uFF0C\u800C\u975EWS\u534F\u8BAE\u6765\u8FDE\u63A5\u5230\u8054\u673A\u670D\u52A1\u5668\u3002<br>\u8BF7\u4E0D\u8981\u8F7B\u6613\u52FE\u9009\u6B64\u9879\uFF01",
            onclick(bool) {
              if (bool && !confirm("\u6B64\u4E3A\u5F00\u53D1\u8005\u9009\u9879\uFF0C\u5F00\u542F\u540E\u5C06\u65E0\u6CD5\u76F4\u63A5\u8054\u673A\u3002\u60A8\u786E\u5B9A\u8981\u5F00\u542FWSS\u6A21\u5F0F\u5417\uFF1F")) {
                return;
              }
              game.saveConfig("wss_mode", bool, "connect");
            }
          },
          read_clipboard: {
            name: "\u8BFB\u53D6\u9080\u8BF7\u94FE\u63A5",
            init: true,
            frequent: true,
            intro: "\u8BFB\u53D6\u526A\u8D34\u677F\u4EE5\u89E3\u6790\u9080\u8BF7\u94FE\u63A5\u81EA\u52A8\u52A0\u5165\u8054\u673A\u623F\u95F4"
          },
          check_versionLocal: {
            name: "\u7981\u6B62\u4E0D\u540C\u7248\u672C\u73A9\u5BB6\u8FDB\u623F",
            init: true,
            intro: "\u7981\u6B62\u4E0E\u81EA\u5DF1\u7248\u672C\u4E0D\u540C\u7684\u73A9\u5BB6\u8FDB\u5165\u623F\u95F4"
          },
          check_extension: {
            name: "\u7981\u6B62\u6269\u5C55\u73A9\u5BB6\u8FDB\u623F",
            init: false,
            intro: "\u7981\u6B62\u5F00\u542F\u4E86\u6269\u5C55\u7684\u73A9\u5BB6\u8FDB\u5165\u623F\u95F4"
          },
          reset_banBlacklist: {
            name: "\u91CD\u7F6E\u9ED1\u540D\u5355",
            onclick() {
              if (this.firstChild.innerHTML != "\u5DF2\u91CD\u7F6E") {
                this.firstChild.innerHTML = "\u5DF2\u91CD\u7F6E";
                var banBlacklist = [];
                game.saveConfig("banBlacklist", banBlacklist);
                var that = this;
                setTimeout(function() {
                  that.firstChild.innerHTML = "\u91CD\u7F6E\u9ED1\u540D\u5355";
                }, 1e3);
              }
            },
            clear: true
          },
          reset_grantedServers: {
            name: "\u91CD\u7F6E\u53D7\u4FE1\u4EFB\u7684\u670D\u52A1\u5668\u5217\u8868",
            onclick() {
              if (this.firstChild.innerHTML != "\u5DF2\u91CD\u7F6E") {
                this.firstChild.innerHTML = "\u5DF2\u91CD\u7F6E";
                security.resetGrantedServers();
                setTimeout(() => {
                  if (confirm("\u662F\u5426\u91CD\u7F6E\u6E38\u620F\u8BA9\u6539\u53D8\u7684\u5217\u8868\u751F\u6548?")) {
                    game.reload();
                    return;
                  }
                  this.firstChild.innerHTML = "\u91CD\u7F6E\u53D7\u4FE1\u4EFB\u7684\u670D\u52A1\u5668\u5217\u8868";
                }, 0);
              }
            },
            clear: true
          }
        }
      },
      boss: {
        name: "\u6311\u6218",
        config: {
          free_choose: {
            name: "\u81EA\u7531\u9009\u5C06",
            init: true,
            frequent: true,
            onclick(bool) {
              game.saveConfig("free_choose", bool, this._link.config.mode);
              if (get.mode() != this._link.config.mode || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat2 && get.config("free_choose")) {
                ui.create.cheat2();
              } else if (ui.cheat2 && !get.config("free_choose")) {
                ui.cheat2.close();
                delete ui.cheat2;
              }
            }
          },
          change_choice: {
            name: "\u5F00\u542F\u6362\u5C06\u5361",
            init: true,
            onclick(bool) {
              game.saveConfig("change_choice", bool, this._link.config.mode);
              if (!_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat && get.config("change_choice")) {
                ui.create.cheat();
              } else if (ui.cheat && !get.config("change_choice")) {
                ui.cheat.close();
                delete ui.cheat;
              }
            },
            frequent: true
          },
          single_control: {
            name: "\u5355\u4EBA\u63A7\u5236",
            init: true,
            frequent: true,
            onclick(bool) {
              game.saveConfig("single_control", bool, this._link.config.mode);
              if (ui.single_swap && game.me != game.boss) {
                if (bool) {
                  ui.single_swap.style.display = "none";
                } else {
                  ui.single_swap.style.display = "";
                }
              }
            },
            intro: "\u53EA\u63A7\u5236\u4E00\u540D\u89D2\u8272\uFF0C\u5176\u4ED6\u89D2\u8272\u7531AI\u63A7\u5236"
          }
        }
      },
      doudizhu: {
        name: "\u6597\u5730\u4E3B",
        connect: {
          update: function(config, map) {
            if (config.connect_doudizhu_mode == "online") {
              map.connect_change_card.hide();
            } else {
              map.connect_change_card.show();
            }
            if (config.connect_doudizhu_mode !== "normal") {
              map.connect_double_character.hide();
              if (config.connect_doudizhu_mode !== "kaihei") {
                map.connect_choice_zhu.hide();
                map.connect_choice_fan.hide();
              } else {
                map.connect_choice_zhu.show();
                map.connect_choice_fan.show();
              }
              map.connect_enhance_dizhu.hide();
              map.connect_enhance_nongmin.hide();
              map.connect_feiyang_version.hide();
            } else {
              map.connect_double_character.show();
              map.connect_choice_zhu.show();
              map.connect_choice_fan.show();
              map.connect_enhance_dizhu.show();
              map.connect_enhance_nongmin.show();
              map.connect_feiyang_version.show();
            }
          },
          connect_doudizhu_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "normal",
            item: {
              normal: "\u4F11\u95F2",
              kaihei: "\u5F00\u9ED1",
              huanle: "\u6B22\u4E50",
              binglin: "\u5175\u4E34",
              online: "\u667A\u6597"
            },
            restart: true,
            frequent: true
          },
          connect_double_character: {
            name: "\u53CC\u5C06\u6A21\u5F0F",
            init: false,
            frequent: true,
            restart: true
          },
          connect_choice_zhu: {
            name: "\u5730\u4E3B\u5019\u9009\u6B66\u5C06\u6570",
            init: 5,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("connect_choice_zhu", num, "doudizhu");
            }
          },
          connect_choice_fan: {
            name: "\u519C\u6C11\u5019\u9009\u6B66\u5C06\u6570",
            init: 3,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("connect_choice_fan", num, "doudizhu");
            }
          },
          connect_change_card: {
            name: "\u542F\u7528\u624B\u6C14\u5361",
            init: false,
            frequent: true,
            restart: true
          },
          connect_enhance_dizhu: {
            name: "\u52A0\u5F3A\u5730\u4E3B",
            init: "disabled",
            restart: true,
            textMenu: this.setDoudizhuConfigIntro,
            item: {
              disabled: "\u7981\u7528",
              yinfu: "\u83B7\u5F97\u3016\u6BB7\u5BCC\u3017",
              kaihei: "\u83B7\u5F97\u3016\u5F3A\u6613\u3017",
              qiangyi: "\u83B7\u5F97\u524A\u5F31\u3016\u5F3A\u6613\u3017",
              oldshiqiang: "\u83B7\u5F97\u3016\u6043\u5F3A\u3017",
              shiqiang: "\u83B7\u5F97\u524A\u5F31\u3016\u6043\u5F3A\u3017"
            }
          },
          connect_enhance_nongmin: {
            name: "\u519C\u6C11\u9057\u4EA7",
            init: "mobile",
            restart: true,
            textMenu: this.setDoudizhuConfigIntro,
            item: {
              online: "OL\u7248\u672C",
              mobile: "\u624B\u6740\u7248\u672C",
              decade: "\u5341\u5468\u5E74\u7248\u672C"
            }
          },
          connect_feiyang_version: {
            name: "\u3016\u98DE\u626C\u3017\u7248\u672C",
            init: "online",
            restart: true,
            textMenu: this.setDoudizhuConfigIntro,
            item: {
              online: "OL\u7248\u672C",
              mobile: "\u624B\u6740\u7248\u672C",
              decade: "\u5341\u5468\u5E74\u7248\u672C"
            }
          }
        },
        config: {
          update: function(config, map) {
            if (config.doudizhu_mode == "online") {
              map.change_card.hide();
              map.edit_character.show();
              map.reset_character.show();
            } else {
              map.change_card.show();
              map.edit_character.hide();
              map.reset_character.hide();
            }
            if (config.doudizhu_mode !== "normal") {
              if (config.doudizhu_mode === "kaihei") {
                map.choice_zhu.show();
                map.choice_fan.show();
              } else {
                map.choice_zhu.hide();
                map.choice_fan.hide();
              }
              map.double_character.hide();
              map.free_choose.hide();
              map.change_identity.hide();
              map.change_choice.hide();
              map.continue_game.hide();
              map.dierestart.hide();
              map.revive.hide();
              map.enhance_dizhu.hide();
              map.enhance_nongmin.hide();
              map.feiyang_version.hide();
            } else {
              map.double_character.show();
              map.choice_zhu.show();
              map.choice_fan.show();
              map.free_choose.show();
              map.change_identity.show();
              map.change_choice.show();
              map.continue_game.show();
              map.dierestart.show();
              map.revive.show();
              map.enhance_dizhu.show();
              map.enhance_nongmin.show();
              map.feiyang_version.show();
            }
            if (config.double_character && config.doudizhu_mode == "normal") {
              map.double_hp.show();
            } else {
              map.double_hp.hide();
            }
          },
          doudizhu_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "normal",
            item: {
              normal: "\u4F11\u95F2",
              kaihei: "\u5F00\u9ED1",
              huanle: "\u6B22\u4E50",
              binglin: "\u5175\u4E34",
              online: "\u667A\u6597"
            },
            restart: true,
            frequent: true
          },
          double_character: {
            name: "\u53CC\u5C06\u6A21\u5F0F",
            init: false,
            frequent: true,
            restart: true
          },
          double_hp: {
            name: "\u53CC\u5C06\u4F53\u529B\u4E0A\u9650",
            init: "pingjun",
            item: {
              hejiansan: "\u548C\u51CF\u4E09",
              pingjun: "\u5E73\u5747\u503C",
              zuidazhi: "\u6700\u5927\u503C",
              zuixiaozhi: "\u6700\u5C0F\u503C",
              zonghe: "\u76F8\u52A0"
            },
            restart: true
          },
          choice_zhu: {
            name: "\u5730\u4E3B\u5019\u9009\u6B66\u5C06\u6570",
            init: 5,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("choice_zhu", num, "doudizhu");
            }
          },
          choice_fan: {
            name: "\u519C\u6C11\u5019\u9009\u6B66\u5C06\u6570",
            init: 3,
            input: true,
            restart: true,
            onblur(e) {
              let text = e.target, num = Number(text.innerText);
              if (isNaN(num) || num < 1) {
                num = 1;
              } else if (!Number.isInteger(num)) {
                num = Math.round(num);
              }
              text.innerText = num;
              game.saveConfig("choice_fan", num, "doudizhu");
            }
          },
          free_choose: {
            name: "\u81EA\u7531\u9009\u5C06",
            init: true,
            onclick(bool) {
              game.saveConfig("free_choose", bool, this._link.config.mode);
              if (get.mode() != this._link.config.mode || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat2 && get.config("free_choose")) {
                ui.create.cheat2();
              } else if (ui.cheat2 && !get.config("free_choose")) {
                ui.cheat2.close();
                delete ui.cheat2;
              }
            }
          },
          change_identity: {
            name: "\u81EA\u7531\u9009\u62E9\u8EAB\u4EFD\u548C\u5EA7\u4F4D",
            init: true,
            onclick(bool) {
              game.saveConfig("change_identity", bool, this._link.config.mode);
              if (!_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              var dialog;
              if (ui.cheat2 && ui.cheat2.backup) {
                dialog = ui.cheat2.backup;
              } else {
                dialog = _status.event.dialog;
              }
              if (!_status.brawl || !_status.brawl.noAddSetting) {
                if (!dialog.querySelector("table") && get.config("change_identity")) {
                  _status.event.getParent().addSetting(dialog);
                } else {
                  _status.event.getParent().removeSetting(dialog);
                }
              }
              ui.update();
            }
          },
          change_choice: {
            name: "\u5F00\u542F\u6362\u5C06\u5361",
            init: true,
            onclick(bool) {
              game.saveConfig("change_choice", bool, this._link.config.mode);
              if (!_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat && get.config("change_choice")) {
                ui.create.cheat();
              } else if (ui.cheat && !get.config("change_choice")) {
                ui.cheat.close();
                delete ui.cheat;
              }
            }
          },
          change_card: {
            name: "\u5F00\u542F\u624B\u6C14\u5361",
            init: "disabled",
            item: {
              disabled: "\u7981\u7528",
              once: "\u4E00\u6B21",
              twice: "\u4E24\u6B21",
              unlimited: "\u65E0\u9650"
            }
          },
          continue_game: {
            name: "\u663E\u793A\u518D\u6218",
            init: false,
            onclick(bool) {
              game.saveConfig("continue_game", bool, this._link.config.mode);
              if (get.config("continue_game")) {
                if (!ui.continue_game && _status.over && !_status.brawl && !game.no_continue_game) {
                  ui.continue_game = ui.create.control("\u518D\u6218", game.reloadCurrent);
                }
              } else if (ui.continue_game) {
                ui.continue_game.close();
                delete ui.continue_game;
              }
            },
            intro: "\u6E38\u620F\u7ED3\u675F\u540E\u53EF\u9009\u62E9\u7528\u76F8\u540C\u7684\u6B66\u5C06\u518D\u8FDB\u884C\u4E00\u5C40\u6E38\u620F"
          },
          dierestart: {
            name: "\u6B7B\u4EA1\u540E\u663E\u793A\u91CD\u6765",
            init: true,
            onclick(bool) {
              game.saveConfig("dierestart", bool, this._link.config.mode);
              if (get.config("dierestart")) {
                if (!ui.restart && game.me.isDead() && !_status.connectMode) {
                  ui.restart = ui.create.control("restart", game.reload);
                }
              } else if (ui.restart) {
                ui.restart.close();
                delete ui.restart;
              }
            }
          },
          revive: {
            name: "\u6B7B\u4EA1\u540E\u663E\u793A\u590D\u6D3B",
            init: false,
            onclick(bool) {
              game.saveConfig("revive", bool, this._link.config.mode);
              if (get.config("revive")) {
                if (!ui.revive && game.me.isDead()) {
                  ui.revive = ui.create.control("revive", ui.click.dierevive);
                }
              } else if (ui.revive) {
                ui.revive.close();
                delete ui.revive;
              }
            }
          },
          enhance_dizhu: {
            name: "\u52A0\u5F3A\u5730\u4E3B",
            init: "disabled",
            restart: true,
            textMenu: this.setDoudizhuConfigIntro,
            item: {
              disabled: "\u7981\u7528",
              yinfu: "\u83B7\u5F97\u3016\u6BB7\u5BCC\u3017",
              kaihei: "\u83B7\u5F97\u3016\u5F3A\u6613\u3017",
              qiangyi: "\u83B7\u5F97\u524A\u5F31\u3016\u5F3A\u6613\u3017",
              oldshiqiang: "\u83B7\u5F97\u3016\u6043\u5F3A\u3017",
              shiqiang: "\u83B7\u5F97\u524A\u5F31\u3016\u6043\u5F3A\u3017"
            }
          },
          enhance_nongmin: {
            name: "\u519C\u6C11\u9057\u4EA7",
            init: "mobile",
            restart: true,
            textMenu: this.setDoudizhuConfigIntro,
            item: {
              online: "OL\u7248\u672C",
              mobile: "\u624B\u6740\u7248\u672C",
              decade: "\u5341\u5468\u5E74\u7248\u672C"
            }
          },
          feiyang_version: {
            name: "\u3016\u98DE\u626C\u3017\u7248\u672C",
            init: "online",
            restart: true,
            textMenu: this.setDoudizhuConfigIntro,
            item: {
              online: "OL\u7248\u672C",
              mobile: "\u624B\u6740\u7248\u672C",
              decade: "\u5341\u5468\u5E74\u7248\u672C"
            }
          },
          edit_character: {
            name: "\u7F16\u8F91\u5C06\u6C60",
            intro: "\u8FD9\u91CC\u662F\u667A\u6597\u4E09\u56FD\u6A21\u5F0F\u7684\u6B66\u5C06\u5C06\u6C60\u3002<br/>\u60A8\u53EF\u4EE5\u5728\u8FD9\u91CC\u7F16\u8F91\u5BF9\u6B66\u5C06\u5C06\u6C60\u8FDB\u884C\u7F16\u8F91\uFF0C\u7136\u540E\u70B9\u51FB\u201C\u4FDD\u5B58\u201D\u6309\u94AE\u5373\u53EF\u4FDD\u5B58\u3002<br/>\u5C06\u6C60\u4E2D\u7684Key\u52BF\u529B\u6B66\u5C06\uFF0C\u4EC5\u540C\u65F6\u5728\u6CA1\u6709\u88AB\u7981\u7528\u7684\u60C5\u51B5\u4E0B\uFF0C\u624D\u4F1A\u51FA\u73B0\u5728\u9009\u5C06\u6846\u4E2D\u3002<br/>\u800C\u975EKey\u52BF\u529B\u7684\u6B66\u5C06\uFF0C\u53EA\u8981\u6240\u5728\u7684\u6B66\u5C06\u5305\u6CA1\u6709\u88AB\u9690\u85CF\uFF0C\u5373\u53EF\u51FA\u73B0\u5728\u9009\u5C06\u6846\u4E2D\u3002<br/>\u8BE5\u5C06\u6C60\u4E3A\u5355\u673A\u6A21\u5F0F/\u8054\u673A\u6A21\u5F0F\u901A\u7528\u5C06\u6C60\u3002\u5728\u8FD9\u91CC\u7F16\u8F91\u540E\uFF0C\u5373\u4F7F\u8FDB\u5165\u8054\u673A\u6A21\u5F0F\uFF0C\u4E5F\u4F9D\u7136\u4F1A\u751F\u6548\u3002<br/>\u4F46\u8054\u673A\u6A21\u5F0F\u672C\u8EAB\u7981\u7528\u7684\u6B66\u5C06\uFF08\u5982\u795E\u8C82\u8749\uFF09\u4E0D\u4F1A\u51FA\u73B0\u5728\u8054\u673A\u6A21\u5F0F\u7684\u9009\u5C06\u6846\u4E2D\u3002",
            clear: true,
            onclick() {
              if (get.mode() != "doudizhu") {
                alert("\u8BF7\u8FDB\u5165\u6597\u5730\u4E3B\u6A21\u5F0F\uFF0C\u7136\u540E\u518D\u7F16\u8F91\u5C06\u6C60");
                return;
              }
              var map = get.config("character_online") || lib.characterOnline;
              ui.create.editor({
                language: "json",
                value: JSON.stringify(map, null, 2),
                saveInput: (result) => {
                  const character = JSON.parse(result);
                  if (!get.is.object(character)) {
                    throw new Error("\u4EE3\u7801\u683C\u5F0F\u6709\u9519\u8BEF\uFF0C\u8BF7\u5BF9\u6BD4\u793A\u4F8B\u4EE3\u7801\u4ED4\u7EC6\u68C0\u67E5");
                  }
                  var groups = [];
                  for (var i in character) {
                    if (!Array.isArray(character[i])) {
                      throw new Error("\u8BF7\u4E25\u683C\u6309\u7167\u683C\u5F0F\u586B\u5199\uFF0C\u4E0D\u8981\u5199\u5165\u4E0D\u4E3A\u6570\u7EC4\u7684\u6570\u636E");
                    }
                    if (character[i].length >= 3) {
                      groups.push(i);
                    }
                  }
                  if (groups.length < 3) {
                    throw new Error("\u8BF7\u4FDD\u8BC1\u81F3\u5C11\u5199\u5165\u4E863\u4E2A\u52BF\u529B\uFF0C\u4E14\u6BCF\u4E2A\u52BF\u529B\u81F3\u5C11\u67093\u4E2A\u6B66\u5C06");
                  }
                  game.saveConfig("character_online", character, "doudizhu");
                }
              });
            }
          },
          reset_character: {
            name: "\u91CD\u7F6E\u5C06\u6C60",
            intro: "\u5C06\u667A\u6597\u4E09\u56FD\u6A21\u5F0F\u4E0B\u7684\u5C06\u6C60\u91CD\u7F6E\u4E3A\u9ED8\u8BA4\u5C06\u6C60",
            clear: true,
            onclick() {
              if (confirm("\u8BE5\u64CD\u4F5C\u4E0D\u53EF\u64A4\u9500\uFF01\u662F\u5426\u6E05\u9664\u667A\u6597\u4E09\u56FD\u6A21\u5F0F\u7684\u81EA\u5B9A\u4E49\u5C06\u6C60\uFF0C\u5E76\u5C06\u5176\u91CD\u7F6E\u4E3A\u9ED8\u8BA4\u5C06\u6C60\uFF1F")) {
                game.saveConfig("character_online", null, "doudizhu");
                alert("\u5C06\u6C60\u5DF2\u91CD\u7F6E");
              }
            }
          }
        }
      },
      single: {
        name: "\u5355\u6311",
        connect: {
          connect_single_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "normal",
            item: {
              normal: "\u65B01v1",
              dianjiang: "\u70B9\u5C06\u5355\u6311",
              changban: "\u8840\u6218\u957F\u5742\u5761",
              wuxianhuoli: "\u65E0\u9650\u706B\u529B"
            },
            restart: true,
            frequent: true,
            intro: "\u8840\u6218\u957F\u5742\u5761\u548C\u65E0\u9650\u706B\u529B\u6A21\u5F0F\u8BE6\u89C1\u5E2E\u52A9"
          },
          connect_enable_jin: {
            name: "\u542F\u7528\u664B\u52BF\u529B\u6B66\u5C06",
            init: false,
            restart: true,
            frequent: true
          },
          connect_change_card: {
            name: "\u542F\u7528\u624B\u6C14\u5361",
            init: false,
            frequent: true
          },
          connect_double_character: {
            name: "\u542F\u7528\u53CC\u5C06",
            init: "single",
            item: {
              single: "\u4E0D\u542F\u7528",
              double: "\u542F\u7528\u53CC\u5C06",
              singble: "\u5355\u53CC\u4EFB\u9009"
            },
            restart: true
          },
          connect_double_hp: {
            name: "\u53CC\u5C06\u4F53\u529B\u4E0A\u9650",
            init: "pingjun",
            item: {
              hejiansan: "\u548C\u51CF\u4E09",
              pingjun: "\u5E73\u5747\u503C",
              zuidazhi: "\u6700\u5927\u503C",
              zuixiaozhi: "\u6700\u5C0F\u503C",
              zonghe: "\u76F8\u52A0"
            },
            restart: true
          },
          update: function(config, map) {
            if (config.connect_single_mode != "normal") {
              map.connect_enable_jin.hide();
            } else {
              map.connect_enable_jin.show();
            }
            if (config.connect_single_mode != "wuxianhuoli") {
              map.connect_change_card.hide();
            } else {
              map.connect_change_card.show();
            }
            if (config.connect_single_mode != "dianjiang") {
              map.connect_double_character.hide();
              map.connect_double_hp.hide();
            } else {
              map.connect_double_character.show();
              if (["double", "singble"].includes(config.connect_double_character)) {
                map.connect_double_hp.show();
              } else {
                map.connect_double_hp.hide();
              }
            }
          }
        },
        config: {
          single_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "normal",
            item: {
              normal: "\u65B01v1",
              dianjiang: "\u70B9\u5C06\u5355\u6311",
              changban: "\u8840\u6218\u957F\u5742\u5761",
              wuxianhuoli: "\u65E0\u9650\u706B\u529B"
            },
            restart: true,
            frequent: true,
            intro: "\u8840\u6218\u957F\u5742\u5761\u548C\u65E0\u9650\u706B\u529B\u6A21\u5F0F\u8BE6\u89C1\u5E2E\u52A9"
          },
          enable_jin: {
            name: "\u542F\u7528\u664B\u52BF\u529B\u6B66\u5C06",
            init: false,
            restart: true,
            frequent: true
          },
          change_card: {
            name: "\u5F00\u542F\u624B\u6C14\u5361",
            init: "disabled",
            item: {
              disabled: "\u7981\u7528",
              once: "\u4E00\u6B21",
              twice: "\u4E24\u6B21",
              unlimited: "\u65E0\u9650"
            }
          },
          double_character: {
            name: "\u542F\u7528\u53CC\u5C06",
            init: "single",
            item: {
              single: "\u4E0D\u542F\u7528",
              double: "\u542F\u7528\u53CC\u5C06",
              singble: "\u5355\u53CC\u4EFB\u9009"
            },
            restart: true
          },
          double_hp: {
            name: "\u53CC\u5C06\u4F53\u529B\u4E0A\u9650",
            init: "pingjun",
            item: {
              hejiansan: "\u548C\u51CF\u4E09",
              pingjun: "\u5E73\u5747\u503C",
              zuidazhi: "\u6700\u5927\u503C",
              zuixiaozhi: "\u6700\u5C0F\u503C",
              zonghe: "\u76F8\u52A0"
            },
            restart: true
          },
          single_control: {
            name: "\u5355\u4EBA\u63A7\u5236",
            intro: "\u7531\u73A9\u5BB6\u64CD\u4F5C\u70B9\u5C06\u5355\u6311\u7684\u4E24\u540D\u6E38\u620F\u89D2\u8272",
            init: false,
            restart: true
          },
          free_choose: {
            name: "\u81EA\u7531\u9009\u5C06",
            init: true,
            onclick(bool) {
              game.saveConfig("free_choose", bool, this._link.config.mode);
              if (get.mode() != this._link.config.mode || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat2 && get.config("free_choose")) {
                ui.create.cheat2();
              } else if (ui.cheat2 && !get.config("free_choose")) {
                ui.cheat2.close();
                delete ui.cheat2;
              }
            }
          },
          update: function(config, map) {
            if (config.single_mode != "normal") {
              map.enable_jin.hide();
            } else {
              map.enable_jin.show();
            }
            if (config.single_mode != "wuxianhuoli") {
              map.change_card.hide();
            } else {
              map.change_card.show();
            }
            if (config.single_mode != "dianjiang") {
              map.double_character.hide();
              map.double_hp.hide();
              map.single_control.hide();
            } else {
              map.double_character.show();
              map.single_control.show();
              if (["double", "singble"].includes(config.double_character)) {
                map.double_hp.show();
              } else {
                map.double_hp.hide();
              }
            }
            if (config.single_mode == "wuxianhuoli" || config.single_mode == "dianjiang") {
              map.free_choose.show();
            } else {
              map.free_choose.hide();
            }
          }
        }
      },
      chess: {
        name: "\u6218\u68CB",
        config: {
          chess_mode: {
            name: "\u6E38\u620F\u6A21\u5F0F",
            init: "combat",
            item: {
              combat: "\u81EA\u7531",
              three: "\u7EDF\u7387",
              leader: "\u541B\u4E3B"
            },
            restart: true,
            frequent: true
          },
          update: function(config, map) {
            if (config.chess_mode == "leader") {
              map.chess_leader_save.show();
              map.chess_leader_clear.show();
              map.chess_leader_allcharacter.show();
              map.chess_character.hide();
            } else {
              map.chess_leader_save.hide();
              map.chess_leader_clear.hide();
              map.chess_leader_allcharacter.hide();
              map.chess_character.show();
            }
            if (config.chess_mode == "combat") {
              map.free_choose.show();
              map.change_choice.show();
            } else {
              map.free_choose.hide();
              map.change_choice.hide();
            }
          },
          chess_leader_save: {
            name: "\u9009\u62E9\u5386\u7A0B",
            init: "save1",
            item: {
              save1: "\u4E00",
              save2: "\u4E8C",
              save3: "\u4E09",
              save4: "\u56DB",
              save5: "\u4E94"
            },
            restart: true,
            frequent: true
          },
          chess_leader_allcharacter: {
            name: "\u542F\u7528\u5168\u90E8\u89D2\u8272",
            init: true,
            onclick(bool) {
              if (confirm("\u8C03\u6574\u8BE5\u8BBE\u7F6E\u5C06\u6E05\u9664\u6240\u6709\u8FDB\u5EA6\uFF0C\u662F\u5426\u7EE7\u7EED\uFF1F")) {
                for (var i = 1; i < 6; i++) {
                  game.save("save" + i, null, "chess");
                }
                game.saveConfig("chess_leader_allcharacter", bool, "chess");
                if (get.mode() == "chess") {
                  game.reload();
                }
                return;
              } else {
                this.classList.toggle("on");
              }
            }
          },
          chess_leader_clear: {
            name: "\u6E05\u9664\u8FDB\u5EA6",
            onclick() {
              var node = this;
              if (node._clearing) {
                for (var i = 1; i < 6; i++) {
                  game.save("save" + i, null, "chess");
                }
                game.reload();
                return;
              }
              node._clearing = true;
              node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (3)";
              setTimeout(function() {
                node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (2)";
                setTimeout(function() {
                  node.firstChild.innerHTML = "\u5355\u51FB\u4EE5\u786E\u8BA4 (1)";
                  setTimeout(function() {
                    node.firstChild.innerHTML = "\u6E05\u9664\u8FDB\u5EA6";
                    delete node._clearing;
                  }, 1e3);
                }, 1e3);
              }, 1e3);
            },
            clear: true,
            frequent: true
          },
          // chess_treasure:{
          // 	name:'战场机关',
          // 	init:'0',
          // 	frequent:true,
          // 	item:{
          // 		'0':'关闭',
          // 		'0.1':'较少出现',
          // 		'0.2':'偶尔出现',
          // 		'0.333':'时常出现',
          // 		'0.5':'频繁出现',
          // 	}
          // },
          chess_obstacle: {
            name: "\u968F\u673A\u8DEF\u969C",
            init: "0.2",
            item: {
              0: "\u5173\u95ED",
              0.2: "\u5C11\u91CF",
              0.333: "\u4E2D\u91CF",
              0.5: "\u5927\u91CF"
            },
            frequent: true
          },
          show_range: {
            name: "\u663E\u793A\u5361\u724C\u8303\u56F4",
            init: true
          },
          show_distance: {
            name: "\u663E\u793A\u8DDD\u79BB",
            init: true
          },
          chess_character: {
            name: "\u6218\u68CB\u6B66\u5C06",
            init: true,
            frequent: true
          },
          chess_card: {
            name: "\u6218\u68CB\u5361\u724C",
            init: true,
            frequent: true
          },
          free_choose: {
            name: "\u81EA\u7531\u9009\u5C06",
            init: true,
            onclick(bool) {
              game.saveConfig("free_choose", bool, this._link.config.mode);
              if (get.mode() != this._link.config.mode || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat2 && get.config("free_choose")) {
                ui.create.cheat2();
              } else if (ui.cheat2 && !get.config("free_choose")) {
                ui.cheat2.close();
                delete ui.cheat2;
              }
            }
          },
          change_choice: {
            name: "\u5F00\u542F\u6362\u5C06\u5361",
            init: true,
            onclick(bool) {
              game.saveConfig("change_choice", bool, this._link.config.mode);
              if (!_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat && get.config("change_choice")) {
                ui.create.cheat();
              } else if (ui.cheat && !get.config("change_choice")) {
                ui.cheat.close();
                delete ui.cheat;
              }
            }
          },
          chessscroll_speed: {
            name: "\u8FB9\u7F18\u6EDA\u52A8\u901F\u5EA6",
            init: "20",
            intro: "\u9F20\u6807\u79FB\u81F3\u5C4F\u5E55\u8FB9\u7F18\u65F6\u81EA\u52A8\u6EDA\u5C4F",
            item: {
              0: "\u4E0D\u6EDA\u52A8",
              10: "10\u683C/\u79D2",
              20: "20\u683C/\u79D2",
              30: "30\u683C/\u79D2"
            }
          }
        }
      },
      tafang: {
        name: "\u5854\u9632",
        config: {
          tafang_turn: {
            name: "\u6E38\u620F\u80DC\u5229",
            init: "10",
            frequent: true,
            item: {
              10: "\u5341\u56DE\u5408",
              20: "\u4E8C\u5341\u56DE\u5408",
              30: "\u4E09\u5341\u56DE\u5408",
              1e3: "\u65E0\u9650"
            }
          },
          // tafang_size:{
          // 	name:'战场大小',
          // 	init:'9',
          // 	frequent:true,
          // 	item:{
          // 		'6':'小',
          // 		'9':'中',
          // 		'12':'大',
          // 	}
          // },
          tafang_difficulty: {
            name: "\u6218\u6597\u96BE\u5EA6",
            init: "2",
            frequent: true,
            item: {
              1: "\u7B80\u5355",
              2: "\u666E\u901A",
              3: "\u56F0\u96BE"
            }
          },
          show_range: {
            name: "\u663E\u793A\u5361\u724C\u8303\u56F4",
            init: true
          },
          show_distance: {
            name: "\u663E\u793A\u8DDD\u79BB",
            init: true
          },
          chessscroll_speed: {
            name: "\u8FB9\u7F18\u6EDA\u52A8\u901F\u5EA6",
            intro: "\u9F20\u6807\u79FB\u81F3\u5C4F\u5E55\u8FB9\u7F18\u65F6\u81EA\u52A8\u6EDA\u5C4F",
            init: "20",
            item: {
              0: "\u4E0D\u6EDA\u52A8",
              10: "10\u683C/\u79D2",
              20: "20\u683C/\u79D2",
              30: "30\u683C/\u79D2"
            }
          }
        }
      },
      brawl: {
        name: "\u4E71\u6597",
        config: {
          huanhuazhizhan: {
            name: "\u5E7B\u5316\u4E4B\u6218",
            init: true,
            frequent: true
          },
          new_huanhuazhizhan: {
            name: "\u5E7B\u5316\u4E09\u56FD",
            init: true,
            frequent: true
          },
          duzhansanguo: {
            name: "\u6BD2\u6218\u4E09\u56FD",
            init: true,
            frequent: true
          },
          daozhiyueying: {
            name: "\u5BFC\u5E08\u6708\u82F1",
            init: true,
            frequent: true
          },
          weiwoduzun: {
            name: "\u552F\u6211\u72EC\u5C0A",
            init: true,
            frequent: true
          },
          tongxingzhizheng: {
            name: "\u540C\u59D3\u4E4B\u4E89",
            init: true,
            frequent: true
          },
          jiazuzhizheng: {
            name: "\u5BB6\u65CF\u4E4B\u4E89",
            init: true,
            frequent: true
          },
          tongqueduopao: {
            name: "\u94DC\u96C0\u593A\u888D",
            init: true,
            frequent: true
          },
          tongjiangmoshi: {
            name: "\u540C\u5C06\u6A21\u5F0F",
            init: true,
            frequent: true
          },
          baiyidujiang: {
            name: "\u767D\u8863\u6E21\u6C5F",
            init: true,
            frequent: true
          },
          qianlidanji: {
            name: "\u5343\u91CC\u5355\u9A91",
            init: true,
            frequent: true
          },
          liangjunduilei: {
            name: "\u4E24\u519B\u5BF9\u5792",
            init: true,
            frequent: true
          },
          scene: {
            name: "\u521B\u5EFA\u573A\u666F",
            init: true,
            frequent: true
          }
        }
      },
      stone: {
        name: "\u7089\u77F3",
        config: {
          // update:function(config,map){
          // 	if(config.stone_mode=='deck'){
          // 		// map.deck_length.show();
          // 		// map.deck_repeat.show();
          // 		map.random_length.hide();
          // 		map.skill_bar.show();
          // 	}
          // 	else{
          // 		// map.deck_length.hide();
          // 		// map.deck_repeat.hide();
          // 		map.random_length.show();
          // 		map.skill_bar.hide();
          // 	}
          // },
          // stone_mode:{
          // 	name:'游戏模式',
          // 	init:'deck',
          // 	item:{
          // 		deck:'构筑',
          // 		random:'随机'
          // 	},
          // 	restart:true,
          // 	frequent:true,
          // },
          // deck_length:{
          // 	name:'卡组长度',
          // 	init:'30',
          // 	item:{
          // 		'30':'30张',
          // 		'50':'50张',
          // 		'80':'80张',
          // 	},
          // 	frequent:true,
          // },
          // deck_repeat:{
          // 	name:'重复卡牌',
          // 	init:'2',
          // 	item:{
          // 		'2':'2张',
          // 		'3':'3张',
          // 		'5':'5张',
          // 		'80':'无限',
          // 	},
          // 	frequent:true,
          // },
          // random_length:{
          // 	name:'随从牌数量',
          // 	init:'1/80',
          // 	item:{
          // 		'1/120':'少',
          // 		'1/80':'中',
          // 		'1/50':'多',
          // 	},
          // 	frequent:true,
          // },
          battle_number: {
            name: "\u51FA\u573A\u4EBA\u6570",
            init: "1",
            frequent: true,
            item: {
              1: "\u4E00\u4EBA",
              2: "\u4E24\u4EBA",
              3: "\u4E09\u4EBA",
              4: "\u56DB\u4EBA",
              6: "\u516D\u4EBA",
              8: "\u516B\u4EBA",
              10: "\u5341\u4EBA"
            },
            onclick(num) {
              game.saveConfig("battle_number", num, this._link.config.mode);
              if (_status.connectMode) {
                return;
              }
              if (!_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (_status.event.getParent().changeDialog) {
                _status.event.getParent().changeDialog();
              }
            }
          },
          mana_mode: {
            name: "\u884C\u52A8\u503C\u53D8\u5316",
            init: "inc",
            item: {
              inf: "\u6DA8\u843D",
              inc: "\u9012\u589E"
            },
            frequent: true
          },
          skill_bar: {
            name: "\u6012\u6C14\u503C",
            init: true,
            frequent: true,
            restart: true
          },
          double_character: {
            name: "\u53CC\u5C06\u6A21\u5F0F",
            init: false,
            frequent: true,
            restart: function() {
              return _status.event.getParent().name != "chooseCharacter" || _status.event.name != "chooseButton";
            }
          },
          free_choose: {
            name: "\u81EA\u7531\u9009\u5C06",
            init: true,
            onclick(bool) {
              game.saveConfig("free_choose", bool, this._link.config.mode);
              if (_status.connectMode) {
                return;
              }
              if (get.mode() != this._link.config.mode || !_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat2 && get.config("free_choose")) {
                ui.create.cheat2();
              } else if (ui.cheat2 && !get.config("free_choose")) {
                ui.cheat2.close();
                delete ui.cheat2;
              }
            }
          },
          change_choice: {
            name: "\u5F00\u542F\u6362\u5C06\u5361",
            init: true,
            onclick(bool) {
              game.saveConfig("change_choice", bool, this._link.config.mode);
              if (_status.connectMode) {
                return;
              }
              if (!_status.event.getParent().showConfig && !_status.event.showConfig) {
                return;
              }
              if (!ui.cheat && get.config("change_choice")) {
                ui.create.cheat();
              } else if (ui.cheat && !get.config("change_choice")) {
                ui.cheat.close();
                delete ui.cheat;
              }
            }
          }
        }
      }
    });
    __publicField(this, "status", {
      running: false,
      canvas: false,
      time: 0,
      reload: 0,
      delayed: 0,
      frameId: 0,
      videoId: 0,
      globalId: 0
    });
    __publicField(this, "help", help);
    __publicField(this, "fs", new FileSystem(new DefaultFileSystemAdapter()));
    __publicField(this, "path", {});
    __publicField(this, "init", new LibInit());
    __publicField(this, "cheat", {
      /**
       * 将游戏内部的对象暴露到全局中
       *
       * lib.cheat, game, ui, get, ai, lib, _status
       */
      i() {
        window.cheat = lib.cheat;
        window.game = game;
        window.ui = ui;
        window.get = get;
        window.nonameAI = ai;
        window.lib = lib;
        window._status = _status;
      },
      /**
       * 自己的下家(如果下家是主公身份则是下家的下家)立即死亡
       */
      dy() {
        let next = game.me.next;
        for (let i = 0; i < 10; i++) {
          if (next.identity != "zhu") {
            break;
          }
          next = next.next;
        }
        next.die();
      },
      /**
       * 在控制台输出每个扩展文件夹内的所有文件
       *
       * 需要node环境
       *
       * @param  { ...string } args 只需要显示的文件夹首字符
       */
      x(...args) {
        const gl = function(dir, callback) {
          const files = [], folders = [];
          dir = lib.node.path.join(__dirname, "extension", dir);
          lib.node.fs.promises.readdir(dir).then((filelist) => {
            for (let i = 0; i < filelist.length; i++) {
              if (filelist[i][0] != "." && filelist[i][0] != "_") {
                if (lib.node.fs.statSync(dir + "/" + filelist[i]).isDirectory()) {
                  folders.push(filelist[i]);
                } else {
                  files.push(filelist[i]);
                }
              }
            }
            callback(folders, files);
          }).catch((e) => {
            throw e;
          });
        };
        for (let i = 0; i < args.length; i++) {
          args[i] = args[i][0];
        }
        gl("", function(list) {
          if (args.length) {
            for (let i = 0; i < list.length; i++) {
              if (!args.includes(list[i][0])) {
                list.splice(i--, 1);
              }
            }
          }
          if (list.length) {
            for (let i = 0; i < list.length; i++) {
              let str = list[i];
              gl(str, function(folders, files) {
                if (files.length > 1) {
                  for (let j = 0; j < files.length; j++) {
                    if (typeof files[i] == "string" && files[i].includes("extension.js")) {
                      files.splice(j--, 1);
                    } else {
                      if (j % 5 == 0) {
                        str += "\n			";
                      }
                      str += '"' + files[j] + '",';
                    }
                  }
                  console.log(str.slice(0, str.length - 1));
                  game.print(str.slice(0, str.length - 1));
                }
              });
            }
          }
        });
      },
      /**
       * 游戏设置变更为固定数据(不更改扩展设置)
       */
      cfg() {
        const mode = lib.config.all.mode.slice(0);
        mode.remove("connect");
        mode.remove("brawl");
        const banned = [
          "shen_guanyu",
          "shen_caocao",
          "caopi",
          "re_daqiao",
          "caorui",
          "daqiao",
          "lingcao",
          "liuzan",
          "lusu",
          "luxun",
          "yanwen",
          "zhouyu",
          "ns_wangyue",
          "gw_yenaifa",
          "old_caozhen",
          "swd_jiangziya",
          "xuhuang",
          "maliang",
          "guojia",
          "simayi",
          "swd_kangnalishi",
          "hs_siwangzhiyi",
          "hs_nozdormu",
          "old_zhuzhi"
        ];
        const bannedcards = ["zengbin"];
        const favs = [
          "hs_tuoqi",
          "hs_siwangxianzhi",
          "hs_xukongzhiying",
          "hs_hsjiasha",
          "gjqt_xieyi",
          "gjqt_yunwuyue",
          "gjqt_beiluo",
          "gjqt_cenying",
          "shen_lvmeng",
          "shen_zhaoyun",
          "shen_zhugeliang",
          "ow_ana",
          "chenlin",
          "ns_guanlu",
          "hs_guldan",
          "swd_guyue",
          "pal_jiangyunfan",
          "mtg_jiesi",
          "swd_lanyin",
          "pal_liumengli",
          "swd_muyun",
          "pal_nangonghuang",
          "swd_muyue",
          "pal_murongziying",
          "swd_qiner",
          "pal_shenqishuang",
          "hs_taisi",
          "wangji",
          "pal_xingxuan",
          "xunyou",
          "hs_yelise",
          "pal_yuejinzhao",
          "pal_yueqi",
          "gjqt_yuewuyi",
          "swd_yuxiaoxue",
          "ow_zhaliya",
          "zhangchunhua",
          "hs_zhihuanhua",
          "swd_zhiyin",
          "old_zhonghui",
          "gjqt_bailitusu",
          "hs_barnes",
          "ow_dva",
          "swd_hengai",
          "pal_jushifang",
          "hs_kazhakusi",
          "hs_lafamu",
          "ow_liekong",
          "hs_lreno",
          "pal_mingxiu",
          "swd_murongshi",
          "gw_oudimu",
          "gjqt_ouyangshaogong",
          "hs_pyros",
          "qinmi",
          "gw_sanhanya",
          "hs_selajin",
          "swd_shuwaner",
          "swd_situqiang",
          "hs_xialikeer",
          "pal_xuejian",
          "swd_yuchiyanhong",
          "swd_yuwentuo",
          "swd_zhaoyun",
          "zhugeliang",
          "gw_aigeleisi",
          "gw_aimin",
          "gjqt_aruan",
          "hs_aya",
          "swd_cheyun",
          "swd_chenjingchou",
          "gw_diandian",
          "swd_huzhongxian",
          "hs_jinglinglong",
          "hs_kaituozhe",
          "hs_kalimosi",
          "gw_linjing",
          "ow_luxiao",
          "re_luxun",
          "hs_morgl",
          "swd_sikongyu",
          "hs_sthrall",
          "sunquan",
          "sunshangxiang",
          "gw_yioufeisisp",
          "gw_yisilinni",
          "hs_yogg",
          "hs_ysera",
          "pal_yuntianhe",
          "zhugejin",
          "zhugeke",
          "gw_zhuoertan",
          "hs_anduin",
          "swd_anka",
          "ow_banzang",
          "ow_chanyata",
          "diaochan",
          "swd_duguningke",
          "sp_diaochan",
          "hetaihou",
          "ns_huamulan",
          "swd_huanglei",
          "swd_huanyuanzhi",
          "re_huatuo",
          "gw_huoge",
          "pal_jiangcheng",
          "yj_jushou",
          "swd_kendi",
          "yxs_libai",
          "mtg_lilianna",
          "xin_liru",
          "liuxie",
          "pal_lixiaoyao",
          "pal_longkui",
          "ns_nanhua",
          "swd_qi",
          "swd_septem",
          "gw_shasixiwusi",
          "ow_tianshi",
          "swd_weida",
          "gjqt_xiayize",
          "swd_xiyan",
          "hs_xsylvanas",
          "hs_yelinlonghou",
          "ow_yuanshi",
          "zuoci"
        ];
        const vintage = [
          "tianjian",
          "shuiyun",
          "zhuyue",
          "zhimeng",
          "poyun",
          "qianfang",
          "xfenxin",
          "danqing",
          "ywuhun",
          "tianwu",
          "xuelu",
          "shahun",
          "yuling",
          "duhun",
          "liaoyuan",
          "touxi",
          "wangchen",
          "poyue",
          "kunlunjing",
          "huanhun",
          "yunchou",
          "tuzhen",
          "cyqiaoxie",
          "mufeng",
          "duanyi",
          "guozao",
          "yaotong",
          "pozhen",
          "tanlin",
          "susheng",
          "jikong",
          "shouyin",
          "jilve",
          "hxunzhi",
          "huodan",
          "shanxian",
          "ziyu",
          "kuoyin",
          "feiren",
          "zihui",
          "jidong",
          "baoxue",
          "aqianghua",
          "maoding",
          "bfengshi",
          "zhongdun",
          "pingzhang",
          "maichong",
          "guozai",
          "jingxiang",
          "yuelu",
          "liechao",
          "fengnu",
          "hanshuang",
          "enze",
          "malymowang",
          "xshixin",
          "qingzun"
        ];
        const favmodes = ["versus|three", "versus|four", "versus|two", "chess|combat"];
        for (let i = 0; i < mode.length; i++) {
          game.saveConfig(mode[i] + "_banned", banned);
          game.saveConfig(mode[i] + "_bannedcards", bannedcards);
        }
        const characters = lib.config.all.characters.slice(0);
        characters.remove("standard");
        characters.remove("old");
        game.saveConfig("favouriteCharacter", favs);
        game.saveConfig("favouriteMode", favmodes);
        game.saveConfig("theme", "simple");
        game.saveConfig("player_border", "slim");
        game.saveConfig("cards", lib.config.all.cards);
        game.saveConfig("characters", characters);
        game.saveConfig("change_skin", false);
        game.saveConfig("show_splash", "off");
        game.saveConfig("show_favourite", false);
        game.saveConfig("animation", false);
        game.saveConfig("hover_all", false);
        game.saveConfig("asset_version", "v1.9");
        game.saveConfig("plays", ["cardpile"]);
        game.saveConfig("skip_shan", false);
        game.saveConfig("tao_enemy", true);
        game.saveConfig("layout", "long2");
        game.saveConfig("hp_style", "ol");
        game.saveConfig("background_music", "music_off");
        game.saveConfig("background_audio", false);
        game.saveConfig("background_speak", false);
        game.saveConfig("show_volumn", false);
        game.saveConfig("show_replay", true);
        game.saveConfig("autostyle", true);
        game.saveConfig("debug", true);
        game.saveConfig("dev", true);
        if (!lib.device) {
          game.saveConfig("sync_speed", false);
        }
        game.reload();
      },
      /**
       * 移除旁观时的手牌暗置效果
       */
      o() {
        ui.arena.classList.remove("observe");
      },
      /**
       * 向牌堆顶添加牌(即创建一些卡牌添加到牌堆里)
       * @param  { ...string } list 卡牌名称数字
       */
      pt(...list) {
        while (list.length) {
          const card = lib.cheat.gn(list.pop());
          if (card) {
            ui.cardPile.insertBefore(card, ui.cardPile.firstChild);
          }
        }
      },
      /**
       * 将卡牌的样式在simple和default之间切换
       *
       * 有参数时改为获得指定的牌
       *
       * @param { ...string } args
       */
      q(...args) {
        if (args.length == 0) {
          if (ui.css.card_style) {
            ui.css.card_style.remove();
          }
          if (lib.config.card_style != "simple") {
            lib.config.card_style = "simple";
            ui.css.card_style = lib.init.css(lib.assetURL + "theme/style/card", "simple");
          } else {
            lib.config.card_style = "default";
            ui.css.card_style = lib.init.css(lib.assetURL + "theme/style/card", "default");
          }
        } else {
          for (let i = 0; i < args.length; i++) {
            lib.cheat.g(args[i]);
          }
        }
        ui.arena.classList.remove("selecting");
        ui.arena.classList.remove("tempnoe");
      },
      /**
       * 替换皮肤
       * @param { string } name 武将名称
       * @param { number | true } [i] 指定game.players的第几个元素，不填指定为自己的下家。为true时切换玩家布局
       * @param { string } [skin] 皮肤id
       */
      p(name2, i, skin) {
        const list = ["swd", "hs", "pal", "gjqt", "ow", "gw"];
        if (!lib.character[name2]) {
          for (let j = 0; j < list.length; j++) {
            if (lib.character[list[j] + "_" + name2]) {
              name2 = list[j] + "_" + name2;
              break;
            }
          }
        }
        let target;
        if (typeof i == "number") {
          target = game.players[i];
        } else {
          target = game.me.next;
        }
        if (!lib.character[name2]) {
          target.node.avatar.setBackground(name2, "character");
          target.node.avatar.show();
        } else {
          target.init(name2);
        }
        if (skin) {
          lib.config.skin[name2] = skin - 1;
          ui.click.skin(target.node.avatar, name2);
        }
        if (i === true) {
          if (lib.config.layout == "long2") {
            lib.init.layout("mobile");
          } else {
            lib.init.layout("long2");
          }
        }
      },
      /**
       * @overload
       * @description 不传参数默认装备麒麟弓，八卦阵，的卢，赤兔，木牛
       * @returns { void }
       */
      /**
       * @overload
       * @description 指定的玩家或自己装备指定的牌
       * @param  {...Player | string} args 玩家或卡牌名
       * @returns { void }
       */
      e(...args) {
        let cards = [];
        let target;
        for (let i = 0; i < arguments.length; i++) {
          if (get.itemtype(arguments[i]) == "player") {
            target = arguments[i];
          } else {
            cards.push(game.createCard(arguments[i]));
          }
        }
        if (!cards.length) {
          cards.push(game.createCard("qilin"));
          cards.push(game.createCard("bagua"));
          cards.push(game.createCard("dilu"));
          cards.push(game.createCard("chitu"));
          cards.push(game.createCard("muniu"));
        }
        target = target || game.me;
        for (let i = 0; i < cards.length; i++) {
          const card = target.getEquip(cards[i]);
          if (card) {
            card.discard();
            target.removeEquipTrigger(card);
          }
          target.$equip(cards[i]);
        }
      },
      /**
       * 检测当前游戏开启的武将数，卡堆的数量分布情况
       */
      c() {
        const log = function(...args) {
          console.log(...args);
          game.print(...args);
        };
        (function() {
          let a = 0, b = 0, c = 0, d = 0, e = 0, f = 0, g = 0;
          let sa = 0, sb = 0, sc = 0, sd = 0, se = 0, sf = 0, sg = 0;
          for (let i in lib.character) {
            switch (lib.character[i][1]) {
              case "wei":
                a++;
                if (lib.config.banned.includes(i)) {
                  sa++;
                }
                break;
              case "shu":
                b++;
                if (lib.config.banned.includes(i)) {
                  sb++;
                }
                break;
              case "wu":
                c++;
                if (lib.config.banned.includes(i)) {
                  sc++;
                }
                break;
              case "qun":
                d++;
                if (lib.config.banned.includes(i)) {
                  sd++;
                }
                break;
              case "jin":
                g++;
                if (lib.config.banned.includes(i)) {
                  sg++;
                }
                break;
              case "western":
                e++;
                if (lib.config.banned.includes(i)) {
                  se++;
                }
                break;
              case "key":
                f++;
                if (lib.config.banned.includes(i)) {
                  sf++;
                }
                break;
            }
          }
          log("\u9B4F\uFF1A" + (a - sa) + "/" + a);
          log("\u8700\uFF1A" + (b - sb) + "/" + b);
          log("\u5434\uFF1A" + (c - sc) + "/" + c);
          log("\u7FA4\uFF1A" + (d - sd) + "/" + d);
          log("\u664B\uFF1A" + (g - sg) + "/" + g);
          log("\u897F\uFF1A" + (e - se) + "/" + e);
          log("\u952E\uFF1A" + (f - sf) + "/" + f);
          log("\u5DF2\u542F\u7528\uFF1A" + (a + b + c + d + e + f - (sa + sb + sc + sd + se + sf)) + "/" + (a + b + c + d + e + f));
        })();
        (function() {
          let a = 0, b = 0, c = 0, d = 0;
          let aa = 0, bb = 0, cc = 0, dd = 0;
          let sa = 0, sb = 0, sc = 0, sd = 0;
          let sha = 0, shan = 0, tao = 0, jiu = 0, wuxie = 0, heisha = 0, hongsha = 0;
          let num = {
            1: 0,
            2: 0,
            3: 0,
            4: 0,
            5: 0,
            6: 0,
            7: 0,
            8: 0,
            9: 0,
            10: 0,
            11: 0,
            12: 0,
            13: 0
          };
          for (let i in lib.card) {
            if (get.objtype(lib.card[i]) == "object" && lib.translate[i + "_info"]) {
              switch (lib.card[i].type) {
                case "basic":
                  a++;
                  break;
                case "trick":
                  b++;
                  break;
                case "equip":
                  c++;
                  break;
                default:
                  d++;
                  break;
              }
            }
          }
          for (let i = 0; i < lib.card.list.length; i++) {
            if (typeof lib.card[lib.card.list[i][2]] == "object") {
              switch (lib.card[lib.card.list[i][2]].type) {
                case "basic":
                  aa++;
                  break;
                case "trick":
                case "delay":
                  bb++;
                  break;
                case "equip":
                  cc++;
                  break;
                default:
                  dd++;
                  break;
              }
              switch (lib.card.list[i][0]) {
                case "heart":
                  sa++;
                  break;
                case "diamond":
                  sb++;
                  break;
                case "club":
                  sc++;
                  break;
                case "spade":
                  sd++;
                  break;
              }
              if (lib.card.list[i][2] == "sha") {
                sha++;
                if (lib.card.list[i][0] == "club" || lib.card.list[i][0] == "spade") {
                  heisha++;
                } else {
                  hongsha++;
                }
              }
              if (lib.card.list[i][2] == "shan") {
                shan++;
              }
              if (lib.card.list[i][2] == "tao") {
                tao++;
              }
              if (lib.card.list[i][2] == "jiu") {
                jiu++;
              }
              if (lib.card.list[i][2] == "wuxie") {
                wuxie++;
              }
              num[lib.card.list[i][1]]++;
            }
          }
          let str = "\u57FA\u672C\u724C" + aa + "\uFF1B \u9526\u56CA\u724C" + bb + "\uFF1B \u88C5\u5907\u724C" + cc + "\uFF1B \u5176\u5B83\u724C" + dd;
          log(str);
          str = "\u7EA2\u6843\u724C" + sa + "\uFF1B \u65B9\u7247\u724C" + sb + "\uFF1B \u6885\u82B1\u724C" + sc + "\uFF1B \u9ED1\u6843\u724C" + sd;
          log(str);
          str = "\u6740" + sha + "\uFF1B \u9ED1\u6740" + heisha + "\uFF1B \u7EA2\u6740" + hongsha + "\uFF1B \u95EA" + shan + "\uFF1B \u6843" + tao + "\uFF1B \u9152" + jiu + "\uFF1B \u65E0\u61C8" + wuxie;
          log(str);
          if (arguments[1]) {
            for (let i = 1; i <= 13; i++) {
              if (i < 10) {
                log(i + " ", num[i]);
              } else {
                log(i, num[i]);
              }
            }
          }
          let arr = [];
          for (let i = 1; i <= 13; i++) {
            arr.push(num[i]);
          }
          log(a + b + c + d + "/" + (aa + bb + cc + dd), ...arr);
        })();
      },
      /**
       * 显示场上所有的角色的身份
       */
      id() {
        game.showIdentity();
      },
      /**
       * 替换dialog中待选择的卡牌(或其他东西)对应的真实卡牌(或其他东西)
       * ```js
       * // 在神吕蒙涉猎时使用:
       * // 涉猎如果选择l第一张牌，那你获得的是你创造的这张杀
       * lib.cheat.b(game.createCard('sha'));
       * ```
       */
      b(...args) {
        if (!ui.dialog || !ui.dialog.buttons) {
          return;
        }
        for (let i = 0; i < Math.min(args.length, ui.dialog.buttons.length); i++) {
          ui.dialog.buttons[i].link = args[i];
        }
      },
      /**
       * 炉石模式可用，使用'spell_yexinglanghun'卡牌
       * @param { boolean } [me] 决定是自己还是对手使用'spell_yexinglanghun'卡牌
       */
      uy(me) {
        if (me) {
          game.me.useCard({ name: "spell_yexinglanghun" }, game.me);
        } else {
          const enemy = game.me.getEnemy();
          enemy.useCard({ name: "spell_yexinglanghun" }, enemy);
        }
      },
      /**
       * 炉石模式可用，使用`spell_${name}`卡牌
       * @param { string } [name]
       * @param { boolean } [act]
       */
      gs(name2 = "yexinglanghun", act) {
        const card = game.createCard("spell_" + name2);
        game.me.node.handcards1.appendChild(card);
        if (!act) {
          game.me.actused = -99;
        }
        ui.updatehl();
        delete _status.event._buttonChoice;
        delete _status.event._cardChoice;
        delete _status.event._targetChoice;
        delete _status.event._skillChoice;
        setTimeout(game.check, 300);
      },
      /**
       * 炉石模式可用，获得`stone_${name}_stonecharacter`卡牌
       * @param { string } [name]
       * @param { boolean } [act]
       */
      gc(name2 = "falifulong", act) {
        var card = game.createCard("stone_" + name2 + "_stonecharacter");
        game.me.node.handcards1.appendChild(card);
        if (!act) {
          game.me.actused = -99;
        }
        ui.updatehl();
        delete _status.event._buttonChoice;
        delete _status.event._cardChoice;
        delete _status.event._targetChoice;
        delete _status.event._skillChoice;
        setTimeout(game.check, 300);
      },
      /**
       * 进入/关闭快速自动测试模式(游戏速度最快)，只有游戏记录界面
       * @param { boolean | string } [bool]
       */
      a(bool) {
        if (lib.config.test_game) {
          game.saveConfig("test_game");
        } else {
          if (bool) {
            if (typeof bool === "string") {
              game.saveConfig("test_game", bool);
            } else {
              game.saveConfig("test_game", "_");
            }
          } else {
            game.saveConfig("test_game", true);
          }
        }
        game.reload();
      },
      /**
       * 临时去掉“自动测试模式”带来的css效果，
       *
       * 如果要彻底关闭，需要再执行一次lib.cheat.a
       */
      as() {
        ui.window.classList.remove("testing");
        const bg = ui.window.querySelector(".pausedbg");
        if (bg) {
          bg.remove();
        }
      },
      /**
       * 装备麒麟弓，并且下家玩家对你发动借刀杀人,杀你的上家
       */
      uj() {
        lib.cheat.e("qilin");
        game.me.next.useCard({ name: "jiedao" }, [game.me, game.me.previous]);
      },
      /**
       * 下家对你使用一张牌
       * @param  {...Player | Player[] | string | VCard } args
       *
       * @example
       * ```js
       * // 传入player是卡牌的使用者
       * // 传入player数组是卡牌的目标(没有则目标是game.me)
       * // 传入字符串设置卡牌名称
       * // 传入Vcard对象设置卡牌更具体的卡牌信息
       * lib.cheat.u(player1, 'sha', [player2, player3]);
       * ```
       */
      u(...args) {
        let card = new lib.element.VCard({ name: "sha" }), source = game.me.next, targets = [];
        for (let i = 0; i < args.length; i++) {
          if (get.itemtype(args[i]) == "player") {
            source = args[i];
          } else if (Array.isArray(args[i])) {
            targets = args[i];
          } else if (args instanceof lib.element.VCard) {
            card = args[i];
          } else if (typeof args[i] == "object" && args[i] != null && args[i].name) {
            console.warn("lib.cheat.u: \u4EE5\u666E\u901Aobj\u5F62\u5F0F\u4F20\u5165\u7684\u7C7B\u5361\u724C\u5F62\u5F0F\u5DF2\u7ECF\u5E9F\u5F03");
            card = new lib.element.VCard(args[i]);
          } else if (typeof args[i] == "string") {
            card = new lib.element.VCard({ name: args[i] });
          }
        }
        if (!targets.length) {
          targets.push(game.me);
        }
        source.useCard(game.createCard(card.name, card.suit, card.number, card.nature), targets);
      },
      /**
       * 输出每个强度的武将数量、每个武将包的每个强度的武将数量、每个武将对应的id和翻译
       * @param { boolean } [bool] 为false不输出无名杀自带的武将id和翻译
       */
      r(bool) {
        const log = function(...args) {
          console.log(...args);
          game.print(...args);
        };
        let list = ["s", "ap", "a", "am", "bp", "b", "bm", "c", "d"];
        let str = "";
        for (let i = 0; i < list.length; i++) {
          if (str) {
            str += " \u3001 ";
          }
          str += list[i] + "-" + lib.rank[list[i]].length;
        }
        log(str);
        for (let i in lib.characterPack) {
          if (!bool && lib.config.all.sgscharacters.includes(i)) {
            continue;
          }
          let map = {};
          let str2 = "";
          for (let j in lib.characterPack[i]) {
            let rank = get.rank(j);
            if (!map[rank]) {
              map[rank] = 1;
            } else {
              map[rank]++;
            }
          }
          for (let j = 0; j < list.length; j++) {
            if (map[list[j]]) {
              if (str2) {
                str2 += " \u3001 ";
              }
              str2 += list[j] + "-" + map[list[j]];
            }
          }
          if (str2) {
            log(lib.translate[i + "_character_config"] + "\uFF1A" + str2);
          }
        }
        let list2 = lib.rank.s.concat(lib.rank.ap).concat(lib.rank.a).concat(lib.rank.am).concat(lib.rank.bp).concat(lib.rank.b).concat(lib.rank.bm).concat(lib.rank.c).concat(lib.rank.d);
        Object.keys(lib.character).forEach((key) => {
          if (!lib.config.forbidai.includes(key) && !key.startsWith("boss_") && !key.startsWith("tafang_") && !list2.includes(key)) {
            log(get.translation(key), key);
          }
        });
      },
      /**
       * 打印目标玩家的手牌
       * @param { Player } player
       */
      h(player) {
        console.log(get.translation(player.getCards("h")));
      },
      /**
       * 给自己立刻添加手牌
       *
       * @example
       * ```js
       * // 获得3张杀和1张闪
       * lib.cheat.g('sha', 3, 'shan', 1)
       * ```
       */
      g(...args) {
        for (let i = 0; i < args.length; i++) {
          if (i > 0 && typeof args[i] == "number") {
            for (let j = 0; j < args[i] - 1; j++) {
              lib.cheat.gx(args[i - 1]);
            }
          } else {
            lib.cheat.gx(args[i]);
          }
        }
      },
      /**
       * 立即获得指定类型的牌各一张
       *
       * 会添加到不属于当前模式的牌和某些角色专属牌
       *
       * @param { string } type
       */
      ga(type) {
        for (let i in lib.card) {
          if (lib.card[i].type == type || lib.card[i].subtype == type) {
            lib.cheat.g(i);
          }
        }
      },
      /**
       *  给所有玩家立刻添加一张或多张指定的牌
       * @param  {...string} args
       * @example
       * ```js
       * // 给所有玩家立刻添加一张杀和一张闪
       * lib.cheat.gg('sha', 'shan');
       * ```
       */
      gg(...args) {
        game.players.forEach((player) => {
          args.forEach((cardName) => {
            lib.cheat.gx(cardName, player);
          });
        });
      },
      /**
       * 给目标立即添加一张手牌
       * @param { string } name
       * @param { Player } target
       */
      gx(name2, target = game.me) {
        const card = lib.cheat.gn(name2);
        if (!card) {
          return;
        }
        target.node.handcards1.appendChild(card);
        delete _status.event._buttonChoice;
        delete _status.event._cardChoice;
        delete _status.event._targetChoice;
        delete _status.event._skillChoice;
        game.check();
        target.update();
        ui.updatehl();
      },
      /**
       * 创建卡牌
       *
       * 如果lib.card里没有对应卡牌名返回null
       *
       * @param { string } name
       * @returns { Card }
       * @example
       * ```js
       * // 创建一个梅花杀
       * lib.cheat.gn('clubsha');
       * // 创建一个红色杀
       * lib.cheat.gn('redsha');
       * // 创建一个黑色杀
       * lib.cheat.gn('blacksha');
       * // 创建一个火杀
       * lib.cheat.gn('huosha');
       * // 创建一个雷杀
       * lib.cheat.gn('leisha');
       * // 冰杀神杀刺杀没有
       * ```
       */
      gn(name2) {
        let nature = null;
        let suit = null;
        let suits = ["club", "spade", "diamond", "heart"];
        for (let i = 0; i < suits.length; i++) {
          if (name2.startsWith(suits[i])) {
            suit = suits[i];
            name2 = name2.slice(suits[i].length);
            break;
          }
        }
        if (name2.startsWith("red")) {
          name2 = name2.slice(3);
          suit = ["diamond", "heart"].randomGet();
        }
        if (name2.startsWith("black")) {
          name2 = name2.slice(5);
          suit = ["spade", "club"].randomGet();
        }
        if (name2 == "huosha") {
          name2 = "sha";
          nature = "fire";
        } else if (name2 == "leisha") {
          name2 = "sha";
          nature = "thunder";
        }
        if (!lib.card[name2]) {
          return null;
        }
        return game.createCard(name2, suit, null, nature);
      },
      /**
       * 指定的玩家或自己立即获得诸葛连弩，青龙刀，八卦阵，的卢，赤兔，木牛
       * @param { Player } [target]
       */
      ge(target) {
        if (target) {
          lib.cheat.gx("zhuge", target);
          lib.cheat.gx("qinglong", target);
          lib.cheat.gx("bagua", target);
          lib.cheat.gx("dilu", target);
          lib.cheat.gx("chitu", target);
          lib.cheat.gx("muniu", target);
        } else {
          lib.cheat.g("zhuge");
          lib.cheat.g("qinglong");
          lib.cheat.g("bagua");
          lib.cheat.g("dilu");
          lib.cheat.g("chitu");
          lib.cheat.g("muniu");
        }
      },
      /**
       * 自己立即获得闪电，火山，洪水，乐不思蜀，鬼幽结
       */
      gj() {
        lib.cheat.g("shandian");
        lib.cheat.g("huoshan");
        lib.cheat.g("hongshui");
        lib.cheat.g("lebu");
        lib.cheat.g("bingliang");
        lib.cheat.g("guiyoujie");
      },
      /**
       * 自己立即获得所有食物牌各一张
       */
      gf() {
        for (let i in lib.card) {
          if (lib.card[i].type == "food") {
            lib.cheat.g(i);
          }
        }
      },
      /**
       * 自己立刻获取牌堆顶num张牌
       * @param { number } [num]
       * @param { Player } [target]
       */
      d(num = 1, target) {
        const cards = get.cards(num);
        for (let i = 0; i < num; i++) {
          const card = cards[i];
          game.me.node.handcards1.appendChild(card);
          delete _status.event._buttonChoice;
          delete _status.event._cardChoice;
          delete _status.event._targetChoice;
          delete _status.event._skillChoice;
          game.check();
          game.me.update();
          ui.updatehl();
        }
      },
      /**
       * 给自己立刻添加一个或多个技能
       * @param {...string} args 技能名
       */
      s(...args) {
        for (var i = 0; i < args.length; i++) {
          game.me.addSkill(args[i], true);
        }
        delete _status.event._buttonChoice;
        delete _status.event._cardChoice;
        delete _status.event._targetChoice;
        delete _status.event._skillChoice;
        game.check();
      },
      /**
       * 弃置指定位置玩家的所有牌
       *
       * 不传入num默认为弃置所有玩家的所有牌
       *
       * @param { number | Player } [num]
       */
      t(num) {
        if (game.players.includes(num)) {
          num = game.players.indexOf(num);
        }
        if (num == void 0) {
          for (let i = 0; i < game.players.length; i++) {
            lib.cheat.t(i);
          }
          return;
        }
        const player = game.players[num];
        const cards = player.getCards("hej");
        for (let i = 0; i < cards.length; i++) {
          cards[i].discard();
        }
        player.removeEquipTrigger();
        player.update();
      },
      /**
       *  自己以外的其他玩家弃置所有牌
       */
      to() {
        game.players.filter((player) => player != game.me).forEach((_, i) => {
          lib.cheat.t(i);
        });
      },
      /**
       * 弃置自己所有牌
       */
      tm() {
        lib.cheat.t(game.me);
      },
      /**
       * 指定一个目标，弃置所有牌，血量变1，并且自己获得一张"juedou"
       * @param i 从自己开始算起，自己为0，不填默认1，即自己下家
       */
      k(i = 1) {
        game.players[i].hp = 1;
        lib.cheat.t(i);
        lib.cheat.g("juedou");
      },
      /**
       * 重新设置当前的主公的武将牌，且血量上限+1(不论当局人数是否大于3)
       * @param { string } name
       */
      z(name2) {
        switch (name2) {
          case "cc":
            name2 = "re_caocao";
            break;
          case "lb":
            name2 = "re_liubei";
            break;
          case "sq":
            name2 = "sunquan";
            break;
          case "dz":
            name2 = "dongzhuo";
            break;
          case "ys":
            name2 = "re_yuanshao";
            break;
          case "zj":
            name2 = "sp_zhangjiao";
            break;
          case "ls":
            name2 = "liushan";
            break;
          case "sc":
            name2 = "sunce";
            break;
          case "cp":
            name2 = "caopi";
            break;
          case "cr":
            name2 = "caorui";
            break;
          case "sx":
            name2 = "sunxiu";
            break;
          case "lc":
            name2 = "liuchen";
            break;
          case "sh":
            name2 = "sunhao";
            break;
        }
        game.zhu.init(name2);
        game.zhu.maxHp++;
        game.zhu.hp++;
        game.zhu.update();
      }
    });
    __publicField(this, "translate", new Proxy(
      {
        flower: "\u9C9C\u82B1",
        egg: "\u9E21\u86CB",
        wine: "\u9152\u676F",
        shoe: "\u62D6\u978B",
        yuxisx: "\u7389\u73BA",
        jiasuo: "\u67B7\u9501",
        junk: "\u5E73\u51E1",
        common: "\u666E\u901A",
        rare: "\u7CBE\u54C1",
        epic: "\u53F2\u8BD7",
        legend: "\u4F20\u8BF4",
        default: "\u9ED8\u8BA4",
        special: "\u7279\u6B8A",
        zhenfa: "\u9635\u6CD5",
        aozhan: "\u93D6\u6218",
        mode_derivation_card_config: "\u884D\u751F",
        mode_banned_card_config: "\u7981\u5361",
        mode_favourite_character_config: "\u6536\u85CF",
        mode_banned_character_config: "\u7981\u5C06",
        heart: "\u2665\uFE0E",
        diamond: "\u2666\uFE0E",
        spade: "\u2660\uFE0E",
        club: "\u2663\uFE0E",
        none: "\u25C8",
        ghujia: "\u62A4\u7532",
        ghujia_bg: "\u7532",
        heart2: "\u7EA2\u6843",
        diamond2: "\u65B9\u7247",
        spade2: "\u9ED1\u6843",
        club2: "\u6885\u82B1",
        none2: "\u65E0\u8272",
        red: "\u7EA2\u8272",
        black: "\u9ED1\u8272",
        red2: "\u7EA2\u8272",
        black2: "\u9ED1\u8272",
        ok: "\u786E\u5B9A",
        ok2: "\u786E\u5B9A",
        cancel: "\u53D6\u6D88",
        cancel2: "\u53D6\u6D88",
        restart: "\u91CD\u65B0\u5F00\u59CB",
        setting: "\u8BBE\u7F6E",
        start: "\u5F00\u59CB",
        random: "\u968F\u673A",
        _out: "\u65E0\u6548",
        agree: "\u540C\u610F",
        refuse: "\u62D2\u7EDD",
        fire: "\u706B",
        thunder: "\u96F7",
        poison: "\u6BD2",
        kami: "\u795E",
        ice: "\u51B0",
        stab: "\u523A",
        wei: "\u9B4F",
        shu: "\u8700",
        wu: "\u5434",
        qun: "\u7FA4",
        shen: "\u795E",
        devil: "\u9B54",
        western: "\u897F",
        key: "\u952E",
        jin: "\u664B",
        ye: "\u91CE",
        double: "\u53CC",
        wei2: "\u9B4F\u56FD",
        shu2: "\u8700\u56FD",
        wu2: "\u5434\u56FD",
        qun2: "\u7FA4\u96C4",
        shen2: "\u795E\u660E",
        devil2: "\u5165\u9B54",
        western2: "\u897F\u65B9",
        key2: "KEY",
        jin2: "\u664B\u671D",
        ye2: "\u91CE\u5FC3\u5BB6",
        double2: "\u53CC\u52BF\u529B",
        male: "\u7537",
        female: "\u5973",
        mad: "\u6DF7\u4E71",
        mad_bg: "\u75AF",
        draw_card: "\u6478\u724C",
        discard_card: "\u5F03\u724C",
        take_damage: "\u53D7\u4F24\u5BB3",
        reset_character: "\u590D\u539F\u6B66\u5C06\u724C",
        recover_hp: "\u56DE\u590D\u4F53\u529B",
        lose_hp: "\u5931\u53BB\u4F53\u529B",
        get_damage: "\u53D7\u4F24\u5BB3",
        weiColor: "#b0d0e2",
        shuColor: "#ffddb9",
        wuColor: "#b2d9a9",
        qunColor: "#f6f6f6",
        shenColor: "#ffe14c",
        westernColor: "#ffe14c",
        jinColor: "#ffe14c",
        keyColor: "#c9b1fd",
        devilColor: "#9b2234",
        basic: "\u57FA\u672C",
        equip: "\u88C5\u5907",
        trick: "\u9526\u56CA",
        delay: "\u5EF6\u65F6\u9526\u56CA",
        special_delay: "\u6280\u80FD\u673A\u5236",
        character: "\u89D2\u8272",
        revive: "\u590D\u6D3B",
        equip1: "\u6B66\u5668",
        equip2: "\u9632\u5177",
        equip3: "\u9632\u5FA1\u9A6C",
        equip3_4: "\u5750\u9A91",
        equip4: "\u653B\u51FB\u9A6C",
        equip5: "\u5B9D\u7269",
        equip6: "\u7279\u6B8A\u88C5\u5907",
        zero: "\u96F6",
        one: "\u4E00",
        two: "\u4E8C",
        three: "\u4E09",
        four: "\u56DB",
        five: "\u4E94",
        six: "\u516D",
        seven: "\u4E03",
        eight: "\u516B",
        nine: "\u4E5D",
        ten: "\u5341",
        _recasting: "\u91CD\u94F8",
        _lianhuan: "\u8FDE\u73AF",
        _lianhuan2: "\u8FDE\u73AF",
        _kamisha: "\u795E\u6740",
        _icesha: "\u51B0\u6740",
        qianxing: "\u6F5C\u884C",
        mianyi: "\u514D\u75AB",
        fengyin: "\u5C01\u5370",
        baiban: "\u767D\u677F",
        _disableJudge: "\u5224\u5B9A\u533A",
        _rest_return: "\u4F11\u6574",
        xiaowu_emotion: "\u5C0F\u65E0\u8868\u60C5",
        wanglang_emotion: "\u738B\u6717\u8868\u60C5",
        guojia_emotion: "\u90ED\u5609\u8868\u60C5",
        zhenji_emotion: "\u7504\u59EC\u8868\u60C5",
        shibing_emotion: "\u58EB\u5175\u8868\u60C5",
        xiaosha_emotion: "\u5C0F\u6740\u8868\u60C5",
        xiaotao_emotion: "\u5C0F\u6843\u8868\u60C5",
        xiaojiu_emotion: "\u5C0F\u9152\u8868\u60C5",
        xiaokuo_emotion: "\u5C0F\u6269\u8868\u60C5",
        biexiao_emotion: "\u618B\u7B11\u8868\u60C5",
        chaijun_emotion: "\u67F4\u90E1\u8868\u60C5",
        huangdou_emotion: "\u9EC4\u8C46\u8868\u60C5",
        maoshu_emotion: "\u732B\u9F20\u8868\u60C5",
        mobile_emotion: "\u624B\u6740\u8868\u60C5",
        pause: "\u6682\u505C",
        config: "\u9009\u9879",
        auto: "\u6258\u7BA1",
        unknown: "\u672A\u77E5",
        unknown0: "\u4E00\u53F7\u4F4D",
        unknown1: "\u4E8C\u53F7\u4F4D",
        unknown2: "\u4E09\u53F7\u4F4D",
        unknown3: "\u56DB\u53F7\u4F4D",
        unknown4: "\u4E94\u53F7\u4F4D",
        unknown5: "\u516D\u53F7\u4F4D",
        unknown6: "\u4E03\u53F7\u4F4D",
        unknown7: "\u516B\u53F7\u4F4D",
        unknown8: "\u4E5D\u53F7\u4F4D",
        unknown9: "\u5341\u53F7\u4F4D",
        unknown10: "\u5341\u4E00\u53F7\u4F4D",
        unknown11: "\u5341\u4E8C\u53F7\u4F4D",
        feichu_equip1: "\u5DF2\u5E9F\u9664",
        feichu_equip1_info: "\u6B66\u5668\u680F\u5DF2\u5E9F\u9664",
        feichu_equip2: "\u5DF2\u5E9F\u9664",
        feichu_equip2_info: "\u9632\u5177\u680F\u5DF2\u5E9F\u9664",
        feichu_equip3: "\u5DF2\u5E9F\u9664",
        feichu_equip3_info: "\u9632\u5FA1\u5750\u9A91\u680F\u5DF2\u5E9F\u9664",
        feichu_equip4: "\u5DF2\u5E9F\u9664",
        feichu_equip4_info: "\u653B\u51FB\u5750\u9A91\u680F\u5DF2\u5E9F\u9664",
        feichu_equip5: "\u5DF2\u5E9F\u9664",
        feichu_equip5_info: "\u5B9D\u7269\u680F\u5DF2\u5E9F\u9664",
        feichu_equip6: "\u5DF2\u5E9F\u9664",
        feichu_equip6_info: "\u7279\u6B8A\u88C5\u5907\u680F\u5DF2\u5E9F\u9664",
        feichu_equip1_bg: "\u5E9F",
        feichu_equip2_bg: "\u5E9F",
        feichu_equip3_bg: "\u5E9F",
        feichu_equip4_bg: "\u5E9F",
        feichu_equip5_bg: "\u5E9F",
        feichu_equip6_bg: "\u5E9F",
        disable_judge: "\u5DF2\u5E9F\u9664",
        disable_judge_info: "\u5224\u5B9A\u533A\u5DF2\u5E9F\u9664",
        disable_judge_bg: "\u5E9F",
        pss: "\u624B\u52BF",
        pss_paper: "\u5E03",
        pss_scissor: "\u526A\u5200",
        pss_stone: "\u77F3\u5934",
        pss_paper_info: "\u77F3\u5934\u526A\u5200\u5E03\u65F6\u7684\u4E00\u79CD\u624B\u52BF\u3002\u514B\u5236\u77F3\u5934\uFF0C\u4F46\u88AB\u526A\u5200\u514B\u5236\u3002",
        pss_scissor_info: "\u77F3\u5934\u526A\u5200\u5E03\u65F6\u7684\u4E00\u79CD\u624B\u52BF\u3002\u514B\u5236\u5E03\uFF0C\u4F46\u88AB\u77F3\u5934\u514B\u5236\u3002",
        pss_stone_info: "\u77F3\u5934\u526A\u5200\u5E03\u65F6\u7684\u4E00\u79CD\u624B\u52BF\u3002\u514B\u5236\u526A\u5200\uFF0C\u4F46\u88AB\u5E03\u514B\u5236\u3002",
        renku: "\u4EC1\u5E93",
        group_wei: "\u9B4F\u52BF\u529B",
        group_shu: "\u8700\u52BF\u529B",
        group_wu: "\u5434\u52BF\u529B",
        group_qun: "\u7FA4\u52BF\u529B",
        group_key: "\u952E\u52BF\u529B",
        group_jin: "\u664B\u52BF\u529B",
        group_wei_bg: "\u9B4F",
        group_shu_bg: "\u8700",
        group_wu_bg: "\u5434",
        group_qun_bg: "\u7FA4",
        group_key_bg: "\u952E",
        group_jin_bg: "\u664B",
        zhengsu: "\u6574\u8083",
        zhengsu_leijin: "\u64C2\u8FDB",
        zhengsu_bianzhen: "\u53D8\u9635",
        zhengsu_mingzhi: "\u9E23\u6B62",
        zhengsu_leijin_info: "\u56DE\u5408\u5185\u6240\u6709\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u7684\u724C\u70B9\u6570\u9012\u589E\u4E14\u4E0D\u5C11\u4E8E\u4E09\u5F20\u3002",
        zhengsu_bianzhen_info: "\u56DE\u5408\u5185\u6240\u6709\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u7684\u724C\u82B1\u8272\u76F8\u540C\u4E14\u4E0D\u5C11\u4E8E\u4E24\u5F20\u3002",
        zhengsu_mingzhi_info: "\u56DE\u5408\u5185\u6240\u6709\u4E8E\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u7684\u724C\u82B1\u8272\u5747\u4E0D\u76F8\u540C\u4E14\u4E0D\u5C11\u4E8E\u4E24\u5F20\u3002",
        db_atk: "\u7B56\u7565",
        db_atk1: "\u5168\u519B\u51FA\u51FB",
        db_atk2: "\u5206\u5175\u56F4\u57CE",
        db_def: "\u7B56\u7565",
        db_def1: "\u5947\u88AD\u7CAE\u9053",
        db_def2: "\u5F00\u57CE\u8BF1\u654C",
        cooperation_damage: "\u540C\u4EC7",
        cooperation_damage_info: "\u53CC\u65B9\u7D2F\u8BA1\u9020\u6210\u81F3\u5C114\u70B9\u4F24\u5BB3",
        cooperation_draw: "\u5E76\u8FDB",
        cooperation_draw_info: "\u53CC\u65B9\u7D2F\u8BA1\u6478\u81F3\u5C11\u516B\u5F20\u724C",
        cooperation_discard: "\u758F\u8D22",
        cooperation_discard_info: "\u53CC\u65B9\u7D2F\u8BA1\u5F03\u7F6E\u81F3\u5C114\u79CD\u82B1\u8272\u7684\u724C",
        cooperation_use: "\u622E\u529B",
        cooperation_use_info: "\u53CC\u65B9\u7D2F\u8BA1\u4F7F\u7528\u81F3\u5C114\u79CD\u82B1\u8272\u7684\u724C",
        charge: "\u84C4\u529B\u503C",
        expandedSlots: "\u6269\u5C55\u88C5\u5907\u680F",
        stratagem_fury: "\u6012\u6C14",
        _stratagem_add_buff: "\u5F3A\u5316",
        danqi_hufu: "\u864E\u7B26",
        zhanfa: "\u6218\u6CD5",
        zf_common: "\u666E\u901A",
        zf_rare: "\u7A00\u6709",
        zf_epic: "\u53F2\u8BD7",
        zf_legend: "\u4F20\u8BF4",
        assigned_tag: "\u5DF2\u5206\u914D",
        phaseZhunbei: "\u51C6\u5907\u9636\u6BB5",
        phaseJudge: "\u5224\u5B9A\u9636\u6BB5",
        phaseDraw: "\u6478\u724C\u9636\u6BB5",
        phaseUse: "\u51FA\u724C\u9636\u6BB5",
        phaseDiscard: "\u5F03\u724C\u9636\u6BB5",
        phaseJieshu: "\u7ED3\u675F\u9636\u6BB5",
        dongcha: "\u6D1E\u5BDF",
        dongcha_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u968F\u673A\u4E00\u540D\u53CD\u8D3C\u7684\u8EAB\u4EFD\u5BF9\u4F60\u53EF\u89C1\u3002\u2461\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002",
        sheshen: "\u820D\u8EAB",
        sheshen_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4E3B\u516C\u5373\u5C06\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u4EE4\u5176\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D\u4F53\u529B\u81F3X\u70B9\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\uFF0C\u7136\u540E\u5176\u83B7\u5F97\u4F60\u7684\u6240\u6709\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u6B7B\u4EA1\u3002",
        identity_mingcha: "\u660E\u5BDF",
        identity_mingcha_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u67E5\u770B\u4E00\u540D\u89D2\u8272\u7684\u8EAB\u4EFD\u662F\u5426\u4E3A\u53CD\u8D3C\uFF08\u5BF9\u6240\u6709\u73A9\u5BB6\u53EF\u89C1\uFF09\u3002",
        visible_sxrm_connect_tag: "\u8FDE\u63A5\u724C"
      },
      {
        // get(target, prop, receiver) {
        // 	return Reflect.get(target, prop, receiver);
        // },
        // set(target, prop, newValue) {
        // 	if (typeof prop == "string" && typeof newValue == "string") {
        // 		const list = newValue.split("&");
        // 		if (list.length > 1) {
        // 			const newList = list.slice();
        // 			for (let i = 0; i < list.length; i++) {
        // 				const str = list[i];
        // 				const listx = str.split("=");
        // 				if (listx.length == 2) {
        // 					if (listx[0] == "poptip") {
        // 						newList[i] = get.poptip(listx[1]);
        // 					}
        // 				}
        // 			}
        // 			newValue = newList.join("");
        // 		}
        // 	}
        // 	return Reflect.set(target, prop, newValue);
        // },
        // defineProperty(target, prop, descriptor) {
        // 	const newValue = descriptor.value;
        // 	if (typeof prop == "string" && typeof newValue == "string") {
        // 		const list = newValue.split("&");
        // 		if (list.length > 1) {
        // 			const newList = list.slice();
        // 			for (let i = 0; i < list.length; i++) {
        // 				const str = list[i];
        // 				const listx = str.split("=");
        // 				if (listx.length == 2) {
        // 					if (listx[0] == "poptip") {
        // 						newList[i] = get.poptip(listx[1]);
        // 					}
        // 				}
        // 			}
        // 			descriptor.value = newList.join("");
        // 		}
        // 	}
        // 	return Reflect.defineProperty(target, prop, descriptor);
        // },
      }
    ));
    __publicField(this, "experimental", experimental);
    __publicField(this, "element", {
      content: Content,
      Player,
      Card,
      VCard,
      Button,
      GameEvent,
      Dialog,
      Control,
      Client,
      NodeWS,
      Character,
      ws: {
        onopen: function() {
          if (_status.connectCallback) {
            _status.connectCallback(true);
            delete _status.connectCallback;
          }
        },
        onmessage: function(messageevent) {
          if (messageevent.data == "heartbeat") {
            this.send("heartbeat");
            return;
          }
          var message;
          try {
            message = JSON.parse(messageevent.data);
            if (!Array.isArray(message) || typeof lib.message.client[message[0]] !== "function") {
              throw new Error("err");
            }
            if (game.sandbox) {
              security.enterSandbox(game.sandbox);
            }
            try {
              for (var i = 1; i < message.length; i++) {
                message[i] = get.parsedResult(message[i]);
              }
            } finally {
              if (game.sandbox) {
                security.exitSandbox();
              }
            }
          } catch (e) {
            console.log(e);
            console.log("invalid message: " + messageevent.data);
            return;
          }
          lib.message.client[message.shift()].apply(null, message);
        },
        onerror: function(e) {
          if (this._nocallback) {
            return;
          }
          if (_status.connectCallback) {
            _status.connectCallback(false);
            delete _status.connectCallback;
          } else {
            alert("\u8FDE\u63A5\u5931\u8D25");
          }
        },
        onclose: function() {
          if (this._nocallback) {
            return;
          }
          if (_status.connectCallback) {
            _status.connectCallback(false);
            delete _status.connectCallback;
          }
          if (game.online || game.onlineroom) {
            if ((game.servermode || game.onlinehall) && _status.over) {
            } else {
              localStorage.setItem(lib.configprefix + "directstart", true);
              game.reload();
            }
          } else {
          }
          game.online = false;
          game.ws = null;
          game.sandbox = null;
        }
      },
      /**
       * @legacy Use {@link lib.element.Player.prototype} instead.
       */
      get player() {
        return this.Player.prototype;
      },
      /**
       * @legacy Use {@link lib.element.Card.prototype} instead.
       */
      get card() {
        return this.Card.prototype;
      },
      /**
       * @legacy Use {@link lib.element.Button.prototype} instead.
       */
      get button() {
        return this.Button.prototype;
      },
      /**
       * @legacy Use {@link lib.element.GameEvent.prototype} instead.
       */
      get event() {
        return this.GameEvent.prototype;
      },
      /**
       * @legacy Use {@link lib.element.Dialog.prototype} instead.
       */
      get dialog() {
        return this.Dialog.prototype;
      },
      /**
       * @legacy Use {@link lib.element.Control.prototype} instead.
       */
      get control() {
        return this.Control.prototype;
      },
      /**
       * @legacy Use {@link lib.element.Client.prototype} instead.
       */
      get client() {
        return this.Client.prototype;
      },
      /**
       * @legacy Use {@link lib.element.NodeWS.prototype} instead.
       */
      get nodews() {
        return this.NodeWS.prototype;
      },
      /**
       * @legacy Use {@link lib.element.Character.prototype} instead.
       */
      get character() {
        return this.Character.prototype;
      }
    });
    __publicField(this, "card", {
      /**
       * @type { [CardBaseUIData['suit'], CardBaseUIData['number'], string][] }
       */
      list: [],
      cooperation_damage: {
        fullskin: true
      },
      cooperation_draw: {
        fullskin: true,
        cardimage: "cooperation_damage"
      },
      cooperation_discard: {
        fullskin: true,
        cardimage: "cooperation_damage"
      },
      cooperation_use: {
        fullskin: true,
        cardimage: "cooperation_damage"
      },
      pss_paper: {
        type: "pss",
        fullskin: true
      },
      pss_scissor: {
        type: "pss",
        fullskin: true
      },
      pss_stone: {
        type: "pss",
        fullskin: true
      },
      feichu_equip1: {
        type: "equip",
        subtype: "equip1"
      },
      feichu_equip2: {
        type: "equip",
        subtype: "equip2"
      },
      feichu_equip3: {
        type: "equip",
        subtype: "equip3"
      },
      feichu_equip4: {
        type: "equip",
        subtype: "equip4"
      },
      feichu_equip5: {
        type: "equip",
        subtype: "equip5"
      },
      feichu_equip6: {
        type: "equip",
        subtype: "equip6"
      },
      empty_equip1: {
        type: "equip",
        subtype: "equip1"
      },
      empty_equip2: {
        type: "equip",
        subtype: "equip2"
      },
      empty_equip3: {
        type: "equip",
        subtype: "equip3"
      },
      empty_equip4: {
        type: "equip",
        subtype: "equip4"
      },
      empty_equip5: {
        type: "equip",
        subtype: "equip5"
      },
      empty_equip6: {
        type: "equip",
        subtype: "equip6"
      },
      zhengsu_leijin: {},
      zhengsu_mingzhi: {},
      zhengsu_bianzhen: {},
      disable_judge: {},
      group_wei: { fullskin: true },
      group_shu: { fullskin: true },
      group_wu: { fullskin: true },
      group_qun: { fullskin: true },
      group_key: { fullskin: true },
      group_jin: { fullskin: true },
      db_atk1: {
        type: "db_atk",
        fullimage: true
      },
      db_atk2: {
        type: "db_atk",
        fullimage: true
      },
      db_def1: {
        type: "db_def",
        fullimage: true
      },
      db_def2: {
        type: "db_def",
        fullimage: true
      }
    });
    __publicField(this, "filter", {
      /**
       * 恒真函数，用于允许所有传递的对象
       *
       * @returns { true }
       */
      all: () => true,
      /**
       * 恒假函数，用于过滤所有传递的对象
       *
       * @returns { false }
       */
      none: () => false,
      /**
       * 检测此牌是否不计入此角色的手牌上限
       *
       * @param { Card } card - 需要判断的牌
       * @param { Player } player - 拥有此牌的玩家
       * @returns { boolean }
       */
      ignoredHandcard: (card, player) => Boolean(game.checkMod(card, player, false, "ignoredHandcard", player)),
      /**
       * 检测此牌是否可赠予
       *
       * @param { Card } card - 需要判断的牌
       * @param { Player } player - 发起赠与的玩家
       * @param { Player } target - 被赠与的对象
       * @param { boolean } [strict] - 是否执行合法性校验
       * @returns { boolean }
       */
      cardGiftable(card, player, target, strict) {
        const mod = game.checkMod(card, player, target, "unchanged", "cardGiftable", player);
        if (!mod || strict && (mod === "unchanged" && (get.position(card) !== "h" || !get.cardtag(card, "gifts")) || player === target)) {
          return false;
        }
        return get.type(card, null, target) !== "equip" || target.canEquip(card, true);
      },
      /**
       * 检查此牌是否可重铸
       *
       * @param { Card } card - 需要判断的牌
       * @param { Player } [player] - 拥有牌的角色
       * @param { Player } [source] - 执行重铸的玩家
       * @param { boolean } [strict] - 是否执行合法性校验
       */
      cardRecastable(card, player, source, strict) {
        player != null ? player : player = get.owner(card);
        if (player == null) {
          throw new ReferenceError("\u5C1D\u8BD5\u68C0\u67E5\u4E00\u5F20\u65E0\u62E5\u6709\u8005\u724C\u662F\u5426\u53EF\u4EE5\u91CD\u94F8");
        }
        source != null ? source : source = player;
        const mod = game.checkMod(card, player, source, "unchanged", "cardRecastable", player);
        if (!mod) {
          return false;
        }
        if (strict && mod === "unchanged") {
          if (get.position(card) !== "h") {
            return false;
          }
          const info = get.info(card);
          const recastable = info.recastable || info.chongzhu;
          return Boolean(typeof recastable === "function" ? recastable(_status.event, player) : recastable);
        }
        return true;
      },
      /**
       * 判断一张装备牌是否可以被替换。
       *
       * @param { Card | VCard } card - 需要判断的装备牌
       * @param { Player } player - 持有/装备此牌的角色
       * @returns { boolean }
       */
      canBeReplaced(card, player) {
        const mod = game.checkMod(card, player, "unchanged", "canBeReplaced", player);
        if (mod !== "unchanged") {
          return Boolean(mod);
        }
        return true;
      },
      /**
       * 判断按钮是否未被当前事件排除。
       *
       * @param { Button } button - 待判断的按钮
       * @returns { boolean }
       */
      buttonIncluded(button) {
        var _a;
        return !((_a = _status.event.excludeButton) == null ? void 0 : _a.includes(button));
      },
      /**
       * 默认的按钮筛选条件，允许所有按钮。
       *
       * @param { Button } button - 待筛选的按钮
       * @returns { boolean }
       */
      filterButton(button) {
        return true;
      },
      /**
       * 检测此牌是否可用于救助目标
       *
       * @param { Card | VCard | CardBaseUIData  } card - 需要判断的牌
       * @param { Player } player - 使用此牌的玩家
       * @param { Player } target - 被救助的目标
       * @returns { boolean }
       */
      cardSavable(card, player, target) {
        if (get.itemtype(card) === "card") {
          const mod2 = game.checkMod(card, player, "unchanged", "cardEnabled2", player);
          if (mod2 !== "unchanged") {
            return Boolean(mod2);
          }
        }
        const card2 = get.autoViewAs(card);
        let mod = game.checkMod(card2, player, target, "unchanged", "cardSavable", player);
        if (mod !== "unchanged") {
          return Boolean(mod);
        }
        let savable = get.info(card2).savable;
        if (typeof savable === "function") {
          savable = savable(card2, player, target);
        }
        return savable;
      },
      /**
       * 判断技能是否可响应指定事件。
       *
       * @param { GameEvent } event - 待响应的事件
       * @param { Player } player - 技能所属角色
       * @param { string } triggerName - 触发时机名称
       * @param { string } skill - 技能名称
       * @param { any } [indexedData] - 触发时附带的索引数据
       * @returns { boolean }
       */
      filterTrigger(event, player, triggerName, skill, indexedData) {
        var _a;
        if (player._hookTrigger && player._hookTrigger.some((i) => {
          const info2 = lib.skill[i].hookTrigger;
          return info2 && info2.block && info2.block(event, player, triggerName, skill);
        })) {
          return false;
        }
        const info = get.info(skill);
        if (!info) {
          console.error(new ReferenceError("\u7F3A\u5C11info\u7684\u6280\u80FD:", skill));
          return false;
        }
        if (!game.expandSkills(player.getSkills("invisible").concat(lib.skill.global)).includes(skill)) {
          return false;
        }
        if (!game.expandSkills(player.getSkills(false).concat(lib.skill.global)).includes(skill)) {
          if (get.mode() !== "guozhan") {
            return false;
          }
          if (info.noHidden) {
            return false;
          }
        }
        if (!info.forceDie && player.isDead()) {
          return false;
        }
        if (!info.forceOut && (player.isOut() || player.removed)) {
          return false;
        }
        if (!info.trigger) {
          return false;
        }
        if (!Object.keys(info.trigger).some((role) => {
          if (role !== "global" && player !== event[role]) {
            return false;
          }
          const list = [];
          if (typeof info.trigger[role] === "string") {
            list.add(info.trigger[role]);
          } else if (Array.isArray(info.trigger[role])) {
            list.addArray(info.trigger[role]);
          }
          if (list.includes(triggerName)) {
            return true;
          }
          const map = lib.relatedTrigger, names = Object.keys(map);
          for (const trigger of list.slice()) {
            for (const name2 of names) {
              if (trigger.startsWith(name2)) {
                list.addArray(map[name2].map((i) => i + trigger.slice(name2.length)));
              }
            }
          }
          return list.includes(triggerName);
        })) {
          return false;
        }
        if (info.filter && !info.filter(event, player, triggerName, indexedData)) {
          return false;
        }
        if (event._notrigger.includes(player) && !lib.skill.global.includes(skill)) {
          return false;
        }
        if (info.usable !== void 0) {
          let num = info.usable;
          if (typeof num === "function") {
            num = info.usable(skill, player);
          }
          if (typeof num === "number" && ((_a = player.getStat("triggerSkill")[skill]) != null ? _a : 0) >= num) {
            return false;
          }
        }
        if (info.round && info.round - (game.roundNumber - player.storage[skill + "_roundcount"]) > 0) {
          return false;
        }
        for (const item in player.storage) {
          if (!item.startsWith("temp_ban_") || player.storage[item] !== true) {
            continue;
          }
          const skillName = item.slice(9);
          if (!lib.skill[skillName]) {
            continue;
          }
          const skills2 = game.expandSkills([skillName]);
          if (skills2.includes(skill)) {
            return false;
          }
        }
        return true;
      },
      /**
       * 判断技能是否可在当前事件中发动。
       *
       * @param { GameEvent } event - 当前事件
       * @param { Player } player - 技能所属角色
       * @param { string } skill - 技能名称
       * @returns { boolean }
       */
      filterEnable(event, player, skill) {
        const info = get.info(skill);
        if (!info) {
          console.error(new ReferenceError("\u7F3A\u5C11info\u7684\u6280\u80FD:", skill));
          return false;
        }
        if (!game.expandSkills(player.getSkills(false).concat(lib.skill.global)).includes(skill)) {
          if (player.hasSkillTag("nomingzhi", false, null, true)) {
            return false;
          }
          if (get.mode() !== "guozhan") {
            return false;
          }
          if (info.noHidden) {
            return false;
          }
        }
        const checkEnable = (enable) => {
          if (typeof enable === "function") {
            return enable(event);
          }
          if (Array.isArray(enable)) {
            return enable.some((i) => checkEnable(i));
          }
          if (enable === "phaseUse") {
            return event.type === "phase";
          }
          if (typeof enable === "string") {
            return enable === event.name;
          }
          return false;
        };
        if (!checkEnable(info.enable)) {
          return false;
        }
        if (info.filter && !info.filter(event, player)) {
          return false;
        }
        if (info.viewAs && typeof info.viewAs !== "function") {
          if (info.viewAsFilter && info.viewAsFilter(player) === false) {
            return false;
          }
          if (event.filterCard && !event.filterCard(get.autoViewAs(info.viewAs, "unsure"), player, event)) {
            return false;
          }
        }
        if (info.usable !== void 0) {
          let num = info.usable;
          if (typeof num === "function") {
            num = info.usable(skill, player);
          }
          if (typeof num === "number" && get.skillCount(skill, player) >= num) {
            return false;
          }
        }
        if (info.chooseButton && _status.event.noButton) {
          return false;
        }
        if (info.round && info.round - (game.roundNumber - player.storage[skill + "_roundcount"]) > 0) {
          return false;
        }
        for (const item in player.storage) {
          if (!item.startsWith("temp_ban_")) {
            continue;
          }
          if (player.storage[item] !== true) {
            continue;
          }
          const skillName = item.slice(9);
          if (!lib.skill[skillName]) {
            continue;
          }
          const skills2 = game.expandSkills([skillName]);
          if (skills2.includes(skill)) {
            return false;
          }
        }
        return true;
      },
      /**
       * 判断武将是否因配置、模式或禁用列表而不可选用。
       *
       * @param { string } name - 武将名称
       * @param { Record<string, Character> } [_characters] - 候选武将表；保留此参数以兼容现有调用。
       * @param { ...string } options - 附加选项，包含 `"ignoreForibidden"` 时忽略 AI 禁用标记。
       * @returns { boolean }
       */
      characterDisabled(name2, _characters, ...options) {
        const character = lib.character[name2];
        if (!character || character.isUnseen) {
          return true;
        }
        if (!options.includes("ignoreForibidden")) {
          if (lib.config.forbidai.includes(name2) || character.isAiForbidden) {
            return true;
          }
        }
        if (lib.characterFilter[name2] && !lib.characterFilter[name2](get.mode())) {
          return true;
        }
        if (_status.connectMode) {
          if (lib.configOL.banned.includes(name2) || lib.connectBanned.includes(name2)) {
            return true;
          }
          const doubleCharacter = lib.configOL.mode === "guozhan" || lib.configOL.double_character && (lib.configOL.mode === "identity" || lib.configOL.mode === "stone") || lib.configOL.double_character_jiange && lib.configOL.mode === "versus" && _status.mode === "jiange";
          if (doubleCharacter && lib.config.forbiddouble.includes(name2)) {
            return true;
          }
        } else {
          if (lib.config.banned.includes(name2)) {
            return true;
          }
          const doubleCharacter = get.mode() === "guozhan" || get.config("double_character") && (lib.config.mode === "identity" || lib.config.mode === "stone") || get.config("double_character_jiange") && lib.config.mode === "versus" && _status.mode === "jiange";
          if (doubleCharacter && lib.config.forbiddouble.includes(name2)) {
            return true;
          }
        }
        return false;
      },
      /**
       * 判断武将是否因特殊标签或模式限制而不可选用。
       *
       * @param { string } name - 武将名称
       * @param { ...string } options - 附加选项，包含 `"ignoreForibidden"` 时忽略 AI 禁用标记。
       * @returns { boolean }
       */
      characterDisabled2(name2, ...options) {
        var _a, _b;
        const character = lib.character[name2];
        if (!character) {
          return true;
        }
        if (character[4]) {
          if (character.isBoss || character.isHiddenBoss) {
            return !((_b = (_a = lib.config) == null ? void 0 : _a.plays) == null ? void 0 : _b.includes("boss"));
          }
          if (character.isMinskin) {
            return true;
          }
          if (character.isUnseen) {
            return true;
          }
          if (!options.includes("ignoreForibidden") && character.isAiForbidden && (!_status.event.isMine || !_status.event.isMine())) {
            return true;
          }
          if (lib.characterFilter[name2] && !lib.characterFilter[name2](get.mode())) {
            return true;
          }
        }
        return false;
      },
      /**
       * 判断技能是否因缺少翻译或具有非普通技能标签而不可选用。
       *
       * @param { string } skill - 技能名称
       * @returns { boolean }
       */
      skillDisabled(skill) {
        if (!lib.translate[skill] || !lib.translate[skill + "_info"]) {
          return true;
        }
        const info = lib.skill[skill];
        return Boolean(!info || info.unique || info.temp || info.sub || info.fixed || info.vanish);
      },
      /**
       * 判断一张牌对某角色在指定事件中是否可用。
       *
       * @param { Card | VCard | CardBaseUIData } card - 需要判断的牌
       * @param { Player } [player] - 使用/发动此牌的角色。
       * @param { GameEvent | "forceEnable" } [event] - 当前事件上下文；传`"forceEnable"`时强制跳过牌自身 enable 判断。
       * @returns { boolean }
       */
      cardEnabled(card, player, event) {
        player != null ? player : player = get.player();
        if (!player) {
          return false;
        }
        if (get.itemtype(card) === "card") {
          const mod2 = game.checkMod(card, player, event, "unchanged", "cardEnabled2", player);
          if (mod2 !== "unchanged") {
            return Boolean(mod2);
          }
        }
        const card2 = get.autoViewAs(card);
        if (event === "forceEnable") {
          const mod = game.checkMod(card2, player, event, "unchanged", "cardEnabled", player);
          if (mod != "unchanged") {
            return Boolean(mod);
          }
          return true;
        } else {
          const filter = get.info(card2).enable;
          if (!filter) {
            return false;
          }
          const mod = game.checkMod(card2, player, event, "unchanged", "cardEnabled", player);
          if (mod !== "unchanged") {
            return Boolean(mod);
          }
          if (typeof filter === "boolean") {
            return filter;
          }
          if (typeof filter === "function") {
            return filter(card2, player, event);
          }
        }
        return false;
      },
      /**
       * 判断一张牌对某角色在指定事件中是否可以打出。
       *
       * @param { Card | VCard | CardBaseUIData } card 
       * @param { Player } [player]
       * @param { GameEvent } [event]
       * @returns { boolean }
       */
      cardRespondable(card, player, event) {
        var _a;
        event != null ? event : event = _status.event;
        if (event.name !== "chooseToRespond") {
          return true;
        }
        player != null ? player : player = get.player();
        if (!player) {
          return false;
        }
        const source = (_a = event.getParent()) == null ? void 0 : _a.player;
        if (source && source !== player) {
          if (source.hasSkillTag("norespond", false, [card, player, event], true)) {
            return false;
          }
        }
        if (get.itemtype(card) === "card") {
          const mod2 = game.checkMod(card, player, event, "unchanged", "cardEnabled2", player);
          if (mod2 !== "unchanged") {
            return Boolean(mod2);
          }
        }
        const card2 = get.autoViewAs(card);
        const mod = game.checkMod(card2, player, "unchanged", "cardRespondable", player);
        if (mod !== "unchanged") {
          return Boolean(mod);
        }
        return true;
      },
      /**
       * 判断一张牌对某角色在指定事件中是否仍有使用次数。
       *
       * @param { Card | VCard | CardBaseUIData } card - 需要判断的牌
       * @param { Player } [player] - 使用/发动此牌的角色。
       * @param { GameEvent } [event] - 当前事件上下文。
       * @returns { boolean }
       */
      cardUsable2(card, player, event) {
        const card2 = get.autoViewAs(card);
        const info = get.info(card2);
        if (info.updateUsable === "phaseUse") {
          event != null ? event : event = _status.event;
          if (event.type === "chooseToUse_button") {
            event = event.getParent();
            if (event == null) {
              return false;
            }
          }
          if (player !== get.player()) {
            return true;
          }
          const phaseUseEvent = event.getParent();
          if (phaseUseEvent == null) {
            return false;
          }
          if (phaseUseEvent.name !== "phaseUse") {
            return true;
          }
          if (phaseUseEvent.player !== player) {
            return true;
          }
        }
        player != null ? player : player = get.player();
        if (!player) {
          return false;
        }
        let num = info.usable;
        if (typeof num === "function") {
          num = num(card2, player);
        }
        num = game.checkMod(card2, player, num, "cardUsable", player);
        if (typeof num !== "number") {
          return true;
        }
        return player.countUsed(card2) < num;
      },
      /**
       * 判断一张牌对某角色在指定事件中是否可使用。
       *
       * @param { Card | VCard | CardBaseUIData } card - 需要判断的牌
       * @param { Player } player - 使用/发动此牌的角色。
       * @param { GameEvent } [event] - 当前事件上下文。
       * @returns { boolean }
       */
      cardUsable(card, player, event) {
        const card2 = get.autoViewAs(card);
        const info = get.info(card2);
        event != null ? event : event = _status.event;
        if (event.type === "chooseToUse_button") {
          event = event.getParent();
          if (event == null) {
            return false;
          }
        }
        if (player !== event.player) {
          return true;
        }
        if (info.updateUsable === "phaseUse") {
          const phaseUseEvent = event.getParent();
          if (phaseUseEvent == null) {
            return false;
          }
          if (phaseUseEvent.name !== "phaseUse") {
            return true;
          }
          if (phaseUseEvent.player !== player) {
            return true;
          }
        }
        event.addCount_extra = true;
        let num = info.usable;
        if (typeof num === "function") {
          num = num(card2, player);
        }
        num = game.checkMod(card2, player, num, "cardUsable", player);
        if (typeof num !== "number") {
          return typeof num === "boolean" ? num : true;
        }
        if (player.countUsed(card2) < num) {
          return true;
        }
        return game.hasPlayer2((current) => Boolean(game.checkMod(card2, player, current, false, "cardUsableTarget", player)), true);
      },
      /**
       * player的card在event事件中能否被自己弃置
       *
       * @param { Card } card - 需要判断的牌
       * @param { Player } player - 执行弃牌的角色
       * @param { string | GameEvent } [event] - 弃置牌事件或事件名称
       * @returns { boolean }
       */
      cardDiscardable(card, player, event) {
        var _a;
        event != null ? event : event = get.event();
        if (event != null && typeof event !== "string") {
          event = (_a = event.getParent()) == null ? void 0 : _a.name;
        }
        const mod = game.checkMod(card, player, event, "unchanged", "cardDiscardable", player);
        if (mod !== "unchanged") {
          return Boolean(mod);
        }
        return true;
      },
      /**
       * target的card在event事件中能否被player弃置
       *
       * @param { Card } card - 需要判断的牌
       * @param { Player } player - 执行弃牌的角色
       * @param { Player } target - 被弃置牌的现持有者
       * @param { string | GameEvent } [event] - 弃置牌事件或事件名称
       * @returns { boolean }
       */
      canBeDiscarded(card, player, target, event) {
        var _a;
        event != null ? event : event = _status.event;
        if (typeof event !== "string") {
          event = (_a = event.getParent()) == null ? void 0 : _a.name;
        }
        if (player === target && !lib.filter.cardDiscardable(card, player, event)) {
          return false;
        }
        const mod = game.checkMod(card, player, target, event, "unchanged", "canBeDiscarded", target);
        if (mod !== "unchanged") {
          return Boolean(mod);
        }
        return true;
      },
      /**
       * target的card在event事件中能否被player获得
       *
       * @param { Card } card - 需要判断的牌
       * @param { Player } player - 获得牌的角色
       * @param { Player } target - 被获得牌的现持有者
       * @param { string | GameEvent } [event] - 获得牌事件或事件名称
       * @returns { boolean }
       */
      canBeGained(card, player, target, event) {
        var _a;
        event != null ? event : event = _status.event;
        if (typeof event !== "string") {
          event = (_a = event.getParent()) == null ? void 0 : _a.name;
        }
        const mod = game.checkMod(card, player, target, event, "unchanged", "canBeGained", target);
        if (mod !== "unchanged") {
          return Boolean(mod);
        }
        return true;
      },
      /**
       * 判断一张牌是否应包含在当前事件的AI选择中。
       *
       * @param { string } card - 需要判断的牌
       * @returns { boolean }
       */
      cardAiIncluded(card) {
        const event = get.event();
        if (event.isMine()) {
          return true;
        }
        return event._aiexclude.includes(card) === false;
      },
      /**
       * 判断一张牌对某角色在指定事件中是否可被选择。
       *
       * @param { Card | VCard | CardBaseUIData } card - 需要判断的牌
       * @param { Player } [player] - 使用/发动此牌的角色。
       * @param { GameEvent } [event] - 当前事件上下文。
       * @returns { boolean }
       */
      filterCard(card, player, event) {
        const info = get.info(card);
        player != null ? player : player = get.player();
        if (!lib.filter.cardEnabled(card, player, event) || !lib.filter.cardUsable(card, player, event)) {
          return false;
        }
        if (info.notarget) {
          return true;
        }
        let range;
        const select = get.copy(info.selectTarget);
        if (select == null) {
          if (info.filterTarget == null) {
            return true;
          }
          range = [1, 1];
        } else if (typeof select === "number") {
          range = [select, select];
        } else if (get.itemtype(select) === "select") {
          range = select;
        } else if (typeof select === "function") {
          range = select(card, player);
          if (typeof range === "number") {
            range = [range, range];
          }
        }
        game.checkMod(card, player, range, "selectTarget", player);
        if (!range || range[1] !== -1) {
          return true;
        }
        const filterTarget = (event == null ? void 0 : event.filterTarget) || lib.filter.filterTarget;
        return game.hasPlayer2((current) => filterTarget(card, player, current), true);
      },
      /**
       * 判断一张牌在当前选择事件中是否可以指定目标。
       *
       * 此函数在常规目标合法性前，额外校验当前事件中的牌可用性、使用次数和singleCard追加目标规则。
       *
       * @param { Card | VCard | CardBaseUIData } card - 需要判断的牌
       * @param { Player } player - 使用/指定此目标的角色
       * @param { Player } target - 被指定的目标角色
       * @returns { boolean }
       */
      targetEnabledx(card, player, target) {
        if (!card || !target || target.removed) {
          return false;
        }
        const info = get.info(card);
        if (!(info == null ? void 0 : info.deadTarget) && target.isDead()) {
          return false;
        }
        if (!(info == null ? void 0 : info.includeOut) && target.isOut()) {
          return false;
        }
        const event = _status.event;
        let evt = event.getParent("chooseToUse");
        if (get.itemtype(evt) !== "event") {
          evt = event;
        }
        if (event._backup && event._backup.filterCard === lib.filter.filterCard && (!lib.filter.cardEnabled(card, player, event) || !lib.filter.cardUsable(card, player, evt))) {
          return false;
        }
        if (event.addCount_extra) {
          const usableTarget = game.checkMod(card, player, target, false, "cardUsableTarget", player);
          if (!lib.filter.cardUsable2(card, player) && !usableTarget) {
            return false;
          }
        }
        if (info.singleCard && info.filterAddedTarget && ui.selected.targets.length) {
          return Boolean(info.filterAddedTarget(card, player, target, ui.selected.targets[ui.selected.targets.length - 1]));
        }
        return lib.filter.targetEnabled(card, player, target);
      },
      /**
       * 判断一张牌是否可以按常规规则指定目标。
       *
       * @param { Card | VCard | CardBaseUIData } card - 需要判断的牌
       * @param { Player } player - 使用/指定此目标的角色
       * @param { Player } target - 被指定的目标角色
       * @returns { boolean }
       */
      targetEnabled(card, player, target) {
        if (!card || !target || target.removed) {
          return false;
        }
        const info = get.info(card);
        if (!(info == null ? void 0 : info.deadTarget) && target.isDead()) {
          return false;
        }
        if (!(info == null ? void 0 : info.includeOut) && target.isOut()) {
          return false;
        }
        if (!info.singleCard || ui.selected.targets.length === 0) {
          const playerEnabled = game.checkMod(card, player, target, "unchanged", "playerEnabled", player);
          if (playerEnabled !== "unchanged") {
            return Boolean(playerEnabled);
          }
          const targetEnabled = game.checkMod(card, player, target, "unchanged", "targetEnabled", target);
          if (targetEnabled !== "unchanged") {
            return Boolean(targetEnabled);
          }
        }
        const filterTarget = info.filterTarget;
        if (typeof filterTarget === "boolean") {
          return filterTarget;
        }
        if (typeof filterTarget === "function") {
          return Boolean(filterTarget(card, player, target));
        }
        return false;
      },
      /**
       * 判断一张牌是否可以指定目标，或是否可通过牌的modTarget额外影响目标。
       *
       * @param { Card | VCard | CardBaseUIData } card - 需要判断的牌
       * @param { Player } player - 使用/指定此目标的角色
       * @param { Player } target - 被指定或额外影响的目标角色
       * @returns { boolean }
       */
      targetEnabled2(card, player, target) {
        if (!card || !target || target.removed) {
          return false;
        }
        const info = get.info(card);
        if (!(info == null ? void 0 : info.deadTarget) && target.isDead()) {
          return false;
        }
        if (!(info == null ? void 0 : info.includeOut) && target.isOut()) {
          return false;
        }
        if (lib.filter.targetEnabled(card, player, target)) {
          return true;
        }
        const playerEnabled = game.checkMod(card, player, target, "unchanged", "playerEnabled", player);
        if (playerEnabled === false) {
          return false;
        }
        const targetEnabled = game.checkMod(card, player, target, "unchanged", "targetEnabled", target);
        if (targetEnabled === false) {
          return false;
        }
        const modTarget = info.modTarget;
        if (typeof modTarget === "boolean") {
          return modTarget;
        }
        if (typeof modTarget === "function") {
          return Boolean(modTarget(card, player, target));
        }
        return false;
      },
      /**
       * 仅根据牌自身的filterTarget或modTarget定义判断目标是否可被涉及。
       *
       * @param { Card | VCard | CardBaseUIData } card - 需要判断的牌
       * @param { Player } player - 使用/指定此目标的角色
       * @param { Player } target - 被指定或涉及的目标角色
       * @returns { boolean }
       */
      targetEnabled3(card, player, target) {
        if (!card || !target || target.removed) {
          return false;
        }
        const info = get.info(card);
        if (!(info == null ? void 0 : info.deadTarget) && target.isDead()) {
          return false;
        }
        if (!(info == null ? void 0 : info.includeOut) && target.isOut()) {
          return false;
        }
        const { filterTarget, modTarget } = info;
        if (filterTarget === true) {
          return true;
        }
        if (typeof filterTarget === "function" && filterTarget(card, player, target)) {
          return true;
        }
        if (modTarget === true) {
          return true;
        }
        if (typeof modTarget === "function") {
          return Boolean(modTarget(card, player, target));
        }
        return false;
      },
      /**
       * 判断目标是否满足一张牌的距离范围限制。
       *
       * @param { Card | VCard | CardBaseUIData } card - 需要判断的牌
       * @param { Player } player - 使用/指定此目标的角色
       * @param { Player } target - 被指定的目标角色
       * @returns { boolean }
       */
      targetInRange(card, player, target) {
        const info = get.info(card);
        const { range, outrange } = info;
        const hasRange = range != null;
        const hasOutrange = outrange != null;
        if (!hasRange && !hasOutrange) {
          return true;
        }
        const mod = game.checkMod(card, player, target, "unchanged", "targetInRange", player);
        let extra = 0;
        if (mod !== "unchanged") {
          if (typeof mod === "boolean") {
            return mod;
          }
          if (typeof mod === "number") {
            extra = mod;
          }
        }
        if (typeof range === "function") {
          return Boolean(range(card, player, target));
        }
        if (player.hasSkill("undist") || target.hasSkill("undist")) {
          return false;
        }
        for (const type in range != null ? range : {}) {
          if (type === "attack") {
            const attackRange = player.getAttackRange();
            if (attackRange <= 0) {
              return false;
            }
            const distance = get.distance(player, target) + extra;
            if (range[type] <= distance - attackRange) {
              return false;
            }
          } else {
            const distance = get.distance(player, target, type) + extra;
            if (range[type] < distance) {
              return false;
            }
          }
        }
        for (const type in outrange != null ? outrange : {}) {
          if (type === "attack") {
            const attackRange = player.getAttackRange();
            if (attackRange <= 0) {
              return false;
            }
            const distance = get.distance(player, target) + extra;
            if (outrange[type] > distance - attackRange + 1) {
              return false;
            }
          } else {
            const distance = get.distance(player, target, type) + extra;
            if (outrange[type] > distance) {
              return false;
            }
          }
        }
        return true;
      },
      /**
       * 判断是否可指定目标，且目标处于使用距离内。
       *
       * @param { Card | VCard | CardBaseUIData } card - 使用的牌
       * @param { Player } player - 使用牌的角色
       * @param { Player } target - 被指定的目标角色
       * @returns { boolean }
       */
      filterTarget(card, player, target) {
        return lib.filter.targetEnabledx(card, player, target) && lib.filter.targetInRange(card, player, target);
      },
      /**
       * 判断是否可通过常规或额外目标规则指定目标，且目标处于使用距离内。
       *
       * @param { Card | VCard | CardBaseUIData } card - 使用的牌
       * @param { Player } player - 使用牌的角色
       * @param { Player } target - 被指定的目标角色
       * @returns { boolean }
       */
      filterTarget2(card, player, target) {
        return lib.filter.targetEnabled2(card, player, target) && lib.filter.targetInRange(card, player, target);
      },
      /**
       * 判断目标是否不是使用者自身。
       *
       * @param { Card | VCard | CardBaseUIData } card - 当前牌
       * @param { Player } player - 使用牌的角色
       * @param { Player } target - 被判断的目标角色
       * @returns { boolean }
       */
      notMe(card, player, target) {
        return player !== target;
      },
      /**
       * 判断目标是否为使用者自身。
       *
       * @param { Card | VCard | CardBaseUIData } card - 当前牌
       * @param { Player } player - 使用牌的角色
       * @param { Player } target - 被判断的目标角色
       * @returns { boolean }
       */
      isMe(card, player, target) {
        return player === target;
      },
      /**
       * 判断目标与使用者的攻击距离是否至多为 1。
       *
       * @param { Card | VCard | CardBaseUIData } card - 当前牌
       * @param { Player } player - 使用牌的角色
       * @param { Player } target - 被判断的目标角色
       * @returns { boolean }
       */
      attackFrom(card, player, target) {
        return get.distance(player, target, "attack") <= 1;
      },
      /**
       * 判断目标与使用者的全局距离是否至多为 1。
       *
       * @param { Card | VCard | CardBaseUIData } card - 当前牌
       * @param { Player } player - 使用牌的角色
       * @param { Player } target - 被判断的目标角色
       * @returns { boolean }
       */
      globalFrom(card, player, target) {
        return get.distance(player, target) <= 1;
      },
      /**
       * 返回默认选牌数量范围。
       *
       * @returns { [number, number] }
       */
      selectCard() {
        return [1, 1];
      },
      /**
       * 返回可选择目标数量的范围。
       *
       * @param { Card | VCard | CardBaseUIData } [card] - 待使用的牌，默认取当前牌
       * @param { Player } [player] - 使用牌的角色，默认取当前角色
       * @returns { [number, number] | undefined }
       */
      selectTarget(card, player) {
        if (!card) {
          card = get.card();
        }
        if (!player) {
          player = get.player();
        }
        if (card == null) {
          return;
        }
        let range;
        const info = get.info(card);
        const select = get.copy(info.selectTarget);
        if (select === void 0 || select === null) {
          if (info.filterTarget === void 0 || info.filterTarget === null) {
            return [0, 0];
          }
          range = [1, 1];
        } else if (typeof select === "number") {
          range = [select, select];
        } else if (get.itemtype(select) === "select") {
          range = select;
        } else if (typeof select === "function") {
          range = select(card, player);
          if (typeof range === "number") {
            range = [range, range];
          }
        }
        game.checkMod(card, player, range, "selectTarget", player);
        if (info.singleCard && info.filterAddedTarget) {
          return [range[0] * 2, range[1] * 2];
        }
        return range;
      },
      /**
       * 判断一张延时锦囊/判定牌是否可以置入目标判定区。
       *
       * @param { Card | VCard | CardBaseUIData } card - 需要判断的牌
       * @param { Player } player - 使用/置入此牌的角色
       * @param { Player } target - 被置入判定区的目标角色
       * @returns { boolean }
       */
      judge(card, player, target) {
        if (!target.canAddJudge(card, player)) {
          return false;
        }
        const playerEnabled = game.checkMod(card, player, target, "unchanged", "playerEnabled", player);
        if (playerEnabled !== "unchanged") {
          return Boolean(playerEnabled);
        }
        const targetEnabled = game.checkMod(card, player, target, "unchanged", "targetEnabled", target);
        if (targetEnabled !== "unchanged") {
          return Boolean(targetEnabled);
        }
        return true;
      },
      /**
       * 判断当前响应事件是否应自动跳过出杀。
       *
       * @this {{ player: Player }}
       * @returns { boolean }
       */
      autoRespondSha() {
        return !this.player.hasSha("respond");
      },
      /**
       * 判断当前响应事件是否应自动跳过出闪。
       *
       * @this {{ player: Player }}
       * @returns { boolean }
       */
      autoRespondShan() {
        return !this.player.hasShan("respond");
      },
      /**
       * 判断无懈响应事件是否应跳过自动切换控制角色。
       *
       * @param { GameEvent } event - 当前响应事件
       * @returns { boolean }
       */
      wuxieSwap(event) {
        var _a, _b;
        if (event.type !== "wuxie") {
          return false;
        }
        if ((_a = ui.wuxie) == null ? void 0 : _a.classList.contains("glow")) {
          return true;
        }
        if (((_b = ui.tempnowuxie) == null ? void 0 : _b.classList.contains("glow")) && event.state > 0) {
          const triggerEvent = event.getTrigger();
          if (triggerEvent) {
            if (ui.tempnowuxie._origin === triggerEvent.parent.id) {
              return true;
            }
          } else if (ui.tempnowuxie._origin === _status.event.id2) {
            return true;
          }
        }
        if (!lib.config.wuxie_self) {
          return false;
        }
        const infoMap = event.info_map;
        return Boolean(infoMap.player && infoMap.player.isUnderControl(true) && !infoMap.player.hasSkillTag("noautowuxie") && (!infoMap.targets || infoMap.targets.length <= 1) && !infoMap.noai);
      }
    });
    __publicField(this, "sort", {
      nature: function(a, b) {
        return (lib.nature.get(b) || 0) - (lib.nature.get(a) || 0);
      },
      group: function(a, b) {
        const groupSort = function(group) {
          let base = 0;
          if (group == "wei") {
            return base;
          }
          if (group == "shu") {
            return base + 1;
          }
          if (group == "wu") {
            return base + 2;
          }
          if (group == "qun") {
            return base + 3;
          }
          if (group == "jin") {
            return base + 4;
          }
          if (group == "key") {
            return base + 5;
          }
          if (group == "western") {
            return base + 6;
          }
          if (group == "shen") {
            return base + 7;
          }
          if (group == "devil") {
            return base + 7;
          }
          if (group == "double") {
            return base + 8;
          }
          return base + 9;
        };
        return groupSort(a) - groupSort(b);
      },
      character: function(a, b) {
        const groupSort = function(name2) {
          const info = get.character(name2);
          if (!info) {
            return 7;
          }
          let base = 0;
          if (get.is.double(name2, true)) {
            base = 9;
          }
          const group = info[1];
          if (group == "shen" || group == "devil") {
            return base - 1;
          }
          if (group == "wei") {
            return base;
          }
          if (group == "shu") {
            return base + 1;
          }
          if (group == "wu") {
            return base + 2;
          }
          if (group == "qun") {
            return base + 3;
          }
          if (group == "jin") {
            return base + 4;
          }
          if (group == "key") {
            return base + 5;
          }
          if (group == "western") {
            return base + 6;
          }
          return base + 7;
        };
        const del = groupSort(a) - groupSort(b);
        if (del != 0) {
          return del;
        }
        var aa = a, bb = b;
        var firstUnderscoreIndexA = a.indexOf("_");
        var firstUnderscoreIndexB = b.indexOf("_");
        var secondUnderscoreIndexA = firstUnderscoreIndexA != -1 ? a.indexOf("_", firstUnderscoreIndexA + 1) : -1;
        var secondUnderscoreIndexB = firstUnderscoreIndexB != -1 ? b.indexOf("_", firstUnderscoreIndexB + 1) : -1;
        if (secondUnderscoreIndexA != -1) {
          a = a.slice(secondUnderscoreIndexA + 1);
        } else if (firstUnderscoreIndexA != -1) {
          a = a.slice(firstUnderscoreIndexA + 1);
        }
        if (secondUnderscoreIndexB != -1) {
          b = b.slice(secondUnderscoreIndexB + 1);
        } else if (firstUnderscoreIndexB != -1) {
          b = b.slice(firstUnderscoreIndexB + 1);
        }
        if (a != b) {
          return a > b ? 1 : -1;
        }
        return aa > bb ? 1 : -1;
      },
      card: function(a, b) {
        var typeSort = function(name2) {
          var type = get.type(name2);
          if (!type) {
            return 10;
          }
          if (type == "basic") {
            return -1;
          }
          if (type == "trick") {
            return 0;
          }
          if (type == "delay") {
            return 1;
          }
          if (type == "equip") {
            var type2 = get.subtype(name2, false);
            if (type2 && type2.slice) {
              return 1 + parseInt(type2.slice(5) || 7);
            }
            return 8.5;
          }
          return 9;
        };
        var del = typeSort(a) - typeSort(b);
        if (del != 0) {
          return del;
        }
        var aa = a, bb = b;
        var firstUnderscoreIndexA = a.indexOf("_");
        var firstUnderscoreIndexB = b.indexOf("_");
        var secondUnderscoreIndexA = firstUnderscoreIndexA != -1 ? a.indexOf("_", firstUnderscoreIndexA + 1) : -1;
        var secondUnderscoreIndexB = firstUnderscoreIndexB != -1 ? b.indexOf("_", firstUnderscoreIndexB + 1) : -1;
        if (secondUnderscoreIndexA != -1) {
          a = a.slice(secondUnderscoreIndexA + 1);
        } else if (firstUnderscoreIndexA != -1) {
          a = a.slice(firstUnderscoreIndexA + 1);
        }
        if (secondUnderscoreIndexB != -1) {
          b = b.slice(secondUnderscoreIndexB + 1);
        } else if (firstUnderscoreIndexB != -1) {
          b = b.slice(firstUnderscoreIndexB + 1);
        }
        if (a != b) {
          return a > b ? 1 : -1;
        }
        return aa > bb ? 1 : -1;
      },
      random: function() {
        return Math.random() - 0.5;
      },
      seat: function(a, b) {
        var player = lib.tempSortSeat || _status.event.player || game.me || game.players[0];
        var delta = get.distance(player, a, "absolute") - get.distance(player, b, "absolute");
        if (delta) {
          return delta;
        }
        delta = parseInt(a.dataset.position) - parseInt(b.dataset.position);
        if (player.side == game.me.side) {
          return delta;
        }
        return -delta;
      },
      position: function(a, b) {
        return parseInt(a.dataset.position) - parseInt(b.dataset.position);
      },
      priority: function(a, b) {
        var i1 = get.info(a[0]), i2 = get.info(b[0]);
        if (i1.priority == void 0) {
          i1.priority = 0;
        }
        if (i2.priority == void 0) {
          i2.priority = 0;
        }
        if (i1.priority == i2.priority) {
          if (i1.forced == void 0 && i2.forced == void 0) {
            return 0;
          }
          if (i1.forced && i2.forced) {
            return 0;
          }
          if (i1.forced) {
            return 1;
          }
          if (i2.forced) {
            return -1;
          }
        }
        return i2.priority - i1.priority;
      },
      number: function(a, b) {
        return get.number(a) - get.number(b);
      },
      number2: function(a, b) {
        return get.number(b) - get.number(a);
      },
      capt: function(a, b) {
        var aa = a, bb = b;
        var firstUnderscoreIndexAA = aa.indexOf("_");
        var firstUnderscoreIndexBB = bb.indexOf("_");
        var secondUnderscoreIndexAA = firstUnderscoreIndexAA != -1 ? aa.indexOf("_", firstUnderscoreIndexAA + 1) : -1;
        var secondUnderscoreIndexBB = firstUnderscoreIndexBB != -1 ? bb.indexOf("_", firstUnderscoreIndexBB + 1) : -1;
        if (secondUnderscoreIndexAA != -1) {
          aa = aa.slice(secondUnderscoreIndexAA + 1);
        } else if (firstUnderscoreIndexAA != -1) {
          aa = aa.slice(firstUnderscoreIndexAA + 1);
        }
        if (secondUnderscoreIndexBB != -1) {
          bb = bb.slice(secondUnderscoreIndexBB + 1);
        } else if (firstUnderscoreIndexBB != -1) {
          bb = bb.slice(firstUnderscoreIndexBB + 1);
        }
        if (aa != bb) {
          return aa > bb ? 1 : -1;
        }
        return a > b ? 1 : -1;
      },
      name: function(a, b) {
        if (a > b) {
          return 1;
        }
        if (a < b) {
          return -1;
        }
        return 0;
      }
    });
    __publicField(this, "skill", new Proxy(skills, {
      set(target, prop, newValue) {
        var _a;
        if (typeof prop === "string" && typeof newValue === "object") {
          (_a = newValue.skill_id) != null ? _a : newValue.skill_id = prop;
        }
        return Reflect.set(target, prop, newValue);
      }
    }));
    __publicField(this, "character", new Proxy(
      {},
      {
        set(target, prop, newValue) {
          return Reflect.set(target, prop, get.convertedCharacter(newValue));
        }
      }
    ));
    __publicField(this, "perfectPair", {});
    __publicField(this, "cardPile", {});
    __privateAdd(this, _zhanfa, new ZhanfaManager(this));
    __publicField(this, "message", {
      server: {
        cardPile() {
          this.send(
            JSON.stringify({
              type: "cardPile",
              data: {
                drawPile: Array.from(ui.cardPile.children),
                discardPile: Array.from(ui.discardPile.children)
              }
            })
          );
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        init(version, config, banned_info) {
          this.onlineKey = config.onlineKey;
          var banBlacklist = lib.config.banBlacklist === void 0 ? [] : lib.config.banBlacklist;
          if (lib.node.banned.includes(banned_info) || banBlacklist.includes(config.onlineKey)) {
            this.send("denied", "banned");
          } else if (config.id && lib.playerOL && lib.playerOL[config.id]) {
            var player = lib.playerOL[config.id];
            player.setNickname();
            player.ws = this;
            player.isAuto = false;
            this.id = config.id;
            game.broadcast(function(player2) {
              player2.setNickname();
            }, player);
            this.send(
              "reinit",
              lib.configOL,
              get.arenaState(),
              game.getState ? game.getState() : {},
              game.ip,
              null,
              _status.onreconnect,
              _status.cardtag,
              _status.postReconnect
            );
          } else if (version != lib.versionOL) {
            this.send("denied", "version");
            lib.node.clients.remove(this);
            this.closed = true;
          } else if (get.config("check_versionLocal", "connect") && config.versionLocal != lib.version) {
            this.send("denied", "version");
            lib.node.clients.remove(this);
            this.closed = true;
          } else if (get.config("check_extension", "connect") && config.extension) {
            this.send("denied", "extension");
          } else if (!_status.waitingForPlayer) {
            if (!config.nickname) {
              this.send("denied", "banned");
              lib.node.clients.remove(this);
              this.closed = true;
            } else if (game.phaseNumber && lib.configOL.observe) {
              lib.node.observing.push(this);
              this.send(
                "reinit",
                lib.configOL,
                get.arenaState(),
                game.getState ? game.getState() : {},
                game.ip,
                game.players[0].playerid,
                null,
                _status.cardtag,
                _status.postReconnect
              );
              game.log("\u73A9\u5BB6 ", `#y${get.plainText(config.nickname)}`, " \u8FDB\u5165\u623F\u95F4\u89C2\u6218");
              game.me.chat(
                `\u73A9\u5BB6 <span style="font-weight: bold; color: rgb(126, 180, 255)">${get.plainText(config.nickname)}</span> \u8FDB\u5165\u623F\u95F4\u89C2\u6218`
              );
              if (!ui.removeObserve) {
                ui.removeObserve = ui.create.system(
                  "\u79FB\u9664\u65C1\u89C2",
                  function() {
                    lib.configOL.observe = false;
                    if (game.onlineroom) {
                      game.send("server", "config", lib.configOL);
                    }
                    while (lib.node.observing.length) {
                      lib.node.observing.shift().ws.close();
                    }
                    this.remove();
                    delete ui.removeObserve;
                  },
                  true,
                  true
                );
              }
            } else {
              this.send("denied", "gaming");
              lib.node.clients.remove(this);
              this.closed = true;
            }
          } else if (lib.node.clients.length >= parseInt(lib.configOL.number)) {
            this.send("denied", "number");
            lib.node.clients.remove(this);
            this.closed = true;
          } else {
            if (config) {
              this.avatar = config.avatar;
              this.nickname = config.nickname;
            }
            for (var i = 0; i < game.connectPlayers.length; i++) {
              if (game.connectPlayers[i].classList.contains("unselectable2")) {
                continue;
              }
              if (game.connectPlayers[i] != game.me && !game.connectPlayers[i].playerid) {
                game.connectPlayers[i].playerid = this.id;
                game.connectPlayers[i].initOL(this.nickname, this.avatar);
                game.connectPlayers[i].ws = this;
                break;
              }
            }
            this.send("init", this.id, lib.configOL, game.ip, false, game.roomId);
          }
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        inited() {
          this.inited = true;
          if (_status.waitingForPlayer) {
            game.updateWaiting();
          }
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        reinited() {
          this.inited = true;
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        result(result) {
          if (lib.node.observing.includes(this)) {
            return;
          }
          var player = lib.playerOL[this.id];
          if (player) {
            player.unwait(result);
          }
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        tempResult(result) {
          if (lib.node.observing.includes(this)) {
            return;
          }
          var player = lib.playerOL[this.id];
          if (player) {
            player.tempUnwait(result);
          }
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        startGame() {
          if (this.id == game.onlinezhu) {
            game.resume();
          }
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        changeRoomConfig(config) {
          if (this.id == game.onlinezhu) {
            game.broadcastAll(function(config2) {
              for (var i2 in config2) {
                lib.configOL[i2] = config2[i2];
              }
              if (ui.connectStartBar) {
                ui.connectStartBar.firstChild.innerHTML = get.modetrans(lib.configOL, true);
              }
            }, config);
            if (lib.configOL.mode == "identity" && lib.configOL.identity_mode == "zhong" && game.connectPlayers) {
              for (var i = 0; i < game.connectPlayers.length; i++) {
                game.connectPlayers[i].classList.remove("unselectable2");
              }
              lib.configOL.number = 8;
              game.updateWaiting();
            }
            if (game.onlineroom) {
              game.send("server", "config", lib.configOL);
            }
            for (var i = 0; i < game.connectPlayers.length; i++) {
              if (game.connectPlayers[i].playerid == this.id) {
                game.connectPlayers[i].chat("\u623F\u95F4\u8BBE\u7F6E\u5DF2\u66F4\u6539");
              }
            }
          }
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        changeNumConfig(num, index, bool) {
          if (this.id == game.onlinezhu) {
            lib.configOL.number = num;
            game.send("server", "config", lib.configOL);
            if (game.connectPlayers && game.connectPlayers[index]) {
              if (bool) {
                game.connectPlayers[index].classList.add("unselectable2");
              } else {
                game.connectPlayers[index].classList.remove("unselectable2");
              }
              game.updateWaiting();
            }
          }
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        throwEmotion(target, emotion, rotate) {
          if (lib.node.observing.includes(this)) {
            return;
          }
          var player = lib.playerOL[this.id];
          if (player) {
            player.throwEmotion(target, emotion, rotate);
          }
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        emotion(id, pack, emotion) {
          if (lib.node.observing.includes(this)) {
            return;
          }
          var that = this;
          if (!this.id || !lib.playerOL[this.id] && (!game.connectPlayers || !(function() {
            for (var i2 = 0; i2 < game.connectPlayers.length; i2++) {
              if (game.connectPlayers[i2].playerid == that.id) {
                return true;
              }
            }
            return false;
          })())) {
            return;
          }
          var player;
          if (lib.playerOL[id]) {
            player = lib.playerOL[id];
          } else if (game.connectPlayers) {
            for (var i = 0; i < game.connectPlayers.length; i++) {
              if (game.connectPlayers[i].playerid == id) {
                player = game.connectPlayers[i];
                break;
              }
            }
          }
          if (player) {
            player.emotion(pack, emotion);
          }
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        chat(id, str) {
          if (lib.node.observing.includes(this)) {
            return;
          }
          var that = this;
          if (!this.id || !lib.playerOL[this.id] && (!game.connectPlayers || !(function() {
            for (var i2 = 0; i2 < game.connectPlayers.length; i2++) {
              if (game.connectPlayers[i2].playerid == that.id) {
                return true;
              }
            }
            return false;
          })())) {
            return;
          }
          var player;
          if (lib.playerOL[id]) {
            player = lib.playerOL[id];
          } else if (game.connectPlayers) {
            for (var i = 0; i < game.connectPlayers.length; i++) {
              if (game.connectPlayers[i].playerid == id) {
                player = game.connectPlayers[i];
                break;
              }
            }
          }
          if (player) {
            player.chat(str);
          }
        },
        /**
         * ```plain
         * 当客机向主机发送投降请求时的回调
         * ```
         *
         * @this {import("./element/client.js").Client}
         * @param {Player} player
         */
        giveup(player) {
          if (lib.node.observing.includes(this) || !player || !player._giveUp) {
            return;
          }
          var self = lib.playerOL[this.id];
          if (self !== player) {
            return;
          }
          _status.event.next.length = 0;
          game.createEvent("giveup", false).set("includeOut", true).setContent(function() {
            game.log(player, "\u6295\u964D");
            player.popup("\u6295\u964D");
            player.die("nosource").includeOut = true;
          }).player = player;
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        auto() {
          if (lib.node.observing.includes(this)) {
            return;
          }
          var player = lib.playerOL[this.id];
          if (player) {
            player.isAuto = true;
            player.setNickname(player.nickname + " - \u6258\u7BA1");
            game.broadcast(function(player2) {
              player2.setNickname(player2.nickname + " - \u6258\u7BA1");
            }, player);
          }
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        unauto() {
          if (lib.node.observing.includes(this)) {
            return;
          }
          var player = lib.playerOL[this.id];
          if (player) {
            player.isAuto = false;
            player.setNickname(player.nickname);
            game.broadcast(function(player2) {
              player2.setNickname(player2.nickname);
            }, player);
          }
        },
        exec(func) {
        },
        /**
         * 用于代替exec进行主机许可的请求喵
         *
         * @this {import("./element/client.js").Client}
         * @param {{ type: string }} subject 请求附带的载荷，必须是对象并且包含类型为字符串的`type`属性喵
         * @param {string|null} id 本次请求id，如果给出了请求id代表服务器应该进行响应喵
         */
        dataSync(subject, id) {
          if (lib.node.observing.includes(this)) {
            return;
          }
          void (async () => {
            var _a, _b;
            let ok = false;
            let result = null;
            try {
              if (!subject || typeof subject !== "object" || typeof subject.type !== "string") {
                return;
              }
              const type = subject.type;
              const requester = (_b = (_a = lib.playerOL) == null ? void 0 : _a[this.id]) != null ? _b : null;
              let directResult = null;
              if (!requester) {
                return;
              }
              switch (type) {
                // 如果要增加类型请走这里喵
                case "skill":
                  directResult = await game.respondSkillData(id, requester, subject);
                  break;
              }
              if (directResult != null) {
                [ok, result] = directResult;
              }
            } finally {
              if (id) {
                this.send("dataReply", { ok, id, result });
              }
            }
          })();
        },
        /**
         * @this {import("./element/client.js").Client}
         */
        log() {
          var items = [];
          try {
            for (var i = 0; i < arguments.length; i++) {
              items.push(this.sandbox.exec(`return ${arguments[i]}`));
            }
          } catch (e) {
            this.send("log", ["err"]);
            return;
          }
          this.send("log", items);
        },
        /**
         * 同步主客机的手牌状态
         *
         * @this {import("./element/client.js").Client}
         * @param {string[]} cardid_list 要同步的手牌id序列
         */
        syncHandcard(cardid_list) {
          if (lib.node.observing.includes(this)) {
            return;
          }
          const player = lib.playerOL[this.id];
          if (!player) {
            return;
          }
          game.syncHandcard(player, cardid_list);
        }
      },
      client: {
              config: function(config) {
      if (!config || typeof config !== "object") return;
      if (!lib.configOL) lib.configOL = {};
      for (var i in config) lib.configOL[i] = config[i];
      if (ui.connectStartBar && ui.connectStartBar.firstChild) {
      try { ui.connectStartBar.firstChild.innerHTML = get.modetrans(lib.configOL, true); } catch (e) {}
      }
      if (ui.updateCharacterPackMenu) for (var j = 0; j < ui.updateCharacterPackMenu.length; j++) { try { ui.updateCharacterPackMenu[j](); } catch (e) {} }
      if (ui.updateCardPackMenu) for (var k = 0; k < ui.updateCardPackMenu.length; k++) { try { ui.updateCardPackMenu[k](); } catch (e) {} }
      },
      log: function(arr) {
          if (Array.isArray(arr)) {
            for (var i = 0; i < arr.length; i++) {
              console.log(arr[i]);
            }
          }
        },
        opened: function() {
          game.send(
            "init",
            lib.versionOL,
            {
              id: game.onlineID,
              onlineKey: game.onlineKey,
              avatar: lib.config.connect_avatar,
              nickname: get.connectNickname(),
              versionLocal: lib.version,
              extension: lib.config.extensions.some((ext) => lib.config[`extension_${ext}_enable`])
            },
            lib.config.banned_info
          );
          if (ui.connecting && !ui.connecting.splashtimeout) {
            ui.connecting.firstChild.innerHTML = "\u91CD\u8FDE\u6210\u529F";
          }
        },
        onconnection: (id) => lib.init.connection(lib.wsOL[id] = new lib.element.NodeWS(id)),
        onmessage: function(id, message) {
          if (lib.wsOL[id]) {
            lib.wsOL[id].onmessage(message);
          }
        },
        onclose: function(id) {
          if (lib.wsOL[id]) {
            lib.wsOL[id].onclose();
          }
        },
        selfclose: function() {
          if (game.online || game.onlineroom) {
            if ((game.servermode || game.onlinehall) && _status.over) {
            } else {
              game.saveConfig("tmp_user_roomId");
            }
          }
          game.ws.close();
        },
        reloadroom: function(forced) {
        },
        createroom: function(index, config, mode) {
          game.online = false;
          game.onlineroom = true;
          game.roomId = index;
          lib.node = {};
          game.switchMode(lib.configOL.mode);
          ui.create.connecting(true);
        },
        enterroomfailed: function() {
          alert("\u8BF7\u7A0D\u540E\u518D\u8BD5");
          _status.enteringroom = false;
          ui.create.connecting(true);
        },
        roomlist: function(list, events, clients, wsid) {
          game.send("server", "key", [game.onlineKey, lib.version]);
          game.online = true;
          game.onlinehall = true;
          lib.config.recentIP.remove(_status.ip);
          lib.config.recentIP.unshift(_status.ip);
          lib.config.recentIP.splice(5);
          if (!lib.config.reconnect_info || lib.config.reconnect_info[0] != _status.ip) {
            game.saveConfig("reconnect_info", [_status.ip, null]);
          }
          game.saveConfig("recentIP", lib.config.recentIP);
          _status.connectMode = true;
          game.clearArena();
          game.clearConnect();
          ui.pause.hide();
          ui.auto.hide();
          clearTimeout(_status.createNodeTimeout);
          game.send("server", "changeAvatar", get.connectNickname(), lib.config.connect_avatar);
          var proceed = function() {
            game.ip = get.trimip(_status.ip);
            ui.create.connectRooms(list);
            if (events) {
              ui.connectEvents = ui.create.div(
                ".forceopaque.menubutton.large.connectevents.pointerdiv",
                "\u7EA6\u6218",
                ui.window,
                ui.click.connectEvents
              );
              ui.connectEventsCount = ui.create.div(".forceopaque.menubutton.icon.connectevents.highlight.hidden", "", ui.window);
              ui.connectClients = ui.create.div(
                ".forceopaque.menubutton.large.connectevents.pointerdiv.left",
                "\u5728\u7EBF",
                ui.window,
                ui.click.connectClients
              );
              ui.connectClientsCount = ui.create.div(".forceopaque.menubutton.icon.connectevents.highlight.left", "1", ui.window);
              ui.createRoomButton = ui.create.div(
                ".forceopaque.menubutton.large.connectevents.pointerdiv.left2",
                "\u521B\u5EFA\u623F\u95F4",
                ui.window,
                function() {
                  if (!_status.creatingroom) {
                    _status.creatingroom = true;
                    ui.click.connectMenu();
                  }
                }
              );
              if (events.length) {
                ui.connectEventsCount.innerHTML = events.filter(function(evt) {
                  return evt.creator == game.onlineKey || !get.is.banWords(evt.content);
                }).length;
                ui.connectEventsCount.show();
              }
            }
            game.wsid = wsid;
            lib.message.client.updaterooms(list, clients);
            lib.message.client.updateevents(events);
            ui.exitroom = ui.create.system(
              "\u9000\u51FA\u623F\u95F4",
              function() {
                game.saveConfig("tmp_owner_roomId");
                game.saveConfig("tmp_user_roomId");
                if (ui.rooms) {
                  game.saveConfig("reconnect_info");
                } else {
                  if (lib.config.reconnect_info) {
                    lib.config.reconnect_info.length = 1;
                    game.saveConfig("reconnect_info", lib.config.reconnect_info);
                  }
                }
                game.reload();
              },
              true
            );
            ui.exitroom.style.display = "none";
            var findRoom = function(id) {
              for (var room2 of ui.rooms) {
                if (room2.key == id) {
                  return room2;
                }
              }
              return false;
            };
            if (typeof lib.config.tmp_owner_roomId == "string") {
              if (typeof game.roomId != "string" && !findRoom(lib.config.tmp_owner_roomId)) {
                lib.configOL.mode = lib.config.connect_mode;
                game.roomId = lib.config.tmp_owner_roomId;
              }
              game.saveConfig("tmp_owner_roomId");
            }
            if (typeof lib.config.tmp_user_roomId == "string") {
              if (typeof game.roomId != "string") {
                if (findRoom(lib.config.tmp_user_roomId)) {
                  game.roomId = lib.config.tmp_user_roomId;
                } else {
                  ui.create.connecting();
                  (function() {
                    var n = 10;
                    var id = lib.config.tmp_user_roomId;
                    var interval = setInterval(function() {
                      if (n > 0) {
                        n--;
                        if (findRoom(id)) {
                          clearInterval(interval);
                          game.send("server", "enter", id, get.connectNickname(), lib.config.connect_avatar);
                        }
                      } else {
                        ui.create.connecting(true);
                        clearInterval(interval);
                      }
                    }, 500);
                  })();
                }
              }
              game.saveConfig("tmp_user_roomId");
            }
            if (typeof game.roomId == "string") {
              var room = findRoom(game.roomId);
              if (game.roomIdServer && room && (room.serving || !room.version)) {
                console.log();
                if (lib.config.reconnect_info) {
                  lib.config.reconnect_info[2] = null;
                  game.saveConfig("reconnect_info", lib.config.reconnect_info);
                }
              } else {
                ui.create.connecting();
                game.send(
                  "server",
                  game.roomId == game.onlineKey ? "create" : "enter",
                  game.roomId,
                  get.connectNickname(),
                  lib.config.connect_avatar
                );
              }
            }
            lib.init.onfree();
          };
          if (_status.event.parent) {
            game.forceOver("noover", proceed);
          } else {
            proceed();
          }
        },
        updaterooms: function(list, clients) {
          if (ui.rooms) {
            var map = {}, map2 = {};
            for (var i of ui.rooms) {
              map2[i.key] = true;
            }
            for (var i of list) {
              if (!i) {
                continue;
              }
              map[i[4]] = i;
            }
            ui.window.classList.add("more_room");
            for (var i = 0; i < ui.rooms.length; i++) {
              if (!map[ui.rooms[i].key]) {
                ui.rooms[i].remove();
                ui.rooms.splice(i--, 1);
              } else {
                ui.rooms[i].initRoom(list[i]);
              }
            }
            for (var i of list) {
              if (!i) {
                continue;
              }
              map[i[4]] = i;
              if (!map2[i[4]]) {
                var player = ui.roombase.add(
                  '<div class="popup text pointerdiv" style="width:calc(100% - 10px);display:inline-block;white-space:nowrap">\u7A7A\u623F\u95F4</div>'
                );
                player.roomindex = i;
                player.initRoom = lib.element.Player.prototype.initRoom;
                player.addEventListener(lib.config.touchscreen ? "touchend" : "click", ui.click.connectroom);
                player.initRoom(i);
                ui.rooms.push(player);
              }
            }
            if (false && !_status.requestReadClipboard && get.config("read_clipboard", "connect")) {
              const read = (text) => {
                try {
                  var roomId = text.split("\n")[1].match(/\d+/);
                  var caption = ui.rooms.find((caption2) => caption2.key == roomId);
                  if (caption && (_status.read_clipboard_text || confirm(`\u662F\u5426\u901A\u8FC7\u590D\u5236\u7684\u5185\u5BB9\u52A0\u5165${roomId}\u623F\u95F4\uFF1F`))) {
                    ui.click.connectroom.call(caption);
                    delete _status.read_clipboard_text;
                  }
                } catch (e) {
                  console.log(e);
                }
              };
              _status.requestReadClipboard = true;
              if (_status.read_clipboard_text) {
                read(_status.read_clipboard_text);
              } else {
                window.focus();
                if (navigator.clipboard && lib.node) {
                  navigator.clipboard.readText().then(read).catch((_) => {
                  });
                } else {
                  var input = ui.create.node("textarea", ui.window, { opacity: "0" });
                  input.select();
                  var result = document.execCommand("paste");
                  input.blur();
                  ui.window.removeChild(input);
                  if (result || input.value.length > 0) {
                    read(input.value);
                  } else if (confirm("\u662F\u5426\u8F93\u5165\u9080\u8BF7\u94FE\u63A5\u4EE5\u52A0\u5165\u623F\u95F4\uFF1F")) {
                    game.prompt("\u8BF7\u8F93\u5165\u9080\u8BF7\u94FE\u63A5", (text) => {
                      if (typeof text === "string" && text.length > 0) {
                        read(text);
                      }
                    });
                  }
                }
              }
            }
          }
          lib.message.client.updateclients(clients, true);
        },
        updateclients: function(clients, bool) {
          if (clients && ui.connectClients) {
            ui.connectClients.info = clients;
            ui.connectClientsCount.innerHTML = clients.length;
          }
          if (_status.connectClientsCallback) {
            _status.connectClientsCallback();
          }
        },
        updateevents: function(events) {
          if (events && ui.connectEvents) {
            ui.connectEvents.info = events;
            var num = events.filter(function(evt) {
              return typeof evt.creator == "string" && (evt.creator == game.onlineKey || !get.is.banWords(evt.content));
            }).length;
            if (num) {
              ui.connectEventsCount.innerHTML = num;
              ui.connectEventsCount.show();
            } else {
              ui.connectEventsCount.hide();
            }
            if (_status.connectEventsCallback) {
              _status.connectEventsCallback();
            }
          }
        },
        eventsdenied: function(reason) {
          var str = "\u521B\u5EFA\u7EA6\u6218\u5931\u8D25";
          if (reason == "total") {
            str += "\uFF0C\u7EA6\u6218\u603B\u6570\u4E0D\u80FD\u8D85\u8FC720";
          } else if (reason == "time") {
            str += "\uFF0C\u65F6\u95F4\u5DF2\u8FC7";
          } else if (reason == "ban") {
            str += "\uFF0C\u8BF7\u6CE8\u610F\u6587\u660E\u53D1\u8A00";
          }
          alert(str);
        },
        init: function(id, config, ip, servermode, roomId) {
          game.online = true;
          game.onlineID = id;
          game.ip = ip;
          game.servermode = servermode;
          game.roomId = roomId;
          if (game.servermode) {
            game.saveConfig("reconnect_info", [_status.ip, id, game.roomId]);
          } else {
            game.saveConfig("reconnect_info", [_status.ip, id]);
            game.saveConfig("tmp_user_roomId", roomId);
          }
          lib.config.recentIP.remove(_status.ip);
          lib.config.recentIP.unshift(_status.ip);
          lib.config.recentIP.splice(5);
          game.saveConfig("recentIP", lib.config.recentIP);
          _status.connectMode = true;
          lib.configOL = config;
          lib.playerOL = {};
          lib.cardOL = {};
          lib.vcardOL = {};
          game.clearArena();
          game.finishCards();
          ui.create.roomInfo();
          ui.create.chat();
          if (game.servermode) {
            ui.create.connectPlayers(get.modetrans(config, true));
          } else {
            ui.create.connectPlayers(ip);
          }
          ui.pause.hide();
          ui.auto.hide();
          game.clearConnect();
          clearTimeout(_status.createNodeTimeout);
          var proceed = function() {
            game.loadModeAsync(config.mode, function(mode) {
              for (var i2 in mode.ai) {
                if (typeof mode.ai[i2] == "object") {
                  if (ai[i2] == void 0) {
                    ai[i2] = {};
                  }
                  for (var j2 in mode.ai[i2]) {
                    ai[i2][j2] = mode.ai[i2][j2];
                  }
                } else {
                  ai[i2] = mode.ai[i2];
                }
              }
              for (var i2 in mode.get) {
                if (typeof mode.get[i2] == "object") {
                  if (get[i2] == void 0) {
                    get[i2] = {};
                  }
                  for (var j2 in mode.get[i2]) {
                    get[i2][j2] = mode.get[i2][j2];
                  }
                } else {
                  get[i2] = mode.get[i2];
                }
              }
              for (var i2 in mode.translate) {
                lib.translate[i2] = mode.translate[i2];
              }
              if (mode.game) {
                game.getIdentityList = mode.game.getIdentityList;
                game.updateState = mode.game.updateState;
                game.getRoomInfo = mode.game.getRoomInfo;
              }
              if (mode.element && mode.element.player) {
                Object.defineProperties(lib.element.Player.prototype, Object.getOwnPropertyDescriptors(mode.element.player));
              }
              if (mode.skill) {
                for (var i2 in mode.skill) {
                  lib.skill[i2] = mode.skill[i2];
                }
              }
              if (mode.card) {
                for (var i2 in mode.card) {
                  lib.card[i2] = mode.card[i2];
                }
              }
              game.finishCards();
              if (mode.characterPack) {
                for (var i2 in mode.characterPack) {
                  lib.characterPack[i2] = mode.characterPack[i2];
                }
              }
              _status.event = lib.element.GameEvent.initialGameEvent();
              _status.paused = false;
              game.createEvent("game", false).setContent(lib.init.startOnline);
              game.loop();
              game.send("inited");
              ui.create.connecting(true);
            });
          };
          if (_status.event.parent) {
            game.forceOver("noover", proceed);
          } else {
            proceed();
          }
          for (var i in lib.characterPack) {
            for (var j in lib.characterPack[i]) {
              lib.character[j] = lib.character[j] || lib.characterPack[i][j];
            }
          }
        },
        reinit: function(config, state, state2, ip, observe, onreconnect, cardtag, postReconnect) {
          ui.auto.show();
          ui.pause.show();
          game.clearConnect();
          clearTimeout(_status.createNodeTimeout);
          game.online = true;
          game.ip = ip;
          game.servermode = state.servermode;
          game.roomId = state.roomId;
          if (state.over) {
            _status.over = true;
          }
          if (observe) {
            game.observe = true;
            game.onlineID = null;
            game.roomId = null;
          }
          if (game.servermode && !observe) {
            game.saveConfig("reconnect_info", [_status.ip, game.onlineID, game.roomId]);
          } else {
            game.saveConfig("reconnect_info", [_status.ip, game.onlineID]);
            if (!observe) {
              game.saveConfig("tmp_user_roomId", game.roomId);
            }
          }
          _status.connectMode = true;
          lib.configOL = config;
          lib.playerOL = {};
          lib.cardOL = {};
          lib.vcardOL = {};
          game.loadModeAsync(config.mode, function(mode) {
            var _a, _b, _c, _d, _e, _f;
            for (var i in mode.ai) {
              if (typeof mode.ai[i] == "object") {
                if (ai[i] == void 0) {
                  ai[i] = {};
                }
                for (var j in mode.ai[i]) {
                  ai[i][j] = mode.ai[i][j];
                }
              } else {
                ai[i] = mode.ai[i];
              }
            }
            for (var i in mode.get) {
              if (typeof mode.get[i] == "object") {
                if (get[i] == void 0) {
                  get[i] = {};
                }
                for (var j in mode.get[i]) {
                  get[i][j] = mode.get[i][j];
                }
              } else {
                get[i] = mode.get[i];
              }
            }
            for (var i in mode.translate) {
              lib.translate[i] = mode.translate[i];
            }
            if (mode.game) {
              game.getIdentityList = mode.game.getIdentityList;
              game.getIdentityList2 = mode.game.getIdentityList2;
              game.updateState = mode.game.updateState;
              game.showIdentity = mode.game.showIdentity;
            }
            if (mode.element && mode.element.player) {
              Object.defineProperties(lib.element.Player.prototype, Object.getOwnPropertyDescriptors(mode.element.player));
            }
            if (mode.skill) {
              for (var i in mode.skill) {
                lib.skill[i] = mode.skill[i];
              }
            }
            if (mode.card) {
              for (var i in mode.card) {
                lib.card[i] = mode.card[i];
              }
            }
            game.finishCards();
            if (mode.characterPack) {
              for (var i in mode.characterPack) {
                lib.characterPack[i] = mode.characterPack[i];
              }
            }
            if (mode.onreinit) {
              mode.onreinit();
            }
            _status.cardtag = get.parsedResult(cardtag);
            game.players = [];
            game.dead = [];
            for (var i in lib.characterPack) {
              for (var j in lib.characterPack[i]) {
                lib.character[j] = lib.character[j] || lib.characterPack[i][j];
              }
            }
            game.clearArena();
            game.finishCards();
            if (!observe) {
              ui.create.chat();
              if (ui.exitroom) {
                ui.exitroom.remove();
                delete ui.exitroom;
              }
            } else {
              if (!ui.exitroom) {
                ui.create.system(
                  "\u9000\u51FA\u65C1\u89C2",
                  function() {
                    game.saveConfig("reconnect_info");
                    game.reload();
                  },
                  true
                );
              }
              if (!lib.configOL.observe_handcard) {
                ui.arena.classList.add("observe");
              }
            }
            postReconnect = get.parsedResult(postReconnect);
            for (var i in postReconnect) {
              if (Array.isArray(postReconnect[i])) {
                postReconnect[i].shift().apply(this, postReconnect[i]);
              }
            }
            state = get.parsedResult(state);
            ui.arena.setNumber(state.number);
            _status.mode = state.mode;
            for (const [key, value] of lib.commonArea) {
              _status[value.areaStatusName] = state[value.areaStatusName];
            }
            lib.inpile = state.inpile;
            lib.inpile_nature = state.inpile_nature;
            var pos = state.players[observe || game.onlineID].position;
            for (var i in state.players) {
              var info = state.players[i];
              var player = ui.create.player(ui.arena).addTempClass("start");
              player.dataset.position = info.position < pos ? info.position - pos + parseInt(state.number) : info.position - pos;
              if (i == observe || i == game.onlineID) {
                game.me = player;
              }
              if (player.setModeState) {
                player.setModeState(info);
              } else {
                player.init(info.name1, info.name2);
                if (info.name && info.name != info.name1) {
                  player.name = info.name;
                }
              }
              if (!info.unseen) {
                player.classList.remove("unseen");
              }
              if (!info.unseen2) {
                player.classList.remove("unseen2");
              }
              if (!player.isUnseen(2) && player.storage.nohp) {
                delete player.storage.nohp;
                player.node.hp.show();
              }
              player.playerid = i;
              player.nickname = info.nickname;
              player.group = info.group;
              player.node.name.dataset.nature = get.groupnature(info.group);
              player.identity = info.identity;
              player.identityShown = info.identityShown;
              player.hp = info.hp;
              player.maxHp = info.maxHp;
              player.hujia = info.hujia;
              player.sex = info.sex;
              player.side = info.side;
              player.phaseNumber = info.phaseNumber;
              player.seatNum = info.seatNum;
              player.disabledSlots = info.disabledSlots;
              player.expandedSlots = info.expandedSlots;
              player.extraEquip = info.extraEquip;
              player.setNickname();
              if (info.dead) {
                player.classList.add("dead");
                if (lib.config.die_move) {
                  player.$dieflip();
                }
                if (player.$dieAfter) {
                  player.$dieAfter();
                }
                game.dead.push(player);
              } else {
                game.players.push(player);
              }
              if (info.linked) {
                player.addLink();
              }
              if (info.turnedover) {
                player.classList.add("turnedover");
              }
              if (info.out) {
                player.classList.add("out");
              }
              if (info.disableJudge) {
                player.$disableJudge();
              }
              player.$syncDisable();
              if (info.extraEquip) {
                player.$handleEquipChange();
              }
              player.directgain(info.handcards);
              lib.playerOL[i] = player;
              for (var i = 0; i < info.equips.length; i++) {
                let card = info.equips[i], id = card.cardid, map = info.equips_map[id];
                card.fix();
                card.style.transform = "";
                card.classList.remove("drawinghidden");
                delete card._transform;
                if (map.isViewAsCard) {
                  card.isViewAsCard = true;
                  if (map._destroyed_Virtua) {
                    card._destroyed_Virtua = map._destroyed_Virtua;
                  }
                  if (map.destroyed) {
                    card.destroyed = map.destroyed;
                  }
                  card.cards = ((_a = map == null ? void 0 : map.vcard) == null ? void 0 : _a.cards) || [];
                  card.viewAs = ((_b = map == null ? void 0 : map.vcard) == null ? void 0 : _b.name) || card.name;
                  card.classList.add("fakeequip");
                } else {
                  card.classList.remove("fakeequip");
                  delete card.viewAs;
                }
                if (map.name2) {
                  card.node.name2.innerHTML = map.name2;
                }
                if (map.vcard) {
                  const cardSymbol = /* @__PURE__ */ Symbol("card");
                  card.cardSymbol = cardSymbol;
                  card[cardSymbol] = map.vcard;
                  if (map.vcard.subtypes) {
                    card.subtypes = map.vcard.subtypes;
                  }
                  if ((_c = map.vcard.cards) == null ? void 0 : _c.length) {
                    for (let j2 of map.vcard.cards) {
                      j2.goto(ui.special);
                      j2.destiny = player.node.equips;
                    }
                  }
                  player.addVirtualEquip(map.vcard, map.vcard.cards);
                }
                let equipped = false, equipNum = get.equipNum(card);
                if (player.node.equips.childNodes.length) {
                  for (let i2 = 0; i2 < player.node.equips.childNodes.length; i2++) {
                    if (get.equipNum(player.node.equips.childNodes[i2]) >= equipNum) {
                      equipped = true;
                      player.node.equips.insertBefore(card, player.node.equips.childNodes[i2]);
                      break;
                    }
                  }
                }
                if (equipped === false) {
                  player.node.equips.appendChild(card);
                }
              }
              for (var i = 0; i < info.judges.length; i++) {
                let card = info.judges[i], id = card.cardid, map = info.judges_map[id];
                card.fix();
                card.style.transform = "";
                card.classList.remove("drawinghidden");
                delete card._transform;
                if (map.isViewAsCard) {
                  card.isViewAsCard = true;
                  if (map._destroyed_Virtua) {
                    card._destroyed_Virtua = map._destroyed_Virtua;
                  }
                  if (map.destroyed) {
                    card.destroyed = map.destroyed;
                  }
                  card.cards = ((_d = map == null ? void 0 : map.vcard) == null ? void 0 : _d.cards) || [];
                  card.viewAs = ((_e = map == null ? void 0 : map.vcard) == null ? void 0 : _e.name) || card.name;
                  card.classList.add("fakejudge");
                } else {
                  card.classList.remove("fakejudge");
                  delete card.viewAs;
                }
                if (map.name2) {
                  card.node.name2.innerHTML = map.name2;
                }
                if (map.vcard) {
                  const cardSymbol = /* @__PURE__ */ Symbol("card");
                  card.cardSymbol = cardSymbol;
                  card[cardSymbol] = map.vcard;
                  if (map.vcard.subtypes) {
                    card.subtypes = map.vcard.subtypes;
                  }
                  if ((_f = map.vcard.cards) == null ? void 0 : _f.length) {
                    for (let j2 of map.vcard.cards) {
                      j2.goto(ui.special);
                      j2.destiny = player.node.judges;
                    }
                  }
                  player.addVirtualJudge(map.vcard, map.vcard.cards);
                }
                player.node.judges.insertBefore(card, player.node.judges.firstChild);
              }
              for (var i = 0; i < info.handcards.length; i++) {
                info.handcards[i].addGaintag(info.gaintag[i]);
              }
              for (var i = 0; i < info.specials.length; i++) {
                info.specials[i].classList.add("glows");
              }
              if (info.expansions.length) {
                var expansion_gaintag = [];
                player.$addToExpansion(info.expansions);
                for (var i = 0; i < info.expansions.length; i++) {
                  info.expansions[i].addGaintag(info.expansion_gaintag[i]);
                  expansion_gaintag.addArray(info.expansion_gaintag[i]);
                }
                for (var i of expansion_gaintag) {
                  player.markSkill[i];
                }
              }
              for (var i = 0; i < info.judges.length; i++) {
                if (info.views[i] && info.views[i] != info.judges[i]) {
                  info.judges[i].classList.add("fakejudge");
                  info.judges[i].viewAs = info.views[i];
                  info.judges[i].node.background.innerHTML = lib.translate[info.views[i] + "_bg"] || get.translation(info.views[i])[0];
                }
                player.node.judges.appendChild(info.judges[i]);
              }
              ui.updatej(player);
              if (!player.setModeState) {
                if (!game.getIdentityList && info.identityNode) {
                  player.node.identity.innerHTML = info.identityNode[0];
                  player.node.identity.dataset.color = info.identityNode[1];
                } else if (player == game.me || player.identityShown || observe) {
                  player.setIdentity();
                  player.forceShown = true;
                } else {
                  player.setIdentity("cai");
                }
                if (!lib.configOL.observe_handcard && (lib.configOL.mode == "identity" || lib.configOL.mode == "guozhan")) {
                  if (observe && !player.identityShown) {
                    player.setIdentity("cai");
                    player.forceShown = false;
                  }
                }
              }
              player.update();
            }
            game.arrangePlayers();
            ui.create.me(true);
            _status.event = lib.element.GameEvent.initialGameEvent();
            _status.paused = false;
            _status.dying = get.parsedResult(state.dying) || [];
            if (game.updateState) {
              game.updateState(state2);
            }
            var next = game.createEvent("game", false);
            next.setContent(lib.init.startOnline);
            if (observe) {
              next.custom.replace.target = function(player2) {
                if (!lib.configOL.observe_handcard && lib.configOL.mode == "guozhan") {
                  return;
                }
                if (player2.isAlive()) {
                  if (!game.me.identityShown && lib.configOL.mode == "guozhan") {
                    game.me.node.identity.firstChild.innerHTML = "\u731C";
                    game.me.node.identity.dataset.color = "unknown";
                  }
                  game.swapPlayer(player2);
                  if (!game.me.identityShown && lib.configOL.mode == "guozhan") {
                    game.me.node.identity.firstChild.innerHTML = "";
                  }
                }
              };
            } else {
              if (Array.isArray(onreconnect)) {
                onreconnect.shift().apply(this, onreconnect);
              }
            }
            game.loop();
            game.send("reinited");
            game.showHistory();
            _status.gameStarted = true;
            if (lib.config.show_cardpile) {
              ui.cardPileButton.style.display = "";
            }
            if (lib.config.show_commonCardpile) {
              ui.commonCardPileButton.style.display = "";
            }
            if (!observe && game.me && (game.me.isDead() || _status.over)) {
              ui.create.exit();
            }
            ui.updatehl();
            ui.create.connecting(true);
          });
        },
        exec: function(func) {
          const key = game.onlineKey;
          if (typeof func == "function") {
            const isMarshalled = security.isSandboxRequired() && security.importSandbox().Domain.current.isFrom(func);
            const level = isMarshalled ? 4 : 0;
            const args = Array.from(arguments).slice(1);
            ErrorManager.errorHandle(
              () => {
                func.apply(this, args);
              },
              func,
              level
            );
          }
          if (key) {
            game.onlineKey = key;
            localStorage.setItem(lib.configprefix + "key", game.onlineKey);
          }
        },
        denied: function(reason) {
          switch (reason) {
            case "version":
              alert("\u52A0\u5165\u5931\u8D25\uFF1A\u7248\u672C\u4E0D\u5339\u914D\uFF0C\u8BF7\u5C06\u6E38\u620F\u66F4\u65B0\u81F3\u6700\u65B0\u7248");
              game.saveConfig("tmp_owner_roomId");
              game.saveConfig("tmp_user_roomId");
              game.saveConfig("reconnect_info");
              break;
            case "gaming":
              alert("\u52A0\u5165\u5931\u8D25\uFF1A\u6E38\u620F\u5DF2\u5F00\u59CB");
              break;
            case "number":
              alert("\u52A0\u5165\u5931\u8D25\uFF1A\u623F\u95F4\u5DF2\u6EE1");
              break;
            case "banned":
              alert("\u52A0\u5165\u5931\u8D25\uFF1A\u623F\u95F4\u62D2\u7EDD\u4F60\u52A0\u5165");
              break;
            case "key":
              alert("\u60A8\u7684\u6E38\u620F\u7248\u672C\u8FC7\u4F4E\uFF0C\u8BF7\u5347\u7EA7\u5230\u6700\u65B0\u7248");
              game.saveConfig("tmp_owner_roomId");
              game.saveConfig("tmp_user_roomId");
              game.saveConfig("reconnect_info");
              break;
            case "offline":
              if (_status.paused && _status.event.name == "game") {
                setTimeout(game.resume, 500);
              }
              break;
            case "extension":
              if (confirm("\u52A0\u5165\u5931\u8D25\uFF1A\u623F\u95F4\u7981\u6B62\u4F7F\u7528\u6269\u5C55\uFF01\u662F\u5426\u5173\u95ED\u6240\u6709\u6269\u5C55\uFF1F")) {
                let libexts = lib.config.extensions;
                for (let i = 0; i < libexts.length; i++) {
                  game.saveConfig("extension_" + libexts[i] + "_enable", false);
                }
              }
              break;
            default:
              alert(reason);
          }
          game.ws.close();
          if (_status.connectDenied) {
            _status.connectDenied();
          }
        },
        /**
         * 当服务器响应通过dataSync发送的请求时走这里喵
         *
         * @param {{ ok: boolean, id: string|null, result: any }} data
         */
        dataReply(data) {
          if (data.id && game.dataRequestMap && data.id in game.dataRequestMap) {
            const callback = game.dataRequestMap[data.id];
            delete game.dataRequestMap[data.id];
            if (typeof callback === "function") {
              callback(data.ok, data.result);
            }
          }
        },
        cancel: function(id) {
          if (_status.event._parent_id == id) {
            ui.click.cancel();
            if (_status.event.getParent().name == "chooseToUse" && _status.event.getParent().id == id) {
              _status.event.getParent().cancel(null, null, false);
              if (ui.confirm) {
                ui.confirm.close();
              }
            }
          }
          if (_status.event.id == id) {
            if (_status.event._backup) {
              ui.click.cancel();
            }
            ui.click.cancel();
            if (ui.confirm) {
              ui.confirm.close();
            }
            if (_status.event.result) {
              _status.event.result.id = id;
            }
          }
        },
        closeDialog: function(id) {
          var dialog = get.idDialog(id);
          if (dialog) {
            dialog.close();
          }
        },
        createDialog: function(id) {
          var args = Array.from(arguments);
          args.shift();
          ui.create.dialog.apply(this, args).videoId = id;
        },
        gameStart: function() {
          for (var i = 0; i < game.connectPlayers.length; i++) {
            game.connectPlayers[i].delete();
          }
          delete game.connectPlayers;
          if (ui.connectStartButton) {
            ui.connectStartButton.delete();
            delete ui.connectStartButton;
          }
          if (ui.connectStartBar) {
            ui.connectStartBar.delete();
            delete ui.connectStartBar;
          }
          if (ui.connectShareButton) {
            ui.connectShareButton.delete();
            delete ui.connectShareButton;
          }
          if (ui.roomInfo) {
            ui.roomInfo.remove();
            delete ui.roomInfo;
          }
          if (ui.exitroom) {
            ui.exitroom.remove();
            delete ui.exitroom;
          }
          ui.auto.show();
          ui.pause.show();
          if (lib.config.show_cardpile) {
            ui.cardPileButton.style.display = "";
          }
          if (lib.config.show_commonCardpile) {
            ui.commonCardPileButton.style.display = "";
          }
          _status.gameStarted = true;
          game.showHistory();
        },
        updateWaiting: function(map) {
          if (!game.connectPlayers) {
            return;
          }
          if (!lib.translate.zhu) {
            lib.translate.zhu = "\u4E3B";
          }
          game.onlinezhu = false;
          _status.waitingForPlayer = true;
          for (var i = 0; i < map.length; i++) {
            if (map[i] == "disabled") {
              game.connectPlayers[i].classList.add("unselectable2");
            } else {
              game.connectPlayers[i].classList.remove("unselectable2");
              if (map[i]) {
                game.connectPlayers[i].initOL(map[i][0], map[i][1]);
                game.connectPlayers[i].playerid = map[i][2];
                if (map[i][3] == "zhu") {
                  game.connectPlayers[i].setIdentity("zhu");
                  if (map[i][2] == game.onlineID) {
                    game.onlinezhu = true;
                    if (ui.roomInfo) {
                      ui.roomInfo.innerHTML = "\u623F\u95F4\u8BBE\u7F6E";
                    }
                    if (ui.connectStartButton) {
                      ui.connectStartButton.innerHTML = "\u5F00\u59CB\u6E38\u620F";
                    }
                  }
                } else {
                  game.connectPlayers[i].node.identity.firstChild.innerHTML = "";
                }
              } else {
                game.connectPlayers[i].uninitOL();
                delete game.connectPlayers[i].playerid;
              }
            }
          }
        }
      }
    });
    __publicField(this, "numstrList", /* @__PURE__ */ new Map([
      [1, "A"],
      [11, "J"],
      [12, "Q"],
      [13, "K"]
    ]));
    __publicField(this, "areaList", /* @__PURE__ */ new Map([
      ["cardPile", "\u724C\u5806"],
      ["discardPile", "\u5F03\u724C\u5806"],
      ["special", "s\u533A"],
      ["ordering", "\u5904\u7406\u533A"]
    ]));
    __publicField(this, "suit", ["club", "spade", "diamond", "heart"]);
    __publicField(this, "suits", ["club", "spade", "diamond", "heart", "none"]);
    __publicField(this, "color", {
      black: ["club", "spade"],
      red: ["diamond", "heart"],
      none: ["none"]
    });
    __publicField(this, "group", ["wei", "shu", "wu", "qun", "jin", "shen"]);
    __publicField(this, "nature", /* @__PURE__ */ new Map([
      ["fire", 20],
      ["thunder", 30],
      ["kami", 60],
      ["ice", 40],
      ["stab", 10],
      ["poison", 50]
    ]));
    __publicField(this, "natureAudio", {
      damage: {
        fire: "default",
        //默认，即语音放置在audio/effect下，以damage_fire.mp3 damage_fire2.mp3命名。
        thunder: "default",
        ice: "default",
        stab: "normal"
        //正常，即与普通伤害音效相同。
        /*
        'example':{
        	1:'../extension/XXX/damage_example.mp3',//1点伤害。
        	2:'../extension/XXX/damage_example2.mp3',//2点及以上伤害
        }
        */
      },
      hujia_damage: {
        fire: "default",
        //默认，即语音放置在audio/effect下，以hujia_damage_fire.mp3 hujia_damage_fire2.mp3命名。
        thunder: "default",
        ice: "normal"
        //正常，即与普通伤害音效相同。
        /*
        'example':{
        	1:'../extension/XXX/damage_example.mp3',//1点伤害。
        	2:'../extension/XXX/damage_example2.mp3',//2点及以上伤害
        }
        */
      },
      sha: {
        fire: "default",
        //默认，即语音放置在audio/card/male与audio/card/female下，命名为sha_fire.mp3
        thunder: "default",
        ice: "default",
        stab: "default",
        poison: "normal",
        //正常，即播放“杀”的音效。
        kami: "normal"
        /*
        'example':{
        	'male':'../extension/XXXX/sha_example_male.mp3',
        	'female':'../extension/XXXX/sha_example_female.mp3'
        }
        */
      }
    });
    __publicField(this, "linked", ["fire", "thunder", "kami", "ice"]);
    __publicField(this, "natureBg", /* @__PURE__ */ new Map([["stab", "image/card/cisha.png"]]));
    __publicField(this, "natureSeparator", "|");
    __publicField(this, "namePrefix", /* @__PURE__ */ new Map([
      [
        "\u754C",
        {
          color: "#fdd559",
          nature: "soilmm"
        }
      ],
      [
        "\u8C0B",
        {
          color: "#def7ca",
          nature: "woodmm"
        }
      ],
      [
        "\u6B66",
        {
          color: "#fd8359",
          nature: "soilmm"
        }
      ],
      [
        "\u4E50",
        {
          color: "#f7f4fc",
          nature: "keymm"
        }
      ],
      [
        "\u795E",
        {
          color: "#faecd1",
          nature: "orangemm"
        }
      ],
      [
        "\u65CF",
        {
          color: "#ee9ac7",
          nature: "firemm"
        }
      ],
      [
        "\u664B",
        {
          color: "#f3c5ff",
          nature: "blackmm"
        }
      ],
      [
        "\u4FA0",
        {
          color: "#eeeeee",
          nature: "qunmm"
        }
      ],
      [
        "\u8D77",
        {
          color: "#c3f9ff",
          nature: "thundermm"
        }
      ],
      [
        "\u627F",
        {
          color: "#c3f9ff",
          nature: "thundermm"
        }
      ],
      [
        "\u8F6C",
        {
          color: "#c3f9ff",
          nature: "thundermm"
        }
      ],
      [
        "\u5408",
        {
          color: "#c3f9ff",
          nature: "thundermm"
        }
      ],
      [
        "\u8870",
        {
          color: "#c3f9ff",
          nature: "thundermm"
        }
      ],
      [
        "\u5174",
        {
          color: "#c3f9ff",
          nature: "thundermm"
        }
      ],
      [
        "\u68A6",
        {
          color: "#6affe2",
          nature: "watermm"
        }
      ],
      [
        "\u7591",
        {
          color: "#5a6968",
          nature: "graymm"
        }
      ],
      [
        "\u6162",
        {
          color: "#5a6968",
          nature: "graymm"
        }
      ],
      [
        "\u55D4",
        {
          color: "#5a6968",
          nature: "graymm"
        }
      ],
      [
        "\u7528\u95F4",
        {
          color: "#c3f9ff",
          nature: "thundermm"
        }
      ],
      [
        "\u6218\u5F79\u7BC7",
        {
          color: "#c3f9ff",
          nature: "thundermm",
          showName: "\u6218"
        }
      ],
      [
        "\u6B66\u5C06\u4F20",
        {
          color: "#c3f9ff",
          nature: "thundermm",
          showName: "\u4F20"
        }
      ],
      [
        "\u5C06",
        {
          nature: "firemm"
        }
      ],
      [
        "\u65B0\u6740",
        {
          color: "#fefedc",
          nature: "metalmm",
          showName: "\u65B0"
        }
      ],
      [
        "\u65E7",
        {
          color: "#a4a4a4",
          nature: "blackmm"
        }
      ],
      [
        "\u65E7\u754C",
        {
          color: "#a4a4a4",
          nature: "blackmm"
        }
      ],
      [
        "\u8282\u94BA",
        {
          color: "#a4a4a4",
          nature: "blackmm"
        }
      ],
      [
        "\u6BC5\u91CD",
        {
          color: "#a4a4a4",
          nature: "blackmm"
        }
      ],
      [
        "\u2605SP",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("SP")}`
        }
      ],
      [
        "\u2606SP",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("SP")}`
        }
      ],
      [
        "J.SP",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("SP")}`
        }
      ],
      [
        "K\u7CFB\u5217",
        {
          showName: "\uFF2B"
        }
      ],
      [
        "\u7ECF\u5178",
        {
          showName: "\u5178"
        }
      ],
      [
        "\u541B",
        {
          color: "#fefedc",
          nature: "shenmm"
        }
      ],
      [
        "\u9AB0\u5B50",
        {
          getSpan: () => {
            const span = document.createElement("span");
            span.style.fontFamily = "NonameSuits";
            span.textContent = "\u{1F3B2}";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u86C7",
        {
          getSpan: () => {
            const span = document.createElement("span");
            span.style.fontFamily = "NonameSuits";
            span.textContent = "\u{1F40D}";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u9A8F\u9A8A",
        {
          getSpan: () => {
            const span = document.createElement("span");
            span.style.fontFamily = "NonameSuits";
            span.textContent = "\u{1F40E}";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u8D5B\u9A6C",
        {
          getSpan: () => {
            const span = document.createElement("span");
            span.style.fontFamily = "NonameSuits";
            span.textContent = "\u{1F3C7}";
            return span.outerHTML;
          }
        }
      ],
      [
        "SP",
        {
          getSpan: () => {
            const span = document.createElement("span"), style = span.style;
            style.writingMode = style.webkitWritingMode = "horizontal-tb";
            style.fontFamily = "MotoyaLMaru";
            style.transform = "scaleY(0.85)";
            span.textContent = "SP";
            return span.outerHTML;
          }
        }
      ],
      [
        "OL",
        {
          getSpan: () => {
            const span = document.createElement("span"), style = span.style;
            style.writingMode = style.webkitWritingMode = "horizontal-tb";
            style.fontFamily = "MotoyaLMaru";
            style.transform = "scaleY(0.85)";
            span.textContent = "OL";
            return span.outerHTML;
          }
        }
      ],
      [
        "RE",
        {
          getSpan: () => {
            const span = document.createElement("span"), style = span.style;
            style.writingMode = style.webkitWritingMode = "horizontal-tb";
            style.fontFamily = "MotoyaLMaru";
            style.transform = "scaleY(0.85)";
            span.textContent = "RE";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u624B\u6740",
        {
          getSpan: (prefix, name2) => {
            const simple = lib.config.buttoncharacter_prefix == "simple", span = document.createElement("span");
            if (lib.characterPack.shiji && name2 in lib.characterPack.shiji) {
              for (const entry of Object.entries(lib.characterSort.shiji)) {
                if (!entry[1].includes(name2)) {
                  continue;
                }
                prefix = get.translation(entry[0]).slice(-1);
                break;
              }
              if (!simple) {
                span.style.color = "#def7ca";
                span.dataset.nature = "watermm";
              }
              span.innerHTML = prefix;
            } else if (simple) {
              span.textContent = "\u624B\u6740";
            } else {
              span.style.fontFamily = "NonameSuits";
              span.textContent = "\u{1F4F1}";
            }
            return span.outerHTML;
          }
        }
      ],
      [
        "\u793C",
        {
          color: "#f0cf13",
          nature: "shenmm"
        }
      ],
      [
        "\u5C04",
        {
          color: "#f0cf13",
          nature: "shenmm"
        }
      ],
      [
        "\u4E66",
        {
          color: "#f0cf13",
          nature: "shenmm"
        }
      ],
      [
        "\u6570",
        {
          color: "#f0cf13",
          nature: "shenmm"
        }
      ],
      [
        "\u5FA1",
        {
          color: "#f0cf13",
          nature: "shenmm"
        }
      ],
      [
        "\u624B\u6740\u4E50",
        {
          showName: "\u4E50",
          color: "#f0cf13",
          nature: "shenmm"
        }
      ],
      [
        "TW",
        {
          getSpan: () => {
            const span = document.createElement("span"), style = span.style;
            style.writingMode = style.webkitWritingMode = "horizontal-tb";
            style.fontFamily = "MotoyaLMaru";
            style.transform = "scaleY(0.85)";
            span.textContent = "TW";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u6C49\u672B",
        {
          showName: "\u6C49",
          color: "#fefedc",
          nature: "shenmm"
        }
      ],
      [
        "\u6C49\u672B\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u6C49\u672B")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u7EB5\u6A2A",
        {
          color: "#ffff5e",
          nature: "shenmm"
        }
      ],
      [
        "\u957F\u5B89",
        {
          showName: "\u9550",
          color: "#40e0d0",
          nature: "shenmm"
        }
      ],
      [
        "\u957F\u5B89\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u957F\u5B89")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u6E2D\u5357",
        {
          showName: "\u6E2D",
          color: "#2a17d5",
          nature: "shenmm"
        }
      ],
      [
        "\u6E2D\u5357\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u6E2D\u5357")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "TW\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("TW")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "TW\u5C06",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("TW")}${get.prefixSpan("\u5C06")}`
        }
      ],
      [
        "OL\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("OL")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u65E7\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u65E7")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u65E7\u664B",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u65E7")}${get.prefixSpan("\u664B")}`
        }
      ],
      [
        "\u65B0\u6740SP",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u65B0\u6740")}${get.prefixSpan("SP")}`
        }
      ],
      [
        "\u754CSP",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u754C")}${get.prefixSpan("SP")}`
        }
      ],
      [
        "S\u7279\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u2605")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u624B\u6740\u754C",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u624B\u6740")}${get.prefixSpan("\u754C")}`
        }
      ],
      [
        "\u624B\u6740SP",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u624B\u6740")}${get.prefixSpan("SP")}`
        }
      ],
      [
        "\u6218\u5F79\u7BC7\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u6218\u5F79\u7BC7")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u661F",
        {
          color: "#ffd700",
          nature: "glodenmm"
        }
      ],
      [
        "OL\u754C",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("OL")}${get.prefixSpan("\u754C")}`
        }
      ],
      [
        "OL\u8C0B",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("OL")}${get.prefixSpan("\u8C0B")}`
        }
      ],
      [
        "\u65B0\u6740\u8C0B",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u65B0\u6740")}${get.prefixSpan("\u8C0B")}`
        }
      ],
      [
        "\u7ECF\u5178\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u7ECF\u5178")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u65E7\u8C0B",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u65E7")}${get.prefixSpan("\u8C0B")}`
        }
      ],
      [
        "\u624B\u6740\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u624B\u6740")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u9F99",
        {
          color: "#ff0000",
          nature: "firemm"
        }
      ],
      [
        "\u6843",
        {
          color: "#FFC0CB",
          nature: "firemm"
        }
      ],
      [
        "\u6843\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u6843")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u7384",
        {
          color: "#000000",
          nature: "metalmm"
        }
      ],
      [
        "\u8346",
        {
          color: "#00ff00",
          nature: "firemm"
        }
      ],
      [
        "\u8346\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u8346")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u9B42",
        {
          color: "#ffff99",
          nature: "firemm"
        }
      ],
      [
        "\u97E9\u6C0F",
        {
          color: "#ffff99",
          nature: "firemm"
        }
      ],
      [
        "\u5E7B",
        {
          color: "#ffff99",
          nature: "firemm"
        }
      ],
      [
        "\u6807",
        {
          color: "#912cee",
          nature: "metalmm"
        }
      ],
      [
        "\u7262",
        {
          color: "#EEEE00",
          nature: "blackmm"
        }
      ],
      [
        "\u7262\u795E",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("\u7262")}${get.prefixSpan("\u795E")}`
        }
      ],
      [
        "\u53CB",
        {
          color: "#AAABFF",
          nature: "blackmm"
        }
      ],
      [
        "\u9AA5",
        {
          color: "#AAABFF",
          nature: "blackmm"
        }
      ],
      [
        "\u4E5D\u9F0E",
        {
          showName: "\u9F0E",
          color: "#ffccff",
          nature: "blackmm"
        }
      ],
      [
        "SCL",
        {
          showName: "\u7AF6",
          color: "#fefedc",
          nature: "soilmm"
        }
      ],
      [
        "\u6C49",
        {
          color: "#ffd700",
          nature: "metalmm"
        }
      ],
      [
        "OL\u4E50",
        {
          showName: "\u4E50",
          color: "#dab71b",
          nature: "firemm"
        }
      ],
      [
        "\u70C8",
        {
          color: "#8B0000",
          nature: "firemm"
        }
      ],
      [
        "\u71D5\u5E7D",
        {
          showName: "\u5E7D",
          color: "#ff6a6a",
          nature: "redmm"
        }
      ],
      [
        "\u5A01",
        {
          color: "#ff9966",
          nature: "glodenmm"
        }
      ],
      [
        "\u52BF",
        {
          color: "#7d26cd",
          nature: "purplemm"
        }
      ],
      [
        "TW\u8C0B",
        {
          /**
           * @returns {string}
           */
          getSpan: () => `${get.prefixSpan("TW")}${get.prefixSpan("\u8C0B")}`
        }
      ],
      [
        "\u95EA",
        {
          color: "#00bfff",
          nature: "watermm"
        }
      ],
      [
        "ddd",
        {
          showName: "3D",
          color: "#edb5b5",
          nature: "watermm"
        }
      ],
      [
        "\u8346\u626C",
        {
          showName: "\u626C",
          color: "#ffcc99",
          nature: "thundermm"
        }
      ],
      [
        "\u9B54",
        {
          color: "#2e002e",
          nature: "firemm"
        }
      ],
      [
        "\u6625\u79CB",
        {
          color: "#10e98e",
          nature: "thundermm"
        }
      ],
      [
        "\u9752\u53F2",
        {
          getSpan: () => {
            const span = document.createElement("span");
            span.style.fontFamily = "NonameSuits";
            span.textContent = "\u{1F4DA}";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u90A3\u5154",
        {
          getSpan: () => {
            const span = document.createElement("span");
            span.style.fontFamily = "NonameSuits";
            span.textContent = "\u{1F430}";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u98CE\u4E91",
        {
          getSpan: () => {
            const span = document.createElement("span");
            span.style.fontFamily = "NonameSuits";
            span.textContent = "\u2601\uFE0F";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u723B",
        {
          getSpan: () => {
            const span = document.createElement("span");
            span.style.fontFamily = "NonameSuits";
            span.textContent = "\u262F";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u5FCD",
        {
          color: "#180a29",
          nature: "thundermm"
        }
      ],
      [
        "\u72C2",
        {
          color: "#8B00FF",
          nature: "firemm"
        }
      ],
      [
        "\u7EF6",
        {
          color: "#8B00FF",
          nature: "shenmm"
        }
      ],
      [
        "\u6B27\u9646",
        {
          getSpan: () => {
            const span = document.createElement("span"), style = span.style;
            style.writingMode = style.webkitWritingMode = "horizontal-tb";
            style.fontFamily = "MotoyaLMaru";
            style.transform = "scaleY(0.85)";
            span.textContent = "EU";
            return span.outerHTML;
          }
        }
      ],
      [
        "PE",
        {
          getSpan: () => {
            const span = document.createElement("span"), style = span.style;
            style.writingMode = style.webkitWritingMode = "horizontal-tb";
            style.fontFamily = "MotoyaLMaru";
            style.transform = "scaleY(0.85)";
            span.textContent = "PE";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u667A\u5C06",
        {
          showName: "\u667A",
          color: "#99e2ff",
          nature: "firemm"
        }
      ],
      [
        "\u95EA\u8000",
        {
          showName: "\u95EA",
          color: "#c282b2",
          nature: "keymm"
        }
      ],
      [
        "\u95EA\u8000\u6218\u59EC",
        {
          getSpan: () => {
            const span = document.createElement("span");
            span.style.fontFamily = "NonameSuits";
            span.style.color = "#c282b2";
            span.dataset.nature = "keymm";
            span.textContent = "\u2605";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u9886\u4E3B",
        {
          color: "#2e002e",
          nature: "firemm"
        }
      ],
      [
        "\u5F90\u5156",
        {
          showName: "\u5F90",
          color: "#ff0000",
          nature: "firemm"
        }
      ],
      [
        "\u6709",
        {
          color: "#dd9420",
          nature: "firemm"
        }
      ],
      [
        "\u6587\u5FC3\u96D5\u9F99",
        {
          showName: "\u6587",
          color: "#ffffff",
          nature: "firemm"
        }
      ],
      [
        "26",
        {
          getSpan: () => {
            const span = document.createElement("span"), style = span.style;
            style.writingMode = style.webkitWritingMode = "horizontal-tb";
            style.fontFamily = "MotoyaLMaru";
            style.transform = "scaleY(0.85)";
            span.textContent = "26";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u96C6\u871C",
        {
          color: "#e3d660",
          nature: "metalmm"
        }
      ],
      [
        "\u96C1\u7FCE",
        {
          getSpan: () => {
            const span = document.createElement("span");
            span.style.fontFamily = "NonameSuits";
            span.textContent = "\u{1FAB6}";
            return span.outerHTML;
          }
        }
      ],
      [
        "\u7F18",
        {
          color: "#e8a0b7",
          nature: "woodmm"
        }
      ],
      [
        "\u864E\u7262",
        {
          color: "#5A2A1C",
          nature: "firemm"
        }
      ]
    ]));
    __publicField(this, "groupnature", {
      shen: "shen",
      wei: "water",
      shu: "soil",
      wu: "wood",
      qun: "qun",
      western: "thunder",
      key: "key",
      jin: "thunder",
      ye: "thunder",
      devil: "devil"
    });
    __publicField(this, "lineColor", /* @__PURE__ */ new Map([
      ["fire", [255, 146, 68]],
      ["yellow", [255, 255, 122]],
      ["blue", [150, 202, 255]],
      ["green", [141, 255, 216]],
      ["ice", [59, 98, 115]],
      ["thunder", [141, 216, 255]],
      ["kami", [90, 118, 99]],
      ["white", [255, 255, 255]],
      ["poison", [104, 221, 127]],
      ["brown", [195, 161, 223]],
      ["legend", [233, 131, 255]]
    ]));
    __publicField(this, "selectGroup", ["shen", "devil"]);
    __publicField(this, "phaseName", ["phaseZhunbei", "phaseJudge", "phaseDraw", "phaseUse", "phaseDiscard", "phaseJieshu"]);
    __publicField(this, "quickVoice", [
      "\u6211\u4ECE\u672A\u89C1\u8FC7\u5982\u6B64\u539A\u989C\u65E0\u803B\u4E4B\u4EBA\uFF01",
      "\u8FD9\u6CE2\u4E0D\u4E8F",
      "\u8BF7\u6536\u4E0B\u6211\u7684\u819D\u76D6",
      "\u4F60\u548B\u4E0D\u4E0A\u5929\u5462",
      "\u653E\u5F00\u6211\u7684\u961F\u53CB\uFF0C\u51B2\u6211\u6765",
      "\u4F60\u968F\u4FBF\u6740\uFF0C\u95EA\u4E0D\u4E86\u7B97\u6211\u8F93",
      "\u89C1\u8BC1\u5947\u8FF9\u7684\u65F6\u523B\u5230\u4E86",
      "\u80FD\u4E0D\u80FD\u5FEB\u4E00\u70B9\u554A\uFF0C\u5175\u8D35\u795E\u901F\u554A",
      "\u4E3B\u516C\uFF0C\u522B\u5F00\u67AA\uFF0C\u81EA\u5DF1\u4EBA",
      "\u5C0F\u5185\u518D\u4E0D\u8DF3\uFF0C\u540E\u9762\u8FD8\u600E\u4E48\u73A9\u513F\u554A",
      "\u4F60\u4EEC\u5FCD\u5FC3\uFF0C\u5C31\u8FD9\u4E48\u8BA9\u6211\u9171\u6CB9\u4E86\uFF1F",
      "\u6211\uFF0C\u6211\u60F9\u4F60\u4EEC\u4E86\u5417",
      "\u59D1\u5A18\uFF0C\u4F60\u771F\u662F\u6761\u6C49\u5B50",
      "\u4E09\u5341\u516D\u8BA1\uFF0C\u8D70\u4E3A\u4E0A\uFF0C\u5BB9\u6211\u53BB\u53BB\u4FBF\u56DE",
      "\u4EBA\u5FC3\u6563\u4E86\uFF0C\u961F\u4F0D\u4E0D\u597D\u5E26\u554A",
      "\u660F\u541B\uFF0C\u660F\u541B\u554A\uFF01",
      "\u98CE\u5439\u9E21\u86CB\u58F3\uFF0C\u724C\u53BB\u4EBA\u5B89\u4E50",
      "\u5C0F\u5185\u554A\uFF0C\u60A8\u8001\u60A0\u7740\u70B9\u513F",
      "\u4E0D\u597D\u610F\u601D\uFF0C\u521A\u624D\u5361\u4E86",
      "\u4F60\u53EF\u4EE5\u6253\u5F97\u518D\u70C2\u4E00\u70B9\u5417",
      "\u54E5\u4EEC\uFF0C\u7ED9\u529B\u70B9\u513F\u884C\u561B",
      "\u54E5\u54E5\uFF0C\u4EA4\u4E2A\u670B\u53CB\u5427",
      "\u59B9\u5B50\uFF0C\u4EA4\u4E2A\u670B\u53CB\u5427"
    ]);
    __publicField(this, "InitFilter", {
      noZhuHp: "\u4E0D\u4EAB\u53D7\u4E3B\u516C\u7684\u989D\u5916\u4F53\u529B\u4E0A\u9650",
      noZhuSkill: "\u4E0D\u4EAB\u53D7\u5730\u4E3B\u7684\u989D\u5916\u6280\u80FD"
    });
  }
  get relatedTrigger() {
    return __privateGet(this, _relatedTrigger);
  }
  get poptip() {
    return __privateGet(this, _poptip);
  }
  listenEnd(node) {
    if (!node._listeningEnd) {
      node._listeningEnd = true;
      node.listenTransition(function() {
        delete node._listeningEnd;
        if (node._onEndMoveDelete) {
          node.moveDelete(node._onEndMoveDelete);
        } else if (node._onEndDelete) {
          node.delete();
        }
        node._transitionEnded = true;
      });
    }
  }
  setDoudizhuConfigIntro(node, link, _value, config) {
    let info = "";
    if (config.name === "\u52A0\u5F3A\u5730\u4E3B") {
      info = link !== "disabled" && Object.hasOwn(config.item, link) ? get.translation(link + "_info") : "";
    } else if (config.name === "\u3016\u98DE\u626C\u3017\u7248\u672C") {
      const skill = { online: "feiyang", mobile: "mbfeiyang", decade: "dcfeiyang" }[link];
      info = skill ? get.translation(skill + "_info") : "";
    } else if (config.name === "\u519C\u6C11\u9057\u4EA7") {
      info = { online: "\u4E00\u540D\u519C\u6C11\u6B7B\u4EA1\u540E\uFF0C\u53E6\u4E00\u540D\u519C\u6C11\u6478\u4E00\u5F20\u724C\u3002", mobile: "\u4E00\u540D\u519C\u6C11\u6B7B\u4EA1\u540E\uFF0C\u53E6\u4E00\u540D\u519C\u6C11\u9009\u62E9\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B\u3002", decade: "\u4E00\u540D\u519C\u6C11\u6B7B\u4EA1\u540E\uFF0C\u53E6\u4E00\u540D\u519C\u6C11\u4E0D\u83B7\u5F97\u989D\u5916\u6548\u679C\u3002" }[link] || "";
    }
    if (info) {
      lib.setIntro(node, (uiintro) => {
        uiintro._place_text = uiintro.add(`<div class="text" style="display:inline">${info}</div>`);
      });
    }
  }
  getErrorTip(msg) {
    if (typeof msg != "string") {
      try {
        msg = msg.toString();
        if (typeof msg != "string") {
          throw new Error("err");
        }
      } catch (_) {
        throw new Error("\u4F20\u53C2\u9519\u8BEF:" + msg);
      }
    }
    if (msg.startsWith("Uncaught ")) {
      msg = msg.slice(9);
    }
    let newMessage = msg;
    if (/RangeError/.test(newMessage)) {
      if (newMessage.includes("Maximum call stack size exceeded")) {
        newMessage = "\u5806\u6808\u6EA2\u51FA";
      } else if (/argument must be between 0 and 20/.test(newMessage)) {
        let funName = newMessage.slice(newMessage.indexOf("RangeError: ") + 12, newMessage.indexOf(")") + 1);
        newMessage = funName + "\u53C2\u6570\u5FC5\u987B\u57280\u548C20\u4E4B\u95F4";
      } else {
        newMessage = "\u4F20\u9012\u9519\u8BEF\u503C\u5230\u6570\u503C\u8BA1\u7B97\u65B9\u6CD5";
      }
    } else if (/ReferenceError/.test(newMessage)) {
      let messageName;
      if (newMessage.includes("is not defined")) {
        messageName = newMessage.replace("ReferenceError: ", "").replace(" is not defined", "");
        newMessage = "\u5F15\u7528\u4E86\u4E00\u4E2A\u672A\u5B9A\u4E49\u7684\u53D8\u91CF\uFF1A" + messageName;
      } else if (newMessage.includes("invalid assignment left-hand side")) {
        newMessage = "\u8D4B\u503C\u8FD0\u7B97\u7B26\u6216\u6BD4\u8F83\u8FD0\u7B97\u7B26\u4E0D\u5339\u914D";
      } else if (newMessage.includes("Octal literals are not allowed in strict mode")) {
        newMessage = "\u516B\u8FDB\u5236\u5B57\u9762\u91CF\u4E0E\u516B\u8FDB\u5236\u8F6C\u4E49\u5E8F\u5217\u8BED\u6CD5\u5DF2\u7ECF\u88AB\u5E9F\u5F03";
      } else if (newMessage.includes("Illegal 'use strict' directive in function with non-simple parameter list")) {
        newMessage = "'use strict'\u6307\u4EE4\u4E0D\u80FD\u4F7F\u7528\u5728\u5E26\u6709\u2018\u975E\u7B80\u5355\u53C2\u6570\u2019\u5217\u8868\u7684\u51FD\u6570";
      } else if (newMessage.includes("Invalid left-hand side in assignment")) {
        newMessage = "\u8D4B\u503C\u4E2D\u7684\u5DE6\u4FA7\u65E0\u6548\uFF0C\u5373number\uFF0Cstring\u7B49\u4E0D\u53EF\u8D4B\u503C\u7684\u975E\u53D8\u91CF\u6570\u636E";
      }
    } else if (/SyntaxError/.test(newMessage)) {
      let messageName;
      if (newMessage.includes("Unexpected token ")) {
        messageName = newMessage.replace("SyntaxError: Unexpected token ", "");
        newMessage = "\u4F7F\u7528\u4E86\u672A\u5B9A\u4E49\u6216\u9519\u8BEF\u7684\u8BED\u6CD5 : (" + messageName + ")";
      } else if (newMessage.includes("Block-scoped declarations (let, const, function, class) not yet supported outside strict mode")) {
        newMessage = "\u8BF7\u5728\u4E25\u683C\u6A21\u5F0F\u4E0B\u8FD0\u884Clet\uFF0Cconst\uFF0Cclass";
      } else if (newMessage.includes("for-of loop variable declaration may not have an initializer.")) {
        newMessage = "for...of \u5FAA\u73AF\u7684\u5934\u90E8\u5305\u542B\u6709\u521D\u59CB\u5316\u8868\u8FBE\u5F0F";
      } else if (newMessage.includes("for-in loop variable declaration may not have an initializer.")) {
        newMessage = "for...in \u5FAA\u73AF\u7684\u5934\u90E8\u5305\u542B\u6709\u521D\u59CB\u5316\u8868\u8FBE\u5F0F";
      } else if (newMessage.includes("Delete of an unqualified identifier in strict mode.")) {
        newMessage = "\u666E\u901A\u53D8\u91CF\u4E0D\u80FD\u901A\u8FC7 delete \u64CD\u4F5C\u7B26\u6765\u5220\u9664";
      } else if (newMessage.includes("Unexpected identifier")) {
        newMessage = "\u4E0D\u5408\u6CD5\u7684\u6807\u8BC6\u7B26\u6216\u9519\u8BEF\u7684\u8BED\u6CD5";
      } else if (newMessage.includes("Invalid or unexpected token")) {
        newMessage = "\u975E\u6CD5\u7684\u6216\u8005\u4E0D\u671F\u671B\u51FA\u73B0\u7684\u6807\u8BB0\u7B26\u53F7\u51FA\u73B0\u5728\u4E0D\u8BE5\u51FA\u73B0\u7684\u4F4D\u7F6E";
      } else if (newMessage.includes("Invalid regular expression flags")) {
        newMessage = "\u65E0\u6548\u7684\u6B63\u5219\u8868\u8FBE\u5F0F\u7684\u6807\u8BB0";
      } else if (newMessage.includes("missing ) after argument list")) {
        newMessage = "\u53C2\u6570\u5217\u8868\u540E\u9762\u7F3A\u5C11 ')' (\u4E22\u5931\u8FD0\u7B97\u7B26\u6216\u8005\u8F6C\u4E49\u5B57\u7B26\u7B49)";
      } else if (newMessage.includes("Invalid shorthand property initializer")) {
        newMessage = "\u5728\u5B9A\u4E49\u4E00\u4E2A{}\u5BF9\u8C61\u65F6\uFF0C\u5E94\u8BE5\u4F7F\u7528':'\u800C\u4E0D\u662F'='";
      } else if (newMessage.includes("Missing initializer in const declaration")) {
        newMessage = "\u5728\u4F7F\u7528const\u5B9A\u4E49\u4E00\u4E2A\u5BF9\u8C61\u65F6\uFF0C\u5FC5\u987B\u6307\u5B9A\u521D\u59CB\u503C";
      } else if (newMessage.includes("Unexpected number") || newMessage.includes("Unexpected string")) {
        newMessage = "\u5728\u5B9A\u4E49\u51FD\u6570\u65F6\uFF0C\u51FD\u6570\u53C2\u6570\u5FC5\u987B\u4E3A\u5408\u6CD5\u6807\u8BB0\u7B26";
      } else if (newMessage.includes("Unexpected end of input")) {
        newMessage = "\u9057\u6F0F\u4E86\u7B26\u53F7\u6216\u7B26\u53F7\u987A\u5E8F\u4E0D\u5BF9(\u5C0F\u62EC\u53F7\uFF0C\u82B1\u62EC\u53F7\u7B49)";
      } else if (newMessage.includes("has already been declared")) {
        messageName = newMessage.replace("SyntaxError: Identifier ", "").replace(" has already been declared", "");
        newMessage = messageName + "\u53D8\u91CF\u5DF2\u7ECF\u88AB\u58F0\u660E\u8FC7\uFF0C\u4E0D\u80FD\u88AB\u91CD\u65B0\u58F0\u660E";
      } else if (newMessage.includes("Duplicate parameter name not allowed in this context")) {
        newMessage = "\u53C2\u6570\u540D\u4E0D\u5141\u8BB8\u91CD\u590D";
      } else if (newMessage.includes("Unexpected reserved word") || newMessage.includes("Unexpected strict mode reserved word")) {
        newMessage = "\u4FDD\u7559\u5B57\u88AB\u7528\u4F5C\u6807\u8BB0\u7B26";
      }
    } else if (/TypeError/.test(newMessage)) {
      let messageName;
      if (newMessage.includes(" is not a function")) {
        messageName = newMessage.replace("TypeError: ", "").replace(" is not a function", "");
        newMessage = messageName + "\u4E0D\u662F\u4E00\u4E2A\u51FD\u6570";
      } else if (newMessage.includes(" is not a constructor")) {
        messageName = newMessage.replace("TypeError: ", "").replace(" is not a constructor", "");
        newMessage = messageName + "\u4E0D\u662F\u4E00\u4E2A\u6784\u9020\u51FD\u6570";
      } else if (newMessage.includes("Cannot read property")) {
        messageName = newMessage.replace("TypeError: Cannot read property ", "").replace(" of null", "").replace(" of undefined", "");
        let ofName = newMessage.slice(newMessage.indexOf(" of ") + 4);
        newMessage = "\u65E0\u6CD5\u8BFB\u53D6'" + ofName + "'\u7684\u5C5E\u6027\u503C" + messageName;
      } else if (newMessage.includes("Cannot read properties")) {
        messageName = newMessage.slice(newMessage.indexOf("reading '") + 9, -2);
        let ofName = newMessage.slice(newMessage.indexOf(" of ") + 4, newMessage.indexOf("(") - 1);
        newMessage = "\u65E0\u6CD5\u8BFB\u53D6'" + ofName + "'\u7684\u5C5E\u6027\u503C" + messageName;
      } else if (newMessage.includes("Property description must be an object")) {
        messageName = newMessage.replace("TypeError: Property description must be an object: ", "");
        newMessage = messageName + "\u662F\u975E\u5BF9\u8C61\u7C7B\u578B\u7684\u503C";
      } else if (newMessage.includes("Cannot assign to read only property ")) {
        messageName = newMessage.slice(47, newMessage.lastIndexOf(" of ") + 1);
        newMessage = messageName + "\u5C5E\u6027\u7981\u6B62\u5199\u5165";
      } else if (newMessage.includes("Object prototype may only be an Object or null")) {
        newMessage = messageName + "\u5BF9\u8C61\u539F\u578B\u53EA\u80FD\u662F\u5BF9\u8C61\u6216null";
      } else if (newMessage.includes("Cannot create property")) {
        messageName = newMessage.slice(newMessage.indexOf("'") + 1);
        messageName = messageName.slice(0, messageName.indexOf("'"));
        let obj = newMessage.slice(newMessage.indexOf(messageName) + 16);
        newMessage = obj + "\u4E0D\u80FD\u6DFB\u52A0\u6216\u4FEE\u6539'" + messageName + "'\u5C5E\u6027\uFF0C\u4EFB\u4F55 Primitive \u503C\u90FD\u4E0D\u5141\u8BB8\u6709property";
      } else if (newMessage.includes("Can't add property") && newMessage.includes("is not extensible")) {
        newMessage = "\u5BF9\u8C61\u4E0D\u53EF\u6DFB\u52A0\u5C5E\u6027\uFF08\u4E0D\u53EF\u6269\u5C55\uFF09";
      } else if (newMessage.includes("Cannot redefine property")) {
        messageName = newMessage.slice(37);
        newMessage = messageName + "\u4E0D\u53EF\u914D\u7F6E";
      } else if (newMessage.includes("Converting circular structure to JSON")) {
        messageName = newMessage.slice(37);
        newMessage = "JSON.stringify() \u65B9\u6CD5\u5904\u7406\u5FAA\u73AF\u5F15\u7528\u7ED3\u6784\u7684JSON\u4F1A\u5931\u8D25";
      } else if (newMessage.includes("Cannot use 'in' operator to search for ")) {
        newMessage = "in\u4E0D\u80FD\u7528\u6765\u5728\u5B57\u7B26\u4E32\u3001\u6570\u5B57\u6216\u8005\u5176\u4ED6\u57FA\u672C\u7C7B\u578B\u7684\u6570\u636E\u4E2D\u8FDB\u884C\u68C0\u7D22";
      } else if (newMessage.includes("Right-hand side of 'instanceof' is not an object")) {
        newMessage = "instanceof \u64CD\u4F5C\u7B26 \u5E0C\u671B\u53F3\u8FB9\u7684\u64CD\u4F5C\u6570\u4E3A\u4E00\u4E2A\u6784\u9020\u5BF9\u8C61\uFF0C\u5373\u4E00\u4E2A\u6709 prototype \u5C5E\u6027\u4E14\u53EF\u4EE5\u8C03\u7528\u7684\u5BF9\u8C61";
      } else if (newMessage.includes("Assignment to constant variable")) {
        newMessage = "const\u5B9A\u4E49\u7684\u53D8\u91CF\u4E0D\u53EF\u4FEE\u6539";
      } else if (newMessage.includes("Cannot delete property")) {
        newMessage = "\u4E0D\u53EF\u914D\u7F6E\u7684\u5C5E\u6027\u4E0D\u80FD\u5220\u9664";
      } else if (newMessage.includes("which has only a getter")) {
        newMessage = "\u4EC5\u8BBE\u7F6E\u4E86getter\u7279\u6027\u7684\u5C5E\u6027\u4E0D\u53EF\u88AB\u8D4B\u503C";
      } else if (newMessage.includes("called on incompatible receiver undefined")) {
        newMessage = "this\u63D0\u4F9B\u7684\u7ED1\u5B9A\u5BF9\u8C61\u4E0E\u9884\u671F\u7684\u4E0D\u5339\u914D";
      }
    } else if (/URIError/.test(newMessage)) {
      newMessage = "\u4E00\u4E2A\u4E0D\u5408\u6CD5\u7684URI";
    } else if (/EvalError/.test(newMessage)) {
      newMessage = "\u975E\u6CD5\u8C03\u7528 eval()";
    } else if (/InternalError/.test(newMessage)) {
      if (newMessage.includes("too many switch cases")) {
        newMessage = "\u8FC7\u591Acase\u5B50\u53E5";
      } else if (newMessage.includes("too many parentheses in regular expression")) {
        newMessage = "\u6B63\u5219\u8868\u8FBE\u5F0F\u4E2D\u62EC\u53F7\u8FC7\u591A";
      } else if (newMessage.includes("array initializer too large")) {
        newMessage = "\u8D85\u51FA\u6570\u7EC4\u5927\u5C0F\u7684\u9650\u5236";
      } else if (newMessage.includes("too much recursion")) {
        newMessage = "\u9012\u5F52\u8FC7\u6DF1";
      }
    }
    if (newMessage != msg) {
      return newMessage;
    }
  }
  setIntro(node, func, left) {
    if (lib.config.touchscreen) {
      if (left) {
        node.listen(ui.click.touchintro);
      } else {
        lib.setLongPress(node, ui.click.intro);
      }
    } else {
      if (left) {
        node.listen(ui.click.intro);
      }
      if (lib.config.hover_all && !lib.device) {
        lib.setHover(node, ui.click.hoverplayer);
      }
      if (lib.config.right_info) {
        node.oncontextmenu = ui.click.rightplayer;
      }
    }
    if (func) {
      node._customintro = func;
    }
  }
  setPopped(node, func, width, height, forceclick, paused2) {
    node._poppedfunc = func;
    node._poppedwidth = width;
    node._poppedheight = height;
    if (forceclick) {
      node.forceclick = true;
    }
    if (lib.config.touchscreen || forceclick) {
      node.listen(ui.click.hoverpopped);
    } else {
      node.addEventListener("mouseenter", ui.click.hoverpopped);
    }
    if (paused2) {
      node._paused2 = true;
    }
  }
  placePoppedDialog(dialog, e) {
    if (dialog._place_text) {
      if (dialog._place_text.firstChild.offsetWidth >= 190 || dialog._place_text.firstChild.offsetHeight >= 30) {
        dialog._place_text.style.marginLeft = "14px";
        dialog._place_text.style.marginRight = "14px";
        dialog._place_text.style.textAlign = "left";
        dialog._place_text.style.width = "calc(100% - 28px)";
      }
    }
    if (e.touches && e.touches[0]) {
      e = e.touches[0];
    }
    var height = Math.min(ui.window.offsetHeight - 20, dialog.content.scrollHeight);
    if (dialog._mod_height) {
      height += dialog._mod_height;
    }
    dialog.style.height = height + "px";
    if (e.clientX / game.documentZoom < ui.window.offsetWidth / 2) {
      dialog.style.left = e.clientX / game.documentZoom + 10 + "px";
    } else {
      dialog.style.left = e.clientX / game.documentZoom - dialog.offsetWidth - 10 + "px";
    }
    var idealtop = (e.clientY || 0) / game.documentZoom - dialog.offsetHeight / 2;
    if (typeof idealtop != "number" || isNaN(idealtop) || idealtop <= 5) {
      idealtop = 5;
    } else if (idealtop + dialog.offsetHeight + 10 > ui.window.offsetHeight) {
      idealtop = ui.window.offsetHeight - 10 - dialog.offsetHeight;
    }
    dialog.style.top = idealtop + "px";
  }
  setHover(node, func, hoveration, width) {
    node._hoverfunc = func;
    if (typeof hoveration == "number") {
      node._hoveration = hoveration;
    }
    if (typeof width == "number") {
      node._hoverwidth = width;
    }
    node.addEventListener("mouseenter", ui.click.mouseenter);
    node.addEventListener("mouseleave", ui.click.mouseleave);
    node.addEventListener("mousedown", ui.click.mousedown);
    node.addEventListener("mousemove", ui.click.mousemove);
    return node;
  }
  setScroll(node) {
    node.ontouchstart = ui.click.touchStart;
    node.ontouchmove = ui.click.touchScroll;
    node.style.webkitOverflowScrolling = "touch";
    return node;
  }
  setMousewheel(node) {
    if (lib.config.mousewheel) {
      node.onmousewheel = ui.click.mousewheel;
    }
  }
  setLongPress(node, func) {
    node.addEventListener("touchstart", ui.click.longpressdown);
    node.addEventListener("touchend", ui.click.longpresscancel);
    node._longpresscallback = func;
    return node;
  }
  updateCanvas(time) {
    if (lib.canvasUpdates.length === 0) {
      lib.status.canvas = false;
      return false;
    }
    ui.canvas.width = ui.arena.offsetWidth;
    ui.canvas.height = ui.arena.offsetHeight;
    var ctx = ui.ctx;
    ctx.shadowBlur = 5;
    ctx.shadowColor = "rgba(0,0,0,0.3)";
    ctx.strokeStyle = "white";
    ctx.lineWidth = 3;
    ctx.save();
    for (var i = 0; i < lib.canvasUpdates.length; i++) {
      ctx.restore();
      ctx.save();
      var update = lib.canvasUpdates[i];
      if (!update.starttime) {
        update.starttime = time;
      }
      if (update(time - update.starttime, ctx) === false) {
        lib.canvasUpdates.splice(i--, 1);
      }
    }
  }
  run(time) {
    lib.status.time = time;
    for (var i = 0; i < lib.updates.length; i++) {
      if (!("_time" in lib.updates[i])) {
        lib.updates[i]._time = time;
      }
      if (lib.updates[i](time - lib.updates[i]._time - lib.status.delayed) === false) {
        lib.updates.splice(i--, 1);
      }
    }
    if (lib.updates.length) {
      lib.status.frameId = requestAnimationFrame(lib.run);
    } else {
      lib.status.time = 0;
      lib.status.delayed = 0;
    }
  }
  getUTC(date) {
    return date.getTime();
  }
  saveVideo() {
    if (_status.videoToSave) {
      game.export(
        lib.init.encode(JSON.stringify(_status.videoToSave)),
        "\u65E0\u540D\u6740 - \u5F55\u50CF - " + _status.videoToSave.name[0] + " - " + _status.videoToSave.name[1]
      );
    }
  }
  get zhanfa() {
    return __privateGet(this, _zhanfa);
  }
}
_relatedTrigger = /* @__PURE__ */ new WeakMap();
_poptip = /* @__PURE__ */ new WeakMap();
_zhanfa = /* @__PURE__ */ new WeakMap();
Library.prototype.config = void 0;
Library.prototype.configOL = void 0;
let lib = new Library();
let setLibrary = (instance) => {
  lib = instance || new Library();
  if (lib.config.dev) {
    window.lib = lib;
  }
};
const setAllPropertiesEnumerable = (object) => {
  Object.getOwnPropertyNames(object).forEach((propertyKey) => {
    if (propertyKey == "constructor") {
      return;
    }
    const propertyDescriptor = Object.getOwnPropertyDescriptor(object, propertyKey);
    if (!propertyDescriptor.enumerable) {
      propertyDescriptor.enumerable = true;
    }
    Object.defineProperty(object, propertyKey, propertyDescriptor);
  }, {});
  return object;
};
setAllPropertiesEnumerable(lib.element.Player.prototype);
const cardPrototype = setAllPropertiesEnumerable(lib.element.Card.prototype), vCardPrototype = setAllPropertiesEnumerable(lib.element.VCard.prototype);
Object.keys(vCardPrototype).forEach((key) => {
  Object.defineProperty(cardPrototype, key, Object.getOwnPropertyDescriptor(vCardPrototype, key));
});
setAllPropertiesEnumerable(lib.element.Button.prototype);
setAllPropertiesEnumerable(lib.element.GameEvent.prototype);
setAllPropertiesEnumerable(lib.element.Dialog.prototype);
setAllPropertiesEnumerable(lib.element.Control.prototype);
setAllPropertiesEnumerable(lib.element.Client.prototype);
setAllPropertiesEnumerable(lib.element.NodeWS.prototype);
export {
  Library,
  lib,
  setLibrary
};
