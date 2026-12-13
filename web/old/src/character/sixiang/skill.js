import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //四象封印玄武
  //柯比能
  stdkoujing: {
    audio: "kousheng",
    enable: "phaseUse",
    usable: 1,
    group: ["stdkoujing_effect"],
    selectCard: [1, Infinity],
    position: "hs",
    filterCard: true,
    check(card) {
      return 6 - get.value(card);
    },
    viewAsFilter(player) {
      return player.countCards("hs") > 0;
    },
    viewAs(cards, player) {
      if (cards.length) {
        return {
          name: "sha",
          storage: {
            stdkoujing: player
          }
        };
      }
      return null;
    },
    mod: {
      cardUsable(card, player) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.stdkoujing) {
          return Infinity;
        }
      },
      targetInRange(card, player) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.stdkoujing) {
          return true;
        }
      }
    },
    ai: {
      order: 3,
      result: {
        player: 1
      }
    },
    subSkill: {
      effect: {
        audio: "kousheng",
        trigger: {
          global: ["damageEnd"]
        },
        filter(event, player) {
          var _a, _b;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.stdkoujing) == player;
        },
        async cost(event, trigger, player) {
          const target = trigger.player;
          event.result = await target.chooseBool({
            prompt: `\u5BC7\u65CC\uFF1A\u662F\u5426\u4E0E${get.translation(target)}\u4EA4\u6362\u624B\u724C`,
            choice: target.countCards("h") < player.countCards("h") && get.attitude(target, player) <= 0
          }).forResult();
        },
        logTarget: "player",
        async content(event, trigger, player) {
          await event.targets[0].swapHandcards(player);
        }
      }
    }
  },
  //牛金
  stdcuorui: {
    audio: "cuorui",
    trigger: {
      global: ["phaseBefore"],
      source: ["die"],
      player: ["enterGame"]
    },
    check: () => true,
    frequent: true,
    filter(event, player, name) {
      if (player.countCards("h") >= Math.min(7, game.players.length)) {
        return false;
      }
      if (event.name != "die") {
        return game.phaseNumber == 0 || event.name != "phase";
      }
      return !event.reserveOut;
    },
    async content(event, trigger, player) {
      const num = Math.min(7, game.players.length);
      await player.drawTo(num);
    }
  },
  //甘夫人
  stdzhijie: {
    audio: "mbzhijie",
    trigger: {
      global: ["phaseUseBegin"]
    },
    round: 1,
    filter(event, player) {
      return event.player.countCards("h") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.choosePlayerCard({
        prompt: get.prompt2(event.skill, trigger.player),
        target: trigger.player,
        position: "h",
        ai(button) {
          if (get.attitude(get.player(), get.event().target) > 0) {
            return get.event().target.getUseValue(button.link);
          }
          return 0;
        }
      }).set("target", trigger.player).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        cards: [card],
        targets: [target]
      } = event;
      await player.showCards(card, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u667A\u8BEB\u3011`);
      const type = get.type2(card);
      player.addTempSkill(`${event.name}_effect`, "phaseChange");
      player.setStorage(`${event.name}_effect`, [target, type], true);
    },
    subSkill: {
      effect: {
        audio: "mbzhijie",
        charlotte: true,
        trigger: {
          global: ["useCard"]
        },
        forced: true,
        filter(event, player) {
          const storage = player.getStorage("stdzhijie_effect");
          if (event.player != storage[0]) {
            return false;
          }
          const index = event.player.getHistory("useCard", (evt) => {
            let type = get.type2(evt.card);
            return evt.isPhaseUsing(event.player) && type == storage[1];
          }).indexOf(event) + 1;
          return index > 0 && index < 4;
        },
        async content(event, trigger, player) {
          await player.draw({ nodelay: true });
        },
        intro: {
          markcount: () => 0,
          content(storage) {
            return `${get.translation(storage[0])}\u524D\u4E09\u6B21\u4F7F\u7528${get.translation(storage[1])}\u724C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C`;
          }
        }
      }
    }
  },
  stdshushenx: {
    audio: "mbshushen",
    trigger: {
      global: ["phaseEnd"]
    },
    filter(event, player) {
      var _a;
      return ((_a = player.getStat()) == null ? void 0 : _a.gain) > 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai(target) {
          return get.recoverEffect(target, get.player(), get.player());
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      await event.targets[0].recover();
    }
  },
  //王沈
  stdanran: {
    audio: "clananran",
    trigger: {
      player: ["damageEnd"]
    },
    check: () => true,
    frequent: true,
    async content(event, trigger, player) {
      const num = Math.min(player.countMark(event.name + "_used") + 1, 4);
      await player.draw({ num });
      if (player.countMark(event.name + "_used") < 3) {
        player.addSkill(event.name + "_used");
        player.addMark(event.name + "_used", 1, false);
      }
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true,
        intro: {
          markcount: (storage) => storage + 1,
          content: (storage) => `\u5F53\u524D\u6478\u724C\u6570\uFF1A${storage + 1}`
        }
      }
    }
  },
  stdgaobian: {
    audio: "clangaobian",
    trigger: {
      global: ["phaseEnd"]
    },
    filter(event, player) {
      var _a;
      if (event.player == player) {
        return false;
      }
      const targets = game.filterPlayer2((target) => target.hasHistory("damage"));
      return targets.length == 1 && ((_a = targets[0]) == null ? void 0 : _a.isIn());
    },
    forced: true,
    async content(event, trigger, player) {
      var _a, _b;
      const target = game.findPlayer2((target2) => target2.hasHistory("damage"));
      if (!target) {
        return;
      }
      let discarded = _status.discarded.filter((c) => c.name == "sha");
      let bool = discarded.some((c) => target.hasUseTarget(c));
      let num = get.attitude(target, player);
      let result = bool ? await target.chooseButton({
        createDialog: [
          "\u9009\u62E9\u4E00\u9879",
          [
            [
              ["sha", "\u4F7F\u7528\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u4E00\u5F20\u3010\u6740\u3011"],
              ["re", `\u91CD\u7F6E${get.translation(player)}\u7684\u3016\u5CB8\u7136\u3017`]
            ],
            "textbutton"
          ]
        ],
        forced: true,
        ai(button) {
          const { player: player2, discarded: cards, attitude: num2 } = get.event();
          return {
            sha: Math.max(...cards.map((card) => player2.getUseValue(card))),
            re: num2
          }[button.link];
        }
      }).set("discarded", discarded).set("attitude", num).forResult() : {
        bool: true,
        links: ["re"]
      };
      if (((_a = result.links) == null ? void 0 : _a[0]) == "sha") {
        const result2 = await target.chooseCardButton({
          prompt: "\u544A\u53D8\uFF1A\u8BF7\u9009\u62E9\u5176\u4E2D\u4E00\u5F20\u3010\u6740\u3011\u4F7F\u7528",
          cards: discarded,
          forced: true
        }).set("filterButton", (button) => {
          return get.player().hasUseTarget(button.link);
        }).set("ai", (button) => {
          return get.player().getUseValue(button.link);
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.links) == null ? void 0 : _b.length)) {
          await target.chooseUseTarget(result2.links[0], true, false);
        }
      } else {
        player.refreshSkill("stdanran");
      }
    }
  },
  //曹金玉
  stdyuqi: {
    audio: "yuqi",
    trigger: {
      global: ["damageEnd"]
    },
    filter(event, player) {
      return get.distance(event.player, player) <= player.getHp() && event.player.isIn();
    },
    logTarget: "player",
    check(event, player) {
      return get.effect(event.player, { name: "draw" }, player, player) > 0;
    },
    async content(event, trigger, player) {
      await event.targets[0].draw();
    }
  },
  stdshanshen: {
    audio: "shanshen",
    trigger: {
      global: ["die"]
    },
    filter(event, player) {
      var _a;
      return !event.reserveOut && ((_a = event.reason) == null ? void 0 : _a.source) != player && player.isDamaged();
    },
    logTarget: "player",
    check: () => true,
    async content(event, trigger, player) {
      await player.recover();
    }
  },
  //吕伯奢
  stdfushi: {
    audio: "olfushi",
    enable: ["chooseToUse"],
    viewAsFilter(player) {
      return player.hasCard("sha", "hs");
    },
    selectCard: [1, Infinity],
    filterCard(card, player) {
      return get.name(card) == "sha";
    },
    selectTarget: () => [1, ui.selected.cards.length],
    complexCard: true,
    viewAs: {
      name: "sha"
    },
    group: ["stdfushi_effect"],
    subSkill: {
      effect: {
        trigger: {
          global: ["useCardAfter"]
        },
        forced: true,
        filter(event, player) {
          return event.cards.length > 0 && get.distance(player, event.player) <= 1 && event.player.getHistory("useCard", (evt) => evt.card.name == "sha").indexOf(event) == 0;
        },
        async content(event, trigger, player) {
          await player.gain({
            cards: trigger.cards,
            animate: "gain2"
          });
        }
      }
    }
  },
  //吴珂
  stdanda: {
    audio: "mbanda",
    trigger: {
      global: ["dying"]
    },
    round: 1,
    filter(event, player) {
      var _a;
      return (_a = event.source) == null ? void 0 : _a.isIn();
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      const { targets: [target] } = event;
      const { source } = trigger;
      let result = await source.chooseToGive({
        prompt: `\u4EA4\u7ED9${get.translation(target)}\u4E00\u5F20\u724C\u5426\u5219\u5176\u56DE\u590D1\u70B9\u4F53\u529B`,
        target,
        position: "he",
        ai(card) {
          const { player: player2, target: target2 } = get.event();
          if (get.recoverEffect(target2, player2, player2) > 0) {
            return 0;
          }
          return get.tag(card, "save") ? 5.5 - get.value(card) : 7.5 - get.value(card);
        }
      }).forResult();
      if (!result.bool) {
        await target.recover();
      }
    }
  },
  stdzhuguo: {
    audio: "mbzhuguo",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((target) => target.countCards("h") < 2);
    },
    filterTarget(card, player, target) {
      return target.countCards("h") < 2;
    },
    async content(event, trigger, player) {
      await event.targets[0].drawTo(2);
    }
  },
  //四象封印·朱雀
  //黄舞蝶
  stdshuangrui: {
    audio: "dcshuangrui",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countCards("h");
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      await player.chooseToUse().set("openskilldialog", `###${get.prompt(event.name)}###\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u6740\u3011\u4F7F\u7528`).set("norestore", true).set("_backupevent", `${event.name}_backup`).set("custom", {
        add: {},
        replace: { window() {
        } }
      }).backup(`${event.name}_backup`).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("addCount", false).set("logSkill", event.name);
    },
    /*ai: {
    	effect: {
    		player_use(card, player, target) {
    			const hs = player.countCards("h"),
    				evt = _status.event,
    				selected = ui.selected.cards;
    			if (evt.name == "chooseToUse" && evt.player == player && evt.skill == "stdshuangrui_backup") {
    				if (hs.length - selected.length == target.countCards("h")) {
    					return [1, 0.3];
    				}
    			}
    		},
    	},
    },*/
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        viewAs: {
          name: "sha"
        },
        selectCard: [1, Infinity],
        position: "h",
        precontent(event, trigger, player) {
          player.when("useCard").filter((evt) => evt.getParent() == event.getParent()).step(async (event2, trigger2, player2) => {
            var _a;
            const num = player2.countCards("h");
            if ((_a = trigger2.targets) == null ? void 0 : _a.some((target) => target.countCards("h") === num)) {
              trigger2.directHit.addArray(game.players);
              game.log(trigger2.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
            }
          });
        },
        ai1(card) {
          if (ui.selected.cards.length) {
            return 0;
          }
          return 5 - get.value(card);
        }
      }
    }
  },
  //清河公主
  stdzengou: {
    audio: "mbzengou",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((target) => target.countCards("h"));
    },
    filterTarget(card, player, target) {
      return target.countCards("h");
    },
    async content(event, trigger, player) {
      var _a, _b;
      const { target } = event;
      const cards = target.getCards("h");
      if (!cards.length) {
        delete player.getStat()["stdzengou"];
        return;
      }
      let result;
      if (cards.length <= 2) {
        await player.viewHandcards(target);
        result = { bool: true, links: cards };
      } else {
        result = await player.chooseCardButton(`\u8C2E\u6784\uFF1A\u8BF7\u9009\u62E9\u8981\u5C55\u793A\u7684\u4E24\u5F20\u724C`, 2, true, cards).set("ai", (button) => {
          if (get.type(button.link) == "basic" && !["shan", "du"].includes(get.name(button.link))) {
            return 0;
          }
          return get.value(button.link);
        }).forResult();
        cards.forEach((card) => card.addKnower(player));
      }
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        const shown = result.links;
        await player.showCards(shown, `${get.translation(player)}\u5C55\u793A\u4E86${get.translation(target)}\u7684\u724C`);
        const names = shown.map((card) => get.name(card, target));
        const viewAs = (info) => get.autoViewAs({ name: info[2], nature: info[3], isCard: true });
        const list = get.inpileVCardList((info) => {
          if (info[0] == "basic" && !names.includes(info[2])) {
            return player.hasUseTarget(viewAs(info), false, false);
          }
        });
        if (!list.length) {
          player.popup("\u676F\u5177");
          await target.draw();
          return;
        }
        const result2 = await player.chooseButton([`\u8C2E\u6784\uFF1A\u8BF7\u9009\u62E9\u8981\u89C6\u4E3A\u4F7F\u7528\u7684\u57FA\u672C\u724C`, [list, "vcard"]], true).set("viewAs", viewAs).set("ai", (button) => get.player().getUseValue(get.event().viewAs(button.link))).forResult();
        if ((_b = result2.links) == null ? void 0 : _b.length) {
          await player.chooseUseTarget(viewAs(result2.links[0]), true);
        }
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          return -target.countCards("h");
        }
      }
    }
  },
  stdfeili: {
    audio: "mbfeili",
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      return player.countDiscardableCards(player, "he") > 1 || player.hasSkill("stdzengou") && !player.isTempBanned("stdzengou");
    },
    async cost(event, trigger, player) {
      const list = [`\u5F03\u7F6E\u4E24\u5F20\u724C`, `\u4EE4\u3016\u8C2E\u6784\u3017\u672C\u8F6E\u5931\u6548`];
      const bool1 = player.countDiscardableCards(player, "he") > 1;
      const bool2 = player.hasSkill("stdzengou") && !player.isTempBanned("stdzengou");
      const ai1 = player.countDiscardableCards(player, "he", (card) => 7 - get.value(card)) > 1;
      const ai2 = (() => {
        if (trigger.num >= player.getHp() + player.hujia) {
          return true;
        }
        const curLen = player.actionHistory.length;
        for (let i = curLen - 1; i >= 0; i--) {
          const history = player.actionHistory[i];
          if (history.isMe && !history.isSkipped) {
            return true;
          }
          if (history.isRound) {
            break;
          }
        }
        return false;
      })();
      if (bool1 && bool2) {
        const result = await player.chooseControl("cancel2").set("choiceList", list).set("prompt", get.prompt2(event.skill)).set("choice", ai2 ? 1 : ai1 ? 0 : 2).forResult();
        if ((result == null ? void 0 : result.control) !== "cancel2") {
          event.result = { bool: true, cost_data: result.index };
        }
      } else if (bool1) {
        const result = await player.chooseBool(get.prompt(event.skill), `${list[0]}\uFF0C\u9632\u6B62\u6B64\u6B21\u4F24\u5BB3`).set("choice", ai1).forResult();
        if (result == null ? void 0 : result.bool) {
          event.result = { bool: true, cost_data: 0 };
        }
      } else if (bool2) {
        const result = await player.chooseBool(get.prompt(event.skill), `${list[1]}\uFF0C\u9632\u6B62\u6B64\u6B21\u4F24\u5BB3`).set("choice", ai2).forResult();
        if (result == null ? void 0 : result.bool) {
          event.result = { bool: true, cost_data: 1 };
        }
      }
    },
    async content(event, trigger, player) {
      const index = event.cost_data;
      if (index == 0) {
        await player.chooseToDiscard("he", 2, true);
      } else {
        player.tempBanSkill("stdzengou", "roundStart");
      }
      trigger.cancel();
    }
  },
  //麴义
  stdfuqi: {
    audio: "fuqi",
    global: "stdfuqi_ai",
    subSkill: {
      ai: {
        directHit_ai: true,
        skillTagFilter(player, tag, arg) {
          var _a;
          if (((_a = arg.card) == null ? void 0 : _a.name) == "sha") {
            if (player.hasSkill("stdfuqi")) {
              return get.distance(arg.target, player) == 1;
            }
            if (arg.target.hasSkill("stdfuqi")) {
              return get.distance(player, arg.target) == 1;
            }
          }
        }
      }
    },
    forced: true,
    trigger: {
      global: "useCard"
    },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      if (event.player == player) {
        return event.targets.some((target) => get.distance(target, player) == 1);
      }
      return event.targets.includes(player) && get.distance(event.player, player) == 1;
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.players);
      game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
    }
  },
  stdjiaozi: {
    audio: "jiaozi",
    forced: true,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      return player.isMaxHandcard() && game.getGlobalHistory("everything", (evt) => evt.name == "damage" && evt.source == player).indexOf(event) == 0;
    },
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  //文鸳
  stdkengqiang: {
    audio: "dckengqiang",
    usable: 1,
    trigger: { player: "useCard" },
    filter(event, player) {
      return get.is.damageCard(event.card);
    },
    async cost(event, trigger, player) {
      const list = [`\u6478\u4E24\u5F20\u724C`, `\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4EE4${get.translation(trigger.card)}\u4F24\u5BB3+1`];
      const eff1 = get.effect(player, { name: "wuzhong" }, player, player);
      const eff2 = get.effect(player, { name: "losehp" }, player, player) + Math.max(trigger.targets.map((target) => get.damageEffect(target, player, player)));
      const result = await player.chooseControl("cancel2").set("choiceList", list).set("prompt", get.prompt2(event.skill)).set("choice", eff1 >= eff2 ? 0 : 1).forResult();
      if ((result == null ? void 0 : result.control) != "cancel2") {
        event.result = { bool: true, cost_data: result.index };
      }
    },
    async content(event, trigger, player) {
      const index = event.cost_data;
      if (index == 0) {
        await player.draw(2);
      } else if (index == 1) {
        await player.loseHp();
        game.log(trigger.card, "\u9020\u6210\u7684\u4F24\u5BB3+1");
        trigger.baseDamage++;
      }
    }
  },
  stdshangjue: {
    audio: "dcshangjue",
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    trigger: { player: "dying" },
    check: () => true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recoverTo(player.maxHp);
      if (player.hasSkill("stdkengqiang", null, null, false)) {
        const result = await player.chooseBool(`\u6B87\u51B3\uFF1A\u662F\u5426\u5931\u53BB\u3016\u94FF\u9535\u3017\u91CD\u7F6E\u6B64\u6280\u80FD`).set("choice", false).forResult();
        if (result == null ? void 0 : result.bool) {
          await player.removeSkills("stdkengqiang");
          player.restoreSkill(event.name);
        }
      }
    }
  },
  //许劭
  stdyingmen: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return !player.countExpansions("stdyingmen");
    },
    async content(event, trigger, player) {
      var _a;
      await player.draw(2);
      const result = await player.chooseCard(
        `\u76C8\u95E8\uFF1A\u5C06\u4E24\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u8BBF\u5BA2\u201D`,
        "he",
        true,
        2,
        (card) => ["basic", "trick"].includes(get.type(card))
      ).set("ai", (card) => get.player().getUseValue(card)).forResult();
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        const { cards } = result;
        const next = player.addToExpansion(cards, "give");
        next.gaintag.add(event.name);
        await next;
      }
    },
    intro: {
      markcount: "expansion",
      content: "expansion"
    },
    ai: {
      order: 9,
      result: {
        player: 1
      }
    }
  },
  stdpingjian: {
    enable: ["chooseToUse"],
    hiddenCard(player, name) {
      return player.getExpansions("stdyingmen").some((card) => get.name(card) == name);
    },
    filter(event, player) {
      return player.getExpansions("stdyingmen").some((card) => event.filterCard(get.autoViewAs({ name: get.name(card), nature: get.nature(card) }, "unsure"), player, event));
    },
    chooseButton: {
      dialog(event, player) {
        const cards = player.getExpansions("stdyingmen");
        const list = get.inpileVCardList((info) => {
          return cards.some((card) => get.name(card) == info[2] && get.nature(card) == info[3]);
        });
        return ui.create.dialog("\u8BC4\u9274", [list, "vcard"], "hidden");
      },
      filter(button) {
        const evt = get.event().getParent();
        const link = button.link;
        return evt.filterCard(get.autoViewAs({ name: link[2], nature: link[3] }, "unsure"), get.player(), evt);
      },
      check(button) {
        const link = button.link;
        return get.player().getUseValue(get.autoViewAs({ name: link[2], nature: link[3] }, "unsure"));
      },
      backup(links, player) {
        return {
          filterCard(card, player2) {
            return get.itemtype(card) == "card";
          },
          position: "h",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          log: false,
          async precontent(event, trigger, player2) {
            var _a;
            player2.logSkill("stdpingjian");
            const result = await player2.chooseCardButton(`\u8BC4\u9274\uFF1A\u8BF7\u79FB\u53BB\u4E00\u5F20\u201C\u8BBF\u5BA2\u201D`, true, player2.getExpansions("stdyingmen")).set("ai", (button) => -get.player().getUseValue(button.link)).forResult();
            if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
              await player2.loseToDiscardpile(result.links);
            }
          },
          ai1(card) {
            return 7 - get.value(card);
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A${(get.translation(links[0][3]) || "") + get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    ai: {
      order: 7,
      combo: "stdyingmen",
      result: {
        player: 1
      }
    }
  },
  //张璇
  stdtongli: {
    audio: "tongli",
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      const evtx = event.getParent("phaseUse");
      const num = game.filterPlayer().map((i) => i.getCards("ej").map((card) => get.suit(card))).flat().unique().length;
      return player.isPhaseUsing() && player.getHistory("useCard", (evt) => evt.getParent("phaseUse") == evtx).length == num && ["basic", "trick"].includes(get.type(event.card));
    },
    check(event, player) {
      var _a;
      return !get.tag(event.card, "norepeat") ^ ((_a = event.targets) == null ? void 0 : _a.reduce((sum, i) => sum + get.effect(i, event.card, player, player), 0)) < 0;
    },
    async content(event, trigger, player) {
      trigger.effectCount++;
      game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
    }
  },
  stdshezang: {
    audio: "shezang",
    trigger: { player: "dying" },
    filter(event, player) {
      return player.canMoveCard(
        null,
        true,
        game.filterPlayer((target) => target != player),
        player
      );
    },
    check(event, player) {
      return player.canMoveCard(
        true,
        true,
        game.filterPlayer((target) => target != player),
        player
      );
    },
    async content(event, trigger, player) {
      let num = 0;
      const goon = () => num++ < 4 && player.canMoveCard(
        null,
        true,
        game.filterPlayer((target) => target != player),
        player
      );
      while (goon()) {
        await player.moveCard(
          num < 2,
          game.filterPlayer((target) => target != player),
          player
        ).set("nojudge", true);
      }
    }
  },
  //沮授
  stdjianying: {
    audio: "jianying",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.canMoveCard();
    },
    check(event, player) {
      return player.canMoveCard(true);
    },
    async content(event, trigger, player) {
      const result = await player.moveCard(true).forResult();
      if (result == null ? void 0 : result.card) {
        const { card } = result;
        player.addTempSkill(`${event.name}_draw`, "phaseChange");
        player.markAuto(`${event.name}_draw`, card);
      }
    },
    subSkill: {
      draw: {
        charlotte: true,
        audio: "jianying",
        forced: true,
        trigger: {
          player: "useCard"
        },
        onremove: true,
        filter(event, player) {
          const storage = player.getStorage("stdjianying_draw");
          const check = (card) => get.suit(card) == get.suit(event.card) || get.number(card) == get.number(event.card);
          return storage.some((i) => check(i)) && player.getHistory("useCard", (evt) => check(evt.card) && evt.getParent("phaseUse") == event.getParent("phaseUse")).indexOf(event) == 0;
        },
        async content(event, trigger, player) {
          await player.draw();
        },
        intro: {
          content: "cards"
        }
      }
    }
  },
  stdshibei: {
    audio: "shibei",
    forced: true,
    locked: false,
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    trigger: { player: "damageEnd" },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recover();
    }
  },
  //四象封印·白虎
  //司马徽
  stdjianjie: {
    audio: "jianjie",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target.countCards("he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, 3], (card, player2, target) => {
        return target.countCards("he");
      }).set("ai", (target) => get.attitude(get.player(), target) * target.countCards("he")).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const targets = event.targets.sortBySeat();
      const map = /* @__PURE__ */ new Map();
      for (const target of targets) {
        const result = await player.choosePlayerCard(target, `\u8BF7\u9009\u62E9${get.translation(target)}\u8981\u5C55\u793A\u7684\u724C`, "he", true).forResult();
        if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
          map.set(target, result.cards[0]);
        }
      }
      await player.showCards(Array.from(map.values()), get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u8350\u6770\u3011").set("customButton", (button) => {
        const target = get.owner(button.link);
        if (target) {
          button.node.gaintag.innerHTML = target.getName();
        }
      }).set("delay_time", Math.max(2.5, map.size));
      await game.doAsyncInOrder(targets, async (target, index) => {
        const card = map.get(target);
        let vcard;
        switch (get.color(card, target)) {
          case "red":
            vcard = get.autoViewAs({ name: "huogong" }, [card]);
            break;
          case "black":
            vcard = get.autoViewAs({ name: "tiesuo" }, [card]);
            break;
          default:
            return;
        }
        return target.chooseUseTarget(vcard, [card], false);
      });
    }
  },
  stdchenghao: {
    audio: "xinfu_chenghao",
    trigger: { global: "damageBegin3" },
    usable: 1,
    filter(event, player) {
      return event.hasNature();
    },
    check: () => true,
    async content(event, trigger, player) {
      var _a;
      const cards = get.cards(1, true);
      await player.viewCards("\u79F0\u597D\uFF1A\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C", cards);
      const result = await player.chooseTarget(`\u5C06${get.translation(cards)}\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272`, true).set("ai", function(target) {
        const att = get.attitude(_status.event.player, target);
        if (_status.event.enemy) {
          return -att;
        } else if (att > 0) {
          return att / (1 + target.countCards("h"));
        } else {
          return att / 100;
        }
      }).set("enemy", get.value(cards[0], player, "raw") < 0).forResult();
      if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
        const [target] = result.targets;
        player.line(target, "green");
        await target.gain(cards, "draw");
      }
    }
  },
  //郑玄
  stdzhengjing: {
    audio: "zhengjing",
    trigger: { player: "phaseDrawBegin" },
    filter(event, player) {
      return player.countCards("h");
    },
    async content(event, trigger, player) {
      var _a, _b;
      const hs = player.getCards("h");
      const top = get.cards(Math.min(3, hs.length), true);
      const cards = hs.concat(top);
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6574\u7ECF\u3011").set("customButton", (button) => {
        if (!get.owner(button.link)) {
          button.node.gaintag.innerHTML = "\u724C\u5806\u9876";
        }
      }).set("delay_time", Math.min(4, cards.length * 1.5));
      if (game.hasPlayer((target) => target != player)) {
        const map = Object.groupBy(cards, (i) => get.suit(i, player));
        const list = get.addNewRowList(cards, "suit", player);
        const result = await player.chooseButtonTarget({
          createDialog: [
            [
              [[`\u6574\u7ECF\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EE4\u5176\u83B7\u5F97\u5176\u4E2D\u4E00\u79CD\u82B1\u8272\u7684\u724C`], "addNewRow"],
              [
                (dialog) => {
                  dialog.classList.add("fullheight");
                  dialog.forcebutton = false;
                  dialog._scrollset = false;
                },
                "handle"
              ],
              list.map((item) => [Array.isArray(item) ? item : [item], "addNewRow"])
            ]
          ],
          forced: true,
          filterTarget: lib.filter.notMe,
          filterButton(button) {
            return button.links.length > 0;
          },
          ai1(button) {
            const player2 = get.player();
            if (!game.hasPlayer((current) => player2 != current && get.attitude(player2, current) > 0)) {
              return button.links.length;
            }
            return 1 / button.links.length;
          },
          ai2(target) {
            const att = get.attitude(get.player(), target);
            if (att > 0) {
              return att / (1 + target.countCards("h"));
            } else {
              return att / 100;
            }
          }
        }).forResult();
        if (((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
          const suit = result.links[0];
          const target = result.targets[0];
          cards.removeArray(map[suit]);
          player.line(target);
          await target.gain(map[suit]).set("giver", player).set(
            "given",
            map[suit].filter((i) => hs.includes(i))
          ).set("animate", (event2) => {
            const player2 = event2.player;
            const giver = event2.giver;
            const cards2 = event2.cards;
            const given = event2.given;
            const top2 = cards2.removeArray(given);
            if (given.length) {
              giver.$give(given, player2);
            }
            if (top2.length) {
              player2.$gain2(top2, true);
            }
            return 500;
          });
        }
      }
      await player.gain(cards, "gain2");
    }
  },
  //祢衡
  stdkuangcai: {
    audio: "rekuangcai",
    mod: {
      cardUsable(card, player) {
        if (player.isPhaseUsing() && get.event().stdkuangcai < 2) {
          return Infinity;
        }
      },
      targetInRange(card, player) {
        if (player.isPhaseUsing() && get.event().stdkuangcai < 2) {
          return true;
        }
      }
    },
    forced: true,
    onChooseToUse(event) {
      const player = event.player;
      if (!game.online && !event.stdkuangcai && event.type == "phase") {
        event.set("stdkuangcai", player.getHistory("useCard", (evt) => evt.getParent("phaseUse") == event.getParent("phaseUse")).length);
      }
    },
    trigger: { player: "useCard" },
    filter(event, player) {
      if (!player.isPhaseUsing()) {
        return false;
      }
      return player.getHistory("useCard", (evt) => evt.getParent("phaseUse") == event.getParent("phaseUse")).indexOf(event) < 2;
    },
    async content(event, trigger, player) {
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        const stat = player.getStat().card, name = trigger.card.name;
        if (typeof stat[name] == "number") {
          stat[name]--;
        }
      }
      player.when("useCardAfter").filter((evt) => evt == trigger).step(async (event2, trigger2, player2) => {
        if (player2.hasHistory("sourceDamage", (evt) => evt.card === trigger2.card)) {
          await player2.draw();
        } else {
          await player2.chooseToDiscard("he", true);
        }
      });
    }
  },
  stdshejian: {
    audio: "reshejian",
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.player != player && event.targets.length == 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt2(event.skill, trigger.player), "h", 2, "chooseonly").set("ai", (card) => {
        const eff = get.damageEffect(get.event().source, get.player(), get.player());
        if (eff > 0) {
          return 7 - get.value(card);
        }
        return 0;
      }).set("source", trigger.player).forResult();
    },
    async content(event, trigger, player) {
      await player.discard(event.cards);
      const target = trigger.player;
      player.when({ global: "phaseJieshuBegin" }).filter((evt) => evt.getParent("phase") === trigger.getParent("phase")).step(async (event2, trigger2, player2) => {
        if (target.isIn()) {
          player2.line(target);
          await target.damage();
        }
      });
    }
  },
  //马钧
  stdgongqiao: {
    audio: "gongqiao",
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    async content(event, trigger, player) {
      const cards = [];
      const { target } = event;
      let card;
      while (true) {
        card = get.cards(1, true)[0];
        cards.push(card);
        await player.showCards(card, `${get.translation(player)}\u3010\u5DE5\u5DE7\u3011\u4EAE\u51FA\u7684\u7B2C${get.cnNumber(cards.length, true)}\u5F20\u724C`, true).set("clearArena", false);
        if (get.type(card) == "equip") {
          cards.remove(card);
          break;
        }
      }
      game.broadcastAll(ui.clear);
      if (card && target.hasUseTarget(card)) {
        await target.chooseUseTarget(card, true);
      }
      if (cards.length) {
        const hs = target.getCards("h");
        if (hs.length) {
          target.$throw(hs, 1e3);
          game.log(target, "\u5C06", hs, "\u7F6E\u5165\u5904\u7406\u533A");
          await target.lose(hs, ui.ordering);
        }
        await target.gain(cards, "gain2");
      }
    },
    ai: {
      order: 1,
      result: {
        target: 1
      }
    }
  },
  //张奋
  stdwanglu: {
    audio: "dcwanglu",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target.countDiscardableCards(player, "e", (card2) => get.type(card2) == "equip");
    },
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      const result = await player.discardPlayerCard(target, "e", (card) => get.type(card) == "equip", true).forResult();
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        const card = result.cards[0];
        if (get.subtype(card) == "equip1") {
          let num = 1;
          const info = get.info(card, false);
          if (info && info.distance && typeof info.distance.attackFrom == "number") {
            num -= info.distance.attackFrom;
          }
          await target.draw(num);
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target: -1
      }
    }
  },
  //赵嫣
  stdjinhui: {
    audio: "jinhui",
    trigger: { player: "phaseZhunbeiBegin" },
    check: () => true,
    async content(event, trigger, player) {
      var _a, _b;
      const cards = get.cards(3, true);
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u9526\u7ED8\u3011`, true).set("clearArena", false);
      const targets = [player];
      if (game.hasPlayer((target) => target != player)) {
        const result = await player.chooseTarget(`\u9526\u7ED8\uFF1A\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C\uFF08\u4E0D\u80FD\u8FDE\u7EED\u4F7F\u7528\u76F8\u540C\u989C\u8272\u7684\u724C\uFF09`, true, lib.filter.notMe).set("ai", (target) => get.attitude(get.player(), target)).forResult();
        if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
          const [target] = result.targets;
          player.line(target);
          targets.add(target);
        }
      }
      game.broadcastAll(ui.clear);
      const colors = [];
      for (const target of targets) {
        if (cards.some((card) => target.hasUseTarget(card, true, false) && !colors.includes(get.color(card)))) {
          const result = await target.chooseCardButton("\u9526\u7ED8\uFF1A\u8BF7\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C", cards, true).set("filterButton", (button) => {
            return get.event().cards.includes(button.link);
          }).set(
            "cards",
            cards.filter((card) => target.hasUseTarget(card, true, false) && !colors.includes(get.color(card)))
          ).set("ai", (button) => get.player().getUseValue(button.link)).forResult();
          if ((_b = result == null ? void 0 : result.links) == null ? void 0 : _b.length) {
            const [card] = result.links;
            colors.add(get.color(card));
            cards.remove(card);
            await target.chooseUseTarget(card, true, false);
          }
        }
      }
    }
  },
  stdqingman: {
    audio: "qingman",
    forced: true,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      const num = player.countCards("h");
      let num2 = 0;
      for (let i = 1; i <= 5; i++) {
        num2 += player.countEmptySlot(i);
      }
      return num < Math.min(3, num2);
    },
    async content(event, trigger, player) {
      let num2 = 0;
      for (let i = 1; i <= 5; i++) {
        num2 += player.countEmptySlot(i);
      }
      await player.drawTo(Math.min(3, num2));
    }
  },
  //刘理
  stdfuli: {
    audio: "dcfuli",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h");
    },
    manualConfirm: true,
    async content(event, trigger, player) {
      var _a;
      const func = async function(target) {
        await target.showHandcards();
        const hs = target.getDiscardableCards(target, "h", (card) => get.tag(card, "damage") && get.type(card) != "delay");
        if (hs.length) {
          await target.discard(hs);
        }
        if (target != player && target.isDamaged()) {
          await target.recover();
        }
      };
      await func(player);
      if (game.hasPlayer((target) => target != player)) {
        const result = await player.chooseTarget(
          `\u629A\u9ECE\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5C55\u793A\u6240\u6709\u624B\u724C\u5E76\u5F03\u7F6E\u5176\u4E2D\u7684\u6240\u6709\u4F24\u5BB3\u7C7B\u724C\uFF08\u6CA1\u6709\u5219\u4E0D\u5F03\uFF09\u5E76\u56DE\u590D1\u4F53\u529B`,
          true,
          (card, player2, target) => {
            return player2 != target && target.countCards("h");
          }
        ).set("ai", (target) => get.recoverEffect(target, get.player(), get.player())).forResult();
        if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
          const [target] = result.targets;
          player.line(target);
          await func(target);
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          if (game.hasPlayer((target2) => get.recoverEffect(target2, player, player) > 0)) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  stddehua: {
    audio: "dcdehua",
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return player.getHistory("lose").reduce((list, evt) => list.addArray(evt.cards), []).length == 2;
    },
    async cost(event, trigger, player) {
      var _a;
      const list = get.inpileVCardList((info) => {
        if (info[0] != "basic") {
          return false;
        }
        return player.hasUseTarget(get.autoViewAs({ name: info[2], nature: info[3], isCard: true }));
      });
      if (list.length) {
        const result = await player.chooseButton([get.prompt2(event.skill), [list, "vcard"]]).set("ai", (button) => get.player().getUseValue(get.autoViewAs({ name: button.link[2], nature: button.link[3], isCard: true }))).forResult();
        if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
          event.result = {
            bool: true,
            cost_data: result.links[0]
          };
        }
      }
    },
    async content(event, trigger, player) {
      const link = event.cost_data;
      const card = get.autoViewAs({ name: link[2], nature: link[3], isCard: true });
      await player.chooseUseTarget(card, true);
    }
  },
  //珍藏封印
  //张美人
  stdlianrong: {
    trigger: {
      global: ["loseAfter", "loseAsyncAfter"]
    },
    filter(event, player) {
      if (event.type != "discard" || event.getlx === false) {
        return false;
      }
      return game.hasPlayer2(
        (target) => {
          var _a, _b;
          return target != player && ((_b = (_a = event.getl) == null ? void 0 : _a.call(event, target)) == null ? void 0 : _b.cards2.some((card) => get.suit(card) == "heart" && get.position(card, true) == "d"));
        }
      );
    },
    async cost(event, trigger, player) {
      var _a;
      const cards = game.filterPlayer2((target) => target != player).map((target) => {
        var _a2, _b, _c;
        return (_c = (_b = (_a2 = trigger.getl) == null ? void 0 : _a2.call(trigger, target)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.filter((card) => get.suit(card) == "heart" && get.position(card, true) == "d");
      }).flat();
      const result = await player.chooseCardButton(get.prompt2(event.skill), cards, [1, Infinity]).set("ai", (button) => {
        return get.value(button.link, get.player(), "raw");
      }).forResult();
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        event.result = {
          bool: true,
          cost_data: result.links
        };
      }
    },
    async content(event, trigger, player) {
      const cards = event.cost_data;
      await player.gain(cards, "gain2");
    }
  },
  stdyuanzhuo: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((target) => lib.skill.stdyuanzhuo.filterTarget(void 0, player, target));
    },
    filterTarget(card, player, target) {
      return target != player && target.countDiscardableCards(player, "he");
    },
    async content(event, trigger, player) {
      const { target } = event;
      await player.discardPlayerCard(target, "he", true);
      const card = get.autoViewAs({ name: "huogong", isCard: true });
      if (target.canUse(card, player, true, false)) {
        await target.useCard(card, player, false);
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          return -get.effect(target, { name: "guohe_copy2" }, player, player);
        }
      }
    }
  },
  //王美人
  stdbizun: {
    enable: ["chooseToUse"],
    usable: 1,
    onChooseToUse(event) {
      const player = event.player;
      if (!event.stdbizun) {
        const list = get.inpileVCardList((info) => {
          if (!["sha", "shan"].includes(info[2])) {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        event.set("stdbizun", list);
      }
    },
    hiddenCard(player, name) {
      return ["sha", "shan"].includes(name) && player.countCards("hes", (card) => get.type(card, player) == "equip");
    },
    filter(event, player) {
      return player.countCards("hes", (card) => get.type(card, player) == "equip") && event.stdbizun.length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u907F\u5C0A", [event.stdbizun, "vcard"]);
      },
      filter(button) {
        return get.event().getParent().filterCard(get.autoViewAs({ name: button.link[2], nature: button.link[3] }, "unsure"), get.player(), get.event().getParent());
      },
      check(button) {
        const player = get.player();
        return player.getUseValue(get.autoViewAs({ name: button.link[2], nature: button.link[3] }, "unsure"));
      },
      backup(links, player) {
        return {
          popname: true,
          filterCard(card, player2) {
            return get.type(card, player2) === "equip";
          },
          selectCard: 1,
          check(card) {
            return 7 - get.value(card);
          },
          position: "hes",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("stdbizun");
            player2.when({ player: "useCardAfter" }).filter((evt) => evt.getParent() == event.getParent()).step(async (event2, trigger2, player3) => {
              const target = game.findPlayer((targetx) => targetx.canMoveCard() && targetx.isMaxHandcard(true));
              if (target) {
                await target.moveCard();
              }
            });
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u505A${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    }
  },
  stdhuangong: {
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      var _a, _b;
      if (player.countCards("ej")) {
        return false;
      }
      const evt = event.getl(player);
      return ((_a = evt == null ? void 0 : evt.es) == null ? void 0 : _a.length) || ((_b = evt.js) == null ? void 0 : _b.length);
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //庞林
  stdzhuying: {
    trigger: { global: "damageBegin3" },
    filter(event, player) {
      return event.player != player && !event.hasNature() && !event.player.isLinked();
    },
    check(event, player) {
      return get.effect(event.player, { name: "tiesuo" }, player, player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      await target.link(true);
    }
  },
  stdzhongshi: {
    forced: true,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      return player.isLinked() != event.player.isLinked();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  //黄崇
  stdjuxian: {
    trigger: { global: "gainBefore" },
    filter(event, player) {
      return event.player != player && event.cards.some((card) => get.owner(card) == player && "he".includes(get.position(card)));
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
    },
    mod: {
      cardGiftable(card, player, target) {
        if (player != target && get.type(card, null, false) != "equip") {
          return false;
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (card.name == "shunshou") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  stdlijun: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target.countCards("h"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, player.getHp()], (card, player2, target) => {
        return target.countCards("h");
      }).set("ai", (target) => {
        const player2 = get.player(), att = get.attitude(player2, target);
        if (att > 0) {
          return target.countCards("h", (card) => target.hasValueTarget(card, true, false));
        }
        return true;
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const { targets } = event;
      for (const target of targets.sortBySeat()) {
        const result = await player.choosePlayerCard(target, `\u52B1\u519B\uFF1A\u8BF7\u5C55\u793A${get.translation(target)}\u4E00\u5F20\u624B\u724C`, "h", true).forResult();
        if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
          const card = result.cards[0];
          await player.showCards([card], `${get.translation(target)}\u88AB\u5C55\u793A\u7684\u724C`);
          let resultx;
          if (target.hasUseTarget(card, true, false)) {
            resultx = await target.chooseUseTarget(`\u52B1\u519B\uFF1A\u4F7F\u7528${get.translation(card)}\u6216\u8005\u53D6\u6D88\u5E76\u5F03\u7F6E\u4E4B`, card, false).forResult();
          } else {
            resultx = { bool: false };
          }
          if (!resultx.bool) {
            await target.modedDiscard(card);
          }
        }
      }
    }
  },
  //曹熊
  stdwuwei: {
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return player.countCards("he", (card) => get.type(card, player) == "equip" && game.hasPlayer((target) => target.canEquip(card, true)));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard(card, player2) {
          return get.type(card, player2) == "equip";
        },
        filterTarget(card, player2, target) {
          if (get.position(card) == "e" && target == player2) {
            return false;
          }
          return target.canEquip(card, true);
        },
        position: "he",
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target) {
          var _a, _b;
          const card = ui.selected.cards[0], att = get.attitude(get.player(), target), range = target.getAttackRange(), cardrange = 1 - (((_b = (_a = get.info(card, false)) == null ? void 0 : _a.distance) == null ? void 0 : _b.attackFrom) || 0);
          if (att <= 0 && cardrange > range) {
            return get.effect(target, { name: "guohe_copy2" }, get.player(), get.player());
          }
          return att * get.equipValue(card, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const card = event.cards[0], target = event.targets[0], range = target.getAttackRange();
      await target.equip(card);
      const num = target.getAttackRange() - range;
      if (num > 0 && target.countDiscardableCards(player, "he")) {
        await player.discardPlayerCard(target, "he", num, true);
      }
    }
  },
  stdleiruo: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target != player && target.countGainableCards(player, "e"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target != player2 && target.countGainableCards(player2, "e");
      }).set("ai", (target) => {
        if (!get.player().hasShan()) {
          return false;
        }
        return get.effect(target, { name: "shunshou_copy2" }, get.player(), get.player());
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.gainPlayerCard(target, "e", true);
      const card = get.autoViewAs({ name: "sha", isCard: true });
      if (target.canUse(card, player, false, false)) {
        const result = await target.chooseBool(`\u7FB8\u5F31\uFF1A\u662F\u5426\u89C6\u4E3A\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011`).set("choice", get.effect(player, card, target, target) > 0).forResult();
        if (result == null ? void 0 : result.bool) {
          await target.useCard(card, player, false);
        }
      }
    }
  },
  //毛皇后
  stddechong: {
    trigger: { global: "phaseZhunbeiBegin" },
    filter(event, player) {
      return event.player != player && player.countCards("he");
    },
    async cost(event, trigger, player) {
      var _a;
      const result = await player.chooseCard(
        get.prompt2(event.skill, trigger.player),
        "he",
        [1, Infinity],
        (card, player2) => {
          const target = get.event().getTrigger().player;
          return lib.filter.canBeGained(card, target, player2);
        },
        "allowChooseAll"
      ).set("ai", (card) => {
        const player2 = get.player(), target = get.event().getTrigger().player, att = get.attitude(player2, target);
        if (att <= 0) {
          const num = target.countCards("h", (card2) => !target.hasValueTarget(card2));
          if (num >= target.hp) {
            return 6 - get.value(card);
          }
          return 0;
        }
        if (att > 0) {
          return target.getUseValue(card) - 2;
        }
      }).forResult();
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        event.result = {
          bool: true,
          targets: [trigger.player],
          cost_data: result.cards
        };
      }
    },
    async content(event, trigger, player) {
      const cards = event.cost_data, target = event.targets[0];
      await player.give(cards, target);
      player.when({ global: "phaseDiscardBegin" }).filter((evt) => evt.player == target).step(async (event2, trigger2, player2) => {
        if (trigger2.stddechong) {
          return;
        }
        trigger2.set("stddechong", true);
        const target2 = trigger2.player;
        if (target2.countCards("h") >= target2.hp) {
          const result = await player2.chooseBool(`\u5F97\u5BA0\uFF1A\u662F\u5426\u5BF9${get.translation(target2)}\u9020\u62101\u70B9\u4F24\u5BB3`).set("choice", get.damageEffect(target2, player2, player2) > 0).forResult();
          if (result == null ? void 0 : result.bool) {
            await target2.damage();
          }
        }
      });
    }
  },
  stdyinzu: {
    locked: true,
    global: ["stdyinzu_global"],
    subSkill: {
      global: {
        charlotte: true,
        mod: {
          attackRange(player, num) {
            const count = game.countPlayer((current) => current.hasSkill("stdyinzu"));
            if (!count) {
              return;
            }
            const sub = player.countCards("h") - player.hp;
            if (sub > 0) {
              return num + count;
            }
            return num - count;
          }
        }
      }
    }
  },
  //郑聪
  stdqiyue: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && player.hasEquipableSlot(1);
    },
    async content(event, trigger, player) {
      const card = game.createCard2("xuanhuafu", "diamond", 5);
      await player.gain(card, "gain2");
    }
  },
  xuanhuafu_skill: {
    equipSkill: true,
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      const card = event.card;
      if (card.name != "sha" || !event.isFirstTarget) {
        return false;
      }
      return game.hasPlayer(
        (target) => get.distance(target, event.target) == 1 && lib.filter.targetInRange(card, player, target) && lib.filter.targetEnabled2(card, player, target) && !event.targets.includes(target)
      );
    },
    async cost(event, trigger, player) {
      const card = trigger.card;
      const targets = game.filterPlayer(
        (target) => get.distance(target, trigger.target) == 1 && lib.filter.targetInRange(card, player, target) && lib.filter.targetEnabled2(card, player, target) && !trigger.targets.includes(target)
      );
      if (targets.length == 1) {
        event.result = { bool: true, targets };
      } else {
        event.result = await player.chooseTarget(`\u5BA3\u82B1\u65A7\uFF1A\u4E3A${get.translation(card)}\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807`, true, (card2, player2, target) => {
          return get.event().targetsx.includes(target);
        }).set("targetsx", targets).set("ai", (target) => get.effect(target, get.event().getTrigger().card, get.player(), get.player())).forResult();
      }
    },
    async content(event, trigger, player) {
      const { targets } = event;
      trigger.targets.addArray(targets);
    }
  },
  stdjieji: {
    trigger: { source: "damageSource" },
    filter(event, player) {
      var _a;
      return event.player != player && event.player.isIn() && ((_a = event.card) == null ? void 0 : _a.name) == "sha" && player.getHistory("useCard", (evt) => evt.card.name == "sha").indexOf(event.getParent("useCard")) == 0 && event.player.countGainableCards(player, "he");
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      await player.gainPlayerCard(target, "he", true);
      const card = get.autoViewAs({ name: "sha", isCard: true });
      if (target.canUse(card, player, false, false)) {
        await target.useCard(card, player, false, "noai");
      }
    }
  },
  //姜婕
  stdfengzhan: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && player.hasEquipableSlot(1);
    },
    async content(event, trigger, player) {
      const card = game.createCard2("baipishuangbi", "spade", 2);
      await player.gain(card, "gain2");
    }
  },
  baipishuangbi_skill: {
    trigger: { player: "useCardToPlayered" },
    equipSkill: true,
    forced: true,
    filter(event, player) {
      return event.card.name == "sha" && player.differentSexFrom(event.target) && !player.countCards("h");
    },
    async content(event, trigger, player) {
      trigger.getParent().baseDamage++;
    }
  },
  stdruixi: {
    trigger: {
      global: "phaseJieshuBegin"
    },
    filter(event, player) {
      return player.countCards("hes") && player.hasUseTarget(get.autoViewAs({ name: "sha" }, "unsure"), false, false) && player.hasHistory("lose");
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      await player.chooseToUse().set("openskilldialog", `###${get.prompt(event.name)}###\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u4F7F\u7528`).set("norestore", true).set("_backupevent", `${event.name}_backup`).set("custom", {
        add: {},
        replace: { window() {
        } }
      }).backup(`${event.name}_backup`).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("addCount", false).set("logSkill", event.name);
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        filterTarget(card, player, target) {
          return lib.filter.targetEnabled.apply(this, arguments);
        },
        viewAs: {
          name: "sha"
        },
        selectCard: 1,
        position: "hes",
        ai1(card) {
          return 7 - get.value(card);
        }
      }
    }
  },
  //四象封印·青龙
  //标鲍信
  stdyimou: {
    audio: "yimou",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return player.countCards("he") && game.hasPlayer((target) => target != player) && event.num > 0;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard: true,
        position: "he",
        filterTarget: lib.filter.notMe,
        ai1(card) {
          return 1 / Math.max(0.1, get.value(card));
        },
        ai2(target) {
          var player2 = _status.event.player, att = get.attitude(player2, target);
          if (target.hasSkillTag("nogain")) {
            att /= 9;
          }
          return 4 + att;
        }
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        event.result = {
          bool: true,
          cost_data: result.cards,
          targets: result.targets
        };
      }
    },
    async content(event, trigger, player) {
      const target = event.targets[0], cards = event.cost_data;
      await player.give(cards, target);
    }
  },
  stdmutao: {
    audio: "mutao",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target.countCards("h"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target.countCards("h");
      }).set("ai", (target) => get.damageEffect(target, get.player(), get.player())).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.showHandcards();
      if (target.countCards("h", (card) => get.name(card, target) == "sha")) {
        await target.damage();
      }
    }
  },
  //标裴秀
  stdzhitu: {
    enable: "chooseToUse",
    filter(event, player) {
      if (player.countCards("he") < 2) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[0] != "trick") {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2] }, "unsure"), player, event);
      }).length;
    },
    hiddenCard(player, name) {
      if (get.type(name) == "trick" && lib.inpile.includes(name) && player.countCards("he") > 1) {
        return true;
      }
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => info[0] == "trick");
        return ui.create.dialog("\u5236\u56FE", [list, "vcard"]);
      },
      filter(button, player) {
        return get.event().getParent().filterCard({ name: button.link[2] }, player, get.event().getParent());
      },
      check(button) {
        const player = get.player();
        return player.getUseValue({ name: button.link[2] }) + 1;
      },
      backup(links, player) {
        return {
          audio: "fjzhitu",
          filterCard(card, player2) {
            const selected = ui.selected.cards;
            if (!selected.length) {
              return true;
            }
            return get.number(card, player2) + selected.reduce((sum, card2) => sum + get.number(card2, get.player()), 0) <= 13;
          },
          selectCard: [2, Infinity],
          filterOk() {
            const selected = ui.selected.cards;
            if (!selected.length) {
              return false;
            }
            return selected.reduce((sum, card) => sum + get.number(card, get.player()), 0) == 13;
          },
          ai1(card) {
            const player2 = get.player();
            const name = lib.skill.stdzhitu_backup.viewAs.name;
            if (ui.selected.cards.length > 1 || card.name == name) {
              return 0;
            }
            const sum = ui.selected.cards.reduce((sumx, cardx) => sumx + get.number(cardx, player2), 0);
            if (sum + get.number(card, player2) == 13) {
              return 7 - get.value(card);
            }
            return 6 - get.value(card);
          },
          position: "hes",
          popname: true,
          viewAs: { name: links[0][2] }
        };
      },
      prompt(links, player) {
        return "\u5C06\u81F3\u5C11\u4E24\u5F20\u70B9\u6570\u548C\u7B49\u4E8E13\u7684\u724C\u5F53\u4F5C" + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  //标杨彪
  stdyizheng: {
    audio: "yizheng",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target.hp >= player.hp && player.canCompare(target));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target.hp >= player2.hp && player2.canCompare(target);
      }).set("ai", (target) => {
        const player2 = get.player(), hs = player2.getCards("h").sort(function(a, b) {
          return b.number - a.number;
        }), ts = target.getCards("h").sort(function(a, b) {
          return b.number - a.number;
        }), eff = get.damageEffect(target, player2, player2);
        if (hs[0].number > ts[0].number) {
          return eff;
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (!player.canCompare(target)) {
        return;
      }
      const result = await player.chooseToCompare(target).forResult();
      if (result.winner) {
        const winner = result.winner, loser = winner == player ? target : player;
        winner.line(loser);
        await loser.damage(winner);
      }
    }
  },
  stdrangjie: {
    audio: "rangjie",
    trigger: {
      player: "damageEnd"
    },
    filter(event, player) {
      return player.canMoveCard() && event.num > 0;
    },
    check(event, player) {
      return player.canMoveCard(true);
    },
    async content(event, trigger, player) {
      player.moveCard(true);
    }
  },
  //标皇甫嵩
  stdtaoluan: {
    audio: "sptaoluan",
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player.countCards("he") && event.player != player;
    },
    async cost(event, trigger, player) {
      var _a;
      const result = await player.chooseCard(get.prompt2(event.skill, trigger.player), "he").set("ai", (card) => {
        const target = get.event().getTrigger().player, att = get.attitude(get.player(), target), shan = target.countCards("h", "shan");
        if (att < 0 && shan.length) {
          return (card.name == "shan" ? 8 : 6) - get.value(card);
        }
        return 0;
      }).forResult();
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        event.result = {
          bool: true,
          cost_data: result.cards,
          targets: [trigger.player]
        };
      }
    },
    async content(event, trigger, player) {
      const cards = event.cost_data, target = trigger.player;
      await player.give(cards, target);
      await target.showHandcards();
      await target.modedDiscard(target.getCards("h", (card) => get.name(card, target) == "shan"));
    }
  },
  //标笮融
  stdcansi: {
    audio: "dccansi",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countCards("he") && game.hasPlayer((target) => player.inRange(target));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(`\u6B8B\u8086\uFF1A\u4EE4\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9\u5176\u4F9D\u6B21\u4F7F\u7528\u3010\u6740\u3011,\u3010\u51B3\u6597\u3011`, true, (card, player2, target) => {
        return player2.inRange(target);
      }).set("ai", (target) => {
        const cards = [get.autoViewAs({ name: "sha", isCard: true }), get.autoViewAs({ name: "juedou", isCard: true })];
        return cards.reduce((eff, card) => eff + get.effect(target, card, get.player(), get.player()), 0);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const { bool } = await target.gainPlayerCard(player, "he", true).forResult();
      if (!bool) {
        return;
      }
      await game.delayx();
      for (let name of ["sha", "juedou"]) {
        const card = get.autoViewAs({ name, isCard: true });
        if (player.canUse(card, target, false, false)) {
          await player.useCard(card, target, false);
        }
      }
    }
  },
  //标庞德公
  stdlingjian: {
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return player.getHistory("useCard", (evt) => {
        var _a;
        return ((_a = evt.card) == null ? void 0 : _a.name) == "sha";
      }).indexOf(event) == 0 && !player.hasHistory("sourceDamage", (evt) => evt.card && evt.getParent("useCard") === event) && player.hasSkill("stdmingshi", null, false, false) && player.awakenedSkills.includes("stdmingshi");
    },
    forced: true,
    async content(event, trigger, player) {
      player.restoreSkill("stdmingshi");
      player.popup("\u660E\u8BC6");
      game.log(player, "\u6062\u590D\u4E86\u6280\u80FD", "#g\u3010\u660E\u8BC6\u3011");
    },
    ai: { combo: "stdmingshi" }
  },
  stdmingshi: {
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    chooseButton: {
      dialog(event, player) {
        const dialog = ui.create.dialog(`###\u660E\u8BC6###\u8BF7\u9009\u62E9\u4E00\u9879`);
        dialog.add([
          [
            ["draw", "\u6478\u4E24\u5F20\u724C"],
            ["recover", "\u56DE\u590D1\u70B9\u4F53\u529B"],
            ["damage", "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3"],
            ["move", "\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C"]
          ],
          "textbutton"
        ]);
        return dialog;
      },
      filter(button) {
        const player = get.player();
        const { link } = button;
        if (link == "recover") {
          return player.isDamaged();
        }
        if (link == "move") {
          return player.canMoveCard();
        }
        return true;
      },
      check(button) {
        const player = get.player();
        const { link } = button;
        if (link == "recover") {
          return get.recoverEffect(player, player, player);
        }
        if (link == "draw") {
          return get.effect(player, { name: "wuzhong" }, player, player);
        }
        if (link == "damage") {
          return game.filterPlayer().map((target) => get.damageEffect(target, player, player)).sort((a, b) => b - a)[0];
        }
        if (button.link == "move") {
          return 2;
        }
        return 0;
      },
      backup(links, player) {
        return {
          link: links[0],
          delay: false,
          async content(event, trigger, player2) {
            var _a;
            player2.awakenSkill("stdmingshi");
            const { link } = get.info(event.name);
            switch (link) {
              case "draw":
                await player2.draw(2);
                break;
              case "recover":
                if (player2.isDamaged()) {
                  await player2.recover();
                }
                break;
              case "damage": {
                const result = await player2.chooseTarget(`\u660E\u8BC6\uFF1A\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3`, true).set("ai", (target) => {
                  const player3 = get.player();
                  return get.damageEffect(target, player3, player3);
                }).forResult();
                if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
                  player2.line(result.targets);
                  await result.targets[0].damage();
                }
                break;
              }
              case "move":
                if (player2.canMoveCard()) {
                  await player2.moveCard(true);
                }
                break;
            }
          }
        };
      }
    },
    ai: {
      order: 10,
      result: { player: 1 }
    },
    subSkill: { backup: {} }
  },
  //标南华老仙
  stdxianlu: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((target) => target.countCards("e", { type: "equip" }));
    },
    filterTarget(card, player, target) {
      return target.countCards("e", { type: "equip" });
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (!target.countCards("e", { type: "equip" })) {
        return false;
      }
      const result = await player.discardPlayerCard(target, "e", true, (card) => get.type(card) == "equip").forResult();
      if (result == null ? void 0 : result.cards) {
        const card = result.cards[0];
        if (get.color(card, false) == "red") {
          if (player.canAddJudge("lebu")) {
            await player.addJudge("lebu", [card]);
          }
          await target.damage();
        }
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target, card) {
          return -1 / target.countCards("e");
        }
      }
    }
  },
  stdtianshu: {
    mod: {
      maxHandcard(player, num) {
        return num + game.countGroup() - 1;
      }
    }
  },
  //四象封印·太阳
  //田丰
  stdgangjian: {
    audio: "sijian",
    trigger: { global: "phaseZhunbeiBegin" },
    filter(event, player) {
      return event.player.canUse({ name: "sha" }, player);
    },
    check(event, player) {
      if (get.attitude(player, event.player) > 0) {
        return false;
      }
      if (player.getEquip("bagua") || player.getEquip("rw_bagua")) {
        return true;
      }
      if (player.hasSkill("stdguijie") && player.countCards("hes", { color: "red" }) > 1) {
        return true;
      }
      if (player.countCards("hs", "shan") || player.countCards("hs", "sha") && player.hasSkill("ollongdan", null, null, false)) {
        return true;
      }
      return get.effect(player, { name: "draw" }, player, player) + get.effect(event.player, { name: "sha" }, event.player, player);
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const { player: target } = trigger;
      const sha = get.autoViewAs({ name: "sha", isCard: true });
      if (target.canUse({ name: "sha" }, player)) {
        await target.useCard(sha, player);
        if (!game.hasPlayer2((current) => current.hasHistory("damage", (evt) => evt.getParent(3) == event), true)) {
          target.addTempSkill(event.name + "_effect");
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          cardEnabled(card) {
            if (get.type2(card) == "trick") {
              return false;
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u9526\u56CA\u724C" }
      }
    }
  },
  stdguijie: {
    enable: ["chooseToRespond", "chooseToUse"],
    viewAs: {
      name: "shan",
      isCard: true
    },
    filter(event, player) {
      return player.countCards("hes", { color: "red" }) > 1;
    },
    filterCard(card) {
      return get.color(card) == "red";
    },
    selectCard: 2,
    position: "hes",
    prompt: "\u5F03\u7F6E\u4E24\u5F20\u7EA2\u8272\u724C\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u3010\u95EA\u3011",
    check(card) {
      return 6.5 - get.value(card);
    },
    log: false,
    async precontent(event, trigger, player) {
      player.logSkill("stdguijie");
      const cards = event.result.cards;
      await player.discard(cards);
      event.result.cards = [];
      await player.draw();
    },
    ai: {
      order(item, player) {
        if (player.countCards("hes", (card) => get.color(card) == "red" && get.name(card) != "shan") > 3) {
          return 7;
        }
        return 2;
      },
      respondShan: true,
      skillTagFilter(player) {
        return player.countCards("hes", { color: "red" }) > 1;
      },
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "respondShan") && current < 0) {
            return 0.6;
          }
        }
      }
    }
  },
  //刘协
  stdtianming: {
    audio: "tianming",
    inherit: "tianming",
    check(event, player) {
      const hs = player.getCards("h");
      if (hs.length <= 2 && hs.some((card) => ["shan", "tao"].includes(card.name))) {
        return false;
      }
      return player.countCards("he") <= 3;
    },
    filter(event, player) {
      return event.card.name == "sha" && player.countCards("he");
    },
    async content(event, trigger, player) {
      if (player.countCards("he")) {
        await player.modedDiscard(player.getCards("he"));
      }
      await player.draw(2);
      const target = game.findPlayer((current) => current.isMaxHp(true));
      if ((target == null ? void 0 : target.countCards("he")) && player != target) {
        const result = await target.chooseBool(get.prompt(event.name), `\u5F03\u7F6E\u6240\u6709\u724C\u7136\u540E\u6478\u4E24\u5F20\u724C\uFF1F`).set("choice", target.countCards("he") <= 3).forResult();
        if (result == null ? void 0 : result.bool) {
          await target.modedDiscard(target.getCards("he"));
          await target.draw(2);
        }
      }
    }
  },
  stdmizhao: {
    audio: "mizhao",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.countCards("h") && game.countPlayer((current) => player != current) > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), 2, lib.filter.notMe).set("targetprompt", ["\u4F20\u8BCF\u5BF9\u8C61", "\u8BA8\u4F10\u5BF9\u8C61"]).set("ai", (target) => {
        const player2 = get.player();
        const att = get.attitude(player2, target);
        if (ui.selected.targets.length) {
          const target1 = ui.selected.targets[0];
          const targets = game.filterPlayer(
            (current) => player2 != current && current != target1 && get.effect(current, { name: "losehp" }, player2, target1, player2) > 0
          );
          if (targets.length) {
            return get.effect(target, { name: "losehp" }, player2, target1, player2);
          }
        }
        return att;
      }).set("multitarget", true).forResult();
    },
    async content(event, trigger, player) {
      const { targets } = event;
      player.line2(targets);
      const [target1, target2] = targets;
      if (player.countCards("he")) {
        await player.give(player.getCards("he"), target1);
      }
      const result = await target1.chooseBool(get.prompt(event.name), `\u4E0E${get.translation(target2)}\u5404\u5931\u53BB1\u70B9\u4F53\u529B\uFF1F`).set(
        "choice",
        get.effect(target1, { name: "losehp" }, player, target1, player) + get.effect(target2, { name: "losehp" }, player, target1, player) > 0
      ).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      for (const target of targets.sortBySeat()) {
        await target.loseHp();
      }
    }
  },
  stdzhongyan: {
    trigger: { global: "die" },
    filter(event, player) {
      return event.player.group == "qun" && player.isDamaged();
    },
    zhuSkill: true,
    frequent: true,
    async content(event, trigger, player) {
      await player.recover();
    }
  },
  //司马昭
  stdzhaoxin: {
    audio: "xinfu_zhaoxin",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countCards("h");
    },
    forced: true,
    async content(event, trigger, player) {
      var _a;
      const hs = player.getCards("h");
      if (!hs.length) {
        return;
      }
      await player.showCards(hs, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
      const blacks = hs.filter((card) => get.color(card) === "black").length;
      const reds = hs.filter((card) => get.color(card) === "red").length;
      if (blacks !== reds) {
        return;
      }
      const result = await player.chooseTarget({
        forced: true,
        prompt: "\u662D\u5FC3\uFF1A\u662F\u5426\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F",
        ai(target) {
          const player2 = get.player();
          return get.damageEffect(target, player2, player2);
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
        await result.targets[0].damage();
      }
    }
  },
  //郭照
  stdwufei: {
    audio: "wufei",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current.hasSex("female") && current.countCards("h"));
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer((current) => current.hasSex("female") && current.countCards("h"));
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return get.event().list.includes(target);
      }).set("ai", (target) => {
        const player2 = get.player();
        const att = Math.sign(get.attitude(player2, target));
        const list2 = get.event().list.filter((current) => current.hasSex("female") && current.countCards("h") && get.attitude(player2, current) < 0);
        if (list2.length) {
          return -att * target.countCards("h");
        }
        const bool = Object.keys(lib.color).some((color) => {
          const num = target.countCards("h", (card) => get.color(card, target) == color);
          return num > 0 && num <= 2;
        });
        return att * (bool ? 1 : 0);
      }).set("list", list).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      if (!target.countCards("h")) {
        return;
      }
      await target.showHandcards();
      const list = [], bannedList = [], indexs = Object.keys(lib.color), hs = target.getCards("h");
      for (const card of hs) {
        const color = get.color(card, target);
        list.add(color);
        if (!lib.filter.cardDiscardable(card, target, "stdwufei")) {
          bannedList.add(color);
        }
        if (bannedList.length == indexs.length) {
          break;
        }
      }
      list.removeArray(bannedList);
      list.sort((a, b) => indexs.indexOf(a) - indexs.indexOf(b));
      if (!list.length) {
        return;
      }
      const dialog = ["\u8BEC\u8BFD\uFF1A\u5F03\u7F6E\u4E00\u79CD\u989C\u8272\u7684\u6240\u6709\u724C\u5E76\u6478\u4E00\u5F20\u724C"];
      for (let i = 0; i < list.length; i++) {
        const colorx = list[i];
        const cards = hs.filter((card) => get.color(card, target) == colorx);
        if (cards.length) {
          dialog.addArray([`<span class="text center">${get.translation(colorx)}</span>`, cards]);
        }
      }
      const result = list.length > 1 ? await target.chooseControl(list).set("ai", () => {
        const { player: player2, controls } = get.event();
        const cards = player2.getCards("h");
        return controls.sort((a, b) => {
          return get.value(cards.filter((card) => get.color(card) === a)) - get.value(cards.filter((card) => get.color(card) === b));
        })[0];
      }).set("dialog", dialog).forResult() : { control: list[0] };
      const control = result == null ? void 0 : result.control;
      if (control) {
        target.popup(control);
        game.log(target, "\u9009\u62E9\u4E86", "#g" + get.translation(control));
        const cards = target.getCards("h").filter((card) => get.color(card) === control);
        if (cards.length) {
          await target.discard(cards);
          await target.draw();
        }
      }
    }
  },
  stdjiaochong: {
    audio: "yichong",
    inherit: "stdwufei",
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return event.player.hasSex("male") && game.hasPlayer((current) => current.hasSex("female") && current.countCards("h"));
    },
    async content(event, trigger, player) {
      await player.useSkill("stdwufei", event.targets);
    },
    derivation: "stdwufei"
  },
  //贾逵
  stdzhongzuo: {
    audio: "zhongzuo",
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return ["damage", "sourceDamage"].some((key) => player.hasHistory(key));
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await game.asyncDraw([trigger.player, player].sortBySeat());
    }
  },
  stdwanlan: {
    audio: "wanlan",
    inherit: "wanlan",
    filter(event, player) {
      return event.player != player && event.player.hp <= 0 && player.countCards("h");
    },
    check(event, player) {
      if (get.attitude(player, event.player) < 4) {
        return false;
      }
      if (player.countCards("hs", (card) => player.canSaveCard(card, event.player)) >= 1 - event.player.hp) {
        return false;
      }
      if (event.player == player || event.player == get.zhu(player)) {
        return true;
      }
      if (get.recoverEffect(event.player, player, player) <= 0) {
        return false;
      }
      return !player.hasUnknown();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const { player: target } = trigger;
      if (player.countCards("h")) {
        await player.give(player.getCards("h"), target);
      }
      await target.recoverTo(1);
    }
  },
  //虞翻
  stdzongxuan: {
    audio: "zongxuan",
    trigger: {
      player: "loseAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a, _b, _c;
      if (event.type != "discard" || !game.hasPlayer((current) => current.countDiscardableCards(player, "ej"))) {
        return false;
      }
      return (_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.hs) == null ? void 0 : _c.someInD("d");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target.countDiscardableCards(player2, "ej");
      }).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "guohe_copy", position: "ej" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      if (target.countDiscardableCards(player, "ej")) {
        await player.discardPlayerCard(target, "ej", true);
      }
    }
  },
  stdzhiyan: {
    audio: "zhiyan",
    getcards: () => get.discarded().filterInD("d").filter((card) => get.type(card) == "equip"),
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return get.info("stdzhiyan").getcards().length;
    },
    async cost(event, trigger, player) {
      const cards = get.info(event.skill).getcards();
      const result = await player.chooseButton(["\u76F4\u8A00\uFF1A\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C", cards]).set("ai", (button) => {
        return get.value(button.link);
      }).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        cost_data: result == null ? void 0 : result.links
      };
    },
    async content(event, trigger, player) {
      await player.gain(event.cost_data, "gain2");
    }
  },
  //诸葛恪
  stdaocai: {
    audio: "aocai",
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return !player.countCards("h");
    },
    async cost(event, trigger, player) {
      const cards = get.cards(2, true);
      const result = await player.chooseButton(["\u50B2\u624D\uFF1A\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C", cards]).set("ai", (button) => {
        return get.value(button.link);
      }).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        cost_data: result == null ? void 0 : result.links
      };
    },
    async content(event, trigger, player) {
      await player.gain(event.cost_data, "gain2");
    }
  },
  stdduwu: {
    audio: "duwu",
    inherit: "duwu",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") && game.hasPlayer((current) => get.info("stdduwu").filterTarget(null, player, current));
    },
    filterCard: true,
    selectCard: -1,
    position: "h",
    filterTarget(card, player, target) {
      return player.inRange(target);
    },
    check: (card) => 1,
    async content(event, trigger, player) {
      await event.target.damage("nocard");
    },
    ai: {
      damage: true,
      order(item, player) {
        if (game.hasPlayer((current) => player.inRange(current) && get.effect(current, "stdduwu", player, player) > 0) && !player.hasCard((card) => player.hasValueTarget(card) > 0, "h")) {
          return 10;
        }
        return 2;
      },
      result: {
        target(player, target) {
          return get.damageEffect(target, player);
        }
      },
      threaten: 1.5,
      expose: 0.3
    }
  },
  //孟达
  stdzhuan: {
    audio: "dclibang",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return player.getHistory("damage").indexOf(event) == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw(3);
      const { source } = trigger;
      if ((source == null ? void 0 : source.isIn()) && player.countGainableCards(source, "he")) {
        await source.gainPlayerCard(player, "he", true);
      }
    }
  },
  //曹真
  stdsidi: {
    audio: "sidi",
    trigger: { global: "respond" },
    frequent: true,
    filter: (event) => {
      var _a;
      return ((_a = event.card) == null ? void 0 : _a.name) == "sha";
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //董允
  stdbingzheng: {
    audio: "bingzheng",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target.countDiscardableCards(target, "he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target.countDiscardableCards(target, "he");
      }).set("ai", (target) => {
        const player2 = get.player();
        if (!target.countCards("e") && target.countCards("h") - 1 == target.getHp()) {
          return get.effect(target, { name: "guohe_copy2" }, player2, player2);
        }
        return get.effect(target, { name: "guohe_copy2" }, player2, player2) + get.effect(player2, { name: "losehp" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (target.countDiscardableCards(target, "he")) {
        await target.chooseToDiscard("he", true);
      }
      if (target.countCards("h") != target.getHp()) {
        await player.loseHp();
      }
    }
  },
  stdduliang: {
    trigger: { player: "damageEnd" },
    filter: (event) => event.num > 0,
    async content(event, trigger, player) {
      await player.draw();
      if (player.countCards("h") == player.getHp() && player.isDamaged()) {
        await player.recover();
      }
    }
  },
  //鲍三娘
  stdzhennan: {
    audio: "xinfu_zhennan",
    trigger: { global: "phaseZhunbeiBegin" },
    filter(event, player) {
      return event.player != player && player.countDiscardableCards(player, "h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt2(event.skill, trigger.player)).set("ai", (card) => {
        const { goon } = get.event();
        return goon ? 6.5 - get.value(card) : 0;
      }).set("goon", get.attitude(player, trigger.player) > 0).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const { player: target } = trigger;
      player.addTempSkill(event.name + "_effect");
      player.markAuto(event.name + "_effect", [target]);
      target.addTempSkill(event.name + "_ai");
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          return player.getStorage("stdzhennan_effect").includes(event.player);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a;
          player.unmarkAuto(event.name, [trigger.player]);
          if (get.color(trigger.card) == "red") {
            const cards = (_a = trigger.cards) == null ? void 0 : _a.filterInD("od");
            if (cards.length) {
              player.logSkill(event.name, trigger.player);
              await trigger.player.gain(cards, "gain2");
            }
          }
        }
      },
      ai: {
        charlotte: true,
        mod: {
          aiOrder(player, card, num) {
            if (get.itemtype(card) == "card" && get.color(card) == "red" && !["equip", "delay"].includes(get.type(card))) {
              return num + 10;
            }
          }
        },
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
        }
      }
    }
  },
  stdshuyong: {
    audio: "meiyong",
    trigger: { global: "useCard" },
    frequent: true,
    filter(event, player) {
      var _a;
      const target = event.player, last = target.getLastUsed(1);
      if (target == player || _status.currentPhase != target) {
        return false;
      }
      return ((_a = last == null ? void 0 : last.card) == null ? void 0 : _a.name) == event.card.name;
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //刘巴
  stdduanbi: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.countCards("h");
    },
    check(event, player) {
      if (player.countCards("h") <= 2) {
        return true;
      }
      const val = player.getCards("h").reduce((sum, card) => sum + get.value(card), 0);
      return val <= 16;
    },
    async content(event, trigger, player) {
      var _a;
      await player.modedDiscard(player.getCards("h"));
      if (game.countPlayer() < 2) {
        return;
      }
      const result = await player.chooseTarget(`\u953B\u5E01\uFF1A\u4EE4\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E24\u5F20\u724C`, 2, true).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "draw" }, player2, player2) * 2;
      }).forResult();
      if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
        const targets = result.targets.sortBySeat();
        player.line(targets);
        await game.asyncDraw(targets, 2);
      }
    }
  },
  //孔融
  stdlirang: {
    getCards(event) {
      return game.getGlobalHistory("everything", (evt) => {
        var _a;
        if (!((_a = evt.cards) == null ? void 0 : _a.length)) {
          return false;
        }
        return (evt.name === "cardsDiscard" || evt.position == ui.discardPile) && evt.getParent("phaseDiscard") == event;
      }).reduce((cards, evt) => cards.addArray(evt.cards.filterInD("d")), []).filter((card) => get.color(card) == "red");
    },
    trigger: { global: "phaseDiscardEnd" },
    filter(event, player) {
      return event.player != player && player.countCards("he");
    },
    logTarget: "player",
    async cost(event, trigger, player) {
      const { player: target } = trigger;
      const cards = get.info(event.skill).getCards(trigger);
      let str = `\u4EA4\u7ED9${get.translation(target)}\u4E00\u5F20\u724C`;
      if (cards.length) {
        str += `\u7136\u540E\u83B7\u5F97${get.translation(cards)}`;
      }
      event.result = await player.chooseCard(get.prompt(event.skill, target), "he", str).set("ai", (card) => {
        const { player: player2, targetx, cardsx } = get.event();
        const att = get.attitude(player2, targetx);
        if (att > 0 && cardsx.length) {
          return 8 - get.value(card);
        }
        if (att <= 0 && cardsx.length >= 2) {
          return 6 - get.value(card);
        }
        return 0;
      }).set("targetx", target).set("cardsx", cards).forResult();
    },
    async content(event, trigger, player) {
      await player.give(event.cards, trigger.player);
      const cards = get.info(event.name).getCards(trigger);
      if (cards.length) {
        await player.gain(cards, "gain2");
      }
    }
  },
  //邹氏
  stdhuoshui: {
    audio: "rehuoshui",
    trigger: { global: "damageBegin3" },
    filter(event, player) {
      return event.player != player && event.player.countCards("j");
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  stdqingcheng: {
    audio: "reqingcheng",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (player.hasJudge("lebu")) {
        return false;
      }
      return player.countCards("hes", (card) => get.info("stdqingcheng").filterCard(card, player)) > 1;
    },
    filterCard(card, player) {
      return get.type2(card, player) != "trick" && get.color(card, player) == "red";
    },
    position: "he",
    selectCard: 2,
    filterTarget(card, player, target) {
      return target != player && target.canAddJudge("lebu");
    },
    filterOk() {
      const {
        cards,
        targets: [target]
      } = ui.selected, player = get.player(), canAdd = (current, card) => {
        const lebu = get.autoViewAs({ name: "lebu", cards: [card] }, [card]);
        return lib.filter.judge(lebu, player, current);
      };
      return canAdd(player, cards[0]) && canAdd(target, cards[1]);
    },
    check(card) {
      return 8 - get.value(card);
    },
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards } = event;
      const targets = [player, event.target].sortBySeat();
      for (let i = 0; i < cards.length; i++) {
        const card = get.autoViewAs({ name: "lebu", cards: [cards[i]] }), target = targets[i];
        if (player == target && player.canAddJudge(card) || player != target && player.canUse(card, target)) {
          await player.useCard(card, [cards[i]], targets[i]);
        }
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          return get.effect(target, { name: "lebu" }, player, target);
        }
      }
    }
  },
  //孙鲁育
  stdmumu: {
    audio: "mumu",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countDiscardableCards(player, "h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt2(event.skill), "h").set("ai", (card) => {
        if (get.event().goon) {
          return 6 - get.value(card);
        }
        return 0;
      }).set("goon", player.canMoveCard(true, true)).forResult();
    },
    async content(event, trigger, player) {
      if (player.canMoveCard(null, true)) {
        await player.moveCard().set("nojudge", true);
      }
    }
  },
  stdmeibu: {
    audio: "meibu",
    trigger: { global: "useCard" },
    filter(event, player) {
      var _a;
      return event.player.countDiscardableCards(event.player, "h") && event.player.getEquips(1).length && ((_a = event.card) == null ? void 0 : _a.name) == "sha";
    },
    logTarget: "player",
    check: (event, player) => get.attitude(player, event.player) < 0,
    async content(event, trigger, player) {
      const { player: target } = trigger;
      if (target.countDiscardableCards(target, "h")) {
        await target.chooseToDiscard("h", true);
      }
    }
  },
  //周鲂
  stdqijian: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => game.hasPlayer((currentx) => current.countCards("h") + currentx.countCards("h") == 7));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), 2).set("filterTarget", (card, player2, target) => {
        if (!ui.selected.targets.length) {
          return true;
        }
        const targetx = ui.selected.targets[0];
        return targetx.countCards("h") + target.countCards("h") == 7;
      }).set("complexTarget", true).set("ai", (target) => {
        const player2 = get.player();
        if (!ui.selected.targets.length) {
          return get.attitude(player2, target);
        }
        return 1;
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      const list = ["\u6478\u724C", "\u5F03\u724C"];
      for (const target of targets) {
        if (!target.isIn()) {
          continue;
        }
        const targetx = targets.filter((current) => current != target)[0];
        let result;
        const goon = targetx.countDiscardableCards(target, "he");
        if (goon) {
          result = await target.chooseControl(list).set("prompt", `\u4E03\u7B3A\uFF1A\u5F03\u7F6E${get.translation(targetx)}\u4E00\u5F20\u724C\u6216\u4EE4\u5176\u6478\u4E00\u5F20\u724C`).set("ai", () => {
            const { player: player2, targetx: targetx2 } = get.event();
            const att = get.attitude(player2, targetx2);
            return att > 0 ? "\u6478\u724C" : "\u5F03\u724C";
          }).set("targetx", targetx).forResult();
        } else {
          result = { control: "\u6478\u724C" };
        }
        const control = result == null ? void 0 : result.control;
        if (!targetx.isIn() || !control) {
          continue;
        }
        target.popup(control);
        game.log(target, "\u9009\u62E9", "#g" + control);
        target.line(targetx);
        if (control == "\u6478\u724C") {
          await targetx.draw();
        } else if (control == "\u5F03\u724C" && targetx.countDiscardableCards(target, "he")) {
          await target.discardPlayerCard(targetx, "he", true);
        }
      }
    }
  },
  stdyoudi: {
    audio: "xinfu_youdi",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.countCards(
        "hes",
        (card) => player.hasUseTarget(get.autoViewAs({ name: "shunshou" }, [card]), false, false) && get.color(card, player) == "red"
      );
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const next = player.chooseToUse();
      next.set("openskilldialog", get.prompt2(`${event.name}`));
      next.set("norestore", true);
      next.set("_backupevent", `${event.name}_backup`);
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup(`${event.name}_backup`);
      next.set("logSkill", event.name);
      await next;
    },
    subSkill: {
      backup: {
        filterCard(card, player) {
          return get.itemtype(card) == "card" && get.color(card, player) == "red";
        },
        position: "hes",
        viewAs: { name: "shunshou" },
        check(card) {
          return 7 - get.value(card);
        },
        log: false
      }
    }
  },
  //四象封印·少阳
  //张苞
  stdjuezhu: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    filter(event, player, name) {
      var _a;
      if (name == "damageSource") {
        return true;
      }
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && player.canUse({ name: "juedou", isCard: true }, event.source);
    },
    forced: true,
    async content(event, trigger, player) {
      if (event.triggername == "damageSource") {
        player.addTempSkill("stdjuezhu_paoxiao");
      } else {
        let card = { name: "juedou", isCard: true };
        if (player.canUse(card, trigger.source)) {
          await player.useCard(card, trigger.source);
        }
      }
    },
    subSkill: {
      paoxiao: {
        charlotte: true,
        mod: {
          cardUsable() {
            return Infinity;
          }
        }
      }
    }
  },
  stdchengji: {
    audio: 2,
    enable: ["chooseToRespond", "chooseToUse"],
    filterCard(card, player) {
      if (!ui.selected.cards.length) {
        return true;
      }
      return ui.selected.cards.every((cardx) => get.color(cardx, player) != get.color(card, player));
    },
    complexCard: true,
    position: "hes",
    selectCard: 2,
    viewAs: { name: "sha" },
    viewAsFilter(player) {
      if (player.countCards("hes") < 2) {
        return false;
      }
      let color = get.color(player.getCards("hes")[0], player);
      return _status.connectMode || player.getCards("hes").some((card) => get.color(card, player) != color);
    },
    prompt: "\u5C06\u4E24\u5F20\u989C\u8272\u4E0D\u540C\u7684\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
    check(card) {
      const val = get.value(card);
      if (_status.event.name == "chooseToRespond") {
        return 1 / Math.max(0.1, val);
      }
      return 5 - val;
    },
    ai: {
      skillTagFilter(player) {
        if (player.countCards("hes") < 2) {
          return false;
        }
        let color = get.color(player.getCards("hes")[0], player);
        return _status.connectMode || player.getCards("hes").some((card) => get.color(card, player) != color);
      },
      respondSha: true
    }
  },
  //刘谌
  stdzhanjue: {
    audio: "zhanjue",
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    selectCard: -1,
    position: "h",
    filter(event, player) {
      let hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      for (let i = 0; i < hs.length; i++) {
        let mod2 = game.checkMod(hs[i], player, "unchanged", "cardEnabled2", player);
        if (mod2 === false) {
          return false;
        }
      }
      return event.filterCard(get.autoViewAs({ name: "juedou" }, hs));
    },
    viewAs: { name: "juedou" },
    ai: {
      order(item, player) {
        if (player.countCards("h") > 1) {
          return 0.8;
        }
        return 8;
      },
      tag: {
        respond: 2,
        respondSha: 2,
        damage: 1
      },
      result: {
        player(player, target) {
          let td = get.damageEffect(target, player, target);
          if (!td) {
            return 0;
          }
          let hs = player.getCards("h"), val = hs.reduce((acc, i) => acc - get.value(i, player), 0) / 6 + 1;
          if (td > 0) {
            return val;
          }
          if (player.hasSkillTag("directHit_ai", true, {
            target,
            card: get.autoViewAs({ name: "juedou" }, hs)
          })) {
            return val;
          }
          let pd = get.damageEffect(player, target, player), att = get.attitude(player, target);
          if (att > 0 && get.damageEffect(target, player, player) > pd) {
            return val;
          }
          let ts = target.mayHaveSha(player, "respond", null, "count");
          if (ts < 1 && ts * 8 < Math.pow(player.hp, 2)) {
            return val;
          }
          let damage = pd / get.attitude(player, player), ps = player.mayHaveSha(player, "respond", hs, "count");
          if (att > 0) {
            if (ts < 1) {
              return val;
            }
            return val + damage + 1;
          }
          if (pd >= 0) {
            return val + damage + 1;
          }
          if (ts - ps + Math.exp(0.8 - player.hp) < 1) {
            return val - ts;
          }
          return val + damage + 1 - ts;
        },
        target(player, target) {
          let td = get.damageEffect(target, player, target) / get.attitude(target, target);
          if (!td) {
            return 0;
          }
          let hs = player.getCards("h");
          if (td > 0 || player.hasSkillTag("directHit_ai", true, {
            target,
            card: get.autoViewAs({ name: "juedou" }, hs)
          })) {
            return td + 1;
          }
          let pd = get.damageEffect(player, target, player), att = get.attitude(player, target);
          if (att > 0) {
            return td + 1;
          }
          let ts = target.mayHaveSha(player, "respond", null, "count"), ps = player.mayHaveSha(player, "respond", hs, "count");
          if (ts < 1) {
            return td + 1;
          }
          if (pd >= 0) {
            return 0;
          }
          if (ts - ps < 1) {
            return td + 1 - ts;
          }
          return -ts;
        }
      },
      nokeep: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "nokeep") {
          return (!arg || arg.card && get.name(arg.card) === "tao") && player.isPhaseUsing() && !player.countSkill("stdzhanjue") && player.hasCard((card) => {
            return get.name(card) !== "tao";
          }, "h");
        }
      }
    },
    group: "stdzhanjue_draw",
    subSkill: {
      draw: {
        trigger: {
          player: "useCardAfter"
        },
        forced: true,
        charlotte: true,
        popup: false,
        filter(event, player) {
          return event.skill == "stdzhanjue";
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  stdqinwang: {
    audio: "qinwang1",
    zhuSkill: true,
    group: "stdqinwang_effect",
    filter(event, player) {
      if (!player.hasZhuSkill("stdqinwang") || event.stdqinwang) {
        return false;
      }
      return game.hasPlayer((current) => current != player && current.group == "shu");
    },
    enable: "chooseToRespond",
    viewAs: { name: "sha" },
    filterCard() {
      return false;
    },
    selectCard: -1,
    ai: {
      order() {
        return get.order({ name: "sha" }) + 0.3;
      },
      respondSha: true,
      skillTagFilter(player) {
        if (!player.hasZhuSkill("stdqinwang") || !game.hasPlayer((current) => current != player && current.group == "shu")) {
          return false;
        }
      }
    },
    subSkill: {
      effect: {
        audio: "stdqinwang",
        trigger: {
          player: "respondBegin"
        },
        filter(event, player) {
          return event.skill == "stdqinwang";
        },
        forced: true,
        async content(event, trigger, player) {
          delete trigger.skill;
          trigger.getParent().set("stdqinwang", true);
          while (true) {
            if (event.current == void 0) {
              event.current = player.next;
            }
            if (event.current == player) {
              trigger.cancel();
              trigger.getParent().goto(0);
              return;
            } else if (event.current.group == "shu") {
              const discardEvent = event.current.chooseToDiscard("\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A" + get.translation(player) + "\u6253\u51FA\u4E00\u5F20\u6740\uFF1F");
              discardEvent.set("filterCard", (card) => get.type(card) == "basic");
              discardEvent.set("ai", (card) => {
                const event2 = _status.event;
                if (get.attitude(event2.player, event2.source) >= 2) {
                  return 6 - get.value(card);
                }
                return 0;
              });
              discardEvent.set("source", player);
              discardEvent.set("skillwarn", "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A" + get.translation(player) + "\u6253\u51FA\u4E00\u5F20\u6740");
              const { bool } = await discardEvent.forResult();
              if (bool) {
                if (typeof event.current.ai.shown == "number" && event.current.ai.shown < 0.95) {
                  event.current.ai.shown += 0.3;
                  if (event.current.ai.shown > 0.95) {
                    event.current.ai.shown = 0.95;
                  }
                }
                return;
              } else {
                event.current = event.current.next;
              }
            } else {
              event.current = event.current.next;
            }
          }
        }
      }
    }
  },
  //关索
  stdzhengnan: {
    audio: "zhengnan",
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return player.countCards("hs", { color: "red" });
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const next = player.chooseToUse();
      next.set("openskilldialog", get.prompt2("stdzhengnan"));
      next.set("norestore", true);
      next.set("_backupevent", "stdzhengnan_backup");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup("stdzhengnan_backup");
      await next;
      if (game.getGlobalHistory("everything", (evt) => {
        var _a;
        if (evt.name != "die" || (evt == null ? void 0 : evt.source) != player) {
          return false;
        }
        return ((_a = evt.reason) == null ? void 0 : _a.getParent(event.name)) == event;
      }).length > 0) {
        await player.draw(2);
      }
    },
    subSkill: {
      backup: {
        audio: "stdzhengnan",
        filterCard(card) {
          return get.itemtype(card) == "card" && get.color(card) == "red";
        },
        position: "hs",
        viewAs: {
          name: "sha"
        },
        prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u624B\u724C\u5F53\u6740\u4F7F\u7528",
        check(card) {
          return 7 - get.value(card);
        }
      }
    }
  },
  //夏侯霸
  stdbaobian: {
    audio: "rebaobian",
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target.countCards("h");
      }).set("ai", (target) => {
        const player2 = get.player();
        if (player2.hp < 2) {
          return 0;
        }
        return get.effect(target, { name: "guohe_copy2" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      await player.loseHp();
      const target = event.targets[0], card = { name: "sha", isCard: true };
      const { cards } = await target.chooseToDiscard("h", true).forResult();
      if (get.type(cards[0]) == "basic" && player.canUse(card, target, false)) {
        await player.useCard(card, target, false);
      }
    }
  },
  //曹睿
  stdhuituo: {
    audio: "huituo",
    trigger: {
      player: "damageEnd"
    },
    async content(event, trigger, player) {
      const cards = game.cardsGotoOrdering(get.cards(2)).cards;
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6062\u62D3\u3011");
      const next = player.chooseToMove("\u6062\u62D3\uFF1A\u662F\u5426\u4EA4\u6362\u4EFB\u610F\u5F20\u724C\uFF1F");
      next.set("list", [
        ["\u5C55\u793A\u724C", cards, "sbhuanshi_tag"],
        ["\u4F60\u7684\u624B\u724C", player.getCards("h")]
      ]);
      next.set("filterMove", (from, to) => {
        return typeof to !== "number";
      });
      next.set("processAI", (list) => {
        let cards2 = [...list[0][1], ...list[1][1]], player2 = get.player();
        cards2.sort((a, b) => player2.getUseValue(a, null, true) - player2.getUseValue(b, null, true));
        return [cards2.slice(0, 2), cards2.slice(2)];
      });
      const { bool, moved } = await next.forResult();
      if (bool) {
        const puts = player.getCards("h", (i) => moved[0].includes(i)), gains = cards.filter((i) => moved[1].includes(i));
        if (puts.length && gains.length) {
          player.$throw(puts, 1e3);
          await player.lose(puts, ui.special);
          await player.gain(gains, "gain2");
        }
        const cardx = moved[0].slice();
        if (cardx.length) {
          await game.cardsGotoOrdering(cardx);
          await game.cardsGotoPile(cardx.slice().reverse(), "insert");
          game.updateRoundNumber();
        }
      }
    }
  },
  stdmingjian: {
    audio: "mingjian",
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    filterTarget: lib.filter.notMe,
    check(card) {
      return 7 - get.value(card);
    },
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const cards = event.cards, target = event.target;
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u660E\u9274\u3011");
      await player.give(cards, target, true);
      await target.chooseToUse(
        function(card, player2, event2) {
          var _a;
          if (!((_a = get.event().cardx) == null ? void 0 : _a.includes(card))) {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u660E\u9274\uFF1A\u662F\u5426\u4F7F\u7528" + get.translation(cards) + "\uFF1F"
      ).set("cardx", cards);
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          return target.getUseValue(ui.selected.cards[0]) + 1;
        }
      }
    }
  },
  //刘晔
  stdpolu: {
    audio: "polu",
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    filter(event, player) {
      return event.player.countDiscardableCards(player, "e");
    },
    async cost(event, trigger, player) {
      const { bool, links: cards } = await player.choosePlayerCard("e", trigger.player, get.prompt2(event.skill, trigger.player)).set("ai", (button) => {
        const target = get.event().getTrigger().player, player2 = get.player();
        if (get.attitude(player2, target) <= 0) {
          return get.value(button.link) + 2;
        }
        if (player2 == target) {
          return 5 - get.value(button.link);
        }
        return 0;
      }).forResult();
      event.result = {
        bool,
        cards,
        targets: [trigger.player]
      };
    },
    async content(event, trigger, player) {
      const { targets, cards } = event;
      await targets[0].modedDiscard(cards, player);
      if (player == targets[0]) {
        await player.draw();
      }
    }
  },
  stdchoulve: {
    audio: "choulve",
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    filterTarget: lib.filter.notMe,
    check(card) {
      return 7 - get.value(card);
    },
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const cards = event.cards, target = event.target;
      await player.give(cards, target);
      const { bool, cards: cardx } = await target.chooseCard(`\u662F\u5426\u5C55\u793A\u5E76\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u88C5\u5907\u724C\uFF1F`, "he").set("filterCard", (card) => get.type(card) == "equip").set("ai", (card) => {
        if (get.event().att <= 0) {
          return 0;
        }
        return 5 - get.value(card);
      }).set("att", get.attitude(target, player)).forResult();
      if (bool) {
        await target.showCards(cardx);
        await target.give(cardx, player);
      }
    },
    ai: {
      order: 7,
      result: {
        target: 1
      }
    }
  },
  //郭皇后
  stdjiaozhao: {
    audio: "rejiaozhao",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 1;
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      const { target } = event;
      if (!target.countCards("h")) {
        return;
      }
      const result = await target.chooseCard("\u5C55\u793A\u4E24\u5F20\u624B\u724C", "h", 2, true).forResult();
      if (!((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const { cards } = result;
      await target.showCards(cards);
      if (event.getParent(2).name == "stddanxin") {
        const result2 = await player.chooseButton(["\u662F\u5426\u9009\u62E9\u5176\u4E2D\u4E00\u5F20\u724C\u83B7\u5F97\uFF1F", cards]).set("ai", (button) => {
          if (button.link.name == "du") {
            return 0;
          }
          return get.value(button.link) + 1;
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_b = result2 == null ? void 0 : result2.links) == null ? void 0 : _b.length)) {
          await player.gain(result2.links, target, "giveAuto");
        }
      } else {
        if (!player.countCards("h")) {
          return;
        }
        const cardx = player.getCards("h").sort((a, b) => player.getUseValue(a) - player.getUseValue(b))[0];
        const result2 = await player.chooseButton(2, ["\u4F60\u7684\u624B\u724C", player.getCards("h"), `${get.translation(target)}\u5C55\u793A\u7684\u624B\u724C`, cards]).set("filterButton", (button) => {
          const { player: player2, cards: cards2 } = get.event();
          if (!ui.selected.buttons.length) {
            return true;
          }
          let card = ui.selected.buttons[0].link;
          if (cards2.includes(card)) {
            return !cards2.includes(button.link);
          }
          return cards2.includes(button.link);
        }).set("cards", cards).set("cardx", cardx).set("ai", (button) => {
          const { player: player2, cards: cards2, cardx: cardx2 } = get.event();
          if (ui.selected.buttons.length) {
            return button.link == cardx2;
          }
          if (!cards2.includes(button.link)) {
            return 0;
          }
          if (player2.getUseValue(button.link) > player2.getUseValue(cardx2)) {
            return 0;
          }
          return player2.getUseValue(button.link) + 1;
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_c = result2 == null ? void 0 : result2.links) == null ? void 0 : _c.length)) {
          const cards1 = result2.links.filter((card) => !cards.includes(card)), cards2 = result2.links.filter((card) => cards.includes(card));
          await player.swapHandcards(target, cards1, cards2);
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          return get.attitude(player, target);
        }
      }
    }
  },
  stddanxin: {
    audio: "redanxin",
    trigger: { player: "damageEnd" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("filterTarget", (card, player2, target) => {
        return target != player2 && target.countCards("h") > 1;
      }).set("ai", (target) => {
        return get.effect(target, { name: "shunshou_copy2" }, get.player(), get.player());
      }).forResult();
    },
    derivation: "stdjiaozhao",
    async content(event, trigger, player) {
      await player.useSkill("stdjiaozhao", event.targets);
    }
  },
  //吕范
  stddianfeng: {
    audio: "spdiancai",
    trigger: {
      player: ["loseAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    getIndex(event, player) {
      return game.filterPlayer((current) => {
        var _a;
        let evt = event.getl(current);
        return ((_a = evt == null ? void 0 : evt.es) == null ? void 0 : _a.length) > 0 && !current.countCards("e");
      }).sortBySeat();
    },
    logTarget(_1, _2, _3, target) {
      return target;
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //丁奉
  stdduanbing: {
    audio: "duanbing",
    forced: true,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      var _a;
      if (player.hasHistory("sourceDamage", (evt) => {
        var _a2;
        return ((_a2 = evt == null ? void 0 : evt.card) == null ? void 0 : _a2.name) == "sha";
      })) {
        return false;
      }
      return ((_a = event == null ? void 0 : event.card) == null ? void 0 : _a.name) == "sha";
    },
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.num++;
    },
    group: "stdduanbing_forced",
    subSkill: {
      forced: {
        priority: Infinity,
        mod: {
          attackRange: () => 1
        }
      }
    }
  },
  stdfenxun: {
    audio: "fenxun",
    enable: "phaseUse",
    usable: 1,
    filterCard(card, player) {
      return get.subtype(card) == "equip2";
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      player.markAuto("stdfenxun_effect", [event.target]);
      player.addTempSkill("stdfenxun_effect");
    },
    check(card) {
      return 6 - get.value(card);
    },
    ai: {
      order: 4,
      result: {
        player(player, target) {
          if (player.inRange(target)) {
            return 0;
          }
          var hs = player.getCards("h", "shunshou");
          if (hs.length && player.canUse(hs[0], target, false)) {
            return 1;
          }
          var geteff = function(current) {
            return player.canUse("sha", current, false, true) && get.effect(current, { name: "sha" }, player, player) > 0;
          };
          if (player.hasSha() && geteff(target)) {
            var num = game.countPlayer(function(current) {
              return current != player && player.inRange(target) && geteff(current);
            });
            if (num == 0) {
              if (game.hasPlayer(function(current) {
                return player.canUse("sha", current) && geteff(current) && current != target;
              })) {
                return 1;
              }
            } else if (num == 1) {
              return 1;
            }
          }
          return 0;
        }
      }
    },
    subSkill: {
      effect: {
        mark: "character",
        onremove: true,
        intro: {
          content: "$\u89C6\u4E3A\u5728\u4F60\u653B\u51FB\u8303\u56F4\u5185"
        },
        mod: {
          inRange(from, to) {
            if (from.getStorage("stdfenxun_effect").includes(to)) {
              return true;
            }
          }
        }
      }
    }
  },
  //孙鲁班
  stdzenhui: {
    audio: "rechanhui",
    trigger: { player: "useCard2" },
    filter(event, player) {
      var _a;
      if (!((_a = event.targets) == null ? void 0 : _a.length)) {
        return false;
      }
      const card = event.card;
      if (card.name != "sha" && get.type2(card) != "trick") {
        return false;
      }
      return game.hasPlayer((current) => {
        return current != player && !event.targets.includes(current);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        if (player2 == target) {
          return false;
        }
        const evt = _status.event.getTrigger();
        return !evt.targets.includes(target);
      }).set("ai", (target) => {
        const trigger2 = _status.event.getTrigger(), player2 = _status.event.player;
        let eff = 0;
        for (let current of trigger2.targets) {
          eff += get.effect(current, trigger2.card, target, player2);
        }
        return eff > get.event().original;
      }).set(
        "original",
        (function() {
          let eff = 0;
          for (let cur of trigger.targets) {
            eff += get.effect(cur, trigger.card, player, player);
          }
          return eff;
        })()
      ).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      trigger.player = target;
      game.log(target, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u4F7F\u7528\u8005");
    }
  },
  stdchuyi: {
    audio: "xinzenhui",
    trigger: {
      global: "damageBegin1"
    },
    round: 1,
    filter(event, player) {
      if (!event.source || !event.source.isIn() || event.source == player) {
        return false;
      }
      return player.inRange(event.player);
    },
    check(event, player) {
      return get.attitude(player, event.player) <= 0 && get.damageEffect(event.player, event.source, player, event.nature) > 0;
    },
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  //留赞
  stdfenyin: {
    audio: "fenyin",
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.num += 2;
      player.addTempSkill("stdfenyin_discard");
    },
    subSkill: {
      discard: {
        mod: {
          aiOrder(player, card, num) {
            if (typeof card == "object" && player == _status.currentPhase) {
              var evt = player.getLastUsed();
              if (evt && evt.card && get.color(evt.card) != "none" && get.color(card) != "none" && get.color(evt.card) != get.color(card)) {
                return num + 10;
              }
            }
          }
        },
        audio: "stdfenyin",
        trigger: { player: "useCard" },
        charlotte: true,
        forced: true,
        filter(event, player) {
          if (!player.countCards("he")) {
            return false;
          }
          if (_status.currentPhase != player) {
            return false;
          }
          var color2 = get.color(event.card);
          var evt = player.getLastUsed(1);
          if (!evt) {
            return false;
          }
          var color1 = get.color(evt.card);
          return color1 && color2 && color1 != "none" && color2 != "none" && color1 == color2;
        },
        async content(event, trigger, player) {
          await player.chooseToDiscard("he", true);
        }
      }
    }
  },
  //孙翊
  stdzaoli: {
    audio: "zaoli",
    locked: true,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return player.countCards("he");
    },
    async cost(event, trigger, player) {
      let list = [];
      if (player.countCards("h")) {
        list.push("\u624B\u724C");
      }
      if (player.countCards("e")) {
        list.push("\u88C5\u5907\u533A");
      }
      let choice = list[0];
      if (list.length > 1) {
        const { control } = await player.chooseControl(list).set("prompt", "\u8E81\u5389\uFF1A\u9009\u62E9\u5F03\u7F6E\u7684\u533A\u57DF").set("ai", () => ["\u624B\u724C", "\u88C5\u5907\u533A"].randomGet()).forResult();
        if (control) {
          choice = control;
        }
      }
      event.result = {
        bool: true,
        cost_data: choice == "\u624B\u724C" ? "h" : "e"
      };
    },
    async content(event, trigger, player) {
      const pos = event.cost_data;
      let num = player.countCards(pos);
      await player.chooseToDiscard(pos, num, true);
      num += player.getDamagedHp();
      await player.draw(num);
      await player.loseHp();
    }
  },
  //陶谦
  stdyirang: {
    audio: "yirang",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.countCards("h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        if (target == player2) {
          return false;
        }
        return !game.hasPlayer((current) => {
          return current != player2 && current.countCards("h") < target.countCards("h");
        });
      }).set("ai", function(target) {
        return get.attitude(_status.event.player, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const cards = player.getCards("h"), target = event.targets[0];
      let types = [];
      for (let i = 0; i < cards.length; i++) {
        types.add(get.type(cards[i], "trick"));
      }
      await player.give(cards, target);
      await player.draw(types.length);
    }
  },
  //纪灵
  stdshuangdao: {
    audio: "shuangren",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer(function(current) {
        return current != player && player.canCompare(current);
      });
    },
    async cost(event, trigger, player) {
      let goon;
      if (player.needsToDiscard() > 1) {
        goon = player.hasCard(function(card) {
          return card.number > 10 && get.value(card) <= 5;
        });
      } else {
        goon = player.hasCard(function(card) {
          return card.number >= 9 && get.value(card) <= 5 || get.value(card) <= 3;
        });
      }
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return player2.canCompare(target);
      }).set("ai", function(target) {
        var player2 = _status.event.player;
        if (_status.event.goon && get.attitude(player2, target) < 0) {
          return get.effect(target, { name: "sha" }, player2, player2);
        }
        return 0;
      }).set("goon", goon).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.chooseToCompare(target).forResult();
      if (result.bool) {
        if (game.hasPlayer(function(current) {
          if (!player.canUse("sha", current, false)) {
            return false;
          }
          return get.distance(target, current) <= 1;
        })) {
          const result2 = await player.chooseTarget("\u662F\u5426\u5BF9\u81F3\u591A\u4E24\u540D\u4E0E\u5176\u8DDD\u79BB\u4E3A1\u7684\u89D2\u8272\u5404\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F", [1, 2], function(card, player2, target2) {
            if (!player2.canUse("sha", target2, false)) {
              return false;
            }
            return get.distance(get.event().identity, target2) <= 1;
          }).set("ai", function(target2) {
            let player2 = _status.event.player;
            return get.effect(target2, { name: "sha" }, player2, player2);
          }).set("identity", target).forResult();
          if (result2.bool) {
            for (let targetx of result2.targets) {
              await player.useCard({ name: "sha", isCard: true }, targetx, false);
            }
          }
        } else {
          return;
        }
      } else {
        player.addTempSkill("rexianzhen3");
      }
    }
  },
  //李儒
  stdjuece: {
    audio: "rejuece",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => {
        let num = 0;
        current.getHistory("lose", (evt) => {
          var _a;
          if (((_a = evt.cards2) == null ? void 0 : _a.length) > 0) {
            num += evt.cards2.length;
          }
        });
        return num > 1;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u5BF9\u4E00\u540D\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u81F3\u5C11\u4E24\u5F20\u724C\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", function(card, player2, target) {
        return _status.event.targets.includes(target);
      }).set(
        "targets",
        game.filterPlayer((current) => {
          let num = 0;
          current.getHistory("lose", (evt) => {
            var _a;
            if (((_a = evt.cards2) == null ? void 0 : _a.length) > 0) {
              num += evt.cards2.length;
            }
          });
          return num > 1;
        })
      ).set("ai", (target) => {
        var player2 = _status.event.player;
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.damage();
    }
  },
  stdmieji: {
    audio: "remieji",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h", { type: ["trick", "delay"], color: "black" });
    },
    filterCard(card) {
      return get.color(card) == "black" && get.type(card, "trick") == "trick";
    },
    filterTarget(card, player, target) {
      return target != player;
    },
    discard: false,
    delay: false,
    check(card) {
      return 8 - get.value(card);
    },
    lose: false,
    async content(event, trigger, player) {
      await player.give(event.cards, event.target);
      await player.discardPlayerCard(event.target, "he", [1, 2]);
    },
    ai: {
      order: 9,
      result: {
        target: -1
      }
    }
  },
  //王允
  stdyunji: {
    audio: "jingong",
    enable: "chooseToUse",
    filterCard(card, player) {
      return get.type(card) == "equip";
    },
    position: "hes",
    viewAs: { name: "jiedao" },
    viewAsFilter(player) {
      return player.countCards("hes", { type: "equip" });
    },
    prompt: "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u501F\u5200\u6740\u4EBA\u4F7F\u7528",
    check(card) {
      const val = get.value(card);
      return 5 - val;
    }
  },
  stdzongji: {
    audio: "wylianji",
    trigger: {
      global: "damageEnd"
    },
    filter(event, player) {
      if (!event.card || !["sha", "juedou"].includes(event.card.name)) {
        return false;
      }
      if (!event.player.isIn() || !event.source || !event.source.isIn()) {
        return false;
      }
      return event.player.countCards("he") || event.source.countCards("he");
    },
    check(event, player) {
      let eff1 = get.effect(event.player, { name: "guohe_copy2" }, player, player), eff2 = get.effect(event.source, { name: "guohe_copy2" }, player, player);
      return eff1 + eff2 > 0;
    },
    logTarget(event) {
      return [event.player, event.source];
    },
    async content(event, trigger, player) {
      if (trigger.player.countCards("he")) {
        await player.discardPlayerCard(trigger.player, "he", true);
      }
      if (trigger.source.countCards("he")) {
        await player.discardPlayerCard(trigger.source, "he", true);
      }
    }
  },
  //四象封印·太阴
  //华歆
  stdyuanqing: {
    audio: "yuanqing",
    trigger: {
      player: "phaseEnd"
    },
    getCards(player) {
      let cards = [];
      player.getHistory("lose", (evt) => {
        if (evt.cards2 && evt.cards2.some((i) => get.position(i) == "d")) {
          cards.addArray(evt.cards2.filter((i) => get.position(i) == "d"));
        }
      });
      return cards;
    },
    filter(event, player) {
      let targets = lib.skill.stdyuanqing.logTarget(event, player);
      return targets && targets.length;
    },
    logTarget(event, player) {
      return game.filterPlayer((current) => {
        let cards = lib.skill.stdyuanqing.getCards(current);
        return cards && cards.length;
      });
    },
    async content(event, trigger, player) {
      for (const target of event.targets) {
        let cards = lib.skill.stdyuanqing.getCards(target);
        if (!cards.length) {
          continue;
        }
        const result = await target.chooseButton(["\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C", cards], true).forResult();
        if (result.bool) {
          await target.gain(result.links, "gain2");
        }
      }
    }
  },
  stdshuchen: {
    audio: "shuchen",
    enable: "chooseToUse",
    viewAsFilter(player) {
      return player != _status.currentPhase && player.countCards("h") > player.getHandcardLimit();
    },
    filterCard: true,
    position: "h",
    selectCard() {
      const player = get.player();
      return player.countCards("h") - player.getHandcardLimit();
    },
    viewAs: {
      name: "tao"
    },
    prompt: "\u5C06\u8D85\u51FA\u624B\u724C\u4E0A\u9650\u7684\u624B\u724C\u5F53\u6843\u4F7F\u7528",
    check(card) {
      return 15 - get.value(card);
    }
  },
  //玩姬
  stdqianchong: {
    mod: {
      cardUsable(card, player) {
        if (player.countCards("e") % 2 != 0) {
          return Infinity;
        }
      },
      targetInRange(card, player) {
        if (player.countCards("e") % 2 == 0) {
          return true;
        }
      }
    }
  },
  stdshangjian: {
    trigger: {
      player: "phaseJieshuBegin"
    },
    audio: "xinfu_shangjian",
    filter(event, player) {
      let num = 0, cards = [];
      player.getHistory("lose", (evt) => {
        if (evt.cards2) {
          num += evt.cards2.length;
        }
        if (evt.cards2.some((i) => get.position(i) == "d")) {
          cards.addArray(evt.cards2.filter((i) => get.position(i) == "d"));
        }
      });
      return cards.length && num > 0 && num <= player.hp;
    },
    async cost(event, trigger, player) {
      let cards = [];
      player.getHistory("lose", (evt) => {
        if (evt.cards2 && evt.cards2.some((i) => get.position(i) == "d")) {
          cards.addArray(evt.cards2.filter((i) => get.position(i) == "d"));
        }
      });
      const result = await player.chooseButton(["\u5C1A\u4FED\uFF1A\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C", cards]).set("ai", (button) => {
        return get.value(button.link, get.event().player);
      }).forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.links
      };
    },
    async content(event, trigger, player) {
      await player.gain(event.cost_data, "gain2");
    }
  },
  //王司徒
  stdgushe: {
    audio: "gushe",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      let num = 1, target = event.target;
      while (num > 0 && player.canCompare(target)) {
        num--;
        let winner = [], failure = [];
        let result = await player.chooseToCompare(target).forResult();
        if (result.bool) {
          failure.push(target);
          target.chat(lib.skill.gushe.chat.randomGet());
          await player.draw();
        } else if (result.tie) {
          failure = [player, target];
        } else {
          failure.push(player);
          target.chat(lib.skill.gushe.chat.randomGet());
          await target.draw();
        }
        if (player.canCompare(target)) {
          for (let loser of failure) {
            let choice = loser.countCards("h", (card) => get.value(card) <= 6 && card.number > 10) > 0;
            const { bool } = await loser.chooseBool("\u662F\u5426\u4E0E\u5176\u518D\u6B21\u62FC\u70B9\uFF1F").set("choice", choice).forResult();
            if (bool) {
              num++;
            }
          }
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          let hs = player.getCards("h");
          if (hs.some((card) => get.value(card) <= 6 && card.number > 10) || player.getHp() < 2 && player.getHp() + player.countCards("h", { name: ["tao", "jiu"] }) > 2 || player.getHp() > 1 && player.getHp() + player.countCards("h", { name: "tao" }) > 2) {
            return -1;
          }
          return 0;
        }
      }
    }
  },
  stdjici: {
    audio: "jici",
    trigger: {
      player: "compare",
      target: "compare"
    },
    filter(event, player) {
      if (event.player == player && event.iwhile) {
        return false;
      }
      return true;
    },
    check(event, player) {
      return player.getHp() < 2 && player.getHp() + player.countCards("h", { name: ["tao", "jiu"] }) > 2 || player.getHp() > 1 && player.getHp() + player.countCards("h", { name: "tao" }) > 2;
    },
    async content(event, trigger, player) {
      await player.loseHp();
      if (player == trigger.player) {
        trigger.num1 = 13;
      } else {
        trigger.num2 = 13;
      }
      game.log(player, "\u7684\u62FC\u70B9\u724C\u70B9\u6570\u4E3A13");
    }
  },
  //钟会
  stdxingfa: {
    audio: "gzpaiyi",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.getHp() <= player.countCards("h") && game.hasPlayer(function(current) {
        return current != player;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", function(card, player2, target) {
        return target != player2;
      }).set("ai", function(target) {
        var player2 = _status.event.player;
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      await event.targets[0].damage("nocard");
    },
    ai: {
      expose: 0.25,
      threaten: 1.7
    }
  },
  //刘璋
  stdyinge: {
    audio: "yinlang",
    usable: 1,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      return player != target && target.countCards("he");
    },
    async content(event, trigger, player) {
      const target = event.target;
      await target.chooseToGive(1, "he", player, true);
      let targets = game.filterPlayer((current) => {
        if (!target.canUse({ name: "sha", isCard: true }, current, false)) {
          return false;
        }
        if (current == player) {
          return true;
        }
        return player.inRange(current);
      });
      if (!targets.length) {
        return;
      }
      const result = await target.chooseTarget("\u9009\u62E9\u4F7F\u7528\u6740\u7684\u76EE\u6807", true).set("useTargets", targets).set("filterTarget", (card, player2, target2) => {
        let targets2 = get.event().useTargets;
        return targets2.includes(target2);
      }).set("ai", (target2) => {
        return get.effect(target2, { name: "sha", isCard: true }, get.player(), get.player());
      }).forResult();
      if (result.bool) {
        await target.useCard({ name: "sha", isCard: true }, result.targets);
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          return target.countCards("he") > 2 ? 1 : 0;
        }
      }
    }
  },
  stdshiren: {
    audio: "xiusheng",
    trigger: {
      target: "useCardToTargeted"
    },
    filter(event, player) {
      return event.card.name == "sha" && event.player != player;
    },
    usable: 1,
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw(2);
      await player.chooseToGive(event.targets[0], "he", true);
    }
  },
  stdjuyi: {
    zhuSkill: true,
    trigger: {
      player: "damageBegin4"
    },
    filter(event, player) {
      if (!event.source || event.source == player || !player.countCards("he")) {
        return false;
      }
      if (player.hasHistory("damage", (evt) => evt.source && evt.source == event.source)) {
        return false;
      }
      return event.source.group == "qun" && !player.getStorage("stdjuyi").includes(event.source);
    },
    async cost(event, trigger, player) {
      const result = await trigger.source.choosePlayerCard(
        player,
        "he",
        get.prompt(event.skill, player),
        "\u636E\u76CA\uFF1A\u662F\u5426\u83B7\u5F97" + get.translation(player) + "\u4E00\u5F20\u724C\u5E76\u9632\u6B62\u6B64\u6B21\u4F24\u5BB3\uFF1F"
      ).set("ai", (button) => {
        if (get.event().eff > 0) {
          return 0;
        }
        return get.value(button.link);
      }).set("eff", get.damageEffect(player, trigger.source, trigger.source)).forResult();
      event.result = {
        bool: result.bool,
        cards: result.links,
        targets: [trigger.source]
      };
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.give(event.cards, target);
      trigger.cancel();
      if (!player.getStorage("stdjuyi").length) {
        player.when({ global: "phaseEnd" }).step(async () => {
          delete player.storage.stdjuyi;
        });
      }
      player.markAuto("stdjuyi", target);
    }
  },
  //薛总
  stdfunan: {
    audio: "funan",
    trigger: {
      target: "shaMiss",
      global: "eventNeutralized"
    },
    usable: 1,
    filter(event, player, name) {
      if (event.type != "card" || event.player == player) {
        return false;
      }
      if (name != "shaMiss" && event._neutralize_event.player != player) {
        return false;
      }
      return event.cards && event.cards.someInD();
    },
    async content(event, trigger, player) {
      await player.gain(trigger.cards.filterInD(), "gain2");
    }
  },
  stdjiexun: {
    audio: "jiexun",
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return target.countCards("h");
      }).set("ai", function(target) {
        const player2 = _status.event.player;
        let eff = get.effect(target, { name: "guohe_copy2" }, player2, player2);
        if (target == player2) {
          return player2.countCards("h", { suit: "diamod" }) ? 2 : -2;
        }
        return eff * (target.countCards("h") > 4 ? -1 : 1);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await target.chooseToDiscard("h", 1, true).set("ai", (card) => {
        if (get.suit(card) == "diamond") {
          return 11 - get.value(card);
        }
        return 5 - get.value(card);
      }).forResult();
      if (!result.bool) {
        return;
      }
      if (get.suit(result.cards[0]) == "diamond") {
        await target.draw(2);
      }
    }
  },
  //徐庶
  stdwuyan: {
    audio: "wuyan",
    trigger: {
      player: "useCard"
    },
    forced: true,
    filter(event, player) {
      if (!event.cards || event.cards.length != 1 || get.type2(event.cards[0]) != "trick") {
        return false;
      }
      return event.card.name == "wuxie";
    },
    async content(_) {
    },
    mod: {
      cardname(card, player) {
        let info = lib.card[card.name];
        if (info && ["trick", "delay"].includes(info.type)) {
          return "wuxie";
        }
      }
    }
  },
  stdjujian: {
    audio: "jujian",
    trigger: { player: "useCardAfter" },
    usable: 1,
    filter(event, player) {
      return event.cards && event.cards.length && event.card.name == "wuxie";
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        return target.getUseValue(_status.event.getTrigger().cards[0]) * get.attitude(player2, target);
      }).forResult();
      event.result.cards = trigger.cards;
    },
    async content(event, trigger, player) {
      await event.targets[0].gain(event.cards, "gain2");
    }
  },
  //牢彭羕
  stdxiaofan: {
    audio: "olxiaofan",
    trigger: {
      player: "useCardAfter"
    },
    forced: true,
    filter(event, player) {
      const num = Math.min(3, lib.skill.olxiaofan.getNum(player)), pos = "jeh".slice(0, num);
      return num > 0 && player.countCards(pos);
    },
    async content(event, trigger, player) {
      const num = Math.min(3, lib.skill.olxiaofan.getNum(player)), pos = "jeh".slice(0, num);
      let index = 0;
      while (index < num) {
        const posi = pos[index];
        const hs = player.countCards(posi);
        if (hs > 0) {
          await player.chooseToDiscard(hs, posi, true);
        }
        index++;
      }
    },
    ai: {
      effect: {
        player_use(card, player) {
          if (get.type(card) == "equip") {
            return [0, -5];
          }
        }
      },
      neg: true
    }
  },
  stdtuishi: {
    audio: "oltuishi",
    mod: {
      wuxieJudgeEnabled: () => false,
      wuxieEnabled: () => false,
      cardEnabled: (card) => {
        if (card.name == "wuxie") {
          return false;
        }
      },
      aiValue: (player, card, val) => {
        if (card.name == "wuxie") {
          return 0;
        }
        var num = get.number(card);
        if (typeof get.strNumber(num, false) === "string") {
          return 0;
        }
      },
      aiUseful: (player, card, val) => {
        if (card.name == "wuxie") {
          return 0;
        }
        var num = get.number(card);
        if (typeof get.strNumber(num, false) === "string") {
          return 0;
        }
      },
      aiOrder: (player, card, order) => {
        var num = get.number(card);
        if (typeof get.strNumber(num, false) === "string") {
          return 0;
        }
        return order;
      }
    },
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      return typeof get.strNumber(get.number(event.card), false) === "string";
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.targets.length = 0;
      trigger.all_excluded = true;
      game.log(trigger.card, "\u88AB\u65E0\u6548\u4E86");
    }
  },
  //牢赵云
  oldjuejing: {
    audio: "xinjuejing",
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed && player.getHp() < player.maxHp;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.num += player.getDamagedHp();
    },
    mod: {
      maxHandcard: (player, num) => num + 2,
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing() || !get.tag(card, "recover")) {
          return num;
        }
        if (player.needsToDiscard() > 1) {
          return num;
        }
        return 0;
      }
    }
  },
  oldlonghun: {
    audio: "relonghun",
    inherit: "xinlonghun",
    prompt: () => `\u5C06${get.cnNumber(Math.max(1, get.player().getHp()))}\u5F20\u2666\u724C\u5F53\u505A\u6740\uFF0C\u2665\u724C\u5F53\u505A\u6843\uFF0C\u2663\u724C\u5F53\u505A\u95EA\uFF0C\u2660\u724C\u5F53\u505A\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528\u6216\u6253\u51FA`,
    selectCard: () => Math.max(1, get.player().getHp()),
    complexCard: true,
    log: false,
    async precontent(event, trigger, player) {
      player.logSkill("oldlonghun");
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        var name;
        switch (tag) {
          case "respondSha":
            name = "diamond";
            break;
          case "respondShan":
            name = "club";
            break;
          case "save":
            name = "heart";
            break;
        }
        if (!player.countCards("hes", { suit: name })) {
          return false;
        }
      },
      order(item, player) {
        if (player && _status.event.type == "phase") {
          var max = 0;
          var list = ["sha", "tao"];
          var map = { sha: "diamond", tao: "heart" };
          for (var i = 0; i < list.length; i++) {
            var name = list[i];
            if (player.countCards("hes", function(card) {
              return (name != "sha" || get.value(card) < 5) && get.suit(card, player) == map[name];
            }) >= Math.max(1, player.getHp()) && player.getUseValue({
              name,
              nature: name == "sha" ? "fire" : null
            }) > 0) {
              var temp = get.order({
                name,
                nature: name == "sha" ? "fire" : null
              });
              if (temp > max) {
                max = temp;
              }
            }
          }
          max /= 1.1;
          return max;
        }
        return 2;
      }
    },
    hiddenCard(player, name) {
      if (name == "wuxie" && _status.connectMode && player.countCards("hes") > 0) {
        return true;
      }
      if (name == "wuxie") {
        return player.countCards("hes", { suit: "spade" }) >= Math.max(1, get.player().getHp());
      }
      if (name == "tao") {
        return player.countCards("hes", { suit: "heart" }) >= Math.max(1, get.player().getHp());
      }
    }
  },
  //马良
  stdxiemu: {
    audio: "xiemu",
    global: "stdxiemu_global",
    subSkill: {
      global: {
        audio: "xiemu",
        enable: "phaseUse",
        usable: 1,
        filter(event, player) {
          if (!player.countCards("he", (card) => get.type(card) == "basic")) {
            return false;
          }
          return game.hasPlayer((current) => current.hasSkill("stdxiemu") && current != player);
        },
        filterTarget(card, player, target) {
          return target.hasSkill("stdxiemu") && target != player;
        },
        selectTarget() {
          const num = game.countPlayer((current) => current.hasSkill("stdxiemu") && current != get.player());
          return num > 1 ? 1 : -1;
        },
        filterCard(card) {
          return get.type(card) == "basic";
        },
        chessForceAll: true,
        position: "he",
        check(card) {
          return 4 - get.value(card);
        },
        prompt() {
          const list = game.filterPlayer((current) => {
            return current.hasSkill("stdxiemu");
          });
          return `\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${get.translation(list)}${list.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u653B\u51FB\u8303\u56F4+1\u3002`;
        },
        log: false,
        discard: false,
        lose: false,
        async content(event, trigger, player) {
          const card = event.cards[0], target = event.target;
          player.logSkill("stdxiemu", target);
          await player.showCards(card, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u534F\u7A46\u3011");
          await player.give(card, target, true);
          player.addTempSkill("stdxiemu_range");
          player.addMark("stdxiemu_range", 1, false);
        },
        ai: {
          order: 7,
          result: {
            target: 1
          }
        }
      },
      range: {
        charlotte: true,
        onremove: true,
        mod: {
          attackRange(player, num) {
            return num + player.countMark("stdxiemu_range");
          }
        },
        intro: {
          content: "\u672C\u56DE\u5408\u653B\u51FB\u8303\u56F4+#"
        }
      }
    }
  },
  stdnaman: {
    audio: "naman",
    enable: "phaseUse",
    usable: 1,
    viewAs: {
      name: "nanman"
    },
    viewAsFilter(player) {
      if (!player.countCards("he", (card) => get.type(card) == "basic")) {
        return false;
      }
    },
    filterCard(card) {
      return get.type(card) == "basic";
    },
    position: "he",
    selectCard: [1, Infinity],
    selectTarget() {
      return ui.selected.cards.length;
    },
    complexSelect: true
  },
  //蒋琬
  stdruwu: {
    audio: "olxvfa",
    enable: "chooseToUse",
    filter(event, player) {
      if (!event.stdruwu || !event.stdruwu.length) {
        return false;
      }
      if (event.filterCard(get.autoViewAs({ name: "juedou" }, "unsure"), player, event)) {
        return true;
      }
      if (event.filterCard(get.autoViewAs({ name: "wuzhong" }, "unsure"), player, event)) {
        return true;
      }
      return false;
    },
    onChooseToUse(event) {
      if (game.online || event.stdruwu) {
        return;
      }
      var list = event.player.getCards("e");
      var history = game.getGlobalHistory("everything", (evt) => evt.player == event.player && evt.name == "equip");
      list = list.filter((card) => {
        return !history.some((evt) => evt.cards && evt.cards.includes(card));
      });
      event.set("stdruwu", list);
    },
    chooseButton: {
      dialog(event, player) {
        var list = [];
        if (event.filterCard(get.autoViewAs({ name: "juedou" }, "unsure"), player, event)) {
          list.push(["\u9526\u56CA", "", "juedou"]);
        }
        if (event.filterCard(get.autoViewAs({ name: "wuzhong" }, "unsure"), player, event)) {
          list.push(["\u9526\u56CA", "", "wuzhong"]);
        }
        return ui.create.dialog("\u5112\u6B66", [list, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        var player = _status.event.player;
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          filterCard(card) {
            return _status.event.stdruwu.includes(card);
          },
          position: "e",
          audio: "olxvfa",
          popname: true,
          check(card) {
            return 8 - get.value(card);
          },
          viewAs: { name: links[0][2] }
        };
      },
      prompt(links, player) {
        return "\u5C06\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\u5F53\u505A" + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    hiddenCard(player, name) {
      var list = player.getCards("e");
      var history = game.getGlobalHistory("everything", (evt) => evt.player == player && evt.name == "equip");
      list = list.filter((card) => {
        return !history.some((evt) => evt.cards && evt.cards.includes(card));
      });
      if (!list.length) {
        return false;
      }
      return ["juedou", "wuzhong"].includes(name);
    },
    ai: {
      order: 1,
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
  stdchengshi: {
    audio: "spjincui",
    trigger: {
      global: "die"
    },
    filter(event, player) {
      return event.player != player;
    },
    check(event, player) {
      return event.player.countCards("e") > player.countCards("e");
    },
    logTarget: "player",
    skillAnimation: true,
    limited: true,
    animationColor: "fire",
    seatRelated: "changeSeat",
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.awakenSkill(event.name);
      game.broadcastAll(
        function(target1, target2) {
          game.swapSeat(target1, target2);
        },
        player,
        target
      );
      await player.swapEquip(target);
    },
    mark: true,
    intro: {
      content: "limited"
    },
    init: (player, skill) => player.storage[skill] = false
  },
  //孙邵
  stddingyi: {
    audio: "mjdingyi",
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return !event.player.countCards("e");
    },
    async cost(event, trigger, player) {
      event.result = await trigger.player.chooseBool(get.prompt(event.skill), "\u6478\u4E00\u5F20\u724C").forResult();
      event.result.targets = [trigger.player];
    },
    async content(event, trigger, player) {
      await event.targets[0].draw();
    }
  },
  stdzuici: {
    audio: "mjzuici",
    trigger: {
      player: "damageEnd"
    },
    filter(event, player) {
      if (!event.source) {
        return false;
      }
      return player.canMoveCard(
        null,
        null,
        game.filterPlayer((current) => current != event.source),
        event.source
      );
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const next = player.moveCard(
        game.filterPlayer((current) => current != trigger.source),
        trigger.source
      );
      next.prompt = get.prompt("stdzuici", trigger.source);
      next.prompt2 = "\u5C06\u573A\u4E0A\u4E00\u5F20\u724C\u79FB\u52A8\u5230\u5176\u533A\u57DF\u5185";
      next.logSkill = event.name;
      await next;
    }
  },
  //司马师
  stdjinglve: {
    audio: "jinglve",
    trigger: { global: "phaseDiscardBegin" },
    filter(event, player) {
      return player.countCards("h") > 1 && event.player != player;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), 2).set("ai", (card) => {
        if (!_status.event.bool) {
          return 0;
        }
        return 5 - get.value(card);
      }).set(
        "bool",
        (() => {
          if (get.attitude(player, trigger.player) >= 0) {
            return false;
          }
          const hs = trigger.player.countCards("h"), dis = trigger.player.needsToDiscard(0, true, true);
          return hs && dis > 0;
        })()
      ).forResult();
      event.result.targets = [trigger.player];
    },
    async content(event, trigger, player) {
      const cards = event.cards, target = event.targets[0];
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u666F\u7565\u3011");
      const next = player.give(cards, target);
      next.gaintag.add("stdjinglve");
      await next;
      trigger.player.addTempSkill("stdjinglve_discard");
      player.when({ global: "phaseDiscardEnd" }).filter((evt) => evt == trigger).step(async (event2, trigger2, player2) => {
        trigger2.player.removeSkill("stdjinglve_discard");
        const cards2 = [];
        game.getGlobalHistory("cardMove", function(evt) {
          if (evt.name == "cardsDiscard") {
            if (evt.getParent("phaseDiscard") == trigger2) {
              const moves = evt.cards.filterInD("d");
              cards2.addArray(moves);
            }
          }
          if (evt.name == "lose") {
            if (evt.type != "discard" || evt.position != ui.discardPile || evt.getParent("phaseDiscard") != trigger2) {
              return;
            }
            const moves = evt.cards.filterInD("d");
            cards2.addArray(moves);
          }
        });
        if (cards2.length) {
          const { bool, links } = await player2.chooseButton(["\u666F\u7565\uFF1A\u662F\u5426\u83B7\u5F97\u672C\u9636\u6BB5\u5F03\u7F6E\u7684\u4E00\u5F20\u724C\uFF1F", cards2]).forResult();
          if (bool) {
            await player2.gain(links, "gain2");
          }
        }
      });
    },
    subSkill: {
      discard: {
        charlotte: true,
        mod: {
          cardDiscardable(card, player, name) {
            if (name == "phaseDiscard" && card.hasGaintag("stdjinglve")) {
              return false;
            }
          }
        },
        onremove(player) {
          player.removeGaintag("stdjinglve");
        }
      }
    }
  },
  //岑昏
  stdjishe: {
    audio: "jishe",
    enable: "phaseUse",
    filter(event, player) {
      return player.getHandcardLimit() > 0;
    },
    locked: false,
    delay: false,
    async content(event, trigger, player) {
      player.addTempSkill("stdjishe_limit");
      player.addMark("stdjishe_limit", 1, false);
      player.draw("nodelay");
    },
    subSkill: {
      limit: {
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("stdjishe_limit");
          }
        },
        onremove: true,
        charlotte: true,
        marktext: "\u5962",
        intro: {
          content: "\u624B\u724C\u4E0A\u9650-#"
        }
      }
    },
    ai: {
      order: 10,
      result: {
        player(player) {
          if (!player.needsToDiscard(1)) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  stdwudu: {
    trigger: {
      global: "damageBegin4"
    },
    filter(event, player) {
      return !event.player.countCards("h");
    },
    logTarget: "player",
    check(event, player) {
      return player.maxHp > 1 && get.damageEffect(event.player, event.source, player) < 0;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await player.loseMaxHp();
    }
  },
  //公孙渊
  stdhuaiyi: {
    audio: "rehuaiyi",
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return player.countCards("h");
    },
    forced: true,
    async content(event, trigger, player) {
      const hs = player.getCards("h");
      await player.showCards(hs, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6000\u5F02\u3011");
      const colors = [];
      for (let card of hs) {
        colors.add(get.color(card));
      }
      if (colors.length < 2) {
        return;
      }
      const result = await player.chooseControl(colors).set("ai", () => {
        return _status.event.color;
      }).set(
        "color",
        (function() {
          return colors.sort((a, b) => {
            return player.countCards("h", { color: a }) - player.countCards("h", { color: b });
          })[0];
        })()
      ).forResult();
      const discards = player.getCards("h", { color: result.control });
      if (discards.length) {
        await player.discard(discards);
        if (game.hasPlayer((current) => current != player && current.countCards("he"))) {
          const result2 = await player.chooseTarget(`\u83B7\u5F97\u81F3\u591A${discards.length}\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u724C`, [1, discards.length], true, function(card, player2, target) {
            return target != player2 && target.countCards("he") > 0;
          }).set("ai", function(target) {
            const player2 = get.player();
            return get.effect(target, { name: "shunshou_copy2" }, player2, player2);
          }).forResult();
          await player.gainMultiple(result2.targets.sortBySeat(), "he");
          if (result2.targets.length > 1) {
            await player.loseHp();
          }
        }
      }
    }
  },
  stdfengbai: {
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    zhuSkill: true,
    logTarget: (event, player, triggername, target) => target,
    check(event, player) {
      return get.effect(event.indexedData, { name: "draw" }, player, player) > 0;
    },
    getIndex(event, player) {
      if (!event.getg || !event.getl) {
        return false;
      }
      const cards = event.getg(player);
      return game.filterPlayer((current) => {
        if (current == player || current.group != "qun") {
          return false;
        }
        const evt = event.getl(current);
        if (!evt || !evt.es) {
          return false;
        }
        game.log(evt.es);
        return evt.es.some((card) => cards.includes(card));
      }).sortBySeat();
    },
    async content(event, trigger, player) {
      await event.targets[0].draw();
    }
  },
  //刘表
  stdzishou: {
    audio: "zishou",
    trigger: {
      player: "phaseUseBefore"
    },
    check(event, player) {
      return player.countCards("h") + 2 <= player.getHandcardLimit();
    },
    async content(event, trigger, player) {
      await player.draw(game.countGroup());
      trigger.cancel();
    },
    ai: {
      threaten: 1.5
    }
  },
  stdjujin: {
    trigger: {
      player: "damageEnd"
    },
    filter(event, player) {
      if (!event.source || event.source.group != "qun") {
        return false;
      }
      return player.countCards("he") > 1;
    },
    zhuSkill: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt2(event.skill), 2, "he").set("ai", (card) => {
        const player2 = get.player();
        if (get.recoverEffect(player2, player2, player2) <= 0 || player2.hp >= player2.maxHp) {
          return 0;
        }
        return 5 - get.value(card);
      }).set("chooseonly", true).forResult();
    },
    async content(event, trigger, player) {
      const cards = event.cards;
      await player.discard(cards);
      if (player.isDamaged()) {
        await player.recover();
      }
    }
  },
  //伏皇后
  stdqiuyuan: {
    audio: "xinqiuyuan",
    inherit: "qiuyuan",
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const { card } = trigger;
      const result = await target.chooseToGive(`\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\uFF0C\u6216\u6210\u4E3A${get.translation(card)}\u7684\u989D\u5916\u76EE\u6807`, player).set("ai", (card2) => {
        const { player: player2, target: target2 } = get.event();
        return get.attitude(player2, target2) >= 0 ? 1 : -1;
      }).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        trigger.getParent().targets.push(target);
        trigger.getParent().triggeredTargets2.push(target);
        game.log(target, "\u6210\u4E3A\u4E86", card, "\u7684\u989D\u5916\u76EE\u6807");
      }
    }
  },
  stdzhuikong: {
    audio: "rezhuikong",
    trigger: { global: "phaseZhunbeiBegin" },
    check(event, player) {
      if (get.attitude(player, event.player) < -2) {
        var cards = player.getCards("h");
        if (cards.length > player.hp) {
          return true;
        }
        for (var i = 0; i < cards.length; i++) {
          var useful = get.useful(cards[i]);
          if (useful < 5) {
            return true;
          }
          if (get.number(cards[i]) > 9 && useful < 7) {
            return true;
          }
        }
      }
      return false;
    },
    filter(event, player) {
      if (player == event.player) {
        return false;
      }
      if (!player.canCompare(event.player)) {
        return false;
      }
      return _status.connectMode && player.hasCards("h") || player.hasCards("h", (card) => get.name(card) == "sha");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt(event.skill, trigger.player), "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u4E0E\u5176\u62FC\u70B9", (card) => {
        return get.name(card) == "sha";
      }).set("ai", (card) => {
        if (_status.event.effect) {
          return 6 - get.value(card);
        }
        return 0;
      }).set("effect", lib.skill.stdzhuikong.check(trigger, player)).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const next = player.chooseToCompare(target);
      if (!next.fixedResult) {
        next.fixedResult = {};
      }
      next.fixedResult[player.playerid] = event.cards[0];
      const result = await next.forResult();
      if (result == null ? void 0 : result.winner) {
        const card = result[result.winner == player ? "target" : "player"];
        if (!card || !result.winner.hasUseTarget(card)) {
          return;
        }
        await result.winner.chooseUseTarget(card);
      }
    }
  },
  //关兴
  stdwuyou: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.chooseToCompare(target).forResult();
      if (!result.bool) {
        player.addTempSkill(event.name + "_effect");
        await player.addAdditionalSkills(event.name + "_effect", "new_rewusheng");
      }
      const winner = result.winner;
      if (!winner) {
        return;
      }
      const loser = player == winner ? target : player;
      const juedou = get.autoViewAs({ name: "juedou", isCard: true });
      if (winner.canUse(juedou, loser, false)) {
        await winner.useCard(juedou, loser, false);
      }
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          return get.effect(target, { name: "juedou" }, player, player) * get.attitude(player, target);
        }
      }
    },
    derivation: "new_rewusheng",
    subSkill: {
      effect: {
        charlotte: true,
        mark: true,
        marktext: "\u4F51",
        intro: {
          content: "\u89C6\u4E3A\u62E5\u6709\u3016\u6B66\u5723\u3017"
        }
      }
    }
  },
  //四象封印·少阴
  //孙皓
  stdcanshi: {
    audio: "canshi",
    inherit: "canshi",
    forced: true,
    async content(event, trigger, player) {
      trigger.changeToZero();
      await player.draw(
        Math.max(
          1,
          game.countPlayer((target) => {
            if (player.hasSkill("guiming") && target != player && target.group == "wu") {
              return true;
            }
            return target.isDamaged();
          })
        )
      );
      player.addTempSkill("stdcanshi_effect");
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: "useCardToPlayered" },
        filter(event, player) {
          if (event.card.name != "sha" && get.type(event.card) != "trick") {
            return false;
          }
          return event.target.isDamaged() && player.countCards("he");
        },
        forced: true,
        autodelay: true,
        async content(event, trigger, player) {
          await player.chooseToDiscard({
            forced: true,
            position: "he"
          });
        }
      }
    }
  },
  //马腾
  stdxiongyi: {
    limited: true,
    audio: "xiongyi",
    enable: "phaseUse",
    filterTarget: true,
    selectTarget: [1, Infinity],
    multitarget: true,
    multiline: true,
    skillAnimation: true,
    animationColor: "thunder",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const targets = event.targets.sortBySeat();
      let keep = true;
      while (true) {
        let stop = false;
        for (const target of targets) {
          let next = target.chooseToUse(function(card) {
            const event2 = get.event();
            if (!lib.filter.cardEnabled(card, event2.player, event2)) {
              return false;
            }
            return get.name(card) == "sha";
          }, "\u96C4\u5F02\uFF1A\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u4E0D\u53EF\u88AB\u54CD\u5E94\u7684\u3010\u6740\u3011\uFF1F").set("oncard", (card) => {
            _status.event.directHit.addArray(game.players);
          });
          if (!keep) {
            next.set("prompt2", "\u82E5\u4F60\u4E0D\u4F7F\u7528\uFF0C\u5219\u7ED3\u675F\u6B64\u6D41\u7A0B");
          }
          const result = await next.forResult();
          if (!result.bool && !keep) {
            stop = true;
            break;
          }
        }
        if (keep) {
          keep = false;
        }
        if (stop) {
          break;
        }
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (player.hasUnknown()) {
            return 0;
          }
          return target.countCards("hs");
        }
      }
    }
  },
  stdyouji: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.canMoveCard(
        null,
        true,
        game.filterPlayer((i) => {
          return i.group == "qun";
        }),
        (card) => {
          var _a;
          return [3, 4, 6].includes(parseInt((_a = get.subtype(card)) == null ? void 0 : _a.slice("equip".length)));
        },
        "nojudge"
      );
    },
    direct: true,
    clearTime: true,
    zhuSkill: true,
    async content(event, trigger, player) {
      await player.moveCard({
        prompt: get.prompt2("stdyouji"),
        sourceTargets: game.filterPlayer((i) => {
          return i.group == "qun";
        }),
        filter(card) {
          var _a, _b;
          return [3, 4, 6].includes(parseInt((_b = (_a = get.subtype(card)) == null ? void 0 : _a.slice("equip".length)) != null ? _b : "0"));
        }
      }).set("nojudge", true).set("logSkill", "stdyouji");
    }
  },
  //马云禄
  stdfengpo: {
    audio: "fengpo",
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      var _a;
      return ((_a = event.card) == null ? void 0 : _a.name) == "sha" && [player, event.player].some((target) => {
        return target.isIn() && target.countCards("he");
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        const event2 = get.event().getTrigger();
        return [player2, event2.player].filter((targetx) => {
          return targetx.isIn() && targetx.countCards("he");
        }).includes(target);
      }).set("ai", (target) => {
        const player2 = get.event().player, aim = get.event().getTrigger().player;
        let eff = get.damageEffect(aim, player2, player2);
        if (aim === player2 && player2.getDiscardableCards(player2, "he", (card) => get.suit(card) == "diamond")) {
          eff /= 4;
        }
        return eff + get.effect(target, { name: "guohe" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.discardPlayerCard(target, "he", true).set("ai", (button) => {
        const suit = get.suit(button.link);
        return get.event().att * (suit == "diamond" ? 5 : 1) * get.value(button.link, player);
      }).set("prompt", "\u51E4\u9B44\uFF1A\u5F03\u7F6E" + (target != player ? get.translation(target) : "") + "\u4E00\u5F20\u724C").set("prompt2", "\u82E5\u5F03\u7F6E\u4E86\u65B9\u7247\u724C\uFF0C\u5219\u6B64\u4F24\u5BB3+1").set("att", get.sgnAttitude(player, target)).forResult();
      if (result.bool) {
        if (result.cards && result.cards.some((i) => get.suit(i, target) == "diamond")) {
          player.popup("\u6D17\u5177");
          trigger.num++;
        }
      }
    }
  },
  //蒋干
  stddaoshu: {
    audio: "daoshu",
    trigger: { global: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        return target != event.player && target.countCards("h");
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        const event2 = get.event().getTrigger();
        return target != event2.player && target.countCards("h");
      }).set("ai", (target) => {
        const player2 = get.event().player;
        if (get.attitude(player2, target) >= 0) {
          return 0;
        }
        return 1 / target.countCards("h");
      }).forResult();
    },
    async content(event, trigger, player) {
      player.tempBanSkill("stddaoshu", "roundStart", false);
      const target = event.targets[0];
      const result = await player.choosePlayerCard(target, "h", true).forResult();
      if (result.bool) {
        const cards = result.cards || [];
        if (cards.length) {
          await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u76D7\u4E66\u3011");
          await trigger.player.gain(cards, target, "give");
          const suits = cards.reduce((list, card) => {
            return list.add(get.suit(card, target));
          }, []);
          if (suits.length) {
            for (const i of [player, trigger.player]) {
              i.addTempSkill("stddaoshu_effect");
              i.markAuto("stddaoshu_effect", suits);
            }
          }
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          cardEnabled(card, player) {
            if (player.getStorage("stddaoshu_effect").includes(get.suit(card))) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (player.getStorage("stddaoshu_effect").includes(get.suit(card))) {
              return false;
            }
          }
        },
        intro: { content: "\u4E0D\u80FD\u4F7F\u7528$\u82B1\u8272\u7684\u724C" }
      }
    }
  },
  stddaizui: {
    audio: "spdaizui",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return player.isTempBanned("stddaoshu");
    },
    forced: true,
    async content(event, trigger, player) {
      delete player.storage.temp_ban_stddaoshu;
      player.popup("\u76D7\u4E66");
      game.log(player, "\u91CD\u7F6E\u4E86\u6280\u80FD", "#g\u3010\u76D7\u4E66\u3011");
    },
    ai: {
      combo: "stddaoshu"
    }
  },
  //周处
  stdxiongxia: {
    audio: "xianghai",
    enable: "chooseToUse",
    filterCard: true,
    selectCard: 2,
    position: "hes",
    viewAs: { name: "juedou" },
    selectTarget: 2,
    viewAsFilter(player) {
      if (player.countCards("hes") < 2) {
        return false;
      }
    },
    check(card) {
      if (get.name(card) == "sha") {
        return 4 - get.value(card);
      }
      return 7.5 - get.value(card);
    },
    onuse(links, player) {
      player.addTempSkill("stdxiongxia_effect");
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return event.skill == "stdxiongxia" && (event.targets || []).every((target) => {
            return target.getHistory("damage", (evt) => {
              return evt.card && evt.card == event.card;
            }).length;
          });
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.tempBanSkill("stdxiongxia");
        }
      }
    }
  },
  //吕玲绮
  stdhuiji: {
    audio: "guowu",
    trigger: { player: "useCard2" },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      return game.hasPlayer((target) => {
        return !event.targets.includes(target) && lib.filter.targetEnabled2(event.card, player, target) && lib.filter.targetInRange(event.card, player, target);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        get.prompt2(event.skill),
        (card, player2, target) => {
          const event2 = get.event().getTrigger();
          return !event2.targets.includes(target) && lib.filter.targetEnabled2(event2.card, player2, target) && lib.filter.targetInRange(event2.card, player2, target);
        },
        [1, 2]
      ).set("ai", (target) => {
        const player2 = get.event().player, event2 = get.event().getTrigger();
        return get.effect(target, event2.card, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.targets.addArray(event.targets);
      player.addTempSkill("stdhuiji_effect");
      trigger.card.stdhuiji = true;
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { global: "chooseToUseBegin" },
        filter(event, player) {
          var _a;
          if (event._stdhuiji_effect) {
            return false;
          }
          const evt = event.getParent(2);
          return (_a = evt.card) == null ? void 0 : _a.stdhuiji;
        },
        forced: true,
        popup: false,
        forceDie: true,
        async content(event, trigger, player) {
          trigger._stdhuiji_effect = true;
          const targets = trigger.getParent(2).targets.filter((i) => {
            return i != trigger.player;
          }).sortBySeat();
          if (targets.length) {
            for (const target of targets) {
              if (!target.isIn()) {
                continue;
              }
              const next = target.chooseToUse("\u6325\u6218\uFF1A\u662F\u5426\u66FF" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u3010\u95EA\u3011\uFF1F", function(card) {
                if (get.name(card) != "shan") {
                  return false;
                }
                return lib.filter.filterCard.apply(this, arguments);
              });
              next.set("ai", () => {
                const event2 = _status.event;
                return get.attitude(event2.player, event2.source) - 2;
              });
              next.set("skillwarn", "\u66FF" + get.translation(player) + "\u4F7F\u7528\u4E00\u5F20\u95EA");
              next.autochoose = lib.filter.autoRespondShan;
              next.set("source", player);
              const result = await next.forResult();
              if (result.bool) {
                trigger.result = {
                  bool: true,
                  card: { name: "shan", isCard: true, cards: result.cards.slice() },
                  cards: result.cards.slice()
                };
                trigger.responded = true;
                trigger.animate = false;
                break;
              }
            }
          }
        }
      }
    }
  },
  //羊祜
  stdmingfa: {
    audio: "dcmingfa",
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => target.getHp() > 1);
    },
    filterTarget(card, player, target) {
      return target.getHp() > 1;
    },
    async content(event, trigger, player) {
      const target = event.target;
      await target.damage();
      if (target.isIn()) {
        player.tempBanSkill("stdmingfa", "forever");
        player.addSkill("stdmingfa_used");
        player.markAuto("stdmingfa_used", [target]);
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        trigger: { global: ["dieAfter", "recoverAfter"] },
        filter(event, player) {
          return player.getStorage("stdmingfa_used").includes(event.player);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a, _b;
          (_b = (_a = player.storage.temp_ban_stdmingfa) == null ? void 0 : _a.delete) == null ? void 0 : _b.call(_a);
          delete player.storage[`temp_ban_stdmingfa`];
          player.popup("\u660E\u4F10");
          game.log(player, "\u6062\u590D\u4E86\u6280\u80FD", "#g\u3010\u660E\u4F10\u3011");
          player.removeSkill("stdmingfa_used");
        }
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          return get.sgn(get.attitude(player, target)) * get.damageEffect(target, player, player);
        }
      }
    }
  },
  //骆统
  stdrenzheng: {
    audio: "renzheng",
    trigger: { global: ["damageCancelled", "damageZero"] },
    filter(event, player, name) {
      var _a;
      if (!((_a = _status.currentPhase) == null ? void 0 : _a.isIn())) {
        return false;
      }
      if (name == "damageCancelled") {
        return true;
      }
      return event.change_history.some((i) => i < 0);
    },
    forced: true,
    logTarget: () => _status.currentPhase,
    async content(event, trigger, player) {
      _status.currentPhase.draw();
    }
  },
  stdjinjian: {
    audio: "jinjian",
    trigger: {
      source: "damageBegin2",
      player: "damageBegin4"
    },
    filter(event, player, name) {
      return !player.getStorage("stdjinjian_used").includes(name.slice(11));
    },
    prompt2(event, player, name) {
      return `\u9632\u6B62\u5373\u5C06${name == "damageBegin2" ? "\u9020\u6210" : "\u53D7\u5230"}\u7684\u4F24\u5BB3`;
    },
    check(event, player) {
      return get.damageEffect(event.player, event.source, player) < 0;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.addTempSkill("stdjinjian_used");
      player.markAuto("stdjinjian_used", event.triggername.slice(11));
      player.addTempSkill(`stdjinjian_effect${event.triggername.slice(11)}`);
      player.addMark(`stdjinjian_effect${event.triggername.slice(11)}`, 1, false);
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      effect2: {
        trigger: { source: "damageBegin1" },
        forced: true,
        charlotte: true,
        onremove: true,
        async content(event, trigger, player) {
          const num = player.countMark(event.name);
          trigger.num += num;
          player.removeMark(event.name, num, false);
        },
        marktext: "\u8FDB",
        intro: {
          content: "\u4E0B\u6B21\u9020\u6210\u7684\u4F24\u5BB3+$"
        }
      },
      effect4: {
        trigger: { player: "damageBegin3" },
        forced: true,
        charlotte: true,
        onremove: true,
        async content(event, trigger, player) {
          const num = player.countMark(event.name);
          trigger.num += num;
          player.removeMark(event.name, num, false);
        },
        marktext: "\u8C0F",
        intro: {
          content: "\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+$"
        }
      }
    },
    ai: {
      maixie_defend: true,
      threaten: 0.9,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (player._stdjinjian_tmp) {
            return;
          }
          if (_status.event.getParent("useCard", true) || _status.event.getParent("_wuxie", true)) {
            return;
          }
          if (get.tag(card, "damage")) {
            if (target.hasSkill("stdjinjian_effect4")) {
              return [1, -2];
            } else if (!target.getStorage("stdjinjian_used").includes("4")) {
              if (get.attitude(player, target) > 0) {
                return [0, 0.2];
              }
              if (get.attitude(player, target) < 0) {
                var sha = player.getCardUsable({ name: "sha" });
                player._stdjinjian_tmp = true;
                var num = player.countCards("h", function(card2) {
                  if (card2.name == "sha") {
                    if (sha == 0) {
                      return false;
                    } else {
                      sha--;
                    }
                  }
                  return get.tag(card2, "damage") && player.canUse(card2, target) && get.effect(target, card2, player, player) > 0;
                });
                delete player._stdjinjian_tmp;
                if (player.hasSkillTag("damage")) {
                  num++;
                }
                if (num < 2) {
                  return [0, 0.8];
                }
              }
            }
          }
        }
      }
    }
  },
  //李傕
  stdxiongsuan: {
    audio: "xinfu_langxi",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.isMaxHp();
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        "\u8BF7\u9009\u62E9\u3010\u51F6\u7B97\u3011\u7684\u76EE\u6807",
        lib.translate.stdxiongsuan_info,
        (card, player2, target) => {
          return target.getHp() == player2.getHp();
        },
        [1, Infinity],
        true
      ).set("ai", (target) => {
        const player2 = get.event().player;
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    locked: true,
    async content(event, trigger, player) {
      for (const i of event.targets) {
        await i.damage();
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (target.hp <= 1 || !target.hasFriend() || !_status.currentPhase || !get.tag(card, "damage")) {
            return;
          }
          let hp = target.hp - 1;
          if (game.hasPlayer((cur) => {
            return cur.hp > hp;
          })) {
            return;
          }
          let ori = game.countPlayer((cur) => {
            return cur.hp === hp + 1 && get.attitude(target, cur) <= 0;
          }), now = game.countPlayer((cur) => {
            return cur.hp === hp && get.attitude(target, cur) <= 0;
          }), seat = 1, tar = _status.currentPhase.next;
          while (tar !== target) {
            if (get.attitude(target, tar) <= 0) {
              seat++;
            }
            tar = tar.next;
          }
          return [1, 2 * (now - ori) / seat];
        }
      }
    }
  },
  //程普
  stdchunlao: {
    audio: "chunlao",
    trigger: { player: "phaseDiscardEnd" },
    filter(event, player) {
      return (event.cards || []).length >= 2 && game.hasPlayer((target) => target != player);
    },
    async cost(event, trigger, player) {
      const cards = trigger.cards;
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u7528" + get.translation(cards) + "\u4EA4\u6362\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C", (card, player2, target) => target != player2).set("ai", (target) => {
        const { cards: cards2, player: player2 } = get.event();
        const att = get.attitude(player2, target);
        return (cards2.length - target.countCards("h") + 0.1) * att;
      }).set("cards", cards).forResult();
    },
    async content(event, trigger, player) {
      const cards = trigger.cards, target = event.targets[0];
      await target.loseToDiscardpile(target.getCards("h"));
      await target.gain(cards, "gain2").set("giver", player);
      if (player.isDamaged()) {
        const { bool } = await target.chooseBool("\u662F\u5426\u4EE4" + get.translation(player) + "\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F").set("choice", get.recoverEffect(player, target, target) > 0).forResult();
        if (bool) {
          target.line(player);
          await player.recover(target);
        }
      }
    }
  },
  //文鸯
  stdquedi: {
    audio: "dbquedi",
    enable: "chooseToUse",
    filterCard: { name: "sha" },
    position: "hes",
    viewAs: { name: "juedou" },
    viewAsFilter(player) {
      if (!player.countCards("hes", { name: "sha" })) {
        return false;
      }
    },
    check(card) {
      return 6 - get.value(card);
    }
  },
  //邓芝
  //只因盟
  stdzhiyinmeng: {
    audio: "weimeng",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countCards("he");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        filterCard: true,
        position: "he",
        selectCard: [1, Infinity],
        complexCard: true,
        complexTarget: true,
        complexSelect: true,
        allowChooseAll: true,
        ai1(card) {
          if (ui.selected.cards.length && card.name != "du") {
            return 0;
          }
          if (card.name == "du") {
            return 114514;
          }
          return 5 - get.value(card);
        },
        ai2(target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          const player2 = get.event().player, att = get.attitude(player2, target);
          if (ui.selected.cards[0].name == "du") {
            if (!target.hasSkillTag("nodu")) {
              return -att;
            }
            return -1e-5 * att;
          }
          return att;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.give(event.cards, target);
      await target.chooseToGive("he", [1, Infinity], player, "allowChooseAll");
    }
  },
  stdhehe: {
    audio: "jianliang",
    trigger: { player: "phaseDrawEnd" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        return target != player && target.countCards("h") == player.countCards("h");
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        get.prompt2(event.skill),
        (card, player2, target) => {
          return target != player2 && target.countCards("h") == player2.countCards("h");
        },
        [1, 2]
      ).set("ai", (target) => {
        const player2 = get.event().player;
        return get.effect(target, { name: "draw" }, player2, player2);
      }).forResult();
    },
    locked: true,
    async content(event, trigger, player) {
      await game.asyncDraw(event.targets);
      await game.delayx();
    }
  },
  //张翼
  stdzhiyi: {
    audio: "zhiyi",
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return player.getHistory("useCard", (evt) => {
        return evt.card.name == "sha";
      }).length;
    },
    forced: true,
    async content(event, trigger, player) {
      const result = await player.chooseUseTarget("\u6267\u4E49\uFF1A\u89C6\u4E3A\u4F7F\u7528\u3010\u6740\u3011\uFF0C\u6216\u6478\u4E00\u5F20\u724C", { name: "sha" }, false).forResult();
      if (!result.bool) {
        await player.draw();
      }
    }
  },
  //大魏汉尼拔
  stdshefu: {
    audio: "shefu",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.countCards("h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt(event.skill), "\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", "h").set("ai", (card) => {
        return (lib.card.list.slice().map((list) => list[2]).filter((name) => {
          return card.name == name;
        }).length - 1) / (get.value(card) || 0.5);
      }).forResult();
    },
    async content(event, trigger, player) {
      await player.addToExpansion({
        cards: event.cards,
        source: player,
        animate: "giveAuto",
        gaintag: ["stdshefu"]
      });
    },
    marktext: "\u4F0F",
    intro: {
      markcount: "expansion",
      mark(dialog, _, player) {
        const cards = player.getExpansions("stdshefu");
        if (player.isUnderControl(true) && cards.length) {
          dialog.addAuto(cards);
        } else {
          return "\u5171\u6709" + get.cnNumber(cards.length) + "\u5F20\u201C\u4F0F\u5175\u201D";
        }
      }
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    group: "stdshefu_effect",
    subSkill: {
      effect: {
        audio: "shefu",
        trigger: { global: "useCard" },
        filter(event, player) {
          return player.getExpansions("stdshefu").some((card) => card.name == event.card.name);
        },
        async cost(event, trigger, player) {
          let result = await player.chooseButton(["###" + get.prompt("stdshefu") + "###\u5F03\u7F6E\u4E00\u5F20\u540C\u540D\u724C\uFF0C\u4EE4\u6B64\u724C\u65E0\u6548", player.getExpansions("stdshefu")]).set("filterButton", (button) => {
            return button.link.name == get.event().getTrigger().card.name;
          }).set("ai", (button) => {
            return get.event().goon ? 1 : 0;
          }).set("goon", lib.skill.sbkanpo.subSkill.kanpo.check(trigger, player)).forResult();
          if (result.bool && result.links) {
            result.cards = result.links.slice();
            delete result.links;
          }
          event.result = result;
        },
        async content(event, trigger, player) {
          await player.loseToDiscardpile(event.cards);
          trigger.targets.length = 0;
          trigger.all_excluded = true;
        }
      }
    }
  },
  stdyibing: {
    audio: "benyu",
    trigger: { global: "dying" },
    filter(event, player) {
      return event.player != player && event.player.countCards("eh");
    },
    logTarget: "player",
    check(event, player) {
      return get.effect(event.player, { name: "shunshou_copy2" }, player, player) > 0;
    },
    async content(event, trigger, player) {
      await player.gainPlayerCard(trigger.player, "he", `\u83B7\u5F97${get.translation(trigger.player)}\u4E00\u5F20\u724C`, true);
    }
  },
  //樊玉凤
  stdbazhan: {
    audio: "bazhan",
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterCard: true,
    position: "h",
    filterTarget(card, player, target) {
      return target != player && target.hasSex("male");
    },
    discard: false,
    lose: false,
    delay: false,
    usable: 2,
    check(card) {
      if (card.name == "du") {
        return 114514;
      }
      return 5 - get.value(card);
    },
    async content(event, trigger, player) {
      const target = event.target;
      await player.showCards(event.cards);
      await player.give(event.cards, target, "visible");
      if (target.countCards("h")) {
        await target.chooseToGive(player, (card, player2) => {
          return get.type2(card) != get.type2(get.event().cards[0]);
        }).set("cards", event.cards);
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          const cardxx = ui.selected.cards[0];
          if (cardxx.name == "du") {
            return -100;
          }
          if (!player.hasSkill("stdzhanying")) {
            return 1;
          }
          if (target.countMark("stdzhanying_count") == target.countCards("h") + 1) {
            const cards = player.getCards("hs", (card) => {
              return card != cardxx && get.tag(card, "damage") && player.canUse(card, target) && get.effect(target, card, player, player) > 0;
            });
            if (!cards.length) {
              return 1;
            }
            let cardx = cards.filter((card) => get.name(card) == "sha");
            cardx.sort((a, b) => get.effect(target, b, player, player) - get.effect(target, a, player, player));
            cardx = cardx.slice(Math.min(cardx.length, player.getCardUsable("sha")), cardx.length);
            cards.removeArray(cardx);
            return -cards.reduce((sum, card) => sum + get.effect(target, card, player, player), 0);
          }
          return 1;
        }
      }
    }
  },
  stdzhanying: {
    audio: "jiaoying",
    trigger: { global: "damageBegin2" },
    filter(event, player) {
      if (_status.currentPhase !== player) {
        return false;
      }
      return event.player.countCards("h") > event.player.countMark("stdzhanying_count");
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.num++;
    },
    global: "stdzhanying_mark",
    subSkill: {
      count: {
        charlotte: true,
        onremove: true,
        intro: {
          markcount: (storage) => (storage || 0).toString(),
          content: "\u672C\u56DE\u5408\u5F00\u59CB\u65F6\u624B\u724C\u6570\u4E3A#\u5F20"
        }
      },
      mark: {
        charlotte: true,
        trigger: { global: "phaseBegin" },
        filter(event, player) {
          return event.player.hasSkill("stdzhanying", null, null, false);
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.addTempSkill("stdzhanying_count");
          player.addMark("stdzhanying_count", player.countCards("h"), false);
        },
        mod: {
          cardEnabled(card, player) {
            if (!_status.currentPhase || !_status.currentPhase.hasSkill("stdzhanying")) {
              return;
            }
            if (get.color(card) == "red" && player.countMark("stdzhanying_count") < player.countCards("h")) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (!_status.currentPhase || !_status.currentPhase.hasSkill("stdzhanying")) {
              return;
            }
            if (get.color(card) == "red" && player.countMark("stdzhanying_count") < player.countCards("h")) {
              return false;
            }
          }
        }
      }
    }
  },
  //F1
  stdtiaohe: {
    audio: "fyjianyu",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((tar1) => {
        return tar1.countDiscardableCards(player, "e", (i) => get.subtype(i) == "equip2") && game.hasPlayer((tar2) => {
          return tar1 !== tar2 && tar2.countDiscardableCards(player, "e");
        });
      });
    },
    filterTarget(card, player, target) {
      if (!ui.selected.targets.length || ui.selected.targets[0].countDiscardableCards(player, "e", (i) => get.subtype(i) == "equip2")) {
        return target.countDiscardableCards(player, "e");
      }
      return target.countDiscardableCards(player, "e", (i) => get.subtype(i) == "equip2");
    },
    selectTarget() {
      return 2;
    },
    complexTarget: true,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const targets = event.targets.slice();
      if (targets.length == 1) {
        await player.discardPlayerCard("ej", targets[0], true, 2).set("filterButton", (button) => {
          let position = get.position(button.link), subtype = get.subtype(button.link);
          if (!subtype || !subtype.startsWith("equip")) {
            return false;
          }
          if (ui.selected.buttons.length) {
            let pos = get.position(ui.selected.buttons[0].link), sub = get.subtype(ui.selected.buttons[0].link);
            if (pos == "e" && position == "e") {
              return false;
            }
            if (sub == "equip2") {
              return true;
            }
            return subtype == "equip2";
          }
          if (position == "e") {
            if (!get.event().js.some((i) => get.subtype(i) == "equip2")) {
              return subtype == "equip2";
            }
            return true;
          }
          if (!get.event().es.length) {
            return subtype == "equip2";
          }
          return true;
        }).set(
          "es",
          targets[0].getDiscardableCards(player, "e", (i) => get.subtype(i) == "equip2")
        ).set(
          "js",
          targets[0].getDiscardableCards(player, "j", (i) => get.type(i) == "equip")
        );
        return;
      }
      let canfj = targets.filter((target) => {
        return target.countDiscardableCards(player, "e", (i) => get.subtype(i) == "equip2");
      });
      for (let i = 0; i < 2; i++) {
        if (i && canfj.includes(targets[i]) && !targets[i].countDiscardableCards(player, "e", (i2) => get.subtype(i2) == "equip2")) {
          break;
        }
        const result = await player.discardPlayerCard("e", targets[i], true).set("filterButton", (button) => {
          if (get.event().fj) {
            return get.subtype(button.link) == "equip2";
          }
          return get.type(button.link) == "equip";
        }).set("fj", canfj.length === 1 && canfj.includes(targets[i])).forResult();
        if (result.bool && get.subtype(result.cards[0]) == "equip2") {
          canfj = [];
        }
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          let att = get.attitude(player, target), es = [];
          target.countDiscardableCards(player, "e", (i) => {
            es.push(get.value(i, target));
          });
          let min = Math.min(...es), max = Math.max(...es), ext = target.hasSkillTag("noe") ? 10 : 0;
          if (att <= 0) {
            return ext - max;
          }
          return ext - min;
        }
      }
    }
  },
  stdqiansu: {
    audio: "shengxi_feiyi",
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return get.type2(event.card) == "trick" && !player.countCards("e");
    },
    frequent: true,
    async content(event, trigger, player) {
      player.draw();
    },
    ai: {
      noe: true,
      effect: {
        target(card, player, target) {
          if (target.countCards("e")) {
            return;
          }
          if (target == player && get.type(card) == "equip" && get.equipValue(card) < 5) {
            return 0;
          }
          if (get.type2(card) == "trick") {
            return [1, 0.6];
          }
        }
      }
    }
  }
};
var skill_default = skills;
export {
  skill_default as default
};
