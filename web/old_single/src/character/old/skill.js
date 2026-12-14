import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //勘律荀勖
  kanlv: {
    audio: 2,
    trigger: {
      player: "damageEnd"
    },
    frequent: true,
    check: () => true,
    async content(event, trigger, player) {
      var _a, _b;
      const top = get.cards(4, true);
      let cards = player.getCards("h").concat(top);
      await game.cardsGotoOrdering(top);
      await player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u52D8\u5F8B\u3011", true).set("clearArena", false).set("noOrdering", true);
      cards = player.getCards("h").concat(top);
      if (game.hasPlayer((target) => target != player)) {
        let result;
        if (!cards.map((card) => get.suit(card)).containsAll(...lib.suit.slice())) {
          result = { bool: false };
        } else {
          const fake = game.createFakeCards(top);
          player.directgains(fake, null, event.name + "_tag");
          result = await player.chooseCardTarget({
            prompt: "\u52D8\u5F8B\uFF1A\u8BF7\u5C06\u56DB\u79CD\u82B1\u8272\u7684\u724C\u5404\u4E00\u5F20\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
            filterCard(card) {
              if (get.position(card) == "s" && !card.hasGaintag("kanlv_tag")) {
                return false;
              }
              const suit = get.suit(card);
              return lib.suit.includes(suit) && !ui.selected.cards.some((cardx) => get.suit(cardx) == suit);
            },
            position: "hs",
            selectCard: 4,
            complexCard: true,
            forced: true,
            filterTarget: lib.filter.notMe,
            ai1(card) {
              return 1 / Math.max(0.1, get.value(card));
            },
            ai2(target) {
              const player2 = get.player();
              let att = get.attitude(player2, target);
              if (target.hasSkillTag("nogain")) {
                att /= 9;
              }
              return 4 + att;
            }
          }).set("fake", fake).set("top", top).set("custom", {
            replace: {
              window() {
              }
            },
            add: {
              confirm(bool) {
                var _a2;
                const event2 = get.event();
                const { fake: fake2, top: top2 } = event2;
                if (bool === true) {
                  const { cards: cards2 } = event2.result;
                  for (let i = 0; i < (cards2 == null ? void 0 : cards2.length); i++) {
                    const card = cards2[i];
                    if (fake2.includes(card)) {
                      const rcard = top2.find((i2) => i2.cardid == card._cardid);
                      if (rcard) {
                        event2.result.cards[i] = rcard;
                      } else {
                        (_a2 = event2.result.cards) == null ? void 0 : _a2.splice(i, 1);
                        i = Math.max(0, i - 1);
                      }
                    }
                  }
                }
              }
            }
          }).forResult();
          game.deleteFakeCards(fake);
        }
        if (result.bool && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
          const {
            targets: [target],
            cards: cards2
          } = result;
          player.line(target);
          const noowner = cards2.filter((card) => top.includes(card));
          const owner = cards2.slice().removeArray(noowner);
          if (noowner.length) {
            target.$gain2(noowner, true);
          }
          if (owner.length) {
            player.$give(owner, target);
          }
          await target.gain({ cards: cards2 }).set("giver", player).set("visible", true);
        }
      }
      game.broadcastAll(() => ui.clear());
      await player.gain({ cards: top.filterInD(), animate: "gain2" });
    },
    subSkill: {
      tag: {
        name: "\u724C\u5806\u9876"
      }
    }
  },
  yjshenwei: {
    audio: 2,
    onChooseToUse(event) {
      var _a;
      const { player } = event;
      if (game.me == player && !event.yjshenwei_custom) {
        (_a = event.custom) != null ? _a : event.custom = {
          replace: {},
          add: {}
        };
        const addCard = event.custom.add.card;
        event.custom.add.card = function(...args) {
          var _a2, _b;
          const event2 = get.event();
          if (event2.skill == "yjshenwei") {
            const selected = ui.selected.cards;
            if (!((_a2 = event2.yjshenwei_selected) == null ? void 0 : _a2.length)) {
              (_b = event2.yjshenwei_selected) != null ? _b : event2.yjshenwei_selected = [];
              const card = selected[0];
              if (card) {
                const { player: player2 } = event2;
                const suit = get.suit(card);
                const cards = player2.getDiscardableCards(player2, "h", (cardx) => cardx != card && get.suit(cardx) == suit);
                ui.selected.cards.addArray(cards);
                event2.yjshenwei_selected = ui.selected.cards.slice();
                cards.forEach((card2) => {
                  card2.classList.add("selected");
                  card2.updateTransform(true);
                });
              }
            } else if (!event2.yjshenwei_selected.every((card, index) => selected[index])) {
              ui.selected.cards = [];
              event2.yjshenwei_selected = [];
              selected.forEach((card) => {
                card.classList.remove("selected");
                card.updateTransform(false);
              });
            }
          }
          if (typeof addCard == "function") {
            addCard.apply(this, ...args);
          }
        };
        event.set("yjshenwei_custom", true);
      }
    },
    enable: "chooseToUse",
    viewAsFilter(player) {
      return !player.hasCard((card) => player.hasUseTarget(card, void 0, true) || get.info(card).notarget && lib.filter.cardEnabled(card, player), "hs");
    },
    filterCard(card, player) {
      var _a;
      if ((_a = ui.selected.cards) == null ? void 0 : _a.length) {
        const suit = get.suit(ui.selected.cards[0]);
        if (get.suit(card) != suit) {
          return false;
        }
      }
      return lib.filter.cardDiscardable(card, player, "yjshenwei");
    },
    selectCard: [1, Infinity],
    viewAs: {
      name: "tao",
      storage: {
        yjshenwei: true
      },
      suit: "none",
      number: void 0,
      color: "none"
    },
    check(card) {
      return 6 - get.value(card);
    },
    ignoreMod: true,
    log: false,
    async precontent(event, trigger, player) {
      var _a;
      player.logSkill("yjshenwei");
      const cards = (_a = event.result.cards) == null ? void 0 : _a.slice(0);
      event.result.cards = [];
      await player.modedDiscard({ cards });
      player.addTempSkill("yjshenwei_tempBan");
    },
    group: ["yjshenwei_useCard"],
    subSkill: {
      useCard: {
        audio: "yjshenwei",
        forced: true,
        locked: false,
        trigger: {
          player: "useCardAfter"
        },
        filter(event, player) {
          var _a;
          const suit = get.suit(event.card);
          return lib.suit.includes(suit) && (((_a = event.targets) == null ? void 0 : _a.some((target) => target != player)) || !player.getStorage("yjshenwei_useCard").includes(suit));
        },
        async content(event, trigger, player) {
          var _a;
          player.addTempSkill("yjshenwei_debuff");
          player.markAuto("yjshenwei_debuff", get.suit(trigger.card));
          if ((_a = trigger.targets) == null ? void 0 : _a.some((target) => target != player)) {
            await player.damage();
          }
        }
      },
      tempBan: {
        charlotte: true,
        forced: true,
        popup: false,
        trigger: {
          global: ["recoverBegin", "recoverAfter"]
        },
        filter(event, player, name) {
          var _a, _b;
          if (name == "recoverAfter") {
            if (event.player.isDying()) {
              return false;
            }
            return event.yjshenwei_tempBan;
          } else {
            if (!((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.yjshenwei)) {
              return false;
            }
            if (!event.player.isDying()) {
              return false;
            }
            return true;
          }
        },
        async content(event, trigger, player) {
          if (event.triggername == "recoverBegin") {
            trigger.set(event.name, true);
          } else {
            player.tempBanSkill("yjshenwei", "roundStart");
          }
        }
      },
      debuff: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u4E0D\u80FD\u4F7F\u7528$\u724C"
        },
        mod: {
          cardEnabled(card, player) {
            if (player.getStorage("yjshenwei_debuff").includes(get.suit(card))) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (player.getStorage("yjshenwei_debuff").includes(get.suit(card))) {
              return false;
            }
          }
        }
      }
    }
  },
  //仇渊灵雎
  jiechou: {
    audio: 4,
    logAudio(event, player, triggername, _, costResult) {
      var _a;
      if (((_a = costResult.cost_data) == null ? void 0 : _a.index) == 0) {
        return 2;
      }
      return ["jiechou3.mp3", "jiechou4.mp3"];
    },
    usable: 1,
    trigger: {
      global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    locked: false,
    mod: {
      aiOrder: (player, card, order) => {
        if (get.name(card) == "sha" && get.info("jiechou").clearMind(player)) {
          order += 9;
        }
        return order;
      }
    },
    clearMind(player) {
      if (!player.hasSkill("ciju") || !player.hasSkill("chouyuan")) return false;
      return player.countCards("h", (card) => get.is.damageCard(card)) == player.countCards("h", { name: "sha" }) && player.countCards("h") > 2;
    },
    getIndex(event, player) {
      return game.filterPlayer((current) => {
        var _a, _b;
        if (current.countCards("h", (card) => get.is.damageCard(card))) {
          return false;
        }
        const evt = (_a = event.getl) == null ? void 0 : _a.call(event, current);
        return (_b = evt == null ? void 0 : evt.hs) == null ? void 0 : _b.some((card) => get.is.damageCard(card));
      }).sortBySeat(_status.currentPhase);
    },
    filter: (event, player, name, target) => target == null ? void 0 : target.isIn(),
    logTarget: (event, player, name, target) => target,
    check: (event, player, name, target) => get.attitude(player, target) < 0 || player.hasCards("he", (card) => {
      return get.value(card, target) * get.sgnAttitude(player, target) > 4;
    }),
    async cost(event, trigger, player) {
      const target = event.indexedData;
      const choiceList = [`\u5BF9${get.translation(target)}\u9020\u62101\u70B9\u4F24\u5BB3`, `\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9${get.translation(target)}\u4E00\u5F20\u724C`];
      const controls = ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "cancel2"];
      const result = await player.chooseControl({
        controls: [...controls],
        choiceList,
        choice: (() => {
          const bool1 = get.damageEffect(target, player, player) > 3;
          const bool2 = player.hasCards("h", (card) => get.name(card) == "du") && get.attitude(player, target) < 0;
          if (bool2) {
            return 1;
          }
          if (bool1) {
            return 0;
          }
          if (target == player && player.hp > 1 && get.info("chouyuan").countIdentity().length > 1 && player.hasSkill("ciju") && player.hasSkill("chouyuan") && Array.from(ui.discardPile.childNodes).filter((card) => card.name == "sha") >= get.info("chouyuan").countIdentity().length) return 0;
          return 1;
        })(),
        prompt: get.prompt(event.skill)
      }).forResult();
      event.result = {
        bool: (result == null ? void 0 : result.control) != "cancel2",
        cost_data: {
          index: ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C"].indexOf(result.control)
        }
      };
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const { index } = event.cost_data;
      if (index == 0) {
        await target.damage();
      } else {
        await player.draw({ num: 1 });
        if (target == player && !player.hasCards("e") || !player.hasCards("he")) return;
        await player.chooseToGive({
          prompt: `\u7AED\u96E0\uFF1A\u4EA4\u7ED9${get.translation(target)}\u4E00\u5F20\u724C`,
          selectCard: 1,
          forced: true,
          position: "he",
          target,
          ai(card) {
            return 6 - get.value(card);
          }
        });
      }
    }
  },
  ciju: {
    audio: 2,
    trigger: {
      player: "damageEnd"
    },
    filter(event, player) {
      const current = _status.currentPhase;
      return (current == null ? void 0 : current.isIn()) && current.getHandcardLimit() > 0;
    },
    check(event, player) {
      const current = _status.currentPhase;
      if (current == player && current.countCards("h", (card) => card.name == "sha" && current.hasUseTarget(card, true, false)) > 1) return true;
      if (get.attitude(player, current) < 0 && (player.hp > 2 || current.countCards("h") < 4)) return true;
      if (get.attitude(player, current) > 0 && current.mayHaveSha(player, "use", false, 2)) return true;
      if (event.source && event.source == player) return true;
      return false;
    },
    async content(event, trigger, player) {
      _status.currentPhase.addTempSkills(["ciju_handcard", "ciju_use"]);
    },
    subSkill: {
      handcard: {
        charlotte: true,
        mark: true,
        marktext: "\u8E3D",
        intro: {
          content: "\u819D\u76D6\u4E2D\u4E86\u4E00\u7BAD"
        },
        mod: {
          maxHandcardFinal(player, num) {
            return 0;
          }
        }
      },
      use: {
        charlotte: true,
        mark: true,
        marktext: "\u523A",
        intro: {
          content: "\u4F60\u88AB\u5F3A\u5316\u4E86"
        },
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            return Infinity;
          },
          aiOrder: (player, card, order) => {
            if (get.name(card) == "sha") {
              order += 9;
            }
            return order;
          }
        },
        trigger: {
          player: ["useCard1", "useCardAfter"]
        },
        silent: true,
        filter(event, player, name) {
          if (name == "useCard1") {
            return event.addCount != false;
          }
          return true;
        },
        async content(event, trigger, player) {
          if (trigger.name == "useCard1") {
            trigger.addCount = false;
            const stat = player.getStat().card, name = trigger.card.name;
            if (typeof stat[name] === "number") {
              stat[name]--;
            }
          } else {
            if (player.storage[event.name] && player.storage[event.name] != trigger.card.name) {
              player.removeSkill(event.name);
            } else {
              player.storage[event.name] = trigger.card.name;
            }
          }
        }
      }
    }
  },
  chouyuan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target.hasDiscardableCards(player, "he");
    },
    filter(event, player) {
      return get.info("chouyuan").countIdentity().length > 0 && game.hasPlayer((target) => target.hasDiscardableCards(player, "he"));
    },
    countIdentity() {
      return game.filterPlayer2((current) => current.identityShown).reduce((arr, pl) => {
        const index = arr.some((item) => item == pl.identity);
        if (!index) {
          arr.push(pl.identity);
        }
        return arr;
      }, []);
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      let num = get.info(event.name).countIdentity().length;
      if (!target.hasDiscardableCards(player, "he")) return;
      const result = await player.discardPlayerCard({ target, position: "he", selectButton: [1, num], forced: true, allowChooseAll: true }).forResult();
      const { cards } = result;
      num = (_a = cards == null ? void 0 : cards.length) != null ? _a : 0;
      if (ui["discardPile"].childNodes.length == 0) return;
      const list = [];
      for (let i = 0; i < ui["discardPile"].childNodes.length; i++) {
        const card = ui["discardPile"].childNodes[i];
        if (card.name == "sha") {
          list.push(card);
          if (list.length >= num) {
            break;
          }
        }
      }
      if (list.length) {
        await target.gain({ cards: list, animate: "gain2" });
      }
    },
    ai: {
      order(item, player) {
        player != null ? player : player = get.player();
        if (player.hasSkill("ciju") && player.hasSkill("jiechou") && get.info("jiechou").clearMind(player)) return get.order({ name: "sha" }, player) - 0.1;
        return get.order({ name: "sha" }, player) + 0.1;
      },
      result: {
        target(player, target) {
          if (player.hasSkill("ciju_use")) return target == player;
          return get.effect(target, { name: "guohe_copy" }, player, player);
        }
      }
    }
  },
  //寒冰剑
  chegu: {
    audio: 2,
    onremove(player, skill) {
      player.removeSkill("chegu_effect");
    },
    trigger: {
      player: "useCardToPlayer"
    },
    filter(event, player) {
      var _a;
      if (player !== _status.currentPhase || get.type(event.card) == "equip") {
        return false;
      }
      return ((_a = event.targets) == null ? void 0 : _a.length) && event.isFirstTarget;
    },
    check(event, player) {
      const getV = (current) => get.effect(current, { name: "guohe_copy2" }, player, player), targets = game.filterPlayer((current) => current.countDiscardableCards(player, "he") > 0).sort((a, b) => getV(b) - getV(a));
      const getAllV = (num, numx) => {
        let index = 0, eff = 0;
        while (index < num) {
          const target = targets[index];
          if (!target) {
            break;
          }
          index++;
          const count = Math.min(numx, target.countDiscardableCards(player, "he"));
          eff += count * getV(target);
        }
        return eff;
      };
      const list = [1, 2 + player.countMark("chegu_effect")];
      let val = Math.max(getAllV(...list), getAllV(...list.reverse()));
      return event.targets.reduce((val2, current) => {
        return val2 - get.effect(current, event.card, player, player);
      }, val) > 0;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const evt = trigger.getParent();
      if (evt) {
        evt.targets.length = 0;
        evt.all_excluded = true;
      }
      const getPrompt = (list) => {
        const [num, numx] = list;
        return `\u5F03\u7F6E${num > 1 ? "\u81F3\u591A" : ""}${get.cnNumber(num)}\u540D\u89D2\u8272${num > 1 ? "\u5404" : ""}${numx > 1 ? "\u81F3\u591A" : ""}${get.cnNumber(numx)}\u5F20\u724C`;
      }, list1 = [1, 2 + player.countMark("chegu_effect")], list2 = [2 + player.countMark("chegu_effect"), 1];
      const result = await player.chooseButton(
        [
          "\u5F7B\u9AA8\uFF1A\u9009\u62E9\u4E00\u9879",
          [
            [
              [list1, getPrompt(list1)],
              [list2, getPrompt(list2)]
            ],
            "textbutton"
          ]
        ],
        true
      ).set("ai", (button) => {
        const list = button.link, player2 = get.player();
        const getV = (current) => get.effect(current, { name: "guohe_copy2" }, player2, player2), targets = game.filterPlayer((current) => current.countDiscardableCards(player2, "he") > 0).sort((a, b) => getV(b) - getV(a));
        const getAllV = (num, numx) => {
          let index = 0, eff = 0;
          while (index < num) {
            const target = targets[index];
            if (!target) {
              break;
            }
            index++;
            const count = Math.min(numx, target.countDiscardableCards(player2, "he"));
            eff += count * getV(target);
          }
          return eff;
        };
        return getAllV(...list);
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const [num, numx] = result.links[0], targets = game.filterPlayer((current) => current.countDiscardableCards(player, "he") > 0);
        if (!(targets == null ? void 0 : targets.length)) {
          return;
        }
        const result2 = targets.length === 1 ? {
          bool: true,
          targets
        } : await player.chooseTarget("\u5F7B\u9AA8\uFF1A\u9009\u62E9\u8981\u5F03\u724C\u7684\u76EE\u6807\u89D2\u8272", [1, num], true, (card, player2, target) => {
          return target.countDiscardableCards(player2, "he");
        }).set("maxNum", numx).set("ai", (target) => {
          const { player: player2, maxNum } = get.event();
          return get.effect(target, { name: "guohe_copy2" }, player2, player2) * Math.min(maxNum, target.countDiscardableCards(player2, "he"));
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.targets) == null ? void 0 : _b.length)) {
          const func = async (target) => {
            const discard = Math.min(numx, target.countDiscardableCards(player, "he"));
            if (discard > 0) {
              await player.discardPlayerCard(target, [1, discard], true, "he");
            }
          };
          player.line(result2.targets, "green");
          await game.doAsyncInOrder(result2.targets, func);
          const colors = [], types = [];
          game.getGlobalHistory("everything", (evt2) => {
            var _a2;
            if (evt2.name != "lose" || evt2.type != "discard") {
              return false;
            }
            if (evt2.getParent(3) === event && ((_a2 = evt2.cards) == null ? void 0 : _a2.length)) {
              evt2.cards.forEach((card) => {
                colors.add(get.color(card, false));
                types.add(get.type2(card, false));
              });
            }
          });
          if (colors.length === 1 || types.length === 1) {
            player.addTempSkill("chegu_effect");
            player.addMark("chegu_effect", 1, false);
          }
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u672C\u56DE\u5408\u3010\u5F7B\u9AA8\u3011\u6570\u503C+#"
        }
      }
    }
  },
  jianrou: {
    audio: 2,
    round: 1,
    trigger: {
      player: "damageBegin3"
    },
    filter(event, player) {
      return player.countDiscardableCards(player, "he") >= 2;
    },
    async cost(event, trigger, player) {
      var _a;
      event.result = await player.chooseToDiscard(get.prompt2(event.skill), 2, "he").set("eff", get.damageEffect(player, (_a = trigger.source) != null ? _a : player, player)).set("ai", (card) => {
        const { player: player2, eff } = get.event();
        if (eff >= 0) {
          return 0;
        }
        if (ui.selected.cards.length) {
          const cardx = ui.selected.cards[0];
          if (get.color(cardx, false) == get.color(card, false) || get.type2(cardx, false) == get.type2(card, false)) {
            return 16 - get.value(card);
          }
          return 4 - get.value(card);
        }
        return 7 - get.value(card);
      }).set("chooseonly", true).forResult();
    },
    async content(event, trigger, player) {
      const { cards, name } = event;
      await player.modedDiscard(cards);
      trigger.cancel();
      const check = (key) => cards.map((card) => get[key](card, false)).toUniqued().length === 1;
      if (check("color") || check("type2")) {
        await player.draw();
        const limit = `${name}_roundcount`;
        if (player.storage[limit]) {
          delete player.storage[limit];
          player.unmarkSkill(limit);
          game.log(player, "\u4EE4", "#g\u3010\u5251\u67D4\u3011", "\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7");
        }
      }
    }
  },
  //爻袁术
  yao_yaoyi: {
    audio: 2,
    init(player, skill) {
      game.broadcastAll(
        (player2, skill2) => {
          var _a, _b, _c, _d, _e;
          const observer = new MutationObserver((mutationsList) => {
            var _a2;
            for (const mutation of mutationsList) {
              if (mutation.type === "childList") {
                const cards = (_a2 = player2._start_cards) != null ? _a2 : [];
                if (player2.node.handcards1.cardMod[skill2] && !_status.gameDrawed) {
                  for (const card2 of mutation.addedNodes) {
                    if (cards.includes(card2)) {
                      game.broadcastAll(
                        (card3, player3, skill3) => {
                          card3.addGaintag(`${skill3}_tag`);
                          game.addVideo("addGaintag", player3, [[get.cardInfo(card3)], `${skill3}_tag`]);
                          card3.classList.add(skill3);
                          game.addVideo("skill", player3, [skill3, [true, [get.cardInfo(card3)]]]);
                        },
                        card2,
                        player2,
                        skill2
                      );
                    }
                  }
                }
                for (const card2 of mutation.removedNodes) {
                  if (cards.includes(card2) && !card2.hasGaintag(`${skill2}_tag`)) {
                    game.broadcastAll(
                      (card3, player3, skill3) => {
                        card3.classList.remove(skill3);
                        game.addVideo("skill", player3, [skill3, [false, [get.cardInfo(card3)]]]);
                      },
                      card2,
                      player2,
                      skill2
                    );
                  }
                }
              }
            }
          });
          const config = { childList: true };
          observer.observe(player2.node.handcards1, config);
          observer.observe(player2.node.handcards2, config);
          (_b = (_a = player2.node.handcards1).cardMod) != null ? _b : _a.cardMod = {};
          (_d = (_c = player2.node.handcards2).cardMod) != null ? _d : _c.cardMod = {};
          const cardMod = (card2) => {
            if (card2.classList.contains(skill2)) {
              return ["\u723B\u7591", "\u6B64\u724C\u5BF9\u4F60\u4E0D\u53EF\u89C1"];
            }
          };
          player2.node.handcards1.cardMod[skill2] = cardMod;
          player2.node.handcards2.cardMod[skill2] = cardMod;
          player2.node.handcards1.classList.add(skill2);
          player2.node.handcards2.classList.add(skill2);
          if (_status.gameDrawed) {
            const cards = (_e = player2._start_cards) != null ? _e : [];
            player2.getCards("h").forEach((card2) => {
              if (cards.includes(card2)) {
                game.broadcastAll(
                  (card3, player3, skill3) => {
                    card3.addGaintag(`${skill3}_tag`);
                    game.addVideo("addGaintag", player3, [[get.cardInfo(card3)], `${skill3}_tag`]);
                    card3.classList.add(skill3);
                    game.addVideo("skill", player3, [skill3, [true, [get.cardInfo(card3)]]]);
                  },
                  card2,
                  player2,
                  skill2
                );
              }
            });
          }
          const { card, blank, ...others } = ui.create.buttonPresets;
          ui.create.buttonPresets = {
            ...others,
            card(item, ...args) {
              if (item.classList.contains(skill2) && args[args.length - 1] !== skill2) {
                return blank(item, ...args, skill2);
              }
              return card(item, ...args);
            },
            blank(item, ...args) {
              if (item.classList.contains(skill2) && args[args.length - 1] !== skill2) {
                return card(item, ...args, skill2);
              }
              return blank(item, ...args);
            }
          };
        },
        player,
        skill
      );
    },
    onremove(player, skill) {
      player.removeGaintag(`${skill}_tag`);
      game.broadcastAll(
        (player2, skill2) => {
          player2.node.handcards1.classList.remove(skill2);
          player2.node.handcards2.classList.remove(skill2);
          delete player2.node.handcards1.cardMod[skill2];
          delete player2.node.handcards2.cardMod[skill2];
          player2.getCards("h").forEach((card) => {
            if (card.classList.contains(skill2)) {
              card.classList.remove(skill2);
              game.addVideo("skill", player2, [skill2, [false, [get.cardInfo(card)]]]);
            }
          });
        },
        player,
        skill
      );
    },
    video(player, info) {
      for (const cardid of info[1]) {
        for (const card of player.getCards("h")) {
          if (card.cardid === cardid[4]) {
            card.classList[info[0] ? "add" : "remove"]("yao_yaoyi");
          }
        }
      }
    },
    enable: "chooseToUse",
    filter(event, player) {
      return get.inpileVCardList((info) => lib.skill.yao_yaoyi.hiddenCard(player, info[2])).some((info) => {
        const card = { name: info[2], nature: info[3] };
        return player.hasCard((cardx) => cardx.classList.contains("yao_yaoyi") && event.filterCard({ ...card, cards: [cardx] }, player, event), "h");
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => lib.skill.yao_yaoyi.hiddenCard(player, info[2])).filter((info) => {
          const card = { name: info[2], nature: info[3] };
          return player.hasCard((cardx) => cardx.classList.contains("yao_yaoyi") && event.filterCard({ ...card, cards: [cardx] }, player, event), "h");
        });
        return ui.create.dialog("\u723B\u7591", [list, "vcard"]);
      },
      filter(button, player) {
        const event = get.event().getParent(), info = button.link, card = { name: info[2], nature: info[3] };
        return player.hasCard((cardx) => cardx.classList.contains("yao_yaoyi") && event.filterCard({ ...card, cards: [cardx] }, player, event), "h");
      },
      check(button) {
        const event = get.event().getParent();
        if (event.type !== "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
      },
      prompt(links) {
        const event = get.event().getParent();
        return "\u5C06\u4E00\u5F20\u80CC\u7F6E\u724C\u5F53\u4F5C" + (get.translation(links[0][3]) || "") + "\u3010" + get.translation(links[0][2]) + "\u3011" + (event.name === "chooseToRespond" ? "\u6253\u51FA" : "\u4F7F\u7528");
      },
      backup(links, player) {
        return {
          audio: "yao_yaoyi",
          filterCard(card) {
            return get.itemtype(card) == "card" && card.classList.contains("yao_yaoyi");
          },
          popname: true,
          check(card) {
            return 1 + Math.random();
          },
          position: "hse",
          viewAs: { name: links[0][2], nature: links[0][3] },
          async precontent(event, trigger, player2) {
            var _a;
            player2.addTempSkill("yao_yaoyi_used");
            player2.markAuto("yao_yaoyi_used", [(_a = event.result.card) == null ? void 0 : _a.name]);
          }
        };
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name) || player.getStorage("yao_yaoyi_used").includes(name)) {
        return false;
      }
      return ["basic", "trick"].includes(get.type(name)) && player.hasCard((card) => _status.connectMode || card.classList.contains("yao_yaoyi"), "h");
    },
    locked: false,
    mod: {
      cardEnabled(card, player) {
        var _a;
        if (!card || get.is.convertedCard(card)) {
          return;
        }
        if ((_a = card == null ? void 0 : card.cards) == null ? void 0 : _a.some((cardx) => cardx.classList.contains("yao_yaoyi"))) {
          return false;
        }
      },
      cardRespondable(card, player) {
        return get.info("yao_yaoyi").mod.cardEnabled.apply(this, arguments);
      },
      cardSavable(card, player) {
        return get.info("yao_yaoyi").mod.cardEnabled.apply(this, arguments);
      }
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.hasCard((card) => _status.connectMode || card.classList.contains("yao_yaoyi"), "h")) {
          return false;
        }
      },
      order(item, player) {
        if (player && _status.event.type == "phase") {
          const list = get.inpileVCardList((info) => lib.skill.yao_yaoyi.hiddenCard(player, info[2]));
          let max = 0;
          list.forEach((info) => {
            const card = { name: info[2], nature: info[3] };
            if (player.getUseValue(card) > 0) {
              const temp = get.order(card);
              if (temp > max) {
                max = temp;
              }
            }
          });
          if (max > 0) {
            max += 1;
          }
          return max;
        }
        return 1;
      },
      result: {
        player(player) {
          return get.event().dying ? get.attitude(player, get.event().dying) : 1;
        }
      }
    },
    subSkill: {
      backup: {},
      tag: {},
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  yao_chenwei: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      if (!player.hasHistory("lose", (evt) => {
        if (evt.getParent() !== event) {
          return false;
        }
        return Object.values(evt.gaintag_map).flat().includes("yao_yaoyi_tag");
      })) {
        return false;
      }
      if (!player.storage.yao_chenwei) {
        return player.countCards("h") > 0;
      }
      return game.hasPlayer((target) => target !== player && target.countGainableCards(player, "he"));
    },
    async cost(event, trigger, player) {
      const next = player.chooseTarget(get.prompt(event.skill));
      if (player.storage[event.skill]) {
        next.prompt2 = "\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u5E76\u5C06\u6B64\u724C\u80CC\u7F6E";
        next.filterTarget = function(card, player2, target) {
          return target !== player2 && target.countGainableCards(player2, "he");
        };
        next.ai = function(target) {
          const player2 = get.player();
          return get.effect(target, { name: "shunshou_copy2" }, player2, player2);
        };
      } else {
        next.prompt2 = "\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F60\u7684\u4E00\u5F20\u624B\u724C\u7FFB\u9762";
        next.ai = function(target) {
          const player2 = get.player();
          return 1 + Math.sign(get.attitude(player2, target)) + Math.random();
        };
      }
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const storage = player.storage[event.name], target = event.targets[0];
      player.changeZhuanhuanji(event.name);
      if (storage) {
        const result = await player.gainPlayerCard(target, "he", true).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.some((i) => get.position(i) === "h" && get.owner(i) === player && !i.classList.contains("yao_yaoyi")))) {
          game.broadcastAll(
            (cards) => {
              for (const card of cards) {
                card.classList.add("yao_yaoyi");
                card.addGaintag("yao_yaoyi_tag");
              }
            },
            result.cards.filter((i) => get.position(i) === "h" && get.owner(i) === player && !i.classList.contains("yao_yaoyi"))
          );
        }
      } else {
        const result = await target.choosePlayerCard(player, "h", true).set("prompt2", `\u5C06${get.translation(player)}\u7684\u4E00\u5F20\u624B\u724C\u7FFB\u9762`).forResult();
        if ((result == null ? void 0 : result.bool) && ((_b = result.cards) == null ? void 0 : _b.some((i) => get.position(i) === "h" && get.owner(i) === player))) {
          game.broadcastAll(
            (cards) => {
              for (const card of cards) {
                if (card.hasGaintag("yao_yaoyi_tag")) {
                  card.removeGaintag("yao_yaoyi_tag");
                  game.addVideo("removeGaintag", player, ["yao_yaoyi_tag", [get.cardInfo(card)]]);
                  card.classList.remove("yao_yaoyi");
                  game.addVideo("skill", player, ["yao_yaoyi", [false, [get.cardInfo(card)]]]);
                } else {
                  card.addGaintag("yao_yaoyi_tag");
                  game.addVideo("addGaintag", player, [[get.cardsInfo(card)], "yao_yaoyi_tag"]);
                  card.classList.add("yao_yaoyi");
                  game.addVideo("skill", player, ["yao_yaoyi", [true, [get.cardInfo(card)]]]);
                }
              }
            },
            result.cards.filter((i) => get.position(i) === "h" && get.owner(i) === player)
          );
        }
      }
    },
    zhuanhuanji: true,
    marktext: "\u262F",
    mark: true,
    intro: {
      content(storage) {
        return `\u5F53\u4F60\u4F7F\u7528\u80CC\u7F6E\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5${["\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u5E76\u5C06\u6B64\u724C\u80CC\u7F6E", "\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F60\u7684\u4E00\u5F20\u624B\u724C\u7FFB\u9762"][1 - storage]}`;
      }
    },
    ai: {
      combo: "yao_yaoyi"
    }
  },
  //魏武帝
  junkguixin: {
    audio: "guixin",
    forbid: ["guozhan"],
    init() {
      if (!_status.junkguixin) {
        _status.junkguixin = [];
        if (!_status.characterlist) {
          game.initCharacterList();
        }
        for (const name of _status.characterlist) {
          _status.junkguixin.addArray(
            get.character(name, 3).filter((skill) => {
              const info = get.info(skill);
              return info && info.zhuSkill && (!info.ai || !info.ai.combo);
            })
          );
        }
      }
    },
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      return !_status.junkguixin.some((skill) => !player.hasSkill(skill, null, false, false)) || game.hasPlayer((current) => current != player);
    },
    direct: true,
    async content(event, trigger, player) {
      const controls = ["\u83B7\u5F97\u6280\u80FD", "\u4FEE\u6539\u52BF\u529B"];
      if (!_status.junkguixin.some((skill) => !player.hasSkill(skill, null, false, false))) {
        controls.shift();
      }
      if (!game.hasPlayer((current) => current != player)) {
        controls.shift();
      }
      if (!controls.length) {
        return;
      }
      controls.push("cancel2");
      const result = await player.chooseControl({
        controls,
        prompt: get.prompt2(event.name),
        ai() {
          return _status.event.controls.length === 3 ? "\u83B7\u5F97\u6280\u80FD" : "cancel2";
        }
      }).forResult();
      if ((result == null ? void 0 : result.control) === "cancel2") {
        return;
      }
      const control = result.control;
      if (control === "\u83B7\u5F97\u6280\u80FD") {
        const skills2 = _status.junkguixin.filter((skill) => !player.hasSkill(skill, null, false, false));
        if (skills2.length) {
          const list = skills2.map((skill) => [
            skill,
            '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">' + (() => {
              var _a;
              let str = get.translation(skill);
              if (!((_a = lib.skill[skill]) == null ? void 0 : _a.nobracket)) {
                str = "\u3010" + str + "\u3011";
              }
              return str;
            })() + "</div><div>" + lib.translate[skill + "_info"] + "</div></div>"
          ]);
          const result2 = await player.chooseButton({
            createDialog: ["\u5F52\u5FC3\uFF1A\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u4E3B\u516C\u6280", [list, "textbutton"]],
            forced: true,
            ai() {
              return 1 + Math.random();
            }
          }).forResult();
          if (result2 == null ? void 0 : result2.bool) {
            player.logSkill(event.name);
            await player.addSkill(result2.links);
          }
        }
      } else if (control === "\u4FEE\u6539\u52BF\u529B" && game.hasPlayer((current) => current != player)) {
        const result2 = await player.chooseTarget({
          prompt: "\u8BF7\u9009\u62E9\u3010\u5F52\u5FC3\u3011\u7684\u76EE\u6807",
          prompt2: "\u66F4\u6539\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u52BF\u529B",
          filterTarget: lib.filter.notMe,
          forced: true,
          ai() {
            return 1 + Math.random();
          }
        }).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          const target = result2.targets[0];
          player.logSkill(event.name, target);
          const groups = lib.group.filter((group) => group !== "shen" && group !== target.group);
          if (groups.length) {
            const result3 = await player.chooseControl({
              prompt: `\u8BF7\u9009\u62E9${get.translation(target)}\u8981\u53D8\u66F4\u7684\u52BF\u529B`,
              controls: groups,
              ai() {
                return get.event().controls.randomGet();
              }
            }).forResult();
            if (result3 == null ? void 0 : result3.control) {
              player.popup(get.translation(result3.control + "2"));
              await target.changeGroup(result3.control);
            }
          }
        }
      }
    }
  },
  oldqinqing: {
    audio: "qinqing",
    mode: ["identity", "versus"],
    available(mode) {
      if (mode == "versus" && _status.mode != "four") {
        return false;
      }
      if (mode == "identity" && _status.mode == "purple") {
        return false;
      }
      return true;
    },
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      var zhu = get.zhu(player);
      if (!zhu || !zhu.isZhu) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return current != zhu && current != player && current.inRange(zhu);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("dcqinqing"),
        filterTarget(card, player2, target) {
          const zhu = get.zhu(player2);
          return target !== player2 && target.inRange(zhu);
        },
        ai(target) {
          const zhu = get.zhu(player);
          const he = target.countCards("he");
          if (get.attitude(_status.event.player, target) > 0) {
            if (target.countCards("h") > zhu.countCards("h") + 1) {
              return 0.1;
            }
          } else {
            if (he > zhu.countCards("h") + 1) {
              return 2;
            }
            if (he > 0) {
              return 1;
            }
          }
          return 0;
        }
      }).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (target.countDiscardableCards(player, "he")) {
        await player.discardPlayerCard({
          target,
          position: "he",
          forced: true
        });
      }
      await target.draw();
      const zhu = get.zhu(player);
      if (zhu && zhu.isIn()) {
        if (target.countCards("h") > zhu.countCards("h")) {
          await player.draw();
        }
      }
    }
  },
  oldhuisheng: {
    audio: "huisheng",
    trigger: { player: "damageBegin4" },
    direct: true,
    filter(event, player) {
      if (!player.countCards("he")) {
        return false;
      }
      if (!event.source || event.source == player || !event.source.isIn()) {
        return false;
      }
      if (player.storage.oldhuisheng && player.storage.oldhuisheng.includes(event.source)) {
        return false;
      }
      return true;
    },
    init(player) {
      if (player.storage.oldhuisheng) {
        player.storage.oldhuisheng = [];
      }
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      if (!player.storage.oldhuisheng) {
        player.storage.oldhuisheng = [];
      }
      player.storage.oldhuisheng.push(trigger.source);
      const att = get.attitude(player, trigger.source) > 0;
      let goon = false;
      if (player.hp === 1) {
        goon = true;
      } else {
        const he = player.getCards("he");
        let num2 = 0;
        for (const card of he) {
          if (get.value(card) < 8) {
            num2++;
            if (num2 >= 2) {
              goon = true;
              break;
            }
          }
        }
      }
      const result = await player.chooseCard({
        prompt: get.prompt2("oldhuisheng", trigger.source),
        position: "he",
        selectCard: [1, player.countCards("he")],
        ai(card) {
          if (_status.event.att) {
            return 10 - get.value(card);
          }
          if (_status.event.goon) {
            return 8 - get.value(card);
          }
          if (!ui.selected.cards.length) {
            return 7 - get.value(card);
          }
          return 0;
        }
      }).set("goon", goon).set("att", att).forResult();
      if (!result.bool) {
        return;
      }
      player.logSkill("oldhuisheng", trigger.source);
      await game.delay();
      const num = (_b = (_a = result.cards) == null ? void 0 : _a.length) != null ? _b : 0;
      const sourceGoon = num > 2 || get.attitude(trigger.source, player) >= 0;
      let forced = false;
      let str = "\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C\u5E76\u9632\u6B62\u4F24\u5BB3";
      if (trigger.source.countCards("he") < num) {
        forced = true;
      } else {
        str += "\uFF0C\u6216\u53D6\u6D88\u5E76\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C";
      }
      const result2 = await trigger.source.chooseButton({
        forced,
        createDialog: [str, result.cards],
        ai(button) {
          if (_status.event.goon) {
            return get.value(button.link);
          }
          return get.value(button.link) - 8;
        }
      }).set("goon", sourceGoon).forResult();
      if (result2.bool) {
        const card = (_c = result2.links) == null ? void 0 : _c[0];
        await trigger.source.gain({
          cards: [card],
          source: player,
          animate: "giveAuto",
          bySelf: true
        });
        trigger.cancel();
      } else {
        await trigger.source.chooseToDiscard({
          selectCard: num,
          position: "he",
          forced: true
        });
      }
    }
  },
  oldzishou: {
    audio: "zishou",
    audioname: ["re_liubiao"],
    trigger: { player: "phaseDrawBegin2" },
    check(event, player) {
      return player.countCards("h") <= 2 && player.getDamagedHp() >= 2 || player.skipList.includes("phaseUse");
    },
    filter(event, player) {
      return !event.numFixed && player.isDamaged();
    },
    async content(event, trigger, player) {
      trigger.num += player.getDamagedHp();
      player.skip("phaseUse");
    },
    ai: {
      threaten: 1.5
    }
  },
  oldgongji: {
    audio: "gongji",
    enable: ["chooseToUse", "chooseToRespond"],
    locked: false,
    filterCard: { type: "equip" },
    position: "hes",
    viewAs: {
      name: "sha",
      storage: { oldgongji: true }
    },
    viewAsFilter(player) {
      if (!player.countCards("hes", { type: "equip" })) {
        return false;
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA",
    check(card) {
      var val = get.value(card);
      if (_status.event.name == "chooseToRespond") {
        return 1 / Math.max(0.1, val);
      }
      return 5 - val;
    },
    mod: {
      targetInRange(card) {
        if (card.storage && card.storage.oldgongji) {
          return true;
        }
      }
    },
    ai: {
      respondSha: true,
      skillTagFilter(player) {
        if (!player.countCards("hes", { type: "equip" })) {
          return false;
        }
      }
    }
  },
  oldjiefan: {
    audio: "jiefan",
    trigger: { player: "chooseToUseBegin" },
    filter(event, player) {
      return event.type == "dying" && _status.currentPhase !== player;
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const list = [event.name, trigger.dying];
      await player.chooseToUse({
        filterCard(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        prompt: get.prompt2(...list)
      }).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target) {
        if (target != _status.currentPhase && !ui.selected.targets.includes(_status.currentPhase)) {
          return false;
        }
        return lib.filter.filterTarget.apply(this, arguments);
      }).set("logSkill", list).set("oncard", function() {
        _status.event.player.addTempSkill("oldjiefan_recover");
      }).set("custom", {
        add: {},
        replace: {
          window: () => {
            ui.click.cancel();
          }
        }
      });
    },
    ai: {
      save: true,
      order: 3,
      result: { player: 1 }
    },
    subSkill: {
      recover: {
        // audio:'jiefan',
        trigger: { source: "damageBegin2" },
        filter(event, player) {
          return event.getParent(4).name == "oldjiefan";
        },
        forced: true,
        popup: false,
        charlotte: true,
        async content(event, trigger, player) {
          trigger.cancel();
          const evt = event.getParent("_save");
          const card = { name: "tao", isCard: true };
          if (evt && evt.dying && player.canUse(card, evt.dying)) {
            await player.useCard({
              card: get.autoViewAs(card),
              targets: [evt.dying],
              skill: "oldjiefan_recover"
            });
          }
        }
      }
    }
  },
  oldmingjian: {
    audio: "mingjian",
    trigger: { player: "phaseUseBefore" },
    filter(event, player) {
      return player.countCards("h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u5E76\u5C06\u6240\u6709\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u7ED3\u675F\u6B64\u56DE\u5408\uFF0C\u7136\u540E\u5176\u4E8E\u6B64\u56DE\u5408\u540E\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u51FA\u724C\u9636\u6BB5", lib.filter.notMe).set("ai", (target) => {
        var player2 = _status.event.player, att = get.attitude(player2, target);
        if (target.hasSkillTag("nogain")) {
          return 0.01 * att;
        }
        if (player2.countCards("h") == player2.countCards("h", "du")) {
          return -att;
        }
        if (target.hasJudge("lebu")) {
          att *= 1.25;
        }
        if (get.attitude(player2, target) > 3) {
          var basis = get.threaten(target) * att;
          if (player2 == get.zhu(player2) && player2.hp <= 2 && player2.countCards("h", "shan") && !game.hasPlayer(function(current) {
            return get.attitude(current, player2) > 3 && current.countCards("h", "tao") > 0;
          })) {
            return 0;
          }
          if (target.countCards("h") + player2.countCards("h") > target.hp + 2) {
            return basis * 0.8;
          }
          return basis;
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.give(player.getCards("h"), target);
      trigger.cancel();
      const evt = trigger.getParent("phase", true);
      if (evt) {
        game.log(player, "\u7ED3\u675F\u4E86\u56DE\u5408");
        evt.num = evt.phaseList.length;
        evt.goto(11);
      }
      const next = target.insertPhase();
      next._noTurnOver = true;
      next.phaseList = ["phaseUse"];
    },
    async phase(event, trigger, player) {
      await player.phaseUse();
      game.broadcastAll(function() {
        if (ui.tempnowuxie) {
          ui.tempnowuxie.close();
          delete ui.tempnowuxie;
        }
      });
    }
  },
  oldshenxian: {
    audio: "shenxian",
    inherit: "shenxian"
  },
  old_guhuo: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      return lib.inpile.includes(name) && player.countCards("hs") > 0;
    },
    filter(event, player) {
      if (!player.countCards("hs")) {
        return false;
      }
      for (const i of lib.inpile) {
        const type = get.type(i);
        if ((type == "basic" || type == "trick") && event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
          return true;
        }
        if (i == "sha") {
          for (const j of lib.inpile_nature) {
            if (event.filterCard(get.autoViewAs({ name: i, nature: j }, "unsure"), player, event)) {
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
        for (const i of lib.inpile) {
          if (event.type != "phase") {
            if (!event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
              continue;
            }
          }
          const type = get.type(i);
          if (type == "basic" || type == "trick") {
            list.push([type, "", i]);
          }
          if (i == "sha") {
            for (const j of lib.inpile_nature) {
              if (event.type != "phase") {
                if (!event.filterCard(get.autoViewAs({ name: i, nature: j }, "unsure"), player, event)) {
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
          return current != player && current.hp != 0 && (get.realAttitude || get.attitude)(current, player) < 0;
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
              return current != player2 && current.hp != 0 && (get.realAttitude || get.attitude)(current, player2) < 0;
            });
            const cardx = lib.skill.old_guhuo_backup.viewAs;
            if (enemyNum) {
              if (card.name == cardx.name && (card.name != "sha" || get.is.sameNature(card, cardx))) {
                return 2 + Math.random() * 3;
              } else if (lib.skill.old_guhuo_backup.aiUse < 0.5 && !player2.isDying()) {
                return 0;
              }
            }
            return 6 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            player2.logSkill("old_guhuo");
            player2.addTempSkill("old_guhuo_guess");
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
        if (!player.countCards("hs")) {
          return false;
        }
      },
      threaten: 1.2,
      order: 8.1,
      result: {
        player: 1
      }
    },
    subSkill: {
      guess: {
        trigger: {
          player: ["useCardBefore", "respondBefore"]
        },
        forced: true,
        silent: true,
        popup: false,
        firstDo: true,
        charlotte: true,
        filter(event, player) {
          return event.skill && event.skill.indexOf("old_guhuo_") == 0;
        },
        async content(event, trigger, player) {
          event.fake = false;
          event.betrayer = [];
          const [card] = trigger.cards;
          if (card.name != trigger.card.name || card.name == "sha" && !get.is.sameNature(trigger.card, card)) {
            event.fake = true;
          }
          player.popup(trigger.card.name, "metal");
          const next = player.lose(card, ui.ordering);
          next.relatedEvent = trigger;
          await next;
          trigger.throw = false;
          trigger.skill = "old_guhuo_backup";
          game.log(player, "\u58F0\u660E", trigger.targets && trigger.targets.length ? "\u5BF9" : "", trigger.targets || "", trigger.name == "useCard" ? "\u4F7F\u7528" : "\u6253\u51FA", trigger.card);
          event.prompt = get.translation(player) + "\u58F0\u660E" + (trigger.targets && trigger.targets.length ? "\u5BF9" + get.translation(trigger.targets) : "") + (trigger.name == "useCard" ? "\u4F7F\u7528" : "\u6253\u51FA") + (get.translation(trigger.card.nature) || "") + get.translation(trigger.card.name) + "\uFF0C\u662F\u5426\u8D28\u7591\uFF1F";
          event.targets = game.filterPlayer(function(current) {
            return current != player && current.hp != 0;
          }).sortBySeat(_status.currentPhase);
          game.broadcastAll(
            function(card2, player2) {
              _status.old_guhuoNode = card2.copy("thrown");
              if (lib.config.cardback_style != "default") {
                _status.old_guhuoNode.style.transitionProperty = "none";
                ui.refresh(_status.old_guhuoNode);
                _status.old_guhuoNode.classList.add("infohidden");
                ui.refresh(_status.old_guhuoNode);
                _status.old_guhuoNode.style.transitionProperty = "";
              } else {
                _status.old_guhuoNode.classList.add("infohidden");
              }
              _status.old_guhuoNode.style.transform = "perspective(600px) rotateY(180deg) translateX(0)";
              player2.$throwordered2(_status.old_guhuoNode);
            },
            trigger.cards[0],
            player
          );
          event.onEnd01 = function() {
            _status.old_guhuoNode.removeEventListener("webkitTransitionEnd", _status.event.onEnd01);
            setTimeout(function() {
              _status.old_guhuoNode.style.transition = "all ease-in 0.3s";
              _status.old_guhuoNode.style.transform = "perspective(600px) rotateY(270deg)";
              const onEnd = function() {
                _status.old_guhuoNode.classList.remove("infohidden");
                _status.old_guhuoNode.style.transition = "all 0s";
                ui.refresh(_status.old_guhuoNode);
                _status.old_guhuoNode.style.transform = "perspective(600px) rotateY(-90deg)";
                ui.refresh(_status.old_guhuoNode);
                _status.old_guhuoNode.style.transition = "";
                ui.refresh(_status.old_guhuoNode);
                _status.old_guhuoNode.style.transform = "";
                _status.old_guhuoNode.removeEventListener("webkitTransitionEnd", onEnd);
              };
              _status.old_guhuoNode.listenTransition(onEnd);
            }, 300);
          };
          for (const target of event.targets) {
            const { links } = await target.chooseButton([event.prompt, [["reguhuo_ally", "reguhuo_betray"], "vcard"]], true).set("ai", function(button) {
              const player2 = _status.event.player;
              const evt = _status.event.getParent("old_guhuo_guess"), evtx = evt.getTrigger();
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
              event.betrayer.add(target);
            } else {
              game.log(target, "#g\u4E0D\u8D28\u7591");
              target.popup("\u4E0D\u8D28\u7591", "wood");
            }
          }
          await game.delayx();
          game.broadcastAll(function(onEnd) {
            _status.event.onEnd01 = onEnd;
            if (_status.old_guhuoNode) {
              _status.old_guhuoNode.listenTransition(onEnd, 300);
            }
          }, event.onEnd01);
          await game.delay(2);
          if (!event.betrayer.length) {
            return;
          }
          if (event.fake) {
            event.betrayer.forEach((target) => target.popup("\u8D28\u7591\u6B63\u786E", "wood"));
            await game.asyncDraw(event.betrayer);
            game.log(player, "\u58F0\u660E\u7684", trigger.card, "\u4F5C\u5E9F\u4E86");
            trigger.cancel();
            trigger.getParent().goto(0);
            trigger.line = false;
            event.clearUI = true;
          } else {
            event.betrayer.forEach((target) => target.popup("\u8D28\u7591\u9519\u8BEF", "fire"));
            for (let target of event.betrayer) {
              await target.loseHp();
            }
            if (get.suit(card) != "heart") {
              game.log(player, "\u58F0\u660E\u7684", trigger.card, "\u4F5C\u5E9F\u4E86");
              trigger.cancel();
              trigger.getParent().goto(0);
              trigger.line = false;
              event.clearUI = true;
            }
          }
          await game.delay(2);
          if (event.clearUI) {
            game.broadcastAll(() => ui.clear());
          }
        }
      },
      cheated: {
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        charlotte: true,
        forced: true,
        silent: true,
        popup: false,
        firstDo: true,
        onremove: true,
        filter(event, player) {
          if (event.getParent().name == "draw") {
            return true;
          }
          var cards = event.getg(player);
          if (!cards.length) {
            return false;
          }
          return game.hasPlayer((current) => {
            if (current == player) {
              return false;
            }
            var evt = event.getl(current);
            if (evt && evt.cards && evt.cards.length) {
              return true;
            }
            return false;
          });
        },
        async content(event, trigger, player) {
          player.removeSkill("old_guhuo_cheated");
        }
      }
    }
  },
  old_zuilun: {
    audio: "xinfu_zuilun",
    subSkill: {
      e: {},
      h: {}
    },
    enable: "phaseUse",
    usable: 2,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      var pos = "he";
      if (player.hasSkill("old_zuilun_h")) {
        pos = "e";
      }
      if (player.hasSkill("old_zuilun_e")) {
        pos = "h";
      }
      return target.countGainableCards(player, pos) > 0;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = (_b = event.target) != null ? _b : (_a = event.targets) == null ? void 0 : _a[0];
      if (!target) {
        return;
      }
      let pos = "he";
      if (player.hasSkill("old_zuilun_h")) {
        pos = "e";
      }
      if (player.hasSkill("old_zuilun_e")) {
        pos = "h";
      }
      const result = await player.gainPlayerCard({
        target,
        position: pos,
        forced: true
      }).forResult();
      if (result.bool && result.cards && result.cards.length) {
        await target.draw();
        const originalPos = result.cards[0].original;
        if (originalPos === "h" || originalPos === "e") {
          player.addTempSkill("old_zuilun_" + originalPos, "phaseUseAfter");
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target: -1
      }
    }
  },
  old_fuyin: {
    audio: "xinfu_fuyin",
    mod: {
      targetEnabled(card, player, target) {
        if ((card.name == "juedou" || card.name == "sha" || card.name == "huogong") && player != target && player.countCards("h") >= target.countCards("h") && target.hasEmptySlot(2)) {
          return false;
        }
      }
    }
  },
  old_jijun: {
    marktext: "\u65B9",
    audio: "xinfu_jijun",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      var cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    enable: "phaseUse",
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    check(card) {
      var player = _status.event.player;
      if (36 - player.getExpansions("old_jijun").length <= player.countCards("h")) {
        return 1;
      }
      return 5 - get.value(card);
    },
    discard: false,
    lose: false,
    async content(event, trigger, player) {
      const { cards } = event;
      await player.addToExpansion({
        cards,
        source: player,
        animate: "give",
        gaintag: ["old_jijun"]
      });
    },
    ai: {
      order: 1,
      result: {
        player: 1
      },
      combo: "old_fangtong"
    }
  },
  old_fangtong: {
    trigger: {
      player: "phaseJieshuBegin"
    },
    audio: "xinfu_fangtong",
    forced: true,
    skillAnimation: true,
    animationColor: "metal",
    filter(event, player) {
      return player.getExpansions("old_jijun").length > 35;
    },
    async content(event, trigger, player) {
      const winners = player.getFriends();
      game.over(player == game.me || winners.includes(game.me));
    },
    ai: {
      combo: "oldjijun"
    }
  },
  oldanxu: {
    enable: "phaseUse",
    usable: 1,
    multitarget: true,
    audio: 2,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      var num = target.countCards("h");
      if (ui.selected.targets.length) {
        return num < ui.selected.targets[0].countCards("h");
      }
      var players = game.filterPlayer();
      for (var i = 0; i < players.length; i++) {
        if (num > players[i].countCards("h")) {
          return true;
        }
      }
      return false;
    },
    selectTarget: 2,
    async content(event, trigger, player) {
      var _a;
      const { targets } = event;
      let result;
      let gainner;
      let giver;
      if (targets[0].countCards("h") < targets[1].countCards("h")) {
        gainner = targets[0];
        giver = targets[1];
      } else {
        gainner = targets[1];
        giver = targets[0];
      }
      result = await gainner.gainPlayerCard({
        target: giver,
        position: "h",
        visible: true,
        forced: true
      }).forResult();
      if (result.bool && ((_a = result.links) == null ? void 0 : _a.length) && get.suit(result.links[0]) !== "spade") {
        await player.draw();
      }
    },
    ai: {
      order: 10.5,
      threaten: 2,
      result: {
        target(player, target) {
          var num = target.countCards("h");
          var att = get.attitude(player, target);
          if (ui.selected.targets.length == 0) {
            if (att > 0) {
              return -1;
            }
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
              var num2 = players[i].countCards("h");
              var att2 = get.attitude(player, players[i]);
              if (att2 >= 0 && num2 < num) {
                return -1;
              }
            }
            return 0;
          } else {
            return 1;
          }
        },
        player: 0.1
      }
    }
  },
  oldfaen: {
    audio: "faen",
    trigger: { global: ["turnOverAfter", "linkAfter"] },
    filter(event, player) {
      if (event.name == "link") {
        return event.player.isLinked();
      }
      return true;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.draw();
    },
    ai: {
      expose: 0.2
    },
    global: "faen_global"
  },
  oldxuanfeng: {
    audio: "xuanfeng",
    trigger: {
      player: ["loseAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      var evt = event.getl(player);
      return evt && evt.es && evt.es.length > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("oldxuanfeng"),
        filterTarget(card, player2, target) {
          if (target == player2) {
            return false;
          }
          return get.distance(player2, target) <= 1 || player2.canUse("sha", target, false);
        },
        ai(target) {
          if (get.distance(player, target) <= 1) {
            return get.damageEffect(target, player, player) * 2;
          } else {
            return get.effect(target, { name: "sha" }, player, player);
          }
        }
      }).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const distance = get.distance(player, target);
      if (distance <= 1 && player.canUse("sha", target, false)) {
        const result = await player.chooseControl({
          controls: ["\u51FA\u6740", "\u9020\u6210\u4F24\u5BB3"],
          ai() {
            return "\u9020\u6210\u4F24\u5BB3";
          }
        }).forResult();
        if (result.control === "\u51FA\u6740") {
          await player.useCard({
            card: get.autoViewAs({ name: "sha", isCard: true }),
            targets: [target],
            addCount: false
          }).set("animate", false);
          await game.delay();
        } else {
          await target.damage();
        }
      } else if (distance <= 1) {
        await target.damage();
      } else {
        await player.useCard({
          card: get.autoViewAs({ name: "sha", isCard: true }),
          targets: [target],
          addCount: false
        }).set("animate", false);
        await game.delay();
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.type(card) == "equip") {
            return [1, 3];
          }
        }
      },
      reverseEquip: true,
      noe: true
    }
  }
};
var skill_default = skills;
export {
  skill_default as default
};
