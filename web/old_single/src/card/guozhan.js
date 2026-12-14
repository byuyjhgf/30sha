import { lib, game, ui, get, ai, _status } from "noname";
const type = "card";
var guozhan_default = {
  name: "guozhan",
  connect: true,
  card: {
    zhaoshu: {
      audio: true,
      mode: ["guozhan"],
      bingzhu: ["\u5218\u5B8F", "\u8881\u672F", "\u53F8\u9A6C\u708E"],
      fullskin: true,
      type: "equip",
      subtype: "equip5",
      skills: ["zhaoshu_skill"],
      async content(event, trigger, player) {
        if (player.getStat().skill.zhaoshu_skill) {
          delete player.getStat().skill.zhaoshu_skill;
        }
        for (const current of game.filterPlayer2()) {
          if (current.getStat().skill.zhaoshu_global) {
            delete current.getStat().skill.zhaoshu_global;
          }
        }
        const target = event.target;
        const cards = event.cards.filterInD();
        if (cards.length && target.isAlive()) {
          target.addToExpansion(cards, "gain2").gaintag.add("zhaoshu_skill");
          target.addSkill("zhaoshu_skill");
          game.addGlobalSkill("zhaoshu_global");
        }
      },
      async onEquip(event, trigger, player) {
        if (player.getStat().skill.zhaoshu_skill) {
          delete player.getStat().skill.zhaoshu_skill;
        }
        for (const current of game.filterPlayer2()) {
          if (current.getStat().skill.zhaoshu_global) {
            delete current.getStat().skill.zhaoshu_global;
          }
        }
        if (player.isAlive()) {
          player.addToExpansion({
            cards: [event.card],
            animate: "giveAuto",
            gaintag: ["zhaoshu_skill"]
          });
          player.markAuto("zhaoshu_skill", [event.card]);
          player.addSkill("zhaoshu_skill");
          game.addGlobalSkill("zhaoshu_global");
        }
      },
      ai: {
        order: 12,
        value: 3,
        useful: 1,
        result: {
          keepAI: true,
          target: 1
        }
      }
    },
    gz_haolingtianxia: {
      audio: true,
      mode: ["guozhan"],
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget(card, player, target) {
        return target !== player && !target.isMinHp();
      },
      async content(event, trigger, player) {
        const target = event.target;
        const judge = get.mode() === "guozhan" ? "identity" : "group";
        if (!target.isIn()) {
          return;
        }
        const str = get.translation(target);
        const card = new lib.element.VCard({ name: "sha", isCard: true });
        const targets = game.filterPlayer((current) => current !== target).sortBySeat();
        for (const current of targets) {
          if (!target.isIn()) {
            return;
          }
          if (!current || !current.isIn() || current.hasSkill("diaohulishan")) {
            continue;
          }
          let choiceList = [`\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9${str}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011`, `\u5F03\u7F6E${str}\u4E00\u5F20\u724C`];
          let choices = ["\u51FA\u6740", "\u5F03\u724C", "cancel2"];
          if (current[judge] === "wei") {
            choiceList[0] = choiceList[0].slice(6);
            choiceList[1] = `\u83B7\u5F97${choiceList[1].slice(2)}`;
            choices[1] = "\u5F97\u724C";
          }
          if (!current.canUse(card, target, false) || current[judge] !== "wei" && !current.countDiscardableCards(current, "he")) {
            choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
            choices.remove("\u51FA\u6740");
          }
          if (!target.countCards("he")) {
            choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
            choices.remove(current[judge] === "wei" ? "\u5F97\u724C" : "\u5F03\u724C");
          }
          if (choices.length > 1) {
            const { control } = await current.chooseControl(choices).set("prompt", "\u53F7\u4EE4\u5929\u4E0B\uFF1A\u8BF7\u9009\u62E9\u5176\u4E2D\u4E00\u9879").set("target", target).set("ai", () => {
              const player2 = get.event().player;
              const target2 = get.event().target;
              const choices2 = get.event().controls;
              const guohe = new lib.element.VCard({ name: "guohe_copy2" });
              const shunshou = new lib.element.VCard({ name: "shunshou_copy2" });
              const sha = new lib.element.VCard({ name: "sha" });
              const num = Math.max(0, choices2.includes("\u5F03\u724C") ? get.effect(target2, guohe, player2) : 0, choices2.includes("\u5F97\u724C") ? get.effect(target2, shunshou, player2) : 0);
              if (choices2.includes("\u51FA\u6740") && get.effect(player2, guohe, player2) + get.effect(target2, sha, player2) > num) {
                return "\u51FA\u6740";
              }
              if (choices2.includes("\u5F97\u724C") && num > 0) {
                return "\u5F97\u724C";
              }
              if (choices2.includes("\u5F03\u724C") && num > 0) {
                return "\u5F03\u724C";
              }
              return "cancel2";
            }).forResult();
            if (control !== "cancel2") {
              if (control === "\u51FA\u6740") {
                if (current[judge] !== "wei") {
                  await current.chooseToDiscard("he", true);
                }
                await current.useCard(card, target, false);
              } else {
                await current[current[judge] === "wei" ? "gainPlayerCard" : "discardPlayerCard"](target, true, "he").set("boolline", true);
              }
            }
          }
        }
      },
      ai: {
        order: 6,
        value: 9,
        useful: 6,
        tag: {
          damage: 1,
          discard: 1,
          loseCard: 1
        },
        result: {
          target(player, target) {
            return -1.5 * (game.countPlayer() - 1);
          }
        }
      }
    },
    gz_kefuzhongyuan: {
      audio: true,
      mode: ["guozhan"],
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget: true,
      selectTarget: [1, Infinity],
      async content(event, trigger, player) {
        const target = event.target;
        const judge = get.mode() === "guozhan" ? "identity" : "group";
        let p1 = "\u8BF7\u9009\u62E9\u3010\u6740\u3011\u7684\u76EE\u6807";
        let p2 = "\u6216\u70B9\u51FB\u300C\u53D6\u6D88\u300D\u6478\u4E00\u5F20\u724C";
        if (target[judge] === "shu") {
          p1 += "\uFF08\u4F24\u5BB3+1\uFF09";
          p2 = "\u6216\u70B9\u51FB\u300C\u53D6\u6D88\u300D\u6478\u4E24\u5F20\u724C";
        }
        const next = target.chooseUseTarget("sha", p1, p2, false);
        if (target[judge] === "shu") {
          next.set("oncard", () => {
            _status.event.baseDamage++;
          });
        }
        const result = await next.forResult();
        if (!result.bool) {
          target.draw(target[judge] === "shu" ? 2 : 1);
        }
      },
      ai: {
        wuxie(target, card, player, viewer) {
          if (get.mode() === "guozhan") {
            if (!_status._aozhan) {
              if (!player.isMajor()) {
                if (!viewer.isMajor()) {
                  return 0;
                }
              }
            }
          }
        },
        order: 4,
        value: 9,
        useful: 6,
        tag: {
          gain: 1
        },
        result: { target: 1.5 }
      }
    },
    gz_guguoanbang: {
      audio: true,
      mode: ["guozhan"],
      fullskin: true,
      type: "trick",
      enable: true,
      selectTarget: -1,
      toself: true,
      filterTarget(card, player, target) {
        return target === player;
      },
      modTarget: true,
      async content(event, trigger, player) {
        var _a, _b, _c;
        const { target } = event;
        const judge = get.mode() === "guozhan" ? "identity" : "group";
        await target.draw(8);
        if (!target.countDiscardableCards(target, "h")) {
          return;
        }
        const targets = game.filterPlayer((current) => current !== target && current[judge] === "wu");
        const result = await target.chooseToDiscard("\u8BF7\u5F03\u7F6E\u81F3\u5C11\u516D\u5F20\u624B\u724C", [6, target.countCards("h")], true, "h", "allowChooseAll").set("ai", (card) => {
          const player2 = get.event().player;
          const targetx = get.event().targetx;
          if (2 * ui.selected.targets >= targetx.filter((current) => get.attitude(player2, current) > 0).length) {
            return 0;
          }
          return 6 - get.value(card);
        }).set("targetx", targets).forResult();
        if (target[judge] !== "wu" || !((_a = result.cards) == null ? void 0 : _a.someInD("d"))) {
          return;
        }
        const give_cards = result.cards.filterInD("d");
        while (targets.length && give_cards.length) {
          let result2;
          result2 = await target.chooseButton(["\u662F\u5426\u5C06\u5F03\u7F6E\u7684\u724C\u4EA4\u7ED9\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\uFF1F", give_cards], [1, 2]).set("ai", (button) => {
            const player2 = get.event().player;
            const targetx = get.event().targetx;
            const { link } = button;
            if (targetx.some((current) => get.attitude(player2, current) > 0)) {
              return get.value(link);
            }
            if (!ui.selected.buttons.length && get.name(link) === "du" && targetx.some((current) => get.attitude(player2, current) < 0 && !current.hasSkillTag("nodu"))) {
              return 1;
            }
            return 0;
          }).set("targetx", targets).set("cards", give_cards).forResult();
          if ((result2 == null ? void 0 : result2.bool) && ((_b = result2 == null ? void 0 : result2.links) == null ? void 0 : _b.length)) {
            const { links } = result2;
            result2 = await target.chooseTarget(true, `\u9009\u62E9\u83B7\u5F97${get.translation(links)}\u7684\u89D2\u8272`, (card, player2, target2) => {
              return get.event().targetx.includes(target2);
            }).set("targetx", targets).set("ai", (target2) => {
              const player2 = get.event().player;
              const toEnemy = get.event().toEnemy;
              let att = get.attitude(player2, target2);
              if (toEnemy) {
                if (target2.hasSkillTag("nodu")) {
                  return 0;
                }
                return 1 - att;
              }
              if (att < 3) {
                return 0;
              }
              if (target2.hasSkillTag("nogain")) {
                att /= 10;
              }
              return Math.max(0.1, att / Math.sqrt(1 + target2.countCards("h")));
            }).set("toEnemy", get.name(links[0]) === "du").forResult();
            if ((result2 == null ? void 0 : result2.bool) && ((_c = result2 == null ? void 0 : result2.targets) == null ? void 0 : _c.length)) {
              const [current] = result2.targets;
              target.line(current, "green");
              targets.remove(current);
              give_cards.removeArray(links);
              const next = current.gain(links, "gain2");
              next.giver = target;
              await next;
            } else {
              break;
            }
          } else {
            break;
          }
        }
      },
      ai: {
        wuxie(target, card, player, viewer) {
          if (get.mode() === "guozhan") {
            if (!_status._aozhan) {
              if (!player.isMajor()) {
                if (!viewer.isMajor()) {
                  return 0;
                }
              }
            }
          }
        },
        order: 8,
        value: 9,
        useful: 6,
        tag: {
          draw: 8,
          loseCard: 6,
          discard: 6
        },
        result: {
          target(player, target) {
            const judge = get.mode() === "guozhan" ? "identity" : "group";
            if (target[judge] !== "wu") {
              return 3;
            }
            return Math.max(3, Math.min(8, 2 * game.countPlayer((current) => current[judge] === "wu")));
          }
        }
      }
    },
    gz_wenheluanwu: {
      audio: true,
      mode: ["guozhan"],
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget: true,
      selectTarget: -1,
      ignoreTarget(card, player, target) {
        return target.countCards("h") === 0;
      },
      async content(event, trigger, player) {
        const target = event.target;
        const judge = get.mode() === "guozhan" ? "identity" : "group";
        if (!target.countCards("h") || !player.isIn()) {
          return;
        }
        target.showHandcards();
        const str = get.translation(target);
        const result = await player.chooseControl().set("prompt", "\u6587\u548C\u4E71\u6B66\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", [`\u4EE4${str}\u5F03\u7F6E\u4E24\u5F20\u7C7B\u578B\u4E0D\u540C\u7684\u624B\u724C`, `\u5F03\u7F6E${str}\u7684\u4E00\u5F20\u624B\u724C`]).set("ai", () => {
          const target2 = _status.event.getParent().target;
          const hs = target2.getCards("h");
          const type2 = [];
          const att = get.attitude(_status.event.player, target2);
          if (hs.length < 2) {
            return att > 0 ? 1 : 0;
          }
          hs.forEach((i) => {
            type2.add(get.type2(i, target2));
          });
          if (target2[judge] !== "qun") {
            if (Boolean(att > 0) === Boolean(type2.length > 1)) {
              return 1;
            }
            return 0;
          }
          if (type2.length < 2 || target2.hp < 3) {
            return att > 0 ? 1 : 0;
          }
          if (hs.length === 2) {
            return att > 0 ? 0 : 1;
          }
          return att > 0 ? 1 : 0;
        }).forResult();
        let result2;
        if (result.index === 0) {
          const list = [];
          const hs = target.getCards("h");
          for (const i of hs) {
            if (lib.filter.cardDiscardable(i, target, "gz_wenheluanwu")) {
              list.add(get.type2(i, target));
            }
            if (list.length > 1) {
              break;
            }
          }
          if (list.length > 1) {
            result2 = await target.chooseToDiscard("h", true, "\u8BF7\u5F03\u7F6E\u4E24\u5F20\u7C7B\u578B\u4E0D\u540C\u7684\u624B\u724C", 2, (card, player2) => {
              if (!ui.selected.cards.length) {
                return true;
              }
              return get.type2(card, target) !== get.type2(ui.selected.cards[0], target);
            }).set("complexCard", true).forResult();
          } else if (list.length === 1) {
            result2 = await target.chooseToDiscard("h", true).forResult();
          } else {
            return;
          }
        } else {
          result2 = await player.discardPlayerCard(target, "h", true, "visible").forResult();
        }
        if (target[judge] === "qun" && target.isIn() && !target.countCards("h") && result2.bool) {
          await target.draw(Math.min(5, target.hp));
        }
      },
      ai: {
        order: 6,
        value: 10,
        useful: 6,
        tag: {
          discard: 1.5,
          loseCard: 1.5
        },
        result: { target: -1.5 }
      }
    },
    liulongcanjia: {
      audio: true,
      mode: ["guozhan"],
      bingzhu: ["\u66F9\u64CD"],
      fullskin: true,
      type: "equip",
      subtype: "equip6",
      subtypes: ["equip3", "equip4"],
      nomod: true,
      nopower: true,
      //unique:true,
      distance: {
        globalFrom: -1,
        globalTo: 1
      },
      skills: ["liulongcanjia"],
      ai: {
        equipValue(card, player) {
          if (player.countCards("e", { subtype: ["equip3", "equip4"] }) > 1) {
            return 1;
          }
          if (player.hasSkill("gzzongyu")) {
            return 9;
          }
          if (game.hasPlayer((current) => current.hasSkill("gzzongyu") && get.attitude(player, current) <= 0)) {
            return 1;
          }
          return 7.2;
        },
        basic: {
          equipValue: 7.2
        }
      }
    },
    minguangkai: {
      audio: true,
      mode: ["guozhan"],
      fullskin: true,
      type: "equip",
      subtype: "equip2",
      skills: ["minguangkai_cancel", "minguangkai_link"],
      ai: {
        basic: {
          equipValue: 6
        }
      }
    },
    dinglanyemingzhu: {
      audio: true,
      mode: ["guozhan"],
      bingzhu: ["\u5B59\u6743"],
      fullskin: true,
      type: "equip",
      subtype: "equip5",
      nomod: true,
      nopower: true,
      loseDelay: false,
      unique: true,
      global: "g_dinglanyemingzhu_ai",
      skills: ["dinglanyemingzhu_skill"],
      ai: {
        equipValue(card, player) {
          if (player.hasSkill("jubao")) {
            return 8;
          }
          if (player.hasSkill("gz_zhiheng")) {
            return 6;
          }
          if (game.hasPlayer((current) => current.hasSkill("jubao") && get.attitude(player, current) <= 0)) {
            return 0;
          }
          return 7;
        },
        basic: {
          equipValue: 6.5
        }
      },
      async onLose(event, trigger, player) {
        if (player.getStat().skill.dinglanyemingzhu_skill) {
          delete player.getStat().skill.dinglanyemingzhu_skill;
        }
      }
    },
    feilongduofeng: {
      audio: true,
      mode: ["guozhan"],
      bingzhu: ["\u5218\u5907"],
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      nomod: true,
      nopower: true,
      unique: true,
      global: "g_feilongduofeng_ai",
      distance: { attackFrom: -1 },
      skills: ["feilongduofeng", "feilongduofeng3"],
      ai: {
        equipValue(card, player) {
          if (player.hasSkill("zhangwu")) {
            return 9;
          }
          if (game.hasPlayer((current) => current.hasSkill("zhangwu") && get.attitude(player, current) <= 0)) {
            return 1;
          }
          return 8;
        },
        basic: {
          equipValue: 7
        }
      }
    },
    taipingyaoshu: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip2",
      bingzhu: ["\u5F20\u89D2", "\u5E84\u5468"],
      cardcolor: "heart",
      nomod: true,
      nopower: true,
      unique: true,
      global: ["g_taipingyaoshu_ai"],
      skills: ["taipingyaoshu"],
      ai: {
        equipValue(card, player) {
          if (player.hasSkill("wendao")) {
            return 9;
          }
          if (game.hasPlayer((current) => current.hasSkill("wendao") && get.attitude(player, current) <= 0)) {
            return 1;
          }
          return 6;
        },
        basic: {
          equipValue: 6
        }
      },
      filterLose(card, player) {
        if (player.hasSkillTag("unequip2")) {
          return false;
        }
        return true;
      },
      loseDelay: false,
      async onLose(event, trigger, player) {
        player.addTempSkill("taipingyaoshu_lose");
      }
    },
    jilinqianyi: {
      audio: true,
      mode: ["guozhan"],
      bingzhu: ["\u53F8\u9A6C\u61FF"],
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      nomod: true,
      nopower: true,
      unique: true,
      skills: ["jilinqianyi_skill"],
      ai: {
        equipValue(card, player) {
          if (!player.getDamagedHp()) {
            return 0;
          }
          if (player.hasSkill("gz_shujuan")) {
            return 9;
          }
          if (game.hasPlayer((current) => current.hasSkill("gz_shujuan") && get.attitude(player, current) <= 0 && player.getDamagedHp())) {
            return 1;
          }
          return 4;
        },
        basic: {
          equipValue: 7
        }
      }
    },
    yuxi: {
      audio: true,
      mode: ["guozhan"],
      bingzhu: ["\u5218\u5B8F", "\u8881\u672F", "\u53F8\u9A6C\u708E"],
      fullskin: true,
      type: "equip",
      subtype: "equip5",
      skills: ["yuxi_skill"],
      ai: {
        equipValue: 9
      }
    },
    xietianzi: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable(card, player, event) {
        if (get.mode() === "guozhan" && !player.isMajor()) {
          return false;
        }
        if (player.hasSkill("xietianzi")) {
          return false;
        }
        if (_status.currentPhase !== player) {
          return false;
        }
        let evt = event || _status.event;
        if (evt.name !== "chooseToUse") {
          evt = evt.getParent("chooseToUse");
        }
        return evt.type === "phase";
      },
      toself: true,
      filterTarget(card, player, target) {
        return player === target;
      },
      selectTarget: -1,
      async content(event, trigger, player) {
        const evt = _status.event.getParent("phaseUse");
        if (evt && evt.name === "phaseUse") {
          evt.skipped = true;
        }
        event.target.addTempSkill("xietianzi");
      },
      ai: {
        order: 0.5,
        value: 4,
        useful: 2,
        result: {
          target(player, target) {
            if (target.countCards("h") >= 2) {
              return 1;
            }
            return 0;
          }
        }
      }
    },
    shuiyanqijunx: {
      audio: true,
      fullskin: true,
      type: "trick",
      cardnature: "thunder",
      filterTarget(card, player, target) {
        return target !== player && (get.mode() !== "guozhan" || _status.mode === "yingbian" || _status.mode === "free" || target.hasCards("e"));
      },
      enable: true,
      defaultYingbianEffect: "add",
      async content(event, trigger, player) {
        const target = event.target;
        const discardableEquips = target.getCards("e", (card) => lib.filter.cardDiscardable(card, target, "shuiyanqijunx"));
        if (event.card.yingbian_all) {
          await target.discard({ cards: discardableEquips });
          await target.damage({ nature: "thunder" });
          return;
        }
        if (!discardableEquips.length) {
          const next = target.damage();
          if (!get.is.single()) {
            game.setNature(next, "thunder", true);
          }
          await next;
          return;
        }
        const result = await target.chooseControl({
          prompt: "\u6C34\u6DF9\u4E03\u519B",
          prompt2: `\u8BF7\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6E\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C\uFF1B\u2489\u53D7\u5230${get.translation(player)}\u9020\u6210\u76841\u70B9\u96F7\u7535\u4F24\u5BB3\u3002`,
          controls: ["discard_card", "take_damage"],
          ai(event2, player2) {
            var _a, _b;
            const eff = get.damageEffect(player2, event2.player, player2, "thunder");
            if (eff > 0) {
              return "take_damage";
            }
            if (player2.hasSkillTag("noe")) {
              return "discard_card";
            }
            if (!eff) {
              return "take_damage";
            }
            if (player2.isDamaged() && player2.hasCard((card) => get.name(card) === "baiyin" && get.recoverEffect(player2, player2, _status.event.player) > 0, "e")) {
              return "discard_card";
            }
            if (player2.hasCard((card) => get.value(card, player2) <= 0, "e") && !player2.hasCard((card) => get.value(card, player2) > Math.max(7, 12 - player2.hp), "e")) {
              return "discard_card";
            }
            if ((_b = (_a = lib.skill.huxinjing).filter) == null ? void 0 : _b.call(
              _a,
              // @ts-expect-error /-/
              {
                player: player2,
                card: event2.card,
                source: event2.player,
                num: 1
              },
              player2
            )) {
              return "take_damage";
            }
            if (player2.hp > 2 && player2.countCards("e") > 2 || player2.hp > 1 && player2.countCards("e") > 3) {
              return "take_damage";
            }
            return "discard_card";
          }
        }).forResult();
        if (result.control === "discard_card") {
          await target.discard({ cards: discardableEquips });
        } else {
          const next = target.damage();
          if (!get.is.single()) {
            game.setNature(next, "thunder", true);
          }
          await next;
        }
      },
      ai: {
        canLink(player, target, card) {
          if (!target.isLinked() || player.hasSkill("jueqing") || target.hasSkill("gangzhi") || player.hasSkill("gangzhi")) {
            return false;
          }
          const es = target.getCards("e");
          let val = 0;
          if (!es.length) {
            return true;
          }
          for (const i of es) {
            if (i.name === "baiyin" && target.isDamaged() && get.recoverEffect(target)) {
              val += get.value({ name: "tao" }, target);
            } else {
              val -= get.value(i, target);
            }
          }
          if (0.15 * val > 2 * get.sgn(get.damageEffect(target, player, target, "thunder"))) {
            return false;
          }
          return true;
        },
        order: 6,
        value: 4,
        useful: 2,
        tag: {
          damage: 1,
          thunderDamage: 1,
          natureDamage: 1,
          loseCard: 1
        },
        yingbian(card, player, targets, viewer) {
          if (get.attitude(viewer, player) <= 0) {
            return 0;
          }
          let base = 0;
          if (get.cardtag(card, "yingbian_all")) {
            if (targets.filter((current) => {
              return get.damageEffect(current, player, player, "thunder") > 0 && current.countCards("e", (card2) => get.value(card2, current) <= 0) < 2 && current.countCards("e", (card2) => get.value(card2, current) > 0) > 0;
            }).length) {
              base += 6;
            }
          }
          if (get.cardtag(card, "yingbian_add")) {
            if (game.hasPlayer((current) => !targets.includes(current) && lib.filter.targetEnabled2(card, player, current) && get.effect(current, card, player, player) > 0)) {
              base += 6;
            }
          }
          return 0;
        },
        result: {
          target(player, target, card, isLink) {
            const es = target.getCards("e");
            const eff = 2 * get.sgn(get.damageEffect(target, player, target, "thunder"));
            if (isLink || !es.length) {
              return eff;
            }
            let val = 0;
            for (const i of es) {
              if (i.name === "baiyin" && target.isDamaged() && get.recoverEffect(target)) {
                val += 6;
              } else {
                val -= get.value(i, target);
              }
            }
            return Math.max(eff, 0.15 * val);
          }
        }
      }
    },
    lulitongxin: {
      fullskin: true,
      audio: true,
      type: "trick",
      enable(card, player) {
        if (get.mode() === "versus") {
          return true;
        }
        return game.hasPlayer((current) => current.isMajor());
      },
      mode: ["guozhan", "versus"],
      filterTarget: true,
      recastable: true,
      changeTarget(player, targets) {
        const target = targets[0];
        game.filterPlayer((current) => {
          if (get.mode() === "versus") {
            return current.isFriendOf(target);
          }
          return current.isMajor() === target.isMajor() && current !== target && !current.hasSkill("diaohulishan");
        }, targets);
      },
      async content(event, trigger, player) {
        const target = event.target;
        if (get.mode() === "versus") {
          if (target.isEnemyOf(player)) {
            await target.link(true);
          } else if (target.isLinked()) {
            await target.draw();
          }
        } else if (target.isLinked()) {
          await target.draw();
        } else {
          await target.link();
        }
      },
      ai: {
        order: 7.5,
        value: 4,
        useful: 2,
        wuxie: (target, card, player, viewer, status) => {
          if (target.hasSkillTag("noLink") || target.hasSkillTag("nodamage") || target.hasSkillTag("nofire") || target.hasSkillTag("nothunder")) {
            return 0;
          }
          if (get.damageEffect(target, player, viewer, "thunder") >= 0 || get.damageEffect(target, player, viewer, "fire") >= 0) {
            return 0;
          }
          if (target.hp + target.hujia > 2 && target.mayHaveShan(viewer, "use")) {
            return 0;
          }
        },
        result: {
          target(player, target) {
            if (target.hasSkillTag("noLink") || target.hasSkillTag("nodamage")) {
              return 0;
            }
            if (get.mode() === "versus") {
              if (target.isFriendOf(player)) {
                return target.isLinked() ? 1 : 0;
              }
              return target.isLinked() ? 0 : -1;
            }
            return target.isLinked() ? 1 : -1;
          }
        }
      }
    },
    lianjunshengyan: {
      fullskin: true,
      audio: true,
      type: "trick",
      enable(card, player) {
        if (get.mode() === "guozhan") {
          return !player.isUnseen();
        }
        return true;
      },
      mode: ["guozhan", "boss"],
      filterTarget(card, player, target) {
        if (get.mode() === "guozhan") {
          return target !== player && target.identity !== "unknown" && !target.isFriendOf(player);
        }
        return true;
      },
      selectTarget() {
        return get.mode() === "guozhan" ? 1 : -1;
      },
      changeTarget(player, targets) {
        if (get.mode() === "guozhan") {
          const target = targets[0];
          targets.push(player);
          if (target.identity !== "ye") {
            game.filterPlayer((current) => target !== current && target.isFriendOf(current) && !current.hasSkill("diaohulishan"), targets);
          }
        }
      },
      async content(event, trigger, player) {
        const target = event.target;
        const targets = event.targets;
        if (get.mode() !== "guozhan") {
          if (player === target) {
            await target.draw(game.filterPlayer().length);
          } else {
            await target.chooseDrawRecover(true);
          }
          return;
        }
        if (target !== player) {
          await target.draw();
          await target.link(false);
          return;
        }
        const num = targets.length - 1;
        const damaged = target.maxHp - target.hp;
        if (damaged === 0) {
          await target.draw(num);
          return;
        }
        const list = [];
        for (let i = Math.min(num, damaged); i >= 0; i--) {
          list.push(`\u6478${num - i}\u56DE${i}`);
        }
        const result = await target.chooseControl({
          prompt: "\u8BF7\u5206\u914D\u81EA\u5DF1\u7684\u6478\u724C\u6570\u548C\u56DE\u590D\u91CF",
          controls: list,
          ai() {
            return 0;
          }
        }).forResult();
        if (typeof result.control === "string") {
          const index = result.control.indexOf("\u56DE");
          const draw = parseInt(result.control.slice(1, index));
          const recover = parseInt(result.control.slice(index + 1));
          if (draw) {
            await target.draw(draw);
          }
          if (recover) {
            await target.recover({ num: recover });
          }
        }
      },
      ai: {
        wuxie(target, card, player, viewer) {
          if (get.mode() === "guozhan") {
            if (!_status._aozhan) {
              if (!player.isMajor()) {
                if (!viewer.isMajor()) {
                  return 0;
                }
              }
            }
          }
        },
        order: 6,
        value: 4,
        useful: 2,
        result: {
          target(player, target) {
            if (player === target) {
              return 2;
            }
            return 1;
          }
        }
      }
    },
    chiling: {
      fullskin: true,
      audio: true,
      type: "trick",
      enable() {
        return game.hasPlayer((current) => current.isUnseen());
      },
      mode: ["guozhan"],
      //global:['g_chiling1','g_chiling2','g_chiling3'],
      filterTarget(card, player, target) {
        return target.isUnseen();
      },
      selectTarget: -1,
      chooseai(event, player) {
        if (player.hasSkillTag("mingzhi_yes")) {
          return "\u9009\u9879\u4E00";
        }
        if (_status.event.controls.includes("\u9009\u9879\u4E09")) {
          if (player.hasSkillTag("mingzhi_no")) {
            return "\u9009\u9879\u4E09";
          }
          return Math.random() < 0.5 ? "\u9009\u9879\u4E00" : "\u9009\u9879\u4E09";
        }
        if (_status.event.getParent().nomingzhi) {
          if (_status.event.controls.includes("\u9009\u9879\u4E8C")) {
            return "\u9009\u9879\u4E8C";
          }
          return "\u9009\u9879\u4E00";
        }
        if (player.hasSkillTag("maixie_hp") || player.hp <= 2) {
          return "\u9009\u9879\u4E00";
        }
        return Math.random() < 0.5 ? "\u9009\u9879\u4E00" : "\u9009\u9879\u4E8C";
      },
      async content(event, trigger, player) {
        const target = event.target;
        const choiceList = ["\u660E\u7F6E\u4E00\u5F20\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C", "\u5931\u53BB1\u70B9\u4F53\u529B"];
        event.nomingzhi = target.hasSkillTag("nomingzhi", false, null, true);
        if (event.nomingzhi) {
          choiceList.shift();
        }
        if (target.hasCards("he", { type: "equip" })) {
          choiceList.push("\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C");
        }
        const result = await target.chooseControl({
          prompt: "\u6555\u4EE4",
          choiceList,
          ai: lib.card.chiling.chooseai
        }).forResult();
        let index = result.index;
        if (event.nomingzhi) {
          index++;
        }
        if (index === 0) {
          const result2 = await target.chooseControl({
            prompt: "\u9009\u62E9\u8981\u660E\u7F6E\u7684\u6B66\u5C06\u724C",
            controls: ["\u4E3B\u5C06", "\u526F\u5C06"],
            ai() {
              return Math.floor(Math.random() * 2);
            }
          }).forResult();
          if (result2.index === 0) {
            await target.showCharacter(0);
          } else {
            await target.showCharacter(1);
          }
          await target.draw();
        } else if (index === 1) {
          await target.loseHp();
        } else {
          await target.chooseToDiscard({
            filterCard: get.filter({ type: "equip" }),
            position: "he",
            forced: true
          });
        }
      },
      destroy(card, targetPosition, player, event) {
        if (event.name !== "lose" && event.name !== "cardsDiscard" || targetPosition !== "discardPile") {
          return false;
        }
        const evt = event.getParent().relatedEvent;
        if (evt && evt.name === "useCard") {
          return false;
        }
        return true;
      },
      onDestroy() {
        const currentPhase = _status.currentPhase;
        if (currentPhase) {
          _status.chiling = true;
          currentPhase.addTempSkill("g_chiling3");
        }
        if (!lib.inpile.includes("zhaoshu")) {
          lib.inpile.push("zhaoshu");
          const card = game.createCard2("zhaoshu", "club", 3);
          game.log(card, "\u88AB\u7F6E\u4E8E\u4E86\u724C\u5806\u5E95");
          ui.cardPile.appendChild(card);
          game.updateRoundNumber();
        }
      },
      ai: {
        order: 6,
        result: {
          target: -1
        },
        tag: {
          multitarget: 1,
          multineg: 1
        }
      }
    },
    diaohulishan: {
      fullskin: true,
      audio: true,
      type: "trick",
      enable: true,
      global: "g_diaohulishan",
      filterTarget(card, player, target) {
        return target !== player;
      },
      selectTarget: [1, 2],
      async content(event, trigger, player) {
        event.target.addTempSkill("diaohulishan");
      },
      ai: {
        order: 10,
        value: 4,
        useful: [2, 1],
        wuxie() {
          return 0;
        },
        result: {
          player(player, target) {
            if (target.hasSkill("undist") || target.hasSkill("diaohulishan")) {
              return 0;
            }
            return player.countCards("hs", (card) => {
              if (ui.selected.cards.includes(card) || get.name(card) === "diaohulishan") {
                return false;
              }
              const cardx = get.autoViewAs({ name: get.name(card), nature: get.nature(card), cards: [card] }, [card]);
              if (!player.hasUseTarget(cardx, null, true)) {
                return false;
              }
              const select = get.select(cardx);
              if (select[1] === -1) {
                if (player.canUse(cardx, target, null, true)) {
                  return get.effect(target, cardx, player, player) < 0;
                }
                return false;
              }
              let eff1 = player.getUseValue(cardx, null, true);
              target.addSkill("undist");
              let eff2 = player.getUseValue(cardx, null, true);
              target.removeSkill("undist");
              return eff2 > eff1;
            });
          }
        }
      }
    },
    huxinjing: {
      fullskin: true,
      type: "equip",
      subtype: "equip2",
      cardcolor: "club",
      skills: ["huxinjing"],
      filterTarget(card, player, target) {
        if (get.mode() === "guozhan" && player !== target) {
          return false;
        }
        return target.canEquip(card, true);
      },
      selectTarget() {
        return get.mode() === "guozhan" ? -1 : 1;
      },
      toself: false,
      ai: {
        basic: {
          equipValue: 6
        }
      }
    },
    huoshaolianying: {
      fullskin: true,
      audio: true,
      type: "trick",
      cardnature: "fire",
      manualConfirm: true,
      filterTarget(card, player, target) {
        if (get.mode() === "guozhan") {
          const next = player.getNext();
          if (!next) {
            return false;
          }
          return target === next || target.inline(next);
        }
        if (player === target) {
          return false;
        }
        if (game.hasPlayer((current) => current.isLinked() && current !== player)) {
          if (!target.isLinked()) {
            return false;
          }
          const distance = get.distance(player, target, "absolute");
          return !game.hasPlayer((current) => {
            if (target !== current && current !== player && current.isLinked()) {
              const dist2 = get.distance(player, current, "absolute");
              if (dist2 < distance) {
                return true;
              }
              if (dist2 === distance && parseInt(current.dataset.position) < parseInt(target.dataset.position)) {
                return true;
              }
            }
          });
        }
        const dist = get.distance(player, target);
        return !game.hasPlayer((current) => current !== player && get.distance(player, current) < dist);
      },
      enable: true,
      selectTarget: -1,
      modTarget: true,
      async content(event, trigger, player) {
        event.target.damage("fire");
      },
      ai: {
        order: 5,
        value: 6,
        tag: {
          damage: 1,
          natureDamage: 1,
          fireDamage: 1
        },
        result: {
          target(player, target, card) {
            if (target.hasSkillTag("nofire") || target.hasSkillTag("nodamage", null, {
              source: player,
              card,
              natures: ["fire"]
            })) {
              return 0;
            }
            if (target.hasSkill("xuying") && target.countCards("h") === 0) {
              return 0;
            }
            if (!target.isLinked()) {
              return get.damageEffect(target, player, target, "fire");
            }
            return game.countPlayer((current) => {
              if (current.isLinked()) {
                return get.sgn(get.damageEffect(current, player, target, "fire"));
              }
            });
          }
        }
      }
    },
    yuanjiao: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable(card, player) {
        if (get.mode() === "guozhan" && player.isUnseen()) {
          return false;
        }
        return true;
      },
      filterTarget(card, player, target) {
        if (get.mode() !== "guozhan") {
          return target.group !== player.group;
        }
        if (target.identity === "unknown" || player.identity === "unknown") {
          return false;
        }
        return player.isEnemyOf(target);
      },
      async content(event, trigger, player) {
        event.target.draw(1, "nodelay");
        player.draw(3);
      },
      ai: {
        wuxie(target, card, player, viewer) {
          if (get.mode() === "guozhan") {
            if (!_status._aozhan) {
              if (!player.isMajor()) {
                if (!viewer.isMajor()) {
                  return 0;
                }
              }
            }
          }
        },
        basic: {
          useful: 4,
          value: 8,
          order: 9
        },
        result: {
          target: 1,
          player: 3
        }
      }
    },
    zhibi: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      recastable: true,
      filterTarget(card, player, target) {
        if (player === target) {
          return false;
        }
        return target.isUnseen(2) || target.hasCards("h");
      },
      async content(event, trigger, player) {
        const target = event.target;
        if (!player.storage.zhibi) {
          player.storage.zhibi = [];
        }
        player.storage.zhibi.add(target);
        const controls = [];
        if (target.hasCards("h")) {
          controls.push("\u624B\u724C");
        }
        if (target.isUnseen(0)) {
          controls.push("\u4E3B\u5C06");
        }
        if (target.isUnseen(1)) {
          controls.push("\u526F\u5C06");
        }
        if (!controls.length) {
          return;
        }
        let control = controls[0];
        if (controls.length > 1) {
          const result = await player.chooseControl({
            controls,
            ai() {
              return 1;
            }
          }).forResult();
          control = result.control;
        }
        let content;
        const str = `${get.translation(target)}\u7684`;
        if (control === "\u624B\u724C") {
          content = [`${str}\u624B\u724C`, target.getCards("h")];
          game.log(player, "\u89C2\u770B\u4E86", target, "\u7684\u624B\u724C");
        } else if (control === "\u4E3B\u5C06") {
          content = [`${str}\u4E3B\u5C06`, [[target.name1], "character"]];
          game.log(player, "\u89C2\u770B\u4E86", target, "\u7684\u4E3B\u5C06");
        } else {
          content = [`${str}\u526F\u5C06`, [[target.name2], "character"]];
          game.log(player, "\u89C2\u770B\u4E86", target, "\u7684\u526F\u5C06");
        }
        await player.chooseControl({ controls: ["ok"] }).set("dialog", content);
      },
      mode: ["guozhan"],
      ai: {
        order: 9.5,
        wuxie() {
          return 0;
        },
        result: {
          player(player, target) {
            if (player.countCards("h") <= player.hp) {
              return 0;
            }
            if (player.storage.zhibi && player.storage.zhibi.includes(target)) {
              return 0;
            }
            return target.isUnseen() ? 1 : 0;
          }
        }
      }
    },
    yiyi: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget(card, player, target) {
        if (get.mode() === "guozhan") {
          return target.isFriendOf(player);
        }
        if (get.is.versus()) {
          return player.side === target.side;
        }
        return true;
      },
      selectTarget() {
        if (get.mode() === "guozhan") {
          return -1;
        }
        return [1, 3];
      },
      async content(event, trigger, player) {
        await event.target.draw(2);
        event.target.chooseToDiscard(2, "he", true).ai = get.disvalue;
      },
      ai: {
        wuxie() {
          return 0;
        },
        basic: {
          order: 9,
          useful: 1.5,
          value: 3
        },
        result: {
          target(player, target) {
            let i;
            let add = 0;
            let y = 1;
            let tars = 0;
            if (!ui.selected.cards) {
              y = 0;
            }
            if (ui.selected.targets) {
              tars = 0.01 * ui.selected.targets.length;
            } else {
              tars = 0;
            }
            if (target === player) {
              i = player.countCards("h", (card) => {
                if (y > 0 && ui.selected.cards.includes(card)) {
                  return false;
                }
                if (!y && get.name(card) === "yiyi") {
                  y = -1;
                  return false;
                }
                return true;
              });
            } else {
              i = target.countCards("he");
            }
            if (target.hasSkillTag("noh")) {
              add++;
            }
            return add + Math.sqrt(i / 3.6 + tars) / 2;
          }
        },
        tag: {
          draw: 2,
          loseCard: 2,
          discard: 2,
          multitarget: true,
          norepeat: 1
        }
      }
    },
    wuliu: {
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      global: "g_wuliu_skill",
      distance: { attackFrom: -1 },
      ai: {
        equipValue(card, player) {
          if (player.identity === "unknown" || player.identity === "ye") {
            return 2;
          }
          return 2 + game.countPlayer((current) => current.isFriendOf(player)) / 2;
        },
        basic: {
          equipValue: 3
        }
      },
      skills: ["wuliu_skill"],
      mode: ["guozhan"],
      bingzhu: ["\u5B59\u6743"]
    },
    sanjian: {
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u7EAA\u7075"],
      distance: { attackFrom: -2 },
      ai: {
        basic: {
          equipValue: 4
        }
      },
      skills: ["sanjian_skill"]
    },
    jingfanma: {
      fullskin: true,
      type: "equip",
      subtype: "equip4",
      distance: { globalFrom: -1 }
    }
  },
  skill: {
    zhaoshu_skill: {
      equipSkill: true,
      charlotte: true,
      enable: "phaseUse",
      usable: 1,
      filter(event, player) {
        const cards = player.getExpansions("zhaoshu_cards");
        if (cards.length < 4) {
          return false;
        }
        const suits = new Set(cards.map((card) => get.suit(card, false)));
        return suits.size >= 4;
      },
      delay: false,
      async content(event, trigger, player) {
        const cards = player.getExpansions("zhaoshu_cards");
        await player.loseToDiscardpile({ cards });
        await game.delayx();
        const list = [
          ["spade", 12, "gz_haolingtianxia"],
          ["diamond", 1, "gz_kefuzhongyuan"],
          ["heart", 1, "gz_guguoanbang"],
          ["club", 12, "gz_wenheluanwu"]
        ].filter((card) => !lib.inpile.includes(card[2]));
        if (list.length) {
          const card = list.randomGet();
          lib.inpile.add(card[2]);
          await player.gain({
            cards: [game.createCard2(card[2], card[0], card[1], void 0)],
            animate: "gain2"
          });
        }
      },
      ai: {
        order: 10,
        result: { player: 1 }
      },
      mark: true,
      marktext: "\u8BCF",
      intro: {
        name: "\u8BCF\u4E66",
        mark(dialog, content, player) {
          const expansionCards = player.getExpansions("zhaoshu_skill");
          dialog.add(expansionCards);
          dialog.addText("<ul><li>\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5176\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\uFF08\u5C0F\u52BF\u529B\u89D2\u8272\u6539\u4E3A\u81F3\u591A\u4E24\u5F20\uFF09\u7F6E\u4E8E\u3010\u8BCF\u4E66\u3011\u4E0A\uFF0C\u79F0\u4E3A\u201C\u5E94\u201D\u3002</li><li>\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u7684\u201C\u5E94\u201D\u4E2D\u5305\u542B\u81F3\u5C11\u56DB\u79CD\u82B1\u8272\uFF0C\u5219\u4F60\u53EF\u4EE5\u53D1\u52A8\u201C\u9526\u56CA\u53EC\u5524\u201D\uFF0C\u5C06\u6240\u6709\u201C\u5E94\u201D\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u672A\u52A0\u5165\u6E38\u620F\u7684\u52BF\u529B\u9526\u56CA\u724C\u3002</li></ul>", false);
          const cards = player.getExpansions("zhaoshu_cards");
          if (cards.length) {
            dialog.addAuto(cards);
          }
        },
        content: "expansion",
        markcount(content, player) {
          return player.getExpansions("zhaoshu_cards").length;
        }
      },
      onremove(player, skill) {
        const cards = player.getExpansions(skill).concat(player.getExpansions("zhaoshu_cards"));
        if (cards.length) {
          player.loseToDiscardpile(cards);
        }
      }
    },
    zhaoshu_global: {
      enable: "phaseUse",
      usable: 1,
      filter(event, player) {
        if (!player.countCards("h")) {
          return false;
        }
        return game.hasPlayer((current) => current.hasSkill("zhaoshu_skill") && current.isFriendOf(player));
      },
      filterCard: true,
      selectCard() {
        if (_status.event.player.isNotMajor()) {
          return [1, 2];
        }
        return [1, 1];
      },
      position: "h",
      discard: false,
      lose: false,
      delay: false,
      check(card) {
        var _a, _b;
        const player = _status.event.player;
        const cards = ui.selected.cards.concat((_b = (_a = game.findPlayer((current) => current.hasSkill("zhaoshu_skill") && current.isFriendOf(player))) == null ? void 0 : _a.getExpansions("zhaoshu_cards")) != null ? _b : []);
        const suit = get.suit(card, false);
        for (const current of cards) {
          if (get.suit(current) === suit) {
            return 0;
          }
        }
        return 5 + player.needsToDiscard() * 1.5 - get.value(card);
      },
      filterTarget(card, player, target) {
        return target.hasSkill("zhaoshu_skill") && target.isFriendOf(player);
      },
      selectTarget() {
        if (game.countPlayer((current) => current.hasSkill("zhaoshu_skill") && current.isFriendOf(_status.event.player)) === 1) {
          return -1;
        }
        return 1;
      },
      prompt() {
        const player = _status.event.player;
        const targets = game.filterPlayer((current) => current.hasSkill("zhaoshu_skill") && current.isFriendOf(player));
        return `\u5C06${player.isNotMajor() ? "\u81F3\u591A\u4E24" : "\u4E00"}\u5F20\u624B\u724C\u7F6E\u4E8E${get.translation(targets)}\u7684\u3010\u8BCF\u4E66\u3011\u4E0A`;
      },
      async content(event, trigger, player) {
        const target = event.target;
        const cards = event.cards;
        await target.addToExpansion({
          cards,
          source: player,
          animate: "give",
          gaintag: ["zhaoshu_cards"]
        });
        target.markSkill("zhaoshu_skill");
      },
      ai: {
        order: 1,
        result: {
          player: 1
        }
      }
    },
    liulongcanjia: {
      equipSkill: true,
      mod: {
        canBeReplaced(card, player) {
          if (player.getVEquips("liulongcanjia").includes(card)) {
            return false;
          }
        }
      }
    },
    minguangkai_cancel: {
      equipSkill: true,
      trigger: { target: "useCardToTarget" },
      forced: true,
      check(event, player) {
        return get.effect(event.target, event.card, event.player, player) < 0;
      },
      filter(event, player) {
        if (["huoshaolianying", "huogong"].includes(event.card.name)) {
          return true;
        }
        if (event.card.name === "sha") {
          return game.hasNature(event.card, "fire");
        }
        return false;
      },
      async content(event, trigger, player) {
        trigger.getParent().targets.remove(player);
      },
      ai: {
        effect: {
          target(card, player, target, current) {
            if (["huoshaolianying", "huogong"].includes(card.name) || card.name === "sha" && game.hasNature(card, "fire")) {
              return "zeroplayertarget";
            }
          }
        }
      }
    },
    minguangkai_link: {
      equipSkill: true,
      trigger: { player: "linkBefore" },
      forced: true,
      filter(event, player) {
        return player.isNotMajor() && !player.isLinked();
      },
      async content(event, trigger, player) {
        trigger.cancel();
      },
      ai: {
        noLink: true
      }
    },
    dinglanyemingzhu_skill: {
      equipSkill: true,
      inherit: "zhiheng",
      filter(event, player) {
        return !player.hasSkill("gz_zhiheng", true);
      },
      selectCard() {
        const player = _status.event.player;
        return [1, player.maxHp];
      },
      filterCard(card, player) {
        const cards = player.getEquips("dinglanyemingzhu");
        if (cards.length) {
          return cards.some((card2) => card2 !== card && !ui.selected.cards.includes(card2));
        }
        return true;
      },
      prompt: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u81F3\u591AX\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C"
    },
    g_dinglanyemingzhu_ai: {
      ai: {
        effect: {
          player_use(card, player) {
            if (player.hasSkill("jubao")) {
              return;
            }
            if (card.name === "dinglanyemingzhu" && game.hasPlayer((current) => current.hasSkill("jubao") && get.attitude(player, current) <= 0)) {
              return [0, 0, 0, 0];
            }
          }
        }
      }
    },
    g_feilongduofeng_ai: {
      ai: {
        effect: {
          player_use(card, player) {
            if (player.hasSkill("zhangwu")) {
              return;
            }
            if (card.name === "feilongduofeng" && game.hasPlayer((current) => current.hasSkill("zhangwu") && get.attitude(player, current) <= 0)) {
              return [0, 0, 0, 0];
            }
          }
        }
      }
    },
    g_taipingyaoshu_ai: {
      ai: {
        effect: {
          player_use(card, player) {
            if (player.hasSkill("wendao")) {
              return;
            }
            if (card.name === "taipingyaoshu" && game.hasPlayer((current) => current.hasSkill("wendao") && get.attitude(player, current) <= 0)) {
              return [0, 0, 0, 0];
            }
          },
          target_use(card, player, target) {
            if (target._g_taipingyaoshu_temp) {
              return;
            }
            if (get.subtype(card) === "equip2" && target.getEquip("taipingyaoshu") && !target.countEmptySlot(2)) {
              target._g_taipingyaoshu_temp = true;
              const lose = get.effect(target, { name: "losehp" }, target, target);
              let draw = 2 * get.effect(target, { name: "draw" }, target, target);
              delete target._g_taipingyaoshu_temp;
              if (lose < 0 && target.hp <= 1 && !target.hasCard((i) => {
                return get.name(i) === "tao" && lib.filter.cardEnabled(i, target, "forceEnable");
              })) {
                draw = 0;
              }
              return [1, (lose + draw) / get.attitude(target, target)];
            }
          }
        }
      }
    },
    feilongduofeng: {
      equipSkill: true,
      trigger: { player: "useCardToPlayered" },
      logTarget: "target",
      check(event, player) {
        return get.attitude(player, event.target) <= 0;
      },
      filter(event, player) {
        return event.card.name === "sha" && event.target.hasCards("he");
      },
      async content(event, trigger, player) {
        await trigger.target.chooseToDiscard({
          position: "he",
          forced: true
        });
      }
    },
    feilongduofeng2: {
      equipSkill: true,
      trigger: { source: "dieAfter" },
      filter(event, player) {
        if (event.reason && event.reason.card && event.reason.card.name === "sha") {
          return event.player.isDead() && lib.group.includes(player.identity) && player.isMinor();
        }
        return false;
      },
      logTarget: "player",
      // @ts-ignore
      content: [
        async (event, trigger, player) => {
          const list = [];
          for (const name of _status.characterlist) {
            const info = lib.character[name];
            if (info[4] && info[4].includes("jun")) {
              continue;
            }
            if (info[1] === player.identity) {
              list.push(name);
            }
          }
          event.identity = event.player.identity;
          if (trigger.player === game.me && !_status.auto) {
            event.dialog = ui.create.dialog("\u662F\u5426\u9009\u62E9\u4E00\u540D\u89D2\u8272\u91CD\u65B0\u52A0\u5165\u6E38\u620F\uFF1F", [list, "character"]);
            event.filterButton = () => true;
            event.player = game.me;
            event.custom.replace.confirm = () => {
              if (!ui.selected.buttons.length) {
                event.directresult = "refuse";
              } else {
                event.directresult = ui.selected.buttons[0].link;
              }
              event.dialog.close();
              if (ui.confirm) {
                ui.confirm.close();
              }
              delete event.player;
              game.resume();
            };
            event.switchToAuto = () => {
              event.directresult = list.randomGet();
              event.dialog.close();
              if (ui.confirm) {
                ui.confirm.close();
              }
              delete event.player;
            };
            game.check();
            game.pause();
          } else if (trigger.player.isOnline()) {
            trigger.player.send(
              (player2, list2) => {
                if (_status.auto) {
                  _status.event._result = list2.randomGet();
                } else {
                  const next = game.createEvent("replacePlayer");
                  next.source = player2;
                  next.list = list2;
                  next.setContent(() => {
                    event.dialog = ui.create.dialog("\u662F\u5426\u9009\u62E9\u4E00\u540D\u89D2\u8272\u91CD\u65B0\u52A0\u5165\u6E38\u620F\uFF1F", [event.list, "character"]);
                    event.filterButton = () => true;
                    event.player = event.source;
                    event.custom.replace.confirm = () => {
                      if (!ui.selected.buttons.length) {
                        event.result = "refuse";
                      } else {
                        event.result = ui.selected.buttons[0].link;
                      }
                      event.dialog.close();
                      if (ui.confirm) {
                        ui.confirm.close();
                      }
                      delete event.player;
                      game.resume();
                      game.uncheck();
                    };
                    event.switchToAuto = () => {
                      event.result = event.list.randomGet();
                      event.dialog.close();
                      if (ui.confirm) {
                        ui.confirm.close();
                      }
                      delete event.player;
                      game.uncheck();
                    };
                    game.check();
                    game.pause();
                  });
                }
                game.resume();
              },
              trigger.player,
              list
            );
            trigger.player.wait();
            game.pause();
          } else {
            event.directresult = list.randomGet();
          }
          event.list = list;
        },
        async (event, trigger, player) => {
          game.uncheck();
          if (!event.directresult) {
            if (event.resultOL) {
              event.directresult = event.resultOL[trigger.player.playerid];
            }
            if (!event.directresult || event.directresult === "ai") {
              event.directresult = event.list.randomGet();
            }
          }
          if (event.directresult === "refuse") {
            game.log(trigger.player, "\u62D2\u7EDD\u91CD\u65B0\u52A0\u5165\u6E38\u620F");
            return;
          }
          game.log(trigger.player, "\u91CD\u65B0\u52A0\u5165\u6E38\u620F");
          const name = event.directresult;
          game.log(trigger.player, "\u5C06\u4E3B\u5C06\u66FF\u6362\u4E3A", `#b${name}`);
          _status.characterlist.remove(name);
          game.broadcastAll(
            (source, name2, identity) => {
              source.revive(2, false);
              source.identity = identity;
              source._group = identity;
              source.setIdentity();
              if (source === game.me) {
                ui.arena.classList.remove("selecting");
              }
            },
            trigger.player,
            name,
            event.identity
          );
          trigger.player.draw();
          trigger.player.reinit(trigger.player.name1, name, false);
          trigger.player.removeCharacter(1);
          trigger.getParent("damage").untrigger(false, trigger.player);
          game.addVideo("setIdentity", trigger.player, event.identity);
        }
      ]
    },
    feilongduofeng3: {
      equipSkill: true,
      trigger: { source: "dying" },
      filter(event, player) {
        const evt = event.getParent("damage");
        return evt && evt.card && evt.card.name === "sha" && event.player.countGainableCards(player, "h") > 0;
      },
      //priority:7,
      logTarget: "player",
      prompt2: "\u83B7\u5F97\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C",
      check(event, player) {
        return get.attitude(player, event.player) < 0;
      },
      async content(event, trigger, player) {
        await player.gainPlayerCard(trigger.player, "h", true);
      }
    },
    taipingyaoshu: {
      equipSkill: true,
      mod: {
        maxHandcard(player, num) {
          if (get.mode() === "guozhan") {
            if (player.hasSkill("hongfa", null, null, false)) {
              num += player.getExpansions("huangjintianbingfu").length;
            }
            return num + game.countPlayer((current) => current.isFriendOf(player));
          }
          return num + game.countGroup() - 1;
        }
      },
      trigger: { player: "damageBegin4" },
      filter(event, player) {
        if (player.hasSkillTag("unequip2")) {
          return false;
        }
        if (event.source && event.source.hasSkillTag("unequip", false, {
          name: event.card ? event.card.name : null,
          target: player,
          card: event.card
        })) {
          return false;
        }
        if (event.nature) {
          return true;
        }
      },
      forced: true,
      async content(event, trigger, player) {
        trigger.cancel();
      },
      ai: {
        nofire: true,
        nothunder: true,
        effect: {
          target(card, player, target, current) {
            if (target.hasSkillTag("unequip2")) {
              return;
            }
            if (player.hasSkillTag("unequip", false, {
              name: card ? card.name : null,
              target,
              card
            }) || player.hasSkillTag("unequip_ai", false, {
              name: card ? card.name : null,
              target,
              card
            })) {
              return;
            }
            if (get.tag(card, "natureDamage")) {
              return "zeroplayertarget";
            }
            if (card.name === "tiesuo") {
              return 0.01;
            }
          }
        }
      },
      subSkill: {
        lose: {
          audio: "taipingyaoshu",
          forced: true,
          charlotte: true,
          equipSkill: true,
          trigger: {
            player: "loseAfter",
            global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
          },
          filter: (event, player) => {
            return !player.hasSkillTag("unequip2");
          },
          getIndex(event, player) {
            const evt = event.getl(player);
            const lostCards = [];
            evt.es.forEach((card) => {
              const VEquip = evt.vcard_map.get(card);
              if (VEquip.name === "taipingyaoshu") {
                lostCards.add(VEquip);
              }
            });
            return lostCards.length;
          },
          async content(event, trigger, player) {
            await player.draw(2);
            if (player.hp > 1) {
              await player.loseHp();
            }
          }
        }
      }
    },
    g_taipingyaoshu: {},
    yuxi_skill: {
      equipSkill: true,
      trigger: { player: "phaseDrawBegin2" },
      forced: true,
      filter(event, player) {
        return !player.isUnseen() && !event.numFixed;
      },
      async content(event, trigger, player) {
        trigger.num++;
      },
      ai: {
        threaten: 1.3,
        forceMajor: true
      },
      group: "yuxi_skill2"
    },
    yuxi_skill2: {
      equipSkill: true,
      trigger: { player: "phaseUseBegin" },
      forced: true,
      filter(event, player) {
        if (player.isUnseen()) {
          return false;
        }
        return game.hasPlayer((current) => player.canUse("zhibi", current));
      },
      async content(event, trigger, player) {
        await player.chooseUseTarget("\u7389\u73BA\uFF1A\u9009\u62E9\u77E5\u5DF1\u77E5\u5F7C\u7684\u76EE\u6807", { name: "zhibi", isCard: true });
      }
    },
    xietianzi: {
      forced: true,
      popup: false,
      nopop: true,
      filter(event, player) {
        return player.hasCards("h");
      },
      trigger: {
        player: "phaseDiscardAfter"
      },
      async content(event, trigger, player) {
        player.removeSkill("xietianzi");
        const result = await player.chooseToDiscard({
          prompt: "\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u56DE\u5408\uFF1F",
          position: "h",
          ai(card) {
            return 10 - get.value(card);
          }
        }).forResult();
        if (result.bool) {
          player.insertPhase();
        }
      }
    },
    g_chiling3: {
      mode: ["guozhan"],
      trigger: { player: "phaseEnd" },
      forced: true,
      popup: false,
      filter() {
        return _status.chiling === true;
      },
      async content(event, trigger, player) {
        _status.chiling = false;
        const targets = game.filterPlayer((target) => target.isUnseen());
        targets.sort(lib.sort.seat);
        for (const target of targets) {
          const choiceList = ["\u660E\u7F6E\u4E00\u5F20\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C", "\u5931\u53BB1\u70B9\u4F53\u529B"];
          if (target.hasCards("he", { type: "equip" })) {
            choiceList.push("\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C");
          }
          const result = await target.chooseControl({
            prompt: "\u6555\u4EE4",
            choiceList,
            ai: lib.card.chiling.chooseai
          }).forResult();
          if (result.control === "\u9009\u9879\u4E00") {
            const result2 = await target.chooseControl({
              prompt: "\u9009\u62E9\u8981\u660E\u7F6E\u7684\u6B66\u5C06\u724C",
              controls: ["\u4E3B\u5C06", "\u526F\u5C06"],
              ai() {
                return Math.floor(Math.random() * 2);
              }
            }).forResult();
            if (result2.index === 0) {
              await target.showCharacter(0);
            } else {
              await target.showCharacter(1);
            }
            await target.draw();
          } else if (result.control === "\u9009\u9879\u4E8C") {
            await target.loseHp();
          } else {
            await target.chooseToDiscard({
              filterCard: get.filter({ type: "equip" }),
              position: "he",
              forced: true
            });
          }
        }
      }
    },
    g_diaohulishan: {},
    diaohulishan: {
      charlotte: true,
      group: "undist",
      init(player) {
        if (player.isIn()) {
          game.broadcastAll((player2) => {
            player2.classList.add("out");
          }, player);
          game.log(player, "\u79FB\u51FA\u4E86\u6E38\u620F");
        }
      },
      onremove(player) {
        if (player.isOut()) {
          game.broadcastAll((player2) => {
            player2.classList.remove("out");
          }, player);
          game.log(player, "\u79FB\u56DE\u4E86\u6E38\u620F");
        }
      }
    },
    huxinjing: {
      equipSkill: true,
      trigger: { player: "damageBegin4" },
      // forced:true,
      filter(event, player) {
        if (event.num < player.hp && (get.mode() === "guozhan" || event.num <= 1)) {
          return false;
        }
        const cards = player.getEquips("huxinjing");
        if (!cards.length) {
          return false;
        }
        if (player.hasSkillTag("unequip2")) {
          return false;
        }
        if (event.source && event.source.hasSkillTag("unequip", false, {
          name: event.card ? event.card.name : null,
          target: player,
          card: event.card
        })) {
          return false;
        }
        return true;
      },
      async content(event, trigger, player) {
        trigger.cancel();
        const e2 = player.getEquips("huxinjing");
        if (e2.length) {
          player.discard(e2);
        }
        player.removeSkill("huxinjing");
      }
    },
    wuliu_skill: {
      equipSkill: true
    },
    g_wuliu_skill: {
      equipSkill: true,
      mod: {
        attackRange(player, distance) {
          return distance + game.countPlayer((current) => {
            if (current === player || !current.isFriendOf(player)) {
              return false;
            }
            if (current.hasSkill("wuliu_skill")) {
              return true;
            }
          });
        }
      }
    },
    sanjian_skill: {
      equipSkill: true,
      audio: true,
      trigger: { source: "damageSource" },
      direct: true,
      filter(event, player) {
        if (event.player.isDead()) {
          return false;
        }
        if (player.countCards("h") === 0) {
          return false;
        }
        if (!event.card) {
          return false;
        }
        if (event.card.name !== "sha") {
          return false;
        }
        if (!event.notLink()) {
          return false;
        }
        return game.hasPlayer((current) => current !== event.player && get.distance(event.player, current) <= 1);
      },
      async content(event, trigger, player) {
        const damaged = trigger.player;
        const result = await player.chooseCardTarget({
          filterCard: lib.filter.cardDiscardable,
          filterTarget(card, player2, target) {
            const damaged2 = _status.event.damaged;
            return get.distance(damaged2, target) <= 1 && target !== damaged2;
          },
          ai1(card) {
            return 9 - get.value(card);
          },
          ai2(target) {
            const player2 = _status.event.player;
            return get.damageEffect(target, player2, player2);
          },
          prompt: get.prompt("sanjian")
        }).set("damaged", damaged).forResult();
        if (result.bool) {
          player.logSkill("sanjian_skill", result.targets);
          await player.discard(result.cards);
          await result.targets[0].damage();
        }
      }
    },
    jilinqianyi_skill: {
      equipSkill: true,
      audio: true,
      trigger: {
        player: "useCard1"
      },
      forced: true,
      firstDo: true,
      filter(event, player) {
        if (event.card.name !== "sha") {
          return false;
        }
        return game.hasPlayer((current) => {
          var _a;
          return player.inRange(current) && !((_a = event.targets) == null ? void 0 : _a.includes(current));
        });
      },
      logTarget(event, player) {
        return game.filterPlayer((current) => {
          var _a;
          return player.inRange(current) && !((_a = event.targets) == null ? void 0 : _a.includes(current));
        });
      },
      async content(event, trigger, player) {
      },
      global: "jilinqianyi_skill_global",
      mod: {
        attackRange(player, distance) {
          const cards = player.getEquips("jilinqianyi");
          if (player.hasSkill("jilinqianyi_skill", null, false) || cards.some((card) => !ui.selected.cards.includes(card))) {
            return distance + player.getDamagedHp() - 1;
          }
        }
      },
      subSkill: {
        global: {
          mod: {
            cardEnabled(card, player) {
              var _a, _b, _c, _d;
              let evt = (_a = _status.event) == null ? void 0 : _a.getParent("useCard", true, true);
              while (evt) {
                if (((_b = evt == null ? void 0 : evt.card) == null ? void 0 : _b.name) === "sha" && ((_c = evt.player) == null ? void 0 : _c.getEquips("jilinqianyi").length)) {
                  break;
                } else {
                  evt = evt.getParent("useCard", true);
                }
              }
              if (evt && !((_d = evt.targets) == null ? void 0 : _d.includes(player)) && evt.player.inRange(player)) {
                return false;
              }
            },
            cardSavable(card, player) {
              var _a, _b, _c, _d;
              let evt = (_a = _status.event) == null ? void 0 : _a.getParent("useCard", true, true);
              while (evt) {
                if (((_b = evt == null ? void 0 : evt.card) == null ? void 0 : _b.name) === "sha" && ((_c = evt.player) == null ? void 0 : _c.getEquips("jilinqianyi").length)) {
                  break;
                } else {
                  evt = evt.getParent("useCard", true);
                }
              }
              if (evt && !((_d = evt.targets) == null ? void 0 : _d.includes(player)) && evt.player.inRange(player)) {
                return false;
              }
            }
          }
        }
      }
    }
  },
  translate: {
    liulongcanjia: "\u516D\u9F99\u9A96\u9A7E",
    liulongcanjia_info: "\u9501\u5B9A\u6280\u3002\u6B64\u724C\u5360\u75281\u4E2A\u8FDB\u653B\u5750\u9A91\u548C1\u4E2A\u9632\u5FA1\u5750\u9A91\u69FD\u4F4D\uFF0C\u4E14\u4E0D\u53EF\u88AB\u66FF\u6362\u3002\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\uFF0C\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB+1\u3002",
    minguangkai: "\u660E\u5149\u94E0",
    minguangkai_cancel: "\u660E\u5149\u94E0",
    minguangkai_link: "\u660E\u5149\u94E0",
    minguangkai_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u6210\u4E3A\u3010\u706B\u70E7\u8FDE\u8425\u3011\u3001\u3010\u706B\u653B\u3011\u6216\u706B\u3010\u6740\u3011\u7684\u76EE\u6807\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002\u2461\u5F53\u4F60\u5373\u5C06\u6A2A\u7F6E\u524D\uFF0C\u82E5\u4F60\u662F\u5C0F\u52BF\u529B\u89D2\u8272\uFF0C\u53D6\u6D88\u4E4B\u3002",
    dinglanyemingzhu: "\u5B9A\u6F9C\u591C\u660E\u73E0",
    dinglanyemingzhu_bg: "\u73E0",
    dinglanyemingzhu_info: "\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u62E5\u6709\u3016\u5236\u8861\u3017\uFF0C\u5219\u4F60\u53D6\u6D88\u3016\u5236\u8861\u3017\u7684\u5F03\u7F6E\u724C\u6570\u9650\u5236\uFF0C\u5426\u5219\u4F60\u89C6\u4E3A\u62E5\u6709\u3016\u5236\u8861\u3017\u3002",
    dinglanyemingzhu_skill: "\u5236\u8861",
    dinglanyemingzhu_skill_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u81F3\u591AX\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C\u3002",
    feilongduofeng: "\u98DE\u9F99\u593A\u51E4",
    feilongduofeng2: "\u98DE\u9F99\u593A\u51E4",
    feilongduofeng3: "\u98DE\u9F99\u593A\u51E4",
    feilongduofeng_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE4\u76EE\u6807\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u724C\u3002\u2461\u5F53\u4F60\u56E0\u4F7F\u7528\u3010\u6740\u3011\u800C\u4EE4\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C\u3002",
    taipingyaoshu: "\u592A\u5E73\u8981\u672F",
    taipingyaoshu_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u5373\u5C06\u53D7\u5230\u5C5E\u6027\u4F24\u5BB3\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002\u2461\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u573A\u4E0A\u52BF\u529B\u6570-1\uFF09\u3002\u2462\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u91CC\u7684\u3010\u592A\u5E73\u8981\u672F\u3011\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5927\u4E8E1\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
    taipingyaoshu_info_guozhan: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u5373\u5C06\u53D7\u5230\u5C5E\u6027\u4F24\u5BB3\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002\u2461\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u6570\uFF09\u3002\u2462\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u91CC\u7684\u3010\u592A\u5E73\u8981\u672F\u3011\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5927\u4E8E1\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
    jilinqianyi: "\u6222\u9CDE\u6F5C\u7FFC",
    jilinqianyi_info: "\u9501\u5B9A\u6280\u3002\u2460\u6B64\u6B66\u5668\u7684\u653B\u51FB\u8303\u56F4\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\u3002\u2461\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u7ED3\u7B97\u8FC7\u7A0B\u4E2D\uFF0C\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u975E\u76EE\u6807\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u724C\u3002",
    jilinqianyi_skill: "\u6222\u9CDE\u6F5C\u7FFC",
    jilinqianyi_skill_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u7ED3\u7B97\u8FC7\u7A0B\u4E2D\uFF0C\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u975E\u76EE\u6807\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u724C\u3002",
    yuxi_skill: "\u7389\u73BA",
    yuxi_skill2: "\u7389\u73BA",
    yuxi: "\u7389\u73BA",
    yuxi_info: "\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u6709\u660E\u7F6E\u7684\u6B66\u5C06\u724C\uFF0C\u5219\uFF1A\u2460\u4F60\u7684\u52BF\u529B\u89C6\u4E3A\u552F\u4E00\u7684\u5927\u52BF\u529B\u3002\u2461\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u989D\u5B9A\u6478\u724C\u6570+1\u3002\u2462\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u3010\u77E5\u5DF1\u77E5\u5F7C\u3011\u3002",
    xietianzi: "\u631F\u4EE4",
    xietianzi_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u81EA\u5DF1\u4F7F\u7528\u3002\u4F60\u7ED3\u675F\u51FA\u724C\u9636\u6BB5\u3002\u672C\u56DE\u5408\u7684\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\u3002",
    xietianzi_info_guozhan: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u8EAB\u4E3A\u5927\u52BF\u529B\u89D2\u8272\u7684\u81EA\u5DF1\u4F7F\u7528\u3002\u4F60\u7ED3\u675F\u51FA\u724C\u9636\u6BB5\u3002\u672C\u56DE\u5408\u7684\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\u3002",
    shuiyanqijunx: "\u6C34\u6DF9\u4E03\u519B",
    shuiyanqijunx_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6E\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C\uFF08\u81F3\u5C11\u4E00\u5F20\uFF09\u3002\u2489\u53D7\u5230\u4F60\u9020\u6210\u76841\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
    shuiyanqijunx_info_guozhan: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u88C5\u5907\u533A\u91CC\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6E\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C\u3002\u2489\u53D7\u5230\u4F60\u9020\u6210\u76841\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
    lulitongxin: "\u52E0\u529B\u540C\u5FC3",
    lulitongxin_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u5927\u52BF\u529B\u89D2\u8272\u6216\u6240\u6709\u5C0F\u52BF\u529B\u89D2\u8272\u4F7F\u7528\u3002\u82E5\u76EE\u6807\u89D2\u8272\uFF1A\u672A\u6A2A\u7F6E\uFF0C\u5219\u5176\u6A2A\u7F6E\uFF1B\u5DF2\u6A2A\u7F6E\uFF0C\u5219\u5176\u6478\u4E00\u5F20\u724C\u3002",
    lulitongxin_info_versus: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u5DF1\u65B9\u89D2\u8272\u6216\u6240\u6709\u654C\u65B9\u89D2\u8272\u4F7F\u7528\u3002\u82E5\u76EE\u6807\u89D2\u8272\uFF1A\u672A\u6A2A\u7F6E\uFF0C\u5219\u5176\u6A2A\u7F6E\uFF1B\u5DF2\u6A2A\u7F6E\uFF0C\u5219\u5176\u6478\u4E00\u5F20\u724C\u3002",
    lianjunshengyan: "\u8054\u519B\u76DB\u5BB4",
    lianjunshengyan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u548C\u4F60\u9009\u62E9\u7684\u9664\u4F60\u7684\u52BF\u529B\u5916\u7684\u4E00\u4E2A\u52BF\u529B\u7684\u6240\u6709\u89D2\u8272\u4F7F\u7528\u3002\u82E5\u76EE\u6807\u89D2\u8272\uFF1A\u4E3A\u4F60\uFF0C\u4F60\u9009\u62E9\u6478Y\u5F20\u724C\u5E76\u56DE\u590DX-Y\u70B9\u4F53\u529B\uFF08X\u4E3A\u8BE5\u52BF\u529B\u7684\u89D2\u8272\u6570\uFF0CY\u2208[0,X]\uFF09\uFF1B\u4E0D\u4E3A\u4F60\uFF0C\u5176\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u91CD\u7F6E\u3002",
    lianjunshengyan_info_boss: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u573A\u4E0A\u6240\u6709\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u5B58\u6D3B\u89D2\u8272\u6570\uFF09\uFF0C\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E00\u5F20\u724C\u3002",
    chiling: "\u6555\u4EE4",
    chiling_info: "\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u6CA1\u6709\u52BF\u529B\u7684\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1\u3001\u660E\u7F6E\u4E00\u5F20\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\uFF1B2\u3001\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF1B3\u3001\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u2461\u5F53\u3010\u6555\u4EE4\u3011\u56E0\u5224\u5B9A\u6216\u5F03\u7F6E\u800C\u7F6E\u5165\u5F03\u724C\u5806\u65F6\uFF0C\u7CFB\u7EDF\u5C06\u4E4B\u79FB\u51FA\u6E38\u620F\u5E76\u5C06\u3010\u8BCF\u4E66\u3011\u7F6E\u4E8E\u724C\u5806\u5E95\uFF0C\u7136\u540E\u7CFB\u7EDF\u4E8E\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u89C6\u4E3A\u5BF9\u6240\u6709\u6CA1\u6709\u52BF\u529B\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6555\u4EE4\u3011\u3002",
    diaohulishan: "\u8C03\u864E\u79BB\u5C71",
    diaohulishan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u4E8E\u6B64\u56DE\u5408\u89C6\u4E3A\u79FB\u51FA\u6E38\u620F\u3002",
    huoshaolianying: "\u706B\u70E7\u8FDE\u8425",
    huoshaolianying_bg: "\u70E7",
    huoshaolianying_info_guozhan: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u7684\u4E0B\u5BB6\u53CA\u5176\u961F\u5217\u4E2D\u7684\u6240\u6709\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u3002",
    huoshaolianying_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u8DDD\u79BB\u6700\u5C0F\u7684\u4E00\u540D\u6A2A\u7F6E\u89D2\u8272\u4F7F\u7528\uFF08\u82E5\u65E0\u6A2A\u7F6E\u89D2\u8272\uFF0C\u5219\u6539\u4E3A\u5BF9\u8DDD\u79BB\u6700\u5C0F\u7684\u6240\u6709\u89D2\u8272\u4F7F\u7528\uFF09\uFF0C\u4F60\u5BF9\u76EE\u6807\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u3002",
    yuanjiao: "\u8FDC\u4EA4\u8FD1\u653B",
    yuanjiao_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u4E0E\u4F60\u52BF\u529B\u4E0D\u540C\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u5176\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u6478\u4E09\u5F20\u724C\u3002",
    yuanjiao_info_guozhan: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u4E0E\u4F60\u52BF\u529B\u4E0D\u540C\u4E14\u5DF2\u786E\u5B9A\u52BF\u529B\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u5176\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u6478\u4E09\u5F20\u724C\u3002",
    yuanjiao_bg: "\u4EA4",
    zhibi: "\u77E5\u5DF1\u77E5\u5F7C",
    zhibi_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u6709\u624B\u724C\u6216\u6709\u6697\u7F6E\u6B66\u5C06\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u89C2\u770B\u5176\u624B\u724C\u3002\u2489\u89C2\u770B\u5176\u7684\u4E00\u5F20\u6697\u7F6E\u6B66\u5C06\u724C\u3002",
    yiyi: "\u4EE5\u9038\u5F85\u52B3",
    yiyi_info_guozhan: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u5DF1\u65B9\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E24\u5F20\u724C\u3002",
    yiyi_info_combat: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u5DF1\u65B9\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E24\u5F20\u724C\u3002",
    yiyi_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u81F3\u591A\u4E09\u540D\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E24\u5F20\u724C\u3002",
    yiyi_bg: "\u9038",
    wuliu: "\u5434\u516D\u5251",
    wuliu_info: "\u9501\u5B9A\u6280\u3002\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u6240\u6709\u5176\u4ED6\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4+1\u3002",
    sanjian: "\u4E09\u5C16\u4E24\u5203\u5200",
    sanjian_info: "\u5F53\u4F60\u56E0\u6267\u884C\u3010\u6740\u3011\u800C\u5BF9A\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272B\uFF08A\u81F3B\u7684\u8DDD\u79BB\u9700\u4E3A1\uFF09\u3002\u4F60\u5BF9B\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
    wuliu_skill: "\u5434\u516D\u5251",
    sanjian_skill: "\u4E09\u5C16\u4E24\u5203\u5200",
    jingfanma_bg: "-\u9A6C",
    jingfanma: "\u60CA\u5E06",
    jingfanma_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\u3002",
    huxinjing_bg: "\u955C",
    huxinjing: "\u62A4\u5FC3\u955C",
    huxinjing_info: "\u6B64\u724C\u53EF\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F24\u5BB3\u503C\u5927\u4E8E1\u6216\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u3010\u62A4\u5FC3\u955C\u3011\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
    huxinjing_info_guozhan: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F24\u5BB3\u503C\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u3010\u62A4\u5FC3\u955C\u3011\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
    gz_haolingtianxia: "\u53F7\u4EE4\u5929\u4E0B",
    gz_haolingtianxia_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u4F53\u529B\u503C\u4E0D\u4E3A\u5168\u573A\u6700\u5C11\u7684\u89D2\u8272\u4F7F\u7528\u3002\u6240\u6709\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5F03\u7F6E\u4E00\u5F20\u724C\uFF08\u9B4F\u52BF\u529B\u89D2\u8272\u65E0\u9700\u5F03\u724C\uFF09\uFF0C\u89C6\u4E3A\u5BF9\u76EE\u6807\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u2461\u5F03\u7F6E\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF08\u9B4F\u52BF\u529B\u89D2\u8272\u6539\u4E3A\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF09\u3002",
    gz_kefuzhongyuan: "\u514B\u590D\u4E2D\u539F",
    gz_kefuzhongyuan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4EFB\u610F\u540D\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u8700\u52BF\u529B\u89D2\u8272\u4EE5\u6B64\u6CD5\u4F7F\u7528\u3010\u6740\u3011\u7684\u4F24\u5BB3\u503C\u57FA\u6570+1\uFF09\uFF1B\u2461\u6478\u4E00\u5F20\u724C\uFF08\u8700\u52BF\u529B\u89D2\u8272\u6539\u4E3A\u6478\u4E24\u5F20\u724C\uFF09\u3002",
    gz_guguoanbang: "\u56FA\u56FD\u5B89\u90A6",
    gz_guguoanbang_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u81EA\u5DF1\u4F7F\u7528\u3002\u4F60\u6478\u516B\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u81F3\u5C11\u516D\u5F20\u624B\u724C\u3002\u7136\u540E\u82E5\u4F60\u7684\u52BF\u529B\u4E3A\u5434\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u4EA4\u7ED9\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\uFF08\u6BCF\u540D\u89D2\u8272\u81F3\u591A\u83B7\u5F97\u4E24\u5F20\u724C\uFF09\u3002",
    gz_wenheluanwu: "\u6587\u548C\u4E71\u6B66",
    gz_wenheluanwu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EE4\u5176\u5F03\u7F6E\u4E24\u5F20\u7C7B\u578B\u4E0D\u540C\u7684\u624B\u724C\uFF1B\u2461\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u624B\u724C\u3002\u7136\u540E\u82E5\u5176\u4E3A\u7FA4\u52BF\u529B\u89D2\u8272\u4E14\u5176\u6CA1\u6709\u624B\u724C\uFF0C\u5219\u5176\u5C06\u624B\u724C\u6478\u81F3\u5F53\u524D\u4F53\u529B\u503C\uFF08\u81F3\u591A\u4E3A5\uFF09\u3002",
    zhaoshu: "\u8BCF\u4E66",
    zhaoshu_skill: "\u9526\u56CA\u53EC\u5524",
    zhaoshu_global: "\u8BCF\u4E66",
    zhaoshu_cards: "\u5E94",
    zhaoshu_info: "<li>\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u81EA\u5DF1\u4F7F\u7528\u3002\u4F60\u5C06\u6B64\u724C\u7F6E\u4E8E\u76EE\u6807\u7684\u6B66\u5C06\u724C\u4E0A\u3002<br><li>\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5176\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\uFF08\u5C0F\u52BF\u529B\u89D2\u8272\u6539\u4E3A\u81F3\u591A\u4E24\u5F20\uFF09\u7F6E\u4E8E\u3010\u8BCF\u4E66\u3011\u4E0A\uFF0C\u79F0\u4E3A\u201C\u5E94\u201D\u3002<br><li>\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u7684\u201C\u5E94\u201D\u4E2D\u5305\u542B\u81F3\u5C11\u56DB\u79CD\u82B1\u8272\uFF0C\u5219\u4F60\u53EF\u4EE5\u53D1\u52A8\u201C\u9526\u56CA\u53EC\u5524\u201D\uFF1A\u5C06\u6240\u6709\u201C\u5E94\u201D\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u672A\u52A0\u5165\u6E38\u620F\u7684\u52BF\u529B\u9526\u56CA\u724C\u3002"
  },
  list: [
    ["heart", 9, "yuanjiao"],
    ["club", 3, "zhibi"],
    ["club", 4, "zhibi"],
    ["diamond", 4, "yiyi"],
    ["heart", 11, "yiyi"],
    ["diamond", 6, "wuliu"],
    ["diamond", 12, "sanjian"],
    ["heart", 3, "jingfanma"],
    ["spade", 4, "shunshou"],
    ["spade", 12, "guohe"],
    ["spade", 11, "wuxie"],
    ["spade", 3, "huoshaolianying", "fire"],
    ["club", 11, "huoshaolianying", "fire"],
    ["heart", 12, "huoshaolianying", "fire"],
    ["club", 2, "huxinjing"],
    ["heart", 2, "diaohulishan"],
    ["diamond", 10, "diaohulishan"],
    ["heart", 1, "lianjunshengyan"],
    ["club", 3, "chiling"],
    ["spade", 12, "lulitongxin"],
    ["club", 10, "lulitongxin"],
    ["club", 12, "shuiyanqijunx"],
    ["heart", 13, "shuiyanqijunx"],
    ["spade", 1, "xietianzi"],
    ["diamond", 1, "xietianzi"],
    ["diamond", 4, "xietianzi"],
    ["club", 1, "yuxi"]
  ]
};
export {
  guozhan_default as default,
  type
};
