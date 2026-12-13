import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //罗贯中
  ymzhuhun: {
    audio: 2,
    trigger: {
      player: "enterGame",
      global: "phaseBefore"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    locked: false,
    forced: true,
    async content(event, trigger, player) {
      var _a;
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      _status.characterlist.randomSort();
      const list = _status.characterlist.randomGets(4);
      if (!list.length) {
        player.popup("\u6CA1\u6709\u6B66\u5C06\u724C\uFF1F");
        return;
      }
      let num = list.length;
      await player.draw({ num });
      num = Math.min(num, player.countCards("h"));
      get.info(event.name).addVisitors(list, player);
      const huns = list.map((name) => game.createCard(`huashen_card_${name}`, " ", " "));
      await player.showCards(huns, `${get.translation(player)}\u53D1\u52A8\u4E86\u3016${get.translation(event.name)}\u3017`);
      const result = await player.chooseToMove_new({
        prompt: "\u8457\u9B42",
        forced: true,
        list: [
          ["\u4F60\u7684\u624B\u724C", player.getCards("h")],
          ["\u9B42\u5BF9\u5E94\u7684\u5361\u724C", []],
          ["\u9B42", huns]
        ],
        huns,
        num,
        filterMove(from, to, moved) {
          const { huns: huns2, player: player2 } = get.event();
          if ((from == null ? void 0 : from.link) && huns2.includes(from.link) && typeof to == "number") {
            return false;
          }
          if ((from == null ? void 0 : from.link) && huns2.includes(from.link) && (to == null ? void 0 : to.link) && player2.getCards("h").includes(to.link)) {
            return false;
          }
          return true;
        },
        filterOk(moved) {
          var _a2;
          const { num: num2, huns: huns2 } = get.event();
          if ([moved[1], moved[0]].some((move) => move.containsSome(...huns2))) {
            return false;
          }
          return ((_a2 = moved == null ? void 0 : moved[1]) == null ? void 0 : _a2.length) == num2;
        },
        processAI(list2) {
          const { player: player2, huns: huns2, num: num2 } = get.event();
          const cards = player2.getCards("h");
          cards.sort((a, b) => get.value(a) - get.value(b));
          const cardx = cards.slice(num2);
          return [cards.removeArray(cardx), cardx, huns2];
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.moved) == null ? void 0 : _a.length)) {
        const moved = result.moved;
        const cards = moved == null ? void 0 : moved[1], huns2 = moved == null ? void 0 : moved[2];
        if (huns2 == null ? void 0 : huns2.length) {
          player.setStorage(event.name, [huns2, []], true);
        }
        if (cards == null ? void 0 : cards.length) {
          await player.addToExpansion({ cards: cards.reverse(), source: player, animate: "give", gaintag: [event.name] });
        }
      }
    },
    addVisitors(characters, player) {
      _status.characterlist.removeArray(characters);
      game.log(player, "\u5C06", "#y" + get.translation(characters), "\u52A0\u5165\u4E86", "#g\u201C\u8457\u9B42\u201D");
      game.broadcastAll(
        (player2, characters2) => {
          player2.tempname.addArray(characters2);
          player2.$draw(
            characters2.map((name) => {
              var _a;
              const cardname = "huashen_card_" + name;
              const skills2 = (_a = get.character(name, 3)) != null ? _a : [];
              const translates = skills2.map((skill) => `${lib.translate[skill]}\uFF1A${lib.translate[skill + "_info"]}`).join("<br>");
              lib.card[cardname] = {
                fullimage: true,
                image: "character:" + name,
                skills: []
              };
              lib.translate[cardname] = get.slimName(name);
              lib.translate[`${cardname}_info`] = translates;
              return game.createCard(cardname, " ", " ");
            }),
            "nobroadcast"
          );
        },
        player,
        characters
      );
    },
    removeVisitors(characters, player) {
      if (Array.isArray(player.tempname)) {
        game.broadcastAll((player2, characters2) => player2.tempname.removeArray(characters2), player, characters);
      }
      const storage = player.getStorage("ymzhuhun");
      player.setStorage("ymzhuhun", [storage[0].slice(0).removeArray(characters), storage[1]], true);
      _status.characterlist.addArray(characters);
      game.log(player, "\u79FB\u53BB\u4E86", "#y" + get.translation(characters));
    },
    marktext: "\u9B42",
    onremove(player, skill) {
      var _a, _b, _c, _d;
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile({ cards });
      }
      const characters = (_b = (_a = player.storage[skill]) == null ? void 0 : _a[0]) == null ? void 0 : _b.map((card) => card.name.replace("huashen_card_", ""));
      if (characters == null ? void 0 : characters.length) {
        get.info(skill).removeVisitors(characters, player);
      }
      const characterx = (_d = (_c = player.storage[skill]) == null ? void 0 : _c[1]) == null ? void 0 : _d.map((card) => card.name.replace("huashen_card_", ""));
      if (characterx == null ? void 0 : characterx.length) {
        get.info(skill).removeVisitors(characterx, player);
      }
      delete player.storage[skill];
    },
    intro: {
      markcount(storage, player) {
        var _a;
        return (_a = storage == null ? void 0 : storage[0]) == null ? void 0 : _a.length;
      },
      mark(dialog, [anhun, minghun], player) {
        if (anhun == null ? void 0 : anhun.length) {
          dialog.add(`\u6697\u9B42\u6570\uFF1A${anhun.length}`);
          if (player.isUnderControl(true)) {
            dialog.addSmall([anhun, "card"]);
          }
        }
        if (minghun == null ? void 0 : minghun.length) {
          dialog.add(`\u660E\u9B42\u6570\uFF1A${minghun.length}`);
          dialog.addSmall([minghun, "card"]);
        }
        const cards = player.getExpansions("ymzhuhun");
        if (cards.length) {
          dialog.add("\u5269\u4F59\u63D0\u793A\u724C");
          dialog.addAuto(cards);
        } else {
          dialog.add("\u65E0\u63D0\u793A\u724C");
        }
      }
    }
  },
  ymjingshi: {
    audio: 2,
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      var _a, _b;
      return player !== event.player && ((_b = (_a = player.storage.ymzhuhun) == null ? void 0 : _a[0]) == null ? void 0 : _b.length);
    },
    popup: false,
    async cost(event, trigger, player) {
      var _a, _b;
      const target = trigger.player;
      const storage = player.storage.ymzhuhun, cards = player.getExpansions("ymzhuhun");
      if (!((_a = storage == null ? void 0 : storage[0]) == null ? void 0 : _a.length)) {
        return;
      }
      const createDialog = ["\u7ECF\u4E16\uFF1A\u4F60\u53EF\u4EE5\u6839\u636E\u5361\u724C\u63D0\u793A\u9009\u62E9\u4E00\u5F20\u6B66\u5C06\u724C", [[storage[0], "card"]]];
      if (cards.length) {
        createDialog[1].push(cards.slice(0).randomSort());
      }
      if (cards.length < storage[0].length) {
        createDialog[1].push([[["nocard", "\u6B64\u6B66\u5C06\u724C\u4E0A\u6CA1\u6709\u653E\u724C"]], "tdnodes"]);
      }
      const numx = Math.max(1, storage[0].length - cards.length);
      const result = await target.chooseButton({
        createDialog,
        filterButton(button) {
          var _a2;
          const { cards: cards2 } = get.event();
          if (!((_a2 = ui.selected.buttons) == null ? void 0 : _a2.length)) {
            return cards2.includes(button.link) || button.link === "nocard";
          }
          return !cards2.includes(button.link) && button.link !== "nocard";
        },
        selectButton: 2,
        ai(button) {
          const { player: player2, target: target2, storage: storage2 } = get.event();
          if (get.attitude(player2, target2) > 0 || (storage2 == null ? void 0 : storage2[0].length) > 1) {
            return 1 + Math.random();
          }
          return 0;
        }
      }).set("storage", storage).set("target", player).set("cards", cards).forResult();
      if ((result == null ? void 0 : result.bool) && ((_b = result.links) == null ? void 0 : _b.length)) {
        event.result = {
          bool: true,
          cost_data: [result.links, numx]
        };
      }
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = trigger.player;
      target.logSkill(event.name, player);
      const {
        cost_data: [[link, hun], numx]
      } = event;
      const storage = player.storage.ymzhuhun, cards = player.getExpansions("ymzhuhun");
      const num = cards.indexOf(link), card = cards[num], anhun = storage[0][num];
      if (card) {
        await player.loseToDiscardpile({ cards: [card] });
      }
      get.info("ymzhuhun").removeVisitors([anhun], player);
      storage[0].remove(anhun);
      storage[1].push(anhun);
      player.setStorage("ymzhuhun", storage, true);
      let bool = false;
      if (hun == anhun) {
        if (num == -1 && link == "nocard" && Math.random() <= 1 / numx || card == link) {
          bool = true;
        }
      }
      if (bool) {
        player.popup("\u6D17\u5177");
        await player.draw(2);
        if (player.countCards("he") > 1 && (target == null ? void 0 : target.isIn())) {
          await player.chooseToGive({
            prompt: `\u4F60\u53EF\u4EE5\u4EA4\u7ED9${get.translation(target)}\u4E24\u5F20\u724C`,
            position: "he",
            target,
            selectCard: 2,
            ai(card2) {
              const { player: player2, target: target2 } = get.event();
              if (get.attitude(player2, target2) > 0) {
                return 8 - get.value(card2);
              }
              return 0;
            }
          }).set("target", target).forResult();
        }
      } else {
        player.popup("\u676F\u5177");
      }
      if (!((_b = (_a = player.storage.ymzhuhun) == null ? void 0 : _a[0]) == null ? void 0 : _b.length)) {
        get.info("ymzhuhun").removeVisitors(player.storage.ymzhuhun[1], player);
        player.setStorage("ymzhuhun", [[], []], true);
        await player.useSkill("ymzhuhun");
      }
    },
    ai: { combo: "ymzhuhun" }
  },
  ymranhan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return !get.cardPile("huhaibi", "field") && game.hasPlayer((current) => current.hasDiscardableCards(player, "ej"));
    },
    chooseButton: {
      dialog(event, player) {
        const dialog = [get.prompt("ymranhan")];
        for (const target of game.players.sortBySeat()) {
          if (target.hasDiscardableCards(player, "e")) {
            dialog.push(`<div class="text center">${get.translation(target)}\u7684\u88C5\u5907\u533A</div>`);
            dialog.push(target.getDiscardableCards(player, "e"));
          }
          if (target.hasDiscardableCards(player, "j")) {
            dialog.push(`<div class="text center">${get.translation(target)}\u7684\u5224\u5B9A\u533A</div>`);
            dialog.push(target.getDiscardableCards(player, "j"));
          }
        }
        return dialog;
      },
      select: [1, Infinity],
      filter(button) {
        var _a, _b;
        const link = button.link;
        if (!((_a = ui.selected.buttons) == null ? void 0 : _a.length)) {
          return true;
        }
        return !((_b = ui.selected.buttons) == null ? void 0 : _b.map((b) => b.link).some((card) => get.suit(card) === get.suit(button.link)));
      },
      check(button) {
        const owner = get.owner(button.link);
        const player = get.player();
        if (get.attitude(player, owner) > 0) {
          return get.position(button.link) == "j";
        } else {
          return get.position(button.link) == "e" && get.value(button.link) > 0;
        }
      },
      backup(links, player) {
        return {
          audio: "ymranhan",
          cards: links,
          log: false,
          delay: false,
          async content(event, trigger, player2) {
            const skill = "ymranhan";
            const cards = get.info(event.name).cards;
            const targets = cards.map((card2) => get.owner(card2)).unique().sortBySeat();
            player2.logSkill(skill, targets);
            for (const target of targets) {
              const cardx = cards.filter((card2) => target.getCards("ej").includes(card2));
              if (cardx.length) {
                await target.modedDiscard({ cards: cardx, discarder: player2 });
              }
            }
            if (!lib.inpile.includes("huhaibi")) {
              lib.inpile.push("huhaibi");
            }
            const card = game.createCard2("huhaibi", "spade", 5);
            if (card) {
              player2.$gain2(card);
              await player2.equip(card);
            }
          }
        };
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  //湖海笔
  huhaibi_skill: {
    equipSkill: true,
    trigger: {
      player: ["equipAfter", "phaseJieshuBegin"],
      global: "damageBegin1"
    },
    init(player, skill) {
      player.setStorage(skill, ["wei", "shu", "wu", "qun"], true);
    },
    onremove(player, skill) {
      delete player.storage[skill];
    },
    filter(event, player) {
      var _a, _b, _c;
      if (event.name == "damage") {
        if (!((_a = event.source) == null ? void 0 : _a.isIn()) || !((_b = event.player) == null ? void 0 : _b.isIn())) {
          return false;
        }
        const storage = (_c = player.storage.huhaibi_skill) != null ? _c : ["wei", "shu", "wu", "qun"];
        const index1 = storage.indexOf(event.source.group), index2 = storage.indexOf(event.player.group);
        if (index1 === -1 || index2 === -1) {
          return false;
        }
        return Math.abs(index1 - index2) === 1;
      }
      return event.name == "phaseJieshu" || event.card.name == "huhaibi";
    },
    async cost(event, trigger, player) {
      var _a;
      if (trigger.name == "damage") {
        event.result = {
          bool: true
        };
      } else {
        if (!player.storage[event.skill]) {
          player.setStorage(event.skill, ["wei", "shu", "wu", "qun"], true);
        }
        const storage = player.storage[event.skill];
        const choices = storage.map((group, index) => [index + 1, "", group]);
        const result = await player.chooseToMove({
          list: [
            [
              "\u4F60\u53EF\u4EE5\u8C03\u6574\u6E56\u6D77\u7B14\u4E0A\u52BF\u529B\u7684\u987A\u5E8F",
              [
                choices,
                (item, type, position, noclick, node) => {
                  let showCard = [item[0], item[1], `${get.translation(item[2])}`];
                  node = ui.create.buttonPresets.vcard(showCard, type, position, noclick);
                  node.node.info.innerHTML = `<span style = "color:#ffffff">${item[0]}</span>`;
                  node.node.info.style["font-size"] = "20px";
                  node._link = node.link = item;
                  node._customintro = (uiintro) => {
                    uiintro.add(get.translation(node._link[2]));
                    uiintro.addText(`\u76F8\u90BB\u52BF\u529B\u4E92\u76F8\u9020\u6210\u4F24\u5BB3+1`);
                    return uiintro;
                  };
                  return node;
                }
              ]
            ]
          ]
          //插眼等
          //processAI(list) {},
        }).set("choices", choices).set("storage", storage).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.moved) == null ? void 0 : _a.length)) {
          event.result = {
            bool: true,
            cost_data: result.moved[0].map((i) => i[2])
          };
        }
      }
    },
    async content(event, trigger, player) {
      if (trigger.name == "damage") {
        trigger.num++;
      } else {
        const { cost_data: groups } = event;
        player.setStorage(event.name, groups, true);
      }
    },
    intro: { content: "$" }
  },
  //张星彩
  ymhengren: {
    audio: 2,
    zhuanhuanji: true,
    marktext: "\u262F",
    mark: true,
    intro: {
      content(storage, player) {
        return `\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5${storage ? "\u7ED3\u675F\u65F6" : "\u5F00\u59CB\u65F6"}\uFF0C\u82E5\u5176\u672C\u9636\u6BB5\u6709\u3010\u6740\u3011\u7684\u5269\u4F59\u4F7F\u7528\u6B21\u6570\uFF0C\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u5C06\u8BA1\u5165\u5176\u4F7F\u7528\u6B21\u6570\u4E14\u4F24\u5BB3+1\uFF09\u3002`;
      }
    },
    trigger: { global: ["phaseUseBegin", "phaseUseEnd"] },
    filter(event, player, name) {
      const storage = player.storage.ymhengren;
      const num = event.player.getCardUsable("sha", false);
      if (name !== `phaseUse${storage ? "End" : "Begin"}`) {
        return false;
      }
      if (player === event.player) {
        return false;
      }
      return num > 0;
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const target = trigger.player;
      const result = await player.chooseToUse({
        filterCard(card) {
          if (get.name(card) !== "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        prompt: "\u6A2A\u5203\uFF1A\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011",
        ai1(card) {
          return 10 - get.value(card);
        }
      }).set("logSkill", event.name).set("oncard", () => {
        const evt = _status.event;
        if (typeof evt.baseDamage !== "number") {
          evt.baseDamage = 1;
        }
        evt.baseDamage++;
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        player.changeZhuanhuanji(event.name);
        const stat = target.getStat("card");
        const name = "sha";
        if (typeof stat[name] !== "number") {
          stat[name] = 0;
        }
        stat[name]++;
      }
    }
  },
  ymdanjue: {
    audio: 2,
    trigger: { global: "useCardToTargeted" },
    filter(event, player) {
      return event.card.name === "sha" && get.distance(event.target, player) <= 1 && event.getParent().addCount !== false;
    },
    check(event, player) {
      if (get.attitude(player, event.player) > 0 && event.player.countCards("h") > 3) {
        return true;
      }
      if (get.attitude(player, event.target) > 0 && event.player.countCards("h") <= 3) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a;
      trigger.getParent().addCount = false;
      const stat = trigger.player.getStat("card");
      const name = trigger.card.name;
      if (typeof stat[name] === "number" && stat[name] > 0) {
        stat[name]--;
      }
      if ((_a = trigger.target) == null ? void 0 : _a.isIn()) {
        await trigger.target.draw({ num: 1 });
        if (player === trigger.target) {
          return;
        }
        await trigger.target.chooseToGive({
          target: player,
          position: "he",
          prompt: `\u4F60\u53EF\u4EE5\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`,
          ai(card) {
            const { player: player2, target } = get.event();
            if (get.attitude(player2, target) > 0) {
              return 10 - get.value(card);
            }
            return 0;
          }
        }).set("target", player);
      }
    }
  },
  //关银屏
  ymsaxue: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.countPlayer((current) => !current.isLinked()) > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u6A2A\u7F6E\u4E24\u540D\u89D2\u8272",
        filterTarget(card, player2, target) {
          return !target.isLinked();
        },
        selectTarget: 2,
        ai(target) {
          const player2 = get.player();
          if (target === player2) {
            return 1;
          }
          return -get.attitude(player2, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const targets = event.targets.sortBySeat();
      await game.doAsyncInOrder(targets, async (target) => {
        await target.link(true);
      });
      let result;
      if (game.hasPlayer((current) => current !== player)) {
        result = await player.chooseTarget({
          prompt: "\u6D12\u8840\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u548C\u5176\u9020\u6210\u5171\u8BA12\u70B9\u706B\u7130\u4F24\u5BB3",
          filterTarget: lib.filter.notMe,
          forced: true,
          ai(target) {
            return -get.attitude(get.player(), target) * (target.isLinked() ? 2 : 0);
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          const target = result.targets[0];
          player.line(target);
          const func = () => {
            const event2 = get.event();
            const controls = [
              (link) => {
                const targets2 = game.filterPlayer();
                if (targets2.length) {
                  for (const target2 of targets2) {
                    target2.classList.remove("selectable");
                    target2.classList.remove("selected");
                    const counterNode = target2.querySelector(".caption");
                    if (counterNode) {
                      counterNode.childNodes[0].innerHTML = ``;
                    }
                  }
                  ui.selected.targets.length = 0;
                  game.check();
                }
                return;
              }
            ];
            event2.controls = [ui.create.control(controls.concat(["\u6E05\u9664\u9009\u62E9", "stayleft"]))];
          };
          if (event.isMine()) {
            func();
          } else if (event.isOnline()) {
            event.player.send(func);
          }
          const num = 2;
          result = await target.chooseTarget({
            prompt: `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u6D12\u8840\uFF1A\u8BF7\u5206\u914D2\u70B9\u706B\u7130\u4F24\u5BB3`,
            filterTarget(card, player2, target2) {
              return target2 === player2 || target2 === get.event().targetx;
            },
            selectTarget: 2,
            ai(target2) {
              const player2 = get.player();
              return get.damageEffect(target2, player2, player2, "fire");
            },
            forced: true,
            custom: {
              add: {
                confirm(bool) {
                  if (bool !== true) {
                    return;
                  }
                  const event2 = get.event().parent;
                  if (event2.controls) {
                    event2.controls.forEach((i) => {
                      if (i.innerText === "\u6E05\u9664\u9009\u62E9") {
                        i.custom();
                      }
                      i.close();
                    });
                  }
                  if (ui.confirm) {
                    ui.confirm.close();
                  }
                  game.uncheck();
                },
                target() {
                  if (ui.selected.targets.length) {
                    return;
                  }
                  const targets2 = game.filterPlayer();
                  if (targets2.length) {
                    for (const target2 of targets2) {
                      const counterNode = target2.querySelector(".caption");
                      if (counterNode) {
                        counterNode.childNodes[0].innerHTML = ``;
                      }
                    }
                  }
                  if (!ui.selected.targets.length) {
                    const evt = event.parent;
                    if (evt.controls) {
                      evt.controls[0].classList.add("disabled");
                    }
                  }
                }
              },
              replace: {
                target(target2) {
                  const event2 = get.event();
                  const sum = get.event().sum;
                  if (!event2.isMine()) {
                    return;
                  }
                  if (target2.classList.contains("selectable") === false) {
                    return;
                  }
                  if (ui.selected.targets.length >= sum) {
                    return false;
                  }
                  target2.classList.add("selected");
                  ui.selected.targets.push(target2);
                  let counterNode = target2.querySelector(".caption");
                  const count = ui.selected.targets.filter((i) => i === target2).length;
                  if (counterNode) {
                    counterNode = counterNode.childNodes[0];
                    counterNode.innerHTML = `\xD7${count}`;
                  } else {
                    counterNode = ui.create.caption(`<span style="font-size:24px; font-family:xinwei; text-shadow:#FFF 0 0 4px, #FFF 0 0 4px, rgba(74,29,1,1) 0 0 3px;">\xD7${count}</span>`, target2);
                    counterNode.style.right = "30px";
                    counterNode.style.bottom = "15px";
                  }
                  const evt = event2.parent;
                  if (evt.controls) {
                    evt.controls[0].classList.remove("disabled");
                  }
                  game.check();
                }
              }
            }
          }).set("targetx", player).set("sum", num).forResult();
          if ((result == null ? void 0 : result.bool) && ((_b = result.targets) == null ? void 0 : _b.length)) {
            if (!event.isMine()) {
              await game.delay();
            }
            const targets2 = result.targets.sortBySeat();
            for (const i of [player, target]) {
              if (targets2.includes(i)) {
                i.classList.remove("selectable");
                i.classList.remove("selected");
                const counterNode = i.querySelector(".caption");
                if (counterNode) {
                  counterNode.childNodes[0].innerHTML = ``;
                }
                await i.damage({ source: target, nature: "fire", num: targets2.filter((y) => y === i).length });
              }
            }
          }
        }
      }
    }
  },
  ymxianfeng: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      var _a;
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source.hasDiscardableCards(player, "he");
    },
    getIndex: (event) => event.num,
    async cost(event, trigger, player) {
      const target = trigger.source;
      const list = [event.skill, target];
      event.result = await player.discardPlayerCard({
        target,
        prompt: get.prompt(...list),
        prompt2: "\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u82B1\u8272\u4E3A\u672C\u56DE\u5408\u9996\u6B21\u8FDB\u5165\u5F03\u724C\u5806\uFF0C\u4F60\u83B7\u5F97\u4E4B",
        position: "he",
        ai(button) {
          if (!get.event().att) {
            return 0;
          }
          const card = button.link;
          if (get.position(card) !== "e") {
            return 1;
          }
          return get.value(card) * (get.subtypes(card).includes("equip2") ? 5 : 1);
        }
      }).set("att", get.attitude(player, target) < 0).set("logSkill", list).forResult();
    },
    popup: false,
    logTarget: "source",
    async content(event, trigger, player) {
      const {
        cards: [card]
      } = event;
      const suit = get.suit(card);
      let num = 0;
      game.getGlobalHistory("cardMove", (evt) => {
        var _a;
        if (evt.name !== "lose" && evt.name !== "cardsDiscard") {
          return false;
        }
        if (evt.name === "lose" && evt.position !== ui.discardPile) {
          return false;
        }
        if (evt === trigger || evt.getParent() === trigger) {
          return false;
        }
        if ((_a = evt.cards) == null ? void 0 : _a.some((card2) => get.suit(card2) === suit)) {
          num++;
        }
      });
      if (num === 1) {
        await player.gain({ cards: [card], animate: "gain2" });
      }
    }
  },
  //赵襄
  ymqianling: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return player.hasCards("h") && game.hasPlayer((current) => get.info("ymqianling").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player !== target && target.hasCards("h");
    },
    selectTarget: [1, 3],
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      var _a;
      const targets = event.targets.concat(player).filter((i) => i.hasCards("h"));
      targets.sortBySeat();
      const cards = targets.map((target) => target.getCards("h")).flat();
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u6F5C\u8046\u3011`).set("customButton", (button) => {
        const target = get.owner(button.link);
        if (target) {
          game.createButtonCardsetion(`${target.getName(true)}`, button);
        }
      }).set("delay_time", 4).set("multipleShow", true);
      if (targets.some((target) => target !== player && target.countCards("h", (card) => get.color(card) === "black") === player.countCards("h", (card) => get.color(card) === "black"))) {
        const result = await player.chooseTarget({
          prompt: "\u6F5C\u8046\uFF1A\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u9ED1\u8272\u624B\u724C\u6570\u4E0E\u4F60\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u624B\u724C",
          filterTarget(card, player2, target) {
            return target !== player2 && get.event().targets.includes(target) && target.countCards("h", (card2) => get.color(card2) === "black") === player2.countCards("h", (card2) => get.color(card2) === "black");
          },
          ai(target) {
            const player2 = get.player();
            if (get.attitude(player2, target) < 0) {
              return target.getCards("h").reduce((a, b) => a + get.value(b), 0) > player2.getCards("h").reduce((a, b) => a + get.value(b), 0);
            }
            return 0;
          }
        }).set("targets", targets).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          await player.swapHandcards(result.targets[0]);
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player: 1,
        target(player, target) {
          return target.countCards("h");
        }
      }
    }
  },
  ymqueying: {
    audio: 2,
    enable: ["chooseToUse"],
    filter(event, player) {
      if (player.countCards("h") >= player.maxHp) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (!["sha", "shan"].includes(info[2])) {
          return false;
        }
        return event.filterCard(
          get.autoViewAs(
            {
              name: info[2],
              nature: info[3]
            },
            "unsure"
          ),
          player,
          event
        );
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (!["sha", "shan"].includes(info[2])) {
            return false;
          }
          return event.filterCard(
            get.autoViewAs(
              {
                name: info[2],
                nature: info[3]
              },
              "unsure"
            ),
            player,
            event
          );
        });
        return ui.create.dialog("\u96C0\u5F71", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2]
          },
          player,
          _status.event.getParent()
        );
      },
      check(button) {
        var _a;
        if (((_a = get.event().getParent()) == null ? void 0 : _a.type) !== "phase") {
          return 1;
        }
        return get.player().getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          filterCard: () => false,
          selectCard: -1,
          audio: "ymqueying",
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("ymqueying");
            await player2.gain({ cards: lib.card.ying.getYing(1), animate: "gain2" });
          }
        };
      },
      prompt(links, player) {
        return `\u83B7\u5F97\u4E00\u5F20\u3010\u5F71\u3011\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}`;
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      return ["sha", "shan"].includes(name) && player.countCards("h") < player.maxHp;
    },
    ai: {
      order: 7,
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (player.countCards("h") >= player.maxHp) {
          return false;
        }
      },
      result: {
        player: 1
      }
    }
  },
  //梦貂蝉
  ymdiyu: {
    audio: 2,
    trigger: { global: "roundStart" },
    derivation: ["benghuai", "tongji", "olbihun", "dcyiju"],
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u4EE4\u4E00\u540D\u89D2\u8272\u672C\u8F6E\u4F24\u5BB3+1",
        ai(target) {
          const player2 = get.player();
          if (player2.getStorage("ymdiyu_gived").length > 3) {
            return get.attitude(player2, target) * Math.max(1, target.countCards("h"));
          }
          if (player2.hasCards("hs", (card) => get.name(card) === "shan")) {
            return -get.attitude(player2, target);
          }
          return 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      target.addTempSkill(`${event.name}_dam`, "roundStart");
      target.addMark(`${event.name}_dam`, 1, false);
      const skills2 = get.info(event.name).derivation.slice().removeArray(player.getStorage(`${event.name}_gived`)).removeArray(target.getSkills(null, false, false));
      if (skills2.length) {
        const list = [];
        for (const skill of skills2) {
          list.push([skill, `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010${get.translation(skill)}\u3011</div><div>${lib.translate[`${skill}_info`]}</div></div>`]);
        }
        const result = skills2.length > 1 ? await player.chooseButton({
          createDialog: [`\u4EE4${get.translation(target)}\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD`, [list, "textbutton"]],
          forced: true,
          ai(button) {
            const { player: player2, skills: skills3, target: target2 } = get.event();
            if (get.attitude(player2, target2) > 0 && skills3.containsSome("benghuai", "tongji")) {
              return button.link === ["benghuai", "tongji"].removeArray(skills3).randomGet();
            }
            return button.link === skills3.randomGet();
          }
        }).set("skills", skills2).set("target", target).forResult() : { bool: true, links: skills2 };
        if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
          const skill = result.links[0];
          await target.addSkills(skill);
          player.addSkill(`${event.name}_gived`);
          player.markAuto(`${event.name}_gived`, [skill]);
        }
      }
    },
    subSkill: {
      gived: {
        charlotte: true,
        onremove: true,
        intro: {
          content(storage, player) {
            return `\u5DF2\u9009\u62E9\u8FC7\uFF1A${storage.map((skill) => get.poptip(skill)).join("\u3001")}`;
          }
        }
      },
      dam: {
        charlotte: true,
        forced: true,
        mark: true,
        onremove: true,
        intro: { content: "\u672C\u8F6E\u9020\u6210\u4F24\u5BB3+#" },
        trigger: { source: "damageBegin2" },
        filter(event, player) {
          return player.hasMark("ymdiyu_dam");
        },
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
        }
      }
    }
  },
  ymfuyi: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    filter(event, player) {
      return event.card.name === "sha" && game.hasPlayer((current) => lib.filter.targetEnabled2(event.card, event.player, current) && !event.targets.includes(current));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: `\u9009\u62E9\u4E00\u540D\u89D2\u8272\u4E5F\u6210\u4E3A${get.translation(trigger.card)}\u7684\u76EE\u6807`,
        filterTarget(crd, player2, target) {
          return lib.filter.targetEnabled2(get.event().card, get.event().targetx, target) && !get.event().targets.includes(target);
        },
        ai(target) {
          const { player: player2, targetx, card } = get.event();
          return get.effect(target, card, targetx, player2);
        }
      }).set("card", trigger.card).set("targetx", trigger.player).set("targets", trigger.targets).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      trigger.targets.add(target);
      await game.asyncDraw(trigger.targets);
      player.when({ global: "shaMiss" }).filter((evt) => evt.player === trigger.player && evt.card === trigger.card).step(async (event2, trigger2, player2) => {
        const targets = trigger.targets;
        const index = targets.indexOf(trigger2.target);
        if (index !== -1) {
          const targetx = targets.slice(index + 1, targets.length);
          trigger.getParent().excluded.addArray(targetx);
          game.log(trigger.card, "\u5BF9", targetx, "\u65E0\u6548");
        }
      });
    }
  },
  ymjiuji: {
    audio: 2,
    trigger: { global: "roundEnd" },
    filter(event, player) {
      return game.players.length > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u9009\u62E9\u4E24\u540D\u89D2\u8272\u4F9D\u6B21\u6267\u884C\u4E00\u4E2A\u4EC5\u80FD\u5BF9\u5BF9\u65B9\u4F7F\u7528\u724C\u4E14\u53CC\u65B9\u6280\u80FD\u4E92\u6362\u7684\u989D\u5916\u56DE\u5408",
        selectTarget: 2,
        ai(target) {
          return get.attitude(get.player(), target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      const target1 = targets[0];
      const target2 = targets[1];
      const skills1 = target1.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        return info && !info.charlotte;
      });
      const skills2 = target2.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        return info && !info.charlotte;
      });
      player.addTempSkill(`${event.name}_effect2`, "roundStart");
      player.setStorage(`${event.name}_effect2`, [target1, target2, skills1, skills2], true);
      target1.insertPhase();
      target2.insertPhase();
    },
    subSkill: {
      effect2: {
        charlotte: true,
        silent: true,
        lastDo: true,
        popup: false,
        onremove(player, skill) {
          const storage = player.storage[skill];
          if ((storage == null ? void 0 : storage.length) && player.storage[`${skill}2`]) {
            const [target1, target2, skills1, skills2] = storage;
            target1.changeSkills(skills1, skills2);
            target1.removeSkill("ymjiuji_effect");
            target2.changeSkills(skills2, skills1);
            target2.removeSkill("ymjiuji_effect");
          }
          delete player.storage[skill];
          delete player.storage[`${skill}2`];
        },
        trigger: {
          global: ["phaseBefore", "phaseAfter", "phaseCancelled"]
        },
        filter(event, player, name) {
          const storage = player.storage["ymjiuji_effect2"];
          if (storage == null ? void 0 : storage.length) {
            const [target1, target2, skills1, skills2] = storage;
            if (name === "phaseBefore") {
              return event.player === target1 && event.skill === "ymjiuji";
            } else if (name === "phaseCancelled") {
              return event.player === target2 && event.skill === "ymjiuji";
            }
            return event.player === target2 && event.skill === "ymjiuji" || !(target2 == null ? void 0 : target2.isIn());
          }
          return false;
        },
        async content(event, trigger, player) {
          const storage = player.storage["ymjiuji_effect2"];
          if (storage == null ? void 0 : storage.length) {
            const [target1, target2, skills1, skills2] = storage;
            const name = event.triggername;
            if (name === "phaseBefore") {
              player.setStorage(`${event.name}2`, true, true);
              target1.changeSkills(skills2, skills1);
              target1.addSkill("ymjiuji_effect");
              target1.markAuto("ymjiuji_effect", [target2]);
              if (target2 == null ? void 0 : target2.isIn()) {
                target2.changeSkills(skills1, skills2);
                target2.addSkill("ymjiuji_effect");
                target2.markAuto("ymjiuji_effect", [target1]);
              }
            } else {
              player.removeSkill(event.name);
            }
          }
        }
      },
      effect: {
        charlotte: true,
        onremove: true,
        mark: true,
        intro: {
          content: "\u4F7F\u7528\u724C\u4EC5\u80FD\u6307\u5B9A$\u4E3A\u76EE\u6807"
        },
        mod: {
          playerEnabled(card, player, target) {
            if (!player.getStorage("ymjiuji_effect").includes(target)) {
              return false;
            }
          }
        }
      }
    }
  },
  //线下奶龙
  ymfriendzhugelianggongli: {
    audio: "friendzhugelianggongli",
    locked: true,
    ai: { combo: "ymfriendyance" }
  },
  ymfriendyance: {
    audio: ["friendyance1.mp3", "friendyance2.mp3", "friendyance3.mp3"],
    logAudio: () => ["friendyance1.mp3"],
    trigger: { global: "roundStart" },
    async content(event, trigger, player) {
      var _a;
      const bool = player.hasSkill("ymfriendzhugelianggongli") && get.info("friendgongli").isFriendOf(player, "friend_pangtong");
      let num = 5 + bool;
      await player.draw({ num });
      if (!player.hasCards("h")) {
        return;
      }
      num = Math.min(num, player.countCards("h"));
      const result = await player.chooseCard({
        prompt: `\u6F14\u7B56\uFF1A\u5C06${get.cnNumber(num)}\u5F20\u624B\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF08\u5148\u9009\u62E9\u7684\u5728\u4E0A\uFF09`,
        selectCard: num,
        position: "h",
        ai(card) {
          return -player.getUseValue(card);
        },
        forced: true,
        filterOk() {
          var _a2;
          return ((_a2 = ui.selected.cards) == null ? void 0 : _a2.length) === get.event().num;
        }
      }).set("num", num).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const cards = result.cards.reverse();
        player.addTempSkill(`${event.name}_yance`, "roundStart");
        await player.addToExpansion({ cards, source: player, animate: "give", gaintag: [`${event.name}_yance`] });
        await event.trigger("ymfriendyance_minigame");
      }
    },
    subSkill: {
      round: { charlotte: true },
      yance: {
        forced: true,
        charlotte: true,
        audio: "ymfriendyance",
        logAudio: () => ["friendyance2.mp3", "friendyance3.mp3"],
        onremove(player, skill) {
          delete player.storage[skill];
          const cards = player.getExpansions(skill);
          if (cards.length) {
            player.loseToDiscardpile({ cards });
          }
        },
        marktext: "\u7B56",
        intro: {
          name: "\u6F14\u7B56",
          markcount(storage, player) {
            return player.getExpansions("ymfriendyance_yance").length;
          },
          mark(dialog, content, player) {
            if (!player.storage.ymfriendyance_yance && !player.isUnderControl(true)) {
              return "\u5929\u673A\u53EF\u77E5\u5374\u4E0D\u53EF\u8BF4...";
            }
            const cards = player.getExpansions("ymfriendyance_yance");
            if (cards.length) {
              dialog.addAuto(cards);
            } else {
              return "\u65E0\u6F14\u7B56\u724C";
            }
          }
        },
        trigger: { global: "useCard" },
        filter(event, player) {
          return player.hasExpansions("ymfriendyance_yance");
        },
        async content(event, trigger, player) {
          const cardx = player.getExpansions(event.name)[0];
          const card = trigger.card;
          await player.loseToDiscardpile({ cards: [cardx] });
          const bool = player.hasSkill("ymfriendzhugelianggongli") && get.info("friendgongli").isFriendOf(player, "friend_xushu") && !player.hasSkill("ymfriendyance_round");
          player.addTempSkill("ymfriendyance_round", "roundStart");
          let num = 0;
          if (get.suit(card) === get.suit(cardx)) {
            num++;
          }
          if (get.type2(card) === get.type2(cardx)) {
            num++;
          }
          if (num < 2 && bool) {
            num++;
          }
          if (player.storage[event.name]) {
            num *= 2;
          }
          if (num > 0) {
            player.popup("\u6D17\u5177");
            await player.draw({ num });
          } else {
            player.popup("\u676F\u5177");
          }
          if (!player.hasExpansions("ymfriendyance_yance")) {
            player.removeSkill(event.name);
          }
        },
        mod: {
          aiOrder(player, card, num) {
            const cards = player.getExpansions("ymfriendyance_yance");
            if (!cards.length || num <= 0) {
              return;
            }
            const bool = player.hasSkill("ymfriendzhugelianggongli") && get.info("friendgongli").isFriendOf(player, "friend_xushu") && !player.hasSkill("ymfriendyance_round");
            if (bool) {
              return;
            }
            const cardx = cards[0];
            if (get.suit(card) === get.suit(cardx) || get.type2(card) === get.type2(cardx)) {
              return num += 100;
            }
          }
        }
      }
    }
  },
  ymfriendfangqiu: {
    audio: ["friendfangqiu1.mp3", "friendfangqiu2.mp3"],
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    trigger: { player: "ymfriendyance_minigame" },
    filter(event, player) {
      return player.hasExpansions("ymfriendyance_yance");
    },
    check(event, player) {
      const target = game.findPlayer((target2) => target2.getSeatNum() === 1);
      if (target == null ? void 0 : target.isIn()) {
        return get.attitude(player, target) > 0;
      }
      return 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.ymfriendyance_yance = true;
      const cards = player.getExpansions("ymfriendyance_yance");
      if (cards.length) {
        await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
      }
    },
    ai: { combo: "ymfriendyance" }
  }
};
var offline_chunqiu_default = skills;
export {
  offline_chunqiu_default as default
};
