import { lib, game, ui, get, ai, _status } from "noname";
const type = "card";
var yongjian_default = {
  name: "yongjian",
  connect: true,
  card: {
    du: {
      type: "basic",
      fullskin: true,
      global: ["g_du", "g_du_give"],
      async content(_) {
      },
      ai: {
        value: -5,
        useful: 6,
        result: {
          player(player, target) {
            if (player.hasSkillTag("usedu")) {
              return 5;
            }
            return -1;
          }
        },
        order: 7.5
      }
    },
    guaguliaodu: {
      type: "trick",
      fullskin: true,
      enable: true,
      filterTarget(card, player, target) {
        return target.isDamaged();
      },
      async content(event, trigger, player) {
        const { target } = event;
        await target.recover();
        if (target.hasCard((card) => _status.connectMode || get.name(card, target) === "du", "h")) {
          await target.chooseToDiscard({
            prompt: "\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u3010\u6BD2\u3011\uFF1F\uFF08\u4E0D\u5931\u53BB\u4F53\u529B\uFF09",
            filterCard(card) {
              return get.name(card) === "du";
            },
            position: "h",
            ai() {
              return 1;
            }
          });
        }
      },
      ai: {
        order: 2,
        tag: {
          recover: 1
        },
        result: {
          target: 1.5
        }
      }
    },
    chenghuodajie: {
      type: "trick",
      fullskin: true,
      enable: true,
      filterTarget(card, player, target) {
        return target !== player && target.hasCards("h");
      },
      async content(event, trigger, player) {
        const { target } = event;
        if (typeof event.baseDamage !== "number") {
          event.baseDamage = 1;
        }
        if (typeof event.extraDamage !== "number") {
          event.extraDamage = 0;
        }
        if (!target.hasCards("h") || !player.isIn()) {
          return;
        }
        const result = await player.choosePlayerCard(target, "h", true).forResult();
        if (!result.bool) {
          return;
        }
        event.show_card = result.cards[0];
        const str = get.translation(player);
        await player.showCards(event.show_card);
        const controlResult = await target.chooseControl().set("choiceList", [`\u4EE4${str}\u83B7\u5F97${get.translation(event.show_card)}`, `\u53D7\u5230${str}\u9020\u6210\u7684${event.baseDamage + event.extraDamage}\u70B9\u4F24\u5BB3`]).set("ai", () => {
          const evt = get.event().getParent();
          if (evt == null) {
            return 1;
          }
          const current = evt.target;
          const source = evt.player;
          const card = evt.show_card;
          if (get.damageEffect(current, source, current) > 0) {
            return 1;
          }
          if (get.attitude(current, source) * get.value(card, source) >= 0) {
            return 0;
          }
          if (card.name === "tao") {
            return 1;
          }
          return get.value(card, current) > 6 + (Math.max(current.maxHp, 3) - current.hp) * 1.5 ? 1 : 0;
        }).forResult();
        if (controlResult.index === 0) {
          await target.give(event.show_card, player);
        } else {
          await target.damage();
        }
      },
      ai: {
        order: 6,
        tag: {
          damage: 1,
          loseCard: 1,
          gain: 1
        },
        result: {
          player: 0.1,
          target: -1.2
        }
      }
    },
    tuixinzhifu: {
      type: "trick",
      fullskin: true,
      enable: true,
      filterTarget(card, player, target) {
        return target !== player && target.countGainableCards(player, "hej") > 0;
      },
      range: { global: 1 },
      async content(event, trigger, player) {
        var _a;
        const { target } = event;
        if (!target.hasGainableCards(player, "hej")) {
          return;
        }
        const result = await player.gainPlayerCard(target, "hej", true, [1, 2]).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) && target.isIn()) {
          const num = result.cards.length;
          const he = player.getCards("he");
          if (!he.length) {
            return;
          }
          await player.chooseToGive(target, Math.min(he.length, num), `\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(num)}\u5F20\u724C`, "he", true);
        }
      },
      ai: {
        order: 5,
        tag: {
          loseCard: 1,
          gain: 0.5
        },
        wuxie(target, card, player, viewer) {
          if (get.attitude(player, target) > 0 && get.attitude(viewer, player) > 0) {
            return 0;
          }
        },
        result: {
          target(player, target) {
            if (get.attitude(player, target) <= 0) {
              return (target.hasCards("he", (card) => {
                return get.value(card, target) > 0 && card !== target.getEquip("jinhe");
              }) ? -0.3 : 0.3) * Math.sqrt(player.countCards("h"));
            }
            return (target.hasCards("ej", (card) => {
              if (get.position(card) === "e") {
                return get.value(card, target) <= 0;
              }
              const cardj = card.viewAs ? { name: card.viewAs } : card;
              return get.effect(target, cardj, target, player) < 0;
            }) ? 1.5 : -0.3) * Math.sqrt(player.countCards("h"));
          }
        }
      }
    },
    yitianjian: {
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u66F9\u64CD"],
      fullskin: true,
      distance: { attackFrom: -1 },
      skills: ["yitianjian"],
      ai: {
        equipValue: 1.5,
        basic: {
          equipValue: 1.5
        }
      }
    },
    qixingbaodao: {
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u66F9\u64CD", "\u738B\u5141", "\u8463\u5353"],
      distance: { attackFrom: -1 },
      fullskin: true,
      manualConfirm: true,
      global: "qixingbaodao",
      ai: {
        order: 9,
        value(card, player) {
          if (player.getEquips(1).includes(card)) {
            return 0.4;
          }
          return 4;
        },
        equipValue(card, player) {
          if (player.getCards("e").includes(card)) {
            return 0.4;
          }
          return -get.value(player.getCards("e"));
        },
        basic: {
          equipValue: 5
        },
        result: {
          keepAI: true,
          target(player, target) {
            const cards = target.getCards("e");
            const js = target.getCards("j");
            let val = get.value(cards, target);
            for (const card of js) {
              val -= get.effect(target, card.viewAs ? { name: card.viewAs } : card, target, player);
            }
            return -val;
          }
        }
      }
    },
    duanjian: {
      type: "equip",
      subtype: "equip1",
      fullskin: true,
      distance: { attackFrom: 1 },
      selectTarget: -1,
      manualConfirm: true,
      ai: {
        order: 9,
        equipValue(card, player) {
          if (get.position(card) === "e") {
            return -2;
          }
          return 2;
        },
        value(card, player) {
          if (player.getEquips(1).includes(card)) {
            return -3;
          }
          return 3;
        },
        basic: {
          equipValue: 5
        },
        result: {
          keepAI: true,
          target(player, target) {
            const val = 2.5;
            let val2 = 0;
            const card = target.getEquip(1);
            if (card) {
              val2 = get.value(card, target);
              if (val2 < 0) {
                return 0;
              }
            }
            return -val - val2;
          }
        }
      }
    },
    serafuku: {
      type: "equip",
      subtype: "equip2",
      fullskin: true,
      skills: ["serafuku"],
      selectTarget: -1,
      manualConfirm: true,
      ai: {
        order: 9,
        equipValue(card, player) {
          if (get.position(card) === "e") {
            if (player.hasSex("male")) {
              return -7;
            }
            return 0;
          }
          return 2;
        },
        value(card, player) {
          if (player.getEquips(2).includes(card)) {
            if (player.hasSex("male")) {
              return -8;
            }
            return 0;
          }
          return 3;
        },
        basic: {
          equipValue: 5
        },
        result: {
          keepAI: true,
          target(player, target) {
            const val = target.hasSex("male") ? 2.5 : 0;
            let val2 = 0;
            const card = target.getEquip(1);
            if (card) {
              val2 = get.value(card, target);
              if (val2 < 0) {
                return 0;
              }
            }
            return -val - val2;
          }
        }
      }
    },
    yinfengyi: {
      type: "equip",
      subtype: "equip2",
      fullskin: true,
      skills: ["yinfengyi"],
      selectTarget: -1,
      manualConfirm: true,
      ai: {
        order: 9,
        equipValue(card, player) {
          if (get.position(card) === "e") {
            return -8;
          }
          return 1;
        },
        value(card, player) {
          if (player.getEquips(2).includes(card)) {
            return -10;
          }
          return 2.5;
        },
        basic: {
          equipValue: 5
        },
        result: {
          keepAI: true,
          target(player, target) {
            const val = 2;
            let val2 = 0;
            const card = target.getEquip(2);
            if (card) {
              val2 = get.value(card, target);
              if (val2 < 0) {
                return 0;
              }
            }
            return -val - val2;
          }
        }
      }
    },
    yonglv: {
      type: "equip",
      subtype: "equip4",
      fullskin: true,
      selectTarget: -1,
      manualConfirm: true,
      distance: {
        globalFrom: -1,
        globalTo: -Infinity
      },
      ai: {
        order: 9,
        equipValue: 0,
        value(card, player) {
          if (player.getEquips(2).includes(card)) {
            return 0;
          }
          return 0.5;
        },
        basic: {
          equipValue: 0
        }
      }
    },
    zhanxiang: {
      type: "equip",
      subtype: "equip3",
      fullskin: true,
      distance: { globalTo: 1 },
      skills: ["zhanxiang"],
      ai: {
        equipValue: 3.5,
        basic: {
          equipValue: 3.5
        }
      }
    },
    xinge: {
      type: "equip",
      subtype: "equip5",
      fullskin: true,
      skills: ["xinge"],
      loseDelay: false,
      ai: {
        equipValue: 2,
        basic: { equipValue: 2 }
      },
      async onLose({ player }) {
        if (player.getStat().skill.xinge) {
          delete player.getStat().skill.xinge;
        }
      }
    }
  },
  skill: {
    yitianjian: {
      audio: true,
      trigger: { source: "damageSource" },
      direct: true,
      equipSkill: true,
      filter(event, player) {
        return event.card && event.card.name === "sha" && event.getParent().name === "sha" && player.isDamaged() && player.hasCards("h");
      },
      async content(event, trigger, player) {
        const result = await player.chooseToDiscard("h", get.prompt("yitianjian"), "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B").set("ai", (card) => 7 - get.value(card)).set("logSkill", "yitianjian").forResult();
        if (result.bool) {
          await player.recover();
        }
      }
    },
    serafuku: {
      audio: true,
      trigger: { target: "useCardToTargeted" },
      forced: true,
      equipSkill: true,
      filter(event, player) {
        if (player.hasSkillTag("unequip2")) {
          return false;
        }
        if (event.player.hasSkillTag("unequip", false, {
          name: event.card ? event.card.name : null,
          target: player,
          card: event.card
        })) {
          return false;
        }
        return event.card.name === "sha" && player.hasSex("male");
      },
      async content(event, trigger, player) {
        const next = player.judge((card) => get.color(card) === "black" ? -2 : 0);
        next.judge2 = (result2) => result2.bool === false;
        const result = await next.forResult();
        if (result.bool === false) {
          const map = trigger.customArgs;
          const id = player.playerid;
          if (!map[id]) {
            map[id] = {};
          }
          if (!map[id].extraDamage) {
            map[id].extraDamage = 0;
          }
          map[id].extraDamage++;
          game.log(trigger.card, "\u5BF9", player, "\u7684\u4F24\u5BB3+1");
        }
      }
    },
    yinfengyi: {
      audio: true,
      equipSkill: true,
      forced: true,
      trigger: { player: ["damageBegin3", "loseHpBegin"] },
      filter(event, player) {
        if (player.hasSkillTag("unequip2")) {
          return false;
        }
        if (event.name === "damage") {
          if (event.source && event.source.hasSkillTag("unequip", false, {
            name: event.card ? event.card.name : null,
            target: player,
            card: event.card
          })) {
            return false;
          }
          return event.card && get.type2(event.card) === "trick";
        }
        return event.type === "du";
      },
      async content(event, trigger, player) {
        trigger.num++;
      }
    },
    zhanxiang: {
      audio: true,
      equipSkill: true,
      forced: true,
      trigger: { target: "gift" },
      filter: (event, player) => event.player !== player,
      logTarget: "player",
      async content(event, trigger, player) {
        trigger.deniedGifts.add(trigger.card);
      },
      ai: {
        refuseGifts: true
      }
    },
    xinge: {
      audio: true,
      enable: "phaseUse",
      usable: 1,
      filter(event, player) {
        return player.hasCards("h");
      },
      filterCard: true,
      position: "h",
      filterTarget: lib.filter.notMe,
      check(card) {
        const player = _status.event.player;
        let val = 5;
        if (player.needsToDiscard()) {
          val = 15;
        }
        return val - get.value(card);
      },
      discard: false,
      lose: false,
      delay: false,
      equipSkill: true,
      async content(event, trigger, player) {
        player.give(event.cards, event.target);
      },
      ai: {
        expose: 0.1,
        order: 1,
        result: {
          target(player, target) {
            if (!ui.selected.cards.length) {
              return 0;
            }
            if (get.value(ui.selected.cards[0], false, "raw") < 0) {
              return -1;
            }
            return 1;
          }
        }
      }
    },
    qixingbaodao: {
      trigger: { player: "equipAfter" },
      forced: true,
      equipSkill: true,
      filter(event, player) {
        var _a;
        if (!event.card || event.card.name !== "qixingbaodao") {
          return false;
        }
        return ((_a = event.card) == null ? void 0 : _a.cards.length) > 0 && player.hasCard((card) => {
          return !event.card.cards.includes(card) && lib.filter.cardDiscardable(card, player, "qixingbaodao");
        }, "ej");
      },
      async content(event, trigger, player) {
        const cards = player.getCards("ej", (card) => {
          return !trigger.card.cards.includes(card) && lib.filter.cardDiscardable(card, player, "qixingbaodao");
        });
        if (cards.length > 0) {
          await player.discard(cards);
        }
      }
    },
    g_du: {
      trigger: {
        player: ["loseAfter", "compare"],
        global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
        target: "compare"
      },
      cardSkill: true,
      filter(event, player, name) {
        if (name === "compare") {
          if (player === event.player) {
            if (event.iwhile > 0) {
              return false;
            }
            return event.card1.name === "du";
          }
          return event.card2.name === "du";
        }
        if (event.name !== "equip" && !event.visible) {
          return false;
        }
        const evt = event.getl(player);
        if (!evt || !evt.hs || !evt.hs.filter((i) => get.name(i, player) === "du").length) {
          return false;
        }
        for (const i of lib.skill.g_du.whiteListFilter) {
          if (i(event, player)) {
            return false;
          }
        }
        return true;
      },
      whiteListFilter: [(event) => event.getParent().name === "g_du_give", (event) => event.getParent(3).name === "guaguliaodu"],
      forced: true,
      popup: false,
      async content(event, trigger, player) {
        if (trigger.delay === false) {
          await game.delayx();
        }
        game.log(player, "\u89E6\u53D1\u4E86", "#g\u3010\u6BD2\u3011", "\u7684\u6548\u679C");
        let num = 1;
        if (typeof trigger.getl === "function") {
          num = trigger.getl(player).hs.filter((i) => get.name(i, player) === "du").length;
        }
        const next = player.loseHp(num);
        next.type = "du";
        await next;
      }
    },
    g_du_give: {
      trigger: {
        player: "gainAfter",
        global: "phaseBefore"
      },
      cardSkill: true,
      direct: true,
      filter(event, player) {
        if (event.name === "phase") {
          if (game.phaseNumber !== 0) {
            return false;
          }
          if (!player._start_cards) {
            return false;
          }
          const hs = player.getCards("h");
          for (const card of player._start_cards) {
            if (get.name(card, player) === "du" && hs.includes(card)) {
              return true;
            }
          }
        } else {
          if (event.getParent().name !== "draw") {
            return false;
          }
          const hs = player.getCards("h");
          for (const card of event.getg(player)) {
            if (get.name(card, player) === "du" && hs.includes(card)) {
              return true;
            }
          }
        }
        return false;
      },
      async content(event, trigger, player) {
        const hs = player.getCards("h");
        const cards = trigger.name === "phase" ? player._start_cards.filter((card) => get.name(card, player) === "du" && hs.includes(card)) : trigger.cards.filter((card) => get.name(card, player) === "du" && hs.includes(card));
        if (_status.connectMode) {
          game.broadcastAll(() => {
            _status.noclearcountdown = true;
          });
        }
        const givenMap = {};
        let given = false;
        while (cards.length) {
          const result = await player.chooseCardTarget({
            filterCard(card) {
              return _status.event.cards.includes(card);
            },
            filterTarget: lib.filter.notMe,
            selectCard: [1, cards.length],
            cards,
            prompt: "\u662F\u5426\u53D1\u52A8\u3010\u8D60\u6BD2\u3011\uFF1F",
            prompt2: "\u5C06\u672C\u6B21\u83B7\u5F97\u7684\u3010\u6BD2\u3011\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272",
            ai1(card) {
              const player2 = get.player();
              if (["usedu", "keepdu"].some((tag) => player2.hasSkillTag(tag)) || get.effect(player2, { name: "losehp" }, player2, player2) > 0) {
                return 0;
              }
              if (!ui.selected.cards.length) {
                return 1;
              }
              return 0;
            },
            ai2(target2) {
              if (["usedu", "keepdu"].some((tag) => target2.hasSkillTag(tag))) {
                return get.attitude(_status.event.player, target2) - 0.01;
              }
              return -get.attitude(_status.event.player, target2) + 0.01;
            }
          }).forResult();
          if (!result.bool) {
            if (!given) {
              if (_status.connectMode) {
                game.broadcastAll(() => {
                  delete _status.noclearcountdown;
                  game.stopCountChoose();
                });
              }
              return;
            }
            break;
          }
          given = true;
          const res = result.cards;
          const target = result.targets[0].playerid;
          player.addGaintag(res, "du_given");
          cards.removeArray(res);
          if (!givenMap[target]) {
            givenMap[target] = [];
          }
          givenMap[target].addArray(res);
        }
        if (_status.connectMode) {
          game.broadcastAll(() => {
            delete _status.noclearcountdown;
            game.stopCountChoose();
          });
        }
        const logs = [];
        const map = [];
        const givenCards = [];
        for (const id in givenMap) {
          const source = (_status.connectMode ? lib.playerOL : game.playerMap)[id];
          logs.push(source);
          map.push([source, givenMap[id]]);
          givenCards.addArray(givenMap[id]);
        }
        player.showCards(
          givenCards,
          `${get.translation(player)}\u5BF9${((targets) => {
            if (get.itemtype(targets) === "player") {
              targets = [targets];
            }
            if (targets[0] !== player) {
              return get.translation(targets);
            }
            const selfTargets = targets.slice();
            selfTargets[0] = "\u81EA\u5DF1";
            return get.translation(selfTargets);
          })(logs)}\u53D1\u52A8\u4E86\u3010${get.skillTranslation(event.name, player)}\u3011`
        );
        game.loseAsync({
          gain_list: map,
          player,
          cards: givenCards,
          giver: player,
          animate: "giveAuto"
        }).setContent("gaincardMultiple");
        player.logSkill("g_du_give", logs);
      },
      ai: { expose: 0.1 }
    },
    _gifting: {
      enable: "phaseUse",
      forceLoad: true,
      filter: (event, player) => player.hasCard((card) => lib.skill._gifting.filterCard(card, player), lib.skill._gifting.position),
      filterCard: (card, player) => game.hasPlayer((current) => player.canGift(card, current, true)),
      filterTarget: (card, player, target) => ui.selected.cards.every((value) => player.canGift(value, target, true)),
      position: "he",
      discard: false,
      lose: false,
      delay: false,
      check(card) {
        const player = get.player();
        if (!player.needsToDiscard() && get.position(card) === "h") {
          return 0;
        }
        const cache = lib.skill._gifting.selectTargetAi(_status.event, player);
        if (cache == null ? void 0 : cache.length) {
          let max = 0;
          let temp = 0;
          let cardx;
          for (const data of cache) {
            const list = data[1];
            const element = list.find((item) => item.card === card);
            if (element) {
              temp = Math.abs(element.value);
              if (temp > max) {
                max = temp;
                cardx = element.card;
              }
            }
          }
          if (cardx === card) {
            return 1;
          }
          return 0;
        }
        return 0;
      },
      prompt: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u62E5\u6709\u201C\u8D60\u201D\u6807\u7B7E\u7684\u624B\u724C\u533A\u88C5\u5907\u724C\u7F6E\u4E8E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u5185\uFF0C\u6216\u5C06\u4E00\u5F20\u62E5\u6709\u201C\u8D60\u201D\u6807\u7B7E\u7684\u624B\u724C\u533A\u975E\u88C5\u5907\u724C\u6B63\u9762\u671D\u4E0A\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002",
      selectTargetAi(event, player) {
        let cache = _status.event.getTempCache("_gifting", player.playerid);
        if (Array.isArray(cache)) {
          return cache;
        }
        const map = /* @__PURE__ */ new Map();
        const targets = game.filterPlayer((current) => player.hasCard((card) => lib.skill._gifting.filterCard(card, player), lib.skill._gifting.position));
        const cards = player.getCards("he");
        targets.forEach((current) => {
          const result = [];
          cards.forEach((card) => {
            const value = player.getGiftAIResultTarget(card, current);
            result.push({ card, value });
          });
          result.sort((a, b) => b.value - a.value);
          map.set(current, result);
        });
        const sortedTargets = Array.from(map.entries()).sort((a, b) => {
          var _a, _b;
          return (((_a = b[1][0]) == null ? void 0 : _a.value) || 0) - (((_b = a[1][0]) == null ? void 0 : _b.value) || 0);
        });
        event.putTempCache("_gifting", player.playerid, sortedTargets);
        return sortedTargets;
      },
      async content(event, trigger, player) {
        const { cards, target } = event;
        await player.gift(cards, target);
      },
      ai: {
        order(item, player) {
          return Math.max(get.order({ name: "sha" }), 0.5) - 0.1;
        },
        result: {
          target(player, target) {
            let cache = _status.event.getTempCache("_gifting", player.playerid);
            if (Array.isArray(cache)) {
              for (const arr of cache) {
                if (target === arr[0]) {
                  const element = arr[1].find((item) => item.card === ui.selected.cards[0]);
                  return (element == null ? void 0 : element.value) || 0;
                }
              }
            }
            return 0;
          }
        }
      }
    },
    /**
     * @deprecated
     */
    _yongjian_zengyu: {
      get forceLoad() {
        return lib.skill._gifting.forceLoad;
      },
      set forceLoad(forceLoad) {
        lib.skill._gifting.forceLoad = forceLoad;
      },
      get filter() {
        return lib.skill._gifting.filter;
      },
      set filter(filter) {
        lib.skill._gifting.filter = filter;
      },
      get filterCard() {
        return lib.skill._gifting.filterCard;
      },
      set filterCard(filterCard) {
        lib.skill._gifting.filterCard = filterCard;
      },
      get filterTarget() {
        return lib.skill._gifting.filterTarget;
      },
      set filterTarget(filterTarget) {
        lib.skill._gifting.filterTarget = filterTarget;
      },
      get check() {
        return lib.skill._gifting.check;
      },
      set check(check) {
        lib.skill._gifting.check = check;
      },
      get content() {
        return lib.skill._gifting.content;
      },
      set content(content) {
        lib.skill._gifting.content = content;
      },
      get ai() {
        return lib.skill._gifting.ai;
      },
      set ai(ai2) {
        lib.skill._gifting.ai = ai2;
      }
    }
  },
  translate: {
    gifts_tag: "\u8D60",
    du: "\u6BD2",
    du_info: "\u2460\u5F53\u6B64\u724C\u6B63\u9762\u5411\u4E0A\u79BB\u5F00\u4F60\u7684\u624B\u724C\u533A\uFF0C\u6216\u4F5C\u4E3A\u4F60\u7684\u62FC\u70B9\u724C\u800C\u4EAE\u51FA\u65F6\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u2461\u5F53\u4F60\u56E0\u6478\u724C\u6216\u5206\u53D1\u8D77\u59CB\u624B\u724C\u800C\u83B7\u5F97\u3010\u6BD2\u3011\u540E\uFF0C\u4F60\u53EF\u5C55\u793A\u4E4B\u5E76\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\uFF08\u4E0D\u89E6\u53D1\u3016\u6BD2\u2460\u3017\uFF09\u3002",
    g_du: "\u6BD2",
    g_du_give: "\u8D60\u6BD2",
    du_given: "\u5DF2\u5206\u914D",
    guaguliaodu: "\u522E\u9AA8\u7597\u6BD2",
    guaguliaodu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u3010\u6BD2\u3011\uFF08\u4E0D\u89E6\u53D1\u3016\u6BD2\u2460\u3017\u5931\u53BB\u4F53\u529B\u7684\u6548\u679C\uFF09\u3002",
    chenghuodajie: "\u8D81\u706B\u6253\u52AB",
    chenghuodajie_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u5C55\u793A\u5176\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4EE4\u5176\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5C06\u6B64\u724C\u4EA4\u7ED9\u4F60\u3002\u2461\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
    tuixinzhifu: "\u63A8\u5FC3\u7F6E\u8179",
    tuixinzhifu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u8DDD\u79BB\u4E3A1\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u83B7\u5F97\u5176\u533A\u57DF\u5185\u7684\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C\u3002",
    yitianjian: "\u501A\u5929\u5251",
    yitianjian_info: "\u5F53\u4F60\u56E0\u6267\u884C\u3010\u6740\u3011\u7684\u6548\u679C\u800C\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u5219\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
    qixingbaodao: "\u4E03\u661F\u5B9D\u5200",
    qixingbaodao_info: "\u9501\u5B9A\u6280\u3002\u5F53\u6B64\u724C\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u540E\uFF0C\u4F60\u5F03\u7F6E\u88C5\u5907\u533A\u548C\u5224\u5B9A\u533A\u5185\u7684\u6240\u6709\u5176\u4ED6\u724C\u3002",
    duanjian: "\u65AD\u5251",
    duanjian_info: "\u8FD9\u662F\u4E00\u628A\u574F\u6389\u7684\u6B66\u5668\u2026\u2026",
    duanjian_append: '<span class="text" style="font-family: yuanli">\u4E0D\u8981\u56E0\u4E3A\u624B\u5FEB\u800C\u88C5\u7ED9\u81EA\u5DF1\u3002</span>',
    serafuku: "\u6C34\u624B\u670D",
    serafuku_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u6027\u522B\u5305\u542B\u7537\u6027\uFF0C\u5219\u4F60\u8FDB\u884C\u5224\u5B9A\uFF1A\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u5219\u6B64\u724C\u5BF9\u4F60\u7684\u4F24\u5BB3\u503C\u57FA\u6570+1\u3002",
    serafuku_append: '<span class="text" style="font-family: yuanli">\u30BB\u30FC\u30E9\u30FC\u670D\u3060\u304B\u3089\u3067\u3059\u3001<br>\u7D50\u8AD6\uFF01 </span>',
    yinfengyi: "\u5F15\u8702\u8863",
    yinfengyi_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u53D7\u5230\u6E20\u9053\u4E3A\u9526\u56CA\u724C\u7684\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002\u5F53\u4F60\u56E0\u3016\u6BD2\u2460\u3017\u800C\u5931\u53BB\u4F53\u529B\u65F6\uFF0C\u5931\u53BB\u4F53\u529B\u7684\u91CF\u503C+1\u3002",
    yonglv: "\u5EB8\u9A74",
    yonglv_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\u3002\u2461\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB\u89C6\u4E3A1\u3002",
    yonglv_append: '<span class="text" style="font-family: yuanli">\u5B83\u65C1\u8FB9\u7684\u5C31\u662F\u738B\u4EF2\u5BA3\u3002</span>',
    zhanxiang: "\u6218\u8C61",
    zhanxiang_info: "\u9501\u5B9A\u6280\u3002\u2460\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+1\u3002\u2461\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u8D60\u4E88\u7684\u724C\u89C6\u4E3A\u8D60\u4E88\u5931\u8D25\u3002",
    xinge: "\u4FE1\u9E3D",
    xinge_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002",
    xinge_append: '<span class="text" style="font-family: yuanli">\u5495\u5495\u5495\u3002</span>',
    _gifting: "\u8D60\u4E88"
  },
  list: [
    ["spade", 1, "guaguliaodu"],
    ["spade", 2, "qixingbaodao", null, ["gifts"]],
    ["spade", 3, "shunshou", null, ["gifts"]],
    ["spade", 4, "du", null, ["gifts"]],
    ["spade", 5, "du", null, ["gifts"]],
    ["spade", 6, "sha", "stab"],
    ["spade", 7, "sha", "stab"],
    ["spade", 8, "sha", "stab"],
    ["spade", 9, "du", null, ["gifts"]],
    ["spade", 10, "du", null, ["gifts"]],
    ["spade", 11, "wuxie"],
    ["spade", 12, "chenghuodajie"],
    ["spade", 13, "chenghuodajie"],
    ["heart", 1, "guaguliaodu"],
    ["heart", 2, "shan", null, ["gifts"]],
    ["heart", 3, "wugu", null, ["gifts"]],
    ["heart", 4, "xinge", null, ["gifts"]],
    ["heart", 5, "sha", null, ["gifts"]],
    ["heart", 6, "chenghuodajie"],
    ["heart", 7, "tao"],
    ["heart", 8, "tao"],
    ["heart", 9, "serafuku", null, ["gifts"]],
    ["heart", 10, "sha", null, ["gifts"]],
    ["heart", 11, "sha", null, ["gifts"]],
    ["heart", 12, "sha", null, ["gifts"]],
    ["heart", 13, "zhanxiang", null, ["gifts"]],
    ["club", 1, "duanjian", null, ["gifts"]],
    ["club", 2, "sha", "stab"],
    ["club", 3, "yinfengyi", null, ["gifts"]],
    ["club", 4, "du"],
    ["club", 5, "yitianjian"],
    ["club", 6, "sha", "stab"],
    ["club", 7, "sha", "stab"],
    ["club", 8, "sha", "stab"],
    ["club", 9, "sha", "stab"],
    ["club", 10, "sha", "stab"],
    ["club", 11, "wuxie"],
    ["club", 12, "wuxie"],
    ["club", 13, "yonglv", null, ["gifts"]],
    ["diamond", 1, "juedou", null, ["gifts"]],
    ["diamond", 2, "shan"],
    ["diamond", 3, "kaihua", null, ["gifts"]],
    ["diamond", 4, "kaihua", null, ["gifts"]],
    ["diamond", 5, "shan"],
    ["diamond", 6, "shan"],
    ["diamond", 7, "shan"],
    ["diamond", 8, "shan"],
    ["diamond", 9, "tuixinzhifu"],
    ["diamond", 10, "tuixinzhifu"],
    ["diamond", 11, "tao", null, ["gifts"]],
    ["diamond", 12, "shan"],
    ["diamond", 13, "sha", "stab"]
  ]
};
export {
  yongjian_default as default,
  type
};
