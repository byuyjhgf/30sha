import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //甲虫
  lxbeini: {
    audio: "beini",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.players.length > 1;
    },
    filterTarget(card, player, target) {
      var _a;
      if (!((_a = ui.selected.targets) == null ? void 0 : _a.length)) {
        return target != player;
      }
      return true;
    },
    selectTarget: 2,
    targetprompt: ["\u4F7F\u7528\u724C", "\u76EE\u6807"],
    multiline: true,
    multitarget: true,
    complexTarget: true,
    async content(event, trigger, player) {
      const targets = event.targets;
      const result = await targets[0].chooseToUse({
        filterCard(card) {
          return lib.filter.filterCard.apply(this, arguments) && get.is.damageCard(card);
        },
        prompt: `\u5BF9${get.translation(targets[1])}\u4F7F\u7528\u4E00\u5F20\u4F24\u5BB3\u724C\u6216\u70B9\u201C\u53D6\u6D88\u201D\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u975E\u4F24\u5BB3\u724C`,
        targetRequired: true,
        complexSelect: true,
        complexTarget: true,
        filterTarget(card, player2, target) {
          const { targetx } = get.event();
          if (target != targetx && !ui.selected.targets.includes(targetx)) {
            return false;
          }
          return lib.filter.filterTarget.apply(this, arguments);
        }
      }).set("targetx", targets[1]).forResult();
      if (!(result == null ? void 0 : result.bool) && targets[0].hasGainableCards(player, "he", (card) => !get.is.damageCard(card))) {
        await targets[0].chooseToGive({
          forced: true,
          filterCard(card) {
            return !get.is.damageCard(card);
          },
          prompt: `\u6096\u9006\uFF1A\u8BF7\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u975E\u4F24\u5BB3\u724C`,
          position: "he",
          target: player
        });
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1,
        target(player, target) {
          var _a;
          if (!((_a = ui.selected.targets) == null ? void 0 : _a.length) || game.countPlayer((current) => get.attitude(player, current) < 0) > 1) {
            return -1;
          }
          return 0;
        }
      }
    }
  },
  lxdingfa: {
    audio: "dingfa",
    forced: true,
    locked: false,
    trigger: { player: "phaseDiscardEnd" },
    filter(event, player) {
      return get.discarded().some((card) => get.is.damageCard(card)) && game.hasPlayer((current) => current != player && current.hasCards("he"));
    },
    async content(event, trigger, player) {
      var _a;
      const result = await player.chooseTarget({
        prompt: "\u5B9A\u6CD5\uFF1A\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C",
        filterTarget(card, player2, target) {
          return player2 != target && target.hasCards("he");
        },
        forced: true,
        ai(target) {
          const player2 = get.player();
          return get.effect(target, { name: "guohe_copy", position: "he" }, player2, player2);
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
        const target = result.targets[0];
        player.line(target);
        if (target.hasCards("he")) {
          await player.discardPlayerCard({ target, forced: true, position: "he" });
        }
      }
    }
  },
  //成济
  lxkuangli: {
    audio: "mbkuangli",
    forced: true,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return get.is.damageCard(event.card) && player != event.target && (player.hasCards("he") || event.target.hasCards("he"));
    },
    logTarget: "target",
    async content(event, trigger, player) {
      var _a, _b, _c, _d;
      const target = event.targets[0];
      let result;
      const cards = [];
      if (player.hasDiscardableCards(player, "he")) {
        result = await player.chooseToDiscard({ forced: true, position: "he" }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          cards.addArray(result.cards);
        }
      }
      let num = player == _status.currentPhase ? 1 : 2;
      if (target.hasCards("he")) {
        result = await player.discardPlayerCard({ forced: true, target, position: "he", selectButton: num }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_b = result.links) == null ? void 0 : _b.length)) {
          cards.addArray(result.links);
        }
      }
      if (cards.length) {
        const types = cards.map((card) => get.type2(card));
        if (types.length == 1 || types[0] == types[1]) {
          (_d = (_c = trigger.getParent()).baseDamage) != null ? _d : _c.baseDamage = 1;
          trigger.getParent().baseDamage++;
        } else {
          await player.draw(2);
        }
      }
    }
  },
  lxxiongsi: {
    audio: "mbxiongsi",
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    enable: "phaseUse",
    manualConfirm: true,
    filter(event, player) {
      return player.getAllHistory("sourceDamage").reduce((a, b) => a + b.num, 0) >= 3 && player.hasDiscardableCards(player, "he");
    },
    filterCard: lib.filter.cardDiscardable,
    selectCard: -1,
    position: "h",
    filterTarget: lib.filter.notMe,
    selectTarget: -1,
    multiline: true,
    multitarget: true,
    lose: false,
    discard: false,
    delay: 0,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const { cards, targets } = event;
      await player.modedDiscard({ cards });
      await game.doAsyncInOrder(targets, async (target) => {
        await target.loseHp();
      });
    }
  },
  //李昭焦伯
  lxzuoyou: {
    audio: "mbzuoyou",
    enable: "phaseUse",
    usable: 1,
    zhuanhuanji: true,
    marktext: "\u262F",
    mark: true,
    intro: {
      content(storage, player) {
        if (!storage) {
          return `\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u4F24\u5BB3\uFF0C\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F971\u70B9\u62A4\u7532\u3002`;
        }
        return `\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5931\u53BB1\u70B9\u62A4\u7532\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002`;
      }
    },
    filter(event, player) {
      const storage = player.storage.lxzuoyou;
      return !storage || player.hujia > 0;
    },
    filterTarget(card, player, target) {
      const storage = player.storage.lxzuoyou;
      return storage || target.hujia < 5;
    },
    prompt(event, player) {
      const storage = player.storage.lxzuoyou;
      return get.info("lxzuoyou").intro.content(storage, player);
    },
    async content(event, trigger, player) {
      const target = event.target, storage = player.storage.lxzuoyou;
      player.changeZhuanhuanji(event.name);
      if (!storage) {
        await player.damage({ num: 1, nosource: true });
        await target.changeHujia(1, null, true);
      } else {
        await player.changeHujia(-1);
        await target.damage({ num: 1, source: player });
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          const storage = player.storage.lxzuoyou;
          if (!storage && player.hp <= 1) {
            return -1;
          }
          return 1;
        },
        target(player, target) {
          const storage = player.storage.lxzuoyou;
          if (!storage) {
            if (target == player && player.hujia < 1) {
              return 6;
            }
            if (target.hp === 1) {
              return 5;
            }
            return 2;
          } else {
            return get.sgnAttitude(player, target) * get.damageEffect(target, player, player);
          }
        }
      }
    }
  },
  lxshishou: {
    audio: "mbshishou",
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player.hasHistory("damage") || player.hasHistory("sourceDamage");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          return player2.group == target.group && target.hujia < 5;
        },
        ai(target) {
          return get.attitude(get.player(), target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.changeHujia(1, null, true);
    }
  },
  //文钦
  lxbeiming: {
    audio: "mbbeiming",
    enable: "phaseUse",
    usable: 1,
    manualConfirm: true,
    filter(event, player) {
      return Array.from(ui.discardPile.childNodes).some((card) => get.type(card) == "equip");
    },
    async content(event, trigger, player) {
      var _a;
      const cards = Array.from(ui.discardPile.childNodes).filter((card2) => get.type(card2) == "equip");
      const card = cards[cards.length - 1];
      let result;
      if (card) {
        player.addSkill("lxbeiming_use");
        await player.gain({ cards: [card], animate: "gain2" });
        player.addGaintag(card, "lxbeiming_use");
        result = await player.chooseTarget({
          prompt: `\u5B5B\u660E\uFF1A\u4F60\u53EF\u4EE5\u5C06${get.translation(card)}\u7F6E\u4E8E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u5185`,
          filterTarget(card2, player2, target) {
            const { cardx } = get.event();
            return target.canEquip(cardx, true) && target != player2;
          },
          ai(target) {
            return get.attitude(get.player(), target);
          }
        }).set("cardx", card).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          const target = result.targets[0];
          target.addSkill("lxbeiming_use");
          player.line(target);
          player.$give(card, target);
          await target.equip(card);
          game.broadcastAll((card2) => {
            card2.addGaintag("lxbeiming_use");
          }, card);
          result = await player.chooseBool({
            prompt: `\u5B5B\u660E\uFF1A\u4F60\u53EF\u518D\u4ECE\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u88C5\u5907\u724C`,
            ai: () => 1
          }).forResult();
          if (result == null ? void 0 : result.bool) {
            const cards2 = Array.from(ui.discardPile.childNodes).filter((card3) => get.type(card3) == "equip");
            const card2 = cards2[cards2.length - 1];
            if (card2) {
              await player.gain({ cards: [card2], animate: "gain2" });
              player.addGaintag(card2, "lxbeiming_use");
            } else {
              player.popup("\u676F\u5177");
            }
          }
        }
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1
      }
    },
    subSkill: {
      use: {
        charlotte: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        enable: "chooseToUse",
        mod: {
          targetInRange(card) {
            var _a;
            if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.lxbeiming_use) {
              return true;
            }
          }
        },
        filter(event, player) {
          return player.hasCards("he", (card) => {
            if (!card.hasGaintag("lxbeiming_use")) {
              return false;
            }
            return get.inpileVCardList((info) => {
              if (!["sha", "jiu"].includes(info[2]) || info[3]) {
                return false;
              }
              const cardx = get.autoViewAs({ name: info[2], storage: { lxbeiming_use: true } }, [card]);
              return event.filterCard(cardx, player, event);
            }).length;
          });
        },
        chooseButton: {
          dialog(event, player) {
            const list = get.inpileVCardList((info) => {
              if (!["sha", "jiu"].includes(info[2]) || info[3]) {
                return false;
              }
              return player.hasCards("he", (card) => {
                if (!card.hasGaintag("lxbeiming_use")) {
                  return false;
                }
                const cardx = get.autoViewAs({ name: info[2], storage: { lxbeiming_use: true } }, [card]);
                return event.filterCard(cardx, player, event);
              });
            });
            return ui.create.dialog("\u5B5B\u660E", [list, "vcard"]);
          },
          check(button) {
            if (_status.event.getParent().type != "phase") {
              return 1;
            }
            const player = get.player();
            return player.getUseValue({
              name: button.link[2]
            });
          },
          backup(links, player) {
            return {
              filterCard(card) {
                return card.hasGaintag("lxbeiming_use");
              },
              audio: "lxbeiming",
              popname: true,
              check(card) {
                return 10 - get.value(card);
              },
              position: "he",
              viewAs: {
                name: links[0][2],
                storage: { lxbeiming_use: true }
              }
            };
          },
          prompt(links, player) {
            return "\u5C06\u4E00\u5F20\u201C\u5B5B\u660E\u201D\u724C\u5F53\u505A" + get.translation(links[0][2]) + "\u4F7F\u7528";
          }
        },
        hiddenCard(player, name) {
          if (!lib.inpile.includes(name)) {
            return false;
          }
          return player.hasCards("he", (card) => card.hasGaintag("lxbeiming_use")) && ["jiu", "sha"].includes(name);
        },
        ai: {
          respondSha: true,
          unequip: true,
          skillTagFilter(player, tag, arg) {
            var _a, _b;
            if (tag == "unequip") {
              if (!((_b = (_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.lxbeiming_use)) {
                return false;
              }
              return true;
            }
            if (arg == "respond") {
              return false;
            }
            return lib.skill["lxbeiming_use"].hiddenCard(player, "sha");
          },
          order: 7,
          result: {
            player(player) {
              if (_status.event.dying) {
                return get.attitude(player, _status.event.dying);
              }
              return 1;
            }
          }
        }
      }
    }
  },
  lxchoumang: {
    audio: "mbchoumang",
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name == "sha" && event.isFirstTarget;
    },
    async cost(event, trigger, player) {
      const targets = trigger.targets, card = trigger.card;
      const controls = ["\u9009\u9879\u4E00"], choiceList = ["\u4EE4\u6B64\u3010\u6740\u3011\u4F24\u5BB3+1", "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6210\u4E3A\u6B64\u3010\u6740\u3011\u7684\u989D\u5916\u76EE\u6807", "\u6267\u884C\u4E0A\u8FF0\u5168\u90E8\u6548\u679C\u5E76\u5E9F\u9664\u4E00\u4E2A\u88C5\u5907\u680F"];
      if (game.hasPlayer((current) => !targets.includes(current) && player != current && player.canUse(card, current, true, false))) {
        controls.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">` + choiceList[1] + "</span>";
      }
      if (player.hasEnabledSlot()) {
        controls.push("\u80CC\u6C34\uFF01");
      } else {
        choiceList[2] = `<span style="opacity:0.5">` + choiceList[2] + "</span>";
      }
      controls.push("cancel2");
      const result = await player.chooseControl({
        controls,
        choiceList,
        prompt: "\u4EC7\u94D3\uFF1A\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879",
        ai() {
          const { player: player2, controls: controls2, card: card2, targets: targets2 } = get.event();
          if (game.hasPlayer((current) => !targets2.includes(current) && current != player2 && player2.canUse(card2, current, void 0, false) && get.attitude(player2, current) < 0)) {
            if (controls2.length >= 4 && controls2.includes("\u80CC\u6C34\uFF01")) {
              return "\u80CC\u6C34\uFF01";
            }
            if (controls2.includes("\u9009\u9879\u4E8C")) {
              return "\u9009\u9879\u4E8C";
            }
          }
          if (!targets2.some((target) => get.attitude(player2, target) > 0)) {
            return "\u9009\u9879\u4E00";
          }
          return "cancel2";
        }
      }).set("card", card).set("targets", targets).forResult();
      if (typeof (result == null ? void 0 : result.control) == "string" && result.control != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      const link = event.cost_data;
      const targets = trigger.targets, card = trigger.card;
      if (["\u80CC\u6C34\uFF01", "\u9009\u9879\u4E00"].includes(link)) {
        (_b = (_a = trigger.getParent()).baseDamage) != null ? _b : _a.baseDamage = 1;
        trigger.getParent().baseDamage++;
      }
      if (["\u80CC\u6C34\uFF01", "\u9009\u9879\u4E8C"].includes(link) && game.hasPlayer((current) => !targets.includes(current) && player != current && player.canUse(card, current, true, false))) {
        const result = await player.chooseTarget({
          prompt: `\u4EC7\u94D3\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6210\u4E3A${get.translation(card)}\u7684\u989D\u5916\u76EE\u6807`,
          forced: true,
          filterTarget(card2, player2, target) {
            const { targets: targets2, cardx } = get.event();
            return target != player2 && !targets2.includes(target) && player2.canUse(cardx, target, true, false);
          },
          ai(target) {
            const { player: player2, cardx } = get.event();
            return get.effect(target, cardx, player2, player2);
          }
        }).set("cardx", card).set("targets", targets).forResult();
        if ((result == null ? void 0 : result.bool) && ((_c = result.targets) == null ? void 0 : _c.length)) {
          const target = result.targets[0];
          player.line(target);
          trigger.targets.push(target);
        }
      }
      if (link == "\u80CC\u6C34\uFF01") {
        await player.chooseToDisable();
      }
    }
  },
  //毌丘俭
  lxcuizhen: {
    audio: "mbcuizhen",
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      return player.hasCards("he", (card) => get.type(card) == "equip");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard({
        prompt: get.prompt2(event.skill),
        filterCard(card) {
          return get.type(card) == "equip";
        },
        selectCard: [1, Infinity],
        position: "he",
        check(card) {
          return 6 - get.value(card);
        },
        chooseonly: true
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const { cards } = event;
      await player.modedDiscard({ cards });
      const num = cards.length, subtypes = cards.map((card) => get.subtype(card)).unique();
      if (!game.hasPlayer((current) => subtypes.concat(["equip1"]).some((subtype) => current.hasEnabledSlot(subtype)))) {
        return;
      }
      const result = await player.chooseButtonTarget({
        createDialog: [
          "\u6467\u9635\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
          [
            [
              ["one", `\u5E9F\u9664\u4E00\u540D\u89D2\u8272\u7684${get.translation(subtypes)}\u680F`],
              ["two", `\u5E9F\u9664\u81F3\u591A${get.cnNumber(num)}\u540D\u89D2\u8272\u7684\u6B66\u5668\u680F`]
            ],
            "textbutton"
          ]
        ],
        complexSelect: true,
        forced: true,
        filterTarget(card, player2, target) {
          var _a2, _b2;
          const link = (_b2 = (_a2 = ui.selected.buttons) == null ? void 0 : _a2[0]) == null ? void 0 : _b2.link;
          if (link == "one") {
            return get.event().subtypes.some((subtype) => target.hasEnabledSlot(subtype));
          }
          return target.hasEnabledSlot("equip1");
        },
        selectTarget() {
          var _a2, _b2;
          const link = (_b2 = (_a2 = ui.selected.buttons) == null ? void 0 : _a2[0]) == null ? void 0 : _b2.link;
          if (link == "one") {
            return 1;
          }
          return [1, get.event().num];
        },
        ai1(button) {
          return 1 + Math.random();
        },
        ai2(target) {
          return -get.attitude(get.player(), target);
        }
      }).set("subtypes", subtypes).set("num", num).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length) && ((_b = result.links) == null ? void 0 : _b.length)) {
        const targets = result.targets.sortBySeat(), link = result.links[0];
        player.line(targets);
        if (link == "one") {
          await targets[0].disableEquip(subtypes);
        } else {
          await game.doAsyncInOrder(targets, async (target) => {
            await target.disableEquip(["equip1"]);
          });
        }
      }
    },
    group: "lxcuizhen_draw",
    subSkill: {
      draw: {
        audio: "lxcuizhen",
        forced: true,
        locked: false,
        trigger: { player: "phaseDrawBegin2" },
        filter(event, player) {
          return !event.numFixed && game.hasPlayer((current) => current.hasDisabledSlot());
        },
        async content(event, trigger, player) {
          const num = Math.min(
            3,
            game.countPlayer((current) => current.hasDisabledSlot())
          );
          trigger.num += num;
        }
      }
    }
  },
  lxkuili: {
    audio: "mbkuili",
    forced: true,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      var _a;
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source.hasDisabledSlot();
    },
    logTarget: "source",
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.chooseToEnable();
    }
  },
  //司马伷
  lxbifeng: {
    audio: "mbbifeng",
    trigger: { target: "useCardToTarget" },
    filter(event, player) {
      return event.card.name == "sha" || get.type(event.card) == "trick";
    },
    check(event, player) {
      let cancel = get.effect(player, event.card, event.player, player), name = event.card.name;
      if (get.effect(player, { name: "losehp" }, player, player) - cancel > 0) {
        return true;
      }
      if (2 * get.effect(player, { name: "draw" }, player, player) - cancel <= 0) {
        return false;
      }
      const targets = event.targets.filter((current) => {
        return player !== current && get.effect(current, event.card, event.player, current) < 0;
      });
      if (name === "sha") {
        return targets.some((target) => {
          return target.mayHaveShan(player, "use");
        });
      }
      if (name === "juedou" || name === "nanman") {
        return targets.some((target) => {
          return target.mayHaveSha(player, "respond");
        });
      }
      if (name === "wanjian") {
        return targets.some((target) => {
          return target.mayHaveShan(player, "respond");
        });
      }
      if (name === "qizhengxiangsheng") {
        return targets.some((target) => {
          return target.mayHaveSha(player, "respond") || target.mayHaveShan(player, "respond");
        });
      }
      return false;
    },
    async content(event, trigger, player) {
      const bool = player.isTurnedOver();
      await player.turnOver();
      trigger.targets.remove(player);
      trigger.getParent().triggeredTargets2.remove(player);
      trigger.untrigger();
      if (bool && !player.isTurnedOver()) {
        await player.loseHp();
      }
    }
  },
  lxsuwang: {
    audio: "mbsuwang",
    trigger: { player: "turnOverEnd" },
    filter(event, player) {
      return player.countCards("h") != 4;
    },
    async content(event, trigger, player) {
      var _a, _b;
      if (player.countCards("h") < 4) {
        await player.drawTo(4);
      } else if (player.countCards("h") > 4) {
        await player.chooseToDiscard({ forced: true, position: "h", selectCard: player.countCards("h") - 4 });
      }
      if (!player.isTurnedOver() && player.hasCards("h")) {
        const num = Math.min(player.countCards("h"), game.players.length);
        const result = await player.chooseCardTarget({
          prompt: "\u5BBF\u671B\uFF1A\u5C06\u6240\u6709\u624B\u724C\u5206\u914D\u7ED9\u7B49\u91CF\u540D\u89D2\u8272\u5404\u4E00\u5F20",
          forced: true,
          selectCard: [1, num],
          selectTarget: [1, num],
          complexSelect: true,
          complexCard: true,
          complexTarget: true,
          position: "h",
          filterOk() {
            const { num: num2 } = get.event();
            return ui.selected.cards.length == ui.selected.targets.length && num2 == ui.selected.cards.length;
          },
          ai1(card) {
            return -get.value(card);
          },
          ai2(target) {
            const card = ui.selected.cards[ui.selected.cards.length - 1];
            if (get.value(card) <= 0) {
              return -get.attitude(get.player(), target);
            }
            return get.attitude(get.player(), target);
          },
          targetprompt() {
            const links = ui.selected.cards;
            return ["\u83B7\u5F97", get.translation(links[ui.selected.targets.length - 1])].join("<br>");
          }
        }).set("num", num).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length) && ((_b = result.cards) == null ? void 0 : _b.length)) {
          const cards = result.cards, targets = result.targets;
          const gain_list = targets.map((target, i) => [target, [cards[i]]]);
          await game.loseAsync({
            gain_list,
            player,
            cards,
            giver: player,
            animate: "give"
          }).setContent("gaincardMultiple");
        }
      }
    }
  },
  //司马孚
  lxpanxiang: {
    audio: "mbpanxiang",
    trigger: { global: ["damageBegin1", "damageBegin3"] },
    filter(event, player, name) {
      const target = name == "damageBegin1" ? event.source : event.player;
      if (!(target == null ? void 0 : target.isIn())) {
        return false;
      }
      return target.group == player.group && (!player.getStorage("lxpanxiang").includes("add") && target.hasCards("he") || !player.getStorage("lxpanxiang").includes("reduce") && player.hasDiscardableCards(player, "he"));
    },
    logTarget(event, player, name) {
      return name == "damageBegin1" ? event.source : event.player;
    },
    async cost(event, trigger, player) {
      const name = event.triggername;
      const target = name == "damageBegin1" ? trigger.source : trigger.player;
      const target2 = name != "damageBegin1" ? trigger.source : trigger.player;
      const controls = [], choiceList = [`\u4EE4${get.translation(target)}\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u6B64\u4F24\u5BB3+1`, "\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6B64\u4F24\u5BB3-1"];
      const pos = target == player ? "e" : "he";
      if (!player.getStorage("lxpanxiang").includes("add") && target.hasCards(pos)) {
        controls.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">` + choiceList[0] + "</span>";
      }
      if (!player.getStorage("lxpanxiang").includes("reduce") && player.hasDiscardableCards(player, "he")) {
        controls.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">` + choiceList[1] + "</span>";
      }
      if (!controls.length) {
        return;
      }
      controls.push("cancel2");
      const result = await player.chooseControl({
        controls,
        choiceList,
        prompt: "\u8E52\u8944\uFF1A\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879",
        ai() {
          const { player: player2, target: target3, controls: controls2, name: name2, target2: target22 } = get.event();
          if (name2 == "damageBegin1") {
            if (controls2.includes("\u9009\u9879\u4E00") && get.damageEffect(target22, target3, player2) > 0) {
              return "\u9009\u9879\u4E00";
            }
            if (controls2.includes("\u9009\u9879\u4E8C") && get.damageEffect(target22, target3, player2) < 0) {
              return "\u9009\u9879\u4E8C";
            }
          } else {
            if (controls2.includes("\u9009\u9879\u4E00") && get.damageEffect(target3, target22, player2) > 0) {
              return "\u9009\u9879\u4E00";
            }
            if (controls2.includes("\u9009\u9879\u4E8C") && get.damageEffect(target3, target22, player2) < 0) {
              return "\u9009\u9879\u4E8C";
            }
          }
          return "cancel2";
        }
      }).set("target", target).set("target2", target2).set("name", name).forResult();
      if (typeof (result == null ? void 0 : result.control) == "string" && result.control != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    async content(event, trigger, player) {
      const link = event.cost_data, target = event.targets[0];
      player.markAuto(event.name, [link == "\u9009\u9879\u4E00" ? "add" : "reduce"]);
      player.markAuto(event.name + "_targets", [target]);
      if (link == "\u9009\u9879\u4E00") {
        const pos = target == player ? "e" : "he";
        if (target.hasCards(pos)) {
          await target.chooseToGive({ target: player, forced: true, position: pos });
        }
        trigger.num++;
      } else {
        await player.chooseToDiscard({ forced: true, position: "he" });
        trigger.num--;
      }
      if (player.getStorage("lxpanxiang").length >= 2) {
        player.setStorage("lxpanxiang", [], true);
      }
    },
    intro: {
      content(storage, player) {
        const s = player.getStorage("lxpanxiang");
        if (!s.length) {
          return "\u5F53\u524D\u6CA1\u89E6\u53D1\u4EFB\u4F55\u9009\u9879";
        }
        let str = "";
        if (s.includes("add")) {
          str += "\u5F53\u524D\u89E6\u53D1\u4E86\u52A0\u4F24\u9009\u9879";
        } else {
          str += "\u5F53\u524D\u89E6\u53D1\u4E86\u51CF\u4F24\u9009\u9879";
        }
        return str;
      }
    },
    subSkill: {
      targets: {
        intro: { content: "$\u6210\u4E3A\u8FC7\u3010\u8E52\u8944\u3011\u7684\u76EE\u6807" }
      }
    }
  },
  lxchenjie: {
    audio: "mbchenjie",
    forced: true,
    trigger: { global: "die" },
    filter(event, player) {
      var _a;
      return player.getStorage("lxpanxiang_targets").includes(event.player) && ((_a = event.source) == null ? void 0 : _a.isIn());
    },
    logTarget(event, player) {
      return event.source;
    },
    async content(event, trigger, player) {
      const target = event.targets[0], cards = target.getCards("h");
      if (cards.length && target != player) {
        await player.gain({ cards, animate: "giveAuto", target });
      }
      player.addTempSkill(event.name + "_effect", "roundStart");
      player.markAuto(event.name + "_effect", [target]);
    },
    subSkill: {
      effect: {
        charlotte: true,
        intro: { content: "$\u672C\u8F6E\u4F7F\u7528\u724C\u4E0D\u80FD\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807" },
        mod: {
          targetEnabled(card, player, target) {
            if (target.getStorage("lxchenjie_effect").includes(player)) {
              return false;
            }
          }
        }
      }
    }
  },
  //神马超 孩子们这次我不是区了
  lxyuli: {
    audio: "yuli",
    forced: true,
    trigger: {
      source: "damageBegin1",
      player: "damageBegin4",
      global: "damageEnd"
    },
    logAudio(event, player, name) {
      switch (name) {
        case "damageBegin1":
          return ["yuli1.mp3", "yuli2.mp3"];
          break;
        case "damageEnd":
          return ["yuli3.mp3", "yuli4.mp3"];
          break;
        case "damageBegin4":
          return ["yuli5.mp3", "yuli6.mp3"];
          break;
      }
    },
    filter(event, player, name) {
      if (name == "damageBegin1") {
        return !event.hasNature("thunder");
      }
      return event.hasNature("thunder");
    },
    async content(event, trigger, player) {
      switch (event.triggername) {
        case "damageBegin1":
          game.setNature(trigger, "thunder");
          break;
        case "damageBegin4":
          trigger.cancel();
          break;
        case "damageEnd":
          await player.draw({ num: trigger.num });
          break;
      }
    },
    ai: {
      nothunder: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "thunderDamage")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  lxtingwei: {
    audio: "tingwei",
    logAudio: (event) => typeof event == "number" ? `tingwei${event}.mp3` : 2,
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      return event.card.name == "sha";
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addTempSkill(event.name + "_baiban", { player: "damageAfter" });
      target.when({ player: "damageBegin2" }).filter((evt) => evt.getParent(2) == event.getParent(4)).step(async (event2, trigger2, playerx) => {
        const cards = playerx.getCards("e");
        player.logSkill("lxtingwei", playerx, null, null, [get.rand(3, 4)]);
        if (cards.length) {
          await playerx.modedDiscard({ cards, discarder: player });
        }
        trigger2.num++;
      });
    },
    subSkill: {
      baiban: {
        charlotte: true,
        inherit: "baiban"
      }
    }
  },
  lxjimie: {
    audio: "jimie",
    trigger: { player: "phaseJieshuBegin" },
    skillAnimation: true,
    animationColor: "wood",
    filter(event, player) {
      return game.hasPlayer((current) => current.hasHistory("damage"));
    },
    async cost(event, trigger, player) {
      const next = player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          return target.hasHistory("damage");
        },
        ai(target) {
          const player2 = get.player();
          const list = [];
          game.countPlayer((current) => {
            const num = current.getHistory("damage").reduce((sum, evt) => sum + evt.num, 0);
            if (num > 0) {
              list.push([target, get.damageEffect(target, player2, player2) * num]);
            }
          });
          if (!list.length) {
            return false;
          }
          list.sort((a, b) => b[1] - a[1]);
          return target == list[0][0];
        }
      });
      next.set(
        "targetprompt2",
        next.targetprompt2.concat([
          (target) => {
            if (!target.isIn()) {
              return;
            }
            return `\u5BC2\u706D${target.getHistory("damage").reduce((sum, evt) => sum + evt.num, 0)}`;
          }
        ])
      );
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const num = target.getHistory("damage").reduce((sum, evt) => sum + evt.num, 0);
      await target.damage({ num, source: player });
      player.addSkill(event.name + "_use");
      player.markAuto(event.name + "_use", [target]);
    },
    subSkill: {
      use: {
        charlotte: true,
        intro: { content: "\u5BF9$\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236" },
        mod: {
          cardUsableTarget(card, player, target) {
            if (player.getStorage("lxjimie_use").includes(target)) {
              return Infinity;
            }
          }
        }
      }
    }
  },
  //曹髦
  lxqianlong: {
    audio: "mbqianlong",
    persevereSkill: true,
    forced: true,
    locked: false,
    keepSkill: true,
    derivation: ["lxjuejin", "lxwuhui"],
    trigger: {
      player: "enterGame",
      global: "phaseBefore"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      var _a;
      let num = game.hasPlayer((current) => {
        return current !== player && current.group === "wei" && player.hasZhuSkill("lxweitong", current);
      }) ? 8 : 5;
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      const alllist = _status.characterlist.slice();
      game.countPlayer2((current) => {
        alllist.removeArray([current.name, current.name1, current.name2]);
      });
      const characters = alllist.filter((name) => get.characterSurname(name).some((j) => j[0] == "\u66F9") && get.character(name, 1) == "wei").randomGets(num);
      const skills2 = characters.flatMap((name) => get.character(name).skills);
      if (!characters.length || !skills2.length) {
        player.popup("\u5B69\u5B50\u4F60\u90FD\u7981\u4E86\u4EC0\u4E48\u5C06");
        return;
      }
      const list = [];
      for (const skill of skills2) {
        list.push([skill, `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010` + get.translation(skill) + "\u3011</div><div>" + lib.translate[skill + "_info"] + "</div></div>"]);
      }
      num = Math.min(5, skills2.length);
      const result = skills2.length > num ? await player.chooseButton({
        createDialog: [`\u6F5C\u9F99\uFF1A\u83B7\u5F97\u5176\u4E2D\u4EFB\u610F${num}\u4E2A\u6280\u80FD`, [list, "textbutton"]],
        selectButton: num,
        forced: true,
        ai(button) {
          var _a2, _b;
          const skill = button.link;
          const info = get.info(skill);
          if (!info || ((_a2 = info.ai) == null ? void 0 : _a2.neg) || ((_b = info.ai) == null ? void 0 : _b.combo)) {
            return 0;
          }
          return 1 + Math.random();
        }
      }).forResult() : { bool: true, links: skills2 };
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const skills3 = result.links;
        player.markAuto(event.name, skills3);
        await player.addAdditionalSkills(event.name, skills3, true);
      }
    },
    intro: {
      content(storage, player) {
        let str = "";
        const skills2 = player.getStorage("lxqianlong");
        for (const skill of skills2) {
          str += `${get.poptip(skill)}`;
        }
        return str;
      }
    },
    group: ["lxqianlong_remove", "lxqianlong_juexing"],
    subSkill: {
      remove: {
        audio: "lxqianlong",
        trigger: { global: "roundEnd" },
        filter(event, player) {
          return player.getStorage("lxqianlong").containsSome(...player.getSkills(null, false, false));
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          var _a;
          const skills2 = player.getStorage("lxqianlong").filter((skill) => player.getSkills(null, false, false).includes(skill));
          const list = [];
          for (const skill of skills2) {
            list.push([skill, `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010` + get.translation(skill) + "\u3011</div><div>" + lib.translate[skill + "_info"] + "</div></div>"]);
          }
          if (skills2.length) {
            const result = skills2.length > 1 ? await player.chooseButton({
              createDialog: ["\u6F5C\u9F99\uFF1A\u8BF7\u5931\u53BB\u4E00\u4E2A\u6280\u80FD", [list, "textbutton"]],
              forced: true,
              ai(button) {
                return 1 + Math.random();
              }
            }).forResult() : { bool: true, links: skills2 };
            if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
              const skill = result.links[0];
              await player.removeSkills(skill);
              get.info("potyinhui").refreshSkill(player, skill);
            }
          }
        }
      },
      juexing2: { charlotte: true },
      juexing: {
        audio: "lxqianlong",
        forced: true,
        locked: false,
        skillAnimation: true,
        animationColor: "wood",
        trigger: {
          player: ["dying", "changeSkillsAfter"]
        },
        filter(event, player) {
          var _a;
          return event.name == "dying" && !player.hasSkill("lxqianlong_juexing2") || !player.getStorage("lxqianlong").some((skill) => player.hasSkill(skill, null, false, false)) && ((_a = event.removeSkill) == null ? void 0 : _a.length);
        },
        async content(event, trigger, player) {
          if (trigger.name == "dying") {
            player.addSkill(event.name + "2");
          }
          await player.recoverTo(player.maxHp);
          player.insertPhase();
          await player.addSkills(["lxjuejin", "lxwuhui"]);
        }
      }
    }
  },
  lxweitong: {
    audio: "mbweitong",
    persevereSkill: true,
    zhuSkill: true,
    trigger: {
      player: "lxqianlongBegin"
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
    },
    ai: {
      combo: "mbqianlong"
    }
  },
  lxjuejin: {
    audio: "mbjuejin",
    persevereSkill: true,
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    manualConfirm: true,
    enable: "phaseUse",
    filterTarget: true,
    selectTarget: -1,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.changeSkin({ characterName: "lx_caomao" }, "lx_caomao_shadow");
      const targets = event.targets.sortBySeat();
      await game.doAsyncInOrder(targets, async (target) => {
        let delt = target.getHp() - 1, num = Math.abs(delt);
        if (delt != 0) {
          if (delt > 0) {
            const next = target.changeHp(-delt);
            next._triggered = null;
            await next;
          } else {
            num = 1 - target.getHp(true);
            await target.recover(num);
          }
        }
        if (delt > 0) {
          await target.changeHujia(num + (player == target ? 2 : 0), null, true);
        } else if (player == target) {
          await target.changeHujia(2, null, true);
        }
      });
      game.addGlobalSkill("lxjuejin_xiangsicunwei");
      player.$fullscreenpop("\u5411\u6B7B\u5B58\u9B4F\uFF01", "thunder");
      const cards = ["cardPile", "discardPile"].map((pos) => Array.from(ui[pos].childNodes)).flat();
      const filter = (card) => ["shan", "tao", "jiu"].includes(card.name);
      const cardx = cards.filter(filter);
      if (cardx.length) {
        await game.cardsGotoSpecial(cardx);
        game.log(cardx, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
      }
      for (const target of game.filterPlayer()) {
        const sishis = target.getCards("hej", filter);
        if (sishis.length) {
          target.$throw(sishis);
          game.log(sishis, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
          await target.lose(sishis, ui.special);
        }
      }
    },
    ai: {
      order: 0.1,
      result: {
        player(player) {
          let eff = 1;
          game.countPlayer((current) => {
            const att = get.attitude(player, current), num = Math.abs(current.getHp(true) - 1);
            const delt = Math.max(0, num + current.hujia - 5);
            eff -= att * delt;
          });
          return eff > 0 ? 1 : 0;
        }
      }
    },
    subSkill: {
      xiangsicunwei: {
        forced: true,
        silent: true,
        firstDo: true,
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        getIndex(event, player) {
          return game.filterPlayer((current) => {
            var _a;
            const cards = (_a = event.getg) == null ? void 0 : _a.call(event, current);
            if (!(cards == null ? void 0 : cards.length)) {
              return false;
            }
            return cards.some((card) => ["shan", "tao", "jiu"].includes(card.name));
          }).sortBySeat();
        },
        async content(event, trigger, player) {
          const target = event.indexedData;
          const cards = trigger.getg(target).filter((card) => ["shan", "tao", "jiu"].includes(card.name));
          if (cards.length) {
            await target.recast(cards);
          }
        }
      }
    }
  },
  lxwuhui: {
    audio: "mbcmqingzheng",
    persevereSkill: true,
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    manualConfirm: true,
    enable: "phaseUse",
    keepSkill: true,
    filter(event, player) {
      return player.getStorage("lxqianlong").length && player.getStorage("lxqianlong").some((skill) => !player.hasSkill(skill, null, false, false));
    },
    changeLimit(skill) {
      game.broadcastAll((skill2) => {
        const info = get.info(skill2);
        info.limited = true;
        info.skillAnimation = true;
        info.animationColor = "wood";
        if (lib.dynamicTranslate[skill2]) {
          lib.dynamicTranslate[skill2] = `\u9650\u5B9A\u6280\uFF0C${lib.dynamicTranslate[skill2]}`;
        } else {
          lib.translate[skill2 + "_info"] = `\u9650\u5B9A\u6280\uFF0C${lib.translate[skill2 + "_info"]}`;
        }
        game.finishSkill(skill2);
      }, skill);
      return skill;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addSkill(event.name + "_limit");
      player.addTempSkill(event.name + "_use");
      const skills2 = player.getStorage("lxqianlong").filter((skill) => !player.hasSkill(skill, null, false, false));
      const skillx = [];
      if (skills2.length) {
        for (let skill of skills2) {
          const info = get.info(skill);
          if (!info) {
            continue;
          }
          if (info == null ? void 0 : info.limited) {
            skillx.push(skill);
          } else {
            skill = get.info(event.name).changeLimit(skill);
            skillx.push(skill);
          }
        }
      }
      await player.addAdditionalSkills("lxqianlong", skillx, true);
      player.markAuto(event.name, skillx);
    },
    ai: {
      order: 114514,
      result: {
        player: 1
      },
      combo: "lxqianlong"
    },
    subSkill: {
      use: {
        charlotte: true,
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236" },
        mod: {
          cardUsable: () => Infinity
        }
      },
      limit: {
        charlotte: true,
        silent: true,
        popup: false,
        firstDo: true,
        trigger: {
          player: ["useSkill", "logSkillBegin", "changeSkillsAfter"]
        },
        filter(event, player) {
          var _a;
          if (event.name == "changeSkills") {
            return ((_a = event.removeSkill) == null ? void 0 : _a.length) && player.getStorage("lxwuhui").containsSome(...event.removeSkill);
          }
          if (["global", "equip"].includes(event.type)) {
            return false;
          }
          const skill = get.sourceSkillFor(event);
          if (!skill || !player.getStorage("lxwuhui").includes(skill)) {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          if (trigger.name == "changeSkills") {
            const skills2 = trigger.removeSkill;
            player.unmarkAuto("lxwuhui", skills2);
            if (!player.getStorage("lxwuhui").length) {
              await player.die();
            }
          } else {
            const skill = get.sourceSkillFor(trigger);
            player.awakenSkill(skill);
          }
        }
      }
    }
  },
  //司马昭
  lxqiantun: {
    audio: ["jsrgqiantun1.mp3", "jsrgqiantun2.mp3"],
    trigger: { source: "damageSource" },
    forced: true,
    locked: false,
    getIndex: (event) => event.num,
    async content(event, trigger, player) {
      var _a;
      const targets = game.filterPlayer((current) => lib.skill.jsrgjuxia.countSkill(current) >= lib.skill.jsrgjuxia.countSkill(player)).sortBySeat();
      const result = targets.length > 1 ? await player.chooseTarget({
        prompt: `\u4EE4${get.translation(targets)}\u4E2D\u7684\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u5E76\u5C55\u793A\u6240\u6709\u624B\u724C`,
        filterTarget(card, player2, target) {
          return get.event().targets.includes(target);
        },
        ai(target) {
          const player2 = get.player();
          return get.effect(target, { name: "draw" }, player2, player2) + get.effect(target, { name: "shunshou" }, player2, player2) > 0;
        }
      }).set("targets", targets).forResult() : { bool: true, targets };
      if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
        const target = result.targets[0];
        player.line(target);
        await target.draw();
        await target.showCards(target.getCards("h"), `${get.translation(player)}\u53D1\u52A8\u4E86\u3016${get.translation(event.name)}\u3017`);
        const position = player == target ? "ej" : "hej";
        if (target.hasCards(position)) {
          await player.gainPlayerCard({ target, position, forced: true });
        }
      }
    }
  },
  lxxiezheng: {
    audio: "jsrgxiezheng",
    enable: "phaseUse",
    usable: 1,
    manualConfirm: true,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("lxxiezheng").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target.getSeatNum() == 1 && target.hasCards("he");
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (target.hasCards("he")) {
        await player.discardPlayerCard({ forced: true, target, position: "he" });
        const card = get.autoViewAs({ name: "juedou", isCard: true }, "unsure");
        if (player.hasUseTarget(card)) {
          const next = player.chooseUseTarget({ card, forced: true });
          player.when({ player: "damageEnd" }).filter((evt) => evt.getParent(3) == next).step(async (event2, trigger2, player2) => {
            const source = trigger2.source;
            if ((source == null ? void 0 : source.isIn()) && source.hasCards("he")) {
              await player2.gainPlayerCard({ target: source, forced: true, promisify: "he" });
            }
          });
          await next;
        }
      }
    }
  },
  lxweisi: {
    audio: "jsrgweisi",
    logAudio: () => ["jsrgweisi3.mp3"],
    derivation: "lxzhaoxiong",
    dutySkill: true,
    group: ["lxweisi_achieve", "lxweisi_fail"],
    forced: true,
    locked: false,
    trigger: {
      global: ["roundStart", "loseAsyncEnd"],
      player: "gainEnd"
    },
    getIndex(event, player, name) {
      var _a;
      if (name == "roundStart") {
        return 1;
      }
      const cards = (_a = event.getg) == null ? void 0 : _a.call(event, player);
      if (!(cards == null ? void 0 : cards.length)) {
        return 0;
      }
      return game.countPlayer((current) => {
        var _a2, _b;
        if (current == player) {
          return false;
        }
        const cardx = (_b = (_a2 = event.getl) == null ? void 0 : _a2.call(event, current)) == null ? void 0 : _b.cards2;
        if (!(cardx == null ? void 0 : cardx.length)) {
          return false;
        }
        return cards.containsSome(...cardx);
      });
    },
    jiuxiList: ["gongshi", "fuyue", "zhuhu", "chema", "nabi", "juchang", "yifu", "huben", "lexuan"],
    jiuxiLength(player) {
      return get.info("lxweisi").jiuxiList.filter((skill) => player.hasSkill(`lxweisi_${skill}`)).length;
    },
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      const list = get.info(skill).jiuxiList;
      for (const skillx of list) {
        player.removeSkill(`${skill}_${skillx}`);
      }
      player.removeSkill(skill + "_mark");
    },
    filter(event, player) {
      return get.info("lxweisi").jiuxiList.some((skill) => !player.hasSkill(`lxweisi_${skill}`));
    },
    async content(event, trigger, player) {
      const skill = get.info("lxweisi").jiuxiList.slice().filter((skill2) => !player.hasSkill(`${event.name}_${skill2}`)).randomGet();
      player.addSkill(`${event.name}_${skill}`);
      game.log(player, "\u83B7\u5F97\u4E86\u201C\u4E5D\u9521\u201D\u4E2D\u7684", `#g${get.translation(`${event.name}_${skill}`)}`);
      player.markAuto("lxweisi_mark", [`${event.name}_${skill}`]);
      await event.trigger("gainJiuxi");
    },
    subSkill: {
      achieve: {
        audio: "jsrgweisi1.mp3",
        forced: true,
        locked: false,
        skillAnimation: true,
        animationColor: "wood",
        trigger: { player: "gainJiuxi" },
        filter(event, player) {
          return !get.info("lxweisi").jiuxiList.some((skill) => !player.hasSkill(`lxweisi_${skill}`));
        },
        async content(event, trigger, player) {
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          player.awakenSkill("lxweisi");
          player.changeSkin({ characterName: "lx_simazhao" }, "lx_simazhao_shadow");
          await player.addSkills("lxzhaoxiong");
        }
      },
      fail: {
        audio: "jsrgweisi2.mp3",
        forced: true,
        locked: false,
        trigger: { player: "dying" },
        async content(event, trigger, player) {
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          player.awakenSkill("lxweisi");
          await player.recoverTo(1);
          const list = get.info("lxweisi").jiuxiList.filter((skill) => !player.hasSkill(`lxweisi_${skill}`));
          if (!list.length) {
            return;
          }
          for (const skillx of list) {
            player.addSkill(`lxweisi_${skillx}`);
            player.markAuto("lxweisi_mark", [`lxweisi_${skillx}`]);
            game.log(player, "\u83B7\u5F97\u4E86\u201C\u4E5D\u9521\u201D\u4E2D\u7684", `#g${get.translation(`lxweisi_${skillx}`)}`);
          }
        }
      },
      mark: {
        charlotte: true,
        onremove: true,
        marktext: "\u4E5D\u9521",
        intro: {
          name: "\u4E5D\u9521",
          content(storage, player) {
            const jiuxi = player.getStorage("lxweisi_mark");
            if (!jiuxi.length) {
              return "\u5F53\u524D\u6CA1\u6709\u201C\u4E5D\u9521\u201D";
            }
            let str = "";
            for (const skill of jiuxi) {
              str += `<li>${get.info(skill).name}\uFF1A${get.info(skill).info}`;
            }
            return str;
          }
        }
      },
      gongshi: {
        charlotte: true,
        name: "\u5F13\u77E2",
        info: "\u4F60\u7684\u653B\u51FB\u8303\u56F4+X\uFF08X\u4E3A\u4F60\u83B7\u5F97\u7684\u201C\u4E5D\u9521\u201D\u724C\u7684\u6570\u91CF\uFF09\u3002",
        mod: {
          attackRange(player, num) {
            return num + get.info("lxweisi").jiuxiLength(player);
          }
        }
      },
      fuyue: {
        charlotte: true,
        name: "\u65A7\u94BA",
        info: "\u4F60\u9020\u6210\u7684\u4F24\u5BB3\u503C+X\uFF08X\u4E3A\u4F60\u83B7\u5F97\u7684\u201C\u4E5D\u9521\u201D\u724C\u7684\u6570\u91CF\uFF09\u3002",
        forced: true,
        trigger: { source: "damageBegin2" },
        async content(event, trigger, player) {
          trigger.num += get.info("lxweisi").jiuxiLength(player);
        }
      },
      zhuhu: {
        charlotte: true,
        name: "\u6731\u6237",
        info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u573A\u4E0A\u6700\u591A\u3002",
        forced: true,
        trigger: { player: "phaseDrawBegin2" },
        filter(event, player) {
          return !event.numFixed && !player.isMaxHandcard();
        },
        async content(event, trigger, player) {
          const num = game.filterPlayer((current) => current.isMaxHandcard())[0].countCards("h");
          if (player.countCards("h") < num) {
            await player.drawTo(num);
          }
        }
      },
      chema: {
        charlotte: true,
        name: "\u8F66\u9A6C",
        info: "\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB+1\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\u3002",
        mod: {
          globalFrom(from, to, distance) {
            return distance - 1;
          },
          globalTo(from, to, distance) {
            return distance + 1;
          }
        }
      },
      nabi: {
        charlotte: true,
        name: "\u7EB3\u965B",
        info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4E00\u53F7\u4F4D\u7684\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\u3002",
        round: 1,
        forced: true,
        trigger: { global: "phaseAfter" },
        async content(event, trigger, player) {
          player.insertPhase();
        }
      },
      juchang: {
        charlotte: true,
        name: "\u79EC\u9B2F",
        info: "\u5F53\u4F60\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u6B64\u6253\u51FA\u4E00\u5F20\u724C\u4EE3\u66FF\u4E4B\u3002",
        trigger: { player: "judge" },
        filter(event, player) {
          return player.hasCards("hes");
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseCard({
            prompt: get.prompt(event.skill),
            prompt2: `${get.translation(player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(player.judging[0])}`,
            position: "hes",
            filterCard(card, player2) {
              const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
              if (mod2 != "unchanged") {
                return mod2;
              }
              const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
              if (mod != "unchanged") {
                return mod;
              }
              return true;
            },
            ai(card) {
              const trigger2 = get.event().getTrigger();
              const { player: player2, judging } = get.event();
              const result = trigger2.judge(card) - trigger2.judge(judging);
              let val = get.value(card);
              if (get.subtype(card) == "equip2") {
                val /= 2;
              } else {
                val /= 4;
              }
              if (result == 0) {
                return 0;
              }
              return result - val;
            }
          }).set("judging", player.judging[0]).forResult();
        },
        async content(event, trigger, player) {
          const next = player.respond(event.cards, event.name, "highlight", "noOrdering");
          await next;
          const { cards } = next;
          if (cards == null ? void 0 : cards.length) {
            if (player.judging[0].clone) {
              player.judging[0].clone.classList.remove("thrownhighlight");
              game.broadcast(function(card) {
                if (card.clone) {
                  card.clone.classList.remove("thrownhighlight");
                }
              }, player.judging[0]);
              game.addVideo("deletenode", player, get.cardsInfo([player.judging[0].clone]));
            }
            await game.cardsDiscard(player.judging[0]);
            player.judging[0] = cards[0];
            trigger.orderingCards.addArray(cards);
            game.log(player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards);
            await game.delay(2);
          }
        }
      },
      yifu: {
        charlotte: true,
        name: "\u8863\u670D",
        info: "\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0E\u6B64\u3010\u6740\u3011\u82B1\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u4EE4\u6B64\u3010\u6740\u3011\u65E0\u6548\u3002",
        trigger: { target: "useCardToTarget" },
        filter(event, player) {
          return event.card.name == "sha";
        },
        prompt2: "\u4F60\u53EF\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0E\u6B64\u3010\u6740\u3011\u82B1\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u4EE4\u6B64\u3010\u6740\u3011\u65E0\u6548",
        async content(event, trigger, player) {
          const suit = get.suit(trigger.card);
          const result = await player.judge((card) => {
            const suit2 = get.event().suit;
            if (get.suit(card) == suit2) {
              return 1;
            }
            return 0;
          }).set("suit", suit).set("judge2", (result2) => result2.bool == true ? true : false).forResult();
          if (result.bool) {
            trigger.getParent().excluded.add(player);
          }
        }
      },
      huben2: { charlotte: true },
      huben: {
        charlotte: true,
        name: "\u864E\u8D32",
        info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u6B64\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u6B21\u6570\u3002",
        enable: ["chooseToUse", "chooseToRespond"],
        filter(event, player) {
          if (player.hasSkill("lxweisi_huben2") || !player.isPhaseUsing()) {
            return false;
          }
          return player.hasCards("hes", (card) => {
            const cardx = get.autoViewAs({ name: "sha" }, [card]);
            return event.filterCard(cardx, player, event);
          });
        },
        filterCard: true,
        position: "hes",
        viewAs: {
          name: "sha"
        },
        async precontent(event, trigger, player) {
          player.addTempSkill("lxweisi_huben2", "phaseAnyAfter");
          player.when({ source: "damageSource" }).filter((evt) => {
            return evt.getParent(3) == event.getParent() && evt.getParent(3).addCount != false;
          }).step(async (event2, trigger2, player2) => {
            trigger2.getParent(3).addCount = false;
            const stat = player2.getStat("card"), name = trigger2.card.name;
            if (typeof stat[name] == "number" && stat[name] > 0) {
              stat[name]--;
            }
          });
        },
        hiddenCard(player, name) {
          return name == "sha" && !player.hasSkill("lxweisi_huben2") && player.isPhaseUsing() && player.hasCards("hes");
        },
        prompt: "\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA",
        ai: {
          order(item, player) {
            player != null ? player : player = get.player();
            return get.order({ name: "sha" }, player) + 0.1;
          },
          result: {
            player: 1
          }
        }
      },
      lexuan: {
        charlotte: true,
        name: "\u4E50\u7E23",
        info: "\u5F53\u4E00\u5F20\u591A\u76EE\u6807\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE4\u6B64\u724C\u5BF9\u5176\u4E2D\u4EFB\u610F\u540D\u76EE\u6807\u89D2\u8272\u65E0\u6548\u3002",
        trigger: { global: "useCard" },
        filter(event, player) {
          var _a;
          return get.info("lxweisi").lexuanCard(event.card.name) && ((_a = event.targets) == null ? void 0 : _a.length);
        },
        async cost(event, trigger, player) {
          const card = trigger.card, targets = trigger.targets;
          event.result = await player.chooseTarget({
            prompt: get.prompt(event.skill),
            prompt2: `\u4EE4\u4EFB\u610F\u540D${get.translation(card)}\u5BF9\u4EFB\u610F\u540D\u76EE\u6807\u89D2\u8272\u65E0\u6548`,
            filterTarget(card2, player2, target) {
              return get.event().targets.includes(target);
            },
            selectTarget: [1, Infinity],
            ai(target) {
              const { card: card2, player: player2, targetx } = get.event();
              return -get.effect(target, card2, targetx, player2);
            }
          }).set("card", card).set("targets", targets).set("targetx", trigger.player).forResult();
        },
        async content(event, trigger, player) {
          const targets = event.targets;
          trigger.targets.removeArray(targets);
        }
      }
    },
    lexuanCard(name) {
      const info = lib.card[name];
      if (!info || info.notarget) {
        return false;
      }
      if (info.selectTarget != void 0) {
        if (Array.isArray(info.selectTarget)) {
          if (info.selectTarget[0] < 0) {
            return !info.toself;
          }
          return info.selectTarget[0] != 1 || info.selectTarget[1] != 1;
        } else {
          if (info.selectTarget < 0) {
            return !info.toself;
          }
          return info.selectTarget != 1;
        }
      }
      return false;
    }
  },
  lxzhaoxiong: {
    audio: "jsrgzhaoxiong",
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    enable: "phaseUse",
    manualConfirm: true,
    filter(event, player) {
      return game.players.length > 1;
    },
    filterTarget: lib.filter.notMe,
    selectTarget: -1,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      var _a;
      player.awakenSkill(event.name);
      const targets = event.targets.sortBySeat();
      const targetx = [];
      await game.doAsyncInOrder(targets, async (target) => {
        const cards = target.getCards("h").filter((card) => card.name == "sha");
        if (cards.length) {
          await target.showCards(cards);
          targetx.push(target);
        } else {
          await target.damage();
        }
      });
      if (targetx.length) {
        const result = await player.chooseTarget({
          prompt: "\u662D\u51F6\uFF1A\u9009\u62E9\u4E00\u540D\u89D2\u8272\u4EE4\u5C55\u793A\u8FC7\u3010\u6740\u3011\u7684\u89D2\u8272\u5BF9\u5176\u4F7F\u7528\u6240\u6709\u3010\u6740\u3011",
          ai(target) {
            return -get.attitude(get.player(), target);
          },
          forced: true
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          const target = result.targets[0];
          player.line(target);
          player.popup("\u7ED9\u6211\u6740\uFF01");
          await game.doAsyncInOrder(targetx, async (i) => {
            while (true) {
              const cards = i.getCards("h").filter((card) => card.name == "sha" && i.canUse(card, target, false, false));
              if (cards.length) {
                await i.useCard({ card: cards[0], targets: [target], addCount: false });
              } else {
                break;
              }
            }
          });
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          if (!game.hasPlayer((current) => get.attitude(player, current) < 0)) {
            return -1;
          }
          if (player.getEnemies().length > player.getFriends(true).length) {
            return 1;
          }
          return -1;
        }
      }
    }
  }
};
var offline_longxuexuanhuang_default = skills;
export {
  offline_longxuexuanhuang_default as default
};
