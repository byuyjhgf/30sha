import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //神姜维
  psfenzhi: {
    audio: 2,
    forced: true,
    trigger: {
      source: "damageBegin1",
      global: "damageEnd"
    },
    filter(event, player, name) {
      if (name == "damageBegin1") {
        return !event.hasNature("fire");
      }
      return event.hasNature("fire");
    },
    async content(event, trigger, player) {
      if (event.triggername == "damageBegin1") {
        game.setNature(trigger, "fire");
      } else {
        const zhu = game.findPlayer((current) => current.getSeatNum() == 1);
        const result = (zhu == null ? void 0 : zhu.isIn()) && zhu.isDamaged() ? await player.chooseBool({
          prompt: `\u711A\u5FD7\uFF1A\u4EE4${get.translation(zhu)}\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u6478\u4E00\u5F20\u724C`,
          ai() {
            const { player: player2, zhu: zhu2 } = get.event();
            if (get.attitude(player2, zhu2) > 0) {
              return 1;
            }
            return 0;
          }
        }).set("zhu", zhu).forResult() : { bool: false };
        if (result == null ? void 0 : result.bool) {
          await zhu.recover();
        } else {
          await player.draw();
        }
      }
    }
  },
  psjiucheng: {
    audio: 2,
    enable: "chooseToUse",
    locked: false,
    mod: {
      cardUsable(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.psjiucheng) {
          return Infinity;
        }
      },
      targetInRange(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.psjiucheng) {
          return true;
        }
      }
    },
    filter(event, player) {
      if (player.hasSkill("psjiucheng_blocker")) return false;
      return get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0])) {
          return false;
        }
        return event.filterCard(
          get.autoViewAs(
            {
              name: info[2],
              nature: info[3],
              storage: { psjiucheng: true }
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
          if (!["basic", "trick"].includes(info[0])) {
            return false;
          }
          return event.filterCard(
            get.autoViewAs(
              {
                name: info[2],
                nature: info[3],
                storage: { psjiucheng: true }
              },
              "unsure"
            ),
            player,
            event
          );
        });
        return ui.create.dialog("\u4E5D\u4E58", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2],
            nature: button.link[3],
            storage: { psjiucheng: true }
          },
          player,
          _status.event.getParent()
        );
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        const player = get.player();
        if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) {
          return 0;
        }
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          filterCard: () => false,
          selectCard: -1,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { psjiucheng: true }
          },
          log: false,
          async precontent(event, trigger, player2) {
            event.getParent().addCount = false;
            await player2.draw(3);
            player2.addSkill("psjiucheng_blocker");
            player2.when({
              player: ["useCardAfter"]
            }).filter((evt) => evt.getParent() == event.getParent()).step(async (event2, trigger2, player3) => {
              player3.addMark("psjiucheng_blocker", 9, false);
            }).assign({
              lastDo: true
            });
            player2.logSkill("psjiucheng");
          }
        };
      },
      prompt(links, player) {
        return "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]);
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      const type = get.type(name);
      return ["basic", "trick"].includes(type) && !player.hasSkill("psjiucheng_blocker");
    },
    ai: {
      fireAttack: true,
      skillTagFilter(player) {
        if (player.hasSkill("psjiucheng_blocker")) {
          return false;
        }
      },
      order: 13,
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
      backup: {},
      blocker: {
        charlotte: true,
        onremove: true,
        silent: true,
        trigger: { player: "useCardAfter" },
        firstDo: true,
        intro: { content: (storage, player) => `\u5F53\u524D\u8FDB\u5EA6\uFF1A${9 - storage}/9` },
        filter(event, player) {
          return player.hasMark("psjiucheng_blocker");
        },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false);
          if (!player.hasMark(event.name)) {
            player.removeSkill(event.name);
          }
        }
      }
    }
  },
  psranjin: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    trigger: { player: "phaseEnd" },
    check(event, player) {
      if (!game.hasPlayer((current) => get.attitude(player, current) < 0)) {
        return false;
      }
      return player.countCards("hs", (card) => card.name == "sha") > 2 || player.hp <= 2;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.when({ player: "phaseBefore" }).filter((evt) => evt.skill == event.name).step(async (event2, trigger2, player2) => {
        player2.addTempSkill("psranjin_effect", "phaseAfter");
      });
      player.insertPhase();
    },
    subSkill: {
      effect: {
        charlotte: true,
        mark: true,
        forced: true,
        intro: { content: `\u672C\u56DE\u5408\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\uFF0C\u82E5\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\u4F60\u6740\u6B7B\u8FC7\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u91CD\u65B0\u53D1\u52A8\u4E00\u6B21${get.poptip("psranjin")}\uFF0C\u5426\u5219\u4F60\u6B7B\u4EA1` },
        trigger: { player: "phaseEnd" },
        async content(event, trigger, player) {
          if (player.getStat("kill") > 0) {
            await player.useSkill({ skill: "psranjin", targets: [player] });
          } else {
            await player.die();
          }
        },
        mod: {
          cardUsable: () => Infinity
        }
      }
    }
  },
  //魔姜维
  psmoyan: {
    audio: 2,
    forced: true,
    trigger: {
      global: ["loseHpAfter", "damageBefore"]
    },
    filter(event, player) {
      return event.num > 0 && [event.source, event.player].includes(player) || event.name == "loseHp";
    },
    async content(event, trigger, player) {
      if (trigger.name == "loseHp") {
        await player.draw();
      } else {
        trigger.cancel();
        const target = trigger.source == player ? trigger.player : player;
        await target.loseHp(trigger.num);
      }
    },
    ai: {
      jueqing: true
    }
  },
  psjiusheng: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (player.hasSkill("psjiusheng_blocker")) return false;
      return game.hasPlayer((current) => get.info("psjiusheng").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      const cardx = get.autoViewAs({ name: "sha", isCard: true }, "unsure");
      return target != player && target.canUse(cardx, player, false, false);
    },
    selectTarget: [1, Infinity],
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      var _a;
      const targets = event.targets.sortBySeat(), cardx = get.autoViewAs({ name: "sha", isCard: true }, "unsure");
      await player.draw({ num: targets.length });
      await game.doAsyncInOrder(targets, async (target) => {
        if (target.canUse(cardx, player, false, false) && target.isIn()) {
          await target.useCard({ card: cardx, targets: [player] });
        }
      });
      if (targets.some((target) => target.isIn() && target.hasCards("he"))) {
        const result = await player.chooseTarget({
          prompt: "\u4E5D\u7272\uFF1A\u5F03\u7F6E\u4EFB\u610F\u540D\u89D2\u8272\u5404\u4E00\u5F20\u724C",
          filterTarget(card, player2, target) {
            return get.event().targets.includes(target) && target.hasCards("he");
          },
          selectTarget: [1, Infinity],
          forced: true,
          ai(target) {
            const player2 = get.player();
            return get.effect(target, { name: "guohe_copy", position: "he" }, player2, player2);
          }
        }).set("targets", targets).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          const targetx = result.targets.sortBySeat();
          await game.doAsyncInOrder(targetx, async (target) => {
            await player.discardPlayerCard({ forced: true, position: "he", target });
          });
        }
      }
      player.addSkill(event.name + "_blocker");
      player.addMark(event.name + "_blocker", 9, false);
    },
    subSkill: {
      blocker: {
        charlotte: true,
        onremove: true,
        silent: true,
        trigger: { global: "loseHpAfter" },
        firstDo: true,
        intro: { content: (storage, player) => `\u5F53\u524D\u8FDB\u5EA6\uFF1A${9 - storage}/9` },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false);
          if (!player.hasMark(event.name)) {
            player.removeSkill(event.name);
          }
        }
      }
    },
    ai: {
      order: 8,
      result: {
        player(player) {
          if (player.hp <= 1) {
            return -1;
          }
          return 1;
        },
        target: -1
      }
    }
  },
  pshunjin: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      return player.maxHp > 1;
    },
    async cost(event, trigger, player) {
      var _a;
      let num = player.maxHp - 1;
      if (!game.hasPlayer((current) => get.attitude(player, current) < 0)) {
        num = 0;
      }
      const result = await player.chooseNumbers("\u9B42\u86CA", [
        {
          prompt: "\u4F60\u53EF\u4EE5\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u8FDB\u884C\u7B49\u91CF\u4E2A\u989D\u5916\u56DE\u5408\uFF0C\u8FD9\u4E9B\u989D\u5916\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u6B7B\u4EA1",
          min: 1,
          max: player.maxHp - 1
        }
      ]).set("processAI", () => {
        const num2 = get.event().num;
        if (num2 == 0) {
          return false;
        }
        return [num2];
      }).set("num", num).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.numbers) == null ? void 0 : _a.length)) {
        event.result = {
          bool: true,
          cost_data: result.numbers[0]
        };
      }
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = event.cost_data;
      await player.loseMaxHp(num);
      player.addSkill(event.name + "_effect");
      player.addMark(event.name + "_effect", num, false);
      for (let i = 0; i < num; i++) {
        player.insertPhase();
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        forced: true,
        trigger: { player: "phaseBefore" },
        intro: { content: "#\u4E2A\u989D\u5916\u56DE\u5408\u540E\uFF0C\u4F60\u5C31\u4F1A\u6B7B\u4EA1\u4E14\u989D\u5916\u56DE\u5408\u4E2D\u4F60\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236" },
        filter(event, player) {
          return event.skill == "pshunjin";
        },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false);
          player.addTempSkill("pshunjin_effect2", "phaseAfter");
          if (!player.hasMark(event.name)) {
            player.when({ player: "phaseAfter" }).filter((evt) => evt.skill == "pshunjin").step(async (event2, trigger2, player2) => {
              await player2.die();
            });
          }
        }
      },
      effect2: {
        charlotte: true,
        mod: {
          cardUsable: () => Infinity
        }
      }
    }
  },
  //神魏延
  psjimou: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.maxHp > 1 && game.players.length > 1;
    },
    async cost(event, trigger, player) {
      var _a, _b;
      let result;
      result = await player.chooseNumbers(get.prompt(event.skill), [
        {
          prompt: "\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4EE4\u9664\u4F60\u4E0E\u4F60\u9009\u62E9\u7684\u89D2\u8272\u5916\u7684\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u201C\u4FEE\u6574\u201D\u72B6\u6001",
          min: 1,
          max: player.maxHp - 1
        }
      ]).set("processAI", () => {
        const player2 = get.player();
        if (game.players.length <= 2 || !game.hasPlayer((current) => get.attitude(player2, current) < 0)) {
          return false;
        }
        return [player2.getDamagedHp()];
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.numbers) == null ? void 0 : _a.length)) {
        const num = result.numbers[0];
        result = await player.chooseTarget({
          prompt: "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EE4\u9664\u4F60\u4E0E\u5176\u5916\u7684\u89D2\u8272\u8FDB\u5165\u201C\u4FEE\u6574\u201D\u72B6\u6001",
          filterTarget: lib.filter.notMe,
          forced: true,
          ai(target) {
            return -get.attitude(get.player(), target);
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_b = result.targets) == null ? void 0 : _b.length)) {
          event.result = {
            bool: true,
            targets: result.targets,
            cost_data: num
          };
        }
      }
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: num
      } = event;
      player.awakenSkill(event.name);
      await player.loseMaxHp(num);
      const targetx = game.filterPlayer((current) => ![player, target].includes(current) && !current.isRest());
      if (targetx.length) {
        await game.doAsyncInOrder(targetx, async (target2) => {
          target2.popup("\u5F00\u59CB\u5750\u7262");
          await target2.rest({ type: "phase", count: -1 });
        });
        player.addSkill(`${event.name}_restend`);
        player.markAuto(`${event.name}_restend`, [target, player]);
        player.markAuto(`${event.name}_restend3`, targetx);
        player.addMark(`${event.name}_restend2`, num, false);
      }
    },
    subSkill: {
      restend: {
        charlotte: true,
        forced: true,
        silent: true,
        popup: false,
        onremove(player, skill) {
          delete player.storage[skill];
          delete player.storage[`${skill}3`];
          player.clearMark(`${skill}2`, false);
        },
        forceDie: true,
        trigger: {
          global: ["phaseAfter", "dieEnd"]
        },
        filter(event, player) {
          return event.name === "die" || player.getStorage("psjimou_restend").includes(event.player);
        },
        async content(event, trigger, player) {
          if (trigger.name === "phase") {
            player.removeMark(`${event.name}2`, 1, false);
          }
          if (trigger.name === "die" || !player.hasMark(`${event.name}2`)) {
            await game.doAsyncInOrder(player.getStorage(`${event.name}3`).sortBySeat(), async (target) => {
              target.popup("\u5750\u7262\u7ED3\u675F\u5566\uFF01");
              await target.restEnd({ hp: target.getHp() });
            });
          }
        }
      }
    }
  },
  psyuxue: {
    audio: 2,
    enable: "chooseToUse",
    usable: 1,
    locked: false,
    mod: {
      targetInRange(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.psyuxue) {
          return true;
        }
      }
    },
    filter(event, player) {
      if (!player.hasCards("he", (card) => !get.is.damageCard(card))) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[2] !== "sha") {
          return false;
        }
        return event.filterCard(
          get.autoViewAs(
            {
              name: info[2],
              nature: info[3],
              storage: { psyuxue: true }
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
          if (info[2] !== "sha") {
            return false;
          }
          return event.filterCard(
            get.autoViewAs(
              {
                name: info[2],
                nature: info[3],
                storage: { psyuxue: true }
              },
              "unsure"
            ),
            player,
            event
          );
        });
        return ui.create.dialog("\u6D74\u8840", [list, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = get.player();
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          filterCard(card) {
            return !get.is.damageCard(card);
          },
          selectCard: [1, Infinity],
          position: "he",
          audio: "psyuxue",
          popname: true,
          link: links[0],
          complexCard: true,
          filterTarget(card, player2, target) {
            const link = get.info("psyuxue_backup").link;
            const cardx = get.autoViewAs(
              {
                name: link[2],
                nature: link[3],
                storage: { psyuxue: true }
              },
              "unsure"
            );
            return player2.canUse(cardx, target);
          },
          selectTarget() {
            var _a;
            return (_a = ui.selected.cards) == null ? void 0 : _a.length;
          },
          ai1(card) {
            var _a;
            const link = get.info("psyuxue_backup").link;
            const cardx = get.autoViewAs(
              {
                name: link[2],
                nature: link[3],
                storage: { psyuxue: true }
              },
              "unsure"
            );
            const player2 = get.player();
            const num = game.countPlayer((current) => get.effect(current, cardx, player2, player2) > 0);
            if (!((_a = ui.selected.cards) == null ? void 0 : _a.length) || ui.selected.cards.length < num) {
              return 10 - get.value(card);
            }
            return 0;
          },
          ai2(target) {
            const link = get.info("psyuxue_backup").link;
            const cardx = get.autoViewAs(
              {
                name: link[2],
                nature: link[3],
                storage: { psyuxue: true }
              },
              "unsure"
            );
            const player2 = get.player();
            return get.effect(target, cardx, player2, player2);
          },
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { psyuxue: true }
          },
          log: false,
          multiline: true,
          multitarget: true,
          async precontent(event, trigger, player2) {
            const { targets } = event.result;
            player2.logSkill("psyuxue", targets);
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4EFB\u610F\u5F20\u975E\u4F24\u5BB3\u724C\u5F53\u505A\u53EF\u6307\u5B9A\u7B49\u91CF\u76EE\u6807\u7684${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      },
      hiddenCard(player, name) {
        return name === "sha" && player.hasCards("he", (card) => !get.is.damageCard(card));
      }
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      skillTagFilter(player) {
        if (!player.hasCards("he", (card) => !get.is.damageCard(card))) {
          return false;
        }
      },
      order(item, player) {
        player != null ? player : player = get.player();
        return get.order({ name: "sha" }, player) + 0.1;
      },
      result: {
        player: 1
      }
    },
    group: "psyuxue_jiqu",
    subSkill: {
      backup: {},
      jiqu: {
        audio: "psyuxue",
        trigger: { source: "damageSource" },
        filter(event, player) {
          var _a, _b, _c;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.psyuxue) && ((_c = event.player) == null ? void 0 : _c.isIn());
        },
        logTarget: "player",
        check(event, player) {
          return -get.attitude(player, event.player);
        },
        prompt2: "\u6C72\u53D6\u51761\u70B9\u4F53\u529B\u4E0A\u9650",
        async content(event, trigger, player) {
          const target = event.targets[0];
          await player.gainMaxHp();
          await target.loseMaxHp();
        }
      }
    }
  },
  pskuifa: {
    audio: 2,
    trigger: { player: "useCard" },
    onremove: true,
    kuifa(card) {
      const info = lib.card[card.name];
      if (!info || info.notarget) {
        return false;
      }
      if (info.selectTarget !== void 0) {
        if (Array.isArray(info.selectTarget)) {
          if (info.selectTarget[0] < 0) {
            return !info.toself;
          }
          return info.selectTarget[0] !== 1 || info.selectTarget[1] !== 1;
        }
        if (info.selectTarget < 0) {
          return !info.toself;
        }
        return info.selectTarget !== 1;
      }
      return false;
    },
    filter(event, player) {
      const targets = event.targets;
      if (!(targets == null ? void 0 : targets.length)) {
        return false;
      }
      const num = game.countPlayer((current) => !targets.includes(current));
      const bool1 = targets.length < game.players.length;
      const bool2 = targets.length >= player.getHp() && num > 0;
      if (!bool1 && !bool2) {
        return false;
      }
      return get.is.damageCard(event.card) && get.info("pskuifa").kuifa(event.card);
    },
    async cost(event, trigger, player) {
      const targets = trigger.targets;
      const num = game.countPlayer((current) => !targets.includes(current));
      const beishui = player.countMark(event.skill);
      const list = [];
      const choiceList = ["\u4EE4\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570+1", `\u6478${num}\u5F20\u724C`, `\u80CC\u6C34\uFF1A\u5931\u53BB${beishui}\u70B9\u4F53\u529B`];
      if (targets.length < game.players.length) {
        list.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      if (targets.length >= player.getHp() && num > 0) {
        list.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      if (!list.length) {
        return;
      }
      list.push("\u80CC\u6C34\uFF01");
      list.push("cancel2");
      const result = await player.chooseControl({
        controls: list,
        prompt: "\u9988\u4F10\uFF1A\u4F60\u53EF\u6267\u884C\u4E00\u9879",
        choiceList,
        ai() {
          const { player: player2, controls, num: num2 } = get.event();
          if (num2 >= player2.getHp() && controls.length > 3) {
            controls.remove("\u80CC\u6C34\uFF01");
          }
          if (!player2.hasCards("sha")) {
            controls.remove("\u9009\u9879\u4E00");
          }
          return controls.slice().remove("cancel2").randomGet();
        }
      }).set("num", beishui).forResult();
      if (typeof (result == null ? void 0 : result.control) === "string" && result.control !== "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    async content(event, trigger, player) {
      const { cost_data: link } = event;
      const targets = trigger.targets;
      const num = game.countPlayer((current) => !targets.includes(current));
      const beishui = player.countMark(event.name);
      if (link === "\u80CC\u6C34\uFF01") {
        player.popup("\u80CC\u6C34\uFF01");
        if (beishui > 0) {
          await player.loseHp(beishui);
        }
        player.addMark(event.name, 1, false);
      }
      if (["\u80CC\u6C34\uFF01", "\u9009\u9879\u4E00"].includes(link)) {
        player.addTempSkill(`${event.name}_sha`);
        player.addMark(`${event.name}_sha`, 1, false);
      }
      if (["\u80CC\u6C34\uFF01", "\u9009\u9879\u4E8C"].includes(link) && num > 0) {
        await player.draw({ num });
      }
      if (targets.length < game.players.length && targets.length >= player.getHp()) {
        player.popup("\u4E58\u52BF\uFF01");
        trigger.directHit.addArray(game.players);
        game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
      }
    },
    subSkill: {
      sha: {
        charlotte: true,
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("pskuifa_sha");
            }
          }
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570+#" }
      }
    }
  },
  //魔魏延
  psnimou: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.maxHp > 1 && game.players.length > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u5931\u53BB\u4EFB\u610F\u4F53\u529B\u4E0A\u9650\u5E76\u9009\u62E9\u7B49\u91CF\u540D\u5176\u4ED6\u89D2\u8272\u4EE4\u5176\u8FDB\u5165\u201C\u4FEE\u6574\u201D\u72B6\u6001",
        filterTarget: lib.filter.notMe,
        selectTarget: [1, get.player().maxHp - 1],
        complexTarget: true,
        ai(target) {
          var _a;
          const { player: player2 } = get.event();
          if (((_a = ui.selected.targets) == null ? void 0 : _a.length) < player2.getDamagedHp()) {
            return get.attitude(player2, target);
          }
          return 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const { targets } = event;
      await player.loseMaxHp(targets.length);
      await game.doAsyncInOrder(targets, async (target) => {
        target.popup("\u5F00\u59CB\u5750\u7262");
        await target.rest({ type: "phase", count: -1 });
      });
      const targetx = game.filterPlayer((current) => !targets.includes(current));
      player.addSkill(`${event.name}_restend`);
      player.markAuto(`${event.name}_restend`, targets);
      player.markAuto(`${event.name}_restend2`, targetx);
    },
    subSkill: {
      restend: {
        forced: true,
        silent: true,
        popup: false,
        charlotte: true,
        onremove(player, skill) {
          delete player.getStorage(skill);
          delete player.getStorage(`${skill}2`);
        },
        forceDie: true,
        trigger: {
          global: ["dieEnd", "phaseAfter"]
        },
        async content(event, trigger, player) {
          if (trigger.name === "phase") {
            player.unmarkAuto(`${event.name}2`, trigger.player);
          }
          if (trigger.name === "die" || !player.getStorage(`${event.name}2`).length) {
            await game.doAsyncInOrder(player.getStorage(event.name).sortBySeat(), async (target) => {
              target.popup("\u5750\u7262\u7ED3\u675F\u5566\uFF01");
              await target.restEnd({ hp: target.getHp() });
            });
          }
        }
      }
    }
  },
  pskexue: {
    audio: 2,
    enable: "chooseToUse",
    usable: 1,
    filter(event, player) {
      if (!player.hasCards("he", (card) => !get.is.damageCard(card))) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[2] !== "sha") {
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
          if (info[2] !== "sha") {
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
        return ui.create.dialog("\u6E34\u8840", [list, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = get.player();
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          filterCard(card) {
            return !get.is.damageCard(card);
          },
          selectCard: [1, Infinity],
          position: "he",
          audio: "pskexue",
          popname: true,
          link: links[0],
          check(card) {
            return 8 - get.value(card);
          },
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          log: false,
          async precontent(event, trigger, player2) {
            const num = event.result.cards.length;
            player2.logSkill("pskexue");
            event.result._apply_args = {
              shanReq: num,
              oncard: () => {
                const evt2 = get.event();
                for (const target of game.filterPlayer(null, null, true)) {
                  const id = target.playerid;
                  const map = evt2.customArgs;
                  if (!map[id]) {
                    map[id] = {};
                  }
                  map[id].shanRequired = evt2.shanReq;
                }
              }
            };
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4EFB\u610F\u5F20\u975E\u4F24\u5BB3\u724C\u5F53\u505A\u987B\u7B49\u91CF\u3010\u95EA\u3011\u62B5\u6D88\u7684${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      },
      hiddenCard(player, name) {
        return name === "sha" && player.hasCards("he", (card) => !get.is.damageCard(card));
      }
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      skillTagFilter(player) {
        if (!player.hasCards("he", (card) => !get.is.damageCard(card))) {
          return false;
        }
      },
      order(item, player) {
        player != null ? player : player = get.player();
        return get.order({ name: "sha" }, player) + 0.1;
      },
      result: {
        player: 1
      }
    },
    group: "pskexue_jiqu",
    subSkill: {
      backup: {},
      jiqu: {
        audio: "pskexue",
        trigger: { source: "damageSource" },
        filter(event, player) {
          const target = event.player;
          if (!(target == null ? void 0 : target.isIn()) || event.getParent(2).skill !== "pskexue_backup") {
            return false;
          }
          const evtx = event.getParent(2);
          const card = event.card;
          const name = card == null ? void 0 : card.name;
          if (!card || card.name !== "sha") {
            return false;
          }
          return !target.hasHistory("useCard", (evt2) => evt2.card.name === "shan" && evt2.respondTo && evt2.getParent(3) === evtx);
        },
        logTarget: "player",
        check(event, player) {
          return -get.attitude(player, event.player);
        },
        prompt2: "\u6C72\u53D6\u51761\u70B9\u4F53\u529B\u4E0A\u9650",
        async content(event, trigger, player) {
          const target = event.targets[0];
          await player.gainMaxHp();
          await target.loseMaxHp();
        }
      }
    }
  },
  psjiefa: {
    audio: 2,
    trigger: { player: "useCardToPlayer" },
    onremove: true,
    filter(event, player) {
      const targets = event.targets;
      if (!(targets == null ? void 0 : targets.length) || targets.length !== 1) {
        return false;
      }
      const target = event.target;
      const bool1 = target.hp > game.players.length && game.hasPlayer((current) => current !== target && lib.filter.targetEnabled2(event.card, player, current));
      const bool2 = player.maxHp < target.maxHp;
      if (!bool1 && !bool2) {
        return false;
      }
      return get.is.damageCard(event.card);
    },
    async cost(event, trigger, player) {
      const target = trigger.target;
      const beishui = player.countMark(event.skill);
      const list = [];
      const choiceList = [`\u4EE4${get.translation(trigger.card)}\u53EF\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807`, `\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21`, `\u80CC\u6C34\uFF1A\u5931\u53BB${beishui}\u70B9\u4F53\u529B`];
      if (target.hp > game.players.length && game.hasPlayer((current) => current !== target && lib.filter.targetEnabled2(trigger.card, player, current))) {
        list.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      if (player.maxHp < target.maxHp) {
        list.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      if (!list.length) {
        return;
      }
      list.push("\u80CC\u6C34\uFF01");
      list.push("cancel2");
      const result = await player.chooseControl({
        controls: list,
        prompt: "\u7AED\u4F10\uFF1A\u4F60\u53EF\u6267\u884C\u4E00\u9879",
        choiceList,
        ai() {
          const { player: player2, controls, num } = get.event();
          if (num < 2 && controls.length > 3 && player2.hp > num) {
            return "\u80CC\u6C34\uFF01";
          }
          return controls.slice().removeArray(["cancel2", "\u80CC\u6C34\uFF01"]).randomGet();
        }
      }).set("num", beishui).forResult();
      if (typeof (result == null ? void 0 : result.control) === "string" && result.control !== "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    async content(event, trigger, player) {
      const { cost_data: link } = event;
      const target = trigger.target;
      const beishui = player.countMark(event.name);
      if (link === "\u80CC\u6C34\uFF01") {
        player.popup("\u80CC\u6C34\uFF01");
        if (beishui > 0) {
          await player.loseHp(beishui);
        }
        player.addMark(event.name, 1, false);
      }
      if (["\u80CC\u6C34\uFF01", "\u9009\u9879\u4E00"].includes(link)) {
        const result = await player.chooseTarget({
          prompt: `\u7AED\u4F10\uFF1A\u4E3A${get.translation(trigger.card)}\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807`,
          filterTarget(card, player2, target2) {
            return target2 !== get.event().targetx && lib.filter.targetEnabled2(get.event().cardx, player2, target2);
          },
          ai(target2) {
            return get.effect(target2, get.event().cardx, get.player(), get.player());
          }
        }).set("targetx", target).set("cardx", trigger.card).forResult();
        if (result == null ? void 0 : result.bool) {
          const targetx = result.targets[0];
          player.line(targetx);
          trigger.targets.push(targetx);
        }
      }
      if (["\u80CC\u6C34\uFF01", "\u9009\u9879\u4E8C"].includes(link)) {
        trigger.getParent().effectCount++;
      }
      if (player.maxHp < target.maxHp && target.hp > game.players.length) {
        player.popup("\u4E58\u52BF\uFF01");
        const list = [];
        if (player.isDamaged()) {
          list.push("recover_hp");
        }
        if (player.countCards("h") < player.maxHp) {
          list.push("draw_card");
        }
        if (!list.length) {
          return;
        }
        const result = list.length > 1 ? await player.chooseControl({
          controls: list,
          prompt: "\u7AED\u4F10\uFF1A\u56DE\u590D\u4F53\u529B\u81F3\u4E0A\u9650\u6216\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650",
          ai() {
            if (get.player().getHp() < 2) {
              return "recover_hp";
            }
            return get.event().controls.slice().randomGet();
          }
        }).forResult() : { control: list[0] };
        if (typeof (result == null ? void 0 : result.control) === "string") {
          if (result.control === "recover_hp") {
            await player.recoverTo(player.maxHp);
          } else {
            await player.drawTo(player.maxHp);
          }
        }
      }
    }
  }
};
var offline_piracyS_shenmo_default = skills;
export {
  offline_piracyS_shenmo_default as default
};
