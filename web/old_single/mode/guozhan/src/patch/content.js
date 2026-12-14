import { lib, game, ui, get, ai, _status } from "noname";
import { broadcast, broadcastAll } from "./game.js";
import { PlayerGuozhan as Player } from "./player.js";
const html = String.raw;
const delay = (ms) => new Promise((resolve) => {
  let timeout = setTimeout(() => {
    clearTimeout(timeout);
    resolve(void 0);
  }, ms);
});
const chooseCharacterContent = async (event, _trigger, _player) => {
  var _a;
  ui.arena.classList.add("choose-character");
  Reflect.set(event, "addSetting", addSetting);
  Reflect.set(event, "removeSetting", removeSetting);
  const chosen = lib.config.continue_name || [];
  game.saveConfig("continue_name");
  Reflect.set(event, "chosen", chosen);
  let characterList = [];
  for (const character in lib.character) {
    if (character.indexOf("gz_shibing") == 0) {
      continue;
    }
    if (chosen.includes(character)) {
      continue;
    }
    if (lib.filter.characterDisabled(character)) {
      continue;
    }
    if (get.config("onlyguozhan")) {
      if (!lib.characterGuozhanFilter.some((pack) => lib.characterPack[pack][character])) {
        continue;
      }
      if (get.is.jun(character)) {
        continue;
      }
    }
    if (lib.character[character].hasHiddenSkill) {
      continue;
    }
    characterList.push(character);
  }
  Reflect.set(_status, "characterlist", characterList.slice(0));
  Reflect.set(_status, "yeidentity", []);
  if (_status.brawl && _status.brawl.chooseCharacterFilter) {
    characterList = _status.brawl.chooseCharacterFilter(characterList);
  }
  characterList.randomSort();
  let chooseList;
  if (_status.brawl && _status.brawl.chooseCharacter) {
    chooseList = _status.brawl.chooseCharacter(characterList, game.me);
  } else {
    chooseList = game.getCharacterChoice(characterList, parseInt(get.config("choice_num")));
  }
  if (_status.auto && event.ai != null) {
    event.ai(game.me, chooseList);
    lib.init.onfree();
  } else if (chosen.length) {
    game.me.init(chosen[0], chosen[1], false, void 0);
    lib.init.onfree();
  } else {
    const result = await createChooseCharacterDialog().forResult();
    for (const name of ["cheat", "cheat2"]) {
      if (!Reflect.has(ui, name)) {
        continue;
      }
      Reflect.get(ui, name).close();
      Reflect.deleteProperty(ui, name);
    }
    if (result == null ? void 0 : result.buttons) {
      const name1 = result.buttons[0].link;
      const name2 = result.buttons[1].link;
      const characterChosen = [name1, name2];
      let result2 = null;
      const selectGroup = ["ye", ...lib.selectGroup];
      if (get.is.double(name1, true)) {
        if (selectGroup.includes(lib.character[name2][1])) {
          const next = game.me.chooseControl(get.is.double(name1, true));
          next.set("prompt", "\u8BF7\u9009\u62E9\u4E3B\u5C06\u4EE3\u8868\u7684\u52BF\u529B");
          next.set("ai", () => _status.event.controls.randomGet());
          result2 = await next.forResult();
        } else if (!get.is.double(name2, true)) {
          result2 = { control: lib.character[name2][1] };
        } else if (get.is.double(name1, true).removeArray(get.is.double(name2, true)).length == 0 || get.is.double(name2, true).removeArray(get.is.double(name1, true)).length == 0) {
          const next = game.me.chooseControl(get.is.double(name2, true).filter((group) => get.is.double(name1, true).includes(group)));
          next.set("prompt", "\u8BF7\u9009\u62E9\u4F60\u4EE3\u8868\u7684\u52BF\u529B");
          next.set("ai", () => _status.event.controls.randomGet());
          result2 = await next.forResult();
        } else {
          result2 = {
            // @ts-expect-error 祖宗之法就是这么写的
            control: get.is.double(name1, true).find((group) => get.is.double(name2, true).includes(group))
          };
        }
      } else if (selectGroup.includes(lib.character[name1][1]) && get.is.double(name2, true)) {
        const next = game.me.chooseControl(get.is.double(name2, true));
        next.set("prompt", "\u8BF7\u9009\u62E9\u526F\u5C06\u4EE3\u8868\u7684\u52BF\u529B");
        next.set("ai", () => _status.event.controls.randomGet());
        result2 = await next.forResult();
      }
      if (result2 == null ? void 0 : result2.control) {
        game.me.trueIdentity = result2.control;
      }
      if (characterChosen) {
        game.me.init(characterChosen[0], characterChosen[1], false, void 0);
        game.addRecentCharacter(characterChosen[0], characterChosen[1]);
      }
      characterList.remove(game.me.name1);
      characterList.remove(game.me.name2);
    }
  }
  Reflect.set(_status, "_startPlayerNames", {
    name: game.me.name,
    name1: game.me.name1,
    name2: game.me.name2
  });
  for (const player of game.players) {
    if (player != game.me) {
      (_a = event.ai) == null ? void 0 : _a.call(event, player, game.getCharacterChoice(characterList, parseInt(get.config("choice_num"))), characterList);
    }
  }
  for (let i = 0; i < game.players.length; ++i) {
    game.players[i].classList.add("unseen");
    game.players[i].classList.add("unseen2");
    _status.characterlist.remove(game.players[i].name);
    _status.characterlist.remove(game.players[i].name2);
    if (game.players[i] != game.me) {
      game.players[i].node.identity.firstChild.innerHTML = "\u731C";
      game.players[i].node.identity.dataset.color = "unknown";
      game.players[i].node.identity.classList.add("guessing");
    }
    game.players[i].hiddenSkills = lib.character[game.players[i].name1][3].slice(0);
    var hiddenSkills2 = lib.character[game.players[i].name2][3];
    for (var j = 0; j < hiddenSkills2.length; j++) {
      game.players[i].hiddenSkills.add(hiddenSkills2[j]);
    }
    for (var j = 0; j < game.players[i].hiddenSkills.length; j++) {
      if (!lib.skill[game.players[i].hiddenSkills[j]]) {
        game.players[i].hiddenSkills.splice(j--, 1);
      }
    }
    game.players[i].group = "unknown";
    game.players[i].sex = "unknown";
    game.players[i].name1 = game.players[i].name;
    game.players[i].name = "unknown";
    game.players[i].identity = "unknown";
    game.players[i].node.name.show();
    game.players[i].node.name2.show();
    for (var j = 0; j < game.players[i].hiddenSkills.length; j++) {
      game.players[i].addSkillTrigger(game.players[i].hiddenSkills[j], true);
    }
  }
  delay(500).then(() => {
    ui.arena.classList.remove("choose-character");
  });
  return;
  function addSetting(dialog) {
    const seatNode = dialog.add("\u9009\u62E9\u5EA7\u4F4D");
    if (typeof seatNode === "object" && seatNode instanceof HTMLElement) {
      seatNode.classList.add("add-setting");
    }
    const seats = document.createElement("table");
    seats.classList.add("add-setting");
    seats.style.margin = "0";
    seats.style.width = "100%";
    seats.style.position = "relative";
    for (let i = 1; i <= game.players.length; ++i) {
      let onPointerup = function(event2) {
        if (!event2.isPrimary) {
          return;
        }
        if (event2.button != 0) {
          return;
        }
        if (_status.dragged) {
          return;
        }
        if (_status.justdragged) {
          return;
        }
        if (_status.cheat_seat) {
          _status.cheat_seat.classList.remove("bluebg");
          if (_status.cheat_seat == this) {
            delete _status.cheat_seat;
            return;
          }
        }
        this.classList.add("bluebg");
        _status.cheat_seat = this;
      };
      const td = ui.create.div(".shadowed.reduce_radius.pointerdiv.tdnode");
      td.innerHTML = html`<span>${get.cnNumber(i, true)}</span>`;
      Reflect.set(td, "link", i - 1);
      seats.appendChild(td);
      td.addEventListener("pointerup", onPointerup);
    }
    dialog.content.appendChild(seats);
    dialog.add(ui.create.div(".placeholder.add-setting"));
    dialog.add(ui.create.div(".placeholder.add-setting"));
    if (get.is.phoneLayout()) {
      dialog.add(ui.create.div(".placeholder.add-setting"));
    }
  }
  function removeSetting() {
    const event2 = get.event();
    const dialog = Reflect.get(event2, "dialog");
    if (dialog == null) {
      return;
    }
    dialog.style.height = "";
    Reflect.deleteProperty(dialog, "_scrollset");
    const list = dialog.querySelectorAll(".add-setting");
    for (const node of list) {
      node.remove();
    }
    ui.update();
  }
  function createChooseCharacterDialog() {
    const dialog = ui.create.dialog("\u9009\u62E9\u89D2\u8272", "hidden", [chooseList, "character"]);
    if (!_status.brawl || !_status.brawl.noAddSetting) {
      if (get.config("change_identity")) {
        addSetting(dialog);
      }
    }
    const next = game.me.chooseButton(dialog, true, 2);
    next.set("onfree", true);
    next.set("filterButton", filterButton);
    next.set("switchToAuto", switchToAuto);
    if (lib.onfree) {
      lib.onfree.push(createCharacterDialog);
    } else {
      createCharacterDialog();
    }
    Reflect.set(ui.create, "cheat2", createCheat2);
    Reflect.set(ui.create, "cheat", createCheat);
    if (!_status.brawl || !_status.brawl.chooseCharacterFixed) {
      if (!ui.cheat && get.config("change_choice")) {
        ui.create.cheat();
      }
      if (!ui.cheat2 && get.config("free_choose")) {
        ui.create.cheat2();
      }
    }
    return next;
    function filterButton(button) {
      var _a2;
      if (ui.dialog.buttons.length <= 10) {
        let perfectPairs = [];
        for (var i = 0; i < ui.dialog.buttons.length; i++) {
          if (ui.dialog.buttons[i] != button) {
            if (
              // @ts-expect-error 祖宗之法就是这么写的
              lib.element.player.perfectPair.call(
                {
                  // @ts-expect-error 祖宗之法就是这么写的
                  name1: button.link,
                  // @ts-expect-error 祖宗之法就是这么写的
                  name2: ui.dialog.buttons[i].link
                },
                true
              )
            ) {
              button.classList.add("glow2");
              perfectPairs.add(ui.dialog.buttons[i]);
            }
          }
        }
        if (!((_a2 = button.perfectPairs) == null ? void 0 : _a2.length)) {
          const perfectPairStr = perfectPairs.map((i2) => `[${get.translation(i2.link)}]`).join("<br>");
          const perfectPairNode = ui.create.caption(`<div class="text" data-nature=shenmm style="font-family: yuanli; font-size: 12px">${perfectPairStr}</div>`, button);
          perfectPairNode.style.left = "1px";
          perfectPairNode.style.bottom = "1px";
          button.perfectPairs = perfectPairs;
        }
      }
      if (lib.character[button.link].hasHiddenSkill) {
        return false;
      }
      var filterChoice = function(name1, name2) {
        if (_status.separatism) {
          return true;
        }
        var group1 = lib.character[name1][1];
        var group2 = lib.character[name2][1];
        var doublex = get.is.double(name1, true);
        if (doublex) {
          var double = get.is.double(name2, true);
          if (double) {
            return doublex.some((group) => double.includes(group));
          }
          return doublex.includes(group2) || lib.selectGroup.includes(group2);
        } else {
          if (group1 == "ye" || lib.selectGroup.includes(group1)) {
            return group2 != "ye";
          }
          var double = get.is.double(name2, true);
          if (double) {
            return double.includes(group1);
          }
          return group1 == group2 || lib.selectGroup.includes(group2);
        }
      };
      if (!ui.selected.buttons.length) {
        return ui.dialog.buttons.some((but) => {
          if (but == button) {
            return false;
          }
          return filterChoice(button.link, but.link);
        });
      }
      return filterChoice(ui.selected.buttons[0].link, button.link);
    }
    function switchToAuto() {
      var _a2;
      (_a2 = event.ai) == null ? void 0 : _a2.call(event, game.me, chooseList);
      ui.arena.classList.remove("selecting");
    }
  }
  function createCharacterDialog() {
    const dialogxx = ui.create.characterDialog(
      "heightset",
      function(i) {
        if (i.indexOf("gz_shibing") == 0) {
          return true;
        }
        if (get.config("onlyguozhan")) {
          if (!lib.characterGuozhanFilter.some((pack) => lib.characterPack[pack][i])) {
            return true;
          }
          if (get.is.jun(i)) {
            return true;
          }
        }
      },
      get.config("onlyguozhanexpand") ? "expandall" : void 0,
      get.config("onlyguozhan") ? "onlypack:mode_guozhan" : void 0
    );
    Reflect.set(event, "dialogxx", dialogxx);
    const cheat2 = Reflect.get(ui, "cheat2");
    if (cheat2 != null) {
      cheat2.addTempClass("controlpressdownx", 500);
      cheat2.classList.remove("disabled");
    }
  }
  function createCheat2() {
    const cheat2 = ui.create.control("\u81EA\u7531\u9009\u5C06", onClick);
    Reflect.set(ui, "cheat2", cheat2);
    if (lib.onfree) {
      cheat2.classList.add("disabled");
    }
    function onClick() {
      var _a2;
      if (this.dialog == ((_a2 = _status.event) == null ? void 0 : _a2.dialog)) {
        if (game.changeCoin) {
          game.changeCoin(10);
        }
        this.dialog.close();
        _status.event.dialog = this.backup;
        this.backup.open();
        delete this.backup;
        game.uncheck();
        game.check();
        if (ui.cheat) {
          ui.cheat.addTempClass("controlpressdownx", 500);
          ui.cheat.classList.remove("disabled");
        }
      } else {
        if (game.changeCoin) {
          game.changeCoin(-10);
        }
        this.backup = _status.event.dialog;
        _status.event.dialog.close();
        _status.event.dialog = _status.event.parent.dialogxx;
        this.dialog = _status.event.dialog;
        this.dialog.open();
        game.uncheck();
        game.check();
        if (ui.cheat) {
          ui.cheat.classList.add("disabled");
        }
      }
    }
  }
  function createCheat() {
    _status.createControl = ui.cheat2;
    const cheat = ui.create.control("\u66F4\u6362", function() {
      if (ui.cheat2 && ui.cheat2.dialog == _status.event.dialog) {
        return;
      }
      if (game.changeCoin) {
        game.changeCoin(-3);
      }
      characterList = characterList.concat(chooseList);
      characterList.randomSort();
      chooseList = game.getCharacterChoice(characterList, parseInt(get.config("choice_num")));
      var buttons = ui.create.div(".buttons");
      var node = _status.event.dialog.buttons[0].parentNode;
      _status.event.dialog.buttons = ui.create.buttons(chooseList, "character", buttons);
      _status.event.dialog.content.insertBefore(buttons, node);
      buttons.addTempClass("start");
      node.remove();
      game.uncheck();
      game.check();
    });
    Reflect.set(ui, "cheat", cheat);
    delete _status.createControl;
  }
};
const chooseCharacterOLContent = async (event, _trigger, _player) => {
  broadcastAll(() => {
    ui.arena.classList.add("choose-character");
    for (const player of game.players) {
      player.classList.add("unseen");
      player.classList.add("unseen2");
    }
  });
  const pack = Reflect.get(lib.characterPack, "mode_guozhan");
  const characterList = Object.keys(pack).filter((character) => {
    var _a;
    return !character.startsWith("gz_shibing") && !get.is.jun(character) && !((_a = lib.config.guozhan_banned) == null ? void 0 : _a.includes(character));
  });
  Reflect.set(_status, "characterlist", characterList.slice(0));
  Reflect.set(_status, "yeidentity", []);
  const list2 = [];
  let num;
  if (lib.configOL.number * 6 > characterList.length) {
    num = 5;
  } else if (lib.configOL.number * 7 > characterList.length) {
    num = 6;
  } else {
    num = 7;
  }
  characterList.randomSort();
  for (const player of game.players) {
    list2.push([player, ["\u9009\u62E9\u89D2\u8272", [game.getCharacterChoice(characterList, num), "character"]], 2, true, () => Math.random(), filterButton]);
  }
  const next = game.me.chooseButtonOL(
    list2,
    (player, result) => {
      if (game.online || player == game.me) {
        player.init(result.links[0], result.links[1], false);
      }
    },
    void 0
  );
  next.set("processAI", chooseCharacterCheck);
  next.set("switchToAuto", () => {
    Reflect.set(get.event(), "result", "ai");
  });
  const chooseCharacterResult = await next.forResult();
  let sort = true;
  const chosen = [];
  const chosenCharacter = [];
  const selectGroup = ["ye", ...lib.selectGroup];
  for (const i in chooseCharacterResult) {
    if (chooseCharacterResult[i] && chooseCharacterResult[i].links) {
      for (var j = 0; j < chooseCharacterResult[i].links.length; j++) {
        characterList.remove(chooseCharacterResult[i].links[j]);
      }
    }
  }
  for (const i in chooseCharacterResult) {
    if (chooseCharacterResult[i] == "ai" || !chooseCharacterResult[i].links || chooseCharacterResult[i].links.length < 1) {
      if (sort) {
        sort = false;
        characterList.randomSort();
      }
      chooseCharacterResult[i] = [characterList.shift()];
      const group = lib.character[chooseCharacterResult[i][0]][1];
      for (let j2 = 0; j2 < characterList.length; j2++) {
        if (lib.character[characterList[j2]][1] == group) {
          chooseCharacterResult[i].push(characterList[j2]);
          characterList.splice(j2--, 1);
          break;
        }
      }
    } else {
      chooseCharacterResult[i] = chooseCharacterResult[i].links;
    }
    const name1 = chooseCharacterResult[i][0];
    const name2 = chooseCharacterResult[i][1];
    if (get.is.double(name1, true)) {
      if (selectGroup.includes(lib.character[name2][1])) {
        chosen.push(lib.playerOL[i]);
        chosenCharacter.push([name1, name2]);
      } else if (!get.is.double(name2, true)) {
        lib.playerOL[i].trueIdentity = lib.character[name2][1];
      } else if (get.is.double(name1, true).removeArray(get.is.double(name2, true)).length == 0 || get.is.double(name2, true).removeArray(get.is.double(name1, true)).length == 0) {
        chosen.push(lib.playerOL[i]);
        chosenCharacter.push([name1, name2]);
      } else {
        lib.playerOL[i].trueIdentity = get.is.double(name1, true).find((group) => get.is.double(name2, true).includes(group));
      }
    } else if (selectGroup.includes(lib.character[name1][1]) && get.is.double(name2, true)) {
      chosen.push(lib.playerOL[i]);
      chosenCharacter.push([name1, name2]);
    }
  }
  let chooseGroupResult = {};
  if (chosen.length) {
    for (let i = 0; i < chosen.length; ++i) {
      const name1 = chosenCharacter[i][0];
      const name2 = chosenCharacter[i][1];
      let str;
      let choice;
      if (get.is.double(name1, true)) {
        str = "\u8BF7\u9009\u62E9\u4F60\u4EE3\u8868\u7684\u52BF\u529B";
        if (selectGroup.includes(lib.character[name2][1])) {
          choice = get.is.double(name1, true);
        } else {
          choice = get.is.double(name2, true).filter((group) => get.is.double(name1, true).includes(group));
        }
      }
      if (selectGroup.includes(lib.character[name1][1])) {
        str = "\u8BF7\u9009\u62E9\u4F60\u7684\u526F\u5C06\u4EE3\u8868\u7684\u52BF\u529B";
        choice = get.is.double(name2, true);
      }
      chosen[i] = [chosen[i], [str, [choice.map((i2) => ["", "", "group_" + i2]), "vcard"]], 1, true];
    }
    chooseGroupResult = await game.me.chooseButtonOL(
      chosen,
      function(player, result) {
        if (player == game.me) {
          player.trueIdentity = result.links[0][2].slice(6);
        }
      },
      void 0
    ).set("switchToAuto", () => {
      _status.event.result = "ai";
    }).set("processAI", () => {
      return {
        bool: true,
        // @ts-expect-error 祖宗之法就是这么写的
        links: [_status.event.dialog.buttons.randomGet().link]
      };
    }).forResult();
  }
  broadcastAll(
    (result, result2, delay2) => {
      for (const current of game.players) {
        const id = current.playerid;
        if (result[id] && !current.name) {
          current.init(result[id][0], result[id][1], false);
        }
        if (result2[id] && result2[id].length) {
          current.trueIdentity = result2[id][0][2].slice(6);
        }
        if (current != game.me) {
          current.node.identity.firstChild.innerHTML = "\u731C";
          current.node.identity.dataset.color = "unknown";
          current.node.identity.classList.add("guessing");
        }
        current.hiddenSkills = lib.character[current.name1][3].slice(0);
        const hiddenSkills2 = lib.character[current.name2][3];
        for (const skill of hiddenSkills2) {
          current.hiddenSkills.add(skill);
        }
        for (let j2 = 0; j2 < current.hiddenSkills.length; j2++) {
          if (!lib.skill[current.hiddenSkills[j2]]) {
            current.hiddenSkills.splice(j2--, 1);
          }
        }
        current.group = "unknown";
        current.sex = "unknown";
        current.name1 = current.name;
        current.name = "unknown";
        current.identity = "unknown";
        current.node.name.show();
        current.node.name2.show();
        for (const skill of current.hiddenSkills) {
          current.addSkillTrigger(skill, true);
        }
      }
      delay2(500).then(() => {
        ui.arena.classList.remove("choose-character");
      });
    },
    chooseCharacterResult,
    chooseGroupResult,
    delay
  );
  return;
  function filterButton(button) {
    var _a;
    if (ui.dialog) {
      if (ui.dialog.buttons.length <= 10) {
        let perfectPairs = [];
        for (const btn of ui.dialog.buttons) {
          if (btn !== button) {
            if (
              // @ts-expect-error 祖宗之法就是这么写的
              lib.element.player.perfectPair.call(
                {
                  name1: button.link,
                  // @ts-expect-error 祖宗之法就是这么写的
                  name2: btn.link
                },
                true
              )
            ) {
              button.classList.add("glow2");
              perfectPairs.add(btn);
            }
          }
        }
        if (!((_a = button.perfectPairs) == null ? void 0 : _a.length)) {
          const perfectPairStr = perfectPairs.map((i) => `[${get.translation(i.link)}]`).join("<br>");
          const perfectPairNode = ui.create.caption(`<div class="text" data-nature=shenmm style="font-family: yuanli; font-size: 12px">${perfectPairStr}</div>`, button);
          perfectPairNode.style.left = "1px";
          perfectPairNode.style.bottom = "1px";
          button.perfectPairs = perfectPairs;
        }
      }
    }
    const filterChoice = (name1, name2) => {
      if (_status.separatism) {
        return true;
      }
      const group1 = lib.character[name1][1];
      const group2 = lib.character[name2][1];
      const doublex = get.is.double(name1, true);
      if (doublex) {
        const double = get.is.double(name2, true);
        if (double) {
          return doublex.some((group) => double.includes(group));
        }
        return doublex.includes(group2) || lib.selectGroup.includes(group2);
      } else {
        if (group1 === "ye" || lib.selectGroup.includes(group1)) {
          return group2 !== "ye";
        }
        const double = get.is.double(name2, true);
        if (double) {
          return double.includes(group1);
        }
        return group1 === group2 || lib.selectGroup.includes(group2);
      }
    };
    if (!ui.selected.buttons.length) {
      return ui.dialog.buttons.some((but) => {
        if (but === button) {
          return false;
        }
        return filterChoice(button.link, but.link);
      });
    }
    return filterChoice(ui.selected.buttons[0].link, button.link);
  }
  function chooseCharacterCheck() {
    const buttons = _status.event.dialog.buttons;
    const filterChoice = (name1, name2) => {
      if (_status.separatism) {
        return true;
      }
      const group1 = lib.character[name1][1];
      const group2 = lib.character[name2][1];
      const doublex = get.is.double(name1, true);
      if (doublex) {
        const double = get.is.double(name2, true);
        if (double) {
          return doublex.some((group) => double.includes(group));
        }
        return doublex.includes(group2) || lib.selectGroup.includes(group2);
      } else {
        if (group1 === "ye" || lib.selectGroup.includes(group1)) {
          return group2 !== "ye";
        }
        const double = get.is.double(name2, true);
        if (double) {
          return double.includes(group1);
        }
        return group1 === group2 || lib.selectGroup.includes(group2);
      }
    };
    for (let i = 0; i < buttons.length - 1; ++i) {
      const button1 = buttons[i];
      for (let j2 = i + 1; j2 < buttons.length; ++j2) {
        const button2 = buttons[j2];
        if (filterChoice(button1.link, button2.link) || filterChoice(button2.link, button1.link)) {
          let mainx = button1.link;
          let vicex = button2.link;
          if (!filterChoice(mainx, vicex) || filterChoice(vicex, mainx) && get.guozhanReverse(mainx, vicex)) {
            mainx = button2.link;
            vicex = button1.link;
          }
          const list = [mainx, vicex];
          return {
            bool: true,
            links: list
          };
        }
      }
    }
  }
};
const showYexingsContent = async (event, _trigger, player) => {
  var _a;
  const yexingPlayers = game.filterPlayer((current) => lib.character[current.name1][1] == "ye" && !current._showYexing).sortBySeat(_status.currentPhase);
  let showYexingPlayers = [];
  for (const target of yexingPlayers) {
    let showCheck = function(_event, _player) {
      return Math.random() < 0.5;
    };
    const next = target.chooseBool("\u662F\u5426\u3010\u66B4\u9732\u91CE\u5FC3\u3011\uFF0C\u5C55\u793A\u4E3B\u5C06\u5E76\u7EE7\u7EED\u6218\u6597\uFF1F", "\u82E5\u9009\u62E9\u201C\u5426\u201D\uFF0C\u5219\u89C6\u4E3A\u672C\u5C40\u6E38\u620F\u5931\u8D25");
    next.set("ai", showCheck);
    if ((await next.forResult()).bool) {
      showYexingPlayers.push(target);
      target.$fullscreenpop("\u66B4\u9732\u91CE\u5FC3", "thunder");
      game.log(target, "\u66B4\u9732\u4E86\u91CE\u5FC3");
      await target.showCharacter(0);
      await game.delay(2);
      broadcastAll(
        /**
         * @param {Player} player
         */
        (player2) => {
          player2._showYexing = true;
        },
        target
      );
    }
  }
  if (showYexingPlayers.length === 0) {
    const winner = game.findPlayer((current) => lib.character[current.name1][1] != "ye");
    if (winner) {
      broadcastAll((id) => {
        game.winner_id = id;
      }, winner.playerid);
      game.checkResult();
    }
    delete _status.showYexings;
    return;
  }
  let yexingGroupList = ["\u590F", "\u5546", "\u5468", "\u79E6", "\u6C49", "\u968B", "\u5510", "\u5B8B", "\u8FBD", "\u91D1", "\u5143", "\u660E"];
  for (const target of showYexingPlayers) {
    if (yexingGroupList.length === 0) {
      yexingGroupList = ["\u590F", "\u5546", "\u5468", "\u79E6", "\u6C49", "\u968B", "\u5510", "\u5B8B", "\u8FBD", "\u91D1", "\u5143", "\u660E"];
    }
    const next = target.chooseControl(yexingGroupList);
    next.set("prompt", "\u8BF7\u9009\u62E9\u81EA\u5DF1\u6240\u5C5E\u7684\u91CE\u5FC3\u5BB6\u52BF\u529B\u7684\u6807\u8BC6");
    next.set("ai", () => yexingGroupList ? yexingGroupList.randomGet() : 0);
    let text;
    const { control } = await next.forResult();
    if (control) {
      text = control;
      yexingGroupList.remove(control);
    } else {
      text = (_a = yexingGroupList.randomRemove()) != null ? _a : "\u91CE";
    }
    lib.group.push(text);
    lib.translate[`${text}2`] = text;
    lib.groupnature[text] = "kami";
    broadcastAll(
      /**
       * @param {Player} player
       * @param {string} text
       */
      (player2, text2) => {
        player2.identity = text2;
        player2.setIdentity(text2, "kami");
      },
      target,
      text
    );
    target.changeGroup(text);
    target.removeMark("yexinjia_mark", 1);
    const maybeFriends = game.players.filter((current) => current.identity != "ye" && current !== target && !get.is.jun(current) && !yexingPlayers.includes(current) && !current.getStorage("yexinjia_friend").length);
    if (maybeFriends.length === 0) {
      continue;
    }
    const refused = [];
    for (const other of maybeFriends) {
      let check = function(_event, _player) {
        const player2 = get.player();
        const source = get.event().source;
        const friendsCount = target.getFriends(true, false).length;
        if (game.players.length <= 2 * friendsCount) {
          return false;
        }
        if (source.getFriends(true).length + friendsCount > game.players.length / 2) {
          return true;
        }
        if (player2.isDamaged() || player2.countCards("h") < 4) {
          return false;
        }
        return true;
      };
      target.line(other, "green");
      const next2 = other.chooseBool(`\u662F\u5426\u54CD\u5E94${get.translation(target)}\u53D1\u8D77\u7684\u3010\u62C9\u62E2\u4EBA\u5FC3\u3011\uFF1F`, `\u5C06\u52BF\u529B\u6539\u4E3A${text}`);
      next2.set("source", target);
      next2.set("ai", check);
      if ((await next2.forResult()).bool) {
        other.chat("\u52A0\u5165");
        broadcastAll(
          /**
           * @param {Player} player
           * @param {string} text
           */
          (player2, text2) => {
            player2.identity = text2;
            player2.setIdentity(text2, "kami");
          },
          other,
          text
        );
        other.changeGroup(text);
      } else {
        other.chat("\u62D2\u7EDD");
        refused.push(other);
      }
    }
    for (const other of refused) {
      await other.drawTo(4, []);
      await other.recover();
    }
  }
  delete _status.showYexings;
  for (const target of showYexingPlayers) {
    if (game.hasPlayer((current) => !current.isFriendOf(target))) {
      continue;
    }
    broadcastAll((id) => {
      game.winner_id = id;
    }, target.playerid);
    game.checkResult();
    break;
  }
};
const hideCharacter = async (event, _trigger, player) => {
  const { num } = event;
  game.addVideo("hideCharacter", player, num);
  const log = Reflect.get(event, "log");
  let skills;
  switch (num) {
    case 0:
      if (log !== false) {
        game.log(player, "\u6697\u7F6E\u4E86\u4E3B\u5C06" + get.translation(player.name1));
      }
      skills = lib.character[player.name1][3];
      player.name = player.name2;
      player.sex = lib.character[player.name2][0];
      player.classList.add("unseen");
      break;
    case 1:
      if (log !== false) {
        game.log(player, "\u6697\u7F6E\u4E86\u526F\u5C06" + get.translation(player.name2));
      }
      skills = lib.character[player.name2][3];
      player.classList.add("unseen2");
      break;
    // 为skills赋值，避免报错
    default:
      skills = [];
      break;
  }
  broadcast(
    (player2, name, sex, num2, skills2) => {
      player2.name = name;
      player2.sex = sex;
      switch (num2) {
        case 0:
          player2.classList.add("unseen");
          break;
        case 1:
          player2.classList.add("unseen2");
          break;
      }
      for (var i = 0; i < skills2.length; i++) {
        if (!player2.skills.includes(skills2[i])) {
          continue;
        }
        player2.hiddenSkills.add(skills2[i]);
        player2.skills.remove(skills2[i]);
      }
    },
    player,
    player.name,
    player.sex,
    num,
    skills
  );
  for (let i = 0; i < skills.length; ++i) {
    if (!player.skills.includes(skills[i])) {
      continue;
    }
    player.hiddenSkills.add(skills[i]);
    const info = get.info(skills[i]);
    if (info.ondisable && info.onremove) {
      info.onremove(player);
    }
    player.skills.remove(skills[i]);
  }
  player.checkConflict();
};
const chooseJunlingFor = async (event, _trigger, player) => {
  const { num, target } = event;
  let prompt = Reflect.get(event, "prompt", event);
  let junlingNames = ["junling1", "junling2", "junling3", "junling4", "junling5", "junling6"];
  junlingNames = junlingNames.randomGets(event.num).sort();
  const junlings = junlingNames.map((name) => ["\u519B\u4EE4", "", name]);
  if (target != void 0 && !prompt) {
    const selfPrompt = target == player ? "\uFF08\u4F60\uFF09" : "";
    prompt = `\u9009\u62E9\u4E00\u5F20\u519B\u4EE4\u724C\uFF0C\u4EE4${get.translation(target)}${selfPrompt}\u9009\u62E9\u662F\u5426\u6267\u884C`;
  }
  const { links: chooseResult } = await player.chooseButton([prompt, [junlings, "vcard"]], true).set("ai", (button) => {
    var _a, _b;
    return get.junlingEffect(get.player(), button.link[2], (_b = (_a = get.event()) == null ? void 0 : _a.getParent()) == null ? void 0 : _b.target, [], get.player());
  }).forResult();
  const result = {
    junling: chooseResult[0][2],
    unchosenJunling: junlingNames.filter((i) => i != chooseResult[0][2]),
    /** @type {Player[]} */
    targets: []
  };
  if (result.junling == "junling1") {
    const { targets } = await player.chooseTarget("\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u505A\u4E3A\u82E5\u8BE5\u519B\u4EE4\u88AB\u6267\u884C\uFF0C\u53D7\u5230\u4F24\u5BB3\u7684\u89D2\u8272", true).set("ai", (other) => get.damageEffect(other, target, player)).forResult();
    if (targets.length > 0) {
      player.line(targets, "green");
      result.targets = targets;
    }
  }
  Reflect.set(event, "result", result);
};
const chooseJunlingControl = async (event, _trigger, player) => {
  const dialog = [];
  const str1 = event.source == player ? "\uFF08\u4F60\uFF09" : "";
  const str2 = event.targets ? `\uFF08\u88AB\u6307\u5B9A\u7684\u89D2\u8272\u4E3A${get.translation(event.targets)}\uFF09` : "";
  const prompt = Reflect.get(event, "prompt");
  if (prompt) {
    dialog.add(prompt);
  }
  dialog.add(`${get.translation(event.source)}${str1}\u9009\u62E9\u7684\u519B\u4EE4${str2}\u4E3A`);
  dialog.add([[Reflect.get(event, "junling")], "vcard"]);
  let controls = [];
  const choiceList = Reflect.get(event, "choiceList");
  if (choiceList) {
    for (let i = 0; i < choiceList.length; i++) {
      dialog.add('<div class="popup text" style="width:calc(100% - 10px);display:inline-block">\u9009\u9879' + get.cnNumber(i + 1, true) + "\uFF1A" + choiceList[i] + "</div>");
      controls.push("\u9009\u9879" + get.cnNumber(i + 1, true));
    }
  } else if (Reflect.has(event, "controls")) {
    controls = Reflect.get(event, "controls");
  } else {
    controls = ["\u6267\u884C\u8BE5\u519B\u4EE4", "\u4E0D\u6267\u884C\u8BE5\u519B\u4EE4"];
  }
  if (!event.ai) {
    event.ai = () => {
      return Math.floor(controls.length * Math.random());
    };
  }
  const result = await player.chooseControl(controls).set("dialog", dialog).set("ai", event.ai).forResult();
  const result2 = {
    index: result.index,
    control: result.control
  };
  Reflect.set(event, "result", result2);
};
const carryOutJunling = async (event, _trigger, player) => {
  var _a, _b;
  const { source, targets } = event;
  switch (event.junling) {
    case "junling1": {
      if (targets[0].isAlive()) {
        player.line(targets, "green");
        await targets[0].damage(player);
      }
      break;
    }
    case "junling2":
      await player.draw();
      if (source == player) {
        break;
      }
      for (let i = 0; i < 2 && player.countCards("he") > 0; i++) {
        const result = await player.chooseCard("\u4EA4\u7ED9" + get.translation(source) + "\u7B2C" + get.cnNumber(i + 1) + "\u5F20\u724C\uFF08\u5171\u4E24\u5F20\uFF09", "he", true).forResult();
        if ((_a = result.cards) == null ? void 0 : _a.length) {
          await player.give(result.cards, source);
        }
      }
      break;
    case "junling3":
      await player.loseHp();
      break;
    case "junling4":
      player.addTempSkill("junling4_eff");
      player.addTempSkill("fengyin_vice");
      player.addTempSkill("fengyin_main");
      break;
    case "junling5":
      await player.turnOver();
      player.addTempSkill("junling5_eff");
      break;
    case "junling6": {
      let position = "";
      let num0 = 0;
      if (player.countCards("h")) {
        position += "h";
        num0++;
      }
      if (player.countCards("e")) {
        position += "e";
        num0++;
      }
      const result = await player.chooseCard(
        "\u9009\u62E9\u4E00\u5F20\u624B\u724C\u548C\u4E00\u5F20\u88C5\u5907\u533A\u5185\u724C\uFF08\u82E5\u6709\uFF09\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u4F59\u7684\u724C",
        position,
        num0,
        (card) => {
          if (ui.selected.cards.length) {
            return get.position(card) != get.position(ui.selected.cards[0]);
          }
          return true;
        },
        true
      ).set("complexCard", true).set("ai", function(card) {
        return get.value(card);
      }).forResult();
      if (!result.bool || !((_b = result.cards) == null ? void 0 : _b.length)) {
        return;
      }
      const cards = player.getCards("he");
      for (const card of result.cards) {
        cards.remove(card);
      }
      player.discard(cards);
    }
  }
};
const doubleDraw = async (_event, _trigger, player) => {
  if (!player.hasMark("yinyang_mark")) {
    player.addMark("yinyang_mark", 1);
  }
};
const changeViceOnline = async (event, _trigger, player) => {
  await player.showCharacter(2);
  const group = lib.character[player.name1].group;
  const characterlist = Reflect.get(_status, "characterlist");
  characterlist == null ? void 0 : characterlist.randomSort();
  let name;
  for (let i = 0; i < characterlist.length; i++) {
    let goon = false;
    const group2 = lib.character[characterlist[i]].group;
    if (game.hasPlayer2((current) => get.nameList(current).includes(characterlist[i]))) {
      continue;
    }
    if (group == "ye") {
      if (group2 != "ye") {
        goon = true;
      }
    } else {
      if (group == group2) {
        goon = true;
      } else {
        const double = get.is.double(characterlist[i], ["true"]);
        if (double && (typeof double == "boolean" || double.includes(group))) {
          goon = true;
        }
      }
    }
    if (goon) {
      name = characterlist[i];
      break;
    }
  }
  if (!name) {
    return;
  }
  characterlist.remove(name);
  let change = false;
  if (player.hasViceCharacter()) {
    change = true;
    characterlist.add(player.name2);
  }
  if (change) {
    event.trigger("removeCharacterBefore");
  }
  if (event.hidden) {
    game.log(player, "\u66FF\u6362\u4E86\u526F\u5C06", "#g" + get.translation(player.name2));
  } else {
    game.log(player, "\u5C06\u526F\u5C06\u4ECE", "#g" + get.translation(player.name2), "\u53D8\u66F4\u4E3A", "#g" + get.translation(name));
  }
  player.viceChanged = true;
  await player.reinitCharacter(player.name2, name, false);
  if (event.hidden) {
    if (!player.isUnseen(1)) {
      await player.hideCharacter(1, false);
    }
  }
};
const changeVice = [
  async (event, _trigger, player) => {
    player.showCharacter(2);
    if (!event.num) {
      event.num = 3;
    }
    var group = player.identity;
    if (!lib.group.includes(group)) {
      group = lib.character[player.name1][1];
    }
    _status.characterlist.randomSort();
    event.tochange = [];
    for (var i = 0; i < _status.characterlist.length; i++) {
      if (_status.characterlist[i].indexOf("gz_jun_") == 0) {
        continue;
      }
      if (game.hasPlayer2((current) => get.nameList(current).includes(_status.characterlist[i]))) {
        continue;
      }
      var goon = false, group2 = lib.character[_status.characterlist[i]][1];
      if (group == "ye") {
        if (group2 != "ye") {
          goon = true;
        }
      } else {
        if (group == group2) {
          goon = true;
        } else {
          var double = get.is.double(_status.characterlist[i], true);
          if (double && double.includes(group)) {
            goon = true;
          }
        }
      }
      if (goon) {
        event.tochange.push(_status.characterlist[i]);
        if (event.tochange.length == event.num) {
          break;
        }
      }
    }
    if (!event.tochange.length) {
      event.finish();
    } else {
      if (event.tochange.length == 1) {
        event._result = {
          bool: true,
          links: event.tochange
        };
      } else {
        player.chooseButton(true, ["\u9009\u62E9\u8981\u53D8\u66F4\u7684\u6B66\u5C06\u724C", [event.tochange, "character"]]).ai = function(button) {
          return get.guozhanRank(button.link);
        };
      }
    }
  },
  async (event, _trigger, player, result) => {
    var name = result.links[0];
    _status.characterlist.remove(name);
    if (player.hasViceCharacter()) {
      event.change = true;
      _status.characterlist.add(player.name2);
    }
    event.toRemove = player.name2;
    event.toChange = name;
    if (event.change) {
      event.trigger("removeCharacterBefore");
    }
  },
  async (event, _trigger, player) => {
    var name = event.toChange;
    if (event.hidden) {
      game.log(player, "\u66FF\u6362\u4E86\u526F\u5C06", "#g" + get.translation(player.name2));
    } else {
      game.log(player, "\u5C06\u526F\u5C06\u4ECE", "#g" + get.translation(player.name2), "\u53D8\u66F4\u4E3A", "#g" + get.translation(name));
    }
    player.viceChanged = true;
    player.reinitCharacter(player.name2, name, false);
    if (event.hidden) {
      if (!player.isUnseen(1)) {
        player.hideCharacter(1, false);
      }
    }
  }
];
const mayChangeVice = async (event, _trigger, player) => {
  const result = await player.chooseBool("\u662F\u5426\u53D8\u66F4\u526F\u5C06\uFF1F").set("ai", function() {
    const player2 = get.player();
    return get.guozhanRank(player2.name2, player2) <= 3;
  }).forResult();
  if (result.bool) {
    if (!event.repeat) {
      if (!_status.changedSkills[player.playerid]) {
        _status.changedSkills[player.playerid] = [];
      }
      _status.changedSkills[player.playerid].add(event.skill);
    }
    await player.changeVice(event.hidden);
  }
};
const transCharacter = async (event, _trigger, player) => {
  var _a, _b;
  const { target, num1, num2 } = event;
  const str = [num1, num2].map((i) => i == 1 ? "\u4E3B" : "\u526F").toUniqued();
  game.log(player, "\u4E0E", target, `\u8FDB\u884C\u4E86${str}\u5C06\u6613\u4F4D`);
  await player.showCharacter(num1 - 1);
  await target.showCharacter(num2 - 1);
  const name1 = player[`name${num1}`], name2 = target[`name${num2}`];
  const getSkills = (current, name) => {
    return get.character(name, 3).filter((skill) => {
      if (!current.hasSkill(skill, null, null, false)) {
        return false;
      }
      const info = lib.skill[skill];
      return info && !info.charlotte && get.skillInfoTranslation(skill, current).length > 0;
    });
  };
  const map1 = /* @__PURE__ */ new Map();
  const skills1 = getSkills(player, name1);
  if (skills1 == null ? void 0 : skills1.length) {
    const func = async (skill) => {
      const cards = player.getExpansions(skill);
      if (!(cards == null ? void 0 : cards.length)) {
        return;
      }
      map1.set(skill, cards);
      await player.lose(cards, ui.special).set("getlx", false);
    };
    await game.doAsyncInOrder(skills1, func, () => 1);
  }
  const map2 = /* @__PURE__ */ new Map();
  const skills2 = getSkills(target, name2);
  if (skills2 == null ? void 0 : skills2.length) {
    const func = async (skill) => {
      const cards = target.getExpansions(skill);
      if (!(cards == null ? void 0 : cards.length)) {
        return;
      }
      map2.set(skill, cards);
      await target.lose(cards, ui.special).set("getlx", false);
    };
    await game.doAsyncInOrder(skills2, func, () => 1);
  }
  for (const skill of skills1) {
    if ((_a = player.awakenedSkills) == null ? void 0 : _a.includes(skill)) {
      player.restoreSkill(skill);
      target.awakenSkill(skill);
    }
  }
  for (const skill of skills2) {
    if ((_b = target.awakenedSkills) == null ? void 0 : _b.includes(skill)) {
      target.restoreSkill(skill);
      player.awakenSkill(skill);
    }
  }
  _status._isSwitchPos = true;
  await player.reinitCharacter(name1, name2, false);
  await target.reinitCharacter(name2, name1, false);
  delete _status._isSwitchPos;
  for (const key of map1.keys()) {
    if (target.hasSkill(key, null, null, false)) {
      const cards = map1.get(key);
      if (cards == null ? void 0 : cards.length) {
        target.$addToExpansion(cards, null, key);
        target.markSkill(key);
      }
    }
  }
  for (const key of map2.keys()) {
    if (player.hasSkill(key, null, null, false)) {
      const cards = map2.get(key);
      if (cards == null ? void 0 : cards.length) {
        player.$addToExpansion(cards, null, key);
        player.markSkill(key);
      }
    }
  }
};
const zhulian = async (_event, _trigger, player) => {
  player.popup("\u73E0\u8054\u74A7\u5408");
  if (!player.hasMark("zhulianbihe_mark")) {
    player.addMark("zhulianbihe_mark", 1);
  }
};
var content_default = {
  hideCharacter,
  chooseJunlingFor,
  chooseJunlingControl,
  carryOutJunling,
  doubleDraw,
  changeViceOnline,
  changeVice,
  mayChangeVice,
  transCharacter,
  zhulian
};
export {
  carryOutJunling,
  changeVice,
  changeViceOnline,
  chooseCharacterContent,
  chooseCharacterOLContent,
  chooseJunlingControl,
  chooseJunlingFor,
  content_default as default,
  doubleDraw,
  hideCharacter,
  mayChangeVice,
  showYexingsContent,
  transCharacter,
  zhulian
};
