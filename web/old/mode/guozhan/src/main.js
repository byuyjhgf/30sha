import { lib, game, ui, get, ai, _status } from "noname";
import { broadcastAll } from "./patch/game.js";
const start = async (event, trigger, player) => {
  var _a, _b, _c, _d, _e;
  const playback = localStorage.getItem(lib.configprefix + "playback");
  if (playback) {
    ui.create.me();
    ui.arena.style.display = "none";
    ui.system.style.display = "none";
    _status.playback = playback;
    localStorage.removeItem(lib.configprefix + "playback");
    const store = lib.db.transaction(["video"], "readwrite").objectStore("video");
    store.get(parseInt(playback)).onsuccess = function(e) {
      if (e.target.result) {
        game.playVideoContent(e.target.result.video);
      } else {
        alert("\u64AD\u653E\u5931\u8D25\uFF1A\u627E\u4E0D\u5230\u5F55\u50CF");
        game.reload();
      }
    };
    _status.mode = get.config("guozhan_mode");
    if (_status.brawl && _status.brawl.submode) {
      _status.mode = _status.brawl.submode;
    }
    if (get.config("separatism")) {
      _status.separatism = true;
    }
    return;
  }
  if (_status.connectMode) {
    await game.waitForPlayer();
    let mode = lib.configOL.guozhan_mode;
    _status.mode = mode;
    if (!["normal", "yingbian", "old"].includes(mode)) {
      _status.mode = mode = "normal";
    }
    if (lib.configOL.separatism) {
      _status.separatism = true;
    }
    switch (_status.mode) {
      case "old":
        lib.card.list = lib.guozhanPile_old.slice(0);
        break;
      case "yingbian":
        lib.card.list = lib.guozhanPile_yingbian.slice(0);
        delete lib.translate.shuiyanqijunx_info_guozhan;
        break;
      default:
        lib.card.list = lib.guozhanPile.slice(0);
        break;
    }
    game.fixedPile = true;
    broadcastAll(
      (mode2, separatism) => {
        var _a2, _b2, _c2;
        _status.mode = mode2;
        if (separatism) {
          _status.separatism = true;
        }
        const pack = lib.characterPack.mode_guozhan;
        if (mode2 == "yingbian") {
          delete lib.translate.shuiyanqijunx_info_guozhan;
          const pack2 = lib.yingbian_guozhan;
          for (const i in pack2) {
            pack[i] = pack2[i];
          }
        }
        for (let i = 0; i < game.players.length; ++i) {
          game.players[i].node.name.hide();
          game.players[i].node.name2.hide();
        }
        for (const character in pack) {
          lib.character[character] = pack[character];
          if (!lib.translate["#" + character + ":die"] && !((_a2 = lib.character[character].dieAudios) == null ? void 0 : _a2.length)) {
            let list = (_c2 = (_b2 = lib.character) == null ? void 0 : _b2[character.slice(3)]) == null ? void 0 : _c2.dieAudios;
            lib.character[character].dieAudios = (list == null ? void 0 : list.length) ? list : [character.slice(3)];
          }
          if (!lib.translate[character]) {
            lib.translate[character] = lib.translate[character.slice(3)];
          }
        }
        const shenInGuozhan = _status.connectMode ? lib.configOL.shenInGuozhan : get.config("shenInGuozhan");
        for (const character in lib.character) {
          if (shenInGuozhan && lib.selectGroup.includes(lib.character[character][1])) {
            continue;
          }
          if (lib.character[character].groupInGuozhan) {
            lib.character[character].group = lib.character[character].groupInGuozhan;
          }
        }
      },
      _status.mode,
      // @ts-expect-error 祖宗之法就是这么写的
      _status.separatism
    );
    await game.randomMapOL();
  } else {
    let mode = get.config("guozhan_mode");
    _status.mode = mode;
    if (!["normal", "yingbian", "old", "free"].includes(mode)) {
      _status.mode = mode = "normal";
    }
    switch (_status.mode) {
      case "old":
        lib.card.list = lib.guozhanPile_old.slice(0);
        break;
      case "yingbian": {
        lib.card.list = lib.guozhanPile_yingbian.slice(0);
        delete lib.translate.shuiyanqijunx_info_guozhan;
        const pack = lib.yingbian_guozhan;
        for (const i in pack) {
          lib.character[i] = pack[i];
          lib.characterPack.mode_guozhan[i] = pack[i];
          if (!lib.translate["#" + i + ":die"] && !((_a = lib.character[i].dieAudios) == null ? void 0 : _a.length)) {
            let list = (_c = (_b = lib.character) == null ? void 0 : _b[i.slice(3)]) == null ? void 0 : _c.dieAudios;
            lib.character[i].dieAudios = (list == null ? void 0 : list.length) ? list : [i.slice(3)];
          }
          if (!lib.translate[i]) {
            lib.translate[i] = lib.translate[i.slice(3)];
          }
        }
        break;
      }
      case "normal":
        lib.card.list = lib.guozhanPile.slice(0);
        break;
    }
    if (_status.mode != "free") {
      game.fixedPile = true;
    } else {
      delete lib.translate.shuiyanqijunx_info_guozhan;
    }
    game.prepareArena();
    game.showChangeLog();
    if (_status.brawl && _status.brawl.submode) {
      _status.mode = _status.brawl.submode;
    }
    if (get.config("separatism")) {
      _status.separatism = true;
    }
    for (let i = 0; i < game.players.length; ++i) {
      game.players[i].node.name.hide();
      game.players[i].node.name2.hide();
      game.players[i].getId();
    }
    const groups = ["wei", "shu", "wu", "qun", "jin"];
    const chosen = lib.config.continue_name || [];
    if (get.config("banGroup") && (groups == null ? void 0 : groups.length) && !(chosen == null ? void 0 : chosen.length)) {
      const group = groups.randomGet();
      event.videoId = lib.status.videoId++;
      let createDialog = function(group2, id) {
        _status.bannedGroup = group2;
        var dialog = ui.create.dialog(`\u672C\u5C40\u7981\u7528\u52BF\u529B\uFF1A${get.translation(group2)}`, [[["", "", group2]], "vcard"], "forcebutton");
        dialog.videoId = id;
      };
      game.log("\u672C\u5C40", `<span data-nature=${get.groupnature(group, "raw")}m>${get.translation(group)}\u52BF\u529B</span>`, "\u906D\u5230\u4E86\u7981\u7528");
      game.broadcastAll(createDialog, `group_${group}`, event.videoId);
      for (const character in lib.character) {
        const info2 = get.character(character);
        if ((_d = info2 == null ? void 0 : info2.doubleGroup) == null ? void 0 : _d.includes(group)) {
          info2.doubleGroup.remove(group);
          if (info2.group == group && ((_e = info2.doubleGroup) == null ? void 0 : _e.length)) {
            info2.group = info2.doubleGroup[0];
          }
          if (info2.doubleGroup.length == 1) {
            info2.doubleGroup = [];
          }
        }
        if (info2.group == group) {
          info2.isUnseen = true;
        }
        game.broadcast(
          (name, info3) => {
            lib.character[name] = info3;
          },
          character,
          info2
        );
      }
      await game.delay(5);
      game.broadcastAll("closeDialog", event.videoId);
    }
    if (_status.brawl && _status.brawl.chooseCharacterBefore) {
      await _status.brawl.chooseCharacterBefore();
    }
    await game.chooseCharacter();
  }
  if (ui.coin) {
    _status.coinCoeff = get.coinCoeff([game.me.name1, game.me.name2]);
  }
  let playerFirst;
  if (_status.cheat_seat) {
    let seat = _status.cheat_seat.link;
    if (seat == 0) {
      playerFirst = game.me;
    } else {
      playerFirst = game.players[game.players.length - seat];
    }
    if (!playerFirst) {
      playerFirst = game.me;
    }
    delete _status.cheat_seat;
  } else {
    playerFirst = game.players[Math.floor(Math.random() * game.players.length)];
  }
  await event.trigger("gameStart");
  await game.gameDraw(playerFirst);
  broadcastAll((player2) => {
    for (let i = 0; i < game.players.length; ++i) {
      var seatNum = get.distance(player2, game.players[i], "absolute");
      game.players[i].name = `unknown${seatNum}`;
      game.players[i].node.name_seat = ui.create.div(".name.name_seat", get.seatTranslation(seatNum), game.players[i]);
    }
  }, playerFirst);
  const players = get.players(lib.sort.position);
  const info = [];
  for (let i = 0; i < players.length; ++i) {
    info.push({
      name: game.players[i].name,
      translate: lib.translate[game.players[i].name],
      name1: players[i].name1,
      name2: players[i].name2,
      nickname: players[i].node.nameol.innerHTML
    });
  }
  _status.videoInited = true;
  game.addVideo("init", null, info);
  if (_status.mode == "mingjiang") {
    game.showIdentity(true);
  } else {
    for (let i = 0; i < game.players.length; ++i) {
      game.players[i].ai.shown = 0;
    }
  }
  if (_status.connectMode && lib.configOL.change_card) {
    game.replaceHandcards(game.players.slice(0));
  }
  await game.phaseLoop(playerFirst);
};
const startBefore = () => {
  var _a, _b, _c;
  const playback = localStorage.getItem(lib.configprefix + "playback");
  for (let character in lib.characterPack.mode_guozhan) {
    if (!get.config("onlyguozhan") && !playback) {
      if (lib.character[character.slice(3)] && (!get.config("guozhanSkin") || !lib.characterPack.mode_guozhan[character].hasSkinInGuozhan)) {
        lib.character[character.slice(3)].isUnseen = true;
      }
    }
    lib.character[character] = lib.characterPack.mode_guozhan[character];
    if (!lib.translate["#" + character + ":die"] && !((_a = lib.character[character].dieAudios) == null ? void 0 : _a.length)) {
      let list = (_c = (_b = lib.character) == null ? void 0 : _b[character.slice(3)]) == null ? void 0 : _c.dieAudios;
      lib.character[character].dieAudios = (list == null ? void 0 : list.length) ? list : [character.slice(3)];
    }
    if (!lib.translate[character]) {
      lib.translate[character] = lib.translate[character.slice(3)];
    }
  }
  const shenInGuozhan = _status.connectMode ? lib.configOL.shenInGuozhan : get.config("shenInGuozhan");
  for (const character in lib.character) {
    if (shenInGuozhan && lib.selectGroup.includes(lib.character[character].group)) {
      continue;
    }
    if (lib.character[character].groupInGuozhan) {
      lib.character[character].group = lib.character[character].groupInGuozhan;
    }
  }
};
const onreinit = () => {
  var _a, _b, _c;
  const pack = lib.characterPack.mode_guozhan;
  for (const character in pack) {
    lib.character[character] = pack[character];
    if (!lib.translate["#" + character + ":die"] && !((_a = lib.character[character].dieAudios) == null ? void 0 : _a.length)) {
      let list = (_c = (_b = lib.character) == null ? void 0 : _b[character.slice(3)]) == null ? void 0 : _c.dieAudios;
      lib.character[character].dieAudios = (list == null ? void 0 : list.length) ? list : [character.slice(3)];
    }
    if (!lib.translate[character]) {
      lib.translate[character] = lib.translate[character.slice(3)];
    }
  }
  const shenInGuozhan = _status.connectMode ? lib.configOL.shenInGuozhan : get.config("shenInGuozhan");
  for (const character in lib.character) {
    if (shenInGuozhan && lib.selectGroup.includes(lib.character[character].group)) {
      continue;
    }
    if (lib.character[character].groupInGuozhan) {
      lib.character[character].group = lib.character[character].groupInGuozhan;
    }
  }
};
export {
  onreinit,
  start,
  startBefore
};
