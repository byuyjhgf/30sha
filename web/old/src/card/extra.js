import { lib, game, ui, get, ai, _status } from "noname";
const type = "card";
var extra_default = {
  name: "extra",
  connect: true,
  card: {
    muniu: {
      fullskin: true,
      type: "equip",
      subtype: "equip5",
      nomod: true,
      async onEquip(event, trigger, player) {
        var _a;
        const { card } = event;
        if (card && ((_a = card.storages) == null ? void 0 : _a.length)) {
          player.directgains(card.storages, null, "muniu");
        }
        player.markSkill("muniu_skill");
      },
      forceDie: true,
      async onLose(event, trigger, player) {
        var _a;
        const { card } = event;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.used) {
          card.storage.used = 0;
        }
        if (!player.countVCards("e", (i) => i.name === "muniu")) {
          player.unmarkSkill("muniu_skill");
        } else {
          player.markSkill("muniu_skill");
        }
        if (!card || !card.storages || !card.storages.length) {
          return;
        }
        if ((!event.getParent(3) || event.getParent(3).name !== "swapEquip") && (event.getParent().type !== "equip" || event.getParent().swapEquip)) {
          player.lose(card.storages, ui.discardPile);
          player.$throw(card.storages, 1e3);
          player.popup("muniu");
          game.log(card, "\u6389\u843D\u4E86", card.storages);
          card.storages.length = 0;
        } else {
          player.lose(card.storages, ui.special);
        }
      },
      clearLose: true,
      equipDelay: false,
      loseDelay: false,
      skills: ["muniu_skill", "muniu_skill7"],
      ai: {
        equipValue(card) {
          if (card.storages) {
            return 7 + card.storages.length;
          }
          return 7;
        },
        basic: {
          equipValue: 7
        }
      }
    },
    jiu: {
      audio: true,
      fullskin: true,
      type: "basic",
      toself: true,
      enable(event, player) {
        return true;
      },
      lianheng: true,
      logv: false,
      savable(card, player, dying) {
        return dying === player || player.hasSkillTag("jiuOther", null, dying, true);
      },
      usable: 1,
      selectTarget: -1,
      modTarget: true,
      filterTarget(card, player, target) {
        return target === player;
      },
      async content(event, trigger, player) {
        const target = event.target;
        const targets = event.targets;
        const cards = event.cards;
        let card = event.card;
        if (typeof event.baseDamage !== "number") {
          event.baseDamage = 1;
        }
        if (target.isDying() || event.getParent(2).type === "dying") {
          target.recover();
          if (_status.currentPhase === target && typeof target.getStat().card.jiu === "number") {
            target.getStat().card.jiu--;
          }
        } else {
          game.addVideo("jiuNode", target, true);
          if (cards && cards.length) {
            card = cards[0];
          }
          if (!target.storage.jiu) {
            target.storage.jiu = 0;
          }
          target.storage.jiu += event.baseDamage;
          game.broadcastAll(
            (target2, card2, gain2) => {
              target2.addSkill("jiu");
              if (!target2.node.jiu && lib.config.jiu_effect) {
                target2.node.jiu = ui.create.div(".playerjiu", target2.node.avatar);
                target2.node.jiu2 = ui.create.div(".playerjiu", target2.node.avatar2);
              }
              if (gain2 && card2.clone && (card2.clone.parentNode === target2.parentNode || card2.clone.parentNode === ui.arena)) {
                card2.clone.moveDelete(target2);
              }
            },
            target,
            card,
            target === targets[0] && cards.length === 1
          );
          if (target === targets[0] && cards.length === 1) {
            if (card.clone && (card.clone.parentNode === target.parentNode || card.clone.parentNode === ui.arena)) {
              game.addVideo("gain2", target, get.cardsInfo([card]));
            }
          }
        }
      },
      ai: {
        basic: {
          useful: (card, i) => {
            if (_status.event.player.hp > 1) {
              if (i === 0) {
                return 4;
              }
              return 1;
            }
            if (i === 0) {
              return 7.3;
            }
            return 3;
          },
          value: (card, player, i) => {
            if (player.hp > 1) {
              if (i === 0) {
                return 5;
              }
              return 1;
            }
            if (i === 0) {
              return 7.3;
            }
            return 3;
          }
        },
        order(item, player) {
          if (_status.event.dying) {
            return 9;
          }
          const sha = get.order({ name: "sha" });
          if (sha <= 0) {
            return 0;
          }
          let usable = player.getCardUsable("sha");
          if (usable < 2 && player.hasCard((i) => get.name(i, player) === "zhuge", "hs")) {
            usable = Infinity;
          }
          const shas = Math.min(usable, player.mayHaveSha(player, "use", item, "count"));
          if (shas !== 1 || lib.config.mode === "stone" && !player.isMin() && player.getActCount() + 1 >= player.actcount) {
            return 0;
          }
          return sha + 0.2;
        },
        result: {
          target: (player, target, card) => {
            if (target && target.isDying()) {
              return 2;
            }
            if (!target || target._jiu_temp || !target.isPhaseUsing()) {
              return 0;
            }
            let effs = { order: 0 };
            let temp;
            target.getCards("hs", (i) => {
              if (get.name(i) !== "sha" || ui.selected.cards.includes(i)) {
                return false;
              }
              temp = get.order(i, target);
              if (temp < effs.order) {
                return false;
              }
              if (temp > effs.order) {
                effs = { order: temp };
              }
              effs[i.cardid] = {
                card: i,
                target: null,
                eff: 0
              };
            });
            delete effs.order;
            for (const i in effs) {
              if (!lib.filter.filterCard(effs[i].card, target)) {
                continue;
              }
              game.filterPlayer((current) => {
                if (get.attitude(target, current) >= 0 || !target.canUse(effs[i].card, current, null, true) || current.hasSkillTag("filterDamage", null, {
                  player: target,
                  card: effs[i].card,
                  jiu: true
                })) {
                  return false;
                }
                temp = get.effect(current, effs[i].card, target, player);
                if (temp <= effs[i].eff) {
                  return false;
                }
                effs[i].target = current;
                effs[i].eff = temp;
                return false;
              });
              if (!effs[i].target) {
                continue;
              }
              if (target.hasSkillTag(
                "directHit_ai",
                true,
                {
                  target: effs[i].target,
                  card: i
                },
                true
              ) || //(Math.min(target.getCardUsable("sha"), target.mayHaveSha(player, "use", item, "count")) === 1 && (
              target.needsToDiscard() > Math.max(0, 3 - target.hp) || !effs[i].target.mayHaveShan(player, "use")) {
                delete target._jiu_temp;
                return 1;
              }
            }
            delete target._jiu_temp;
            return 0;
          }
        },
        tag: {
          save: 1,
          recover: 0.1
        }
      }
    },
    huogong: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      cardnature: "fire",
      filterTarget(card, player, target) {
        return target.hasCards("h");
      },
      async content(event, trigger, player) {
        var _a, _b;
        const target = event.target;
        const showPosition = event.showPosition === void 0 ? "h" : event.showPosition;
        if (!target.hasCards(showPosition)) {
          return event.finish();
        }
        (_a = event.chooseToShow) != null ? _a : event.chooseToShow = async (event2, player2, target2) => {
          const showPosition2 = event2.showPosition === void 0 ? "h" : event2.showPosition;
          const filterShow = event2.filterShow === void 0 ? () => true : event2.filterShow;
          let result3;
          if (target2.countCards(showPosition2) === 1) {
            result3 = { bool: true, cards: target2.getCards(showPosition2) };
          } else {
            result3 = await target2.chooseCard(true, showPosition2, "\u8BF7\u9009\u62E9\u3010\u706B\u653B\u3011\u8981\u5C55\u793A\u7684\u724C", filterShow).set("ai", (card) => {
              if (_status.event.getRand() < 0.5) {
                return Math.random();
              }
              return get.value(card);
            }).forResult();
          }
          return result3;
        };
        const result = await event.chooseToShow(event, player, target);
        event.showResult = result;
        const { cards } = result;
        event.cards2 = cards;
        const showEvent = target.showCards(cards, `${get.translation(target)}\u56E0\u3010\u706B\u653B\u3011\u5C55\u793A\u7684\u724C`).set("closeDialog", false);
        await showEvent;
        const videoId = showEvent.videoId;
        event.videoId = videoId;
        (_b = event.chooseToDiscard) != null ? _b : event.chooseToDiscard = async (event2, player2, target2) => {
          const discardPosition = event2.discardPosition === void 0 ? "h" : event2.discardPosition;
          const cards2 = event2.cards2;
          const filterDiscard = event2.filterDiscard === void 0 ? { suit: get.suit(cards2[0]) } : event2.filterDiscard;
          const result3 = await player2.chooseToDiscard(discardPosition, filterDiscard).set("ai", (card) => {
            const evt = _status.event.getParent();
            if (get.damageEffect(evt.target, evt.player, evt.player, "fire") > 0) {
              return 6.2 + Math.min(4, evt.player.hp) - get.value(card, evt.player);
            }
            return -1;
          }).set("prompt", false).forResult();
          return result3;
        };
        const result2 = await event.chooseToDiscard(event, player, target);
        event.discardResult = result2;
        if (result2 == null ? void 0 : result2.bool) {
          await target.damage("fire");
        } else {
          target.addTempSkill("huogong2");
        }
        game.addVideo("cardDialog", null, videoId);
        game.broadcastAll("closeDialog", videoId);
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
              if (typeof _status.event.filterCard === "function" && _status.event.filterCard(new lib.element.VCard({ name: "huogong" }), player, _status.event)) {
                return -10;
              }
              if (_status.event.skill) {
                const viewAs = get.info(_status.event.skill).viewAs;
                if (viewAs === "huogong") {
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
                if (!target.countCards("h", (card) => {
                  return player.countCards("h", (card2) => {
                    return get.suit(card2) === get.suit(card);
                  });
                })) {
                  return 0;
                }
              }
            }
            if (target === player) {
              if (typeof _status.event.filterCard === "function" && _status.event.filterCard(new lib.element.VCard({ name: "huogong" }), player, _status.event)) {
                return -1.15;
              }
              if (_status.event.skill) {
                const viewAs = get.info(_status.event.skill).viewAs;
                if (viewAs === "huogong") {
                  return -1.15;
                }
                if (viewAs && viewAs.name === "huogong") {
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
    tiesuo: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget: true,
      selectTarget: [1, 2],
      complexTarget: true,
      async content(event, trigger, player) {
        await event.target.link();
      },
      recastable: true,
      ai: {
        wuxie: (target, card, player, viewer, status) => {
          if (status * get.attitude(viewer, player._trueMe || player) > 0 || target.hasSkillTag("noLink") || target.hasSkillTag("nodamage") || target.hasSkillTag("nofire") || target.hasSkillTag("nothunder")) {
            return 0;
          }
          if (get.damageEffect(target, player, viewer, "thunder") >= 0 || get.damageEffect(target, player, viewer, "fire") >= 0) {
            return 0;
          }
          if (target.hp + target.hujia > 2 && target.mayHaveShan(viewer, "use")) {
            return 0;
          }
        },
        basic: {
          order: 7.3,
          useful: 1.2,
          value: 4
        },
        result: {
          target: (player, target) => {
            if (target.hasSkillTag("link") || target.hasSkillTag("noLink")) {
              return 0;
            }
            const curs = game.filterPlayer((current) => {
              if (current.hasSkillTag("noLink") || current.hasSkillTag("nodamage")) {
                return false;
              }
              return !current.hasSkillTag("nofire") || !current.hasSkillTag("nothunder");
            });
            if (curs.length < 2) {
              return 0;
            }
            const f = target.hasSkillTag("nofire");
            const t = target.hasSkillTag("nothunder");
            let res = 0.9;
            if (f && t || target.hasSkillTag("nodamage")) {
              return 0;
            }
            if (f || t) {
              res = 0.45;
            }
            if (!f && target.getEquip("tengjia")) {
              res *= 2;
            }
            if (!target.isLinked()) {
              res = -res;
            }
            if (ui.selected.targets.length) {
              return res;
            }
            let fs = 0;
            let es = 0;
            const att = get.attitude(player, target);
            let linkf = false;
            let alink = true;
            curs.forEach((i) => {
              const atti = get.attitude(player, i);
              if (atti > 0) {
                fs++;
                if (i.isLinked()) {
                  linkf = true;
                }
              } else if (atti < 0) {
                es++;
                if (!i.isLinked()) {
                  alink = false;
                }
              }
            });
            if (es < 2 && !alink) {
              if (att <= 0 || att > 0 && linkf && fs < 2) {
                return 0;
              }
            }
            return res;
          }
        },
        tag: {
          multitarget: 1,
          multineg: 1,
          norepeat: 1
        }
      }
    },
    bingliang: {
      audio: true,
      fullskin: true,
      type: "delay",
      range: { global: 1 },
      filterTarget(card, player, target) {
        return lib.filter.judge(card, player, target) && player !== target;
      },
      judge(card) {
        if (get.suit(card) === "club") {
          return 1;
        }
        return -2;
      },
      judge2(result) {
        if (result.bool === false) {
          return true;
        }
        return false;
      },
      async effect(event, trigger, player, result) {
        if (result.bool === false) {
          if (get.is.changban()) {
            player.addTempSkill("bingliang_changban");
          } else {
            player.skip("phaseDraw");
          }
        }
      },
      ai: {
        basic: {
          order: 1,
          useful(card, i) {
            let player = _status.event.player;
            if (_status.event.isPhaseUsing()) {
              return game.hasPlayer((cur) => {
                return cur !== player && lib.filter.judge(card, player, cur) && get.effect(cur, card, player, player) > 0;
              }) ? 3.2 : 1;
            }
            return 0.6;
          },
          value: 4
        },
        result: {
          target(player, target) {
            if (target.hasJudge("caomu")) {
              return 0;
            }
            return -2.7 / Math.sqrt(target.countCards("h") + 1);
          }
        },
        tag: {
          skip: "phaseDraw"
        }
      }
    },
    hualiu: {
      fullskin: true,
      type: "equip",
      subtype: "equip3",
      bingzhu: ["\u5F90\u6643"],
      distance: { globalTo: 1 }
    },
    zhuque: {
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u5468\u745C"],
      distance: { attackFrom: -3 },
      ai: {
        basic: {
          equipValue: 2
        }
      },
      skills: ["zhuque_skill"]
    },
    guding: {
      fullskin: true,
      type: "equip",
      subtype: "equip1",
      bingzhu: ["\u5B59\u575A"],
      distance: { attackFrom: -1 },
      ai: {
        basic: {
          equipValue: 2
        }
      },
      skills: ["guding_skill"]
    },
    tengjia: {
      fullskin: true,
      type: "equip",
      subtype: "equip2",
      bingzhu: ["\u5140\u7A81\u9AA8", "\u5B5F\u83B7", "\u795D\u878D"],
      ai: {
        value(card, player, index, method) {
          if (player.isDisabled(2)) {
            return 0.01;
          }
          if (player.getEquips("tengjia").includes(card)) {
            if (player.hasSkillTag("noDirectDamage")) {
              return 10;
            }
            if (game.hasPlayer((current2) => current2 !== player && get.attitude(current2, player) < 0 && current2.hasSkillTag("fireAttack", null, null, true))) {
              return 0;
            }
            return 6;
          }
          let value = 0;
          const info = get.info(card);
          const current = player.getEquip(info.subtype);
          if (current && card !== current) {
            value = get.value(current, player);
          }
          let equipValue = info.ai.equipValue;
          if (equipValue === void 0) {
            equipValue = info.ai.basic.equipValue;
          }
          if (typeof equipValue === "function") {
            if (method === "raw") {
              return equipValue(card, player);
            }
            if (method === "raw2") {
              return equipValue(card, player) - value;
            }
            return Math.max(0.1, equipValue(card, player) - value);
          }
          if (typeof equipValue !== "number") {
            equipValue = 0;
          }
          if (method === "raw") {
            return equipValue;
          }
          if (method === "raw2") {
            return equipValue - value;
          }
          return Math.max(0.1, equipValue - value);
        },
        equipValue(card, player) {
          if (player._tengjiaEv_temp) {
            return Math.max(1, 6 - player.hp);
          }
          if (player.hasSkillTag("maixie") && player.hp > 1) {
            return 0;
          }
          if (player.hasSkillTag("noDirectDamage")) {
            return 10;
          }
          player._tengjiaEv_temp = true;
          let eff = get.damageEffect(player, player, player, "fire");
          delete player._tengjiaEv_temp;
          if (eff >= 0) {
            return 10;
          }
          let num = 4 - game.countPlayer((current) => {
            if (get.attitude(current, player) < 0) {
              if (current.hasSkillTag("fireAttack", null, null, true)) {
                return 3;
              }
              return 1;
            }
            return false;
          });
          if (player.hp === 1) {
            num += 3;
          }
          if (player.hp === 2) {
            num += 1;
          }
          return num;
        },
        basic: {
          equipValue: 3
        }
      },
      skills: ["tengjia1", "tengjia2", "tengjia3"]
    },
    baiyin: {
      fullskin: true,
      type: "equip",
      subtype: "equip2",
      bingzhu: ["\u9A6C\u8D85"],
      loseDelay: false,
      async onLose(event, trigger, player) {
        player.addTempSkill("baiyin_skill_lose");
      },
      skills: ["baiyin_skill"],
      tag: {
        recover: 1
      },
      ai: {
        order: 9.5,
        equipValue(card, player) {
          if (player.hp === player.maxHp) {
            return 5;
          }
          if (player.countCards("h", "baiyin")) {
            return 6;
          }
          return 0;
        },
        basic: {
          equipValue: 5,
          useful: (card, i) => {
            const player = get.event().player;
            let num;
            if (player.isDamaged() && player.hp < 2 && get.recoverEffect(player, player, player) > 0) {
              return -10;
            }
            num = player.hasSkillTag(
              "filterDamage",
              null,
              {
                card: new lib.element.VCard("sha"),
                jiu: true
              },
              true
            ) ? 0.6 : 1.2;
            if (player.canAddJudge("shandian") && get.effect(player, { name: "shandian" }, player, player) < 0 && !player.hasSkillTag("rejudge")) {
              if (game.hasPlayer((cur) => cur.hasJudge("shandian"))) {
                num += 2;
              } else {
                num++;
              }
            }
            num += game.countPlayer((cur) => {
              if (get.attitude(cur, player) <= 0) {
                return cur.hasSkillTag("damageBonus");
              }
            });
            if (player.isDamaged()) {
              num /= player.getDamagedHp();
            }
            return num;
          }
        }
      }
    }
  },
  skill: {
    bingliang_changban: {
      cardSkill: true,
      unique: true,
      trigger: { player: "phaseDrawBegin" },
      silent: true,
      async content(event, trigger, player) {
        trigger.num--;
      },
      group: "bingliang_changban2"
    },
    bingliang_changban2: {
      cardSkill: true,
      trigger: { player: "phaseDrawAfter" },
      silent: true,
      async content(event, trigger, player) {
        if (player.enemy) {
          await player.enemy.draw();
        }
      }
    },
    muniu_skill: {
      equipSkill: true,
      enable: "phaseUse",
      onChooseToUse(event) {
        if (game.online) {
          return;
        }
        const cards = event.player.getVCards("e", (card) => {
          var _a;
          return card.name === "muniu" && !((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.used);
        });
        event.set("muniu_skill", cards);
      },
      sync(muniu) {
        if (game.online) {
          return;
        }
        if (!muniu.storages) {
          muniu.storages = [];
        }
        for (const card of muniu.storages.slice()) {
          if (get.position(card) !== "s") {
            muniu.storages.remove(card);
          }
        }
        game.broadcast(
          (muniu2, cards) => {
            muniu2.storages = cards;
          },
          muniu,
          muniu.storages
        );
      },
      filter(event, player) {
        var _a;
        return player.countCards("h") && ((_a = event == null ? void 0 : event.muniu_skill) == null ? void 0 : _a.length);
      },
      chooseButton: {
        dialog(event, player) {
          var _a, _b;
          const cards = event.muniu_skill;
          let list = [];
          for (const data of cards) {
            list.push([data.number || 0, get.translation(data.suit), data.name]);
          }
          const dialog = ui.create.dialog("\u6728\u725B\u6D41\u9A6C", [list, "vcard"], "hidden");
          dialog.direct = true;
          for (const [index, button] of dialog.buttons.entries()) {
            const num = ((_b = (_a = cards[index]) == null ? void 0 : _a.storages) == null ? void 0 : _b.length) || 0;
            button.node.gaintag.innerHTML = `${get.cnNumber(num)}\u724C`;
            button._number = num;
            button.link = cards[index];
            button._customintro = (uiintro, evt) => {
              var _a2, _b2, _c, _d, _e;
              uiintro.add("\u6728\u725B\u6D41\u9A6C");
              let str = "\u6B64\u724C\u4E0B\u6CA1\u6709\u6263\u7F6E\u724C";
              if ((_b2 = (_a2 = button.link) == null ? void 0 : _a2.storages) == null ? void 0 : _b2.length) {
                str = "\u6B64\u724C\u4E0B\u6263\u7F6E\u4E86";
              }
              uiintro.add(`<div class="text" style="display:inline">${str}</div>`);
              if ((_d = (_c = button.link) == null ? void 0 : _c.storages) == null ? void 0 : _d.length) {
                uiintro.addSmall((_e = button.link) == null ? void 0 : _e.storages);
              }
              return button;
            };
          }
          return dialog;
        },
        check(button) {
          return (button == null ? void 0 : button._number) > 0 ? 0.1 : 1;
        },
        backup(links, player) {
          return {
            muniu: links[0].vcardID,
            filterCard: true,
            ai1(card) {
              if (card.name === "du") {
                return 20;
              }
              const player2 = _status.event.player;
              const nh = player2.countCards("h");
              if (!player2.needsToDiscard()) {
                if (nh < 3) {
                  return 0;
                }
                if (nh === 3) {
                  return 5 - get.value(card);
                }
                return 7 - get.value(card);
              }
              return 10 - get.useful(card);
            },
            discard: false,
            lose: false,
            delay: false,
            prepare(cards, player2) {
              player2.$give(1, player2, false);
            },
            async content(event, trigger, player2) {
              var _a, _b, _c;
              await player2.loseToSpecial(event.cards, "muniu");
              let dx = 0;
              for (const [i, card] of [...event.cards].entries()) {
                if (card._selfDestroyed || !card.hasGaintag("muniu") || get.position(card) !== "s") {
                  card.remove();
                  event.cards.splice(i - dx, 1);
                  ++dx;
                }
              }
              const muniu = player2.getVCards("e").find((card) => card.vcardID === lib.skill.muniu_skill_backup.muniu);
              if (!muniu || !event.cards.length) {
                game.broadcastAll((cards) => {
                  for (const card of cards) {
                    card.discard();
                  }
                }, event.cards);
                event.finish();
                return;
              }
              (_a = muniu.storages) != null ? _a : muniu.storages = [];
              (_b = muniu.storage) != null ? _b : muniu.storage = {};
              if (typeof muniu.storage.used !== "number") {
                muniu.storage.used = 0;
              }
              muniu.storage.used++;
              muniu.storages.push(event.cards[0]);
              game.broadcast(
                (muniu2, cards) => {
                  muniu2.storages = cards;
                },
                muniu,
                muniu.storages
              );
              await game.delayx();
              player2.updateMarks();
              const players = game.filterPlayer((current) => {
                return current.canEquip(muniu) && current !== player2 && !current.isTurnedOver() && get.attitude(player2, current) >= 3 && get.attitude(current, player2) >= 3;
              });
              players.sort(lib.sort.seat);
              const choice = players[0];
              const next = player2.chooseTarget("\u662F\u5426\u79FB\u52A8\u6728\u725B\u6D41\u9A6C\uFF1F", (card, player3, target) => !target.isMin() && player3 !== target && target.canEquip(_status.event.muniu)).set("muniu", muniu);
              next.set("ai", (target) => target === _status.event.choice ? 1 : -1);
              next.set("choice", choice);
              const result = await next.forResult();
              if ((result == null ? void 0 : result.bool) && ((_c = result == null ? void 0 : result.targets) == null ? void 0 : _c.length)) {
                const card = player2.getCards("e", (i) => i[i.cardSymbol] === muniu)[0];
                if (card) {
                  await result.targets[0].equip(card);
                  player2.$give(card, result.targets[0]);
                  player2.line(result.targets, "green");
                  await game.delay();
                }
              } else {
                player2.updateMarks();
              }
            },
            ai: { result: { player: 1 } }
          };
        },
        prompt(links, player) {
          return `###\u6728\u725B###\u5C06\u4E00\u5F20\u624B\u724C\u6263\u7F6E\u4E8E\u4F60\u88C5\u5907\u533A\u91CC\u7684${get.translation(links[0])}\u4E0B\uFF0C\u7136\u540E\u53EF\u4EE5\u5C06\u6B64\u88C5\u5907\u79FB\u52A8\u5230\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u91CC\u3002`;
        }
      },
      ai: {
        order: 1,
        expose: 0.1,
        result: { player: 1 }
      },
      mod: {
        cardEnabled2(card, player) {
          var _a;
          if (!ui.selected.cards.length) {
            return;
          }
          const cards = player.getVCards("e", (card2) => card2.name === "muniu");
          for (const muniu of cards) {
            if (!muniu || !muniu.storages || !muniu.storages.length) {
              return;
            }
            for (const i of ui.selected.cards) {
              if (((_a = muniu.cards) == null ? void 0 : _a.includes(i)) && muniu.storages.includes(card)) {
                return false;
              }
              if (muniu.storages.includes(i) && card === muniu) {
                return false;
              }
            }
          }
        }
      },
      mark: true,
      markimage2: "image/card/muniu_small.png",
      intro: {
        content(storage, player) {
          var _a;
          const munius = player.getVCards("e", (card) => card.name === "muniu");
          let cards = [];
          for (const muniu of munius) {
            if ((_a = muniu == null ? void 0 : muniu.storages) == null ? void 0 : _a.length) {
              cards.addArray(muniu.storages);
            }
          }
          if (!cards.length) {
            return "\u5171\u6709\u96F6\u5F20\u724C";
          }
          if (player.isUnderControl(true)) {
            return get.translation(cards);
          }
          return `\u5171\u6709${get.cnNumber(cards.length)}\u5F20\u724C`;
        },
        mark(dialog, storage, player) {
          var _a;
          const munius = player.getVCards("e", (card) => card.name === "muniu");
          let cards = [];
          for (const muniu of munius) {
            if ((_a = muniu == null ? void 0 : muniu.storages) == null ? void 0 : _a.length) {
              cards.addArray(muniu.storages);
            }
          }
          if (!cards.length) {
            return "\u5171\u6709\u96F6\u5F20\u724C";
          }
          if (player.isUnderControl(true)) {
            dialog.addAuto(cards);
            return;
          }
          return `\u5171\u6709${get.cnNumber(cards.length)}\u5F20\u724C`;
        },
        markcount(storage, player) {
          var _a;
          const munius = player.getVCards("e", (card) => card.name === "muniu");
          let cards = [];
          for (const muniu of munius) {
            if ((_a = muniu == null ? void 0 : muniu.storages) == null ? void 0 : _a.length) {
              cards.addArray(muniu.storages);
            }
          }
          return cards.length;
        }
      },
      subSkill: { backup: {} }
    },
    muniu_skill7: {
      charlotte: true,
      trigger: { player: ["phaseUseBefore", "loseEnd"] },
      firstDo: true,
      forced: true,
      silent: true,
      delay: false,
      filter(event, player) {
        var _a;
        if (event.name === "phaseUse") {
          return true;
        }
        if (!event.ss || !event.ss.length || event.parent.name === "lose_muniu") {
          return false;
        }
        const munius = player.getVCards("e", (card) => card.name === "muniu");
        let cards = [];
        for (const muniu of munius) {
          if ((_a = muniu == null ? void 0 : muniu.storages) == null ? void 0 : _a.length) {
            cards.addArray(muniu.storages);
          }
        }
        if (!cards.length) {
          return false;
        }
        return event.ss.filter((card) => cards.includes(card)).length > 0;
      },
      async content(event, trigger, player) {
        var _a, _b;
        const munius = player.getVCards("e", (card) => card.name === "muniu");
        let cards = [];
        for (const muniu of munius) {
          if ((_a = muniu == null ? void 0 : muniu.storages) == null ? void 0 : _a.length) {
            cards.addArray(muniu.storages);
          }
        }
        if (trigger.name === "phaseUse") {
          for (const muniu of munius) {
            if ((_b = muniu == null ? void 0 : muniu.storage) == null ? void 0 : _b.used) {
              muniu.storage.used = 0;
            }
          }
        } else {
          player.logSkill(event.name);
          for (const muniu of munius) {
            if (muniu && muniu.storages) {
              muniu.storages.removeArray(trigger.ss);
              lib.skill.muniu_skill.sync(muniu);
            }
          }
          player.updateMarks();
        }
      }
    },
    huogong2: { charlotte: true },
    jiu: {
      trigger: { player: "useCard1" },
      filter(event) {
        return event.card && event.card.name === "sha";
      },
      forced: true,
      charlotte: true,
      firstDo: true,
      async content(event, trigger, player) {
        if (!trigger.baseDamage) {
          trigger.baseDamage = 1;
        }
        trigger.baseDamage += player.storage.jiu;
        trigger.jiu = true;
        trigger.jiu_add = player.storage.jiu;
        if (lib.skill.jiu2.filter(trigger, player)) {
          game.broadcastAll((player2) => player2.removeSkill("jiu"), player);
          game.addVideo("jiuNode", player, false);
        }
      },
      temp: true,
      vanish: true,
      silent: true,
      popup: false,
      nopop: true,
      onremove(player) {
        if (player.node.jiu) {
          player.node.jiu.delete();
          player.node.jiu2.delete();
          delete player.node.jiu;
          delete player.node.jiu2;
        }
        delete player.storage.jiu;
      },
      ai: {
        damageBonus: true,
        skillTagFilter(player, tag, arg) {
          if (tag === "damageBonus") {
            return arg && arg.card && arg.card.name === "sha";
          }
        }
      },
      group: "jiu2"
    },
    jiu2: {
      trigger: { player: "useCardAfter", global: "phaseAfter" },
      priority: 2,
      firstDo: true,
      charlotte: true,
      filter(event, player) {
        if (player.hasSkillTag("jiuSustain", null, event.name)) {
          return false;
        }
        if (event.name === "useCard") {
          return event.card && event.card.name === "sha";
        }
        return true;
      },
      forced: true,
      popup: false,
      audio: false,
      async content(event, trigger, player) {
        game.broadcastAll((player2) => player2.removeSkill("jiu"), player);
        game.addVideo("jiuNode", player, false);
      }
    },
    guding_skill: {
      equipSkill: true,
      audio: true,
      trigger: { source: "damageBegin1" },
      filter(event) {
        if (event.parent.name === "_lianhuan" || event.parent.name === "_lianhuan2") {
          return false;
        }
        if (event.card && event.card.name === "sha") {
          if (!event.player.hasCards("h")) {
            return true;
          }
        }
        return false;
      },
      forced: true,
      async content(event, trigger, player) {
        trigger.num++;
      },
      ai: {
        effect: {
          player(card, player, target, current, isLink) {
            if (card.name === "sha" && !isLink && target.countCards("h") === 0 && !target.hasSkillTag("filterDamage", null, {
              player,
              card
            })) {
              return [1, 0, 1, -3];
            }
          }
        }
      }
    },
    tengjia1: {
      equipSkill: true,
      trigger: { target: ["useCardToBefore"] },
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
        if (event.card.name === "nanman") {
          return true;
        }
        if (event.card.name === "wanjian") {
          return true;
        }
        return false;
      },
      async content(event, trigger, player) {
        trigger.cancel();
      },
      ai: {
        effect: {
          target(card, player, target, current) {
            if (target.hasSkillTag("unequip2")) {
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
            if (card.name === "nanman" || card.name === "wanjian") {
              return "zeroplayertarget";
            }
            if (card.name === "sha") {
              const equip1 = player.getEquip("zhuque");
              if (equip1 && equip1.name === "zhuque") {
                return 1.9;
              }
              if (!game.hasNature(card)) {
                return "zeroplayertarget";
              }
            }
          }
        }
      }
    },
    tengjia2: {
      equipSkill: true,
      trigger: { player: "damageBegin3" },
      filter(event, player) {
        if (!event.hasNature("fire")) {
          return false;
        }
        if (player.hasSkillTag("unequip2")) {
          return false;
        }
        if (event.source && event.source.hasSkillTag("unequip", false, {
          name: event.card ? event.card.name : null,
          target: player,
          card: event.card
        })) {
          return false;
        }
        return true;
      },
      audio: true,
      forced: true,
      async content(event, trigger, player) {
        trigger.num++;
      },
      ai: {
        effect: {
          target(card, player, target, current) {
            if (card.name === "sha") {
              if (game.hasNature(card, "fire")) {
                return 2;
              }
              if (player.hasSkill("zhuque_skill")) {
                return 1.9;
              }
            }
            if (get.tag(card, "fireDamage") && current < 0) {
              return 2;
            }
          }
        }
      }
    },
    tengjia3: {
      equipSkill: true,
      audio: "tengjia1",
      trigger: { target: "shaBefore" },
      forced: true,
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
        if (event.card.name === "sha" && !game.hasNature(event.card)) {
          return true;
        }
        return false;
      },
      async content(event, trigger, player) {
        trigger.cancel();
      }
    },
    baiyin_skill: {
      equipSkill: true,
      trigger: { player: "damageBegin4" },
      forced: true,
      audio: true,
      filter(event, player) {
        if (event.num <= 1) {
          return false;
        }
        if (player.hasSkillTag("unequip2")) {
          return false;
        }
        if (event.source && event.source.hasSkillTag("unequip", false, {
          name: event.card ? event.card.name : null,
          target: player,
          card: event.card
        })) {
          return false;
        }
        return true;
      },
      //priority:-10,
      async content(event, trigger, player) {
        trigger.num = 1;
      },
      subSkill: {
        lose: {
          audio: "baiyin_skill",
          forced: true,
          charlotte: true,
          equipSkill: true,
          trigger: {
            player: "loseAfter",
            global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
          },
          filter: (event, player, name, card) => {
            if (!card || card.name !== "baiyin") {
              return false;
            }
            return player.isDamaged() && !player.hasSkillTag("unequip2");
          },
          getIndex(event, player) {
            const evt = event.getl(player);
            const lostCards = [];
            evt.es.forEach((card) => {
              const VEquip = evt.vcard_map.get(card);
              if ((VEquip == null ? void 0 : VEquip.name) === "baiyin") {
                lostCards.add(VEquip);
              }
            });
            return lostCards;
          },
          async content(event, trigger, player) {
            await player.recover();
          }
        }
      },
      ai: {
        filterDamage: true,
        skillTagFilter(player, tag, arg) {
          if (player.hasSkillTag("unequip2")) {
            return false;
          }
          if (arg && arg.player) {
            if (arg.player.hasSkillTag("unequip", false, {
              name: arg.card ? arg.card.name : null,
              target: player,
              card: arg.card
            })) {
              return false;
            }
            if (arg.player.hasSkillTag("unequip_ai", false, {
              name: arg.card ? arg.card.name : null,
              target: player,
              card: arg.card
            })) {
              return false;
            }
            if (arg.player.hasSkillTag("jueqing", false, player)) {
              return false;
            }
          }
        }
      }
    },
    zhuque_skill: {
      equipSkill: true,
      trigger: { player: "useCard1" },
      //priority:7,
      filter(event, player) {
        if (event.card.name === "sha" && !game.hasNature(event.card)) {
          return true;
        }
      },
      audio: true,
      check(event, player) {
        let eff = 0;
        const nature = event.card.nature;
        for (const target of event.targets) {
          eff -= get.effect(target, event.card, player, player);
          event.card.nature = "fire";
          eff += get.effect(target, event.card, player, player);
          event.card.nature = nature;
        }
        return eff > 0;
      },
      prompt2(event, player) {
        return `\u5C06${get.translation(event.card)}\u6539\u4E3A\u706B\u5C5E\u6027`;
      },
      async content(event, trigger, player) {
        game.setNature(trigger.card, "fire");
        if (get.itemtype(trigger.card) === "card") {
          const next = game.createEvent("zhuque_clear");
          next.card = trigger.card;
          event.next.remove(next);
          trigger.after.push(next);
          next.setContent(async (event2, trigger2) => {
            game.setNature(trigger2.card, []);
          });
        }
      }
    },
    zhuque_skill2: {
      trigger: { player: "useCardAfter" },
      forced: true,
      popup: false,
      async content(event, trigger, player) {
        delete player.storage.zhuque_skill.nature;
      }
    },
    huogon2: {}
  },
  translate: {
    jiu: "\u9152",
    jiu_info: "\u2460\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u81EA\u5DF1\u4F7F\u7528\u3002\u672C\u56DE\u5408\u76EE\u6807\u89D2\u8272\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u3010\u6740\u3011\u7684\u4F24\u5BB3\u503C\u57FA\u6570+1\u3002\u2461\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u5BF9\u4F60\u81EA\u5DF1\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
    huogong: "\u706B\u653B",
    tiesuo: "\u94C1\u7D22\u8FDE\u73AF",
    tiesuo_info: "\u6B64\u724C\u53EF\u88AB\u91CD\u94F8\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u81F3\u591A\u4E24\u540D\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u6A2A\u7F6E\u3002",
    huogong_bg: "\u653B",
    huogong_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u6709\u624B\u724C\u7684\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u5C55\u793A\u4E00\u5F20\u624B\u724CA\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u4E0EA\u82B1\u8272\u76F8\u540C\u7684\u624B\u724C\uFF0C\u5BF9\u76EE\u6807\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u3002",
    tiesuo_bg: "\u7D22",
    bingliang: "\u5175\u7CAE\u5BF8\u65AD",
    hualiu: "\u9A85\u9A9D",
    zhuque: "\u6731\u96C0\u7FBD\u6247",
    bingliang_bg: "\u7CAE",
    bingliang_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u8DDD\u79BB\u4E3A1\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u89D2\u8272\u4E8E\u5176\u5224\u5B9A\u9636\u6BB5\u8FDB\u884C\u5224\u5B9A\uFF1A\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0D\u4E3A\u6885\u82B1\uFF0C\u5219\u5176\u8DF3\u8FC7\u4E0B\u4E00\u4E2A\u6478\u724C\u9636\u6BB5\u3002",
    hualiu_bg: "+\u9A6C",
    hualiu_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB+1\u3002",
    zhuque_bg: "\u6247",
    zhuque_skill: "\u6731\u96C0\u7FBD\u6247",
    zhuque_info: "\u5F53\u4F60\u58F0\u660E\u4F7F\u7528\u666E\u3010\u6740\u3011\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E3A\u6B64\u3010\u6740\u3011\u8D4B\u4E88\u706B\u5C5E\u6027\u3002",
    guding: "\u53E4\u952D\u5200",
    guding_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u56E0\u6267\u884C\u3010\u6740\u3011\u7684\u6548\u679C\u800C\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u5176\u6CA1\u6709\u624B\u724C\uFF0C\u5219\u6B64\u4F24\u5BB3+1\u3002",
    guding_skill: "\u53E4\u952D\u5200",
    tengjia: "\u85E4\u7532",
    //tengjia_info:'锁定技，【南蛮入侵】、【万箭齐发】、【出其不意】和普通【杀】对你无效。当你受到火焰伤害时，该伤害+1。',
    tengjia_info: "\u9501\u5B9A\u6280\u3002\u2460\u3010\u5357\u86EE\u5165\u4FB5\u3011\u3001\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u548C\u666E\u3010\u6740\u3011\u5BF9\u4F60\u65E0\u6548\u3002\u2461\u5F53\u4F60\u53D7\u5230\u706B\u5C5E\u6027\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
    tengjia1: "\u85E4\u7532",
    tengjia2: "\u85E4\u7532",
    tengjia3: "\u85E4\u7532",
    baiyin: "\u767D\u94F6\u72EE\u5B50",
    baiyin_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u6B64\u4F24\u5BB3\u5927\u4E8E1\uFF0C\u5219\u4F60\u5C06\u4F24\u5BB3\u503C\u6263\u51CF\u81F31\u70B9\u3002\u2461\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u5185\u7684\u3010\u767D\u94F6\u72EE\u5B50\u3011\u540E\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
    baiyin_skill: "\u767D\u94F6\u72EE\u5B50",
    muniu: "\u6728\u725B\u6D41\u9A6C",
    muniu_bg: "\u725B",
    muniu_skill: "\u6728\u725B",
    muniu_skill7: "\u6728\u725B\u6D41\u9A6C",
    muniu_skill_bg: "\u8F8E",
    muniu_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u6263\u7F6E\u4E8E\u4F60\u88C5\u5907\u533A\u91CC\u7684\u3010\u6728\u725B\u6D41\u9A6C\u3011\u4E0B\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u3010\u6728\u725B\u6D41\u9A6C\u3011\u79FB\u52A8\u5230\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u91CC\u3002\u2461\u4F60\u53EF\u4EE5\u5C06\u3010\u6728\u725B\u6D41\u9A6C\u3011\u4E0B\u7684\u724C\u5982\u624B\u724C\u822C\u4F7F\u7528\u6216\u6253\u51FA\u3002\u2462\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u7684\u3010\u6728\u725B\u6D41\u9A6C\u3011\u540E\uFF0C\u4F60\u5237\u65B0\u3016\u6728\u725B\u6D41\u9A6C\u2460\u3017\u7684\u4F7F\u7528\u6B21\u6570\u9650\u5236\u3002\u82E5\u6B64\u724C\u4E0D\u662F\u56E0\u7F6E\u5165\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u800C\u5931\u53BB\u7684\uFF0C\u5219\u4F60\u5C06\u3010\u6728\u725B\u6D41\u9A6C\u3011\u4E0B\u7684\u6240\u6709\u724C\u7F6E\u5165\u5F03\u724C\u5806\u3002",
    muniu_skill_info: "\u5C06\u4E00\u5F20\u624B\u724C\u6263\u7F6E\u4E8E\u4F60\u88C5\u5907\u533A\u91CC\u7684\u3010\u6728\u725B\u6D41\u9A6C\u3011\u4E0B\uFF0C\u7136\u540E\u53EF\u4EE5\u5C06\u6B64\u88C5\u5907\u79FB\u52A8\u5230\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u91CC\u3002"
  },
  list: [
    ["heart", 4, "sha", "fire"],
    ["heart", 7, "sha", "fire"],
    ["heart", 10, "sha", "fire"],
    ["diamond", 4, "sha", "fire"],
    ["diamond", 5, "sha", "fire"],
    ["spade", 4, "sha", "thunder"],
    ["spade", 5, "sha", "thunder"],
    ["spade", 6, "sha", "thunder"],
    ["spade", 7, "sha", "thunder"],
    ["spade", 8, "sha", "thunder"],
    ["club", 5, "sha", "thunder"],
    ["club", 6, "sha", "thunder"],
    ["club", 7, "sha", "thunder"],
    ["club", 8, "sha", "thunder"],
    ["heart", 8, "shan"],
    ["heart", 9, "shan"],
    ["heart", 11, "shan"],
    ["heart", 12, "shan"],
    ["diamond", 6, "shan"],
    ["diamond", 7, "shan"],
    ["diamond", 8, "shan"],
    ["diamond", 10, "shan"],
    ["diamond", 11, "shan"],
    ["heart", 5, "tao"],
    ["heart", 6, "tao"],
    ["diamond", 2, "tao"],
    ["diamond", 3, "tao"],
    ["diamond", 9, "jiu"],
    ["spade", 3, "jiu"],
    ["spade", 9, "jiu"],
    ["club", 3, "jiu"],
    ["club", 9, "jiu"],
    ["diamond", 13, "hualiu"],
    ["club", 1, "baiyin"],
    ["spade", 2, "tengjia"],
    ["club", 2, "tengjia"],
    ["spade", 1, "guding"],
    ["diamond", 1, "zhuque"],
    ["heart", 2, "huogong"],
    ["heart", 3, "huogong"],
    ["diamond", 12, "huogong"],
    ["spade", 11, "tiesuo"],
    ["spade", 12, "tiesuo"],
    ["club", 10, "tiesuo"],
    ["club", 11, "tiesuo"],
    ["club", 12, "tiesuo"],
    ["club", 13, "tiesuo"],
    ["heart", 1, "wuxie"],
    ["heart", 13, "wuxie"],
    ["spade", 13, "wuxie"],
    ["spade", 10, "bingliang"],
    ["club", 4, "bingliang"],
    ["diamond", 5, "muniu"]
  ]
};
export {
  extra_default as default,
  type
};
