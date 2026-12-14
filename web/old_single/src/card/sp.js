import { lib, game, ui, get, ai, _status } from "noname";
const type = "card";
var sp_default = {
  name: "sp",
  connect: true,
  card: {
    jinchan: {
      audio: true,
      fullskin: true,
      wuxieable: true,
      type: "trick",
      notarget: true,
      global: ["g_jinchan", "g_jinchan2"],
      async content(event, trigger, player) {
        const evt = event.getParent(3)._trigger;
        if (evt.jinchan) {
          const type2 = get.type(evt.card, "trick");
          if (type2 === "basic" || type2 === "trick") {
            evt.neutralize();
          }
        }
        await player.draw(2);
      },
      ai: {
        useful() {
          const player = _status.event.player;
          const nj = player.countCards("h", "jinchan");
          const num = player.getHandcardLimit();
          if (nj >= num) {
            return 10;
          }
          if (nj === num - 1) {
            return 6;
          }
          return 1;
        },
        result: {
          player: 1
        },
        value: 5
      }
    },
    qijia: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget(card, player, target) {
        if (target === player) {
          return false;
        }
        if (target.getEquips(5).length) {
          return target.countCards("e") > 1;
        }
        return target.hasCards("e");
      },
      async content(event, trigger, player) {
        const target = event.target;
        const e1 = [];
        const e2 = [];
        const he = target.getCards("he");
        for (const card of he) {
          if (get.type(card) !== "equip") {
            continue;
          }
          const subtype = get.subtype(card);
          if (subtype === "equip1" || subtype === "equip4") {
            e1.push(card);
          } else if (subtype === "equip2" || subtype === "equip3") {
            e2.push(card);
          }
        }
        if (!e1.length || !e2.length) {
          if (e1.length) {
            await target.discard(e1);
          } else if (e2.length) {
            await target.discard(e2);
          }
          return;
        }
        let choice = 0;
        if (e1.length > e2.length || target.hp >= 3 && Math.random() < 0.3) {
          choice = 1;
        }
        const result = await target.chooseControl(choice).set("choiceList", [`\u5F03\u7F6E${get.translation(e1)}`, `\u5F03\u7F6E${get.translation(e2)}`]).forResult();
        if (result.index === 0) {
          await target.discard(e1);
        } else {
          await target.discard(e2);
        }
      },
      ai: {
        order: 9.01,
        useful: 1,
        value: 5,
        result: {
          target(player, target) {
            let num1 = 0;
            let num2 = 0;
            for (let i = 1; i <= 4; i++) {
              const card = target.getEquip(i);
              if (!card) {
                continue;
              }
              if (i === 1 || i === 4) {
                num1 += get.equipValue(card);
              } else {
                num2 += get.equipValue(card);
              }
            }
            let num;
            if (num1 === 0) {
              num = num2;
            } else if (num2 === 0) {
              num = num1;
            } else {
              num = Math.min(num1, num2);
            }
            if (num > 0) {
              return -0.8 - num / 10;
            }
            return 0;
          }
        },
        tag: {
          loseCard: 1,
          discard: 1
        }
      }
    },
    fulei: {
      audio: true,
      fullskin: true,
      type: "delay",
      cardnature: "thunder",
      modTarget(card, player, target) {
        return lib.filter.judge(card, player, target);
      },
      enable(card, player) {
        return player.canAddJudge(card);
      },
      filterTarget(card, player, target) {
        return lib.filter.judge(card, player, target) && player === target;
      },
      selectTarget: [-1, -1],
      toself: true,
      judge(card) {
        if (get.suit(card) === "spade") {
          return -6;
        }
        return 6;
      },
      judge2(result) {
        if (result.bool === false) {
          return true;
        }
        return false;
      },
      cardPrompt(card) {
        var _a;
        let str = "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u4F7F\u7528\u3002\u4F60\u5C06\u3010\u6D6E\u96F7\u3011\u7F6E\u5165\u5224\u5B9A\u533A\u3002\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\u2660\uFF0C\u5219\u76EE\u6807\u89D2\u8272\u53D7\u5230X\u70B9\u96F7\u7535\u4F24\u5BB3\uFF08X\u4E3A\u6B64\u724C\u5224\u5B9A\u7ED3\u679C\u4E3A\u2660\u7684\u6B21\u6570\uFF09\u3002\u5224\u5B9A\u5B8C\u6210\u540E\uFF0C\u5C06\u6B64\u724C\u79FB\u52A8\u5230\u4E0B\u5BB6\u7684\u5224\u5B9A\u533A\u91CC\u3002";
        if ((_a = card.storage) == null ? void 0 : _a.fulei) {
          str += `<br><span style="font-family:yuanli">\u6B64\u724C\u5DF2\u5224\u5B9A\u547D\u4E2D\u8FC7\uFF1A${card.storage.fulei}\u6B21</span>`;
        }
        return str;
      },
      async effect(event, trigger, player, result) {
        const { card } = event;
        if (result.bool === false) {
          if (card) {
            if (typeof card.storage.fulei !== "number") {
              card.storage.fulei = 1;
            } else {
              card.storage.fulei++;
            }
            await player.damage(card.storage.fulei, "thunder", "nosource");
          }
        }
        await player.addJudgeNext(card);
      },
      async cancel(event, trigger, player) {
        await player.addJudgeNext(event.card);
      },
      ai: {
        basic: {
          order: 1,
          useful: 0,
          value: 0
        },
        result: {
          target(player, target) {
            return lib.card.shandian.ai.result.target(player, target);
          }
        },
        tag: {
          damage: 0.25,
          natureDamage: 0.25,
          thunderDamage: 0.25
        }
      }
    },
    qibaodao: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u66F9\u64CD", "\u738B\u5141", "\u8463\u5353"],
      skills: ["qibaodao", "qibaodao2"],
      distance: { attackFrom: -1 },
      ai: {
        equipValue(card, player) {
          if (game.hasPlayer((current) => player.canUse("sha", current) && current.isHealthy() && get.attitude(player, current) < 0)) {
            return 5;
          }
          return 3;
        },
        basic: {
          equipValue: 5
        }
      }
    },
    zhungangshuo: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u5468\u6CF0"],
      skills: ["zhungangshuo"],
      distance: { attackFrom: -2 },
      ai: {
        equipValue: 4
      }
    },
    lanyinjia: {
      fullskin: true,
      type: "equip",
      subtype: "equip2",
      skills: ["lanyinjia", "lanyinjia2"],
      ai: {
        equipValue: 6
      }
    },
    yinyueqiang: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u8D75\u4E91"],
      distance: { attackFrom: -2 },
      ai: {
        basic: {
          equipValue: 4
        }
      },
      skills: ["yinyueqiang"]
    },
    shengdong: {
      audio: true,
      fullskin: true,
      enable() {
        return game.countPlayer() > 2;
      },
      recastable() {
        return game.countPlayer() <= 2;
      },
      singleCard: true,
      type: "trick",
      complexTarget: true,
      targetprompt: ["\u7ED9\u4E00\u5F20\u724C", "\u5F97\u4E24\u5F20\u724C"],
      filterTarget(card, player, target) {
        return target !== player;
      },
      filterAddedTarget(card, player, target, preTarget) {
        return target !== preTarget && target !== player;
      },
      async content(event, trigger, player) {
        if (!player.hasCards("h")) {
          return;
        }
        event.target1 = event.target;
        event.target2 = event.addedTarget;
        const result = await player.chooseCard({
          prompt: `\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9${get.translation(event.target1)}`,
          position: "h",
          forced: true
        }).forResult();
        await player.give(result.cards, event.target1);
        if (!event.target1.hasCards("h") || !event.target2 || !event.target2.isIn()) {
          return;
        }
        const he = event.target1.getCards("he");
        if (he.length <= 2) {
          event.directresult = he;
        } else {
          const result2 = await event.target1.chooseCard({
            prompt: `\u5C06\u4E24\u5F20\u724C\u4EA4\u7ED9${get.translation(event.target2)}`,
            selectCard: 2,
            position: "he",
            forced: true
          }).forResult();
          event.directresult = result2.cards;
        }
        await event.target1.give(event.directresult, event.target2);
      },
      ai: {
        order: 2.5,
        value: [4, 1],
        useful: 1,
        wuxie() {
          return 0;
        },
        result: {
          target(player, target) {
            const hs = player.getCards("h");
            if (hs.length <= 1 || !hs.some((i) => get.value(i) < 5.5)) {
              return 0;
            }
            const targets = get.copy(ui.selected.targets);
            if (_status.event.preTarget) {
              targets.add(_status.event.preTarget);
            }
            if (targets.length) {
              if (target.hasSkillTag("nogain")) {
                return 0.01;
              }
              return 2;
            }
            if (!target.hasCards("he")) {
              return 0;
            }
            if (player.hasFriend()) {
              return -1;
            }
            return 0;
          }
        }
      }
    },
    zengbin: {
      audio: true,
      fullskin: true,
      enable: true,
      type: "trick",
      filterTarget: true,
      async content(event, trigger, player) {
        const target = event.target;
        await target.draw(3);
        if (!target.hasCards("he", (card) => get.type(card) !== "basic")) {
          await target.chooseToDiscard({
            selectCard: 2,
            position: "he",
            forced: true,
            ai: get.disvalue2
          });
          return;
        }
        const result = await target.chooseToDiscard({
          prompt: "\u589E\u5175\u51CF\u7076",
          prompt2: "\u5F03\u7F6E\u4E00\u5F20\u975E\u57FA\u672C\u724C\uFF0C\u6216\u53D6\u6D88\u5E76\u5F03\u7F6E\u4E24\u5F20\u724C",
          filterCard(card) {
            return get.type(card) !== "basic";
          },
          position: "he",
          ai(card) {
            if (_status.event.goon) {
              return 8 - get.value(card);
            }
            return 11 - get.value(card);
          }
        }).set("goon", target.countCards("h", (card) => get.value(card, target, "raw") < 8) > 1).forResult();
        if (!result.bool) {
          await target.chooseToDiscard({
            selectCard: 2,
            position: "he",
            forced: true,
            ai: get.disvalue2
          });
        }
      },
      ai: {
        order: 7,
        useful: 4,
        value: 10,
        tag: {
          draw: 3,
          discard: 1
        },
        result: {
          target(player, target) {
            if (target.hasJudge("lebu")) {
              return 0;
            }
            return Math.max(1, 2 - target.countCards("h") / 10);
          }
        }
      }
    },
    caomu: {
      audio: true,
      fullskin: true,
      enable: true,
      type: "delay",
      filterTarget(card, player, target) {
        return lib.filter.judge(card, player, target) && player !== target;
      },
      judge(card) {
        if (get.suit(card) === "club") {
          return 1;
        }
        return -3;
      },
      judge2(result) {
        if (result.bool === false) {
          return true;
        }
        return false;
      },
      async effect(event, trigger, player, result) {
        if (result.bool === false) {
          player.addTempSkill("caomu_skill");
        }
      },
      ai: {
        basic: {
          order: 1,
          useful: 1,
          value: 4.5
        },
        result: {
          player(player, target) {
            return game.countPlayer((current) => {
              if (get.distance(target, current) > 1 || current === target) {
                return;
              }
              const att = get.attitude(player, current);
              if (att > 3) {
                return 1.1;
              }
              if (att > 0) {
                return 1;
              }
              if (att < -3) {
                return -1.1;
              }
              if (att < 0) {
                return -1;
              }
            });
          },
          target(player, target) {
            if (target.hasJudge("bingliang")) {
              return 0;
            }
            return -1.5 / Math.sqrt(target.countCards("h") + 1);
          }
        }
      }
    }
  },
  skill: {
    lanyinjia: {
      equipSkill: true,
      enable: ["chooseToUse", "chooseToRespond"],
      filterCard: true,
      viewAs: { name: "shan" },
      viewAsFilter(player) {
        if (!player.countCards("hs")) {
          return false;
        }
      },
      position: "hs",
      prompt: "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u95EA\u4F7F\u7528\u6216\u6253\u51FA",
      check(card) {
        return 6 - get.value(card);
      },
      ai: {
        respondShan: true,
        skillTagFilter(player) {
          if (!player.countCards("hs")) {
            return false;
          }
        },
        effect: {
          target(card, player, target, current) {
            if (get.tag(card, "respondShan") && current < 0 && target.countCards("hs")) {
              return 0.59;
            }
          }
        },
        order: 4,
        useful: -0.5,
        value: -0.5
      }
    },
    lanyinjia2: {
      equipSkill: true,
      trigger: { player: "damageBegin4" },
      forced: true,
      filter(event, player) {
        return event.card && event.card.name === "sha" && player.getEquips("lanyinjia").length > 0;
      },
      async content(event, trigger, player) {
        const cards = player.getEquips("lanyinjia");
        if (cards.length) {
          await player.discard({ cards });
        }
      }
    },
    zhungangshuo: {
      equipSkill: true,
      trigger: { player: "useCardToPlayered" },
      logTarget: "target",
      filter(event, player) {
        return event.card.name === "sha" && (event.player.hasCards("h") || player.hasCards("h"));
      },
      check(event, player) {
        const target = event.target;
        if (get.attitude(player, target) >= 0) {
          return false;
        }
        if (player.hasCard((card) => get.value(card) >= 8)) {
          return false;
        }
        const n1 = event.target.countCards("h");
        return n1 > 0 && n1 <= player.countCards("h");
      },
      async content(event, trigger, player) {
        await game.delayx();
        await trigger.target.discardPlayerCard({
          target: player,
          position: "h",
          forced: true
        });
        await player.discardPlayerCard({
          target: trigger.target,
          position: "h",
          forced: true
        });
      }
    },
    qibaodao: {
      audio: "qibaodao2",
      equipSkill: true,
      trigger: { source: "damageBegin1" },
      forced: true,
      logTarget: "player",
      filter(event) {
        return event.card && event.card.name === "sha" && event.player.isHealthy() && event.notLink();
      },
      async content(event, trigger, player) {
        trigger.num++;
      },
      ai: {
        effect: {
          player(card, player, target, current, isLink) {
            if (card.name === "sha" && !isLink && target.isHealthy() && get.attitude(player, target) > 0) {
              return [1, -2];
            }
          }
        }
      }
    },
    qibaodao2: {
      inherit: "qinggang_skill",
      audio: true
    },
    g_jinchan: {
      cardSkill: true,
      trigger: { target: "useCardToBefore" },
      forced: true,
      popup: false,
      filter(event, player) {
        var _a;
        if (event.player === player) {
          return false;
        }
        if ((_a = event.getParent()) == null ? void 0 : _a.directHit.includes(player)) {
          return false;
        }
        const num = player.countCards("h", "jinchan");
        return num > 0 && num === player.countCards("h");
      },
      async content(event, trigger, player) {
        const next = player.chooseToUse({ prompt: `\u662F\u5426\u5BF9${get.translation(trigger.card)}\u4F7F\u7528\u3010\u91D1\u8749\u8131\u58F3\u3011\uFF1F` }).set("ai1", () => _status.event.bool).set("bool", -get.effect(player, trigger.card, trigger.player, player)).set("respondTo", [trigger.player, trigger.card]).set("filterCard", (card, player2) => {
          if (get.name(card) !== "jinchan") {
            return false;
          }
          return lib.filter.cardEnabled(card, player2, "forceEnable");
        });
        trigger.jinchan = true;
        await next;
        delete trigger.jinchan;
      }
    },
    g_jinchan2: {
      trigger: {
        player: "loseAfter",
        global: "loseAsyncAfter"
      },
      forced: true,
      cardSkill: true,
      filter(event, player) {
        if (event.type !== "discard") {
          return false;
        }
        const evt = event.getl(player);
        if (!evt || !evt.cards2 || !evt.cards2.length) {
          return false;
        }
        for (const card of evt.cards2) {
          if (card.name === "jinchan") {
            return true;
          }
        }
        return false;
      },
      async content(event, trigger, player) {
        let num = 0;
        const cards = trigger.getl(player).cards2;
        for (const card of cards) {
          if (card.name === "jinchan") {
            num++;
          }
        }
        if (num) {
          await player.draw(num);
        }
      }
    },
    yinyueqiang: {
      equipSkill: true,
      trigger: { player: ["useCard", "respondAfter"] },
      filter(event, player) {
        if (_status.currentPhase === player) {
          return false;
        }
        if (!event.cards) {
          return false;
        }
        if (event.cards.length !== 1) {
          return false;
        }
        if (lib.filter.autoRespondSha.call({ player })) {
          return false;
        }
        return get.color(event.cards[0]) === "black" && player.hasHistory("lose", (evt) => {
          var _a;
          return evt.getParent() === event && ((_a = evt.hs) == null ? void 0 : _a.length) === 1;
        });
      },
      direct: true,
      clearTime: true,
      async content(event, trigger, player) {
        await player.chooseToUse(`###${get.prompt(event.name)}###\u5BF9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011`).set("filterCard", (card, player2, event2) => {
          if (get.name(card) !== "sha") {
            return false;
          }
          return lib.filter.filterCard(card, player2, event2);
        }).set("addCount", false).set("logSkill", event.name).forResult();
      }
    },
    caomu_skill: {
      cardSkill: true,
      charlotte: true,
      trigger: { player: "phaseDrawBegin" },
      forced: true,
      popup: false,
      async content(event, trigger, player) {
        trigger.num--;
      },
      group: "caomu_skill2"
    },
    caomu_skill2: {
      cardSkill: true,
      charlotte: true,
      trigger: { player: "phaseDrawEnd" },
      forced: true,
      popup: false,
      async content(event, trigger, player) {
        const targets = game.filterPlayer((current) => get.distance(current, player) === 1 && player !== current);
        if (targets.length) {
          await game.asyncDraw(targets);
        }
      }
    }
  },
  translate: {
    qijia: "\u5F03\u7532\u66F3\u5175",
    qijia_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u88C5\u5907\u533A\u91CC\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u624B\u724C\u533A\u548C\u88C5\u5907\u533A\u91CC\u6240\u6709\u7684\u6B66\u5668\u548C-1\u5750\u9A91\uFF1B2.\u5F03\u7F6E\u624B\u724C\u533A\u548C\u88C5\u5907\u533A\u91CC\u6240\u6709\u7684\u9632\u5177\u548C+1\u5750\u9A91\u3002",
    jinchan: "\u91D1\u8749\u8131\u58F3",
    g_jinchan2: "\u91D1\u8749\u8131\u58F3",
    g_jinchan2_info: "\u5F53\u4F60\u56E0\u5F03\u7F6E\u800C\u5931\u53BB\u3010\u91D1\u8749\u8131\u58F3\u3011\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
    jinchan_info: "\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u724C\u5BF9\u4F60\u751F\u6548\u65F6\uFF0C\u82E5\u4F60\u7684\u6240\u6709\u624B\u724C\u5747\u4E3A\u3010\u91D1\u8749\u8131\u58F3\u3011\uFF0C\u5219\u4F60\u53EF\u4EE5\u4F7F\u7528\u6B64\u724C\u3002\u4F60\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u5E76\u6478\u4E24\u5F20\u724C\u3002\u5F53\u4F60\u56E0\u5F03\u7F6E\u800C\u5931\u53BB\u3010\u91D1\u8749\u8131\u58F3\u3011\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
    fulei: "\u6D6E\u96F7",
    fulei_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u4F7F\u7528\u3002\u4F60\u5C06\u3010\u6D6E\u96F7\u3011\u7F6E\u5165\u5224\u5B9A\u533A\u3002\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\u2660\uFF0C\u5219\u76EE\u6807\u89D2\u8272\u53D7\u5230X\u70B9\u96F7\u7535\u4F24\u5BB3\uFF08X\u4E3A\u6B64\u724C\u5224\u5B9A\u7ED3\u679C\u4E3A\u2660\u7684\u6B21\u6570\uFF09\u3002\u5224\u5B9A\u5B8C\u6210\u540E\uFF0C\u5C06\u6B64\u724C\u79FB\u52A8\u5230\u4E0B\u5BB6\u7684\u5224\u5B9A\u533A\u91CC\u3002",
    qibaodao: "\u4E03\u5B9D\u5200",
    qibaodao_info: "\u653B\u51FB\u8303\u56F42\uFF1B\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u89C6\u76EE\u6807\u9632\u5177\uFF0C\u82E5\u76EE\u6807\u89D2\u8272\u672A\u635F\u5931\u4F53\u529B\u503C\uFF0C\u6B64\u3010\u6740\u3011\u4F24\u5BB3+1\u3002",
    qibaodao2: "\u4E03\u5B9D\u5200",
    zhungangshuo: "\u8860\u94A2\u69CA",
    zhungangshuo_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE4\u8BE5\u89D2\u8272\u5F03\u7F6E\u4F60\u7684\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u624B\u724C\u3002",
    lanyinjia: "\u70C2\u94F6\u7532",
    lanyinjia_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u3010\u95EA\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002\u9501\u5B9A\u6280\uFF0C\u3010\u70C2\u94F6\u7532\u3011\u4E0D\u4F1A\u65E0\u6548\u5316\uFF1B\u5F53\u4F60\u53D7\u5230\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u5F03\u7F6E\u3010\u70C2\u94F6\u7532\u3011\u3002",
    yinyueqiang: "\u94F6\u6708\u67AA",
    yinyueqiang_info: "\u4F60\u7684\u56DE\u5408\u5916\uFF0C\u6BCF\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u4E86\u4E00\u5F20\u9ED1\u8272\u624B\u724C\uFF08\u82E5\u4E3A\u4F7F\u7528\u5219\u5728\u5B83\u7ED3\u7B97\u4E4B\u524D\uFF09\uFF0C\u4F60\u53EF\u4EE5\u7ACB\u5373\u5BF9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u4EFB\u610F\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
    shengdong: "\u58F0\u4E1C\u51FB\u897F",
    shengdong_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u4EA4\u7ED9\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u5176\u5C06\u4E24\u5F20\u724C\u4EA4\u7ED9\u53E6\u4E00\u540D\u7531\u4F60\u9009\u62E9\u7684\u5176\u4ED6\u89D2\u8272\uFF08\u4E0D\u8DB3\u5219\u5168\u7ED9\uFF0C\u5B58\u6D3B\u89D2\u8272\u4E0D\u8D85\u8FC72\u65F6\u53EF\u91CD\u94F8\uFF09\u3002",
    zengbin: "\u589E\u5175\u51CF\u7076",
    zengbin_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u5F20\u975E\u57FA\u672C\u724C\uFF1B2.\u5F03\u7F6E\u4E24\u5F20\u724C\u3002",
    caomu: "\u8349\u6728\u7686\u5175",
    caomu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u5C06\u3010\u8349\u6728\u7686\u5175\u3011\u653E\u7F6E\u4E8E\u8BE5\u89D2\u8272\u7684\u5224\u5B9A\u533A\u91CC\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0D\u4E3A\u6885\u82B1\uFF1A\u6478\u724C\u9636\u6BB5\uFF0C\u76EE\u6807\u89D2\u8272\u5C11\u6478\u4E00\u5F20\u724C\uFF1B\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4E0E\u5176\u8DDD\u79BB\u4E3A1\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002"
  },
  list: [
    ["spade", 1, "caomu"],
    ["club", 3, "caomu"],
    ["heart", 12, "shengdong"],
    ["club", 9, "shengdong"],
    ["spade", 9, "shengdong"],
    ["diamond", 4, "zengbin"],
    ["heart", 6, "zengbin"],
    ["spade", 7, "zengbin"],
    ["diamond", 12, "yinyueqiang"],
    ["spade", 11, "jinchan"],
    ["club", 12, "jinchan"],
    ["club", 13, "jinchan"],
    ["club", 12, "qijia"],
    ["club", 13, "qijia"],
    ["spade", 1, "fulei"],
    ["spade", 6, "qibaodao"],
    ["spade", 5, "zhungangshuo"],
    ["spade", 2, "lanyinjia"],
    ["club", 2, "lanyinjia"]
  ]
};
export {
  sp_default as default,
  type
};
