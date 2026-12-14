import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //蛇吕蒙
  shefujing: {
    trigger: {
      global: "roundStart"
    },
    filter(event, player, name) {
      return game.roundNumber === 1;
    },
    forced: true,
    async content(event, trigger, player) {
      await player.turnOver();
      await player.draw(3);
      const result = await player.chooseTarget("\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u4F0F\u201D", (card, player2, target) => !target.getStorage("shefujing_mark").length && target !== player2, true).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.line(target, "green");
        target.addSkill("shefujing_mark");
        target.markAuto("shefujing_mark", player);
      }
    },
    derivation: "shefujing_fu",
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        trigger: {
          player: "damageEnd",
          source: "damageSource"
        },
        filter(event, player, name) {
          if (!player.getStorage("shefujing_mark").some((p) => p.isIn())) {
            return false;
          }
          const key = name === "damageEnd" ? "damage" : "sourceDamage";
          return player.getHistory(key, () => true, event).indexOf(event) === 0;
        },
        mark: true,
        marktext: "\u4F0F",
        intro: {
          markcount: () => null,
          content(storage, player) {
            const targets = player.getStorage("shefujing_mark").filter((i) => i.isIn());
            if (!targets.length) {
              return "\u65E0\u6548\u679C";
            }
            return `\u4F60\u6BCF\u56DE\u5408\u9996\u6B21\u53D7\u5230/\u9020\u6210\u4F24\u5BB3\u540E\uFF0C${get.translation(targets[0])}\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A
						1.\u6478\u4E00\u5F20\u724C\uFF1B2.\u83B7\u5F971\u70B9\u62A4\u7532\uFF1B3.${get.poptip("rule_beishui")}\uFF0C\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u5BF9\u4F60\u53D1\u52A8\u4E00\u6B21\u3016\u653B\u5FC3\u3017`;
          }
        },
        async cost(event, trigger, player) {
          const target = player.getStorage("shefujing_mark").find((p) => p.isIn());
          const result = await target.chooseControl("\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "\u80CC\u6C34\uFF01", "cancel2").set("prompt", get.prompt(event.skill, player, target)).set("choiceList", ["\u6478\u4E00\u5F20\u724C", "\u83B7\u5F971\u70B9\u62A4\u7532", `\u80CC\u6C34\uFF1A\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u5BF9${get.translation(player)}\u53D1\u52A8\u4E00\u6B21\u3010\u653B\u5FC3\u3011`]).set("ai", () => {
            const player2 = get.player();
            if (player2.hujia > 4) {
              return "\u9009\u9879\u4E00";
            }
            if (player2.hp > 1) {
              return "\u80CC\u6C34\uFF01";
            }
            return "\u9009\u9879\u4E8C";
          }).forResult();
          event.result = {
            bool: result.control !== "cancel2",
            cost_data: result.index,
            skill_popup: false,
            targets: [target]
          };
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          const index = event.cost_data;
          target.logSkill("shefujing", player);
          if (index !== 1) {
            await target.draw();
          }
          if (index !== 0) {
            await target.changeHujia();
          }
          if (index === 2) {
            await target.loseHp();
            await target.useSkill("gongxin", [player]);
          }
        }
      },
      fu: {}
    }
  },
  shefujiang: {
    trigger: {
      global: "damageEnd"
    },
    usable: 1,
    filter(event, player) {
      return event.player.isIn();
    },
    check(event, player) {
      return get.attitude(player, event.player) < 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      for (const target of [trigger.player.getPrevious(), trigger.player.getNext()]) {
        if (!target.isIn() || !trigger.player.isIn()) {
          continue;
        }
        await target.chooseToUse(
          `\u6D6E\u6C5F\uFF1A\u662F\u5426\u5BF9${get.translation(trigger.player)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F`,
          function(card, player2, event2) {
            if (get.name(card) !== "sha") {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          trigger.player,
          -1
        ).set("addCount", false);
      }
    }
  },
  shetonglu: {
    skillAnimation: true,
    animationColor: "wood",
    juexingji: true,
    trigger: {
      global: "roundEnd"
    },
    forced: true,
    filter(event, player) {
      return player.countCards("h") > player.hp;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills(["gongxin", "rebotu", "sbduojing"]);
      const target = game.findPlayer((current) => current.getStorage("shefujing_mark").includes(player));
      if (!target) {
        return;
      }
      const result = await player.chooseBool(`\u662F\u5426\u4EE4${get.translation(target)}\u79FB\u52A8\u81F3\u4F60\u7684\u4E0A\u5BB6\u6216\u4E0B\u5BB6`).forResult();
      if (!result.bool) {
        return;
      }
      const result2 = await target.chooseControl("\u4E0A\u5BB6", "\u4E0B\u5BB6").set("prompt", `\u9009\u62E9\u79FB\u52A8\u81F3${get.translation(player)}\u7684\u4E0A\u5BB6\u6216\u4E0B\u5BB6`).set("ai", () => ["\u4E0A\u5BB6", "\u4E0B\u5BB6"].randomGet()).forResult();
      const point = result2.index === 1 ? player.getNext() : player;
      if (target === point.getPrevious()) {
        return;
      }
      game.broadcastAll(
        (target1, target2) => {
          game.swapSeat(target1, target2, null, true);
        },
        target,
        point
      );
      player.insertPhase();
    },
    derivation: ["gongxin", "rebotu", "sbduojing"]
  },
  //龙大宝
  dragpojun: {
    audio: "repojun",
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player) {
      return event.card.name === "sha" && event.target.hp > 0 && event.target.countCards("he") > 0;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const num = Math.min(trigger.target.hp, trigger.target.countCards("he"));
      event.result = await player.choosePlayerCard(trigger.target, "he", [1, num], get.prompt(event.skill, trigger.target), "allowChooseAll").set("ai", (button) => {
        if (!_status.event.goon) {
          return 0;
        }
        const val = get.value(button.link);
        if (button.link === _status.event.target.getEquip(2)) {
          return 2 * (val + 3);
        }
        return val;
      }).set("goon", get.attitude(player, trigger.target) <= 0).set("forceAuto", true).setHiddenSkill(event.skill).forResult();
      event.result.targets = [trigger.target];
    },
    async content(event, trigger, player) {
      const target = trigger.target;
      await player.viewCards(`${get.translation(target)}\u7684\u201C\u7834\u519B\u201D\u724C`, event.cards);
      target.addSkill("repojun2");
      const next = target.addToExpansion("giveAuto", event.cards, target);
      next.gaintag.add("repojun2");
      await next;
      if (event.cards.some((card) => get.type2(card) === "equip")) {
        const result = await player.chooseButton(["\u9009\u62E9\u4E00\u5F20\u724C\u7F6E\u5165\u5F03\u724C\u5806", event.cards.filter((card) => get.type(card) === "equip")], true).set("ai", (button) => get.value(button.link, _status.event.getTrigger().target)).forResult();
        if (result.bool) {
          await target.loseToDiscardpile(result.links);
        }
      }
      if (event.cards.some((card) => get.type2(card) === "trick")) {
        await player.draw();
      }
    },
    ai: {
      unequip_ai: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (get.attitude(player, arg.target) > 0) {
          return false;
        }
        if (tag === "directHit_ai") {
          return arg.target.hp >= Math.max(1, arg.target.countCards("h") - 1);
        }
        if (arg && arg.name === "sha" && arg.target.getEquip(2)) {
          return true;
        }
        return false;
      }
    },
    group: "repojun3"
  },
  //龙陆逊
  dragqianxun: {
    trigger: { player: "phaseJudgeBegin" },
    filter(event, player) {
      return player.countCards("h") > 1;
    },
    enable: "phaseUse",
    selectCard: 2,
    filterCard: true,
    prompt: "\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u5E76\u6478\u4E00\u5F20\u724C",
    check(card) {
      return 4 - get.value(card);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard("h", 2, get.prompt(event.skill), "\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u5E76\u5F03\u7F6E\u5224\u5B9A\u533A\u91CC\u7684\u4E00\u5F20\u724C").set("ai", (card) => {
        if (_status.event.goon) {
          return 6 - get.value(card);
        }
        return 0;
      }).set(
        "goon",
        (() => {
          if (player.hasSkillTag("rejudge") && player.countCards("j") < 2) {
            return false;
          }
          return player.hasCard((card) => {
            if (get.tag(card, "damage") && get.damageEffect(player, player, get.player(), get.natureList(card)) >= 0) {
              return false;
            }
            const cardx = { name: card.viewAs || card.name, cards: [card] };
            return get.effect(player, cardx, player, player) < 0;
          }, "j");
        })()
      ).set("chooseonly", true).forResult();
    },
    async content(event, trigger, player) {
      if ((trigger == null ? void 0 : trigger.name) === "phaseJudge") {
        await player.discard(event.cards);
        await player.discardPlayerCard(player, "j", true);
      } else {
        await player.draw();
      }
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          if (player.countCards("h") > player.getHandcardLimit()) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  draglianying: {
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    frequent: true,
    filter(event, player) {
      var _a;
      if (player.countCards("h")) {
        return false;
      }
      const skills2 = player.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        if (!info || info.charlotte || get.skillInfoTranslation(skill, player).length === 0) {
          return false;
        }
        return true;
      });
      const evtx = event.getParent("useSkill", true);
      if (evtx && skills2.includes(evtx.skill)) {
        return false;
      }
      if (skills2.some((skill) => event.getParent(skill, true, true))) {
        return false;
      }
      const evt = event.getl(player);
      return (evt == null ? void 0 : evt.player) === player && ((_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.length) > 0;
    },
    async content(event, trigger, player) {
      var _a;
      await player.draw(2);
      const result = await player.chooseToDiscard([1, 2], "\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u82E5\u5F03\u7F6E\u4E24\u5F20\u724C\u5219\u4EE4\u4E00\u79CD\u724C\u540D\u7684\u724C\u5BF9\u4F60\u65E0\u6548", "he", true).forResult();
      if (((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) > 1) {
        player.addTempSkill("draglianying_effect", { player: "phaseBegin" });
        const list = get.inpileVCardList((info) => !player.getStorage("draglianying_effect").includes(info[2]) && !info[3]);
        if (!list.length) {
          return;
        }
        const result2 = await player.chooseButton(["\u4EE4\u4E00\u79CD\u724C\u540D\u5BF9\u4F60\u65E0\u6548", [list, "vcard"]], true).set("ai", (button) => {
          const player2 = get.player();
          return -get.effect(player2, { name: button.link[2] }, player2, player2);
        }).forResult();
        if (!result2.bool) {
          return;
        }
        player.markAuto("draglianying_effect", result2.links[0][2]);
      }
    },
    ai: {
      threaten: 0.8,
      effect: {
        player_use(card, player, target) {
          if (player.countCards("h") === 1) {
            return [1, 0.8];
          }
        },
        target(card, player, target) {
          if (get.tag(card, "loseCard") && target.countCards("h") === 1) {
            return 0.5;
          }
        }
      },
      noh: true,
      freeSha: true,
      freeShan: true,
      skillTagFilter(player, tag) {
        if (player.countCards("h") !== 1) {
          return false;
        }
      }
    },
    subSkill: {
      effect: {
        trigger: {
          target: "useCardToBefore"
        },
        forced: true,
        onremove: true,
        charlotte: true,
        mark: true,
        intro: {
          content(storage, player) {
            if (!(storage == null ? void 0 : storage.length)) {
              return "\u65E0\u6548\u679C";
            }
            return `\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u524D\uFF0C${storage.map((i) => get.translation(i)).join("\u3001")}\u5BF9\u4F60\u65E0\u6548`;
          }
        },
        filter(event, player) {
          return player.getStorage("draglianying_effect").includes(event.card.name);
        },
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (target.getStorage("draglianying_effect").includes(card.name)) {
                return "zeroplayertarget";
              }
            }
          }
        }
      }
    }
  },
  //申耽申仪
  draglianxiang: {
    trigger: { target: "useCardToTarget" },
    filter(event, player) {
      return event.player !== player && player.countCards("he");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard("he", get.prompt2(event.skill)).set("ai", (card) => {
        const player2 = get.player();
        const targets = game.filterPlayer((current) => {
          if (get.attitude(player2, current) <= 0) {
            return false;
          }
          const count = (c) => (c === player2 ? -1 : 0) + c.countCards("h");
          return !game.hasPlayer((currentx) => count(currentx) > count(current));
        });
        if (targets.length) {
          return 7 - get.value(card);
        }
        return 0;
      }).set("chooseonly", true).forResult();
    },
    async content(event, trigger, player) {
      await player.discard(event.cards);
      const targets = game.filterPlayer((current) => current.isMaxHandcard());
      if (!targets.length) {
        return;
      }
      let target = targets[0];
      if (targets.length > 1) {
        const result = await player.chooseTarget("\u4EE4\u573A\u4E0A\u624B\u724C\u6570\u6700\u591A\u7684\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C", true, (card, player2, target2) => target2.isMaxHandcard()).set("ai", (target2) => get.attitude(get.player(), target2)).forResult();
        if (result.bool) {
          target = result.targets[0];
        }
      }
      player.line(target, "green");
      await target.draw();
    }
  },
  dragpingmeng: {
    trigger: {
      player: ["loseAfter", "useCard"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    frequent: true,
    filter(event, player) {
      var _a;
      if (player.countCards("h") >= player.maxHp) {
        return false;
      }
      if (event.name === "useCard") {
        return event.card.name === "sha";
      }
      if (player.countCards("h")) {
        return false;
      }
      const evt = event.getl(player);
      return (evt == null ? void 0 : evt.player) === player && ((_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.length) > 0;
    },
    async content(event, trigger, player) {
      const list = lib.group.slice().remove(player.group);
      const result = await player.chooseControl(list).set("prompt", "\u5E73\u5B5F\uFF1A\u8BF7\u9009\u62E9\u8981\u53D8\u66F4\u4E3A\u7684\u52BF\u529B").set("ai", () => _status.event.choice).set("choice", list.randomGet()).forResult();
      await player.changeGroup(result.control);
      if (player.countCards("h") < player.maxHp) {
        await player.drawTo(player.maxHp);
      }
      player.addTempSkill("dragpingmeng_effect");
    },
    subSkill: {
      effect: {
        trigger: {
          global: "phaseJieshuBegin"
        },
        direct: true,
        charlotte: true,
        async content(event, trigger, player) {
          const card = get.autoViewAs({ name: "sha", isCard: true });
          if (player.hasUseTarget(card)) {
            await player.chooseUseTarget(card);
          }
        }
      }
    },
    ai: {
      threaten: 0.8,
      effect: {
        player_use(card, player, target) {
          if (player.countCards("h") === 1) {
            return [1, 0.8];
          }
        },
        target(card, player, target) {
          if (get.tag(card, "loseCard") && target.countCards("h") === 1) {
            return 0.5;
          }
        }
      },
      noh: true,
      skillTagFilter(player, tag) {
        if (tag === "noh") {
          if (player.countCards("h") !== 1) {
            return false;
          }
        }
      }
    }
  },
  dragpanfeng: {
    trigger: {
      player: ["loseAfter", "useCard"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    frequent: true,
    filter(event, player) {
      var _a;
      if (player.countCards("h") >= player.maxHp) {
        return false;
      }
      if (event.name === "useCard") {
        return event.card.name === "sha";
      }
      if (player.countCards("h")) {
        return false;
      }
      const evt = event.getl(player);
      return (evt == null ? void 0 : evt.player) === player && ((_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.length) > 0;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const list = lib.group.slice().remove(player.group);
      let targetGroup = (_b = (_a = game.findPlayer((current) => {
        if (current.group === player.group) {
          return false;
        }
        return !game.hasPlayer((currentx) => {
          if (currentx.group === player.group) {
            return false;
          }
          return get.damageEffect(currentx, player, player) > get.damageEffect(current, player, player);
        });
      })) == null ? void 0 : _a[0]) == null ? void 0 : _b.group;
      if (!list.includes(targetGroup)) {
        targetGroup = list.randomGet();
      }
      const result = await player.chooseControl(list).set("prompt", "\u53DB\u5C01\uFF1A\u8BF7\u9009\u62E9\u8981\u53D8\u66F4\u4E3A\u7684\u52BF\u529B").set("ai", () => _status.event.choice).set("choice", targetGroup).forResult();
      await player.changeGroup(result.control);
      if (player.countCards("h") < player.maxHp) {
        await player.drawTo(player.maxHp);
      }
      const targets = game.filterPlayer((cur) => cur.group === player.group);
      if (!targets.length) {
        return;
      }
      if (targets.length === 1) {
        const target = targets[0];
        player.line(target, "green");
        await target.damage(player);
        return;
      }
      const result2 = await player.chooseTarget("\u5BF9\u4E00\u540D\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", true, (card, player2, target) => target.group === player2.group).set("ai", (target) => get.damageEffect(target, get.player(), get.player())).forResult();
      if (result2.bool) {
        const target = result2.targets[0];
        player.line(target, "green");
        await target.damage(player);
      }
    },
    ai: {
      threaten: 0.8,
      effect: {
        player_use(card, player, target) {
          if (player.countCards("h") === 1) {
            return [1, 0.8];
          }
        },
        target(card, player, target) {
          if (get.tag(card, "loseCard") && target.countCards("h") === 1) {
            return 0.5;
          }
        }
      },
      noh: true,
      skillTagFilter(player, tag) {
        if (tag === "noh") {
          if (player.countCards("h") !== 1) {
            return false;
          }
        }
      }
    }
  },
  //龙廖化
  dragzhawang: {
    trigger: { player: "phaseBegin" },
    async cost(event, trigger, player) {
      const result = await player.chooseControl("\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "\u80CC\u6C34\uFF01", "cancel2").set("prompt", get.prompt(event.skill)).set("choiceList", ["\u672C\u56DE\u5408\u83B7\u5F97\u3016\u8BC8\u964D\u3017", "\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u5C06\u672C\u56DE\u5408\u7684\u51C6\u5907\u9636\u6BB5\u548C\u7ED3\u675F\u9636\u6BB5\u6539\u4E3A\u6478\u724C\u9636\u6BB5", "\u80CC\u6C34\uFF01\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650"]).set("ai", () => {
        const player2 = get.player();
        if (player2.maxHp > 4) {
          return "\u80CC\u6C34\uFF01";
        }
        if (player2.hasSkill("dragxigui") || player2.hp > 1) {
          return "\u9009\u9879\u4E8C";
        }
        return "cancel2";
      }).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        cost_data: result.index
      };
    },
    async content(event, trigger, player) {
      const index = event.cost_data;
      if (index !== 1) {
        await player.addTempSkills(["zhaxiang"]);
      }
      if (index !== 0) {
        await player.loseHp();
        player.addTempSkill("dragzhawang_draw");
      }
      if (index === 2) {
        await player.loseMaxHp();
      }
    },
    derivation: "zhaxiang",
    subSkill: {
      draw: {
        trigger: {
          player: "phaseChange"
        },
        direct: true,
        charlotte: true,
        filter(event, player) {
          return ["phaseZhunbei", "phaseJieshu"].some((key) => event.phaseList[event.num].indexOf(key) !== -1);
        },
        async content(event, trigger, player) {
          trigger.phaseList[trigger.num] = `phaseDraw|${event.name}`;
        }
      }
    }
  },
  dragxigui: {
    trigger: {
      global: "roundEnd",
      player: "dying"
    },
    check(event, player) {
      return event.name === "dying";
    },
    limited: true,
    filter(event, player) {
      return event.name !== "dying" || event.player.hp <= 0;
    },
    skillAnimation: true,
    animationColor: "fire",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recoverTo(player.maxHp);
      const next = game.createEvent("xiguiContent", false);
      next.player = player;
      next.setContent(() => {
        player.when({ global: "roundEnd" }).step(async (event2, trigger2, player2) => {
          await player2.changeSkills(["tydangxian"], ["dragzhawang"]);
        });
      });
      if (trigger.name !== "dying") {
        event.next.remove(next);
        trigger.next.push(next);
      }
    },
    derivation: ["tydangxian"]
  },
  //龙周仓
  dragzhongyong: {
    audio: "mobilezhongyong",
    trigger: {
      global: "useCardToTarget"
    },
    filter(event, player) {
      var _a;
      if (event.target.group !== player.group || ((_a = event.targets) == null ? void 0 : _a.includes(player))) {
        return false;
      }
      if (event.player === event.target) {
        return false;
      }
      if (!["trick", "basic"].includes(get.type2(event.card))) {
        return false;
      }
      return lib.filter.targetEnabled(event.card, event.player, player);
    },
    check(event, player) {
      const type = get.type2(event.card);
      if (get.tag(event.card, "damage") && player.hp <= (type === "trick" ? 2 : 1)) {
        return false;
      }
      if (type === "trick" && player.hp <= 1) {
        return false;
      }
      return get.effect(event.target, event.card, event.player, player) <= get.effect(player, event.card, event.player, player) + 1;
    },
    usable(skill, player) {
      return 1 + player.getDamagedHp();
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const target = trigger.target;
      const type = get.type2(trigger.card);
      const evt = trigger.getParent();
      evt.triggeredTargets2.remove(target);
      evt.targets.remove(target);
      evt.targets.push(player);
      if (type === "basic") {
        await target.draw();
      } else {
        await player.loseHp();
      }
    }
  },
  //龙关银屏
  dragxueji: {
    audio: "xueji",
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    selectTarget() {
      const player = _status.event.player;
      return [1, Math.max(1, player.getDamagedHp())];
    },
    multiline: true,
    line: "fire",
    async content(event, trigger, player) {
      await event.target.damage("fire", "nocard");
    },
    ai: {
      damage: true,
      fireAttack: true,
      threaten: 1.5,
      order: 7,
      result: {
        target(player, target) {
          return get.damageEffect(target, player, target, "fire");
        }
      }
    }
  },
  draghuxiao: {
    audio: "huxiao",
    trigger: { source: "damageSource" },
    forced: true,
    filter(event, player) {
      if (!event.player.isIn()) {
        return false;
      }
      return event.hasNature("fire") && !player.hasHistory("sourceDamage", (evt) => evt.hasNature("fire") && evt !== event, event);
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw();
      player.addTempSkill("draghuxiao_effect");
      player.markAuto("draghuxiao_effect", trigger.player);
    },
    subSkill: {
      effect: {
        onremove: true,
        mark: true,
        intro: {
          content: "players"
        },
        mod: {
          cardUsableTarget(card, player, target) {
            if (player.getStorage("draghuxiao_effect").includes(target)) {
              return true;
            }
          }
        }
      }
    }
  },
  //龙关平
  draglongyin: {
    audio: "relongyin",
    trigger: {
      global: "useCard"
    },
    filter(event, player) {
      if (event.card.name !== "sha" || !event.player.isPhaseUsing()) {
        return false;
      }
      if (get.color(event.card) !== "red") {
        return false;
      }
      return true;
    },
    usable: 1,
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      const result = (await player.draw().forResult()).cards;
      if (!result) {
        return;
      }
      await player.showCards(result, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u9F99\u541F\u3011`);
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        const stat = trigger.player.getStat().card;
        const name = trigger.card.name;
        if (typeof stat[name] === "number") {
          stat[name]--;
        }
      }
      if (get.color(result[0]) === get.color(trigger.card)) {
        trigger.effectCount++;
      }
    }
  },
  dragjiezhong: {
    audio: "jiezhong",
    trigger: {
      global: "phaseZhunbeiBegin"
    },
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    check(event, player) {
      if (event.player === player) {
        return !game.hasPlayer((current) => get.attitude(player, current) >= 0 && current !== player);
      }
      return get.attitude(player, event.player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await trigger.player.draw(player.hp);
      if (trigger.player !== player) {
        player.when({ global: "roundStart" }).step(async () => {
          player.restoreSkill("dragjiezhong");
        });
      }
    }
  },
  //龙关索
  dragqianfu: {
    enable: "chooseToUse",
    filter(event, player) {
      if (event.type === "wuxie") {
        return false;
      }
      return get.inpileVCardList((info) => get.type(info[2]) === "basic").some((card) => event.filterCard({ name: card[2], nature: card[3] }, player, event));
    },
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => get.type(info[2]) === "basic").filter((card) => event.filterCard({ name: card[2], nature: card[3] }, player, event));
        return ui.create.dialog("\u6434\u8299", [list, "vcard"], "hidden");
      },
      check(button) {
        const event = get.event().getParent();
        if (event.type !== "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
      },
      prompt(links) {
        return `\u89C6\u4E3A\u4F7F\u7528${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u5E76\u6478\u4E09\u5F20\u724C`;
      },
      backup(links, player) {
        return {
          selectCard: -1,
          filterCard: () => false,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true,
            storage: {
              dragqianfu: true
            }
          },
          async precontent(event, trigger, player2) {
            player2.logSkill("dragqianfu");
            player2.addTempSkill("dragqianfu_effect");
          }
        };
      }
    },
    hiddenCard(player, name) {
      if (player.getStat("skill").dragqianfu) {
        return false;
      }
      return get.type(name) === "basic" && lib.inpile.includes(name);
    },
    ai: {
      order: 10,
      respondShan: true,
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        return get.info("dragqianfu").hiddenCard(player, tag.slice("respond".length).toLowerCase());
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
      effect: {
        charlotte: true,
        trigger: {
          player: ["useCardToPlayer", "useCardAfter"]
        },
        filter(event, player, name) {
          var _a, _b;
          if (!((_b = (_a = event == null ? void 0 : event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.dragqianfu)) {
            return false;
          }
          return name === "useCardAfter" || event.target.hasSex("female");
        },
        forced: true,
        direct: true,
        async content(event, trigger, player) {
          if (event.triggername === "useCardAfter") {
            await player.draw(3);
          } else {
            await trigger.target.gainMaxHp();
          }
        }
      }
    }
  },
  dragchengyuan: {
    trigger: {
      global: "dying"
    },
    check(event, player) {
      if (get.attitude(player, event.player) < 4) {
        return false;
      }
      if (event.player === player || event.player === get.zhu(player)) {
        return true;
      }
      return !player.hasUnknown();
    },
    limited: true,
    filter(event, player) {
      if (event.player !== player && !event.player.hasSex("female")) {
        return false;
      }
      return event.player.hp <= 0;
    },
    skillAnimation: true,
    animationColor: "fire",
    logTarget: "player",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await trigger.player.recoverTo(trigger.player.maxHp);
    }
  },
  dragyuxian: {
    dutySkill: true,
    derivation: ["dragyinglong", "dragxiefang"],
    group: ["dragyuxian_phase", "dragyuxian_achieve", "dragyuxian_fail"],
    subSkill: {
      phase: {
        trigger: {
          global: "phaseAfter"
        },
        prompt2: "\u6267\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408",
        filter(event, player) {
          if (player.hasSkill("dragyuxian_used")) {
            return false;
          }
          return game.hasGlobalHistory("changeHp", (evt) => evt.getParent().name === "recover" && [event.player, player].some((p) => p === evt.player));
        },
        async content(event, trigger, player) {
          player.addTempSkill("dragyuxian_used", "roundStart");
          player.insertPhase();
        }
      },
      used: {
        charlotte: true
      },
      achieve: {
        trigger: {
          player: "phaseZhunbeiBegin"
        },
        filter(event, player) {
          return player.actionHistory.filter((i) => i.isMe && !i.isSkipped).length >= 4;
        },
        forced: true,
        locked: false,
        skillAnimation: true,
        animationColor: "fire",
        async content(event, trigger, player) {
          player.awakenSkill("dragyuxian");
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          player.addSkills(["dragyinglong", "dragxiefang"]);
        }
      },
      fail: {
        trigger: {
          player: "dying"
        },
        forced: true,
        filter(event, player) {
          var _a;
          return (_a = event.source) == null ? void 0 : _a.hasSex("female");
        },
        locked: false,
        async content(event, trigger, player) {
          player.awakenSkill("dragyuxian");
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
        }
      }
    }
  },
  dragyinglong: {
    trigger: {
      global: "useCard"
    },
    filter(event, player) {
      return get.is.convertedCard(event.card) || get.is.virtualCard(event.card);
    },
    usable: 1,
    async cost(event, trigger, player) {
      const target = trigger.player;
      const result = await player.chooseControl("cancel2").set("prompt", get.prompt(event.skill, target)).set("choiceList", [`\u4EE4${get.translation(target)}\u672C\u56DE\u5408\u4F7F\u7528${get.translation(get.type2(trigger.card))}\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94`, `\u4EE4${get.translation(target)}\u672C\u56DE\u5408\u4F7F\u7528${get.translation(get.color(trigger.card))}\u724C\u65E0\u6B21\u6570\u9650\u5236`]).set("ai", () => {
        const player2 = get.player();
        const trigger2 = get.event().getTrigger();
        if (get.attitude(player2, trigger2.player) <= 0) {
          return "cancel2";
        }
        if (get.color(trigger2.card) === "none") {
          return "\u9009\u9879\u4E00";
        }
        return target.countCards("h") > Math.random() * 4 ? "\u9009\u9879\u4E8C" : "\u9009\u9879\u4E00";
      }).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        targets: [target],
        cost_data: result.control
      };
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const result = event.cost_data === "\u9009\u9879\u4E00" ? "dragyinglong_directHit" : "dragyinglong_unlimit";
      target.addTempSkill(result);
      target.markAuto(result, trigger.card);
    },
    subSkill: {
      directHit: {
        onremove: true,
        trigger: {
          player: "useCard"
        },
        filter(event, player) {
          return player.getStorage("dragyinglong_directHit").some((card) => get.type2(card) === get.type2(event.card));
        },
        marktext: "\u5A01",
        intro: {
          markcount: () => null,
          content(storage, player) {
            const list = player.getStorage("dragyinglong_directHit").map((card) => get.translation(get.type2(card))).toUniqued();
            if (list.length) {
              return `\u672C\u56DE\u5408\u4F7F\u7528${list.join("\u3001")}\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94`;
            }
            return "\u65E0\u6548\u679C";
          }
        },
        charlotte: true,
        forced: true,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            if (!player.getStorage("dragyinglong_directHit").some((card) => get.type2(card) === get.type2(arg.card))) {
              return false;
            }
          }
        }
      },
      unlimit: {
        onremove: true,
        marktext: "\u6B66",
        intro: {
          markcount: () => null,
          content(storage, player) {
            const list = player.getStorage("dragyinglong_unlimit").map((card) => get.translation(get.color(card))).toUniqued();
            if (list.length) {
              return `\u672C\u56DE\u5408\u4F7F\u7528${list.join("\u3001")}\u724C\u65E0\u6B21\u6570\u9650\u5236`;
            }
            return "\u65E0\u6548\u679C";
          }
        },
        charlotte: true,
        mod: {
          cardUsable(card, player) {
            const color = get.color(card);
            if (color === "unsure" || player.getStorage("dragyinglong_unlimit").some((cardx) => get.color(cardx) === color)) {
              return Infinity;
            }
          }
        }
      }
    }
  },
  dragxiefang: {
    locked: false,
    trigger: {
      player: "useCard2"
    },
    filter(event, player) {
      if (!["basic", "trick"].includes(get.type(event.card))) {
        return false;
      }
      if (!event.targets) {
        return false;
      }
      const info = get.info(event.card);
      if (info.allowMultiple === false) {
        return false;
      }
      if (event.targets && !info.multitarget && game.hasPlayer((current) => !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current))) {
        return true;
      }
      return false;
    },
    async cost(event, trigger, player) {
      const num = Math.max(
        1,
        game.countPlayer((current) => current.hasSex("female"))
      );
      event.result = await player.chooseTarget(
        get.prompt(event.skill),
        `\u4E3A${get.translation(trigger.card)}\u989D\u5916\u6307\u5B9A\u81F3\u591A${get.cnNumber(num)}\u4E2A\u76EE\u6807`,
        (card, player2, target) => {
          const { targets, card: cardx } = get.event();
          if (targets.includes(target)) {
            return false;
          }
          return lib.filter.targetEnabled2(cardx, player2, target) && lib.filter.targetInRange(cardx, player2, target);
        },
        [1, num]
      ).set("autodelay", true).set("ai", (target) => {
        const trigger2 = get.event().getTrigger();
        const player2 = get.player();
        return get.effect(target, trigger2.card, player2, player2);
      }).set("targets", trigger.targets).set("card", trigger.card).forResult();
    },
    async content(event, trigger, player) {
      trigger.targets.addArray(event.targets);
    },
    mod: {
      globalFrom(from, to, distance) {
        const num = Math.max(
          1,
          game.countPlayer((current) => current.hasSex("female"))
        );
        return distance - num;
      }
    }
  },
  //华雌
  dragshiyao: {
    global: "dragshiyao_global",
    subSkill: {
      global: {
        enable: "phaseUse",
        usable: 1,
        filterTarget(card, player, target) {
          return target.hasSkill("dragshiyao");
        },
        filter(event, player) {
          const num = game.countPlayer((current) => current.hasSkill("dragshiyao"));
          return num > 0;
        },
        selectTarget() {
          const num = game.countPlayer((current) => current.hasSkill("dragshiyao"));
          if (num > 1) {
            return 1;
          }
          return -1;
        },
        async content(event, trigger, player) {
          const target = event.target;
          await player.draw();
          const card = game.createCard("du", lib.suit.randomGet(), Math.ceil(Math.random() * 13));
          if (card) {
            await target.gain(card, "gain2");
          }
          const result = await player.judge((card2) => {
            if (get.color(card2) === "red") {
              return 2;
            }
            return 1;
          }).forResult();
          if (result.color === "red" && player.hasUseTarget({ name: "tao" })) {
            const next = player.chooseToUse();
            next.set("openskilldialog", "\u8BD5\u836F\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u505A\u3010\u6843\u3011\u4F7F\u7528\uFF1F");
            next.set("norestore", true);
            next.set("addCount", false);
            next.set("_backupevent", "dragshiyao_backup");
            next.set("custom", {
              add: {},
              replace: { window() {
              } }
            });
            next.backup("dragshiyao_backup");
          } else if (result.color === "black") {
            await target.loseMaxHp();
            const cardx = game.createCard("du", lib.suit.randomGet(), Math.ceil(Math.random() * 13));
            if (cardx) {
              await player.gain(cardx, "gain2");
            }
          }
        },
        ai: {
          order: 1,
          result: {
            player: 1
          }
        }
      },
      backup: {
        filterCard(card) {
          return get.itemtype(card) === "card" && get.color(card) === "red";
        },
        viewAs: {
          name: "tao"
        },
        position: "hes",
        selectCard: 1,
        check: (card) => 7 - get.value(card),
        popname: true
      }
    }
  },
  dragzuoyu: {
    trigger: {
      global: ["loseHpAfter", "recoverAfter"]
    },
    usable: 1,
    filter(event, player) {
      if (event.player === _status.currentPhase || event.player === player) {
        return false;
      }
      if (event.name === "recover") {
        return true;
      }
      if (!player.countCards("hes", "du") && !_status.connectMode) {
        return false;
      }
      if (!event.player.isIn()) {
        return false;
      }
      return ["sha", "guaguliaodu", "yidugongdu"].some((name) => {
        if (player.getStorage("dragduyi_used").includes(name)) {
          return false;
        }
        return player.canUse(get.autoViewAs({ name }, "unsure"), event.player, false);
      });
    },
    derivation: "dragduyi",
    direct: true,
    async content(event, trigger, player) {
      if (trigger.name === "recover") {
        const result = await player.chooseBool(get.prompt("dragzuoyu"), "\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650").forResult();
        if (result.bool) {
          player.logSkill(event.name);
          await player.gainMaxHp();
          return;
        }
      } else {
        const list = [];
        const target = trigger.player;
        for (const name of ["sha", "guaguliaodu", "yidugongdu"]) {
          if (player.getStorage("dragduyi_used").includes(name)) {
            continue;
          }
          if (player.canUse(get.autoViewAs({ name }, "unsure"), target, false)) {
            list.push([get.type(name), "", name]);
          }
        }
        if (list.length) {
          const result = await player.chooseButton([get.prompt("dragzuoyu", target), [list, "vcard"]]).set("ai", (button) => {
            const player2 = _status.event.player;
            return player2.getUseValue({
              name: button.link[2]
            });
          }).forResult();
          if (result.bool) {
            const card = { name: result.links[0][2] };
            game.broadcastAll((card2) => {
              lib.skill.dragduyi_backup.viewAs = card2;
            }, card);
            const next = player.chooseToUse();
            next.set("openskilldialog", `\u6BD2\u533B\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u3010\u6BD2\u3011\u5F53\u505A\u3010${get.translation(card)}\u3011\u5BF9${get.translation(target)}\u4F7F\u7528`);
            next.set("norestore", true);
            next.set("addCount", false);
            next.set("_backupevent", "dragduyi_backup");
            next.set("custom", {
              add: {},
              replace: { window() {
              } }
            });
            next.set("onlyTarget", target);
            next.backup("dragduyi_backup");
            const result2 = await next.forResult();
            if (result2.bool) {
              return;
            }
          }
        }
      }
      player.storage.counttrigger.dragzuoyu--;
    }
  },
  dragduyi: {
    enable: "chooseToUse",
    filter(event, player) {
      if (!player.countCards("hes", "du") && !_status.connectMode) {
        return false;
      }
      return ["sha", "guaguliaodu", "yidugongdu"].some((name) => {
        if (player.getStorage("dragduyi_used").includes(name)) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name }, "unsure"), player, event);
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        for (const name of ["sha", "guaguliaodu", "yidugongdu"]) {
          if (player.getStorage("dragduyi_used").includes(name)) {
            continue;
          }
          if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
            list.push([get.type(name), "", name]);
          }
        }
        return ui.create.dialog("\u6BD2\u533B", [list, "vcard"]);
      },
      check(button) {
        const player = _status.event.player;
        return player.getUseValue({
          name: button.link[2]
        });
      },
      backup(links, player) {
        const backup = get.copy(lib.skill["dragduyi_backup"]);
        backup.viewAs = { name: links[0][2] };
        return backup;
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u3010\u6BD2\u3011\u5F53\u505A\u3010${get.translation(links[0][2])}\u3011\u4F7F\u7528`;
      }
    },
    hiddenCard(player, name) {
      if (!["sha", "guaguliaodu", "yidugongdu"].includes(name)) {
        return false;
      }
      if (player.getStorage("dragduyi_used").includes(name)) {
        return false;
      }
      return player.countCards("hes", "du");
    },
    ai: {
      respondSha: true,
      skillTagFilter(player) {
        if (player.getStorage("dragduyi_used").includes("sha")) {
          return false;
        }
        if (!player.countCards("hes", "du")) {
          return false;
        }
      },
      order: 1,
      result: { player: 1 }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      backup: {
        filterCard: (card) => get.itemtype(card) === "card" && get.name(card) === "du",
        popname: true,
        check(card) {
          return 8 - get.value(card);
        },
        filterTarget(card, player, target) {
          const targetx = get.event().onlyTarget;
          if (targetx && targetx !== target) {
            return false;
          }
          return lib.filter.filterTarget.apply(this, arguments);
        },
        position: "hes",
        async precontent(event, trigger, player) {
          const evt = event.getParent("chooseToUse", null, true);
          if (evt == null ? void 0 : evt.onlyTarget) {
            player.logSkill("dragzuoyu", [evt.onlyTarget]);
          }
        },
        onuse(event, player) {
          player.addTempSkill("dragduyi_used");
          player.markAuto("dragduyi_used", event.card.name);
        }
      }
    }
  },
  dragjuliao: {
    trigger: {
      player: "loseHpBegin",
      global: "useCardToTargeted"
    },
    forced: true,
    filter(event, player) {
      if (event.name === "loseHp") {
        return event.type === "du";
      }
      if (event.player !== player || event.target === player) {
        return false;
      }
      return get.is.convertedCard(event.card);
    },
    logTarget(event, player) {
      return event[event.name === "loseHp" ? "player" : "target"];
    },
    async content(event, trigger, player) {
      if (trigger.name === "loseHp") {
        trigger.cancel();
      } else {
        const target = trigger.target;
        const bool = target.maxHp > 1 && get.effect(target, trigger.card, player, target) <= -7;
        const result = await target.chooseBool(`\u62D2\u7597\uFF1A\u662F\u5426\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4EE4\u3010${get.translation(trigger.card)}\u3011\u5BF9\u4F60\u65E0\u6548\uFF1F`).set("choice", bool).forResult();
        if (result.bool) {
          await target.loseMaxHp();
          trigger.getParent().excluded.add(target);
        }
      }
    },
    ai: {
      nodu: true
    }
  }
};
var offline_guansuo_default = skills;
export {
  offline_guansuo_default as default
};
