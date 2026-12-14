import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //星诸葛瑾
  starzunjian: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasDiscardableCards(player, "h", (card) => !player.getStorage("starzunjian_used").includes(get.suit(card)));
    },
    filterCard(card, player) {
      if (player.getStorage("starzunjian_used").includes(get.suit(card))) {
        return false;
      }
      if (!lib.filter.cardDiscardable(card, player, "starzunjian")) {
        return false;
      }
      if (ui.selected.cards.length) {
        return get.suit(card) === get.suit(ui.selected.cards[0]);
      }
      return true;
    },
    selectCard() {
      var _a;
      if ((_a = ui.selected.cards) == null ? void 0 : _a.length) {
        return -1;
      }
      return 1;
    },
    position: "h",
    filterTarget: true,
    check(card) {
      return 8 - get.value(card);
    },
    async content(event, trigger, player) {
      const cards = event.cards;
      const target = event.target;
      player.addTempSkill(event.name + "_used");
      player.markAuto(event.name + "_used", [get.suit(cards[0])]);
      const num = lib.suit.slice().removeArray(player.getCards("h").map((card) => get.suit(card))).length;
      if (num > 0) {
        await target.draw({ num });
      }
      if (target.isMaxHandcard(true) && target != player) {
        await target.chooseToGive({ target: player, selectCard: [1, 2], position: "h", prompt: `\u5C0A\u8C0F\uFF1A\u4F60\u53EF\u4EE5\u4EA4\u7ED9${get.translation(player)}\u81F3\u591A\u4E24\u5F20\u624B\u724C` });
      }
      if (target.isMinHp(true) && target.isDamaged()) {
        const result = await player.chooseBool({
          prompt: `\u5C0A\u8C0F\uFF1A\u662F\u5426\u4EE4${get.translation(target)}\u56DE\u590D\u4E00\u70B9\u4F53\u529B`,
          ai() {
            const { player: player2, target: target2 } = get.event();
            if (get.attitude(player2, target2) > 0) {
              return 1;
            }
            return 0;
          }
        }).set("target", target).forResult();
        if (result == null ? void 0 : result.bool) {
          await target.recover();
        }
      }
    },
    ai: {
      order: 0.01,
      result: {
        player: 1,
        target(player, target) {
          if (target.hasSkillTag("nogain")) {
            return 0;
          }
          if (get.attitude(player, target) < 0) {
            return 0;
          }
          return target.countCards("h") * Math.max(1, target.getDamagedHp());
        }
      }
    },
    subSkill: { used: { charlotte: true, onremove: true, intro: { content: "\u672C\u56DE\u5408\u5DF2\u5F03\u7F6E\u82B1\u8272\uFF1A$" } } }
  },
  starhongya: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    filter(event, player) {
      return player.hasCards("h") && player != event.player && typeof get.number(event.card) == "number";
    },
    usable: 2,
    async cost(event, trigger, player) {
      const num = get.number(trigger.card);
      event.result = await player.chooseCard({
        prompt: get.prompt(event.skill),
        prompt2: `\u91CD\u94F8\u4E00\u5F20\u70B9\u6570\u6BD4${num}\u66F4\u5927\u7684\u624B\u724C\u4EE4${get.translation(trigger.card)}\u5BF9\u4F60\u65E0\u6548`,
        filterCard(card, player2) {
          if (!lib.filter.cardRecastable(card, player2)) {
            return false;
          }
          return get.number(card) > get.event().num;
        },
        ai(card) {
          const { player: player2, target, cardx } = get.event();
          if (get.effect(player2, cardx, target, player2) <= 0) {
            return 114514 - get.value(card);
          }
          return 0;
        }
      }).set("num", num).set("target", trigger.player).set("cardx", trigger.card).forResult();
    },
    async content(event, trigger, player) {
      const { cards } = event;
      trigger.getParent().excluded.add(player);
      const num = lib.suit.slice().removeArray(player.getCards("h").map((card) => get.suit(card))).length;
      const num1 = get.number(cards[0]), num2 = Math.max(0, ...player.getCards("h").map((card) => get.number(card)));
      await player.recast(cards);
      if (num1 >= num2 && num > 0) {
        await player.draw({ num });
      }
    }
  },
  //曹豹
  yanjiu: {
    audio: 2,
    forced: true,
    trigger: { global: "roundEnd" },
    getNum(player) {
      return player.countRoundHistory("useCard", (evt) => evt.card.name == "jiu");
    },
    async content(event, trigger, player) {
      const num = get.info(event.name).getNum(player);
      if (num > 0) {
        await player.loseHp(num);
        if (game.hasPlayer((current) => current != player)) {
          const result = await player.chooseTarget(lib.filter.notMe, "\u8BF7\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5176\u4E0B\u6B21\u53D7\u5230\u3010\u6740\u3011\u7684\u4F24\u5BB3+1", true).set("ai", (target) => {
            const player2 = get.player();
            return -get.attitude(player2, target);
          }).forResult();
          if (result == null ? void 0 : result.bool) {
            const target = result.targets[0];
            player.line(target);
            target.addSkill(event.name + "_effect");
            target.addMark(event.name + "_effect", 1, false);
          }
        }
      } else {
        await player.recover();
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { player: "damageBegin3" },
        filter(event, player) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) == "sha";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        intro: { content: "\u4E0B\u6B21\u53D7\u5230\u3010\u6740\u3011\u7684\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+#" }
      }
    }
  },
  poyin: {
    audio: 2,
    forced: true,
    trigger: { player: "phaseBegin" },
    async content(event, trigger, player) {
      var _a;
      let result = await player.draw({ num: player.maxHp }).forResult();
      if (get.itemtype(result == null ? void 0 : result.cards) != "cards") {
        return;
      }
      const list = [player.getDamagedHp(), player.getHp()].sort((a, b) => a - b);
      const hs = player.getCards("h", (card) => result.cards.includes(card));
      if (hs.length <= list[1]) {
        result = { bool: true, cards: hs };
      } else {
        result = await player.chooseCard({
          prompt: `\u8FEB\u996E\uFF1A\u9009\u62E9\u5176\u4E2D${get.cnNumber(list[0])}\u5F20\u6216${get.cnNumber(list[1])}\u5F20\u724C\u89C6\u4E3A\u3010\u9152\u3011`,
          forced: true,
          position: "h",
          selectCard: list,
          filterCard(card, player2) {
            var _a2;
            return (_a2 = get.event().cards) == null ? void 0 : _a2.includes(card);
          },
          filterOk() {
            var _a2;
            return get.event().list.includes((_a2 = ui.selected.cards) == null ? void 0 : _a2.length);
          },
          ai(card) {
            const num = get.event().selectCard[0];
            if (num == 0) {
              if (player.getHp() >= 3) {
                return 0;
              }
              return 6 - get.value(card);
            } else {
              if (ui.selected.cards.length == get.event().selectCard[0]) {
                return 0;
              }
              return 6 - get.value(card);
            }
          }
        }).set("list", list).set("cards", result.cards).forResult();
      }
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        player.addSkill(`${event.name}_jiu`);
        player.addGaintag(result.cards, `${event.name}_jiu`);
      }
    },
    group: "poyin_end",
    subSkill: {
      end: {
        audio: "poyin",
        trigger: { player: "phaseEnd" },
        forced: true,
        logTarget(event, player, name) {
          return game.filterPlayer((target) => target.isMaxHandcard()).sortBySeat();
        },
        async content(event, trigger, player) {
          var _a;
          const { targets } = event;
          for (const target of targets.sortBySeat()) {
            if (!target.isIn()) {
              continue;
            }
            const reality = player.countCards("h", "jiu") > player.countCards("h", (card) => get.name(card) != "jiu");
            const result = await target.chooseBool({
              prompt: `\u8FEB\u996E\uFF1A\u8BF7\u731C\u6D4B${get.translation(player)}\u624B\u724C\u4E2D\u7684\u3010\u9152\u3011\u662F\u5426\u591A\u4E8E\u5176\u4F59\u624B\u724C`,
              choice: (() => {
                const view = target.hasSkillTag("viewHandcard", null, player, true);
                if (view) {
                  return reality;
                }
                if (player == target) {
                  return !reality;
                }
                return Math.random() > 0.5;
              })()
            }).forResult();
            const bool = Boolean(result == null ? void 0 : result.bool);
            if (bool == reality) {
              target.popup("\u731C\u6D4B\u6B63\u786E");
              game.log(target, "#g\u731C\u6D4B\u6B63\u786E");
              const card = get.cardPile2((card2) => get.name(card2) == "sha");
              if (card) {
                await target.gain({ cards: [card], animate: "gain2" });
              }
            } else {
              target.popup("\u731C\u6D4B\u9519\u8BEF");
              game.log(target, "#g\u731C\u6D4B\u9519\u8BEF");
              const result2 = await player.chooseCard({
                prompt: `\u8FEB\u996E\uFF1A\u4F60\u53EF\u4EE5\u91CD\u94F8\u4EFB\u610F\u5F20\u724C`,
                selectCard: [1, Infinity],
                filterCard: lib.filter.cardRecastable,
                position: "he",
                ai(card) {
                  const player2 = get.player();
                  if (player2.hasSkill("yanjiu") && get.name(card) == "jiu") {
                    return 8 - get.value(card);
                  }
                  return 6 - get.value(card);
                }
              }).forResult();
              if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length)) {
                await player.recast(result2.cards);
              }
            }
          }
        }
      },
      jiu: {
        charlotte: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        mod: {
          cardname(card, player) {
            if (get.itemtype(card) == "card" && card.hasGaintag("poyin_jiu")) {
              return "jiu";
            }
          }
        }
      }
    }
  },
  //星张松
  starxisong: {
    audio: 2,
    trigger: {
      global: "phaseUseBegin"
    },
    round: 1,
    filter(event, player) {
      return event.player != player && event.player.countCards("h") > 0;
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) < 0;
    },
    getList: (card) => [get.type2(card), get.suit(card), get.number(card)],
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      await player.viewHandcards(target);
      player.addTempSkill(`${event.name}_mark`, "phaseChange");
      player.markAuto(`${event.name}_mark`, target.getCards("h"));
      player.when({ global: "phaseUseEnd" }).filter((evt) => evt == trigger).then(async (event2, trigger2, player2) => {
        if (!target.isIn() || !target.countCards("h")) {
          return;
        }
        const known = target.getCards("h", (card) => card.isKnownBy(player2));
        const types = ["basic", "trick", "equip"];
        const suits = lib.suit.slice();
        const numbers = Array.from({ length: 13 }).map((val, i) => i + 1);
        const getList = get.info("starxisong").getList;
        const result = await player2.chooseButton([`\u6089\u8BF5\uFF1A\u8BF7\u58F0\u660E\u4E00\u4E2A\u7C7B\u522B\u3001\u82B1\u8272\u548C\u70B9\u6570\u5E76\u5C55\u793A${get.translation(target)}\u7684\u624B\u724C`, [types.map((i) => [i, get.translation(i)]), "tdnodes"], [suits.map((i) => [i, get.translation(i)]), "tdnodes"], [numbers.map((i) => [i, get.strNumber(i)]), "tdnodes"]], 3, true).set("filterButton", (button) => {
          const { buttons } = ui.selected;
          const { link } = button;
          if (!buttons.length) {
            return ["basic", "trick", "equip"].includes(link);
          } else if (buttons.length == 1) {
            return lib.suit.includes(link);
          } else {
            return typeof link == "number";
          }
          return false;
        }).set(
          "list",
          known.randomGets(1).flatMap((i) => getList(i))
        ).set("ai", (button) => {
          const { list } = get.event();
          if (!(list == null ? void 0 : list.length)) {
            return Math.random();
          }
          return list.includes(button.link);
        }).forResult();
        const { links } = result;
        if (links == null ? void 0 : links.length) {
          game.log(player2, "\u58F0\u660E\u4E86", `#g${get.translation(links[0])}\u3001${get.translation(links[1])}\u3001${get.strNumber(links[2])}`);
          await target.showHandcards();
          const hs = target.getCards("h").filter((card) => getList(card).every((val, idx) => val == links[idx]));
          if (hs.length) {
            player2.popup("\u6D17\u5177");
            await target.modedDiscard(hs);
            player2.refreshSkill("starxisong");
            while (hs.length) {
              const card = hs.shift();
              if (get.position(card) == "d" && (player2.hasUseTarget(card, void 0, true) || get.info(card).notarget && lib.filter.cardEnabled(card, player2))) {
                await player2.chooseUseTarget(card, true, false);
              }
            }
          } else {
            player2.popup("\u676F\u5177");
          }
        }
      });
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        intro: {
          name: "\u6089\u8BF5\uFF08\u89C2\u770B\u7684\u724C\uFF09",
          markcount: () => 0,
          mark(dialog, storage, player) {
            if (player.isUnderControl(true)) {
              dialog.add(storage);
            } else {
              dialog.addText("\u96E8\u5973\u65E0\u74DC");
            }
          }
        }
      }
    }
  },
  starfanglang: {
    audio: 2,
    trigger: { player: "phaseDrawEnd" },
    filter(event, player) {
      const hs = player.getCards("he");
      return player.getHistory("gain", (evt) => evt.getParent("phaseDraw") == event).reduce((list, evt) => [...list, ...evt.cards], []).containsSome(...hs);
    },
    check: () => true,
    async cost(event, trigger, player) {
      const cards = player.getHistory("gain", (evt) => evt.getParent("phaseDraw") == trigger).reduce((list, evt) => [...list, ...evt.cards], []);
      event.result = await player.chooseCard({
        prompt: get.prompt2(event.skill),
        position: "he",
        filterCard(card, player2) {
          return get.event().cards.includes(card);
        },
        cards,
        ai(card) {
          return Math.random();
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const { cards } = event;
      player.addTempSkill(event.name + "_draw", { player: "phaseBeforeStart" });
      player.markAuto(event.name + "_draw", cards);
      await player.showCards(cards);
    },
    group: ["starfanglang_gain"],
    subSkill: {
      draw: {
        audio: "starfanglang",
        charlotte: true,
        onremove: true,
        intro: { content: "cards" },
        trigger: { player: ["useCard", "respond"] },
        forced: true,
        filter(event, player) {
          const storage = player.getStorage("starfanglang_draw");
          return storage.length > 0 && (player.getHistory("useCard").indexOf(event) == 0 || player.getHistory("respond").indexOf(event) == 0) && !event.cards.containsSome(...storage) && get.info("starfanglang_draw").getNum(player, event.card) > 0;
        },
        getNum(player, card) {
          const getList = get.info("starxisong").getList;
          const storage = player.getStorage("starfanglang_draw");
          const list = storage.map((i) => getList(i));
          const keys = ["type2", "suit", "number"];
          return keys.filter((key, idx) => list.some((i) => i[idx] == get[key](card))).length;
        },
        async content(event, trigger, player) {
          await player.draw(get.info(event.name).getNum(player, trigger.card));
        }
      },
      gain: {
        audio: "starfanglang",
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.hasDiscardableCards(player, "he");
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseToDiscard(`###${get.prompt(event.skill)}###\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5F03\u724C\u5806\u4E2D\u4E0E\u6B64\u724C\u7C7B\u522B\u3001\u70B9\u6570\u3001\u82B1\u8272\u76F8\u540C\u7684\u724C\u5404\u4E00\u5F20\u724C\u3002`, "he", "chooseonly").set("ai", (card) => 7 - get.value(card)).forResult();
        },
        async content(event, trigger, player) {
          const { cards } = event;
          await player.discard(cards);
          const gain = [];
          const keys = ["type2", "suit", "number"];
          keys.forEach((key, idx) => {
            const card = get.discardPile((card2) => {
              return !gain.includes(card2) && get[key](card2) == get[key](cards[0]);
            });
            if (card) {
              gain.push(card);
            }
          });
          if (gain.length) {
            await player.gain(gain, "gain2");
          }
        }
      }
    }
  },
  //星张郃
  starjunxi: {
    audio: 2,
    trigger: {
      player: ["phaseUseBegin", "phaseUseEnd"]
    },
    filter(event, player, name, list) {
      var _a;
      if (name == "phaseUseEnd") {
        return (_a = list[0]) == null ? void 0 : _a.isIn();
      }
      return game.hasPlayer((current) => current != player);
    },
    getIndex(event, player, name) {
      if (name == "phaseUseEnd") {
        return player.getStorage("starjunxi");
      }
      return 1;
    },
    async cost(event, trigger, player) {
      if (event.triggername == "phaseUseEnd") {
        event.result = {
          bool: true,
          targets: [event.indexedData[0]]
        };
        return;
      }
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        return -get.attitude(get.player(), target);
      }).forResult();
    },
    intro: {
      content(storage) {
        return storage.map((info) => `${get.translation(info[0])}\uFF1A${info[1]}`).join("<br>");
      }
    },
    onremove: true,
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0], num = player.countCards("h");
      if (event.triggername == "phaseUseBegin") {
        player.markAuto(event.name, [[target, num]]);
        return;
      }
      const list = player.getStorage(event.name), index = list.findIndex((info) => info[0] == target);
      if (index < 0) {
        return;
      }
      const num2 = list.splice(index, 1)[0][1];
      player.setStorage(event.name, list, true);
      const numx = Math.abs(num - num2);
      if (numx == 0) {
        await player.chooseToDiscard("he", true, 2);
        return;
      }
      const result = target.countDiscardableCards(target, "he") > 0 ? await target.chooseToDiscard(`\u5F03\u7F6E${get.cnNumber(numx)}\u5F20\u724C\uFF0C\u6BCF\u5C11\u5F03\u7F6E\u4E00\u5F20\u724C\u4FBF\u5931\u53BB1\u70B9\u4F53\u529B`, [1, numx], "he").set("ai", (card) => {
        const { eff, maxNum: num3, player: player2 } = get.event();
        if (eff > 0) {
          const numx2 = num3 - ui.selected.cards.length;
          if (numx2 < player2.hp) {
            return 0;
          }
        }
        return 10 - get.value(card);
      }).set("complexCard", true).set("maxNum", numx).set("eff", get.effect(target, { name: "losehp" }, target, target)).forResult() : {
        bool: false
      };
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const numx2 = numx - result.cards.length;
        if (numx2 > 0) {
          await target.loseHp(numx2);
        }
      } else {
        await target.loseHp(numx);
      }
    }
  },
  starjixian: {
    audio: 2,
    trigger: {
      player: "phaseDiscardAfter"
    },
    filter(event, player) {
      const evt = game.getGlobalHistory("everything", (evt2) => evt2.name == "phaseUse" && evt2.player == player)[0];
      if (!evt || _status.currentPhase != player) {
        return false;
      }
      return !player.hasHistory("useCard", (evtx) => evtx.getParent("phaseUse") == evt && ["basic", "trick"].includes(get.type2(evtx.card)));
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      const evt = trigger.getParent("phase", true);
      if (evt) {
        evt.phaseList.splice(evt.num + 1, 0, `phaseUse|${event.name}`);
        player.when("phaseUseBegin").filter((evt2) => evt2._extraPhaseReason == event.name).step(async (event2, trigger2, player2) => {
          player2.addTempSkill(`starjixian_limit`, "phaseChange");
        });
      }
    },
    subSkill: {
      limit: {
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            if (get.type(card) == "equip") {
              return false;
            }
          }
        }
      }
    }
  },
  old_starjixian: {
    audio: 2,
    trigger: {
      player: "phaseBegin"
    },
    forced: true,
    filter(event, player) {
      var _a;
      return ((_a = event.phaseList) == null ? void 0 : _a.length) > 1;
    },
    async content(event, trigger, player) {
      var _a;
      const evts = game.getAllGlobalHistory("everything", (evt) => {
        var _a2;
        if (evt.name != "phase" || evt.player != player) {
          return false;
        }
        return !evt._finished && ((_a2 = evt.phaseList) == null ? void 0 : _a2.length);
      }), filter = (phase) => lib.phaseName.includes(phase);
      let lastPhaseList = [];
      if ((evts == null ? void 0 : evts.length) > 1) {
        lastPhaseList = evts.at(-2).phaseList.filter(filter);
      }
      const list = trigger.phaseList.map((name, index) => [index + 1, "", name]).filter((info) => filter(info[2]));
      const result = await player.chooseToMove("\u673A\u5148\uFF1A\u8C03\u6574\u672C\u56DE\u5408\u989D\u5B9A\u9636\u6BB5\u987A\u5E8F", true).set("list", [
        [
          "\u989D\u5B9A\u9636\u6BB5",
          [
            list,
            (item, type, position, noclick, node) => {
              let showCard = [item[0], item[1], `lusu_${item[2]}`];
              node = ui.create.buttonPresets.vcard(showCard, type, position, noclick);
              node.node.info.innerHTML = `<span style = "color:#ffffff">${item[0]}</span>`;
              node.node.info.style["font-size"] = "20px";
              node._link = node.link = item;
              node._customintro = (uiintro) => {
                uiintro.add(get.translation(node._link[2]));
                uiintro.addText(`\u6B64\u9636\u6BB5\u4E3A\u672C\u56DE\u5408\u7B2C${get.cnNumber(node._link[0], true)}\u4E2A\u9636\u6BB5`);
                return uiintro;
              };
              return node;
            }
          ]
        ]
      ]).set("filterOk", (moved) => {
        const { lastPhaseList: preList } = get.event(), list2 = moved[0];
        if (preList.length != list2.length) {
          return true;
        }
        return list2.some((info, index) => preList[index] != info[2]);
      }).set("lastPhaseList", lastPhaseList).set("filterMove", (from, to, moved) => {
        return typeof to != "number";
      }).set("processAI", (list2) => {
        const { lastPhaseList: preList, player: player2, filterOk } = get.event();
        let moved = list2[0][1][0].slice(0), newList = [];
        const addPhase = (name, pre) => {
          const index = moved.findIndex((info) => info[2] == name);
          if (index < 0) {
            return newList;
          }
          const tempList = [newList, moved.splice(index, 1)];
          if (pre === true) {
            tempList.reverse();
          }
          newList = tempList.flat();
          return newList;
        };
        addPhase("phaseUse");
        const bool = player2.countCards("hs", (card) => player2.hasValueTarget(card)) <= 1;
        addPhase("phaseDraw", bool);
        const bool2 = player2.needsToDiscard() <= 0;
        addPhase("phaseDiscard", bool2);
        addPhase("phaseJudge");
        while (moved.length) {
          addPhase(moved.randomGet()[2], Math.random() > 0.5);
        }
        if (!filterOk([newList])) {
          newList = [...newList.slice(0, -2), ...newList.slice(-2).reverse()];
        }
        return [newList];
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.moved) == null ? void 0 : _a.length)) {
        return;
      }
      result.moved[0].forEach((info, index) => {
        const name = info[2];
        const newIndex = list[index][0] - 1;
        trigger.phaseList[newIndex] = name;
      });
    }
  },
  //阎象
  dcyuzheng: {
    audio: 2,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      if (!player.getStorage("dcyuzheng_used").includes(1)) {
        return target.maxHp > 0;
      }
      return !target.isMinHandcard();
    },
    filter(event, player) {
      return player.getStorage("dcyuzheng_used").length < 2 && game.hasPlayer((current) => get.info("dcyuzheng").filterTarget(null, player, current));
    },
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      const list = [`\u5C06\u624B\u724C\u6570\u8C03\u6574\u81F3\u4E0E\u5168\u573A\u6700\u5C11\u89D2\u8272\u76F8\u540C\uFF0C\u672C\u8F6E\u4E0BX\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u724C\u540E\u6478\u4E24\u5F20\u724C\uFF08X\u4E3A\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\uFF09`, `\u6478\u7B49\u540C\u4E8E\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF08\u81F3\u591A\u4E3A5\uFF09\uFF0C\u672C\u8F6E\u589E\u52A0\u7B49\u91CF\u624B\u724C\u4E0A\u9650\uFF0C\u4E14\u672C\u8F6E\u81F3\u591A\u53EF\u4EE5\u518D\u4F7F\u7528\u7B49\u91CF\u5F20\u724C`];
      const storage = player.getStorage(`${event.name}_used`);
      let result;
      if (storage.length == 1) {
        result = { index: storage[0] == 0 ? 1 : 0 };
      } else if (target.isMinHandcard()) {
        result = { index: 1 };
      } else {
        result = await target.chooseControl({ choiceList: list, choice: 1 }).forResult();
      }
      if (typeof (result == null ? void 0 : result.index) == "number") {
        const { index } = result;
        player.addTempSkill(`${event.name}_used`, "phaseChange");
        player.markAuto(`${event.name}_used`, index);
        if (index == 0) {
          const num = (_a = game.findPlayer((i) => i.isMinHandcard())) == null ? void 0 : _a.countCards("h");
          if (num == null) {
            return;
          }
          const numx = num - target.countCards("h");
          if (numx > 0) {
            await target.draw({ num: numx });
          } else if (numx < 0) {
            const count = Math.max(1, -numx);
            if (numx < 0) {
              await target.chooseToDiscard({
                position: "h",
                selectCard: -numx,
                forced: true,
                allowChooseAll: true
              });
            }
            target.addTempSkill(`${event.name}_effect1`, "roundStart");
            target.addMark(`${event.name}_effect1`, count, false);
          }
        } else if (index == 1) {
          const num = Math.min(target.maxHp, 5);
          await target.draw({ num });
          target.addTempSkill(`${event.name}_debuff`, "roundStart");
          target.setMark(`${event.name}_debuff`, num, false);
          target.addTempSkill(`${event.name}_effect2`, "roundStart");
          target.addMark(`${event.name}_effect2`, num, false);
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          if (!player.getStorage("dcyuzheng_used").length) {
            return 114514 - target.countCards("h");
          }
          return -target.countCards("h");
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      effect1: {
        charlotte: true,
        onremove: true,
        forced: true,
        trigger: { player: ["useCardAfter", "respondAfter"] },
        filter(event, player) {
          return player.hasMark("dcyuzheng_effect1");
        },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false);
          if (!player.hasMark(event.name)) {
            player.removeSkill(event.name);
          }
          await player.draw({ num: 2 });
        },
        intro: {
          content: "\u4E0B#\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u724C\u540E\u6478\u4E24\u5F20\u724C"
        }
      },
      effect2: {
        charlotte: true,
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("dcyuzheng_effect2");
          }
        },
        markimage: "image/card/handcard.png",
        intro: {
          content: "\u672C\u8F6E\u624B\u724C\u4E0A\u9650+#"
        }
      },
      debuff: {
        charlotte: true,
        onremove: true,
        mod: {
          cardEnabled(card, player) {
            if (!player.hasMark("dcyuzheng_debuff")) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (!player.hasMark("dcyuzheng_debuff")) {
              return false;
            }
          }
        },
        trigger: { player: "useCard1" },
        firstDo: true,
        forced: true,
        popup: false,
        filter(event, player) {
          return player.hasMark("dcyuzheng_debuff");
        },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false);
        },
        intro: {
          content: "\u8FD8\u80FD\u518D\u4F7F\u7528#\u5F20\u724C"
        }
      }
    }
  },
  dcyxsuishi: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return event.player.countCards("h") >= event.player.getHp();
    },
    async cost(event, trigger, player) {
      var _a;
      const list = get.inpileVCardList((info) => {
        if (info[3] || info[0] == "delay") {
          return false;
        }
        return get.tag({ name: info[2] }, "damage");
      });
      if (list.length) {
        const result = await player.chooseButton([get.prompt2(event.skill, trigger.player), [list, "vcard"]]).set("goon", get.attitude(player, trigger.player) > 0).set("target", trigger.player).set("ai", (button) => {
          if (!get.event().goon) {
            return 0;
          }
          const { target } = get.event();
          const card = get.autoViewAs({ name: button.link[2] }, "unsure");
          return Math.max(...game.players.map((targetx) => target.canUse(card, target) ? get.effect(targetx, card, target, get.player()) : 0));
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
          event.result = {
            bool: true,
            cost_data: { name: result.links[0][2] }
          };
        }
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        cost_data: card,
        targets: [target]
      } = event;
      game.broadcastAll(function(card2) {
        lib.skill.dcyxsuishi_backup.viewAs = card2;
      }, card);
      const next = target.chooseToUse();
      next.set("openskilldialog", `###${get.translation(event.name)}###\u662F\u5426\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u3010${get.translation(card.name)}\u3011\u4F7F\u7528\uFF1F`);
      next.set("norestore", true);
      next.set("addCount", false);
      next.set("_backupevent", `${event.name}_backup`);
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup(`${event.name}_backup`);
      await next;
    },
    subSkill: {
      backup: {
        audio: "dcyxsuishi",
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        position: "hes",
        selectCard: 1,
        check: (card) => 6 - get.value(card),
        popname: true,
        async precontent(event, trigger, player) {
          event.getParent().oncard = function() {
            const { card } = get.event();
            player.when("useCardAfter").filter((evt) => evt.card == card).step(async (event2, trigger2, player2) => {
              const targets = game.filterPlayer((target) => target.hasHistory("damage", (evt) => evt.card == trigger2.card));
              player2.line(targets, "yellow");
              targets.forEach((target) => {
                target.addTempSkill("dcyxsuishi_debuff", { player: "phaseAfter" });
                target.markAuto("dcyxsuishi_debuff", get.color(trigger2.card));
              });
            });
          };
        }
      },
      debuff: {
        charlotte: true,
        onremove: true,
        mod: {
          cardEnabled(card, player) {
            if (player.getStorage("dcyxsuishi_debuff").includes(get.color(card))) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (player.getStorage("dcyxsuishi_debuff").includes(get.color(card))) {
              return false;
            }
          }
        },
        intro: {
          content: "\u4E0D\u80FD\u4F7F\u7528$\u7684\u724C\u76F4\u5230\u4F60\u56DE\u5408\u7ED3\u675F"
        }
      }
    }
  },
  //崔烈
  dczijue: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      var _a;
      const { target, name } = event;
      const result = await target.chooseControl("\u4E24\u5F20", "\u4E09\u5F20", "\u56DB\u5F20").set("prompt", "\u58F0\u660E\u4E00\u4E2A\u6570\u5B57").set("ai", () => {
        return get.event().resultx;
      }).set(
        "resultx",
        (() => {
          if (get.attitude(target, player) > 0 && player.getDamagedHp() < 2) {
            return "\u56DB\u5F20";
          }
          return "\u4E24\u5F20";
        })()
      ).forResult();
      target.popup(result.control, "wood");
      const num = result.index + 2;
      game.log(target, "\u58F0\u660E\u7684\u6570\u5B57\u4E3A", `#y${num}`);
      const result2 = await player.chooseToGive(target, "he", num, `\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(num)}\u5F20\u724C\uFF0C\u5426\u5219\u4F60\u6478${get.cnNumber(num)}\u5F20\u724C`).set("ai", (card) => {
        const { player: player2 } = get.event();
        if (player2.getDamagedHp() < 2) {
          return 0;
        }
        return 7 - get.value(card);
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length)) {
        await player.recover();
        player.addTempSkill(`${name}_effect`, { player: "phaseBegin" });
        player.addMark(`${name}_effect`, num, false);
      } else {
        await player.draw(num);
      }
    },
    subSkill: {
      effect: {
        audio: "dczijue",
        charlotte: true,
        onremove: true,
        forced: true,
        locked: false,
        intro: { content: "\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB\u548C\u4F60\u7684\u62FC\u70B9\u70B9\u6570+#\u4E14\u4F60\u62FC\u70B9\u65F6\u6478\u4E00\u5F20\u724C" },
        trigger: {
          player: "compare",
          target: "compare"
        },
        filter(event, player, name) {
          if (player != event.target && event.iwhile) {
            return false;
          }
          return player.countMark("dczijue_effect");
        },
        async content(event, trigger, player) {
          const key = player == trigger.player ? "num1" : "num2";
          trigger[key] = Math.min(13, trigger[key] + player.countMark(event.name));
          game.log(player, "\u7684\u62FC\u70B9\u724C\u70B9\u6570+", player.countMark(event.name));
          await player.draw();
        },
        mod: {
          globalTo(from, to, num) {
            return num + to.countMark("dczijue_effect");
          }
        }
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          if (game.hasPlayer((current) => get.attitude(player, current) > 0)) {
            return 1;
          }
          return get.sgnAttitude(player, target);
        },
        player: 1
      }
    }
  },
  dcchibi: {
    audio: 2,
    trigger: { global: "useCardToPlayer" },
    filter(event, player) {
      if (event.player == player || event.player == event.target) {
        return false;
      }
      return get.distance(event.player, event.target) > 1 && player.canCompare(event.player);
    },
    logTarget: "player",
    check(event, player) {
      if (event.target != player && get.tag(event.card, "damage") && player.hp < 2) {
        return false;
      }
      return get.effect(event.target, event.card, event.player, player) < -2;
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      const result = await player.chooseToCompare(target).forResult();
      const evt = trigger.getParent();
      if (result.bool) {
        evt.targets.length = 0;
        evt.all_excluded = true;
        if ((_a = evt.cards) == null ? void 0 : _a.someInD()) {
          await player.gain(evt.cards.filterInD(), "gain2");
        }
      } else {
        player.tempBanSkill(event.name);
        if (!["basic", "trick"].includes(get.type(evt.card))) {
          return;
        }
        if (evt.targets.includes(player)) {
          return;
        }
        if (!lib.filter.targetEnabled2(evt.card, evt.player, player)) {
          return;
        }
        evt.targets.add(player);
      }
    }
  },
  //星蒋琬
  starzhenting: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return game.countPlayer2((current) => {
        return current.hasHistory("damage");
      }, true) > 1;
    },
    async cost(event, trigger, player) {
      var _a;
      const damage = game.filterPlayer((current) => current.hasHistory("damage"));
      const sourceDamage = game.filterPlayer((current) => current.hasHistory("sourceDamage"));
      const target = game.players.maxBy((current) => {
        let eff = get.effect(current, { name: "draw" }, player, player), eff1 = 0, eff2 = 0;
        if (damage.includes(current)) {
          eff1 = eff + get.recoverEffect(current, player, player);
        }
        if (sourceDamage.includes(current)) {
          eff2 = 3 * eff;
        }
        return Math.max(eff1, eff2);
      });
      const result = await player.chooseButtonTarget({
        createDialog: [
          get.prompt(event.skill),
          [
            [
              ["damage", "\u4EE4\u4E00\u540D\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C"],
              ["sourceDamage", "\u4EE4\u4E00\u540D\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u83B7\u5F97\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u4E24\u5F20\u724C"]
            ],
            "textbutton"
          ]
        ],
        filterButton(button) {
          var _a2;
          return (_a2 = get.event()[button.link]) == null ? void 0 : _a2.length;
        },
        filterTarget(card, player2, target2) {
          var _a2, _b, _c;
          const type = (_b = (_a2 = ui.selected.buttons) == null ? void 0 : _a2[0]) == null ? void 0 : _b.link;
          if (!type) {
            return false;
          }
          return (_c = get.event()[type]) == null ? void 0 : _c.includes(target2);
        },
        ai1(button) {
          var _a2;
          const { targetx } = get.event();
          if (!targetx) {
            return 0;
          }
          if ((_a2 = get.event()[button.link]) == null ? void 0 : _a2.includes(targetx)) {
            return 1;
          }
          return 0;
        },
        ai2(target2) {
          const { targetx } = get.event();
          if (target2 == targetx) {
            return 1;
          }
          return 0;
        }
      }).set("complexTarget", true).set("damage", damage).set("sourceDamage", sourceDamage).set("targetx", target).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        targets: result == null ? void 0 : result.targets,
        cost_data: (_a = result == null ? void 0 : result.links) == null ? void 0 : _a[0]
      };
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target],
        cost_data: type
      } = event;
      if (type == "damage") {
        await target.recover();
        await target.draw();
      } else {
        const cards = get.discarded().filterInD("d");
        if (!cards.length) {
          return;
        }
        const result = await player.chooseButton([`\u9547\u5EAD\uFF1A\u9009\u62E9\u4EE4${get.translation(target)}\u83B7\u5F97\u7684\u724C`, cards], true, Math.min(cards.length, 2)).set("ai", (button) => {
          const { player: player2, target: target2 } = get.event();
          return get.sgnAttitude(player2, target2) * get.value(button.link, target2);
        }).set("target", target).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
          await target.gain(result.links, "gain2");
        }
      }
    }
  },
  starchiguo: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    async content(event, trigger, player) {
      const cards = get.bottomCards(3, true);
      await player.chooseControl("ok").set("dialog", ["\u6301\u56FD\uFF1A\u724C\u5806\u5E95\u4E09\u5F20\u724C", cards]);
      player.addTempSkill("starchiguo_effect", "phaseChange");
    },
    subSkill: {
      effect: {
        audio: "starchiguo",
        trigger: {
          player: "useCard1"
        },
        charlotte: true,
        async cost(event) {
          event.result = {
            bool: true
          };
        },
        async content(event, trigger, player) {
          var _a, _b;
          const card = get.bottomCards()[0];
          await game.cardsGotoOrdering([card]);
          await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u6301\u56FD\u3011`, true);
          if (get.suit(card) == get.suit(trigger.card)) {
            const info = get.info(trigger.card);
            if (!["trick", "basic"].includes(info.type) || info.multitarget) {
              return;
            }
            if ((_a = trigger.targets) == null ? void 0 : _a.length) {
              const targets = game.filterPlayer((current) => {
                var _a2;
                if ((_a2 = trigger.targets) == null ? void 0 : _a2.includes(current)) {
                  return trigger.targets.length > 1;
                }
                return lib.filter.targetEnabled2(trigger.card, player, current);
              });
              if (targets.length) {
                const result = targets.length > 1 ? await player.chooseTarget(
                  `\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807`,
                  (card2, player2, target) => {
                    return get.event().targetx.includes(target);
                  },
                  true
                ).set("ai", (target) => {
                  var _a2;
                  const player2 = get.player(), trigger2 = get.event().getTrigger(), eff = get.effect(target, trigger2.card, trigger2.player, player2);
                  if ((_a2 = trigger2.targets) == null ? void 0 : _a2.includes(target)) {
                    return -eff;
                  }
                  return eff;
                }).set("targetx", targets).forResult() : {
                  bool: true,
                  targets
                };
                if (result.bool) {
                  player.line(result.targets);
                  if (trigger.targets.containsSome(...result.targets)) {
                    trigger.targets.removeArray(result.targets);
                  } else {
                    trigger.targets.addArray(result.targets);
                  }
                }
              }
            }
            await game.cardsDiscard(card);
          } else {
            if ((_b = trigger.targets) == null ? void 0 : _b.length) {
              const result = trigger.targets.length > 1 ? await player.chooseTarget(
                `\u6301\u56FD\uFF1A\u5C06${get.translation(card)}\u4EA4\u7ED9\u4E00\u540D\u76EE\u6807\u89D2\u8272`,
                (card2, player2, target) => {
                  var _a2;
                  const trigger2 = get.event().getTrigger();
                  return (_a2 = trigger2.targets) == null ? void 0 : _a2.includes(target);
                },
                true
              ).set("ai", (target) => {
                const { player: player2, cardx } = get.event();
                return target.getUseValue(cardx) * get.attitude(player2, target);
              }).set("cardx", card).forResult() : {
                bool: true,
                targets: trigger.targets
              };
              if (result.bool) {
                const target = result.targets[0];
                player.line(target);
                await target.gain(card, "gain2");
              }
            }
          }
        }
      }
    }
  },
  //星太史慈
  starchongwei: {
    audio: 2,
    trigger: {
      source: "damageSource"
    },
    mark: true,
    marktext: "\u56F4",
    intro: {
      markcount(storage) {
        let num = 3;
        if (typeof storage == "number") {
          num -= storage;
        }
        return Math.max(0, num);
      },
      content(storage, player) {
        let num = 3;
        if (typeof storage == "number") {
          num -= storage;
        }
        num = Math.max(0, num);
        return `\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB+${num}`;
      }
    },
    async content(event, trigger, player) {
      player.addMark(event.name, 1, false);
      if (player.countMark(event.name) >= 3) {
        await player.recover();
        if (player.getHp() > 0) {
          await player.draw(player.getHp());
        }
        player.setStorage("starchongzu", true);
        await player.removeSkills(event.name);
      }
    },
    onremove: true,
    forced: true,
    mod: {
      globalFrom(from, to, current) {
        const num = Math.max(0, 3 - from.countMark("starchongwei"));
        return current + num;
      }
    }
  },
  starchongzu: {
    audio: 2,
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      var _a;
      return (_a = event.targets) == null ? void 0 : _a.some((target) => target == player);
    },
    async cost(event, trigger, player) {
      let list = [
        ["limit", "\u4F60\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236"],
        ["draw", "\u6478\u4E24\u5F20\u724C\u4E14\u6B64\u9879\u672C\u56DE\u5408\u5931\u6548"],
        ["damage", "\u4F60\u4E0B\u6B21\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u53EF\u5BF9\u5176\u4E2D\u4E00\u4E2A\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3"]
      ];
      if (!player.getStorage(event.skill, false)) {
        list.splice(2);
      }
      const result = await player.chooseButton([get.prompt(event.skill), [list, "textbutton"]]).set("filterButton", (button) => {
        const { link } = button, player2 = get.player();
        return link != "draw" || !player2.hasSkill("starchongzu_used");
      }).set("ai", (button) => {
        const { link } = button;
        return [null, "limit", "damage", "draw"].indexOf(link);
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          cost_data: result.links
        };
      }
    },
    async content(event, trigger, player) {
      const link = event.cost_data[0];
      switch (link) {
        case "draw": {
          player.addTempSkill(`${event.name}_used`);
          await player.draw(2);
          break;
        }
        case "limit": {
          player.when({
            player: "useCard1"
          }).step(async (event2, trigger2, player2) => {
            if (trigger2.addCount !== false) {
              trigger2.addCount = false;
              const stat = player2.getStat().card, name = trigger2.card.name;
              if (typeof stat[name] === "number") {
                stat[name]--;
              }
            }
          }).assign({
            mod: {
              cardUsable: () => Infinity,
              targetInRange: () => true
            },
            ai: {
              presha: true
            }
          });
          break;
        }
        default: {
          player.when({
            player: "useCardToPlayered"
          }).filter((evt, player2) => {
            var _a;
            return (_a = evt.targets) == null ? void 0 : _a.some((target) => target != player2);
          }).step(async (event2, trigger2, player2) => {
            const targets = trigger2.targets.filter((target) => target != player2);
            const result = await player2.chooseTarget("\u51B2\u963B\uFF1A\u662F\u5426\u5BF9\u76EE\u6807\u89D2\u8272\u4E2D\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F", (card, player3, target) => {
              return get.event().targetsx.includes(target);
            }).set("targetsx", targets).set("ai", (target) => {
              const player3 = get.player();
              return get.damageEffect(target, player3, player3);
            }).forResult();
            if (result.bool) {
              const target = result.targets[0];
              player2.line(target);
              await target.damage(player2);
            }
          });
          break;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true
      }
    },
    derivation: "starchongzu_rewrite"
  },
  //星张让
  starduhai: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.player != player && event.player.isIn() && event.player.getStorage("starduhai_debuff").length < 4;
    },
    logTarget: "player",
    async cost(event, trigger, player) {
      const suits = lib.suit.slice().filter((suit) => !trigger.player.getStorage("starduhai_debuff").includes(suit));
      if (!suits.length) {
        return;
      }
      const result = await player.chooseControl(suits, "cancel2").set("prompt", get.prompt2(event.skill, trigger.player)).set("ai", () => {
        const player2 = get.player(), target = get.event().targetx;
        if (get.attitude(player2, target) > 0) {
          return "cancel2";
        }
        return get.event().choices.randomGet();
      }).set("targetx", trigger.player).set("choices", suits).forResult();
      if ((result == null ? void 0 : result.control) != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    async content(event, trigger, player) {
      const suit = event.cost_data, skill = event.name + "_debuff", target = trigger.player;
      player.addTempSkill(skill, { player: "dieAfter" });
      target.markAuto(skill, [suit]);
      game.log(target, "\u83B7\u5F97\u4E86\u4E00\u4E2A", `#g\u3010\u8839\u3011(${get.translation(suit)})`);
    },
    subSkill: {
      debuff: {
        onremove(player, skill) {
          if (!game.hasPlayer((target) => target != player && target.hasSkill("starduhai"))) {
            game.players.forEach((target) => {
              target.unmarkAuto(skill, target.getStorage(skill));
              delete target.storage[skill];
            });
          }
        },
        charlotte: true,
        forced: true,
        intro: {
          content: (storage) => `\u5DF2\u83B7\u5F97\u6807\u8BB0\uFF1A<span class=thundertext>${storage.reduce((str, suit) => str + get.translation(suit), "")}</span>`
        },
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return event.player.hasCard((card) => event.player.getStorage("starduhai_debuff").includes(get.suit(card, event.player)), "h");
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const skill = event.name, target = trigger.player, suits = target.getStorage(skill).filter((suit) => target.hasCard((card) => get.suit(card, target) == suit, "h"));
          await target.loseHp(suits.length);
          if (!(target == null ? void 0 : target.isIn())) {
            return;
          }
          target.unmarkAuto(skill, suits);
          game.log(target, "\u79FB\u53BB\u4E86", get.cnNumber(suits.length), "\u4E2A", `#g\u3010\u8839\u3011(${suits.reduce((str, suit) => str + get.translation(suit), "")})`);
        }
      }
    }
  },
  starlingse: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he") && game.hasPlayer((target) => target != player);
    },
    filterCard: true,
    filterTarget: lib.filter.notMe,
    lose: false,
    discard: false,
    delay: false,
    check(card) {
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const card = event.cards[0], type = get.type2(card, false), target = event.targets[0];
      await player.give(card, target);
      const cards = target.getCards("he", (cardx) => get.type2(cardx) == type), sha = get.autoViewAs({ name: "sha", isCard: true });
      let gain = [];
      if (cards.length > 0 && cards.length <= 2) {
        gain = cards.slice();
      } else if (cards.length > 2) {
        gain = cards.randomGets(2);
      }
      await player.gain(gain, target, "giveAuto", "bySelf");
      if (cards.length < 2 && target.canUse(sha, player, false, false)) {
        await target.useCard(sha, player, false);
        if (player.hasHistory("damage", (evt) => evt.getParent(3) == event)) {
          delete player.getStat("skill")[event.name];
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u4EE4\u8272\u3011");
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target: -1
      }
    }
  },
  //颜良
  starjizhan: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      var _a, _b;
      if (!((_b = (_a = event.getParent()) == null ? void 0 : _a.targets) == null ? void 0 : _b.length) || !event.isFirstTarget) {
        return false;
      }
      return player.getHistory("useCard", (evt) => get.is.damageCard(evt.card)).indexOf(event.getParent()) == 0;
    },
    async cost(event, trigger, player) {
      const num = 2 - player.getHistory("useCard", (evt) => !get.is.damageCard(evt.card), trigger.getParent()).length;
      let str = num > 0 ? `\u4EE4\u6B64\u724C\u5BF9\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u9020\u6210\u7684\u4F24\u5BB3+${num}` : "\u9009\u62E9\u4E00\u4E2A\u76EE\u6807";
      event.result = await player.chooseTarget(get.prompt(event.skill), `${str}\uFF0C\u82E5\u6B64\u724C\u7ED3\u7B97\u540E\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5176\u5BF9\u4F60\u9020\u62101\u70B9\u4F24\u5BB3`).set("filterTarget", (card, player2, target) => {
        var _a;
        const trigger2 = get.event().getTrigger();
        return (_a = trigger2.targets) == null ? void 0 : _a.includes(target);
      }).set("ai", (target) => {
        const { player: player2, num: num2 } = get.event();
        let eff = 0;
        if (num2 <= 0 || player2.hp <= 1) {
          eff += get.damageEffect(player2, target, player2);
        }
        if (num2 > 0) {
          eff += get.damageEffect(target, player2, player2);
        }
        return eff;
      }).set("numx", num).forResult();
      event.result.cost_data = Math.max(0, num);
    },
    async content(event, trigger, player) {
      var _a;
      const map = trigger.getParent().customArgs, {
        targets: [target],
        cost_data: num
      } = event, id = target.playerid;
      (_a = map[id]) != null ? _a : map[id] = {};
      if (typeof map[id].extraDamage !== "number") {
        map[id].extraDamage = 0;
      }
      map[id].extraDamage += num;
      player.when("useCardAfter").filter((evt) => evt == trigger.getParent()).step(async (event2, trigger2, player2) => {
        if (game.hasPlayer((current) => {
          return current.hasHistory("damage", (evt) => evt.card == trigger2.card);
        })) {
          return;
        }
        if (target.isIn() && (player2 == null ? void 0 : player2.isIn())) {
          target.line(player2);
          await player2.damage(target);
        }
      });
    },
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        if (get.is.damageCard(card) && !player.hasHistory("useCard", (evt) => get.is.damageCard(evt.card))) {
          return num + 15;
        }
      }
    }
  },
  starcuxia: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      var _a;
      if (event.player === player || !((_a = event.targets) == null ? void 0 : _a.includes(player))) {
        return false;
      }
      return event.player.getHp() > player.getHp() || event.player.getRoundHistory("sourceDamage", (evt) => {
        return player == evt.player;
      }).length > 0;
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.randomDiscard("h");
      if (trigger.player.getHp() > player.getHp() && trigger.player.getRoundHistory("sourceDamage", (evt) => {
        return player == evt.player;
      }).length > 0) {
        await player.draw();
      }
    }
  },
  //文丑
  starlianzhan: {
    audio: 2,
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      if (event.targets.length !== 1) {
        return false;
      }
      return get.is.damageCard(event.card);
    },
    filterx(event, player) {
      const info = get.info(event.card);
      if (info.allowMultiple == false) {
        return false;
      }
      if (event.targets && !info.multitarget) {
        return game.hasPlayer((current) => {
          return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current);
        });
      }
      return false;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseButton([
        get.prompt2(event.skill),
        [
          [
            ["extraTarget", `\u4F7F${get.translation(trigger.card)}\u589E\u52A0\u4E00\u4E2A\u76EE\u6807`],
            ["extraEffect", `\u4EE4${get.translation(trigger.card)}\u989D\u5916\u7ED3\u7B97\u4E00\u6B21`]
          ],
          "textbutton"
        ]
      ]).set("filterButton", (button) => {
        const { player: player2, evt: event2 } = get.event();
        if (button.link == "extraTarget") {
          return lib.skill.starlianzhan.filterx(event2, player2);
        }
        return true;
      }).set("ai", (button) => {
        const { player: player2, evt: event2 } = get.event();
        if (button.link == "extraTarget") {
          const targets = game.filterPlayer((current) => {
            return !event2.targets.includes(current) && lib.filter.targetEnabled2(event2.card, player2, current) && lib.filter.targetInRange(event2.card, player2, current);
          });
          return Math.max(...targets.map((target) => get.effect(target, event2.card, player2, player2)));
        }
        return event2.targets.reduce((sum, target) => sum + get.effect(target, event2.card, player2, player2), 0);
      }).set("evt", trigger.getParent()).forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.links
      };
    },
    async content(event, trigger, player) {
      var _a;
      const { cost_data } = event;
      player.addTempSkill("starlianzhan_check");
      trigger.getParent().set("starlianzhan_check", true);
      if (cost_data[0] == "extraTarget") {
        const result = await player.chooseTarget(
          "\u8BF7\u9009\u62E9" + get.translation(trigger.card) + "\u7684\u989D\u5916\u76EE\u6807",
          (card, player2, target) => {
            const event2 = get.event().getTrigger();
            if (event2.targets.includes(target)) {
              return false;
            }
            return lib.filter.targetEnabled2(event2.card, player2, target) && lib.filter.targetInRange(event2.card, player2, target);
          },
          true
        ).set("ai", (target) => {
          const player2 = get.player(), event2 = get.event().getTrigger();
          return get.effect(target, event2.card, player2, player2);
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          player.line(result.targets);
          trigger.targets.addArray(result.targets);
          game.log(result.targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
        }
      } else {
        trigger.getParent().effectCount++;
        game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
      }
    },
    subSkill: {
      check: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          var _a;
          if (!event.starlianzhan_check) {
            return false;
          }
          const history = player.getHistory("sourceDamage", (evt) => {
            return event.targets.includes(evt.player) && evt.card == event.card;
          });
          if (history.length == 2) {
            return true;
          }
          if (history.length !== 0) {
            return false;
          }
          const card = new lib.element.VCard({ name: event.card.name, isCard: true });
          return (_a = event.targets) == null ? void 0 : _a.some((target) => {
            if (!(target == null ? void 0 : target.isIn())) {
              return false;
            }
            return target.canUse(card, player, false);
          });
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const history = player.getHistory("sourceDamage", (evt) => {
            return trigger.targets.includes(evt.player) && evt.card == trigger.card;
          });
          if (history.length == 0) {
            const card = new lib.element.VCard({ name: trigger.card.name, isCard: true });
            for (const target of trigger.targets || []) {
              if (!(target == null ? void 0 : target.isIn())) {
                continue;
              }
              if (target.canUse(card, player, false)) {
                await target.useCard(card, player, false);
              }
            }
          } else if (history.length == 2) {
            const prompt = player.isDamaged() ? "\u56DE\u590D1\u70B9\u4F53\u529B" : "\u6478\u4E24\u5F20\u724C";
            const result = await player.chooseBool(`\u8FDE\u6218\uFF1A\u662F\u5426${prompt}\uFF1F`).forResult();
            const next = player.isDamaged() ? player.recover() : player.draw(2);
            await next;
          }
        }
      }
    }
  },
  starweiming: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      var _a;
      if (event.player === player || !((_a = event.targets) == null ? void 0 : _a.includes(player))) {
        return false;
      }
      return event.player.getHp() < player.getHp() || player.getRoundHistory("sourceDamage", (evt) => {
        return event.player == evt.player;
      }).length > 0;
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.randomDiscard("h");
      if (trigger.player.getHp() < player.getHp() && player.getRoundHistory("sourceDamage", (evt) => {
        return trigger.player == evt.player;
      }).length > 0) {
        await player.draw();
      }
    }
  },
  //丁奉
  stardangchen: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return player2 != target && target.countCards("he");
      }).set("ai", (target) => {
        const player2 = get.player();
        return -get.attitude(player2, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      let result = await target.chooseToGive(player, "he", true, [1, Infinity], "allowChooseAll").set("ai", (card) => {
        const { player: player2, target: target2 } = get.event();
        const att = get.attitude(player2, target2);
        if (att <= 0) {
          if (ui.selected.cards.length > 1) {
            return 0;
          }
          return 6 - get.value(card);
        }
        if (ui.selected.cards.length) {
          return 0;
        }
        return 7 - get.value(card);
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const num = result.cards.length;
        const next = player.chooseToDiscard("he", num);
        next.set("prompt", "\u8361\u5C18\uFF1A\u662F\u5426\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C\u5E76\u83B7\u5F97\u540E\u7EED\u6548\u679C\uFF1F");
        next.set("prompt2", `\u5F53\u4F60\u4E8E\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A${get.translation(target)}\u4E3A\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7684\u70B9\u6570\u4E3A` + num + "\u7684\u500D\u6570\uFF0C\u5219\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
        next.set("ai", (card) => {
          const { isDiscard } = get.event();
          if (isDiscard) {
            if (get.tag("draw", card)) {
              return -5;
            } else if (player.getUseValue(card, true, true) > 0) {
              return get.type(card) == "basic" ? 1 : 0.5;
            }
            return 8 - get.value(card);
          }
          return 0;
        });
        next.set(
          "isDiscard",
          (function() {
            const hs = player.getDiscardableCards(player, "h");
            const basic = hs.filter((card) => get.type(card) == "basic" && player.getUseValue(card, true, true) > 0);
            if (!basic.length) {
              return false;
            }
            return hs.length - basic.length >= num - 1;
          })()
        );
        result = await next.forResult();
        if (!(result == null ? void 0 : result.bool) || !((_b = result.cards) == null ? void 0 : _b.length)) {
          return;
        }
        player.addTempSkill("stardangchen_buff", { player: "phaseUseEnd" });
        player.setStorage("stardangchen_buff", [num, target], true);
      }
    },
    subSkill: {
      buff: {
        charlotte: true,
        onremove: true,
        audio: "stardangchen",
        trigger: { player: "useCardToPlayered" },
        filter(event, player) {
          const [num, target] = player.getStorage("stardangchen_buff");
          if (event.card.name != "sha" && get.type(event.card) != "trick") {
            return false;
          }
          if (typeof num != "number" || !(target == null ? void 0 : target.isIn()) || event.target != target) {
            return false;
          }
          return true;
        },
        check(event, player) {
          return get.effect(event.target, event.card, player, player) > 0;
        },
        prompt2(event, player) {
          const [num, target] = player.getStorage("stardangchen_buff");
          return "\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A" + num + "\u7684\u500D\u6570\uFF0C\u5219" + get.translation(event.card) + "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21";
        },
        async content(event, trigger, player) {
          const [num, target] = player.getStorage("stardangchen_buff");
          const result = await player.judge((card) => {
            const number2 = get.number(card);
            return 10 * (0.5 - (number2 % get.event().num !== 0));
          }).set("judge2", (result2) => Boolean(result2.bool)).set("num", num).forResult();
          const { number } = result;
          if (number % num === 0) {
            trigger.getParent().effectCount++;
            game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
          }
        },
        intro: {
          content([num, target], player) {
            return `\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A${get.translation(target)}\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7684\u70B9\u6570\u4E3A${num}\u7684\u500D\u6570\uFF0C\u5219\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21`;
          }
        }
      }
    }
  },
  starjianyu: {
    audio: 2,
    trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
    getIndex(event, player) {
      if (_status.currentPhase !== player) {
        return false;
      }
      return game.filterPlayer2((target) => {
        var _a, _b, _c;
        return target !== player && ((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, target)) == null ? void 0 : _b.es) == null ? void 0 : _c.length);
      });
    },
    filterTarget: (event, player, name, target) => target,
    logTarget: (event, player, name, target) => target,
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //法正
  starzhiji: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      const next = player.chooseToDiscard(get.prompt2(event.skill), [0, Infinity], "allowChooseAll").set("logSkill", "starzhiji");
      if (_status.auto || !(player === game.me || player.isOnline())) {
        next.complexCard = true;
        next.ai = function(card) {
          const player2 = get.player();
          switch (get.sgn(player2.countCards("h") - 5)) {
            case 1: {
              const num = game.countPlayer((target) => target !== player2 && get.damageEffect(target, player2, player2) > 0);
              if (ui.selected.cards.length < num) {
                return 8 - get.value(card);
              }
              return 0;
            }
            default:
              return lib.skill.zhiheng.check(card) + (5 - player2.countCards("h")) * get.effect(player2, { name: "draw" }, player2, player2);
          }
        };
      }
      event.result = await next.forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const discardedCards = event.cards || [];
      const num = discardedCards.length - ((await player.drawTo(5).forResult()).cards || []).length;
      switch (get.sgn(num)) {
        case 1: {
          const result = await player.chooseTarget("\u662F\u5426\u5BF9\u81F3\u591A" + num + "\u540D\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F", lib.filter.notMe, [1, num]).set("ai", (target) => {
            const player2 = get.player();
            return get.damageEffect(target, player2, player2);
          }).forResult();
          if (result.bool) {
            const targets = result.targets.sortBySeat();
            player.line(targets);
            for (const i of targets) {
              await i.damage();
            }
          }
          break;
        }
        case 0:
          player.addTempSkill("starzhiji_fuqi");
          break;
        case -1:
          player.addTempSkill("starzhiji_hand");
          player.addMark("starzhiji_hand", 2, false);
          break;
      }
    },
    subSkill: {
      fuqi: {
        charlotte: true,
        audio: "starzhiji",
        trigger: { player: "useCard" },
        forced: true,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
          game.log(trigger.cards, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        },
        ai: { directHit_ai: true },
        mark: true,
        intro: { content: "\u4F7F\u7528\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94" }
      },
      hand: {
        charlotte: true,
        onremove: true,
        mod: { maxHandcard: (player, num) => num + player.countMark("starzhiji_hand") },
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      }
    }
  },
  staranji: {
    getUsed(player) {
      let history = game.getRoundHistory("useCard"), suits = lib.suit.slice();
      const map = history.reduce((map2, evt) => {
        const suit = get.suit(evt.card);
        if (!map2[suit]) {
          map2[suit] = 1;
          suits.add(suit);
        } else {
          map2[suit]++;
        }
        return map2;
      }, {});
      return [map, suits];
    },
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      const [map, suits] = get.info("staranji").getUsed(player), min = Math.min(...suits.slice().map((suit) => map[suit] || 0));
      return map[get.suit(event.card)] === min;
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw();
    },
    init(player, skill) {
      const [map] = get.info(skill).getUsed(player);
      if (Object.keys(map).length) {
        player.storage[skill] = map;
        player.markSkill(skill);
      }
    },
    onremove: true,
    intro: {
      content(storage = {}, player) {
        if (!storage) {
          return "\u5F53\u524D\u6682\u65E0\u8BB0\u5F55";
        }
        let str = "\u672C\u8F6E\u6E38\u620F\u6240\u6709\u89D2\u8272\u4F7F\u7528\u724C\u7684\u82B1\u8272\u60C5\u51B5\uFF1A<br>";
        const list = lib.suit.slice();
        const entries = Object.entries(storage).sort((a, b) => list.indexOf(a[0]) - list.indexOf(b[0]));
        for (const entry of entries) {
          str += "<li>" + get.translation(entry[0]) + "\uFF1A" + entry[1];
        }
        return str;
      }
    },
    ai: { threaten: 2 },
    group: "staranji_count",
    subSkill: {
      count: {
        charlotte: true,
        trigger: { global: ["useCard1", "roundStart"] },
        filter(event, player, name) {
          return name == "useCard1" || Object.keys(player.storage.staranji || {}).length;
        },
        firstDo: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a, _b, _c, _d;
          if (event.triggername == "roundStart") {
            delete player.storage.staranji;
            player.unmarkSkill("staranji");
          } else {
            const key = get.suit(trigger.card);
            (_b = (_a = player.storage).staranji) != null ? _b : _a.staranji = {};
            (_d = (_c = player.storage.staranji)[key]) != null ? _d : _c[key] = 0;
            player.storage.staranji[key]++;
            player.markSkill("staranji");
          }
        }
      }
    }
  },
  //荀彧
  staranshu: {
    audio: 2,
    trigger: { global: "roundEnd" },
    filter(event, player) {
      return get.discardPile((card) => get.type(card) == "basic");
    },
    prompt2: "\u5C06\u5F03\u724C\u5806\u4E2D\u4E0D\u540C\u724C\u540D\u7684\u57FA\u672C\u724C\u5404\u4E00\u5F20\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u4E94\u8C37\u4E30\u767B\u3011\uFF08\u4ECE\u4F60\u6216\u4E00\u540D\u5DF2\u53D7\u4F24\u89D2\u8272\u5F00\u59CB\u7ED3\u7B97\uFF09",
    async content(event, trigger, player) {
      var _a;
      game.players.forEach((current) => current.addTempSkill("staranshu_remove", "roundEnd"));
      const cardx = Array.from(ui.discardPile.childNodes).filter((card) => get.type(card) == "basic").randomSort();
      const cards = [];
      for (const card of cardx) {
        if (!cards.some((c) => c.name == card.name)) {
          cards.push(card);
        }
      }
      if (!cards.length) return;
      await game.cardsGotoPile(cards, "insert");
      const targets = game.filterPlayer((current) => current == player || current.isDamaged());
      let target = player;
      if (targets.length > 1) {
        const result = await player.chooseTarget("\u8BF7\u9009\u62E9\u3010\u4E94\u8C37\u4E30\u767B\u3011\u7684\u8D77\u70B9", true, function(card, player2, target2) {
          return get.event().targets.includes(target2);
        }).set("targets", targets).set("ai", (target2) => {
          return get.attitude(get.player(), target2);
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          target = result.targets[0];
        }
      }
      player.when({ global: "useCardToTargeted" }).filter((evt) => {
        var _a2, _b, _c, _d;
        return ((_a2 = evt.card) == null ? void 0 : _a2.anshu) && ((_b = evt == null ? void 0 : evt.targets) == null ? void 0 : _b.length) == ((_d = (_c = evt.getParent()) == null ? void 0 : _c.triggeredTargets4) == null ? void 0 : _d.length);
      }).step(async (event2, trigger2, player2) => {
        delete trigger2.card.anshu;
        trigger2.getParent().targets = trigger2.getParent().targets.sortBySeat(target);
        trigger2.getParent().triggeredTargets4 = trigger2.getParent().triggeredTargets4.sortBySeat(target);
      });
      await player.chooseUseTarget({ name: "wugu", isCard: true, anshu: true }, true);
    },
    group: "staranshu_draw",
    subSkill: {
      draw: {
        audio: "staranshu",
        trigger: { global: "phaseEnd" },
        getIndex(event, player) {
          return game.filterPlayer((current) => {
            return current.hasHistory("lose", (evt) => {
              for (var i in evt.gaintag_map) {
                if (evt.gaintag_map[i].includes("staranshu")) {
                  return true;
                }
              }
              return false;
            });
          }).sortBySeat();
        },
        filter(event, player, name, target) {
          return target.countCards("h") < target.maxHp;
        },
        logTarget(event, player, name, target) {
          return target;
        },
        check(event, player, name, target) {
          return get.attitude(player, target) > 0;
        },
        prompt2: "\u4EE4\u5176\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09",
        async content(event, trigger, player) {
          const target = event.targets[0];
          const num = Math.min(5, target.maxHp - target.countCards("h"));
          if (num > 0) {
            await target.draw(num);
          }
        }
      },
      remove: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("staranshu");
        },
        trigger: { player: "gainAfter" },
        filter(event, player) {
          return event.getParent("staranshu", true) && event.getParent("wugu", true);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.addGaintag(trigger.cards, "staranshu");
        }
      }
    }
  },
  starkuangzuo: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "water",
    filterTarget: true,
    async content(event, trigger, player) {
      var _a, _b;
      player.awakenSkill(event.name);
      const target = event.target;
      const list = ["starchengfeng"];
      if (target.isZhu2() && !target.getSkills(null, false, false).filter((skill) => {
        var info = get.info(skill);
        if (!info || info.charlotte || !info.zhuSkill || get.skillInfoTranslation(skill, player).length == 0) {
          return false;
        }
        return true;
      }).length) {
        list.push("startongyin");
      }
      await target.addSkills(list);
      const targets = game.filterPlayer((current) => current != target && current.countCards("he"));
      let targetx;
      if (!targets.length) {
        return;
      } else if (targets.length == 1) {
        targetx = targets[0];
      } else {
        const result2 = await player.chooseTarget(`\u4EE4\u53E6\u4E00\u540D\u89D2\u8272\u5C06\u724C\u7F6E\u4E8E${get.translation(target)}\u6B66\u5C06\u724C\u4E0A`, true, function(card, player2, target2) {
          return target2 != get.event().gainer && target2.countCards("he");
        }).set("gainer", target).set("ai", (target2) => {
          return -get.attitude(get.player(), target2) * target2.countCards("he");
        }).forResult();
        if ((_a = result2 == null ? void 0 : result2.targets) == null ? void 0 : _a.length) {
          targetx = result2.targets[0];
        } else {
          return;
        }
      }
      let suits = [];
      for (let card of targetx.getCards("he")) {
        suits.add(get.suit(card));
      }
      const result = await targetx.chooseCard("he", true, suits.length).set("complexCard", true).set("filterCard", (card) => {
        return ui.selected.cards.every((cardx) => get.suit(cardx) != get.suit(card));
      }).forResult();
      if ((_b = result == null ? void 0 : result.cards) == null ? void 0 : _b.length) {
        const next = target.addToExpansion(result.cards, targetx, "give");
        next.gaintag.add("starchengfeng");
        await next;
      }
    },
    ai: {
      order: 10,
      result: {
        target: 1
      }
    },
    derivation: ["starchengfeng", "startongyin"]
  },
  starchengfeng: {
    marktext: "\u5321",
    intro: {
      name: "\u5321\u795A",
      markcount: "expansion",
      content: "expansion"
    },
    audio: 2,
    usable: 1,
    enable: "chooseToUse",
    filter(event, player) {
      for (const name of ["shan", "wuxie"]) {
        if (name == "wuxie") {
          let info = event.info_map;
          if (info && player != info.target) {
            continue;
          }
        } else if (!event.respondTo) {
          continue;
        }
        const color = name == "shan" ? "red" : "black";
        if (!event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
          continue;
        }
        if (player.getExpansions("starchengfeng").some((card) => get.color(card) == color)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u627F\u5949", player.getExpansions("starchengfeng"), "hidden");
      },
      filter(button, player) {
        const card = button.link;
        if (!game.checkMod(card, player, "unchanged", "cardEnabled2", player)) {
          return false;
        }
        const evt = _status.event.getParent();
        const name = get.color(card) == "red" ? "shan" : "wuxie";
        return evt.filterCard(get.autoViewAs({ name }, [card]), player, evt);
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        var player = _status.event.player;
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          audio: "starchengfeng",
          selectCard: -1,
          position: "x",
          filterCard: (card) => card == lib.skill.starchengfeng_backup.card,
          viewAs(cards, player2) {
            const name = get.color(cards[0]) == "red" ? "shan" : "wuxie";
            return { name };
          },
          card: links[0]
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u5F53\u505A" + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    hiddenCard(player, name) {
      const color = name == "shan" ? "red" : "black";
      if (player.getExpansions("starchengfeng").some((card) => get.color(card) == color)) {
        return true;
      }
    },
    ai: {
      respondShan: true,
      skillTagFilter(player, tag) {
        if (player.getExpansions("starchengfeng").some((card) => get.color(card) == "red")) {
          return true;
        }
      },
      order: 1,
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    group: "starchengfeng_use",
    subSkill: {
      backup: {},
      use: {
        audio: "starchengfeng",
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          let colors = [];
          for (let card of player.getExpansions("starchengfeng")) {
            colors.add(get.color(card));
          }
          return event.skill == "starchengfeng_backup" && colors.length < 2;
        },
        prompt2: "\u5C06\u724C\u5806\u9876\u4E00\u5F20\u724C\u7F6E\u5165\u201C\u5321\u795A\u201D",
        async content(event, trigger, player) {
          player.addToExpansion(get.cards(1), "gain2").gaintag.add("starchengfeng");
        }
      }
    }
  },
  startongyin: {
    trigger: {
      player: "damageEnd"
    },
    filter(event, player) {
      var _a;
      if (!event.source || !event.card) {
        return false;
      }
      if (event.source == player) {
        return false;
      }
      if (event.source.group == player.group) {
        return (_a = event.cards) == null ? void 0 : _a.length;
      }
      return event.source.countCards("he");
    },
    zhuSkill: true,
    logTarget: "source",
    async content(event, trigger, player) {
      let next;
      if (trigger.source.group == player.group) {
        next = player.addToExpansion(trigger.cards, "gain2");
      } else {
        const result = await player.choosePlayerCard(trigger.source, "he", true).forResult();
        next = player.addToExpansion(result.cards, trigger.source, "give");
      }
      next.gaintag.add("starchengfeng");
      await next;
    }
  },
  //马铁
  dczhuiwang: {
    mod: {
      globalFrom(from, to) {
        if (from.hp >= to.hp) {
          return -Infinity;
        }
      }
    }
  },
  dcquxian: {
    audio: 2,
    trigger: { player: ["phaseBegin", "phaseEnd"] },
    async content(event, trigger, player) {
      var _a;
      const card = get.cardPile2("sha");
      if (card) {
        await player.gain(card, "gain2");
      }
      const next = player.chooseTarget(true, "\u9A71\u9669\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u5176\u7684\u89D2\u8272\u53EF\u4EE5\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011", lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        return -get.attitude(player2, target);
      });
      next.set(
        "targetprompt2",
        next.targetprompt2.concat([
          (target) => {
            if (!target.isIn() || !target.classList.contains("selectable")) {
              return;
            }
            return `\u9A71\u9669${game.countPlayer((current) => target.inRangeOf(current))}`;
          }
        ])
      );
      const result = await next.forResult();
      if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
        const target = result.targets[0];
        player.line(target);
        const targets = game.filterPlayer((current) => current.inRange(target)).sortBySeat();
        if (!targets.length) {
          return;
        }
        let num = 0;
        const sha = [], nosha = [];
        while (targets.length) {
          const current = targets.shift();
          const { bool } = await current.chooseToUse(
            function(card2, player2, event2) {
              if (get.name(card2) != "sha") {
                return false;
              }
              return lib.filter.filterCard.apply(this, arguments);
            },
            "\u9A71\u9669\uFF1A\u662F\u5426\u5BF9" + get.translation(target) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F"
          ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card2, player2, target2) {
            if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
              return false;
            }
            return lib.filter.targetEnabled.apply(this, arguments);
          }).set("sourcex", target).set("addCount", false).forResult();
          if (bool) {
            sha.push(current);
            num++;
          } else {
            nosha.push(current);
          }
        }
        if (num > 0) {
          await player.draw({ num });
        }
        if (!target.hasHistory("damage", (evt) => evt.getParent().type == "card" && evt.getParent(4) == event) && sha.length && nosha.length) {
          player.line(nosha, "green");
          await game.doAsyncInOrder(nosha, async (targetx, i) => targetx.loseHp(sha.length));
        }
      }
    }
  },
  //韩嵩
  dcyinbi: {
    audio: 2,
    mod: {
      targetInRange(card, player) {
        if (!game.hasPlayer((current) => current != player && current.countCards("h") == player.countCards("h"))) {
          return true;
        }
      },
      cardUsable(card, player) {
        if (!game.hasPlayer((current) => current != player && current.countCards("h") == player.countCards("h"))) {
          return Infinity;
        }
      },
      maxHandcardBase(player) {
        if (_status.dcyinbi) {
          return;
        }
        _status.dcyinbi = true;
        const num = Math.max(...game.filterPlayer().map((target) => target.getHandcardLimit()));
        delete _status.dcyinbi;
        return num;
      }
    }
  },
  dcshuaiyan: {
    audio: 2,
    trigger: {
      global: ["phaseDrawEnd", "phaseDiscardEnd"]
    },
    filter(event, player) {
      const num = player.countCards("h");
      if (event.player == player) {
        return game.hasPlayer((current) => {
          return current.countCards("h") == num;
        });
      }
      return event.player.countCards("h") == num;
    },
    async cost(event, trigger, player) {
      const num = player.countCards("h");
      if (trigger.player == player) {
        const count = game.countPlayer((current) => {
          return current.countCards("h") == num;
        });
        event.result = await player.chooseBool(get.prompt(event.skill), `\u6478${get.cnNumber(count)}\u5F20\u724C`).forResult();
      } else {
        event.result = await player.chooseBool(get.prompt(event.skill, trigger.player), "\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u6216\u6478\u4E00\u5F20\u724C").forResult();
        event.result.targets = [trigger.player];
      }
    },
    async content(event, trigger, player) {
      if (trigger.player == player) {
        const num = player.countCards("h");
        const count = game.countPlayer((current) => {
          return current.countCards("h") == num;
        });
        await player.draw(count);
        return;
      }
      const target = event.targets[0], goon = target.countDiscardableCards(player, "he");
      let result;
      if (goon) {
        result = await player.discardPlayerCard(target, "he", "\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF0C\u5426\u5219\u6478\u4E00\u5F20\u724C").set("ai", (button) => {
          const { player: player2, target: target2 } = get.event();
          if (get.effect(target2, { name: "guohe_copy2" }, player2, player2) > 0) {
            return get.buttonValue(button);
          }
          return 0;
        }).set("target", target).forResult();
      } else {
        result = { bool: false };
      }
      if (!(result == null ? void 0 : result.bool)) {
        await player.draw();
      }
    }
  },
  //侧肘
  dcshefu: {
    audio: 2,
    trigger: {
      global: "damageBefore"
    },
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    filter(event, player) {
      if (!event.source || event.source == event.player || ![event.source, event.player].includes(player)) {
        return false;
      }
      const evt = event.getParent(2);
      return evt && evt.name == "useCard";
    },
    forced: true,
    logTarget(event, player) {
      return event.source == player ? event.player : event.source;
    },
    async content(event, trigger, player) {
      var _a;
      if (!((_a = trigger.cards) == null ? void 0 : _a.length)) {
        trigger.cancel();
        return;
      }
      const evt = trigger.getParent(2);
      const cards = evt.cards.filter((card) => {
        var _a2;
        if ((_a2 = trigger.source._start_cards) == null ? void 0 : _a2.includes(card)) {
          return true;
        }
        return trigger.source.getAllHistory("gain", (evt2) => {
          return evt2.cards.includes(card);
        }).length;
      });
      trigger.num = Math.min(
        5,
        cards.length + cards.reduce((sum, card) => {
          var _a2;
          let num = 0, history = trigger.source.actionHistory;
          for (let i = history.length - 1; i >= 0; i--) {
            if (history[i].gain.some((evtx) => evtx.cards.includes(card))) {
              break;
            }
            if (history[i].isRound) {
              num++;
            }
            if (i == 0 && ((_a2 = trigger.source._start_cards) == null ? void 0 : _a2.includes(card))) {
              num--;
            }
          }
          return sum + num;
        }, 0)
      );
    },
    ai: {
      effect: {
        target(card, player, target) {
          var _a, _b, _c;
          if (target == player || !get.tag(card, "damage")) {
            return;
          }
          if (((_a = card.name) == null ? void 0 : _a.endsWith("damage")) && lib.card[(_b = _status.event) == null ? void 0 : _b.name]) {
            if (!(((_c = _status.event) == null ? void 0 : _c.cards) || []).length) {
              return "zerotarget";
            }
          } else {
            if (!(card.cards || []).length) {
              return "zerotarget";
            }
          }
        },
        player() {
          return lib.skill.dcshefu.ai.effect.target.apply(this, arguments);
        }
      }
    },
    subSkill: {
      mark: {
        charlotte: true,
        silent: true,
        popup: false,
        firstDo: true,
        init(player, skill) {
          var _a;
          const cards = player.getCards("h");
          get.info(skill).onremove(player, skill);
          if (cards.length) {
            for (const card of cards) {
              let num = 1, history = player.actionHistory;
              for (let i = history.length - 1; i >= 0; i--) {
                if (history[i].gain.some((evtx) => evtx.cards.includes(card))) {
                  break;
                }
                if (history[i].isRound) {
                  num++;
                }
                if (i == 0 && ((_a = player._start_cards) == null ? void 0 : _a.includes(card))) {
                  num--;
                }
              }
              num = Math.min(5, num);
              game.broadcastAll((card2) => {
                card2.addGaintag(skill + num);
              }, card);
            }
          }
        },
        onremove(player, skill) {
          for (let i = 1; i < 6; i++) {
            player.removeGaintag(skill + i);
          }
        },
        trigger: {
          player: "gainAfter",
          global: ["loseAsyncAfter", "roundStart"]
        },
        filter(event, player, name) {
          var _a, _b;
          return name == "roundStart" || ((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length);
        },
        async content(event, trigger, player) {
          get.info(event.name).init(player, event.name);
        }
      }
    }
  },
  dcpigua: {
    audio: 2,
    trigger: { source: "damageSource" },
    filter(event, player) {
      if (event.player == player) {
        return false;
      }
      return event.num > 1 && event.player.isIn() && event.player.countCards("he") && game.roundNumber > 0;
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      let result = await player.gainPlayerCard(target, "he", [1, game.roundNumber]).set("prompt", get.prompt2(event.skill, target)).set("logSkill", [event.skill, target]).forResult();
      result.bool = Boolean((result.cards || []).length);
      event.result = result;
    },
    popup: false,
    async content(event, trigger, player) {
      player.addTempSkill("dcpigua_effect");
      player.addGaintag(event.cards, "dcpigua_effect");
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        mod: {
          ignoredHandcard(card) {
            if (card.hasGaintag("dcpigua_effect")) {
              return true;
            }
          },
          cardDiscardable(card, _, name) {
            if (name == "phaseDiscard" && card.hasGaintag("dcpigua_effect")) {
              return false;
            }
          }
        }
      }
    }
  },
  //星张昭
  starzhongyan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("starzhongyan").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target.countCards("h");
    },
    async content(event, trigger, player) {
      const target = event.targets[0], topCards = get.cards(3);
      await game.cardsGotoOrdering(topCards);
      await player.showCards(topCards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5FE0\u8A00\u3011");
      if (!target.countCards("h")) {
        return;
      }
      const result = await target.chooseToMove("\u5FE0\u8A00\uFF1A\u4EA4\u6362\u5176\u4E2D\u4E00\u5F20\u724C", true).set("list", [
        ["\u724C\u5806\u9876", topCards],
        ["\u4F60\u7684\u624B\u724C", target.getCards("h")]
      ]).set("filterMove", (from, to, moved) => {
        if (typeof to == "number") {
          return false;
        }
        var player2 = _status.event.player;
        var hs = player2.getCards("h");
        var changed = hs.filter(function(card) {
          return !moved[1].includes(card);
        });
        var changed2 = moved[1].filter(function(card) {
          return !hs.includes(card);
        });
        var pos1 = moved[0].includes(from.link) ? 0 : 1, pos2 = moved[0].includes(to.link) ? 0 : 1;
        if (pos1 == pos2) {
          return false;
        }
        if (changed.length < 1) {
          return true;
        }
        if (pos1 == 0) {
          if (changed.includes(from.link)) {
            return true;
          }
          return changed2.includes(to.link);
        }
        if (changed2.includes(from.link)) {
          return true;
        }
        return changed.includes(to.link);
      }).set("filterOk", (moved) => {
        return moved[0].filter((card) => get.owner(card)).length == 1;
      }).set("processAI", function(list) {
        var cards1 = list[0][1].slice(), cards2 = list[1][1].slice();
        var card1 = cards1.slice().sort((a, b) => get.value(b) - get.value(a))[0];
        var card2 = cards2.slice().sort((a, b) => get.value(a) - get.value(b))[0];
        if (card1 && card2) {
          var index1 = cards1.indexOf(card1), index2 = cards2.indexOf(card2);
          cards1[index1] = card2;
          cards2[index2] = card1;
        }
        return [cards1, cards2];
      }).forResult();
      if (result.bool) {
        const lose = result.moved[0].slice();
        const gain = result.moved[1].slice().filter((i) => !get.owner(i));
        if (lose.some((i) => get.owner(i))) {
          await target.lose(
            lose.filter((i) => get.owner(i)),
            ui.special
          );
        }
        await game.cardsGotoPile(lose.slice().reverse(), "insert");
        game.updateRoundNumber();
        if (gain.length) {
          await target.gain(gain, "draw");
        }
        if (lose.map((card) => get.color(card)).toUniqued().length == 1) {
          const chosen = [], list = player != target ? [target, player] : [target];
          for (const current of list) {
            const goon = game.hasPlayer((i) => i.countGainableCards(current, "ej"));
            const choices = [];
            const choiceList = ["\u56DE\u590D1\u70B9\u4F53\u529B", "\u83B7\u5F97\u573A\u4E0A\u4E00\u5F20\u724C"];
            if (current.isDamaged() && !chosen.includes("\u9009\u9879\u4E00")) {
              choices.push("\u9009\u9879\u4E00");
            } else {
              choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
            }
            if (goon && !chosen.includes("\u9009\u9879\u4E8C")) {
              choices.push("\u9009\u9879\u4E8C");
            } else {
              choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
            }
            if (!choices.length) {
              continue;
            }
            const control = choices.length == 1 ? choices[0] : (await current.chooseControl(choices).set("choiceList", choiceList).set("prompt", "\u5FE0\u8A00\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => {
              const player2 = get.player();
              const eff2 = get.recoverEffect(player2, player2, player2);
              return eff2 ? 0 : 1;
            }).forResult()).control;
            chosen.push(control);
            if (control == "\u9009\u9879\u4E00") {
              await current.recover();
            } else {
              const { targets } = await current.chooseTarget("\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u573A\u4E0A\u7684\u4E00\u5F20\u724C", true, (card, player2, target2) => {
                const targetx = get.event().targetx;
                return target2.countGainableCards(targetx, "ej") > 0;
              }).set("ai", (target2) => {
                const player2 = get.player();
                let att = get.attitude(player2, target2);
                if (att < 0) {
                  att = -Math.sqrt(-att);
                } else {
                  att = Math.sqrt(att);
                }
                return att * lib.card.shunshou.ai.result.target(player2, target2);
              }).set("targetx", current).forResult();
              await current.gainPlayerCard(targets[0], "ej", true);
            }
          }
        }
      } else {
        await game.cardsGotoPile(topCards.slice().reverse(), "insert");
        game.updateRoundNumber();
      }
    },
    ai: {
      order: 8,
      result: {
        player: 1,
        target: 1
      }
    }
  },
  starjinglun: {
    audio: 2,
    trigger: {
      global: "damageSource"
    },
    filter(event, player) {
      const target = event.source;
      return target && target.isIn() && get.distance(player, target) <= 1;
    },
    check(event, player) {
      return get.attitude(player, event.source) > 0;
    },
    usable: 1,
    logTarget: "source",
    async content(event, trigger, player) {
      const target = trigger.source, num = target.countCards("e");
      if (num) {
        await target.draw(num);
      }
      await player.useSkill("starzhongyan", [target]);
    },
    derivation: "starzhongyan"
  },
  //星孙坚
  starruijun: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing()) {
          return num;
        }
        if (get.tag(card, "recover")) {
          if (player.needsToDiscard()) {
            return num / 3;
          }
          return 0;
        }
        if (player.hasSkill("starruijun_effect")) {
          return num;
        }
        const info = get.info(card);
        if (info == null ? void 0 : info.toself) {
          return num;
        }
        if (game.hasPlayer((cur) => {
          return player.canUse(card, cur, true, true) && get.attitude(player, cur) < 0 && get.effect(cur, card, player, player) > 0 && get.damageEffect(cur, player, player) > 0 && !cur.hasSkillTag("filterDamage", null, {
            player,
            card
          });
        })) {
          return num + 2;
        }
        return num / 10;
      }
    },
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player) {
      if (!player.isPhaseUsing() || player.hasHistory("useCard", (evt) => {
        if (evt === event.getParent()) {
          return false;
        }
        const targets = evt.targets;
        return evt.isPhaseUsing() && targets.some((target) => target !== player);
      })) {
        return false;
      }
      return event.isFirstTarget && (event.targets || []).some((target) => target !== player && target.isIn());
    },
    locked: false,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.name.slice(0, -5)), `\u9009\u62E9\u5176\u4E2D\u4E00\u540D\u76EE\u6807\u89D2\u8272\uFF0C\u6478${get.cnNumber(player.getDamagedHp() + 1)}\u5F20\u724C\uFF0C\u4EE4\u6240\u6709\u9664\u5176\u5916\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u5728\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u4E14\u4F60\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3\u9010\u6B21\u589E\u52A0\u3002`, (card, player2, target) => {
        return target != player2 && get.event().getTrigger().targets.includes(target) && target.isIn();
      }).set("ai", (target) => {
        const player2 = get.player(), original = get.event().original, draw = 1 + player2.getDamagedHp();
        if (Array.isArray(original)) {
          if (original.includes(target)) {
            return -get.attitude(player2, target);
          }
          return 0;
        }
        if (get.attitude(player2, target) >= 0) {
          return draw * get.effect(player2, { name: "draw" }, player2, player2) - original;
        }
        let shas = player2.getCardUsable("sha"), filterDamage = target.hasSkillTag("filterDamage", null, {
          player: player2
        }), idx = filterDamage ? 1 : 0;
        return player2.countCards("hs", (card) => {
          if (get.info(card).toself || !player2.canUse(card, target, false, true)) {
            return 0;
          }
          let eff = get.effect(target, card, player2, player2);
          if (eff <= 0) {
            return 0;
          }
          if (card.name === "sha" && shas-- <= 0) {
            return 0;
          }
          if (!get.tag(card, "damage") || get.type(card, null, player2) === "delay") {
            return eff;
          }
          if (!filterDamage && idx < 3) {
            idx += 0.65;
          }
          return eff * idx;
        }) + draw * get.effect(player2, { name: "draw" }, player2, player2) - original;
      }).set(
        "original",
        (function() {
          const cards = player.getCards("hs");
          let shas = player.getCardUsable("sha"), damage = trigger.targets.filter((tar) => {
            return get.attitude(player, tar) < 0 && get.damageEffect(tar, player, player) > 0 && !tar.hasSkillTag("filterDamage", null, {
              player
            });
          }).map((i) => [i, 0]), eff = 0;
          for (let card of cards) {
            if (card.name === "sha" && shas-- <= 0) {
              continue;
            }
            if (get.info(card).toself) {
              continue;
            }
            if (get.tag(card, "damage") && get.type(card, null, player) !== "delay") {
              for (let arr of damage) {
                if (player.canUse(card, arr[0], false, true) && get.effect(arr[0], card, player, player) > 0) {
                  arr[1]++;
                  if (arr[1] > 4) {
                    return damage.filter((cur) => {
                      return cur[1] > 3;
                    }).map((i) => i[0]);
                  }
                }
              }
            }
            let val = player.getUseValue(card, true, true);
            if (val <= 0) {
              continue;
            }
            eff += val;
          }
          return eff;
        })()
      ).forResult();
    },
    async content(event, trigger, player) {
      await player.draw(player.getDamagedHp() + 1);
      player.addTempSkill("starruijun_effect", "phaseChange");
      player.markAuto("starruijun_effect", event.targets[0]);
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (!target || target === player || player._starruijun_effect_use || !player.isPhaseUsing() || player.countSkill("starruijun")) {
            return;
          }
          player._starruijun_effect_use = true;
          if (get.attitude(player, target) < 0 && get.damageEffect(target, player, player) > 0 && !target.hasSkillTag("filterDamage", null, {
            player,
            card
          })) {
            delete player._starruijun_effect_use;
            return [1, 1 + player.getDamagedHp(), 1, -1.8 * player.countCards("hs", (i) => get.tag(i, "damage") && get.type(i) != "delay")];
          }
          delete player._starruijun_effect_use;
        }
      },
      threaten(player, target) {
        if (target.hp < 3) {
          return 9 / (1 + target.getHp());
        }
        return 1 + 0.3 * target.getDamagedHp();
      }
    },
    subSkill: {
      effect: {
        audio: "starruijun",
        trigger: {
          source: "damageBegin2"
        },
        filter(event, player) {
          if (!player.getStorage("starruijun_effect").includes(event.player)) {
            return false;
          }
          let evt = event.getParent("phaseUse");
          return evt && player.hasHistory("sourceDamage", (evt2) => {
            return evt2.source === player && evt2.player === event.player && evt2.getParent("phaseUse") === evt;
          });
        },
        charlotte: true,
        forced: true,
        onremove: true,
        async content(event, trigger, player) {
          let num = 1;
          const evts = player.getHistory("sourceDamage", (evt) => {
            return evt.source === player && evt.player === trigger.player && evt.getParent("phaseUse") === trigger.getParent("phaseUse");
          });
          if (evts.length) {
            num += evts.lastItem.num;
          }
          trigger.num = Math.min(5, num);
        },
        ai: {
          damageBonus: true,
          skillTagFilter(player, tag, arg) {
            if (tag !== "damageBonus") {
              return false;
            }
            return arg && arg.target && player.hasHistory("sourceDamage", (evt) => {
              return evt.source === player && evt.player === arg.target && evt.getParent("phaseUse") === _status.event.getParent("phaseUse");
            });
          },
          effect: {
            player(card, player, target) {
              if (!target || !player.getStorage("starruijun_effect").includes(target) || !get.tag(card, "damage")) {
                return;
              }
              return [2.5, 0, 2.5, 0];
            }
          }
        },
        mod: {
          inRange(from, to) {
            if (!from.getStorage("starruijun_effect").includes(to)) {
              return false;
            }
          },
          targetInRange(card, player, target) {
            if (player.getStorage("starruijun_effect").includes(target)) {
              return true;
            }
          }
        }
      }
    }
  },
  stargangyi: {
    audio: 2,
    trigger: {
      source: "damage"
    },
    silent: true,
    forced: true,
    group: "stargangyi_recover",
    async content(event, trigger, player) {
      player.addTempSkill("stargangyi_access");
    },
    ai: {
      halfneg: true
    },
    subSkill: {
      recover: {
        audio: "stargangyi",
        trigger: {
          player: "recoverBegin"
        },
        filter(event, player) {
          const evt = event.getParent(3);
          if (!player.isDying() || evt.type !== "dying") {
            return false;
          }
          return ["tao", "jiu"].includes(event.getParent().name);
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.num++;
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (target.hp <= 0 && get.tag(card, "recover")) {
                return 2;
              }
            }
          }
        }
      },
      access: {
        charlotte: true
      }
    },
    mod: {
      cardEnabled(card, player) {
        if (player.hasSkill("stargangyi_access")) {
          return;
        }
        if (player === _status.currentPhase && card.name === "tao") {
          return false;
        }
      },
      cardSavable(card, player) {
        if (player.hasSkill("stargangyi_access")) {
          return;
        }
        if (player === _status.currentPhase && card.name === "tao") {
          return false;
        }
      }
    }
  },
  //李傕郭汜
  xiongsuan: {
    audio: 2,
    enable: "phaseUse",
    filterTarget: true,
    filterCard: lib.filter.cardDiscardable,
    position: "h",
    usable: 1,
    async content(event, trigger, player) {
      const target = event.target;
      await target.damage();
      await player.draw(3);
      if (target != player) {
        await player.loseHp();
      }
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          let res = 2 * get.effect(player, { name: "draw" }, player, player);
          if (player.hp <= 1 && !player.hasCard((i) => {
            let name = get.name(i, player);
            if (name != "tao" && name != "jiu") {
              return false;
            }
            return lib.filter.cardSavable(i, player, player);
          }, "hs")) {
            res = -res / 2;
          }
          if (player !== target) {
            res += get.effect(player, { name: "losehp" }, player, player);
          }
          return res;
        },
        target(player, target) {
          return get.damageEffect(target, player, target);
        }
      }
    }
  },
  // 星夏侯霸
  starweigu: {
    audio: 2,
    trigger: {
      player: "useCardToPlayer",
      target: "useCardToTarget"
    },
    filter(event, player) {
      var _a;
      if (!get.is.damageCard(event.card)) {
        return false;
      }
      if (((_a = event.targets) == null ? void 0 : _a.length) !== 1) {
        return false;
      }
      if (!player.hasCards("he", (card) => get.info("starweigu").isSelf(card, player) && lib.filter.cardDiscardable(card, player, "starweigu"))) {
        return false;
      }
      return true;
    },
    async cost(event, trigger, player) {
      let prompt = "\u5F03\u7F6E\u4E00\u5F20\u53EF\u6307\u5B9A\u81EA\u5DF1\u4E3A\u76EE\u6807\u7684\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879:";
      if (player.getStorage("starweigu", false)) {
        prompt += "<span class=text center>1\u3001\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3\uFF1B</span>";
      } else {
        prompt += "<span class=text center>1\u3001\u79FB\u52A8\u573A\u4E0A\u4E00\u5F20\u724C\uFF1B</span>";
      }
      prompt += "2\u3001\u4EE4\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u6240\u6709\u89D2\u8272\u4E5F\u6210\u4E3A\u6B64\u724C\u76EE\u6807\uFF08\u4E0D\u5305\u62EC\u6B64\u724C\u4F7F\u7528\u8005\uFF09\u3002\u6B64\u724C\u7ED3\u7B97\u540E\u82E5\u724C\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u4E24\u5F20\u724C\u3002";
      event.result = await player.chooseToDiscard({
        prompt: get.prompt("starweigu"),
        prompt2: prompt,
        filterCard: get.info("starweigu").isSelf,
        position: "he",
        ai(card) {
          return get.value(card);
        },
        chooseonly: true
      }).forResult();
    },
    getTargets(card, player, source) {
      return game.filterPlayer((current) => {
        if (player === current || source == current) {
          return false;
        }
        if (!player.inRange(current)) {
          return false;
        }
        return lib.filter.targetEnabled2(card, source, current);
      });
    },
    isSelf(card, player, evt = get.event()) {
      const info = get.info(card);
      if (info.toself) {
        return true;
      }
      return lib.filter.targetEnabled3(card, player, player);
    },
    async content(event, trigger, player) {
      var _a, _b;
      await player.discard({ cards: event.cards });
      const choiceList = [];
      if (!player.getStorage("starweigu", false)) {
        if (player.canMoveCard()) {
          choiceList.push(["move", "\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C"]);
        }
      } else {
        choiceList.push(["damage", "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3"]);
      }
      const source = trigger.player == player ? player : trigger.player;
      const targets = get.info("starweigu").getTargets(trigger.card, player, source);
      choiceList.push(["addtarget", `\u4EE4\u653B\u51FB\u8303\u56F4\u5185\u7684\u6240\u6709\u89D2\u8272\uFF08${targets.length ? get.translation(targets) : "\u6EDA\u6728"}\uFF09\u6210\u4E3A${get.translation(trigger.card)}\u7684\u989D\u5916\u76EE\u6807`]);
      if (choiceList.length) {
        let choice;
        if (choiceList.length == 2) {
          const result = await player.chooseButton({
            createDialog: ["\u9009\u62E9\u4E00\u9879\uFF1A", [choiceList, "textbutton"]],
            selectButton: 1,
            forced: true,
            ai(button) {
              const player2 = get.player();
              const { card, targets: targets2 } = get.event();
              if (button.link === "move") {
                return 1;
              } else if (button.link === "damage") {
                for (const current of game.filterPlayer((current2) => current2 !== player2)) {
                  if (get.damageEffect(current, player2, player2) > 0) {
                    return 666;
                  }
                }
              } else if (button.link === "addtarget") {
                let num = 0;
                targets2.forEach((target) => num += get.effect(target, { name: card.name }, player2, player2));
                return num;
              }
              return 0;
            }
          }).set("choiceList", choiceList).set("targets", targets).set("card", trigger.card).forResult();
          choice = (_a = result == null ? void 0 : result.links) == null ? void 0 : _a[0];
        } else {
          choice = choiceList[0][0];
        }
        if (choice === "move") {
          await player.moveCard({
            prompt: "\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C",
            forced: true
          });
        } else if (choice === "damage") {
          const result = await player.chooseTarget({
            prompt: "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3",
            ai(target) {
              return -get.attitude(get.player(), target);
            }
          }).forResult();
          if (result.bool && ((_b = result.targets) == null ? void 0 : _b.length)) {
            await result.targets[0].damage({
              num: 2,
              source: player
            });
          }
        } else if (choice === "addtarget") {
          trigger.targets.addArray(targets.filter((target) => target.isIn()));
        }
      }
      player.when({ global: "useCardAfter" }).filter((evt) => evt.card === trigger.card).then(async (event2, trigger2, player2) => {
        if (!game.hasGlobalHistory("everything", (evt) => evt.name === "damage" && evt.card === trigger2.card)) {
          await player2.loseHp();
          await player2.draw(2);
        }
      });
    }
  },
  starjuefa: {
    //批量改名前记得这里有starweigu
    audio: 2,
    enable: "phaseUse",
    skillAnimation: true,
    limited: true,
    animationColor: "red",
    manualConfirm: true,
    filter(event, player) {
      return !player.getStorage("starweigu", false);
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addSkill("starjuefa_effect");
    },
    subSkill: {
      effect: {
        audio: "starjuefa",
        charlotte: true,
        forced: true,
        init(player, skill) {
          player.setStorage("starweigu", true);
          player.addSkill("starjuefa_remove");
          player.markAuto("starjuefa_remove", "die");
        },
        trigger: {
          source: "dieAfter"
        },
        async content(event, trigger, player) {
          var _a;
          player.unmarkAuto("starjuefa_remove", "die");
          if ((_a = trigger.reason) == null ? void 0 : _a.getParent("starweigu")) {
            const num1 = player.countCards("h");
            const num2 = player.maxHp;
            const num3 = player.hp;
            if (num1 > num2) {
              await player.chooseToDiscard({
                selectCard: num1 - num2
              });
            } else if (num1 < num2) {
              await player.drawTo(num2);
            }
            if (num3 != num2) {
              await player.recover({ num: num2 - num3 });
            }
          }
        }
      },
      remove: {
        audio: "starjuefa",
        charlotte: true,
        forced: true,
        trigger: {
          player: "phaseEnd"
        },
        async content(event, trigger, player) {
          if (!player.getStorage("starjuefa_remove").includes("remove")) {
            player.markAuto("starjuefa_remove", "remove");
          } else {
            player.setStorage("starweigu", false);
            player.removeSkill("starjuefa_effect");
            player.removeSkill("starjuefa_remove");
            if (player.getStorage("starjuefa_remove").includes("die")) {
              if (player.hp > 0) {
                await player.loseHp(player.getHp());
              }
            }
          }
        }
      }
    }
  },
  //张春华
  starliangyan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    chooseButton: {
      dialog(event, player) {
        const name = get.translation(event.result.targets[0]);
        const list = ["\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u5176\u5F03\u7F6E\u4E00\u5F20\u724C", "\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5176\u6478\u4E00\u5F20\u724C", "\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u5176\u5F03\u7F6E\u4E24\u5F20\u724C", "\u4F60\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u5176\u6478\u4E24\u5F20\u724C"].map((item, i) => [i, item]);
        const dialog = ui.create.dialog(`\u6881\u71D5\uFF1A\u8BF7\u9009\u62E9\u4F60\u4E0E${name}\u8981\u6267\u884C\u7684\u9009\u9879`, [list.slice(0, 2), "tdnodes"], [list.slice(2, 4), "tdnodes"], "hidden");
        return dialog;
      },
      filter(button, player) {
        const link = button.link;
        if (link % 2 === 0) {
          return true;
        }
        return player.countDiscardableCards(player, "he") >= (link + 1) / 2;
      },
      check(button) {
        const player = get.player(), target = get.event().getParent().result.targets[0];
        const link = button.link;
        if (get.attitude(player, target) <= 0 && link === 2) {
          return 100;
        }
        const ph = player.countCards("h"), th = target.countCards("h");
        if (link % 2 === 0) {
          const num = link / 2 + 1;
          if (ph + num === th - num) {
            return 10;
          }
        } else {
          const num = (link + 1) / 2;
          if (ph - num === th + num) {
            return 10;
          }
        }
        return 5;
      },
      backup(links) {
        return {
          audio: "starliangyan",
          target: get.event().result.targets[0],
          link: links[0],
          filterTarget(card, player, target) {
            return target === lib.skill.starliangyan_backup.target;
          },
          selectTarget: -1,
          async content(content, trigger, player) {
            const target = lib.skill.starliangyan_backup.target;
            const link = lib.skill.starliangyan_backup.link;
            const num = link <= 1 ? 1 : 2;
            const fn = ["draw", "chooseToDiscard"];
            if (link % 2 === 1) {
              fn.reverse();
            }
            await player[fn[0]](num, true, "he");
            await target[fn[1]](num, true, "he");
            if (player.countCards("h") === target.countCards("h")) {
              const skipper = [player, target][link % 2];
              skipper.skip("phaseDiscard");
              game.log(skipper, "\u8DF3\u8FC7\u4E86\u4E0B\u4E00\u4E2A", "#y\u5F03\u724C\u9636\u6BB5");
            }
          }
        };
      },
      prompt(links) {
        return "\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u4EE5\u6267\u884C\u6548\u679C";
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order(item, player) {
        if (!game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0) && game.hasPlayer((current) => get.attitude(player, current) <= 0)) {
          return 10;
        }
        if (game.hasPlayer((current) => {
          const del = player.countCards("h") - current.countCards("h"), toFind = [2, 4].find((num) => Math.abs(del) === num);
          if (toFind === 4 && del < 0 && get.attitude(player, current) <= 0) {
            return true;
          }
          return false;
        })) {
          return 10;
        }
        return 1;
      },
      result: {
        target(player, target) {
          const del = player.countCards("h") - target.countCards("h"), toFind = [2, 4].find((num) => Math.abs(del) === num);
          if (toFind) {
            return -del * (get.attitude(player, target) * Math.min(3, target.countCards("h"))) * toFind / 10;
          }
          return -1;
        }
      }
    }
  },
  starminghui: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return player.isMinHandcard() || player.isMaxHandcard();
    },
    direct: true,
    async content(event, trigger, player) {
      var _a, _b, _c;
      let logged = false;
      if (player.isMinHandcard()) {
        const card = new lib.element.VCard({
          name: "sha",
          isCard: true
        });
        const result = await player.chooseUseTarget(`###${get.prompt("starminghui")}###\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011`, card, false, "nodistance").set("logSkill", "starminghui").forResult();
        if (result == null ? void 0 : result.bool) {
          logged = true;
        }
      }
      const num = player.countCards("h");
      if (player.isMaxHandcard() && num > 0) {
        const maxNum = (_a = game.findPlayer((current) => {
          if (current === player) {
            return false;
          }
          return !game.hasPlayer((current2) => {
            if (current2 === player) {
              return false;
            }
            return current2.countCards("h") > current.countCards("h");
          });
        })) == null ? void 0 : _a.countCards("h");
        if (!maxNum || !player.hasDiscardableCards(player, "h")) {
          return;
        }
        const leastDiscardNum = num - maxNum + 1;
        const prompt = logged ? `\u662F\u5426\u5C06\u624B\u724C\u5F03\u7F6E\u81F3\u4E0D\u4E3A\u6700\u591A\uFF1F` : get.prompt("starminghui");
        const next = player.chooseToDiscard(prompt, `\u5F03\u7F6E${get.cnNumber(leastDiscardNum)}\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B`, "allowChooseAll").set("selectCard", leastDiscardNum).set(
          "goon",
          game.hasPlayer((current) => get.recoverEffect(current, get.player(), get.player()))
        ).set("ai", (card) => {
          if (!get.event().goon) {
            return 0;
          }
          if (get.tag(card, "recover")) {
            return 0;
          }
          if (ui.selected.cards.length === get.event().selectCard[0] - 1) {
            return 6.5 - get.value(card);
          }
          return 4 - get.value(card);
        });
        if (!logged) {
          next.set("logSkill", "starminghui");
        }
        const result = await next.forResult();
        if (!(result == null ? void 0 : result.bool) || !((_b = result.cards) == null ? void 0 : _b.length)) {
          return;
        }
        if (!player.isUnderControl(true) && !player.isOnline()) {
          await game.delayx();
        }
        if (game.hasPlayer((current) => current.isDamaged())) {
          const result2 = await player.chooseTarget("\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B", (card, player2, target) => {
            return target.isDamaged();
          }).set("ai", (target) => get.recoverEffect(target, get.player(), get.player())).forResult();
          if ((_c = result2 == null ? void 0 : result2.targets) == null ? void 0 : _c.length) {
            const target = result2.targets[0];
            player.line(target, "green");
            await target.recover();
          }
        }
      }
    }
  },
  //星袁绍
  starxiaoyan: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: [
        "enterGame"
        /*,'logSkill'*/
      ]
    },
    filter(event, player) {
      if (!game.hasPlayer((current) => current != player)) {
        return false;
      }
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      let targets = game.filterPlayer((current) => current != player).sortBySeat();
      player.line(targets);
      for (const target of targets) {
        await target.damage("fire");
      }
      targets = targets.filter((i) => i.isIn());
      if (targets.length) {
        for (const target of targets) {
          if (!target.countCards("he")) {
            continue;
          }
          const { bool } = await target.chooseToGive("he", player).set("prompt", "\u662F\u5426\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u724C" + (target.isDamaged() ? "\u5E76\u56DE\u590D1\u70B9\u4F53\u529B" : "") + "\uFF1F").set("ai", (card) => {
            const target2 = get.event().player, player2 = get.event().target;
            const att = get.attitude(target2, player2);
            if (get.recoverEffect(target2, target2, target2) <= 0) {
              if (att <= 0) {
                return -get.value(card);
              }
              return 0;
            }
            return 7 - get.value(card);
          }).set("target", player).forResult();
          if (bool) {
            await target.recover();
          }
        }
      }
    }
  },
  starzongshi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      const cards = player.getCards("h", (card) => {
        const type = get.type(card, null, player);
        if (type != "basic" && type != "trick") {
          return false;
        }
        return lib.filter.cardUsable(card, player) && game.hasPlayer((target) => {
          return lib.filter.targetEnabled2(card, player, target);
        });
      });
      if (!cards.length) {
        return false;
      }
      return cards.some((card) => {
        const cardss = player.getCards("h", (cardx) => card != cardx && get.suit(card, player) == get.suit(cardx, player));
        return cardss.length && !cardss.some((cardx) => !game.checkMod(cardx, player, "unchanged", "cardEnabled2", player));
      });
    },
    filterCard(card, player) {
      if (ui.selected.cards.length) {
        return false;
      }
      const cards = player.getCards("h", (card2) => {
        const type = get.type(card2, null, player);
        if (type != "basic" && type != "trick") {
          return false;
        }
        return lib.filter.cardUsable(card2, player) && game.hasPlayer((target) => {
          return lib.filter.targetEnabled2(card2, player, target);
        });
      });
      if (!cards.includes(card)) {
        return false;
      }
      const cardss = player.getCards("h", (cardx) => card != cardx && get.suit(card, player) == get.suit(cardx, player));
      return cardss.length && !cardss.some((cardx) => !game.checkMod(cardx, player, "unchanged", "cardEnabled2", player));
    },
    selectCard: [1, 2],
    complexCard: true,
    check(card) {
      const player = get.event().player, select = get.copy(get.info(card).selectTarget);
      let range;
      if (select == void 0) {
        range = [1, 1];
      } else if (typeof select == "number") {
        range = [select, select];
      } else if (get.itemtype(select) == "select") {
        range = select;
      } else if (typeof select == "function") {
        range = select(card, player);
        if (typeof range == "number") {
          range = [range, range];
        }
      }
      game.checkMod(card, player, range, "selectTarget", player);
      const cards = player.getCards("h", (cardx) => card != cardx && get.suit(card, player) == get.suit(cardx, player));
      let targets = game.filterPlayer((target) => lib.filter.targetEnabled2(card, player, target) && get.effect(target, card, player, player) > 0);
      const max = range[1], max2 = Math.min(cards.length, targets.length);
      if (max > max2) {
        return 0;
      }
      targets = targets.sort((a, b) => get.effect(b, card, player, player) - get.effect(a, card, player, player)).slice(0, max2);
      const sum = targets.reduce((num, target) => num + get.effect(target, card, player, player), 0);
      if (max == -1) {
        if (game.filterPlayer((target) => {
          return lib.filter.targetEnabled2(card, player, target);
        }).reduce((num, target) => num + get.effect(target, card, player, player), 0) > sum) {
          return 0;
        }
      }
      return sum;
    },
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const card = event.cards[0], cards = player.getCards("h", (cardx2) => card != cardx2 && get.suit(card, player) == get.suit(cardx2, player));
      await player.showCards([card], get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u7EB5\u52BF\u3011");
      const cardx = new lib.element.VCard({
        name: get.name(card, player),
        nature: get.nature(card, player),
        cards
      });
      const { bool, targets } = await player.chooseTarget((card2, player2, target) => {
        return lib.filter.targetEnabled2(get.event().cardx, player2, target);
      }, true).set("cardx", cardx).set("selectTarget", [1, cards.length]).set("prompt", "\u8BF7\u9009\u62E9" + (game.hasNature(cardx) ? get.translation(get.nature(cardx)) : "") + "\u3010" + get.translation(cardx) + "\u3011\uFF08" + get.translation(cards) + "\uFF09\u7684\u76EE\u6807").set("ai", (target) => {
        const player2 = get.event().player, card2 = get.event().cardx;
        return get.effect(target, card2, player2, player2);
      }).forResult();
      if (bool) {
        player.useCard(cardx, cards, targets.sortBySeat());
      }
    },
    ai: {
      order: 9,
      result: { player: 1 }
    }
  },
  starjiaowang: {
    audio: 2,
    trigger: { global: "roundEnd" },
    filter(event, player) {
      const history = game.getAllGlobalHistory();
      for (let i = history.length - 1; i >= 0; i--) {
        const evt = history[i]["everything"];
        for (let j = evt.length - 1; j >= 0; j--) {
          if (evt[j].name == "die") {
            return false;
          }
        }
        if (history[i].isRound) {
          break;
        }
      }
      return true;
    },
    forced: true,
    derivation: "starxiaoyan",
    async content(event, trigger, player) {
      await player.loseHp();
      if (game.hasPlayer((current) => current != player)) {
        player.useResult({ skill: "starxiaoyan" }, event);
      }
    }
  },
  staraoshi: {
    audio: 2,
    zhuSkill: true,
    global: "staraoshi_global",
    derivation: "starzongshi",
    subSkill: {
      global: {
        audio: "staraoshi",
        forceaudio: true,
        enable: "phaseUse",
        filter(event, player) {
          return player.group == "qun" && game.hasPlayer((target) => lib.skill.staraoshi.subSkill.global.filterTarget(null, player, target));
        },
        filterTarget(card, player, target) {
          return target != player && target.hasZhuSkill("staraoshi");
        },
        prompt() {
          const player = get.event().player;
          const targets = game.filterPlayer((target) => lib.skill.staraoshi.subSkill.global.filterTarget(null, player, target));
          return "\u4EA4\u7ED9" + get.translation(targets) + (targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : "") + "\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u53D1\u52A8\u4E00\u6B21\u3010\u7EB5\u52BF\u3011";
        },
        filterCard: true,
        check(card) {
          const player = get.event().player;
          const target = game.filterPlayer((target2) => {
            return lib.skill.staraoshi.subSkill.global.filterTarget(null, player, target2);
          }).sort((a, b) => b.countCards("h") - a.countCards("h"))[0];
          return target.getUseValue(card);
        },
        discard: false,
        lose: false,
        delay: false,
        usable: 1,
        async content(event, trigger, player) {
          const target = event.target, info = get.info("starzongshi");
          await player.give(event.cards, target);
          const { bool, cards } = await target.chooseCard(info.position, (card, player2) => {
            return get.event().info.filterCard(card, player2);
          }).set("info", info).set("ai", (card) => get.event().info.check(card)).set("selectCard", [1, 2]).set("complexCard", true).set("prompt", get.prompt("starzongshi")).set("prompt2", lib.translate.starzongshi_info.slice(8).slice(0, -1)).forResult();
          if (bool) {
            target.useResult({ skill: "starzongshi", cards }, event);
          }
        },
        ai: {
          order: 9,
          result: {
            target(player, target) {
              return target.countCards("h") + 1;
            }
          }
        }
      }
    }
  },
  //星董卓
  starweilin: {
    audio: 2,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      if (_status.currentPhase !== player) {
        return false;
      }
      return !event.player.getHistory("damage").length && player.getHistory("useCard").length >= event.player.getHp();
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  starzhangrong: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.getHp() > 0;
    },
    direct: true,
    async content(event, trigger, player) {
      var str = get.cnNumber(player.getHp());
      var choiceList = ["\u4EE4\u81F3\u591A" + str + "\u540D\u4F53\u529B\u503C\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u5931\u53BB1\u70B9\u4F53\u529B", "\u4EE4\u81F3\u591A" + str + "\u540D\u624B\u724C\u6570\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u5F03\u7F6E\u4E00\u5F20\u624B\u724C"], list = ["cancel2"];
      if (game.hasPlayer((target) => {
        if (target == player) {
          return player.countCards("h", (card) => lib.filter.cardDiscardable(card, player));
        }
        return target.countCards("h") >= Math.max(1, player.countCards("h"));
      })) {
        list.unshift("\u5F03\u724C");
      } else {
        choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
      }
      list.unshift("\u6263\u8840");
      var result = await player.chooseControl(list).set("prompt", "###" + get.prompt("starzhangrong") + "###\u9009\u62E9\u5176\u4E2D\u4E00\u9879\u4EE4\u4EFB\u610F\u540D\u7B26\u5408\u6761\u4EF6\u7684\u89D2\u8272\u6267\u884C\uFF0C\u7136\u540E\u4F60\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u8FD9\u4E9B\u89D2\u8272\u4E2D\u6709\u672C\u56DE\u5408\u672A\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B").set("ai", () => {
        var player2 = _status.event.player;
        var controls = _status.event.controls.slice();
        var targets1 = game.filterPlayer(
          (target) => get.attitude(player2, target) < 0 && target.getHp() >= player2.getHp() && get.effect(target, { name: "losehp" }, player2, player2) > 0
          /*&&cards.some(card=>player.canUse(card,target))*/
        );
        _status.starzhangrong_check = true;
        var targets2 = game.filterPlayer(
          (target) => get.attitude(player2, target) < 0 && target.countCards("h") >= Math.max(1, player2.countCards("h")) && get.effect(target, { name: "guohe_copy2" }, player2, player2) > 0
          /*&&cards.some(card=>player.canUse(card,target))*/
        );
        delete _status.starzhangrong_check;
        [targets1, targets2].forEach((list2) => {
          list2.sort((a, b) => get.damageEffect(b) - get.damageEffect(a));
          list2 = list2.slice(0, Math.min(
            player2.getHp()
            /*,cards.length*/
          ));
        });
        if (!controls.includes("\u5F03\u724C")) {
          return 1 - get.sgn(targets1.length);
        }
        return Math.max(0, get.sgn(targets2.length - targets1.length));
      }).set("choiceList", choiceList).forResult();
      if (result.control != "cancel2") {
        var choice = result.index;
        var result2 = await player.chooseTarget([1, player.getHp()], "\u8BF7\u9009\u62E9\u3010\u638C\u620E\u3011\u7684\u76EE\u6807", "\u4EE4\u81F3\u591A" + str + "\u540D" + (choice ? "\u624B\u724C\u6570" : "\u4F53\u529B\u503C") + "\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u5404" + (choice ? "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C" : "\u5931\u53BB1\u70B9\u4F53\u529B"), (card, player2, target) => {
          var name = _status.event.card.name;
          if (name == "guohe_copy2") {
            if (target == player2) {
              return player2.countCards("h", (card2) => lib.filter.cardDiscardable(card2, player2));
            }
            return target.countCards("h") >= Math.max(1, player2.countCards("h"));
          }
          return target.getHp() >= player2.getHp();
        }).set("ai", (target) => {
          var player2 = _status.event.player;
          if (get.attitude(player2, target) >= 0) {
            return 0;
          }
          return get.effect(target, _status.event.card, player2, player2);
        }).set("card", { name: choice ? "guohe_copy2" : "losehp" }).forResult();
        if (result2.bool) {
          var targets = result2.targets.sortBySeat();
          player.logSkill("starzhangrong", targets);
          targets.forEach((target) => {
            target.addTempSkill("starzhangrong_threaten");
            if (choice) {
              target.chooseToDiscard("h", true);
            } else {
              target.loseHp();
            }
          });
          player.draw(targets.length);
          player.when("phaseEnd").step(async () => {
            targets.forEach((target) => target.removeSkill("starzhangrong_threaten"));
            var targetx = targets.filter((target) => !target.getHistory("damage").length);
            if (targetx.length) {
              targetx.forEach((target) => target.chat("\u4E50"));
              player.popup("\u676F\u5177");
              await player.loseHp();
              return;
            }
            player.popup("\u6D17\u5177");
          });
        }
      }
    },
    global: "starzhangrong_check",
    subSkill: {
      check: {
        mod: {
          canBeDiscarded(card, player, target) {
            if (!_status.starzhangrong_check) {
              return;
            }
            if (player.hasSkill("starzhangrong") && get.position(card) != "h") {
              return false;
            }
          }
        }
      },
      threaten: {
        charlotte: true,
        trigger: { player: "damageEnd" },
        firstDo: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.removeSkill("starzhangrong_threaten");
        },
        ai: { threaten: 114514 + 1919810 },
        mark: true,
        markimage: "image/card/sha.png",
        intro: { content: "\u6211\u8FD8\u6CA1\u53D7\u5230\u4F24\u5BB3\u54DF\uFF01" }
      }
    }
  },
  starhaoshou: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      return event.player != player && event.card.name == "jiu" && player.isDamaged() && event.player.group == "qun";
    },
    direct: true,
    zhuSkill: true,
    async content(event, trigger, player) {
      var target = trigger.player;
      var result = await target.chooseBool(get.prompt("starhaoshou", player), "\u4EE4" + get.translation(player) + "\u56DE\u590D1\u70B9\u4F53\u529B").set("choice", get.recoverEffect(player, target, target) > 0).forResult();
      if (result.bool) {
        target.line(player);
        player.logSkill("starhaoshou");
        player.recover(target);
      }
    },
    //global:'starhaoshou_global',
    subSkill: {
      global: {
        audio: "starhaoshou",
        forceaudio: true,
        filter(event, player) {
          if (!player.countCards("hes", (card) => {
            if (get.position(card) == "h" && _status.connectMode) {
              return true;
            }
            return get.name(card) == "jiu";
          })) {
            return false;
          }
          return event.type == "dying" && event.dying && event.dying != player && event.dying.hp <= 0 && event.dying.hasZhuSkill("starhaoshou") && player.group == "qun";
        },
        filterCard(card, player) {
          return get.name(card) == "jiu";
        },
        check: () => 1,
        viewAs: { name: "tao" },
        position: "hes",
        prompt() {
          return "\u5C06\u4E00\u5F20\u3010\u9152\u3011\u5F53\u4F5C\u3010\u6843\u3011\u5BF9" + get.translation(_status.event.dying) + "\u4F7F\u7528";
        },
        ai: {
          save: true,
          skillTagFilter(player, arg, target) {
            if (!player.countCards("hes", (card) => {
              if (get.position(card) == "h" && _status.connectMode) {
                return true;
              }
              return get.name(card) == "jiu";
            }) || player == target || !target.hasSkill("starhaoshou") || player.group != "qun") {
              return false;
            }
          }
        }
      }
    }
  },
  //星袁术
  starcanxi: {
    audio: 2,
    trigger: {
      global: ["phaseBefore", "roundStart"],
      player: "enterGame"
    },
    filter(event, player, name) {
      if (name === "roundStart") {
        return player.getSkills().some((skill) => skill.indexOf("starcanxi_") === 0);
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    forced: true,
    async content(event, trigger, player) {
      if (event.triggername !== "roundStart") {
        const list = game.filterPlayer().reduce((list2, target) => list2.add(target.group), []);
        list.sort((a, b) => lib.group.indexOf(a) - lib.group.indexOf(b));
        const lacks = lib.group.filter((group2) => group2 !== "shen" && !list.includes(group2));
        list.forEach((group2) => lib.skill.starcanxi.create(group2, player));
        if (lacks.length) {
          await player.gainMaxHp(lacks.length);
        }
        return;
      }
      const groups = player.getSkills().filter((skill2) => skill2.indexOf("starcanxi_") === 0).map((group2) => group2.slice(10));
      groups.sort((a, b) => lib.group.indexOf(a) - lib.group.indexOf(b));
      const result = await player.chooseButton({
        createDialog: [
          '###\u6B8B\u73BA###<div class="text center">\u8BF7\u9009\u62E9\u52BF\u529B\u548C\u6548\u679C</div>',
          [groups.map((group2) => [group2, lib.translate[`${group2}2`] || lib.translate[group2]]), "tdnodes"],
          [
            [
              ["wangsheng", '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010\u5984\u751F\u3011</div><div>\u88AB\u9009\u62E9\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1\u4E14\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u95F4\u7684\u8DDD\u79BB-1</div></div>'],
              ["xiangsi", '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010\u5411\u6B7B\u3011</div><div>\u5176\u4ED6\u88AB\u9009\u62E9\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u56DE\u590D\u4F53\u529B\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u4E14\u6BCF\u56DE\u5408\u5BF9\u4F60\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\u65E0\u6548</div></div>']
            ],
            "textbutton"
          ]
        ],
        selectButton: 2,
        forced: true,
        filterButton: (button) => {
          const effects = ["wangsheng", "xiangsi"];
          if (!ui.selected.buttons.length) {
            return true;
          }
          return effects.includes(ui.selected.buttons[0].link) !== effects.includes(button.link);
        },
        ai: (button) => {
          const currentPlayer = _status.event.player;
          const map = _status.event.map;
          const effects = ["wangsheng", "xiangsi"];
          const getNum = (group2, effect) => {
            let num = 0;
            const sgn = effect === "wangsheng" ? 1.05 : -1;
            game.countPlayer((current) => {
              if (!(current === currentPlayer && sgn === -1) && current.group === group2) {
                num += get.sgn(get.attitude(currentPlayer, current)) * sgn;
              }
            });
            return num;
          };
          const list = [];
          for (const group2 of map) {
            for (const effect of effects) {
              list.push([group2, effect]);
            }
          }
          list.sort((a, b) => getNum(b[0], b[1]) - getNum(a[0], a[1]));
          return button.link === list[0][0] || button.link === list[0][1] ? 1 : 0;
        }
      }).set("map", groups).forResult();
      if (!result.bool) {
        return;
      }
      const links = result.links.slice();
      if (!groups.includes(links[0])) {
        links.reverse();
      }
      const group = links[0];
      const skill = `starcanxi_${links[1]}`;
      const str = lib.translate[`${group}2`] || lib.translate[group];
      player.popup([str, skill]);
      game.log(player, "\u9009\u62E9\u4E86", `#g${str}`, "\u3001", `#y${get.translation(skill)}`);
      player.addTempSkill(skill, "roundStart");
      player.markAuto(skill, [group]);
    },
    create(group, player) {
      const skill = `starcanxi_${group}`;
      get.info("starcanxi").createSkill(skill);
      if (!_status.postReconnect.starcanxi) {
        _status.postReconnect.starcanxi = [get.info("starcanxi").createSkill, []];
      }
      _status.postReconnect.starcanxi[1].add(skill);
      player.addSkill(skill);
    },
    createSkill(skill) {
      if (!lib.skill[skill]) {
        game.broadcastAll((skill2) => {
          const group = skill2.slice("starcanxi_".length);
          lib.skill[skill2] = {
            mark: true,
            charlotte: true,
            onremove(player) {
              player.addMark("starpizhi", 1, false);
            },
            intro: { content: "\u7389\u73BA\u7684\u4E00\u89D2" }
          };
          lib.translate[skill2] = `\u6B8B\u73BA\xB7${get.translation(`${group}2`)}`;
          lib.skill[skill2].marktext = get.translation(group);
          lib.translate[`${skill2}_bg`] = get.translation(group);
        }, skill);
      }
    },
    subSkill: {
      wangsheng: {
        charlotte: true,
        onremove: true,
        trigger: { global: "damageBegin1" },
        filter(event, player) {
          if (!event.source || !player.getStorage("starcanxi_wangsheng").includes(event.source.group)) {
            return false;
          }
          return !event.source.getHistory("sourceDamage").length;
        },
        forced: true,
        logTarget: "source",
        async content(event, trigger, player) {
          trigger.num++;
        },
        group: "starcanxi_remove",
        global: "starcanxi_effect",
        intro: { content: "$\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1\u4E14\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u95F4\u7684\u8DDD\u79BB-1" }
      },
      xiangsi: {
        charlotte: true,
        onremove: true,
        trigger: { global: "recoverEnd" },
        filter(event, player) {
          if (!player.getStorage("starcanxi_xiangsi").includes(event.player.group) || event.player === player) {
            return false;
          }
          return game.getGlobalHistory("changeHp", (evt) => evt.getParent().name === "recover" && evt.player === event.player).map((evt) => evt.getParent()).indexOf(event) === 0;
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          await trigger.player.loseHp();
        },
        group: ["starcanxi_remove", "starcanxi_cancel"],
        global: "starcanxi_effect",
        intro: { content: "\u5176\u4ED6$\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u56DE\u590D\u4F53\u529B\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u4E14\u6BCF\u56DE\u5408\u5BF9\u4F60\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\u65E0\u6548" }
      },
      cancel: {
        charlotte: true,
        trigger: { global: "useCard" },
        filter(event, player) {
          if (!event.targets || !event.targets.includes(player) || !player.getStorage("starcanxi_xiangsi").includes(event.player.group) || event.player === player) {
            return false;
          }
          return event.player.getHistory("useCard", (evt) => evt.targets && evt.targets.includes(player)).indexOf(event) === 0;
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.excluded.add(player);
        }
      },
      effect: {
        mod: {
          globalFrom(from, to, distance) {
            if (game.hasPlayer((target) => target.getStorage("starcanxi_wangsheng").includes(from.group))) {
              return distance - 1;
            }
          }
        },
        ai: {
          effect: {
            player(card, player, target) {
              if (get.itemtype(card) !== "card" || !player || !target) {
                return;
              }
              const targets = game.filterPlayer((targetx) => targetx !== player && targetx.getStorage("starcanxi_xiangsi").includes(player.group));
              if (!targets.length) {
                return;
              }
              if (get.tag(card, "recover") && target === player && target.hp > 2) {
                return 0;
              }
              if (get.tag(card, "damage") && targets.includes(target)) {
                return 0.5;
              }
            }
          }
        }
      },
      remove: {
        charlotte: true,
        trigger: { player: "die" },
        forced: true,
        popup: false,
        firstDo: true,
        forceDie: true,
        async content(event, trigger, player) {
          player.removeSkill("starcanxi_wangsheng");
          player.removeSkill("starcanxi_xiangsi");
        }
      }
    }
  },
  starpizhi: {
    audio: 2,
    trigger: { player: "phaseEnd", global: "die" },
    filter(event, player) {
      if (event.name === "phase") {
        return player.hasMark("starpizhi");
      }
      if (!game.hasPlayer((current) => current !== event.player && current.group === event.player.group)) {
        return true;
      }
      if (!player.getStorage("starcanxi_wangsheng").includes(event.player.group) && !player.getStorage("starcanxi_xiangsi").includes(event.player.group)) {
        return false;
      }
      const groups = player.getSkills().filter((skill) => skill.indexOf("starcanxi_") === 0).map((group) => group.slice(10));
      return groups.includes(event.player.group);
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.name === "die") {
        const skills2 = player.getSkills().filter((skill) => skill.indexOf("starcanxi_") === 0 && skill.slice(10) === trigger.player.group);
        player.removeSkill(skills2);
      }
      await player.draw(player.countMark("starpizhi"));
      if (player.isDamaged() && trigger.name === "die") {
        await player.recover();
      }
    },
    intro: { content: "\u5DF2\u5931\u53BB#\u4E2A\u201C\u73BA\u89D2\u201D" },
    ai: { combo: "starcanxi" }
  },
  starzhonggu: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed;
    },
    forced: true,
    zhuSkill: true,
    async content(event, trigger, player) {
      const num = game.roundNumber >= game.countPlayer((current) => current.group === "qun") ? 2 : -1;
      trigger.num += num;
    }
  },
  //星曹仁
  starsujun: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      return player.countCards("h", { type: "basic" }) * 2 === player.countCards("h");
    },
    frequent: true,
    locked: false,
    async content(event, trigger, player) {
      await player.draw(2);
    },
    mod: {
      aiOrder(player, card, num) {
        const delta = player.countCards("h") - 2 * player.countCards("h", { type: "basic" });
        if (Math.abs(delta) !== 1) {
          return;
        }
        if (delta === 1 && get.type(card) !== "basic") {
          return delta + 10;
        }
        if (delta === -1 && get.type(card) === "basic") {
          return delta + 10;
        }
      }
    }
  },
  starlifeng: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      if (!event.filterCard(get.autoViewAs({ name: "sha", storage: { starlifeng: true } }, "unsure"), player, event) && !event.filterCard(get.autoViewAs({ name: "wuxie", storage: { starlifeng: true } }, "unsure"), player, event)) {
        return false;
      }
      return player.hasCard((card) => !player.getStorage("starlifeng_count").includes(get.color(card, player)), "hs");
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        if (event.filterCard(get.autoViewAs({ name: "sha", storage: { starlifeng: true } }, "unsure"), player, event)) {
          list.push(["\u57FA\u672C", "", "sha"]);
        }
        if (event.filterCard(get.autoViewAs({ name: "wuxie", storage: { starlifeng: true } }, "unsure"), player, event)) {
          list.push(["\u9526\u56CA", "", "wuxie"]);
        }
        const dialog = ui.create.dialog("\u783A\u950B", [list, "vcard"]);
        dialog.direct = true;
        return dialog;
      },
      check(button) {
        const player = _status.event.player;
        return _status.event.getParent().type === "phase" ? player.getUseValue({ name: button.link[2] }) : 1;
      },
      backup(links, player) {
        return {
          filterCard(card, player2) {
            return !player2.getStorage("starlifeng_count").includes(get.color(card, player2));
          },
          async precontent(event, trigger, player2) {
            player2.logSkill("starlifeng");
            event.getParent().addCount = false;
          },
          log: false,
          popname: true,
          viewAs: {
            name: links[0][2],
            storage: {
              starlifeng: true
            }
          },
          ai1(card) {
            const player2 = _status.event.player;
            const num = player2.countCards("h") - 2 * player2.countCards("h", { type: "basic" });
            if (player2.hasSkill("starsujin") && Math.abs(num) === 1) {
              if (num === 1 && get.type(card) !== "basic") {
                return 15 - get.value(card);
              }
              if (num === -1 && get.type(card) === "basic") {
                return 15 - get.value(card);
              }
            }
            return 7 - get.value(card);
          }
        };
      },
      prompt(links) {
        return `\u5C06\u4E00\u5F20\u672C\u56DE\u5408\u672A\u4F7F\u7528\u8FC7\u7684\u989C\u8272\u7684\u624B\u724C\u5F53\u505A\u3010${get.translation(links[0][2])}\u3011\u4F7F\u7528`;
      }
    },
    hiddenCard(player, name) {
      if (name === "wuxie") {
        return player.hasCards("hs", (card) => !player.getStorage("starlifeng_count").includes(get.color(card, player)) || _status.connectMode);
      }
    },
    ai: {
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        if (!player.hasCards("hs", (card) => !player.getStorage("starlifeng_count").includes(get.color(card, player)) || _status.connectMode)) {
          return false;
        }
      },
      order: 10,
      result: { player: 1 }
    },
    locked: false,
    mod: {
      cardUsable(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.starlifeng) {
          return Infinity;
        }
      }
    },
    group: "starlifeng_mark",
    subSkill: {
      mark: {
        charlotte: true,
        trigger: { global: "useCard1" },
        filter(event, player) {
          return !player.getStorage("starlifeng_count").includes(get.color(event.card));
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.addTempSkill("starlifeng_count");
          player.markAuto("starlifeng_count", [get.color(trigger.card)]);
        }
      },
      count: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //星孙尚香
  starsaying: {
    audio: 2,
    enable: "chooseToUse",
    hiddenCard(player, name) {
      if (player.getStorage("starsaying").includes(name)) {
        return false;
      }
      if (["shan", "sha"].includes(name)) {
        return player.hasCards("hs", (card) => get.type(card) === "equip" && player.canEquip(card, true));
      }
      if (["tao", "jiu"].includes(name)) {
        return player.hasCards("e");
      }
    },
    filter(event, player) {
      for (const name of ["shan", "sha"]) {
        if (player.getStorage("starsaying").includes(name)) {
          continue;
        }
        if (!player.hasCards("hs", (card) => get.type(card) === "equip" && player.canEquip(card, true))) {
          continue;
        }
        if (event.filterCard({ name, isCard: true }, player, event)) {
          return true;
        }
      }
      for (const name of ["tao", "jiu"]) {
        if (player.getStorage("starsaying").includes(name)) {
          continue;
        }
        if (!player.hasCards("e")) {
          continue;
        }
        if (event.filterCard({ name, isCard: true }, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        for (const name of ["shan", "sha"]) {
          if (player.getStorage("starsaying").includes(name)) {
            continue;
          }
          if (!player.hasCards("hs", (card) => get.type(card) === "equip" && player.canEquip(card, true))) {
            continue;
          }
          if (event.filterCard({ name, isCard: true }, player, event)) {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        for (const name of ["tao", "jiu"]) {
          if (player.getStorage("starsaying").includes(name)) {
            continue;
          }
          if (!player.hasCards("e")) {
            continue;
          }
          if (event.filterCard({ name, isCard: true }, player, event)) {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u98D2\u5F71", [list, "vcard"], "hidden");
      },
      check(button) {
        const player = _status.event.player;
        const card = { name: button.link[2], isCard: true };
        return player.getUseValue(card);
      },
      backup(links, player) {
        return {
          check(card) {
            return 1 / Math.max(0.1, get.value(card));
          },
          filterCard(card) {
            if (["sha", "shan"].includes(links[0][2])) {
              return get.position(card) !== "e" && get.type(card) === "equip" && player.canEquip(card, true);
            }
            return get.position(card) === "e";
          },
          position: "hes",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            suit: "none",
            number: null,
            isCard: true
          },
          popname: true,
          ignoreMod: true,
          async precontent(event, trigger, player2) {
            player2.logSkill("starsaying");
            const card = event.result.cards[0];
            player2.$give(card, player2, false);
            if (["sha", "shan"].includes(event.result.card.name)) {
              await player2.equip(card);
            } else {
              await player2.gain({ cards: [card], animate: "gain2" });
            }
            const viewAs = {
              name: event.result.card.name,
              nature: event.result.card.nature
            };
            event.result.card = viewAs;
            event.result.cards = [];
            if (!player2.storage.starsaying) {
              player2.when({ global: "roundStart" }).step(async () => {
                delete player2.storage.starsaying;
              });
            }
            player2.markAuto("starsaying", viewAs.name);
          }
        };
      },
      prompt(links, player) {
        const str = ["sha", "shan"].includes(links[0][2]) ? "\u4F7F\u7528\u4E00\u5F20\u88C5\u5907\u724C" : "\u83B7\u5F97\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C";
        return `${str}\uFF0C\u89C6\u4E3A\u4F7F\u7528${get.translation(links[0][3] || "")}${get.translation(links[0][2])}`;
      }
    },
    ai: {
      order() {
        const player = _status.event.player;
        const event = _status.event;
        if (event.filterCard({ name: "jiu" }, player, event) && get.effect(player, { name: "jiu" }) > 0) {
          return 6.3;
        }
        return 6.1;
      },
      skillTagFilter(player, tag, arg) {
        const name = tag === "respondSha" ? "sha" : "shan";
        if (player.getStorage("starsaying").includes(name)) {
          return false;
        }
        if (!player.hasCards("hs", (card) => get.type(card) === "equip" && player.canEquip(card, true))) {
          return false;
        }
      },
      result: {
        player: 1
      },
      respondSha: true,
      respondShan: true
    }
  },
  starjiaohao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") && game.hasPlayer((current) => lib.skill.starjiaohao.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target) && player.countCards("e") >= target.countCards("e");
    },
    async content(event, trigger, player) {
      const target = event.target;
      const result = await player.chooseToCompare(target).forResult();
      if (result.winner) {
        const cards = [result.player, result.target].filterInD("d");
        const result2 = await player.chooseControl("cancel2").set("choiceList", ["\u4EE4" + get.translation(result.winner) + "\u83B7\u5F97" + (cards.length ? get.translation(cards) : "\u7A7A\u6C14"), "\u4EE4" + get.translation(result.winner) + "\u4F7F\u7528\u4E00\u5F20\u6740"]).set("ai", function() {
          return _status.event.check;
        }).set(
          "check",
          (function() {
            if (get.attitude(player, result.winner) <= 0) {
              return "cancel2";
            }
            if (!game.hasPlayer((current) => {
              return result.winner.canUse({ name: "sha" }, current, false) && get.effect(current, { name: "sha" }, result.winner, result.winner) > 0;
            }) || !cards.length) {
              return "\u9009\u9879\u4E00";
            }
            let eff1 = result.winner.getUseValue({ name: "sha" }), eff2 = 0;
            for (let card of cards) {
              eff2 += get.value(card, result.winner);
            }
            if (eff1 > eff2 * 2.5) {
              return "\u9009\u9879\u4E8C";
            }
            return "\u9009\u9879\u4E00";
          })()
        ).forResult();
        switch (result2.control) {
          case "\u9009\u9879\u4E8C": {
            const next = result.winner.chooseToUse("\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F", { name: "sha" }).set("filterTarget", function(card, player2, target2) {
              return lib.filter.filterTarget.apply(this, arguments);
            }).set("addCount", false);
            await next;
            break;
          }
          case "\u9009\u9879\u4E00": {
            await result.winner.gain(cards, "gain2");
            break;
          }
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          var hs = player.getCards("h").sort(function(a, b) {
            return b.number - a.number;
          });
          var ts = target.getCards("h").sort(function(a, b) {
            return b.number - a.number;
          });
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (hs[0].number <= ts[0].number) {
            return 2;
          }
          if (player.countCards("h") >= target.countCards("h")) {
            return -10;
          }
          return -1;
        }
      }
    }
  },
  //十周年嵇康
  dcjuexiang: {
    derivation: "dccanyun",
    audio: "juexiang",
    trigger: { player: "die" },
    forced: true,
    locked: false,
    forceDie: true,
    skillAnimation: true,
    animationColor: "water",
    async content(event, trigger, player) {
      if (trigger.source && trigger.source.isIn()) {
        await trigger.source.discard({ cards: trigger.source.getCards("e") });
        await trigger.source.loseHp();
      }
      const result = await player.chooseTarget({
        prompt: "\u7EDD\u54CD\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u3016\u6B8B\u97F5\u3017\uFF1F",
        filterTarget: lib.filter.notMe,
        ai: (target2) => get.attitude(_status.event.player, target2)
      }).set("forceDie", true).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.line(target, "thunder");
      await target.addSkills("dccanyun");
    }
  },
  dccanyun: {
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => lib.skill.dccanyun.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      const list = [player];
      player.getAllHistory("useSkill", (evt) => {
        if (evt.skill === "dccanyun") {
          list.addArray(evt.targets);
        }
      });
      return !list.includes(target) && !ui.selected.targets.length;
    },
    selectTarget: [1, 2],
    targetprompt(target) {
      const pe = _status.event.player.countCards("e", (card) => !ui.selected.cards.includes(card));
      const te = target.countCards("e");
      if (pe > te) {
        return "\u56DE\u590D\u4F53\u529B";
      }
      if (pe === te) {
        return "\u6478\u4E00\u5F20\u724C";
      }
      return "\u5931\u53BB\u4F53\u529B";
    },
    filterCard: true,
    position: "he",
    check(cardx) {
      const player = _status.event.player;
      const number = game.countPlayer((target) => {
        if (player === target) {
          return false;
        }
        const pe = player.countCards("e", (card) => card !== cardx && !ui.selected.cards.includes(card));
        const te = target.countCards("e");
        if (pe > te && target.isDamaged() && get.attitude(player, target) > 2) {
          return true;
        }
        if (pe < te && get.attitude(player, target) < 0) {
          return true;
        }
        return false;
      });
      if (ui.selected.cards.length < number) {
        return 6 - get.value(cardx);
      }
      return 0;
    },
    usable: 1,
    async content(event, trigger, player) {
      const { target } = event;
      const pe = player.countCards("e");
      const te = target.countCards("e");
      if (pe > te) {
        await target.recover();
        return;
      }
      if (pe === te) {
        await target.draw();
        return;
      }
      await target.loseHp();
    },
    async contentAfter(event, trigger, player) {
      if (player.hp === 1) {
        await player.draw();
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          const pe = player.countCards("e");
          const te = target.countCards("e");
          if (pe > te && target.isDamaged()) {
            return 2;
          }
          if (pe === te) {
            return 1;
          }
          if (pe < te) {
            return -2.5;
          }
          return 0;
        }
      }
    }
  },
  //董翓
  dcjiaoxia: {
    mod: {
      cardUsableTarget(card, player, target) {
        if (!player.isPhaseUsing()) {
          return;
        }
        if (card.name === "sha" && !player.getStorage("dcjiaoxia_mark").includes(target)) {
          return true;
        }
      },
      targetInRange(card, player, target) {
        if (!player.isPhaseUsing()) {
          return;
        }
        if (card.name === "sha" && !player.getStorage("dcjiaoxia_mark").includes(target)) {
          return true;
        }
      }
    },
    audio: 2,
    locked: false,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasCards("h");
    },
    check(event, player) {
      return player.hasCards("h", (card) => {
        return game.hasPlayer((target) => {
          const cardx = get.autoViewAs({ name: "sha" }, [card]);
          return player.canUse(cardx, target) && get.effect(target, cardx, player, player) > 0 && (!player.hasUseTarget(card) || player.hasValueTarget(card));
        });
      });
    },
    async content(event, trigger, player) {
      const cards = player.getCards("h");
      player.addTempSkill("dcjiaoxia_viewas", "phaseUseAfter");
      player.addGaintag(cards, "dcjiaoxia_viewas");
    },
    group: "dcjiaoxia_load",
    subSkill: {
      load: {
        charlotte: true,
        trigger: { player: "useCard1" },
        filter(event, player) {
          if (!player.isPhaseUsing()) {
            return false;
          }
          return event.card.name === "sha" && event.targets && event.targets.some((target) => !player.getStorage("dcjiaoxia_mark").includes(target));
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card;
            const name = trigger.card.name;
            if (typeof stat[name] === "number") {
              stat[name]--;
            }
          }
          player.addTempSkill("dcjiaoxia_mark", "phaseUseAfter");
          player.markAuto(
            "dcjiaoxia_mark",
            trigger.targets.filter((target) => !player.getStorage("dcjiaoxia_mark").includes(target))
          );
        }
      },
      mark: {
        charlotte: true,
        onremove: true
      },
      viewas: {
        mod: {
          aiOrder(player, card, num) {
            if (get.itemtype(card) === "card" && card.hasGaintag("dcjiaoxia_viewas")) {
              return num + 1;
            }
          },
          cardname(card, player) {
            if (get.itemtype(card) === "card" && card.hasGaintag("dcjiaoxia_viewas")) {
              return "sha";
            }
          }
        },
        charlotte: true,
        onremove(player) {
          player.removeGaintag("dcjiaoxia_viewas");
        },
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return event.cards && event.cards.length === 1 && player.hasUseTarget(get.copy(event.cards[0])) && player.getHistory("lose", (evt) => {
            if ((evt.relatedEvent || evt.getParent()) !== event) {
              return false;
            }
            for (const i in evt.gaintag_map) {
              if (evt.gaintag_map[i].includes("dcjiaoxia_viewas")) {
                return true;
              }
            }
            return false;
          }).length && player.getHistory("sourceDamage", (evt) => evt.card === event.card).length && player.hasUseTarget(event.cards[0]);
        },
        direct: true,
        async content(event, trigger, player) {
          const card = trigger.cards[0];
          await player.chooseUseTarget({
            card,
            prompt: get.prompt("dcjiaoxia"),
            prompt2: `\u4F7F\u7528${get.translation(card)}`,
            addCount: false,
            logSkill: "dcjiaoxia"
          });
        }
      }
    }
  },
  dchumei: {
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    },
    onChooseToUse(event) {
      if (!game.online && !event.dchumei_num) {
        const player = event.player;
        const evtx = event.getParent("phaseUse");
        event.set(
          "dchumei_num",
          player.getHistory("sourceDamage", (evt) => evt.getParent("phaseUse") === evtx).reduce((sum, evt) => sum + evt.num, 0)
        );
      }
    },
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (typeof event.dchumei_num !== "number") {
        return false;
      }
      return game.hasPlayer((target) => lib.skill.dchumei.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      if (target.getHp() > _status.event.dchumei_num) {
        return false;
      }
      const list = player.getStorage("dchumei_used");
      if (!list.includes("draw")) {
        return true;
      }
      if (!list.includes("give") && target.countCards("he")) {
        return true;
      }
      if (!list.includes("recover") && target.isDamaged()) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const str = get.translation(target);
      const result = await player.chooseButton({
        createDialog: [
          "\u72D0\u9B45\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
          [
            [
              ["draw", `\u4EE4${str}\u6478\u4E00\u5F20\u724C`],
              ["give", `\u4EE4${str}\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C`],
              ["recover", `\u4EE4${str}\u56DE\u590D1\u70B9\u4F53\u529B`]
            ].filter((list) => {
              if (player.getStorage("dchumei_used").includes(list[0])) {
                return false;
              }
              if (list[0] === "give" && !target.countCards("he")) {
                return false;
              }
              if (list[0] === "recover" && target.isHealthy()) {
                return false;
              }
              return true;
            }),
            "textbutton"
          ]
        ],
        forced: true,
        filterButton: (button) => {
          const { player: player2, target: target2 } = get.event();
          if (player2.getStorage("dchumei_used").includes(button.link)) {
            return false;
          }
          if (button.link === "give" && !target2.countCards("he")) {
            return false;
          }
          if (button.link === "recover" && target2.isHealthy()) {
            return false;
          }
          return true;
        },
        ai: (button) => {
          const current = _status.event.player;
          const target2 = _status.event.target;
          switch (button.link) {
            case "draw": {
              return get.effect(target2, { name: "draw" }, current, current);
            }
            case "give": {
              return get.effect(target2, { name: "shunshou_copy2" }, current, current);
            }
            case "recover": {
              return get.recoverEffect(target2, current, current);
            }
          }
          return 0;
        }
      }).set("target", target).forResult();
      if (!result.bool) {
        return;
      }
      player.addTempSkill("dchumei_used", "phaseUseAfter");
      player.markAuto("dchumei_used", result.links);
      switch (result.links[0]) {
        case "draw": {
          await target.draw();
          return;
        }
        case "recover": {
          await target.recover();
          return;
        }
      }
      const giveResult = await target.chooseCard({
        prompt: `\u72D0\u9B45\uFF1A\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`,
        position: "he",
        forced: true
      }).forResult();
      if (!giveResult.bool) {
        return;
      }
      await player.gain({ cards: giveResult.cards, source: target, animate: "giveAuto" });
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          const list = player.getStorage("dchumei_used");
          if (!list.includes("draw")) {
            return 1;
          }
          if (!list.includes("give")) {
            return -1;
          }
          if (!list.includes("recover")) {
            return 1;
          }
        }
      }
    }
  },
  //魏关羽
  dcdanji: {
    audio: "danji",
    skillAnimation: true,
    animationColor: "water",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    derivation: ["mashu", "dcnuchen"],
    filter(event, player) {
      return player.countCards("hej") > player.getHp();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      const num = player.maxHp - player.hp;
      if (num) {
        await player.recover(num);
        await player.draw(num);
      }
      await player.addSkills(["mashu", "dcnuchen"]);
    },
    ai: {
      maixie: true,
      skillTagFilter: (player, tag, arg) => {
        if (tag === "maixie") {
          return player.hp >= 2 && !player.storage.dcdanji && !player.hasSkill("dcnuchen") && player.countCards("h") === player.hp;
        }
      },
      effect: {
        target: (card, player, target) => {
          let hs = target.countCards("h");
          if (target.hp < 3 || target.storage.dcdanji || target.hasSkill("dcnuchen") || hs > target.hp + 1) {
            return;
          }
          if (get.tag(card, "draw")) {
            return 1.6;
          }
          if (get.tag(card, "lose") || get.tag(card, "discard")) {
            return [1, -0.8];
          }
          if (hs === target.hp && get.tag(card, "damage")) {
            return [1, target.hp / 3];
          }
          if (hs > target.hp && target.hp > 3 && (card.name === "shan" || card.name === "wuxie")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  dcnuchen: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target.hasCards("h") && target !== player;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const { target } = event;
      const result = await player.choosePlayerCard({
        target,
        forced: true,
        position: "h"
      }).forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const card = result.cards[0];
      await player.showCards(card, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u6012\u55D4\u3011`);
      const suit = get.suit(card);
      const str = get.translation(suit);
      const num = (() => {
        const eff = get.damageEffect(target, player, player);
        if (eff <= 0) {
          return 0;
        }
        if (get.attitude(player, target) > 0) {
          return 1;
        }
        const cards2 = target.getCards("h", { suit });
        if (cards2.length > 2 || get.value(cards2) >= 6) {
          return 0;
        }
        if (!player.hasSkillTag("jueqing", false, target) && target.hasSkillTag("filterDamage", null, { player })) {
          return 1;
        }
        return Infinity;
      })();
      const result2 = await player.chooseToDiscard({
        prompt: `\u6012\u55D4\uFF1A\u662F\u5426\u5F03\u7F6E\u81F3\u5C11\u4E00\u5F20${str}\u724C\uFF1F`,
        prompt2: `\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u5BF9\u5176\u9020\u6210\u7B49\u91CF\u4F24\u5BB3\uFF1B\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\uFF0C\u83B7\u5F97\u5176\u6240\u6709${str}\u624B\u724C`,
        position: "he",
        filterCard: { suit },
        selectCard: [1, Infinity],
        allowChooseAll: true,
        ai: (card2) => {
          if (ui.selected.cards.length >= _status.event.num) {
            return 0;
          }
          return 6 - get.value(card2);
        }
      }).set("num", num).forResult();
      if (result2.bool && ((_b = result2.cards) == null ? void 0 : _b.length)) {
        await target.damage({ num: result2.cards.length, nocard: true });
        return;
      }
      const cards = target.getCards("h", { suit });
      if (cards.length) {
        await player.gain({ cards, source: target, animate: "giveAuto", bySelf: true });
      }
    },
    ai: {
      expose: 0.4,
      order: 10,
      result: {
        target(player, target) {
          return -Math.sqrt(target.countCards("h"));
        }
      }
    }
  },
  //孟达
  dclibang: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    position: "he",
    filter(event, player) {
      return player.hasCard((card) => lib.filter.cardDiscardable(card, player, "dclibang"), "he") && game.countPlayer((current) => current !== player) >= 2;
    },
    filterTarget(card, player, target) {
      return target !== player;
    },
    selectTarget: 2,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      var _a;
      const { targets } = event;
      event.cardsx = [];
      targets.sortBySeat();
      for (const current of targets) {
        if (!current.hasCards("he")) {
          continue;
        }
        const result = await player.gainPlayerCard({
          target: current,
          position: "he",
          forced: true,
          visibleMove: true
        }).forResult();
        if (result.bool && ((_a = result.cards) == null ? void 0 : _a.length)) {
          event.cardsx.push(result.cards[0]);
        }
      }
      await player.judge().set("callback", lib.skill.dclibang.contentx);
    },
    async contentx(event, trigger, player) {
      const { card, color } = event.judgeResult;
      const parent = event.getParent(2);
      if (parent.cardsx.some((cardx) => get.color(cardx) === color)) {
        if (get.position(card, true) === "o") {
          await player.gain({
            cards: [card],
            animate: "gain2"
          });
        }
        const targets = parent.targets.filter((target) => player.canUse("sha", target));
        if (!targets.length) {
          return;
        }
        const result2 = await player.chooseTarget({
          prompt: "\u5229\u508D\uFF1A\u89C6\u4E3A\u5BF9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011",
          forced: true,
          filterTarget: (card2, player2, target) => _status.event.targets.includes(target),
          ai: (target) => get.effect(target, { name: "sha" }, player, player)
        }).set("targets", targets).forResult();
        if (result2.bool) {
          await player.useCard({
            card: { name: "sha", isCard: true },
            targets: [result2.targets[0]],
            addCount: false
          });
        }
        return;
      }
      const result = await player.chooseCardTarget({
        filterCard(card2) {
          return get.itemtype(card2) === "card";
        },
        filterTarget(card2, player2, target) {
          return _status.event.targets.includes(target);
        },
        selectCard: 2,
        targets: parent.targets,
        position: "he",
        prompt: "\u4EA4\u7ED9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u4E24\u5F20\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B",
        ai1(card2) {
          return 1;
        },
        ai2(target) {
          const player2 = _status.event.player;
          const card2 = ui.selected.cards[0];
          const val = get.value(card2, target);
          if (val > 0) {
            return get.attitude(player2, target) * 2;
          }
          return (val - 2) * get.attitude(player2, target);
        }
      }).forResult();
      if (result.bool) {
        await player.give(result.cards, result.targets[0]);
        return;
      }
      await player.loseHp();
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          if (get.attitude(player, target) > 0 && ui.selected.targets.length) {
            return 0.1;
          }
          return -1;
        }
      }
    }
  },
  dcwujie: {
    audio: 2,
    trigger: {
      player: "dieBefore"
    },
    forced: true,
    forceDie: true,
    logTarget: "source",
    filter(event, player) {
      var _a;
      return get.mode() == "identity" && ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source != player;
    },
    async content(event, trigger, player) {
      trigger.set("noDieAfter2", true);
    },
    group: "dcwujie_inf",
    subSkill: {
      inf: {
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          if (get.color(event.card) == "none" && event.addCount !== false) {
            return true;
          }
          return false;
        },
        async content(event, trigger, player) {
          trigger.addCount = false;
          const stat = player.getStat().card;
          const name = trigger.card.name;
          if (typeof stat[name] == "number") {
            stat[name]--;
          }
        }
      }
    },
    mod: {
      targetInRange(card, player) {
        const color = get.color(card);
        if (color === "none" || color === "unsure") {
          return true;
        }
      },
      cardUsable(card) {
        const color = get.color(card);
        if (color === "none" || color === "unsure") {
          return Infinity;
        }
      }
    }
  },
  //关宁
  dcxiuwen: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      return !player.getStorage("dcxiuwen").includes(event.card.name);
    },
    frequent: true,
    async content(event, trigger, player) {
      player.markAuto("dcxiuwen", [trigger.card.name]);
      await player.draw();
    },
    intro: { content: "\u5DF2\u4F7F\u7528\uFF1A$" }
  },
  oldlongsong: {
    audio: "dclongsong",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasCards("h");
    },
    getSkills(target, player, trigger) {
      return target.getSkills(null, false).filter((skill) => {
        const skills2 = game.expandSkills([skill]);
        return skills2.some((skillx) => {
          const info = get.info(skillx);
          if (!info || !info.enable || info.usable && !(info.usable >= 1)) {
            return false;
          }
          if (info.enable !== "phaseUse" && (!Array.isArray(info.enable) || !info.enable.includes("phaseUse"))) {
            return false;
          }
          if (info.viewAs && info.usable && info.usable !== 1) {
            return false;
          }
          if (info.juexingji || info.hiddenSkill || info.charlotte || info.limited || info.dutySkill) {
            return false;
          }
          if ((!info.usable || info.usable > 1) && info.filter) {
            let bool1;
            let bool2;
            let bool3;
            try {
              bool1 = info.filter(trigger, player);
              const num = player.getStat().skill[skillx];
              player.getStat().skill[skillx] = 1;
              bool2 = info.filter(trigger, player);
              if (!num) {
                delete player.getStat().skill[skillx];
              } else {
                player.getStat().skill[skillx] = num;
              }
              bool3 = !(bool1 && !bool2);
            } catch (e) {
              console.trace(e);
            }
            if (!bool1 && !bool2 && get.skillInfoTranslation(skill, player).indexOf("\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21") === -1) {
              return false;
            }
            if ((bool1 || bool2) && bool3) {
              return false;
            }
          }
          return true;
        });
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard: true,
        selectCard: 1,
        filterTarget(card, player2, target) {
          return player2 !== target;
        },
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          const trigger2 = _status.event.getTrigger();
          const player2 = _status.event.player;
          return lib.skill.oldlongsong.getSkills(target, player2, trigger2).length * 3 + att / 3;
        },
        prompt: get.prompt2(event.skill)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.line(target, "green");
      await player.give(event.cards, target);
      const skills2 = lib.skill.oldlongsong.getSkills(target, player, trigger);
      if (!skills2.length) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      target.disableSkill("oldlongsong_back", skills2);
      target.markAuto("oldlongsong_back", skills2);
      target.addTempSkill("oldlongsong_back", ["phaseUseAfter", "phaseAfter"]);
      const skillNames = skills2.map((skill) => `\u3010${get.translation(skill)}\u3011`).join("\u3001");
      game.log(target, "\u7684\u6280\u80FD", `#g${skillNames}`, "\u5931\u6548\u4E86");
      for (const skill of skills2) {
        player.addTempSkills(skill, ["phaseUseAfter", "phaseAfter"]);
      }
    },
    ai: { expose: 0.2 },
    subSkill: {
      back: {
        charlotte: true,
        onremove(player, skill) {
          const skills2 = player.getStorage("oldlongsong_back");
          for (const key of skills2) {
            game.log(player, "\u6062\u590D\u4E86\u6280\u80FD", `#g\u3010${get.translation(key)}\u3011`);
            delete player.storage[key];
          }
          player.enableSkill(skill);
          player.popup(skills2, "thunder");
        }
      }
    }
  },
  dclongsong: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasCards("h");
    },
    getSkills(target, skills2) {
      return (target && !skills2 ? target.getSkills(null, false) : skills2).filter((skill) => {
        const description = get.skillInfoTranslation(skill, target);
        if (description.indexOf("\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5") !== -1) {
          return true;
        }
        const expandedSkills = game.expandSkills([skill]);
        return expandedSkills.some((skillx) => {
          const info = get.info(skillx);
          if (!info || !info.enable) {
            return false;
          }
          if (info.enable !== "phaseUse" && info.enable !== "chooseToUse" && (!Array.isArray(info.enable) || !info.enable.includes("phaseUse") && !info.enable.includes("chooseToUse"))) {
            return false;
          }
          if (info.juexingji || info.hiddenSkill || info.charlotte || info.limited || info.dutySkill) {
            return false;
          }
          if (info.ai && info.ai.notemp) {
            return false;
          }
          return true;
        });
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard: { color: "red" },
        selectCard: 1,
        position: "he",
        filterTarget(card, player2, target) {
          return player2 !== target;
        },
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          return lib.skill.dclongsong.getSkills(target).length * 2 + att / 2.5;
        },
        prompt: get.prompt2(event.skill)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.line(target, "green");
      await player.give(event.cards, target);
      const skills2 = lib.skill.dclongsong.getSkills(target);
      if (!skills2.length) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      target.disableSkill("dclongsong_back", skills2);
      target.markAuto("dclongsong_back", skills2);
      player.addTempSkill("dclongsong_remove", ["phaseUseAfter", "phaseAfter"]);
      player.markAuto("dclongsong_remove", skills2);
      target.addTempSkill("dclongsong_back", ["phaseUseAfter", "phaseAfter"]);
      const skillNames = skills2.map((skill) => `\u3010${get.translation(skill)}\u3011`).join("\u3001");
      game.log(target, "\u7684\u6280\u80FD", `#g${skillNames}`, "\u5931\u6548\u4E86");
      for (const skill of skills2) {
        player.addTempSkills(skill, ["phaseUseAfter", "phaseAfter"]);
      }
    },
    ai: { expose: 0.2 },
    subSkill: {
      back: {
        charlotte: true,
        onremove(player, skill) {
          const skills2 = player.getStorage("dclongsong_back");
          for (const key of skills2) {
            game.log(player, "\u6062\u590D\u4E86\u6280\u80FD", `#g\u3010${get.translation(key)}\u3011`);
          }
          player.enableSkill(skill);
          player.popup(skills2, "thunder");
        }
      },
      remove: {
        trigger: { player: ["useSkill", "logSkillBegin"] },
        forced: true,
        charlotte: true,
        popup: false,
        onremove: true,
        filter(event, player) {
          const skill = get.sourceSkillFor(event);
          return player.getStorage("dclongsong_remove").includes(skill) && !player.getStockSkills(false, true).includes(skill);
        },
        async content(event, trigger, player) {
          const skill = get.sourceSkillFor(trigger);
          await player.removeSkills(skill);
          player.unmarkAuto("dclongsong_remove", [skill]);
        }
      }
    }
  },
  longsong: {
    audio: "dclongsong",
    trigger: { player: "phaseUseBegin" },
    getSkills(skills2, len) {
      skills2 = skills2.filter((skill) => {
        let str = get.skillInfoTranslation(skill, get.event().player);
        if (str.indexOf("\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5916") != -1) {
          return false;
        }
        if (str.indexOf("\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5") != -1) {
          return true;
        }
        let ss = game.expandSkills([skill]);
        if (ss.some((skillx) => {
          let info = get.info(skillx);
          if (!info || !info.enable) {
            return false;
          }
          if (info.enable != "phaseUse" && info.enable != "chooseToUse" && (!Array.isArray(info.enable) || !info.enable.includes("phaseUse") && !info.enable.includes("chooseToUse"))) {
            return false;
          }
          if (info.juexingji || info.hiddenSkill || info.charlotte || info.limited || info.dutySkill) {
            return false;
          }
          if (info.ai && info.ai.notemp) {
            return false;
          }
          return true;
        })) {
          return true;
        }
        return false;
      });
      if (len && !skills2.length) {
        if (!_status.characterlist) {
          game.initCharacterList();
        }
        let allList = _status.characterlist.slice(0);
        allList.randomSort();
        for (const name of allList) {
          const curSkills = lib.character[name][3];
          const filteredSkills = lib.skill.longsong.getSkills(curSkills);
          if (filteredSkills.length > 0) {
            return filteredSkills.randomGets(1);
          }
        }
      }
      return skills2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          if (target === player2) {
            return false;
          }
          const skills2 = lib.skill.longsong.getSkills(target.getSkills(null, false)).map((skill) => get.translation(skill));
          if (skills2.length) {
            target.prompt(skills2.join("<br>"));
          }
          return true;
        },
        filterCard: { color: "red" },
        selectCard: [0, 1],
        ai1(card) {
          const ai2 = get.event().ai2;
          if (game.hasPlayer((current) => {
            return ai2(current) > 0;
          })) {
            return -1 - get.value(card);
          }
          return 6 - get.value(card);
        },
        ai2(target) {
          const player2 = get.event().player, att = get.attitude(player2, target);
          if (att > 0 && !target.hasGainableCards(player2, "he")) {
            return 0;
          }
          return lib.skill.longsong.getSkills(target.getSkills(null, false)).length + (att > 0 ? 0 : Math.max(0, get.effect(target, { name: "shunshou_copy2" }, player2, player2)));
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], cards = event.cards, gainableCards = target.getGainableCards(player, "he").filter((card) => get.color(card) == "red");
      if (cards) {
        await player.give(cards, target);
      } else {
        if (gainableCards.length) {
          await player.gain(gainableCards.randomGet(), target, "giveAuto", "bySelf");
        } else {
          player.popup("\u676F\u5177");
          player.chat("\u65E0\u724C\u53EF\u5F97\uFF1F\uFF01");
          game.log("\u4F46\u662F", target, "\u6CA1\u6709\u7EA2\u8272\u724C\u53EF\u88AB" + get.translation(player) + "\u83B7\u5F97\uFF01");
        }
      }
      let skills2 = lib.skill.longsong.getSkills(target.getSkills(null, false), true);
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      if (!skills2.length) {
        return;
      }
      let skill;
      if (skills2.length == 1) {
        skill = skills2[0];
      } else {
        skill = (await player.chooseControl(skills2).set(
          "choiceList",
          skills2.map((i) => {
            return '<div class="skill">' + (lib.translate[i + "_ab"] || lib.translate[i]) + "</div><div>" + get.skillInfoTranslation(i, player, false) + "</div>";
          })
        ).set("displayIndex", false).set("prompt", "\u9F99\u8BF5\uFF1A\u8BF7\u9009\u62E9\u4F60\u8981\u83B7\u5F97\u7684\u6280\u80FD").set("ai", () => {
          var list = _status.event.controls.slice();
          return list.sort((a, b) => {
            return get.skillRank(b, "in") - get.skillRank(a, "in");
          })[0];
        }).forResult()).control;
      }
      player.addTempSkill("dclongsong_remove", ["phaseUseAfter", "phaseAfter"]);
      player.markAuto("dclongsong_remove", [skill]);
      await player.addTempSkills(skill, ["phaseUseAfter", "phaseAfter"]);
    }
  },
  //伏完
  dcmoukui: {
    audio: "moukui",
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      var _a;
      return ((_a = event.card) == null ? void 0 : _a.name) == "sha" && event.isFirstTarget;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseButton([
        get.prompt(event.skill),
        [
          [
            ["draw", "\u6478\u4E00\u5F20\u724C"],
            ["discard", "\u5F03\u7F6E" + (trigger.targets.length == 1 ? get.translation(trigger.targets[0]) : "\u4E00\u540D\u76EE\u6807\u89D2\u8272") + "\u7684\u4E00\u5F20\u724C"]
          ],
          "textbutton"
        ]
      ]).set("filterButton", (button) => {
        const player2 = get.player();
        if (button.link == "discard" && _status.event.getTrigger().targets.every((target) => {
          return !target.hasDiscardableCards(player2, "he");
        })) {
          return false;
        }
        return true;
      }).set("ai", (button) => {
        const player2 = get.player();
        if (button.link == "discard" && _status.event.getTrigger().targets.every((target) => {
          return get.effect(target, { name: "guohe_copy2" }, player2, player2) <= 0;
        })) {
          return 0;
        }
        return 1;
      }).set("selectButton", [1, 2]).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        cost_data: result == null ? void 0 : result.links
      };
    },
    async content(event, trigger, player) {
      const choices = event.cost_data;
      if (choices.includes("draw")) {
        game.log(player, "\u9009\u62E9\u4E86", "#y\u9009\u9879\u4E00");
        await player.draw();
      }
      if (choices.includes("discard")) {
        game.log(player, "\u9009\u62E9\u4E86", "#y\u9009\u9879\u4E8C");
        const targets = trigger.targets.filter((current) => current.hasDiscardableCards(player, "he"));
        if (!targets.length) {
          return;
        }
        const reult = targets.length == 1 ? { bool: true, targets } : await player.chooseTarget("\u8C0B\u6E83\uFF1A\u5F03\u7F6E\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u724C", true, (card, player2, target) => {
          var _a;
          return (_a = get.event().targets) == null ? void 0 : _a.includes(target);
        }).set("targets", targets).set("ai", (target) => {
          const player2 = get.player();
          return get.effect(target, { name: "guohe_copy2" }, player2, player2);
        }).forResult();
        if (reult == null ? void 0 : reult.bool) {
          const target = reult.targets[0];
          await player.discardPlayerCard(target, true, "he").set("boolline", true);
          if (choices.includes("draw")) {
            player.addTempSkill(event.name + "_conseq");
            player.markAuto(event.name + "_conseq", [[trigger.card, target]]);
          }
        }
      }
    },
    subSkill: {
      conseq: {
        charlotte: true,
        onremove: true,
        trigger: { global: ["shaMiss", "useCardToExcluded", "eventNeutralized", "shaCancelled"] },
        filter(event, player) {
          if (!event.card) {
            return false;
          }
          if (!player.getStorage("dcmoukui_conseq").some(([card, target]) => event.card == card && (target == null ? void 0 : target.isIn()))) {
            return false;
          }
          return true;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          let list = player.getStorage(event.name).filter(([card, target]) => trigger.card == card);
          player.unmarkAuto(event.name, list);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
          list = list.filter(([card, target]) => target == null ? void 0 : target.isIn()).map((item) => item[1]);
          for (const target of list.sortBySeat()) {
            if (!target.isIn()) {
              continue;
            }
            await game.delayx();
            await target.discardPlayerCard(player, true, "he").set("boolline", true);
          }
        }
      }
    }
  },
  //孙桓
  dcniji: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return get.type(event.card) !== "equip";
    },
    frequent: true,
    group: "dcniji_discard",
    async content(event, trigger, player) {
      const next = player.draw();
      const evt = trigger.getParent("dcniji_discard");
      if (!evt || evt.player !== player) {
        next.gaintag = ["dcniji"];
      }
      player.addTempSkill("dcniji_clear");
      await next;
    },
    subSkill: {
      clear: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("dcniji");
        }
      },
      discard: {
        audio: "dcniji",
        trigger: { global: "phaseJieshuBegin" },
        filter(event, player) {
          return player.hasCard((card) => card.hasGaintag("dcniji"), "h");
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const cards = player.getCards("h", (card) => card.hasGaintag("dcniji") && lib.filter.cardDiscardable(card, player, "dcniji"));
          if (cards.some((card) => player.hasUseTarget(card))) {
            const result = await player.chooseToUse({
              prompt: "\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u201C\u9006\u51FB\u201D\u724C\uFF1F",
              filterCard(card, player2) {
                if (![card].concat(card.cards || []).some((current) => get.itemtype(current) === "card" && current.hasGaintag("dcniji"))) {
                  return false;
                }
                return lib.filter.filterCard.apply(this, arguments);
              },
              ai1(card) {
                return get.player().getUseValue(card);
              }
            }).forResult();
            if (result.bool) {
              await game.delayex();
            }
          }
          const remainingCards = cards.filter((card) => get.owner(card) === player && get.position(card) === "h" && lib.filter.cardDiscardable(card, player, "dcniji"));
          if (remainingCards.length) {
            await player.discard({ cards: remainingCards });
          }
        }
      }
    }
  },
  //孙狼
  dctingxian: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    usable: 1,
    filter(event, player) {
      var _a;
      return event.card.name === "sha" && ((_a = event.getParent()) == null ? void 0 : _a.triggeredTargets3.length) === event.targets.length;
    },
    async content(event, trigger, player) {
      var _a;
      const num = player.countCards("e") + 1;
      await player.draw(num);
      const maxTargets = Math.min(trigger.targets.length, num);
      const result = await player.chooseTarget({
        prompt: `\u94E4\u9669\uFF1A\u662F\u5426\u4EE4\u6B64\u6740\u5BF9\u5176\u4E2D\u81F3\u591A${get.cnNumber(maxTargets)}\u4E2A\u76EE\u6807\u65E0\u6548\uFF1F`,
        selectTarget: [1, maxTargets],
        filterTarget: (card, player2, target) => _status.event.getTrigger().targets.includes(target),
        ai: (target) => 1 - get.effect(target, _status.event.getTrigger().card, _status.event.player, _status.event.player)
      }).forResult();
      if (!result.bool) {
        return;
      }
      player.line(result.targets);
      (_a = trigger.getParent()) == null ? void 0 : _a.excluded.addArray(result.targets);
    }
  },
  dcbenshi: {
    audio: 2,
    forced: true,
    trigger: { player: "useCard1" },
    filter(event, player) {
      if (event.card.name !== "sha") {
        return false;
      }
      const card = event.card;
      const info = get.info(card);
      const select = get.copy(info.selectTarget);
      let range;
      if (select === void 0) {
        if (info.filterTarget === void 0) {
          return false;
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
      return range[1] === -1;
    },
    async content(event, trigger, player) {
    },
    mod: {
      attackRange(player, num) {
        return num + 1;
      },
      selectTarget(card, player, range) {
        if (card.name === "sha") {
          range[0] = -1;
          range[1] = -1;
        }
      }
    }
  },
  //是仪
  dccuichuan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    filterCard: true,
    derivation: "dczuojian",
    filter(event, player) {
      return player.hasCards("h");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const num = target.countCards("e");
      const subtypes = [];
      for (let i = 1; i < 7; i++) {
        if (target.hasEmptySlot(i)) {
          subtypes.push(`equip${i}`);
        }
      }
      subtypes.randomSort();
      for (const subtype of subtypes) {
        const card = get.cardPile2((card2) => get.subtype(card2) === subtype, "random");
        if (!card || !target.canUse(card, target)) {
          continue;
        }
        await target.chooseUseTarget({ card, forced: true, nopopup: true });
        break;
      }
      const numx = target.countCards("e");
      if (numx > 0) {
        await player.draw(numx);
      }
      await game.delayx();
      if (target.countCards("e") !== 4 || num === 4) {
        return;
      }
      player.trySkillAnimate("dccuichuan_animate", "dccuichuan_animate", player.checkShow("dccuichuan"));
      await player.changeSkills(["dczuojian"], ["dccuichuan"]);
      target.insertPhase();
      await game.delayx();
    },
    subSkill: {
      animate: {
        audio: "dccuichuan",
        skillAnimation: true,
        animationColor: "wood"
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          if (target.countCards("e") === 3) {
            return 2;
          }
          return 1;
        },
        player(player, target) {
          if (target.countCards("e") === 3) {
            return 0.5;
          }
          return target.countCards("e") + 1;
        }
      }
    }
  },
  dczhengxu: {
    audio: 2,
    group: ["dczhengxu_lose", "dczhengxu_damage"],
    subSkill: {
      lose: {
        audio: "dczhengxu",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        prompt2(event, player) {
          return `\u5F53\u4F60\u5931\u53BB\u724C\u540E\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u6478\u7B49\u91CF\u7684\u724C\uFF08${get.cnNumber(event.getl(player).cards2.length)}\u5F20\uFF09`;
        },
        check: () => true,
        filter(event, player) {
          if (event.name === "gain" && event.player === player) {
            return false;
          }
          if (!player.getHistory("damage").length || player.hasHistory("useSkill", (evt2) => evt2.skill === "dczhengxu_lose")) {
            return false;
          }
          const evt = event.getl(player);
          return evt && evt.cards2 && evt.cards2.length > 0;
        },
        async content(event, trigger, player) {
          await player.draw(trigger.getl(player).cards2.length);
        },
        ai: {
          effect: {
            target: (card, player, target) => {
              if ((get.tag(card, "lose") || get.tag(card, "discard")) && target.getHistory("damage").length && !target.hasHistory("useSkill", (evt) => evt.skill === "dczhengxu_lose")) {
                return [1, 1];
              }
            }
          }
        }
      },
      damage: {
        audio: "dczhengxu",
        trigger: {
          player: "damageBegin4"
        },
        prompt2: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u724C\uFF0C\u4F60\u53EF\u4EE5\u9632\u6B62\u4E4B",
        check: () => true,
        filter(event, player) {
          return player.hasHistory("lose", (evt) => evt.cards2 && evt.cards2.length) && !player.hasHistory("useSkill", (evt) => evt.skill === "dczhengxu_damage");
        },
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          effect: {
            target: (card, player, target) => {
              if (player.hasSkillTag("jueqing", false, target) || !get.tag(card, "damage")) {
                return;
              }
              if (target.hasHistory("useSkill", (evt) => evt.skill === "dczhengxu_damage") || !target.hasHistory("lose", (evt) => evt.cards2 && evt.cards2.length)) {
                return;
              }
              if (get.attitude(player, target) >= 0) {
                return "zeroplayertarget";
              }
              let num = 0;
              let shas = player.getCardUsable("sha");
              const hs = player.getCards("hs", (i) => {
                if (i === card || card.cards && card.cards.includes(i) || !get.tag(i, "damage") || !player.canUse(i, target)) {
                  return false;
                }
                if (get.name(i) === "sha") {
                  num++;
                  return false;
                }
                return true;
              });
              if (card.name === "sha") {
                shas--;
              }
              num = Math.min(num, shas);
              num += hs.length;
              if (!num) {
                return "zeroplayertarget";
              }
              num = 1 - 2 / 3 / num;
              return [num, 0, num, 0];
            }
          }
        }
      }
    }
  },
  dczuojian: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return player.getHistory("useCard", (evt) => {
        const phaseUseEvent = evt.getParent("phaseUse");
        return phaseUseEvent === event;
      }).length >= player.hp;
    },
    async cost(event, trigger, player) {
      const choices = [];
      const choiceList = ["\u4EE4\u88C5\u5907\u533A\u724C\u6570\u591A\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C", "\u4EE4\u88C5\u5907\u533A\u724C\u6570\u5C11\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u5F03\u7F6E\u4E00\u5F20\u624B\u724C"];
      const num = player.countCards("e");
      const drawTargets = [];
      const discardTargets = [];
      let drawEffect = 0;
      let discardEffect = 0;
      for (const target of game.filterPlayer()) {
        if (target.countCards("e") > num) {
          drawTargets.push(target);
          drawEffect += get.attitude(player, target);
        }
        if (target.countCards("e") < num) {
          discardTargets.push(target);
          discardEffect -= get.attitude(player, target);
        }
      }
      if (drawTargets.length) {
        choices.push("\u9009\u9879\u4E00");
        choiceList[0] += `\uFF08${get.translation(drawTargets)}\uFF09`;
      } else {
        choiceList[0] = `<span style="opacity:0.5; ">${choiceList[0]}</span>`;
      }
      if (discardTargets.length) {
        choices.push("\u9009\u9879\u4E8C");
        choiceList[1] += `\uFF08${get.translation(discardTargets)}\uFF09`;
      } else {
        choiceList[1] = `<span style="opacity:0.5; ">${choiceList[1]}</span>`;
      }
      if (!choices.length) {
        event.result = { bool: false };
        return;
      }
      const result = await player.chooseControl({
        controls: [...choices, "cancel2"],
        prompt: get.prompt("dczuojian"),
        choiceList,
        ai: () => {
          const controls = _status.event.controls;
          const choice = _status.event.choice;
          if (!controls.includes("\u9009\u9879\u4E00") || controls.includes("\u9009\u9879\u4E8C") && choice === 1) {
            return "\u9009\u9879\u4E8C";
          }
          return "\u9009\u9879\u4E00";
        }
      }).set("choice", drawEffect <= 0 && discardEffect <= 0 ? "cancel2" : drawEffect > -discardEffect ? 0 : 1).forResult();
      const targets = result.control === "\u9009\u9879\u4E00" ? drawTargets : result.control === "\u9009\u9879\u4E8C" ? discardTargets : [];
      event.result = {
        bool: targets.length > 0,
        targets,
        cost_data: result.control
      };
    },
    async content(event, trigger, player) {
      if (event.cost_data === "\u9009\u9879\u4E00") {
        await game.asyncDraw(event.targets, 1);
      } else {
        for (const target of event.targets) {
          await player.discardPlayerCard({
            target,
            position: "h",
            forced: true
          });
        }
      }
    }
  },
  //胡金定
  dcdeshi: {
    audio: 2,
    trigger: { player: "damageBegin4" },
    forced: true,
    filter(event, player) {
      return player.isDamaged() && event.card && event.card.name === "sha";
    },
    async content(event, trigger, player) {
      trigger.cancel();
      for (const func of ["discardPile", "cardPile2"]) {
        const card = get[func]((card2) => card2.name === "sha");
        if (card) {
          await player.gain({
            cards: [card],
            animate: "gain2"
          });
          break;
        }
      }
      await player.loseMaxHp();
    },
    ai: {
      halfneg: true,
      filterDamage: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        return ((_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.name) === "sha";
      }
    }
  },
  dcwuyuan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("h", "sha");
    },
    filterCard: { name: "sha" },
    filterTarget: lib.filter.notMe,
    check(card) {
      const player = _status.event.player;
      if (get.color(card) === "red" && game.hasPlayer((current) => current !== player && current.isDamaged() && get.attitude(player, current) > 2)) {
        return 2;
      }
      if (get.natureList(card).length) {
        return 1.5;
      }
      return 1;
    },
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const cards = event.cards;
      const target = event.target;
      await player.give(cards, target, true);
      await player.recover();
      let num = 1;
      if (get.natureList(cards[0]).length) {
        num++;
      }
      await player.draw({ nodelay: true });
      await target.draw(num);
      if (get.color(cards[0]) === "red") {
        await target.recover();
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          return player.isDamaged() ? 1 : 0;
        },
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 1;
          }
          let num = 1;
          if (get.natureList(ui.selected.cards[0]).length) {
            num++;
          }
          if (target.hasSkillTag("nogain")) {
            num = 0;
          }
          if (get.color(ui.selected.cards[0]) === "red") {
            return num + 2;
          }
          return num + 1;
        }
      }
    }
  },
  //李异谢旌
  dcdouzhen: {
    audio: 2,
    trigger: {
      player: ["useCard", "respond"]
    },
    forced: true,
    zhuanhuanji: "number",
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage, player) {
        let str = `<li>\u5DF2\u8F6C\u6362\u8FC7${get.cnNumber(storage || 0)}\u6B21\u3002<li>\u4F60\u7684\u56DE\u5408\u5185\uFF0C`;
        str += player.countMark("dcdouzhen") % 2 ? "\u4F60\u7684\u7EA2\u8272\u57FA\u672C\u724C\u5747\u89C6\u4E3A\u666E\u3010\u6740\u3011\u4E14\u65E0\u6B21\u6570\u9650\u5236\u3002" : "\u4F60\u7684\u9ED1\u8272\u57FA\u672C\u724C\u5747\u89C6\u4E3A\u3010\u51B3\u6597\u3011\u4E14\u4F7F\u7528\u65F6\u83B7\u5F97\u76EE\u6807\u7684\u4E00\u5F20\u724C\u3002";
        return str;
      }
    },
    filter(event, player) {
      if (player !== _status.currentPhase || !event.card.isCard || !event.cards || event.cards.length !== 1 || get.type(event.cards[0]) !== "basic") {
        return false;
      }
      if (player.countMark("dcdouzhen") % 2) {
        return get.color(event.cards[0]) === "red" && event.card.name === "sha";
      }
      return event.name !== "respond" && get.color(event.cards[0]) === "black" && event.card.name === "juedou";
    },
    async content(event, trigger, player) {
      if (player.countMark("dcdouzhen") % 2) {
        if (trigger.addCount !== false) {
          trigger.addCount = false;
          const stat = player.getStat().card;
          const name = trigger.card.name;
          if (stat[name] > 0) {
            stat[name]--;
          }
        }
        player.changeZhuanhuanji("dcdouzhen");
        return;
      }
      if (trigger.targets.some((target) => target.hasGainableCards(player, "he"))) {
        await player.gainMultiple(trigger.targets.sortBySeat(), "he");
      }
      player.changeZhuanhuanji("dcdouzhen");
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (card.name !== "juedou") {
            return;
          }
          if (player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target,
              card
            },
            true
          )) {
            return [1, 1];
          }
          const hs1 = target.getCards("h", "sha");
          const hs2 = player.getCards("h", (card2) => get.color(card2) === "red" && get.type(card2) === "basic" || get.name(card2) === "sha");
          const hsx = target.getCards("h");
          if (hs1.length > hs2.length + 1 || hsx.length > 2 && hs2.length === 0 && hsx[0].number < 6 || hsx.length > 3 && hs2.length === 0 || hs1.length > hs2.length && (!hs2.length || hs1[0].number > hs2[0].number)) {
            return [1, -2];
          }
          return [1, -0.5];
        }
      }
    },
    mod: {
      cardname(card, player) {
        if (get.type(card, null, false) !== "basic" || player !== _status.currentPhase) {
          return;
        }
        if (player.countMark("dcdouzhen") % 2) {
          if (get.color(card) === "red") {
            return "sha";
          }
          return;
        }
        if (get.color(card) === "black") {
          return "juedou";
        }
      },
      cardnature(card, player) {
        if (get.type(card, null, false) !== "basic" || player !== _status.currentPhase) {
          return;
        }
        if (player.countMark("dcdouzhen") % 2 && get.color(card) === "red") {
          return false;
        }
      },
      cardUsable(card, player) {
        if (_status.currentPhase === player && card.name === "sha" && player.countMark("dcdouzhen") % 2 && get.color(card) === "red" && card.isCard) {
          return Infinity;
        }
      }
    }
  },
  //穆顺
  dcjinjian: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    forced: true,
    locked: false,
    filter(event, player, name) {
      return name === "damageSource" || event.source && event.source !== player && event.source.isIn();
    },
    async content(event, trigger, player) {
      player.addMark("dcjinjian", 1);
      await game.delayx();
      const source = trigger.source;
      if (!source || source === player || !source.isIn() || !player.canCompare(source)) {
        return;
      }
      const goon = (player.countCards("h") === 1 || player.hasCard((card) => get.value(card) <= 5 || get.number(card) > 10)) && (get.attitude(player, source) <= 0 || source.countCards("h") >= 4);
      const result = await player.chooseBool({
        prompt: `\u662F\u5426\u548C${get.translation(source)}\u62FC\u70B9\uFF1F`,
        prompt2: "\u82E5\u4F60\u8D62\uFF0C\u5219\u4F60\u6062\u590D1\u70B9\u4F53\u529B",
        ai: () => _status.event.goon
      }).set("goon", goon).forResult();
      if (!result.bool) {
        return;
      }
      player.line(source, "green");
      const result2 = await player.chooseToCompare(source).forResult();
      if (result2.bool) {
        await player.recover();
      }
    },
    intro: {
      name2: "\u52B2",
      content: "mark"
    },
    mod: {
      attackRange(player, num) {
        return num + player.countMark("dcjinjian");
      }
    }
  },
  dcshizhao: {
    audio: 2,
    usable: 1,
    trigger: {
      player: ["loseAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    filter(event, player) {
      return player !== _status.currentPhase && !player.hasCards("h") && event.getl(player).hs.length > 0;
    },
    async content(event, trigger, player) {
      if (!player.hasMark("dcjinjian")) {
        player.addTempSkill("dcshizhao_effect");
        player.addMark("dcshizhao_effect", 1, false);
        await game.delayx();
        return;
      }
      player.removeMark("dcjinjian", 1);
      await player.draw(2);
    },
    subSkill: {
      effect: {
        audio: "dcshizhao",
        charlotte: true,
        onremove: true,
        trigger: { player: "damageBegin1" },
        forced: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        }
      }
    },
    ai: {
      combo: "dcjinjian",
      halfneg: true
    }
  },
  //赵俨
  dcfuning: {
    audio: 2,
    trigger: { player: "useCard" },
    prompt2(event, player) {
      const num = 1 + player.getHistory("useSkill", (evt) => evt.skill === "dcfuning").length;
      return `\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C`;
    },
    check(event, player) {
      return player.getHistory("useSkill", (evt) => evt.skill === "dcfuning").length < 2;
    },
    async content(event, trigger, player) {
      await player.draw(2);
      const num = player.getHistory("useSkill", (evt) => evt.skill === "dcfuning").length;
      await player.chooseToDiscard({ position: "he", forced: true, selectCard: num });
    }
  },
  dcbingji: {
    mod: {
      cardUsable(card, player, num) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.dcbingji) {
          return Infinity;
        }
      },
      cardEnabled(card, player) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.dcbingji) {
          return true;
        }
      }
    },
    locked: false,
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      const hs = player.getCards("h");
      const suits = player.getStorage("dcbingji_used");
      if (!hs.length) {
        return false;
      }
      const suit = get.suit(hs[0], player);
      if (suit === "none" || suits.includes(suit)) {
        return false;
      }
      for (const card of hs.slice(1)) {
        if (get.suit(card, player) !== suit) {
          return false;
        }
      }
      return true;
    },
    ai: {
      order: 10,
      result: { player: 1 }
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u79C9\u7EAA", [["sha", "tao"], "vcard"], "hidden");
      },
      filter(button, player) {
        return lib.filter.cardEnabled(
          {
            name: button.link[2],
            isCard: true,
            storage: { dcbingji: true }
          },
          player,
          "forceEnable"
        );
      },
      check(button) {
        const card = {
          name: button.link[2],
          isCard: true,
          storage: { dcbingji: true }
        };
        const player = _status.event.player;
        const targets = game.filterPlayer((target) => {
          if (player === target) {
            return false;
          }
          return lib.filter.targetEnabled2(card, player, target) && lib.filter.targetInRange(card, player, target);
        });
        return Math.max(...targets.map((target) => get.effect(target, card, player, player)));
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2],
            isCard: true,
            storage: { dcbingji: true }
          },
          filterCard: () => false,
          selectCard: -1,
          filterTarget(card, player2, target) {
            if (!card) {
              card = get.card();
            }
            if (player2 === target) {
              return false;
            }
            return lib.filter.targetEnabled2(card, player2, target) && lib.filter.targetInRange(card, player2, target);
          },
          selectTarget: 1,
          ignoreMod: true,
          filterOk: () => true,
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("dcbingji");
            const hs = player2.getCards("h");
            event.getParent().addCount = false;
            await player2.showCards(hs, `${get.translation(player2)}\u53D1\u52A8\u4E86\u3010\u79C9\u7EAA\u3011`);
            player2.markAuto("dcbingji_used", [get.suit(hs[0], player2)]);
            player2.addTempSkill("dcbingji_used");
          }
        };
      },
      prompt(links, player) {
        return `\u8BF7\u9009\u62E9\u3010${get.translation(links[0][2])}\u3011\u7684\u76EE\u6807`;
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //王威
  dcruizhan: {
    audio: 2,
    trigger: { global: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player !== event.player && event.player.countCards("h") >= Math.max(1, event.player.hp) && player.canCompare(event.player);
    },
    logTarget: "player",
    check(event, player) {
      const goon = player.hasCard((card) => card.name === "sha" || get.value(card) <= 5);
      const target = event.player;
      if (goon && get.attitude(player, target) < 0) {
        return get.effect(target, { name: "sha" }, player, player) > 0;
      }
      return 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const result = await player.chooseToCompare(target, (card) => {
        if (typeof card === "string" && lib.skill[card]) {
          const ais = lib.skill[card].check || (() => 0);
          return ais();
        }
        const owner = get.owner(card);
        const getn = (card2) => {
          if (owner.hasSkill("tianbian") && get.suit(card2) === "heart") {
            return 13;
          }
          return get.number(card2);
        };
        const compareEvent = _status.event.getParent();
        let addi = get.value(card) >= 8 && get.type(card) !== "equip" ? -6 : 0;
        if (card.name === "du") {
          addi -= 5;
        }
        if (owner === compareEvent.player) {
          if (get.name(card, owner) === "sha") {
            return 10 + getn(card);
          }
          return getn(card) - get.value(card) / 2 + addi;
        }
        if (get.name(card, owner) === "sha") {
          return -10 - getn(card) - get.value(card) / 2 + addi;
        }
        return getn(card) - get.value(card) / 2 + addi;
      }).forResult();
      const compareWon = result.bool;
      const revealedSha = get.name(result.player, player) === "sha" || get.name(result.target, target) === "sha";
      if (!compareWon && !revealedSha || !player.canUse("sha", target, false)) {
        return;
      }
      await player.useCard({
        card: { name: "sha", isCard: true },
        targets: [target],
        addCount: false
      });
      if (!compareWon || !revealedSha || !target.hasCard((card) => lib.filter.canBeGained(card, player, target), "he")) {
        return;
      }
      const dealtDamage = player.hasHistory("sourceDamage", (evt) => {
        const useEvent = evt.getParent("useCard");
        return useEvent && useEvent.card === evt.card && useEvent.getParent() === event;
      });
      if (dealtDamage) {
        await player.gainPlayerCard({
          target,
          forced: true,
          position: "he"
        });
      }
    }
  },
  dcshilie: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog(
          "\u793A\u70C8\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
          [
            [
              ["recover", "\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u5C06\u4E24\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u793A\u70C8\u201D"],
              ["losehp", "\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u83B7\u5F97\u4E24\u5F20\u201C\u793A\u70C8\u201D\u724C"]
            ],
            "textbutton"
          ],
          "hidden"
        );
      },
      check(button) {
        return button.link === "recover" ? 1 : 0;
      },
      backup(links, player) {
        return get.copy(lib.skill[`dcshilie_${links[0]}`]);
      },
      prompt: () => "\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u4EE5\u6267\u884C\u9009\u9879"
    },
    intro: {
      markcount: "expansion",
      content: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile({ cards });
      }
    },
    group: "dcshilie_die",
    ai: {
      order: 0.5,
      result: {
        player(player) {
          if (player.isDamaged() && !player.countCards("h", "tao")) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      backup: {},
      recover: {
        audio: "dcshilie",
        selectCard: -1,
        selectTarget: -1,
        filterCard: () => false,
        filterTarget: () => false,
        multitarget: true,
        async content(event, trigger, player) {
          await player.recover();
          const hs = player.getCards("he");
          if (!hs.length) {
            return;
          }
          let cards = hs;
          if (hs.length > 2) {
            const result = await player.chooseCard({
              position: "he",
              selectCard: 2,
              forced: true,
              prompt: "\u9009\u62E9\u4E24\u5F20\u724C\u4F5C\u4E3A\u201C\u793A\u70C8\u201D\u724C"
            }).forResult();
            if (!result.bool) {
              return;
            }
            cards = result.cards;
          }
          await player.addToExpansion({
            cards,
            source: player,
            animate: "give",
            gaintag: ["dcshilie"]
          });
          const expansions = player.getExpansions("dcshilie");
          const count = game.countPlayer();
          if (expansions.length > count) {
            await player.loseToDiscardpile({ cards: expansions.slice(count) });
          }
        }
      },
      losehp: {
        audio: "dcshilie",
        selectCard: -1,
        selectTarget: -1,
        filterCard: () => false,
        filterTarget: () => false,
        multitarget: true,
        async content(event, trigger, player) {
          await player.loseHp();
          const hs = player.getExpansions("dcshilie");
          if (!hs.length) {
            return;
          }
          let cards = hs;
          if (hs.length > 2) {
            const result = await player.chooseButton({
              createDialog: ["\u9009\u62E9\u83B7\u5F97\u4E24\u5F20\u201C\u793A\u70C8\u201D\u724C", hs],
              selectButton: 2,
              forced: true
            }).forResult();
            if (!result.bool) {
              return;
            }
            cards = result.links;
          }
          await player.gain({ cards, animate: "gain2" });
        }
      },
      die: {
        audio: "dcshilie",
        forceDie: true,
        trigger: { player: "die" },
        filter(event, player) {
          return player.getExpansions("dcshilie").length > 0;
        },
        direct: true,
        skillAnimation: true,
        animationColor: "metal",
        async content(event, trigger, player) {
          const result = await player.chooseTarget({
            prompt: get.prompt("dcshilie"),
            prompt2: "\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4F60\u7684\u201C\u793A\u70C8\u201D\u724C",
            filterTarget: (card, player2, target2) => target2 !== player2 && target2 !== _status.event.getTrigger().source
          }).forResult();
          if (!result.bool) {
            return;
          }
          const target = result.targets[0];
          player.logSkill("dcshilie_die", target);
          await player.give(player.getExpansions("dcshilie"), target, "give");
        }
      }
    }
  },
  //胡班
  dcchongyi: {
    audio: 2,
    init: () => {
      game.addGlobalSkill("dcchongyi_ai");
    },
    onremove: () => {
      if (!game.hasPlayer((i) => i.hasSkill("dcchongyi", null, null, false), true)) {
        game.removeGlobalSkill("dcchongyi_ai");
      }
    },
    trigger: { global: "useCard" },
    logTarget: "player",
    filter(event, player) {
      if (event.card.name !== "sha" || !event.player.isIn()) {
        return false;
      }
      const evt = event.getParent("phaseUse");
      if (!evt || evt.player !== event.player) {
        return false;
      }
      const firstUse = event.player.getHistory("useCard").find((evtx) => evtx.getParent("phaseUse") === evt);
      return firstUse === event;
    },
    prompt2: (event) => "\u4EE4\u5176\u6478\u4E24\u5F20\u724C\uFF0C\u4E14\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      await target.draw(2);
      target.addMark("dcchongyi_sha", 1, false);
      target.addTempSkill("dcchongyi_sha");
    },
    group: "dcchongyi_end",
    subSkill: {
      ai: {
        mod: {
          aiOrder(player, card, num) {
            if (card.name !== "sha") {
              return;
            }
            const evt = _status.event.getParent("phaseUse");
            if (!evt || evt.player !== player) {
              return;
            }
            if (player.hasHistory("useCard", (evtx) => evtx.getParent("phaseUse") === evt)) {
              return;
            }
            if (game.hasPlayer((current) => current.hasSkill("dcchongyi") && get.attitude(player, current) >= 0)) {
              return num + 10;
            }
          }
        },
        trigger: { player: "dieAfter" },
        filter: () => !game.hasPlayer((i) => i.hasSkill("dcchongyi", null, null, false), true),
        silent: true,
        forceDie: true,
        content: async () => {
          game.removeGlobalSkill("dcchongyi_ai");
        }
      },
      end: {
        audio: "dcchongyi",
        trigger: { global: "phaseUseEnd" },
        logTarget: "player",
        filter(event, player) {
          if (!event.player.isIn()) {
            return false;
          }
          const history = event.player.getHistory("useCard", (evt) => evt.getParent("phaseUse") === event);
          return history.length && history[history.length - 1].card.name === "sha";
        },
        prompt2(event, player) {
          const target = event.player;
          const history = target.getHistory("useCard", (evt2) => evt2.getParent("phaseUse") === event);
          const evt = history.lastItem;
          const cards = evt.cards.filterInD("d");
          let str = `\u4EE4${get.translation(target)}\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+1`;
          if (cards.length) {
            str += `\uFF0C\u7136\u540E\u4F60\u83B7\u5F97${get.translation(cards)}`;
          }
          str += "\u3002";
          return str;
        },
        check(event, player) {
          return get.attitude(player, event.player) > 0;
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          target.addMark("dcchongyi_keep", 1, false);
          target.addTempSkill("dcchongyi_keep");
          const history = target.getHistory("useCard", (evt2) => evt2.getParent("phaseUse") === trigger);
          const evt = history.lastItem;
          const cards = evt.cards.filterInD("d");
          if (!cards.length) {
            await game.delayx();
            return;
          }
          await player.gain({ cards, animate: "gain2" });
        }
      },
      sha: {
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("dcchongyi_sha");
            }
          }
        },
        onremove: true,
        intro: { content: "\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" }
      },
      keep: {
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("dcchongyi_keep");
          }
        },
        onremove: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      }
    }
  },
  //牛辅
  dcxiaoxi: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    forced: true,
    filter(event, player) {
      return player.maxHp > 1;
    },
    async content(event, trigger, player) {
      let index = 0;
      if (player.maxHp > 2) {
        const controlResult = await player.chooseControl({
          controls: ["1\u70B9", "2\u70B9"],
          prompt: "\u5BB5\u88AD\uFF1A\u51CF\u5C111\u62162\u70B9\u4F53\u529B\u4E0A\u9650",
          ai: () => {
            if (!game.hasPlayer((current) => {
              if (!player.inRange(current) || get.attitude(player, current) >= 0) {
                return false;
              }
              if (get.effect(current, { name: "shunshou_copy2" }, player, player) > 0 && current.countCards("h") + current.countCards("e", (card) => get.value(card, current) > 0) > 1) {
                return true;
              }
              if (get.effect(current, { name: "sha" }, player, player) > 0 && current.countCards("hs", "shan") + current.hp > 1) {
                return true;
              }
            })) {
              return 0;
            }
            return 1;
          }
        }).forResult();
        index = controlResult.index;
      }
      const num = 1 + index;
      await player.loseMaxHp(num);
      if (!game.hasPlayer((current) => player.inRange(current))) {
        return;
      }
      const targetResult = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u3010\u5BB5\u88AD\u3011\u7684\u76EE\u6807",
        prompt2: `\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u83B7\u5F97\u8BE5\u89D2\u8272\u7684${get.cnNumber(num)}\u5F20\u724C\u3002\u2489\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528${get.cnNumber(num)}\u5F20\u3010\u6740\u3011\u3002`,
        filterTarget: (_card, player2, target2) => player2.inRange(target2),
        forced: true,
        ai: (target2) => {
          if (get.attitude(player, target2) >= 0) {
            return 0;
          }
          let gainEffect = get.effect(target2, { name: "shunshou_copy2" }, player, player);
          if (gainEffect > 0 && target2.countCards("h") + target2.countCards("e", (card) => get.value(card, target2) > 0) > 1) {
            gainEffect *= 1.6;
          }
          let damageEffect = player.canUse("sha", target2) ? get.effect(target2, { name: "sha" }, player, player) : 0;
          if (damageEffect > 0 && target2.countCards("hs", "shan") + target2.hp > 1) {
            damageEffect *= 2;
          }
          return Math.max(gainEffect, damageEffect);
        }
      }).forResult();
      const target = targetResult.targets[0];
      player.line(target, "green");
      const canGain = target.countGainableCards(player, "he") > 0;
      const canUseSha = player.canUse("sha", target);
      if (!canGain && !canUseSha) {
        return;
      }
      let choiceIndex = canGain ? 0 : 1;
      if (canGain && canUseSha) {
        const targetName = get.translation(target);
        const countText = get.cnNumber(num);
        const choiceResult = await player.chooseControl({
          choiceList: [`\u83B7\u5F97${targetName}\u7684${countText}\u5F20\u724C`, `\u89C6\u4E3A\u5BF9${targetName}\u4F7F\u7528${countText}\u5F20\u3010\u6740\u3011`],
          ai: () => {
            let gainEffect = get.effect(target, { name: "shunshou_copy2" }, player, player);
            if (gainEffect > 0 && target.countCards("h") + target.countCards("e", (card) => get.value(card, target) > 0) > 1) {
              gainEffect *= 1.6;
            }
            let damageEffect = player.canUse("sha", target) ? get.effect(target, { name: "sha" }, player, player) : 0;
            if (damageEffect > 0 && target.countCards("hs", "shan") + target.hp > 1) {
              damageEffect *= 2;
            }
            return gainEffect > damageEffect ? 0 : 1;
          }
        }).forResult();
        choiceIndex = choiceResult.index;
      }
      if (choiceIndex === 0) {
        await player.gainPlayerCard({
          target,
          forced: true,
          selectButton: num,
          position: "he"
        });
        return;
      }
      for (let i = 0; i < num; i++) {
        if (!player.canUse("sha", target, false)) {
          break;
        }
        await player.useCard({
          card: { name: "sha", isCard: true },
          targets: [target],
          addCount: false
        });
      }
    },
    ai: {
      neg: true
    }
  },
  xiongrao: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    limited: true,
    skillAnimation: true,
    animationColor: "soil",
    prompt(event, player) {
      return `\u662F\u5426\u53D1\u52A8\u3010\u718A\u6270\u3011\uFF1F\uFF08\u53EF\u6478${get.cnNumber(Math.max(0, 7 - player.maxHp))}\u5F20\u724C\uFF09`;
    },
    logTarget: (event, player) => game.filterPlayer((current) => current !== player),
    check(event, player) {
      return player.maxHp <= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      game.countPlayer((current) => {
        if (current !== player) {
          current.addTempSkill("xiongrao_blocker");
        }
      });
      const num = 7 - player.maxHp;
      if (num > 0) {
        await player.gainMaxHp(num);
        await player.draw(num);
      }
    },
    subSkill: {
      blocker: {
        init(player, skill) {
          player.addSkillBlocker(skill);
        },
        onremove(player, skill) {
          player.removeSkillBlocker(skill);
        },
        charlotte: true,
        locked: true,
        skillBlocker(skill, player) {
          const info = get.info(skill);
          return info && !info.charlotte && !info.persevereSkill && !get.is.locked(skill) && !info.limited && !info.juexingji;
        },
        mark: true,
        marktext: "\u6270",
        intro: {
          content(list, player, skill) {
            const storage = player.getSkills(null, false, false).filter((i) => lib.skill.xiongrao_blocker.skillBlocker(i, player));
            if (storage.length) {
              return `\u5931\u6548\u6280\u80FD\uFF1A${get.translation(storage)}`;
            }
            return "\u65E0\u5931\u6548\u6280\u80FD";
          }
        }
      }
    }
  },
  //卞喜
  dunxi: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      if (!get.tag(event.card, "damage")) {
        return false;
      }
      return event.targets.some((target) => target !== player && target.isIn());
    },
    async cost(event, trigger, player) {
      const targets = trigger.targets.filter((current) => current !== player && current.isIn());
      if (targets.length === 1) {
        const target = targets[0];
        const result = await player.chooseBool({
          prompt: get.prompt(event.skill, target),
          prompt2: `\u4EE4${get.translation(target)}\u83B7\u5F97\u4E00\u679A\u201C\u949D\u201D\u6807\u8BB0`,
          ai: () => _status.event.goon
        }).set("goon", get.attitude(player, target) < 0).forResult();
        event.result = {
          bool: result.bool,
          targets: [target]
        };
      } else {
        event.result = await player.chooseTarget({
          prompt: get.prompt(event.skill),
          prompt2: "\u9009\u62E9\u4E00\u540D\u76EE\u6807\u89D2\u8272\u83B7\u5F97\u4E00\u679A\u201C\u949D\u201D\u6807\u8BB0",
          filterTarget: (card, player2, target) => target !== player2 && _status.event.getTrigger().targets.includes(target),
          ai: (target) => {
            const att = get.attitude(_status.event.player, target);
            if (att >= 0) {
              return 0;
            }
            return -att / (1 + target.hasMark("dunxi"));
          }
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addMark("dunxi", 1);
      await game.delayx();
    },
    intro: { content: "mark", name2: "\u949D" },
    group: "dunxi_random",
    subSkill: {
      random: {
        audio: "dunxi",
        trigger: { global: "useCard" },
        forced: true,
        locked: false,
        filter(event, player) {
          if (!event.player.hasMark("dunxi") || event.targets.length !== 1 || event._dunxi || _status.dying.length) {
            return false;
          }
          const type = get.type2(event.card, false);
          return type === "basic" || type === "trick";
        },
        logTarget: "player",
        line: "fire",
        async content(event, trigger, player) {
          trigger._dunxi = true;
          trigger.player.removeMark("dunxi", 1);
          const target = trigger.targets[0];
          trigger.targets.remove(target);
          await game.delayx();
          const filter = get.type(trigger.card) !== "delay" ? (current) => lib.filter.targetEnabled2(trigger.card, trigger.player, current) : (current) => lib.filter.judge(trigger.card, trigger.player, current);
          const list = game.filterPlayer(filter);
          if (!list.length) {
            return;
          }
          const targetx = list.randomGet();
          trigger.targets.push(targetx);
          trigger.player.line(targetx, "fire");
          game.log(trigger.card, "\u7684\u76EE\u6807\u88AB\u6539\u4E3A", targetx);
          if (targetx === target) {
            await trigger.player.loseHp();
            const evt = trigger.getParent("phaseUse");
            if (evt && evt.player === trigger.player) {
              evt.skipped = true;
            }
          }
        }
      }
    }
  },
  //冯方
  dcditing: {
    audio: 2,
    trigger: { global: "phaseUseBegin" },
    logTarget: "player",
    filter(event, player) {
      return player.hp > 0 && event.player.hasCards("h") && event.player.inRange(player);
    },
    prompt2: (event, player) => `\u89C2\u770B\u5176${get.cnNumber(Math.min(player.hp, event.player.countCards("h")))}\u5F20\u624B\u724C\u5E76\u9009\u62E9\u5176\u4E2D\u4E00\u5F20`,
    check(event, player) {
      const target = event.player;
      if (get.attitude(player, target) > 0) {
        return true;
      }
      if (Math.min(player.hp, target.countCards("h")) > 2) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const cards = target.getCards("h");
      const num = Math.min(cards.length, player.hp);
      const shownCards = cards.randomGets(num);
      const result = await player.chooseButton({
        createDialog: [`${get.translation(target)}\u7684\u624B\u724C\uFF08${num}/${cards.length}\uFF09`, shownCards],
        forced: true,
        ai: (button) => {
          const player2 = _status.event.player;
          const target2 = _status.event.getTrigger().player;
          const card = button.link;
          const attitude = get.attitude(player2, target2);
          let value = target2.getUseValue(card, null, true);
          if (value <= 0) {
            return -get.value(card, target2) / 2 * get.sgn(attitude - 0.05);
          }
          if (target2.canUse(card, player2) && get.effect(player2, card, target2, target2) > 0) {
            const effect = get.effect(player2, card, target2, player2);
            if (effect < 0) {
              value -= effect;
            }
          }
          return value;
        }
      }).forResult();
      if (!result.bool) {
        return;
      }
      player.addTempSkill("dcditing_effect", "phaseUseAfter");
      player.storage.dcditing_effect = [trigger.player, result.links[0]];
    },
    subSkill: {
      effect: {
        audio: "dcditing",
        charlotte: true,
        trigger: { target: "useCardToTargeted" },
        forced: true,
        filter(event, player) {
          const list = player.storage.dcditing_effect;
          return list && event.player === list[0] && event.cards.includes(list[1]);
        },
        async content(event, trigger, player) {
          trigger.excluded.add(player);
          await game.delayx();
        },
        group: ["dcditing_draw", "dcditing_gain"]
      },
      draw: {
        audio: "dcditing",
        charlotte: true,
        trigger: { global: "useCardAfter" },
        forced: true,
        filter(event, player) {
          const list = player.storage.dcditing_effect;
          return list && event.player === list[0] && event.cards.includes(list[1]) && !event.targets.includes(player);
        },
        async content(event, trigger, player) {
          await player.draw(2);
        }
      },
      gain: {
        audio: "dcditing",
        charlotte: true,
        trigger: { global: "phaseUseEnd" },
        forced: true,
        filter(event, player) {
          const list = player.storage.dcditing_effect;
          return list && event.player === list[0] && event.player.getCards("h").includes(list[1]);
        },
        async content(event, trigger, player) {
          const list = player.storage.dcditing_effect;
          await player.gain({
            cards: [list[1]],
            source: list[0],
            animate: "giveAuto",
            bySelf: true
          });
        }
      }
    }
  },
  dcbihuo: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    filter(event, player) {
      return event.source && event.player != event.source;
    },
    async cost(event, trigger, player) {
      const num = event.triggername == "damageEnd" ? 1 : -1;
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u89D2\u8272\u4E0B\u56DE\u5408\u7684\u989D\u5B9A\u6478\u724C\u6570" + (num > 0 ? "+1" : "-1")).set("ai", (target) => {
        const { player: player2, numx: num2 } = get.event();
        const att = get.attitude(player2, target);
        if (num2 > 0) {
          if (att <= 0) {
            return 0;
          }
          if (target.hasJudge("lebu")) {
            return att / 10;
          }
          return att / Math.sqrt(Math.min(5, 1 + target.countCards("h"))) * Math.sqrt(1 + target.hp);
        }
        if (num2 < 0) {
          if (att >= 0) {
            return 0;
          }
          if ((target.storage.dcbihuo_effect || 0) <= -2) {
            return -att / 10;
          }
          return -att / Math.sqrt(Math.min(5, 1 + target.countCards("h"))) * Math.sqrt(1 + target.hp);
        }
      }).set("numx", num).forResult();
    },
    async content(event, trigger, player) {
      const num = event.triggername == "damageEnd" ? 1 : -1;
      const target = event.targets[0];
      const effect = event.name + "_effect";
      if (typeof target.storage[effect] != "number") {
        target.storage[effect] = 0;
      }
      target.storage[effect] += num;
      target.addTempSkill(effect, { player: "phaseAfter" });
      target.markSkill(effect);
      await game.delayx();
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { player: "phaseDrawBegin2" },
        filter(event, player) {
          return typeof player.storage.dcbihuo_effect == "number" && !event.numFixed;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const num = player.countMark(event.name);
          trigger.num += num;
          game.log(player, "\u7684\u989D\u5B9A\u6478\u724C\u6570", "#g" + (num >= 0 ? "+" : "") + num);
        },
        mark: true,
        intro: { content: (num) => "\u989D\u5B9A\u6478\u724C\u6570" + (num >= 0 ? "+" : "") + num }
      }
    }
  },
  //秦宜禄
  piaoping: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    zhuanhuanji: true,
    async content(event, trigger, player) {
      player.changeZhuanhuanji("piaoping");
      const num = Math.min(player.hp, player.getHistory("useSkill", (evt) => evt.skill === "piaoping").length);
      if (num <= 0) {
        return;
      }
      if (player.storage.piaoping === true) {
        await player.draw(num);
      } else if (player.hasCard((card) => lib.filter.cardDiscardable(card, player, "piaoping"), "he")) {
        await game.delayx();
        await player.chooseToDiscard({ forced: true, position: "he", selectCard: num });
      }
    },
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u724C\u65F6\uFF0C\u4F60\u5F03\u7F6EX\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u672C\u9636\u6BB5\u5185\u53D1\u52A8\u8FC7\u3016\u6F02\u840D\u3017\u7684\u6B21\u6570\u4E14\u81F3\u591A\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF09";
        }
        return "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u724C\u65F6\uFF0C\u4F60\u6478X\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u672C\u9636\u6BB5\u5185\u53D1\u52A8\u8FC7\u3016\u6F02\u840D\u3017\u7684\u6B21\u6570\u4E14\u81F3\u591A\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF09";
      }
    }
  },
  tuoxian: {
    audio: 2,
    ai: { combo: "piaoping" },
    trigger: { player: "loseAfter" },
    marktext: "\u6817",
    filter(event, player) {
      return event.type == "discard" && event.getParent(3).name == "piaoping" && player.countMark("tuoxian") > player.countMark("tuoxian_used") && event.cards.filterInD("d").length > 0;
    },
    async cost(event, trigger, player) {
      const cards = trigger.cards.filterInD("d");
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt(event.skill), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97" + get.translation(cards)).set("ai", function(target) {
        const player2 = _status.event.player;
        let att = get.attitude(player2, target);
        if (att < 0) {
          return 0;
        }
        if (target.hasSkillTag("nogain")) {
          att /= 10;
        }
        return att * Math.pow(1 + target.countCards("he"), 0.25);
      }).forResult();
      event.result.cards = cards;
    },
    async content(event, trigger, player) {
      const target = event.targets[0], cards = event.cards;
      player.addSkill(event.name + "_used");
      player.addMark(event.name + "_used", 1, false);
      await target.gain(cards, "gain2");
      const result = await target.chooseControl().set("choiceList", ["\u5F03\u7F6E\u533A\u57DF\u5185\u7684" + get.cnNumber(cards.length) + "\u5F20\u724C", "\u4EE4" + get.translation(player) + "\u7684\u3016\u6F02\u840D\u3017\u4E8E\u672C\u56DE\u5408\u5185\u5931\u6548"]).set("ai", function() {
        const player2 = _status.event.player, target2 = _status.event.getParent().player;
        if (player2.hasCard(function(card) {
          return get.effect(player2, { name: card.viewAs || card.name }, player2, player2) < 0;
        }, "j") || player2.hasCard(function(card) {
          return get.value(card, player2) <= 0;
        })) {
          return 0;
        }
        if (get.attitude(player2, target2) <= 0 || !target2.isPhaseUsing()) {
          return 1;
        }
        if (!target2.needsToDiscard() && !target2.hasCard(function(card) {
          return !target2.hasValueTarget(card, null, true);
        }, "hs")) {
          return 1;
        }
        return 0;
      }).forResult();
      if (result.index == 0) {
        const num = Math.min(target.countCards("hej"), cards.length);
        if (target.countCards("j") > 0) {
          await target.discardPlayerCard(target, num, true, "hej");
        } else {
          await target.chooseToDiscard("he", true, num);
        }
      } else {
        player.tempBanSkill("piaoping");
      }
    },
    init(player) {
      player.addMark("tuoxian", 1, false);
    },
    onremove: true,
    intro: {
      name2: "\u6817",
      markcount(storage, player) {
        return player.countMark("tuoxian") - player.countMark("tuoxian_used");
      },
      content(storage, player) {
        return `\u5269\u4F59\u53EF\u7528${player.countMark("tuoxian") - player.countMark("tuoxian_used")}\u6B21`;
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  zhuili: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      if (player === event.player || get.color(event.card) !== "black") {
        return false;
      }
      return player.hasSkill("piaoping", null, null, false);
    },
    async content(event, trigger, player) {
      if (player.storage.piaoping === true) {
        player.changeZhuanhuanji("piaoping");
      } else {
        player.addMark("tuoxian", 1, false);
        if (player.getAllHistory("useSkill", (evt) => evt.skill === "tuoxian").length > 3) {
          player.tempBanSkill("zhuili");
        }
      }
      await game.delayx();
    },
    ai: { combo: "piaoping" }
  },
  //闫柔
  choutao: {
    audio: 2,
    trigger: {
      player: "useCard",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      if (event.card.name !== "sha" || !event.player.isIn()) {
        return false;
      }
      if (player === event.player) {
        return player.hasCard((card) => lib.filter.cardDiscardable(card, player, "choutao"), "he");
      }
      return event.player.hasCard((card) => lib.filter.canBeDiscarded(card, player, event.player), "he");
    },
    check(event, player) {
      if (player === event.player) {
        if (!player.hasCard((card) => get.value(card) <= 5, "he")) {
          return false;
        }
        for (const target of event.targets) {
          const effect = get.damageEffect(target, player, player);
          if (effect < 0) {
            return false;
          }
          if (target.hasShan() && effect > 0) {
            return true;
          }
        }
        let hasSha = false;
        return player.getCardUsable({ name: "sha" }) <= 0 && player.hasCard((card) => {
          if (!hasSha && get.name(card) === "sha" && player.getUseValue(card) > 0) {
            hasSha = true;
            return false;
          }
          return hasSha && get.value(card) <= 5;
        }, "hs");
      }
      const discardEffect = get.effect(event.player, { name: "guohe_copy2" }, player, player);
      const damageEffect = get.damageEffect(player, event.player, player);
      if (!player.hasShan()) {
        return discardEffect > 0;
      }
      if (damageEffect > 0) {
        return discardEffect > 0;
      }
      return player.hp > 2 && damageEffect < discardEffect;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      if (player !== game.me && !player.isOnline() && !player.isUnderControl()) {
        await game.delayx();
      }
      if (player === trigger.player) {
        await player.chooseToDiscard({
          position: "he",
          forced: true,
          ai: (card) => {
            const player2 = _status.event.player;
            let value = player2.getUseValue(card);
            if (get.name(card) === "sha" && player2.getUseValue(card) > 0) {
              value += 5;
            }
            return 20 - value;
          }
        });
      } else {
        await player.discardPlayerCard({
          target: trigger.player,
          forced: true,
          position: "he"
        });
      }
      trigger.directHit.addArray(game.players);
      if (player === trigger.player && trigger.addCount !== false) {
        trigger.addCount = false;
        const stat = player.getStat().card;
        const name = trigger.card.name;
        if (typeof stat[name] === "number") {
          stat[name]--;
        }
      }
    }
  },
  xiangshu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    limited: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      var _a;
      return ((_a = player.getStat("damage")) != null ? _a : 0) > 0 && game.hasPlayer((current) => current.isDamaged());
    },
    async cost(event, trigger, player) {
      var _a;
      const num = Math.min(5, (_a = player.getStat("damage")) != null ? _a : 0);
      const result = await player.chooseTarget({
        prompt: "\u662F\u5426\u53D1\u52A8\u9650\u5B9A\u6280\u3010\u8944\u620D\u3011\uFF1F",
        prompt2: `\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D${num}\u70B9\u4F53\u529B\u5E76\u6478${get.cnNumber(num)}\u5F20\u724C`,
        filterTarget: (card, player2, target) => target.isDamaged(),
        ai: (target) => {
          const att = get.attitude(player, target);
          if (att > 0 && num >= Math.min(player.hp, 2)) {
            return att * Math.sqrt(target.getDamagedHp());
          }
          return 0;
        }
      }).forResult();
      event.result = {
        bool: result.bool,
        targets: result.targets,
        cost_data: num
      };
    },
    async content(event, trigger, player) {
      const num = event.cost_data;
      const target = event.targets[0];
      player.awakenSkill(event.name);
      await target.recover(num);
      await target.draw(num);
      if (player !== target) {
        player.addExpose(0.2);
      }
    }
  },
  //朱灵
  dczhanyi: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      const types = ["basic", "trick", "equip"];
      const cards = player.getCards("he");
      return types.some((type) => {
        const ofType = cards.filter((card) => get.type2(card, player) === type);
        return ofType.length > 0 && ofType.every((card) => lib.filter.cardDiscardable(card, player, "dczhanyi"));
      });
    },
    async cost(event, trigger, player) {
      const allTypes = ["basic", "trick", "equip"];
      const cards = player.getCards("he");
      const types = allTypes.filter((type) => {
        const ofType = cards.filter((card) => get.type2(card, player) === type);
        return ofType.length > 0 && ofType.every((card) => lib.filter.cardDiscardable(card, player, "dczhanyi"));
      });
      const result = await player.chooseControl({
        controls: [...types, "cancel2"],
        prompt: get.prompt("dczhanyi"),
        prompt2: "\u5F03\u7F6E\u4E00\u79CD\u7C7B\u578B\u7684\u6240\u6709\u724C",
        ai: () => {
          const player2 = _status.event.player;
          const getval = (control) => {
            if (control === "cancel2") {
              return 0;
            }
            const hs = player2.getCards("h");
            let eff2 = 0;
            const es = player2.getCards("e");
            const ss = player2.getCards("s");
            let sha = player2.getCardUsable({ name: "sha" });
            for (const card of hs) {
              const type = get.type2(card);
              if (type === control) {
                eff2 -= get.value(card, player2);
              } else {
                switch (type) {
                  case "basic":
                    if (sha > 0 && get.name(card) === "sha") {
                      sha--;
                      let add = 3;
                      if (!player2.hasValueTarget(card) && player2.hasValueTarget(card, false)) {
                        add += player2.getUseValue(card, false);
                      }
                      eff2 += add;
                    }
                    break;
                  case "trick":
                    if (player2.hasValueTarget(card)) {
                      eff2 += 6;
                    }
                    break;
                  case "equip":
                    if (player2.hasValueTarget({ name: "guohe_copy2" })) {
                      eff2 += player2.getUseValue({ name: "guohe_copy2" });
                    }
                    break;
                }
              }
            }
            if (control === "equip") {
              for (const card of es) {
                eff2 -= get.value(card, player2);
              }
            } else {
              for (const card of ss) {
                const type = get.type2(card);
                if (type === control) {
                  continue;
                }
                switch (type) {
                  case "basic":
                    if (sha > 0 && get.name(card) === "sha") {
                      sha--;
                      let add = 3;
                      if (!player2.hasValueTarget(card) && player2.hasValueTarget(card, false)) {
                        add += player2.getUseValue(card, false);
                      }
                      eff2 += add;
                    }
                    break;
                  case "trick":
                    if (player2.hasValueTarget(card)) {
                      eff2 += 6;
                    }
                    break;
                  case "equip":
                    if (player2.hasValueTarget({ name: "guohe_copy2" })) {
                      eff2 += player2.getUseValue({ name: "guohe_copy2" });
                    }
                    break;
                }
              }
            }
            return eff2;
          };
          const controls = _status.event.controls.slice(0);
          let eff = 0;
          let current = "cancel2";
          for (const control of controls) {
            const effx = getval(control);
            if (effx > eff) {
              eff = effx;
              current = control;
            }
          }
          return current;
        }
      }).forResult();
      if (result.control === "cancel2") {
        return;
      }
      const cards2 = player.getCards("he", (card) => get.type2(card, player) === result.control);
      if (!cards2.length) {
        return;
      }
      event.result = {
        bool: true,
        cards: cards2,
        cost_data: {
          type: result.control
        }
      };
    },
    async content(event, trigger, player) {
      const cards = event.cards;
      const { type } = event.cost_data;
      await player.discard({ cards });
      for (const currentType of ["basic", "trick", "equip"]) {
        if (currentType !== type) {
          player.addTempSkill(`dczhanyi_${currentType}`, { player: "phaseBegin" });
        }
      }
    },
    subSkill: {
      basic: {
        audio: "dczhanyi",
        charlotte: true,
        marktext: "\u57FA",
        mark: true,
        intro: {
          content: "\u4F7F\u7528\u57FA\u672C\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u4F24\u5BB3\u503C\u548C\u56DE\u590D\u503C\u57FA\u6570+1"
        },
        trigger: { source: ["damageBegin1", "recoverBegin"] },
        filter(event, player) {
          const evt = event.getParent();
          return evt != null && evt.type === "card" && get.type(evt.card, null, false) === "basic";
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          ++trigger.num;
        },
        mod: {
          targetInRange(card) {
            if (get.type(card) === "basic") {
              return true;
            }
          }
        },
        ai: {
          damageBonus: true
        }
      },
      trick: {
        audio: "dczhanyi",
        charlotte: true,
        marktext: "\u9526",
        mark: true,
        intro: {
          content: "\u4F7F\u7528\u9526\u56CA\u724C\u65F6\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u9526\u56CA\u724C\u4E0D\u8BA1\u5165\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650"
        },
        trigger: { player: "useCard" },
        filter(event, player) {
          return get.type2(event.card) === "trick";
        },
        forced: true,
        async content(event, trigger, player) {
          await player.draw();
        },
        mod: {
          ignoredHandcard(card, player) {
            if (get.type2(card, player) === "trick") {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name === "phaseDiscard" && get.type2(card, player) === "trick") {
              return false;
            }
          }
        }
      },
      equip: {
        audio: "dczhanyi",
        charlotte: true,
        marktext: "\u88C5",
        mark: true,
        intro: {
          content: "\u6709\u88C5\u5907\u724C\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u65F6\uFF0C\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C"
        },
        trigger: { player: "equipAfter" },
        filter(event, player) {
          return game.hasPlayer((target) => target !== player && target.hasDiscardableCards(player, "he"));
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget({
            prompt: "\u6218\u610F\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF1F",
            filterTarget: (_card, player2, target) => target !== player2 && target.hasDiscardableCards(player2, "he"),
            ai: (target) => {
              const player2 = _status.event.player;
              return get.effect(target, { name: "guohe_copy2" }, player2, player2);
            }
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          await player.discardPlayerCard({ target, position: "he", forced: true });
        }
      }
    }
  },
  //李采薇
  yijiao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && !current.hasMark("yijiao"));
    },
    filterTarget(card, player, target) {
      return target !== player && !target.hasMark("yijiao");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await player.chooseControl({
        controls: ["10\u4E2A", "20\u4E2A", "30\u4E2A", "40\u4E2A"],
        prompt: `\u8981\u4EE4${get.translation(target)}\u83B7\u5F97\u591A\u5C11\u6807\u8BB0\uFF1F`,
        ai: () => {
          const player2 = _status.event.player;
          const target2 = _status.event.getParent().target;
          if (get.attitude(player2, target2) < 0) {
            return 3;
          }
          return 0;
        }
      }).forResult();
      target.addMark("yijiao", 10 * (1 + result.index));
    },
    ai: {
      order: 1.1,
      result: {
        player: 1,
        target: -0.5
      }
    },
    group: "yijiao_effect",
    subSkill: {
      effect: {
        audio: "yijiao",
        trigger: { global: "phaseJieshuBegin" },
        forced: true,
        filter(event, player) {
          return event.player.isIn() && event.player !== player && event.player.hasMark("yijiao");
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const target = trigger.player;
          const num = target.countMark("yijiao");
          let num2 = 0;
          target.getHistory("useCard", (evt) => {
            const numz = get.number(evt.card);
            if (typeof numz === "number") {
              num2 += numz;
            }
          });
          if (num > num2) {
            const hs = target.getCards("h", (card) => lib.filter.cardDiscardable(card, target, "yijiao_effect"));
            if (hs.length) {
              await target.discard({ cards: hs.randomGets(get.rand(1, 3)) });
            }
          } else if (num === num2) {
            await target.insertPhase();
            await player.draw(2);
          } else {
            await player.draw(3);
          }
          target.removeMark("yijiao", num);
        }
      }
    },
    intro: {
      onunmark: true,
      name2: "\u5F02",
      content: "mark"
    }
  },
  qibie: {
    audio: 2,
    trigger: { global: "die" },
    filter(event, player) {
      return player.hasCards("h") && player.hasCard((card) => lib.filter.cardDiscardable(card, player, "qibie"), "h");
    },
    check(event, player) {
      return player.isDamaged() && player.countCards("h", "tao") < Math.max(2, player.hp);
    },
    async content(event, trigger, player) {
      const hs = player.getCards("h");
      await player.discard({ cards: hs });
      await player.recover();
      await player.draw(hs.length + 2);
    }
  },
  //严夫人
  channi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("h");
    },
    filterTarget: lib.filter.notMe,
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    check(card) {
      const player = _status.event.player;
      const num = player.hasSkill("nifu") ? 15 : 8;
      if (ui.selected.cards.length <= Math.max(1, player.needsToDiscard(), player.countCards("h") - 4)) {
        return num - get.value(card);
      }
      return num / 2 - get.value(card);
    },
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards, target } = event;
      const giveEvent = player.give(cards, target);
      player.addTempSkill("channi_effect");
      await giveEvent;
      if (target.countCards("h") > 0) {
        game.broadcastAll((num) => {
          lib.skill.channi_backup.selectCard = [1, num];
        }, cards.length);
        const next = target.chooseToUse({
          openskilldialog: `\u5C06\u81F3\u591A${get.cnNumber(cards.length)}\u5F20\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528`,
          norestore: true,
          addCount: false,
          _backupevent: "channi_backup",
          custom: {
            add: {},
            replace: { window() {
            } }
          }
        });
        next.backup("channi_backup");
        await next;
      }
      player.removeSkill("channi_effect");
    },
    subSkill: {
      effect: {
        trigger: { global: ["damageSource", "damageEnd"] },
        filter(event, player, name) {
          if (!event.card || event.card.name !== "juedou") {
            return false;
          }
          const evt = event.getParent(2);
          if (!evt || evt.name !== "useCard" || evt.card.name !== "juedou") {
            return false;
          }
          const user = evt.player;
          const evtx = event.getParent("channi", true);
          if (!evtx || evtx.player !== player) {
            return false;
          }
          if (name === "damageSource") {
            return event.source === user && evt.cards.length;
          }
          return event.player === user && player.countCards("h");
        },
        forced: true,
        charlotte: true,
        logTarget(event, player, name) {
          return event[name === "damageSource" ? "source" : "player"];
        },
        async content(event, trigger, player) {
          const evt = trigger.getParent(2);
          if (event.triggername === "damageSource") {
            await evt.player.draw(evt.cards.length);
          } else {
            await player.chooseToDiscard({
              position: "h",
              forced: true,
              selectCard: player.countCards("h")
            });
          }
        }
      },
      backup: {
        filterCard(card) {
          return get.itemtype(card) === "card";
        },
        viewAs: { name: "juedou" },
        position: "h",
        filterTarget: lib.filter.targetEnabled,
        ai1: (card) => {
          if (get.name(card) === "sha") {
            return 0;
          }
          return 5.5 - get.value(card);
        },
        log: false,
        allowChooseAll: true
      }
    },
    ai: {
      order: 0.3,
      result: {
        target(player, target) {
          if (target === game.me || target.isOnline() || target.hasValueTarget({ name: "juedou" })) {
            return 2;
          }
          if (player.needsToDiscard()) {
            return 0.5;
          }
          return 0;
        }
      }
    }
  },
  nifu: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return player.countCards("h") !== 4;
    },
    async content(event, trigger, player) {
      const num = player.countCards("h") - 4;
      if (num > 0) {
        await player.chooseToDiscard({ position: "h", selectCard: num, forced: true, allowChooseAll: true });
      } else {
        await player.draw(-num);
      }
    }
  },
  //郝萌
  xiongmang: {
    audio: 2,
    enable: "chooseToUse",
    viewAs: { name: "sha" },
    viewAsFilter(player) {
      return player.hasCards("hs");
    },
    selectCard() {
      return [1, 4];
    },
    selectTarget() {
      const card = get.card();
      const player = get.player();
      if (card === void 0) {
        return;
      }
      const range = [1, Math.max(1, ui.selected.cards.length)];
      game.checkMod(card, player, range, "selectTarget", player);
      return range;
    },
    complexCard: true,
    filterCard(card) {
      if (!ui.selected.cards.length) {
        return true;
      }
      const suit = get.suit(card);
      for (const i of ui.selected.cards) {
        if (get.suit(i) === suit) {
          return false;
        }
      }
      return true;
    },
    filterOk() {
      if (!ui.selected.targets.length) {
        return false;
      }
      const card = get.card();
      const player = get.player();
      if (card === void 0) {
        return;
      }
      const range = [1, Math.max(1, ui.selected.cards.length)];
      game.checkMod(card, player, range, "selectTarget", player);
      return range[0] <= ui.selected.targets.length && range[1] >= ui.selected.targets.length || range[0] === -1;
    },
    check(card) {
      const player = _status.event.player;
      card = get.autoViewAs({ name: "sha" }, ui.selected.cards.concat(card));
      if (game.countPlayer((current) => (_status.event.filterTarget || lib.filter.filterTarget)(card, player, current) && get.effect_use(current, card, player, player) > 0) <= ui.selected.cards.length) {
        return 0;
      }
      return 5 - get.value(card);
    },
    position: "hs",
    onuse(links, player) {
      player.addTempSkill("xiongmang_effect");
    },
    ai: {
      order: () => get.order({ name: "sha" }) + 0.2,
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        return player.hasCards("hs");
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return event.skill === "xiongmang";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          if (!game.getGlobalHistory("changeHp", (evt) => evt.getParent().name === "damage" && evt.getParent().card && evt.getParent().card === trigger.card).length) {
            await player.loseMaxHp();
          } else {
            player.addTempSkill("xiongmang_more", ["phaseChange", "phaseAfter"]);
            player.addMark("xiongmang_more", 1, false);
          }
        }
      },
      more: {
        charlotte: true,
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("xiongmang_more");
            }
          }
        },
        intro: { content: "\u4F7F\u7528\u3010\u6740\u3011\u7684\u989D\u5B9A\u6B21\u6570+#" }
      }
    }
  },
  //庞德公
  heqia: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards(current == player ? "he" : "h") > 0);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u64CD\u4F5C\u63D0\u793A\uFF1A\u9009\u62E9\u8981\u7ED9\u51FA\u7684\u724C\u548C\u76EE\u6807\u89D2\u8272\uFF0C\u6216\u76F4\u63A5\u9009\u62E9\u4E00\u540D\u76EE\u6807\u89D2\u8272\uFF0C\u4EE4\u5176\u5C06\u724C\u4EA4\u7ED9\u81EA\u5DF1",
        filterCard: true,
        position: "he",
        selectCard() {
          if (ui.selected.targets.length && !ui.selected.targets[0].countCards("h")) {
            return [1, Infinity];
          }
          return [0, Infinity];
        },
        filterTarget(card, player2, target) {
          if (player2 == target) {
            return false;
          }
          if (!ui.selected.cards.length) {
            return target.countCards("h") > 0;
          }
          return true;
        },
        allowChooseAll: true,
        ai1(card) {
          if (!get.event().nogive || ui.selected.cards.length) {
            return 0 - get.value(card);
          }
          return 1 / Math.max(1, get.value(card));
        },
        ai2(target) {
          return (get.attitude(get.player(), target) - 0.1) * (ui.selected.cards.length ? 1 : -1);
        },
        nogive: !game.hasPlayer((current) => current != player && get.attitude(player, current) <= 0 && current.countCards("h"))
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const {
        targets: [target],
        cards
      } = event;
      let source, num;
      if (cards == null ? void 0 : cards.length) {
        await player.give(cards, target);
        source = target;
        num = cards.length;
      } else if (target.countCards("h")) {
        event.source = target;
        const result = await target.chooseToGive(player, "he", true, [1, Infinity], `\u9009\u62E9\u4EA4\u7ED9${get.translation(player)}\u4EFB\u610F\u5F20\u724C`, "allowChooseAll").set("ai", (card) => -get.value(card)).forResult();
        if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
          source = player;
          num = result.cards.length;
        }
      }
      event.num = num;
      if ((source == null ? void 0 : source.isIn()) && source.countCards("h")) {
        const list = get.inpileVCardList((info) => {
          if (info[0] != "basic") {
            return false;
          }
          return source.hasUseTarget({ name: info[2], nature: info[3] }, false);
        });
        if (!list.length) {
          return;
        }
        const result = await source.chooseButton(["\u662F\u5426\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u4E00\u79CD\u57FA\u672C\u724C\u4F7F\u7528\uFF1F", [list, "vcard"]]).set("ai", (button) => get.player().getUseValue({ name: button.link[2], nature: button.link[3] }, false)).forResult();
        if (!((_b = result == null ? void 0 : result.links) == null ? void 0 : _b.length)) {
          return;
        }
        source.addSkill(event.name + "_add");
        const card = { name: result.links[0][2], nature: result.links[0][3] };
        game.broadcastAll((card2) => {
          lib.skill.heqia_backup.viewAs = card2;
        }, card);
        const next = source.chooseToUse();
        next.set("openskilldialog", "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A" + get.translation(card) + "\u4F7F\u7528");
        next.set("norestore", true);
        next.set("addCount", false);
        next.set("_backupevent", "heqia_backup");
        next.set("custom", {
          add: {},
          replace: { window() {
          } }
        });
        next.backup("heqia_backup");
        await next;
      }
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        position: "h",
        filterTarget: lib.filter.targetEnabled,
        selectCard: 1,
        check: (card) => 6 - get.value(card),
        log: false
      },
      add: {
        charlotte: true,
        trigger: { player: "useCard2" },
        filter(event, player) {
          var _a;
          const evt = event.getParent(2);
          if (evt.name != "heqia" || !((_a = event.targets) == null ? void 0 : _a.length) || typeof evt.num != "number" || evt.num <= event.targets.length) {
            return false;
          }
          const { card } = event, info = get.info(card);
          if (info.allowMultiple == false) {
            return false;
          }
          if (event.targets && !info.multitarget) {
            return game.hasPlayer((current) => {
              return !event.targets.includes(current) && lib.filter.targetEnabled2(card, event.player, current);
            });
          }
          return false;
        },
        async cost(event, trigger, player) {
          player.removeSkill(event.skill);
          const num = trigger.getParent(2).num - trigger.targets.length;
          const prompt2 = "\u662F\u5426\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u81F3\u591A" + get.cnNumber(num) + "\u4E2A\u76EE\u6807\uFF1F";
          event.result = await player.chooseTarget(prompt2, [1, num], (card, player2, target) => {
            return !get.event().targets.includes(target) && lib.filter.targetEnabled2(get.event().card, get.player(), target);
          }).set("ai", (target) => {
            const trigger2 = get.event().getTrigger();
            const player2 = get.player();
            return get.effect(target, trigger2.card, player2, player2);
          }).set("card", trigger.card).set("targets", trigger.targets).forResult();
        },
        popup: false,
        async content(event, trigger, player) {
          player.line(event.targets);
          game.log(event.targets, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
          trigger.targets.addArray(event.targets);
        }
      }
    }
  },
  yinyi: {
    audio: 2,
    trigger: { player: "damageBegin1" },
    forced: true,
    usable: 1,
    filter(event, player) {
      return event.source && event.source.hp !== player.hp && !event.hasNature("linked") && event.source.countCards("h") !== player.countCards("h");
    },
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (!get.tag(card, "damage")) {
            return;
          }
          if (player.hp === target.hp || lib.linked.includes(get.nature(card))) {
            return;
          }
          const cards = [card];
          if (card.cards && card.cards.length) {
            cards.addArray(card.cards);
          }
          if (ui.selected.cards.length) {
            cards.addArray(ui.selected.cards);
          }
          if (player.countCards("h", (cardx) => !cards.includes(cardx)) === target.countCards("h")) {
            return;
          }
          return "zeroplayertarget";
        }
      }
    }
  },
  //韩猛
  jieliang: {
    audio: 2,
    trigger: { global: "phaseDrawBegin2" },
    filter(event, player) {
      return event.player !== player && !event.numFixed && event.num > 1 && player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      event.result = await player.chooseToDiscard({
        prompt: get.prompt2(event.skill, target),
        position: "he",
        chooseonly: true,
        ai: (card) => {
          if (!_status.event.goon) {
            return 0;
          }
          return 7 - get.value(card);
        }
      }).set("goon", get.attitude(player, target) < -2).forResult();
      event.result.targets = [target];
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.discard(event.cards);
      trigger.num--;
      if (get.mode() !== "identity" || player.identity !== "nei") {
        player.addExpose(0.15);
      }
      target.addMark("jieliang_less", 1, false);
      target.addTempSkill("jieliang_less");
      player.addTempSkill("jieliang_gain");
    },
    subSkill: {
      less: {
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("jieliang_less");
          }
        },
        onremove: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650-#" }
      },
      gain: {
        trigger: { global: "loseAfter" },
        charlotte: true,
        direct: true,
        filter(event, player) {
          return event.type === "discard" && event.player === _status.currentPhase && event.getParent(3).name === "phaseDiscard" && event.cards2.filterInD("d").length > 0;
        },
        async content(event, trigger, player) {
          const result = await player.chooseButton({
            createDialog: ["\u622A\u7CAE\uFF1A\u662F\u5426\u83B7\u5F97\u4E00\u5F20\u724C?", trigger.cards2.filterInD("d")],
            ai: (button) => get.value(button.link, _status.event.player)
          }).forResult();
          if (!result.bool) {
            return;
          }
          player.logSkill("jieliang", trigger.player);
          await player.gain({ cards: result.links, animate: "gain2" });
        }
      }
    }
  },
  quanjiu: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if ((card.name === "jiu" || card.name === "xujiu") && get.name(card) === "sha") {
          return num + 0.5;
        }
      },
      cardname(card, player, name) {
        if (card.name === "jiu" || card.name === "xujiu") {
          return "sha";
        }
      }
    },
    trigger: { player: "useCard1" },
    forced: true,
    filter(event, player) {
      return event.addCount !== false && event.card.isCard && event.card.name === "sha" && event.cards.length === 1 && (event.cards[0].name === "jiu" || event.cards[0].name === "xujiu");
    },
    async content(event, trigger, player) {
      trigger.addCount = false;
      const stat = player.getStat().card;
      const name = trigger.card.name;
      if (typeof stat[name] === "number") {
        stat[name]--;
      }
    }
  },
  //辛评
  fuyuan: {
    audio: 2,
    trigger: { player: ["useCard", "respond"] },
    filter(event, player) {
      const target = _status.currentPhase;
      return target && target !== player && target.isIn();
    },
    logTarget(event, player) {
      const target = _status.currentPhase;
      return target.countCards("h") < player.countCards("h") ? target : player;
    },
    check(event, player) {
      const target = lib.skill.fuyuan.logTarget(event, player);
      return get.attitude(player, target) > 0;
    },
    prompt: "\u662F\u5426\u53D1\u52A8\u3010\u8F85\u8881\u3011\uFF1F",
    prompt2(event, player) {
      const target = lib.skill.fuyuan.logTarget(event, player);
      return `\u4EE4${get.translation(target)}${target === player ? "\uFF08\u4F60\uFF09" : ""}\u6478\u4E00\u5F20\u724C`;
    },
    async content(event, trigger, player) {
      await lib.skill.fuyuan.logTarget(trigger, player).draw();
    }
  },
  zhongjie: {
    audio: 2,
    trigger: { player: "die" },
    forceDie: true,
    skillAnimation: true,
    animationColor: "gray",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai: (target) => get.attitude(_status.event.player, target)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.gainMaxHp();
      await target.recover();
      await target.draw();
    }
  },
  //张宁
  tianze: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      if (player === event.player || !event.player.isIn() || player.hasSkill("tianze_block")) {
        return false;
      }
      let evt = event.getParent("phaseUse");
      if (!evt || evt.player !== event.player) {
        return false;
      }
      return get.color(event.card) === "black" && event.player.hasHistory("lose", (event2) => {
        return event2 && event2.hs.length && (event2.relatedEvent || event2.getParent()) === event;
      }) && event.player.getHistory("useCard", (event2) => {
        return event2.getParent("phaseUse") === evt && get.color(event2.card) === "black";
      }).indexOf(event) === 0 && player.hasCard((card) => {
        if (_status.connectMode && get.position(card) == "h") {
          return true;
        }
        return get.color(card, player) == "black";
      }, "he");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(
        "he",
        "chooseonly",
        function(card, player2) {
          return get.color(card, player2) == "black";
        },
        get.prompt(event.skill, trigger.player),
        "\u5F03\u7F6E\u4E00\u5F20\u9ED1\u8272\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3"
      ).set("ai", function(card) {
        if (!_status.event.goon) {
          return 0;
        }
        return 8 - get.value(card);
      }).set("goon", get.damageEffect(trigger.player, player, player) > 0).set("logSkill", [event.skill, trigger.player]).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      await player.discard(event.cards);
      player.addTempSkill("tianze_block");
      if (get.mode() != "identity" || player.identity != "nei") {
        player.addExpose(0.2);
      }
      await trigger.player.damage();
      await game.delayx();
    },
    group: "tianze_draw",
    subSkill: {
      block: { charlotte: true },
      draw: {
        audio: "tianze",
        trigger: { global: "judgeEnd" },
        forced: true,
        locked: false,
        filter(event, player) {
          return event.player != player && event.result && event.result.color == "black";
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  difa: {
    audio: 2,
    trigger: { player: "gainAfter" },
    filter(event, player) {
      if (player != _status.currentPhase) {
        return false;
      }
      var hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      for (var i of event.cards) {
        if (hs.includes(i) && get.color(i, player) == "red" && lib.filter.cardDiscardable(i, player, "difa")) {
          return true;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      let hs = player.getCards("h"), cards = trigger.cards.filter(function(i) {
        return hs.includes(i) && get.color(i, player) == "red" && lib.filter.cardDiscardable(i, player, "difa");
      }), tricks = [];
      for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
        let card = ui.cardPile.childNodes[i], type = get.type2(card, false);
        if (type != "trick" || tricks.includes(type)) {
          continue;
        }
        tricks.push([card.name, get.event().player.getUseValue(card)]);
      }
      for (let i = 0; i < ui.discardPile.childNodes.length; i++) {
        let card = ui.discardPile.childNodes[i], type = get.type2(card, false);
        if (type != "trick" || tricks.includes(type)) {
          continue;
        }
        tricks.push([card.name, get.event().player.getUseValue(card)]);
      }
      tricks.sort((a, b) => b[1] - a[1]);
      let result = await player.chooseToDiscard(get.prompt2(event.skill), (card) => {
        return get.event().cards.includes(card);
      }).set("ai", (card) => {
        let val = get.event().val;
        if (typeof val !== "number") {
          return 0;
        }
        return val - get.value(card);
      }).set(
        "val",
        (function() {
          if (!tricks.length) {
            return false;
          }
          return 3 * tricks[0][1];
        })()
      ).set("cards", cards).set("chooseonly", true).forResult();
      event.result = {
        bool: result.bool,
        cards: result.cards,
        cost_data: tricks
      };
    },
    usable: 1,
    async content(event, trigger, player) {
      await player.discard(event.cards);
      let list = lib.inpile.filter(function(i) {
        return get.type2(i, false) == "trick";
      });
      if (!list.length) {
        return;
      }
      const result = await player.chooseButton(["\u9009\u62E9\u83B7\u5F97\u4E00\u79CD\u9526\u56CA\u724C", [list.map((i) => ["\u9526\u56CA", "", i]), "vcard"]], true).set("ai", function(button) {
        var name = button.link[2];
        for (let i of get.event().list) {
          if (i[0] == name) {
            return i[1];
          }
        }
        return 0;
      }).set("list", event.cost_data).forResult();
      if (result.bool) {
        let card = get.cardPile((i) => {
          return i.name == result.links[0][2];
        });
        if (card) {
          await player.gain(card, "gain2");
        }
      }
    }
  },
  //童渊
  chaofeng: {
    audio: 2,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      return player.countCards("h") > 0 && player.isPhaseUsing() && !player.hasSkill("chaofeng_used");
    },
    popup: false,
    async cost(event, trigger, player) {
      let str = "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u6478\u4E00\u5F20\u724C", color, type;
      if (trigger.card) {
        type = get.type2(trigger.card, false);
        color = get.color(trigger.card, false);
        if (color != "none") {
          str += "\uFF1B\u82E5\u5F03\u7F6E" + get.translation(color) + "\u724C\u5219\u6539\u4E3A\u6478\u4E24\u5F20\u724C";
        }
        if (type) {
          str += "\uFF1B\u82E5\u5F03\u7F6E\u7C7B\u578B\u4E3A" + get.translation(type) + "\u7684\u724C\u5219\u4F24\u5BB3+1";
        }
      }
      const next = player.chooseToDiscard("h", get.prompt(event.skill, trigger.player), str);
      next.set("ai", (card) => {
        const { player: player2, att, color: color2, type: type2 } = get.event();
        let val = 4.2 - get.value(card);
        if (get.color(card) == color2) {
          val += 3;
        }
        if (get.type2(card) == type2) {
          if (att < 0) {
            val += 4;
          } else if (att === 0) {
            val += 2;
          } else {
            val = 0;
          }
        }
        return val;
      });
      next.set("att", get.attitude(player, trigger.player));
      next.logSkill = ["chaofeng", trigger.player];
      if (color != "none") {
        next.set("color", color);
      }
      if (type) {
        next.set("type", type);
      }
      event.result = await next.forResult();
      event.result.cost_data = [color, type];
    },
    async content(event, trigger, player) {
      player.addTempSkill(event.name + "_used", "phaseUseEnd");
      const {
        cards: [card],
        cost_data: [color, type]
      } = event;
      await player.draw(color && get.color(card, card.original == "h" ? player : false) == color ? 2 : 1);
      if (type && get.type2(card, card.original == "h" ? player : false) == type) {
        trigger.num++;
      }
    },
    subSkill: { used: { charlotte: true } }
  },
  chuanshu: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "die"] },
    limited: true,
    forceDie: true,
    filter(event, player) {
      return player.isDamaged() && (event.name == "die" || player.isIn()) && game.hasPlayer((current) => current != player);
    },
    skillAnimation: true,
    animationColor: "gray",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt2(event.skill)).set("ai", (target) => {
        return get.attitude(get.player(), target);
      }).set("forceDie", true).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      player.awakenSkill(event.name);
      const {
        targets: [target]
      } = event;
      await target.addSkills("chaofeng");
      if (player.isIn()) {
        await player.addSkills((_a = get.info(event.name).derivation) == null ? void 0 : _a.slice(1));
      }
    },
    derivation: ["chaofeng", "ollongdan", "drlt_congjian", "chuanyun"],
    ai: {
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (target.isHealthy() && target.maxHp > 1 && game.hasPlayer((current) => current != target && get.attitude(current, target) > 0)) {
              return [1, 1.6];
            }
          } else if (get.tag(card, "recover") && target.getDamagedHp() == 1) {
            return [0, 0];
          }
        }
      }
    }
  },
  longdan_tongyuan: { audio: true },
  ocongjian_tongyuan: { audio: true },
  chuanyun: {
    audio: true,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name === "sha" && event.target.hasCards("e");
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const target = trigger.target;
      const card = target.getCards("e").randomGet();
      if (card) {
        await target.discard({ cards: [card] });
      }
    }
  },
  //南华老仙
  jinghe: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return !player.hasSkill("jinghe_clear");
    },
    selectCard() {
      if (ui.selected.targets.length) {
        return [ui.selected.targets.length, 4];
      }
      return [1, 4];
    },
    selectTarget() {
      return ui.selected.cards.length;
    },
    filterTarget: true,
    filterCard(card) {
      if (ui.selected.cards.length) {
        const name = get.name(card);
        for (const selectedCard of ui.selected.cards) {
          if (get.name(selectedCard) === name) {
            return false;
          }
        }
      }
      return true;
    },
    check(card) {
      const player = _status.event.player;
      if (game.countPlayer((current) => get.attitude(player, current) > 0) > ui.selected.cards.length) {
        return 1;
      }
      return 0;
    },
    position: "h",
    complexCard: true,
    discard: false,
    lose: false,
    delay: false,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const { cards, targets } = event;
      const showEvent = player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u7ECF\u5408\u3011`);
      const skills2 = lib.skill.jinghe.derivation.randomGets(4);
      player.addTempSkill("jinghe_clear", { player: "phaseBegin" });
      targets.sortBySeat();
      await showEvent;
      for (const target of targets) {
        const result = await target.chooseControl({
          controls: [...skills2, "cancel2"],
          choiceList: skills2.map((skill2) => `<div class="skill">\u3010${get.translation(lib.translate[`${skill2}_ab`] || get.translation(skill2).slice(0, 2))}\u3011</div><div>${get.skillInfoTranslation(skill2, player, false)}</div>`),
          displayIndex: false,
          prompt: "\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD"
        }).forResult();
        const skill = result.control;
        if (skill !== "cancel2") {
          skills2.remove(skill);
          await target.addAdditionalSkills(`jinghe_${player.playerid}`, skill, true);
        }
        if (target !== game.me && !target.isOnline2()) {
          await game.delayx();
        }
      }
    },
    ai: {
      threaten: 3,
      order: 10,
      result: {
        target: 1
      }
    },
    derivation: ["releiji", "rebiyue", "new_retuxi", "remingce", "xinzhiyan", "nhyinbing", "nhhuoqi", "nhguizhu", "nhxianshou", "nhlundao", "nhguanyue", "nhyanzheng"],
    subSkill: {
      clear: {
        onremove(player) {
          game.countPlayer((current) => current.removeAdditionalSkills(`jinghe_${player.playerid}`));
        }
      }
    }
  },
  gongxiu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.hasSkill("jinghe_clear");
    },
    async cost(event, trigger, player) {
      const list1 = [];
      const list2 = [];
      let addIndex = 0;
      const choices = [];
      for (const current of game.filterPlayer()) {
        if (current.additionalSkills[`jinghe_${player.playerid}`]) {
          list1.push(current);
        } else {
          list2.push(current);
        }
      }
      list1.sortBySeat();
      if (list1.length) {
        choices.push(`\u4EE4${get.translation(list1)}${list1.length > 1 ? "\u5404" : ""}\u6478\u4E00\u5F20\u724C`);
      } else {
        addIndex++;
      }
      list2.sortBySeat();
      if (list2.length) {
        choices.push(`\u4EE4${get.translation(list2)}${list2.length > 1 ? "\u5404" : ""}\u5F03\u7F6E\u4E00\u5F20\u624B\u724C`);
      }
      const result = await player.chooseControl({
        controls: ["cancel2"],
        choiceList: choices,
        prompt: get.prompt("gongxiu"),
        ai: () => {
          if (list2.filter((current) => get.attitude(player, current) <= 0 && !current.hasSkillTag("noh")).length - list1.length > 1) {
            return 1 - addIndex;
          }
          return 0;
        }
      }).forResult();
      if (result.control === "cancel2") {
        event.result = { bool: false };
        return;
      }
      const discard = result.index + addIndex !== 0;
      event.result = {
        bool: true,
        targets: discard ? list2 : list1,
        cost_data: discard
      };
    },
    async content(event, trigger, player) {
      if (event.cost_data) {
        const discardEvents = event.targets.map(
          (current) => current.chooseToDiscard({
            position: "h",
            forced: true
          })
        );
        await Promise.all(discardEvents);
        return;
      }
      await game.asyncDraw(event.targets);
      await game.delayx();
    },
    ai: {
      combo: "jinghe"
    }
  },
  nhyinbing: {
    trigger: { source: "damageBefore" },
    forced: true,
    filter(event, player) {
      return event.card && event.card.name === "sha";
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await trigger.player.loseHp(trigger.num);
    },
    group: "nhyinbing_draw",
    subSkill: {
      draw: {
        trigger: { global: "loseHpAfter" },
        forced: true,
        filter(event, player) {
          return player !== event.player;
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    },
    ai: {
      jueqing: true
    }
  },
  nhhuoqi: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("he");
    },
    position: "he",
    filterCard: true,
    filterTarget(card, player, target) {
      return target.isMinHp();
    },
    check(card) {
      return 7 - get.value(card);
    },
    async content(event, trigger, player) {
      await event.target.recover();
      await event.target.draw();
    },
    ai: {
      order: 1,
      tag: {
        draw: 1,
        recover: 1
      },
      result: {
        target(player, target) {
          if (target.isDamaged()) {
            return 3;
          }
          if (ui.selected.cards.length) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  nhguizhu: {
    trigger: { global: "dying" },
    usable: 1,
    logTarget: "player",
    frequent: true,
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  nhxianshou: {
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    async content(event, trigger, player) {
      await event.target.draw(event.target.isHealthy() ? 2 : 1);
    },
    ai: {
      order: 1,
      tag: {
        draw: 1
      },
      result: {
        target(player, target) {
          return target.isHealthy() ? 2 : 0.5;
        }
      }
    }
  },
  nhlundao: {
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.source && player !== event.source && player.countCards("h") !== event.source.countCards("h");
    },
    logTarget: "source",
    check(event, player) {
      return player.countCards("h") < event.source.countCards("h") || get.effect(event.source, { name: "guohe_copy2" }, player, player) > 0;
    },
    async content(event, trigger, player) {
      if (player.countCards("h") > trigger.source.countCards("h")) {
        await player.draw();
      } else {
        await player.discardPlayerCard({ target: trigger.source, position: "he", forced: true });
      }
    }
  },
  nhguanyue: {
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    async content(event, trigger, player) {
      var _a;
      const cards = get.cards(2, true);
      const result = await player.chooseButton(["\u89C2\u6708\uFF1A\u9009\u62E9\u83B7\u5F97\u4E00\u5F20\u724C", cards.slice(0)], true).set("ai", function(button) {
        return get.value(button.link, _status.event.player);
      }).forResult();
      if (result.bool && ((_a = result.links) == null ? void 0 : _a.length)) {
        await player.gain(result.links, "gain2");
      }
    }
  },
  nhyanzheng: {
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    filter(event, player) {
      return player.hasCards("h");
    },
    async content(event, trigger, player) {
      const num = player.countCards("h") - 1;
      const goon = game.countPlayer((current) => get.damageEffect(current, player, player) > 0) >= Math.min(3, num);
      const cardResult = await player.chooseCard({
        position: "h",
        prompt: get.prompt("nhyanzheng"),
        ai: (card) => {
          if (_status.event.goon) {
            return Math.max(1, get.value(card));
          }
          return 0;
        }
      }).set("goon", goon).forResult();
      if (!cardResult.bool) {
        return;
      }
      player.logSkill("nhyanzheng");
      const cards = player.getCards("h", (card) => card !== cardResult.cards[0] && lib.filter.cardDiscardable(card, player, "nhyanzheng"));
      if (!cards.length) {
        return;
      }
      await player.discard({ cards });
      const targetNum = Math.min(cards.length, game.countPlayer());
      const targetResult = await player.chooseTarget({
        selectTarget: [1, targetNum],
        forced: true,
        prompt: `\u5BF9${targetNum > 1 ? "\u81F3\u591A" : ""}${get.cnNumber(targetNum)}\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3`,
        ai: (target) => {
          const player2 = _status.event.player;
          return get.damageEffect(target, player2, player2);
        }
      }).forResult();
      if (!targetResult.bool) {
        return;
      }
      const targets = targetResult.targets.sortBySeat();
      player.line(targets, "green");
      for (const target of targets) {
        await target.damage();
      }
    }
  },
  //樊稠
  xinxingluan: {
    audio: "xinfu_xingluan",
    usable: 1,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return player.isPhaseUsing();
    },
    async cost(event, trigger, player) {
      const choiceList = ["\u89C2\u770B\u724C\u5806\u4E2D\u4E24\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20", "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\u6216\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C", "\u83B7\u5F97\u573A\u4E0A\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C"];
      const choices = ["\u9009\u9879\u4E00"];
      if (game.hasPlayer((current) => current !== player && current.countCards("he") > 0)) {
        choices.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      if (game.hasPlayer((current) => current.hasCard((card) => get.number(card) === 6 && lib.filter.canBeGained(card, current, player), "ej"))) {
        choices.push("\u9009\u9879\u4E09");
      } else {
        choiceList[2] = `<span style="opacity:0.5">${choiceList[2]}</span>`;
      }
      const result = await player.chooseControl({
        controls: [...choices, "cancel2"],
        choiceList,
        prompt: get.prompt(event.skill),
        ai: () => {
          if (game.hasPlayer((current) => {
            if (current === player) {
              return false;
            }
            const att = -get.sgn(get.attitude(player, current) - 0.1);
            return current.hasCard((card) => get.number(card) === 6 && lib.filter.canBeGained(card, current, player) && get.sgn(get.useful(card, current)) === att, "ej");
          })) {
            return "\u9009\u9879\u4E09";
          }
          if (game.hasPlayer((target) => {
            if (target === player) {
              return false;
            }
            const att = get.attitude(player, target);
            return att < 0 && target.countCards("he") > 0 && !target.hasCard((card) => get.value(card, target) <= 0, "he");
          })) {
            return "\u9009\u9879\u4E8C";
          }
          return "\u9009\u9879\u4E00";
        }
      }).forResult();
      if (result.control === "cancel2") {
        return;
      }
      const results = { bool: true, cost_data: { index: choices.indexOf(result.control) } };
      if (results.cost_data.index === 1) {
        const { targets } = await player.chooseTarget({
          prompt: "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\uFF0C\u5426\u5219\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C",
          forced: true,
          filterTarget: (_card, player2, current) => current !== player2 && current.countCards("he") > 0,
          ai: (target) => {
            const att = get.attitude(player, target);
            if (att >= 0) {
              return 0;
            }
            if (!target.hasCard((card) => get.value(card, target) <= 0, "he")) {
              return -att / Math.sqrt(target.countCards("he"));
            }
            return 0;
          }
        }).forResult();
        results.targets = targets;
      } else if (results.cost_data.index === 2) {
        const { targets } = await player.chooseTarget({
          prompt: "\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u6216\u5224\u5B9A\u533A\u5185\u70B9\u6570\u4E3A6\u7684\u724C",
          forced: true,
          filterTarget: (_card, player2, current) => current.hasCard((card) => get.number(card) === 6 && lib.filter.canBeGained(card, current, player2), "ej"),
          ai: (target) => {
            const att = -get.sgn(get.attitude(player, target) - 0.1);
            const cards = target.getCards("ej", (card) => get.number(card) === 6 && lib.filter.canBeGained(card, target, player));
            let max = 0;
            for (const card of cards) {
              const num = get.useful(card, target) * att;
              if (num > max) {
                max = num;
              }
              return max;
            }
          }
        }).forResult();
        results.targets = targets;
      }
      event.result = results;
    },
    async content(event, trigger, player) {
      const { index } = event.cost_data;
      if (index === 2) {
        const target = event.targets[0];
        await player.gainPlayerCard({
          target,
          position: "ej",
          forced: true,
          filterButton: (button) => get.number(button.link) === 6
        });
        return;
      }
      if (index === 1) {
        const target = event.targets[0];
        const discardResult = await target.chooseToDiscard({
          position: "he",
          prompt: `\u5F03\u7F6E\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\uFF0C\u5426\u5219\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`,
          filterCard: (card) => get.number(card) === 6,
          ai: (card) => 8 - get.value(card)
        }).forResult();
        if (discardResult.bool) {
          return;
        }
        const giveResult = await target.chooseCard({
          position: "he",
          forced: true,
          prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`
        }).forResult();
        if (giveResult.bool) {
          await target.give(giveResult.cards, player, "giveAuto");
        }
        return;
      }
      const cards = [];
      for (let i = 0; i < 2; i++) {
        const card = get.cardPile2((card2) => !cards.includes(card2) && get.number(card2) === 6);
        if (!card) {
          break;
        }
        cards.push(card);
      }
      if (!cards.length) {
        await player.draw(6);
        return;
      }
      let gainCards = cards;
      if (cards.length > 1) {
        const buttonResult = await player.chooseButton({
          createDialog: ["\u5174\u4E71\uFF1A\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20", cards],
          forced: true,
          ai: (button) => get.value(button.link, player)
        }).forResult();
        if (!buttonResult.bool) {
          return;
        }
        gainCards = buttonResult.links;
      }
      await player.gain({ cards: gainCards, animate: "gain2" });
    }
  },
  rexingluan: {
    audio: "xinfu_xingluan",
    usable: 1,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return event.targets && event.targets.length === 1 && typeof get.number(event.card, false) === "number" && player.isPhaseUsing();
    },
    async cost(event, trigger, player) {
      const num = get.number(trigger.card, false);
      const nums = get.strNumber(num);
      const list = game.filterPlayer((current) => current.hasCard((card) => get.number(card) === num && lib.filter.canBeGained(card, current, player), "ej"));
      let result;
      if (list.length) {
        result = await player.chooseTarget({
          prompt: get.prompt(event.skill),
          prompt2: `\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u6216\u5224\u5B9A\u533A\u5185\u7684\u4E00\u5F20\u70B9\u6570\u4E3A${nums}\u7684\u724C\uFF0C\u6216\u76F4\u63A5\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u70B9\u6570\u4E3A${nums}\u7684\u724C`,
          selectTarget: [0, 1],
          filterTarget: (_card, _player, target) => list.includes(target),
          ai: (target) => {
            if (!target) {
              return 1;
            }
            const att = -get.sgn(get.attitude(player, target));
            if (target.hasCard((card) => get.number(card) === num && get.effect(target, card, target, player) < 0, "j")) {
              return 1.2 * Math.abs(get.attitude(player, target));
            }
            if (target.hasCard((card) => get.number(card) === num && get.sgn(get.value(card, target) + 0.1) === att, "e")) {
              return Math.abs(get.attitude(player, target));
            }
            return 0;
          }
        }).forResult();
      } else {
        result = await player.chooseBool({
          prompt: get.prompt(event.skill),
          prompt2: `\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u70B9\u6570\u4E3A${nums}\u7684\u724C`,
          ai: () => true
        }).forResult();
      }
      result.cost_data = num;
      event.result = result;
    },
    async content(event, trigger, player) {
      var _a;
      const num = event.cost_data;
      if ((_a = event.targets) == null ? void 0 : _a.length) {
        const target = event.targets[0];
        await player.gainPlayerCard({
          target,
          position: "ej",
          forced: true,
          filterButton: (button) => get.number(button.link) === num
        });
        return;
      }
      const card = get.cardPile2((i) => get.number(i, false) === num, "random");
      if (!card) {
        return;
      }
      await player.gain({ cards: [card], animate: "gain2" });
    }
  },
  //杜夫人
  yise: {
    audio: 2,
    trigger: {
      global: "gainAfter",
      player: "loseAsyncAfter"
    },
    filter(event, player, name, target) {
      if (event.name == "loseAsync") {
        if (event.type != "gain") {
          return false;
        }
      }
      return target == null ? void 0 : target.isIn();
    },
    getIndex(event, player) {
      var _a, _b;
      const cards = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2;
      if (!(cards == null ? void 0 : cards.length)) {
        return false;
      }
      return game.filterPlayer((current) => {
        var _a2, _b2;
        if (current == player) {
          return false;
        }
        return (_b2 = (_a2 = event.getg) == null ? void 0 : _a2.call(event, current)) == null ? void 0 : _b2.some((card) => {
          if (!cards.includes(card)) {
            return false;
          }
          return get.color(card, player) == "red" && current.isDamaged() || get.color(card, player) == "black";
        });
      }).sortBySeat();
    },
    async cost(event, trigger, player) {
      const target = event.indexedData;
      const colors = ["red", "black"].filter((color) => trigger.getg(target).some((card) => trigger.getl(player).cards2.includes(card) && get.color(card, player) == color));
      const result = await player.chooseButton(
        [
          get.prompt(event.skill, target),
          [
            [
              ["recover", `\u4EE4${get.translation(target)}\u56DE\u590D1\u70B9\u4F53\u529B`],
              ["damage", `\u4EE4${get.translation(target)}\u4E0B\u6B21\u53D7\u5230\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1`]
            ],
            "textbutton"
          ]
        ],
        [1, colors.length]
      ).set("filterButton", (button) => {
        const { player: player2, target: target2, colors: colors2 } = get.event();
        const link = button.link;
        if (link == "recover") {
          return colors2.includes("red") && target2.isDamaged();
        }
        return colors2.includes("black");
      }).set("ai", (button) => {
        const { player: player2, target: target2, colors: colors2 } = get.event();
        const link = button.link;
        if (link == "recover" && get.recoverEffect(target2, player2, player2) > 0) {
          return 2;
        }
        if (link == "damage" && get.attitude(player2, target2) < 0) {
          return 1;
        }
        return 0;
      }).set("target", target).set("colors", colors).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        cost_data: result == null ? void 0 : result.links,
        targets: [target]
      };
    },
    async content(event, trigger, player) {
      const { indexedData: target, cost_data } = event;
      if (cost_data.includes("recover")) {
        await target.recover();
      }
      if (cost_data.includes("damage")) {
        target.addSkill(event.name + "_damage");
        target.addMark(event.name + "_damage", 1, false);
        game.log(target, "\u4E0B\u4E00\u6B21\u53D7\u5230\u3010\u6740\u3011\u7684\u4F24\u5BB3", "#g+1");
      }
    },
    subSkill: {
      damage: {
        charlotte: true,
        onremove: true,
        trigger: { player: "damageBegin3" },
        filter(event, player) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) == "sha";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        intro: { content: "\u4E0B\u4E00\u6B21\u53D7\u5230\u6740\u7684\u4F24\u5BB3+#" }
      }
    }
  },
  shunshi: {
    audio: 2,
    trigger: { player: ["damageEnd", "phaseZhunbeiBegin"] },
    filter(event, player) {
      return (event.name != "damage" || player != _status.currentPhase) && player.countCards("he") > 0 && game.hasPlayer((current) => current != player && current != event.source);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard: true,
        filterTarget(card, player2, target) {
          return target != player2 && target != _status.event.source;
        },
        position: "he",
        source: trigger.source,
        ai1(card) {
          const { player: player2, source } = get.event();
          if (player2.hasSkill("yise")) {
            if (get.color(card, player2) == "red" && game.hasPlayer((current) => {
              return current != player2 && current != source && current.isDamaged() && get.recoverEffect(current, player2, player2) > 0;
            })) {
              return 10 - get.value(card);
            }
            if (get.color(card, player2) == "black") {
              return 4 - get.value(card);
            }
          }
          return 8 - get.value(card);
        },
        ai2(target) {
          const player2 = get.player(), card = ui.selected.cards[0];
          if (player2.hasSkill("yise")) {
            if (get.color(card) == "red" && target.isDamaged()) {
              return 2 * get.recoverEffect(target, player2, player2);
            }
            if (get.color(card) == "black") {
              return -get.attitude(player2, target);
            }
          }
          if (get.value(card, target) < 0) {
            return -get.attitude(player2, target);
          }
          if (get.value(card, target) < 1) {
            return 0.01 * -get.attitude(player2, target);
          }
          return Math.max(1, get.value(card, target) - get.value(card, player2)) * get.attitude(player2, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      await player.give(event.cards, event.targets[0]);
      player.addMark(event.name + "_mark", 1, false);
      player.addTempSkill(event.name + "_mark", { player: "phaseEnd" });
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        trigger: { player: "phaseDrawBegin2" },
        filter(event, player) {
          return !event.numFixed;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
        },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("shunshi_mark");
          },
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("shunshi_mark");
            }
          }
        },
        intro: { content: "\u62E5\u6709#\u5C42\u201C\u987A\u4E16\u201D\u6548\u679C" }
      }
    }
  },
  xianwei: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.hasEnabledSlot();
    },
    async content(event, trigger, player) {
      const disableResult = await player.chooseToDisable({
        ai: (event2, player2, list) => {
          const getVal = (num2) => {
            const card2 = player2.getEquip(num2);
            if (card2) {
              const val = get.value(card2);
              if (val > 0) {
                return 0;
              }
              return 5 - val;
            }
            switch (num2) {
              case "equip3":
                return 4.5;
              case "equip4":
                return 4.4;
              case "equip5":
                return 4.3;
              case "equip2":
                return (3 - player2.hp) * 1.5;
              case "equip1": {
                if (game.hasPlayer((current) => (get.realAttitude || get.attitude)(player2, current) < 0 && get.distance(player2, current) > 1)) {
                  return 0;
                }
                return 3.2;
              }
            }
          };
          list.sort((a, b) => getVal(b) - getVal(a));
          return list[0];
        }
      }).forResult();
      const cardType = disableResult.control;
      const num = player.countDisabledSlot();
      if (num < 5) {
        await player.draw(5 - num);
      }
      if (!game.hasPlayer((current) => current !== player)) {
        return;
      }
      const targetResult = await player.chooseTarget({
        filterTarget: lib.filter.notMe,
        forced: true,
        prompt: `\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4ECE\u724C\u5806\u4E2D\u4F7F\u7528\u4E00\u5F20${get.translation(cardType)}\u724C`,
        ai: (target2) => {
          const card2 = get.cardPile2((card3) => get.subtype(card3) === cardType && target2.canUse(card3, target2));
          if (!card2) {
            return 0;
          }
          return get.effect(target2, card2, target2, player);
        }
      }).forResult();
      if (!targetResult.bool) {
        return;
      }
      const target = targetResult.targets[0];
      player.line(target, "green");
      const card = get.cardPile2((card2) => get.subtype(card2) === cardType && target.canUse(card2, target));
      if (card) {
        await target.chooseUseTarget({ card, nopopup: true, forced: true });
      } else {
        await target.draw();
      }
    },
    group: "xianwei_all",
    subSkill: {
      all: {
        audio: "xianwei",
        trigger: { player: "disableEquipAfter" },
        forced: true,
        filter(event, player) {
          return !player.hasEnabledSlot();
        },
        async content(event, trigger, player) {
          await player.gainMaxHp(2);
          player.addSkill("xianwei_effect");
        }
      },
      effect: {
        charlotte: true,
        mark: true,
        intro: { content: "\u548C\u5176\u4ED6\u89D2\u8272\u89C6\u4E3A\u5728\u5F7C\u6B64\u7684\u653B\u51FB\u8303\u56F4\u5185" },
        mod: {
          inRange: () => true,
          inRangeOf: () => true
        }
      }
    }
  },
  rehuoshui: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      const num = Math.min(game.countPlayer() - 1, Math.max(1, player.getDamagedHp()));
      let prompt2;
      if (num > 1) {
        const descriptions = ["\u7B2C\u4E00\u540D\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F", "\uFF1B\u7B2C\u4E8C\u540D\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C", "\uFF1B\u7B2C\u4E09\u540D\u53CA\u4E4B\u540E\u89D2\u8272\u5F03\u7F6E\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C"];
        prompt2 = `\u9009\u62E9\u81F3\u591A${get.cnNumber(num)}\u540D\u5176\u4ED6\u89D2\u8272\u3002${descriptions.slice(0, Math.min(3, num)).join("")}\u3002`;
      } else {
        prompt2 = "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u672C\u56DE\u5408\u5185\u5931\u6548";
      }
      event.result = await player.chooseTarget({
        selectTarget: [1, num],
        prompt: get.prompt("rehuoshui"),
        prompt2,
        filterTarget: lib.filter.notMe,
        ai: (target) => {
          let attitude = -get.attitude(player, target);
          if (attitude <= 0) {
            return 0;
          }
          if (target.hasSkillTag("maixie") || target.hasSkill("maixie_hp") || target.hasSkill("maixie_defed")) {
            attitude *= 3;
          }
          return attitude / get.threaten(target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const targets = event.targets;
      targets[0].addTempSkill("fengyin");
      if ((_a = targets[1]) == null ? void 0 : _a.hasCards("h")) {
        const result = await targets[1].chooseCard({
          position: "h",
          forced: true,
          prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u624B\u724C`
        }).forResult();
        if (result.bool && ((_b = result.cards) == null ? void 0 : _b.length)) {
          await targets[1].give(result.cards, player);
        }
      }
      for (const target of targets.slice(2)) {
        const equipCount = target.countCards("e");
        if (equipCount > 0) {
          await target.chooseToDiscard({
            position: "e",
            forced: true,
            selectCard: equipCount
          });
        }
      }
      await game.delayx();
    }
  },
  reqingcheng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.reqingcheng.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasSex("male") && target.countCards("h") <= player.countCards("h");
    },
    async content(event, trigger, player) {
      await player.swapHandcards(event.target);
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          if (target.hasCards("h")) {
            return -Math.max(get.value(target.getCards("h"), player) - get.value(player.getCards("h"), player), 0);
          }
          return 0;
        }
      }
    }
  },
  //丘力居
  koulve: {
    audio: 2,
    trigger: { source: "damageSource" },
    logTarget: "player",
    filter(event, player) {
      return event.player.isDamaged() && event.player.countCards("h") > 0 && player.isPhaseUsing();
    },
    check(event, player) {
      if (player.hp === 1 && player.isHealthy()) {
        return false;
      }
      return get.attitude(player, event.player) <= 0;
    },
    async content(event, trigger, player) {
      var _a;
      const target = trigger.player;
      const result = await player.choosePlayerCard({
        target,
        position: "h",
        forced: true,
        selectButton: target.getDamagedHp()
      }).forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const cards = result.cards;
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u5BBC\u7565\u3011`);
      const gains = [];
      let red = false;
      for (const card of cards) {
        const type = get.type2(card, target);
        if ((type === "basic" || type === "trick") && get.tag(card, "damage") > 0) {
          gains.push(card);
        }
        if (!red && get.color(card, target) === "red") {
          red = true;
        }
      }
      if (gains.length) {
        await player.gain({ cards: gains, animate: "give" });
      }
      if (!red) {
        return;
      }
      if (player.isDamaged()) {
        await player.loseMaxHp();
      } else {
        await player.loseHp();
      }
      await player.draw(2);
    }
  },
  qljsuiren: {
    audio: 2,
    trigger: { player: "die" },
    forceDie: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.hasCards("h", (card) => {
        const type = get.type(card, null, player);
        return (type === "basic" || type === "trick") && get.tag(card, "damage") > 0;
      });
    },
    async cost(event, trigger, player) {
      const filterCard = (card) => {
        const type = get.type(card, null, player);
        return (type === "basic" || type === "trick") && get.tag(card, "damage") > 0;
      };
      const cards = player.getCards("h", filterCard);
      event.result = await player.chooseTarget({
        filterTarget: lib.filter.notMe,
        prompt: get.prompt(event.skill),
        prompt2: "\u5C06\u6240\u6709\u4F24\u5BB3\u6027\u57FA\u672C\u724C\u548C\u9526\u56CA\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
        ai: (target) => {
          let att = get.attitude(player, target);
          if (att <= 0) {
            return 0;
          }
          if (target.hasSkillTag("nogain")) {
            att /= 100;
          }
          let num = 0.1;
          for (const card of cards) {
            num += Math.max(0, target.getUseValue(card));
          }
          return num * att;
        }
      }).set("forceDie", true).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const filterCard = (card) => {
        const type = get.type(card, null, player);
        return (type === "basic" || type === "trick") && get.tag(card, "damage") > 0;
      };
      await player.give(player.getCards("h", filterCard), target, "give");
    }
  },
  //胡车儿
  redaoji: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      if (player === event.player || get.subtype(event.card, false) !== "equip1" || event.player.isDead() && !event.cards.filterInD().length) {
        return false;
      }
      const all = event.player.getAllHistory("useCard");
      for (const evt of all) {
        if (get.subtype(evt.card, false) === "equip1") {
          return evt === event;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      const cards = trigger.cards.filterInD();
      const list = [];
      const addIndex = cards.length ? 0 : 1;
      if (cards.length) {
        list.push(`\u83B7\u5F97${get.translation(cards)}`);
      }
      if (trigger.player.isIn()) {
        list.push(`\u4EE4${get.translation(trigger.player)}\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011`);
      }
      const result = await player.chooseControl({
        controls: ["cancel2"],
        choiceList: list,
        prompt: get.prompt(event.skill, trigger.player),
        ai: () => {
          if (addIndex === 0) {
            const choice = get.attitude(player, trigger.player) < 0 ? 1 : "cancel2";
            if (player.countMark("fuzhong") === 3) {
              return choice;
            }
            if (get.effect(trigger.targets[0], trigger.card, trigger.player, player) <= 0) {
              return 0;
            }
            return choice;
          }
          return get.attitude(player, trigger.player) < 0 ? 0 : "cancel2";
        }
      }).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        targets: [trigger.player],
        cost_data: {
          index: result.index + addIndex,
          cards
        }
      };
    },
    async content(event, trigger, player) {
      await game.delayx();
      if (event.cost_data.index === 0) {
        await player.gain({ cards: event.cost_data.cards, animate: "gain2" });
        return;
      }
      trigger.player.addTempSkill("redaoji2");
    }
  },
  redaoji2: {
    charlotte: true,
    mark: true,
    mod: {
      cardEnabled(card) {
        if (card.name === "sha") {
          return false;
        }
      },
      cardRespondable(card) {
        if (card.name === "sha") {
          return false;
        }
      }
    },
    intro: {
      content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u6740"
    }
  },
  fuzhong: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event, player) {
      return player.countMark("fuzhong") > 3;
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        filterTarget: lib.filter.notMe,
        prompt: "\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3",
        forced: true,
        ai: (target) => {
          const player2 = _status.event.player;
          return get.damageEffect(target, player2, player2);
        }
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.line(target);
        await target.damage({ nocard: true });
      }
      player.removeMark("fuzhong", 4);
    },
    marktext: "\u91CD",
    intro: { content: "mark" },
    group: ["fuzhong_gain", "fuzhong_yingzi"],
    mod: {
      maxHandcard(player, num) {
        if (player.countMark("fuzhong") > 2) {
          return num + 3;
        }
      },
      globalFrom(player, target, num) {
        if (player.countMark("fuzhong") > 1) {
          return num - 2;
        }
      }
    },
    subSkill: {
      gain: {
        audio: "fuzhong",
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        forced: true,
        filter(event, player) {
          return player !== _status.currentPhase && event.getg(player).length > 0;
        },
        async content(event, trigger, player) {
          player.addMark("fuzhong", 1);
        }
      },
      yingzi: {
        audio: "fuzhong",
        trigger: { player: "phaseDrawBegin2" },
        forced: true,
        filter(event, player) {
          return !event.numFixed && player.countMark("fuzhong") > 0;
        },
        async content(event, trigger, player) {
          trigger.num++;
        }
      }
    }
  },
  //董承
  xuezhao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.maxHp > 0 && player.hasCards("h");
    },
    filterCard: true,
    position: "h",
    filterTarget: lib.filter.notMe,
    selectTarget() {
      return [1, _status.event.player.maxHp];
    },
    check(card) {
      return 2 * (_status.event.player.maxHp + 2) - get.value(card);
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result = { bool: false };
      if (target.hasCards("he")) {
        result = await target.chooseCard({
          position: "he",
          prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u6216\u4E0D\u80FD\u54CD\u5E94\u5176\u4F7F\u7528\u7684\u724C\u76F4\u5230\u56DE\u5408\u7ED3\u675F`,
          ai: (card) => {
            const player2 = _status.event.player;
            const target2 = _status.event.getParent().player;
            const val = get.value(card);
            if (get.attitude(player2, target2) <= 0) {
              return -val;
            }
            if (get.name(card, target2) === "sha" && target2.hasValueTarget(card)) {
              return 30 - val;
            }
            return 20 - val;
          }
        }).forResult();
      }
      if (!result.bool) {
        player.addTempSkill("xuezhao_hit");
        player.markAuto("xuezhao_hit", [target]);
        return;
      }
      player.addTempSkill("xuezhao_sha");
      player.addMark("xuezhao_sha", 1, false);
      await target.give(result.cards, player);
      await target.draw();
    },
    async contentAfter(event, trigger, player) {
      if (!player.getHistory("gain", (evt) => evt.getParent("useSkill") === event.getParent("useSkill")).length) {
        await player.drawTo(player.maxHp);
      }
    },
    ai: {
      threaten: 2.4,
      order: 3.6,
      result: {
        player(player, target) {
          if (get.attitude(target, player) > 0) {
            if (target.hasCards("e", (card) => get.value(card, target) < 0)) {
              return 3;
            }
            return Math.sqrt(target.countCards("he"));
          }
          if (target.mayHaveShan(player, "use") && player.hasCards("hs", (card) => !ui.selected.cards.includes(card) && get.name(card) === "sha" && player.canUse(card, target) && get.effect(target, card, player, player) !== 0)) {
            return -Math.sqrt(Math.abs(get.attitude(player, target))) / 2;
          }
          return 0.1;
        }
      }
    },
    subSkill: {
      sha: {
        charlotte: true,
        onremove: true,
        marktext: "\u8840",
        intro: { content: "\u591A\u6740#\u5200\uFF0C\u8A93\u8BDB\u66F9\u8D3C\uFF01" },
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("xuezhao_sha");
            }
          }
        }
      },
      hit: {
        charlotte: true,
        onremove: true,
        marktext: "\u8BCF",
        intro: { content: "$\u7BE1\u6C49\uFF0C\u5176\u5FC3\u53EF\u8BDB\uFF01" },
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.directHit.addArray(player.getStorage("xuezhao_hit"));
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return player.getStorage("xuezhao_hit").includes(arg.target);
          }
        }
      }
    }
  },
  //唐姬
  kangge: {
    audio: 2,
    trigger: { player: "phaseBegin" },
    direct: true,
    filter(event, player) {
      return player.phaseNumber === 1 && !player.storage.kangge && game.hasPlayer((current) => current !== player);
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u3010\u6297\u6B4C\u3011\u7684\u76EE\u6807",
        prompt2: "\u5176\u4E8E\u56DE\u5408\u5916\u6478\u724C\u540E\uFF0C\u4F60\u6478\u7B49\u91CF\u7684\u724C\uFF1B\u5176\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE4\u5176\u56DE\u590D\u4F53\u529B\u81F31\u70B9\uFF1B\u5176\u6B7B\u4EA1\u540E\uFF0C\u4F60\u5F03\u7F6E\u6240\u6709\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B",
        filterTarget: lib.filter.notMe,
        forced: true,
        ai: (target2) => get.attitude(_status.event.player, target2)
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("kangge", target);
      if ((get.mode() !== "identity" || player.identity !== "nei") && (target.identityShown || typeof target.ai.expose === "number" && target.ai.expose > 0.5)) {
        player.addExpose(0.4);
      }
      player.addSkill("kangge_clear");
      player.storage.kangge = target;
      player.markSkill("kangge");
      await game.delayx();
    },
    intro: { content: "\u5DF2\u6307\u5B9A$\u4E3A\u76EE\u6807" },
    group: ["kangge_draw", "kangge_dying", "kangge_die"],
    subSkill: {
      draw: {
        audio: "kangge",
        trigger: {
          global: ["gainAfter", "loseAsyncAfter"]
        },
        forced: true,
        filter(event, player) {
          if (player.countMark("kangge_draw") >= 3) {
            return false;
          }
          const target = player.storage.kangge;
          return target && target !== _status.currentPhase && event.getg(target).length > 0;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const num = Math.min(3 - player.countMark("kangge_draw"), trigger.getg(player.storage.kangge).length);
          player.addMark("kangge_draw", num, false);
          await player.draw(num);
        }
      },
      clear: {
        trigger: { global: "phaseBeginStart" },
        forced: true,
        firstDo: true,
        popup: false,
        charlotte: true,
        filter(event, player) {
          return player.countMark("kangge_draw") > 0;
        },
        async content(event, trigger, player) {
          player.removeMark("kangge_draw", player.countMark("kangge_draw"), false);
        }
      },
      dying: {
        audio: "kangge",
        trigger: { global: "dying" },
        logTarget: "player",
        filter(event, player) {
          return event.player === player.storage.kangge && event.player.hp < 1 && !player.hasSkill("kangge_temp");
        },
        check(event, player) {
          return get.attitude(player, event.player) > 0;
        },
        prompt2: "\u4EE4\u5176\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F31\u70B9",
        async content(event, trigger, player) {
          player.addTempSkill("kangge_temp", "roundStart");
          await trigger.player.recover(1 - trigger.player.hp);
        }
      },
      temp: {},
      die: {
        audio: "kangge",
        trigger: { global: "dieAfter" },
        filter(event, player) {
          return event.player === player.storage.kangge;
        },
        forced: true,
        async content(event, trigger, player) {
          const cards = player.getCards("he");
          if (cards.length) {
            await player.discard({ cards });
          }
          await player.loseHp();
        }
      }
    },
    ai: {
      threaten: 2
    }
  },
  jielie: {
    audio: 2,
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      return (!event.source || event.source !== player && event.source !== player.storage.kangge) && player.storage.kangge && player.storage.kangge.isIn();
    },
    async cost(event, trigger, player) {
      const result = await player.chooseControl({
        controls: [...lib.suit, "cancel2"],
        prompt: get.prompt("jielie"),
        prompt2: `\u9632\u6B62\u4F24\u5BB3\u5E76\u6539\u4E3A\u5931\u53BB\u7B49\u91CF\u4F53\u529B\uFF0C\u4E14\u4EE4${get.translation(player.storage.kangge)}\u4ECE\u5F03\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u7B49\u91CF\u7684\u82B1\u8272\u724C`,
        ai: () => {
          if (get.attitude(player, player.storage.kangge) <= 0) {
            return "cancel2";
          }
          return lib.suit.randomGet();
        }
      }).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        cost_data: {
          suit: result.control
        }
      };
    },
    logTarget(_event, player) {
      return player == null ? void 0 : player.storage.kangge;
    },
    async content(event, trigger, player) {
      const { suit } = event.cost_data;
      trigger.cancel();
      await player.loseHp(trigger.num);
      const cards = [];
      while (cards.length < trigger.num) {
        const card = get.discardPile((card2) => get.suit(card2, false) === suit && !cards.includes(card2), "random");
        if (card) {
          cards.push(card);
        } else {
          break;
        }
      }
      if (cards.length) {
        await player.storage.kangge.gain({
          cards,
          animate: "gain2"
        });
      }
    }
  },
  //张横
  dangzai: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return !player.isDisabledJudge() && game.hasPlayer(function(current) {
        return current != player && current.countCards("j", function(card) {
          return player.canAddJudge(card);
        }) > 0;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        function(card, player2, target) {
          return target != player2 && target.countCards("j", function(card2) {
            return player2.canAddJudge(card2);
          }) > 0;
        },
        get.prompt(event.skill),
        "\u5C06\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5224\u5B9A\u533A\u5185\u7684\u4EFB\u610F\u5F20\u724C\u79FB\u52A8\u5230\u4F60\u7684\u5224\u5B9A\u533A\u5185"
      ).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.choosePlayerCard(target, "j", true, [1, Infinity]).set("filterButton", function(button) {
        return _status.event.player.canAddJudge(button.link);
      }).forResult();
      if (result.bool && result.cards) {
        while (result.cards.length) {
          const card = result.cards.shift();
          target.$give(card, player);
          await game.delay();
          const name = card.viewAs || card.name;
          if (card.name != name) {
            await player.addJudge(name, card);
          } else {
            await player.addJudge(card);
          }
        }
      }
    }
  },
  liangjue: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    getIndex(event, player, triggername) {
      let num = 0;
      if (event.player == player) {
        if (event.name == "equip" && get.color(event.card, player) == "black") {
          num++;
        }
        if (event.name == "addJudge" && get.color(event.cards[0], player) == "black") {
          num++;
        }
      }
      if (!event.getl) {
        return num;
      }
      let evt = event.getl(player);
      if (evt.es && evt.es.length) {
        for (var i of evt.es) {
          if (get.color(i, player) == "black") {
            num++;
          }
        }
      }
      if (evt.js && evt.js.length) {
        for (var i of evt.js) {
          if (get.color(i, player) == "black") {
            num++;
          }
        }
      }
      return num;
    },
    async content(event, trigger, player) {
      await player.draw(2);
      if (player.hp > 1) {
        await player.loseHp();
      }
    }
  },
  //狼灭
  langmie: {
    audio: 2,
    trigger: { global: "phaseUseEnd" },
    filter(event, player) {
      if (player === event.player || !player.hasCards("he")) {
        return false;
      }
      const map = {};
      const list = event.player.getHistory("useCard", (evt) => {
        const phaseUseEvent = evt.getParent("phaseUse");
        return phaseUseEvent === event;
      });
      for (const evt of list) {
        const name = get.type2(evt.card, false);
        if (!map[name]) {
          map[name] = true;
          continue;
        }
        return true;
      }
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
    },
    group: "langmie_damage"
  },
  langmie_damage: {
    audio: "langmie",
    trigger: { global: "phaseEnd" },
    sourceSkill: "langmie",
    filter(event, player) {
      return event.player !== player && (event.player.getStat("damage") || 0) > 1 && player.hasCards("he");
    },
    async cost(event, trigger, player) {
      const next = player.chooseToDiscard({
        position: "he",
        chooseonly: true,
        prompt: get.prompt("langmie", trigger.player),
        prompt2: "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3",
        ai: (card) => {
          if (!_status.event.goon) {
            return 0;
          }
          return 7 - get.value(card);
        }
      }).set("goon", get.damageEffect(trigger.player, player, player) > 0);
      event.result = await next.forResult();
      event.result.targets = [trigger.player];
    },
    async content(event, trigger, player) {
      await player.discard(event.cards);
      await trigger.player.damage();
    },
    ai: { expose: 0.2 }
  },
  //牛金
  recuorui: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.hp > 0 && game.hasPlayer((current) => current !== player && current.hasGainableCards(player, "h"));
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasGainableCards(player, "h");
    },
    selectTarget() {
      return [1, _status.event.player.hp];
    },
    async content(event, trigger, player) {
      if (event.num === 0) {
        player.awakenSkill(event.name);
      }
      await player.gainPlayerCard({
        target: event.target,
        forced: true,
        position: "h"
      });
    },
    ai: {
      order: 10,
      result: {
        player: 1,
        target(player, target) {
          if (target.hasSkillTag("noh")) {
            return 0;
          }
          return -1;
        }
      }
    }
  },
  reliewei: {
    audio: 2,
    trigger: { global: "dying" },
    filter(event, player) {
      return player === _status.currentPhase || player.getHistory("useSkill", (evt) => evt.skill === "reliewei").length < player.getHp();
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //张邈
  mouni: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    filter(event, player) {
      return player.hasCards("h", "sha");
    },
    async content(event, trigger, player) {
      player.addSkill("mouni2");
      const result = await player.chooseTarget({
        prompt: get.prompt2("mouni"),
        filterTarget: lib.filter.notMe,
        ai: (target2) => {
          const player2 = _status.event.player;
          const cards2 = player2.getCards("h", "sha");
          if (get.attitude(player2, target2) >= 0 || !player2.canUse(cards2[0], target2, false) || !player2.hasJudge("lebu") && target2.mayHaveShan(player2, "use") && !player2.hasSkillTag(
            "directHit_ai",
            true,
            {
              target: target2,
              card: cards2[0]
            },
            true
          )) {
            return 0;
          }
          return get.effect(target2, cards2[0], player2, player2);
        }
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      event.target = target;
      player.logSkill("mouni", target);
      let cards = player.getCards("h", "sha");
      while (!event.mouni_dying) {
        const hs = player.getCards("h");
        cards = cards.filter(
          (card2) => hs.includes(card2) && get.name(card2, player) === "sha" && player.canUse(
            {
              name: "sha",
              nature: get.nature(card2, player),
              isCard: true,
              cards: [card2]
            },
            target,
            false
          )
        );
        if (!cards.length) {
          break;
        }
        const card = cards.randomRemove(1)[0];
        await player.useCard({
          card,
          targets: [target],
          addCount: false
        });
      }
      if (player.getHistory("useCard", (evt) => {
        return evt.getParent() === event && !player.getHistory("sourceDamage", (evt2) => evt.card === evt2.card).length;
      }).length) {
        player.skip("phaseUse");
        player.skip("phaseDiscard");
      }
      player.removeSkill("mouni2");
    }
  },
  mouni2: {
    charlotte: true,
    trigger: { global: "dying" },
    forced: true,
    firstDo: true,
    popup: false,
    sourceSkill: "mouni",
    filter(event, player) {
      const evt = event.getParent("mouni");
      return evt && evt.player === player && evt.target === event.player;
    },
    async content(event, trigger, player) {
      trigger.getParent("mouni").mouni_dying = true;
    }
  },
  zongfan: {
    derivation: "zhangu",
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return !player.getHistory("skipped").includes("phaseUse") && player.countHistory("useCard", (evt) => evt.getParent().name === "mouni") > 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = player.countCards("he");
      if (num > 0) {
        const result = await player.chooseCardTarget({
          prompt: "\u662F\u5426\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1F",
          selectCard: [1, num],
          filterCard: true,
          filterTarget: lib.filter.notMe,
          position: "he",
          allowChooseAll: true,
          ai1(card) {
            if (card.name === "du") {
              return 10;
            }
            if (ui.selected.cards.length && ui.selected.cards[0].name === "du") {
              return 0;
            }
            if (ui.selected.cards.length > 4 || !game.hasPlayer((current) => get.attitude(player, current) > 0 && !current.hasSkillTag("nogain"))) {
              return 0;
            }
            return 1 / Math.max(0.1, get.value(card));
          },
          ai2(target) {
            let att = get.attitude(player, target);
            if (ui.selected.cards[0].name === "du") {
              return -att;
            }
            if (target.hasSkillTag("nogain")) {
              att /= 6;
            }
            return att;
          }
        }).forResult();
        if (result.bool) {
          const cards = result.cards;
          const target = result.targets[0];
          const gainNum = Math.min(5, cards.length);
          await player.give(cards, target);
          await player.gainMaxHp(gainNum);
          await player.recover(gainNum);
        }
      }
      await player.changeSkills(["zhangu"], ["mouni"]);
    },
    ai: {
      combo: "mouni"
    }
  },
  zhangu: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.maxHp > 1 && (!player.hasCards("h") || !player.hasCards("e"));
    },
    async content(event, trigger, player) {
      const cards = [];
      const types = [];
      for (let i = 0; i < 3; i++) {
        const card = get.cardPile2((card2) => !cards.includes(card2) && !types.includes(get.type2(card2, false)));
        if (!card) {
          break;
        }
        cards.push(card);
        types.push(get.type2(card, false));
      }
      if (cards.length) {
        await player.gain({ cards, animate: "gain2" });
      }
      await player.loseMaxHp();
    }
  },
  //梁兴
  lulve: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      const hs = player.countCards("h");
      return hs > 1 && game.hasPlayer((target) => {
        const ts = target.countCards("h");
        return target !== player && ts > 0 && hs > ts;
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        prompt: get.prompt2("lulve"),
        filterTarget: (card, player2, target2) => {
          const hs = player2.countCards("h");
          const ts = target2.countCards("h");
          return target2 !== player2 && ts > 0 && hs > ts;
        },
        ai: (target2) => {
          const player2 = _status.event.player;
          const att = get.attitude(player2, target2);
          if (target2.isTurnedOver()) {
            return att / 10;
          }
          if (!player2.hasShan() && target2.canUse({ name: "sha", isCard: true }, player2, false) && get.effect(player2, { name: "sha", isCard: true }, target2, player2) < 0 && player2.hp < 4) {
            return 0;
          }
          return -att * Math.sqrt(target2.countCards("h"));
        }
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("lulve", target);
      const str = get.translation(player);
      const controlResult = await target.chooseControl({
        choiceList: [`\u5C06\u6240\u6709\u624B\u724C\u4EA4\u7ED9${str}\uFF0C\u7136\u540E\u5176\u5C06\u6B66\u5C06\u724C\u7FFB\u9762`, `\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9${str}\u4F7F\u7528\u3010\u6740\u3011`],
        ai: () => {
          const player2 = _status.event.player;
          const target2 = _status.event.getParent().player;
          if (player2.isTurnedOver()) {
            return 1;
          }
          if (!target2.hasShan() && player2.canUse({ name: "sha", isCard: true }, target2, false) && get.effect(target2, { name: "sha", isCard: true }, player2, player2) < 0) {
            return 0;
          }
          return Math.random() < 0.5 ? 0 : 1;
        }
      }).forResult();
      if (controlResult.index === 0) {
        await target.give(target.getCards("h"), player);
        await player.turnOver();
        return;
      }
      await target.turnOver();
      if (target.canUse({ name: "sha", isCard: true }, player, false)) {
        await target.useCard({
          card: { name: "sha", isCard: true },
          targets: [player],
          addCount: false
        });
      }
    }
  },
  lxzhuixi: {
    audio: 2,
    trigger: {
      player: "damageBegin3",
      source: "damageBegin1"
    },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return event.source && event.player.isTurnedOver() !== event.source.isTurnedOver();
    },
    async content(event, trigger, player) {
      trigger.num++;
    },
    ai: {
      combo: "lulve",
      halfneg: true
    }
  },
  //陶谦和曹嵩
  reyirang: {
    audio: "yirang",
    audioname: ["re_taoqian"],
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      if (!player.hasCards("he", (card) => get.type(card) !== "basic")) {
        return false;
      }
      return game.hasPlayer((current) => current !== player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: (_card, player2, target) => target !== player2,
        ai: (target) => (get.attitude(_status.event.player, target) - 2) * target.maxHp
      }).forResult();
    },
    async content(event, trigger, player) {
      const cards = player.getCards("he", (card) => get.type(card) !== "basic");
      const target = event.targets[0];
      await player.give(cards, target, "give");
      if (target.maxHp <= player.maxHp) {
        return;
      }
      await player.gainMaxHp({
        num: target.maxHp - player.maxHp,
        forced: true
      });
      await player.recover(cards.length);
    }
  },
  cslilu: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return !event.numFixed;
    },
    check(event, player) {
      return Math.min(player.maxHp, 5) - player.countCards("h") > 3 || game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0);
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      await player.drawTo(Math.min(player.maxHp, 5));
      const handCount = player.countCards("h");
      if (!handCount) {
        return;
      }
      let prompt = "\u5C06\u81F3\u5C11\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272";
      const markCount = player.countMark("cslilu");
      if (markCount < handCount) {
        if (markCount > 0) {
          prompt += `\u3002\u82E5\u7ED9\u51FA\u7684\u724C\u6570\u5927\u4E8E${get.cnNumber(markCount)}\u5F20\uFF0C\u5219\u4F60`;
        } else {
          prompt += "\uFF0C\u5E76";
        }
        prompt += "\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B";
      }
      const hasBeneficiary = game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain") && !current.hasJudge("lebu"));
      const goon = hasBeneficiary && markCount < handCount ? markCount + 1 : 1;
      const result = await player.chooseCardTarget({
        prompt,
        filterCard: true,
        filterTarget: lib.filter.notMe,
        selectCard: [1, Infinity],
        forced: true,
        ai1: (card) => {
          if (ui.selected.cards.length >= _status.event.goon) {
            return 0;
          }
          if (get.tag(card, "damage") && game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain") && !current.hasJudge("lebu") && current.hasValueTarget(card))) {
            return 1;
          }
          return 1 / Math.max(0.1, get.value(card));
        },
        ai2: (target) => Math.sqrt(5 - Math.min(4, target.countCards("h"))) * get.attitude(_status.event.player, target),
        allowChooseAll: true
      }).set("goon", goon).forResult();
      if (!result.bool) {
        return;
      }
      const currentMarkCount = player.countMark("cslilu");
      const giveEvent = player.give(result.cards, result.targets[0]);
      let gainMaxHpEvent;
      let recoverEvent;
      if (result.cards.length > currentMarkCount) {
        gainMaxHpEvent = player.gainMaxHp();
        recoverEvent = player.recover();
      }
      player.storage.cslilu = result.cards.length;
      player.markSkill("cslilu");
      await giveEvent;
      if (gainMaxHpEvent) {
        await gainMaxHpEvent;
        await recoverEvent;
      }
    }
  },
  csyizheng: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai: (target) => {
          if (target.isTurnedOver() || target.hasJudge("lebu")) {
            return 0;
          }
          return get.attitude(_status.event.player, target) * Math.max(0, target.countCards("h") - 2);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.storage.csyizheng2 = target;
      player.addTempSkill("csyizheng2", { player: "phaseBegin" });
    },
    ai: {
      combo: "cslilu"
    }
  },
  csyizheng2: {
    audio: "csyizheng",
    trigger: {
      global: ["recoverBegin", "damageBegin1"]
    },
    forced: true,
    charlotte: true,
    sourceSkill: "csyizheng",
    logTarget(event) {
      return event.name === "damage" ? event.source : event.player;
    },
    filter(event, player) {
      const target = lib.skill.csyizheng2.logTarget(event);
      if (target !== player.storage.csyizheng2) {
        return false;
      }
      return player.maxHp > target.maxHp;
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      trigger.num++;
    },
    mark: "character",
    intro: {
      content: "$\u9020\u6210\u4F24\u5BB3\u6216\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5927\u4E8E\u5176\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u6B64\u4F24\u5BB3/\u56DE\u590D\u91CF+1"
    }
  },
  reyixiang: {
    audio: "yixiang",
    audioname: ["re_taoqian"],
    trigger: { player: "damageBegin1" },
    forced: true,
    filter(event, player) {
      const evt = event.getParent(2);
      if (evt.name !== "useCard" || evt.card !== event.card) {
        return false;
      }
      const source = evt.player;
      const phsu = evt.getParent("phaseUse");
      if (!source || source === player || source !== phsu.player) {
        return false;
      }
      return source.getHistory("useCard", (evt2) => evt2.getParent("phaseUse") === phsu)[0] === evt;
    },
    async content(event, trigger, player) {
      trigger.num--;
    },
    group: "reyixiang_card",
    subSkill: {
      card: {
        audio: "yixiang",
        audioname: ["re_taoqian"],
        trigger: { target: "useCardToTargeted" },
        forced: true,
        filter(event, player) {
          if (get.color(event.card) !== "black") {
            return false;
          }
          const evt = event.getParent();
          const source = evt.player;
          const phsu = evt.getParent("phaseUse");
          if (!source || source === player || source !== phsu.player) {
            return false;
          }
          return source.getHistory("useCard", (evt2) => evt2.getParent("phaseUse") === phsu).indexOf(evt) === 1;
        },
        async content(event, trigger, player) {
          trigger.excluded.add(player);
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target, current, isLink) {
          if (isLink || typeof card !== "object" || !player.isPhaseUsing()) {
            return;
          }
          let num;
          const evt = _status.event.getParent("useCard");
          const evt2 = _status.event.getParent("phaseUse");
          if (evt.card === card) {
            num = player.getHistory("useCard", (evt3) => evt3.getParent("phaseUse") === evt2).indexOf(evt);
          } else {
            num = player.getHistory("useCard", (evt3) => evt3.getParent("phaseUse") === evt2).length;
          }
          if (num < 0 || num > 1) {
            return;
          }
          if (num === 0 && get.tag(card, "damage")) {
            if (target.hasSkillTag("filterDamage", null, {
              player,
              card
            }) || !player.hasSkillTag("damageBonus", true, {
              target,
              card
            })) {
              return "zeroplayertarget";
            }
            return [0.5, 0, 0.5, 0];
          }
          if (num === 1 && get.color(card) === "black") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  //赵忠
  yangzhong: {
    audio: 2,
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    direct: true,
    filter(event, player) {
      const target = event.player;
      const source = event.source;
      if (player !== source && !player.hasSkill("yangzhong")) {
        return false;
      }
      if (!target || !source || !target.isIn() || !source.isIn()) {
        return false;
      }
      return source.countCards("he") > 1;
    },
    async content(event, trigger, player) {
      const next = trigger.source.chooseToDiscard({
        prompt: `\u662F\u5426\u5BF9${get.translation(trigger.player)}\u53D1\u52A8\u3010\u6B83\u4F17\u3011\uFF1F`,
        prompt2: "\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u5E76\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B",
        position: "he",
        selectCard: 2,
        ai: (card) => {
          const evt = _status.event;
          if (get.attitude(evt.player, evt.getTrigger().player) >= 0) {
            return 0;
          }
          return 7 - get.value(card);
        }
      });
      next.logSkill = ["yangzhong", trigger.player];
      const result = await next.forResult();
      if (result.bool) {
        await trigger.player.loseHp();
      }
    }
  },
  huangkong: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      if (player === _status.currentPhase || player.hasCards("h")) {
        return false;
      }
      return event.card.name === "sha" || get.type(event.card, null, false) === "trick";
    },
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  hfjieying: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai: (target) => get.attitude(player, target) * (1 + target.countCards("h", (card) => !get.tag(card, "damage") && target.hasValueTarget(card))) / (1 + target.countCards("h"))
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addTempSkill("hfjieying2", { player: "phaseEnd" });
    },
    ai: {
      expose: 0.05
    }
  },
  hfjieying2: {
    mod: {
      cardEnabled(card, player) {
        return player.storage.hfjieying2 ? false : void 0;
      },
      cardSavable(card, player) {
        return player.storage.hfjieying2 ? false : void 0;
      },
      targetInRange(card, player) {
        if (player === _status.currentPhase && (card.name === "sha" || get.type(card) === "trick")) {
          return true;
        }
      },
      aiOrder(player, card, num) {
        const info = get.info(card);
        if (!get.tag(card, "damage") && (!info || !info.toself)) {
          return num + 8;
        }
      }
    },
    onremove: true,
    trigger: { player: "useCard2" },
    direct: true,
    charlotte: true,
    sourceSkill: "hfjieying",
    filter(event, player) {
      if (player !== _status.currentPhase || event.targets.length !== 1) {
        return false;
      }
      const card = event.card;
      if (card.name !== "sha" && get.type(card) !== "trick") {
        return false;
      }
      const info = get.info(card);
      if (info.allowMultiple === false) {
        return false;
      }
      if (!event.targets || info.multitarget) {
        return false;
      }
      return game.hasPlayer((current) => !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current));
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        prompt: get.prompt("hfjieying2"),
        prompt2: `\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u4E00\u4E2A\u76EE\u6807`,
        filterTarget: (card, player2, target) => !_status.event.targets.includes(target) && lib.filter.targetEnabled2(_status.event.card, player2, target),
        ai: (target) => {
          const trigger2 = _status.event.getTrigger();
          const player2 = _status.event.player;
          return get.effect(target, trigger2.card, player2, player2);
        }
      }).set("card", trigger.card).set("targets", trigger.targets).forResult();
      if (!result.bool) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      const targets = result.targets;
      player.logSkill("hfjieying2", targets);
      trigger.targets.addArray(targets);
    },
    group: "hfjieying3",
    mark: true,
    intro: {
      content(player) {
        if (player) {
          return "\u4E0D\u80FD\u4F7F\u7528\u724C\u76F4\u5230\u56DE\u5408\u7ED3\u675F";
        }
        return "\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u65F6\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u53EF\u4EE5\u591A\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807";
      }
    }
  },
  hfjieying3: {
    trigger: { source: "damageSource" },
    forced: true,
    popup: false,
    sourceSkill: "hfjieying",
    filter(event, player) {
      return !player.storage.hfjieying2 && player === _status.currentPhase;
    },
    async content(event, trigger, player) {
      player.storage.hfjieying2 = true;
    }
  },
  weipo: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      return player !== event.player && player.countCards("h") < Math.min(5, player.maxHp) && (event.card.name === "sha" || get.type(event.card) === "trick");
    },
    async content(event, trigger, player) {
      player.addTempSkill("weipo2");
      await player.drawTo(Math.min(5, player.maxHp));
      const evt = trigger.getParent();
      if (!evt.weipo) {
        evt.weipo = {};
      }
      evt.weipo[player.playerid] = player.countCards("h");
    }
  },
  weipo2: {
    charlotte: true,
    trigger: { global: "useCardAfter" },
    forced: true,
    popup: false,
    sourceSkill: "weipo",
    filter(event, player) {
      return event.weipo && event.weipo[player.playerid] !== void 0 && event.weipo[player.playerid] > player.countCards("h");
    },
    async content(event, trigger, player) {
      player.tempBanSkill("weipo", { player: "phaseBegin" });
      if (!player.hasCards("h") || !trigger.player.isIn()) {
        return;
      }
      const result = await player.chooseCard({
        position: "h",
        forced: true,
        prompt: `\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9${get.translation(trigger.player)}`
      }).forResult();
      if (result.bool) {
        await player.give(result.cards, trigger.player);
      }
    }
  },
  refuqi: {
    audio: "fuqi",
    forced: true,
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      return event.card && (get.type(event.card) === "trick" || get.type(event.card) === "basic" && !["shan", "tao", "jiu", "du"].includes(event.card.name)) && game.hasPlayer((current) => current !== player && get.distance(player, current) <= 1);
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.filterPlayer((current) => current !== player && get.distance(player, current) <= 1));
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return get.distance(player, arg.target) <= 1;
      }
    }
  },
  zhuide: {
    audio: 2,
    trigger: { player: "die" },
    forceDie: true,
    skillAnimation: true,
    animationColor: "thunder",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai: (target) => get.attitude(_status.event.player, target)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const names = [];
      const cards = [];
      for (let i = 0; i < 4; i++) {
        const card = get.cardPile2((card2) => !cards.includes(card2) && !names.includes(card2.name) && get.type(card2) === "basic");
        if (!card) {
          break;
        }
        cards.push(card);
        names.push(card.name);
      }
      if (cards.length) {
        await target.gain({
          cards,
          animate: "gain2"
        });
      }
    }
  },
  juntun: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.maxHp > 1;
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      await player.draw(player.maxHp);
    }
  },
  jiaojie: {
    audio: 2,
    mod: {
      ignoredHandcard(card, player) {
        if (get.color(card) == "red") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && get.color(card) == "red") {
          return false;
        }
      },
      targetInRange(card) {
        const color = get.color(card);
        if (color === "black" || color === "unsure") {
          return true;
        }
      },
      cardUsable(card) {
        const color = get.color(card);
        if (color === "black" || color === "unsure") {
          return Infinity;
        }
      }
    }
  },
  decadewuniang: {
    trigger: {
      player: ["useCard", "respond"]
    },
    audio: "xinfu_wuniang",
    filter(event, player) {
      return event.card.name === "sha";
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("decadewuniang"),
        filterTarget: (card, player2, target) => player2 !== target && target.countGainableCards(player2, "he") > 0,
        ai: (target) => 10 - get.attitude(_status.event.player, target)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.line(target, "fire");
      await player.gainPlayerCard({
        target,
        position: "he",
        forced: true
      });
      await target.draw();
      if (!player.storage.decadexushen) {
        return;
      }
      const list = game.filterPlayer((current) => current.name === "dc_guansuo" || current.name2 === "dc_guansuo");
      if (!list.length) {
        return;
      }
      await game.asyncDraw(list);
      await game.delayx();
    }
  },
  minsi: {
    audio: 2,
    enable: "phaseUse",
    getResult(cards) {
      const l = cards.length;
      const all = Math.pow(l, 2);
      const list = [];
      for (let i = 1; i < all; i++) {
        const array = [];
        for (let j = 0; j < l; j++) {
          if (Math.floor(i % Math.pow(2, j + 1) / Math.pow(2, j)) > 0) {
            array.push(cards[j]);
          }
        }
        let num = 0;
        for (const card of array) {
          num += get.number(card);
        }
        if (num === 13) {
          list.push(array);
        }
      }
      if (list.length) {
        list.sort((a, b) => a.length !== b.length ? b.length - a.length : get.value(a) - get.value(b));
        return list[0];
      }
      return list;
    },
    usable: 1,
    filterCard(card) {
      let num = 0;
      for (const selected of ui.selected.cards) {
        num += get.number(selected);
      }
      return get.number(card) + num <= 13;
    },
    complexCard: true,
    selectCard() {
      let num = 0;
      for (const selected of ui.selected.cards) {
        num += get.number(selected);
      }
      if (num === 13) {
        return ui.selected.cards.length;
      }
      return ui.selected.cards.length + 2;
    },
    check(card) {
      const evt = _status.event;
      if (!evt.minsi_choice) {
        evt.minsi_choice = lib.skill.minsi.getResult(evt.player.getCards("he"));
      }
      if (!evt.minsi_choice.includes(card)) {
        return 0;
      }
      return 1;
    },
    position: "he",
    async content(event, trigger, player) {
      const { cards } = event;
      await player.draw({ num: cards.length * 2, gaintag: ["minsi2"] });
      player.addTempSkill("minsi2");
    },
    ai: {
      order: 5,
      result: { player: 1 }
    }
  },
  minsi2: {
    onremove(player) {
      player.removeGaintag("minsi2");
    },
    mod: {
      targetInRange(card, player, target) {
        if (!card.cards || !card.cards.length) {
          return;
        }
        for (const i of card.cards) {
          if (!i.hasGaintag("minsi2") || get.color(i) !== "black") {
            return;
          }
        }
        return true;
      },
      ignoredHandcard(card, player) {
        if (card.hasGaintag("minsi2") && get.color(card) === "red") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name === "phaseDiscard" && card.hasGaintag("minsi2") && get.color(card) === "red") {
          return false;
        }
      },
      aiOrder(player, card, num) {
        if (get.itemtype(card) === "card" && card.hasGaintag("minsi2") && get.color(card) === "black") {
          return num - 0.1;
        }
      }
    }
  },
  jijing: {
    audio: 2,
    trigger: { player: "damageEnd" },
    frequent: true,
    async content(event, trigger, player) {
      const judgeResult = await player.judge().forResult();
      const num = judgeResult.number;
      const cards = player.getCards("he");
      const length = cards.length;
      const all = Math.pow(length, 2);
      const list = [];
      for (let index = 1; index < all; index++) {
        const combination = [];
        for (let cardIndex = 0; cardIndex < length; cardIndex++) {
          if (Math.floor(index % Math.pow(2, cardIndex + 1) / Math.pow(2, cardIndex)) > 0) {
            combination.push(cards[cardIndex]);
          }
        }
        let sum = 0;
        for (const card of combination) {
          sum += get.number(card);
        }
        if (sum === num) {
          list.push(combination);
        }
      }
      if (list.length) {
        list.sort((a, b) => get.value(a) - get.value(b));
      }
      const cardResult = list.length ? list[0] : list;
      const next = player.chooseToDiscard({
        prompt: `\u662F\u5426\u5F03\u7F6E\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E3A${get.cnNumber(num)}\u7684\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F`,
        filterCard: (card) => {
          let sum = 0;
          for (const selectedCard of ui.selected.cards) {
            sum += get.number(selectedCard);
          }
          return get.number(card) + sum <= _status.event.num;
        },
        position: "he",
        complexCard: true,
        selectCard: () => {
          let sum = 0;
          for (const card of ui.selected.cards) {
            sum += get.number(card);
          }
          if (sum === _status.event.num) {
            return ui.selected.cards.length;
          }
          return ui.selected.cards.length + 2;
        },
        ai: (card) => {
          if (!_status.event.cardResult.includes(card)) {
            return 0;
          }
          return 6 - get.value(card);
        }
      });
      next.set("num", num);
      next.set("cardResult", cardResult);
      const result = await next.forResult();
      if (!result.bool) {
        return;
      }
      await player.recover();
    }
  },
  cixiao: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    filter(event, player) {
      if (!game.hasPlayer((current) => current.hasSkill("panshi"))) {
        return true;
      }
      return player.countCards("he") >= 1 && game.hasPlayer((current) => current !== player && !current.hasSkill("panshi"));
    },
    async content(event, trigger, player) {
      if (!game.hasPlayer((current) => current.hasSkill("panshi"))) {
        const result2 = await player.chooseTarget({
          filterTarget: lib.filter.notMe,
          prompt: get.prompt("cixiao"),
          prompt2: "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u300C\u4E49\u5B50\u300D\u6807\u8BB0",
          ai: (target3) => {
            const player2 = _status.event.player;
            const attitude2 = -get.attitude(player2, target3);
            return attitude2 * target3.countCards("h");
          }
        }).forResult();
        if (!result2.bool) {
          return;
        }
        const target2 = result2.targets[0];
        player.logSkill("cixiao", target2);
        await target2.addSkills("panshi");
        return;
      }
      const list = game.filterPlayer((current) => current.hasSkill("panshi"));
      const panshiPlayer = list[0];
      const attitude = -get.attitude(player, panshiPlayer);
      const result = await player.chooseCardTarget({
        prompt: get.prompt("cixiao"),
        prompt2: `\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5C06${get.translation(list)}\u7684\u300C\u4E49\u5B50\u300D\u6807\u8BB0\u8F6C\u79FB\u7ED9\u5176\u4ED6\u89D2\u8272`,
        position: "he",
        filterTarget(card, player2, target2) {
          return player2 !== target2 && !target2.hasSkill("panshi");
        },
        filterCard: lib.filter.cardDiscardable,
        ai1(card) {
          if (_status.event.goon) {
            return 5 - get.value(card);
          }
          return 0;
        },
        ai2(target2) {
          const player2 = _status.event.player;
          const attitude2 = -get.attitude(player2, target2);
          return attitude2 * target2.countCards("h");
        },
        goon: attitude * panshiPlayer.countCards("h") <= 0
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("cixiao");
      const discardEvent = player.discard({ cards: result.cards }).set("delay", false);
      const panshiPlayers = game.filterPlayer((current) => current.hasSkill("panshi"));
      for (const current of panshiPlayers) {
        current.removeSkills("panshi");
      }
      player.line2(panshiPlayers.concat(result.targets), "green");
      target.addSkills("panshi");
      await discardEvent;
      await game.delayx();
    },
    derivation: "panshi",
    ai: { threaten: 8 }
  },
  panshi: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.hasCards("h") && game.hasPlayer((current) => current !== player && current.hasSkill("cixiao"));
    },
    async content(event, trigger, player) {
      var _a;
      const targets = game.filterPlayer((current) => current !== player && current.hasSkill("cixiao"));
      let target;
      let result;
      if (targets.length === 1) {
        event.target = targets[0];
        target = event.target;
        result = await player.chooseCard({
          position: "h",
          forced: true,
          prompt: `\u53DB\u5F11\uFF1A\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9${get.translation(targets)}`
        }).forResult();
      } else {
        result = await player.chooseCardTarget({
          prompt: `\u53DB\u5F11\uFF1A\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9${get.translation(targets)}\u4E2D\u7684\u4E00\u540D\u89D2\u8272`,
          filterCard: true,
          position: "h",
          targets,
          forced: true,
          filterTarget(card, player2, target2) {
            return _status.event.targets.includes(target2);
          }
        }).forResult();
        target = (_a = result.targets) == null ? void 0 : _a[0];
      }
      if (!result.bool) {
        return;
      }
      player.line(target);
      await player.give(result.cards, target);
    },
    mark: true,
    marktext: "\u5B50",
    intro: {
      name: "\u4E49\u5B50",
      content(_, player) {
        const targets = game.filterPlayer2((target) => target.hasSkill("cixiao", null, null, false)).sortBySeat(player);
        if (!targets.length) {
          return "\u6211\u4E49\u7236\u5462\uFF1F\uFF01";
        }
        if (["name", "name1", "name2"].some((name) => {
          if (!player[name] || !get.character(player[name]) || typeof get.translation(player[name]) !== "string") {
            return false;
          }
          return player[name].includes("lvbu") && get.translation(player[name]).includes("\u5415\u5E03");
        })) {
          return "\u516C\u82E5\u4E0D\u5F03\uFF0C\u5E03\u613F\u62DC\u4E3A\u4E49\u7236";
        }
        return `\u6211\u662F${get.translation(targets)}\u7684${((player2) => {
          switch (player2.sex) {
            case "female":
              return "\u4E49\u5973";
            case "double":
              return "\u4E49\u5B50\u4E49\u5973";
            default:
              return "\u4E49\u5B50";
          }
        })(player)}`;
      }
    },
    group: "panshi_damage",
    ai: {
      halfneg: true
    }
  },
  panshi_damage: {
    trigger: { source: "damageBegin1" },
    forced: true,
    logTarget: "player",
    sourceSkill: "panshi",
    filter(event, player) {
      return player.isPhaseUsing() && event.card && event.card.name === "sha" && event.player.hasSkill("cixiao");
    },
    async content(event, trigger, player) {
      trigger.num++;
      if (["name", "name1", "name2"].some((name) => {
        if (!player[name] || !get.character(player[name]) || typeof get.translation(player[name]) !== "string") {
          return false;
        }
        return player[name].includes("lvbu") && get.translation(player[name]).includes("\u5415\u5E03");
      })) {
        player.chat("\u543E\u5802\u5802\u4E08\u592B\uFF0C\u5B89\u80AF\u4E3A\u6C5D\u5B50\u4E4E\uFF01");
      }
      const evt = event.getParent("phaseUse");
      if (evt && evt.player === player) {
        evt.skipped = true;
      }
    }
  },
  xianshuai: {
    audio: 2,
    trigger: { global: "damageSource" },
    forced: true,
    filter(event, player) {
      return event.source && event.source.isIn() && !player.hasSkill("xianshuai2");
    },
    async content(event, trigger, player) {
      player.addTempSkill("xianshuai2", "roundStart");
      await player.draw();
      if (player === trigger.source && trigger.player.isIn()) {
        player.line(trigger.player, "green");
        await trigger.player.damage();
      }
    }
  },
  xianshuai2: { charlotte: true },
  decadexushen: {
    derivation: "decadezhennan",
    audio: "xinfu_xushen",
    trigger: { player: "dying" },
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    filter(event, player) {
      return player.hp < 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const addSkillsEvent = player.addSkills("decadezhennan");
      player.addTempSkill("decadexushen2");
      trigger.decadexushen = true;
      await addSkillsEvent;
      await player.recover();
    }
  },
  decadexushen2: {
    trigger: { player: "dyingAfter" },
    forced: true,
    popup: false,
    charlotte: true,
    sourceSkill: "decadexushen",
    filter(event, player) {
      return event.decadexushen === true && !game.hasPlayer((current) => current.name === "dc_guansuo" || current.name2 === "dc_guansuo");
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        filterTarget: lib.filter.notMe,
        prompt: "\u8BB8\u8EAB\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u662F\u5426\u5C06\u5176\u6B66\u5C06\u724C\u66FF\u6362\u4E3A\u201C\u5173\u7D22\u201D\u5E76\u4EE4\u5176\u6478\u4E09\u5F20\u724C\uFF1F",
        ai: (target2) => get.attitude(_status.event.player, target2)
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      event.target = target;
      player.line(target, "fire");
      const chooseResult = await target.chooseBool({ prompt: `\u8BB8\u8EAB\uFF1A\u662F\u5426\u5C06\u81EA\u5DF1\u7684\u4E00\u5F20\u6B66\u5C06\u724C\u66FF\u6362\u4E3A\u201C\u5173\u7D22\u201D\u5E76\u4EE4${get.translation(player)}\u6478\u4E09\u5F20\u724C\uFF1F` }).forResult();
      if (chooseResult.bool) {
        let control = target.name1;
        if (target.name2 !== void 0) {
          const controlResult = await target.chooseControl({
            controls: [target.name1, target.name2],
            prompt: "\u8BF7\u9009\u62E9\u8981\u66F4\u6362\u7684\u6B66\u5C06\u724C"
          }).forResult();
          control = controlResult.control;
        }
        target.reinitCharacter(control, "dc_guansuo");
      }
      await target.draw(3);
    }
  },
  decadezhennan: {
    audio: "xinfu_zhennan",
    trigger: {
      global: "useCardToPlayered"
    },
    filter(event, player) {
      return event.isFirstTarget && event.targets && event.targets.length > 1 && get.type2(event.card) === "trick";
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3",
        filterTarget: (card, player2, target) => target !== player2,
        ai: (target) => {
          const player2 = _status.event.player;
          return get.damageEffect(target, player2, player2);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      await event.targets[0].damage();
    },
    ai: {
      expose: 0.25
    }
  },
  yujue: {
    initSkill(skill) {
      if (!lib.skill[skill]) {
        lib.skill[skill] = {
          charlotte: true,
          onremove: true,
          mark: "character",
          intro: { content: "\u4EE5$\u4E4B\u540D\uFF0C\u6388\u4E88\u6C5D\u6280\u80FD\u3016\u6267\u7B0F\u3017\uFF0C\u76F4\u81F3$\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u4E3A\u6B62\uFF01" }
        };
        lib.translate[skill] = "\u6267\u7B0F";
      }
    },
    audio: 2,
    derivation: "zhihu",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasEnabledSlot();
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u9B3B\u7235###" + lib.translate.yujue_info);
      },
      chooseControl(event, player) {
        const list = [];
        for (let i = 1; i < 6; i++) {
          if (player.hasEnabledSlot(i)) {
            list.push("equip" + i);
          }
        }
        list.push("cancel2");
        return list;
      },
      check(event, player) {
        if (player.countEnabledSlot() == 1 && player.maxHp <= 3 && player.hasSkill("tuxing")) {
          return "cancel2";
        }
        for (let i = 5; i > 0; i--) {
          if (player.hasEmptySlot(i)) {
            return "equip" + i;
          }
        }
        return "cancel2";
      },
      backup(result) {
        return {
          audio: "yujue",
          position: result.control,
          async content(event, trigger, player) {
            await player.disableEquip(lib.skill.yujue_backup.position);
            if (player.isIn() && game.hasPlayer((current) => {
              return current != player && current.countCards("h");
            })) {
              const result2 = await player.chooseTarget(true, "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u6267\u7B0F\u3017", (card, player2, target) => {
                if (player2 == target) {
                  return false;
                }
                return target.countCards("h") > 0;
              }).set("ai", (target) => {
                return get.attitude(get.player(), target) * target.countCards("h");
              }).forResult();
              if (result2 == null ? void 0 : result2.bool) {
                const target = result2.targets[0];
                player.line(target);
                const result22 = await target.chooseToGive(player, "h", true).forResult();
                if (result22 == null ? void 0 : result22.bool) {
                  player.addTempSkill("yujue_clear", { player: "phaseBeginStart" });
                  const skill = `yujue_${player.playerid}`;
                  game.broadcastAll(lib.skill.yujue.initSkill, skill);
                  target.storage[skill] = player;
                  target.addSkill(skill);
                  await target.addAdditionalSkills(skill, "zhihu");
                }
              }
            }
          }
        };
      }
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          if (player.countEnabledSlot() == 1 && player.maxHp <= 3 && player.hasSkill("tuxing")) {
            return 0;
          }
          if (game.hasPlayer(function(target) {
            if (player == target) {
              return false;
            }
            var hs = target.countCards("h");
            return hs > 2 && get.attitude(player, target) > 0;
          })) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      backup: {},
      clear: {
        charlotte: true,
        onremove(player) {
          game.countPlayer((current) => {
            current.removeSkill(`yujue_${player.playerid}`);
          });
        }
      }
    }
  },
  zhihu: {
    usable: 2,
    trigger: { source: "damageSource" },
    forced: true,
    filter(event, player) {
      return player != event.player;
    },
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  tuxing: {
    audio: 2,
    trigger: { player: "disableEquipEnd" },
    forced: true,
    async content(event, trigger, player) {
      const num = trigger.slots.length;
      await player.gainMaxHp(num);
      await player.recover(num);
      if (!player.hasEnabledSlot()) {
        await player.loseMaxHp(4);
        player.addSkill(event.name + "_effect");
        player.addMark(event.name + "_effect", 1, false);
      }
    },
    ai: { combo: "yujue" },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        audio: "tuxing",
        trigger: { source: "damageBegin1" },
        forced: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
        },
        intro: { content: "\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+#" }
      }
    }
  },
  gongjian: {
    audio: 2,
    trigger: { global: "useCardToPlayered" },
    usable: 1,
    logTarget(event) {
      return event.parent.gongjian_targets.filter((target) => event.targets.includes(target) && target.hasCards("he"));
    },
    filter(event, player) {
      var _a;
      if (event.card.name !== "sha" || !event.isFirstTarget) {
        return false;
      }
      return ((_a = event.parent.gongjian_targets) == null ? void 0 : _a.some((target) => event.targets.includes(target) && target.hasCards("he"))) === true;
    },
    check(event, player) {
      const targets = event.parent.gongjian_targets.filter((target) => event.targets.includes(target) && target.hasCards("he"));
      let attitude = 0;
      for (const target of targets) {
        attitude += get.attitude(player, target);
      }
      return attitude < 0;
    },
    async content(event, trigger, player) {
      const targets = trigger.parent.gongjian_targets.filter((target) => trigger.targets.includes(target));
      for (const target of targets) {
        await player.discardPlayerCard({
          target,
          forced: true,
          position: "he",
          selectButton: [1, 2]
        }).set("forceAuto", true);
      }
      const cards = game.getGlobalHistory("cardMove", (evt) => evt.player && evt.hs && evt.type === "discard" && evt.getParent(3) === event).map((evt) => [evt.hs, evt.player]).flatMap(([cards2, playerx]) => cards2.filter((card) => get.name(card, playerx) === "sha" && get.position(card, true) === "d"));
      if (cards.length) {
        await player.gain({
          cards,
          animate: "gain2"
        });
      }
    },
    group: "gongjian_count",
    subSkill: {
      count: {
        trigger: { global: "useCard1" },
        silent: true,
        firstDo: true,
        filter(event, player) {
          return event.card && event.card.name === "sha";
        },
        async content(event, trigger, player) {
          if (player.storage.gongjian) {
            trigger.gongjian_targets = player.storage.gongjian;
          }
          player.storage.gongjian = trigger.targets;
        }
      }
    }
  },
  kuimang: {
    audio: 2,
    trigger: { global: "dieAfter" },
    forced: true,
    filter(event, player) {
      return player.getAllHistory("sourceDamage", (damage) => damage.player === event.player).length > 0;
    },
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  rexiemu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return !game.hasPlayer((current) => current.hasMark("rexiemu"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai: (target) => {
          const player2 = _status.event.player;
          return get.attitude(player2, target) * Math.sqrt(Math.max(1 + player2.countCards("h"), 1 + target.countCards("h")));
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addMark("rexiemu", 1);
      player.addSkill("rexiemu2");
    },
    intro: { content: "mark" },
    ai: {
      expose: 0.1
    }
  },
  rexiemu2: {
    audio: "rexiemu",
    trigger: { global: ["loseAfter"] },
    forced: true,
    charlotte: true,
    usable: 1,
    sourceSkill: "rexiemu",
    filter(event, player) {
      return (event.player === player || event.player.hasMark("rexiemu")) && ["useCard", "respond"].includes(event.getParent().name) && event.hs && event.hs.length && event.player !== _status.currentPhase && game.hasPlayer((current) => current.hasMark("rexiemu"));
    },
    async content(event, trigger, player) {
      await game.asyncDraw(game.filterPlayer((current) => current === player || current === trigger.player || current.hasMark("rexiemu")));
      await game.delayx();
    },
    group: "rexiemu3"
  },
  rexiemu3: {
    trigger: { player: "phaseBegin" },
    forced: true,
    charlotte: true,
    silent: true,
    firstDo: true,
    sourceSkill: "rexiemu",
    async content(event, trigger, player) {
      player.removeSkill("rexiemu2");
      for (const current of game.filterPlayer()) {
        const num = current.countMark("rexiemu");
        if (num) {
          current.removeMark("rexiemu", num);
        }
      }
    }
  },
  heli: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.heli.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target.countCards("h") < player.countCards("h");
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (target.hasCards("h")) {
        await target.showHandcards();
      }
      const list = [];
      const cards = [];
      for (const name of lib.inpile) {
        list.add(get.type2(name));
      }
      for (const type of list) {
        if (target.hasCards("h", (card2) => get.type2(card2, target) === type)) {
          continue;
        }
        const card = get.cardPile2((card2) => get.type2(card2, false) === type, "random");
        if (card) {
          cards.push(card);
        }
      }
      if (cards.length) {
        await target.gain({
          cards,
          animate: "gain2",
          log: true
        });
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          return 1 / Math.sqrt(1 + target.countCards("h"));
        }
      }
    }
  },
  moying: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      var _a;
      if (player == _status.currentPhase || ((_a = event.relatedEvent || event.getParent()) == null ? void 0 : _a.name) == "useCard") {
        return false;
      }
      if (event.name == "gain" && event.player == player) {
        return false;
      }
      const evt = event.getl(player);
      return evt && evt.cards2 && evt.cards2.length == 1 && ["equip", "trick"].includes(get.type2(evt.cards2[0], evt.type == "discard" && evt.hs.includes(evt.cards2[0]) ? player : false));
    },
    usable: 1,
    async cost(event, trigger, player) {
      var _a;
      const number = trigger.getl(player).cards2[0].number;
      const numbers = [number - 2, number - 1, number, number + 1, number + 2].filter(function(number2) {
        return number2 >= 1 && number2 <= 13;
      });
      const suits = lib.suit.slice();
      const result = await player.chooseButton([get.prompt2("moying"), `<div class="text center">\u82B1\u8272</div>`, [suits.map((suit) => [suit, get.translation(suit)]), "tdnodes"], `<div class="text center">\u70B9\u6570</div>`, [numbers, "tdnodes"]], 2).set("filterButton", (button) => {
        const selected = ui.selected.buttons;
        if (!selected.length) {
          return true;
        }
        return typeof button.link != typeof selected[0].link;
      }).set("ai", (button) => {
        return Math.random();
      }).forResult();
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        const links = result.links;
        if (!suits.includes(links[0])) {
          links.reverse();
        }
        event.result = {
          bool: true,
          cost_data: [links[0], links[1]]
        };
      }
    },
    async content(event, trigger, player) {
      const {
        cost_data: [suit, number]
      } = event;
      const cards = [];
      for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
        const card = ui.cardPile.childNodes[i];
        if (get.suit(card) == suit && get.number(card) == number) {
          cards.push(card);
        }
      }
      if (cards.length) {
        await player.gain(cards, "gain2");
      }
    }
  },
  //moying2: {},
  juanhui: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt("juanhui"), lib.filter.notMe, "\u9009\u62E9\u8BB0\u5F55\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u8FC7\u7684\u724C").set("ai", function(target) {
        if (target.isTurnedOver() || target.hasJudge("lebu")) {
          return Math.random();
        }
        return (1 + target.countCards("h")) * 2 + Math.random();
      }).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      player.storage.juanhui2 = target;
      player.storage.juanhui3 = [];
      player.addSkill("juanhui2");
    }
  },
  juanhui2: {
    charlotte: true,
    mark: true,
    mod: {
      cardUsable(card) {
        if (card.name === "sha" && _status.event.skill === "juanhui2_backup") {
          return Infinity;
        }
      }
    },
    intro: {
      markcount(storage, player) {
        return player.getStorage("juanhui3").length;
      },
      mark(dialog, storage, player) {
        dialog.addText("\u8BB0\u5F55\u76EE\u6807");
        dialog.addSmall([storage]);
        const vcard = player.getStorage("juanhui3");
        if (vcard.length) {
          dialog.addText("\u8BB0\u5F55\u5361\u724C");
          dialog.addSmall([vcard, "vcard"]);
        }
      },
      content(storage, player) {
        let str = `\u8BB0\u5F55\u76EE\u6807\uFF1A${get.translation(storage)}`;
        const vcard = player.getStorage("juanhui3");
        if (vcard.length) {
          str += "<br>\u8BB0\u5F55\u5361\u724C\uFF1A";
          for (const i of vcard) {
            if (i[2] === "sha" && i[3]) {
              str += get.translation(i[3]);
            }
            str += `${get.translation(i[2])}\u3001`;
          }
          str = str.slice(0, -1);
        }
        return str;
      }
    },
    onremove(player) {
      delete player.storage.juanhui2;
      delete player.storage.juanhui3;
    },
    group: "juanhui3",
    enable: "phaseUse",
    sourceSkill: "juanhui",
    filter(event, player) {
      return player.getStorage("juanhui3").length > 0 && player.hasCards("hs");
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u7EE2\u7ED8", [player.getStorage("juanhui3"), "vcard"], "hidden");
      },
      filter(button, player) {
        return lib.filter.cardEnabled(
          {
            name: button.link[2],
            nature: button.link[3]
          },
          player,
          _status.event.getParent()
        );
      },
      check(button) {
        const player = _status.event.player;
        const card = {
          name: button.link[2],
          nature: button.link[3]
        };
        return player.getUseValue(card) > 0 ? get.order(card) : -1;
      },
      backup(links, player) {
        return {
          audio: "juanhui",
          popname: true,
          filterCard: true,
          position: "hs",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          check(card) {
            return 6 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            const card = event.result.card;
            if (card.name === "sha") {
              event.getParent().addCount = false;
            }
            const vcard = player2.storage.juanhui3;
            for (let i = vcard.length - 1; i >= 0; i--) {
              if (vcard[i][2] === card.name) {
                vcard.splice(i, 1);
              }
            }
            if (vcard.length) {
              player2.markSkill("juanhui2");
            } else {
              player2.unmarkSkill("juanhui2");
              event.getParent().juanhui = true;
            }
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A${links[0][2] === "sha" && links[0][3] ? get.translation(links[0][3]) : ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    ai: {
      order(item, player) {
        const muniu = player.getStorage("juanhui3");
        let order = 0;
        for (const info of muniu) {
          const card = { name: info[2], nature: info[3] };
          if (player.getUseValue(card) > 0) {
            order = Math.max(order, get.order(card));
          }
        }
        return order + 0.1;
      },
      result: {
        player: 1
      }
    }
  },
  juanhui3: {
    charlotte: true,
    firstDo: true,
    trigger: {
      global: "useCard2",
      player: ["phaseUseEnd", "phaseUseSkipped", "useCardAfter"]
    },
    silent: true,
    sourceSkill: "juanhui",
    filter(event, player, name) {
      if (event.name == "phaseUse") {
        return true;
      } else if (name == "useCardAfter") {
        return event.getParent().juanhui;
      }
      return event.player == player.storage.juanhui2 && event.player.isPhaseUsing() && ["basic", "trick"].includes(get.type(event.card)) && player.getStorage("juanhui3").filter(function(vcard) {
        return vcard[2] == event.card.name;
      }).length == 0;
    },
    async content(event, trigger, player) {
      if (trigger.name == "phaseUse") {
        player.removeSkill("juanhui2");
      } else if (event.triggername == "useCardAfter") {
        await player.recover();
        await player.drawTo(3);
      } else {
        var vcard = [get.type(trigger.card), "", trigger.card.name];
        if (game.hasNature(trigger.card)) {
          vcard.push(get.nature(trigger.card));
        }
        player.storage.juanhui3.push(vcard);
        player.markSkill("juanhui2");
      }
    }
  },
  mubing: {
    audio: 2,
    audioname: ["sp_key_yuri"],
    trigger: { player: "phaseUseBegin" },
    //direct:true,
    frequent: true,
    filter(event, player) {
      return player.hasCards("he");
    },
    async content(event, trigger, player) {
      const num = player.storage.mubing2 ? 4 : 3;
      const cards = get.cards(num);
      const orderingEvent = game.cardsGotoOrdering(cards);
      game.log(player, "\u5C55\u793A\u4E86", cards);
      const videoId = lib.status.videoId++;
      game.broadcastAll(
        (player2, id, cards2) => {
          const prompt = `${get.translation(player2)}\u53D1\u52A8\u4E86\u3010\u52DF\u5175\u3011`;
          const dialog = ui.create.dialog(prompt, cards2);
          dialog.videoId = id;
        },
        player,
        videoId,
        cards
      );
      game.addVideo("showCards", player, [`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u52DF\u5175\u3011`, get.cardsInfo(cards)]);
      await orderingEvent;
      await game.delay(2);
      cards.sort((a, b) => a.number - b.number);
      const numa = cards.reduce((sum, card) => get.value(card, player) > 0 ? sum + get.number(card) : sum, 0);
      const updateDialogPrompt = (id, prompt) => {
        const dialog = get.idDialog(id);
        if (dialog) {
          dialog.content.firstChild.innerHTML = prompt;
        }
      };
      const discardEvent = player.chooseToDiscard({
        selectCard: [1, Infinity],
        position: "h",
        ai: (card) => {
          const player2 = _status.event.player;
          const numa2 = _status.event.numa;
          const selectedNumber = ui.selected.cards.reduce((sum, selectedCard) => sum + selectedCard.number, 0);
          if (selectedNumber >= numa2) {
            return 0;
          }
          if (card.number + selectedNumber >= numa2) {
            return 15 - get.value(card);
          }
          if (!ui.selected.cards.length) {
            const min = _status.event.min;
            if (card.number < min && !player2.countCards("h", (xcard) => xcard !== card && card.number + xcard.number > min)) {
              return 0;
            }
            return card.number;
          }
          return Math.max(5 - get.value(card), card.number);
        }
      }).set("prompt", false).set("numa", numa).set("min", cards[0].number);
      if (player === game.me) {
        updateDialogPrompt(videoId, "\u8BF7\u9009\u62E9\u8981\u5F03\u7F6E\u7684\u724C");
      } else if (player.isOnline()) {
        player.send(updateDialogPrompt, videoId, "\u8BF7\u9009\u62E9\u8981\u5F03\u7F6E\u7684\u724C");
      }
      const discardResult = await discardEvent.forResult();
      let selectedCards = [];
      if (discardResult.bool) {
        const maxNum = discardResult.cards.reduce((sum, card) => sum + get.number(card), 0);
        const buttonEvent = player.chooseButton({
          selectButton: [0, num],
          filterButton: (button) => {
            const selectedNumber = ui.selected.buttons.reduce((sum, selectedButton) => sum + get.number(selectedButton.link), 0);
            return selectedNumber + get.number(button.link) <= _status.event.maxNum;
          },
          ai: (button) => get.value(button.link, _status.event.player)
        }).set("dialog", videoId).set("maxNum", maxNum);
        if (player === game.me) {
          updateDialogPrompt(videoId, "\u8BF7\u9009\u62E9\u8981\u83B7\u5F97\u7684\u724C");
        } else if (player.isOnline()) {
          player.send(updateDialogPrompt, videoId, "\u8BF7\u9009\u62E9\u8981\u83B7\u5F97\u7684\u724C");
        }
        const buttonResult = await buttonEvent.forResult();
        if (buttonResult.bool) {
          selectedCards = buttonResult.links;
        }
      }
      game.broadcastAll("closeDialog", videoId);
      game.addVideo("cardDialog", null, videoId);
      if (!selectedCards.length) {
        return;
      }
      await player.gain({ cards: selectedCards, log: true, animate: "gain2" });
      if (!player.storage.mubing2) {
        return;
      }
      const given = [];
      let remainingCards = [...selectedCards];
      for (let i = 1; i < game.countPlayer(); i++) {
        const handCards = player.getCards("h");
        remainingCards = remainingCards.filter((card) => handCards.includes(card));
        if (!remainingCards.length || !game.hasPlayer((current) => current !== player && !given.includes(current))) {
          break;
        }
        const giveResult = await player.chooseCardTarget({
          prompt: "\u662F\u5426\u5C06\u5F97\u5230\u7684\u724C\u4E2D\u7684\u4EFB\u610F\u5F20\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\uFF1F",
          selectCard: [1, remainingCards.length],
          filterCard: (card) => _status.event.cards.includes(card),
          filterTarget: (_card, player2, target2) => target2 !== player2 && !_status.event.given.includes(target2),
          cards: remainingCards,
          given,
          ai1: () => -1
        }).forResult();
        if (!giveResult.bool) {
          break;
        }
        const target = giveResult.targets[0];
        const cardsToGive = giveResult.cards;
        given.push(target);
        remainingCards.removeArray(cardsToGive);
        player.line(target, "green");
        await player.give(cardsToGive, target);
      }
    }
  },
  ziqu: {
    audio: 2,
    audioname: ["sp_key_yuri"],
    trigger: { source: "damageBegin2" },
    filter(event, player) {
      return event.player !== player && !player.getStorage("ziqu").includes(event.player);
    },
    check(event, player) {
      const target = event.player;
      const eff = get.damageEffect(target, player, player);
      if (get.attitude(player, target) > 0) {
        if (eff >= 0) {
          return false;
        }
        return true;
      }
      if (eff <= 0) {
        return true;
      }
      if (target.hp === 1) {
        return false;
      }
      if (event.num > 1) {
        return false;
      }
      const cards = target.getCards("he");
      for (const card of cards) {
        if (get.number(card) > 10) {
          return true;
        }
      }
      return false;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      trigger.cancel();
      if (!player.storage.ziqu) {
        player.storage.ziqu = [];
      }
      player.storage.ziqu.push(trigger.player);
      player.markSkill("ziqu");
      const result = await trigger.player.chooseCard({
        forced: true,
        position: "he",
        filterCard: (card, player2) => !player2.hasCards("he", (cardx) => cardx.number > card.number)
      }).forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      await trigger.player.give(result.cards, player);
    },
    intro: { content: "\u5DF2\u5BF9$\u53D1\u52A8\u8FC7" }
  },
  mubing_rewrite: {
    mark: true,
    intro: {
      content: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\u3002\u4F60\u53EF\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u5E76\u53EF\u83B7\u5F97\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E0D\u5927\u4E8E\u4F60\u5F03\u7F6E\u7684\u724C\u70B9\u6570\u4E4B\u548C\u7684\u724C\u3002\u7136\u540E\u4F60\u53EF\u5C06\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u4EE5\u4EFB\u610F\u65B9\u5F0F\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u3002"
    },
    ai: {
      combo: "mubing"
    }
  },
  diaoling: {
    audio: 2,
    audioname: ["sp_key_yuri"],
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "metal",
    filter(event, player) {
      let num = 0;
      player.getAllHistory("gain", (evt) => {
        const evt2 = evt.getParent();
        if (evt2.name === "mubing" && evt2.player === player) {
          num += evt.cards.filter((card) => card.name === "sha" || get.subtype(card, false) === "equip1" || get.type2(card, false) === "trick" && get.tag({ name: card.name }, "damage")).length;
        }
      });
      return num >= 6;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.mubing2 = true;
      player.markSkill("mubing_rewrite");
      await player.chooseDrawRecover(2, true);
    },
    ai: {
      combo: "mubing"
    },
    derivation: "mubing_rewrite"
  },
  refenyin_wufan: { audio: 2 },
  //官渡之战
  xiying: {
    trigger: { player: "phaseUseBegin" },
    audio: 2,
    filter(event, player) {
      return player.hasCards("h", (card) => _status.connectMode || get.type(card) !== "basic");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard({
        prompt: get.prompt2("xiying"),
        position: "h",
        filterCard: (card) => get.type(card) !== "basic",
        chooseonly: true,
        ai: (card) => _status.event.val - get.value(card)
      }).set("val", 4 * Math.sqrt(game.countPlayer((current) => get.attitude(player, current) < 0 && current.hasCards("he")))).forResult();
      if (event.result.bool) {
        event.result.targets = game.filterPlayer((current) => current !== player);
        event.result.targets.sortBySeat();
      }
    },
    async content(event, trigger, player) {
      await player.discard({ cards: event.cards, discarder: player });
      player.addTempSkill("xiying_gain");
      for (const target of event.targets) {
        if (!target.isIn()) {
          continue;
        }
        const result = await target.chooseToDiscard({
          position: "he",
          prompt: "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C",
          ai: (card) => {
            const current = _status.event.player;
            const source = _status.event.getTrigger().player;
            if (get.attitude(source, current) > 0) {
              return -1;
            }
            if (_status.event.getRand() > 0.5) {
              return 5 - get.value(card);
            }
            return -1;
          }
        }).forResult();
        if (!result.bool) {
          target.addTempSkill("xiying2");
        }
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return arg.target.hasSkill("xiying2");
      }
    },
    subSkill: {
      gain: {
        audio: "xiying",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return player.getHistory("sourceDamage", (evt) => evt.isPhaseUsing(player)).length > 0;
        },
        async content(event, trigger, player) {
          const card = get.cardPile2((card2) => {
            const type = get.type(card2, null, false);
            if (type !== "basic" && type !== "trick") {
              return false;
            }
            return get.tag(card2, "damage") > 0;
          });
          if (!card) {
            return;
          }
          await player.gain({ cards: [card], animate: "gain2" });
        }
      }
    }
  },
  xiying2: {
    mark: true,
    intro: { content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C" },
    mod: {
      cardEnabled(card) {
        return false;
      },
      cardSavable(card) {
        return false;
      },
      cardRespondable(card) {
        return false;
      }
    }
  },
  gangzhi: {
    audio: 2,
    trigger: {
      player: "damageBefore",
      source: "damageBefore"
    },
    forced: true,
    filter(event, player) {
      if (event.source === event.player) {
        return false;
      }
      if (event.player === player) {
        return event.source && event.source.isIn();
      }
      return true;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await trigger.player.loseHp(trigger.num);
    },
    ai: {
      jueqing: true
    },
    init(player) {
      game.addGlobalSkill("gangzhi_jueqing");
    },
    onremove() {
      if (!game.hasPlayer((cur) => cur.hasSkill("gangzhi", null, null, false), true)) {
        game.removeGlobalSkill("gangzhi_jueqing");
      }
    },
    subSkill: {
      jueqing: {
        trigger: { player: "dieAfter" },
        filter(event, player) {
          return !game.hasPlayer((cur) => cur.hasSkill("gangzhi", null, null, false));
        },
        silent: true,
        forceDie: true,
        async content(event, trigger, player) {
          game.removeGlobalSkill("gangzhi_jueqing");
        },
        ai: {
          jueqing: true,
          skillTagFilter(player, tag, arg) {
            if (tag === "jueqing") {
              return arg && arg.hasSkill("gangzhi");
            }
          }
        }
      }
    }
  },
  beizhan: {
    trigger: { player: "phaseEnd" },
    audio: 2,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        ai: (target) => {
          const player2 = _status.event.player;
          const attitude = get.attitude(player2, target);
          const handcardCount = target.countCards("h");
          const maxHp = target.maxHp;
          if (handcardCount >= maxHp && target.isMaxHandcard()) {
            return -attitude * handcardCount;
          }
          if (handcardCount < maxHp && game.hasPlayer((current) => current.countCards("h") > maxHp)) {
            return attitude * 2 * (maxHp - handcardCount);
          }
          return 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const drawEvent = target.drawTo(Math.min(5, target.maxHp));
      target.addSkill("beizhan2");
      await drawEvent;
    },
    ai: {
      expose: 0.25
    }
  },
  beizhan2: {
    trigger: { player: "phaseBegin" },
    silent: true,
    firstDo: true,
    sourceSkill: "beizhan",
    async content(event, trigger, player) {
      player.removeSkill("beizhan2");
      if (player.isMaxHandcard()) {
        player.addTempSkill("zishou2");
      }
    },
    mark: true,
    intro: { content: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u5219\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807" }
  },
  fenglve: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    direct: true,
    async content(event, trigger, player) {
      const goon = player.hasCard((card) => {
        if (get.position(card) !== "h") {
          return false;
        }
        const val = get.value(card);
        if (val < 0) {
          return true;
        }
        if (val <= 5) {
          return card.number >= 12;
        }
        if (val <= 6) {
          return card.number >= 13;
        }
        return false;
      });
      const targetResult = await player.chooseTarget({
        prompt: get.prompt2("fenglve"),
        filterTarget: (card, player2, target2) => player2.canCompare(target2),
        ai: (target2) => {
          if (!_status.event.goon) {
            return 0;
          }
          return -get.attitude(player, target2) * (1 + target2.countCards("e")) / (1 + target2.countCards("j"));
        }
      }).set("goon", goon).forResult();
      if (!targetResult.bool) {
        return;
      }
      const target = targetResult.targets[0];
      player.logSkill("fenglve", target);
      const compareResult = await player.chooseToCompare(target).forResult();
      let gainner;
      let giver;
      let cardResult;
      if (compareResult.bool) {
        const num = ["h", "e", "j"].filter((position) => target.hasCards(position)).length;
        if (!num) {
          return;
        }
        gainner = player;
        giver = target;
        cardResult = await target.choosePlayerCard({
          target,
          selectButton: num,
          position: "hej",
          forced: true,
          filterButton: (button) => ui.selected.buttons.every((selected) => get.position(button.link) !== get.position(selected.link)),
          prompt: `\u9009\u62E9\u4EA4\u7ED9${get.translation(gainner)}\u7684\u724C`
        }).forResult();
      } else {
        if (!player.countCards("he")) {
          return;
        }
        gainner = target;
        giver = player;
        cardResult = await player.choosePlayerCard({
          target: player,
          forced: true,
          position: "he",
          prompt: `\u9009\u62E9\u4EA4\u7ED9${get.translation(gainner)}\u7684\u724C`
        }).forResult();
      }
      await giver.give(cardResult.links, gainner);
    },
    group: "fenglve2",
    ai: {
      expose: 0.25
    }
  },
  fenglve2: {
    trigger: {
      player: "chooseToCompareAfter",
      target: "chooseToCompareAfter"
    },
    sourceSkill: "fenglve",
    check(event, player) {
      const card = player === event.player ? event.card1 : event.card2;
      const target = player === event.player ? event.target : event.player;
      return get.attitude(player, target) * get.value(card, target, "raw") > 0;
    },
    filter(event, player) {
      if (event.targets) {
        return false;
      }
      const card = player === event.player ? event.card1 : event.card2;
      return get.position(card, true) === "o";
    },
    prompt(event, player) {
      const card = player === event.player ? event.card1 : event.card2;
      const target = player === event.player ? event.target : event.player;
      return `\u662F\u5426\u53D1\u52A8\u3010\u950B\u7565\u3011\uFF0C\u4EE4${get.translation(target)}\u83B7\u5F97${get.translation(card)}\uFF1F`;
    },
    logTarget(event, player) {
      return player === event.player ? event.target : event.player;
    },
    async content(event, trigger, player) {
      const card = player === trigger.player ? trigger.card1 : trigger.card2;
      const target = player === trigger.player ? trigger.target : trigger.player;
      await target.gain({ cards: [card], animate: "gain2", log: true });
    }
  },
  mouzhi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("h");
    },
    filterCard: true,
    filterTarget(card, player, target) {
      if (target.storage.mouzhi2 && target.storage.mouzhi2.includes(player)) {
        return false;
      }
      return target !== player;
    },
    delay: 0,
    lose: false,
    discard: false,
    check(card) {
      if (card.name === "du") {
        return 20;
      }
      const player = _status.event.player;
      const useValue = player.getUseValue(card);
      let maxValue = 0;
      game.countPlayer((current) => {
        if (current !== player && !current.hasSkillTag("nogain") && get.attitude(player, current) > 0) {
          const currentValue = current.getUseValue(card);
          if (currentValue > maxValue) {
            maxValue = currentValue;
          }
        }
      });
      if (maxValue > 0 && get.tag(card, "damage")) {
        return 15;
      }
      if (maxValue > useValue) {
        return 10;
      }
      if (player.needsToDiscard()) {
        return 1 / Math.max(0.1, get.value(card));
      }
      return -1;
    },
    async content(event, trigger, player) {
      const cards = event.cards;
      const target = event.target;
      const giveEvent = player.give(cards, target);
      target.addTempSkill("mouzhi2", { player: "phaseEnd" });
      target.storage.mouzhi2.add(player);
      target.storage.mouzhi2.sortBySeat(target);
      target.markSkill("mouzhi2");
      await giveEvent;
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          const card = ui.selected.cards[0];
          if (card.name === "du") {
            return target.hasSkill("lucia_duqu") ? 1 : -1;
          }
          const targetValue = target.getUseValue(card);
          const playerValue = player.getUseValue(card);
          if (targetValue > playerValue) {
            return 2;
          }
          if (targetValue > 0) {
            return 1.5;
          }
          if (player.needsToDiscard()) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  mouzhi2: {
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = [];
      }
    },
    onremove: true,
    trigger: { source: "damageSource" },
    forced: true,
    intro: {
      content: "\u51FA\u724C\u9636\u6BB5\u5185\u7B2C\u4E00\u6B21\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C$\u6478\u4E00\u5F20\u724C"
    },
    sourceSkill: "mouzhi",
    filter(event, player) {
      const phaseUseEvent = event.getParent("phaseUse");
      if (!phaseUseEvent || phaseUseEvent.player !== player) {
        return false;
      }
      const history = event.player.getHistory("damage", (evt) => evt.source === player && evt.getParent("phaseUse") === phaseUseEvent);
      return history[0] === event;
    },
    async content(event, trigger, player) {
      await game.asyncDraw(player.storage.mouzhi2);
      await game.delay();
    }
  },
  yuanlve: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    filter(event, player) {
      return player.hasCards("h", (card) => get.type(card) !== "equip");
    },
    filterCard(card) {
      return get.type(card) !== "equip";
    },
    filterTarget: lib.filter.notMe,
    delay: false,
    discard: false,
    lose: false,
    check(card) {
      if (card.name === "du") {
        return 20;
      }
      const player = _status.event.player;
      const useValue = player.getUseValue(card);
      let maxValue = 0;
      game.countPlayer((current) => {
        if (current !== player && !current.hasSkillTag("nogain") && get.attitude(player, current) > 0) {
          const currentValue = current.getUseValue(card);
          if (currentValue > maxValue) {
            maxValue = currentValue;
          }
        }
      });
      if (maxValue > useValue) {
        return 15;
      }
      if (maxValue > 0) {
        return 10;
      }
      if (player.needsToDiscard()) {
        return 1 / Math.max(0.1, get.value(card));
      }
      return -1;
    },
    async content(event, trigger, player) {
      const { cards, target } = event;
      await player.give(cards, target);
      const result = await target.chooseUseTarget({
        card: cards[0]
      }).forResult();
      if (!result.bool) {
        return;
      }
      await player.draw();
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          const card = ui.selected.cards[0];
          if (card.name === "du") {
            return target.hasSkill("lucia_duqu") ? 1 : -1;
          }
          const targetValue = target.getUseValue(card);
          const playerValue = player.getUseValue(card);
          if (targetValue > playerValue) {
            return 2;
          }
          if (targetValue > 0) {
            return 1.5;
          }
          if (player.needsToDiscard()) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //吕旷吕翔和淳于琼和官渡哔哔机
  spshicai: {
    audio: 2,
    enable: "phaseUse",
    position: "he",
    filter(event, player) {
      return !player.storage.spshicai2 || !player.hasCards("h", (card) => card === player.storage.spshicai2);
    },
    filterCard: true,
    prompt() {
      const str = get.itemtype(_status.pileTop) === "card" ? get.translation(_status.pileTop) : "\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C";
      return `\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97${str}`;
    },
    check(card) {
      const player = _status.event.player;
      const cardx = _status.pileTop;
      if (get.itemtype(cardx) !== "card") {
        return 0;
      }
      const val = player.getUseValue(cardx, null, true);
      if (!val) {
        return 0;
      }
      const val2 = player.getUseValue(card, null, true);
      return (val - val2) / Math.max(0.1, get.value(card));
    },
    async content(event, trigger, player) {
      const card = get.cards()[0];
      player.storage.spshicai2 = card;
      await player.gain({
        cards: [card],
        animate: "draw"
      });
      game.log(player, "\u83B7\u5F97\u4E86\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C");
    },
    group: "spshicai_mark",
    ai: {
      order: 1,
      result: { player: 1 }
    }
  },
  spshicai_mark: {
    trigger: { player: "phaseUseBegin" },
    silent: true,
    firstDo: true,
    sourceSkill: "spshicai",
    async content(event, trigger, player) {
      player.addTempSkill("spshicai2", "phaseUseEnd");
    }
  },
  spshicai2: {
    onremove: true,
    mark: true,
    intro: {
      mark(dialog, content, player) {
        if (player !== game.me) {
          return `${get.translation(player)}\u89C2\u770B\u724C\u5806\u4E2D...`;
        }
        if (get.itemtype(_status.pileTop) !== "card") {
          return "\u724C\u5806\u9876\u65E0\u724C";
        }
        dialog.add([_status.pileTop]);
      }
    }
  },
  spfushi: {
    group: ["zezhu", "chenggong"],
    derivation: ["zezhu", "chenggong"],
    locked: true
  },
  zezhu: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      let enemy = 0;
      let friend = 0;
      let zhu = 0;
      for (const current of game.players) {
        if (current.isEnemyOf(player)) {
          enemy++;
        } else {
          friend++;
        }
        if (current !== player && current.isZhu) {
          zhu++;
        }
      }
      return zhu > 0 && enemy < friend;
    },
    filterTarget(card, player, target) {
      return target !== player && target.isZhu;
    },
    selectTarget: -1,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      const { targets } = event;
      targets.sortBySeat();
      for (const target of targets) {
        if (target.hasGainableCards(player, "he")) {
          await player.gainPlayerCard({ target, position: "he", forced: true });
        } else {
          await player.draw();
        }
      }
      if (player.countCards("he") < targets.length) {
        return;
      }
      const result = await player.chooseCard({
        position: "he",
        forced: true,
        prompt: `\u4F9D\u6B21\u9009\u62E9${get.cnNumber(targets.length)}\u5F20\u724C\uFF0C\u5206\u522B\u4EA4\u7ED9${get.translation(targets)}`,
        selectCard: targets.length,
        ai: (card) => {
          const target = _status.event.getParent().targets[ui.selected.cards.length];
          const current = _status.event.player;
          return get.attitude(current, target) * get.value(card, target);
        }
      }).forResult();
      const list = targets.map((target, index) => [target, result.cards[index]]);
      await game.loseAsync({
        gain_list: list,
        giver: player,
        player,
        cards: result.cards,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
    },
    ai: {
      order: 6,
      result: { player: 1 }
    }
  },
  chenggong: {
    audio: 2,
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      if (!(event.isFirstTarget && event.targets && event.targets.length > 1 && event.player.isIn())) {
        return false;
      }
      let enemy = 0;
      let friend = 0;
      for (const i of game.players) {
        if (i.isEnemyOf(player)) {
          enemy++;
        } else {
          friend++;
        }
      }
      return enemy > friend;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.draw();
    }
  },
  cangchu: {
    trigger: {
      global: "phaseBefore",
      player: ["damageEnd", "enterGame"]
    },
    audio: 2,
    forced: true,
    filter(event, player) {
      if (event.name !== "damage") {
        return event.name !== "phase" || game.phaseNumber === 0;
      }
      return event.hasNature("fire") && player.countMark("cangchu") > 0;
    },
    async content(event, trigger, player) {
      if (trigger.name !== "damage") {
        player.addMark("cangchu", 3);
        return;
      }
      player.removeMark("cangchu", Math.min(trigger.num, player.countMark("cangchu")));
      if (!player.hasMark("cangchu")) {
        event.trigger("cangchuAwaken");
      }
    },
    marktext: "\u7CAE",
    intro: {
      name2: "\u7CAE",
      content: "mark"
    },
    ai: {
      threaten(player, target) {
        return 1 + target.countMark("cangchu") / 2;
      },
      effect: {
        target(card, player, target, current) {
          if (target.hasMark("cangchu")) {
            if (card.name === "sha") {
              if (lib.skill.global.includes("huoshaowuchao") || game.hasNature(card, "fire") || player.hasSkill("zhuque_skill")) {
                return 2;
              }
            }
            if (get.tag(card, "fireDamage") && current < 0) {
              return 2;
            }
          }
        }
      },
      combo: "liangying"
    }
  },
  sushou: {
    audio: 2,
    trigger: { player: "phaseDiscardBegin" },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw(1 + player.countMark("cangchu"));
      const num = Math.min(
        player.countCards("h"),
        player.countCards("he"),
        game.countPlayer((target) => target != player && target.isFriendOf(player))
      );
      if (num) {
        let list = [];
        if (_status.connectMode) {
          game.broadcastAll(() => _status.noclearcountdown = true);
        }
        while (num - list.length > 0) {
          const { bool, targets, cards } = await player.chooseCardTarget({
            prompt: "\u5BBF\u5B88\uFF1A\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u53CB\u65B9\u89D2\u8272\u5404\u4E00\u5F20\u724C",
            position: "he",
            animate: false,
            filterCard(card, player2) {
              return !get.event().list.some((list2) => list2[1] == card);
            },
            filterTarget(card, player2, target) {
              return target != player2 && target.isFriendOf(player2) && !get.event().list.some((list2) => list2[0] == target);
            },
            ai1(card) {
              if (card.name == "shan") {
                return 1;
              }
              return Math.random();
            },
            ai2(target) {
              return get.attitude(get.event().player, target);
            }
          }).set("list", list).forResult();
          if (bool) {
            list.push([targets[0], cards[0]]);
            player.addGaintag(cards, "olsujian_given");
          } else {
            break;
          }
        }
        if (_status.connectMode) {
          game.broadcastAll(() => {
            delete _status.noclearcountdown;
            game.stopCountChoose();
          });
        }
        if (list.length) {
          await game.loseAsync({
            gain_list: list,
            player,
            cards: list.slice().flatMap((list2) => list2[1]),
            giver: player,
            animate: "giveAuto"
          }).setContent("gaincardMultiple");
        }
      }
    }
  },
  liangying: {
    trigger: {
      global: "phaseDrawBegin2",
      player: "cangchuAwaken"
    },
    forced: true,
    audio: false,
    logTarget(event, player) {
      if (event.name === "phaseDraw") {
        return event.player;
      }
      return game.filterPlayer((current) => current.isEnemyOf(player));
    },
    filter(event, player) {
      if (event.name === "cangchu") {
        return true;
      }
      return player.hasMark("cangchu") && !event.numFixed && event.player.isFriendOf(player);
    },
    async content(event, trigger, player) {
      if (trigger.name !== "cangchu") {
        trigger.num++;
        return;
      }
      const loseMaxHpEvent = player.loseMaxHp();
      const list = game.filterPlayer((current) => current.isEnemyOf(player));
      const drawPromise = list.length ? game.asyncDraw(list, 2) : null;
      await loseMaxHpEvent;
      if (drawPromise) {
        await drawPromise;
      }
      await game.delay();
    },
    ai: {
      combo: "cangchu"
    }
  },
  liehou: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    filterTarget(card, player, target) {
      return player.inRange(target) && target.countCards("h");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const giveResult = await target.chooseCard({
        position: "h",
        forced: true,
        prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`
      }).forResult();
      if (!giveResult.bool) {
        return;
      }
      await target.give(giveResult.cards, player);
      if (!player.countCards("h") || !game.hasPlayer((current) => current !== target && player.inRange(current))) {
        return;
      }
      const result = await player.chooseCardTarget({
        position: "h",
        filterCard: true,
        filterTarget: (card, player2, target2) => target2 !== _status.event.getParent().target && player2.inRange(target2),
        forced: true,
        prompt: "\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u7684\u5176\u4ED6\u89D2\u8272",
        ai1: (card) => {
          const current = _status.event.player;
          if (get.name(card) === "du") {
            return 20;
          }
          if (game.hasPlayer((target2) => target2 !== _status.event.getParent().target && current.inRange(target2) && get.attitude(current, target2) > 0 && target2.getUseValue(card) > current.getUseValue(card))) {
            return 12;
          }
          if (game.hasPlayer((target2) => target2 !== current && get.attitude(current, target2) > 0)) {
            if (card.name === "wuxie") {
              return 11;
            }
            if (card.name === "shan" && current.countCards("h", "shan") > 1) {
              return 9;
            }
          }
          return 6 / Math.max(1, get.value(card));
        },
        ai2: (target2) => {
          const current = _status.event.player;
          const card = ui.selected.cards[0];
          const attitude = get.attitude(current, target2);
          if (card.name === "du") {
            return -6 * attitude;
          }
          if (attitude > 0) {
            if (get.position(card) === "h" && target2.getUseValue(card) > current.getUseValue(card)) {
              return 4 * attitude;
            }
            if (get.value(card, target2) > get.value(card, current)) {
              return 2 * attitude;
            }
            return 1.2 * attitude;
          }
          return -attitude * Math.min(4, target2.countCards("he")) / 6;
        }
      }).forResult();
      if (!result.bool) {
        return;
      }
      await player.give(result.cards, result.targets[0]);
    },
    ai: {
      order: 6,
      result: {
        target: -1
      }
    }
  },
  qigong: {
    trigger: { player: "shaMiss" },
    audio: 2,
    filter(event, player) {
      var _a, _b;
      return ((_a = event.targets) == null ? void 0 : _a.length) === 1 && ((_b = event.target) == null ? void 0 : _b.isIn()) && game.hasPlayer((current) => current !== event.target && current.canUse("sha", event.target, false));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: `\u4EE4\u4E00\u540D\u89D2\u8272\u53EF\u518D\u5BF9${get.translation(trigger.target)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011`,
        filterTarget: (card, player2, target) => {
          const source = _status.event.getTrigger().target;
          return target !== source && target.canUse("sha", source, false);
        },
        ai: (target) => {
          const player2 = _status.event.player;
          const card = { name: "sha" };
          const source = _status.event.getTrigger().target;
          if (target.hasSha()) {
            const effect = get.effect(source, card, target, target);
            if (effect > 0) {
              return get.effect(source, card, target, player2);
            }
          }
          return target !== player2 ? Math.random() * get.attitude(player2, target) : 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addTempSkill("qigong_ai", "chooseToUseEnd");
      const next = target.chooseToUse({
        prompt: `\u662F\u5426\u518D\u5BF9${get.translation(trigger.target)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F`,
        filterCard: (card, player2, event2) => get.name(card) === "sha" && lib.filter.filterCard(card, player2, event2),
        filterTarget: (card, player2, target2) => target2 === trigger.target,
        selectTarget: -1
      }).set("addCount", false).set("oncard", () => {
        _status.event.directHit.addArray(game.players);
      });
      await next;
    },
    subSkill: {
      ai: {
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return arg.card && arg.card.name === "sha";
          }
        }
      }
    }
  },
  //和沙摩柯一起上线的新服三将
  spjiedao: {
    audio: 2,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      return player.isDamaged() && game.getGlobalHistory("everything", (evt) => evt.name === "damage" && evt.source === player, event).indexOf(event) === 0 && event.player.isIn();
    },
    logTarget: "player",
    check(trigger, player) {
      if (get.attitude(player, trigger.player) >= -1) {
        return false;
      }
      return !trigger.player.hasSkillTag("filterDamage", null, {
        player,
        card: trigger.card
      });
    },
    async cost(event, trigger, player) {
      const num = player.getDamagedHp();
      const map = {};
      const controls = [];
      for (let i = 1; i <= num; i++) {
        const cn = get.cnNumber(i, true);
        map[cn] = i;
        controls.push(cn);
      }
      controls.push("cancel2");
      const result = await player.chooseControl({
        controls,
        prompt: get.prompt2(event.skill, trigger.player),
        ai: () => {
          if (!lib.skill.spjiedao.check(_status.event.getTrigger(), player)) {
            return "cancel2";
          }
          return get.cnNumber(_status.event.goon, true);
        }
      }).set("goon", num).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        cost_data: map[result.control] || 1
      };
    },
    async content(event, trigger, player) {
      const selectedNum = event.cost_data;
      trigger.num += selectedNum;
      player.when({ global: "damageEnd" }).filter((evt) => evt === trigger).step(async (event2, trigger2, player2) => {
        if (!trigger2.player.isIn()) {
          return;
        }
        await player2.chooseToDiscard({
          selectCard: selectedNum,
          forced: true,
          position: "he"
        });
      });
    }
  },
  biaozhao: {
    audio: 2,
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile({ cards });
      }
    },
    trigger: {
      player: "phaseJieshuBegin"
    },
    direct: true,
    filter(event, player) {
      return player.countCards("he") > 0 && !player.getExpansions("biaozhao").length;
    },
    async content(event, trigger, player) {
      const result = await player.chooseCard({
        position: "he",
        prompt: get.prompt("biaozhao"),
        prompt2: "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u8868\u201D",
        ai: (card) => 6 - get.value(card)
      }).forResult();
      if (!result.bool) {
        return;
      }
      player.logSkill("biaozhao");
      await player.addToExpansion({
        cards: result.cards,
        source: player,
        animate: "give",
        gaintag: ["biaozhao"]
      });
    },
    ai: {
      notemp: true
    },
    group: ["biaozhao2", "biaozhao3"]
  },
  biaozhao2: {
    trigger: {
      global: ["loseAsyncAfter", "loseAfter", "cardsDiscardAfter"]
    },
    forced: true,
    audio: "biaozhao",
    sourceSkill: "biaozhao",
    filter(event, player) {
      if (event.name === "loseAsyncAfter" && event.type !== "discard") {
        return false;
      }
      if (event.name === "lose" && (event.getlx === false || event.position !== ui.discardPile)) {
        return false;
      }
      const expansionCards = player.getExpansions("biaozhao");
      if (!expansionCards.length) {
        return false;
      }
      const suit = get.suit(expansionCards[0]);
      const num = get.number(expansionCards[0]);
      const discardedCards = event.getd();
      for (const card of discardedCards) {
        if (get.suit(card) === suit && get.number(card) === num) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const card = player.getExpansions("biaozhao")[0];
      if (trigger.getParent().name === "discard") {
        await trigger.player.gain({
          cards: [card],
          source: player,
          animate: "give",
          bySelf: true
        });
      } else {
        await player.loseToDiscardpile({ cards: [card] });
      }
      await player.loseHp();
    }
  },
  biaozhao3: {
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    forced: true,
    charlotte: true,
    audio: "biaozhao",
    sourceSkill: "biaozhao",
    filter(event, player) {
      return player.getExpansions("biaozhao").length > 0;
    },
    async content(event, trigger, player) {
      const card = player.getExpansions("biaozhao")[0];
      await player.loseToDiscardpile({ cards: [card] });
      let num = 0;
      game.countPlayer((current) => {
        if (current.countCards("h") > num) {
          num = current.countCards("h");
        }
      });
      const result = await player.chooseTarget({
        prompt: `\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3${num}\u5F20\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F`,
        ai: (target2) => {
          let value = Math.min(_status.event.num - target2.countCards("h"), 5);
          if (target2.isDamaged()) {
            value++;
          }
          return value * get.attitude(_status.event.player, target2);
        }
      }).set("num", num).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.line(target, "green");
      const draw = Math.min(num - target.countCards("h"), 5);
      if (draw > 0) {
        await target.draw(draw);
      }
      await target.recover();
    }
  },
  yechou: {
    audio: 2,
    trigger: {
      player: "die"
    },
    forceDie: true,
    skillAnimation: true,
    animationColor: "wood",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: (card, player2, target) => player2 !== target && target.getDamagedHp() > 1,
        ai: (target) => {
          const attitude = get.attitude(_status.event.player, target);
          if (attitude > 0) {
            return 0;
          }
          const adjustedAttitude = Math.sqrt(0.01 - attitude);
          return adjustedAttitude * (get.distance(_status.currentPhase, target, "absolute") || game.players.length);
        }
      }).set("forceDie", true).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.line(target, "green");
      target.addTempSkill("yechou2", { player: "phaseZhunbeiBegin" });
    },
    ai: {
      expose: 0.5,
      maixie_defend: true
    }
  },
  yechou2: {
    mark: true,
    marktext: "\u4EC7",
    intro: {
      content: "\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\u5931\u53BB1\u70B9\u4F53\u529B\u76F4\u5230\u56DE\u5408\u5F00\u59CB"
    },
    trigger: {
      global: "phaseAfter"
    },
    forced: true,
    sourceSkill: "yechou",
    async content(event, trigger, player) {
      await player.loseHp();
    }
  },
  yanjiao: {
    audio: 2,
    ai: {
      order: 10,
      result: {
        player: 1,
        target: 1.1
      }
    },
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target !== player;
    },
    async content(event, trigger, player) {
      const { target } = event;
      let num = 4;
      if (player.storage.xingshen) {
        num += player.storage.xingshen;
        player.storage.xingshen = 0;
        player.unmarkSkill("xingshen");
      }
      if (player.storage.olxingshen) {
        num += player.storage.olxingshen;
        player.storage.olxingshen = 0;
        player.unmarkSkill("olxingshen");
      }
      num = Math.min(10, num);
      const cards = get.cards(num);
      await game.cardsGotoOrdering(cards);
      await player.showCards(cards);
      let getedResult = lib.skill.yanjiao.getResult(cards);
      if (!getedResult.length) {
        player.addTempSkill("yanjiao2");
        return;
      }
      const { control } = await target.chooseControl({
        controls: ["\u81EA\u52A8\u5206\u914D", "\u624B\u52A8\u5206\u914D"],
        prompt: "\u3010\u4E25\u6559\u3011\uFF1A\u662F\u5426\u8BA9\u7CFB\u7EDF\u81EA\u52A8\u5206\u914D\u65B9\u6848\uFF1F",
        ai: () => 0
      }).forResult();
      if (control === "\u624B\u52A8\u5206\u914D") {
        const moveResult = await target.chooseToMove({
          prompt: "\u4E25\u6559\uFF1A\u5206\u51FA\u70B9\u6570\u76F8\u7B49\u7684\u4E24\u7EC4\u724C",
          list: [
            ["\u672A\u5206\u914D", cards, (list2) => `\u672A\u5206\u914D\uFF08\u70B9\u6570\u548C${list2.reduce((sum, card) => sum + card.number, 0)}\uFF09`],
            ["\u7B2C\u4E00\u7EC4", [], (list2) => `\u7B2C\u4E00\u7EC4\uFF08\u70B9\u6570\u548C${list2.reduce((sum, card) => sum + card.number, 0)}\uFF09`],
            ["\u7B2C\u4E8C\u7EC4", [], (list2) => `\u7B2C\u4E8C\u7EC4\uFF08\u70B9\u6570\u548C${list2.reduce((sum, card) => sum + card.number, 0)}\uFF09`]
          ],
          processAI: () => false
        }).set("chooseTime", `${cards.length * 4}`).set("filterOk", (moved2) => {
          const num1 = moved2[1].reduce((sum, card) => sum + card.number, 0);
          if (num1 === 0) {
            return false;
          }
          const num2 = moved2[2].reduce((sum, card) => sum + card.number, 0);
          return num1 === num2;
        }).forResult();
        if (!moveResult.bool) {
          player.addTempSkill("yanjiao2");
          return;
        }
        const moved = moveResult.moved;
        getedResult = [[moved[1], moved[2], moved[0]]];
      }
      const togain = getedResult[0];
      await target.showCards(togain[0], `${get.translation(target)}\u5206\u51FA\u7684\u7B2C\u4E00\u4EFD\u724C`);
      await target.showCards(togain[1], `${get.translation(target)}\u5206\u51FA\u7684\u7B2C\u4E8C\u4EFD\u724C`);
      const { index } = await target.chooseControl({
        choiceList: [`\u83B7\u5F97${get.translation(togain[0])}`, `\u83B7\u5F97${get.translation(togain[1])}`],
        ai: () => Math.random() < 0.5 ? 1 : 0
      }).forResult();
      const list = [
        [target, togain[index]],
        [player, togain[1 - index]]
      ];
      await game.loseAsync({
        gain_list: list,
        giver: target,
        animate: "gain2"
      }).setContent("gaincardMultiple");
      if (togain[2].length > 1) {
        player.addTempSkill("yanjiao2");
      }
    },
    getResult(cards) {
      const cl = cards.length;
      const maxmium = Math.pow(3, cl);
      const filter = (list) => {
        if (!list[1].length || !list[0].length) {
          return false;
        }
        const num1 = list[1].reduce((sum, card) => sum + card.number, 0);
        const num2 = list[0].reduce((sum, card) => sum + card.number, 0);
        return num1 === num2;
      };
      const results = [];
      for (let i = 0; i < maxmium; i++) {
        const result = [[], [], []];
        for (let j = 0; j < cl; j++) {
          result[Math.floor(i % Math.pow(3, j + 1) / Math.pow(3, j))].push(cards[j]);
        }
        if (filter(result)) {
          results.push(result);
        }
      }
      const filterSame = (list1, list2) => {
        if (list1[1].length !== list2[0].length || list1[0].length !== list2[1].length) {
          return false;
        }
        return list1[0].every((card) => list2[1].includes(card)) && list1[1].every((card) => list2[0].includes(card));
      };
      for (let i = 0; i < results.length; i++) {
        for (let j = i + 1; j < results.length; j++) {
          if (filterSame(results[i], results[j])) {
            results.splice(j--, 1);
          }
        }
      }
      results.sort((a, b) => a[2].length - b[2].length);
      return results.slice(0, 50);
    }
  },
  yanjiao2: {
    marktext: "\u6559",
    mark: true,
    intro: {
      content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-1"
    },
    mod: {
      maxHandcard(player, num) {
        return num - 1;
      }
    }
  },
  xingshen: {
    audio: 2,
    intro: {
      content: "\u4E0B\u4E00\u6B21\u53D1\u52A8\u3010\u4E25\u6559\u3011\u65F6\u591A\u5C55\u793A#\u5F20\u724C"
    },
    trigger: {
      player: "damageEnd"
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw(player.isMinHandcard() ? 2 : 1);
      if (!player.storage.xingshen) {
        player.storage.xingshen = 0;
      }
      player.storage.xingshen += player.isMinHp() ? 2 : 1;
      if (player.storage.xingshen > 4) {
        player.storage.xingshen = 4;
      }
      player.markSkill("xingshen");
    }
  },
  pingjian: {
    initList() {
      game.initCharacterList();
    },
    init(player) {
      player.addSkill("pingjian_check");
      if (!player.storage.pingjian_check) {
        player.storage.pingjian_check = {};
      }
    },
    audio: 2,
    trigger: { player: ["damageEnd", "phaseJieshuBegin"] },
    frequent: true,
    async content(event, trigger, player) {
      var _a;
      if ((_a = Object.keys(player.storage.pingjian_check)) == null ? void 0 : _a.length) {
        Object.keys(player.storage.pingjian_check).forEach((skill) => {
          player.removeSkill(skill);
          const names = player.tempname && player.tempname.filter((i) => {
            var _a2;
            return (_a2 = get.character(i, 3)) == null ? void 0 : _a2.includes(skill);
          });
          if (names) {
            get.nameList(player).forEach((name2) => {
              const { tempname } = get.character(name2);
              if (tempname && Array.isArray(tempname)) {
                names.removeArray(tempname);
              }
            });
            game.broadcastAll((player2, names2) => player2.tempname.removeArray(names2), player, names);
          }
          delete player.storage.pingjian_check[skill];
        });
      }
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      const allList = _status.characterlist.slice(0);
      game.countPlayer((current) => {
        if (current.name && lib.character[current.name] && current.name.indexOf("gz_shibing") !== 0 && current.name.indexOf("gz_jun_") !== 0) {
          allList.add(current.name);
        }
        if (current.name1 && lib.character[current.name1] && current.name1.indexOf("gz_shibing") !== 0 && current.name1.indexOf("gz_jun_") !== 0) {
          allList.add(current.name1);
        }
        if (current.name2 && lib.character[current.name2] && current.name2.indexOf("gz_shibing") !== 0 && current.name2.indexOf("gz_jun_") !== 0) {
          allList.add(current.name2);
        }
      });
      const list = [];
      const skills2 = [];
      const map = [];
      allList.randomSort();
      const triggerName = event.triggername;
      for (const name2 of allList) {
        if (name2.indexOf("zuoci") !== -1 || name2.indexOf("xushao") !== -1) {
          continue;
        }
        const characterSkills = lib.character[name2][3];
        for (const skill of characterSkills) {
          if (player.getStorage("pingjian").includes(skill)) {
            continue;
          }
          if (player.hasSkill(skill, null, null, false)) {
            continue;
          }
          if (skills2.includes(skill)) {
            list.add(name2);
            if (!map[name2]) {
              map[name2] = [];
            }
            map[name2].push(skill);
            skills2.add(skill);
            continue;
          }
          const expandedSkills = [skill];
          game.expandSkills(expandedSkills);
          for (const expandedSkill of expandedSkills) {
            const info = lib.skill[expandedSkill];
            if (get.is.zhuanhuanji(expandedSkill, player)) {
              continue;
            }
            if (!info || !info.trigger || !info.trigger.player || info.silent || info.limited || info.juexingji || info.hiddenSkill || info.dutySkill || info.zhuSkill && !player.isZhu2()) {
              continue;
            }
            if (info.trigger.player === triggerName || Array.isArray(info.trigger.player) && info.trigger.player.includes(triggerName)) {
              if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
                continue;
              }
              if (info.init) {
                continue;
              }
              if (info.filter) {
                try {
                  const bool = info.filter(trigger, player, triggerName);
                  if (!bool) {
                    continue;
                  }
                } catch (e) {
                  continue;
                }
              }
              list.add(name2);
              if (!map[name2]) {
                map[name2] = [];
              }
              map[name2].push(skill);
              skills2.add(skill);
              break;
            }
          }
        }
        if (list.length > 2) {
          break;
        }
      }
      if (!skills2.length) {
        return;
      }
      event.list = list;
      const result = await player.chooseControl({ controls: skills2 }).set("dialog", ["\u8BC4\u9274\uFF1A\u8BF7\u9009\u62E9\u5C1D\u8BD5\u53D1\u52A8\u7684\u6280\u80FD", [list, "character"]]).forResult();
      player.markAuto("pingjian", [result.control]);
      player.addTempSkill(result.control);
      player.storage.pingjian_check[result.control] = trigger.name === "damage" ? trigger : "phaseJieshu";
      const name = event.list.find((name2) => lib.character[name2][3].includes(result.control));
      if (name) {
        game.broadcastAll((player2, name2) => player2.tempname.add(name2), player, name);
      }
    },
    group: "pingjian_use",
    phaseUse_special: [],
    ai: { threaten: 5 }
  },
  pingjian_use: {
    audio: "pingjian",
    enable: "phaseUse",
    usable: 1,
    sourceSkill: "pingjian",
    prompt: () => lib.translate.pingjian_info,
    async content(event, trigger, player) {
      var _a, _b;
      if ((_a = Object.keys(player.storage.pingjian_check)) == null ? void 0 : _a.length) {
        Object.keys(player.storage.pingjian_check).forEach((skill) => {
          player.removeSkill(skill);
          const names = player.tempname && player.tempname.filter((i) => {
            var _a2;
            return (_a2 = get.character(i, 3)) == null ? void 0 : _a2.includes(skill);
          });
          if (names) {
            get.nameList(player).forEach((name2) => {
              const { tempname } = get.character(name2);
              if (tempname && Array.isArray(tempname)) {
                names.removeArray(tempname);
              }
            });
            game.broadcastAll((player2, names2) => player2.tempname.removeArray(names2), player, names);
          }
          delete player.storage.pingjian_check[skill];
        });
      }
      const list = [];
      const skills2 = [];
      const map = [];
      const phaseUseEvent = event.getParent(2);
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      const allList = _status.characterlist.slice(0);
      game.countPlayer((current) => {
        if (current.name && lib.character[current.name] && current.name.indexOf("gz_shibing") !== 0 && current.name.indexOf("gz_jun_") !== 0) {
          allList.add(current.name);
        }
        if (current.name1 && lib.character[current.name1] && current.name1.indexOf("gz_shibing") !== 0 && current.name1.indexOf("gz_jun_") !== 0) {
          allList.add(current.name1);
        }
        if (current.name2 && lib.character[current.name2] && current.name2.indexOf("gz_shibing") !== 0 && current.name2.indexOf("gz_jun_") !== 0) {
          allList.add(current.name2);
        }
      });
      allList.randomSort();
      for (const name2 of allList) {
        if (name2.indexOf("zuoci") !== -1 || name2.indexOf("xushao") !== -1) {
          continue;
        }
        const characterSkills = lib.character[name2][3];
        for (const skill of characterSkills) {
          if (player.getStorage("pingjian").includes(skill)) {
            continue;
          }
          if (player.hasSkill(skill, null, null, false)) {
            continue;
          }
          if (get.is.locked(skill, player)) {
            continue;
          }
          const skillInfoText = get.plainText(lib.translate[`${skill}_info`] || "");
          if (skills2.includes(skill) || skillInfoText.includes("\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5") && !skillInfoText.includes("\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5916")) {
            list.add(name2);
            (_b = map[name2]) != null ? _b : map[name2] = [];
            map[name2].push(skill);
            skills2.add(skill);
            continue;
          }
          const expandedSkills = [skill];
          game.expandSkills(expandedSkills);
          for (const expandedSkill of expandedSkills) {
            const skillInfo = lib.skill[expandedSkill];
            if (get.is.zhuanhuanji(expandedSkill, player)) {
              continue;
            }
            if (!skillInfo || !skillInfo.enable || skillInfo.charlotte || skillInfo.limited || skillInfo.juexingji || skillInfo.hiddenSkill || skillInfo.dutySkill || skillInfo.zhuSkill && !player.isZhu2()) {
              continue;
            }
            if (skillInfo.enable === "phaseUse" || Array.isArray(skillInfo.enable) && skillInfo.enable.includes("phaseUse") || skillInfo.enable === "chooseToUse" || Array.isArray(skillInfo.enable) && skillInfo.enable.includes("chooseToUse")) {
              if (skillInfo.ai && (skillInfo.ai.combo || skillInfo.ai.notemp || skillInfo.ai.neg)) {
                continue;
              }
              if (skillInfo.init || skillInfo.onChooseToUse) {
                continue;
              }
              if (skillInfo.filter) {
                try {
                  const bool = skillInfo.filter(phaseUseEvent, player);
                  if (!bool) {
                    continue;
                  }
                } catch (e) {
                  continue;
                }
              } else if (skillInfo.viewAs && typeof skillInfo.viewAs !== "function") {
                try {
                  if (phaseUseEvent.filterCard && !phaseUseEvent.filterCard(skillInfo.viewAs, player, phaseUseEvent)) {
                    continue;
                  }
                  if (skillInfo.viewAsFilter && skillInfo.viewAsFilter(player) === false) {
                    continue;
                  }
                } catch (e) {
                  continue;
                }
              }
              list.add(name2);
              if (!map[name2]) {
                map[name2] = [];
              }
              map[name2].push(skill);
              skills2.add(skill);
              break;
            }
          }
        }
        if (list.length > 2) {
          break;
        }
      }
      if (!skills2.length) {
        return;
      }
      event.list = list;
      const result = await player.chooseControl({ controls: skills2 }).set("dialog", ["\u8BC4\u9274\uFF1A\u8BF7\u9009\u62E9\u5C1D\u8BD5\u53D1\u52A8\u7684\u6280\u80FD", [list, "character"]]).forResult();
      player.markAuto("pingjian", [result.control]);
      player.addTempSkill(result.control);
      player.storage.pingjian_check[result.control] = "phaseUse";
      const name = event.list.find((name2) => lib.character[name2][3].includes(result.control));
      if (name) {
        game.broadcastAll((player2, name2) => player2.tempname.add(name2), player, name);
      }
    },
    ai: { order: 12, result: { player: 1 } }
  },
  pingjian_check: {
    charlotte: true,
    trigger: { player: ["useSkill", "logSkillBegin"] },
    sourceSkill: "pingjian",
    filter(event, player) {
      const info = get.info(event.skill);
      if (info && info.charlotte) {
        return false;
      }
      const skill = get.sourceSkillFor(event);
      return player.storage.pingjian_check[skill];
    },
    direct: true,
    firstDo: true,
    priority: Infinity,
    async content(event, trigger, player) {
      const skill = get.sourceSkillFor(trigger);
      player.removeSkill(skill);
      const names = player.tempname && player.tempname.filter((i) => {
        var _a;
        return (_a = get.character(i, 3)) == null ? void 0 : _a.includes(skill);
      });
      if (names) {
        get.nameList(player).forEach((name) => {
          const { tempname } = get.character(name);
          if (tempname && Array.isArray(tempname)) {
            names.removeArray(tempname);
          }
        });
        game.broadcastAll((player2, names2) => player2.tempname.removeArray(names2), player, names);
      }
      delete player.storage.pingjian_check[skill];
    },
    group: "pingjian_check2"
  },
  pingjian_check2: {
    charlotte: true,
    trigger: { player: ["phaseUseEnd", "damageEnd", "phaseJieshuBegin"] },
    sourceSkill: "pingjian",
    filter(event, player) {
      return Object.keys(player.storage.pingjian_check).find((skill) => {
        if (event.name !== "damage") {
          return player.storage.pingjian_check[skill] === event.name;
        }
        return player.storage.pingjian_check[skill] === event;
      });
    },
    direct: true,
    lastDo: true,
    priority: -Infinity,
    async content(event, trigger, player) {
      const skills2 = Object.keys(player.storage.pingjian_check).filter((skill) => {
        if (trigger.name !== "damage") {
          return player.storage.pingjian_check[skill] === trigger.name;
        }
        return player.storage.pingjian_check[skill] === trigger;
      });
      player.removeSkill(skills2);
      const names = player.tempname && player.tempname.filter((i) => skills2.some((skill) => {
        var _a;
        return (_a = get.character(i, 3)) == null ? void 0 : _a.includes(skill);
      }));
      if (names) {
        get.nameList(player).forEach((name) => {
          const { tempname } = get.character(name);
          if (tempname && Array.isArray(tempname)) {
            names.removeArray(tempname);
          }
        });
        game.broadcastAll((player2, names2) => player2.tempname.removeArray(names2), player, names);
      }
      for (const skill of skills2) {
        delete player.storage.pingjian_check[skill];
      }
    }
  },
  //上兵伐谋
  //伊籍在标包 不会移动
  songshu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards("h");
    },
    filterTarget(card, player, target) {
      return target !== player && player.canCompare(target);
    },
    async content(event, trigger, player) {
      const target = event.target;
      const result = await player.chooseToCompare(target).set("small", get.attitude(player, target) > 0).forResult();
      if (result.bool) {
        target.addTempSkill("songshu_ai");
        return;
      }
      const playerDrawEvent = player.draw({
        num: 2,
        nodelay: true
      });
      const targetDrawEvent = target.draw(2);
      player.tempBanSkill("songshu", "phaseUseAfter");
      await playerDrawEvent;
      await targetDrawEvent;
    },
    ai: {
      basic: {
        order: 1
      },
      expose: 0.2,
      result: {
        target(player, target) {
          if (target.hasSkill("songshu_ai", null, null, false)) {
            return 0;
          }
          let maxNumber = 0;
          const targetCards = target.getCards("h");
          for (const card of targetCards) {
            if (get.number(card) > maxNumber) {
              maxNumber = get.number(card);
            }
          }
          if (maxNumber > 10) {
            maxNumber = 10;
          }
          if (maxNumber < 5 && targetCards.length > 1) {
            maxNumber = 5;
          }
          const cards = player.getCards("h");
          for (const card of cards) {
            if (get.number(card) < maxNumber) {
              return 1;
            }
          }
          return 0;
        }
      }
    }
  },
  songshu_ai: { charlotte: true },
  sibian: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      const cards = get.cards(4);
      await game.cardsGotoOrdering(cards);
      await player.showCards(cards);
      cards.sort((a, b) => b.number - a.number);
      const gains = [];
      const remainingCards = [];
      const extremeNumbers = [cards[0].number, cards[3].number];
      for (const card of cards) {
        if (extremeNumbers.includes(card.number)) {
          gains.push(card);
        } else {
          remainingCards.push(card);
        }
      }
      await player.gain({
        cards: gains,
        animate: "gain2"
      });
      if (!remainingCards.length) {
        return;
      }
      const result = await player.chooseTarget({
        prompt: `\u662F\u5426\u4EE4\u4E00\u540D\u624B\u724C\u6570\u6700\u5C11\u7684\u89D2\u8272\u83B7\u5F97${get.translation(remainingCards)}`,
        filterTarget: (_card, _player, target2) => target2.isMinHandcard(),
        ai: (target2) => get.attitude(_status.event.player, target2)
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.line(target);
      player.addExpose(0.2);
      await target.gain({
        cards: remainingCards,
        animate: "gain2"
      });
    }
  },
  lslixun: {
    audio: 2,
    forced: true,
    trigger: { player: "damageBegin4" },
    marktext: "\u73E0",
    intro: {
      name2: "\u73E0",
      content: "\u5171\u6709#\u4E2A\u201C\u73E0\u201D"
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.addMark("lslixun", trigger.num);
    },
    group: "lslixun_fate"
  },
  lslixun_fate: {
    audio: "lslixun",
    trigger: { player: "phaseUseBegin" },
    forced: true,
    sourceSkill: "lslixun",
    filter(event, player) {
      return player.countMark("lslixun") > 0;
    },
    async content(event, trigger, player) {
      var _a;
      event.forceDie = true;
      _status.lslixun = player.countMark("lslixun");
      const judgeResult = await player.judge({
        judge: (card) => {
          if (get.number(card) < _status.lslixun) {
            return -_status.lslixun;
          }
          return 1;
        },
        judge2: (result) => result.bool
      }).forResult();
      delete _status.lslixun;
      if (judgeResult.bool) {
        return;
      }
      const discardResult = await player.chooseToDiscard({
        selectCard: [1, player.countMark("lslixun")],
        position: "h",
        ai: lib.skill.qiangxi.check
      }).forResult();
      let num = player.countMark("lslixun");
      if ((_a = discardResult.cards) == null ? void 0 : _a.length) {
        num -= discardResult.cards.length;
      }
      if (num) {
        await player.loseHp(num);
      }
    }
  },
  lskuizhu: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return !player.isMaxHp(true);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("lskuizhu"),
        filterTarget: (_card, player2, target) => target !== player2 && target.isMaxHp(),
        ai: (target) => {
          const targetHandCount = Math.min(5, target.countCards("h"));
          const delta = targetHandCount - player.countCards("h");
          if (delta <= 0) {
            return 0;
          }
          if (get.attitude(player, target) < 1) {
            return false;
          }
          return target.countCards("he", (card) => lib.skill.zhiheng.check(card) > 0) > 1 ? delta : 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      await player.drawTo(Math.min(5, target.countCards("h")));
      if (!player.hasCards("h")) {
        return;
      }
      await target.viewHandcards(player);
      if (!target.hasCards("h")) {
        return;
      }
      const result = await target.chooseToDiscard({
        forced: true,
        position: "h",
        selectCard: [0, player.countCards("h")],
        prompt: `\u5F03\u7F6E\u81F3\u591A${get.cnNumber(player.countCards("h"))}\u5F20\u624B\u724C\uFF0C\u5E76\u83B7\u5F97${get.translation(player)}\u7B49\u91CF\u7684\u624B\u724C`,
        allowChooseAll: true,
        ai: (card) => {
          if (ui.selected.cards.length > 1) {
            return -1;
          }
          return lib.skill.zhiheng.check(card);
        }
      }).forResult();
      let result2 = result;
      if (result.bool && ((_a = result.cards) == null ? void 0 : _a.length) && player.hasGainableCards(target, "h")) {
        result2 = await target.gainPlayerCard({
          target: player,
          position: "h",
          forced: true,
          selectButton: result.cards.length,
          visible: true
        }).forResult();
      }
      if (!result2.bool || !result2.cards || result2.cards.length <= 1) {
        return;
      }
      const forced = !(player.storage.lslixun > 0);
      const result3 = await player.chooseTarget({
        forced,
        prompt: `\u4EE4${get.translation(target)}\u5BF9\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3${forced ? "" : "\uFF0C\u6216\u70B9\u300C\u53D6\u6D88\u300D\u79FB\u53BB\u4E00\u4E2A\u201C\u73E0\u201D"}`,
        filterTarget: (_card, _player, damageTarget) => damageTarget !== target && target.inRange(damageTarget),
        ai: (damageTarget) => get.damageEffect(damageTarget, target, player)
      }).forResult();
      if (!result3.bool || !((_b = result3.targets) == null ? void 0 : _b.length)) {
        player.removeMark("lslixun", 1);
        return;
      }
      const target2 = result3.targets[0];
      player.line(target2);
      await target2.damage({ source: target });
    },
    ai: {
      expose: 0.25
    }
  },
  xpchijie: {
    audio: 2,
    trigger: {
      target: "useCardToAfter"
    },
    filter(event, player) {
      const evt = event.getParent();
      const targets = evt.targets.slice(evt.num + 1);
      return event.player !== player && targets.length > 0;
    },
    usable: 1,
    prompt2(event, player) {
      const evt = event.getParent();
      const targets = evt.targets.slice(evt.num + 1);
      return `\u4EE4${get.translation(event.card)}\u5BF9${get.translation(targets)}\u65E0\u6548`;
    },
    check(event, player) {
      const evt = event.getParent();
      const targets = evt.targets.slice(evt.num + 1);
      let num = 0;
      for (const current of targets) {
        num += get.effect(current, evt.card, evt.player, player);
      }
      return num < -1;
    },
    async content(event, trigger, player) {
      const evt = trigger.getParent();
      evt.excluded.addArray(evt.targets);
    },
    group: "xpchijie2"
  },
  xpchijie2: {
    trigger: { global: "useCardAfter" },
    audio: "xpchijie",
    sourceSkill: "xpchijie",
    filter(event, player) {
      return event.player !== player && event.targets.includes(player) && event.cards.filterInD().length > 0 && !game.hasPlayer2((current) => current.getHistory("damage", (evt) => evt.card === event.card).length > 0);
    },
    usable: 1,
    check(event, player) {
      return get.value(event.cards.filterInD(), player, "raw") > 0;
    },
    prompt2(event, player) {
      return `\u83B7\u5F97${get.translation(event.cards.filterInD())}\u3002`;
    },
    async content(event, trigger, player) {
      await player.gain({
        cards: trigger.cards.filterInD(),
        log: true,
        animate: "gain2"
      });
    }
  },
  xpchijie4: {},
  yinju: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    filterTarget: lib.filter.notMe,
    skillAnimation: true,
    animationColor: "water",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.yinju2 = event.target;
      player.addTempSkill("yinju2");
      event.target.addTempSkill("yinju2_target");
    },
    ai: {
      result: {
        order: 10,
        player(player, target) {
          if (player.hasCards("hs", (card) => get.tag(card, "damage") && player.canUse(card, target)) && target.hp <= 2) {
            return 0.1;
          }
          if (player.countCards("hes", (card) => player.canUse(card, target)) <= 2) {
            return -100;
          }
          return 1;
        },
        target(player, target) {
          return target.isDamaged() ? 5 : 3;
        }
      }
    }
  },
  yinju2: {
    trigger: {
      player: "useCardToPlayered",
      source: "damageBefore"
    },
    forced: true,
    onremove: true,
    filter(event, player, name) {
      if (name == "useCardToPlayered") {
        return event.target == player.storage.yinju2;
      }
      return event.player == player.storage.yinju2;
    },
    logTarget(event) {
      return event[event.name == "damage" ? "player" : "target"];
    },
    async content(event, trigger, player) {
      if (trigger.name === "damage") {
        trigger.cancel();
        await trigger.player.recover(trigger.num);
      } else {
        await game.asyncDraw([player, trigger.target]);
        await game.delayx();
      }
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (target !== player.storage.yinju2) {
            return;
          }
          if (card.name === "lebu") {
            return;
          }
          return [1, 0.6, 1, 0.6];
        }
      }
    },
    subSkill: {
      target: {
        charlotte: true,
        ai: {
          effect: {
            target(card, player, target) {
              if (!player || target !== player.storage.yinju2) {
                return;
              }
              if (card.name !== "huogong" && get.tag(card, "damage")) {
                return [0, target.isDamaged() ? 2.5 : 0.6, 0, 1];
              }
              return [1, 0.6, 1, 1];
            }
          }
        }
      }
    }
  },
  rewenji: {
    audio: "spwenji",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && current.hasCards("he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: (_card, player2, target) => target !== player2 && target.hasCards("he"),
        ai: (target) => {
          const att = get.attitude(_status.event.player, target);
          if (att > 0) {
            return Math.sqrt(att) / 10;
          }
          return 5 - att;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const cardResult = await target.chooseCard({
        position: "he",
        forced: true,
        prompt: `\u95EE\u8BA1\uFF1A\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${get.translation(player)}`
      }).forResult();
      if (!cardResult.bool) {
        return;
      }
      player.addTempSkill("rewenji_respond");
      player.storage.rewenji_respond = get.type2(cardResult.cards[0], target);
      await target.give(cardResult.cards, player, true);
    },
    subSkill: {
      respond: {
        onremove: true,
        trigger: { player: "useCard" },
        forced: true,
        charlotte: true,
        audio: "spwenji",
        filter(event, player) {
          return get.type2(event.card) === player.storage.rewenji_respond;
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer((current) => current !== player));
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return get.type2(arg.card) === player.storage.rewenji_respond;
          }
        }
      }
    }
  },
  spwenji: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && current.countCards("he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: (_card, player2, target) => target !== player2 && target.countCards("he") > 0,
        ai: (target) => {
          const att = get.attitude(_status.event.player, target);
          if (att > 0) {
            return Math.sqrt(att) / 10;
          }
          return 5 - att;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const cardResult = await target.chooseCard({
        position: "he",
        forced: true,
        prompt: `\u95EE\u8BA1\uFF1A\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${get.translation(player)}`
      }).forResult();
      if (!cardResult.bool) {
        return;
      }
      player.addTempSkill("spwenji_respond");
      player.storage.spwenji_respond = cardResult.cards[0].name;
      await target.give(cardResult.cards, player, true);
    },
    subSkill: {
      respond: {
        onremove: true,
        trigger: { player: "useCard" },
        forced: true,
        charlotte: true,
        audio: "spwenji",
        filter(event, player) {
          return event.card.name === player.storage.spwenji_respond;
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer((current) => current !== player));
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return arg.card.name === player.storage.spwenji_respond;
          }
        }
      }
    }
  },
  sptunjiang: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    filter(event, player) {
      return player.getHistory("useCard", (evt) => {
        if (evt.targets && evt.targets.length && evt.isPhaseUsing()) {
          const targets = evt.targets.slice(0);
          while (targets.includes(player)) {
            targets.remove(player);
          }
          return targets.length > 0;
        }
        return false;
      }).length === 0;
    },
    async content(event, trigger, player) {
      await player.draw(game.countGroup());
    }
  },
  bingzhao: {
    audio: 2,
    trigger: {
      global: ["phaseBefore", "zhuUpdate"],
      player: "enterGame"
    },
    filter(event, player) {
      if (player.storage.bingzhao) {
        return false;
      }
      return lib.group.some((group) => group != player.group) && player.hasZhuSkill("bingzhao") && (event.name != "phase" || game.phaseNumber == 0);
    },
    zhuSkill: true,
    async cost(event, trigger, player) {
      const list = lib.group.filter((group) => group != player.group).slice();
      const maxGroup = list.slice().sort((a, b) => {
        return game.countPlayer((current) => {
          return current.group == b && current != player;
        }) - game.countPlayer((current) => {
          return current.group == a && current != player;
        });
      })[0];
      const { control } = await player.chooseControl(list).set("prompt", "\u79C9\u8BCF\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u5176\u4ED6\u52BF\u529B").set("ai", () => {
        return get.event().choice;
      }).set("choice", maxGroup).forResult();
      event.result = { bool: true, cost_data: control };
    },
    async content(event, trigger, player) {
      const { cost_data: group } = event;
      player.popup(get.translation(group) + "\u52BF\u529B", get.groupnature(group, "raw"));
      game.log(player, "\u9009\u62E9\u4E86", "#y" + get.translation(group) + "\u52BF\u529B");
      player.storage[event.name] = group;
      player.markSkill(event.name);
    },
    intro: { content: "\u5DF2\u9009\u62E9\u4E86$\u52BF\u529B" },
    ai: { combo: "guju" }
  },
  baijia: {
    audio: 2,
    audioname: ["tw_beimihu"],
    derivation: "bmcanshi",
    juexingji: true,
    ai: { combo: "guju" },
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.getAllHistory("gain", (evt) => evt.getParent().name == "draw" && evt.getParent(2).name == "guju").reduce((num, evt) => num + evt.cards.length, 0) >= 7;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recover();
      const targets = game.filterPlayer((current) => player != current && !current.hasMark("zongkui_mark"));
      if (targets.length) {
        for (const target of targets.sortBySeat()) {
          target.addMark("zongkui_mark", 1);
          player.line(target, "green");
        }
      }
      await player.changeSkills(["bmcanshi"], ["guju"]);
    }
  },
  bmcanshi: {
    audio: 2,
    audioname: ["tw_beimihu"],
    trigger: {
      player: "useCard2",
      target: "useCardToTarget"
    },
    filter(event, player, name) {
      const { targets, card } = event;
      if (!["basic", "trick"].includes(get.type(card))) {
        return false;
      }
      if (!targets || targets.length != 1) {
        return false;
      }
      if (name == "useCardToTarget") {
        return event.player.hasMark("zongkui_mark");
      }
      const info = get.info(card);
      if (info.multitarget) {
        return false;
      }
      if (info.allowMultiple == false) {
        return false;
      }
      return game.hasPlayer((current) => {
        if (!current.hasMark("zongkui_mark")) {
          return false;
        }
        return !targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
      });
    },
    check(event, player) {
      return get.attitude(event.player, player) < 0 && get.effect(player, event.card, event.player, player) < 0;
    },
    async cost(event, trigger, player) {
      if (event.triggername == "useCardToTarget") {
        const { player: target } = trigger;
        const result = await player.chooseBool(get.prompt2(event.skill, target)).set("choice", get.info(event.skill).check(trigger, player)).forResult();
        if (result == null ? void 0 : result.bool) {
          event.result = { bool: true, targets: [target] };
        }
      } else {
        event.result = await player.chooseTarget(get.prompt2(event.skill), [1, Infinity], (card, player2, target) => {
          if (!target.hasMark("zongkui_mark")) {
            return false;
          }
          const trigger2 = get.event().getTrigger();
          return !trigger2.targets.includes(target) && lib.filter.targetEnabled2(trigger2.card, player2, target);
        }).set("ai", (target) => {
          const player2 = get.player();
          return get.effect(target, get.event().getTrigger().card, player2, player2);
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      if (event.triggername == "useCardToTarget") {
        trigger.targets.remove(player);
        trigger.getParent().triggeredTargets2.remove(player);
        await game.delay();
        trigger.player.removeMark("zongkui_mark");
      } else {
        if (!event.isMine() && !event.isOnline()) {
          await game.delayx();
        }
        const { targets } = event;
        targets.sortBySeat().forEach((current) => current.removeMark("zongkui_mark", 1));
        trigger.targets.addArray(event.targets);
      }
    },
    ai: { combo: "zongkui" }
  },
  guju: {
    audio: 2,
    audioname: ["tw_beimihu"],
    trigger: { global: "damageEnd" },
    forced: true,
    filter(event, player) {
      return event.player != player && event.player.hasMark("zongkui_mark");
    },
    async content(event, trigger, player) {
      await player.draw();
      player.addMark(event.name, 1, false);
      const { player: target } = trigger;
      if (player.hasZhuSkill("bingzhao", target) && target.group == player.storage.bingzhao && target.isIn()) {
        const result = await target.chooseBool(`\u662F\u5426\u5BF9${get.translation(player)}\u53D1\u52A8\u3010\u79C9\u8BCF\u3011\uFF1F`).set("choice", get.attitude(target, player) > 1).forResult();
        if (!(result == null ? void 0 : result.bool)) {
          return;
        }
        target.logSkill("bingzhao", player);
        await player.draw();
        player.addMark(event.name, 1, false);
      }
    },
    intro: { content: "\u5DF2\u56E0\u3016\u9AA8\u75BD\u3017\u83B7\u5F97#\u5F20\u724C" },
    ai: { combo: "zongkui" }
  },
  zongkui: {
    trigger: {
      player: "phaseBeforeEnd",
      global: "roundStart"
    },
    audio: 2,
    audioname: ["tw_beimihu"],
    filter(event, player, name) {
      return game.hasPlayer((current) => {
        if (name == "roundStart" && !current.isMinHp()) {
          return false;
        }
        return current != player && !current.hasMark("zongkui_mark");
      });
    },
    async cost(event, trigger, player) {
      const targets = game.filterPlayer((current) => {
        if (event.triggername == "roundStart" && !current.isMinHp()) {
          return false;
        }
        return current != player && !current.hasMark("zongkui_mark");
      });
      if (event.triggername == "roundStart" && targets.length == 1) {
        event.result = { bool: true, targets };
      } else {
        const round = event.triggername == "roundStart";
        const next = player.chooseTarget(get.prompt(event.skill), `\u4EE4\u4E00\u540D${event.triggername == "roundStart" ? "\u4F53\u529B\u503C\u6700\u5C0F\u7684" : ""}\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u5080\u201D\u6807\u8BB0`, (card, player2, target) => {
          if (get.event().round && !target.isMinHp()) {
            return false;
          }
          return target != player2 && !target.hasMark("zongkui_mark");
        }).set("ai", (target) => {
          const num = target.isMinHp() ? 0.5 : 1;
          return num * get.threaten(target);
        }).set("round", round);
        if (round) {
          next.set("forced", true);
        }
        event.result = await next.forResult();
      }
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      target.addMark("zongkui_mark", 1);
      await game.delayx();
    },
    subSkill: {
      mark: {
        marktext: "\u5080",
        intro: {
          name2: "\u5080",
          content: "mark"
        }
      }
    },
    ai: {
      combo: "guju",
      threaten: 1.4
    }
  },
  xinfu_langxi: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current != player && current.hp <= player.hp;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.name.slice(0, -5)), "\u5BF9\u4E00\u540D\u4F53\u529B\u503C\u4E0D\u5927\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62100-2\u70B9\u968F\u673A\u4F24\u5BB3", (card, player2, target) => {
        return target !== player2 && target.hp <= player2.hp;
      }).set("ai", (target) => {
        const player2 = get.event().player, att = get.attitude(player2, target);
        if (att > 0) {
          return 0;
        }
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (get.mode() !== "identity" || player.identity !== "nei") {
        player.addExpose(0.3);
      }
      event.num = get.rand(1, 6);
      const num = Math.ceil(event.num / 2 - 1);
      player.popup(num ? get.cnNumber(num) + "\u70B9" : "\u{1F40F}\u88AD");
      await target.damage(Math.ceil(event.num / 2 - 1));
    },
    ai: {
      threaten: 1.7
    }
  },
  xinfu_yisuan: {
    usable: 1,
    audio: 2,
    trigger: {
      player: "useCardEnd"
    },
    check(event, player) {
      return get.value(event.cards) + player.maxHp * 2 - 18 > 0;
    },
    prompt2(event, player) {
      return `\u4F60\u53EF\u4EE5\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u83B7\u5F97${get.translation(event.cards.filterInD())}\u3002`;
    },
    filter(event, player) {
      return player.isPhaseUsing() && get.type(event.card) === "trick" && event.cards.filterInD().length > 0;
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      await player.gain({
        cards: trigger.cards.filterInD(),
        animate: "gain2",
        log: true
      });
    }
  },
  xinfu_xingluan: {
    usable: 1,
    audio: 2,
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      if (!player.isPhaseUsing()) {
        return false;
      }
      if (get.type(event.card) === void 0) {
        return false;
      }
      return event.targets && event.targets.length === 1;
    },
    async content(event, trigger, player) {
      const card = get.cardPile2((card2) => card2.number === 6, "random");
      if (!card) {
        player.chat("\u65E0\u724C\u53EF\u5F97\u4E86\u5417");
        game.log("\u4F46\u662F\u724C\u5806\u91CC\u9762\u5DF2\u7ECF\u6CA1\u6709\u70B9\u6570\u4E3A6\u7684\u724C\u4E86\uFF01");
        return;
      }
      await player.gain({ cards: [card], animate: "gain2" });
    }
  },
  xinfu_lveming: {
    intro: {
      content: "\u5DF2\u53D1\u52A8\u8FC7#\u6B21"
    },
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player !== target && target.countCards("e") < player.countCards("e");
    },
    async content(event, trigger, player) {
      const target = event.target;
      const list = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((index) => get.strNumber(index));
      const controlResult = await target.chooseControl({
        controls: list,
        prompt: "\u8BF7\u9009\u62E9\u4E00\u4E2A\u70B9\u6570",
        ai: () => get.rand(0, 12)
      }).forResult();
      const num = controlResult.control ? controlResult.index + 1 : 13;
      target.$damagepop(controlResult.control || "K", "thunder");
      event.num = num;
      game.log(target, "\u9009\u62E9\u7684\u70B9\u6570\u662F", `#y${get.strNumber(num)}`);
      player.addMark(event.name, 1, false);
      const judgeResult = await player.judge({
        judge: (card2) => {
          if (card2.number === _status.event.getParent("xinfu_lveming").num) {
            return 4;
          }
          return 0;
        }
      }).forResult();
      if (judgeResult.bool) {
        await target.damage(2);
        return;
      }
      const card = target.getCards("hej").randomGet();
      if (card) {
        await player.gain({
          cards: [card],
          source: target,
          animate: "giveAuto",
          bySelf: true
        });
      }
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          if (target.countCards("hej")) {
            return 0.92;
          }
          return 0;
        },
        target(player, target) {
          const numj = target.countCards("j");
          const numhe = target.countCards("he");
          if (numhe + numj > 0) {
            return (1.6 * numj - numhe) / (numj + numhe) - 0.3;
          }
          return -0.3;
        }
      },
      threaten: 1.1
    }
  },
  xinfu_tunjun: {
    skillAnimation: true,
    animationColor: "metal",
    limited: true,
    enable: "phaseUse",
    audio: 2,
    filter(event, player) {
      return player.hasMark("xinfu_lveming");
    },
    filterTarget: true,
    selectTarget: 1,
    async content(event, trigger, player) {
      const { target } = event;
      player.awakenSkill(event.name);
      let num = player.countMark("xinfu_lveming");
      while (num > 0) {
        num--;
        const card = get.cardPile2((card2) => get.type(card2) == "equip" && target.canEquip(card2));
        if (card) {
          target.$gain(card);
          await target.chooseUseTarget({ forced: true, card, animate: false, nopopup: true });
        } else {
          break;
        }
      }
    },
    ai: {
      combo: "xinfu_lveming",
      order(item, player) {
        player != null ? player : player = get.player();
        let num = 0;
        for (let i = 1; i < 6; i++) {
          num += player.countEquipableSlot(i);
        }
        if (num <= 2) {
          return 6;
        }
        if (player.hp <= 2 || !game.hasPlayer((current) => {
          if (player == current || get.attitude(player, current) < 0 || current.hp <= 1) {
            return false;
          }
          return current.hp > 2 || current.countCards("hs") > 2;
        })) {
          return 1;
        }
        return 0;
      },
      result: {
        target(player, target) {
          let num = 0;
          for (let i = 1; i < 6; i++) {
            num += target.countEquipableSlot(i);
          }
          return num;
        }
      }
    }
  },
  xinfu_tanbei: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player !== target;
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result = { index: 1 };
      if (target.hasCards("hej")) {
        result = await target.chooseControl({
          choiceList: [`\u4EE4${get.translation(player)}\u968F\u673A\u83B7\u5F97\u4F60\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u4F60\u4F7F\u7528\u724C\u3002`, `\u4EE4${get.translation(player)}\u672C\u56DE\u5408\u5185\u5BF9\u4F60\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570\u4E0E\u8DDD\u79BB\u9650\u5236\u3002`],
          ai: () => [0, 1].randomGet()
        }).forResult();
      }
      player.addTempSkill("tanbei_effect3");
      if (result.index !== 0) {
        target.addTempSkill("tanbei_effect1");
        return;
      }
      const card = target.getCards("hej").randomGet();
      await player.gain({ cards: [card], source: target, animate: "giveAuto", bySelf: true });
      target.addTempSkill("tanbei_effect2");
    },
    ai: {
      order() {
        return [2, 4, 6, 8, 10].randomGet();
      },
      result: {
        target(player, target) {
          return -2 - target.countCards("h");
        }
      },
      threaten: 1.1
    }
  },
  tanbei_effect3: {
    charlotte: true,
    mod: {
      targetInRange(card, player, target) {
        if (target.hasSkill("tanbei_effect1")) {
          return true;
        }
      },
      cardUsableTarget(card, player, target) {
        if (target.hasSkill("tanbei_effect1")) {
          return true;
        }
      },
      playerEnabled(card, player, target) {
        if (target.hasSkill("tanbei_effect2")) {
          return false;
        }
      }
    }
  },
  xinfu_sidao: {
    audio: 2,
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      if (player.hasSkill("xinfu_sidaoy") || !player.hasCards("hs")) {
        return false;
      }
      if (!event.targets || !event.targets.length || !event.isPhaseUsing(player)) {
        return false;
      }
      const history = player.getHistory("useCard");
      const index = history.indexOf(event) - 1;
      if (index < 0) {
        return false;
      }
      const evt = history[index];
      if (!evt || !evt.targets || !evt.targets.length || !evt.isPhaseUsing(player)) {
        return false;
      }
      for (const target of event.targets) {
        if (evt.targets.includes(target) && lib.filter.filterTarget({ name: "shunshou" }, player, target)) {
          return true;
        }
      }
      return false;
    },
    direct: true,
    async content(event, trigger, player) {
      const targets = player.getLastUsed(1).targets;
      const next = player.chooseToUse();
      next.set(
        "targets",
        game.filterPlayer((current) => targets.includes(current) && trigger.targets.includes(current))
      );
      next.set("openskilldialog", get.prompt2("xinfu_sidao"));
      next.set("norestore", true);
      next.set("_backupevent", "xinfu_sidaox");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup("xinfu_sidaox");
      await next;
    }
  },
  xinfu_sidaox: {
    audio: "xinfu_sidao",
    sourceSkill: "xinfu_sidao",
    filterCard(card) {
      return get.itemtype(card) === "card";
    },
    position: "hs",
    viewAs: {
      name: "shunshou"
    },
    filterTarget(card, player, target) {
      return _status.event.targets && _status.event.targets.includes(target) && lib.filter.filterTarget.apply(this, arguments);
    },
    prompt: "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u987A\u624B\u7275\u7F8A\u4F7F\u7528",
    check(card) {
      return 7 - get.value(card);
    },
    onuse(links, player) {
      player.addTempSkill("xinfu_sidaoy");
    }
  },
  xinfu_sidaoy: {},
  tanbei_effect1: {
    charlotte: true
  },
  tanbei_effect2: {
    charlotte: true
  },
  xinfu_tunan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const cards = get.cards(1, true);
      await target.viewCards(get.translation(player) + "\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u56FE\u5357\u3011", cards);
      const [card] = cards;
      const bool1 = game.hasPlayer(function(current) {
        return target.canUse(card, current, false);
      });
      const bool2 = game.hasPlayer(function(current) {
        return target.canUse(get.autoViewAs({ name: "sha" }, [card]), current);
      });
      let result;
      if (bool1 && bool2) {
        result = await target.chooseControl(function() {
          return 0;
        }).set("choiceList", ["\u4F7F\u7528" + get.translation(cards) + "\u3002\uFF08\u6CA1\u6709\u8DDD\u79BB\u9650\u5236\uFF09", "\u5C06" + get.translation(cards) + "\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u3002"]).set("ai", function() {
          return _status.event.choice;
        }).set("choice", target.getUseValue(card, false) > target.getUseValue({ name: "sha", cards }) ? 0 : 1).forResult();
      } else if (bool1) {
        result = { index: 0 };
      } else if (bool2) {
        result = { index: 1 };
      } else {
        return;
      }
      if (typeof result.index == "number") {
        const { index } = result;
        if (index == 1) {
          await target.chooseUseTarget({ name: "sha" }, cards, true, false).set("viewAs", false);
        } else {
          await target.chooseUseTarget(card, true, false, "nodistance");
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target: 1
      }
    }
  },
  xinfu_bijing: {
    audio: 2,
    subSkill: {
      lose: {
        trigger: {
          global: "phaseDiscardBegin"
        },
        audio: "xinfu_bijing",
        charlotte: true,
        filter(event, player) {
          if (event.player === player) {
            return false;
          }
          return player.getHistory("lose", (evt) => {
            for (const i in evt.gaintag_map) {
              if (evt.gaintag_map[i].includes("xinfu_bijing")) {
                return true;
              }
            }
          }).length > 0 && event.player.hasCards("he");
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          await trigger.player.chooseToDiscard({ selectCard: 2, forced: true, position: "he" });
        },
        sub: true
      },
      discard: {
        audio: "xinfu_bijing",
        trigger: {
          player: "phaseZhunbeiBegin"
        },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return player.hasCard((card) => card.hasGaintag("xinfu_bijing") && player.canRecast(card), "h");
        },
        async content(event, trigger, player) {
          await player.recast(player.getCards("h", (card) => card.hasGaintag("xinfu_bijing") && player.canRecast(card)));
        },
        sub: true
      }
    },
    trigger: {
      player: "phaseJieshuBegin"
    },
    filter(event, player) {
      return player.hasCards("h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard({
        prompt: get.prompt2(event.skill),
        position: "h",
        selectCard: [1, 2],
        ai: (card) => {
          if (card.name === "shan") {
            return 6;
          }
          return 6 - get.value(card);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      player.addGaintag(event.cards, "xinfu_bijing");
      player.addSkill("xinfu_bijing_lose");
      player.addSkill("xinfu_bijing_discard");
    }
  },
  xinfu_zhenxing: {
    audio: 2,
    trigger: {
      player: ["damageEnd", "phaseJieshuBegin"]
    },
    async cost(event, trigger, player) {
      const result = await player.chooseControl("\u4E00\u5F20", "\u4E24\u5F20", "\u4E09\u5F20", "cancel2").set("prompt", get.prompt2(event.skill)).set("ai", function() {
        return 0;
      }).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        cost_data: result.index + 1
      };
    },
    async content(event, trigger, player) {
      const cards = get.cards(event.cost_data);
      await game.cardsGotoOrdering(cards);
      let result = await player.chooseButton(["\u3010\u9547\u884C\u3011\uFF1A\u8BF7\u9009\u62E9\u8981\u83B7\u5F97\u7684\u724C", cards]).set("filterButton", function(button) {
        var cards2 = _status.event.cards;
        for (var i = 0; i < cards2.length; i++) {
          if (button.link != cards2[i] && get.suit(cards2[i]) == get.suit(button.link)) {
            return false;
          }
        }
        return true;
      }).set("ai", function(button) {
        return get.value(button.link);
      }).set("cards", cards).forResult();
      if (result.bool) {
        await player.gain(result.links, "gain2");
      }
    }
  },
  xinfu_qianxin: {
    audio: 2,
    group: ["xinfu_qianxin2"],
    enable: "phaseUse",
    usable: 1,
    onChooseToUse(event) {
      if (!game.online) {
        var num1 = game.players.length - 1;
        var player = event.player;
        var num2 = ui.cardPile.childElementCount;
        var num3 = num2;
        if (num1 > num2) {
          num3 = 0;
        } else if (player.storage.xinfu_qianxin) {
          for (var i = 0; i < num2; i++) {
            if (player.storage.xinfu_qianxin.includes(ui.cardPile.childNodes[i])) {
              num3 = 0;
              break;
            }
          }
        }
        event.set("qianxinNum", num3);
      }
    },
    filter(event, player) {
      return event.qianxinNum && event.qianxinNum > 0;
    },
    filterTarget(card, player, target) {
      return target != player;
    },
    filterCard: true,
    selectCard() {
      var num1 = game.players.length - 1;
      var num2 = _status.event.qianxinNum;
      return [1, Math.floor(num2 / num1)];
    },
    discard: false,
    check() {
      return -1;
    },
    delay: false,
    lose: false,
    prompt() {
      return "\u9009\u62E9\u4E00\u540D\u89D2\u8272\u5E76\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u653E\u7F6E\u4E8E\u724C\u5806\u4E2D" + get.cnNumber(game.players.length) + "\u500D\u6570\u7684\u4F4D\u7F6E\uFF08\u5148\u9009\u62E9\u7684\u724C\u5728\u4E0A\uFF09";
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      const { cards, target } = event;
      player.$throw(cards.length);
      player.storage.xinfu_qianxin = cards.slice(0);
      player.storage.xinfu_qianxin2 = target;
      game.log(player, "\u628A", get.cnNumber(cards.length), "\u5F20\u724C\u653E\u5728\u4E86\u724C\u5806\u91CC");
      await player.lose(cards, ui.cardPile).set("insert_index", function(event2, card) {
        const num1 = game.players.length, i = event2.cards.indexOf(card);
        const num3 = num1 * (i + 1) - 1;
        return ui.cardPile.childNodes[num3];
      });
      await game.delayx();
    },
    ai: {
      order: 1,
      result: {
        target: -1
      }
    }
  },
  xinfu_qianxin2: {
    subSkill: {
      dis: {
        mod: {
          maxHandcard(player, num) {
            return num - 2;
          }
        },
        sub: true
      }
    },
    forced: true,
    locked: false,
    audio: "xinfu_qianxin",
    logTarget: "player",
    sourceSkill: "xinfu_qianxin",
    trigger: {
      global: "phaseDiscardBegin"
    },
    filter(event, player) {
      if (player.storage.xinfu_qianxin2 != event.player) {
        return false;
      }
      if (!player.storage.xinfu_qianxin) {
        return false;
      }
      var hs = event.player.getCards("h");
      var cs = player.storage.xinfu_qianxin;
      var bool = false;
      var history = event.player.getHistory("gain");
      for (var i = 0; i < history.length; i++) {
        for (var j = 0; j < history[i].cards.length; j++) {
          var card = history[i].cards[j];
          if (hs.includes(card) && cs.includes(card)) {
            return true;
          }
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      delete player.storage.xinfu_qianxin2;
      let result;
      if (player.countCards("h") >= 4) {
        result = { index: 1 };
      } else {
        result = await target.chooseControl().set("choiceList", ["\u4EE4" + get.translation(player) + "\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20", "\u4EE4\u81EA\u5DF1\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-2"]).set("ai", function() {
          const player2 = _status.event.player;
          const source = _status.event.getParent().player;
          if (get.attitude(player2, source) > 0) {
            return 0;
          }
          if (player2.hp - player2.countCards("h") > 1) {
            return 1;
          }
          return [0, 1].randomGet();
        }).forResult();
      }
      if (typeof result.index == "number") {
        if (result.index == 0) {
          await player.drawTo(4);
        } else {
          target.addTempSkill("xinfu_qianxin2_dis");
        }
      }
    }
  },
  xinfu_fuhai: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards("h") && game.hasPlayer((target) => get.info("xinfu_fuhai").filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return [player.next, player.previous].includes(target) && !player.getStorage("xinfu_fuhai_used").includes(target);
    },
    line: false,
    async content(event, trigger, player) {
      var _a, _b;
      const { target } = event;
      let current, result;
      const side = target == player.next ? "next" : "previous";
      player.addTempSkill(event.name + "_used", "phaseAnyAfter");
      player.addTempSkill(event.name + "_mark");
      while (true) {
        current = !current ? target : current[side];
        if (!player.hasCards("h") || !current.hasCards("h") || player == current || player.getStorage(event.name + "_used").includes(current)) {
          return;
        }
        player.line(current, "green");
        player.markAuto(event.name + "_used", [current]);
        player.markAuto(event.name + "_mark", [current]);
        const next = current[side];
        let stopm = false, stopt = false;
        if (get.attitude(current, player) > 0) {
          if (get.attitude(next, target) <= 0 || !next.hasCards("h") || player.countCards("h") == 1) {
            stopm = true;
            stopt = true;
          }
        } else {
          if (get.attitude(next, target) >= 0) {
            stopt = true;
            stopm = false;
          }
        }
        result = await player.chooseCard({
          prompt: "\u6D6E\u6D77\uFF1A\u8BF7\u5C55\u793A\u4E00\u5F20\u724C",
          forced: true,
          ai(card) {
            if (get.event().stopm) {
              return 14 - get.number(card);
            }
            return get.number(card);
          }
        }).set("stopm", stopm).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          const cards = result.cards;
          await player.showCards(cards);
          result = await current.chooseCard({
            prompt: "\u6D6E\u6D77\uFF1A\u8BF7\u5C55\u793A\u4E00\u5F20\u724C",
            forced: true,
            ai(card) {
              if (get.event().stopt) {
                return 14 - get.number(card);
              }
              return get.number(card);
            }
          }).set("stopt", stopt).forResult();
          if ((result == null ? void 0 : result.bool) && ((_b = result.cards) == null ? void 0 : _b.length)) {
            const cardx = result.cards;
            await current.showCards(cardx);
            const num1 = get.number(cards[0]);
            const num2 = get.number(cardx[0]);
            if (num1 < num2) {
              await current.modedDiscard({ cards: cardx });
              await game.asyncDraw([player, current], player.getStorage(event.name + "_mark").length);
              player.tempBanSkill(event.name, "phaseAnyAfter");
              break;
            } else {
              await player.modedDiscard({ cards });
            }
          }
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          const hs = player.countCards("h");
          const side = target == player.next ? "next" : "previous";
          let current = player;
          for (let i = 0; i < hs; i++) {
            current = current[side];
            if (current == player || !current.countCards("h")) {
              return 0;
            }
            if (get.attitude(current, player) > 0) {
              return 1;
            }
          }
          return 0;
        }
      }
    },
    subSkill: {
      used: { charlotte: true, onremove: true, intro: { content: "\u672C\u9636\u6BB5$\u5DF2\u6210\u4E3A\u8FC7\u6D6E\u6D77\u7684\u76EE\u6807" } },
      mark: { charlotte: true, onremove: true }
    }
  },
  xz_xunxun: {
    filter(event, player) {
      const num = game.countPlayer((current) => current.isDamaged());
      return num >= 1 && !player.hasSkill("xunxun");
    },
    audio: 2,
    trigger: {
      player: "phaseDrawBegin1"
    },
    //priority:10,
    async content(event, trigger, player) {
      const cards = get.cards(4);
      await game.cardsGotoOrdering(cards);
      const result = await player.chooseToMove({
        prompt: "\u6042\u6042\uFF1A\u5C06\u4E24\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876",
        forced: true,
        list: [["\u724C\u5806\u9876", cards], ["\u724C\u5806\u5E95"]],
        processAI: (list) => {
          const cards2 = list[0][1].slice().sort((a, b) => get.value(b) - get.value(a));
          return [cards2, cards2.splice(2)];
        }
      }).set("filterMove", (from, to, moved) => {
        if (to === 1 && moved[1].length >= 2) {
          return false;
        }
        return true;
      }).set("filterOk", (moved) => moved[1].length === 2).forResult();
      const top = result.moved[0];
      const bottom = result.moved[1];
      top.reverse();
      for (const card of top) {
        ui.cardPile.insertBefore(card, ui.cardPile.firstChild);
      }
      for (const card of bottom) {
        ui.cardPile.appendChild(card);
      }
      game.updateRoundNumber();
      await game.delayx();
    }
  },
  xinfu_xingzhao: {
    audio: 2,
    group: ["xz_xunxun", "xinfu_xingzhao2", "xinfu_xingzhao3"],
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    filter(event, player) {
      if (game.countPlayer((current) => current.isDamaged()) < 2) {
        return false;
      }
      const evt = event.getl(player);
      if (event.name === "equip" && event.player === player) {
        return true;
      }
      return evt && evt.es.length;
    },
    getIndex(event, player) {
      const evt = event.getl(player);
      if (event.name === "equip" && event.player === player && evt && evt.es.length) {
        return 2;
      }
      return 1;
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    derivation: "xz_xunxun",
    mark: true,
    intro: {
      content(storage, player) {
        const num = game.countPlayer((current) => current.isDamaged());
        let str = "<li>\u9020\u6210\u7684\u4F24\u5BB3+1";
        if (num >= 1) {
          str = "<li>\u89C6\u4E3A\u62E5\u6709\u6280\u80FD\u201C\u6042\u6042\u201D";
        }
        if (num >= 2) {
          str += "<br><li>\u88C5\u5907\u724C\u8FDB\u5165\u6216\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\u65F6\u6478\u4E00\u5F20\u724C";
        }
        if (num >= 3) {
          str += "<br><li>\u59CB\u7EC8\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5";
        }
        if (num >= 4) {
          str += "<br><li>\u9020\u6210\u7684\u4F24\u5BB3+1";
        }
        return str;
      }
    }
  },
  xinfu_xingzhao2: {
    audio: "xinfu_xingzhao",
    sourceSkill: "xinfu_xingzhao",
    trigger: {
      player: ["phaseJudgeBefore", "phaseDiscardBefore"]
    },
    forced: true,
    filter(event, player) {
      const num = game.countPlayer((current) => current.isDamaged());
      return num >= 3;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      game.log(player, `\u8DF3\u8FC7\u4E86${trigger.name === "phaseJudge" ? "\u5224\u5B9A" : "\u5F03\u724C"}\u9636\u6BB5`);
    }
  },
  xinfu_xingzhao3: {
    audio: "xinfu_xingzhao",
    sourceSkill: "xinfu_xingzhao",
    trigger: {
      source: "damageBegin1"
    },
    forced: true,
    filter(event, player) {
      const num = game.countPlayer((current) => current.isDamaged());
      return num === 0 || num >= 4;
    },
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  xinfu_dianhu: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    locked: true,
    filter(event, player) {
      return game.hasPlayer((current) => current != player) && (event.name != "phase" || game.phaseNumber == 0);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget("\u9009\u62E9\u3010\u70B9\u864E\u3011\u7684\u76EE\u6807", lib.translate.xinfu_dianhu_info, true, function(card, player2, target) {
        return target != player2;
      }).set("ai", function(target) {
        var att = get.attitude(_status.event.player, target);
        if (att < 0) {
          return -att + 3;
        }
        return Math.random();
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      game.log(target, "\u6210\u4E3A\u4E86", "\u3010\u70B9\u864E\u3011", "\u7684\u76EE\u6807");
      if (get.mode() != "identity" || player.identity != "nei") {
        player.addExpose(0.25);
      }
      target.addSkill("xinfu_dianhu_effect");
      target.markAuto("xinfu_dianhu_effect", player);
    },
    subSkill: {
      effect: {
        intro: {
          content: "\u5F53\u4F60\u53D7\u5230\u6765\u81EA$\u7684\u4F24\u5BB3\u6216\u56DE\u590D\u4F53\u529B\u540E\uFF0C\u5176\u6478\u4E00\u5F20\u724C"
        },
        trigger: {
          player: ["damageEnd", "recoverEnd"]
        },
        charlotte: true,
        forceDie: true,
        filter(event, player) {
          var _a;
          const targets = player.getStorage("xinfu_dianhu_effect");
          if (targets == null ? void 0 : targets.length) {
            if (event.name == "damage") {
              return ((_a = event.source) == null ? void 0 : _a.isIn()) && targets.includes(event.source);
            }
            return targets.some((target) => target.isIn());
          }
        },
        async cost(event, trigger, player) {
          const targets = player.getStorage(event.skill);
          for (const target of targets.sortBySeat(_status.currentPhase)) {
            if (!target.isIn() || trigger.name == "damage" && target != trigger.source) {
              continue;
            }
            await target.useSkill(event.skill, [player]);
          }
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  xinfu_dianhu2: {
    mark: "character",
    intro: {
      content: "\u5F53\u4F60\u53D7\u5230\u6765\u81EA$\u7684\u4F24\u5BB3\u6216\u56DE\u590D\u4F53\u529B\u540E\uFF0C$\u6478\u4E00\u5F20\u724C"
    },
    nopop: true,
    trigger: {
      player: ["damageEnd", "recoverEnd"]
    },
    forced: true,
    popup: false,
    charlotte: true,
    sourceSkill: "xinfu_dianhu",
    filter(event, player) {
      const target = player.storage.xinfu_dianhu2;
      if (!(target == null ? void 0 : target.isIn())) {
        return false;
      }
      if (event.name !== "damage") {
        return true;
      }
      return event.source === target;
    },
    async content(event, trigger, player) {
      const target = player.storage.xinfu_dianhu2;
      target.logSkill("xinfu_dianhu");
      await target.draw();
    },
    onremove: true
  },
  xinfu_jianji: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target !== player;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const { cards } = await target.draw().forResult();
      const card = cards == null ? void 0 : cards[0];
      if (!card || !game.hasPlayer((current) => target.canUse(card, current)) || get.owner(card) !== target) {
        return;
      }
      await target.chooseToUse({
        prompt: `\u662F\u5426\u4F7F\u7528${get.translation(card)}\uFF1F`,
        filterCard: (cardx) => cardx === _status.event.cardx,
        cardx: card
      });
    },
    ai: {
      order: 7.5,
      result: {
        target: 1
      }
    }
  },
  xinfu_lianpian: {
    audio: 2,
    usable: 3,
    trigger: {
      player: "useCardToPlayered"
    },
    frequent: true,
    filter(event, player) {
      var _a, _b, _c;
      if (!((_a = event.targets) == null ? void 0 : _a.length) || ((_b = event.getParent()) == null ? void 0 : _b.triggeredTargets3.length) > 1 || !event.isPhaseUsing(player)) {
        return false;
      }
      const evt = player.getLastUsed(1);
      if (!((_c = evt == null ? void 0 : evt.targets) == null ? void 0 : _c.length) || !evt.isPhaseUsing(player)) {
        return false;
      }
      for (let i = 0; i < event.targets.length; i++) {
        if (evt.targets.includes(event.targets[i])) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      const { cards } = await player.draw().forResult();
      if (!(cards == null ? void 0 : cards.length)) {
        return;
      }
      const card = cards[0];
      const ablers = (_b = (_a = player.getLastUsed(1)) == null ? void 0 : _a.targets.slice(0)) != null ? _b : [];
      for (let i = 0; i < ablers.length; i++) {
        if (ablers[i] == player || !trigger.targets.includes(ablers[i])) {
          ablers.splice(i--, 1);
        }
      }
      if (get.owner(card) == player && ablers.length) {
        const result = await player.chooseTarget({
          prompt: `\u8054\u7FE9\uFF1A\u662F\u5426\u5C06${get.translation(card)}\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272`,
          filterTarget(card2, player2, target) {
            return get.event().ablers.includes(target) && target != player2;
          },
          ai: (target) => 0
        }).set("ablers", ablers).forResult();
        if ((result == null ? void 0 : result.bool) && ((_c = result.targets) == null ? void 0 : _c.length)) {
          const target = result.targets[0];
          player.line(target);
          await player.give(card, target, true);
        }
      }
    },
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        var _a;
        if (player.isPhaseUsing() && (!player.storage.counttrigger || !player.storage.counttrigger.xinfu_lianpian || player.storage.counttrigger.xinfu_lianpian < 3)) {
          const evt = player.getLastUsed();
          if (((_a = evt == null ? void 0 : evt.targets) == null ? void 0 : _a.length) && evt.isPhaseUsing(player) && game.hasPlayer((current) => {
            return evt.targets.includes(current) && player.canUse(card, current) && get.effect(current, card, player, player) > 0;
          })) {
            return num + 10;
          }
        }
      }
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          var evt = player.getLastUsed();
          if (evt && evt.targets.includes(target) && (!player.storage.counttrigger || !player.storage.counttrigger.xinfu_lianpian || player.storage.counttrigger.xinfu_lianpian < 3) && player.isPhaseUsing(player)) {
            return [1.5, 0];
          }
        }
      }
    }
  },
  //糜芳傅士仁
  fengshi: {
    audio: "mffengshi",
    audioname: ["sp_mifangfushiren"],
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (!event.isFirstTarget) {
        return false;
      }
      return event.targets.some((target) => {
        return player.countCards("h") > target.countCards("h") && (target.hasCards("he") || player.hasDiscardableCards(player, "he"));
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const { bool, targets } = await player.chooseTarget(get.prompt("fengshi"), "\u5F03\u7F6E\u4F60\u4E0E\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4" + get.translation(event.card) + "\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3+1", (card, player2, target) => {
        const targets2 = get.event().getTrigger().targets;
        if (!targets2.includes(target)) {
          return false;
        }
        return player2.countCards("h") > target.countCards("h") && target.hasCards("he");
      }).set("ai", (target) => {
        let trigger2 = get.event().getTrigger(), player2 = trigger2.player;
        if (get.attitude(player2, target) > 0) {
          return 0;
        }
        let eff = get.effect(player2, { name: "guohe" }, player2, get.event().player) + get.effect(target, { name: "guohe" }, player2, get.event().player);
        if (get.tag(trigger2.card, "damage")) {
          eff += get.effect(target, trigger2.card, trigger2.player, get.event().player);
        }
        return eff;
      }).forResult();
      if (bool) {
        const target = targets[0];
        player.logSkill("fengshi", target);
        if (player.hasDiscardableCards(player, "he")) {
          await player.chooseToDiscard("he", true);
        }
        if (target.hasCards("he")) {
          await player.discardPlayerCard(target, "he", true);
        }
        if (get.tag(trigger.card, "damage")) {
          var id = target.playerid;
          var map = trigger.getParent().customArgs;
          if (!map[id]) {
            map[id] = {};
          }
          if (typeof map[id].extraDamage != "number") {
            map[id].extraDamage = 0;
          }
          map[id].extraDamage++;
        }
      }
    },
    group: "fengshi_target",
    subSkill: {
      target: {
        trigger: { target: "useCardToTargeted" },
        filter(event, player) {
          if (event.player == event.target) {
            return false;
          }
          return event.player.countCards("h") > player.countCards("h") && (event.player.hasCards("he") || player.hasDiscardableCards(player, "he"));
        },
        audio: "mffengshi",
        audioname: ["sp_mifangfushiren"],
        logTarget(event, player) {
          return player == event.player ? event.target : event.player;
        },
        prompt2(event, player) {
          var target = lib.skill.dcmffengshi.logTarget(event, player);
          return "\u5F03\u7F6E\u4F60\u4E0E" + get.translation(target) + "\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4" + get.translation(event.card) + "\u7684\u4F24\u5BB3+1";
        },
        check(event, player) {
          let viewer = get.event().player, user = event.player, target = event.target;
          if (get.attitude(player, target) > 0) {
            return 0;
          }
          let eff = get.effect(user, { name: "guohe" }, user, viewer) + get.effect(target, { name: "guohe" }, user, viewer);
          if (get.tag(event.card, "damage")) {
            eff += get.effect(target, event.card, player, viewer);
          }
          return eff > 0;
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          if (player.hasDiscardableCards(player, "he")) {
            await player.chooseToDiscard("he", true);
          }
          if (target.hasCards("he")) {
            await player.discardPlayerCard(target, "he", true);
          }
          if (get.tag(trigger.card, "damage")) {
            var id = player.playerid;
            var map = trigger.getParent().customArgs;
            if (!map[id]) {
              map[id] = {};
            }
            if (typeof map[id].extraDamage != "number") {
              map[id].extraDamage = 0;
            }
            map[id].extraDamage++;
          }
        }
      }
    }
  },
  dcmffengshi: {
    audio: "mffengshi",
    audioname: ["sp_mifangfushiren"],
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player, name) {
      if (event.player === event.target || event.targets.length !== 1) {
        return false;
      }
      return event.player.countCards("h") > event.target.countCards("h") && event.target.hasCards("he") && player.hasCard((card) => lib.filter.cardDiscardable(card, player, "dcmffengshi"), "he");
    },
    logTarget(event, player) {
      return player === event.player ? event.target : event.player;
    },
    prompt2(event, player) {
      const target = lib.skill.dcmffengshi.logTarget(event, player);
      return `\u5F03\u7F6E\u4F60\u4E0E${get.translation(target)}\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4${get.translation(event.card)}\u7684\u4F24\u5BB3+1`;
    },
    check(event, player) {
      const viewer = get.event().player;
      const user = event.player;
      const target = event.target;
      if (get.attitude(player, target) > 0) {
        return 0;
      }
      let eff = get.effect(user, { name: "guohe" }, user, viewer) + get.effect(target, { name: "guohe" }, user, viewer);
      if (get.tag(event.card, "damage")) {
        eff += get.effect(target, event.card, player, viewer);
      }
      return eff > 0;
    },
    async content(event, trigger, player) {
      if (get.tag(trigger.card, "damage")) {
        trigger.getParent().baseDamage++;
      }
      const target = lib.skill.dcmffengshi.logTarget(trigger, player);
      await player.chooseToDiscard({ position: "he", forced: true });
      await player.discardPlayerCard({ target, position: "he", forced: true });
    }
  },
  mffengshi: {
    audio: 2,
    audioname: ["sp_mifangfushiren"],
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    direct: true,
    preHidden: true,
    filter(event, player) {
      if (event.player === event.target || event.targets.length !== 1) {
        return false;
      }
      if (player !== event.player && !player.hasSkill("mffengshi")) {
        return false;
      }
      return event.player.countCards("h") > event.target.countCards("h") && event.target.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      const source = trigger.player;
      const target = player === trigger.target ? trigger.player : trigger.target;
      const action = player === trigger.player ? "\u5F03\u7F6E\u81EA\u5DF1\u7684\u548C\u8BE5\u89D2\u8272" : "\u4EE4\u5176\u5F03\u7F6E\u5176\u4E0E\u4F60\u7684";
      let bool = 0;
      if (get.attitude(trigger.player, player) <= 0) {
        let effect = get.effect(trigger.player, { name: "guohe" }, player, trigger.player) + get.effect(trigger.target, { name: "guohe" }, player, trigger.player);
        if (get.tag(trigger.card, "damage")) {
          effect += get.effect(trigger.target, trigger.card, trigger.player, trigger.player);
        }
        bool = effect > 0;
      }
      const next = trigger.player.chooseBool({
        prompt: `\u662F\u5426\u5BF9${get.translation(trigger.target)}\u53D1\u52A8\u3010\u950B\u52BF\u3011\uFF1F`,
        prompt2: `${action}\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4${get.translation(trigger.card)}\u7684\u4F24\u5BB3+1`,
        ai: () => get.event().bool
      }).set("bool", bool);
      if (player === next.player) {
        next.setHiddenSkill("mffengshi");
      }
      const result = await next.forResult();
      if (!result.bool) {
        return;
      }
      if (player === source) {
        player.logSkill("mffengshi", target);
      } else {
        player.logSkill("mffengshi");
        source.line(player, "green");
      }
      if (get.tag(trigger.card, "damage")) {
        trigger.getParent().baseDamage++;
      }
      await player.chooseToDiscard({
        position: "he",
        forced: true
      });
      if (target.countDiscardableCards(player, "he") > 0) {
        await player.discardPlayerCard({
          target,
          position: "he",
          forced: true
        });
      }
    }
  }
};
var skill_default = skills;
export {
  skill_default as default
};
