import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //26版线下
  zc26_haoshi: {
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed;
    },
    check(event, player) {
      const maxList = game.filterPlayer().map((current) => {
        let num = current.countCards("h");
        if (current === player) {
          num += event.num + 2;
        }
        return num;
      });
      const minList = game.filterPlayer((current) => current.isMinHandcard());
      let max = Math.max(...maxList);
      if (maxList.filter((i) => i === max).length > 1) {
        max = null;
      }
      if (!max) {
        return true;
      }
      if (minList.some((min) => get.attitude(player, min) > 0)) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      trigger.num += 2;
      player.when({ player: "phaseDrawEnd" }).filter((evt) => evt === trigger).step(async (event2, trigger2, player2) => {
        const max = game.findPlayer((current) => current.isMaxHandcard(true));
        const minList = game.filterPlayer((current) => current.isMinHandcard());
        if (!max) {
          return;
        }
        let targets;
        if (minList.length === 1) {
          targets = minList;
        } else {
          targets = (await player2.chooseTarget(true, `\u597D\u65BD\uFF1A\u9009\u62E9\u4E00\u540D\u624B\u724C\u6700\u5C11\u7684\u89D2\u8272\u83B7\u5F97${get.translation(max)}\u7684\u4E00\u534A\u624B\u724C\uFF08\u5411\u4E0B\u53D6\u6574\uFF09`).set("filterTarget", (_, player3, target) => target.isMinHandcard()).set("ai", (target) => get.attitude(get.player(), target) * (target.getDamagedHp() + 1)).forResult()).targets;
        }
        if (!(targets == null ? void 0 : targets.length)) {
          return;
        }
        const min = targets[0];
        if (!max.countGainableCards(min, "h") || !Math.floor(max.countCards("h") / 2)) {
          return;
        }
        await max.chooseToGive(true, min, Math.floor(max.countCards("h") / 2));
      });
    }
  },
  zc26_dimeng: {
    usable: 1,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => {
        if (current === player) {
          return false;
        }
        const num = current.countCards("h");
        return game.hasPlayer((current2) => {
          if (current2 === current || current2 === player) {
            return false;
          }
          return Math.abs(num - current2.countCards("h")) < 3;
        });
      });
    },
    selectTarget: 2,
    complexTarget: true,
    filterTarget(_, player, target) {
      if (target === player) {
        return false;
      }
      if (!ui.selected.targets.length) {
        return true;
      }
      return Math.abs(ui.selected.targets[0].countCards("h") - target.countCards("h")) < 3;
    },
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const targets = event.targets.slice().sortBySeat(_status.currentPhase);
      while (targets.length) {
        let num = 3;
        const target = targets.shift();
        while (num > 0) {
          num--;
          if (!target.isIn()) {
            break;
          }
          const result = await target.chooseToUse().set("filterCard", (card, player2, event2) => {
            if (get.position(card) !== "h") {
              return false;
            }
            return lib.filter.filterCard.apply(this, [card, player2, event2]);
          }).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            break;
          }
        }
      }
      if (!event.targets.every((target) => target.isIn())) {
        return;
      }
      await event.targets[0].swapHandcards(event.targets[1]);
    },
    ai: {
      order: 10,
      threaten: 3,
      expose: 0.9,
      result: {
        target(player, target) {
          if (get.attitude(player, target) < 0) {
            return 0;
          }
          return (target.countCards("h") + 1) * get.sgnAttitude(player, target);
        }
      }
    }
  },
  zc26_qiaobian: {
    trigger: { global: "roundStart" },
    filter(event, player) {
      const lastTarget = get.info("zc26_qiaobian").getLastTarget(player);
      return game.hasPlayer((current) => current !== lastTarget);
    },
    async cost(event, trigger, player) {
      const lastTarget = get.info("zc26_qiaobian").getLastTarget(player);
      event.result = await player.chooseTarget(get.prompt2(event.skill), (_, player2, target) => target !== get.event().lastTarget).set("ai", (target) => get.attitude(get.player(), target) * target.countCards("h")).set("lastTarget", lastTarget).forResult();
    },
    async content(event, trigger, player) {
      await game.asyncDraw([player, ...event.targets].sortBySeat());
      player.setStorage("zc26_qiaobian_effect", event.targets[0], true);
      player.addTempSkill("zc26_qiaobian_effect", { global: "roundEnd" });
    },
    getLastTarget(player) {
      var _a, _b;
      const historys = player.getRoundHistory("useSkill", (evt) => evt.skill === "zc26_qiaobian", 1);
      if (!historys.length) {
        return null;
      }
      return (_b = (_a = historys[0]) == null ? void 0 : _a.targets) == null ? void 0 : _b[0];
    },
    subSkill: {
      effect: {
        charlotte: true,
        init(player, skill) {
          const target = player.getStorage(skill);
          if (target) {
            player.markSkillCharacter(skill, target, "\u5DE7\u53D8", `\u672C\u8F6E\u6307\u5B9A${get.translation(target)}\u4E3A\u76EE\u6807`);
          }
        },
        onremove: true,
        trigger: { global: ["phaseJudgeBefore", "phaseDrawBefore", "phaseUseBefore", "phaseDiscardBefore"] },
        filter(event, player) {
          if (!player.countDiscardableCards(player, "he")) {
            return false;
          }
          return player.getStorage("zc26_qiaobian_effect") === event.player;
        },
        async cost(event, trigger, player) {
          let check;
          let str = `\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u8DF3\u8FC7\u5176${get.translation(trigger.name)}`;
          if (trigger.name === "phaseDraw") {
            str += "\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C";
          }
          if (trigger.name === "phaseUse") {
            str += "\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C";
          }
          switch (trigger.name) {
            case "phaseJudge":
              check = trigger.player.countCards("j");
              break;
            case "phaseDraw": {
              let num = 0;
              let num2 = 0;
              const players = game.filterPlayer((current) => current !== trigger.player);
              for (const current of players) {
                let hs = current.countGainableCards(trigger.player, "h");
                if (current === player) {
                  hs--;
                }
                if (hs) {
                  const att = get.attitude(trigger.player, current);
                  if (att <= 0) {
                    num++;
                  }
                  if (att < 0) {
                    num2++;
                  }
                }
              }
              if (trigger.num < 2) {
                check = true;
              }
              check = num >= 2 && num2 > 0;
              break;
            }
            case "phaseUse":
              if (!trigger.player.canMoveCard(true)) {
                check = false;
              } else {
                check = game.hasPlayer((current) => get.attitude(trigger.player, current) > 0 && current.countCards("j"));
                if (!check) {
                  if (trigger.player.countCards("h") > trigger.player.hp + 1) {
                    check = false;
                  } else if (trigger.player.mayHaveSha() && trigger.player.getUseValue("sha") > 0) {
                    check = false;
                  } else {
                    check = true;
                  }
                }
              }
              break;
            case "phaseDiscard":
              check = trigger.player.needsToDiscard();
              break;
          }
          event.result = await player.chooseToDiscard(get.prompt(event.skill, trigger.player), str).set("ai", (card) => {
            if (!_status.event.check) {
              return -1;
            }
            return 7 - get.value(card);
          }).set("check", check).set("chooseonly", true).forResult();
        },
        async content(event, trigger, player) {
          var _a;
          await player.discard(event.cards);
          trigger.cancel();
          game.log(trigger.player, "\u8DF3\u8FC7\u4E86", `#y${get.translation(trigger.name)}`);
          if (trigger.name === "phaseUse") {
            if (!trigger.player.canMoveCard()) {
              return;
            }
            await trigger.player.moveCard();
          } else if (trigger.name === "phaseDraw") {
            const result = await trigger.player.chooseTarget([1, 2], "\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C", (card, player2, target) => target !== player2 && target.countGainableCards(player2, "h")).set("ai", (target) => get.effect(target, { name: "shunshou_copy2" }, get.player(), get.player())).forResult();
            if (!(result == null ? void 0 : result.bool) || !((_a = result.targets) == null ? void 0 : _a.length)) {
              return;
            }
            result.targets.sortBySeat();
            trigger.player.line(result.targets, "green");
            await trigger.player.gainMultiple(result.targets);
            await game.delay();
          }
        },
        ai: {
          threaten: 3
        }
      }
    }
  },
  //SP徐氏
  zc26_longchen: {
    audio: "wengua",
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        const list = [
          ["damage", "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3"],
          ["draw", "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B"]
        ];
        return ui.create.dialog("\u9F99\u8C36", [list, "textbutton"], "hidden");
      },
      check(button) {
        const player = get.player();
        const getE = (current) => {
          if (button.link === "damage") {
            return get.damageEffect(current, player, player);
          }
          return get.effect(current, { name: "draw" }, player, player) + get.recoverEffect(current, player, player);
        };
        return getE(game.filterPlayer(() => true).maxBy(getE));
      },
      backup(links, player) {
        return {
          audio: "zc26_longchen",
          control: links[0],
          async content(event, trigger, player2) {
            const { control } = get.info(event.name);
            const { throwShengbei } = get.info("zc26_longchen");
            let num = await throwShengbei(player2);
            if (typeof num !== "number") {
              return;
            }
            let count = 1;
            if (num === 1) {
              count++;
            } else {
              player2.addMark("zc26_longchen", Math.max(1, 2 - num));
            }
            while (count > 0) {
              count--;
              const result2 = await player2.chooseTarget(control === "damage" ? "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3" : "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B", true).set("control", control).set("ai", (target2) => {
                const { player: player3, control: control2 } = get.event();
                if (control2 === "draw") {
                  return get.effect(target2, { name: "draw" }, player3, player3) + get.recoverEffect(target2, player3, player3);
                }
                return get.damageEffect(target2, player3, player3, "thunder");
              }).forResult();
              if (!(result2 == null ? void 0 : result2.bool)) {
                continue;
              }
              const target = result2.targets[0];
              player2.line(target, control === "draw" ? "wood" : "thunder");
              if (control === "draw") {
                await target.draw();
                await target.recover(1);
              } else {
                await target.damage("thunder");
              }
            }
          }
        };
      },
      prompt() {
        return "\u70B9\u51FB\u786E\u5B9A\u6295\u63B7\u9F99\u9CDE\u8D1D\u8BE2\u95EE\u795E\u660E";
      }
    },
    async throwShengbei(player) {
      game.log(player, "\u63B7\u51FA\u4E86\u5723\u676F\u5411\u795E\u660E\u8BF7\u793A");
      let num1 = get.rand(0, 1);
      let num2 = get.rand(0, 1);
      const list = ["yang", "yin"];
      game.broadcastAll(() => {
        ui.arena.classList.add("thrownhighlight");
      });
      game.addVideo("thrownhighlight1");
      const shengBei1 = game.createCard(`shengbei_left_${list[num1]}`, "", "");
      const shengBei2 = game.createCard(`shengbei_right_${list[num2]}`, "", "");
      let cardsetions = {};
      if (lib.config.card_animation_info) {
        cardsetions[player.playerid] = get.cardsetion(player);
      }
      const throwc = (node) => {
        node.style.setProperty("transform-origin", "center", "important");
        if (lib.config.cardback_style !== "default") {
          node.style.transitionProperty = "none";
          ui.refresh(node);
          node.classList.add("infohidden");
          ui.refresh(node);
          node.style.transitionProperty = "";
        } else {
          node.classList.add("infohidden");
        }
        if (cardsetions) {
          const next = ui.create.div(".cardsetion", cardsetions[player.playerid] || "", node);
          next.style.setProperty("display", "block", "important");
          if (node.node) {
            if (node.node.cardsetion) {
              node.node.cardsetion.remove();
              delete node.node.cardsetion;
            }
            node.node.cardsetion = next;
          }
        }
        node.style.transform = "perspective(600px) rotateY(180deg) translateX(0)";
        const onEnd01 = () => {
          node.style.transition = "all ease-in 0.3s";
          node.style.transform = "perspective(600px) rotateY(270deg) translateX(0px)";
          const onEnd = () => {
            node.classList.remove("infohidden");
            node.style.transition = "all 0s";
            ui.refresh(node);
            node.style.transform = "perspective(600px) rotateY(-90deg) translateX(0px)";
            ui.refresh(node);
            node.style.transition = "";
            ui.refresh(node);
            node.style.transform = "";
          };
          node.listenTransition(onEnd);
        };
        onEnd01();
      };
      game.broadcastAll(
        (player2, throwc2, card1, card2, cardsetions2) => {
          const node1 = player2.$throwxy2(card1, "calc(50% - 114px)", "calc(50% - 52px)", "perspective(600px) rotateY(90deg) translateX(0px)", true);
          throwc2(node1);
          const node2 = player2.$throwxy2(card2, "50%", "calc(50% - 52px)", "perspective(600px) rotateY(90deg) translateX(0px)", true);
          throwc2(node2);
        },
        player,
        throwc,
        shengBei1,
        shengBei2,
        cardsetions
      );
      game.addVideo("compare", player, [get.cardInfo(shengBei1), player.dataset.position, get.cardInfo(shengBei2)]);
      await game.delay(0, 1500);
      const num = num1 + num2;
      const result = ["\u9634\u676F", "\u5723\u676F", "\u7B11\u676F"][num];
      const map = {
        \u9634\u676F: ["thunder", "thundertext"],
        \u7B11\u676F: ["soil", "firetext"],
        \u5723\u676F: ["metal", "yellowtext"]
      }, str = `${get.translation(player)}\u7684\u63B7\u676F\u7ED3\u679C\u4E3A\uFF1A<span class=${map[result][1]}>${result}</span>`;
      player.popup(result, map[result][0]);
      game.log("\u795E\u660E\u7ED9", player, `\u7684\u7B54\u590D\u662F<span class=${map[result][1]}>${result}</span>`);
      game.broadcastAll((str2) => {
        const dialog = ui.create.dialog(str2);
        dialog.classList.add("center");
        setTimeout(() => {
          dialog.close();
        }, 1e3);
      }, str);
      await game.delay(2);
      game.broadcastAll(() => {
        ui.arena.classList.remove("thrownhighlight");
      });
      game.addVideo("thrownhighlight2");
      game.broadcastAll(() => {
        ui.clear();
      });
      return num;
    },
    marktext: "\u6012",
    intro: {
      name: "\u9F99\u6012(\u9F99\u8C36)",
      name2: "\u9F99\u6012",
      content: "mark"
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  zc26_tianqi: {
    audio: 2,
    trigger: {
      player: ["phaseZhunbeiBegin", "dying"]
    },
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "ice",
    filter(event, player, name) {
      return name === "dying" || player.countMark("zc26_longchen") >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.changeSkin({ characterName: "zc26_sp_xushi" }, "zc26_sp_xushi_shadow");
      await player.loseMaxHp();
      await player.recoverTo(player.maxHp);
      await player.addSkills("zc26_shouxin");
      const func = async (target) => {
        if (target.hasSex("male")) {
          player.line(target, "thunder");
          await target.damage("thunder");
        }
      };
      await game.doAsyncInOrder(
        game.filterPlayer(() => true),
        func
      );
    },
    derivation: "zc26_shouxin"
  },
  zc26_shouxin: {
    audio: 2,
    trigger: {
      target: "useCardToTarget",
      source: "damageSource"
    },
    filter(event, player) {
      if (event.name === "damage") {
        return event.hasNature();
      }
      return event.player !== player && player.hasMark("zc26_longchen");
    },
    async cost(event, trigger, player) {
      if (trigger.name === "damage") {
        event.result = {
          bool: true
        };
        return;
      }
      event.result = await player.chooseBool(get.prompt(event.skill), `\u79FB\u53BB1\u679A\u201C\u9F99\u6012\u201D\u5E76\u4EE4${get.translation(trigger.card)}\u5BF9\u4F60\u65E0\u6548`).set("choice", get.effect(player, trigger.card, trigger.player, player) < 0).forResult();
    },
    async content(event, trigger, player) {
      if (trigger.name === "damage") {
        await player.draw();
      } else {
        player.removeMark("zc26_longchen", 1);
        trigger.getParent().excluded.add(player);
      }
    }
  },
  //26珍藏太史慈
  zc26_tianyi: {
    enable: "phaseUse",
    usable: 1,
    filterTarget: (card, player, target) => player.canCompare(target),
    filter(event, player) {
      return game.hasPlayer((curr) => player.canCompare(curr));
    },
    async content(event, trigger, player) {
      const result = await player.chooseToCompare(event.targets[0]).forResult();
      if (result.bool) {
        player.addTempSkill("zc26_tianyi_effect");
      } else {
        player.addTempSkill("zc26_tianyi_diseffect");
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mark: true,
        marktext: "\u5929\u4E49",
        intro: {
          name: "\u5929\u4E49",
          content: "\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u6B21\u6570\u4E0A\u9650+1\u3001\u76EE\u6807\u4E0A\u9650+1\u3001\u65E0\u8DDD\u79BB\u9650\u5236"
        },
        mod: {
          cardUsable(card, player, num) {
            if (get.name(card) === "sha") {
              return num + 1;
            }
          },
          targetInRange(card, player, bool) {
            if (get.name(card) === "sha") {
              return true;
            }
          },
          selectTarget(card, player, range) {
            if (get.name(card) === "sha") {
              range[1]++;
            }
          }
        }
      },
      diseffect: {
        trigger: { player: "useCard" },
        charlotte: true,
        forced: true,
        mark: true,
        marktext: "\u5929\u4E49",
        intro: {
          name: "\u5929\u4E49",
          content: "\u672C\u56DE\u5408\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65F6\u53D6\u6D88\u4E4B\u5E76\u4EE4\u552F\u4E00\u76EE\u6807\u6478\u4E24\u5F20\u724C"
        },
        async content(event, trigger, player) {
          trigger.cancel();
          player.removeSkill(event.name);
          if (trigger.targets.length === 1) {
            await trigger.targets[0].draw(2);
          }
        },
        ai: {
          effect: {
            player_use(card, player, target) {
              return [0, 0, 0, 2];
            }
          }
        }
      }
    },
    ai: {
      order: 10,
      result: {
        player(player, target) {
          if (player.countCards("h") > 1) {
            return -get.attitude(player, target);
          }
          return 0;
        }
      }
    }
  },
  zc26_dangmo: {
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      const evts = player.getHistory("useCard");
      if (evts.length < 2) {
        return false;
      }
      const targets = get.info("zc26_dangmo").logTarget(event, player);
      return targets == null ? void 0 : targets.length;
    },
    logTarget(event, player) {
      var _a;
      const evts = player.getHistory("useCard");
      if (evts.length < 2) {
        return [];
      }
      const index = evts.indexOf(event);
      const nows = event == null ? void 0 : event.targets;
      const olds = (_a = evts[index - 1]) == null ? void 0 : _a.targets;
      if (!(olds == null ? void 0 : olds.length) || !(nows == null ? void 0 : nows.length) || olds.containsAll(...nows) && nows.containsAll(...olds)) {
        return [];
      }
      return olds.filter((current) => (current == null ? void 0 : current.isIn()) && nows.includes(current));
    },
    check(event, player) {
      const targets = get.info("zc26_dangmo").logTarget(event, player);
      return targets.reduce((total, target) => {
        return total + get.damageEffect(target, player, player);
      }, 0) > 0;
    },
    async content(event, trigger, player) {
      await game.doAsyncInOrder(event.targets, async (target) => await target.damage());
    },
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        var _a;
        const num1 = (_a = get.info(card).selectTarget) != null ? _a : 0;
        const num2 = game.countPlayer();
        if (typeof num1 === "number") {
          return Math.abs(num1 - num2);
        } else if (typeof num1 === "function") {
          return Math.abs(num1(card, player) - num2);
        } else {
          return Math.abs(num1[1] - num2);
        }
      }
    },
    ai: {
      effct: {
        target(card, player, target) {
          if (!player.getHistory("useCard", (evt) => evt.targets.length > 0).length && player.hasSkill("zc26_tianyi_effct") && ui.selected.targets.length > 0) {
            return 0;
          }
          return [1, 0];
        }
      }
    }
  },
  //26珍藏贾诩
  zc26_wansha: {
    trigger: { player: "phaseBegin" },
    forced: true,
    async content(event, trigger, player) {
      const targets = game.filterPlayer((curr) => curr !== player);
      targets.forEach((target) => target.addTempSkill("zc26_wansha_effect"));
    },
    group: "zc26_wansha_draw",
    subSkill: {
      draw: {
        audio: "zc26_wansha",
        trigger: { global: "useCard" },
        filter(event, player) {
          var _a;
          return ((_a = event.modSkill) == null ? void 0 : _a.cardname) === "zc26_wansha_effect";
        },
        logTarget: "player",
        forced: true,
        async content(event, trigger, player) {
          await player.draw(2);
        }
      },
      effect: {
        mark: true,
        marktext: "\u5B8C\u6740",
        intro: {
          name: "\u5B8C\u6740",
          content: "\u672C\u56DE\u5408\u7EA2\u8272\u57FA\u672C\u724C\u5747\u89C6\u4E3A\u6740"
        },
        charlotte: true,
        mod: {
          cardname(card, player, name) {
            if (get.color(card) === "red" && lib.card[card.name].type === "basic") {
              return "sha";
            }
          }
        }
      }
    }
  },
  zc26_weimu: {
    trigger: {
      target: "useCardToTarget",
      player: "addJudgeBefore"
    },
    forced: true,
    priority: 15,
    preHidden: true,
    check(event, player) {
      return event.name === "addJudge" || event.card.name !== "chiling" && get.effect(event.target, event.card, event.player, player) < 0;
    },
    filter(event, player) {
      if (event.name === "addJudge") {
        return get.color(event.card) === "black";
      }
      return get.type(event.card, null, false) === "trick" && get.color(event.card) === "black";
    },
    async content(event, trigger, player) {
      var _a;
      if (trigger.name === "addJudge") {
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
    group: ["zc26_weimu_effect"],
    subSkill: {
      effect: {
        enable: "chooseToUse",
        viewAs: {
          name: "jiedao"
        },
        filterCard(card) {
          return get.color(card) === "black" && get.type(card) !== "trick" && get.type(card) !== "delay";
        },
        position: "hes",
        check(card) {
          return 4.5 - get.value(card);
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.type(card, "trick") === "trick" && get.color(card) === "black") {
            return "zeroplayertarget";
          }
        }
      }
    }
  }
};
var offline_zc26_default = skills;
export {
  offline_zc26_default as default
};
