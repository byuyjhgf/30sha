import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //【众】
  hm_zhong_heart_skill: {
    equipSkill: true,
    forced: true,
    trigger: {
      player: "damageEnd"
    },
    async content(event, trigger, player) {
      player.addSkill("hm_zhong_heart_skill_buff");
      player.addMark("hm_zhong_heart_skill_buff", player.countCards("e", { name: "hm_zhong_heart" }));
    },
    subSkill: {
      buff: {
        charlotte: true,
        mod: {
          attackRange(player, num) {
            return num + player.countMark("hm_zhong_heart_skill_buff");
          },
          targetInRange(card) {
            if (card.name === "sha") {
              return true;
            }
          }
        }
      }
    }
  },
  hm_zhong_diamond_skill: {
    equipSkill: true,
    forced: true,
    trigger: {
      player: "damageEnd"
    },
    async content(event, trigger, player) {
      await player.draw(2 * player.countCards("e", { name: "hm_zhong_diamond" }));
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
            const num = target.countCards("e", { name: "hm_zhong_diamond" });
            if (target.hp >= 4) {
              return [1, num * 2];
            }
            if (target.hp === 3) {
              return [1, num * 1.5];
            }
            if (target.hp === 2) {
              return [1, num * 0.5];
            }
          }
        }
      }
    }
  },
  hm_zhong_club_skill: {
    equipSkill: true,
    forced: true,
    trigger: {
      player: "damageEnd"
    },
    async content(event, trigger, player) {
      player.addSkill("hm_zhong_club_skill_buff");
      player.addMark("hm_zhong_club_skill_buff", player.countCards("e", { name: "hm_zhong_club" }));
    },
    subSkill: {
      buff: {
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("hm_zhong_club_skill_buff");
          }
        }
      }
    }
  },
  hm_zhong_spade_skill: {
    equipSkill: true,
    forced: true,
    trigger: {
      player: "damageEnd"
    },
    async content(event, trigger, player) {
      player.addSkill("hm_zhong_spade_skill_buff");
      player.addMark("hm_zhong_spade_skill_buff", player.countCards("e", { name: "hm_zhong_spade" }));
    },
    subSkill: {
      buff: {
        charlotte: true,
        mod: {
          globalFrom(from, to, current) {
            return current - from.countMark("hm_zhong_club_skill_buff");
          },
          globalTo(from, to, current) {
            return current + to.countMark("hm_zhong_club_skill_buff");
          }
        }
      }
    }
  },
  //白绕
  hm_huoyin: {
    mod: {
      cardUsableTarget(card, player, target, result) {
        if (player.inRange(target) && target.inRange(player)) {
          if (card.name === "sha") {
            return true;
          }
        }
      }
    },
    group: "hm_huoyin_damageSource",
    subSkill: {
      damageSource: {
        trigger: {
          source: "damageSource"
        },
        filter(event) {
          const { source, player } = event;
          return player.inRange(source) && source.inRange(player);
        },
        forced: true,
        async content(event, trigger, player) {
          await player.draw();
          await trigger.player.chooseToUse("\u3010\u7978\u5F15\u3011\uFF1A\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u724C\uFF1F");
        }
      }
    }
  },
  //唐周
  hm_jukou: {
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    subSkill: {
      sha: {
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            if (card.name === "sha") {
              return false;
            }
          }
        }
      },
      handcard: {
        charlotte: true,
        mod: {
          cardEnabled(card) {
            if (get.position(card) === "h") {
              return false;
            }
          }
        }
      }
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const name = get.translation(target.name);
      const dialog = [
        "\u8BF7\u9009\u62E9\u4E00\u9879",
        [
          [
            ["draw", `\u4EE4${name}\u6478\u4E00\u5F20\u724C`],
            ["gain", `\u4EE4${name}\u83B7\u5F97\u6B66\u5C06\u724C\u4E0A\u6240\u6709\u7684\u724C`]
          ],
          "textbutton"
        ]
      ];
      const next = player.chooseButton(dialog, true);
      next.set("ai", (button) => Math.random());
      next.set("targetx", target);
      next.set("filterButton", (button) => {
        const evt = _status.event;
        const { targetx } = evt;
        if (button.link === "gain") {
          return targetx.countCards("xs", (card) => !card._cardid) > 0;
        }
        return true;
      });
      const result = await next.forResult();
      if (result.bool) {
        switch (result.links[0]) {
          case "gain":
            await target.gain(
              target.getCards("xs", (card) => !card._cardid),
              "draw"
            );
            target.addTempSkill("hm_jukou_handcard");
            break;
          case "draw":
            await target.draw();
            target.addTempSkill("hm_jukou_sha");
            break;
        }
      }
    },
    ai: {
      order: 1,
      result: {
        target: 1
      },
      threaten: 1.5
    }
  },
  hm_weichenn: {
    limited: true,
    enable: "phaseUse",
    filterTarget: lib.filter.notMe,
    selectTarget: 2,
    targetprompt: ["\u5C55\u793A\u624B\u724C", "\u6478\u724C"],
    complexTarget: true,
    multitarget: true,
    async content(event, trigger, player) {
      const { targets } = event;
      player.awakenSkill(event.name);
      await player.showCards(targets[0].getCards("h"));
      await game.asyncDraw([player, targets[1]], 3);
      for (const target of targets) {
        target.addTempSkill("hm_weichenn_buff");
      }
      while (true) {
        const list = targets[0].getCards("h", (card) => get.is.damageCard(card));
        if (!list.some((card) => targets[0].canUse(card, targets[1], true))) {
          break;
        }
        const next2 = await targets[0].chooseToUse(
          function(card, player2, event2) {
            const bool = get.is.damageCard(card);
            if (!bool) {
              return false;
            }
            return lib.filter.cardEnabled.apply(this, arguments);
          },
          `\u8FDD\u8C36\uFF1A\u5BF9${get.translation(targets[1])}\u4F7F\u7528\u4E00\u5F20\u4F24\u5BB3\u724C`
        ).set("complexSelect", true).set("filterTarget", function(card, player2, target) {
          if (target !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.targetEnabled.apply(this, arguments);
        }).set("sourcex", targets[1]).set("forced", true);
        const result2 = await next2.forResult();
        if (!(result2 == null ? void 0 : result2.bool)) {
          break;
        }
      }
    },
    subSkill: {
      buff: {
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            return Infinity;
          }
        }
      }
    }
  },
  //浮云
  hm_shuiqu: {
    trigger: { global: "phaseDiscardBegin" },
    forced: true,
    filter(event, player) {
      const hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      return hs.every((card) => lib.filter.cardDiscardable(card, player, "hm_shuiqu"));
    },
    async content(event, trigger, player) {
      await player.chooseToDiscard(true, "h", player.countCards("h"));
      let result;
      if (player.isDamaged()) {
        result = await player.chooseControl("baonue_hp", "baonue_maxHp", (event2, player2) => {
          if (player2.hp === player2.maxHp) {
            return "baonue_maxHp";
          }
          if (player2.hp < player2.maxHp - 1 || player2.hp <= 2) {
            return "baonue_hp";
          }
          return "baonue_hp";
        }).set("prompt", "\u968F\u53BB\uFF1A\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u52A01\u70B9\u4F53\u529B\u4E0A\u9650").forResult();
      } else {
        result = { control: "baonue_maxHp" };
      }
      if (!(result == null ? void 0 : result.control)) {
        return;
      }
      if (result.control === "baonue_hp") {
        await player.recover();
      } else {
        await player.gainMaxHp();
      }
    }
  },
  hm_yure: {
    limited: true,
    trigger: {
      player: "loseAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a, _b, _c;
      if (event.type !== "discard" || event.getlx === false || !game.hasPlayer((current) => player !== current)) {
        return false;
      }
      return (_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.someInD("d");
    },
    async cost(event, trigger, player) {
      const cards = trigger.getl(player).cards2.filterInD("d");
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt(event.skill), `\u5C06${get.translation(cards)}\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272`).set("ai", (target) => {
        const { player: player2, cards: cards2 } = get.event();
        if (cards2.length < 3) {
          return 0;
        }
        let att = get.attitude(player2, target);
        if (att < 3) {
          return 0;
        }
        if (target.hasSkillTag("nogain")) {
          att /= 10;
        }
        if (target.hasJudge("lebu")) {
          att /= 5;
        }
        if (target.hasSha() && cards2.some((card) => card.name === "sha")) {
          att /= 5;
        }
        if (target.needsToDiscard(1) && cards2.some((card) => card.name === "wuxie")) {
          att /= 5;
        }
        return att / (1 + get.distance(player2, target, "absolute"));
      }).set("cards", cards).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.awakenSkill(event.name);
      await target.gain(trigger.getl(player).cards2.filterInD("d"), "gain2").set("giver", player);
    }
  },
  //陶升
  hm_zhannei: {
    limited: true,
    enable: "phaseUse",
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addTempSkill("hm_zhannei_distance", { player: "dying" });
      player.storage.hm_zhannei_distance = event.targets[0];
    },
    subSkill: {
      distance: {
        charlotte: true,
        onremove: true,
        mod: {
          globalFrom(from, to) {
            if (from.storage.hm_zhannei_distance === to) {
              return -Infinity;
            }
          }
        }
      }
    }
  },
  hm_qianwei: {
    enable: "phaseUse",
    usable: 1,
    discard: false,
    filter(event, player) {
      return player.countCards("he", (card) => !get.is.damageCard(card));
    },
    filterCard(card) {
      return !get.is.damageCard(card);
    },
    position: "he",
    selectCard: [1, Infinity],
    filterTarget(_, player, target) {
      return player.distanceTo(target) === 1;
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      const { cards, target } = event;
      await player.showCards(cards);
      await player.give(cards, target, true);
      await player.draw(cards.length);
      const list = [].concat(cards);
      while (true) {
        if (!list.some((card) => target.hasUseTarget(card))) {
          break;
        }
        const next2 = target.chooseCardButton(list);
        next2.set("prompt", "\u9009\u62E9\u4E00\u5F20\u724C\u4F7F\u7528\u4E4B");
        next2.set("filterButton", (button) => get.player().hasUseTarget(button.link));
        const result2 = await next2.forResult();
        if (result2 == null ? void 0 : result2.bool) {
          list.removeArray(result2.links);
          await target.chooseUseTarget(result2.links[0]);
        } else {
          break;
        }
      }
    }
  },
  //于毒
  hm_dafu: {
    trigger: { player: "useCardToPlayered" },
    prompt2(event, player) {
      const target = event.target;
      return `\u4EE4${get.translation(target)}\u6478\u4E00\u5F20\u724C\u5E76\u4EE4\u5176\u4E0D\u80FD\u54CD\u5E94\u6B64\u724C\uFF1F`;
    },
    filter(event, player) {
      return get.is.damageCard(event.card);
    },
    check(event, player) {
      return get.attitude(player, event.target) < 0;
    },
    logTarget: "target",
    async content(event, trigger, player) {
      await trigger.target.draw();
      trigger.getParent().directHit.add(trigger.target);
    }
  },
  hm_jipin: {
    trigger: {
      source: "damageSource"
    },
    filter(event, player) {
      return event.player.countCards("h") > player.countCards("h");
    },
    async cost(event, trigger, player) {
      const next = player.gainPlayerCard(trigger.player, "h");
      const result = await next.forResult();
      event.result = {
        bool: result.bool,
        cards: result.cards,
        targets: [trigger.player]
      };
    },
    async content(event, trigger, player) {
      const next = player.chooseCardTarget();
      next.set("prompt", "\u5C06\u6B64\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272");
      next.set("cardx", event.cards[0]);
      next.set("filterCard", (card) => {
        const evt = _status.event;
        return card === evt.cardx;
      });
      next.set("filterTarget", lib.filter.notMe);
      const result = await next.forResult();
      if (result.bool) {
        player.give(result.cards, result.targets[0], false);
      }
    }
  },
  //南华老仙
  hm_tianshu: {
    audio: "tianshu",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.countCards("he") && !game.hasPlayer((current) => current.countCards("ej", "taipingyaoshu"));
    },
    async cost(event, trigger, player) {
      const next = player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard: true,
        filterTarget(card, player2, target) {
          return target.canEquip("taipingyaoshu");
        },
        position: "he",
        ai1(card) {
          return 5 - get.value(card);
        },
        ai2(target) {
          const player2 = _status.event.player;
          if (get.attitude(player2, target) > 0 && !target.hasEmptySlot(2)) {
            return 0;
          }
          return get.attitude(player2, target);
        }
      });
      const result = await next.forResult();
      event.result = result;
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      let card;
      player.discard(event.cards);
      if (!lib.inpile.includes("taipingyaoshu")) {
        lib.inpile.push("taipingyaoshu");
        card = game.createCard2("taipingyaoshu", "heart", 3);
      } else {
        card = get.cardPile((card2) => card2.name === "taipingyaoshu");
      }
      if (card) {
        target.equip(card);
      }
    }
  },
  hm_yufeng: {
    usable: 1,
    enable: "phaseUse",
    async content(event, trigger, player) {
      var _a, _b;
      const next = player.judge((card) => {
        if (["diamond", "club"].includes(get.suit(card))) {
          return 2;
        }
        return 0;
      });
      const { suit } = await next.forResult();
      switch (suit) {
        case "spade":
          {
            if (!game.hasPlayer((current) => player !== current)) {
              return;
            }
            const result = await player.chooseTarget("\u3010\u5FA1\u98CE\u3011\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8DF3\u8FC7\u5176\u4E0B\u4E2A\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5", lib.filter.notMe, true).set("ai", (target) => {
              const player2 = get.player();
              const att = get.attitude(player2, target);
              return att * lib.skill.yijin.getValue(player2, "yijin_jinmi", target);
            }).forResult();
            if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
              const {
                targets: [target]
              } = result;
              target.skip("phaseUse");
              target.skip("phaseDiscard");
              target.addTempSkill(`${event.name}_skipUse`, { player: ["phaseUseSkipped", "phaseDiscardSkipped"] });
              game.log(target, "\u8DF3\u8FC7\u5176\u4E0B\u4E2A\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5");
            }
          }
          break;
        case "heart":
          {
            if (!game.hasPlayer((current) => player !== current)) {
              return;
            }
            const result = await player.chooseTarget("\u3010\u5FA1\u98CE\u3011\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8DF3\u8FC7\u5176\u4E0B\u4E2A\u56DE\u5408\u7684\u6478\u724C\u9636\u6BB5", lib.filter.notMe, true).set("ai", (target) => {
              const player2 = get.player();
              const att = get.attitude(player2, target);
              return att * lib.skill.yijin.getValue(player2, "yijin_yongbi", target);
            }).forResult();
            if ((result == null ? void 0 : result.bool) && ((_b = result == null ? void 0 : result.targets) == null ? void 0 : _b.length)) {
              const {
                targets: [target]
              } = result;
              target.skip("phaseDraw");
              target.addTempSkill(`${event.name}_skipDraw`, { player: "phaseDrawSkipped" });
              game.log(target, "\u8DF3\u8FC7\u5176\u4E0B\u4E2A\u56DE\u5408\u7684\u6478\u724C\u9636\u6BB5");
            }
          }
          break;
        case "diamond":
        case "club":
          await player.draw();
          if (!player.getStat().skill.hm_yufeng) {
            return;
          }
          delete player.getStat().skill.hm_yufeng;
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u5FA1\u98CE\u3011");
          break;
      }
    },
    ai: {
      order: 13,
      result: { player: 1 },
      threaten: 1.5
    },
    subSkill: {
      skipDraw: {
        charlotte: true,
        mark: true,
        intro: { content: "\u8DF3\u8FC7\u4E0B\u56DE\u5408\u7684\u6478\u724C\u9636\u6BB5" }
      },
      skipUse: {
        charlotte: true,
        mark: true,
        intro: { content: "\u8DF3\u8FC7\u4E0B\u56DE\u5408\u7684\u51FA\u724C\u548C\u5F03\u724C\u9636\u6BB5" }
      }
    }
  },
  //卜巳
  hm_weiluan: {
    trigger: {
      player: ["phaseZhunbeiBegin", "phaseDrawBegin2", "phaseUseBegin"]
    },
    forced: true,
    filter(event, player, triggername) {
      if (triggername === "phaseDrawBegin2") {
        return !event.numFixed;
      }
      return true;
    },
    async content(event, trigger, player) {
      const next = player.judge((card) => {
        const suit2 = get.suit(card);
        if (suit2 === "spade") {
          return 4;
        }
        return 0;
      });
      next.judge2 = (result) => result.bool === false;
      const { suit } = await next.forResult();
      if (suit === "spade") {
        switch (event.triggername) {
          case "phaseZhunbeiBegin":
            player.addTempSkill("hm_weiluan_attackRange");
            break;
          case "phaseDrawBegin2":
            trigger.num++;
            break;
          case "phaseUseBegin":
            player.addTempSkill("hm_weiluan_sha");
            break;
        }
      }
    },
    subSkill: {
      attackRange: {
        charlotte: true,
        mod: {
          attackRange(player, num) {
            return num++;
          }
        }
      },
      sha: {
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + 1;
            }
          }
        }
      }
    }
  },
  hm_tianpan: {
    trigger: {
      player: "judgeEnd"
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.result.suit === "spade") {
        if (get.position(trigger.result.card, true) === "o") {
          await player.gain(trigger.result.card, "gain2");
        }
        const { control } = await player.chooseControl("baonue_hp", "baonue_maxHp", (event2, player2) => {
          if (player2.hp === player2.maxHp) {
            return "baonue_maxHp";
          }
          if (player2.hp < player2.maxHp - 1 || player2.hp <= 2) {
            return "baonue_hp";
          }
          return "baonue_hp";
        }).set("prompt", "\u5929\u5224\uFF1A\u6062\u590D1\u70B9\u4F53\u529B\u6216\u52A01\u70B9\u4F53\u529B\u4E0A\u9650").forResult();
        if (control === "baonue_hp") {
          await player.recover();
        } else {
          await player.gainMaxHp(true);
        }
      } else {
        const { control } = await player.chooseControl("baonue_hp", "baonue_maxHp", (event2, player2) => {
          if (player2.hp === player2.maxHp) {
            return "baonue_hp";
          }
          if (player2.hp < player2.maxHp - 1 || player2.hp <= 2) {
            return "baonue_maxHp";
          }
          return "baonue_hp";
        }).set("prompt", "\u5929\u5224\uFF1A\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650").forResult();
        if (control === "baonue_hp") {
          await player.loseHp();
        } else {
          await player.loseMaxHp(true);
        }
      }
    }
  },
  hm_gaiming: {
    usable: 1,
    trigger: {
      player: "judge"
    },
    filter(event, player) {
      const card = player.judging[0];
      return get.suit(card, player) !== "spade";
    },
    prompt2: "\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u4EE3\u66FF\u5224\u5B9A\u724C",
    async content(event, trigger, player) {
      const card = get.cards(1)[0];
      await player.respond([card], "hm_gaiming", "highlight", "noOrdering");
      if (player.judging[0].clone) {
        player.judging[0].clone.classList.remove("thrownhighlight");
        game.broadcast((card2) => {
          if (card2.clone) {
            card2.clone.classList.remove("thrownhighlight");
          }
        }, player.judging[0]);
        game.addVideo("deletenode", player, get.cardsInfo([player.judging[0].clone]));
      }
      await game.cardsDiscard(player.judging[0]);
      player.judging[0] = card;
      trigger.orderingCards.add(card);
      game.log(player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", card);
      await game.delay(2);
    }
  },
  //珪固
  hm_tuntian: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    async content(event, trigger, player) {
      player.addTempSkill("hm_tuntian_temp", { player: "hm_qianjunAfter" });
      player.addMark("hm_tuntian_temp", 1, false);
    },
    subSkill: {
      temp: {
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("hm_tuntian_temp");
          }
        },
        trigger: {
          player: ["phaseDrawBegin2", "damageBegin3"]
        },
        forced: true,
        filter(event, player) {
          if (event.name === "phaseDraw") {
            return !event.numFixed;
          }
          return game.getGlobalHistory("everything", (evt) => evt.name === "damage" && evt.player === player).indexOf(event) === 0;
        },
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
        },
        onremove: true,
        mark: true,
        intro: { content: "\u672C\u5C40\u6E38\u620F\u7684\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570\u3001\u624B\u724C\u4E0A\u9650\u3001\u672C\u56DE\u5408\u9996\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+#" }
      }
    }
  },
  hm_qianjun: {
    limited: true,
    enable: "phaseUse",
    seatRelated: "changeSeat",
    skillAnimation: true,
    animationColor: "orange",
    derivation: "olluanji",
    filter(event, player) {
      return player.countCards("e");
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.awakenSkill(event.name);
      await target.gain(player.getCards("e"), "gain2").set("giver", player);
      game.broadcastAll(
        (target1, target2) => {
          game.swapSeat(target1, target2);
        },
        player,
        target
      );
      await player.recover();
      await player.addSkills("olluanji");
    },
    ai: {
      order: 13,
      result: {
        player: 1,
        target: 2
      },
      threaten: 1.5
    }
  },
  //神朱儁
  hm_cheji: {
    usable: 1,
    enable: "phaseUse",
    filterCard: lib.filter.cardRecastable,
    selectCard: [1, Infinity],
    position: "he",
    discard: false,
    prompt: "\u91CD\u94F8\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u91CD\u94F8\u7B49\u91CF\u5F20\u624B\u724C",
    filterTarget: lib.filter.notMe,
    allowChooseAll: true,
    async content(event, trigger, player) {
      const { cards, targets } = event;
      await player.recast(cards);
      const target = targets[0];
      const next = target.chooseCard(`\u9009\u62E9\u91CD\u94F8${cards.length}\u5F20\u724C`, "h", cards.length, true, (card, player2) => player2.canRecast(card), "allowChooseAll").set("ai", (card) => 6.5 - get.value(card));
      const result = await next.forResult();
      if (result.bool) {
        await target.recast(result.cards);
        const cardname = result.cards.map((c) => c.name).unique();
        if (cardname.includes("sha")) {
          await target.damage("fire", player);
        }
        if (cardname.includes("shan") && target.hasUseTarget({ name: "sha", isCard: true })) {
          const next2 = player.chooseTarget(`\u64A4\u51FB\uFF1A\u8BF7\u9009\u62E9${get.translation(target)}\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807`, true);
          next2.set("filterTarget", (card, player2, targetx) => lib.filter.filterTarget({ name: "sha", isCard: true }, get.event().target, targetx));
          next2.set("ai", (targetx) => get.effect(targetx, { name: "sha", isCard: true }, get.event().target, get.player()));
          next2.set("target", target);
          const result2 = await next2.forResult();
          if (result2.bool) {
            await target.chooseUseTarget({ name: "sha", isCard: true }, true, result2.targets);
          }
        }
        if (cardname.includes("tao")) {
          await game.asyncDraw([player, target], 2);
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player: 1
      },
      threaten: 1.5
    }
  },
  hm_daicui: {
    trigger: {
      global: "useCardToPlayered"
    },
    filter(event, player) {
      if (_status.currentPhase !== player || !get.discarded().length) {
        return false;
      }
      return event.card.name === "sha" && event.card.hasNature();
    },
    forced: true,
    async content(event, trigger, player) {
      const { target } = trigger;
      const discarded = get.discarded();
      const min = Math.max(0, discarded.length);
      const next = target.chooseCard("he", [min, Infinity], true);
      next.set("prompt2", "\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u76F4\u5230\u56DE\u5408\u7ED3\u675F");
      const { bool, cards } = await next.forResult();
      if (bool) {
        target.addSkill("hm_daicui_expansion");
        target.addToExpansion("giveAuto", cards, target).gaintag.add("hm_daicui_expansion");
        trigger.getParent().baseDamage++;
      }
    },
    subSkill: {
      expansion: {
        trigger: {
          global: "phaseEnd"
        },
        forced: true,
        popup: false,
        charlotte: true,
        filter(event, player) {
          return player.getExpansions("hm_daicui_expansion").length > 0;
        },
        async content(event, trigger, player) {
          const cards = player.getExpansions("hm_daicui_expansion");
          await player.gain(cards, "draw");
          game.log(player, `\u6536\u56DE\u4E86${get.cnNumber(cards.length)}\u5F20\u201C\u6020\u6467\u201D\u724C`);
          player.removeSkill("hm_daicui_expansion");
        },
        intro: {
          markcount: "expansion",
          mark(dialog, storage, player) {
            const cards = player.getExpansions("hm_daicui_expansion");
            if (player.isUnderControl(true)) {
              dialog.addAuto(cards);
            } else {
              return `\u5171\u6709${get.cnNumber(cards.length)}\u5F20\u724C`;
            }
          }
        }
      }
    }
  },
  hm_kuixiang: {
    trigger: {
      global: "dyingAfter"
    },
    prompt2(event, player) {
      return `\u5BF9${get.translation(event.player.name)}\u9020\u62101\u70B9\u4F24\u5BB3`;
    },
    filter(event, player) {
      if (event.player === player || !event.player.isIn()) {
        return false;
      }
      return !player.getStorage("hm_kuixiang_used").includes(event.player);
    },
    onremove(player) {
      player.removeSkill("hm_kuixiang_used");
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) < 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      player.addSkill("hm_kuixiang_used");
      player.markAuto("hm_kuixiang_used", [target]);
      await target.damage(player);
      if (game.getGlobalHistory("everything", (evt) => {
        var _a;
        if (evt.name !== "die" || evt.player !== target) {
          return false;
        }
        return ((_a = evt.reason) == null ? void 0 : _a.getParent()) === event;
      }).length > 0 && target.isDead()) {
        const next = player.chooseBool("\u3016\u6E83\u964D\u3017\uFF1A\u662F\u5426\u6478\u4E09\u5F20\u724C\uFF1F");
        const { bool } = await next.forResult();
        if (bool) {
          await player.draw(3);
        }
      }
    },
    subSkill: {
      used: {
        intro: {
          content: "\u5DF2\u5BF9$\u53D1\u52A8\u8FC7\u3016\u6E83\u964D\u3017"
        },
        charlotte: true,
        onremove: true
      }
    }
  },
  //神皇甫嵩---配音来自b站up主孤独妙妙
  hm_shice: {
    audio: 2,
    zhuanhuanji: true,
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        if (!storage) {
          return "\u5F53\u4F60\u53D7\u5230\u5C5E\u6027\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u7684\u6280\u80FD\u6570\u4E0D\u5927\u4E8E\u4F24\u5BB3\u6765\u6E90\uFF0C\u4F60\u53EF\u4EE5\u9632\u6B62\u6B64\u4F24\u5BB3\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u706B\u653B\u3011\u3002";
        }
        return "\u5F53\u4F60\u4E0D\u56E0\u6B64\u6280\u80FD\u4F7F\u7528\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u5F03\u7F6E\u88C5\u5907\u533A\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u6B64\u724C\u989D\u5916\u7ED3\u7B97X\u6B21\uFF08X\u4E3A\u5176\u88C5\u5907\u533A\u7684\u724C\u6570\uFF09\u3002";
      }
    },
    trigger: { player: ["damageBegin4", "useCardToPlayered"] },
    filter(event, player) {
      var _a;
      const storage = player.storage.hm_shice;
      if (!storage && event.name === "damage") {
        const { source } = event;
        if (!source) {
          return false;
        }
        return event.hasNature() && lib.skill.jsrgjuxia.countSkill(source) >= lib.skill.jsrgjuxia.countSkill(player);
      } else if (storage && event.name === "useCardToPlayered") {
        return event.getParent(3).name !== "hm_shice" && ((_a = event.targets) == null ? void 0 : _a.length) === 1 && event.targets[0].countCards("e");
      }
      return false;
    },
    async cost(event, trigger, player) {
      const { source, target, card, nature } = trigger;
      if (trigger.name === "damage") {
        event.result = await player.chooseBool(get.prompt(event.skill), "\u9632\u6B62\u6B64\u4F24\u5BB3\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u706B\u653B\u3011").set("choice", get.damageEffect(player, source, player, nature) < 0).forResult();
      } else {
        const { bool } = await player.chooseBool(get.prompt(event.skill, target), "\u4EE4\u5176\u5F03\u7F6E\u88C5\u5907\u533A\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u6B64\u724C\u989D\u5916\u7ED3\u7B97X\u6B21\uFF08X\u4E3A\u5176\u88C5\u5907\u533A\u7684\u724C\u6570\uFF09").set("choice", get.effect(target, card, player, player) > 0).forResult();
        event.result = {
          bool,
          targets: [target]
        };
      }
    },
    async content(event, trigger, player) {
      player.changeZhuanhuanji(event.name);
      if (trigger.name === "damage") {
        trigger.cancel();
        const huogong = get.autoViewAs({ name: "huogong", isCard: true });
        if (player.hasUseTarget(huogong)) {
          await player.chooseUseTarget(huogong, true);
        }
      } else {
        const { target, card } = trigger;
        if (target.countCards("e")) {
          await target.chooseToDiscard("e", [1, Infinity], `\u5F03\u7F6E\u88C5\u5907\u533A\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E${get.translation(card)}\u989D\u5916\u7ED3\u7B97X\u6B21\uFF08X\u4E3A\u4F60\u88C5\u5907\u533A\u7684\u724C\u6570\uFF09`, "allowChooseAll").set("ai", (card2) => {
            if (get.event().goon) {
              return 0;
            }
            return 7 - get.value(card2);
          }).set("goon", get.effect(target, card, player, target) > 0);
        }
        const num = target.countCards("e");
        if (!num) {
          return;
        }
        trigger.getParent().effectCount += num;
        game.log(card, `\u989D\u5916\u7ED3\u7B97${num}\u6B21`);
      }
    }
  },
  //看不懂，破怠了
  hm_podai: {
    audio: 2,
    trigger: { global: ["phaseBegin", "phaseEnd"] },
    filter(event, player) {
      const storage = player.getStorage("hm_podai_round");
      if (!event.player.isIn() || storage.length > 1) {
        return false;
      }
      return !storage.includes("draw") || !storage.includes("disable") && lib.skill.hm_podai.getSkills(event.player).length;
    },
    infoTranslationIncludesString(skill, list, player) {
      const text = get.skillInfoTranslation(skill, player);
      return list.some((key) => text.includes(key));
    },
    derivation: "hm_podai_faq",
    getSkills(player) {
      return player.getSkills(null, false, true).filter((skill) => {
        const info = get.info(skill);
        const list = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].concat(["\u96F6", "\u4E00", "\u4E8C", "\u4E24", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B", "\u4E5D", "\u5341"]).concat(["\u58F9", "\u8D30", "\u53C1", "\u8086", "\u4F0D", "\u9646", "\u67D2", "\u634C", "\u7396", "\u62FE", "\u4F70", "\u4EDF", "\u4E07", "\u4EBF"]).concat(get.cardTranslation((c) => get.type(c) === "basic"));
        if (!info || info.charlotte || info.persevereSkill) {
          return false;
        }
        return lib.skill.hm_podai.infoTranslationIncludesString(skill, list, player);
      });
    },
    async cost(event, trigger, player) {
      var _a;
      const { player: target } = trigger;
      const storage = player.getStorage("hm_podai_round");
      const name = get.translation(target);
      const dialog = [
        "\u8BF7\u9009\u62E9\u4E00\u9879",
        [
          [
            ["disable", `\u4EE4${name}\u63CF\u8FF0\u4E2D\u542B\u6709\u57FA\u672C\u724C\u540D\u6216\u6570\u5B57\u7684\u4E00\u4E2A\u6280\u80FD\u5931\u6548`],
            ["draw", `\u4EE4${name}\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002`]
          ],
          "textbutton"
        ]
      ];
      const next = player.chooseButton(dialog);
      next.set("ai", (button) => {
        const { player: player2, target: target2 } = get.event();
        const { link } = button;
        if (link === "disable") {
          return -(get.threaten(target2, player2) * get.attitude(player2, target2));
        }
        if (get.attitude(player2, target2) > 0 && (target2.hasSkillTag("nofire") || target2.hasSkillTag("nodamage", null, {
          source: player2,
          natures: ["fire"]
        }))) {
          return 1;
        }
        return get.damageEffect(target2, player2, player2, "fire") + get.effect(target2, { name: "draw" }, player2, player2) * 3;
      });
      next.set("filterButton", (button) => {
        const { player: player2, target: target2, storage: storage2 } = get.event();
        const { link } = button;
        if (storage2.includes(link)) {
          return false;
        }
        const skill = lib.skill.hm_podai.getSkills(target2);
        return link !== "disable" || skill.length;
      });
      next.set("target", target);
      next.set("storage", storage);
      const result = await next.forResult();
      event.result = {
        bool: result.bool,
        cost_data: (_a = result.links) == null ? void 0 : _a[0]
      };
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const { cost_data } = event;
      const { player: target } = trigger;
      player.addTempSkill("hm_podai_round", "roundStart");
      player.markAuto("hm_podai_round", [cost_data]);
      if (cost_data === "disable") {
        const list = lib.skill.hm_podai.getSkills(target);
        if (!list.length) {
          return;
        }
        const next = player.chooseButton([`\u4EE4${get.translation(target)}\u7684\u4E00\u4E2A\u6280\u80FD\u5931\u6548`, [list, "skill"]], true);
        const result = await next.forResult();
        if (result.bool) {
          target.addSkill("hm_podai_sb");
          target.markAuto("hm_podai_sb", [result.links[0]]);
        }
      } else if (cost_data === "draw") {
        await target.draw(3);
        await target.damage("fire", player);
      }
    },
    subSkill: {
      round: {
        charlotte: true,
        onremove: true
      },
      sb: {
        init(player, skill) {
          player.storage[skill] = [];
          player.addSkillBlocker(skill);
        },
        onremove(player, skill) {
          player.removeSkillBlocker(skill);
        },
        charlotte: true,
        skillBlocker(skill, player) {
          return player.getStorage("hm_podai_sb").includes(skill);
        },
        mark: true,
        intro: {
          content(storage, player, skill) {
            const list = player.getSkills(null, false, false).filter((i) => lib.skill.hm_podai_sb.skillBlocker(i, player));
            if (list.length) {
              return `\u5931\u6548\u6280\u80FD\uFF1A${get.translation(list)}`;
            }
            return "\u65E0\u5931\u6548\u6280\u80FD";
          }
        }
      }
    }
  },
  //神卢植
  hm_jigan: {
    trigger: { global: "phaseAfter" },
    setDistanceObj(player) {
      const obj = {};
      for (const i of game.players) {
        if (!obj[i.playerid]) {
          obj[i.playerid] = {};
        }
        for (const j of game.players) {
          obj[i.playerid][j.playerid] = get.distance(i, j);
        }
      }
      player.storage["hm_jigan"] = obj;
    },
    filter(event, player) {
      var _a;
      let storage = player.storage["hm_jigan"];
      if (!storage) {
        lib.skill["hm_jigan"].setDistanceObj(player);
        storage = player.storage["hm_jigan"];
      }
      let bool = false;
      if (game.getGlobalHistory("everything", (event2) => {
        if (event2.name !== "gain") {
          return false;
        }
        return event2.giver;
      }).length) {
        bool = true;
      }
      for (const i of game.players) {
        for (const j of game.players) {
          if (((_a = storage[i.playerid]) == null ? void 0 : _a[j.playerid]) !== get.distance(i, j)) {
            bool = true;
          }
        }
      }
      return bool;
    },
    async cost(event, trigger, player) {
      var _a;
      const giver = [];
      game.getGlobalHistory("everything", (event2) => {
        if (event2.name !== "gain") {
          return false;
        }
        return event2.giver;
      }).forEach((evt) => {
        giver.add(evt.giver);
      });
      const storage = player.storage["hm_jigan"];
      const distanceChanged = [];
      for (const i of game.players) {
        for (const j of game.players) {
          if (((_a = storage[i.playerid]) == null ? void 0 : _a[j.playerid]) !== get.distance(i, j)) {
            distanceChanged.add(i);
          }
        }
      }
      const targetsx = [].concat(giver).concat(distanceChanged);
      const next = player.chooseTarget("\u4EE4\u5176\u4E2D\u4E24\u540D\u89D2\u8272\u5206\u522B\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C");
      next.set("ai", (target) => {
        const player2 = get.player();
        const list = get.inpileVCardList((info) => {
          if (info[0] !== "basic") {
            return false;
          }
          return target.hasValueTarget({ name: info[2], nature: info[3], isCard: true });
        });
        if (!list.length) {
          return 0;
        }
        return get.attitude(player2, target);
      });
      next.set("selectTarget", [2, 2]);
      next.set("targetsx", targetsx);
      next.set("filterTarget", (card, player2, target) => {
        const evt = get.event();
        return evt.targetsx.includes(target);
      });
      const result = await next.forResult();
      lib.skill["hm_jigan"].setDistanceObj(player);
      event.result = result;
    },
    async content(event, trigger, player) {
      const { targets } = event;
      for (const target of targets.sortBySeat()) {
        const list = get.inpileVCardList((info) => {
          if (info[0] !== "basic") {
            return false;
          }
          return target.hasUseTarget({ name: info[2], nature: info[3], isCard: true });
        });
        if (list.length) {
          const next = target.chooseButton(["\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\uFF1F", [list, "vcard"]]);
          next.set("ai", (button) => {
            const player2 = get.player();
            const card2 = {
              name: button.link[2],
              nature: button.link[3],
              isCard: true
            };
            return player2.getUseValue(card2);
          });
          const { links } = await next.forResult();
          if (!(links == null ? void 0 : links.length)) {
            return;
          }
          const card = { name: links[0][2], nature: links[0][3], isCard: true };
          await target.chooseUseTarget(card, true);
        }
      }
    },
    group: "hm_jigan_gameStart",
    subSkill: {
      gameStart: {
        charlotte: true,
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        silent: true,
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        async content(event, trigger, player) {
          lib.skill["hm_jigan"].setDistanceObj(player);
        }
      }
    }
  },
  hm_weizhu: {
    enable: "phaseUse",
    usable: 1,
    filterCard: lib.filter.cardRecastable,
    selectCard: [1, Infinity],
    discard: false,
    lose: false,
    allowChooseAll: true,
    async content(event, trigger, player) {
      var _a, _b;
      const { cards } = event;
      await player.recast(cards);
      const equip = Array.from(ui.discardPile.childNodes).filter((c) => get.type(c) === "equip");
      if (cards.length >= equip.length) {
        await player.gain(equip);
      } else {
        const next = player.chooseCardButton(equip, true);
        next.set("selectButton", cards.length);
        const result = await next.forResult();
        if (result.bool) {
          await player.gain(result.links);
        }
      }
      if (_status.connectMode) {
        game.broadcastAll(() => _status.noclearcountdown = true);
      }
      const map = /* @__PURE__ */ new Map();
      while (player.countCards("he")) {
        const result = await player.chooseCardTarget({
          forced: true,
          map,
          position: "he",
          prompt: "\u56F4\u94F8\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u5361\u724C\u548C\u76EE\u6807",
          filterTarget(card, player2, target) {
            return player2 !== target && !get.event().map.has(target);
          },
          filterCard(card) {
            return !card.hasGaintag("hm_weizhu_tag");
          },
          ai1(card) {
            const { player: player2, map: map2 } = get.event();
            return Math.max(...game.filterPlayer().map((target) => [...ui.selected.cards, card, ...map2.get(target) || []].reduce((sum, cardx) => sum + get.value(cardx, target) * get.attitude(player2, target), 0)));
          },
          ai2(target) {
            const player2 = get.player();
            const card = ui.selected.cards[0];
            if (card) {
              return get.value(card, target) * get.attitude(player2, target);
            }
            return 0;
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length) && ((_b = result.cards) == null ? void 0 : _b.length)) {
          const target = result.targets[0];
          player.addGaintag(result.cards, "hm_weizhu_tag");
          map.set(target, result.cards);
          if (map.size >= cards.length || map.size >= game.countPlayer((target2) => target2 !== player)) {
            break;
          }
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
      if (map.size) {
        const gain_list = [];
        map.forEach((cards2, source) => {
          player.line(source, "green");
          gain_list.push([source, cards2]);
          source.addTempSkill("hm_weizhu_buff", "roundStart");
        });
        await game.loseAsync({
          gain_list,
          player,
          giver: player,
          animate: "giveAuto"
        }).setContent("gaincardMultiple");
      }
    },
    subSkill: {
      tag: {},
      buff: {
        charlotte: true,
        mod: {
          globalFrom(from, to, distance) {
            return distance - 1;
          }
        }
      }
    }
  },
  hm_guiquan: {
    enable: "chooseToUse",
    init(player, skill) {
      player.storage[skill] = [];
    },
    filter(event, player) {
      const cards = player.getCards("hes", { type: "equip" });
      if (!cards.length) {
        return false;
      }
      return lib.inpile.some((name) => {
        if (player.getStorage("hm_guiquan").includes(name)) {
          return false;
        }
        if (get.type(name) !== "trick") {
          return false;
        }
        let bool = false;
        for (const card of cards) {
          const vcard = get.autoViewAs({ name }, card);
          if (event.filterCard(vcard, player, event)) {
            bool = true;
          }
        }
        return bool;
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        for (const name of lib.inpile) {
          if (player.getStorage("hm_guiquan").includes(name)) {
            continue;
          }
          if (get.type(name) === "trick") {
            list.push(["\u9526\u56CA", "", name]);
          }
        }
        return ui.create.dialog(get.translation("hm_guiquan"), [list, "vcard"]);
      },
      filter(button, player) {
        const event = _status.event.getParent();
        const card = get.autoViewAs({
          name: button.link[2]
        });
        return event.filterCard(card, player, event);
      },
      backup(links, player) {
        return {
          filterCard(card) {
            return get.type(card) === "equip";
          },
          filterTarget(card, player2, target) {
            if (target.hp > player2.hp) {
              return false;
            }
            return lib.filter.filterTarget.apply(this, arguments);
          },
          selectCard: 1,
          position: "hes",
          popname: true,
          viewAs: { name: links[0][2] },
          onuse(result, player2) {
            const { card } = result;
            player2.getStorage("hm_guiquan").add(card.name);
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u4F5C${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    ai: {
      order: 1,
      result: {
        //Waiting For 157
        player(player) {
          const num = 0;
          return 12 - num;
        }
      },
      threaten: 1.6
    }
  },
  //程远志
  hm_wuxiao: {
    trigger: {
      global: ["loseAfter", "equipAfter", "loseAsyncAfter", "cardsDiscardAfter"]
    },
    filter(event, player, name) {
      var _a;
      if (!((_a = event.getd) == null ? void 0 : _a.call(event).some((card) => get.color(card, false) === "red"))) {
        return false;
      }
      return game.getGlobalHistory("everything", (evt) => {
        var _a2, _b;
        return (_b = (_a2 = evt.getd) == null ? void 0 : _a2.call(evt)) == null ? void 0 : _b.some((card) => get.color(card, false) === "red");
      }).length === 1;
    },
    forced: true,
    async content(event, trigger, player) {
      player.addTempSkill(["hm_wuxiao_buff", "hm_wuxiao_debuff"]);
    },
    subSkill: {
      buff: {
        charlotte: true,
        forced: true,
        trigger: {
          source: "damageBegin1"
        },
        async content(event, trigger, player) {
          trigger.num++;
          player.removeSkill("hm_wuxiao_buff");
        }
      },
      debuff: {
        charlotte: true,
        forced: true,
        trigger: {
          player: "damageBegin3"
        },
        async content(event, trigger, player) {
          trigger.num++;
          player.removeSkill("hm_wuxiao_debuff");
        }
      }
    }
  },
  hm_qianhu: {
    enable: "phaseUse",
    filterCard: (card) => get.color(card) === "red",
    filter(event, player) {
      return player.countCards("he", { color: "red" }) > 1 && player.hasUseTarget("juedou");
    },
    selectCard: 2,
    position: "he",
    check(card) {
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      await player.chooseUseTarget("juedou", true);
    },
    group: "hm_qianhu_draw",
    subSkill: {
      draw: {
        trigger: {
          source: "damageSource"
        },
        filter(event, player) {
          return event.getParent(5).skill === "hm_qianhu";
        },
        silent: true,
        charlotte: true,
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    },
    ai: {
      order: 9,
      result: {
        player(player) {
          if (player.getUseValue({ name: "juedou" }) < 0) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  //高升
  hm_xiongshi: {
    global: "hm_xiongshi_global",
    mark: true,
    intro: {
      markcount: "expansion",
      mark(dialog, content, player) {
        const cards = player.getExpansions("hm_xiongshi");
        if (cards && cards.length) {
          if (player === game.me || player.isUnderControl()) {
            dialog.addAuto(cards);
          } else {
            return `\u5171\u6709${get.cnNumber(cards.length)}\u5F20\u201C\u51F6\u52BF\u201D`;
          }
        }
      },
      content(content, player) {
        const cards = player.getExpansions("hm_xiongshi");
        if (cards && cards.length) {
          if (player === game.me || player.isUnderControl()) {
            return get.translation(cards);
          }
          return `\u5171\u6709${get.cnNumber(cards.length)}\u5F20\u201C\u51F6\u52BF\u201D`;
        }
      }
    },
    subSkill: {
      global: {
        audio: "hm_xiongshi",
        enable: "phaseUse",
        filter(event, player) {
          if (player.hasSkill("hm_xiongshi_used")) {
            return false;
          }
          return player.countCards("he") && game.hasPlayer((current) => current.hasSkill("hm_xiongshi"));
        },
        log: false,
        delay: false,
        filterCard: true,
        discard: false,
        lose: false,
        position: "he",
        prompt() {
          const player = _status.event.player;
          const list = game.filterPlayer((current) => current.hasSkill("hm_xiongshi"));
          if (list.length === 1 && list[0] === player) {
            return "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A";
          }
          let str = `\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E${get.translation(list)}`;
          if (list.length > 1) {
            return str += "\u5176\u4E2D\u4E00\u4EBA\u7684\u6B66\u5C06\u724C\u4E0A";
          }
          return str += "\u7684\u6B66\u5C06\u724C\u4E0A";
        },
        filterTarget(card, player, target) {
          return target.hasSkill("hm_xiongshi");
        },
        check(card) {
          return 8 - get.value(card);
        },
        async content(event, trigger, player) {
          const { targets, cards } = event;
          targets[0].addToExpansion(cards, player, "giveAuto").gaintag.add("hm_xiongshi");
          player.addTempSkill("hm_xiongshi_used", { player: "phaseUseAfter" });
        },
        ai: {
          order: 2,
          threaten: 1.5,
          result: {
            player(player, target) {
              const owner = game.findPlayer((current) => current.hasSkill("hm_xiongshi"));
              if (owner) {
                return get.attitude(player, owner);
              }
            }
          }
        }
      },
      used: {
        charlotte: true
      }
    }
  },
  hm_difeng: {
    trigger: {
      global: ["loseAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    getIndex(event, player) {
      return game.filterPlayer((target) => {
        var _a, _b, _c;
        return ((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, target)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.length) > 0;
      });
    },
    filter(event, player, name, target) {
      if (!(target == null ? void 0 : target.isIn())) {
        return false;
      }
      if (event.name === "addToExpansion") {
        return true;
      }
      return event.getlx !== false && (event.toStorage === true || event.type === "addToExpansion");
    },
    forced: true,
    logTarget(event, player, name, target) {
      return target;
    },
    async content(event, trigger, player) {
      await game.asyncDraw([player, ...event.targets].sortBySeat());
    },
    group: "hm_difeng_damage",
    subSkill: {
      damage: {
        trigger: {
          player: "damageBegin3",
          source: "damageBegin1"
        },
        filter(event, player) {
          var _a;
          return ((_a = event.source) == null ? void 0 : _a.isIn()) && player.countCards("xs") > 0;
        },
        async cost(event, trigger, player) {
          const { source } = trigger;
          const cards = player.getCards("xs", (card) => !card._cardid);
          const next = source.chooseCardButton("\u5F03\u7F6E\u4E00\u5F20\u724C\u4EE4\u6B64\u4F24\u5BB3+1", cards);
          const result = await next.forResult();
          event.result = {
            bool: result.bool,
            cost_data: result.links
          };
        },
        async content(event, trigger, player) {
          const { cost_data } = event;
          await player.loseToDiscardpile(cost_data);
          trigger.num++;
        }
      }
    }
  },
  //何曼
  hm_juedian: {
    trigger: { source: "damageSource" },
    filter(event, player) {
      var _a, _b;
      const { player: target } = event;
      const juedou = get.autoViewAs({ name: "juedou", isCard: true });
      if (!target.isIn() || !player.canUse(juedou, target, false)) {
        return false;
      }
      return event.getParent().type === "card" && ((_b = (_a = event.getParent(2)) == null ? void 0 : _a.targets) == null ? void 0 : _b.length) === 1 && player.getHistory("sourceDamage", (evt) => {
        var _a2, _b2;
        return ((_b2 = (_a2 = evt.getParent(2)) == null ? void 0 : _a2.targets) == null ? void 0 : _b2.length) === 1;
      }).indexOf(event) === 0;
    },
    locked: true,
    async cost(event, trigger, player) {
      const { player: target } = trigger;
      const { control } = await player.chooseControl("baonue_hp", "baonue_maxHp", "\u80CC\u6C34\uFF01").set("prompt", `\u51B3\u5DC5\uFF1A\u9009\u62E9\u4E00\u9879\u5E76\u89C6\u4E3A\u5BF9${get.translation(target)}\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011`).set("ai", () => {
        const { player: player2, target: target2 } = get.event();
        const bool1 = player2.getHp() > 2;
        const bool2 = player2.isDamaged() && player2.maxHp > 3;
        const eff = get.effect(target2, { name: "juedou", isCard: true }, player2, player2);
        if (eff > 0 && (bool1 && bool2 && target2.mayHaveSha(player2, "respond", null, "count") <= player2.mayHaveSha(player2, "respond", null, "count") || player2.hasSkill("hm_nitian_buff"))) {
          return "\u80CC\u6C34\uFF01";
        }
        if (bool2) {
          return "baonue_maxHp";
        }
        return "baonue_hp";
      }).set("target", target).forResult();
      event.result = {
        bool: true,
        cost_data: control,
        targets: [target]
      };
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: control
      } = event;
      const juedou = get.autoViewAs({ name: "juedou", isCard: true });
      if (["baonue_hp", "\u80CC\u6C34\uFF01"].includes(control)) {
        await player.loseHp();
      }
      if (["baonue_maxHp", "\u80CC\u6C34\uFF01"].includes(control)) {
        await player.loseMaxHp(true);
      }
      if (player.canUse(juedou, target, false)) {
        const next = player.useCard(juedou, target, false);
        next.baseDamage = control === "\u80CC\u6C34\uFF01" ? 2 : 1;
        await next;
      }
    }
  },
  hm_nitian: {
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addTempSkill(`${event.name}_buff`);
    },
    /*ai: {
    	order(item, player) {
    		if (
    			game.hasPlayer(current => {
    				if (get.attitude(player, current) > 0) {
    					return false;
    				}
    				if (current.getHp() > 3) {
    					return false;
    				}
    				return player.hasCard(card => get.tag(card, "damage") && get.type(card) !== "delay" && player.canUse(card, current) && get.effect(current, card, player, player) > 0, "hs");
    			})
    		) {
    			return 10;
    		}
    		return 0.1;
    	},
    	result: {
    		player(player, target) {
    			return player.hasCard(card => get.tag(card, "damage") && get.type(card) !== "delay" && player.hasValueTarget(card), "hs") ? 1 : 0;
    		},
    	},
    },*/
    subSkill: {
      buff: {
        trigger: { player: ["useCard", "phaseJieshuBegin"] },
        filter(event, player) {
          if (event.name === "useCard") {
            return true;
          }
          return !player.getStat("kill");
        },
        silent: true,
        charlotte: true,
        async content(event, trigger, player) {
          if (trigger.name === "useCard") {
            trigger.customArgs.default.directHit2 = true;
          } else {
            await player.die();
          }
        }
      }
    }
  },
  //严政
  hm_didao: {
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return player.isDamaged() && player.countCards("h");
    },
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      await player.chooseToUse().set("openskilldialog", get.prompt2(event.name)).set("norestore", true).set("_backupevent", `${event.name}_backup`).set("custom", {
        add: {},
        replace: { window() {
        } }
      }).backup(`${event.name}_backup`).set("addCount", false).set("oncard", () => {
        get.event().baseDamage = get.event().cards.length;
      });
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) === "card";
        },
        filterTarget(card, player, target) {
          return lib.filter.targetEnabled.apply(this, arguments);
        },
        selectCard: -1,
        position: "h",
        viewAs: {
          name: "sha"
        },
        prompt: "\u5C06\u6240\u6709\u624B\u724C\u5F53\u4E00\u5F20\u3010\u6740\u3011\u4F7F\u7528",
        check(card) {
          return 7 - get.value(card);
        },
        precontent(event, trigger, player) {
          player.trySkillAnimate("hm_didao", "hm_didao", player.checkShow("hm_didao"));
          player.awakenSkill("hm_didao");
        }
      }
    }
  },
  hm_xianxiang: {
    trigger: {
      source: "die"
    },
    forced: true,
    filter(event, player) {
      if (!event.player.countCards("hej")) {
        return false;
      }
      return game.countPlayer((target) => target !== player) >= 1;
    },
    async content(event, trigger, player) {
      const next = player.chooseTarget(`\u4EE4\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97${get.translation(trigger.player.name)}\u533A\u57DF\u5185\u7684\u6240\u6709\u724C`, lib.filter.notMe, true);
      const result = await next.forResult();
      if (result.bool) {
        const togain = trigger.player.getCards("hej");
        await result.targets[0].gain(togain, trigger.player, "giveAuto");
      }
    }
  },
  //波才
  hm_kunjun: {
    trigger: { global: "useCard" },
    filter(event, player) {
      if (get.type(event.card) !== "trick" && (get.type(event.card) !== "basic" || ["shan", "tao", "jiu", "du"].includes(event.card.name))) {
        return false;
      }
      if (event.player === player) {
        return game.hasPlayer((current) => player.countCards("h") > current.countCards("h"));
      }
      return event.player.countCards("h") > player.countCards("h");
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.player === player) {
        trigger.directHit.addArray(game.filterPlayer((current) => player.countCards("h") > current.countCards("h")));
      } else {
        trigger.directHit.add(player);
      }
    },
    ai: {
      halfneg: true
    },
    group: "hm_kunjun_advent",
    subSkill: {
      advent: {
        trigger: { global: "gameDrawBegin" },
        forced: true,
        async content(event, trigger, player) {
          const me = player;
          const numx = trigger.num;
          trigger.num = (player2) => (typeof numx === "function" ? numx(player2) : numx) + (player2 === me ? 4 : 0);
        }
      }
    }
  },
  hm_yingzhan: {
    trigger: {
      player: "damageBegin3",
      source: "damageBegin1"
    },
    forced: true,
    filter(event, player) {
      return event.hasNature();
    },
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  hm_cuiji: {
    trigger: {
      global: "phaseUseBegin"
    },
    filter(event, player) {
      if (event.player === player) {
        return false;
      }
      const card = new lib.element.VCard({ name: "sha", nature: "thunder" });
      return player.countCards("h") > event.player.countCards("h") && lib.filter.targetEnabled(card, player, event.player);
    },
    direct: true,
    async content(event, trigger, player) {
      const next = player.chooseToUse();
      next.set("targets", [trigger.player]);
      next.set("openskilldialog", get.prompt2("hm_cuiji"));
      next.set("norestore", true);
      next.set("_backupevent", "hm_cuiji_backup");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup("hm_cuiji_backup");
      await next;
    },
    group: "hm_cuiji_draw",
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) === "card";
        },
        selectCard: [1, Infinity],
        position: "hs",
        viewAs: {
          name: "sha",
          nature: "thunder"
        },
        filterTarget(card, player, target) {
          return _status.event.targets && _status.event.targets.includes(target) && lib.filter.targetEnabled.apply(this, arguments);
        },
        allowChooseAll: true,
        prompt: "\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u5F53\u4E00\u5F20\u96F7\u3010\u6740\u3011\u4F7F\u7528",
        check(card) {
          return 7 - get.value(card);
        }
      },
      draw: {
        trigger: {
          player: "useCardAfter"
        },
        silent: true,
        charlotte: true,
        filter(event, player) {
          return event.skill === "hm_cuiji_backup" && player.getHistory("sourceDamage", (card) => card.card === event.card).length > 0;
        },
        async content(event, trigger, player) {
          var _a;
          player.draw((_a = trigger.cards) == null ? void 0 : _a.length);
        }
      }
    }
  },
  //邓茂
  hm_houying: {
    enable: "phaseUse",
    filterCard: (card) => get.color(card) === "black",
    filter(event, player) {
      return player.countCards("he", { color: "black" }) > 1 && player.hasUseTarget("sha");
    },
    selectCard: 2,
    position: "he",
    check(card) {
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      await player.chooseUseTarget("sha", true, false);
    },
    group: "hm_houying_draw",
    subSkill: {
      draw: {
        trigger: {
          source: "damageSource"
        },
        filter(event, player) {
          return event.getParent(5).skill === "hm_houying";
        },
        silent: true,
        charlotte: true,
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    },
    ai: {
      order: 9,
      result: {
        player(player) {
          if (player.getUseValue({ name: "sha" }) < 0) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  hm_paoxi: {
    usable: 1,
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToPlayered"
    },
    forced: true,
    filter(event, player) {
      const history = game.getGlobalHistory("useCard");
      const index = history.indexOf(event.getParent()) - 1;
      if (index < 0) {
        return false;
      }
      const evt = history[index];
      if (!evt || !evt.targets || !evt.targets.length) {
        return false;
      }
      if (evt.targets.includes(event.target)) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      player.addTempSkill(["hm_paoxi_buff", "hm_paoxi_debuff"]);
    },
    subSkill: {
      buff: {
        charlotte: true,
        forced: true,
        trigger: {
          source: "damageBegin1"
        },
        async content(event, trigger, player) {
          trigger.num++;
          player.removeSkill("hm_paoxi_buff");
        }
      },
      debuff: {
        charlotte: true,
        forced: true,
        trigger: {
          player: "damageBegin3"
        },
        async content(event, trigger, player) {
          trigger.num++;
          player.removeSkill("hm_paoxi_debuff");
        }
      }
    }
  },
  //神张角
  hm_fudao: {
    trigger: {
      global: ["phaseBefore", "useSkill_hm_fudao"],
      player: "enterGame"
    },
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseVCardButton(["hm_zhong_heart", "hm_zhong_diamond", "hm_zhong_club", "hm_zhong_spade"]).set("ai", (button) => Math.random()).forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.links
      };
    },
    async content(event, trigger, player) {
      const { cost_data } = event;
      const result = await player.chooseControl(lib.suit.slice()).set("prompt", "\u8BF7\u9009\u62E9\u3010\u4F17\u3011\u7684\u82B1\u8272").forResult();
      const card = game.createCard(cost_data[0][2], result.control, 1);
      player.chooseUseTarget(card, true);
    }
  },
  hm_zongfu: {
    trigger: { global: "roundStart" },
    async cost(event, trigger, player) {
      const next = player.chooseButton(["###\u4F17\u9644\uFF1A\u662F\u5426\u58F0\u660E\u4E00\u79CD\u82B1\u8272\uFF1F###", [lib.suit.map((i) => ["", "", `lukai_${i}`]), "vcard"]]);
      next.set("ai", (button) => Math.random());
      const result = await next.forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.links
      };
    },
    async content(event, trigger, player) {
      const { cost_data } = event;
      const suit = cost_data[0][2];
      game.log(player, "\u58F0\u660E\u4E86", `#y${get.translation(suit)}`);
      player.storage.hm_zongfu = suit.replace("lukai_", "");
      const targets = game.filterPlayer((p) => p.isMinHandcard());
      for (const i of targets) {
        const next = i.chooseCard("\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u5426\u5219\u6309\u201C\u53D6\u6D88\u201D\u4ECE\u724C\u5806\u5E95\u6478\u4E00\u5F20\u724C", "he");
        next.set("ai", (card) => {
          if (get.attitude(i, player) < 0) {
            return 0;
          }
          if (get.suit(card) === suit.replace("lukai_", "")) {
            return 8 - get.value(card);
          }
          return 6 - get.value(card);
        });
        const result = await next.forResult();
        if (result.bool) {
          await i.lose(result.cards, ui.cardPile, "insert");
          game.log(i, "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876");
          i.addTempSkill("hm_zongfu_lose", { global: "roundStart" });
        } else {
          await i.draw("bottom");
        }
      }
    },
    derivation: "hm_fudao",
    group: "hm_zongfu_useSkill",
    subSkill: {
      lose: {
        charlotte: true
      },
      useSkill: {
        trigger: {
          global: "damageSource"
        },
        charlotte: true,
        silent: true,
        filter(event, player) {
          var _a;
          return (_a = event.source) == null ? void 0 : _a.hasSkill("hm_zongfu_lose");
        },
        async content(event, trigger, player) {
          event.trigger("useSkill_hm_fudao");
        }
      }
    }
  },
  hm_dangjing: {
    trigger: { player: ["hm_zongfuAfter", "hm_dangjing_callback"] },
    filter(event, player) {
      return player.isMaxEquip();
    },
    async cost(event, trigger, player) {
      const next = player.chooseTarget("\u4EE4\u4E00\u540D\u89D2\u8272\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A");
      next.set("ai", (target) => {
        const player2 = get.player();
        return get.damageEffect(target, player2, player2, "thunder");
      });
      const result = await next.forResult();
      event.result = result;
    },
    async content(event, trigger, player) {
      const { targets } = event;
      const next = targets[0].judge((card) => {
        const evt = get.event();
        if (get.suit(card) === evt.suitx) {
          return -4;
        }
        return 0;
      });
      next.judge2 = (result2) => result2.bool === false;
      next.set("suitx", player.storage.hm_zongfu);
      const result = await next.forResult();
      if (result.suit === player.storage.hm_zongfu) {
        targets[0].damage("thunder", player);
        event.trigger("hm_dangjing_callback");
      }
    },
    ai: { combo: "hm_zongfu" }
  },
  //神张宝
  hm_zhouyuan: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0 || game.hasPlayer((current) => get.info("hm_zhouyuan").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      if (player === target) {
        return false;
      }
      return target.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const { targets } = event;
      const target = targets[0];
      if (!target.countCards("h", (card) => ["red", "black"].includes(get.color(card, false)))) {
        return;
      }
      const dialog = [
        "\u8BF7\u9009\u62E9\u4E00\u9879",
        [
          [
            ["black", "\u5C06\u6240\u6709\u9ED1\u8272\u624B\u724C\u6263\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A"],
            ["red", "\u5C06\u6240\u6709\u7EA2\u8272\u624B\u724C\u6263\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A"]
          ],
          "textbutton"
        ]
      ];
      const next = target.chooseButton(dialog, true);
      next.set("filterButton", (button) => {
        const evt = get.event();
        if (button.link === "black") {
          return evt.player.countCards("h", { color: "black" });
        }
        return evt.player.countCards("h", { color: "red" });
      });
      const result = await next.forResult();
      if (result == null ? void 0 : result.links) {
        const color1 = result.links[0];
        const cards1 = target.getCards("h", { color: color1 });
        const cards2 = player.getCards("h", { color: color1 === "black" ? "red" : "black" });
        game.log(target, "\u9009\u62E9\u4E86", color1);
        if (cards1.length) {
          await target.addToExpansion(cards1, "draw").set("gaintag", ["hm_zhouyuan_expansion"]);
          target.addTempSkill("hm_zhouyuan_expansion", ["phaseChange", "phaseAfter", "phaseBeforeStart"]);
        }
        if (cards2.length) {
          await player.addToExpansion(cards2, "draw").set("gaintag", ["hm_zhouyuan_expansion"]);
          player.addTempSkill("hm_zhouyuan_expansion", ["phaseChange", "phaseAfter", "phaseBeforeStart"]);
        }
      }
    },
    subSkill: {
      expansion: {
        trigger: {
          global: "phaseUseEnd"
        },
        forced: true,
        popup: false,
        charlotte: true,
        filter(event, player) {
          return player.countExpansions("hm_zhouyuan_expansion");
        },
        async content(event, trigger, player) {
          const cards = player.getExpansions("hm_zhouyuan_expansion");
          game.log(player, `\u6536\u56DE\u4E86${get.cnNumber(cards.length)}\u5F20\u201C\u5492\u5175\u201D\u724C`);
          await player.gain(cards, "draw");
        },
        onremove: true,
        intro: {
          markcount: "expansion",
          mark(dialog, storage, player) {
            const cards = player.getExpansions("hm_zhouyuan_expansion");
            if (player.isUnderControl(true)) {
              dialog.addAuto(cards);
            } else {
              return `\u5171\u6709${get.cnNumber(cards.length)}\u5F20\u724C`;
            }
          }
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target: -1
      },
      threaten: 1.5
    }
  },
  hm_zhaobing: {
    trigger: {
      player: ["loseEnd", "dying", "phaseBefore", "phaseAfter", "dyingAfter", "die"],
      global: ["equipEnd", "addJudgeEnd", "gainEnd", "loseAsyncEnd", "addToExpansionEnd"]
    },
    filter(event, player) {
      return (game.hasPlayer((target) => target.countExpansions("hm_zhouyuan_expansion")) && event.name !== "die") !== player.hasSkill("hm_zhaobing_in");
    },
    forced: true,
    firstDo: true,
    silent: true,
    forceDie: true,
    async content(event, trigger, player) {
      if (game.hasPlayer((target) => target.countExpansions("hm_zhouyuan_expansion")) && trigger.name !== "die") {
        const cards = game.filterPlayer().map((target) => target.getExpansions("hm_zhouyuan_expansion")).flat();
        const cardsx = cards.map((card) => {
          const cardx = ui.create.card();
          cardx.init(get.cardInfo(card));
          cardx._cardid = card.cardid;
          return cardx;
        });
        player.directgains(cardsx, null, "hm_zhaobing_tag");
        player.addSkill("hm_zhaobing_in");
      } else {
        player.removeSkill("hm_zhaobing_in");
      }
    },
    ai: {
      combo: "hm_zhouyuan"
    },
    subSkill: {
      tag: {},
      in: {
        charlotte: true,
        trigger: {
          global: ["addToExpansionEnd", "gainEnd", "loseEnd", "equipEnd", "addJudgeEnd", "loseAsyncEnd"]
        },
        filter(event, player) {
          var _a, _b;
          return ((_a = event.gaintag) == null ? void 0 : _a.includes("hm_zhouyuan_expansion")) || ((_b = Object.values(event.gaintag_map || {})) == null ? void 0 : _b.flat().includes("hm_zhouyuan_expansion"));
        },
        forced: true,
        locked: false,
        silent: true,
        async content(event, trigger, player) {
          const cards2 = player.getCards("s", (card) => card.hasGaintag("hm_zhaobing_tag"));
          if (player.isOnline2()) {
            player.send(
              (cards3, player2) => {
                cards3.forEach((i) => i.delete());
                if (player2 === game.me) {
                  ui.updatehl();
                }
              },
              cards2,
              player
            );
          }
          cards2.forEach((i) => i.delete());
          if (player === game.me) {
            ui.updatehl();
          }
          const cards = game.filterPlayer().map((target) => target.getExpansions("hm_zhouyuan_expansion")).flat();
          const cardsx = cards.map((card) => {
            const cardx = ui.create.card();
            cardx.init(get.cardInfo(card));
            cardx._cardid = card.cardid;
            return cardx;
          });
          player.directgains(cardsx, null, "hm_zhaobing_tag");
        },
        onremove(player) {
          const cards2 = player.getCards("s", (card) => card.hasGaintag("hm_zhaobing_tag"));
          if (player.isOnline2()) {
            player.send(
              (cards, player2) => {
                cards.forEach((i) => i.delete());
                if (player2 === game.me) {
                  ui.updatehl();
                }
              },
              cards2,
              player
            );
          }
          cards2.forEach((i) => i.delete());
          if (player === game.me) {
            ui.updatehl();
          }
        },
        group: "hm_zhaobing_use"
      },
      use: {
        charlotte: true,
        trigger: {
          player: ["useCardBefore", "respondBefore"]
        },
        filter(event, player) {
          const cards = player.getCards("s", (card) => card.hasGaintag("hm_zhaobing_tag") && card._cardid);
          return event.cards && event.cards.some((card) => cards.includes(card));
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          const idList = player.getCards("s", (card) => card.hasGaintag("hm_zhaobing_tag")).map((i) => i._cardid);
          const cards = game.filterPlayer().map((target) => target.getExpansions("hm_zhouyuan_expansion")).flat();
          const cards2 = [];
          for (const card of trigger.cards) {
            const cardx = cards.find((cardx2) => cardx2.cardid === card._cardid);
            if (cardx) {
              cards2.push(cardx);
            }
          }
          const cards3 = trigger.cards.slice();
          trigger.cards = cards2;
          trigger.card.cards = cards2;
          if (player.isOnline2()) {
            player.send(
              (cards4, player2) => {
                cards4.forEach((i) => i.delete());
                if (player2 === game.me) {
                  ui.updatehl();
                }
              },
              cards3,
              player
            );
          }
          cards3.forEach((i) => i.delete());
          if (player === game.me) {
            ui.updatehl();
          }
        }
      }
    }
  },
  //神张梁
  hm_jijun: {
    trigger: { target: "useCardToPlayered" },
    frequent: true,
    filter(event, player) {
      if (!event.isFirstTarget) {
        return false;
      }
      return event.player === player;
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    intro: {
      markcount: "expansion",
      mark(dialog, storage, player) {
        const cards = player.getExpansions("hm_jijun");
        if (player.isUnderControl(true)) {
          dialog.addAuto(cards);
        } else {
          return `\u5171\u6709${get.cnNumber(cards.length)}\u5F20\u724C`;
        }
      }
    },
    async content(event, trigger, player) {
      const next = player.judge();
      const result = await next.forResult();
      const card = result == null ? void 0 : result.card;
      if (!card || get.owner(card)) {
        return;
      }
      const next2 = player.chooseControl([`\u83B7\u5F97${get.translation(card)}`, `\u5C06${get.translation(card)}\u7F6E\u4E8E\u6B66\u5C06\u724C`]).set("ai", () => {
        const { player: player2, cardx } = get.event();
        if (player2.getUseValue(cardx) > 3) {
          return 0;
        }
        return player2.hasSkill("hm_fangtong") ? 1 : 0;
      }).set("cardx", card);
      const result2 = await next2.forResult();
      if (result2.index === 0) {
        await player.gain(card, "gain2");
      } else {
        const next3 = player.addToExpansion("giveAuto", card, player);
        next3.gaintag.add(event.name);
        await next3;
      }
    }
  },
  hm_fengtong: {
    trigger: { player: "phaseUseEnd" },
    getAuto(player) {
      const hs = player.getCards("h");
      const ss = player.getExpansions("xinfu_jijun");
      const max = Math.pow(2, ss.length);
      let index;
      let selectedCard;
      search: for (const card of hs) {
        for (let j = 1; j < max; j++) {
          let num = get.number(card);
          index = j.toString(2);
          while (index.length < ss.length) {
            index = `0${index}`;
          }
          for (const [k, expansion] of ss.entries()) {
            if (index[k] === "1") {
              num += get.number(expansion);
            }
          }
          if (num === 36) {
            selectedCard = card;
            break search;
          }
        }
      }
      if (!selectedCard) {
        return [];
      }
      const list = [selectedCard];
      for (const [k, expansion] of ss.entries()) {
        if (index[k] === "1") {
          list.push(expansion);
        }
      }
      return list;
    },
    filter(event, player) {
      return player.getExpansions("hm_jijun").length && player.hasCard(lib.filter.cardRecastable, "h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), "h", lib.filter.cardRecastable).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const { cards } = event;
      await player.recast(cards);
      const expansions = player.getExpansions("hm_jijun");
      if (!expansions.length) {
        return;
      }
      let result;
      const next = player.chooseCardButton(expansions, [1, Infinity]);
      next.set("num", get.number(cards[0]));
      next.set("filterOk", () => {
        let sum = get.event().num;
        ui.selected.buttons.forEach((button) => {
          const num = get.number(button.link);
          if (typeof num === "number") {
            sum += num;
          }
        });
        return sum === 36;
      });
      next.set("autolist", lib.skill.xinfu_fangtong.getAuto(player));
      next.set("processAI", () => {
        var _a2;
        if ((_a2 = _status.event.autolist) == null ? void 0 : _a2.length) {
          return {
            bool: true,
            links: _status.event.autolist
          };
        }
        return { bool: false };
      });
      next.set("complexSelect", true);
      result = await next.forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        await player.loseToDiscardpile(result.links);
        if (!game.hasPlayer((current) => player !== current)) {
          return;
        }
        const next2 = player.chooseTarget("\u3010\u65B9\u7EDF\u3011\uFF1A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62103\u70B9\u96F7\u7535\u4F24\u5BB3", lib.filter.notMe, true);
        next2.set("ai", (target) => {
          const player2 = get.player();
          return get.damageEffect(player2, target, player2, "thunder");
        });
        result = await next2.forResult();
        if ((result == null ? void 0 : result.bool) && ((_b = result == null ? void 0 : result.targets) == null ? void 0 : _b.length)) {
          await result.targets[0].damage("thunder", 3, player);
        }
      }
    },
    ai: { combo: "hm_jijun" }
  },
  //三兄弟都有的玩意
  hm_sanshou: {
    trigger: {
      player: "phaseChange"
    },
    filter(event, player) {
      if (event.phaseList[event.num].startsWith("phaseZhunbei") || event.phaseList[event.num].startsWith("phaseJieshu")) {
        return true;
      }
      return false;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.phaseList[trigger.num] = `phaseUse|${event.name}`;
      const newPair = [];
      for (const i of [player.name1, player.name2]) {
        if (!i) {
          continue;
        }
        if (i === "hm_shen_zhangjiao") {
          const next = player.chooseButton(["\u8BF7\u9009\u62E9\u53D8\u8EAB\u5BF9\u8C61", [["hm_shen_zhangbao", "hm_shen_zhangliang"], "character"]], true);
          next.set("ai", (button) => Math.random() - 1);
          const result = await next.forResult();
          if (result.bool) {
            newPair.push(result.links[0]);
          }
        } else {
          newPair.push(i);
        }
      }
      await player.changeCharacter(newPair);
      player.addSkill("hm_sanshou_back");
    },
    subSkill: {
      back: {
        trigger: {
          player: "phaseUseAfter"
        },
        silent: true,
        charlotte: true,
        async content(event, trigger, player) {
          const newPair = [];
          for (const i of [player.name1, player.name2]) {
            if (!i) {
              continue;
            }
            if (["hm_shen_zhangbao", "hm_shen_zhangliang"].includes(i)) {
              newPair.push("hm_shen_zhangjiao");
            } else {
              newPair.push(i);
            }
          }
          await player.changeCharacter(newPair);
          player.removeSkill("hm_sanshou_back");
        }
      }
    }
  }
};
var offline_hanmo_default = skills;
export {
  offline_hanmo_default as default
};
