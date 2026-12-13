import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //龙起襄樊
  //龙庞德
  dragtaiguan: {
    audio: "juesi",
    enable: "phaseUse",
    usable(skill, player) {
      return Math.max(1, player.getDamagedHp());
    },
    filterCard: true,
    filterTarget(card, player, target) {
      return player.inRange(target) && target.countDiscardableCards(target, "he");
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await target.chooseToDiscard("he", true).forResult();
      if (result.cards[0].name !== "sha" && player.getHp() <= target.getHp()) {
        await player.chooseUseTarget("juedou", true, [target]);
      }
    }
  },
  //关羽
  //界界关羽
  dragchaojue: {
    trigger: { player: "phaseZhunbeiBegin" },
    frequent: true,
    /*filter(event, player) {
    	if (!game.hasPlayer(target => target !== player)) return false;
    	return player.countCards("h", card => _status.connectMode || lib.filter.cardDiscardable(card, player));
    },
    async cost(event, trigger, player) {
    	event.result = await player
    		.chooseToDiscard(get.prompt2(event.skill), "h")
    		.set("ai", card => {
    			const player = get.event().player;
    			if (!game.hasPlayer(target => get.attitude(player, target) < 0)) return 0;
    			if (get.suit(card, player) === "diamond") return 8 - get.value(card);
    			return 7.5 - get.value(card);
    		})
    		.set("logSkill", event.skill)
    		.forResult();
    },
    popup: false,*/
    async content(event, trigger, player) {
      await player.draw();
      if (!player.countCards("h")) {
        return;
      }
      const result = await player.chooseCard("\u8D85\u7EDD\uFF1A\u5C55\u793A\u4E00\u5F20\u624B\u724C", "h", true).set("ai", (card) => {
        const player2 = get.event().player;
        if (get.suit(card, player2) === "diamond") {
          return 3;
        }
        return 1;
      }).forResult();
      if (!result.bool) {
        return;
      }
      await player.showCards(result.cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u8D85\u7EDD\u3011`);
      const targets = game.filterPlayer((target) => target !== player).sortBySeat();
      if (targets.length) {
        const suits = result.cards.reduce((list, card) => list.add(get.suit(card, player)), []).sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
        player.line(targets);
        for (const i of targets) {
          i.addTempSkill("dragchaojue_buff");
          i.markAuto("dragchaojue_buff", suits);
        }
        for (const target of targets) {
          const { bool } = await target.chooseToGive(player, (card, player2) => get.event().suits.includes(get.suit(card)), "h", "give").set("suits", suits).set("ai", (card) => {
            const player2 = get.event().player;
            const target2 = get.event().getParent().player;
            const att = get.attitude(player2, target2);
            if (att > 0) {
              return 7.5 - get.value(card);
            }
            if (att > -1) {
              return 0;
            }
            if (att < 0 && get.attitude(target2, player2) < 0 && player2.getSkills(null, false, false).some((skill) => {
              if (get.is.locked(skill, player2)) {
                return false;
              }
              const info = get.info(skill);
              return info && info.ai && (info.ai.maixie || info.ai.maixie_hp || info.ai.maixie_defend);
            }) && player2.getHp() <= 2) {
              return 7.5 - get.value(card);
            }
            return 0;
          }).set("prompt", `\u8D85\u7EDD\uFF1A\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20${get.translation(suits)}\u624B\u724C\uFF0C\u6216\u672C\u56DE\u5408\u975E\u9501\u5B9A\u6280\u5931\u6548`).forResult();
          if (!bool) {
            target.addTempSkill("fengyin");
          }
        }
      }
    },
    subSkill: {
      buff: {
        onremove: true,
        charlotte: true,
        mod: {
          cardEnabled2(card, player) {
            if (player.getStorage("dragchaojue_buff").includes(get.suit(card))) {
              return false;
            }
          }
        },
        marktext: "\u7EDD",
        intro: { content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA$\u724C" }
      }
    }
  },
  dragjunshen: {
    mod: {
      targetInRange(card, player) {
        if (get.suit(card) === "diamond" && card.name === "sha") {
          return true;
        }
      }
    },
    locked: false,
    enable: ["chooseToUse", "chooseToRespond"],
    filterCard(card, player) {
      return get.color(card) === "red";
    },
    viewAsFilter(player) {
      return player.countCards("hes", { color: "red" });
    },
    position: "hes",
    viewAs: { name: "sha" },
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u4F5C\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA",
    check(card) {
      const val = get.value(card);
      if (_status.event.name === "chooseToRespond") {
        return 1 / Math.max(0.1, val);
      }
      return 5 - val;
    },
    ai: {
      order(item, player) {
        if (!player || !_status.event.type || _status.event.type !== "phase") {
          return 0.1;
        }
        return get.order({ name: "sha" }, player) + 0.3;
      },
      respondSha: true,
      skillTagFilter(player) {
        if (!player.countCards("hes", { color: "red" })) {
          return false;
        }
      }
    },
    group: ["dragjunshen_add", "dragjunshen_damage"],
    subSkill: {
      add: {
        trigger: { player: "useCard2" },
        filter(event, player) {
          if (event.card.name !== "sha" || get.suit(event.card) !== "heart") {
            return false;
          }
          return game.hasPlayer((target) => target !== player && !event.targets.includes(target) && lib.filter.targetEnabled2(event.card, player, target) && lib.filter.targetInRange(event.card, player, target));
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget(get.prompt(event.skill), `\u4E3A${get.translation(trigger.card)}\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807`, (card, player2, target) => {
            const evt = get.event().getTrigger();
            return target !== player2 && !evt.targets.includes(target) && lib.filter.targetEnabled2(evt.card, player2, target) && lib.filter.targetInRange(evt.card, player2, target);
          }).set("ai", (target) => get.effect(target, _status.event.getTrigger().card, _status.event.player)).forResult();
        },
        async content(event, trigger, player) {
          trigger.targets.addArray(event.targets);
        }
      },
      damage: {
        trigger: { source: "damageBegin1" },
        filter(event, player) {
          const evt = event.getParent(2);
          return evt.name === "useCard" && evt.skill === "dragjunshen";
        },
        logTarget: "player",
        prompt2(event, player) {
          const prompt = "\u5F03\u7F6E\u5176\u4E00\u5F20\u624B\u724C\uFF0C\u6216\u4EE4\u6B64\u4F24\u5BB3+1";
          if (!event.player.countDiscardableCards(event.player, "e")) {
            return prompt;
          }
          return `\u4EE4${get.translation(event.player)}\u5F03\u7F6E\u88C5\u5907\u533A\u6240\u6709\u724C\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u7B49\u91CF\u6B21\uFF1A${prompt}`;
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          await target.discard(target.getDiscardableCards(target, "e"));
          const num = Math.max(
            1,
            target.getHistory("lose", (evt) => evt.type === "discard" && evt.getParent(2) === event).reduce((sum, evt) => {
              var _a, _b;
              return sum += (_b = (_a = evt.getl(target)) == null ? void 0 : _a.cards2) == null ? void 0 : _b.length;
            }, 0)
          );
          let count = 0;
          while (count < num) {
            count++;
            let result;
            if (!target.countDiscardableCards(player, "h")) {
              result = { index: 1 };
            } else {
              result = await player.chooseControl().set("choiceList", [`\u5F03\u7F6E${get.translation(target)}\u4E00\u5F20\u624B\u724C`, "\u4EE4\u6B64\u4F24\u5BB3+1"]).set("ai", () => {
                const player2 = get.event().player;
                const trigger2 = get.event().getTrigger();
                const eff1 = get.effect(trigger2.player, { name: "guohe_copy2" }, player2, player2);
                const eff2 = get.damageEffect(trigger2.player, player2, player2);
                if (eff1 > eff2) {
                  return 0;
                }
                return 1;
              }).forResult();
            }
            if (result.index === 0) {
              await player.discardPlayerCard(target, "h", true);
            } else {
              trigger.num++;
            }
          }
        }
      }
    }
  },
  //龙曹仁
  draglizhong: {
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      const choiceList = ["\u5C06\u4EFB\u610F\u5F20\u88C5\u5907\u724C\u81F3\u4E8E\u4EFB\u610F\u540D\u89D2\u8272\u7684\u88C5\u5907\u533A", "\u4EE4\u4F60\u6216\u4EFB\u610F\u540D\u88C5\u5907\u533A\u91CC\u6709\u724C\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C"];
      const choices = ["\u7F6E\u5165\u88C5\u5907", "\u56E2\u4F53\u6478\u724C", "cancel2"];
      if (!player.countCards("he", (card) => {
        if (get.type(card) !== "equip") {
          return false;
        }
        return game.hasPlayer((target) => target.canEquip(card));
      })) {
        choices.shift();
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      const { control } = await player.chooseControl(choices).set("prompt", `###${get.prompt(event.skill)}###\u9009\u62E9\u9996\u5148\u6267\u884C\u7684\u4E00\u9879`).set("choiceList", choiceList).set("ai", () => get.event().controls[0]).forResult();
      event.result = { bool: control !== "cancel2", cost_data: control };
    },
    async content(event, trigger, player) {
      let choices = ["\u7F6E\u5165\u88C5\u5907", "\u56E2\u4F53\u6478\u724C"];
      let used = false;
      if (event.cost_data === "\u56E2\u4F53\u6478\u724C") {
        choices.reverse();
      }
      choices.push(event.cost_data);
      for (let i = 1; i <= 3; i++) {
        if (i === 3 && used) {
          break;
        }
        switch (choices[i - 1]) {
          case "\u7F6E\u5165\u88C5\u5907": {
            while (player.hasCard((card) => {
              if (get.type(card) !== "equip") {
                return false;
              }
              return game.hasPlayer((target) => target.canEquip(card));
            }, "he")) {
              const { bool, cards, targets } = await player.chooseCardTarget({
                prompt: "\u5389\u6218\uFF1A\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u88C5\u5907\u533A",
                filterCard(card) {
                  return get.type(card) === "equip";
                },
                position: "he",
                filterTarget(card, player2, target) {
                  return target.canEquip(card);
                },
                ai1(card) {
                  return 6 - get.value(card);
                },
                ai2(target) {
                  const player2 = get.event().player;
                  const att = get.attitude(player2, target);
                  if (att <= 0 || target.countCards("e")) {
                    return 0;
                  }
                  return att * (target === player2 ? 1 : 3);
                }
              }).forResult();
              if (bool) {
                if (i === 1 && !used) {
                  used = true;
                }
                const card = cards[0];
                const target = targets[0];
                player.line(target);
                if (target !== player) {
                  player.$give(card, target, false);
                }
                await game.delay(0.5);
                await target.equip(card);
              } else {
                break;
              }
            }
            break;
          }
          case "\u56E2\u4F53\u6478\u724C": {
            const result = await player.chooseTarget(
              "\u5389\u6218\uFF1A\u4EE4\u4F60\u6216\u4EFB\u610F\u540D\u88C5\u5907\u533A\u6709\u724C\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C",
              (card, player2, target) => {
                if (target !== player2 && !target.countCards("e")) {
                  return false;
                }
                if (ui.selected.targets.length) {
                  const choose = ui.selected.targets[0];
                  if (choose === player2 && !player2.countCards("e")) {
                    return false;
                  }
                }
                return true;
              },
              [1, Infinity]
            ).set("multitarget", true).set("complexTarget", true).set("ai", (target) => {
              const player2 = get.event().player;
              if (!player2.countCards("e")) {
                if (game.countPlayer((choose) => choose.countCards("e") && get.attitude(player2, choose) > 0) > 1 && target === player2) {
                  return 0;
                }
              }
              return get.attitude(player2, target);
            }).forResult();
            if (result.bool) {
              if (i === 1 && !used) {
                used = true;
              }
              const targets = result.targets.sortBySeat();
              player.line(targets);
              choices.addArray(targets);
              for (const target of targets) {
                await target.draw("nodelay");
              }
              await game.delayx();
            }
            break;
          }
        }
      }
      choices = choices.slice(3);
      if (choices.length) {
        choices.sortBySeat();
        player.line(choices);
        for (const target of choices) {
          target.addTempSkill("draglizhong_effect", "roundStart");
        }
        await game.delayx();
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + 2;
          }
        },
        enable: "chooseToUse",
        filterCard: true,
        position: "e",
        viewAs: { name: "wuxie" },
        filter(event, player) {
          return player.countCards("e") > 0;
        },
        viewAsFilter(player) {
          return player.countCards("e") > 0;
        },
        prompt: "\u5C06\u4E00\u5F20\u88C5\u5907\u533A\u7684\u724C\u5F53\u4F5C\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528",
        check(card) {
          return 8 - get.equipValue(card);
        },
        mark: true,
        marktext: "\u5B88",
        intro: { content: "\u624B\u724C\u4E0A\u9650+2\uFF0C\u53EF\u5C06\u88C5\u5907\u533A\u7684\u724C\u5F53\u4F5C\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528" }
      }
    }
  },
  //撅碎（难视
  dragjuesui: {
    trigger: { global: "dying" },
    filter(event, player) {
      return !player.getStorage("dragjuesui").includes(event.player) && event.player.hasEnabledSlot();
    },
    check(event, player) {
      const target = event.player;
      if (get.attitude(player, target) <= 0) {
        return false;
      }
      return player.countCards("hs", (card) => player.canSaveCard(card, target)) + target.countCards("hs", (card) => target.canSaveCard(card, target)) < 1 - target.hp;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      player.markAuto("dragjuesui", [target]);
      const { bool } = await target.chooseBool("\u662F\u5426\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F31\u70B9\u5E76\u5E9F\u9664\u88C5\u5907\u680F\uFF1F").forResult();
      if (bool) {
        await target.recoverTo(1);
        const disables = [];
        for (let i = 1; i <= 5; i++) {
          for (let j = 0; j < target.countEnabledSlot(i); j++) {
            disables.push(i);
          }
        }
        if (disables.length) {
          await target.disableEquip(disables);
        }
        target.addSkill("dragjuesui_wusheng");
      } else {
        target.chat("\u62D2\u7EDD\uFF01");
      }
    },
    init(player) {
      if (player.getStorage("dragjuesui").length) {
        player.markSkill("dragjuesui");
      }
    },
    intro: { content: "\u5DF2\u5BF9$\u53D1\u52A8\u8FC7\u6B64\u6280\u80FD" },
    subSkill: {
      wusheng: {
        charlotte: true,
        mark: true,
        marktext: "\u788E",
        intro: { content: "\u6B8A\u6B7B\u4E00\u640F\uFF01\u53EF\u5C06\u9ED1\u8272\u975E\u57FA\u672C\u724C\u5F53\u4F5C\u65E0\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u4F7F\u7528" },
        mod: {
          cardUsable(card, player, num) {
            if (card.storage && card.storage.dragjuesui) {
              return Infinity;
            }
          }
        },
        enable: ["chooseToUse", "chooseToRespond"],
        filterCard(card, player) {
          return get.color(card) === "black" && get.type(card) !== "basic";
        },
        position: "hse",
        viewAs: { name: "sha", storage: { dragjuesui: true } },
        viewAsFilter(player) {
          if (!player.countCards("hes", (card) => get.color(card) === "black" && get.type(card) !== "basic")) {
            return false;
          }
        },
        prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u975E\u57FA\u672C\u724C\u5F53\u4F5C\u65E0\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA",
        check(card) {
          return 7 - get.value(card);
        },
        ai: {
          order(item, player) {
            if (!player || !_status.event.type || _status.event.type !== "phase") {
              return 0.1;
            }
            return get.order({ name: "sha" }, player) * 0.99;
          },
          respondSha: true,
          skillTagFilter(player) {
            if (!player.countCards("hes", (card) => get.color(card) === "black" && get.type(card) !== "basic")) {
              return false;
            }
          }
        }
      }
    }
  },
  //吕常×SP淳于琼√
  dragjuwu: {
    trigger: { target: "shaBefore" },
    filter(event, player) {
      return !game.hasNature(event.card) && game.countPlayer((target) => event.player.inRange(target)) >= 3;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (card.name === "sha" && !game.hasNature(card) && game.countPlayer((targetx) => player.inRange(targetx)) >= 3) {
            return "zerotarget";
          }
        }
      }
    }
  },
  dragshouxiang: {
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      if (!game.hasPlayer((target) => target.inRange(player))) {
        return false;
      }
      return !event.numFixed;
    },
    frequent: true,
    async content(event, trigger, player) {
      const num = Math.min(
        3,
        game.countPlayer((target) => target.inRange(player))
      );
      trigger.num += num;
      const result = await player.chooseTarget(`\u5B88\u8944\uFF1A\u9009\u62E9\u81F3\u591A${num}\u540D\u89D2\u8272`, true, [1, num]).set("ai", (target) => {
        const player2 = get.player();
        return get.attitude(player2, target);
      }).forResult();
      if (result.bool) {
        player.line(result.targets, "green");
        for (const target of result.targets.sortBySeat(_status.currentPhase)) {
          player.when({
            player: "phaseDrawEnd"
          }).filter((evt) => evt === trigger).step(async (event2, trigger2, player2) => {
            const bool1 = player2.countCards("h") && player2 !== target;
            const bool2 = player2.countCards("hes", (card) => {
              if (get.name(card, player2) !== "sha") {
                return false;
              }
              const tao = get.autoViewAs({ name: "tao" }, [card]);
              if (!lib.filter.cardEnabled(tao, player2, "forceEnable")) {
                return false;
              }
              return lib.filter.targetEnabled2(tao, player2, target);
            });
            let result2 = bool1 ? bool2 ? 2 : 0 : bool2 ? 1 : -1;
            if (result2 === -1) {
              return;
            }
            if (result2 === 2) {
              const result22 = await player2.chooseControl().set("choiceList", [`\u4EA4\u7ED9${get.translation(target)}\u4E00\u5F20\u724C`, `\u5C06\u4E00\u5F20\u3010\u6740\u3011\u5F53\u4F5C\u3010\u6843\u3011\u5BF9${get.translation(target)}\u4F7F\u7528`]).set("eff", get.effect(target, { name: "tao" }, player2, player2)).set("ai", () => {
                if (get.event().eff > 0) {
                  return 1;
                }
                return 0;
              }).forResult();
              result2 = result22.index;
            }
            if (result2 === 1) {
              const result22 = await player2.chooseCard({
                prompt: `\u5C06\u4E00\u5F20\u3010\u6740\u3011\u5F53\u4F5C\u3010\u6843\u3011\u5BF9${get.translation(target)}\u4F7F\u7528`,
                position: "hes",
                filterCard(card) {
                  if (get.name(card, get.player()) !== "sha") {
                    return false;
                  }
                  const tao = get.autoViewAs({ name: "tao" }, [card]);
                  const target2 = get.event().target;
                  if (!lib.filter.cardEnabled(tao, player2, "forceEnable")) {
                    return false;
                  }
                  return lib.filter.targetEnabled2(tao, player2, target2);
                },
                forced: true,
                ai(card) {
                  return 7 - get.value(card);
                },
                target
              }).forResult();
              if (result22.bool) {
                await player2.useCard(get.autoViewAs({ name: "tao" }, result22.cards), result22.cards, [target]);
              }
            } else {
              await player2.chooseToGive("h", true, target);
            }
          });
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: "phaseDiscardBegin" },
        filter(event, player) {
          return game.hasPlayer((target) => target.inRange(player));
        },
        forced: true,
        async content(event, trigger, player) {
          const num = Math.min(
            5,
            game.countPlayer((target) => target.inRange(player))
          );
          if (num) {
            if (_status.connectMode) {
              game.broadcastAll(() => _status.noclearcountdown = true);
            }
            const list = [];
            while (num - list.length > 0 && player.hasCard((card) => !list.some((list2) => list2[1] === card), "h") && game.hasPlayer((target) => target !== player && !list.some((list2) => list2[0] === target))) {
              const { bool, targets, cards } = await player.chooseCardTarget({
                prompt: "\u5B88\u8944\uFF1A\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u4EFB\u610F\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C",
                prompt2: `\uFF08\u8FD8\u53EF\u5206\u914D${num - list.length}\u5F20\uFF09`,
                position: "h",
                animate: false,
                filterCard(card, player2) {
                  return !get.event().list.some((list2) => list2[1] === card);
                },
                filterTarget(card, player2, target) {
                  return target !== player2 && !get.event().list.some((list2) => list2[0] === target);
                },
                ai1(card) {
                  if (card.name === "shan") {
                    return 1;
                  }
                  return Math.random();
                },
                ai2(target) {
                  return get.attitude(get.event().player, target);
                }
              }).set("list", list).forResult();
              if (bool) {
                list.push([targets[0], cards[0]]);
                player.addGaintag(cards, "olsujian_given");
              } else {
                break;
              }
            }
            if (_status.connectMode) {
              game.broadcastAll(() => {
                delete _status.noclearcountdown;
                game.stopCountChoose();
              });
            }
            if (list.length) {
              await game.loseAsync({
                gain_list: list,
                player,
                cards: list.slice().flatMap((list2) => list2[1]),
                giver: player,
                animate: "giveAuto"
              }).setContent("gaincardMultiple");
            }
          }
        }
      }
    }
  }
};
var offline_longyutao_default = skills;
export {
  offline_longyutao_default as default
};
