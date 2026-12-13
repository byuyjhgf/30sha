import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //虎牢神关羽
  pewushen: {
    audio: "wushen",
    mod: {
      cardname(card, player, name) {
        if (get.suit(card) === "heart") {
          return "sha";
        }
      },
      cardnature(card, player) {
        if (get.suit(card) === "heart") {
          return false;
        }
      },
      targetInRange(card) {
        if (card.name === "sha") {
          const suit = get.suit(card);
          if (suit === "heart" || suit === "unsure") {
            return true;
          }
        }
      },
      cardUsable(card) {
        if (card.name === "sha") {
          const suit = get.suit(card);
          if (suit === "heart" || suit === "unsure") {
            return Infinity;
          }
        }
      }
    },
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      return event.card.name === "sha" && get.suit(event.card) === "heart";
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.players);
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        if (player.stat[player.stat.length - 1].card.sha > 0) {
          player.stat[player.stat.length - 1].card.sha--;
        }
      }
    },
    group: ["pewushen_gain"],
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "respondSha") && current < 0) {
            return 0.6;
          }
        }
      },
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return arg.card.name === "sha" && get.suit(arg.card) === "heart";
      }
    },
    subSkill: {
      gain: {
        audio: "wushen",
        trigger: {
          global: ["loseAfter", "loseAsyncAfter"]
        },
        filter(event, player) {
          var _a;
          return ((_a = get.info("pewushen_gain").getCards(event, player)) == null ? void 0 : _a.length) > 0;
        },
        getCards(event, player) {
          const cards = [];
          if (event.type !== "discard") {
            return cards;
          }
          game.filterPlayer2((target) => target !== player, void 0, true).forEach((target) => {
            const cardsx = event.getd(target, "cards2").filter((card) => get.suit(card) === "heart" && get.position(card) === "d");
            if (cardsx.length) {
              cards.addArray(cardsx);
            }
          });
          return cards;
        },
        prompt2(event, player) {
          return `\u83B7\u5F97${get.translation(get.info("pewushen_gain").getCards(event, player))}`;
        },
        check: () => true,
        async content(event, trigger, player) {
          const cards = get.info(event.name).getCards(trigger, player);
          await player.gain({ cards, animate: "gain2" });
        }
      }
    }
  },
  //虎牢神诸葛亮
  pekuangfeng: {
    audio: "kuangfeng",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.getExpansions("qixing").length;
    },
    async cost(event, trigger, player) {
      const {
        bool,
        targets,
        links: cost_data
      } = await player.chooseButtonTarget({
        createDialog: [get.prompt2(event.skill), player.getExpansions("qixing")],
        selectButton: [1, game.countPlayer()],
        filterTarget: true,
        selectTarget() {
          return ui.selected.buttons.length;
        },
        complexSelect: true,
        ai1(button) {
          if (game.hasPlayer((target) => get.attitude(get.player(), target) < 0)) {
            return 1;
          }
          return 0;
        },
        ai2(target) {
          return -get.attitude(get.player(), target);
        }
      }).forResult();
      event.result = {
        bool,
        targets: targets == null ? void 0 : targets.sortBySeat(),
        cost_data
      };
    },
    async content(event, trigger, player) {
      const { targets, cost_data: cards } = event;
      targets.forEach((target) => {
        target.addAdditionalSkill(`${event.name}_${player.playerid}`, `${event.name}_mark`);
        target.markAuto(`${event.name}_mark`, [player]);
      });
      player.addTempSkill(`${event.name}_effect`, { player: "phaseBeginStart" });
      await player.loseToDiscardpile(cards);
      await game.doAsyncInOrder(game.filterPlayer(), async (target) => {
        const card = get.autoViewAs({ name: "sha", nature: "fire", isCard: true });
        if (target.hasUseTarget(card, false, false)) {
          await target.chooseUseTarget({ card, addCount: false, nodistance: true, forced: true });
        }
      });
    },
    subSkill: {
      mark: {
        charlotte: true,
        intro: {
          content(storage) {
            return `\u5171\u6709${storage.length}\u679A\u6807\u8BB0`;
          }
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "fireDamage") && current < 0) {
                return 1.5;
              }
            }
          }
        }
      },
      effect: {
        audio: "pekuangfeng",
        trigger: { global: "damageBegin3" },
        filter(event, player) {
          return event.hasNature("fire") && event.player.getStorage("pekuangfeng_mark").includes(player);
        },
        charlotte: true,
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.num++;
        },
        onremove(player) {
          game.countPlayer2((current) => {
            if (current.getStorage("pekuangfeng_mark").includes(player)) {
              current.unmarkAuto("pekuangfeng_mark", player);
              current.removeAdditionalSkill(`pekuangfeng_${player.playerid}`);
            }
          }, true);
        }
      }
    },
    ai: {
      combo: "qixing"
    }
  },
  petianlin: {
    audio: "dawu",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.getExpansions("qixing").length;
    },
    async cost(event, trigger, player) {
      const {
        bool,
        targets,
        links: cost_data
      } = await player.chooseButtonTarget({
        createDialog: [get.prompt2(event.skill), player.getExpansions("qixing")],
        selectButton: [1, game.countPlayer()],
        filterTarget: true,
        selectTarget() {
          return ui.selected.buttons.length;
        },
        complexSelect: true,
        ai1(button) {
          const { player: player2, allUse } = get.event();
          const targets2 = game.filterPlayer((target) => {
            if (target.isMin() || target.hasSkill("biantian2") || target.hasSkill("petianlin_mark")) {
              return false;
            }
            const att = get.attitude(player2, target);
            if (att >= 4) {
              if (target.hp > 2 && (target.isHealthy() || target.hasSkillTag("maixie"))) {
                return false;
              }
              if (allUse || target.hp === 1) {
                return true;
              }
              if (target.hp === 2 && target.countCards("he") <= 2) {
                return true;
              }
            }
            return false;
          });
          if (ui.selected.buttons.length < targets2.length) {
            return 1;
          }
          return 0;
        },
        ai2(target) {
          const { player: player2, allUse } = get.event();
          if (target.isMin() || target.hasSkill("biantian2") || target.hasSkill("petianlin_mark")) {
            return 0;
          }
          const att = get.attitude(player2, target);
          if (att >= 4) {
            if (target.hp > 2 && (target.isHealthy() || target.hasSkillTag("maixie"))) {
              return 0;
            }
            if (allUse || target.hp === 1) {
              return att;
            }
            if (target.hp === 2 && target.countCards("he") <= 2) {
              return att * 0.7;
            }
            return 0;
          }
          return -1;
        }
      }).set("allUse", player.getExpansions("qixing").length >= game.countPlayer((current) => get.attitude(player, current) > 4) * 2).forResult();
      event.result = {
        bool,
        targets: targets == null ? void 0 : targets.sortBySeat(),
        cost_data
      };
    },
    async content(event, trigger, player) {
      const { targets, cost_data: cards } = event;
      targets.forEach((target) => {
        target.addAdditionalSkill(`${event.name}_${player.playerid}`, `${event.name}_mark`);
        target.markAuto(`${event.name}_mark`, [player]);
      });
      player.addTempSkill(`${event.name}_effect`, { player: "phaseBeginStart" });
      await player.loseToDiscardpile(cards);
    },
    ai: {
      combo: "qixing"
    },
    subSkill: {
      effect: {
        audio: "dawu",
        trigger: { global: "damageBegin4" },
        filter(event, player) {
          return !event.hasNature("thunder") && event.player.getStorage("petianlin_mark").includes(player);
        },
        forced: true,
        charlotte: true,
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.cancel();
          await player.draw({ num: player.countExpansions("qixing") });
        },
        onremove(player) {
          game.countPlayer2((current) => {
            if (current.getStorage("petianlin_mark").includes(player)) {
              current.unmarkAuto("petianlin_mark", [player]);
              current.removeAdditionalSkill(`petianlin_${player.playerid}`);
            }
          }, true);
        }
      },
      mark: {
        charlotte: true,
        ai: {
          nofire: true,
          nodamage: true,
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "damage") && !get.tag(card, "thunderDamage")) {
                return "zeroplayertarget";
              }
            }
          }
        },
        intro: {
          content(storage) {
            return `\u5171\u6709${storage.length}\u679A\u6807\u8BB0`;
          }
        }
      }
    }
  },
  //虎牢神吕蒙
  peshelie: {
    audio: "shelie",
    trigger: {
      player: "phaseDrawBegin1",
      source: "damageBegin2"
    },
    filter(event, player) {
      if (event.name === "phaseDraw") {
        return !event.numFixed;
      }
      return true;
    },
    async content(event, trigger, player) {
      var _a;
      if (trigger.name === "phaseDraw") {
        trigger.changeToZero();
      }
      const cards = get.cards(5, true);
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`, true).set("clearArena", false);
      const list = cards.map((card) => get.suit(card)).unique();
      const result = await player.chooseCardButton(`\u6D89\u730E\uFF1A\u83B7\u53D6\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u724C`, cards, list.length, true).set("filterButton", (button) => {
        for (const selectedButton of ui.selected.buttons) {
          if (get.suit(selectedButton.link) === get.suit(button.link)) {
            return false;
          }
        }
        return true;
      }).set("ai", (button) => get.value(button.link, _status.event.player)).forResult();
      game.broadcastAll(ui.clear);
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        await player.gain(result.links, "gain2");
      }
    },
    ai: {
      threaten: 1.2
    }
  },
  pegongxin: {
    audio: "gongxin",
    enable: "phaseUse",
    usable(skill, player) {
      if (get.event().name === "chooseToUse" && get.event().type === "phase") {
        return 1;
      }
      return Infinity;
    },
    filterTarget(card, player, target) {
      return target !== player && target.countCards("h");
    },
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      var _a;
      if (event.name === "damage") {
        return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source.countCards("h") > 0;
      }
      return true;
    },
    logTarget: "source",
    check(event, player) {
      return get.attitude(player, event.source) < 0;
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const cards = target.getCards("h");
      const result = await player.chooseToMove_new("\u653B\u5FC3").set("list", [
        [`${get.translation(target)}\u7684\u624B\u724C`, cards],
        [["\u5F03\u7F6E"], ["\u7F6E\u4E8E\u724C\u5806\u9876"]]
      ]).set(
        "filterOk",
        (moved) => moved[1].slice().concat(moved[2]).filter((card) => get.suit(card) === "heart").length === 1
      ).set("filterMove", (from, to, moved) => {
        if (moved[0].includes(from.link) && moved[1].length + moved[2].length >= 1 && [1, 2].includes(to)) {
          return false;
        }
        return get.suit(from) === "heart";
      }).set("processAI", (list) => {
        const card = list[0][1].slice().filter((card2) => get.suit(card2) === "heart").sort((a, b) => get.value(b) - get.value(a))[0];
        if (!card) {
          return false;
        }
        return [list[0][1].slice().remove(card), [card], []];
      }).forResult();
      if (result.bool) {
        if (result.moved[1].length) {
          await target.discard(result.moved[1]);
        } else {
          await player.showCards(result.moved[2], `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u653B\u5FC3\u3011`);
          await target.lose(result.moved[2], ui.cardPile, "visible", "insert");
        }
      }
    },
    ai: {
      threaten: 1.5,
      result: {
        target(player, target) {
          return -target.countCards("h");
        }
      },
      order: 10,
      expose: 0.4
    }
  },
  //虎牢神周瑜
  peqinyin: {
    audio: "qinyin",
    trigger: {
      player: "phaseDiscardEnd"
    },
    async cost(event, trigger, player) {
      const result = await player.chooseControl({
        prompt: get.prompt2(event.skill),
        controls: ["\u5931\u53BB\u4F53\u529B", "\u56DE\u590D\u4F53\u529B", "cancel2"],
        choice: (() => {
          let recover = 0;
          let lose = 0;
          const players = game.filterPlayer();
          for (const current of players) {
            if (current.hp < current.maxHp) {
              if (get.attitude(player, current) > 0) {
                if (current.hp < 2) {
                  lose--;
                  recover += 0.5;
                }
                lose--;
                recover++;
              } else if (get.attitude(player, current) < 0) {
                if (current.hp < 2) {
                  lose++;
                  recover -= 0.5;
                }
                lose++;
                recover--;
              }
            } else {
              if (get.attitude(player, current) > 0) {
                lose--;
              } else if (get.attitude(player, current) < 0) {
                lose++;
              }
            }
          }
          if (lose > recover && lose > 0) {
            return 0;
          }
          if (lose < recover && recover > 0) {
            return 1;
          }
          return 2;
        })()
      }).forResult();
      if (result.control !== "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.index
        };
      }
    },
    async content(event, trigger, player) {
      const { cost_data: index } = event;
      await game.doAsyncInOrder(game.filterPlayer(), async (target) => {
        if (index === 0) {
          return target.loseHp();
        }
        return target.recover();
      });
    },
    ai: {
      expose: 0.1,
      threaten: 2
    }
  },
  peyeyan: {
    audio: "yeyan",
    limited: true,
    enable: "phaseUse",
    async precontent(event, trigger, player) {
      const name = event.name.slice(4);
      const evt = event.getParent();
      const num = 3 - player.countMark("peyeyan_count");
      evt.set("_backupevent", `${name}_backup`);
      evt.set("openskilldialog", `###${get.translation(name)}###\u4F60\u53EF\u5C06\u81F3\u591A${num}\u70B9\u706B\u7130\u4F24\u5BB3\u5206\u914D\u7ED9\u81F3\u591A\u4E09\u540D\u89D2\u8272\uFF0C\u82E5\u6709\u89D2\u8272\u56E0\u6B64\u6280\u80FD\u6B7B\u4EA1\uFF0C\u4F60\u91CD\u7F6E\u6B64\u6280\u80FD\u3002`);
      evt.backup(`${name}_backup`);
      evt.set("norestore", true);
      evt.set("custom", {
        add: {
          confirm(bool) {
            const event2 = get.event();
            if (bool === false) {
              if (event2.skillDialog && get.objtype(event2.skillDialog) === "div") {
                event2.skillDialog.close();
              }
              if (typeof event2.dialog === "string" && event2.isMine()) {
                event2.dialog = ui.create.dialog(event2.dialog);
              }
              if (_status.event.type === "phase" && ui.confirm) {
                ui.confirm.classList.add("removing");
              }
              event2.restore();
              const cards = event2.player.getCards("hej");
              for (const card of cards) {
                card.recheck("useSkill");
              }
              if (event2.endButton) {
                event2.endButton.close();
                delete event2.endButton;
              }
              game.uncheck();
              event2.custom = {
                add: {},
                replace: {}
              };
              event2.set("peyeyan_exclude", true);
              event2.goto(0);
            }
          }
        },
        replace: {
          target(target, e) {
            const event2 = get.event();
            if (!event2.isMine() || !event2.filterTarget(void 0, event2.player, target)) {
              return;
            }
            if (target.classList.contains("selectable") === false) {
              return;
            }
            target.unprompt();
            target.classList.add("selected");
            ui.selected.targets.push(target);
            const count = get.numOf(ui.selected.targets, target);
            target.prompt(`\u4F24\u5BB3\xD7${count}`);
            game.check();
          }
        }
      });
      evt.goto(0);
    },
    ai: {
      order(item, player) {
        if (get.event().peyeyan_exclude) {
          return 0;
        }
        return game.hasPlayer((target) => {
          const eff = get.damageEffect(target, player, player, "fire");
          return eff > 0 && 3 - player.countMark("peyeyan_count") >= target.getHp();
        }) ? 10 : 1;
      },
      result: {
        player: 1
      }
    },
    subSkill: {
      backup: {
        audio: "peyeyan",
        line: "fire",
        forceDie: true,
        animationColor: "metal",
        skillAnimation: "legend",
        filterTarget(card, player, target) {
          const { targets } = ui.selected;
          if ((targets == null ? void 0 : targets.length) >= 3 - get.player().countMark("peyeyan_count")) {
            return false;
          }
          return true;
        },
        complexSelect: true,
        selectTarget() {
          const num = 3 - get.player().countMark("peyeyan_count");
          return [1, num + 1];
        },
        ai1: () => 1,
        ai2(target) {
          const eff = get.damageEffect(target, get.player(), get.player(), "fire");
          if (get.numOf(ui.selected.targets, target) >= target.getHp()) {
            return eff;
          }
          return eff + 2 + 1 / target.getHp();
        },
        multitarget: true,
        multiline: true,
        async content(event, trigger, player) {
          const name = event.name.slice(0, -7);
          player.awakenSkill(name);
          const { targets } = event;
          const realTargets = targets.toUniqued();
          await game.doAsyncInOrder(realTargets, async (target) => target.damage({ num: get.numOf(targets, target), nature: "fire" }));
          if (game.hasGlobalHistory("everything", (evt) => {
            var _a;
            if (evt.name !== "die") {
              return false;
            }
            const evtx = evt.reason;
            return (evtx == null ? void 0 : evtx.name) === "damage" && (evtx.getParent() === event || !evtx.lianhuanable && ((_a = evtx.getTrigger()) == null ? void 0 : _a.getParent()) === event);
          })) {
            player.refreshSkill(name);
            player.addMark(`${name}_count`, 1, false);
          }
        }
      },
      count: {
        intro: {
          markcount: (storage) => -storage,
          content: "\u53EF\u5206\u914D\u4F24\u5BB3-#"
        }
      }
    }
  },
  //虎牢神吕布
  peshenwei: {
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return player.getHp() > 0;
    },
    async cost(event, trigger, player) {
      const len = Math.min(4, player.getHp());
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        selectTarget: [1, len],
        filterTarget(card, player2, target) {
          return target.countDiscardableCards(target, "he") > 0;
        },
        ai(target) {
          var _a;
          const player2 = get.player();
          if (player2.hp <= ((_a = ui.selected.targets) == null ? void 0 : _a.length)) {
            return 0;
          }
          return get.effect(target, { name: "guohe_copy2" }, player2, player2);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const { targets } = event;
      await player.loseHp(targets.length);
      await game.doAsyncInOrder(targets, async (target) => {
        const result = await target.chooseToDiscard({
          position: "he",
          selectCard: 2,
          forced: true
        }).forResult();
        const { cards } = result;
        if (!cards.some((card) => get.name(card) === "shan")) {
          await player.turnOver();
          await player.gainPlayerCard({ target, position: "h", forced: true });
        }
      });
    }
  },
  pexiuluo: {
    forced: true,
    mod: {
      cardname(card, player) {
        if (["tao", "jiu"].includes(card.name)) {
          return "sha";
        }
      },
      cardnature(card, player) {
        if (card.name === "tao") {
          return "fire";
        }
        if (card.name === "jiu") {
          return "thunder";
        }
      },
      cardUsable(card, player) {
        if (get.is.ordinaryCard(card) && ["tao", "jiu"].includes(card.cards[0].name) && get.name(card) === "sha") {
          return Infinity;
        }
      }
    },
    trigger: {
      player: ["damageBegin3", "useCard1"],
      source: "damageBegin1"
    },
    filter(event, player) {
      if (event.name === "useCard") {
        return get.name(event.card) === "sha" && event.modSkill.cardname === "pexiuluo" && event.addCount !== false;
      }
      return true;
    },
    async content(event, trigger, player) {
      if (trigger.name === "useCard") {
        trigger.addCount = false;
        const stat = player.getStat().card;
        const name = trigger.card.name;
        if (typeof stat[name] === "number") {
          stat[name]--;
        }
        game.log(trigger.card, "\u4E0D\u8BA1\u5165\u6B21\u6570");
      } else {
        trigger.num++;
      }
    }
  },
  peduomo: {
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    trigger: {
      player: "dying"
    },
    check: () => true,
    derivation: ["pedaojue"],
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      if (player.countCards("h") > 0) {
        await player.recoverTo(player.countCards("h"));
      }
      await player.addSkills(get.info(event.name).derivation);
    }
  },
  pedaojue: {
    trigger: {
      player: "useCardToPlayer"
    },
    filter(event, player) {
      return get.name(event.card) === "sha" && event.targets.length === 1 && get.info("pedaojue").getSkills(player).length > 0 && get.info("pedaojue").getSkills(event.target).length > 0;
    },
    getSkills(player) {
      return player.getStockSkills(true, true).filter((i) => !get.info(i).charlotte && player.hasSkill(i, null, false, false));
    },
    async cost(event, trigger, player) {
      var _a;
      const { target } = trigger;
      const list1 = get.info(event.skill).getSkills(player);
      const list2 = get.info(event.skill).getSkills(target);
      const result = await player.chooseButton({
        createDialog: [get.prompt2(event.skill, target), `<div class="text center">\u4F60\u7684\u6280\u80FD</div>`, [list1.map((i) => [i, player.name]), "skill"], `<div class="text center">${get.translation(target)}\u7684\u6280\u80FD</div>`, [list2.map((i) => [i, target.name]), "skill"]],
        selectButton: 2,
        filterButton(button) {
          var _a2;
          if (!((_a2 = ui.selected.buttons) == null ? void 0 : _a2.length)) {
            return get.event().list1.includes(button.link);
          }
          return get.event().list2.includes(button.link);
        },
        ai(button) {
          return Math.random() - 0.5;
        }
      }).set("list1", list1).set("list2", list2).forResult();
      if (result.bool && ((_a = result.links) == null ? void 0 : _a.length)) {
        event.result = {
          bool: true,
          cost_data: result.links
        };
      }
    },
    logTarget: "target",
    async content(event, trigger, player) {
      var _a, _b;
      const {
        targets: [target],
        cost_data: list
      } = event;
      const map = player.getStorage(`${event.name}clear`, {});
      (_b = map[_a = target.playerid]) != null ? _b : map[_a] = [[], []];
      map[target.playerid][0].push(list[0]);
      map[target.playerid][1].push(list[1]);
      player.addTempSkill(`${event.name}_clear`);
      player.setStorage(`${event.name}_clear`, map, true);
      await player.changeSkills([list[1]], [list[0]]).set("forceDie", true).set("includeOut", true);
      await target.changeSkills([list[0]], [list[1]]).set("forceDie", true).set("includeOut", true);
    },
    subSkill: {
      clear: {
        charlotte: true,
        intro: {
          content(map, player) {
            if (!map) {
              return "\u65E0";
            }
            let str = "";
            for (const id in map) {
              const list = map[id];
              const target = (_status.connectMode ? lib.playerOL : game.playerMap)[id];
              str += `<li>${get.translation(target)}\uFF1A${get.translation(list[0])}|${get.translation(list[1])}<br>`;
            }
            return str;
          }
        },
        onremove(player, skill) {
          var _a;
          const map = player.getStorage(skill, {});
          if ((_a = Object.keys(map)) == null ? void 0 : _a.length) {
            for (const id in map) {
              const list = map[id];
              const target = (_status.connectMode ? lib.playerOL : game.playerMap)[id];
              player.changeSkills(list[0], list[1]).set("forceDie", true).set("includeOut", true).set("$handle", (player2, addSkill, removeSkill) => {
                player2.addSkillLog(addSkill);
                game.broadcastAll((player3) => {
                  player3.skills.sort((a, b) => {
                    const getNum = (skill2, player4) => {
                      const skills2 = player4.getStockSkills(true, true);
                      return skills2.includes(skill2) ? skills2.indexOf(skill2) : skills2.length;
                    };
                    return getNum(a, player3) - getNum(b, player3);
                  });
                }, player2);
                player2.update();
                player2.removeSkillLog(removeSkill);
              });
              target.changeSkills(list[1], list[0]).set("forceDie", true).set("includeOut", true).set("$handle", (player2, addSkill, removeSkill) => {
                player2.addSkillLog(addSkill);
                game.broadcastAll((player3) => {
                  player3.skills.sort((a, b) => {
                    const getNum = (skill2, player4) => {
                      const skills2 = player4.getStockSkills(true, true);
                      return skills2.includes(skill2) ? skills2.indexOf(skill2) : skills2.length;
                    };
                    return getNum(a, player3) - getNum(b, player3);
                  });
                }, player2);
                player2.update();
                player2.removeSkillLog(removeSkill);
              });
            }
            delete player.storage[skill];
          }
        }
      }
    }
  }
};
var offline_piracyE_hl_default = skills;
export {
  offline_piracyE_hl_default as default
};
