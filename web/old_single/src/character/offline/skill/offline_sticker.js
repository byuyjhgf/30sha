import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //桌游志贴纸
  spyinzhi: {
    trigger: { player: "damageEnd" },
    frequent: true,
    filter(event, player) {
      return event.num > 0;
    },
    getIndex: (event) => event.num,
    async content(event, trigger, player) {
      var _a;
      let cards = get.cards(2);
      await game.cardsGotoOrdering(cards);
      await player.showCards(cards);
      const { source } = trigger;
      let count = cards.filter((card) => get.suit(card) === "spade").length;
      while (count-- && (source == null ? void 0 : source.isIn()) && game.hasPlayer((current) => current !== source && source.countGainableCards(current, "h"))) {
        const result = await player.chooseTarget(`\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97${get.translation(source)}\u7684\u4E00\u5F20\u624B\u724C`, (card, player2, target2) => {
          const source2 = get.event().source;
          return target2 !== source2 && source2.countGainableCards(target2, "h");
        }).set("source", source).set("ai", (target2) => {
          const { player: player2, source: source2 } = get.event();
          return get.effect(target2, { name: "shunshou_copy", position: "h" }, source2, player2);
        }).forResult();
        if (!((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
          continue;
        }
        const [target] = result.targets;
        player.line([source, target], "green");
        if (source.countGainableCards(target, "h")) {
          await target.gainPlayerCard(source, "h", true);
        }
      }
      cards = cards.filter((card) => get.suit(card) !== "spade");
      if (cards.length) {
        await player.gain(cards, "gain2", "log");
      }
    }
  },
  spmingjian: {
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      return player.hasCards("he");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard({
        prompt: get.prompt2("spmingjian", trigger.player),
        position: "he",
        ai: (card) => {
          if (get.attitude(player, trigger.player) > 0 && trigger.player.countCards("j") > 0) {
            return 5 - get.value(card);
          }
          return -1;
        },
        filterCard: (card, cardPlayer, chooseEvent) => get.position(card) !== "e" || lib.filter.cardDiscardable(card, cardPlayer, chooseEvent)
      }).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const card = event.cards[0];
      let index;
      if (get.position(card) === "e") {
        index = 0;
      } else if (!lib.filter.cardDiscardable(card, player, event)) {
        index = 1;
      } else {
        const name = get.translation(trigger.player);
        const controlResult = await player.chooseControl({
          choiceList: [`\u4EE4${name}\u8DF3\u8FC7\u672C\u56DE\u5408\u7684\u5224\u5B9A\u9636\u6BB5`, `\u4EE4${name}\u4E8E\u672C\u56DE\u5408\u7684\u5224\u5B9A\u4E2D\u4E0D\u89E6\u53D1\u300C\u5224\u5B9A\u7ED3\u679C\u751F\u6548\u524D\u300D\u7684\u65F6\u673A`],
          ai: () => 0
        }).forResult();
        index = controlResult.index;
      }
      if (index === 0) {
        const discardEvent = player.discard({ cards: [card] });
        trigger.player.skip("phaseJudge");
        await discardEvent;
        return;
      }
      const expansionEvent = trigger.player.addToExpansion({
        cards: [card],
        source: player,
        animate: "giveAuto",
        gaintag: ["spmingjian_charlotte"]
      });
      trigger.player.addSkill("spmingjian_charlotte");
      await expansionEvent;
    },
    ai: {
      expose: 0.25
    }
  },
  spmingjian_charlotte: {
    trigger: { player: ["judgeBefore", "phaseAfter"] },
    forced: true,
    firstDo: true,
    silent: true,
    popup: false,
    charlotte: true,
    sourceSkill: "spmingjian",
    async content(event, trigger, player) {
      if (trigger.name === "phase") {
        player.removeSkill(event.name);
      } else {
        trigger.noJudgeTrigger = true;
      }
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile({ cards });
      }
    },
    marktext: "\u9274",
    intro: {
      name: "\u660E\u9274",
      content: "expansion",
      markcount: "expansion"
    }
  },
  spshude: {
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    filter(event, player) {
      return player.countCards("h") < player.maxHp;
    },
    async content(event, trigger, player) {
      await player.drawTo(player.maxHp);
    }
  },
  spfuluan: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player.inRange(target);
    },
    selectCard: 3,
    position: "he",
    check(card) {
      return 5 - get.value(card);
    },
    complexCard: true,
    filterCard(card, player) {
      if (!ui.selected.cards.length) {
        return player.countCards("he", { suit: get.suit(card) }) > 2;
      }
      return get.suit(card) === get.suit(ui.selected.cards[0]);
    },
    async content(event, trigger, player) {
      await event.target.turnOver();
      await player.addTempSkill("spfuluan2");
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          if (target.isTurnedOver()) {
            return 2;
          }
          return -1;
        }
      }
    }
  },
  spfuluan2: {
    mod: {
      cardEnabled(card) {
        if (card.name === "sha") {
          return false;
        }
      }
    }
  },
  spzhaoxin: {
    trigger: { player: "phaseDrawEnd" },
    check(event, player) {
      return player.getUseValue({ name: "sha", isCard: true }) > 0;
    },
    filter(event, player) {
      return player.hasCards("h");
    },
    async content(event, trigger, player) {
      await player.showHandcards();
      await player.chooseUseTarget({
        card: get.autoViewAs({ name: "sha" }),
        addCount: false
      });
    }
  },
  splanggu: {
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return get.itemtype(event.source) === "player";
    },
    logTarget: "source",
    async content(event, trigger, player) {
      const result = await player.judge().forResult();
      if (!trigger.source.hasCards("h")) {
        return;
      }
      await player.discardPlayerCard({
        target: trigger.source,
        position: "h",
        selectButton: [1, Infinity],
        allowChooseAll: true,
        filterButton: (button) => get.suit(button.link) === get.event().suit,
        visible: true
      }).set("suit", result.suit);
    },
    group: "splanggu_rewrite"
  },
  splanggu_rewrite: {
    trigger: { player: "judge" },
    sourceSkill: "splanggu",
    filter(event, player) {
      var _a;
      return player.hasCards("hs") && ((_a = event.getParent()) == null ? void 0 : _a.name) === "splanggu";
    },
    direct: true,
    async content(event, trigger, player) {
      var _a;
      const cardResult = await player.chooseCard({
        prompt: `\u72FC\u987E\u7684\u5224\u5B9A\u7ED3\u679C\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C\u662F\u5426\u6253\u51FA\u4E00\u5F20\u624B\u724C\u8FDB\u884C\u4EE3\u66FF\uFF1F`,
        position: "hs",
        filterCard(card, player2) {
          const event2 = get.event();
          const mod2 = game.checkMod(card, player2, event2, "unchanged", "cardEnabled2", player2);
          if (mod2 !== "unchanged") {
            return Boolean(mod2);
          }
          const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
          if (mod !== "unchanged") {
            return Boolean(mod);
          }
          return true;
        },
        ai: () => -1
      }).forResult();
      if (!cardResult.bool || !((_a = cardResult.cards) == null ? void 0 : _a.length)) {
        return;
      }
      await player.respond({
        cards: cardResult.cards,
        highlight: true,
        skill: "splanggu",
        noOrdering: true
      });
      const judgedCard = trigger.player.judging[0];
      if (judgedCard.clone) {
        judgedCard.clone.classList.remove("thrownhighlight");
        game.broadcast((card) => {
          if (card.clone) {
            card.clone.classList.remove("thrownhighlight");
          }
        }, judgedCard);
        game.addVideo("deletenode", player, get.cardsInfo([judgedCard.clone]));
      }
      const discardEvent = game.cardsDiscard(judgedCard);
      trigger.player.judging[0] = cardResult.cards[0];
      trigger.orderingCards.addArray(cardResult.cards);
      game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cardResult.cards[0]);
      const delayEvent = game.delay(2);
      await discardEvent;
      await delayEvent;
    }
  },
  sphantong: {
    trigger: {
      player: "loseEnd"
    },
    frequent: true,
    filter(event, player) {
      var _a;
      return event.type === "discard" && ((_a = event.getParent(3)) == null ? void 0 : _a.name) === "phaseDiscard" && event.cards.filterInD("d").length > 0;
    },
    async content(event, trigger, player) {
      if (!player.storage.sphantong) {
        player.storage.sphantong = [];
      }
      const cards = trigger.cards.filterInD("d");
      player.storage.sphantong.addArray(cards);
      player.$gain2(cards);
      game.log(player, "\u5C06", cards, "\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A");
      player.markSkill("sphantong");
    },
    group: ["sphantong_gain"],
    derivation: ["hujia", "jijiang", "jiuyuan", "xueyi"],
    marktext: "\u8BCF",
    intro: {
      content: "cards",
      onunmark: "throw"
    }
  },
  sphantong_gain: {
    trigger: { global: "phaseBegin" },
    direct: true,
    sourceSkill: "sphantong",
    filter(event, player) {
      return player.storage.sphantong && player.storage.sphantong.length > 0;
    },
    async content(event, trigger, player) {
      const cardResult = await player.chooseButton({
        createDialog: [get.prompt("sphantong"), player.storage.sphantong],
        ai: () => {
          const player2 = get.event().player;
          if (_status.currentPhase === player2) {
            if ((player2.hasJudge("lebu") || player2.skipList.includes("phaseUse")) && game.hasPlayer((current) => current !== player2 && current.group === "qun")) {
              return 1;
            }
            if (!player2.hasJudge("lebu") && !player2.skipList.includes("phaseUse") && game.hasPlayer((current) => current !== player2 && current.group === "shu" && current.hasSha() && get.attitude(player2, current) > 0 && get.attitude(current, player2) > 0) && game.hasPlayer((target) => player2.canUse({ name: "sha" }, target) && get.effect(target, { name: "sha" }, player2, player2) > 0)) {
              return 1;
            }
          } else if (!player2.hasShan("all") && game.hasPlayer((current) => current !== player2 && current.group === "wei" && current.mayHaveShan(player2, "respond") && get.attitude(player2, current) > 0 && get.attitude(current, player2) > 0)) {
            return 1;
          }
          return -1;
        }
      }).forResult();
      if (!cardResult.bool) {
        return;
      }
      player.logSkill("sphantong");
      const card = cardResult.links[0];
      player.$throw(card);
      game.log(player, "\u5C06", card, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      player.storage.sphantong.remove(card);
      player[player.storage.sphantong.length > 0 ? "markSkill" : "unmarkSkill"]("sphantong");
      const discardEvent = game.cardsDiscard(card);
      const list = ["hujia", "jijiang", "jiuyuan", "xueyi"].filter((skill) => !player.hasSkill(skill));
      await discardEvent;
      if (!list.length) {
        return;
      }
      const controlResult = await player.chooseControl({
        controls: list,
        prompt: "\u9009\u62E9\u83B7\u5F97\u4EE5\u4E0B\u6280\u80FD\u4E2D\u7684\u4E00\u4E2A",
        ai: () => {
          const player2 = get.event().player;
          if (_status.currentPhase === player2) {
            if ((player2.hasJudge("lebu") || player2.skipList.includes("phaseUse")) && game.hasPlayer((current) => current !== player2 && current.group === "qun")) {
              return "xueyi";
            }
            if (!player2.hasJudge("lebu") && !player2.skipList.includes("phaseUse") && game.hasPlayer((current) => current !== player2 && current.group === "shu" && current.hasSha() && get.attitude(player2, current) > 0 && get.attitude(current, player2) > 0) && game.hasPlayer((target) => player2.canUse({ name: "sha" }, target) && get.effect(target, { name: "sha" }, player2, player2) > 0)) {
              return "jijiang";
            }
          } else if (!player2.hasShan("all") && game.hasPlayer((current) => current !== player2 && current.group === "wei" && current.mayHaveShan(player2, "respond") && get.attitude(player2, current) > 0 && get.attitude(current, player2) > 0)) {
            return "hujia";
          }
        }
      }).forResult();
      player.addTempSkills(controlResult.control);
    }
  },
  sphuangen: {
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      if (!event.isFirstTarget) {
        return false;
      }
      if (get.type(event.card) !== "trick") {
        return false;
      }
      if (get.info(event.card).multitarget) {
        return false;
      }
      if (event.targets.length < 2) {
        return false;
      }
      return player.hp > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("sphuangen"),
        selectTarget: [1, Math.min(player.hp, trigger.targets.length)],
        filterTarget: (_card, _player, target) => get.event().targets.includes(target),
        ai: (target) => -get.effect(target, trigger.card, trigger.player, player)
      }).set("targets", trigger.targets).forResult();
    },
    async content(event, trigger, player) {
      trigger.excluded.addArray(event.targets);
      await player.draw();
    },
    ai: { threaten: 3.5 },
    global: "sphuangen_ai",
    subSkill: {
      ai: {
        ai: {
          effect: {
            player_use(card, player) {
              var _a;
              if (typeof card !== "object" || !game.hasPlayer((target) => target.hasSkill("sphuangen") && (get.attitude(player, target) < 0 || get.attitude(target, player) < 0)) || game.countPlayer((target) => player.canUse(card, target)) < 2) {
                return;
              }
              if (((_a = get.info(card)) == null ? void 0 : _a.type) !== "trick") {
                return;
              }
              const select = get.info(card).selectTarget;
              let range;
              if (select === void 0) {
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
              if (range[1] === -1 || range[1] > 1 && ui.selected.targets && ui.selected.targets.length) {
                return "zeroplayertarget";
              }
            }
          }
        }
      }
    }
  },
  spyicong: {
    trigger: { player: "phaseDiscardEnd" },
    locked: false,
    filter(event, player) {
      return player.hasCards("he");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard({
        position: "he",
        selectCard: [1, player.countCards("he")],
        prompt: get.prompt2("spyicong"),
        allowChooseAll: true,
        ai: (card) => {
          if (card.name === "du") {
            return 10;
          }
          if (ui.selected.cards.length) {
            return -1;
          }
          return 4 - get.value(card);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      await player.addToExpansion({
        cards: event.cards,
        source: player,
        animate: "give",
        gaintag: ["spyicong"]
      });
    },
    mod: {
      globalTo(from, to, num) {
        return num + to.getExpansions("spyicong").length;
      }
    },
    marktext: "\u6248",
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile({ cards });
      }
    },
    intro: {
      name: "\u4E49\u4ECE",
      content(storage, player) {
        return `\u5171\u6709${get.cnNumber(player.getExpansions("spyicong").length)}\u5F20\u201C\u6248\u201D`;
      },
      markcount: "expansion"
    }
  },
  sptuji: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    locked: false,
    filter(event, player) {
      return player.hasExpansions("spyicong");
    },
    async content(event, trigger, player) {
      const cards = player.getExpansions("spyicong");
      const num = cards.length;
      player.addMark("sptuji2", num, false);
      player.addTempSkill("sptuji2");
      player.loseToDiscardpile({ cards });
      if (num <= 1) {
        await player.draw();
      }
    },
    ai: {
      combo: "spyicong"
    }
  },
  sptuji2: {
    onremove: true,
    charlotte: true,
    mod: {
      globalFrom(from, to, num) {
        return num - from.countMark("sptuji2");
      }
    },
    marktext: "\u7A81",
    intro: {
      name: "\u7A81\u9A91",
      content: "\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-#"
    }
  }
};
var offline_sticker_default = skills;
export {
  offline_sticker_default as default
};
