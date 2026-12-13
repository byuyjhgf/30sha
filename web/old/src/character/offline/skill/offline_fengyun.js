import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //风云际会曹操
  psjuebing: {
    enable: "chooseToUse",
    filter(event, player) {
      return player.hasCard((card) => get.name(card) != "sha", "hs");
    },
    viewAs: { name: "sha", storage: { psjuebing: true } },
    filterCard(card, player) {
      return get.name(card) != "sha";
    },
    position: "hs",
    prompt: "\u5C06\u4E00\u5F20\u975E\u3010\u6740\u3011\u624B\u724C\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528",
    check(card) {
      if (get.player().hasUseTarget(card)) {
        return 1;
      }
      return 6 - get.value(card);
    },
    async precontent(event, trigger, player) {
      player.addTempSkill("psjuebing_effect");
    },
    subSkill: {
      effect: {
        getList(event, target) {
          const list = event.cards.filterInD();
          const respondEvts = target.getHistory("useCard").filter((i) => {
            var _a;
            return ((_a = i.respondTo) == null ? void 0 : _a[1]) === event.card;
          });
          if (respondEvts.length) {
            list.addArray(respondEvts.flatMap((evt) => evt.cards.filterInD("d")));
          }
          return list;
        },
        charlotte: true,
        trigger: {
          player: ["useCardAfter", "useCardToPlayered"],
          source: "damageSource"
        },
        filter(event, player, name) {
          var _a, _b, _c;
          if (!((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.psjuebing)) {
            return false;
          }
          if (["damageSource", "useCardToPlayered"].includes(name)) {
            return true;
          }
          if (!((_c = event.targets) == null ? void 0 : _c.length) || event.targets.length != 1) {
            return false;
          }
          const [target] = event.targets;
          const list = get.info("psjuebing_effect").getList(event, target);
          return list.some((card) => [player, target].some((current) => current.hasUseTarget(card)));
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a;
          if (event.triggername == "damageSource") {
            const evt = trigger.getParent(2);
            if (evt.addCount !== false) {
              evt.addCount = false;
              const stat = player.getStat().card, name = trigger.card.name;
              if (typeof stat[name] == "number") {
                stat[name]--;
              }
              game.log(trigger.card, "\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236");
            }
          } else if (event.triggername == "useCardAfter") {
            const [target] = trigger.targets;
            let list = get.info(event.name).getList(trigger, target);
            for (const current of [player, target].sortBySeat()) {
              if (!current.isIn() || !list.length) {
                continue;
              }
              const result = await current.chooseButton(["\u8C32\u5175\uFF1A\u4F60\u53EF\u4EE5\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C", list]).set("filterButton", (button) => {
                const player2 = get.player();
                return player2.hasUseTarget(button.link);
              }).set("ai", (button) => {
                const player2 = get.player();
                return player2.getUseValue(button.link);
              }).forResult();
              if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
                list.removeArray(result.links);
                await current.chooseUseTarget(result.links[0], true, false);
              }
            }
          } else {
            const { target } = trigger;
            target.addTempSkill("psjuebing_block");
            target.markAuto("psjuebing_block", [trigger.card]);
          }
        }
      },
      block: {
        charlotte: true,
        onremove: true,
        mod: {
          cardEnabled(card, player) {
            var _a, _b, _c;
            if (!player.storage.psjuebing_block) {
              return;
            }
            const storage = player.getStorage("psjuebing_block");
            let evt = get.event();
            if (evt.name != "chooseToUse") {
              evt = evt.getParent("chooseToUse");
            }
            if (!(evt == null ? void 0 : evt.respondTo) || !storage.some((i) => i.cardid == evt.respondTo[1].cardid)) {
              return;
            }
            if (get.number(card) !== "unsure" && (!((_a = card.cards) == null ? void 0 : _a.length) || ((_b = card.cards) == null ? void 0 : _b.length) != 1 || ((_c = card.cards) == null ? void 0 : _c.some((cardx) => {
              if (get.itemtype(cardx) != "card") {
                return false;
              }
              return get.name(cardx) == "shan" || !["h", "s"].includes(get.position(cardx));
            })))) {
              return false;
            }
          }
        },
        trigger: {
          player: ["damageBefore", "damageCancelled", "damageZero"],
          target: ["shaMiss", "useCardToExcluded", "useCardToEnd"],
          global: ["useCardEnd"]
        },
        filter(event, player) {
          const evt = event.getParent("useCard", true, true);
          if (evt && evt.effectedCount < evt.effectCount) {
            return false;
          }
          if (!event.card || !player.storage.psjuebing_block) {
            return false;
          }
          return player.getStorage("psjuebing_block").includes(event.card);
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.unmarkAuto(event.name, [trigger.card]);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
        },
        group: "psjuebing_shan"
      },
      shan: {
        charlotte: true,
        enable: "chooseToUse",
        filter(event, player) {
          if (!player.hasCard((card) => get.name(card) != "shan", "hs")) {
            return false;
          }
          return event.respondTo && player.getStorage("psjuebing_block").some((i) => i.cardid == event.respondTo[1].cardid);
        },
        viewAs: { name: "shan" },
        filterCard(card, player) {
          return get.name(card) != "shan";
        },
        position: "hs",
        prompt: "\u5C06\u4E00\u5F20\u975E\u3010\u95EA\u3011\u624B\u724C\u5F53\u505A\u3010\u95EA\u3011\u4F7F\u7528",
        check(card) {
          if (get.player().hasUseTarget(card)) {
            return 1;
          }
          return 6 - get.value(card);
        }
      }
    }
  },
  psfengxie: {
    enable: "phaseUse",
    filter(card, player) {
      return game.hasPlayer((current) => player != current);
    },
    filterTarget: lib.filter.notMe,
    limited: true,
    skillAnimation: true,
    animationColor: "gray",
    async content(event, trigger, player) {
      var _a;
      player.awakenSkill(event.name);
      const { target } = event;
      for (const current of game.filterPlayer((current2) => target != current2).sortBySeat()) {
        const cards = current.getCards("e");
        if (!current.isIn() || !cards.length) {
          continue;
        }
        player.line(current);
        const result = cards.length == 1 ? { bool: true, links: cards } : await player.choosePlayerCard(current, "e", true, `\u9009\u62E9${get.translation(current)}\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C\uFF0C\u5982\u679C${get.translation(target)}\u53EF\u4EE5\u88C5\u5907\uFF0C\u5219\u5176\u88C5\u5907\u4E4B\uFF0C\u5426\u5219\u4F60\u83B7\u5F97\u4E4B`).set("ai", (button) => {
          const player2 = get.player();
          const { target: target2 } = get.event().getParent();
          const { link } = button;
          const att = get.attitude(player2, target2);
          let eff = get.effect(target2, link, player2, player2);
          if (eff < 0) {
            if (att > 0) {
              return 0;
            } else {
              eff += 4;
            }
          }
          if (att > 0 && target2.canEquip(link)) {
            eff += 4;
          }
          return eff;
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
          const [card] = result.links;
          if (target.canEquip(card)) {
            const owner = get.owner(card);
            if (owner) {
              owner.$give(card, target, false);
            }
            await game.delay(0.5);
            await target.equip(card);
          } else {
            await player.gain(card, "gain2");
          }
        }
      }
      const targets = game.filterPlayer((current) => current.identity == "mingzhong" && ["dongcha", "sheshen"].some((skill) => current.hasSkill(skill)));
      if (targets.length) {
        for (const target2 of targets.sortBySeat()) {
          if (!target2.isIn()) {
            continue;
          }
          const skills2 = ["dongcha", "sheshen"].filter((skill) => target2.hasSkill(skill));
          await target2.removeSkills(skills2);
          await player.addSkills(skills2);
        }
      }
    },
    derivation: ["dongcha", "sheshen"],
    ai: {
      order(item, player) {
        const list = game.filterPlayer((current) => current != player);
        const friends = list.filter((current) => get.attitude(player, current) > 0);
        const enemies = list.filter((current) => get.attitude(player, current) < 0);
        if (friends.some((current) => {
          const num = enemies.filter((current2) => current2 != current && current2.hasCard((card) => current.canEquip(card) || get.value(card, player) > 2, "e")).length;
          return num > 1;
        })) {
          return 10;
        }
        if (enemies.some((current) => {
          const num = enemies.filter((current2) => current2 != current && current2.hasCard((card) => !current.canEquip(card) || get.value(card, player) > 2, "e")).length;
          return num > 1;
        })) {
          return 10;
        }
        return 0;
      },
      result: {
        target(player, target) {
          const enemies = game.filterPlayer((current) => current != player && get.attitude(player, current) < 0);
          const att = get.attitude(player, target);
          if (att > 0) {
            const num = enemies.filter((current) => current != target && current.hasCard((card) => target.canEquip(card) || get.value(card, player) > 2, "e")).length;
            return num;
          } else if (att < 0) {
            const num = enemies.filter((current) => current != target && current.hasCard((card) => !target.canEquip(card), "e")).length;
            return -num;
          } else {
            return 0;
          }
        }
      }
    }
  },
  //风云际会刘备
  pshuji: {
    trigger: { global: "roundStart" },
    filter(event, player) {
      return game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        return !player.inRange(current) && !current.inRange(player);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        if (target == player2) {
          return false;
        }
        return !player2.inRange(target) && !target.inRange(player2);
      }).set("ai", (target) => {
        const player2 = get.player();
        return -get.attitude(player2, target) * (1 + target.countCards("h"));
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target]
      } = event;
      if (target.countCards("h")) {
        const result = target.countCards("h") == 1 ? { bool: true, cards: target.getCards("h") } : await target.chooseCard(true, "h", `\u9009\u62E9\u4E00\u5F20\u624B\u724C\u8D60\u4E88${get.translation(player)}`).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
          await target.gift(result.cards, player);
        }
      }
      const effect = `${event.name}_effect`;
      player.addTempSkill(effect, "roundStart");
      target.addTempSkill(effect, "roundStart");
      player.markAuto(effect, [target]);
      target.markAuto(effect, [player]);
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return player.countDiscardableCards(player, "h") > 1 && game.hasPlayer((current) => player.inRange(current) && player.getStorage("pshuji_effect").includes(current));
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          for (const target of game.filterPlayer((current) => player.inRange(current) && player.getStorage(event.name).includes(current)).sortBySeat()) {
            if (!target.isIn() || player.countDiscardableCards(player, "h") < 2) {
              continue;
            }
            await player.chooseToDiscard("h", 2, true);
            await target.damage();
          }
        },
        intro: { content: "\u5DF2\u548C$\u9677\u5165\u731C\u5FCC\u4E4B\u4E2D" }
      }
    }
  },
  pshoufa: {
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      return player.countCards("h") < event.player.maxHp && player.getSeatNum() > event.player.getSeatNum();
    },
    usable: 1,
    async content(event, trigger, player) {
      await player.drawTo(trigger.player.maxHp);
    }
  },
  //风云际会孙权
  pszhanlun: {
    trigger: { player: "yingbian" },
    filter(event, player) {
      return event.card.name == "sha" && lib.yingbian.condition.complex.has("zhuzhan");
    },
    forced: true,
    async content(event, trigger, player) {
      const next = lib.yingbian.condition.complex.get("zhuzhan")(trigger);
      await next;
      const { zhuzhanresult2, result } = next;
      if (result == null ? void 0 : result.bool) {
        if (trigger.addCount !== false) {
          trigger.addCount = false;
          const stat = player.getStat().card, name = trigger.card.name;
          if (typeof stat[name] == "number") {
            stat[name]--;
          }
          game.log(trigger.card, "\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236");
        }
        player.addTempSkill(event.name + "_effect");
        player.markAuto(event.name + "_effect", [[trigger.card, zhuzhanresult2.cards[0]]]);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return player.getStorage("pszhanlun_effect").some(([card, cards]) => card == event.card && ["red", "black"].includes(get.color(cards)));
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const card = player.getStorage(event.name).filter((list) => list[0] == trigger.card)[0][1];
          if (get.color(card) == "black") {
            player.addTempSkill("pszhanlun_damage");
            player.addMark("pszhanlun_damage", 1, false);
            game.log(player, "\u672C\u56DE\u5408\u4E0B\u4E00\u5F20\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3", "#g+1");
          } else {
            const targets = game.filterPlayer((current) => current.hasHistory("lose", (evt) => evt.getParent(2).name == "yingbianZhuzhan"));
            player.tempBanSkill("pszhanlun");
            await game.asyncDraw([player].addArray(targets).sortBySeat(), 2);
          }
        }
      },
      damage: {
        charlotte: true,
        onremove: true,
        trigger: { source: "damageBegin1" },
        filter(event, player) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) === "sha";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        intro: { content: "\u672C\u56DE\u5408\u4E0B\u4E00\u5F20\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+#" }
      }
    }
  },
  psjueyi: {
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasCard(lib.filter.cardRecastable, "he");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard("he", get.prompt2(event.skill), [1, 2], lib.filter.cardRecastable).set("ai", (card) => {
        const { player: player2, list } = get.event();
        if (!list.length) {
          return 6 - get.value(card);
        }
        const max = list.filter((i) => i[1] == list[0][1]).map((i) => i[0]);
        let val = 6;
        if (!ui.selected.cards.length) {
          if (get.suit(card) == max && player2.needsToDiscard()) {
            val += 4;
          }
          if (player2.hasSkill("pszhanlun") && player2.hasValueTarget({ name: "sha" }) && get.name(card) != "sha" && game.hasPlayer((current) => {
            return current != player2 && get.attitude(player2, current) > 0 && current.hasCard((cardx) => get.suit(cardx) !== get.suit(card) && get.type(cardx) == "basic", "h");
          })) {
            val += 6;
          }
          return val - get.value(card);
        }
        if (get.suit(card) !== get.suit(ui.selected.cards[0])) {
          val += 2;
        }
        return val - get.value(card);
      }).set(
        "list",
        (() => {
          const cards = player.getCards("h"), map = {};
          if (!cards.length) {
            return [];
          }
          for (const card of cards) {
            const type = get.suit(card);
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
          return list;
        })()
      ).forResult();
    },
    async content(event, trigger, player) {
      const { cards } = event;
      await player.recast(cards);
      const suits = cards.map((card) => get.suit(card)).toUniqued();
      for (const target of game.filterPlayer()) {
        target.addTempSkill(event.name + "_effect");
        target.markAuto(event.name + "_effect", suits);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          cardDiscardable(card, player) {
            if (player.getStorage("psjueyi_effect").includes(get.suit(card))) {
              return false;
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u5F03\u7F6E$\u7684\u724C\u76F4\u5230\u6709\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001" },
        trigger: { global: "dying" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
        }
      }
    }
  }
};
var offline_fengyun_default = skills;
export {
  offline_fengyun_default as default
};
