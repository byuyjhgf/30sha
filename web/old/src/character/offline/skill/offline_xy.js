import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //徐兖纵横
  //吕布
  xy_xiaoxi: {
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "phaseDrawBegin1"]
    },
    filter(event, player) {
      if (event.name === "phaseDraw") {
        return !event.numFixed;
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    forced: true,
    locked: false,
    onremove: true,
    async content(event, trigger, player) {
      if (trigger.name === "phaseDraw") {
        trigger.num = player.countMark(event.name);
        trigger.numFixed = true;
        player.removeMark(event.name, 1);
      } else {
        player.addMark(event.name, 7);
      }
    },
    marktext: "\u52BF",
    intro: {
      name: "\u52BF",
      content: "mark"
    }
  },
  xy_fenqi: {
    enable: "phaseUse",
    filter(event, player) {
      return !player.hasSkill("xy_fenqi_used") && player.hasMark("xy_xiaoxi");
    },
    manualConfirm: true,
    async content(event, trigger, player) {
      player.addTempSkill("xy_fenqi_used");
      player.removeMark("xy_xiaoxi", 1);
      const args = [
        ["diamond", 13],
        ["club", 12],
        ["heart", 2],
        ["spade", 1]
      ].randomGet();
      const card = game.createCard2("yiguzuoqi", ...args);
      if (!lib.inpile.includes("yiguzuoqi")) {
        game.broadcastAll(() => {
          lib.inpile.add("yiguzuoqi");
        });
      }
      await player.gain(card, "gain2");
    },
    subSkill: {
      used: {
        charlotte: true
      }
    },
    ai: {
      combo: "xy_xiaoxi",
      order: 11,
      result: {
        player(player) {
          const cards = player.getCards("hs", (card) => {
            if (get.name(card) !== "sha") {
              return false;
            }
            return player.hasValueTarget(card, false);
          });
          if (cards.length >= player.getCardUsable("sha", true)) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  yiguzuoqi_effect: {
    trigger: {
      player: "useCard"
    },
    charlotte: true,
    forced: true,
    popup: false,
    async content(event, trigger, player) {
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        const stat = player.getStat().card;
        const name = trigger.card.name;
        if (typeof stat[name] === "number" && stat[name] > 0) {
          stat[name]--;
        }
      }
    },
    mod: {
      cardUsable: () => Infinity,
      targetInRange: () => true
    }
  },
  //张邈
  xy_mouni: {
    audio: "mouni",
    trigger: {
      player: "phaseBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && current.countCards("h"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return player2 !== target && target.countCards("h");
      }).set("ai", (target) => {
        const player2 = get.player();
        return -get.attitude(player2, target) * target.countCards("h") / Math.max(1, target.getHp());
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const { cards } = await target.showHandcards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u8C0B\u9006\u3011`).forResult();
      const shas = cards.filter((card) => get.name(card) === "sha");
      const list = [];
      while (shas.length) {
        const card = shas.find((card2) => player.canUse(card2, target, false));
        if (!card) {
          break;
        }
        shas.remove(card);
        const next = player.useCard(card, target, false);
        list.push(next);
        await next;
        if (game.getGlobalHistory("everything", (evt) => {
          var _a;
          if (evt.name !== "dying" || evt.player !== target) {
            return false;
          }
          return ((_a = evt.reason) == null ? void 0 : _a.getParent(2)) === next;
        }).length) {
          break;
        }
      }
      if (list.length && list.every((evt) => !player.hasHistory("sourceDamage", (evtx) => evtx.getParent(2) === evt))) {
        const evt = event.getParent("phase", true);
        if (evt) {
          game.log(player, "\u7ED3\u675F\u4E86\u56DE\u5408");
          evt.num = evt.phaseList.length;
          evt.goto(11);
        }
      }
    }
  },
  xy_zongfan: {
    audio: "zongfan",
    juexingji: true,
    skillAnimation: true,
    animationColor: "metal",
    derivation: "xy_zhangu",
    trigger: {
      player: "phaseEnd"
    },
    filter(event, player) {
      if (!player.hasHistory("useSkill", (evt) => evt.skill === "xy_mouni")) {
        return false;
      }
      return game.hasGlobalHistory("everything", (evt) => evt.name === "dying");
    },
    forced: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      let num = 0;
      if (player.countCards("he")) {
        const result = await player.chooseCardTarget({
          prompt: "\u7EB5\u53CD",
          prompt2: "\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u589E\u52A0\u7B49\u91CF\u4F53\u529B\u4E0A\u9650\u5E76\u6062\u590D\u7B49\u91CF\u4F53\u529B",
          forced: true,
          filterCard: true,
          selectCard: [1, Infinity],
          allowChooseAll: true,
          position: "he",
          filterTarget: lib.filter.notMe,
          ai1(card) {
            return 1;
          },
          ai2(target) {
            const player2 = get.player();
            return get.attitude(player2, target);
          }
        }).forResult();
        if (result.bool) {
          await player.give(result.cards, result.targets[0]);
          num = result.cards.length;
        }
      }
      if (num > 0) {
        await player.gainMaxHp(num);
      }
      await player.removeSkills("xy_mouni");
      if (num > 0) {
        await player.recover(num);
      }
      await player.addSkills("xy_zhangu");
    },
    ai: {
      combo: "xy_mouni"
    }
  },
  xy_zhangu: {
    audio: "zhangu",
    trigger: {
      player: "phaseBegin"
    },
    filter(event, player) {
      if (player.maxHp <= 1) {
        return false;
      }
      return ["h", "e"].some((pos) => !player.countCards(pos));
    },
    forced: true,
    async content(event, trigger, player) {
      await player.loseMaxHp();
      await player.draw(2);
    }
  },
  //曹嵩
  xy_lilu: {
    audio: "cslilu",
    trigger: {
      player: "phaseDrawBegin1"
    },
    filter(event, player) {
      return !event.numFixed;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt2(event.skill), [0, Infinity], "allowChooseAll", "he").set("ai", (card) => {
        const player2 = get.player();
        if (player2.countCards("h") > Math.min(5, player2.maxHp)) {
          return 0;
        }
        return 4 - get.value(card);
      }).set("chooseonly", true).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      trigger.changeToZero();
      if ((_a = event.cards) == null ? void 0 : _a.length) {
        await player.modedDiscard(event.cards);
      }
      const num = Math.min(5, player.maxHp);
      if (player.countCards("h") < num) {
        await player.drawTo(num);
      }
      if (!player.countCards("h")) {
        return;
      }
      let str = "\u5C06\u81F3\u5C11\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272";
      let numx = 0;
      let evts = player.getAllHistory("custom", (evt) => evt.skill === event.name);
      if (evts == null ? void 0 : evts.length) {
        numx = (_b = evts[evts.length - 1].num) != null ? _b : 0;
      }
      if (numx < player.countCards("h")) {
        str = `${str}\uFF0C${numx > 0 ? `\u82E5\u7ED9\u51FA\u7684\u724C\u6570\u5927\u4E8E${get.cnNumber(numx)}\u5F20\uFF0C\u4F60` : "\u7136\u540E"}\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B`;
      }
      const result = await player.chooseCardTarget({
        prompt: str,
        filterCard: true,
        filterTarget: lib.filter.notMe,
        selectCard: [1, Infinity],
        forced: true,
        ai1(card) {
          const { player: player2, goon } = get.event();
          if (ui.selected.cards.length < goon) {
            if (get.tag(card, "damage") && game.hasPlayer((current) => {
              current !== player2 && get.attitude(player2, current) > 0 && !current.hasSkillTag("nogain") && !current.hasJudge("lebu") && current.hasValueTarget(card);
            })) {
              return 1;
            }
            return 1 / Math.max(0.1, get.value(card));
          }
          return 0;
        },
        ai2(target2) {
          return Math.sqrt(5 - Math.min(4, target2.countCards("h"))) * get.attitude(get.player(), target2);
        },
        goon: (() => {
          if (!game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain") && !current.hasJudge("lebu"))) {
            return 1;
          }
          if (num < player.countCards("h")) {
            return num + 1;
          }
          return 1;
        })(),
        allowChooseAll: true
      }).forResult();
      if (!result.bool) {
        return;
      }
      const {
        cards,
        targets: [target]
      } = result;
      await player.give(cards, target);
      if (cards.length > numx) {
        await player.gainMaxHp();
        await player.recover();
      }
      player.getHistory("custom").push({
        skill: event.name,
        num: cards.length
      });
    }
  },
  xy_yizheng: {
    audio: "csyizheng",
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        if (target.isTurnedOver() || target.hasJudge("lebu")) {
          return 0;
        }
        return get.attitude(_status.event.player, target) * Math.max(0, target.countCards("h") - 2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const name = `${event.name}_effect`;
      player.markAuto(name, target);
      player.addTip(name, `\u7FCA\u6B63 ${get.translation(player.getStorage(name))}`);
      player.addTempSkill(name, { player: "phaseBegin" });
    },
    subSkill: {
      effect: {
        audio: "xy_yizheng",
        onremove(player, skill) {
          player.removeTip(skill);
          delete player.storage[skill];
        },
        charlotte: true,
        trigger: {
          global: ["recoverBegin", "damageBegin1"]
        },
        forced: true,
        logTarget(event) {
          return event.name === "damage" ? event.source : event.player;
        },
        filter(event, player) {
          const target = lib.skill.xy_yizheng_effect.logTarget(event);
          return player.getStorage("xy_yizheng_effect").includes(target);
        },
        async content(event, trigger, player) {
          await player.loseMaxHp();
          trigger.num++;
        }
      }
    }
  },
  //曹操
  xy_shengju: {
    forced: true,
    mod: {
      cardUsable(card, player, num) {
        if (get.name(card) === "sha") {
          return Math.min(
            5,
            game.countPlayer((current) => current.group === "wei")
          );
        }
      },
      attackRange(player, num) {
        return Math.min(
          5,
          game.countPlayer((current) => current.group === "wei")
        );
      }
    },
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.num = Math.min(
        5,
        game.countPlayer((current) => current.group === "wei")
      );
    }
  },
  xy_mintong: {
    trigger: { global: "useCardAfter" },
    usable: 1,
    check(event, player) {
      return get.effect(event.player, { name: "sha" }, player, player) > 0;
    },
    filter(event, player) {
      var _a;
      if (!get.is.damageCard(event.card) || ((_a = event.targets) == null ? void 0 : _a.length) !== 1) {
        return false;
      }
      if (event.targets[0].group !== "wei") {
        return false;
      }
      const card = get.autoViewAs({ name: "sha", isCard: true });
      return player.canUse(card, event.player, false);
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const sha = get.autoViewAs({ name: "sha", isCard: true });
      if (!player.canUse(sha, trigger.player, false)) {
        return;
      }
      player.useCard(sha, trigger.player, false);
    }
  },
  //程昱
  xy_liaofu: {
    enable: "phaseUse",
    trigger: { global: "useCard" },
    filterCard: (card, player, target) => {
      if (card.name !== "sha") {
        return false;
      }
      const cards = player.getExpansions("xy_liaofu");
      const natures = get.natureList(card);
      return cards.every((cardx) => {
        const list = get.natureList(cardx);
        return list.length !== natures.length || !natures.containsAll(...list);
      });
    },
    position: "he",
    selectCard: 1,
    lose: false,
    discard: false,
    marktext: "\u4F0F",
    intro: {
      mark(dialog, storage, player) {
        const cards = player.getExpansions("xy_liaofu");
        if (player.isUnderControl(true)) {
          dialog.addAuto(cards);
        } else {
          return `\u5171\u6709${get.cnNumber(cards.length)}\u5F20\u724C`;
        }
      },
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    filter(event, player) {
      if (event.name === "useCard") {
        if (player === _status.currentPhase || player === event.player || event.card.name !== "sha") {
          return false;
        }
        const natures = get.natureList(event.card);
        const cards = player.getExpansions("xy_liaofu");
        if (!cards.length) {
          return false;
        }
        return cards.some((cardx) => {
          const list = get.natureList(cardx);
          return list.length === natures.length && natures.containsAll(...list);
        });
      }
      return !player.hasSkill("xy_liaofu_used") && player.countCards("he", (card) => get.info("xy_liaofu").filterCard(card, player));
    },
    async cost(event, trigger, player) {
      const result = await player.chooseCardButton(`###${get.prompt(event.skill, trigger.player)}###\u5F03\u7F6E\u4E00\u5F20\u540C\u5C5E\u6027\u6740\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u540C\u5C5E\u6027\u4F24\u5BB3`, player.getExpansions(event.skill)).set("ai", (button) => {
        const player2 = get.player();
        const target = get.event().getTrigger().player;
        const natures = get.natureList(button.link).join(lib.natureSeparator);
        return get.damageEffect(target, player2, player2, natures);
      }).set("filterButton", (button) => {
        const event2 = get.event().getTrigger();
        const list = get.natureList(event2.card);
        const natures = get.natureList(button.link);
        return list.length === natures.length && list.containsAll(...natures);
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        event.result = {
          bool: true,
          targets: [trigger.player],
          cost_data: result.links
        };
      }
    },
    async content(event, trigger, player) {
      const { cards, name, cost_data } = event;
      if ((cost_data == null ? void 0 : cost_data.length) > 0) {
        await player.loseToDiscardpile(cost_data);
        await trigger.player.damage(1, get.natureList(cost_data[0]).join(lib.natureSeparator));
      } else {
        player.addTempSkill("xy_liaofu_used", { global: "phaseChange" });
        const next = player.addToExpansion(cards, player, "giveAuto");
        next.gaintag.add(name);
        await next;
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1,
        target: 1
      },
      fireAttack: true,
      skillTagFilter: (player, tag) => player.getExpansions("xy_liaofu").length > 0
    },
    subSkill: {
      used: {
        charlotte: true
      }
    }
  },
  xy_jinshou: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.getGlobalHistory("changeHp", (evt) => evt.player === player && evt.changedHp !== 0).length === 0;
    },
    check(event, player) {
      const cards = player.getCards("h");
      const num = cards.reduce((num2, card) => {
        if (get.name(card) === "tao") {
          return num2 += 2;
        }
        {
          return num2 += 1;
        }
      }, 0);
      return num < player.getHandcardLimit();
    },
    prompt2: "\u662F\u5426\u5F03\u7F6E\u6240\u6709\u624B\u724C\u5E76\u4E14\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u5BF9\u4F60\u4F7F\u7528\u5355\u76EE\u6807\u4F24\u5BB3\u724C",
    async content(event, trigger, player) {
      player.discard(player.getDiscardableCards(player, "h"));
      player.loseHp();
      player.addTempSkill("xy_jinshou_effect", { player: "phaseBegin" });
    },
    subSkill: {
      effect: {
        charlotte: true,
        mark: true,
        marktext: "\u70EC\u5B88",
        intro: { content: "\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u5BF9\u4F60\u4F7F\u7528\u5355\u76EE\u6807\u4F24\u5BB3\u724C" },
        mod: {
          targetEnabled(card, player, target) {
            if (get.info(card).selectTarget === 1 && get.is.damageCard(card)) {
              return false;
            }
          }
        }
      }
    }
  },
  //荀彧
  xy_jianzu: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target !== player && player.canCompare(target);
    },
    selectTarget: 1,
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer((curr) => player.canCompare(curr));
    },
    async content(event, trigger, player) {
      const result = await player.chooseToCompare(event.targets[0]).forResult();
      if (result.tie) {
        return;
      }
      const win = result.bool ? player : event.targets[0];
      if (!game.hasPlayer((curr) => win.inRange(curr))) {
        win.chat("\u624B\u77ED\u662F\u4F1A\u547C\u5438\u7684\u75DB");
        return;
      }
      const { targets } = await win.chooseTarget("\u8BF7\u9009\u62E9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3", true, 1).set("filterTarget", (card, player2, target) => {
        return player2.inRange(target);
      }).set("ai", (target) => {
        if (get.effect(target, { name: "damage" }, player, player) > 0) {
          return -get.attitude(player, target);
        }
      }).forResult();
      await targets[0].damage(win);
    },
    ai: {
      result: {
        player(player, target) {
          const list = player.getCards("h").map((card) => get.number(card));
          if (get.attitude(player, target) > 0) {
            return [1, 1];
          } else {
            let num = 0;
            for (const i of [7, 10, 13]) {
              if (Math.max(...list) >= i) {
                num++;
              }
            }
            if (num === 0) {
              return -10;
            }
            return [1, num];
          }
        },
        target(player, target) {
          const list = player.getCards("h").map((card) => get.number(card));
          if (get.attitude(player, target) > 0) {
            return [1, 1];
          } else {
            let num = 3;
            for (const i of [7, 10, 13]) {
              if (Math.max(...list) >= i) {
                num--;
              }
            }
            return [1, -num];
          }
        }
      }
    }
  },
  xy_dishou: {
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      var _a;
      if (!((_a = event.source) == null ? void 0 : _a.isIn())) {
        return false;
      }
      return event.source.countCards("h") !== event.source.getHp();
    },
    check(event, player) {
      if (get.attitude(player, event.source) > 0) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      const target = trigger.source;
      do {
        let result;
        const choiceList = ["\u5F03\u7F6E\u6240\u6709\u624B\u724C", "\u5931\u53BB1\u70B9\u4F53\u529B"];
        if (!target.countDiscardableCards(target, "h")) {
          result = { index: 1 };
        } else {
          result = await target.chooseControl().set("choiceList", choiceList).set("ai", () => 1).forResult();
        }
        if ((result == null ? void 0 : result.index) === 0) {
          await target.modedDiscard(target.getCards("h"));
        } else if ((result == null ? void 0 : result.index) === 1) {
          await target.loseHp();
        }
      } while (target.countCards("h") !== target.getHp() && target.isIn() && !game.hasGlobalHistory("everything", (evt) => evt.name === "dying" && evt.player === target && evt.reason.getParent() === event));
    },
    ai: {
      effect: {
        target: (card, player, target) => {
          var _a;
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -2];
          }
          if (((_a = card.cards) == null ? void 0 : _a.length) > 0) {
            return [1, -2];
          }
          if (get.tag(card, "damage") || card.name === "damage") {
            return [1, 10];
          }
        }
      }
    }
  },
  //陈宫
  xy_jizheng: {
    trigger: { player: "drawBegin" },
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((curr) => curr.hasUseTarget({ name: "sha", isCard: true }, false));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        const card = new lib.element.VCard({ name: "sha", isCard: true });
        return target.getUseValue(card, false) * get.attitude(player2, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      const target = event.targets[0];
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      await target.chooseUseTarget(card, false, true, "nodistance");
    }
  },
  //张闿
  xy_luejin: {
    trigger: {
      global: "phaseDrawEnd"
    },
    check(event, player) {
      return get.effect(event.player, { name: "sha", isCard: true }, player, player) > 0;
    },
    filter(event, player) {
      let num = 0;
      event.player.getHistory("gain", (evt) => {
        var _a, _b;
        if (((_a = evt.getParent()) == null ? void 0 : _a.name) !== "draw") {
          return false;
        }
        if (evt.getParent(event.name) !== event) {
          return false;
        }
        if (!((_b = evt == null ? void 0 : evt.cards) == null ? void 0 : _b.length)) {
          return false;
        }
        num += evt.cards.length;
      });
      return num > 2;
    },
    async content(event, trigger, player) {
      if (!player.canUse({ name: "sha", isCard: true }, trigger.player, false)) {
        return;
      }
      const next = player.useCard({ name: "sha", isCard: true }, trigger.player, false);
      await next;
      if (!trigger.player.hasHistory("damage", (evt) => evt.card === next.card)) {
        player.recover();
      }
    }
  }
};
var offline_xy_default = skills;
export {
  offline_xy_default as default
};
