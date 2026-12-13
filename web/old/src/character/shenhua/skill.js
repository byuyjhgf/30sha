import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //庞统写法修改
  lianhuan: {
    audio: 2,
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
      const card = ui.selected.cards[0], event = _status.event, backup = event._backup;
      if (!card || game.checkMod(card, player, "unchanged", "cardEnabled2", player) === false) {
        return 0;
      }
      const cardx = get.autoViewAs({ name: "tiesuo" }, [card]);
      if (backup.filterCard(cardx, player, event) && backup.filterTarget(cardx, player, target)) {
        return get.effect(target, { name: "tiesuo" }, player, player);
      }
      return 0;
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
  //新杀小加强 陈到
  dcwanglie: {
    audio: "drlt_wanglie",
    locked: false,
    mod: {
      targetInRange(card, player, target) {
        if (player.hasSkill("dcwanglie_effect", null, null, false)) {
          return true;
        }
      }
    },
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      return player.isPhaseUsing() && (event.card.name == "sha" || get.type(event.card) == "trick");
    },
    preHidden: true,
    check(event, player) {
      if (player.hasSkill("dcwanglie2", null, null, false)) {
        return true;
      }
      if (["wuzhong", "kaihua", "dongzhuxianji"].includes(event.card.name)) {
        return false;
      }
      player._wanglie_temp = true;
      let eff = 0;
      for (const i2 of event.targets) {
        eff += get.effect(i2, event.card, player, player);
      }
      delete player._wanglie_temp;
      if (eff < 0) {
        return true;
      }
      if (!player.countCards("h", function(card) {
        return player.hasValueTarget(card, null, true);
      })) {
        return true;
      }
      if (get.tag(event.card, "damage") && !player.needsToDiscard() && !player.countCards("h", function(card) {
        return get.tag(card, "damage") && player.hasValueTarget(card, null, true);
      })) {
        return true;
      }
      return false;
    },
    prompt2(event) {
      return "\u4EE4" + get.translation(event.card) + "\u4E0D\u80FD\u88AB\u54CD\u5E94\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u4F60\u4F7F\u7528\u724C\u53EA\u80FD\u6307\u5B9A\u81EA\u5DF1\u4E3A\u76EE\u6807";
    },
    group: "dcwanglie_startup",
    async content(event, trigger, player) {
      trigger.nowuxie = true;
      trigger.directHit.addArray(game.players);
      player.addTempSkill("dcwanglie2", "phaseUseAfter");
    },
    subSkill: {
      startup: {
        trigger: { player: "phaseUseBegin" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.addTempSkill("dcwanglie_effect", "phaseUseAfter");
        }
      },
      effect: {
        forced: true,
        charlotte: true,
        firstDo: true,
        popup: false,
        trigger: { player: "useCard1" },
        filter(event, player) {
          return event.targets.some((target) => target != player);
        },
        async content(event, trigger, player) {
          player.addMark("dcwanglie_effect", 1, false);
          if (player.countMark("dcwanglie_effect") >= 2) {
            player.removeSkill("dcwanglie_effect");
          }
        },
        onremove: true
      }
    },
    ai: {
      //pretao:true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (player._wanglie_temp) {
          return false;
        }
        player._wanglie_temp = true;
        const bool = (function() {
          if (["wuzhong", "kaihua", "dongzhuxianji"].includes(arg.card.name)) {
            return false;
          }
          if (get.attitude(player, arg.target) > 0 || !player.isPhaseUsing()) {
            return false;
          }
          let cards = player.getCards("h", function(card) {
            return card != arg.card && (!arg.card.cards || !arg.card.cards.includes(card));
          });
          let sha = player.getCardUsable("sha");
          if (arg.card.name == "sha") {
            sha--;
          }
          cards = cards.filter(function(card) {
            if (card.name == "sha" && sha <= 0) {
              return false;
            }
            return player.hasValueTarget(card, null, true);
          });
          if (!cards.length) {
            return true;
          }
          if (!get.tag(arg.card, "damage")) {
            return false;
          }
          if (!player.needsToDiscard() && !cards.filter(function(card) {
            return get.tag(card, "damage");
          }).length) {
            return true;
          }
          return false;
        })();
        delete player._wanglie_temp;
        return bool;
      }
    }
  },
  dcwanglie2: {
    charlotte: true,
    mod: {
      playerEnabled(card, player, target) {
        if (player != target) {
          return false;
        }
      }
    }
  },
  //周妃
  olliangyin: {
    audio: "liangyin",
    trigger: {
      global: ["loseAfter", "addToExpansionAfter", "cardsGotoSpecialAfter", "loseAsyncAfter"]
    },
    filter(event, player, name) {
      if (event.name == "lose" || event.name == "loseAsync") {
        return event.getlx !== false && event.toStorage == true;
      }
      if (event.name == "cardsGotoSpecial") {
        return !event.notrigger;
      }
      return true;
    },
    usable: 1,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C", lib.filter.notMe).set("ai", function(target) {
        const player2 = _status.event.player, num = player2.getExpansions("olkongsheng").length - 1;
        const att = get.attitude(player2, target);
        if (att <= 0) {
          return 0;
        }
        if (target.countCards("h") == num && target.isDamaged() && get.recoverEffect(target, player2, player2) > 0) {
          return 3 * att;
        }
        return att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await game.asyncDraw([player, target].sortBySeat());
      await game.delayx();
      let num = player.getExpansions("olkongsheng").length;
      let check = (player2) => {
        if (!player2.isIn() || player2.isHealthy()) {
          return false;
        }
        return player2.countCards("h") == num;
      };
      if (check(player) || check(target)) {
        const choiceList = ["\u4EE4\u81EA\u5DF1\u56DE\u590D1\u70B9\u4F53\u529B", "\u4EE4" + get.translation(target) + "\u56DE\u590D1\u70B9\u4F53\u529B"];
        const choices = [];
        if (check(player)) {
          choices.push("\u9009\u9879\u4E00");
        } else {
          choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
        }
        if (check(target)) {
          choices.push("\u9009\u9879\u4E8C");
        } else {
          choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
        }
        choices.push("cancel2");
        const { control } = await player.chooseControl(choices).set("choiceList", choiceList).set("prompt", "\u826F\u59FB\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D\u4F53\u529B\uFF1F").set("ai", function() {
          const player2 = _status.event.player, target2 = _status.event.getParent().targets[0];
          let list = _status.event.controls.slice(0), eff1 = 0, eff2 = 0;
          if (list.includes("\u9009\u9879\u4E00")) {
            eff1 = get.recoverEffect(player2, player2, player2);
          }
          if (list.includes("\u9009\u9879\u4E8C")) {
            eff2 = get.recoverEffect(target2, player2, player2);
          }
          if (eff1 > Math.max(0, eff2)) {
            return "\u9009\u9879\u4E00";
          }
          if (eff2 > 0) {
            return "\u9009\u9879\u4E8C";
          }
          return "cancel2";
        }).forResult();
        if (control == "\u9009\u9879\u4E00") {
          await player.recover();
        } else if (control == "\u9009\u9879\u4E8C") {
          await target.recover();
        }
      }
    },
    group: "olliangyin_gain",
    subSkill: {
      gain: {
        audio: "liangyin",
        trigger: {
          global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          return game.hasPlayer(function(current) {
            const evt = event.getl(current);
            return evt && (evt.xs.length > 0 || evt.ss.length > 0);
          });
        },
        usable: 1,
        async cost(event, trigger, player) {
          if (!player.countCards("he") || !game.hasPlayer((current) => current != player && current.countCards("he") > 0)) {
            return;
          }
          event.result = await player.chooseCardTarget({
            prompt: get.prompt("olliangyin"),
            prompt2: "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E5F\u5F03\u7F6E\u4E00\u5F20\u724C",
            position: "he",
            filterCard: lib.filter.cardDiscardable,
            filterTarget(card, player2, target) {
              return target != player2 && target.countCards("he") > 0;
            },
            ai1(card) {
              let player2 = _status.event.player;
              if (_status.event.me) {
                if (get.position(card) === _status.event.me) {
                  return 12 - player2.hp - get.value(card);
                }
                return 0;
              }
              return 5 - get.value(card);
            },
            ai2(target) {
              let player2 = _status.event.player, att = get.attitude(player2, target);
              if (att > 0 && (_status.event.me || target.isHealthy())) {
                return -att;
              }
              if (att > 0 && (target.countCards("he") > target.hp || target.hasCard(function(card) {
                return get.value(card, target) <= 0;
              }, "e"))) {
                return att;
              }
              return -att;
            },
            me: (() => {
              if (player.isHealthy() || get.recoverEffect(player, player, _status.event.player) <= 0) {
                return false;
              }
              let ph = player.countCards("h"), num = player.getExpansions("olkongsheng").length;
              if (ph === num) {
                if (player.hasSkillTag("noh")) {
                  return "h";
                }
                return "e";
              }
              if (ph - 1 === num) {
                return "h";
              }
              return false;
            })()
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          await player.discard(event.cards);
          await target.chooseToDiscard("he", true);
          await game.delayx();
          const num = player.getExpansions("olkongsheng").length;
          const check = (player2) => {
            if (!player2.isIn() || player2.isHealthy()) {
              return false;
            }
            return player2.countCards("h") == num;
          };
          if (check(player) || check(target)) {
            const choiceList = ["\u4EE4\u81EA\u5DF1\u56DE\u590D1\u70B9\u4F53\u529B", "\u4EE4" + get.translation(target) + "\u56DE\u590D1\u70B9\u4F53\u529B"];
            const choices = [];
            if (check(player)) {
              choices.push("\u9009\u9879\u4E00");
            } else {
              choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
            }
            if (check(target)) {
              choices.push("\u9009\u9879\u4E8C");
            } else {
              choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
            }
            choices.push("cancel2");
            const { control } = await player.chooseControl(choices).set("choiceList", choiceList).set("prompt", "\u826F\u59FB\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D\u4F53\u529B\uFF1F").set("ai", function() {
              const player2 = _status.event.player, target2 = _status.event.getParent().targets[0];
              let list = _status.event.controls.slice(0), eff1 = 0, eff2 = 0;
              if (list.includes("\u9009\u9879\u4E00")) {
                eff1 = get.recoverEffect(player2, player2, player2);
              }
              if (list.includes("\u9009\u9879\u4E8C")) {
                eff2 = get.recoverEffect(target2, player2, player2);
              }
              if (eff1 > Math.max(0, eff2)) {
                return "\u9009\u9879\u4E00";
              }
              if (eff2 > 0) {
                return "\u9009\u9879\u4E8C";
              }
              return "cancel2";
            }).forResult();
            if (control == "\u9009\u9879\u4E00") {
              await player.recover();
            } else if (control == "\u9009\u9879\u4E8C") {
              await target.recover();
            }
          }
        }
      }
    }
  },
  olkongsheng: {
    audio: "kongsheng",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard("he", [1, player.countCards("he")], get.prompt(event.skill), "\u5C06\u4EFB\u610F\u5F20\u724C\u4F5C\u4E3A\u201C\u7B9C\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", "allowChooseAll").set("ai", function(card) {
        const player2 = _status.event.player, num = player2.getExpansions("olkongsheng") + ui.selected.cards.length;
        if (ui.selected.cards.length > 0 && game.hasPlayer(function(current) {
          if (current.isHealthy() || get.recoverEffect(current, player2, player2) <= 0) {
            return false;
          }
          const num2 = current.countCards("h", function(card2) {
            if (current != player2) {
              return true;
            }
            return !ui.selected.cards.includes(card2);
          }) + 1;
          return num == num2;
        })) {
          return 0;
        }
        if (get.type(card, null, false) == "equip") {
          for (const i2 of ui.selected.cards) {
            if (get.type(i2, null, false) == "equip") {
              return 0;
            }
          }
          return 5 - get.value(card);
        }
        if (!player2.hasValueTarget(card)) {
          return 1;
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const next = player.addToExpansion(event.cards, player, "give");
      next.gaintag.add("olkongsheng");
      await next;
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    group: "olkongsheng_kessoku",
    subSkill: {
      kessoku: {
        audio: "kongsheng",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        locked: false,
        filter(event, player) {
          return player.getExpansions("olkongsheng").filter(function(card) {
            return get.type(card, null, false) != "equip";
          }).length > 0;
        },
        async content(event, trigger, player) {
          let cards = player.getExpansions("olkongsheng").filter(function(card) {
            return get.type(card, null, false) != "equip";
          });
          if (cards.length) {
            await player.gain(cards, "gain2");
          }
          cards = player.getExpansions("olkongsheng");
          if (cards.length <= 0) {
            return;
          }
          const result = await player.chooseTarget(true, "\u4EE4\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4EE5\u4E0B\u88C5\u5907\u724C", get.translation(cards)).set("ai", function(target2) {
            const player2 = _status.event.player;
            return get.effect(target2, { name: "losehp" }, player2, player2);
          }).forResult();
          const target = result.targets[0];
          player.line(target, "green");
          while (true) {
            const cards2 = player.getExpansions("olkongsheng").filter(function(i2) {
              return target.hasUseTarget(i2);
            });
            if (cards2.length) {
              let card = cards2[0];
              if (cards2.length > 1) {
                const result2 = await target.chooseButton(true, ["\u9009\u62E9\u8981\u4F7F\u7528\u7684\u88C5\u5907\u724C", cards2]).set("ai", function(button) {
                  return get.order(button.link);
                }).forResult();
                if (!result2.bool) {
                  break;
                }
                card = result2.links[0];
              }
              await target.chooseUseTarget(card, true);
            } else {
              break;
            }
          }
          await target.loseHp();
        }
      }
    }
  },
  //新毌丘俭
  zhengrong: {
    trigger: { player: "useCardToPlayered" },
    audio: "drlt_zhenrong",
    filter(event, player) {
      if (!event.isFirstTarget) {
        return false;
      }
      if (!["basic", "trick"].includes(get.type(event.card))) {
        return false;
      }
      if (get.tag(event.card, "damage")) {
        return game.hasPlayer(function(current) {
          return event.targets.includes(current) && current.countCards("h") >= player.countCards("h") && current.countCards("he") > 0;
        });
      }
      return false;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u5C06\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u6210\u4E3A\u300C\u8363\u300D", function(card, player2, target) {
        return _status.event.targets.includes(target) && target.countCards("h") >= player2.countCards("h") && target.countCards("he") > 0;
      }).set("ai", function(target) {
        return (1 - get.attitude(_status.event.player, target)) / target.countCards("he");
      }).set("targets", trigger.targets).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const next = player.choosePlayerCard(target, "he", true);
      next.ai = get.buttonValue;
      const result = await next.forResult();
      if (result.bool) {
        const card = result.links[0];
        const next2 = player.addToExpansion(card, "give", "log", target);
        next2.gaintag.add("zhengrong");
        await next2;
      }
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    marktext: "\u8363",
    intro: {
      content: "expansion",
      markcount: "expansion"
    }
  },
  hongju: {
    trigger: { player: "phaseZhunbeiBegin" },
    audio: "drlt_hongju",
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    derivation: "qingce",
    filter(event, player) {
      return player.getExpansions("zhengrong").length >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards = player.getExpansions("zhengrong");
      if (cards.length && player.countCards("h")) {
        const next = player.chooseToMove("\u5F81\u8363\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u8363\u201D\u548C\u624B\u724C\uFF1F");
        next.set("list", [
          [get.translation(player) + "\uFF08\u4F60\uFF09\u7684\u201C\u8363\u201D", cards],
          ["\u624B\u724C\u533A", player.getCards("h")]
        ]);
        next.set("filterMove", function(from, to) {
          return typeof to != "number";
        });
        next.set("processAI", function(list) {
          const player2 = _status.event.player, cards2 = list[0][1].concat(list[1][1]).sort(function(a, b) {
            return get.value(a) - get.value(b);
          }), cards22 = cards2.splice(0, player2.getExpansions("zhengrong").length);
          return [cards22, cards2];
        });
        const result = await next.forResult();
        if (result.bool) {
          const pushs = result.moved[0], gains = result.moved[1];
          pushs.removeArray(player.getExpansions("zhengrong"));
          gains.removeArray(player.getCards("h"));
          if (pushs.length && pushs.length == gains.length) {
            const next2 = player.addToExpansion(pushs);
            next2.gaintag.add("zhengrong");
            await next2;
            await player.gain(gains, "gain2", "log");
          }
        }
      }
      await player.addSkills("qingce");
      game.log(player, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010\u6E05\u4FA7\u3011");
      await player.loseMaxHp();
    },
    ai: { combo: "zhengrong" }
  },
  qingce: {
    enable: "phaseUse",
    audio: "drlt_qingce",
    filter(event, player) {
      return player.getExpansions("zhengrong").length > 0 && player.countCards("h") > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u8BF7\u9009\u62E9\u8981\u83B7\u5F97\u7684\u300C\u8363\u300D", player.getExpansions("zhengrong"), "hidden");
      },
      backup(links, player) {
        return {
          card: links[0],
          filterCard: true,
          position: "h",
          filterTarget(card, player2, target) {
            return target.countDiscardableCards(player2, "ej") > 0;
          },
          delay: false,
          audio: "drlt_qingce",
          content: lib.skill.qingce.contentx,
          ai: {
            result: {
              target(player2, target) {
                const att = get.attitude(player2, target);
                if (att > 0 && (target.countCards("j") > 0 || target.countCards("e", function(card) {
                  return get.value(card, target) < 0;
                }))) {
                  return 2;
                }
                if (att < 0 && target.countCards("e") > 0 && !target.hasSkillTag("noe")) {
                  return -1;
                }
                return 0;
              }
            }
          }
        };
      },
      prompt(links, player) {
        return "\u9009\u62E9\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u83B7\u5F97" + get.translation(links[0]) + "\u5E76\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u6216\u5224\u5B9A\u533A\u5185\u7684\u4E00\u5F20\u724C";
      }
    },
    async contentx(event, trigger, player) {
      const card = lib.skill.qingce_backup.card;
      await player.gain(card, "gain2", "log");
      if (event.target.countDiscardableCards(player, "ej") > 0) {
        await player.discardPlayerCard("ej", true, event.target);
      }
    },
    ai: {
      combo: "zhengrong",
      order: 8,
      result: {
        player(player) {
          if (game.hasPlayer(function(current) {
            const att = get.attitude(player, current);
            if (att > 0 && current.countCards("j") > 0 || att < 0 && current.countCards("e") > 0) {
              return true;
            }
            return false;
          })) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //阴雷
  drlt_zhenrong: {
    marktext: "\u8363",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    audio: 2,
    trigger: { source: "damageSource" },
    filter(event, player) {
      return event.player != player && event.player.countCards("h") > player.countCards("h");
    },
    async cost(event, trigger, player) {
      var _a;
      const result = await player.choosePlayerCard("hej", get.prompt(event.skill), trigger.player).set("ai", function(button) {
        const { player: player2, target } = get.event();
        return -get.attitude(player2, target) + 1;
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        event.result = result;
        event.result.cards = result.links;
      }
    },
    async content(event, trigger, player) {
      const next = player.addToExpansion(event.cards, trigger.player, "give", "log");
      next.gaintag.add("drlt_zhenrong");
      await next;
    }
  },
  drlt_hongju: {
    skillAnimation: true,
    animationColor: "thunder",
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    forced: true,
    unique: true,
    juexingji: true,
    derivation: ["drlt_qingce"],
    filter(event, player) {
      return player.getExpansions("drlt_zhenrong").length >= 3 && game.dead.length > 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards = player.getExpansions("drlt_zhenrong");
      if (cards.length && player.countCards("h")) {
        const next = player.chooseToMove("\u5F81\u8363\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u8363\u201D\u548C\u624B\u724C\uFF1F");
        next.set("list", [
          [get.translation(player) + "\uFF08\u4F60\uFF09\u7684\u201C\u8363\u201D", cards],
          ["\u624B\u724C\u533A", player.getCards("h")]
        ]);
        next.set("filterMove", function(from, to) {
          return typeof to != "number";
        });
        next.set("processAI", function(list) {
          const player2 = _status.event.player, cards2 = list[0][1].concat(list[1][1]).sort(function(a, b) {
            return get.value(a) - get.value(b);
          }), cards22 = cards2.splice(0, player2.getExpansions("drlt_zhenrong").length);
          return [cards22, cards2];
        });
        const result = await next.forResult();
        if (result.bool) {
          const pushs = result.moved[0], gains = result.moved[1];
          pushs.removeArray(player.getExpansions("drlt_zhenrong"));
          gains.removeArray(player.getCards("h"));
          if (pushs.length && pushs.length == gains.length) {
            const next2 = player.addToExpansion(pushs);
            next2.gaintag.add("drlt_zhenrong");
            await next2;
            await player.gain(gains, "gain2", "log");
          }
        }
      }
      await player.addSkills("drlt_qingce");
      await player.loseMaxHp();
    },
    ai: {
      combo: "drlt_zhenrong"
    }
  },
  drlt_qingce: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.getExpansions("drlt_zhenrong").length > 0;
    },
    filterTarget(card, player, target) {
      return target.countDiscardableCards(player, "ej") > 0;
    },
    async content(event, trigger, player) {
      const next = player.chooseCardButton(player.getExpansions("drlt_zhenrong"), 1, "\u8BF7\u9009\u62E9\u9700\u8981\u5F03\u7F6E\u7684\u201C\u8363\u201D", true);
      next.ai = (button) => 6 - get.value(button.link);
      const result = await next.forResult();
      if (result.bool) {
        const cards = result.links;
        await player.loseToDiscardpile(cards);
        await player.discardPlayerCard(event.target, "ej", 1, true);
      }
    },
    ai: {
      combo: "drlt_zhenrong",
      order: 13,
      result: {
        target(player, target) {
          if (get.attitude(player, target) > 0 && target.countCards("j") > 0) {
            return 1;
          }
          return -1;
        }
      }
    }
  },
  drlt_zhengu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        const num = Math.min(5, player2.countCards("h")) - target.countCards("h");
        const att = get.attitude(player2, target);
        return num * att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.addSkill("drlt_zhengu_mark");
      player.markAuto("drlt_zhengu_mark", [target]);
    },
    async sync(player, target) {
      const num = player.countCards("h");
      const num2 = target.countCards("h");
      if (num < num2) {
        await target.chooseToDiscard(num2 - num, true, "h", "allowChooseAll");
      } else {
        await target.drawTo(Math.min(5, num));
      }
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\u548C$\u7684\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u5176\u5C06\u624B\u724C\u6478\u81F3\u6216\u5F03\u7F6E\u81F3\u4E0E\u4F60\u624B\u724C\u6570\u76F8\u540C\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09" },
        audio: "drlt_zhengu",
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          if (player == event.player) {
            return player.getStorage("drlt_zhengu_mark").some((current) => current.isIn());
          }
          return player.getStorage("drlt_zhengu_mark").includes(event.player);
        },
        forced: true,
        logTarget(event, player) {
          return player == event.player ? player.getStorage("drlt_zhengu_mark").filter((current) => current.isIn()).sortBySeat() : event.player;
        },
        async content(event, trigger, player) {
          if (player == trigger.player) {
            for (const target of event.targets.sortBySeat()) {
              if (!target.isIn()) {
                continue;
              }
              await lib.skill.drlt_zhengu.sync(player, target);
            }
          } else {
            const target = event.targets[0];
            player.unmarkAuto(event.name, [target]);
            if (!player.getStorage(event.name).length) {
              player.removeSkill(event.name);
            }
            await lib.skill.drlt_zhengu.sync(player, target);
          }
        }
      }
    }
  },
  xinfu_zuilun: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    check(event, player) {
      let num = 0;
      if (player.hasHistory("lose", function(evt) {
        return evt.type == "discard";
      })) {
        num++;
      }
      if (!player.isMinHandcard()) {
        num++;
      }
      if (!player.getStat("damage")) {
        num++;
      }
      if (num == 3) {
        return player.hp >= 2;
      }
      return true;
    },
    prompt(event, player) {
      let num = 3;
      if (player.hasHistory("lose", function(evt) {
        return evt.type == "discard";
      })) {
        num--;
      }
      if (!player.isMinHandcard()) {
        num--;
      }
      if (!player.getStat("damage")) {
        num--;
      }
      return get.prompt("xinfu_zuilun") + "\uFF08\u53EF\u83B7\u5F97" + get.cnNumber(num) + "\u5F20\u724C\uFF09";
    },
    async content(event, trigger, player) {
      let num = 0;
      const cards = get.cards(3);
      await game.cardsGotoOrdering(cards);
      if (player.hasHistory("lose", function(evt) {
        return evt.type == "discard";
      })) {
        num++;
      }
      if (!player.isMinHandcard()) {
        num++;
      }
      if (!player.getStat("damage")) {
        num++;
      }
      if (num == 0) {
        await player.gain(cards, "draw");
        return;
      }
      let prompt = "\u7F6A\u8BBA\uFF1A\u5C06" + get.cnNumber(num) + "\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876";
      if (num < 3) {
        prompt += "\u5E76\u83B7\u5F97\u5176\u4F59\u7684\u724C";
      }
      const chooseToMove = player.chooseToMove(prompt, true);
      if (num < 3) {
        chooseToMove.set("list", [["\u724C\u5806\u9876", cards], ["\u83B7\u5F97"]]);
        chooseToMove.set("filterMove", function(from, to, moved) {
          if (to == 1 && moved[0].length <= _status.event.num) {
            return false;
          }
          return true;
        });
        chooseToMove.set("filterOk", function(moved) {
          return moved[0].length == _status.event.num;
        });
      } else {
        chooseToMove.set("list", [["\u724C\u5806\u9876", cards]]);
      }
      chooseToMove.set("num", num);
      chooseToMove.set("processAI", function(list) {
        const check = function(card) {
          const player2 = _status.event.player;
          const next = player2.next;
          const att = get.attitude(player2, next);
          const judge = next.getCards("j")[tops.length];
          if (judge) {
            return get.judge(judge)(card) * att;
          }
          return next.getUseValue(card) * att;
        };
        const cards2 = list[0][1].slice(0), tops = [];
        while (tops.length < _status.event.num) {
          list.sort(function(a, b) {
            return check(b) - check(a);
          });
          tops.push(cards2.shift());
        }
        return [tops, cards2];
      });
      let result = await chooseToMove.forResult();
      if (result.bool) {
        const list = result.moved[0];
        cards.removeArray(list);
        await game.cardsGotoPile(list.reverse(), "insert");
      }
      game.updateRoundNumber();
      if (cards.length) {
        await player.gain(cards, "draw");
        return;
      }
      const chooseTarget = player.chooseTarget("\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4E0E\u5176\u4E00\u540C\u5931\u53BB1\u70B9\u4F53\u529B", true, function(card, player2, target) {
        return target != player2;
      });
      chooseTarget.ai = function(target) {
        return -get.attitude(_status.event.player, target);
      };
      result = await chooseTarget.forResult();
      player.line(result.targets[0], "fire");
      await player.loseHp();
      await result.targets[0].loseHp();
    }
  },
  xinfu_fuyin: {
    trigger: {
      target: "useCardToTargeted"
    },
    forced: true,
    audio: 2,
    filter(event, player) {
      if (event.player.countCards("h") < player.countCards("h")) {
        return false;
      }
      if (event.card.name != "sha" && event.card.name != "juedou") {
        return false;
      }
      return !game.hasPlayer2(function(current) {
        return current.getHistory("useCard", function(evt) {
          return evt != event.getParent() && evt.card && ["sha", "juedou"].includes(evt.card.name) && evt.targets.includes(player);
        }).length > 0;
      });
    },
    async content(event, trigger, player) {
      trigger.getParent().excluded.add(player);
    },
    ai: {
      effect: {
        target(card, player, target) {
          let hs = player.getCards("h", (i2) => i2 !== card && (!card.cards || !card.cards.includes(i2))), num = player.getCardUsable("sha");
          if (card.name !== "sha" && card.name !== "juedou" || hs.length < target.countCards("h")) {
            return 1;
          }
          if (game.hasPlayer2(function(current) {
            return current.getHistory("useCard", function(evt) {
              return evt.card && ["sha", "juedou"].includes(evt.card.name) && evt.targets.includes(player);
            }).length > 0;
          })) {
            return 1;
          }
          if (card.name === "sha") {
            num--;
          }
          hs = hs.filter((i2) => {
            if (!player.canUse(i2, target)) {
              return false;
            }
            if (i2.name === "juedou") {
              return true;
            }
            if (num && i2.name === "sha") {
              num--;
              return true;
            }
            return false;
          });
          if (!hs.length) {
            return "zeroplayertarget";
          }
          num = 1 - 2 / 3 / hs.length;
          return [num, 0, num, 0];
        }
      }
    }
  },
  drlt_qianjie: {
    audio: 2,
    group: ["drlt_qianjie_1", "drlt_qianjie_2", "drlt_qianjie_3"],
    locked: true,
    ai: {
      effect: {
        target(card) {
          if (card.name == "tiesuo") {
            return "zeroplayertarget";
          }
        }
      }
    },
    subSkill: {
      1: {
        audio: "drlt_qianjie",
        trigger: {
          player: "linkBegin"
        },
        forced: true,
        filter(event, player) {
          return !player.isLinked();
        },
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          noLink: true
        }
      },
      2: {
        mod: {
          targetEnabled(card, player, target) {
            if (get.type(card) == "delay") {
              return false;
            }
          }
        }
      },
      3: {
        ai: { noCompareTarget: true }
      }
    }
  },
  drlt_jueyan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasEnabledSlot(1) || player.hasEnabledSlot(2) || player.hasEnabledSlot(5) || player.hasEnabledSlot("horse");
    },
    async content(event, trigger, player) {
      const { control } = await player.chooseToDisable(true).set("ai", function(event2, player2, list) {
        if (list.includes("equip5") && !player2.hasSkill("drlt_jueyan_effect")) {
          return "equip5";
        }
        if (list.includes("equip2")) {
          return "equip2";
        }
        if (list.includes("equip1") && player2.countCards("h", function(card) {
          return get.name(card, player2) == "sha" && player2.hasUseTarget(card);
        }) - player2.getCardUsable("sha") > 1) {
          return "equip1";
        }
        if (list.includes("equip5") && player2.countCards("h", function(card) {
          return get.type2(card, player2) == "trick" && player2.hasUseTarget(card);
        }) > 1) {
          return "equip5";
        }
      }).forResult();
      const bool = !player.hasSkill("drlt_jueyan_effect");
      switch (control) {
        case "equip1":
          player.addTempSkill("drlt_jueyan1");
          if (bool) {
            player.addSkill("drlt_jueyan_sha");
          }
          break;
        case "equip2":
          await player.draw(3);
          player[bool ? "addSkill" : "addTempSkill"]("drlt_jueyan3");
          break;
        case "equip3_4":
          player[bool ? "addSkill" : "addTempSkill"]("drlt_jueyan2");
          break;
        case "equip5":
          await player[bool ? "addSkills" : "addTempSkills"]("rejizhi");
          break;
      }
      if (bool) {
        player.addSkill("drlt_jueyan_effect");
      }
    },
    ai: {
      order: 13,
      result: {
        player(player) {
          if (player.hasEnabledSlot("equip2")) {
            return 1;
          }
          if (player.hasEnabledSlot("equip1") && player.countCards("h", function(card) {
            return get.name(card, player) == "sha" && player.hasValueTarget(card);
          }) - player.getCardUsable("sha") > 1) {
            return 1;
          }
          if (player.hasEnabledSlot("equip5") && player.countCards("h", function(card) {
            return get.type2(card, player) == "trick" && player.hasUseTarget(card);
          }) > 1) {
            return 1;
          }
          return -1;
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true
      },
      sha: {
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + 1;
            }
          }
        },
        mark: true,
        marktext: "\u51B3",
        charlotte: true,
        locked: false,
        intro: { name: "\u51B3\u5830 - \u6B66\u5668", content: "\u672C\u5C40\u6E38\u620F\u53EF\u4EE5\u591A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011" }
      }
    },
    derivation: ["drlt_jueyan_rewrite", "rejizhi"]
  },
  rejizhi_lukang: { audio: 1 },
  drlt_jueyan1: {
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + 3;
        }
      }
    },
    mark: true,
    marktext: "\u51B3",
    charlotte: true,
    locked: false,
    intro: { name: "\u51B3\u5830 - \u6B66\u5668", content: "\u672C\u56DE\u5408\u5185\u53EF\u4EE5\u591A\u4F7F\u7528\u4E09\u5F20\u3010\u6740\u3011" }
  },
  drlt_jueyan2: {
    mod: {
      targetInRange(card, player, target, now) {
        return true;
      }
    },
    mark: true,
    marktext: "\u51B3",
    charlotte: true,
    locked: false,
    intro: { name: "\u51B3\u5830 - \u5750\u9A91", content: "\u4F7F\u7528\u724C\u6CA1\u6709\u8DDD\u79BB\u9650\u5236" }
  },
  drlt_jueyan3: {
    mod: {
      maxHandcard(player, num) {
        return num + 3;
      }
    },
    mark: true,
    marktext: "\u51B3",
    charlotte: true,
    locked: false,
    intro: { name: "\u51B3\u5830 - \u9632\u5177", content: "\u624B\u724C\u4E0A\u9650+3" }
  },
  drlt_poshi: {
    audio: 2,
    skillAnimation: true,
    animationColor: "wood",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    derivation: ["drlt_huairou"],
    filter(event, player) {
      return !player.hasEnabledSlot() || player.hp == 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      const num = player.maxHp - player.countCards("h");
      if (num > 0) {
        await player.draw(num);
      }
      await player.changeSkills(["drlt_huairou"], ["drlt_jueyan"]);
    }
  },
  drlt_huairou: {
    audio: 2,
    enable: "phaseUse",
    position: "he",
    filter: (event, player) => player.hasCard((card) => lib.skill.drlt_huairou.filterCard(card, player), lib.skill.drlt_huairou.position),
    filterCard: (card, player) => get.type(card) == "equip" && player.canRecast(card),
    check(card) {
      if (get.position(card) == "e") {
        return 0.5 - get.value(card, get.player());
      }
      if (!get.player().canEquip(card)) {
        return 5;
      }
      return 3 - get.value(card);
    },
    async content(event, trigger, player) {
      await player.recast(event.cards);
    },
    discard: false,
    lose: false,
    delay: false,
    prompt: "\u91CD\u94F8\u4E00\u5F20\u88C5\u5907\u724C",
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  drlt_yongsi: {
    audio: 2,
    group: ["drlt_yongsi_1", "drlt_yongsi_2"],
    locked: true,
    subSkill: {
      1: {
        audio: "drlt_yongsi",
        trigger: {
          player: "phaseDrawBegin2"
        },
        forced: true,
        filter(event, player) {
          return !event.numFixed;
        },
        async content(event, trigger, player) {
          trigger.num = game.countGroup();
        }
      },
      2: {
        audio: "drlt_yongsi",
        trigger: {
          player: "phaseUseEnd"
        },
        forced: true,
        filter(event, player) {
          let num = 0;
          player.getHistory("sourceDamage", function(evt) {
            if (evt.getParent("phaseUse") == event) {
              num += evt.num;
            }
          });
          return !num || num > 1;
        },
        async content(event, trigger, player) {
          let numx = 0;
          player.getHistory("sourceDamage", function(evt) {
            if (evt.getParent("phaseUse") == trigger) {
              numx += evt.num;
            }
          });
          if (!numx) {
            const num = player.hp - player.countCards("h");
            if (num > 0) {
              await player.draw(num);
            }
          } else {
            player.addTempSkill("drlt_yongsi1", { player: "phaseDiscardAfter" });
          }
        }
      }
    }
  },
  drlt_yongsi1: {
    mod: {
      maxHandcard(player, num) {
        return num + player.maxHp - 2 * Math.max(0, player.hp);
      }
    }
  },
  drlt_weidi: {
    audio: 2,
    forceaudio: true,
    zhuSkill: true,
    trigger: { player: "phaseDiscardBegin" },
    filter(event, player) {
      if (!player.hasZhuSkill("drlt_weidi")) {
        return false;
      }
      return player.needsToDiscard() > 0 && game.countPlayer(function(current) {
        return current != player && current.group == "qun";
      }) > 0;
    },
    async cost(event, trigger, player) {
      const num = Math.min(
        player.needsToDiscard(),
        game.countPlayer(function(target) {
          return target != player && target.group == "qun";
        })
      );
      if (!num) {
        return;
      }
      event.result = await player.chooseCardTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u4F60\u53EF\u4EE5\u5C06" + (num > 1 ? "\u81F3\u591A" : "") + get.cnNumber(num) + "\u5F20\u624B\u724C\u4EA4\u7ED9\u7B49\u91CF\u7684\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u3002\u5148\u6309\u987A\u5E8F\u9009\u4E2D\u6240\u6709\u8981\u7ED9\u51FA\u7684\u624B\u724C\uFF0C\u7136\u540E\u518D\u6309\u987A\u5E8F\u9009\u62E9\u7B49\u91CF\u7684\u76EE\u6807\u89D2\u8272",
        selectCard: [1, num],
        selectTarget() {
          return ui.selected.cards.length;
        },
        filterTarget(card, player2, target) {
          return target != player2 && target.group == "qun";
        },
        complexSelect: true,
        filterOk() {
          return ui.selected.cards.length == ui.selected.targets.length;
        },
        ai1(card) {
          const player2 = _status.event.player;
          const value = get.value(card, player2, "raw");
          if (game.hasPlayer(function(target) {
            return target != player2 && target.group == "qun" && !ui.selected.targets.includes(target) && get.sgn(value) == get.sgn(get.attitude(player2, target));
          })) {
            return 1 / Math.max(1, get.useful(card));
          }
          return -1;
        },
        ai2(target) {
          const player2 = _status.event.player;
          const card = ui.selected.cards[ui.selected.targets.length];
          if (card && get.value(card, player2, "raw") < 0) {
            return -get.attitude(player2, target);
          }
          return get.attitude(player2, target);
        }
      }).forResult();
      if (event.result.bool) {
        event.result.bool = event.result.cards.length > 0;
      }
    },
    async content(event, trigger, player) {
      const list = [];
      for (let i2 = 0; i2 < event.targets.length; i2++) {
        const target = event.targets[i2];
        const card = event.cards[i2];
        list.push([target, card]);
      }
      await game.loseAsync({
        gain_list: list,
        player,
        cards: event.cards,
        giver: player,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
    }
  },
  drlt_xiongluan: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing() || player.needsToDiscard() || !get.tag(card, "damage")) {
          return;
        }
        return 0;
      },
      aiUseful(player, card, num) {
        if (num <= 0 || !get.tag(card, "damage")) {
          return;
        }
        return num * player.getHp();
      }
    },
    locked: false,
    enable: "phaseUse",
    skillAnimation: true,
    animationColor: "gray",
    limited: true,
    filter(event, player) {
      return !player.isDisabledJudge() || player.hasEnabledSlot();
    },
    filterTarget(card, player, target) {
      return target != player;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const disables = [];
      for (let i2 = 1; i2 <= 5; i2++) {
        for (let j = 0; j < player.countEnabledSlot(i2); j++) {
          disables.push(i2);
        }
      }
      if (disables.length > 0) {
        await player.disableEquip(disables);
      }
      await player.disableJudge();
      const { target } = event;
      player.addTempSkill(event.name + "_effect");
      player.markAuto(event.name + "_effect", [target]);
      target.addTempSkill(event.name + "_ban");
    },
    ai: {
      order: 13,
      result: {
        target: (player, target) => {
          let hs = player.countCards("h", (card) => {
            if (!get.tag(card, "damage") || get.effect(target, card, player, player) <= 0) {
              return 0;
            }
            if (get.name(card, player) === "sha") {
              if (target.getEquip("bagua")) {
                return 0.5;
              }
              if (target.getEquip("rewrite_bagua")) {
                return 0.25;
              }
            }
            return 1;
          }), ts = target.hp + target.hujia + game.countPlayer((current) => {
            if (get.attitude(current, target) > 0) {
              return current.countCards("hs") / 8;
            }
            return 0;
          });
          if (hs >= ts) {
            return -hs;
          }
          return 0;
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          targetInRange(card, player, target) {
            if (player.getStorage("drlt_xiongluan_effect").includes(target)) {
              return true;
            }
          },
          cardUsableTarget(card, player, target) {
            if (player.getStorage("drlt_xiongluan_effect").includes(target)) {
              return true;
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u5BF9$\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u4E14\u5176\u4E0D\u80FD\u4F7F\u7528\u548C\u6253\u51FA\u624B\u724C" }
      },
      ban: {
        charlotte: true,
        mark: true,
        mod: {
          cardEnabled2(card, player) {
            if (get.position(card) == "h") {
              return false;
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C" },
        ai: {
          effect: {
            target(card, player, target) {
              if (!target._drlt_xiongluan2_effect && get.tag(card, "damage")) {
                target._drlt_xiongluan2_effect = true;
                const eff = get.effect(target, card, player, target);
                delete target._drlt_xiongluan2_effect;
                if (eff > 0) {
                  return [1, -999999];
                }
                if (eff < 0) {
                  return 114514;
                }
              }
            }
          }
        }
      }
    }
  },
  drlt_congjian: {
    audio: 2,
    audioname2: { tongyuan: "ocongjian_tongyuan" },
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return get.type(event.card) == "trick" && event.targets.length > 1 && player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard: true,
        position: "he",
        filterTarget(card, player2, target) {
          return player2 != target && _status.event.targets.includes(target);
        },
        ai1(card) {
          const player2 = get.player();
          if (card.name == "du") {
            return 20;
          }
          if (player2.storage.drlt_xiongluan && get.type(card) == "equip") {
            return 15;
          }
          return 6 - get.value(card);
        },
        ai2(target) {
          const player2 = get.player();
          const att = get.attitude(player2, target);
          if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
            if (target.hasSkillTag("nodu")) {
              return 0.1;
            }
            return 1 - att;
          }
          return att - 3;
        },
        prompt: get.prompt2(event.skill),
        targets: trigger.targets
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.give(event.cards, target, "give");
      const num = get.type(event.cards[0]) == "equip" ? 2 : 1;
      await player.draw(num);
    }
  },
  drlt_wanglie: {
    locked: false,
    mod: {
      targetInRange(card, player, target, now) {
        if (game.online) {
          if (!player.countUsed()) {
            return true;
          }
        } else {
          const evt = _status.event.getParent("phaseUse");
          if (evt && evt.name == "phaseUse" && player.getHistory("useCard", function(evt2) {
            return evt2.getParent("phaseUse") == evt;
          }).length == 0) {
            return true;
          }
        }
      }
    },
    audio: 2,
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      return player.isPhaseUsing() && (event.card.name == "sha" || get.type(event.card) == "trick");
    },
    preHidden: true,
    check(event, player) {
      if (["wuzhong", "kaihua", "dongzhuxianji"].includes(event.card.name)) {
        return false;
      }
      player._wanglie_temp = true;
      let eff = 0;
      for (const i2 of event.targets) {
        eff += get.effect(i2, event.card, player, player);
      }
      delete player._wanglie_temp;
      if (eff < 0) {
        return true;
      }
      if (!player.countCards("h", function(card) {
        return player.hasValueTarget(card, null, true);
      })) {
        return true;
      }
      if (get.tag(event.card, "damage") && !player.needsToDiscard() && !player.countCards("h", function(card) {
        return get.tag(card, "damage") && player.hasValueTarget(card, null, true);
      })) {
        return true;
      }
      return false;
    },
    prompt2(event) {
      return "\u4EE4" + get.translation(event.card) + "\u4E0D\u80FD\u88AB\u54CD\u5E94\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u4E0D\u80FD\u518D\u4F7F\u7528\u724C";
    },
    async content(event, trigger, player) {
      trigger.nowuxie = true;
      trigger.directHit.addArray(game.players);
      player.addTempSkill("drlt_wanglie2", "phaseUseAfter");
    },
    ai: {
      pretao: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (tag == "pretao") {
          return true;
        }
        if (player._wanglie_temp) {
          return false;
        }
        player._wanglie_temp = true;
        const bool = (function() {
          if (["wuzhong", "kaihua", "dongzhuxianji"].includes(arg.card.name)) {
            return false;
          }
          if (get.attitude(player, arg.target) > 0 || !player.isPhaseUsing()) {
            return false;
          }
          let cards = player.getCards("h", function(card) {
            return card != arg.card && (!arg.card.cards || !arg.card.cards.includes(card));
          });
          let sha = player.getCardUsable("sha");
          if (arg.card.name == "sha") {
            sha--;
          }
          cards = cards.filter(function(card) {
            if (card.name == "sha" && sha <= 0) {
              return false;
            }
            return player.hasValueTarget(card, null, true);
          });
          if (!cards.length) {
            return true;
          }
          if (!get.tag(arg.card, "damage")) {
            return false;
          }
          if (!player.needsToDiscard() && !cards.filter(function(card) {
            return get.tag(card, "damage");
          }).length) {
            return true;
          }
          return false;
        })();
        delete player._wanglie_temp;
        return bool;
      }
    }
  },
  drlt_wanglie2: {
    mod: {
      cardEnabled(card, player) {
        return false;
      }
    }
  },
  liangyin: {
    audio: 2,
    group: ["liangyin_1", "liangyin_2"],
    subSkill: {
      1: {
        audio: "liangyin",
        trigger: {
          global: ["loseAfter", "addToExpansionAfter", "cardsGotoSpecialAfter", "loseAsyncAfter"]
        },
        filter(event, player, name) {
          if (event.name == "lose" || event.name == "loseAsync") {
            return event.getlx !== false && event.toStorage == true;
          }
          if (event.name == "cardsGotoSpecial") {
            return !event.notrigger;
          }
          return true;
        },
        async cost(event, trigger, player) {
          const next = player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u826F\u59FB\u3011\u4EE4\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF1F", function(card, player2, target) {
            return target != player2 && target.countCards("h") > player2.countCards("h");
          });
          next.ai = function(target) {
            const player2 = get.player();
            return get.attitude(player2, target);
          };
          event.result = await next.forResult();
        },
        async content(event, trigger, player) {
          await event.targets[0].draw();
        }
      },
      2: {
        audio: "liangyin",
        trigger: {
          global: "gainAfter"
        },
        filter(event, player) {
          return event.fromStorage == true || game.hasPlayer2(function(current) {
            const evt = event.getl(current);
            return evt && evt.xs && evt.xs.length > 0;
          });
        },
        async cost(event, trigger, player) {
          const next = player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u826F\u59FB\u3011\u4EE4\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1F", function(card, player2, target) {
            return target != player2 && target.countCards("h") < player2.countCards("h") && target.countCards("he") > 0;
          });
          next.ai = function(target) {
            const player2 = get.player();
            return -get.attitude(player2, target);
          };
          event.result = await next.forResult();
        },
        async content(event, trigger, player) {
          await event.targets[0].chooseToDiscard("he", 1, true);
        }
      }
    }
  },
  kongsheng: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt(event.skill), "\u5C06\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", "he", [1, player.countCards("he")], "allowChooseAll").set("ai", function(card) {
        const player2 = get.player();
        if (get.position(card) == "e") {
          return 1 - get.value(card);
        }
        if (card.name == "shan" || card.name == "du" || !player2.hasValueTarget(card)) {
          return 1;
        }
        return 4 - get.value(card);
      }).forResult();
    },
    async content(event, trigger, player) {
      player.addSkill("kongsheng2");
      const next = player.addToExpansion(event.cards, "log", "give", player);
      next.gaintag.add("kongsheng2");
      await next;
    }
  },
  kongsheng_ai: { ai: { reverseOrder: true } },
  kongsheng2: {
    audio: "kongsheng",
    marktext: "\u7B9C",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    trigger: {
      player: "phaseJieshuBegin"
    },
    sourceSkill: "kongsheng",
    filter(event, player) {
      return player.getExpansions("kongsheng2").length > 0;
    },
    forced: true,
    charlotte: true,
    async content(event, trigger, player) {
      player.addTempSkill("kongsheng_ai", "kongsheng2After");
      while (true) {
        const cards = player.getExpansions("kongsheng2").filter(function(i2) {
          return get.type(i2, null, false) == "equip" && player.hasUseTarget(i2);
        });
        if (cards.length > 0) {
          let [card] = cards;
          if (cards.length > 1) {
            const result = await player.chooseButton(true, ["\u9009\u62E9\u8981\u4F7F\u7528\u7684\u88C5\u5907\u724C", cards]).set("ai", function(button) {
              return get.order(button.link);
            }).forResult();
            if (!result.bool) {
              continue;
            }
            [card] = result.links;
          }
          await player.chooseUseTarget(card, true);
        } else {
          break;
        }
      }
      const cards2 = player.getExpansions("kongsheng2");
      if (cards2.length) {
        await player.gain(cards2, "gain2");
      }
    }
  },
  nzry_juzhan: {
    audio: ["nzry_juzhan_11.mp3", "nzry_juzhan_12.mp3"],
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        if (storage) {
          return "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u5176\u4F7F\u7528\u724C";
        }
        return "\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u4F60\u4F7F\u7528\u724C";
      }
    },
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      if (!player.storage.nzry_juzhan) {
        return player != event.player;
      }
      return player == event.player && event.target.countGainableCards(player, "he");
    },
    logTarget(event, player) {
      return player.storage.nzry_juzhan ? event.target : event.player;
    },
    check(event, player) {
      const target = get.info("nzry_juzhan").logTarget(event, player);
      return get.attitude(player, target) < 0;
    },
    prompt2(event, player) {
      const target = get.info("nzry_juzhan").logTarget(event, player);
      return player.storage.nzry_juzhan ? `\u83B7\u5F97${get.translation(target)}\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u5176\u4F7F\u7528\u724C` : `\u4E0E${get.translation(target)}\u5404\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u4F60\u4F7F\u7528\u724C`;
    },
    async content(event, trigger, player) {
      const { name: skill } = event, target = get.info(skill).logTarget(trigger, player);
      player.changeZhuanhuanji(skill);
      const storage = player.storage[skill];
      const list = [player, target];
      if (storage) {
        await game.asyncDraw([player, target].sortBySeat());
        await game.delayx();
        list.reverse();
      } else {
        await player.gainPlayerCard(target, "he", true);
      }
      list[0].addTempSkill(skill + "_effect");
      list[0].markAuto(skill + "_effect", [list[1]]);
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          playerEnabled(card, player, target) {
            if (player.getStorage("nzry_juzhan_effect").includes(target)) {
              return false;
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u5BF9$\u4F7F\u7528\u724C" }
      }
    }
  },
  nzry_feijun: {
    init: (player) => {
      if (!Array.isArray(player.storage.nzry_feijun)) {
        player.storage.nzry_feijun = [];
      }
    },
    intro: {
      content(storage) {
        if (!storage || !storage.length) {
          return "\u5C1A\u672A\u53D1\u52A8";
        }
        const str = get.translation(storage);
        return "\u5DF2\u5BF9" + str + "\u53D1\u52A8\u8FC7\u3016\u98DE\u519B\u3017";
      }
    },
    mark: true,
    enable: "phaseUse",
    usable: 1,
    position: "he",
    audio: 2,
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.countCards("h") >= player.countCards("h");
      }) || game.hasPlayer(function(current) {
        return current.countCards("e") >= player.countCards("e");
      }) > 0;
    },
    filterCard: true,
    check(card) {
      return 5 - get.value(card);
    },
    async content(event, trigger, player) {
      const list = [];
      if (game.hasPlayer(function(current) {
        return current.countCards("h") > player.countCards("h");
      })) {
        list.push("\u4EE4\u4E00\u540D\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C");
      }
      if (game.hasPlayer(function(current) {
        return current.countCards("e") > player.countCards("e");
      }) > 0) {
        list.push("\u4EE4\u4E00\u540D\u88C5\u5907\u533A\u5185\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C");
      }
      if (list.length == 0) {
        return;
      }
      let index;
      if (list.length < 2) {
        if (game.hasPlayer(function(current) {
          return current.countCards("h") > player.countCards("h");
        })) {
          index = 0;
        } else {
          index = 1;
        }
      } else {
        ({ index } = await player.chooseControl().set("ai", function() {
          if (game.hasPlayer(function(current) {
            return current.countCards("h") > player.countCards("h") && get.attitude(player, current) < 0;
          })) {
            return 0;
          }
          return 1;
        }).set("choiceList", list).forResult());
      }
      let result;
      if (index == 0) {
        result = await player.chooseTarget(function(card, player2, target2) {
          return target2 != player2 && target2.countCards("h") > player2.countCards("h");
        }, "\u9009\u62E9\u4E00\u540D\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272").set("ai", function(target2) {
          return -get.attitude(player, target2);
        }).forResult();
      } else {
        const next = player.chooseTarget(function(card, player2, target2) {
          return target2.countCards("e") > player2.countCards("e") && target2 != player2;
        }, "\u9009\u62E9\u4E00\u540D\u88C5\u5907\u533A\u91CC\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272");
        next.ai = function(target2) {
          return -get.attitude(player, target2);
        };
        result = await next.forResult();
      }
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      const list2 = player.getStorage("nzry_feijun");
      if (!list2.includes(target)) {
        event._nzry_binglve = true;
        player.markAuto("nzry_feijun", [target]);
      }
      player.line(target, "green");
      if (index == 0) {
        const result2 = await target.chooseCard("he", true, "\u9009\u62E9\u4E00\u5F20\u724C\u4EA4\u7ED9" + get.translation(player)).set("ai", function(card) {
          return 6 - get.value(card);
        }).forResult();
        if (result2.bool) {
          target.give(result2.cards, player);
        }
      } else {
        await target.chooseToDiscard("he", true, { type: "equip" }, "\u8BF7\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C");
      }
    },
    ai: {
      order: 11,
      result: {
        player(player) {
          if (game.hasPlayer(function(current) {
            return (current.countCards("h") > player.countCards("h") || current.countCards("e") > player.countCards("e")) && get.attitude(player, current) < 0 && player.getStorage("nzry_feijun").includes(current);
          }) || game.hasPlayer(function(current) {
            return current.countCards("h") > player.countCards("h") && get.attitude(player, current) < 0;
          }) || player.countCards("h") >= 2 && game.hasPlayer(function(current) {
            return current.countCards("e") > player.countCards("e") && get.attitude(player, current) < 0;
          })) {
            return 1;
          }
        }
      }
    }
  },
  nzry_binglve: {
    audio: 2,
    trigger: { player: "nzry_feijunAfter" },
    forced: true,
    filter(event, player) {
      return event._nzry_binglve == true;
    },
    async content(event, trigger, player) {
      await player.draw(2);
    },
    ai: { combo: "nzry_feijun" }
  },
  nzry_huaiju_ai: {
    charlotte: true,
    ai: {
      filterDamage: true,
      skillTagFilter(player, tag, arg) {
        if (!player.hasMark("nzry_huaiju")) {
          return false;
        }
        if (!game.hasPlayer(function(current) {
          return current.hasSkill("tachibana_effect");
        })) {
          return false;
        }
        if (arg && arg.player) {
          if (arg.player.hasSkillTag("jueqing", false, player)) {
            return false;
          }
        }
      }
    }
  },
  nzry_huaiju: {
    onremove: true,
    marktext: "\u6A58",
    intro: {
      name: "\u6000\u6A58",
      name2: "\u6A58",
      content: "\u5F53\u524D\u6709#\u4E2A\u201C\u6A58\u201D"
    },
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      player.addMark("nzry_huaiju", 3);
      player.addSkill("nzry_huaiju_ai");
    },
    group: ["tachibana_effect"]
  },
  //没错 这是个橘
  tachibana_effect: {
    audio: "nzry_huaiju",
    sourceSkill: "nzry_huaiju",
    trigger: {
      global: ["damageBegin4", "phaseDrawBegin2"]
    },
    forced: true,
    filter(event, player) {
      return event.player.hasMark("nzry_huaiju") && (event.name == "damage" || !event.numFixed);
    },
    async content(event, trigger, player) {
      player.line(trigger.player, "green");
      if (trigger.name == "damage") {
        trigger.cancel();
        trigger.player.removeMark("nzry_huaiju", 1);
      } else {
        trigger.num++;
      }
    }
  },
  nzry_yili: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      const next = player.chooseTarget(get.prompt(event.skill), "\u79FB\u53BB\u4E00\u4E2A\u3010\u6A58\u3011\u6216\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u4E00\u4E2A\u3010\u6A58\u3011", function(card, player2, target) {
        return target != player2;
      });
      next.ai = function(target) {
        const player2 = _status.event.player;
        if (player2.storage.nzry_huaiju > 2 || player2.hp > 2) {
          return get.attitude(player2, target);
        }
        return -1;
      };
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      let index = 0;
      if (player.hasMark("nzry_huaiju")) {
        ({ index } = await player.chooseControl().set("choiceList", ["\u5931\u53BB1\u70B9\u4F53\u529B", "\u79FB\u53BB\u4E00\u4E2A\u201C\u6A58\u201D"]).set("ai", function() {
          if (player.hp > 2) {
            return 0;
          }
          return 1;
        }).forResult());
      }
      if (index == 1) {
        player.removeMark("nzry_huaiju", 1);
      } else {
        await player.loseHp();
      }
      target.addMark("nzry_huaiju", 1);
      target.addSkill("nzry_huaiju_ai");
    },
    ai: {
      combo: "nzry_huaiju"
    }
  },
  nzry_zhenglun: {
    audio: 2,
    trigger: {
      player: "phaseDrawBefore"
    },
    filter(event, player) {
      return !player.hasMark("nzry_huaiju");
    },
    check(event, player) {
      return player.countCards("h") >= 2 || player.skipList.includes("phaseUse");
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.addMark("nzry_huaiju", 1);
    },
    ai: {
      combo: "nzry_huaiju"
    }
  },
  nzry_kuizhu: {
    audio: 2,
    trigger: {
      player: "phaseDiscardAfter"
    },
    filter(event, player) {
      const cards = [];
      player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == event) {
          cards.addArray(evt.cards2);
        }
      });
      return cards.length > 0;
    },
    async cost(event, trigger, player) {
      const cards = [];
      player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == trigger) {
          cards.addArray(evt.cards2);
        }
      });
      event.num = cards.length;
      event.str1 = "\u4EE4\u81F3\u591A" + event.num + "\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C";
      event.str2 = "\u5BF9\u4EFB\u610F\u540D\u4F53\u529B\u503C\u4E4B\u548C\u4E3A" + event.num + "\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3";
      const result = await player.chooseControl("cancel2").set("ai", function() {
        const player2 = get.player();
        const { num } = get.event().getParent();
        if (game.countPlayer(function(current) {
          return get.attitude(player2, current) < 0 && current.hp == num;
        }) > 0 && num <= 3) {
          return 1;
        }
        return 0;
      }).set("choiceList", [event.str1, event.str2]).set("prompt", "\u662F\u5426\u53D1\u52A8\u3010\u6E83\u8BDB\u3011\uFF1F").forResult();
      if (result.control == "cancel2") {
        return;
      }
      if (result.index == 1) {
        event.result = await player.chooseTarget("\u8BF7\u9009\u62E9\u3016\u6E83\u8BDB\u3017\u9020\u6210\u4F24\u5BB3\u7684\u76EE\u6807", function(card, player2, target) {
          const num = ui.selected.targets.map((t) => t.hp).reduce((a, b) => a + b, 0);
          return num + target.hp <= _status.event.num;
        }).set("filterOk", function() {
          const num = ui.selected.targets.map((t) => t.hp).reduce((a, b) => a + b);
          return num == _status.event.num;
        }).set("ai", function(target) {
          const player2 = get.player();
          if (ui.selected.targets[0] != void 0) {
            return -1;
          }
          return get.attitude(player2, target) < 0;
        }).set("complexTarget", true).set("promptbar", "none").set("num", event.num).set("selectTarget", [1, Infinity]).forResult();
        event.result.cost_data = "damage";
      } else {
        const next = player.chooseTarget("\u8BF7\u9009\u62E9\u3016\u6E83\u8BDB\u3017\u6478\u724C\u7684\u76EE\u6807", [1, event.num]);
        next.ai = function(target) {
          const player2 = get.player();
          return get.attitude(player2, target);
        };
        event.result = await next.forResult();
      }
    },
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      if (event.cost_data == "damage") {
        await Promise.all(targets.map((target) => target.damage()));
      } else {
        game.asyncDraw(targets);
      }
    }
  },
  rechezheng: {
    audio: "nzry_zhizheng",
    trigger: { source: "damageBegin2" },
    filter(event, player) {
      return player.isPhaseUsing() && !player.inRangeOf(event.player);
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      effect: {
        player(card, player, target) {
          if (target && get.tag(card, "damage") && !player.inRangeOf(target)) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  nzry_zhizheng: {
    audio: 2,
    //mod:{
    //	playerEnabled:function(card,player,target){
    //		const info=get.info(card);
    //		if(target!=player&&(!info||!info.singleCard||!ui.selected.targets.length)&&player.isPhaseUsing()&&!target.inRange(player)) return false;
    //	},
    //},
    trigger: {
      player: "phaseUseEnd"
    },
    forced: true,
    filter(event, player) {
      return player.getHistory("useCard", function(evt) {
        return evt.getParent("phaseUse") == event;
      }).length < game.countPlayer(function(current) {
        return current != player && !current.inRange(player);
      }) && game.hasPlayer(function(target) {
        return target != player && !target.inRange(player) && target.countDiscardableCards(player, "he");
      });
    },
    async content(event, trigger, player) {
      const next = player.chooseTarget("\u8BF7\u9009\u62E9\u3016\u63A3\u653F\u3017\u7684\u76EE\u6807", "\u5F03\u7F6E\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u4E0D\u5305\u542B\u4F60\u7684\u89D2\u8272\u7684\u4E00\u5F20\u724C", true, function(card, player2, target) {
        return target != player2 && !target.inRange(player2) && target.countDiscardableCards(player2, "he");
      });
      next.ai = function(target) {
        return -get.attitude(player, target);
      };
      const result = await next.forResult();
      if (result.bool) {
        player.line(result.targets);
        player.discardPlayerCard(result.targets[0], "he", 1, true);
      }
    },
    group: "rechezheng"
  },
  nzry_lijun: {
    global: "nzry_lijun1",
    audio: "nzry_lijun1",
    zhuSkill: true
  },
  nzry_lijun2: {
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + player.countMark("nzry_lijun2");
        }
      }
    },
    charlotte: true,
    onremove: true
  },
  nzry_lijun1: {
    audio: 2,
    //forceaudio:true,
    trigger: {
      player: "useCardAfter"
    },
    log: false,
    // 实际发动者是主公，所以给牌的人不log喵
    filter(event, player) {
      if (event.card.name != "sha" || player.group != "wu") {
        return false;
      }
      if (player.hasSkill("nzry_lijun2")) {
        return false;
      }
      if (!player.isPhaseUsing()) {
        return false;
      }
      if (!game.hasPlayer(function(target) {
        return player != target && target.hasZhuSkill("nzry_lijun", player);
      })) {
        return false;
      }
      for (let i2 = 0; i2 < event.cards.length; i2++) {
        if (get.position(event.cards[i2], true) == "o") {
          return true;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer(function(target) {
        return player != target && target.hasZhuSkill("nzry_lijun", player);
      });
      const next = player.chooseTarget(get.prompt("nzry_lijun"), "\u5C06" + get.translation(trigger.cards) + "\u4EA4\u7ED9" + get.translation(list) + (list.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""), function(card, player2, target) {
        return player2 != target && target.hasZhuSkill("nzry_lijun", player2);
      });
      next.ai = function(target) {
        return get.attitude(_status.event.player, target);
      };
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      player.addTempSkill("nzry_lijun2", "phaseUseEnd");
      const [zhu] = event.targets;
      player.line(zhu, "green");
      zhu.logSkill("nzry_lijun");
      const list = trigger.cards.filter(function(card) {
        return get.position(card, true) == "o";
      });
      const next = zhu.gain(list, "gain2");
      next.giver = player;
      await next;
      const result = await zhu.chooseBool().set("ai", function() {
        if (get.attitude(zhu, player) > 0) {
          return true;
        }
        return false;
      }).set("prompt", "\u662F\u5426\u4EE4" + get.translation(player) + "\u6478\u4E00\u5F20\u724C\uFF1F").forResult();
      if (!result.bool) {
        return;
      }
      await player.draw();
      player.addMark("nzry_lijun2", 1, false);
    }
  },
  nzry_chenglve: {
    audio: 2,
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        const num = storage ? 2 : 1;
        return `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478${get.cnNumber(num)}\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E${get.cnNumber(3 - num)}\u5F20\u624B\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u76F4\u5230\u672C\u56DE\u5408\u7ED3\u675F\uFF0C\u4F60\u4F7F\u7528\u4E0E\u5F03\u7F6E\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236`;
      }
    },
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      player.changeZhuanhuanji("nzry_chenglve");
      const num = player.storage.nzry_chenglve ? 1 : 2;
      await player.draw(num);
      if (!player.hasCard((card) => lib.filter.cardDiscardable(card, player, "nzry_chenglve"), "h")) {
        return;
      }
      await game.delayx();
      const { bool, cards } = await player.chooseToDiscard(true, "h", 3 - num).set("ai", (card) => {
        const player2 = get.player(), effect = player2.getStorage("nzry_chenglve_effect");
        const cards2 = player2.getCards("h").filter((i2) => get.tag(i2, "damage") && get.type(i2) != "delay" && player2.hasValueTarget(i2, true, false)), map = {};
        for (const cardx of cards2) {
          const suit = get.suit(cardx, player2);
          if (typeof map[suit] != "number") {
            map[suit] = 0;
          }
          map[suit]++;
        }
        const list = [];
        for (let i2 in map) {
          if (map[i2] > 0) {
            list.push([i2, map[i2]]);
          }
        }
        list.sort((a, b) => b[1] - a[1]);
        if (effect.includes(get.suit(card, player2))) {
          return 0;
        }
        if (list.some((i2) => i2[0] == get.suit(card, player2)) && !player2.hasUseTarget(card, false)) {
          return 10;
        }
        if (player2.storage.nzry_chenglve && ui.selected.cards.length && !ui.selected.cards.some((i2) => get.suit(i2) == get.suit(card, player2))) {
          return 2;
        }
        return 6 - get.value(card);
      }).forResult();
      if (bool) {
        const effect = "nzry_chenglve_effect";
        player.addTempSkill(effect);
        player.markAuto(effect, cards.map((card) => get.suit(card, player)).unique());
        player.storage[effect].sort((a, b) => lib.suits.indexOf(b) - lib.suits.indexOf(a));
        player.addTip(effect, get.translation(effect) + player.getStorage(effect).reduce((str, suit) => str + get.translation(suit), ""));
      }
    },
    ai: {
      order(item, player) {
        if (player.countCards("h", (card) => get.tag(card, "damage") && get.type(card) != "delay" && player.hasValueTarget(card, true, false)) > 2) {
          return get.order({ name: "sha" }) + 0.14;
        }
        return 2.7;
      },
      result: {
        player(player) {
          if (!player.storage.nzry_chenglve && player.countCards("h") < 3) {
            return 0;
          }
          return 1;
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        mod: {
          cardUsable(card, player) {
            const suit = get.suit(card);
            if (suit == "unsure" || player.getStorage("nzry_chenglve_effect").includes(suit)) {
              return Infinity;
            }
          },
          targetInRange(card, player) {
            const suit = get.suit(card);
            if (suit == "unsure" || player.getStorage("nzry_chenglve_effect").includes(suit)) {
              return true;
            }
          }
        },
        marktext: "\u7565",
        intro: { content: `\u672C\u56DE\u5408\u4F7F\u7528$\u82B1\u8272\u7684\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236` }
      }
    }
  },
  nzry_shicai: {
    audio: "nzry_shicai_2",
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || player.nzry_shicai_aiOrder || get.itemtype(card) !== "card" || player.hasSkillTag("abnormalDraw")) {
          return num;
        }
        let type = get.type2(card, false);
        if (player.hasHistory("useCard", (evt) => {
          return get.type2(evt.card, false) == type;
        })) {
          return num;
        }
        player.nzry_shicai_aiOrder = true;
        let val = player.getUseValue(card, true, true);
        delete player.nzry_shicai_aiOrder;
        return 20 * val;
      }
    },
    trigger: { player: ["useCardAfter", "useCardToTargeted"] },
    prompt2(event, player) {
      const cards = event.cards.filterInD("oe");
      return "\u4F60\u53EF\u4EE5\u5C06" + get.translation(cards) + (cards.length > 1 ? "\u4EE5\u4EFB\u610F\u987A\u5E8F" : "") + "\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C";
    },
    filter(event, player) {
      if (!event.cards.someInD()) {
        return false;
      }
      let evt = event, type = get.type2(evt.card, false);
      if (event.name == "useCardToTargeted") {
        if (type != "equip" || player != event.target) {
          return false;
        }
        evt = evt.getParent();
      } else {
        if (type == "equip") {
          return false;
        }
      }
      return !player.hasHistory(
        "useCard",
        (evtx) => {
          return evtx != evt && get.type2(evtx.card, false) == type;
        },
        evt
      );
    },
    check(event, player) {
      if (get.type(event.card) == "equip") {
        if (get.subtype(event.card) == "equip6") {
          return true;
        }
        if (get.equipResult(player, player, event.card) <= 0) {
          return true;
        }
        const eff1 = player.getUseValue(event.card);
        const subtype = get.subtype(event.card);
        return player.countCards("h", function(card) {
          return get.subtype(card) == subtype && player.getUseValue(card) >= eff1;
        }) > 0;
      }
      return true;
    },
    async content(event, trigger, player) {
      var _a;
      let cards = trigger.cards.filterInD();
      if (cards.length > 1) {
        const result = await player.chooseToMove("\u6043\u624D\uFF1A\u5C06\u724C\u6309\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876", true).set("list", [["\u724C\u5806\u9876", cards]]).set("reverse", ((_a = _status.currentPhase) == null ? void 0 : _a.next) && get.attitude(player, _status.currentPhase.next) > 0).set("processAI", function(list) {
          const cards2 = list[0][1].slice(0);
          cards2.sort(function(a, b) {
            return (_status.event.reverse ? 1 : -1) * (get.value(b) - get.value(a));
          });
          return [cards2];
        }).forResult();
        if (!result.bool) {
          return;
        }
        cards = result.moved[0];
      }
      cards.reverse();
      await game.cardsGotoPile(cards, "insert");
      game.log(player, "\u5C06", cards, "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
      await player.draw();
    },
    subSkill: { 2: { audio: 2 } },
    ai: {
      reverseOrder: true,
      skillTagFilter(player) {
        if (player.getHistory("useCard", function(evt) {
          return get.type(evt.card) == "equip";
        }).length > 0) {
          return false;
        }
      },
      effect: {
        target_use(card, player, target) {
          if (player == target && get.type(card) == "equip" && !player.getHistory("useCard", function(evt) {
            return get.type(evt.card) == "equip";
          }).length) {
            return [1, 3];
          }
        }
      }
    }
  },
  nzry_cunmu: {
    audio: 2,
    audioname: ["ol_pengyang"],
    trigger: {
      player: "drawBegin"
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.bottom = true;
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
  nzry_mingren: {
    audio: "nzry_mingren_1",
    drawNum: 2,
    audioname: ["sb_yl_luzhi"],
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && !player.getExpansions("nzry_mingren").length;
    },
    async content(event, trigger, player) {
      await player.draw(get.info(event.name).drawNum || 2);
      if (!player.countCards("h")) {
        return;
      }
      const result = await player.chooseCard("h", "\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u4EFB\u201D", true).set("ai", function(card) {
        return 6 - get.value(card);
      }).forResult();
      if (result.bool) {
        const next = player.addToExpansion(result.cards[0], player, "give", "log");
        next.gaintag.add("nzry_mingren");
        await next;
      }
    },
    marktext: "\u4EFB",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    group: ["nzry_mingren_1"],
    ai: { notemp: true },
    subSkill: {
      1: {
        audio: 2,
        audioname: ["sb_yl_luzhi"],
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.countCards("h") > 0 && player.getExpansions("nzry_mingren").length > 0;
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseCard("h", get.prompt(event.skill), "\u9009\u62E9\u4E00\u5F20\u624B\u724C\u66FF\u6362\u201C\u4EFB\u201D\uFF08" + get.translation(player.getExpansions("nzry_mingren")[0]) + "\uFF09").set("ai", function(card) {
            const player2 = _status.event.player;
            const color = get.color(card);
            if (color == get.color(player2.getExpansions("nzry_mingren")[0])) {
              return false;
            }
            let num = 0;
            const list = [];
            player2.countCards("h", function(cardx) {
              if (cardx != card || get.color(cardx) != color) {
                return false;
              }
              if (list.includes(cardx.name)) {
                return false;
              }
              list.push(cardx.name);
              switch (cardx.name) {
                case "wuxie":
                  num += game.countPlayer() / 2.2;
                  break;
                case "caochuan":
                  num += 1.1;
                  break;
                case "shan":
                  num += 1;
                  break;
              }
            });
            return num * (30 - get.value(card));
          }).forResult();
        },
        async content(event, trigger, player) {
          const card = player.getExpansions("nzry_mingren")[0];
          const next = player.addToExpansion(event.cards[0], "log", "give", player);
          next.gaintag.add("nzry_mingren");
          await next;
          if (card) {
            await player.gain(card, "gain2");
          }
        }
      }
    }
  },
  nzry_zhenliang: {
    audio: ["nzry_zhenliang_11.mp3", "nzry_zhenliang_12.mp3"],
    drawNum: 1,
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u6B64\u724C\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002";
        }
        return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\u5E76\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002";
      }
    },
    enable: "phaseUse",
    trigger: {
      player: ["useCardAfter", "respondAfter"]
    },
    filter(event, player) {
      const cards = player.getExpansions("nzry_mingren");
      if (!cards.length) {
        return false;
      }
      if (event.name == "chooseToUse") {
        if (player.storage.nzry_zhenliang || player.hasSkill("nzry_zhenliang_used", null, null, false)) {
          return false;
        }
        const color = get.color(cards[0]);
        if (!player.countCards("he", (card) => get.color(card) == color)) {
          return false;
        }
        return game.hasPlayer((current) => player.inRange(current));
      } else {
        if (_status.currentPhase == player || !player.storage.nzry_zhenliang) {
          return false;
        }
        return get.color(event.card) == get.color(cards[0]);
      }
    },
    position: "he",
    filterCard(card, player) {
      return get.color(card) == get.color(player.getExpansions("nzry_mingren")[0]);
    },
    filterTarget(card, player, target) {
      return player.inRange(target);
    },
    check(card) {
      return 6.5 - get.value(card);
    },
    prompt: "\u5F03\u7F6E\u4E00\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\uFF0C\u5E76\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
    async cost(event, trigger, player) {
      const skillName = event.name.slice(0, -5), num = get.info(skillName).drawNum;
      event.result = await player.chooseTarget(get.prompt(skillName), `\u4EE4${(num > 1 ? "\u81F3\u591A" : "") + get.cnNumber(num)}\u540D\u89D2\u8272${num > 1 ? "\u5404" : ""}\u6478${get.cnNumber(num)}\u5F20\u724C`).set("selectTarget", [1, num]).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "draw" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const skill = event.name;
      player.changeZhuanhuanji(skill);
      if (!trigger) {
        const target = event.target;
        player.addTempSkill(skill + "_used", "phaseUseAfter");
        await target.damage("nocard");
      } else {
        const targets = event.targets;
        if (targets.length === 1) {
          await targets[0].draw(get.info(skill).drawNum);
        } else {
          await game.asyncDraw(targets, get.info(skill).drawNum);
          await game.delayx();
        }
      }
    },
    ai: {
      order: 5,
      result: {
        player(player, target) {
          return get.damageEffect(target, player, player);
        }
      },
      combo: "nzry_mingren"
    },
    subSkill: { used: { charlotte: true } }
  },
  nzry_jianxiang: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.player != player && game.hasPlayer((current) => current.isMinHandcard());
    },
    async cost(event, trigger, player) {
      const next = player.chooseTarget(get.prompt(event.skill), "\u4EE4\u573A\u4E0A\u624B\u724C\u6570\u6700\u5C11\u7684\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C", function(card, player2, target) {
        return target.isMinHandcard();
      });
      next.ai = function(target) {
        const player2 = get.player();
        return get.attitude(player2, target);
      };
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      await event.targets[0].draw();
    }
  },
  nzry_shenshi: {
    audio: ["nzry_shenshi_11.mp3", "nzry_shenshi_12.mp3"],
    mark: true,
    locked: false,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        if (storage) {
          return "\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u8BE5\u89D2\u8272\u7684\u624B\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF0C\u5F53\u524D\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u6B64\u724C\u4ECD\u5728\u8BE5\u89D2\u8272\u7684\u624B\u724C\u533A\u6216\u88C5\u5907\u533A\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20";
        }
        return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u624B\u724C\u6570\u6700\u591A\u7684\u89D2\u8272\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u82E5\u8BE5\u89D2\u8272\u56E0\u6B64\u6B7B\u4EA1\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20";
      }
    },
    enable: "phaseUse",
    trigger: { global: "damageSource" },
    filter(event, player) {
      var _a;
      if (!player.countCards("he")) {
        return false;
      }
      if (event.name == "chooseToUse") {
        return !player.storage.nzry_shenshi && !player.hasSkill("nzry_shenshi_used", null, null, false) && game.hasPlayer((current) => get.info("nzry_shenshi").filterTarget(null, player, current));
      }
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source != player && event.player == player && player.storage.nzry_shenshi;
    },
    discard: false,
    line: true,
    lose: false,
    delay: false,
    position: "he",
    filterCard: true,
    filterTarget(card, player, target) {
      return target != player && !game.hasPlayer((current) => current != player && current.countCards("h") > target.countCards("h"));
    },
    check(card) {
      if (get.position(card) == "h") {
        return 1;
      }
      return 5 - get.value(card);
    },
    async cost(event, trigger, player) {
      const { source } = trigger;
      const { bool } = await player.chooseBool(get.prompt(event.name.slice(0, -5), source)).set("choice", source.countCards("h") <= source.getHp() && player.countCards("h") < 4 && !source.hasSkillTag("nogain") || get.attitude(player, source) > 0).set("prompt2", "\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u8BE5\u89D2\u8272\u7684\u624B\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF0C\u5F53\u524D\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u6B64\u724C\u4ECD\u5728\u8BE5\u89D2\u8272\u7684\u624B\u724C\u533A\u6216\u88C5\u5907\u533A\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20").forResult();
      event.result = {
        bool,
        targets: [source]
      };
    },
    prompt: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u624B\u724C\u6570\u6700\u591A\u7684\u89D2\u8272\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u82E5\u8BE5\u89D2\u8272\u56E0\u6B64\u6B7B\u4EA1\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20",
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.changeZhuanhuanji(event.name);
      if (!trigger) {
        player.addTempSkill(event.name + "_used", "phaseUseAfter");
        await player.give(event.cards, target);
        await target.damage("nocard");
        if (!game.getGlobalHistory("everything", (evt) => {
          var _a;
          if (evt.name != "die" || evt.player != target) {
            return false;
          }
          return ((_a = evt.reason) == null ? void 0 : _a.getParent()) == event;
        }).length || !game.hasPlayer((current) => current.countCards("h") < 4)) {
          return;
        }
        const result = await player.chooseTarget("\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20", (card, player2, target2) => {
          return target2.countCards("h") < 4;
        }).set("ai", (target2) => {
          return get.attitude(player, target2);
        }).forResult();
        if (result.bool) {
          player.line(result.targets);
          await result.targets[0].drawTo(4);
        }
      } else {
        await player.viewHandcards(target);
        const result = await player.chooseToGive(target, "he", true, `\u4EA4\u7ED9${get.translation(target)}\u4E00\u5F20\u724C`).set("ai", (card) => {
          return 5 - get.value(card);
        }).forResult();
        if (result.bool) {
          const card = result.cards[0];
          target.addGaintag(result.cards, event.name);
          player.when({ global: "phaseJieshuBegin" }).filter((evt) => evt.getParent() == trigger.getParent("phase", true) && target.getCards("he").includes(card) && player.countCards("h") < 4).step(async () => {
            target.removeGaintag(event.name);
            await player.drawTo(4);
          });
        }
      }
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          return get.damageEffect(target, player, target);
        }
      }
    },
    subSkill: { used: { charlotte: true } }
  },
  xinjushou: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async content(event, trigger, player) {
      await player.draw(4);
      await player.turnOver();
      const result = await player.chooseCard("h", true, "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u662F\u88C5\u5907\u724C\uFF0C\u5219\u4F60\u6539\u4E3A\u4F7F\u7528\u4E4B").set("ai", function(card) {
        if (get.type(card) == "equip") {
          return 5 - get.value(card);
        }
        return -get.value(card);
      }).set("filterCard", lib.filter.cardDiscardable).forResult();
      if (result.bool && result.cards.length) {
        const card = result.cards[0];
        if (get.type(card) == "equip" && player.hasUseTarget(card)) {
          player.chooseUseTarget(card, true, "nopopup");
        } else {
          player.discard(card);
        }
      }
    }
  },
  xinjiewei: {
    audio: 2,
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
    prompt: "\u5C06\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\u5F53\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528",
    check(card) {
      return 8 - get.equipValue(card);
    },
    threaten: 1.2,
    group: "xinjiewei_move",
    subSkill: {
      move: {
        trigger: { player: "turnOverEnd" },
        audio: "jiewei",
        filter(event, player) {
          return !player.isTurnedOver() && player.canMoveCard();
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseToDiscard("he", get.prompt("xinjiewei"), "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C", lib.filter.cardDiscardable).set("ai", function(card) {
            if (!_status.event.check) {
              return 0;
            }
            return 7 - get.value(card);
          }).set("check", player.canMoveCard(true)).forResult();
        },
        async content(event, trigger, player) {
          await player.moveCard(true);
        }
      }
    }
  },
  jianchu: {
    audio: 2,
    audioname: ["re_pangde"],
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name == "sha" && event.target.countDiscardableCards(player, "he") > 0;
    },
    preHidden: true,
    check(event, player) {
      return get.attitude(player, event.target) <= 0;
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const result = await player.discardPlayerCard(trigger.target, get.prompt("jianchu", trigger.target), true).set("ai", function(button) {
        if (!_status.event.att) {
          return 0;
        }
        if (get.position(button.link) == "e") {
          if (get.subtype(button.link) == "equip2") {
            return 5 * get.value(button.link);
          }
          return get.value(button.link);
        }
        return 1;
      }).set("att", get.attitude(player, trigger.target) <= 0).forResult();
      if (result.bool && result.links && result.links.length) {
        if (get.type(result.links[0], null, result.links[0].original == "h" ? player : false) == "equip") {
          trigger.getParent().directHit.add(trigger.target);
        } else if (trigger.cards) {
          const list = [];
          for (let i2 = 0; i2 < trigger.cards.length; i2++) {
            if (get.position(trigger.cards[i2], true) == "o") {
              list.push(trigger.cards[i2]);
            }
          }
          if (list.length) {
            trigger.target.gain(list, "gain2", "log");
          }
        }
      }
    },
    ai: {
      unequip_ai: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (tag == "directHit_ai") {
          return arg.card.name == "sha" && arg.target.countCards("e", function(card) {
            return get.value(card) > 1;
          }) > 0;
        }
        if (arg && arg.name == "sha" && arg.target.getEquip(2)) {
          return true;
        }
        return false;
      }
    }
  },
  redimeng: {
    audio: "dimeng",
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filterCard() {
      if (ui.selected.targets.length == 2) {
        return false;
      }
      return true;
    },
    selectCard: [0, Infinity],
    selectTarget: 2,
    complexCard: true,
    complexSelect: true,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      if (ui.selected.targets.length == 0) {
        return true;
      }
      return Math.abs(ui.selected.targets[0].countCards("h") - target.countCards("h")) == ui.selected.cards.length;
    },
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const [target, target1] = event.targets;
      const cards = target.getCards("h").concat(target1.getCards("h"));
      event.dialogRef = true;
      const videoId = lib.status.videoId++;
      game.broadcastAll(
        function(cards2, id, player2, targets) {
          const dialog2 = ui.create.dialog("\u7F14\u76DF", true);
          if (player2.isUnderControl(true) || targets[0].isUnderControl(true) || targets[1].isUnderControl(true)) {
            dialog2.add(cards2);
            dialog2.seeing = true;
          } else {
            dialog2.add([cards2, "blank"]);
          }
          _status.dieClose.push(dialog2);
          dialog2.videoId = id;
          if (_status.event.dialogRef) {
            _status.event.dialog = dialog2;
          }
        },
        cards,
        videoId,
        player,
        event.targets
      );
      game.addVideo("cardDialog", null, ["\u7F14\u76DF", get.cardsInfo(cards), videoId]);
      delete event.dialogRef;
      const dialog = event.dialog;
      let current = target;
      let num1 = 0;
      let num2 = 0;
      await game.delay();
      while (dialog.buttons.length) {
        let card;
        if (dialog.buttons.length > 1) {
          const next = current.chooseButton(true, function(button2) {
            return get.value(button2.link, _status.event.player);
          });
          next.set("dialog", get.idDialog(videoId));
          next.set("closeDialog", false);
          next.set("dialogdisplay", true);
          const result = await next.forResult();
          if (!result.bool) {
            return;
          }
          card = result.links[0];
        } else {
          card = dialog.buttons[0].link;
        }
        const button = dialog.buttons.find((button2) => button2.link == card);
        if (button) {
          if (dialog.seeing) {
            button.querySelector(".info").innerHTML = get.translation(current.name);
            if (!_status.connectMode) {
              game.log(current, "\u9009\u62E9\u4E86", button.link);
            }
          }
          dialog.buttons.remove(button);
        }
        if (card) {
          await current.gain(card);
          if (dialog.seeing) {
            current.$draw(card, "nobroadcast");
          } else {
            current.$draw(1, "nobroadcast");
          }
          game.broadcast(
            function(card2, id, current2) {
              const dialog2 = get.idDialog(id);
              if (dialog2 && dialog2.seeing) {
                const button2 = dialog2.buttons.find((button3) => button3.link == card2);
                if (button2) {
                  button2.querySelector(".info").innerHTML = get.translation(current2.name);
                  dialog2.buttons.remove(button2);
                }
                current2.$draw(card2, "nobroadcast");
              } else {
                current2.$draw(1, "nobroadcast");
              }
            },
            card,
            videoId,
            current
          );
        }
        if (current == target) {
          num1++;
          current = target1;
        } else {
          num2++;
          current = target;
        }
        await game.delay(2);
      }
      if (!_status.connectMode) {
        game.log(event.targets[0], "\u83B7\u5F97\u4E86" + get.cnNumber(num1) + "\u5F20\u724C");
        game.log(event.targets[1], "\u83B7\u5F97\u4E86" + get.cnNumber(num2) + "\u5F20\u724C");
      }
      dialog.close();
      _status.dieClose.remove(dialog);
      game.broadcast(function(id) {
        const dialog2 = get.idDialog(id);
        if (dialog2) {
          dialog2.close();
          _status.dieClose.remove(dialog2);
        }
      }, videoId);
      game.addVideo("cardDialog", null, videoId);
    },
    targetprompt: ["\u5148\u62FF\u724C", "\u540E\u62FF\u724C"],
    find(type) {
      const player = _status.event.player;
      let list = game.filterPlayer((current) => current != player && get.attitude(player, current) > 3);
      const num = player.countCards("he", (card) => get.value(card) < 7);
      let count = null, from, nh;
      if (list.length == 0) {
        return null;
      }
      list.sort((a, b) => a.countCards("h") - b.countCards("h"));
      if (type == 1) {
        return list[0];
      }
      from = list[0];
      nh = from.countCards("h");
      list = game.filterPlayer((current) => current != player && get.attitude(player, current) < 1);
      if (!list.length) {
        return null;
      }
      list.sort((a, b) => b.countCards("h") - a.countCards("h"));
      for (let i2 = 0; i2 < list.length; i2++) {
        const nh2 = list[i2].countCards("h");
        if (nh2 - nh <= num) {
          count = nh2 - nh;
          break;
        }
      }
      if (count == null || count < 0) {
        return null;
      }
      if (type == 3) {
        return count;
      }
      return list[i];
    },
    check(card) {
      const count = lib.skill.redimeng.find(3);
      if (count == null) {
        return -1;
      }
      if (ui.selected.cards.length < count) {
        return 7 - get.value(card);
      }
      return -1;
    },
    ai: {
      order: 8,
      threaten: 1.6,
      expose: 0.5,
      result: {
        player(player, target) {
          if (ui.selected.targets.length == 0) {
            if (target == lib.skill.redimeng.find(1)) {
              return 1;
            }
            return 0;
          } else {
            if (target == lib.skill.redimeng.find(2)) {
              return 1;
            }
            return 0;
          }
        }
      }
    }
  },
  reluanji: {
    audio: 2,
    enable: "phaseUse",
    viewAs: { name: "wanjian" },
    filterCard(card, player) {
      if (!player.storage.reluanji) {
        return true;
      }
      return !player.storage.reluanji.includes(get.suit(card));
    },
    position: "hs",
    selectCard: 2,
    check(card) {
      const player = _status.event.player;
      const targets = game.filterPlayer(function(current) {
        return player.canUse("wanjian", current);
      });
      let num = 0;
      for (let i2 = 0; i2 < targets.length; i2++) {
        let eff = get.sgn(get.effect(targets[i2], { name: "wanjian" }, player, player));
        if (targets[i2].hp == 1) {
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
    ai: {
      basic: {
        order: 8.9
      }
    },
    group: ["reluanji_count", "reluanji_reset", "reluanji_respond", "reluanji_damage", "reluanji_draw"],
    subSkill: {
      reset: {
        trigger: { player: "phaseAfter" },
        silent: true,
        async content(event, trigger, player) {
          delete player.storage.reluanji;
          delete player.storage.reluanji2;
        }
      },
      count: {
        trigger: { player: "useCard" },
        silent: true,
        filter(event) {
          return event.skill == "reluanji";
        },
        async content(event, trigger, player) {
          player.storage.reluanji2 = trigger.card;
          if (!player.storage.reluanji) {
            player.storage.reluanji = [];
          }
          player.storage.reluanji.addArray(trigger.cards.map((c) => get.suit(c)));
        }
      },
      respond: {
        trigger: { global: "respond" },
        silent: true,
        filter(event) {
          return event.getParent(2).skill == "reluanji";
        },
        async content(event, trigger, player) {
          await trigger.player.draw();
        }
      },
      damage: {
        trigger: { source: "damage" },
        forced: true,
        silent: true,
        popup: false,
        filter(event, player) {
          return player.storage.reluanji2 && event.card == player.storage.reluanji2;
        },
        async content(event, trigger, player) {
          delete player.storage.reluanji2;
        }
      },
      draw: {
        trigger: { player: "useCardAfter" },
        forced: true,
        silent: true,
        popup: false,
        filter(event, player) {
          return player.storage.reluanji2 && event.card == player.storage.reluanji2;
        },
        async content(event, trigger, player) {
          await player.draw(trigger.targets.length);
          delete player.storage.reluanji2;
        }
      }
    }
  },
  qimou: {
    limited: true,
    audio: 2,
    enable: "phaseUse",
    skillAnimation: true,
    animationColor: "orange",
    async content(event, trigger, player) {
      const shas = player.getCards("h", "sha");
      let num;
      if (player.hp >= 4 && shas.length >= 3) {
        num = 3;
      } else if (player.hp >= 3 && shas.length >= 2) {
        num = 2;
      } else {
        num = 1;
      }
      const map = {};
      const list = [];
      for (let i2 = 1; i2 <= player.hp; i2++) {
        const cn = get.cnNumber(i2, true);
        map[cn] = i2;
        list.push(cn);
      }
      player.awakenSkill(event.name);
      player.storage.qimou = true;
      const result = await player.chooseControl(list, function() {
        return get.cnNumber(_status.event.goon, true);
      }).set("prompt", "\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B").set("goon", num).forResult();
      num = map[result.control] || 1;
      player.storage.qimou2 = num;
      player.addTempSkill("qimou2");
      await player.loseHp(num);
    },
    ai: {
      order: 2,
      result: {
        player(player) {
          if (player.hp == 1) {
            return 0;
          }
          const shas = player.getCards("h", "sha");
          if (!shas.length) {
            return 0;
          }
          const card = shas[0];
          if (!lib.filter.cardEnabled(card, player)) {
            return 0;
          }
          if (lib.filter.cardUsable(card, player)) {
            return 0;
          }
          let mindist;
          if (player.hp >= 4 && shas.length >= 3) {
            mindist = 4;
          } else if (player.hp >= 3 && shas.length >= 2) {
            mindist = 3;
          } else {
            mindist = 2;
          }
          if (game.hasPlayer(function(current) {
            return current.hp <= mindist - 1 && get.distance(player, current, "attack") <= mindist && player.canUse(card, current, false) && get.effect(current, card, player, player) > 0;
          })) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  qimou2: {
    onremove: true,
    mod: {
      cardUsable(card, player, num) {
        if (typeof player.storage.qimou2 == "number" && card.name == "sha") {
          return num + player.storage.qimou2;
        }
      },
      globalFrom(from, to, distance) {
        if (typeof from.storage.qimou2 == "number") {
          return distance - from.storage.qimou2;
        }
      }
    }
  },
  xinkuanggu: {
    audio: "kuanggu",
    audioname: ["re_weiyan", "ol_weiyan"],
    trigger: { source: "damageSource" },
    filter(event, player) {
      return event.checkKuanggu && event.num > 0;
    },
    getIndex(event, player, triggername) {
      return event.num;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      let choice;
      if (player.isDamaged() && get.recoverEffect(player) > 0 && player.countCards("hs", function(card) {
        return card.name == "sha" && player.hasValueTarget(card);
      }) >= player.getCardUsable("sha")) {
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
    async content(event, trigger, player) {
    }
  },
  xinliegong: {
    mod: {
      aiOrder(player, card, num) {
        if (num > 0 && (card.name === "sha" || get.tag(card, "draw"))) {
          return num + 6;
        }
      },
      targetInRange(card, player, target) {
        if (card.name == "sha" && typeof get.number(card) == "number") {
          if (get.distance(player, target) <= get.number(card)) {
            return true;
          }
        }
      }
    },
    targetprompt2: (target) => {
      var _a, _b;
      const player = get.player(), card = get.card(), list = [];
      if ((card == null ? void 0 : card.name) != "sha" || !target.classList.contains("selectable")) {
        return list;
      }
      const num = (_b = (_a = card.cards) == null ? void 0 : _a.length) != null ? _b : 0;
      if (target.countCards("h") <= player.countCards("h") - num) {
        list.add("\u4E0D\u53EF\u54CD\u5E94");
      }
      if (target.hp >= player.hp) {
        list.add("\u52A0\u4F24");
      }
      return list;
    },
    onChooseToUse(event) {
      event.targetprompt2.add(lib.skill.xinliegong.targetprompt2);
    },
    onChooseTarget(event) {
      event.targetprompt2.add(lib.skill.xinliegong.targetprompt2);
    },
    audio: "liegong",
    audioname: ["re_huangzhong", "ol_huangzhong"],
    trigger: { player: "useCardToTargeted" },
    logTarget: "target",
    locked: false,
    check(event, player) {
      return get.attitude(player, event.target) <= 0;
    },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      if (event.target.countCards("h") <= player.countCards("h")) {
        return true;
      }
      if (event.target.hp >= player.hp) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      if (trigger.target.countCards("h") <= player.countCards("h")) {
        trigger.getParent().directHit.push(trigger.target);
      }
      if (trigger.target.hp >= player.hp) {
        const id = trigger.target.playerid;
        const map = trigger.getParent().customArgs;
        if (!map[id]) {
          map[id] = {};
        }
        if (typeof map[id].extraDamage != "number") {
          map[id].extraDamage = 0;
        }
        map[id].extraDamage++;
      }
    },
    ai: {
      threaten: 0.5,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if ((arg == null ? void 0 : arg.target) && (arg == null ? void 0 : arg.card) && get.attitude(player, arg.target) <= 0 && arg.card.name == "sha" && player.countCards("h", function(card) {
          return card != arg.card && (!arg.card.cards || !arg.card.cards.includes(card));
        }) >= arg.target.countCards("h")) {
          return true;
        }
        return false;
      }
    }
  },
  tiaoxin: {
    audio: 2,
    audioname: ["sp_jiangwei", "xiahouba", "re_jiangwei", "gz_jiangwei", "ol_jiangwei"],
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && target.inRange(player) && target.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      const target = event.target;
      const result = await target.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u6311\u8845\uFF1A\u5BF9" + get.translation(player) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u6216\u4EE4\u5176\u5F03\u7F6E\u4F60\u7684\u4E00\u5F20\u724C"
      ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target2) {
        if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.filterTarget.apply(this, arguments);
      }).set("sourcex", player).forResult();
      if (result.bool == false && target.countCards("he") > 0) {
        player.discardPlayerCard(target, "he", true);
      }
    },
    ai: {
      order: 4,
      expose: 0.2,
      result: {
        target: -1,
        player(player, target) {
          if (target.countCards("h") == 0) {
            return 0;
          }
          if (target.countCards("h") == 1) {
            return -0.1;
          }
          if (player.hp <= 2) {
            return -2;
          }
          if (player.countCards("h", "shan") == 0) {
            return -1;
          }
          return -0.5;
        }
      },
      threaten: 1.1
    }
  },
  tiaoxin_xiahouba: { audio: 2 },
  zhiji: {
    skillAnimation: true,
    animationColor: "fire",
    audio: 2,
    audioname: ["re_jiangwei"],
    juexingji: true,
    derivation: "reguanxing",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      if (player.storage.zhiji) {
        return false;
      }
      return player.countCards("h") == 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.chooseDrawRecover(2, true);
      await player.loseMaxHp();
      await player.addSkills("reguanxing");
    }
  },
  xiangle: {
    audio: 2,
    audioname: ["re_liushan", "ol_liushan"],
    trigger: { target: "useCardToTargeted" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      return event.card.name == "sha";
    },
    async content(event, trigger, player) {
      const eff = get.effect(player, trigger.card, trigger.player, trigger.player);
      const result = await trigger.player.chooseToDiscard("\u4EAB\u4E50\uFF1A\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\uFF0C\u5426\u5219\u6740\u5BF9" + get.translation(player) + "\u65E0\u6548", function(card) {
        return get.type(card) == "basic";
      }).set("ai", function(card) {
        if (_status.event.eff > 0) {
          return 10 - get.value(card);
        }
        return 0;
      }).set("eff", eff).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        trigger.getParent().excluded.add(player);
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (card.name == "sha" && get.attitude(player, target) < 0) {
            if (_status.event.name == "xiangle") {
              return;
            }
            if (get.attitude(player, target) > 0 && current < 0) {
              return "zerotarget";
            }
            const bs = player.getCards("h", { type: "basic" });
            bs.remove(card);
            if (card.cards) {
              bs.removeArray(card.cards);
            } else {
              bs.removeArray(ui.selected.cards);
            }
            if (!bs.length) {
              return "zerotarget";
            }
            if (player.hasSkill("jiu") || player.hasSkill("tianxianjiu")) {
              return;
            }
            if (bs.length <= 2) {
              for (let i2 = 0; i2 < bs.length; i2++) {
                if (get.value(bs[i2]) < 7) {
                  return [1, 0, 1, -0.5];
                }
              }
              return [1, 0, 0.3, 0];
            }
            return [1, 0, 1, -0.5];
          }
        }
      }
    }
  },
  fangquan: {
    audio: 2,
    trigger: { player: "phaseUseBefore" },
    filter(event, player) {
      return player.countCards("h") > 0 && !player.hasSkill("fangquan3");
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const fang = player.countMark("fangquan2") == 0 && player.hp >= 2 && player.countCards("h") <= player.hp + 1;
      event.result = await player.chooseBool(get.prompt2(event.skill)).set("ai", function() {
        const player2 = get.player();
        if (!_status.event.fang) {
          return false;
        }
        return game.hasPlayer(function(target) {
          if (target.hasJudge("lebu") || target == player2) {
            return false;
          }
          if (get.attitude(player2, target) > 4) {
            return get.threaten(target) / Math.sqrt(target.hp + 1) / Math.sqrt(target.countCards("h") + 1) > 0;
          }
          return false;
        });
      }).set("fang", fang).setHiddenSkill(event.name.slice(0, -5)).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.addTempSkill("fangquan2");
      player.addMark("fangquan2", 1, false);
    }
  },
  fangquan2: {
    trigger: { player: "phaseEnd" },
    locked: true,
    log: false,
    audio: false,
    //priority:-50,
    onremove: true,
    sourceSkill: "fangquan",
    getIndex(event, player) {
      return player.countMark("fangquan2") || 1;
    },
    async cost(event, trigger, player) {
      const chooseToDiscard = player.chooseToDiscard("\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\uFF1F");
      chooseToDiscard.ai = function(card) {
        return 20 - get.value(card);
      };
      if (!(await chooseToDiscard.forResult()).bool) {
        return;
      }
      const chooseTarget = player.chooseTarget(true, "\u8BF7\u9009\u62E9\u8FDB\u884C\u989D\u5916\u56DE\u5408\u7684\u76EE\u6807\u89D2\u8272", lib.filter.notMe);
      chooseTarget.ai = function(target) {
        const player2 = get.player();
        if (target.hasJudge("lebu") || get.attitude(player2, target) <= 0) {
          return -1;
        }
        if (target.isTurnedOver()) {
          return 0.18;
        }
        return get.threaten(target) / Math.sqrt(target.hp + 1) / Math.sqrt(target.countCards("h") + 1);
      };
      event.result = await chooseTarget.forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      player.logSkill(player.name == "re_liushan" ? "refangquan" : "fangquan", event.targets, "fire");
      target.markSkillCharacter("fangquan", player, "\u653E\u6743", "\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408");
      target.insertPhase();
      player.removeMark("fangquan2");
      target.addSkill("fangquan3");
    }
  },
  fangquan3: {
    trigger: { player: ["phaseAfter", "phaseCancelled"] },
    forced: true,
    popup: false,
    audio: false,
    sourceSkill: "fangquan",
    async content(event, trigger, player) {
      player.unmarkSkill("fangquan");
      player.removeSkill("fangquan3");
    }
  },
  ruoyu: {
    skillAnimation: true,
    animationColor: "fire",
    audio: 2,
    audioname: ["re_liushan"],
    juexingji: true,
    zhuSkill: true,
    keepSkill: true,
    derivation: "rejijiang",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.isMinHp();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recover();
      await player.addSkills("rejijiang");
    }
  },
  qiaobian: {
    audio: 2,
    audioname2: { gz_jun_caocao: "jianan_qiaobian" },
    trigger: {
      player: ["phaseJudgeBefore", "phaseDrawBefore", "phaseUseBefore", "phaseDiscardBefore"]
    },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      let check, str = "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u8DF3\u8FC7";
      str += ["\u5224\u5B9A", "\u6478\u724C", "\u51FA\u724C", "\u5F03\u724C"][lib.skill.qiaobian.trigger.player.indexOf(event.triggername)];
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
          let i2, num = 0, num2 = 0;
          const players = game.filterPlayer();
          for (i2 = 0; i2 < players.length; i2++) {
            if (player != players[i2] && players[i2].countCards("h")) {
              const att = get.attitude(player, players[i2]);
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
            check = game.hasPlayer(function(current) {
              return get.attitude(player, current) > 0 && current.countCards("j");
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
      event.result = await player.chooseToDiscard(get.prompt(event.skill), str, lib.filter.cardDiscardable).set("ai", (card) => {
        if (!_status.event.check) {
          return -1;
        }
        return 7 - get.value(card);
      }).set("check", check).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      game.log(player, "\u8DF3\u8FC7\u4E86", "#y" + ["\u5224\u5B9A", "\u6478\u724C", "\u51FA\u724C", "\u5F03\u724C"][lib.skill.qiaobian.trigger.player.indexOf(event.triggername)] + "\u9636\u6BB5");
      if (trigger.name == "phaseUse") {
        if (player.canMoveCard()) {
          await player.moveCard();
        }
      } else if (trigger.name == "phaseDraw") {
        const result = await player.chooseTarget([1, 2], "\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C", function(card, player2, target) {
          return target != player2 && target.countCards("h");
        }).set("ai", function(target) {
          return 1 - get.attitude(_status.event.player, target);
        }).forResult();
        if (!result.bool) {
          return;
        }
        result.targets.sortBySeat();
        player.line(result.targets, "green");
        if (!result.targets.length) {
          return;
        }
        await player.gainMultiple(result.targets);
        await game.delay();
      }
    },
    ai: { threaten: 3 }
  },
  tuntian: {
    audio: 2,
    audioname: ["gz_dengai"],
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    frequent: true,
    preHidden: true,
    filter(event, player) {
      if (player == _status.currentPhase) {
        return false;
      }
      if (event.name == "gain" && event.player == player) {
        return false;
      }
      const evt = event.getl(player);
      return evt && evt.cards2 && evt.cards2.length > 0;
    },
    async content(event, trigger, player) {
      const judge = player.judge(function(card2) {
        if (get.suit(card2) == "heart") {
          return -1;
        }
        return 1;
      });
      judge.judge2 = function(result2) {
        return result2.bool;
      };
      if (get.mode() != "guozhan") {
        judge.callback = lib.skill.tuntian.callback;
        return void await judge;
      }
      const result = await judge.forResult();
      if (!result.bool || get.position(result.card) != "d") {
        return;
      }
      const card = result.card;
      const chooseBool = player.chooseBool("\u662F\u5426\u5C06" + get.translation(card) + "\u4F5C\u4E3A\u201C\u7530\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF1F");
      chooseBool.ai = function() {
        return true;
      };
      const { bool } = await chooseBool.forResult();
      if (!bool) {
        return;
      }
      const addToExpansion = player.addToExpansion(card, "gain2");
      addToExpansion.gaintag.add("tuntian");
      await addToExpansion;
    },
    async callback(event, trigger, player) {
      if (!event.judgeResult.bool) {
        return;
      }
      const next = player.addToExpansion(event.judgeResult.card, "gain2");
      next.gaintag.add("tuntian");
      await next;
    },
    marktext: "\u7530",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    group: "tuntian_dist",
    locked: false,
    subSkill: {
      dist: {
        locked: false,
        mod: {
          globalFrom(from, to, distance) {
            let num = distance - from.getExpansions("tuntian").length;
            if (_status.event.skill == "jixi_backup" || _status.event.skill == "gz_jixi_backup") {
              num++;
            }
            return num;
          }
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (typeof card === "object" && get.name(card) === "sha" && target.mayHaveShan(player, "use")) {
            return [0.6, 0.75];
          }
          if (!target.hasFriend() && !player.hasUnknown()) {
            return;
          }
          if (_status.currentPhase == target || get.type(card) === "delay") {
            return;
          }
          if (card.name != "shuiyanqijunx" && get.tag(card, "loseCard") && target.countCards("he")) {
            if (target.hasSkill("ziliang")) {
              return 0.7;
            }
            return [0.5, Math.max(2, target.countCards("h"))];
          }
          if (target.isUnderControl(true, player)) {
            if (get.tag(card, "respondSha") && target.countCards("h", "sha") || get.tag(card, "respondShan") && target.countCards("h", "shan")) {
              if (target.hasSkill("ziliang")) {
                return 0.7;
              }
              return [0.5, 1];
            }
          } else if (get.tag(card, "respondSha") || get.tag(card, "respondShan")) {
            if (get.attitude(player, target) > 0 && card.name == "juedou") {
              return;
            }
            if (get.tag(card, "damage") && target.hasSkillTag("maixie")) {
              return;
            }
            if (target.countCards("h") == 0) {
              return 2;
            }
            if (target.hasSkill("ziliang")) {
              return 0.7;
            }
            if (get.mode() == "guozhan") {
              return 0.5;
            }
            return [0.5, Math.max(target.countCards("h") / 4, target.countCards("h", "sha") + target.countCards("h", "shan"))];
          }
        }
      },
      threaten(player, target) {
        if (target.countCards("h") == 0) {
          return 2;
        }
        return 0.5;
      },
      nodiscard: true,
      nolose: true,
      notemp: true
    }
  },
  zaoxian: {
    skillAnimation: true,
    animationColor: "thunder",
    audio: 2,
    audioname: ["re_dengai"],
    juexingji: true,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.getExpansions("tuntian").length >= 3;
    },
    derivation: "jixi",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills("jixi");
    },
    ai: {
      combo: "tuntian"
    }
  },
  jixi: {
    audio: 2,
    audioname: ["re_dengai", "gz_dengai", "ol_dengai"],
    enable: "phaseUse",
    filter(event, player) {
      return player.getExpansions("tuntian").length > 0 && event.filterCard({ name: "shunshou" }, player, event);
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u6025\u88AD", player.getExpansions("tuntian"), "hidden");
      },
      filter(button, player) {
        const card = button.link;
        if (!game.checkMod(card, player, "unchanged", "cardEnabled2", player)) {
          return false;
        }
        const evt = _status.event.getParent();
        return evt.filterCard(get.autoViewAs({ name: "shunshou" }, [card]), player, evt);
      },
      backup(links, player) {
        const skill = _status.event.buttoned;
        return {
          audio: "jixi",
          audioname: ["re_dengai", "gz_dengai", "ol_dengai"],
          selectCard: -1,
          position: "x",
          filterCard: skill == "jixi" ? (card) => card == lib.skill.jixi_backup.card : (card) => card == lib.skill.gz_jixi_backup.card,
          viewAs: { name: "shunshou" },
          card: links[0]
        };
      },
      prompt(links, player) {
        return "\u9009\u62E9 \u987A\u624B\u7275\u7F8A\uFF08" + get.translation(links[0]) + "\uFF09\u7684\u76EE\u6807";
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 10,
      result: {
        player(player) {
          return player.getExpansions("tuntian").length - 1;
        }
      },
      combo: "tuntian"
    }
  },
  jiang: {
    audio: 2,
    preHidden: true,
    audioname: ["sp_lvmeng", "re_sunben", "re_sunce"],
    mod: {
      aiOrder(player, card, num) {
        if (get.color(card) === "red" && get.name(card) === "sha") {
          return get.order({ name: "sha" }) + 0.15;
        }
      }
    },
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
    locked: false,
    frequent: true,
    async content(event, trigger, player) {
      player.draw();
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
  hunzi: {
    //audioname:['re_sunben'],
    skillAnimation: true,
    animationColor: "wood",
    audio: 2,
    juexingji: true,
    derivation: ["reyingzi", "gzyinghun"],
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.hp <= 1 && !player.storage.hunzi;
    },
    forced: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills(["reyingzi", "gzyinghun"]);
    },
    ai: {
      threaten(player, target) {
        if (target.hp == 1) {
          return 2;
        }
        return 0.5;
      },
      maixie: true,
      effect: {
        target(card, player, target) {
          if (!target.hasFriend()) {
            return;
          }
          if (target.hp === 2 && get.tag(card, "damage") == 1 && !target.isTurnedOver() && _status.currentPhase !== target && get.distance(_status.currentPhase, target, "absolute") <= 3) {
            return [0.5, 1];
          }
          if (target.hp === 1 && get.tag(card, "recover") && !target.isTurnedOver() && _status.currentPhase !== target && get.distance(_status.currentPhase, target, "absolute") <= 3) {
            return [1, -3];
          }
        }
      }
    }
  },
  zhiba: {
    global: "zhiba_global",
    audioname: ["re_sunben"],
    audioname2: {
      pe_jun_sunce: "olzhiba"
    },
    audio: 2,
    zhuSkill: true,
    subSkill: {
      global: {
        enable: "phaseUse",
        prompt() {
          const player = get.player();
          const list = game.filterPlayer((target) => target.hasZhuSkill("zhiba", player) && player.canCompare(target));
          let str = "\u548C" + get.translation(list);
          if (list.length > 1) {
            str += "\u4E2D\u7684\u4E00\u4EBA";
          }
          str += "\u8FDB\u884C\u62FC\u70B9\u3002\u82E5\u4F60\u6CA1\u8D62\uFF0C\u5176\u53EF\u4EE5\u83B7\u5F97\u4E24\u5F20\u62FC\u70B9\u724C\u3002";
          return str;
        },
        filter(event, player) {
          if (player.group != "wu") {
            return false;
          }
          return game.hasPlayer((target) => target.hasZhuSkill("zhiba", player) && player.canCompare(target));
        },
        filterTarget(card, player, target) {
          return target.hasZhuSkill("zhiba", player) && player.canCompare(target);
        },
        log: false,
        prepare(cards, player, targets) {
          targets[0].logSkill("zhiba");
        },
        usable: 1,
        async content(event, trigger, player) {
          const { target } = event;
          if (["hunzi", "rehunzi"].some((skill) => target.storage[skill])) {
            const { bool } = await target.chooseBool("\u662F\u5426\u62D2\u7EDD\u3016\u5236\u9738\u3017\u62FC\u70B9\uFF1F").set("choice", get.attitude(target, player) <= 0).forResult();
            if (bool) {
              game.log(target, "\u62D2\u7EDD\u4E86\u62FC\u70B9");
              target.chat("\u62D2\u7EDD");
              return;
            }
          }
          if (!player.canCompare(target)) {
            return;
          }
          const result = await player.chooseToCompare(target, (card) => {
            if (card.name == "du") {
              return 20;
            }
            const player2 = get.owner(card);
            const target2 = get.event().getParent().target;
            if (player2 != target2 && get.attitude(player2, target2) > 0) {
              return -get.number(card);
            }
            return get.number(card);
          }).set("preserve", "lose").forResult();
          if (result.bool == false) {
            const list = [result.player, result.target].filterInD("d");
            if (!list.length) {
              return;
            }
            const next = target.chooseBool("\u662F\u5426\u83B7\u5F97" + get.translation(list) + "\uFF1F").set("ai", () => get.value(list) > 0);
            if ((await next.forResult()).bool) {
              await target.gain(list, "gain2");
            }
          }
        },
        ai: {
          basic: {
            order: 1
          },
          expose: 0.2,
          result: {
            target(player, target) {
              if (player.countCards("h", "du") && get.attitude(player, target) < 0) {
                return -1;
              }
              if (player.countCards("h") <= player.hp) {
                return 0;
              }
              let maxnum = 0;
              const cards2 = target.getCards("h");
              for (let i2 = 0; i2 < cards2.length; i2++) {
                if (get.number(cards2[i2]) > maxnum) {
                  maxnum = get.number(cards2[i2]);
                }
              }
              if (maxnum > 10) {
                maxnum = 10;
              }
              if (maxnum < 5 && cards2.length > 1) {
                maxnum = 5;
              }
              const cards = player.getCards("h");
              for (let i2 = 0; i2 < cards.length; i2++) {
                if (get.number(cards[i2]) < maxnum) {
                  return 1;
                }
              }
              return 0;
            }
          }
        }
      }
    }
  },
  zhijian: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h", { type: "equip" }) > 0;
    },
    filterCard(card) {
      return get.type(card) == "equip";
    },
    check(card) {
      const player = _status.currentPhase;
      if (player.countCards("he", { subtype: get.subtype(card) }) > 1) {
        return 11 - get.equipValue(card);
      }
      return 6 - get.value(card);
    },
    filterTarget(card, player, target) {
      if (target.isMin()) {
        return false;
      }
      return player != target && target.canEquip(card);
    },
    async content(event, trigger, player) {
      await event.target.equip(event.cards[0]);
      await player.draw();
    },
    discard: false,
    lose: false,
    prepare(cards, player, targets) {
      player.$give(cards, targets[0], false);
    },
    ai: {
      basic: {
        order: 10
      },
      result: {
        target(player, target) {
          const card = ui.selected.cards[0];
          if (card) {
            return get.effect(target, card, target, target);
          }
          return 0;
        }
      },
      threaten: 1.3
    }
  },
  guzheng: {
    audio: 2,
    audioname: ["re_zhangzhang"],
    trigger: { global: "phaseDiscardAfter" },
    filter(event, player) {
      if (event.player != player && event.player.isIn()) {
        return event.player.getHistory("lose", function(evt) {
          return evt.type == "discard" && evt.getParent("phaseDiscard") == event && evt.hs.someInD("d");
        }).length > 0;
      }
      return false;
    },
    checkx(event, player, cards, cards2) {
      if (cards.length > 2 || get.attitude(player, event.player) > 0) {
        return true;
      }
      for (let i2 = 0; i2 < cards2.length; i2++) {
        if (get.value(cards2[i2], event.player, "raw") < 0) {
          return true;
        }
      }
      return false;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const cards = [], cards2 = [];
      const target = trigger.player;
      game.getGlobalHistory("cardMove", function(evt) {
        if (evt.name == "cardsDiscard") {
          if (evt.getParent("phaseDiscard") == trigger) {
            const moves = evt.cards.filterInD("d");
            cards.addArray(moves);
            cards2.removeArray(moves);
          }
        }
        if (evt.name == "lose") {
          if (evt.type != "discard" || evt.position != ui.discardPile || evt.getParent("phaseDiscard") != trigger) {
            return;
          }
          const moves = evt.cards.filterInD("d");
          cards.addArray(moves);
          if (evt.player == target) {
            cards2.addArray(moves);
          } else {
            cards2.removeArray(moves);
          }
        }
      });
      if (!cards2.length) {
        return;
      }
      if (cards.length == 1) {
        event.card = cards[0];
        event.result = await player.chooseBool().set("createDialog", [get.prompt(event.skill, target), '<span class="text center">\u70B9\u51FB\u201C\u786E\u8BA4\u201D\u4EE5\u4EE4\u5176\u6536\u56DE\u6B64\u724C</span>', cards]).set("choice", lib.skill.guzheng.checkx(trigger, player, cards, cards2)).set("ai", function() {
          return _status.event.choice;
        }).setHiddenSkill(event.skill).forResult();
        event.result.cost_data = {
          action: "single",
          cards
        };
      } else {
        event.result = await player.chooseButton(2, [get.prompt(event.skill, target), '<span class="text center">\u88AB\u9009\u62E9\u7684\u724C\u5C06\u6210\u4E3A\u5BF9\u65B9\u6536\u56DE\u7684\u724C</span>', cards, [["\u83B7\u5F97\u5269\u4F59\u7684\u724C", "\u653E\u5F03\u5269\u4F59\u7684\u724C"], "tdnodes"]]).set("filterButton", function(button) {
          const type = typeof button.link;
          if (ui.selected.buttons.length && type == typeof ui.selected.buttons[0].link) {
            return false;
          }
          return type == "string" || _status.event.allowed.includes(button.link);
        }).set("allowed", cards2).set("check", lib.skill.guzheng.checkx(trigger, player, cards, cards2)).set("ai", function(button) {
          if (typeof button.link == "string") {
            return button.link == "\u83B7\u5F97\u5269\u4F59\u7684\u724C" ? 1 : 0;
          }
          if (_status.event.check) {
            return 20 - get.value(button.link, _status.event.getTrigger().player);
          }
          return 0;
        }).setHiddenSkill(event.skill).forResult();
        event.result.cost_data = {
          action: "multiple",
          cards: event.result.links
        };
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      const action = event.cost_data.action;
      const cards = event.cost_data.cards;
      if (action != "multiple") {
        const gain = target.gain(cards[0], "gain2");
        gain.giver = player;
        await gain;
      } else {
        if (typeof cards[0] != "string") {
          cards.reverse();
        }
        const [, card] = cards;
        const gain = target.gain(card, "gain2");
        gain.giver = player;
        await gain;
        if (cards[0] != "\u83B7\u5F97\u5269\u4F59\u7684\u724C") {
          return;
        }
      }
      cards.length = 0;
      game.getGlobalHistory("cardMove", function(evt) {
        if (evt.name == "cardsDiscard") {
          if (evt.getParent("phaseDiscard") == trigger) {
            const moves = evt.cards.filterInD("d");
            cards.addArray(moves);
          }
        }
        if (evt.name == "lose") {
          if (evt.type != "discard" || evt.position != ui.discardPile || evt.getParent("phaseDiscard") != trigger) {
            return;
          }
          const moves = evt.cards.filterInD("d");
          cards.addArray(moves);
        }
      });
      if (cards.length > 0) {
        await player.gain(cards, "gain2");
      }
    },
    ai: {
      threaten: 1.3,
      expose: 0.2
    }
  },
  beige: {
    audio: 2,
    audioname: ["re_caiwenji", "ol_caiwenji"],
    trigger: { global: "damageEnd" },
    filter(event, player) {
      return event.card && event.card.name == "sha" && event.source && event.player.isIn() && player.countCards("he");
    },
    checkx(event, player) {
      const att1 = get.attitude(player, event.player);
      const att2 = get.attitude(player, event.source);
      return att1 > 0 && att2 <= 0;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const next = player.chooseToDiscard("he", get.prompt2(event.skill, trigger.player));
      const check = lib.skill.beige.checkx(trigger, player);
      next.set("ai", function(card) {
        if (_status.event.goon) {
          return 8 - get.value(card);
        }
        return 0;
      });
      next.set("goon", check);
      next.setHiddenSkill(event.skill);
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const result = await trigger.player.judge().forResult();
      switch (result.suit) {
        case "heart":
          await trigger.player.recover();
          break;
        case "diamond":
          await trigger.player.draw(2);
          break;
        case "club":
          await trigger.source.chooseToDiscard("he", 2, true);
          break;
        case "spade":
          await trigger.source.turnOver();
          break;
      }
    },
    ai: {
      expose: 0.3
    }
  },
  duanchang: {
    audio: 2,
    audioname: ["re_caiwenji", "ol_caiwenji"],
    forbid: ["boss"],
    trigger: { player: "die" },
    forced: true,
    forceDie: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event) {
      return event.source && event.source.isIn();
    },
    async content(event, trigger, player) {
      trigger.source.clearSkills();
    },
    logTarget: "source",
    ai: {
      maixie_defend: true,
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
            if (player.hasSkillTag("jueqing", false, target)) {
              return 3;
            }
            return [1, 0, 0, -3 * get.threaten(player)];
          }
        }
      }
    }
  },
  // ---------- 本次分界线喵 ----------
  huashen: {
    audio: "huashen2",
    unique: true,
    init(player) {
      if (!player.storage.huashen) {
        player.storage.huashen = { owned: {}, choosed: [] };
      }
    },
    intro: {
      content(storage, player) {
        let str = "";
        const list = Object.keys(storage.owned);
        if (list.length) {
          str += get.translation(list[0]);
          for (let i2 = 1; i2 < list.length; i2++) {
            str += "\u3001" + get.translation(list[i2]);
          }
        }
        const skill = player.storage.huashen.current2;
        if (skill) {
          str += "<p>\u5F53\u524D\u6280\u80FD\uFF1A" + get.translation(skill);
        }
        return str;
      },
      onunmark(storage, player) {
        _status.characterlist.addArray(Object.keys(storage.owned));
        storage.owned = [];
        const name = player.name ? player.name : player.name1;
        if (name) {
          const sex = get.character(name).sex;
          const group = get.character(name).group;
          if (player.sex !== sex) {
            game.broadcastAll(
              (player2, sex2) => {
                player2.sex = sex2;
              },
              player,
              sex
            );
            game.log(player, "\u5C06\u6027\u522B\u53D8\u4E3A\u4E86", "#y" + get.translation(sex) + "\u6027");
          }
          if (player.group !== group) {
            game.broadcastAll(
              (player2, group2) => {
                player2.group = group2;
                player2.node.name.dataset.nature = get.groupnature(group2);
              },
              player,
              group
            );
            game.log(player, "\u5C06\u52BF\u529B\u53D8\u4E3A\u4E86", "#y" + get.translation(group + 2));
          }
        }
      },
      mark(dialog, content, player) {
        const list = Object.keys(content.owned);
        if (list.length) {
          const skill = player.storage.huashen.current2;
          const character = player.storage.huashen.current;
          if (skill && character) {
            dialog.addSmall([[character], (item, type, position, noclick, node) => lib.skill.rehuashen.$createButton(item, type, position, noclick, node)]);
            dialog.add('<div><div class="skill">\u3010' + get.translation(lib.translate[skill + "_ab"] || get.translation(skill).slice(0, 2)) + "\u3011</div><div>" + get.skillInfoTranslation(skill, player, false) + "</div></div>");
          }
          if (player.isUnderControl(true)) {
            dialog.addSmall([list, (item, type, position, noclick, node) => lib.skill.rehuashen.$createButton(item, type, position, noclick, node)]);
          } else {
            dialog.addText("\u5171\u6709" + get.cnNumber(list.length) + "\u5F20\u201C\u5316\u8EAB\u201D");
          }
        } else {
          return "\u6CA1\u6709\u5316\u8EAB";
        }
      },
      markcount(storage = {}) {
        return Object.keys(storage.owned).length;
      }
    },
    addHuashen(player) {
      if (!player.storage.huashen) {
        return;
      }
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      _status.characterlist.randomSort();
      for (let i2 = 0; i2 < _status.characterlist.length; i2++) {
        let name = _status.characterlist[i2];
        if (name.indexOf("zuoci") != -1 || name.indexOf("key_") == 0 || name.indexOf("sp_key_") == 0 || lib.skill.rehuashen.banned.includes(name) || player.storage.huashen.owned[name]) {
          continue;
        }
        let skills2 = lib.character[name][3].filter((skill) => {
          const categories = get.skillCategoriesOf(skill, player);
          return !categories.some((type) => lib.skill.rehuashen.bannedType.includes(type));
        });
        if (skills2.length) {
          player.storage.huashen.owned[name] = skills2;
          _status.characterlist.remove(name);
          return name;
        }
      }
    },
    addHuashens(player, num) {
      const list = [];
      for (let i2 = 0; i2 < num; i2++) {
        const name = lib.skill.huashen.addHuashen(player);
        if (name) {
          list.push(name);
        }
      }
      if (list.length) {
        player.syncStorage("huashen");
        player.markSkill("huashen");
        game.log(player, "\u83B7\u5F97\u4E86", get.cnNumber(list.length) + "\u5F20", "#g\u5316\u8EAB");
        lib.skill.rehuashen.drawCharacter(player, list);
      }
    },
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "phaseBegin", "phaseEnd"]
    },
    filter(event, player, name) {
      if (event.name != "phase") {
        return true;
      }
      if (name == "phaseBefore") {
        return game.phaseNumber == 0;
      }
      return !get.is.empty(player.storage.huashen.owned);
    },
    log: false,
    async cost(event, trigger, player) {
      const name = event.triggername;
      if (trigger.name != "phase" || name == "phaseBefore" && game.phaseNumber == 0) {
        player.logSkill("huashen");
        lib.skill.huashen.addHuashens(player, 2);
        event.logged = true;
      }
      await Promise.all(event.next);
      const cards = [];
      const skills2 = [];
      for (const i2 in player.storage.huashen.owned) {
        cards.push(i2);
        skills2.addArray(player.storage.huashen.owned[i2]);
      }
      const cond = event.triggername == "phaseBegin" ? "in" : "out";
      skills2.randomSort();
      skills2.sort(function(a, b) {
        return get.skillRank(b, cond) - get.skillRank(a, cond);
      });
      if (player.isUnderControl()) {
        game.swapPlayerAuto(player);
      }
      const switchToAuto = function() {
        _status.imchoosing = false;
        let skill = skills2[0], character;
        for (const i2 in player.storage.huashen.owned) {
          if (player.storage.huashen.owned[i2].includes(skill)) {
            character = i2;
            break;
          }
        }
        if (event.dialog) {
          event.dialog.close();
        }
        if (event.control) {
          event.control.close();
        }
        return Promise.resolve({
          bool: true,
          skill,
          character
        });
      };
      const chooseButton = function(player2, list, forced) {
        const { promise, resolve } = Promise.withResolvers();
        const event2 = _status.event;
        player2 = player2 || event2.player;
        if (!event2._result) {
          event2._result = {};
        }
        const prompt = forced ? "\u5316\u8EAB\uFF1A\u9009\u62E9\u83B7\u5F97\u4E00\u9879\u6280\u80FD" : get.prompt("huashen");
        const dialog = ui.create.dialog(prompt, [list, (item, type, position, noclick, node) => lib.skill.rehuashen.$createButton(item, type, position, noclick, node)]);
        event2.dialog = dialog;
        event2.forceMine = true;
        event2.button = null;
        for (let i2 = 0; i2 < event2.dialog.buttons.length; i2++) {
          event2.dialog.buttons[i2].classList.add("pointerdiv");
          event2.dialog.buttons[i2].classList.add("selectable");
        }
        const buttons = dialog.content.querySelector(".buttons");
        const array = dialog.buttons.filter((item) => !item.classList.contains("nodisplay") && item.style.display !== "none");
        const choosed = player2.storage.huashen.choosed;
        const groups = array.map((i2) => get.character(i2.link).group).unique().sort((a, b) => {
          const getNum = (g) => lib.group.includes(g) ? lib.group.indexOf(g) : lib.group.length;
          return getNum(a) - getNum(b);
        });
        if (choosed.length > 0 || groups.length > 1) {
          event2.dialog.style.bottom = (parseInt(event2.dialog.style.top || "0", 10) + get.is.phoneLayout() ? 230 : 220) + "px";
          event2.dialog.addPagination({
            data: array,
            totalPageCount: groups.length + Math.sign(choosed.length),
            container: dialog.content,
            insertAfter: buttons,
            onPageChange(state) {
              const { pageNumber, data, pageElement } = state;
              const { groups: groups2, choosed: choosed2 } = pageElement;
              data.forEach((item) => {
                item.classList[(() => {
                  const name2 = item.link, goon = choosed2.length > 0;
                  if (goon && pageNumber === 1) {
                    return choosed2.includes(name2);
                  }
                  const group = get.character(name2).group;
                  return groups2.indexOf(group) + (1 + goon) === pageNumber;
                })() ? "remove" : "add"]("nodisplay");
              });
              ui.update();
            },
            pageLimitForCN: ["\u2190", "\u2192"],
            pageNumberForCN: (choosed.length > 0 ? ["\u5E38\u7528"] : []).concat(
              groups.map((i2) => {
                const isChineseChar = (char) => {
                  const regex = /[\u4e00-\u9fff\u3400-\u4dbf\ud840-\ud86f\udc00-\udfff\ud870-\ud87f\udc00-\udfff\ud880-\ud88f\udc00-\udfff\ud890-\ud8af\udc00-\udfff\ud8b0-\ud8bf\udc00-\udfff\ud8c0-\ud8df\udc00-\udfff\ud8e0-\ud8ff\udc00-\udfff\ud900-\ud91f\udc00-\udfff\ud920-\ud93f\udc00-\udfff\ud940-\ud97f\udc00-\udfff\ud980-\ud9bf\udc00-\udfff\ud9c0-\ud9ff\udc00-\udfff]/u;
                  return regex.test(char);
                };
                const str = get.plainText(lib.translate[i2 + "2"] || lib.translate[i2] || "\u65E0");
                return isChineseChar(str.slice(0, 1)) ? str.slice(0, 1) : str;
              })
            ),
            changePageEvent: "click",
            pageElement: {
              groups,
              choosed
            }
          });
        }
        event2.dialog.open();
        event2.custom.replace.button = function(button) {
          var _a;
          const paginationInstance = (_a = event2.dialog.paginationMap) == null ? void 0 : _a.get(event2.dialog.content.querySelector(".buttons"));
          if (!event2.dialog.contains(button.parentNode)) {
            return;
          }
          if (event2.control) {
            event2.control.style.opacity = 1;
          }
          if (button.classList.contains("selectedx")) {
            if (paginationInstance == null ? void 0 : paginationInstance.state) {
              paginationInstance.state.pageRefuseChanged = false;
            }
            event2.button = null;
            button.classList.remove("selectedx");
            if (event2.control) {
              event2.control.replacex(["cancel2"]);
            }
          } else {
            if (paginationInstance == null ? void 0 : paginationInstance.state) {
              paginationInstance.state.pageRefuseChanged = true;
            }
            if (event2.button) {
              event2.button.classList.remove("selectedx");
            }
            button.classList.add("selectedx");
            event2.button = button;
            if (event2.control && button.link) {
              event2.control.replacex(player2.storage.huashen.owned[button.link]);
            }
          }
          game.check();
        };
        event2.custom.replace.window = function() {
          var _a;
          const paginationInstance = (_a = event2.dialog.paginationMap) == null ? void 0 : _a.get(event2.dialog.content.querySelector(".buttons"));
          if (paginationInstance == null ? void 0 : paginationInstance.state) {
            paginationInstance.state.pageRefuseChanged = false;
          }
          if (event2.button) {
            event2.button.classList.remove("selectedx");
            event2.button = null;
          }
          if (event2.control) {
            event2.control.replacex(["cancel2"]);
          }
        };
        event2.switchToAuto = function() {
          const cards2 = [];
          const skills3 = [];
          for (const i2 in player2.storage.huashen.owned) {
            cards2.push(i2);
            skills3.addArray(player2.storage.huashen.owned[i2]);
          }
          const cond2 = event2.triggername == "phaseBegin" ? "in" : "out";
          skills3.randomSort();
          skills3.sort(function(a, b) {
            return get.skillRank(b, cond2) - get.skillRank(a, cond2);
          });
          _status.imchoosing = false;
          let skill = skills3[0], character;
          for (const i2 in player2.storage.huashen.owned) {
            if (player2.storage.huashen.owned[i2].includes(skill)) {
              character = i2;
              break;
            }
          }
          resolve({
            bool: true,
            skill,
            character
          });
          if (event2.dialog) {
            event2.dialog.close();
          }
          if (event2.control) {
            event2.control.close();
          }
        };
        const controls = [];
        event2.control = ui.create.control();
        event2.control.replacex = function() {
          const args = Array.from(arguments)[0];
          if (args.includes("cancel2") && forced) {
            args.remove("cancel2");
            this.style.opacity = "";
          }
          args.push(function(link) {
            const result2 = event2._result;
            if (link == "cancel2") {
              result2.bool = false;
            } else {
              if (!event2.button) {
                return;
              }
              result2.bool = true;
              result2.skill = link;
              result2.character = event2.button.link;
            }
            event2.dialog.close();
            event2.control.close();
            game.resume();
            _status.imchoosing = false;
            resolve(result2);
          });
          return this.replace.apply(this, args);
        };
        if (!forced) {
          controls.push("cancel2");
          event2.control.style.opacity = 1;
        }
        event2.control.replacex(controls);
        game.pause();
        game.countChoose();
        return promise;
      };
      let next;
      if (event.isMine()) {
        next = chooseButton(player, cards, event.logged);
      } else if (event.isOnline()) {
        const { promise, resolve } = Promise.withResolvers();
        event.player.send(chooseButton, event.player, cards, event.logged);
        event.player.wait(async (result2) => {
          if (result2 == "ai") {
            result2 = await switchToAuto();
          }
          resolve(result2);
        });
        game.pause();
        next = promise;
      } else {
        next = switchToAuto();
      }
      const result = await next;
      game.resume();
      result.logged = event.logged;
      event.result = {
        bool: result.bool,
        cost_data: result
      };
    },
    async content(event, trigger, player) {
      const map = event.cost_data;
      if (!map.logged) {
        player.logSkill("huashen");
      }
      const skill = map.skill, character = map.character;
      player.storage.huashen.choosed.add(character);
      if (character != player.storage.huashen.current) {
        const old = player.storage.huashen.current;
        player.storage.huashen.current = character;
        player.markSkill("huashen");
        game.broadcastAll(
          function(player2, character2, old2) {
            player2.tempname.remove(old2);
            player2.tempname.add(character2);
            player2.sex = lib.character[character2].sex;
          },
          player,
          character,
          old
        );
        get.character().group;
        game.log(player, "\u5C06\u6027\u522B\u53D8\u4E3A\u4E86", "#y" + get.translation(get.character(character).sex) + "\u6027");
        await player.changeGroup(get.character(character).group);
      }
      player.storage.huashen.current2 = skill;
      if (!player.additionalSkills.huashen || !player.additionalSkills.huashen.includes(skill)) {
        player.flashAvatar("huashen", character);
        player.syncStorage("huashen");
        player.updateMarks("huashen");
        await player.addAdditionalSkills("huashen", skill);
      }
    }
  },
  huashen2: { audio: 2 },
  xinsheng: {
    audio: 2,
    unique: true,
    trigger: { player: "damageEnd" },
    frequent: true,
    getIndex: (event) => event.num,
    filter(event) {
      return event.num;
    },
    async content(event, trigger, player) {
      lib.skill.huashen.addHuashens(player, 1);
    },
    ai: { combo: "huashen" }
  },
  huoshou: {
    audio: "huoshou1",
    audioname: ["re_menghuo"],
    locked: true,
    group: ["huoshou1", "huoshou2"],
    preHidden: ["huoshou1", "huoshou2"],
    ai: {
      halfneg: true,
      effect: {
        target(card, player, target) {
          if (card.name == "nanman") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  huoshou1: {
    audio: 2,
    audioname: ["re_menghuo"],
    trigger: { target: "useCardToBefore" },
    forced: true,
    priority: 15,
    sourceSkill: "huoshou",
    filter(event, player) {
      return event.card.name == "nanman";
    },
    async content(event, trigger, player) {
      trigger.cancel();
    }
  },
  huoshou2: {
    audio: "huoshou1",
    audioname: ["re_menghuo"],
    trigger: { global: "useCard" },
    forced: true,
    sourceSkill: "huoshou",
    filter(event, player) {
      return event.card && event.card.name == "nanman" && event.player != player;
    },
    async content(event, trigger, player) {
      trigger.customArgs.default.customSource = player;
    }
  },
  zaiqixx: {
    audio: "zaiqi",
    inherit: "zaiqi"
  },
  zaiqi: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return !event.numFixed && player.isDamaged();
    },
    check(event, player) {
      if (player.getDamagedHp() < 2) {
        return false;
      } else if (player.getDamagedHp() == 2) {
        return player.countCards("h") >= 2;
      }
      return true;
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      let cards = get.cards(player.getDamagedHp() + (event.name == "zaiqi" ? 0 : 1), true);
      cards = (await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3016${get.translation(event.name)}\u3017`, true).set("delay_time", Math.min(4, cards.length)).forResult()).cards;
      let num = 0;
      for (let i2 = 0; i2 < cards.length; i2++) {
        if (get.suit(cards[i2]) == "heart") {
          num++;
          cards.splice(i2--, 1);
        }
      }
      if (num) {
        await player.recover(num);
      }
      if (cards.length) {
        await player.gain(cards, "gain2");
      }
    },
    ai: {
      threaten(player, target) {
        if (target.hp == 1) {
          return 2;
        }
        if (target.hp == 2) {
          return 1.5;
        }
        return 1;
      }
    }
  },
  juxiang: {
    //unique:true,
    locked: true,
    audio: "juxiang1",
    audioname: ["re_zhurong", "ol_zhurong"],
    group: ["juxiang1", "juxiang2"],
    preHidden: ["juxiang1", "juxiang2"],
    ai: {
      effect: {
        target(card) {
          if (card.name == "nanman") {
            return [0, 1, 0, 0];
          }
        }
      }
    }
  },
  juxiang1: {
    audio: 2,
    audioname: ["re_zhurong", "ol_zhurong"],
    trigger: { target: "useCardToBefore" },
    forced: true,
    priority: 15,
    sourceSkill: "juxiang",
    filter(event, player) {
      return event.card.name == "nanman";
    },
    async content(event, trigger, player) {
      trigger.cancel();
    }
  },
  juxiang2: {
    audio: "juxiang1",
    audioname: ["re_zhurong", "ol_zhurong"],
    trigger: { global: "useCardAfter" },
    forced: true,
    sourceSkill: "juxiang",
    filter(event, player) {
      return event.card.name == "nanman" && event.player != player && event.cards.someInD();
    },
    async content(event, trigger, player) {
      await player.gain(trigger.cards.filterInD(), "gain2");
    }
  },
  lieren: {
    audio: 2,
    audioname: ["boss_lvbu3", "ol_zhurong"],
    trigger: { source: "damageSource" },
    filter(event, player) {
      if (event._notrigger.includes(event.player)) {
        return false;
      }
      return event.card && event.card.name == "sha" && event.getParent().name == "sha" && event.player.isIn() && player.canCompare(event.player);
    },
    check(event, player) {
      return get.attitude(player, event.player) < 0 && player.countCards("h") > 1;
    },
    //priority:5,
    async content(event, trigger, player) {
      const result = await player.chooseToCompare(trigger.player).forResult();
      if (result.bool && trigger.player.countGainableCards(player, "he")) {
        await player.gainPlayerCard(trigger.player, true, "he");
      }
    }
  },
  xingshang: {
    audio: 2,
    audioname2: { caoying: "lingren_xingshang" },
    trigger: { global: "die" },
    frequent: true,
    preHidden: true,
    filter(event) {
      return event.player.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      event.togain = trigger.player.getCards("he");
      await player.gain(event.togain, trigger.player, "giveAuto", "bySelf");
    }
  },
  fangzhu: {
    audio: 2,
    audioname2: { new_simayi: "fangzhu_new_simayi", sxrm_caocao: "fangzhu_sxrm_caocao", tw_sxrm_caocao: "fangzhu_sxrm_caocao" },
    trigger: { player: "damageEnd" },
    preHidden: true,
    async cost(event, trigger, player) {
      const draw = player.getDamagedHp();
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7FFB\u9762" + (draw > 0 ? "\u5E76\u6478" + get.cnNumber(draw) + "\u5F20\u724C" : ""), function(card, player2, target) {
        return player2 != target;
      }).setHiddenSkill(event.skill).set("ai", (target) => {
        if (target.hasSkillTag("noturn")) {
          return 0;
        }
        const player2 = _status.event.player;
        const current = _status.currentPhase;
        const dis = current ? get.distance(current, target, "absolute") : 1;
        const draw2 = player2.getDamagedHp();
        const att = get.attitude(player2, target);
        if (att == 0) {
          return target.hasJudge("lebu") ? Math.random() / 3 : Math.sqrt(get.threaten(target)) / 5 + Math.random() / 2;
        }
        if (att > 0) {
          if (target.isTurnedOver()) {
            return att + draw2;
          }
          if (draw2 < 4) {
            return -1;
          }
          if (current && target.getSeatNum() > current.getSeatNum()) {
            return att + draw2 / 3;
          }
          return 10 * Math.sqrt(Math.max(0.01, get.threaten(target))) / (3.5 - draw2) + dis / (2 * game.countPlayer());
        } else {
          if (target.isTurnedOver()) {
            return att - draw2;
          }
          if (draw2 >= 5) {
            return -1;
          }
          if (current && target.getSeatNum() <= current.getSeatNum()) {
            return -att + draw2 / 3;
          }
          return (4.25 - draw2) * 10 * Math.sqrt(Math.max(0.01, get.threaten(target))) + 2 * game.countPlayer() / dis;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const draw = player.getDamagedHp();
      if (draw > 0) {
        await event.targets[0].draw(draw);
      }
      await event.targets[0].turnOver();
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
            const players = game.filterPlayer();
            for (let i2 = 0; i2 < players.length; i2++) {
              if (get.attitude(target, players[i2]) < 0 && !players[i2].isTurnedOver()) {
                hastarget = true;
              }
              if (get.attitude(target, players[i2]) > 0 && players[i2].isTurnedOver()) {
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
  fangzhu_new_simayi: { audio: 1 },
  songwei: {
    group: "songwei2",
    audioname: ["re_caopi"],
    audio: "songwei2",
    zhuSkill: true
  },
  songwei2: {
    audio: 2,
    audioname: ["re_caopi"],
    audioname2: {
      pe_jun_caopi: "sbsongwei"
    },
    forceaudio: true,
    trigger: { global: "judgeEnd" },
    sourceSkill: "songwei",
    filter(event, player) {
      if (event.player == player || event.player.group != "wei") {
        return false;
      }
      if (event.result.color != "black") {
        return false;
      }
      return player.hasZhuSkill("songwei", event.player);
    },
    async cost(event, trigger, player) {
      event.result = await trigger.player.chooseBool("\u662F\u5426\u53D1\u52A8\u3010\u9882\u5A01\u3011\uFF0C\u4EE4" + get.translation(player) + "\u6478\u4E00\u5F20\u724C\uFF1F").set("choice", get.attitude(trigger.player, player) > 0).forResult();
    },
    async content(event, trigger, player) {
      trigger.player.line(player, "green");
      player.draw();
    }
  },
  jiezi: {
    trigger: { global: ["phaseDrawSkipped", "phaseDrawCancelled"] },
    audio: 2,
    forced: true,
    filter(event, player) {
      return event.player != player;
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  gzduanliang: {
    audio: "duanliang1",
    audioname: ["re_xuhuang"],
    group: ["duanliang1", "duanliang2"],
    ai: {
      threaten: 1.2
    }
  },
  duanliang: {
    audio: "duanliang1",
    audioname: ["re_xuhuang"],
    group: ["duanliang1", "duanliang3"],
    ai: {
      threaten: 1.2
    }
  },
  duanliang1: {
    audio: 2,
    audioname: ["re_xuhuang"],
    enable: "chooseToUse",
    sourceSkill: "duanliang",
    filterCard(card) {
      if (get.type(card) != "basic" && get.type(card) != "equip") {
        return false;
      }
      return get.color(card) == "black";
    },
    filter(event, player) {
      return player.countCards("hes", { type: ["basic", "equip"], color: "black" });
    },
    position: "hes",
    viewAs: { name: "bingliang" },
    prompt: "\u5C06\u4E00\u9ED1\u8272\u7684\u57FA\u672C\u724C\u6216\u88C5\u5907\u724C\u5F53\u5175\u7CAE\u5BF8\u65AD\u4F7F\u7528",
    check(card) {
      return 6 - get.value(card);
    },
    ai: {
      order: 9
    }
  },
  duanliang2: {
    mod: {
      targetInRange(card, player, target) {
        if (card.name == "bingliang") {
          if (get.distance(player, target) <= 2) {
            return true;
          }
        }
      }
    }
  },
  duanliang3: {
    mod: {
      targetInRange(card, player, target) {
        if (card.name == "bingliang") {
          if (target.countCards("h") >= player.countCards("h")) {
            return true;
          }
        }
      }
    }
  },
  haoshi: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed;
    },
    preHidden: true,
    check(event, player) {
      return player.countCards("h") + 2 + event.num <= 5 || game.hasPlayer(function(target) {
        return player !== target && !game.hasPlayer(function(current) {
          return current !== player && current !== target && current.countCards("h") < target.countCards("h");
        }) && get.attitude(player, target) > 0;
      });
    },
    async content(event, trigger, player) {
      trigger.num += 2;
      player.addSkill("haoshi2");
    },
    ai: {
      threaten: 2,
      noh: true,
      skillTagFilter(player, tag) {
        if (tag == "noh") {
          if (player.countCards("h") != 2) {
            return false;
          }
        }
      }
    }
  },
  haoshi2: {
    trigger: { player: "phaseDrawEnd" },
    forced: true,
    popup: false,
    audio: false,
    sourceSkill: "haoshi",
    async content(event, trigger, player) {
      player.removeSkill("haoshi2");
      if (player.countCards("h") <= 5) {
        return;
      }
      const result = await player.chooseCardTarget({
        selectCard: Math.floor(player.countCards("h") / 2),
        filterTarget(card, player2, target) {
          return target.isMinHandcard();
        },
        prompt: "\u5C06\u4E00\u534A\u7684\u624B\u724C\u4EA4\u7ED9\u573A\u4E0A\u624B\u724C\u6570\u6700\u5C11\u7684\u4E00\u540D\u89D2\u8272",
        forced: true,
        ai2(target) {
          return get.attitude(_status.event.player, target);
        }
      }).forResult();
      if (result.targets && result.targets[0]) {
        await player.give(result.cards, result.targets[0]);
      }
    }
  },
  dimeng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filterCard() {
      const targets = ui.selected.targets;
      if (targets.length == 2) {
        if (Math.abs(targets[0].countCards("h") - targets[1].countCards("h")) <= ui.selected.cards.length) {
          return false;
        }
      }
      return true;
    },
    selectCard: [0, Infinity],
    selectTarget: 2,
    complexCard: true,
    complexTarget: true,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      const targets = ui.selected.targets;
      if (!(targets == null ? void 0 : targets.length)) {
        return true;
      } else if (targets.concat([target]).every((target2) => !target2.countCards("h"))) {
        return false;
      }
      return Math.abs(targets[0].countCards("h") - target.countCards("h")) == ui.selected.cards.length;
    },
    /*filterOk() {
    	if (targets.length != 2) {
    		return false;
    	}
    	return Math.abs(targets[0].countCards("h") - targets[1].countCards("h")) == ui.selected.cards.length;
    },*/
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      event.targets[0].swapHandcards(event.targets[1]);
    },
    check(card) {
      const list = [], player = _status.event.player;
      const num = player.countCards("he");
      const players = game.filterPlayer();
      let count;
      for (let i2 = 0; i2 < players.length; i2++) {
        if (players[i2] != player && get.attitude(player, players[i2]) > 3) {
          list.push(players[i2]);
        }
      }
      list.sort(function(a, b) {
        return a.countCards("h") - b.countCards("h");
      });
      if (list.length == 0) {
        return -1;
      }
      const from = list[0];
      list.length = 0;
      for (let i2 = 0; i2 < players.length; i2++) {
        if (players[i2] != player && get.attitude(player, players[i2]) < 1) {
          list.push(players[i2]);
        }
      }
      if (list.length == 0) {
        return -1;
      }
      list.sort(function(a, b) {
        return b.countCards("h") - a.countCards("h");
      });
      if (from.countCards("h") >= list[0].countCards("h")) {
        return -1;
      }
      for (let i2 = 0; i2 < list.length && from.countCards("h") < list[i2].countCards("h"); i2++) {
        if (list[i2].countCards("h") - from.countCards("h") <= num) {
          count = list[i2].countCards("h") - from.countCards("h");
          break;
        }
      }
      if (count < 2 && from.countCards("h") >= 2) {
        return -1;
      }
      if (ui.selected.cards.length < count) {
        return 11 - get.value(card);
      }
      return -1;
    },
    ai: {
      order: 6,
      threaten: 3,
      expose: 0.9,
      result: {
        target(player, target) {
          const list = [];
          const num = player.countCards("he");
          const players = game.filterPlayer();
          if (ui.selected.targets.length == 0) {
            for (let i2 = 0; i2 < players.length; i2++) {
              if (players[i2] != player && get.attitude(player, players[i2]) > 3) {
                list.push(players[i2]);
              }
            }
            list.sort(function(a, b) {
              return a.countCards("h") - b.countCards("h");
            });
            if (target == list[0]) {
              return get.attitude(player, target);
            }
            return -get.attitude(player, target);
          } else {
            const from = ui.selected.targets[0];
            for (let i2 = 0; i2 < players.length; i2++) {
              if (players[i2] != player && get.attitude(player, players[i2]) < 1) {
                list.push(players[i2]);
              }
            }
            list.sort(function(a, b) {
              return b.countCards("h") - a.countCards("h");
            });
            if (from.countCards("h") >= list[0].countCards("h")) {
              return -get.attitude(player, target);
            }
            for (let i2 = 0; i2 < list.length && from.countCards("h") < list[i2].countCards("h"); i2++) {
              if (list[i2].countCards("h") - from.countCards("h") <= num) {
                const count = list[i2].countCards("h") - from.countCards("h");
                if (count < 2 && from.countCards("h") >= 2) {
                  return -get.attitude(player, target);
                }
                if (target == list[i2]) {
                  return get.attitude(player, target);
                }
                return -get.attitude(player, target);
              }
            }
          }
        }
      }
    }
  },
  yinghun: {
    audio: 2,
    audioname: ["re_sunjian", "sunce", "re_sunben", "re_sunce", "ol_sunjian"],
    audioname2: {
      re_sunyi: "gzyinghun_re_sunyi",
      boss_sunce: "yinghun_sunce"
    },
    mod: {
      aiOrder(player, card, num) {
        if (num > 0 && _status.event && _status.event.type == "phase" && get.tag(card, "recover")) {
          if (player.needsToDiscard()) {
            return num / 3;
          }
          return 0;
        }
      }
    },
    locked: false,
    trigger: { player: "phaseZhunbeiBegin" },
    preHidden: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return player2 != target;
      }).set("ai", function(target) {
        const player2 = _status.event.player;
        if (player2.getDamagedHp() == 1 && target.countCards("he") == 0) {
          return 0;
        }
        if (get.attitude(_status.event.player, target) > 0) {
          return 10 + get.attitude(_status.event.player, target);
        }
        if (player2.getDamagedHp() == 1) {
          return -1;
        }
        return 1;
      }).setHiddenSkill(event.name.slice(0, -5)).forResult();
    },
    async content(event, trigger, player) {
      const num = player.getDamagedHp();
      const [target] = event.targets;
      let directcontrol = num == 1;
      if (!directcontrol) {
        const str1 = "\u6478" + get.cnNumber(num, true) + "\u5F03\u4E00";
        const str2 = "\u6478\u4E00\u5F03" + get.cnNumber(num, true);
        directcontrol = str1 == (await player.chooseControl(str1, str2, function(event2, player2) {
          if (player2.isHealthy()) {
            return 1 - _status.event.choice;
          }
          return _status.event.choice;
        }).set("choice", get.attitude(player, target) > 0 ? 0 : 1).forResult()).control;
      }
      if (directcontrol) {
        if (num > 0) {
          await target.draw(num);
        }
        await target.chooseToDiscard(true, "he");
      } else {
        await target.draw();
        if (num > 0) {
          await target.chooseToDiscard(num, true, "he", "allowChooseAll");
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && get.itemtype(player) === "player" && target.hp > (player.hasSkillTag("damageBonus", true, {
            target,
            card
          }) ? 2 : 1)) {
            return [1, 0.5];
          }
        }
      },
      threaten(player, target) {
        return Math.max(0.5, target.getDamagedHp() / 2);
      },
      maixie: true
    }
  },
  gzyinghun: {
    audio: "yinghun",
    audioname: ["re_sunjian", "sunce", "re_sunben", "re_sunce", "ol_sunjian", "sb_sunce"],
    audioname2: {
      re_sunyi: "gzyinghun_re_sunyi"
    },
    mod: {
      aiOrder(player, card, num) {
        if (num > 0 && _status.event && _status.event.type == "phase" && get.tag(card, "recover")) {
          if (player.needsToDiscard()) {
            return num / 3;
          }
          return 0;
        }
      }
    },
    locked: false,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.getDamagedHp() > 0;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return player2 != target;
      }).set("ai", function(target) {
        const player2 = _status.event.player;
        if (player2.getDamagedHp() == 1 && target.countCards("he") == 0) {
          return 0;
        }
        if (get.attitude(_status.event.player, target) > 0) {
          return 10 + get.attitude(_status.event.player, target);
        }
        if (player2.getDamagedHp() == 1) {
          return -1;
        }
        return 1;
      }).setHiddenSkill(event.name.slice(0, -5)).forResult();
    },
    async content(event, trigger, player) {
      const num = player.getDamagedHp();
      const [target] = event.targets;
      let directcontrol = num == 1;
      if (!directcontrol) {
        const str1 = "\u6478" + get.cnNumber(num, true) + "\u5F03\u4E00";
        const str2 = "\u6478\u4E00\u5F03" + get.cnNumber(num, true);
        directcontrol = str1 == (await player.chooseControl(str1, str2, function(event2, player2) {
          return _status.event.choice;
        }).set("choice", get.attitude(player, target) > 0 ? str1 : str2).forResult()).control;
      }
      if (directcontrol) {
        await target.draw(num);
        await target.chooseToDiscard(true, "he");
      } else {
        await target.draw();
        await target.chooseToDiscard(num, true, "he");
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && get.itemtype(player) === "player" && target.hp > (player.hasSkillTag("damageBonus", true, {
            target,
            card
          }) ? 2 : 1)) {
            return [1, 0.5];
          }
        }
      },
      threaten(player, target) {
        return Math.max(0.5, target.getDamagedHp() / 2);
      },
      maixie: true
    }
  },
  yinghun_ol_sunjian: { audio: 2 },
  jiuchi: {
    audio: 2,
    audioname: ["re_dongzhuo"],
    enable: "chooseToUse",
    filterCard(card) {
      return get.suit(card) == "spade";
    },
    viewAs: { name: "jiu" },
    viewAsFilter(player) {
      if (!player.countCards("hs", { suit: "spade" })) {
        return false;
      }
      return true;
    },
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u6843\u624B\u724C\u5F53\u9152\u4F7F\u7528",
    check(card) {
      if (_status.event.type == "dying") {
        return 1 / Math.max(0.1, get.value(card));
      }
      return 4 - get.value(card);
    },
    ai: {
      threaten: 1.5
    }
  },
  roulin: {
    audio: 2,
    audioname: ["re_dongzhuo", "ol_dongzhuo"],
    trigger: { player: "useCardToPlayered", target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      if (player == event.player) {
        return event.target.hasSex("female");
      }
      return event.player.hasSex("female");
    },
    check(event, player) {
      return player == event.player;
    },
    async content(event, trigger, player) {
      const id = (player == trigger.player ? trigger.target : player).playerid;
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
      halfneg: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "directHit_ai") {
          return;
        }
        if (arg.card.name != "sha" || !arg.target.hasSex("female") || arg.target.countCards("h", "shan") > 1) {
          return false;
        }
      }
    }
  },
  benghuai: {
    audio: 2,
    audioname: ["re_dongzhuo", "ol_dongzhuo"],
    audioname2: {
      zhugedan: "benghuai_zhugedan",
      re_zhugedan: "benghuai_re_zhugedan"
    },
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    check() {
      return false;
    },
    filter(event, player) {
      return !player.isMinHp();
    },
    async content(event, trigger, player) {
      const { control } = await player.chooseControl("baonue_hp", "baonue_maxHp", function(event2, player2) {
        if (player2.hp == player2.maxHp) {
          return "baonue_hp";
        }
        if (player2.hp < player2.maxHp - 1 || player2.hp <= 2) {
          return "baonue_maxHp";
        }
        return "baonue_hp";
      }).set("prompt", "\u5D29\u574F\uFF1A\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650").forResult();
      if (control == "baonue_hp") {
        await player.loseHp();
      } else {
        await player.loseMaxHp(true);
      }
    },
    ai: {
      threaten: 0.5,
      neg: true
    }
  },
  baonue: {
    group: "baonue2",
    audioname: ["re_dongzhuo"],
    audio: "baonue2",
    zhuSkill: true
  },
  baonue2: {
    audio: 2,
    audioname: ["re_dongzhuo"],
    //forceaudio:true,
    trigger: { global: "damageSource" },
    sourceSkill: "baonue",
    filter(event, player) {
      if (player == event.source || !event.source || event.source.group != "qun") {
        return false;
      }
      return player.hasZhuSkill("baonue", event.source);
    },
    async cost(event, trigger, player) {
      event.result = await trigger.source.chooseBool("\u662F\u5426\u5BF9" + get.translation(player) + "\u53D1\u52A8\u3010\u66B4\u8650\u3011\uFF1F").set("choice", get.attitude(trigger.source, player) > 0).forResult();
    },
    async content(event, trigger, player) {
      trigger.source.line(player, "green");
      const next = trigger.source.judge(function(card) {
        if (get.suit(card) == "spade") {
          return 4;
        }
        return 0;
      });
      next.judge2 = function(result2) {
        return result2.bool ? true : false;
      };
      const result = await next.forResult();
      if (result.suit == "spade") {
        await player.recover();
      }
    }
  },
  luanwu: {
    audio: 2,
    audioname: ["re_jiaxu"],
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => player != current);
    },
    limited: true,
    skillAnimation: "epic",
    animationColor: "thunder",
    filterTarget: lib.filter.notMe,
    selectTarget: -1,
    multiline: true,
    async contentBefore(event, trigger, player) {
      player.awakenSkill(event.skill);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await target.chooseToUse(
        "\u4E71\u6B66\uFF1A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u5931\u53BB1\u70B9\u4F53\u529B",
        function(card) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        function(card, player2, target2) {
          if (player2 == target2) {
            return false;
          }
          var dist = get.distance(player2, target2);
          if (dist > 1) {
            if (game.hasPlayer(function(current) {
              return current != player2 && get.distance(player2, current) < dist;
            })) {
              return false;
            }
          }
          return lib.filter.filterTarget.apply(this, arguments);
        }
      ).set("ai2", function() {
        return get.effect_use.apply(this, arguments) - get.event().effect;
      }).set("effect", get.effect(target, { name: "losehp" }, target, target)).set("addCount", false).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        await target.loseHp();
      }
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          if (lib.config.mode == "identity" && game.zhu.isZhu && player.identity == "fan") {
            if (game.zhu.hp == 1 && game.zhu.countCards("h") <= 2) {
              return 1;
            }
          }
          const players = game.filterPlayer();
          let num = 0;
          for (let i2 = 0; i2 < players.length; i2++) {
            let att = get.attitude(player, players[i2]);
            if (att > 0) {
              att = 1;
            }
            if (att < 0) {
              att = -1;
            }
            if (players[i2] != player && players[i2].hp <= 3) {
              const hs = players[i2].countCards("hs");
              if (hs === 0) {
                num += att / players[i2].hp;
              } else if (hs === 1) {
                num += att / 2 / players[i2].hp;
              } else if (hs === 2) {
                num += att / 4 / players[i2].hp;
              }
            }
            if (players[i2].hp == 1) {
              num += att * 1.5;
            }
          }
          if (player.hp == 1) {
            return -num;
          }
          if (player.hp == 2) {
            return -game.players.length / 4 - num;
          }
          return -game.players.length / 3 - num;
        }
      }
    }
  },
  wansha: {
    locked: true,
    audio: 2,
    audioname: ["re_jiaxu", "boss_lvbu3", "new_simayi"],
    audioname2: { shen_simayi: "jilue_wansha" },
    global: "wansha2",
    trigger: { global: "dying" },
    priority: 15,
    forced: true,
    preHidden: true,
    filter(event, player, name) {
      return _status.currentPhase == player && event.player != player;
    },
    async content() {
    }
  },
  wansha2: {
    mod: {
      cardSavable(card, player) {
        var _a;
        if (card.name == "tao" && ((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) && _status.currentPhase.hasSkill("wansha") && _status.currentPhase != player) {
          if (!player.isDying()) {
            return false;
          }
        }
      },
      cardEnabled(card, player) {
        var _a;
        if (card.name == "tao" && ((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) && _status.currentPhase.hasSkill("wansha") && _status.currentPhase != player) {
          if (!player.isDying()) {
            return false;
          }
        }
      }
    }
  },
  weimu: {
    trigger: { global: "useCard1" },
    audio: 2,
    audioname2: {
      wangyuanji: "qc_weimu",
      boss_chujiangwang: "boss_chujiangwang_weimu"
    },
    forced: true,
    firstDo: true,
    filter(event, player) {
      if (event.player == player) {
        return false;
      }
      if (get.color(event.card) != "black" || get.type(event.card) != "trick") {
        return false;
      }
      var info = lib.card[event.card.name];
      return info && info.selectTarget && info.selectTarget == -1 && !info.toself;
    },
    async content(event, trigger, player) {
    },
    mod: {
      targetEnabled(card) {
        if ((get.type(card) == "trick" || get.type(card) == "delay") && get.color(card) == "black") {
          return false;
        }
      }
    }
  },
  huoji: {
    audio: 2,
    enable: "chooseToUse",
    filterCard(card) {
      return get.color(card) == "red";
    },
    viewAs: { name: "huogong" },
    viewAsFilter(player) {
      if (!player.countCards("hs", { color: "red" })) {
        return false;
      }
    },
    position: "hs",
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u706B\u653B\u4F7F\u7528",
    check(card) {
      const player = get.player();
      if (player.countCards("h") > player.hp) {
        return 6 - get.value(card);
      }
      return 3 - get.value(card);
    },
    ai: {
      fireAttack: true
    }
  },
  bazhen: {
    audio: 2,
    audioname: ["re_sp_zhugeliang", "ol_sp_zhugeliang", "ol_pangtong"],
    group: "bazhen_bagua",
    locked: true,
    init(player, skill) {
      player.addExtraEquip(skill, "bagua", true, (player2) => player2.hasEmptySlot(2) && lib.card.bagua);
    },
    onremove(player, skill) {
      player.removeExtraEquip(skill);
    }
  },
  bazhen_bagua: {
    audio: "bazhen",
    audioname: ["re_sp_zhugeliang", "ol_sp_zhugeliang", "ol_pangtong"],
    equipSkill: true,
    noHidden: true,
    inherit: "bagua_skill",
    sourceSkill: "bazhen",
    filter(event, player) {
      if (!lib.skill.bagua_skill.filter(event, player)) {
        return false;
      }
      if (!player.hasEmptySlot(2)) {
        return false;
      }
      return true;
    },
    ai: {
      respondShan: true,
      freeShan: true,
      skillTagFilter(player, tag, arg) {
        if (tag !== "respondShan" && tag !== "freeShan") {
          return;
        }
        if (!player.hasEmptySlot(2) || player.hasSkillTag("unequip2")) {
          return false;
        }
        if (!arg || !arg.player) {
          return true;
        }
        if (arg.player.hasSkillTag("unequip", false, {
          target: player
        })) {
          return false;
        }
        return true;
      },
      effect: {
        target(card, player, target) {
          if (player == target && get.subtype(card) == "equip2") {
            if (get.equipValue(card) <= 7.5) {
              return 0;
            }
          }
          if (!target.hasEmptySlot(2)) {
            return;
          }
          return lib.skill.bagua_skill.ai.effect.target.apply(this, arguments);
        }
      }
    }
  },
  kanpo: {
    mod: {
      aiValue(player, card, num) {
        if (get.name(card) != "wuxie" && get.color(card) != "black") {
          return;
        }
        const cards = player.getCards("hs", function(card2) {
          return get.name(card2) == "wuxie" || get.color(card2) == "black";
        });
        cards.sort(function(a, b) {
          return (get.name(b) == "wuxie" ? 1 : 2) - (get.name(a) == "wuxie" ? 1 : 2);
        });
        const geti = function() {
          if (cards.includes(card)) {
            return cards.indexOf(card);
          }
          return cards.length;
        };
        if (get.name(card) == "wuxie") {
          return Math.min(num, [6, 4, 3][Math.min(geti(), 2)]) * 0.6;
        }
        return Math.max(num, [6, 4, 3][Math.min(geti(), 2)]);
      },
      aiUseful() {
        return lib.skill.kanpo.mod.aiValue.apply(this, arguments);
      }
    },
    locked: false,
    audio: 2,
    enable: "chooseToUse",
    filterCard(card) {
      return get.color(card) == "black";
    },
    viewAsFilter(player) {
      return player.countCards("hs", { color: "black" }) > 0;
    },
    viewAs: { name: "wuxie" },
    position: "hs",
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u5F53\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528",
    check(card) {
      const tri = _status.event.getTrigger();
      if (tri && tri.card && tri.card.name == "chiling") {
        return -1;
      }
      return 8 - get.value(card);
    },
    threaten: 1.2
  },
  niepan: {
    audio: 2,
    audioname: ["re_pangtong"],
    audioname2: { sb_pangtong: "sbniepan" },
    enable: "chooseToUse",
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    filter(event, player) {
      if (event.type == "dying") {
        if (player != event.dying) {
          return false;
        }
        return true;
      } else if (event.getParent().name == "phaseUse") {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.niepan = true;
      await player.discard(player.getCards("hej"));
      await player.link(false);
      await player.turnOver(false);
      await player.draw(3);
      if (player.hp < 3) {
        await player.recover(3 - player.hp);
      }
    },
    ai: {
      order: 0.5,
      skillTagFilter(player, tag, target) {
        if (player != target || player.storage.niepan) {
          return false;
        }
      },
      save: true,
      result: {
        player(player) {
          if (player.hp <= 0) {
            return 10;
          }
          if (player.hp <= 1 && player.countCards("he") <= 1) {
            return 10;
          }
          return 0;
        }
      },
      threaten(player, target) {
        if (!target.storage.niepan) {
          return 0.6;
        }
      }
    }
  },
  oldniepan: {
    audio: "niepan",
    audioname2: { sb_pangtong: "sbniepan" },
    enable: "chooseToUse",
    skillAnimation: true,
    limited: true,
    animationColor: "orange",
    filter(event, player) {
      if (event.type == "dying") {
        if (player != event.dying) {
          return false;
        }
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.oldniepan = true;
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
    }
  },
  quhu: {
    audio: 2,
    audioname: ["re_xunyu", "ol_xunyu"],
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (player.countCards("h") == 0) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return current.hp > player.hp && player.canCompare(current);
      });
    },
    filterTarget(card, player, target) {
      return target.hp > player.hp && player.canCompare(target);
    },
    async content(event, trigger, player) {
      const target = event.target;
      const { bool } = await player.chooseToCompare(target).forResult();
      if (!bool) {
        return void await player.damage(target);
      }
      if (!game.hasPlayer(function(player2) {
        return player2 != target && target.inRange(player2);
      })) {
        return;
      }
      const result = await player.chooseTarget(function(card, player2, target2) {
        const source = _status.event.source;
        return target2 != source && source.inRange(target2);
      }, true).set("ai", function(target2) {
        return get.damageEffect(target2, _status.event.source, player);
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
          const players = game.filterPlayer();
          for (let i2 = 0; i2 < players.length; i2++) {
            if (players[i2] != target && players[i2] != player && target.inRange(players[i2])) {
              if (get.damageEffect(players[i2], target, player) > 0) {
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
          for (let i2 = 0; i2 < hs.length; i2++) {
            mn = Math.max(mn, get.number(hs[i2]));
          }
          if (mn <= 11 && player.hp < 2) {
            return -20;
          }
          let max = player.maxHp - hs.length;
          const players = game.filterPlayer();
          for (let i2 = 0; i2 < players.length; i2++) {
            if (get.attitude(player, players[i2]) > 2) {
              max = Math.max(Math.min(5, players[i2].hp) - players[i2].countCards("h"), max);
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
  jieming: {
    audio: 2,
    trigger: { player: "damageEnd" },
    getIndex(event) {
      return event.num;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return true;
      }).set("ai", function(target) {
        let att = get.attitude(_status.event.player, target);
        if (target.hasSkillTag("nogain")) {
          att /= 6;
        }
        if (att > 2) {
          return Math.max(0, Math.min(5, target.maxHp) - target.countCards("h"));
        }
        return att / 3;
      }).forResult();
    },
    async content(event, trigger, player) {
      for (const target of event.targets) {
        await target.drawTo(Math.min(5, target.maxHp));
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
            const players = game.filterPlayer();
            let max = 0;
            for (let i2 = 0; i2 < players.length; i2++) {
              if (get.attitude(target, players[i2]) > 0) {
                max = Math.max(Math.min(5, players[i2].hp) - players[i2].countCards("h"), max);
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
  qiangxix: {
    audio: "qiangxi",
    audioname: ["boss_lvbu3"],
    mod: {
      aiOrder(player, card, num) {
        if (player.getEquips(1).length || get.subtype(card, player) !== "equip1" || !player.hasSkillTag("noe")) {
          return num;
        }
        return 10;
      }
    },
    enable: "phaseUse",
    usable: 2,
    locked: false,
    filter(event, player) {
      if (player.hp < 1 && !player.hasCard((card) => lib.skill.qiangxix.filterCard(card), "he")) {
        return false;
      }
      return game.hasPlayer((current) => lib.skill.qiangxix.filterTarget(null, player, current));
    },
    filterCard(card) {
      return get.subtype(card) == "equip1";
    },
    position: "he",
    filterTarget(card, player, target) {
      if (target == player) {
        return false;
      }
      var stat = player.getStat()._qiangxix;
      return !stat || !stat.includes(target);
    },
    selectCard() {
      if (_status.event.player.hp < 1) {
        return 1;
      }
      return [0, 1];
    },
    async content(event, trigger, player) {
      var _a;
      const { target, cards } = event;
      const stat = player.getStat();
      (_a = stat._qiangxix) != null ? _a : stat._qiangxix = [];
      stat._qiangxix.push(target);
      if (!(cards == null ? void 0 : cards.length)) {
        await player.loseHp();
      }
      await target.damage("nocard");
    },
    ai: {
      damage: true,
      order: 8,
      result: {
        player(player, target) {
          if (ui.selected.cards.length) {
            return 0;
          }
          if (player.hp >= target.hp) {
            return -0.9;
          }
          if (player.hp <= 2) {
            return -10;
          }
          return get.effect(player, { name: "losehp" }, player, player);
        },
        target(player, target) {
          if (!ui.selected.cards.length) {
            if (player.hp < 2) {
              return 0;
            }
            if (player.hp == 2 && target.hp >= 2) {
              return 0;
            }
            if (target.hp > player.hp) {
              return 0;
            }
          }
          return get.damageEffect(target, player, target);
        }
      },
      threaten: 1.5
    }
  },
  qiangxi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    audioname: ["boss_lvbu3"],
    filterCard(card) {
      return get.subtype(card) == "equip1";
    },
    selectCard: [0, 1],
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      return player.inRange(target);
    },
    async content(event, trigger, player) {
      if (event.cards.length == 0) {
        await player.loseHp();
      }
      await event.target.damage("nocard");
    },
    check(card) {
      return 10 - get.value(card);
    },
    position: "he",
    ai: {
      damage: true,
      order: 8,
      result: {
        player(player, target) {
          if (ui.selected.cards.length) {
            return 0;
          }
          if (player.hp >= target.hp) {
            return -0.9;
          }
          if (player.hp <= 2) {
            return -10;
          }
          return -2;
        },
        target(player, target) {
          if (!ui.selected.cards.length) {
            if (player.hp < 2) {
              return 0;
            }
            if (player.hp == 2 && target.hp >= 2) {
              return 0;
            }
            if (target.hp > player.hp) {
              return 0;
            }
          }
          return get.damageEffect(target, player);
        }
      },
      threaten: 1.3
    }
  },
  xinqiangxi: {
    audio: "qiangxi",
    enable: "phaseUse",
    filter(event, player) {
      const list = player.getStorage("xinqiangxi_used");
      if (list.includes("discard")) {
        return !list.includes("losehp");
      } else if (list.includes("losehp")) {
        return !list.includes("discard") && player.countCards("he", { type: "equip" }) > 0;
      } else {
        return true;
      }
    },
    filterCard(card) {
      const player = _status.event.player;
      if (player.getStorage("xinqiangxi_used").includes("discard")) {
        return false;
      }
      return get.type(card) == "equip";
    },
    selectCard() {
      const player = _status.event.player;
      if (player.getStorage("xinqiangxi_used").includes("discard")) {
        return -1;
      }
      if (player.getStorage("xinqiangxi_used").includes("losehp")) {
        return [1, 1];
      }
      return [0, 1];
    },
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      return player.inRange(target);
    },
    async content(event, trigger, player) {
      player.addTempSkill("xinqiangxi_used");
      if (event.cards.length == 0) {
        player.markAuto("xinqiangxi_used", "losehp");
        await player.loseHp();
      } else {
        player.markAuto("xinqiangxi_used", "discard");
      }
      await event.target.damage("nocard");
    },
    check(card) {
      return 10 - get.value(card);
    },
    position: "he",
    ai: {
      order: 8.5,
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
    threaten: 1.5,
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  tianyi: {
    audio: 2,
    audioname: ["re_taishici"],
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const { bool } = await player.chooseToCompare(event.target).forResult();
      if (bool) {
        player.addTempSkill("tianyi2");
      } else {
        player.addTempSkill("tianyi3");
      }
    },
    ai: {
      order(name, player) {
        const cards = player.getCards("h");
        if (player.countCards("h", "sha") == 0) {
          return 1;
        }
        for (let i2 = 0; i2 < cards.length; i2++) {
          if (cards[i2].name != "sha" && get.number(cards[i2]) > 11 && get.value(cards[i2]) < 7) {
            return 9;
          }
        }
        return get.order({ name: "sha" }) - 1;
      },
      result: {
        player(player) {
          if (player.countCards("h", "sha") > 0) {
            return 0.6;
          }
          const num = player.countCards("h");
          if (num > player.hp) {
            return 0;
          }
          if (num == 1) {
            return -2;
          }
          if (num == 2) {
            return -1;
          }
          return -0.7;
        },
        target(player, target) {
          const num = target.countCards("h");
          if (num == 1) {
            return -1;
          }
          if (num == 2) {
            return -0.7;
          }
          return -0.5;
        }
      },
      threaten: 1.3
    }
  },
  tianyi2: {
    mod: {
      targetInRange(card, player, target, now) {
        if (card.name == "sha") {
          return true;
        }
      },
      selectTarget(card, player, range) {
        if (card.name == "sha" && range[1] != -1) {
          range[1]++;
        }
      },
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + 1;
        }
      }
    },
    charlotte: true
  },
  tianyi3: {
    mod: {
      cardEnabled(card) {
        if (card.name == "sha") {
          return false;
        }
      }
    },
    charlotte: true
  },
  shuangxiong: {
    audio: 2,
    audioname: ["re_yanwen"],
    group: "shuangxiong_judge",
    subSkill: {
      judge: {
        audio: "shuangxiong",
        logAudio: () => 1,
        trigger: { player: "phaseDrawBegin1" },
        check(event, player) {
          if (player.countCards("h") > player.hp) {
            return true;
          }
          if (player.countCards("h") > 3) {
            return true;
          }
          return false;
        },
        filter(event, player) {
          return !event.numFixed;
        },
        preHidden: true,
        prompt2: () => "\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u672C\u56DE\u5408\u53EF\u4EE5\u5C06\u4E00\u5F20\u4E0E\u6B64\u724C\u989C\u8272\u4E0D\u540C\u7684\u624B\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u4F7F\u7528",
        async content(event, trigger, player) {
          trigger.changeToZero();
          await player.judge().set("callback", lib.skill.shuangxiong_judge.callback);
        },
        async callback(event, trigger, player) {
          await player.gain(event.card, "gain2");
          player.addTempSkill("shuangxiong_viewas");
          player.markAuto("shuangxiong_viewas", [event.judgeResult.color]);
        }
      },
      viewas: {
        charlotte: true,
        onremove: true,
        audio: "shuangxiong",
        logAudio: () => "shuangxiong2.mp3",
        enable: "chooseToUse",
        viewAs: { name: "juedou" },
        position: "hs",
        viewAsFilter(player) {
          return player.hasCard((card) => lib.skill.shuangxiong_viewas.filterCard(card, player), "hs");
        },
        filterCard(card, player) {
          const color = get.color(card), colors = player.getStorage("shuangxiong_viewas");
          for (const i2 of colors) {
            if (color != i2) {
              return true;
            }
          }
          return false;
        },
        prompt() {
          const colors = _status.event.player.getStorage("shuangxiong_viewas");
          let str = "\u5C06\u4E00\u5F20\u989C\u8272";
          for (let i2 = 0; i2 < colors.length; i2++) {
            if (i2 > 0) {
              str += "\u6216";
            }
            str += "\u4E0D\u4E3A";
            str += get.translation(colors[i2]);
          }
          str += "\u7684\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528";
          return str;
        },
        check(card) {
          const player = _status.event.player;
          const raw = player.getUseValue(card, null, true);
          const eff = player.getUseValue(get.autoViewAs({ name: "juedou" }, [card]));
          return eff - raw;
        },
        ai: { order: 7 }
      },
      re_yanwen1: { audio: true },
      re_yanwen2: { audio: true }
    }
  },
  shuangxiong1: {
    audio: true,
    trigger: { player: "phaseDrawBegin1" },
    sourceSkill: "shuangxiong",
    check(event, player) {
      if (player.countCards("h") > player.hp) {
        return true;
      }
      if (player.countCards("h") > 3) {
        return true;
      }
      return false;
    },
    filter(event, player) {
      return !event.numFixed;
    },
    preHidden: true,
    prompt2: () => "\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u672C\u56DE\u5408\u53EF\u4EE5\u5C06\u4E00\u5F20\u4E0E\u6B64\u724C\u989C\u8272\u4E0D\u540C\u7684\u624B\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u4F7F\u7528",
    async content(event, trigger, player) {
      trigger.changeToZero();
      await player.judge().set("callback", lib.skill.shuangxiong1.callback);
    },
    async callback(event, trigger, player) {
      await player.gain(event.card, "gain2");
      player.addTempSkill("shuangxiong2");
      player.markAuto("shuangxiong2", [event.judgeResult.color]);
    }
  },
  shuangxiong2: {
    charlotte: true,
    onremove: true,
    audio: true,
    audioname2: {
      re_yanwen: "shuangxiong_re_yanwen2"
    },
    enable: "chooseToUse",
    viewAs: { name: "juedou" },
    position: "hs",
    sourceSkill: "shuangxiong",
    viewAsFilter(player) {
      return player.hasCard((card) => lib.skill.shuangxiong2.filterCard(card, player), "hs");
    },
    filterCard(card, player) {
      const color = get.color(card), colors = player.getStorage("shuangxiong2");
      for (const i2 of colors) {
        if (color != i2) {
          return true;
        }
      }
      return false;
    },
    prompt() {
      const colors = _status.event.player.getStorage("shuangxiong2");
      let str = "\u5C06\u4E00\u5F20\u989C\u8272";
      for (let i2 = 0; i2 < colors.length; i2++) {
        if (i2 > 0) {
          str += "\u6216";
        }
        str += "\u4E0D\u4E3A";
        str += get.translation(colors[i2]);
      }
      str += "\u7684\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528";
      return str;
    },
    check(card) {
      const player = _status.event.player;
      const raw = player.getUseValue(card, null, true);
      const eff = player.getUseValue(get.autoViewAs({ name: "juedou" }, [card]));
      return eff - raw;
    },
    ai: { order: 7 }
  },
  luanji: {
    audio: 2,
    enable: "phaseUse",
    position: "hs",
    viewAs: { name: "wanjian" },
    filterCard(card, player) {
      if (ui.selected.cards.length) {
        return get.suit(card) == get.suit(ui.selected.cards[0]);
      }
      const cards = player.getCards("hs");
      for (let i2 = 0; i2 < cards.length; i2++) {
        if (card != cards[i2]) {
          if (get.suit(card) == get.suit(cards[i2])) {
            return true;
          }
        }
      }
      return false;
    },
    selectCard: 2,
    complexCard: true,
    check(card) {
      const player = _status.event.player;
      const targets = game.filterPlayer(function(current) {
        return player.canUse("wanjian", current);
      });
      let num = 0;
      for (let i2 = 0; i2 < targets.length; i2++) {
        let eff = get.sgn(get.effect(targets[i2], { name: "wanjian" }, player, player));
        if (targets[i2].hp == 1) {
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
    ai: {
      basic: {
        order: 8.5
      }
    }
  },
  xueyi: {
    trigger: { player: "phaseDiscardBefore" },
    audio: 2,
    audioname: ["re_yuanshao"],
    audioname2: {
      pe_jun_yuanshao: ["xueyi_re_yuanshao1.mp3", "xueyi_re_yuanshao2.mp3"]
    },
    forced: true,
    firstDo: true,
    filter(event, player) {
      return player.hasZhuSkill("xueyi") && game.hasPlayer(function(current) {
        return current != player && current.group == "qun";
      }) && player.countCards("h") > player.hp;
    },
    async content() {
    },
    mod: {
      maxHandcard(player, num) {
        if (player.hasZhuSkill("xueyi")) {
          return num + game.countPlayer(function(current) {
            if (player != current && current.group == "qun") {
              return 2;
            }
          });
        }
        return num;
      }
    },
    zhuSkill: true
  },
  mengjin: {
    audio: 2,
    trigger: { player: "shaMiss" },
    //priority:-1,
    filter(event) {
      return event.target.countCards("he") > 0;
    },
    check(event, player) {
      return get.attitude(player, event.target) < 0;
    },
    logTarget: "target",
    async content(event, trigger, player) {
      await player.discardPlayerCard("he", trigger.target, true);
    }
  },
  jiewei: {
    trigger: { player: "turnOverEnd" },
    //direct:true,
    frequent: true,
    audio: "xinjiewei",
    async content(event, trigger, player) {
      await player.draw();
      const result = await player.chooseToUse(function(card) {
        if (!lib.filter.cardEnabled(card, _status.event.player, _status.event)) {
          return false;
        }
        const type2 = get.type(card, "trick");
        return type2 == "trick" || type2 == "equip";
      }, "\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u9526\u56CA\u724C\u6216\u88C5\u5907\u724C\uFF1F").forResult();
      if (!result.bool) {
        return;
      }
      const type = get.type(result.card || result.cards[0]);
      if (!game.hasPlayer(function(current) {
        if (type == "equip") {
          return current.countCards("e");
        } else {
          return current.countCards("j");
        }
      })) {
        return;
      }
      const next = player.chooseTarget("\u662F\u5426\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20" + get.translation(type) + "\u724C\uFF1F", function(card, player2, target) {
        if (_status.event.type == "equip") {
          return target.countCards("e") > 0;
        } else {
          return target.countCards("j") > 0;
        }
      });
      next.set("ai", function(target) {
        if (type == "equip") {
          return -get.attitude(player, target);
        } else {
          return get.attitude(player, target);
        }
      });
      next.set("type", type);
      event.type = type;
      const result2 = await next.forResult();
      if (type && result2.bool && result2.targets && result2.targets.length) {
        player.line(result2.targets, "green");
        if (type == "equip") {
          player.discardPlayerCard(result2.targets[0], "e", true);
        } else {
          player.discardPlayerCard(result2.targets[0], "j", true);
        }
      }
    },
    ai: {
      combo: "moon_jushou"
    }
  },
  releiji: {
    audio: 2,
    audioname: ["boss_qinglong"],
    trigger: { player: ["useCard", "respond"] },
    filter(event, player) {
      return event.card.name == "shan";
    },
    line: "thunder",
    async cost(event, trigger, player) {
      const next = player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return target != player2;
      });
      next.ai = function(target) {
        if (target.hasSkill("hongyan")) {
          return 0;
        }
        return get.damageEffect(target, _status.event.player, _status.event.player, "thunder");
      };
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      const next = target.judge(function(card) {
        const suit2 = get.suit(card);
        if (suit2 == "spade") {
          return -4;
        }
        if (suit2 == "club") {
          return -2;
        }
        return 0;
      });
      next.judge2 = function(result) {
        return result.bool == false;
      };
      const { suit } = await next.forResult();
      if (suit == "club") {
        await player.recover();
        await target.damage("thunder");
      } else if (suit == "spade") {
        await target.damage(2, "thunder");
      }
    },
    ai: {
      useShan: true,
      effect: {
        target_use(card, player, target, current) {
          if (get.tag(card, "respondShan") && !player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target,
              card
            },
            true
          )) {
            let club = 0, spade = 0;
            if (game.hasPlayer(function(current2) {
              return get.attitude(target, current2) < 0 && get.damageEffect(current2, target, target, "thunder") > 0;
            })) {
              club = 2;
              spade = 4;
            }
            if (!target.isHealthy()) {
              club += 2;
            }
            if (!club && !spade) {
              return 1;
            }
            if (card.name === "sha") {
              if (!target.mayHaveShan(player, "use")) {
                return;
              }
            } else if (!target.mayHaveShan(player)) {
              return 1 - 0.1 * Math.min(5, target.countCards("hs"));
            }
            if (!target.hasSkillTag("rejudge")) {
              return [1, (club + spade) / 4];
            }
            let pos = player.hasSkillTag("viewHandcard", null, target, true) ? "hes" : "e", better = club > spade ? "club" : "spade", max = 0;
            target.hasCard(function(cardx) {
              if (get.suit(cardx) === better) {
                max = 2;
                return true;
              }
              if (spade && get.color(cardx) === "black") {
                max = 1;
              }
            }, pos);
            if (max === 2) {
              return [1, Math.max(club, spade)];
            }
            if (max === 1) {
              return [1, Math.min(club, spade)];
            }
            if (pos === "e") {
              return [1, Math.min(Math.max(1, target.countCards("hs")) * (club + spade) / 4, Math.max(club, spade))];
            }
            return [1, (club + spade) / 4];
          }
        }
      }
    }
  },
  shensu: {
    audio: "shensu1",
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    group: ["shensu1", "shensu2"],
    preHidden: ["shensu1", "shensu2"]
  },
  xinshensu: {
    audio: "shensu1",
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    group: ["xinshensu_1", "xinshensu_2", "shensu4"],
    preHidden: ["xinshensu_1", "xinshensu_2", "shensu4"],
    subSkill: {
      1: {
        audio: "shensu1",
        inherit: "shensu1",
        sourceSkill: "xinshensu"
      },
      2: {
        inherit: "shensu2",
        sourceSkill: "xinshensu"
      }
    }
  },
  shensu1_xiahouba: { audio: 2 },
  shensu1: {
    audio: 2,
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    trigger: { player: "phaseJudgeBefore" },
    sourceSkill: "shensu",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011", function(card, player2, target) {
        if (player2 == target) {
          return false;
        }
        return player2.canUse({ name: "sha" }, target, false);
      }).set("check", player.countCards("h") > 2).set("ai", function(target) {
        if (!_status.event.check) {
          return 0;
        }
        return get.effect(target, { name: "sha" }, _status.event.player);
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.skip("phaseDraw");
      await player.useCard({ name: "sha", isCard: true }, event.targets[0], false);
    }
  },
  shensu2: {
    audio: "shensu1",
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    trigger: { player: "phaseUseBefore" },
    sourceSkill: "shensu",
    filter(event, player) {
      return player.countCards("he", function(card) {
        if (_status.connectMode) {
          return true;
        }
        return get.type(card) == "equip";
      }) > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt(event.skill),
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
        check: player.countCards("hs", (i2) => {
          return player.hasValueTarget(i2, null, true);
        }) > player.hp - 1
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await player.discard(event.cards[0]);
      await player.useCard({ name: "sha", isCard: true }, event.targets[0], false);
    }
  },
  shensu4: {
    audio: "shensu1",
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    trigger: { player: "phaseDiscardBefore" },
    sourceSkill: "xinshensu",
    async cost(event, trigger, player) {
      const check = player.needsToDiscard() || player.isTurnedOver() || player.hasSkill("shebian") && player.canMoveCard(true, true);
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\u5E76\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011", function(card, player2, target) {
        if (player2 == target) {
          return false;
        }
        return player2.canUse({ name: "sha" }, target, false);
      }).set("check", check).set("ai", function(target) {
        if (!_status.event.check) {
          return 0;
        }
        return get.effect(target, { name: "sha" }, _status.event.player, _status.event.player);
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await player.turnOver();
      await player.useCard({ name: "sha", isCard: true }, event.targets[0], false);
    }
  },
  jushou: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    check(event, player) {
      return event.player.hp + player.countCards("h") < 4;
    },
    async content(event, trigger, player) {
      await player.draw(3);
      await player.turnOver();
    }
  },
  moon_jushou: {
    audio: "xinjushou",
    trigger: { player: "phaseJieshuBegin" },
    check(event, player) {
      return event.player.hp + player.countCards("h") < 4;
    },
    async content(event, trigger, player) {
      await player.draw();
      await player.turnOver();
    }
  },
  liegong: {
    audio: 2,
    audioname: ["re_huangzhong"],
    trigger: { player: "useCardToPlayered" },
    check(event, player) {
      return get.attitude(player, event.target) <= 0;
    },
    logTarget: "target",
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      const length = event.target.countCards("h");
      return length >= player.hp || length <= player.getAttackRange();
    },
    preHidden: true,
    async content(event, trigger, player) {
      trigger.getParent().directHit.push(trigger.target);
    },
    locked: false,
    mod: {
      attackRange(player, distance) {
        if (get.zhu(player, "shouyue")) {
          return distance + 1;
        }
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (get.attitude(player, arg.target) > 0 || arg.card.name != "sha") {
          return false;
        }
        const length = arg.target.countCards("h");
        return length >= player.hp || length <= player.getAttackRange();
      }
    }
  },
  kuanggu: {
    audio: 2,
    audioname: ["re_weiyan", "ol_weiyan"],
    trigger: { source: "damageSource" },
    forced: true,
    filter(event, player) {
      return event.checkKuanggu && player.isDamaged();
    },
    async content(event, trigger, player) {
      await player.recover(trigger.num);
    }
  },
  tianxiang: {
    audio: 2,
    audioname: ["daxiaoqiao", "re_xiaoqiao", "ol_xiaoqiao"],
    trigger: { player: "damageBegin3" },
    filter(event, player) {
      return player.countCards("h", { suit: "heart" }) > 0 && event.num > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard(card, player2) {
          return get.suit(card) == "heart" && lib.filter.cardDiscardable(card, player2);
        },
        filterTarget(card, player2, target) {
          return player2 != target;
        },
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          const trigger2 = _status.event.getTrigger();
          let da = 0;
          if (_status.event.player.hp == 1) {
            da = 10;
          }
          if (trigger2.num > 1) {
            if (target.maxHp > 5 && target.hp > 1) {
              return -att / 10 + da;
            }
            return -att + da;
          }
          const eff = get.damageEffect(target, trigger2.source, target, trigger2.nature);
          if (att == 0) {
            return 0.1 + da;
          }
          if (eff >= 0 && trigger2.num == 1) {
            return att + da;
          }
          if (target.hp == target.maxHp) {
            return -att + da;
          }
          if (target.hp == 1) {
            if (target.maxHp <= 4 && !target.hasSkillTag("maixie")) {
              if (target.maxHp <= 3) {
                return -att + da;
              }
              return -att / 2 + da;
            }
            return da;
          }
          if (target.hp == target.maxHp - 1) {
            if (target.hp > 2 || target.hasSkillTag("maixie")) {
              return att / 5 + da;
            }
            if (att > 0) {
              return 0.02 + da;
            }
            return 0.05 + da;
          }
          return att / 2 + da;
        },
        prompt: get.prompt2(event.skill)
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.player = event.targets[0];
      trigger.player.addSkill("tianxiang2");
      await player.discard(event.cards[0]);
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (get.tag(card, "damage") && target.countCards("h") > 1) {
            return 0.7;
          }
        }
      },
      threaten(player, target) {
        if (target.countCards("h") == 0) {
          return 2;
        }
      }
    }
  },
  tianxiang2: {
    trigger: { player: ["damageAfter", "damageCancelled", "damageZero"] },
    forced: true,
    popup: false,
    audio: false,
    vanish: true,
    charlotte: true,
    sourceSkill: "tianxiang",
    async content(event, trigger, player) {
      player.removeSkill("tianxiang2");
      player.popup("tianxiang");
      if (player.getDamagedHp()) {
        await player.draw(player.getDamagedHp());
      }
    }
  },
  retianxiang: {
    audio: "tianxiang",
    audioname: ["daxiaoqiao", "re_xiaoqiao", "ol_xiaoqiao"],
    trigger: { player: "damageBegin4" },
    preHidden: true,
    filter(event, player) {
      return player.countCards("h", function(card) {
        return _status.connectMode || get.suit(card, player) == "heart";
      }) > 0 && event.num > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard(card, player2) {
          return get.suit(card) == "heart" && lib.filter.cardDiscardable(card, player2);
        },
        filterTarget(card, player2, target) {
          return player2 != target;
        },
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          const trigger2 = _status.event.getTrigger();
          let da = 0;
          if (_status.event.player.hp == 1) {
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
      }).setHiddenSkill(event.name.slice(0, -5)).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      const [card] = event.cards;
      trigger.cancel();
      await player.discard(event.cards);
      const result = await player.chooseControlList(
        true,
        function(event2, player2) {
          const target2 = _status.event.target;
          let att = get.attitude(player2, target2);
          if (target2.hasSkillTag("maihp")) {
            att = -att;
          }
          if (att > 0) {
            return 0;
          } else {
            return 1;
          }
        },
        ["\u4EE4" + get.translation(target) + "\u53D7\u5230\u4F24\u5BB3\u6765\u6E90\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u4F53\u529B\u503C\u4E14\u81F3\u591A\u4E3A5\uFF09", "\u4EE4" + get.translation(target) + "\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97" + get.translation(event.cards)]
      ).set("target", target).forResult();
      if (typeof result.index != "number") {
        return;
      }
      if (result.index) {
        event.related = target.loseHp();
      } else {
        event.related = target.damage(trigger.source || "nosource", "nocard");
      }
      await event.related;
      if (result.index && card.isInPile()) {
        await target.gain(card, "gain2");
      } else if (target.getDamagedHp()) {
        await target.draw(Math.min(5, target.getDamagedHp()));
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
  retianxiang3: {
    trigger: { player: "loseHpAfter" },
    forced: true,
    popup: false,
    sourceSkill: "retianxiang",
    filter(event) {
      return event.type == "retianxiang";
    },
    vanish: true,
    async content(event, trigger, player) {
      await player.gain(player.storage.retianxiang3, "gain2");
      player.removeSkill("retianxiang3");
    },
    onremove(player) {
      const card = player.storage.retianxiang3;
      if (get.position(card) == "s") {
        game.cardsDiscard(card);
      }
      delete player.storage.retianxiang3;
    }
  },
  retianxiang2: {
    trigger: { player: "damageAfter" },
    forced: true,
    popup: false,
    sourceSkill: "retianxiang",
    filter(event) {
      return event.type == "retianxiang";
    },
    vanish: true,
    async content(event, trigger, player) {
      if (player.isDamaged()) {
        await player.draw(player.getDamagedHp());
      }
      player.removeSkill("retianxiang2");
    }
  },
  xintianxiang: {
    audio: "tianxiang",
    trigger: { player: "damageBefore" },
    filter(event, player) {
      return player.countCards("he", { suit: "heart" }) > 0 && event.num > 0 && !player.hasSkill("xintianxiang3");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard(card, player2) {
          return get.suit(card) == "heart" && lib.filter.cardDiscardable(card, player2);
        },
        filterTarget(card, player2, target) {
          return player2 != target;
        },
        position: "he",
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          const trigger2 = _status.event.getTrigger();
          let da = 0;
          if (_status.event.player.hp == 1) {
            da = 10;
          }
          if (trigger2.num > 1) {
            if (target.maxHp > 5 && target.hp > 1) {
              return -att / 10 + da;
            }
            return -att + da;
          }
          const eff = get.damageEffect(target, trigger2.source, target, trigger2.nature);
          if (att == 0) {
            return 0.1 + da;
          }
          if (eff >= 0 && trigger2.num == 1) {
            return att + da;
          }
          if (target.hp == target.maxHp) {
            return -att + da;
          }
          if (target.hp == 1) {
            if (target.maxHp <= 4 && !target.hasSkillTag("maixie")) {
              if (target.maxHp <= 3) {
                return -att + da;
              }
              return -att / 2 + da;
            }
            return da;
          }
          if (target.hp == target.maxHp - 1) {
            if (target.hp > 2 || target.hasSkillTag("maixie")) {
              return att / 5 + da;
            }
            if (att > 0) {
              return 0.02 + da;
            }
            return 0.05 + da;
          }
          return att / 2 + da;
        },
        prompt: get.prompt2(event.skill)
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.player = event.targets[0];
      trigger.player.addSkill("xintianxiang2");
      trigger.player.storage.xintianxiang = player;
      await player.discard(event.cards[0]);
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
  xintianxiang2: {
    trigger: { player: ["damageAfter", "damageCancelled", "damageZero"] },
    forced: true,
    popup: false,
    audio: false,
    vanish: true,
    sourceSkill: "xintianxiang",
    async content(event, trigger, player) {
      const source = player.storage.xintianxiang;
      if (source.isDead()) {
        return;
      }
      const num = player.maxHp - player.hp || 0;
      const str1 = "\u4EE4" + get.translation(player) + "\u6478" + get.cnNumber(num) + "\u5F20\u724C";
      const str2 = "\u4EE4" + get.translation(player) + "\u9632\u6B62\u9020\u6210\u548C\u53D7\u5230\u7684\u6240\u6709\u4F24\u5BB3\u4E14\u5929\u9999\u5931\u6548\u76F4\u5230\u4F60\u4E0B\u4E00\u56DE\u5408\u5F00\u59CB";
      const att = get.attitude(source, player);
      let choice = "\u9009\u9879\u4E00";
      if (att < 0) {
        if (num >= 2) {
          choice = "\u9009\u9879\u4E8C";
        }
      } else if (att > 0) {
        if (num < 2 && !player.hasSkillTag("maixie")) {
          choice = "\u9009\u9879\u4E8C";
        }
      }
      const { control } = await source.chooseControl(function() {
        return _status.event.choice;
      }).set("choiceList", [str1, str2]).set("choice", choice).forResult();
      if (control == "\u9009\u9879\u4E00") {
        if (player.isDamaged()) {
          await player.draw(player.maxHp - player.hp);
        }
      } else {
        player.storage.xintianxiang.addSkill("xintianxiang3");
        player.storage.xintianxiang.storage.xintianxiang3 = player;
        player.addSkill("xintianxiang4");
      }
      player.removeSkill("xintianxiang2");
      delete player.storage.xintianxiang;
    }
  },
  xintianxiang3: {
    trigger: { player: ["phaseZhunbeiBegin", "dieBegin"] },
    silent: true,
    sourceSkill: "xintianxiang",
    async content(event, trigger, player) {
      if (player.storage.xintianxiang3) {
        player.storage.xintianxiang3.removeSkill("xintianxiang4");
        delete player.storage.xintianxiang3;
      }
      player.removeSkill("xintianxiang3");
    }
  },
  xintianxiang4: {
    trigger: { source: "damageBefore", player: "damageBefore" },
    forced: true,
    mark: true,
    intro: {
      content: "\u9632\u6B62\u9020\u6210\u548C\u53D7\u5230\u7684\u4E00\u5207\u4F24\u5BB3"
    },
    priority: 15,
    sourceSkill: "xintianxiang",
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      nofire: true,
      nothunder: true,
      nodamage: true,
      notrick: true,
      notricksource: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "damage")) {
            return "zeroplayertarget";
          }
        },
        player(card, player, target, current) {
          if (get.tag(card, "damage")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  hongyan: {
    audio: true,
    mod: {
      suit(card, suit) {
        if (suit == "spade") {
          return "heart";
        }
      }
    }
  },
  xinhongyan: {
    audio: "hongyan",
    mod: {
      suit(card, suit) {
        if (suit == "spade") {
          return "heart";
        }
      }
    },
    trigger: { global: "judge" },
    filter(event, player) {
      if (event.fixedResult && event.fixedResult.suit) {
        return event.fixedResult.suit == "heart";
      }
      return get.suit(event.player.judging[0], event.player) == "heart";
    },
    async cost(event, trigger, player) {
      const str = "\u7EA2\u989C\uFF1A" + get.translation(trigger.player) + "\u7684" + (trigger.judgestr || "") + "\u5224\u5B9A\u4E3A" + get.translation(trigger.player.judging[0]) + "\uFF0C\u8BF7\u5C06\u5176\u6539\u4E3A\u4E00\u79CD\u82B1\u8272";
      const { control } = await player.chooseControl("spade", "heart", "diamond", "club").set("prompt", str).set("ai", function() {
        const player2 = get.player();
        const judging = _status.event.judging;
        const trigger2 = _status.event.getTrigger();
        const list = lib.suit.slice(0);
        const attitude = get.attitude(player2, trigger2.player);
        if (attitude == 0) {
          return 0;
        }
        const getj = function(suit) {
          return trigger2.judge({
            name: get.name(judging),
            nature: get.nature(judging),
            suit,
            number: get.number(judging)
          });
        };
        list.sort(function(a, b) {
          return (getj(b) - getj(a)) * get.sgn(attitude);
        });
        return list[0];
      }).set("judging", trigger.player.judging[0]).forResult();
      event.result = {
        bool: control != "cancel2",
        cost_data: control
      };
    },
    async content(event, trigger, player) {
      const control = event.cost_data;
      player.addExpose(0.25);
      player.popup(control);
      game.log(player, "\u5C06\u5224\u5B9A\u7ED3\u679C\u6539\u4E3A\u4E86", "#y" + get.translation(control + 2));
      if (!trigger.fixedResult) {
        trigger.fixedResult = {};
      }
      trigger.fixedResult.suit = control;
      trigger.fixedResult.color = get.color({ suit: control });
    },
    ai: {
      rejudge: true,
      tag: {
        rejudge: 0.4
      },
      expose: 0.5
    }
  },
  gzbuqu: {
    audio: 2,
    trigger: { player: "changeHp" },
    filter(event, player) {
      return player.hp <= 0 && event.num < 0;
    },
    marktext: "\u521B",
    intro: {
      markcount: "expansion",
      content: "expansion"
    },
    group: "gzbuqu_recover",
    frequent: true,
    ondisable: true,
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
        if (player.hp <= 0) {
          player.dying({});
        }
      }
    },
    process(player) {
      const nums = [];
      const cards = player.getExpansions("gzbuqu");
      for (let i2 = 0; i2 < cards.length; i2++) {
        if (nums.includes(get.number(cards[i2]))) {
          return false;
        } else {
          nums.push(get.number(cards[i2]));
        }
      }
      return true;
    },
    subSkill: {
      recover: {
        trigger: { player: "recoverAfter" },
        filter(event, player) {
          return player.getExpansions("gzbuqu").length > 0 && event.num > 0;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          for (let i2 = trigger.num; i2 > 0; i2--) {
            let cards = player.getExpansions("gzbuqu");
            const count = cards.length;
            if (count <= 0 || player.hp + count <= 1) {
              return;
            }
            if (count > 1) {
              cards = (await player.chooseCardButton("\u4E0D\u5C48\uFF1A\u79FB\u53BB\u4E00\u5F20\u201C\u521B\u201D", true, cards).set("ai", function(button) {
                const buttons = get.selectableButtons();
                for (let i3 = 0; i3 < buttons.length; i3++) {
                  if (buttons[i3] != button && get.number(buttons[i3].link) == get.number(button.link) && !ui.selected.buttons.includes(buttons[i3])) {
                    return 1;
                  }
                }
                return 0;
              }).forResult()).links;
            }
            await player.loseToDiscardpile(cards);
          }
          if (lib.skill.gzbuqu.process(player)) {
            if (player.isDying()) {
              const histories = [event];
              let evt = event;
              while (true) {
                evt = event.getParent("dying");
                if (!evt || evt.name != "dying" || histories.includes(evt)) {
                  break;
                }
                histories.push(evt);
                if (evt.player == player) {
                  evt.nodying = true;
                }
              }
            }
          }
        }
      }
    },
    async content(event, trigger, player) {
      const num = -trigger.num - Math.max(player.hp - trigger.num, 1) + 1;
      const next = player.addToExpansion(get.cards(num), "gain2");
      next.gaintag.add("gzbuqu");
      await next;
      await player.showCards(get.translation(player) + "\u7684\u4E0D\u5C48\u724C", player.getExpansions("gzbuqu"));
      if (lib.skill.gzbuqu.process(player)) {
        const evt = trigger.getParent();
        if (evt.name == "damage" || evt.name == "loseHp") {
          evt.nodying = true;
        }
      }
    },
    ai: {
      mingzhi: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
            let num = target.getExpansions("gzbuqu").length || target.getHp();
            return (num + 1) / 5;
          }
        }
      }
    }
  },
  buqu: {
    audio: 2,
    audioname: ["key_yuri"],
    trigger: { player: "chooseToUseBefore" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      return event.type == "dying" && player.isDying() && event.dying == player && !event.getParent()._buqu;
    },
    async content(event, trigger, player) {
      trigger.getParent()._buqu = true;
      const [card] = get.cards();
      const next = player.addToExpansion(card, "gain2");
      next.gaintag.add("buqu");
      await next;
      const cards = player.getExpansions("buqu"), num = get.number(card);
      player.showCards(cards, "\u4E0D\u5C48");
      for (let i2 = 0; i2 < cards.length; i2++) {
        if (cards[i2] != card && get.number(cards[i2]) == num) {
          await player.loseToDiscardpile(card);
          return;
        }
      }
      trigger.cancel();
      trigger.result = { bool: true };
      if (player.hp <= 0) {
        await player.recover(1 - player.hp);
      }
    },
    mod: {
      maxHandcardBase(player, num) {
        if (get.mode() != "guozhan" && player.getExpansions("buqu").length) {
          return player.getExpansions("buqu").length;
        }
      }
    },
    ai: {
      save: true,
      mingzhi: true,
      skillTagFilter(player, tag, target) {
        if (player != target) {
          return false;
        }
      },
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
            let num = target.getExpansions("buqu").length || target.getHp();
            return (num + 1) / 5;
          }
        }
      }
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    }
  },
  fenji: {
    audio: 2,
    trigger: { global: ["gainAfter", "loseAfter", "loseAsyncAfter"] },
    filter(event, player) {
      if (event.name == "lose") {
        if (event.type != "discard" || !event.player.isIn()) {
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
        const cards = event.getg(event.player);
        if (!cards.length) {
          return false;
        }
        return game.hasPlayer((current) => {
          if (current == event.player) {
            return false;
          }
          const hs = event.getl(current).hs;
          for (const i2 of hs) {
            if (cards.includes(i2)) {
              return true;
            }
          }
          return false;
        });
      } else if (event.type == "gain") {
        if (event.giver || !event.player || !event.player.isIn()) {
          return false;
        }
        const hs = event.getl(event.player);
        return game.hasPlayer((current) => {
          if (current == event.player) {
            return false;
          }
          const cards = event.getg(current);
          for (const i2 of cards) {
            if (hs.includes(i2)) {
              return true;
            }
          }
        });
      } else if (event.type == "discard") {
        if (!event.discarder) {
          return false;
        }
        return game.hasPlayer((current) => {
          return current != event.discarder && event.getl(current).hs.length > 0;
        });
      }
      return false;
    },
    getIndex(event) {
      const targets = [];
      if (event.name == "gain") {
        const cards = event.getg(event.player);
        targets.addArray(
          game.filterPlayer((current) => {
            if (current == event.player) {
              return false;
            }
            const hs = event.getl(current).hs;
            for (const i2 of hs) {
              if (cards.includes(i2)) {
                return true;
              }
            }
            return false;
          })
        );
      } else if (event.name == "loseAsync" && event.type == "discard") {
        targets.addArray(
          game.filterPlayer((current) => {
            return current != event.discarder && event.getl(current).hs.length > 0;
          })
        );
      } else {
        targets.push(event.player);
      }
      return targets;
    },
    logTarget: (event, player, triggername, target) => target,
    check(event, player, triggername, target) {
      if (get.attitude(player, target) <= 0) {
        return false;
      }
      return 2 * get.effect(target, { name: "draw" }, player, player) + get.effect(player, { name: "losehp" }, player, player) > 0;
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      await player.loseHp();
      await target.draw(2);
    }
  },
  new_fenji: {
    audio: "fenji",
    trigger: { global: "phaseAfter" },
    filter(event, player) {
      if (event.player.countCards("h") == 0 && event.player.isIn()) {
        return true;
      }
      return false;
    },
    preHidden: true,
    check(event, player) {
      if (get.attitude(get.event().player, event.player) <= 0) {
        return false;
      }
      return 2 * get.effect(event.player, { name: "draw" }, player, get.event().player) + get.effect(player, { name: "losehp" }, player, get.event().player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      player.line(trigger.player, "green");
      await trigger.player.draw(2);
      await player.loseHp();
    }
  },
  leiji: {
    audio: 2,
    trigger: { player: ["useCard", "respond"] },
    filter(event, player) {
      return event.card.name == "shan";
    },
    preHidden: true,
    line: "thunder",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        if (target.hasSkill("hongyan")) {
          return 0;
        }
        return get.damageEffect(target, player2, player2, "thunder");
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      const next = target.judge((card) => {
        if (get.suit(card) == "spade") {
          return -4;
        }
        return 4;
      });
      next.judge2 = (result2) => !result2.bool;
      const result = await next.forResult();
      if (!(result == null ? void 0 : result.bool)) {
        await target.damage(2, "thunder");
      }
    },
    ai: {
      mingzhi: false,
      useShan: true,
      effect: {
        target_use(card, player, target, current) {
          if (get.tag(card, "respondShan") && !player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target,
              card
            },
            true
          ) && game.hasPlayer(function(current2) {
            return get.attitude(target, current2) < 0 && get.damageEffect(current2, target, target, "thunder") > 0;
          })) {
            if (card.name === "sha") {
              if (!target.mayHaveShan(player, "use")) {
                return;
              }
            } else if (!target.mayHaveShan(player)) {
              return 1 - 0.1 * Math.min(5, target.countCards("hs"));
            }
            if (!target.hasSkillTag("rejudge")) {
              return [1, 1];
            }
            let pos = player.hasSkillTag("viewHandcard", null, target, true) ? "hes" : "e";
            if (target.hasCard(function(cardx) {
              return get.suit(cardx) === "spade";
            }, pos)) {
              return [1, 4];
            }
            if (pos === "e") {
              return [1, Math.min(4, 1 + 0.75 * Math.max(1, target.countCards("hs")))];
            }
            return [1, 1];
          }
        }
      }
    }
  },
  guidao: {
    audio: 2,
    audioname: ["sp_zhangjiao"],
    trigger: { global: "judge" },
    filter(event, player) {
      return player.countCards("hes", { color: "black" }) > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(`${get.translation(trigger.player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C${get.prompt(event.skill)}`, "hes", (card) => {
        const player2 = get.player();
        if (get.color(card) !== "black") {
          return false;
        }
        const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
        if (mod2 != "unchanged") {
          return mod2;
        }
        const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
        if (mod != "unchanged") {
          return mod;
        }
        return true;
      }).set("ai", (card) => {
        const trigger2 = get.event().getTrigger();
        const { player: player2, judging } = get.event();
        const result = trigger2.judge(card) - trigger2.judge(judging);
        const attitude = get.attitude(player2, trigger2.player);
        let val = get.value(card);
        if (get.subtype(card) == "equip2") {
          val /= 2;
        } else {
          val /= 6;
        }
        if (attitude == 0 || result == 0) {
          return 0;
        }
        if (attitude > 0) {
          return result - val;
        }
        return -result - val;
      }).set("judging", trigger.player.judging[0]).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const next = player.respond(event.cards, event.name, "highlight", "noOrdering");
      await next;
      const { cards } = next;
      if (cards == null ? void 0 : cards.length) {
        player.$gain2(trigger.player.judging[0]);
        await player.gain(trigger.player.judging[0]);
        trigger.player.judging[0] = cards[0];
        trigger.orderingCards.addArray(cards);
        game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards);
        await game.delay(2);
      }
    },
    ai: {
      rejudge: true,
      tag: { rejudge: 1 }
    }
  },
  // 蛊惑（guhuo）技能错误，请勿引用
  /*
  guhuo:{
  	enable:'phaseUse',
  	usable:1,
  	audio:2,
  	filter:function(event,player){
  		return player.countCards('hs')>0
  	},
  	chooseButton:{
  		dialog:function(){
  			const list=['sha','tao','jiu','taoyuan','wugu','juedou','huogong','jiedao','tiesuo','guohe','shunshou','wuzhong','wanjian','nanman'];
  			for(let i=0;i<list.length;i++){
  				if(i<3){
  					list[i]=['基本','',list[i]];
  				}
  				else{
  					list[i]=['锦囊','',list[i]];
  				}
  			}
  			return ui.create.dialog([list,'vcard']);
  		},
  		filter:function(button,player){
  			return lib.filter.filterCard({name:button.link[2]},player,_status.event.getParent());
  		},
  		check:function(button){
  			const player=_status.event.player;
  			if(player.countCards('h','wuzhong')){
  				if(player.hp==1&&player.countCards('h','tao')){
  					return button.link=='tao'?1:0;
  				}
  				return button.link=='wuzhong'?1:0;
  			}
  			if(player.hp<player.maxHp){
  				if(player.countCards('h','tao')){
  					return button.link=='tao'?1:0;
  				}
  			}
  		},
  		backup:function(links,player){
  			return {
  				filterCard:true,
  				selectCard:-1,
  				audio:2,
  				popname:true,
  				viewAs:{name:links[0][2]},
  			}
  		},
  		prompt:function(links,player){
  			return '将全部手牌当'+get.translation(links[0][2])+'使用';
  		}
  	},
  	ai:{
  		order:1,
  		result:{
  			player:function(player){
  				const cards=player.getCards('h');
  				let num=0;
  				if(cards.length>=3&&player.hp>=3) return 0;
  				for(let i=0;i<cards.length;i++){
  					num+=Math.max(0,get.value(cards[i],player,'raw'));
  				}
  				num/=cards.length;
  				num*=Math.min(cards.length,player.hp);
  				return 12-num;
  			}
  		},
  		threaten:1.6,
  	}
  },
  */
  huangtian: {
    audio: "huangtian2",
    audioname: ["zhangjiao", "re_zhangjiao"],
    audioname2: {
      pe_jun_zhangjiao: ["xinhuangtian2_re_zhangjiao1.mp3", "xinhuangtian2_re_zhangjiao2.mp3"]
    },
    global: "huangtian2",
    zhuSkill: true
  },
  huangtian2: {
    audio: 2,
    enable: "phaseUse",
    discard: false,
    lose: false,
    delay: false,
    line: true,
    prepare(cards, player, targets) {
      targets[0].logSkill("huangtian");
    },
    prompt() {
      const player = _status.event.player;
      const list = game.filterPlayer(function(target) {
        return target != player && target.hasZhuSkill("huangtian", player);
      });
      let str = "\u5C06\u4E00\u5F20\u3010\u95EA\u3011\u6216\u3010\u95EA\u7535\u3011\u4EA4\u7ED9" + get.translation(list);
      if (list.length > 1) {
        str += "\u4E2D\u7684\u4E00\u4EBA";
      }
      return str;
    },
    filter(event, player) {
      if (player.group != "qun") {
        return false;
      }
      if (player.countCards("h", "shan") + player.countCards("h", "shandian") == 0) {
        return 0;
      }
      return game.hasPlayer(function(target) {
        return target != player && target.hasZhuSkill("huangtian", player) && !target.hasSkill("huangtian3");
      });
    },
    filterCard(card) {
      return card.name == "shan" || card.name == "shandian";
    },
    log: false,
    visible: true,
    filterTarget(card, player, target) {
      return target != player && target.hasZhuSkill("huangtian", player) && !target.hasSkill("huangtian3");
    },
    //usable:1,
    //forceaudio:true,
    async content(event, trigger, player) {
      await player.give(event.cards, event.target);
      event.target.addTempSkill("huangtian3", "phaseUseEnd");
    },
    ai: {
      expose: 0.3,
      order: 10,
      result: {
        target: 5
      }
    }
  },
  huangtian3: {},
  xinfu_guhuo: {
    audio: "guhuo_guess",
    derivation: ["chanyuan"],
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      return lib.inpile.includes(name) && player.countCards("hs") > 0 && !player.hasSkill("guhuo_phase");
    },
    filter(event, player) {
      if (player.hasSkill("guhuo_phase")) {
        return false;
      }
      if (!player.countCards("hs")) {
        return false;
      }
      for (const i2 of lib.inpile) {
        const type = get.type(i2);
        if ((type == "basic" || type == "trick") && event.filterCard(get.autoViewAs({ name: i2 }, "unsure"), player, event)) {
          return true;
        }
        if (i2 == "sha") {
          for (const j of lib.inpile_nature) {
            if (event.filterCard(get.autoViewAs({ name: i2, nature: j }, "unsure"), player, event)) {
              return true;
            }
          }
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        for (const i2 of lib.inpile) {
          if (event.type != "phase") {
            if (!event.filterCard(get.autoViewAs({ name: i2 }, "unsure"), player, event)) {
              continue;
            }
          }
          const type = get.type(i2);
          if (type == "basic" || type == "trick") {
            list.push([type, "", i2]);
          }
          if (i2 == "sha") {
            for (const j of lib.inpile_nature) {
              if (event.type != "phase") {
                if (!event.filterCard(get.autoViewAs({ name: i2, nature: j }, "unsure"), player, event)) {
                  continue;
                }
              }
              list.push(["\u57FA\u672C", "", "sha", j]);
            }
          }
        }
        return ui.create.dialog("\u86CA\u60D1", [list, "vcard"]);
      },
      filter(button, player) {
        const evt = _status.event.getParent();
        return evt.filterCard({ name: button.link[2], nature: button.link[3] }, player, evt);
      },
      check(button) {
        const player = _status.event.player;
        const enemyNum = game.countPlayer(function(current) {
          return current != player && !current.hasSkill("chanyuan") && (get.realAttitude || get.attitude)(current, player) < 0;
        });
        const card = { name: button.link[2], nature: button.link[3] };
        const val = _status.event.getParent().type == "phase" ? player.getUseValue(card) : 1;
        if (val <= 0) {
          return 0;
        }
        if (enemyNum) {
          if (!player.hasCard(function(cardx) {
            if (card.name == cardx.name) {
              if (card.name != "sha") {
                return true;
              }
              return get.is.sameNature(card, cardx);
            }
            return false;
          }, "hs")) {
            if (get.value(card, player, "raw") < 6) {
              return Math.sqrt(val) * (0.25 + Math.random() / 1.5);
            }
            if (enemyNum <= 2) {
              return Math.sqrt(val) / 1.5;
            }
            return 0;
          }
          return 3 * val;
        }
        return val;
      },
      backup(links, player) {
        return {
          filterCard(card, player2, target) {
            let result = true;
            const suit = card.suit, number = card.number;
            card.suit = "none";
            card.number = null;
            const mod = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
            if (mod != "unchanged") {
              result = mod;
            }
            card.suit = suit;
            card.number = number;
            return result;
          },
          selectCard: 1,
          position: "hs",
          ignoreMod: true,
          aiUse: Math.random(),
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            suit: "none",
            number: null
          },
          ai1(card) {
            const player2 = _status.event.player;
            const enemyNum = game.countPlayer(function(current) {
              return current != player2 && !current.hasSkill("chanyuan") && (get.realAttitude || get.attitude)(current, player2) < 0;
            });
            const cardx = lib.skill.xinfu_guhuo_backup.viewAs;
            if (enemyNum) {
              if (card.name == cardx.name && (card.name != "sha" || get.is.sameNature(card, cardx))) {
                return 2 + Math.random() * 3;
              } else if (lib.skill.xinfu_guhuo_backup.aiUse < 0.5 && !player2.isDying()) {
                return 0;
              }
            }
            return 6 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            player2.logSkill("xinfu_guhuo");
            player2.addTempSkill("guhuo_guess");
            const [card] = event.result.cards;
            event.result.card.suit = get.suit(card);
            event.result.card.number = get.number(card);
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A" + get.translation(links[0][2]) + (_status.event.name == "chooseToRespond" ? "\u6253\u51FA" : "\u4F7F\u7528");
      }
    },
    ai: {
      save: true,
      respondSha: true,
      respondShan: true,
      fireAttack: true,
      skillTagFilter(player) {
        if (!player.countCards("hs") || player.hasSkill("guhuo_phase")) {
          return false;
        }
      },
      threaten: 1.2,
      order: 8.1,
      result: { player: 1 }
    }
  },
  guhuo_guess: {
    audio: 2,
    trigger: {
      player: ["useCardBefore", "respondBefore"]
    },
    forced: true,
    silent: true,
    popup: false,
    firstDo: true,
    charlotte: true,
    filter(event, player) {
      return event.skill && (event.skill.indexOf("guhuo_") == 0 || event.skill.indexOf("xinfu_guhuo_") == 0);
    },
    async content(event, trigger, player) {
      player.addTempSkill("guhuo_phase");
      event.fake = false;
      event.betrayer = null;
      const [card] = trigger.cards;
      if (card.name != trigger.card.name || card.name == "sha" && !get.is.sameNature(trigger.card, card)) {
        event.fake = true;
      }
      player.popup(trigger.card.name, "metal");
      const next = player.lose(card, ui.ordering);
      next.relatedEvent = trigger;
      await next;
      trigger.throw = false;
      trigger.skill = "xinfu_guhuo_backup";
      game.log(player, "\u58F0\u660E", trigger.targets && trigger.targets.length ? "\u5BF9" : "", trigger.targets || "", trigger.name == "useCard" ? "\u4F7F\u7528" : "\u6253\u51FA", trigger.card);
      event.prompt = get.translation(player) + "\u58F0\u660E" + (trigger.targets && trigger.targets.length ? "\u5BF9" + get.translation(trigger.targets) : "") + (trigger.name == "useCard" ? "\u4F7F\u7528" : "\u6253\u51FA") + (get.translation(trigger.card.nature) || "") + get.translation(trigger.card.name) + "\uFF0C\u662F\u5426\u8D28\u7591\uFF1F";
      event.targets = game.filterPlayer(function(current) {
        return current != player && !current.hasSkill("chanyuan");
      }).sortBySeat(_status.currentPhase);
      game.broadcastAll(
        function(card2, player2) {
          _status.guhuoNode = card2.copy("thrown");
          if (lib.config.cardback_style != "default") {
            _status.guhuoNode.style.transitionProperty = "none";
            ui.refresh(_status.guhuoNode);
            _status.guhuoNode.classList.add("infohidden");
            ui.refresh(_status.guhuoNode);
            _status.guhuoNode.style.transitionProperty = "";
          } else {
            _status.guhuoNode.classList.add("infohidden");
          }
          _status.guhuoNode.style.transform = "perspective(600px) rotateY(180deg) translateX(0)";
          player2.$throwordered2(_status.guhuoNode);
        },
        trigger.cards[0],
        player
      );
      event.onEnd01 = function() {
        _status.guhuoNode.removeEventListener("webkitTransitionEnd", _status.event.onEnd01);
        setTimeout(function() {
          _status.guhuoNode.style.transition = "all ease-in 0.3s";
          _status.guhuoNode.style.transform = "perspective(600px) rotateY(270deg)";
          const onEnd = function() {
            _status.guhuoNode.classList.remove("infohidden");
            _status.guhuoNode.style.transition = "all 0s";
            ui.refresh(_status.guhuoNode);
            _status.guhuoNode.style.transform = "perspective(600px) rotateY(-90deg)";
            ui.refresh(_status.guhuoNode);
            _status.guhuoNode.style.transition = "";
            ui.refresh(_status.guhuoNode);
            _status.guhuoNode.style.transform = "";
            _status.guhuoNode.removeEventListener("webkitTransitionEnd", onEnd);
          };
          _status.guhuoNode.listenTransition(onEnd);
        }, 300);
      };
      for (const target of event.targets) {
        const { links } = await target.chooseButton([event.prompt, [["reguhuo_ally", "reguhuo_betray"], "vcard"]], true).set("ai", function(button) {
          const player2 = _status.event.player;
          const evt = _status.event.getParent("guhuo_guess"), evtx = evt.getTrigger();
          if (!evt) {
            return Math.random();
          }
          const card2 = { name: evtx.card.name, nature: evtx.card.nature, isCard: true };
          const ally = button.link[2] == "reguhuo_ally";
          if (ally && (player2.hp <= 1 || get.attitude(player2, evt.player) >= 0)) {
            return 1.1;
          }
          if (!ally && get.attitude(player2, evt.player) < 0 && evtx.name == "useCard") {
            let eff = 0;
            const targetsx = evtx.targets || [];
            for (const target2 of targetsx) {
              const isMe = target2 == evt.player;
              eff += get.effect(target2, card2, evt.player, player2) / (isMe ? 1.5 : 1);
            }
            eff /= 1.5 * targetsx.length || 1;
            if (eff > 0) {
              return 0;
            }
            if (eff < -7) {
              return Math.random() + Math.pow(-(eff + 7) / 8, 2);
            }
            return Math.pow((get.value(card2, evt.player, "raw") - 4) / (eff == 0 ? 5 : 10), 2);
          }
          return Math.random();
        }).forResult();
        if (links[0][2] == "reguhuo_betray") {
          target.addExpose(0.2);
          game.log(target, "#y\u8D28\u7591");
          target.popup("\u8D28\u7591\uFF01", "fire");
          event.betrayer = target;
          break;
        } else {
          game.log(target, "#g\u4E0D\u8D28\u7591");
          target.popup("\u4E0D\u8D28\u7591", "wood");
        }
      }
      await game.delayx();
      game.broadcastAll(function(onEnd) {
        _status.event.onEnd01 = onEnd;
        if (_status.guhuoNode) {
          _status.guhuoNode.listenTransition(onEnd, 300);
        }
      }, event.onEnd01);
      await game.delay(2);
      if (!event.betrayer) {
        return;
      }
      if (event.fake) {
        event.betrayer.popup("\u8D28\u7591\u6B63\u786E", "wood");
        game.log(player, "\u58F0\u660E\u7684", trigger.card, "\u4F5C\u5E9F\u4E86");
        trigger.cancel();
        trigger.getParent().goto(0);
        trigger.line = false;
      } else {
        event.betrayer.popup("\u8D28\u7591\u9519\u8BEF", "fire");
        await event.betrayer.addSkills("chanyuan");
      }
      await game.delay(2);
      if (event.fake) {
        game.broadcastAll(() => ui.clear());
      }
    }
  },
  chanyuan: {
    init(player, skill) {
      if (player.hp == 1) {
        player.logSkill(skill);
      }
      player.addSkillBlocker(skill);
    },
    onremove(player, skill) {
      player.removeSkillBlocker(skill);
    },
    skillBlocker(skill, player) {
      return skill != "chanyuan" && skill != "rechanyuan" && !lib.skill[skill].charlotte && !lib.skill[skill].persevereSkill && player.hp == 1;
    },
    mark: true,
    intro: {
      content(storage, player, skill) {
        let str = "<li>\u9501\u5B9A\u6280\u3002\u4F60\u4E0D\u80FD\u4E8E\u3016\u86CA\u60D1\u3017\u7684\u7ED3\u7B97\u6D41\u7A0B\u4E2D\u8FDB\u884C\u8D28\u7591\u3002\u5F53\u4F60\u7684\u4F53\u529B\u503C\u4E3A1\u65F6\uFF0C\u4F60\u7684\u5176\u4ED6\u6280\u80FD\u5931\u6548\u3002";
        const list = player.getSkills(null, false, false).filter(function(i2) {
          return lib.skill.rechanyuan.skillBlocker(i2, player);
        });
        if (list.length) {
          str += "<br><li>\u5931\u6548\u6280\u80FD\uFF1A" + get.translation(list);
        }
        return str;
      }
    },
    audio: 2,
    trigger: { player: "changeHp" },
    filter(event, player) {
      if (event.changedHp == 0) {
        return false;
      }
      return player.hp == 1;
    },
    forced: true,
    async content(event, trigger, player) {
    }
  },
  guhuo_phase: {}
};
var skill_default = skills;
export {
  skill_default as default
};
