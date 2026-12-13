import { lib, game, ui, get, ai, _status } from "noname";
const type = "card";
var xianxia_default = {
  name: "xianxia",
  connect: true,
  card: {
    tiejili: {
      fullskin: true,
      derivation: "ty_shamoke",
      type: "equip",
      subtype: "equip1",
      cardcolor: "spade",
      loseDelay: false,
      distance: {
        attackRange(card, player) {
          return player.storage.tiejili_skill || 2;
        },
        attackFrom: -1
      },
      ai: {
        basic: {
          equipValue: 2
        }
      },
      skills: ["tiejili_skill"],
      async onLose(event, trigger, player) {
        delete player.storage.tiejili_skill;
        player.unmarkSkill("tiejili_skill");
      },
      destroy: true,
      async onEquip({ player, card }) {
        if (!card.storage.tiejili_skill) {
          card.storage.tiejili_skill = 2;
        }
        player.storage.tiejili_skill = card.storage.tiejili_skill;
      }
    },
    lx_huoshaolianying: {
      audio: "huoshaolianying",
      fullskin: true,
      type: "trick",
      cardnature: "fire",
      derivation: "ty_luxun",
      cardimage: "huoshaolianying",
      enable: true,
      filterTarget(card, player, target) {
        return target.hasCards("he");
      },
      async content(event, trigger, player) {
        var _a;
        const target = event.target;
        if (!target.hasCards("he")) {
          return;
        }
        let result;
        if (target.countCards("he") === 1) {
          result = { bool: true, cards: target.getCards("he") };
        } else {
          result = await player.choosePlayerCard(target, true, "he").set("ai", (button) => {
            if (_status.event.getRand() < 0.5) {
              return Math.random();
            }
            return get.value(button.link);
          }).forResult();
        }
        if (!result || !result.bool) {
          return;
        }
        await target.showCards(result.cards).setContent(() => {
        });
        event.dialog = ui.create.dialog(`${get.translation(target)}\u5C55\u793A\u7684\u624B\u724C`, result.cards);
        event.videoId = lib.status.videoId++;
        game.broadcast("createDialog", event.videoId, `${get.translation(target)}\u5C55\u793A\u7684\u624B\u724C`, result.cards);
        game.addVideo("cardDialog", null, [`${get.translation(target)}\u5C55\u793A\u7684\u624B\u724C`, get.cardsInfo(result.cards), event.videoId]);
        game.log(target, "\u5C55\u793A\u4E86", result.cards);
        game.addCardKnower(result.cards, "everyone");
        await game.delay();
        const result2 = await player.chooseToDiscard({ suit: get.suit(result.cards[0]) }, (card) => {
          const evt = _status.event.getParent();
          if (get.damageEffect(evt.target, evt.player, evt.player, "fire") > 0) {
            return 6.2 + Math.min(4, evt.player.hp) - get.value(card, evt.player);
          }
          return -1;
        }).set("prompt", false).forResult();
        event.dialog.close();
        game.addVideo("cardDialog", null, event.videoId);
        game.broadcast("closeDialog", event.videoId);
        if (result2.bool) {
          const discards = result.cards.slice(0).filter((card) => lib.filter.canBeDiscarded(card, player, target, event));
          if (discards.length) {
            await target.discard(discards);
          }
          await target.damage("fire");
          if (target.isLinked() && ((_a = event.cards) == null ? void 0 : _a.someInD())) {
            await player.gain(event.cards.filterInD(), "gain2");
          }
        } else {
          target.addTempSkill("huogong2");
        }
      },
      ai: {
        basic: {
          order: 9.2,
          value: [3, 1],
          useful: 0.6
        },
        wuxie(target, card, player, viewer, status) {
          if (get.attitude(viewer, player._trueMe || player) > 0) {
            return 0;
          }
          if (status * get.attitude(viewer, target) * get.effect(target, card, player, target) >= 0) {
            return 0;
          }
          if (_status.event.getRand("huogong_wuxie") * 4 > player.countCards("h")) {
            return 0;
          }
        },
        result: {
          player(player) {
            const nh = player.countCards("h");
            if (nh <= player.hp && nh <= 4 && _status.event.name === "chooseToUse") {
              if (typeof _status.event.filterCard === "function" && _status.event.filterCard(new lib.element.VCard({ name: "lx_huoshaolianying" }), player, _status.event)) {
                return -10;
              }
              if (_status.event.skill) {
                const viewAs = get.info(_status.event.skill).viewAs;
                if (viewAs === "lx_huoshaolianying") {
                  return -10;
                }
                if (viewAs && viewAs.name === "huogong") {
                  return -10;
                }
              }
            }
            return 0;
          },
          target(player, target) {
            if (target.hasSkill("huogong2") || !target.hasCards("h")) {
              return 0;
            }
            if (player.countCards("h") <= 1) {
              return 0;
            }
            if (_status.event.player === player) {
              if (target.isAllCardsKnown(player)) {
                if (!target.hasCards("h", (card) => {
                  return player.hasCards("h", (card2) => get.suit(card2) === get.suit(card));
                })) {
                  return 0;
                }
              }
            }
            if (target === player) {
              if (typeof _status.event.filterCard === "function" && _status.event.filterCard(new lib.element.VCard({ name: "lx_huoshaolianying" }), player, _status.event)) {
                return -1.15;
              }
              if (_status.event.skill) {
                const viewAs = get.info(_status.event.skill).viewAs;
                if (viewAs === "lx_huoshaolianying") {
                  return -1.15;
                }
                if (viewAs && viewAs.name === "lx_huoshaolianying") {
                  return -1.15;
                }
              }
              return 0;
            }
            return -1.15;
          }
        },
        tag: {
          damage: 1,
          fireDamage: 1,
          natureDamage: 1,
          norepeat: 1
        }
      }
    },
    suibozhuliu: {
      audio: true,
      fullskin: true,
      type: "delay",
      modTarget(card, player, target) {
        return lib.filter.judge(card, player, target);
      },
      enable(card, player) {
        return player.canAddJudge(card);
      },
      filterTarget(card, player, target) {
        return lib.filter.judge(card, player, target) && player === target;
      },
      selectTarget: [-1, -1],
      toself: true,
      judge(card) {
        if (get.suit(card) === "diamond") {
          return -2;
        }
        return 1;
      },
      judge2(result) {
        if (result.bool === false) {
          return true;
        }
        return false;
      },
      async effect(event, trigger, player, result) {
        if (result.bool === false && player.hasCards("e")) {
          const result2 = await player.choosePlayerCard("e", player, true).set("filterButton", (button) => {
            const current = get.player();
            const filter = (card) => ["equip3", "equip4", "equip6"].includes(get.subtype(card));
            if (current.hasCards("e", (card) => filter(card))) {
              return filter(button.link);
            }
            return true;
          }).set("ai", (button) => {
            const current = get.player();
            const att = get.attitude(current, current.getNext());
            if (att > 0) {
              return current.getNext().getUseValue(button.link) - current.getUseValue(button.link);
            }
            return 6 - get.value(button.link);
          }).forResult();
          if (result2.cards) {
            const target = player.getNext();
            const card = result2.cards[0];
            if (target.canEquip(card)) {
              const equipEvent = target.equip(card);
              player.$give(card, target);
              await equipEvent;
            } else {
              await player.give(card, target);
            }
          }
        }
        await player.addJudgeNext(event.card);
      },
      async cancel({ player, card }) {
        player.addJudgeNext(card);
      },
      ai: {
        basic: {
          order: 1,
          value: 1,
          useful: 1
        },
        result: {
          target(player, target) {
            const num = game.countPlayer((current) => {
              for (const skill of current.skills) {
                const rejudge = get.tag(skill, "rejudge", current);
                if (rejudge !== void 0) {
                  if (get.attitude(target, current) > 0 && get.attitude(current, target) > 0) {
                    return rejudge;
                  } else {
                    return -rejudge;
                  }
                }
              }
            });
            if (num > 0) {
              return num;
            }
            return 1;
          }
        }
      }
    },
    ty_feilongduofeng: {
      fullskin: true,
      cardimage: "feilongduofeng",
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u5218\u5907"],
      loseDelay: false,
      distance: { attackFrom: -1 },
      ai: { basic: { equipValue: 2 } },
      skills: ["ty_feilongduofeng_skill"],
      async onLose({ player }) {
        var _a;
        if (((_a = player.storage.counttrigger) == null ? void 0 : _a.ty_feilongduofeng_skill) > 0) {
          delete player.storage.counttrigger.ty_feilongduofeng_skill;
        }
      }
    },
    shangfangbaojian: {
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u9646\u900A"],
      distance: { attackFrom: -1 },
      ai: {
        basic: {
          equipValue: 2
        }
      },
      skills: ["shangfangbaojian_skill"]
    },
    qingmingjian: {
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u5B59\u6743"],
      distance: { attackFrom: -2 },
      ai: {
        basic: {
          equipValue: 2
        }
      },
      skills: ["qingmingjian_skill"]
    },
    mengchong: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip6",
      subtypes: ["equip3", "equip4"],
      nomod: true,
      nopower: true,
      skills: ["mengchong_skill"],
      loseDelay: false,
      async onLose({ player }) {
        delete player.storage.mengchong_skill;
        player.unmarkSkill("mengchong_skill");
      },
      ai: {
        equipValue(card, player) {
          if (player.countCards("e", { subtype: ["equip3", "equip4"] }) > 1) {
            return 1;
          }
          return 7.2;
        },
        basic: {
          equipValue: 7.2
        }
      }
    },
    yidugongdu: {
      audio: true,
      fullskin: true,
      type: "trick",
      derivation: "drag_huaci",
      enable: true,
      filterTarget(card, player, target) {
        return target.isDamaged();
      },
      async content(event, trigger, player) {
        const target = event.target;
        await player.viewHandcards(target);
        if (player.hasCards("h", "du") && target.hasCards("h", "du")) {
          let chooseButton;
          if (player === target) {
            chooseButton = ["\u4EE5\u6BD2\u653B\u6BD2\uFF1A\u5F03\u7F6E\u5176\u4E2D\u4E00\u5F20\u3010\u6BD2\u3011", "<div class='text center'>\u4F60\u7684\u624B\u724C</div>", player.getCards("h")];
          } else {
            chooseButton = ["\u4EE5\u6BD2\u653B\u6BD2\uFF1A\u5F03\u7F6E\u5176\u4E2D\u4E00\u5F20\u3010\u6BD2\u3011", "<div class='text center'>\u4F60\u7684\u624B\u724C</div>", player.getCards("h"), `<div class="text center">${get.translation(target.name)}\u7684\u624B\u724C</div>`, target.getCards("h")];
          }
          const result = await player.chooseButton(chooseButton, true).set("filterButton", (button) => {
            return get.name(button.link) === "du";
          }).set("ai", (button) => {
            const player2 = get.player();
            const target2 = get.owner(button.link);
            const eff = get.effect(target2, { name: "losehp" }, target2, player2);
            if (target2.hasSkillTag("usedu")) {
              return -2 * eff;
            }
            if (target2.hasSkillTag("nodu")) {
              return 0;
            }
            return eff;
          }).forResult();
          if (!result.bool) {
            return;
          }
          const owner = get.owner(result.links[0]);
          await owner.modedDiscard(result.links, player);
          await game.asyncDraw([player, target], 2);
        } else {
          await player.damage("nosource");
          await target.damage("nosource");
        }
      },
      ai: {
        basic: {
          order: 9.2,
          value: [3, 1],
          useful: 0.6
        },
        wuxie(target, card, player, viewer, status) {
          if (get.attitude(viewer, player._trueMe || player) > 0) {
            return 0;
          }
          if (status * get.attitude(viewer, target) * get.effect(target, card, player, target) >= 0) {
            return 0;
          }
        },
        result: {
          target(player, target) {
            const bool = (current) => current.getKnownCards(player).some((card) => get.name(card, current) === "du");
            if (bool(player) && bool(target)) {
              const eff1 = (current) => current.hasSkillTag("usedu") ? 5 : current.hasSkillTag("nodu") ? 0 : get.effect(current, { name: "losehp" }, current, player);
              const eff = Math.max(eff1(player), eff1(target));
              return 4 + eff;
            }
            return get.damageEffect(target, target) + get.damageEffect(player, player);
          }
        },
        tag: {
          damage: 1,
          draw: 2
        }
      }
    },
    dajunyajing: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget: true,
      async content(event, trigger, player) {
        const target = event.target;
        const targets = game.filterPlayer((current) => {
          return current !== target;
        }).sortBySeat(_status.currentPhase);
        for (const current of targets) {
          if (!target.isIn()) {
            return;
          }
          if (!current.isIn() || !current.hasCards("hes") || current.hasSkill("diaohulishan")) {
            continue;
          }
          const next = current.chooseToUse();
          next.set("openskilldialog", `\u5927\u519B\u538B\u5883\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C\u3010\u6740\u3011\u5BF9${get.translation(target)}\u4F7F\u7528\uFF1F`);
          next.set("norestore", true);
          next.set("_backupevent", `dajunyajing_backup`);
          next.set("custom", {
            add: {},
            replace: { window() {
            } }
          });
          next.backup(`dajunyajing_backup`);
          next.set("targetRequired", true);
          next.set("complexSelect", true);
          next.set("filterTarget", (...args) => {
            const [card, player2, target2] = args;
            const { sourcex } = get.event();
            if (target2 !== sourcex && !ui.selected.targets.includes(sourcex)) {
              return false;
            }
            return lib.filter.targetEnabled(...args);
          });
          next.set("sourcex", target);
          next.set("addCount", false);
          await next;
        }
      },
      ai: {
        order: 6,
        value: 12,
        useful: 10,
        tag: {
          damage: 1
        },
        result: {
          target(player, target) {
            return -1 * (game.countPlayer() - 1);
          }
        }
      }
    },
    yushijiesui: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget: true,
      async content(event, trigger, player) {
        const target = event.target;
        await target.damage();
        await player.loseHp();
      },
      ai: {
        order: 6,
        value: 12,
        useful: 10,
        tag: {
          damage: 1
        },
        result: {
          target(player, target) {
            return get.damageEffect(target, player, target);
          },
          player(player, target) {
            return get.effect(player, { name: "losehp" }, player, player);
          }
        }
      }
    },
    liuyedao: {
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      distance: { attackFrom: -1 },
      ai: {
        basic: {
          equipValue: 3
        }
      },
      skills: ["liuyedao_skill"]
    },
    zj_yexingyi: {
      fullskin: true,
      type: "equip",
      subtype: "equip2",
      ai: {
        basic: {
          equipValue: 5.7
        }
      },
      skills: ["zj_yexingyi_skill"]
    },
    zj_lianjunshengyan: {
      enable: true,
      fullskin: true,
      image: "image/card/lianjunshengyan.png",
      type: "trick",
      toself: true,
      filterTarget: lib.filter.notMe,
      selectTarget: () => 1,
      changeTarget(player, targets) {
        targets.push(player);
      },
      modTarget: true,
      async contentBefore(event, trigger, player) {
        const evt = event.getParent();
        if (!evt.lianjunType) {
          const val = evt.targets.reduce((sum, current) => {
            sum += get.effect(current, { name: "draw" }, player, player);
            sum -= get.recoverEffect(current, player, player);
            return sum;
          }, 0);
          const result = await player.chooseControl("\u6478\u4E00\u5F20\u724C", "\u56DE\u590D1\u70B9\u4F53\u529B").set("prompt", `\u8054\u519B\u76DB\u5BB4\uFF1A\u9009\u62E9\u4E00\u9879\u4EE4\u6240\u6709\u76EE\u6807\u6267\u884C`).set("ai", () => get.event().val > 0 ? "\u6478\u4E00\u5F20\u724C" : "\u56DE\u590D1\u70B9\u4F53\u529B").set("val", val).forResult();
          if (result == null ? void 0 : result.control) {
            player.popup(result.control === "\u6478\u4E00\u5F20\u724C" ? "\u6478\u724C" : "\u56DE\u8840");
            evt.lianjunType = result.control === "\u6478\u4E00\u5F20\u724C" ? "draw" : "recover";
          }
        }
      },
      async content(event, trigger, player) {
        const evt = event.getParent();
        const { target } = event;
        const type2 = evt.lianjunType;
        await target[type2]();
      },
      ai: {
        basic: {
          useful: 3,
          value: 3,
          order: 5
        },
        result: {
          target(player, target, card) {
            return Math.max(get.effect(target, { name: "draw" }, player, target), get.recoverEffect(target, player, target));
          }
        },
        tag: {
          gain: 1,
          recover: 1
        }
      }
    }
  },
  skill: {
    tiejili_skill: {
      trigger: {
        player: "phaseZhunbeiBegin"
      },
      equipSkill: true,
      intro: {
        content(storage, player) {
          return `\u6B64\u724C\u653B\u51FB\u8303\u56F4\u4E3A${storage || 2}`;
        }
      },
      check(event, player) {
        if (player.hasSkill("gzjili")) {
          return player.hp > 2 && player.hp < 5;
        }
        return player.storage.tiejili_skill < player.hp;
      },
      onremove: true,
      filter(event, player) {
        return player.storage.tiejili_skill !== player.hp;
      },
      prompt2(event, player) {
        return `\u5C06\u3010\u94C1\u84BA\u85DC\u9AA8\u6735\u3011\u672C\u56DE\u5408\u7684\u653B\u51FB\u8303\u56F4\u6539\u4E3A${player.hp}`;
      },
      async content(event, trigger, player) {
        player.storage.tiejili_skill = player.hp;
        player.markSkill(event.name);
        player.when("phaseAfter").step(async () => {
          const card = player.getEquip("tiejili");
          if (card) {
            player.storage.tiejili_skill = card.storage.tiejili_skill;
            player.markSkill("tiejili_skill");
          }
        });
      }
    },
    ty_feilongduofeng_skill: {
      equipSkill: true,
      trigger: { player: "useCardToPlayered" },
      audio: true,
      usable: 1,
      logTarget: "target",
      filter(event, player) {
        if (event.card.name !== "sha") {
          return false;
        }
        return true;
      },
      async cost(event, trigger, player) {
        const choice = ["\u9009\u9879\u4E00"];
        if (trigger.target.hasCards("he")) {
          choice.push("\u9009\u9879\u4E8C");
        }
        choice.push("cancel2");
        const result = await player.chooseControl(choice).set("prompt", get.prompt(event.name.slice(0, -5), trigger.target)).set("choiceList", ["\u6478\u4E00\u5F20\u724C", "\u4EE4\u5176\u5F03\u7F6E\u4E00\u5F20\u724C"]).set(
          "res",
          (() => {
            if (get.attitude(player, trigger.target) > 0 || trigger.target.hasSkillTag("noh")) {
              return "\u9009\u9879\u4E00";
            }
            return choice[choice.length - 2];
          })()
        ).set("ai", () => get.event().res).forResult();
        event.result = {
          bool: result.control !== "cancel2",
          targets: [trigger.target],
          cost_data: result.control
        };
      },
      async content(event, trigger, player) {
        const result = event.cost_data;
        if (result === "\u9009\u9879\u4E00") {
          await player.draw();
        } else {
          await trigger.target.chooseToDiscard("\u5F03\u7F6E\u4E00\u5F20\u724C", "he", true);
        }
      }
    },
    shangfangbaojian_skill: {
      equipSkill: true,
      trigger: { global: "useCardToPlayered" },
      audio: true,
      logTarget: "target",
      filter(event, player) {
        if (event.card.name !== "sha") {
          return false;
        }
        if (!event.player.hasCards("h") && !player.hasCards("h")) {
          return false;
        }
        return event.player.group === player.group && event.player !== player;
      },
      async cost(event, trigger, player) {
        const choice = [];
        if (player.hasCards("h")) {
          choice.push("\u4EA4\u7ED9\u5176\u4E00\u5F20\u624B\u724C");
        }
        if (trigger.player.hasCards("h")) {
          choice.push("\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C");
        }
        choice.push("cancel2");
        const result = await player.chooseControl(choice).set("prompt", get.prompt2(event.name.slice(0, -5), trigger.player)).set(
          "res",
          (() => {
            if (get.attitude(player, trigger.player) <= 0 && trigger.player.hasCards("h")) {
              return "\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C";
            }
            if (!player.hasCards("h")) {
              return "cancel2";
            }
            if (player.countCards("h") >= trigger.player.countCards("h") || player.hasSkill("tyxibei")) {
              return "\u4EA4\u7ED9\u5176\u4E00\u5F20\u624B\u724C";
            }
            return "cancel2";
          })()
        ).set("ai", () => get.event().res).forResult();
        event.result = {
          bool: result.control !== "cancel2",
          targets: [trigger.player],
          cost_data: result.control
        };
      },
      async content(event, trigger, player) {
        const result = event.cost_data;
        if (result === "\u4EA4\u7ED9\u5176\u4E00\u5F20\u624B\u724C") {
          await player.chooseToGive(event.targets[0], true, 1, "h");
        } else {
          await player.gainPlayerCard(event.targets[0], true, 1, "h");
        }
      },
      group: "shangfangbaojian_skill_discard",
      subSkill: {
        discard: {
          equipSkill: true,
          trigger: {
            player: "loseBefore"
          },
          forced: true,
          filter(event, player) {
            if (event.type !== "discard") {
              return false;
            }
            const cards = player.getEquips("shangfangbaojian");
            return event.cards.some((card) => cards.includes(card));
          },
          async content(event, trigger, player) {
            trigger.cards.removeArray(player.getEquips("shangfangbaojian"));
          }
        }
      }
    },
    qingmingjian_skill: {
      equipSkill: true,
      trigger: {
        player: "loseAfter",
        global: "loseAsyncAfter"
      },
      filter(event, player) {
        if (event.type !== "discard" || player !== _status.currentPhase) {
          return false;
        }
        return player.getHistory("lose", (evt) => {
          var _a, _b;
          return evt.type === "discard" && ((_b = (_a = evt == null ? void 0 : evt.getl(player)) == null ? void 0 : _a.cards2) == null ? void 0 : _b.length) > 1;
        }).indexOf(event) === 0;
      },
      async cost(event, trigger, player) {
        event.result = await player.chooseTarget(get.prompt2(event.name.slice(0, -5)), lib.filter.notMe).set("ai", (target) => {
          return get.damageEffect(target, get.player(), get.player());
        }).forResult();
      },
      async content(event, trigger, player) {
        await event.targets[0].damage();
      }
    },
    mengchong_skill: {
      trigger: {
        player: "useCardAfter"
      },
      locked: true,
      async cost(event, trigger, player) {
        if (!player.storage.mengchong_skill) {
          player.storage.mengchong_skill = 0;
        }
        const num = player.storage.mengchong_skill;
        const result = await player.chooseControl("+1", "-1").set("prompt", `\u8268\u825F\uFF1A\u8BF7\u4FEE\u6539\u4E0E\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u8DDD\u79BB\uFF08\u5F53\u524D\uFF1A${num > 0 ? "+" : ""}${num}\uFF09`).set("ai", () => {
          const player2 = get.player();
          const num2 = player2.countCards((card) => {
            return player2.hasUseTarget(card, true, true) && player2.hasUseValue(card, true, true);
          });
          return num2 > 2 ? "-1" : "+1";
        }).forResult();
        event.result = {
          bool: true,
          cost_data: result.index
        };
      },
      async content(event, trigger, player) {
        if (event.cost_data === 1 && player.storage.mengchong_skill > -2) {
          player.storage.mengchong_skill--;
        }
        if (event.cost_data === 0 && player.storage.mengchong_skill < 2) {
          player.storage.mengchong_skill++;
        }
        player.markSkill(event.name);
      },
      intro: {
        content(storage) {
          if (!storage) {
            return "\u65E0\u8DDD\u79BB\u53D8\u5316";
          }
          return `\u4E0E\u5176\u4ED6\u89D2\u8272\u4E92\u76F8\u8BA1\u7B97\u8DDD\u79BB${storage > 0 ? "+" : ""}${storage}`;
        }
      },
      equipSkill: true,
      mod: {
        globalFrom(from, to, distance) {
          const num = from.storage.mengchong_skill;
          if (typeof num === "number") {
            return distance + num;
          }
        },
        globalTo(from, to, distance) {
          const num = to.storage.mengchong_skill;
          if (typeof num === "number") {
            return distance + num;
          }
        },
        canBeReplaced(card, player) {
          if (player.getEquips("mengchong").includes(card)) {
            return false;
          }
        }
      },
      group: "mengchong_skill_clear",
      subSkill: {
        clear: {
          equipSkill: true,
          forced: true,
          direct: true,
          trigger: {
            player: "phaseBegin"
          },
          async content(event, trigger, player) {
            player.storage.mengchong_skill = 0;
            player.unmarkSkill("mengchong_skill");
          }
        }
      }
    },
    dajunyajing_backup: {
      filterCard(card) {
        return get.itemtype(card) === "card";
      },
      viewAs: {
        name: "sha"
      },
      selectCard: 1,
      position: "hes",
      ai1(card) {
        return 7 - get.value(card);
      },
      log: false
    },
    liuyedao_skill: {
      equipSkill: true,
      trigger: {
        source: "damageBegin1"
      },
      filter(event, player) {
        var _a;
        if (((_a = event.card) == null ? void 0 : _a.name) !== "sha") {
          return false;
        }
        return player.countDiscardableCards(player, "h") > 1;
      },
      async cost(event, trigger, player) {
        event.result = await player.chooseToDiscard(get.prompt2(event.skill), 2, "h").set("ai", (card) => {
          if (get.event().val <= 0) {
            return 0;
          }
          return 6 - get.value(card);
        }).set("val", get.damageEffect(trigger.player, trigger.source, player)).set("chooseonly", true).forResult();
      },
      async content(event, trigger, player) {
        await player.modedDiscard(event.cards);
        trigger.num++;
      }
    },
    zj_yexingyi_skill: {
      equipSkill: true,
      trigger: { target: "shaBegin" },
      forced: true,
      priority: 6,
      audio: true,
      filter(event, player) {
        if (player.hasSkillTag("unequip2")) {
          return false;
        }
        if (event.player.hasSkillTag("unequip", false, {
          name: event.card ? event.card.name : null,
          target: player,
          card: event.card
        })) {
          return false;
        }
        return event.card.name === "sha" && get.color(event.card) === "red";
      },
      async content(event, trigger, player) {
        trigger.cancel();
      },
      ai: {
        effect: {
          target(card, player, target) {
            if (typeof card !== "object" || target.hasSkillTag("unequip2")) {
              return;
            }
            if (player.hasSkillTag("unequip", false, {
              name: card ? card.name : null,
              target,
              card
            }) || player.hasSkillTag("unequip_ai", false, {
              name: card ? card.name : null,
              target,
              card
            })) {
              return;
            }
            if (card.name === "sha" && get.color(card) === "red") {
              return "zeroplayertarget";
            }
          }
        }
      }
    }
  },
  translate: {
    tiejili: "\u94C1\u84BA\u85DC\u9AA8\u6735",
    //线下只有一把，线上要做销毁防止污染牌堆
    tiejili_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6B64\u724C\u7684\u653B\u51FB\u8303\u56F4\u6539\u4E3Ax\uFF0C\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u6216\u6B64\u724C\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\uFF08x\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\u3002\u5F53\u6B64\u724C\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\u540E\uFF0C\u9500\u6BC1\u4E4B\u3002",
    tiejili_skill: "\u94C1\u84BA\u85DC\u9AA8\u6735",
    tiejili_skill_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6B64\u724C\u7684\u653B\u51FB\u8303\u56F4\u6539\u4E3Ax\uFF0C\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u6216\u6B64\u724C\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\uFF08x\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\u3002",
    lx_huoshaolianying: "\u706B\u70E7\u8FDE\u8425",
    lx_huoshaolianying_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u5C55\u793A\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u4E0E\u5C55\u793A\u7684\u724C\u82B1\u8272\u76F8\u540C\u7684\u624B\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u5F03\u7F6E\u5176\u88AB\u5C55\u793A\u7684\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF0C\u7136\u540E\u82E5\u5176\u5904\u4E8E\u6A2A\u7F6E\u72B6\u6001\uFF0C\u4F60\u83B7\u5F97\u5F03\u7F6E\u5806\u4E2D\u7684\u6B64\u724C\u3002",
    suibozhuliu: "\u968F\u6CE2\u9010\u6D41",
    suibozhuliu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u81EA\u5DF1\u4F7F\u7528\uFF0C\u4F60\u5C06\u6B64\u724C\u7F6E\u4E8E\u5224\u5B9A\u533A\u3002\u5224\u5B9A\u9636\u6BB5\uFF0C\u4F60\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u2666\uFE0F\uFF0C\u4F60\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u79FB\u52A8\u81F3\u4E0B\u5BB6\u7684\u88C5\u5907\u533A\u91CC\uFF08\u82E5\u4F60\u7684\u88C5\u5907\u533A\u91CC\u6709\u5750\u9A91\u724C\uFF0C\u5219\u4F60\u987B\u9009\u62E9\u5176\u4E2D\u4E00\u5F20\u5750\u9A91\u724C\uFF09\uFF0C\u82E5\u65E0\u6CD5\u79FB\u52A8\u5219\u6539\u4E3A\u4E0B\u5BB6\u83B7\u5F97\u6B64\u88C5\u5907\u724C\u3002\u5224\u5B9A\u7ED3\u675F\u540E\uFF0C\u4F60\u5C06\u5224\u5B9A\u533A\u91CC\u7684\u6B64\u724C\u7F6E\u4E8E\u4E0B\u5BB6\u7684\u5224\u5B9A\u533A\u3002",
    ty_feilongduofeng: "\u98DE\u9F99\u593A\u51E4",
    ty_feilongduofeng_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u6478\u4E00\u5F20\u724C\uFF1B2.\u4EE4\u5176\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
    ty_feilongduofeng_skill: "\u98DE\u9F99\u593A\u51E4",
    ty_feilongduofeng_skill_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u6478\u4E00\u5F20\u724C\uFF1B2.\u4EE4\u5176\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
    shangfangbaojian: "\u5C1A\u65B9\u5B9D\u5251",
    shangfangbaojian_info: "\u5F53\u88C5\u5907\u533A\u91CC\u7684\u6B64\u724C\u88AB\u5F03\u7F6E\u65F6\uFF0C\u4F60\u9632\u6B62\u4E4B\u3002\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1\uFF1A\u4EA4\u7ED9\u5176\u4E00\u5F20\u624B\u724C\uFF1B2\uFF1A\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C\u3002",
    shangfangbaojian_skill: "\u5C1A\u65B9\u5B9D\u5251",
    shangfangbaojian_skill_info: "\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1\uFF1A\u4EA4\u7ED9\u5176\u4E00\u5F20\u624B\u724C\uFF1B2\uFF1A\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C\u3002",
    qingmingjian: "\u9752\u51A5\u5251",
    qingmingjian_info: "\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u9996\u6B21\u5F03\u7F6E\u81F3\u5C11\u4E24\u5F20\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3 \u3002",
    qingmingjian_skill: "\u9752\u51A5\u5251",
    qingmingjian_skill_info: "\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u9996\u6B21\u5F03\u7F6E\u81F3\u5C11\u4E24\u5F20\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3 \u3002",
    mengchong: "\u8268\u825F",
    mengchong_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u9009\u62E9\u4E0E\u5176\u4ED6\u89D2\u8272\u4E92\u76F8\u8BA1\u7B97\u8DDD\u79BB+1\u6216-1\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF08\u81F3\u591A+2/-2\uFF09\u3002",
    mengchong_skill: "\u8268\u825F",
    mengchong_skill_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u9009\u62E9\u4E0E\u5176\u4ED6\u89D2\u8272\u4E92\u76F8\u8BA1\u7B97\u8DDD\u79BB+1\u6216-1\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF08\u81F3\u591A+2/-2\uFF09\u3002",
    yidugongdu: "\u4EE5\u6BD2\u653B\u6BD2",
    yidugongdu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u89C2\u770B\u5176\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u4E0E\u5176\u624B\u724C\u4E2D\u5747\u6709\u3010\u6BD2\u3011\uFF0C\u5F03\u7F6E\u5176\u4E2D\u4E00\u5F20\u3010\u6BD2\u3011\u5E76\u4E0E\u5176\u5404\u6478\u4E24\u5F20\u724C\uFF0C\u5426\u5219\u4F60\u4E0E\u5176\u4F9D\u6B21\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u4F24\u5BB3\u3002",
    dajunyajing: "\u5927\u519B\u538B\u5883",
    dajunyajing_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3002\u5176\u4EE5\u5916\u7684\u6240\u6709\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u5C06\u4E00\u5F20\u724C\u5F53\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u5BF9\u5176\u4F7F\u7528\u3002",
    yushijiesui: "\u7389\u77F3\u7686\u788E",
    yushijiesui_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
    liuyedao: "\u67F3\u53F6\u5200",
    liuyedao_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u4EE4\u6B64\u4F24\u5BB3+1\u3002",
    liuyedao_skill: "\u67F3\u53F6\u5200",
    liuyedao_skill_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u4EE4\u6B64\u4F24\u5BB3+1\u3002",
    zj_yexingyi: "\u591C\u884C\u8863",
    zj_yexingyi_info: "\u9501\u5B9A\u6280\uFF0C\u7EA2\u8272\u7684\u3010\u6740\u3011\u5BF9\u4F60\u65E0\u6548\u3002",
    zj_yexingyi_skill: "\u591C\u884C\u8863",
    zj_yexingyi_skill_info: "\u9501\u5B9A\u6280\uFF0C\u7EA2\u8272\u7684\u3010\u6740\u3011\u5BF9\u4F60\u65E0\u6548\u3002",
    zj_lianjunshengyan: "\u8054\u519B\u76DB\u5BB4",
    zj_lianjunshengyan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u9009\u62E9\u4E00\u9879\u4EE4\u6240\u6709\u76EE\u6807\u6267\u884C\uFF1A1.\u6478\u4E00\u5F20\u724C\uFF1B2.\u56DE\u590D1\u70B9\u4F53\u529B\u3002"
  },
  list: [
    ["diamond", 6, "suibozhuliu"],
    ["diamond", 9, "suibozhuliu"],
    ["spade", 2, "ty_feilongduofeng"],
    ["heart", 3, "lx_huoshaolianying"],
    ["spade", 5, "shangfangbaojian"],
    ["spade", 5, "qingmingjian"],
    ["club", 5, "mengchong"],
    ["heart", 5, "yushijiesui"],
    ["spade", 1, "liuyedao"],
    ["spade", 2, "zj_yexingyi"],
    ["heart", 1, "zj_lianjunshengyan"]
  ]
};
export {
  xianxia_default as default,
  type
};
