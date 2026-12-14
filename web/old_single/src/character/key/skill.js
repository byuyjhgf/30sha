import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //加纳天善（改版）
  tenzen_fenghuan: {
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      if (player == event.player || event.targets.length != 1 || event.targets[0] != player || !event.player.isIn() || event.card.name != "sha" && (get.type(event.card, null, false) != "trick" || !get.tag(event.card, "damage"))) {
        return false;
      }
      if (!player.canUse(
        {
          name: event.card.name,
          nature: event.card.nature,
          isCard: true
        },
        event.player,
        false
      )) {
        return false;
      }
      let num = get.number(event.card);
      if (typeof num != "number") {
        return false;
      }
      num *= 2;
      let hs = player.getCards("he");
      for (const i of hs) {
        num -= get.number(i);
        if (num <= 0) {
          return true;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      const num = get.number(trigger.card) * 2, card = {
        name: trigger.card.name,
        nature: trigger.card.nature,
        isCard: true
      };
      event.result = await player.chooseToDiscard("he", get.prompt(event.skill, trigger.player), "\u5F03\u7F6E\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E0D\u5C0F\u4E8E" + num + "\u7684\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20" + get.translation(card), "chooseonly").set("selectCard", function() {
        let cards = ui.selected.cards, num2 = _status.event.cardNumber;
        for (const i of cards) {
          num2 -= get.number(i);
          if (num2 <= 0) {
            return [cards.length, cards.length + 1];
          }
        }
        return [cards.length + 1, cards.length + 1];
      }).set("cardNumber", num).set("effect", get.effect(trigger.player, card, player, player)).set("ai", (card2) => {
        let eff = _status.event.effect;
        if (eff <= 0) {
          return 0;
        }
        for (const i of ui.selected.cards) {
          eff -= get.value(i) / Math.sqrt(get.number(i) / 3);
        }
        return eff - get.value(card2) / Math.sqrt(get.number(card2) / 3);
      }).forResult();
    },
    async content(event, trigger, player) {
      await player.discard(event.cards);
      let card = {
        name: trigger.card.name,
        nature: trigger.card.nature,
        isCard: true
      }, target = trigger.player;
      if (target.isIn() && player.canUse(card, target, false)) {
        await player.useCard(card, target, false);
      }
    }
  },
  tenzen_retianquan: {
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name == "sha" && (player.hp > 0 || player.hasCard((card) => {
        return lib.filter.cardDiscardable(card, player, "tenzen_retianquan");
      }, "he"));
    },
    logTarget: "target",
    usable: 1,
    check(event, player) {
      if (get.attitude(player, event.target) >= 0) {
        return false;
      }
      if (player.hp > player.maxHp / 2) {
        return true;
      }
      if (player.hasCard((card) => {
        return lib.filter.cardDiscardable(card, player, "tenzen_retianquan") && get.value(card) < 6;
      }, "he")) {
        return true;
      }
      return true;
    },
    prompt2: "\u4F60\u53EF\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E09\u5F20\u724C\uFF08\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5C0F\u4E8E\u4F53\u529B\u4E0A\u9650\u768450%\uFF0C\u5219\u6539\u4E3A\u5C55\u793A\u4E94\u5F20\u724C\uFF09\u3002\u6BCF\u6709\u4E00\u5F20\u57FA\u672C\u724C\uFF0C\u5176\u6240\u9700\u4F7F\u7528\u7684\u3010\u95EA\u3011\u7684\u6570\u91CF\u4FBF+1\u3002\u7136\u540E\u82E5\u6B64\u724C\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u83B7\u5F97\u5C55\u793A\u724C\u4E2D\u7684\u6240\u6709\u975E\u57FA\u672C\u724C\u3002",
    async content(event, trigger, player) {
      const result = await player.chooseToDiscard("\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u70B9\u300C\u53D6\u6D88\u300D\u5931\u53BB1\u70B9\u4F53\u529B", "he").set("goon", player.hp > player.maxHp / 2).set("ai", (card) => {
        const val = get.value(card);
        if (_status.event.goon) {
          return 0.1 - val;
        }
        return 6 - val;
      }).forResult();
      if (!result.bool) {
        await player.loseHp();
      }
      const cards = get.cards(player.hp <= player.maxHp / 2 ? 5 : 3);
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5929\u5168\u3011");
      const next = game.cardsGotoOrdering(cards);
      next.relatedEvent = trigger.getParent();
      await next;
      const num = cards.filter((card) => get.type(card, null, false) == "basic").length;
      if (num && trigger.card.name == "sha") {
        const id = trigger.target.playerid;
        const map = trigger.getParent().customArgs;
        if (!map[id]) {
          map[id] = {};
        }
        if (typeof map[id].shanRequired == "number") {
          map[id].shanRequired += num;
        } else {
          map[id].shanRequired = 1 + num;
        }
      }
      if (num < 5) {
        const next2 = game.createEvent("tenzen_retianqua_gain");
        next2.cards = cards;
        next2.player = player;
        next2.setContent(async (event2, trigger2, player2) => {
          if (player2.getHistory("sourceDamage", (evt) => evt.card == event2.getParent().card).length > 0) {
            await player2.gain(
              event2.cards.filter((card) => get.type(card, null, false) != "basic"),
              "gain2"
            );
          }
        });
        event.next.remove(next2);
        trigger.getParent().after.push(next2);
      }
    }
  },
  //藤林杏
  kyou_zhidian: {
    locked: false,
    mod: {
      targetInRange(card) {
        if (card.kyou_zhidian) {
          return true;
        }
      },
      aiOrder(player, card, numx) {
        let num = _status.event._kyou_zhidian_baseValue;
        if (num > 0 && get.type2(card) == "trick" && player.getUseValue(card) < num) {
          return numx / 10;
        }
      }
    },
    enable: "chooseToUse",
    filter(event, player) {
      return player.countCards("hs", (card) => get.type2(card) == "trick") > 0;
    },
    filterCard(card) {
      return get.type2(card) == "trick";
    },
    onChooseToUse(event) {
      event._kyou_zhidian_baseValue = event.player.getUseValue({
        name: "sha"
      });
    },
    check(card) {
      let num = _status.event._kyou_zhidian_baseValue, player = _status.event.player;
      return num - player.getUseValue(card);
    },
    prompt: "\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528",
    viewAs: {
      name: "sha",
      kyou_zhidian: true
    },
    group: "kyou_zhidian_aim",
    ai: {
      respondSha: true,
      skillTagFilter: (player) => player.countCards("hs", (card) => get.type2(card) == "trick") > 0
    },
    subSkill: {
      aim: {
        trigger: {
          player: "useCardToPlayered"
        },
        forced: true,
        locked: false,
        filter(event, player) {
          return event.isFirstTarget && event.card.name == "sha";
        },
        logTarget: "target",
        async content(event, trigger, player) {
          const list = ["\u4E0D\u53EF\u88AB\u54CD\u5E94", "\u65E0\u89C6\u9632\u5177", "\u4F24\u5BB3+1", "\u4E0D\u8BA1\u5165\u6B21\u6570"];
          list.remove(player.storage.kyou_zhidian);
          const result = await player.chooseControl(list).set("prompt", "\u63B7\u5178\uFF1A\u8BF7\u4E3A" + get.translation(trigger.card) + "\u9009\u62E9\u4E00\u79CD\u6548\u679C").set("choice", (() => {
            if (list.includes("\u4E0D\u8BA1\u5165\u6B21\u6570") && player.hasSha()) {
              return "\u4E0D\u8BA1\u5165\u6B21\u6570";
            }
            if (list.includes("\u4E0D\u53EF\u88AB\u54CD\u5E94") && trigger.target.mayHaveShan(player, "use")) {
              return "\u4E0D\u53EF\u88AB\u54CD\u5E94";
            }
            if (list.includes("\u4F24\u5BB3+1")) {
              return "\u4F24\u5BB3+1";
            }
            return list.randomGet();
          })()).set("ai", () => _status.event.choice).forResult();
          const target = trigger.target;
          player.storage.kyou_zhidian = result.control;
          game.log(player, "\u5BF9", target, "\u7684", trigger.card, "#g" + result.control);
          switch (result.control) {
            case "\u4E0D\u53EF\u88AB\u54CD\u5E94":
              trigger.directHit.add(target);
              break;
            case "\u65E0\u89C6\u9632\u5177":
              target.addTempSkill("qinggang2");
              target.storage.qinggang2.add(trigger.card);
              break;
            case "\u4F24\u5BB3+1": {
              const map = trigger.customArgs;
              const id = target.playerid;
              if (!map[id]) {
                map[id] = {};
              }
              if (!map[id].extraDamage) {
                map[id].extraDamage = 0;
              }
              map[id].extraDamage++;
              break;
            }
            case "\u4E0D\u8BA1\u5165\u6B21\u6570": {
              const evt = trigger.getParent();
              if (evt.addCount !== false) {
                evt.addCount = false;
                const stat = player.getStat().card, name = trigger.card.name;
                if (typeof stat[name] == "number") {
                  stat[name]--;
                }
              }
              break;
            }
          }
        }
      }
    }
  },
  kyou_duanfa: {
    trigger: { player: "damageBegin2" },
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.hp <= event.num;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      if (player.countCards("h") > 0) {
        await player.chooseToDiscard("h", true, player.countCards("h"));
      }
      await player.recover();
      trigger.cancel();
      player.addTempSkill("kyou_duanfa_draw", {
        player: "phaseBeginStart"
      });
    },
    subSkill: {
      draw: {
        trigger: { target: "useCardToTargeted" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          if (event.card.name == "sha") {
            return true;
          }
          return get.type(event.card, null, false) == "trick" && get.tag(event.card, "damage") > 0;
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  //天王寺瑚太朗
  kotarou_aurora: {
    trigger: {
      player: ["damageEnd", "loseHpEnd", "gainMaxHpEnd"]
    },
    forced: true,
    charlotte: true,
    filter(event, player) {
      return player.hasEnabledSlot(1);
    },
    async content(event, trigger, player) {
      if (player.hasEmptySlot(1)) {
        const card = get.cardPile2((card2) => {
          return get.subtype(card2) == "equip1" && !get.cardtag(card2, "gifts") && player.canUse(card2, player);
        });
        if (card) {
          await player.chooseUseTarget(card, true);
        }
      } else {
        await player.chooseUseTarget("sha", true, false);
      }
    }
  },
  kotarou_rewrite: {
    enable: "phaseUse",
    charlotte: true,
    filter(event, player) {
      return !player.hasSkill("kotarou_rewrite_block");
    },
    async content(event, trigger, player) {
      player.getHistory("custom").push({ kotarou_rewrite: true });
      const controlResult = await player.chooseControl().set("choiceList", ["\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u672C\u5C40\u6E38\u620F\u6CA1\u6709\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C", "\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C", "\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u5931\u53BB1\u70B9\u4F53\u529B", "\u672C\u56DE\u5408\u5185\u4E0B\u4E00\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1", "\u672C\u56DE\u5408\u5185\u4E0B\u4E00\u6B21\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u989D\u5916\u56DE\u590D1\u70B9\u4F53\u529B", "\u672C\u56DE\u5408\u5185\u624B\u724C\u4E0A\u9650\u548C\u3010\u6740\u3011\u7684\u4F7F\u7528\u6B21\u6570+1 \u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000\u3000"]).set("ai", () => {
        let player2 = _status.event.player;
        if (player2.hp > 2 && player2.getUseValue({ name: "sha" }) > 0) {
          return 2;
        }
        return 0;
      }).forResult();
      const index = controlResult.index;
      if (index === 0) {
        let list = [];
        if (!player.storage.kotarou_rewrite) {
          player.storage.kotarou_rewrite = [];
        }
        for (const i of lib.inpile) {
          if (player.storage.kotarou_rewrite.includes(i)) {
            continue;
          }
          let type = get.type(i);
          if (type == "basic" || type == "trick") {
            list.push([type, "", i]);
          }
          if (i == "sha") {
            for (const j of lib.inpile_nature) {
              list.push([type, "", i, j]);
            }
          }
        }
        if (list.length) {
          const buttonResult = await player.chooseButton(["\u6539\u5199\uFF1A\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C", [list, "vcard"]], true).set("filterButton", (button) => {
            return player.hasUseTarget(
              {
                name: button.link[2],
                nature: button.link[3],
                isCard: true
              },
              null,
              true
            );
          }).set("ai", (button) => {
            return player.getUseValue({
              name: button.link[2],
              nature: button.link[3],
              isCard: true
            });
          }).forResult();
          if (buttonResult.bool) {
            player.storage.kotarou_rewrite.push(buttonResult.links[0][2]);
            player.chooseUseTarget(true, {
              name: buttonResult.links[0][2],
              nature: buttonResult.links[0][3],
              isCard: true
            });
          }
        }
      } else {
        lib.skill.kotarou_rewrite.rewrites[index](player, event);
      }
      if (player.getHistory("custom", function(evt) {
        return evt && evt.kotarou_rewrite == true;
      }).length >= 3) {
        player.addTempSkill("kotarou_rewrite_block");
      }
    },
    onremove: true,
    rewrites: [
      function(player, event) {
        let list = [];
        if (!player.storage.kotarou_rewrite) {
          player.storage.kotarou_rewrite = [];
        }
        for (const i of lib.inpile) {
          if (player.storage.kotarou_rewrite.includes(i)) {
            continue;
          }
          let type = get.type(i);
          if (type == "basic" || type == "trick") {
            list.push([type, "", i]);
          }
          if (i == "sha") {
            for (const j of lib.inpile_nature) {
              list.push([type, "", i, j]);
            }
          }
        }
        if (list.length) {
          player.chooseButton(["\u6539\u5199\uFF1A\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C", [list, "vcard"]], true).set("filterButton", (button) => {
            return player.hasUseTarget(
              {
                name: button.link[2],
                nature: button.link[3],
                isCard: true
              },
              null,
              true
            );
          }).set("ai", (button) => {
            return player.getUseValue({
              name: button.link[2],
              nature: button.link[3],
              isCard: true
            });
          });
        } else {
          event._result = { bool: false };
        }
      },
      function(player, event) {
        player.moveCard(true);
      },
      function(player, event) {
        if (player.maxHp < 5) {
          player.gainMaxHp();
        }
        player.loseHp();
      },
      function(player, event) {
        player.addSkill("kotarou_rewrite_damage");
        player.addMark("kotarou_rewrite_damage", 1, false);
        game.log(player, "\u672C\u56DE\u5408\u4E0B\u6B21\u9020\u6210\u7684\u4F24\u5BB3", "#y+1");
      },
      function(player, event) {
        player.addSkill("kotarou_rewrite_recover");
        player.addMark("kotarou_rewrite_recover", 1, false);
        game.log(player, "\u672C\u56DE\u5408\u4E0B\u6B21\u56DE\u590D\u7684\u4F53\u529B", "#y+1");
      },
      function(player, event) {
        player.addSkill("kotarou_rewrite_sha");
        player.addMark("kotarou_rewrite_sha", 1, false);
        game.log(player, "\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\u548C\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650", "#y+1");
      }
    ],
    ai: {
      order: 4,
      result: {
        player(player) {
          if (player.getHistory("custom", function(evt) {
            return evt && evt.kotarou_rewrite == true;
          }).length >= 2) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  kotarou_rewrite_damage: {
    onremove: true,
    trigger: { source: "damageBegin1" },
    forced: true,
    async content(event, trigger, player) {
      trigger.num += player.countMark("kotarou_rewrite_damage");
      player.removeSkill("kotarou_rewrite_damage");
    },
    charlotte: true,
    intro: { content: "\u4E0B\u4E00\u6B21\u9020\u6210\u7684\u4F24\u5BB3+#" }
  },
  kotarou_rewrite_recover: {
    onremove: true,
    trigger: { player: "recoverBegin" },
    forced: true,
    async content(event, trigger, player) {
      trigger.num += player.countMark("kotarou_rewrite_recover");
      player.removeSkill("kotarou_rewrite_recover");
    },
    charlotte: true,
    intro: { content: "\u4E0B\u4E00\u6B21\u56DE\u590D\u7684\u4F53\u529B+#" }
  },
  kotarou_rewrite_sha: {
    onremove: true,
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("kotarou_rewrite_sha");
      },
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + player.countMark("kotarou_rewrite_sha");
        }
      }
    },
    charlotte: true,
    intro: { content: "\u624B\u724C\u4E0A\u9650\u548C\u51FA\u6740\u6B21\u6570+#" }
  },
  kotarou_rewrite_block: {
    trigger: { player: "phaseEnd" },
    forced: true,
    charlotte: true,
    async content(event, trigger, player) {
      player.removeSkill("kotarou_rewrite");
      player.removeSkill("kotarou_aurora");
      if (player.maxHp > 3) {
        await player.loseMaxHp(player.maxHp - 3);
      }
    }
  },
  //伊座并杏子
  kyouko_rongzhu: {
    trigger: { global: "gainEnd" },
    filter(event, player) {
      if (player == event.player || event.getParent().name == "kyouko_rongzhu") {
        return false;
      }
      let evt = event.getl(player);
      return evt && evt.cards2 && evt.cards2.length > 0;
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      await player.draw();
      const target = trigger.player;
      if (player.countCards("he") < 1 || !target.isIn()) {
        return;
      }
      const result = await player.chooseCard("he", true, "\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9" + get.translation(target)).forResult();
      if (result.bool) {
        await player.give(result.cards, trigger.player);
        const currentPhase = _status.currentPhase;
        let name;
        if (currentPhase == player) {
          name = "kyouko_rongzhu_me";
          player.addTempSkill(name);
          player.addMark(name, 1, false);
        } else if (currentPhase == trigger.player) {
          name = "kyouko_rongzhu_notme";
          currentPhase.addTempSkill(name);
          currentPhase.addMark(name, 1, false);
        }
      }
    },
    subSkill: {
      me: {
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("kyouko_rongzhu_me");
          }
        },
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" },
        onremove: true
      },
      notme: {
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("kyouko_rongzhu_notme");
            }
          }
        },
        intro: { content: "\u4F7F\u7528\u6740\u7684\u6B21\u6570\u4E0A\u9650+#" },
        onremove: true
      }
    }
  },
  kyouko_gongmian: {
    enable: "phaseUse",
    prompt: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u672A\u4EE5\u6B64\u6CD5\u9009\u62E9\u8FC7\u7684\u89D2\u8272\uFF0C\u82E5\u5176\u624B\u724C\uFF1A\u5927\u4E8E\u4F60\uFF0C\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF1B\u5C0F\u4E8E\u4F60\uFF0C\u5176\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF1B\u7B49\u4E8E\u4F60\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\u3002",
    filter(event, player) {
      return game.hasPlayer((current) => {
        return current != player && lib.skill.kyouko_gongmian.filterTarget(null, player, current);
      });
    },
    filterTarget(card, kyouko, hina) {
      if (kyouko == hina || kyouko.getStorage("kyouko_gongmian").includes(hina)) {
        return false;
      }
      let hs = hina.countCards("he");
      if (hs == 0) {
        return kyouko.countCards("h") == 0;
      }
      return true;
    },
    async content(event, trigger, player) {
      const { target, targets } = event;
      player.markAuto("kyouko_gongmian", targets);
      const hs = player.countCards("h");
      const ts = target.countCards("h");
      player.getHistory("custom").push({ kyouko_gongmian: true });
      let result;
      if (hs > ts) {
        result = await target.chooseCard("he", true, "\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u724C").forResult();
        if (!result.bool) return;
        target.give(result.cards, player);
      } else if (hs == ts) {
        game.asyncDraw([player, target]);
        await game.delayx();
        return;
      } else {
        result = await player.gainPlayerCard(target, true, "he").forResult();
        if (!result.bool) return;
      }
      if (player.countCards("he") > 0) {
        result = await player.chooseCard("he", true, "\u4EA4\u7ED9" + get.translation(target) + "\u4E00\u5F20\u724C").forResult();
        if (result.bool) {
          player.give(result.cards, target);
        }
      }
    },
    intro: {
      content: "\u5DF2\u4E0E$\u5171\u52C9"
    },
    group: ["kyouko_gongmian_use", "kyouko_gongmian_discard"],
    ai: {
      order: 6,
      result: {
        target(player, target) {
          if (player.getHistory("custom", function(evt) {
            return evt.kyouko_gongmian == true;
          }).length) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  kyouko_gongmian_use: {
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return player.getHistory("custom", function(evt) {
        return evt.kyouko_gongmian == true;
      }).length > 0 && game.hasPlayer((current) => {
        return current != player && current.countGainableCards(player, "hej") > 0;
      });
    },
    async cost(event, trigger, player) {
      const num = player.getHistory("custom", function(evt) {
        return evt.kyouko_gongmian == true;
      }).length;
      event.result = await player.chooseTarget(get.prompt("kyouko_gongmian"), "\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C", function(card, player2, target) {
        return target != player2 && target.countGainableCards(player2, "hej") > 0;
      }).set("ai", function(target) {
        let player2 = _status.event.player, att = get.attitude(player2, target);
        if (att > 0) {
          return att;
        }
        let he = player2.getCards("he");
        if (target.countCards("he", function(card) {
          return get.value(card, target) > 7;
        }) && he.length > 0) {
          return -att + 5 - Math.min.apply(
            Math,
            he.map((card) => {
              return get.value(card, player2);
            })
          );
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const num = player.getHistory("custom", function(evt) {
        return evt.kyouko_gongmian == true;
      }).length, target = event.targets[0];
      let result = await player.gainPlayerCard(target, "hej", true, [1, num]).forResult();
      if (target.isIn() && result.bool && result.cards && result.cards.length && player.countCards("he") > 0) {
        const num2 = result.cards.length, hs = player.getCards("he");
        if (hs.length <= num2) {
          result = { bool: true, cards: hs };
        } else {
          result = await player.chooseCard("he", true, num2, "\u4EA4\u7ED9" + get.translation(target) + get.cnNumber(num2) + "\u5F20\u724C").forResult();
        }
        if (result.bool && result.cards && result.cards.length) {
          player.give(result.cards, target);
        }
      }
    }
  },
  kyouko_gongmian_discard: {
    trigger: { player: "phaseDiscardBegin" },
    filter(event, player) {
      let hs = player.countCards("h");
      return hs > 0 && player.getHistory("custom", function(evt) {
        return evt.kyouko_gongmian == true;
      }).length >= player.hp && game.hasPlayer((current) => {
        return current != player && current.countCards("h") < hs;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt("kyouko_gongmian"), "\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u5C06\u4E00\u534A\u7684\u724C\u4EA4\u7ED9\u8BE5\u89D2\u8272\uFF08\u5411\u4E0A\u53D6\u6574\uFF09", function(card, player2, target) {
        return target != player2 && target.countCards("h") < player2.countCards("h");
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const hs = target.getCards("h");
      if (hs.length > 0) {
        await player.gain(hs, target, "giveAuto", "bySelf");
      }
      if (!target.isIn() || player.countCards("h") < 1) {
        return;
      }
      const playerCards = player.getCards("h"), num = Math.ceil(playerCards.length / 2);
      let result;
      if (playerCards.length <= num) {
        result = { bool: true, cards: playerCards };
      } else {
        result = await player.chooseCard("he", true, num, "\u4EA4\u7ED9" + get.translation(target) + get.cnNumber(num) + "\u5F20\u724C").forResult();
      }
      if (result.bool && result.cards && result.cards.length) {
        await player.give(result.cards, target);
      }
    }
  },
  //冰室忧希
  yuuki_yicha: {
    trigger: { player: "phaseUseBegin" },
    frequent: true,
    createDialog(id) {
      let dialog = ui.create.dialog("hidden");
      (dialog.textPrompt = dialog.add("\u5F02\u63D2")).style.textAlign = "center";
      dialog.cards = [];
      dialog.rawButtons = [];
      dialog.videoId = id;
      let cards = [];
      for (let i = 0; i < 3; i++) {
        let card = ui.create.card(null, null, true);
        card.pos = i;
        card.pos_x = i;
        card.pos_y = 0;
        cards.push(card);
        dialog.rawButtons.push(card);
      }
      dialog.add(cards);
      cards = [];
      for (let i = 0; i < 3; i++) {
        let card = ui.create.card(null, null, true);
        card.pos = i + 3;
        card.pos_x = i;
        card.pos_y = 1;
        cards.push(card);
        dialog.rawButtons.push(card);
      }
      dialog.add(cards);
      for (const i of dialog.buttons) {
        i.pos_x = i.link.pos_x;
        i.pos_y = i.link.pos_y;
        i.link = i.link.pos;
      }
      dialog.open();
    },
    addCard(card, id, pos) {
      let dialog = get.idDialog(id);
      if (!dialog) {
        return;
      }
      for (let i = 0; i < dialog.buttons.length; i++) {
        let button = dialog.buttons[i];
        if (button.link == pos) {
          let card2 = ui.create.button(card, "card");
          card2.pos = button.link;
          card2.pos_x = button.pos_x;
          card2.pos_y = button.pos_y;
          card2.classList.add("noclick");
          button.parentNode.insertBefore(card2, button);
          dialog.cards.push(card2);
          button.remove();
          dialog.buttons.splice(i, 1);
          break;
        }
      }
    },
    changePrompt(str, id) {
      let dialog = get.idDialog(id);
      if (!dialog) {
        return;
      }
      dialog.textPrompt.innerHTML = str;
    },
    async content(event, trigger, player) {
      const next = game.createEvent("cardsGotoOrdering");
      next.cards = [];
      next.setContent("cardsGotoOrdering");
      event.videoId = lib.status.videoId++;
      event.forceDie = true;
      const cards = [];
      const positions = [0, 1, 2, 3, 4, 5];
      const videoId = event.videoId;
      game.broadcastAll((id) => {
        lib.skill.yuuki_yicha.createDialog(id);
      }, videoId);
      const makeCallback = () => {
        return () => {
          event.getParent().orderingCards.remove(event.judgeResult.card);
          event.getParent(2).orderingCards.add(event.judgeResult.card);
        };
      };
      player.judge().set("callback", makeCallback());
      let judgeResult = await player.judge().set("callback", makeCallback()).forResult();
      let firstPos = null;
      if (get.position(judgeResult.card, true) == "o") {
        const pos = positions.randomRemove();
        firstPos = pos;
        game.broadcastAll(
          (card, id, player2, pos2) => {
            lib.skill.yuuki_yicha.addCard(card, id, pos2);
            lib.skill.yuuki_yicha.changePrompt(get.translation(player2) + "\u653E\u7F6E\u4E86" + get.translation(card), id);
          },
          judgeResult.card,
          videoId,
          player,
          pos
        );
        cards.push(judgeResult.card);
        game.delay(2);
      }
      judgeResult = await player.judge().set("callback", makeCallback()).forResult();
      if (get.position(judgeResult.card, true) == "o") {
        let list = positions.slice();
        if (get.isLuckyStar(player) && firstPos !== null) {
          const index = get.color(cards[0], false) == get.color(judgeResult.card, false) ? 0 : 1;
          list = list.filter((i) => Math.abs(i % 2 - firstPos % 2) == index);
        }
        const pos = list.randomRemove();
        game.broadcastAll(
          (card, id, player2, pos2) => {
            lib.skill.yuuki_yicha.addCard(card, id, pos2);
            lib.skill.yuuki_yicha.changePrompt(get.translation(player2) + "\u653E\u7F6E\u4E86" + get.translation(card), id);
          },
          judgeResult.card,
          videoId,
          player,
          pos
        );
        cards.push(judgeResult.card);
        game.delay(2);
      }
      if (!cards.length) {
        game.broadcastAll("closeDialog", videoId);
        event.finish();
        return;
      }
      for (let count = 4; count > 0; count--) {
        const judgeResult2 = await player.judge().set("callback", makeCallback()).forResult();
        const card = judgeResult2.card;
        const str = "\u8BF7\u9009\u62E9\u4E00\u4E2A\u4F4D\u7F6E\u653E\u7F6E" + get.translation(card);
        if (player == game.me || player.isUnderControl()) {
          lib.skill.yuuki_yicha.changePrompt(str, videoId);
        } else if (player.isOnline()) {
          player.send(
            (str2, id) => {
              lib.skill.yuuki_yicha.changePrompt(str2, id);
            },
            str,
            videoId
          );
        }
        const posResult = await player.chooseButton().set("dialog", videoId).set("filterButton", (button) => {
          const posx = button.pos_x;
          const posy = button.pos_y;
          const adjacents = [];
          const dialogCards = ui.dialog.cards;
          for (const i of dialogCards) {
            if (i.pos_x == posx && Math.abs(i.pos_y - posy) == 1) adjacents.push(i.link);
            if (i.pos_y == posy && Math.abs(i.pos_x - posx) == 1) adjacents.push(i.link);
          }
          if (!adjacents.length) return false;
          const color = get.color(adjacents[0], false);
          if (adjacents.length > 1) {
            for (let i = 1; i < adjacents.length; i++) {
              if (get.color(adjacents[i]) != color) return false;
            }
          }
          return get.color(_status.event.card, false) != color;
        }).set("card", card).forResult();
        if (posResult.bool) {
          cards.push(card);
          positions.remove(posResult.links[0]);
          game.broadcastAll(
            (card2, id, pos, player2) => {
              lib.skill.yuuki_yicha.addCard(card2, id, pos);
              lib.skill.yuuki_yicha.changePrompt(get.translation(player2) + "\u653E\u7F6E\u4E86" + get.translation(card2), id);
            },
            card,
            videoId,
            posResult.links[0],
            player
          );
          game.delay(2);
        }
      }
      game.broadcastAll("closeDialog", videoId);
      const targetResult = await player.chooseTarget("\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(cards), true).set("ai", (target) => {
        return get.attitude(_status.event.player, target);
      }).forResult();
      if (targetResult.bool && targetResult.targets && targetResult.targets.length) {
        const target = targetResult.targets[0];
        player.line(target, "green");
        target.gain({ cards, animate: "gain2" });
      }
    }
  },
  //库特莉亚芙卡
  kud_qiaoshou: {
    getList(event) {
      const bool = event.name == "phaseJieshu";
      const subtypes = bool ? ["equip2", "equip3"] : ["equip1", "equip4"];
      const list = bool ? ["rewrite_bagua", "rewrite_renwang", "rewrite_tengjia", "rewrite_baiyin"] : ["pyzhuren_heart", "pyzhuren_diamond", "pyzhuren_club", "pyzhuren_spade", "pyzhuren_shandian", "rewrite_zhuge"];
      return list.addArray(lib.inpile).map((name) => [get.subtype(name), "", name]).filter(([subtype]) => subtypes.includes(subtype));
    },
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (!get.info("kud_qiaoshou").getList(event).length) {
        return false;
      }
      return player.countCards("h") && !player.hasVCard((card) => {
        var _a;
        return (_a = card.storage) == null ? void 0 : _a.kud_qiaoshou;
      }, "e");
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.info("kud_qiaoshou").getList(event);
        return ui.create.dialog("\u5DE7\u624B\uFF1A\u9009\u62E9\u4E00\u79CD\u88C5\u5907\u724C", [list, "vcard"], "hidden");
      },
      check(button) {
        const player = get.player();
        const name = button.link[2];
        if (get.subtype(name) == "equip4" || player.getEquip(name)) {
          return 0;
        }
        const sha = player.countCards("h", "sha");
        switch (name) {
          case "rewrite_zhuge":
            return sha - player.getCardUsable("sha");
          case "guding":
            if (sha > 0 && game.hasPlayer((current) => {
              return get.attitude(player, current) < 0 && !current.countCards("h") && player.canUse("sha", current) && get.effect(current, { name: "sha" }, player) > 0;
            })) {
              return 1.4 + Math.random();
            }
            return 0;
          case "guanshi":
            if (sha > 0) {
              return 0.7 + Math.random();
            }
            return 0;
          case "qinggang":
            if (sha > 0) {
              return 0.4 + Math.random();
            }
            return 0;
          case "zhuque":
            if (game.hasPlayer((current) => {
              return get.attitude(player, current) < 0 && current.getEquip("tengjia") && get.effect(current, { name: "sha", nature: "fire" }, player) > 0;
            })) {
              return 1.2 + Math.random();
            }
            return 0;
          default:
            return 0;
        }
      },
      backup(links) {
        return {
          cardname: links[0][2],
          filterCard: true,
          discard: false,
          lose: false,
          delay: false,
          check(card) {
            return 6 - get.value(card);
          },
          async content(event, trigger, player) {
            const name = lib.skill.kud_qiaoshou_backup.cardname, card = {
              name,
              subtypes: [],
              storage: { kud_qiaoshou: true }
            };
            game.log(player, "\u58F0\u660E\u4E86", "#y" + get.translation(name));
            player.$throw(event.cards);
            await game.delay(0, 300);
            await player.equip(get.autoViewAs(card, event.cards));
            player.addTempSkill("kud_qiaoshou_equip", { player: ["phaseUseEnd", "phaseZhunbeiBegin"] });
            await player.draw();
          },
          ai: { result: { player: 1 } }
        };
      },
      prompt(links) {
        return `\u9009\u62E9\u4E00\u5F20\u624B\u724C\uFF0C\u5C06\u4E4B\u89C6\u4E3A${get.translation(links[0][2])}\u7136\u540E\u88C5\u5907\u4E4B`;
      }
    },
    group: "kud_qiaoshou_end",
    ai: {
      notemp: true,
      order: 5,
      result: { player: 1 }
    },
    subSkill: {
      end: {
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          if (!get.info("kud_qiaoshou").getList(event).length) {
            return false;
          }
          return player.countCards("h") && !player.hasVCard((card) => {
            var _a;
            return (_a = card.storage) == null ? void 0 : _a.kud_qiaoshou;
          }, "e");
        },
        async cost(event, trigger, player) {
          var _a;
          const list = get.info("kud_qiaoshou").getList(trigger);
          if (!list.length) {
            return;
          }
          let result;
          result = await player.chooseButton([get.prompt("kud_qiaoshou"), [list, "vcard"]]).set("ai", (button) => {
            const player2 = get.player();
            const name = button.link[2];
            if (get.subtype(name) == "equip3" || player2.getEquip(name)) {
              return false;
            }
            switch (name) {
              case "yexingyi":
                if (player2.hp > 2 || player2.getEquip("bagua") || player2.getEquip("tengjia")) {
                  return 1.5 + Math.random();
                }
                return 0.5 + Math.random();
              case "rewrite_bagua":
              case "rewrite_renwang":
                if (player2.getEquip("bagua") || player2.getEquip("tengjia") || player2.getEquip("renwang")) {
                  return Math.random();
                }
                return 1.2 + Math.random();
              case "rewrite_tengjia":
                if (player2.getEquip("baiyin")) {
                  return 1.3 + Math.random();
                }
                return Math.random();
              case "rewrite_baiyin":
                return 0.4 + Math.random();
              default:
                return 0;
            }
          }).forResult();
          if (!(result == null ? void 0 : result.bool) || !((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
            return;
          }
          const cardname = result.links[0][2];
          result = await player.chooseCard("h", `\u9009\u62E9\u4E00\u5F20\u624B\u724C\uFF0C\u5C06\u4E4B\u89C6\u4E3A${get.translation(cardname)}\u7136\u540E\u88C5\u5907\u4E4B`).forResult();
          event.result = {
            bool: result == null ? void 0 : result.bool,
            cards: result == null ? void 0 : result.cards,
            cost_data: { cardname }
          };
        },
        async content(event, trigger, player) {
          const name = event.cost_data.cardname, card = {
            name,
            subtypes: [],
            storage: { kud_qiaoshou: true }
          };
          game.log(player, "\u58F0\u660E\u4E86", "#y" + get.translation(name));
          player.$throw(event.cards);
          await game.delay(0, 300);
          await player.equip(get.autoViewAs(card, event.cards));
          player.addTempSkill("kud_qiaoshou_equip", { player: ["phaseUseEnd", "phaseZhunbeiBegin"] });
          await player.draw();
        }
      },
      backup: {},
      equip: {
        charlotte: true,
        onremove(player, skill) {
          const cards = player.getCards("e", (card) => {
            var _a, _b;
            return (_b = (_a = card[card.cardSymbol]) == null ? void 0 : _a.storage) == null ? void 0 : _b.kud_qiaoshou;
          });
          if (cards.length) {
            player.loseToDiscardpile(cards);
          }
        },
        mark: true,
        intro: {
          markcount: "expansion",
          mark(dialog, storage, player) {
            const cards = player.getCards("e", (card) => {
              var _a, _b;
              return (_b = (_a = card[card.cardSymbol]) == null ? void 0 : _a.storage) == null ? void 0 : _b.kud_qiaoshou;
            });
            if (!cards.length) {
              return "\u65E0\u201C\u5DE7\u201D";
            } else {
              dialog.addText("\u5F53\u524D\u88C5\u5907");
              dialog.add(cards);
            }
          }
        }
      }
    }
  },
  kud_buhui: {
    enable: "chooseToUse",
    filter(event, player) {
      return event.type == "dying" && player == event.dying && player.countCards("e") > 0;
    },
    skillAnimation: true,
    limited: true,
    animationColor: "gray",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards = player.getCards("e");
      if (cards.length) {
        await player.discard(cards);
        await player.draw(cards.length);
      }
      player.addSkills("kud_chongzhen");
      await player.recoverTo(2);
    },
    derivation: "riki_chongzhen",
    ai: {
      order: 0.5,
      result: { player: 1 },
      save: true,
      skillTagFilter(player, tag, target) {
        return player == target;
      }
    }
  },
  kud_chongzhen: {
    inherit: "riki_chongzhen"
  },
  //神尾观铃
  misuzu_hengzhou: {
    trigger: {
      player: ["phaseJieshuBegin", "recoverEnd", "damageEnd", "phaseDrawBegin2", "phaseZhunbeiBegin"]
    },
    forced: true,
    character: true,
    filter(event, player) {
      if (event.name == "phaseZhunbei") {
        return true;
      }
      if (["damage", "recover"].includes(event.name)) {
        return event.num > 0;
      }
      let num = player.countMark("misuzu_hengzhou");
      if (event.name == "phaseDraw") {
        return num > 0 && !event.numFixed;
      }
      return num > 3;
    },
    async content(event, trigger, player) {
      let num = player.countMark("misuzu_hengzhou");
      if (trigger.name == "phaseDraw") {
        trigger.num += num;
      } else if (trigger.name == "phaseJieshu") {
        player.removeMark("misuzu_hengzhou", num);
        player.loseHp();
      } else {
        player.addMark("misuzu_hengzhou", trigger.num || 1);
      }
    },
    intro: {
      name: "\u8BC5\u5492",
      name2: "\u8BC5\u5492",
      content: "mark"
    },
    marktext: "\u8BC5",
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("misuzu_hengzhou");
      }
    },
    ai: {
      notemp: true
    }
  },
  misuzu_nongyin: {
    enable: "chooseToUse",
    viewAs: {
      name: "tao",
      isCard: true
    },
    viewAsFilter(player) {
      return !player.hasJudge("lebu") && player.countCards("hes", (card) => {
        return get.color(card) == "red" && get.type(card, "trick") != "trick";
      });
    },
    filterCard(card) {
      return get.color(card) == "red" && get.type(card, "trick") != "trick";
    },
    check(card) {
      return 7 + (_status.event.dying || _status.event.player).getDamagedHp() - get.value(card);
    },
    ignoreMod: true,
    position: "hes",
    log: false,
    async precontent(event, trigger, player) {
      const cards = event.result.cards;
      player.logSkill("misuzu_nongyin");
      player.$throw(cards);
      await player.addJudge({ name: "lebu" }, cards);
      event.result.card.cards = [];
      event.result.cards = [];
      delete event.result.card.suit;
      delete event.result.card.number;
    },
    ai: { result: 0.5 }
  },
  misuzu_zhongxing: {
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      let evt = event.getl(player);
      return evt && evt.js && evt.js.length > 0 && !player.hasSkill("misuzu_zhongxing_haruko");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u89D2\u8272\u9009\u62E9\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B").set("ai", (card) => {
        return get.attitude(_status.event.player, card);
      }).forResult();
    },
    async content(event, trigger, player) {
      let target = event.targets[0];
      player.addTempSkill("misuzu_zhongxing_haruko");
      target.chooseDrawRecover(2, true);
    }
  },
  misuzu_zhongxing_haruko: { charlotte: true },
  //久岛鸥
  kamome_suitcase: {
    trigger: {
      player: ["phaseJudgeBefore", "phaseDiscardBefore", "turnOverBefore"]
    },
    forced: true,
    popup: false,
    equipSkill: true,
    async content(event, trigger, player) {
      trigger.cancel();
    }
  },
  kamome_yangfan: {
    trigger: {
      player: ["loseAfter", "enterGame"],
      global: ["equipAfter", "addJudgeAfter", "phaseBefore", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    filter(event, player) {
      if (typeof event.getl != "function") {
        return event.name != "phase" || game.phaseNumber == 0;
      }
      let evt = event.getl(player);
      return evt && evt.player == player && evt.es && evt.es.length;
    },
    async content(event, trigger, player) {
      if (trigger.getl) {
        await player.draw(2 * trigger.getl(player).es.length);
      } else {
        await player.equip(game.createCard2("kamome_suitcase", "spade", 1));
      }
    },
    ai: {
      noe: true,
      reverseEquip: true,
      effect: {
        target(card, player, target, current) {
          if (get.type(card) == "equip" && !get.cardtag(card, "gifts")) {
            return [1, 3];
          }
        }
      }
    }
  },
  kamome_huanmeng: {
    trigger: { player: "phaseZhunbeiBegin" },
    frequent: true,
    async content(event, trigger, player) {
      await player.chooseToGuanxing(1 + player.countCards("e")).set("prompt", "\u5E7B\u68A6\uFF1A\u70B9\u51FB\u6216\u62D6\u52A8\u5C06\u724C\u79FB\u52A8\u5230\u724C\u5806\u9876\u6216\u724C\u5806\u5E95");
    },
    ai: { threaten: 1.2 }
  },
  kamome_jieban: {
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    zhuanhuanji: true,
    marktext: "\u262F",
    mark: true,
    intro: {
      content(storage, player) {
        return "\u8F6C\u6362\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u53D7\u5230\u6216\u9020\u6210\u4F24\u5BB3\u540E\uFF0C" + (!storage ? "\u4F60\u53EF\u5C06\u4E24\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002" : "\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\u3002");
      }
    },
    filter(event, player) {
      let num = player.storage.kamome_jieban ? 1 : 2;
      return player.countCards("he") >= num && !player.hasSkill("kamome_jieban_phase");
    },
    async cost(event, trigger, player) {
      event.num = player.storage.kamome_jieban ? 1 : 2;
      event.result = await player.chooseCardTarget({
        position: "he",
        filterCard: true,
        filterTarget: lib.filter.notMe,
        selectCard: event.num,
        prompt: get.prompt(event.skill),
        prompt2: event.num == 2 ? "\u5C06\u4E24\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002" : "\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\u3002",
        ai1(card) {
          if (card.name == "du") {
            return 20;
          }
          let val = get.value(card);
          player = _status.event.player;
          if (get.position(card) == "e") {
            if (val <= 0) {
              return 10;
            }
            return 10 / val;
          }
          return 6 - val;
        },
        ai2(target) {
          player = _status.event.player;
          let att = get.attitude(player, target);
          if (ui.selected.cards[0].name == "du") {
            return -2 * att;
          }
          if (att > 0) {
            return 1.5 * att;
          }
          let num = get.select(_status.event.selectCard)[1];
          if (att < 0 && num == 1) {
            return -0.7 * att;
          }
          return att;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const { targets, cards } = event;
      const target = targets[0];
      player.addTempSkill("kamome_jieban_phase");
      await player.give(cards, target);
      player.changeZhuanhuanji("kamome_jieban");
      const num = player.storage.kamome_jieban ? 1 : 2;
      const needNum = 3 - num;
      const hs = target.getCards("he");
      if (!hs.length) {
        return;
      }
      let result;
      if (hs.length <= needNum) {
        result = { bool: true, cards: hs };
      } else {
        result = await target.chooseCard("he", true, "\u4EA4\u7ED9" + get.translation(player) + get.cnNumber(needNum) + "\u5F20\u724C", needNum).set("ai", (card) => {
          const player2 = _status.event.player;
          const target2 = _status.event.getParent().player;
          if (get.attitude(player2, target2) > 0) {
            if (!target2.hasShan("all") && card.name == "shan") {
              return 10;
            }
            if (get.type(card) == "equip" && !get.cardtag(card, "gifts") && target2.hasUseTarget(card)) {
              return 10 - get.value(card);
            }
            return 6 - get.value(card);
          }
          return -get.value(card);
        }).forResult();
      }
      if (result.bool) {
        await target.give(result.cards, player);
      }
    }
  },
  kamome_jieban_phase: { charlotte: true },
  //友利奈绪
  nao_duyin: {
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      return event.player != player && (!player.storage.nao_duyin || !player.storage.nao_duyin.includes(event.player));
    },
    logTarget: "player",
    charlotte: true,
    check() {
      return false;
    },
    async content(event, trigger, player) {
      const result = await player.chooseToDiscard("he", "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u5C06\u6B66\u5C06\u724C\u7FFB\u9762").set("ai", (card) => {
        if (_status.event.player.isTurnedOver()) {
          return 0;
        }
        return 6 - get.value(card);
      }).forResult();
      if (!result.bool) {
        await player.turnOver();
      }
      player.addTempSkill("nao_duyin2", { player: "phaseAfter" });
      if (!player.storage.nao_duyin) {
        player.storage.nao_duyin = [];
      }
      player.storage.nao_duyin.push(trigger.player);
      if (!player.storage.nao_duyin2) {
        player.storage.nao_duyin2 = [];
      }
      player.storage.nao_duyin2.push(trigger.player);
      player.markSkill("nao_duyin2");
    }
  },
  nao_duyin2: {
    intro: {
      content: "$\u4E0D\u80FD\u4F7F\u7528\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\uFF0C\u5BF9$\u4F7F\u7528\u724C\u6CA1\u6709\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236"
    },
    mod: {
      targetEnabled(card, player, target) {
        if (target.storage.nao_duyin2 && target.storage.nao_duyin2.includes(player)) {
          return false;
        }
      },
      targetInRange(card, player, target) {
        if (player.storage.nao_duyin2 && player.storage.nao_duyin2.includes(target)) {
          return true;
        }
      }
    },
    trigger: { player: "useCardEnd" },
    firstDo: true,
    silent: true,
    onremove: true,
    filter(event, player) {
      if (player.storage.nao_duyin2) {
        for (const i of player.storage.nao_duyin2) {
          if (event.targets.includes(i)) {
            return true;
          }
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        const stat = player.getStat();
        if (stat && stat.card && stat.card[trigger.card.name]) {
          stat.card[trigger.card.name]--;
        }
      }
    }
  },
  nao_wanxin: {
    trigger: { global: "phaseEnd" },
    hasHistory(player) {
      return player.getHistory("damage").length > 0;
    },
    filter(event, player) {
      return game.hasPlayer((current) => {
        return lib.skill.nao_wanxin.hasHistory(current);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return _status.event.yuus.includes(target);
      }).set(
        "yuus",
        game.filterPlayer((current) => {
          return lib.skill.nao_wanxin.hasHistory(current);
        })
      ).set("ai", (target) => {
        return get.attitude(_status.event.player, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.draw(2);
      await player.turnOver(false);
      await player.link(false);
      if (target == player) {
        return;
      }
      await target.turnOver(false);
      await target.link(false);
    }
  },
  nao_shouqing: {
    global: "nao_shouqing2"
  },
  nao_shouqing2: {
    enable: "phaseUse",
    viewAs() {
      return { name: "tao" };
    },
    filterCard(card) {
      return get.name(card, false) === "tao";
    },
    ignoreMod: true,
    filterTarget(card, player, target) {
      return target != player && target.isDamaged() && target.hasSkill("nao_shouqing");
    },
    selectTarget() {
      return game.countPlayer((current) => {
        return lib.skill.nao_shouqing2.filterTarget(null, _status.event.player, current);
      }) > 1 ? 1 : -1;
    },
    chessForceAll: true,
    filter(event, player) {
      return player.hasCard((card) => get.name(card, false) === "tao", "hs") && game.hasPlayer((current) => {
        return lib.skill.nao_shouqing2.filterTarget(null, player, current);
      });
    },
    filterOk() {
      return ui.selected.cards.length === 1 && ui.selected.targets.length === 1;
    },
    position: "hs",
    onuse(links, player) {
      player.addSkill("nao_shouqing3");
      player.addMark("nao_shouqing3", 1, false);
    },
    prompt() {
      let list = game.filterPlayer((current) => {
        return lib.skill.nao_shouqing2.filterTarget(null, _status.event.player, current);
      });
      let str = "\u5BF9" + get.translation(list);
      if (list.length > 1) {
        str += "\u4E2D\u7684\u4E00\u540D\u89D2\u8272";
      }
      str += "\u4F7F\u7528\u4E00\u5F20\u3010\u6843\u3011";
      return str;
    }
  },
  nao_shouqing3: {
    intro: {
      content: "\u624B\u724C\u4E0A\u9650+#"
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("nao_shouqing3");
      }
    },
    trigger: { player: "useCardAfter" },
    forced: true,
    popup: false,
    filter(event, player) {
      return event.skill == "nao_shouqing2";
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //远野美凪&远野小满
  minagi_peiquan: {
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCard((card) => card.hasGaintag("minagi_tag"), "h");
    },
    filterCard(card) {
      return card.hasGaintag("minagi_tag");
    },
    position: "h",
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: false,
    locked: true,
    promptfunc: () => "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u8D60\u4E88\u4E00\u5F20\u201C\u7C73\u5238\u201D\uFF0C\u7136\u540E\u6267\u884C\u4E00\u9879\u672C\u56DE\u5408\u5185\u672A\u88AB\u9009\u62E9\u8FC7\u7684\u6548\u679C\uFF1A\u2488\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u2489\u6478\u4E24\u5F20\u724C\uFF1B\u248A\u5F03\u7F6E\u5176\u7684\u4E24\u5F20\u724C\uFF1B\u248B\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E4B\u3002",
    check: (card) => {
      const player = _status.event.player;
      return get.type(card) == "equip" && game.hasPlayer((current) => player.canGift(card, current, true) && !current.refuseGifts(card, player) && get.effect(current, card, player, player) > 0) ? 2 : 1 + Math.random();
    },
    async content(event, trigger, player) {
      const { cards, target } = event;
      await player.gift(cards, target);
      const list = player.getStorage("minagi_peiquan_yukito");
      if (list.length >= 4) {
        return;
      }
      const yukito = get.translation(target);
      const next = player.chooseButton(
        [
          "\u914D\u5238\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879\u6267\u884C",
          [
            [
              ["damage", "\u9009\u9879\u4E00\uFF1A\u5BF9" + yukito + "\u9020\u62101\u70B9\u4F24\u5BB3"],
              ["draw", "\u9009\u9879\u4E8C\uFF1A\u6478\u4E24\u5F20\u724C"],
              ["discard", "\u9009\u9879\u4E09\uFF1A\u5F03\u7F6E" + yukito + "\u7684\u4E24\u5F20\u724C"],
              ["use", "\u9009\u9879\u56DB\uFF1A\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u4F7F\u7528\u4E4B"]
            ],
            "textbutton"
          ]
        ],
        true
      ).set("list", list).set("filterButton", (button) => !_status.event.list.includes(button.link)).set("ai", (button) => {
        const player2 = _status.event.player;
        const target2 = _status.event.getParent().target;
        switch (button.link) {
          case "damage":
            return get.damageEffect(target2, player2, player2);
          case "draw":
            return 2 * get.effect(player2, { name: "draw" }, player2, player2);
          case "discard":
            return get.effect(target2, { name: "guohe_copy2" }, player2, player2) * Math.min(1.6, target2.countCards("he"));
          case "use":
            return _status.event.getRand("minagi_peiquan") * 4;
        }
      });
      const result = await next.forResult();
      player.markAuto("minagi_peiquan_yukito", result.links);
      player.addTempSkill("minagi_peiquan_yukito");
      const choice = result.links[0];
      switch (choice) {
        case "damage":
          target.damage("nocard");
          break;
        case "draw":
          player.draw(2);
          break;
        case "discard":
          player.discardPlayerCard(target, 2, "he", true);
          break;
      }
      if (choice !== "use") {
        return;
      }
      const card = get.cards()[0];
      game.cardsGotoOrdering(card);
      player.showCards(card);
      await player.chooseUseTarget(card, "\u662F\u5426\u4F7F\u7528" + get.translation(card) + "\uFF1F");
    },
    ai: {
      order: 4,
      result: {
        player: (player, target) => {
          const giftEffects = ui.selected.cards.map((value) => player.getGiftEffect(value, target));
          const baseEffect = Math.min(3, giftEffects.reduce((previousValue, currentValue) => previousValue + currentValue, 0) / giftEffects.length);
          const choices = ["damage", "draw", "discard", "use"];
          choices.removeArray(player.getStorage("minagi_peiquan_yukito"));
          if (choices.length <= 0) {
            return baseEffect;
          }
          return baseEffect + Math.max(
            ...choices.map((choice) => {
              switch (choice) {
                case "damage":
                  return get.damageEffect(target, player, player);
                case "draw":
                  return 2 * get.effect(player, { name: "draw" }, player, player);
                case "discard":
                  return get.effect(target, { name: "guohe_copy2" }, player, player) * Math.min(1.6, target.countCards("he"));
                case "use":
                  return _status.event.getRand("minagi_peiquan") * 4;
              }
            })
          );
        }
      }
    },
    group: "minagi_peiquan_umareta",
    subSkill: {
      yukito: { charlotte: true, onremove: true },
      umareta: {
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        forced: true,
        filter(event, player) {
          return (event.name != "phase" || game.phaseNumber == 0) && player.countCards("h") > 0;
        },
        async content(event, trigger, player) {
          const hs = player.getCards("h");
          player.addGaintag(hs, "minagi_tag");
        }
      }
    }
  },
  minagi_huanliu: {
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt(event.skill), "\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u201C\u534F\u529B\u201D\uFF0C\u5E76\u83B7\u5F97\u201C\u8FDC\u91CE\u5C0F\u6EE1\u201D\u7684\u6240\u6709\u5BF9\u5E94\u6280\u80FD").set("ai", (target) => {
        return get.threaten(target) * Math.sqrt(1 + target.countCards("h")) * (target.isTurnedOver() || target.hasJudge("lebu") ? 0.1 : 1);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.chooseCooperationFor(target, "minagi_huanliu").set("ai", (button) => {
        let base = 0;
        switch (button.link) {
          case "cooperation_damage":
            base = 0.1;
            break;
          case "cooperation_draw":
            base = 0.6;
            break;
          case "cooperation_discard":
            base = 0.1;
            break;
          case "cooperation_use":
            base = 0.3;
            break;
        }
        return base + Math.random();
      });
      player.addAdditionalSkill("cooperation", ["minagi_huanliu_effect", "michiru_sheyuan"]);
      await game.delayx();
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { global: "phaseJieshuBegin" },
        forced: true,
        logTarget: "player",
        filter(event, player) {
          return player.checkCooperationStatus(event.player, "minagi_huanliu") && player.countCards("h") > 0;
        },
        async content(event, trigger, player) {
          game.log(player, "\u548C", trigger.player, "\u7684\u534F\u529B\u6210\u529F");
          const hs = player.getCards("h");
          player.addGaintag(hs, "minagi_tag");
          await game.delayx();
        }
      }
    },
    derivation: "michiru_sheyuan"
  },
  michiru_sheyuan: {
    charlotte: true,
    enable: "chooseToUse",
    filter(event, player) {
      if (player.hasSkill("michiru_sheyuan_round")) {
        return false;
      }
      let hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      for (const i of hs) {
        if (i.hasGaintag("minagi_tag")) {
          return false;
        }
        if (!game.checkMod(i, player, "unchanged", "cardEnabled2", player)) {
          return false;
        }
      }
      for (const name of lib.inpile) {
        let type = get.type(name);
        if (type != "basic" && type != "trick") {
          return false;
        }
        let card = get.autoViewAs({ name }, hs);
        if (event.filterCard(card, player, event)) {
          return true;
        }
        if (name == "sha") {
          for (const nature of lib.inpile_nature) {
            card.nature = nature;
            if (event.filterCard(card, player, event)) {
              return true;
            }
          }
        }
      }
      return false;
    },
    hiddenCard(player, name) {
      let type = get.type(name);
      if (type != "basic" && type != "trick") {
        return false;
      }
      if (player.hasSkill("michiru_sheyuan_round")) {
        return false;
      }
      let hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      if (_status.connectMode) {
        return true;
      }
      for (const i of hs) {
        if (i.hasGaintag("minagi_tag")) {
          return false;
        }
        if (!game.checkMod(i, player, "unchanged", "cardEnabled2", player)) {
          return false;
        }
      }
      return true;
    },
    chooseButton: {
      dialog(event, player) {
        let list = [], hs = player.getCards("h");
        for (const name of lib.inpile) {
          let type = get.type(name);
          if (type != "basic" && type != "trick") {
            continue;
          }
          let card = get.autoViewAs({ name }, hs);
          if (event.filterCard(card, player, event)) {
            list.push([type, "", name]);
          }
          if (name == "sha") {
            for (const nature of lib.inpile_nature) {
              card.nature = nature;
              if (event.filterCard(card, player, event)) {
                list.push([type, "", name, nature]);
              }
            }
          }
        }
        return ui.create.dialog("\u820D\u613F", [list, "vcard"], "hidden");
      },
      check(button) {
        let player = _status.event.player;
        let card = {
          name: button.link[2],
          nature: button.link[3]
        };
        if (_status.event.getParent().type == "phase") {
          return player.getUseValue(card, null, true);
        }
        return 1;
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          filterCard: true,
          position: "h",
          selectCard: -1,
          onuse(result, player2) {
            player2.addTempSkill("michiru_sheyuan_round", "roundStart");
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u6240\u6709\u624B\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C";
      }
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        return lib.skill.michiru_sheyuan.hiddenCard(player, "s" + tag.slice(8));
      },
      order: 1,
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
      round: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.skill == "michiru_sheyuan_backup";
        },
        async content(event, trigger, player) {
          await player.draw(trigger.cards.length);
        }
      },
      backup: {}
    }
  },
  //坂上智代
  tomoyo_wuwei: {
    enable: ["chooseToUse", "chooseToRespond"],
    viewAs: { name: "sha" },
    viewAsFilter(player) {
      let storage = player.getStorage("tomoyo_wuwei_mark");
      return player.hasCard((card) => {
        return !storage.includes(get.suit(card));
      }, "hs");
    },
    position: "hs",
    filterCard(card, player) {
      let storage = player.getStorage("tomoyo_wuwei_mark");
      return !storage.includes(get.suit(card));
    },
    check(card) {
      return 5 - get.value(card);
    },
    onuse(result, player) {
      player.markAuto("tomoyo_wuwei_mark", [get.suit(result.card, false)]);
      player.addTempSkill("tomoyo_wuwei_mark");
    },
    onrespond(event, player) {
      player.markAuto("tomoyo_wuwei_mark", [get.suit(event.card, false)]);
      player.addTempSkill("tomoyo_wuwei_mark");
    },
    group: "tomoyo_wuwei_combo",
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true
      },
      combo: {
        trigger: { global: "useCardAfter" },
        direct: true,
        //chooseToUse类技能暂时没办法改
        filter(event, player) {
          return event.card.name == "shan" && player.inRangeOf(event.player) && player.canUse("sha", event.player, false);
        },
        async content(event, trigger, player) {
          const next = player.chooseToUse(
            "\u6B66\u5A01\uFF1A\u662F\u5426\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F",
            function(card, player2, event2) {
              if (get.name(card) != "sha") {
                return false;
              }
              return lib.filter.filterCard.apply(this, arguments);
            },
            trigger.player,
            -1
          );
          next.set("addCount", false);
          next.logSkill = "tomoyo_wuwei_combo";
          await next;
        }
      }
    }
  },
  tomoyo_zhengfeng: {
    dutySkill: true,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => player.inRange(current));
    },
    derivation: "tomoyo_changshi",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u8FDB\u884C\u5224\u5B9A\u3002\u5176\u4E8E\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u524D\u4F7F\u7528\u4E0E\u5224\u5B9A\u7ED3\u679C\u989C\u8272\u76F8\u540C\u7684\u724C\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002", function(card, player2, target) {
        return player2.inRange(target);
      }).set("ai", (target) => {
        let player2 = _status.event.player;
        if (player2.hp <= 1 && !player2.countCards("h")) {
          return 0;
        }
        let hs = target.countCards("h"), thr = get.threaten(target);
        if (target.hasJudge("lebu")) {
          return 0;
        }
        return Math.sqrt(1 + hs) * Math.sqrt(Math.max(1, 1 + thr));
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await target.judge().forResult();
      player.addTempSkill("tomoyo_zhengfeng_tomoyo", {
        player: "phaseBeginStart"
      });
      player.markAuto("tomoyo_zhengfeng_tomoyo", [
        {
          target,
          color: result.color
        }
      ]);
    },
    group: "tomoyo_zhengfeng_after",
    subSkill: {
      tomoyo: {
        charlotte: true,
        onremove: true,
        mod: {
          inRangeOf(source, player) {
            let list = player.getStorage("tomoyo_zhengfeng_tomoyo");
            for (const obj of list) {
              if (obj.target == source) {
                return true;
              }
            }
          }
        },
        trigger: { global: "useCard" },
        forced: true,
        filter(event, player) {
          let color = get.color(event.card);
          if (color == "none") {
            return false;
          }
          let list = player.getStorage("tomoyo_zhengfeng_tomoyo");
          for (const obj of list) {
            if (obj.target == event.player && color == obj.color) {
              return true;
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          await player.draw();
        },
        intro: {
          mark(dialog, students, player) {
            if (!students || !students.length) {
              return "\u5168\u6821\u98CE\u7EAA\u826F\u597D\uFF01";
            }
            let str = "";
            for (const i of students) {
              if (str.length > 0) {
                str += "<br>";
              }
              str += get.translation(i.target);
              str += "\uFF1A";
              str += get.translation(i.color);
            }
            dialog.addText(str);
          }
        }
      },
      after: {
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return !player.hasHistory("useSkill", function(evt) {
            return evt.skill == "tomoyo_zhengfeng";
          });
        },
        prompt: "\u6574\u98CE\uFF1A\u662F\u5426\u653E\u5F03\u4F7F\u547D\uFF1F",
        prompt2: "\u4F60\u53EF\u4EE5\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u5931\u53BB\u3016\u6B66\u5A01\u3017\uFF0C\u6478\u4E24\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97\u6280\u80FD\u3016\u957F\u8A93\u3017\u3002",
        skillAnimation: true,
        animationColor: "gray",
        check(event, player) {
          return player.hp * 1.1 + player.countCards("h") < 3;
        },
        async content(event, trigger, player) {
          game.log(player, "\u653E\u5F03\u4E86\u8EAB\u4E3A\u5B66\u751F\u4F1A\u957F\u7684\u4F7F\u547D");
          player.awakenSkill("tomoyo_zhengfeng");
          await player.loseMaxHp();
          await player.removeSkills("tomoyo_wuwei");
          await player.draw(2);
          await player.recover();
          await player.addSkills("tomoyo_changshi");
        }
      }
    }
  },
  tomoyo_changshi: {
    trigger: {
      global: ["gainAfter", "loseAsyncAfter"]
    },
    forced: true,
    filter(event, player) {
      return game.hasPlayer((current) => {
        return current != player && event.getg(current).length > 1 && player.inRangeOf(current);
      });
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    group: "tomoyo_changshi_recover",
    subSkill: {
      recover: {
        trigger: { global: "recoverAfter" },
        forced: true,
        filter(event, player) {
          return event.player.isAlive() && player.inRangeOf(event.player);
        },
        async content(event, trigger, player) {
          await player.changeHujia(1);
        }
      }
    }
  },
  //天宫希优
  kiyu_yuling: {
    mod: {
      targetEnabled(card) {
        let info = get.info(card);
        if (!info || info.type != "trick" && info.type != "delay") {
          return;
        }
        if (info.range) {
          return false;
        }
      }
    },
    trigger: { target: "useCardToTargeted" },
    forced: true,
    charlotte: true,
    filter(event, player) {
      return event.card.name == "sha" && event.player.countCards("he") > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.chooseToDiscard("he", true, get.distance(trigger.player, player));
    },
    ai: {
      threaten: 0.7,
      effect: {
        target_use(card, player, target, current) {
          if (card.name == "sha") {
            return 0.7;
          }
        }
      }
    }
  },
  kiyu_rexianyu: {
    trigger: { player: "phaseUseEnd" },
    charlotte: true,
    filter(event, player) {
      return !player.hasSkill("kiyu_rexianyu_round", null, null, false) && player.hasHistory("useCard", function(evt) {
        let type = get.type(evt.card);
        if (type != "basic" && type != "trick") {
          return false;
        }
        return evt.getParent("phaseUse") == event;
      });
    },
    async cost(event, trigger, player) {
      const history = player.getHistory("useCard", function(evt) {
        let type = get.type(evt.card);
        if (type != "basic" && type != "trick") {
          return false;
        }
        return evt.getParent("phaseUse") == trigger;
      });
      const list = [];
      for (let i = 0; i < Math.min(history.length, 3); i++) {
        let card = history[i].card;
        list.push({ name: card.name, isCard: true });
        if (card.nature) {
          list[i].nature = card.nature;
        }
      }
      const result = await player.chooseTarget(get.prompt(event.skill), "\u5C06\u4EE5\u4E0B\u4F7F\u7528\u7ED3\u679C\u544A\u77E5\u4E8E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1A" + get.translation(list), function(card, player2, target) {
        return target != player2 && !target.hasSkill("kiyu_rexianyu_lastrun", null, null, false);
      }).set("ai", (target) => {
        return get.attitude(_status.event.player, target) * get.threaten(target) * Math.sqrt(1 + target.countCards("h")) * (target.isTurnedOver() || target.hasJudge("lebu") ? 0.1 : 1);
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: result.bool,
          targets: result.targets,
          cost_data: { list }
        };
      }
    },
    async content(event, trigger, player) {
      player.addTempSkill("kiyu_rexianyu_round", "roundStart");
      const tabito = event.targets[0];
      tabito.storage.kiyu_rexianyu_lastrun = event.cost_data.list;
      tabito.storage.amamiya_kiyu = player;
      tabito.addTempSkill("kiyu_rexianyu_lastrun", {
        player: ["phaseUseAfter"],
        global: ["roundStart"]
      });
      await game.delayx();
    },
    subSkill: {
      round: { charlotte: true },
      lastrun: {
        enable: "chooseToUse",
        onChooseToUse(event) {
          if (!game.online && event.type == "phase") {
            let evtx = event.getParent();
            let num = event.player.getHistory("useCard", function(evt) {
              return evt.getParent("phaseUse") == evtx;
            }).length;
            event.set("rexianyu_num", num);
          }
        },
        filter(event, player) {
          if (!player.countCards("hs")) {
            return false;
          }
          let num = event.rexianyu_num, list = player.storage.kiyu_rexianyu_lastrun;
          if (!Array.isArray(list) || typeof num != "number" || list.length <= num) {
            return false;
          }
          let card = get.copy(list[num]);
          delete card.isCard;
          card = get.autoViewAs(card, "unsure");
          if (event.filterCard(card, player, event)) {
            return true;
          }
          return false;
        },
        onremove: true,
        viewAs(cards, player) {
          let num = _status.event.rexianyu_num, list = player.storage.kiyu_rexianyu_lastrun;
          if (!Array.isArray(list) || typeof num != "number" || list.length <= num) {
            return { name: "sha" };
          }
          let card = get.copy(list[num]);
          delete card.isCard;
          return card;
        },
        prompt() {
          const player = _status.event.player;
          let num = _status.event.rexianyu_num, list = player.storage.kiyu_rexianyu_lastrun;
          if (!Array.isArray(list) || typeof num != "number" || list.length <= num) {
            return "\u65E0\u53EF\u7528\u724C";
          }
          let card = list[num];
          let str = "\u5C06\u4E00\u5F20\u724C\u5F53\u505A" + get.translation(card);
          let kiyu = player.storage.amamiya_kiyu;
          if (kiyu && kiyu.isAlive()) {
            str += "\uFF1B\u7136\u540E" + get.translation(kiyu) + "\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u4F60\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+1";
          }
          return str;
        },
        filterCard: true,
        position: "h",
        popname: true,
        check(card) {
          let player = _status.event.player;
          let num = _status.event.rexianyu_num, list = player.storage.kiyu_rexianyu_lastrun;
          return player.getUseValue(list[num], null, true) - player.getUseValue(card, null, true);
        },
        group: "kiyu_rexianyu_earthbound",
        mark: true,
        intro: { content: "\u5DF2\u8BB0\u5F55\uFF1A$" },
        ai: {
          order: 12,
          result: {
            player(player) {
              let lunarq = player.storage.amamiya_kiyu;
              if (lunarq && get.attitude(player, lunarq) <= 0) {
                return -1;
              }
              return 1;
            }
          }
        }
      },
      earthbound: {
        trigger: { player: "useCardAfter" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          if (event.skill != "kiyu_rexianyu_lastrun") {
            return false;
          }
          let lunarq = player.storage.amamiya_kiyu;
          return get.itemtype(lunarq) == "player" && lunarq.isAlive();
        },
        async content(event, trigger, player) {
          const lunarq = player.storage.amamiya_kiyu;
          player.addTempSkill("kiyu_rexianyu_wolf");
          player.addMark("kiyu_rexianyu_wolf", 1, false);
          await lunarq.draw();
        }
      },
      wolf: {
        charlotte: true,
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("kiyu_rexianyu_wolf");
          }
        },
        markimage: "image/card/handcard.png",
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      }
    }
  },
  //樱庭星罗
  seira_xinghui: {
    trigger: { player: "phaseZhunbeiBegin" },
    check(event, player) {
      return !player.getExpansions("seira_xinghui").length;
    },
    content: [
      async (event, trigger, player) => {
        await game.delayx();
        if (get.isLuckyStar(player)) {
          event.num = 6;
          player.throwDice(6);
        } else {
          player.throwDice();
        }
      },
      async (event, trigger, player) => {
        const num = event.num;
        const cards = get.cards(num);
        game.cardsGotoOrdering(cards);
        const next = player.chooseToMove("allowChooseAll");
        next.set("prompt", "\u661F\u8F89\uFF1A\u9009\u62E9\u8981\u4F5C\u4E3A\u201C\u661F\u5C51\u201D\u7684\u724C\uFF08\u5148\u9009\u62E9\u7684\u5728\u4E0A\uFF09");
        next.set("list", [["\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", cards], ["\u7F6E\u5165\u5F03\u724C\u5806"]]);
        next.set("processAI", (list) => {
          let cards2 = list[0][1];
          const player2 = _status.event.player;
          const top = [];
          const judges = player2.getCards("j");
          let stopped = false;
          if (!player2.hasWuxie()) {
            for (let i = 0; i < judges.length; i++) {
              const judge = get.judge(judges[i]);
              cards2.sort((a, b) => judge(b) - judge(a));
              if (judge(cards2[0]) < 0) {
                stopped = true;
                break;
              } else {
                top.unshift(cards2.shift());
              }
            }
          }
          let bottom;
          if (!stopped) {
            cards2.sort((a, b) => get.value(b, player2) - get.value(a, player2));
            while (cards2.length) {
              if (get.value(cards2[0], player2) <= 5) break;
              top.unshift(cards2.shift());
            }
          }
          bottom = cards2;
          return [top, bottom];
        });
        const moveResult = await next.forResult();
        if (moveResult.bool && moveResult.moved && moveResult.moved[0].length) {
          const movedCards = moveResult.moved[0].slice().reverse();
          const targetResult = await player.chooseTarget(true, "\u5C06\u4EE5\u4E0B\u724C\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u6B66\u5C06\u724C\u4E0A", get.translation(movedCards), (card, player2, target) => !target.getExpansions("seira_xinghui").length).set("ai", (target) => target == _status.event.player ? 1 : 0).forResult();
          if (targetResult.bool && targetResult.targets && targetResult.targets.length) {
            const target = targetResult.targets[0];
            player.line(target, { color: [253, 153, 182] });
            target.addToExpansion(movedCards).gaintag.add("seira_xinghui");
            game.log(player, "\u5C06" + get.cnNumber(movedCards.length) + "\u5F20\u724C\u7F6E\u4E8E", target, "\u7684\u6B66\u5C06\u724C\u4E0A");
            target.addSkill("seira_xinghui_hoshikuzu");
          }
        }
      }
    ],
    intro: {
      markcount: "expansion",
      content(storage, player) {
        return "\u5171\u6709" + get.cnNumber(player.getExpansions("seira_xinghui").length) + "\u5F20\u724C";
      },
      onunmark(storage, player) {
        player.removeSkill("seira_xinghui_hoshikuzu");
      }
    },
    subSkill: {
      hoshikuzu: {
        trigger: { source: "damageBegin1" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return player.getExpansions("seira_xinghui").length > 0;
        },
        async content(event, trigger, player) {
          trigger.num++;
          game.log(player, "\u9020\u6210\u4E86", "#y\u66B4\u51FB\u4F24\u5BB3");
        },
        group: ["seira_xinghui_draw", "seira_xinghui_judge"]
      },
      draw: {
        trigger: { player: "drawBefore" },
        forced: true,
        filter(event, player) {
          return player.getExpansions("seira_xinghui").length > 0;
        },
        async content(event, trigger, player) {
          const cards = player.getExpansions("seira_xinghui");
          const num = Math.min(cards.length, trigger.num);
          trigger.num -= num;
          await player.gain(cards.slice(0, num), "draw");
          if (trigger.num == 0) {
            trigger.cancel();
          }
        }
      },
      judge: {
        trigger: { player: "judgeBegin" },
        forced: true,
        filter(event, player) {
          return player.getExpansions("seira_xinghui").length > 0;
        },
        async content(event, trigger, player) {
          trigger.directresult = player.getExpansions("seira_xinghui")[0];
        }
      }
    }
  },
  seira_yuanying: {
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    selectTarget: 2,
    multitarget: true,
    multiline: true,
    line: { color: [253, 153, 182] },
    async content(event, trigger, player) {
      const targets = event.targets;
      for (const current of game.filterPlayer().sortBySeat()) {
        if (!targets.includes(current)) {
          await current.removeSkills("seira_yinyuan");
        } else {
          await current.addSkills("seira_yinyuan");
        }
      }
      await game.delayx();
    },
    ai: {
      order: 1,
      result: { target: 1 },
      expose: 0.1
    },
    derivation: "seira_yinyuan"
  },
  seira_yinyuan: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && target.hasSkill("seira_yinyuan", null, null, false) && target.countCards("hej") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      await player.gainPlayerCard(target, true, "hej");
      await target.recover();
    },
    mark: true,
    intro: {
      content: "\u4F60\u7684\u624B\u724C\u5BF9\u5176\u4ED6\u201C\u59FB\u7F18\u8005\u201D\u53EF\u89C1\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u201C\u59FB\u7F18\u8005\u201D\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u3002"
    },
    ai: {
      order: 9,
      viewHandcard: true,
      skillTagFilter(player, tag, arg) {
        if (player == arg) {
          return false;
        }
        return player.hasSkill("seira_yinyuan") && arg.hasSkill("seira_yinyuan");
      },
      result: {
        player(player, target) {
          let effect = get.effect(target, { name: "shunshou_copy" }, player, player);
          if (target.isDamaged()) {
            if (effect < 0) {
              effect /= 2;
            }
            effect += get.recoverEffect(target, player, player);
          }
          return effect;
        }
      }
    }
  },
  //佐藤雏
  hina_shenshi: {
    groupSkill: "shen",
    trigger: { player: ["phaseUseBegin", "phaseUseEnd"] },
    frequent: true,
    filter(event, player) {
      return player.group == "shen";
    },
    async content(event, trigger, player) {
      const next = player.draw(2);
      next.gaintag = ["hina_shenshi"];
      await next;
      player.addSkill("hina_shenshi_yingbian");
      const cards = player.getCards("h", (card) => card.hasGaintag("hina_shenshi"));
      if (!cards.length) {
        await game.delayx();
        return;
      }
      let result;
      if (cards.length == 1) {
        result = { bool: true, cards };
      } else {
        result = await player.chooseCard("h", true, "\u5C06\u4E00\u5F20\u201C\u795E\u89C6\u201D\u724C\u7F6E\u4E8E\u724C\u5806\u9876", (card) => card.hasGaintag("hina_shenshi")).forResult();
      }
      if (result.bool) {
        game.log(player, "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
        await player.lose(result.cards, ui.cardPile, "insert");
        player.$throw(1, 1e3);
      }
      await game.delayx();
    },
    onremove(player) {
      player.removeGaintag("hina_shenshi");
    },
    group: "hina_shenshi_yingbian"
  },
  hina_shenshi_yingbian: {
    trigger: { player: "yingbian" },
    forced: true,
    filter: (event, player) => event.card.isCard && player.hasHistory("lose", (evt) => evt.getParent() == event && Object.values(evt.gaintag_map).some((value) => value.includes("hina_shenshi"))),
    async content(event, trigger, player) {
      if (!Array.isArray(trigger.temporaryYingbian)) {
        trigger.temporaryYingbian = [];
      }
      trigger.temporaryYingbian.add("force");
      trigger.temporaryYingbian.addArray(get.yingbianEffects());
    }
  },
  hina_xingzhi: {
    groupSkill: "key",
    trigger: { player: "yingbian" },
    usable: 1,
    filter: (event, player) => player.group == "key" && !event.card.yingbian && lib.yingbian.condition.complex.has("zhuzhan"),
    async content(event, trigger, player) {
      trigger.yingbianZhuzhanAI = (player2, card, source, targets) => (cardx) => {
        if (get.attitude(player2, source) <= 0) {
          return 0;
        }
        const info = get.info(card);
        let num = 0;
        if (info && info.ai && info.ai.yingbian) {
          const ai2 = info.ai.yingbian(card, source, targets, player2);
          if (ai2) {
            num = ai2;
          }
        }
        return Math.max(num, 6) - get.value(cardx);
      };
      trigger.afterYingbianZhuzhan = (event2) => event2.zhuzhanresult.draw(2);
      const result = await lib.yingbian.condition.complex.get("zhuzhan")(trigger);
      if (!result.bool) {
        return;
      }
      trigger.card.yingbian = true;
      lib.yingbian.effect.forEach((value) => game.yingbianEffect(trigger, value));
      player.addTempSkill("yingbian_changeTarget");
    }
  },
  //神山识
  shiki_omusubi: {
    audio: 2,
    trigger: { global: "roundStart" },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt2("shiki_omusubi"), lib.filter.notMe).set("ai", (target) => {
        const player2 = _status.event.player;
        if (player2.isHealthy()) {
          return 0;
        }
        if (player2.hp < 3 && player2.getDamagedHp() < 2) {
          return 0;
        }
        const list = [];
        if (lib.character[target.name]) {
          list.addArray(lib.character[target.name][3]);
        }
        if (lib.character[target.name1]) {
          list.addArray(lib.character[target.name1][3]);
        }
        if (lib.character[target.name2]) {
          list.addArray(lib.character[target.name2][3]);
        }
        const filtered = list.filter((i) => !player2.hasSkill(i));
        if (!filtered.length) {
          return 0;
        }
        return 1 + Math.random();
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.logSkill("shiki_omusubi", target);
        await player.loseMaxHp();
        const list = [];
        if (lib.character[target.name]) {
          list.addArray(lib.character[target.name][3]);
        }
        if (lib.character[target.name1]) {
          list.addArray(lib.character[target.name1][3]);
        }
        if (lib.character[target.name2]) {
          list.addArray(lib.character[target.name2][3]);
        }
        await player.addSkills(list);
        game.broadcastAll(function(list2) {
          lib.character.key_shiki[3].addArray(list2);
          game.expandSkills(list2);
          for (const i of list2) {
            const info = lib.skill[i];
            if (!info) {
              continue;
            }
            if (!info.audioname2) {
              info.audioname2 = {};
            }
            info.audioname2.key_shiki = "shiki_omusubi";
          }
        }, list);
      }
    }
  },
  //篝
  kagari_zongsi: {
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      let result;
      const controls = [];
      if (ui.cardPile.hasChildNodes()) {
        controls.push("\u9009\u62E9\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u724C");
      }
      if (ui.discardPile.hasChildNodes()) {
        controls.push("\u9009\u62E9\u5F03\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u724C");
      }
      if (game.hasPlayer((current) => current.countCards("hej") > 0)) {
        controls.push("\u9009\u62E9\u4E00\u540D\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C");
      }
      if (!controls.length) {
        event.finish();
        return;
      }
      const next = player.chooseControl();
      next.set("choiceList", controls);
      next.set("prompt", "\u8BF7\u9009\u62E9\u8981\u79FB\u52A8\u7684\u5361\u724C\u7684\u6765\u6E90");
      next.set("ai", () => 0);
      result = await next.forResult();
      event.index = ["\u5F03\u724C\u5806", "\u724C\u5806", "\u89D2\u8272"].findIndex((item) => controls[result.index].includes(item));
      if (event.index == 2) {
        result = await player.chooseTarget("\u8BF7\u9009\u62E9\u8981\u79FB\u52A8\u7684\u5361\u724C\u7684\u6765\u6E90", true, (card, kagari, target) => target.countCards("hej") > 0).forResult();
      } else {
        const source = ui[event.index == 0 ? "discardPile" : "cardPile"].childNodes;
        const cardList = [...source];
        if (event.index == 0) {
          cardList.reverse();
        }
        const next3 = player.chooseButton(["\u8BF7\u9009\u62E9\u8981\u79FB\u52A8\u7684\u5361\u724C", cardList], true);
        next3.set("ai", get.buttonValue);
        result = await next3.forResult();
      }
      if (event.index == 2) {
        player.line(result.targets[0]);
        event.target1 = result.targets[0];
        result = await player.choosePlayerCard(result.targets[0], true, "hej").set("visible", true).forResult();
      } else {
        event.card = result.links[0];
      }
      if (event.index == 2) {
        event.card = result.cards[0];
      }
      const destControls = ["\u5C06\u8FD9\u5F20\u724C\u79FB\u52A8\u5230\u724C\u5806\u7684\u9876\u90E8\u6216\u8005\u5E95\u90E8", "\u5C06\u8FD9\u5F20\u724C\u79FB\u52A8\u5230\u5F03\u724C\u5806\u7684\u9876\u90E8\u6216\u8005\u5E95\u90E8", "\u5C06\u8FD9\u5F20\u724C\u79FB\u52A8\u5230\u4E00\u540D\u89D2\u8272\u5BF9\u5E94\u7684\u533A\u57DF\u91CC"];
      const next2 = player.chooseControl();
      next2.set("prompt", "\u8981\u5BF9" + get.translation(event.card) + "\u505A\u4EC0\u4E48\u5462\uFF1F");
      next2.set("choiceList", destControls);
      next2.set("ai", () => 2);
      result = await next2.forResult();
      event.index2 = ["\u5F03\u724C\u5806", "\u724C\u5806", "\u89D2\u8272"].findIndex((item) => destControls[result.index].includes(item));
      if (event.index2 == 2) {
        const next3 = player.chooseTarget("\u8981\u5C06" + get.translation(event.card) + "\u79FB\u52A8\u5230\u54EA\u4E00\u540D\u89D2\u8272\u7684\u5BF9\u5E94\u533A\u57DF\u5462", true);
        next3.set("ai", (target) => target == _status.event.player ? 1 : 0);
        result = await next3.forResult();
      } else {
        result = await player.chooseControl("\u9876\u90E8", "\u5E95\u90E8").set("prompt", "\u628A" + get.translation(event.card) + "\u79FB\u52A8\u5230" + (event.index2 == 0 ? "\u5F03" : "") + "\u724C\u5806\u7684...").forResult();
      }
      if (event.index2 != 2) {
        event.way = result.control;
      } else {
        event.target2 = result.targets[0];
        const zoneList = ["\u624B\u724C\u533A"];
        if (lib.card[event.card.name].type == "equip" && event.target2.canEquip(event.card)) {
          zoneList.push("\u88C5\u5907\u533A");
        }
        if (lib.card[event.card.name].type == "delay" && !event.target2.isDisabledJudge() && !event.target2.hasJudge(event.card.name)) {
          zoneList.push("\u5224\u5B9A\u533A");
        }
        if (zoneList.length == 1) {
          result = { control: zoneList[0] };
        } else {
          const next4 = player.chooseControl(zoneList);
          next4.set("prompt", "\u628A" + get.translation(event.card) + "\u79FB\u52A8\u5230" + get.translation(event.target2) + "\u7684...");
          next4.set("ai", () => 0);
          result = await next4.forResult();
        }
      }
      if (event.index2 != 2) {
        const node = ui[event.index2 == 0 ? "discardPile" : "cardPile"];
        if (event.target1) {
          const next3 = event.target1.lose(event.card, event.position);
          if (event.way == "\u9876\u90E8") {
            next3.insert_card = true;
          }
          await next3;
        } else {
          if (event.way == "\u5E95\u90E8") {
            node.appendChild(event.card);
          } else {
            node.insertBefore(event.card, node.firstChild);
          }
        }
        game.updateRoundNumber();
        event.finish();
        return;
      }
      if (result.control == "\u624B\u724C\u533A") {
        const next3 = event.target2.gain(event.card);
        if (event.target1) {
          next3.source = event.target1;
          next3.animate = "giveAuto";
        } else {
          next3.animate = "draw";
        }
        await next3;
      } else if (result.control == "\u88C5\u5907\u533A") {
        if (event.target1) {
          event.target1.$give(event.card, event.target2);
        }
        event.target2.equip(event.card);
      } else {
        if (event.target1) {
          event.target1.$give(event.card, event.target2);
        }
        event.target2.addJudge(event.card);
      }
      game.updateRoundNumber();
    },
    ai: {
      order: 10,
      result: { player: 1 }
    }
  },
  //伊吹风子
  fuuko_xingdiao: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter: (event) => {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      await player.drawTo(8);
      const hs = player.getCards("h");
      if (hs.length > 0) {
        player.addShownCards(hs, "visible_fuuko_xingdiao");
      }
    },
    mod: {
      ignoredHandcard(card) {
        if (card.hasGaintag("visible_fuuko_xingdiao")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("visible_fuuko_xingdiao")) {
          return false;
        }
      }
    },
    onremove: true,
    global: "fuuko_xingdiao_gain",
    subSkill: {
      gain: {
        enable: "phaseUse",
        filter: (event, player) => {
          return game.hasPlayer((current) => lib.skill.fuuko_xingdiao_gain.filterTarget(null, player, current));
        },
        filterTarget: (card, player, target) => {
          return target != player && target.hasCard((card2) => card2.hasGaintag("visible_fuuko_xingdiao"), "h") && !target.getStorage("fuuko_xingdiao").includes(player) && target.hasSkill("fuuko_xingdiao");
        },
        selectTarget: () => {
          const num = game.countPlayer((current) => lib.skill.fuuko_xingdiao_gain.filterTarget(null, _status.event.player, current));
          return num > 1 ? 1 : -1;
        },
        async content(event, trigger, player) {
          const { target } = event;
          target.markAuto("fuuko_xingdiao", [player]);
          const cards = target.getCards("h", (card) => card.hasGaintag("visible_fuuko_xingdiao"));
          if (!cards.length) {
            event.finish();
          } else {
            let result;
            if (cards.length == 1) {
              result = { bool: true, links: cards };
            } else {
              result = await player.chooseButton(true, ["\u9009\u62E9\u83B7\u5F97" + get.translation(target) + "\u7684\u4E00\u5F20\u201C\u661F\u201D", cards]).forResult();
            }
            if (result.bool) {
              await player.gain(result.links, target, "give");
              await target.draw();
            }
          }
        },
        ai: {
          order: 6,
          result: {
            target: 1
          }
        }
      }
    }
  },
  fuuko_chuanyuan: {
    trigger: {
      player: "loseAfter",
      global: ["gainAfter", "equipAfter", "addJudgeAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    filter(event, player) {
      const evt = event.getl(player);
      if (!evt.hs.length) {
        return false;
      }
      for (let i in evt.gaintag_map) {
        if (evt.gaintag_map[i].includes("visible_fuuko_xingdiao")) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const evt = trigger.getl(player), gains = [];
      let draws = 0;
      const map = evt.gaintag_map;
      const cards = evt.hs.filter((card) => {
        return map[card.cardid] && map[card.cardid].includes("visible_fuuko_xingdiao");
      });
      for (const card of cards) {
        const suit = get.suit(card, player), num = get.number(card, player);
        const card2 = get.cardPile2((card3) => {
          if (gains.includes(card3)) {
            return false;
          }
          return get.suit(card3, player) == suit && get.number(card3, player) == num;
        });
        if (card2) {
          gains.push(card2);
        } else {
          draws++;
        }
      }
      if (gains.length) {
        const next = player.gain({ gains, animate: "gain2" });
        next.gaintag.add("fuuko_chuanyuan");
        await next;
      }
      if (draws) {
        await player.draw(draws).set("gaintag", ["fuuko_chuanyuan"]);
      }
      player.addSkill("fuuko_chuanyuan_effect");
    },
    ai: {
      combo: "fuuko_xingdiao"
    },
    subSkill: {
      effect: {
        mod: {
          targetInRange(card) {
            if (!card.cards || !card.cards.length) {
              return;
            }
            for (const i of card.cards) {
              if (!i.hasGaintag("fuuko_chuanyuan")) {
                return;
              }
            }
            return true;
          },
          cardUsable(card) {
            if (!card.cards || !card.cards.length) {
              return;
            }
            for (const i of card.cards) {
              if (!i.hasGaintag("fuuko_chuanyuan")) {
                return;
              }
            }
            return Infinity;
          }
        },
        charlotte: true,
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          if (event.addCount === false) {
            return false;
          }
          return player.hasHistory("lose", (evt) => {
            const evtx = evt.relatedEvent || evt.getParent();
            if (evtx != event) {
              return false;
            }
            for (let i in evt.gaintag_map) {
              if (evt.gaintag_map[i].includes("fuuko_chuanyuan")) {
                return true;
              }
            }
          });
        },
        async content(event, trigger, player) {
          trigger.addCount = false;
          const stat = player.getStat().card, name = trigger.card.name;
          if (typeof stat[name] == "number") {
            stat[name]--;
          }
        }
      }
    }
  },
  //伊莉雅
  iriya_yinji: {
    trigger: { player: "phaseUseBegin" },
    forced: true,
    filter(event, player) {
      return player.countCards("h") < 17;
    },
    async content(event, trigger, player) {
      await player.drawTo(17).set("gaintag", ["iriya_yinji_tag"]);
      player.addSkill("iriya_yinji_tag");
    },
    subSkill: {
      tag: {
        charlotte: true,
        mod: {
          cardEnabled(card) {
            if (get.itemtype(card) == "card") {
              if (card.hasGaintag("iriya_yinji_tag")) {
                return false;
              }
            } else if (card.isCard && card.cards) {
              if (card.cards.some((card2) => card2.hasGaintag("iriya_yinji_tag"))) {
                return false;
              }
            }
          },
          aiValue(player, card, num) {
            if (get.itemtype(card) == "card" && card.hasGaintag("iriya_yinji_tag")) {
              return num / 1e4;
            }
          },
          aiUseful(player, card, num) {
            if (get.itemtype(card) == "card" && card.hasGaintag("iriya_yinji_tag")) {
              return num / 1e4;
            }
          }
        }
      }
    }
  },
  iriya_haozhi: {
    enable: "phaseUse",
    filterCard: true,
    selectCard: [2, Infinity],
    promptfunc: () => "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6309\u7167\u6597\u5730\u4E3B\u724C\u578B\u5F03\u7F6E\u81F3\u5C11\u4E24\u5F20\u724C\uFF0C\u4E14\u5176\u4ED6\u89D2\u8272\u53EF\u4EE5\u4F9D\u6B21\u5BF9\u5176\u8FDB\u884C\u4E00\u8F6E\u54CD\u5E94\u3002\u6700\u540E\u4E00\u540D\u8FDB\u884C\u54CD\u5E94\u7684\u89D2\u8272\u53EF\u4EE5\u6839\u636E\u5BF9\u5E94\u724C\u578B\u6267\u884C\u5BF9\u5E94\u6548\u679C\u3002",
    position: "he",
    getType(cards, player) {
      let nums = cards.map((card) => {
        let num = get.number(card, player);
        if (num <= 2) {
          return num + 13;
        }
        return num;
      }).sort((a, b) => a - b), len = nums.length;
      if (len == 1) {
        return ["\u5355\u5F20", nums[0], 1];
      }
      if (len == 2) {
        return nums[1] == nums[0] ? ["\u5BF9\u5B50", nums[0], 1] : null;
      }
      let map = {};
      for (let i = 0; i < len; i++) {
        let count = get.numOf(nums, nums[i]);
        if (!map[count]) {
          map[count] = [];
        }
        map[count].push(nums[i]);
        i += count - 1;
      }
      if (len == 3) {
        if (map[3]) {
          return ["\u4E09\u5F20", nums[0], 1];
        }
        return null;
      }
      if (map[len]) {
        return ["\u70B8\u5F39", nums[0], length];
      }
      if (map[1]) {
        if (map[1].length == len && len > 4) {
          for (let i = 0; i < map[1].length - 1; i++) {
            if (map[1][i + 1] - map[1][i] != 1) {
              return null;
            }
            if (map[1][i + 1] == 15) {
              return null;
            }
          }
          return ["\u5355\u987A", nums[0], len];
        } else if (map[1].length == 2 && map[4] && len == 6) {
          return ["\u56DB\u5E26\u4E8C", map[4][0], 1];
        } else if (map[3] && map[1].length == map[3].length && len == map[1].length * 4) {
          if (map[3].length == 1) {
            return ["\u4E09\u5E26\u4E00", map[3][0], 1];
          }
          for (let i = 0; i < map[3].length - 1; i++) {
            if (map[3][i + 1] - map[3][i] != 1) {
              return null;
            }
          }
          return ["\u5355\u5E26\u98DE\u673A", map[3][0], map[3].length];
        }
        return null;
      }
      if (map[2]) {
        if (map[2].length * 2 == len && len > 5) {
          for (let i = 0; i < map[2].length - 1; i++) {
            if (map[2][i + 1] - map[2][i] != 1) {
              return null;
            }
            if (map[2][i + 1] == 15) {
              return null;
            }
          }
          return ["\u53CC\u987A", nums[0], len];
        } else if (map[4] && len == 6) {
          return ["\u56DB\u5E26\u4E8C", map[4][0], 1];
        } else if (map[3] && map[2].length == map[3].length && len == map[2].length * 5) {
          if (map[3].length == 1) {
            return ["\u4E09\u5E26\u4E8C", map[3][0], 1];
          }
          for (let i = 0; i < map[3].length - 1; i++) {
            if (map[3][i + 1] - map[3][i] != 1) {
              return null;
            }
            if (map[3][i + 1] == 15) {
              return null;
            }
          }
          return ["\u53CC\u5E26\u98DE\u673A", map[3][0], map[3].length];
        }
        return null;
      }
      if (map[3]) {
        if (map[3].length * 3 == len && len > 5) {
          for (let i = 0; i < map[3].length - 1; i++) {
            if (map[3][i + 1] - map[3][i] != 1) {
              return null;
            }
            if (map[3][i + 1] == 15) {
              return null;
            }
          }
          return ["\u4E09\u987A", nums[0], len];
        }
        return null;
      }
      return null;
    },
    filterOk() {
      return Array.isArray(lib.skill.iriya_haozhi.getType(ui.selected.cards, _status.event.player));
    },
    check(card) {
      let player = _status.event.player;
      let types = ["\u70B8\u5F39", "\u4E09\u987A", "\u5355\u987A", "\u53CC\u987A", "\u4E09\u5F20", "\u5BF9\u5B50"];
      let getNum = function(card2, player2) {
        let num2 = get.number(card2, player2);
        if (num2 <= 2) {
          return num2 + 13;
        }
        return num2;
      }, hasEnemy = game.hasPlayer((current) => get.attitude(player, current) < 0);
      let nums = player.getCards("he", function(card2) {
        return lib.filter.cardDiscardable(card2, player);
      }).map((card2) => getNum(card2, player));
      let numu = ui.selected.cards.map((card2) => getNum(card2, player));
      let num = getNum(card, player);
      if (!_status.event._iriya_haozhi_type) {
        for (const type of types) {
          switch (type) {
            case "\u70B8\u5F39":
              if (!hasEnemy) {
                break;
              }
              for (const i of nums) {
                if (get.numOf(nums, i) >= 4) {
                  _status.event._iriya_haozhi_type = "\u70B8\u5F39";
                  break;
                }
              }
              break;
            case "\u4E09\u987A":
              if (!hasEnemy) {
                break;
              }
              for (const i of nums) {
                if (i < 14 && get.numOf(nums, i) >= 3 && get.numOf(nums, i + 1) >= 3) {
                  _status.event._iriya_haozhi_type = "\u4E09\u987A";
                  break;
                }
              }
              break;
            case "\u53CC\u987A":
              if (!hasEnemy) {
                break;
              }
              for (const i of nums) {
                if (i < 13 && get.numOf(nums, i) >= 2) {
                  for (let j = 1; j < 3; j++) {
                    if (get.numOf(nums, i + j) < 2) {
                      break;
                    }
                    if (j == 2) {
                      _status.event._iriya_haozhi_type = "\u53CC\u987A";
                    }
                  }
                }
              }
              break;
            case "\u5355\u987A":
              if (!hasEnemy) {
                break;
              }
              for (const i of nums) {
                if (i < 11) {
                  for (let j = 1; j < 5; j++) {
                    if (!nums.includes(i + j)) {
                      break;
                    }
                    if (j == 4) {
                      _status.event._iriya_haozhi_type = "\u5355\u987A";
                    }
                  }
                }
              }
              break;
            case "\u4E09\u5F20":
              if (!hasEnemy) {
                break;
              }
              for (const i of nums) {
                if (get.numOf(nums, i) >= 3) {
                  _status.event._iriya_haozhi_type = "\u4E09\u5F20";
                  break;
                }
              }
              break;
            case "\u5BF9\u5B50":
              for (const i of nums) {
                if (get.numOf(nums, i) >= 2) {
                  _status.event._iriya_haozhi_type = "\u5BF9\u5B50";
                  break;
                }
              }
              break;
          }
          if (_status.event._iriya_haozhi_type) {
            break;
          }
        }
        if (!_status.event._iriya_haozhi_type) {
          _status.event._iriya_haozhi_type = "\u8981\u4E0D\u8D77";
        }
      }
      if (_status.event._iriya_haozhi_type == "\u8981\u4E0D\u8D77") {
        return 0;
      }
      if (!ui.selected.cards.length) {
        let count = get.numOf(nums, num);
        switch (_status.event._iriya_haozhi_type) {
          case "\u70B8\u5F39":
            if (count >= 4) {
              return 15;
            }
            break;
          case "\u5BF9\u5B50":
            if (count > 1 && player.hasCard((cardx) => {
              return cardx != card && getNum(cardx, player) == num && cardx.hasGaintag("iriya_yinji_tag");
            }, "he")) {
              return 4 - get.value(card);
            }
            break;
          case "\u4E09\u5F20":
            if (count > 2) {
              return 8 - get.value(card);
            }
            break;
          case "\u5355\u987A":
            if (num > 10) {
              return 0;
            }
            for (let i = 1; i < 5; i++) {
              if (get.numOf(nums, num + i) < 1) {
                return 0;
              }
            }
            return 9 - get.value(card);
          case "\u53CC\u987A":
            if (count < 2 || num > 12) {
              return 0;
            }
            for (let i = 1; i < 3; i++) {
              if (get.numOf(nums, num + i) < 2) {
                return 0;
              }
            }
            return 9 - get.value(card);
          case "\u4E09\u987A":
            if (count < 3 || num > 13) {
              return 0;
            }
            for (let i = 1; i < 2; i++) {
              if (get.numOf(nums, num + i) < 2) {
                return 0;
              }
            }
            return 12 - get.value(card);
        }
        return 0;
      } else {
        switch (_status.event._iriya_haozhi_type) {
          case "\u70B8\u5F39":
            if (numu.length >= 4) {
              return 0;
            }
            if (num == numu[0]) {
              return 15;
            }
            return 0;
          case "\u5BF9\u5B50":
            if (numu.length >= 2) {
              return 0;
            }
            if (num == numu[0]) {
              return 3 - get.value(card);
            }
            return 0;
          case "\u4E09\u5F20":
            if (numu.length >= 3) {
              return 0;
            }
            if (num == numu[0]) {
              return 9 - get.value(card);
            }
            return 0;
          case "\u5355\u987A":
          case "\u53CC\u987A":
          case "\u4E09\u987A":
            let map = {
              \u5355\u987A: [5, 0],
              \u53CC\u987A: [3, 1],
              \u4E09\u987A: [2, 2]
            }, len = map[_status.event._iriya_haozhi_type][0], addNum = map[_status.event._iriya_haozhi_type][1];
            if (numu.length >= len) {
              return 0;
            }
            let numt = numu[numu.length - 1] + (numu.length % (1 + addNum) == 0 ? 1 : 0);
            if (num == numt) {
              return 10 + addNum - get.value(card);
            }
            return 0;
        }
      }
    },
    //响应AI
    respondAI(card) {
      if (!_status.event.goon) {
        return 0;
      }
      let type = _status.event.type, player = _status.event.player;
      let getNum = function(card2, player2) {
        let num2 = get.number(card2, player2);
        if (num2 <= 2) {
          return num2 + 13;
        }
        return num2;
      }, nums = player.getCards("he", function(card2) {
        return lib.filter.cardDiscardable(card2, player, "iriya_haozhi");
      }).map((card2) => getNum(card2, player));
      let num = getNum(card, player);
      if (!ui.selected.cards.length) {
        let count = get.numOf(nums, num);
        if (count >= 4 && (type[0] != "\u70B8\u5F39" || num > type[1] || count > type[2])) {
          return 15;
        }
        switch (type[0]) {
          case "\u5BF9\u5B50":
            if (count > 1 && num > type[1]) {
              return 8 - get.value(card);
            }
            break;
          case "\u4E09\u5F20":
          case "\u4E09\u5E26\u4E00":
          case "\u4E09\u5E26\u4E8C":
            if (count > 2 && num > type[1]) {
              return 9 - get.value(card);
            }
            break;
          case "\u5355\u987A":
            if (num <= type[1] || num > 15 - type[2]) {
              return 0;
            }
            for (let i = 1; i < type[2]; i++) {
              if (get.numOf(nums, num + i) < 1) {
                return 0;
              }
            }
            return 10 - get.value(card);
          case "\u53CC\u987A":
            if (num <= type[1] || count < 2 || num > 15 - type[2] / 2) {
              return 0;
            }
            for (let i = 1; i < type[2] / 2; i++) {
              if (get.numOf(nums, num + i) < 2) {
                return 0;
              }
            }
            return 11 - get.value(card);
          case "\u4E09\u987A":
          case "\u5355\u5E26\u98DE\u673A":
          case "\u53CC\u5E26\u98DE\u673A":
            let size = 3 + ["\u4E09\u987A", "\u5355\u5E26\u98DE\u673A", "\u53CC\u5E26\u98DE\u673A"].indexOf(type[0]);
            if (num <= type[1] || count < 3 || num > 15 - type[2] / size) {
              return 0;
            }
            for (let i = 1; i < type[2] / size; i++) {
              if (get.numOf(nums, num + i) < 2) {
                return 0;
              }
            }
            return 12 - get.value(card);
        }
        return 0;
      } else {
        let numu = ui.selected.cards.map((card2) => getNum(card2, player));
        let numx = numu[0];
        if (num == numx) {
          let count = get.numOf(nums, numx);
          if (count >= 4 && (type[0] != "\u70B8\u5F39" || num > type[1] || count > type[2]) && numu.length < (type[0] == "\u70B8\u5F39" ? type[2] : 4)) {
            return 15;
          }
        }
        switch (type[0]) {
          case "\u5BF9\u5B50":
            if (numu.length >= 2) {
              return 0;
            }
            if (num == numu[0]) {
              return 8 - get.value(card);
            }
            return 0;
          case "\u4E09\u5F20":
            if (numu.length >= 3) {
              return 0;
            }
            if (num == numu[0]) {
              return 9 - get.value(card);
            }
            return 0;
          case "\u4E09\u5E26\u4E00":
            if (numu.length == 3 || num == numu[0]) {
              return 9 - get.value(card);
            }
            return 0;
          case "\u4E09\u5E26\u4E8C":
            if (numu.length >= 5) {
              return false;
            }
            if (numu.length == 3) {
              if (num == numu[0] || get.numOf(nums, num) < 2) {
                return 0;
              }
            } else if (numu.length == 4) {
              return num == numu[3] ? 9 - get.value(card) : 0;
            }
            if (num == numu[0]) {
              return 9 - get.value(card);
            }
            return 0;
          case "\u5355\u987A":
          case "\u53CC\u987A":
          case "\u4E09\u987A":
            if (numu.length >= type[2]) {
              return 0;
            }
            let addNum = ["\u5355\u987A", "\u53CC\u987A", "\u4E09\u987A"].indexOf(type[0]);
            let numt = numu[numu.length - 1] + (numu.length % (1 + addNum) == 0 ? 1 : 0);
            if (num == numt) {
              return 10 + addNum - get.value(card);
            }
            return 0;
          case "\u5355\u5E26\u98DE\u673A":
            if (numu.length >= type[2]) {
              return 0;
            }
            let len = type[2] / 4 * 3;
            if (numu.length < len) {
              let numt2 = numu[numu.length - 1] + (numu.length % 3 == 0 ? 1 : 0);
              if (num == numt2) {
                return 12 - get.value(card);
              }
            } else {
              if (num >= numu[0] || num <= numu[len - 1]) {
                return 0;
              }
              return 12 - get.value(card);
            }
            return 0;
          case "\u53CC\u5E26\u98DE\u673A": {
            if (numu.length >= type[2]) {
              return 0;
            }
            let len2 = type[2] / 5 * 3;
            if (numu.length < len2) {
              let numt2 = numu[numu.length - 1] + (numu.length % 3 == 0 ? 1 : 0);
              if (num == numt2) {
                return 12 - get.value(card);
              }
            } else {
              if ((numu.length - len2) % 2 == 0) {
                if (numu.includes(num) || get.numOf(nums, num) < 2) {
                  return 0;
                }
                return 12 - get.value(card);
              } else {
                return num == numu[numu.length - 1] ? 12 - get.value(card) : 0;
              }
            }
            return 0;
          }
        }
      }
    },
    async content(event, trigger, player) {
      const { cards } = event;
      const players = game.filterPlayer().sortBySeat(player.getNext());
      let current = player;
      let current_type = lib.skill.iriya_haozhi.getType(cards, player);
      let current_cards = cards.slice(0);
      let result;
      if (!current_type) {
        event.finish();
        return;
      }
      for (const target of players) {
        if ((target != player || current != player) && target.isIn() && target.countCards("h") >= Math.min(cards.length, 4)) {
          target.addTempSkill("iriya_haozhi_temp", {
            global: ["discardBefore", "chooseToDiscardEnd", "phaseAfter"]
          });
          const trans = get.translation(current);
          const getn = (card, player2) => {
            const num = get.number(card, player2);
            return num <= 2 ? num + 13 : num;
          };
          const sortedCards = [...current_cards].sort((a, b) => {
            const numa = getn(a, current);
            const numb = getn(b, current);
            if (numa != numb) return numa - numb;
            return lib.suit.indexOf(get.suit(a, current) - get.suit(b, current));
          });
          let cardsn = "";
          for (const i of sortedCards) {
            cardsn += "," + get.strNumber(get.number(i, current)) + get.translation(get.suit(i, current));
          }
          cardsn = cardsn.slice(1);
          const next = target.chooseToDiscard("\u662F\u5426\u54CD\u5E94" + trans + "\u7684" + get.translation(current_type[0]) + "\uFF1F", trans + "\u7684\u724C\u7EC4\u4E3A" + cardsn + "\u3002\u60A8\u6B64\u65F6\u53EF\u4EE5\u70B9\u51FB\u201C\u6574\u7406\u624B\u724C\u201D\uFF0C\u5C06\u624B\u724C\u6309\u70B9\u6570\u6392\u5E8F\u3002", [2, Infinity], "he");
          next.set("type", current_type);
          next.set("filterOk", () => {
            const type2 = lib.skill.iriya_haozhi.getType(ui.selected.cards, _status.event.player);
            if (!type2) return false;
            const ptype = _status.event.type;
            if (type2[0] == "\u70B8\u5F39") {
              if (ptype[0] == "\u70B8\u5F39") {
                if (type2[2] > ptype[2]) return true;
                return type2[1] > ptype[1] && type2[2] == ptype[2];
              }
              return true;
            }
            return type2[0] == ptype[0] && type2[2] == ptype[2] && type2[1] > ptype[1];
          });
          next.set("goon", get.attitude(target, current) < 0);
          next.set("ai", lib.skill.iriya_haozhi.respondAI);
          result = await next.forResult();
          if (result.bool) {
            current = target;
            current_type = lib.skill.iriya_haozhi.getType(result.cards.slice(0), target);
            current_cards = result.cards.slice(0);
            if (!current_type) {
              event.finish();
              return;
            }
            current.addExpose(0.5);
          }
        }
      }
      if (!current.isIn()) return;
      const typeMap = {
        \u5BF9\u5B50: 1,
        \u4E09\u5F20: 2,
        \u4E09\u5E26\u4E00: 2,
        \u4E09\u5E26\u4E8C: 2,
        \u5355\u987A: 3,
        \u53CC\u987A: 4,
        \u4E09\u987A: 5,
        \u5355\u5E26\u98DE\u673A: 5,
        \u53CC\u5E26\u98DE\u673A: 5,
        \u70B8\u5F39: 6,
        \u56DB\u5E26\u4E8C: 6
      };
      const type = typeMap[current_type[0]] || 0;
      if (type > 0) {
        const next = game.createEvent("iriya_haozhi_effect", false);
        next.player = current;
        next.setContent(lib.skill.iriya_haozhi["content" + type]);
      }
    },
    async content1(event, trigger, player) {
      const result = await player.chooseTarget([1, 2], "\u662F\u5426\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF1F").set("ai", (target) => {
        let att = get.attitude(_status.event.player, target);
        if (target.hasSkillTag("nogain")) att /= 10;
        return att;
      }).forResult();
      if (result.bool) {
        const targets = result.targets.sortBySeat();
        player.line(targets);
        game.asyncDraw(targets);
        game.delayex();
      }
    },
    async content2(event, trigger, player) {
      const result = await player.chooseTarget([1, 3], "\u662F\u5426\u5F03\u7F6E\u81F3\u591A\u4E09\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\uFF1F", (card, player2, target) => {
        return target != player2 && target.hasCard((card2) => lib.filter.canBeDiscarded(card2, player2, target), "he");
      }).set("ai", (target) => {
        return get.effect(target, { name: "guohe_copy2" }, _status.event.player, _status.event.player);
      }).forResult();
      if (result.bool) {
        const targets = result.targets.sortBySeat();
        player.line(targets, "green");
        for (const target of targets) {
          player.discardPlayerCard(target, true, "he");
        }
      }
      player.draw();
    },
    async content3(event, trigger, player) {
      let count = 0;
      let color = null;
      for (; ; ) {
        const next = player.chooseTarget("\u662F\u5426\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF1F", (card, player2, target2) => {
          return target2 != player2 && target2.hasCard((card2) => lib.filter.canBeDiscarded(card2, player2, target2), "he");
        }).set("ai", (target2) => {
          return get.effect(target2, { name: "guohe_copy2" }, _status.event.player, _status.event.player);
        });
        if (color) next.set("prompt2", "\u82E5\u4F60\u5F03\u7F6E\u7684\u724C\u4E3A" + get.translation(color) + "\uFF0C\u5219\u4F60\u53EF\u4EE5\u91CD\u590D\u6B64\u6D41\u7A0B");
        const chooseResult = await next.forResult();
        if (!chooseResult.bool) break;
        const target = chooseResult.targets[0];
        player.line(target, "fire");
        const discardResult = await player.discardPlayerCard(target, true, "he").forResult();
        if (!discardResult.bool) break;
        count++;
        const cardColor = get.color(discardResult.cards[0], false);
        if (!color) {
          color = cardColor;
        } else if (cardColor !== color) {
          break;
        }
      }
      if (count > 0) player.draw(count);
    },
    async content4(event, trigger, player) {
      let count = 0;
      let color = null;
      for (; ; ) {
        const next = player.chooseTarget("\u662F\u5426\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF1F", (card, player2, target2) => {
          return target2 != player2 && target2.hasCard((card2) => lib.filter.canBeGained(card2, player2, target2), "he");
        }).set("ai", (target2) => {
          return get.effect(target2, { name: "shunshou_copy2" }, _status.event.player, _status.event.player);
        });
        if (color) next.set("prompt2", "\u82E5\u4F60\u5F97\u5230\u7684\u724C\u4E3A" + get.translation(color) + "\uFF0C\u5219\u4F60\u53EF\u4EE5\u91CD\u590D\u6B64\u6D41\u7A0B");
        const chooseResult = await next.forResult();
        if (!chooseResult.bool) break;
        const target = chooseResult.targets[0];
        player.line(target, "fire");
        const gainResult = await player.gainPlayerCard(target, true, "he").forResult();
        if (!gainResult.bool) break;
        count++;
        const cardColor = get.color(gainResult.cards[0], false);
        if (!color) {
          color = cardColor;
        } else if (cardColor !== color) {
          break;
        }
      }
      if (count > 0) await player.recover(count);
    },
    async content5(event, trigger, player) {
      const result = await player.chooseTarget([1, 3], "\u662F\u5426\u4EE4\u81F3\u591A\u4E09\u540D\u5176\u4ED6\u89D2\u8272\u7FFB\u9762\uFF1F", lib.filter.notMe).set("ai", (target) => {
        const att = get.attitude(_status.event.player, target);
        return target.isTurnedOver() ? 10 * att : -6 * att;
      }).forResult();
      if (!result.bool) return;
      const targets = result.targets.sortBySeat();
      player.line(targets, "thunder");
      for (const target of targets) {
        target.turnOver();
      }
      const result2 = await player.chooseTarget("\u662F\u5426\u5BF9\u4E00\u540D\u76EE\u6807\u89D2\u8272\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\uFF1F", (card, player2, target) => {
        return targets.includes(target);
      }).set("ai", (target) => {
        return get.damageEffect(target, _status.event.player, _status.event.player, "fire");
      }).forResult();
      if (result2.bool) {
        const target = result2.targets[0];
        player.line(target, "fire");
        target.damage("fire");
      }
    },
    async content6(event, trigger, player) {
      const result = await player.chooseTarget("\u662F\u5426\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u6838\u6253\u51FB\uFF1F", "\u4F60\u5BF9\u8BE5\u89D2\u8272\u9020\u62102\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u7FFB\u9762\uFF0C\u5F03\u7F6E\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\u548C\u56DB\u5F20\u624B\u724C\u3002", lib.filter.notMe).set("ai", (target2) => {
        const att = get.attitude(_status.event.player, target2);
        return target2.isTurnedOver() ? -6 * att * Math.sqrt(2 + target2.countCards("he")) : -att * Math.sqrt(2 + target2.countCards("he"));
      }).forResult();
      if (!result.bool) {
        event.finish();
        return;
      }
      const target = result.targets[0];
      player.line(target, "thunder");
      target.damage("thunder", 2);
      target.turnOver();
      const eNum = target.countCards("e");
      if (eNum > 0) {
        await target.chooseToDiscard("e", true, eNum);
      }
      const hNum = target.countCards("h");
      if (hNum > 0) {
        await target.chooseToDiscard("h", true, Math.min(4, hNum));
      }
    },
    ai: {
      sortCardByNum: true,
      order: 13,
      result: {
        player: 1
      }
    },
    subSkill: {
      extra: {
        charlotte: true,
        mod: {
          targetInRange: () => true,
          cardUsable: () => Infinity
        },
        trigger: { player: "useCard2" },
        forced: true,
        onremove: true,
        async content(event, trigger, player) {
          const num = player.countMark("iriya_haozhi_extra");
          player.removeSkill("iriya_haozhi_extra");
          const card = trigger.card;
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card;
            if (stat[card.name] && stat[card.name] > 0) {
              stat[card.name]--;
            }
          }
          const info = get.info(card);
          if (info.allowMultiple == false) {
            event.finish();
            return;
          }
          if (!trigger.targets || info.multitarget) {
            return;
          }
          if (!game.hasPlayer((current) => !trigger.targets.includes(current) && lib.filter.targetEnabled2(card, player, current))) {
            return;
          }
          const prompt2 = "\u4E3A" + get.translation(card) + "\u589E\u52A0" + (num > 1 ? "\u81F3\u591A" : "") + get.cnNumber(num) + "\u4E2A\u76EE\u6807";
          const result = await player.chooseTarget(get.prompt("iriya_haozhi_extra"), [1, num], (card2, player2, target) => {
            return !_status.event.targets.includes(target) && lib.filter.targetEnabled2(_status.event.card, player2, target);
          }).set("prompt2", prompt2).set("ai", (target) => {
            return get.effect(target, trigger.card, _status.event.player, _status.event.player);
          }).set("card", trigger.card).set("targets", trigger.targets).forResult();
          if (result.bool) {
            if (!event.isMine() && !event.isOnline()) {
              game.delayx();
            }
            player.logSkill("iriya_haozhi_extra", result.targets);
            trigger.targets.addArray(result.targets);
          }
        },
        intro: {
          content: "\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF0C\u4E14\u53EF\u4EE5\u589E\u52A0#\u4E2A\u76EE\u6807"
        }
      },
      temp: {
        ai: { sortCardByNum: true },
        charlotte: true
      }
    }
  },
  //藏里见
  satomi_luodao: {
    trigger: { player: "useCardToPlayered" },
    logTarget: "target",
    filter(event, player) {
      return event.card.name == "sha" && event.target.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const target = trigger.target;
      target.showHandcards(get.translation(player) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u843D\u5200\u3011");
      if (target.hasCard((card) => get.name(card, target) == "shan", "h")) {
        await player.discardPlayerCard(target, true, "h", "visible").set("filterButton", (button) => get.name(button.link) == "shan");
      } else if (player.countCards("he") > 0) {
        await player.chooseToDiscard("he", true);
      }
    }
  },
  satomi_daohai: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.hasHistory("lose", function(evt) {
        return evt.type == "discard" && evt.cards2.length > 0;
      }) && player.hasUseTarget({ name: "wugu" });
    },
    check(event, player) {
      return player.getUseValue({ name: "wugu" }) + player.getUseValue({ name: "lebu" }) > 0;
    },
    async content(event, trigger, player) {
      const wuguResult = await player.chooseUseTarget("wugu", true).forResult();
      if (!wuguResult.bool) {
        return;
      }
      const gainedCards = [];
      player.getHistory("gain", function(evt) {
        if (evt.getParent().name == "wugu" && evt.getParent(4) == event) {
          gainedCards.addArray(evt.cards);
        }
      });
      const cards = gainedCards.filter((card) => {
        return player.getCards("h").includes(card) && game.checkMod(card, player, "unchanged", "cardEnabled2", player);
      });
      if (!cards.length) {
        return;
      }
      const result = await player.chooseCardTarget({
        prompt: "\u662F\u5426\u5C06\u5F97\u5230\u7684\u724C\u5F53\u505A\u3010\u4E50\u4E0D\u601D\u8700\u3011\u4F7F\u7528\uFF1F",
        filterCard(card) {
          return _status.event.cards.includes(card);
        },
        cards,
        filterTarget(card, player2, target) {
          card = get.autoViewAs({ name: "lebu" }, ui.selected.cards);
          return player2.canUse(card, target);
        },
        ai1: () => 1,
        ai2(target) {
          let player2 = _status.event.player, card = get.autoViewAs({ name: "lebu" }, ui.selected.cards);
          return get.effect(target, { name: "lebu" }, player2, player2);
        }
      }).forResult();
      if (result.bool) {
        player.useCard({ name: "lebu" }, result.cards, result.targets[0]);
      }
    }
  },
  //苍井绘梨花
  erika_shisong: {
    trigger: { player: "useCard" },
    forced: true,
    charlotte: true,
    filter(event, player) {
      if (player != _status.currentPhase) {
        return false;
      }
      let index = player.getHistory("useCard").indexOf(event), history = player.actionHistory;
      for (let i = history.length - 2; i >= 0; i--) {
        if (history[i].isMe) {
          let evt = history[i].useCard[index];
          return evt && get.type2(evt.card) == get.type(event.card);
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.hujia;
      }
    }
  },
  erika_yousheng: {
    init: (player) => {
      player.addSkill("erika_yousheng_mamori");
    },
    dutySkill: true,
    group: ["erika_yousheng_achieve", "erika_yousheng_fail"],
    trigger: { global: "useCardToTarget" },
    filter(event, player) {
      return player.getStorage("erika_yousheng").includes(event.target) && (event.card.name == "sha" || get.type2(event.card, false) == "trick" && get.tag(event.card, "damage") > 0) && player.countMark("erika_yousheng_ruka") + 1 <= player.countCards("he");
    },
    intro: {
      content: "\u5DF2\u4FDD\u62A4$"
    },
    async cost(event, trigger, player) {
      const num = player.countMark("erika_yousheng_ruka") + 1;
      event.result = await player.chooseToDiscard("he", num, get.prompt(event.skill, trigger.target), "\u5F03\u7F6E" + num + "\u5F20\u724C\uFF0C\u5E76\u8F6C\u79FB" + get.translation(trigger.card), "chooseonly").forResult();
    },
    async content(event, trigger, player) {
      await player.discard(event.cards);
      let ruka = trigger.target, evt = trigger.getParent();
      evt.targets.remove(ruka);
      evt.triggeredTargets2.remove(ruka);
      evt.targets.push(player);
      evt.triggeredTargets2.push(player);
      player.addTempSkill("erika_yousheng_ruka");
      let str = "erika_yousheng_" + player.playerid;
      if (!evt[str]) {
        evt[str] = [];
      }
      evt[str].add(ruka);
    },
    subSkill: {
      achieve: {
        trigger: { player: "changeHujiaAfter" },
        forced: true,
        skillAnimation: "legend",
        animationColor: "water",
        filter(event, player) {
          return player.storage.erika_yousheng && event.num < 0 && !player.hujia;
        },
        async content(event, trigger, player) {
          player.awakenSkill("erika_yousheng");
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          const list = [player];
          list.addArray(player.storage.erika_yousheng);
          list.sortBySeat();
          const alive = list.filter((current) => current.isAlive());
          player.line(alive, "green");
          await game.asyncDraw(alive, 3);
          await game.delayx();
        }
      },
      fail: {
        trigger: { global: "damageEnd" },
        forced: true,
        filter(event, player) {
          return player.getStorage("erika_yousheng").includes(event.player) && event.card && (event.card.name == "sha" || get.type2(event.card, false) == "trick" && get.tag(event.card, "damage") > 0);
        },
        async content(event, trigger, player) {
          player.awakenSkill("erika_yousheng");
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          let num = player.hujia;
          if (num > 0) {
            player.changeHujia(-num);
            await player.chooseToDiscard(num, true, "he");
          }
        }
      },
      mamori: {
        trigger: { global: "roundStart" },
        skillAnimation: true,
        animationColor: "wood",
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget(get.prompt("erika_yousheng"), [1, 2], lib.filter.notMe, "\u9009\u62E9\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u51CF2\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F973\u70B9\u62A4\u7532\u3002").set("ai", (ruka) => {
            return -1;
          }).forResult();
        },
        async content(event, trigger, player) {
          player.awakenSkill(event.name);
          player.markAuto("erika_yousheng", event.targets);
          await player.loseMaxHp(2);
          await player.changeHujia(3);
        }
      },
      ruka: {
        trigger: { global: "useCardAfter" },
        charlotte: true,
        filter(event, player) {
          return event["erika_yousheng_" + player.playerid] && event.cards.filterInD().length > 0;
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget("\u662F\u5426\u4EE4\u4E00\u540D\u539F\u76EE\u6807\u89D2\u8272\u83B7\u5F97" + get.translation(trigger.cards.filterInD()) + "\uFF1F", function(card, player2, target) {
            return _status.event.targets.includes(target);
          }).set("targets", trigger["erika_yousheng_" + player.playerid]).forResult();
        },
        async content(event, trigger, player) {
          const ruka = event.targets[0];
          player.line(ruka, "green");
          ruka.gain(trigger.cards.filterInD(), "gain2");
        }
      }
    }
  },
  //李映夏
  liyingxia_sanli: {
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      if (event.player == player || event.player != _status.currentPhase) {
        return false;
      }
      let index = event.player.getHistory("useCard", function(evt) {
        return evt.targets.includes(player);
      }).indexOf(event.getParent());
      if (index == 2) {
        return event.player.isIn() && player.countCards("he") > 0;
      }
      return index < 2 && index > -1;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const index = trigger.player.getHistory("useCard", (evt) => evt.targets.includes(player)).indexOf(trigger.getParent());
      if (index == 2) {
        const result = await player.chooseCard("he", true, "\u4E09\u793C\uFF1A\u4EA4\u7ED9" + get.translation(trigger.player) + "\u4E00\u5F20\u724C").forResult();
        if (result.bool) {
          await player.give(result.cards, trigger.player);
        }
      } else {
        await player.draw();
      }
    }
  },
  liyingxia_zhenjun: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.group == "key";
    },
    async cost(event, trigger, player) {
      const num = player.getHistory("useCard", function(evt) {
        return evt.card.name == "sha" || get.type(evt.card) == "trick" && get.tag(evt.card, "damage") > 0;
      }).length + 1;
      event.result = await player.chooseTarget(get.prompt(event.skill), [1, num], "\u4EE4\u81F3\u591A" + get.cnNumber(num) + "\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C").set("ai", (serafu) => get.attitude(_status.event.player, serafu)).forResult();
    },
    groupSkill: "key",
    async content(event, trigger, player) {
      const { targets } = event;
      targets.sortBySeat();
      await game.asyncDraw(targets);
      for (const i of targets) {
        i.addTempSkill("liyingxia_zhenjun_enhance", {
          player: player == i ? "phaseJieshuBegin" : "phaseAfter"
        });
      }
      await game.delayx();
    },
    subSkill: {
      enhance: {
        trigger: { source: "damageBegin1" },
        forced: true,
        charlotte: true,
        mark: true,
        filter: (event, player) => player == _status.currentPhase,
        intro: { content: "\u4E0B\u56DE\u5408\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1" },
        async content(event, trigger, player) {
          trigger.num++;
          player.removeSkill(event.name);
        }
      }
    }
  },
  liyingxia_wumai: {
    trigger: { global: "roundStart" },
    filter(event, player) {
      return player.group == "shu" && (player.getStorage("liyingxia_wumai").length < 4 || game.hasPlayer((current) => current.isDamaged()));
    },
    async cost(event, trigger, player) {
      let list = lib.skill.liyingxia_wumai.derivation.slice(0);
      list.removeArray(player.getStorage("liyingxia_wumai"));
      if (list.length) {
        const result = await player.chooseControl(list, "cancel2").set("prompt", get.prompt(event.skill)).set("prompt2", "\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\u76F4\u5230\u672C\u8F6E\u7ED3\u675F").forResult();
        if (result.control !== "cancel2") {
          event.result = {
            bool: true,
            cost_data: {
              type: "addSkill",
              skill: result.control
            }
          };
        }
      } else {
        const num = Math.min(
          3,
          game.countPlayer((current) => current.isDamaged())
        );
        const result = await player.chooseBool(get.prompt(event.skill) + "\uFF08\u53EF\u6478" + get.cnNumber(num) + "\u5F20\u724C\uFF09").forResult();
        if (result.bool) {
          event.result = {
            bool: true,
            cost_data: {
              type: "drawCards",
              num
            }
          };
        }
      }
    },
    groupSkill: "shu",
    async content(event, trigger, player) {
      const result = event.cost_data;
      if (result.type === "addSkill") {
        player.markAuto("liyingxia_wumai", [result.skill]);
        player.addTempSkills(result.skill, "roundStart");
      } else if (result.type === "drawCards") {
        player.draw(result.num);
      }
    },
    derivation: ["bazhen", "rejizhi", "reguanxing", "youlong"]
  },
  //雾岛佳乃
  kano_liezhen: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.getHistory("useCard").length > 0;
    },
    frequent: true,
    async cost(event, trigger, player) {
      let history = player.getHistory("useCard");
      if (history.length > 1) {
        let type = get.type2(history[0].card, false);
        for (let i = 1; i < history.length; i++) {
          if (get.type2(history[i].card, false) != type) {
            const result = await player.chooseButton(["\u5217\u9635\uFF1A\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u79CD\u724C\uFF1F", [["kano_paibingbuzhen"].concat(get.zhinangs()), "vcard"]]).set("filterButton", (button) => {
              return _status.event.player.hasUseTarget({
                name: button.link[2],
                isCard: true
              });
            }).set("ai", (button) => {
              return _status.event.player.getUseValue({
                name: button.link[2],
                isCard: true
              });
            }).forResult();
            if (result.bool) {
              event.result = {
                bool: true,
                cost_data: {
                  links: result.links
                }
              };
            }
            return;
          }
        }
      }
      let str = _status.renku.length ? "\u83B7\u5F97\u4EC1\u5E93\u4E2D\u7684\u6240\u6709\u724C" : "\u6478\u4E24\u5F20\u724C";
      event.result = await player.chooseBool(get.prompt(event.skill), str).set("frequentSkill", event.skill).forResult();
    },
    async content(event, trigger, player) {
      const result = event.cost_data;
      if (!result || !result.links.length) {
        if (_status.renku.length) {
          const cards = _status.renku.slice(0);
          await player.gain(cards, "gain2", "fromRenku");
        } else {
          player.draw(2);
        }
      } else {
        player.chooseUseTarget(result.links[0][2], true);
      }
    },
    init(player) {
      player.storage.renku = true;
    }
  },
  kano_poyu: {
    trigger: { target: "useCardToTargeted" },
    charlotte: true,
    filter(event, player) {
      return _status.renku.length > 0 && (event.card.name == "sha" || get.type(event.card) == "trick" && get.tag(event.card, "damage") > 0);
    },
    check(trigger, player) {
      return get.effect(player, trigger.card, trigger.player, player) < 0;
    },
    async content(event, trigger, player) {
      const judgeResult = await player.judge().forResult();
      const bool = (() => {
        const type = get.type2(judgeResult.card.name);
        for (const i of _status.renku) {
          if (get.suit(i) == judgeResult.suit || get.type2(i) == type) {
            return true;
          }
        }
        return false;
      })();
      if (!bool) {
        return;
      }
      const result = await player.chooseButton(["\u662F\u5426\u79FB\u53BB\u4E00\u5F20\u724C\uFF0C\u4EE4" + get.translation(trigger.card) + "\u5BF9\u4F60\u65E0\u6548\uFF1F", _status.renku]).set("types", [judgeResult.suit, get.type2(judgeResult.card.name)]).set("filterButton", (button) => {
        const types = _status.event.types;
        return get.suit(button.link, false) == types[0] || get.type2(button.link, false) == types[1];
      }).set("ai", () => 1).forResult();
      if (result.bool) {
        const card = result.links[0];
        player.$throw(card, 1e3);
        game.cardsDiscard(card).fromRenku = true;
        game.log(player, "\u5C06", card, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
        trigger.excluded.add(player);
        game.updateRenku();
      }
    },
    init(player) {
      player.storage.renku = true;
    }
  },
  //藤川米亚
  mia_shihui: {
    trigger: { player: "phaseDrawBegin1" },
    forced: true,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      let num = 0;
      const all = player.getAllHistory();
      if (all.length > 1) {
        for (let i = all.length - 2; i >= 0; i--) {
          if (all[i].isMe) {
            for (const evt of all[i].lose) {
              if (evt.type == "discard") {
                num += evt.cards2.length;
              }
            }
            break;
          }
        }
      }
      await player.draw(1 + num);
    },
    group: "mia_shihui_recover",
    subSkill: {
      recover: {
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        filter(event, player) {
          return player.isDamaged() || player.countCards("he") > 0;
        },
        async content(event, trigger, player) {
          await player.chooseToDiscard("he", true);
          await player.recover();
        }
      }
    }
  },
  mia_qianmeng: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    dutySkill: true,
    derivation: "mia_fengfa",
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      await player.draw();
      if (player.countCards("he") > 0) {
        const result = await player.chooseCard("he", true, "\u6F5C\u68A6\uFF1A\u9009\u62E9\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u4E2D").forResult();
        if (result.bool) {
          const card = result.cards[0];
          player.storage.mia_qianmeng = card;
          player.$throw(card, 1e3);
          const next = player.lose(card, ui.cardPile);
          next.insert_index = () => ui.cardPile.childNodes[Math.ceil(ui.cardPile.childNodes.length / 2)];
          await next;
        }
      }
      await game.delayx();
    },
    onremove: true,
    group: ["mia_qianmeng_achieve", "mia_qianmeng_fail"],
    subSkill: {
      achieve: {
        trigger: {
          global: ["gainAfter", "loseAsyncAfter"]
        },
        forced: true,
        filter(event, player) {
          let card = player.storage.mia_qianmeng;
          if (event.name == "gain") {
            let source = event.player, cards = event.getg(source);
            return cards.includes(card) && source.getCards("hejsx").includes(card);
          } else {
            if (event.type != "gain") {
              return false;
            }
            let owner = get.owner(card);
            return owner && event.getg(owner).includes(card);
          }
        },
        skillAnimation: true,
        animationColor: "key",
        async content(event, trigger, player) {
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          player.awakenSkill("mia_qianmeng");
          const card = player.storage.mia_qianmeng;
          const owner = get.owner(card);
          if (owner && owner != player) {
            await owner.give(card, player);
          }
          if (player.hp < player.maxHp) {
            await player.recover(player.maxHp - player.hp);
          }
          player.changeSkills(["mia_fengfa"], ["mia_shihui"]);
        }
      },
      fail: {
        trigger: { player: "die" },
        forceDie: true,
        filter(event, player) {
          return get.itemtype(player.storage.mia_qianmeng) == "card";
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget(get.prompt("mia_qianmeng"), "\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u724C\u5806\u4E2D\u6240\u6709\u70B9\u6570\u4E3A" + player.storage.mia_qianmeng.number + "\u7684\u724C", lib.filter.notMe).forResult();
        },
        async content(event, trigger, player) {
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          player.awakenSkill("mia_qianmeng");
          let target = event.targets[0];
          let num = player.storage.mia_qianmeng.number, suit = player.storage.mia_qianmeng.suit, cards = [];
          for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
            let card = ui.cardPile.childNodes[i];
            if (card.number == num && card.suit == suit) {
              cards.push(card);
            }
          }
          if (cards.length) {
            await target.gain({ cards, animate: "gain2" });
          }
        }
      }
    }
  },
  mia_fengfa: {
    trigger: { player: "phaseDrawBegin2" },
    forced: true,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      let num = 0;
      const all = player.getAllHistory();
      if (all.length > 1) {
        for (let i = all.length - 2; i >= 0; i--) {
          if (all[i].isMe) {
            num += all[i].useCard.length;
            break;
          }
        }
      }
      trigger.num += num;
    }
  },
  //一之濑琴美
  kotomi_qinji: {
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasUseTarget("wanjian");
    },
    //chooseUseTarget也不好改 先放着
    direct: true,
    async content(event, trigger, player) {
      player.addTempSkill("kotomi_qinji2");
      const next = player.chooseUseTarget({ name: "wanjian", isCard: true }, get.prompt("kotomi_qinji"), "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u4E07\u7BAD\u9F50\u53D1\u3011");
      next.logSkill = "kotomi_qinji";
      await next;
    }
  },
  kotomi_qinji2: {
    trigger: { source: "damageBefore" },
    forced: true,
    popup: false,
    filter(event, player) {
      return event.getParent().skill == "kotomi_qinji";
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await trigger.player.loseHp(trigger.num);
    }
  },
  kotomi_chuanxiang: {
    global: "kotomi_chuanxiang2"
  },
  kotomi_chuanxiang2: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return !player.hasSkill("kotomi_chuanxiang") && player.countCards("e", lib.skill.kotomi_chuanxiang2.filterCard) > 0;
    },
    filterCard(card, player) {
      if (!player) {
        player = _status.event.player;
      }
      return game.hasPlayer((current) => {
        return current != player && current.canEquip(card);
      });
    },
    position: "e",
    filterTarget(card, player, target) {
      return target != player && target.canEquip(ui.selected.cards[0]);
    },
    chessForceAll: true,
    check(card) {
      if (get.value(card) <= 0) {
        return 10;
      }
      let player = _status.event.player;
      if (game.hasPlayer((current) => {
        return current.hasSkill("kotomi_chuanxiang") && get.attitude(player, current) > 0;
      })) {
        let subtype = get.subtype(card, false);
        if (player.countCards("hs", (cardx) => {
          return get.type(cardx) == "equip" && get.subtype(cardx, false) == subtype && player.canUse(cardx, player) && get.effect(player, cardx, player, player) > 0;
        })) {
          return 8;
        }
        return 7 / Math.max(1, get.value(card));
      }
      return 0;
    },
    promptfunc() {
      let players = game.filterPlayer((current) => {
        return current.hasSkill("kotomi_chuanxiang");
      });
      return "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u4F20\u7ED9\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4EE4" + get.translation(players) + "\u6478\u4E00\u5F20\u724C\u3002\u82E5\u4F20\u7ED9\u8BE5\u89D2\u8272\uFF0C\u5219\u5176\u6539\u4E3A\u6478\u4E24\u5F20\u724C\u3002";
    },
    prepare: "give",
    discard: false,
    lose: false,
    async content(event, trigger, player) {
      const { target, cards } = event;
      await target.equip(cards[0]);
      const list = game.filterPlayer((current) => current.hasSkill("kotomi_chuanxiang"));
      await game.asyncDraw(list, (targetx) => targetx == target ? 2 : 1);
      await game.delayx();
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          let card = ui.selected.cards[0];
          if (!card) {
            return 0;
          }
          let eff = get.effect(target, card, player, target);
          if (target.hasSkill("kotomi_chuanxiang")) {
            eff++;
          }
          return eff;
        }
      }
    }
  },
  //井上晶
  asara_shelu: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he") > 0 && game.hasPlayer((current) => {
        return current != player && current.countCards("h") > 0;
      });
    },
    filterCard: true,
    position: "he",
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0;
    },
    check(card) {
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const { target, cards } = event;
      if (!target.countCards("h")) {
        return;
      }
      const chooseResult = await player.choosePlayerCard(target, "h", true).forResult();
      player.showCards(chooseResult.cards);
      const cards2 = chooseResult.cards;
      target.$give(cards2, player, false);
      target.loseToSpecial(cards2, "asara_yingwei", player).visible = true;
      const card1 = cards[0], card2 = cards2[0];
      if (card1.suit == card2.suit) {
        await player.draw(2);
      }
      if (card1.number == card2.number) {
        await player.recover();
      }
    },
    ai: {
      order: 6,
      result: {
        target: -1
      }
    }
  },
  asara_yingwei: {
    trigger: { player: "yingbian" },
    forced: true,
    filter: (event, player) => event.card.isCard && player.hasHistory("lose", (evt) => evt.getParent() == event && Object.values(evt.gaintag_map).some((value) => value.includes("asara_yingwei"))),
    async content(event, trigger, player) {
      trigger.forceYingbian = true;
    },
    ai: {
      combo: "asara_shelu"
    }
  },
  //国崎往人
  yukito_kongwu: {
    enable: "phaseUse",
    usable: 1,
    content: [
      async (event, trigger, player) => {
        if (_status.connectMode) {
          event.time = lib.configOL.choose_timeout;
        }
        event.videoId = lib.status.videoId++;
        if (player.isUnderControl()) {
          game.swapPlayerAuto(player);
        }
        const switchToAuto = () => {
          game.pause();
          game.countChoose();
          setTimeout(() => {
            _status.imchoosing = false;
            event._result = {
              bool: true,
              score: get.rand(1, 5)
            };
            if (event.dialog) event.dialog.close();
            if (event.control) event.control.close();
            game.resume();
          }, 5e3);
        };
        const createDialog = (player2, id) => {
          if (_status.connectMode) lib.configOL.choose_timeout = "30";
          if (player2 == game.me) return;
          const str = get.translation(player2) + "\u6B63\u5728\u8868\u6F14\u300A\u5C0F\u7A7A\u98DE\u5929\u300B...<br>";
          ui.create.dialog(str).videoId = id;
        };
        const chooseButton = () => {
          lib.skill.yufeng.$playFlappyBird(5, "\u5C0F\u7A7A\u98DE\u5929");
        };
        game.broadcastAll(createDialog, player, event.videoId);
        if (event.isMine()) {
          chooseButton();
        } else if (event.isOnline()) {
          event.player.send(chooseButton);
          event.player.wait();
          game.pause();
        } else {
          switchToAuto();
        }
      },
      async (event, trigger, player) => {
        game.broadcastAll(
          (id, time) => {
            if (_status.connectMode) lib.configOL.choose_timeout = time;
            const dialog = get.idDialog(id);
            if (dialog) dialog.close();
          },
          event.videoId,
          event.time
        );
        const result = event.result || event._result;
        game.log(player, "\u83B7\u5F97\u4E86", "#g" + result.score + "\u5206");
        if (!result.score) {
          player.chooseToDiscard(2, true, "he");
          return;
        }
        const list = [];
        const list2 = [];
        for (let i = 0; i < 5; i++) {
          if (lib.skill.yukito_kongwu.moves[i].filter(player, true)) {
            list.push(i);
          } else {
            list2.push(i);
          }
        }
        const chosenList = list.length >= result.score ? list.randomGets(result.score) : list.concat(list2.randomGets(result.score - list.length));
        chosenList.sort();
        const next = player.chooseButton(["\u63A7\u7269\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879", [chosenList.map((i) => [i, lib.skill.yukito_kongwu.moves[i].prompt]), "textbutton"]]);
        next.set("forced", true);
        next.set("filterButton", (button) => {
          return lib.skill.yukito_kongwu.moves[button.link].filter(_status.event.player);
        });
        next.set("ai", (button) => {
          return lib.skill.yukito_kongwu.moves[button.link].filter(_status.event.player, true) ? 1 + Math.random() : Math.random();
        });
        const chooseResult = await next.forResult();
        const num = chooseResult.links[0];
        let branchResult;
        switch (num) {
          case 4:
            player.moveCard(true);
            event.finish();
            return;
          case 0:
            branchResult = await player.chooseTarget(true, "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E24\u5F20\u724C").set("ai", (target) => {
              let att = get.attitude(_status.event.player, target) / Math.sqrt(1 + target.countCards("h"));
              if (target.hasSkillTag("nogain")) att /= 10;
              return att;
            }).forResult();
            if (branchResult.bool) {
              const target = branchResult.targets[0];
              player.line(target, "green");
              target.draw(2);
            }
            break;
          case 1:
            branchResult = await player.chooseTarget(true, "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3").set("ai", (target) => {
              return get.damageEffect(target, _status.event.player, _status.event.player);
            }).forResult();
            if (branchResult.bool) {
              const target = branchResult.targets[0];
              player.line(target, "green");
              target.damage();
            }
            break;
          case 2:
            branchResult = await player.chooseTarget(true, "\u4EE4\u4E00\u540D\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B", (card, player2, target) => {
              return target.isDamaged();
            }).set("ai", (target) => {
              return get.recoverEffect(target, _status.event.player, _status.event.player);
            }).forResult();
            if (branchResult.bool) {
              const target = branchResult.targets[0];
              player.line(target, "green");
              target.recover();
            }
            break;
          case 3:
            branchResult = await player.chooseTarget(true, "\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E24\u5F20\u724C", (card, player2, target) => {
              return target.countDiscardableCards(player2, "hej") > 0;
            }).set("ai", (target) => {
              return -get.attitude(_status.event.player, target);
            }).forResult();
            if (branchResult.bool) {
              const target = branchResult.targets[0];
              player.line(target, "green");
              player.discardPlayerCard(target, "hej", true, 2);
            }
            break;
        }
      }
    ],
    moves: [
      {
        prompt: "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E24\u5F20\u724C",
        filter: () => true
      },
      {
        prompt: "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3",
        filter(player, ai2) {
          if (!ai2) {
            return true;
          }
          return game.hasPlayer((current) => {
            return get.damageEffect(current, player, player) > 0;
          });
        }
      },
      {
        prompt: "\u4EE4\u4E00\u540D\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B",
        filter(player, ai2) {
          return game.hasPlayer((current) => {
            if (current.isDamaged()) {
              return !ai2 || get.recoverEffect(current, player, player) > 0;
            }
          });
        }
      },
      {
        prompt: "\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E24\u5F20\u724C",
        filter(player, ai2) {
          return game.hasPlayer(function(current) {
            return current.countDiscardableCards(player, "hej", function(card) {
              if (!ai2) {
                return true;
              }
              return get.buttonValue({
                link: card
              }) * get.attitude(player, current) > 0;
            }) >= (ai2 ? 1 : Math.min(2, current.countDiscardableCards(player, "hej")));
          });
        }
      },
      {
        prompt: "\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C",
        filter(player, ai2) {
          return player.canMoveCard(ai2);
        }
      }
    ],
    ai: {
      order: 10,
      result: { player: 1 },
      threaten: 3.2
    }
  },
  yukito_yaxiang: {
    forceunique: true,
    enable: "chooseToUse",
    limited: true,
    filter(event, player) {
      return event.type == "dying" && (player.name1 == "key_yukito" || player.name2 == "key_yukito");
    },
    filterTarget(card, player, target) {
      return target == _status.event.dying;
    },
    selectTarget: -1,
    skillAnimation: true,
    animationColor: "key",
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.awakenSkill(event.name);
      await player.reinitCharacter("key_yukito", "key_crow", false);
      if (target.hp < 3) {
        await target.recover(3 - target.hp);
      }
      const cards = target.getCards("j");
      if (cards.length) {
        await target.discard(cards);
      }
      await target.addSkills("misuzu_zhongyuan");
    },
    derivation: "misuzu_zhongyuan",
    ai: {
      save: true,
      order: 4,
      result: {
        target(player, target) {
          if (get.attitude(player, target) < 4) {
            return false;
          }
          if (player.countCards("h", (card) => {
            let mod2 = game.checkMod(card, player, "unchanged", "cardEnabled2", player);
            if (mod2 != "unchanged") {
              return mod2;
            }
            let mod = game.checkMod(card, player, target, "unchanged", "cardSavable", player);
            if (mod != "unchanged") {
              return mod;
            }
            let savable = get.info(card).savable;
            if (typeof savable == "function") {
              savable = savable(card, player, target);
            }
            return savable;
          }) >= 1 - target.hp) {
            return false;
          }
          if (target == player || target == get.zhu(player)) {
            return true;
          }
          return !player.hasUnknown();
        }
      }
    }
  },
  misuzu_zhongyuan: {
    trigger: { player: "judge" },
    limited: true,
    skillAnimation: true,
    animationColor: "key",
    logTarget: "player",
    async cost(event, trigger, player) {
      const str = "\u4F60\u7684" + (trigger.judgestr || "") + "\u5224\u5B9A\u4E3A" + get.translation(trigger.player.judging[0]) + "\uFF0C\u662F\u5426\u53D1\u52A8\u3010\u7EC8\u613F\u3011\u4FEE\u6539\u5224\u5B9A\u7ED3\u679C\uFF1F";
      if (player.isUnderControl()) {
        game.swapPlayerAuto(player);
      }
      const chooseButton = (player2, str2) => {
        return new Promise((resolve) => {
          const evt = _status.event;
          const p = player2 || evt.player;
          if (!evt._result) {
            evt._result = {};
          }
          const dialog = ui.create.dialog(str2, "forcebutton", "hidden");
          evt.dialog = dialog;
          dialog.addText("\u82B1\u8272");
          const table = document.createElement("div");
          table.classList.add("add-setting");
          table.style.margin = "0";
          table.style.width = "100%";
          table.style.position = "relative";
          const listi = ["spade", "heart", "club", "diamond"];
          let resolved = false;
          for (const suit of listi) {
            const td = ui.create.div(".shadowed.reduce_radius.pointerdiv.tdnode");
            td.link = suit;
            table.appendChild(td);
            td.innerHTML = "<span>" + get.translation(suit) + "</span>";
            td.addEventListener(lib.config.touchscreen ? "touchend" : "click", function() {
              if (_status.dragged || _status.justdragged) {
                return;
              }
              _status.tempNoButton = true;
              setTimeout(() => {
                _status.tempNoButton = false;
              }, 500);
              const link = this.link;
              const current = this.parentNode.querySelector(".bluebg");
              if (current) {
                current.classList.remove("bluebg");
              }
              this.classList.add("bluebg");
              evt._result.suit = link;
            });
          }
          dialog.content.appendChild(table);
          dialog.addText("\u70B9\u6570");
          const table2 = document.createElement("div");
          table2.classList.add("add-setting");
          table2.style.margin = "0";
          table2.style.width = "100%";
          table2.style.position = "relative";
          for (let i = 1; i < 14; i++) {
            const td = ui.create.div(".shadowed.reduce_radius.pointerdiv.tdnode");
            td.link = i;
            table2.appendChild(td);
            td.innerHTML = "<span>" + get.strNumber(i) + "</span>";
            td.addEventListener(lib.config.touchscreen ? "touchend" : "click", function() {
              if (_status.dragged || _status.justdragged) {
                return;
              }
              _status.tempNoButton = true;
              setTimeout(() => {
                _status.tempNoButton = false;
              }, 500);
              const link = this.link;
              const current = this.parentNode.querySelector(".bluebg");
              if (current) {
                current.classList.remove("bluebg");
              }
              this.classList.add("bluebg");
              evt._result.number = link;
            });
          }
          dialog.content.appendChild(table2);
          dialog.add("\u3000\u3000");
          evt.dialog.open();
          evt.switchToAuto = function() {
            if (resolved) {
              return;
            }
            resolved = true;
            evt.dialog.close();
            evt.control.close();
            _status.imchoosing = false;
            resolve({ bool: false });
          };
          evt.control = ui.create.control("ok", "cancel2", function(link) {
            if (resolved) {
              return;
            }
            const result = evt._result;
            if (link != "cancel2") {
              if (!result.number || !result.suit) {
                return;
              }
              result.bool = true;
            } else {
              result.bool = false;
            }
            resolved = true;
            evt.dialog.close();
            evt.control.close();
            _status.imchoosing = false;
            resolve(result);
          });
          for (const button of evt.dialog.buttons) {
            button.classList.add("selectable");
          }
        });
      };
      let map;
      if (event.isMine()) {
        map = await chooseButton(player, str);
      } else if (event.isOnline()) {
        event.player.send(chooseButton, event.player, str);
        map = await new Promise((resolve) => {
          event.player.wait();
          const origResume = game.resume.bind(game);
          let resolved = false;
          game.resume = function() {
            if (resolved) {
              return;
            }
            resolved = true;
            game.resume = origResume;
            origResume();
            resolve(event._result || { bool: false });
          };
          game.pause();
          game.countChoose();
        });
      } else {
        _status.imchoosing = false;
        map = { bool: false };
      }
      if (map.bool) {
        event.result = {
          bool: true,
          cost_data: map
        };
      }
    },
    async content(event, trigger, player) {
      let map = event.cost_data;
      player.awakenSkill(event.name);
      game.log(player, "\u5C06\u5224\u5B9A\u7ED3\u679C\u4FEE\u6539\u4E3A\u4E86", "#g" + get.translation(map.suit + 2) + get.strNumber(map.number));
      trigger.fixedResult = {
        suit: map.suit,
        color: get.color({ suit: map.suit }),
        number: map.number
      };
      player.popup(get.translation(map.suit + 2) + get.strNumber(map.number), "thunder");
      event.getParent("arrangeTrigger").finish();
    }
  },
  //凤千早
  chihaya_liewu: {
    derivation: "chihaya_huairou",
    mod: {
      cardUsable(card) {
        if (card.name == "sha") {
          return Infinity;
        }
      },
      targetInRange(card) {
        if (card.name == "sha") {
          return true;
        }
      }
    },
    trigger: { player: "useCard2" },
    filter(event, player) {
      let card = event.card;
      let info = get.info(card);
      if (info.type != "trick" || info.allowMultiple == false) {
        return false;
      }
      if (event.targets && !info.multitarget) {
        if (game.hasPlayer((current) => {
          return !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
        })) {
          return true;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      let prompt2 = "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u4E00\u4E2A\u76EE\u6807";
      event.result = await player.chooseTarget(get.prompt(event.skill), function(card, player2, target) {
        player2 = _status.event.player;
        return !_status.event.targets.includes(target) && lib.filter.targetEnabled2(_status.event.card, player2, target);
      }).set("prompt2", prompt2).set("ai", (target) => {
        let trigger2 = _status.event.getTrigger();
        let player2 = _status.event.player;
        return get.effect(target, trigger2.card, player2, player2);
      }).set("card", trigger.card).set("targets", trigger.targets).forResult();
    },
    autodelay: true,
    async content(event, trigger, player) {
      trigger.targets.addArray(event.targets);
      game.log(event.targets, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
    },
    group: "chihaya_liewu2"
  },
  chihaya_liewu2: {
    trigger: { player: "disableEquipAfter" },
    forced: true,
    filter(event, player) {
      return !player.hasEnabledSlot() && !player._chihaya_liewu;
    },
    skillAnimation: true,
    animationColor: "orange",
    async content(event, trigger, player) {
      player._chihaya_liewu = true;
      await player.loseMaxHp(4);
      player.addSkills("chihaya_huairou");
    }
  },
  chihaya_huairou: {
    audio: 2,
    enable: "phaseUse",
    position: "he",
    filter: (event, player) => player.hasCard((card) => lib.skill.chihaya_huairou.filterCard(card, player), lib.skill.chihaya_huairou.position),
    filterCard: (card, player) => get.type(card) == "equip" && player.canRecast(card),
    check(card) {
      if (get.position(card) == "e") {
        return 0.5 - get.value(card, get.player());
      }
      if (!get.player().hasEquipableSlot(get.subtype(card))) {
        return 5;
      }
      return 3 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards } = event;
      await player.recast(cards);
    },
    discard: false,
    lose: false,
    delay: false,
    prompt: "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u5165\u5F03\u724C\u5806\u5E76\u6478\u4E00\u5F20\u724C",
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  chihaya_youfeng: {
    enable: "chooseToUse",
    zhuanhuanji: true,
    mark: true,
    intro: {
      content(storage, player) {
        return storage ? "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5E9F\u9664\u4F60\u7684\u4E00\u4E2A\u88C5\u5907\u680F\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u3002" : "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u3002";
      }
    },
    marktext: "\u262F",
    init(player) {
      player.storage.chihaya_youfeng = false;
    },
    hiddenCard(player, name) {
      if (player.storage.chihaya_youfeng && !player.hasEnabledSlot()) {
        return false;
      }
      if (player.hasSkill("chihaya_youfeng_" + (player.storage.chihaya_youfeng || false))) {
        return false;
      }
      let type = get.type(name);
      if (player.storage.chihaya_youfeng) {
        return type == "basic";
      }
      return type == "trick";
    },
    filter(event, player) {
      if (player.storage.chihaya_youfeng && !player.hasEnabledSlot()) {
        return false;
      }
      if (player.hasSkill("chihaya_youfeng_" + (player.storage.chihaya_youfeng || false))) {
        return false;
      }
      let type = player.storage.chihaya_youfeng ? "basic" : "trick";
      for (const name of lib.inpile) {
        if (get.type(name) != type) {
          continue;
        }
        if (event.filterCard({ name, isCard: true }, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const dialog = ui.create.dialog("\u6E38\u51E4", "hidden");
        const equips = [];
        if (player.storage.chihaya_youfeng) {
          for (let i = 1; i < 6; i++) {
            if (!player.hasEnabledSlot(i)) {
              continue;
            }
            equips.push([i, get.translation("equip" + i)]);
          }
          if (equips.length > 0) {
            dialog.add([equips, "tdnodes"]);
          }
        }
        const type = player.storage.chihaya_youfeng ? "basic" : "trick";
        const list = [];
        for (const name of lib.inpile) {
          if (get.type(name) != type) {
            continue;
          }
          if (event.filterCard({ name, isCard: true }, player, event)) {
            list.push([type, "", name]);
            if (name == "sha") {
              for (let j of lib.inpile_nature) {
                list.push([type, "", name, j]);
              }
            }
          }
        }
        dialog.add([list, "vcard"]);
        return dialog;
      },
      filter(button) {
        if (ui.selected.buttons.length && typeof button.link == typeof ui.selected.buttons[0].link) {
          return false;
        }
        return true;
      },
      select() {
        if (_status.event.player.storage.chihaya_youfeng) {
          return 2;
        }
        return 1;
      },
      check(button) {
        let player = _status.event.player;
        if (typeof button.link == "number") {
          if (!player.hasEmptySlot(button.link)) {
            let card2 = player.getEquip(button.link);
            if (card2) {
              let val = get.value(card2);
              if (val > 0) {
                return 0;
              }
              return 5 - val;
            }
          }
          switch (button.link) {
            case 3:
              return 4.5;
            case 4:
              return 4.4;
            case 5:
              return 4.3;
            case 2:
              return (3 - player.hp) * 1.5;
            case 1: {
              if (game.hasPlayer((current) => {
                return (get.realAttitude || get.attitude)(player, current) < 0 && get.distance(player, current) > 1;
              })) {
                return 0;
              }
              return 3.2;
            }
          }
        }
        let name = button.link[2];
        let evt = _status.event.getParent();
        if (get.type(name) == "basic") {
          if (name == "shan") {
            return 2;
          }
          if (evt.type == "dying") {
            if (get.attitude(player, evt.dying) < 2) {
              return false;
            }
            if (name == "jiu") {
              return 2.1;
            }
            return 1.9;
          }
          if (evt.type == "phase") {
            return player.getUseValue({
              name,
              nature: button.link[3],
              isCard: true
            });
          }
          return 1;
        }
        if (!["chuqibuyi", "shuiyanqijunx", "juedou", "nanman", "wanjian", "shunshou", "zhujinqiyuan"].includes(name)) {
          return 0;
        }
        let card = { name, isCard: true };
        if (["shunshou", "zhujinqiyuan"].includes(card.name)) {
          if (!game.hasPlayer((current) => {
            return get.attitude(player, current) != 0 && get.distance(player, current) <= 1 && player.canUse(card, current) && get.effect(current, card, player, player) > 0;
          })) {
            return 0;
          }
          return player.getUseValue(card) - 7;
        }
        return player.getUseValue(card) - 4;
      },
      backup(links, player) {
        if (links.length == 1) {
          return {
            filterCard() {
              return false;
            },
            selectCard: -1,
            viewAs: {
              name: links[0][2],
              nature: links[0][3],
              isCard: true
            },
            log: false,
            popname: true,
            async precontent(event, trigger, player2) {
              player2.logSkill("chihaya_youfeng");
              player2.gainMaxHp();
              player2.addTempSkill("chihaya_youfeng_" + (player2.storage.chihaya_youfeng || false), "roundStart");
              player2.changeZhuanhuanji("chihaya_youfeng");
            }
          };
        }
        if (typeof links[1] == "number") {
          links.reverse();
        }
        let equip = links[0];
        let name = links[1][2];
        let nature = links[1][3];
        return {
          filterCard() {
            return false;
          },
          selectCard: -1,
          equip,
          viewAs: {
            name,
            nature,
            isCard: true
          },
          popname: true,
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("chihaya_youfeng");
            player2.disableEquip(lib.skill.chihaya_youfeng_backup.equip);
            player2.addTempSkill("chihaya_youfeng_" + (player2.storage.chihaya_youfeng || false), "roundStart");
            player2.changeZhuanhuanji("chihaya_youfeng");
          }
        };
      },
      prompt(links, player) {
        if (links.length == 1) {
          return "\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u89C6\u4E3A\u4F7F\u7528" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]);
        }
        if (typeof links[1] == "number") {
          links.reverse();
        }
        let equip = "equip" + links[0];
        let name = links[1][2];
        let nature = links[1][3];
        return "\u5E9F\u9664\u81EA\u5DF1\u7684" + get.translation(equip) + "\u680F\uFF0C\u89C6\u4E3A\u4F7F\u7528" + (get.translation(nature) || "") + get.translation(name);
      }
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg == "respond") {
          return false;
        }
        if (!player.storage.chihaya_youfeng || player.hasSkill("chihaya_youfeng_true")) {
          return false;
        }
      },
      order: 1,
      result: {
        player: 1
      }
    },
    subSkill: {
      true: { charlotte: true },
      false: { charlotte: true }
    }
  },
  //七濑留美
  rumi_shuwu: {
    mod: {
      cardUsable(card) {
        if (card.name == "sha") {
          return Infinity;
        }
      },
      targetInRange(card) {
        if (card.name == "sha") {
          return true;
        }
      }
    },
    trigger: { player: "useCard2" },
    filter(event, player) {
      let card = event.card;
      let info = get.info(card);
      if (info.type != "trick" || info.allowMultiple == false) {
        return false;
      }
      if (event.targets && !info.multitarget) {
        if (game.hasPlayer((current) => {
          return !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
        })) {
          return true;
        }
      }
      return false;
    },
    autodelay: true,
    async cost(event, trigger, player) {
      let prompt2 = "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u4E00\u4E2A\u76EE\u6807";
      const result = await player.chooseTarget(get.prompt(event.skill), function(card, player2, target) {
        player2 = _status.event.player;
        return !_status.event.targets.includes(target) && lib.filter.targetEnabled2(_status.event.card, player2, target);
      }).set("prompt2", prompt2).set("ai", (target) => {
        let trigger2 = _status.event.getTrigger();
        let player2 = _status.event.player;
        return get.effect(target, trigger2.card, player2, player2);
      }).set("card", trigger.card).set("targets", trigger.targets).forResult();
      event.result = result;
    },
    async content(event, trigger, player) {
      trigger.targets.addArray(event.targets);
      game.log(event.targets, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
    },
    group: "rumi_shuwu2"
  },
  rumi_shuwu2: {
    trigger: { player: "phaseUseEnd" },
    forced: true,
    filter(event, player) {
      if (player.hp <= 3) {
        return true;
      }
      if (player.getHistory("useCard", function(evt) {
        return evt.card.name == "sha" && evt.addCount !== false && evt.getParent("phaseUse") == event;
      }).length <= 1) {
        return true;
      }
      if (player.getHistory("sourceDamage", function(evt) {
        return get.type(evt.card, null, false) == "trick" && evt.getParent("phaseUse") == event;
      }).length == 0) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      let num = 0;
      if (player.hp <= 3) {
        num++;
      }
      if (player.getHistory("useCard", function(evt) {
        return evt.card.name == "sha" && evt.addCount !== false && evt.getParent("phaseUse") == trigger;
      }).length <= 1) {
        num++;
      }
      if (player.getHistory("sourceDamage", function(evt) {
        return get.type(evt.card, null, false) == "trick" && evt.getParent("phaseUse") == trigger;
      }).length == 0) {
        num++;
      }
      await player.draw(num);
      player.addTempSkill("rumi_shuwu3");
      player.addMark("rumi_shuwu3", num, false);
    }
  },
  rumi_shuwu3: {
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("rumi_shuwu3");
      }
    },
    onremove: true
  },
  //凤咲夜
  sakuya_junbu: {
    mod: {
      targetInRange(card, player) {
        if (player.countDisabledSlot() >= 1) {
          return true;
        }
      },
      cardUsable(card, player) {
        if (player.countDisabledSlot() >= 2) {
          return Infinity;
        }
      }
    },
    trigger: { player: "useCard2" },
    filter(event, player) {
      if (player.countDisabledSlot() >= 4) {
        return true;
      }
      return lib.skill.sakuya_junbu.filter2.apply(this, arguments);
    },
    filter2(event, player) {
      if (player.countDisabledSlot() < 3) {
        return false;
      }
      let card = event.card;
      let info = get.info(card);
      if (info.allowMultiple == false) {
        return false;
      }
      if (event.targets && !info.multitarget) {
        if (game.hasPlayer((current) => {
          return !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
        })) {
          return true;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      const result = { bool: false };
      event.result = result;
      if (player.countDisabledSlot() >= 4) {
        result.bool = true;
        if (!lib.skill.sakuya_junbu.filter2(trigger, player)) {
          return;
        }
      }
      let prompt2 = "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u4E00\u4E2A\u76EE\u6807";
      const result2 = await player.chooseTarget(get.prompt(event.skill), function(card, player2, target) {
        player2 = _status.event.player;
        return !_status.event.targets.includes(target) && lib.filter.targetEnabled2(_status.event.card, player2, target);
      }).set("prompt2", prompt2).set("ai", (target) => {
        let trigger2 = _status.event.getTrigger();
        let player2 = _status.event.player;
        return get.effect(target, trigger2.card, player2, player2);
      }).set("card", trigger.card).set("targets", trigger.targets).forResult();
      if (result2.bool) {
        result.bool = true;
        result.targets = result2.targets;
      }
    },
    async content(event, trigger, player) {
      if (player.countDisabledSlot() >= 4) {
        trigger.directHit.addArray(game.players);
        game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
      }
      if (event.targets && event.targets.length > 0) {
        trigger.targets.addArray(event.targets);
        game.log(event.targets, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
      }
    },
    group: "sakuya_junbu_damage",
    subSkill: {
      damage: {
        trigger: { source: "damageBegin1" },
        forced: true,
        sub: true,
        filter(event, player) {
          return !player.hasEnabledSlot() && event.getParent().type == "card";
        },
        logTarget: "player",
        async content(event, trigger, player) {
          player.loseHp();
          trigger.num++;
        }
      }
    },
    ai: {
      combo: "youlong"
    }
  },
  //铃木央人
  hiroto_huyu: {
    trigger: { global: "phaseUseEnd" },
    noHidden: true,
    filter(event, player) {
      return player != event.player && player.hasSkill("hiroto_huyu") && !player.hasSkill("hiroto_zonglve") && event.player.countCards("h") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await trigger.player.chooseCard(2, "h", "\u662F\u5426\u5BF9" + get.translation(player) + "\u53D1\u52A8\u3010\u864E\u9A6D\u3011\uFF1F", "\u5C06\u4E24\u5F20\u624B\u724C\u4EA4\u7ED9\u8BE5\u89D2\u8272\uFF0C\u7136\u540E\u4EE4\u5176\u83B7\u5F97\u3016\u7EB5\u7565\u3017\u5E76\u4E8E\u4E0B\u56DE\u5408\u83B7\u5F97\u8BE5\u89D2\u8272\u5F97\u5230\u7684\u6240\u6709\u724C").set(
        "goon",
        (function() {
          let source = trigger.player;
          if (get.attitude(source, player) > 0) {
            return 7;
          }
          if (source.hp > 2) {
            return 4;
          }
          return 0;
        })()
      ).set("ai", (card) => {
        return _status.event.goon - get.value(card);
      }).forResult();
    },
    async content(event, trigger, player) {
      const { cards } = event;
      const target = trigger.player;
      await target.give(cards, player);
      player.storage.hiroto_huyu2 = target;
      player.addSkills("hiroto_zonglve");
      player.addSkill("hiroto_huyu2");
    },
    derivation: "hiroto_zonglve"
  },
  hiroto_huyu2: {
    trigger: { player: "phaseEnd" },
    forced: true,
    popup: false,
    charlotte: true,
    async content(event, trigger, player) {
      player.removeSkill("hiroto_huyu2");
      await player.removeSkills("hiroto_zonglve");
      player.removeGaintag("hiroto_huyu2");
      let target = player.storage.hiroto_huyu2;
      if (target && target.isIn()) {
        let cards = [];
        player.getHistory("gain", function(evt) {
          cards.addArray(evt.cards);
        });
        let he = player.getCards("he");
        cards = cards.filter((card) => {
          return he.includes(card);
        });
        if (cards.length) {
          target.gain(cards, player, "giveAuto", "bySelf");
        }
      }
    },
    mark: "character",
    intro: { content: "\u5DF2\u6210\u4E3A$\u7684\u5DE5\u5177\u4EBA" },
    group: "hiroto_huyu_gain"
  },
  hiroto_huyu_gain: {
    trigger: { player: "gainBegin" },
    silent: true,
    filter(event, player) {
      if (player == _status.currentPhase) {
        event.gaintag.add("hiroto_huyu2");
      }
      return false;
    }
  },
  hiroto_zonglve: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer((current) => {
        return current != player && current.countCards("h") > 0;
      });
    },
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0;
    },
    filterCard: true,
    delay: false,
    charlotte: true,
    position: "h",
    discard: false,
    lose: false,
    async content(event, trigger, player) {
      const { target, cards } = event;
      const chooseResult = await player.choosePlayerCard(true, target, "h").forResult();
      const targetCard = chooseResult.cards[0];
      player.$compare(cards[0], target, targetCard);
      game.log(player, "\u5C55\u793A\u4E86", cards[0]);
      game.log(target, "\u5C55\u793A\u4E86", targetCard);
      await game.delay(3.5);
      game.broadcastAll(ui.clear);
      if (get.color(cards[0], player) == get.color(targetCard, target)) {
        await target.damage("nocard");
        await target.discard(targetCard).set("animate", false);
      } else {
        await player.gainPlayerCard(target, true, 2, "hej");
      }
    },
    mod: {
      maxHandcard(player, num) {
        return num + 3;
      }
    },
    ai: {
      order: 7,
      result: {
        target: -1
      }
    }
  },
  hiroto_tuolao: {
    trigger: { player: "phaseAfter" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "water",
    filter(event, player) {
      return player.phaseNumber > 1 && !player.getHistory("lose", function(evt) {
        return evt.getParent(2).name == "hiroto_huyu2";
      }).length;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.draw(3);
      await player.changeSkills(["hiroto_zonglve"], ["hiroto_huyu"]);
    }
  },
  //水织静久
  shizuku_sizhi: {
    audio: 2,
    enable: "phaseUse",
    getResult(cards) {
      let l = cards.length;
      let all = Math.pow(l, 2);
      let list = [];
      for (let i = 1; i < all; i++) {
        let array = [];
        for (let j = 0; j < l; j++) {
          if (Math.floor(i % Math.pow(2, j + 1) / Math.pow(2, j)) > 0) {
            array.push(cards[j]);
          }
        }
        let num = 0;
        for (const k of array) {
          num += get.number(k);
        }
        if (num == 13) {
          list.push(array);
        }
      }
      if (list.length) {
        list.sort((a, b) => {
          if (a.length != b.length) {
            return b.length - a.length;
          }
          return get.value(a) - get.value(b);
        });
        return list[0];
      }
      return list;
    },
    usable: 1,
    filterCard(card) {
      let num = 0;
      for (let i = 0; i < ui.selected.cards.length; i++) {
        num += get.number(ui.selected.cards[i]);
      }
      return get.number(card) + num <= 13;
    },
    complexCard: true,
    selectCard() {
      let num = 0;
      for (let i = 0; i < ui.selected.cards.length; i++) {
        num += get.number(ui.selected.cards[i]);
      }
      if (num == 13) {
        return ui.selected.cards.length;
      }
      return ui.selected.cards.length + 2;
    },
    check(card) {
      let evt = _status.event;
      if (!evt.shizuku_sizhi_choice) {
        evt.shizuku_sizhi_choice = lib.skill.shizuku_sizhi.getResult(evt.player.getCards("he"));
      }
      if (!evt.shizuku_sizhi_choice.includes(card)) {
        return 0;
      }
      return 1;
    },
    position: "he",
    async content(event, trigger, player) {
      const { cards } = event;
      const next = player.draw(cards.length * 2);
      next.gaintag = ["shizuku_sizhi2"];
      await next;
      player.addTempSkill("shizuku_sizhi2");
    },
    ai: {
      order: 5,
      result: { player: 1 }
    }
  },
  shizuku_sizhi2: {
    onremove(player) {
      player.removeGaintag("shizuku_sizhi2");
    },
    mod: {
      targetInRange(card) {
        if (!card.cards || !card.cards.length) {
          return;
        }
        for (const i of card.cards) {
          if (!i.hasGaintag("shizuku_sizhi2") || get.color(i) != "black") {
            return;
          }
        }
        return true;
      },
      cardUsable(card) {
        if (!card.cards || !card.cards.length) {
          return;
        }
        for (const i of card.cards) {
          if (!i.hasGaintag("shizuku_sizhi2") || get.color(i) != "black") {
            return;
          }
        }
        return Infinity;
      },
      ignoredHandcard(card, player) {
        if (card.hasGaintag("shizuku_sizhi2") && get.color(card) == "red") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("shizuku_sizhi2") && get.color(card) == "red") {
          return false;
        }
      },
      aiOrder(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("shizuku_sizhi2") && get.color(card) == "black") {
          return num - 0.1;
        }
      }
    }
  },
  shizuku_biyi: {
    trigger: { player: "damageEnd" },
    frequent: true,
    async content(event, trigger, player) {
      const judgeResult = await player.judge().forResult();
      const num = judgeResult.number;
      const cardResult = (() => {
        const cards = player.getCards("he");
        const l = cards.length;
        const all = Math.pow(l, 2);
        const list = [];
        for (let i = 1; i < all; i++) {
          const array = [];
          for (let j = 0; j < l; j++) {
            if (Math.floor(i % Math.pow(2, j + 1) / Math.pow(2, j)) > 0) {
              array.push(cards[j]);
            }
          }
          let numx = 0;
          for (const k of array) {
            numx += get.number(k);
          }
          if (numx == num) {
            list.push(array);
          }
        }
        if (list.length) {
          list.sort((a, b) => get.value(a) - get.value(b));
          return list[0];
        }
        return list;
      })();
      const result = await player.chooseToDiscard(
        "\u662F\u5426\u5F03\u7F6E\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E3A" + get.cnNumber(num) + "\u7684\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F",
        (card) => {
          let sum = 0;
          for (const selected of ui.selected.cards) {
            sum += get.number(selected);
          }
          return get.number(card) + sum <= _status.event.num;
        },
        "he"
      ).set("num", num).set("complexCard", true).set("selectCard", () => {
        let sum = 0;
        for (const selected of ui.selected.cards) {
          sum += get.number(selected);
        }
        if (sum == _status.event.num) {
          return ui.selected.cards.length;
        }
        return ui.selected.cards.length + 2;
      }).set("cardResult", cardResult).set("ai", (card) => {
        if (!_status.event.cardResult.includes(card)) {
          return 0;
        }
        return 6 - get.value(card);
      }).forResult();
      if (result.bool) {
        await player.recover();
      }
    }
  },
  shizuku_sanhua: {
    trigger: { player: "die" },
    forceDie: true,
    skillAnimation: true,
    animationColor: "thunder",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        return get.attitude(_status.event.player, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      let target = event.targets[0];
      let names = [];
      let cards = [];
      while (cards.length < 4) {
        let card = get.cardPile2((card2) => {
          return !cards.includes(card2) && !names.includes(card2.name) && get.type(card2) == "basic";
        });
        if (card) {
          cards.push(card);
          names.push(card.name);
        } else {
          break;
        }
      }
      if (cards.length) {
        await target.gain({ cards, animate: "gain2" });
      }
    }
  },
  //鸣濑白羽
  shiroha_yuzhao: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    charlotte: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      const next = player.addToExpansion(get.cards(game.countGroup()), "draw");
      next.gaintag.add("shiroha_yuzhao");
      await next;
    },
    marktext: "\u5146",
    intro: {
      markcount: "expansion",
      mark(dialog, content, player) {
        content = player.getExpansions("shiroha_yuzhao");
        if (content && content.length) {
          if (player == game.me || player.isUnderControl()) {
            dialog.addAuto(content);
          } else {
            return "\u5171\u6709" + get.cnNumber(content.length) + "\u5F20\u724C";
          }
        }
      },
      content(content, player) {
        content = player.getExpansions("shiroha_yuzhao");
        if (content && content.length) {
          if (player == game.me || player.isUnderControl()) {
            return get.translation(content);
          }
          return "\u5171\u6709" + get.cnNumber(content.length) + "\u5F20\u724C";
        }
      }
    },
    group: "shiroha_yuzhao_umi"
  },
  shiroha_yuzhao_umi: {
    trigger: { global: "phaseBegin" },
    forced: true,
    filter(event, player) {
      return player.getExpansions("shiroha_yuzhao").length > 0 && get.distance(event.player, player) <= 1;
    },
    async content(event, trigger, player) {
      const num = game.countGroup();
      const next = player.addToExpansion(get.cards(num));
      next.gaintag.add("shiroha_yuzhao");
      await next;
      const moveResult = await player.chooseToMove().set("prompt", "\u9884\u5146\uFF1A\u5C06" + get.cnNumber(num) + "\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876").set("num", num).set("forced", true).set("filterOk", (moved) => moved[1].length == _status.event.num).set("filterMove", (from, to, moved) => {
        if (to != 1) {
          return true;
        }
        return moved[1].length < _status.event.num;
      }).set("list", [[get.translation(player) + "\uFF08\u4F60\uFF09\u7684\u201C\u5146\u201D", player.getExpansions("shiroha_yuzhao")], ["\u724C\u5806\u9876"]]).set("processAI", (list) => {
        const cards = list[0][1], cards2 = cards.randomRemove(_status.event.num);
        return [cards, cards2];
      }).forResult();
      if (moveResult && moveResult.bool) {
        const cards = moveResult.moved[1];
        player.lose(cards, ui.cardPile, "insert");
      }
      game.updateRoundNumber();
    }
  },
  shiroha_guying: {
    derivation: "shiroha_guying_rewrite",
    trigger: {
      player: "damageBegin3",
      source: "damageBegin1"
    },
    filter(event, player, name) {
      if (!player.storage.shiroha_jiezhao && player.hasSkill("shiroha_guying_temp")) {
        return false;
      }
      if (name == "damageBegin3") {
        return true;
      }
      return player != event.player;
    },
    locked(skill, player) {
      if (!player || !player.storage.shiroha_jiezhao) {
        return true;
      }
      return false;
    },
    async cost(event, trigger, player) {
      const num = event.triggername == "damageBegin3" ? -1 : 1;
      if (player.storage.shiroha_jiezhao || !player.hasSkill("shiroha_guying")) {
        const promptText = num > 0 ? get.prompt("shiroha_guying", trigger.player) : get.prompt("shiroha_guying");
        const prompt2 = num > 0 ? "\u8FDB\u884C\u5224\u5B9A\u3002\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u5219\u5373\u5C06\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3+1" : "\u8FDB\u884C\u5224\u5B9A\u3002\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\u7EA2\u8272\uFF0C\u5219\u5373\u5C06\u53D7\u5230\u7684\u4F24\u5BB3-1";
        event.result = await player.chooseBool(promptText, prompt2).forResult();
      } else {
        event.result = { bool: true };
      }
    },
    async content(event, trigger, player) {
      const num = event.triggername == "damageBegin3" ? -1 : 1;
      player.addTempSkill("shiroha_guying_temp");
      const result = await player.judge((card) => get.color(card) == (num > 0 ? "black" : "red") ? 2 : 0).set("judge2", (result2) => result2.bool ? true : false).forResult();
      if (result.bool) {
        trigger.num += num;
      }
    }
  },
  shiroha_guying_temp: { charlotte: true },
  shiroha_jiezhao: {
    trigger: { global: "judge" },
    filter(event, player) {
      return player.getExpansions("shiroha_yuzhao").length && event.player.isIn();
    },
    async cost(event, trigger, player) {
      const list = player.getExpansions("shiroha_yuzhao");
      const result = await player.chooseButton([get.translation(trigger.player) + "\u7684" + (trigger.judgestr || "") + "\u5224\u5B9A\u4E3A" + get.translation(trigger.player.judging[0]) + "\uFF0C" + get.prompt(event.skill), list, "hidden"], function(button) {
        let card = button.link;
        let trigger2 = _status.event.getTrigger();
        let player2 = _status.event.player;
        let judging = _status.event.judging;
        let result2 = trigger2.judge(card) - trigger2.judge(judging);
        let attitude = get.attitude(player2, trigger2.player);
        return result2 * attitude;
      }).set("judging", trigger.player.judging[0]).set("filterButton", (button) => {
        let player2 = _status.event.player;
        let card = button.link;
        let mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
        if (mod2 != "unchanged") {
          return mod2;
        }
        let mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
        if (mod != "unchanged") {
          return mod;
        }
        return true;
      }).forResult();
      if (result.bool) {
        event.result = { bool: true, cards: result.links };
      }
    },
    //logSkill留给respond
    popup: false,
    async content(event, trigger, player) {
      const cards = event.cards;
      await player.respond(cards, "shiroha_jiezhao", "highlight", "noOrdering");
      if (trigger.player.judging[0].clone) {
        trigger.player.judging[0].clone.classList.remove("thrownhighlight");
        game.broadcast(function(card) {
          if (card.clone) {
            card.clone.classList.remove("thrownhighlight");
          }
        }, trigger.player.judging[0]);
        game.addVideo("deletenode", player, get.cardsInfo([trigger.player.judging[0].clone]));
      }
      const oldJudgeCard = trigger.player.judging[0];
      trigger.player.judging[0] = cards[0];
      trigger.orderingCards.addArray(cards);
      game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards[0]);
      await game.cardsDiscard(oldJudgeCard);
      await game.delay(2);
      if (!player.getExpansions("shiroha_yuzhao").length) {
        player.storage.shiroha_jiezhao = true;
        player.gainMaxHp();
        player.recover();
        let list = ["umi_chaofan", "ao_xishi", "tsumugi_mugyu", "kamome_jieban"];
        let skill = list.randomGet();
        player.flashAvatar("shiroha_jiezhao", "key_" + skill.split("_")[0]);
        await player.addSkills(skill);
      }
    },
    ai: {
      rejudge: true,
      tag: {
        rejudge: 0.6
      },
      combo: "shiroha_yuzhao"
    },
    derivation: ["umi_chaofan", "ao_xishi", "tsumugi_mugyu", "kamome_jieban"]
  },
  //高城丈士朗
  jojiro_shensu: {
    group: ["jojiro_shensu1", "jojiro_shensu2", "jojiro_shensu4"],
    charlotte: true
  },
  jojiro_shensu1: {
    trigger: { player: "phaseJudgeBefore" },
    async cost(event, trigger, player) {
      const check = player.countCards("h") > 2;
      event.result = await player.chooseTarget(get.prompt("jojiro_shensu"), "\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011", function(card, player2, target) {
        if (player2 == target) {
          return false;
        }
        return player2.canUse({ name: "sha" }, target, false);
      }).set("check", check).set("ai", (target) => {
        if (!_status.event.check) {
          return 0;
        }
        return get.effect(target, { name: "sha" }, _status.event.player);
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.skip("phaseDraw");
      await player.useCard({ name: "sha", isCard: true }, event.targets[0], false);
    }
  },
  jojiro_shensu2: {
    trigger: { player: "phaseUseBefore" },
    filter(event, player) {
      return player.countCards("he", { type: "equip" }) > 0;
    },
    async cost(event, trigger, player) {
      const check = player.needsToDiscard();
      event.result = await player.chooseCardTarget({
        prompt: get.prompt("jojiro_shensu"),
        prompt2: "\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u5E76\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011",
        filterCard(card, player2) {
          return get.type(card) == "equip" && lib.filter.cardDiscardable(card, player2);
        },
        position: "he",
        filterTarget(card, player2, target) {
          if (player2 == target) {
            return false;
          }
          return player2.canUse({ name: "sha" }, target, false);
        },
        ai1(card) {
          if (_status.event.check) {
            return 0;
          }
          return 6 - get.value(card);
        },
        ai2(target) {
          if (_status.event.check) {
            return 0;
          }
          return get.effect(target, { name: "sha" }, _status.event.player);
        },
        check
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await player.discard(event.cards[0]);
      await player.useCard({ name: "sha", isCard: true }, event.targets[0]);
    }
  },
  jojiro_shensu4: {
    trigger: { player: "phaseDiscardBefore" },
    async cost(event, trigger, player) {
      let check = player.needsToDiscard() || player.isTurnedOver() || player.hasSkill("shebian") && player.canMoveCard(true, true);
      event.result = await player.chooseTarget(get.prompt("jojiro_shensu"), "\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\u5E76\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011", function(card, player2, target) {
        if (player2 == target) {
          return false;
        }
        return player2.canUse({ name: "sha" }, target, false);
      }).set("check", check).set("ai", (target) => {
        if (!_status.event.check) {
          return 0;
        }
        return get.effect(target, { name: "sha" }, _status.event.player, _status.event.player);
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await player.turnOver();
      await player.useCard({ name: "sha", isCard: true }, event.targets[0], false);
    }
  },
  jojiro_shunying: {
    trigger: { player: "phaseEnd" },
    forced: true,
    charlotte: true,
    filter(event, player) {
      return player.getHistory("skipped").length > 0;
    },
    async content(event, trigger, player) {
      const num = player.getHistory("skipped").length;
      const result = await player.chooseToMoveChess(num, "\u77AC\u5F71\uFF1A\u79FB\u52A8\u81F3\u591A" + get.cnNumber(num) + "\u683C\u6216\u5931\u53BB1\u70B9\u4F53\u529B").forResult();
      if (!result.bool) {
        await player.loseHp();
      } else {
        await player.draw(num);
      }
    }
  },
  //神户小鸟
  kotori_yumo: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    charlotte: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    derivation: ["kotori_skill_wei", "kotori_skill_shu", "kotori_skill_wu", "kotori_skill_qun", "kotori_skill_jin", "kotori_skill_key"],
    async content(event, trigger, player) {
      const list = ["wei", "shu", "wu", "qun", "jin"];
      for (const i of list) {
        if (!player.hasMark("kotori_yumo_" + i)) {
          player.addMark("kotori_yumo_" + i, 1, false);
          game.log(player, "\u83B7\u5F97\u4E86\u4E00\u4E2A", lib.translate["kotori_yumo_" + i].replace(/魔物/g, "\u3010\u9B54\u7269\u3011"));
        }
      }
    },
    group: ["kotori_yumo_damage", "kotori_yumo_gain"]
  },
  kotori_yumo_damage: {
    trigger: { global: "damageEnd" },
    forced: true,
    filter(event, player) {
      let name = "kotori_yumo_" + event.player.group;
      return lib.skill[name] && !player.hasMark(name);
    },
    popup: false,
    async content(event, trigger, player) {
      game.log(player, "\u5BF9", trigger.player, "\u53D1\u52A8\u4E86", "#g\u3010\u9A6D\u9B54\u3011");
      const group = trigger.player.group;
      player.popup("\u9A6D\u9B54", get.groupnature(group));
      player.addMark("kotori_yumo_" + group, 1, false);
      game.log(player, "\u83B7\u5F97\u4E86\u4E00\u4E2A", lib.translate["kotori_yumo_" + group].replace(/魔物/g, "\u3010\u9B54\u7269\u3011"));
    }
  },
  kotori_yumo_gain: {
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      let list = ["wei", "shu", "wu", "qun", "key", "jin"];
      for (const i in list) {
        if (player.hasMark("kotori_yumo_" + list[i])) {
          return true;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      const list = ["wei", "shu", "wu", "qun", "key", "jin"];
      const list2 = [];
      for (const i of list) {
        if (player.hasMark("kotori_yumo_" + i)) {
          list2.push("kotori_skill_" + i);
        }
      }
      list2.push("cancel2");
      const { control } = await player.chooseControl(list2).set("prompt", "###\u662F\u5426\u53D1\u52A8\u3010\u9A6D\u9B54\u3011\uFF1F###\u5F03\u7F6E\u5BF9\u5E94\u7684\u6807\u8BB0\u5E76\u83B7\u5F97\u4E0B\u5217\u6280\u80FD\u4E2D\u7684\u4E00\u4E2A\uFF0C\u6216\u70B9\u53D6\u6D88\uFF0C\u4E0D\u83B7\u5F97\u6280\u80FD").set(
        "choice",
        (function() {
          if (list2.includes("kotori_skill_shu") && player.countCards("h", (card) => {
            return get.name(card, player) == "sha" && player.getUseValue(card) > 0;
          }) > 1) {
            return "kotori_skill_shu";
          }
          if (list2.includes("kotori_skill_key") && player.hp > 1) {
            return "kotori_skill_key";
          }
          if (list2.includes("kotori_skill_qun") && player.isDamaged() && player.needsToDiscard() > 1) {
            return "kotori_skill_qun";
          }
          return "cancel2";
        })()
      ).set("ai", () => {
        return _status.event.choice;
      }).forResult();
      event.result = {
        bool: control !== "cancel2",
        cost_data: { control }
      };
    },
    async content(event, trigger, player) {
      const result = event.cost_data;
      if (result.control != "cancel2") {
        const name = "kotori_yumo_" + result.control.slice(13);
        player.removeMark(name, 1, false);
        game.log(player, "\u79FB\u53BB\u4E86\u4E00\u4E2A", lib.translate[name].replace(/魔物/g, "\u3010\u9B54\u7269\u3011"));
        await player.addTempSkills(result.control);
        game.log(player, "\u83B7\u5F97\u4E86\u6280\u80FD", lib.translate[name].replace(/魔物/g, "\u3010" + get.translation(result.control) + "\u3011"));
      }
    }
  },
  kotori_skill_wei: {
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard: lib.filter.cardDiscardable,
        filterTarget(card, player2, target) {
          return player2 != target;
        },
        position: "he",
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target) {
          return 1 / (1 + target.countCards("he")) * -get.attitude(_status.event.player, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const { cards } = event;
      const target = event.targets[0];
      await player.discard(cards);
      const result = await target.chooseToDiscard("\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u4EE4" + get.translation(player) + "\u6478\u4E00\u5F20\u724C", "he").set("ai", lib.skill.zhiheng.check).forResult();
      if (!result.bool) {
        await player.draw();
      }
    }
  },
  kotori_skill_shu: {
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + 1;
        }
      }
    },
    trigger: { player: "phaseUseEnd" },
    forced: true,
    filter(event, player) {
      return player.getHistory("useCard", function(evt) {
        return evt.card && evt.card.name == "sha" && evt.getParent("phaseUse") == event;
      }).length > 1;
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  kotori_skill_wu: {
    trigger: { player: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return player.countCards("h") != player.hp;
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  kotori_skill_qun: {
    trigger: { player: "phaseDiscardBegin" },
    forced: true,
    filter(event, player) {
      return player.getDamagedHp() > 1 || player.countCards("h") - player.getHp() > 1;
    },
    async content(event, trigger, player) {
      let num = 0;
      if (player.getDamagedHp() > 1) {
        num++;
      }
      if (player.countCards("h") - player.getHp() > 1) {
        num++;
      }
      player.addMark("kotori_qunxin_temp", num, false);
      player.addTempSkill("kotori_qunxin_temp", "phaseDiscardEnd");
    }
  },
  kotori_skill_key: {
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      await player.draw();
      player.changeHujia(1);
      const evt = event.getParent("phase");
      if (evt && evt.after) {
        const next = player.loseHp();
        event.next.remove(next);
        evt.after.push(next);
      }
    },
    ai: {
      order: 10,
      result: {
        player(player) {
          return player.hp - 1;
        }
      }
    }
  },
  kotori_skill_jin: {
    trigger: { player: "phaseDrawEnd" },
    filter(event, player) {
      let hs = player.getCards("h");
      return hs.length > 0 && player.getHistory("gain", function(evt) {
        if (evt.getParent().name != "draw" || evt.getParent("phaseDraw") != event) {
          return false;
        }
        for (const i of evt.cards) {
          if (hs.includes(i)) {
            return true;
          }
        }
        return false;
      }).length > 0;
    },
    check(event, player) {
      let hs = player.getCards("h"), cards = [], suits = [];
      player.getHistory("gain", function(evt) {
        if (evt.getParent().name != "draw" || evt.getParent("phaseDraw") != event) {
          return false;
        }
        for (const i of evt.cards) {
          if (hs.includes(i)) {
            cards.add(i);
            suits.add(get.suit(i, player));
          }
        }
      });
      return cards.length == suits.length;
    },
    async content(event, trigger, player) {
      const hs = player.getCards("h");
      const cards = [];
      const suits = [];
      player.getHistory("gain", (evt) => {
        if (evt.getParent().name != "draw" || evt.getParent("phaseDraw") != trigger) {
          return false;
        }
        for (const i of evt.cards) {
          if (hs.includes(i)) {
            cards.add(i);
            suits.add(get.suit(i, player));
          }
        }
      });
      player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u664B\u52BF\u3011");
      if (cards.length == suits.length) {
        await player.draw();
      }
    }
  },
  kotori_qunxin_temp: {
    onremove: true,
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("kotori_qunxin_temp");
      }
    }
  },
  kotori_yumo_wei: {
    marktext: '<span class="thundertext">\u9B54</span>',
    intro: {
      name: '<span class="thundertext">\u9B54\u7269</span>',
      content: "mark"
    }
  },
  kotori_yumo_shu: {
    marktext: '<span class="firetext">\u9B54</span>',
    intro: {
      name: '<span class="firetext">\u9B54\u7269</span>',
      content: "mark"
    }
  },
  kotori_yumo_wu: {
    marktext: '<span class="greentext">\u9B54</span>',
    intro: {
      name: '<span class="greentext">\u9B54\u7269</span>',
      content: "mark"
    }
  },
  kotori_yumo_qun: {
    marktext: '<span class="yellowtext">\u9B54</span>',
    intro: {
      name: '<span class="yellowtext">\u9B54\u7269</span>',
      content: "mark"
    }
  },
  kotori_yumo_key: {
    marktext: '<span class="legendtext">\u9B54</span>',
    intro: {
      name: '<span class="legendtext">\u9B54\u7269</span>',
      content: "mark"
    }
  },
  kotori_yumo_jin: {
    marktext: '<span class="icetext">\u9B54</span>',
    intro: {
      name: '<span class="icetext">\u9B54\u7269</span>',
      content: "mark"
    }
  },
  kotori_huazhan: {
    charlotte: true,
    enable: "chooseToUse",
    filter(event, player) {
      let bool = false;
      let list = ["wei", "shu", "wu", "qun", "key", "jin"];
      for (const i of list) {
        if (player.hasMark("kotori_yumo_" + i) && !player.getStorage("kotori_huazhan2").includes("kotori_yumo_" + i)) {
          bool = true;
          break;
        }
      }
      return bool && event.filterCard({ name: "kaihua", isCard: true }, player, event);
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u82B1\u7EFD###" + lib.translate.kotori_huazhan_info);
      },
      chooseControl(event, player) {
        let list = ["wei", "shu", "wu", "qun", "key", "jin"];
        let list2 = [];
        for (const i of list) {
          if (player.hasMark("kotori_yumo_" + i) && !player.getStorage("kotori_huazhan2").includes("kotori_yumo_" + i)) {
            list2.push("kotori_yumo_" + i);
          }
        }
        list2.push("cancel2");
        return list2;
      },
      check() {
        let player = _status.event.player;
        let list = ["wei", "shu", "wu", "qun", "key", "jin"];
        let list2 = [];
        for (const i of list) {
          if (player.hasMark("kotori_yumo_" + i) && !player.getStorage("kotori_huazhan2").includes("kotori_yumo_" + i)) {
            list2.push("kotori_yumo_" + i);
          }
        }
        if (list2.includes("kotori_yumo_wei")) {
          return "kotori_yumo_wei";
        }
        if (list2.includes("kotori_yumo_wu")) {
          return "kotori_yumo_wu";
        }
        if (list2.includes("kotori_yumo_qun")) {
          return "kotori_yumo_qun";
        }
        if (list2.includes("kotori_yumo_key")) {
          return "kotori_yumo_key";
        }
        if (list2.includes("kotori_yumo_shu") && game.hasPlayer((current) => {
          return current.group == "shu";
        })) {
          return "kotori_yumo_shu";
        }
        return "cancel2";
      },
      backup(result, player) {
        return {
          markname: result.control,
          viewAs: { name: "kaihua", isCard: true },
          filterCard() {
            return false;
          },
          selectCard: -1,
          log: false,
          async precontent(event, trigger, player2) {
            const name = lib.skill.kotori_huazhan_backup.markname;
            if (!player2.storage.kotori_huazhan2) {
              player2.storage.kotori_huazhan2 = [];
            }
            player2.storage.kotori_huazhan2.push(name);
            player2.addTempSkill("kotori_huazhan2");
            player2.popup("\u82B1\u7EFD", get.groupnature(name.slice(12)));
            game.log(player2, "\u53D1\u52A8\u4E86\u6280\u80FD", lib.translate[name].replace(/魔物/g, "\u3010\u82B1\u7EFD\u3011"));
            player2.removeMark(name, 1, false);
            game.log(player2, "\u79FB\u53BB\u4E86\u4E00\u4E2A", lib.translate[name].replace(/魔物/g, "\u3010\u9B54\u7269\u3011"));
          }
        };
      }
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          if (player.countCards("he", (card) => {
            if (get.type(card, null, player) == "equip") {
              return get.value(card) < 6;
            }
            return get.value(card) < 5;
          }) < 2) {
            return 0;
          }
          return player.getUseValue({ name: "kaihua" });
        }
      },
      combo: "kotori_yumo"
    }
  },
  kotori_huazhan2: { onremove: true, charlotte: true },
  //三谷良一
  ryoichi_baoyi: {
    trigger: {
      player: "loseAfter",
      global: ["gainAfter", "equipAfter", "addJudgeAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filterTarget(card, player, target) {
      return target != player && (target.hasSex("female") || target.countCards("hej") > 0);
    },
    filter(event, player) {
      let evt = event.getl(player);
      return evt && evt.es && evt.es.length > 0 && game.hasPlayer((target) => {
        return lib.skill.ryoichi_baoyi.filterTarget;
      });
    },
    forced: true,
    async content(event, trigger, player) {
      let count = trigger.getl(player).es.length;
      await player.draw(count);
      while (count > 0) {
        count--;
        if (!game.hasPlayer((target) => lib.skill.ryoichi_baoyi.filterTarget(null, player, target))) {
          return;
        }
        const result = await player.chooseTarget(true, lib.skill.ryoichi_baoyi.filterTarget, "\u8BF7\u9009\u62E9\u3010\u7206\u8863\u3011\u7684\u76EE\u6807").set("ai", (target) => -get.attitude(_status.event.player, target)).forResult();
        if (!result.bool || !result.targets || !result.targets.length) {
          return;
        }
        const chosenTarget = result.targets[0];
        player.line(chosenTarget, "green");
        if (chosenTarget.hasSex("female")) {
          await chosenTarget.loseHp();
        } else {
          await player.discardPlayerCard(chosenTarget, 2, "hej", true);
        }
      }
    }
  },
  ryoichi_tuipi: {
    mod: {
      targetEnabled(card) {
        if (card.name == "shunshou" || card.name == "guohe") {
          return false;
        }
      }
    },
    trigger: { player: "phaseDiscardBegin" },
    forced: true,
    async content(event, trigger, player) {
      trigger.setContent(lib.skill.ryoichi_tuipi.phaseDiscardContent);
    },
    async phaseDiscardContent(event, trigger, player) {
      const num = Math.max(0, player.countCards("he", (card) => !player.canIgnoreHandcard(card)) - player.getHandcardLimit());
      if (num <= 0) {
        return;
      }
      if (lib.config.show_phase_prompt) {
        player.popup("\u5F03\u724C\u9636\u6BB5");
      }
      event.trigger("phaseDiscard");
      const result = await player.chooseToDiscard(num, true, "he").forResult();
      event.cards = result.cards;
    },
    ai: {
      halfneg: true
    }
  },
  //乙坂有宇
  yuu_lveduo: {
    mod: {
      cardEnabled(card, player) {
        if (player.isTurnedOver()) {
          return false;
        }
      },
      cardRespondable(card, player) {
        if (player.isTurnedOver()) {
          return false;
        }
      },
      cardSavable(card, player) {
        if (player.isTurnedOver()) {
          return false;
        }
      }
    },
    trigger: { global: "phaseBeginStart" },
    filter(event, player) {
      return player != event.player && !event.player._trueMe && !player.getStorage("yuu_lveduo").includes(event.player) && !player.isTurnedOver() && !player.hasSkill("yuu_lveduo4");
    },
    charlotte: true,
    check(event, player) {
      if (get.attitude(player, event.player) > 0) {
        return false;
      }
      if (event.player.hasJudge("lebu") || !event.player.needsToDiscard()) {
        return false;
      }
      return true;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.turnOver();
      if (player.isTurnedOver()) {
        player.addTempSkill("yuu_lveduo4", "roundStart");
        if (!player.storage.yuu_lveduo) {
          player.storage.yuu_lveduo = [];
        }
        player.storage.yuu_lveduo.push(trigger.player);
        trigger.player._trueMe = player;
        game.addGlobalSkill("autoswap");
        if (trigger.player == game.me) {
          game.notMe = true;
          if (!_status.auto) {
            ui.click.auto();
          }
        }
        player.addSkill("yuu_lveduo2");
        trigger.player.addSkill("yuu_lveduo3");
      }
    }
  },
  yuu_lveduo2: {
    trigger: {
      player: "turnOverEnd"
    },
    lastDo: true,
    charlotte: true,
    forceDie: true,
    forced: true,
    silent: true,
    filter(event, player) {
      return !player.isTurnedOver();
    },
    async content(event, trigger, player) {
      const target = game.findPlayer((current) => current._trueMe == player);
      if (!target) {
        player.removeSkill("yuu_lveduo2");
        return;
      }
      if (target == game.me) {
        if (!game.notMe) {
          game.swapPlayerAuto(target._trueMe);
        } else {
          delete game.notMe;
        }
        if (_status.auto) {
          ui.click.auto();
        }
      }
      delete target._trueMe;
      target.removeSkill("yuu_lveduo3");
      const skills2 = target.getStockSkills(true, true).filter((skill) => {
        const info = get.info(skill);
        return info && info.charlotte == true;
      });
      if (skills2.length) {
        target.removeSkills(skills2);
        player.addSkills(skills2);
        lib.translate.yuu_lveduo_info = lib.translate.yuu_lveduo_full_info;
      }
      if (target.name == "key_yusa") {
        delete target.storage.dualside;
        target.storage.dualside_over = true;
        target.unmarkSkill("dualside");
        target.removeSkill("dualside");
      } else if (target.name == "key_misa") {
        delete target.storage.dualside;
        target.storage.dualside_over = true;
        target.unmarkSkill("dualside");
        target.reinit("key_misa", "key_yusa");
        target.removeSkill("yusa_misa");
        target.removeSkill("dualside");
        target.turnOver(false);
      }
      player.removeSkill("yuu_lveduo2");
    }
  },
  yuu_lveduo3: {
    trigger: {
      player: ["phaseAfter", "dieAfter"],
      global: "phaseBefore"
    },
    lastDo: true,
    charlotte: true,
    forceDie: true,
    forced: true,
    silent: true,
    async content(event, trigger, player) {
      player.removeSkill("yuu_lveduo3");
    },
    onremove(player) {
      if (player._trueMe && player._trueMe.isTurnedOver()) {
        player._trueMe.turnOver();
      }
    }
  },
  yuu_lveduo4: { charlotte: true },
  //松下五段
  godan_yuanyi: {
    trigger: { player: "phaseBegin" },
    forced: true,
    async content(event, trigger, player) {
      const num = game.roundNumber;
      if (num && typeof num == "number") {
        await player.draw(Math.min(3, num));
      }
      trigger.phaseList.splice(trigger.num, 0, `phaseUse|${event.name}`);
    }
  },
  godan_feiqu: {
    inherit: "doruji_feiqu"
  },
  godan_xiaoyuan: {
    trigger: { player: "changeHp" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "soil",
    filter(event, player) {
      return event.num < 0 && player.hp < 4;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp(3);
      await player.draw(3);
      await player.removeSkills("godan_feiqu");
    },
    ai: {
      combo: "godan_feiqu",
      halfneg: true
    }
  },
  //游佐
  abyusa_jueqing: {
    audio: 2,
    trigger: { source: "damageBegin2" },
    skillAnimation: true,
    animationColor: "water",
    filter(event, player) {
      return player != event.player && !player.storage.abyusa_jueqing_rewrite;
    },
    prompt2(event, player) {
      let num = get.cnNumber(2 * event.num, true);
      return "\u4EE4\u5373\u5C06\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3\u7FFB\u500D\u81F3" + num + "\u70B9\uFF0C\u5E76\u4EE4\u81EA\u5DF1\u5931\u53BB" + get.cnNumber(event.num) + "\u70B9\u4F53\u529B";
    },
    check(event, player) {
      return player.hp > event.num && event.player.hp > event.num && !event.player.hasSkillTag("filterDamage", null, {
        player,
        card: event.card
      }) && get.attitude(player, event.player) < 0;
    },
    locked(skill, player) {
      return player && player.storage.abyusa_jueqing_rewrite;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.loseHp(trigger.num);
      trigger.num *= 2;
      player.storage.abyusa_jueqing_rewrite = true;
    },
    derivation: "abyusa_jueqing_rewrite",
    group: "abyusa_jueqing_rewrite",
    subSkill: {
      rewrite: {
        audio: "abyusa_jueqing",
        trigger: { source: "damageBefore" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return player.storage.abyusa_jueqing_rewrite == true;
        },
        check() {
          return false;
        },
        async content(event, trigger, player) {
          trigger.cancel();
          await trigger.player.loseHp(trigger.num);
        },
        ai: {
          jueqing: true,
          skillTagFilter(player) {
            return player.storage.abyusa_jueqing_rewrite == true;
          }
        }
      }
    }
  },
  abyusa_dunying: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    forced: true,
    filter(event, player) {
      return player.isDamaged();
    },
    async content(event, trigger, player) {
      await player.draw(player.getDamagedHp());
    },
    mod: {
      globalTo(from, to, num) {
        return num + to.getDamagedHp();
      }
    }
  },
  //水濑秋子
  akiko_dongcha: {
    trigger: { global: "phaseBefore" },
    forced: true,
    filter(event, player) {
      return get.mode() == "identity" && game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      const func = function() {
        game.countPlayer((current) => {
          current.setIdentity();
        });
      };
      if (player == game.me) {
        func();
      } else if (player.isOnline()) {
        player.send(func);
      }
      if (!player.storage.zhibi) {
        player.storage.zhibi = [];
      }
      player.storage.zhibi.addArray(game.players);
    },
    ai: {
      viewHandcard: true,
      skillTagFilter(player, tag, arg) {
        if (player == arg) {
          return false;
        }
      }
    }
  },
  //美坂香里
  kaori_siyuan: {
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he", lib.skill.kaori_siyuan.filterCard);
    },
    filterCard(card) {
      return ["equip", "delay"].includes(get.type(card));
    },
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      card = ui.selected.cards[0];
      if (get.type(card) == "delay") {
        return target.canAddJudge({ name: get.name(card, player) });
      }
      return target.canEquip(card);
    },
    discard: false,
    lose: false,
    prepare: "give",
    async content(event, trigger, player) {
      const { cards, target } = event;
      const card = cards[0];
      if (get.type(card) == "equip") {
        await target.equip(card);
      } else {
        await target.addJudge(get.name(card, player), [card]);
      }
      const list = [];
      for (const i of lib.inpile) {
        const type = get.type(i);
        if (type == "basic" || type == "trick") {
          list.push([type, "", i]);
        }
        if (i == "sha") {
          for (const j of lib.inpile_nature) {
            list.push([type, "", i, j]);
          }
        }
      }
      const result = await player.chooseButton(["\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF1F", [list, "vcard"]]).set(
        "filterButton",
        (button) => player.hasUseTarget({
          name: button.link[2],
          nature: button.link[3],
          isCard: true
        })
      ).set(
        "ai",
        (button) => player.getUseValue({
          name: button.link[2],
          nature: button.link[3],
          isCard: true
        })
      ).forResult();
      if (result.bool) {
        await player.chooseUseTarget(true, {
          name: result.links[0][2],
          nature: result.links[0][3],
          isCard: true
        });
      }
    },
    ai: {
      basic: {
        order: 10
      },
      result: {
        target(player, target) {
          let card = ui.selected.cards[0];
          if (card) {
            return get.effect(target, card, target, target);
          }
          return 0;
        }
      }
    }
  },
  //美坂栞
  shiori_huijuan: {
    trigger: { global: "phaseJieshuBegin" },
    locked: true,
    filter(event, player) {
      return event.player != player && event.player.getHistory("useCard", function(evt) {
        return evt.isPhaseUsing() && ["basic", "trick"].includes(get.type(evt.card)) && player.hasUseTarget({
          name: evt.card.name,
          nature: evt.card.nature,
          isCard: true
        });
      }).length > 0;
    },
    async cost(event, trigger, player) {
      const list = [];
      trigger.player.getHistory("useCard", function(evt) {
        if (!evt.isPhaseUsing() || !["basic", "trick"].includes(get.type(evt.card))) {
          return;
        }
        if (evt.card.name == "sha" && evt.card.nature) {
          list.add("sha:" + evt.card.nature);
        } else {
          list.add(evt.card.name);
        }
      });
      for (let i = 0; i < list.length; i++) {
        if (list[i].indexOf("sha:") == 0) {
          list[i] = ["\u57FA\u672C", "", "sha", list[i].slice(4)];
        } else {
          list[i] = [get.type(list[i]), "", list[i]];
        }
      }
      const result = await player.chooseButton([get.prompt(event.skill), [list, "vcard"]]).set("filterButton", (button) => {
        return player.hasUseTarget({
          name: button.link[2],
          nature: button.link[3],
          isCard: true
        });
      }).set("ai", (button) => {
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3],
          isCard: true
        });
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          cost_data: {
            card: {
              name: result.links[0][2],
              nature: result.links[0][3],
              isCard: true
            }
          }
        };
      }
    },
    async content(event, trigger, player) {
      player.chooseUseTarget(true, event.cost_data.card);
      player.getStat("skill").shiori_huijuan = 1;
    },
    group: "shiori_huijuan_discard"
  },
  shiori_huijuan_discard: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      let num = 0;
      let stat = player.stat;
      for (let i = stat.length - 2; i--; i >= 0) {
        if (stat[i].isMe) {
          break;
        }
        if (stat[i].skill && stat[i].skill.shiori_huijuan) {
          num++;
        }
      }
      return num >= Math.max(2, game.countPlayer() / 2);
    },
    forced: true,
    async content(event, trigger, player) {
      let result;
      if (player.countDiscardableCards(player, "ej")) {
        result = await player.discardPlayerCard(player, "ej").set("ai", (button) => {
          let card = button.link;
          let player2 = _status.event.player;
          if (get.position(card) == "j") {
            return 7 + Math.random();
          }
          return 4 + player2.needsToDiscard() - get.value(card);
        }).forResult();
      } else {
        result = { bool: false };
      }
      if (!result.bool) {
        player.skip("phaseUse");
      }
    }
  },
  //野村美希
  miki_shenqiang: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      await player.equip(game.createCard2("miki_hydrogladiator", "club", 6));
      await player.equip(game.createCard2("miki_binoculars", "diamond", 6));
    },
    mod: {
      canBeDiscarded(card, player, target) {
        if (get.position(card) == "e" && get.subtypes(card).some((subtype) => ["equip1", "equip5"].includes(subtype)) && player != target) {
          return false;
        }
      }
    }
  },
  miki_huanmeng: {
    inherit: "kamome_huanmeng"
  },
  miki_zhiluo: {
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return !event.player.countCards("e") && player.inRange(event.player);
    },
    locked: true,
    async cost(event, trigger, player) {
      event.result = { bool: true, cost_data: { index: 0 } };
      if (player.canUse("sha", trigger.player, false)) {
        const { index } = await player.chooseControl().set("prompt", "\u5236\u88F8\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", ["\u6478\u4E00\u5F20\u724C", "\u89C6\u4E3A\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011"]).set("ai", () => {
          if (get.effect(_status.event.getTrigger().player, { name: "sha" }, _status.event.player) > 0) {
            return 1;
          }
          return 0;
        }).forResult();
        event.result.cost_data.index = index;
      }
    },
    async content(event, trigger, player) {
      const result = event.cost_data;
      if (result.index == 0) {
        player.logSkill("miki_zhiluo");
        player.draw();
      } else {
        player.useCard({ name: "sha", isCard: true }, trigger.player, "miki_zhiluo");
      }
    }
  },
  miki_hydrogladiator_skill: {
    trigger: {
      source: "damageSource"
    },
    locked: true,
    popup: "\u6D77\u5FB7\u6D1B",
    filter(event, player) {
      return event.getParent().name == "sha" && game.hasPlayer((current) => {
        return (current == event.player || current != player && get.distance(current, event.player) <= 1) && current.countDiscardableCards(player, "he") > 0;
      });
    },
    async cost(event, trigger, player) {
      const list = [];
      const choiceList = [];
      if (trigger.player.countDiscardableCards(player, "he") > 0) {
        list.push(true);
        choiceList.push("\u5F03\u7F6E" + get.translation(trigger.player) + "\u7684\u4E24\u5F20\u724C");
      }
      if (game.hasPlayer((current) => {
        return current != player && get.distance(current, trigger.player) <= 1;
      })) {
        list.push(false);
        choiceList.push("\u5F03\u7F6E\u6240\u6709\u81F3" + get.translation(trigger.player) + "\u8DDD\u79BB\u4E3A1\u7684\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C");
      }
      let index;
      if (list.length == 1) {
        index = 0;
      } else {
        const result = await player.chooseControl().set("choiceList", choiceList).set("prompt", "\u6D77\u5FB7\u6D1B\u683C\u62C9\u8FEA\u5C14\u7279\xB7\u6539").set("ai", () => {
          const player2 = _status.event.player;
          const source = _status.event.getTrigger().player;
          const num = game.countPlayer((current) => {
            if (current != player2 && get.distance(current, source) <= 1 && current.countDiscardableCards(player2, "he") > 0) {
              return -get.sgn(get.attitude(player2, current));
            }
          });
          if (num > Math.min(2, source.countDiscardableCards(player2, "he"))) {
            return 1;
          }
          return 0;
        }).forResult();
        index = result.index;
      }
      if (list[index]) {
        event.result = {
          bool: true,
          cost_data: { type: "single" },
          targets: [trigger.player]
        };
      } else {
        event.result = {
          bool: true,
          cost_data: { type: "multiple" },
          targets: game.filterPlayer((current) => {
            return current != player && get.distance(current, trigger.player) <= 1;
          }).sortBySeat()
        };
      }
    },
    async content(event, trigger, player) {
      if (event.cost_data.type == "single") {
        await player.discardPlayerCard(event.targets[0], "he", 2, true);
        return;
      }
      for (const target of event.targets) {
        if (target.countDiscardableCards(player, "he") > 0) {
          await player.discardPlayerCard(target, "he", true);
        }
      }
    }
  },
  miki_binoculars: {
    locked: true,
    ai: {
      viewHandcard: true,
      skillTagFilter(player, tag, arg) {
        if (player == arg) {
          return false;
        }
      }
    }
  },
  //关根诗织&入江美雪
  shiorimiyuki_banyin: {
    audio: 2,
    trigger: { player: ["damageEnd", "recoverEnd"] },
    filter(event, player) {
      return game.hasPlayer((current) => {
        return current != player && current.isDamaged();
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B", lib.filter.notMe).set("ai", (target) => {
        let player2 = _status.event.player;
        return get.recoverEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.recover();
    }
  },
  shiorimiyuki_tingxian: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      const { control, index } = await player.chooseControl("\u4E00\u5F20", "\u4E24\u5F20", "\u4E09\u5F20", "cancel2").set("prompt", get.prompt2(event.skill)).set("ai", () => {
        let player2 = _status.event.player;
        let max = Math.min(player2.hp + 1, player2.maxHp);
        let min = Math.min(Math.max(max - 2, max - player2.hp), 3);
        if (min) {
          return min - 1;
        }
        return 3;
      }).forResult();
      if (control != "cancel2") {
        event.result = { bool: true, cost_data: index };
      }
    },
    async content(event, trigger, player) {
      let num = 1 + event.cost_data;
      await player.draw(num).set("gaintag", ["shiorimiyuki_tingxian"]);
      await player.recover();
      player.addTempSkill("shiorimiyuki_tingxian2", "phaseUseAfter");
    },
    group: "shiorimiyuki_tingxian1"
  },
  shiorimiyuki_tingxian1: { audio: true },
  shiorimiyuki_tingxian2: {
    audio: true,
    trigger: { player: "phaseUseEnd" },
    forced: true,
    charlotte: true,
    mod: {
      aiOrder(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("shiorimiyuki_tingxian")) {
          return num + 2;
        }
      },
      aiValue(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("shiorimiyuki_tingxian")) {
          return 0;
        }
      }
    },
    filter(event, player) {
      return player.countCards("h", (card) => {
        return card.hasGaintag("shiorimiyuki_tingxian");
      }) > 0;
    },
    async content(event, trigger, player) {
      player.removeGaintag("shiorimiyuki_tingxian");
      await player.loseHp(
        player.countCards("h", (card) => card.hasGaintag("shiorimiyuki_tingxian"))
      );
    }
  },
  //中津静流
  shizuru_nianli: {
    enable: "chooseToUse",
    charlotte: true,
    prompt: "\u5C55\u793A\u4E00\u5F20\u2666/\u2663/\u2665/\u2660\u624B\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u96F7\u3010\u6740\u3011/\u3010\u95EA\u3011/\u3010\u6843\u3011/\u3010\u65E0\u61C8\u53EF\u51FB\u3011",
    viewAs(cards, player) {
      let name = false;
      let nature = null;
      switch (get.suit(cards[0], player)) {
        case "club":
          name = "shan";
          break;
        case "diamond":
          name = "sha";
          nature = "thunder";
          break;
        case "spade":
          name = "wuxie";
          break;
        case "heart":
          name = "tao";
          break;
      }
      if (name) {
        return { name, nature, isCard: true };
      }
      return null;
    },
    check(card) {
      let player = _status.event.player;
      if (_status.event.type == "phase") {
        let max = 0;
        let name2;
        let list = ["sha", "tao"];
        let map = { sha: "diamond", tao: "heart" };
        for (let i = 0; i < list.length; i++) {
          let name = list[i];
          if (player.countCards("h", (card2) => {
            return get.suit(card2, player) == map[name];
          }) > 0 && player.getUseValue({
            name,
            nature: name == "sha" ? "fire" : null
          }) > 0) {
            let temp = get.order({
              name,
              nature: name == "sha" ? "fire" : null
            });
            if (temp > max) {
              max = temp;
              name2 = map[name];
            }
          }
        }
        if (name2 == get.suit(card, player)) {
          return 1;
        }
        return 0;
      }
      return 1;
    },
    ignoreMod: true,
    filterCard(card, player, event) {
      event = event || _status.event;
      let filter = event._backup.filterCard;
      let name = get.suit(card, player);
      if (name == "club" && filter({ name: "shan" }, player, event)) {
        return true;
      }
      if (name == "diamond" && filter({ name: "sha", nature: "thunder" }, player, event)) {
        return true;
      }
      if (name == "spade" && filter({ name: "wuxie" }, player, event)) {
        return true;
      }
      if (name == "heart" && filter({ name: "tao" }, player, event)) {
        return true;
      }
      return false;
    },
    filter(event, player) {
      if (player.hasSkill("shizuru_nianli_round")) {
        return false;
      }
      let filter = event.filterCard;
      if (filter({ name: "sha", nature: "thunder" }, player, event) && player.countCards("h", { suit: "diamond" })) {
        return true;
      }
      if (filter({ name: "shan" }, player, event) && player.countCards("h", { suit: "club" })) {
        return true;
      }
      if (filter({ name: "tao" }, player, event) && player.countCards("h", { suit: "heart" })) {
        return true;
      }
      if (filter({ name: "wuxie" }, player, event) && player.countCards("h", { suit: "spade" })) {
        return true;
      }
      return false;
    },
    log: false,
    async precontent(event, trigger, player) {
      player.logSkill("shizuru_nianli");
      player.addTempSkill("shizuru_nianli_clear");
      player.addTempSkill("shizuru_nianli_round", "roundStart");
      player.showCards(get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5FF5\u529B\u3011", event.result.cards.slice(0));
      event.result.card.cards = [];
      event.result.cards = [];
      delete event.result.card.suit;
      delete event.result.card.number;
      event.getParent().addCount = false;
      event.getParent().shizuru_nianli = true;
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        if (player.hasSkill("shizuru_nianli_round")) {
          return false;
        }
        let name;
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
        if (!player.countCards("h", { suit: name })) {
          return false;
        }
      },
      order(item, player) {
        if (player && _status.event.type == "phase") {
          let max = 0;
          let list = ["sha", "tao"];
          let map = { sha: "diamond", tao: "heart" };
          for (let i = 0; i < list.length; i++) {
            let name = list[i];
            if (player.countCards("h", (card) => {
              return get.suit(card, player) == map[name];
            }) > 0 && player.getUseValue({
              name,
              nature: name == "sha" ? "thunder" : null
            }) > 0) {
              let temp = get.order({
                name,
                nature: name == "sha" ? "thunder" : null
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
      if (name == "wuxie") {
        return player.countCards("h", (card) => {
          return _status.connectMode || get.suit(card) == "spade";
        }) > 0 && !player.hasSkill("shizuru_nianli_round");
      }
      if (name == "tao") {
        return player.countCards("h", { suit: "heart" }) > 0 && !player.hasSkill("shizuru_nianli_round");
      }
      return false;
    },
    subSkill: {
      round: {
        charlotte: true,
        mark: true,
        intro: { content: "\u672C\u8F6E\u5DF2\u53D1\u52A8" }
      },
      clear: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        lastDo: true,
        silent: true,
        filter(event, player) {
          return event.getParent().shizuru_nianli == true;
        },
        async content(event, trigger, player) {
          player.getHistory("useCard").remove(trigger);
        }
      }
    }
  },
  shizuru_benzhan: {
    trigger: { global: ["useCard", "respond"] },
    usable: 1,
    filter(event, player) {
      return Array.isArray(event.respondTo) && event.respondTo[0] != event.player && [event.respondTo[0], event.player].includes(player);
    },
    async cost(event, trigger, player) {
      event.type = get.type(trigger.card) == "basic";
      let prompt = event.type ? "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E24\u5F20\u724C\u6216\u5F03\u7F6E\u4E24\u5F20\u724C" : "\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3";
      event.result = await player.chooseTarget(get.prompt(event.skill), prompt).set("ai", function(target) {
        let player2 = _status.event.player;
        if (_status.event.getParent().type) {
          let att = get.attitude(player2, target);
          if (target.hasSkillTag("nogain")) {
            return -att;
          }
          if (target.countCards("he") == 1 && att < 0) {
            att /= 2;
          }
          return Math.abs(att) * (1 + 0.1 * Math.min(0, 5 - target.countCards("h")));
        }
        return Math.max(get.recoverEffect(target, player2, player2), get.damageEffect(target, player2, player2));
      }).forResult();
    },
    async content(event, trigger, player) {
      const type = get.type(trigger.card) == "basic";
      const target = event.targets[0];
      const trans = get.translation(target);
      let list;
      if (type) {
        if (!target.countCards("he")) {
          target.draw(2);
          player.addExpose(0.2);
          return;
        }
        list = ["\u4EE4" + trans + "\u6478\u4E24\u5F20\u724C", "\u4EE4" + trans + "\u5F03\u7F6E\u4E24\u5F20\u724C"];
      } else {
        if (target.isHealthy()) {
          target.damage();
          player.addExpose(0.2);
          return;
        }
        list = ["\u4EE4" + trans + "\u56DE\u590D1\u70B9\u4F53\u529B", "\u5BF9" + trans + "\u9020\u62101\u70B9\u4F24\u5BB3"];
      }
      const result = await player.chooseControl().set("choiceList", list).set(
        "choice",
        (() => {
          if (type) {
            return get.attitude(player, target) > 0 ? 0 : 1;
          }
          return get.recoverEffect(target, player, player) > get.damageEffect(target, player, player) ? 0 : 1;
        })()
      ).set("ai", () => _status.event.choice).forResult();
      player.addExpose(0.2);
      if (type) {
        if (result.index == 0) {
          await target.draw(2);
        } else {
          await target.chooseToDiscard(2, "he", true);
        }
      } else {
        if (result.index == 0) {
          await target.recover();
        } else {
          await target.damage();
        }
      }
    }
  },
  //岬镜子
  kyoko_juwu: {
    trigger: {
      global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter", "equipAfter"]
    },
    filter(event, player) {
      if (player == _status.currentPhase) {
        return false;
      }
      let cards = event.getd();
      if (!cards.length) {
        return false;
      }
      cards.removeArray(event.getd(player));
      for (const card of cards) {
        if (get.position(card, true) == "d" && get.type(card, null, false) == "equip") {
          return true;
        }
      }
      return false;
    },
    autodelay(event, player) {
      return event.delay === false;
    },
    async cost(event, trigger, player) {
      let cards = trigger.getd();
      cards.removeArray(trigger.getd(player));
      cards = cards.filter((card) => {
        if (get.position(card, true) == "d" && get.type(card, null, false) == "equip") {
          return true;
        }
      });
      const result = await player.chooseButton([get.prompt(event.skill), cards], [1, cards.length]).set("ai", () => {
        return 1;
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          cards: result.links
        };
      }
    },
    async content(event, trigger, player) {
      await player.gain(event.cards, "gain2", "log");
    }
  },
  kyoko_zhengyi: {
    locked: true,
    group: ["kyoko_jingce", "kyoko_shelie", "kyoko_zhiheng"],
    count(player) {
      let list = [];
      player.countCards("e", (card) => {
        list.add(get.suit(card, player));
      });
      return list.length;
    }
  },
  kyoko_jingce: {
    trigger: { player: ["phaseUseEnd", "phaseJieshuBegin"] },
    filter(event, player) {
      let num = lib.skill.kyoko_zhengyi.count(player);
      if (!num || event.name == "phaseUse" == num > 3) {
        return false;
      }
      return player.getHistory("useCard", function(evt) {
        return event.name != "phaseUse" || evt.getParent("phaseUse") == event;
      }).length >= player.hp;
    },
    frequent: true,
    async content(event, trigger, player) {
      if (trigger.name == "phaseUse") {
        await player.draw(2);
        return;
      }
      const history = player.getHistory("useCard");
      const list = [];
      for (const i of history) {
        list.add(get.suit(i.card));
        if (list.length >= player.hp) {
          break;
        }
      }
      if (list.length >= player.hp) {
        const next1 = player.phaseDraw();
        event.next.remove(next1);
        trigger.getParent().next.push(next1);
        const next2 = player.phaseUse();
        event.next.remove(next2);
        trigger.getParent().next.push(next2);
      } else {
        const result = await player.chooseControl("\u6478\u724C\u9636\u6BB5", "\u51FA\u724C\u9636\u6BB5").set("prompt", "\u7CBE\u7B56\uFF1A\u9009\u62E9\u8981\u6267\u884C\u7684\u989D\u5916\u9636\u6BB5").forResult();
        if (result.index == 0) {
          const next = player.phaseDraw();
          event.next.remove(next);
          trigger.getParent().next.push(next);
        } else {
          const next = player.phaseUse();
          event.next.remove(next);
          trigger.getParent().next.push(next);
        }
      }
    }
  },
  kyoko_shelie: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return !event.numFixed && lib.skill.kyoko_zhengyi.count(player) > 1;
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      event.cards = get.cards(5);
      game.cardsGotoOrdering(event.cards);
      event.videoId = lib.status.videoId++;
      game.broadcastAll(
        function(player2, id, cards) {
          let str;
          if (player2 == game.me && !_status.auto) {
            str = "\u6D89\u730E\uFF1A\u83B7\u53D6\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u724C";
          } else {
            str = "\u6D89\u730E";
          }
          let dialog = ui.create.dialog(str, cards);
          dialog.videoId = id;
        },
        player,
        event.videoId,
        event.cards
      );
      event.time = get.utc();
      game.addVideo("showCards", player, ["\u6D89\u730E", get.cardsInfo(event.cards)]);
      game.addVideo("delay", null, 2);
      const result = await player.chooseButton([0, 5], true).set("dialog", event.videoId).set("filterButton", function(button) {
        for (let i = 0; i < ui.selected.buttons.length; i++) {
          if (get.suit(ui.selected.buttons[i].link) == get.suit(button.link)) {
            return false;
          }
        }
        return true;
      }).set("ai", (button) => {
        return get.value(button.link, _status.event.player);
      }).forResult();
      if (result.bool && result.links) {
        event.cards2 = result.links;
      } else {
        event.finish();
      }
      let time = 1e3 - (get.utc() - event.time);
      if (time > 0) {
        await game.delayx(time / 1e3);
      }
      game.broadcastAll("closeDialog", event.videoId);
      let cards2 = event.cards2;
      player.gain(cards2, "log", "gain2");
    }
  },
  kyoko_zhiheng: {
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filter(event, player) {
      return lib.skill.kyoko_zhengyi.count(player) > 2;
    },
    prompt() {
      let str = "\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u6478\u7B49\u91CF\u7684\u724C";
      if (lib.skill.kyoko_zhengyi.count(_status.event.player) > 3) {
        str += "\uFF0C\u82E5\u5F03\u7F6E\u4E86\u6240\u6709\u624B\u724C\u5219\u591A\u6478\u4E00\u5F20\u724C\u3002";
      }
      return str;
    },
    filterCard: lib.filter.cardDiscardable,
    discard: false,
    lose: false,
    delay: false,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    check(card) {
      let player = _status.event.player;
      if (get.position(card) == "h") {
        return 8 - get.value(card);
      }
      if (get.position(card) == "e") {
        let subs = get.subtypes(card);
        if (subs.includes("equip2") || subs.includes("equip3")) {
          return player.getHp() - get.value(card);
        }
      }
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards } = event;
      await player.discard(cards);
      let num = 1;
      const hs = player.getCards("h");
      if (hs.length && lib.skill.kyoko_zhengyi.count(player) >= 4) {
        for (let i = 0; i < hs.length; i++) {
          if (!cards.includes(hs[i])) {
            num = 0;
            break;
          }
        }
      } else {
        num = 0;
      }
      await player.draw(num + cards.length);
    },
    ai: {
      order: 1,
      result: {
        player: 1
      }
    }
  },
  //音无结弦（3v3）
  yuzuru_bujin: {
    global: "yuzuru_bujin2",
    trigger: { global: "phaseDrawBegin" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return event.player != player && event.player.isFriendOf(player);
    },
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  yuzuru_bujin2: {
    mod: {
      globalFrom(from, to, num) {
        return num - game.countPlayer((current) => {
          return current != from && current.hasSkill("yuzuru_bujin") && current.isFriendOf(from);
        });
      }
    }
  },
  //西园美鱼
  mio_tuifu: {
    trigger: { global: "damageBegin1" },
    forced: true,
    filter(event, player) {
      return event.source && event.source.sameSexAs(event.player);
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  mio_tishen: {
    trigger: { player: "phaseZhunbeiBegin" },
    limited: true,
    forceunique: true,
    charlotte: true,
    skillAnimation: true,
    animationColor: "water",
    filter(event, player) {
      return player.isDamaged();
    },
    check(event, player) {
      if (![player.name1, player.name2].includes("key_mio")) {
        return false;
      }
      return player.hp <= 1 || player.getDamagedHp() > 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = player.maxHp - player.hp;
      await player.recover(num);
      await player.draw(num);
      if (_status.characterlist && _status.characterlist.includes("key_midori")) {
        player.reinitCharacter("key_mio", "key_midori", false);
      }
    }
  },
  //西园美鸟
  midori_nonghuan: {
    enable: "phaseUse",
    usable(skill, player) {
      return player.hp;
    },
    charlotte: true,
    filter(event, player) {
      return game.hasPlayer((target) => lib.skill.midori_nonghuan.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      let stat = player.getStat("midori_nonghuan");
      return target != player && (!stat || !stat.includes(target)) && target.countGainableCards(player, "hej") > 0;
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const stat = player.getStat();
      if (!stat.midori_nonghuan) {
        stat.midori_nonghuan = [];
      }
      stat.midori_nonghuan.push(target);
      await player.gainPlayerCard(target, "hej", true);
      await player.draw();
      if (player.countCards("he") > 0) {
        const result = await player.chooseCard("he", true, "\u4EA4\u7ED9" + get.translation(target) + "\u4E00\u5F20\u724C").forResult();
        await player.give(result.cards, target);
      }
      const cardHistory = game.getGlobalHistory("cardMove");
      for (let i = 0; i < cardHistory.length; i++) {
        if (cardHistory[i].getParent("midori_nonghuan") == event) {
          cardHistory.splice(i--, 1);
        }
      }
      game.countPlayer2((current) => {
        const loseHistory = current.getHistory("lose");
        for (let i = 0; i < loseHistory.length; i++) {
          if (loseHistory[i].getParent("midori_nonghuan") == event) {
            loseHistory.splice(i--, 1);
          }
        }
        const gainHistory = current.getHistory("gain");
        for (let i = 0; i < gainHistory.length; i++) {
          if (gainHistory[i].getParent("midori_nonghuan") == event) {
            gainHistory.splice(i--, 1);
          }
        }
      });
    },
    ai: {
      order: 9,
      result: {
        player() {
          return lib.card.shunshou.ai.result.player.apply(this, arguments);
        },
        target() {
          return lib.card.shunshou.ai.result.target.apply(this, arguments);
        }
      }
    }
  },
  midori_tishen: {
    trigger: { player: "phaseZhunbeiBegin" },
    limited: true,
    charlotte: true,
    forceunique: true,
    skillAnimation: true,
    animationColor: "water",
    filter(event, player) {
      return player.isDamaged();
    },
    check(event, player) {
      if (![player.name1, player.name2].includes("key_midori")) {
        return false;
      }
      return player.hp <= 1 || player.getDamagedHp() > 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = player.maxHp - player.hp;
      await player.recover(num);
      await player.draw(num);
      if (_status.characterlist && _status.characterlist.includes("key_mio")) {
        player.reinitCharacter("key_midori", "key_mio", false);
      }
    }
  },
  //立华奏
  kanade_mapo: {
    audio: 2,
    derivation: "mapodoufu",
    enable: "chooseToUse",
    viewAs: { name: "mapodoufu" },
    filterCard: { suit: "heart" },
    viewAsFilter(player) {
      return player.countCards("hes", { suit: "heart" }) > 0;
    },
    position: "hes",
    mod: {
      selectTarget(card, player, range) {
        if (card.name == "mapodoufu" && range[1] != -1) {
          range[1]++;
        }
      }
    },
    check(card) {
      let player = _status.event.player;
      if (game.countPlayer((current) => {
        return player.canUse("mapodoufu", current) && get.effect(current, { name: "mapodoufu" }, player, player) > 0;
      }) > 1) {
        return 6 - get.value(card);
      }
      return 4 - get.value(card);
    }
  },
  kanade_benzhan: {
    audio: 3,
    trigger: { global: ["useCard", "respond"] },
    usable: 1,
    filter(event, player) {
      return Array.isArray(event.respondTo) && event.respondTo[0] != event.player && [event.respondTo[0], event.player].includes(player);
    },
    async cost(event, trigger, player) {
      event.type = get.type(trigger.card) == "basic";
      let prompt = event.type ? "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E24\u5F20\u724C\u6216\u5F03\u7F6E\u4E24\u5F20\u724C" : "\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3";
      event.result = await player.chooseTarget(get.prompt(event.skill), prompt).set("ai", function(target) {
        let player2 = _status.event.player;
        if (_status.event.getParent().type) {
          let att = get.attitude(player2, target);
          if (target.hasSkillTag("nogain")) {
            return -att;
          }
          if (target.countCards("he") == 1 && att < 0) {
            att /= 2;
          }
          return Math.abs(att) * (1 + 0.1 * Math.min(0, 5 - target.countCards("h")));
        }
        return Math.max(get.recoverEffect(target, player2, player2), get.damageEffect(target, player2, player2));
      }).forResult();
    },
    async content(event, trigger, player) {
      const type = get.type(trigger.card) == "basic";
      const target = event.targets[0];
      const trans = get.translation(target);
      let list;
      if (type) {
        if (!target.countCards("he")) {
          target.draw(2);
          player.addExpose(0.2);
          return;
        }
        list = ["\u4EE4" + trans + "\u6478\u4E24\u5F20\u724C", "\u4EE4" + trans + "\u5F03\u7F6E\u4E24\u5F20\u724C"];
      } else {
        if (target.isHealthy()) {
          target.damage();
          player.addExpose(0.2);
          return;
        }
        list = ["\u4EE4" + trans + "\u56DE\u590D1\u70B9\u4F53\u529B", "\u5BF9" + trans + "\u9020\u62101\u70B9\u4F24\u5BB3"];
      }
      const result = await player.chooseControl().set("choiceList", list).set(
        "choice",
        (() => {
          if (type) {
            return get.attitude(player, target) > 0 ? 0 : 1;
          }
          return get.recoverEffect(target, player, player) > get.damageEffect(target, player, player) ? 0 : 1;
        })()
      ).set("ai", () => _status.event.choice).forResult();
      player.addExpose(0.2);
      if (type) {
        if (result.index == 0) {
          await target.draw(2);
        } else {
          await target.chooseToDiscard(2, "he", true);
        }
      } else {
        if (result.index == 0) {
          await target.recover();
        } else {
          await target.damage();
        }
      }
    }
  },
  //音无结弦
  yuzuru_wuxin: {
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterTarget() {
          if (ui.selected.cards.length) {
            return false;
          }
          return true;
        },
        filterCard() {
          if (ui.selected.targets.length) {
            return false;
          }
          return lib.filter.cardDiscardable.apply(this, arguments);
        },
        selectTarget() {
          if (!ui.selected.cards.length) {
            return [1, 1];
          }
          return [0, 0];
        },
        selectCard() {
          if (ui.selected.targets.length) {
            return [0, 0];
          }
          if (!ui.selected.cards.length) {
            return [0, 2];
          }
          return [2, 2];
        },
        prompt: get.prompt2(event.skill),
        complexCard: true,
        complexTarget: true,
        ai1(card) {
          player = _status.event.player;
          if (player.hp > 3) {
            return 0;
          }
          return player.getDamagedHp() * 2 - get.value(card);
        },
        ai2(target) {
          if (player.hp < 4 || target.hasSkillTag("nogain")) {
            return 0;
          }
          return get.attitude(_status.event.player, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      if (event.cards && event.cards.length) {
        player.discard(event.cards);
        player.recover();
      } else {
        const target = event.targets[0];
        player.loseHp();
        target.draw(2);
      }
    }
  },
  yuzuru_deyi: {
    derivation: ["yuzuru_kunfen", "yuzuru_quji", "yuzuru_wangsheng", "yuzuru_kunfen_rewrite", "yuzuru_quji_rewrite"],
    trigger: { global: "dieAfter" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "orange",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.changeSkills(["yuzuru_kunfen", "yuzuru_quji", "yuzuru_wangsheng"], ["yuzuru_wuxin"]);
      await player.loseMaxHp();
      await player.recover();
    }
  },
  yuzuru_kunfen: {
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    async content(event, trigger, player) {
      if (!player.storage._yuzuru_sss) {
        await player.loseHp();
      }
      await player.draw(2);
      if (player.countCards("he") < 2) {
        return;
      }
      const result = await player.chooseCardTarget({
        selectCard: 2,
        filterTarget: lib.filter.notMe,
        prompt: "\u662F\u5426\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E24\u5F20\u724C\uFF1F",
        position: "he",
        ai1(card) {
          const player2 = _status.event.player;
          if (player2.maxHp - player2.hp == 1 && card.name == "du") {
            return 30;
          }
          const check = player2.countCards("h") - 2;
          if (check < 1) {
            return 0;
          }
          if (player2.hp > 1 && check < 2) {
            return 0;
          }
          return get.unuseful(card) + 9;
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          if (ui.selected.cards.length == 1 && ui.selected.cards[0].name == "du") {
            return 1 - att;
          }
          return att - 2;
        }
      }).forResult();
      if (result.bool) {
        await player.give(result.cards, result.targets[0]);
      }
    }
  },
  yuzuru_quji: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filterCard: true,
    selectCard() {
      let player = _status.event.player;
      return player.getDamagedHp();
    },
    filterTarget(card, player, target) {
      return target != player && target.hp < target.maxHp;
    },
    filter(event, player) {
      return player.hp < player.maxHp;
    },
    selectTarget() {
      return [1, ui.selected.cards.length];
    },
    complexSelect: true,
    check(card) {
      if (!_status.event.player.storage._yuzuru_sss && get.color(card) == "black") {
        return -1;
      }
      return 9 - get.value(card);
    },
    line: { color: [194, 117, 92] },
    async content(event, trigger, player) {
      const { cards, target, targets } = event;
      await target.recover();
      if (target == targets[targets.length - 1] && !player.storage._yuzuru_sss) {
        for (const card of cards) {
          if (get.color(card, player) == "black") {
            await player.loseHp();
            break;
          }
        }
      }
    },
    ai: {
      result: {
        target: 1
      },
      order: 6
    }
  },
  yuzuru_wangsheng: {
    trigger: { player: "dieBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "soil",
    async content(event, trigger, player) {
      trigger.cancel();
      await player.awakenSkill(event.name);
      player.storage._yuzuru_sss = true;
      if (player.countCards("he") > 0) {
        const result = await player.chooseCardTarget({
          selectCard: [1, Infinity],
          filterTarget: lib.filter.notMe,
          prompt: "\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u6216\u70B9\u3010\u53D6\u6D88\u3011\u3002",
          position: "he",
          ai1: (card) => {
            const player2 = _status.event.player;
            if (get.suit(card, false) == "heart" && game.hasPlayer((current) => current.hasSkill("kanade_mapo") && get.attitude(player2, current) > 0)) {
              return 1;
            }
            return 0;
          },
          ai2: (kanade) => {
            if (kanade.hasSkill("kanade_mapo") && get.attitude(_status.event.player, kanade) > 0) {
              return 2;
            }
            return 0;
          },
          allowChooseAll: true
        }).forResult();
        if (result.bool) {
          await player.give(result.cards, result.targets[0]);
        }
      }
      await player.loseMaxHp();
      if (player.hp < 2) {
        await player.recover(2 - player.hp);
      }
    }
  },
  //空门苍
  ao_xishi: {
    trigger: {
      player: ["useCard", "respond"],
      target: "useCardToTargeted"
    },
    forced: true,
    filter(event, player, name) {
      return (name == "useCard" || name == "respond" || event.player != player) && get.suit(event.card) == "diamond";
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  ao_kuihun: {
    trigger: { global: "dying" },
    logTarget: "player",
    line: "thunder",
    filter(event, player) {
      return player != event.player;
    },
    async content(event, trigger, player) {
      await player.draw();
      if (!trigger.player.countCards("h")) {
        return;
      }
      const result = await player.chooseButton(["\u9009\u62E9\u4E00\u5F20\u724C\u4F5C\u4E3A\u300C\u8776\u300D", trigger.player.getCards("h")]).set("ai", (button) => {
        const val = get.buttonValue(button);
        if (get.attitude(_status.event.player, get.owner(button.link)) <= 0) {
          return 10 + val;
        }
        if (val <= 0) {
          return 20;
        }
        if (button.link.name == "tao" || button.link.name == "jiu") {
          return 0;
        }
        return 1 / val;
      }).forResult();
      if (result.bool) {
        player.addToExpansion(result.links, trigger.player, "give").set("log", false).gaintag.add("ao_diegui");
        game.log(result.links, "\u98DE\u5411\u4E86", player);
      }
    },
    locked: false,
    mod: {
      targetInRange(card, player) {
        const cardSuit = get.suit(card, false);
        const list = player.getExpansions("ao_diegui");
        for (let i = 0; i < list.length; i++) {
          if (cardSuit === "unsure" || get.suit(list[i], false) === cardSuit) {
            return true;
          }
        }
      },
      cardUsable(card, player) {
        const cardSuit = get.suit(card, false);
        const list = player.getExpansions("ao_diegui");
        for (let i = 0; i < list.length; i++) {
          if (cardSuit === "unsure" || get.suit(list[i], false) === cardSuit) {
            return Infinity;
          }
        }
      },
      maxHandcard(player, num) {
        return num + player.getExpansions("ao_diegui").length;
      }
    }
  },
  ao_shixin: {
    derivation: "ao_diegui",
    trigger: { player: "phaseZhunbeiBegin" },
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "key",
    filter(event, player) {
      let list = player.getExpansions("ao_diegui");
      let list2 = [];
      for (let i = 0; i < list.length; i++) {
        list2.add(get.suit(list[i], false));
      }
      return list2.length > 2;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.changeSkills(["ao_diegui"], ["ao_kuihun"]);
      await player.gainMaxHp();
      await player.recover();
    },
    ai: { combo: "ao_kuihun" }
  },
  ao_diegui: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.getExpansions("ao_diegui").length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u8776\u5F52", player.getExpansions("ao_diegui"), "hidden");
      },
      backup(links, player) {
        return {
          card: links,
          filterCard() {
            return false;
          },
          selectCard: -1,
          filterTarget: true,
          delay: false,
          content: lib.skill.ao_diegui.contentx,
          line: "thunder",
          ai: {
            result: {
              target(player2, target) {
                if (target != player2 && target.hasSkillTag("nogain")) {
                  return 0;
                }
                let num = 1;
                if (target.isTurnedOver()) {
                  num += 2;
                }
                if (target.isLinked()) {
                  num += 0.5;
                }
                return num;
              }
            }
          }
        };
      },
      prompt(links, player) {
        return "\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4EE4\u5176\u83B7\u5F97" + get.translation(links[0]) + "\uFF0C\u6478\u4E24\u5F20\u724C\u5E76\u5C06\u6B66\u5C06\u724C\u590D\u539F\u3002";
      }
    },
    async contentx(event, trigger, player) {
      const { target } = event;
      await player.give(lib.skill.ao_diegui_backup.card, target, "visible");
      await target.draw(2);
      await target.link(false);
      await target.turnOver(false);
    },
    intro: {
      name: "\u4E03\u5F71\u8776",
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      let cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    ai: { order: 1, result: { player: 1 } }
  },
  //直井文人
  ayato_jianshen: {
    mod: {
      cardnature(card, player) {
        if (get.name(card) == "sha") {
          return "kami";
        }
      }
    },
    ai: { threaten: 3 }
  },
  ayato_zonghuan: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const chooseResult = await player.chooseButton(["\u8BF7\u9009\u62E9" + get.translation(target) + "\u7684\u4E00\u5F20\u624B\u724C", target.getCards("h")], true).set("ai", get.buttonValue).forResult();
      if (!chooseResult.bool) {
        return;
      }
      const card = chooseResult.links[0];
      if (!lib.filter.cardEnabled(card, target)) {
        await target.lose(card, ui.discardPile);
        target.$throw(card);
        game.log(target, "\u5C06", card, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
        return;
      }
      const info = get.info(card);
      let targets2;
      let range;
      if (!info.notarget) {
        const select = get.copy(info.selectTarget);
        if (select == void 0) {
          range = [1, 1];
        } else if (typeof select == "number") {
          range = [select, select];
        } else if (get.itemtype(select) == "select") {
          range = select;
        } else if (typeof select == "function") {
          range = select(card, player);
          if (typeof range == "number") {
            range = [range, range];
          }
        }
        game.checkMod(card, target, range, "selectTarget", target);
      }
      if (info.notarget || range[1] == -1) {
        if (range[1] == -1) {
          const allTargets = game.players.slice(0);
          for (let i = 0; i < allTargets.length; i++) {
            if (!target.canUse(card, allTargets[i])) {
              allTargets.splice(i--, 1);
            }
          }
          if (!allTargets.length) {
            await target.lose(card, ui.discardPile);
            target.$throw(card);
            game.log(target, "\u5C06", card, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
            return;
          }
          targets2 = allTargets;
        } else {
          targets2 = [];
        }
        const boolResult = await player.chooseBool().set("prompt", event.prompt || "\u662F\u5426\u4EE4" + get.translation(target) + (targets2.length ? "\u5BF9" : "") + get.translation(targets2) + "\u4F7F\u7528" + get.translation(card) + "?").set("prompt2", "\u6216\u70B9\u300C\u53D6\u6D88\u300D\uFF0C\u4EE4\u5176\u5C06\u6B64\u724C\u7F6E\u5165\u5F03\u724C\u5806").set("ai", () => {
          let eff = 0;
          for (const t of targets2) {
            eff += get.effect(t, card, target, player);
          }
          return eff > 0;
        }).forResult();
        if (boolResult.bool) {
          target.useCard(card, targets2, false, "noai");
          player.draw();
        } else {
          await target.lose(card, ui.discardPile);
          target.$throw(card);
          game.log(target, "\u5C06", card, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
        }
      } else {
        const selectResult = await player.chooseTarget().set("_get_card", card).set("source", target).set("filterTarget", (card2, player2, target2) => lib.filter.filterTarget(_status.event._get_card, _status.event.source, target2)).set("ai", (target2) => {
          const evt = _status.event;
          return get.effect(target2, evt._get_card, evt.source, evt.player);
        }).set("selectTarget", () => {
          const card2 = get.card();
          const player2 = _status.event.source;
          if (card2 == void 0) {
            return;
          }
          let range2;
          const select = get.copy(get.info(card2).selectTarget);
          if (select == void 0) {
            if (get.info(card2).filterTarget == void 0) {
              return [0, 0];
            }
            range2 = [1, 1];
          } else if (typeof select == "number") {
            range2 = [select, select];
          } else if (get.itemtype(select) == "select") {
            range2 = select;
          } else if (typeof select == "function") {
            range2 = select(card2, player2);
            if (typeof range2 == "number") {
              range2 = [range2, range2];
            }
          }
          game.checkMod(card2, player2, range2, "selectTarget", player2);
          return range2;
        }).set("prompt", event.prompt || "\u9009\u62E9" + get.translation(target) + "\u4F7F\u7528" + get.translation(card) + "\u7684\u76EE\u6807").set("prompt2", "\u6216\u70B9\u300C\u53D6\u6D88\u300D\u4EE4\u5176\u5C06\u6B64\u724C\u7F6E\u5165\u5F03\u724C\u5806").forResult();
        if (selectResult.bool) {
          target.useCard(card, selectResult.targets, false, "noai");
          player.draw();
        } else {
          await target.lose(card, ui.discardPile);
          target.$throw(card);
          game.log(target, "\u5C06", card, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
        }
      }
    },
    ai: { order: 10, result: { target: -1 } }
  },
  //古河渚
  nagisa_tiandu: {
    trigger: { player: "judgeEnd" },
    charlotte: true,
    frequent(event) {
      if (event.result.card.name == "du") {
        return false;
      }
      return true;
    },
    check(event) {
      if (event.result.card.name == "du") {
        return false;
      }
      return true;
    },
    filter(event, player) {
      return get.position(event.result.card, true) == "o";
    },
    async content(event, trigger, player) {
      await player.gain(trigger.result.card, "gain2");
    }
  },
  nagisa_fuxin: {
    trigger: {
      global: ["gainAfter", "loseAfter", "loseAsyncAfter", "damageEnd"]
    },
    filterx(event, player) {
      let source = _status.currentPhase;
      if (event.name == "damage") {
        return event.player.isAlive() && event.player != source;
      } else if (event.name == "lose") {
        if (event.type != "discard" || event.player == source || event.player.isDead()) {
          return false;
        }
        if ((event.discarder || event.getParent(2).player) == event.player) {
          return false;
        }
        if (!event.getl(event.player).hs.length) {
          return false;
        }
        return true;
      } else if (event.name == "gain") {
        if (event.giver || event.getParent().name == "gift") {
          return false;
        }
        let cards = event.getg(event.player);
        if (!cards.length) {
          return false;
        }
        return game.hasPlayer(function(current) {
          if (current == event.player || current == source) {
            return false;
          }
          let hs = event.getl(current).hs;
          for (const i of hs) {
            if (cards.includes(i)) {
              return true;
            }
          }
          return false;
        });
      } else if (event.type == "gain") {
        if (event.giver || !event.player || event.player == source || event.player.isDead()) {
          return false;
        }
        let hs = event.getl(event.player);
        return game.hasPlayer(function(current) {
          if (current == event.player) {
            return false;
          }
          let cards = event.getg(current);
          for (const i of cards) {
            if (hs.includes(i)) {
              return true;
            }
          }
        });
      } else if (event.type == "discard") {
        if (!event.discarder) {
          return false;
        }
        return game.hasPlayer((current) => {
          return current != source && current != event.discarder && event.getl(current).hs.length > 0;
        });
      }
      return false;
    },
    filter(event, player, triggername, target) {
      return target.isIn();
    },
    getIndex(trigger, player, triggername) {
      if (!lib.skill.nagisa_fuxin.filterx(trigger, player)) {
        return false;
      }
      const targets = [], source = _status.currentPhase;
      if (trigger.name == "gain") {
        const cards = trigger.getg(trigger.player);
        targets.addArray(
          game.filterPlayer(function(current) {
            if (current === trigger.player || current === source) {
              return false;
            }
            const hs = trigger.getl(current).hs;
            for (const i of hs) {
              if (cards.includes(i)) {
                return true;
              }
            }
            return false;
          })
        );
      } else if (trigger.name == "loseAsync" && trigger.type == "discard") {
        targets.addArray(
          game.filterPlayer((current) => {
            return current != trigger.discarder && current != source && trigger.getl(current).hs.length > 0;
          })
        );
      } else {
        targets.push(trigger.player);
      }
      targets.sortBySeat();
      return targets;
    },
    logTarget: (event, player, triggername, target) => target,
    check(event, player, triggername, target) {
      const source = _status.currentPhase;
      if (source && source.isIn() && get.attitude(player, source) > 0) {
        return false;
      }
      return get.attitude(player, target) > 0;
    },
    async content(event, trigger, player) {
      const target = event.indexedData;
      const result = await target.judge().forResult();
      switch (result.color) {
        case "red":
          await target.draw();
          break;
        case "black": {
          const source = _status.currentPhase;
          if (source && source.isIn() && source.countCards("h") > 0) {
            source.chooseToDiscard("he", true);
          }
          break;
        }
        default:
          break;
      }
    },
    ai: { expose: 0.2 }
  },
  //冈崎朋也
  tomoya_shangxian: {
    trigger: { player: "phaseUseBegin" },
    mark: true,
    locked: true,
    intro: {
      content(s) {
        return "\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6\u59CB\u7EC8\u4ECE" + (s ? "\u987A" : "\u9006") + "\u65F6\u9488\u8BA1\u7B97";
      }
    },
    async content(event, trigger, player) {
      await player.draw();
      player.storage.tomoya_shangxian = !player.storage.tomoya_shangxian;
    },
    ai: {
      left_hand: true,
      right_hand: true,
      skillTagFilter(player, tag) {
        return Boolean(player.storage.tomoya_shangxian) === Boolean(tag === "left_hand");
      }
    }
  },
  tomoya_wangjin: {
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player != event.player && !player.hasSkill("tomoya_wangjin_" + player.inRange(event.player));
    },
    logTarget: "player",
    check(event, player) {
      let target = event.player;
      let bool = player.inRange(target);
      if (!bool) {
        if (target.hp > player.hp) {
          return get.effect(target, { name: "sha", isCard: true }, player, player) > 0;
        }
        let temp2 = target;
        while (true) {
          temp2 = temp2.getNext();
          if (temp2 == target || temp2 == _status.roundStart) {
            return true;
          }
          if (temp2 == player) {
            continue;
          }
          if (temp2.hp > player.hp && !player.inRange(temp2) && get.effect(temp2, { name: "sha", isCard: true }, player, player) > 0) {
            return false;
          }
        }
      }
      if (get.attitude(player, target) < 2) {
        return false;
      }
      if (target.hp < player.hp && !target.hasSkillTag("nogain")) {
        return true;
      }
      let temp = target;
      while (true) {
        temp = temp.getNext();
        if (temp == target || temp == _status.roundStart) {
          return true;
        }
        if (temp == player) {
          continue;
        }
        if (temp.hp < player.hp && player.inRange(temp) && get.attitude(player, target) >= 2 && !temp.hasSkillTag("nogain")) {
          return false;
        }
      }
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const bool = player.inRange(target);
      player.addTempSkill("tomoya_wangjin_" + bool, "roundStart");
      if (bool) {
        await target.draw();
      } else {
        await player.draw(2);
      }
      if (bool) {
        if (target.hp < player.hp) {
          await player.draw();
        } else {
          return;
        }
      } else {
        if (player.countDiscardableCards(target, "h") > 0) {
          await target.discardPlayerCard(player, "h", true);
        } else {
          return;
        }
      }
      if (bool) {
        const result = await player.chooseCard("h", "\u662F\u5426\u4EA4\u7ED9" + get.translation(target) + "\u4E00\u5F20\u724C\uFF1F").forResult();
        if (result.bool) {
          player.give(result.cards, target);
        }
        return;
      }
      if (player.hp >= target.hp) {
        return;
      }
      const card = { name: "sha", isCard: true };
      if (player.canUse(card, target, false)) {
        await player.useCard(card, target, false);
      }
    },
    subSkill: {
      true: { charlotte: true },
      false: { charlotte: true }
    },
    ai: { expose: 0.2 }
  },
  //野田
  noda_fengcheng: {
    audio: 2,
    trigger: {
      player: "gainAfter"
    },
    forced: true,
    filter(event, player) {
      return get.itemtype(event.source) == "player" && event.bySelf != true;
    },
    check(event, player) {
      return get.attitude(player, event.source) > 0;
    },
    logTarget: "source",
    async content(event, trigger, player) {
      await trigger.source.draw();
    },
    ai: {
      combo: "noda_xunxin",
      halfneg: true
    }
  },
  noda_xunxin: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return player.hp;
    },
    filter(event, player) {
      return game.hasPlayer((target) => lib.skill.noda_xunxin.filterTarget(null, player, target));
    },
    viewAs: {
      name: "juedou",
      isCard: true
    },
    filterTarget(card, player, target) {
      if (target.hp < player.hp) {
        return false;
      }
      return player.canUse({ name: "juedou" }, target);
    },
    selectCard: -1,
    filterCard: () => false,
    group: "noda_xunxin2"
  },
  noda_xunxin2: {
    trigger: { player: "juedouAfter" },
    popup: false,
    forced: true,
    filter(event, player) {
      if (event.target.isDead()) {
        return false;
      }
      return event.turn && event.turn.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      const giver = trigger.turn;
      const gainner = giver == player ? trigger.target : player;
      const result = await giver.chooseCard("he", true, "\u4EA4\u7ED9" + get.translation(gainner) + "\u4E00\u5F20\u724C").forResult();
      await giver.give(result.cards, gainner);
    }
  },
  //日向秀树
  hinata_qiulve: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    viewAsFilter(player) {
      return player.countCards("hes", (card) => {
        return get.type(card) != "basic";
      }) > 0;
    },
    viewAs: { name: "sha" },
    filterCard(card, player) {
      return get.type(card) != "basic";
    },
    locked: false,
    position: "hes",
    check(card) {
      let val = get.value(card);
      if (val >= 6) {
        return 0;
      }
      if (get.color(card) == "black") {
        return 12 - val;
      }
      return 6 - val;
    },
    mod: {
      targetInRange(card, player, target) {
        if (_status.event.skill == "hinata_qiulve") {
          return true;
        }
      }
    },
    group: "hinata_qiulve_clear",
    ai: {
      respondSha: true,
      skillTagFilter(player) {
        return player.countCards("hes", (card) => {
          return get.type(card) != "basic";
        }) > 0;
      }
    }
  },
  hinata_qiulve_clear: {
    trigger: { player: "useCard1" },
    firstDo: true,
    silent: true,
    filter(event, player) {
      return event.skill == "hinata_qiulve";
    },
    async content(event, trigger, player) {
      if (get.color(trigger.card) == "red") {
        trigger.directHit.addArray(game.players);
      } else if (trigger.addCount !== false) {
        trigger.addCount = false;
        const stat = player.getStat().card;
        const name = trigger.card.name;
        if (typeof stat[name] == "number") {
          stat[name]--;
        }
      }
    }
  },
  hinata_ehou: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    //这个也是chooseToUse 改不了
    direct: true,
    filter(event, player) {
      return player != event.player && event.targets && event.targets.includes(player) && (_status.connectMode || player.hasSha());
    },
    clearTime: true,
    async content(event, trigger, player) {
      const result = await player.chooseToUse({
        logSkill: "hinata_ehou",
        preTarget: trigger.player,
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u627C\u5589\u3011\uFF0C\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F",
        filterCard(card, player2) {
          return get.name(card) == "sha" && lib.filter.filterCard.apply(this, arguments);
        },
        filterTarget(card, player2, target) {
          return target == _status.event.preTarget && lib.filter.filterTarget.apply(this, arguments);
        },
        addCount: false
      }).forResult();
      if (result.bool && player.getHistory("sourceDamage", function(evt) {
        return evt.getParent(4) == event;
      }).length) {
        await player.draw();
      }
    }
  },
  //高桥久子
  hisako_yinbao: {
    audio: 2,
    trigger: { player: ["damageEnd", "recoverAfter"] },
    async content(event, trigger, player) {
      const judgeResult = await player.judge(function(card) {
        return get.suit(card) == "spade" ? 2 : -2;
      }).set("judge2", (result2) => result2.bool).forResult();
      if (!judgeResult.bool || !game.hasPlayer((current) => current != player)) {
        return;
      }
      const result = await player.chooseTarget(lib.filter.notMe, true, "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5BF9\u5176\u9020\u62101\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3").set("ai", (target2) => {
        let player2 = _status.event.player;
        return get.damageEffect(target2, player2, player2, "thunder");
      }).forResult();
      if (!result.bool || !result.targets || !result.targets.length) {
        return;
      }
      const target = result.targets[0];
      player.addExpose(0.2);
      player.line(target, "thunder");
      await target.damage("thunder");
    }
  },
  hisako_zhuanyun: {
    trigger: { player: "judgeBegin" },
    forced: true,
    charlotte: true,
    silent: true,
    filter(event, player) {
      return !event.directresult;
    },
    async content(event, trigger, player) {
      let tempcard = false;
      let temp = -Infinity;
      for (let i = 0; i < ui.cardPile.childElementCount; i++) {
        const card = ui.cardPile.childNodes[i];
        const temp2 = trigger.judge(card);
        if (temp2 > temp) {
          tempcard = card;
          temp = temp2;
        }
      }
      if (tempcard) {
        trigger.directresult = tempcard;
      }
    },
    ai: { luckyStar: true }
  },
  //直枝理树
  riki_spwenji: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => {
        return current != player && current.countCards("he");
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return target != player2 && target.countCards("he");
      }).set("ai", (target) => {
        let att = get.attitude(_status.event.player, target);
        if (att > 0) {
          return Math.sqrt(att) / 10;
        }
        return 5 - att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await target.chooseCard("he", true, "\u95EE\u8BA1\uFF1A\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9" + get.translation(player)).forResult();
      if (result.bool) {
        player.addTempSkill("riki_spwenji_respond");
        player.storage.riki_spwenji_respond = get.type2(result.cards[0], target);
        await target.give(result.cards, player, true);
      }
    },
    ai: { expose: 0.2 },
    subSkill: {
      respond: {
        onremove: true,
        trigger: { player: "useCard" },
        forced: true,
        charlotte: true,
        audio: "riki_spwenji",
        filter(event, player) {
          return get.type2(event.card) == player.storage.riki_spwenji_respond;
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return get.type2(arg.card) == player.storage.riki_spwenji_respond;
          }
        }
      }
    }
  },
  riki_nvzhuang: {
    init(player) {
      if (get.character(player.name1, 3).includes("riki_nvzhuang")) {
        player.storage.riki_nvzhuang = player.sex;
        if (player.sex === "male") {
          player.sex = "double";
        } else {
          player.sex = "female";
        }
      }
    },
    onremove(player) {
      if (player.storage.riki_nvzhuang) {
        player.sex = player.storage.riki_nvzhuang;
      }
    },
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    async content(event, trigger, player) {
      await player.draw(player.countCards("h") == 0 ? 2 : 1);
    }
  },
  riki_mengzhong: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    derivation: "riki_chongzhen",
    juexingji: true,
    skillAnimation: true,
    animationColor: "key",
    filter(event, player) {
      let num = 0;
      player.getAllHistory("gain", function(evt) {
        if (evt.getParent().name == "riki_spwenji") {
          num += evt.cards.length;
        }
      });
      return num >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.removeSkills("riki_spwenji");
      await player.gainMaxHp();
      await player.recover();
      await player.addSkills("riki_chongzhen");
    },
    ai: { combo: "riki_spwenji" }
  },
  riki_chongzhen: {
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return player2.canCompare(target);
      }).set("ai", (target) => {
        return -get.attitude(player, target) * (1 + target.countCards("e")) / (1 + target.countCards("j"));
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.chooseToCompare(target).forResult();
      if (result.bool) {
        let num = 0;
        if (target.countCards("h")) {
          num++;
        }
        if (target.countCards("e")) {
          num++;
        }
        if (target.countCards("j")) {
          num++;
        }
        if (num) {
          await player.gainPlayerCard(target, num, "hej", true).set("filterButton", (button) => {
            for (const btn of ui.selected.buttons) {
              if (get.position(button.link) == get.position(btn.link)) {
                return false;
              }
            }
            return true;
          });
        }
      } else {
        player.addTempSkill("zishou2", "phaseUseAfter");
      }
    },
    ai: { expose: 0.2 }
  },
  //来谷唯湖
  yuiko_fenglun: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer((current) => {
        return player.canCompare(current);
      });
    },
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await player.chooseToCompare(target).forResult();
      if (result.bool) {
        player.addTempSkill("yuiko_fenglun2", "phaseUseEnd");
      }
    },
    ai: {
      order: 10,
      result: { target: -1 }
    }
  },
  yuiko_fenglun2: {
    mod: {
      cardUsable() {
        return Infinity;
      },
      targetInRange() {
        return true;
      }
    }
  },
  yuiko_dilve: {
    enable: "chooseCard",
    check() {
      return 20;
    },
    filter(event) {
      return event.type == "compare" && !event.directresult;
    },
    onCompare(player) {
      return game.cardsGotoOrdering(get.bottomCards()).cards;
    },
    group: "yuiko_dilve_gain",
    subSkill: {
      gain: {
        trigger: {
          player: ["chooseToCompareAfter", "compareMultipleAfter"],
          target: ["chooseToCompareAfter", "compareMultipleAfter"]
        },
        filter(event, player) {
          if (event.preserve) {
            return false;
          }
          return [event.card1, event.card2].filterInD("od").length > 0;
        },
        prompt2(event, player) {
          return "\u83B7\u5F97" + get.translation([event.card1, event.card2].filterInD("od"));
        },
        async content(event, trigger, player) {
          await player.gain([trigger.card1, trigger.card2].filterInD("od"), "gain2", "log");
        }
      }
    }
  },
  //多鲁基
  doruji_feiqu: {
    trigger: {
      player: "useCard",
      target: "useCardToTargeted"
    },
    forced: true,
    filter(event, player) {
      return event.card.name == "sha";
    },
    async content(event, trigger, player) {
      if (trigger.name == "useCard") {
        trigger.directHit.addArray(game.players);
      } else {
        trigger.directHit.add(player);
      }
    },
    ai: {
      halfneg: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return arg.card.name == "sha";
      }
    },
    global: "doruji_feiqu_ai"
  },
  doruji_feiqu_ai: {
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return arg.card.name == "sha" && (arg.target.hasSkill("doruji_feiqu") || arg.target.hasSkill("godan_feiqu"));
      }
    }
  },
  //千里朱音
  akane_jugu: {
    audio: 2,
    mod: {
      maxHandcard(player, num) {
        return num + player.maxHp;
      }
    },
    trigger: { global: "phaseBefore", player: "enterGame" },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      await player.draw(player.maxHp);
    }
  },
  akane_quanqing: {
    enable: "phaseUse",
    filterCard: true,
    filterTarget(card, player, target) {
      return target != player && player.inRange(target);
    },
    position: "he",
    check(card) {
      let val = get.value(card);
      let num = card.number;
      if (num > 10) {
        return 8 - val;
      }
      let player = _status.event.player;
      if (player.getUseValue(card, null, true) > player.getUseValue({ name: "guohe" })) {
        return 0;
      }
      if (num > 6) {
        return 6 - val;
      }
      return 3 - val;
    },
    async content(event, trigger, player) {
      const { target, cards } = event;
      const num = cards[0].number;
      const trans = get.translation(target);
      const list = ["\u4EE4" + trans + "\u6478\u4E00\u5F20\u724C"];
      let addIndex = 0;
      if (num > 6) {
        if (target.countDiscardableCards(player, "hej") > 0) {
          list.push("\u5F03\u7F6E" + trans + "\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C");
        } else {
          addIndex++;
        }
      }
      if (num > 10) {
        list.push("\u5BF9" + trans + "\u9020\u62101\u70B9\u4F24\u5BB3");
      }
      let result;
      if (list.length == 1) {
        result = { index: 0 };
      } else {
        result = await player.chooseControl().set("choiceList", list).set("index", list.length - 1).set("ai", () => _status.event.index).forResult();
      }
      let index = result.index;
      if (index > 0) {
        index += addIndex;
      }
      switch (index) {
        case 0:
          await target.draw();
          break;
        case 1:
          await player.discardPlayerCard(target, "hej", true);
          break;
        case 2:
          await target.damage("nocard");
          break;
      }
    },
    ai: {
      order: 4,
      result: {
        target(player, target) {
          let card = ui.selected.cards[0];
          if (card) {
            if (card.number > 10) {
              return get.damageEffect(target, player, target);
            }
            if (card.number > 6) {
              return lib.card.guohe.ai.result.target.apply(this, arguments);
            }
            return 1;
          }
        }
      }
    }
  },
  akane_yifu: {
    global: "akane_yifu2",
    zhuSkill: true
  },
  akane_yifu2: {
    audio: 2,
    enable: "phaseUse",
    discard: false,
    line: true,
    log: false,
    delay: false,
    lose: false,
    prepare(cards, player, targets) {
      targets[0].logSkill("akane_yifu");
    },
    prompt() {
      let player = _status.event.player;
      let list = game.filterPlayer((target) => {
        return target != player && target.hasZhuSkill("akane_yifu", player);
      });
      let str = "\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9" + get.translation(list);
      if (list.length > 1) {
        str += "\u4E2D\u7684\u4E00\u4EBA";
      }
      return str;
    },
    filter(event, player) {
      if (player.group != "key") {
        return false;
      }
      if (player.countCards("h") == 0) {
        return 0;
      }
      return game.hasPlayer((target) => {
        return target != player && target.hasZhuSkill("akane_yifu", player) && !target.hasSkill("akane_yifu3");
      });
    },
    filterCard: true,
    filterTarget(card, player, target) {
      return target != player && target.hasZhuSkill("akane_yifu", player) && !target.hasSkill("akane_yifu3");
    },
    async content(event, trigger, player) {
      const { target, cards } = event;
      await player.give(cards, target);
      target.addTempSkill("akane_yifu3", "phaseUseEnd");
      await target.draw();
      if (target.countCards("h") < 1) {
        return;
      }
      const result = await target.chooseCard("h", true, "\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u724C").set("ai", (card) => {
        return 14 - get.value(card);
      }).forResult();
      if (result.bool) {
        await target.give(result.cards, player);
      }
    },
    ai: {
      expose: 0.3,
      order: 10,
      result: {
        target: 5
      }
    }
  },
  akane_yifu3: { charlotte: true },
  //笹濑川佐佐美
  sasami_miaobian: {
    derivation: ["sasami_gongqing", "sasami_funan", "sasami_baoqiu"],
    init2(player) {
      if (player.hp <= 3) {
        player.addSkill("sasami_gongqing");
      }
      if (player.hp <= 2) {
        player.addSkill("sasami_funan");
      }
      if (player.hp <= 1) {
        player.addSkill("sasami_baoqiu");
      }
    },
    trigger: { player: "changeHp" },
    filter(event, player) {
      return event.changedHp !== 0;
    },
    firstDo: true,
    silent: true,
    async content(event, trigger, player) {
      lib.skill.sasami_miaobian.init2(player);
    }
  },
  sasami_baoqiu: {
    line: { color: [173, 149, 206] },
    inherit: "rin_baoqiu"
  },
  sasami_gongqing: {
    audio: true,
    trigger: {
      player: ["damageBegin3", "damageBegin4"]
    },
    forced: true,
    filter(event, player, name) {
      if (!event.source) {
        return false;
      }
      let range = event.source.getAttackRange();
      if (name == "damageBegin3") {
        return range > 3;
      }
      return event.num > 1 && range < 3;
    },
    async content(event, trigger, player) {
      trigger.num = event.triggername == "damageBegin4" ? 1 : trigger.num + 1;
    },
    ai: {
      filterDamage: true,
      skillTagFilter(player, tag, arg) {
        if (arg && arg.player) {
          if (arg.player.hasSkillTag("jueqing", false, player)) {
            return false;
          }
          if (arg.player.getAttackRange() < 3) {
            return true;
          }
        }
        return false;
      }
    }
  },
  sasami_funan: {
    audio: 2,
    trigger: { global: ["respond", "useCard"] },
    line: { color: [173, 149, 206] },
    filter(event, player) {
      if (!event.respondTo) {
        return false;
      }
      if (event.player == player) {
        return false;
      }
      if (player != event.respondTo[0]) {
        return false;
      }
      if (!player.hasSkill("sasami_funan_jiexun")) {
        let cards = [];
        if (get.itemtype(event.respondTo[1]) == "card") {
          cards.push(event.respondTo[1]);
        } else if (event.respondTo[1].cards) {
          cards.addArray(event.respondTo[1].cards);
        }
        return cards.filterInD("od").length > 0;
      } else {
        return event.cards.filterInD("od").length > 0;
      }
    },
    check(event, player) {
      if (player.hasSkill("sasami_funan_jiexun") || get.attitude(player, event.player) > 0) {
        return true;
      }
      let cards = [];
      if (get.itemtype(event.respondTo[1]) == "card") {
        cards.push(event.respondTo[1]);
      } else if (event.respondTo[1].cards) {
        cards.addArray(event.respondTo[1].cards);
      }
      return event.cards.filterInD("od").reduce((acc, card) => {
        return acc + get.value(card);
      }, 0) - cards.filterInD("od").reduce((acc, card) => {
        return acc + get.value(card);
      });
    },
    logTarget: "player",
    async content(event, trigger, player) {
      if (!player.hasSkill("sasami_funan_jiexun")) {
        const cards1 = [];
        if (get.itemtype(trigger.respondTo[1]) == "card") {
          cards1.push(trigger.respondTo[1]);
        } else if (trigger.respondTo[1].cards) {
          cards1.addArray(trigger.respondTo[1].cards);
        }
        const filtered1 = cards1.filterInD("od");
        if (filtered1.length) {
          const next = trigger.player.gain(filtered1, "gain2", "log");
          next.gaintag.add("sasami_funan");
          await next;
        }
        trigger.player.addTempSkill("sasami_funan_use");
      }
      const cards2 = trigger.cards.filterInD("od");
      if (cards2.length) {
        await player.gain(cards2, "log", "gain2");
      }
    },
    subSkill: {
      use: {
        onremove(player) {
          player.removeGaintag("sasami_funan");
        },
        charlotte: true,
        mod: {
          cardEnabled2(card, player) {
            if (get.itemtype(card) == "card" && card.hasGaintag("sasami_funan")) {
              return false;
            }
          }
        }
      }
    }
  },
  //枣铃
  rin_baoqiu: {
    mod: {
      attackRange(rin, ball) {
        return ball + 2;
      }
    },
    trigger: { player: "useCardToPlayered" },
    forced: true,
    logTarget: "target",
    filter(event, player) {
      return event.card.name == "sha";
    },
    line: { color: [194, 117, 92] },
    async content(event, trigger, player) {
      const result = await player.judge(function() {
        return 0;
      }).forResult();
      const target = trigger.target;
      const map = trigger.customArgs;
      const id = target.playerid;
      if (!map[id]) {
        map[id] = {};
      }
      if (result.color == "red") {
        if (!map[id].extraDamage) {
          map[id].extraDamage = 0;
        }
        map[id].extraDamage++;
      }
      if (result.color == "black") {
        trigger.directHit.add(target);
      }
      if (result.suit == "spade" || result.suit == "heart") {
        const evt = trigger.getParent();
        if (evt.addCount !== false) {
          evt.addCount = false;
          const stat = player.getStat().card, name = trigger.card.name;
          if (typeof stat[name] == "number") {
            stat[name]--;
          }
        }
        await player.draw();
      }
      if (result.suit == "diamond" || result.suit == "club") {
        target.addTempSkill("fengyin");
        if (target.countDiscardableCards(player, "he") > 0) {
          await player.discardPlayerCard(target, "he", true);
        }
      }
    }
  },
  //春原阳平&春原芽衣
  sunohara_chengshuang: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    group: "sunohara_chengshuang_phase",
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      const evt = event.getParent("phase");
      if (evt && evt.player == player) {
        evt.sunohara_chengshuang = true;
      }
      const result = await player.chooseControl("male", "female").set("prompt", "\u6210\u53CC\uFF1A\u8BF7\u9009\u62E9\u81EA\u5DF1\u7684\u6027\u522B").forResult();
      const sex = result.control;
      game.broadcastAll(
        (player2, sex2) => {
          player2.sex = sex2;
          if (player2.marks && player2.marks.sunohara_chengshuang) {
            player2.marks.sunohara_chengshuang.firstChild.innerHTML = sex2 == "male" ? "\u2642" : "\u2640";
          }
        },
        player,
        sex
      );
      game.log(player, "\u5C06\u6027\u522B\u53D8\u66F4\u4E3A", "#g" + get.translation(sex) + "\u6027");
    },
    mark: true,
    intro: {
      content(storage, player) {
        if (player.sex == "unknown" || player.sex == "double") {
          return "\u5F53\u524D\u6027\u522B\u672A\u786E\u5B9A";
        }
        return "\u5F53\u524D\u6027\u522B\uFF1A" + get.translation(player.sex);
      }
    },
    ai: {
      combo: "sunohara_jianren"
    }
  },
  sunohara_chengshuang_phase: {
    trigger: {
      player: "phaseBegin"
    },
    filter(event, player) {
      if (event.sunohara_chengshuang) {
        return false;
      }
      return game.phaseNumber > 1;
    },
    prompt2(event, player) {
      if (player.sex == "unknown" || player.sex == "double") {
        return "\u9009\u62E9\u81EA\u5DF1\u7684\u6027\u522B";
      }
      return "\u5C06\u81EA\u5DF1\u7684\u6027\u522B\u53D8\u66F4\u4E3A" + (player.sex == "male" ? "\u5973\u6027" : "\u7537\u6027");
    },
    async content(event, trigger, player) {
      let sex;
      if (player.sex == "unknown" || player.sex == "double") {
        const result = await player.chooseControl("male", "female").set("prompt", "\u6210\u53CC\uFF1A\u8BF7\u9009\u62E9\u81EA\u5DF1\u7684\u6027\u522B").forResult();
        sex = result.control;
      } else {
        sex = player.sex == "male" ? "female" : "male";
      }
      game.broadcastAll(
        (player2, sex2) => {
          player2.sex = sex2;
          if (player2.marks && player2.marks.sunohara_chengshuang) {
            player2.marks.sunohara_chengshuang.firstChild.innerHTML = sex2 == "male" ? "\u2642" : "\u2640";
          }
        },
        player,
        sex
      );
      game.log(player, "\u5C06\u6027\u522B\u53D8\u66F4\u4E3A", "#g" + get.translation(sex) + "\u6027");
    }
  },
  sunohara_tiaoyin: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && target.countGainableCards(player, "hej") > 0;
    },
    selectCard: [1, 4],
    filterCard(card) {
      for (let i = 0; i < ui.selected.cards.length; i++) {
        if (get.suit(ui.selected.cards[i]) == get.suit(card)) {
          return false;
        }
      }
      return true;
    },
    complexSelect: true,
    complexCard: true,
    complexTarget: true,
    selectTarget() {
      return [ui.selected.cards.length, ui.selected.cards.length];
    },
    line: { color: [239, 204, 96] },
    async content(event, trigger, player) {
      const { target } = event;
      if (target.countGainableCards(player, "hej") <= 0) {
        return;
      }
      await player.gainPlayerCard(target, "hej", "visible");
    },
    async contentAfter(event, trigger, player) {
      const { targets } = event;
      for (const target of targets) {
        if (target.differentSexFrom(player)) {
          await player.loseHp();
          return;
        }
      }
    },
    ai: {
      order: 6,
      result: {
        target(player, target) {
          return lib.card.shunshou.ai.result.target.apply(this, arguments);
        },
        player(player, target) {
          if (target.sameSexAs(player)) {
            return 0;
          }
          for (let i = 0; i < ui.selected.targets.length; i++) {
            if (ui.selected.targets[i].differentSexFrom(player)) {
              return 0;
            }
          }
          return get.attitude(player, target) < 0 && target.countCards("h", "tao") > 0 ? 1 : -2;
        }
      }
    }
  },
  sunohara_jianren: {
    trigger: { player: "damageEnd" },
    line: { color: [145, 149, 179] },
    async cost(event, trigger, player) {
      const num = !trigger.source || trigger.source.isDead() || trigger.source.differentSexFrom(player) ? 3 : 1;
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u89D2\u8272\u6478" + get.cnNumber(num) + "\u5F20\u724C\u3002").set("ai", (target) => {
        const player2 = get.player();
        const att = get.attitude(player2, target);
        if (att <= 0) {
          return 0;
        }
        if (target.hasSkillTag("nogain") && target != _status.currentPhase) {
          return 0.1;
        }
        return att / (1 + 0.1 * target.countCards("h"));
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const num = !trigger.source || trigger.source.isDead() || trigger.source.differentSexFrom(player) ? 3 : 1;
      target.draw(num);
    }
  },
  //椎名
  shiina_qingshen: {
    audio: 1,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    filter(event, player) {
      return event.cards && event.cards.filterInD().length > 0;
    },
    frequent: true,
    async content(event, trigger, player) {
      const cards = trigger.cards.filterInD("od");
      await player.gain(cards, "gain2", "log");
      const count = cards.length;
      const heCards = player.getCards("he");
      if (heCards.length === 0) {
        event.finish();
        return;
      }
      let result;
      if (heCards.length <= count) {
        result = { bool: true, cards: heCards };
      } else {
        result = await player.chooseCard(true, "he", count, "\u8BF7\u9009\u62E9\u8981\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u7684\u724C").forResult();
      }
      if (result.bool && result.cards.length) {
        player.addToExpansion(result.cards, player, "give").gaintag.add("shiina_qingshen");
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    mod: {
      attackRange(from, num) {
        return num + from.getExpansions("shiina_qingshen").length;
      },
      maxHandcard(from, num) {
        return num + from.getExpansions("shiina_qingshen").length;
      }
    },
    ai: {
      notemp: true
    }
  },
  shiina_feiyan: {
    audio: 1,
    animalList: ["key_inari", "key_doruji"],
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      if (lib.skill.shiina_feiyan.animalList.includes(event.player.name)) {
        return false;
      }
      return player.getExpansions("shiina_qingshen").length > 0 && player.inRange(event.player);
    },
    async cost(event, trigger, player) {
      const result = await player.chooseButton([get.prompt(event.skill, trigger.player), player.getExpansions("shiina_qingshen")]).set("goon", get.attitude(player, trigger.player) < 0 ? 1 : -1).set("ai", () => {
        return _status.event.goon;
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          cards: result.links
        };
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.loseToDiscardpile(event.cards);
      const cardToUse = { name: "sha", isCard: true };
      if (lib.filter.targetEnabled(cardToUse, player, trigger.player)) {
        const { card } = await player.useCard(cardToUse, trigger.player);
        if (!player.hasHistory("sourceDamage", function(evt) {
          return evt.card === card;
        })) {
          await player.draw();
        }
      }
    },
    group: "shiina_retieji",
    ai: {
      combo: "shiina_qingshen"
    }
  },
  shiina_retieji: {
    audio: 1,
    trigger: { player: "useCardToPlayered" },
    check(event, player) {
      return get.attitude(player, event.target) < 0;
    },
    filter(event, player) {
      return event.card.name == "sha" && event.getParent(2).name == "shiina_feiyan";
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const result = await player.judge(() => 0).forResult();
      if (!trigger.target.hasSkill("fengyin")) {
        trigger.target.addTempSkill("fengyin");
      }
      const suit = get.suit(result.card);
      const target = trigger.target;
      const num = target.countCards("h", "shan");
      const discardResult = await target.chooseToDiscard("\u8BF7\u5F03\u7F6E\u4E00\u5F20" + get.translation(suit) + "\u724C\uFF0C\u5426\u5219\u4E0D\u80FD\u4F7F\u7528\u95EA\u62B5\u6D88\u6B64\u6740", "he", (card) => get.suit(card) == _status.event.suit).set("ai", (card) => {
        const num2 = _status.event.num;
        if (num2 == 0) {
          return 0;
        }
        if (card.name == "shan") {
          return num2 > 1 ? 2 : 0;
        }
        return 8 - get.value(card);
      }).set("num", num).set("suit", suit).forResult();
      if (!discardResult.bool) {
        trigger.getParent().directHit.add(trigger.target);
      }
    }
  },
  //稻荷
  inari_baiwei: {
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      return name != "du" && get.type(name) == "basic" && player.countCards("hes", { suit: "diamond" }) > 0;
    },
    filter(event, player) {
      if (event.type == "wuxie" || !player.countCards("hse", { suit: "diamond" })) {
        return false;
      }
      for (let i = 0; i < lib.inpile.length; i++) {
        let name = lib.inpile[i];
        if (name != "du" && get.type(name) == "basic" && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        let list = [];
        for (let i = 0; i < lib.inpile.length; i++) {
          let name = lib.inpile[i];
          if (name == "du") {
            continue;
          }
          if (name == "sha") {
            list.push(["\u57FA\u672C", "", "sha"]);
            for (const j of lib.inpile_nature) {
              list.push(["\u57FA\u672C", "", name, j]);
            }
          } else if (get.type(name) == "basic") {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u6446\u5C3E", [list, "vcard"], "hidden");
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(get.autoViewAs({ name: button.link[2] }, "unsure"), player, _status.event.getParent());
      },
      check(button) {
        if (_status.event.getParent().type == "phase") {
          let player = _status.event.player;
          let fakecard = {
            name: button.link[2],
            nature: button.link[3]
          };
          if (player.getUseValue(fakecard) > 0) {
            return get.order(fakecard);
          }
          return 0;
        }
        return 1;
      },
      backup(links, player) {
        return {
          selectCard: 1,
          filterCard: { suit: "diamond" },
          popname: true,
          check(card) {
            if (get.type(card) == "basic") {
              return 6;
            }
            return 1 / Math.max(0.1, get.value(card));
          },
          position: "hse",
          viewAs: { name: links[0][2], nature: links[0][3] }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u2666\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528\u6216\u6253\u51FA";
      }
    },
    ai: {
      order(item, player) {
        if (player && _status.event.type == "phase") {
          let max = 0;
          for (let i = 0; i < lib.inpile.length; i++) {
            let name = lib.inpile[i];
            if (get.type(name) == "basic" && player.getUseValue({ name }) > 0) {
              let temp = get.order({ name });
              if (temp > max) {
                max = temp;
              }
            }
          }
          if (max > 0) {
            max += 0.5;
          }
          return max;
        }
        return 4;
      },
      result: {
        player: 1
      },
      respondSha: true,
      fireAttack: true,
      skillTagFilter(player, tag) {
        return tag == "fireAttack" || player.countCards("he", { suit: "diamond" }) > 0;
      }
    },
    group: ["inari_baiwei_draw"]
  },
  inari_baiwei_draw: {
    trigger: { player: ["useCardAfter", "respondAfter"] },
    forced: true,
    popup: false,
    filter(event, player) {
      return event.skill && event.skill.indexOf("inari_baiwei") == 0;
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  inari_huhun: {
    mod: {
      suit(card, suit) {
        if (suit == "club") {
          return "diamond";
        }
      },
      maxHandcard(player, num) {
        return num + 1;
      }
    }
  },
  //朱鹭户沙耶
  saya_powei: {
    audio: 2,
    trigger: { player: "phaseAfter" },
    limited: true,
    locked: false,
    skillAnimation: true,
    animationColor: "metal",
    filter(event, player) {
      return event.type != "saya_powei" && game.hasPlayer((current) => {
        return current.hp > player.hp;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, saya, kyousuke) {
        return kyousuke.hp > saya.hp;
      }).set("ai", (target) => {
        let player2 = _status.event.player;
        let att = get.attitude(player2, target);
        if (att >= -2) {
          return 0;
        }
        if (target != get.zhu(target) && player2.hasUnknown()) {
          return 0;
        }
        if (target.getEquip(3) && !player2.getEquip(4)) {
          att /= 2;
        }
        if (player2.hp <= 1) {
          att *= 1.5;
        }
        return -att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.awakenSkill(event.name);
      await game.delay(3);
      let next = game.createEvent("saya_powei_loop", false, trigger);
      next.playertrue = player;
      next.playerfalse = target;
      next.setContent(lib.skill.saya_powei.content2);
    },
    async content2(event, trigger, player) {
      let count = 0;
      let stat = true;
      let current = event["player" + stat];
      game.countPlayer2((current2) => {
        if (current2 != event.playertrue && current2 != event.playerfalse) {
          current2.addSkill("saya_nodis");
        }
      });
      event.playertrue.addSkill("saya_judge");
      while (true) {
        count++;
        await current.phase().set("type", "saya_powei");
        if (count == 9 || event.playertrue.isDead() || event.playerfalse.isDead()) {
          game.countPlayer2((current2) => {
            current2.removeSkill("saya_nodis");
            current2.removeSkill("saya_judge");
          });
          break;
        }
        stat = !stat;
        current = event["player" + stat];
      }
    }
  },
  saya_nodis: {
    group: "undist",
    mark: true,
    intro: { content: "\u4E0D\u8BA1\u5165\u8DDD\u79BB\u548C\u5EA7\u6B21\u7684\u8BA1\u7B97" }
  },
  saya_judge: {
    trigger: { player: "phaseBegin" },
    forced: true,
    popup: false,
    filter(event, player) {
      return event.type == "saya_powei" && player == event.getParent().playertrue;
    },
    async content(event, trigger, player) {
      const result = await player.judge((card) => get.color(card) == "red" ? 5 : 0).set("judge2", (result2) => result2.bool ? true : false).forResult();
      if (result.bool) {
        player.line(trigger.getParent().playerfalse);
        await trigger.getParent().playerfalse.damage();
      }
    }
  },
  saya_shouji: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return event.cards.filterInD().length > 0;
    },
    usable: 1,
    async cost(event, trigger, player) {
      const goon = (function() {
        let num = 0;
        let cards = trigger.cards.filterInD();
        for (let i = 0; i < cards.length; i++) {
          num += player.getUseValue(cards[i]);
        }
        return player.countCards("h", (card) => {
          return player.getUseValue(card, null, true) > num;
        }) == 0;
      })();
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        if (!_status.event.goon) {
          return 0;
        }
        let player2 = _status.event.player;
        let cards = _status.event.getTrigger().cards.filterInD();
        let att = get.attitude(player2, target);
        let num = 0;
        for (let i = 0; i < cards.length; i++) {
          num += target.getUseValue(cards[i]);
        }
        return Math.max(num, 0.1) * att;
      }).set("goon", goon).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], cards = trigger.cards.filterInD();
      await target.gain(cards, "gain2", "log");
      const result = await target.chooseToUse({
        cards,
        filterCard(card) {
          if (get.itemtype(card) != "card" || !_status.event.cards || !_status.event.cards.includes(card)) {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        prompt: "\u662F\u5426\u4F7F\u7528\u5F97\u5230\u7684\u724C\u4E2D\u7684\u4E00\u5F20\uFF1F"
      }).forResult();
      if (result.bool) {
        await player.draw();
      }
    }
  },
  //三枝叶留佳&二木佳奈多
  haruka_shuangche: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return !player.hasSkill("haruka_kanata");
    },
    chooseButton: {
      dialog(event, player) {
        let list = [];
        for (let i = 0; i < lib.inpile.length; i++) {
          let name = lib.inpile[i];
          if (name == "boss_mengpohuihun") {
            continue;
          }
          if (name == "sha") {
            list.push(["\u57FA\u672C", "", "sha"]);
            for (const j of lib.inpile_nature) {
              list.push(["\u57FA\u672C", "", name, j]);
            }
          } else if (get.type(name) == "trick") {
            list.push(["\u9526\u56CA", "", name]);
          } else if (get.type(name) == "basic") {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u53CC\u63A3", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard({ name: button.link[2] }, player, _status.event.getParent());
      },
      check(button) {
        let player = _status.event.player;
        if (player.countCards("h", button.link[2]) > 0) {
          return 0;
        }
        if (["wugu", "zhulu_card"].includes(button.link[2])) {
          return 0;
        }
        let effect = player.getUseValue(button.link[2]);
        if (effect > 0) {
          return effect;
        }
        return 0;
      },
      backup(links, player) {
        return {
          audio: "haruka_shuangche",
          filterCard() {
            return false;
          },
          selectCard: -1,
          popname: true,
          check(card) {
            return 6 - get.value(card);
          },
          position: "he",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true
          }
        };
      },
      prompt(links, player) {
        return "\u8BF7\u9009\u62E9" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u7684\u76EE\u6807";
      }
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          let cards = player.getCards("he").sort((a, b) => {
            return get.value(a) - get.value(b);
          });
          let num = (player.getStat("skill").haruka_shuangche || 0) + 1;
          if (player.needsToDiscard() >= num) {
            return 1;
          }
          if (player.hp > 2) {
            return 1;
          }
          if (cards.length >= num) {
            let val = 0;
            for (let i = 0; i < cards.length; i++) {
              val += get.value(cards[i]);
            }
            return 12 - val;
          }
          return 0;
        }
      },
      fireAttack: true
    },
    group: "kanata_shuangche"
  },
  kanata_shuangche: {
    trigger: { player: "useCardAfter" },
    forced: true,
    filter(event, player) {
      return event.skill == "haruka_shuangche_backup";
    },
    async content(event, trigger, player) {
      const num = player.getStat("skill").haruka_shuangche || 1;
      const result = await player.chooseToDiscard("###\u53CC\u63A3\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879###\u9009\u62E9\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B\u4E14\u4EE4\u3016\u53CC\u63A3\u3017\u5931\u6548\u81F3\u56DE\u5408\u7ED3\u675F", num, "he").set("ai", (card) => {
        let total = 12;
        for (let i = 0; i < ui.selected.cards.length; i++) {
          total -= get.value(ui.selected.cards[i]);
        }
        return total - get.value(card);
      }).forResult();
      if (!result.bool) {
        player.addTempSkill("haruka_kanata");
        await player.loseHp();
      }
    }
  },
  haruka_kanata: { charlotte: true },
  //紬文德斯
  tsumugi_mugyu: {
    audio: 5,
    trigger: { target: "useCardToTargeted" },
    frequent: true,
    filter(event, player) {
      return player.countCards("h") < player.maxHp;
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  tsumugi_huilang: {
    trigger: { player: "phaseEnd" },
    charlotte: true,
    line: { color: [253, 198, 116] },
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard("he", [1, player.countCards("he")], get.prompt2(event.skill), "allowChooseAll").set("ai", (card) => {
        if (get.position(card) != "h") {
          return -1;
        }
        if (!["shan", "wuxie", "caochuan"].includes(get.name(card))) {
          return 9;
        }
        return 5 - get.value(card);
      }).forResult();
    },
    async content(event, trigger, player) {
      const cards = event.cards;
      player.addSkill("tsumugi_huilang2");
      player.addToExpansion("giveAuto", cards, player).gaintag.add("tsumugi_huilang2");
    }
  },
  tsumugi_huilang2: {
    charlotte: true,
    marktext: "\u9690",
    intro: { content: "\u9690\u85CF\u4E8E\u56DE\u5ECA\u4E4B\u724C", markcount: "expansion" },
    onremove(player, skill) {
      let cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    trigger: { player: "phaseBegin" },
    forced: true,
    filter(event, player) {
      return player.getExpansions("tsumugi_huilang2").length > 0;
    },
    async content(event, trigger, player) {
      const cards = player.getExpansions("tsumugi_huilang2");
      const num = cards.length;
      await player.gain(cards, "draw");
      const result = await player.chooseTarget([1, num], "\u662F\u5426\u4EE4\u81F3\u591A" + get.cnNumber(num) + "\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF1F").set("ai", (target) => get.attitude(_status.event.player, target)).forResult();
      if (result.bool) {
        const targets = result.targets;
        player.line(targets, lib.skill.tsumugi_huilang.line);
        targets.sortBySeat();
        game.asyncDraw(targets);
      }
      await game.delayx();
    }
  },
  //由依
  yui_jiang: {
    audio: 2,
    audioname: ["sp_lvmeng", "re_sunben", "re_sunce"],
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      if (!(event.card.name == "juedou" || event.card.name == "sha" && get.color(event.card) == "red")) {
        return false;
      }
      return player == event.target || event.getParent().triggeredTargets3.length == 1;
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (card.name == "sha" && get.color(card) == "red") {
            return [1, 0.6];
          }
        },
        player_use(card, player, target) {
          if (card.name == "sha" && get.color(card) == "red") {
            return [1, 1];
          }
        }
      }
    }
  },
  yui_lieyin: {
    trigger: { player: "phaseUseBegin" },
    locked: true,
    async cost(event, trigger, player) {
      const list = [];
      if (player.storage._ichiban_no_takaramono) {
        list.push("cancel2");
      }
      const { control, index } = await player.chooseControl(...list).set("choiceList", ["\u4EE4\u6B64\u9636\u6BB5\u5185\u7684\u6240\u6709\u7EA2\u8272\u724C\u89C6\u4E3A\u3010\u6740\u3011", "\u4EE4\u6B64\u9636\u6BB5\u5185\u7684\u6240\u6709\u3010\u6740\u3011\u89C6\u4E3A\u3010\u51B3\u6597\u3011"]).set("prompt", player.storage._ichiban_no_takaramono ? get.prompt(event.skill) : "\u70C8\u97F3\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", function() {
        let player2 = _status.event.player;
        let shas = player2.countCards("h", "sha");
        if (shas > 0) {
          if (game.hasPlayer((current) => {
            return get.attitude(player2, current) < 0 && player2.canUse("juedou", current) && !current.hasSha() && get.effect(current, { name: "juedou" }, player2, player2) > 0;
          })) {
            return 1;
          }
          if (player2.storage._ichiban_no_takaramono) {
            return "cancel2";
          }
        }
        if (player2.countCards("h", (card) => {
          return get.color(card) == "red" && card.name != "sha" && player2.hasValueTarget(card);
        }) == 0) {
          return 0;
        }
        if (player2.storage._ichiban_no_takaramono) {
          return "cancel2";
        }
        return 1;
      }).forResult();
      if (control !== "cancel2") {
        event.result = {
          bool: true,
          cost_data: { index }
        };
      }
    },
    async content(event, trigger, player) {
      player.addTempSkill(`yui_lieyin${event.cost_data.index}`, "phaseUseEnd");
    }
  },
  yui_lieyin0: {
    mod: {
      cardname(card) {
        if (get.color(card) == "red") {
          return "sha";
        }
      }
    }
  },
  yui_lieyin1: {
    mod: {
      cardname(card) {
        if (card.name == "sha") {
          return "juedou";
        }
      }
    }
  },
  yui_takaramono: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "key",
    filter(event, player) {
      let num = 0;
      if (player.hp <= 1) {
        num++;
      }
      if (game.dead.length > 0) {
        num++;
      }
      if (num != 1) {
        return num > 1;
      }
      let draw = 0;
      player.getAllHistory("gain", function(evt) {
        if (evt.getParent(2).name == "yui_jiang") {
          draw += evt.cards.length;
        }
      });
      return draw >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage._ichiban_no_takaramono = true;
      await player.addSkills("yui_yinhang");
      await player.gainMaxHp();
      await player.recover();
    },
    derivation: "yui_yinhang"
  },
  yui_yinhang: {
    trigger: { player: "changeHp" },
    locked: true,
    getIndex: (event) => Math.abs(event.changedHp),
    line: { color: [253, 153, 182] },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget([1, 2], get.prompt(event.skill), "\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C").set("ai", (target) => {
        return get.attitude(_status.event.player, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      targets.sortBySeat();
      await game.asyncDraw(targets);
    }
  },
  //吉野晴彦
  yoshino_jueyi: {
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt2(event.skill)).set("ai", function(target) {
        let player2 = _status.event.player;
        if (get.damageEffect(target, player2, player2) < 0) {
          return 0;
        }
        let att = get.attitude(player2, target);
        if (att > 0) {
          return 0;
        }
        if (att == 0) {
          return 0.1;
        }
        let eff = 0;
        let hs = player2.getCards("h");
        for (let i = 0; i < hs.length; i++) {
          if (player2.canUse(hs[i], target)) {
            let eff2 = get.effect(target, hs[i], player2, player2);
            if (eff2 > 0) {
              eff += eff2;
            }
          }
        }
        return -att / (1 + eff);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.draw();
      let result;
      do {
        result = await player.chooseToPSS(target).forResult();
      } while (result.tie);
      if (result.bool) {
        await target.damage();
      } else {
        target.addTempSkill("yoshino_fail", "phaseUseEnd");
      }
    }
  },
  yoshino_fail: {
    mod: {
      targetEnabled(card, player, target) {
        if (player == _status.currentPhase) {
          return false;
        }
      }
    }
  },
  //宫泽谦吾
  kengo_weishang: {
    locked: false,
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha" && player.hasDisabledSlot(1)) {
          return num + 1;
        }
      },
      globalFrom(from, to, distance) {
        if (from.hasDisabledSlot(4)) {
          return distance - 1;
        }
      },
      globalTo(from, to, distance) {
        if (to.hasDisabledSlot(3)) {
          return distance + 1;
        }
      }
    },
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      let list = ["equip1", "equip2", "equip3", "equip4", "equip5"];
      for (let i = 0; i < list.length; i++) {
        if (player.hasEnabledSlot(list[i]) && (!player.storage.kengo_guidui2 || !player.storage.kengo_guidui2.includes(list[i]))) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      let list = ["equip1", "equip2", "equip3", "equip4", "equip5"].filter((item) => {
        return player.hasEnabledSlot(item) && (!player.storage.kengo_guidui2 || !player.storage.kengo_guidui2.includes(item));
      });
      const result = await player.chooseControl(list).set("prompt", "\u8BF7\u9009\u62E9\u5E9F\u9664\u4E00\u4E2A\u88C5\u5907\u680F").set("ai", () => {
        if (list.includes("equip1") && player.hasEmptySlot("equip1") && player.countCards("h", (card) => {
          return card.name == "sha" && player.getUseValue(card) > 0;
        })) {
          return "equip1";
        }
        if (list.includes("equip3") && player.hasEmptySlot("equip3")) {
          return "equip3";
        }
        if (list.includes("equip4") && player.hasEmptySlot("equip4")) {
          return "equip4";
        }
        if (list.includes("equip5") && player.hasEmptySlot("equip5")) {
          return "equip5";
        }
        if (list.includes("equip2") && player.hasEmptySlot("equip2")) {
          return "equip2";
        }
        return list.randomGet();
      }).forResult();
      await player.disableEquip(result.control);
      await player.draw(2);
    },
    group: ["kengo_weishang_sha", "kengo_weishang_shan"],
    ai: {
      order: 10,
      result: { player: 1 }
    }
  },
  kengo_weishang_sha: {
    trigger: { player: "useCardToPlayered" },
    forced: true,
    filter(event, player) {
      return event.card.name == "sha" && player.hasDisabledSlot(1) && event.target.countCards("he") > 0;
    },
    logTarget: "target",
    async content(event, trigger, player) {
      await trigger.target.chooseToDiscard("he", true);
    }
  },
  kengo_weishang_shan: {
    enable: ["chooseToUse", "chooseToRespond"],
    viewAs: { name: "shan" },
    filterCard: true,
    position: "hes",
    prompt: "\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u95EA\u4F7F\u7528\u6216\u6253\u51FA",
    viewAsFilter(player) {
      return player.hasDisabledSlot(2) && player.countCards("hes") > 0;
    },
    check(card) {
      return 1 / Math.max(0.1, get.value(card));
    },
    ai: {
      respondShan: true,
      skillTagFilter(player) {
        return player.hasDisabledSlot(2) && player.countCards("he") > 0;
      }
    }
  },
  kengo_guidui: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.countDisabledSlot() > 0;
    },
    async content(event, trigger, player) {
      const list = [];
      for (const slot of [1, 2, 3, 4, 5]) {
        list.push(...Array(player.countDisabledSlot(slot)).fill("equip" + slot));
      }
      player.enableEquip(list);
      if (!player.storage.kengo_guidui2) {
        player.storage.kengo_guidui2 = [];
      }
      player.storage.kengo_guidui2.addArray(list);
    },
    ai: {
      combo: "kengo_weishang"
    }
  },
  kengo_guidui2: { onremove: true },
  //岩泽雅美
  iwasawa_yinhang: {
    trigger: { player: "changeHp" },
    locked: true,
    line: { color: [235, 96, 138] },
    getIndex: (event) => Math.abs(event.changedHp),
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget([1, 2], get.prompt(event.skill), "\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C").set("ai", (target) => {
        return get.attitude(_status.event.player, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      targets.sortBySeat();
      await game.asyncDraw(targets);
    }
  },
  iwasawa_mysong: {
    trigger: {
      player: ["phaseBeginStart", "phaseAfter", "dyingBefore"]
    },
    forced: true,
    filter(event, player) {
      return event.name == "dying" || player.hp < 1;
    },
    async content(event, trigger, player) {
      if (trigger.name == "dying") {
        trigger.cancel();
      } else if (event.triggername == "phaseBeginStart") {
        player.addTempSkill("iwasawa_fenyin");
      } else {
        await player.die();
      }
    },
    nobracket: true,
    derivation: "iwasawa_fenyin"
  },
  iwasawa_refenyin: {
    audio: 2,
    audioname2: {
      wufan: "refenyin_wufan"
    },
    trigger: {
      global: ["loseAfter", "cardsDiscardAfter", "equipAfter"]
    },
    forced: true,
    filter(event, player) {
      if (player != _status.currentPhase) {
        return false;
      }
      let cards = event.getd();
      let list = [];
      for (let i = 0; i < cards.length; i++) {
        let card = cards[i];
        list.add(card.suit);
      }
      game.getGlobalHistory("cardMove", function(evt) {
        if (evt == event || evt.getParent() == event || evt.name != "lose" && evt.name != "cardsDiscard") {
          return false;
        }
        if (evt.name == "lose" && evt.position != ui.discardPile) {
          return false;
        }
        for (let i = 0; i < evt.cards.length; i++) {
          let card = evt.cards[i];
          list.remove(card.suit);
        }
      });
      return list.length > 0;
    },
    async content(event, trigger, player) {
      const list = [];
      const list2 = [];
      const cards = trigger.getd();
      for (const card of cards) {
        const suit = card.suit;
        list.add(suit);
        list2.add(suit);
      }
      game.getGlobalHistory("cardMove", (evt) => {
        if (evt == trigger || evt.getParent() == trigger || evt.name != "lose" && evt.name != "cardsDiscard") {
          return false;
        }
        if (evt.name == "lose" && evt.position != ui.discardPile) {
          return false;
        }
        for (const card of evt.cards) {
          const suit = card.suit;
          list.remove(suit);
          list2.add(suit);
        }
      });
      list2.sort();
      await player.draw(list.length);
      player.storage.iwasawa_refenyin_mark = list2;
      player.addTempSkill("iwasawa_refenyin_mark");
      player.markSkill("iwasawa_refenyin_mark");
    },
    subSkill: {
      mark: {
        onremove: true,
        intro: {
          content(s) {
            let str = "\u672C\u56DE\u5408\u5DF2\u7ECF\u8FDB\u5165\u8FC7\u5F03\u724C\u5806\u7684\u5361\u724C\u7684\u82B1\u8272\uFF1A";
            for (let i = 0; i < s.length; i++) {
              str += get.translation(s[i]);
            }
            return str;
          }
        }
      }
    }
  },
  iwasawa_fenyin: {
    mod: {
      aiOrder(player, card, num) {
        if (typeof card == "object" && player == _status.currentPhase) {
          let evt = player.getLastUsed();
          if (evt && evt.card && get.color(evt.card) != "none" && get.color(card) != "none" && get.color(evt.card) != get.color(card)) {
            return num + 10;
          }
        }
      }
    },
    audio: 2,
    trigger: { player: "useCard" },
    frequent: true,
    //usable:3,
    filter(event, player) {
      if (_status.currentPhase != player) {
        return false;
      }
      let evt = player.getLastUsed(1);
      if (!evt) {
        return false;
      }
      let color1 = get.color(evt.card);
      let color2 = get.color(event.card);
      return color1 && color2 && color1 != "none" && color2 != "none" && color1 != color2;
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    ai: {
      threaten(player, target) {
        if (target.hp < 1) {
          return 3;
        }
        return 1;
      }
    }
  },
  //井之原真人
  masato_baoquan: {
    trigger: { source: "damageBefore" },
    forced: true,
    async content(event, trigger, player) {
      const result = await player.chooseControl("\u9632\u6B62\u4F24\u5BB3", "\u589E\u52A0\u4F24\u5BB3").set("prompt", "\u66B4\u62F3\uFF1A\u9632\u6B62\u5373\u5C06\u5BF9" + get.translation(trigger.player) + "\u9020\u6210\u7684\u4F24\u5BB3\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u4EE4\u6B64\u4F24\u5BB3+2").set("choice", get.attitude(player, trigger.player) >= 0 ? 0 : 1).set("ai", () => {
        return _status.event.choice;
      }).forResult();
      if (result.control == "\u589E\u52A0\u4F24\u5BB3") {
        await player.loseMaxHp();
        trigger.num += 2;
      } else {
        trigger.cancel();
      }
    },
    ai: {
      effect: {
        player(card, player, target) {
          if (target && get.attitude(player, target) > 0 && get.tag(card, "damage")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  //西森柚咲&黑羽美砂
  yusa_yanyi: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return get.distance(player, target) <= player.hp;
    },
    selectTarget() {
      return [1, Math.max(_status.event.player.getAttackRange())];
    },
    line: "thunder",
    async content(event, trigger, player) {
      const { target } = event;
      let result;
      if (target.isHealthy()) {
        player.draw();
        return;
      } else {
        let name = get.translation(player);
        result = await target.chooseControl().set("choiceList", ["\u4EE4" + name + "\u6478\u4E00\u5F20\u724C", "\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4EA4\u7ED9" + name + "\u4E00\u5F20\u724C"]).set("ai", () => {
          return 1;
        }).forResult();
      }
      if (result && result.index == 0) {
        player.draw();
        return;
      } else if (result) {
        target.recover();
      }
      if (target != player && target.countCards("he") > 0) {
        const cardResult = await target.chooseCard("\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u724C", "he", true).forResult();
        result = cardResult;
      } else {
        return;
      }
      if (result && result.cards) {
        target.give(result.cards, player, "giveAuto");
      }
    },
    ai: {
      order: 10,
      result: {
        player(player, target) {
          return target.isHealthy() ? 1 : 0;
        },
        target(player, target) {
          if (target.isHealthy()) {
            return 0;
          }
          return get.recoverEffect(target, player, target);
        }
      }
    }
  },
  yusa_misa: {
    charlotte: true,
    trigger: { player: "useSkillAfter" },
    filter(event, player) {
      return event.skill == "yusa_yanyi" && !player.storage.dualside_over && Array.isArray(player.storage.dualside);
    },
    async content(event, trigger, player) {
      await player.turnOver();
    },
    ai: {
      combo: "yusa_yanyi"
    }
  },
  misa_yusa: {
    charlotte: true,
    trigger: { player: "misa_yehuoAfter" },
    filter(event, player) {
      return event.bool === true && !player.storage.dualside_over && Array.isArray(player.storage.dualside);
    },
    async content(event, trigger, player) {
      await player.turnOver();
    }
  },
  misa_yehuo: {
    charlotte: true,
    trigger: { global: "phaseDrawBegin1" },
    locked: true,
    line: { color: [236, 137, 52] },
    filter(event, player) {
      let target = event.player;
      return player.inRange(target) && player.countCards("he") >= get.distance(player, target);
    },
    async cost(event, trigger, player) {
      let next = player.chooseToDiscard("he", get.distance(player, trigger.player) || 1, get.prompt2(event.skill, trigger.player), "chooseonly");
      next.set("ai", (card) => {
        let val = _status.event.val;
        for (let i = 0; i < ui.selected.cards.length; i++) {
          val -= get.value(ui.selected.cards[i]);
        }
        return val - get.value(card);
      });
      next.set("val", -2 * get.attitude(player, trigger.player));
      event.result = await next.forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.discard(event.cards);
      let result;
      if (trigger.numFixed) {
        result = { index: 0 };
      } else if (trigger.player.isIn()) {
        const name = get.translation(trigger.player);
        result = await player.chooseControl().set("choiceList", ["\u5BF9" + name + "\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3", "\u4EE4" + name + "\u6B64\u51FA\u724C\u9636\u6BB5\u7684\u989D\u5B9A\u6478\u724C\u6570\u6539\u4E3A0"]).forResult();
      }
      if ((result == null ? void 0 : result.index) == 0) {
        await trigger.player.damage("fire");
      }
      if ((result == null ? void 0 : result.index) == 1) {
        trigger.changeToZero();
      }
    },
    ai: {
      fireAttack: true
    }
  },
  //宫泽有纪宁
  yukine_wenzhou: {
    trigger: { global: "phaseUseBegin" },
    filter(event, player) {
      return event.player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.forceDie = true;
      let ask = trigger.player.chooseCard("he", get.prompt(event.skill));
      if (player === trigger.player) {
        ask.set("prompt2", "\u9009\u62E9\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u4E0E\u6B64\u724C\u7C7B\u578B\u76F8\u540C\u7684\u724C\u3002\u672C\u56DE\u5408\u5185\u4F7F\u7528\u4E0E\u6B64\u724C\u7C7B\u578B\u76F8\u540C\u7684\u724C\u65F6\u4E0D\u53EF\u88AB\u5176\u4ED6\u89D2\u8272\u54CD\u5E94\u3002");
      } else {
        ask.set("prompt2", "\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9" + get.translation(player) + "\u7136\u540E\u5176\u53EF\u4EE5\u9009\u62E9\uFF1A\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF1B\u6216\u4EE4\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u4E0E\u6B64\u724C\u7C7B\u578B\u76F8\u540C\u7684\u724C\uFF0C\u4E14\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u4E0E\u6B64\u724C\u7C7B\u578B\u76F8\u540C\u7684\u724C\u65F6\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002");
      }
      ask.set("ai", (card) => {
        if (get.attitude(_status.event.player, _status.event.getParent().player) > 0) {
          return 10 - get.value(card);
        }
        return -1;
      });
      event.result = await ask.forResult();
    },
    async content(event, trigger, player) {
      const { cards } = event;
      event.forceDie = true;
      event.type = get.type(cards[0], "trick");
      if (trigger.player != player) {
        trigger.player.give(cards, player, "giveAuto");
      }
      let result;
      if (player == trigger.player || player.countCards("he") == 0) {
        result = { index: 1 };
      } else {
        result = await player.chooseControl().set("choiceList", ["\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9" + get.translation(trigger.player), "\u4EE4" + get.translation(trigger.player) + "\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20" + get.translation(event.type) + "\u724C\uFF0C\u4E14\u5176\u672C\u56DE\u5408\u5185\u4F7F\u7528\u4E0E\u6B64\u724C\u540D\u79F0\u76F8\u540C\u7684\u724C\u65F6\u4E0D\u53EF\u88AB\u54CD\u5E94"]).set("forceDie", true).set("ai", () => {
          if (get.attitude(_status.event.player, _status.event.getTrigger().player) > 0) {
            return 1;
          }
          return 0;
        }).forResult();
      }
      event.index = result.index;
      if (result.index == 1) {
        let magic = get.cardPile2((card) => {
          return get.type(card, "trick") == event.type;
        });
        if (magic) {
          trigger.player.addTempSkill("yukine_magic", "phaseUseEnd");
          trigger.player.storage.yukine_magic.add(magic.name);
          trigger.player.gain(magic, "draw");
        } else {
          return;
        }
      } else {
        const cardResult = await player.chooseCard("he", true, "\u9009\u62E9\u8981\u4EA4\u7ED9" + get.translation(trigger.player) + "\u7684\u724C").set("ai", (card) => {
          return -get.value(card, _status.event.getTrigger().player);
        }).forResult();
        result = cardResult;
      }
      if (event.index == 1) {
        game.updateRoundNumber();
      } else if (result.bool) {
        player.give(result.cards, trigger.player, "giveAuto");
      }
    }
  },
  yukine_magic: {
    trigger: { player: "useCard" },
    forced: true,
    popup: false,
    charlotte: true,
    filter(event, player) {
      return player.storage.yukine_magic && player.storage.yukine_magic.includes(event.card.name);
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(
        game.filterPlayer((current) => {
          if (player != current) {
            return true;
          }
          return !player.hasSkill("yukine_wenzhou");
        })
      );
    },
    onremove: true,
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = [];
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return player.storage.yukine_magic && player.storage.yukine_magic.includes(arg.card.name);
      }
    }
  },
  //神北小毬
  komari_tiankou: {
    trigger: {
      player: "useCard2",
      target: "useCardToTarget"
    },
    forced: true,
    filter(event, player, name) {
      if (name == "useCardToTarget" && player == event.player) {
        return false;
      }
      if (get.color(event.card) != "red") {
        return false;
      }
      if (get.tag(event.card, "damage")) {
        return false;
      }
      return ["basic", "trick"].includes(get.type(event.card));
    },
    async content(event, trigger, player) {
      const info = get.info(trigger.card);
      let list = [];
      if (!info.multitarget && info.allowMultiple !== false) {
        list = game.filterPlayer((current) => {
          return !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, trigger.player, current);
        });
      }
      if (list.length > 0) {
        const result = await player.chooseTarget("\u751C\u53E3\uFF1A\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u4E00\u4E2A\u989D\u5916\u76EE\u6807\uFF0C\u6216\u70B9\u3010\u53D6\u6D88\u3011\u6478\u4E00\u5F20\u724C\u3002", (candy, komari, rin) => {
          return _status.event.rin_chan.includes(rin);
        }).set("rin_chan", list).set("ai", (target) => {
          const evt = _status.event;
          return get.effect(target, evt.candy, evt.source, evt.player);
        }).set("candy", trigger.card).set("source", trigger.player).forResult();
        if (result.bool) {
          const rin = result.targets[0];
          trigger.targets.push(rin);
          player.line(rin, { color: [255, 224, 172] });
        } else {
          await player.draw();
        }
      } else {
        await player.draw();
      }
    }
  },
  komari_xueshang: {
    trigger: { global: "die" },
    forced: true,
    skillAnimation: true,
    chargingSkill: true,
    filter(event, player) {
      return player.hp > 0;
    },
    animationColor: "metal",
    async content(event, trigger, player) {
      player.addSkill("riki_xueshang");
      const map = {};
      const list = [];
      for (let i = 1; i <= player.hp; i++) {
        const cn = get.cnNumber(i, true);
        map[cn] = i;
        list.push(cn);
      }
      const result = await player.chooseControl(list, () => "\u4E00").set("prompt", "\u8840\u6B87\uFF1A\u8BF7\u9009\u62E9\u81EA\u5DF1\u53D7\u5230\u7684\u4F24\u5BB3\u7684\u70B9\u6570").forResult();
      const num = map[result.control] || 1;
      const targetList = game.filterPlayer((current) => current != player).sortBySeat();
      await player.damage(num);
      player.line(targetList, { color: [255, 224, 172] });
      if (!player.hasSkill(event.name)) {
        return;
      }
      for (const target of targetList) {
        await target.damage(num);
      }
    }
  },
  riki_xueshang: {
    trigger: { global: "dying" },
    forced: true,
    popup: false,
    charlotte: true,
    filter(event, player) {
      return event.getParent(2).name == "komari_xueshang" && event.getParent(2).player == player;
    },
    async content(event, trigger, player) {
      await player.removeSkills("komari_xueshang");
      await player.gainMaxHp(true);
      await player.recover();
    }
  },
  //鹰原羽未
  umi_chaofan: {
    enable: "phaseUse",
    usable: 1,
    selectCard: 2,
    complexCard: true,
    filter(summer, umi) {
      return umi.countCards("h") > 1;
    },
    check(ingredient) {
      return 7 - get.value(ingredient);
    },
    filterCard(ingredient) {
      if (ui.selected.cards.length) {
        return get.suit(ingredient) != get.suit(ui.selected.cards[0]);
      }
      return true;
    },
    line: { color: [251, 193, 217] },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      await player.draw();
      if (player.hp > 2) {
        await target.recover();
      } else if (player.hp == 2) {
        await target.draw(2);
      } else {
        await target.damage("fire", "nosource");
      }
    },
    ai: {
      order: 2,
      result: {
        target(umi, takahara) {
          if (umi.hp > 2 && takahara.isDamaged()) {
            return 2.2;
          }
          if (umi.hp == 2 && !takahara.hasSkillTag("nogain")) {
            return 2;
          }
          if (umi.hp < 2) {
            return get.damageEffect(takahara, umi, umi, "fire");
          }
        }
      }
    }
  },
  umi_lunhui: {
    trigger: { global: "phaseAfter" },
    filter(summer, umi) {
      if (get.itemtype(umi.getStorage("umi_shiroha")) === "player") {
        return false;
      }
      return summer.player != umi && umi.countCards("h") < umi.hp;
    },
    line: { color: [251, 193, 217] },
    logTarget: "player",
    charlotte: true,
    async content(event, trigger, player) {
      await player.loseHp();
      await player.draw(2);
      player.insertPhase();
      player.storage.umi_shiroha = trigger.player;
      player.addTempSkill("umi_shiroha", { player: "phaseAfter" });
    }
  },
  umi_shiroha: {
    mark: "character",
    intro: {
      content: "\u5230$\u7684\u8DDD\u79BB\u89C6\u4E3A1"
    },
    onremove: true,
    charlotte: true,
    mod: {
      globalFrom(umi, shiroha) {
        if (umi.storage.umi_shiroha == shiroha) {
          return -Infinity;
        }
      }
    }
  },
  umi_qihuan: {
    forceunique: true,
    enable: "chooseToUse",
    filter(summer, umi) {
      return summer.type == "dying" && umi.isDying() && [umi.name1, umi.name2].includes("key_umi");
    },
    limited: true,
    skillAnimation: true,
    charlotte: true,
    animationColor: "key",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.reinitCharacter("key_umi", "key_umi2", false);
      player.recover(game.countGroup() || 1);
      if (!game.dead.length) {
        event.finish();
        return;
      }
      const chara = [];
      const skills2 = [];
      for (const dead of game.dead) {
        const skill = [];
        if (dead.name && lib.character[dead.name]) skill.addArray(lib.character[dead.name][3]);
        if (dead.name2 && lib.character[dead.name2]) skill.addArray(lib.character[dead.name2][3]);
        if (skill.length) {
          chara.push(dead);
          skills2.push(skill);
        }
      }
      if (!chara.length) {
        event.finish();
        return;
      }
      const chosen = [];
      for (let i = 0; i < 2; i++) {
        const next = player.chooseTarget("\u662F\u5426\u83B7\u5F97\u4E00\u540D\u5DF2\u6B7B\u4EA1\u89D2\u8272\u7684\u4E00\u4E2A\u6280\u80FD\uFF1F");
        next.set("chara", chara);
        next.set("skills", skills2);
        next.set("chosen", chosen);
        next.set("filterTarget", (card, player2, target) => {
          if (target.isAlive()) return false;
          const evt = _status.event;
          if (!evt.chosen.length) return true;
          const skills3 = evt.skills[evt.chara.indexOf(target)];
          if (skills3.length == 1 && skills3[0] == evt.chosen[0]) return false;
          return true;
        });
        next.set("deadTarget", true);
        next.set("ai", () => Math.random());
        const charaResult = await next.forResult();
        if (!charaResult.bool) {
          event.finish();
          return;
        }
        const selectedChara = charaResult.targets[0];
        selectedChara.line(player, { color: [251, 193, 217] });
        const skillList = skills2[chara.indexOf(selectedChara)];
        skillList.removeArray(chosen);
        const skillResult = await player.chooseControl(skillList).set("prompt", "\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD").forResult();
        player.addSkills(skillResult.control);
        chosen.push(skillResult.control);
      }
    },
    ai: {
      order: 10,
      save: true,
      skillTagFilter(player, tag, target) {
        return player == target;
      },
      result: { player: 1 }
    }
  },
  //神尾晴子
  haruko_haofang: {
    mod: {
      cardname(card, player, name) {
        if (lib.card[card.name].type == "delay") {
          return "wuzhong";
        }
      }
    },
    trigger: { player: "drawBefore" },
    forced: true,
    filter(event, player) {
      return event.getParent().name == "wuzhong";
    },
    async content(event, trigger, player) {
      trigger.num += 2;
    }
  },
  haruko_zhuishi: {
    trigger: { global: "phaseJudgeBegin" },
    filter(misuzu) {
      return misuzu.player.countCards("j") > 0;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 1;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.gain(trigger.player.getCards("j"), trigger.player, "give", "bySelf");
      if (player.hp > 1) {
        await player.loseHp();
      }
    }
  },
  yuri_xingdong: {
    audio: 3,
    group: "yuri_xingdong_gain",
    subSkill: {
      mark: {
        mark: true,
        marktext: "\u4EE4",
        intro: {
          content: "\u8DF3\u8FC7\u4E0B\u4E2A\u56DE\u5408\u7684\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5"
        }
      },
      gain: {
        audio: 2,
        trigger: { player: "phaseUseBegin" },
        forced: true,
        async content(event, trigger, player) {
          const card = get.cardPile(function(card2) {
            return card2.name == "sha" || get.type(card2) == "trick";
          });
          if (card) {
            await player.gain(card, "gain2", "log");
          }
          game.updateRoundNumber();
        }
      }
    },
    enable: "phaseUse",
    usable: 1,
    locked: true,
    filter(event, player) {
      return player.countCards("h", lib.skill.yuri_xingdong.filterCard);
    },
    filterCard(card) {
      return card.name == "sha" || get.type(card) == "trick";
    },
    check(card) {
      return 1;
    },
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: 0,
    async content(event, trigger, player) {
      const { cards, target } = event;
      await player.give(cards, target);
      let result;
      if (!target.getCards("h").includes(cards[0])) {
        result = { bool: false };
      } else {
        result = await target.chooseUseTarget(
          cards[0],
          game.filterPlayer((current) => {
            return current != player;
          }),
          "\u8BF7\u4F7F\u7528\u5F97\u5230\u7684\u724C\uFF0C\u6216\u8005\u8DF3\u8FC7\u4E0B\u56DE\u5408\u7684\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5"
        ).forResult();
      }
      if (result.bool) {
        game.asyncDraw([player, target]);
        await game.delay();
      } else {
        target.addTempSkill("yuri_xingdong_mark", "phaseJudgeSkipped");
        target.skip("phaseJudge");
        target.skip("phaseDraw");
        target.addTempSkill("zhengjing3", {
          player: "phaseAfter"
        });
      }
    },
    ai: {
      order: 12,
      result: {
        target(player, target) {
          let card = ui.selected.cards[0];
          if (target.hasSkill("pingkou")) {
            return 1;
          }
          if (!card) {
            return 0;
          }
          let info = get.info(card);
          if (info.selectTarget == -1) {
            let eff = 0;
            game.countPlayer((current) => {
              if (current != player && target.canUse(card, current)) {
                eff += get.effect(current, card, target, target);
              }
            });
            if (eff > 0 || get.value(card) < 3) {
              return eff;
            }
            return 0;
          } else if (game.hasPlayer((current) => {
            return current != player && target.canUse(card, current) && get.effect(current, card, target, target) > 0;
          })) {
            return 1.5;
          } else if (get.value(card) < 3) {
            return -1;
          }
          return 0;
        }
      }
    }
  },
  yuri_wangxi: {
    audio: 2,
    trigger: { global: "dieAfter" },
    limited: true,
    mark: false,
    init(player) {
      if (player.hasZhuSkill("yuri_wangxi")) {
        player.markSkill("yuri_wangxi");
        player.storage.yuri_wangxi = false;
      }
    },
    zhuSkill: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      if (get.mode() != "identity") {
        return false;
      }
      if (!player.hasZhuSkill("yuri_wangxi")) {
        return false;
      }
      if (event.player.isIn()) {
        return false;
      }
      if (event.player.identity == "mingzhong") {
        return false;
      }
      let evt = event.getParent("yuri_xingdong");
      return evt && evt.name == "yuri_xingdong" && evt.player == player;
    },
    async cost(event, trigger, player) {
      event.result = await trigger.player.chooseBool("\u662F\u5426\u53D1\u52A8" + get.translation(player) + "\u7684\u3010\u5FD8\u9699\u3011\uFF1F").set("forceDie", true).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      let identity = "zhong";
      if (_status.mode == "purple") {
        if (["rNei", "bNei"].includes(player.identity)) {
          identity = player.identity;
        } else if (["rZhu", "rZhong", "bNei"].includes(player.identity)) {
          identity = "rZhong";
        } else {
          identity = "bZhong";
        }
      }
      game.broadcastAll(
        function(source, identity2) {
          if (source.node.dieidentity) {
            source.node.dieidentity.innerHTML = get.translation(identity2 + 2);
          }
          source.revive(2, false);
          source.identity = identity2;
          source.setIdentity();
        },
        trigger.player,
        identity
      );
      let evt = trigger.getParent("damage");
      if (evt.untrigger) {
        evt.untrigger(false, trigger.player);
      }
      game.addVideo("setIdentity", trigger.player, "zhong");
      await trigger.player.changeGroup(player.group);
      await trigger.player.draw();
    },
    ai: { combo: "yuri_xingdong" }
  },
  //枣恭介
  nk_shekong: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterCard: lib.filter.cardDiscardable,
    selectCard() {
      if (ui.selected.targets.length) {
        return [1, ui.selected.targets[0].countCards("he")];
      }
      return [1, Infinity];
    },
    filterTarget(event, player, target) {
      return target != player && target.countCards("he") >= Math.max(1, ui.selected.cards.length);
    },
    check(card) {
      if (!game.hasPlayer((current) => {
        return current != _status.event.player && get.attitude(_status.event.player, current) < 0 && current.countCards("he") > ui.selected.cards.length;
      })) {
        return 0;
      }
      return 6 - get.value(card);
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      const { cards, target } = event;
      const cardsx = cards.slice(0);
      const num = get.cnNumber(cards.length);
      const trans = get.translation(player);
      let prompt = "\u5F03\u7F6E" + num + "\u5F20\u724C\uFF0C\u7136\u540E" + trans + "\u6478\u4E00\u5F20\u724C";
      if (cards.length > 1) {
        prompt += "\uFF1B\u6216\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E" + trans + "\u6478" + num + "\u5F20\u724C";
      }
      const next = target.chooseToDiscard(prompt, "he", true);
      next.numx = cards.length;
      next.selectCard = function() {
        if (ui.selected.cards.length > 1) {
          return _status.event.numx;
        }
        return [1, _status.event.numx];
      };
      next.complexCard = true;
      next.ai = (card) => {
        if (ui.selected.cards.length == 0 || _status.event.player.countCards("he", (cardxq) => {
          return get.value(cardxq) < 7;
        }) >= _status.event.numx) {
          return 7 - get.value(card);
        }
        return -1;
      };
      const result = await next.forResult();
      if (result.bool) {
        if (result.cards.length == cards.length) {
          await player.draw();
        } else {
          await player.draw(cards.length);
        }
        cardsx.addArray(result.cards);
        for (let i = 0; i < cardsx.length; i++) {
          if (get.position(cardsx[i]) != "d") {
            cardsx.splice(i--, 1);
          }
        }
      } else {
        return;
      }
      if (cardsx.length) {
        const result2 = await player.chooseButton(["\u8BF7\u6309\u987A\u5E8F\u5C06\u5361\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF08\u5148\u9009\u62E9\u7684\u5728\u4E0A\uFF09", cardsx], true, cardsx.length).forResult();
        if (result2.bool) {
          const cardsx2 = result2.links;
          while (cardsx2.length) {
            const card = cardsx2.pop();
            card.fix();
            ui.cardPile.insertBefore(card, ui.cardPile.firstChild);
          }
        }
      }
    },
    ai: {
      order: 10,
      result: {
        target: -1
      }
    }
  },
  key_huanjie: {
    trigger: { player: ["drawBegin", "judgeBegin"] },
    forced: true,
    silent: true,
    popup: false,
    lastDo: true,
    filter(event) {
      return event.name == "draw" || !event.directresult;
    },
    async content(event, trigger, player) {
      if (trigger.name == "draw") {
        if (trigger.bottom) {
          trigger.bottom = false;
        } else {
          trigger.bottom = true;
        }
      } else {
        trigger.directresult = get.bottomCards()[0];
      }
    },
    ai: {
      abnormalDraw: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "abnormalDraw") {
          return !arg || arg === "bottom";
        }
      }
    }
  },
  //此花露西娅
  lucia_duqu: {
    trigger: {
      player: ["damage", "loseHpBefore", "useCardBefore"],
      source: "damage"
    },
    forced: true,
    charlotte: true,
    filter(event, player, onrewrite) {
      if (onrewrite == "loseHpBefore") {
        return event.type == "du";
      }
      return event.source != void 0 && event.source != event.player;
    },
    async content(event, trigger, player) {
      const onrewrite = event.triggername;
      if (onrewrite == "loseHpBefore") {
        trigger.cancel();
        await player.recover(trigger.num);
      } else {
        const another = trigger[trigger.source == player ? "player" : "source"];
        player.line(another, { color: [220, 90, 139] });
        another.gain(game.createCard2("du"), "gain2");
      }
    },
    ai: {
      usedu: true
    }
  },
  lucia_zhenren: {
    trigger: { global: "phaseJieshuBegin" },
    forced: true,
    charlotte: true,
    filter(event, player) {
      return player.countCards("e") > 0;
    },
    async content(event, trigger, player) {
      const es = player.getCards("e");
      let count = es.length;
      await player.discard(es);
      while (count > 0) {
        count--;
        if (!game.hasPlayer((current) => current.countDiscardableCards(player, "ej") > 0)) {
          break;
        }
        const result = await player.chooseTarget("\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u5F03\u7F6E\u5176\u88C5\u5907\u533A\u6216\u5224\u5B9A\u533A\u5185\u7684\u4E00\u5F20\u724C\u3002", true, (card, player2, target) => target.countDiscardableCards(player2, "ej") > 0).set("ai", (target) => {
          const att = get.attitude(_status.event.player, target);
          if (target.countCards("j") && att > 0) {
            return att * 1.5;
          }
          return -att;
        }).forResult();
        if (result.bool && result.targets && result.targets.length) {
          const target = result.targets[0];
          player.line(target, { color: [220, 90, 139] });
          await player.discardPlayerCard(target, "ej", true);
        }
      }
    }
  }
};
var skill_default = skills;
export {
  skill_default as default
};
