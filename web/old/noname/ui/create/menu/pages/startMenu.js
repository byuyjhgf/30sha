import { menuContainer, menuxpages, clickContainer, updateActive, updateActiveCard, menuUpdates, createConfig } from "../index.js";
import "../../../../../noname.js";
import { ui } from "../../../index.js";
import { _status } from "../../../../status/index.js";
import { lib } from "../../../../library/index.js";
import { get } from "../../../../get/index.js";
import { game } from "../../../../game/index.js";
const startMenu = function(connectMenu) {
  const cacheMenuContainer = menuContainer;
  const cacheMenuxpages = menuxpages;
  var start = cacheMenuxpages.shift();
  var rightPane = start.lastChild;
  let startButton = ui.create.div(".menubutton.round.highlight", "\u542F", start, function() {
    if (this.animating || this.classList.contains("dim")) {
      return;
    }
    var active2 = this.parentNode.querySelector(".active");
    if (active2) {
      if (connectMenu) {
        if (_status.waitingForPlayer) {
          var config = {};
          for (var i2 in lib.mode[lib.configOL.mode].connect) {
            if (i2 == "update") {
              continue;
            }
            config[i2.slice(8)] = get.config(i2, lib.configOL.mode);
          }
          config.zhinang_tricks = lib.config.connect_zhinang_tricks;
          config.characterPack = (lib.getOnlinePackList ? lib.getOnlinePackList("character") : lib.connectCharacterPack.slice(0));
          for (var __i = 0; __i < lib.config.connect_characters.length; __i++) {
            config.characterPack.remove(lib.config.connect_characters[__i]);
          }
          config.cardPack = (lib.getOnlinePackList ? lib.getOnlinePackList("card") : lib.connectCardPack.slice(0));
          for (var __i = 0; __i < lib.config.connect_cards.length; __i++) {
            config.cardPack.remove(lib.config.connect_cards[__i]);
          }
          if (game.online) {
            if (game.onlinezhu) {
              game.send("changeRoomConfig", config);
            }
          } else {
            game.broadcastAll(function(config2) {
              for (var i3 in config2) {
                lib.configOL[i3] = config2[i3];
              }
            }, config);
            if (lib.configOL.mode == "identity" && lib.configOL.identity_mode == "zhong" && game.connectPlayers) {
              for (var i2 = 0; i2 < game.connectPlayers.length; i2++) {
                game.connectPlayers[i2].classList.remove("unselectable2");
              }
              lib.configOL.number = 8;
              game.updateWaiting();
            }
            if (game.onlineroom) {
              game.send("server", "config", lib.configOL);
            }
            game.connectPlayers[0].chat("\u623F\u95F4\u8BBE\u7F6E\u5DF2\u66F4\u6539");
          }
        } else if (_status.enteringroom || _status.creatingroom) {
          lib.configOL.mode = active2.mode;
          if (_status.enteringroomserver) {
            game.saveConfig("connect_mode", lib.configOL.mode);
            var config = {};
            for (var i2 in lib.mode[lib.configOL.mode].connect) {
              if (i2 == "update") {
                continue;
              }
              config[i2.slice(8)] = get.config(i2, lib.configOL.mode);
            }
            config.zhinang_tricks = lib.config.connect_zhinang_tricks;
            config.characterPack = (lib.getOnlinePackList ? lib.getOnlinePackList("character") : lib.connectCharacterPack.slice(0));
            config.cardPack = (lib.getOnlinePackList ? lib.getOnlinePackList("card") : lib.connectCardPack.slice(0));
            for (var i2 = 0; i2 < lib.config.connect_characters.length; i2++) {
              config.characterPack.remove(lib.config.connect_characters[i2]);
            }
            for (var i2 = 0; i2 < lib.config.connect_cards.length; i2++) {
              config.cardPack.remove(lib.config.connect_cards[i2]);
            }
            config.banned = lib.config["connect_" + active2.mode + "_banned"];
            config.bannedcards = lib.config["connect_" + active2.mode + "_bannedcards"];
            game.send("server", "create", game.onlineKey, get.connectNickname(), lib.config.connect_avatar, config, active2.mode);
          } else {
            game.send("server", "create", game.onlineKey, get.connectNickname(), lib.config.connect_avatar);
          }
        } else {
          localStorage.setItem(lib.configprefix + "directstart", true);
          game.saveConfig("directstartmode", active2.mode);
          game.saveConfig("mode", "connect");
          ui.exitroom = ui.create.system(
            "\u9000\u51FA\u623F\u95F4",
            function() {
              game.saveConfig("directstartmode");
              game.reload();
            },
            true
          );
          game.switchMode(active2.mode);
          game.requireSandboxOn();
        }
        clickContainer.call(cacheMenuContainer, connectMenu);
      } else {
        game.saveConfig("mode", active2.mode);
        localStorage.setItem(lib.configprefix + "directstart", true);
        game.reload();
      }
    }
  });
  var clickMode = function() {
    if (this.classList.contains("unselectable")) {
      return;
    }
    var active2 = this.parentNode.querySelector(".active");
    if (active2 === this) {
      return;
    }
    active2.classList.remove("active");
    active2.link.remove();
    active2 = this;
    this.classList.add("active");
    if (this.link) {
      rightPane.appendChild(this.link);
    } else {
      this._initLink();
      rightPane.appendChild(this.link);
    }
    if (connectMenu) {
      if (updateActive) {
        updateActive();
      }
      if (updateActiveCard) {
        updateActiveCard();
      }
    }
  };
  var createModeConfig = function(mode, position) {
    var info = lib.mode[mode];
    var page = ui.create.div("");
    var node = ui.create.div(".menubutton.large", info.name, position, clickMode);
    node.mode = mode;
    var connectDisplayMap = {
      connect_player_number: null,
      connect_versus_mode: null
    };
    var updateConnectDisplayMap = function() {
      if (_status.waitingForPlayer) {
        if (connectDisplayMap.connect_player_number) {
          connectDisplayMap.connect_player_number.style.display = "none";
        }
        if (connectDisplayMap.connect_versus_mode) {
          connectDisplayMap.connect_versus_mode.style.display = "none";
        }
      }
    };
    if (connectMenu) {
      menuUpdates.push(updateConnectDisplayMap);
      if (mode == lib.config.connect_mode) {
        node.classList.add("active");
      }
    } else {
      if (mode == lib.config.mode) {
        node.classList.add("active");
      }
    }
    node._initLink = function() {
      node.link = page;
      var map = {};
      var infoconfig = connectMenu ? info.connect : info.config;
      if (infoconfig) {
        var hiddenNodes = [];
        var config = lib.config.mode_config[mode] || {};
        if (connectMenu) {
          infoconfig.connect_choose_timeout = {
            name: "\u51FA\u724C\u65F6\u9650",
            init: "30",
            item: {
              10: "10\u79D2",
              15: "15\u79D2",
              30: "30\u79D2",
              60: "60\u79D2",
              90: "90\u79D2"
            },
            connect: true,
            frequent: true
          };
          infoconfig.connect_observe = {
            name: "\u5141\u8BB8\u65C1\u89C2",
            init: true,
            connect: true
          };
          infoconfig.connect_observe_handcard = {
            name: "\u5141\u8BB8\u89C2\u770B\u624B\u724C",
            init: false,
            connect: true
          };
          infoconfig.connect_mount_combine = {
            name: "\u5408\u5E76\u5750\u9A91\u680F",
            init: false,
            connect: true
          };
        }
        for (var j in infoconfig) {
          if (j === "update") {
            continue;
          }
          var cfg = get.copy(infoconfig[j]);
          cfg._name = j;
          cfg.mode = mode;
          if (j in config) {
            cfg.init = config[j];
          } else {
            game.saveConfig(j, cfg.init, mode);
          }
          if (!cfg.onclick) {
            cfg.onclick = function(result) {
              var cfg2 = this._link.config;
              game.saveConfig(cfg2._name, result, mode);
              if (cfg2.onsave) {
                cfg2.onsave.call(this, result);
              }
              if (!_status.connectMode || game.online) {
                if (typeof cfg2.restart == "function") {
                  if (cfg2.restart()) {
                    startButton.classList.add("glowing");
                  }
                } else if (cfg2.restart) {
                  startButton.classList.add("glowing");
                }
              }
            };
          }
          if (infoconfig.update) {
            cfg.update = function() {
              infoconfig.update(config, map);
            };
          }
          var cfgnode = createConfig(cfg);
          map[j] = cfgnode;
          if (cfg.frequent) {
            page.appendChild(cfgnode);
          } else {
            cfgnode.classList.add("auto-hide");
            hiddenNodes.push(cfgnode);
          }
        }
        if (!connectMenu) {
          var move = ui.create.div(".auto-hide.config", '<div style="margin-right:10px" class="pointerdiv">\u4E0A\u79FB\u2191</div><div class="pointerdiv">\u4E0B\u79FB\u2193</div>');
          move.firstChild.listen(function() {
            if (node.previousSibling) {
              node.parentNode.insertBefore(node, node.previousSibling);
              var order = [];
              for (var i2 = 0; i2 < node.parentNode.childNodes.length; i2++) {
                order.push(node.parentNode.childNodes[i2].mode);
              }
              game.saveConfig("modeorder", order);
            }
          });
          move.lastChild.listen(function() {
            if (node.nextSibling) {
              if (node.nextSibling.nextSibling) {
                node.parentNode.insertBefore(node, node.nextSibling.nextSibling);
              } else {
                node.parentNode.insertBefore(node.nextSibling, node);
              }
              var order = [];
              for (var i2 = 0; i2 < node.parentNode.childNodes.length; i2++) {
                order.push(node.parentNode.childNodes[i2].mode);
              }
              game.saveConfig("modeorder", order);
            }
          });
          hiddenNodes.push(move);
        }
        var expanded = false;
        var hasexpand = true;
        if (hiddenNodes.length) {
          if (lib.config.fold_mode) {
            var clickmore = function(type) {
              if (type === "expand" && expanded) {
                return;
              }
              if (type === "unexpand" && !expanded) {
                return;
              }
              if (expanded) {
                this.classList.remove("on");
                this.parentNode.classList.remove("expanded");
              } else {
                this.classList.add("on");
                this.parentNode.classList.add("expanded");
              }
              expanded = !expanded;
            };
            var morenodes = ui.create.div(".config.more", "\u66F4\u591A <div>&gt;</div>", page);
            morenodes.listen(clickmore);
            morenodes._onclick = clickmore;
            page.morenodes = morenodes;
          } else {
            page.classList.add("expanded");
            if (!connectMenu) {
              page.classList.add("expanded2");
            }
          }
          for (var k = 0; k < hiddenNodes.length; k++) {
            page.appendChild(hiddenNodes[k]);
          }
        } else {
          hasexpand = false;
        }
        if (!connectMenu) {
          var hidemode = ui.create.div(".config.pointerspan", "<span>\u9690\u85CF\u6B64\u6A21\u5F0F</span>", page, function() {
            if (this.firstChild.innerHTML == "\u9690\u85CF\u6B64\u6A21\u5F0F") {
              this.firstChild.innerHTML = "\u6B64\u6A21\u5F0F\u5C06\u5728\u91CD\u542F\u540E\u9690\u85CF";
              lib.config.hiddenModePack.add(mode);
              if (!lib.config.prompt_hidepack) {
                alert("\u9690\u85CF\u7684\u6269\u5C55\u5305\u53EF\u901A\u8FC7\u9009\u9879-\u5176\u5B83-\u91CD\u7F6E\u9690\u85CF\u5185\u5BB9\u6062\u590D");
                game.saveConfig("prompt_hidepack", true);
              }
            } else {
              this.firstChild.innerHTML = "\u9690\u85CF\u6B64\u6A21\u5F0F";
              lib.config.hiddenModePack.remove(mode);
            }
            game.saveConfig("hiddenModePack", lib.config.hiddenModePack);
          });
          if (hasexpand) {
            hidemode.classList.add("auto-hide");
          }
        }
        if (infoconfig.update) {
          infoconfig.update(config, map);
          node.update = function() {
            infoconfig.update(config, map);
          };
        }
      }
      if (connectMenu) {
        connectDisplayMap.connect_player_number = map.connect_player_number;
        connectDisplayMap.connect_versus_mode = map.connect_versus_mode;
        updateConnectDisplayMap();
      }
    };
    if (!get.config("menu_loadondemand")) {
      node._initLink();
    }
    return node;
  };
  var modeorder = lib.config.modeorder || [];
  for (var i in lib.mode) {
    modeorder.add(i);
  }
  for (var i = 0; i < modeorder.length; i++) {
    if (connectMenu) {
      if (!lib.mode[modeorder[i]].connect) {
        continue;
      }
      if (!lib.config["connect_" + modeorder[i] + "_banned"]) {
        lib.config["connect_" + modeorder[i] + "_banned"] = [];
      }
      if (!lib.config["connect_" + modeorder[i] + "_bannedcards"]) {
        lib.config["connect_" + modeorder[i] + "_bannedcards"] = [];
      }
    }
    if (lib.config.all.mode.includes(modeorder[i])) {
      createModeConfig(modeorder[i], start.firstChild);
    }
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
  if (lib.config.fold_mode) {
    rightPane.addEventListener(
      "mousewheel",
      function(e) {
        var morenodes = this.firstChild.morenodes;
        if (morenodes) {
          if (e.wheelDelta < 0) {
            morenodes._onclick.call(morenodes, "expand");
          } else if (this.scrollTop == 0) {
            morenodes._onclick.call(morenodes, "unexpand");
          }
        }
      },
      { passive: true }
    );
  }
  return startButton;
};
export {
  startMenu
};
