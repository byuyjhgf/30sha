import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //族陆昙
  clankuanqu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    locked: false,
    mod: {
      cardEnabled(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.clankuanqu) {
          return true;
        }
      }
    },
    filter(event, player) {
      return player.countCards("hes") > 1;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u6B3E\u66F2", [["sha", "tao"], "vcard"], "hidden");
      },
      filter(button, player) {
        return lib.filter.cardEnabled(
          get.autoViewAs(
            {
              name: button.link[2],
              storage: { clankuanqu: true }
            },
            "unsure"
          ),
          player,
          "forceEnable"
        );
      },
      check(button) {
        const card = get.autoViewAs(
          {
            name: button.link[2],
            storage: { clankuanqu: true }
          },
          "unsure"
        ), player = get.player();
        return Math.max.apply(
          Math,
          game.filterPlayer((target) => {
            return lib.filter.targetEnabled2(card, player, target) && lib.filter.targetInRange(card, player, target);
          }).map((target) => {
            return get.effect(target, card, player, player);
          })
        );
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2],
            storage: { clankuanqu: true }
          },
          filterCard: true,
          selectCard: 2,
          position: "hes",
          popname: true,
          filterTarget(card, player2, target) {
            if (!card) {
              card = get.card();
            }
            return lib.filter.targetEnabled2(card, player2, target) && lib.filter.targetInRange(card, player2, target);
          },
          selectTarget: 1,
          ignoreMod: true,
          filterOk: () => true,
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("clankuanqu");
            const target = event.result.targets[0];
            player2.when({ global: "useCardAfter" }).filter((evt) => evt.getParent() == event.getParent()).step(async (event2, trigger2, player3) => {
              const pos = player3 == target ? "e" : "he";
              if ((target == null ? void 0 : target.isIn()) && [player3, target].some((current) => current.hp == current.countCards("h")) && target.hasCards(pos)) {
                await player3.gainPlayerCard({ forced: true, target, position: "he" });
              }
            });
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E24\u5F20\u724C\u5F53\u505A\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1
      }
    }
  },
  clananliu: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return game.hasPlayer((current) => current.hasCards("h"));
    },
    async cost(event, trigger, player) {
      const num = Math.min(
        5,
        game.countPlayer((current) => current.countCards("h") == player.countCards("h"))
      );
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: `\u4EE4\u81F3\u591A${num}\u540D\u89D2\u8272\u5404\u5F03\u7F6E\u4E00\u5F20\u724C`,
        filterTarget(card, player2, target) {
          return target.hasCards("he");
        },
        selectTarget: [1, num],
        ai(target) {
          const player2 = get.player();
          return get.effect(target, { name: "guohe_copy", position: "he" }, target, player2);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      await game.doAsyncInOrder(targets, async (target) => {
        await target.chooseToDiscard({ forced: true, position: "he" });
      });
      const num = Math.min(
        5,
        game.countPlayer((current) => current.countCards("h") == player.countCards("h"))
      );
      await player.draw({ num });
    }
  },
  //族诸葛果
  clanfuyao: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (player.storage.clanfuyao) return true;
      if (player.countCards("h") % 2 !== 0) return false;
      const hidden = player.countCards("h", (card) => !card.hasGaintag("clanfuyao_shown"));
      const shown = player.countCards("h", (card) => card.hasGaintag("clanfuyao_shown"));
      return hidden !== shown;
    },
    filterCard(card, player) {
      if (player.storage.clanfuyao) return lib.filter.cardDiscardable(card, player, "clanfuyan");
      return !card.hasGaintag("clanfuyao_shown");
    },
    selectCard() {
      const player = get.player();
      const hidden = player.countCards("h", (card) => !card.hasGaintag("clanfuyao_shown"));
      const shown = player.countCards("h", (card) => card.hasGaintag("clanfuyao_shown"));
      return player.storage.clanfuyao ? [Math.abs(shown - hidden), Infinity] : (hidden - shown) / 2;
    },
    filterOk() {
      const player = get.player();
      const hidden = player.countCards("h", (card) => !ui.selected.cards.includes(card) && !card.hasGaintag("clanfuyao_shown"));
      const shown = player.countCards("h", (card) => {
        if (!player.storage.clanfuyao) return ui.selected.cards.includes(card) || card.hasGaintag("clanfuyao_shown");
        return !ui.selected.cards.includes(card) && card.hasGaintag("clanfuyao_shown");
      });
      return hidden === shown;
    },
    check(card) {
      const player = get.player();
      if (!player.storage.clanfuyao) return player.getUseValue(card, true, true);
      const hidden = player.countCards("h", (card2) => !card2.hasGaintag("clanfuyao_shown"));
      const shown = player.countCards("h", (card2) => card2.hasGaintag("clanfuyao_shown"));
      if (hidden > shown === card.hasGaintag("clanfuyao_shown") || ui.selected.cards.length >= Math.abs(shown - hidden)) return 0;
      return 7 - get.value(card);
    },
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      var _a;
      const storage = !!player.storage[event.name];
      player.changeZhuanhuanji(event.name);
      if (!storage) await player.showCards(event.cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
      else await player.discard(event.cards);
      const list = get.inpileVCardList((infox) => {
        if (infox[0] !== "trick") return false;
        const name = infox[2];
        if (player.getStorage("clanfuyao_use").includes(name)) return false;
        const info = lib.card[name];
        if (!info || info.notarget || info.selectTarget && info.selectTarget !== 1) return false;
        return true;
      }).filter((info) => player.hasUseTarget(new lib.element.VCard({ name: info[2] })));
      if (list.length > 0) {
        const result = list.length > 1 ? await player.chooseButton([`${get.translation(event.name)}\uFF1A\u8BF7\u9009\u62E9\u4F60\u8981\u89C6\u4E3A\u4F7F\u7528\u7684\u666E\u901A\u9526\u56CA\u724C`, [list, "vcard"]], true).set("ai", (button) => {
          const player2 = get.player();
          return player2.getUseValue(new lib.element.VCard({ name: button.link[2] }));
        }).forResult() : { bool: true, links: list };
        if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
          const card = new lib.element.VCard({ name: result.links[0][2] });
          player.addTempSkill("clanfuyao_use", "phaseUseAfter");
          player.markAuto("clanfuyao_use", [result.links[0][2]]);
          await player.chooseUseTarget(card, true, false);
        }
      }
    },
    ai: {
      order(item, player) {
        player = player || get.player();
        const list = get.inpileVCardList((infox) => {
          if (infox[0] !== "trick") return false;
          const name = infox[2];
          if (player.getStorage("clanfuyao_use").includes(name)) return false;
          const info = lib.card[name];
          if (!info || info.notarget || info.selectTarget && info.selectTarget !== 1) return false;
          return true;
        }).filter((info) => player.hasValueTarget(new lib.element.VCard({ name: info[2] })));
        if (!list.length) return 0;
        return Math.max(...list.map((info) => get.order({ name: info[2] }, player))) + 0.1;
      },
      result: { player: 1 }
    },
    zhuanhuanji: true,
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        const str = storage ? "\u5C55\u793A\u672A\u5C55\u793A\u8FC7\u7684\u624B\u724C\u81F3\u4E24\u8005\u6570\u91CF\u76F8\u540C" : "\u5F03\u7F6E\u5C55\u793A\u8FC7\u6216\u672A\u5C55\u793A\u8FC7\u7684\u624B\u724C\u81F3\u4E24\u8005\u6570\u91CF\u76F8\u540C";
        return `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5${str}\uFF0C\u7136\u540E\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u672C\u9636\u6BB5\u672A\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u5355\u76EE\u6807\u666E\u901A\u9526\u56CA\u724C`;
      }
    },
    init(player, skill) {
      player.addSkill(`${skill}_shown`);
    },
    onremove(player, skill) {
      player.removeSkill(`${skill}_shown`);
    },
    subSkill: {
      use: {
        charlotte: true,
        onremove: true
      },
      shown: {
        charlotte: true,
        trigger: { player: "showCardsEnd" },
        filter(event, player) {
          return get.itemtype(event.cards) == "cards";
        },
        silent: true,
        async content(event, trigger, player) {
          game.broadcastAll((cards) => {
            cards.forEach((card) => card.addGaintag("clanfuyao_shown"));
          }, trigger.cards);
        }
      }
    }
  },
  clanfenshi: {
    audio: 2,
    audioname: ["clan_zhugeguo", "clan_zhugezhan"],
    trigger: { player: "useCard" },
    clanSkill: true,
    filter(event, player) {
      if (get.type(event.card) !== "trick") return false;
      const num = game.countGroup();
      return game.hasPlayer((current) => (current === player || current.hasClan("\u7405\u740A\u8BF8\u845B\u6C0F")) && current.countCards("h") === num);
    },
    prompt2(event) {
      return `\u4EE4${get.translation(event.card)}\u989D\u5916\u7ED3\u7B97\u4E00\u6B21`;
    },
    check(event, player) {
      if (get.tag(event.card, "norepeat")) return false;
      return event.targets.reduce((sum, target) => sum + get.effect(target, event.card, player, player), 0) > 0;
    },
    usable: 1,
    async content(event, trigger, player) {
      trigger.effectCount++;
      game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
    }
  },
  //族诸葛瞻
  clanchengwang: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      if (event.type === "wuxie") return false;
      if (!player.storage.clanchengwang) return !player.isMaxHandcard();
      if (player.isMinHandcard()) return false;
      const num = player.countCards("h") - Math.min(...game.filterPlayer().map((i) => i.countCards("h")));
      return (_status.connectMode ? player.countDiscardableCards(player, "h") : player.countCards("h")) >= num;
    },
    filterCard(card, player) {
      if (!player.storage.clanchengwang) return false;
      return lib.filter.cardDiscardable(card, player, "clanchengwang");
    },
    selectCard() {
      const player = get.player();
      if (!player.storage.clanchengwang) return -1;
      return player.countCards("h") - Math.min(...game.filterPlayer().map((i) => i.countCards("h")));
    },
    check(card) {
      return 7 - get.value(card);
    },
    lose: false,
    discard: false,
    delay: false,
    usable: 1,
    async content(event, trigger, player) {
      const evt = event.getParent(2);
      const storage = !!player.storage[event.name];
      player.changeZhuanhuanji(event.name);
      if (!storage) {
        await game.delayx();
        await player.drawTo(Math.max(...game.filterPlayer().map((i) => i.countCards("h"))));
        player.addTempSkill(`${event.name}_buff1`);
        player.markAuto(`${event.name}_buff1`, [evt]);
      } else {
        await player.discard(event.cards);
        player.addTempSkill(`${event.name}_buff2`);
        player.markAuto(`${event.name}_buff2`, [evt]);
      }
      evt.goto(0);
    },
    hiddenCard(player, name) {
      var _a;
      if (name === "wuxie") return false;
      return !((_a = player.getStat().skill) == null ? void 0 : _a.clanchengwang);
    },
    subSkill: {
      buff1: {
        charlotte: true,
        onremove: true,
        trigger: { player: "chooseToUseAfter" },
        filter(event, player) {
          return player.getStorage("clanchengwang_buff1").includes(event);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a, _b, _c;
          if ((_a = trigger.result) == null ? void 0 : _a.bool) {
            if (game.hasPlayer((target) => target.countDiscardableCards(target, "he"))) {
              const result = await player.chooseTarget(`${get.translation(event.name)}\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u4E24\u5F20\u724C\uFF1F`, (card, player2, target) => {
                return target.countDiscardableCards(target, "he") > 0;
              }).set("ai", (target) => {
                const player2 = get.player();
                const num = Math.sqrt(Math.min(2, target.countDiscardableCards(target, "he")));
                return get.effect(target, { name: "guohe_copy2" }, target, player2) * num;
              }).forResult();
              if ((result == null ? void 0 : result.bool) && ((_b = result.targets) == null ? void 0 : _b.length)) {
                const target = result.targets[0];
                player.line(target);
                await target.chooseToDiscard("he", 2, true);
              }
            }
          } else {
            await player.loseHp();
            const target = _status.currentPhase;
            if ((_c = _status.currentPhase) == null ? void 0 : _c.isIn()) {
              player.line(target);
              await target.loseHp();
            }
          }
        }
      },
      buff2: {
        charlotte: true,
        onremove: true,
        trigger: { player: "chooseToUseAfter" },
        filter(event, player) {
          return player.getStorage("clanchengwang_buff2").includes(event);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a, _b, _c;
          if ((_a = trigger.result) == null ? void 0 : _a.bool) {
            const result = await player.chooseTarget(`${get.translation(event.name)}\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF1F`).set("ai", (target) => {
              const player2 = get.player();
              return get.effect(target, { name: "draw" }, player2, player2);
            }).forResult();
            if ((result == null ? void 0 : result.bool) && ((_b = result.targets) == null ? void 0 : _b.length)) {
              const target = result.targets[0];
              player.line(target);
              await target.draw(2);
            }
          } else {
            await player.loseHp();
            const target = _status.currentPhase;
            if ((_c = _status.currentPhase) == null ? void 0 : _c.isIn()) {
              player.line(target);
              await target.loseHp();
            }
          }
        }
      }
    }
  },
  //族荀灌
  clandunji: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      var _a;
      if (!((_a = event.cards) == null ? void 0 : _a.someInD("od")) || !game.hasPlayer((target) => target.countCards("h"))) return false;
      return player.getHistory("useCard", (evt) => get.color(evt.card) === "black").indexOf(event) === 0;
    },
    forced: true,
    async content(event, trigger, player) {
      var _a, _b;
      const cards = trigger.cards.filterInD("od");
      const result = await player.chooseTarget(`\u8FFD\u8FF9\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u7528\u4E00\u5F20\u624B\u724C\u4EA4\u6362${get.translation(cards)}`, true, (card, player2, target2) => {
        return target2.countCards("h") > 0;
      }).set("ai", (target2) => {
        const { player: player2, cards: cards2 } = get.event();
        return get.attitude(player2, target2) * cards2.reduce((sum, card) => sum + get.value(card, target2), 0);
      }).set("cards", cards).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.targets) == null ? void 0 : _a.length)) return;
      const target = result.targets[0];
      player.storage[event.name] = target;
      player.addTip(event.name, [event.name, target].map(get.translation).join(" "));
      player.markSkill(event.name);
      player.line(target, "green");
      const result2 = await target.chooseCard("h", true, `\u8FFD\u8FF9\uFF1A\u7528\u4E00\u5F20\u624B\u724C\u4EA4\u6362${get.translation(cards)}`).set("ai", (card) => 6 - get.value(card)).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.cards) == null ? void 0 : _b.length)) {
        await target.loseToDiscardpile(result2.cards);
        await target.gain(cards, "gain2");
      }
    },
    onremove(player, skill) {
      player.removeTip(skill);
      delete player.storage[skill];
    },
    intro: { content: "players" }
  },
  clanyunying: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      const target = player.storage.clandunji;
      return get.itemtype(target) === "player" && (game.hasGlobalHistory("changeHp", (evt) => evt.player === target && evt.changedHp < 0) || target.hasHistory("lose", (evt) => {
        var _a;
        return ((_a = evt.hs) == null ? void 0 : _a.length) > 0;
      }));
    },
    forced: true,
    async content(event, trigger, player) {
      const target = player.storage.clandunji;
      if (game.hasGlobalHistory("changeHp", (evt) => evt.player === target && evt.changedHp < 0)) {
        const cards = player.getCards("h", (card) => get.color(card, player) === "black");
        if (cards.length > 0 && cards.every((card) => game.checkMod(card, player, "unchanged", "cardEnabled2", player))) {
          const sha = get.autoViewAs({ name: "sha", isCard: true, storage: { clanyunying: true } }, cards);
          if (player.hasUseTarget(sha, false)) await player.chooseUseTarget("\u4E91\u5F71\uFF1A\u5C06\u6240\u6709\u9ED1\u8272\u624B\u724C\u5F53\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u4F7F\u7528", sha, cards, true, false, "nodistance").set("cards", cards);
        }
      }
      if (target.hasHistory("lose", (evt) => {
        var _a;
        return ((_a = evt.hs) == null ? void 0 : _a.length) > 0;
      })) {
        const cards = [];
        game.getGlobalHistory("cardMove", (evt) => {
          if (evt.name === "cardsDiscard" || evt.name === "lose" && evt.position === ui.discardPile) {
            cards.addArray((evt.cards || []).filter((card) => get.position(card, true) === "d"));
          }
        });
        await player.drawTo(Math.min(5, cards.filter((card) => get.color(card, false) === "black").length));
      }
    }
  },
  // 族陆郁生
  clanshixi: {
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    onChooseToUse(event) {
      if (!game.online && !event.clanshixi) {
        const player = event.player;
        const storage = player.getStorage("clanshixi", {});
        const list = Object.entries(storage).filter(([suit, name]) => {
          if (!player.hasCards("he", (card2) => get.suit(card2, player) === suit)) {
            return false;
          }
          const card = get.autoViewAs({ name, isCard: true }, "unsure");
          if (!lib.skill.clanshixi.filterx(card) || !event.filterCard(card, player, event)) {
            return false;
          }
          return true;
        });
        event.set("clanshixi", list);
      }
    },
    hiddenCard(player, name) {
      const storage = player.getStorage("clanshixi", {});
      for (const [suit, cardName] of Object.entries(storage)) {
        if (cardName == name && player.hasCards("he", (card) => get.suit(card, player) === suit)) {
          return true;
        }
      }
      return false;
    },
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      var _a;
      return ((_a = event.clanshixi) == null ? void 0 : _a.length) > 0;
    },
    filterx(card) {
      if (get.type(card, null, false) !== "trick") {
        return false;
      }
      const info = get.info(card, false);
      if (!info || info.notarget) {
        return false;
      }
      return info.toself || info.singleCard || !info.selectTarget || info.selectTarget == 1;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.addNewRowList(player.getCards("he"), "suit", player);
        const storage = player.getStorage("clanshixi", {});
        const str = Object.entries(storage).map(([suit, name]) => {
          return `${get.translation(suit)}\uFF1A${get.translation(name)}`;
        }).join("\uFF1B");
        const dialog = ui.create.dialog();
        dialog.add([
          [[`###\u62FE\u6614###<div class="text center">\u5C06\u4E00\u79CD\u82B1\u8272\u7684\u6240\u6709\u724C\u7F6E\u5165\u5F03\u724C\u5806\u89C6\u4E3A\u4F7F\u7528\u5BF9\u5E94\u82B1\u8272\u8BB0\u5F55\u7684\u666E\u901A\u9526\u56CA\u724C<br>\u5F53\u524D\u82B1\u8272\u53CA\u5BF9\u5E94\u7684\u724C\uFF1A${str}</div>`], "addNewRow"],
          [
            (dialog2) => {
              dialog2.classList.add("fullheight");
              dialog2.forcebutton = false;
              dialog2._scrollset = false;
            },
            "handle"
          ],
          list.map((item) => [Array.isArray(item) ? item : [item], "addNewRow"])
        ]);
        dialog.direct = true;
        return dialog;
      },
      filter(button, player) {
        if (!button.links.length) {
          return false;
        }
        const evt = get.event().getParent();
        return evt.clanshixi.some(([suit, name]) => suit === button.link);
      },
      check(button) {
        const player = get.player();
        const evt = get.event().getParent();
        const { clanshixi } = evt;
        const name = clanshixi.find(([suit, name2]) => suit === button.link)[1];
        if (button.links.length >= 3) {
          return 0;
        }
        if (evt.type != "phase") {
          return 1;
        }
        return get.player().getUseValue({ name });
      },
      backup(links, player) {
        return {
          audio: "clanshixi",
          suit: links[0],
          filterCard: { suit: links[0] },
          selectCard: -1,
          position: "he",
          popname: true,
          viewAs: {
            name: player.storage.clanshixi[links[0]],
            cards: [],
            isCard: true
          },
          ignoreMod: true,
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("clanshixi");
            const cards = event.result.cards;
            await player2.loseToDiscardpile(cards);
            const viewAs = new lib.element.VCard({ name: event.result.card.name, isCard: true });
            event.result.card = viewAs;
            event.result.cards = [];
          }
        };
      },
      prompt(links, player) {
        const suit = links[0];
        const cards = player.getCards("he", { suit });
        const card = { name: player.storage.clanshixi[suit] };
        return `###\u62FE\u6614###\u5C06${get.translation(cards)}\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u89C6\u4E3A\u4F7F\u7528\u3010${get.translation(card)}\u3011`;
      }
    },
    mark: true,
    intro: {
      markcount(storage = {}) {
        if (!storage) {
          return 0;
        }
        return Object.keys(storage).length;
      },
      mark(dialog, storage = {}) {
        if (!storage || Object.keys(storage).length === 0) {
          return "\u5F53\u524D\u6682\u65E0\u8BB0\u5F55";
        }
        let str = "\u5DF2\u8BB0\u5F55\u82B1\u8272\u548C\u724C\u540D\uFF1A<br>";
        for (const suit of lib.suit.slice()) {
          const name = storage[suit];
          if (name) {
            str += get.translation(suit) + "\uFF1A" + get.poptip(name) + "<br>";
          }
        }
        return str;
      }
    },
    ai: {
      order(item, player) {
        const storage = player.getStorage("clanshixi", {});
        const list = Object.entries(storage).filter(([suit, name]) => player.hasCards("he", (card) => get.suit(card, player) === suit)).map(([suit, name]) => {
          return { name };
        }).filter((card) => player.getUseValue(card, true, true) > 0);
        if (!list.length) {
          return 0;
        }
        list.sort((a, b) => (player.getUseValue(b, true, true) || 0) - (player.getUseValue(a, true, true) || 0));
        return get.order(list[0], player) * 0.99;
      },
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      mark: {
        init(player, skill) {
          var _a, _b;
          const history = player.getAllHistory("useCard", (evt) => get.suit(evt.card) !== "none" && lib.skill.clanshixi.filterx(evt.card));
          if (history.length) {
            (_b = (_a = player.storage).clanshixi) != null ? _b : _a.clanshixi = {};
            const storage = player.storage.clanshixi;
            for (const evt of history) {
              if (Object.keys(storage).length == lib.suits.length) {
                break;
              }
              const card = evt.card;
              const suit = get.suit(card);
              const name = get.name(card);
              if (!(suit in storage)) {
                player.storage.clanshixi[suit] = name;
              }
            }
            player.markSkill("clanshixi");
          }
        },
        onremove(player, skill) {
          player.setStorage("clanshixi", null, true);
        },
        audio: "clanshixi",
        trigger: { player: "useCard1" },
        filter(event, player) {
          const card = event.card;
          if (!lib.skill.clanshixi.filterx(card)) {
            return false;
          }
          const suit = get.suit(card);
          if (suit === "none") {
            return false;
          }
          const storage = player.getStorage("clanshixi", {});
          return !(suit in storage);
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          var _a, _b;
          const suit = get.suit(trigger.card);
          const name = trigger.card.name;
          (_b = (_a = player.storage).clanshixi) != null ? _b : _a.clanshixi = {};
          player.storage.clanshixi[suit] = name;
          player.markSkill("clanshixi");
          game.log(player, "\u8BB0\u5F55\u4E86", "#y" + get.translation(name), "\uFF08" + get.translation(suit) + "\uFF09");
        }
      }
    }
  },
  clanjianbai: {
    audio: 2,
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    intro: {
      content: "\u5DF2\u4F7F\u7528\u8FC7\u7684\u7C7B\u522B\uFF1A$",
      onunmark: true
    },
    trigger: { player: "useCardAfter" },
    forced: true,
    filter(event, player) {
      const type = get.type2(event.card);
      if (player.getHistory("useCard", (evt) => get.type2(evt.card) == type).indexOf(event) != 0) {
        return false;
      }
      return player.hasCards("he");
    },
    async content(event, trigger, player) {
      var _a;
      player.addTempSkill("clanjianbai_effect");
      const hs = player.getCards("he");
      const suits = [...new Set(hs.map((card) => get.suit(card)))];
      if (suits.length === 0) {
        return;
      }
      const result = suits.length === 1 ? { control: suits[0] } : await player.chooseControl(lib.suits.slice().filter((suit) => suits.includes(suit))).set("prompt", "\u575A\u767D\uFF1A\u8BF7\u9009\u62E9\u8981\u4FDD\u7559\u7684\u82B1\u8272").set("ai", () => {
        const { player: player2, suits: suits2 } = get.event();
        let max = -1;
        let best = suits2[0];
        for (const suit of suits2) {
          const cards = player2.getCards("he", (card) => get.suit(card) === suit);
          let value = cards.reduce((sum, card) => sum + get.value(card), 0);
          if (value > max) {
            max = value;
            best = suit;
          }
        }
        return best;
      }).set("suits", suits).forResult();
      const keepSuit = result == null ? void 0 : result.control;
      if (!keepSuit) {
        return;
      }
      player.popup(keepSuit);
      game.log(player, "\u9009\u62E9\u4E86", "#g" + get.translation(keepSuit));
      const keepCards = player.getCards("he", (card) => get.suit(card) === keepSuit);
      for (const card of keepCards) {
        const skill = "clanjianbai_effect";
        let tag = (_a = card.gaintag) == null ? void 0 : _a.find((tag2) => tag2.startsWith(skill));
        if (tag) {
          player.removeGaintag(tag, [card]);
          tag = skill + (parseInt(tag.slice(skill.length)) + 1);
        } else {
          tag = skill + "1";
        }
        game.addTempTag(tag, `\u575A\u767D+${tag.slice(skill.length)}`);
        player.addGaintag([card], tag);
      }
      const rescastCards = player.getCards("he", (card) => get.suit(card) !== keepSuit && player.canRecast(card));
      if (rescastCards.length > 0) {
        await player.recast(rescastCards);
      }
    },
    subSkill: {
      mark: {
        charlotte: true,
        init(player, skill) {
          const types = player.getHistory("useCard").map((evt) => get.type2(evt.card)).toUniqued();
          if (types.length) {
            player.markAuto("clanjianbai", types);
          }
        },
        onremove(player, skill) {
          player.setStorage("clanjianbai", null, true);
        },
        trigger: { player: "useCard1", global: "phaseAfter" },
        filter(event, player) {
          if (event.name == "phase") {
            return true;
          }
          const type = get.type2(event.card);
          return !player.getStorage("clanjianbai").includes(type);
        },
        forced: true,
        silent: true,
        async content(event, trigger, player) {
          if (trigger.name == "phase") {
            player.setStorage("clanjianbai", null, true);
          } else {
            const type = get.type2(trigger.card);
            player.markAuto("clanjianbai", [type]);
          }
        }
      },
      effect: {
        audio: "clanjianbai",
        charlotte: true,
        onremove(player, skill) {
          let tags = player.getCards("h", (card) => {
            var _a;
            return (_a = card.gaintag) == null ? void 0 : _a.some((tag) => tag.startsWith(skill));
          });
          if (tags.length) {
            tags = tags.slice().map((card) => card.gaintag.find((tag) => tag.startsWith(skill))).unique();
            tags.forEach((tag) => player.removeGaintag(tag));
          }
        },
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return player.hasCards("he") && game.hasPlayer((current) => current != player);
        },
        direct: true,
        forced: true,
        async content(event, trigger, player) {
          var _a, _b, _c;
          if (player.hasCards("he") && player.hasCards("he") && game.hasPlayer((current) => current != player)) {
            const result = await player.chooseCardTarget({
              prompt: "\u575A\u767D\uFF1A\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C",
              position: "he",
              selectCard: 1,
              filterTarget: lib.filter.notMe,
              forced: true,
              ai1(card) {
                var _a2;
                let tag = (_a2 = card.gaintag) == null ? void 0 : _a2.find((tag2) => tag2.startsWith("clanjianbai_effect"));
                let count = 0;
                if (tag) {
                  count = parseInt(tag.slice("clanjianbai_effect".length)) || 0;
                }
                return 5 - get.value(card) + count * 10;
              },
              ai2(target) {
                return get.attitude(get.player(), target);
              }
            }).forResult();
            if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
              const {
                targets: [target],
                cards
              } = result;
              const giveCard = cards[0];
              let count = 0;
              const tag = (_c = giveCard.gaintag) == null ? void 0 : _c.find((tag2) => tag2.startsWith(event.name));
              if (tag) {
                count = parseInt(tag.slice(event.name.length)) || 0;
              }
              player.logSkill(event.name, target);
              await player.give(cards, target);
              if (count > 0) {
                await player.draw(count);
              }
            }
          }
        }
      }
    }
  },
  //族荀莳（族荀肘）
  clanqingjue: {
    isOnlySuit(card, player) {
      return !player.hasCard((cardx) => cardx != card && get.suit(cardx) == get.suit(card), "h");
    },
    init(player, skill) {
      player.addSkill(`${skill}_mark`);
    },
    onremove(player, skill) {
      player.removeSkill(`${skill}_mark`);
    },
    audio: 2,
    trigger: { player: "changeHpAfter" },
    filter(event, player) {
      if (event.changedHp == 0) {
        return false;
      }
      const hs = player.getCards("h");
      return game.getGlobalHistory("changeHp", (evt) => evt.player == player && evt.changedHp != 0).indexOf(event) == 0 && player.hasDiscardableCards(player, "h", (card) => !get.info("clanqingjue").isOnlySuit(card, player));
    },
    forced: true,
    async content(event, trigger, player) {
      const result = await player.chooseToDiscard(`###${get.translation(event.name)}###\u5F03\u7F6E\u624B\u724C\u4E2D\u4EFB\u610F\u5F20\u82B1\u8272\u6570\u91CF\u4E0D\u4E3A\u4E00\u7684\u724C\uFF0C\u5E76\u6267\u884C\u7B49\u91CF\u9879`, "h", [1, Infinity], true, "allowChooseAll").set("filterCard", (card, player2) => !get.info("clanqingjue").isOnlySuit(card, player2)).forResult();
      const { cards } = result;
      const resultx = cards.length > 1 ? { bool: true, links: ["give", "gain"] } : await player.chooseButton(
        [
          `\u6E05\u7EDD\uFF1A\u6267\u884C${get.cnNumber(Math.min(cards.length, 2))}\u9879`,
          [
            [
              ["give", `\u5C06${get.translation(cards)}\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272`],
              ["gain", `\u83B7\u5F97\u672A\u62E5\u6709\u82B1\u8272\u7684\u724C\u5404\u4E00\u5F20\uFF08${get.translation(lib.suit.filter((suit) => !player.hasCard({ suit }, "h")))}\uFF09`]
            ],
            "textbutton"
          ]
        ],
        true
      ).set("ai", (button) => {
        if (button.link == "give") {
          if (game.hasPlayer((target) => target != get.player() && get.attitude(get.player(), target) > 0)) {
            return 2;
          }
          return 0.5;
        }
        return 1;
      }).forResult();
      const { links } = resultx;
      if ((links == null ? void 0 : links.includes("give")) && game.hasPlayer((target) => target != player) && (cards == null ? void 0 : cards.someInD("d"))) {
        const toGive = cards == null ? void 0 : cards.filterInD("d");
        const result2 = await player.chooseTarget(true, lib.filter.notMe).set("createDialog", [`\u6E05\u7EDD\uFF1A\u5C06\u8FD9\u4E9B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272`, toGive, [(dialog) => dialog.buttons.forEach((button) => button.style.setProperty("opacity", "1", "important")), "handle"]]).set("toGive", toGive).set("ai", (target2) => get.attitude(get.player(), target2) * get.value(get.event().toGive, target2)).forResult();
        const {
          targets: [target]
        } = result2;
        player.line(target);
        const next = target.gain(toGive, "gain2");
        next.giver = player;
        await next;
      }
      if (links == null ? void 0 : links.includes("gain")) {
        const hs = player.getCards("h").map((card) => get.suit(card));
        const suits = lib.suit.slice().removeArray(hs);
        if (suits == null ? void 0 : suits.length) {
          const cards2 = [];
          for (const suit of suits) {
            const card = get.cardPile2((card2) => get.suit(card2) == suit);
            if (card) {
              cards2.push(card);
            }
          }
          if (cards2.length) {
            await player.gain(cards2, "gain2");
          }
        }
      }
    },
    mod: {
      ignoredHandcard(card, player) {
        if (get.info("clanqingjue").isOnlySuit(card, player)) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard") {
          if (get.info("clanqingjue").isOnlySuit(card, player)) {
            return false;
          }
        }
      }
    },
    subSkill: {
      mark: {
        //太棒了，是宝宝标记，我们有救了！
        charlotte: true,
        init(player, skill) {
          player.removeGaintag(skill);
          player.addGaintag(
            player.getCards("h", (card) => get.info("clanqingjue").isOnlySuit(card, player)),
            skill
          );
        },
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        trigger: {
          player: ["loseEnd", "enterGame"],
          global: ["gainEnd", "equipEnd", "addJudgeEnd", "loseAsyncEnd", "addToExpansionEnd", "phaseBefore"]
        },
        silent: true,
        filter(event, player, name) {
          var _a, _b, _c, _d, _e;
          if (event.name == "phase") {
            return game.phaseNumber == 0;
          }
          return name == "enterGame" || ((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length) || ((_e = (_d = (_c = event.getl) == null ? void 0 : _c.call(event, player)) == null ? void 0 : _d.hs) == null ? void 0 : _e.length);
        },
        async content(event, trigger, player) {
          get.info(event.name).init(player, event.name);
        }
      }
    }
  },
  clanxsyingxiang: {
    audio: 2,
    trigger: {
      global: ["useCardAfter", "loseAfter", "loseAsyncAfter", "gainAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      if (event.name === "useCard") {
        return event.player.hasHistory("lose", (evt) => {
          if ((evt.relatedEvent || evt.getParent()) != event) {
            return false;
          }
          return Object.values(evt.gaintag_map).flat().includes("clanxsyingxiang");
        });
      }
      if (player.hasSkill("clanxsyingxiang_used") || !player.countDiscardableCards(player, "h", (card) => !get.info("clanqingjue").isOnlySuit(card, player))) {
        return false;
      }
      if (event.name === "lose" && event.getParent().name === "useCard") {
        return false;
      }
      return game.hasPlayer((target) => {
        var _a, _b;
        const evt = (_a = event.getl) == null ? void 0 : _a.call(event, target);
        return (_b = evt == null ? void 0 : evt.hs) == null ? void 0 : _b.some((card) => {
          var _a2, _b2;
          return (_b2 = (_a2 = evt.gaintag_map) == null ? void 0 : _a2[card.cardid]) == null ? void 0 : _b2.includes("clanxsyingxiang");
        });
      });
    },
    logTarget(event, player) {
      if (event.name === "useCard") {
        return game.filterPlayer((i) => {
          if (i === event.player) {
            return true;
          }
          return i.hasCard((card) => card.hasGaintag("clanxsyingxiang"), "h");
        }).sortBySeat();
      }
      return player;
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.name === "useCard") {
        await game.asyncDraw([player, ...event.targets].sortBySeat());
        await game.delayx();
      } else {
        const skill = "clanqingjue";
        player.logSkill(skill);
        player.addTempSkill(`${event.name}_used`, "roundStart");
        const next = game.createEvent(skill);
        next.player = player;
        next.setContent(get.info(skill).content);
        await next;
      }
    },
    group: "clanxsyingxiang_mark",
    subSkill: {
      used: {
        charlotte: true,
        init(player, skill) {
          player.addTip(skill, `${get.translation(skill)} \u5DF2${get.translation("clanqingjue")}`);
        },
        onremove(player, skill) {
          player.removeTip(skill);
        }
      },
      mark: {
        audio: "clanxsyingxiang",
        forced: true,
        trigger: {
          global: ["gainEnd", "loseAsyncEnd"]
        },
        getIndex(event, player) {
          return game.filterPlayer((target) => {
            var _a, _b, _c, _d, _e;
            if (target == player) {
              return false;
            }
            const gain = (_b = (_a = event.getg) == null ? void 0 : _a.call(event, target)) != null ? _b : [];
            const lose = (_e = (_d = (_c = event.getl) == null ? void 0 : _c.call(event, player)) == null ? void 0 : _d.cards2) != null ? _e : [];
            return gain.length > 0 && (event.giver === player || lose.some((i) => gain.includes(i)));
          }).sortBySeat();
        },
        filter(event, player, name, target) {
          return target == null ? void 0 : target.isIn();
        },
        logTarget(event, player, name, target) {
          return target;
        },
        async content(event, trigger, player) {
          var _a, _b, _c;
          const target = event.indexedData;
          const gain = (_a = trigger.getg) == null ? void 0 : _a.call(trigger, target);
          const lose = (_c = (_b = trigger.getl) == null ? void 0 : _b.call(trigger, player)) == null ? void 0 : _c.cards2;
          target.addGaintag(
            gain.filter((i) => trigger.giver === player || lose.includes(i)),
            "clanxsyingxiang"
          );
        }
      }
    }
  },
  //族陈泰
  clanfenjian: {
    audio: 2,
    onChooseToUse(event) {
      const { player } = event;
      if (!game.online && !event.clanfenjian) {
        event.set("clanfenjian", true);
        event.targetprompt2.push((target) => {
          if (!target.classList.contains("selectable") || event.skill !== "clanfenjian") {
            return false;
          }
          const num = target.getAttackRange() - get.event().player.getAttackRange();
          if (num < 0) {
            return "\u5C0F\u4E8E\u4F60";
          } else if (num > 0) {
            return "\u5927\u4E8E\u4F60";
          } else {
            return "\u7B49\u4E8E\u4F60";
          }
        });
      }
    },
    enable: "phaseUse",
    filter(event, player) {
      if (!player.hasCards("he")) {
        return false;
      }
      const name = "clanfenjian_used";
      const card = get.autoViewAs({ name: "sha", isCard: true });
      return game.hasPlayer((target) => {
        return !player.getStorage(name).includes(Math.sign(target.getAttackRange() - player.getAttackRange())) && player.canUse(card, target, void 0, false);
      });
    },
    filterTarget(card, player, target) {
      return !player.getStorage("clanfenjian_used").includes(Math.sign(target.getAttackRange() - player.getAttackRange())) && lib.filter.targetEnabled2(get.autoViewAs(get.info("clanfenjian").viewAs), player, target);
    },
    viewAs: {
      name: "sha",
      isCard: true,
      number: void 0,
      suit: "none",
      color: "none",
      storage: {
        clanfenjian: true
      }
    },
    ignoreMod: true,
    filterCard: lib.filter.cardDiscardable,
    position: "he",
    check(card) {
      return 7 - get.value(card);
    },
    log: false,
    async precontent(event, trigger, player) {
      const name = event.name.slice(4);
      player.logSkill(name, event.result.targets);
      const {
        targets: [target],
        cards
      } = event.result;
      const num = Math.sign(target.getAttackRange() - player.getAttackRange());
      player.addTempSkill(`${name}_used`, "phaseChange");
      player.markAuto(`${name}_used`, num);
      await player.discard({ cards });
      event.result.card.cards = [];
      event.result.cards = [];
      event.getParent().addCount = false;
    },
    ai: {
      order: 3
    },
    locked: false,
    mod: {
      cardUsable(card, player) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.clanfenjian) {
          return Infinity;
        }
      },
      targetInRange(card, player, target) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.clanfenjian) {
          return true;
        }
      }
    },
    group: ["clanfenjian_effect"],
    subSkill: {
      effect: {
        forced: true,
        locked: false,
        trigger: { source: "damageSource" },
        filter(event, player) {
          var _a, _b;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.clanfenjian) && player.getAttackRange() > 0;
        },
        async content(event, trigger, player) {
          player.addTempSkill("clanfenjian_debuff");
          player.addMark("clanfenjian_debuff", 1, false);
        }
      },
      debuff: {
        charlotte: true,
        onremove: true,
        markimage: "image/card/attackRange.png",
        intro: {
          markcount: (storage) => -storage,
          content: "\u653B\u51FB\u8303\u56F4-#"
        },
        mod: {
          attackRange(player, num) {
            return num - player.countMark("clanfenjian_debuff");
          }
        }
      },
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  clandongxu: {
    audio: 2,
    zhuanhuanji: true,
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        return (!storage ? "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\uFF08\u66FF\u6362\u539F\u88C5\u5907\uFF09" : "\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u6478\u81F3X\uFF08X\u4E3A\u4F60\u7684\u653B\u51FB\u8303\u56F4\u4E14\u81F3\u591A\u4E3A5\uFF09") + "\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u95EA\u3011\u6216\u4EE4\u4F60\u88AB\u62B5\u6D88\u7684\u3010\u6740\u3011\u4F9D\u7136\u9020\u6210\u4F24\u5BB3\u3002";
      }
    },
    enable: "chooseToUse",
    viewAs: {
      name: "shan",
      isCard: true,
      number: void 0,
      suit: "none",
      color: "none"
    },
    ignoreMod: true,
    viewAsFilter(player) {
      return !player.storage.clandongxu ? player.hasCards("he", { type: "equip" }) : player.countCards("h") < Math.min(player.getAttackRange(), 5);
    },
    log: false,
    filterCard(card, player) {
      if (!player.storage.clandongxu) {
        return get.type(card) == "equip";
      }
      return false;
    },
    selectCard() {
      if (!get.player().storage.clandongxu) {
        return 1;
      }
      return -1;
    },
    position: "he",
    selectTarget() {
      if (!get.player().storage.clandongxu) {
        return 1;
      }
      return -1;
    },
    filterTarget(card, player, target) {
      const vcard = get.autoViewAs(get.info("clandongxu").viewAs);
      if (player.storage.clandongxu) {
        return true;
      }
      const {
        cards: [cardx]
      } = ui.selected;
      if (!cardx) {
        return;
      }
      return target != player && target.canEquip(cardx, true);
    },
    async precontent(event, trigger, player) {
      const name = event.name.slice(4);
      const bool = player.storage[name];
      player.logSkill(name);
      player.changeZhuanhuanji(name);
      if (!bool) {
        const [card] = event.result.cards;
        const [target] = event.result.targets;
        event.result.cards = [];
        event.result.card = { name: "shan", isCard: true };
        event.result.targets = [];
        player.$give(card, target, false);
        await target.equip(card);
        await game.delayx(2);
      } else {
        await player.drawTo(Math.min(player.getAttackRange(), 5));
      }
    },
    ai: {
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (tag == "respond") {
          return false;
        }
        const bool = player.storage.clandongxu;
        if (tag == "respondShan" && (!bool && !player.hasCards("he", (card) => get.type(card) == "equip") || bool && player.countCards("h") >= Math.min(player.getAttackRange(), 5))) {
          return false;
        }
      }
    },
    group: ["clandongxu_guanshi"],
    subSkill: {
      guanshi: {
        audio: "clandongxu",
        trigger: {
          player: ["shaMiss", "eventNeutralized"]
        },
        filter(event, player) {
          if (event.type !== "card" || event.card.name !== "sha" || !event.target.isIn()) {
            return false;
          }
          const bool = player.storage.clandongxu;
          if (!bool) {
            return player.hasCards("he", { type: "equip" });
          } else {
            return player.countCards("h") < Math.min(player.getAttackRange(), 5);
          }
        },
        async cost(event, trigger, player) {
          const bool = player.storage.clandongxu;
          const { target, card } = trigger;
          if (!bool) {
            event.result = await player.chooseCardTarget({
              prompt: get.prompt(event.skill, target),
              prompt2: `\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\uFF08\u66FF\u6362\u539F\u88C5\u5907\uFF09\uFF0C\u7136\u540E\u6B64\u6740\u4F9D\u7136\u9020\u6210\u4F24\u5BB3`,
              filterCard(card2, player2) {
                return get.type(card2) == "equip";
              },
              filterTarget(card2, player2, target2) {
                return target2 != player2 && target2.canEquip(ui.selected.cards[0], true);
              },
              position: "he",
              ai1(card2) {
                if (!get.event().goon) {
                  return 0;
                }
                return 7 - get.value(card2);
              },
              ai2(target2) {
                return get.equipValue(ui.selected.cards[0], target2);
              }
            }).set("goon", get.effect(target, card, player, player) > 0).forResult();
          } else {
            const num = Math.min(player.getAttackRange(), 5);
            event.result = await player.chooseBool({
              prompt: get.prompt(event.skill, target),
              prompt2: `\u5C06\u624B\u724C\u6478\u81F3${num}\uFF0C\u7136\u540E\u6B64\u6740\u4F9D\u7136\u9020\u6210\u4F24\u5BB3`,
              choice: get.effect(target, card, player, player) > 0
            }).forResult();
          }
        },
        async content(event, trigger, player) {
          const bool = player.storage.clandongxu;
          player.changeZhuanhuanji("clandongxu");
          if (!bool) {
            const {
              cards: [card],
              targets: [target]
            } = event;
            player.$give(card, target, false);
            await target.equip(card);
            await game.delayx(2);
          } else {
            await player.drawTo(Math.min(player.getAttackRange(), 5));
          }
          if (event.triggername === "shaMiss") {
            trigger.untrigger();
            trigger.trigger("shaHit");
            trigger._result.bool = false;
            trigger._result.result = null;
          } else {
            trigger.unneutralize();
          }
        }
      }
    }
  },
  //族陈群
  clangezhi: {
    audio: 2,
    usable: 1,
    trigger: {
      global: "damageEnd"
    },
    filter(event, player) {
      return (event.player == player || player.inRange(event.player)) && event.source && event.source != player && (player.countDiscardableCards(player, "he") > 0 || event.source.countDiscardableCards(player, "he") > 0);
    },
    check: (event, player) => get.effect(event.source, { name: "guohe_copy2" }, player, player) > 0,
    logTarget: "source",
    async assignCards(event, trigger, player) {
      var _a, _b, _c, _d, _e;
      let { cards, goon, filterCard, filterButton, filterTarget, forced, position, complexCard, prompt, ai1, ai2, selectCard, selectButton, chooseonly, gaintag } = event;
      if (!cards.length) {
        return;
      }
      if (cards.some((card) => get.owner(card) != player || !"he".includes(get.position(card)))) {
        event.type = "button";
      } else {
        event.type = "card";
      }
      goon != null ? goon : goon = () => true;
      filterCard != null ? filterCard : filterCard = () => true;
      filterButton != null ? filterButton : filterButton = () => true;
      filterTarget != null ? filterTarget : filterTarget = () => true;
      forced != null ? forced : forced = false;
      position != null ? position : position = "h";
      complexCard != null ? complexCard : complexCard = false;
      prompt != null ? prompt : prompt = "\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u5361\u724C\u548C\u76EE\u6807";
      ai1 != null ? ai1 : ai1 = event.type == "card" ? (card) => {
        if (!ui.selected.cards.length) {
          return 1;
        }
        return 0;
      } : (button) => {
        if (!ui.selected.buttons.length) {
          return 1;
        }
        return 0;
      };
      ai2 != null ? ai2 : ai2 = (target) => {
        const player2 = get.player(), card = get.event().name == "chooseCardTarget" ? ui.selected.cards[0] : ui.selected.buttons[0].link;
        const val = target.getUseValue(card);
        if (val > 0) {
          return val * get.attitude(player2, target) * 2;
        }
        return get.value(card, target) * get.attitude(player2, target);
      };
      selectCard != null ? selectCard : selectCard = [1, Infinity];
      selectButton != null ? selectButton : selectButton = [1, Infinity];
      const give_map = /* @__PURE__ */ new Map();
      event.give_map = give_map;
      if (_status.connectMode) {
        game.broadcastAll(function() {
          _status.noclearcountdown = true;
        });
      }
      const assigned = [];
      event.assigned = assigned;
      if (event.type == "card") {
        while (assigned.length < cards.length && goon(event)) {
          const result = await player.chooseCardTarget({
            prompt,
            forced: typeof forced == "boolean" ? forced : forced(event),
            filterCardx: filterCard,
            filterCard(card, ...args) {
              if (card.hasGaintag("assigned_tag")) {
                return false;
              }
              return get.event().filterCardx.call(this, card, ...args);
            },
            selectCard,
            filterTarget,
            position,
            complexCard,
            ai1,
            ai2
          }).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
            const {
              cards: cards2,
              targets: [target]
            } = result;
            player.addGaintag(cards2, "assigned_tag");
            assigned.addArray(cards2);
            give_map.set(target, (give_map.get(target) || []).concat(cards2));
          } else {
            break;
          }
        }
      } else {
        while (assigned.length < cards.length && goon(event)) {
          const result = await player.chooseButtonTarget({
            createDialog: [prompt, cards.filter((i) => !assigned.includes(i))],
            forced: typeof forced == "boolean" ? forced : forced(event),
            filterButton,
            filterTarget,
            selectButton,
            ai1,
            ai2
          }).forResult();
          if ((result == null ? void 0 : result.bool) && ((_c = result.links) == null ? void 0 : _c.length) && ((_d = result.targets) == null ? void 0 : _d.length)) {
            const {
              links,
              targets: [target]
            } = result;
            assigned.addArray(links);
            give_map.set(target, (give_map.get(target) || []).concat(links));
          } else {
            break;
          }
        }
      }
      event.result = give_map;
      if (_status.connectMode) {
        game.broadcastAll(function() {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      if (!chooseonly) {
        player.line(Array.from(give_map.keys()));
        if (event.type == "button") {
          for (const target of Array.from(give_map.keys()).sortBySeat()) {
            game.log(target, "\u83B7\u5F97\u4E86", give_map.get(target));
          }
        }
        (_e = event.done) != null ? _e : event.done = game.loseAsync({
          gain_list: Array.from(give_map.entries()),
          giver: player,
          player: event.type == "card" ? player : null,
          cards: Array.from(give_map.values()).flat(),
          animate: event.type == "card" ? "giveAuto" : "gain2",
          gaintag: gaintag || []
        }).setContent("gaincardMultiple");
        await event.done;
      }
    },
    async content(event, trigger, player) {
      var _a, _b;
      const {
        targets: [target]
      } = event;
      let cards = [];
      if (player.countDiscardableCards(player, "he")) {
        const result = await player.chooseToDiscard("he", true).forResult();
        if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
          cards.addArray(result.cards);
        }
      }
      if (target.countDiscardableCards(player, "he")) {
        const result = await player.discardPlayerCard(target, "he", true).forResult();
        if ((_b = result == null ? void 0 : result.cards) == null ? void 0 : _b.length) {
          cards.addArray(result.cards);
        }
      }
      const cardsx = cards.filterInD("d");
      if (cardsx.length) {
        const next = game.createEvent("assignCards");
        next.set("player", player);
        next.set("cards", cardsx);
        next.setContent(get.info(event.name).assignCards);
        await next;
      }
      const types = cards.map((card) => get.type2(card)).unique();
      if (types.length != 1) {
        [player, target].forEach((i) => {
          i.addTempSkill(`${event.name}_debuff`);
          i.setStorage(`${event.name}_debuff`, types);
          i.markSkill(`${event.name}_debuff`);
        });
      }
    },
    subSkill: {
      debuff: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u53EA\u80FD\u4F7F\u7528\uFF1A$"
        },
        mod: {
          cardEnabled(card, player) {
            if (!player.getStorage("clangezhi_debuff").includes(get.type2(card))) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (!player.getStorage("clangezhi_debuff").includes(get.type2(card))) {
              return false;
            }
          }
        }
      }
    }
  },
  clanmingdian: {
    audio: 2,
    enable: "phaseUse",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return player.hasCard((card) => get.type(card) == "basic" && player.canRecast(card) && !player.getStorage("clanmingdian_used").includes(get.name(card)), "he");
    },
    filterCard(card) {
      const player = get.player();
      return get.type(card) == "basic" && player.canRecast(card) && !player.getStorage("clanmingdian_used").includes(get.name(card));
    },
    selectCard: [1, Infinity],
    position: "he",
    check(card) {
      return 7 - get.value(card);
    },
    lose: false,
    discard: false,
    delay: false,
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), [1, Infinity], "he", get.info(event.skill).filterCard).set("ai", (card) => 7.5 - get.value(card)).forResult();
    },
    async content(event, trigger, player) {
      const { cards } = event;
      const names = cards.map((card) => get.name(card)).unique();
      player.addTempSkill(`${event.name}_used`, "roundStart");
      player.markAuto(`${event.name}_used`, names);
      const hs = player.getCards("h");
      const hsnames = hs.filter((card) => get.type(card) == "basic").map((card) => card.name).unique();
      const bool = hs.some((card) => card.name == "tao");
      await player.recast(cards);
      const namex = player.getCards("h").filter((card) => get.type(card) == "basic").map((card) => card.name).unique();
      const cardx = get.cardPile((card) => get.type(card) == "basic" && names.includes(get.name(card)), void 0, "random");
      if (player.hasHistory("useCard", (evt) => names.includes(get.name(evt.card)))) {
        const list = hs.map((card2) => get.name(card2)).unique();
        const tao = get.cardPile((card2) => card2.name == "tao", void 0, "random");
        const card = !bool && tao ? tao : get.cardPile((card2) => get.type(card2) == "basic" && !list.includes(get.name(card2)), void 0, "random");
        if (card) {
          await player.gain({ cards: [card], animate: "gain2" });
        } else if (hsnames.length > 3 && namex.length < 4 && cardx) {
          await player.gain({ cards: [cardx], animate: "gain2" });
        } else {
          player.chat("\u78B0\uFF01");
        }
      }
    },
    ai: {
      order: 4,
      result: {
        player: 1
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u91CD\u94F8\uFF1A$"
        }
      }
    }
  },
  clanshize: {
    audio: 2,
    clanSkill: true,
    audioname: ["clan_chenqun"],
    trigger: {
      global: ["useCard", "respond"]
    },
    locked: true,
    filter(event, player) {
      if (_status.currentPhase !== player) {
        return false;
      }
      const history = game.getGlobalHistory("everything", (evt) => {
        var _a;
        if (!["useCard", "respond"].includes(evt.name)) {
          return false;
        }
        return ((_a = evt.respondTo) == null ? void 0 : _a[0]) == player;
      });
      return history.indexOf(event) == 0 && game.hasPlayer((target) => target.hasClan("\u988D\u5DDD\u9648\u6C0F") || target == player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(`###${get.translation(event.skill)}###${get.skillInfoTranslation(event.skill, player)}`, true, (card, player2, target) => {
        return target.hasClan("\u988D\u5DDD\u9648\u6C0F") || target == player2;
      }).set("ai", (target) => {
        const player2 = get.player();
        const att = get.attitude(player2, target);
        if (att > 0) {
          return game.countPlayer((i) => !i.inRangeOf(target)) + 1;
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      game.log(target, "\u7684\u653B\u51FB\u8303\u56F4", "#g+1");
      target.addSkill(`${event.name}_effect`);
      target.addMark(`${event.name}_effect`, 1, false);
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { player: "damage" },
        filter(event, player) {
          return player.hasMark("clanshize_effect");
        },
        silent: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
        },
        mod: {
          attackRange(player, num) {
            return num + player.countMark("clanshize_effect");
          }
        },
        markimage: "image/card/attackRange.png",
        intro: {
          content(num, player) {
            let str = "<li>\u653B\u51FB\u8303\u56F4+";
            str += num;
            str += "<br><li>\u5F53\u524D\u653B\u51FB\u8303\u56F4\uFF1A";
            str += player.getAttackRange(false);
            return str;
          }
        }
      }
    }
  },
  //族荀彧
  clandingan: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      return game.getGlobalHistory("useCard", (evt) => evt.card.name == event.card.name).indexOf(event) == 1 && game.hasPlayer((target) => !event.targets.includes(target) && !player.getStorage("clandingan_used").includes(target)) && !game.getGlobalHistory("everything", (evt) => evt.name == "dying").length;
    },
    forced: true,
    async content(event, trigger, player) {
      var _a, _b, _c;
      const skill = `${event.name}_used`;
      const pre_targets = game.filterPlayer((target2) => {
        return !trigger.targets.includes(target2) && !player.getStorage(skill).includes(target2);
      });
      let result = pre_targets.length > 1 ? await player.chooseTarget(
        `\u5B9A\u5B89\uFF1A\u4E0E\u4E00\u540D\u4E0D\u4E3A\u6B64\u724C\u76EE\u6807\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C`,
        (card, player2, target2) => {
          return get.event().targetx.includes(target2);
        },
        true
      ).set("targetx", pre_targets).set("prompt2", "\u7136\u540E\u4F60\u4EE4\u4E00\u540D\u624B\u724C\u6700\u591A\u7684\u5176\u4ED6\u89D2\u8272\u6267\u884C\u4E00\u9879\uFF1A1.\u53D7\u5230\u4F60\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF1B2.\u5F03\u7F6E\u624B\u724C\u4E2D\u6700\u591A\u7684\u540C\u540D\u724C\u3002").set("ai", (target2) => {
        const { player: player2, targetx } = get.event(), getD = (current) => get.effect(current, { name: "draw" }, player2, player2);
        const eff = getD(target2);
        if (eff > 0) {
          return 2;
        }
        if (ui.selected.targets.every((current) => getD(current) > 0 && current.countCards("h") < target2.countCards("h"))) {
          return -eff;
        }
        return 0;
      }).forResult() : {
        bool: true,
        targets: pre_targets
      };
      if (!(result == null ? void 0 : result.bool) || !((_a = result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      player.addTempSkill(skill);
      player.markAuto(skill, result.targets);
      const targets = [player, ...result.targets.sortBySeat()];
      await game.asyncDraw(targets);
      const currents = game.filterPlayer((target2) => target2 != player && target2.isMaxHandcard(false, (current) => current != player));
      if (!(currents == null ? void 0 : currents.length)) {
        return;
      }
      result = currents.length == 1 ? { bool: true, targets: currents } : await player.chooseTarget("\u5B9A\u5B89\uFF1A\u9009\u62E9\u4E00\u540D\u624B\u724C\u6700\u591A\u7684\u5176\u4ED6\u89D2\u8272", true, (card, player2, target2) => {
        var _a2;
        return (_a2 = get.event().targetsx) == null ? void 0 : _a2.includes(target2);
      }).set("targetsx", currents).set("ai", (target2) => {
        const player2 = get.player();
        const att = get.attitude(player2, target2);
        if (att > 0) {
          return 0;
        }
        if (target2.countCards("h") > 2) {
          return get.sgnAttitude(player2, target2) * Math.sqrt(target2.countCards("h"));
        }
        return get.damageEffect(target2, player2, player2);
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_b = result.targets) == null ? void 0 : _b.length)) {
        return;
      }
      const target = result.targets[0];
      result = await player.chooseButton(
        [
          `\u5B9A\u5B89\uFF1A\u9009\u62E9\u4E00\u9879\u4EE4${get.translation(target)}\u6267\u884C`,
          [
            [
              ["damage", "\u53D7\u5230\u4F60\u9020\u6210\u76841\u70B9\u4F24\u5BB3"],
              ["discard", "\u968F\u673A\u5F03\u7F6E\u624B\u724C\u4E2D\u6700\u591A\u7684\u540C\u540D\u724C"]
            ],
            "textbutton"
          ]
        ],
        true
      ).set("target", target).set("ai", (button) => {
        const { player: player2, target: target2 } = get.event();
        if (button.link == "damage") {
          return get.damageEffect(target2, player2, player2);
        }
        return get.sgnAttitude(player2, target2) * Math.sqrt(target2.countCards("h"));
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_c = result.links) == null ? void 0 : _c.length)) {
        player.line(target);
        if (result.links[0] == "damage") {
          await target.damage(player);
        } else {
          const cards = target.getCards("h"), names = cards.map((card) => get.name(card)), maxName = names.toUniqued().maxBy((name2) => get.numOf(names, name2));
          const num = get.numOf(names, maxName);
          const name = names.toUniqued().filter((name2) => get.numOf(names, name2) == num).randomGet();
          if (name) {
            const discards = cards.filter((card) => get.name(card) == name);
            if (discards == null ? void 0 : discards.length) {
              await target.modedDiscard(discards);
            }
          }
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  clanfuning: {
    audio: 2,
    trigger: { player: "changeHpAfter" },
    filter(event, player) {
      if (event.changedHp == 0) {
        return false;
      }
      const evts = game.getRoundHistory("changeHp", (evt) => evt.player == player && evt.changedHp != 0);
      if (evts.indexOf(event) !== 0) {
        return false;
      }
      if (!game.hasPlayer((current) => current != player)) {
        return false;
      }
      const num = Math.max(1, player.getDamagedHp());
      return player.countCards("he") >= num;
    },
    async cost(event, trigger, player) {
      const num = Math.max(1, player.getDamagedHp()), count = game.countPlayer2((current) => current.hasHistory("damage"), true);
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard: true,
        position: "he",
        selectCard: [num, Infinity],
        filterTarget: lib.filter.notMe,
        complexCard: true,
        count,
        ai1(card) {
          const color = get.color(card), { player: player2, count: count2 } = get.event();
          if (!player2.isDamaged() || ui.selected.cards.every((cardx) => get.color(cardx) == color)) {
            const num2 = ui.selected.cards.length, num22 = player2.countCards("h", (cardx) => !ui.selected.cards.includes(cardx));
            if (count2 <= num2 && num22 > player2.maxHp) {
              return 15 - get.value(card);
            }
            return 10 - get.value(card);
          }
          return 3 - get.value(card);
        },
        ai2(target) {
          const player2 = get.player();
          return get.attitude(player2, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        cards,
        targets: [target]
      } = event;
      const bool1 = cards.map((card) => get.color(card)).toUniqued().length == 1, bool2 = cards.length > game.countPlayer2((current) => current.hasHistory("damage"), true);
      await player.give(cards, target);
      if (bool1) {
        await player.recover();
      }
      if (bool2) {
        const num = player.countCards("h") - player.maxHp;
        if (num > 0) {
          const count = Math.min(num, player.countDiscardableCards(player, "h"));
          if (count > 0) {
            await player.chooseToDiscard("h", count, true, "allowChooseAll");
          }
        } else if (num < 0) {
          await player.draw(-num);
        }
      }
    }
  },
  //族韩馥
  clanheta: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return !player.isLinked();
    },
    async content(event, trigger, player) {
      await player.link(true);
      player.addTempSkill("clanheta_effect");
    },
    subSkill: {
      effect: {
        trigger: {
          player: "useCard1"
        },
        filter(event, player) {
          var _a;
          if (!player.isLinked() || ["equip", "delay"].includes(get.type(event.card))) {
            return false;
          }
          if ((_a = get.info(event.card)) == null ? void 0 : _a.multitarget) {
            return false;
          }
          const targets = player.getHistory(
            "useCard",
            (evt) => {
              var _a2;
              return ((_a2 = evt == null ? void 0 : evt.targets) == null ? void 0 : _a2.length) && evt != event;
            },
            event
          ).map((evt) => {
            var _a2;
            return (_a2 = evt.targets) != null ? _a2 : [];
          }).flat().toUniqued();
          return targets.some((target) => {
            var _a2;
            if ((_a2 = event.targets) == null ? void 0 : _a2.includes(target)) {
              return true;
            }
            return lib.filter.targetEnabled2(event.card, player, target);
          });
        },
        charlotte: true,
        async cost(event, trigger, player) {
          const targets = player.getHistory(
            "useCard",
            (evt) => {
              var _a;
              return ((_a = evt == null ? void 0 : evt.targets) == null ? void 0 : _a.length) && evt != trigger;
            },
            trigger
          ).map((evt) => {
            var _a;
            return (_a = evt.targets) != null ? _a : [];
          }).flat().toUniqued();
          event.result = await player.chooseTarget(
            (card, player2, target) => {
              var _a;
              const { targetx, targety, cardx } = get.event();
              if (!targetx.includes(target)) {
                return false;
              }
              if ((_a = ui.selected.targets) == null ? void 0 : _a.length) {
                const first = ui.selected.targets[0];
                if (targety.includes(first) !== targety.includes(target)) {
                  return false;
                }
              }
              return targety.includes(target) || lib.filter.targetEnabled2(cardx, player2, target);
            },
            [1, Infinity]
          ).set("targetx", targets).set("targety", trigger.targets).set("cardx", trigger.card).set("complexTarget", true).set("targetprompt", (target) => {
            const { targety } = get.event();
            return targety.includes(target) ? "\u53D6\u6D88\u76EE\u6807" : "\u6210\u4E3A\u76EE\u6807";
          }).set("prompt", get.translation(event.skill)).set("prompt2", "\u4E3A\u6B64\u724C\u589E\u52A0\u6216\u51CF\u5C11\u4EFB\u610F\u4E2A\u76EE\u6807").set("ai", (target) => {
            const { targety, cardx, player: player2 } = get.event(), eff = get.effect(target, cardx, player2, player2);
            if (targety.includes(target)) {
              return -eff * get.attitude(player2, target);
            }
            return eff * get.attitude(player2, target);
          }).forResult();
        },
        async content(event, trigger, player) {
          await player.link(false);
          const bool = trigger.targets.containsSome(...event.targets);
          trigger.targets[bool ? "removeArray" : "addArray"](event.targets);
          await game.delay();
        }
      }
    }
  },
  clanyingxiang: {
    audio: 3,
    trigger: {
      player: "phaseUseEnd"
    },
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    async cost(event, trigger, player) {
      const list = get.inpileVCardList((info) => {
        if (info[0] == "basic" && !info[3]) {
          return true;
        }
        if (info[0] != "trick") {
          return false;
        }
        const infox = lib.card[info[2]];
        if (infox.notarget || info.selectTarget && infox.selectTarget != 1) {
          return false;
        }
        return infox.type == "trick";
      });
      if (!list.length) {
        return;
      }
      const result = await player.chooseButtonTarget({
        createDialog: [get.prompt2(event.skill), [list, "vcard"]],
        filterTarget(card, player2, target) {
          return player2.canCompare(target);
        },
        ai1(button) {
          const card = player.getCards("h").maxBy(
            (card2) => {
              return get.number(card2);
            },
            (card2) => card2.name == button.link[2]
          );
          if (card) {
            return get.number(card);
          }
          return 0;
        },
        ai2(target) {
          return -get.attitude(get.player(), target);
        }
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          targets: result.targets,
          cost_data: result.links[0][2]
        };
      }
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target],
        cost_data: name
      } = event;
      game.log(player, "\u58F0\u660E\u7684\u724C\u540D\u4E3A", `#y${get.translation(name)}`);
      player.chat(get.translation(name));
      const result = await player.chooseToCompare(target).forResult();
      if (!result.tie) {
        const winner = result.bool ? player : target, card = new lib.element.VCard({ name, isCard: true });
        if (winner.hasUseTarget(card)) {
          await winner.chooseUseTarget(card, true);
        }
      }
      const cards = [result.player, result.target];
      if (cards.some((card) => card.name == name)) {
        if (player.hasSkill("clanxumin", null, null, false) && !player.hasSkill("clanxumin")) {
          player.restoreSkill("clanxumin");
          game.log(player, "\u91CD\u7F6E\u4E86", "\u3010\u6064\u6C11\u3011");
        }
      } else {
        if (cards.someInD("od")) {
          await player.gain(cards.filterInD("od"), "gain2");
        }
        const skills2 = player.getSkills(null, false, false).filter((skill) => {
          let info = get.info(skill);
          if (!info || info.charlotte || get.skillInfoTranslation(skill, player).length == 0) {
            return false;
          }
          return true;
        });
        const result2 = skills2.length > 1 ? await player.chooseButton(["\u8FCE\u4E61\uFF1A\u5931\u53BB\u4E00\u4E2A\u6280\u80FD", [skills2, "skill"]], true).set("ai", (button) => {
          var _a2, _b;
          const { link } = button;
          const info = get.info(link);
          if (((_a2 = info == null ? void 0 : info.ai) == null ? void 0 : _a2.neg) || ((_b = info == null ? void 0 : info.ai) == null ? void 0 : _b.halfneg)) {
            return 3;
          }
          return ["clanyingxiang", "clanxumin"].indexOf(link) + 1;
        }).forResult() : {
          bool: true,
          links: skills2
        };
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2 == null ? void 0 : result2.links) == null ? void 0 : _a.length)) {
          await player.removeSkills(result2.links);
        }
      }
    }
  },
  //族陆绩
  clangailan: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && !lib.inpile.includes("huntianyi");
    },
    async content(event, trigger, player) {
      const cards = [];
      for (const i of [1, 3, 10, 12]) {
        cards.push(game.createCard2("huntianyi", "diamond", i));
      }
      game.broadcastAll(function() {
        lib.inpile.add("huntianyi");
      });
      await game.cardsGotoPile(cards, () => {
        return ui.cardPile.childNodes[get.rand(0, ui.cardPile.childNodes.length - 1)];
      });
    },
    group: "clangailan_equip",
    subSkill: {
      equip: {
        audio: "clangailan",
        trigger: {
          player: "phaseBegin"
        },
        filter(event, player) {
          return lib.inpile.includes("huntianyi");
        },
        forced: true,
        async content(event, trigger, player) {
          const card = get.cardPile((card2) => card2.name == "huntianyi");
          if (card && player.canEquip(card, true)) {
            player.$gain2(card);
            await game.delayx();
            await player.equip(card);
          }
        }
      }
    }
  },
  huntianyi_skill: {
    equipSkill: true,
    trigger: { player: "damageBegin2" },
    filter(event, player) {
      var _a;
      if (player.hasSkillTag("unequip2")) {
        return false;
      }
      if ((_a = event.source) == null ? void 0 : _a.hasSkillTag("unequip", false, {
        name: event.card ? event.card.name : null,
        target: player,
        card: event.card
      })) {
        return false;
      }
      return player.getEquip("huntianyi");
    },
    forced: true,
    async content(event, trigger, player) {
      const card = player.getEquip("huntianyi");
      await player.lose(card, "visible", ui.ordering);
      trigger.cancel();
    },
    subSkill: {
      lose: {
        audio: "huntianyi_skill",
        forced: true,
        charlotte: true,
        equipSkill: true,
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter: (event, player, name, card) => {
          if (!card || card.name != "huntianyi") {
            return false;
          }
          return !player.hasSkillTag("unequip2");
        },
        getIndex(event, player) {
          const evt = event.getl(player);
          const lostCards = [];
          evt.es.forEach((card) => {
            const VEquip = evt.vcard_map.get(card);
            if ((VEquip == null ? void 0 : VEquip.name) === "huntianyi") {
              lostCards.add(VEquip);
            }
          });
          return lostCards;
        },
        async content(event, trigger, player) {
          const num = get.number(event.indexedData, false), cards = [];
          while (cards.length < 2) {
            const cardx = get.cardPile2((card) => {
              return get.number(card, false) == num && !cards.includes(card) && get.type2(card, false) == "trick";
            });
            if (cardx) {
              cards.push(cardx);
            } else {
              break;
            }
          }
          if (cards.length) {
            await player.gain(cards, "gain2");
          }
        }
      }
    }
  },
  clanfennu: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards("he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, player.hp]).set("filterTarget", (card, player2, target) => {
        return target.countCards("he");
      }).set("ai", (target) => {
        const player2 = get.player();
        if (target.hasSkill("clanzelie") && target.countCards("e") == 1 && !target.countCards("j")) {
          return get.attitude(player2, target);
        }
        return get.effect(target, { name: "guohe_copy2" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets.filter((target) => target.countDiscardableCards(target, "he"));
      if (!(targets == null ? void 0 : targets.length)) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      const nextx = player.chooseCardOL(targets, "he", true, 1, "\u594B\u9A7D\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C", (card, player2, target) => {
        return lib.filter.cardDiscardable(card, player2, "clanfennu");
      }).set("ai", (card) => {
        return 7 - get.value(card);
      });
      nextx._args.remove("glow_result");
      const result = await nextx.forResult();
      const lose_list = [], cards = [];
      for (let i = 0; i < result.length; i++) {
        const current = targets[i], cards2 = result[i].cards;
        cards.addArray(cards2);
        await current.modedDiscard(cards2);
      }
      const next = player.addToExpansion(cards, "gain2");
      next.gaintag.add("clanfennu");
      await next;
    },
    marktext: "\u9038",
    intro: {
      name: "\u9038",
      mark(dialog, storage, player) {
        const list = player.getExpansions("clanfennu");
        if (!list.length) {
          return "\u6CA1\u6709\u8BB0\u5F55";
        }
        const num1 = list.reduce((sum, card) => sum + get.number(card, false), 0);
        dialog.addText(`\u201C\u9038\u201D\u724C\u603B\u70B9\u6570\uFF1A${num1}`);
        dialog.addSmall(list);
        const num2 = player.countMark("clanfennu_record");
        dialog.addText(`\u5DF2\u8BB0\u5F55\u70B9\u6570\uFF1A${num2}`);
      },
      markcount(storage, player) {
        const num = player.countMark("clanfennu_record");
        return num || null;
      }
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
      player.clearMark(`${skill}_record`, false);
    },
    group: ["clanfennu_record", "clanfennu_gain"],
    subSkill: {
      record: {
        trigger: {
          player: "useCardToPlayer"
        },
        filter(event, player) {
          if (!player.getExpansions("clanfennu").length || !event.isFirstTarget) {
            return false;
          }
          const num = get.number(event.card, false);
          return num && typeof num == "number";
        },
        direct: true,
        async content(event, trigger, player) {
          player.addMark(event.name, get.number(trigger.card), false);
          player.markSkill("clanfennu");
        }
      },
      gain: {
        audio: "clanfennu",
        trigger: {
          player: "phaseZhunbeiBegin"
        },
        filter(event, player) {
          if (!player.getExpansions("clanfennu").length || !player.countMark("clanfennu_record")) {
            return false;
          }
          const num1 = player.getExpansions("clanfennu").reduce((sum, card) => sum + get.number(card, false), 0), num2 = player.countMark("clanfennu_record");
          return num1 < num2;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.clearMark("clanfennu_record", false);
          await player.gain(player.getExpansions("clanfennu"), "gain2");
        }
      }
    }
  },
  clanzelie: {
    audio: 2,
    audioname: ["clan_lujing", "clan_luyusheng", "clan_lutan"],
    trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
    getIndex(event, player) {
      return game.filterPlayer((current) => {
        var _a, _b;
        if (current.countCards("ej") || !current.hasClan("\u5434\u90E1\u9646\u6C0F") && current != player) {
          return false;
        }
        const evt = event.getl(current);
        return ((_a = evt == null ? void 0 : evt.es) == null ? void 0 : _a.length) || ((_b = evt == null ? void 0 : evt.js) == null ? void 0 : _b.length);
      }).sortBySeat(_status.currentPhase);
    },
    filter: (event, player, name, target) => target == null ? void 0 : target.isIn(),
    clanSkill: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player(), att = get.attitude(player2, target);
        return att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addTempSkill("clanzelie_effect");
      target.addMark("clanzelie_effect", 1, false);
    },
    ai: {
      noe: true,
      skillTagFilter(player, tag, arg) {
        return player.countCards("ej") == 1;
      }
    },
    subSkill: {
      effect: {
        trigger: {
          player: ["gainAfter", "loseAfter"],
          global: "loseAsyncAfter"
        },
        charlotte: true,
        direct: true,
        firstDo: true,
        onremove: true,
        getIndex(event, player) {
          return player.countMark("clanzelie_effect");
        },
        filter(event, player) {
          if (!player.hasMark("clanzelie_effect")) {
            return false;
          }
          if (event.name == "gain") {
            return event.getParent().name == "draw";
          }
          return event.type == "discard" && event.getl(player).cards2.length && player.countCards("he");
        },
        intro: {
          content: "\u672C\u56DE\u5408\u4E0B$\u6B21\u6478\u724C/\u5F03\u7F6E\u724C\u540E\uFF0C\u6478\u4E00\u5F20\u724C/\u5F03\u7F6E\u4E00\u5F20\u724C"
        },
        async content(event, trigger, player) {
          player.removeMark("clanzelie_effect", 1, false);
          if (trigger.name == "gain") {
            await player.draw();
          } else {
            await player.chooseToDiscard("he", true);
          }
        }
      }
    }
  },
  //族陆景
  clantanfeng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    viewAs: {
      name: "sha",
      isCard: true,
      storage: {
        tanfeng: true
      }
    },
    mod: {
      cardUsable(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.tanfeng) {
          return Infinity;
        }
      }
    },
    async precontent(event, trigger, player) {
      if (event.getParent().addCount !== false) {
        event.getParent().addCount = false;
      }
      const target = event.result.targets[0];
      player.when({ player: "useCardAfter" }).filter((evt) => evt.getParent() == event.getParent()).assign({
        ai: {
          unequip: true,
          unequip_ai: true,
          skillTagFilter(player2, tag, arg) {
            var _a;
            const card = tag == "unequip_ai" ? arg : arg == null ? void 0 : arg.card;
            if (!((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.tanfeng)) {
              return false;
            }
          }
        }
      }).step(async (event2, trigger2, player2) => {
        if (player2.getHistory("sourceDamage", (evt) => evt.card == trigger2.card).length) {
          const num = Math.abs(player2.countCards("e") - target.countCards("e"));
          if (num > 0) {
            await player2.draw(num);
          }
        } else {
          const sha = get.autoViewAs({ name: "sha", isCard: true });
          if (!target.canUse(sha, player2, false)) {
            return;
          }
          const { bool } = await target.chooseBool("\u63A2\u950B", `\u662F\u5426\u89C6\u4E3A\u5BF9${get.translation(player2)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F`).set("choice", get.effect(player2, sha, target, target) > 0).forResult();
          if (bool) {
            await target.useCard(sha, player2, false);
          }
        }
      });
    },
    selectCard: -1,
    filterCard: () => false,
    selectTarget: 1,
    ai: {
      order() {
        return get.order({ name: "sha" }) + 0.1;
      }
    }
  },
  clanjuewei: {
    audio: 2,
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player, name) {
      if (!event.card || !get.is.damageCard(event.card)) {
        return false;
      }
      if (name == "useCardToPlayered" && !event.isFirstTarget) {
        return false;
      }
      return player.countCards("he", (card) => {
        if (get.type(card, player) != "equip") {
          return false;
        }
        return lib.filter.cardDiscardable(card, player, "clanjuewei") || lib.filter.cardRecastable(card, player);
      });
    },
    usable: 1,
    async cost(event, trigger, player) {
      const prompt1 = `\u91CD\u94F8\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u4E8E${get.translation(trigger.card)}\u7ED3\u7B97\u5B8C\u6210\u540E\u89C6\u4E3A\u5BF9\u4E00\u540D\u4E0D\u4E3A\u4F60\u7684\u89D2\u8272\u4F7F\u7528\u6B64\u724C`, prompt2 = `\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u4EE4${get.translation(trigger.card)}\u65E0\u6548`;
      const result = await player.chooseButton([
        get.prompt(event.skill),
        [
          [
            ["Recast", prompt1],
            ["Discard", prompt2]
          ],
          "textbutton"
        ]
      ]).set("filterButton", (button) => {
        const player2 = get.player(), source = button.link == "Recast" ? null : "clanjuewei";
        return player2.countCards("he", (card) => {
          if (get.type(card, player2) != "equip") {
            return false;
          }
          return lib.filter[`card${button.link}able`](card, player2, source);
        });
      }).set("ai", (button) => {
        const player2 = get.player(), trigger2 = get.event().getTrigger();
        if (button.link == "Recast") {
          if (!trigger2.targets || trigger2.targets.every((target2) => target2 == player2)) {
            return 0;
          }
          const target = trigger2.targets.maxBy(
            (target2) => {
              return get.effect(target2, trigger2.card, player2, player2);
            },
            (target2) => target2 != player2
          );
          return get.effect(target, trigger2.card, player2, player2);
        }
        return trigger2.targets.reduce((sum, target) => {
          sum -= get.effect(target, trigger2.card, trigger2.player, player2);
        }, 0) - 2;
      }).forResult();
      if (!result.bool) {
        return;
      }
      const link = result.links[0], type = `card${link}able`;
      event.result = await player.chooseCard(
        "\u7EDD\u56F4",
        link == "Recast" ? prompt1 : prompt2,
        (card) => {
          const { player: player2, actType: type2 } = get.event(), source = type2 == "Recast" ? null : "clanjuewei";
          return get.type(card, player2) == "equip" && lib.filter[type2](card, player2, source);
        },
        "he"
      ).set("actType", type).set("ai", (card) => {
        return 8 - get.value(card);
      }).forResult();
      event.result.cost_data = link;
    },
    async content(event, trigger, player) {
      if (event.cost_data == "Recast") {
        await player.recast(event.cards);
        player.when({ global: "useCardAfter" }).filter((evt) => evt == trigger.getParent()).step(async (event2, trigger2, player2) => {
          const targets = trigger2.targets.filter((target) => target != player2 && target.isIn());
          if (targets == null ? void 0 : targets.length) {
            await player2.chooseUseTarget(trigger2.card, false, true, targets, 1);
          }
        });
      } else {
        await player.discard(event.cards);
        trigger.getParent().all_excluded = true;
      }
    }
  },
  //族杨彪
  clanjiannan: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    frequent: true,
    async content(event, trigger, player) {
      const next = player.draw(2);
      next.gaintag = [event.name];
      await next;
      player.addTempSkill("clanjiannan_effect", "phaseChange");
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        sub: true
      },
      effect: {
        audio: "clanjiannan",
        trigger: {
          global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        onremove(player) {
          game.filterPlayer().forEach((target) => target.removeGaintag("clanjiannan"));
        },
        charlotte: true,
        filter(event, player, triggername, target) {
          var _a, _b;
          if (((_b = (_a = _status) == null ? void 0 : _a.dying) == null ? void 0 : _b.length) || player.getStorage("clanjiannan_used").length > 3) {
            return false;
          }
          return true;
        },
        getIndex(event, player, triggername) {
          const targets = game.filterPlayer((target) => {
            var _a, _b;
            const evt = event.getl(target);
            if (!target.countCards("h") && ((_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.length)) {
              return true;
            }
            if (!((_b = evt == null ? void 0 : evt.cards2) == null ? void 0 : _b.length) || target.countCards("h", (card) => card.hasGaintag("clanjiannan"))) {
              return false;
            }
            if (event.name == "lose") {
              return Object.values(event.gaintag_map).flat().includes("clanjiannan");
            }
            return target.hasHistory("lose", (evtx) => {
              if (event != evtx.getParent()) {
                return false;
              }
              return Object.values(evtx.gaintag_map).flat().includes("clanjiannan");
            });
          });
          return targets.length;
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseButtonTarget({
            createDialog: [
              "\u95F4\u96BE\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u6267\u884C\u672C\u56DE\u5408\u672A\u6267\u884C\u8FC7\u7684\u4E00\u9879",
              [
                [
                  ["discard", "\u5F03\u7F6E\u4E24\u5F20\u724C"],
                  ["draw", "\u6478\u4E24\u5F20\u724C"],
                  ["recast", "\u91CD\u94F8\u6240\u6709\u88C5\u5907\u724C"],
                  ["put", "\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u6216\u5931\u53BB1\u70B9\u4F53\u529B"]
                ],
                "textbutton"
              ]
            ],
            forced: true,
            chooseds: player.getStorage("clanjiannan_used"),
            filterButton: (button) => {
              const link = button.link;
              return !get.event().chooseds.includes(link);
            },
            filterTarget: true,
            ai1: (button) => {
              const player2 = get.player();
              switch (button.link) {
                case "discard": {
                  if (game.hasPlayer((target) => {
                    const att = get.attitude(player2, target);
                    return att < 0 && target.countCards("he");
                  })) {
                    return 2;
                  }
                  break;
                }
                case "draw": {
                  return 4;
                }
                case "recast": {
                  if (player2.hasCard((card) => get.type(card) == "equip", "he")) {
                    return 3;
                  }
                  break;
                }
                case "put": {
                  if (game.hasPlayer((target) => {
                    const att = get.attitude(player2, target);
                    return att < 0 && target.hp <= 1 && target.countCards("h") <= 3;
                  })) {
                    return 5;
                  }
                  break;
                }
              }
              return 1;
            },
            ai2: (target) => {
              var _a;
              const link = (_a = ui.selected.buttons[0]) == null ? void 0 : _a.link, player2 = get.player(), att = get.attitude(player2, target);
              if (!link) {
                return 0;
              }
              if (["draw", "recast"].includes(link)) {
                if (target == player2) {
                  return att * 3;
                }
                return att;
              }
              return -att;
            }
          }).forResult();
          if (event.result.bool) {
            event.result.cost_data = { link: event.result.links[0] };
          }
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          player.addTempSkill("clanjiannan_used");
          const link = event.cost_data.link;
          player.markAuto("clanjiannan_used", link);
          switch (link) {
            case "discard": {
              await target.chooseToDiscard("he", 2, true);
              break;
            }
            case "draw": {
              const next = target.draw(2);
              next.gaintag = ["clanjiannan"];
              await next;
              break;
            }
            case "recast": {
              await target.recast(
                target.getCards("he", (card) => target.canRecast(card) && get.type(card, player) == "equip"),
                null,
                (player2, cards) => {
                  let next = player2.draw(cards.length);
                  next.log = false;
                  next.gaintag = ["clanjiannan"];
                }
              );
              break;
            }
            case "put": {
              const result2 = await target.chooseCard(
                "\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B",
                (card) => {
                  return get.type2(card) == "trick";
                },
                "h"
              ).set("ai", function(card) {
                return 7 - get.value(card);
              }).forResult();
              if (result2.bool) {
                target.$throw(result2.cards.length);
                game.log(target, "\u5C06", result2.cards, "\u7F6E\u4E8E\u724C\u5806\u9876");
                await target.lose(result2.cards, ui.cardPile, "insert");
              } else {
                await target.loseHp();
              }
              break;
            }
          }
        }
      }
    }
  },
  clanyichi: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    filter(event, player) {
      return game.hasPlayer((target) => player.canCompare(target));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => player2.canCompare(target)).set("ai", (target) => {
        const player2 = get.player(), num = player2.getHistory("useSkill", (evt) => ["clanjiannan", "clanjiannan_effect"].includes(evt.skill)).length;
        return num > 1 ? get.attitude(player2, target) : -get.attitude(player2, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], { bool } = await player.chooseToCompare(target).forResult(), num = player.getHistory("useSkill", (evt) => ["clanjiannan", "clanjiannan_effect"].includes(evt.skill)).length;
      if (bool && num > 0) {
        let count = 1;
        while (count < 5) {
          switch (count) {
            case 1: {
              if (target.countDiscardableCards(target, "he")) {
                await target.chooseToDiscard("he", 2, true);
              }
              break;
            }
            case 2: {
              await target.draw(2);
              break;
            }
            case 3: {
              await target.recast(target.getCards("he", (card) => target.canRecast(card) && get.type(card, player) == "equip"));
              break;
            }
            case 4: {
              const result2 = await target.chooseCard(
                "\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B",
                (card) => {
                  return get.type2(card) == "trick";
                },
                "h"
              ).set("ai", function(card) {
                return 7 - get.value(card);
              }).forResult();
              if (result2.bool) {
                await target.lose(result2.cards, ui.cardPile, "insert");
                target.$throw(result2.cards.length);
                game.updateRoundNumber();
                game.log(target, "\u5C06", result2.cards, "\u7F6E\u4E8E\u724C\u5806\u9876");
              } else {
                await target.loseHp();
              }
              break;
            }
          }
          count++;
          if (count > num) {
            break;
          }
        }
      }
    }
  },
  //族杨众
  clanjuetu: {
    audio: 2,
    trigger: { player: "phaseDiscardBegin" },
    forced: true,
    async content(event, trigger, player) {
      trigger.setContent(lib.skill[event.name].phaseDiscard);
    },
    phaseDiscard: [
      async (event, trigger, player) => {
        game.log(player, "\u8FDB\u5165\u4E86\u5F03\u724C\u9636\u6BB5");
        game.broadcastAll(function(player2) {
          if (lib.config.show_phase_prompt) {
            player2.popup("\u5F03\u724C\u9636\u6BB5", null, false);
          }
        }, player);
        event.trigger("phaseDiscard");
      },
      async (event, trigger, player) => {
        var _a, _b;
        const cards = player.getCards("h"), suits = cards.map((card) => get.suit(card, player));
        if (!cards.length) {
          event.finish();
          return;
        }
        if (lib.suits.some((suit) => suits.filter((suitx) => suitx == suit).length > 1)) {
          const result = await player.chooseCard("\u8BF7\u4FDD\u7559\u6BCF\u79CD\u82B1\u8272\u7684\u624B\u724C\u5404\u4E00\u5F20\uFF0C\u5C06\u5176\u4F59\u624B\u724C\u7F6E\u5165\u5F03\u724C\u5806", [1, Infinity], true, (card, player2) => {
            const selected = ui.selected.cards;
            if (!(selected == null ? void 0 : selected.length)) {
              return true;
            }
            return !selected.some((cardx) => get.suit(cardx, player2) == get.suit(card, player2));
          }).set("complexCard", true).set("suits", suits).set("ai", (card) => get.value(card)).forResult();
          if (!((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
            event.finish();
            return;
          }
          const discard = cards.removeArray(result.cards);
          await player.loseToDiscardpile(discard);
        }
        if (game.hasPlayer((target) => target.countDiscardableCards(target, "h"))) {
          const result2 = await player.chooseTarget(`\u7EDD\u9014\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u624B\u724C`, true, (card, player2, target2) => {
            return target2.countDiscardableCards(target2, "h");
          }).set("ai", (target2) => {
            return get.effect(target2, { name: "guohe_copy", position: "h" }, target2, get.player());
          }).forResult();
          if (!((_b = result2 == null ? void 0 : result2.targets) == null ? void 0 : _b.length)) {
            event.finish();
            return;
          }
          const target = result2.targets[0];
          player.line(target);
          const next = game.createEvent("clanjuetu_discard", false);
          next.player = player;
          next.target = target;
          next.setContent(async (event2, trigger2, player2) => {
            var _a2;
            const result = await target.chooseToDiscard("\u7EDD\u9014\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u624B\u724C", true, "h").forResult();
            if (!((_a2 = result == null ? void 0 : result.cards) == null ? void 0 : _a2.length)) {
              event2.finish();
              return;
            }
            const suit = get.suit(result.cards[0], target);
            if (!player2.hasCard((cardx) => get.suit(cardx, player2) == suit, "h")) {
              await target.damage();
            }
          });
          await next;
        }
      }
    ]
  },
  clankudu: {
    audio: 2,
    limited: true,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.countCards("he", (card) => player.canRecast(card)) > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard: (card, player2) => player2.canRecast(card),
        selectCard: 2,
        filterTarget: true,
        position: "he",
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target) {
          return get.attitude(get.player(), target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards = event.cards, num = Math.min(5, Math.abs(get.number(cards[0]) - get.number(cards[1]))), target = event.targets[0], skill = event.name + "_effect";
      await player.recast(cards);
      if (num > 0) {
        target.addSkill(skill);
        target.addMark(skill, num, false);
      }
    },
    subSkill: {
      effect: {
        intro: {
          content: "<li>\u4E0B#\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\u6478\u4E00\u5F20\u724C<br><li>\u7B2C#\u4E2A\u56DE\u5408\u540E\u6267\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408"
        },
        onremove: true,
        charlotte: true,
        forced: true,
        popup: false,
        trigger: { global: "phaseEnd" },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false);
          player.draw();
          if (!player.hasMark(event.name)) {
            player.insertPhase();
            player.removeSkill(event.name);
          }
        }
      }
    }
  },
  //族荀爽
  clanyangji: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin",
      global: "phaseAnyEnd"
    },
    filter(event, player, name) {
      if (name == "phaseZhunbeiBegin") {
        return true;
      }
      return game.hasGlobalHistory("everything", (evt) => {
        if (["changeHp", "gainMaxHp", "loseMaxHp"].includes(evt.name)) {
          if (evt.player != player || evt.getParent(event.name) !== event) {
            return false;
          }
          if (evt.name == "changeHp") {
            return evt.changedHp !== 0;
          }
          return true;
        }
        return false;
      });
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const next = player.chooseToUse(get.prompt2(event.name)).set("logSkill", event.name);
      const result = await next.forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      const target = _status.currentPhase;
      if (!player.hasHistory("sourceDamage", (evt) => evt.getParent(next.name) == next) && (target == null ? void 0 : target.canAddJudge("lebu"))) {
        await player.chooseToUse().set("openskilldialog", `\u4F6F\u75BE\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u9ED1\u6843\u724C\u5F53\u4F5C\u3010\u4E50\u4E0D\u601D\u8700\u3011\u5BF9${get.translation(target)}\u4F7F\u7528\uFF1F`).set("norestore", true).set("_backupevent", `${event.name}_backup`).set("custom", {
          add: {},
          replace: { window() {
          } }
        }).backup(`${event.name}_backup`).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("addCount", false).set("targetx", target);
      }
    },
    subSkill: {
      backup: {
        filterCard(card, player) {
          if (get.itemtype(card) !== "card") {
            return;
          }
          return get.suit(card, player) == "spade";
        },
        filterTarget(card, player, target) {
          return lib.filter.judge(card, player, target) && target === get.event().targetx;
        },
        filterOk() {
          return ui.selected.targets.length === 1;
        },
        selectTarget: -1,
        viewAs: {
          name: "lebu"
        },
        selectCard: 1,
        position: "hes",
        ai1(card) {
          return 7 - get.value(card);
        },
        ai2(target) {
          if (target == get.player() && get.player().hasSkill("clandandao")) {
            return true;
          }
          return get.effect_use.apply(this, arguments);
        },
        log: false
      }
    }
  },
  clandandao: {
    audio: 2,
    trigger: { global: "judgeAfter" },
    forced: true,
    filter(event, player) {
      return game.getAllGlobalHistory("everything", (evt) => evt.name == "judge" && evt.player == event.player).indexOf(event) == 0;
    },
    async content(event, trigger, player) {
      await player.gainMaxHp();
    }
    /*subSkill: {
    	add: {
    		charlotte: true,
    		onremove: true,
    		mark: true,
    		markimage: "image/card/handcard.png",
    		intro: {
    			content: "手牌上限+#",
    		},
    		mod: { maxHandcard: (player, num) => num + player.countMark("clandandao_add") },
    	},
    },*/
  },
  clanqingli: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return player.countCards("h") < Math.min(5, player.maxHp);
    },
    async content(event, trigger, player) {
      await player.drawTo(Math.min(player.maxHp, 5));
    }
  },
  //族杨修
  clanjiewu: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\u5728\u672C\u9636\u6BB5\u5BF9\u4F60\u53EF\u89C1").set("ai", (target) => {
        let items = target.getCards("h");
        let count = [...new Set(items.map((item) => get.suit(item, target)))].length;
        const player2 = get.player();
        return get.effect(target, { name: "draw" }, target, player2) * items / (count + 1);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.markAuto(event.name + "_effect", target);
      player.addSkill(event.name + "_effect");
      target.addSkill(event.name + "_view");
      const func = (target2) => target2.markSkill("clanjiewu_view", null, null, true);
      event.isMine() ? func(target) : player.isOnline2() && player.send(func, target);
      player.when({ global: "phaseUseAfter" }).filter((evt) => evt === trigger).step(async () => player.removeSkill("clanjiewu_effect"));
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player, skill) {
          if (player.storage[skill]) {
            Array.isArray(player.storage[skill]) && player.storage[skill].forEach((i) => i.removeSkill("clanjiewu_view"));
            delete player.storage[skill];
          }
        },
        audio: "clanjiewu",
        trigger: { player: "useCardToPlayered" },
        filter: (event, player) => event.isFirstTarget && event.targets.some((target) => target != player),
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget(get.prompt(event.skill), "\u9009\u62E9\u4E00\u540D\u300C\u6377\u609F\u300D\u89D2\u8272\u5C55\u793A\u5176\u4E00\u5F20\u624B\u724C").set("filterTarget", (card, player2, target) => target.hasCard(true, "h") && player2.getStorage("clanjiewu_effect").includes(target)).set("ai", (target) => {
            let items = target.getCards("h");
            let count = [...new Set(items.map((item) => get.suit(item, target)))].length;
            const player2 = get.player();
            return (4 - count) * get.effect(target, { name: "draw" }, target, player2);
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          let cards;
          if (target === player) {
            cards = (await player.chooseCard("h", true, `\u6377\u609F\uFF1A\u5C55\u793A\u4F60\u7684\u4E00\u5F20\u624B\u724C`).forResult()).cards;
          } else {
            cards = (await player.choosePlayerCard(target, true, "h", `\u6377\u609F\uFF1A\u5C55\u793A${get.translation(target)}\u7684\u4E00\u5F20\u624B\u724C`).forResult()).cards;
          }
          if (!(cards == null ? void 0 : cards.length)) {
            return;
          }
          const card = cards[0];
          await player.showCards(card, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u6377\u609F\u3011`).set("clanjiewu", true);
          if (get.suit(trigger.card, player) === get.suit(card, target)) {
            await player.draw();
          }
          if (game.getGlobalHistory("everything", (evt) => {
            return evt.name === "showCards" && evt.cards.length && evt.cards.some((c) => c === card) && (evt == null ? void 0 : evt.clanjiewu);
          }).length > 1) {
            let cardsx;
            if (target.countCards("h") !== player.countCards("h")) {
              const putee = player.countCards("h") > target.countCards("h") ? player : target;
              if (!putee.countCards("he")) {
                return;
              }
              if (player !== putee) {
                cardsx = (await player.choosePlayerCard(putee, true, "he", "\u6377\u609F\uFF1A\u5C06" + get.translation(putee) + "\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876").forResult()).cards;
              } else {
                cardsx = (await player.chooseCard("he", true, "\u6377\u609F\uFF1A\u5C06\u4F60\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876").forResult()).cards;
              }
              const card2 = cardsx[0];
              putee.$throw(get.position(card2) == "h" ? 1 : card2, 1e3);
              game.log(player, "\u5C06", putee === player ? "" : get.translation(putee) + "\u7684", get.position(card2) == "h" ? "\u4E00\u5F20\u724C" : card2, "\u7F6E\u4E8E\u724C\u5806\u9876");
              await putee.lose(card2, ui.cardPile, "insert");
            }
          }
        },
        ai: {
          viewHandcard: true,
          skillTagFilter(player, tag, arg) {
            if (!player.getStorage("clanjiewu_effect").includes(arg)) {
              return false;
            }
          }
        }
      },
      view: {
        charlotte: true,
        intro: {
          markcount: (content, player) => player.countCards("h").toString(),
          mark(dialog, content, player) {
            const hs = player.getCards("h");
            hs.length > 0 ? dialog.addSmall(hs) : dialog.addText("\u6CA1\u6709\u624B\u724C");
          }
        }
      }
    }
  },
  clangaoshi: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    filter: (event, player) => player.hasHistory("useSkill", (evt) => ["clanjiewu", "clanjiewu_effect"].includes(evt.skill)),
    prompt(event, player) {
      return get.prompt("clangaoshi") + "\uFF08\u53EF\u4EAE\u51FA" + get.cnNumber(player.getHistory("useSkill", (evt) => ["clanjiewu", "clanjiewu_effect"].includes(evt.skill)).length) + "\u5F20\u724C\uFF09";
    },
    async content(event, trigger, player) {
      const num = player.getHistory("useSkill", (evt) => {
        return ["clanjiewu", "clanjiewu_effect"].includes(evt.skill);
      }).length;
      const names = player.getHistory("useCard").map((evt) => evt.card.name), cards = [];
      event.forceDie = true;
      event.includeOut = true;
      while (cards.length < num) {
        const judgestr = get.translation(player) + "\u5C55\u793A\u7684\u7B2C" + get.cnNumber(cards.length + 1, true) + "\u5F20\u3010\u9AD8\u89C6\u3011\u724C";
        event.videoId = lib.status.videoId++;
        const card = get.cards()[0];
        cards.add(card);
        await game.cardsGotoOrdering(card);
        game.addVideo("judge1", player, [get.cardInfo(card), judgestr, event.videoId]);
        game.broadcastAll(
          function(player2, card2, str, id, cardid) {
            let event2;
            if (game.online) {
              event2 = {};
            } else {
              event2 = _status.event;
            }
            if (game.chess) {
              event2.node = card2.copy("thrown", "center", ui.arena).addTempClass("start");
            } else {
              event2.node = player2.$throwordered(card2.copy(), true);
            }
            if (lib.cardOL) {
              lib.cardOL[cardid] = event2.node;
            }
            event2.node.cardid = cardid;
            event2.node.classList.add("thrownhighlight");
            ui.arena.classList.add("thrownhighlight");
            event2.dialog = ui.create.dialog(str);
            event2.dialog.classList.add("center");
            event2.dialog.videoId = id;
          },
          player,
          card,
          judgestr,
          event.videoId,
          get.id()
        );
        game.log(player, "\u5C55\u793A\u4E86\u724C\u5806\u9876\u7684", card);
        await game.delay(2);
        game.broadcastAll(function(id) {
          var dialog = get.idDialog(id);
          if (dialog) {
            dialog.close();
          }
          ui.arena.classList.remove("thrownhighlight");
        }, event.videoId);
        game.addVideo("judge2", null, event.videoId);
        if (names.includes(card.name)) {
          break;
        }
      }
      game.broadcastAll(function() {
        ui.clear();
      });
      if (!cards.length) {
        return;
      }
      while (cards.some((card) => player.hasUseTarget(card))) {
        const { links } = await player.chooseButton([`\u9AD8\u89C6\uFF1A\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C\uFF1F`, cards]).set("filterButton", (button) => {
          const player2 = get.player(), card = button.link;
          return player2.hasUseTarget(card);
        }).set("ai", (button) => {
          return get.player().getUseValue(button.link);
        }).forResult();
        if (!(links == null ? void 0 : links.length)) {
          break;
        }
        cards.remove(links[0]);
        player.$gain2(links[0], false);
        await player.chooseUseTarget(links[0], true, false);
      }
      if (!cards.length) {
        await player.draw(2);
      }
    },
    ai: {
      combo: "clanjiewu"
    }
  },
  //族杨赐
  clanqieyi: {
    audio: 2,
    trigger: { player: ["phaseUseBegin", "useCardAfter"] },
    frequent: true,
    filter(event, player) {
      if (event.name == "useCard") {
        if (!player.hasSkill("clanqieyi_effect") || !lib.suits.includes(get.suit(event.card))) {
          return false;
        }
        const history = player.getHistory("useCard", (evt) => get.suit(evt.card) == get.suit(event.card));
        return history.indexOf(event) == 0;
      }
      return true;
    },
    async cost(event, trigger, player) {
      if (trigger.name == "phaseUse") {
        event.result = await player.chooseBool({
          prompt: get.prompt2(event.skill),
          ai: () => true,
          frequentSkill: event.skill
        }).forResult();
      } else {
        event.result = { bool: true };
      }
    },
    async content(event, trigger, player) {
      if (trigger.name == "phaseUse") {
        player.addTempSkill(event.name + "_effect");
        const cards = get.cards(2, true);
        await player.viewCards("\u5207\u8BAE", cards);
      } else {
        const card = get.cards(1, true)[0];
        await player.showCards([card]);
        if (get.color(card) == get.color(trigger.card) || get.type2(card) == get.type2(trigger.card)) {
          await player.gain(card, "gain2");
        } else {
          if (!player.countCards("he")) {
            return;
          }
          const result = await player.chooseCard(`\u5207\u8BAE\uFF1A\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876`, "he", true).forResult();
          const card2 = result.cards[0];
          player.$throw(get.position(card2) == "h" ? 1 : card2, 1e3);
          game.log(player, "\u5C06", get.position(card2) == "h" ? "\u4E00\u5F20\u724C" : card2, "\u7F6E\u4E8E\u724C\u5806\u9876");
          await player.lose(card2, ui.cardPile, "insert");
          await game.delayx();
        }
      }
    },
    subSkill: {
      effect: {
        init(player, skill) {
          const suits = player.getHistory("useCard", (evt) => lib.suits.includes(get.suit(evt.card))).map((evt) => get.suit(evt.card)).unique().sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
          player.markAuto(skill, suits);
          if (suits.length) {
            player.addTip(skill, get.translation(skill) + suits.reduce((str, i) => str + get.translation(i), ""));
          }
        },
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        mark: true,
        intro: {
          content: "\u5DF2\u4F7F\u7528\u8FC7\u7684\u82B1\u8272\uFF1A$",
          onunmark(storage, player) {
            player.removeTip("clanqieyi_effect");
          }
        },
        silent: true,
        charlotte: true,
        trigger: { player: "useCard" },
        async content(event, trigger, player) {
          var _a, _b;
          (_b = (_a = lib.skill.clanqieyi_effect).init) == null ? void 0 : _b.call(_a, player, event.name);
        }
      }
    }
  },
  clanjianzhi: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event, player) {
      const num = player.getHistory("useSkill", (evt) => evt.skill == "clanqieyi").length;
      return num > 0;
    },
    async content(event, trigger, player) {
      var _a;
      const list = Array.from({
        length: player.getHistory("useSkill", (evt) => evt.skill == "clanqieyi").length
      }).map((_, i) => get.cnNumber(i + 1, true));
      const result = await player.chooseControl(list).set("prompt", `###\u8C0F\u76F4###\u8FDB\u884C\u81F3\u591A${get.cnNumber(list.length)}\u6B21\u5224\u5B9A\uFF0C\u5E76\u6267\u884C\u540E\u7EED\u6548\u679C`).set("ai", () => get.event().list.length - 1).set("list", list).forResult();
      if (typeof (result == null ? void 0 : result.index) !== "number") {
        return;
      }
      let num = result.index + 1, judge = [];
      while (num--) {
        const judgeEvent = player.judge();
        judgeEvent.judge2 = (result3) => result3.bool;
        judgeEvent.set("callback", async (event2) => {
          event2.getParent().orderingCards.remove(event2.card);
        });
        const result2 = await judgeEvent.forResult();
        if (!(result2 == null ? void 0 : result2.card)) {
          break;
        } else {
          judge.push(result2.card);
        }
      }
      const suits = player.getHistory("useCard").map((evt) => get.suit(evt.card)).unique();
      const cards = judge.filter((card) => suits.includes(get.suit(card, false)));
      if (cards.length) {
        if (_status.connectMode) {
          game.broadcastAll(() => {
            _status.noclearcountdown = true;
          });
        }
        const given_map = /* @__PURE__ */ new Map();
        let result2;
        while (cards.length) {
          if (cards.length > 1) {
            result2 = await player.chooseButtonTarget({
              createDialog: ["\u8C0F\u76F4\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C", cards],
              forced: true,
              selectButton: [1, Infinity],
              ai1(button) {
                if (ui.selected.buttons.length) {
                  return 0;
                }
                return get.buttonValue(button);
              },
              ai2(target) {
                var _a2, _b;
                const { player: player2, given_map: map } = get.event(), att = get.attitude(player2, target), card = (_b = (_a2 = ui.selected.buttons) == null ? void 0 : _a2[0]) == null ? void 0 : _b.link;
                if (!card) {
                  return 0;
                }
                if (get.value(card, player2, "raw") < 0) {
                  return Math.max(0.01, 100 - att);
                } else if (att > 0) {
                  const cards2 = map.has(target) ? map.get(target) : [];
                  return Math.max(0.1, att / Math.sqrt(1 + target.countCards("h") + cards2.length));
                } else {
                  return 0;
                }
              },
              given_map
            }).forResult();
          } else if (cards.length === 1) {
            result2 = await player.chooseTarget(`\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97${get.translation(cards)}`, true).set("ai", (target) => {
              const { player: player2, given_map: map, toGive: card } = get.event(), att = get.attitude(player2, target);
              if (!card) {
                return 0;
              }
              if (get.value(card, player2, "raw") < 0) {
                return Math.max(0.01, 100 - att);
              } else if (att > 0) {
                const cards2 = map.has(target) ? map.get(target) : [];
                return Math.max(0.1, att / Math.sqrt(1 + target.countCards("h") + cards2.length));
              } else {
                return 0;
              }
            }).set("given_map", given_map).set("toGive", cards[0]).forResult();
            result2.links = cards.slice(0);
          } else {
            break;
          }
          if (result2.bool) {
            const {
              links: toGive,
              targets: [target]
            } = result2;
            cards.removeArray(toGive);
            const given = ((_a = given_map.get(target)) != null ? _a : []).concat(toGive);
            given_map.set(target, given);
            if (!cards.length) {
              break;
            }
          }
        }
        if (_status.connectMode) {
          game.broadcastAll(() => {
            delete _status.noclearcountdown;
            game.stopCountChoose();
          });
        }
        const gain_list = Array.from(given_map.entries());
        for (const info of gain_list) {
          player.line(info[0], "green");
          game.log(info[0], "\u83B7\u5F97\u4E86", info[1]);
        }
        await game.loseAsync({
          gain_list,
          giver: player,
          animate: "gain2"
        }).setContent("gaincardMultiple");
      }
      if (judge.some((card) => !suits.includes(get.suit(card, false)))) {
        await player.damage("nosource", "thunder");
      }
    },
    ai: { combo: "clanqieyi" }
  },
  clanquhuo: {
    audio: 2,
    clanSkill: true,
    audioname: ["clan_yangci", "clan_yangxiu", "clan_yangbiao", "clan_yangzhong"],
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      var _a, _b;
      const evt = event.getl(player);
      if (!((_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.length)) {
        return false;
      }
      const hs = evt.hs;
      if (!hs.some((card) => get.type(card) == "equip" || get.name(card) == "jiu")) {
        return false;
      }
      if (event.name.indexOf("lose") == 0) {
        if (event.type === "discard") {
          return false;
        }
        if (["useCard", "respond"].includes((_b = event.getParent()) == null ? void 0 : _b.name)) {
          return false;
        }
      }
      const history = player.getHistory("lose", (evtx) => {
        if (evtx.type == "discard") {
          return false;
        }
        const evt2 = evtx.relatedEvent || evtx.getParent();
        if (["useCard", "respond"].includes(evt2 == null ? void 0 : evt2.name)) {
          return false;
        }
        return evtx == null ? void 0 : evtx.hs.some((card) => get.type(card) == "equip" || get.name(card) == "jiu");
      }).map((evtx) => event.name == "lose" ? evtx : evtx.getParent());
      return history.indexOf(event) == 0 && game.hasPlayer((target) => {
        return target.isDamaged() && (target.hasClan("\u5F18\u519C\u6768\u6C0F") || target == player);
      });
    },
    async cost(event, trigger, player) {
      const targets = game.filterPlayer((target) => {
        return target.isDamaged() && (target.hasClan("\u5F18\u519C\u6768\u6C0F") || target == player);
      });
      if (!targets.length) {
        return;
      }
      if (targets.length == 1) {
        const result = await player.chooseBool(get.prompt2(event.skill, targets)).set("ai", () => {
          return get.attitude(get.player(), get.event().target) > 0;
        }).set("target", targets[0]).forResult();
        if (result.bool) {
          event.result = {
            bool: true,
            targets
          };
        }
      } else {
        event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
          return target.isDamaged() && (target.hasClan("\u5F18\u519C\u6768\u6C0F") || target == player2);
        }).set("ai", (target) => {
          return get.recoverEffect(target, get.player());
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.recover();
    }
  },
  //族吴懿
  clangaojin: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      return player.getHistory("useCard", (evt) => evt.card).indexOf(event) == player.getHandcardLimit() - 1;
    },
    async content(event, trigger, player) {
      var _a;
      player.addTempSkill(event.name + "_effect");
      const result = await player.chooseButton([
        `\u9AD8\u52B2\uFF1A\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591A\u4E24\u9879`,
        [
          [
            [0, "\u624B\u724C\u4E0A\u9650-1"],
            [1, `\u6478${player.getHp()}\u5F20\u724C`],
            [2, `\u624B\u724C\u4E0A\u9650+1`]
          ],
          "tdnodes"
        ]
      ]).set("selectButton", [1, 2]).set("ai", (button) => {
        if (button.link == 1) {
          return get.player().getHp();
        }
        return 0;
      }).forResult();
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        const links = result.links;
        if (links.includes(0)) {
          lib.skill.chenliuwushi.change(player, -1);
        }
        if (links.includes(1)) {
          await player.draw(player.getHp());
        }
        if (links.includes(2)) {
          lib.skill.chenliuwushi.change(player, 1);
        }
        if (links.length > 1 && Math.abs(links[0] - links[1]) == 1) {
          await player.chooseToDiscard("he", player.getHandcardLimit(), true);
        }
      }
    },
    subSkill: {
      effect: {
        mod: {
          cardUsable: () => Infinity,
          targetInRange: () => true
        },
        trigger: {
          player: "useCard1"
        },
        forced: true,
        charlotte: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          const { name: skillName } = event;
          player.removeSkill(skillName);
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card;
            const name = trigger.card.name;
            if (typeof stat[name] === "number") {
              stat[name]--;
            }
          }
        },
        mark: true,
        intro: {
          content: "\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236"
        }
      }
    }
  },
  //距离变化后神将
  old_clangaojin: {
    audio: 2,
    updateDistanceMap() {
      const obj = {};
      for (const i of game.players) {
        if (!obj[i.playerid]) {
          obj[i.playerid] = {};
        }
        for (const j of game.players) {
          obj[i.playerid][j.playerid] = get.distance(i, j);
        }
      }
      _status.playerDistanceMap = obj;
    },
    hasDistanceChanged(player) {
      const map = _status.playerDistanceMap;
      if (!map) {
        lib.skill.old_clangaojin.updateDistanceMap();
      }
      let bool = false;
      for (const i of game.players) {
        if (map[player.playerid][i.playerid] != get.distance(player, i)) {
          bool = true;
        }
      }
      lib.skill.old_clangaojin.updateDistanceMap();
      return bool;
    },
    init: () => lib.skill.old_clangaojin.updateDistanceMap(),
    trigger: {
      global: ["logSkill", "useSkillAfter", "dieAfter", "changeHp", "equipAfter", "changeSkillsAfter"]
    },
    forced: true,
    filter(event, player) {
      return lib.skill.old_clangaojin.hasDistanceChanged(player);
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    group: "old_clangaojin_buff",
    subSkill: {
      buff: {
        audio: "old_clangaojin",
        trigger: {
          global: ["phaseBefore", "roundStart"],
          player: ["enterGame"]
        },
        filter(event, player, name) {
          return event.name != "phase" || game.phaseNumber == 0;
        },
        forced: true,
        async content(event, trigger, player) {
          player.addMark(event.name, player.getHandcardLimit(), false);
        },
        mod: {
          globalFrom(from, to, current) {
            return current - from.countMark("old_clangaojin_buff");
          }
        },
        intro: {
          content: "\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-#"
        }
      }
    }
  },
  clanpoxi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(_, player, target) {
      if (!target.countDiscardableCards(player, "he")) {
        return false;
      }
      return get.distance(player, target) <= 1;
    },
    mod: {
      globalFrom(from, to, current) {
        return current + from.countMark("clanpoxi");
      }
    },
    intro: {
      content: "\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB+#"
    },
    async content(event, trigger, player) {
      const { target } = event;
      const { cards } = await player.discardPlayerCard(target, true).set("ai", function(button) {
        if (!["basic", "equip"].includes(get.type(button.link))) {
          return 0;
        }
        return Math.random();
      }).forResult();
      if (["basic", "equip"].includes(get.type(cards == null ? void 0 : cards[0]))) {
        await player.chooseUseTarget({ name: "sha", isCard: true }, cards);
      }
    },
    group: ["clanpoxi_directHit", "clanpoxi_check"],
    subSkill: {
      directHit: {
        direct: true,
        trigger: {
          player: "useCard"
        },
        filter(event, player) {
          return event.getParent(2).name == "clanpoxi";
        },
        async content(event, trigger, player) {
          const { bool } = await player.chooseBool("\u7834\u88AD\uFF1A\u662F\u5426\u4EE4\u6B64\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\uFF1F").forResult();
          if (bool) {
            trigger.directHit.addArray(trigger.targets);
          }
        }
      },
      check: {
        silent: true,
        trigger: {
          source: "damageSource"
        },
        filter(event, player) {
          return event.getParent(4).name == "clanpoxi";
        },
        async content(event, trigger, player) {
          player.addMark("clanpoxi", 1, false);
        }
      }
    },
    ai: {
      order: 7,
      result: {
        player: 2,
        target: -1
      }
    }
  },
  //族王沈
  clananran: {
    audio: 2,
    trigger: { player: ["phaseUseBegin", "damageEnd"] },
    async cost(event, trigger, player) {
      var _a;
      const count = Math.min(4, player.countMark("clananran_used") + 1);
      const result = await player.chooseButton([
        get.prompt2(event.skill),
        [
          [
            ["draw", `\u6478${get.cnNumber(count)}\u5F20\u724C`],
            ["asyncDraw", `\u4EE4\u81F3\u591A${get.cnNumber(count)}\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C`]
          ],
          "textbutton"
        ]
      ]).set("ai", (button) => {
        const player2 = get.player(), count2 = Math.min(4, player2.countMark("clananran_used") + 1);
        if (button.link === "draw") {
          return get.effect(player2, { name: "draw" }, player2, player2) * count2;
        }
        return game.filterPlayer((target) => get.effect(target, { name: "draw" }, player2, player2) > 0).sort((a, b) => {
          return get.effect(b, { name: "draw" }, player2, player2) - get.effect(a, { name: "draw" }, player2, player2);
        }).slice(0, count2).reduce((sum, target) => sum + get.effect(target, { name: "draw" }, player2, player2), 0);
      }).forResult();
      event.result = {
        bool: result.bool,
        cost_data: (_a = result.links) == null ? void 0 : _a[0]
      };
    },
    async content(event, trigger, player) {
      var _a;
      const tag = "clananran_tag", mark = "clananran_used";
      player.addSkill(mark);
      if (player.countMark(mark) < 4) {
        player.addMark(mark, 1, false);
      }
      const count = player.countMark(mark);
      const { cost_data } = event, map = { player: "useCard1", global: "phaseAfter" };
      if (cost_data == "draw") {
        player.addTempSkill(tag, map);
        await player.draw(count).set("gaintag", [tag]);
      } else {
        const result = await player.chooseTarget(`\u5CB8\u7136\uFF1A\u4EE4\u81F3\u591A${get.cnNumber(count)}\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C`, [1, count], true).forResult();
        if ((_a = result.targets) == null ? void 0 : _a.length) {
          for (const i of result.targets.sortBySeat()) {
            i.addTempSkill(tag, map);
            await i.draw("nodelay").set("gaintag", [tag]);
          }
          await game.delayx();
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5F53\u524D\u3010\u5CB8\u7136\u3011X\u4E3A#" }
      },
      tag: {
        charlotte: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        mod: {
          cardEnabled(card) {
            if ([card].concat(card.cards || []).some((c) => get.itemtype(c) === "card" && c.hasGaintag("clananran_tag"))) {
              return false;
            }
          },
          cardSavable(card) {
            if ([card].concat(card.cards || []).some((c) => get.itemtype(c) === "card" && c.hasGaintag("clananran_tag"))) {
              return false;
            }
          }
        }
      }
    }
  },
  clangaobian: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      var _a;
      if (event.player == player) {
        return false;
      }
      const targets = game.filterPlayer2((target) => target.hasHistory("damage"));
      return targets.length == 1 && ((_a = targets[0]) == null ? void 0 : _a.isIn());
    },
    forced: true,
    logTarget(event, player) {
      return game.findPlayer2((target) => target.hasHistory("damage"));
    },
    async content(event, trigger, player) {
      var _a;
      const target = game.findPlayer2((target2) => target2.hasHistory("damage"));
      const discarded = _status.discarded.filter((c) => c.name == "sha");
      const bool = discarded.some((c) => target.hasUseTarget(c));
      const result = bool ? await target.chooseButton(
        [
          "\u544A\u53D8\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
          [
            [
              ["sha", "\u4F7F\u7528\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u4E00\u5F20\u3010\u6740\u3011"],
              ["loseHp", "\u5931\u53BB1\u70B9\u4F53\u529B"]
            ],
            "textbutton"
          ]
        ],
        true
      ).set(
        "discarded",
        discarded.filter((c) => target.hasUseTarget(c))
      ).set("ai", (button) => {
        const { player: player2, discarded: cards } = get.event();
        return {
          sha: Math.max(...cards.map((card) => player2.getUseValue(card))),
          loseHp: get.effect(player2, { name: "losehp" }, player2, player2)
        }[button.link];
      }).forResult() : { bool: true, links: ["loseHp"] };
      if (result.links[0] == "sha") {
        const result2 = await target.chooseCardButton("\u544A\u53D8\uFF1A\u8BF7\u9009\u62E9\u5176\u4E2D\u4E00\u5F20\u3010\u6740\u3011\u4F7F\u7528", discarded, true).set("filterButton", (button) => {
          return get.player().hasUseTarget(button.link);
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
          await target.chooseUseTarget(result2.links[0], true, false);
        }
      } else {
        await target.loseHp();
      }
    }
  },
  // 族王昶
  clankaiji: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (!event.clankaiji_enabledTargets) {
        return false;
      }
      return game.hasPlayer((current) => get.info("clankaiji").filterTarget(null, player, current));
    },
    onChooseToUse(event) {
      if (game.online || event.type !== "phase") {
        return;
      }
      const player = event.player;
      const chosen = player.getRoundHistory("useSkill", (evt) => evt.skill === "clankaiji").reduce((list, evt) => list.add(evt.targets[0]), []);
      event.set("clankaiji_enabledTargets", chosen);
    },
    filterTarget(card, player, target) {
      return !get.event().clankaiji_enabledTargets.includes(target) && player.countDiscardableCards(target, "h");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const { links: cards } = await target.discardPlayerCard(player, "h", true).set("ai", (button) => {
        const { player: player2, target: target2 } = get.event(), { link } = button;
        if (get.attitude(player2, target2) > 0) {
          if (target2.hasUseTarget(link)) {
            return 10;
          }
          return 6 - get.value(link);
        }
        if (player2.hasSkillTag("viewHandcard", null, target2, true)) {
          if (!target2.hasUseTarget(link)) {
            return 10;
          }
          return get.value(link);
        }
        if (get.is.shownCard(link) && !target2.hasUseTarget(link)) {
          return 10;
        }
        return 1;
      }).forResult();
      if (!cards || !cards.someInD("d")) {
        return;
      }
      const card = cards.filterInD("d");
      await game.delayx();
      const { bool } = await player.chooseUseTarget(`\u4F60\u53EF\u4EE5\u4F7F\u7528${get.translation(card)}\u7136\u540E\u6478\u4E00\u5F20\u724C`, card, false).forResult();
      if (bool) {
        await player.draw();
      }
    },
    ai: {
      order: 3,
      result: {
        player(player, target) {
          if (!player.hasCard((card) => player.hasUseTarget(card, void 0, true), "h")) {
            return -1;
          }
          if (player == target || get.attitude(player, target) > 0) {
            return 1;
          }
          if (player.countCards("h", (card) => player.hasUseTarget(card, void 0, true)) >= player.countCards("h", (card) => !player.hasUseTarget(card, void 0, true))) {
            return -0.5 + Math.random();
          }
          return -1;
        }
      }
    }
  },
  //族钟繇
  clanchengqi: {
    getUsed: (player) => player.getHistory("useCard", (evt) => ["basic", "trick"].includes(get.type(evt.card, null, false))).map((evt) => get.name(evt.card)).toUniqued(),
    hiddenCard(player, name) {
      if (get.type(name) != "basic" && get.type(name) != "trick") {
        return false;
      }
      if (get.info("clanchengqi").getUsed(player).includes(name)) {
        return false;
      }
      return player.countCards("hs") > 1 && lib.inpile.includes(name);
    },
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      if (player.countCards("hs") < 2) {
        return false;
      }
      return get.inpileVCardList((info) => {
        const name = info[2];
        if (get.type(name) != "basic" && get.type(name) != "trick") {
          return false;
        }
        return !(event.clanchengqi || []).includes(name);
      }).some((card) => event.filterCard(get.autoViewAs({ name: card[2], nature: card[3] }, "unsure"), player, event));
    },
    onChooseToUse(event) {
      if (!game.online && !event.clanchengqi) {
        const player = event.player;
        event.set("clanchengqi", get.info("clanchengqi").getUsed(player));
      }
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          const name = info[2];
          if (get.type(name) != "basic" && get.type(name) != "trick") {
            return false;
          }
          return !(event.clanchengqi || []).includes(name);
        }).filter((card) => event.filterCard(get.autoViewAs({ name: card[2], nature: card[3] }, "unsure"), player, event));
        return ui.create.dialog("\u627F\u542F", [list, "vcard"]);
      },
      check(button) {
        if (get.event().getParent().type != "phase") {
          return 1;
        }
        return get.event().player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          audio: "clanchengqi",
          filterCard: true,
          complexCard: true,
          selectCard: [2, Infinity],
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          filterOk() {
            return (ui.selected.cards || []).reduce((sum, card) => {
              return sum + get.cardNameLength(card);
            }, 0) >= get.cardNameLength(lib.skill.clanchengqi_backup.viewAs.name);
          },
          ai1(card) {
            const player2 = get.event().player;
            const name = lib.skill.clanchengqi_backup.viewAs.name;
            if (ui.selected.cards.length > 1 || card.name == name) {
              return 0;
            }
            if (ui.selected.cards.length && game.hasPlayer((target) => {
              return get.effect(target, { name: "draw" }, player2, player2) > 0;
            })) {
              if (get.cardNameLength(name) <= get.cardNameLength(card) + get.cardNameLength(ui.selected.cards[0])) {
                return 10 / (get.value(card) || 0.5);
              }
            }
            return 1 / (get.value(card) || 0.5);
          },
          position: "hs",
          async precontent(event, trigger, player2) {
            player2.addTempSkill("clanchengqi_effect");
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u81F3\u5C11\u4E24\u5F20\u624B\u724C\u5F53\u4F5C" + get.translation(links[0][3] || "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    ai: {
      order(item, player) {
        if (player && get.event().type == "phase") {
          let list = get.inpileVCardList((info) => {
            const name = info[2];
            if (get.type(name) != "basic" && get.type(name) != "trick") {
              return false;
            }
            return !get.info("clanchengqi").getUsed(player).includes(name);
          }).map((card) => {
            return { name: card[2], nature: card[3] };
          }).filter((card) => player.getUseValue(card, true, true) > 0);
          if (!list.length) {
            return 0;
          }
          list.sort((a, b) => (player.getUseValue(b, true, true) || 0) - (player.getUseValue(a, true, true) || 0));
          return get.order(list[0], player) * 0.99;
        }
        return 1e-3;
      },
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg == "respond") {
          return false;
        }
        const name = tag == "respondSha" ? "sha" : "shan";
        return get.info("clanchengqi").hiddenCard(player, name);
      },
      result: {
        player(player) {
          var _a;
          if ((_a = _status.event) == null ? void 0 : _a.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      backup: { audio: "clanchengqi" },
      effect: {
        charlotte: true,
        trigger: { player: "useCard" },
        filter(event, player) {
          return event.skill == "clanchengqi_backup" && get.cardNameLength(event.card) == (event.cards || []).reduce((sum, card) => {
            return sum + get.cardNameLength(card);
          }, 0);
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget("\u627F\u542F\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF1F").set("ai", (target) => {
            const player2 = get.event().player;
            return get.effect(target, { name: "draw" }, player2, player2);
          }).forResult();
        },
        popup: false,
        async content(event, trigger, player) {
          player.line(event.targets);
          event.targets[0].draw();
        }
      }
    }
  },
  clanjieli: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        return target.countCards("h");
      });
    },
    async cost(event, trigger, player) {
      const num = player.getHistory("useCard").length > 0 ? Math.max(...player.getHistory("useCard").map((history) => get.cardNameLength(history.card))) : 0;
      const str = num > 0 ? "\u5E76\u89C2\u770B\u724C\u5806\u9876" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4EA4\u6362\u5176\u4E2D\u4EFB\u610F\u5F20\u724C" : "";
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u89C2\u770B\u4E00\u540D\u89D2\u8272\u7684\u724C\u540D\u5B57\u6570\u6700\u591A\u7684\u624B\u724C" + str, (card, player2, target) => {
        return target.countCards("h");
      }).set("ai", (target) => {
        const player2 = get.event().player;
        const num2 = Math.max(...target.getCards("h").map((card) => get.cardNameLength(card)));
        return num2 + 1e-4 * get.attitude(player2, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const num = player.getHistory("useCard").length > 0 ? Math.max(...player.getHistory("useCard").map((history) => get.cardNameLength(history.card))) : 0;
      const limit = Math.max(...target.getCards("h").map((card) => get.cardNameLength(card)));
      const cards = target.getCards("h", (card) => get.cardNameLength(card) == limit);
      if (num > 0) {
        const topCards = get.cards(num);
        await game.cardsGotoOrdering(topCards);
        const result = await player.chooseToMove("\u8BEB\u5389\uFF1A\u4EA4\u6362\u5176\u4E2D\u4EFB\u610F\u5F20\u724C").set("list", [
          [get.translation(target) + "\u724C\u540D\u5B57\u6570\u6700\u591A\u7684\u624B\u724C", cards, "dcsushou_tag"],
          ["\u724C\u5806\u9876", topCards]
        ]).set("filterMove", (from, to) => {
          return typeof to != "number";
        }).set("filterOk", (moved) => {
          return moved[1].some((card) => get.owner(card));
        }).set("processAI", (list) => {
          const num2 = Math.min(list[0][1].length, list[1][1].length);
          const player2 = get.event().player, target2 = get.event().getParent().targets[0];
          const sgn = get.sgn(get.sgn(get.attitude(player2, target2)) - 0.5);
          const cards1 = list[0][1].slice().sort((a, b) => get.value(a, "raw") * sgn - get.value(b, "raw") * sgn);
          const cards2 = list[1][1].slice().sort((a, b) => get.value(b, "raw") * sgn - get.value(a, "raw") * sgn);
          return [cards1.slice().addArray(cards2.slice(0, num2)), cards2.slice().addArray(cards1.slice(0, num2))];
        }).forResult();
        if (result.bool) {
          const lose = result.moved[1].slice();
          const gain = result.moved[0].slice().filter((i) => !get.owner(i));
          if (lose.some((i) => get.owner(i))) {
            await game.cardsGotoOrdering(lose.filter((i) => get.owner(i)));
          }
          await game.cardsGotoPile(lose.reverse(), "insert");
          game.updateRoundNumber();
          if (gain.length) {
            await target.gain(gain, "draw");
          }
        } else {
          await game.cardsGotoPile(topCards.slice().reverse(), "insert");
          game.updateRoundNumber();
        }
      } else {
        const content = ['###\u8BEB\u5389###<div class="text center">' + get.translation(target) + "\u724C\u540D\u5B57\u6570\u6700\u591A\u7684\u624B\u724C</div>", cards];
        await player.chooseControl("ok").set("dialog", content);
      }
    }
  },
  //族王明山
  clantanque: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    usable: 1,
    filter(event, player) {
      const evt = lib.skill.dcjianying.getLastUsed(player, event);
      if (!evt || !evt.card) {
        return false;
      }
      const curCard = event.card, prevCard = evt.card;
      const curNum = get.number(curCard), prevNum = get.number(prevCard);
      if (typeof curNum != "number" || typeof prevNum != "number") {
        return false;
      }
      const delNum = Math.abs(curNum - prevNum);
      if (delNum === 0) {
        return false;
      }
      return game.hasPlayer((current) => {
        return current.getHp() === delNum || current.countCards("h") == delNum;
      });
    },
    locked: false,
    async cost(event, trigger, player) {
      const evt = lib.skill.dcjianying.getLastUsed(player, trigger);
      const curCard = trigger.card, prevCard = evt.card;
      const curNum = get.number(curCard), prevNum = get.number(prevCard);
      const delNum = Math.abs(curNum - prevNum);
      event.result = await player.chooseTarget(get.prompt(event.skill), `\u5BF9\u4E00\u540D\u4F53\u529B\u503C\u6216\u624B\u724C\u6570\u4E3A${delNum}\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3`, (card, player2, target) => {
        return target.getHp() === get.event().delNum || target.countCards("h") == get.event().delNum;
      }).set("delNum", delNum).set("ai", (target) => {
        return get.damageEffect(target, get.player(), get.player());
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.damage();
      await game.delayx();
    },
    mod: {
      aiOrder(player, card, num) {
        if (typeof card != "object") {
          return;
        }
        const evt = lib.skill.dcjianying.getLastUsed(player);
        if (!evt || !evt.card) {
          return;
        }
        const curNum = get.number(card), prevNum = get.number(evt.card);
        if (typeof curNum != "number" || typeof prevNum != "number") {
          return;
        }
        const pairs = game.filterPlayer().map((current) => {
          return [current.getHp(), get.damageEffect(current, player, player)];
        }).filter((pair) => pair[1] > 0);
        if (!pairs.length) {
          return;
        }
        const delNum = Math.abs(curNum - prevNum);
        for (const [hp, eff] of pairs) {
          if (hp != delNum) {
            continue;
          }
          return num + 10 + pairs.filter((pair) => pair[0] === hp).sort((a, b) => b[1] - a[1])[0][1] / 20;
        }
      }
    },
    group: "clantanque_mark",
    init(player) {
      var history = player.getAllHistory("useCard");
      if (history.length) {
        var trigger = history[history.length - 1];
        if (typeof get.number(trigger.card, player) != "number") {
          return;
        }
        player.storage.clantanque_mark = trigger.card;
        player.markSkill("clantanque_mark");
      }
    },
    onremove(player) {
      player.unmarkSkill("clantanque_mark");
      delete player.storage.clantanque_mark;
    },
    subSkill: {
      mark: {
        charlotte: true,
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          if (typeof get.number(trigger.card, player) != "number") {
            player.unmarkSkill("clantanque_mark");
          } else {
            player.storage.clantanque_mark = trigger.card;
            player.markSkill("clantanque_mark");
          }
        },
        intro: {
          markcount(card, player) {
            return get.strNumber(get.number(card, player));
          },
          content(card, player) {
            return "\u4E0A\u4E00\u5F20\u724C\u7684\u70B9\u6570\uFF1A" + get.strNumber(get.number(card, player));
          }
        }
      }
    }
  },
  clanshengmo: {
    audio: 2,
    enable: "chooseToUse",
    round: 1,
    hiddenCard(player, name) {
      if (get.type(name) != "basic") {
        return false;
      }
      if (!player.getStorage("clanshengmo").includes(name) && (get.event().clanshengmo_cards || []).length > 0) {
        return true;
      }
    },
    filter(event, player) {
      if (event.responded) {
        return false;
      }
      const names = lib.inpile.filter((name) => get.type(name) == "basic"), cards = get.event().clanshengmo_cards || [];
      return cards.length > 0 && cards.some((card) => !player.getStorage("clanshengmo_num").includes(get.number(card, false))) && names.some((name) => {
        return event.filterCard({ name, isCard: true }, player, event);
      });
    },
    onChooseToUse(event) {
      if (game.online) {
        return;
      }
      if (!event.clanshengmo_cards) {
        let cards = [];
        game.checkGlobalHistory("cardMove", (evt) => {
          if (evt.name != "cardsDiscard" && (evt.name != "lose" || evt.position != ui.discardPile)) {
            return;
          }
          cards.addArray(evt.cards.filter((card) => get.position(card, true) == "d"));
        });
        event.set("clanshengmo_cards", cards);
      }
    },
    async content(event, trigger, player) {
      const evt = event.getParent(2);
      const names = lib.inpile.filter((name) => get.type(name) == "basic" && !player.getStorage("clanshengmo").includes(name)), cards = evt.clanshengmo_cards.sort((a, b) => get.number(a, false) - get.number(b, false)), canChoose = cards.filter((card) => !player.getStorage("clanshengmo_num").includes(get.number(card, false)));
      const { links } = await player.chooseButton(["\u5269\u58A8\uFF1A\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C", cards], true).set("filterButton", (button) => {
        return get.event().canChoose.includes(button.link);
      }).set("canChoose", canChoose).set("ai", (button) => {
        return get.value(button.link);
      }).forResult();
      if (links == null ? void 0 : links.length) {
        await player.gain(links, "gain2");
        player.addSkill("clanshengmo_num");
        player.markAuto("clanshengmo_num", links.map((card) => get.number(card, false)).toUniqued());
        const numbers = cards.map((card) => get.number(card, false)).unique();
        const [min, max] = [Math.min(...numbers), Math.max(...numbers)], num = get.number(links[0], false);
        if (num > min && num < max) {
          const list = [];
          for (const name of names) {
            const card = { name, isCard: true };
            if (evt.filterCard(card, player, evt)) {
              list.push(["\u57FA\u672C", "", name]);
            }
            if (name == "sha") {
              for (const nature of lib.inpile_nature) {
                card.nature = nature;
                if (evt.filterCard(card, player, evt)) {
                  list.push(["\u57FA\u672C", "", name, nature]);
                }
              }
            }
          }
          if (list.length) {
            const { links: links2 } = await player.chooseButton(["\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u672A\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u57FA\u672C\u724C", [list, "vcard"]], true).set("ai", (button) => {
              return get.player().getUseValue(button.link) + 1;
            }).forResult();
            const name = links2[0][2], nature = links2[0][3];
            game.broadcastAll(
              (name2, nature2) => {
                lib.skill.clanshengmo_backup.viewAs = {
                  name: name2,
                  nature: nature2,
                  isCard: true
                };
                lib.skill.clanshengmo_backup.prompt = `\u9009\u62E9${get.translation(nature2)}\u3010${get.translation(name2)}\u3011\u7684\u76EE\u6807`;
              },
              name,
              nature
            );
            evt.set("_backupevent", "clanshengmo_backup");
            evt.backup("clanshengmo_backup");
            evt.set("openskilldialog", `\u9009\u62E9${get.translation(nature)}\u3010${get.translation(name)}\u3011\u7684\u76EE\u6807`);
            evt.set("norestore", true);
            evt.set("custom", {
              add: {},
              replace: { window() {
              } }
            });
          }
        }
      }
      evt.goto(0);
    },
    marktext: "\u58A8",
    intro: {
      content: "\u5DF2\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7$"
    },
    subSkill: {
      num: {
        charlotte: true,
        onremove: true,
        intro: {
          markcount(storage, player) {
            const numbers = Array.from({ length: 13 }, (_, i) => i + 1).removeArray(storage);
            return numbers.length;
          },
          content(storage, player) {
            const numbers = Array.from({ length: 13 }, (_, i) => i + 1).removeArray(storage);
            if (numbers.length) {
              return `\u5269\u4F59\u70B9\u6570\uFF1A${numbers.join("\u3001")}`;
            } else {
              return "\u65E0\u5269\u4F59\u70B9\u6570";
            }
          }
        }
      },
      backup: {
        async precontent(event, trigger, player) {
          event.result.card.storage.clanshengmo = true;
          player.markAuto("clanshengmo", event.result.card.name);
        },
        filterCard: () => false,
        selectCard: -1,
        log: false
      }
    },
    ai: {
      order: 3,
      result: {
        player(player) {
          if (get.event().dying) {
            return get.attitude(player, get.event().dying);
          }
          if (get.event().type != "phase") {
            return 1;
          }
          const names = lib.inpile.filter((name) => get.type(name) == "basic" && !player.getStorage("clanshengmo").includes(name));
          if (Array.isArray(names)) {
            return names.some((name) => {
              return player.getUseValue({ name }) > 0;
            });
          }
          return 0;
        }
      },
      tag: {
        recover: 1,
        save: 1
      }
    }
  },
  //族贝斯塔[doge]
  clanlilun: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCard((card) => get.info("clanlilun").filterCard(card, player), "he");
    },
    filterCard(card, player) {
      if (player.getStorage("clanlilun").includes(card.name)) {
        return false;
      }
      if (ui.selected.cards.length && ui.selected.cards[0].name != card.name) {
        return false;
      }
      const cards = player.getCards("he", (cardx) => player.canRecast(cardx));
      return cards.includes(card) && cards.filter((i) => i.name == card.name).length > 1;
    },
    selectCard: 2,
    position: "he",
    check(card) {
      const player = get.event().player;
      const value = function(card2, player2) {
        const num = player2.getUseValue(card2);
        return num > 0 ? num + 1 / (get.value(card2) || 0.5) + 7 : 7 - get.value(card2);
      };
      if (ui.selected.cards.length && value(card, player) < value(ui.selected.cards[0], player)) {
        return 20 - get.value(card);
      }
      return value(card, player);
    },
    complexCard: true,
    discard: false,
    lose: false,
    delay: 0,
    usable: 1,
    async content(event, trigger, player) {
      await player.recast(event.cards);
      if (!player.storage.clanlilun) {
        player.when({ global: "phaseAfter" }).step(async () => {
          player.unmarkSkill("clanlilun");
          delete player.storage.clanlilun;
        });
      }
      player.markAuto(
        "clanlilun",
        event.cards.slice().map((card) => card.name)
      );
      const cards = event.cards.filterInD("d");
      if (cards.some((card) => player.hasUseTarget(card))) {
        const { bool, links } = await player.chooseButton(["\u79BB\u8BBA\uFF1A\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u7684\u4E00\u5F20\u724C\uFF1F", cards]).set("filterButton", (button) => {
          return get.event().player.hasUseTarget(button.link);
        }).set("ai", (button) => {
          return get.event().player.getUseValue(button.link);
        }).forResult();
        if (bool) {
          const card = links[0];
          player.$gain2(card, false);
          await game.delayx();
          await player.chooseUseTarget(true, card, false);
        }
      }
    },
    onremove: true,
    intro: { content: "\u672C\u56DE\u5408\u5DF2\u91CD\u94F8\u8FC7$" },
    ai: {
      order(item, player) {
        let cards = player.getCards("h", (card) => get.info("clanlilun").filterCard(card, player) && player.getUseValue(card) > 0);
        cards = cards.filter((card) => cards.filter((i) => i.name == card.name).length > 1);
        if (!cards.length) {
          return 1;
        }
        cards.sort((a, b) => get.order(b) - get.order(a));
        return get.order(cards[0]) - 1e-3;
      },
      result: { player: 1 }
    }
  },
  clanjianji: {
    getBool(event, player) {
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      const targets = game.filterPlayer((target) => {
        return event.player.getPrevious() == target || event.player.getNext() == target;
      });
      const bool = !targets.some((target) => {
        return target.getHistory("useCard").length;
      });
      const goon = player.hasUseTarget(card) && !game.getGlobalHistory("useCard", (evt) => {
        var _a;
        return (_a = evt.targets) == null ? void 0 : _a.some((target) => targets.includes(target));
      }).length;
      return [bool, goon];
    },
    limited: true,
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      if (!event.player.isIn()) {
        return false;
      }
      const targets = game.filterPlayer((target) => {
        return event.player.getPrevious() == target || event.player.getNext() == target;
      });
      if (!targets.length) {
        return false;
      }
      const [bool, goon] = get.info("clanjianji").getBool(event, player);
      return bool || goon;
    },
    skillAnimation: true,
    animationColor: "watar",
    prompt2(event, player) {
      let str = "";
      const [bool, goon] = get.info("clanjianji").getBool(event, player);
      if (bool) {
        if (goon) {
          str += "\u4F60\u53EF\u4EE5";
        }
        str += "\u4E0E" + get.translation(get.translation(event.player)) + "\u5404\u6478\u4E00\u5F20\u724C";
      }
      if (goon) {
        if (bool) {
          str += "\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5";
        }
        str += "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011";
      }
      return str;
    },
    check(event, player) {
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      const [bool, goon] = get.info("clanjianji").getBool(event, player);
      if (player.hasSkill("clanzhongliu")) {
        return goon && player.hasValueTarget(card);
      }
      return bool && (get.attitude(player, event.player) > 0 || event.player.countCards("h") > player.countCards("h")) || goon && player.hasValueTarget(card);
    },
    logTarget: "player",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      const [boolx, goon] = get.info(event.name).getBool(trigger, player);
      if (boolx) {
        let draw = false;
        if (goon) {
          const result = await player.chooseBool("\u662F\u5426\u4E0E" + get.translation(trigger.player) + "\u5404\u6478\u4E00\u5F20\u724C\uFF1F").set("choice", get.attitude(player, trigger.player) > 0 || trigger.player.countCards("h") > player.countCards("h")).forResult();
          if (result == null ? void 0 : result.bool) {
            draw = true;
          }
        } else {
          draw = true;
        }
        if (draw) {
          await player.draw("nodelay");
          await trigger.player.draw();
        }
      }
      if (goon) {
        await player.chooseUseTarget(card, false, !boolx);
      }
    }
  },
  //族吴乔
  clanqiajue: {
    audio: 2,
    trigger: { player: "phaseDrawBegin" },
    filter(event, player) {
      return player.countCards("he", (card) => {
        if (_status.connectMode && get.position(card) == "h") {
          return true;
        }
        return get.color(card, player) == "black" && lib.filter.cardDiscardable(card, player);
      }) > 0;
    },
    direct: true,
    async content(event, trigger, player) {
      const { bool } = await player.chooseToDiscard((card, player2) => {
        return get.color(card, player2) == "black" && lib.filter.cardDiscardable(card, player2);
      }, "he").set("prompt", "\u5F53\u524D\u624B\u724C\u70B9\u6570\u548C\u4E3A" + player.getCards("h").reduce((sum, card) => sum + get.number(card), 0) + "\uFF0C" + get.prompt("clanqiajue")).set("prompt2", lib.translate.clanqiajue_info.slice(lib.translate.clanqiajue_info.indexOf("\u5F03\u7F6E")).slice(0, -1)).set("ai", (card) => {
        const player2 = get.event().player, goon = get.position(card) == "h";
        let num = player2.getCards("h").reduce((sum, card2) => sum + get.number(card2), 0);
        if (num - (goon ? get.number(card) : 0) > 30) {
          return 0;
        }
        return goon ? get.number(card) : 1 / (get.value(card) || 0.5);
      }).set("logSkill", "clanqiajue").forResult();
      if (bool) {
        player.when({
          player: ["phaseDrawEnd", "phaseDrawCancelled", "phaseUseSkipped"]
        }).filter((evt) => evt == trigger).step(async (event2, trigger2, player2) => {
          const cards = player2.getCards("h"), num = cards.reduce((sum, card) => sum + get.number(card), 0);
          if (cards.length) {
            player2.showCards(cards, get.translation(player2) + "\u3010\u8DD2\u5014\u3011\u5C55\u793A");
          }
          if (num > 30) {
            player2.popup("\u676F\u5177");
            lib.skill.chenliuwushi.change(player2, -2);
          } else {
            player2.popup("\u6D17\u5177");
            const evt = trigger2.getParent("phase", true, true);
            if (evt == null ? void 0 : evt.phaseList) {
              evt.phaseList.splice(evt.num + 1, 0, "phaseDraw|clanqiajue");
            }
          }
        });
      }
    }
  },
  //族荀攸
  clanbaichu: {
    derivation: "qice",
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      const storage = player.storage.clanbaichu || {};
      if (Object.values(storage).includes(event.card.name)) {
        return true;
      }
      const suit = get.suit(event.card);
      if (suit == "none") {
        return false;
      }
      if (!player.hasSkill("qice")) {
        return true;
      }
      const key = `${suit}+${get.type2(event.card)}`;
      return !(key in storage);
    },
    forced: true,
    async content(event, trigger, player) {
      var _a, _b, _c;
      const storage = player.storage.clanbaichu || {}, suit = get.suit(trigger.card);
      if (suit != "none") {
        const key = `${suit}+${get.type2(trigger.card)}`;
        if (key in storage) {
          if (!player.hasSkill("qice", null, false, false)) {
            await player.addTempSkills("qice", "roundStart");
          }
        } else {
          const list = lib.inpile.filter((name) => get.type(name) == "trick");
          list.removeArray(Object.values(storage));
          if (list.length) {
            const dialog = ["\u767E\u51FA\uFF1A\u9009\u62E9\u8BB0\u5F55\u4E00\u79CD\u666E\u901A\u9526\u56CA\u724C", [list, "vcard"]];
            const result = await player.chooseButton(dialog, true).set("ai", function(button) {
              const player2 = get.player(), name = button.link[2];
              if (name == get.event().getTrigger().card.name) {
                return 1919810;
              }
              if (name == "wuxie") {
                return 114514;
              }
              return get.effect(player2, { name }, player2, player2) * (1 + player2.countCards("hs", name));
            }).forResult();
            if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
              const key2 = `${get.suit(trigger.card)}+${get.type2(trigger.card)}`, name = result.links[0][2];
              (_c = (_b = player.storage).clanbaichu) != null ? _c : _b.clanbaichu = {};
              player.storage.clanbaichu[key2] = name;
              player.markSkill("clanbaichu");
              game.log(player, "\u8BB0\u5F55\u4E86", "#y" + get.translation(name));
              await event.trigger("clanbaichu");
              await game.delayx();
            }
          }
        }
      }
      if (Object.values(player.getStorage("clanbaichu")).includes(trigger.card.name)) {
        await player.chooseDrawRecover(true);
      }
    },
    mark: true,
    intro: {
      markcount(storage = {}) {
        if (!storage) {
          return 0;
        }
        return Object.keys(storage).length;
      },
      mark(dialog, storage = {}) {
        if (!storage) {
          return "\u5F53\u524D\u6682\u65E0\u8BB0\u5F55";
        }
        const addNewRow = lib.element.dialog.addNewRow.bind(dialog);
        dialog.css({ width: "50%" });
        if (get.is.phoneLayout()) {
          dialog.classList.add("fullheight");
        }
        let types = ["basic", "trick", "equip"].concat(Object.keys(storage).map((list) => list.split("+")[1])).toUniqued();
        let suits = lib.suit.slice().reverse().concat(Object.keys(storage).map((list) => list.split("+")[0])).toUniqued();
        addNewRow(
          ...["\u82B1\u8272"].concat(types.map((i) => get.translation(i))).map((type) => {
            return { item: type, ratio: type == "\u82B1\u8272" ? 1 : 2 };
          })
        );
        for (const suit of suits) {
          let list = [{ item: get.translation(suit), ratio: 1 }];
          for (const type of types) {
            list.add({
              item: ((suit2, type2, storage2) => {
                if (storage2[suit2 + "+" + type2]) {
                  return get.translation(storage2[suit2 + "+" + type2]);
                }
                return null;
              })(suit, type, storage),
              ratio: 2
            });
          }
          addNewRow(...list);
        }
      }
    },
    init(player, skill) {
      player.addSkill(skill + "_count");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_count");
    },
    subSkill: {
      count: {
        charlotte: true,
        init(player) {
          const storage = player.storage.clanbaichu || {};
          const cards_old = player.getCards("h", (card) => {
            const suit = get.suit(card, false);
            return (suit === "none" || `${suit}+${get.type2(card, false)}` in storage) && card.hasGaintag("clanbaichu_new");
          });
          if (cards_old.length) {
            player.removeGaintag("clanbaichu_new", cards_old);
          }
          const cards_new = player.getCards("h", (card) => {
            const suit = get.suit(card, false);
            return suit !== "none" && !(`${suit}+${get.type2(card, false)}` in storage) && !card.hasGaintag("clanbaichu_new");
          });
          if (cards_new.length) {
            player.addGaintag(cards_new, "clanbaichu_new");
          }
          const cards_trick = player.getCards("h", (card) => Object.values(storage).includes(get.name(card, false)) && !card.hasGaintag("clanbaichu_trick"));
          if (cards_trick.length) {
            player.addGaintag(cards_trick, "clanbaichu_trick");
          }
        },
        onremove(player) {
          player.removeGaintag("clanbaichu_new");
          player.removeGaintag("clanbaichu_trick");
        },
        trigger: {
          player: ["gainEnd", "clanbaichu", "enterGame"],
          global: ["loseAsyncEnd", "gameDrawEnd", "phaseBefore"]
        },
        filter(event, player) {
          var _a, _b;
          if (["gain", "loseAsync"].includes(event.name) && !((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length)) {
            return false;
          }
          const storage = player.storage.clanbaichu || {};
          return player.hasCard((card) => {
            const suit = get.suit(card, false);
            const old = (suit === "none" || `${suit}+${get.type2(card, false)}` in storage) && card.hasGaintag("clanbaichu_new");
            const newx = suit !== "none" && !(`${suit}+${get.type2(card, false)}` in storage) && !card.hasGaintag("clanbaichu_new");
            const load = Object.values(storage).includes(get.name(card, false)) && !card.hasGaintag("clanbaichu_trick");
            return old || newx || load;
          }, "h");
        },
        silent: true,
        firstDo: true,
        async content(event, trigger, player) {
          var _a, _b;
          (_b = (_a = get.info(event.name)).init) == null ? void 0 : _b.call(_a, player);
        }
      },
      new: {},
      trick: {}
    }
  },
  //族王沦
  clanqiuxin: {
    audio: 2,
    enable: "phaseUse",
    filterTarget: lib.filter.notMe,
    usable: 1,
    async content(event, trigger, player) {
      const { target } = event;
      const str = get.translation(player);
      const result = await target.chooseControl().set("choiceList", [str + "\u4E0B\u6B21\u5BF9\u4F60\u4F7F\u7528\u3010\u6740\u3011\u540E\uFF0C\u5176\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4EFB\u610F\u666E\u901A\u9526\u56CA\u724C", str + "\u4E0B\u6B21\u5BF9\u4F60\u4F7F\u7528\u4EFB\u610F\u666E\u901A\u9526\u56CA\u724C\u540E\uFF0C\u5176\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u3010\u6740\u3011"]).set("ai", function() {
        const target2 = _status.event.player;
        const player2 = _status.event.target;
        let num1 = get.effect(target2, get.autoViewAs({ name: "sha" }, []), player2, player2);
        if (!player2.canUse(get.autoViewAs({ name: "sha" }, []), target2)) {
          num1 = 0;
        }
        let num2 = 0;
        for (const name of lib.inpile) {
          if (get.type(name) != "trick") {
            continue;
          }
          if (!player2.canUse(get.autoViewAs({ name }, []), target2)) {
            continue;
          }
          const eff = get.effect(target2, get.autoViewAs({ name }, []), player2, player2);
          if (num2 < eff) {
            num2 = eff;
          }
        }
        return num1 >= num2 ? 1 : 0;
      }).set("target", player).forResult();
      player.addSkill("clanqiuxin_effect");
      if (!player.getStorage("clanqiuxin_effect").some((list) => list[0] == target && list[1] == result.index)) {
        player.markAuto("clanqiuxin_effect", [[target, result.index]]);
      }
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          var cards = player.getCards("hs", (card) => {
            if (get.name(card, player) != "sha" && get.type(card, null, player) != "trick") {
              return false;
            }
            return player.hasValueTarget(card);
          });
          if (cards.some((card) => player.canUse(card, target) && get.effect(target, card, player, player) > 0)) {
            var att = get.attitude(player, target);
            if (att > 0) {
              return 9;
            }
            if (att < 0) {
              return -6;
            }
            return 0;
          } else {
            var att = get.attitude(player, target);
            if (att < 0) {
              return -3;
            }
            if (att > 0) {
              return 1;
            }
            return 2;
          }
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          content(storage, player) {
            var infos = [];
            for (var i = 0; i < storage.length; i++) {
              var list = storage[i];
              var strx = ["\u3010\u6740\u3011", "\u4EFB\u610F\u666E\u901A\u9526\u56CA\u724C"];
              if (list[1]) {
                strx.reverse();
              }
              infos.add("<li>\u5BF9" + get.translation(list[0]) + "\u4F7F\u7528" + strx[0] + "\u540E\uFF0C\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528" + strx[1]);
            }
            return infos.join("<br>");
          }
        },
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          if (!event.targets || !event.targets.length) {
            return false;
          }
          if (event.card.name == "sha") {
            return event.targets.some((target) => {
              return player.getStorage("clanqiuxin_effect").some((list) => list[0] == target && list[1] == 0);
            });
          }
          if (get.type(event.card) == "trick") {
            return event.targets.some((target) => {
              return player.getStorage("clanqiuxin_effect").some((list) => list[0] == target && list[1] == 1);
            });
          }
          return false;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a, _b;
          let matchedList;
          if (trigger.card.name == "sha") {
            matchedList = player.getStorage("clanqiuxin_effect").filter((item) => trigger.targets.includes(item[0]) && item[1] == 0);
          }
          if (get.type(trigger.card) == "trick") {
            matchedList = player.getStorage("clanqiuxin_effect").filter((item) => trigger.targets.includes(item[0]) && item[1] == 1);
          }
          player.unmarkAuto("clanqiuxin_effect", matchedList);
          const targets = matchedList.map((item) => item[0]);
          for (const target of targets) {
            event.target = target;
            const options = [];
            const nameFilter = trigger.card.name == "sha" ? (name) => get.type(name) == "trick" : (name) => name == "sha";
            for (const name of lib.inpile) {
              if (name != "sha" && get.type(name) != "trick") {
                continue;
              }
              if (!nameFilter(name)) {
                continue;
              }
              if (!player.canUse(get.autoViewAs({ name }, []), target)) {
                continue;
              }
              options.push([get.translation(get.type(name)), "", name]);
            }
            if (!options.length) {
              continue;
            }
            const result = await player.chooseButton({
              createDialog: ["\u6C42\u5FC3\uFF1A\u4F60\u53EF\u4EE5\u89C6\u4E3A\u5BF9" + get.translation(target) + "\u4F7F\u7528\u4E00\u5F20\u724C", [options, "vcard"]]
            }).set("ai", function(button) {
              const player2 = _status.event.player;
              const target2 = _status.event.target;
              return get.effect(
                target2,
                {
                  name: button.link[2],
                  nature: button.link[3]
                },
                player2,
                player2
              );
            }).set("target", target).forResult();
            if (result.bool) {
              const card = get.autoViewAs({
                name: (_a = result.links) == null ? void 0 : _a[0][2],
                nature: (_b = result.links) == null ? void 0 : _b[0][3]
              });
              await player.useCard({
                card,
                targets: [target],
                addCount: false
              });
            }
          }
          if (!player.getStorage("clanqiuxin_effect").length) {
            player.removeSkill("clanqiuxin_effect");
          }
        }
      }
    }
  },
  clanjianyuan: {
    inherit: "clanchenya",
    filter(event, player) {
      if (event.type != "player") {
        return false;
      }
      var skill = get.sourceSkillFor(event);
      var info = get.info(skill);
      if (info.charlotte) {
        return false;
      }
      var translation = get.skillInfoTranslation(skill, event.player);
      if (!translation) {
        return false;
      }
      var match = get.plainText(translation).match(/“?出牌阶段限一次/g);
      if (!match || match.every((value) => value != "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21") || !event.player.countCards("he")) {
        return false;
      }
      for (var phase of lib.phaseName) {
        var evt = event.getParent(phase);
        if (evt && evt.name == phase) {
          if (event.player.getHistory("useCard", (evtx) => evtx.getParent(phase) == evt).length) {
            return true;
          }
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      let num = 0;
      for (const phase of lib.phaseName) {
        const evt = trigger.getParent(phase);
        if (evt && evt.name == phase) {
          num += trigger.player.getHistory("useCard", (evtx) => evtx.getParent(phase) == evt).length;
        }
      }
      const result = await trigger.player.chooseCard("\u662F\u5426\u91CD\u94F8\u4EFB\u610F\u5F20\u724C\u540D\u5B57\u6570\u4E3A" + num + "\u7684\u724C\uFF1F", [1, Infinity], "he", (card, player2) => _status.event.cards.includes(card) && player2.canRecast(card), "allowChooseAll").set("ai", (card) => {
        const val = get.value(card);
        return 6 - val;
      }).set(
        "cards",
        trigger.player.getCards("he", (card) => {
          return get.cardNameLength(card) == num;
        })
      ).forResult();
      if (result.bool) {
        await trigger.player.recast(result.cards);
      }
    }
  },
  //族钟毓
  clanjiejian: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (!event.isFirstTarget || get.type(event.card) == "equip") {
        return false;
      }
      return get.cardNameLength(event.card) == player.getHistory("useCard").indexOf(event.getParent()) + 1;
    },
    direct: true,
    locked: false,
    async content(event, trigger, player) {
      const num = get.cardNameLength(trigger.card);
      const result = await player.chooseTarget(get.prompt("clanjiejian"), `\u4EE4\u4E00\u540D\u76EE\u6807\u89D2\u8272\u6478${get.cnNumber(num)}\u5F20\u724C`, (card, player2, target) => {
        return trigger.targets.includes(target);
      }).set("ai", (target) => get.attitude(player, target)).forResult();
      if (result.bool) {
        const [target] = result.targets;
        player.logSkill("clanjiejian", target);
        await target.draw(num);
      }
    },
    ai: {
      threaten: 3,
      effect: {
        player_use(card, player, target) {
          if (!target || typeof card !== "object" || player._clanjiejian_mod_temp || get.type(card) === "equip" || get.attitude(player, target) <= 0 || get.cardNameLength(card) !== player.getHistory("useCard").length + 1) {
            return;
          }
          let targets = [target], evt = _status.event.getParent("useCard");
          targets.addArray(ui.selected.targets);
          if (evt && evt.card == card) {
            targets.addArray(evt.targets);
          }
          return [1, 0.8 * get.cardNameLength(card) / targets.length];
        }
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (typeof card == "object" && get.type(card) !== "equip") {
          let cs = get.cardNameLength(card) - player.getHistory("useCard").length - 1;
          if (cs < 0) {
            return num;
          }
          if (cs > 0) {
            return num / 3;
          }
          player._clanjiejian_mod_temp = true;
          let bool = game.hasPlayer((target) => {
            if (get.attitude(player, target) <= 0 || !player.canUse(card, target, null, true)) {
              return false;
            }
            return get.effect(target, card, player, player) + get.effect(target, { name: "draw" }, player, player) > 0;
          });
          delete player._clanjiejian_mod_temp;
          if (bool) {
            return num + 15;
          }
        }
      }
    }
  },
  clanhuanghan: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      if (!event.card) {
        return false;
      }
      var num = get.cardNameLength(event.card);
      return typeof num == "number" && num > 0;
    },
    check(event, player) {
      let num = get.cardNameLength(event.card) - player.getDamagedHp();
      if (num >= 0) {
        return true;
      }
      if (num < -1) {
        return false;
      }
      if (player.hasSkill("clanbaozu", null, false, false) && player.awakenedSkills.includes("clanbaozu") && player.getHistory("useSkill", (evt) => {
        return evt.skill == "clanhuanghan";
      }).length) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      player.addTempSkill("clanhuanghan_used");
      player.addMark("clanhuanghan_used");
      const num = player.countMark("clanhuanghan_used");
      await player.draw(get.cardNameLength(trigger.card));
      if (player.isDamaged()) {
        await player.chooseToDiscard(player.getDamagedHp(), "he", true);
      }
      if (num > 1 && player.hasSkill("clanbaozu", null, false, false) && player.awakenedSkills.includes("clanbaozu")) {
        player.restoreSkill("clanbaozu");
        player.popup("\u4FDD\u65CF");
        game.log(player, "\u6062\u590D\u4E86\u6280\u80FD", "#g\u3010\u4FDD\u65CF\u3011");
      }
    },
    ai: {
      threaten: 3,
      effect: {
        target(card, player, target) {
          if (!lib.translate[card.name] || !get.tag(card, "damage") || player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          let num = get.cardNameLength(card) - target.getDamagedHp();
          if (num > 0) {
            return [1, 0.8 * num + 0.1];
          }
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //族钟会
  clanyuzhi: {
    mod: {
      aiOrder(player, card, num) {
        if (card.name == "tao") {
          return num / 114514;
        }
      }
    },
    audio: 6,
    trigger: { global: ["roundStart", "roundEnd"] },
    filter(event, player, name) {
      if (name === "roundStart") {
        return player.countCards("h");
      }
      if (player.hasCard((card) => card.hasGaintag("clanyuzhi") && lib.filter.cardDiscardable(card, player), "h")) {
        return true;
      }
      const num1 = player.getRoundHistory("gain", (evt) => evt.getParent().name == "draw" && evt.getParent(2).name == "clanyuzhi").reduce((sum, evt) => sum + evt.cards.length, 0);
      const num2 = player.getRoundHistory("gain", (evt) => evt.getParent().name == "draw" && evt.getParent(2).name == "clanyuzhi", 1).reduce((sum, evt) => sum + evt.cards.length, 0);
      const num3 = player.getRoundHistory("useCard").length;
      return num1 > 0 && num2 > 0 && num1 > num2 || num1 > num3;
    },
    forced: true,
    async content(event, trigger, player) {
      var _a;
      const name = event.triggername;
      const num1 = player.getRoundHistory("gain", (evt) => evt.getParent().name == "draw" && evt.getParent(2).name == "clanyuzhi", name === "roundStart" ? 1 : 0).reduce((sum, evt) => sum + evt.cards.length, 0);
      switch (name) {
        case "roundStart": {
          const result = await player.chooseCard(
            "\u8FC2\u5FD7\uFF1A\u8BF7\u5C55\u793A\u4E00\u5F20\u624B\u724C",
            "\u6478\u6B64\u724C\u724C\u540D\u5B57\u6570\u7684\u724C\u3002\u672C\u8F6E\u7ED3\u675F\u65F6\u5F03\u7F6E\u6B64\u724C\uFF0C\u82E5\u672C\u8F6E\u4F60\u4F7F\u7528\u7684\u724C\u6570\u6216\u4E0A\u4E00\u8F6E\u4F60\u4EE5\u6B64\u6CD5\u6478\u7684\u724C\u6570\u5C0F\u4E8E\u6B64\u724C\u724C\u540D\u5B57\u6570\uFF0C\u5219\u4F60\u53D7\u52301\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\u6216\u5931\u53BB\u3016\u4FDD\u65CF\u3017\u3002",
            (card, player2) => {
              const num = get.cardNameLength(card);
              return typeof num == "number" && num > 0;
            },
            true
          ).set("ai", (card) => {
            const { dying, num } = get.event();
            if (dying && num > 0 && get.cardNameLength(card) > num) {
              return 1 / get.cardNameLength(card);
            }
            return get.cardNameLength(card);
          }).set(
            "dying",
            player.hp + player.countCards("hs", {
              name: ["tao", "jiu"]
            }) < 1
          ).set("num", num1).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
            await player.showCards(result.cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u8FC2\u5FD7\u3011");
            player.addGaintag(result.cards, "clanyuzhi");
            await player.draw(get.cardNameLength(result.cards[0]));
            player.storage.clanyuzhi_mark = get.cardNameLength(result.cards[0]);
            player.addTempSkill("clanyuzhi_mark", "roundStart");
          }
          break;
        }
        case "roundEnd": {
          const cards = player.getCards("h", (card) => card.hasGaintag("clanyuzhi") && lib.filter.cardDiscardable(card, player));
          if (cards.length) {
            await player.discard(cards);
          }
          const num2 = player.getRoundHistory("gain", (evt) => evt.getParent().name == "draw" && evt.getParent(2).name == "clanyuzhi", 1).reduce((sum, evt) => sum + evt.cards.length, 0);
          const num3 = player.getRoundHistory("useCard").length;
          if (num1 > 0 && num2 > 0 && num1 > num2 || num1 > num3) {
            let result;
            if (num2 > 0 && num1 > num2) {
              game.log(player, "\u7684\u91CE\u5FC3\u5DF2\u5F00\u59CB\u81A8\u80C0", "#y(" + num1 + "\u5F20>" + num2 + "\u5F20)");
            }
            if (num1 > num3) {
              game.log(player, "\u7684\u884C\u52A8\u672A\u8FBE\u5230\u91CE\u5FC3", "#y(" + num3 + "\u5F20<" + num1 + "\u5F20)");
            }
            if (player.hasSkill("clanbaozu", null, false, false)) {
              result = await player.chooseBool("\u8FC2\u5FD7\uFF1A\u662F\u5426\u5931\u53BB\u3016\u4FDD\u65CF\u3017\uFF1F", "\u82E5\u9009\u62E9\u201C\u5426\u201D\uFF0C\u5219\u4F60\u53D7\u52301\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3").set("choice", player.awakenedSkills.includes("clanbaozu")).forResult();
            } else {
              result = { bool: false };
            }
            if (result == null ? void 0 : result.bool) {
              await player.removeSkills("clanbaozu");
            } else {
              await player.damage(1, "thunder");
            }
          }
        }
      }
    },
    ai: {
      threaten: 3,
      nokeep: true
    },
    onremove(player, skill) {
      player.removeGaintag(skill);
      player.removeSkill(skill + "_mark");
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        mark: true,
        intro: { content: "\u672C\u8F6E\u91CE\u5FC3\uFF1A#\u5F20" }
      }
    }
  },
  clanxieshu: {
    audio: 6,
    trigger: { player: "damageEnd", source: "damageSource" },
    filter(event, player) {
      if (!event.card || player.isLinked()) {
        return false;
      }
      var num = get.cardNameLength(event.card);
      return typeof num == "number" && num > 0 && player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      var num = get.cardNameLength(trigger.card), str = "";
      if (player.getDamagedHp() > 0) {
        str += "\uFF0C\u7136\u540E\u6478" + get.cnNumber(player.getDamagedHp()) + "\u5F20\u724C";
      }
      event.result = await player.chooseToDiscard(get.prompt(event.skill), "\u6A2A\u7F6E\u6B66\u5C06\u724C\u5E76\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C" + str, "he", num, "chooseonly").set("ai", function(card) {
        var player2 = _status.event.player;
        var num2 = _status.event.num;
        var num22 = player2.getDamagedHp();
        if (!num22) {
          return 0;
        }
        if (num2 < num22) {
          return 8 - get.value(card);
        }
        if (num2 == num22 || num22 >= 2 + num2 - num22) {
          return lib.skill.zhiheng.check(card);
        }
        return 0;
      }).set("num", num).forResult();
    },
    async content(event, trigger, player) {
      const { cards } = event;
      await player.discard({ cards });
      await player.link(true);
      if (player.isDamaged()) {
        const { cards: cards2 } = await player.draw(player.getDamagedHp()).forResult();
        if ((cards2 == null ? void 0 : cards2.length) && game.getGlobalHistory("everything", (evt) => {
          return evt.name == "dying";
        }).length) {
          player.tempBanSkill(event.name);
        }
      }
    },
    ai: { threaten: 3 }
  },
  //族王浑
  clanfuxun: {
    mod: {
      aiOrder(player, card, num) {
        if (player.isPhaseUsing() && get.type(card) == "equip" && get.equipValue(card, player) > 0) {
          return num + 3;
        }
      },
      cardUsable(card) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.clanfuxun) {
          return Infinity;
        }
      }
    },
    locked: false,
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    selectCard() {
      var player = _status.event.player;
      if (ui.selected.targets.length && !ui.selected.targets[0].countGainableCards(player, "h")) {
        return 1;
      }
      return [0, 1];
    },
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      if (!ui.selected.cards.length) {
        return target.countGainableCards(player, "h") > 0;
      }
      return true;
    },
    check(card) {
      var player = _status.event.player;
      var evtx = _status.event.getParent("phaseUse");
      var targets = game.filterPlayer((target2) => target2 != player && lib.skill.clanfuxun.ai.result.target(player, target2) != 0);
      targets.sort((a, b) => Math.abs(lib.skill.clanfuxun.ai.result.target(player, b)) - Math.abs(lib.skill.clanfuxun.ai.result.target(player, a)));
      if (evtx && targets.length) {
        var target = targets[0];
        if (!target.hasHistory("lose", (evt) => {
          return evt.getParent(3).name != "clanfuxun" && evt.getParent("phaseUse") == evtx && evt.cards2.length;
        }) && !target.hasHistory("gain", (evt) => {
          return evt.getParent().name != "clanfuxun" && evt.getParent("phaseUse") == evtx && evt.cards.length;
        }) && Math.abs(player.countCards("h") - target.countCards("h")) == 2) {
          if (player.countCards("h") > target.countCards("h")) {
            return 1 / (get.value(card) || 0.5);
          }
          return -1;
        }
        if (card.name == "du") {
          return 20;
        }
        return -1;
      }
      if (card.name == "du") {
        return 20;
      }
      return -1;
    },
    async content(event, trigger, player) {
      const { cards, target } = event;
      let result;
      if (cards.length) {
        await player.give(cards, target);
      } else {
        await player.gainPlayerCard(target, "h", true);
      }
      const evtx = event.getParent("phaseUse");
      if (player.countCards("h") == target.countCards("h") && evtx && !target.hasHistory("lose", (evt) => {
        return evt.getParent(3).name != "clanfuxun" && evt.getParent("phaseUse") == evtx && evt.cards2.length;
      }) && !target.hasHistory("gain", (evt) => {
        return evt.getParent().name != "clanfuxun" && evt.getParent("phaseUse") == evtx && evt.cards.length;
      }) && player.countCards("he")) {
        const list = [];
        for (const name of lib.inpile) {
          if (get.type(name) != "basic") {
            continue;
          }
          if (player.hasUseTarget({ name })) {
            list.push(["\u57FA\u672C", "", name]);
          }
          if (name == "sha") {
            for (const nature of lib.inpile_nature) {
              if (player.hasUseTarget({
                name,
                nature
              })) {
                list.push(["\u57FA\u672C", "", name, nature]);
              }
            }
          }
        }
        if (!list.length) {
          return;
        }
        result = await player.chooseButton(["\u662F\u5426\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u4E00\u79CD\u57FA\u672C\u724C\u4F7F\u7528\uFF1F", [list, "vcard"]]).set("ai", (button) => {
          return _status.event.player.getUseValue({
            name: button.link[2],
            nature: button.link[3]
          });
        }).forResult();
      } else {
        return;
      }
      if (result.bool) {
        const card = {
          name: result.links[0][2],
          nature: result.links[0][3],
          storage: { clanfuxun: true }
        };
        game.broadcastAll(function(card2) {
          lib.skill.clanfuxun_backup.viewAs = card2;
        }, card);
        const next = player.chooseToUse();
        next.set("openskilldialog", "\u5C06\u4E00\u5F20\u724C\u5F53\u505A" + get.translation(card) + "\u4F7F\u7528");
        next.set("norestore", true);
        next.set("addCount", false);
        next.set("_backupevent", "clanfuxun_backup");
        next.set("custom", {
          add: {},
          replace: { window() {
          } }
        });
        next.backup("clanfuxun_backup");
        await next;
      }
    },
    ai: {
      order(item, player) {
        var evtx = _status.event.getParent("phaseUse");
        if (game.hasPlayer((current) => {
          if (current == player || !evtx || get.attitude(player, current) == 0) {
            return false;
          }
          return !current.hasHistory("lose", (evt) => {
            return evt.getParent(3).name != "clanfuxun" && evt.getParent("phaseUse") == evtx && evt.cards2.length;
          }) && !current.hasHistory("gain", (evt) => {
            return evt.getParent().name != "clanfuxun" && evt.getParent("phaseUse") == evtx && evt.cards.length;
          }) && Math.abs(player.countCards("h") - current.countCards("h")) == 2;
        })) {
          return 5;
        }
        return 1;
      },
      result: {
        target(player, target) {
          var evtx = _status.event.getParent("phaseUse");
          var num = get.sgn(get.attitude(player, target));
          var targets = game.filterPlayer((current) => {
            if (current == player || !evtx || get.attitude(player, current) == 0) {
              return false;
            }
            return !current.hasHistory("lose", (evt) => {
              return evt.getParent(3).name != "clanfuxun" && evt.getParent("phaseUse") == evtx && evt.cards2.length;
            }) && !current.hasHistory("gain", (evt) => {
              return evt.getParent().name != "clanfuxun" && evt.getParent("phaseUse") == evtx && evt.cards.length;
            }) && Math.abs(player.countCards("h") - current.countCards("h")) == 2;
          });
          if (targets.includes(target)) {
            if (player.countCards("h") < target.countCards("h")) {
              return get.sgn(num + 0.5) * Math.sqrt(2 - num);
            } else {
              return num * (2 + num);
            }
          }
          return get.sgn(num + 0.5) * (1 - num) * 0.25;
        }
      }
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        position: "hes",
        filterTarget: lib.filter.filterTarget,
        selectCard: 1,
        check(card) {
          var player = _status.event.player;
          if (player.hasSkill("clanzhongliu") && get.position(card) != "h") {
            return 10 - get.value(card);
          }
          return 5 - get.value(card);
        },
        log: false
      }
    }
  },
  clanchenya: {
    audio: 2,
    trigger: {
      global: ["useSkillAfter", "logSkill"]
    },
    filter(event, player) {
      if (event.type != "player") {
        return false;
      }
      var skill = get.sourceSkillFor(event);
      var info = get.info(skill);
      if (info.charlotte) {
        return false;
      }
      var translation = get.skillInfoTranslation(skill, event.player);
      if (!translation) {
        return false;
      }
      var match = get.plainText(translation).match(/“?出牌阶段限一次/g);
      if (!match || match.every((value) => value != "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21")) {
        return false;
      }
      return event.player.countCards("h") > 0;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const num = trigger.player.countCards("h");
      const result = await trigger.player.chooseCard("\u662F\u5426\u91CD\u94F8\u4EFB\u610F\u5F20\u724C\u540D\u5B57\u6570\u4E3A" + num + "\u7684\u724C\uFF1F", [1, Infinity], "he", (card, player2) => _status.event.cards.includes(card) && player2.canRecast(card), "allowChooseAll").set("ai", (card) => {
        const val = get.value(card);
        return 6 - val;
      }).set(
        "cards",
        trigger.player.getCards("he", (card) => {
          return get.cardNameLength(card) == num;
        })
      ).forResult();
      if (result.bool) {
        await trigger.player.recast(result.cards);
      }
    }
  },
  //族王允
  clanjiexuan: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    zhuanhuanji: "number",
    mark: true,
    marktext: "\u262F",
    intro: {
      markcount: () => 0,
      content(storage) {
        return "\u9650\u5B9A\u6280\uFF0C\u8F6C\u6362\u6280\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20" + ((storage || 0) % 2 ? "\u9ED1\u8272\u724C\u5F53\u3010\u8FC7\u6CB3\u62C6\u6865\u3011" : "\u7EA2\u8272\u724C\u5F53\u3010\u987A\u624B\u7275\u7F8A\u3011") + "\u4F7F\u7528\u3002";
      }
    },
    viewAs(cards, player) {
      var storage = player.storage.clanjiexuan;
      var name = (storage || 0) % 2 ? "guohe" : "shunshou";
      return { name };
    },
    check(card) {
      var player = _status.event.player;
      var storage = player.storage.clanjiexuan;
      var name = (storage || 0) % 2 ? "guohe" : "shunshou";
      var fix = player.hasSkill("clanzhongliu") && (get.position(card) != "h" || get.suit(card) == "spade") ? 2 : 1;
      return (get.value({ name }, player) - get.value(card)) * fix;
    },
    position: "hes",
    filterCard(card, player) {
      var storage = player.storage.clanjiexuan;
      return get.color(card) == ((storage || 0) % 2 ? "black" : "red");
    },
    prompt() {
      var storage = _status.event.player.storage.clanjiexuan;
      if ((storage || 0) % 2) {
        return "\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u4F7F\u7528";
      }
      return "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u3010\u987A\u624B\u7275\u7F8A\u3011\u4F7F\u7528";
    },
    skillAnimation: true,
    animationColor: "thunder",
    log: false,
    async precontent(event, trigger, player) {
      const skill = "clanjiexuan";
      player.logSkill(skill);
      player.changeZhuanhuanji(skill);
      player.awakenSkill(skill, true);
    },
    ai: {
      order(item, player) {
        player = player || _status.event.player;
        var storage = _status.event.player.storage.clanjiexuan;
        var name = (storage || 0) % 2 ? "guohe" : "shunshou";
        return get.order({ name }) + 0.1;
      }
    }
  },
  clanmingjie: {
    init(player) {
      player.addSkill("clanmingjie_record");
    },
    initSkill(skill) {
      if (!lib.skill[skill]) {
        lib.skill[skill] = {
          charlotte: true,
          onremove: true,
          mark: true,
          marktext: "\u6212",
          intro: {
            markcount: () => 0,
            content: (storage) => "\u5DF2\u88AB" + get.translation(storage[1]) + "\u6307\u5B9A\u4E3A\u3010\u94ED\u6212\u3011\u76EE\u6807"
          },
          group: "clanmingjie_clear"
        };
        lib.translate[skill] = "\u94ED\u6212";
        lib.translate[skill + "_bg"] = "\u6212";
      }
    },
    onremove(player) {
      player.removeSkill("clanmingjie_record");
    },
    audio: 2,
    enable: "phaseUse",
    limited: true,
    filterTarget(card, player, target) {
      return !Object.keys(target.storage).some((skill) => {
        return skill.startsWith("clanmingjiex_" + player.playerid + "_") && target.storage[skill][0] === 1 + (_status.currentPhase === target);
      });
    },
    skillAnimation: true,
    animationColor: "thunder",
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.awakenSkill(event.name);
      player.addSkill("clanmingjie_effect");
      let skill;
      do {
        skill = "clanmingjiex_" + player.playerid + "_" + Math.random().toString(36).slice(-8);
      } while (lib.skill[skill] != null);
      game.broadcastAll(lib.skill.clanmingjie.initSkill, skill);
      target.addSkill(skill);
      target.storage[skill] = [_status.currentPhase === target ? 2 : 1, player];
      target.markSkill(skill);
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (player.hasSkill("clanzhongliu") || player.hp == 1) {
            if (!player.hasCard((card) => {
              var info = get.info(card);
              if (info.allowMultiple == false) {
                return false;
              }
              if (!lib.filter.targetEnabled2(card, player, target)) {
                return false;
              }
              return game.hasPlayer((current) => {
                return player.canUse(card, current) && get.effect(current, card, player, player) > 0 && current != target && get.effect(target, card, player, player) > 0;
              });
            }, "hs")) {
              return 0;
            }
          } else {
            if (player.countCards("hs", (card) => {
              var info = get.info(card);
              if (info.allowMultiple == false) {
                return false;
              }
              if (!lib.filter.targetEnabled2(card, player, target)) {
                return false;
              }
              return game.hasPlayer((current) => {
                return player.canUse(card, current) && get.effect(current, card, player, player) > 0 && current != target && get.effect(target, card, player, player) > 0;
              });
            }) < 3) {
              return 0;
            }
          }
          return get.sgnAttitude(player, target);
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        audio: "clanmingjie",
        mod: {
          aiOrder(player, card, num) {
            if (get.suit(card) == "spade") {
              return num + 3;
            }
          }
        },
        trigger: { player: "useCard2" },
        filter(event, player) {
          const { card } = event;
          const info = get.info(card);
          if (info.allowMultiple == false) {
            return false;
          }
          if (event.targets && !info.multitarget) {
            return game.filterPlayer().some((current) => {
              if (!Object.keys(current.storage).some((skill) => skill.startsWith("clanmingjiex_" + player.playerid + "_"))) {
                return false;
              }
              return !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current) && lib.filter.targetInRange(card, player, current);
            });
          }
          return false;
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget(
            get.prompt(event.skill),
            "\u4EE4\u4EFB\u610F\u3010\u94ED\u6212\u3011\u76EE\u6807\u89D2\u8272\u6210\u4E3A" + get.translation(trigger.card) + "\u7684\u76EE\u6807",
            (card, player2, target) => {
              const trigger2 = get.event().getTrigger();
              if (trigger2.targets.includes(target) || !Object.keys(target.storage).some((skill) => skill.startsWith("clanmingjiex_" + player2.playerid + "_"))) {
                return false;
              }
              return lib.filter.targetEnabled2(trigger2.card, player2, target) && lib.filter.targetInRange(trigger2.card, player2, target);
            },
            [1, Infinity]
          ).set("ai", (target) => {
            const player2 = get.player();
            const trigger2 = get.event().getTrigger();
            return get.effect(target, trigger2.card, player2, player2);
          }).forResult();
        },
        async content(event, trigger, player) {
          const targets = event.targets.sortBySeat();
          trigger.targets.addArray(targets);
          game.log(targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
        },
        group: "clanmingjie_targeted"
      },
      clear: {
        charlotte: true,
        trigger: { player: "phaseAfter" },
        filter(event, player) {
          return Object.keys(player.storage).some((i) => i.startsWith("clanmingjiex_"));
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          const storages = Object.keys(player.storage).filter((i) => i.startsWith("clanmingjiex_"));
          for (const skill of storages) {
            player.storage[skill][0]--;
            if (!player.storage[skill][0]) {
              player.removeSkill(skill);
            }
          }
        }
      },
      targeted: {
        charlotte: true,
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          if (!Object.keys(event.player.storage).some((skill) => {
            return skill.startsWith("clanmingjiex_" + player.playerid + "_") && event.player.storage[skill][0] == 1;
          })) {
            return false;
          }
          return player.getStorage("clanmingjie_record").someInD("d");
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          let cards = player.getStorage("clanmingjie_record").slice().filterInD("d");
          while (cards.some((card) => get.position(card, true) == "d" && player.hasUseTarget(card))) {
            const result = await player.chooseButton(["\u94ED\u6212\uFF1A\u662F\u5426\u4F7F\u7528\u8FD9\u4E9B\u724C\uFF1F", cards]).set("filterButton", (button) => {
              return get.player().hasUseTarget(button.link);
            }).set("ai", (button) => {
              return get.player().getUseValue(button.link);
            }).forResult();
            if (result.bool) {
              const card = result.links[0];
              cards.remove(card);
              player.$gain2(card, false);
              await game.delayx();
              await player.chooseUseTarget(card, true);
            } else {
              break;
            }
          }
        }
      },
      record: {
        charlotte: true,
        trigger: { global: ["useCard", "respond", "useCard1", "phaseAfter"] },
        filter(event, player, name) {
          if (name == "useCard1") {
            return get.suit(event.card) == "spade";
          }
          if (event.name == "phase") {
            return true;
          }
          if (!Array.isArray(event.respondTo)) {
            return false;
          }
          return get.type(event.respondTo[1]) != "trick" || ["caochuan", "wuxie"].includes(event.card.name);
        },
        silent: true,
        forced: true,
        async content(event, trigger, player) {
          const { storage } = player;
          if (trigger.name == "phase") {
            delete storage.clanmingjie_record;
          } else {
            const history = game.getGlobalHistory("everything", (evt) => {
              if (event.triggername == "useCard1") {
                return evt == trigger;
              }
              return evt.name == "useCard" && evt.card == trigger.respondTo[1];
            });
            if (history == null ? void 0 : history.length) {
              player.markAuto("clanmingjie_record", history[0].cards);
            }
          }
        }
      }
    }
  },
  //族钟琰
  clanguangu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    zhuanhuanji: true,
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        return "\u8F6C\u6362\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B" + (storage ? "\u4E00\u540D\u89D2\u8272\u7684\u81F3\u591A\u56DB\u5F20\u624B" : "\u724C\u5806\u9876\u7684\u81F3\u591A\u56DB\u5F20") + "\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u4F7F\u7528\u5176\u4E2D\u7684\u4E00\u5F20\u724C\u3002";
      }
    },
    filter(event, player) {
      if (player.storage.clanguangu) {
        return game.hasPlayer((current) => {
          return current.countCards("h");
        });
      }
      return true;
    },
    chooseButton: {
      dialog(event, player) {
        var dialog = ui.create.dialog("\u89C2\u9AA8\uFF1A\u9009\u62E9\u89C2\u770B\u724C\u5806\u7684\u724C\u6570", "hidden");
        if (player.storage.clanguangu) {
          dialog.forceDirect = true;
        }
        return dialog;
      },
      chooseControl(event, player) {
        var list = [1, 2, 3, 4].map((i) => {
          return get.cnNumber(i, true);
        });
        list.push("cancel2");
        return list;
      },
      check(button, player) {
        var ret;
        if (!player.hasSkill("clanxiaoyong")) {
          ret = 4;
        } else {
          var list = [4, 3, 2, 1];
          player.getHistory("useCard", (evt) => {
            var len = get.cardNameLength(evt.card);
            list.remove(len);
          });
          if (list.length) {
            ret = list[0];
          } else {
            ret = 4;
          }
        }
        return get.cnNumber(ret, true);
      },
      backup(result, player) {
        return {
          audio: "clanguangu",
          filterCard: () => false,
          selectCard: -1,
          filterTarget(card, player2, target) {
            if (player2.storage.clanguangu) {
              return true;
            }
            return false;
          },
          selectTarget() {
            var player2 = _status.event.player;
            if (player2.storage.clanguangu) {
              return 1;
            }
            return -1;
          },
          num: result.index + 1,
          async content(event, trigger, player2) {
            var _a;
            const { targets } = event;
            player2.changeZhuanhuanji("clanguangu");
            let cards;
            if (!(targets == null ? void 0 : targets.length)) {
              const num = lib.skill["clanguangu_backup"].num;
              cards = get.cards(num, true);
            } else {
              const [target] = targets;
              let ret;
              if (!player2.hasSkill("clanxiaoyong")) {
                ret = 4;
              } else {
                const list = [4, 3, 2, 1];
                player2.getHistory("useCard", (evt) => {
                  var len = get.cardNameLength(evt.card);
                  list.remove(len);
                });
                if (list.length) {
                  ret = list[0];
                } else {
                  ret = 4;
                }
              }
              const result2 = await player2.choosePlayerCard(target, "h", true, [1, 4]).set("prompt", "\u89C2\u9AA8\uFF1A\u89C2\u770B" + get.translation(target) + "\u7684\u81F3\u591A\u56DB\u5F20\u724C").set("ai", (button) => {
                if (ui.selected.buttons.length >= _status.event.num) {
                  return 0;
                }
                return Math.random();
              }).set("num", ret).forResult();
              cards = result2.cards;
            }
            if (cards == null ? void 0 : cards.length) {
              const count = cards.length;
              event.getParent().viewedCount = count;
              const result2 = await player2.chooseButton(["\u89C2\u9AA8\uFF1A\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C\uFF1F", cards]).set("filterButton", (button) => {
                var player3 = _status.event.player;
                var card = button.link;
                var cardx = {
                  name: get.name(card, get.owner(card)),
                  nature: get.nature(card, get.owner(card)),
                  cards: [card]
                };
                return player3.hasUseTarget(cardx, null, false);
              }).set("ai", (button) => {
                var len = _status.event.len;
                var card = button.link;
                var fix = 1;
                if (get.cardNameLength(card) == len) {
                  fix = 2;
                }
                return fix * _status.event.player.getUseValue(card);
              }).set(
                "len",
                (function() {
                  if (!player2.hasSkill("clanxiaoyong")) {
                    return 0;
                  }
                  var list = [];
                  player2.getHistory("useCard", (evt) => {
                    var len = get.cardNameLength(evt.card);
                    list.add(len);
                  });
                  if (!list.includes(count)) {
                    return count;
                  }
                  if (list.length) {
                    return list.randomGet();
                  }
                  return 4;
                })()
              ).forResult();
              if (result2.bool && ((_a = result2.links) == null ? void 0 : _a.length)) {
                const {
                  links: [card]
                } = result2;
                cards.remove(card);
                const cardx = {
                  name: get.name(card, get.owner(card)),
                  nature: get.nature(card, get.owner(card)),
                  cards: [card]
                };
                const next = player2.chooseUseTarget(cardx, [card], true, false);
                if (card.name === cardx.name && get.is.sameNature(card, cardx, true)) {
                  next.viewAs = false;
                }
                await next;
              }
            }
          },
          ai: {
            order: 10,
            result: {
              target(player2, target) {
                return -Math.min(target.countCards("h"), 4) / 2;
              }
            }
          }
        };
      },
      prompt(result, player) {
        if (!player.storage.clanguangu) {
          return "\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u4EE5\u89C2\u770B\u724C\u5806\u9876\u724C";
        }
        return "\u89C2\u9AA8\uFF1A\u9009\u62E9\u89C2\u770B\u724C\u7684\u76EE\u6807";
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  clanxiaoyong: {
    derivation: "clanguangu",
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      if (player !== _status.currentPhase) {
        return false;
      }
      const len = get.cardNameLength(event.card);
      if (player.hasHistory("useCard", (evt) => evt != event && get.cardNameLength(evt.card) == len, event)) {
        return false;
      }
      if (!player.getStat().skill.clanguangu) {
        return false;
      }
      const history = player.getAllHistory("useSkill", (evt) => {
        return evt.skill == "clanguangu_backup";
      }).map((evt) => evt.event);
      if (!history.length) {
        return false;
      }
      let num = 0;
      for (let i = history.length - 1; i >= 0; i--) {
        const evt = history[i];
        if (evt.viewedCount) {
          num = evt.viewedCount;
          break;
        }
      }
      if (num && len == num) {
        return true;
      }
      return false;
    },
    forced: true,
    async content(event, trigger, player) {
      delete player.getStat().skill.clanguangu;
      game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u89C2\u9AA8\u3011");
    },
    ai: { combo: "clanguangu" },
    mod: {
      aiOrder(player, card, num) {
        if (!player.hasSkill("clanguangu") || !player.getStat().skill.clanguangu) {
          return;
        }
        const history = player.getAllHistory("useSkill", (evt) => {
          return evt.skill == "clanguangu_backup";
        }).map((evt) => evt.event);
        if (!history.length) {
          return;
        }
        let numx = 0;
        for (let i = history.length - 1; i >= 0; i--) {
          const evt = history[i];
          if (evt.viewedCount) {
            numx = evt.viewedCount;
            break;
          }
        }
        if (numx == get.cardNameLength(card)) {
          if (!player.hasHistory("useCard", (evt) => numx == get.cardNameLength(evt.card))) {
            return num + 9;
          }
        }
      }
    },
    subSkill: {
      mark: {
        init(player, skill) {
          if (player !== _status.currentPhase) {
            return;
          }
          const list = player.getHistory("useCard").map((evt) => get.cardNameLength(evt.card)).toUniqued();
          if (list.length) {
            player.markAuto(skill, list);
            player.storage[skill].sort((a, b) => a - b);
            player.addTip(
              skill,
              `${get.translation(skill)} ${player.getStorage(skill).map((num) => get.translation(num)).join("/")}`
            );
          }
        },
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        trigger: { player: ["useCard1", "phaseAfter"] },
        filter(event, player) {
          if (player !== _status.currentPhase) {
            return false;
          }
          if (event.name == "phase") {
            return true;
          }
          return player.getHistory("useCard", (evt) => get.cardNameLength(evt.card) == get.cardNameLength(event.card)).indexOf(event) == 0;
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          if (trigger.name == "phase") {
            delete player.storage[event.name];
            player.removeTip(event.name);
            player.unmarkSkill(event.name);
          } else {
            player.markAuto(event.name, [get.cardNameLength(trigger.card)]);
            player.storage[event.name].sort((a, b) => a - b);
            player.addTip(
              event.name,
              `${get.translation(event.name)} ${player.getStorage(event.name).map((num) => get.translation(num)).join("/")}`
            );
          }
        },
        marktext: "\u548F",
        intro: { content: "\u672C\u56DE\u5408\u5DF2\u4F7F\u7528\u724C\u540D\u5B57\u6570\uFF1A$" }
      }
    }
  },
  clanbaozu: {
    audio: 2,
    audioname: ["clan_zhongyan", "clan_zhongyu", "clan_zhongyao"],
    audioname2: { clan_zhonghui: "clanbaozu_clan_zhonghui" },
    trigger: { global: "dying" },
    clanSkill: true,
    limited: true,
    skillAnimation: true,
    animationColor: "water",
    filter(event, player) {
      return (event.player == player || event.player.hasClan("\u988D\u5DDD\u949F\u6C0F")) && event.player.hp <= 0 && !event.player.isLinked();
    },
    logTarget: "player",
    check(event, player) {
      return lib.skill.wanlan.check(event, player);
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await trigger.player.link(true);
      await trigger.player.recover();
    },
    subSkill: { clan_zhonghui: { audio: 6 } }
  },
  //族王凌
  clanbolong: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      let result;
      const num = player.countCards("h");
      const str = "\u662F\u5426\u4EA4\u7ED9\u5176" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F60\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\uFF1F\u6216\u8005\u70B9\u51FB\u201C\u53D6\u6D88\u201D\uFF0C\u4EE4\u5176\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u96F7\u3010\u6740\u3011\u3002";
      if (!num || target.countCards("he") < num) {
        result = { bool: false };
      } else {
        result = await target.chooseCard(get.translation(player) + "\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u9A73\u9F99\u3011", str, num, "he").set("ai", (card) => {
          if (_status.event.canGive) {
            return 5 + Math.max(0, 3 - _status.event.player.hp) / 1.5 - get.value(card);
          }
          return 0;
        }).set(
          "canGive",
          (() => {
            if (get.attitude(target, player) > 1) {
              return true;
            }
            if (!player.hasSha() && player.countCards("h") <= 4) {
              return true;
            }
            const sha = {
              name: "sha",
              nature: "thunder",
              isCard: true
            };
            if (game.hasPlayer((current) => {
              return player.canUse(sha, current, true, true) && get.effect(current, sha, player, target) < 0 && !current.countCards("hs", ["shan", "caochuan"]);
            })) {
              return false;
            }
            return true;
          })()
        ).forResult();
      }
      if (result.bool) {
        const cards = result.cards;
        await target.give(cards, player);
        if (lib.filter.targetEnabled2({ name: "jiu", isCard: true }, target, player)) {
          await target.useCard({ name: "jiu", isCard: true }, player, false);
        }
        return;
      }
      result = await player.chooseCard("\u9A73\u9F99\uFF1A\u4EA4\u7ED9" + get.translation(target) + "\u4E00\u5F20\u724C", get.translation(target) + "\u62D2\u7EDD\u7ED9\u724C\uFF0C\u8BF7\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\u7136\u540E\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u96F7\u3010\u6740\u3011", true, "he").forResult();
      if (result.bool) {
        const cards = result.cards;
        await player.give(cards, target);
        const sha = {
          name: "sha",
          nature: "thunder",
          isCard: true
        };
        if (player.canUse(sha, target, false, false)) {
          await player.useCard(sha, target, false);
        }
      }
    },
    ai: {
      order(item, player) {
        return get.order({ name: "jiu" }) + 0.01;
      },
      threaten: 2,
      result: {
        target(player, target) {
          if (player.hasCard((card) => {
            return get.value(card) < 5 && !["shan", "tao", "jiu", "wuxie", "caochuan"].includes(get.name(card));
          }, "he")) {
            return -1;
          }
          return 0;
        }
      }
    }
  },
  clanzhongliu: {
    audio: 2,
    audioname: ["clan_wangling", "clan_wangyun", "clan_wanghun", "clan_wanglun", "clan_wangguang", "clan_wangmingshan", "clan_wangchang", "clan_wangshen"],
    trigger: { player: "useCard" },
    forced: true,
    clanSkill: true,
    filter(event, player) {
      if (!event.cards.length) {
        return true;
      }
      return !game.hasPlayer2((current) => {
        if (!current.hasClan("\u592A\u539F\u738B\u6C0F") && current != player) {
          return false;
        }
        return current.hasHistory("lose", (evt) => {
          const evtx = evt.relatedEvent || evt.getParent();
          return evtx == event && evt.hs.length > 0;
        });
      });
    },
    async content(event, trigger, player) {
      player.refreshSkill();
    }
  },
  //族吴匡
  clanlianzhu: {
    audio: 2,
    zhuanhuanji: true,
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        let str = "\u8F6C\u6362\u6280\u3002\u6BCF\u540D\u89D2\u8272\uFF21\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002";
        if (!storage) {
          str += "\uFF21\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u724C\u3002\u82E5\u8FD9\u4E24\u5F20\u724C\u989C\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u7684\u624B\u724C\u4E0A\u9650+1\u3002";
        } else {
          str += "\uFF21\u53EF\u4EE5\u4EE4\u4F60\u9009\u62E9\u4E00\u540D\u5728\u4F60\u6216\uFF21\u653B\u51FB\u8303\u56F4\u5185\u7684\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF22\uFF0C\u7136\u540E\uFF21\u548C\u4F60\u53EF\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u5BF9\uFF22\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u82E5\u8FD9\u4E24\u5F20\u3010\u6740\u3011\u989C\u8272\u4E0D\u540C\uFF0C\u5219\u4F60\u7684\u624B\u724C\u4E0A\u9650-1";
        }
        return str;
      }
    },
    global: "clanlianzhu_global",
    subSkill: {
      global: {
        forceaudio: true,
        audio: "clanlianzhu",
        enable: "phaseUse",
        filter: (event, player) => game.hasPlayer((current) => lib.skill.clanlianzhu_global.filterTarget(null, player, current)),
        filterCard: (card, player) => game.hasPlayer((current) => current.hasSkill("clanlianzhu") && !current.hasSkill("clanlianzhu_targeted") && !current.storage.clanlianzhu) && player.canRecast(card),
        selectCard: [0, 1],
        check(card) {
          return 5 - get.value(card);
        },
        filterTarget(card, player, target) {
          return target.hasSkill("clanlianzhu") && !target.hasSkill("clanlianzhu_targeted") && (!target.storage.clanlianzhu || target.storage.clanlianzhu && game.hasPlayer((current) => {
            if (current == player || current == target) {
              return false;
            }
            return true;
          }));
        },
        selectTarget() {
          const player = get.player();
          const count = game.countPlayer((current) => lib.skill.clanlianzhu_global.filterTarget(null, player, current));
          return count == 1 ? -1 : 1;
        },
        filterOk() {
          const target = ui.selected.targets[0];
          if (!target) {
            return false;
          }
          if (!target.storage.clanlianzhu) {
            return ui.selected.cards.length == 1;
          }
          return ui.selected.cards.length == 0;
        },
        position: "he",
        discard: false,
        lose: false,
        delay: false,
        prompt() {
          const player = get.player();
          const bocchi = [], kita = [];
          game.countPlayer((target) => {
            if (target.hasSkill("clanlianzhu") && !target.hasSkill("clanlianzhu_targeted")) {
              if (target.storage.clanlianzhu) {
                if (game.hasPlayer((current) => {
                  if (current == player || current == target) {
                    return false;
                  }
                  return true;
                })) {
                  kita.add(target);
                }
              } else {
                if (player.countCards("he") > 0) {
                  bocchi.add(target);
                }
              }
            }
          });
          bocchi.sortBySeat();
          kita.sortBySeat();
          let str = "";
          if (bocchi.length) {
            str += "\u91CD\u94F8\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4";
            bocchi.forEach((current, i) => {
              str += get.translation(current);
              if (i < bocchi.length - 1) {
                str += "\u6216";
              }
            });
            str += "\u9009\u62E9\u662F\u5426\u91CD\u94F8\u4E00\u5F20\u724C";
            if (kita.length) {
              str += "\u3002<br>\u6216\u8005";
            }
          }
          if (kita.length) {
            str += "\u4EE4";
            kita.forEach((current, i) => {
              str += get.translation(current);
              if (i < kita.length - 1) {
                str += "\u6216";
              }
            });
            str += "\u9009\u62E9\u4E00\u540D\u76EE\u6807\uFF0C\u7136\u540E\u5BF9\u5176\u8FDB\u884C\u96C6\u706B";
          }
          str += "\u3002";
          return str;
        },
        async content(event, trigger, player) {
          const { cards, target } = event;
          let result;
          target.addTempSkill("clanlianzhu_targeted", "phaseUseAfter");
          target.changeZhuanhuanji("clanlianzhu");
          if (cards == null ? void 0 : cards.length) {
            await player.recast(cards);
            if (!target.countCards("he") && !_status.connectMode) {
              result = { bool: false };
            } else {
              result = await target.chooseCard("he", "\u8054\u8BDB\uFF1A\u662F\u5426\u91CD\u94F8\u4E00\u5F20\u724C\uFF1F", lib.filter.cardRecastable).forResult();
            }
            if (result == null ? void 0 : result.bool) {
              await target.recast(result.cards);
              if (get.color(cards[0]) === get.color(result.cards[0])) {
                lib.skill.chenliuwushi.change(target, 1);
              }
            }
          } else {
            const targets = game.filterPlayer((current) => {
              if (current == player || current == target) {
                return false;
              }
              return true;
            });
            if (!targets.length) {
              return;
            }
            result = targets.length == 1 ? { bool: true, targets } : await target.chooseTarget(`\u8054\u8BDB\uFF1A\u9009\u62E9${player == target ? "\u4F60" : `${get.translation(player)}\u4E0E\u4F60`}\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807`, true, (card, player2, target2) => {
              var _a;
              return (_a = get.event().targets) == null ? void 0 : _a.includes(target2);
            }).set("ai", (target2) => {
              const player2 = get.player();
              return get.effect(target2, { name: "sha" }, player2, player2);
            }).set("targets", targets).forResult();
            if (!(result == null ? void 0 : result.bool)) {
              return;
            }
            const targetx = result.targets[0];
            target.line(targetx);
            if (!event.isMine() && !event.isOnline()) {
              await game.delayx();
            }
            const users = [player, target];
            const usedCards = [];
            for (const current of users) {
              if (!current.isIn()) {
                continue;
              }
              result = await current.chooseToUse(
                function(card, player2, event2) {
                  if (get.name(card) != "sha") {
                    return false;
                  }
                  return lib.filter.filterCard.apply(this, arguments);
                },
                "\u8054\u8BDB\uFF1A\u662F\u5426\u5BF9" + get.translation(targetx) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F"
              ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target2) {
                if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
                  return false;
                }
                return lib.filter.targetEnabled.apply(this, arguments);
              }).set("sourcex", targetx).set("addCount", false).forResult();
              if (result == null ? void 0 : result.bool) {
                usedCards.push(result.card);
              }
            }
            const bool1 = usedCards.length == 0;
            const bool2 = usedCards.length == 2 && get.color(usedCards[0], false) === get.color(usedCards[1], false);
            if (!bool1 && !bool2) {
              lib.skill.chenliuwushi.change(target, -1);
            }
          }
        },
        ai: {
          order: 4.1,
          result: {
            player(player, target) {
              if (!target.storage.clanlianzhu && player.hasCard((card) => get.value(card) < 5, "he")) {
                return 1;
              }
              return 0;
            },
            target(player, target) {
              if (target.storage.clanlianzhu && player.hasSha()) {
                return 1;
              }
              return 0;
            }
          }
        }
      },
      targeted: { charlotte: true }
    }
  },
  //族韩韶
  clanfangzhen: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => !current.isLinked());
    },
    direct: true,
    seatRelated: true,
    async content(event, trigger, player) {
      let result;
      let target;
      result = await player.chooseTarget(get.prompt2("clanfangzhen"), (card, player2, target2) => {
        return !target2.isLinked();
      }).set("ai", (target2) => {
        var _a;
        const player2 = _status.event.player;
        if (_status.event.goon && target2 != player2) {
          let cards = [];
          target2.classList.add("linked");
          target2.classList.add("linked2");
          try {
            cards = player2.getCards("hs", (cardx) => {
              if (get.name(cardx) != "sha") {
                return false;
              }
              return game.hasNature(cardx, "linked");
            });
            cards = cards.map((i) => [i, get.effect(target2, i, player2, player2)]);
            cards.sort((a, b) => b[1] - a[1]);
          } catch (e) {
            target2.classList.remove("linked");
            target2.classList.remove("linked2");
          }
          target2.classList.remove("linked");
          target2.classList.remove("linked2");
          const eff = (_a = cards[0]) == null ? void 0 : _a[1];
          if (eff > 0) {
            return eff;
          }
          return Math.max(2 * get.effect(target2, { name: "draw" }, player2, player2) + 0.6 * get.effect(player2, { name: "draw" }, player2, player2), get.recoverEffect(target2, player2, player2));
        }
        return Math.max(2 * get.effect(target2, { name: "draw" }, player2, player2) + 0.6 * get.effect(player2, { name: "draw" }, player2, player2), get.recoverEffect(target2, player2, player2));
      }).set(
        "goon",
        player.countCards("hs", (card) => {
          return get.name(card) == "jiu" && player.hasUseTarget(card);
        }) && player.countCards("hs", (card) => {
          if (get.name(card) != "sha") {
            return false;
          }
          return game.hasNature(card, "linked");
        })
      ).forResult();
      if (!result.bool) {
        return;
      }
      [target] = result.targets;
      event.target = target;
      player.logSkill("clanfangzhen", target);
      player.addSkill("clanfangzhen_remove");
      player.markAuto("clanfangzhen_remove", [target.getSeatNum()]);
      await target.link(true);
      const choices = ["\u9009\u9879\u4E00"];
      const choiceList = ["\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9" + get.translation(target) + "\u4E24\u5F20\u724C", "\u4EE4" + get.translation(target) + "\u56DE\u590D1\u70B9\u4F53\u529B"];
      if (target.isDamaged()) {
        choices.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = '<span style="opacity:0.5; ">' + choiceList[1] + "</span>";
      }
      result = await player.chooseControl(choices).set("prompt", "\u653E\u8D48\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", choiceList).set("ai", () => {
        const player2 = _status.event.player;
        const target2 = _status.event.getParent().target;
        if (!target2.isDamaged()) {
          return 0;
        }
        if (get.attitude(player2, target2) <= 0 && player2.countCards("he", (card) => get.value(card) < 0) >= 2) {
          return 0;
        }
        return 2 * get.effect(target2, { name: "draw" }, player2, player2) + 0.6 * get.effect(player2, { name: "draw" }, player2, player2) > get.recoverEffect(target2, player2, player2) ? 0 : 1;
      }).forResult();
      if (result.control == "\u9009\u9879\u4E00") {
        await player.draw(2);
        if (player == target) {
          return;
        }
      } else {
        await target.recover();
        return;
      }
      if (!player.countCards("he")) {
        return;
      }
      if (player.countCards("he") <= 2) {
        result = {
          bool: true,
          cards: player.getCards("he")
        };
      } else {
        result = await player.chooseCard("\u653E\u8D48\uFF1A\u4EA4\u7ED9" + get.translation(target) + "\u4E24\u5F20\u724C", "he", 2, true).forResult();
      }
      if (result.bool) {
        await player.give(result.cards, target);
      }
    },
    ai: {
      expose: 0.2
    },
    subSkill: {
      remove: {
        audio: "clanfangzhen",
        trigger: { global: "roundStart" },
        onremove: true,
        forced: true,
        locked: false,
        charlotte: true,
        filter(event, player) {
          return player.getStorage("clanfangzhen_remove").includes(game.roundNumber);
        },
        async content(event, trigger, player) {
          player.removeSkills("clanfangzhen");
        }
      }
    }
  },
  clanliuju: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\uFF0C\u8F93\u7684\u89D2\u8272\u53EF\u4EE5\u4F7F\u7528\u4EFB\u610F\u5F20\u62FC\u70B9\u724C\u4E2D\u7684\u975E\u57FA\u672C\u724C", (card, player2, target) => {
        return player2.canCompare(target);
      }).set("ai", (target) => {
        var player2 = _status.event.player;
        var ts = target.getCards("h").sort((a, b) => get.number(a) - get.number(b));
        if (get.attitude(player2, target) < 0) {
          var hs = player2.getCards("h").sort((a, b) => get.number(a) - get.number(b));
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (get.type(hs[0], null, false) == "basic" && get.value(hs[0]) > 6) {
            return 0;
          }
          if (get.number(hs[0]) < get.number(ts[0]) || get.type(hs[0], null, false) == "basic") {
            return 1;
          }
          return Math.random() - 0.7;
        }
        return get.type(ts[0]) != "basic";
      }).forResult();
    },
    async content(event, trigger, player) {
      const { targets } = event;
      const target = targets[0];
      event.target = target;
      let result = await player.chooseToCompare(target).set("small", true).forResult();
      if (result.tie) {
        return;
      }
      const loser = result.bool ? target : player;
      event.loser = loser;
      const distanceFromPlayer = get.distance(player, target);
      const distanceFromTarget = get.distance(target, player);
      event.distance = [distanceFromPlayer, distanceFromTarget];
      const cards = [];
      game.getGlobalHistory("cardMove", (evt) => {
        if (evt.getParent(2).name === "chooseToCompare" && evt.getParent(3) === event) {
          cards.addArray(
            evt.cards.filter((i) => {
              return get.position(i, true) == "d" && get.type(i, null, false) != "basic";
            })
          );
        }
      });
      if (!cards.length) {
        return;
      }
      event.cards = cards;
      let shouldCheckDistance = false;
      while (true) {
        const cardsx = cards.filter((i) => get.position(i, true) == "d" && loser.hasUseTarget(i));
        if (!cardsx.length) {
          break;
        }
        shouldCheckDistance = true;
        result = await loser.chooseButton(["\u7559\u9A79\uFF1A\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u7684\u4E00\u5F20\u724C\uFF1F", cardsx]).set("filterButton", (button) => {
          return _status.event.player.hasUseTarget(button.link);
        }).set("ai", (button) => {
          return _status.event.player.getUseValue(button.link) + 0.1;
        }).forResult();
        if (!result.bool) {
          break;
        }
        const card = result.links[0];
        cards.remove(card);
        loser.$gain2(card, false);
        await game.delayx();
        await loser.chooseUseTarget(true, card, false);
      }
      if (shouldCheckDistance && (get.distance(player, target) != distanceFromPlayer || get.distance(target, player) != distanceFromTarget)) {
        player.restoreSkill("clanxumin");
        game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u6064\u6C11\u3011");
      }
    }
  },
  clanxumin: {
    audio: 2,
    audioname: ["clan_hanshao", "clan_hanrong", "clan_hanfu"],
    enable: "phaseUse",
    viewAs: { name: "wugu" },
    filterCard: true,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      return player.canUse(card, target);
    },
    selectTarget: [1, Infinity],
    check(card) {
      return 6 - get.value(card);
    },
    position: "he",
    limited: true,
    clanSkill: true,
    skillAnimation: true,
    animationColor: "soil",
    log: false,
    async precontent(event, trigger, player) {
      player.logSkill("clanxumin");
      player.awakenSkill("clanxumin");
    },
    ai: {
      order: 7,
      result: { target: 1 }
    }
  },
  //族韩融
  //我们连和！（？）
  clanlianhe: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.countPlayer((current) => !current.isLinked()) > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), 2, (card, player2, target) => {
        return !target.isLinked();
      }).set("ai", (target) => {
        let att = get.attitude(_status.event.player, target);
        if (att > 0) {
          att /= 1.2;
        }
        return Math.abs(att);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      await game.doAsyncInOrder(targets, (target) => target.link(true));
      targets.forEach((target) => {
        target.when({ player: "phaseUseEnd" }).filter((evt) => evt != trigger).step(async (event2, trigger2, player2) => {
          trigger2.clanlianhe_check = true;
        });
      });
      const effect = event.name + "_effect";
      player.addSkill(effect);
      player.setStorage(effect, player.getStorage(effect).concat(targets), true);
    },
    subSkill: {
      effect: {
        audio: "clanlianhe",
        trigger: { global: ["phaseUseEnd", "die"] },
        charlotte: true,
        forced: true,
        locked: false,
        popup: false,
        onremove: true,
        filter(event, player) {
          return player.getStorage("clanlianhe_effect").includes(event.player) && event.clanlianhe_check;
        },
        marktext: "\u8FDE",
        intro: { content: (storage = [], player) => `\u5DF2\u9009\u62E9\u76EE\u6807\uFF1A${get.translation(storage.toUniqued())}` },
        async content(event, trigger, player) {
          player.unmarkAuto(event.name, [trigger.player]);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
          if (trigger.name == "die") {
            return;
          }
          if (trigger.player.hasHistory("gain", (evt) => {
            return evt.getParent().name == "draw" && evt.getParent("phaseUse") == trigger;
          })) {
            return;
          }
          player.logSkill(event.name, trigger.player);
          let num = 0;
          trigger.player.getHistory("gain", (evt) => {
            if (evt.getParent("phaseUse") != trigger) {
              return false;
            }
            num += evt.cards.length;
            return false;
          });
          num = Math.min(num, 3);
          let result;
          if (num <= 1) {
            result = { bool: false };
          } else {
            const pos = player == trigger.player ? "e" : "he";
            result = await trigger.player.chooseCard(`\u8FDE\u548C\uFF1A\u4EA4\u7ED9${get.translation(player)}${get.cnNumber(num - 1)}\u5F20\u724C\uFF0C\u6216\u70B9\u201C\u53D6\u6D88\u201D\u4EE4\u5176\u6478${get.cnNumber(num + 1)}\u5F20\u724C`, num - 1, pos).set("ai", (card) => {
              if (get.event().draw) {
                return 0;
              }
              return 5 - get.value(card);
            }).set("draw", get.attitude(trigger.player, player) >= 0).forResult();
          }
          if (result.bool) {
            await trigger.player.give(result.cards, player);
          } else {
            await player.draw(num + 1);
          }
        }
      }
    }
  },
  clanhuanjia: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    direct: true,
    async content(event, trigger, player) {
      var _a;
      let result;
      let target;
      let winner;
      let cards = [];
      let card;
      result = await player.chooseTarget(get.prompt("clanhuanjia"), "\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\uFF0C\u8D62\u7684\u89D2\u8272\u53EF\u4EE5\u4F7F\u7528\u4E00\u5F20\u62FC\u70B9\u724C\u3002\u7136\u540E\u82E5\u6B64\u724C\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u83B7\u5F97\u53E6\u4E00\u5F20\u62FC\u70B9\u724C\uFF0C\u5426\u5219\u4F60\u5931\u53BB\u4E00\u4E2A\u6280\u80FD", (card2, player2, target2) => {
        return player2.canCompare(target2);
      }).set("ai", (target2) => {
        const player2 = _status.event.player;
        if (get.attitude(player2, target2) <= 0) {
          const hs = player2.getCards("h").sort((a, b) => get.number(b) - get.number(a));
          const ts = target2.getCards("h").sort((a, b) => get.number(b) - get.number(a));
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (get.number(hs[0]) > get.number(ts[0]) && !get.tag(hs[0], "damage") && player2.hasValueTarget(hs[0])) {
            return 1;
          }
          return Math.random() - 0.4;
        }
        return 0;
      }).forResult();
      if (!result.bool || !((_a = result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      [target] = result.targets;
      event.target = target;
      player.logSkill("clanhuanjia", target);
      result = await player.chooseToCompare(target).forResult();
      if (result.tie) {
        return;
      }
      winner = result.bool ? player : target;
      event.winner = winner;
      game.getGlobalHistory("cardMove", (evt) => {
        if (evt.getParent(3) == event) {
          cards.addArray(evt.cards.filterInD("d"));
        }
      });
      if (!cards.length) {
        return;
      }
      event.cards = cards;
      const cardsx = cards.filter((i) => get.position(i, true) == "d" && winner.hasUseTarget(i));
      if (cardsx.length) {
        result = await winner.chooseButton(["\u7F13\u988A\uFF1A\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u7684\u4E00\u5F20\u724C\uFF1F", cardsx]).set("filterButton", (button) => {
          return _status.event.player.hasUseTarget(button.link);
        }).set("ai", (button) => {
          let damage = 1;
          if (_status.event.att > 2 && get.tag(button.link, "damage")) {
            damage *= 2;
          }
          return _status.event.player.getUseValue(button.link) * damage + 0.1;
        }).set("att", get.attitude(winner, player)).forResult();
        if (result.bool) {
          [card] = result.links;
          event.card = card;
          cards.remove(card);
          winner.$gain2(card, false);
          await game.delayx();
          await winner.chooseUseTarget(true, card, false);
        } else {
          return;
        }
      }
      if (game.hasPlayer2((current) => {
        return current.hasHistory("sourceDamage", (evt) => evt.cards && evt.cards[0] == card);
      })) {
        const skills2 = player.getSkills(null, false, false).filter((skill) => {
          const info = get.info(skill);
          if (!info || get.is.empty(info) || info.charlotte) {
            return false;
          }
          return true;
        });
        result = await player.chooseControl(skills2).set(
          "choiceList",
          skills2.map((i) => {
            return '<div class="skill">\u3010' + get.translation(lib.translate[i + "_ab"] || get.translation(i).slice(0, 2)) + "\u3011</div><div>" + get.skillInfoTranslation(i, player, false) + "</div>";
          })
        ).set("displayIndex", false).set("prompt", "\u6064\u6C11\uFF1A\u5931\u53BB\u4E00\u4E2A\u6280\u80FD").set("ai", () => {
          let choices = _status.event.controls.slice();
          const value = (skill) => get.skillRank(skill, "in") + get.skillRank(skill, "out");
          choices = choices.map((skill) => [skill, value(skill)]);
          const list = choices.sort((a, b) => a[1] - b[1])[0];
          if (list[1] < 2) {
            return list[0];
          }
          if (_status.event.controls.includes("clanxumin")) {
            return "clanxumin";
          }
          return list[0];
        }).forResult();
        if (result.control) {
          await player.removeSkills(result.control);
        }
      } else {
        await player.gain(cards, "gain2");
      }
    },
    ai: {
      expose: 0.1
    }
  },
  //族荀谌
  clansankuang: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    locked: true,
    filter(event, player) {
      if (!game.hasPlayer((current) => current != player)) {
        return false;
      }
      const type = get.type2(event.card);
      return player.getRoundHistory("useCard", (evt) => get.type2(evt.card) == type).indexOf(event) == 0;
    },
    getNum(player) {
      return (player.countCards("ej") > 0) + player.isDamaged() + (Math.max(0, player.hp) < player.countCards("h"));
    },
    async cost(event, trigger, player) {
      const func = (event2, player2) => {
        const name = event2.skill;
        game.countPlayer((target) => {
          if (target != player2) {
            target.prompt(get.translation(name) + get.info(name).getNum(target));
          }
        });
      };
      if (event.player == game.me) {
        func(event, player);
      } else if (event.isOnline()) {
        player.send(func, event, player);
      }
      const cards = trigger.cards.filterInD("oe");
      event.result = await player.chooseTarget("\u4E09\u6047\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272", "\u4EE4\u5176\u4EA4\u7ED9\u4F60\u81F3\u5C11X\u5F20\u724C" + (cards.length ? "\uFF0C\u7136\u540E\u5176\u83B7\u5F97" + get.translation(cards) : "") + "\uFF08X\u4E3A\u4EE5\u4E0B\u6761\u4EF6\u4E2D\u5176\u6EE1\u8DB3\u7684\u9879\u6570\uFF1A\u573A\u4E0A\u6709\u724C\u3001\u5DF2\u53D7\u4F24\u3001\u4F53\u529B\u503C\u5C0F\u4E8E\u624B\u724C\u6570\uFF09", true, lib.filter.notMe).set("ai", (target) => {
        const { player: player2, goon } = get.event();
        const att = get.attitude(player2, target), num = lib.skill.clansankuang.getNum(target);
        if (num == 0) {
          return att;
        }
        if (goon) {
          return -att;
        }
        return -Math.sqrt(Math.abs(att)) - lib.skill.clansankuang.getNum(target);
      }).set(
        "goon",
        Math.max.apply(
          Math,
          trigger.cards.map((i) => get.value(i))
        ) <= 5 || trigger.cards.filterInD("oe").length == 0
      ).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target]
      } = event;
      const num = lib.skill.clansankuang.getNum(target), num2 = target.countCards("he");
      const cards = trigger.cards.filterInD("oe");
      const result = num2 == 0 ? { bool: false } : await target.chooseToGive(player, "he", num > 0, [Math.min(num2, num), Infinity], "allowChooseAll").set("ai", get.unuseful).set("prompt", num > 0 ? "\u662F\u5426\u4EA4\u7ED9" + get.translation(player) + "\u4EFB\u610F\u5F20\u724C" + (cards.length ? "\u5E76\u83B7\u5F97" + get.translation(cards) : "") + "\uFF1F" : "\u4EA4\u7ED9" + get.translation(player) + "\u81F3\u5C11" + get.cnNumber(num) + "\u5F20\u724C").forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.cards) == null ? void 0 : _a.length) || !cards.length) {
        return;
      }
      await game.delayx();
      if (trigger.cards.filterInD().length) {
        await target.gain(trigger.cards.filterInD(), "gain2", "bySelf");
      } else if (trigger.cards.filterInD("e").length) {
        await target.gain(trigger.cards.filterInD("e"), get.owner(trigger.cards.filterInD("e")[0]), "give");
      }
    },
    ai: {
      reverseOrder: true,
      skillTagFilter(player) {
        if (player.getHistory("useCard", (evt) => get.type(evt.card) == "equip").length > 0) {
          return false;
        }
      },
      effect: {
        target_use(card, player, target) {
          if (player == target && get.type(card) == "equip" && !player.getHistory("useCard", (evt) => get.type(evt.card) == "equip").length == 0) {
            return [1, 3];
          }
        }
      },
      threaten: 1.6
    }
  },
  clanbeishi: {
    init(player, skill) {
      if (player.getStorage(skill).length > 0) return;
      player.addSkill(skill + "_mark");
      const history = player.getAllHistory("useSkill", (evt) => evt.skill == "clansankuang");
      if (history.length) {
        const { targets } = history[0];
        player.markAuto(skill, targets);
      }
    },
    onremove: true,
    audio: 2,
    trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
    forced: true,
    filter(event, player) {
      var _a;
      if (player.isHealthy()) {
        return false;
      }
      const history = player.getAllHistory("useSkill", (evt2) => evt2.skill == "clansankuang");
      if (!history.length) {
        return false;
      }
      const target = history[0].targets[0];
      if (target.countCards("h")) {
        return false;
      }
      const evt = event.getl(target);
      return (_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.length;
    },
    async content(event, trigger, player) {
      await player.recover();
    },
    derivation: "clansankuang",
    ai: { combo: "clansankuang" },
    intro: { content: ["\u6BCF\u5F53$\u5931\u53BB\u6700\u540E\u7684\u624B\u724C\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B", '<span style="font-family:yuanli">\u201C\u5509\uFF0C\u6211\u672C\u8881\u6C0F\u6545\u540F\uFF0C\u53C8\u80FD\u505A\u4E9B\u4EC0\u4E48\u5462\u2026\u2026\u201D</span>'].join("<br><br>") },
    subSkill: {
      mark: {
        trigger: { player: "logSkillBegin" },
        silent: true,
        firstDo: true,
        filter(event, player) {
          const history = player.getAllHistory("useSkill", (evt) => evt.skill == "clansankuang");
          return history.map((evt) => evt.event).indexOf(event.getParent()) == 0;
        },
        async content(event, trigger, player) {
          player.markAuto("clanbeishi", trigger.targets);
        }
      }
    }
  },
  //族荀淑
  clanshenjun: {
    audio: 2,
    trigger: { global: "useCard" },
    forced: true,
    locked: false,
    filter(event, player) {
      return (event.card.name == "sha" || get.type(event.card) == "trick") && player.countCards("h", event.card.name) > 0;
    },
    async content(event, trigger, player) {
      const cards = player.getCards("h", trigger.card.name);
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u795E\u541B\u3011");
      player.markSkill("clanshenjun");
      player.addGaintag(cards, "clanshenjun");
      for (const name of lib.phaseName) {
        const evt = _status.event.getParent(name);
        if (!evt || evt.name != name) {
          continue;
        }
        player.addTempSkill("clanshenjun_viewAs", name + "After");
        break;
      }
    },
    marktext: "\u541B",
    intro: {
      markcount(storage, player) {
        return player.countCards("h", (card) => card.hasGaintag("clanshenjun"));
      },
      mark(dialog, content, player) {
        var cards = player.getCards("h", (card) => card.hasGaintag("clanshenjun"));
        if (cards.length) {
          dialog.addAuto(cards);
        } else {
          return "\u65E0\u5C55\u793A\u724C";
        }
      }
    },
    subSkill: {
      viewAs: {
        audio: "clanshenjun",
        trigger: { global: ["phaseZhunbeiEnd", "phaseJudgeEnd", "phaseDrawEnd", "phaseUseEnd", "phaseDiscardEnd", "phaseJieshuEnd"] },
        filter(event, player) {
          return player.countCards("h", (card) => card.hasGaintag("clanshenjun")) > 0;
        },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
          let result;
          const markedCards = player.getCards("h", (card) => card.hasGaintag("clanshenjun"));
          const list = [];
          const names = [];
          for (const card of markedCards) {
            const name = get.name(card);
            const nature = get.nature(card);
            let namex = name;
            if (nature && nature.length) {
              namex += nature;
              if (names.includes(namex)) {
                continue;
              }
              list.push([get.type(card), "", name, nature]);
            } else {
              if (names.includes(namex)) {
                continue;
              }
              list.push([get.type(card), "", name]);
            }
            names.push(namex);
          }
          list.sort((a, b) => {
            const del1 = lib.inpile.indexOf(a[2]) - lib.inpile.indexOf(b[2]);
            if (del1 !== 0) {
              return del1;
            }
            let a1 = 0;
            let b1 = 0;
            if (a.length > 3) {
              a1 = lib.nature.get(a) || 0;
            }
            if (b.length > 3) {
              b1 = lib.nature.get(b) || 0;
            }
            return a1 - b1;
          });
          result = await player.chooseButton(["\u662F\u5426\u5C06" + get.cnNumber(markedCards.length) + "\u5F20\u724C\u5F53\u4E0B\u5217\u4E00\u5F20\u724C\u4F7F\u7528\uFF1F", [list, "vcard"]]).set("ai", (button) => {
            return get.event().player.getUseValue({
              name: button.link[2],
              nature: button.link[3]
            });
          }).forResult();
          if (result.bool) {
            const name = result.links[0][2];
            const nature = result.links[0][3];
            const cards = player.getCards("h", (card) => card.hasGaintag("clanshenjun"));
            game.broadcastAll(
              (num, card) => {
                lib.skill.clanshenjun_backup.selectCard = num;
                lib.skill.clanshenjun_backup.viewAs = card;
              },
              cards.length,
              { name, nature }
            );
            const next = player.chooseToUse();
            next.set("openskilldialog", "\u5C06" + get.cnNumber(cards.length) + "\u5F20\u724C\u5F53\u505A" + (get.translation(nature) || "") + "\u3010" + get.translation(name) + "\u3011\u4F7F\u7528");
            next.set("norestore", true);
            next.set("addCount", false);
            next.set("_backupevent", "clanshenjun_backup");
            next.set("custom", {
              add: {},
              replace: { window() {
              } }
            });
            next.backup("clanshenjun_backup");
            await next;
          }
        }
      },
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        position: "hes",
        filterTarget: lib.filter.filterTarget,
        check: (card) => 6 - get.value(card),
        log: false
      }
    }
  },
  clanbalong: {
    audio: 2,
    trigger: { player: "changeHpAfter" },
    forced: true,
    filter(event, player) {
      if (event.changedHp == 0) {
        return false;
      }
      const evts = game.getGlobalHistory("changeHp", (evt) => evt.player == player && evt.changedHp != 0);
      if (evts.indexOf(event) !== 0) {
        return false;
      }
      const cards = player.getCards("h"), map = {};
      if (!cards.length) {
        return false;
      }
      for (const card of cards) {
        const type = get.type2(card);
        if (typeof map[type] != "number") {
          map[type] = 0;
        }
        map[type]++;
      }
      const list = [];
      for (let i in map) {
        if (map[i] > 0) {
          list.push([i, map[i]]);
        }
      }
      list.sort((a, b) => b[1] - a[1]);
      return list[0][0] == "trick" && (list.length == 1 || list[0][1] > list[1][1]);
    },
    async content(event, trigger, player) {
      await player.showHandcards(get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u516B\u9F99\u3011");
      await player.drawTo(game.countPlayer());
    }
  },
  //族荀粲
  clanyunshen: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player != target && target.isDamaged();
    },
    async content(event, trigger, player) {
      const { target } = event;
      await target.recover();
      const name = get.translation(target);
      const card = new lib.element.VCard({ name: "sha", nature: "ice", isCard: true });
      const result = await player.chooseControl().set("choiceList", [`${name}\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u51B0\u3010\u6740\u3011`, `\u4F60\u89C6\u4E3A\u5BF9${name}\u4F7F\u7528\u4E00\u5F20\u51B0\u3010\u6740\u3011`]).set("prompt", "\u71A8\u8EAB\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => _status.event.choice).set(
        "choice",
        (() => {
          const eff = get.effect(player, card, target, player);
          const eff2 = get.effect(target, card, player, player);
          return eff > eff2 ? "\u9009\u9879\u4E00" : "\u9009\u9879\u4E8C";
        })()
      ).forResult();
      const players = result.control == "\u9009\u9879\u4E8C" ? [player, target] : [target, player];
      if (players[0].canUse(card, players[1], false)) {
        await players[0].useCard(card, players[1], false, "noai");
      }
    },
    ai: {
      order: 10,
      expose: 0.2,
      result: {
        player(player, target) {
          const card = new lib.element.VCard({ name: "sha", nature: "ice", isCard: true });
          let list = [];
          if (player.canUse(card, target, false)) {
            list.push(get.effect(target, card, player, player));
          }
          if (target.canUse(card, player, false)) {
            list.push(get.effect(player, card, target, player));
          }
          if (!list.length) {
            list.push(0);
          }
          return get.recoverEffect(target, player, player) + Math.max(...list);
        }
      }
    }
  },
  clanshangshen: {
    audio: 2,
    trigger: { global: "damageEnd" },
    filter(event, player) {
      if (!event.hasNature() || !event.player.isIn()) {
        return false;
      }
      return game.countPlayer2((current) => {
        return current.hasHistory("damage", (evt) => {
          return evt.hasNature() && evt != event;
        });
      }) == 0;
    },
    logTarget: "player",
    check(event, player) {
      if (get.attitude(player, event.player) <= 2) {
        return false;
      }
      if (event.player.countCards("h") >= 4) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      await player.executeDelayCardEffect("shandian");
      await trigger.player.drawTo(4);
    },
    ai: { expose: 0.25 }
  },
  clanfenchai: {
    audio: 2,
    init(player) {
      if (player.getStorage("clanfenchai").length > 0) {
        return;
      }
      var history = player.getHistory("useSkill", (evt2) => {
        if (evt2.type != "player") {
          return false;
        }
        var skill = get.sourceSkillFor(evt2), targets2 = evt2.targets;
        var info = get.info(skill);
        if (!info || info.charlotte) {
          return false;
        }
        if (targets2 && targets2.length) {
          if (targets2.filter((i) => player.differentSexFrom(i)).length > 0) {
            return true;
          }
        }
        return false;
      });
      if (history.length) {
        var evt = history[0], targets = evt.targets;
        player.markAuto(
          "clanfenchai",
          targets.filter((i) => player.differentSexFrom(i))
        );
      }
    },
    trigger: {
      player: ["logSkillBegin", "useSkill"]
    },
    forced: true,
    silent: true,
    onremove: true,
    marktext: "\u9497",
    intro: {
      content: (storage, player) => "\u5BF9\u8C61\uFF1A" + get.translation(storage)
    },
    group: "clanfenchai_audio",
    filter(event, player) {
      if (event.type != "player") {
        return false;
      }
      var targets = event.targets;
      if (!targets || !targets.length) {
        return false;
      }
      var info = get.info(get.sourceSkillFor(event));
      if (!info || info.charlotte) {
        return false;
      }
      if (player.getStorage("clanfenchai").length != 0) {
        return false;
      }
      return targets.filter((i) => player.differentSexFrom(i)).length > 0;
    },
    async content(event, trigger, player) {
      player.markAuto(
        "clanfenchai",
        trigger.targets.filter((i) => player.differentSexFrom(i))
      );
    },
    subSkill: {
      audio: {
        audio: "clanfenchai",
        forced: true,
        trigger: { player: "judge" },
        filter(event, player) {
          return player.getStorage("clanfenchai").length;
        },
        async content(event, trigger, player) {
        }
      }
    },
    mod: {
      suit(card, suit) {
        var player = get.owner(card) || _status.event.player;
        if (!player || !player.judging || player.judging[0] != card) {
          return;
        }
        var storage = player.getStorage("clanfenchai");
        if (!storage.length) {
          return;
        }
        return storage.filter((i) => i.isIn()).length > 0 ? "heart" : "spade";
      }
    }
  },
  //族荀采
  clanlieshi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return !player.isDisabledJudge() || player.countCards("h", (card) => ["sha", "shan"].includes(get.name(card))) > 0;
    },
    chooseButton: {
      dialog(event, player) {
        var dialog = ui.create.dialog("\u70C8\u8A93\uFF1A\u9009\u62E9\u4E00\u9879", "hidden");
        dialog.add([lib.skill.clanlieshi.choices.slice(), "textbutton"]);
        return dialog;
      },
      filter(button, player) {
        var link = button.link;
        if (link == "damage") {
          return !player.isDisabledJudge();
        }
        var num = player.countCards("h", link);
        return num > 0 && num == player.getDiscardableCards(player, "h").filter((i) => get.name(i) == link).length;
      },
      check(button) {
        var player = _status.event.player;
        switch (button.link) {
          case "damage":
            if (get.damageEffect(player, player, player, "fire") >= 0) {
              return 10;
            }
            if (player.hp >= Math.max(2, 3 - player.getFriends().length) && game.countPlayer((current) => get.attitude(player, current) < 0 && current.countCards("h", (card) => ["sha", "shan"].includes(get.name(card))))) {
              return 0.8 + Math.random();
            }
            return 0;
          case "shan":
            if (player.countCards("h", "shan") == 1) {
              return 8 + Math.random();
            }
            return 1 + Math.random();
          case "sha":
            if (player.countCards("h", "sha") == 1) {
              return 8 + Math.random();
            }
            return 0.9 + Math.random();
        }
      },
      backup(links) {
        var next = get.copy(lib.skill["clanlieshi_backupx"]);
        next.choice = links[0];
        return next;
      },
      prompt(links) {
        if (links[0] == "damage") {
          return "\u5E9F\u9664\u5224\u5B9A\u533A\u5E76\u53D7\u52301\u70B9\u706B\u7130\u4F24\u5BB3";
        }
        return "\u5F03\u7F6E\u6240\u6709\u3010" + get.translation(links[0]) + "\u3011";
      }
    },
    choices: [
      ["damage", "\u5E9F\u9664\u5224\u5B9A\u533A\u5E76\u53D7\u52301\u70B9\u706B\u7130\u4F24\u5BB3"],
      ["shan", "\u5F03\u7F6E\u6240\u6709\u3010\u95EA\u3011"],
      ["sha", "\u5F03\u7F6E\u6240\u6709\u3010\u6740\u3011"]
    ],
    ai: {
      order(item, player) {
        if (!player) {
          return;
        }
        var eff = get.damageEffect(player, player, player, "fire"), disabled = !player.isDisabledJudge();
        if ((player.countCards("h", "sha") == 1 || player.countCards("h", "shan") == 1) && eff < 0 && !disabled) {
          return 8;
        } else if (eff >= 0 && !disabled) {
          return 5.8;
        }
        if (!disabled && !player.countCards("h", (card) => ["sha", "shan"].includes(get.name(card)))) {
          if ((!player.hasSkill("clanhuanyin") || !player.canSave(player)) && player.hp <= 1) {
            return 0;
          }
          if (player.canSave(player) && player.hp == 1 && player.countCards("h") <= 1) {
            return 2.6;
          }
          if (player.hp < Math.max(2, 3 - player.getFriends().length) || !game.countPlayer((current) => get.attitude(player, current) < 0 && current.countCards("h", (card) => ["sha", "shan"].includes(get.name(card))))) {
            return 0;
          }
        }
        return 2.5;
      },
      expose: 0.2,
      result: { player: 1 }
    },
    subSkill: {
      backup: {},
      backupx: {
        audio: "clanlieshi",
        selectCard: -1,
        selectTarget: -1,
        filterCard: () => false,
        filterTarget: () => false,
        multitarget: true,
        async content(event, trigger, player) {
          const choice = lib.skill.clanlieshi_backup.choice;
          if (choice == "damage") {
            await player.damage("fire");
            if (!player.isDisabledJudge()) {
              player.disableJudge();
            }
          } else {
            const cards = player.getCards("h", choice);
            if (cards.length) {
              await player.discard(cards);
            }
          }
          if (!player.isIn() || !game.hasPlayer((current) => current != player)) {
            return;
          }
          let result = await player.chooseTarget("\u70C8\u8A93\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u53E6\u4E00\u9879", lib.filter.notMe, true).set("ai", (target2) => {
            const player2 = _status.event.player;
            const chosen = _status.event.getParent().choice;
            const att = get.attitude(player2, target2);
            if (chosen == "damage") {
              if (att > 0) {
                return 0;
              }
              return -att / 2 + target2.countCards("h", (card) => ["sha", "shan"].includes(get.name(card)));
            }
            return get.damageEffect(target2, player2, player2, "fire");
          }).set("choice", choice).forResult();
          if (!result.bool) {
            return;
          }
          const target = result.targets[0];
          player.line(target, "fire");
          const list = [];
          let choiceList = lib.skill.clanlieshi.choices.slice();
          choiceList = choiceList.map((link, ind, arr) => {
            let text = link[1];
            let ok = true;
            if (arr[ind][0] == choice) {
              text += "\uFF08" + get.translation(player) + "\u5DF2\u9009\uFF09";
              ok = false;
            }
            if (ind == 0) {
              if (target.isDisabledJudge()) {
                ok = false;
              }
            } else if (ind > 0) {
              const name = ind == 1 ? "shan" : "sha";
              if (!target.countCards("h", name)) {
                ok = false;
              }
            }
            if (!ok) {
              text = '<span style="opacity:0.5">' + text + "</span>";
            } else {
              list.push("\u9009\u9879" + get.cnNumber(ind + 1, true));
            }
            return text;
          });
          if (!list.length) {
            game.log(target, "\u6CA1\u6709\u80FD\u6267\u884C\u7684\u9009\u9879");
            return;
          }
          result = await target.chooseControl(list).set("choiceList", choiceList).set("ai", () => {
            const controls = _status.event.controls.slice();
            const player2 = _status.event.player;
            const user = _status.event.getParent().player;
            if (controls.length == 1) {
              return controls[0];
            }
            if (controls.includes("\u9009\u9879\u4E00") && get.damageEffect(player2, user, player2, "fire") >= 0) {
              return "\u9009\u9879\u4E00";
            }
            if (controls.includes("\u9009\u9879\u4E00") && player2.hp <= 2 && player2.countCards("h", (card) => ["sha", "shan"].includes(get.name(card))) <= 3) {
              controls.remove("\u9009\u9879\u4E00");
            }
            if (controls.length == 1) {
              return controls[0];
            }
            if (player2.getCards("h", "sha").reduce((p, c) => p + get.value(c, player2), 0) > player2.getCards("h", "sha").reduce((p, c) => p + get.value(c, player2), 0)) {
              if (controls.includes("\u9009\u9879\u4E09")) {
                return "\u9009\u9879\u4E09";
              }
            } else if (controls.includes("\u9009\u9879\u4E8C")) {
              return "\u9009\u9879\u4E8C";
            }
            return controls.randomGet();
          }).forResult();
          if (result.control == "\u9009\u9879\u4E00") {
            if (!target.isDisabledJudge()) {
              target.disableJudge();
            }
            await target.damage("fire");
          } else {
            const cards = target.getCards("h", result.control == "\u9009\u9879\u4E8C" ? "shan" : "sha");
            if (cards.length) {
              await target.discard(cards);
            }
          }
        }
      }
    }
  },
  clandianzhan: {
    audio: 2,
    intro: {
      content: "\u5DF2\u4F7F\u7528\u8FC7\u7684\u82B1\u8272\uFF1A$",
      onunmark: true
    },
    trigger: { player: "useCardAfter" },
    forced: true,
    filter(event, player) {
      if (!lib.suit.includes(get.suit(event.card))) {
        return false;
      }
      const suit = get.suit(event.card);
      if (player.getRoundHistory("useCard", (evt) => get.suit(evt.card) == suit).indexOf(event) != 0) {
        return false;
      }
      return event.targets && event.targets.length == 1 && !event.targets[0].isLinked() || player.hasCard((card) => get.suit(card) == get.suit(event.card) && player.canRecast(card), "h");
    },
    async content(event, trigger, player) {
      let linked = false;
      let recasted = false;
      if (trigger.targets && trigger.targets.length === 1 && !trigger.targets[0].isLinked()) {
        await trigger.targets[0].link(true);
        linked = true;
      }
      const cards = player.getCards("h", (card) => get.suit(card) === get.suit(trigger.card) && player.canRecast(card));
      if (cards.length > 0) {
        await player.recast(cards);
        recasted = true;
      }
      if (linked && recasted) {
        await player.draw();
      }
    },
    group: "clandianzhan_count",
    subSkill: {
      count: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          let suit = get.suit(event.card);
          return lib.suits.includes(suit) && !player.getStorage("clandianzhan").includes(suit);
        },
        forced: true,
        silent: true,
        async content(event, trigger, player) {
          const suits = player.getRoundHistory("useCard", (evt) => {
            return lib.suits.includes(get.suit(evt.card));
          }).reduce((list, evt) => {
            return list.add(get.suit(evt.card));
          }, []).sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
          if (!player.storage.clandianzhan) {
            player.when({ global: "roundStart" }).step(async () => {
              delete player.storage.clandianzhan;
              player.unmarkSkill("clandianzhan");
            });
          }
          player.storage.clandianzhan = suits;
          player.markSkill("clandianzhan");
        }
      }
    },
    init(player) {
      let suits = player.getRoundHistory("useCard", (evt) => {
        return lib.suits.includes(get.suit(evt.card));
      }).reduce((list, evt) => {
        return list.add(get.suit(evt.card));
      }, []).sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
      if (suits.length) {
        if (!player.storage.clandianzhan) {
          player.when({ global: "roundStart" }).step(async () => {
            delete player.storage.clandianzhan;
            player.unmarkSkill("clandianzhan");
          });
        }
        player.storage.clandianzhan = suits;
        player.markSkill("clandianzhan");
      }
    }
  },
  clanhuanyin: {
    audio: 2,
    trigger: { player: "dying" },
    forced: true,
    check: () => true,
    filter(event) {
      return event.player.countCards("h") < 4;
    },
    async content(event, trigger, player) {
      await player.drawTo(4);
    }
  },
  clandaojie: {
    audio: 2,
    audioname: ["clan_xunshu", "clan_xunchen", "clan_xuncai", "clan_xuncan", "clan_xunyou", "clan_xunyu", "clan_xunshuang", "clan_xunshi", "clan_xunguan"],
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return get.type(event.card, null, false) == "trick" && !get.tag(event.card, "damage") && event.cards.filterInD().length > 0 && player.getHistory("useCard", (evt) => {
        return get.type(evt.card, null, false) == "trick" && !get.tag(evt.card, "damage");
      }).indexOf(event) == 0;
    },
    forced: true,
    clanSkill: true,
    async content(event, trigger, player) {
      var _a, _b;
      const skills2 = player.getSkills(null, false, false).filter((skill) => {
        let info = get.info(skill);
        if (!info || info.charlotte || !get.is.locked(skill) || get.skillInfoTranslation(skill, player).length == 0) {
          return false;
        }
        return true;
      });
      let result;
      if (!skills2.length) {
        result = { bool: false };
      } else {
        result = await player.chooseButton(["\u8E48\u8282\uFF1A\u5931\u53BB\u4E00\u4E2A\u9501\u5B9A\u6280\uFF0C\u6216\u70B9\u201C\u53D6\u6D88\u201D\u5931\u53BB1\u70B9\u4F53\u529B", [skills2, "skill"]]).set("displayIndex", false).set("ai", (button) => {
          var _a2, _b2;
          const player2 = get.player();
          const skills3 = get.event().listx.slice();
          skills3.removeArray(["clanbaichu"]);
          const { link } = button;
          if (!skills3.includes(link)) {
            return 0;
          }
          const info = get.info(link);
          if (((_a2 = info == null ? void 0 : info.ai) == null ? void 0 : _a2.neg) || ((_b2 = info == null ? void 0 : info.ai) == null ? void 0 : _b2.halfneg)) {
            return 3;
          }
          if (get.effect(player2, { name: "losehp" }, player2, player2) >= 0 || player2.hp > 3 || player2.countCards("hs", (card) => player2.canSaveCard(card, player2))) {
            return 0;
          }
          if (Math.random() < 0.75 && link == "clandaojie") {
            if (player2.hasSkill("clanbaichu")) return 0;
            return 2;
          } else if (get.event().removeSkillCheck) {
            return 100 - get.skillRank(link);
          }
          return 0;
        }).set("listx", skills2).set("removeSkillCheck", player.hp < 2 && !player.countCards("hs", (card) => get.tag(card, "save"))).forResult();
      }
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        await player.removeSkills(result.links);
      } else {
        await player.loseHp();
      }
      const targets = game.filterPlayer((current) => current == player || current.hasClan("\u988D\u5DDD\u8340\u6C0F"));
      if (!targets.length || !trigger.cards.someInD()) {
        return;
      }
      result = targets.length == 1 ? { bool: true, targets } : await player.chooseTarget("\u8E48\u8282\uFF1A\u5C06" + get.translation(trigger.cards.filterInD()) + "\u4EA4\u7ED9\u4E00\u540D\u988D\u5DDD\u8340\u6C0F\u89D2\u8272", true, (card, player2, target) => {
        return target == player2 || target.hasClan("\u988D\u5DDD\u8340\u6C0F");
      }).set("ai", (target) => get.attitude(get.player(), target)).forResult();
      if ((result == null ? void 0 : result.bool) && ((_b = result == null ? void 0 : result.targets) == null ? void 0 : _b.length)) {
        const target = result.targets[0];
        player.line(target, "green");
        if (trigger.cards.someInD()) {
          await target.gain(trigger.cards.filterInD(), player, "gain2");
        }
      }
    }
  },
  //族吴班
  clanzhanding: {
    audio: 2,
    enable: "chooseToUse",
    viewAsFilter(player) {
      return player.countCards("hes") > 0;
    },
    viewAs: { name: "sha" },
    filterCard: true,
    position: "hes",
    selectCard: [1, Infinity],
    check(card) {
      return 6 - ui.selected.cards.length - get.value(card);
    },
    allowChooseAll: true,
    onuse(links, player) {
      lib.skill.chenliuwushi.change(player, -1);
      player.addTempSkill("clanzhanding_effect");
    },
    ai: {
      order: 1,
      respondSha: true,
      skillTagFilter(player) {
        return player.countCards("hes") > 0;
      }
    },
    subSkill: {
      effect: {
        trigger: { player: "useCardAfter" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.skill == "clanzhanding";
        },
        async content(event, trigger, player) {
          if (player.hasHistory("sourceDamage", (evt) => evt.card == trigger.card)) {
            const num1 = player.countCards("h");
            const num2 = player.getHandcardLimit();
            if (num1 < num2) {
              await player.draw({ num: num2 - num1 });
            } else if (num1 > num2) {
              const num = Math.min(num1 - num2, player.countDiscardableCards(player, "h"));
              if (num > 0) {
                await player.chooseToDiscard(num, "h", true, "allowChooseAll");
              }
            }
          } else if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card;
            const name = trigger.card.name;
            if (typeof stat[name] == "number") {
              stat[name]--;
            }
          }
        }
      }
    }
  },
  //族吴苋
  clanyirong: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      var num1 = player.countCards("h"), num2 = player.getHandcardLimit();
      return num1 != num2;
    },
    selectCard() {
      var player = _status.event.player;
      var num1 = player.countCards("h"), num2 = player.getHandcardLimit();
      if (num1 > num2) {
        return num1 - num2;
      }
      return [0, 1];
    },
    filterCard(card, player) {
      var num1 = player.countCards("h"), num2 = player.getHandcardLimit();
      return num1 > num2;
    },
    check(card) {
      var player = _status.event.player;
      if (player.countCards("h", function(card2) {
        return lib.skill.clanyirong.checkx(card2) > 0;
      }) + 1 < player.countCards("h") - player.getHandcardLimit()) {
        return 0;
      }
      return lib.skill.clanyirong.checkx(card);
    },
    checkx(card) {
      var num = 1;
      if (_status.event.player.getUseValue(card, null, true) <= 0) {
        num = 1.5;
      }
      return (15 - get.value(card)) * num;
    },
    prompt() {
      var player = _status.event.player;
      var num1 = player.countCards("h"), num2 = player.getHandcardLimit();
      var str = '<span class="text center">';
      if (num1 > num2) {
        str += "\u5F03\u7F6E" + get.cnNumber(num1 - num2) + "\u5F20\u724C\uFF0C\u7136\u540E\u624B\u724C\u4E0A\u9650+1\u3002";
      } else {
        str += "\u6478" + get.cnNumber(num2 - num1) + "\u5F20\u724C\uFF0C\u7136\u540E\u624B\u724C\u4E0A\u9650-1\u3002";
      }
      str += "<br>\u203B\u5F53\u524D\u624B\u724C\u4E0A\u9650\uFF1A" + num2;
      var num3 = (_status.event.getParent().phaseIndex || 0) + 1;
      if (num3 > 0) {
        str += "\uFF1B\u9636\u6BB5\u6570\uFF1A" + num3;
      }
      str += "</span>";
      return str;
    },
    async content(event, trigger, player) {
      const { cards } = event;
      if (cards.length) {
        lib.skill.chenliuwushi.change(player, 1);
        return;
      }
      const num1 = player.countCards("h");
      const num2 = player.getHandcardLimit();
      if (num1 < num2) {
        await player.draw(num2 - num1);
      }
      lib.skill.chenliuwushi.change(player, -1);
    },
    ai: {
      order(item, player) {
        var num = player.getHandcardLimit(), numx = (_status.event.getParent().phaseIndex || 0) + 1;
        if (num == 5 && numx == 4 && player.getStat("skill").clanyirong) {
          return 0;
        }
        if (player.countCards("h") == num + 1 && num != 2 && (num <= 4 || num > 4 && numx > 4)) {
          return 10;
        }
        return 0.5;
      },
      result: { player: 1 },
      threaten: 5
    }
  },
  clanguixiang: {
    audio: 2,
    trigger: { player: "phaseChange" },
    forced: true,
    filter(event, player) {
      if (event.phaseList[event.num].startsWith("phaseUse")) {
        return false;
      }
      const num1 = player.getHandcardLimit() - 1, num2 = event.num - player.getHistory("skipped").length;
      return num1 == num2;
    },
    async content(event, trigger, player) {
      trigger.phaseList[trigger.num] = `phaseUse|${event.name}`;
      await game.delayx();
    }
  },
  clanmuyin: {
    audio: 2,
    clanSkill: true,
    audioname: ["clan_wuxian", "clan_wuban", "clan_wukuang", "clan_wuqiao"],
    trigger: { player: "phaseBegin" },
    isMax(player) {
      var num = player.getHandcardLimit();
      return !game.hasPlayer(function(current) {
        return current != player && current.getHandcardLimit() > num;
      });
    },
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return (current == player || current.hasClan("\u9648\u7559\u5434\u6C0F")) && !lib.skill.clanmuyin.isMax(current);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt("clanmuyin"), "\u4EE4\u4E00\u540D\u9648\u7559\u5434\u6C0F\u89D2\u8272\u7684\u624B\u724C\u4E0A\u9650+1", (card, player2, current) => {
        return (current == player2 || current.hasClan("\u9648\u7559\u5434\u6C0F")) && !lib.skill.clanmuyin.isMax(current);
      }).set("ai", (target) => {
        return get.attitude(_status.event.player, target);
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.logSkill("clanmuyin", target);
        lib.skill.chenliuwushi.change(target, 1);
        await game.delayx();
      }
    }
  },
  chenliuwushi: {
    charlotte: true,
    change(player, num) {
      player.addSkill("chenliuwushi");
      var info = player.storage;
      if (typeof info.chenliuwushi != "number") {
        info.chenliuwushi = 0;
      }
      info.chenliuwushi += num;
      if (info.chenliuwushi == 0) {
        player.unmarkSkill("chenliuwushi");
      } else {
        player.markSkill("chenliuwushi");
      }
      if (num >= 0) {
        game.log(player, "\u7684\u624B\u724C\u4E0A\u9650", "#y+" + num);
      } else {
        game.log(player, "\u7684\u624B\u724C\u4E0A\u9650", "#g" + num);
      }
    },
    mod: {
      maxHandcard(player, num) {
        var add = player.storage.chenliuwushi;
        if (typeof add == "number") {
          return num + add;
        }
      }
    },
    markimage: "image/card/handcard.png",
    intro: {
      content(num, player) {
        var str = "<li>\u624B\u724C\u4E0A\u9650";
        if (num >= 0) {
          str += "+";
        }
        str += num;
        str += "<br><li>\u5F53\u524D\u624B\u724C\u4E0A\u9650\uFF1A";
        str += player.getHandcardLimit();
        return str;
      }
    }
  }
};
var skill_default = skills;
export {
  skill_default as default
};
