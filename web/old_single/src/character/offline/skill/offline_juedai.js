import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  zj_juxian: {
    trigger: {
      player: ["damageBegin3", "loseBefore"]
    },
    usable: 20,
    //红桃七惨案
    filter(event, player) {
      if (event.name === "damage") {
        return player.countCards("h") === 1;
      }
      return event.cards.length && event.cards.someInD("he");
    },
    prompt2(event, player) {
      if (event.name === "damage") {
        return "\u9632\u6B62\u6B64\u4F24\u5BB3";
      }
      return `\u5373\u5C06\u5931\u53BB${get.translation(event.cards.filterInD("he"))}\uFF0C\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u9632\u6B62\u4E4B`;
    },
    check(event, player) {
      if (event.name === "damage") {
        return true;
      }
      if (player.hp <= 1) {
        return false;
      }
      return event.cards.filterInD("he").reduce((sum, card) => sum + player.getUseValue(card), -10) > 0;
    },
    async content(event, trigger, player) {
      if (trigger.name === "damage") {
        trigger.cancel();
        return;
      }
      await player.loseHp();
      if (trigger.cards.everyInD("he")) {
        trigger.cancel();
      } else {
        for (let i = 0; i < trigger.cards.length; i++) {
          const pos = get.position(trigger.cards[i]);
          if ("he".includes(pos)) {
            trigger.cards.splice(i--, 1);
          }
        }
      }
    }
  },
  zj_lijun: {
    trigger: {
      player: ["phaseZhunbeiBegin", "phaseJieshuBegin"]
    },
    filter(event, player) {
      if (event.name === "phaseZhunbei") {
        return game.hasPlayer((current) => current.isDamaged());
      }
      return !player.getHistory("lose", (evt) => evt.type === "discard").length;
    },
    async cost(event, trigger, player) {
      if (trigger.name === "phaseZhunbei") {
        event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4EFB\u610F\u540D\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C", (card, player2, target) => target.isDamaged(), [1, Infinity]).set("ai", (target) => get.attitude(get.player(), target)).forResult();
      } else {
        event.result = await player.chooseBool(get.prompt(event.skill), "\u56DE\u590D1\u70B9\u4F53\u529B").forResult();
      }
    },
    async content(event, trigger, player) {
      if (trigger.name === "phaseZhunbei") {
        await game.asyncDraw(event.targets.sortBySeat(player));
      } else {
        await player.recover();
      }
    }
  },
  zj_duanbing: {
    audio: "duanbing",
    trigger: {
      player: ["useCard2", "useCardToPlayered"],
      source: "damageSource"
    },
    filter(event, player) {
      var _a;
      if (event.name === "damage") {
        if (get.distance(player, event.player) > 1) {
          return false;
        }
        return player.getHistory("sourceDamage", (evt) => evt.player === event.player).indexOf(event) === 0;
      }
      if (((_a = event.card) == null ? void 0 : _a.name) !== "sha") {
        return false;
      }
      if (event.name === "useCard") {
        return game.hasPlayer((current) => !event.targets.includes(current) && get.distance(player, current) <= 1 && lib.filter.targetEnabled2(event.card, event.player, current));
      }
      return !event.getParent().directHit.includes(event.target) && get.distance(player, event.target) <= 1;
    },
    async cost(event, trigger, player) {
      if (trigger.name === "useCard") {
        event.result = await player.chooseTarget(`###${get.prompt(event.skill)}###\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u4E00\u4E2A\u76EE\u6807`, (card, player2, target) => {
          const { sourcex, card: cardx } = get.event();
          return !sourcex.includes(target) && get.distance(player2, target) <= 1 && lib.filter.targetEnabled2(cardx, player2, target);
        }).set("sourcex", trigger.targets).set("ai", (target) => {
          const { player: player2, card } = get.event();
          return get.effect(target, card, player2, player2);
        }).set("card", trigger.card).setHiddenSkill(event.skill).forResult();
      } else {
        event.result = {
          bool: true,
          targets: [trigger[trigger.name === "damage" ? "player" : "target"]]
        };
      }
    },
    async content(event, trigger, player) {
      var _a;
      switch (trigger.name) {
        case "useCard": {
          if (!event.isMine() && !event.isOnline()) {
            await game.delayx();
          }
          trigger.targets.addArray(event.targets);
          break;
        }
        case "damage": {
          await player.draw();
          break;
        }
        default: {
          const id = trigger.target.playerid;
          const map = trigger.getParent().customArgs;
          (_a = map[id]) != null ? _a : map[id] = {};
          if (typeof map[id].shanRequired === "number") {
            map[id].shanRequired++;
          } else {
            map[id].shanRequired = 2;
          }
          break;
        }
      }
    },
    ai: {
      effect: {
        directHit_ai: true,
        skillTagFilter(player, tag, arg) {
          if (arg.card.name !== "sha" || arg.target.countCards("h", "shan") > 1 || get.distance(player, arg.target) > 1) {
            return false;
          }
        },
        player_use(card, player, target, current, isLink) {
          if (!isLink && card.name === "sha") {
            if (player._reduanbingtmp) {
              return;
            }
            player._reduanbingtmp = true;
            if (get.effect(target, card, player, player) <= 0) {
              delete player._reduanbingtmp;
              return;
            }
            if (game.hasPlayer((current2) => current2 !== target && get.distance(player, current2) <= 1 && player.canUse(card, current2) && get.effect(current2, card, player, player) > 0)) {
              delete player._reduanbingtmp;
              return [1, 1];
            }
            delete player._reduanbingtmp;
          }
        }
      }
    }
  },
  zj_fenxun: {
    audio: "fenxun",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target !== player;
    },
    async content(event, trigger, player) {
      const target = event.target;
      player.markAuto("fenxun2", [target]);
      player.addTempSkill("fenxun2");
    },
    ai: {
      order: 4,
      result: {
        player(player, target) {
          if (get.distance(player, target) <= 1) {
            return 0;
          }
          const hs = player.getCards("h", "shunshou");
          if (hs.length && player.canUse(hs[0], target, false)) {
            return 1;
          }
          const geteff = (current) => player.canUse("sha", current, false, true) && get.effect(current, { name: "sha" }, player, player) > 0;
          if (player.hasSha() && geteff(target)) {
            const num = game.countPlayer((current) => current !== player && get.distance(player, current) <= 1 && geteff(current));
            if (num === 0) {
              if (game.hasPlayer((current) => player.canUse("sha", current) && geteff(current) && current !== target)) {
                return 1;
              }
            } else if (num === 1) {
              return 1;
            }
          }
          return 0;
        }
      }
    }
  },
  zj_dangxian: {
    audio: "dangxian",
    trigger: {
      player: "phaseBegin"
    },
    forced: true,
    async content(event, trigger, player) {
      var _a;
      const cards = Array.from(ui.discardPile.childNodes).filter((card) => card.name === "sha");
      if (cards.length) {
        const result = await player.chooseButton(["\u83B7\u5F97\u4E00\u5F20\u6740", cards], true).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
          await player.gain(result.links, "gain2");
        }
      }
      game.updateRoundNumber();
      trigger.phaseList.splice(trigger.num, 0, `phaseUse|${event.name}`);
    },
    mod: {
      targetInRange(card, player) {
        const evt = get.event().getParent("phaseUse", true);
        if (evt == null ? void 0 : evt._extraPhaseReason) {
          return true;
        }
      }
    }
  },
  zj_fuli: {
    audio: "refuli",
    skillAnimation: true,
    animationColor: "soil",
    limited: true,
    enable: "chooseToUse",
    filter(event, player) {
      if (event.type !== "dying") {
        return false;
      }
      if (player !== event.dying) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recoverTo(2);
      await player.draw(2);
      const next = player.insertPhase();
      next.phaseList = ["phaseUse"];
    },
    ai: {
      order: 3,
      save: true,
      skillTagFilter(player, arg, target) {
        return player === target;
      },
      result: { player: 10 },
      threaten(player, target) {
        if (!target.storage.zj_fuli) {
          return 0.9;
        }
      }
    }
  },
  //绝代智将
  //张虎乐綝
  zj_cuijian: {
    audio: "cuijian",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.zj_cuijian.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target !== player && target.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const target = event.target;
      const { cards } = await target.showHandcards().forResult();
      const gains = cards.filter((card) => get.name(card, target) === "shan" || get.subtype(card) === "equip2");
      if (gains == null ? void 0 : gains.length) {
        await player.gain(gains, "give", target, "bySelf");
      }
      if (!player.hasHistory("gain", (evt) => evt.getParent() === event)) {
        await player.draw(2);
      }
    },
    ai: {
      order: 4,
      result: {
        target(player, target) {
          return target.countCards("h") * -0.5;
        }
      }
    }
  },
  zj_porui: {
    audio: "dcporui",
    trigger: {
      global: "phaseJieshuBegin"
    },
    filter(event, player) {
      if (player === event.player) {
        return false;
      }
      if (player.countMark("zj_porui_round") >= 2 || player.countCards("he") <= 1) {
        return false;
      }
      return game.hasPlayer((current) => {
        if (current === player) {
          return false;
        }
        return current.hasHistory("lose", (evt) => evt.cards2.length > 0);
      });
    },
    async cost(event, trigger, player) {
      const map = /* @__PURE__ */ new Map();
      game.countPlayer((current) => {
        if (current === player) {
          return false;
        }
        const num = current.getHistory("lose").reduce((sum, evt) => {
          var _a;
          if ((_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.length) {
            return sum + evt.cards2.length;
          }
          return sum;
        }, 1);
        map.set(current, Math.min(5, num));
      });
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard(card, player2) {
          return lib.filter.cardDiscardable(card, player2, "zj_porui");
        },
        selectCard: 2,
        position: "he",
        filterTarget(card, player2, target) {
          const { map: map2 } = get.event();
          if (map2.has(target) && map2.get(target) > 1) {
            target.prompt(`\u7834\u9510${map2.get(target)}`);
            return true;
          }
          return false;
        },
        complexTarget: true,
        ai1(card) {
          return 7 - get.value(card);
        },
        ai2(target) {
          const { player: player2, map: map2 } = get.event();
          const num = map2.get(target);
          let eff = get.effect(target, { name: "sha" }, player2, player2);
          if (num > 1 && eff !== 0) {
            eff -= 10 / target.getHp() * Math.pow(2, num);
          }
          return eff * num;
        }
      }).set("map", map).forResult();
    },
    async content(event, trigger, player) {
      player.addTempSkill("zj_porui_round", "roundStart");
      player.addMark("zj_porui_round", 1, false);
      const {
        cards,
        targets: [target]
      } = event;
      await player.modedDiscard(cards);
      const num = Math.min(
        5,
        target.getHistory("lose").reduce((sum, evt) => {
          var _a;
          if ((_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.length) {
            return sum + evt.cards2.length;
          }
          return sum;
        }, 1)
      );
      let count = 0;
      while (count < num) {
        count++;
        const card = new lib.element.VCard({ name: "sha", isCard: true });
        if ((target == null ? void 0 : target.isIn()) && player.canUse(card, target, false)) {
          await player.useCard(card, target);
        }
      }
    },
    subSkill: {
      round: { charlotte: true, onremove: true }
    },
    ai: {
      expose: 0.4,
      threaten: 3.8
    }
  },
  //胡烈
  zj_chengxi: {
    trigger: {
      player: "useCardToPlayer"
    },
    logTarget: "target",
    filter(event, player) {
      var _a;
      return ((_a = event.targets) == null ? void 0 : _a.length) === 1 && event.target.countCards("h");
    },
    check(event, player) {
      return get.effect(event.target, event.card, event.player, player) * get.attitude(player, event.target) >= 0;
    },
    async content(event, trigger, player) {
      var _a;
      const target = trigger.target;
      const { cards } = await target.showHandcards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u4E58\u88AD\u3011`).forResult();
      if (!target.countCards("he")) {
        return;
      }
      const eff = lib.skill.dcshixian.filterx(trigger) ? get.effect(target, trigger.card, trigger.player, target) : 0;
      const result = await target.chooseCard([1, Infinity], "\u91CD\u94F8\u81F3\u5C11\u4E00\u5F20\u724C", true, lib.filter.cardRecastable, "he", "allowChooseAll").set("ai", (card) => {
        var _a2;
        const { player: player2, showCards: cards2, eff: eff2 } = get.event();
        const suit = get.suit(card);
        const selects = (_a2 = ui.selected.cards) != null ? _a2 : [];
        if (eff2 >= 0 && selects.length) {
          return 0;
        }
        if (selects.some((cardx) => get.suit(cardx) === suit) || cards2.every((cardx) => get.suit(cardx) !== suit)) {
          return 4 - get.value(card);
        }
        return 8 - get.value(card);
      }).set("complexCard", true).set("showCards", cards).set("eff", eff).forResult();
      if (result.bool && ((_a = result.cards) == null ? void 0 : _a.length)) {
        await target.recast(result.cards);
        const suits1 = cards.map((card) => get.suit(card)).toUniqued();
        const suits2 = result.cards.map((card) => get.suit(card)).toUniqued();
        const num = suits1.removeArray(suits2).length;
        if (num > 0 && lib.skill.dcshixian.filterx(trigger)) {
          trigger.getParent().effectCount += num;
          game.log(player, "\u4EE4", trigger.card, `\u989D\u5916\u7ED3\u7B97\u4E86${num}\u6B21`);
        }
      }
    }
  },
  zj_zhaoe: {
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      var _a;
      if (!((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) || !_status.currentPhase.countCards("h")) {
        return false;
      }
      return player.hasHistory("lose", (evt) => {
        var _a2;
        return (_a2 = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a2.length;
      });
    },
    skillAnimation: true,
    animationColor: "thunder",
    limited: true,
    logTarget: () => _status.currentPhase,
    check(event, player) {
      if (!_status.currentPhase || get.attitude(player, _status.currentPhase) >= 0) {
        return false;
      }
      return _status.currentPhase.countCards("h") >= game.players.length / 2;
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      player.awakenSkill(event.name);
      const { cards } = await target.showHandcards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u662D\u6076\u3011`).forResult();
      const num = cards.filter((card) => get.is.damageCard(card)).length;
      if (num <= 0) {
        return;
      }
      const result = await player.chooseTarget(`\u4EE4\u81F3\u591A${get.cnNumber(num)}\u540D\u89D2\u8272\u5BF9\u5176\u4F7F\u7528${get.cnNumber(num)}\u5F20\u6740`, [1, num], true).set("ai", (target2) => {
        const { player: player2, targetx } = get.event();
        const card = get.autoViewAs({ name: "sha" }, "unsure");
        if (get.attitude(target2, targetx) >= 0) {
          return 0.1;
        }
        let eff = get.effect(targetx, card, target2, player2);
        if (target2.mayHaveSha(player2, "use", null, "bool")) {
          eff *= 1.5;
        }
        return eff;
      }).set("targetx", target).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
        player.line(result.targets);
        await game.delay(2);
        for (const current of result.targets.sortBySeat(target)) {
          let count = 0;
          while (count < num) {
            count++;
            const result2 = await current.chooseToUse(
              function(card, player2, event2) {
                if (get.name(card) !== "sha") {
                  return false;
                }
                return lib.filter.filterCard.apply(this, arguments);
              },
              `\u662D\u6076\uFF1A\u662F\u5426\u5BF9${get.translation(target)}\u4F7F\u7528\u6740\uFF1F\uFF08${count}/${num}\uFF09`
            ).set("targetRequired", true).set("complexTarget", true).set("filterTarget", function(card, player2, target2) {
              var _a2;
              const { preTarget } = get.event();
              if (target2 !== preTarget && !((_a2 = ui.selected.targets) == null ? void 0 : _a2.includes(preTarget))) {
                return false;
              }
              return lib.filter.targetEnabled.apply(this, arguments);
            }).set("preTarget", target).forResult();
            if (!(result2 == null ? void 0 : result2.bool)) {
              break;
            }
          }
        }
      }
    }
  },
  //诸葛绪
  zj_tuizhi: {
    enable: "chooseToUse",
    hiddenCard(player, name) {
      if (get.type(name) === "basic" && lib.inpile.includes(name) && player.countCards("h")) {
        return true;
      }
    },
    filter(event, player) {
      if (event.responded || !player.countCards("h")) {
        return false;
      }
      for (const i of lib.inpile) {
        if (get.type(i) === "basic" && event.filterCard({ name: i, isCard: true }, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (info[0] !== "basic") {
            return false;
          }
          const card = get.autoViewAs({ name: info[2], nature: info[3] }, "unsure");
          return event.filterCard(card, player, event);
        });
        return ui.create.dialog("\u9000\u5236", [list, "vcard"], "hidden");
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        if (button.link[2] === "shan") {
          return 3;
        }
        const player = _status.event.player;
        if (button.link[2] === "jiu") {
          if (player.getUseValue({ name: "jiu" }) <= 0) {
            return 0;
          }
          if (player.countCards("h", "sha")) {
            return player.getUseValue({ name: "jiu" });
          }
        }
        return player.getUseValue({ name: button.link[2], nature: button.link[3] }) / 4;
      },
      backup(links, player) {
        return {
          filterCard(card, player2) {
            return player2.getCards("h").every((cardx) => {
              if (get.color(cardx) !== get.color(card)) {
                return true;
              }
              return lib.filter.cardDiscardable(cardx, player2);
            });
          },
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            suit: "none",
            number: null,
            isCard: true
          },
          position: "h",
          ignoreMod: true,
          check(card) {
            return player.getCards("h", (cardx) => get.color(cardx) === get.color(card)).reduce((sum, cardx) => sum - get.value(cardx), 10);
          },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("zj_tuizhi");
            const cards = player2.getCards("h", (card) => get.color(card) === get.color(event.result.cards[0]));
            await player2.showCards(cards);
            await player2.discard(cards);
            event.result.card = {
              name: event.result.card.name,
              nature: event.result.card.nature,
              isCard: true
            };
            event.result.cards = [];
            player2.when({
              player: "useCardAfter"
            }).filter((evt) => evt.getParent() === event.getParent()).step(async (event2, trigger2, player3) => {
              if (game.hasPlayer2((current) => current.hasHistory("sourceDamage", (evt) => evt.card === trigger2.card), true)) {
                await player3.draw();
              }
            });
          }
        };
      },
      prompt(links, player) {
        const [_1, _2, name, nature] = links[0];
        return `\u5F03\u7F6E\u4E00\u79CD\u989C\u8272\u7684\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528${get.translation(nature) || ""}${get.translation(name)}`;
      }
    },
    ai: {
      order: 1,
      respondShan: true,
      respondSha: true,
      skillTagFilter(player) {
        if (!player.countCards("h")) {
          return false;
        }
      },
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    }
  },
  zj_qianjun: {
    trigger: {
      global: "useCardAfter"
    },
    filter(event, player) {
      var _a, _b;
      if (event.player === player || ((_a = event.card) == null ? void 0 : _a.name) !== "sha") {
        return false;
      }
      const card = get.autoViewAs({ name: "sha" }, "unsure");
      return (_b = event.targets) == null ? void 0 : _b.some((target) => player.canUse(card, target, false));
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      var _a, _b;
      const next = player.chooseToUse(function(card, player2, event2) {
        if (get.name(card) !== "sha") {
          return false;
        }
        return lib.filter.filterCard.apply(this, arguments);
      }, get.prompt2(event.name)).set("targetRequired", true).set("filterTarget", function(card, player2, target) {
        const { preTargets: targets } = get.event();
        if (!targets.includes(target)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("logSkill", event.name).set("preTargets", trigger.targets);
      const result = await next.forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      const evts = player.getHistory("useCard", (evt) => evt.getParent() === next);
      if (evts.length && ((_b = (_a = evts[0]) == null ? void 0 : _a.targets) == null ? void 0 : _b.length)) {
        const evt = evts[0];
        for (const target of evt.targets) {
          if (!target.hasHistory("damage", (evtx) => evtx.card === evt.card)) {
            await player.discardPlayerCard(target, "he", true);
          }
        }
      }
    }
  },
  zj_guluo: {
    trigger: {
      player: "dying"
    },
    filter(event, player) {
      return !player.countCards("h");
    },
    forced: true,
    async content(event, trigger, player) {
      await player.loseMaxHp();
      await player.recoverTo(1);
    }
  },
  //陆抗
  zj_jueyan: {
    audio: "drlt_jueyan",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasEnabledSlot(1) || player.hasEnabledSlot(2) || player.hasEnabledSlot(5) || player.hasEnabledSlot("horse");
    },
    async content(event, trigger, player) {
      const { control } = await player.chooseToDisable(true).set("ai", (event2, player2, list) => {
        if (list.includes("equip2")) {
          return "equip2";
        }
        if (list.includes("equip1") && player2.countCards("h", (card) => get.name(card, player2) === "sha" && player2.hasUseTarget(card)) - player2.getCardUsable("sha") > 1) {
          return "equip1";
        }
        if (list.includes("equip5") && player2.countCards("h", (card) => get.type2(card, player2) === "trick" && player2.hasUseTarget(card)) > 1) {
          return "equip5";
        }
      }).forResult();
      switch (control) {
        case "equip1":
          player.addTempSkill("zj_jueyan_limit");
          break;
        case "equip2": {
          await player.draw(3);
          const evt = event.getParent("phase", true);
          if ((evt == null ? void 0 : evt.player) === player) {
            for (const [index, phase] of evt.phaseList.entries()) {
              if (index < evt.num) {
                continue;
              }
              if (phase.startsWith("phaseDiscard")) {
                evt.phaseList[index] = phase.replace("phaseDiscard", `skipDiscard-${event.name}`);
              }
            }
          }
          break;
        }
        case "equip3_4":
          player.addTempSkill("zj_jueyan_distance");
          break;
        case "equip5":
          await player.addTempSkills("rejizhi");
          break;
      }
    },
    ai: {
      order: 13,
      result: {
        player(player) {
          if (player.hasEnabledSlot("equip2")) {
            return 1;
          }
          if (player.hasEnabledSlot("equip1") && player.countCards("h", (card) => get.name(card, player) === "sha" && player.hasValueTarget(card)) - player.getCardUsable("sha") > 1) {
            return 1;
          }
          if (player.hasEnabledSlot("equip5") && player.countCards("h", (card) => get.type2(card, player) === "trick" && player.hasUseTarget(card)) > 1) {
            return 1;
          }
          return -1;
        }
      }
    },
    derivation: "rejizhi",
    subSkill: {
      limit: {
        mod: {
          cardUsable: () => Infinity
        },
        mark: true,
        marktext: "\u51B3",
        charlotte: true,
        locked: false,
        intro: {
          name: "\u51B3\u5830 - \u6B66\u5668",
          content: "\u672C\u56DE\u5408\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236"
        }
      },
      distance: {
        trigger: {
          player: "useCard"
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
        },
        mod: {
          targetInRange: () => true
        },
        mark: true,
        marktext: "\u51B3",
        charlotte: true,
        locked: false,
        intro: {
          name: "\u51B3\u5830 - \u5750\u9A91",
          content: "\u672C\u56DE\u5408\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u53EF\u88AB\u54CD\u5E94"
        }
      }
    }
  },
  zj_huairou: {
    audio: "drlt_huairou",
    enable: "phaseUse",
    position: "he",
    filter(event, player) {
      return player.hasCard((card) => get.info("zj_huairou").filterCard(card, player), "he");
    },
    filterCard(card, player) {
      return get.type(card) === "equip" && player.canRecast(card);
    },
    check(card) {
      if (get.position(card) === "e") {
        return 0.5 - get.value(card, get.player());
      }
      if (!get.player().hasEquipableSlot(get.subtype(card))) {
        return 5;
      }
      return 3 - get.value(card);
    },
    async content(event, trigger, player) {
      const next = player.recast(event.cards).set("skill", event.name);
      await next;
      if (game.getGlobalHistory("everything", (evt) => {
        if (evt.name !== "recast") {
          return false;
        }
        return evt.player === player && evt.skill === event.name;
      }).indexOf(next) !== 0) {
        return;
      }
      const cards = get.inpileVCardList((info) => info[0] === "trick" && player.hasUseTarget(info[2]));
      if (!(cards == null ? void 0 : cards.length)) {
        return;
      }
      const result = await player.chooseButton(["\u6000\u67D4\uFF1A\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\uFF1F", [cards, "vcard"]]).set("ai", (button) => get.player().getUseValue(button.link[2])).forResult();
      if (result == null ? void 0 : result.bool) {
        const card = new lib.element.VCard({ name: result.links[0][2], isCard: true });
        if (player.hasUseTarget(card)) {
          await player.chooseUseTarget(card, true);
        }
      }
    },
    discard: false,
    lose: false,
    delay: false,
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  //赵统赵广
  zj_yizan: {
    audio: "yizan_respond_shan",
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      if (get.type(name) !== "basic") {
        return false;
      }
      return player.countCards("esh") > 1;
    },
    filter(event, player) {
      if (player.countCards("hes") < 2) {
        return false;
      }
      for (const name of lib.inpile) {
        if (get.type(name) !== "basic") {
          continue;
        }
        if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
          return true;
        }
        if (name === "sha") {
          for (const nature of lib.inpile_nature) {
            if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
              return true;
            }
          }
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (info[0] !== "basic") {
            return false;
          }
          const card = get.autoViewAs({ name: info[2], nature: info[3] }, "unsure");
          return event.filterCard(card, player, event);
        });
        return ui.create.dialog("\u7FCA\u8D5E", [list, "vcard"], "hidden");
      },
      check(button) {
        const player = _status.event.player;
        const card = { name: button.link[2], nature: button.link[3] };
        if (_status.event.getParent().type !== "phase" || game.hasPlayer((current) => player.canUse(card, current) && get.effect(current, card, player, player) > 0)) {
          switch (button.link[2]) {
            case "tao":
            case "shan":
              return 5;
            case "jiu": {
              if (player.countCards("hes") > 2) {
                return 3;
              }
              return 0;
            }
            case "sha":
              if (button.link[3] === "fire") {
                return 2.95;
              } else if (button.link[3] === "thunder" || button.link[3] === "ice") {
                return 2.92;
              }
              return 2.9;
          }
        }
        return 0;
      },
      backup(links, player) {
        return {
          audio: "zj_yizan",
          filterCard: true,
          selectCard: 2,
          check(card) {
            return 6 - get.value(card);
          },
          viewAs: { name: links[0][2], nature: links[0][3] },
          async precontent(event) {
            event.result.skill = "zj_yizan";
          },
          position: "hes",
          popname: true
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E24\u5F20\u724C\u5F53\u505A${get.translation(links[0][3] || "")}${get.translation(links[0][2])}\u4F7F\u7528\u6216\u6253\u51FA`;
      }
    },
    ai: {
      order() {
        const player = _status.event.player;
        const event = _status.event;
        if (event.filterCard({ name: "jiu" }, player, event) && get.effect(player, { name: "jiu" }) > 0 && player.countCards("hes") > 2) {
          return 3.3;
        }
        return 3.1;
      },
      skillTagFilter(player, tag, arg) {
        if (tag === "fireAttack") {
          return true;
        }
        if (player.countCards("hes") < 2) {
          return false;
        }
      },
      result: {
        player: 1
      },
      respondSha: true,
      respondShan: true,
      fireAttack: true
    }
  },
  zj_shuge: {
    trigger: {
      global: "phaseEnd"
    },
    filter(event, player) {
      if (!player.hasHistory("useSkill", (evt) => evt.skill === "zj_yizan")) {
        return false;
      }
      return game.hasPlayer((current) => current.group === "shu");
    },
    async cost(event, trigger, player) {
      const num = player.getHistory("useSkill", (evt) => evt.skill === "zj_yizan").length;
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, num], (card, player2, target) => target.group === "shu").set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "draw" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      await game.asyncDraw(event.targets);
    }
  },
  zj_zhengui: {
    trigger: {
      global: "phaseEnd"
    },
    filter(event, player) {
      const targets = get.info("zj_zhengui").logTarget(event, player);
      return targets == null ? void 0 : targets.length;
    },
    logTarget(event, player) {
      return game.filterPlayer((current) => {
        if (!current.hasHistory("sourceDamage", (evt) => {
          var _a;
          return ((_a = evt.player) == null ? void 0 : _a.group) === "shu";
        })) {
          return false;
        }
        const card = new lib.element.VCard({ name: "juedou", isCard: true });
        return player.canUse(card, current);
      }).sortBySeat();
    },
    check(event, player) {
      const card = new lib.element.VCard({ name: "juedou", isCard: true });
      const targets = get.info("zj_zhengui").logTarget(event, player);
      return targets.reduce((eff, target) => eff + get.effect(target, card, player, player), 0) > 0;
    },
    async content(event, trigger, player) {
      for (const target of event.targets) {
        const card = new lib.element.VCard({ name: "juedou", isCard: true });
        if (player.canUse(card, target)) {
          await player.useCard(card, target);
        }
      }
    }
  },
  //诸葛瞻
  zj_zhongwang: {
    trigger: {
      player: ["phaseZhunbeiBegin", "phaseEnd"]
    },
    locked: true,
    filter(event, player) {
      var _a;
      return event.name !== "phase" || ((_a = event == null ? void 0 : event.zhongwangMap) == null ? void 0 : _a.has(player));
    },
    async cost(event, trigger, player) {
      var _a, _b, _c;
      if (trigger.name === "phase") {
        const targets = (_b = (_a = trigger.zhongwangMap) == null ? void 0 : _a.get(player)) == null ? void 0 : _b.filter((target) => target == null ? void 0 : target.isIn());
        let num = 0;
        if (player.isMinHandcard()) {
          num++;
        }
        if (player.hasHistory("sourceDamage")) {
          num++;
        }
        if (!player.hasHistory("lose", (evt) => evt.type === "discard")) {
          num++;
        }
        event.result = {
          bool: true,
          cost_data: num >= 2,
          targets: [...targets]
        };
        if (num < 2) {
          event.result.targets.add(player);
        }
        if (!((_c = event.result.targets) == null ? void 0 : _c.length)) {
          event.result.bool = false;
        }
        event.result.targets.sortBySeat();
      } else {
        event.result = {
          bool: true,
          targets: game.filterPlayer((current) => current !== player).sortBySeat()
        };
      }
    },
    async content(event, trigger, player) {
      if (trigger.name === "phase") {
        let doing;
        if (event.cost_data) {
          player.popup("\u4E0D\u8D1F\u4F17\u671B", "fire");
          doing = (target) => target.draw(2);
        } else {
          player.popup("\u6709\u8D1F\u91CD\u6258", "wood");
          doing = (target) => target.loseHp();
        }
        await game.doAsyncInOrder(event.targets, doing);
        return;
      }
      const list = [];
      for (const target of event.targets) {
        const result = await target.chooseCard(`###\u4F17\u671B\uFF1A\u662F\u5426\u76F8\u4FE1${get.translation(player)}\uFF1F###\u5C06\u81F3\u5C11\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876`, [1, Infinity]).set("allowChooseAll", true).set("ai", (card) => {
          var _a;
          const { player: player2, att } = get.event();
          if (att <= 0 || ((_a = ui.selected.cards) == null ? void 0 : _a.length)) {
            return 0;
          }
          if (get.tag(card, "damage") && card.name !== "sha") {
            return 10 - get.value(card);
          }
          return player2.getUseValue(card);
        }).set("att", get.attitude(target, player)).forResult();
        if (result.bool) {
          list.add(target);
          const cards = result.cards;
          target.$throw(cards, 1e3);
          game.log(target, "\u5C06", cards, "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
          await target.lose(cards, ui.cardPile, "insert", "visible");
        }
      }
      const map = trigger.getParent().zhongwangMap || /* @__PURE__ */ new Map();
      map.set(player, list);
      trigger.getParent().zhongwangMap = map;
      await game.delayx(4);
      await player.draw(5);
    }
  },
  zj_fuyin: {
    trigger: {
      target: "useCardToTarget"
    },
    filter(event, player) {
      return event.card.name === "sha";
    },
    forced: true,
    async content(event, trigger, player) {
      const history = game.getGlobalHistory("useCard", (evt) => {
        var _a, _b;
        return ((_a = evt.card) == null ? void 0 : _a.name) === "sha" && ((_b = evt.targets) == null ? void 0 : _b.includes(player));
      });
      if (history.indexOf(trigger.getParent()) === 0) {
        trigger.getParent().excluded.add(player);
      } else {
        player.addTempSkill("zj_fuyin_ranji");
      }
    },
    mod: {
      maxHandcard(player, num) {
        return num + game.countPlayer((current) => current.group === "shu");
      }
    },
    subSkill: {
      ranji: {
        charlotte: true,
        mark: true,
        intro: { content: "\u4E0D\u80FD\u56DE\u590D\u4F53\u529B" },
        trigger: { player: "recoverBefore" },
        forced: true,
        firstDo: true,
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (get.tag(card, "recover")) {
                return "zeroplayertarget";
              }
            }
          }
        }
      }
    }
  },
  //柳隐
  zj_guguo: {
    trigger: {
      target: "useCardToTargeted"
    },
    filter(event, player) {
      var _a;
      if (event.player === player) {
        return false;
      }
      return ((_a = event.card) == null ? void 0 : _a.name) === "sha" || get.type2(event.card) === "trick";
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
      player.when({
        global: "useCardAfter"
      }).filter((evt) => evt === trigger.getParent()).step(async (event2, trigger2, player2) => {
        if (game.hasPlayer2((current) => current.hasHistory("sourceDamage", (evt) => evt.card === trigger2.card), true)) {
          return;
        }
        if (!trigger2.player.countDiscardableCards(player2, "he")) {
          return;
        }
        await player2.discardPlayerCard(trigger2.player, "he", `###\u56FA\u56FD###\u662F\u5426\u5F03\u7F6E${get.translation(trigger2.player)}\u4E00\u5F20\u724C\uFF1F`);
      });
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (player === target) {
            return;
          }
          const bool = get.attitude(target, player) <= 0 && !get.tag(card, "damage");
          return [1, 0.3, 1, bool ? -0.5 : 0];
        }
      }
    }
  },
  //霍弋
  zj_zhongjue: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      if (!game.hasPlayer((current) => current !== player)) {
        return false;
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async cost(event, trigger, player) {
      const targets = game.filterPlayer((current) => current !== player);
      event.result = targets.length > 1 ? await player.chooseTarget("###\u5FE0\u7EDD###\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\u5E76\u83B7\u5F97\u5176\u6B66\u5C06\u724C\u4E0A\u7684\u4E3B\u516C\u6280", true, lib.filter.notMe).set("ai", (target) => get.attitude(get.player(), target) + 0.1).forResult() : {
        bool: true,
        targets
      };
    },
    onremove(player, skill) {
      player.getStorage(skill).forEach((target) => {
        player.removeTip(`${skill}_${target.playerid}`);
      });
      player.setStorage(skill, []);
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      target.addSkill("zj_zhongjue_effect");
      target.markSkillCharacter("zj_zhongjue_effect", player, "\u5FE0\u7EDD", "\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236");
      player.markAuto(event.name, target);
      player.addTip(`${event.name}_${target.playerid}`, `\u5FE0\u7EDD ${get.translation(target)}`);
      const skills2 = target.getStockSkills(true, true).filter((skill) => {
        if (target.hasSkill(skill, null, null, false)) {
          return false;
        }
        const info = get.info(skill);
        return info && info.zhuSkill;
      });
      if (skills2.length) {
        await target.addSkills(skills2);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          cardUsable: () => Infinity
        }
      }
    }
  },
  zj_qingming: {
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      var _a;
      const history = game.getAllGlobalHistory("useCard");
      if (!(history == null ? void 0 : history.length)) {
        return false;
      }
      return (_a = player.getStorage("zj_zhongjue")) == null ? void 0 : _a.some((target) => target.isIn() && target.countCards("h"));
    },
    async cost(event, trigger, player) {
      const targets = player.getStorage("zj_zhongjue").filter((target) => (target == null ? void 0 : target.isIn()) && target.countCards("h"));
      const card = game.getAllGlobalHistory("useCard").slice(-1)[0].card;
      const prompt = `\u4E0E\u4E00\u540D\u201C\u5FE0\u7EDD\u201D\u89D2\u8272\u8FDB\u884C\u8BAE\u4E8B\uFF0C\u4E14\u4F60\u7684\u8BAE\u4E8B\u724C\u6539\u4E3A${get.translation(card)}`;
      if (targets.length > 1) {
        event.result = await player.chooseTarget(get.prompt(event.skill), prompt, (card2, player2, target) => get.event().targets.includes(target)).set("targets", targets).set("ai", (target) => get.attitude(get.player(), target) * target.countCards("h")).forResult();
      } else {
        event.result = await player.chooseBool(get.prompt(event.skill, targets), prompt).forResult();
        event.result.targets = targets;
      }
      event.result.cost_data = card;
    },
    async content(event, trigger, player) {
      var _a;
      const { targets, cost_data: card } = event;
      const next = player.chooseToDebate([player, ...targets]).set("callback", async (event2, trigger2, player2) => {
        var _a2, _b;
        const result = event2.debateResult;
        if (((_b = (_a2 = result.opinions) == null ? void 0 : _a2.filter((color) => {
          var _a3;
          return (_a3 = result[color]) == null ? void 0 : _a3.length;
        })) == null ? void 0 : _b.length) === 1) {
          await player2.draw(2);
          await player2.addSkills("zj_liefa");
          const evt = event2.getParent("phase", true);
          if ((evt == null ? void 0 : evt.player) === player2) {
            for (const [index, phase] of evt.phaseList.entries()) {
              if (index < evt.num) {
                continue;
              }
              if (phase.startsWith("phaseDiscard")) {
                evt.phaseList[index] = phase.replace("phaseDiscard", "skipDiscard-zj_qingming");
              }
            }
          }
        }
      }).set("card", card).set("ai", (card2) => {
        const evt = get.event().getParent(2);
        if (evt.card && get.color(card2) === get.color(evt.card)) {
          return Math.random() + get.sgnAttitude(get.player(), evt.player);
        }
        return Math.random();
      });
      (_a = next.fixedResult) != null ? _a : next.fixedResult = [];
      next.fixedResult.add([player, card]);
      await next;
    },
    derivation: "zj_liefa"
  },
  zj_liefa: {
    enable: "chooseToUse",
    filter(event, player) {
      if (event.type === "wuxie") {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[0] !== "basic") {
          return false;
        }
        const card = get.autoViewAs({ name: info[2], nature: info[3], storage: { liefa: true } }, "unsure");
        return event.filterCard(card, player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const vcards = get.inpileVCardList((info) => {
          if (info[0] !== "basic") {
            return false;
          }
          const card = get.autoViewAs({ name: info[2], nature: info[3], storage: { liefa: true } }, "unsure");
          return event.filterCard(card, player, event);
        });
        return ui.create.dialog("\u70C8\u4F10", [vcards, "vcard"]);
      },
      check(button) {
        if (get.event().getParent().type !== "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3], storage: { liefa: true } });
      },
      backup(links, player) {
        return {
          audio: "zj_liefa",
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: {
              liefa: true
            },
            isCard: true
          },
          filterCard: () => false,
          selectCard: -1,
          async precontent(event, trigger, player2) {
            player2.when({
              player: "useCardAfter"
            }).filter((evt) => evt.getParent() === event.getParent()).step(async (event2, trigger2, player3) => {
              const list = ["\u9009\u9879\u4E00"];
              const choiceList = ["\u5931\u53BB1\u70B9\u4F53\u529B", "\u5F03\u7F6E\u4E24\u5F20\u724C", "\u5931\u53BB\u3010\u70C8\u4F10\u3011"];
              if (player3.countDiscardableCards(player3, "he") > 1) {
                list.push("\u9009\u9879\u4E8C");
              } else {
                choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
              }
              if (player3.hasSkill("zj_liefa", null, null, false)) {
                list.push("\u9009\u9879\u4E09");
              } else {
                choiceList[2] = `<span style="opacity:0.5">${choiceList[2]}</span>`;
              }
              const result = list.length > 1 ? await player3.chooseControl(list).set("choiceList", choiceList).set("ai", () => 1).forResult() : {
                control: list[0]
              };
              switch (result.control) {
                case "\u9009\u9879\u4E00": {
                  await player3.loseHp();
                  break;
                }
                case "\u9009\u9879\u4E8C": {
                  await player3.chooseToDiscard("he", 2, true);
                  break;
                }
                case "\u9009\u9879\u4E09": {
                  await player3.removeSkills("zj_liefa");
                  break;
                }
              }
            });
          }
        };
      },
      prompt(links, player) {
        return `\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}`;
      }
    },
    hiddenCard(player, name) {
      return get.type(name) === "basic";
    },
    ai: {
      order: 6,
      save: true,
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    locked: false,
    mod: {
      playerEnabled(card, player, target) {
        var _a;
        if (((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.liefa) && player === target) {
          return false;
        }
      }
    },
    subSkill: {
      backup: {}
    }
  },
  //姚柯回
  zj_qiangdu: {
    trigger: {
      global: "phaseUseBegin"
    },
    filter(event, player) {
      return event.player !== player;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      await player.draw();
      if (!player.countCards("he")) {
        return;
      }
      await player.chooseToGive(target, "he", true);
      player.when({
        global: ["useCardAfter", "phaseAfter"]
      }).filter((evt, player2) => {
        var _a, _b;
        if (evt.name === "phase") {
          return true;
        }
        if (((_a = evt.targets) == null ? void 0 : _a.length) !== 1 || evt.player !== target) {
          return false;
        }
        return ((_b = evt.card) == null ? void 0 : _b.name) === "sha" || get.type(evt.card) === "trick";
      }).step(async (event2, trigger2, player2) => {
        var _a;
        if (trigger2.name === "phase") {
          return;
        }
        const card = new lib.element.VCard({ name: trigger2.card.name, nature: trigger2.card.nature, isCard: true });
        if (player2.hasUseTarget(card, false)) {
          trigger2.targets.forEach((target2) => {
            target2.prompt("\u7F8C\u7763\u76EE\u6807", "fire");
          });
          const result = await player2.chooseUseTarget(card, "nodistance", false).set("ai", (target2) => {
            var _a2;
            if (get.event().name === "chooseBool") {
              const { targets2, card: card3, player: player4, preTargets: preTargets2 } = target2;
              let eff2 = 0;
              targets2.forEach((target22) => {
                eff2 += get.effect(target22, card3, player4, player4);
              });
              if (!targets2.containsSome(...preTargets2)) {
                let losehp = get.effect(player4, { name: "losehp" }, player4, player4);
                if (player4.hp <= 1 && losehp < 0) {
                  losehp *= 2;
                }
                eff2 += losehp;
              }
              return eff2 > 0;
            }
            const { player: player3, _get_card: card2 } = get.event();
            const { preTargets } = get.event().getParent();
            let eff = get.effect(target2, card2, player3, player3);
            if (!(preTargets == null ? void 0 : preTargets.includes(target2)) && !((_a2 = ui.selected.targets) == null ? void 0 : _a2.containsSome(...preTargets))) {
              eff += get.effect(player3, { name: "losehp" }, player3, player3);
            }
            return eff;
          }).set("preTargets", trigger2.targets).forResult();
          if ((result == null ? void 0 : result.bool) && !((_a = result.targets) == null ? void 0 : _a.containsAll(...trigger2.targets))) {
            await player2.loseHp();
          }
        }
      });
    }
  },
  //夏侯含
  zj_zhuhui: {
    round: 1,
    trigger: {
      global: "phaseBegin"
    },
    filter(event, player) {
      return event.player.hasSex("male");
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) <= 0;
    },
    async content(event, trigger, player) {
      var _a;
      const choiceList = [
        ["new_qingjian", `${get.translation(player)}\u672C\u8F6E\u83B7\u5F97\u3010\u6E05\u4FED\u3011\uFF0C\u7136\u540E\u4F60\u4EA4\u7ED9\u5176\u81F3\u5C11\u4E00\u5F20\u624B\u724C`],
        ["jijiu", `${get.translation(player)}\u672C\u8F6E\u83B7\u5F97\u3010\u6025\u6551\u3011\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u53D7\u5230\u81F3\u5C111\u70B9\u4F24\u5BB3`]
      ];
      const target = trigger.player;
      const result = await target.chooseButton(["\u70DB\u6666\uFF1A\u9009\u62E9\u4E00\u9879", [choiceList, "textbutton"]], true).set("ai", (button) => {
        const { player: player2, source } = get.event();
        const name = button.link;
        if (name === "new_qingjian") {
          if (!player2.countCards("h")) {
            return 10;
          }
          return get.effect(player2, { name: "shunshou_copy2" }, source, player2);
        }
        return get.damageEffect(player2);
      }).set("source", player).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      await player.addTempSkills(result.links, "roundStart");
      if (result.links[0] === "jijiu") {
        const result2 = await target.chooseNumbers("\u70DB\u6666", [{ prompt: "\u8BF7\u9009\u62E9\u4F60\u8981\u53D7\u5230\u7684\u4F24\u5BB3\u503C", min: 1, max: target.getHp() }], true).set("processAI", () => [1]).forResult();
        if ((_a = result2 == null ? void 0 : result2.numbers) == null ? void 0 : _a.length) {
          await target.damage(result2.numbers[0], target);
        }
      } else if (target.countGainableCards(player, "h")) {
        await target.chooseToGive(`###\u70DB\u6666###\u4EA4\u7ED9${get.translation(player)}\u81F3\u5C11\u4E00\u5F20\u724C`, player, "h", [1, Infinity], true).set("allowChooseAll", true).set("ai", (card) => {
          var _a2;
          if ((_a2 = ui.selected.cards) == null ? void 0 : _a2.length) {
            return 0;
          }
          return 5 - get.value(card);
        });
      }
    },
    derivation: ["new_qingjian", "jijiu"]
  },
  zj_hanci: {
    trigger: {
      global: "changeSkillsAfter"
    },
    getIndex(event, player) {
      var _a;
      if ((_a = event.addSkill) == null ? void 0 : _a.length) {
        return event.addSkill;
      }
      return [];
    },
    filter(event, player) {
      var _a;
      return (_a = event.player) == null ? void 0 : _a.isIn();
    },
    logTarget: "player",
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
      await trigger.player.draw();
    }
  },
  zj_jieyi: {
    trigger: {
      global: "roundStart"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current.hasSex("male") && current !== player && current.countCards("he"));
    },
    intro: {
      content: "\u7ED3\u4F9D\u89D2\u8272\uFF1A$"
    },
    onremove: true,
    async cost(event, trigger, player) {
      player.setStorage(event.skill, [], true);
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => target.hasSex("male") && target !== player2 && target.countCards("he")).set("ai", (target) => get.attitude(get.player(), target) + 0.1).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.chooseToGive(`###\u7ED3\u4F9D###\u4EA4\u7ED9${get.translation(player)}\u81F3\u5C11\u4E00\u5F20\u724C`, true, [1, Infinity], player, "he").set("ai", (card) => {
        var _a;
        if ((_a = ui.selected.cards) == null ? void 0 : _a.length) {
          return 0;
        }
        return 6 - get.value(card);
      }).set("allowChooseAll", true);
      player.markAuto(event.name, target);
      const num = target.getHistory("lose", (evt) => evt.getParent(3) === event).reduce((sum, evt) => {
        var _a;
        const length = ((_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.length) || 0;
        return sum + length;
      }, 0);
      if (target.countCards("h") > num) {
        const result = await player.chooseBool("\u662F\u5426\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u4EE4\u4F60\u672C\u8F6E\u53D1\u52A8\u3010\u7406\u5185\u3011\u6B21\u6570+1\uFF1F").set("choice", false).forResult();
        if (result.bool) {
          await player.loseHp();
          player.addTempSkill("zj_linei_count", "roundStart");
          player.addMark("zj_linei_count", 1, false);
        }
      }
    }
  },
  zj_linei: {
    trigger: {
      global: ["gainAfter", "loseAfter", "loseAsyncAfter"]
    },
    filter(event, player, name, target) {
      if (!player.getStorage("zj_jieyi").includes(target)) {
        return false;
      }
      const num = player.getRoundHistory("useSkill", (evt) => evt.skill === "zj_linei").length;
      if (num > player.countMark("zj_linei_count")) {
        return false;
      }
      return target.countCards("h") > target.hp;
    },
    getIndex(event, player) {
      return game.filterPlayer((current) => {
        var _a, _b;
        return (_b = (_a = event.getg) == null ? void 0 : _a.call(event, current)) == null ? void 0 : _b.length;
      });
    },
    check(event, player, name, target) {
      return get.recoverEffect(target, player, player) > 4;
    },
    logTarget: (_1, _2, _3, target) => target,
    async content(event, trigger, player) {
      const target = event.indexedData;
      const num = Math.min(target.countGainableCards(player, "he"), Math.max(3, target.countCards("h") - target.hp));
      await player.gainPlayerCard(target, num, true, "he", "allowChooseAll");
      await target.recover();
    },
    subSkill: {
      count: {
        charlotte: true,
        onremove: true
      }
    }
  },
  zj_tongxin: {
    trigger: {
      global: "phaseDrawEnd"
    },
    getIndex(event, player) {
      if (event.player === player) {
        return player.getStorage("zj_jieyi");
      }
      return [event.player];
    },
    filter(event, player, name, target) {
      if (event.player === player) {
        if (!(target == null ? void 0 : target.isIn())) {
          return false;
        }
      } else {
        if (!player.getStorage("zj_jieyi").includes(target)) {
          return false;
        }
      }
      return event.player.hasHistory("gain", (evt) => {
        var _a, _b;
        if (evt.getParent(event.name) !== event) {
          return false;
        }
        return ((_a = evt.getParent()) == null ? void 0 : _a.name) === "draw" && ((_b = evt.cards) == null ? void 0 : _b.length);
      });
    },
    logTarget: (_1, _2, _3, target) => target,
    forced: true,
    async content(event, trigger, player) {
      const num = trigger.player.getHistory("gain", (evt) => {
        var _a, _b;
        if (evt.getParent(trigger.name) !== trigger) {
          return false;
        }
        return ((_a = evt.getParent()) == null ? void 0 : _a.name) === "draw" && ((_b = evt.cards) == null ? void 0 : _b.length);
      }).reduce((sum, evt) => sum + evt.cards.length, 0);
      if (num <= 0) {
        return;
      }
      const target = trigger.player === player ? event.indexedData : player;
      await target.draw(num);
    }
  },
  //忠会
  zj_quanwei: {
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return player.countCards("h") && game.hasPlayer((current) => current !== player && current.countCards("h"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard: true,
        position: "h",
        filterTarget(card, player2, target) {
          return target !== player2 && target.countCards("h");
        },
        ai1(card) {
          return Math.random();
        },
        ai2(target) {
          return 10 + get.attitude(get.player(), target);
        }
      }).forResult();
    },
    multitarget: true,
    multiline: true,
    lose: false,
    discard: false,
    async content(event, trigger, player) {
      const {
        cards: [card],
        targets
      } = event;
      await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u6743\u5A01\u3011`);
      await player.chooseToDebate([player, ...targets]).set("callback", async (event2, trigger2, player2) => {
        var _a;
        const result = event2.debateResult;
        if (result.bool && result.opinion === event2.getParent().color) {
          const evt = event2.getParent("phase", true);
          if (!evt) {
            return;
          }
          const list = evt.phaseList.map((name, index) => [index + 1, "", name.split("|")[0]]).filter((info) => {
            if (info[2].startsWith("skip")) {
              return false;
            }
            return info[0] - 1 > evt.num;
          });
          let num = 0;
          while (list == null ? void 0 : list.length) {
            const result2 = await player2.chooseButton([
              `###\u6743\u5A01###\u662F\u5426\u8DF3\u8FC7\u4E00\u4E2A\u9636\u6BB5\uFF1F\uFF08\u5DF2\u8DF3\u8FC7${num}\u4E2A\u9636\u6BB5\uFF09`,
              [
                list,
                (item, type, position, noclick, node) => {
                  const showCard = [item[0], item[1], `lusu_${item[2]}`];
                  node = ui.create.buttonPresets.vcard(showCard, type, position, noclick);
                  node.node.info.innerHTML = `<span style = "color:#ffffff">${item[0]}</span>`;
                  node.node.info.style["font-size"] = "20px";
                  node._link = node.link = item;
                  node._customintro = (uiintro) => {
                    uiintro.add(get.translation(node._link[2]));
                    uiintro.addText(`\u6B64\u9636\u6BB5\u4E3A\u672C\u56DE\u5408\u7B2C${get.cnNumber(node._link[0], true)}\u4E2A\u9636\u6BB5`);
                    return uiintro;
                  };
                  return node;
                }
              ]
            ]).set("ai", (button) => {
              if (["phaseDiscard", "phaseJudge"].includes(button.link[2])) {
                return 1;
              }
              if (button.link[2] === "phaseJieshu") {
                if (player2.hasSkill("zj_quanqing")) {
                  return 0;
                }
                return 1;
              }
              return 0;
            }).set("forceAuto", true).forResult();
            if (result2 == null ? void 0 : result2.bool) {
              const [index, _1, name] = result2.links[0];
              const phase = evt.phaseList[index - 1].replace(name, `skip${name.slice(5)}-zj_quanwei`);
              evt.phaseList[index - 1] = phase;
              list.remove(result2.links[0]);
              num++;
            } else {
              break;
            }
          }
          const targets2 = game.filterPlayer((current) => current.isDamaged());
          if (num <= 0 || targets2.length <= 0) {
            return;
          }
          const result3 = targets2.length > 1 ? await player2.chooseTarget(`###\u6743\u5A01###\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u6062\u590D${get.cnNumber(num)}\u70B9\u4F53\u529B`, true, [1, 2], (card2, player3, target) => target.isDamaged()).set("ai", (target) => get.recoverEffect(target, get.player(), get.player())).forResult() : {
            bool: true,
            targets: targets2
          };
          if (result3 == null ? void 0 : result3.bool) {
            player2.line(result3.targets);
            for (const target of result3.targets.sortBySeat()) {
              await target.recover(num);
            }
          }
        } else {
          const color = result.opinions.find((color2) => result[color2].some((info) => info[0] === player2));
          if (!color || !((_a = result == null ? void 0 : result[color]) == null ? void 0 : _a.length)) {
            return;
          }
          const targets2 = result.targets.removeArray(result[color].map((info) => info[0]));
          if (!(targets2 == null ? void 0 : targets2.length)) {
            return;
          }
          const result2 = await player2.chooseBool(`###\u6743\u5A01###\u662F\u5426\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97${get.translation(targets2)}\u7684\u6240\u6709\u624B\u724C`).set(
            "choice",
            player2.maxHp > 1 && targets2.reduce((sum, target) => {
              if (get.attitude(player2, target) > 0) {
                return sum - target.countGainableCards(player2, "h");
              }
              return sum + target.countGainableCards(player2, "h");
            }, 0) > 0
          ).forResult();
          if (result2 == null ? void 0 : result2.bool) {
            await player2.loseMaxHp();
            const cards = [];
            targets2.forEach((target) => {
              if (target.countGainableCards(player2, "h")) {
                cards.addArray(target.getGainableCards(player2, "h"));
              }
            });
            if (cards == null ? void 0 : cards.length) {
              await player2.gain(cards, "giveAuto");
            }
            await game.delayx();
          }
        }
      }).set("color", get.color(card)).set("ai", (card2) => {
        const evt = get.event().getParent(2);
        if (get.color(card2) === (evt == null ? void 0 : evt.color)) {
          return 1 + Math.random();
        }
        return Math.random();
      });
    }
  },
  zj_quanshu: {
    trigger: {
      player: "damageEnd",
      global: "chooseToDebateAfter"
    },
    filter(event, player) {
      return event.name === "damage" || event.targets.includes(player);
    },
    frequent(event, player) {
      return player.countCards("ej");
    },
    async content(event, trigger, player) {
      var _a;
      const num = player.countCards("ej");
      if (num > 0) {
        await player.draw(num);
      }
      if (player.countCards("h") && !player.isDisabledJudge()) {
        const result = await player.chooseCard("###\u6743\u672F###\u84C4\u8C0B\u4E00\u5F20\u724C", true).set("ai", (card) => {
          const player2 = get.player();
          if (player2.hasValueTarget(card)) {
            return player2.getUseValue(card);
          }
          return 0.1;
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
          await player.addJudge({ name: "xumou_jsrg" }, result.cards);
        }
      }
    },
    locked: false,
    mod: {
      maxHandcard(player, num) {
        return num + player.countCards("ej");
      }
    }
  },
  zj_quanqing: {
    trigger: {
      player: "phaseJieshuBegin"
    },
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      var _a, _b;
      return player.countCards("h") && ((_b = (_a = get.info("zj_quanqing")) == null ? void 0 : _a.logTarget(event, player)) == null ? void 0 : _b.length);
    },
    logTarget(event, player) {
      return game.filterPlayer((current) => player.inRange(current) && current.countCards("h"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill, get.info(event.skill).logTarget(trigger, player)), "h").set("ai", (card) => 7 - get.value(card)).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const { cards, targets } = event;
      const result = {
        cards,
        targets,
        skill: "zj_quanwei"
      };
      await player.useResult(result, event);
      const groups = lib.group.slice(0);
      const maxGroup = groups.slice().sort((a, b) => game.countPlayer((current) => current.group === b && get.attitude(player, current) <= 0) - game.countPlayer((current) => current.group === a && get.attitude(player, current) <= 0))[0];
      const result2 = await player.chooseControl(groups.concat(["cancel2"])).set("prompt", "\u6743\u503E\uFF1A\u662F\u5426\u53D8\u66F4\u52BF\u529B\u5E76\u83B7\u5F97\u3010\u4F10\u5F02\u3011\uFF1F").set("ai", () => get.event().choice).set("choice", maxGroup).forResult();
      if (result2.control !== "cancel2") {
        const group = result2.control;
        await player.changeGroup(group);
        player.popup(`${group}2`, get.groupnature(group, "raw"));
        await player.addSkills("zj_qiangyi");
      }
    },
    derivation: "zj_qiangyi"
  },
  zj_qiangyi: {
    zhuSkill: true,
    enable: "chooseToUse",
    viewAsFilter(player) {
      return player.countCards("hes", "ying") > 0;
    },
    filterCard(card) {
      return get.name(card) === "ying";
    },
    position: "hes",
    viewAs: {
      name: "yushijiesui",
      storage: {
        zjfayi: true
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u3010\u5F71\u3011\u5F53\u3010\u7389\u77F3\u7686\u788E\u3011\u5BF9\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u4F7F\u7528",
    check(card) {
      return 5 - get.value(card);
    },
    locked: false,
    mod: {
      playerEnabled(card, player, target) {
        var _a;
        if (!((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.zjfayi)) {
          return;
        }
        if (target.group !== player.group) {
          return false;
        }
      }
    },
    subfrequent: ["gain"],
    group: "zj_qiangyi_gain",
    subSkill: {
      gain: {
        zhuSkill: true,
        trigger: {
          player: "addJudgeAfter"
        },
        filter(event, player) {
          var _a;
          return ((_a = event == null ? void 0 : event.card) == null ? void 0 : _a.name) === "xumou_jsrg";
        },
        frequent: true,
        async content(event, trigger, player) {
          await player.gain(lib.card.ying.getYing(1), "gain2");
        }
      }
    }
  },
  //姜维
  zj_juta: {
    trigger: {
      target: "useCardToTarget",
      player: "useCardAfter"
    },
    filter(event, player, name) {
      var _a;
      if (name === "useCardAfter") {
        return ((_a = event.card) == null ? void 0 : _a.name) === "sha";
      }
      return event.player !== player;
    },
    async cost(event, trigger, player) {
      event.result = {
        bool: true
      };
      if (event.triggername !== "useCardAfter") {
        event.result.targets = [trigger.player];
      }
    },
    locked: true,
    async content(event, trigger, player) {
      if (event.triggername === "useCardAfter") {
        await player.changeSkills(["zj_buji"], ["zj_juta"]);
      } else {
        const target = trigger.player;
        const num = get.distance(player, target);
        const result = target.countDiscardableCards(target, "he") >= num ? await target.chooseToDiscard(`###\u636E\u6C93###\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C\u6216\u4EE4${get.translation(trigger.card)}\u5BF9${get.translation(player)}\u65E0\u6548`, num).set("ai", (card) => {
          const { player: player2, source, numx } = get.event();
          const trigger2 = get.event().getTrigger();
          if (get.effect(source, trigger2.card, player2, player2) < numx) {
            return 0;
          }
          return 5 - get.value(card);
        }).set("numx", num).set("source", player).forResult() : {
          bool: false
        };
        if (!(result == null ? void 0 : result.bool)) {
          trigger.getParent().excluded.add(player);
        }
      }
    },
    mod: {
      globalTo(from, to, current) {
        return current + 1;
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          const distance = get.distance(target, player);
          const cards = player.getCards("he");
          cards.remove(card);
          if (card.cards) {
            cards.removeArray(card.cards);
          } else {
            cards.removeArray(ui.selected.cards);
          }
          if ((cards == null ? void 0 : cards.length) < distance) {
            return "zerotarget";
          }
          return [1, 0, 1, distance * -0.4];
        }
      }
    },
    derivation: "zj_buji"
  },
  zj_buji: {
    trigger: {
      player: "gainAfter",
      global: ["loseAfter", "loseAsyncAfter"]
    },
    filter(event, player) {
      var _a, _b, _c, _d;
      const canUse = (card) => {
        if (player.hasUseTarget(card)) {
          return true;
        }
        return get.info(card).notarget && lib.filter.cardEnabled(card, player);
      };
      if (event.type === "discard") {
        return (_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.some((card) => canUse(card));
      }
      return (_d = event.getg(player)) == null ? void 0 : _d.some((card) => canUse(card));
    },
    async cost(event, trigger, player) {
      const cards = [];
      if (trigger.type === "discard") {
        cards.addArray(trigger.getl(player).cards2);
      } else {
        cards.addArray(trigger.getg(player));
      }
      const canUse = (card) => {
        if (player.hasUseTarget(card)) {
          return true;
        }
        return get.info(card).notarget && lib.filter.cardEnabled(card, player);
      };
      const cardx = cards.filter(canUse);
      const result = await player.chooseButton([get.prompt2(event.skill), cards]).set("filterButton", (button) => get.event().cardx.includes(button.link)).set("cardx", cardx).set("ai", (button) => {
        const player2 = get.player();
        const val = player2.getUseValue(button.link);
        if (player2.hp <= 1 && !get.tag(button.link, "damage")) {
          return 0;
        }
        return val - get.effect(player2, { name: "losehp" }, player2, player2) * 0.5;
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          cards: result.links
        };
      }
    },
    async content(event, trigger, player) {
      const card = event.cards[0];
      await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u4E0D\u6222\u3011`);
      await player.chooseUseTarget(card, true, false);
      if (!player.hasHistory("sourceDamage", (evt) => {
        var _a;
        return ((_a = evt.cards) == null ? void 0 : _a.includes(card)) && evt.getParent(event.name) === event;
      })) {
        await player.loseHp();
      }
    }
  },
  zj_linze: {
    init(player, skill) {
      var _a;
      player.setStorage("kunfen", true);
      const skills2 = [];
      const hp = player.getHp();
      const dhp = player.getDamagedHp();
      if (hp >= dhp) {
        skills2.add("retiaoxin");
      }
      if (hp <= dhp) {
        skills2.add("kunfen");
      }
      const currentSkills = (_a = player == null ? void 0 : player.additionalSkills) == null ? void 0 : _a[skill];
      if (!(currentSkills == null ? void 0 : currentSkills.length) || !currentSkills.containsAll(...skills2) || !skills2.containsAll(...currentSkills)) {
        player.addAdditionalSkill(skill, skills2);
      }
    },
    trigger: { player: ["changeHpAfter", "gainMaxHpAfter", "loseMaxHpAfter"] },
    forced: true,
    popup: false,
    async content(event, trigger, player) {
      get.info(event.name).init(player, event.name);
    },
    derivation: ["retiaoxin", "kunfenx"]
  },
  zj_fuji: {
    trigger: {
      player: "phaseJieshuBegin"
    },
    init(player, skill) {
      player.addSkill("zj_fuji_effect");
    },
    filter(event, player) {
      const bool = game.hasPlayer((current) => current.getSeatNum() > 0);
      const first = game.findPlayer((current) => bool ? current.getSeatNum() === 1 : current === _status.roundStart);
      if (!first) {
        return false;
      }
      return first.hasAllHistory("lose", (evt) => {
        var _a, _b;
        if (evt.type !== "discard" || !((_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.length)) {
          return false;
        }
        return ((_b = evt.getParent("phase", true)) == null ? void 0 : _b.player) === first;
      });
    },
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    check(event, player) {
      return game.hasPlayer((current) => {
        if (get.attitude(player, current) >= 0) {
          return false;
        }
        const num = player.countCards("hs", (card) => get.tag(card, "damage") && player.canUse(card, current)) + 1;
        return current.getHp() <= num;
      });
    },
    async content(event, trigger, player) {
      player.awakenSkill("zj_fuji");
      player.insertPhase();
    },
    subSkill: {
      effect: {
        trigger: {
          source: "dieAfter"
        },
        filter(event, player) {
          const phase = event.getParent("phase", true);
          return (phase == null ? void 0 : phase.skill) === "zj_fuji" && phase.player === player;
        },
        charlotte: true,
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          await player.draw(3);
          await player.recoverTo(player.maxHp);
          player.restoreSkill("zj_fuji");
          game.log(player, "\u91CD\u7F6E\u4E86", "\u3010\u6276\u7A37\u3011");
        }
      }
    }
  },
  zj_jindao: {
    audio: "dcjincui",
    trigger: {
      player: "phaseDrawBegin1"
    },
    forced: true,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      if (player.countCards("h") < 7) {
        await player.drawTo(7);
      }
      if (player.countCards("h", (card) => _status.connectMode || get.number(card) === 7)) {
        const result = await player.chooseCard([1, Infinity], "\u5C55\u793A\u4EFB\u610F\u5F20\u70B9\u6570\u4E3A7\u7684\u624B\u724C\u5E76\u56DE\u590D\u7B49\u91CF\u4F53\u529B", (card) => get.number(card) === 7, "allowChooseAll").set("ai", (card) => 1).forResult();
        if (result.bool) {
          const cards = result.cards;
          await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u5C3D\u9053\u3011`);
          await player.recover(cards.length);
        }
      }
      await player.chooseToGuanxing(7);
    }
  },
  zj_hanshi: {
    audio: "dcqingshi",
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      if (!player.isPhaseUsing()) {
        return false;
      }
      if (player.getStorage("zj_hanshi_used").includes(event.card.name)) {
        return false;
      }
      return player.countCards("he", (card) => get.name(card) === event.card.name);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), (card) => get.name(card) === get.event().cardName).set("cardName", trigger.card.name).set("ai", () => 1).forResult();
    },
    async content(event, trigger, player) {
      await player.showCards(event.cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u6C49\u52BF\u3011`);
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        const stat = player.getStat("card");
        const name = trigger.card.name;
        if (typeof stat[name] === "number") {
          stat[name]--;
        }
      }
      player.addSkill("zj_hanshi_damage");
      player.markAuto("zj_hanshi_damage", trigger.card);
      player.addTempSkill("zj_hanshi_used", "phaseChange");
      player.markAuto("zj_hanshi_used", trigger.card.name);
    },
    subSkill: {
      damage: {
        charlotte: true,
        onremove: true,
        firstDo: true,
        trigger: {
          source: "damageBegin1",
          player: "useCardAfter"
        },
        filter(event, player) {
          return event.card && player.getStorage("zj_hanshi_damage").includes(event.card) && event.notLink();
        },
        async cost(event, trigger, player) {
          if (trigger.name === "damage") {
            trigger.num++;
          } else {
            player.unmarkAuto("zj_hanshi_damage", trigger.card);
          }
        }
      },
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  zj_wuzhe: {
    audio: "dczhizhe",
    enable: "phaseUse",
    limited: true,
    filter(event) {
      return get.inpileVCardList((info) => ["trick", "delay"].includes(info[0])).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => ["trick", "delay"].includes(info[0]));
        return ui.create.dialog("\u6B66\u54F2", [list, "vcard"], "hidden");
      },
      select: [1, 2],
      check(button) {
        if (button.link[2] === "wuxie") {
          return 114;
        }
        return get.player().getUseValue({ name: button.link[2] });
      },
      backup(links, player) {
        return {
          audio: "zj_wuzhe",
          names: links.map((info) => info[2]),
          manualConfirm: true,
          skillAnimation: true,
          animationColor: "fire",
          async content(event, trigger, player2) {
            player2.awakenSkill("zj_wuzhe");
            const { names } = get.info(event.name);
            player2.markAuto("zj_wuzhe_effect", names);
            player2.addSkill("zj_wuzhe_effect");
            game.addGlobalSkill("zj_wuzhe_ai");
          }
        };
      },
      prompt(links, player) {
        return `###\u662F\u5426\u53D1\u52A8\u3010\u6B66\u54F2\u3011\uFF1F###\u5176\u4ED6\u89D2\u8272\u4F7F\u7528${links.map((info) => `\u3010${get.translation(info[2])}\u3011`).join("\u6216")}\u65F6\uFF0C\u4F60\u53EF\u4EE4\u6B64\u724C\u65E0\u6548\uFF0C\u7136\u540E\u4E8E\u6B64\u724C\u7F6E\u5165\u5F03\u724C\u5806\u540E\u83B7\u5F97\u4E4B`;
      }
    },
    ai: {
      order: 9,
      result: {
        player: 1
      }
    },
    subSkill: {
      backup: {},
      effect: {
        audio: "zj_wuzhe",
        trigger: {
          global: "useCard"
        },
        init(player, skill) {
          const list = player.getStorage(skill);
          if (list.length) {
            player.addTip(skill, list.map((name) => `\u6B66\u54F2 ${get.translation(name)}`).join("\n"));
          }
        },
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        filter(event, player) {
          if (event.player === player) {
            return false;
          }
          return player.getStorage("zj_wuzhe_effect").includes(event.card.name);
        },
        prompt2(event, player) {
          return `\u4EE4${get.translation(event.card)}\u65E0\u6548\uFF0C\u7136\u540E\u4E8E\u6B64\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\u83B7\u5F97\u4E4B`;
        },
        check(event, player) {
          var _a;
          if ((_a = event.targets) == null ? void 0 : _a.length) {
            return event.targets.reduce((sum, current) => sum + get.effect(current, event.card, event.player, player), 0) <= 0;
          }
          return get.attitude(player, event.player) <= 0;
        },
        charlotte: true,
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.targets.length = 0;
          trigger.all_excluded = true;
          player.when({
            global: "cardsDiscardAfter"
          }).filter((evt) => {
            if (!evt.cards.someInD("od")) {
              return false;
            }
            const evtx = evt.getParent();
            if (evtx.name !== "orderingDiscard") {
              return false;
            }
            const evtxx = evtx.relatedEvent || evtx.getParent();
            return evtxx.getParent() === (trigger.relatedEvent || trigger.getParent());
          }).step(async (event2, trigger2, player2) => {
            await player2.gain(trigger2.cards.filterInD("od"), "gain2");
          });
        }
      },
      ai: {
        effect: {
          player_use(card, player) {
            if (typeof card === "object" && game.hasPlayer((target) => target.getStorage("zj_wuzhe_effect").includes(card.name) && get.attitude(target, player) < 0)) {
              return "zeroplayertarget";
            }
          }
        }
      }
    }
  },
  zj_jianxi: {
    audio: 2,
    trigger: { player: "damageEnd" },
    frequent: true,
    initSkill(name) {
      game.broadcastAll(() => {
        var _a, _b;
        (_b = (_a = _status).jianxiSkill) != null ? _b : _a.jianxiSkill = {};
      });
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      if (!(name in _status.jianxiSkill)) {
        const characters = _status.characterlist.slice(0);
        const skills2 = [];
        characters.forEach((character) => {
          const skillsx = get.character(character, 3);
          skillsx.forEach((skill) => {
            const info = get.info(skill);
            if (!info || info.charlotte) {
              return false;
            }
            if (info.derivation) {
              let list = info.derivation;
              if (!Array.isArray(list)) {
                list = [list];
              }
              list.forEach((deriSkill) => {
                const infox = get.info(deriSkill);
                if (!infox || infox.charlotte) {
                  return false;
                }
                if (!get.skillInfoTranslation(deriSkill).includes(`\u3010${get.translation(name)}\u3011`)) {
                  return false;
                }
                skills2.add([deriSkill, character]);
              });
            }
            if (!get.skillInfoTranslation(skill).includes(`\u3010${get.translation(name)}\u3011`)) {
              return false;
            }
            skills2.add([skill, character]);
          });
        });
        game.broadcastAll((skills3) => _status.jianxiSkill[name] = skills3, skills2);
      }
      return _status.jianxiSkill[name];
    },
    async content(event, trigger, player) {
      var _a, _b;
      let result = (await player.draw().forResult()).cards;
      if (get.itemtype(result) !== "cards") {
        return;
      }
      await player.showCards(result, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u517C\u4E60\u3011`);
      const name = get.name(result[0]);
      result = await player.chooseButton([
        [
          (dialog) => {
            dialog.add("\u517C\u4E60", "forcebutton");
            dialog.addText(`\u58F0\u660E\u4E00\u4E2A\u542B\u6709\u3010${get.translation(get.event().cardName)}\u3011\u7684\u6280\u80FD\uFF0C\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u4EE4\u4F60\u4F7F\u7528\u57FA\u672C\u724C\u7684\u6570\u503C+1`);
            const caption = ui.create.div(".searcher.caption");
            const input = document.createElement("input").css({
              textAlign: "center",
              border: "solid 2px #294510",
              borderRadius: "6px",
              fontWeight: "bold",
              fontSize: "21px"
            });
            input.type = "text";
            input.placeholder = "\u8BF7\u8F93\u5165\u6280\u80FDid/\u6280\u80FD\u540D";
            input.spellcheck = false;
            const find = ui.create.button(["find", "\u786E\u5B9A"], "tdnodes");
            find.style.display = "inline";
            const updateFind = () => {
              const value = input.value.trim();
              caption.link = value;
              ui.selected.buttons.add(caption);
              ui.create.confirm();
              ui.click.ok();
            };
            find.addEventListener("click", updateFind);
            input.onkeydown = (e) => {
              e.stopPropagation();
              if (e.key === "Enter") {
                updateFind();
              }
            };
            input.onmousedown = (e) => e.stopPropagation();
            caption.append(input, find);
            dialog.content.appendChild(caption);
          },
          "handle"
        ]
      ]).set("cardName", name).set("processAI", () => {
        const skills2 = get.info("zj_jianxi").initSkill(get.event().cardName).filter((skill2) => !game.hasPlayer((current) => current.hasSkill(skill2[0]))).sort((a, b) => {
          const value = (list) => {
            var _a2, _b2;
            const [skill2, name2] = list;
            let value2 = get.skillRank(skill2, "inout") * get.rank(name2, true);
            if (["relonghun", "dunshi", "olfuhun", "mbjuejin", "dcjiushi"].includes(skill2)) {
              value2 *= 24;
            }
            const info = get.info(skill2);
            if ((_a2 = info == null ? void 0 : info.ai) == null ? void 0 : _a2.neg) {
              value2 = 0;
            }
            if ((_b2 = info == null ? void 0 : info.ai) == null ? void 0 : _b2.combo) {
              let skills3 = info.ai.combo;
              if (!Array.isArray(skills3)) {
                skills3 = [skills3];
              }
              if (!skills3.every((skill3) => player.hasSkill(skill3, null, null, false))) {
                value2 = 0;
              }
            }
            return value2;
          };
          return value(b) - value(a);
        });
        const choice = (skills2 == null ? void 0 : skills2.length) ? skills2[0][0] : ["wusheng", "jiang", "hunzi"].randomGet();
        return { bool: true, links: [choice] };
      }).set("switchToAuto", () => {
        var _a2, _b2;
        _status.event.result = "ai";
        (_a2 = _status.event.dialog) == null ? void 0 : _a2.close();
        (_b2 = ui.confirm) == null ? void 0 : _b2.close();
      }).forResult();
      if (!((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        player.addSkill("zj_jianxi_effect");
        player.addMark("zj_jianxi_effect", 1, false);
        return;
      }
      let skill;
      const str = `\u3010${get.translation(name)}\u3011`;
      const [link] = result.links;
      if (link in lib.skill) {
        skill = link;
      } else {
        const skills2 = get.info(event.name).initSkill(name).filter((skill2) => {
          if (game.hasPlayer((current) => current.hasSkill(skill2[0]))) {
            return false;
          }
          return get.translation(skill2[0], "skill") === link;
        });
        if (skills2.length) {
          const result2 = skills2.length === 1 ? { bool: true, links: skills2 } : await player.chooseButton(
            [
              "\u9009\u62E9\u4F60\u8981\u58F0\u660E\u7684\u6280\u80FD",
              [
                skills2,
                (item, type, position, noclick, node) => {
                  node = ui.create.buttonPresets.skill(item, "skill", position, noclick);
                  node._customintro = (uiintro, evt) => {
                    const skill2 = node.link;
                    uiintro.add(get.translation(skill2));
                    if (node.owner) {
                      uiintro.add(`\u6301\u6709\u8005 ${get.slimName(node.owner)}`);
                    }
                  };
                  return node;
                }
              ]
            ],
            true
          ).forResult();
          if ((_b = result2 == null ? void 0 : result2.links) == null ? void 0 : _b.length) {
            skill = Array.isArray(result2.links[0]) ? result2.links[0][0] : result2.links[0];
          }
        }
      }
      if (skill) {
        game.log(player, "\u58F0\u660E\u4E86\u6280\u80FD", `\u3010${get.translation(skill)}\u3011`);
        player.chat(`\u6211\u58F0\u660E\u6280\u80FD\u3010${get.translation(skill)}\u3011`);
        if (get.skillInfoTranslation(skill).includes(str) && !game.hasPlayer((current) => current.hasSkill(skill))) {
          const skills2 = get.info(event.name).initSkill(name);
          const list = skills2.find((info) => info[0] === skill);
          if (list[1]) {
            player.flashAvatar(event.name, list[1]);
          }
          await player.addSkills(skill);
          return;
        }
        game.log("\u53EF\u662F", `\u3010${get.translation(skill)}\u3011`, "\u5E76\u4E0D\u7B26\u5408\u6761\u4EF6\uFF01");
        player.popup("\u676F\u5177");
        await game.delay();
      }
      player.addMark("zj_jianxi_effect", 1, false);
    },
    ai: {
      maixie: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (target.hp > 1 || target.hasSkillTag("save", true, target)) {
              return [1, 0.7];
            }
          }
        }
      }
    },
    //onremove: ["zj_jianxi_effect"],
    //group: "zj_jianxi_effect",
    subSkill: {
      effect: {
        charlotte: true,
        intro: { content: "\u4F7F\u7528\u57FA\u672C\u724C\u7684\u6570\u503C+#" },
        trigger: { player: ["useCard", "respond"] },
        locked: false,
        forced: true,
        filter(event, player) {
          return get.type(event.card) === "basic" && player.hasMark("zj_jianxi_effect");
        },
        async content(event, trigger, player) {
          trigger.baseDamage += player.countMark(event.name);
        }
      }
    }
  },
  zj_zhaofu: {
    audio: 2,
    trigger: { player: ["useCardAfter", "damageBegin4"] },
    forced: true,
    isMinSkill(player) {
      const countSkill = (current) => current.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        if (!info || info.charlotte) {
          return false;
        }
        return true;
      }).length;
      const bool = game.hasPlayer((current) => current.getSeatNum() > 0);
      const first = game.findPlayer((current) => bool ? current.getSeatNum() === 1 : current === _status.roundStart);
      return first && countSkill(player) < countSkill(first);
    },
    filter(event, player) {
      if (event.name === "damage") {
        return event.num > 1;
      }
      if (!get.is.damageCard(event.card)) {
        return false;
      }
      return get.info("zj_zhaofu").isMinSkill(player);
    },
    async content(event, trigger, player) {
      if (trigger.name === "damage") {
        trigger.num = 1;
      } else {
        await player.loseMaxHp();
      }
    },
    mod: {
      aiOrder(player, card, num) {
        const bool = get.info("zj_zhaofu").isMinSkill(player);
        if (bool && get.itemtype(card) === "card" && get.tag(card, "damage")) {
          return Math.min(num, 0);
        }
      },
      aiValue(player, card, num) {
        const bool = get.info("zj_zhaofu").isMinSkill(player);
        if (bool && get.itemtype(card) === "card" && get.tag(card, "damage")) {
          return Math.min(num, 0);
        }
      },
      aiUseful(player, card, num) {
        const bool = get.info("zj_zhaofu").isMinSkill(player);
        if (bool && get.itemtype(card) === "card" && get.tag(card, "damage")) {
          return Math.min(num, 0);
        }
      }
    }
  },
  zj_tuicheng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (event.type === "wuxie") {
        return false;
      }
      if (!player.countCards("hes", (card) => get.is.damageCard(card))) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[0] !== "basic") {
          return false;
        }
        const card = get.autoViewAs({ name: info[2], nature: info[3], storage: { tuicheng: true } }, "unsure");
        return event.filterCard(card, player, event) && game.countPlayer((current) => lib.filter.targetEnabled2(card, player, current)) > 1;
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const vcards = get.inpileVCardList((info) => {
          if (info[0] !== "basic") {
            return false;
          }
          const card = get.autoViewAs({ name: info[2], nature: info[3], storage: { tuicheng: true } }, "unsure");
          return event.filterCard(card, player, event) && game.countPlayer((current) => lib.filter.targetEnabled2(card, player, current)) > 1;
        });
        return ui.create.dialog("\u63A8\u8BDA", [vcards, "vcard"]);
      },
      check(button) {
        if (get.event().getParent().type !== "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3], storage: { tuicheng: true } });
      },
      backup(links, player) {
        return {
          audio: "zj_tuicheng",
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: {
              tuicheng: true
            }
          },
          filterTarget(card, player2, target) {
            if (!card) {
              card = get.card();
            }
            return lib.filter.targetEnabled2(card, player2, target) && lib.filter.targetInRange(card, player2, target);
          },
          filterCard(card, player2) {
            return get.is.damageCard(card);
          },
          selectCard: 1,
          position: "hes",
          selectTarget: 2,
          async precontent(event, trigger, player2) {
            event.getParent().addCount = false;
            player2.when({
              player: "useCardAfter"
            }).filter((evt) => evt.getParent() === event.getParent()).step(async (event2, trigger2, player3) => {
              var _a, _b;
              const targets = trigger2.targets.filter((target) => target.isIn());
              const cards = (_a = trigger2.cards) == null ? void 0 : _a.filterInD("od");
              if (!(targets == null ? void 0 : targets.length) || !(cards == null ? void 0 : cards.length)) {
                return;
              }
              const result = targets.length > 1 ? await player3.chooseTarget(`\u4EE4\u4E00\u540D\u76EE\u6807\u89D2\u8272\u83B7\u5F97${get.translation(cards)}`, true, (card, player4, target) => get.event().targets.includes(target)).set("targets", targets).set("ai", (target) => get.attitude(get.player(), target)).forResult() : {
                bool: true,
                targets
              };
              if ((result == null ? void 0 : result.bool) && ((_b = result.targets) == null ? void 0 : _b.length)) {
                await result.targets[0].gain(cards, "gain2");
              }
            });
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u4F24\u5BB3\u724C\u5F53${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u5BF9\u4E24\u540D\u89D2\u8272\u4F7F\u7528`;
      }
    },
    ai: {
      order: 6,
      result: {
        player: 1
      }
    },
    locked: false,
    mod: {
      cardUsable(card, player, num) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.tuicheng) {
          return Infinity;
        }
      }
    }
  }
};
var offline_juedai_default = skills;
export {
  offline_juedai_default as default
};
