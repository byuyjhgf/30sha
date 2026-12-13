import { lib, game, ui, get, ai, _status } from "noname";
const type = "card";
var yingbian_default = {
  name: "yingbian",
  connect: true,
  card: {
    suijiyingbian: {
      global: "suijiyingbian_skill",
      fullskin: true,
      notarget: true,
      type: "trick"
    },
    zhujinqiyuan: {
      type: "trick",
      enable: true,
      audio: true,
      filterTarget(card, player, target) {
        return target !== player && target.countCards("hej") > 0;
      },
      defaultYingbianEffect: "add",
      async content(event, trigger, player) {
        const { card, target } = event;
        const dist = get.distance(player, target);
        if (dist > 1 || card.yingbian_all) {
          player.discardPlayerCard(target, "hej", true).set("target", target).set("ai", lib.card.guohe.ai.button);
        }
        if (dist <= 1 || card.yingbian_all) {
          player.gainPlayerCard(target, "hej", true).set("target", target).set("ai", lib.card.shunshou.ai.button);
        }
      },
      fullskin: true,
      postAi(targets) {
        return targets.length === 1 && targets[0].hasCards("j");
      },
      ai: {
        wuxie(target, card, player, viewer, status) {
          if (get.attitude(viewer, player._trueMe || player) > 0) {
            return 0;
          }
          if (!card.yingbian_all && get.distance(player, target) > 1 && !target.hasCard((i) => {
            const val = get.value(i, target);
            const subtypes = get.subtypes(i);
            if (val < 8 && target.hp < 2 && !subtypes.includes("equip2") && !subtypes.includes("equip5")) {
              return false;
            }
            return val > 3 + Math.min(5, target.hp);
          }, "e") && target.countCards("h") * _status.event.getRand("guohe_wuxie") > 1.57) {
            return 0;
          }
        },
        yingbian(card, player, targets, viewer) {
          if (get.attitude(viewer, player) <= 0) {
            return 0;
          }
          let base = 0;
          if (get.cardtag(card, "yingbian_all")) {
            if (targets.some((current) => {
              const att = get.attitude(player, current);
              if (att <= 0) {
                return current.countCards("he", (card2) => {
                  return get.value(card2, current) > 0;
                }) > 1;
              }
              return current.countCards("ej", (card2) => {
                return get.position(card2) === "j" || get.value(card2, current) <= 0;
              }) > 1;
            })) {
              base += 6;
            }
          }
          if (get.cardtag(card, "yingbian_add")) {
            if (game.hasPlayer((current) => {
              return !targets.includes(current) && lib.filter.targetEnabled2(card, player, current) && get.effect(current, card, player, player) > 0;
            })) {
              base += 5;
            }
          }
          if (get.cardtag(card, "yingbian_hit")) {
            if (game.hasPlayer((current) => {
              return get.attitude(current, player) < 0 && current.hasWuxie();
            })) {
              base += 3 * targets.length;
            }
          }
          return base;
        },
        basic: {
          order: 7.5,
          useful: (card, i) => 9.6 / (2 + i),
          value: (card, player) => {
            let max = 0;
            game.countPlayer((cur) => {
              let dist = get.distance(player, cur);
              if (dist > 1 || card.yingbian_all) {
                max = Math.max(max, lib.card.shunshou.ai.result.target(player, cur) * get.attitude(player, cur));
              } else {
                max = Math.max(max, lib.card.guohe.ai.result.target(player, cur) * get.attitude(player, cur));
              }
            });
            if (max <= 0) {
              return 7;
            }
            if (card.yingbian_all) {
              return 0.75 * max;
            }
            return 0.6 * max;
          }
        },
        result: {
          target(player, target) {
            const discard = get.distance(player, target) > 1;
            if (get.attitude(player, target) <= 0) {
              return target.countCards("he", (card) => {
                return get.value(card, target) > 0 && (discard || card !== target.getEquip("jinhe"));
              }) > 0 ? -1.5 : 1.5;
            }
            const js = target.getCards("j");
            if (js.length && js.some((i) => {
              const cardj = i.viewAs ? { name: i.viewAs } : i;
              if (cardj.name === "xumou_jsrg") {
                return false;
              }
              return get.effect(target, cardj, target, player) < 0;
            })) {
              return 3;
            }
            return -1.5;
          },
          player(player, target) {
            if (get.distance(player, target) > 1) {
              return 0;
            }
            if (get.attitude(player, target) < 0 && !target.countCards("he", (card) => {
              return get.value(card, target) > 0 && card !== target.getEquip("jinhe");
            })) {
              return 0;
            }
            if (get.attitude(player, target) > 1) {
              const js = target.getCards("j");
              if (js.length && js.some((i) => {
                const cardj = i.viewAs ? { name: i.viewAs } : i;
                if (cardj.name === "xumou_jsrg") {
                  return false;
                }
                return get.effect(target, cardj, target, player) < 0;
              })) {
                return 1;
              }
              return 0;
            }
            return 1;
          }
        },
        tag: {
          loseCard: 1,
          gain: 1
        }
      }
    },
    dongzhuxianji: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      selectTarget: -1,
      toself: true,
      filterTarget(card, player, target) {
        return target === player;
      },
      modTarget: true,
      async content(event, trigger, player) {
        const target = event.target;
        await target.chooseToGuanxing(2);
        await target.draw(2);
      },
      ai: {
        basic: {
          order: 7.2,
          useful: 4.5,
          value: 9.2
        },
        result: {
          target: 2.5
        },
        tag: {
          draw: 2
        }
      }
    },
    chuqibuyi: {
      audio: true,
      enable: true,
      type: "trick",
      fullskin: true,
      filterTarget(card, player, target) {
        return target !== player && target.countCards("h") > 0;
      },
      defaultYingbianEffect: "add",
      async content(event, trigger, player) {
        const { target, card } = event;
        if (player.isDead() || !target.hasCards("h")) {
          return;
        }
        const result = await player.choosePlayerCard(target, "h", true).forResult();
        if (!result.bool) {
          return;
        }
        await target.showCards(result.cards);
        if (get.suit(card) !== get.suit(result.cards[0])) {
          await target.damage();
        }
      },
      ai: {
        basic: {
          order: 5,
          useful: 2,
          value: 6
        },
        yingbian(card, player, targets, viewer) {
          if (get.attitude(viewer, player) <= 0) {
            return 0;
          }
          if (game.hasPlayer((current) => {
            return !targets.includes(current) && lib.filter.targetEnabled2(card, player, current) && get.effect(current, card, player, player) > 0;
          })) {
            return 6;
          }
          return 0;
        },
        result: {
          target: (player, target, card) => {
            const suit = get.suit(card);
            const view = player.hasSkillTag("viewHandcard", null, target, true);
            let fz = 0;
            let fm = 0;
            target.getCards("h", (i) => {
              if (i.isKnownBy(player)) {
                if (suit !== get.suit(i)) {
                  if (view || get.is.shownCard(i)) {
                    return -2;
                  }
                  fz++;
                  fm++;
                } else if (!view && !get.is.shownCard(i)) {
                  fm++;
                }
              } else {
                fz += 0.75;
                fm++;
              }
            });
            if (!fm) {
              return 0;
            }
            return -2 * fz / fm;
          }
        },
        tag: {
          damage: 1
        }
      }
    },
    wuxinghelingshan: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      cardcolor: "diamond",
      distance: { attackFrom: -3 },
      ai: {
        basic: {
          equipValue: 2
        }
      },
      skills: ["wuxinghelingshan_skill"]
    },
    wutiesuolian: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u9EC4\u76D6"],
      distance: { attackFrom: -2 },
      ai: {
        basic: {
          equipValue: 2
        }
      },
      skills: ["wutiesuolian_skill"]
    },
    heiguangkai: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip2",
      cardcolor: "club",
      ai: {
        basic: {
          equipValue: 2
        }
      },
      skills: ["heiguangkai_skill"]
    },
    tongque: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip5",
      ai: {
        basic: {
          equipValue: 6.5
        }
      },
      skills: ["tongque_skill"]
    },
    tianjitu: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip5",
      cardcolor: "club",
      skills: ["tianjitu_skill"],
      async onLose({ player }) {
        player.addTempSkill("tianjitu_skill_lose");
      },
      loseDelay: false,
      ai: {
        value(card, player) {
          if (player.countCards("h") > 3 || get.position(card) !== "e") {
            return 0.5;
          }
          return (player.countCards("h") - 4) * 5;
        },
        equipValue(card, player) {
          if (player.countCards("h") > 3 || get.position(card) !== "e") {
            return 0.5;
          }
          return (player.countCards("h") - 4) * 5;
        },
        basic: {
          equipValue: 0.5
        }
      }
    },
    taigongyinfu: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip5",
      bingzhu: ["\u59DC\u5C1A"],
      cardcolor: "spade",
      ai: {
        basic: {
          equipValue: 3
        }
      },
      skills: ["taigongyinfu_skill", "taigongyinfu_link"]
    },
    baipidao: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u66F9\u64CD"],
      distance: { attackFrom: -1 },
      ai: {
        basic: {
          equipValue: 4
        }
      },
      skills: ["baipidao_skill"]
    }
  },
  skill: {
    baipidao_skill: {
      audio: true,
      equipSkill: true,
      trigger: {
        source: "damageSource"
      },
      filter(event, player) {
        var _a, _b;
        return ((_a = event.card) == null ? void 0 : _a.name) === "sha" && event.notLink() && ((_b = event.player) == null ? void 0 : _b.isIn()) && event.player.countGainableCards(player, "h");
      },
      prompt2: "\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C",
      logTarget: "player",
      async content(event, trigger, player) {
        await player.gainPlayerCard(trigger.player, "h", true);
      }
    },
    suijiyingbian_skill: {
      mod: {
        cardname(card, player) {
          if (card.name === "suijiyingbian" && player.storage.suijiyingbian) {
            return player.storage.suijiyingbian;
          }
        },
        cardnature(card, player) {
          if (card.name === "suijiyingbian" && player.storage.suijiyingbian_nature) {
            return player.storage.suijiyingbian_nature;
          }
        }
      },
      trigger: {
        player: ["useCard1", "respond"],
        global: "phaseBeginStart"
      },
      silent: true,
      firstDo: true,
      filter(event, player, name) {
        if (name === "phaseBeginStart") {
          return true;
        }
        const type2 = get.type(event.card);
        return type2 === "basic" || type2 === "trick";
      },
      async content(event, trigger, player) {
        if (event.triggername === "phaseBeginStart") {
          delete player.storage.suijiyingbian;
          delete player.storage.suijiyingbian_nature;
        } else {
          player.storage.suijiyingbian = trigger.card.name;
          player.storage.suijiyingbian_nature = trigger.card.nature;
        }
      }
    },
    wuxinghelingshan_skill: {
      equipSkill: true,
      trigger: { player: "useCard1" },
      filter(event, player) {
        return event.card.name === "sha" && lib.linked.some((n) => n !== "kami" && game.hasNature(event.card, n));
      },
      audio: true,
      direct: true,
      async content(event, trigger, player) {
        const list = lib.linked.slice(0);
        list.remove("kami");
        list.removeArray(get.natureList(trigger.card));
        list.push("cancel2");
        const result = await player.chooseControl(list).set("prompt", get.prompt("wuxinghelingshan_skill")).set("prompt2", `\u5C06${get.translation(trigger.card)}\u8F6C\u6362\u4E3A\u4EE5\u4E0B\u5C5E\u6027\u4E4B\u4E00`).forResult();
        if (result.control !== "cancel2") {
          player.logSkill("wuxinghelingshan_skill");
          player.popup(`${get.translation(result.control)}\u6740`, result.control);
          game.log(trigger.card, "\u88AB\u8F6C\u4E3A\u4E86", `#y${get.translation(result.control)}`, "\u5C5E\u6027");
          game.setNature(trigger.card, result.control);
        }
      }
    },
    wutiesuolian_skill: {
      trigger: { player: "useCardToPlayered" },
      forced: true,
      equipSkill: true,
      audio: true,
      filter(event, player) {
        return event.card.name === "sha" && !event.target.isLinked();
      },
      logTarget: "target",
      async content(event, trigger, player) {
        const target = trigger.target;
        if (!target.isLinked()) {
          target.link();
        }
      }
    },
    heiguangkai_skill: {
      equipSkill: true,
      trigger: { target: "useCardToTargeted" },
      forced: true,
      audio: true,
      filter(event, player) {
        if (event.targets.length < 2) {
          return false;
        }
        if (event.card.name !== "sha") {
          const type2 = get.type(event.card);
          if (type2 !== "trick") {
            return false;
          }
          if (get.color(event.card) !== "black" && !get.tag(event.card, "damage")) {
            return false;
          }
        }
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
        return true;
      },
      async content(event, trigger, player) {
        trigger.excluded.add(player);
      },
      global: "heiguangkai_ai"
    },
    tongque_skill: {
      trigger: { player: "yingbian" },
      equipSkill: true,
      forced: true,
      filter: (event, player) => get.is.yingbianConditional(event.card) && player.getHistory("useCard", (evt) => get.is.yingbianConditional(evt.card)).length < 2,
      async content(event, trigger, player) {
        trigger.forceYingbian = true;
      }
    },
    tianjitu_skill: {
      audio: true,
      trigger: { player: "equipAfter" },
      forced: true,
      equipSkill: true,
      getIndex(event, player) {
        return event.vcards.filter((card) => card.name === "tianjitu").length;
      },
      filter: (event, player) => {
        return player.hasCard((card) => {
          return !event.cards.includes(card) && lib.filter.cardDiscardable(card, player, "tianjitu_skill");
        }, "he");
      },
      async content(event, trigger, player) {
        player.chooseToDiscard(true, (card) => {
          var _a;
          return !((_a = get.event().getTrigger().cards) == null ? void 0 : _a.includes(card));
        }, "he");
      },
      subSkill: {
        lose: {
          audio: "tianjitu_skill",
          forced: true,
          charlotte: true,
          equipSkill: true,
          trigger: {
            player: "loseAfter",
            global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
          },
          filter: (event, player) => {
            return player.countCards("h") < 5;
          },
          getIndex(event, player) {
            const evt = event.getl(player);
            const lostCards = [];
            evt.es.forEach((card) => {
              const VEquip = evt.vcard_map.get(card);
              if (VEquip.name === "tianjitu") {
                lostCards.add(VEquip);
              }
            });
            return lostCards.length;
          },
          async content(event, trigger, player) {
            player.drawTo(5);
          }
        }
      }
    },
    taigongyinfu_skill: {
      equipSkill: true,
      audio: true,
      trigger: { player: "phaseUseEnd" },
      direct: true,
      filter(event, player) {
        return player.hasCards("h");
      },
      async content(event, trigger, player) {
        const result = await player.chooseCard("h", "\u662F\u5426\u53D1\u52A8\u3010\u592A\u516C\u9634\u7B26\u3011\u91CD\u94F8\u4E00\u5F20\u624B\u724C\uFF1F", lib.filter.cardRecastable).set("ai", (card) => 5 - get.value(card)).forResult();
        if (result.bool) {
          player.logSkill("taigongyinfu_skill");
          await player.recast(result.cards);
        }
      }
    },
    taigongyinfu_link: {
      audio: "taigongyinfu_skill",
      trigger: { player: "phaseUseBegin" },
      equipSkill: true,
      direct: true,
      async content(event, trigger, player) {
        const result = await player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u592A\u516C\u9634\u7B26\u3011\u6A2A\u7F6E\u6216\u91CD\u7F6E\u4E00\u540D\u89D2\u8272\uFF1F").set("ai", (target) => get.effect(target, { name: "tiesuo" }, _status.event.player, _status.event.player)).forResult();
        if (result.bool) {
          const target = result.targets[0];
          player.logSkill("taigongyinfu_link", target);
          await target.link();
        }
      },
      ai: {
        expose: 0.2
      }
    },
    _yingbian: {
      trigger: { player: "yingbian" },
      forced: true,
      popup: false,
      ruleSkill: true,
      forceLoad: true,
      filter(event, player) {
        if (event.card.yingbian) {
          return false;
        }
        const temporaryYingbian = event.temporaryYingbian || [];
        const card = event.card;
        if (temporaryYingbian.includes("force") || get.cardtag(card, "yingbian_force")) {
          return true;
        }
        const forceYingbian = event.forceYingbian || player.hasSkillTag("forceYingbian");
        for (const entry of lib.yingbian.condition.simple) {
          const key = entry[0];
          if ((temporaryYingbian.includes(key) || get.cardtag(card, `yingbian_${key}`)) && (forceYingbian || entry[1](event))) {
            return true;
          }
        }
        const complexYingbianConditions = get.complexYingbianConditions();
        return temporaryYingbian.some((value) => complexYingbianConditions.includes(value)) || get.is.complexlyYingbianConditional(card);
      },
      content: [
        // step 0
        async (event, trigger, player) => {
          event.card = trigger.card;
          event.temporaryYingbian = trigger.temporaryYingbian || [];
          let yingbianConditionSatisfied = false;
          lib.yingbian.condition.simple.forEach((value, key) => {
            if (!event.temporaryYingbian.includes(key) && !get.cardtag(event.card, `yingbian_${key}`) || !value(trigger)) {
              return;
            }
            player.popup(`yingbian_${key}_tag`, lib.yingbian.condition.color.get(key));
            yingbianConditionSatisfied = true;
          });
          if (event.temporaryYingbian.includes("force") || get.cardtag(event.card, "yingbian_force") || trigger.forceYingbian || player.hasSkillTag("forceYingbian")) {
            player.popup("yingbian_force_tag", lib.yingbian.condition.color.get("force"));
            yingbianConditionSatisfied = true;
          }
          if (yingbianConditionSatisfied) {
            game.log(player, "\u89E6\u53D1\u4E86", event.card, "\u7684\u5E94\u53D8\u6761\u4EF6");
            event.goto(4);
          } else if ((event.num = 0) >= (event.yingbianConditions = get.complexYingbianConditions()).length) {
            event.finish();
          }
        },
        // step 1
        async (event, trigger) => {
          var _a;
          const yingbianCondition = event.yingbianConditions[event.num];
          if (event.temporaryYingbian.includes(yingbianCondition) || get.cardtag(event.card, `yingbian_${yingbianCondition}`)) {
            (_a = lib.yingbian.condition.complex.get(yingbianCondition)) == null ? void 0 : _a(trigger);
          } else {
            event.goto(3);
          }
        },
        // step 2
        async (event, _trigger, _player, result) => {
          if (result.bool) {
            event.goto(4);
          }
        },
        // step 3
        async (event) => {
          event.num++;
          if (event.num < event.yingbianConditions.length) {
            event.goto(1);
          } else {
            event.finish();
          }
        },
        // step 4
        async (event, trigger, player) => {
          const { card } = event;
          trigger.card.yingbian = true;
          let yingbianEffectExecuted = false;
          lib.yingbian.effect.forEach((value, key) => {
            if (!event.temporaryYingbian.includes(key) && !get.cardtag(card, `yingbian_${key}`)) {
              return;
            }
            game.yingbianEffect(trigger, value);
            yingbianEffectExecuted = true;
          });
          if (!yingbianEffectExecuted) {
            const defaultYingbianEffect = get.defaultYingbianEffect(card);
            if (lib.yingbian.effect.has(defaultYingbianEffect)) {
              game.yingbianEffect(trigger, lib.yingbian.effect.get(defaultYingbianEffect));
              yingbianEffectExecuted = true;
            }
          }
          if (yingbianEffectExecuted) {
            player.addTempSkill("yingbian_changeTarget");
          }
        }
      ]
    },
    yingbian_changeTarget: {
      trigger: { player: "useCard2" },
      forced: true,
      popup: false,
      charlotte: true,
      filter(event, player) {
        if (event.yingbian_removeTarget && event.targets && event.targets.length > 1) {
          return true;
        }
        if (!event.yingbian_addTarget) {
          return false;
        }
        const info = get.info(event.card);
        if (info.allowMultiple === false) {
          return false;
        }
        if (event.targets && !info.multitarget) {
          if (game.hasPlayer((current) => {
            return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current);
          })) {
            return true;
          }
        }
        return false;
      },
      async content(event, trigger, player) {
        if (trigger.yingbian_addTarget) {
          const result2 = await player.chooseTarget(`\u5E94\u53D8\uFF1A\u662F\u5426\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u4E00\u4E2A\u76EE\u6807\uFF1F`, (card, player2, target) => {
            const evt = _status.event.getTrigger();
            const triggerCard = evt.card;
            return !evt.targets.includes(target) && lib.filter.targetEnabled2(triggerCard, player2, target) && lib.filter.targetInRange(triggerCard, player2, target);
          }).set("ai", (target) => {
            const player2 = _status.event.player;
            const card = _status.event.getTrigger().card;
            return get.effect(target, card, player2, player2);
          }).forResult();
          if (result2.bool) {
            const target = result2.targets[0];
            player.line(target, "green");
            game.log(player, "\u53D1\u52A8\u5E94\u53D8\u6548\u679C\uFF0C\u4EE4", target, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
            trigger.targets.add(target);
          }
        }
        if (!trigger.yingbian_removeTarget || trigger.targets.length <= 1) {
          return;
        }
        const result = await player.chooseTarget(`\u5E94\u53D8\uFF1A\u662F\u5426\u4E3A${get.translation(trigger.card)}\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807\uFF1F`, (card, player2, target) => {
          const evt = _status.event.getTrigger();
          return evt.targets.includes(target);
        }).set("ai", (target) => {
          const player2 = _status.event.player;
          const card = _status.event.getTrigger().card;
          return -get.effect(target, card, player2, player2);
        }).forResult();
        if (result.bool) {
          const target = result.targets[0];
          player.line(target, "green");
          game.log(player, "\u53D1\u52A8\u5E94\u53D8\u6548\u679C\uFF0C\u5C06", target, "\u4ECE", trigger.card, "\u7684\u76EE\u6807\u4E2D\u79FB\u9664\u4E86");
          trigger.targets.remove(target);
        }
      }
    },
    heiguangkai_ai: {
      ai: {
        effect: {
          player(card, player, target) {
            if (typeof card !== "object" || !target || get.name(card) !== "sha" && (get.type(card) !== "trick" || get.color(card) !== "black" && !get.tag(card, "damage"))) {
              return;
            }
            if (!target.hasSkill("heiguangkai_skill") || target.hasSkillTag("unequip2") || player.hasSkillTag("unequip", false, {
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
            const targets = [];
            const evt = _status.event.getParent("useCard");
            targets.addArray(ui.selected.targets);
            if (evt && evt.card === card) {
              targets.addArray(evt.targets);
            }
            if (targets.length) {
              if (targets.length > 1 || !targets.includes(target)) {
                return "zeroplayertarget";
              }
              return;
            }
            const info = get.info(card);
            if (!info || info.notarget || !info.filterTarget) {
              return;
            }
            let range;
            const select = get.copy(info.selectTarget);
            let filter;
            if (select === void 0) {
              range = [1, 1];
            } else if (typeof select === "number") {
              range = [select, select];
            } else if (get.itemtype(select) === "select") {
              range = select;
            } else if (typeof select === "function") {
              range = select(card, player);
              if (typeof range === "number") {
                range = [range, range];
              }
            }
            if (info.singleCard) {
              range = [1, 1];
            }
            game.checkMod(card, player, range, "selectTarget", player);
            if (range[1] < -1) {
              range = [1, 1];
            } else if (range[0] < 0) {
              if (info.filterTarget === true) {
                filter = game.players.length;
              } else {
                filter = game.countPlayer((current) => {
                  return info.filterTarget(card, player, current);
                });
              }
              range = [filter, filter];
            }
            if (!range) {
              return;
            }
            if (range[0] > 1 && range[1] > 1) {
              return "zeroplayertarget";
            }
            return [1, 0, 0.7, 0];
          }
        }
      }
    }
  },
  translate: {
    suijiyingbian: "\u968F\u673A\u5E94\u53D8",
    suijiyingbian_info: "\u6B64\u724C\u7684\u724C\u540D\u89C6\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u6216\u6253\u51FA\u7684\u4E0A\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u724C\u540D\u3002",
    zhujinqiyuan: "\u9010\u8FD1\u5F03\u8FDC",
    zhujinqiyuan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u82E5\u4F60\u81F3\u5176\u8DDD\u79BB\u7684\u5927\u4E8E1\uFF0C\u4F60\u5F03\u7F6E\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u81F3\u5176\u7684\u8DDD\u79BB\u7B49\u4E8E1\uFF0C\u4F60\u83B7\u5F97\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002",
    dongzhuxianji: "\u6D1E\u70DB\u5148\u673A",
    dongzhuxianji_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u5305\u542B\u4F60\u5728\u5185\u7684\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u535C\u7B972\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002",
    chuqibuyi: "\u51FA\u5176\u4E0D\u610F",
    chuqibuyi_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u4F60\u5C55\u793A\u5176\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6B64\u724C\u4E0E\u3010\u51FA\u5176\u4E0D\u610F\u3011\u7684\u82B1\u8272\u4E0D\u540C\uFF0C\u5219\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
    wuxinghelingshan: "\u4E94\u884C\u9E64\u7FCE\u6247",
    wuxinghelingshan_skill: "\u4E94\u884C\u9E64\u7FCE\u6247",
    wuxinghelingshan_info: "\u5F53\u4F60\u58F0\u660E\u4F7F\u7528\u4E0D\u4E3A\u795E\u5C5E\u6027\u7684\u5C5E\u6027\u3010\u6740\u3011\u540E\uFF0C\u4F60\u53EF\u5C06\u6B64\u3010\u6740\u3011\u7684\u5C5E\u6027\u6539\u4E3A\u4E0D\u4E3A\u795E\u5C5E\u6027\u7684\u5176\u4ED6\u5C5E\u6027\u3002",
    wutiesuolian: "\u4E4C\u94C1\u9501\u94FE",
    wutiesuolian_skill: "\u4E4C\u94C1\u9501\u94FE",
    wutiesuolian_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u82E5\u5176\u672A\u6A2A\u7F6E\uFF0C\u5219\u5176\u6A2A\u7F6E\u3002",
    heiguangkai: "\u9ED1\u5149\u94E0",
    heiguangkai_skill: "\u9ED1\u5149\u94E0",
    heiguangkai_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u6216\u4F24\u5BB3\u7C7B\u9526\u56CA\u724C\u6216\u9ED1\u8272\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u6B64\u724C\u7684\u76EE\u6807\u6570\u5927\u4E8E1\uFF0C\u5219\u4F60\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002",
    tongque: "\u94DC\u96C0",
    tongque_skill: "\u94DC\u96C0",
    tongque_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E8E\u4E00\u56DE\u5408\u5185\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u5E26\u6709\u201C\u5E94\u53D8\u201D\u6548\u679C\u7684\u724C\u65E0\u89C6\u6761\u4EF6\u76F4\u63A5\u751F\u6548\u3002",
    tianjitu: "\u5929\u673A\u56FE",
    tianjitu_skill: "\u5929\u673A\u56FE",
    tianjitu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u6B64\u724C\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u65F6\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u4E0D\u4E3A\u6B64\u3010\u5929\u673A\u56FE\u3011\u7684\u724C\u3002\u5F53\u6B64\u724C\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u4E94\u5F20\u3002",
    taigongyinfu: "\u592A\u516C\u9634\u7B26",
    taigongyinfu_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6A2A\u7F6E\u6216\u91CD\u7F6E\u4E00\u540D\u89D2\u8272\u3002\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u624B\u724C\u3002",
    baipidao: "\u767E\u8F9F\u5200",
    baipidao_skill: "\u767E\u8F9F\u5200",
    baipidao_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u53EF\u4EE5\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C\u3002",
    taigongyinfu_skill: "\u592A\u516C\u9634\u7B26",
    taigongyinfu_link: "\u592A\u516C\u9634\u7B26",
    yingbian_zhuzhan_tag: "\u52A9\u6218",
    yingbian_kongchao_tag: "\u7A7A\u5DE2",
    yingbian_fujia_tag: "\u5BCC\u7532",
    yingbian_canqu_tag: "\u6B8B\u8EAF",
    yingbian_force_tag: "\u5E94\u53D8",
    _yingbian: "\u5E94\u53D8",
    yingbian_changeTarget: "\u5E94\u53D8",
    yingbian_add_tag: "(\u76EE\u6807+)",
    yingbian_remove_tag: "(\u76EE\u6807-)",
    yingbian_damage_tag: "(\u4F24\u5BB3+)",
    yingbian_draw_tag: "(\u6478\u724C)",
    yingbian_gain_tag: "(\u53CD\u7532)",
    yingbian_hit_tag: "(\u5F3A\u547D)",
    yingbian_all_tag: "(\u53CC\u9879)"
  },
  list: [
    ["spade", 1, "juedou"],
    ["spade", 1, "taigongyinfu"],
    ["spade", 1, "guding"],
    ["spade", 2, "cixiong"],
    ["spade", 2, "bagua"],
    ["spade", 2, "tengjia"],
    ["spade", 2, "suijiyingbian"],
    ["spade", 3, "jiu"],
    ["spade", 3, "zhujinqiyuan"],
    ["spade", 3, "shuiyanqijunx", null, ["yingbian_zhuzhan", "yingbian_add"]],
    ["spade", 4, "sha", "thunder"],
    ["spade", 4, "guohe"],
    ["spade", 4, "shuiyanqijunx", null, ["yingbian_zhuzhan", "yingbian_add"]],
    ["spade", 5, "sha", "thunder"],
    ["spade", 5, "qinglong"],
    ["spade", 5, "jueying"],
    ["spade", 6, "sha", "thunder"],
    ["spade", 6, "lebu"],
    ["spade", 6, "qinggang"],
    ["spade", 7, "sha", "ice"],
    ["spade", 7, "sha", "ice"],
    ["spade", 7, "nanman", null, ["yingbian_fujia", "yingbian_remove"]],
    ["spade", 8, "sha", "ice"],
    ["spade", 8, "sha", "ice"],
    ["spade", 8, "sha", "ice"],
    ["spade", 9, "sha", null, ["yingbian_canqu", "yingbian_add"]],
    ["spade", 9, "sha", null, ["yingbian_canqu", "yingbian_add"]],
    ["spade", 9, "jiu"],
    ["spade", 10, "sha"],
    ["spade", 10, "sha", null, ["yingbian_zhuzhan", "yingbian_add"]],
    ["spade", 10, "bingliang"],
    ["spade", 11, "wuxie"],
    ["spade", 11, "shunshou"],
    ["spade", 11, "tiesuo"],
    ["spade", 12, "zhujinqiyuan", null, ["yingbian_fujia", "yingbian_hit"]],
    ["spade", 12, "tiesuo"],
    ["spade", 12, "zhangba"],
    ["spade", 13, "wuxie", null, ["yingbian_kongchao", "yingbian_draw"]],
    ["spade", 13, "nanman", null, ["yingbian_fujia", "yingbian_remove"]],
    ["spade", 13, "dawan"],
    ["heart", 1, "taoyuan", null, ["yingbian_fujia", "yingbian_remove"]],
    ["heart", 1, "wanjian", null, ["yingbian_fujia", "yingbian_remove"]],
    ["heart", 1, "wuxie"],
    ["heart", 2, "shan", null, ["yingbian_kongchao", "yingbian_draw"]],
    ["heart", 2, "shan", null, ["yingbian_kongchao", "yingbian_draw"]],
    ["heart", 2, "guohe", null, ["yingbian_zhuzhan", "yingbian_add"]],
    ["heart", 3, "wugu"],
    ["heart", 3, "tao"],
    ["heart", 3, "chuqibuyi"],
    ["heart", 4, "sha", "fire"],
    ["heart", 4, "tao"],
    ["heart", 4, "wugu"],
    ["heart", 5, "chitu"],
    ["heart", 5, "tao"],
    ["heart", 5, "qilin"],
    ["heart", 6, "tao"],
    ["heart", 6, "tao"],
    ["heart", 6, "lebu"],
    ["heart", 7, "sha", "fire"],
    ["heart", 7, "tao"],
    ["heart", 7, "dongzhuxianji"],
    ["heart", 8, "tao"],
    ["heart", 8, "shan"],
    ["heart", 8, "dongzhuxianji"],
    ["heart", 9, "tao"],
    ["heart", 9, "shan"],
    ["heart", 9, "dongzhuxianji"],
    ["heart", 10, "sha", "fire", ["yingbian_kongchao", "yingbian_damage"]],
    ["heart", 10, "sha"],
    ["heart", 10, "sha"],
    ["heart", 11, "sha"],
    ["heart", 11, "shan"],
    ["heart", 11, "dongzhuxianji"],
    ["heart", 12, "tao"],
    ["heart", 12, "shan"],
    ["heart", 12, "guohe"],
    ["heart", 12, "shandian"],
    ["heart", 13, "wuxie", null, ["yingbian_kongchao", "yingbian_gain"]],
    ["heart", 13, "shan"],
    ["heart", 13, "zhuahuang"],
    ["club", 1, "juedou"],
    ["club", 1, "zhuge"],
    ["club", 1, "huxinjing"],
    ["club", 2, "sha", null, ["yingbian_kongchao", "yingbian_add"]],
    ["club", 2, "heiguangkai"],
    ["club", 2, "tengjia"],
    ["club", 2, "renwang"],
    ["club", 3, "sha", null, ["yingbian_kongchao", "yingbian_add"]],
    ["club", 3, "jiu"],
    ["club", 3, "zhujinqiyuan", null, ["yingbian_zhuzhan", "yingbian_add"]],
    ["club", 4, "sha", null, ["yingbian_kongchao", "yingbian_add"]],
    ["club", 4, "bingliang"],
    ["club", 4, "zhujinqiyuan", null, ["yingbian_zhuzhan", "yingbian_add"]],
    ["club", 5, "sha"],
    ["club", 5, "sha", "thunder"],
    ["club", 5, "dilu"],
    ["club", 6, "sha"],
    ["club", 6, "sha", "thunder"],
    ["club", 6, "lebu"],
    ["club", 7, "sha"],
    ["club", 7, "sha", "thunder"],
    ["club", 7, "nanman", null, ["yingbian_fujia", "yingbian_remove"]],
    ["club", 8, "sha"],
    ["club", 8, "sha", "thunder"],
    ["club", 8, "sha"],
    ["club", 9, "sha", "thunder"],
    ["club", 9, "sha", "thunder"],
    ["club", 9, "jiu"],
    ["club", 10, "sha", "thunder"],
    ["club", 10, "sha", "thunder"],
    ["club", 10, "tiesuo"],
    ["club", 11, "sha"],
    ["club", 11, "sha", null, ["yingbian_canqu", "yingbian_add"]],
    ["club", 11, "tiesuo"],
    ["club", 12, "wuxie"],
    ["club", 12, "tianjitu"],
    ["club", 12, "tiesuo"],
    ["club", 13, "wuxie", null, ["yingbian_canqu", "yingbian_draw"]],
    ["club", 13, "tongque"],
    ["club", 13, "tiesuo"],
    ["diamond", 1, "juedou"],
    ["diamond", 1, "zhuge"],
    ["diamond", 1, "wuxinghelingshan"],
    ["diamond", 2, "tao"],
    ["diamond", 2, "shan", null, ["yingbian_kongchao", "yingbian_draw"]],
    ["diamond", 2, "shan", null, ["yingbian_kongchao", "yingbian_draw"]],
    ["diamond", 3, "tao"],
    ["diamond", 3, "shan"],
    ["diamond", 3, "shunshou"],
    ["diamond", 4, "sha", "fire", ["yingbian_kongchao", "yingbian_damage"]],
    ["diamond", 4, "shan", null, ["yingbian_canqu", "yingbian_gain"]],
    ["diamond", 4, "shunshou"],
    ["diamond", 5, "sha", "fire"],
    ["diamond", 5, "shan"],
    ["diamond", 5, "guanshi"],
    ["diamond", 6, "sha"],
    ["diamond", 6, "shan"],
    ["diamond", 6, "shan"],
    ["diamond", 7, "sha"],
    ["diamond", 7, "shan"],
    ["diamond", 7, "shan"],
    ["diamond", 8, "sha", null, ["yingbian_canqu", "yingbian_hit"]],
    ["diamond", 8, "shan"],
    ["diamond", 8, "shan"],
    ["diamond", 9, "sha"],
    ["diamond", 9, "shan"],
    ["diamond", 9, "jiu"],
    ["diamond", 10, "sha", "fire"],
    ["diamond", 10, "shan"],
    ["diamond", 10, "shan"],
    ["diamond", 11, "shan"],
    ["diamond", 11, "shan"],
    ["diamond", 11, "shan"],
    ["diamond", 12, "tao"],
    ["diamond", 12, "chuqibuyi"],
    ["diamond", 12, "wutiesuolian"],
    ["diamond", 12, "wuxie"],
    ["diamond", 13, "sha"],
    ["diamond", 13, "zixin"],
    ["diamond", 13, "hualiu"],
    ["diamond", 5, "muniu"]
  ],
  help: {
    \u5E94\u53D8\u7BC7: `<div style="margin:10px">\u5E94\u53D8\u673A\u5236</div><ul style="margin-top:0"><li>\u5F53\u4E00\u540D\u89D2\u8272\u58F0\u660E\u4F7F\u7528\u53F3\u4E0B\u89D2\u6807\u6CE8\u4E86\u5E94\u53D8\u6761\u4EF6\u7684\u5361\u724C\u540E\uFF0C\u82E5\u5176\u6EE1\u8DB3\u5E94\u53D8\u6761\u4EF6\uFF0C\u5219\u5176\u89E6\u53D1\u6B64\u724C\u7684\u201C\u5E94\u53D8\u201D\u6548\u679C\u3002<br><li>\u957F\u6309\u6216\u9F20\u6807\u53F3\u952E\u70B9\u51FB\u5361\u724C\uFF0C\u5373\u53EF\u67E5\u770B\u6B64\u724C\u6240\u62E5\u6709\u7684\u5E94\u53D8\u6548\u679C\u3002<br><li>\u5E94\u53D8\u6761\u4EF6<br><ul style="padding-left:20px;padding-top:5px"><li>\u7A7A\u5DE2\uFF1A\u8BE5\u89D2\u8272\u58F0\u660E\u4F7F\u7528\u6B64\u724C\u540E\uFF0C\u5176\u624B\u724C\u6570\u4E3A0\u3002<br><li>\u5BCC\u7532\uFF1A\u8BE5\u89D2\u8272\u58F0\u660E\u4F7F\u7528\u6B64\u724C\u540E\uFF0C\u5176\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\u6216\u4E4B\u4E00\u3002<br><li>\u6B8B\u8EAF\uFF1A\u8BE5\u89D2\u8272\u58F0\u660E\u4F7F\u7528\u6B64\u724C\u540E\uFF0C\u5176\u4F53\u529B\u503C\u4E3A1\u3002<br><li>\u52A9\u6218\uFF1A\u8BE5\u89D2\u8272\u58F0\u660E\u4F7F\u7528\u6B64\u724C\u540E\uFF0C\u5176\u53D1\u8D77\u201C\u52A9\u6218\u201D\u3002\u5176\u4ED6\u89D2\u8272\u53EF\u5F03\u7F6E\u4E00\u5F20\u4E0E\u6B64\u724C\u7C7B\u578B\u76F8\u540C\u7684\u5361\u724C\uFF0C\u54CD\u5E94\u6B64\u201C\u52A9\u6218\u201D\u3002\u82E5\u6709\u89D2\u8272\u54CD\u5E94\uFF0C\u5219\u89C6\u4E3A\u5176\u5E94\u53D8\u6210\u529F\u3002</ul></ul>`
  }
};
export {
  yingbian_default as default,
  type
};
