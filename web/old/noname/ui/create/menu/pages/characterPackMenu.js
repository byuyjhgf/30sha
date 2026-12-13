import { menux, menuxpages, updateActive, setUpdateActive, createConfig } from "../index.js";
import "../../../../../noname.js";
import { game } from "../../../../game/index.js";
import { lib } from "../../../../library/index.js";
import { ui } from "../../../index.js";
import { _status } from "../../../../status/index.js";
import { get } from "../../../../get/index.js";
const characterPackMenu = function(connectMenu) {
  const cacheMenux = menux;
  const cacheMenuxpages = menuxpages;
  var start = cacheMenuxpages.shift();
  var rightPane = start.lastChild;
  /* [ops] 房间内以房主下发的 configOL 为准，不能用本机 connect_* 禁用表，
     否则房主开关后客机显示和实际包列表会不同步。 */
  function packOn(name, kind) {
    try {
      if (connectMenu && game.onlineroom && lib.configOL) {
        var arr = kind === "card" ? lib.configOL.cardPack : lib.configOL.characterPack;
        if (Array.isArray(arr)) return arr.indexOf(name) >= 0;
      }
    } catch (e) {}
    var disabled = kind === "card" ? lib.config.connect_cards : lib.config.connect_characters;
    return !Array.isArray(disabled) || disabled.indexOf(name) < 0;
  }
  const enableWheelScroll = (node) => {
    if (!node || node._wheelScrollBound) return;
    node._wheelScrollBound = true;
    node.addEventListener("wheel", (event) => {
      if (node.scrollHeight <= node.clientHeight) return;
      node.scrollTop += event.deltaY;
      event.preventDefault();
    }, { passive: false });
  };
  enableWheelScroll(start.firstChild);
  enableWheelScroll(rightPane);
  var clickMode = function() {
    var active2 = this.parentNode.querySelector(".active");
    if (active2) {
      if (active2 === this) {
        return;
      }
      active2.classList.remove("active");
      active2.link.remove();
    }
    this.classList.add("active");
    updateActive(this);
    if (this.link) {
      rightPane.appendChild(this.link);
    } else {
      this._initLink();
      rightPane.appendChild(this.link);
    }
  };
  setUpdateActive(function(node) {
    if (!node) {
      node = start.firstChild.querySelector(".active");
      if (!node) {
        return;
      }
    }
    if (!node.link) {
      node._initLink();
    }
    for (var i2 = 0; i2 < node.link.childElementCount; i2++) {
      if (node.link.childNodes[i2].updateBanned) {
        node.link.childNodes[i2].updateBanned();
      }
    }
  });
  var updateNodes = function() {
    for (var i2 = 0; i2 < start.firstChild.childNodes.length; i2++) {
      var node = start.firstChild.childNodes[i2];
      if (node.mode) {
        if (node.mode.startsWith("mode_")) {
          if (node.mode.startsWith("mode_extension")) {
            const extName = node.mode.slice(15);
            if (!game.hasExtension(extName) || !game.hasExtensionLoaded(extName)) {
              continue;
            }
            if ((connectMenu && game.onlineroom) ? packOn(extName, "char") : lib.config[`extension_${extName}_characters_enable`] == true) {
              node.classList.remove("off");
              if (node.link) {
                node.link.firstChild.classList.add("on");
              }
            } else {
              node.classList.add("off");
              if (node.link) {
                node.link.firstChild.classList.remove("on");
              }
            }
          }
          continue;
        }
        if (node.mode == "custom") {
          continue;
        }
        if (connectMenu) {
          if (packOn(node.mode, "char")) {
            node.classList.remove("off");
            if (node.link) {
              node.link.firstChild.classList.add("on");
            }
          } else {
            node.classList.add("off");
            if (node.link) {
              node.link.firstChild.classList.remove("on");
            }
          }
        } else {
          if (lib.config.characters.includes(node.mode)) {
            node.classList.remove("off");
            if (node.link) {
              node.link.firstChild.classList.add("on");
            }
          } else {
            node.classList.add("off");
            if (node.link) {
              node.link.firstChild.classList.remove("on");
            }
          }
        }
      }
    }
  };
  var togglePack = function(bool) {
    var name = this._link.config._name;
    if (connectMenu && game.onlineroom && !game.onlinezhu) {
      try { game.print("只有房主可以修改房间内的包设置"); } catch (e) {}
      return false;
    }
    if (name.startsWith("mode_extension")) {
      const extName = name.slice(15);
      if (!game.hasExtension(extName) || !game.hasExtensionLoaded(extName)) {
        return false;
      }
      game.saveExtensionConfig(extName, "characters_enable", bool);
      if (bool) lib.config.connect_characters.remove(extName); else lib.config.connect_characters.add(extName);
      game.saveConfig("connect_characters", lib.config.connect_characters);
      if (connectMenu && game.onlineroom && game.onlinezhu && typeof lib.configOL !== "undefined" && lib.configOL) {
        var __packs = (lib.getOnlinePackList ? lib.getOnlinePackList("character") : lib.connectCharacterPack.slice(0));
        for (var __i = 0; __i < lib.config.connect_characters.length; __i++) {
          __packs.remove(lib.config.connect_characters[__i]);
        }
        lib.configOL.characterPack = __packs;
        game.send("server", "config", lib.configOL);
      }
    } else {
      if (connectMenu) {
        if (!bool) {
          lib.config.connect_characters.add(name);
        } else {
          lib.config.connect_characters.remove(name);
        }
        game.saveConfig("connect_characters", lib.config.connect_characters);
        if (game.onlineroom && typeof lib.configOL !== "undefined" && lib.configOL) {
          var __packs = (lib.getOnlinePackList ? lib.getOnlinePackList("character") : lib.connectCharacterPack.slice(0));
          for (var __i = 0; __i < lib.config.connect_characters.length; __i++) {
            __packs.remove(lib.config.connect_characters[__i]);
          }
          lib.configOL.characterPack = __packs;
          if (game.onlinezhu) {
            game.broadcastAll(function(packs) { lib.configOL.characterPack = packs; }, __packs);
            if (typeof game.send === "function") game.send("server", "config", lib.configOL);
          }
        }
      } else {
        if (bool) {
          lib.config.characters.add(name);
        } else {
          lib.config.characters.remove(name);
        }
        game.saveConfig("characters", lib.config.characters);
      }
    }
    updateNodes();
  };
  var createModeConfig = function(mode, position, position2) {
    var _info = lib.characterPack[mode];
    var page = ui.create.div("");
    var node = ui.create.div(".menubutton.large", lib.translate[mode + "_character_config"], position, clickMode);
    if (node.innerHTML.length >= 5) {
      node.classList.add("smallfont");
    }
    if (position2) {
      position.insertBefore(node, position2);
    }
    node.mode = mode;
    node._initLink = function() {
      node.link = page;
      page.node = node;
      var list = [];
      var boolAI = lib.config[`forbidai_user_${mode}`];
      for (var i2 in _info) {
        const characterInfo = _info[i2];
        if (characterInfo.isUnseen) {
          continue;
        }
        if (connectMenu && lib.connectBanned.includes(i2)) {
          continue;
        }
        list.push(i2);
        for (var j2 = 0; j2 < characterInfo.skills.length; j2++) {
          if (!lib.skill[characterInfo.skills[j2]]) {
            continue;
          }
        }
      }
      list.sort(lib.sort.character);
      var list2 = list.slice(0);
      var cfgnode = createConfig({
        name: "\u5F00\u542F",
        _name: mode,
        init: (() => {
          if (mode.startsWith("mode_extension")) {
            const extName = mode.slice(15);
            if (!game.hasExtension(extName) || !game.hasExtensionLoaded(extName)) {
              return false;
            }
            if (lib.config[`extension_${extName}_characters_enable`] === void 0) {
              game.saveExtensionConfig(extName, "characters_enable", true);
            }
            return lib.config[`extension_${extName}_characters_enable`] === true;
          } else {
            return connectMenu ? packOn(mode, "char") : lib.config.characters.includes(mode);
          }
        })(),
        onclick: togglePack
      });
      var cfgnodeAI = createConfig({
        name: "\u4EC5\u70B9\u5C06\u53EF\u7528",
        _name: mode,
        init: boolAI,
        intro: "\u5C06\u8BE5\u6B66\u5C06\u5305\u5185\u7684\u6B66\u5C06\u5168\u90E8\u8BBE\u7F6E\u4E3A\u4EC5\u70B9\u5C06\u53EF\u7528",
        onclick(bool) {
          game.saveConfig(`forbidai_user_${mode}`, bool);
        }
      });
      if (!mode.startsWith("mode_")) {
        cfgnodeAI.style.marginTop = "0px";
        page.appendChild(cfgnode);
        page.appendChild(cfgnodeAI);
      } else if (mode.startsWith("mode_extension")) {
        if (!lib.config.all.stockextension.includes(mode.slice(15))) {
          page.appendChild(cfgnode);
          cfgnodeAI.style.marginTop = "0px";
        }
        page.appendChild(cfgnodeAI);
      } else {
        page.style.paddingTop = "8px";
      }
      if (lib.translate[mode + "_charactersInfo"]) {
        var modeTranslation = '<p style="padding-left: 2em; margin-block: unset;">' + lib.translate[mode + "_charactersInfo"] + "</p>";
        page.insertAdjacentHTML("beforeend", modeTranslation);
      }
      var banCharacter = function(e) {
        if (_status.clicked) {
          _status.clicked = false;
          return;
        }
        if (mode.startsWith("mode_") && !mode.startsWith("mode_extension_") && mode != "mode_favourite" && mode != "mode_banned") {
          if (!connectMenu && lib.config.show_charactercard) {
            ui.click.charactercard(this.link, this, mode == "mode_guozhan" ? "guozhan" : true);
          }
          return;
        }
        ui.click.touchpop();
        this._banning = connectMenu ? "online" : "offline";
        if (!connectMenu && lib.config.show_charactercard) {
          ui.click.charactercard(this.link, this);
        } else {
          ui.click.intro.call(this, e);
        }
        _status.clicked = false;
        delete this._banning;
      };
      var updateBanned = function() {
        var _list;
        if (connectMenu) {
          var mode2 = cacheMenux.pages[0].firstChild.querySelector(".active");
          if (mode2 && mode2.mode) {
            _list = lib.config["connect_" + mode2.mode + "_banned"];
          }
        } else {
          _list = lib.config[get.mode() + "_banned"];
        }
        if (_list && _list.includes(this.link)) {
          this.classList.add("banned");
        } else {
          this.classList.remove("banned");
        }
      };
      if (lib.characterSort[mode]) {
        var listb = [];
        if (!connectMenu) {
          listb = lib.config[get.mode() + "_banned"] || [];
        } else {
          var modex = cacheMenux.pages[0].firstChild.querySelector(".active");
          if (modex && modex.mode) {
            listb = lib.config["connect_" + modex.mode + "_banned"];
          }
        }
        for (var pak in lib.characterSort[mode]) {
          var info = lib.characterSort[mode][pak];
          var listx = [];
          var boolx = false;
          for (var ii = 0; ii < list2.length; ii++) {
            if (info.includes(list2[ii])) {
              listx.add(list2[ii]);
              if (!listb.includes(list2[ii])) {
                boolx = true;
              }
              list2.splice(ii--, 1);
            }
          }
          if (listx.length) {
            var cfgnodeY = {
              name: lib.translate[pak],
              intro: lib.translate[pak + "_info"] || false,
              _name: pak,
              init: boolx,
              onclick(bool) {
                var banned2 = [];
                if (connectMenu) {
                  var modex2 = cacheMenux.pages[0].firstChild.querySelector(".active");
                  if (modex2 && modex2.mode) {
                    banned2 = lib.config["connect_" + modex2.mode + "_banned"];
                  }
                } else if (_status.connectMode) {
                  return;
                } else {
                  banned2 = lib.config[get.mode() + "_banned"] || [];
                }
                var listx2 = lib.characterSort[mode][this._link.config._name];
                if (bool) {
                  for (var i3 = 0; i3 < listx2.length; i3++) {
                    banned2.remove(listx2[i3]);
                  }
                } else {
                  for (var i3 = 0; i3 < listx2.length; i3++) {
                    banned2.add(listx2[i3]);
                  }
                }
                game.saveConfig(connectMenu ? "connect_" + modex2.mode + "_banned" : get.mode() + "_banned", banned2);
                updateActive();
              }
            };
            if (mode.startsWith("mode_") && !mode.startsWith("mode_extension_") && !mode.startsWith("mode_guozhan")) {
              cfgnodeY.clear = true;
              delete cfgnodeY.onclick;
            }
            var cfgnodeX = createConfig(cfgnodeY);
            page.appendChild(cfgnodeX);
            var buttons = ui.create.buttons(listx, "character", page);
            for (var i2 = 0; i2 < buttons.length; i2++) {
              buttons[i2].classList.add("noclick");
              buttons[i2].listen(banCharacter);
              ui.create.rarity(buttons[i2]);
              buttons[i2].node.hp.style.transition = "all 0s";
              buttons[i2].node.hp._innerHTML = buttons[i2].node.hp.innerHTML;
              if (mode != "mode_banned") {
                buttons[i2].updateBanned = updateBanned;
              }
            }
          }
        }
        if (list2.length) {
          var cfgnodeX = createConfig({
            name: "\u5176\u4ED6",
            _name: "others",
            clear: true
          });
          page.appendChild(cfgnodeX);
          var buttons = ui.create.buttons(list2, "character", page);
          for (var i2 = 0; i2 < buttons.length; i2++) {
            buttons[i2].classList.add("noclick");
            buttons[i2].listen(banCharacter);
            ui.create.rarity(buttons[i2]);
            buttons[i2].node.hp.style.transition = "all 0s";
            buttons[i2].node.hp._innerHTML = buttons[i2].node.hp.innerHTML;
            if (mode != "mode_banned") {
              buttons[i2].updateBanned = updateBanned;
            }
          }
        }
      } else {
        var buttons = ui.create.buttons(list, "character", page);
        for (var i2 = 0; i2 < buttons.length; i2++) {
          buttons[i2].classList.add("noclick");
          ui.create.rarity(buttons[i2]);
          buttons[i2].listen(banCharacter);
          buttons[i2].node.hp.style.transition = "all 0s";
          buttons[i2].node.hp._innerHTML = buttons[i2].node.hp.innerHTML;
          if (mode != "mode_banned") {
            buttons[i2].updateBanned = updateBanned;
          }
        }
      }
      page.classList.add("menu-buttons");
      page.classList.add("leftbutton");
      if (!connectMenu) {
        if (lib.config.all.sgscharacters.includes(mode)) {
          ui.create.div(".config.pointerspan", '<span style="opacity:0.5">\u8BE5\u6B66\u5C06\u5305\u4E0D\u53EF\u88AB\u9690\u85CF</span>', page);
        } else if (!mode.startsWith("mode_")) {
          ui.create.div(".config.pointerspan", "<span>\u9690\u85CF\u6B66\u5C06\u5305</span>", page, function() {
            if (this.firstChild.innerHTML == "\u9690\u85CF\u6B66\u5C06\u5305") {
              if (confirm("\u771F\u7684\u8981\u9690\u85CF\u201C" + get.translation(mode + "_character_config") + "\u201D\u6B66\u5C06\u5305\u5417\uFF1F\n\u5EFA\u8BAE\u4F7F\u7528\u201C\u5173\u95ED\u201D\u800C\u4E0D\u662F\u201C\u9690\u85CF\u201D\u529F\u80FD\uFF0C\u5426\u5219\u5C06\u4F1A\u5F71\u54CD\u5176\u4ED6\u76F8\u5173\u6B66\u5C06\u5305\u7684\u6B63\u5E38\u8FD0\u884C\uFF01")) {
                this.firstChild.innerHTML = "\u6B66\u5C06\u5305\u5C06\u5728\u91CD\u542F\u540E\u9690\u85CF";
                lib.config.hiddenCharacterPack.add(mode);
                if (!lib.config.prompt_hidepack) {
                  alert("\u9690\u85CF\u7684\u6269\u5C55\u5305\u53EF\u901A\u8FC7\u9009\u9879-\u5176\u5B83-\u91CD\u7F6E\u9690\u85CF\u5185\u5BB9\u6062\u590D");
                  game.saveConfig("prompt_hidepack", true);
                }
              }
            } else {
              this.firstChild.innerHTML = "\u9690\u85CF\u6B66\u5C06\u5305";
              lib.config.hiddenCharacterPack.remove(mode);
            }
            game.saveConfig("hiddenCharacterPack", lib.config.hiddenCharacterPack);
          });
        }
      }
    };
    if (!get.config("menu_loadondemand")) {
      node._initLink();
    }
    return node;
  };
  if (lib.config.show_favourite_menu && !connectMenu && Array.isArray(lib.config.favouriteCharacter)) {
    lib.characterPack.mode_favourite = {};
    for (var i = 0; i < lib.config.favouriteCharacter.length; i++) {
      var favname = lib.config.favouriteCharacter[i];
      if (lib.character[favname]) {
        lib.characterPack.mode_favourite[favname] = lib.character[favname];
      }
    }
    var favouriteCharacterNode = createModeConfig("mode_favourite", start.firstChild);
    if (!favouriteCharacterNode.link) {
      favouriteCharacterNode._initLink();
    }
    ui.favouriteCharacter = favouriteCharacterNode.link;
    if (get.is.empty(lib.characterPack.mode_favourite)) {
      ui.favouriteCharacter.node.style.display = "none";
    }
    delete lib.characterPack.mode_favourite;
  }
  if (!connectMenu && lib.config.show_ban_menu) {
    lib.characterPack.mode_banned = {};
    for (var i = 0; i < lib.config.all.mode.length; i++) {
      var banned = lib.config[lib.config.all.mode[i] + "_banned"];
      if (banned) {
        for (var j = 0; j < banned.length; j++) {
          if (lib.character[banned[j]]) {
            lib.characterPack.mode_banned[banned[j]] = lib.character[banned[j]];
          }
        }
      }
    }
    var bannednode = createModeConfig("mode_banned", start.firstChild);
    if (get.is.empty(lib.characterPack.mode_banned)) {
      bannednode.style.display = "none";
    }
    delete lib.characterPack.mode_banned;
  }
  var characterlist = connectMenu ? lib.connectCharacterPack : lib.config.all.characters;
  for (var i = 0; i < characterlist.length; i++) {
    createModeConfig(characterlist[i], start.firstChild);
  }
  if (!connectMenu) {
    Object.keys(lib.characterPack).forEach((key) => {
      if (!characterlist.includes(key)) {
        createModeConfig(key, start.firstChild);
      }
      if (connectMenu) {
        lib.connectCharacterPack.add(key);
      }
    });
  }
  var active = start.firstChild.querySelector(".active");
  if (!active) {
    active = start.firstChild.firstChild;
    if (active.style.display == "none") {
      active = active.nextSibling;
      if (active.style.display == "none") {
        active = active.nextSibling;
      }
    }
    active.classList.add("active");
    updateActive(active);
  }
  if (!active.link) {
    active._initLink();
  }
  rightPane.appendChild(active.link);
  if (!connectMenu) {
    var node1 = ui.create.div(".lefttext", "\u5168\u90E8\u5F00\u542F", start.firstChild, function() {
      game.saveConfig(
        "characters",
        Object.keys(lib.characterPack).filter((mode) => {
          return !mode.startsWith("mode_") || mode.startsWith("mode_extension_") && lib.config.all.stockextension.includes(mode.slice(15));
        })
      );
      updateNodes();
    });
    var node3 = ui.create.div(".lefttext", "\u5168\u90E8\u5173\u95ED", start.firstChild, function() {
      game.saveConfig("characters", []);
      updateNodes();
    });
    var node2 = ui.create.div(".lefttext", "\u6062\u590D\u9ED8\u8BA4", start.firstChild, function() {
      game.saveConfig("characters", lib.config.defaultcharacters);
      updateNodes();
    });
    node1.style.marginTop = "12px";
    node3.style.marginTop = "7px";
    node2.style.marginTop = "2px";
  }
  updateNodes();
  return function(packName) {
    if ([...start.firstChild.children].map((node) => node.mode).includes(packName)) {
      return;
    }
    if (!lib.connectCharacterPack.includes(packName) && !lib.config.all.characters.includes(packName)) {
      createModeConfig(packName, start.firstChild, node1);
      if (connectMenu) {
        lib.connectCharacterPack.add(packName);
      }
    }
  };
};
export {
  characterPackMenu
};
