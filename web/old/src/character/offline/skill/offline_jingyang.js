import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  // 曹操
  jylijun: {
    trigger: { global: "damageEnd" },
    filter(event, player) {
      return event.player.isIn() && event.player.group === "wei";
    },
    check(event, player) {
      return get.effect(event.player, { name: "draw" }, player, player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.draw();
    }
  },
  jytongbei: {
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      return event.player.group !== "wei";
    },
    async cost(event, trigger, player) {
      const { player: target } = trigger;
      if (!target.countCards("he")) {
        event.result = await player.chooseBool(get.prompt2(event.skill, target)).set("choice", get.attitude(player, target) < 0).forResult();
      } else {
        const result = await player.chooseControl(lib.inpile.map((name) => get.type2(name)).unique(), "cancel2").set("prompt", get.prompt(event.skill, target)).set("ai", () => {
          const { player: player2, targetx, controls } = get.event();
          const att = get.attitude(player2, targetx);
          if (att > 0) {
            return "cancel2";
          }
          if (player2.hasSkillTag("viewHandcard", null, target, true)) {
            return controls.filter((type) => !targetx.countCards("he", { type })).randomGet();
          }
          const types = targetx.getCards("he", (card) => card.isKnownBy(player2)).map((name) => get.type2(name)).unique();
          if (types.length < controls.length) {
            return controls.removeArray(types).randomGet();
          }
          return controls.randomGet();
        }).set("targetx", target).forResult();
        event.result = {
          bool: (result == null ? void 0 : result.control) !== "cancel2",
          cost_data: result == null ? void 0 : result.control
        };
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const { player: target } = trigger;
      const { cost_data } = event;
      if (cost_data) {
        player.popup(cost_data);
        game.log(player, "\u58F0\u660E", `#g${get.translation(cost_data)}\u724C`);
      }
      let result;
      if (!cost_data || !target.countCards("he", { type: cost_data })) {
        result = { bool: false };
      } else {
        result = await target.chooseToGive(player, "he", { type: cost_data }, `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20${get.translation(cost_data)}\u724C\uFF0C\u5426\u5219\u6B64\u4F24\u5BB3+1`).set("ai", (card) => {
          const { player: player2, target: target2 } = get.event();
          const att = get.attitude(player2, target2);
          const eff = get.damageEffect(player2, target2, player2);
          if (eff > 0) {
            return 0;
          }
          return 7 - get.value(card);
        }).forResult();
      }
      if (!(result == null ? void 0 : result.bool)) {
        trigger.num++;
      }
    }
  },
  // 曹仁
  jybeirong: {
    enable: "phaseUse",
    usable: 1,
    filterCard: lib.filter.cardRecastable,
    selectCard: [1, Infinity],
    check(card) {
      return 6.5 - get.value(card);
    },
    discard: false,
    lose: false,
    delay: false,
    allowChooseAll: true,
    async content(event, trigger, player) {
      const { cards } = event;
      const num = cards.map((card) => get.suit(card)).toUniqued().length;
      await player.recast(cards);
      if (num >= player.getHp()) {
        await player.link();
      }
    },
    ai: {
      order: 10,
      result: { player: 1 }
    }
  },
  jyyujun: {
    trigger: { global: "damageBegin4" },
    filter(event, player) {
      return event.player.isLinked() && event.hasNature();
    },
    check(event, player) {
      return get.damageEffect(event.player, event.source, player, event.nature) * event.num < get.effect(player, { name: "losehp" }, player, player) + get.effect(player, { name: "draw" }, player, player) * 3;
    },
    async content(event, trigger, player) {
      await player.turnOver();
      await player.loseHp();
      await player.draw(3);
      trigger.cancel();
    }
  },
  // 诸葛亮
  jyqibian: {
    trigger: { global: ["roundStart", "roundEnd"] },
    filter(event, player, name) {
      return name === "roundStart" || player.getExpansions("jyqibian").length;
    },
    forced: true,
    async content(event, trigger, player) {
      if (event.triggername === "roundEnd") {
        const cards = player.getExpansions(event.name);
        if (cards.length) {
          await player.loseToDiscardpile(cards);
        }
      } else {
        const next = player.addToExpansion(get.cards(7), "gain2");
        next.gaintag.add(event.name);
        await next;
      }
    },
    marktext: "\u624D",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    ai: { combo: "jycailve" }
  },
  jycailve: {
    hiddenCard(player, name) {
      return lib.inpile.includes(name) && player.getExpansions("jyqibian").some((card) => get.name(card) === name);
    },
    enable: "chooseToUse",
    onChooseToUse(event) {
      if (!game.online && !event.jycailve_cards) {
        event.set("jycailve_cards", event.player.getExpansions("jyqibian"));
      }
    },
    filter(event, player) {
      if (!Array.isArray(event.jycailve_cards) || event.responded || event.jycailve) {
        return false;
      }
      return player.getExpansions("jyqibian").some((card) => event.filterCard(card, player, event));
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u624D\u8FA9", player.getExpansions("jyqibian"), "hidden");
      },
      filter(button, player) {
        const evt = get.event().getParent();
        return evt.filterCard(button.link, player, evt);
      },
      check(button) {
        const { link } = button;
        const player = get.player();
        if (get.event().getParent().type !== "phase") {
          return 1;
        }
        return player.getUseValue(link);
      },
      backup(links, player) {
        return {
          // filterCard: () => false,
          filterCard(card) {
            return card === lib.skill.jycailve_backup.card;
          },
          selectCard: -1,
          viewAs: links[0],
          card: links[0],
          position: "x",
          async precontent(event, trigger, player2) {
            player2.addTempSkill("jycailve_effect");
          }
        };
      },
      prompt(links, player) {
        return `\u624D\u8FA9\uFF1A\u662F\u5426\u4F7F\u7528${get.translation(links[0])}\uFF1F`;
      }
    },
    ai: {
      combo: "jyqibian",
      order: 8,
      effect: {
        target(card, player, target, effect) {
          if (get.tag(card, "respondShan")) {
            return 0.7;
          }
          if (get.tag(card, "respondSha")) {
            return 0.7;
          }
        }
      },
      respondShan: true,
      respondSha: true,
      result: {
        player(player) {
          return get.event().dying ? get.attitude(player, get.event().dying) : 1;
        }
      }
    },
    subSkill: {
      backup: {},
      effect: {
        charlotte: true,
        trigger: { global: "useCardToBegin" },
        filter(event, player) {
          const { target } = event;
          if (!(target == null ? void 0 : target.isIn())) {
            return false;
          }
          return event.skill === "jycailve_backup" && player.countDiscardableCards(target, "he");
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const { target } = trigger;
          if (player.countDiscardableCards(target, "he")) {
            await target.discardPlayerCard(player, "he");
          }
        }
      }
    }
  },
  // 庞统
  jylianhuan: {
    enable: "phaseUse",
    usable: 1,
    viewAs: { name: "tiesuo", isCard: true },
    filterCard: () => false,
    selectCard: -1,
    log: false,
    async precontent(event, trigger, player) {
      player.logSkill("jylianhuan");
      await player.loseHp();
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (player.getHp() < 2) {
            return 0;
          }
          const att = get.attitude(player, target);
          if (player.hasSkill("jyyuhuo")) {
            return !target.isLinked() && att > 0 && player !== target ? 1 : -1;
          }
          return lib.card.tiesuo.ai.result.target(player, target);
        }
      }
    }
  },
  jysuozhou: {
    trigger: { player: "useCard", target: "useCardToTarget" },
    filter(event, player) {
      return get.suit(event.card) === "club" && game.hasPlayer((current) => current.isLinked());
    },
    usable: 1,
    logTarget: () => game.filterPlayer((current) => current.isLinked()).sortBySeat(),
    check(event, player) {
      return get.info("jysuozhou").logTarget().reduce((sum, current) => sum + get.effect(current, { name: "draw" }, player, player), 0) > 0;
    },
    async content(event, trigger, player) {
      await game.asyncDraw(event.targets);
    }
  },
  jyyuhuo: {
    trigger: { global: "damageBegin4" },
    filter(event, player) {
      return event.player !== player && event.player.isLinked();
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.hasNature()) {
        trigger.num++;
      } else {
        trigger.num--;
      }
    }
  },
  // 鲁肃
  jydimeng: {
    getList(event) {
      var _a;
      const list = [event.player];
      if ((_a = event.targets) == null ? void 0 : _a.length) {
        list.addArray(event.targets);
      } else {
        list.add(event.target);
      }
      return list.sortBySeat();
    },
    trigger: { global: "compareCardShowBefore" },
    filter(event, player) {
      return get.info("jydimeng").getList(event).length > 1;
    },
    async cost(event, trigger, player) {
      const list = get.info(event.skill).getList(trigger);
      event.result = await player.chooseTarget(2, get.prompt2(event.skill), (card, player2, target) => get.event().list.includes(target)).set("ai", (target) => {
        const player2 = get.player();
        const evt = get.event().getTrigger();
        const { player: source, small, lose_list } = evt;
        const att1 = get.attitude(player2, source);
        const att2 = get.attitude(player2, target);
        const [card] = lose_list.find((i) => i[0] === target)[1];
        if (!ui.selected.targets.length) {
          if (target === source) {
            if (player2 === source && get.number(evt.card1) <= 7 && !small || att1 <= 0 || small && get.number(evt.card1) > 6) {
              return 10;
            }
          }
          if (att2 > 0 && (get.number(card) <= 7 && !small || small && get.number(card) > 6)) {
            return 10;
          }
        }
        return -att2 * (small ? 14 - get.number(card) : get.number(card));
      }).set("list", list).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const { targets } = event;
      if ((_a = trigger.targets) == null ? void 0 : _a.length) {
        const { cardlist, lose_list } = trigger;
        const [card1] = lose_list.find((i) => i[0] === targets[0])[1];
        const [card2] = lose_list.find((i) => i[0] === targets[1])[1];
        const index1 = cardlist.indexOf(card1);
        const index2 = cardlist.indexOf(card2);
        if (index1 >= 0 && index2 >= 0) {
          [cardlist[index1], cardlist[index2]] = [cardlist[index2], cardlist[index1]];
        } else {
          trigger.card1 = index1 < 0 ? card2 : card1;
          cardlist[index1 < 0 ? index2 : index1] = index1 < 0 ? card1 : card2;
        }
      } else {
        const list = [trigger.card1, trigger.card2];
        trigger.card1 = list[1];
        trigger.card2 = list[0];
      }
    }
  },
  jyzhouji: {
    enable: "phaseUse",
    usable(skill, player) {
      return player.getHp();
    },
    filter(event, player) {
      return game.hasPlayer((target) => get.info("jyzhouji").filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await player.chooseToCompare(target).set("small", get.attitude(player, target) > 0).forResult();
      if (target === (result == null ? void 0 : result.winner)) {
        await target.draw(2);
      }
    },
    ai: {
      order: 10,
      expose: 0.2,
      result: {
        target(player, target) {
          let maxnum = 0;
          const cards2 = target.getCards("h");
          for (const card of cards2) {
            if (get.number(card) > maxnum) {
              maxnum = get.number(card);
            }
          }
          if (maxnum > 10) {
            maxnum = 10;
          }
          if (maxnum < 5 && cards2.length > 1) {
            maxnum = 5;
          }
          const cards = player.getCards("h");
          for (const card of cards) {
            if (get.number(card) < maxnum) {
              return 1;
            }
          }
          return 0;
        }
      }
    }
  },
  // 张昭
  jyboyan: {
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return game.hasPlayer((target) => get.info("jyboyan").filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await player.chooseToCompare(target).forResult();
      const list = [player, target];
      if (result == null ? void 0 : result.winner) {
        list.remove(result.winner);
      }
      for (const loser of list) {
        loser.addTempSkill(`${event.name}_effect`);
        await loser.draw(2);
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          const hs = player.getCards("h").sort((a, b) => get.number(b) - get.number(a));
          const ts = target.getCards("h").sort((a, b) => get.number(b) - get.number(a));
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (get.number(hs[0]) > get.number(ts[0]) || get.number(hs[0]) - ts.length >= 9 + Math.min(2, player.hp / 2)) {
            return get.sgnAttitude(player, target) * get.damageEffect(target, player, player);
          }
          return 0;
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            if ([card].concat(card.cards || []).some((cardx) => get.itemtype(cardx) === "card" && get.position(cardx) === "h")) {
              return false;
            }
          },
          cardSavable(card, player) {
            if ([card].concat(card.cards || []).some((cardx) => get.itemtype(cardx) === "card" && get.position(cardx) === "h")) {
              return false;
            }
          }
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u624B\u724C" }
      }
    }
  },
  jymushi: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      const targets = get.info("jymushi").logTarget(event, player);
      return targets.length && targets.every((current) => current.countCards("h") >= current.getHp());
    },
    async cost(event, trigger, player) {
      const targets = get.info(event.skill).logTarget(trigger, player);
      const choices = [];
      const choiceList = [`\u83B7\u5F97${get.translation(targets)}${targets.length > 1 ? "\u5404" : ""}\u4E00\u5F20\u724C`, `\u4EE4${get.translation(targets)}\u5C06\u624B\u724C\u6570\u8C03\u6574\u81F3\u5176\u4F53\u529B\u503C`];
      if (targets.some((current) => current.countGainableCards(player, "he"))) {
        choices.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      if (targets.some((current) => current.countCards("h") !== current.getHp())) {
        choices.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      const result = await player.chooseControl(choices, "cancel2").set("choiceList", choiceList).set("prompt", get.prompt(event.skill)).set("ai", () => {
        const { player: player2, targets: targets2, controls } = get.event();
        const eff1 = targets2.reduce((sum, current) => sum + get.effect(current, { name: "shunshou_copy2" }, player2, player2), 0);
        const eff2 = targets2.reduce((sum, current) => sum + 2 * get.effect(current, { name: "guohe_copy", position: "h" }, player2, player2) * (current.countCards("h") - current.getHp()), 0);
        if (eff1 <= 0 && eff2 <= 0) {
          return "cancel2";
        }
        if (controls.includes("\u9009\u9879\u4E00") && eff1 > 0 && eff1 >= eff2) {
          return "\u9009\u9879\u4E00";
        }
        if (controls.includes("\u9009\u9879\u4E8C") && eff2 > 0) {
          return "\u9009\u9879\u4E8C";
        }
        return "cancel2";
      }).set("targets", targets).forResult();
      event.result = {
        bool: (result == null ? void 0 : result.control) !== "cancel2",
        cost_data: result == null ? void 0 : result.control
      };
    },
    logTarget(event, player) {
      return game.filterPlayer((current) => current !== player).sortBySeat();
    },
    async content(event, trigger, player) {
      const { cost_data, targets } = event;
      for (const target of targets) {
        if (!target.isIn()) {
          continue;
        }
        if (cost_data === "\u9009\u9879\u4E00" && target.countDiscardableCards(player, "he")) {
          await player.gainPlayerCard(target, "he", true);
        } else if (cost_data === "\u9009\u9879\u4E8C" && target.countCards("h") !== target.getHp()) {
          const num = target.getHp() - target.countCards("h");
          if (num > 0) {
            await target.draw(num);
          } else if (target.countDiscardableCards(target, "h")) {
            await target.chooseToDiscard(target.countCards("h") - target.getHp(), true, "allowChooseAll");
          }
        }
      }
    }
  },
  // 周瑜
  jysashuang: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return get.discarded().someInD("d");
    },
    async cost(event, trigger, player) {
      const cards = get.discarded().filterInD("d");
      const result = await player.chooseButton([`\u98D2\u723D\uFF1A\u83B7\u5F97\u5176\u4E2D\u6BCF\u79CD\u989C\u8272\u7684\u724C\u7684\u5404\u4E00\u5F20`, cards], cards.map((card) => get.color(card)).toUniqued().length).set("filterButton", (button) => {
        const { link } = button;
        return !ui.selected.buttons.reduce((list, card) => list.add(get.color(card.link)), []).includes(get.color(link));
      }).set("ai", (button) => get.value(button.link)).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        cost_data: result == null ? void 0 : result.links
      };
    },
    async content(event, trigger, player) {
      await player.gain(event.cost_data, "gain2");
    }
  },
  jyhuoce: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCard((card) => lib.filter.cardDiscardable(card, player, "jyhuoce"), "he") && game.hasPlayer((current) => get.info("jyhuoce").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target !== player && target.countCards("he");
    },
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      const list = [player, target].sortBySeat();
      if (list.some((current) => !current.hasCard((card) => lib.filter.cardDiscardable(card, current, "jyhuoce"), "he"))) {
        return;
      }
      const result = await player.chooseCardOL(list, "he", true, "\u706B\u7B56\uFF1A\u9009\u62E9\u5F03\u7F6E\u4E00\u5F20\u724C", (card, player2) => lib.filter.cardDiscardable(card, player2, "jyhuoce")).set("ai", get.unuseful).forResult();
      if (!result) {
        return;
      }
      const lose_list = [];
      const cards = [];
      for (const [index, currentResult] of result.entries()) {
        const current = list[index];
        const card = currentResult.cards[0];
        lose_list.push([current, currentResult.cards]);
        cards.push(card);
      }
      if (lose_list.length) {
        await game.loseAsync({
          lose_list
        }).setContent("discardMultiple");
      }
      if (cards.map((card) => get.color(card)).toUniqued().length === 1) {
        const result2 = await player.chooseTarget(true, `\u9009\u62E9\u4E00\u540D\u89D2\u8272\u5BF9\u5176\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3`).set("ai", (target2) => {
          const player2 = get.player();
          return get.damageEffect(target2, player2, player2, "fire");
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2 == null ? void 0 : result2.targets) == null ? void 0 : _a.length)) {
          await result2.targets[0].damage("fire", player);
        }
      }
    },
    ai: {
      threaten: 1.2,
      order: 9.1,
      result: {
        target(player, target) {
          if (target.hasCard((card) => lib.filter.cardDiscardable(card, player, "jyhuoce"), "he")) {
            return -1;
          }
          return 0;
        }
      }
    }
  },
  // 黄盖
  jyliezhou: {
    trigger: { source: ["damageBegin1", "damageSource"] },
    filter(event, player, name) {
      return name === "damageBegin1" || event.checkJyliezhou && event.num > 0;
    },
    forced: true,
    async content(event, trigger, player) {
      if (event.triggername === "damageBegin1") {
        game.setNature(trigger, "fire");
      } else {
        await player.draw(trigger.num);
      }
    }
  },
  jyzhaxiang: {
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      await player.loseMaxHp();
      player.addTempSkill(`${event.name}_effect`);
    },
    ai: {
      order: 8,
      result: {
        player(player) {
          if (!player.hasCard((card) => get.tag(card, "damage") && get.type(card) !== "delay" && player.hasValueTarget(card), "hs") || player.hasSkill("jyzhaxiang_effect") || player.maxHp <= 3) {
            return 0;
          }
          return player.isHealthy() ? 0 : 1;
        }
      },
      halfneg: true
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: "useCard" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer());
        },
        ai: {
          threaten: 1.5,
          directHit_ai: true
        }
      }
    }
  }
};
var offline_jingyang_default = skills;
export {
  offline_jingyang_default as default
};
