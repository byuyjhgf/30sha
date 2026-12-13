import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //欧陆风云
  //于禁张辽乐进
  eu_jieyue: {
    audio: "rejieyue",
    trigger: {
      player: "phaseJieshuBegin"
    },
    filter(event, player) {
      return player.getStorage("eu_jieyue_used").length < 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        const used = player2.getStorage("eu_jieyue_used");
        const att = get.attitude(player2, target);
        if (used.includes("draw")) {
          return 10 - att;
        }
        if (target.hp === 1 && get.effect(target, { name: "losehp" }, player2, player2) <= 0) {
          return att;
        }
        return 10 + att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const used = player.getStorage("eu_jieyue_used");
      await target.draw();
      const result = used.length ? {
        bool: true,
        links: ["draw", "phase"].removeArray(used)
      } : await target.chooseButton([
        "\u8282\u94BA\uFF1A\u9009\u62E9\u4E00\u9879",
        [
          [
            ["draw", `\u4EE4${get.translation(player)}\u6478\u4E09\u5F20\u724C`],
            ["phase", `\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4EE4${get.translation(player)}\u6267\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408`]
          ],
          "textbutton"
        ]
      ]).set("ai", (button) => {
        const bool1 = button.link === "draw";
        const bool2 = get.event().eff;
        const player2 = get.player();
        if (bool2 && player2.hp > 1) {
          return bool1 ? 1 : 2;
        }
        return bool1 ? 2 : 1;
      }).set("eff", get.attitude(target, player) > 0).forResult();
      if (result.bool) {
        const link = result.links[0];
        player.addTempSkill("eu_jieyue_used", "roundStart");
        player.markAuto("eu_jieyue_used", link);
        if (link === "draw") {
          await player.draw(3);
        } else {
          await target.loseHp();
          player.insertPhase(event.name);
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  eu_tuxi: {
    audio: ["dcyuxi", "dcporong"],
    trigger: {
      source: "damageSource"
    },
    frequent: true,
    async content(event, trigger, player) {
      var _a, _b;
      await player.draw();
      for (const current of [trigger.player, (_a = trigger.player) == null ? void 0 : _a.getPrevious(), (_b = trigger.player) == null ? void 0 : _b.getNext()]) {
        const pos = current === player ? "e" : "he";
        if ((current == null ? void 0 : current.isIn()) && current.countGainableCards(player, pos)) {
          player.line(current);
          await player.gainPlayerCard(current, pos, true);
        }
      }
    }
  },
  eu_xiaoguo: {
    audio: "xiaoguo",
    enable: "phaseUse",
    filterCard(card) {
      return get.type(card) === "basic";
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const damage = event.target.damage("nocard");
      await damage;
      if (game.hasGlobalHistory("everything", (evt) => evt.name === "dying" && evt.reason === damage)) {
        player.tempBanSkill(event.name);
      }
    },
    check(card) {
      return 6 - get.value(card);
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          let eff = get.damageEffect(target, player, target);
          if (target.hp === 1 && player.countCards("h", (card) => get.type(card) === "basic") > 1) {
            eff /= 4;
          }
          return eff;
        },
        player: -1
      }
    }
  },
  //马抗
  eu_xiru: {
    trigger: {
      player: "phaseDrawBegin2"
    },
    filter(event, player) {
      if (event.numFixed) {
        return false;
      }
      return game.hasPlayer((current) => {
        var _a;
        return ((_a = current.getEquips("equip3_4")) == null ? void 0 : _a.length) > 0;
      });
    },
    forced: true,
    async content(event, trigger, player) {
      const cards = game.filterPlayer().reduce((cards2, current) => {
        const equips = current.getEquips("equip3_4");
        if (equips == null ? void 0 : equips.length) {
          return [...cards2, ...equips];
        }
        return cards2;
      }, []);
      trigger.num += Math.ceil(cards.length / 2);
    }
  },
  eu_zongma: {
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return player.countCards("he", (card) => {
        if (card.viewAs) {
          return false;
        }
        return ["zongma_attack", "zongma_defend"].some((name) => {
          const equip = get.autoViewAs({ name }, [card]);
          return game.hasPlayer((current) => current.canEquip(equip));
        });
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard(card) {
          return !card.viewAs;
        },
        position: "he",
        filterTarget(card, player2, target) {
          const cards = ui.selected.cards;
          return (cards == null ? void 0 : cards.length) && ["zongma_attack", "zongma_defend"].some((name) => {
            const equip = get.autoViewAs({ name }, cards);
            return target.canEquip(equip);
          });
        },
        ai1(card) {
          return 7 - get.value(card);
        },
        ai2(target) {
          const cards = ui.selected.cards;
          const player2 = get.player();
          const attack = get.autoViewAs({ name: "zongma_attack" }, cards);
          const defend = get.autoViewAs({ name: "zongma_defend" }, cards);
          if (target.canEquip(attack) && get.attitude(player2, target) > 0) {
            return 2 + Math.random();
          }
          if (target.canEquip(defend) && get.attitude(player2, target) < 0) {
            return 1 + Math.random();
          }
          return 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        cards,
        targets: [target]
      } = event;
      const list = ["zongma_attack", "zongma_defend"].filter((name) => {
        const equip = get.autoViewAs({ name }, cards);
        return target.canEquip(equip);
      });
      if (!(list == null ? void 0 : list.length)) {
        return;
      }
      const result = list.length > 1 ? await player.chooseButton(["\u9009\u62E9\u8981\u7F6E\u5165\u7684\u88C5\u5907\u680F", [list.map((i) => ["", "", i]), "vcard"]], true).set("ai", (button) => {
        const bool1 = button.link[2] === "zongma_attack";
        const bool2 = get.event().att;
        return bool1 === bool2 ? 2 : 1;
      }).set("att", get.attitude(player, target) > 0).forResult() : {
        bool: true,
        links: list.map((i) => ["", "", i])
      };
      if (result.bool) {
        const card = get.autoViewAs({ name: result.links[0][2] }, cards);
        player.$give(cards, target, false);
        await target.equip(card);
      }
    },
    subSkill: {
      attack: {
        charlotte: true,
        forced: true,
        locked: false,
        trigger: {
          source: "damageBegin1"
        },
        getIndex(event, player) {
          return player.getVEquips("zongma_attack");
        },
        filter(event, player, name, card) {
          return get.position(card) === "e";
        },
        async content(event, trigger, player) {
          const card = event.indexedData;
          const cards = player.getCards("e", (cardx) => cardx[cardx.cardSymbol] === card);
          await player.loseToDiscardpile(cards);
          trigger.num++;
        }
      },
      defend: {
        charlotte: true,
        forced: true,
        locked: false,
        trigger: {
          player: "damageBegin3"
        },
        getIndex(event, player) {
          return player.getVEquips("zongma_defend");
        },
        filter(event, player, name, card) {
          return get.position(card) === "e";
        },
        async content(event, trigger, player) {
          const card = event.indexedData;
          const cards = player.getCards("e", (cardx) => cardx[cardx.cardSymbol] === card);
          await player.loseToDiscardpile(cards);
          trigger.num++;
        }
      }
    }
  },
  //阿尔达希尔
  eu_wanwang: {
    trigger: {
      global: "phaseUseBegin"
    },
    logTarget: "player",
    round: 1,
    filter(event, player) {
      return event.player !== player && event.player.group === "western";
    },
    async content(event, trigger, player) {
      trigger.player = player;
    }
  },
  eu_sashan: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    logTarget: () => game.players,
    async content(event, trigger, player) {
      for (const target of event.targets) {
        if (target.group !== "western") {
          await target.changeGroup("western");
        }
      }
    }
  },
  eu_nagong: {
    global: "eu_nagong_global",
    subSkill: {
      global: {
        trigger: {
          player: "phaseZhunbeiBegin"
        },
        filter(event, player) {
          if (player.group === "qun" || !player.countCards("he")) {
            return false;
          }
          return game.hasPlayer((current) => current.hasSkill("eu_nagong") && current !== player);
        },
        async cost(event, trigger, player) {
          const targets = game.filterPlayer((current) => current.hasSkill("eu_nagong") && current !== player);
          if (targets.length > 1) {
            event.result = await player.chooseCardTarget({
              prompt: get.prompt(event.skill),
              prompt2: "\u4E0A\u8D21\u4E00\u540D\u89D2\u8272\u5E76\u5C06\u52BF\u529B\u53D8\u66F4\u4E3A\u7FA4\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB",
              filterCard: true,
              position: "he",
              filterTarget(card, player2, target) {
                return player2 !== target && target.hasSkill("eu_nagong");
              },
              ai1(card) {
                return 6 - get.value(card);
              },
              ai2(target) {
                const player2 = get.player();
                if (get.attitude(player2, target) > 0) {
                  return 5;
                }
                if (!target.hasSkill("eu_wanwang") || target.storage.eu_wanwang_roundcount) {
                  return 0;
                }
                if (player2.needsToDiscard(2)) {
                  return 3;
                }
                return 0;
              }
            }).forResult();
          } else {
            event.result = await player.chooseCard("he", get.prompt(event.skill, targets)).set("prompt2", "\u4E0A\u8D21\u5176\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u5C06\u52BF\u529B\u53D8\u66F4\u4E3A\u7FA4\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB").set("ai", (card) => {
              const { player: player2, targetx: target } = get.event();
              if (get.attitude(player2, target) > 0) {
                return 6 - get.value(card);
              }
              if (!target.hasSkill("eu_wanwang") || target.storage.eu_wanwang_roundcount) {
                return 0;
              }
              if (player2.needsToDiscard(2)) {
                return 6 - get.value(card);
              }
              return 0;
            }).set("targetx", targets[0]).forResult();
            event.result.targets = targets;
          }
          event.result.skill_popup = false;
        },
        async content(event, trigger, player) {
          const {
            cards,
            targets: [target]
          } = event;
          target.logSkill("eu_nagong", [player]);
          await player.give(cards, target);
          const group = player.group;
          player.changeGroup("qun");
          player.when({
            player: "phaseBegin"
          }).step(async (event2, trigger2, player2) => {
            if (player2.group === group) {
              return;
            }
            await player2.changeGroup(group);
          });
        }
      }
    }
  },
  //马克里努斯
  eu_dengtian: {
    init(player, skill) {
      player.setStorage(skill, [0, 0, 0]);
      player.addTip(skill, `\u767B\u5929 ${player.getStorage(skill).join(" ")}`);
    },
    onremove(player, skill) {
      player.removeTip(skill);
      player.setStorage(skill, null);
    },
    trigger: {
      global: "roundStart"
    },
    forced: true,
    async content(event, trigger, player) {
      const list = player.getStorage(event.name, [0, 0, 0]);
      const choiceList = [`\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570\uFF08\u5F53\u524D+${list[0]}\uFF09`, `\u624B\u724C\u4E0A\u9650\uFF08\u5F53\u524D+${list[1]}\uFF09`, `\u6BCF\u56DE\u5408\u9996\u6B21\u9020\u6210\u4F24\u5BB3\u503C\uFF08\u5F53\u524D+${list[2]}\uFF09`];
      const { index } = await player.chooseControl().set("prompt", "\u767B\u5929\uFF1A\u4EE4\u4E00\u9879\u6570\u503C+1").set("choiceList", choiceList).set(
        "resultx",
        (() => {
          const val = (index2) => {
            let num = 3 - index2;
            if (player.hasSkill("eu_mingshu") && list[index2] === 2) {
              if (player.countCards("hs", (card) => ["tao", "jiu"].includes(card.name))) {
                num /= player.hp + 1;
              } else {
                num /= 114514;
              }
            }
            let rate = list[index2] + 1;
            if (index2 === 1) {
              rate = player.getHandcardLimit() / 3 + 1;
            }
            return num / rate;
          };
          return [0, 1, 2].maxBy(val);
        })()
      ).set("ai", () => get.event().resultx).forResult();
      list[index]++;
      const str = choiceList[index].slice(0, choiceList[index].indexOf("\uFF08"));
      game.log(player, "\u4EE4", `#g${str}`, "+1");
      player.setStorage(event.name, list);
      player.addTip(event.name, `\u767B\u5929 ${player.getStorage(event.name).join(" ")}`);
      event.list = list;
      event.index = index;
    },
    mod: {
      maxHandcard(player, num) {
        const list = player.getStorage("eu_dengtian", [0, 0, 0]);
        return num + list[1];
      }
    },
    group: "eu_dengtian_effect",
    subSkill: {
      effect: {
        trigger: {
          source: "damageBegin1",
          player: "phaseDrawBegin2"
        },
        filter(event, player) {
          const list = player.getStorage("eu_dengtian", [0, 0, 0]);
          if (event.name === "damage") {
            const historys = game.getGlobalHistory("everything", (evt) => evt.name === "damage" && evt.source === player);
            return list[2] > 0 && historys.indexOf(event) === 0;
          }
          return list[0] > 0 && !event.numFixed;
        },
        forced: true,
        async content(event, trigger, player) {
          const list = player.getStorage("eu_dengtian", [0, 0, 0]);
          if (trigger.name === "damage") {
            trigger.num += list[2];
          } else {
            trigger.num += list[0];
          }
        }
      }
    }
  },
  eu_mingshu: {
    trigger: {
      player: "eu_dengtianAfter"
    },
    filter(event, player) {
      const { list, index } = event;
      return list[index] === 3 && player.getHp() > 0;
    },
    forced: true,
    async content(event, trigger, player) {
      await player.loseHp(player.getHp());
    },
    ai: {
      combo: "eu_dengtian",
      neg: true
    }
  },
  eu_juedou: {
    trigger: {
      global: "useCardAfter"
    },
    filter(event, player) {
      var _a, _b, _c;
      if (event.player === player || ((_a = event.card) == null ? void 0 : _a.name) !== "sha" || !((_b = event.player) == null ? void 0 : _b.isIn())) {
        return false;
      }
      if (!((_c = event.targets) == null ? void 0 : _c.includes(player)) || player.hasHistory("damage", (evt) => evt.card === event.card)) {
        return false;
      }
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      return player.canUse(card, event.player, false);
    },
    logTarget: "player",
    check(event, player) {
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      return get.effect(event.player, card, player, player) > 0;
    },
    async content(event, trigger, player) {
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      await player.useCard(card, event.targets);
    }
  },
  //欧陆凯撒
  eu_ducai: {
    init(player, skill) {
      var _a;
      if (((_a = _status) == null ? void 0 : _a.currentPhase) !== player) {
        return;
      }
      const targets = game.filterPlayer((current) => current !== player);
      for (const target of targets) {
        target.addTempSkill(`${skill}_block`);
      }
    },
    onremove(player, skill) {
      var _a;
      if (((_a = _status) == null ? void 0 : _a.currentPhase) !== player) {
        return;
      }
      const targets = game.filterPlayer((current) => current !== player);
      for (const target of targets) {
        target.removeSkill(`${skill}_block`);
      }
    },
    trigger: {
      player: "phaseBeginStart"
    },
    persevereSkill: true,
    forced: true,
    firstDo: true,
    priority: Infinity,
    async content(event, trigger, player) {
      get.info(event.name).init(player, event.name);
    },
    mod: {
      targetInRange(card, player) {
        if (player === _status.currentPhase) {
          return true;
        }
      },
      cardUsable(card, player) {
        if (player === _status.currentPhase) {
          return Infinity;
        }
      }
    },
    subSkill: {
      block: {
        inherit: "baiban",
        intro: {
          content(storage, player, skill) {
            let str = "<li>\u4E0D\u80FD\u4F7F\u7528\u724C";
            const list = player.getSkills(null, false, false).filter((i) => lib.skill.baiban.skillBlocker(i, player));
            if (list.length) {
              str += `<br><li>${get.translation(list)}\u5931\u6548`;
            }
            return str;
          }
        },
        mod: {
          cardEnabled(card) {
            return false;
          },
          cardSavable(card) {
            return false;
          }
        }
      }
    }
  },
  eu_zhitong: {
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        if (storage) {
          return "\u8F6C\u6362\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u76EE\u6807\u5305\u542B\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4F9D\u6B21\u83B7\u5F97\u8FD9\u4E9B\u89D2\u8272\u88C5\u5907\u533A\u7684\u6240\u6709\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002";
        }
        return "\u8F6C\u6362\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u76EE\u6807\u5305\u542B\u81EA\u5DF1\uFF0C\u6478\u4E24\u5F20\u724C\u4E14\u56DE\u590D1\u70B9\u4F53\u529B\u3002";
      }
    },
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      var _a, _b;
      if (!((_a = event == null ? void 0 : event.targets) == null ? void 0 : _a.length)) {
        return false;
      }
      const bool = (_b = player.storage) == null ? void 0 : _b.eu_zhitong;
      return bool && event.targets.some((current) => current !== player) || !bool && event.targets.includes(player);
    },
    check(event, player) {
      var _a;
      if (!((_a = player.storage) == null ? void 0 : _a.eu_zhitong)) {
        return true;
      }
      return event.targets.filter((target) => target !== player).reduce((eff, target) => eff + get.damageEffect(target, player, player), 0) > 0;
    },
    async content(event, trigger, player) {
      var _a;
      player.changeZhuanhuanji(event.name);
      if ((_a = player.storage) == null ? void 0 : _a.eu_zhitong) {
        await player.draw(2);
        await player.recover();
      } else {
        const targets = trigger.targets.filter((current) => current !== player).sortBySeat();
        for (const target of targets) {
          const cards = target.getGainableCards(player, "e");
          if (cards.length) {
            await player.gain(cards, target, "give", "bySelf");
          }
          await target.damage();
        }
      }
    }
  },
  eu_jiquan: {
    trigger: {
      global: "phaseBegin"
    },
    zhuSkill: true,
    forced: true,
    filter(event, player) {
      var _a, _b;
      return ((_a = event.player) == null ? void 0 : _a.group) === "western" && ((_b = event.player) == null ? void 0 : _b.isIn());
    },
    async content(event, trigger, player) {
      await player.recover();
      await player.draw();
    }
  }
};
var offline_Europe_default = skills;
export {
  offline_Europe_default as default
};
