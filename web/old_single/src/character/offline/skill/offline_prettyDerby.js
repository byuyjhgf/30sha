import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //赛马娘
  sm_dayuan: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      if (!player.countCards("h")) {
        return false;
      }
      return game.hasPlayer((current) => current !== player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard: lib.filter.cardDiscardable,
        position: "h",
        filterTarget: lib.filter.notMe,
        prompt: get.prompt2(event.skill),
        ai1(card) {
          return 7 - get.value(card);
        },
        ai2(target) {
          const player2 = get.player();
          const getE = (current) => get.recoverEffect(current, player2, player2) + get.sgnAttitude(player2, current);
          return getE(player2) + getE(target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        cards,
        targets: [target]
      } = event;
      await player.modedDiscard(cards);
      const func = async (target2) => {
        await target2.draw();
        if (target2.isDamaged()) {
          await target2.recover();
        }
      };
      await game.doAsyncInOrder([player, target], func);
      const skill = `${event.name}_effect`;
      player.addTempSkill(skill, "roundStart");
      const map = player.getStorage(skill, /* @__PURE__ */ new Map());
      if (map.has(target)) {
        map.set(target, map.get(target) + 1);
      } else {
        map.set(target, 1);
      }
      player.setStorage(skill, map, true);
    },
    subSkill: {
      effect: {
        mod: {
          globalFrom(from, to, distance) {
            const map = from.getStorage("sm_dayuan_effect", /* @__PURE__ */ new Map());
            if (!map.has(to)) {
              return;
            }
            return distance - map.get(to);
          },
          globalTo(from, to, distance) {
            const map = to.getStorage("sm_dayuan_effect", /* @__PURE__ */ new Map());
            if (!map.has(from)) {
              return;
            }
            return distance - map.get(from);
          }
        },
        charlotte: true,
        onremove: true,
        intro: {
          content(map) {
            if (!(map == null ? void 0 : map.size)) {
              return "\u65E0\u6548\u679C";
            }
            return Array.from(map.keys()).map((current) => `\u8BA1\u7B97\u4E0E${get.translation(current)}\u7684\u8DDD\u79BB\u4E92\u76F8-${map.get(current)}`).join("<br>");
          }
        }
      }
    }
  },
  sm_tianwu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasMark("chixia_jipao");
    },
    manualConfirm: true,
    async content(event, trigger, player) {
      player.removeMark("chixia_jipao", 1, false);
      game.log(player, "\u6D88\u8017\u4E861\u70B9", "<span style='color: #42f0f6'>\u901F\u5EA6</span>");
      const skill = `${event.name}_effect`;
      player.addTempSkill(skill, { global: "phaseAnyAfter" });
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }, player) + 0.1;
      },
      result: {
        player(player) {
          if (player.hasSkill("sm_tianwu_effect")) {
            return 0;
          }
          return player.countCards("hs", (card) => {
            if (get.type(card) !== "basic") {
              return false;
            }
            const targets = game.filterPlayer((current) => player.canUse(card, current, true, true));
            if (!(targets == null ? void 0 : targets.length)) {
              return false;
            }
            const getE = (current) => get.effect(current, card, player, player);
            const getAE = (current) => {
              let eff = 0;
              const list = [current, current.getNext(), current.getPrevious].toUniqued();
              for (const target of list) {
                if (player.canUse(card, current, current === target, current === target)) {
                  eff += getE(current);
                }
              }
              return eff;
            };
            return getAE(targets.maxBy(getAE));
          });
        }
      }
    },
    subSkill: {
      effect: {
        trigger: {
          player: "useCard1"
        },
        mark: true,
        intro: {
          content: "\u672C\u9636\u6BB5\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u57FA\u672C\u724C\u989D\u5916\u6307\u5B9A\u76EE\u6807\u89D2\u8272\u7684\u76F8\u90BB\u89D2\u8272\u4E3A\u76EE\u6807"
        },
        charlotte: true,
        onremove: true,
        filter(event, player) {
          return get.type(event.card) === "basic";
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          var _a;
          if ((_a = trigger.targets) == null ? void 0 : _a.length) {
            const targets = game.filterPlayer((current) => {
              if (!trigger.targets.containsSome(current.getNext(), current.getPrevious())) {
                return false;
              }
              return lib.filter.targetEnabled2(trigger.card, trigger.player, current);
            });
            if (targets == null ? void 0 : targets.length) {
              game.log(targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
              trigger.targets.addArray(targets);
            }
          }
          player.removeSkill(event.name);
        },
        ai: {
          effect: {
            player_use(card, player, target) {
              if (get.type(card) !== "basic" || _status._inTianwu) {
                return;
              }
              _status._inTianwu = true;
              let eff = 0;
              const targets = [target.getNext(), target.getPrevious()].toUniqued();
              if (targets == null ? void 0 : targets.length) {
                for (const current of targets) {
                  if (player.canUse(card, current, false)) {
                    eff += get.effect(current, card, player, player);
                  }
                }
              }
              delete _status._inTianwu;
              return [1, eff];
            }
          }
        }
      }
    }
  },
  chixia_jipao: {
    audio: 2,
    transformSkill: true,
    trigger: {
      player: ["damageEnd", "die"],
      source: "damageSource"
    },
    forceDie: true,
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      var _a;
      const { name } = event;
      if (trigger.name !== "die") {
        player.addMark(name, 1, false);
        game.log(player, "\u83B7\u5F97\u4E861\u70B9", "<span style='color: #42f0f6'>\u901F\u5EA6</span>");
        return;
      }
      const card = game.createCard2("sm_mabian", "heart", 13);
      const targets = game.filterPlayer((current) => {
        return current.canEquip(card, true);
      });
      if (!(targets == null ? void 0 : targets.length)) {
        return;
      }
      const result = targets.length > 1 ? await player.chooseTarget({
        prompt: `${get.translation(name)}\uFF1A\u5C06${get.translation(card)}\u7F6E\u5165\u4E00\u540D\u89D2\u8272\u88C5\u5907\u680F`,
        filterTarget: (card2, player2, target) => get.event().targetx.includes(target),
        forced: true,
        ai: (target) => {
          const player2 = get.player();
          if (target === player2) {
            return 0;
          }
          return get.attitude(player2, target);
        }
      }).set("targetx", targets).forResult() : {
        bool: true,
        targets
      };
      if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
        const target = result.targets[0];
        player.line(target);
        if (target.canEquip(card, true)) {
          await target.equip(card);
        }
      }
    },
    marktext: "\u26A1",
    intro: {
      name: "\u901F\u5EA6\xB7\u8D64\u971E",
      content(storage, player) {
        return `\u5F53\u524D\u901F\u5EA6\uFF1A${storage}/5`;
      }
    },
    filter(event, player) {
      const num = player.countMark("chixia_jipao");
      if (event.name === "die") {
        return num >= 3;
      }
      return (player == null ? void 0 : player.isIn()) && num < 5;
    }
  },
  sm_hualiu: {
    audio: 2,
    trigger: {
      player: "phaseDrawBegin2"
    },
    filter(event, player) {
      return !event.numFixed;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.num += Math.max(1, player.countMark("qiulin_jipao"));
    },
    mod: {
      globalTo(from, to, distance) {
        return distance + Math.max(1, to.countMark("qiulin_jipao"));
      },
      maxHandcard(player, num) {
        return num + Math.max(1, player.countMark("qiulin_jipao"));
      }
    }
  },
  sm_dianteng: {
    audio: 2,
    trigger: {
      global: "damageSource"
    },
    usable: 1,
    filter(event, player) {
      var _a;
      if (!player.countMark("qiulin_jipao")) {
        return false;
      }
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source !== player;
    },
    check(event, player) {
      return get.attitude(player, event.source) > 0;
    },
    logTarget: "source",
    async content(event, trigger, player) {
      var _a, _b, _c;
      player.removeMark("qiulin_jipao", 1, false);
      game.log(player, "\u6D88\u8017\u4E861\u70B9", "<span style='color: #42f0f6'>\u901F\u5EA6</span>");
      const selected = [];
      const target = trigger.source;
      const list = [
        ["draw", "\u6478\u4E24\u5F20\u724C"],
        ["recover", "\u56DE\u590D1\u70B9\u4F53\u529B"],
        ["useCard", "\u4F7F\u7528\u4E00\u5F20\u724C"],
        ["recast", "\u91CD\u94F8\u4E24\u5F20\u724C"]
      ];
      let other = false;
      while (selected.length < list.length) {
        let type;
        if (other) {
          type = (_a = list.find((info) => !selected.includes(info[0]))) == null ? void 0 : _a[0];
        } else {
          const canSelect = list.map((info) => info[0]).filter((name) => {
            if (selected.includes(name)) {
              return false;
            }
            if (name === "recover") {
              return target.isDamaged();
            }
            if (name === "useCard") {
              return target.countCards("hs", (card) => target.hasUseTarget(card));
            }
            if (name === "recast") {
              return target.countCards("he") > 1;
            }
            return true;
          });
          const result = await target.chooseButton({
            createDialog: [`\u5178\u6ED5\uFF1A\u9009\u62E9\u81F3\u591A\u4E24\u9879\uFF08${selected.length + 1}/2\uFF09`, [list, "textbutton"]],
            filterButton: (button) => get.event().canSelect.includes(button.link),
            ai: (button) => {
              const player2 = get.player();
              switch (button.link) {
                case "draw": {
                  return 2;
                }
                case "recover": {
                  return get.recoverEffect(player2);
                }
                case "useCard": {
                  const getE = (card) => player2.getUseValue(card);
                  return getE(player2.getCards("hs").maxBy(getE));
                }
              }
              return 0.6;
            }
          }).set("canSelect", canSelect).forResult();
          if ((result == null ? void 0 : result.bool) && ((_b = result.links) == null ? void 0 : _b.length)) {
            type = result.links[0];
          } else {
            other = true;
            continue;
          }
        }
        if (!type) {
          break;
        }
        selected.add(type);
        const user = other ? player : target;
        switch (type) {
          case "draw": {
            await user.draw(2);
            break;
          }
          case "recover": {
            await user.recover();
            break;
          }
          case "recast": {
            if (user.countCards("he", lib.filter.cardRecastable) > 1) {
              const result = await user.chooseCard({
                position: "he",
                selectCard: 2,
                filterCard: lib.filter.cardRecastable,
                forced: true,
                prompt: "\u5178\u6ED5\uFF1A\u91CD\u94F8\u4E24\u5F20\u724C",
                ai: (card) => 7 - get.value(card)
              }).forResult();
              if ((result == null ? void 0 : result.bool) && ((_c = result.cards) == null ? void 0 : _c.length)) {
                await user.recast(result.cards);
              }
            }
            break;
          }
          default: {
            await user.chooseToUse({
              filterCard(card, player2, event2) {
                if (get.itemtype(card) !== "card") {
                  return false;
                }
                return lib.filter.filterCard.call(this, card, player2, event2);
              },
              prompt: "\u5178\u6ED5\uFF1A\u4F7F\u7528\u4E00\u5F20\u724C",
              addCount: false
            });
            break;
          }
        }
        if (selected.length > 1) {
          other = true;
        }
      }
    },
    ai: {
      expose: 0.3
    }
  },
  qiulin_jipao: {
    inherit: "chixia_jipao",
    intro: {
      name: "\u901F\u5EA6\xB7\u7486\u7433",
      content(storage, player) {
        return `\u5F53\u524D\u901F\u5EA6\uFF1A${storage}/5`;
      }
    },
    filter(event, player) {
      const num = player.countMark("qiulin_jipao");
      if (event.name === "die") {
        return num >= 3;
      }
      return (player == null ? void 0 : player.isIn()) && num < 5;
    }
  },
  sm_feidian: {
    audio: 2,
    forced: true,
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      return get.suit(event.card) === "heart";
    },
    async content(event, trigger, player) {
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        const stat = player.getStat("card");
        const name = trigger.card.name;
        if (typeof stat[name] === "number" && stat[name] > 0) {
          stat[name]--;
        }
      }
    },
    mod: {
      cardUsable(card, player) {
        if (["unsure", "heart"].includes(get.suit(card))) {
          return Infinity;
        }
      },
      targetInRange(card, player) {
        if (["unsure", "heart"].includes(get.suit(card))) {
          return true;
        }
      },
      cardnumber(card) {
        if (get.suit(card) === "heart") {
          return 13;
        }
      }
    },
    global: "sm_feidian_global",
    subSkill: {
      global: {
        mod: {
          cardEnabled(card, player) {
            let evt = get.event();
            if (evt.name !== "chooseToUse") {
              evt = evt.getParent("chooseToUse");
            }
            if (!evt || !evt.respondTo) {
              return;
            }
            if (!evt.respondTo[0].hasSkill("sm_feidian") || get.suit(evt.respondTo[1], evt.respondTo[0]) !== "heart") {
              return;
            }
            const num = get.number(card);
            if (num !== "unsure" && typeof num === "number" && num < 13) {
              return false;
            }
          },
          cardRespondable(card, player) {
            let evt = get.event();
            if (evt.name !== "chooseToRespond") {
              evt = evt.getParent("chooseToRespond");
            }
            if (!evt || !evt.respondTo) {
              return;
            }
            if (!evt.respondTo[0].hasSkill("sm_feidian") || get.suit(evt.respondTo[1], evt.respondTo[0]) !== "heart") {
              return;
            }
            const num = get.number(card);
            if (num !== "unsure" && typeof num === "number" && num < 13) {
              return false;
            }
          }
        }
      }
    }
  },
  sm_xianxing: {
    audio: 2,
    forced: true,
    trigger: {
      global: "roundStart"
    },
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    logTarget(event, player) {
      return game.filterPlayer((current) => player.canCompare(current));
    },
    onRound(event) {
      return !event.xianxing_phase;
    },
    async content(event, trigger, player) {
      var _a;
      const result = await player.chooseToCompare(event.targets).setContent("chooseToCompareMeanwhile").forResult();
      if (!(result == null ? void 0 : result.winner) || result.winner !== player) {
        await player.damage();
        const { player: card, targets: cards } = result;
        const list = cards.filter((cardx) => get.position(cardx) === "d" && get.number(cardx) < get.number(card));
        if (list == null ? void 0 : list.length) {
          await player.gain({
            cards: list,
            animate: "gain2"
          });
        }
        return;
      }
      const next = player.insertPhase();
      if (!trigger._finished) {
        trigger.finish();
        trigger._finished = true;
        trigger._triggered = 5;
        if (!lib.onround.includes(get.info("sm_xianxing").onRound)) {
          lib.onround.push(get.info("sm_xianxing").onRound);
        }
        const evt = trigger.player.insertPhase();
        evt.set("xianxing_phase", true);
        evt.relatedEvent = trigger.relatedEvent || trigger.getParent(2);
        evt.skill = trigger.skill;
        evt._noTurnOver = trigger._noTurnOver;
        evt.set("phaseList", trigger.phaseList);
        evt.pushHandler("xianxing_phase", (event2, option) => {
          if (event2.step === 0 && option.state === "begin") {
            event2.step = 2;
            _status.globalHistory.push({
              cardMove: [],
              custom: [],
              useCard: [],
              changeHp: [],
              everything: []
            });
            const players = game.players.slice(0).concat(game.dead);
            for (const current of players) {
              current.actionHistory.push({
                useCard: [],
                respond: [],
                skipped: [],
                lose: [],
                gain: [],
                sourceDamage: [],
                damage: [],
                custom: [],
                useSkill: []
              });
              current.stat.push({ card: {}, skill: {} });
            }
          }
        });
      }
      const nexts = (_a = trigger.getParent()) == null ? void 0 : _a.next;
      if (nexts == null ? void 0 : nexts.length) {
        for (const evt of nexts.slice(0)) {
          if (evt.finished) {
            continue;
          }
          if (evt === next) {
            break;
          }
          nexts.remove(evt);
          nexts.push(evt);
        }
      }
    }
  },
  zhuahuang_jipao: {
    inherit: "chixia_jipao",
    intro: {
      name: "\u901F\u5EA6\xB7\u722A\u9EC4",
      content(storage, player) {
        return `\u5F53\u524D\u901F\u5EA6\uFF1A${storage}/5`;
      }
    },
    filter(event, player) {
      const num = player.countMark("zhuahuang_jipao");
      if (event.name === "die") {
        return num >= 3;
      }
      return (player == null ? void 0 : player.isIn()) && num < 5;
    }
  },
  sm_zixin: {
    audio: 2,
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      if (player === _status.currentPhase) {
        return false;
      }
      const cards = event.getg(player);
      const hs = player.getCards("h");
      return (cards == null ? void 0 : cards.length) && cards.some((card) => hs.includes(card) && player.hasUseTarget(card));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard({
        prompt: get.prompt2(event.skill),
        filterCard: (card) => get.event().cardx.includes(card),
        ai: (card) => get.player().getUseValue(card)
      }).set(
        "cardx",
        trigger.getg(player).filter((card) => player.hasUseTarget(card))
      ).forResult();
    },
    async content(event, trigger, player) {
      const [card] = event.cards;
      await player.showCards(event.cards);
      if (player.hasUseTarget(card) && player.getCards("h").includes(card)) {
        await player.chooseUseTarget({
          card,
          forced: true,
          addCount: false
        });
      }
    }
  },
  sm_zhiyin: {
    audio: 2,
    trigger: {
      global: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return player.hasMark("zijian_jipao");
    },
    async cost(event, trigger, player) {
      var _a;
      const list = lib.suit.map((suit) => ["", "", `lukai_${suit}`]);
      const result = await player.chooseButton({
        createDialog: [get.prompt(event.skill, trigger.player), [list, "vcard"]],
        selectButton: [1, 4],
        ai: (button) => {
          const { player: player2, att } = get.event();
          if (att <= 0) {
            return 0;
          }
          return Math.random() > 0.3;
        }
      }).set("att", get.attitude(player, trigger.player)).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        event.result = {
          bool: true,
          targets: [trigger.player],
          cost_data: result.links.map((info) => info[2].slice(6))
        };
      }
    },
    async content(event, trigger, player) {
      const {
        name,
        targets: [target],
        cost_data: suits
      } = event;
      player.removeMark("zijian_jipao", 1, false);
      game.log(player, "\u6D88\u8017\u4E861\u70B9", "<span style='color: #42f0f6'>\u901F\u5EA6</span>");
      game.log(player, "\u58F0\u660E\u7684\u82B1\u8272\uFF1A", suits);
      player.addTip(name, `\u77E5\u97F3${suits.map((suit) => get.translation(suit)).join("")}`);
      player.when({
        global: "phaseEnd"
      }).filter((evt) => evt === trigger.getParent()).step(async (event2, trigger2, player2) => {
        player2.removeTip(name);
        const used = game.getGlobalHistory("useCard").map((card) => get.suit(card)).toUniqued();
        const num1 = suits.filter((suit) => used.includes(suit)).length;
        const num2 = suits.length - num1;
        if (num1 > 0) {
          await game.asyncDraw([player2, target], num1);
        }
        if (num2 > 0) {
          await player2.loseHp(num2);
        }
      });
    }
  },
  zijian_jipao: {
    inherit: "chixia_jipao",
    intro: {
      name: "\u901F\u5EA6\xB7\u5B50\u5EFA",
      content(storage, player) {
        return `\u5F53\u524D\u901F\u5EA6\uFF1A${storage}/5`;
      }
    },
    filter(event, player) {
      const num = player.countMark("zijian_jipao");
      if (event.name === "die") {
        return num >= 3;
      }
      return (player == null ? void 0 : player.isIn()) && num < 5;
    }
  },
  sm_jueying: {
    audio: 2,
    forced: true,
    init(player, skill) {
      player.addExtraEquip(skill, "jueying", true, (player2) => !player2.isTempBanned("sm_jueying"));
    },
    onremove(player, skill) {
      player.removeExtraEquip(skill);
    },
    trigger: {
      player: "damageEnd"
    },
    async content(event, trigger, player) {
      var _a;
      await player.draw();
      const list = get.inpileVCardList((info) => {
        if (info[0] !== "basic") {
          return false;
        }
        const card2 = get.autoViewAs({ name: info[2], nature: info[3], isCard: true });
        return player.hasUseTarget(card2);
      });
      if (!list.length) {
        return;
      }
      const result = await player.chooseButton({
        createDialog: ["\u73CF\u9896\uFF1A\u662F\u5426\u4EE4\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\uFF1F", [list, "vcard"]],
        ai: (button) => {
          const card2 = get.autoViewAs({ name: button.link[2], nature: button.link[3], isCard: true });
          return get.player().getUseValue(card2);
        }
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.links) == null ? void 0 : _a.length)) {
        return;
      }
      player.tempBanSkill(event.name);
      game.broadcastAll((player2) => {
        player2.$handleEquipChange();
      }, player);
      player.when({
        global: "phaseBeginStart"
      }).step(async (event2, trigger2, player2) => {
        game.broadcastAll((player3) => {
          player3.$handleEquipChange();
        }, player2);
      });
      const card = get.autoViewAs({ name: result.links[0][2], nature: result.links[0][3], isCard: true });
      if (player.hasUseTarget(card)) {
        await player.chooseUseTarget({
          card,
          forced: true,
          addCount: false
        });
      }
    },
    mod: {
      globalTo(from, to, distance) {
        if (to.isTempBanned("sm_jueying")) {
          return;
        }
        return distance + 1;
      }
    }
  },
  sm_xuneng: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasMark("jieying_jipao");
    },
    manualConfirm: true,
    async content(event, trigger, player) {
      player.removeMark("jieying_jipao", 1, false);
      game.log(player, "\u6D88\u8017\u4E861\u70B9", "<span style='color: #42f0f6'>\u901F\u5EA6</span>");
      const skill = `${event.name}_effect`;
      player.addTempSkill(skill);
      player.addMark(skill, 1, false);
    },
    ai: {
      order: 9,
      result: {
        player(player) {
          if (player.hasSkill("sm_xuneng_effect") || !player.getDamagedHp()) {
            return 0;
          }
          return player.countCards("hs", (card) => player.hasValueTarget(card) && ["basic", "trick"].includes(get.type(card)));
        }
      }
    },
    subSkill: {
      effect: {
        trigger: {
          player: "useCard"
        },
        charlotte: true,
        onremove: true,
        filter(event, player) {
          var _a;
          return ((_a = event.targets) == null ? void 0 : _a.length) === 1;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          var _a;
          const num = player.countMark(event.name) * player.getDamagedHp();
          (_a = trigger.baseDamage) != null ? _a : trigger.baseDamage = 1;
          trigger.baseDamage += num;
          player.removeSkill(event.name);
        },
        mod: {
          aiOrder(player, card, num) {
            if (num > 0 && ["trick", "basic"].includes(get.type(card))) {
              return num + 12;
            }
          }
        }
      }
    }
  },
  jieying_jipao: {
    inherit: "chixia_jipao",
    intro: {
      name: "\u901F\u5EA6\xB7\u5A55\u5A96",
      content(storage, player) {
        return `\u5F53\u524D\u901F\u5EA6\uFF1A${storage}/5`;
      }
    },
    filter(event, player) {
      const num = player.countMark("jieying_jipao");
      if (event.name === "die") {
        return num >= 3;
      }
      return (player == null ? void 0 : player.isIn()) && num < 5;
    }
  },
  sm_chitu: {
    audio: 2,
    forced: true,
    trigger: {
      source: "damageBegin1"
    },
    filter(event, player) {
      return event.card;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = event.targets[0];
      for (const key of ["useCard", "respond"]) {
        if (target.hasHistory(key, (evt) => {
          if (!evt.respondTo) {
            return false;
          }
          return evt.respondTo[1] === trigger.card;
        })) {
          trigger.num++;
          return;
        }
      }
      if (target.countGainableCards(player, "h")) {
        await player.gainPlayerCard({
          target,
          position: "h",
          forced: true
        });
      }
    }
  },
  sm_aozhan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (!player.hasMark("liaoyuan_jipao")) {
        return false;
      }
      return get.info("sm_aozhan").derivation.some((skill) => !player.hasSkill(skill, null, null, false));
    },
    chooseButton: {
      dialog(event, player) {
        const skills2 = get.info("sm_aozhan").derivation.filter((skill) => !player.hasSkill(skill, null, null, false));
        return ui.create.dialog("\u50B2\u6218", [skills2, "skill"], "hidden");
      },
      check(button) {
        if (button.link === "jsrgguanjue") {
          return 1;
        }
        return Math.random();
      },
      prompt(links, player) {
        return `\u6D88\u80171\u70B9\u901F\u5EA6\uFF0C\u83B7\u5F97${get.poptip(links[0])}\u5E76\u6478\u4E00\u5F20\u724C`;
      },
      backup(links, player) {
        return {
          choiceSkill: links[0],
          manualConfirm: true,
          async content(event, trigger, player2) {
            player2.removeMark("liaoyuan_jipao", 1, false);
            game.log(player2, "\u6D88\u8017\u4E861\u70B9", "<span style='color: #42f0f6'>\u901F\u5EA6</span>");
            const { choiceSkill: skill } = get.info(event.name);
            await player2.addSkills(skill);
            await player2.draw();
          }
        };
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    },
    derivation: ["xinshensu", "wushuang", "dclima", "jsrgguanjue"],
    subSkill: {
      backup: {}
    }
  },
  liaoyuan_jipao: {
    inherit: "chixia_jipao",
    intro: {
      name: "\u901F\u5EA6\xB7\u71CE\u539F",
      content(storage, player) {
        return `\u5F53\u524D\u901F\u5EA6\uFF1A${storage}/5`;
      }
    },
    filter(event, player) {
      const num = player.countMark("liaoyuan_jipao");
      if (event.name === "die") {
        return num >= 3;
      }
      return (player == null ? void 0 : player.isIn()) && num < 5;
    }
  },
  sm_dilu: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["loseAsyncAfter", "gainAfter", "equipAfter", "addToExpansionAfter", "addJudgeAfter"]
    },
    filter(event, player) {
      var _a, _b;
      if (((_a = event.relatedEvent || event.getParent()) == null ? void 0 : _a.name) === "useCard") {
        return false;
      }
      const evt = event.getl(player);
      if (!((_b = evt == null ? void 0 : evt.cards2) == null ? void 0 : _b.length)) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[0] !== "basic") {
          return false;
        }
        const card = get.autoViewAs({ name: info[2], nature: info[3], isCard: true });
        return player.hasUseTarget(card);
      }).length;
    },
    async cost(event, trigger, player) {
      var _a;
      const list = get.inpileVCardList((info) => {
        if (info[0] !== "basic") {
          return false;
        }
        const card = get.autoViewAs({ name: info[2], nature: info[3], isCard: true });
        return player.hasUseTarget(card);
      });
      const result = await player.chooseButton({
        createDialog: [get.prompt(event.skill), [list, "vcard"]],
        ai: (button) => {
          const card = get.autoViewAs({ name: button.link[2], nature: button.link[3], isCard: true });
          return get.player().getUseValue(card);
        }
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.links) == null ? void 0 : _a.length)) {
        return;
      }
      event.result = {
        bool: true,
        cost_data: result.links[0]
      };
    },
    async content(event, trigger, player) {
      const { cost_data: link } = event;
      const card = get.autoViewAs({ name: link[2], nature: link[3], isCard: true });
      if (player.hasUseTarget(card)) {
        await player.chooseUseTarget({
          card,
          forced: true,
          addCount: false
        });
      }
    },
    locked: true,
    mod: {
      globalFrom(from, to, num) {
        return num + 1;
      },
      globalTo(from, to, num) {
        return num + 1;
      }
    }
  },
  sm_boxing: {
    audio: 2,
    forced: true,
    trigger: {
      target: "useCardToTarget"
    },
    filter(event, player) {
      return event.player !== player;
    },
    async content(event, trigger, player) {
      await player.judge({
        judge: (card) => {
          if (get.suit(card) === "heart") {
            return -1;
          }
          return 1;
        }
      }).set("callback", async (event2, trigger2, player2) => {
        if (event2.judgeResult.suit === "heart") {
          return;
        }
        const num = player2.countDiscardableCards(player2, "he");
        if (num > 0) {
          await player2.chooseToDiscard({
            position: "he",
            forced: true
          });
        }
        const targets = game.filterPlayer((current) => current !== player2);
        const gains = [];
        if (!targets.length) {
          return;
        }
        const map = await game.chooseAnyOL(
          game.filterPlayer((current) => current !== player2),
          get.info("sm_boxing").chooseCard,
          [player2]
        ).forResult();
        for (const current of targets) {
          const result = map.get(current);
          if (result == null ? void 0 : result.bool) {
            current.popup("\u4EA4\u7ED9", "wood");
            gains.addArray(result.cards);
          }
        }
        await game.delay();
        if (gains.length) {
          await player2.gain({
            cards: gains,
            animate: "giveAuto"
          });
        }
      });
      if (player.getAllHistory("useSkill", (evt) => evt.skill === event.name).length > 1) {
        await player.changeSkills(["sm_chongji"], ["sm_boxing"]);
      }
    },
    chooseCard(current, boss) {
      const next = current.chooseCard({
        position: "he",
        prompt: `\u662F\u5426\u4EA4\u7ED9${get.translation(boss)}\u4E00\u5F20\u724C\uFF1F`,
        ai: (card) => {
          if (get.event().att > 0) {
            return 6 - get.value(card);
          }
          return 1 - get.value(card);
        }
      });
      next.set("_global_waiting", true);
      next.set("att", get.attitude(current, boss));
      return next;
    },
    derivation: "sm_chongji"
  },
  sm_chongji: {
    audio: 2,
    trigger: { player: ["useCard", "recoverEnd"] },
    filter(event, player) {
      var _a;
      if (!player.countMark("dailu_jipao")) {
        return false;
      }
      if (event.name === "useCard") {
        return ((_a = event.targets) == null ? void 0 : _a.length) === 1 && get.is.damageCard(event.card);
      }
      const evts = player.getAllHistory("gain");
      return game.hasPlayer((current) => {
        const evts2 = current.getAllHistory("lose").map((evt) => evt.getParent());
        return evts.containsSome(...evts2);
      });
    },
    async cost(event, trigger, player) {
      if (trigger.name === "useCard") {
        event.result = await player.chooseBool({
          prompt: get.prompt(event.skill),
          prompt2: `\u6D88\u80171\u70B9\u901F\u5EA6\u4EE4${get.translation(trigger.card)}\u989D\u5916\u7ED3\u7B97\u4E00\u904D`,
          choice: (() => {
            let eff = 0;
            for (const target of trigger.targets) {
              eff += get.effect(target, trigger.card, trigger.player, player);
            }
            return eff > 0;
          })()
        }).forResult();
        return;
      }
      const evts = player.getAllHistory("gain");
      const targets = game.filterPlayer((current) => {
        const evts2 = current.getAllHistory("lose").map((evt) => evt.getParent());
        return evts.containsSome(...evts2);
      });
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u6D88\u80171\u70B9\u901F\u5EA6\uFF0C\u4EE4\u4E00\u540D\u4EA4\u7ED9\u8FC7\u4F60\u724C\u7684\u89D2\u8272\u56DE\u590D\u7B49\u91CF\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C",
        filterTarget: (card, player2, target) => get.event().targetx.includes(target),
        ai: (target) => {
          const player2 = get.player();
          return get.recoverEffect(target, player2, player2) + get.sgnAttitude(player2, target);
        }
      }).set("targetx", targets).forResult();
    },
    async content(event, trigger, player) {
      player.removeMark("dailu_jipao", 1, false);
      game.log(player, "\u6D88\u8017\u4E861\u70B9", "<span style='color: #42f0f6'>\u901F\u5EA6</span>");
      if (trigger.name === "useCard") {
        trigger.effectCount++;
      } else {
        const {
          targets: [target]
        } = event;
        if (trigger.num > 0) {
          await target.recover(trigger.num);
          await target.draw();
        }
      }
    }
  },
  dailu_jipao: {
    inherit: "chixia_jipao",
    intro: {
      name: "\u901F\u5EA6\xB7\u9EDB\u9732",
      content(storage, player) {
        return `\u5F53\u524D\u901F\u5EA6\uFF1A${storage}/5`;
      }
    },
    filter(event, player) {
      const num = player.countMark("dailu_jipao");
      if (event.name === "die") {
        return num >= 3;
      }
      return (player == null ? void 0 : player.isIn()) && num < 5;
    }
  }
};
var offline_prettyDerby_default = skills;
export {
  offline_prettyDerby_default as default
};
