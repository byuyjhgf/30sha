import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //祖郎
  xkxijun: {
    enable: ["chooseToUse", "chooseToRespond"],
    trigger: { player: "damageEnd" },
    filter(event, player) {
      if (player.countMark("xkxijun_used") >= 2) {
        return false;
      }
      if (!player.countCards("hes", { color: "black" })) {
        return false;
      }
      if (event.name === "damage") {
        return ["sha", "juedou"].some((name) => player.countCards("hes", (card) => get.color(card) === "black" && player.hasUseTarget(get.autoViewAs({ name }, [card]), false, false)));
      }
      if (!player.isPhaseUsing()) {
        return false;
      }
      return ["sha", "juedou"].some((name) => event.filterCard(get.autoViewAs({ name }, "unsure"), player, event));
    },
    direct: true,
    async content(event, trigger, player) {
      var _a;
      const result = await player.chooseButton([
        get.prompt2("xkxijun"),
        [
          [
            ["\u57FA\u672C", "", "sha"],
            ["\u9526\u56CA", "", "juedou"]
          ],
          "vcard"
        ]
      ]).set("filterButton", (button) => {
        const name = button.link[2];
        const player2 = get.player();
        return player2.countCards("hes", (card2) => get.color(card2) === "black" && player2.hasUseTarget(get.autoViewAs({ name }, [card2]), false, false));
      }).set("ai", (button) => {
        const name = button.link[2];
        const player2 = get.player();
        return player2.getUseValue({ name });
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        return;
      }
      const card = { name: result.links[0][2], storage: { xkxijun: true } };
      game.broadcastAll((card2) => {
        lib.skill.xkxijun_backup.viewAs = card2;
      }, card);
      const next = player.chooseToUse();
      next.set("openskilldialog", `\u88AD\u519B\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u505A${get.translation(card)}\u4F7F\u7528\uFF1F`);
      next.set("norestore", true);
      next.set("addCount", false);
      next.set("_backupevent", "xkxijun_backup");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup("xkxijun_backup");
      await next;
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        for (const name of ["sha", "juedou"]) {
          if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
            list.push([get.type(name), "", name]);
          }
        }
        return ui.create.dialog("\u88AD\u519B", [list, "vcard"]);
      },
      check(button) {
        const player = _status.event.player;
        return player.getUseValue({
          name: button.link[2]
        });
      },
      backup(links, player) {
        const backup = get.copy(lib.skill["xkxijun_backup"]);
        backup.viewAs = { name: links[0][2], storage: { xkxijun: true } };
        return backup;
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u505A${get.translation(links[0][2])}\u4F7F\u7528\u6216\u6253\u51FA`;
      }
    },
    hiddenCard(player, name) {
      if (!player.isPhaseUsing()) {
        return false;
      }
      if (!["sha", "juedou"].includes(name)) {
        return false;
      }
      return player.countMark("xkxijun_used") < 2 && player.countCards("hes", { color: "black" });
    },
    ai: {
      respondSha: true,
      skillTagFilter(player) {
        if (!player.isPhaseUsing()) {
          return false;
        }
        if (player.countMark("xkxijun_used") >= 2 || !player.countCards("hes", { color: "black" })) {
          return false;
        }
      },
      order: 1,
      result: { player: 1 }
    },
    group: "xkxijun_effect",
    subSkill: {
      norecover: {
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
      },
      effect: {
        trigger: { global: "damageEnd" },
        filter(event, player) {
          var _a, _b;
          if (!event.player.isIn()) {
            return false;
          }
          return (_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.xkxijun;
        },
        firstDo: true,
        logTarget: "player",
        forced: true,
        async content(event, trigger, player) {
          event.targets[0].addTempSkill("xkxijun_norecover");
        }
      },
      used: {
        onremove: true,
        charlotte: true
      },
      backup: {
        audio: "xkxijun",
        filterCard: (card) => get.itemtype(card) === "card" && get.color(card) === "black",
        popname: true,
        check(card) {
          return 8 - get.value(card);
        },
        position: "hes",
        async precontent(event, trigger, player) {
          player.addTempSkill("xkxijun_used");
          player.addMark("xkxijun_used", 1, false);
        }
      }
    }
  },
  xkhaokou: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    groupSkill: "qun",
    forced: true,
    filter(event, player) {
      if (player.group !== "qun") {
        return false;
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async content(event, trigger, player) {
      await lib.skill.xk_qiyijun.qiyi(player);
    },
    group: "xkhaokou_change",
    subSkill: {
      change: {
        trigger: {
          player: "removeQiyi"
        },
        groupSkill: "qun",
        forced: true,
        filter(event, player) {
          if (player.group !== "qun") {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          player.changeGroup("wu");
        }
      }
    }
  },
  xkronggui: {
    groupSkill: "wu",
    trigger: {
      global: "useCardToPlayer"
    },
    filter(event, player) {
      if (event.player.group !== "wu" || player.group !== "wu") {
        return false;
      }
      if (!event.isFirstTarget) {
        return false;
      }
      if (!(event.card.name === "juedou" || event.card.name === "sha" && get.color(event.card) === "red")) {
        return false;
      }
      if (!player.countCards("he", { type: "basic" })) {
        return false;
      }
      if (game.hasPlayer((current) => !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, event.player, current))) {
        return true;
      }
      return false;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard(card, player2) {
          return get.type(card) === "basic" && lib.filter.canBeDiscarded(card, player2, player2);
        },
        filterTarget(card, player2, target) {
          const trigger2 = get.event().getTrigger();
          return !trigger2.targets.includes(target) && lib.filter.targetEnabled2(trigger2.card, trigger2.player, target);
        },
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target) {
          const trigger2 = get.event().getTrigger();
          const player2 = get.player();
          return get.effect(target, trigger2.card, trigger2.player, player2);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const { cards, targets } = event;
      await player.discard(cards);
      trigger.targets.addArray(targets);
    }
  },
  //彭绮
  xkjushou: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async content(event, trigger, player) {
      await lib.skill.xk_qiyijun.qiyi(player);
      if (game.hasPlayer((target) => target.getSeatNum() !== 1 && !target.hasSkill("xk_qiyijun") && target !== player)) {
        const result = await player.chooseTarget("\u805A\u9996\uFF1A\u4EE4\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u662F\u5426\u6210\u4E3A\u8D77\u4E49\u519B", [1, 2], true, (card, player2, target) => target.getSeatNum() !== 1 && !target.hasSkill("xk_qiyijun") && target !== player2).set("ai", (target) => Math.random()).forResult();
        if (result.bool && result.targets) {
          for (const target of result.targets) {
            const result2 = await target.chooseBool(`\u662F\u5426\u54CD\u5E94${get.translation(player)}\u7684\u53F7\u53EC\uFF0C\u6210\u4E3A\u8D77\u4E49\u519B\uFF1F`).forResult();
            if (result2.bool) {
              await lib.skill.xk_qiyijun.qiyi(target);
            } else {
              player.line(target, "green");
              await player.gainPlayerCard(target, "h", true);
            }
          }
        }
      }
    }
  },
  xkliaoluan: {
    global: "xkliaoluan_global",
    subSkill: {
      global: {
        enable: "phaseUse",
        filter(event, player) {
          if (!game.hasPlayer((current) => current.hasSkill("xkliaoluan"))) {
            return false;
          }
          if (!player.hasSkill("xk_qiyijun")) {
            return false;
          }
          if (player.hasSkill("xkliaoluan_used")) {
            return false;
          }
          return game.hasPlayer((current) => !current.hasSkill("xk_qiyijun") && player.inRange(current));
        },
        filterTarget(card, player, target) {
          return !target.hasSkill("xk_qiyijun") && player.inRange(target);
        },
        async content(event, trigger, player) {
          player.addSkill("xkliaoluan_used");
          await player.turnOver();
          await event.target.damage();
        },
        ai: {
          order: 1,
          result: {
            target: -1,
            player(player, target) {
              if (player.isTurnedOver()) {
                return 1;
              }
              return -1;
            }
          }
        }
      },
      used: {
        charlotte: true
      }
    }
  },
  xkhuaying: {
    trigger: {
      global: "dieAfter"
    },
    filter(event, player) {
      if (!event.player.hasSkill("xk_qiyijun")) {
        return false;
      }
      if (!event.source || event.source === event.player) {
        return false;
      }
      return game.hasPlayer((current) => current.hasSkill("xk_qiyijun"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => target.hasSkill("xk_qiyijun")).set("ai", (target) => {
        const player2 = get.player();
        let eff = get.attitude(player2, target);
        if (eff <= 0) {
          return 0;
        }
        if (target.isTurnedOver()) {
          eff *= 2;
        }
        if (target.isLinked()) {
          eff += 2;
        }
        if (target.hasSkill("xkliaoluan_used")) {
          eff += 2;
        }
        return eff;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (target.isTurnedOver()) {
        await target.turnOver(false);
      }
      if (target.isLinked()) {
        await target.link(false);
      }
      if (target.hasSkill("xkliaoluan_used")) {
        target.removeSkill("xkliaoluan_used");
      }
    }
  },
  xkjizhong: {
    locked: true,
    global: "xkjizhong_global",
    subSkill: {
      global: {
        trigger: { player: "phaseDrawBegin2" },
        forced: true,
        filter(event, player) {
          if (!player.hasSkill("xk_qiyijun")) {
            return false;
          }
          if (!game.hasPlayer((current) => current.hasSkill("xkjizhong"))) {
            return false;
          }
          return !event.numFixed;
        },
        async content(event, trigger, player) {
          trigger.num += game.countPlayer((current) => current.hasSkill("xkjizhong"));
        },
        mod: {
          globalFrom(from, to, distance) {
            if (!from.hasSkill("xk_qiyijun")) {
              return;
            }
            const num = game.countPlayer((current) => current.hasSkill("xkjizhong"));
            return distance - num;
          }
        }
      }
    }
  },
  //单福
  xkbimeng: {
    enable: "phaseUse",
    filter(event, player) {
      if (player.countCards("hs") < player.hp || player.hasSkill("xkbimeng_used")) {
        return false;
      }
      for (const i of lib.inpile) {
        const type = get.type(i);
        if ((type === "basic" || type === "trick") && event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        for (const name of lib.inpile) {
          if (name === "sha") {
            if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
              list.push(["\u57FA\u672C", "", "sha"]);
            }
            for (const nature of lib.inpile_nature) {
              if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
                list.push(["\u57FA\u672C", "", "sha", nature]);
              }
            }
          } else if (get.type(name) === "trick" && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
            list.push(["\u9526\u56CA", "", name]);
          } else if (get.type(name) === "basic" && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u5F0A\u8499", [list, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = _status.event.player;
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          filterCard: true,
          audio: "xkbimeng",
          popname: true,
          check(card) {
            return 8 - get.value(card);
          },
          selectCard() {
            const player2 = get.player();
            return player2.hp;
          },
          position: "hs",
          viewAs: { name: links[0][2], nature: links[0][3] },
          async precontent(event, trigger, player2) {
            player2.addTempSkill("xkbimeng_used", "phaseUseAfter");
          }
        };
      },
      prompt(links, player) {
        return `\u5C06${get.cnNumber(player.hp)}\u5F20\u724C\u5F53\u505A${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    ai: {
      fireAttack: true,
      skillTagFilter(player) {
        if (player.countCards("sh") < player.hp || player.hasSkill("xkbimeng_used")) {
          return false;
        }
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
      used: {
        charlotte: true
      }
    }
  },
  xkzhue: {
    groupSkill: "qun",
    usable: 1,
    trigger: {
      global: "useCard"
    },
    filter(event, player) {
      if (event.player.group !== "qun" || player.group !== "qun") {
        return false;
      }
      if (get.type(event.card) === "equip") {
        return false;
      }
      return true;
    },
    check(event, player) {
      var _a;
      if (get.attitude(player, event.player) <= 0) {
        return false;
      }
      if (!get.tag(event.card, "damage")) {
        return true;
      }
      if (!((_a = event.targets) == null ? void 0 : _a.length)) {
        return false;
      }
      let eff = 0;
      for (const target of event.targets) {
        eff += get.effect(target, event.card, event.player, player);
      }
      return eff >= 5;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.draw();
      trigger.directHit.addArray(game.players);
      player.when({ global: "useCardAfter" }).filter((evt) => evt.card === trigger.card).step(async (event2, trigger2, player2) => {
        if (game.hasPlayer2((current) => current.hasHistory("damage", (evt) => evt.card === trigger2.card))) {
          await player2.changeGroup("shu");
        }
      });
    }
  },
  xkfuzhu: {
    groupSkill: "shu",
    usable: 1,
    trigger: {
      global: "useCardAfter"
    },
    filter(event, player) {
      if (player.group !== "shu") {
        return false;
      }
      return player.countCards("he") && get.is.convertedCard(event.card);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill, trigger.player), "he").set("ai", (card) => {
        const player2 = get.player();
        const trigger2 = get.event().getTrigger();
        if (get.attitude(player2, trigger2.player) <= 0) {
          return 0;
        }
        if (get.type2(card) !== "trick") {
          return 4 - get.value(card);
        }
        return trigger2.player.getUseValue(card);
      }).forResult();
      event.result.targets = [trigger.player];
    },
    async content(event, trigger, player) {
      const { cards, targets } = event;
      player.$throw(get.position(cards[0]) === "e" ? cards[0] : 1, 1e3);
      game.log(player, "\u5C06", get.position(cards[0]) === "e" ? cards[0] : "#y\u4E00\u5F20\u624B\u724C", "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
      await player.lose(cards, ui.cardPile, "insert");
      game.updateRoundNumber();
      const cardx = game.cardsGotoOrdering(get.cards(4)).cards;
      const target = targets[0];
      await player.showCards(cardx, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u8F85\u4E3B\u3011`);
      const putback = [];
      for (const card of cardx) {
        if (get.type2(card) === "trick" && target.hasUseTarget(card)) {
          await target.chooseUseTarget(card, true);
        } else {
          putback.push(card);
        }
      }
      if (putback.length) {
        const next = player.chooseToMove("\u8F85\u4E3B\uFF1A\u70B9\u51FB\u6216\u62D6\u52A8\u5C06\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u6216\u724C\u5806\u5E95", true);
        next.set("list", [["\u724C\u5806\u9876", putback], ["\u724C\u5806\u5E95"]]);
        next.set("processAI", (list) => {
          const cards2 = list[0][1].slice(0).sort((a, b) => get.value(b) - get.value(a));
          return [cards2, []];
        });
        const result = await next.forResult();
        if (result == null ? void 0 : result.bool) {
          const top = result.moved[0];
          const bottom = result.moved[1];
          top.reverse();
          await game.cardsGotoPile(top.concat(bottom), ["top_cards", top], (event2, card) => {
            if (event2.top_cards.includes(card)) {
              return ui.cardPile.firstChild;
            }
            return null;
          });
          await game.delayx();
        }
      }
    }
  },
  //彭虎
  xkjuqian: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async content(event, trigger, player) {
      await lib.skill.xk_qiyijun.qiyi(player);
      if (game.hasPlayer((target) => target.getSeatNum() !== 1 && !target.hasSkill("xk_qiyijun") && target !== player)) {
        const result = await player.chooseTarget("\u805A\u9ED4\uFF1A\u4EE4\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u662F\u5426\u6210\u4E3A\u8D77\u4E49\u519B", [1, 2], true, (card, player2, target) => target.getSeatNum() !== 1 && !target.hasSkill("xk_qiyijun") && target !== player2).set("ai", (target) => Math.random()).forResult();
        if (result.bool && result.targets) {
          for (const target of result.targets) {
            const result2 = await target.chooseBool(`\u662F\u5426\u54CD\u5E94${get.translation(player)}\u7684\u53F7\u53EC\uFF0C\u6210\u4E3A\u8D77\u4E49\u519B\uFF1F`).forResult();
            if (result2.bool) {
              await lib.skill.xk_qiyijun.qiyi(target);
            } else {
              player.line(target, "green");
              await target.damage(player);
            }
          }
        }
      }
    }
  },
  xkkanpo: {
    trigger: {
      source: "damageSource"
    },
    filter(event, player) {
      if (!game.hasPlayer((current) => current.hasSkill("xk_qiyijun"))) {
        return false;
      }
      return !event.player.isIn() || event.player.hp <= player.hp;
    },
    forced: true,
    usable: 1,
    async content(event, trigger, player) {
      const num = game.countPlayer((current) => current.hasSkill("xk_qiyijun"));
      await player.draw(num);
    }
  },
  xkyizhong: {
    trigger: {
      global: "becomeQiyi"
    },
    filter(event, player) {
      return event.player.hujia < 5;
    },
    logTarget: "player",
    forced: true,
    async content(event, trigger, player) {
      await trigger.player.changeHujia(1, null, true);
    }
  },
  //崔廉
  xktanlu: {
    trigger: {
      global: "phaseBegin"
    },
    logTarget: "player",
    filter(event, player) {
      return event.player !== player;
    },
    check(event, player) {
      return get.attitude(player, event.player) < 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const num = Math.abs(target.hp - player.hp);
      let result;
      if (num === 0 || num > target.countCards("h")) {
        result = {
          index: 1
        };
      } else {
        result = await target.chooseControl("\u4EA4\u7ED9\u724C", "\u9020\u6210\u4F24\u5BB3").set("prompt", "\u8D2A\u8D42\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", [`\u4EA4\u7ED9${get.translation(player)}${get.cnNumber(num)}\u5F20\u624B\u724C`, `\u4EE4${get.translation(player)}\u5BF9\u4F60\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u4E00\u5F20\u624B\u724C`]).set("target", player).set("ai", () => {
          const { player: player2, target: target2 } = get.event();
          const eff1 = get.effect(player2, { name: "shunshou_copy2" }, target2, player2);
          const eff2 = get.damageEffect(player2, target2, player2) + get.effect(target2, { name: "guohe_copy2" }, player2, player2);
          if (eff1 >= eff2) {
            return "\u4EA4\u7ED9\u724C";
          }
          return "\u9020\u6210\u4F24\u5BB3";
        }).forResult();
      }
      if (result.index === 0) {
        await target.chooseToGive(player, "h", num, true);
      } else {
        await target.damage(player);
        await target.discardPlayerCard(player, "h", true);
      }
    }
  },
  xkjubian: {
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      return player.countCards("h") > player.hp;
    },
    forced: true,
    async content(event, trigger, player) {
      await player.chooseToDiscard("h", true, player.countCards("h") - player.hp, "allowChooseAll");
      trigger.cancel();
    }
  },
  //罗历
  xkjuluan: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async content(event, trigger, player) {
      await lib.skill.xk_qiyijun.qiyi(player);
      if (game.hasPlayer((target) => target.getSeatNum() !== 1 && !target.hasSkill("xk_qiyijun") && target !== player)) {
        const result = await player.chooseTarget("\u805A\u4E71\uFF1A\u4EE4\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u662F\u5426\u6210\u4E3A\u8D77\u4E49\u519B", [1, 2], true, (card, player2, target) => target.getSeatNum() !== 1 && !target.hasSkill("xk_qiyijun") && target !== player2).set("ai", (target) => Math.random()).forResult();
        if (result.bool && result.targets) {
          for (const target of result.targets) {
            const result2 = await target.chooseBool(`\u662F\u5426\u54CD\u5E94${get.translation(player)}\u7684\u53F7\u53EC\uFF0C\u6210\u4E3A\u8D77\u4E49\u519B\uFF1F`).forResult();
            if (result2.bool) {
              await lib.skill.xk_qiyijun.qiyi(target);
            } else {
              player.line(target, "green");
              await player.discardPlayerCard(target, "h", true);
            }
          }
        }
      }
    },
    group: "xkjuluan_damage",
    subSkill: {
      damage: {
        trigger: {
          source: "damageBegin1",
          player: "damageBegin3"
        },
        forced: true,
        filter(event, player, name) {
          const key = name === "damageBegin1" ? "sourceDamage" : "damage";
          return player.getHistory(key).length === 1;
        },
        async content(event, trigger, player) {
          trigger.num++;
        }
      }
    }
  },
  xkxianxing: {
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (!event.targets || event.targets.length !== 1) {
        return false;
      }
      if (event.target === player) {
        return false;
      }
      if (!event.card || !get.is.damageCard(event.card)) {
        return false;
      }
      return player.isPhaseUsing();
    },
    logTarget: "target",
    async content(event, trigger, player) {
      player.addTempSkill(`${event.name}_used`);
      player.addMark(`${event.name}_used`, 1, false);
      const num = player.countMark(`${event.name}_used`);
      await player.draw(num);
      if (num > 1) {
        player.when("useCardAfter").filter((evt) => evt.card === trigger.card).step(async () => {
          if (!game.hasPlayer2((current) => current.hasHistory("damage", (evt) => evt.card === trigger.card))) {
            const { index } = await player.chooseControl(`\u5931\u53BB${num - 1}\u70B9\u4F53\u529B`, "\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548").set("prompt", "\u9669\u884C\uFF1A\u9009\u62E9\u4E00\u9879").set("ai", () => {
              if (get.event().num > 1) {
                return 1;
              }
              return [0, 1].randomGet();
            }).set("num", num).forResult();
            if (index === 0) {
              await player.loseHp(num - 1);
            } else {
              player.tempBanSkill("xkxianxing");
            }
          }
        });
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u53D1\u52A8\u8FC7#\u6B21"
        }
      }
    }
  },
  xk_qiyijun: {
    charlotte: true,
    nopop: true,
    forced: true,
    trigger: {
      player: "phaseEnd"
    },
    filter(event, player) {
      if (player.hasHistory("sourceDamage", (evt) => evt.player && !evt.player.hasSkill("xk_qiyijun"))) {
        return false;
      }
      if (player.hasHistory("useCard", (evt) => {
        var _a;
        return evt.card.name === "sha" && ((_a = evt.targets) == null ? void 0 : _a.some((target) => !target.hasSkill("xk_qiyijun")));
      })) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      const result = await player.chooseControl("\u5931\u53BB\u201C\u8D77\u4E49\u519B\u201D", "\u5931\u53BB1\u70B9\u4F53\u529B").set("prompt", "\u8D77\u4E49\u519B\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", ["\u5931\u53BB\u201C\u8D77\u4E49\u519B\u201D\u5E76\u5F03\u7F6E\u6240\u6709\u624B\u724C", "\u5931\u53BB1\u70B9\u4F53\u529B"]).set("ai", () => {
        if (player.hp <= 1) {
          return "\u5931\u53BB\u201C\u8D77\u4E49\u519B\u201D";
        }
        return ["\u5931\u53BB\u201C\u8D77\u4E49\u519B\u201D", "\u5931\u53BB1\u70B9\u4F53\u529B"].randomGet();
      }).forResult();
      if (result.index === 0) {
        await lib.skill.xk_qiyijun.unQiyi(player);
        const hs = player.getDiscardableCards(player, "h");
        if (hs.length) {
          await player.discard(hs);
        }
      } else {
        await player.loseHp();
      }
    },
    mod: {
      cardUsable(card, player, num) {
        if (card.name === "sha") {
          return num + 1;
        }
      }
    },
    global: "xk_qiyijun_effect",
    qiyi(player) {
      player.addSkill("xk_qiyijun");
      player.markSkillCharacter("xk_qiyijun", "shibing1", "\u8D77\u4E49\u519B", "\u5DF2\u51B3\u5B9A\u8D77\u4E49<br>\u672A\u8D77\u4E49\u7684\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6B21\u6570+1");
      const next = game.createEvent("becomeQiyi");
      next.player = player;
      next.setContent("emptyEvent");
      return next;
    },
    unQiyi(player) {
      player.removeSkill("xk_qiyijun");
      const next = game.createEvent("removeQiyi");
      next.player = player;
      next.setContent("emptyEvent");
      return next;
    },
    subSkill: {
      effect: {
        trigger: {
          player: "useCard"
        },
        filter(event, player) {
          var _a;
          if (!player.isPhaseUsing() || event.card.name !== "sha") {
            return false;
          }
          player._countPrenum = true;
          const num = player.getCardUsable("sha");
          delete player._countPrenum;
          if (num >= 0) {
            return false;
          }
          return (_a = event.targets) == null ? void 0 : _a.some((target) => target.hasSkill("xk_qiyijun"));
        },
        charlotte: true,
        direct: true,
        async content(event, trigger, player) {
          if (!player.getStorage("xk_qiyijun").length) {
            player.when({ global: ["phaseBefore", "phaseAfter", "phaseUseBefore", "phaseUseAfter"] }).step(async () => {
              player.unmarkAuto("xk_qiyijun", player.getStorage("xk_qiyijun"));
            });
          }
          player.markAuto(
            "xk_qiyijun",
            trigger.targets.filter((target) => target.hasSkill("xk_qiyijun"))
          );
        },
        mod: {
          cardUsable(card, player, num) {
            if (player._countPrenum || player.hasSkill("xk_qiyijun")) {
              return;
            }
            if (card.name === "sha") {
              return num + game.countPlayer((current) => current.hasSkill("xk_qiyijun"));
            }
          },
          playerEnabled(card, player, target) {
            if (card.name !== "sha") {
              return;
            }
            player._countPrenum = true;
            const num = player.getCardUsable(card);
            delete player._countPrenum;
            if (num > 0) {
              return;
            }
            if (game.checkMod(card, player, target, false, "cardUsableTarget", player)) {
              return;
            }
            if (player.getStorage("xk_qiyijun").includes(target)) {
              return false;
            }
            if (!target.hasSkill("xk_qiyijun")) {
              return false;
            }
          }
        }
      }
    }
  }
};
var offline_piracyE_xk_default = skills;
export {
  offline_piracyE_xk_default as default
};
