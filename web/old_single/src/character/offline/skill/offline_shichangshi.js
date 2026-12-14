import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  // 十常侍共用技能
  pschangshi: {
    initSkill(changshi, skill) {
      if (!lib.skill[skill]) {
        lib.skill[skill] = {
          charlotte: true,
          onremove: true,
          mark: true,
          intro: {
            name: `\u5E38\u4F8D\uFF08${get.translation(changshi)}\uFF09`,
            name2: "\u5E38\u4F8D",
            content: "mark"
          }
        };
        lib.translate[skill] = "\u5E38\u4F8D";
        lib.translate[skill + "_bg"] = "\u4F8D";
      }
    },
    changshi: ["ps_zhangrang", "ps_zhaozhong", "ps_sunzhang", "ps_bilan", "ps_xiayun", "ps_hankui", "ps_lisong", "ps_duangui", "ps_guosheng", "ps_gaowang"],
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      const changshi = get.info(event.name).changshi.randomGet();
      const skill = `${changshi}_${player.playerid}`;
      game.broadcastAll(get.info(event.name).initSkill, changshi, skill);
      player.addSkill([skill, `${event.name}_effect`]);
      player.addMark(skill, 1);
      game.broadcastAll(
        (player2, changshi2, skill2) => {
          if (player2.marks[skill2]) {
            player2.marks[skill2].setBackground(changshi2, "character");
          }
        },
        player,
        changshi,
        skill
      );
    },
    group: "pschangshi_remove",
    subSkill: {
      remove: {
        trigger: { player: "removeMark" },
        forced: true,
        locked: false,
        filter(event, player) {
          return get.info("pschangshi").changshi.some((name) => event.markName == `${name}_${player.playerid}`);
        },
        async content(event, trigger, player) {
          await player.loseMaxHp();
        }
      },
      effect: {
        charlotte: true,
        trigger: {
          player: "damageBegin4",
          global: "phaseDiscardBegin"
        },
        filter(event, player) {
          if (get.info("pschangshi").changshi.every((name) => !player.hasMark(`${name}_${player.playerid}`))) {
            return false;
          }
          if (event.name == "phaseDiscard") {
            return get.info("jsrgzhenglve").isFirst(event.player);
          }
          if (event.player.hp + event.player.hujia > event.num) {
            return false;
          }
          return game.hasPlayer((current) => {
            return current != player && get.info("pschangshi").changshi.some((name) => current.hasMark(`${name}_${current.playerid}`));
          });
        },
        async cost(event, trigger, player) {
          if (trigger.name == "phaseDiscard") {
            const { player: target } = trigger;
            const result = await player.chooseBool(get.prompt(event.skill, target), `\u6478\u4E00\u5F20\u724C\uFF0C\u4EE4\u5176\u672C\u5C40\u6E38\u620F\u624B\u724C\u4E0A\u9650+1`).set("choice", get.attitude(player, target) > 0).forResult();
            event.result = {
              bool: result == null ? void 0 : result.bool,
              targets: [target]
            };
          } else {
            event.result = await player.chooseTarget(
              get.prompt(event.skill),
              (card, player2, target) => {
                return target != player2 && get.info("pschangshi").changshi.some((name) => target.hasMark(`${name}_${target.playerid}`));
              },
              `\u9009\u62E9\u4E00\u540D\u89D2\u8272\u8F6C\u79FB\u4F24\u5BB3`
            ).set("ai", (target) => {
              const player2 = get.player();
              return -get.attitude(player2, target);
            }).forResult();
          }
        },
        async content(event, trigger, player) {
          var _a;
          const {
            targets: [target]
          } = event;
          if (trigger.name == "phaseDiscard") {
            await player.draw();
            target.addSkill("pschangshi_hand");
            target.addMark("pschangshi_hand", 1, false);
          } else {
            trigger.cancel();
            await game.delay(0.5);
            const marks = get.info("pschangshi").changshi.filter((name) => player.hasMark(`${name}_${player.playerid}`));
            if (marks.length == 1) {
              const mark = `${marks[0]}_${player.playerid}`;
              player.removeMark(mark, 1);
              if (!player.hasMark(mark)) {
                player.removeSkill(mark);
              }
            } else if (marks.length) {
              const result = await player.chooseButton(["\u9009\u62E9\u4E00\u4E2A\u5E38\u4F8D\u6807\u8BB0\u79FB\u53BB", [marks, "character"]], true).forResult();
              if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
                const mark = `${result.links[0]}_${player.playerid}`;
                player.removeMark(mark, 1);
                if (!player.hasMark(mark)) {
                  player.removeSkill(mark);
                }
              }
            }
            if (get.info("pschangshi").changshi.every((name) => !player.hasMark(`${name}_${player.playerid}`))) {
              player.removeSkill(event.name);
            }
            await target.damage(trigger.source ? trigger.source : "nosource", trigger.nature, trigger.num).set("card", trigger.card).set("cards", trigger.cards);
          }
        }
      },
      hand: {
        charlotte: true,
        onremove: true,
        markimage: "image/card/handcard.png",
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("pschangshi_hand");
          }
        }
      }
    }
  },
  // 张让
  pstaoluan: {
    audio: "scstaoluan",
    enable: "phaseUse",
    usable(skill, player) {
      return game.filterPlayer().reduce((num, current) => {
        const count = get.info("pschangshi").changshi.reduce((sum, name) => sum + current.countMark(`${name}_${current.playerid}`), 0);
        return num + count;
      }, 0);
    },
    filter(event, player) {
      if (!player.countCards("hes")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0]) || player.getStorage("pstaoluan_record").includes(info[2])) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const vcards = get.inpileVCardList((info) => {
          if (!["basic", "trick"].includes(info[0]) || player.getStorage("pstaoluan_record").includes(info[2])) {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        return ui.create.dialog("\u6ED4\u4E71", [vcards, "vcard"]);
      },
      check(button) {
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
      },
      backup(links, player) {
        return {
          audio: "pstaoluan",
          popname: true,
          viewAs: { name: links[0][2], nature: links[0][3] },
          filterCard: true,
          position: "hes",
          async precontent(event, trigger, player2) {
            player2.addTempSkill("pstaoluan_record");
            player2.markAuto("pstaoluan_record", [event.result.card.name]);
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u724C\u5F53" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: {
      combo: "pschangshi",
      order: 7,
      result: { player: 1 },
      threaten: 1.9
    },
    subSkill: {
      record: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5DF2\u8BB0\u5F55\u724C\u540D\uFF1A$" }
      }
    }
  },
  // 赵忠
  pschiyan: {
    audio: "scschiyan",
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name == "sha" && event.target.countCards("he") && player.countCards("he");
    },
    logTarget: "target",
    check(event, player) {
      return get.attitude(player, event.target) <= 0;
    },
    async content(event, trigger, player) {
      var _a;
      for (const target2 of [player, trigger.target].sortBySeat()) {
        if (!target2.isIn() || !target2.countCards("he")) {
          continue;
        }
        const result = await target2.chooseCard("\u9E31\u54BD\uFF1A\u5C06\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u76F4\u5230\u56DE\u5408\u7ED3\u675F", [1, Infinity], true, "he", "allowChooseAll").set("ai", (card) => {
          const player2 = get.player();
          if (ui.selected.cards.length) {
            return 0;
          }
          return 6 - get.value(card);
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
          target2.addSkill(event.name + "_gain");
          const next = target2.addToExpansion("giveAuto", result.cards, target2);
          next.gaintag.add(event.name + "_gain");
          await next;
        }
      }
      const { target } = trigger;
      if (target.countCards("h") <= player.countCards("h")) {
        target.addTempSkill(event.name + "_damage");
      }
      if (target.countCards("h") >= player.countCards("h")) {
        target.addTempSkill(event.name + "_effect");
      }
    },
    subSkill: {
      gain: {
        trigger: { global: "phaseEnd" },
        forced: true,
        popup: false,
        charlotte: true,
        filter(event, player) {
          return player.countExpansions("pschiyan_gain");
        },
        async content(event, trigger, player) {
          const cards = player.getExpansions(event.name);
          await player.gain(cards, "draw");
          game.log(player, "\u6536\u56DE\u4E86" + get.cnNumber(cards.length) + "\u5F20\u201C\u9E31\u54BD\u201D\u724C");
          player.removeSkill(event.name);
        },
        intro: {
          markcount: "expansion",
          mark(dialog, storage, player) {
            var cards = player.getExpansions("pschiyan_gain");
            if (player.isUnderControl(true)) {
              dialog.addAuto(cards);
            } else {
              return "\u5171\u6709" + get.cnNumber(cards.length) + "\u5F20\u724C";
            }
          }
        }
      },
      damage: {
        charlotte: true,
        trigger: { player: "damageBegin3" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num++;
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3+1" }
      },
      effect: {
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            const hs = player.getCards("h");
            if ([card].concat(card.cards || []).containsSome(...hs)) {
              return false;
            }
          },
          cardSavable(card, player) {
            return lib.skill.pschiyan_effect.mod.cardEnabled.apply(this, arguments);
          }
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u624B\u724C" }
      }
    }
  },
  // 孙璋
  pszimou: {
    audio: "scszimou",
    trigger: { player: "phaseUseBegin" },
    forced: true,
    logTarget: () => game.filterPlayer().sortBySeat(),
    async content(event, trigger, player) {
      for (const target of event.targets) {
        if (!target.isIn()) {
          continue;
        }
        if (target != player) {
          const result = !target.countCards("he") ? { bool: false } : await target.chooseToGive(player, "he", `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\uFF0C\u6216\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u5E76\u53D7\u5230\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3`).set("ai", (card) => {
            const { player: player2, target: target2 } = get.event();
            if (get.damageEffect(player2, target2, player2) + get.effect(target2, { name: "guohe_copy2" }, player2, player2) > 0) {
              return 0;
            }
            return 6 - get.value(card);
          }).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            if (player.countDiscardableCards(target, "he")) {
              await target.discardPlayerCard(player, "he", true);
              await target.damage();
            }
          }
        } else if (player.countDiscardableCards(player, "he")) {
          await player.chooseToDiscard("he", true);
          await player.damage();
        }
      }
    }
  },
  // 毕岚
  psbicai: {
    audio: "scspicai",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.countPlayer((current) => current.countCards("h")) >= player.getHp() && player.getHp() > 0;
    },
    filterTarget(card, player, target) {
      return target.countCards("h");
    },
    selectTarget() {
      return get.player().getHp();
    },
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      var _a, _b;
      const num = event.targets.length;
      const list = [];
      for (const target of event.targets.sortBySeat()) {
        if (target.isIn() && target.countCards("h")) {
          const result = await target.chooseCard("\u9009\u62E9\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u724C\u5806\u9876", "h", true).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
            list.push(target);
            await target.lose(result.cards, ui.cardPile, "insert");
            game.broadcastAll((player2) => {
              const cardx = ui.create.card();
              cardx.classList.add("infohidden");
              cardx.classList.add("infoflip");
              player2.$throw(cardx, 1e3, "nobroadcast");
            }, target);
          }
          if (player == game.me) {
            await game.delay(0.5);
          }
        }
      }
      let cards = get.cards(num);
      await game.cardsGotoOrdering(cards);
      await player.showCards(cards, get.translation(player) + `\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
      const draw = cards.map((card) => get.type2(card)).toUniqued().length;
      await player.draw(draw);
      if (draw == 3 && cards.someInD()) {
        cards = cards.filterInD();
        for (const target of list.sortBySeat()) {
          if (!target.isIn()) {
            continue;
          }
          const result = cards.length == 1 ? { bool: true, links: cards } : await target.chooseButton([`${get.translation(event.name)}\uFF1A\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C`, cards], true).forResult();
          if ((result == null ? void 0 : result.bool) && ((_b = result == null ? void 0 : result.links) == null ? void 0 : _b.length)) {
            const { links } = result;
            await target.gain(links, "gain2");
            cards.remove(links[0]);
          }
        }
      }
    },
    ai: {
      order: 10,
      result: { player: 1 }
    }
  },
  // 夏恽
  psyaozhuo: {
    audio: "scsyaozhuo",
    enable: "phaseUse",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      if (!game.hasPlayer((current) => player.canCompare(current))) {
        return false;
      }
      return event.name == "damage" || !player.hasSkill("psyaozhuo_used", null, null, false);
    },
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return player2.canCompare(target);
      }).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, "psyaozhuo", player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      if (!trigger) {
        player.addTempSkill(event.name + "_used", "phaseUseAfter");
      }
      const {
        targets: [target]
      } = event;
      const result = await player.chooseToCompare(target).forResult();
      if (result == null ? void 0 : result.bool) {
        target.addTempSkill(event.name + "_effect");
        target.addMark(event.name + "_effect", 2, false);
      } else {
        await player.recover();
      }
    },
    ai: {
      order(item, player) {
        if (player.isDamaged()) {
          return 10;
        }
        return 1;
      },
      result: {
        target(player, target) {
          var hs = player.getCards("h").sort((a, b) => b.number - a.number);
          var ts = target.getCards("h").sort((a, b) => b.number - a.number);
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (hs[0].number > ts[0].number - 2 && hs[0].number > 5 || player.isDamaged()) {
            return -1;
          }
          return 0;
        }
      }
    },
    group: "psyaozhuo_gain",
    subSkill: {
      used: { charlotte: true },
      effect: {
        // charlotte: true,
        charlotte: true,
        onremove: true,
        markimage: "image/card/handcard.png",
        intro: { content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-#" },
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("psyaozhuo_effect");
          }
        }
      },
      gain: {
        audio: "scspsyaozhuo",
        getCards(event, player) {
          if (event.compareMultiple) {
            return [];
          }
          if (event.compareMeanwhile) {
            const index = [...event.targets, event.player].indexOf(player), winner = event.winner || event.result.winner;
            if (index < 0) {
              return [];
            }
            return event.cards.filter((card, i) => {
              return i !== index;
            }).filterInD("od");
          }
          if (player != event.player && player != event.target) {
            return [];
          }
          const bool = player == event.player;
          return [event[bool ? "card2" : "card1"]].filterInD("od");
        },
        trigger: {
          global: ["chooseToCompareAfter", "compareMultipleAfter"]
        },
        filter(event, player) {
          const cards = get.info("psyaozhuo_gain").getCards(event, player);
          return cards.length;
        },
        check(event, player) {
          const cards = get.info("psyaozhuo_gain").getCards(event, player);
          return cards.every((card) => card.name != "du");
        },
        prompt2(event, player) {
          const cards = get.info("psyaozhuo_gain").getCards(event, player);
          return `\u83B7\u5F97${get.translation(cards)}`;
        },
        async content(event, trigger, player) {
          const cards = get.info(event.name).getCards(trigger, player);
          await player.gain(cards, "gain2", "log");
        }
      }
    }
  },
  // 韩悝
  psxiaolu: {
    audio: "scsxiaolu",
    global: "psxiaolu_give",
    subSkill: {
      give: {
        enable: "phaseUse",
        prompt() {
          const player = get.player();
          const list = game.filterPlayer((current) => current != player && current.hasSkill("psxiaolu"));
          let str = "\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9" + get.translation(list);
          if (list.length > 1) {
            str += "\u4E2D\u7684\u4E00\u4EBA";
          }
          return str;
        },
        filter(event, player) {
          if (!player.countCards("he") || player.hasSkill("psxiaolu_used", null, null, false)) {
            return false;
          }
          return game.hasPlayer((current) => current != player && current.hasSkill("psxiaolu"));
        },
        filterTarget(card, player, target) {
          return target != player && target.hasSkill("psxiaolu");
        },
        selectTarget() {
          const player = get.player();
          const count = game.countPlayer((current) => current != player && current.hasSkill("psxiaolu"));
          return count > 1 ? 1 : -1;
        },
        chessForceAll: true,
        check(card) {
          const player = get.player();
          const hasFriend = game.hasPlayer((current) => {
            return current != player && current.hasSkill("psxiaolu") && get.attitude(player, current) > 0;
          });
          return (hasFriend ? 7 : 1) - get.value(card);
        },
        filterCard: true,
        position: "he",
        discard: false,
        lose: false,
        delay: false,
        line: true,
        log: false,
        async content(event, trigger, player) {
          var _a, _b;
          const { target } = event;
          player.logSkill("psxiaolu", target);
          player.addTempSkill("psxiaolu_used", "phaseUseEnd");
          await player.give(event.cards, target);
          const targets = game.filterPlayer((current) => current != player && current != target);
          if (!targets.length) {
            return;
          }
          const result = targets.length == 1 ? { bool: true, targets } : await player.chooseTarget("\u8BF7\u9009\u62E9\u4F60\u8981\u4F7F\u7528\u724C\u7684\u76EE\u6807", true, (card, player2, target2) => {
            return get.event().targetsx.includes(target2);
          }).set("ai", (target2) => {
            const player2 = get.player();
            return Math.max.apply(
              Math,
              lib.inpile.filter((name) => get.type(name) == "trick").map((name) => {
                const card = { name, isCard: true };
                if (!player2.canUse(card, target2, false)) {
                  return 0;
                }
                return get.effect(target2, card, player2, player2);
              })
            );
          }).set("targetsx", targets).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
            const [target1] = result.targets;
            player.line(target1);
            game.log(player, "\u9009\u62E9\u4E86", target1);
            const list = get.inpileVCardList((info) => {
              return info[0] == "trick" && player.canUse({ name: info[2], nature: info[3], isCard: true }, target1, false);
            });
            if (list.length) {
              const result2 = list.length == 1 ? { bool: true, links: list } : await player.chooseButton([`\u8BF7\u9009\u62E9\u4F60\u8981${get.translation(target1)}\u4F7F\u7528\u7684\u724C`, [list, "vcard"]], true).set("ai", (button) => {
                const { player: player2, target1: target12 } = get.event();
                return get.effect(target12, { name: button.link[2], nature: button.link[3], isCard: true }, player2, player2);
              }).set("target1", target1).forResult();
              if ((result2 == null ? void 0 : result2.bool) && ((_b = result2 == null ? void 0 : result2.links) == null ? void 0 : _b.length)) {
                const card = get.autoViewAs({ name: result2.links[0][2], isCard: true, nature: result2.links[0][3] });
                await player.useCard(card, false, target1);
              }
            }
          }
        },
        ai: {
          expose: 0.3,
          order: 10,
          result: { target: 5 }
        }
      },
      used: { charlotte: true }
    }
  },
  // 栗嵩
  pskuiji: {
    audio: "scskuiji",
    inherit: "scskuiji",
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      if (!target.countCards("h")) {
        return;
      }
      event.list1 = [];
      event.list2 = [];
      const dialog = [];
      if (player.countCards("h")) {
        dialog.addArray(["\u4F60\u7684\u624B\u724C", player.getCards("h")]);
      }
      if (target.countCards("h")) {
        dialog.addArray([get.translation(target) + "\u7684\u624B\u724C", target.getCards("h")]);
      }
      const next = player.chooseButton(4, dialog);
      next.set("target", target);
      next.set("ai", (button) => {
        const { player: player2, target: target2 } = get.event();
        const ps = [];
        const ts = [];
        for (let i = 0; i < ui.selected.buttons.length; i++) {
          const card2 = ui.selected.buttons[i].link;
          if (target2.getCards("h").includes(card2)) {
            ts.push(card2);
          } else {
            ps.push(card2);
          }
        }
        const card = button.link;
        const owner = get.owner(card);
        const val = get.value(card) || 1;
        if (owner == target2) {
          return 2 * val;
        }
        return 7 - val;
      });
      next.set("filterButton", (button) => {
        if (get.owner(button.link) && !lib.filter.canBeDiscarded(button.link, get.owner(button.link), get.player())) {
          return false;
        }
        for (let i = 0; i < ui.selected.buttons.length; i++) {
          if (get.suit(button.link) == get.suit(ui.selected.buttons[i].link)) {
            return false;
          }
        }
        return true;
      });
      const result = await next.forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        for (const link of result.links) {
          if (get.owner(link) == player) {
            event.list1.push(link);
          } else {
            event.list2.push(link);
          }
        }
        if (event.list1.length && event.list2.length) {
          await game.loseAsync({
            lose_list: [
              [player, event.list1],
              [target, event.list2]
            ],
            discarder: player
          }).setContent("discardMultiple");
        } else if (event.list2.length) {
          await target.discard(event.list2);
        } else {
          await player.discard(event.list1);
        }
        if (event.list1.length != event.list2.length) {
          const list = [player, target];
          if (event.list1.length < event.list2.length) {
            list.reverse();
          }
          await list[0].loseHp();
          await list[1].addTempSkills("rechouhai", "roundEnd");
        }
      }
    },
    derivation: "rechouhai"
  },
  // 段珪
  pschihe: {
    audio: "scschihe",
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      return event.targets.length == 1 && event.card.name == "sha";
    },
    logTarget(event, player) {
      return player == event.player ? event.targets[0] : event.player;
    },
    check(event, player) {
      const target = get.info("pschihe").logTarget(event, player);
      return get.attitude(player, target) <= 0 || !player.canCompare(target);
    },
    async content(event, trigger, player) {
      var _a;
      await player.draw(2);
      if (!player.countCards("h")) {
        return;
      }
      const result = await player.chooseCard("h", true, 2, "\u9009\u62E9\u4E24\u5F20\u624B\u724C\u5C55\u793A").forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        await player.showCards(result.cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010" + get.translation(event.name) + "\u3011");
      }
      const target = get.info(event.name).logTarget(trigger, player);
      if (player.canCompare(target)) {
        const result2 = await player.chooseToCompare(target).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          const evt = trigger.getParent();
          if (typeof evt.baseDamage != "number") {
            evt.baseDamage = 1;
          }
          evt.baseDamage++;
        } else if (player.countDiscardableCards(player, "he")) {
          await player.chooseToDiscard("he", 2, true);
        }
      }
    }
  },
  // 郭胜
  psniqu: {
    audio: "scsniqu",
    trigger: { global: ["useCardAfter", "respondAfter"] },
    filter(event, player) {
      var _a;
      return ((_a = event.card) == null ? void 0 : _a.name) == "shan";
    },
    check(event, player) {
      return get.attitude(player, event.player) <= 0 || player == event.player;
    },
    usable: 1,
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw();
      const { player: target } = trigger;
      const sha = get.autoViewAs({ name: "sha", isCard: true });
      if (player.canUse(sha, target, false)) {
        await player.useCard(sha, target, false);
      }
    }
  },
  // 高望
  psmiaoyu: {
    audio: "scsmiaoyu",
    trigger: { global: "recoverEnd" },
    filter(event, player) {
      return event.player.isIn();
    },
    check(event, player) {
      return get.attitude(player, event.player) <= 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const { player: target } = trigger;
      player.addTempSkill(event.name + "_effect");
      player.markAuto(event.name + "_effect", [target]);
      const gainEvent = target.gain(get.cards(), "draw");
      gainEvent.giver = player;
      await gainEvent;
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { global: "phaseEnd" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          for (const target of player.getStorage(event.name)) {
            if (!target.isIn()) {
              continue;
            }
            const num = game.getGlobalHistory("everything", (evt) => evt.name == "psmiaoyu").length;
            player.line(target, "green");
            await target.loseHp(num);
          }
        }
      }
    }
  }
};
var offline_shichangshi_default = skills;
export {
  offline_shichangshi_default as default
};
