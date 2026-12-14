import { lib, game, ui, get, ai, _status } from "noname";
import { PlayerGuozhan } from "../../patch/player.js";
import { broadcastAll } from "../../patch/game.js";
var normal_default = {
  // gz_caocao
  gz_jianxiong: {
    audio: "jianxiong",
    trigger: {
      player: "damageEnd"
    },
    /**
     * @param {GameEvent} event
     * @param {GameEvent} trigger
     * @param {PlayerGuozhan} player
     */
    async cost(event, trigger, player) {
      let list = ["\u6478\u724C"];
      if (get.itemtype(trigger.cards) == "cards" && trigger.cards.filterInD().length) {
        list.push("\u62FF\u724C");
      }
      list.push("cancel2");
      const { control } = await player.chooseControl(list).set("prompt", get.prompt2("rejianxiong_old")).set("ai", () => {
        const player2 = get.event().player, trigger2 = get.event().getTrigger();
        const cards = trigger2.cards ? trigger2.cards.filterInD() : [];
        if (get.event().controls.includes("\u62FF\u724C")) {
          if (cards.reduce((sum, card) => {
            return sum + (card.name == "du" ? -1 : 1);
          }, 0) > 1 || player2.getUseValue(cards[0]) > 6) {
            return "\u62FF\u724C";
          }
        }
        return "\u6478\u724C";
      }).forResult();
      event.result = { bool: control != "cancel2", cost_data: { result: control } };
    },
    /**
     * @param {GameEvent} event
     * @param {GameEvent} trigger
     * @param {PlayerGuozhan} player
     */
    async content(event, trigger, player) {
      if (event.cost_data.result == "\u6478\u724C") {
        await player.draw();
      } else {
        await player.gain(trigger.cards.filterInD(), "gain2");
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1];
          }
          if (get.tag(card, "damage") && player != target) {
            return [1, 0.6];
          }
        }
      }
    }
  },
  // gz_xiahoudun
  gz_ganglie: {
    audio: "ganglie",
    // TODO: 改成独立的配音
    trigger: {
      player: "damageEnd"
    },
    /**
     * @param {GameEvent} event
     * @param {PlayerGuozhan} _player
     * @returns {boolean}
     */
    filter(event, _player) {
      return event.source != void 0 && event.num > 0;
    },
    /**
     * @param {GameEvent} event
     * @param {PlayerGuozhan} player
     * @returns {boolean}
     */
    check(event, player) {
      return get.attitude(player, event.source) <= 0;
    },
    logTarget: "source",
    preHidden: true,
    /**
     * @param {GameEvent} event
     * @param {GameEvent} trigger
     * @param {PlayerGuozhan} player
     */
    async content(event, trigger, player) {
      const result = await player.judge((card) => get.color(card) == "red" ? 1 : 0).forResult();
      switch (result.color) {
        case "black":
          if (trigger.source.countCards("he")) {
            player.discardPlayerCard(trigger.source, "he", true);
          }
          break;
        case "red":
          if (trigger.source.isIn()) {
            trigger.source.damage();
          }
          break;
        default:
          break;
      }
    },
    ai: {
      maixie_defend: true,
      expose: 0.4
    }
  },
  // gz_zhangliao
  gz_tuxi: {
    audio: "tuxi",
    // TODO: 改成独立的配音
    audioname2: {
      gz_jun_caocao: "jianan_tuxi"
    },
    trigger: {
      player: "phaseDrawBegin2"
    },
    preHidden: true,
    /**
     * @param {GameEvent} event
     * @param {PlayerGuozhan} player
     * @returns {boolean}
     */
    filter(event, player) {
      return event.num > 0 && !event.numFixed && game.hasPlayer((target) => target.countCards("h") > 0 && player != target);
    },
    /**
     * @param {GameEvent} event
     * @param {GameEvent} trigger
     * @param {PlayerGuozhan} player
     */
    async cost(event, trigger, player) {
      const num = Math.min(trigger.num, 2);
      const next = player.chooseTarget(
        get.prompt("gz_tuxi"),
        `\u83B7\u5F97\u81F3\u591A${get.translation(num)}\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5C11\u6478\u7B49\u91CF\u7684\u724C`,
        [1, num],
        (_card, player2, target) => target.countCards("h") > 0 && player2 != target,
        (target) => {
          var _a;
          const att = get.attitude((_a = _status.event) == null ? void 0 : _a.player, target);
          if (target.hasSkill("tuntian")) {
            return att / 10;
          }
          return 1 - att;
        }
      );
      next.setHiddenSkill("gz_tuxi");
      event.result = await next.forResult();
    },
    logTarget: "targets",
    /**
     * @param {GameEvent} event
     * @param {GameEvent} trigger
     * @param {PlayerGuozhan} player
     */
    async content(event, trigger, player) {
      const { targets } = event;
      targets.sortBySeat();
      await player.gainMultiple(targets);
      trigger.num -= targets.length;
      if (trigger.num <= 0) {
        await game.delay();
      }
    },
    ai: {
      threaten: 1.6,
      expose: 0.2
    }
  },
  // gz_xuzhu
  gz_luoyi: {
    audio: "luoyi",
    trigger: {
      player: "phaseDrawEnd"
    },
    preHidden: true,
    /**
     * @param {GameEvent} _event
     * @param {PlayerGuozhan} player
     * @returns {boolean}
     */
    filter(_event, player) {
      return player.countCards("he") > 0;
    },
    /**
     * @param {GameEvent} event
     * @param {GameEvent} _trigger
     * @param {PlayerGuozhan} player
     */
    async cost(event, _trigger, player) {
      const next = player.chooseToDiscard("he", get.prompt2("gz_luoyi"));
      next.setHiddenSkill("gz_luoyi");
      next.set("ai", check);
      event.result = await next.forResult();
      return;
      function check(card) {
        const player2 = get.player();
        if (player2.hasCard((cardx) => cardx != card && (cardx.name == "sha" || cardx.name == "juedou") && player2.hasValueTarget(cardx, void 0, true), "hs")) {
          return 5 - get.value(card);
        }
        return -get.value(card);
      }
    },
    /**
     * @param {GameEvent} _event
     * @param {GameEvent} _trigger
     * @param {PlayerGuozhan} player
     */
    async content(_event, _trigger, player) {
      player.addTempSkill("gz_luoyi_buff");
    },
    subSkill: {
      buff: {
        audio: "luoyi",
        charlotte: true,
        forced: true,
        trigger: {
          source: "damageBegin1"
        },
        /**
         * @param {GameEvent} event
         * @param {PlayerGuozhan} _player
         * @returns {boolean}
         */
        filter(event, _player) {
          const parent = event.getParent();
          if (parent == null || !("type" in parent)) {
            return false;
          }
          return event.card && (event.card.name == "sha" || event.card.name == "juedou") && parent.type == "card";
        },
        /**
         * @param {GameEvent} _event
         * @param {GameEvent} trigger
         * @param {PlayerGuozhan} _player
         */
        async content(_event, trigger, _player) {
          trigger.num++;
        }
      }
    }
  },
  // gz_guojia
  gz_yiji: {
    audio: "yiji",
    trigger: {
      player: "damageEnd"
    },
    frequent: true,
    preHidden: true,
    /**
     * @param {GameEvent} event
     * @param {GameEvent} trigger
     * @param {PlayerGuozhan} player
     */
    async content(event, trigger, player) {
      var _a;
      const cards = game.cardsGotoOrdering(get.cards(2)).cards;
      const givenMap = /* @__PURE__ */ new Map();
      if (_status.connectMode) {
        broadcastAll(() => {
          Reflect.set(_status, "noclearcountdown", true);
        });
      }
      while (cards.length > 0) {
        let result;
        if (cards.length > 1) {
          result = await player.chooseCardButton("\u9057\u8BA1\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C", true, cards, [1, cards.length]).set("ai", () => {
            if (ui.selected.buttons.length == 0) {
              return 1;
            }
            return 0;
          }).forResult();
        } else {
          result = { bool: true, links: cards.slice(0) };
        }
        if (!result.bool) {
          break;
        }
        cards.removeArray(result.links);
        const toGive = result.links.slice(0);
        result = await player.chooseTarget("\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(result.links), true).set("ai", (target) => {
          const event2 = get.event();
          const att = get.attitude(event2.player, target);
          if (event2.enemy) {
            return -att;
          } else if (att > 0) {
            return att / (1 + target.countCards("h"));
          } else {
            return att / 100;
          }
        }).set("enemy", get.value(toGive[0], player, "raw") < 0).forResult();
        if (!result.bool) {
          break;
        }
        const targets = result.targets;
        if (targets.length) {
          const id = (_a = targets[0].playerid) != null ? _a : "";
          if (!givenMap.has(id)) {
            givenMap.set(id, []);
          }
          const current = givenMap.get(id);
          current == null ? void 0 : current.addArray(toGive);
        }
      }
      if (_status.connectMode) {
        broadcastAll(() => {
          Reflect.deleteProperty(_status, "noclearcountdown");
          game.stopCountChoose();
        });
      }
      const list = [];
      for (const [id, cards2] of givenMap) {
        const source = (_status.connectMode ? lib.playerOL : game.playerMap)[id];
        player.line(source, "green");
        list.push([source, cards2]);
      }
      await game.loseAsync({
        gain_list: list,
        giver: player,
        animate: "draw"
      }).setContent("gaincardMultiple");
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (!target.hasFriend()) {
              return;
            }
            let num = 1;
            if (get.attitude(player, target) > 0) {
              if (player.needsToDiscard()) {
                num = 0.7;
              } else {
                num = 0.5;
              }
            }
            if (target.hp >= 4) {
              return [1, num * 2];
            }
            if (target.hp == 3) {
              return [1, num * 1.5];
            }
            if (target.hp == 2) {
              return [1, num * 0.5];
            }
          }
        }
      }
    }
  },
  // gz_xiahouyuan
  gz_shensu: {
    audio: "shensu1",
    // TODO: 独立素材，留给后来人
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    group: ["gz_shensu_1", "gz_shensu_2"],
    preHidden: ["gz_hensu_1", "gz_shensu_2", "gz_shensu"],
    trigger: {
      player: "phaseDiscardBegin"
    },
    /**
     * @param {GameEvent} _event
     * @param {PlayerGuozhan} player
     * @returns {boolean}
     */
    filter(_event, player) {
      return player.hp > 0;
    },
    /**
     * @param {GameEvent} event
     * @param {GameEvent} _trigger
     * @param {PlayerGuozhan} player
     */
    async cost(event, _trigger, player) {
      event.result = await player.chooseTarget(get.prompt("gz_shensu"), "\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011", (card, player2, target) => player2.canUse("sha", target, false)).setHiddenSkill("gz_shensu").set("goon", player.needsToDiscard()).set("ai", (target) => {
        const event2 = get.event();
        const player2 = get.player();
        if (!event2.goon || player2.hp <= target.hp) {
          return false;
        }
        return get.effect(target, { name: "sha", isCard: true }, player2, player2);
      }).forResult();
    },
    logTarget: "targets",
    /**
     * @param {GameEvent} event
     * @param {GameEvent} trigger
     * @param {PlayerGuozhan} player
     */
    async content(event, trigger, player) {
      const { targets } = event;
      const target = targets[0];
      await player.loseHp();
      trigger.cancel();
      await player.useCard({ name: "sha", isCard: true }, target, false);
    },
    subSkill: {
      // TODO: 后面或许将不存在shensu1，所以后来人需要重新填写技能信息
      1: {
        audio: "shensu1",
        inherit: "shensu1",
        sourceSkill: "gz_shensu"
      },
      2: {
        inherit: "shensu2",
        sourceSkill: "gz_shensu"
      }
    }
  },
  // gz_zhanghe
  gz_qiaobian: {
    audio: "qiaobian",
    // TODO: 你说得对，未来得拆，未来可期
    audioname2: { gz_jun_caocao: "jianan_qiaobian" },
    trigger: {
      player: ["phaseJudgeBefore", "phaseDrawBefore", "phaseUseBefore", "phaseDiscardBefore"]
    },
    /**
     * @param {GameEvent} _event
     * @param {PlayerGuozhan} player
     * @returns {boolean}
     */
    filter(_event, player) {
      return player.countCards("h") > 0;
    },
    preHidden: true,
    /**
     * @param {GameEvent} event
     * @param {GameEvent} trigger
     * @param {PlayerGuozhan} player
     */
    async cost(event, trigger, player) {
      var _a, _b, _c, _d;
      let check;
      let str = "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u8DF3\u8FC7";
      str += ["\u5224\u5B9A", "\u6478\u724C", "\u51FA\u724C", "\u5F03\u724C"][(_d = (_c = (_b = (_a = lib.skill.qiaobian) == null ? void 0 : _a.trigger) == null ? void 0 : _b.player) == null ? void 0 : _c.indexOf(event.triggername)) != null ? _d : 0];
      str += "\u9636\u6BB5";
      if (trigger.name == "phaseDraw") {
        str += "\uFF0C\u7136\u540E\u53EF\u4EE5\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C";
      }
      if (trigger.name == "phaseUse") {
        str += "\uFF0C\u7136\u540E\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C";
      }
      switch (trigger.name) {
        case "phaseJudge":
          check = player.countCards("j");
          break;
        case "phaseDraw": {
          let i;
          let num = 0;
          let num2 = 0;
          const players = game.filterPlayer(lib.filter.all);
          for (i = 0; i < players.length; i++) {
            if (player != players[i] && players[i].countCards("h")) {
              const att = get.attitude(player, players[i]);
              if (att <= 0) {
                num++;
              }
              if (att < 0) {
                num2++;
              }
            }
          }
          check = num >= 2 && num2 > 0;
          break;
        }
        case "phaseUse":
          if (!player.canMoveCard(true)) {
            check = false;
          } else {
            check = game.hasPlayer((current) => {
              return get.attitude(player, current) > 0 && current.countCards("j") > 0;
            });
            if (!check) {
              if (player.countCards("h") > player.hp + 1) {
                check = false;
              } else if (player.countCards("h", { name: "wuzhong" })) {
                check = false;
              } else {
                check = true;
              }
            }
          }
          break;
        case "phaseDiscard":
          check = player.needsToDiscard();
          break;
      }
      event.result = await player.chooseToDiscard(get.prompt("qiaobian"), str, lib.filter.cardDiscardable).set("ai", (card) => {
        const event2 = get.event();
        if (!event2.check) {
          return -1;
        }
        return 7 - get.value(card);
      }).set("check", check).setHiddenSkill("qiaobian").forResult();
    },
    /**
     * @param {GameEvent} event
     * @param {GameEvent} trigger
     * @param {PlayerGuozhan} player
     */
    async content(event, trigger, player) {
      var _a, _b, _c, _d, _e, _f;
      trigger.cancel();
      game.log(player, "\u8DF3\u8FC7\u4E86", "#y" + ["\u5224\u5B9A", "\u6478\u724C", "\u51FA\u724C", "\u5F03\u724C"][(_d = (_c = (_b = (_a = lib.skill.qiaobian) == null ? void 0 : _a.trigger) == null ? void 0 : _b.player) == null ? void 0 : _c.indexOf(event.triggername)) != null ? _d : 0] + "\u9636\u6BB5");
      if (trigger.name == "phaseUse") {
        if (player.canMoveCard()) {
          await player.moveCard();
        }
      } else if (trigger.name == "phaseDraw") {
        const result = await player.chooseTarget([1, 2], "\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C", function(card, player2, target) {
          return target != player2 && target.countCards("h");
        }).set("ai", (target) => {
          return 1 - get.attitude(get.player(), target);
        }).forResult();
        if (!result.bool) {
          return;
        }
        (_e = result.targets) == null ? void 0 : _e.sortBySeat();
        player.line(result.targets, "green");
        if (!((_f = result.targets) == null ? void 0 : _f.length)) {
          return;
        }
        await player.gainMultiple(result.targets);
        await game.delay();
      }
    },
    ai: {
      threaten: 3
    }
  },
  // gz_xuhuang
  gz_duanliang: {
    locked: false,
    audio: "duanliang1",
    // 未来可期未来改
    audioname2: {
      gz_jun_caocao: "jianan_duanliang"
    },
    enable: "chooseToUse",
    /**
     * @param {Card} card
     * @returns {boolean}
     */
    filterCard(card) {
      if (get.type(card) != "basic" && get.type(card) != "equip") {
        return false;
      }
      return get.color(card) == "black";
    },
    /**
     * @param {GameEvent} _event
     * @param {PlayerGuozhan} player
     * @returns {boolean}
     */
    filter(_event, player) {
      if (player.hasSkill("gz_duanliang_off")) {
        return false;
      }
      return player.countCards("hes", { type: ["basic", "equip"], color: "black" }) > 0;
    },
    position: "hes",
    viewAs: {
      name: "bingliang"
    },
    onuse(result, player) {
      if (get.distance(player, result.targets[0]) > 2) {
        player.addTempSkill("gz_duanliang_off");
      }
    },
    prompt: "\u5C06\u4E00\u9ED1\u8272\u7684\u57FA\u672C\u724C\u6216\u88C5\u5907\u724C\u5F53\u5175\u7CAE\u5BF8\u65AD\u4F7F\u7528",
    check(card) {
      return 6 - get.value(card);
    },
    mod: {
      targetInRange(card, player, target) {
        if (card.name == "bingliang") {
          return true;
        }
      }
    },
    ai: {
      order: 9,
      basic: {
        order: 1,
        useful: 1,
        value: 4
      },
      result: {
        target(player, target) {
          if (target.hasJudge("caomu")) {
            return 0;
          }
          return -1.5 / Math.sqrt(target.countCards("h") + 1);
        }
      },
      tag: {
        skip: "phaseDraw"
      }
    },
    subSkill: {
      off: {
        sub: true
      }
    }
  },
  // gz_caoren
  gz_jushou: {
    audio: "xinjushou",
    // 你懂我要说什么.png
    trigger: {
      player: "phaseJieshuBegin"
    },
    preHidden: true,
    /**
     * @param {GameEvent} event
     * @param {GameEvent} trigger
     * @param {PlayerGuozhan} player
     */
    async content(event, trigger, player) {
      "step 0";
      var _a;
      const groups = [];
      const players = game.filterPlayer(lib.filter.all);
      for (const target of players) {
        if (target.isUnseen(-1)) {
          continue;
        }
        let add = true;
        for (const group of groups) {
          if (group.isFriendOf(target)) {
            add = false;
            break;
          }
        }
        if (add) {
          groups.add(target);
        }
      }
      const num = groups.length;
      await player.draw(num);
      if (num > 2) {
        await player.turnOver();
      }
      const result = await player.chooseCard("h", true, "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u662F\u88C5\u5907\u724C\uFF0C\u5219\u4F60\u6539\u4E3A\u4F7F\u7528\u4E4B").set("ai", (card) => {
        if (get.type(card) == "equip") {
          return 5 - get.value(card);
        }
        return -get.value(card);
      }).set("filterCard", lib.filter.cardDiscardable).forResult();
      if (result.bool && ((_a = result.cards) == null ? void 0 : _a.length)) {
        if (get.type(result.cards[0]) == "equip" && player.hasUseTarget(result.cards[0])) {
          player.chooseUseTarget(result.cards[0], true, "nopopup");
        } else {
          player.discard(result.cards[0]);
        }
      }
    }
  },
  // gz_dianwei
  /** @type {Skill} */
  gz_qiangxi: {
    audio: "qiangxi",
    // 已经，没有什么好怕的了（
    enable: "phaseUse",
    filterCard(card) {
      return get.subtype(card) == "equip1";
    },
    selectCard() {
      return [0, 1];
    },
    filterTarget(_card, player, target) {
      if (player == target) {
        return false;
      }
      if (target.hasSkill("gz_qiangxi_off")) {
        return false;
      }
      return player.inRange(target);
    },
    async content(event, _trigger, player) {
      const { cards, target } = event;
      if (cards.length == 0) {
        await player.loseHp();
      }
      target.addTempSkill("gz_qiangxi_off", "phaseUseAfter");
      await target.damage("nocard");
    },
    /**
     * @param {Card} card
     * @returns {number}
     */
    check(card) {
      return 10 - get.value(card);
    },
    position: "he",
    ai: {
      order: 8.5,
      threaten: 1.5,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            if (player.hp < 2) {
              return 0;
            }
            if (target.hp >= player.hp) {
              return 0;
            }
          }
          return get.damageEffect(target, player);
        }
      }
    },
    subSkill: {
      off: {
        sub: true
      }
    }
  },
  // gz_xunyu
  /** @type {Skill} */
  gz_quhu: {
    audio: "quhu",
    audioname: ["re_xunyu", "ol_xunyu"],
    enable: "phaseUse",
    usable: 1,
    filter(_event, player) {
      if (player.countCards("h") == 0) {
        return false;
      }
      return game.hasPlayer((current) => current.hp > player.hp && player.canCompare(current));
    },
    filterTarget(_card, player, target) {
      return target.hp > player.hp && player.canCompare(target);
    },
    async content(event, _trigger, player) {
      const target = event.target;
      const { bool } = await player.chooseToCompare(target, void 0).forResult();
      if (!bool) {
        return void await player.damage(target);
      }
      if (!game.hasPlayer((player2) => player2 != target && target.inRange(player2))) {
        return;
      }
      const result = await player.chooseTarget((card, player2, target2) => {
        var _a;
        const source = (_a = _status.event) == null ? void 0 : _a.source;
        return target2 != source && (source == null ? void 0 : source.inRange(target2));
      }, true).set("ai", (target2) => {
        var _a;
        return get.damageEffect(target2, (_a = _status.event) == null ? void 0 : _a.source, player);
      }).set("source", target).forResult();
      if (!result.bool || !result.targets || !result.targets.length) {
        return;
      }
      target.line(result.targets[0], "green");
      await result.targets[0].damage(target);
    },
    ai: {
      order: 0.5,
      result: {
        target(player, target) {
          const att = get.attitude(player, target);
          const oc = target.countCards("h") == 1;
          if (att > 0 && oc) {
            return 0;
          }
          const players = game.filterPlayer(lib.filter.all);
          for (let i = 0; i < players.length; i++) {
            if (players[i] != target && players[i] != player && target.inRange(players[i])) {
              if (get.damageEffect(players[i], target, player) > 0) {
                return att > 0 ? att / 2 : att - (oc ? 5 : 0);
              }
            }
          }
          return 0;
        },
        player(player, target) {
          if (target.hasSkillTag("jueqing", false, target)) {
            return -10;
          }
          const hs = player.getCards("h");
          let mn = 1;
          for (let i = 0; i < hs.length; i++) {
            const num = get.number(hs[i]);
            if (typeof num == "number") {
              mn = Math.max(mn, num);
            }
          }
          if (mn <= 11 && player.hp < 2) {
            return -20;
          }
          let max = player.maxHp - hs.length;
          const players = game.filterPlayer(lib.filter.all);
          for (let i = 0; i < players.length; i++) {
            if (get.attitude(player, players[i]) > 2) {
              max = Math.max(Math.min(5, players[i].hp) - players[i].countCards("h"), max);
            }
          }
          switch (max) {
            case 0:
              return mn == 13 ? 0 : -20;
            case 1:
              return mn >= 12 ? 0 : -15;
            case 2:
              return 0;
            case 3:
              return 1;
            default:
              return max;
          }
        }
      },
      expose: 0.2
    }
  },
  /** @type {Skill} */
  gz_jieming: {
    audio: "jieming",
    trigger: {
      player: "damageEnd"
    },
    preHidden: true,
    async cost(event, _trigger, player) {
      const next = player.chooseTarget(get.prompt("gz_jieming"), "\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u8865\u81F3X\u5F20\uFF08X\u4E3A\u5176\u4F53\u529B\u4E0A\u9650\u4E14\u81F3\u591A\u4E3A5\uFF09");
      next.set("ai", check);
      next.setHiddenSkill("gz_jieming");
      event.result = await next.forResult();
      function check(target) {
        const player2 = get.player();
        const att = get.attitude(player2, target);
        if (att > 2) {
          return Math.max(0, Math.min(5, target.maxHp) - target.countCards("h"));
        }
        return att / 3;
      }
    },
    logTarget: "targets",
    async content(event, _trigger, _player) {
      for (const target of event.targets) {
        const num = Math.min(5, target.maxHp) - target.countCards("h");
        if (num > 0) {
          await target.draw(num);
        }
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "damage") && target.hp > 1) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            let max = 0;
            const players = game.filterPlayer(lib.filter.all);
            for (let i = 0; i < players.length; i++) {
              if (get.attitude(target, players[i]) > 0) {
                max = Math.max(Math.min(5, players[i].hp) - players[i].countCards("h"), max);
              }
            }
            switch (max) {
              case 0:
                return 2;
              case 1:
                return 1.5;
              case 2:
                return [1, 2];
              default:
                return [0, max];
            }
          }
          if ((card.name == "tao" || card.name == "caoyao") && target.hp > 1 && target.countCards("h") <= target.hp) {
            return [0, 0];
          }
        }
      }
    }
  },
  // gz_caopi
  /** @type {Skill} */
  gz_xingshang: {
    audio: "xingshang",
    trigger: {
      global: "die"
    },
    preHidden: true,
    target: "player",
    filter(event) {
      return event.player.countCards("he") > 0;
    },
    async content(_event, trigger, player) {
      const toGain = trigger.player.getCards("he");
      await player.gain(toGain, trigger.player, "giveAuto", "bySelf");
    }
  },
  /** @type {Skill} */
  gz_fangzhu: {
    audio: "fangzhu",
    audioname2: {
      new_simayi: "refangzhu_new_simayi"
    },
    trigger: {
      player: "damageEnd"
    },
    preHidden: true,
    async cost(event, _trigger, player) {
      const next = player.chooseTarget(get.prompt2("gz_fangzhu"), (_card, player2, target) => player2 != target);
      next.setHiddenSkill("gz_fangzhu");
      next.set("ai", check);
      event.result = await next.forResult();
      return;
      function check(target) {
        if (target.hasSkillTag("noturn")) {
          return 0;
        }
        const player2 = get.player();
        const att = get.attitude(player2, target);
        if (att == 0) {
          return 0;
        }
        if (att > 0) {
          if (target.isTurnedOver()) {
            return 1e3 - target.countCards("h");
          }
          return -1;
        } else {
          if (target.isTurnedOver()) {
            return -1;
          }
          if (player2.getDamagedHp() >= 3) {
            return -1;
          }
          return target.countCards("h") + 1;
        }
      }
    },
    logTarget: "targets",
    async content(event, _trigger, player) {
      const { targets } = event;
      const target = targets[0];
      const num = player.getDamagedHp();
      let result;
      if (num > 0) {
        const str = [`\u653E\u9010\uFF1A\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B`, `\u6216\u8005\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u4E0D\u5F03\u724C\uFF0C\u6539\u4E3A\u6478${get.cnNumber(num)}\u5F20\u724C\u5E76\u53E0\u7F6E`];
        const next = target.chooseToDiscard(num, "he", ...str);
        next.set("ai", check);
        result = await next.forResult();
      } else {
        result = {
          bool: false,
          cards: []
        };
      }
      if (result.bool) {
        await target.loseHp();
      } else {
        if (num > 0) {
          await target.draw(num);
        }
        await target.turnOver(void 0);
      }
      return;
      function check(card) {
        const player2 = get.player();
        if (player2.isTurnedOver()) {
          return -1;
        }
        return player2.hp * player2.hp - Math.max(1, get.value(card));
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (target.hp <= 1) {
              return;
            }
            if (!target.hasFriend()) {
              return;
            }
            let hastarget = false;
            let turnfriend = false;
            const players = game.filterPlayer(lib.filter.all);
            for (let i = 0; i < players.length; i++) {
              if (get.attitude(target, players[i]) < 0 && !players[i].isTurnedOver()) {
                hastarget = true;
              }
              if (get.attitude(target, players[i]) > 0 && players[i].isTurnedOver()) {
                hastarget = true;
                turnfriend = true;
              }
            }
            if (get.attitude(player, target) > 0 && !hastarget) {
              return;
            }
            if (turnfriend || target.hp == target.maxHp) {
              return [0.5, 1];
            }
            if (target.hp > 1) {
              return [1, 0.5];
            }
          }
        }
      }
    }
  },
  // gz_yuejin
  /** @type {Skill} */
  gz_xiaoguo: {
    audio: "xiaoguo",
    audioname2: {
      gz_jun_caocao: "jianan_xiaoguo"
    },
    trigger: {
      global: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return event.player != player && player.countCards("h", (card) => {
        if (_status.connectMode) {
          return true;
        }
        return get.type(card) == "basic" && lib.filter.cardDiscardable(card, player);
      }) > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(
        get.prompt2("gz_xiaoguo", trigger.player),
        (card, player2) => {
          return get.type(card) == "basic";
        },
        [1, Infinity]
      ).set("complexSelect", true).set("ai", (card) => {
        const player2 = get.event().player, target = get.event().getTrigger().player;
        const effect = get.damageEffect(target, player2, player2);
        const cards = target.getCards("e", (card2) => get.attitude(player2, target) * get.value(card2, target) < 0);
        if (effect <= 0 && !cards.length) {
          return 0;
        }
        if (ui.selected.cards.length > cards.length - (effect <= 0 ? 1 : 0)) {
          return 0;
        }
        return 1 / (get.value(card) || 0.5);
      }).set("logSkill", ["gz_xiaoguo", trigger.player]).setHiddenSkill("gz_xiaoguo").forResult();
    },
    popup: false,
    preHidden: true,
    async content(event, trigger, player) {
      const num = trigger.player.countCards("e");
      const num2 = event.cards.length;
      await player.discardPlayerCard(trigger.player, "e", num2, true, "allowChooseAll");
      if (num2 > num) {
        await trigger.player.damage();
      }
    }
  },
  // gz_liubei
  /** @type {Skill} */
  gz_rende: {
    audio: "rerende",
    audioname: ["gz_jun_liubei"],
    enable: "phaseUse",
    filter(_event, player) {
      return player.countCards("h") > 0 && game.hasPlayer((current) => {
        var _a, _b;
        return (_b = (_a = get.info("gz_rende")).filterTarget) == null ? void 0 : _b.call(_a, null, player, current);
      });
    },
    filterTarget(_card, player, target) {
      if (player == target) {
        return false;
      }
      return !player.getStorage("gz_rende_targeted").includes(target);
    },
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    discard: false,
    lose: false,
    delay: false,
    check(card) {
      if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
        return 0;
      }
      if (!ui.selected.cards.length && card.name == "du") {
        return 20;
      }
      const player = get.owner(card);
      if (player == null) {
        return 0;
      }
      if (ui.selected.cards.length >= Math.max(2, player.countCards("h") - player.hp)) {
        return 0;
      }
      if (player.hp == player.maxHp || player.storage.rerende < 0 || player.countCards("h") <= 1) {
        const players = game.filterPlayer(lib.filter.all);
        for (let i = 0; i < players.length; i++) {
          if (players[i].hasSkill("haoshi") && !players[i].isTurnedOver() && !players[i].hasJudge("lebu") && get.attitude(player, players[i]) >= 3 && get.attitude(players[i], player) >= 3) {
            return 11 - get.value(card);
          }
        }
        if (player.countCards("h") > player.hp) {
          return 10 - get.value(card);
        }
        if (player.countCards("h") > 2) {
          return 6 - get.value(card);
        }
        return -1;
      }
      return 10 - get.value(card);
    },
    async content(event, _trigger, player) {
      const { target, cards, name } = event;
      player.addTempSkill(name + "_targeted", "phaseUseAfter");
      player.markAuto(name + "_targeted", [target]);
      let num = 0;
      player.getHistory("lose", (evt) => {
        var _a;
        if (((_a = evt.getParent(2)) == null ? void 0 : _a.name) == name) {
          num += evt.cards.length;
        }
        return true;
      });
      await player.give(cards, target);
      const list = get.inpileVCardList((info) => {
        return get.type(info[2]) == "basic" && player.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3], isCard: true }), void 0, true);
      });
      if (num < 2 && num + cards.length > 1 && list.length) {
        const { links } = await player.chooseButton(["\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\uFF1F", [list, "vcard"]]).set("ai", (button) => {
          return get.player().getUseValue({ name: button.link[2], nature: button.link[3], isCard: true });
        }).forResult();
        if (!(links == null ? void 0 : links.length)) {
          return;
        }
        await player.chooseUseTarget(get.autoViewAs({ name: links[0][2], nature: links[0][3], isCard: true }), true);
      }
    },
    ai: {
      fireAttack: true,
      order(skill, player) {
        if (player.hp < player.maxHp && player.storage.rerende < 2 && player.countCards("h") > 1) {
          return 10;
        }
        return 4;
      },
      result: {
        target(player, target) {
          if (target.hasSkillTag("nogain")) {
            return 0;
          }
          if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
            if (target.hasSkillTag("nodu")) {
              return 0;
            }
            return -10;
          }
          if (target.hasJudge("lebu")) {
            return 0;
          }
          const nh = target.countCards("h");
          const np = player.countCards("h");
          if (player.hp == player.maxHp || player.storage.rerende < 0 || player.countCards("h") <= 1) {
            if (nh >= np - 1 && np <= player.hp && !target.hasSkill("haoshi")) {
              return 0;
            }
          }
          return Math.max(1, 5 - nh);
        }
      },
      effect: {
        // @ts-expect-error 类型系统未来可期
        target_use(card, player, target) {
          if (player == target && get.type(card) == "equip") {
            if (player.countCards("e", { subtype: get.subtype(card) })) {
              if (game.hasPlayer(function(current) {
                return current != player && get.attitude(player, current) > 0;
              })) {
                return 0;
              }
            }
          }
        }
      },
      threaten: 0.8
    },
    subSkill: {
      targeted: {
        onremove: true,
        charlotte: true
      }
    }
  },
  // gz_guanyu
  /** @type {Skill} */
  gz_wusheng: {
    audio: "wusheng",
    audioname: ["re_guanyu", "jsp_guanyu", "re_guanzhang", "dc_jsp_guanyu"],
    audioname2: {
      gz_guansuo: "wusheng_guansuo",
      dc_guansuo: "wusheng_guansuo",
      guanzhang: "wusheng_guanzhang",
      guansuo: "wusheng_guansuo",
      gz_jun_liubei: "shouyue_wusheng",
      std_guanxing: "wusheng_guanzhang",
      ty_guanxing: "wusheng_guanzhang"
    },
    enable: ["chooseToRespond", "chooseToUse"],
    filterCard(card, player) {
      if (get.zhu(player, "shouyue")) {
        return true;
      }
      return get.color(card) == "red";
    },
    locked: false,
    position: "hes",
    viewAs: {
      name: "sha"
    },
    viewAsFilter(player) {
      if (get.zhu(player, "shouyue")) {
        if (!player.countCards("hes")) {
          return false;
        }
      } else {
        if (!player.countCards("hes", { color: "red" })) {
          return false;
        }
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
    check(card) {
      const val = get.value(card);
      const event = get.event();
      if (event.name == "chooseToRespond") {
        return 1 / Math.max(0.1, val);
      }
      return 5 - val;
    },
    mod: {
      targetInRange(card) {
        if (get.suit(card) == "diamond" && card.name == "sha") {
          return true;
        }
      }
    },
    ai: {
      respondSha: true,
      skillTagFilter(player) {
        if (get.zhu(player, "shouyue")) {
          if (!player.countCards("hes")) {
            return false;
          }
        } else {
          if (!player.countCards("hes", { color: "red" })) {
            return false;
          }
        }
      }
    }
  },
  // gz_zhangfei
  /** @type {Skill} */
  gz_paoxiao: {
    audio: "paoxiao",
    audioname2: {
      gz_jun_liubei: "shouyue_paoxiao"
    },
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      if (_status.currentPhase != player) {
        return false;
      }
      if (event.card.name != "sha") {
        return false;
      }
      const history = player.getHistory("useCard", (evt) => {
        return evt.card.name == "sha";
      });
      return history && history.indexOf(event) == 1;
    },
    forced: true,
    preHidden: true,
    async content(_event, _trigger, player) {
      await player.draw();
    },
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return Infinity;
        }
      }
    },
    ai: {
      unequip: true,
      skillTagFilter(player, tag, arg) {
        if (!get.zhu(player, "shouyue")) {
          return false;
        }
        if (arg && arg.name == "sha") {
          return true;
        }
        return false;
      }
    }
  },
  // gz_zhugeliang
  /** @type {Skill} */
  gz_kongcheng: {
    audio: "kongcheng",
    trigger: {
      target: "useCardToTarget"
    },
    locked: true,
    forced: true,
    check(event, player) {
      return get.effect(event.target, event.card, event.player, player) < 0;
    },
    filter(event, player) {
      return player.countCards("h") == 0 && (event.card.name == "sha" || event.card.name == "juedou");
    },
    async content(_event, trigger, player) {
      var _a;
      (_a = trigger.getParent()) == null ? void 0 : _a.targets.remove(player);
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    ai: {
      effect: {
        target(card, _player, target, _current) {
          if (target.countCards("h") == 0 && (card.name == "sha" || card.name == "juedou")) {
            return "zeroplayertarget";
          }
        }
      }
    },
    intro: {
      markcount: "expansion",
      mark(dialog, _content, player) {
        const contents = player.getExpansions("gz_kongcheng");
        if (contents == null ? void 0 : contents.length) {
          if (player == game.me || player.isUnderControl(void 0, void 0)) {
            dialog.addAuto(contents);
          } else {
            return "\u5171\u6709" + get.cnNumber(contents.length) + "\u5F20\u724C";
          }
        }
      },
      content(_content, player) {
        const contents = player.getExpansions("gz_kongcheng");
        if (contents && contents.length) {
          if (player == game.me || player.isUnderControl(void 0, void 0)) {
            return get.translation(contents);
          }
          return "\u5171\u6709" + get.cnNumber(contents.length) + "\u5F20\u724C";
        }
      }
    },
    group: ["gz_kongcheng_gain", "gz_kongcheng_got"],
    subSkill: {
      gain: {
        audio: "kongcheng",
        trigger: {
          player: "gainBefore"
        },
        filter(event, player) {
          return event.source && event.source != player && player != _status.currentPhase && !event.bySelf && player.countCards("h") == 0;
        },
        async content(_event, trigger, _player) {
          trigger.name = "addToExpansion";
          trigger.setContent("addToExpansion");
          trigger.gaintag = ["gz_kongcheng"];
          trigger.untrigger();
          trigger.trigger("addToExpansionBefore");
        },
        sub: true,
        forced: true
      },
      got: {
        trigger: {
          player: "phaseDrawBegin1"
        },
        filter(_event, player) {
          return player.getExpansions("gz_kongcheng").length > 0;
        },
        async content(_event, _trigger, player) {
          player.gain(player.getExpansions("gz_kongcheng"), "draw");
        },
        sub: true,
        forced: true
      }
    }
  },
  // gz_zhaoyun
  /** @type {Skill} */
  gz_longdan: {
    audio: "longdan_sha",
    audioname2: { gz_jun_liubei: "shouyue_longdan" },
    group: ["gz_longdan_sha", "gz_longdan_shan", "gz_longdan_draw", "gz_longdan_shamiss", "gz_longdan_shanafter"],
    subSkill: {
      shanafter: {
        sub: true,
        audio: "longdan_sha",
        audioname2: { gz_jun_liubei: "shouyue_longdan" },
        trigger: {
          player: "useCard"
        },
        //priority:1,
        filter(event, _player) {
          var _a;
          return event.skill == "gz_longdan_shan" && ((_a = event.getParent(2)) == null ? void 0 : _a.name) == "sha";
        },
        async cost(event, trigger, player) {
          var _a;
          event.result = await player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u9F99\u80C6\u3011\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F", function(card, player2, target) {
            var _a2;
            return target != ((_a2 = _status.event) == null ? void 0 : _a2.source) && target != player2 && target.isDamaged();
          }).set("ai", function(target) {
            var _a2;
            return get.attitude((_a2 = _status.event) == null ? void 0 : _a2.player, target);
          }).set("source", (_a = trigger.getParent(2)) == null ? void 0 : _a.player).forResult();
        },
        logTarget: "targets",
        async content(event, _trigger, _player) {
          await event.targets[0].recover();
        }
      },
      shamiss: {
        sub: true,
        audio: "longdan_sha",
        audioname2: { gz_jun_liubei: "shouyue_longdan" },
        trigger: {
          player: "shaMiss"
        },
        filter(event, player) {
          return event.skill == "gz_longdan_sha";
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u9F99\u80C6\u3011\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F", function(card, player2, target) {
            var _a;
            return target != ((_a = _status.event) == null ? void 0 : _a.target) && target != player2;
          }).set("ai", function(target) {
            var _a;
            return -get.attitude((_a = _status.event) == null ? void 0 : _a.player, target);
          }).set("target", trigger.target).forResult();
        },
        logTarget: "targets",
        async content(event, _trigger, _player) {
          await event.targets[0].damage();
        }
      },
      draw: {
        trigger: {
          player: ["useCard", "respond"]
        },
        audio: "longdan_sha",
        audioname2: { gz_jun_liubei: "shouyue_longdan" },
        forced: true,
        locked: false,
        filter(event, player) {
          if (!get.zhu(player, "shouyue")) {
            return false;
          }
          return event.skill == "gz_longdan_sha" || event.skill == "gz_longdan_shan";
        },
        async content(_event, _trigger, player) {
          player.draw();
        },
        sub: true
      },
      sha: {
        audio: "longdan_sha",
        audioname2: { gz_jun_liubei: "shouyue_longdan" },
        enable: ["chooseToUse", "chooseToRespond"],
        filterCard: {
          name: "shan"
        },
        viewAs: {
          name: "sha"
        },
        position: "hs",
        viewAsFilter(player) {
          if (!player.countCards("hs", "shan")) {
            return false;
          }
        },
        prompt: "\u5C06\u4E00\u5F20\u95EA\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
        check() {
          return 1;
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "respondSha") && current < 0) {
                return 0.6;
              }
            }
          },
          respondSha: true,
          skillTagFilter(player) {
            if (!player.countCards("hs", "shan")) {
              return false;
            }
          },
          order() {
            return get.order({ name: "sha" }) + 0.1;
          }
        },
        sub: true
      },
      shan: {
        audio: "longdan_sha",
        audioname2: { gz_jun_liubei: "shouyue_longdan" },
        enable: ["chooseToRespond", "chooseToUse"],
        filterCard: {
          name: "sha"
        },
        viewAs: {
          name: "shan"
        },
        position: "hs",
        prompt: "\u5C06\u4E00\u5F20\u6740\u5F53\u95EA\u4F7F\u7528\u6216\u6253\u51FA",
        check() {
          return 1;
        },
        viewAsFilter(player) {
          if (!player.countCards("hs", "sha")) {
            return false;
          }
        },
        ai: {
          respondShan: true,
          skillTagFilter(player) {
            if (!player.countCards("hs", "sha")) {
              return false;
            }
          },
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "respondShan") && current < 0) {
                return 0.6;
              }
            }
          }
        },
        sub: true
      }
    }
  },
  // gz_machao
  /** @type {Skill} */
  gz_tieji: {
    audio: "retieji",
    audioname2: {
      gz_jun_liubei: "shouyue_tieji"
    },
    trigger: {
      player: "useCardToPlayered"
    },
    check(event, player) {
      return get.attitude(player, event.target) < 0;
    },
    filter(event) {
      return event.card.name == "sha";
    },
    logTarget: "target",
    async content(_event, trigger, player) {
      const { target } = trigger;
      const addingSkills = [];
      const targetMainShowing = !target.isUnseen(0);
      const targetViceShowing = !target.isUnseen(1);
      if (get.zhu(player, "shouyue")) {
        if (targetMainShowing) {
          addingSkills.push("fengyin_main");
        }
        if (targetViceShowing) {
          addingSkills.push("fengyin_vice");
        }
      } else {
        const controls = [];
        if (targetMainShowing && !target.hasSkill("fengyin_main")) {
          controls.push("\u4E3B\u5C06");
        }
        if (targetViceShowing && !target.hasSkill("fengyin_vice")) {
          controls.push("\u526F\u5C06");
        }
        let result3 = null;
        if (controls.length == 1) {
          result3 = { control: controls[0] };
        } else if (controls.length > 1) {
          result3 = await player.chooseControl(controls).set("ai", () => {
            var _a;
            let choice = "\u4E3B\u5C06";
            const skills = lib.character[target.name2][3];
            for (const skill of skills) {
              const info = get.info(skill);
              if ((_a = info == null ? void 0 : info.ai) == null ? void 0 : _a.maixie) {
                choice = "\u526F\u5C06";
                break;
              }
            }
            return choice;
          }).set("prompt", `\u8BF7\u9009\u62E9\u4E00\u4E2A\u6B66\u5C06\u724C\uFF0C\u4EE4${get.translation(target)}\u8BE5\u6B66\u5C06\u724C\u4E0A\u7684\u975E\u9501\u5B9A\u6280\u5168\u90E8\u5931\u6548\u3002`).forResult();
        }
        if (result3 == null ? void 0 : result3.control) {
          const map = {
            \u4E3B\u5C06: "fengyin_main",
            \u526F\u5C06: "fengyin_vice"
          };
          addingSkills.push(map[result3.control]);
        }
      }
      addingSkills.forEach((skill) => {
        target.addTempSkill(skill);
      });
      const result = await player.judge(() => 0).forResult();
      const suit = get.suit(result.card);
      const num = target.countCards("h", "shan");
      const result2 = await target.chooseToDiscard("\u8BF7\u5F03\u7F6E\u4E00\u5F20" + get.translation(suit) + "\u724C\uFF0C\u5426\u5219\u4E0D\u80FD\u4F7F\u7528\u95EA\u62B5\u6D88\u6B64\u6740", "he", function(card) {
        return get.suit(card) == get.event().suit;
      }).set("ai", (card) => {
        const num2 = get.event().num;
        if (num2 == 0) {
          return 0;
        }
        if (card.name == "shan") {
          return num2 > 1 ? 2 : 0;
        }
        return 8 - get.value(card);
      }).set("num", num).set("suit", suit).forResult();
      if (result2 && !result2.bool) {
        trigger.getParent().directHit.add(trigger.target);
      }
    }
  },
  /** @type {Skill} */
  gz_mashu: {
    mod: {
      globalFrom(from, to, distance) {
        return distance - 1;
      }
    }
  },
  /** @type {Skill} */
  gz_md_mashu: {
    inherit: "gz_mashu"
  },
  /** @type {Skill} */
  gz_mt_mashu: {
    inherit: "gz_mashu"
  },
  /** @type {Skill} */
  gz_pd_mashu: {
    inherit: "gz_mashu"
  },
  // gz_huangyueying
  gz_jizhi: {
    audio: "jizhi",
    trigger: { player: "useCard" },
    frequent: true,
    preHidden: true,
    filter(event) {
      return get.type(event.card) == "trick" && event.card.isCard;
    },
    async content(event, trigger, player) {
      await player.draw("nodelay");
    },
    ai: {
      threaten: 1.4,
      noautowuxie: true
    }
  },
  // gz_huangzhong
  /** @type {Skill} */
  gz_liegong: {
    audio: "liegong",
    audioname2: {
      gz_jun_liubei: "shouyue_liegong"
    },
    trigger: {
      player: "useCardToPlayered"
    },
    locked: false,
    filter(event, player) {
      return event.card.name == "sha" && player.hp <= event.target.hp;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const target = get.translation(trigger.target);
      const card = get.translation(trigger.card);
      const next = player.chooseControl("cancel2");
      next.set("prompt", get.prompt("gz_liegong", trigger.target));
      next.set("choiceList", [`\u4EE4${card}\u5BF9${target}\u7684\u4F24\u5BB3+1`, `\u4EE4${target}\u4E0D\u80FD\u54CD\u5E94${card}`]);
      next.set("ai", check);
      next.setHiddenSkill("gz_liegong");
      const result = await next.forResult();
      event.result = {
        bool: result.control != "cancel2",
        targets: [trigger.target],
        cost_data: {
          index: result.index,
          control: result.control
        }
      };
      return;
      function check() {
        const player2 = get.player();
        const target2 = get.event().getTrigger().target;
        if (get.attitude(player2, target2) > 0) {
          return 2;
        }
        return target2.mayHaveShan(player2, "use") ? 1 : 0;
      }
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      var _a, _b, _c, _d;
      const [target] = event.targets;
      const { index } = event.cost_data;
      if (index == 1) {
        game.log(trigger.card, "\u4E0D\u53EF\u88AB", target, "\u54CD\u5E94");
        trigger.directHit.add(target);
      } else {
        game.log(trigger.card, "\u5BF9", target, "\u7684\u4F24\u5BB3+1");
        const map = (_a = trigger.getParent()) == null ? void 0 : _a.customArgs;
        const id = target.playerid;
        (_b = map[id]) != null ? _b : map[id] = {};
        (_d = (_c = map[id]).extraDamage) != null ? _d : _c.extraDamage = 0;
        map[id].extraDamage++;
      }
    },
    mod: {
      targetInRange(card, player, target) {
        if (card.name == "sha" && target.countCards("h") < player.countCards("h")) {
          return true;
        }
      },
      attackRange(player, distance) {
        if (get.zhu(player, "shouyue")) {
          return distance + 1;
        }
      }
    }
  },
  // gz_weiyan
  /** @type {Skill} */
  gz_kuanggu: {
    audio: "kuanggu",
    audioname: ["re_weiyan", "ol_weiyan"],
    trigger: {
      source: "damageSource"
    },
    filter(event, _player) {
      return event.checkKuanggu && event.num > 0;
    },
    getIndex(event, _player, _triggername) {
      return event.num;
    },
    preHidden: true,
    async cost(event, _trigger, player) {
      let choice;
      if (player.isDamaged() && get.recoverEffect(player) > 0 && player.countCards("hs", function(card) {
        return card.name == "sha" && player.hasValueTarget(card);
      }) >= player.getCardUsable("sha", void 0)) {
        choice = "recover_hp";
      } else {
        choice = "draw_card";
      }
      const next = player.chooseDrawRecover("###" + get.prompt(event.skill) + "###\u6478\u4E00\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B");
      next.set("choice", choice);
      next.set("ai", function() {
        return _status.event.getParent().choice;
      });
      next.set("logSkill", event.skill);
      next.setHiddenSkill(event.skill);
      const { control } = await next.forResult();
      if (control == "cancel2") {
        return;
      }
      event.result = { bool: true, skill_popup: false };
    },
    async content(_event, _trigger, _player) {
    }
  },
  // gz_pangtong
  /** @type {Skill} */
  gz_lianhuan: {
    audio: "lianhuan",
    hiddenCard(player, name) {
      return name == "tiesuo" && player.hasCard((card) => get.suit(card) == "club", "sh");
    },
    enable: "chooseToUse",
    filter(event, player) {
      if (!player.hasCard((card) => get.suit(card) == "club", "sh")) {
        return false;
      }
      return event.type == "phase" || event.filterCard(get.autoViewAs({ name: "tiesuo" }, "unsure"), player, event);
    },
    position: "hs",
    filterCard(card, player, event) {
      if (!event) {
        event = _status.event;
      }
      if (get.suit(card) != "club") {
        return false;
      }
      if (event.type == "phase" && get.position(card) != "s" && player.canRecast(card)) {
        return true;
      } else {
        if (game.checkMod(card, player, "unchanged", "cardEnabled2", player) === false) {
          return false;
        }
        const cardx = get.autoViewAs({ name: "tiesuo" }, [card]);
        return event._backup.filterCard(cardx, player, event);
      }
    },
    filterTarget(fuck, player, target) {
      const card = ui.selected.cards[0], event = _status.event, backup = event._backup;
      if (!card || game.checkMod(card, player, "unchanged", "cardEnabled2", player) === false) {
        return false;
      }
      const cardx = get.autoViewAs({ name: "tiesuo" }, [card]);
      return backup.filterCard(cardx, player, event) && backup.filterTarget(cardx, player, target);
    },
    selectTarget() {
      const card = ui.selected.cards[0], event = _status.event, player = event.player, backup = event._backup;
      let recast = false, use = false;
      const cardx = get.autoViewAs({ name: "tiesuo" }, [card]);
      if (event.type == "phase" && player.canRecast(card)) {
        recast = true;
      }
      if (card && game.checkMod(card, player, "unchanged", "cardEnabled2", player) !== false) {
        if (backup.filterCard(cardx, player, event)) {
          use = true;
        }
      }
      if (!use) {
        return [0, 0];
      } else {
        const select = backup.selectTarget(cardx, player);
        if (recast && select[0] > 0) {
          select[0] = 0;
        }
        return select;
      }
    },
    filterOk() {
      const card = ui.selected.cards[0], event = _status.event, player = event.player, backup = event._backup;
      const selected = ui.selected.targets.length;
      let recast = false, use = false;
      const cardx = get.autoViewAs({ name: "tiesuo" }, [card]);
      if (event.type == "phase" && player.canRecast(card)) {
        recast = true;
      }
      if (card && game.checkMod(card, player, "unchanged", "cardEnabled2", player) !== false) {
        if (backup.filterCard(cardx, player, event)) {
          use = true;
        }
      }
      if (recast && selected == 0) {
        return true;
      } else if (use) {
        const select = backup.selectTarget(cardx, player);
        if (select[0] <= -1) {
          return true;
        }
        return selected >= select[0] && selected <= select[1];
      }
    },
    ai1(card) {
      return 6 - get.value(card);
    },
    ai2(target) {
      const player = get.player();
      return get.effect(target, { name: "tiesuo" }, player, player);
    },
    discard: false,
    lose: false,
    delay: false,
    viewAs(cards, player) {
      return {
        name: "tiesuo"
      };
    },
    prepare: () => true,
    async precontent(event, trigger, player) {
      var _a;
      const result = event.result;
      if (!((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
        delete result.card;
      }
    },
    async content(event, trigger, player) {
      await player.recast(event.cards);
    },
    ai: {
      order(item, player) {
        if (game.hasPlayer((current) => get.effect(current, { name: "tiesuo" }, player, player) > 0) || player.hasCard((card) => get.suit(card) == "club" && player.canRecast(card), "h")) {
          return 8;
        }
        return 1;
      },
      result: { player: 1 }
    }
  },
  /** @type {Skill} */
  gz_niepan: {
    audio: "niepan",
    audioname2: {
      sb_pangtong: "sbniepan"
    },
    unique: true,
    enable: "chooseToUse",
    mark: true,
    skillAnimation: true,
    limited: true,
    animationColor: "orange",
    init(player) {
      player.storage.gz_niepan = false;
    },
    filter(event, player) {
      if (player.storage.gz_niepan) {
        return false;
      }
      if (event.type == "dying") {
        if (player != event.dying) {
          return false;
        }
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      player.awakenSkill("gz_niepan", void 0);
      player.storage.gz_niepan = true;
      await player.discard(player.getCards("hej"));
      await player.link(false);
      await player.turnOver(false);
      await player.draw(3);
      if (player.hp < 3) {
        await player.recover(3 - player.hp);
      }
    },
    ai: {
      order: 1,
      skillTagFilter(player, arg, target) {
        if (player != target || player.storage.oldniepan) {
          return false;
        }
      },
      save: true,
      result: {
        player(player) {
          if (player.hp <= 0) {
            return 10;
          }
          if (player.hp <= 2 && player.countCards("he") <= 1) {
            return 10;
          }
          return 0;
        }
      },
      threaten(player, target) {
        if (!target.storage.oldniepan) {
          return 0.6;
        }
      }
    },
    intro: {
      content: "limited"
    }
  },
  // gz_ganfuren
  /** @type {Skill} */
  gz_shushen: {
    audio: "shushen",
    trigger: {
      player: "recoverEnd"
    },
    getIndex: (event) => event.num || 1,
    preHidden: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "draw" }, player2, player2) * (1 + (target.countCards("h") == 0 ? 1 : 0));
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      event.targets[0].draw(event.targets[0].countCards("h") > 0 ? 1 : 2);
    },
    ai: {
      threaten: 0.8,
      expose: 0.1
    }
  },
  // gz_sunquan
  gz_zhiheng: {
    inherit: "zhiheng",
    audio: "zhiheng",
    audioname2: {
      new_simayi: "rezhiheng_new_simayi"
    },
    selectCard() {
      const player = get.player();
      const range1 = [1, player.maxHp];
      if (player.hasSkill("dinglanyemingzhu_skill")) {
        for (let i = 0; i < ui.selected.cards.length; i++) {
          if (ui.selected.cards[i] == player.getEquip("dinglanyemingzhu")) {
            return range1;
          }
        }
        return [1, Infinity];
      }
      return range1;
    },
    filterCard(card, player) {
      if (ui.selected.cards.length < player.maxHp || !player.hasSkill("dinglanyemingzhu_skill")) {
        return true;
      }
      return card != player.getEquip("dinglanyemingzhu");
    },
    complexCard: true,
    complexSelect: true,
    prompt() {
      const player = get.player();
      if (player.hasSkill("dinglanyemingzhu_skill")) {
        return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C";
      }
      return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u81F3\u591AX\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C";
    }
  },
  // gz_lvmeng
  /** @type {Skill} */
  gz_keji: {
    audio: "keji",
    forced: true,
    trigger: {
      player: "phaseDiscardBegin"
    },
    filter(event, player) {
      const list = [];
      player.getHistory("useCard", function(evt) {
        if (evt.isPhaseUsing(player)) {
          const color = get.color(evt.card);
          if (color != "nocolor") {
            list.add(color);
          }
        }
        return true;
      });
      return list.length <= 1;
    },
    check(event, player) {
      return player.needsToDiscard();
    },
    async content(event, trigger, player) {
      player.addTempSkill("keji_add", "phaseAfter");
    }
  },
  /** @type {Skill} */
  gz_mouduan: {
    trigger: {
      player: "phaseJieshuBegin"
    },
    //priority:2,
    audio: "botu",
    filter(event, player) {
      const history = player.getHistory("useCard");
      const suits = [];
      const types = [];
      for (let i = 0; i < history.length; i++) {
        const suit = get.suit(history[i].card);
        if (suit) {
          suits.add(suit);
        }
        types.add(get.type(history[i].card));
      }
      return suits.length >= 4 || types.length >= 3;
    },
    check(event, player) {
      return player.canMoveCard(true, void 0);
    },
    async content(event, trigger, player) {
      await player.moveCard();
    }
  },
  // gz_huanggai
  /** @type {Skill} */
  gz_kurou: {
    audio: "rekurou",
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    check(card) {
      return 8 - get.value(card);
    },
    position: "he",
    async content(event, trigger, player) {
      await player.loseHp();
      await player.draw(3);
      player.addTempSkill("kurou_effect", "phaseAfter");
    },
    ai: {
      order: 8,
      result: {
        player(player) {
          if (player.needsToDiscard(3) && !player.hasValueTarget({ name: "sha" })) {
            return -1;
          }
          if (player.hp <= 2) {
            return player.countCards("h") == 0 ? 1 : 0;
          }
          if (player.countCards("h", { name: "sha", color: "red" })) {
            return 1;
          }
          return player.countCards("h") <= player.hp ? 1 : 0;
        }
      }
    }
  },
  // gz_luxun
  /** @type {Skill} */
  gz_qianxun: {
    audio: "qianxun",
    trigger: {
      target: "useCardToTarget",
      player: "addJudgeBefore"
    },
    forced: true,
    preHidden: true,
    priority: 15,
    check(event, player) {
      return event.name == "addJudge" || get.effect(event.target, event.card, event.player, player) < 0;
    },
    filter(event, player) {
      return event.card.name == (event.name == "addJudge" ? "lebu" : "shunshou");
    },
    async content(event, trigger, player) {
      var _a, _b;
      if (trigger.name == "addJudge") {
        trigger.cancel(void 0, void 0, void 0);
        const owner = get.owner(trigger.card);
        if (owner && owner.getCards("hej").includes(trigger.card)) {
          owner.lose(trigger.card, ui.discardPile);
        } else {
          game.cardsDiscard(trigger.card);
        }
        game.log(trigger.card, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
      } else {
        (_b = (_a = trigger.getParent()) == null ? void 0 : _a.targets) == null ? void 0 : _b.remove(player);
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (card.name == "shunshou" || card.name == "lebu") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  /** @type {Skill} */
  gz_duoshi: {
    audio: "duoshi",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasUseTarget(new lib.element.VCard({ name: "yiyi", isCard: true }));
    },
    direct: true,
    preHidden: true,
    async content(event, trigger, player) {
      await player.chooseUseTarget(get.prompt2(event.name), new lib.element.VCard({ name: "yiyi", isCard: true }), false).set("hiddenSkill", event.name).set("logSkill", event.name);
    }
  },
  // gz_sunshangxiang
  gz_xiaoji: {
    inherit: "xiaoji",
    audio: "xiaoji",
    preHidden: true,
    getIndex(event, player) {
      const evt = event.getl(player);
      if (evt && evt.player === player && evt.es && evt.es.length) {
        return 1;
      }
      return false;
    },
    async content(event, trigger, player) {
      await player.draw(player == _status.currentPhase ? 1 : 3);
    }
  },
  // gz_xiaoqiao
  gz_tianxiang: {
    audio: "tianxiang",
    audioname: ["daxiaoqiao", "re_xiaoqiao", "ol_xiaoqiao"],
    trigger: { player: "damageBegin4" },
    preHidden: true,
    usable: 1,
    filter(event, player) {
      return player.countCards("h", (card) => {
        return _status.connectMode || get.suit(card, player) == "heart" && lib.filter.cardDiscardable(card, player);
      }) > 0 && event.num > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard(card, player2) {
          return get.suit(card) == "heart" && lib.filter.cardDiscardable(card, player2);
        },
        filterTarget: lib.filter.notMe,
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(get.player(), target);
          const trigger2 = get.event().getTrigger();
          let da = 0;
          if (get.player().hp == 1) {
            da = 10;
          }
          const eff = get.damageEffect(target, trigger2.source, target);
          if (att == 0) {
            return 0.1 + da;
          }
          if (eff >= 0 && att > 0) {
            return att + da;
          }
          if (att > 0 && target.hp > 1) {
            if (target.maxHp - target.hp >= 3) {
              return att * 1.1 + da;
            }
            if (target.maxHp - target.hp >= 2) {
              return att * 0.9 + da;
            }
          }
          return -att + da;
        },
        prompt: get.prompt(event.skill),
        prompt2: lib.translate[`${event.skill}_info`]
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      const {
        cards,
        targets: [target]
      } = event;
      trigger.cancel();
      await player.discard(cards);
      const result = await player.chooseControlList(true, (event2, player2) => get.event().index, [`\u4EE4${get.translation(target)}\u53D7\u5230\u4F24\u5BB3\u6765\u6E90\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u4F53\u529B\u503C\u4E14\u81F3\u591A\u4E3A5\uFF09`, `\u4EE4${get.translation(target)}\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97${get.translation(cards)}`]).set(
        "index",
        (() => {
          let att = get.attitude(player, target);
          if (target.hasSkillTag("maihp")) {
            att = -att;
          }
          return att > 0 ? 0 : 1;
        })()
      ).forResult();
      if (typeof result.index != "number") {
        return;
      }
      if (result.index == 0) {
        await target.damage(trigger.source || "nosource", "nocard");
        if (target.getDamagedHp()) {
          await target.draw(Math.min(5, target.getDamagedHp()));
        }
      } else {
        await target.loseHp();
        if (cards[0].isInPile()) {
          await target.gain(cards, "gain2");
        }
      }
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (get.tag(card, "damage") && target.countCards("he") > 1) {
            return 0.7;
          }
        }
      }
    }
  },
  gz_hongyan: {
    mod: {
      suit(card, suit) {
        if (suit == "spade") {
          return "heart";
        }
      },
      maxHandcard(player, num) {
        if (player.hasCard(function(card) {
          return get.suit(card, player) == "heart";
        }, "e")) {
          return num + 1;
        }
      }
    }
  },
  // gz_re_taishici
  gz_hanzhan: {
    audio: "hanzhan",
    trigger: {
      player: ["chooseToCompareAfter", "compareMultipleAfter"],
      target: ["chooseToCompareAfter", "compareMultipleAfter"]
    },
    filter(event, player) {
      if (event.preserve) {
        return false;
      }
      const list = [event.player, event.target];
      const targets = list.slice().filter((i) => (event.num1 - event.num2) * get.sgn(0.5 - list.indexOf(i)) <= 0);
      return targets.some((i) => {
        const target = list[1 - list.indexOf(i)];
        return target.hasCard((card) => {
          return lib.filter.canBeGained(card, i, target);
        }, "e");
      });
    },
    async cost(event, trigger, player) {
      let users = [];
      const list = [trigger.player, trigger.target];
      let targets = list.slice().filter((i) => (trigger.num1 - trigger.num2) * get.sgn(0.5 - list.indexOf(i)) <= 0);
      targets = targets.filter((i) => {
        const target = list[1 - list.indexOf(i)];
        return target.hasCard((card) => {
          return lib.filter.canBeGained(card, i, target);
        }, "e");
      }).sortBySeat(player);
      for (const i of targets) {
        const aim = list[1 - list.indexOf(i)];
        const { bool } = await i.chooseBool(get.prompt("gz_hanzhan"), "\u83B7\u5F97" + get.translation(aim) + "\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C").set(
          "choice",
          aim.hasCard((card) => {
            return get.value(card, aim) * get.attitude(i, aim) < 0;
          }, "e")
        ).forResult();
        if (bool) {
          users.push(i);
        }
      }
      event.result = { bool: Boolean(users.length), targets: users };
    },
    logLine: false,
    async content(event, trigger, player) {
      const list = [trigger.player, trigger.target];
      let targets = list.slice().filter((i) => (trigger.num1 - trigger.num2) * get.sgn(0.5 - list.indexOf(i)) <= 0);
      targets = targets.filter((i) => {
        const target = list[1 - list.indexOf(i)];
        return target.hasCard((card) => {
          return lib.filter.canBeGained(card, i, target);
        }, "e");
      }).sortBySeat(player);
      for (const i of targets) {
        const aim = list[1 - list.indexOf(i)];
        i.line(aim, "green");
        await i.gainPlayerCard(aim, "e", true);
      }
    }
  },
  // gz_dingfeng
  gz_duanbing: {
    audio: "duanbing",
    inherit: "reduanbing",
    preHidden: ["gz_duanbing_sha"],
    group: ["gz_duanbing", "gz_duanbing_sha"],
    subSkill: {
      sha: {
        audio: "duanbing",
        trigger: { player: "useCardToPlayered" },
        filter(event, player) {
          return event.card.name == "sha" && !event.getParent().directHit.includes(event.target) && event.targets.length == 1;
        },
        forced: true,
        logTarget: "target",
        async content(event, trigger, player) {
          const id = trigger.target.playerid;
          const map = trigger.getParent().customArgs;
          if (!map[id]) {
            map[id] = {};
          }
          if (typeof map[id].shanRequired == "number") {
            map[id].shanRequired++;
          } else {
            map[id].shanRequired = 2;
          }
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            if (!arg || !arg.card || !arg.target || arg.card.name != "sha" || arg.target.countCards("h", "shan") > 1 || get.distance(player, arg.target) > 1) {
              return false;
            }
          }
        }
      }
    }
  },
  // gz_lvbu
  gz_wushuang: {
    audio: "wushuang",
    audioname2: {
      gz_lvlingqi: "wushuang_lvlingqi"
    },
    locked: true,
    group: ["wushuang1", "wushuang2"],
    preHidden: ["wushuang1", "wushuang2", "gz_wushuang"],
    trigger: { player: "useCard1" },
    filter(event, player) {
      if (event.card.name != "juedou" || !event.card.isCard) {
        return false;
      }
      if (event.targets) {
        if (game.hasPlayer(function(current) {
          return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current);
        })) {
          return true;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      const num = game.countPlayer((current) => !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, player, current));
      event.result = await player.chooseTarget("\u65E0\u53CC\uFF1A\u662F\u5426\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0" + (num > 1 ? "\u81F3\u591A\u4E24\u4E2A" : "\u4E00\u4E2A") + "\u76EE\u6807\uFF1F", [1, Math.min(2, num)], (card, player2, target) => {
        const trigger2 = get.event().getTrigger();
        const cardx = trigger2.card;
        return !trigger2.targets.includes(target) && lib.filter.targetEnabled2(cardx, player2, target);
      }).set("ai", (target) => {
        const player2 = get.event().player;
        const card = get.event().getTrigger().card;
        return get.effect(target, card, player2, player2);
      }).setHiddenSkill("gzwushuang").forResult();
      if (event.result.bool && player != game.me && !player.isOnline()) {
        await game.delayx();
      }
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      trigger.targets.addArray(targets);
    }
  },
  // gz_yuanshao
  gz_luanji: {
    audio: "luanji",
    enable: "phaseUse",
    viewAs: {
      name: "wanjian"
    },
    filterCard(card, player) {
      if (!player.storage.gz_luanji) {
        return true;
      }
      return !player.storage.gz_luanji.includes(get.suit(card));
    },
    selectCard: 2,
    position: "hs",
    filter(event, player) {
      return player.countCards("hs", function(card) {
        return !player.storage.gz_luanji || !player.storage.gz_luanji.includes(get.suit(card));
      }) > 1;
    },
    check(card) {
      const player = get.player();
      const targets = game.filterPlayer((current) => {
        var _a;
        return (_a = player.canUse("wanjian", current)) != null ? _a : false;
      });
      let num = 0;
      for (let i = 0; i < targets.length; i++) {
        let eff = get.sgn(get.effect(targets[i], { name: "wanjian" }, player, player));
        if (targets[i].hp == 1) {
          eff *= 1.5;
        }
        num += eff;
      }
      if (!player.needsToDiscard(-1)) {
        if (targets.length >= 7) {
          if (num < 2) {
            return 0;
          }
        } else if (targets.length >= 5) {
          if (num < 1.5) {
            return 0;
          }
        }
      }
      return 6 - get.value(card);
    },
    group: ["gz_luanji_count", "gz_luanji_reset", "gz_luanji_respond"],
    subSkill: {
      reset: {
        trigger: {
          player: "phaseAfter"
        },
        silent: true,
        filter(event, player) {
          return player.storage.gz_luanji ? true : false;
        },
        async content(event, trigger, player) {
          delete player.storage.gz_luanji;
        },
        sub: true,
        forced: true,
        popup: false
      },
      count: {
        trigger: {
          player: "useCard"
        },
        silent: true,
        filter(event) {
          return event.skill == "gz_luanji";
        },
        async content(event, trigger, player) {
          if (!player.storage.gz_luanji) {
            player.storage.gz_luanji = [];
          }
          for (let i = 0; i < trigger.cards.length; i++) {
            player.storage.gz_luanji.add(get.suit(trigger.cards[i]));
          }
        },
        sub: true,
        forced: true,
        popup: false
      },
      respond: {
        trigger: {
          global: "respond"
        },
        silent: true,
        filter(event) {
          if (event.player.isUnseen()) {
            return false;
          }
          return event.getParent(2).skill == "gz_luanji" && event.player.isFriendOf(_status.currentPhase);
        },
        async content(event, trigger, player) {
          await trigger.player.draw();
        },
        sub: true,
        forced: true,
        popup: false
      }
    }
  },
  // gz_yanwen
  gz_shuangxiong: {
    audio: "shuangxiong",
    subfrequent: ["tiandu"],
    group: ["gz_shuangxiong_effect", "gz_shuangxiong_tiandu"],
    subSkill: {
      effect: {
        audio: "shuangxiong1",
        inherit: "shuangxiong1",
        async content(event, trigger, player) {
          var _a;
          player.judge().set("callback", (_a = get.info("gz_shuangxiong").subSkill) == null ? void 0 : _a.effect.callback);
          trigger.changeToZero();
        },
        async callback(event, trigger, player) {
          player.addTempSkill("shuangxiong2");
          player.markAuto("shuangxiong2", [event.judgeResult.color]);
        }
      },
      tiandu: {
        audio: "shuangxiong",
        inherit: "tiandu",
        filter(event, player) {
          return _status.currentPhase == player && get.info("tiandu").filter(event, player);
        }
      }
    }
  },
  // gz_jiaxu
  /** @type {Skill} */
  gz_weimu: {
    audio: "weimu",
    trigger: {
      target: "useCardToTarget",
      player: "addJudgeBefore"
    },
    forced: true,
    priority: 15,
    preHidden: true,
    check(event, player) {
      return event.name == "addJudge" || event.card.name != "chiling" && get.effect(event.target, event.card, event.player, player) < 0;
    },
    filter(event, player) {
      if (event.name == "addJudge") {
        return get.color(event.card) == "black";
      }
      return get.type(event.card, null, false) == "trick" && get.color(event.card) == "black";
    },
    async content(event, trigger, player) {
      var _a;
      if (trigger.name == "addJudge") {
        trigger.cancel(void 0, void 0, void 0);
        const owner = get.owner(trigger.card);
        if (owner == null ? void 0 : owner.getCards("hej").includes(trigger.card)) {
          await owner.lose(trigger.card, ui.discardPile);
        } else {
          await game.cardsDiscard(trigger.card);
        }
        game.log(trigger.card, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
      } else {
        (_a = trigger.getParent()) == null ? void 0 : _a.targets.remove(player);
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.type(card, "trick") == "trick" && get.color(card) == "black") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  // gz_caiwenji
  /** @type {Skill} */
  gz_duanchang: {
    audio: "duanchang",
    trigger: {
      player: "die"
    },
    forced: true,
    forceDie: true,
    filter(event, player) {
      return event.source && event.source.isIn() && event.source != player && (event.source.hasMainCharacter() || event.source.hasViceCharacter());
    },
    logTarget: "source",
    async content(event, trigger, player) {
      const main = trigger.source.hasMainCharacter();
      const vice = trigger.source.hasViceCharacter();
      let result;
      if (!vice) {
        result = { control: "\u4E3B\u5C06" };
      } else if (!main) {
        result = { control: "\u526F\u5C06" };
      } else {
        result = await player.chooseControl("\u4E3B\u5C06", "\u526F\u5C06", () => get.event().choice).set("prompt", "\u4EE4" + get.translation(trigger.source) + "\u5931\u53BB\u4E00\u5F20\u6B66\u5C06\u724C\u7684\u6240\u6709\u6280\u80FD").set("forceDie", true).set(
          "choice",
          (() => {
            let rank = get.guozhanRank(trigger.source.name1, trigger.source) - get.guozhanRank(trigger.source.name2, trigger.source);
            if (rank == 0) {
              rank = Math.random() > 0.5 ? 1 : -1;
            }
            return rank * get.attitude(player, trigger.source) > 0 ? "\u526F\u5C06" : "\u4E3B\u5C06";
          })()
        ).forResult();
      }
      let skills;
      if (result.control == "\u4E3B\u5C06") {
        trigger.source.showCharacter(0);
        broadcastAll((player2) => {
          player2.node.avatar.classList.add("disabled");
        }, trigger.source);
        skills = lib.character[trigger.source.name][3];
        game.log(trigger.source, "\u5931\u53BB\u4E86\u4E3B\u5C06\u6280\u80FD");
      } else {
        trigger.source.showCharacter(1);
        broadcastAll((player2) => {
          player2.node.avatar2.classList.add("disabled");
        }, trigger.source);
        skills = lib.character[trigger.source.name2][3];
        game.log(trigger.source, "\u5931\u53BB\u4E86\u526F\u5C06\u6280\u80FD");
      }
      const list = [];
      for (let i = 0; i < skills.length; i++) {
        list.add(skills[i]);
        const info = lib.skill[skills[i]];
        if (info.charlotte) {
          list.splice(i--);
          continue;
        }
        if (typeof info.derivation == "string") {
          list.add(info.derivation);
        } else if (Array.isArray(info.derivation)) {
          list.addArray(info.derivation);
        }
      }
      trigger.source.removeSkill(list);
      trigger.source.syncSkills();
      player.line(trigger.source, "green");
    },
    ai: {
      threaten(player, target) {
        if (target.hp == 1) {
          return 0.2;
        }
        return 1.5;
      },
      effect: {
        target(card, player, target, current) {
          if (!target.hasFriend()) {
            return;
          }
          if (target.hp <= 1 && get.tag(card, "damage")) {
            return [1, 0, 0, -2];
          }
        }
      }
    }
  },
  // gz_kongrong
  /** @type {Skill} */
  gz_mingshi: {
    audio: "mingshi",
    trigger: { player: "damageBegin3" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      return event.num > 0 && event.source && event.source.isUnseen(2);
    },
    async content(event, trigger, player) {
      trigger.num--;
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (!player.isUnseen(2)) {
            return;
          }
          var num = get.tag(card, "damage");
          if (num) {
            if (num > 1) {
              return 0.5;
            }
            return 0;
          }
        }
      }
    }
  },
  // gz_tianfeng
  gz_suishi: {
    audio: "suishi",
    locked: true,
    forced: true,
    preHidden: ["gz_suishi_draw", "gz_suishi_lose"],
    group: ["gz_suishi_draw", "gz_suishi_lose"],
    /** @type {Record<string, Skill>} */
    subSkill: {
      draw: {
        audio: "suishi1.mp3",
        trigger: {
          global: "dying"
        },
        forced: true,
        filter(event, player) {
          var _a;
          return event.player != player && ((_a = event.parent) == null ? void 0 : _a.name) == "damage" && event.parent.source && event.parent.source.isFriendOf(player);
        },
        async content(_event, _trigger, player) {
          await player.draw();
        }
      },
      lose: {
        audio: "suishi2.mp3",
        trigger: {
          global: "dieAfter"
        },
        check() {
          return false;
        },
        forced: true,
        filter(event, player) {
          return event.player.isFriendOf(player);
        },
        async content(_event, _trigger, player) {
          const result = player.countDiscardableCards(player, "h") ? await player.chooseBool("\u968F\u52BF\uFF1A\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u6216\u70B9\u53D6\u6D88\u5931\u53BB1\u70B9\u4F53\u529B").forResult() : { bool: false };
          if (result.bool) {
            await player.modedDiscard(player.getCards("h"));
          } else {
            await player.loseHp();
          }
        }
      }
    }
  },
  // gz_panfeng
  /** @type {Skill} */
  gz_kuangfu: {
    audio: "kuangfu",
    trigger: {
      player: "useCardToPlayered"
    },
    preHidden: true,
    logTarget: "target",
    filter(event, player) {
      return event.card.name == "sha" && player.isPhaseUsing() && !player.hasSkill("gz_kuangfu_extra") && event.target.countGainableCards(player, "e") > 0;
    },
    check(event, player) {
      if (get.attitude(player, event.target) > 0 || !event.target.hasCard(function(card) {
        return lib.filter.canBeGained(card, player, event.target) && get.value(card, event.target) > 0;
      }, "e")) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      trigger.getParent()._gz_kuangfued = true;
      await player.gainPlayerCard(trigger.target, "e", true);
      player.addTempSkill("gz_kuangfu_extra", "phaseUseAfter");
    },
    subSkill: {
      extra: {
        trigger: { player: "useCardAfter" },
        charlotte: true,
        forced: true,
        filter(event, player) {
          return (
            // @ts-expect-error 类型系统未来可期
            event._gz_kuangfued && !player.hasHistory("sourceDamage", (evt) => evt.card && event.card) && player.countCards("h") > 0
          );
        },
        async content(event, trigger, player) {
          await player.chooseToDiscard("h", 2, true);
        }
      }
    }
  },
  // gz_zoushi
  /** @type {Skill} */
  gz_huoshui: {
    audio: 2,
    forced: true,
    global: "gz_huoshui_mingzhi",
    trigger: { player: "useCardToTargeted" },
    preHidden: true,
    filter(event, player) {
      return (event.card.name == "sha" || event.card.name == "wanjian") && event.target.isUnseen(2) && event.target.isEnemyOf(player);
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const target = trigger.target;
      target.addTempSkill("gz_huoshui_norespond");
      target.markAuto("gz_huoshui_norespond", [trigger.card]);
    },
    subSkill: {
      norespond: {
        charlotte: true,
        trigger: { global: "useCardEnd" },
        onremove: true,
        forced: true,
        popup: false,
        silent: true,
        firstDo: true,
        filter(event, player) {
          return player.getStorage("gz_huoshui_norespond").includes(event.card);
        },
        async content(event, trigger, player) {
          player.unmarkAuto("gz_huoshui_norespond", [trigger.card]);
          if (!player.storage.gz_huoshui_norespond.length) {
            player.removeSkill("gz_huoshui_norespond");
          }
        },
        mod: {
          cardEnabled(card) {
            if (card.name == "shan") {
              return false;
            }
          },
          cardRespondable(card) {
            if (card.name == "shan") {
              return false;
            }
          }
        }
      },
      mingzhi: {
        ai: {
          nomingzhi: true,
          skillTagFilter(player) {
            if (_status.currentPhase && _status.currentPhase != player && _status.currentPhase.hasSkill("gz_huoshui")) {
              return true;
            }
            return false;
          }
        }
      }
    }
  },
  /** @type {Skill} */
  qingcheng: {
    audio: 2,
    subSkill: {
      ai: {
        ai: {
          effect: {
            target(card) {
              if (get.tag(card, "damage")) {
                return 2;
              }
            }
          }
        }
      }
    }
  },
  /** @type {Skill} */
  gz_qingcheng: {
    audio: "qingcheng",
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he", { color: "black" }) > 0 && game.hasPlayer(function(current) {
        return current != player && !current.isUnseen(2);
      });
    },
    filterCard: {
      color: "black"
    },
    position: "he",
    filterTarget(card, player, target) {
      if (target == player) {
        return false;
      }
      return !target.isUnseen(2);
    },
    check(card) {
      return 6 - get.value(card, get.event().player);
    },
    async content(event, trigger, player) {
      await chooseToHide(event.target);
      if (get.type(event.cards[0]) != "equip") {
        return;
      }
      const result = await player.chooseTarget("\u662F\u5426\u6697\u7F6E\u4E00\u540D\u6B66\u5C06\u724C\u5747\u4E3A\u660E\u7F6E\u7684\u89D2\u8272\u7684\u4E00\u5F20\u6B66\u5C06\u724C\uFF1F", (card, player2, target) => {
        return target != player2 && !target.isUnseen(2);
      }).set("ai", (target) => {
        return -get.attitude(_status.event.player, target);
      }).forResult();
      if (result.bool && result.targets && result.targets.length) {
        player.line(result.targets[0], "green");
        await chooseToHide(result.targets[0]);
      }
      return;
      async function chooseToHide(target) {
        let result2;
        if (get.is.jun(target)) {
          result2 = { control: "\u526F\u5C06" };
        } else {
          let choice = "\u4E3B\u5C06";
          const skills = lib.character[target.name2][3];
          for (var i = 0; i < skills.length; i++) {
            var info = get.info(skills[i]);
            if (info && info.ai && info.ai.maixie) {
              choice = "\u526F\u5C06";
              break;
            }
          }
          if (get.character(target.name, 3).includes("buqu")) {
            choice = "\u4E3B\u5C06";
          } else if (get.character(target.name2, 3).includes("buqu")) {
            choice = "\u526F\u5C06";
          }
          result2 = await player.chooseControl("\u4E3B\u5C06", "\u526F\u5C06", () => {
            return _status.event.choice;
          }).set("prompt", "\u6697\u7F6E" + get.translation(event.target) + "\u7684\u4E00\u5F20\u6B66\u5C06\u724C").set("choice", choice).forResult();
        }
        if (result2.control == "\u4E3B\u5C06") {
          target.hideCharacter(0);
        } else {
          target.hideCharacter(1);
        }
        target.addTempSkill("qingcheng_ai");
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          if (target.hp <= 0) {
            return -5;
          }
          if (player.getStat().skill.gz_qingcheng) {
            return 0;
          }
          if (!target.hasSkillTag("maixie")) {
            return 0;
          }
          if (get.attitude(player, target) >= 0) {
            return 0;
          }
          if (player.hasCard(function(card) {
            return get.tag(card, "damage") && player.canUse(card, target, true, true);
          }, void 0)) {
            if (target.maxHp > 3) {
              return -0.5;
            }
            return -1;
          }
          return 0;
        }
      }
    }
  }
};
export {
  normal_default as default
};
