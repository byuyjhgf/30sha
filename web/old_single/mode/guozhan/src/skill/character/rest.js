import { lib, game, ui, get, ai, _status } from "noname";
var rest_default = {
  //马云騄
  gzfengpo: {
    audio: "fengpo",
    trigger: { player: "useCardToPlayered" },
    filter(event2, player2) {
      if (event2.targets.length != 1 || !["sha", "juedou"].includes(event2.card.name)) {
        return false;
      }
      var evtx = event2.getParent();
      return !player2.hasHistory(
        "useCard",
        (evt) => {
          return evt != evtx && evt.card.name == event2.card.name;
        },
        evtx
      );
    },
    async cost(event2, trigger2, player2) {
      const result2 = await player2.chooseControl("\u6478\u724C", "\u52A0\u4F24", "cancel2").set("prompt", get.prompt2(event2.skill, trigger2.target)).forResult();
      if (result2.control !== "cancel2") {
        event2.result = {
          bool: true,
          cost_data: result2.index
        };
      }
    },
    logTarget: "target",
    async content(event2, trigger2, player2) {
      var _a;
      const {
        cost_data: index,
        targets: [target2]
      } = event2;
      const nd = target2.countCards("h", { suit: "diamond" });
      if (event2.cost_data === "\u6478\u724C") {
        await player2.draw(nd);
      } else {
        const evt = trigger2.getParent();
        (_a = evt.baseDamage) != null ? _a : evt.baseDamage = 1;
        evt.baseDamage += nd;
      }
    }
  },
  //OL许攸
  gz_ol_chenglve: {
    audio: "gzchenglve",
    trigger: {
      global: "phaseUseBegin"
    },
    filter(event2, player2) {
      if (!player2.countCards("he")) {
        return false;
      }
      return event2.player.isFriendOf(player2);
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseCard(get.prompt2(event2.skill), "he").set("ai", (card) => {
        const { player: player3, att } = get.event();
        if (att <= 0) {
          return 0;
        }
        return 7 - get.value(card);
      }).set("att", get.attitude(player2, trigger2.player)).forResult();
    },
    logTarget: "player",
    async content(event2, trigger2, player2) {
      var _a;
      const {
        targets: [target2],
        cards: cards2
      } = event2;
      await player2.lose(cards2, ui.cardPile, "insert");
      const result2 = await target2.chooseToDiscard("he", 2, `\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u4F60\u4F7F\u7528\u540C\u82B1\u8272\u7684\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\uFF1B\u6216\u70B9\u53D6\u6D88\u9009\u62E9\u662F\u5426\u4E0E${get.translation(player2)}\u526F\u5C06\u6613\u4F4D`).set(
        "resultx",
        (() => {
          const cards3 = target2.getCards("h").filter((i) => {
            return get.tag(i, "damage") && get.type(i) != "delay" && target2.hasValueTarget(i, false, false);
          }), map = {};
          for (const card of cards3) {
            const suit = get.suit(card, target2);
            if (typeof map[suit] != "number") {
              map[suit] = 0;
            }
            map[suit]++;
          }
          const list = Object.keys(map).map((suit) => [suit, map[suit]]).sort((a, b) => b[1] - a[1]).slice(0, 2);
          if (!list.length) {
            return false;
          }
          const num2 = list.reduce((sum, arr) => sum + arr[1], 0);
          if (target2.countCards("h") / 2 <= num2 && num2 >= 2) {
            return list.map((arr) => arr[0]);
          }
          return false;
        })()
      ).set("ai", (card) => {
        const { player: player3, resultx } = get.event();
        if (!resultx) {
          return 0;
        }
        const suit = get.suit(card, player3);
        if (resultx.includes(suit)) {
          if (!player3.hasValueTarget(card, false, false)) {
            return 16 - get.value(card);
          }
          return 5 - get.value(card);
        }
        return 7 - get.value(card);
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length)) {
        const suits = result2.cards.map((card) => get.suit(card, target2)).toUniqued(), skill = `${event2.name}_effect`;
        target2.addTempSkill(skill);
        target2.markAuto(skill, suits);
        target2.addTip(
          skill,
          `\u6210\u7565${target2.getStorage(skill).map((suit) => get.translation(suit)).join("")}`
        );
      } else {
        const result3 = target2 == player2 ? {
          bool: false
        } : await target2.chooseBool(`\u662F\u5426\u4E0E${get.translation(player2)}\u4EA4\u6362\u526F\u5C06\uFF1F`).set("choice", Math.random() > 0.5).forResult();
        if (result3.bool) {
          await player2.transCharacter(target2);
        }
        const targetx = result3.bool ? target2 : player2;
        if (targetx == null ? void 0 : targetx.isIn()) {
          await targetx.draw();
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player2, skill) {
          delete player2.storage[skill];
          player2.removeTip(skill);
        },
        mod: {
          cardUsable(card, player2) {
            const suit = get.suit(card);
            if (suit == "unsure" || player2.getStorage("gz_ol_chenglve_effect").includes(suit)) {
              return Infinity;
            }
          },
          targetInRange(card, player2) {
            const suit = get.suit(card);
            if (suit == "unsure" || player2.getStorage("gz_ol_chenglve_effect").includes(suit)) {
              return true;
            }
          }
        },
        marktext: "\u7565",
        intro: {
          content: "\u672C\u56DE\u5408\u4F7F\u7528$\u82B1\u8272\u7684\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236"
        }
      }
    }
  },
  gz_ol_fushi: {
    trigger: {
      global: ["phaseBegin", "showCharacterEnd", "hideCharacterEnd", "dieAfter", "changeGroupInGuozhan", "diaohulishanAfter"]
    },
    filter(event2, player2) {
      return player2.hasSkill("gz_ol_fushi");
    },
    silent: true,
    forced: true,
    direct: true,
    init(player2, skill) {
      const list = [], previous = player2.getPrevious(), next = player2.getNext();
      if ((previous == null ? void 0 : previous.isIn()) && previous.identity == "qun") {
        list.add("gz_ol_zezhu");
      }
      if ((next == null ? void 0 : next.isIn()) && next.identity == "wei") {
        list.add("gz_ol_chenggong");
      }
      if (list.length) {
        player2.addAdditionalSkill(skill, list);
      } else {
        player2.removeAdditionalSkill(skill);
      }
    },
    onremove(player2, skill) {
      player2.removeAdditionalSkill(skill);
    },
    async content(event2, trigger2, player2) {
      get.info(event2.name).init(player2, event2.name);
    },
    derivation: ["gz_ol_zezhu", "gz_ol_chenggong"]
  },
  gz_ol_zezhu: {
    audio: "gzshicai",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player2, target2) {
      if (target2 != player2.getNext() && target2 != player2.getPrevious()) {
        return false;
      }
      return target2.countGainableCards(player2, "he");
    },
    selectTarget: -1,
    filter(event2, player2) {
      return game.hasPlayer((current) => get.info("gz_ol_zezhu").filterTarget(null, player2, current));
    },
    async content(event2, trigger2, player2) {
      await player2.gainPlayerCard(event2.target, "he", true);
    },
    async contentAfter(event2, trigger2, player2) {
      for (const target2 of event2.targets) {
        if (player2.countGainableCards(target2, "he")) {
          await player2.chooseToGive(target2, "he", true);
        }
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  gz_ol_chenggong: {
    audio: "chenggong",
    trigger: {
      global: "useCardToPlayered"
    },
    filter(event2, player2) {
      var _a;
      if (event2.player != player2.getNext() && event2.player != player2.getPrevious()) {
        return false;
      }
      return event2.isFirstTarget && ((_a = event2.targets) == null ? void 0 : _a.length) > 1;
    },
    usable: 1,
    logTarget: "player",
    check(event2, player2) {
      const att = get.attitude(player2, event2.player), targets2 = event2.targets.filter((target2) => target2.countDiscardableCards(event2.player, "he"));
      if (!targets2.length) {
        return true;
      }
      if (att > 0) {
        return targets2.some((target2) => get.effect(target2, { name: "guohe_copy2" }, event2.player, player2) > 0);
      }
      return targets2.every((target2) => get.effect(target2, { name: "guohe_copy2" }, event2.player, player2) > 0);
    },
    async content(event2, trigger2, player2) {
      var _a;
      const target2 = event2.targets[0];
      await player2.draw();
      const targets2 = trigger2.targets.filter((current) => current.countDiscardableCards(target2, "he"));
      if (!(targets2 == null ? void 0 : targets2.length)) {
        return;
      }
      const result2 = await target2.chooseTarget(
        "\u901E\u529F\uFF1A\u5F03\u7F6E\u4E00\u540D\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u724C",
        (card, player3, target3) => {
          return get.event().targetx.includes(target3);
        },
        true
      ).set("targetx", targets2).set("ai", (target3) => {
        const player3 = get.player();
        return get.effect(target3, { name: "guohe_copy2" }, player3, player3);
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length)) {
        const func = async (targetx) => {
          target2.line(targetx);
          await target2.discardPlayerCard(targetx, "he", true);
        };
        await game.doAsyncInOrder(result2.targets, func);
      }
    }
  },
  //OL程普
  gz_ol_daohuo: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterCard(card) {
      return ui.selected.cards.every((cardx) => get.color(cardx) != get.color(card));
    },
    complexCard: true,
    selectCard: 2,
    position: "hes",
    viewAs: {
      name: "sha",
      nature: "fire"
    },
    viewAsFilter(player2) {
      return player2.getCards("hes").map((card) => get.color(card)).toUniqued().length > 1;
    },
    prompt: "\u5C06\u4E24\u5F20\u989C\u8272\u4E0D\u540C\u7684\u724C\u5F53\u706B\u6740\u4F7F\u7528",
    check(card) {
      return 6 - get.value(card);
    },
    async precontent(event2, trigger2, player2) {
      player2.when("useCardToPlayered").filter((evt) => evt.getParent(2) == event2.getParent() && evt.getParent().targets.length == 1).step(async (event3, trigger3, player3) => {
        var _a, _b;
        const target2 = trigger3.target;
        const bool1 = !player3.hasMark("yinyang_mark"), bool2 = game.hasPlayer((current) => current != target2 && current.isFriendOf(target2));
        if (!bool1 && !bool2) {
          return;
        }
        const result2 = await target2.chooseButton(
          [
            "\u8E48\u706B\uFF1A\u9009\u62E9\u4E00\u9879",
            [
              [
                ["yinyang", `\u4EE4${get.translation(player3)}\u83B7\u5F971\u679A\u201C\u9634\u9633\u9C7C\u201D\u6807\u8BB0`],
                ["change", `\u4EE4${get.translation(player3)}\u9009\u62E9\u4E00\u540D\u4E0E\u4F60\u540C\u52BF\u529B\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4E0E\u8BE5\u89D2\u8272\u526F\u5C06\u6613\u4F4D`]
              ],
              "textbutton"
            ]
          ],
          true
        ).set("filterButton", (button) => {
          const { bool1: bool12, bool2: bool22 } = get.event();
          if (button.link == "yinyang") {
            return bool12;
          }
          return bool22;
        }).set("bool1", bool1).set("bool2", bool2).set("ai", (button) => {
          return Math.random();
        }).forResult();
        if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.links) == null ? void 0 : _a.length)) {
          return;
        }
        if (result2.links.includes("yinyang")) {
          if (!player3.countMark("yinyang_mark")) {
            player3.addMark("yinyang_mark", 1, false);
            game.log(player3, "\u83B7\u5F97\u4E86\u4E00\u4E2A", "#g\u201C\u9634\u9633\u9C7C\u201D");
          }
        }
        if (result2.links.includes("change")) {
          const targets2 = game.filterPlayer((current) => current != target2 && current.isFriendOf(target2));
          if (!(targets2 == null ? void 0 : targets2.length)) {
            return;
          }
          const result22 = await player3.chooseTarget(
            `\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4EE4\u5176\u4E0E${get.translation(target2)}\u526F\u5C06\u6613\u4F4D`,
            (card, player4, target3) => {
              return get.event().targetx.includes(target3);
            },
            true
          ).set("targetx", targets2).set("ai", () => Math.random()).forResult();
          if ((result22 == null ? void 0 : result22.bool) && ((_b = result22.targets) == null ? void 0 : _b.length)) {
            await target2.transCharacter(result22.targets[0]);
          }
        }
      });
    }
  },
  gz_ol_chunlao: {
    audio: "chunlao",
    global: "gz_ol_chunlao_jiu",
    subSkill: {
      jiu: {
        enable: "chooseToUse",
        filter(event2, player2) {
          if (!game.hasPlayer((current) => current.isFriendOf(player2) && current.hasSkill("gz_ol_chunlao"))) {
            return false;
          }
          if (!player2.hasMark("yinyang_mark") && !player2.hasMark("zhulianbihe_mark")) {
            return false;
          }
          const jiu = new lib.element.VCard({ name: "jiu", isCard: true });
          return event2.filterCard(jiu, player2, event2);
        },
        hiddenCard(player2, name) {
          if (name != "jiu" || !game.hasPlayer((current) => current.isFriendOf(player2) && current.hasSkill("gz_ol_chunlao"))) {
            return false;
          }
          return player2.hasMark("yinyang_mark") || player2.hasMark("zhulianbihe_mark");
        },
        chooseButton: {
          dialog(event2, player2) {
            return ui.create.dialog("###\u9187\u91AA###\u5F03\u7F6E\u4E00\u679A\u201C\u9634\u9633\u9C7C\u201D\u6216\u201C\u73E0\u8054\u74A7\u5408\u201D\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011");
          },
          chooseControl(event2, player2) {
            const list = [];
            if (player2.hasMark("zhulianbihe_mark")) {
              list.push("\u73E0\u8054\u74A7\u5408");
            }
            if (player2.hasMark("yinyang_mark")) {
              list.push("\u9634\u9633\u9C7C");
            }
            list.push("cancel2");
            return list;
          },
          check(button) {
            const player2 = get.player(), card = new lib.element.VCard({ name: "jiu", isCard: true });
            if (!player2.getUseValue(card)) {
              return "cancel2";
            }
            if (player2.hasMark("yinyang_mark")) {
              return "\u9634\u9633\u9C7C";
            }
            if (player2.hasMark("zhulianbihe_mark")) {
              if (player2.getUseValue("tao") < player2.getUseValue("jiu")) {
                return "\u73E0\u8054\u74A7\u5408";
              }
            }
            return "cancel2";
          },
          backup(result2, player2) {
            return {
              link: result2.control,
              filterCard: () => false,
              selectCard: -1,
              viewAs: {
                name: "jiu",
                isCard: true
              },
              async precontent(event2, trigger2, player3) {
                delete event2.result.skill;
                player3.logSkill("gz_ol_chunlao");
                const map = {
                  \u9634\u9633\u9C7C: "yinyang_mark",
                  \u73E0\u8054\u74A7\u5408: "zhulianbihe_mark"
                };
                player3.removeMark(map[get.info("gz_ol_chunlao_jiu_backup").link], 1, false);
              }
            };
          },
          prompt(result2, player2) {
            return `\u79FB\u53BB\u4E00\u4E2A${result2.control}\u6807\u8BB0\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011`;
          }
        },
        ai: {
          order(item, player2) {
            return get.order({ name: "jiu" }, player2) + 0.1;
          },
          result: {
            player: 1
          }
        }
      }
    }
  },
  //OL吴懿
  gz_ol_benxi: {
    audio: "benxi",
    trigger: {
      player: "useCard"
    },
    filter(event2, player2) {
      return player2 == _status.currentPhase;
    },
    forced: true,
    async content(event2, trigger2, player2) {
      const name = `${event2.name}_effect`;
      player2.addTempSkill(name);
      player2.addMark(name, 1, false);
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          markcount(storage, player2) {
            return -1 * (storage || 0);
          },
          content: "\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u8DDD\u79BB-#"
        },
        mod: {
          globalFrom(from, to, distance) {
            return distance - from.countMark("gz_ol_benxi_effect");
          }
        }
      }
    }
  },
  gz_ol_zhuanzheng: {
    audio: 2,
    enable: "phaseUse",
    filter(event2, player2) {
      if (player2.countMark("gz_ol_zhuanzheng_used") >= 1 + player2.countMark("gz_ol_zhuanzheng_more")) {
        return false;
      }
      return game.hasPlayer((current) => player2.isFriendOf(current));
    },
    filterTarget(card, player2, target2) {
      return player2.isFriendOf(target2) && get.distance(player2, target2) <= 1;
    },
    async content(event2, trigger2, player2) {
      const { target: target2 } = event2, name = `${event2.name}_used`;
      player2.addTempSkill(name, { global: "roundStart" });
      player2.addMark(name, 1, false);
      let num2 = -1, left = player2, right = player2;
      while (target2 == null ? void 0 : target2.isIn()) {
        if (left == target2 || right == target2) {
          break;
        }
        left = left.getPrevious();
        right = right.getNext();
        num2++;
      }
      await player2.draw(Math.max(1, num2));
      if (target2 !== player2) {
        const result2 = await target2.chooseBool(`\u662F\u5426\u4E0E${get.translation(player2)}\u4EA4\u6362\u526F\u5C06\uFF1F`).set("choice", Math.random() > 0.5).forResult();
        if (result2.bool) {
          player2.addTempSkill(`${event2.name}_more`, { global: "roundStart" });
          player2.addMark(`${event2.name}_more`, 1, false);
          await player2.transCharacter(target2);
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      more: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //手杀陆逊
  gz_mb_qianxun: {
    audio: "sbqianxun",
    trigger: {
      target: "useCardToTarget"
    },
    filter(event2, player2) {
      var _a;
      return get.type2(event2.card) == "trick" && ((_a = event2.targets) == null ? void 0 : _a.length) == 1 && player2.countExpansions("gz_mb_qianxun") < 3;
    },
    forced: true,
    async content(event2, trigger2, player2) {
      var _a;
      trigger2.getParent().all_excluded = true;
      trigger2.getParent().targets.length = 0;
      trigger2.untrigger();
      const cards2 = (_a = trigger2.cards) == null ? void 0 : _a.filterInD("od");
      if (cards2 == null ? void 0 : cards2.length) {
        const next = player2.addToExpansion(cards2, "gain2");
        next.gaintag.add(event2.name);
        await next;
      }
    },
    marktext: "\u8282",
    intro: {
      name: "\u8282",
      markcount: "expansion",
      content: "expansion"
    },
    onremove(player2, skill) {
      const cards2 = player2.getExpansions(skill);
      if (cards2.length) {
        player2.loseToDiscardpile(cards2);
      }
    },
    ai: {
      effect: {
        target(card, player2, target2, current) {
          if (!(card == null ? void 0 : card.name) || target2.countExpansions("gz_mb_qianxun") >= 3) {
            return;
          }
          const info = lib.card[card.name];
          if (!info || !["trick", "delay"].includes(info.type)) {
            return;
          }
          if (info.notarget) {
            return;
          }
          const select = info.selectTarget;
          let range;
          if (select == void 0) {
            range = [1, 1];
          } else if (typeof select == "number") {
            range = [select, select];
          } else if (get.itemtype(select) == "select") {
            range = select;
          } else if (typeof select == "function") {
            range = select(card, player2);
            if (typeof range == "number") {
              range = [range, range];
            }
          }
          game.checkMod(card, player2, range, "selectTarget", player2);
          if ((() => {
            if (range[1] !== -1) {
              return !ui.selected.targets.length;
            }
            return !game.hasPlayer((current2) => current2 !== target2 && player2.canUse(card, current2));
          })()) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  gz_mb_duoshi: {
    audio: "sblianying",
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      if (player2.countCards("hs", (card) => {
        if (get.color(card) != "red") {
          return false;
        }
        const viewAs = get.autoViewAs({ name: "yiyi" }, [card]);
        return event2.filterCard(viewAs, player2, event2);
      })) {
        return true;
      }
      if (player2.countExpansions("gz_mb_qianxun") < 3) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0])) {
          return false;
        }
        const card = new lib.element.VCard({ name: info[2], nature: info[3], isCard: true });
        return get.tag(card, "fireDamage") && event2.filterCard(card, player2, event2);
      }).length > 0;
    },
    chooseButton: {
      dialog(event2, player2) {
        const list = get.inpileVCardList((info) => {
          if (!["basic", "trick"].includes(info[0])) {
            return false;
          }
          if (info[2] == "yiyi") {
            return player2.countCards("hs", (card2) => {
              if (get.color(card2) != "red") {
                return false;
              }
              const viewAs = get.autoViewAs({ name: "yiyi" }, [card2]);
              return event2.filterCard(viewAs, player2, event2);
            });
          }
          if (player2.countExpansions("gz_mb_qianxun") < 3) {
            return false;
          }
          const card = new lib.element.VCard({ name: info[2], nature: info[3], isCard: true });
          return get.tag(card, "fireDamage") && event2.filterCard(card, player2, event2);
        });
        const dialog = ui.create.dialog("\u5EA6\u52BF", [list, "vcard"], "hidden");
        if (list.length === 1 && list[0][2] === "yiyi") {
          dialog.direct = true;
        }
        return dialog;
      },
      check(button) {
        const player2 = get.player(), card = get.autoViewAs({ name: button.link[2], nature: button.link[3] }, "unsure");
        return player2.getUseValue(card);
      },
      backup(links, player2) {
        const [_1, _2, name, nature] = links[0], backup = get.copy(get.info(`gz_mb_duoshi_${name === "yiyi" ? "yiyi" : "fire"}`));
        if (name !== "yiyi") {
          backup.viewAs = {
            name,
            nature,
            isCard: true
          };
        }
        return backup;
      },
      prompt(links, player2) {
        if (links[0][2] === "yiyi") {
          return "###\u5EA6\u52BF###\u5C06\u4E00\u5F20\u7EA2\u8272\u624B\u724C\u5F53\u4F5C\u3010\u4EE5\u9038\u5F85\u52B3\u3011\u4F7F\u7528";
        }
        return `###\u5EA6\u52BF###\u79FB\u53BB\u4E09\u5F20\u201C\u8282\u201D\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${get.translation(links[0][3] || "")}${get.translation(links[0][2])}`;
      }
    },
    ai: {
      order() {
        return get.order({ name: "yiyi" }) + 0.1;
      },
      result: {
        player: 1
      }
    },
    subSkill: {
      backup: {},
      yiyi: {
        audio: "gz_mb_duoshi",
        logAudio: () => "sblianying2.mp3",
        viewAs: {
          name: "yiyi"
        },
        filterCard: {
          color: "red"
        },
        position: "hs",
        check(card) {
          return 5 - get.value(card);
        }
      },
      fire: {
        audio: "gz_mb_duoshi",
        logAudio: () => "sblianying1.mp3",
        viewAs: {
          name: "sha",
          nature: "fire",
          isCard: true
        },
        filterCard: () => false,
        selectCard: -1,
        async precontent(event2, trigger2, player2) {
          var _a;
          const cards2 = player2.getExpansions("gz_mb_qianxun"), result2 = cards2.length > 3 ? await player2.chooseButton(["\u79FB\u53BB\u4E09\u5F20\u201C\u8282\u201D", cards2], 3, true).forResult() : { bool: true, links: cards2 };
          if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
            await player2.loseToDiscardpile(result2.links);
          }
        }
      }
    }
  },
  //OL钟会
  gz_ol_quanji: {
    audio: "quanji",
    trigger: {
      player: "damageEnd"
    },
    frequent: true,
    filter(event2, player2) {
      return event2.num > 0;
    },
    async content(event2, trigger2, player2) {
      var _a;
      await player2.draw();
      if (!player2.countCards("h")) {
        return;
      }
      const result2 = await player2.chooseCard("\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u6743\u201D", "he", true).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2 == null ? void 0 : result2.cards) == null ? void 0 : _a.length)) {
        const next = player2.addToExpansion(result2.cards, player2, "give");
        next.gaintag.add(event2.name);
        await next;
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player2, skill) {
      const cards2 = player2.getExpansions(skill);
      if (cards2.length) {
        player2.loseToDiscardpile(cards2);
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      threaten: 0.8,
      effect: {
        target(card, player2, target2) {
          if (get.tag(card, "damage")) {
            if (player2.hasSkillTag("jueqing", false, target2)) {
              return [1, -2];
            }
            if (!target2.hasFriend()) {
              return;
            }
            if (target2.hp >= 4) {
              return [0.5, get.tag(card, "damage") * 2];
            }
            if (!target2.hasSkill("paiyi") && target2.hp > 1) {
              return [0.5, get.tag(card, "damage") * 1.5];
            }
            if (target2.hp == 3) {
              return [0.5, get.tag(card, "damage") * 1.5];
            }
            if (target2.hp == 2) {
              return [1, get.tag(card, "damage") * 0.5];
            }
          }
        }
      }
    }
  },
  gz_ol_paiyi: {
    audio: "paiyi",
    mainSkill: true,
    init(player2) {
      if (player2.checkMainSkill("gz_ol_paiyi")) {
        player2.removeMaxHp();
      }
    },
    trigger: {
      player: "phaseDiscardEnd"
    },
    filter(event2, player2) {
      let cards2 = [];
      player2.getHistory("lose", (evt) => {
        if (evt.type == "discard" && evt.getParent(event2.name) == event2) {
          cards2.addArray(evt.cards2);
        }
      });
      return cards2.length < player2.countExpansions("gz_ol_quanji");
    },
    async cost(event2, trigger2, player2) {
      const result2 = await player2.chooseButtonTarget({
        createDialog: [get.prompt(event2.skill), player2.getExpansions("gz_ol_quanji")],
        selectButton: [1, Infinity],
        filterTarget: true,
        allowChooseAll: true,
        ai1(card) {
          return get.value(card);
        },
        ai2(target2) {
          const cards2 = ui.selected.cards;
          if (!(cards2 == null ? void 0 : cards2.length)) {
            return 0;
          }
          const vals = cards2.reduce((sum, card) => {
            return sum + get.value(card, target2);
          }, 0);
          if (target2 != player2 && target2.countCards("h") + cards2.length > player2.countCards("h")) {
            return vals + get.damageEffect(target2, player2, player2);
          }
          return vals;
        }
      }).forResult();
      if (result2.bool) {
        event2.result = {
          bool: true,
          cards: result2.links,
          targets: result2.targets
        };
      }
    },
    async content(event2, trigger2, player2) {
      const {
        cards: cards2,
        targets: [target2]
      } = event2;
      await target2.gain(cards2, "give", player2);
      if (target2.countCards("h") > player2.countCards("h")) {
        await target2.damage();
      }
    }
  },
  gz_yaopan: {
    audio: 2,
    viceSkill: true,
    init(player2) {
      player2.checkViceSkill("gz_yaopan");
    },
    trigger: {
      global: "phaseEnd"
    },
    filter(event2, player2) {
      let targets2 = game.getGlobalHistory("everything", (evt) => {
        var _a;
        if (evt.name !== "dying" || evt.player === player2) {
          return false;
        }
        return ((_a = evt.reason) != null ? _a : {}).source === player2;
      }).map((evt) => evt.player);
      return targets2.some((target2) => !player2.getStorage("gz_yaopan_used").includes(target2));
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2(event2.skill), (card, player3, target2) => {
        return player3 == target2 || player3.isFriendOf(target2);
      }).set("ai", (target2) => {
        return get.attitude(get.player(), target2);
      }).forResult();
    },
    async content(event2, trigger2, player2) {
      player2.addSkill("gz_yaopan_used");
      player2.markAuto(
        "gz_yaopan_used",
        game.getGlobalHistory("everything", (evt) => {
          var _a;
          if (evt.name !== "dying" || evt.player === player2) {
            return false;
          }
          return ((_a = evt.reason) != null ? _a : {}).source === player2;
        }).map((evt) => evt.player)
      );
      const target2 = event2.targets[0];
      const result2 = target2 == player2 ? {
        bool: false
      } : await target2.chooseBool(`\u662F\u5426\u4E0E${get.translation(player2)}\u4EA4\u6362\u526F\u5C06\uFF1F`).set("choice", Math.random() > 0.5).forResult();
      if (result2.bool) {
        await player2.transCharacter(target2);
      }
      const targetx = result2.bool ? target2 : player2, cards2 = targetx == null ? void 0 : targetx.getExpansions("gz_ol_quanji");
      if (cards2.length) {
        if (targetx) {
          await targetx.gain(cards2, "give", player2);
        } else {
          await player2.loseToDiscardpile(cards2);
        }
      }
      if (targetx) {
        const next = targetx.insertPhase();
        next.phaseList = ["phaseUse"];
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //国战典藏2024-2025，启动！
  //国战限定
  //卑弥呼
  gzguishu: {
    audio: "bmcanshi",
    enable: "phaseUse",
    filter(event2, player2) {
      return player2.countCards("hs", { suit: "spade" }) > 0;
    },
    chooseButton: {
      dialog(event2, player2) {
        var list = ["yuanjiao", "zhibi"];
        for (var i = 0; i < list.length; i++) {
          list[i] = ["\u9526\u56CA", "", list[i]];
        }
        return ui.create.dialog("\u9B3C\u672F", [list, "vcard"]);
      },
      filter(button, player2) {
        var name = button.link[2];
        if (player2.storage.gzguishu_used == 1 && name == "yuanjiao") {
          return false;
        }
        if (player2.storage.gzguishu_used == 2 && name == "zhibi") {
          return false;
        }
        return lib.filter.filterCard({ name }, player2, _status.event.getParent());
      },
      check(button) {
        var player2 = _status.event.player;
        if (button.link == "yuanjiao") {
          return 3;
        }
        if (button.link == "zhibi") {
          if (player2.countCards("hs", { suit: "spade" }) > 2) {
            return 1;
          }
          return 0;
        }
      },
      backup(links, player2) {
        return {
          audio: "bmcanshi",
          filterCard: { suit: "spade" },
          position: "hs",
          popname: true,
          ai(card) {
            return 6 - get.value(card);
          },
          viewAs: { name: links[0][2] },
          precontent() {
            player2.addTempSkill("gzguishu_used");
            player2.storage.gzguishu_used = ["yuanjiao", "zhibi"].indexOf(event.result.card.name) + 1;
          }
        };
      },
      prompt(links, player2) {
        return "###\u9B3C\u672F###\u5C06\u4E00\u5F20\u9ED1\u6843\u624B\u724C\u5F53\u4F5C\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    ai: {
      order: 4,
      result: { player: 1 },
      threaten: 2
    },
    subSkill: {
      backup: {},
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  gzyuanyu: {
    inherit: "hmkyuanyu",
    filter(event2, player2) {
      var _a;
      return !((_a = event2.source) == null ? void 0 : _a.inRange(player2));
    },
    content() {
      trigger.num--;
    },
    ai: {
      effect: {
        target(card, player2, target2) {
          if (player2.hasSkillTag("jueqing", false, target2)) {
            return;
          }
          if (player2.inRange(target2)) {
            return;
          }
          const num2 = get.tag(card, "damage");
          if (num2) {
            if (num2 > 1) {
              return 0.5;
            }
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  //伏完
  gzmoukui: {
    audio: "moukui",
    trigger: { player: "useCardToPlayered" },
    filter(event2, player2) {
      var _a;
      return ((_a = event2.card) == null ? void 0 : _a.name) == "sha";
    },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      var list = ["\u9009\u9879\u4E00"];
      if (trigger.target.countDiscardableCards(player, "he") > 0) {
        list.push("\u9009\u9879\u4E8C");
      }
      list.push("\u80CC\u6C34\uFF01");
      list.push("cancel2");
      player.chooseControl(list).set("choiceList", ["\u6478\u4E00\u5F20\u724C", "\u5F03\u7F6E" + get.translation(trigger.target) + "\u7684\u4E00\u5F20\u724C", "\u80CC\u6C34\uFF01\u4F9D\u6B21\u6267\u884C\u4EE5\u4E0A\u4E24\u9879\u3002\u7136\u540E\u82E5\u6B64\u3010\u6740\u3011\u672A\u5BF9\u5176\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u5176\u5F03\u7F6E\u4F60\u7684\u4E00\u5F20\u724C\u3002"]).set("prompt", get.prompt(event.name, trigger.target)).setHiddenSkill(event.name);
      "step 1";
      if (result.control != "cancel2") {
        var target2 = trigger.target;
        player.logSkill(event.name, target2);
        if (result.control == "\u9009\u9879\u4E00" || result.control == "\u80CC\u6C34\uFF01") {
          player.draw();
        }
        if (result.control == "\u9009\u9879\u4E8C" || result.control == "\u80CC\u6C34\uFF01") {
          player.discardPlayerCard(target2, true, "he");
        }
        if (result.control == "\u80CC\u6C34\uFF01") {
          player.addTempSkill(event.name + "_effect");
          var evt = trigger.getParent();
          if (!evt[event.name + "_effect"]) {
            evt[event.name + "_effect"] = [];
          }
          evt[event.name + "_effect"].add(target2);
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event2, player2) {
          var _a;
          return (_a = event2.gzmoukui_effect) == null ? void 0 : _a.some((current) => {
            return current.isIn() && !current.hasHistory("damage", (evt) => evt.card == event2.card);
          });
        },
        forced: true,
        popup: false,
        content() {
          var list = trigger.gzmoukui_effect.filter((current) => {
            return current.isIn() && !current.hasHistory("damage", (evt) => evt.card == trigger.card);
          }).sortBySeat();
          for (var i of list) {
            i.discardPlayerCard(player, true, "he").boolline = true;
          }
        }
      }
    }
  },
  //南华老仙
  gzjinghe_new: {
    inherit: "gzjinghe",
    filter: () => true,
    filterCard: () => false,
    selectCard: -1,
    filterTarget: true,
    selectTarget: 1,
    usable: 1,
    async content(event2, trigger2, player2) {
      var _a;
      const target2 = event2.targets[0];
      const skill = (_a = get.info(event2.name).derivation) == null ? void 0 : _a.randomGet();
      if (!skill) {
        return;
      }
      const cardname = "gzrejinghe_" + skill;
      const videoId = lib.status.videoId++;
      lib.card[cardname] = {
        fullimage: true,
        image: "character:re_nanhualaoxian"
      };
      lib.translate[cardname] = get.translation(skill);
      game.broadcastAll(
        function(player3, id, card) {
          ui.create.dialog(get.translation(player3) + "\u53D1\u52A8\u4E86\u3010\u7ECF\u5408\u3011", [[card], "card"]).videoId = id;
        },
        player2,
        videoId,
        game.createCard(cardname, " ", " ")
      );
      await game.delay(3);
      game.broadcastAll("closeDialog", videoId);
      player2.addTempSkill("gzjinghe_new_clear", { player: "phaseBegin" });
      target2.addAdditionalSkills("gzjinghe_new_" + player2.playerid, skill);
      target2.popup(skill);
    },
    subSkill: {
      clear: {
        charlotte: true,
        onremove(player2) {
          game.countPlayer((current) => current.removeAdditionalSkills("gzjinghe_new_" + player2.playerid));
        }
      }
    }
  },
  //凌操
  gzdujin: {
    audio: "dujin",
    inherit: "dujin",
    filter(event2, player2) {
      return !event2.numFixed;
    },
    content() {
      trigger.num += Math.floor(player.countCards("e") / 2) + 1;
    },
    group: "gzdujin_first",
    subSkill: {
      first: {
        audio: "dujin",
        trigger: { player: "showCharacterEnd" },
        filter(event2, player2) {
          if (game.getAllGlobalHistory(
            "everything",
            (evt) => {
              return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("gzdujin"));
            },
            event2
          ).indexOf(event2) != 0) {
            return false;
          }
          return game.getAllGlobalHistory("everything", (evt) => {
            return evt.name == "showCharacter" && evt.player.isFriendOf(player2);
          })[0].player == player2;
        },
        forced: true,
        locked: false,
        content() {
          player.addMark("xianqu_mark", 1);
        }
      }
    }
  },
  //王基
  gzqizhi: {
    audio: "qizhi",
    inherit: "qizhi",
    usable: 4
  },
  gzjinqu: {
    audio: "jinqu",
    trigger: { player: "phaseJieshuBegin" },
    check(event2, player2) {
      return player2.getHistory("custom", (evt) => {
        return evt.gzqizhi == true;
      }).length >= player2.countCards("h");
    },
    prompt(event2, player2) {
      var num2 = player2.getHistory("custom", (evt) => {
        return evt.gzqizhi == true;
      }).length;
      return "\u8FDB\u8D8B\uFF1A\u662F\u5426\u6478\u4E24\u5F20\u724C\u5E76\u5C06\u624B\u724C\u5F03\u7F6E\u81F3" + get.cnNumber(num2) + "\u5F20\uFF1F";
    },
    async content(event2, trigger2, player2) {
      await player2.draw(2);
      let dh = player2.countCards("h") - player2.getHistory("custom", (evt) => {
        return evt.gzqizhi == true;
      }).length;
      if (dh > 0) {
        await player2.chooseToDiscard(dh, true, "allowChooseAll");
      }
    },
    ai: { combo: "gzqizhi" }
  },
  //徐荣
  gzxionghuo: {
    audio: "xinfu_xionghuo",
    enable: "phaseUse",
    filter(event2, player2) {
      return player2.countMark("gzxionghuo_used") < 3;
    },
    filterTarget(card, player2, target2) {
      return target2.isEnemyOf(player2);
    },
    usable: 1,
    content() {
      player.addSkill("gzxionghuo_used");
      player.addMark("gzxionghuo_used", 1, false);
      player.addSkill("gzxionghuo_effect");
      const targets2 = player.getStorage("gzxionghuo_effect").slice().concat([target]);
      player.setStorage("gzxionghuo_effect", targets2, true);
    },
    ai: {
      order: 9,
      result: { target: -1 }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5DF2\u53D1\u52A8\u8FC7#\u6B21" }
      },
      effect: {
        charlotte: true,
        intro: { content: "\u5DF2\u6307\u5B9A$" },
        trigger: {
          source: "damageBegin1",
          global: "phaseUseBegin"
        },
        filter(event2, player2) {
          if (!player2.getStorage("gzxionghuo_effect").includes(event2.player)) {
            return false;
          }
          return event2.name === "phaseUse" || event2.card && !player2.hasHistory("sourceDamage", (evt) => evt.player === event2.player);
        },
        forced: true,
        logTarget: "player",
        async content(event2, trigger2, player2) {
          let num2 = player2.getStorage("gzxionghuo_effect").filter((i) => i === trigger2.player).length;
          if (trigger2.name === "damage") {
            trigger2.num += num2;
          } else {
            const target2 = trigger2.player;
            while (player2.getStorage("gzxionghuo_effect").includes(target2)) {
              player2.unmarkAuto("gzxionghuo_effect", [target2]);
            }
            while (num2 > 0) {
              num2--;
              switch (get.rand(1, 3)) {
                case 1:
                  player2.line(target2, "fire");
                  await target2.damage(1, "fire");
                  target2.addTempSkill("xinfu_xionghuo_disable");
                  target2.markAuto("xinfu_xionghuo_disable", [player2]);
                  break;
                case 2:
                  player2.line(target2, "water");
                  await target2.loseHp();
                  target2.addTempSkill("xinfu_xionghuo_low");
                  target2.addMark("xinfu_xionghuo_low", 1, false);
                  break;
                case 3:
                  player2.line(target2, "green");
                  for (const pos of ["e", "h"]) {
                    await player2.gainPlayerCard(target2, pos, true);
                  }
                  break;
              }
            }
          }
        }
      }
    }
  },
  //向郎
  gzkanji: {
    audio: "dckanji",
    inherit: "dckanji",
    usable: 1,
    async content(event2, trigger2, player2) {
      await player2.showHandcards();
      const suits = player2.getCards("h").slice().map((card) => get.suit(card, player2)).unique();
      if (suits.length == player2.countCards("h")) {
        event2.suitsLength = suits.length;
        player2.addTempSkill("gzkanji_check");
        await player2.draw(2);
      }
    },
    subSkill: {
      check: {
        charlotte: true,
        trigger: { player: "gainAfter" },
        filter(event2, player2) {
          if (event2.getParent(2).name != "gzkanji") {
            return false;
          }
          const len = event2.getParent(2).suitsLength;
          const suits = player2.getCards("h").slice().map((card) => get.suit(card, player2)).unique();
          return suits.length >= 4 && len < 4;
        },
        forced: true,
        popup: false,
        content() {
          player.addTempSkill("gzkanji_hand");
          player.addMark("gzkanji_hand", 4, false);
        }
      },
      hand: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" },
        mod: {
          maxHandcard(player2, num2) {
            return num2 + player2.countMark("gzkanji_hand");
          }
        }
      }
    }
  },
  //滕胤
  gzchenjian: {
    audio: "chenjian",
    trigger: { player: "phaseZhunbeiBegin" },
    content() {
      "step 0";
      var cards2 = get.cards(3);
      event.cards = cards2;
      player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u9648\u89C1\u3011");
      "step 1";
      var list = [];
      if (player.countCards("he", (i) => {
        return lib.filter.cardDiscardable(i, player, "gzchenjian");
      })) {
        list.push("\u9009\u9879\u4E00");
      }
      if (event.cards.some((i) => {
        return player.hasUseTarget(i);
      })) {
        list.push("\u9009\u9879\u4E8C");
      }
      if (list.length === 1) {
        event._result = { control: list[0] };
      } else if (list.length > 1) {
        player.chooseControl(list).set("choiceList", ["\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4E0E\u4F60\u5F03\u7F6E\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C", "\u4F7F\u7528" + get.translation(event.cards) + "\u4E2D\u7684\u4E00\u5F20\u724C"]).set("prompt", "\u9648\u89C1\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => {
          let player2 = _status.event.player, cards3 = _status.event.getParent().cards;
          if (cards3.some((i) => {
            return player2.getUseValue(i) > 0;
          })) {
            return "\u9009\u9879\u4E8C";
          }
          return "\u9009\u9879\u4E00";
        });
      } else {
        event.finish();
      }
      "step 2";
      event.choosed = result.control;
      if (result.control === "cancel2") {
        event.finish();
      } else if (result.control === "\u9009\u9879\u4E8C") {
        event.goto(6);
      }
      "step 3";
      if (player.countCards("he", (i) => {
        return lib.filter.cardDiscardable(i, player, "chenjian");
      })) {
        player.chooseToDiscard("he", true).set("ai", function(card) {
          let evt = _status.event.getParent(), val = evt.player.countMark("chenjian") < 2 ? 0 : -get.value(card), suit2 = get.suit(card);
          for (let i of evt.cards) {
            if (get.suit(i, false) == suit2) {
              val += get.value(i, "raw");
            }
          }
          return val;
        }).set("prompt", "\u9648\u89C1\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(event.cards) + "\u4E2D\u82B1\u8272\u4E0E\u4E4B\u76F8\u540C\u7684\u724C" + (event.goon ? "\uFF1F" : ""));
      } else if (event.choosed === "\u9009\u9879\u4E00") {
        event.goto(6);
      } else {
        event.finish();
      }
      "step 4";
      if (result.bool) {
        var suit = get.suit(result.cards[0], player);
        var cards22 = event.cards.filter(function(i) {
          return get.suit(i, false) == suit;
        });
        if (cards22.length) {
          event.cards2 = cards22;
          player.chooseTarget(true, "\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(cards22)).set("ai", function(target3) {
            var att = get.attitude(_status.event.player, target3);
            if (att > 0) {
              return att + Math.max(0, 5 - target3.countCards("h"));
            }
            return att;
          });
        } else {
          event.finish();
        }
      } else {
        event.finish();
      }
      "step 5";
      if (result.bool) {
        var target2 = result.targets[0];
        player.line(target2, "green");
        target2.gain(event.cards2, "gain2");
      }
      event.finish();
      "step 6";
      var cards22 = cards2.filter(function(i) {
        return player.hasUseTarget(i);
      });
      if (cards22.length) {
        player.chooseButton(["\u9648\u89C1\uFF1A" + (event.goon ? "\u662F\u5426" : "\u8BF7") + "\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C" + (event.goon ? "\uFF1F" : ""), cards22], !event.goon).set("ai", function(button) {
          return player.getUseValue(button.link);
        });
      } else {
        event.finish();
      }
      "step 7";
      if (result.bool) {
        player.chooseUseTarget(true, result.links[0], false);
      }
    }
  },
  gzxixiu: {
    audio: "xixiu",
    trigger: {
      player: "loseBegin",
      target: "useCardToTargeted"
    },
    filter(event2, player2) {
      if (event2.name === "lose") {
        if (event2.type != "discard" || event2.getlx === false) {
          return false;
        }
        if (event2.getParent(2).player === player2 || player2.countCards("e") !== 1) {
          return false;
        }
        return event2.cards.includes(player2.getCards("e")[0]);
      }
      if (player2 == event2.player || !player2.countCards("e")) {
        return false;
      }
      var suit = get.suit(event2.card, false);
      if (suit == "none") {
        return false;
      }
      return player2.hasCard(function(card) {
        return get.suit(card, player2) == suit;
      }, "e");
    },
    forced: true,
    content() {
      if (trigger.name === "lose") {
        trigger.cards.remove(player.getCards("e")[0]);
      } else {
        player.draw();
      }
    },
    ai: {
      effect: {
        target_use(card, player2, target2) {
          if (typeof card == "object" && player2 != target2) {
            var suit = get.suit(card);
            if (suit == "none") {
              return;
            }
            if (player2.hasCard(function(card2) {
              return get.suit(card2, player2) == suit;
            }, "e")) {
              return [1, 0.08];
            }
          }
        }
      }
    }
  },
  //潘淑
  gzyaner: {
    audio: "yaner",
    inherit: "yaner",
    prompt2: "\u4E0E\u8BE5\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C",
    content() {
      game.asyncDraw([_status.currentPhase, player]);
    }
  },
  //曹真
  gzsidi: {
    audio: "sidi",
    trigger: { player: "damageEnd" },
    filter(event2, player2) {
      if (!player2.hasCard((card) => {
        if (get.position(card) === "h" && _status.connectMode) {
          return true;
        }
        return !player2.getExpansions("gzsidi").some((cardx) => get.type2(cardx) === get.type2(card));
      }, "he")) {
        return false;
      }
      return player2.isFriendOf(event2.player);
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseCard(
        get.prompt("gzsidi"),
        (card, player3) => {
          return !player3.getExpansions("gzsidi").some((cardx) => get.type2(cardx) === get.type2(card));
        },
        "\u5C06\u4E00\u5F20\u4E0E\u6B66\u5C06\u724C\u4E0A\u7684\u201C\u9A6D\u201D\u7C7B\u522B\u5747\u4E0D\u540C\u7684\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A",
        "he"
      ).set("ai", (card) => {
        return 6 - get.value(card);
      }).forResult();
    },
    content() {
      player.addToExpansion(event.cards, player, "give").gaintag.add("gzsidi");
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    marktext: "\u9A6D",
    onremove(player2, skill) {
      const cards2 = player2.getExpansions(skill);
      if (cards2.length) {
        player2.loseToDiscardpile(cards2);
      }
    },
    group: "gzsidi_effect",
    subSkill: {
      effect: {
        audio: "sidi",
        trigger: { global: "phaseBegin" },
        filter(event2, player2) {
          if (!event2.player.isEnemyOf(player2)) {
            return false;
          }
          return player2.getExpansions("gzsidi").length;
        },
        async cost(event2, trigger2, player2) {
          var _a, _b;
          event2.result = await player2.chooseButton(["###" + get.prompt("sidi", trigger2.player) + '###<div class="text center">\u5C06\u81F3\u591A\u4E09\u5F20\u201C\u9A6D\u201D\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u6267\u884C\u7B49\u91CF\u6761\u6548\u679C</div>', player2.getExpansions("gzsidi")], [1, 3]).set("ai", (button) => {
            const player3 = get.player(), target2 = get.event().getTrigger().player;
            if (get.attitude(player3, target2) >= 0) {
              return 0;
            }
            return ["equip", "trick", "basic"].indexOf(get.type2(button.link)) + 2;
          }).forResult();
          if (((_a = event2.result) == null ? void 0 : _a.bool) && ((_b = event2.result.links) == null ? void 0 : _b.length)) {
            event2.result.cards = event2.result.links;
          }
        },
        logTarget: "player",
        async content(event2, trigger2, player2) {
          const cards2 = event2.cards, target2 = trigger2.player;
          await player2.loseToDiscardpile(cards2);
          let num2 = cards2.length, result2;
          let list = cards2.slice().map((i) => get.type2(i, false));
          if (num2 !== 3) {
            list.add("cancel2");
          }
          result2 = await player2.chooseControl(list).set("ai", () => {
            return get.event().controls.randomGet();
          }).set("prompt", (num2 === 3 ? "" : "\u662F\u5426") + "\u5C01\u7981\u5176\u672C\u56DE\u5408\u4E00\u79CD\u7C7B\u522B\u7684\u724C" + (num2 === 3 ? "" : "\uFF1F\uFF08\u8FD8\u53EF\u9009\u62E9" + num2 + "\u6B21\uFF09")).forResult();
          if (result2.control !== "cancel2") {
            num2--;
            player2.popup(result2.control);
            game.log(player2, "\u9009\u62E9\u4E86", "#g" + get.translation(result2.control));
            target2.addTempSkill("gzsidi_ban");
            target2.markAuto("gzsidi_ban", [result2.control]);
            if (!num2) {
              return event2.finish();
            }
          }
          let skills = target2.getStockSkills(null, true);
          if (skills.length) {
            if (num2 !== 2) {
              skills.add("cancel2");
            }
            result2 = await player2.chooseControl(skills).set("ai", () => {
              return get.event().controls.randomGet();
            }).set("prompt", (num2 === 2 ? "" : "\u662F\u5426") + "\u5C01\u7981\u5176\u660E\u7F6E\u6B66\u5C06\u724C\u4E0A\u7684\u4E00\u4E2A\u6280\u80FD" + (num2 === 3 ? "" : "\uFF1F\uFF08\u8FD8\u53EF\u9009\u62E9" + num2 + "\u6B21\uFF09")).forResult();
            if (result2.control !== "cancel2") {
              num2--;
              player2.popup(result2.control);
              game.log(player2, "\u9009\u62E9\u4E86", "#g" + get.translation(result2.control));
              target2.addTempSkill("gzsidi_disable");
              target2.disableSkill("gzsidi_disable", result2.control);
              if (!num2) {
                return event2.finish();
              }
            }
          }
          if (game.hasPlayer((target3) => target3 !== player2 && target3.isDamaged() && target3.isFriendOf(player2))) {
            result2 = await player2.chooseTarget("\u662F\u5426\u4EE4\u4E00\u540D\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F", (card, player3, target3) => {
              return target3 !== player3 && target3.isDamaged() && target3.isFriendOf(player3);
            }).set("ai", (target3) => {
              const player3 = get.player();
              return get.recoverEffect(target3, player3, player3);
            }).forResult();
            if (result2.bool) {
              player2.line(result2.targets[0]);
              await result2.targets[0].recover();
            }
          }
        }
      },
      ban: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u4E0D\u80FD\u4F7F\u7528$\u724C" },
        mod: {
          cardEnabled(card, player2) {
            if (player2.getStorage("gzsidi_ban").includes(get.type2(card))) {
              var hs = player2.getCards("h"), cards2 = [card];
              if (Array.isArray(card.cards)) {
                cards2.addArray(card.cards);
              }
              for (var i of cards2) {
                if (hs.includes(i)) {
                  return false;
                }
              }
            }
          },
          cardSavable(card, player2) {
            if (player2.getStorage("gzsidi_ban").includes(get.type2(card))) {
              var hs = player2.getCards("h"), cards2 = [card];
              if (Array.isArray(card.cards)) {
                cards2.addArray(card.cards);
              }
              for (var i of cards2) {
                if (hs.includes(i)) {
                  return false;
                }
              }
            }
          }
        }
      },
      disable: {
        charlotte: true,
        onremove(player2, skill) {
          player2.enableSkill(skill);
        }
      }
    }
  },
  //甘夫人
  //徐盛
  //陆逊
  //臧霸
  gzshushen_new: {
    audio: "shushen",
    trigger: { player: "recoverEnd" },
    getIndex: (event2) => event2.num || 1,
    preHidden: true,
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2("gzshushen_new"), lib.filter.notMe).set("ai", (target2) => {
        const player3 = get.player();
        return get.effect(target2, { name: "draw" }, player3, player3) * (1 + !target2.countCards("h"));
      }).setHiddenSkill("gzshushen_new").forResult();
    },
    content() {
      event.targets[0].draw(event.targets[0].countCards("h") ? 1 : 2);
    },
    ai: {
      threaten: 0.8,
      expose: 0.1
    }
  },
  //徐盛
  gzyicheng_new: {
    audio: "yicheng",
    trigger: { global: ["useCardToPlayered", "useCardToTargeted"] },
    filter(event2, player2, name) {
      const bool = name === "useCardToPlayered";
      if (bool && !event2.isFirstTarget) {
        return false;
      }
      return event2.card.name == "sha" && event2[bool ? "player" : "target"].isFriendOf(player2);
    },
    logTarget(event2, player2, name) {
      return event2[name === "useCardToPlayered" ? "player" : "target"];
    },
    async content(event2, trigger2, player2) {
      await event2.targets[0].draw();
      await event2.targets[0].chooseToDiscard("he", true);
    }
  },
  //陆逊
  gzduoshi: {
    audio: "duoshi",
    trigger: { player: "phaseUseBegin" },
    filter(event2, player2) {
      return player2.hasUseTarget(new lib.element.VCard({ name: "yiyi", isCard: true }));
    },
    direct: true,
    preHidden: true,
    content() {
      player.chooseUseTarget(get.prompt2(event.name), new lib.element.VCard({ name: "yiyi", isCard: true }), false).set("hiddenSkill", event.name).logSkill = event.name;
    }
  },
  //臧霸
  gzhengjiang: {
    audio: "hengjiang",
    trigger: { player: "damageEnd" },
    preHidden: true,
    check(event2, player2) {
      return get.attitude(player2, _status.currentPhase) < 0 || !_status.currentPhase.needsToDiscard(2);
    },
    filter(event2) {
      return _status.currentPhase && _status.currentPhase.isIn() && event2.num > 0;
    },
    logTarget() {
      return _status.currentPhase;
    },
    content() {
      const source = _status.currentPhase;
      const num2 = Math.max(source.countVCards("e"), 1);
      if (source.hasSkill("gzhengjiang_effect")) {
        source.storage.gzhengjiang_effect += num2;
        source.storage.gzhengjiang3.add(player);
        source.updateMarks();
      } else {
        source.storage.gzhengjiang3 = [player];
        source.storage.gzhengjiang_effect = num2;
        source.addTempSkill("gzhengjiang_effect");
      }
    },
    ai: { maixie_defend: true },
    subSkill: {
      effect: {
        mark: true,
        charlotte: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650-#" },
        mod: {
          maxHandcard(player2, num2) {
            return num2 - player2.storage.gzhengjiang_effect;
          }
        },
        onremove(player2) {
          delete player2.storage.gzhengjiang_effect;
          delete player2.storage.gzhengjiang3;
        },
        trigger: { player: "phaseDiscardEnd" },
        filter(event2, player2) {
          var _a;
          if ((_a = event2.cards) == null ? void 0 : _a.length) {
            return false;
          }
          return player2.storage.gzhengjiang3.some((target2) => (target2 == null ? void 0 : target2.isIn()) && target2.countCards("h") < target2.maxHp);
        },
        forced: true,
        popup: false,
        async content(event2, trigger2, player2) {
          const players = player2.storage.gzhengjiang3;
          for (var i = 0; i < players.length; i++) {
            const target2 = players[i];
            if (target2.isIn() && target2.countCards("h") < target2.maxHp) {
              target2.logSkill("gzhengjiang", player2);
              await target2.drawTo(target2.maxHp);
            }
          }
        }
      }
    }
  },
  //宗预
  gzchengshang: {
    audio: "chengshang",
    trigger: { player: "useCardAfter" },
    filter(event2, player2) {
      var _a;
      if (player2.hasHistory("sourceDamage", (evt) => evt.card === event2.card)) {
        return false;
      }
      return (_a = event2.targets) == null ? void 0 : _a.some((i) => i.isIn() && i.countCards("he"));
    },
    usable: 1,
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2("gzchengshang"), (card, player3, target2) => {
        return get.event().getTrigger().targets.includes(target2) && target2.countCards("he");
      }).set("ai", (target2) => {
        if (_status.event.player === target2) {
          return 0;
        }
        var att = get.attitude(_status.event.player, target2);
        if (att > 0) {
          return Math.sqrt(att) / 10;
        }
        return 5 - att;
      }).forResult();
    },
    async content(event2, trigger2, player2) {
      var _a;
      const result2 = await event2.targets[0].chooseToGive(player2, "he", true, `\u627F\u8D4F\uFF1A\u4EA4\u7ED9${get.translation(player2)}\u4E00\u5F20\u724C\uFF0C\u82E5\u4E3A${get.translation(trigger2.card.suit)}${get.strNumber(trigger2.card.number)}\u5219${get.translation(player2)}\u5931\u53BB\u6B64\u6280\u80FD`).set("ai", (card) => {
        const player3 = get.player(), source = get.event().getParent().player, cardx = get.event().getTrigger().card;
        if (get.suit(card) === get.suit(cardx) && get.number(card) === get.number(cardx)) {
          return 1145141919810 * get.sgn(-get.attitude(player3, source));
        }
        return -get.value(card);
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length)) {
        const card = result2.cards[0];
        if (get.suit(card) === get.suit(trigger2.card) && get.number(card) === get.number(trigger2.card)) {
          await player2.removeSkills("gzchengshang");
        }
      }
    }
  },
  //官盗2023
  fakexiaoguo: {
    audio: "xiaoguo",
    audioname2: { gz_jun_caocao: "jianan_xiaoguo" },
    trigger: { global: "phaseZhunbeiBegin" },
    filter(event2, player2) {
      return event2.player != player2 && player2.countCards("h", (card) => {
        if (_status.connectMode) {
          return true;
        }
        return get.type(card) == "basic" && lib.filter.cardDiscardable(card, player2);
      });
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseToDiscard(
        get.prompt2("fakexiaoguo", trigger2.player),
        (card, player3) => {
          return get.type(card) == "basic";
        },
        [1, Infinity]
      ).set("complexSelect", true).set("ai", (card) => {
        const player3 = get.event().player, target2 = get.event().getTrigger().player;
        const effect = get.damageEffect(target2, player3, player3);
        const cards2 = target2.getCards("e", (card2) => get.attitude(player3, target2) * get.value(card2, target2) < 0);
        if (effect <= 0 && !cards2.length) {
          return 0;
        }
        if (ui.selected.cards.length > cards2.length - (effect <= 0 ? 1 : 0)) {
          return 0;
        }
        return 1 / (get.value(card) || 0.5);
      }).set("logSkill", ["fakexiaoguo", trigger2.player]).setHiddenSkill("fakexiaoguo").forResult();
    },
    popup: false,
    preHidden: true,
    async content(event2, trigger2, player2) {
      const num2 = trigger2.player.countCards("e"), num22 = event2.cards.length;
      await player2.discardPlayerCard(trigger2.player, "e", num22, true);
      if (num22 > num2) {
        await trigger2.player.damage();
      }
    }
  },
  fakeduanbing: {
    audio: "duanbing",
    inherit: "reduanbing",
    preHidden: ["fakeduanbing_sha"],
    group: ["fakeduanbing", "fakeduanbing_sha"],
    subSkill: {
      sha: {
        audio: "duanbing",
        trigger: { player: "useCardToPlayered" },
        filter(event2, player2) {
          return event2.card.name == "sha" && !event2.getParent().directHit.includes(event2.target) && event2.targets.length == 1;
        },
        forced: true,
        logTarget: "target",
        content() {
          var id = trigger.target.playerid;
          var map = trigger.getParent().customArgs;
          if (!map[id]) {
            map[id] = {};
          }
          if (typeof map[id].shanRequired == "number") {
            map[id].shanRequired++;
          } else {
            map[id].shanRequired = 2;
          }
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player2, tag, arg) {
            if (!arg || !arg.card || !arg.target || arg.card.name != "sha" || arg.target.countCards("h", "shan") > 1 || get.distance(player2, arg.target) > 1) {
              return false;
            }
          }
        }
      }
    }
  },
  fakeduoshi: {
    audio: "duoshi",
    global: "fakeduoshi_global",
    subSkill: {
      global: {
        audio: "duoshi",
        forceaudio: true,
        enable: "phaseUse",
        filter(event2, player2) {
          const info = get.info("fakeduoshi").subSkill.global;
          return game.hasPlayer((target2) => {
            return info.filterTarget(null, player2, target2);
          }) && player2.countCards("hs", (card) => {
            return info.filterCard(card, player2);
          });
        },
        filterTarget(card, player2, target2) {
          return target2.hasSkill("fakeduoshi") && !target2.isTempBanned("fakeduoshi") && target2.isFriendOf(player2);
        },
        filterCard(card, player2) {
          if (!game.checkMod(card, player2, "unchanged", "cardEnabled2", player2)) {
            return false;
          }
          return get.color(card) == "red" && player2.hasUseTarget(get.autoViewAs({ name: "yiyi" }, [card]));
        },
        discard: false,
        lose: false,
        delay: false,
        line: false,
        prompt: "\u9009\u62E9\u4E00\u5F20\u7EA2\u8272\u624B\u724C\u5F53\u4F5C\u3010\u4EE5\u9038\u5F85\u52B3\u3011\u4F7F\u7528\uFF0C\u5E76\u9009\u62E9\u4E00\u540D\u62E5\u6709\u3010\u5EA6\u52BF\u3011\u7684\u89D2\u8272",
        async content(event2, trigger2, player2) {
          const target2 = event2.target;
          target2.tempBanSkill("fakeduoshi", "roundStart", false);
          let result2 = await player2.chooseUseTarget(true, { name: "yiyi" }, event2.cards).forResult();
          if (result2.bool && result2.targets.length && target2.isNotMajor()) {
            const num2 = result2.targets.length, str = "\u5C06" + get.cnNumber(num2) + "\u5F20\u624B\u724C\u5F53\u4F5C\u4E0D\u53EF\u88AB\u54CD\u5E94\u7684\u3010\u706B\u70E7\u8FDE\u8425\u3011\u4F7F\u7528\uFF1F";
            const { bool, targets: targets2 } = await player2.chooseTarget("\u662F\u5426\u4EE4\u4E00\u540D\u53CB\u65B9\u89D2\u8272" + str, (card, player3, target3) => {
              return target3.isFriendOf(player3) && target3.countCards("h", (card2) => {
                if (!target3.hasUseTarget(get.autoViewAs({ name: "huoshaolianying" }, [card2]))) {
                  return false;
                }
                return target3 != player3 || game.checkMod(card2, player3, "unchanged", "cardEnabled2", player3);
              }) >= get.event().num;
            }).set("num", num2).set("ai", (target3) => {
              return target3.getUseValue(new lib.element.VCard({ name: "huoshaolianying", isCard: true }));
            }).forResult();
            if (bool) {
              player2.line(targets2[0]);
              game.broadcastAll((num3) => {
                lib.skill.fakeduoshi_backup.selectCard = num3;
                lib.skill.fakeduoshi.subSkill.backup.selectCard = num3;
              }, num2);
              await targets2[0].chooseToUse().set("openskilldialog", "\u5EA6\u52BF\uFF1A\u662F\u5426" + str).set("norestore", true).set("_backupevent", "fakeduoshi_backup").set("custom", {
                add: {},
                replace: { window() {
                } }
              }).set("addCount", false).set("oncard", () => _status.event.directHit.addArray(game.players)).backup("fakeduoshi_backup");
            }
          }
        },
        ai: {
          order(item, player2) {
            const card = new lib.element.VCard({ name: "huoshaolianying", isCard: true });
            return get.order(card, player2) + 0.1;
          },
          result: { target: 1 }
        }
      },
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        position: "hs",
        check(card) {
          return 7 - get.value(card);
        },
        log: false,
        viewAs: { name: "huoshaolianying" }
      }
    }
  },
  fakehanzhan: {
    audio: "hanzhan",
    trigger: {
      player: ["chooseToCompareAfter", "compareMultipleAfter"],
      target: ["chooseToCompareAfter", "compareMultipleAfter"]
    },
    filter(event2, player2) {
      if (event2.preserve) {
        return false;
      }
      const list = [event2.player, event2.target];
      const targets2 = list.slice().filter((i) => (event2.num1 - event2.num2) * get.sgn(0.5 - list.indexOf(i)) <= 0);
      return targets2.some((i) => {
        const target2 = list[1 - list.indexOf(i)];
        return target2.hasCard((card) => {
          return lib.filter.canBeGained(card, i, target2);
        }, "e");
      });
    },
    async cost(event2, trigger2, player2) {
      let users = [];
      const list = [trigger2.player, trigger2.target];
      let targets2 = list.slice().filter((i) => (trigger2.num1 - trigger2.num2) * get.sgn(0.5 - list.indexOf(i)) <= 0);
      targets2 = targets2.filter((i) => {
        const target2 = list[1 - list.indexOf(i)];
        return target2.hasCard((card) => {
          return lib.filter.canBeGained(card, i, target2);
        }, "e");
      }).sortBySeat(player2);
      for (const i of targets2) {
        const aim = list[1 - list.indexOf(i)];
        const { bool } = await i.chooseBool(get.prompt("fakehanzhan"), "\u83B7\u5F97" + get.translation(aim) + "\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C").set(
          "choice",
          aim.hasCard((card) => {
            return get.value(card, aim) * get.attitude(i, aim) < 0;
          }, "e")
        ).forResult();
        if (bool) {
          users.push(i);
        }
      }
      event2.result = { bool: Boolean(users.length), targets: users };
    },
    logLine: false,
    async content(event2, trigger2, player2) {
      const list = [trigger2.player, trigger2.target];
      let targets2 = list.slice().filter((i) => (trigger2.num1 - trigger2.num2) * get.sgn(0.5 - list.indexOf(i)) <= 0);
      targets2 = targets2.filter((i) => {
        const target2 = list[1 - list.indexOf(i)];
        return target2.hasCard((card) => {
          return lib.filter.canBeGained(card, i, target2);
        }, "e");
      }).sortBySeat(player2);
      for (const i of targets2) {
        const aim = list[1 - list.indexOf(i)];
        i.line(aim, "green");
        await i.gainPlayerCard(aim, "e", true);
      }
    }
  },
  fakeshuangxiong: {
    audio: "shuangxiong",
    subfrequent: ["tiandu"],
    group: ["fakeshuangxiong_effect", "fakeshuangxiong_tiandu"],
    subSkill: {
      effect: {
        audio: "shuangxiong1",
        inherit: "shuangxiong1",
        content() {
          player.judge().set("callback", get.info("fakeshuangxiong").subSkill.effect.callback);
          trigger.changeToZero();
        },
        callback() {
          player.addTempSkill("shuangxiong2");
          player.markAuto("shuangxiong2", [event.judgeResult.color]);
        }
      },
      tiandu: {
        audio: "shuangxiong",
        inherit: "tiandu",
        filter(event2, player2) {
          return _status.currentPhase == player2 && get.info("tiandu").filter(event2, player2);
        }
      }
    }
  },
  fakeyicheng: {
    audio: "yicheng",
    inherit: "yicheng",
    async content(event2, trigger2, player2) {
      const target2 = trigger2.target;
      await target2.draw();
      await target2.chooseToUse(function(card) {
        if (get.type(card) != "equip") {
          return false;
        }
        return lib.filter.cardEnabled(card, _status.event.player, _status.event);
      }, "\u7591\u57CE\uFF1A\u662F\u5426\u4F7F\u7528\u88C5\u5907\u724C\uFF1F");
      if (!target2.storage.fakeyicheng) {
        target2.when({ global: "phaseEnd" }).step(async (event3, trigger3, player3) => {
          await player3.chooseToDiscard("he", player3.countMark("fakeyicheng"), true);
          delete player3.storage.fakeyicheng;
        });
      }
      target2.addMark("fakeyicheng", 1, false);
    }
  },
  fakefenming: {
    audio: "fenming",
    enable: "phaseUse",
    filter(event2, player2) {
      return player2.isLinked();
    },
    filterTarget(card, player2, target2) {
      return target2.isLinked();
    },
    selectTarget: -1,
    usable: 1,
    multiline: true,
    multitarget: true,
    async content(event2, trigger2, player2) {
      for (const target2 of event2.targets) {
        if (player2 == target2) {
          await player2.chooseToDiscard(true, "he");
        } else {
          await player2.discardPlayerCard(true, "he", target2);
        }
      }
    },
    ai: {
      order(item, player2) {
        return get.order({ name: "sha" }, player2) + 0.1;
      },
      result: {
        target(player2, target2) {
          return get.sgn(get.attitude(player2, target2)) * get.effect(target2, { name: "guohe_copy2" }, player2, player2);
        }
      }
    }
  },
  fakebaoling: {
    audio: "baoling",
    inherit: "baoling",
    init(player2) {
      player2.checkMainSkill("fakebaoling");
    },
    content() {
      "step 0";
      player.removeCharacter(1);
      "step 1";
      player.gainMaxHp(3);
      player.recover(3);
      "step 2";
      player.addSkills("fakebenghuai");
    },
    derivation: "fakebenghuai"
  },
  fakebenghuai: {
    audio: "benghuai",
    inherit: "benghuai",
    async content(event2, trigger2, player2) {
      const { control } = await player2.chooseControl("\u4F53\u529B", "\u4E0A\u9650", "\u80CC\u6C34\uFF01").set("prompt", "\u5D29\u574F\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", ["\u5931\u53BB1\u70B9\u4F53\u529B", "\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650", "\u80CC\u6C34\uFF01\u4F9D\u6B21\u6267\u884C\u524D\u4E24\u9879\uFF0C\u7136\u540E\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u6478\u724C\u9636\u6BB5"]).set("ai", () => {
        const player3 = get.event().player;
        if (player3.maxHp > 1 && (player3.getHp() == 2 || !player3.countCards("h"))) {
          return "\u80CC\u6C34\uFF01";
        }
        return player3.isDamaged() ? "\u4E0A\u9650" : "\u4F53\u529B";
      }).forResult();
      player2.popup(control);
      game.log(player2, "\u9009\u62E9\u4E86", "#g" + control);
      if (control != "\u4E0A\u9650") {
        await player2.loseHp();
      }
      if (control != "\u4F53\u529B") {
        await player2.loseMaxHp();
      }
      if (control == "\u80CC\u6C34\uFF01") {
        let num2 = trigger2.getParent().num + 1;
        trigger2.getParent().phaseList.splice(num2, 0, `phaseDraw|${event2.name}`);
      }
    }
  },
  fakediaodu: {
    audio: "diaodu",
    inherit: "xindiaodu",
    group: "fakediaodu_use",
    subSkill: {
      use: {
        trigger: { global: "useCard" },
        filter(event2, player2) {
          if (!lib.skill.xindiaodu.isFriendOf(player2, event2.player) || !(event2.targets || []).includes(player2)) {
            return false;
          }
          return (player2 == event2.player || player2.hasSkill("fakediaodu")) && !event2.player.getStorage("fakediaodu_temp").includes(get.type2(event2.card));
        },
        direct: true,
        async content(event2, trigger2, player2) {
          const target2 = trigger2.target, next = target2.chooseBool(get.prompt("fakediaodu"), "\u6478\u4E00\u5F20\u724C\uFF1F");
          if (player2.hasSkill("fakediaodu")) {
            next.set("frequentSkill", "fakediaodu");
          }
          if (player2 == trigger2.player) {
            next.setHiddenSkill("fakediaodu");
          }
          const { bool } = await next.forResult();
          if (bool) {
            player2.logSkill("fakediaodu", target2);
            target2.draw("nodelay");
            target2.addTempSkill("fakediaodu_temp");
            target2.markAuto("fakediaodu_temp", [get.type2(trigger2.card)]);
          }
        }
      },
      temp: {
        charlotte: true,
        onremove: true
      }
    }
  },
  fakeyigui: {
    audio: "yigui",
    hiddenCard(player2, name) {
      if (["shan", "wuxie"].includes(name) || !["basic", "trick"].includes(get.type(name))) {
        return false;
      }
      return lib.inpile.includes(name) && player2.getStorage("fakeyigui").length && !player2.getStorage("fakeyigui2").includes(get.type2(name));
    },
    enable: "chooseToUse",
    filter(event2, player2) {
      if (event2.type == "wuxie" || event2.type == "respondShan") {
        return false;
      }
      const storage = player2.getStorage("fakeyigui"), storage2 = player2.getStorage("fakeyigui2");
      if (!storage.length || storage2.length > 1) {
        return false;
      }
      if (event2.type == "dying") {
        if (storage2.includes("basic")) {
          return false;
        }
        if (!event2.filterCard({ name: "tao" }, player2, event2) && !event2.filterCard({ name: "jiu" }, player2, event2)) {
          return false;
        }
        const target2 = event2.dying;
        return target2.identity == "unknown" || target2.identity == "ye" || storage.some((i) => {
          var group = get.character(i, 1);
          if (group == "ye" || target2.identity == group) {
            return true;
          }
          var double = get.is.double(i, true);
          if (double && double.includes(target2.identity)) {
            return true;
          }
        });
      }
      return get.inpileVCardList((info) => {
        const name = info[2];
        if (storage2.includes(get.type(name))) {
          return false;
        }
        return get.type(name) == "basic" || get.type(name) == "trick";
      }).some((cardx) => {
        const card = { name: cardx[2], nature: cardx[3] }, info = get.info(card);
        return storage.some((character) => {
          if (!lib.filter.filterCard(card, player2, event2)) {
            return false;
          }
          if (event2.filterCard && !event2.filterCard(card, player2, event2)) {
            return false;
          }
          const group = get.character(character, 1), double = get.is.double(character, true);
          if (info.changeTarget) {
            const list = game.filterPlayer((current) => player2.canUse(card, current));
            for (let i = 0; i < list.length; i++) {
              let giveup = false, targets2 = [list[i]];
              info.changeTarget(player2, targets2);
              for (let j = 0; j < targets2.length; j++) {
                if (group != "ye" && targets2[j].identity != "unknown" && targets2[j].identity != "ye" && targets2[j].identity != group && (!double || !double.includes(targets2[j].identity))) {
                  giveup = true;
                  break;
                }
              }
              if (giveup) {
                continue;
              }
              if (!giveup) {
                return true;
              }
            }
            return false;
          }
          return game.hasPlayer((current) => {
            return event2.filterTarget(card, player2, current) && (group == "ye" || current.identity == "unknown" || current.identity == "ye" || current.identity == group || double && double.includes(current.identity));
          });
        });
      });
    },
    chooseButton: {
      select: 2,
      dialog(event2, player2) {
        var dialog = ui.create.dialog("\u5F79\u9B3C", "hidden");
        dialog.add([player2.getStorage("fakeyigui"), "character"]);
        const list = get.inpileVCardList((info) => {
          const name = info[2];
          if (player2.getStorage("fakeyigui2").includes(get.type(name))) {
            return false;
          }
          return get.type(name) == "basic" || get.type(name) == "trick";
        });
        dialog.add([list, "vcard"]);
        return dialog;
      },
      filter(button, player2) {
        var evt = _status.event.getParent("chooseToUse");
        if (!ui.selected.buttons.length) {
          if (typeof button.link != "string") {
            return false;
          }
          if (evt.type == "dying") {
            if (evt.dying.identity == "unknown" || evt.dying.identity == "ye") {
              return true;
            }
            var double = get.is.double(button.link, true);
            return evt.dying.identity == lib.character[button.link][1] || lib.character[button.link][1] == "ye" || double && double.includes(evt.dying.identity);
          }
          return true;
        } else {
          if (typeof ui.selected.buttons[0].link != "string") {
            return false;
          }
          if (typeof button.link != "object") {
            return false;
          }
          var name = button.link[2];
          if (player2.getStorage("fakeyigui2").includes(get.type(name))) {
            return false;
          }
          var card = { name };
          if (button.link[3]) {
            card.nature = button.link[3];
          }
          var info = get.info(card);
          var group = lib.character[ui.selected.buttons[0].link][1];
          var double = get.is.double(ui.selected.buttons[0].link, true);
          if (evt.type == "dying") {
            return evt.filterCard(card, player2, evt);
          }
          if (!lib.filter.filterCard(card, player2, evt)) {
            return false;
          } else if (evt.filterCard && !evt.filterCard(card, player2, evt)) {
            return false;
          }
          if (info.changeTarget) {
            var list = game.filterPlayer(function(current) {
              return player2.canUse(card, current);
            });
            for (var i = 0; i < list.length; i++) {
              var giveup = false;
              var targets2 = [list[i]];
              info.changeTarget(player2, targets2);
              for (var j = 0; j < targets2.length; j++) {
                if (group != "ye" && targets2[j].identity != "unknown" && targets2[j].identity != "ye" && targets2[j].identity != group && (!double || !double.includes(targets2[j].identity))) {
                  giveup = true;
                  break;
                }
              }
              if (giveup) {
                continue;
              }
              if (giveup == false) {
                return true;
              }
            }
            return false;
          } else {
            return game.hasPlayer(function(current) {
              return evt.filterTarget(card, player2, current) && (group == "ye" || current.identity == "unknown" || current.identity == "ye" || current.identity == group || double && double.includes(current.identity));
            });
          }
        }
      },
      check(button) {
        if (ui.selected.buttons.length) {
          var evt = _status.event.getParent("chooseToUse");
          var name = button.link[2];
          var group = lib.character[ui.selected.buttons[0].link][1];
          var double = get.is.double(ui.selected.buttons[0].link, true);
          var player2 = _status.event.player;
          if (evt.type == "dying") {
            if (evt.dying != player2 && get.effect(evt.dying, { name }, player2, player2) <= 0) {
              return 0;
            }
            if (name == "jiu") {
              return 2.1;
            }
            return 2;
          }
          if (!["tao", "juedou", "guohe", "shunshou", "wuzhong", "xietianzi", "yuanjiao", "taoyuan", "wugu", "wanjian", "nanman", "huoshaolianying"].includes(name)) {
            return 0;
          }
          if (["taoyuan", "wugu", "wanjian", "nanman", "huoshaolianying"].includes(name)) {
            var list = game.filterPlayer(function(current) {
              return (group == "ye" || current.identity == "unknown" || current.identity == "ye" || current.identity == group || double && double.includes(current.identity)) && player2.canUse({ name }, current);
            });
            var num2 = 0;
            for (var i = 0; i < list.length; i++) {
              num2 += get.effect(list[i], { name }, player2, player2);
            }
            if (num2 <= 0) {
              return 0;
            }
            if (list.length > 1) {
              return (1.7 + Math.random()) * Math.max(num2, 1);
            }
          }
        }
        return 1 + Math.random();
      },
      backup(links, player2) {
        var name = links[1][2], nature = links[1][3] || null;
        var character = links[0], group = lib.character[character][1];
        var next = {
          character,
          group,
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          audio: "yigui",
          viewAs: {
            name,
            nature,
            isCard: true
          },
          filterTarget(card, player3, target2) {
            var xx = lib.skill.fakeyigui_backup;
            var evt = _status.event;
            var group2 = xx.group;
            var double = get.is.double(xx.character, true);
            var info = get.info(card);
            if (!(info.singleCard && ui.selected.targets.length) && group2 != "ye" && target2.identity != "unknown" && target2.identity != "ye" && target2.identity != group2 && (!double || !double.includes(target2.identity))) {
              return false;
            }
            if (info.changeTarget) {
              var targets2 = [target2];
              info.changeTarget(player3, targets2);
              for (var i = 0; i < targets2.length; i++) {
                if (group2 != "ye" && targets2[i].identity != "unknown" && targets2[i].identity != "ye" && targets2[i].identity != group2 && (!double || !double.includes(targets2[i].identity))) {
                  return false;
                }
              }
            }
            if (evt._backup && evt._backup.filterTarget) {
              return evt._backup.filterTarget(card, player3, target2);
            }
            return lib.filter.filterTarget(card, player3, target2);
          },
          onuse(result2, player3) {
            var character2 = lib.skill.fakeyigui_backup.character;
            player3.flashAvatar("fakeyigui", character2);
            player3.unmarkAuto("fakeyigui", [character2]);
            _status.characterlist.add(character2);
            game.log(player3, "\u79FB\u53BB\u4E86\u4E00\u5F20", "#g\u201C\u9B42\uFF08" + get.translation(character2) + "\uFF09\u201D");
            if (!player3.storage.fakeyigui2) {
              player3.when({ global: "phaseBefore" }).step(async () => delete player3.storage.fakeyigui2);
            }
            player3.markAuto("fakeyigui2", [get.type(result2.card.name)]);
          }
        };
        return next;
      },
      prompt(links, player2) {
        var name = links[1][2], character = links[0], nature = links[1][3];
        return "\u79FB\u9664\u300C" + get.translation(character) + "\u300D\u5E76\u89C6\u4E3A\u4F7F\u7528" + (get.translation(nature) || "") + get.translation(name);
      }
    },
    ai: {
      order: () => 1 + 10 * Math.random(),
      result: { player: 1 }
    },
    group: "fakeyigui_init",
    marktext: "\u9B42",
    intro: {
      onunmark(storage) {
        _status.characterlist.addArray(storage);
        storage = [];
      },
      mark(dialog, storage, player2) {
        if (storage && storage.length) {
          if (player2.isUnderControl(true)) {
            dialog.addSmall([storage, "character"]);
          } else {
            return "\u5171\u6709" + get.cnNumber(storage.length) + "\u5F20\u201C\u9B42\u201D";
          }
        } else {
          return "\u6CA1\u6709\u201C\u9B42\u201D";
        }
      },
      content(storage) {
        return "\u5171\u6709" + get.cnNumber(storage.length) + "\u5F20\u201C\u9B42\u201D";
      }
    },
    gainHun(player2, num2) {
      const list = _status.characterlist.randomGets(num2);
      if (list.length) {
        _status.characterlist.removeArray(list);
        player2.markAuto("fakeyigui", list);
        get.info("rehuashen").drawCharacter(player2, list);
        game.log(player2, "\u83B7\u5F97\u4E86" + get.cnNumber(list.length) + "\u5F20", "#g\u201C\u9B42\u201D");
      }
    },
    subSkill: {
      backup: {},
      init: {
        audio: "fakeyigui",
        trigger: { player: "showCharacterAfter" },
        filter(event2, player2) {
          if (!event2.toShow.some((i) => get.character(i, 3).includes("fakeyigui"))) {
            return false;
          }
          return game.getAllGlobalHistory(
            "everything",
            (evt) => {
              return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("fakeyigui"));
            },
            event2
          ).indexOf(event2) == 0;
        },
        forced: true,
        locked: false,
        content() {
          get.info("fakeyigui").gainHun(player, 2);
        }
      }
    }
  },
  fakejihun: {
    audio: "jihun",
    inherit: "jihun",
    content() {
      get.info("fakeyigui").gainHun(player, 1);
    },
    ai: { combo: "fakeyigui" },
    group: "fakejihun_zhiheng",
    subSkill: {
      zhiheng: {
        audio: "jihun",
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event2, player2) {
          return player2.getStorage("fakeyigui").length;
        },
        async cost(event2, trigger2, player2) {
          const { bool, links } = await player2.chooseButton([get.prompt("fakejihun"), '<div class="text center">\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u201C\u9B42\u201D\uFF0C\u7136\u540E\u83B7\u5F97\u7B49\u91CF\u7684\u201C\u9B42\u201D</div>', [player2.getStorage("fakeyigui"), "character"]], [1, 2]).set("ai", (button) => {
            const getNum = (character) => {
              return game.countPlayer((target2) => {
                const group = get.character(character, 1);
                if (group == "ye" || target2.identity == group) {
                  return true;
                }
                const double = get.is.double(character, true);
                if (double && double.includes(target2.identity)) {
                  return true;
                }
              }) + 1;
            };
            return game.countPlayer() - getNum(button.link);
          }).forResult();
          event2.result = { bool, cost_data: links };
        },
        async content(event2, trigger2, player2) {
          player2.unmarkAuto("fakeyigui", event2.cost_data);
          _status.characterlist.addArray(event2.cost_data);
          game.log(player2, "\u79FB\u9664\u4E86" + get.cnNumber(event2.cost_data.length) + "\u5F20", "#g\u201C\u9B42\u201D");
          get.info("fakeyigui").gainHun(player2, event2.cost_data.length);
        }
      }
    }
  },
  fakejueyan: {
    mainSkill: true,
    init(player2) {
      if (player2.checkMainSkill("fakejueyan")) {
        player2.removeMaxHp();
      }
    },
    audio: "drlt_jueyan",
    derivation: "fakejizhi",
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event2, trigger2, player2) {
      const { control } = await player2.chooseControl("\u5224\u5B9A\u533A", "\u88C5\u5907\u533A", "\u624B\u724C\u533A", "cancel2").set("prompt", "###" + get.prompt("fakejueyan") + '###<div class="text center">\u4E8E\u672C\u56DE\u5408\u7ED3\u675F\u9636\u6BB5\u5F03\u7F6E\u4E00\u4E2A\u533A\u57DF\u7684\u6240\u6709\u724C\uFF0C\u7136\u540E\u2026</div>').set("choiceList", ["\u5224\u5B9A\u533A\uFF1A\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\uFF0C\u83B7\u5F97\u3016\u96C6\u667A\u3017\u76F4\u5230\u56DE\u5408\u7ED3\u675F", "\u88C5\u5907\u533A\uFF1A\u6478\u4E09\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+3", "\u624B\u724C\u533A\uFF1A\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u989D\u5B9A\u6B21\u6570+3"]).set("ai", () => {
        const player3 = get.event().player;
        if (player3.countCards("j", { type: "delay" })) {
          return "\u5224\u5B9A\u533A";
        }
        if (player3.countCards("h") < 3) {
          return "\u88C5\u5907\u533A";
        }
        if (player3.countCards("hs", (card) => {
          return get.name(card) == "sha" && player3.hasUseTarget(card);
        }) > player3.getCardUsable("sha")) {
          return "\u624B\u724C\u533A";
        }
        return "\u5224\u5B9A\u533A";
      }).forResult();
      event2.result = { bool: control != "cancel2", cost_data: control };
    },
    async content(event2, trigger2, player2) {
      const position = { \u5224\u5B9A\u533A: "j", \u88C5\u5907\u533A: "e", \u624B\u724C\u533A: "h" }[event2.cost_data];
      switch (position) {
        case "j":
          player2.skip("phaseJudge");
          player2.addTempSkills("fakejizhi");
          break;
        case "e":
          await player2.draw(3);
          player2.addTempSkill("drlt_jueyan3");
          break;
        case "h":
          player2.addTempSkill("drlt_jueyan1");
          break;
      }
      player2.when("phaseJieshuBegin").step(async () => {
        if (player2.countCards(position)) {
          await player2.discard(player2.getCards(position));
        }
      });
    }
  },
  fakejizhi: {
    audio: "rejizhi",
    audioname2: {
      gz_lukang: "rejizhi_lukang",
      new_simayi: "rejizhi_new_simayi"
    },
    inherit: "jizhi"
  },
  fakequanji: {
    audio: "gzquanji",
    inherit: "gzquanji",
    filter(event2, player2, name) {
      return !player2.hasHistory("useSkill", (evt) => {
        return evt.skill == "fakequanji" && evt.event.triggername == name;
      });
    },
    async content(event2, trigger2, player2) {
      const num2 = Math.max(1, Math.min(player2.maxHp, player2.getExpansions("fakequanji").length));
      await player2.draw(num2);
      const hs = player2.getCards("he");
      let result2;
      if (hs.length > 0) {
        if (hs.length <= num2) {
          result2 = { bool: true, cards: hs };
        } else {
          result2 = await player2.chooseCard("he", true, "\u9009\u62E9" + get.cnNumber(num2) + "\u5F20\u724C\u4F5C\u4E3A\u201C\u6743\u201D", num2, "allowChooseAll").forResult();
        }
        if (result2 == null ? void 0 : result2.bool) {
          const cards2 = result2.cards;
          const next = player2.addToExpansion(cards2, player2, "give");
          next.gaintag.add("fakequanji");
          await next;
        }
      }
    },
    mod: {
      maxHandcard(player2, num2) {
        return num2 + Math.max(1, Math.min(player2.maxHp, player2.getExpansions("fakequanji").length));
      }
    },
    ai: {
      notemp: true
    }
  },
  fakepaiyi: {
    audio: "gzpaiyi",
    enable: "phaseUse",
    filterTarget: true,
    usable: 1,
    async content(event2, trigger2, player2) {
      const target2 = event2.target;
      const { junling, targets: targets2 } = await player2.chooseJunlingFor(target2).forResult();
      if (junling) {
        const str = get.translation(player2), num2 = Math.max(1, Math.min(player2.maxHp, player2.getExpansions("fakequanji").length));
        const cnNum = get.cnNumber(num2);
        const { index } = await target2.chooseJunlingControl(player2, junling, targets2).set("prompt", "\u6392\u5F02").set("choiceList", ["\u6267\u884C\u6B64\u519B\u4EE4\uFF0C\u7136\u540E" + str + "\u6478" + cnNum + "\u5F20\u724C\u5E76\u5C06\u4E00\u5F20\u201C\u6743\u201D\u7F6E\u5165\u5F03\u724C\u5806", "\u4E0D\u6267\u884C\u6B64\u519B\u4EE4\uFF0C\u7136\u540E" + str + "\u53EF\u4EE5\u5BF9\u81F3\u591A" + cnNum + "\u540D\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u5E76\u79FB\u53BB\u7B49\u91CF\u7684\u201C\u6743\u201D"]).set("ai", () => {
          const all = Math.max(1, Math.min(player2.maxHp, player2.getExpansions("fakequanji").length));
          const effect = get.junlingEffect(player2, junling, target2, targets2, target2);
          const eff1 = effect + get.effect(player2, { name: "draw" }, player2, target2) * all;
          const eff2 = ((source, player3, num3) => {
            let targets3 = game.filterPlayer((current) => {
              return current.isFriendOf(player3) && get.damageEffect(current, source, source) > 0 && get.damageEffect(current, source, player3) < 0;
            }).sort((a, b) => {
              return (get.damageEffect(b, source, source) > 0 - get.damageEffect(b, source, player3)) - (get.damageEffect(a, source, source) > 0 - get.damageEffect(a, source, player3));
            }).slice(0, num3);
            return targets3.reduce((sum, target3) => {
              return sum + (get.damageEffect(target3, source, source) - get.damageEffect(target3, source, player3)) / 2;
            }, 0);
          })(player2, target2, all);
          return Math.max(0, get.sgn(eff2 - eff1));
        }).forResult();
        if (index == 0) {
          await target2.carryOutJunling(player2, junling, targets2);
          await player2.draw(num2);
          if (player2.getExpansions("fakequanji").length) {
            const { bool, links } = await player2.chooseButton(["\u6392\u5F02\uFF1A\u8BF7\u79FB\u53BB\u4E00\u5F20\u201C\u6743\u201D", player2.getExpansions("fakequanji")], true).forResult();
            if (bool) {
              await player2.loseToDiscardpile(links);
            }
          }
        } else {
          const result2 = await player2.chooseTarget(
            "\u6392\u5F02\uFF1A\u662F\u5426\u5BF9\u81F3\u591A" + cnNum + "\u540D\u4E0E" + get.translation(target2) + "\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u5E76\u79FB\u53BB\u7B49\u91CF\u7684\u201C\u6743\u201D\uFF1F",
            (card, player3, target3) => {
              return target3.isFriendOf(get.event().target);
            },
            [1, num2]
          ).set("target", target2).set("ai", (target3) => {
            return get.damageEffect(target3, get.event().player, get.event().player);
          }).forResult();
          if (result2.bool) {
            const targetx = result2.targets.sortBySeat();
            player2.line(targetx);
            for (const i of targetx) {
              await i.damage();
            }
            if (player2.getExpansions("fakequanji").length) {
              const { bool, links } = await player2.chooseButton(["\u6392\u5F02\uFF1A\u8BF7\u79FB\u53BB" + get.cnNumber(targetx.length) + "\u5F20\u201C\u6743\u201D", player2.getExpansions("fakequanji")], targetx.length, true).forResult();
              if (bool) {
                await player2.loseToDiscardpile(links);
              }
            }
          }
        }
      }
    },
    ai: {
      order: 1,
      result: {
        target(player2, target2) {
          return -game.countPlayer((current) => {
            return current == target2 || current.isFriendOf(target2);
          });
        }
      },
      combo: "fakequanji"
    }
  },
  fakeshilu: {
    audio: "zyshilu",
    trigger: { player: ["phaseZhunbeiBegin", "phaseUseEnd"] },
    filter(event2, player2) {
      if (event2.name == "phaseZhunbei") {
        return player2.getStorage("fakeshilu").length;
      }
      if (!player2.hasViceCharacter()) {
        return false;
      }
      const skills = get.character(player2.name2, 3).filter((i) => !get.is.locked(i, player2));
      return !player2.hasHistory("useSkill", (evt) => skills.includes(evt.sourceSkill || evt.skill));
    },
    forced: true,
    //locked: false,
    async content(event2, trigger2, player2) {
      if (trigger2.name == "phaseZhunbei") {
        const num2 = player2.getStorage("fakeshilu").length;
        await player2.chooseToDiscard(num2, "h", true);
        await player2.draw(num2);
      } else {
        await player2.changeVice().setContent(get.info("fakeshilu").changeVice);
      }
    },
    getGroups(player2) {
      return player2.getStorage("fakeshilu").map((i) => {
        const double = get.is.double(i, true);
        return double ? double : [get.character(i, 1)];
      }).reduce((all, groups) => {
        all.addArray(groups);
        return all;
      }, []);
    },
    changeVice() {
      "step 0";
      player.showCharacter(2);
      if (!event.num) {
        event.num = 3;
      }
      var group = player.identity;
      if (!lib.group.includes(group)) {
        group = lib.character[player.name1][1];
      }
      _status.characterlist.randomSort();
      event.tochange = [];
      for (var i = 0; i < _status.characterlist.length; i++) {
        if (_status.characterlist[i].indexOf("gz_jun_") == 0) {
          continue;
        }
        var goon = false, group2 = lib.character[_status.characterlist[i]][1];
        if (group == "ye") {
          if (group2 != "ye") {
            goon = true;
          }
        } else {
          if (group == group2) {
            goon = true;
          } else {
            var double = get.is.double(_status.characterlist[i], true);
            if (double && double.includes(group)) {
              goon = true;
            }
          }
        }
        if (goon) {
          event.tochange.push(_status.characterlist[i]);
        }
      }
      event.tochange = event.tochange.filter((character) => {
        const groups = get.info("fakeshilu").getGroups(player);
        const doublex = get.is.double(character, true);
        const group3 = doublex ? doublex : [get.character(character, 1)];
        return !group3.some((j) => groups.includes(j));
      }).randomGets(event.num);
      if (!event.tochange.length) {
        event.finish();
      } else {
        if (event.tochange.length == 1) {
          event._result = {
            bool: true,
            links: event.tochange
          };
        } else {
          player.chooseButton(true, ["\u8BF7\u9009\u62E9\u8981\u53D8\u66F4\u7684\u6B66\u5C06\u724C\uFF0C\u5E76\u5C06\u539F\u526F\u5C06\u6B66\u5C06\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", [event.tochange, "character"]]).ai = function(button) {
            return get.guozhanRank(button.link);
          };
        }
      }
      "step 1";
      var name = result.links[0];
      _status.characterlist.remove(name);
      if (player.hasViceCharacter()) {
        event.change = true;
      }
      event.toRemove = player.name2;
      event.toChange = name;
      if (event.change) {
        event.trigger("removeCharacterBefore");
      }
      if (event.hidden) {
        if (!player.isUnseen(1)) {
          player.hideCharacter(1);
        }
      }
      "step 2";
      var name = event.toChange;
      if (event.hidden) {
        game.log(player, "\u66FF\u6362\u4E86\u526F\u5C06", "#g" + get.translation(player.name2));
      } else {
        game.log(player, "\u5C06\u526F\u5C06\u4ECE", "#g" + get.translation(player.name2), "\u53D8\u66F4\u4E3A", "#g" + get.translation(name));
      }
      player.viceChanged = true;
      player.reinitCharacter(player.name2, name, false);
      "step 3";
      if (event.change && event.toRemove) {
        const list = [event.toRemove];
        player.markAuto("fakeshilu", list);
        game.log(player, "\u5C06", "#g" + get.translation(list), "\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A", "#y\u201C\u622E\u201D");
        game.broadcastAll(
          (player2, list2) => {
            var cards2 = [];
            for (var i2 = 0; i2 < list2.length; i2++) {
              var cardname = "huashen_card_" + list2[i2];
              lib.card[cardname] = {
                fullimage: true,
                image: "character:" + list2[i2]
              };
              lib.translate[cardname] = get.rawName2(list2[i2]);
              cards2.push(game.createCard(cardname, "", ""));
            }
            player2.$draw(cards2, "nobroadcast");
          },
          player,
          list
        );
      }
    },
    marktext: "\u622E",
    intro: {
      content: "character",
      onunmark(storage, player2) {
        if (storage && storage.length) {
          _status.characterlist.addArray(storage);
          storage = [];
        }
      },
      mark(dialog, storage, player2) {
        if (storage && storage.length) {
          dialog.addSmall([storage, "character"]);
        } else {
          return "\u6CA1\u6709\u201C\u622E\u201D";
        }
      }
    }
  },
  fakexiongnve: {
    audio: "zyxiongnve",
    trigger: {
      source: "damageBegin1",
      player: ["damageBegin3", "damageBegin4"]
    },
    filter(event2, player2, name) {
      if (!event2.source) {
        return false;
      }
      const num2 = parseInt(name.slice("damageBegin".length));
      const groups = get.info("fakeshilu").getGroups(player2);
      const goon = event2.card && event2.card.name == "sha";
      if (num2 != 4) {
        return goon && (groups.includes(event2.source.identity) || groups.includes(event2.player.identity));
      }
      return !goon && groups.includes(event2.source.identity);
    },
    forced: true,
    //locked: false,
    logTarget(event2, player2) {
      return event2.source == player2 ? event2.player : event2.source;
    },
    async content(event2, trigger2, player2) {
      if (parseInt(event2.triggername.slice("damageBegin".length)) == 4) {
        trigger2.num--;
      } else {
        trigger2.num++;
      }
    },
    ai: {
      combo: "fakeshilu",
      effect: {
        target(card, player2, target2) {
          if (card && card.name == "sha") {
            return;
          }
          if (player2.hasSkillTag("jueqing", false, target2)) {
            return;
          }
          const groups = get.info("fakeshilu").getGroups(target2);
          if (groups.includes(player2.identity)) {
            var num2 = get.tag(card, "damage");
            if (num2) {
              if (num2 > 1) {
                return 0.5;
              }
              return 0;
            }
          }
        }
      }
    }
  },
  fakehuaiyi: {
    audio: "gzhuaiyi",
    enable: "phaseUse",
    filter(event2, player2) {
      if (!game.hasPlayer((target2) => target2.isMajor())) {
        return false;
      }
      return player2.hasViceCharacter() || ["h", "e", "j"].some((pos) => {
        const cards2 = player2.getCards(pos);
        return cards2.length && cards2.every((card) => lib.filter.cardDiscardable(card, player2));
      });
    },
    usable: 1,
    chooseButton: {
      dialog() {
        return ui.create.dialog("###\u6000\u5F02###" + get.translation("fakehuaiyi_info"));
      },
      chooseControl(event2, player2) {
        let list = [], map = { h: "\u624B\u724C\u533A", e: "\u88C5\u5907\u533A", j: "\u5224\u5B9A\u533A" };
        list.addArray(
          ["h", "e", "j"].filter((pos) => {
            const cards2 = player2.getCards(pos);
            return cards2.length && cards2.every((card) => lib.filter.cardDiscardable(card, player2));
          }).map((i) => map[i])
        );
        if (player2.hasViceCharacter()) {
          list.push("\u79FB\u9664\u526F\u5C06");
        }
        list.push("cancel2");
        return list;
      },
      check() {
        const player2 = get.event().player, count = (pos) => {
          const cards2 = player2.getCards(pos);
          return cards2.length && cards2.every((card) => lib.filter.cardDiscardable(card, player2));
        };
        if (count("j")) {
          return "\u5224\u5B9A\u533A";
        }
        if (player2.hasViceCharacter() && get.guozhanRank(player2.name2, player2) <= 3) {
          return "\u79FB\u9664\u526F\u5C06";
        }
        if (count("e") && player2.getCards("e") <= 1) {
          return "\u88C5\u5907\u533A";
        }
        if (count("h") && player2.getCards("h") <= 2) {
          return "\u624B\u724C\u533A";
        }
        return "cancel2";
      },
      backup(result2, player2) {
        return {
          audio: "gzhuaiyi",
          filterCard: () => false,
          selectCard: -1,
          info: result2.control,
          async content(event2, trigger2, player3) {
            const control = get.info("fakehuaiyi_backup").info;
            if (control == "\u79FB\u9664\u526F\u5C06") {
              await player3.removeCharacter(1);
            } else {
              const map = { \u624B\u724C\u533A: "h", \u88C5\u5907\u533A: "e", \u5224\u5B9A\u533A: "j" };
              await player3.discard(player3.getCards(map[control]));
            }
            let num2 = {};
            const targetx = game.filterPlayer((target2) => target2.isMajor());
            for (const target2 of targetx) {
              if (typeof num2[target2.identity] != "number") {
                num2[target2.identity] = 0;
              }
            }
            let groups = Object.keys(num2);
            const competition = groups.length > 1;
            for (const target2 of targetx) {
              if (target2 == player3) {
                continue;
              }
              const { bool, cards: cards2 } = await target2.chooseToGive(player3, "he", true, [1, Infinity], "\u6000\u5F02\uFF1A\u4EA4\u7ED9" + get.translation(player3) + "\u81F3\u5C11\u4E00\u5F20\u724C").set("ai", (card) => {
                const player4 = get.event().player, targets2 = get.event().targetx;
                if (!get.event().competition || !game.hasPlayer((target3) => {
                  return target3.isFriendOf(player4) && target3.hasViceCharacter() && get.guozhanRank(target3.name2, target3) > 4;
                })) {
                  return -get.value(card);
                }
                if (ui.selected.cards.length >= get.rand(2, 3)) {
                  return 0;
                }
                return 7.5 - get.value(card);
              }).set("targets", targetx).set("num", num2).set("prompt2", competition ? "\u4EA4\u724C\u6700\u5C11\u7684\u52BF\u529B\u7684\u4E00\u540D\u89D2\u8272\u7684\u526F\u5C06\u4F1A\u88AB\u79FB\u9664" : "").set("complexCard", true).set("competition", competition).forResult();
              if (bool) {
                num2[target2.identity] += cards2.length;
              }
            }
            groups.sort((a, b) => num2[a] - num2[b]);
            const group = groups[0];
            if (num2[group] < num2[groups[groups.length - 1]]) {
              player3.line(targetx.filter((target2) => target2.identity == group));
              if (targetx.some((target2) => target2.identity == group && target2.hasViceCharacter())) {
                const { bool, targets: targets2 } = await player3.chooseTarget(
                  "\u6000\u5F02\uFF1A\u79FB\u9664" + get.translation(group) + "\u52BF\u529B\u7684\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u7684\u526F\u5C06",
                  (card, player4, target2) => {
                    return target2.identity == get.event().group && target2.hasViceCharacter();
                  },
                  true
                ).set("group", group).set("ai", (target2) => -get.guozhanRank(target2.name2, target2)).forResult();
                if (bool) {
                  const target2 = targets2[0];
                  player3.line(target2);
                  game.log(player3, "\u9009\u62E9\u4E86", target2);
                  await target2.removeCharacter(1);
                }
              }
            }
          },
          ai: { result: { player: 1 } }
        };
      }
    },
    ai: {
      order: 10,
      result: {
        player(player2, target2) {
          if (!game.hasPlayer((i) => i.isMajor() && get.attitude(player2, i) < 0)) {
            return 0;
          }
          if (player2.getCards("j").every((card) => lib.filter.cardDiscardable(card, player2))) {
            return 1;
          }
          if (player2.hasViceCharacter() && get.guozhanRank(player2.name2, player2) <= 3) {
            return 1;
          }
          if (player2.getCards("e").every((card) => lib.filter.cardDiscardable(card, player2)) && player2.getCards("e") <= 1) {
            return 1;
          }
          if (player2.getCards("h").every((card) => lib.filter.cardDiscardable(card, player2)) && player2.getCards("h") <= 1) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: { backup: {} }
  },
  fakezisui: {
    audio: "gzzisui",
    trigger: { global: "removeCharacterEnd" },
    filter(event2, player2) {
      return event2.getParent().player == player2;
    },
    forced: true,
    content() {
      const list = [trigger.toRemove];
      player.markAuto("fakezisui", list);
      game.log(player, "\u5C06", "#g" + get.translation(list), "\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A", "#y\u201C\u5F02\u201D");
      game.broadcastAll(
        (player2, list2) => {
          var cards2 = [];
          for (var i = 0; i < list2.length; i++) {
            var cardname = "huashen_card_" + list2[i];
            lib.card[cardname] = {
              fullimage: true,
              image: "character:" + list2[i]
            };
            lib.translate[cardname] = get.rawName2(list2[i]);
            cards2.push(game.createCard(cardname, "", ""));
          }
          player2.$draw(cards2, "nobroadcast");
        },
        player,
        list
      );
    },
    marktext: "\u5F02",
    intro: {
      content: "character",
      onunmark(storage, player2) {
        if (storage && storage.length) {
          _status.characterlist.addArray(storage);
          storage = [];
        }
      },
      mark(dialog, storage, player2) {
        if (storage && storage.length) {
          dialog.addSmall([storage, "character"]);
        } else {
          return "\u6CA1\u6709\u201C\u5F02\u201D";
        }
      }
    },
    group: "fakezisui_effect",
    subSkill: {
      effect: {
        audio: "gzzisui",
        trigger: { player: ["phaseDrawBegin2", "phaseJieshuBegin"] },
        filter(event2, player2) {
          const num2 = player2.getStorage("fakezisui").length;
          if (!num2) {
            return false;
          }
          if (event2.name == "phaseDraw") {
            return !event2.numFixed;
          }
          return num2 > player2.maxHp;
        },
        forced: true,
        content() {
          const num2 = player.getStorage("fakezisui").length;
          if (trigger.name == "phaseDraw") {
            trigger.num += num2;
          } else {
            player.die();
          }
        }
      }
    }
  },
  fakejujian: {
    audio: "gzjujian",
    init(player2) {
      if (player2.checkViceSkill("fakejujian") && !player2.viceChanged) {
        player2.removeMaxHp();
      }
    },
    viceSkill: true,
    filter(event2, player2) {
      return player2.countCards("he", (card) => {
        return _status.connectMode || get.type(card) != "basic" && lib.filter.cardDiscardable(card, player2);
      });
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseCardTarget({
        prompt: get.prompt2("fakejujian"),
        filterTarget(card, player3, target2) {
          return target2.isFriendOf(player3);
        },
        filterCard(card, player3) {
          return get.type(card) != "basic" && lib.filter.cardDiscardable(card, player3);
        },
        position: "he",
        ai1(card) {
          return 7.5 - get.value(card);
        },
        ai2(target2) {
          const player3 = get.event().player;
          return Math.max(get.effect(target2, { name: "wuzhong" }, player3, player3), get.recoverEffect(target2, player3, player3));
        }
      });
    },
    async content(event2, trigger2, player2) {
      await player2.discard(event2.cards);
      const target2 = event2.targets[0];
      await target2.chooseDrawRecover(2, "\u4E3E\u8350\uFF1A\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B", true);
      await target2.mayChangeVice();
    }
  },
  fakexibing: {
    audio: "xibing",
    filter(event2, player2) {
      if (player2 == event2.player || event2.targets.length != 1 || event2.player.countCards("h") >= event2.player.hp) {
        return false;
      }
      var bool = function(card) {
        return (card.name == "sha" || get.type(card, null, false) == "trick") && get.color(card, false) == "black";
      };
      if (!bool(event2.card)) {
        return false;
      }
      var evt = event2.getParent("phaseUse");
      if (evt.player != event2.player) {
        return false;
      }
      return event2.player.getHistory("useCard", function(evtx) {
        return bool(evtx.card) && evtx.getParent("phaseUse") == evt;
      })[0] == event2.getParent();
    },
    logTarget: "player",
    check(event2, player2) {
      var target2 = event2.player;
      var att = get.attitude(player2, target2);
      var num2 = Math.min(5, target2.hp) - target2.countCards("h");
      if (num2 <= 0) {
        return att <= 0;
      }
      var num3 = target2.countCards("h", function(card) {
        return target2.hasValueTarget(card, null, true);
      });
      if (!num3) {
        return att > 0;
      }
      return (num3 - num2) * att < 0;
    },
    preHidden: true,
    content() {
      "step 0";
      var num2 = trigger.player.hp - trigger.player.countCards("h");
      if (num2 > 0) {
        trigger.player.draw(num2);
      }
      "step 1";
      trigger.player.addTempSkill("fakexibing_banned");
      if (get.mode() != "guozhan" || player.isUnseen(2) || trigger.player.isUnseen(2)) {
        event.finish();
      }
      "step 2";
      var target2 = trigger.player;
      var players1 = [player.name1, player.name2];
      var players2 = [target2.name1, target2.name2];
      player.chooseButton(2, ["\u662F\u5426\u6697\u7F6E\u81EA\u5DF1\u548C" + get.translation(target2) + "\u7684\u5404\u4E00\u5F20\u6B66\u5C06\u724C\uFF1F", '<div class="text center">\u4F60\u7684\u6B66\u5C06\u724C</div>', [players1, "character"], '<div class="text center">' + get.translation(target2) + "\u7684\u6B66\u5C06\u724C</div>", [players2, "character"]]).set("players", players1).set("complexSelect", true).set("filterButton", function(button) {
        return !get.is.jun(button.link) && ui.selected.buttons.length == 0 == _status.event.players.includes(button.link);
      });
      "step 3";
      if (result.bool) {
        var target2 = trigger.player;
        player.hideCharacter(player.name1 == result.links[0] ? 0 : 1);
        target2.hideCharacter(target2.name1 == result.links[1] ? 0 : 1);
        player.addTempSkill("fakexibing_nomingzhi");
        target2.addTempSkill("fakexibing_nomingzhi");
      }
    },
    subSkill: {
      banned: {
        mod: {
          cardEnabled2(card) {
            if (get.position(card) == "h") {
              return false;
            }
          }
        }
      },
      nomingzhi: {
        ai: { nomingzhi: true }
      }
    }
  },
  fakechengshang: {
    audio: "chengshang",
    trigger: { player: "useCardAfter" },
    filter(event2, player2) {
      if (!lib.suit.includes(get.suit(event2.card, false)) || typeof get.number(event2.card) != "number") {
        return false;
      }
      if (player2.getHistory("sourceDamage", (evt) => {
        return evt.card == event2.card;
      }).length) {
        return false;
      }
      const phsu = event2.getParent("phaseUse");
      if (!phsu || phsu.player != player2) {
        return false;
      }
      return event2.targets.some((i) => i.isEnemyOf(player2));
    },
    usable: 1,
    preHidden: true,
    async content(event2, trigger2, player2) {
      await player2.draw();
      player2.tempBanSkill("fakechengshang", "phaseUseAfter", false);
      player2.addTempSkill("fakechengshang_effect");
      player2.markAuto("fakechengshang_effect", [[get.suit(trigger2.card), get.number(trigger2.card), trigger2.card.name]]);
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        hiddenCard(player2, name) {
          const type = get.type(name);
          if (type != "basic" && type != "trick") {
            return false;
          }
          const storage = player2.getStorage("fakechengshang_effect");
          return lib.card.list.some((list) => {
            return name == list[2] && storage.some((card) => {
              return card[0] == list[0] && card[1] == list[1] && card[2] != list[2];
            });
          });
        },
        audio: "chengshang",
        enable: "phaseUse",
        chooseButton: {
          dialog(event2, player2) {
            const storage = player2.getStorage("fakechengshang_effect");
            const list = lib.card.list.filter((list2) => {
              const type = get.type(list2[2]);
              if (type != "basic" && type != "trick") {
                return false;
              }
              return storage.some((card) => card[0] == list2[0] && card[1] == list2[1] && card[2] != list2[2]);
            }).map((card) => [get.translation(get.type2(card[2])), "", card[2], card[3]]);
            return ui.create.dialog("\u627F\u8D4F", [list, "vcard"]);
          },
          filter(button, player2) {
            return get.event().getParent().filterCard({ name: button.link[2], nature: button.link[3] }, player2, event);
          },
          check(button) {
            const player2 = get.event().player;
            const card = { name: button.link[2], nature: button.link[3] };
            if (player2.countCards("hes", (cardx) => cardx.name == card.name)) {
              return 0;
            }
            return player2.getUseValue(card);
          },
          backup(links, player2) {
            return {
              audio: "chengshang",
              filterCard: true,
              position: "hs",
              popname: true,
              log: false,
              precontent() {
                player2.logSkill("fakechengshang_effect");
                const cardx = event.result.card;
                const removes = player2.getStorage("fakechengshang_effect").filter((card) => {
                  return lib.card.list.some((list) => {
                    return cardx.name == list[2] && card[0] == list[0] && card[1] == list[1] && card[2] != list[2];
                  });
                });
                player2.unmarkAuto("fakechengshang_effect", removes);
              },
              viewAs: {
                name: links[0][2],
                nature: links[0][3]
              }
            };
          },
          prompt(links, player2) {
            return "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
          }
        }
      }
    }
  },
  fakezhente: {
    audio: "zhente",
    inherit: "zhente",
    filter(event2, player2) {
      var color = get.color(event2.card), type = get.type(event2.card);
      if (player2 == event2.player || event2.player.isDead() || color == "none") {
        return false;
      }
      return type == "trick" || type == "basic" && color == "black";
    }
  },
  fakezhiwei: {
    unique: true,
    audio: "zhiwei",
    inherit: "zhiwei",
    filter(event2, player2, name) {
      if (!game.hasPlayer((current) => current != player2)) {
        return false;
      }
      return event2.name == "showCharacter" && event2.toShow.some((name2) => {
        return get.character(name2, 3).includes("fakezhiwei");
      });
    },
    content() {
      "step 0";
      player.chooseTarget("\u8BF7\u9009\u62E9\u3010\u81F3\u5FAE\u3011\u7684\u76EE\u6807", true, lib.filter.notMe).set("ai", (target3) => {
        var att = get.attitude(_status.event.player, target3);
        if (att > 0) {
          return 1 + att;
        }
        return Math.random();
      }).set("prompt2", lib.translate.fakezhiwei_info);
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        player.logSkill("fakezhiwei", target2);
        player.storage.fakezhiwei_effect = target2;
        player.addSkill("fakezhiwei_effect");
      }
    },
    onremove(player2) {
      player2.removeSkill("fakezhiwei_effect");
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        audio: "zhiwei",
        trigger: { player: "hideCharacterBefore" },
        filter(event2, player2) {
          return get.character(event2.toHide, 3).includes("fakezhiwei");
        },
        forced: true,
        content() {
          trigger.cancel();
        },
        mark: "character",
        intro: { content: "\u5DF2\u9009\u62E9$" },
        group: ["fakezhiwei_draw", "fakezhiwei_discard", "fakezhiwei_gain", "fakezhiwei_clear"]
      },
      draw: {
        audio: "zhiwei",
        trigger: { global: "damageSource" },
        forced: true,
        filter(event2, player2) {
          return event2.source == player2.storage.fakezhiwei_effect;
        },
        logTarget: "source",
        content() {
          player.draw();
        }
      },
      discard: {
        audio: "zhiwei",
        trigger: { global: "damageEnd" },
        forced: true,
        filter(event2, player2) {
          return event2.player == player2.storage.fakezhiwei_effect && player2.hasCard((card) => {
            return _status.connectMode || lib.filter.cardDiscardable(card, player2);
          }, "h");
        },
        logTarget: "player",
        content() {
          player.chooseToDiscard("h", true);
        }
      },
      gain: {
        audio: "zhiwei",
        trigger: {
          player: "loseAfter",
          global: "loseAsyncAfter"
        },
        forced: true,
        filter(event2, player2) {
          if (event2.type != "discard" || event2.getlx === false || event2.getParent("phaseDiscard").player != player2 || !player2.storage.fakezhiwei_effect || !player2.storage.fakezhiwei_effect.isIn()) {
            return false;
          }
          var evt = event2.getl(player2);
          return evt && evt.cards2.filterInD("d").length > 0;
        },
        logTarget(event2, player2) {
          return player2.storage.fakezhiwei_effect;
        },
        content() {
          if (trigger.delay === false) {
            game.delay();
          }
          player.storage.fakezhiwei_effect.gain(trigger.getl(player).cards2.filterInD("d"), "gain2");
        }
      },
      clear: {
        audio: "zhiwei",
        trigger: {
          global: "die",
          player: ["hideCharacterEnd", "removeCharacterEnd"]
        },
        forced: true,
        filter(event2, player2) {
          if (event2.name == "die") {
            return event2.player == player2.storage.fakezhiwei_effect;
          }
          if (event2.name == "removeCharacter") {
            return get.character(event2.toRemove, 3).includes("fakezhiwei");
          }
          return get.character(event2.toHide, 3).includes("fakezhiwei");
        },
        content() {
          "step 0";
          player.removeSkill("fakezhiwei_effect");
          if (trigger.name != "die") {
            event.finish();
          }
          "step 1";
          if (get.character(player.name1, 3).includes("fakezhiwei")) {
            player.hideCharacter(0);
          }
          if (get.character(player.name2, 3).includes("fakezhiwei")) {
            player.hideCharacter(1);
          }
        }
      }
    }
  },
  fakekuangcai: {
    inherit: "gzrekuangcai",
    content() {
      const goon = Boolean(player.getHistory("useCard").length);
      get.info("rekuangcai").change(player, goon ? -1 : 1);
      player.when({ global: "phaseAfter" }).step(async () => {
        get.info("rekuangcai").change(player, goon ? 1 : -1);
      });
    }
  },
  faketunchu: {
    audio: "tunchu",
    trigger: { player: "phaseDrawBegin2" },
    filter(event2, player2) {
      return !event2.numFixed;
    },
    check(event2, player2) {
      return player2.countCards("h") <= 2;
    },
    locked: false,
    preHidden: true,
    content() {
      trigger.num += 2;
      player.when(["phaseDrawEnd", "phaseDrawSkipped", "phaseDrawCancelled"]).filter((evt) => evt == trigger).step(async (event2, trigger2, player2) => {
        var nh = player2.countCards("h");
        if (nh) {
          const result2 = await player2.chooseCard("h", [1, Math.min(nh, 2)], "\u5C06\u81F3\u591A\u4E24\u5F20\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A", true).set("ai", (card) => {
            return 7.5 - get.value(card);
          }).forResult();
          if (result2.bool) {
            player2.addToExpansion(result2.cards, player2, "giveAuto").gaintag.add("faketunchu");
          }
        }
        player2.addTempSkill("faketunchu_effect");
      });
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    marktext: "\u7CAE",
    onremove(player2, skill) {
      var cards2 = player2.getExpansions(skill);
      if (cards2.length) {
        player2.loseToDiscardpile(cards2);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          cardEnabled(card, player2) {
            if (card.name == "sha") {
              return false;
            }
          }
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u3010\u6740\u3011" }
      }
    }
  },
  fakeshuliang: {
    audio: "shuliang",
    trigger: { global: "phaseJieshuBegin" },
    filter(event2, player2) {
      const num2 = player2.getExpansions("faketunchu").length;
      if (!num2 || !event2.player.isFriendOf(player2)) {
        return false;
      }
      return event2.player.isIn() && get.distance(player2, event2.player) <= num2;
    },
    async cost(event2, trigger2, player2) {
      const { bool, links } = await player2.chooseButton([get.prompt2("fakeshuliang", trigger2.player), player2.getExpansions("faketunchu")]).set("ai", (button) => {
        if (get.attitude(get.event().player, get.event().getTrigger().player) <= 0) {
          return 0;
        }
        return 1 + Math.random();
      }).setHiddenSkill("fakeshuliang").forResult();
      event2.result = { bool, cost_data: links };
    },
    preHidden: true,
    logTarget: "player",
    content() {
      player.loseToDiscardpile(event.cost_data);
      trigger.player.draw(2);
    },
    ai: { combo: "faketunchu" }
  },
  fakedujin: {
    audio: "dujin",
    inherit: "dujin",
    filter(event2, player2) {
      return player2.countCards("e") && !event2.numFixed;
    },
    content() {
      trigger.num += Math.ceil(player.countCards("e") / 2);
    },
    group: "fakedujin_first",
    subSkill: {
      first: {
        audio: "dujin",
        trigger: { player: "showCharacterEnd" },
        filter(event2, player2) {
          if (game.getAllGlobalHistory(
            "everything",
            (evt) => {
              return evt.name == "showCharacter" && evt.player == player2 && evt.toShow.some((i) => get.character(i, 3).includes("fakedujin"));
            },
            event2
          ).indexOf(event2) != 0) {
            return false;
          }
          return game.getAllGlobalHistory("everything", (evt) => {
            return evt.name == "showCharacter" && evt.player.isFriendOf(player2);
          })[0].player == player2;
        },
        forced: true,
        locked: false,
        content() {
          player.addMark("xianqu_mark", 1);
        }
      }
    }
  },
  fakezhufu: {
    audio: "spwuku",
    enable: "phaseUse",
    filter(event2, player2) {
      return player2.hasCard((card) => {
        return get.info("fakezhufu").filterCard(card, player2);
      }, "he");
    },
    filterCard(card, player2) {
      if (!lib.suit.includes(get.suit(card))) {
        return false;
      }
      return lib.filter.cardDiscardable(card, player2) && !player2.getStorage("fakezhufu_effect").includes(get.suit(card));
    },
    position: "he",
    check(card) {
      const player2 = get.event().player;
      let cards2 = player2.getCards("hs", (card2) => player2.hasValueTarget(card2, true, true));
      let discards = player2.getCards("he", (card2) => get.info("fakezhufu").filterCard(card2, player2));
      for (let i = 1; i < discards.length; i++) {
        if (discards.slice(0, i).some((card2) => get.suit(card2) == get.suit(discards[i]))) {
          discards.splice(i--, 1);
        }
      }
      cards2.removeArray(discards);
      if (!cards2.length || !discards.length) {
        return 0;
      }
      cards2.sort((a, b) => {
        return (player2.getUseValue(b, true, true) > 0 ? get.order(b) : 0) - (player2.getUseValue(a, true, true) > 0 ? get.order(a) : 0);
      });
      const cardx = cards2[0];
      if (get.order(cardx, player2) > 0 && discards.includes(card)) {
        if (get.suit(card) == "heart" && get.type(cardx) != "equip" && (function(card2, player3) {
          const num2 = get.info("fakezhufu").getMaxUseTarget(card2, player3);
          return num2 != -1 && game.countPlayer((target2) => player3.canUse(card2, target2, true, true) && get.effect(target2, card2, player3, player3) > 0) > num2;
        })(cardx, player2) && game.hasPlayer((target2) => {
          return target2.isFriendOf(player2) && target2.hasCard((cardy) => {
            return lib.filter.cardDiscardable(cardy, target2) && get.type2(cardy) == get.type2(cardx);
          }, "h");
        }) || get.suit(card) == "diamond" && get.type(cardx) != "equip" && !game.hasPlayer((target2) => {
          return target2.countCards("h") > player2.countCards("h") - (get.position(card) == "h" ? 1 : 0) - (get.position(cardx) == "h" ? 1 : 0);
        }) || get.suit(card) == "spade" && player2.getHp() == 1 || get.suit(card) == "club" && get.tag(cardx, "damage") && player2.countCards("h") - (get.position(card) == "h" ? 1 : 0) - (get.position(cardx) == "h" ? 1 : 0) == 0) {
          return 1 / (get.value(card) || 0.5);
        }
      }
      return 0;
    },
    async content(event2, trigger2, player2) {
      const suit = get.suit(event2.cards[0], player2);
      player2.addTempSkill("fakezhufu_effect", "phaseUseAfter");
      player2.markAuto("fakezhufu_effect", [[suit, false]]);
    },
    ai: {
      order(item, player2) {
        let cards2 = player2.getCards("hs", (card) => player2.hasValueTarget(card, true, true));
        let discards = player2.getCards("he", (card) => get.info("fakezhufu").filterCard(card, player2));
        for (let i = 1; i < discards.length; i++) {
          if (discards.slice(0, i).some((card) => get.suit(card) == get.suit(discards[i]))) {
            discards.splice(i--, 1);
          }
        }
        cards2.removeArray(discards);
        if (!cards2.length || !discards.length) {
          return 0;
        }
        cards2.sort((a, b) => {
          return (player2.getUseValue(b, true, true) > 0 ? get.order(b) : 0) - (player2.getUseValue(a, true, true) > 0 ? get.order(a) : 0);
        });
        const cardx = cards2[0];
        return get.order(cardx, player2) > 0 && (discards.some((card) => {
          return get.suit(card) == "heart";
        }) && get.type(cardx) != "equip" && (function(card, player3) {
          const num2 = get.info("fakezhufu").getMaxUseTarget(card, player3);
          return num2 != -1 && game.countPlayer((target2) => player3.canUse(card, target2, true, true) && get.effect(target2, card, player3, player3) > 0) > num2;
        })(cardx, player2) && game.hasPlayer((target2) => {
          return target2.isFriendOf(player2) && target2.hasCard((cardy) => {
            return lib.filter.cardDiscardable(cardy, target2) && get.type2(cardy) == get.type2(cardx);
          }, "h");
        }) || get.type(cardx) != "equip" && discards.some((card) => {
          return get.suit(card) == "diamond" && !game.hasPlayer((target2) => {
            return target2.countCards("h") > player2.countCards("h") - (get.position(card) == "h" ? 1 : 0) - (get.position(cardx) == "h" ? 1 : 0);
          });
        }) || discards.some((card) => {
          return get.suit(card) == "spade";
        }) && player2.getHp() == 1 || get.tag(cardx, "damage") && discards.some((card) => {
          return get.suit(card) == "club" && player2.countCards("h") - (get.position(card) == "h" ? 1 : 0) - (get.position(cardx) == "h" ? 1 : 0) == 0;
        })) ? get.order(cardx, player2) + 1e-5 : 0;
      },
      result: {
        player(player2, target2) {
          let cards2 = player2.getCards("hs", (card) => player2.hasValueTarget(card, true, true));
          let discards = player2.getCards("he", (card) => get.info("fakezhufu").filterCard(card, player2));
          discards = discards.sort((a, b) => get.value(a) - get.value(b));
          for (let i = 1; i < discards.length; i++) {
            if (discards.slice(0, i).some((card) => get.suit(card) == get.suit(discards[i]))) {
              discards.splice(i--, 1);
            }
          }
          cards2.removeArray(discards);
          if (!cards2.length || !discards.length) {
            return 0;
          }
          if (discards.some((card) => {
            return get.suit(card) == "heart";
          }) && cards2.some((card) => {
            return get.type(card) != "equip" && (function(card2, player3) {
              const num2 = get.info("fakezhufu").getMaxUseTarget(card2, player3);
              return num2 != -1 && game.countPlayer((target3) => player3.canUse(card2, target3, true, true) && get.effect(target3, card2, player3, player3) > 0) > num2;
            })(card, player2) && game.hasPlayer((target3) => {
              return target3.isFriendOf(player2) && target3.hasCard((cardx) => {
                return lib.filter.cardDiscardable(cardx, target3) && get.type2(cardx) == get.type2(card);
              }, "h");
            });
          }) || discards.some((card) => {
            return get.suit(card) == "diamond" && cards2.some((cardx) => {
              return get.type(cardx) != "equip" && !game.hasPlayer((target3) => {
                return target3.countCards("h") > player2.countCards("h") - (get.position(card) == "h" ? 1 : 0) - (get.position(cardx) == "h" ? 1 : 0);
              });
            });
          }) || discards.some((card) => {
            return get.suit(card) == "spade";
          }) && player2.getHp() == 1 || discards.some((card) => {
            return get.suit(card) == "club" && cards2.some((cardx) => {
              return get.tag(cardx, "damage") && player2.countCards("h") - (get.position(card) == "h" ? 1 : 0) - (get.position(cardx) == "h" ? 1 : 0) == 0;
            });
          })) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          content(storage) {
            const suitStorage = storage.slice().sort((a, b) => lib.suit.indexOf(a[0]) - lib.suit.indexOf(b[0]));
            const suits = suitStorage.reduce((str2, list) => str2 + get.translation(list[0]), "");
            const usedSuits = suitStorage.filter((list) => list[1]).reduce((str2, list) => str2 + get.translation(list[0]), "");
            let str = "";
            str += "<li>\u5DF2\u5F03\u7F6E\u8FC7\u7684\u82B1\u8272\uFF1A";
            str += suits;
            if (usedSuits.length) {
              str += "<br><li>\u5DF2\u89E6\u53D1\u8FC7\u7684\u82B1\u8272\uFF1A";
              str += usedSuits;
            }
            return str;
          }
        },
        audio: "spwuku",
        trigger: { player: "yingbian" },
        filter(event2, player2) {
          return player2.getStorage("fakezhufu_effect").some((list) => !list[1]);
        },
        forced: true,
        firstDo: true,
        async content(event2, trigger2, player2) {
          const list = player2.getStorage("fakezhufu_effect").filter((i) => !i[1]);
          const forced = (function(trigger3, player3) {
            if (trigger3.forceYingbian || player3.hasSkillTag("forceYingbian")) {
              return true;
            }
            const list2 = trigger3.temporaryYingbian || [];
            return list2.includes("force") || get.cardtag(trigger3.card, "yingbian_force");
          })(trigger2, player2);
          if (forced) {
            player2.popup("yingbian_force_tag", lib.yingbian.condition.color.get("force"));
            game.log(player2, "\u89E6\u53D1\u4E86", "#g\u3010\u6CE8\u5085\u3011", "\u4E3A", trigger2.card, "\u6DFB\u52A0\u7684\u5E94\u53D8\u6761\u4EF6");
          }
          const hasYingBian = trigger2.temporaryYingbian || [], map = get.info("fakezhufu").YingBianMap;
          for (const j of list) {
            player2.storage.fakezhufu_effect[player2.getStorage("fakezhufu_effect").indexOf(j)][1] = true;
            const tag = map[j[0]][0], eff = map[j[0]][1];
            if (get.cardtag(trigger2.card, `yingbian_${tag}`)) {
              continue;
            }
            if (j[0] == "heart") {
              if (!forced && !hasYingBian.includes("add")) {
                const result2 = await lib.yingbian.condition.complex.get("zhuzhan")(trigger2).forResult();
                if (result2.bool) {
                  game.log(player2, "\u89E6\u53D1\u4E86", "#g\u3010\u6CE8\u5085\u3011", "\u4E3A", trigger2.card, "\u6DFB\u52A0\u7684\u5E94\u53D8\u6761\u4EF6\uFF08", "#g" + get.translation(j[0]), "\uFF09");
                  trigger2.yingbian_addTarget = true;
                  player2.addTempSkill("yingbian_changeTarget");
                }
              } else {
                if (!forced) {
                  game.log(player2, "\u89E6\u53D1\u4E86", "#g\u3010\u6CE8\u5085\u3011", "\u4E3A", trigger2.card, "\u6DFB\u52A0\u7684\u5E94\u53D8\u6761\u4EF6\uFF08", "#g" + get.translation(j[0]), "\uFF09");
                }
                trigger2.yingbian_addTarget = true;
                player2.addTempSkill("yingbian_changeTarget");
              }
            } else {
              const goon = hasYingBian.includes(eff) || lib.yingbian.condition.simple.get(tag)(trigger2);
              if (!forced && goon) {
                player2.popup("yingbian_force_tag", lib.yingbian.condition.color.get(eff));
                game.log(player2, "\u89E6\u53D1\u4E86", "#g\u3010\u6CE8\u5085\u3011", "\u4E3A", trigger2.card, "\u6DFB\u52A0\u7684\u5E94\u53D8\u6761\u4EF6\uFF08", "#g" + get.translation(j[0]), "\uFF09");
              }
              if (forced || goon) {
                await game.yingbianEffect(trigger2, lib.yingbian.effect.get(eff));
              }
            }
          }
        }
      }
    },
    YingBianMap: {
      heart: ["zhuzhan", "add"],
      diamond: ["fujia", "hit"],
      spade: ["canqu", "draw"],
      club: ["kongchao", "damage"]
    },
    getMaxUseTarget(card, player2) {
      let range;
      const select = get.copy(get.info(card).selectTarget);
      if (select == void 0) {
        range = [1, 1];
      } else if (typeof select == "number") {
        range = [select, select];
      } else if (get.itemtype(select) == "select") {
        range = select;
      } else if (typeof select == "function") {
        range = select(card, player2);
        if (typeof range == "number") {
          range = [range, range];
        }
      }
      game.checkMod(card, player2, range, "selectTarget", player2);
      return range;
    }
  },
  fakeguishu: {
    inherit: "hmkguishu",
    usable: 1
  },
  fakeyuanyu: {
    inherit: "hmkyuanyu",
    filter(event2, player2) {
      if (event2.num <= 0 || !event2.source) {
        return false;
      }
      return !event2.source.inRange(player2);
    },
    content() {
      trigger.num--;
    },
    ai: {
      effect: {
        target(card, player2, target2) {
          if (player2.hasSkillTag("jueqing", false, target2)) {
            return;
          }
          if (player2.inRange(target2)) {
            return;
          }
          const num2 = get.tag(card, "damage");
          if (num2) {
            if (num2 > 1) {
              return 0.5;
            }
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  fakemibei: {
    audio: "mibei",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event2, player2) {
      return !player2.isMaxHandcard();
    },
    async cost(event2, trigger2, player2) {
      const filterTarget = (card, player3, target2) => {
        return target2 != player3 && target2.isMaxHandcard();
      }, targetx = game.filterPlayer((current) => filterTarget(null, player2, current));
      if (targetx.length == 1) {
        event2.result = { bool: true, targets: targetx };
      } else {
        event2.result = await player2.chooseTarget(filterTarget, true).set("prompt2", lib.translate.fakemibei_info).set("prompt", "\u8BF7\u9009\u62E9\u3010\u79D8\u5907\u3011\u7684\u76EE\u6807").set("ai", (target2) => {
          const player3 = get.event().player;
          return get.attitude(player3, target2);
        }).forResult();
      }
    },
    preHidden: true,
    async content(event2, trigger2, player2) {
      const target2 = event2.targets[0];
      const { junling, targets: targets2 } = await target2.chooseJunlingFor(player2).forResult();
      const { index } = await player2.chooseJunlingControl(target2, junling, targets2).set("prompt", "\u79D8\u5907\uFF1A\u662F\u5426\u6267\u884C\u519B\u4EE4\uFF1F").forResult();
      if (index == 0) {
        await player2.carryOutJunling(target2, junling, targets2);
      }
    },
    group: "fakemibei_junling",
    subSkill: {
      junling: {
        audio: "mibei",
        trigger: { player: ["carryOutJunlingEnd", "chooseJunlingControlEnd"] },
        filter(event2, player2) {
          if (event2.name == "carryOutJunling") {
            return event2.source.countCards("h") > player2.countCards("h");
          }
          return event2.result.index == 1 && player2.countCards("h");
        },
        forced: true,
        locked: false,
        async content(event2, trigger2, player2) {
          if (trigger2.name == "carryOutJunling") {
            const num2 = Math.min(5, trigger2.source.countCards("h") - player2.countCards("h"));
            await player2.draw(num2);
          } else {
            const { bool, cards: cards2 } = await player2.chooseCard("\u79D8\u5907\uFF1A\u5C55\u793A\u4E00\u81F3\u4E09\u5F20\u624B\u724C\uFF0C\u672C\u56DE\u5408\u4F60\u53EF\u4EE5\u5C06\u5176\u4E2D\u4E00\u5F20\u724C\u5F53\u4F5C\u53E6\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u4E00\u6B21", [1, 3], true).set("ai", (card) => {
              const player3 = get.event().player, goon = _status.currentPhase == player3;
              if (goon) {
                return player3.getUseValue(card) / get.value(card);
              }
              return get.value(card);
            }).forResult();
            if (bool) {
              await player2.showCards(cards2, get.translation(player2) + "\u53D1\u52A8\u4E86\u3010\u79D8\u5907\u3011");
              player2.addGaintag(cards2, "fakemibei_effect");
              player2.addTempSkill("fakemibei_effect");
            }
          }
        }
      },
      effect: {
        charlotte: true,
        onremove(player2) {
          player2.removeGaintag("fakemibei_effect");
        },
        hiddenCard(player2, name) {
          const cards2 = player2.getCards("h", (card) => card.hasGaintag("fakemibei_effect"));
          if (cards2.length < 2) {
            return false;
          }
          const type = get.type(name);
          if (type != "basic" && type != "trick") {
            return false;
          }
          return cards2.slice().map((i) => i.name).includes(name);
        },
        audio: "mibei",
        enable: "phaseUse",
        chooseButton: {
          dialog(event2, player2) {
            const list = player2.getCards("h", (card) => {
              const type = get.type(card);
              if (type != "basic" && type != "trick") {
                return false;
              }
              return card.hasGaintag("fakemibei_effect");
            }).sort((a, b) => {
              return lib.inpile.indexOf(a.name) + get.natureList(a, false).reduce((sum, nature) => {
                return sum + lib.inpile_nature.indexOf(nature);
              }, 0) - lib.inpile.indexOf(b.name) - get.natureList(b, false).reduce((sum, nature) => {
                return sum + lib.inpile_nature.indexOf(nature);
              }, 0);
            }).slice().map((card) => [get.translation(get.type(card)), "", card.name, card.nature]);
            return ui.create.dialog("\u79D8\u5907", [list, "vcard"]);
          },
          filter(button, player2) {
            const event2 = get.event().getParent();
            return event2.filterCard({ name: button.link[2], nature: button.link[3] }, player2, event2);
          },
          check(button) {
            const player2 = get.event().player;
            const card = { name: button.link[2], nature: button.link[3] };
            if (player2.countCards("hes", (cardx) => cardx.name == card.name)) {
              return 0;
            }
            return player2.getUseValue(card);
          },
          backup(links, player2) {
            return {
              audio: "chengshang",
              filterCard(card, player3) {
                const cardx = get.info("fakemibei_effect_backup").viewAs;
                if (cardx.name == card.name && cardx.nature == card.nature) {
                  return false;
                }
                return card.hasGaintag("fakemibei_effect");
              },
              position: "h",
              popname: true,
              log: false,
              precontent() {
                player2.logSkill("fakemibei_effect");
                player2.tempBanSkill("fakemibei_effect", null, false);
              },
              viewAs: {
                name: links[0][2],
                nature: links[0][3]
              }
            };
          },
          prompt(links, player2) {
            return "\u5C06\u4E00\u5F20\u201C\u79D8\u5907\u201D\u724C\u5F53\u4F5C" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
          }
        }
      }
    }
  },
  fakeqizhi: {
    audio: "qizhi",
    trigger: { player: "useCard1" },
    filter(event2, player2) {
      if (!event2.targets || !event2.targets.length) {
        return false;
      }
      if (_status.currentPhase != player2) {
        return false;
      }
      if (get.type(event2.card) == "equip") {
        return false;
      }
      return game.hasPlayer((target2) => !event2.targets.includes(target2) && target2.countCards("he") > 0);
    },
    direct: false,
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt2("fakeqizhi"), (card, player3, target2) => {
        return !get.event().getTrigger().targets.includes(target2) && target2.countCards("he") > 0;
      }).set("ai", (target2) => {
        const player3 = get.event().player;
        if (target2 == player3) {
          return 2;
        }
        if (get.attitude(player3, target2) <= 0) {
          return 1;
        }
        return 0.5;
      }).forResult();
    },
    async content(event2, trigger2, player2) {
      const target2 = event2.targets[0];
      const { bool, cards: cards2 } = await player2.discardPlayerCard(target2, "he", true).forResult();
      if (bool) {
        await target2.draw();
        if (cards2.some((i) => get.suit(i, target2) == get.suit(trigger2.card))) {
          trigger2.forceYingbian = true;
        }
      }
    }
  },
  fakejinqu: {
    audio: "jinqu",
    trigger: { player: "phaseJieshuBegin" },
    check(event2, player2) {
      return player2.getHistory("useSkill", (evt) => {
        return evt.skill == "fakeqizhi";
      }).length >= player2.countCards("h");
    },
    prompt2(event2, player2) {
      const num2 = player2.getHistory("useSkill", (evt) => evt.skill == "fakeqizhi").length;
      return "\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u624B\u724C\u5F03\u7F6E\u81F3" + get.cnNumber(num2) + "\u5F20";
    },
    content() {
      "step 0";
      player.draw(2);
      "step 1";
      var dh = player.countCards("h") - player.getHistory("useSkill", (evt) => {
        return evt.skill == "fakeqizhi";
      }).length;
      if (dh > 0) {
        player.chooseToDiscard(dh, true);
      }
    },
    ai: { combo: "fakeqizhi" }
  },
  fakejuzhan: {
    zhuanhuanji: true,
    locked: false,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176X\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u5747\u660E\u7F6E\uFF0C\u5219\u5176\u53EF\u4EE5\u6697\u7F6E\u6B64\u6B66\u5C06\u724C\uFF0C\u4E14\u4F60\u672C\u56DE\u5408\u4E0D\u80FD\u660E\u7F6E\u6B64\u6B66\u5C06\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\u4E14\u81F3\u5C11\u4E3A1\uFF09";
        }
        return "\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u5404\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u5176\u6B66\u5C06\u724C\u5747\u660E\u7F6E\uFF0C\u5219\u4F60\u53EF\u4EE5\u6697\u7F6E\u5176\u4E00\u5F20\u6B66\u5C06\u724C\uFF0C\u4E14\u5176\u672C\u56DE\u5408\u4E0D\u80FD\u660E\u7F6E\u6B64\u6B66\u5C06\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\u4E14\u81F3\u5C11\u4E3A1\uFF09";
      }
    },
    audio: "nzry_juzhan_1",
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event2, player2, name) {
      if (event2.card.name != "sha" || player2._isInJuzhan == name) {
        return false;
      }
      const storage = player2.storage.fakejuzhan;
      if (event2.player == player2 != Boolean(storage)) {
        return false;
      }
      if (storage && !event2.target.countCards("he")) {
        return false;
      }
      return true;
    },
    async cost(event2, trigger2, player2) {
      const storage = player2.storage.fakejuzhan, target2 = trigger2[storage ? "target" : "player"];
      event2.result = await player2.chooseBool(get.prompt2(event2.skill, target2)).setHiddenSkill("fakejuzhan").forResult();
      if (event2.result.bool) {
        player2._isInJuzhan = event2.triggername;
      }
    },
    async content(event2, trigger2, player2) {
      delete player2._isInJuzhan;
      const storage = player2.storage.fakejuzhan;
      player2.changeZhuanhuanji("fakejuzhan");
      const target2 = trigger2[storage ? "target" : "player"];
      const num2 = Math.max(target2.getDamagedHp(), 1);
      if (!storage) {
        await player2.draw(num2, "nodelay");
        await target2.draw(num2);
        if (!target2.isUnseen(2)) {
          const { bool, links } = await player2.chooseButton(["\u62D2\u6218\uFF1A\u662F\u5426\u6697\u7F6E" + get.translation(target2) + "\u7684\u4E00\u5F20\u6B66\u5C06\u724C\uFF1F", '<div class="text center">' + get.translation(target2) + "\u7684\u6B66\u5C06\u724C</div>", [[target2.name1, target2.name2], "character"]]).set("filterButton", (button) => !get.is.jun(button.link)).forResult();
          if (bool) {
            await target2.hideCharacter(target2.name1 == links[0] ? 0 : 1);
            target2.addTempSkill("donggui2");
          }
        }
      } else {
        await player2.gainPlayerCard(target2, num2, "he", true, "allowChooseAll");
        const names = [player2.name1, player2.name2].filter((i) => {
          return get.character(i, 3).includes("fakejuzhan");
        });
        if (!player2.isUnseen(2) && names.length) {
          const { bool, links } = await target2.chooseBool("\u62D2\u6218\uFF1A\u662F\u5426\u6697\u7F6E" + get.translation(player2) + "\u7684" + (names.includes(player2.name1) ? "\u4E3B\u5C06" : "") + (names.length > 1 ? "\u548C" : "") + (names.includes(player2.name2) ? "\u526F\u5C06" : "") + "?").forResult();
          if (bool) {
            if (names.includes(player2.name1)) {
              await player2.hideCharacter(0);
            }
            if (names.includes(player2.name2)) {
              await player2.hideCharacter(1);
            }
            player2.addTempSkill("donggui2");
          }
        }
      }
    },
    group: "fakejuzhan_mark",
    subSkill: {
      mark: {
        charlotte: true,
        trigger: { player: ["hideCharacterBegin", "showCharacterEnd"] },
        filter(event2, player2) {
          var _a;
          if (event2.name == "hideCharacter") {
            return get.character(event2.toHide, 3).includes("fakejuzhan");
          }
          return (_a = event2.toShow) == null ? void 0 : _a.some((name) => {
            return get.character(name, 3).includes("fakejuzhan");
          });
        },
        forced: true,
        popup: false,
        firstDo: true,
        content() {
          player[(trigger.name == "hideCharacter" ? "un" : "") + "markSkill"]("fakejuzhan");
        }
      }
    }
  },
  fakedanshou: {
    audio: "mobiledanshou",
    trigger: { global: "phaseZhunbeiBegin" },
    filter(event2, player2) {
      return ["h", "e", "j"].some((pos) => {
        const cards2 = player2.getCards(pos);
        return cards2.length > 0 && cards2.every((card) => lib.filter.cardDiscardable(card, player2));
      });
    },
    async cost(event2, trigger2, player2) {
      let list = [], map = { h: "\u624B\u724C\u533A", e: "\u88C5\u5907\u533A", j: "\u5224\u5B9A\u533A" };
      list.addArray(
        ["h", "e", "j"].filter((pos) => {
          const cards2 = player2.getCards(pos);
          return cards2.length > 0 && cards2.every((card) => lib.filter.cardDiscardable(card, player2));
        }).map((i) => map[i])
      );
      list.push("cancel2");
      const { control } = await player2.chooseControl(list).set("prompt", get.prompt2("fakedanshou", trigger2.player)).set("ai", () => {
        const player3 = get.event().player, controls = get.event().controls.slice();
        if (controls.includes("\u5224\u5B9A\u533A")) {
          return "\u5224\u5B9A\u533A";
        }
        if (controls.includes("\u88C5\u5907\u533A") && player3.countCards("e") < 3) {
          return "\u88C5\u5907\u533A";
        }
        if (controls.includes("\u624B\u724C\u533A") && player3.countCards("e") < 5) {
          return "\u624B\u724C\u533A";
        }
        return "cancel2";
      }).forResult();
      event2.result = { bool: control != "cancel2", cost_data: control };
    },
    round: 1,
    logTarget: "player",
    async content(event2, trigger2, player2) {
      player2.popup(event2.cost_data);
      await player2.discard(player2.getCards({ \u624B\u724C\u533A: "h", \u88C5\u5907\u533A: "e", \u5224\u5B9A\u533A: "j" }[event2.cost_data]));
      player2.addTempSkill("fakedanshou_effect");
      player2.addMark("fakedanshou_effect", 1, false);
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player2) {
          delete player2.storage.fakedanshou_effect;
          delete player2._fakedanshou_effect;
        },
        audio: "mobiledanshou",
        trigger: {
          global: ["phaseJudgeBegin", "phaseDrawBegin", "phaseUseBegin", "phaseDiscardBegin"]
        },
        async cost(event2, trigger2, player2) {
          const { control } = await player2.chooseControl("\u6478\u724C", "\u589E\u52A0\u6478\u724C\u6570").set("prompt", `\u80C6\u5B88\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879\uFF08\u5F53\u524D\u4E3A${get.translation(trigger2.name)}\uFF09`).set("ai", () => {
            const player3 = get.event().player, trigger3 = get.event().getTrigger();
            if (trigger3.name == "phaseJudge") {
              return "\u589E\u52A0\u6478\u724C\u6570";
            }
            if (trigger3.name == "phaseDiscard") {
              return "\u6478\u724C";
            }
            if (trigger3.name == "phaseDraw") {
              if (get.damageEffect(trigger3.player, player3, player3) > 0) {
                player3._fakedanshou_effect = true;
                return "\u589E\u52A0\u6478\u724C\u6570";
              }
            }
            return player3._fakedanshou_effect ? "\u589E\u52A0\u6478\u724C\u6570" : "\u6478\u724C";
          }).forResult();
          event2.result = { bool: true, cost_data: control };
        },
        logTarget: "player",
        async content(event2, trigger2, player2) {
          if (event2.cost_data == "\u589E\u52A0\u6478\u724C\u6570") {
            player2.addMark("fakedanshou_effect", 1, false);
          } else {
            const num2 = player2.countMark("fakedanshou_effect");
            await player2.draw(num2);
            if (num2 >= 4) {
              const { bool } = await player2.chooseBool("\u80C6\u5B88\uFF1A\u662F\u5426\u5BF9" + get.translation(trigger2.player) + "\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F").set("choice", get.damageEffect(trigger2.player, player2, player2) > 0).forResult();
              if (bool) {
                player2.line(trigger2.player);
                await trigger2.player.damage();
              }
            }
          }
        }
      }
    }
  },
  fakexunxi: {
    trigger: { global: "showCharacterEnd" },
    filter(event2, player2) {
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      return event2.player != player2 && event2.player != _status.currentPhase && player2.canUse(card, event2.player, false);
    },
    check(event2, player2) {
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      return get.effect(event2.player, card, player2, player2) > 0;
    },
    logTarget: "player",
    async content(event2, trigger2, player2) {
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      await player2.useCard(card, trigger2.player, false);
    }
  },
  fakehuanjia: {
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event2, player2) {
      if (event2.card.name != "sha") {
        return false;
      }
      if (event2.target == player2) {
        if (player2.getStorage("fakehuanjia_used").includes(2)) {
          return false;
        }
        return event2.player.getEquips(2).length;
      }
      if (event2.targets.length != 1) {
        return false;
      }
      if (player2.getStorage("fakehuanjia_used").includes(1)) {
        return false;
      }
      return event2.target.getEquips(1).length;
    },
    logTarget(event2, player2) {
      return event2.target == player2 ? event2.player : event2.target;
    },
    forced: true,
    async content(event2, trigger2, player2) {
      player2.addTempSkill("fakehuanjia_used");
      if (trigger2.target == player2) {
        player2.markAuto("fakehuanjia_used", [2]);
        if (!player2.getEquips(2).length && player2.hasEmptySlot(2)) {
          player2.addSkill("fakehuanjia_equip2");
          player2.markAuto("fakehuanjia_equip2", [trigger2.player]);
          player2.when({
            global: "phaseAfter",
            player: ["equipEnd", "disableEquipEnd", "die"]
          }).filter((evt, player3) => {
            if (evt.name == "phase" || evt.name == "die") {
              return true;
            }
            if (evt.name == "discardEquip") {
              return !player3.hasEmptySlot(2);
            }
            return get.type(evt.card) == "equip2";
          }).step(async () => player2.removeSkill("fakehuanjia_equip2"));
          const cards2 = trigger2.player.getEquips(2);
          if (cards2.length) {
            player2.addExtraEquip("fakehuanjia_equip2", cards2);
            const skills = cards2.reduce((list, card) => {
              if (get.info(card) && get.info(card).skills) {
                list.addArray(get.info(card).skills);
              }
              return list;
            }, []);
            if (skills.length) {
              player2.addAdditionalSkill("fakehuanjia_equip2", skills);
            }
          }
        }
      } else {
        player2.markAuto("fakehuanjia_used", [1]);
        if (!player2.getEquips(1).length && player2.hasEmptySlot(1)) {
          player2.addSkill("fakehuanjia_equip1");
          player2.markAuto("fakehuanjia_equip1", [trigger2.target]);
          player2.when({
            global: "phaseAfter",
            player: ["equipEnd", "disableEquipEnd", "die"]
          }).filter((evt, player3) => {
            if (evt.name == "phase" || evt.name == "die") {
              return true;
            }
            if (evt.name == "discardEquip") {
              return !player3.hasEmptySlot(1);
            }
            return get.type(evt.card) == "equip1";
          }).step(async () => player2.removeSkill("fakehuanjia_equip1"));
          const cards2 = trigger2.target.getEquips(1);
          if (cards2.length) {
            player2.addExtraEquip("fakehuanjia_equip1", cards2);
            const skills = cards2.reduce((list, card) => {
              if (get.info(card) && get.info(card).skills) {
                list.addArray(get.info(card).skills);
              }
              return list;
            }, []);
            if (skills.length) {
              player2.addAdditionalSkill("fakehuanjia_equip1", skills);
            }
          }
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      equip1: {
        charlotte: true,
        onremove(player2, skill) {
          delete player2.storage[skill];
          player2.removeExtraEquip(skill);
        },
        mark: true,
        marktext: "\u653B",
        mod: {
          attackRange(player2, num2) {
            const targets2 = player2.getStorage("fakehuanjia_equip1").filter((i) => i.isIn());
            return num2 + targets2.reduce((sum, target2) => {
              return sum + target2.getEquipRange();
            }, 0);
          }
        },
        intro: { content: "\u89C6\u4E3A\u88C5\u5907$\u7684\u6B66\u5668" },
        trigger: {
          global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter", "die"]
        },
        filter(event2, player2) {
          return game.hasPlayer((target2) => {
            if (!player2.getStorage("fakehuanjia_equip1").includes(target2)) {
              return false;
            }
            if (event2.name == "die" && event2.player == target2) {
              return true;
            }
            if (event2.name == "equip" && event2.player == target2) {
              return get.subtype(event2.card) == "equip1";
            }
            if (event2.getl) {
              const evt = event2.getl(target2);
              return evt && evt.player == target2 && evt.es && evt.es.some((i) => get.subtype(i) == "equip1");
            }
            return false;
          });
        },
        forced: true,
        popup: false,
        content() {
          const targets2 = player.getStorage("fakehuanjia_equip1").filter((i) => i.isIn());
          const list = targets2.reduce(
            (list2, target2) => {
              const cards2 = target2.getEquips(1);
              if (cards2.length) {
                list2.equips.addArray(cards2.map((card) => card.name));
                const skills = cards2.reduce((listx, card) => {
                  if (get.info(card) && get.info(card).skills) {
                    listx.addArray(get.info(card).skills);
                  }
                  return listx;
                }, []);
                if (skills.length) {
                  list2.skills.addArray(skills);
                }
              }
              return list2;
            },
            { equips: [], skills: [] }
          );
          player.addExtraEquip("fakehuanjia_equip1", list.equips);
          player.addAdditionalSkill("fakehuanjia_equip1", list.skills);
        }
      },
      equip2: {
        charlotte: true,
        onremove(player2, skill) {
          delete player2.storage[skill];
          player2.removeExtraEquip(skill);
        },
        mark: true,
        marktext: "\u9632",
        intro: { content: "\u89C6\u4E3A\u88C5\u5907$\u7684\u9632\u5177" },
        trigger: {
          global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter", "die"]
        },
        filter(event2, player2) {
          return game.hasPlayer((target2) => {
            if (!player2.getStorage("fakehuanjia_equip2").includes(target2)) {
              return false;
            }
            if (event2.name == "die" && event2.player == target2) {
              return true;
            }
            if (event2.name == "equip" && event2.player == target2) {
              return get.subtype(event2.card) == "equip2";
            }
            if (event2.getl) {
              const evt = event2.getl(target2);
              return evt && evt.player == target2 && evt.es && evt.es.some((i) => get.subtype(i) == "equip2");
            }
            return false;
          });
        },
        forced: true,
        popup: false,
        content() {
          const targets2 = player.getStorage("fakehuanjia_equip2").filter((i) => i.isIn());
          const list = targets2.reduce(
            (list2, target2) => {
              const cards2 = target2.getEquips(2);
              if (cards2.length) {
                list2.equips.addArray(cards2.map((card) => card.name));
                const skills = cards2.reduce((listx, card) => {
                  if (get.info(card) && get.info(card).skills) {
                    listx.addArray(get.info(card).skills);
                  }
                  return listx;
                }, []);
                if (skills.length) {
                  list2.skills.addArray(skills);
                }
              }
              return list2;
            },
            { equips: [], skills: [] }
          );
          player.addExtraEquip("fakehuanjia_equip1", list.equips);
          player.addAdditionalSkill("fakehuanjia_equip1", list.skills);
        }
      }
    }
  },
  fakehuyuan: {
    audio: "yuanhu",
    trigger: { player: "phaseJieshuBegin" },
    filter(event2, player2) {
      return player2.countCards("he", (card) => {
        if (get.position(card) == "h" && _status.connectMode) {
          return true;
        }
        return get.type(card) == "equip";
      }) > 0;
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseCardTarget({
        prompt: get.prompt2("fakehuyuan"),
        filterCard(card) {
          return get.type(card) == "equip";
        },
        position: "he",
        filterTarget(card, player3, target2) {
          return target2.canEquip(card);
        },
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target2) {
          return get.attitude(_status.event.player, target2) - 3;
        }
      }).setHiddenSkill("fakehuyuan").forResult();
    },
    preHidden: true,
    async content(event2, trigger2, player2) {
      const card = event2.cards[0], target2 = event2.targets[0];
      if (target2 != player2) {
        player2.$give(card, target2, false);
      }
      await target2.equip(card);
    },
    group: "fakehuyuan_discard",
    subSkill: {
      discard: {
        trigger: { global: "equipEnd" },
        filter(event2, player2) {
          return _status.currentPhase == player2 && game.hasPlayer((target2) => {
            return get.distance(event2.player, target2) <= 1 && target2 != event2.player && target2.countCards("hej");
          });
        },
        async cost(event2, trigger2, player2) {
          event2.result = await player2.chooseTarget(get.prompt("fakehuyuan"), "\u5F03\u7F6E\u4E00\u540D\u4E0E" + get.translation(trigger2.player) + "\u8DDD\u79BB\u4E3A1\u4EE5\u5185\u7684\u53E6\u4E00\u540D\u89D2\u8272\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C", (card, player3, target2) => {
            const trigger3 = get.event().getTrigger();
            return get.distance(trigger3.player, target2) <= 1 && target2 != trigger3.player && target2.countCards("hej");
          }).set("ai", (target2) => {
            const player3 = get.event().player;
            return get.effect(target2, { name: "guohe" }, player3, player3);
          }).setHiddenSkill("fakehuyuan").forResult();
        },
        popup: false,
        async content(event2, trigger2, player2) {
          const target2 = event2.targets[0];
          player2.logSkill("fakehuyuan", target2);
          await player2.discardPlayerCard(target2, "hej", true);
        }
      }
    }
  },
  fakekeshou: {
    audio: "keshou",
    trigger: { player: "damageBegin3" },
    filter(event2, player2) {
      return event2.num > 0;
    },
    preHidden: true,
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseToDiscard(get.prompt("fakekeshou"), "\u5F03\u7F6E\u4E24\u5F20\u989C\u8272\u76F8\u540C\u7684\u724C\uFF0C\u4EE4\u5373\u5C06\u53D7\u5230\u7684\u4F24\u5BB3-1", "he", 2, (card) => {
        return !ui.selected.cards.length || get.color(card) == get.color(ui.selected.cards[0]);
      }).set("logSkill", "fakekeshou").set("complexCard", true).setHiddenSkill("fakekeshou").set("ai", (card) => {
        if (!_status.event.check) {
          return 0;
        }
        var player3 = _status.event.player;
        if (player3.hp == 1) {
          if (!player3.countCards("h", function(card2) {
            return get.tag(card2, "save");
          }) && !player3.hasSkillTag("save", true)) {
            return 10 - get.value(card);
          }
          return 7 - get.value(card);
        }
        return 6 - get.value(card);
      }).set("check", player2.countCards("h", { color: "red" }) > 1 || player2.countCards("h", { color: "black" }) > 1).forResult();
    },
    popup: false,
    async content(event2, trigger2, player2) {
      trigger2.num--;
    },
    group: "fakekeshou_draw",
    subSkill: {
      draw: {
        audio: "keshou",
        trigger: {
          player: "loseAfter",
          global: "loseAsyncAfter"
        },
        filter(event2, player2) {
          if (event2.type != "discard" || event2.getlx === false) {
            return false;
          }
          if (!(!player2.isUnseen() && !game.hasPlayer((current) => {
            return current != player2 && current.isFriendOf(player2);
          }))) {
            return false;
          }
          const evt = event2.getl(player2);
          return evt && evt.cards2 && evt.cards2.length > 1;
        },
        prompt2: "\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u4E3A\u7EA2\u8272\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C",
        async content(event2, trigger2, player2) {
          const result2 = await player2.judge((card) => {
            return get.color(card) == "red" ? 1 : 0;
          }).forResult();
          if (result2.judge > 0) {
            await player2.draw();
          }
        }
      }
    }
  },
  //国战典藏2023补充
  //吕范
  gzdiaodu: {
    audio: "diaodu",
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event2, player2) {
      return game.hasPlayer((current) => {
        if (!current.isFriendOf(player2)) {
          return false;
        }
        return current.countGainableCards(player2, "e") > 0;
      });
    },
    frequent: true,
    preHidden: true,
    async cost(event2, trigger2, player2) {
      const next = player2.chooseTarget(get.prompt2("gzdiaodu"), (_card, player3, current) => current.isFriendOf(player3) && current.countGainableCards(player3, "e") > 0);
      next.set("ai", (target2) => {
        let num2 = 0;
        if (target2.hasSkill("gz_xiaoji")) {
          num2 += 2.5;
        }
        if (target2.isDamaged() && target2.getEquip("baiyin")) {
          num2 += 2.5;
        }
        if (target2.hasSkill("xuanlve")) {
          num2 += 2;
        }
        return num2;
      });
      next.setHiddenSkill("gzdiaodu");
      event2.result = await next.forResult();
    },
    logTarget: "targets",
    async content(event2, trigger2, player2) {
      const target2 = event2.targets[0];
      const result2 = await player2.gainPlayerCard(target2, "e", true).forResult();
      if (!result2.bool) {
        return;
      }
      const card = result2.cards[0];
      if (!player2.getCards("h").includes(card)) {
        return;
      }
      const result22 = await player2.chooseTarget("\u5C06" + get.translation(card, void 0) + "\u4EA4\u7ED9\u53E6\u4E00\u540D\u89D2\u8272", (_card, player3, current) => current != player3 && current != _status.event.target, true).set("target", target2).forResult();
      if (result22.bool) {
        const target22 = result22.targets[0];
        player2.line(target22, "green");
        await player2.give(card, target22);
      }
    },
    group: "gzdiaodu_use",
    subSkill: {
      use: {
        audio: "diaodu",
        trigger: {
          global: "useCard"
        },
        filter(event2, player2) {
          if (get.type(event2.card) !== "equip") {
            return false;
          }
          if (!event2.player.isIn()) {
            return false;
          }
          if (!event2.player.isFriendOf(player2)) {
            return false;
          }
          return player2 === event2.player || player2.hasSkill("gzdiaodu");
        },
        logTarget: "player",
        async cost(event2, trigger2, player2) {
          const next = trigger2.player.chooseBool(get.prompt("gzdiaodu"), "\u6478\u4E00\u5F20\u724C");
          if (player2.hasSkill("gzdiaodu")) {
            next.set("frequentSkill", "gzdiaodu");
          }
          if (player2 === trigger2.player) {
            next.setHiddenSkill("gzdiaodu");
          }
          event2.result = await next.forResult();
        },
        async content(event2, trigger2, player2) {
          trigger2.player.draw("nodelay");
        }
      }
    }
  },
  // 回来吧老调度
  gzdiaodu_backports: {
    audio: "diaodu",
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event2, player2) {
      return game.hasPlayer((current) => {
        if (!current.isFriendOf(player2)) {
          return false;
        }
        return current.countGainableCards(player2, "e") > 0;
      });
    },
    frequent: true,
    preHidden: true,
    async cost(event2, trigger2, player2) {
      const next = player2.chooseTarget(get.prompt2("gzdiaodu_backports"), (_card, player3, current) => current.isFriendOf(player3) && current.countGainableCards(player3, "e") > 0);
      next.set("ai", (target2) => {
        let num2 = 0;
        if (target2.hasSkill("gz_xiaoji")) {
          num2 += 2.5;
        }
        if (target2.isDamaged() && target2.getEquip("baiyin")) {
          num2 += 2.5;
        }
        if (target2.hasSkill("xuanlve")) {
          num2 += 2;
        }
        return num2;
      });
      next.setHiddenSkill("gzdiaodu_backports");
      event2.result = await next.forResult();
    },
    logTarget: "targets",
    async content(event2, trigger2, player2) {
      const target2 = event2.targets[0];
      const result2 = await player2.gainPlayerCard(target2, "e", true).forResult();
      if (!result2.bool) {
        return;
      }
      const card = result2.cards[0];
      if (!player2.getCards("h").includes(card)) {
        return;
      }
      const next = player2.chooseTarget(`\u662F\u5426\u5C06${get.translation(card)}\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1F`);
      next.set("filterTarget", (_card, player3, current) => {
        return current !== player3 && current !== _status.event.target && player3.isFriendOf(current);
      });
      next.set("target", target2);
      const result22 = await next.forResult();
      if (result22.bool) {
        const target22 = result22.targets[0];
        player2.line(target22, "green");
        await player2.give(card, target22);
      }
    },
    group: "gzdiaodu_backports_use",
    subSkill: {
      use: {
        audio: "diaodu",
        trigger: {
          global: "useCard"
        },
        filter(event2, player2) {
          if (get.type(event2.card) !== "equip") {
            return false;
          }
          if (!event2.player.isIn()) {
            return false;
          }
          if (!event2.player.isFriendOf(player2)) {
            return false;
          }
          return player2 === event2.player || player2.hasSkill("gzdiaodu_backports");
        },
        logTarget: "player",
        async cost(event2, trigger2, player2) {
          const next = trigger2.player.chooseBool(get.prompt("gzdiaodu_backports"), "\u6478\u4E00\u5F20\u724C");
          if (player2.hasSkill("gzdiaodu_backports")) {
            next.set("frequentSkill", "gzdiaodu_backports");
          }
          if (player2 === trigger2.player) {
            next.setHiddenSkill("gzdiaodu_backports");
          }
          event2.result = await next.forResult();
        },
        async content(event2, trigger2, player2) {
          trigger2.player.draw("nodelay");
        }
      }
    }
  },
  //徐庶
  gzqiance: {
    trigger: { global: "useCardToPlayered" },
    filter(event2, player2) {
      if (!event2.isFirstTarget || get.type(
        /*2*/
        event2.card
      ) != "trick") {
        return false;
      }
      return event2.player.isFriendOf(player2) && event2.targets.some((target2) => target2.isMajor());
    },
    check(event2, player2) {
      var num2 = 0, targets2 = event2.targets.filter((target3) => target3.isMajor());
      for (var target2 of targets2) {
        num2 += get.sgn(get.attitude(player2, target2) * get.effect(target2, event2.card, event2.player, player2));
      }
      return num2 >= 0;
    },
    logTarget: "player",
    content() {
      trigger.getParent().directHit.addArray(trigger.targets.filter((target2) => target2.isMajor()));
    }
  },
  gzjujian: {
    init(player2) {
      if (player2.checkViceSkill("gzjujian") && !player2.viceChanged) {
        player2.removeMaxHp();
      }
    },
    viceSkill: true,
    audio: "gzjiancai",
    trigger: { global: "dying" },
    filter(event2, player2) {
      return event2.player.isFriendOf(player2);
    },
    forced: true,
    logTarget: "player",
    content() {
      trigger.player.recover(1 - trigger.player.hp);
      player.changeVice();
    }
  },
  //彭羕
  gztongling: {
    audio: "daming",
    trigger: { source: "damageSource" },
    filter(event2, player2) {
      if (event2.player.isFriendOf(player2)) {
        return false;
      }
      return player2.isPhaseUsing() && event2.player.isIn() && !player2.hasSkill("gztongling_used");
    },
    direct: true,
    content() {
      "step 0";
      var str = "";
      if (get.itemtype(trigger.cards) == "cards" && trigger.cards.filterInD().length) {
        str += "\uFF1B\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5176\u83B7\u5F97" + get.translation(trigger.cards.filterInD());
      }
      player.chooseTarget(get.prompt("gztongling"), "\u4EE4\u4E00\u540D\u52BF\u529B\u4E0E\u4F60\u76F8\u540C\u7684\u89D2\u8272\u9009\u62E9\u662F\u5426\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u724C\u3002\u82E5\u4F7F\u7528\u4E14\u6B64\u724C\uFF1A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E24\u5F20\u724C" + str, function(card, player2, target3) {
        return target3.isFriendOf(player2);
      }).set("ai", function(target3) {
        var aim = _status.event.aim;
        var cards2 = target3.getCards("hs", function(card) {
          return target3.canUse(card, aim, false) && get.effect(aim, card, target3, player) > 0 && get.effect(aim, card, target3, target3) > 0;
        });
        if (cards2.length) {
          return cards2.some((card) => get.tag(card, "damage")) ? 2 : 1;
        }
        return 0;
      }).set("aim", trigger.player);
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        event.target = target2;
        player.logSkill("gztongling", target2);
        player.addTempSkill("gztongling_used", "phaseUseAfter");
        player.line2([target2, trigger.player]);
        target2.chooseToUse(
          function(card, player2, event2) {
            return lib.filter.filterCard.apply(this, arguments);
          },
          "\u901A\u4EE4\uFF1A\u662F\u5426\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u724C\uFF1F"
        ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target3) {
          if (target3 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.targetEnabled.apply(this, arguments);
        }).set("sourcex", trigger.player).set("addCount", false);
      } else {
        event.finish();
      }
      "step 2";
      if (result.bool) {
        if (target2.hasHistory("sourceDamage", (evt) => evt.getParent(4).name == "gztongling")) {
          player.draw(2, "nodelay");
          target2.draw(2);
        } else {
          if (get.itemtype(trigger.cards) == "cards" && trigger.cards.filterInD().length && trigger.player.isIn()) {
            trigger.player.gain(trigger.cards.filterInD(), "gain2");
          }
        }
      }
    },
    subSkill: { used: { charlotte: true } }
  },
  gzjinyu: {
    audio: "xiaoni",
    trigger: { player: "showCharacterAfter" },
    filter(event2, player2) {
      if (!game.hasPlayer(function(current) {
        return get.distance(player2, current) <= 1;
      })) {
        return false;
      }
      return event2.toShow.some((name) => get.character(name, 3).includes("gzjinyu"));
    },
    logTarget(event2, player2) {
      return game.filterPlayer(function(current) {
        return get.distance(player2, current) <= 1;
      }).sortBySeat(player2);
    },
    forced: true,
    locked: false,
    content() {
      "step 0";
      event.targets = game.filterPlayer(function(current) {
        return get.distance(player, current) <= 1;
      }).sortBySeat(player);
      "step 1";
      var target2 = event.targets.shift();
      event.target = target2;
      if (!target2.isUnseen(2)) {
        if (get.is.jun(target2)) {
          event._result = { control: "\u526F\u5C06" };
        } else {
          target2.chooseControl("\u4E3B\u5C06", "\u526F\u5C06").set("prompt", "\u8FD1\u8C00\uFF1A\u8BF7\u6697\u7F6E\u4E00\u5F20\u6B66\u5C06\u724C").set("ai", function() {
            var target3 = _status.event.player;
            if (get.character(target3.name, 3).includes("gzjinyu")) {
              return "\u4E3B\u5C06";
            }
            if (get.character(target3.name2, 3).includes("gzjinyu")) {
              return "\u526F\u5C06";
            }
            if (lib.character[target3.name][3].some((skill) => {
              var info = get.info(skill);
              return info && info.ai && info.ai.maixie;
            })) {
              return "\u4E3B\u5C06";
            }
            if (target3.name == "gz_zhoutai") {
              return "\u526F\u5C06";
            }
            if (target3.name2 == "gz_zhoutai") {
              return "\u4E3B\u5C06";
            }
            return "\u526F\u5C06";
          });
        }
      } else {
        target2.chooseToDiscard(2, "he", true);
        event.goto(3);
      }
      "step 2";
      if (result.control) {
        target2.hideCharacter(result.control == "\u4E3B\u5C06" ? 0 : 1);
      }
      "step 3";
      if (event.targets.length) {
        event.goto(1);
      }
    }
  },
  //公孙渊
  gzrehuaiyi: {
    audio: "gzhuaiyi",
    enable: "phaseUse",
    locked: false,
    filter(event2, player2) {
      return player2.countCards("h") > 0;
    },
    usable: 1,
    delay: false,
    content() {
      "step 0";
      player.showHandcards();
      var hs = player.getCards("h"), color = get.color(hs[0], player);
      if (hs.length === 1 || !hs.some((card, index) => {
        return index > 0 && get.color(card) !== color;
      })) {
        event.finish();
      }
      "step 1";
      const list = [], bannedList = [], indexs = Object.keys(lib.color);
      player.getCards("h").forEach((card) => {
        const color2 = get.color(card, player);
        list.add(color2);
        if (!lib.filter.cardDiscardable(card, player, "gzrehuaiyi")) {
          bannedList.add(color2);
        }
      });
      list.removeArray(bannedList);
      list.sort((a, b) => indexs.indexOf(a) - indexs.indexOf(b));
      if (!list.length) {
        event.finish();
      } else if (list.length === 1) {
        event._result = { control: list[0] };
      } else {
        player.chooseControl(list.map((i) => `${i}2`)).set("ai", function() {
          var player2 = _status.event.player;
          if (player2.countCards("h", { color: "red" }) == 1 && player2.countCards("h", { color: "black" }) > 1) {
            return 1;
          }
          return 0;
        }).set("prompt", "\u8BF7\u9009\u62E9\u5F03\u7F6E\u4E00\u79CD\u989C\u8272\u7684\u6240\u6709\u624B\u724C");
      }
      "step 2";
      event.control = result.control.slice(0, result.control.length - 1);
      var cards2 = player.getCards("h", { color: event.control });
      player.discard(cards2);
      event.num = cards2.length;
      "step 3";
      player.chooseTarget("\u8BF7\u9009\u62E9\u81F3\u591A" + get.cnNumber(event.num) + "\u540D\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u83B7\u5F97\u8FD9\u4E9B\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\u3002", [1, event.num], function(card, player2, target2) {
        return target2 != player2 && target2.countCards("he") > 0;
      }).set("ai", function(target2) {
        return -get.attitude(_status.event.player, target2) + 0.5;
      });
      "step 4";
      if (result.bool && result.targets) {
        player.line(result.targets, "green");
        event.targets = result.targets;
        event.targets.sort(lib.sort.seat);
        event.cards = [];
      } else {
        event.finish();
      }
      "step 5";
      if (player.isIn() && event.targets.length) {
        player.gainPlayerCard(event.targets.shift(), "he", true);
      } else {
        event.finish();
      }
      "step 6";
      if (result.bool && result.cards && result.cards.length) {
        event.cards.addArray(result.cards);
      }
      if (event.targets.length) {
        event.goto(5);
      }
      "step 7";
      var hs = player.getCards("h");
      cards2 = cards2.filter(function(card) {
        return get.type(card) == "equip" && hs.includes(card);
      });
      if (cards2.length) {
        player.$give(cards2, player, false);
        game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u4E86\u6B66\u5C06\u724C\u4E0A");
        player.loseToSpecial(cards2, "gzrehuaiyi").visible = true;
      } else {
        event.finish();
      }
      "step 8";
      player.addSkill("gzrehuaiyi_unmark");
      player.markSkill("gzrehuaiyi");
      game.delayx();
    },
    ai: {
      order: 10,
      result: {
        player(player2, target2) {
          var map = {};
          for (var i of ["red", "black", "none"]) {
            if (player2.countCards("h", { color: i })) {
              map[i] = true;
            }
          }
          if (Object.keys(map).length < 2) {
            return 0;
          }
          var num2 = player2.maxHp - player2.countCards("s", function(card) {
            return card.hasGaintag("gzrehuaiyi");
          });
          if (player2.countCards("h", { color: "red" }) <= num2) {
            return 1;
          }
          if (player2.countCards("h", { color: "black" }) <= num2) {
            return 1;
          }
          return 0;
        }
      }
    },
    marktext: "\u5F02",
    intro: {
      mark(dialog, storage, player2) {
        var cards2 = player2.getCards("s", function(card) {
          return card.hasGaintag("gzrehuaiyi");
        });
        if (!cards2 || !cards2.length) {
          return;
        }
        dialog.addAuto(cards2);
      },
      markcount(storage, player2) {
        return player2.countCards("s", function(card) {
          return card.hasGaintag("gzrehuaiyi");
        });
      },
      onunmark(storage, player2) {
        var cards2 = player2.getCards("s", function(card) {
          return card.hasGaintag("gzrehuaiyi");
        });
        if (cards2.length) {
          player2.loseToDiscardpile(cards2);
        }
      }
    },
    mod: {
      aiOrder(player2, card, num2) {
        if (get.itemtype(card) == "card" && card.hasGaintag("gzrehuaiyi")) {
          return num2 + (player2.countCards("s", function(card2) {
            return card2.hasGaintag("gzrehuaiyi");
          }) > player2.maxHp ? 0.5 : -0.5);
        }
      }
    },
    subSkill: {
      unmark: {
        trigger: { player: "loseAfter" },
        filter(event2, player2) {
          if (!event2.ss || !event2.ss.length) {
            return false;
          }
          return !player2.countCards("s", function(card) {
            return card.hasGaintag("gzrehuaiyi");
          });
        },
        charlotte: true,
        forced: true,
        silent: true,
        content() {
          player.unmarkSkill("gzrehuaiyi");
          player.removeSkill("gzrehuaiyi_unmark");
        }
      }
    }
  },
  gzrezisui: {
    audio: "gzzisui",
    trigger: { player: "phaseDrawBegin2" },
    filter(event2, player2) {
      return !event2.numFixed && player2.countCards("s", function(card) {
        return card.hasGaintag("gzrehuaiyi");
      }) > 0;
    },
    forced: true,
    content() {
      trigger.num += player.countCards("s", function(card) {
        return card.hasGaintag("gzrehuaiyi");
      });
    },
    group: "gzrezisui_die",
    subSkill: {
      die: {
        audio: "gzzisui",
        trigger: { player: "phaseJieshuBegin" },
        filter(event2, player2) {
          return player2.countCards("s", function(card) {
            return card.hasGaintag("gzrehuaiyi");
          }) > player2.maxHp;
        },
        forced: true,
        content() {
          player.die();
        }
      }
    }
  },
  //南华老仙
  gztaidan: {
    derivation: "taipingyaoshu",
    audio: "tianshu",
    init(player2, skill) {
      player2.addExtraEquip(skill, "taipingyaoshu", true, (player3) => player3.hasEmptySlot(2) && lib.card.taipingyaoshu && !game.hasPlayer((current) => current.getEquip("taipingyaoshu")));
    },
    onremove(player2, skill) {
      player2.removeExtraEquip(skill);
    },
    locked: true,
    group: "gztaidan_taipingyaoshu"
  },
  gztaidan_taipingyaoshu: {
    equipSkill: true,
    mod: {
      maxHandcard(player2, num2) {
        if (!player2.hasEmptySlot(2) || game.hasPlayer((target2) => target2.getVEquip("taipingyaoshu"))) {
          return;
        }
        if (player2.hasSkill("hongfa")) {
          num2 += player2.getExpansions("huangjintianbingfu").length;
        }
        return num2 + game.countPlayer(function(current) {
          return current.isFriendOf(player2);
        });
      }
    },
    audio: "tianshu",
    inherit: "taipingyaoshu",
    filter(event2, player2) {
      if (!player2.hasEmptySlot(2) || game.hasPlayer((target2) => target2.getVEquip("taipingyaoshu"))) {
        return false;
      }
      return lib.skill.taipingyaoshu.filter(event2, player2);
    },
    noHidden: true,
    ai: {
      effect: {
        target(card, player2, target2) {
          if (!target2.hasEmptySlot(2) || game.hasPlayer((targetx) => targetx.getVEquip("taipingyaoshu"))) {
            return;
          }
          if (player2 == target2 && get.subtype(card) == "equip2") {
            if (get.equipValue(card) <= 7.5) {
              return 0;
            }
          }
          return lib.skill.taipingyaoshu.ai.effect.target.apply(this, arguments);
        }
      }
    }
  },
  gzrejinghe: {
    audio: "jinghe",
    enable: "phaseUse",
    usable: 1,
    //delay:0,
    content() {
      "step 0";
      if (!player.storage.gzrejinghe_tianshu) {
        var list = lib.skill.gzrejinghe.derivation.slice(0);
        list.remove("gzrejinghe_faq");
        var list2 = list.slice(0, get.rand(0, list.length));
        list.removeArray(list2);
        list.addArray(list2);
        player.storage.gzrejinghe_tianshu = list;
      } else {
        var first = player.storage.gzrejinghe_tianshu[0];
        player.storage.gzrejinghe_tianshu.remove(first);
        player.storage.gzrejinghe_tianshu.push(first);
      }
      game.log(player, "\u8F6C\u52A8\u4E86", "#g\u201C\u5929\u4E66\u201D");
      player.markSkill("gzrejinghe");
      var skill = player.storage.gzrejinghe_tianshu[0];
      event.skill = skill;
      var cardname = "gzrejinghe_" + skill;
      lib.card[cardname] = {
        fullimage: true,
        image: "character:re_nanhualaoxian"
      };
      lib.translate[cardname] = get.translation(skill);
      event.videoId = lib.status.videoId++;
      game.broadcastAll(
        function(player2, id, card) {
          ui.create.dialog(get.translation(player2) + "\u8F6C\u52A8\u4E86\u201C\u5929\u4E66\u201D", [[card], "card"]).videoId = id;
        },
        player,
        event.videoId,
        game.createCard(cardname, " ", " ")
      );
      game.delay(3);
      "step 1";
      game.broadcastAll("closeDialog", event.videoId);
      var targets2 = game.filterPlayer((current) => !current.hasSkill(event.skill));
      if (!targets2.length) {
        event.finish();
        return;
      }
      player.chooseTarget(
        "\u7ECF\u5408\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u3010" + get.translation(event.skill) + "\u3011",
        function(card, player2, target3) {
          return _status.event.targets.includes(target3);
        },
        true
      ).set("ai", function(target3) {
        var player2 = _status.event.player;
        return get.attitude(player2, target3);
      }).set("targets", targets2);
      "step 2";
      if (result.bool) {
        var target2 = result.targets[0], skill = event.skill;
        player.line(target2);
        player.addTempSkill("gzrejinghe_clear", { player: "phaseBegin" });
        target2.addAdditionalSkills("gzrejinghe_" + player.playerid, skill);
        target2.popup(skill);
      }
    },
    intro: {
      name: "\u5199\u6EE1\u6280\u80FD\u7684\u5929\u4E66",
      markcount: () => 8,
      mark(dialog, storage, player2) {
        dialog.content.style["overflow-x"] = "visible";
        var list = player2.storage.gzrejinghe_tianshu;
        var core = document.createElement("div");
        var centerX = -10, centerY = 80, radius = 80;
        var radian = Math.PI * 2 / list.length;
        for (var i = 0; i < list.length; i++) {
          var td = document.createElement("div");
          td.innerHTML = get.translation(list[i]).slice(0, 1);
          td.style.position = "absolute";
          core.appendChild(td);
          td.style.left = centerX + radius * Math.sin(radian * i) + "px";
          td.style.top = centerY - radius * Math.cos(radian * i) + "px";
        }
        dialog.content.appendChild(core);
      }
    },
    ai: {
      order: 10,
      result: { target: 1 }
    },
    derivation: ["gzrejinghe_faq", "leiji", "nhyinbing", "nhhuoqi", "nhguizhu", "nhxianshou", "nhlundao", "nhguanyue", "nhyanzheng"],
    subSkill: {
      clear: {
        onremove(player2) {
          game.countPlayer(function(current) {
            current.removeAdditionalSkills("gzrejinghe_" + player2.playerid);
          });
        }
      }
    }
  },
  //张鲁·新
  gzrebushi: {
    onremove: true,
    onunmark: true,
    intro: { content: "mark" },
    group: "gzrebushi_give",
    audio: "gzbushi",
    trigger: { player: ["phaseZhunbeiBegin", "phaseAfter"] },
    check(event2, player2) {
      return event2.name == "phase";
    },
    forced: true,
    locked: false,
    content() {
      "step 0";
      if (trigger.name == "phaseZhunbei") {
        var num2 = game.countPlayer() - player.hp - 2;
        if (num2 > 0) {
          player.chooseToDiscard(num2, "he", true);
        }
      } else {
        player.addMark("gzrebushi", player.hp);
        event.finish();
      }
      "step 1";
      player.removeMark("gzrebushi", player.countMark("gzrebushi"));
      if (!player.hasMark("gzrebushi")) {
        player.unmarkSkill("gzrebushi");
      }
    },
    ai: { mingzhi_no: true },
    subSkill: {
      give: {
        trigger: { global: "phaseZhunbeiBegin" },
        filter(event2, player2) {
          if (event2.player == player2) {
            return false;
          }
          return player2.hasMark("gzrebushi") && player2.countCards("he");
        },
        direct: true,
        content() {
          "step 0";
          player.chooseCard(get.prompt("gzrebushi"), "he", "\u5931\u53BB1\u4E2A\u201C\u4E49\u820D\u201D\u6807\u8BB0\uFF0C\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9" + get.translation(trigger.player) + "\u5E76\u6478\u4E24\u5F20\u724C").set("ai", function(card) {
            var player2 = _status.event.player;
            var trigger2 = _status.event.getTrigger();
            var target2 = trigger2.player;
            var num2 = 0, current = target2;
            while (current != player2) {
              if (current.isFriendOf(player2) && !current.isTurnedOver()) {
                num2++;
              }
              current = current.next;
            }
            if (num2 >= player2.countMark("gzrebushi") && !target2.isFriendOf(player2)) {
              return -1;
            }
            return 6 - get.value(card);
          });
          "step 1";
          if (result.bool) {
            player.logSkill("gzrebushi", trigger.player);
            player.removeMark("gzrebushi", 1);
            if (!player.hasMark("gzrebushi")) {
              player.unmarkSkill("gzrebushi");
            }
            trigger.player.gain(result.cards, player, "giveAuto");
            player.draw(2);
          }
        }
      }
    }
  },
  gzremidao: {
    group: "gzremidao_change",
    audio: "gzmidao",
    trigger: { player: "phaseJieshuBegin" },
    filter(event2, player2) {
      return !player2.getExpansions("gzremidao").length;
    },
    content() {
      "step 0";
      player.draw(2);
      "step 1";
      var cards2 = player.getCards("he");
      if (!cards2.length) {
        event.finish();
      } else if (cards2.length <= 2) {
        event._result = { bool: true, cards: cards2 };
      } else {
        player.chooseCard(2, "he", true, "\u9009\u62E9\u4E24\u5F20\u724C\u4F5C\u4E3A\u201C\u7C73\u201D");
      }
      "step 2";
      if (result.bool) {
        player.addToExpansion(result.cards, player, "give").gaintag.add("gzremidao");
      }
    },
    marktext: "\u7C73",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player2, skill) {
      var cards2 = player2.getExpansions(skill);
      if (cards2.length) {
        player2.loseToDiscardpile(cards2);
      }
    },
    subSkill: {
      change: {
        trigger: { global: "judge" },
        filter(event2, player2) {
          return player2.getExpansions("gzremidao").length && event2.player.isAlive();
        },
        direct: true,
        content() {
          "step 0";
          var list = player.getExpansions("gzremidao");
          player.chooseButton([get.translation(trigger.player) + "\u7684" + (trigger.judgestr || "") + "\u5224\u5B9A\u4E3A" + get.translation(trigger.player.judging[0]) + "\uFF0C" + get.prompt("gzremidao"), list, "hidden"], function(button) {
            var card2 = button.link;
            var trigger2 = _status.event.getTrigger();
            var player2 = _status.event.player;
            var judging = _status.event.judging;
            var result2 = trigger2.judge(card2) - trigger2.judge(judging);
            var attitude = get.attitude(player2, trigger2.player);
            if (result2 == 0) {
              return 0.5;
            }
            return result2 * attitude;
          }).set("judging", trigger.player.judging[0]).set("filterButton", function(button) {
            var player2 = _status.event.player;
            var card2 = button.link;
            var mod2 = game.checkMod(card2, player2, "unchanged", "cardEnabled2", player2);
            if (mod2 != "unchanged") {
              return mod2;
            }
            var mod = game.checkMod(card2, player2, "unchanged", "cardRespondable", player2);
            if (mod != "unchanged") {
              return mod;
            }
            return true;
          });
          "step 1";
          if (result.bool) {
            event.forceDie = true;
            player.respond(result.links, "gzremidao", "highlight", "noOrdering");
            result.cards = result.links;
            var card = result.cards[0];
            event.card = card;
          } else {
            event.finish();
          }
          "step 2";
          if (result.bool) {
            if (trigger.player.judging[0].clone) {
              trigger.player.judging[0].clone.classList.remove("thrownhighlight");
              game.broadcast(function(card2) {
                if (card2.clone) {
                  card2.clone.classList.remove("thrownhighlight");
                }
              }, trigger.player.judging[0]);
              game.addVideo("deletenode", player, get.cardsInfo([trigger.player.judging[0].clone]));
            }
            player.$gain2(trigger.player.judging[0]);
            player.gain(trigger.player.judging[0]);
            trigger.player.judging[0] = result.cards[0];
            trigger.orderingCards.addArray(result.cards);
            game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", card);
            game.delay(2);
          }
        },
        ai: {
          rejudge: true,
          tag: { rejudge: 0.6 }
        }
      }
    }
  },
  //许贡
  gzbiaozhao: {
    audio: "biaozhao",
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      var players = game.filterPlayer((current) => current != player2);
      if (players.length < 2) {
        return false;
      }
      for (var i = 0; i < players.length - 1; i++) {
        for (var j = i + 1; j < players.length; j++) {
          if (players[i].isEnemyOf(players[j])) {
            return true;
          }
        }
      }
      return false;
    },
    multitarget: true,
    complexTarget: true,
    complexSelect: true,
    selectTarget: 2,
    filterTarget(card, player2, target2) {
      if (target2 == player2) {
        return false;
      }
      var targets2 = ui.selected.targets;
      if (targets2.length == 0) {
        return player2.canUse("zhibi", target2);
      }
      return target2.isEnemyOf(targets2[0]);
    },
    targetprompt: ["\u88AB\u77E5\u5DF1\u77E5\u5F7C", "\u83B7\u5F97\u724C"],
    content() {
      "step 0";
      player.useCard({ name: "zhibi", isCard: true }, targets[0]);
      "step 1";
      if (player.countCards("he") > 0 && targets[1].isAlive()) {
        player.chooseCard("he", true, "\u4EA4\u7ED9" + get.translation(targets[1]) + "\u4E00\u5F20\u724C");
      } else {
        event.finish();
      }
      "step 2";
      player.give(result.cards, targets[1]);
      player.draw();
    },
    ai: {
      order: 6,
      result: {
        player(player2, target2) {
          if (ui.selected.targets.length) {
            return 0.1;
          }
          return get.effect(target2, { name: "zhibi" }, player2, player2) + 0.1;
        },
        target(player2, target2) {
          if (ui.selected.targets.length) {
            return 2;
          }
          return 0;
        }
      }
    }
  },
  gzyechou: {
    audio: "yechou",
    trigger: { player: "die" },
    forced: true,
    forceDie: true,
    skillAnimation: true,
    animationColor: "gray",
    logTarget: "source",
    filter(event2, player2) {
      return event2.source && event2.source.isIn() && player2.canUse("sha", event2.source, false);
    },
    content() {
      "step 0";
      var target2 = trigger.source;
      event.target = target2;
      target2.addTempSkill("gzyechou_unsavable");
      player.useCard({ name: "sha", isCard: true }, target2).set("forceDie", true).set("oncard", function() {
        _status.event.directHit.addArray(game.filterPlayer());
      });
      "step 1";
      player.addTempSkill("gzyechou_unequip");
      if (!target2.isIn() || !player.canUse("sha", target2, false)) {
        player.removeSkill("gzyechou_unequip");
        event.goto(3);
      } else {
        player.useCard(
          {
            name: "sha",
            isCard: true,
            storage: { gzyechou: true }
          },
          target2
        ).set("forceDie", true);
      }
      "step 2";
      player.removeSkill("gzyechou_unequip");
      if (!target2.isIn() || !player.canUse("sha", target2, false)) {
        event.goto(3);
      } else {
        player.useCard({ name: "sha", isCard: true }, target2).set("forceDie", true).set("oncard", function() {
          _status.event.baseDamage++;
        });
      }
      "step 3";
      target2.removeSkill("gzyechou_unsavable");
    },
    ai: {
      threaten: 1e-3
    },
    subSkill: {
      unsavable: {
        charlotte: true,
        mod: {
          targetEnabled(card, player2, target2) {
            if (card.name == "tao" && target2.isDying() && player2.isFriendOf(target2) && target2 != player2) {
              return false;
            }
          }
        }
      },
      unequip: {
        charlotte: true,
        ai: {
          unequip: true,
          skillTagFilter(player2, tag, arg) {
            if (!arg || !arg.card || !arg.card.storage || !arg.card.storage.gzyechou) {
              return false;
            }
          }
        }
      }
    }
  },
  //陈宫
  gzyinpan: {
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    content() {
      "step 0";
      event.targets = game.filterPlayer(function(current) {
        return current != target2 && current.isEnemyOf(target2);
      }).sortBySeat();
      "step 1";
      if (!event.target.isIn()) {
        event.finish();
        return;
      }
      var target2 = targets.shift();
      if (target2.isIn() && (_status.connectMode || !lib.config.skip_shan || target2.hasSha())) {
        target2.chooseToUse(
          function(card, player2, event2) {
            if (get.name(card) != "sha") {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          "\u662F\u5426\u5BF9" + get.translation(event.target) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F"
        ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("addCount", false).set("filterTarget", function(card, player2, target3) {
          if (target3 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.targetEnabled.apply(this, arguments);
        }).set("sourcex", event.target);
      }
      if (targets.length > 0) {
        event.redo();
      }
      "step 2";
      if (target2.isIn()) {
        var dying = false;
        var num2 = target2.getHistory("damage", function(evt) {
          if (evt.card && evt.card.name == "sha") {
            var evtx = evt.getParent("useCard");
            if (evt.card == evtx.card && evtx.getParent(2) == event) {
              if (evt._dyinged) {
                dying = true;
              }
              return true;
            }
          }
        }).length;
        if (num2 > 0) {
          target2.addTempSkill("gzyinpan_effect", { player: "phaseAfter" });
          target2.addMark("gzyinpan_effect", num2, false);
          if (dying) {
            target2.recover();
          }
        }
      }
    },
    ai: {
      order: 1,
      result: { target: -1 }
    },
    subSkill: {
      effect: {
        mod: {
          cardUsable(card, player2, num2) {
            if (card.name == "sha") {
              return num2 + player2.countMark("gzyinpan_effect");
            }
          }
        },
        onremove: true,
        charlotte: true,
        intro: { content: "\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" }
      }
    }
  },
  gzxingmou: {
    trigger: { global: "gainAfter" },
    forced: true,
    preHidden: true,
    filter(event2, player2) {
      return event2.getParent().name == "draw" && event2.getParent(2).name == "die";
    },
    content() {
      player.draw();
    },
    ai: {
      noDieAfter: true,
      noDieAfter2: true
    }
  },
  //朱儁
  gzgongjian: {
    audio: "gongjian",
    trigger: { global: "useCardToPlayered" },
    filter(event2, player2) {
      if (!event2.isFirstTarget || event2.card.name != "sha") {
        return false;
      }
      var history = game.getAllGlobalHistory("useCard", function(evt2) {
        return evt2.card.name == "sha";
      });
      var evt = event2.getParent(), index = history.indexOf(evt);
      if (index < 1) {
        return false;
      }
      var evt0 = history[index - 1];
      for (var i of evt.targets) {
        if (evt0.targets.includes(i) && i.countCards("he") > 0) {
          return true;
        }
      }
      return false;
    },
    usable: 1,
    prompt2: "\u5F03\u7F6E\u8FD9\u4E9B\u89D2\u8272\u7684\u5404\u4E24\u5F20\u724C",
    preHidden: ["gzgongjian_gain"],
    subfrequent: ["gain"],
    logTarget(event2, player2) {
      var history = game.getAllGlobalHistory("useCard", function(evt2) {
        return evt2.card.name == "sha";
      });
      var evt = event2.getParent(), index = history.indexOf(evt);
      var evt0 = history[index - 1];
      return evt.targets.filter(function(target2) {
        return evt0.targets.includes(target2) && target2.countCards("he") > 0;
      });
    },
    check(event2, player2) {
      var targets2 = lib.skill.gzgongjian.logTarget(event2, player2), att = 0;
      for (var i of targets2) {
        att += get.attitude(player2, i);
      }
      return att < 0;
    },
    content() {
      var history = game.getAllGlobalHistory("useCard", function(evt2) {
        return evt2.card.name == "sha";
      });
      var evt = trigger.getParent(), index = history.indexOf(evt);
      var evt0 = history[index - 1];
      var targets2 = evt.targets.filter(function(target2) {
        return evt0.targets.includes(target2);
      }).sortBySeat();
      for (var i of targets2) {
        i.chooseToDiscard(true, "he", 2);
      }
    },
    group: "gzgongjian_gain",
    subSkill: {
      gain: {
        audio: "gongjian",
        trigger: {
          global: ["loseAfter", "loseAsyncAfter"]
        },
        filter(event2, player2) {
          if (event2.name == "lose") {
            if (event2.type != "discard" || event2.player == player2) {
              return false;
            }
            if ((event2.getParent(event2.getParent(2).name == "chooseToDiscard" ? 3 : 2).player || event2.discarder) != player2) {
              return false;
            }
            for (var i of event2.cards2) {
              if (i.name == "sha") {
                return true;
              }
            }
          } else if (event2.type == "discard") {
            if (!event2.discarder || event2.discarder != player2) {
              return false;
            }
            var cards2 = event2.getd(null, "cards2");
            cards2.removeArray(event2.getd(player2, "cards2"));
            for (var i of cards2) {
              if (i.name == "sha") {
                return true;
              }
            }
          }
          return false;
        },
        frequent: true,
        prompt2(event2, player2) {
          var cards2 = event2.getd(null, "cards2");
          cards2.removeArray(event2.getd(player2, "cards2"));
          cards2 = cards2.filter((card) => card.name == "sha");
          return "\u83B7\u5F97" + get.translation(cards2);
        },
        content() {
          var cards2 = trigger.getd(null, "cards2");
          cards2.removeArray(trigger.getd(player, "cards2"));
          cards2 = cards2.filter((card) => card.name == "sha");
          if (cards2.length) {
            player.gain(cards2, "gain2");
          }
        }
      }
    }
  },
  gzkuimang: {
    audio: "kuimang",
    trigger: { source: "die" },
    forced: true,
    preHidden: true,
    filter(event2, player2) {
      var target2 = event2.player;
      if (target2.isFriendOf(player2)) {
        return false;
      }
      var prev = target2.getPrevious(), next = target2.getNext();
      return prev && prev.isFriendOf(target2) || next && next.isFriendOf(target2);
    },
    content() {
      player.draw(2);
    }
  },
  //毌丘俭
  gzzhengrong: {
    audio: "drlt_zhenrong",
    trigger: {
      source: "damageBegin3",
      player: ["damageBegin1", "chooseJunlingForBegin"]
    },
    forced: true,
    preHidden: true,
    filter(event2, player2) {
      if (event2.name != "damage") {
        return true;
      }
      if (player2.identity != "unknown") {
        return !game.hasPlayer(function(current) {
          return current != player2 && current.isFriendOf(player2);
        });
      }
      return !player2.wontYe("wei") || !game.hasPlayer((current) => current.identity == "wei");
    },
    check(event2, player2) {
      return !event2.player.hasSkillTag("filterDamage", null, {
        player: event2.source,
        card: event2.card
      }) && get.damageEffect(event2.player, event2.source, player2, _status.event.player) > 0;
    },
    content() {
      trigger.num++;
    },
    mod: {
      globalFrom(player2, target2, num2) {
        if (target2.isMajor()) {
          return num2 - 1;
        }
      }
    },
    ai: { halfneg: true }
  },
  gzhongju: {
    audio: "drlt_hongju",
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filterTarget: lib.filter.notMe,
    content() {
      "step 0";
      player.awakenSkill("gzhongju");
      event.players = game.filterPlayer(function(current) {
        return current != player && current != target;
      }).sortBySeat();
      game.delayx();
      player.chooseJunlingFor(event.players[0]).set("prompt", "\u8BF7\u9009\u62E9\u4E00\u9879\u201C\u519B\u4EE4\u201D");
      "step 1";
      event.junling = result.junling;
      event.targets = result.targets;
      event.num = 0;
      player.carryOutJunling(player, event.junling, event.targets);
      "step 2";
      if (num < event.players.length) {
        event.current = event.players[num];
      }
      if (event.current && event.current.isAlive()) {
        player.line(event.current);
        event.current.chooseJunlingControl(player, event.junling, targets).set("prompt", "\u9E3F\u4E3E").set("choiceList", ["\u6267\u884C\u8BE5\u519B\u4EE4", "\u4E0D\u6267\u884C\u8BE5\u519B\u4EE4\uFF0C\u4E14\u88AB\u201C\u8C03\u864E\u79BB\u5C71\u201D\u5316"]).set("ai", function() {
          var evt = _status.event.getParent(2);
          return get.junlingEffect(evt.player, evt.junling, evt.current, evt.targets, evt.current) > 0 ? 0 : 1;
        });
      } else {
        event.goto(4);
      }
      "step 3";
      if (result.index == 0) {
        event.current.carryOutJunling(player, event.junling, event.targets);
      } else {
        event.current.addTempSkill("diaohulishan");
      }
      "step 4";
      game.delayx();
      event.num++;
      if (event.num < event.players.length) {
        event.goto(2);
      }
    }
  },
  //郭淮
  gzduanshi: {
    audio: "yuzhang",
    trigger: { global: "drawBegin" },
    forced: true,
    mainSkill: true,
    preHidden: true,
    init(player2) {
      if (player2.checkMainSkill("gzduanshi")) {
        player2.removeMaxHp();
      }
    },
    filter(event2, player2) {
      var evt = event2.getParent();
      if (evt.name != "die") {
        return false;
      }
      if (player2.identity == "unknown") {
        return player2.wontYe("wei") && evt.player.identity == "wei";
      }
      return evt.player.isFriendOf(player2);
    },
    logTarget: "player",
    content() {
      trigger.num--;
      if (trigger.num < 1) {
        trigger.cancel();
      }
      if (!trigger.gzduanshi) {
        trigger.gzduanshi = [];
      }
      trigger.gzduanshi.add(player);
      player.addTempSkill("gzduanshi_draw");
    },
    subSkill: {
      draw: {
        trigger: { global: ["drawAfter", "drawCancelled"] },
        forced: true,
        charlotte: true,
        popup: false,
        filter(event2, player2) {
          return event2.gzduanshi && event2.gzduanshi.includes(player2);
        },
        content() {
          player.draw();
        }
      }
    }
  },
  gzjingce: {
    audio: "decadejingce",
    getDiscardNum() {
      var cards2 = [];
      game.getGlobalHistory("cardMove", function(evt) {
        if (evt.name == "cardsDiscard" || evt.name == "lose" && evt.position == ui.discardPile) {
          cards2.addArray(evt.cards);
        }
      });
      return cards2.length;
    },
    trigger: { player: "phaseEnd" },
    filter(event2, player2) {
      if (player2.getHistory("useCard").length >= player2.hp) {
        return true;
      }
      return lib.skill.gzjingce.getDiscardNum() >= player2.hp;
    },
    prompt2(event2, player2) {
      var num1 = player2.getHistory("useCard").length, num2 = lib.skill.gzjingce.getDiscardNum();
      if (num1 >= player2.hp && num2 >= player2.hp) {
        return "\u6267\u884C\u4E00\u5957\u989D\u5916\u7684\u6478\u724C\u9636\u6BB5\u548C\u51FA\u724C\u9636\u6BB5";
      }
      return "\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684" + (num1 > num2 ? "\u51FA\u724C\u9636\u6BB5" : "\u6478\u724C\u9636\u6BB5");
    },
    preHidden: true,
    frequent: true,
    async content(event2, trigger2, player2) {
      let num1 = player2.getHistory("useCard").length, num2 = lib.skill.gzjingce.getDiscardNum(), num3 = player2.hp;
      if (num1 >= num3) {
        trigger2.phaseList.splice(trigger2.num, 0, `phaseUse|${event2.name}`);
      }
      if (num2 >= num3) {
        trigger2.phaseList.splice(trigger2.num, 0, `phaseDraw|${event2.name}`);
      }
    },
    ai: { threaten: 2.6 }
  },
  //黄权
  gzdianhu: {
    unique: true,
    audio: "xinfu_dianhu",
    trigger: { player: "showCharacterAfter" },
    forced: true,
    filter(event2, player2) {
      return event2.toShow.some((name) => {
        return get.character(name, 3).includes("gzdianhu");
      }) && !player2.storage.gzdianhu_effect;
    },
    content() {
      "step 0";
      player.chooseTarget("\u8BF7\u9009\u62E9\u3010\u70B9\u864E\u3011\u7684\u76EE\u6807", true, "\u7ED9\u4E00\u540D\u89D2\u8272\u6807\u4E0A\u201C\u864E\u201D\u6807\u8BB0\u3002\u5F53\u4F60\u6216\u4F60\u7684\u961F\u53CB\u5BF9\u8BE5\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\u6478\u4E00\u5F20\u724C\u3002", lib.filter.notMe).set("ai", function(target3) {
        var player2 = _status.event.player;
        var distance = game.countPlayer(function(current) {
          if (current.isFriendOf(player2)) {
            return Math.pow(get.distance(current, target3), 1.2);
          }
        });
        return 10 / distance;
      });
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        player.logSkill("gzdianhu", target2);
        target2.markSkill("gzdianhu_mark");
        player.addSkill("gzdianhu_effect");
        player.markAuto("gzdianhu_effect", [target2]);
      }
    },
    subSkill: {
      mark: {
        mark: true,
        marktext: "\u864E",
        intro: { content: "\u5DF2\u6210\u4E3A\u201C\u70B9\u864E\u201D\u76EE\u6807" }
      },
      effect: {
        trigger: { global: "damageEnd" },
        forced: true,
        charlotte: true,
        filter(event2, player2) {
          if (!player2.getStorage("gzdianhu_effect").includes(event2.player)) {
            return false;
          }
          var source = event2.source;
          return source && source.isAlive() && source.isFriendOf(player2);
        },
        logTarget: "source",
        content() {
          trigger.source.draw();
        }
      }
    }
  },
  gzjianji: {
    audio: "xinfu_jianji",
    inherit: "xinfu_jianji",
    filterTarget: true,
    content() {
      "step 0";
      var _a;
      target.draw("visible");
      "step 1";
      var card = (_a = result == null ? void 0 : result.cards) == null ? void 0 : _a[0];
      if (card && game.hasPlayer(function(current) {
        return target.canUse(card, current);
      }) && get.owner(card) == target) {
        target.chooseToUse({
          prompt: "\u662F\u5426\u4F7F\u7528" + get.translation(card) + "\uFF1F",
          filterCard(cardx, player2, target2) {
            return cardx == _status.event.cardx;
          },
          cardx: card
        });
      }
    },
    ai: {
      order: 10,
      result: { target: 1 }
    }
  },
  //杨婉
  gzyouyan: {
    audio: "youyan",
    trigger: {
      player: "loseAfter",
      global: "loseAsyncAfter"
    },
    filter(event2, player2) {
      if (event2.type != "discard" || event2.getlx === false || player2 != _status.currentPhase) {
        return false;
      }
      var evt = event2.getl(player2);
      if (!evt || !evt.cards2 || !evt.cards2.length) {
        return false;
      }
      var list = [];
      for (var i of evt.cards2) {
        list.add(get.suit(i, player2));
        if (list.length >= lib.suit.length) {
          return false;
        }
      }
      return true;
    },
    usable: 1,
    preHidden: true,
    async content(event2, trigger2, player2) {
      let cards2 = get.cards(4, true);
      await player2.showCards(cards2, get.translation(player2) + "\u53D1\u52A8\u4E86\u3010\u8BF1\u8A00\u3011");
      var evt = trigger2.getl(player2);
      var list = [];
      for (var i of evt.cards2) {
        list.add(get.suit(i, player2));
      }
      cards2 = cards2.filter((card) => !list.includes(get.suit(card, false)));
      if (cards2.length) {
        await player2.gain(cards2, "gain2");
      }
    },
    ai: {
      effect: {
        player_use(card, player2, target2) {
          if (typeof card == "object" && player2 == _status.currentPhase && (!player2.storage.counttrigger || !player2.storage.counttrigger.gzyouyan) && player2.needsToDiscard() == 1 && card.cards && card.cards.filter(function(i) {
            return get.position(i) == "h";
          }).length > 0 && !get.tag(card, "draw") && !get.tag(card, "gain") && !get.tag(card, "discard")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  gzzhuihuan: {
    audio: "zhuihuan",
    trigger: { player: "phaseJieshuBegin" },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget([1, 2], `###${get.prompt(event2.skill)}###\u9009\u62E9\u81F3\u591A\u4E24\u540D\u89D2\u8272\u83B7\u5F97\u201C\u8FFD\u8FD8\u201D\u6548\u679C`).setHiddenSkill(event2.skill).set("ai", (target2) => {
        return get.attitude(get.player(), target2);
      }).forResult();
    },
    async content(event2, trigger2, player2) {
      const prompt2 = "\u88AB\u9009\u62E9\u7684\u76EE\u6807\u89D2\u8272\u4E0B\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u5176\u5BF9\u4F24\u5BB3\u6765\u6E90\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u672A\u88AB\u9009\u62E9\u7684\u76EE\u6807\u89D2\u8272\u4E0B\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u4E24\u5F20\u724C\u3002";
      const next = player2.chooseTarget("\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u53CD\u4F24\u6548\u679C", prompt2, (card, player3, target2) => {
        return get.event().allTargets.includes(target2);
      }).set("allTargets", event2.targets).set("ai", (target2) => {
        return get.attitude(get.player(), target2);
      });
      if (event2.targets.length > 1) {
        next.set("forced", true);
      }
      const result2 = await next.forResult();
      player2.addTempSkill("gzzhuihuan_timeout", { player: "phaseZhunbeiBegin" });
      const id = `gzzhuihuan_${player2.playerid}`;
      event2.targets.forEach((target2) => {
        var _a;
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.includes(target2))) {
          player2.line(target2, "fire");
          target2.addAdditionalSkill(id, "gzzhuihuan_damage");
        } else {
          player2.line(target2, "thunder");
          target2.addAdditionalSkill(id, "gzzhuihuan_discard");
        }
      });
    },
    subSkill: {
      timeout: {
        charlotte: true,
        onremove(player2) {
          var id = "gzzhuihuan_" + player2.playerid;
          game.countPlayer((current) => current.removeAdditionalSkill(id));
        }
      },
      damage: {
        charlotte: true,
        trigger: { player: "damageEnd" },
        forced: true,
        forceDie: true,
        filter(event2, player2) {
          return event2.source && event2.source.isAlive();
        },
        logTarget: "source",
        content() {
          player.removeSkill("gzzhuihuan_damage");
          trigger.source.damage();
        },
        mark: true,
        marktext: "\u8FFD",
        intro: {
          content: "\u5F53\u4F60\u4E0B\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u5BF9\u4F24\u5BB3\u6765\u6E90\u9020\u62101\u70B9\u4F24\u5BB3\u3002"
        },
        ai: {
          threaten: 0.5
        }
      },
      discard: {
        charlotte: true,
        trigger: { player: "damageEnd" },
        forced: true,
        forceDie: true,
        filter(event2, player2) {
          return event2.source && event2.source.isAlive();
        },
        logTarget: "source",
        content() {
          player.removeSkill("gzzhuihuan_discard");
          trigger.source.chooseToDiscard(2, "he", true);
        },
        mark: true,
        marktext: "\u8FD8",
        intro: {
          content: "\u5F53\u4F60\u4E0B\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u4EE4\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u4E24\u5F20\u724C\u3002"
        },
        ai: {
          threaten: 0.8
        }
      }
    }
  },
  //海外田豫
  gzzhenxi: {
    audio: "twzhenxi",
    trigger: { player: "useCardToPlayered" },
    filter(event2, player2) {
      if (event2.card.name != "sha") {
        return false;
      }
      if (event2.target.countCards("he") || player2.hasCard(function(card) {
        return get.suit(card) == "diamond" && get.type2(card) != "trick" && player2.canUse(get.autoViewAs({ name: "lebu" }, [card]), event2.target);
      }, "he") || player2.hasCard(function(card) {
        return get.suit(card) == "club" && get.type2(card) != "trick" && player2.canUse(get.autoViewAs({ name: "bingliang" }, [card]), event2.target, false);
      }, "he")) {
        return true;
      }
      return false;
    },
    check(event2, player2) {
      return get.attitude(player2, event2.target) < 0;
    },
    direct: true,
    content() {
      "step 0";
      var target2 = trigger.target;
      event.target = target2;
      var list = [], choiceList = ["\u5F03\u7F6E" + get.translation(target2) + "\u4E00\u5F20\u724C", "\u5C06\u4E00\u5F20\u2666\u975E\u9526\u56CA\u724C\u5F53\u505A\u3010\u4E50\u4E0D\u601D\u8700\u3011\u6216\u2663\u975E\u9526\u56CA\u724C\u5F53\u505A\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u5BF9" + get.translation(target2) + "\u4F7F\u7528", "\u80CC\u6C34\uFF01\u82E5\u5176\u6709\u6697\u7F6E\u7684\u6B66\u5C06\u724C\u4E14\u4F60\u7684\u6B66\u5C06\u724C\u5747\u660E\u7F6E\uFF0C\u4F60\u4F9D\u6B21\u6267\u884C\u4E0A\u8FF0\u4E24\u9879"];
      if (target2.countDiscardableCards(player, "he")) {
        list.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
      }
      if (player.countCards("he", function(card) {
        return get.suit(card) == "diamond" && get.type2(card) != "trick" && player.canUse(get.autoViewAs({ name: "lebu" }, [card]), target2);
      }) || player.countCards("he", function(card) {
        return get.suit(card) == "club" && get.type2(card) != "trick" && player.canUse(get.autoViewAs({ name: "bingliang" }, [card]), target2);
      })) {
        list.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
      }
      if (target2.isUnseen(2) && !player.isUnseen(2)) {
        list.push("\u80CC\u6C34\uFF01");
      } else {
        choiceList[2] = '<span style="opacity:0.5">' + choiceList[2] + "</span>";
      }
      player.chooseControl(list, "cancel2").set("prompt", get.prompt("gzzhenxi", target2)).set("choiceList", choiceList).set("ai", function() {
        var player2 = _status.event.player, trigger2 = _status.event.getTrigger(), list2 = _status.event.list;
        if (get.attitude(player2, trigger2.target) > 0) {
          return "cancel2";
        }
        if (list2.includes("\u80CC\u6C34\uFF01")) {
          return "\u80CC\u6C34\uFF01";
        }
        if (list2.includes("\u9009\u9879\u4E8C")) {
          return "\u9009\u9879\u4E8C";
        }
        return "\u9009\u9879\u4E00";
      }).set("list", list).setHiddenSkill("gzzhenxi");
      "step 1";
      if (result.control == "cancel2") {
        event.finish();
        return;
      }
      player.logSkill("gzzhenxi", target2);
      event.choice = result.control;
      if (event.choice != "\u9009\u9879\u4E8C" && target2.countDiscardableCards(player, "he")) {
        player.discardPlayerCard(target2, "he", true);
      }
      "step 2";
      if (event.choice != "\u9009\u9879\u4E00" && (player.hasCard(function(card) {
        return get.suit(card) == "diamond" && get.type2(card) != "trick" && player.canUse(get.autoViewAs({ name: "lebu" }, [card]), target2);
      }, "he") || player.hasCard(function(card) {
        return get.suit(card) == "club" && get.type2(card) != "trick" && player.canUse(get.autoViewAs({ name: "bingliang" }, [card]), target2, false);
      }, "he"))) {
        var next = game.createEvent("gzzhenxi_use");
        next.player = player;
        next.target = target2;
        next.setContent(lib.skill.gzzhenxi.contentx);
      }
    },
    ai: { unequip_ai: true },
    contentx() {
      "step 0";
      player.chooseCard({
        position: "hes",
        forced: true,
        prompt: "\u9707\u88AD",
        prompt2: "\u5C06\u4E00\u5F20\u2666\u975E\u9526\u56CA\u724C\u5F53\u505A\u3010\u4E50\u4E0D\u601D\u8700\u3011\u6216\u2663\u975E\u9526\u56CA\u724C\u5F53\u505A\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u5BF9" + get.translation(target) + "\u4F7F\u7528",
        filterCard(card, player2) {
          if (get.itemtype(card) != "card" || get.type2(card) == "trick" || !["diamond", "club"].includes(get.suit(card))) {
            return false;
          }
          var cardx = { name: get.suit(card) == "diamond" ? "lebu" : "bingliang" };
          return player2.canUse(get.autoViewAs(cardx, [card]), _status.event.getParent().target, false);
        }
      });
      "step 1";
      if (result.bool) {
        player.useCard({ name: get.suit(result.cards[0], player) == "diamond" ? "lebu" : "bingliang" }, target, result.cards);
      }
    }
  },
  gzjiansu: {
    init(player2) {
      if (player2.checkViceSkill("gzjiansu") && !player2.viceChanged) {
        player2.removeMaxHp();
      }
    },
    viceSkill: true,
    audio: 2,
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    filter(event2, player2) {
      if (player2 == _status.currentPhase) {
        return false;
      }
      return event2.getg(player2).length;
    },
    frequent: true,
    group: "gzjiansu_use",
    preHidden: ["gzjiansu_use"],
    content() {
      player.showCards(trigger.getg(player), get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u4FED\u7D20\u3011");
      player.addGaintag(trigger.getg(player), "gzjiansu_tag");
      player.markSkill("gzjiansu");
    },
    intro: {
      mark(dialog, content, player2) {
        var hs = player2.getCards("h", function(card) {
          return card.hasGaintag("gzjiansu_tag");
        });
        if (hs.length) {
          dialog.addSmall(hs);
        } else {
          dialog.addText("\u65E0\u5DF2\u5C55\u793A\u624B\u724C");
        }
      },
      content(content, player2) {
        var hs = player2.getCards("h", function(card) {
          return card.hasGaintag("gzjiansu_tag");
        });
        if (hs.length) {
          return get.translation(hs);
        } else {
          return "\u65E0\u5DF2\u5C55\u793A\u624B\u724C";
        }
      }
    },
    subSkill: {
      use: {
        audio: "gzjiansu",
        trigger: { player: "phaseUseBegin" },
        filter(event2, player2) {
          var num2 = player2.countCards("h", function(card) {
            return card.hasGaintag("gzjiansu_tag");
          });
          return num2 > 0 && game.hasPlayer(function(current) {
            return current.isDamaged() && current.getDamagedHp() <= num2;
          });
        },
        direct: true,
        content() {
          "step 0";
          player.chooseCardTarget({
            prompt: get.prompt("gzjiansu"),
            prompt2: "\u5F03\u7F6E\u4EFB\u610F\u5F20\u201C\u4FED\u201D\uFF0C\u4EE4\u4E00\u540D\u4F53\u529B\u503C\u4E0D\u5927\u4E8E\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B",
            filterCard(card) {
              return get.itemtype(card) == "card" && card.hasGaintag("gzjiansu_tag");
            },
            selectCard: [1, Infinity],
            filterTarget(card, player2, target3) {
              return target3.isDamaged();
            },
            filterOk() {
              return ui.selected.targets.length && ui.selected.targets[0].hp <= ui.selected.cards.length;
            },
            ai1(card) {
              if (ui.selected.targets.length && ui.selected.targets[0].hp <= ui.selected.cards.length) {
                return 0;
              }
              return 6 - get.value(card);
            },
            ai2(target3) {
              var player2 = _status.event.player;
              return get.recoverEffect(target3, player2, player2);
            },
            allowChooseAll: true
          }).setHiddenSkill("gzjiansu_use");
          "step 1";
          if (result.bool) {
            var target2 = result.targets[0], cards2 = result.cards;
            player.logSkill("gzjiansu_use", target2);
            player.discard(cards2);
            target2.recover();
          }
        }
      }
    }
  },
  //海外刘夫人
  gzzhuidu: {
    audio: "twzhuidu",
    trigger: { source: "damageBegin3" },
    filter(event2, player2) {
      return player2.isPhaseUsing();
    },
    check(event2, player2) {
      return get.attitude(player2, event2.player) < 0;
    },
    usable: 1,
    logTarget: "player",
    content() {
      "step 0";
      var target2 = trigger.player;
      event.target = target2;
      if (target2.hasSex("female") && target2.countCards("e") > 0) {
        player.chooseToDiscard("he", "\u8FFD\u5992\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4\u5176\u6267\u884C\u4E24\u9879\uFF1F").set("ai", function(card) {
          return 8 - get.value(card);
        });
      } else {
        event.goto(2);
      }
      "step 1";
      if (result.bool) {
        event._result = { control: "\u6211\u5168\u90FD\u8981\uFF01" };
        event.goto(3);
      }
      "step 2";
      if (target2.countCards("e") > 0) {
        target2.chooseControl().set("prompt", "\u8FFD\u5992\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", ["\u4EE4" + get.translation(player) + "\u6B64\u6B21\u5BF9\u4F60\u9020\u6210\u7684\u4F24\u5BB3+1", "\u5F03\u7F6E\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C"]).set("ai", function() {
          var player2 = _status.event.player, cards2 = player2.getCards("e");
          if (player2.hp <= 2) {
            return 1;
          }
          if (get.value(cards2) <= 7) {
            return 1;
          }
          return 0;
        });
      } else {
        event._result = { control: "\u9009\u9879\u4E00" };
      }
      "step 3";
      player.line(target2);
      if (result.control != "\u9009\u9879\u4E8C") {
        trigger.num++;
      }
      if (result.control != "\u9009\u9879\u4E00") {
        target2.chooseToDiscard(target2.countCards("e"), true, "e");
      }
    }
  },
  gzshigong: {
    audio: "twshigong",
    trigger: { player: "dying" },
    filter(event2, player2) {
      return _status.currentPhase && _status.currentPhase != player2 && _status.currentPhase.isIn() && player2.hasViceCharacter() && player2.hp <= 0;
    },
    skillAnimation: true,
    animationColor: "gray",
    limited: true,
    logTarget: () => _status.currentPhase,
    check(event2, player2) {
      if (player2.countCards("h", function(card) {
        var mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
        if (mod2 != "unchanged") {
          return mod2;
        }
        var mod = game.checkMod(card, player2, event2.player, "unchanged", "cardSavable", player2);
        if (mod != "unchanged") {
          return mod;
        }
        var savable = get.info(card).savable;
        if (typeof savable == "function") {
          savable = savable(card, player2, event2.player);
        }
        return savable;
      }) >= 1 - event2.player.hp) {
        return false;
      }
      return true;
    },
    content() {
      "step 0";
      var target2 = _status.currentPhase;
      event.target = target2;
      player.awakenSkill("gzshigong");
      var list = lib.character[player.name2][3].filter(function(skill) {
        return get.skillCategoriesOf(skill, player).length == 0;
      });
      if (!list.length) {
        event._result = { control: "cancel2" };
        event.goto(2);
      } else {
        event.list = list;
      }
      player.removeCharacter(1);
      "step 1";
      target2.chooseControl(event.list, "cancel2").set(
        "choiceList",
        event.list.map((i) => {
          return '<div class="skill">\u3010' + get.translation(lib.translate[i + "_ab"] || get.translation(i).slice(0, 2)) + "\u3011</div><div>" + get.skillInfoTranslation(i, _status.currentPhase, false) + "</div>";
        })
      ).set("displayIndex", false).set("ai", function() {
        if (get.attitude(_status.event.player, _status.event.getParent().player) > 0) {
          return 0;
        }
        return [0, 1].randomGet();
      }).set("prompt", get.translation(player) + "\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u793A\u606D\u3011").set("prompt2", "\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\u5E76\u4EE4\u5176\u5C06\u4F53\u529B\u56DE\u590D\u81F3\u4F53\u529B\u4E0A\u9650\uFF1B\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\uFF0C\u4EE4\u5176\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F31\u70B9\u3002");
      "step 2";
      if (result.control == "cancel2") {
        player.recover(1 - player.hp);
        event.finish();
      } else {
        target2.addSkills(result.control);
        target2.line(player);
        player.recover(player.maxHp - player.hp);
      }
    }
  },
  //海外服华雄
  gzyaowu: {
    audio: "new_reyaowu",
    limited: true,
    trigger: { source: "damageSource" },
    filter(event2, player2) {
      if (player2.isUnseen(0) && lib.character[player2.name1][3].includes("gzyaowu")) {
        return true;
      }
      if (player2.isUnseen(1) && lib.character[player2.name2][3].includes("gzyaowu")) {
        return true;
      }
      return false;
    },
    skillAnimation: true,
    animationColor: "fire",
    check(event2, player2) {
      return player2.isDamaged() || player2.hp <= 2;
    },
    content() {
      player.awakenSkill("gzyaowu");
      player.gainMaxHp(2);
      player.recover(2);
      player.addSkill("gzyaowu_die");
    },
    ai: { mingzhi_no: true },
    subSkill: {
      die: {
        audio: "new_reyaowu",
        trigger: { player: "dieAfter" },
        filter(event2, player2) {
          return game.hasPlayer(function(current) {
            return current != player2 && current.isFriendOf(player2);
          });
        },
        forced: true,
        forceDie: true,
        charlotte: true,
        skillAnimation: true,
        animationColor: "fire",
        logTarget(event2, player2) {
          return game.filterPlayer(function(current) {
            return current != player2 && current.isFriendOf(player2);
          });
        },
        content() {
          for (var target2 of lib.skill.gzyaowu_die.logTarget(trigger, player)) {
            target2.loseHp();
          }
        }
      }
    }
  },
  gzshiyong: {
    audio: "shiyong",
    derivation: "gzshiyongx",
    trigger: { player: "damageEnd" },
    filter(event2, player2) {
      if (!event2.card) {
        return false;
      }
      if (player2.awakenedSkills.includes("gzyaowu")) {
        return event2.source && event2.source.isIn() && get.color(event2.card) != "black";
      }
      return get.color(event2.card) != "red";
    },
    forced: true,
    logTarget(event2, player2) {
      if (player2.awakenedSkills.includes("gzyaowu")) {
        return event2.source;
      }
      return;
    },
    content() {
      (lib.skill.gzshiyong.logTarget(trigger, player) || player).draw();
    }
  },
  //海外服夏侯尚
  gztanfeng: {
    audio: "twtanfeng",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event2, player2) {
      return game.hasPlayer(function(current) {
        return !current.isFriendOf(player2) && current.countDiscardableCards(player2, "hej") > 0;
      });
    },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      player.chooseTarget(get.prompt2("gztanfeng"), function(card, player2, target3) {
        return !target3.isFriendOf(player2) && target3.countDiscardableCards(player2, "hej") > 0;
      }).set("ai", function(target3) {
        var player2 = _status.event.player;
        if (target3.hp + target3.countCards("hs", { name: ["tao", "jiu"] }) <= 2) {
          return 3 * get.effect(target3, { name: "guohe" }, player2, player2);
        }
        return get.effect(target3, { name: "guohe" }, player2, player2);
      }).setHiddenSkill(event.name);
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        event.target = target2;
        player.logSkill("gztanfeng", target2);
        player.discardPlayerCard(target2, "hej", true);
      } else {
        event.finish();
      }
      "step 2";
      target2.chooseBool("\u662F\u5426\u53D7\u5230" + get.translation(player) + "\u9020\u6210\u76841\u70B9\u706B\u7130\u4F24\u5BB3\uFF0C\u4EE4\u5176\u8DF3\u8FC7\u4E00\u4E2A\u9636\u6BB5\uFF1F").set("ai", () => _status.event.choice).set("choice", get.damageEffect(target2, player, target2, "fire") >= -5);
      "step 3";
      if (result.bool) {
        player.line(target2);
        target2.damage(1, "fire");
      } else {
        event.finish();
      }
      "step 4";
      var list = [];
      var list2 = [];
      event.map = {
        phaseJudge: "\u5224\u5B9A\u9636\u6BB5",
        phaseDraw: "\u6478\u724C\u9636\u6BB5",
        phaseUse: "\u51FA\u724C\u9636\u6BB5",
        phaseDiscard: "\u5F03\u724C\u9636\u6BB5"
      };
      for (var i of ["phaseJudge", "phaseDraw", "phaseUse", "phaseDiscard"]) {
        if (!player.skipList.includes(i)) {
          i = event.map[i];
          list.push(i);
          if (i != "\u5224\u5B9A\u9636\u6BB5" && i != "\u5F03\u724C\u9636\u6BB5") {
            list2.push(i);
          }
        }
      }
      target2.chooseControl(list).set("prompt", "\u63A2\u950B\uFF1A\u4EE4" + get.translation(player) + "\u8DF3\u8FC7\u4E00\u4E2A\u9636\u6BB5").set("ai", function() {
        return _status.event.choice;
      }).set(
        "choice",
        (function() {
          var att = get.attitude(target2, player);
          var num2 = player.countCards("j");
          if (att > 0) {
            if (list.includes("\u5224\u5B9A\u9636\u6BB5") && num2 > 0) {
              return "\u5224\u5B9A\u9636\u6BB5";
            }
            return "\u5F03\u724C\u9636\u6BB5";
          }
          if (list.includes("\u6478\u724C\u9636\u6BB5") && player.hasJudge("lebu")) {
            return "\u6478\u724C\u9636\u6BB5";
          }
          if (list.includes("\u51FA\u724C\u9636\u6BB5") && player.hasJudge("bingliang") || player.needsToDiscard() > 0) {
            return "\u51FA\u724C\u9636\u6BB5";
          }
          return list2.randomGet();
        })()
      );
      "step 5";
      for (var i in event.map) {
        if (event.map[i] == result.control) {
          player.skip(i);
        }
      }
      target2.popup(result.control);
      target2.line(player);
      game.log(player, "\u8DF3\u8FC7\u4E86", "#y" + result.control);
    }
  },
  //十周年羊祜
  gzdeshao: {
    audio: "dcdeshao",
    trigger: { target: "useCardToTargeted" },
    usable(skill, player2) {
      return player2.hp;
    },
    preHidden: true,
    countUnseen(player2) {
      let num2 = 0;
      if (player2.isUnseen(0)) {
        num2++;
      }
      if (player2.isUnseen(1)) {
        num2++;
      }
      return num2;
    },
    filter(event2, player2) {
      if (player2 == event2.player || event2.targets.length != 1 || get.color(event2.card) != "black") {
        return false;
      }
      if (lib.skill.gzdeshao.countUnseen(event2.player) < lib.skill.gzdeshao.countUnseen(player2)) {
        return false;
      }
      return event2.player.countDiscardableCards(player2, "he");
    },
    check(event2, player2) {
      return get.effect(event2.player, { name: "guohe_copy2" }, player2, player2) > 0;
    },
    logTarget: "player",
    content() {
      player.discardPlayerCard(trigger.player, true, "he");
    }
  },
  gzmingfa: {
    audio: "dcmingfa",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player2, target2) {
      return player2 != target2 && target2.isEnemyOf(player2);
    },
    content() {
      player.markAuto("gzmingfa", targets);
      game.delayx();
    },
    onremove: true,
    ai: {
      order: 1,
      result: { target: -1 }
    },
    group: "gzmingfa_effect",
    subSkill: {
      effect: {
        audio: "dcmingfa",
        trigger: { global: "phaseEnd" },
        forced: true,
        filter(event2, player2) {
          return player2.getStorage("gzmingfa").includes(event2.player);
        },
        logTarget: "player",
        content() {
          var target2 = trigger.player;
          player.unmarkAuto("gzmingfa", [target2]);
          if (target2.isIn()) {
            var num2 = player.countCards("h") - target2.countCards("h");
            if (num2 > 0) {
              target2.damage();
              player.gainPlayerCard(target2, true, "h");
            } else if (num2 < 0) {
              player.draw(Math.min(5, -num2));
            }
          }
        }
      }
    }
  },
  //海外服国战
  //杨修
  gzdanlao: {
    audio: "danlao",
    inherit: "danlao",
    preHidden: true,
    filter(event2, player2) {
      var _a;
      return get.type2(event2.card) == "trick" && ((_a = event2.targets) == null ? void 0 : _a.length) > 1;
    }
  },
  gzjilei: {
    inherit: "jilei",
    preHidden: true,
    content() {
      "step 0";
      player.chooseControl("basic", "trick", "equip", "cancel2", function() {
        var source = _status.event.source;
        if (get.attitude(_status.event.player, source) > 0) {
          return "cancel2";
        }
        var list = ["basic", "trick", "equip"].filter(function(name) {
          return !source.storage.jilei2 || !source.storage.jilei2.includes(name);
        });
        if (!list.length) {
          return "cancel2";
        }
        if (list.includes("trick") && source.countCards("h", function(card) {
          return get.type(card, null, source) == "trick" && source.hasValueTarget(card);
        }) > 1) {
          return "trick";
        }
        return list[0];
      }).set("prompt", get.prompt2("jilei", trigger.source)).set("source", trigger.source).setHiddenSkill("gzjilei");
      "step 1";
      if (result.control != "cancel2") {
        player.logSkill("gzjilei", trigger.source);
        player.chat(get.translation(result.control) + "\u724C");
        game.log(player, "\u58F0\u660E\u4E86", "#y" + get.translation(result.control) + "\u724C");
        trigger.source.addTempSkill("jilei2");
        trigger.source.storage.jilei2.add(result.control);
        trigger.source.updateMarks("jilei2");
        game.delayx();
      }
    }
  },
  //诸葛瑾
  gzhuanshi: {
    audio: "huanshi",
    trigger: { global: "judge" },
    popup: false,
    preHidden: true,
    filter(event2, player2) {
      return player2.countCards("hes") > 0 && event2.player.isFriendOf(player2);
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseCard(`${get.translation(trigger2.player)}\u7684${trigger2.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger2.player.judging[0])}\uFF0C${get.prompt(event2.skill)}`, "hes", (card) => {
        const player3 = get.player();
        const mod2 = game.checkMod(card, player3, "unchanged", "cardEnabled2", player3);
        if (mod2 != "unchanged") {
          return mod2;
        }
        const mod = game.checkMod(card, player3, "unchanged", "cardRespondable", player3);
        if (mod != "unchanged") {
          return mod;
        }
        return true;
      }).set("ai", (card) => {
        const trigger3 = get.event().getTrigger();
        const { player: player3, judging } = get.event();
        const result2 = trigger3.judge(card) - trigger3.judge(judging);
        const attitude = get.attitude(player3, trigger3.player);
        if (attitude == 0 || result2 == 0) {
          return 0;
        }
        if (attitude > 0) {
          return result2 - get.value(card) / 2;
        } else {
          return -result2 - get.value(card) / 2;
        }
      }).set("judging", trigger2.player.judging[0]).setHiddenSkill(event2.skill).forResult();
    },
    async content(event2, trigger2, player2) {
      const next = player2.respond(event2.cards, event2.name, "highlight", "noOrdering");
      await next;
      const { cards: cards2 } = next;
      if (cards2 == null ? void 0 : cards2.length) {
        if (trigger2.player.judging[0].clone) {
          trigger2.player.judging[0].clone.classList.remove("thrownhighlight");
          game.broadcast(function(card) {
            if (card.clone) {
              card.clone.classList.remove("thrownhighlight");
            }
          }, trigger2.player.judging[0]);
          game.addVideo("deletenode", player2, get.cardsInfo([trigger2.player.judging[0].clone]));
        }
        await game.cardsDiscard(trigger2.player.judging[0]);
        trigger2.player.judging[0] = cards2[0];
        trigger2.orderingCards.addArray(cards2);
        game.log(trigger2.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards2);
        await game.delay(2);
      }
    },
    ai: {
      rejudge: true,
      tag: { rejudge: 1 }
    }
  },
  gzhongyuan: {
    audio: "hongyuan",
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      return player2.hasCard(function(card) {
        return lib.skill.gzhongyuan.filterCard(card);
      }, "h");
    },
    filterCard(card) {
      return !card.hasTag("lianheng") && !card.hasGaintag("_lianheng");
    },
    position: "h",
    discard: false,
    lose: false,
    content() {
      cards[0].addGaintag("_lianheng");
      player.addTempSkill("gzhongyuan_clear");
    },
    check(card) {
      return 4.5 - get.value(card);
    },
    group: "gzhongyuan_draw",
    preHidden: true,
    ai: { order: 2, result: { player: 1 } },
    subSkill: {
      clear: {
        charlotte: true,
        onremove(player2) {
          player2.removeGaintag("_lianheng");
        }
      },
      draw: {
        audio: "hongyuan",
        trigger: { player: "drawBefore" },
        direct: true,
        filter(event2, player2) {
          return event2.getParent().name == "_lianheng" && game.hasPlayer(function(current) {
            return current != player2 && current.isFriendOf(player2);
          });
        },
        content() {
          "step 0";
          player.chooseTarget(get.prompt("gzhongyuan"), "\u5C06\u6478\u724C\uFF08" + get.cnNumber(trigger.num) + "\u5F20\uFF09\u8F6C\u79FB\u7ED9\u4E00\u540D\u540C\u52BF\u529B\u89D2\u8272", function(card, player2, target3) {
            return target3 != player2 && target3.isFriendOf(player2);
          }).setHiddenSkill("gzhongyuan").set("ai", () => -1);
          "step 1";
          if (result.bool) {
            var target2 = result.targets[0];
            player.logSkill("gzhongyuan", target2);
            trigger.cancel();
            target2.draw(trigger.num);
          }
        }
      }
    }
  },
  gzmingzhe: {
    audio: "mingzhe",
    trigger: {
      player: ["loseAfter", "useCard", "respond"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event2, player2) {
      if (player2 == _status.currentPhase) {
        return false;
      }
      if (event2.name == "useCard" || event2.name == "respond") {
        return get.color(event2.card, false) == "red" && player2.hasHistory("lose", function(evt2) {
          return (evt2.relatedEvent || evt2.getParent()) == event2 && evt2.hs && evt2.hs.length > 0;
        });
      }
      var evt = event2.getl(player2);
      if (!evt || !evt.es || !evt.es.length) {
        return false;
      }
      for (var i of evt.es) {
        if (get.color(i, player2) == "red") {
          return true;
        }
      }
      return false;
    },
    frequent: true,
    preHidden: true,
    content() {
      player.draw();
    }
  },
  //廖化
  gzdangxian: {
    trigger: { global: "phaseBegin" },
    forced: true,
    preHidden: true,
    audio: "dangxian",
    audioname2: {
      guansuo: "dangxian_guansuo"
    },
    filter(event2, player2) {
      return event2.player.isFriendOf(player2) && event2.player.hasMark("xianqu_mark");
    },
    async content(event2, trigger2, player2) {
      trigger2.phaseList.splice(trigger2.num, 0, `phaseUse|${event2.name}`);
    },
    group: "gzdangxian_show",
    global: "gzdangxian_ai",
    subSkill: {
      ai: {
        ai: {
          keepXianqu: true,
          skillTagFilter(player2, tag, arg) {
            if (player2.countMark("xianqu_mark") > 1) {
              return false;
            }
            if (!game.hasPlayer((current) => current.isFriendOf(player2) && current.hasSkill("gzdangxian"))) {
              return false;
            }
          }
        }
      },
      show: {
        audio: "dangxian",
        trigger: { player: "showCharacterAfter" },
        forced: true,
        filter(event2, player2) {
          return event2.toShow.some((name) => {
            return get.character(name, 3).includes("gzdangxian");
          }) && !player2.storage.gzdangxian_draw;
        },
        content() {
          player.storage.gzdangxian_draw = true;
          player.addMark("xianqu_mark", 1);
        }
      }
    }
  },
  //新国标2022
  //许褚
  gzluoyi: {
    audio: "luoyi",
    trigger: { player: "phaseDrawEnd" },
    direct: true,
    preHidden: true,
    filter(event2, player2) {
      return player2.countCards("he") > 0;
    },
    content() {
      "step 0";
      player.chooseToDiscard("he", get.prompt2("gzluoyi")).setHiddenSkill("gzluoyi").set("ai", function(card) {
        var player2 = _status.event.player;
        if (player2.hasCard(function(cardx) {
          if (cardx == card) {
            return false;
          }
          return (cardx.name == "sha" || cardx.name == "juedou") && player2.hasValueTarget(cardx, null, true);
        }, "hs")) {
          return 5 - get.value(card);
        }
        return -get.value(card);
      }).logSkill = "gzluoyi";
      "step 1";
      if (result.bool) {
        player.addTempSkill("gzluoyi_buff");
      }
    },
    subSkill: {
      buff: {
        audio: "luoyi",
        charlotte: true,
        forced: true,
        trigger: { source: "damageBegin1" },
        filter(event2, player2) {
          return event2.card && (event2.card.name == "sha" || event2.card.name == "juedou") && event2.getParent().type == "card";
        },
        content() {
          trigger.num++;
        }
      }
    }
  },
  //典韦
  gzqiangxi: {
    audio: "qiangxi",
    inherit: "qiangxi",
    filterTarget(card, player2, target2) {
      return target2 != player2;
    }
  },
  //小乔
  gztianxiang: {
    audio: "tianxiang",
    audioname: ["daxiaoqiao", "re_xiaoqiao", "ol_xiaoqiao"],
    trigger: { player: "damageBegin4" },
    preHidden: true,
    usable: 1,
    filter(event2, player2) {
      return player2.countCards("h", (card) => {
        return _status.connectMode || get.suit(card, player2) == "heart" && lib.filter.cardDiscardable(card, player2);
      }) > 0 && event2.num > 0;
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseCardTarget({
        filterCard(card, player3) {
          return get.suit(card) == "heart" && lib.filter.cardDiscardable(card, player3);
        },
        filterTarget: lib.filter.notMe,
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target2) {
          const att = get.attitude(get.player(), target2);
          const trigger3 = get.event().getTrigger();
          let da = 0;
          if (get.player().hp == 1) {
            da = 10;
          }
          const eff = get.damageEffect(target2, trigger3.source, target2);
          if (att == 0) {
            return 0.1 + da;
          }
          if (eff >= 0 && att > 0) {
            return att + da;
          }
          if (att > 0 && target2.hp > 1) {
            if (target2.maxHp - target2.hp >= 3) {
              return att * 1.1 + da;
            }
            if (target2.maxHp - target2.hp >= 2) {
              return att * 0.9 + da;
            }
          }
          return -att + da;
        },
        prompt: get.prompt(event2.skill),
        prompt2: lib.translate[`${event2.skill}_info`]
      }).setHiddenSkill(event2.skill).forResult();
    },
    async content(event2, trigger2, player2) {
      const {
        cards: cards2,
        targets: [target2]
      } = event2;
      trigger2.cancel();
      await player2.discard(cards2);
      const result2 = await player2.chooseControlList(true, (event3, player3) => get.event().index, [`\u4EE4${get.translation(target2)}\u53D7\u5230\u4F24\u5BB3\u6765\u6E90\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u4F53\u529B\u503C\u4E14\u81F3\u591A\u4E3A5\uFF09`, `\u4EE4${get.translation(target2)}\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97${get.translation(cards2)}`]).set(
        "index",
        (() => {
          let att = get.attitude(player2, target2);
          if (target2.hasSkillTag("maihp")) {
            att = -att;
          }
          return att > 0 ? 0 : 1;
        })()
      ).forResult();
      if (typeof result2.index != "number") {
        return;
      }
      if (result2.index == 0) {
        await target2.damage(trigger2.source || "nosource", "nocard");
        if (target2.getDamagedHp()) {
          await target2.draw(Math.min(5, target2.getDamagedHp()));
        }
      } else {
        await target2.loseHp();
        if (cards2[0].isInPile()) {
          await target2.gain(cards2, "gain2");
        }
      }
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player2, target2) {
          if (player2.hasSkillTag("jueqing", false, target2)) {
            return;
          }
          if (get.tag(card, "damage") && target2.countCards("he") > 1) {
            return 0.7;
          }
        }
      }
    }
  },
  gzhongyan: {
    mod: {
      suit(card, suit) {
        if (suit == "spade") {
          return "heart";
        }
      },
      maxHandcard(player2, num2) {
        if (player2.hasCard(function(card) {
          return get.suit(card, player2) == "heart";
        }, "e")) {
          return num2 + 1;
        }
      }
    }
  },
  //黄忠
  gzliegong: {
    audio: "liegong",
    audioname2: { gz_jun_liubei: "shouyue_liegong" },
    locked: false,
    mod: {
      targetInRange(card, player2, target2) {
        if (card.name == "sha" && target2.countCards("h") < player2.countCards("h")) {
          return true;
        }
      },
      attackRange(player2, distance) {
        if (get.zhu(player2, "shouyue")) {
          return distance + 1;
        }
      }
    },
    trigger: { player: "useCardToPlayered" },
    filter(event2, player2) {
      return event2.card.name == "sha" && player2.hp <= event2.target.hp;
    },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      var str = get.translation(trigger.target), card = get.translation(trigger.card);
      player.chooseControl("cancel2").set("choiceList", ["\u4EE4" + card + "\u5BF9" + str + "\u7684\u4F24\u5BB3+1", "\u4EE4" + str + "\u4E0D\u80FD\u54CD\u5E94" + card]).set("prompt", get.prompt("gzliegong", trigger.target)).setHiddenSkill("gzliegong").set("ai", function() {
        var player2 = _status.event.player, target3 = _status.event.getTrigger().target;
        if (get.attitude(player2, target3) > 0) {
          return 2;
        }
        return target3.mayHaveShan(player2, "use") ? 1 : 0;
      });
      "step 1";
      if (result.control != "cancel2") {
        var target2 = trigger.target;
        player.logSkill("gzliegong", target2);
        if (result.index == 1) {
          game.log(trigger.card, "\u4E0D\u53EF\u88AB", target2, "\u54CD\u5E94");
          trigger.directHit.add(target2);
        } else {
          game.log(trigger.card, "\u5BF9", target2, "\u7684\u4F24\u5BB3+1");
          var map = trigger.getParent().customArgs, id = target2.playerid;
          if (!map[id]) {
            map[id] = {};
          }
          if (!map[id].extraDamage) {
            map[id].extraDamage = 0;
          }
          map[id].extraDamage++;
        }
      }
    }
  },
  //潘凤
  gzkuangfu: {
    audio: "kuangfu",
    trigger: { player: "useCardToPlayered" },
    preHidden: true,
    logTarget: "target",
    filter(event2, player2) {
      return event2.card.name == "sha" && player2.isPhaseUsing() && !player2.hasSkill("gzkuangfu_extra") && event2.target.countGainableCards(player2, "e") > 0;
    },
    check(event2, player2) {
      if (get.attitude(player2, event2.target) > 0 || !event2.target.hasCard(function(card) {
        return lib.filter.canBeGained(card, player2, event2.target) && get.value(card, event2.target) > 0;
      }, "e")) {
        return false;
      }
      return true;
    },
    content() {
      trigger.getParent()._gzkuangfued = true;
      player.gainPlayerCard(trigger.target, "e", true);
      player.addTempSkill("gzkuangfu_extra", "phaseUseAfter");
    },
    subSkill: {
      extra: {
        trigger: { player: "useCardAfter" },
        charlotte: true,
        forced: true,
        filter(event2, player2) {
          return event2._gzkuangfued && !player2.hasHistory("sourceDamage", function(evt) {
            return evt.card && event2.card;
          }) && player2.countCards("h") > 0;
        },
        content() {
          player.chooseToDiscard("h", 2, true);
        }
      }
    }
  },
  //吕布
  gzwushuang: {
    audio: "wushuang",
    audioname2: { gz_lvlingqi: "wushuang_lvlingqi" },
    forced: true,
    locked: true,
    group: ["wushuang1", "wushuang2"],
    preHidden: ["wushuang1", "wushuang2", "gzwushuang"],
    trigger: { player: "useCard1" },
    direct: true,
    filter(event2, player2) {
      if (event2.card.name != "juedou" || !event2.card.isCard) {
        return false;
      }
      if (event2.targets) {
        if (game.hasPlayer(function(current) {
          return !event2.targets.includes(current) && lib.filter.targetEnabled2(event2.card, player2, current);
        })) {
          return true;
        }
      }
      return false;
    },
    content() {
      "step 0";
      var num2 = game.countPlayer(function(current) {
        return !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, player, current);
      });
      player.chooseTarget("\u65E0\u53CC\uFF1A\u662F\u5426\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0" + (num2 > 1 ? "\u81F3\u591A\u4E24\u4E2A" : "\u4E00\u4E2A") + "\u76EE\u6807\uFF1F", [1, Math.min(2, num2)], function(card, player2, target2) {
        var trigger2 = _status.event.getTrigger();
        var card = trigger2.card;
        return !trigger2.targets.includes(target2) && lib.filter.targetEnabled2(card, player2, target2);
      }).set("ai", function(target2) {
        var player2 = _status.event.player;
        var card = _status.event.getTrigger().card;
        return get.effect(target2, card, player2, player2);
      }).setHiddenSkill("gzwushuang");
      "step 1";
      if (result.bool) {
        if (player != game.me && !player.isOnline()) {
          game.delayx();
        }
      } else {
        event.finish();
      }
      "step 2";
      var targets2 = result.targets.sortBySeat();
      player.logSkill("gzwushuang", targets2);
      trigger.targets.addArray(targets2);
    }
  },
  //夏侯渊
  gzshensu: {
    audio: "shensu1",
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    group: ["gzshensu_1", "gzshensu_2"],
    preHidden: ["gzshensu_1", "gzshensu_2", "gzshensu"],
    trigger: { player: "phaseDiscardBegin" },
    direct: true,
    filter(event2, player2) {
      return player2.hp > 0;
    },
    content() {
      "step 0";
      player.chooseTarget(get.prompt("gzshensu"), "\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011", function(card, player2, target3) {
        return player2.canUse("sha", target3, false);
      }).setHiddenSkill("gzshensu").set("goon", player.needsToDiscard()).set("ai", function(target3) {
        var player2 = _status.event.player;
        if (!_status.event.goon || player2.hp <= target3.hp) {
          return false;
        }
        return get.effect(target3, { name: "sha", isCard: true }, player2, player2);
      });
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        player.logSkill("gzshensu", target2);
        player.loseHp();
        trigger.cancel();
        player.useCard({ name: "sha", isCard: true }, target2, false);
      }
    },
    subSkill: {
      1: {
        audio: "shensu1",
        inherit: "shensu1",
        sourceSkill: "gzshensu"
      },
      2: {
        inherit: "shensu2",
        sourceSkill: "gzshensu"
      }
    }
  },
  //吕玲绮
  gzshenwei: {
    audio: "llqshenwei",
    mainSkill: true,
    init(player2) {
      if (player2.checkMainSkill("gzshenwei")) {
        player2.removeMaxHp();
      }
    },
    trigger: { player: "phaseDrawBegin2" },
    forced: true,
    locked: false,
    filter: (event2, player2) => !event2.numFixed && player2.isMaxHandcard(),
    preHidden: true,
    content() {
      trigger.num += 2;
    },
    mod: {
      maxHandcard: (player2, num2) => num2 + 2
    }
  },
  gzzhuangrong: {
    audio: "zhuangrong",
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      return !player2.hasSkill("gz_wushuang") && player2.hasCard(function(card) {
        return get.type2(card, player2) == "trick";
      }, "h");
    },
    filterCard(card, player2) {
      return get.type2(card, player2) == "trick";
    },
    content() {
      player.addTempSkills("gz_wushuang", "phaseUseEnd");
    },
    derivation: "gz_wushuang"
  },
  wushuang_lvlingqi: { audio: 2 },
  //荀谌
  gzfenglve: {
    audio: "refenglve",
    derivation: "gzfenglve_zongheng",
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      return player2.countCards("h") > 0 && !player2.hasSkillTag("noCompareSource") && game.hasPlayer(function(current) {
        return current != player2 && current.countCards("h") > 0 && !current.hasSkillTag("noCompareTarget");
      });
    },
    filterTarget(card, player2, target2) {
      return target2 != player2 && target2.countCards("h") > 0 && !target2.hasSkillTag("noCompareTarget");
    },
    content() {
      "step 0";
      player.chooseToCompare(target);
      "step 1";
      if (result.bool) {
        if (!target.countCards("hej")) {
          event.goto(3);
        } else {
          event.giver = target;
          event.gainner = player;
          target.choosePlayerCard(target, true, "hej", 2, "\u4EA4\u7ED9" + get.translation(player) + "\u4E24\u5F20\u724C");
        }
      } else if (result.tie) {
        event.goto(3);
      } else {
        if (!player.countCards("he")) {
          event.goto(3);
        } else {
          event.giver = player;
          event.gainner = target;
          player.chooseCard(true, "he", "\u4EA4\u7ED9" + get.translation(target) + "\u4E00\u5F20\u724C");
        }
      }
      "step 2";
      if (result.bool) {
        event.giver.give(result.cards, event.gainner, "giveAuto");
      }
      "step 3";
      if (target.isIn()) {
        player.chooseBool("\u7EB5\u6A2A\uFF1A\u662F\u5426\u4EE4" + get.translation(target) + "\u83B7\u5F97\u3010\u950B\u7565\u3011\uFF1F").set("ai", function() {
          var evt = _status.event.getParent();
          return get.attitude(evt.player, evt.target) > 0;
        });
      } else {
        event.finish();
      }
      "step 4";
      if (result.bool) {
        target.addTempSkill("gzfenglve_zongheng", { player: "phaseEnd" });
        game.log(player, "\u53D1\u8D77\u4E86", "#y\u7EB5\u6A2A", "\uFF0C\u4EE4", target, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010\u950B\u7565\u3011");
      }
    },
    ai: {
      order: 8,
      result: {
        target(player2, target2) {
          if (!player2.hasCard(function(card) {
            if (get.position(card) != "h") {
              return false;
            }
            var val = get.value(card);
            if (val < 0) {
              return true;
            }
            if (val <= 5) {
              return card.number >= 10;
            }
            if (val <= 6) {
              return card.number >= 13;
            }
            return false;
          })) {
            return 0;
          }
          return -Math.sqrt(1 + target2.countCards("he")) / (1 + target2.countCards("j"));
        }
      }
    }
  },
  gzfenglve_zongheng: {
    inherit: "gzfenglve",
    content() {
      "step 0";
      player.chooseToCompare(target);
      "step 1";
      if (result.bool) {
        if (!target.countCards("hej")) {
          event.finish();
        } else {
          event.giver = target;
          event.gainner = player;
          target.choosePlayerCard(target, true, "hej", "\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u724C");
        }
      } else if (result.tie) {
        event.finish();
      } else {
        if (!player.countCards("he")) {
          event.finish();
        } else {
          event.giver = player;
          event.gainner = target;
          player.chooseCard(true, "he", 2, "\u4EA4\u7ED9" + get.translation(target) + "\u4E24\u5F20\u724C");
        }
      }
      "step 2";
      if (result.bool) {
        event.giver.give(result.cards, event.gainner, "giveAuto");
      }
    },
    ai: {
      order: 8,
      result: {
        target(player2, target2) {
          if (!player2.hasCard(function(card) {
            if (get.position(card) != "h") {
              return false;
            }
            var val = get.value(card);
            if (val < 0) {
              return true;
            }
            if (val <= 5) {
              return card.number >= 12;
            }
            if (val <= 6) {
              return card.number >= 13;
            }
            return false;
          })) {
            return 0;
          }
          return -Math.sqrt(1 + target2.countCards("he")) / (1 + target2.countCards("j"));
        }
      }
    }
  },
  gzanyong: {
    audio: "anyong",
    trigger: { global: "damageBegin1" },
    usable: 1,
    filter(event2, player2) {
      return event2.source && event2.player != event2.source && event2.source.isFriendOf(player2) && event2.player.isIn();
    },
    check(event2, player2) {
      if (get.attitude(player2, event2.player) > 0) {
        return false;
      }
      if (event2.player.hasSkillTag("filterDamage", null, {
        player: event2.source,
        card: event2.card
      })) {
        return false;
      }
      if (event2.player.isUnseen()) {
        return true;
      }
      if (event2.player.hp > event2.num && event2.player.hp <= event2.num * 2) {
        return player2.hp > 1 || event2.player.isUnseen(2);
      }
      return false;
    },
    logTarget: "player",
    preHidden: true,
    content() {
      trigger.num *= 2;
      if (!trigger.player.isUnseen(2)) {
        player.loseHp();
        player.removeSkill("gzanyong");
      } else if (!trigger.player.isUnseen()) {
        player.chooseToDiscard("h", 2, true);
      }
    }
  },
  //周夷
  gzzhukou: {
    audio: "zhukou",
    trigger: { source: "damageSource" },
    preHidden: true,
    filter(event2, player2) {
      if (!player2.getHistory("useCard").length) {
        return false;
      }
      var evt = event2.getParent("phaseUse");
      if (!evt || !evt.player) {
        return false;
      }
      return player2.getHistory("sourceDamage", function(evtx) {
        return evtx.getParent("phaseUse") == evt;
      }).indexOf(event2) == 0;
    },
    frequent: true,
    content() {
      player.draw(Math.min(player.getHistory("useCard").length, 5));
    }
  },
  gzduannian: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    preHidden: true,
    filter(event2, player2) {
      return player2.countCards("h") > 0 && !player2.hasCard(function(card) {
        return !lib.filter.cardDiscardable(card, player2, "gzduannian");
      }, "h");
    },
    check(event2, player2) {
      return player2.countCards("h", function(card) {
        return get.value(card) >= 6;
      }) <= Math.max(1, player2.countCards("h") / 2);
    },
    content() {
      "step 0";
      var cards2 = player.getCards("h", function(card) {
        return lib.filter.cardDiscardable(card, player, "gzduannian");
      });
      if (cards2.length) {
        player.discard(cards2);
      } else {
        event.finish();
      }
      "step 1";
      player.drawTo(player.maxHp);
    }
  },
  gzlianyou: {
    trigger: { player: "die" },
    direct: true,
    forceDie: true,
    skillAnimation: true,
    animationColor: "fire",
    content() {
      "step 0";
      player.chooseTarget(lib.filter.notMe, get.prompt("gzlianyou"), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u3016\u5174\u706B\u3017").set("forceDie", true).set("ai", function(target3) {
        return 10 + get.attitude(_status.event.player, target3) * (target3.hasSkillTag("fireAttack", null, null, true) ? 2 : 1);
      });
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        player.logSkill("gzlianyou", target2);
        target2.addSkills("gzxinghuo");
        game.delayx();
      }
    },
    derivation: "gzxinghuo"
  },
  gzxinghuo: {
    trigger: { source: "damageBegin1" },
    forced: true,
    filter(event2) {
      return event2.hasNature("fire");
    },
    content() {
      trigger.num++;
    }
  },
  //南华老仙
  gzgongxiu: {
    audio: "gongxiu",
    trigger: { player: "phaseDrawBegin2" },
    preHidden: true,
    filter(event2, player2) {
      return !event2.numFixed && event2.num > 0 && player2.maxHp > 0;
    },
    content() {
      trigger.num--;
      player.addTempSkill("gzgongxiu2", "phaseDrawAfter");
    }
  },
  gzgongxiu2: {
    trigger: { player: "phaseDrawEnd" },
    forced: true,
    charlotte: true,
    popup: false,
    content() {
      "step 0";
      var str = "\u4EE4\u81F3\u591A" + get.cnNumber(player.maxHp) + "\u540D\u89D2\u8272";
      if (typeof player.storage.gzgongxiu != "number") {
        player.chooseControl().set("choiceList", [str + "\u5404\u6478\u4E00\u5F20\u724C", str + "\u5404\u5F03\u7F6E\u4E00\u5F20\u724C"]);
      } else {
        event._result = { index: 1 - player.storage.gzgongxiu };
      }
      "step 1";
      var num2 = result.index;
      event.index = num2;
      player.storage.gzgongxiu = num2;
      player.chooseTarget(true, [1, player.maxHp], "\u9009\u62E9\u81F3\u591A" + get.cnNumber(player.maxHp) + "\u540D\u89D2\u8272\u5404" + (num2 ? "\u5F03\u7F6E" : "\u6478") + "\u4E00\u5F20\u724C").set("goon", event.index ? -1 : 1).set("ai", function(target2) {
        var evt = _status.event;
        return evt.goon * get.attitude(evt.player, target2);
      });
      "step 2";
      if (result.bool) {
        var targets2 = result.targets.sortBySeat();
        player.line(targets2, "green");
        if (event.index == 0) {
          game.asyncDraw(targets2);
        } else {
          for (var i of targets2) {
            i.chooseToDiscard("he", true);
          }
          event.finish();
        }
      }
      "step 3";
      game.delayx();
    }
  },
  gzjinghe: {
    audio: "jinghe",
    enable: "phaseUse",
    filter(event2, player2) {
      return player2.maxHp > 0 && player2.countCards("h") > 0 && !player2.hasSkill("gzjinghe_clear");
    },
    selectCard() {
      var max = _status.event.player.maxHp;
      if (ui.selected.targets.length) {
        return [ui.selected.targets.length, max];
      }
      return [1, max];
    },
    selectTarget() {
      return ui.selected.cards.length;
    },
    filterTarget(card, player2, target2) {
      return !target2.isUnseen();
    },
    filterCard(card) {
      if (ui.selected.cards.length) {
        var name = get.name(card);
        for (var i of ui.selected.cards) {
          if (get.name(i) == name) {
            return false;
          }
        }
      }
      return true;
    },
    position: "h",
    check(card) {
      var player2 = _status.event.player;
      if (game.countPlayer(function(current) {
        return get.attitude(player2, current) > 0 && !current.isUnseen();
      }) > ui.selected.cards.length) {
        return get.position(card) == "e" ? 2 : 1;
      }
      return 0;
    },
    complexCard: true,
    discard: false,
    lose: false,
    delay: false,
    multitarget: true,
    multiline: true,
    content() {
      "step 0";
      player.showCards(cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u7ECF\u5408\u3011");
      event.skills = lib.skill.gzjinghe.derivation.randomGets(targets.length);
      player.addTempSkill("gzjinghe_clear", { player: "phaseBegin" });
      event.targets.sortBySeat();
      event.num = 0;
      "step 1";
      event.target = targets[num];
      event.num++;
      event.target.chooseControl(event.skills, "cancel2").set(
        "choiceList",
        event.skills.map(function(i) {
          return '<div class="skill">\u3010' + get.translation(lib.translate[i + "_ab"] || get.translation(i).slice(0, 2)) + "\u3011</div><div>" + get.skillInfoTranslation(i, player, false) + "</div>";
        })
      ).set("displayIndex", false).set("prompt", "\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD");
      "step 2";
      var skill = result.control;
      if (skill != "cancel2") {
        event.skills.remove(skill);
        target.addAdditionalSkills("gzjinghe_" + player.playerid, skill);
        target.popup(skill);
      }
      if (event.num < event.targets.length) {
        event.goto(1);
      }
      if (target != game.me && !target.isOnline2()) {
        game.delayx();
      }
    },
    ai: {
      threaten: 3,
      order: 10,
      result: {
        target: 1
      }
    },
    derivation: ["leiji", "nhyinbing", "nhhuoqi", "nhguizhu", "nhxianshou", "nhlundao", "nhguanyue", "nhyanzheng"],
    subSkill: {
      clear: {
        onremove(player2) {
          game.countPlayer(function(current) {
            current.removeAdditionalSkills("gzjinghe_" + player2.playerid);
          });
        }
      }
    }
  },
  //孙綝
  gzshilu: {
    audio: "zyshilu",
    preHidden: true,
    trigger: { global: "dieAfter" },
    prompt2(event2, player2) {
      return "\u5C06\u5176\u7684\u6240\u6709\u6B66\u5C06\u724C" + (player2 == event2.source ? "\u53CA\u6B66\u5C06\u724C\u5E93\u91CC\u7684\u4E24\u5F20\u968F\u673A\u6B66\u5C06\u724C" : "") + "\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u622E\u201D";
    },
    logTarget: "player",
    content() {
      var list = [], target2 = trigger.player;
      if (target2.name1 && target2.name1.indexOf("gz_shibing") != 0 && _status.characterlist.includes(target2.name1)) {
        list.push(target2.name1);
      }
      if (target2.name2 && target2.name2.indexOf("gz_shibing") != 0 && _status.characterlist.includes(target2.name1)) {
        list.push(target2.name2);
      }
      _status.characterlist.removeArray(list);
      if (player == trigger.source) {
        list.addArray(_status.characterlist.randomRemove(2));
      }
      if (list.length) {
        player.markAuto("gzshilu", list);
        game.log(player, "\u5C06", "#g" + get.translation(list), "\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A", "#y\u201C\u622E\u201D");
        game.broadcastAll(
          function(player2, list2) {
            var cards2 = [];
            for (var i = 0; i < list2.length; i++) {
              var cardname = "huashen_card_" + list2[i];
              lib.card[cardname] = {
                fullimage: true,
                image: "character:" + list2[i]
              };
              lib.translate[cardname] = get.rawName2(list2[i]);
              cards2.push(game.createCard(cardname, "", ""));
            }
            player2.$draw(cards2, "nobroadcast");
          },
          player,
          list
        );
      }
    },
    marktext: "\u622E",
    intro: {
      content: "character",
      onunmark(storage, player2) {
        if (storage && storage.length) {
          _status.characterlist.addArray(storage);
          storage.length = 0;
        }
      },
      mark(dialog, storage, player2) {
        if (storage && storage.length) {
          dialog.addSmall([storage, "character"]);
        } else {
          return "\u6CA1\u6709\u201C\u622E\u201D";
        }
      }
      // content:function(storage,player){
      // 	return '共有'+get.cnNumber(storage.length)+'张“戮”';
      // },
    },
    group: "gzshilu_zhiheng",
    subSkill: {
      zhiheng: {
        audio: "gzshilu",
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event2, player2) {
          return player2.getStorage("gzshilu").length > 0 && player2.countCards("he") > 0;
        },
        direct: true,
        content() {
          "step 0";
          var num2 = Math.min(player.getStorage("gzshilu").length, player.countCards("he"));
          player.chooseToDiscard("he", get.prompt("gzshilu"), "\u5F03\u7F6E\u81F3\u591A" + get.cnNumber(num2) + "\u5F20\u724C\u5E76\u6478\u7B49\u91CF\u7684\u724C", [1, num2]).logSkill = "gzshilu";
          "step 1";
          if (result.bool && result.cards && result.cards.length) {
            player.draw(result.cards.length);
          }
        }
      }
    }
  },
  gzxiongnve: {
    audio: "zyxiongnve",
    trigger: { player: "phaseUseBegin" },
    direct: true,
    filter(event2, player2) {
      return player2.getStorage("gzshilu").length > 0;
    },
    content() {
      "step 0";
      player.chooseButton([get.prompt("gzxiongnve"), [player.storage.gzshilu, "character"]]).set("ai", function(button) {
        if (!_status.event.goon) {
          return 0;
        }
        var name = button.link, group2 = get.is.double(name, true);
        if (!group2) {
          group2 = [lib.character[name][1]];
        }
        for (var i of group2) {
          if (game.hasPlayer(function(current) {
            return player.inRange(current) && current.identity == i;
          })) {
            return 1 + Math.random();
          }
        }
        return 0;
      }).set(
        "goon",
        player.countCards("hs", function(card) {
          return get.tag(card, "damage") && player.hasValueTarget(card);
        }) > 1
      );
      "step 1";
      if (result.bool) {
        player.logSkill("gzxiongnve");
        lib.skill.gzxiongnve.throwCharacter(player, result.links);
        game.delayx();
        var group = get.is.double(result.links[0], true);
        if (!group) {
          group = [lib.character[result.links[0]][1]];
        }
        event.group = group;
        var str = get.translation(group);
        player.chooseControl().set("prompt", "\u9009\u62E9\u83B7\u5F97\u4E00\u9879\u6548\u679C").set("choiceList", ["\u672C\u56DE\u5408\u5BF9" + str + "\u52BF\u529B\u7684\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3+1", "\u672C\u56DE\u5408\u5BF9" + str + "\u52BF\u529B\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u83B7\u5F97\u5BF9\u65B9\u7684\u4E00\u5F20\u724C", "\u672C\u56DE\u5408\u5BF9" + str + "\u52BF\u529B\u7684\u89D2\u8272\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570\u9650\u5236"]).set("ai", function() {
          var player2 = _status.event.player;
          if (player2.countCards("hs", function(card) {
            return get.name(card) == "sha" && player2.hasValueTarget(card);
          }) > player2.getCardUsable("sha")) {
            return 0;
          }
          return get.rand(1, 2);
        });
      } else {
        event.finish();
      }
      "step 2";
      var skill = "gzxiongnve_effect" + result.index;
      player.markAuto(skill, event.group);
      player.addTempSkill(skill);
      game.log(player, "\u672C\u56DE\u5408\u5BF9" + get.translation(event.group) + "\u52BF\u529B\u7684\u89D2\u8272", "#g" + lib.skill[skill].promptx);
    },
    group: "gzxiongnve_end",
    throwCharacter(player2, list) {
      player2.unmarkAuto("gzshilu", list);
      _status.characterlist.addArray(list);
      game.log(player2, "\u4ECE", "#y\u201C\u622E\u201D", "\u4E2D\u79FB\u53BB\u4E86", "#g" + get.translation(list));
      game.broadcastAll(
        function(player3, list2) {
          var cards2 = [];
          for (var i = 0; i < list2.length; i++) {
            var cardname = "huashen_card_" + list2[i];
            lib.card[cardname] = {
              fullimage: true,
              image: "character:" + list2[i]
            };
            lib.translate[cardname] = get.rawName2(list2[i]);
            cards2.push(game.createCard(cardname, "", ""));
          }
          player3.$throw(cards2, 1e3, "nobroadcast");
        },
        player2,
        list
      );
    },
    subSkill: {
      effect0: {
        promptx: "\u9020\u6210\u7684\u4F24\u5BB3+1",
        charlotte: true,
        onremove: true,
        audio: "zyxiongnve",
        intro: {
          content: "\u5BF9$\u52BF\u529B\u7684\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3+1"
        },
        trigger: { source: "damageBegin1" },
        forced: true,
        filter(event2, player2) {
          return player2.getStorage("gzxiongnve_effect0").includes(event2.player.identity);
        },
        logTarget: "player",
        content() {
          trigger.num++;
        }
      },
      effect1: {
        promptx: "\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u83B7\u5F97\u5BF9\u65B9\u7684\u4E00\u5F20\u724C",
        charlotte: true,
        onremove: true,
        audio: "zyxiongnve",
        intro: {
          content: "\u5BF9$\u52BF\u529B\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u83B7\u5F97\u5BF9\u65B9\u7684\u4E00\u5F20\u724C"
        },
        trigger: { source: "damageEnd" },
        forced: true,
        filter(event2, player2) {
          return player2.getStorage("gzxiongnve_effect1").includes(event2.player.identity) && event2.player.countGainableCards(player2, "he") > 0;
        },
        logTarget: "player",
        content() {
          player.gainPlayerCard(trigger.player, true, "he");
        }
      },
      effect2: {
        promptx: "\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570\u9650\u5236",
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5BF9$\u52BF\u529B\u7684\u89D2\u8272\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570\u9650\u5236"
        },
        mod: {
          cardUsableTarget(card, player2, target2) {
            if (player2.getStorage("gzxiongnve_effect2").includes(target2.identity)) {
              return true;
            }
          }
        }
      },
      effect3: {
        charlotte: true,
        audio: "zyxiongnve",
        mark: true,
        intro: {
          content: "\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3-1"
        },
        trigger: { player: "damageBegin3" },
        filter(event2, player2) {
          return event2.source && event2.source != player2;
        },
        forced: true,
        logTarget: "source",
        content() {
          trigger.num--;
        },
        ai: {
          effect: {
            target(card, player2, target2) {
              if (target2 == player2) {
                return;
              }
              if (player2.hasSkillTag("jueqing", false, target2)) {
                return;
              }
              var num2 = get.tag(card, "damage");
              if (num2) {
                if (num2 > 1) {
                  return 0.5;
                }
                return 0;
              }
            }
          }
        }
      },
      end: {
        trigger: { player: "phaseUseEnd" },
        direct: true,
        filter(event2, player2) {
          return player2.getStorage("gzshilu").length > 1;
        },
        content() {
          "step 0";
          player.chooseButton(["\u662F\u5426\u79FB\u53BB\u4E24\u5F20\u201C\u622E\u201D\u83B7\u5F97\u51CF\u4F24\uFF1F", [player.storage.gzshilu, "character"]], 2).set("ai", function(button) {
            var name = button.link, group = get.is.double(name, true);
            if (!group) {
              group = [lib.character[name][1]];
            }
            for (var i of group) {
              if (game.hasPlayer(function(current) {
                return current.identity == i;
              })) {
                return 0;
              }
            }
            return 1;
          });
          "step 1";
          if (result.bool) {
            player.logSkill("gzxiongnve");
            lib.skill.gzxiongnve.throwCharacter(player, result.links);
            player.addTempSkill("gzxiongnve_effect3", { player: "phaseBegin" });
            game.delayx();
          }
        }
      }
    }
  },
  //邓芝
  gzjianliang: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    frequent: true,
    preHidden: true,
    filter(event2, player2) {
      return player2.isMinHandcard();
    },
    logTarget(event2, player2) {
      var isFriend;
      if (player2.identity == "unknown") {
        var group = "shu";
        if (!player2.wontYe("shu")) {
          group = null;
        }
        isFriend = function(current) {
          return current == player2 || current.identity == group;
        };
      } else {
        isFriend = function(target2) {
          return target2.isFriendOf(player2);
        };
      }
      return game.filterPlayer(isFriend);
    },
    content() {
      "step 0";
      var list = game.filterPlayer(function(current) {
        return current.isFriendOf(player);
      });
      if (list.length == 1) {
        list[0].draw();
        event.finish();
      } else {
        game.asyncDraw(list);
      }
      "step 1";
      game.delayx();
    }
  },
  gzweimeng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player2, target2) {
      return target2 != player2 && target2.countGainableCards(player2, "h") > 0;
    },
    content() {
      "step 0";
      player.gainPlayerCard(target, "h", true, event.name == "gzweimeng" ? [1, player.hp] : 1);
      "step 1";
      if (result.bool && target.isIn()) {
        var num2 = result.cards.length, hs = player.getCards("he");
        if (!hs.length) {
          event.goto(3);
        } else if (hs.length <= num2) {
          event._result = { bool: true, cards: hs };
        } else {
          player.chooseCard("he", true, "\u9009\u62E9\u4EA4\u7ED9" + get.translation(target) + get.cnNumber(num2) + "\u5F20\u724C", num2);
        }
      } else {
        event.goto(3);
      }
      "step 2";
      player.give(result.cards, target);
      "step 3";
      if (target.isIn() && event.name == "gzweimeng") {
        player.chooseBool("\u7EB5\u6A2A\uFF1A\u662F\u5426\u4EE4" + get.translation(target) + "\u83B7\u5F97\u3010\u5371\u76DF\u3011\uFF1F").set("ai", function() {
          var evt = _status.event.getParent();
          return get.attitude(evt.player, evt.target) > 0;
        });
      } else {
        event.finish();
      }
      "step 4";
      if (result.bool) {
        target.addTempSkill("gzweimeng_zongheng", { player: "phaseEnd" });
        game.log(player, "\u53D1\u8D77\u4E86", "#y\u7EB5\u6A2A", "\uFF0C\u4EE4", target, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010\u5371\u76DF\u3011");
      }
    },
    derivation: "gzweimeng_zongheng",
    subSkill: {
      zongheng: {
        inherit: "gzweimeng",
        ai: {
          order: 6,
          tag: {
            lose: 1,
            loseCard: 1,
            gain: 1
          },
          result: {
            target: -1
          }
        }
      }
    },
    ai: {
      order: 6,
      tag: {
        lose: 1,
        loseCard: 1,
        gain: 1
      },
      result: {
        target(player2, target2) {
          return -Math.pow(Math.min(player2.hp, target2.countCards("h")), 2) / 4;
        }
      }
    }
  },
  //邹氏
  huoshui: {
    audio: 2,
    forced: true,
    global: "huoshui_mingzhi",
    trigger: { player: "useCardToTargeted" },
    preHidden: true,
    filter(event2, player2) {
      return (event2.card.name == "sha" || event2.card.name == "wanjian") && event2.target.isUnseen(2) && event2.target.isEnemyOf(player2);
    },
    logTarget: "target",
    content() {
      var target2 = trigger.target;
      target2.addTempSkill("huoshui_norespond");
      target2.markAuto("huoshui_norespond", [trigger.card]);
    }
  },
  huoshui_norespond: {
    charlotte: true,
    trigger: { global: "useCardEnd" },
    onremove: true,
    forced: true,
    popup: false,
    silent: true,
    firstDo: true,
    filter(event2, player2) {
      return player2.getStorage("huoshui_norespond").includes(event2.card);
    },
    content() {
      player.unmarkAuto("huoshui_norespond", [trigger.card]);
      if (!player.storage.huoshui_norespond.length) {
        player.removeSkill("huoshui_norespond");
      }
    },
    mod: {
      cardEnabled(card) {
        if (card.name == "shan") {
          return false;
        }
      },
      cardRespondable(card) {
        if (card.name == "shan") {
          return false;
        }
      }
    }
  },
  huoshui_mingzhi: {
    ai: {
      nomingzhi: true,
      skillTagFilter(player2) {
        if (_status.currentPhase && _status.currentPhase != player2 && _status.currentPhase.hasSkill("huoshui")) {
          return true;
        }
        return false;
      }
    }
  },
  qingcheng: {
    audio: 2
  },
  qingcheng_ai: {
    ai: {
      effect: {
        target(card) {
          if (get.tag(card, "damage")) {
            return 2;
          }
        }
      }
    }
  },
  //朱灵
  gzjuejue: {
    audio: 2,
    trigger: { player: "phaseDiscardBegin" },
    check(event2, player2) {
      return player2.hp > 2 && player2.needsToDiscard() > 0 && game.countPlayer(function(current) {
        return get.attitude(current, player2) <= 0;
      }) > game.countPlayer() / 2;
    },
    preHidden: true,
    content() {
      player.addTempSkill("gzjuejue_effect");
      player.loseHp();
    },
    subSkill: {
      effect: {
        trigger: { player: "phaseDiscardAfter" },
        forced: true,
        charlotte: true,
        popup: false,
        filter(event2, player2) {
          return player2.getHistory("lose", function(evt) {
            return evt.type == "discard" && evt.cards2 && evt.cards2.length > 0 && evt.getParent("phaseDiscard") == event2;
          }).length > 0;
        },
        content() {
          "step 0";
          var num2 = 0;
          player.getHistory("lose", function(evt) {
            if (evt.type == "discard" && evt.getParent("phaseDiscard") == trigger) {
              num2 += evt.cards2.length;
            }
          });
          event.num = num2;
          event.targets = game.filterPlayer(function(current) {
            return current != player;
          }).sortBySeat();
          player.line(event.targets, "green");
          "step 1";
          var target2 = targets.shift();
          event.target = target2;
          if (target2.isIn()) {
            target2.addTempClass("target");
            target2.chooseCard("h", num2, "\u5C06" + get.cnNumber(num2) + "\u5F20\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u6216\u53D7\u52301\u70B9\u4F24\u5BB3").set("ai", function(card) {
              var evt = _status.event.getParent();
              if (get.damageEffect(evt.target, evt.player, evt.target) >= 0) {
                return 0;
              }
              return 8 / Math.sqrt(evt.num) + evt.target.getDamagedHp() - get.value(card);
            });
          } else if (targets.length) {
            event.redo();
          } else {
            event.finish();
          }
          "step 2";
          if (result.bool) {
            target2.lose(result.cards, ui.discardPile, "visible");
            target2.$throw(result.cards, 1e3);
            game.log(target2, "\u5C06", result.cards, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
          } else {
            target2.damage();
          }
          "step 3";
          game.delayx();
          if (targets.length) {
            event.goto(1);
          }
        }
      }
    },
    ai: {
      noDieAfter2: true,
      skillTagFilter(player2, tag, target2) {
        return target2.isFriendOf(player2);
      }
    }
  },
  gzfangyuan: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    zhenfa: "siege",
    direct: true,
    locked: false,
    filter(event2, player2) {
      return game.countPlayer() >= 4 && game.hasPlayer(function(current) {
        return player2.sieged(current) && player2.canUse("sha", current, false);
      });
    },
    preHidden: true,
    content() {
      "step 0";
      var list = game.filterPlayer(function(current) {
        return player.sieged(current) && player.canUse("sha", current, false);
      });
      if (player.hasSkill("gzfangyuan")) {
        if (list.length == 1) {
          event._result = { bool: true, targets: list };
        } else {
          player.chooseTarget(
            "\u65B9\u5706\uFF1A\u89C6\u4E3A\u5BF9\u4E00\u540D\u56F4\u653B\u4F60\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011",
            function(card, player2, target2) {
              return _status.event.list.includes(target2);
            },
            true
          ).set("list", list).set("ai", function(target2) {
            var player2 = _status.event.player;
            return get.effect(target2, { name: "sha", isCard: true }, player2, player2);
          }).setHiddenSkill("gzfangyuan");
        }
      } else {
        player.chooseTarget(get.prompt("gzfangyuan"), "\u89C6\u4E3A\u5BF9\u4E00\u540D\u56F4\u653B\u4F60\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011", function(card, player2, target2) {
          return _status.event.list.includes(target2);
        }).set("list", list).set("ai", function(target2) {
          var player2 = _status.event.player;
          return get.effect(target2, { name: "sha", isCard: true }, player2, player2);
        });
      }
      "step 1";
      if (result.bool) {
        player.useCard({ name: "sha", isCard: true }, result.targets[0], "gzfangyuan", false);
      }
    },
    global: "gzfangyuan_siege",
    subSkill: {
      siege: {
        mod: {
          maxHandcard(player2, num2) {
            if (game.countPlayer() < 4) {
              return;
            }
            var next = player2.getNext(), prev = player2.getPrevious(), siege = [];
            if (player2.siege(next)) {
              siege.push(next.getNext());
            }
            if (player2.siege(prev)) {
              siege.push(prev.getPrevious());
            }
            if (siege.length) {
              siege.push(player2);
              num2 += siege.filter(function(source) {
                return source.hasSkill("gzfangyuan");
              }).length;
            }
            if (player2.sieged()) {
              if (next.hasSkill("gzfangyuan")) {
                num2--;
              }
              if (prev.hasSkill("gzfangyuan")) {
                num2--;
              }
            }
            return num2;
          }
        }
      }
    }
  },
  //彭羕
  daming: {
    audio: 2,
    trigger: { global: "phaseUseBegin" },
    direct: true,
    preHidden: true,
    filter(event2, player2) {
      if (!player2.isFriendOf(event2.player) || !game.hasPlayer(function(current) {
        return !current.isLinked();
      })) {
        return false;
      }
      if (_status.connectMode && player2.hasSkill("daming")) {
        return player2.countCards("h") > 0;
      }
      return player2.countCards("h", function(card) {
        return get.type2(card, player2) == "trick";
      });
    },
    content() {
      "step 0";
      player2.chooseCardTarget({
        prompt: get.prompt("daming"),
        prompt2: "\u5F03\u7F6E\u4E00\u5F20\u9526\u56CA\u724C\u5E76\u9009\u62E9\u8981\u6A2A\u7F6E\u7684\u89D2\u8272",
        filterCard(card, player3) {
          return get.type2(card, player3) == "trick" && lib.filter.cardDiscardable(card, player3, "daming");
        },
        filterTarget(card, player3, target3) {
          return !target3.isLinked();
        },
        goon: (function() {
          var target3 = trigger.player;
          if (get.recoverEffect(target3, player2, player2) > 0) {
            return true;
          }
          var card = { name: "sha", nature: "thunder", isCard: true };
          if (game.hasPlayer(function(current) {
            return current != player2 && current != target3 && target3.canUse(card, current, false) && get.effect(current, card, target3, player2) > 0;
          })) {
            return true;
          }
          return false;
        })(),
        ai1(card) {
          if (_status.event.goon) {
            return 7 - get.value(card);
          }
          return 0;
        },
        ai2(target3) {
          var player3 = _status.event.player;
          return (target3.identity != "unknown" && !game.hasPlayer(function(current) {
            return current != target3 && current.isFriendOf(target3) && current.isLinked();
          }) ? 3 : 1) * (-get.attitude(target3, player3, player3) + 1);
        }
      }).setHiddenSkill("daming");
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        event.target = target2;
        player2.logSkill("daming", target2);
        player2.discard(result.cards);
      } else {
        event.finish();
      }
      "step 2";
      if (!target2.isLinked()) {
        target2.link();
      }
      "step 3";
      var map = {}, sides = [], pmap = _status.connectMode ? lib.playerOL : game.playerMap, player2;
      for (var i of game.players) {
        if (i.identity == "unknown") {
          continue;
        }
        var added = false;
        for (var j of sides) {
          if (i.isFriendOf(pmap[j])) {
            added = true;
            map[j].push(i);
            if (i == this) {
              player2 = j;
            }
            break;
          }
        }
        if (!added) {
          map[i.playerid] = [i];
          sides.push(i.playerid);
          if (i == this) {
            player2 = i.playerid;
          }
        }
      }
      var num2 = 0;
      for (var i in map) {
        if (map[i].filter(function(i2) {
          return i2.isLinked();
        }).length) {
          num2++;
        }
      }
      if (num2 > 0) {
        player2.draw(num2);
      }
      "step 4";
      if (trigger.player.isIn()) {
        var target2 = trigger.player, sha = game.filterPlayer(function(current) {
          return current != target2 && current != player2 && target2.canUse({ name: "sha", nature: "thunder", isCard: true }, current, false);
        });
        if (sha.length) {
          var next = player2.chooseTarget("\u8BF7\u9009\u62E9" + get.translation(target2) + "\u4F7F\u7528\u96F7\u3010\u6740\u3011\u7684\u76EE\u6807", function(card, player3, target3) {
            return _status.event.list.includes(target3);
          });
          next.set("prompt2", "\u6216\u70B9\u300C\u53D6\u6D88\u300D\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B");
          next.set("goon", get.recoverEffect(target2, player2, player2));
          next.set("list", sha);
          next.set("ai", function(target3) {
            var player3 = _status.event.player;
            return get.effect(target3, { name: "sha", nature: "thunder", isCard: true }, _status.event.getTrigger().player, player3) - _status.event.goon;
          });
        } else if (target2.isDamaged()) {
          event._result = { bool: false };
        } else {
          event.finish();
        }
      } else {
        event.finish();
      }
      "step 5";
      if (result.bool) {
        var target2 = result.targets[0];
        if (player2 == trigger.player) {
          player2.line(target2);
        } else {
          player2.line2([trigger.player, target2]);
          game.delay(0.5);
        }
        trigger.player.useCard({ name: "sha", nature: "thunder", isCard: true }, target2, false).animate = false;
      } else {
        player2.line(trigger.player);
        trigger.player.recover();
      }
    }
  },
  xiaoni: {
    audio: 2,
    trigger: {
      player: "useCard",
      target: "useCardToTargeted"
    },
    forced: true,
    filter(event2, player2) {
      var type = get.type2(event2.card);
      if (type != "basic" && type != "trick") {
        return false;
      }
      var list = game.filterPlayer(function(current) {
        return current != player2 && current.isFriendOf(player2);
      });
      if (!list.length) {
        return false;
      }
      var hs = player2.countCards("h");
      for (var i of list) {
        if (i.countCards("h") > hs) {
          return false;
        }
      }
      return true;
    },
    check: () => false,
    preHidden: true,
    content() {
      if (trigger.name == "useCard") {
        trigger.directHit.addArray(game.players);
      } else {
        trigger.directHit.add(player);
      }
    },
    global: "xiaoni_ai",
    ai: {
      halfneg: true,
      directHit_ai: true,
      skillTagFilter(player2, tag, arg) {
        if (tag === "halfneg") {
          return true;
        }
        if (!(arg == null ? void 0 : arg.card)) {
          return false;
        }
        var type = get.type2(arg.card);
        if (type != "basic" && type != "trick") {
          return false;
        }
        var list = game.filterPlayer(function(current) {
          return current != player2 && current.isFriendOf(player2);
        });
        if (!list.length) {
          return false;
        }
        var cards2 = [arg.card];
        if (arg.card.cards) {
          cards2.addArray(arg.card.cards);
        }
        cards2.addArray(ui.selected.cards);
        var hhs = function(card) {
          return !cards2.includes(card);
        };
        var hs = player2.countCards("h", hhs);
        for (var i of list) {
          if (i.countCards("h", hhs) > hs) {
            return false;
          }
        }
        return true;
      }
    },
    subSkill: {
      ai: {
        ai: {
          directHit_ai: true,
          skillTagFilter(playerx, tag, arg) {
            if (!(arg == null ? void 0 : arg.card)) {
              return false;
            }
            var type = get.type2(arg.card);
            if (type != "basic" && type != "trick") {
              return false;
            }
            var player2;
            if (arg.target && arg.target.hasSkill("xiaoni")) {
              player2 = arg.target;
            } else {
              return false;
            }
            var list = game.filterPlayer(function(current) {
              return current != player2 && current.isFriendOf(player2);
            });
            if (!list.length) {
              return false;
            }
            var cards2 = [arg.card];
            if (arg.card.cards) {
              cards2.addArray(arg.card.cards);
            }
            cards2.addArray(ui.selected.cards);
            var hhs = function(card) {
              return !cards2.includes(card);
            };
            var hs = player2.countCards("h", hhs);
            for (var i of list) {
              if (i.countCards("h", hhs) > hs) {
                return false;
              }
            }
            return true;
          }
        }
      }
    }
  },
  //刘巴
  gztongduo: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    direct: true,
    preHidden: true,
    filter(event2, player2) {
      if (player2 != event2.player && !player2.hasSkill("gztongduo") || !event2.player.isFriendOf(player2)) {
        return false;
      }
      return event2.player.getHistory("lose", function(evt) {
        return evt.type == "discard" && evt.cards2.length > 0 && evt.getParent("phaseDiscard").player == event2.player;
      }).length > 0;
    },
    content() {
      "step 0";
      var num2 = 0;
      trigger.player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard").player == trigger.player) {
          num2 += evt.cards2.length;
        }
      });
      num2 = Math.min(3, num2);
      event.num = num2;
      var next = trigger.player.chooseBool("\u662F\u5426\u53D1\u52A8\u3010\u7EDF\u5EA6\u3011\u6478" + get.cnNumber(num2) + "\u5F20\u724C\uFF1F");
      if (player == trigger.player) {
        next.setHiddenSkill("gztongduo");
      }
      "step 1";
      if (result.bool) {
        player.logSkill("gztongduo", trigger.player);
        trigger.player.draw(num2);
      }
    }
  },
  qingyin: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    delay: false,
    filter(event2, player2) {
      var isFriend;
      if (player2.identity == "unknown") {
        var group = "shu";
        if (!player2.wontYe("shu")) {
          group = null;
        }
        isFriend = function(current) {
          return current == player2 || current.identity == group;
        };
      } else {
        isFriend = function(target2) {
          return target2.isFriendOf(player2);
        };
      }
      return game.hasPlayer(function(current) {
        return isFriend(current) && current.isDamaged();
      });
    },
    selectTarget: -1,
    filterTarget(card, player2, target2) {
      if (player2 == target2) {
        return true;
      }
      if (player2.identity == "unknown") {
        var group = "shu";
        if (!player2.wontYe("shu")) {
          return false;
        }
        return target2.identity == group;
      }
      return target2.isFriendOf(player2);
    },
    selectCard: [0, 1],
    filterCard: () => false,
    multitarget: true,
    multiline: true,
    skillAnimation: true,
    animationColor: "orange",
    content() {
      "step 0";
      player.awakenSkill("qingyin");
      event.num = 0;
      "step 1";
      if (targets[num].isDamaged()) {
        targets[num].recover(targets[num].maxHp - targets[num].hp);
      }
      event.num++;
      if (event.num < targets.length) {
        event.redo();
      }
      "step 2";
      if (lib.character[player.name1][3].includes("qingyin")) {
        player.removeCharacter(0);
      }
      if (lib.character[player.name2][3].includes("qingyin")) {
        player.removeCharacter(1);
      }
    },
    ai: {
      order(item, player2) {
        var isFriend;
        if (player2.identity == "unknown") {
          var group = "shu";
          if (!player2.wontYe("shu")) {
            group = null;
          }
          isFriend = function(current) {
            return current == player2 || current.identity == group;
          };
        } else {
          isFriend = function(target2) {
            return target2.isFriendOf(player2);
          };
        }
        var targets2 = game.filterPlayer(function(current) {
          return isFriend(current);
        });
        var num2 = 0, max = 0;
        for (var i of targets2) {
          var dam = i.maxHp - i.hp;
          num2 += dam;
          max += i.maxHp;
        }
        return num2 / max >= 1 / Math.max(1.6, game.roundNumber) ? 1 : -1;
      },
      result: {
        player: 1
      }
    }
  },
  //苏飞
  gzlianpian: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    direct: true,
    preHidden: true,
    filter(event2, player2) {
      if (player2 != event2.player && !player2.hasSkill("gzlianpian")) {
        return false;
      }
      var num2 = 0;
      game.getGlobalHistory("cardMove", function(evt) {
        if (evt.name == "lose" && evt.type == "discard" && evt.getParent(2).player == event2.player) {
          num2 += evt.cards2.length;
        }
      });
      if (num2 <= player2.hp) {
        return false;
      }
      if (player2 == event2.player) {
        return game.hasPlayer(function(current) {
          return current.isFriendOf(player2) && current.countCards("h") < current.maxHp;
        });
      }
      return player2.countDiscardableCards(event2.player, "he") > 0 || player2.isDamaged();
    },
    content() {
      "step 0";
      if (player == trigger.player) {
        player.chooseTarget(get.prompt("gzlianpian"), "\u4EE4\u4E00\u540D\u5DF1\u65B9\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u624B\u724C\u4E0A\u9650", function(card, player2, target3) {
          return target3.isFriendOf(player2) && target3.maxHp > target3.countCards("h");
        }).set("ai", function(target3) {
          var att = get.attitude(_status.event.player, target3);
          if (target3.hasSkillTag("nogain")) {
            att /= 6;
          }
          if (att > 2) {
            return Math.min(5, target3.maxHp) - target3.countCards("h");
          }
          return att / 3;
        }).setHiddenSkill(event.name);
      } else {
        event.goto(2);
        event.addIndex = 0;
        var list = [], target2 = trigger.player, str = get.translation(player);
        event.target = target2;
        if (player.countDiscardableCards(target2, "he") > 0) {
          list.push("\u5F03\u7F6E" + str + "\u7684\u4E00\u5F20\u724C");
        } else {
          event.addIndex++;
        }
        if (player.isDamaged()) {
          list.push("\u4EE4" + str + "\u56DE\u590D1\u70B9\u4F53\u529B");
        }
        target2.chooseControl("cancel2").set("choiceList", list).set("ai", function() {
          var evt = _status.event.getParent();
          if (get.attitude(evt.target, evt.player) > 0) {
            return 1 - evt.addIndex;
          }
          return evt.addIndex;
        }).set("prompt", "\u662F\u5426\u5BF9" + str + "\u53D1\u52A8\u3010\u8FDE\u7FE9\u3011\uFF1F");
      }
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        player.logSkill("gzlianpian", target2);
        target2.draw(Math.min(5, target2.maxHp - target2.countCards("h")));
      }
      event.finish();
      "step 2";
      if (result.control == "cancel2") {
        event.finish();
        return;
      }
      player.logSkill("gzlianpian", target2, false);
      target2.line(player, "green");
      if (result.index + event.addIndex == 0) {
        target2.discardPlayerCard("he", player, true);
        event.finish();
      } else {
        player.recover();
      }
      "step 3";
      game.delayx();
    }
  },
  //冯熙
  gzyusui: {
    audio: "yusui",
    trigger: { target: "useCardToTargeted" },
    filter(event2, player2) {
      return event2.player != player2 && event2.player.isIn() && event2.player.isEnemyOf(player2) && get.color(event2.card) == "black";
    },
    logTarget: "player",
    check(event2, player2) {
      var target2 = event2.player;
      if (player2.hp < 3 || get.attitude(player2, target2) > -3) {
        return false;
      }
      if (player2.hp < target2.hp) {
        return true;
      }
      if (Math.min(target2.maxHp, target2.countCards("h")) > 3) {
        return true;
      }
      return false;
    },
    usable: 1,
    preHidden: true,
    content() {
      "step 0";
      player.loseHp();
      event.target = trigger.player;
      "step 1";
      event.addIndex = 0;
      var list = [];
      if (target.maxHp > 0 && target.countCards("h") > 0) {
        list.push("\u4EE4\u5176\u5F03\u7F6E" + get.cnNumber(target.maxHp) + "\u5F20\u624B\u724C");
      } else {
        event.addIndex++;
      }
      if (target.hp > player.hp) {
        list.push("\u4EE4\u5176\u5931\u53BB" + get.cnNumber(target.hp - player.hp) + "\u70B9\u4F53\u529B");
      }
      if (!list.length) {
        event.finish();
      } else if (list.length == 1) {
        event._result = { index: 0 };
      } else {
        player.chooseControl().set("choiceList", list).set("prompt", "\u4EE4" + get.translation(target) + "\u6267\u884C\u4E00\u9879").set("ai", function() {
          var player2 = _status.event.player, target2 = _status.event.getParent().target;
          return target2.hp - player2.hp > Math.min(target2.maxHp, target2.countCards("h")) / 2 ? 1 : 0;
        });
      }
      "step 2";
      if (result.index + event.addIndex == 0) {
        target.chooseToDiscard(target.maxHp, true, "h");
      } else {
        target.loseHp(target.hp - player.hp);
      }
    }
  },
  gzboyan: {
    audio: "boyan",
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      return game.hasPlayer((target2) => lib.skill.gzboyan.filterTarget(null, player2, target2));
    },
    filterTarget(card, player2, target2) {
      return target2 != player2 && target2.countCards("h") < target2.maxHp;
    },
    content() {
      "step 0";
      target.draw(Math.min(5, target.maxHp - target.countCards("h")));
      "step 1";
      target.addTempSkill("gzboyan_block");
      "step 2";
      if (target.isIn()) {
        player.chooseBool("\u7EB5\u6A2A\uFF1A\u662F\u5426\u4EE4" + get.translation(target) + "\u83B7\u5F97\u3010\u9A73\u8A00\u3011\uFF1F").set("ai", function() {
          var evt = _status.event.getParent();
          return get.attitude(evt.player, evt.target) > 0;
        });
      } else {
        event.finish();
      }
      "step 3";
      if (result.bool) {
        target.addTempSkill("gzboyan_zongheng", { player: "phaseEnd" });
        game.log(player, "\u53D1\u8D77\u4E86", "#y\u7EB5\u6A2A", "\uFF0C\u4EE4", target, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010\u9A73\u8A00\u3011");
      }
    },
    derivation: "gzboyan_zongheng",
    subSkill: {
      zongheng: {
        enable: "phaseUse",
        usable: 1,
        filterTarget: lib.filter.notMe,
        content() {
          target.addTempSkill("gzboyan_block");
        },
        ai: {
          order: 4,
          result: {
            target(player2, target2) {
              if (target2.countCards("h", "shan") && !target2.hasSkillTag("respondShan", true, null, true) && player2.countCards("h", function(card) {
                return get.tag(card, "respondShan") && get.effect(target2, card, player2, player2) > 0 && player2.getUseValue(card) > 0;
              })) {
                return -target2.countCards("h");
              }
              return -0.5;
            }
          }
        }
      },
      block: {
        mark: true,
        intro: { content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C" },
        charlotte: true,
        mod: {
          cardEnabled2(card) {
            if (get.position(card) == "h") {
              return false;
            }
          }
        }
      }
    },
    ai: {
      order: (item, player2) => {
        if (game.hasPlayer((cur) => {
          if (player2 === cur || get.attitude(player2, cur) <= 0) {
            return false;
          }
          return Math.min(5, cur.maxHp) - cur.countCards("h") > 2;
        })) {
          return get.order({ name: "nanman" }, player2) - 0.1;
        }
        return 10;
      },
      result: {
        target(player2, target2) {
          if (get.attitude(player2, target2) > 0) {
            return Math.min(5, target2.maxHp - target2.countCards("h"));
          }
          if (target2.maxHp - target2.countCards("h") == 1 && target2.countCards("h", "shan") && !target2.hasSkillTag("respondShan", true, null, true) && player2.countCards("h", function(card) {
            return get.tag(card, "respondShan") && get.effect(target2, card, player2, player2) > 0 && player2.getUseValue(card, null, true) > 0;
          })) {
            return -2;
          }
        }
      }
    }
  },
  //文钦
  gzjinfa: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      return player2.countCards("he") > 0 && game.hasPlayer(function(current) {
        return current != player2 && current.countCards("he") > 0;
      });
    },
    filterCard: true,
    position: "he",
    filterTarget(card, player2, target2) {
      return target2 != player2 && target2.countCards("he") > 0;
    },
    check(card) {
      return 6 - get.value(card);
    },
    content() {
      "step 0";
      target.chooseCard("he", "\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u6216\u4EE4\u5176\u83B7\u5F97\u4F60\u7684\u4E00\u5F20\u724C", { type: "equip" }).set("ai", function(card) {
        if (_status.event.goon && get.suit(card) == "spade") {
          return 8 - get.value(card);
        }
        return 5 - get.value(card);
      }).set("goon", target.canUse("sha", player, false) && get.effect(player, { name: "sha" }, target, target) > 0);
      "step 1";
      if (!result.bool) {
        player.gainPlayerCard(target, "he", true);
        event.finish();
      } else {
        target.give(result.cards, player);
      }
      "step 2";
      if (result.bool && result.cards && result.cards.length && target.isIn() && player.isIn() && get.suit(result.cards[0], target) == "spade" && target.canUse("sha", player, false)) {
        target.useCard({ name: "sha", isCard: true }, false, player);
      }
    },
    ai: {
      order: 6,
      result: {
        player(player2, target2) {
          if (target2.countCards("e", function(card) {
            return get.suit(card) == "spade" && get.value(card) < 8;
          }) && target2.canUse("sha", player2, false)) {
            return get.effect(player2, { name: "sha" }, target2, player2);
          }
          return 0;
        },
        target(player2, target2) {
          var es = target2.getCards("e").sort(function(a, b) {
            return get.value(b, target2) - get.value(a, target2);
          });
          if (es.length) {
            return -Math.min(2, get.value(es[0]));
          }
          return -2;
        }
      }
    }
  },
  //诸葛恪
  gzduwu: {
    limited: true,
    audio: 2,
    enable: "phaseUse",
    delay: false,
    filter(event2, player2) {
      var isEnemy;
      if (player2.identity == "unknown") {
        if (!player2.wontYe("wu")) {
          isEnemy = function(current) {
            return current != player2;
          };
        } else {
          isEnemy = function(current) {
            return current != player2 && current.identity != "wu";
          };
        }
      } else {
        isEnemy = function(target2) {
          return target2.isEnemyOf(player2);
        };
      }
      return game.hasPlayer(function(current) {
        return isEnemy(current) && player2.inRange(current);
      });
    },
    filterTarget(card, player2, target2) {
      if (player2 == target2 || !player2.inRange(target2)) {
        return false;
      }
      if (player2.identity == "unknown") {
        if (!player2.wontYe("wu")) {
          return true;
        }
        return target2.identity != "wu";
      }
      return target2.isEnemyOf(player2);
    },
    selectTarget: -1,
    filterCard: () => false,
    selectCard: [0, 1],
    multitarget: true,
    multiline: true,
    content() {
      "step 0";
      player.awakenSkill("gzduwu");
      player.addSkill("gzduwu_count");
      targets.sortBySeat();
      event.players = targets.slice(0);
      game.delayx();
      player.chooseJunlingFor(event.players[0]).set("prompt", "\u4E3A\u6240\u6709\u76EE\u6807\u89D2\u8272\u9009\u62E9\u519B\u4EE4\u724C");
      "step 1";
      event.junling = result.junling;
      event.targets = result.targets;
      event.num = 0;
      "step 2";
      if (num < event.players.length) {
        event.current = event.players[num];
      }
      if (event.current && event.current.isAlive()) {
        event.current.chooseJunlingControl(player, event.junling, targets).set("prompt", "\u9EE9\u6B66").set("choiceList", ["\u6267\u884C\u8BE5\u519B\u4EE4", "\u4E0D\u6267\u884C\u8BE5\u519B\u4EE4\u5E76\u53D7\u52301\u70B9\u4F24\u5BB3"]).set("ai", function() {
          var evt = _status.event.getParent(2);
          var junlingEff = get.junlingEffect(evt.player, evt.junling, evt.current, evt.targets, evt.current);
          var damageEff = get.damageEffect(evt.current, evt.player, evt.current);
          var attitudeSelf = get.attitude(evt.current, evt.current);
          var drawEff = get.effect(evt.player, { name: "draw" }, evt.player, evt.current);
          return junlingEff > damageEff / attitudeSelf + drawEff ? 0 : 1;
        });
      } else {
        event.goto(4);
      }
      "step 3";
      if (result.index == 0) {
        event.current.carryOutJunling(player, event.junling, targets);
      } else {
        player.draw();
        event.current.damage();
      }
      "step 4";
      game.delayx();
      event.num++;
      if (event.num < event.players.length) {
        event.goto(2);
      }
      "step 5";
      var list = player.getStorage("gzduwu_count").filter(function(target2) {
        return target2.isAlive();
      });
      if (list.length) {
        player.loseHp();
      }
      player.removeSkill("gzduwu_count");
    },
    animationColor: "wood",
    ai: {
      order: 2,
      result: {
        player(player2) {
          if (game.countPlayer(function(current) {
            return !current.isFriendOf(player2) && !player2.inRange(current);
          }) <= Math.min(2, Math.max(0, game.roundNumber - 1))) {
            return 1;
          }
          if (player2.hp == 1) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      count: {
        sub: true,
        trigger: { global: "dyingBegin" },
        silent: true,
        charlotte: true,
        filter(event2, player2) {
          return event2.getParent("gzduwu").player == player2;
        },
        content() {
          player.markAuto("gzduwu_count", [trigger.player]);
        }
      }
    }
  },
  //黄祖
  gzxishe: {
    audio: 2,
    trigger: { global: "phaseZhunbeiBegin" },
    direct: true,
    preHidden: true,
    filter(event2, player2) {
      return event2.player != player2 && event2.player.isIn() && player2.countCards("e") > 0 && player2.canUse("sha", event2.player, false);
    },
    content() {
      "step 0";
      player.chooseCard("e", get.prompt("gzxishe", trigger.player), "\u5C06\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u5F53\u505A" + (player.hp > trigger.player.hp ? "\u4E0D\u53EF\u54CD\u5E94\u7684" : "") + "\u3010\u6740\u3011\u5BF9\u5176\u4F7F\u7528", function(card, player2) {
        return player2.canUse(
          {
            name: "sha",
            cards: [card]
          },
          _status.event.target,
          false
        );
      }).set("target", trigger.player).set("ai", function(card) {
        var evt = _status.event, eff = get.effect(
          evt.target,
          {
            name: "sha",
            cards: [card]
          },
          evt.player,
          evt.player
        );
        if (eff <= 0) {
          return 0;
        }
        var val = get.value(card);
        if (get.attitude(evt.player, evt.target) < -2 && evt.target.hp <= Math.min(2, evt.player.countCards("e"), evt.player.hp - 1)) {
          return 2 / Math.max(1, val);
        }
        return eff - val;
      }).setHiddenSkill(event.name);
      "step 1";
      if (result.bool) {
        var next = player.useCard({ name: "sha" }, result.cards, "gzxishe", trigger.player, false);
        if (player.hp > trigger.player.hp) {
          next.oncard = function() {
            _status.event.directHit.add(trigger.player);
          };
        }
      } else {
        event.finish();
      }
      "step 2";
      if (trigger.player.isDead()) {
        player.mayChangeVice(null, "hidden");
      } else if (lib.skill.gzxishe.filter(trigger, player)) {
        event.goto(0);
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player2, tag, arg) {
        if (_status.event.getParent().name == "gzxishe" && arg.card && arg.card.name == "sha" && arg.target && arg.target == _status.event.target && player2.hp > arg.target.hp) {
          return true;
        }
        return false;
      }
    }
  },
  //公孙渊
  gzhuaiyi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    delay: false,
    filter(event2, player2) {
      return player2.countCards("h") > 0;
    },
    content() {
      "step 0";
      player.showHandcards();
      "step 1";
      if (!player.countCards("h", { color: "red" })) {
        event._result = { control: "\u9ED1\u8272" };
      } else if (!player.countCards("h", { color: "black" })) {
        event._result = { control: "\u7EA2\u8272" };
      } else {
        player.chooseControl("\u7EA2\u8272", "\u9ED1\u8272").set("ai", function() {
          var player2 = _status.event.player, num2 = player2.maxHp - player2.getExpansions("gzhuaiyi").length;
          if (player2.countCards("h", { color: "red" }) <= num2 && player2.countCards("h", { color: "black" }) > num2) {
            return "\u7EA2\u8272";
          }
          return "\u9ED1\u8272";
        });
      }
      "step 2";
      event.control = result.control;
      var cards2;
      if (event.control == "\u7EA2\u8272") {
        cards2 = player.getCards("h", { color: "red" });
      } else {
        cards2 = player.getCards("h", { color: "black" });
      }
      player.discard(cards2);
      event.num = cards2.length;
      "step 3";
      player.chooseTarget("\u8BF7\u9009\u62E9\u81F3\u591A" + get.cnNumber(event.num) + "\u540D\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u83B7\u5F97\u8FD9\u4E9B\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\u3002", [1, event.num], function(card, player2, target2) {
        return target2 != player2 && target2.countCards("he") > 0;
      }).set("ai", function(target2) {
        return -get.attitude(_status.event.player, target2) + 0.5;
      });
      "step 4";
      if (result.bool && result.targets) {
        player.line(result.targets, "green");
        event.targets = result.targets;
        event.targets.sort(lib.sort.seat);
        event.cards = [];
      } else {
        event.finish();
      }
      "step 5";
      if (player.isAlive() && event.targets.length) {
        player.gainPlayerCard(event.targets.shift(), "he", true);
      } else {
        event.finish();
      }
      "step 6";
      if (result.bool && result.cards && result.cards.length) {
        event.cards.addArray(result.cards);
      }
      if (event.targets.length) {
        event.goto(5);
      }
      "step 7";
      var hs = player.getCards("h");
      cards2 = cards2.filter(function(card) {
        return get.type(card) == "equip" && hs.includes(card);
      });
      if (cards2.length) {
        player.addToExpansion(cards2, player, "give").gaintag.add("gzhuaiyi");
      }
    },
    ai: {
      order: 10,
      result: {
        player(player2, target2) {
          var num2 = player2.maxHp - player2.getExpansions("gzhuaiyi").length;
          if (player2.countCards("h", { color: "red" }) <= num2) {
            return 1;
          }
          if (player2.countCards("h", { color: "black" }) <= num2) {
            return 1;
          }
          return 0;
        }
      }
    },
    marktext: "\u5F02",
    intro: { content: "expansion", markcount: "expansion" },
    onremove(player2, skill) {
      var cards2 = player2.getExpansions(skill);
      if (cards2.length) {
        player2.loseToDiscardpile(cards2);
      }
    }
  },
  gzzisui: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    forced: true,
    filter(event2, player2) {
      return !event2.numFixed && player2.getExpansions("gzhuaiyi").length > 0;
    },
    content() {
      trigger.num += player.getExpansions("gzhuaiyi").length;
    },
    group: "gzzisui_die",
    subSkill: {
      die: {
        audio: "gzzisui",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        filter(event2, player2) {
          return player2.getExpansions("gzhuaiyi").length > player2.maxHp;
        },
        content() {
          player.die();
        }
      }
    }
  },
  //潘濬
  gzcongcha: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    filter(event2, player2) {
      return game.hasPlayer(function(current) {
        return current != player2 && current.isUnseen();
      });
    },
    preHidden: "gzcongcha_draw",
    prompt2: "\u9009\u62E9\u4E00\u540D\u6B66\u5C06\u724C\u5747\u6697\u7F6E\u7684\u5176\u4ED6\u89D2\u8272",
    content() {
      "step 0";
      player.chooseTarget(get.prompt2("gzcongcha"), function(card, player2, target3) {
        return target3 != player2 && target3.isUnseen();
      }).set("ai", function(target3) {
        if (get.attitude(_status.event.player, target3) > 0) {
          return Math.random() + Math.sqrt(target3.hp);
        }
        return Math.random() + Math.sqrt(Math.max(1, 4 - target3.hp));
      });
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        player.logSkill("gzcongcha", target2);
        player.storage.gzcongcha2 = target2;
        player.addTempSkill("gzcongcha2", { player: "phaseBegin" });
        target2.addSkill("gzcongcha_ai");
        game.delayx();
      }
    },
    subfrequent: ["draw"],
    group: "gzcongcha_draw",
    subSkill: {
      draw: {
        audio: "gzcongcha",
        trigger: { player: "phaseDrawBegin2" },
        frequent: true,
        filter(event2, player2) {
          return !event2.numFixed && !game.hasPlayer(function(current) {
            return current.isUnseen();
          });
        },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u806A\u5BDF\u3011\u591A\u6478\u4E24\u5F20\u724C\uFF1F",
        content() {
          trigger.num += 2;
        }
      }
    }
  },
  gzcongcha_ai: {
    charlotte: true,
    ai: {
      mingzhi_yes: true,
      mingzhi_no: true,
      skillTagFilter(player2, tag) {
        if (_status.brawl) {
          return false;
        }
        var group = lib.character[player2.name1][1];
        if (tag == "mingzhi_yes") {
          if (group != "ye" && player2.wontYe(group) && game.hasPlayer(function(current) {
            return current.storage.gzcongcha2 == player2 && current.identity == group;
          })) {
            return true;
          }
          return false;
        }
        if (group == "ye" && !player2.wontYe(group)) {
          return true;
        }
        return game.hasPlayer(function(current) {
          return current.storage.gzcongcha2 == player2 && current.identity != group;
        });
      }
    }
  },
  gzcongcha2: {
    trigger: { global: "showCharacterAfter" },
    forced: true,
    charlotte: true,
    onremove: true,
    filter(event2, player2) {
      return event2.player == player2.storage.gzcongcha2;
    },
    logTarget: "player",
    content() {
      "step 0";
      player.removeSkill("gzcongcha2");
      trigger.player.removeSkill("gzcongcha_ai");
      if (player.isFriendOf(trigger.player)) {
        game.asyncDraw([player, trigger.player].sortBySeat(_status.currentPhase), 2);
      } else {
        trigger.player.loseHp();
      }
      "step 1";
      game.delayx();
    },
    mark: "character",
    intro: { content: "\u5DF2\u6307\u5B9A$\u4E3A\u76EE\u6807" }
  },
  //司马昭
  gzzhaoxin: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event2, player2) {
      return player2.countCards("h") > 0;
    },
    check: () => false,
    preHidden: true,
    content() {
      "step 0";
      player.showHandcards();
      "step 1";
      var hs = player.countCards("h");
      if (game.hasPlayer(function(current) {
        return current != player && current.countCards("h") <= hs;
      })) {
        player.chooseTarget(true, "\u8BF7\u9009\u62E9\u8981\u4EA4\u6362\u624B\u724C\u7684\u76EE\u6807\u89D2\u8272", function(card, player2, target3) {
          return target3 != player2 && target3.countCards("h") <= player2.countCards("h");
        });
      } else {
        event.finish();
      }
      "step 2";
      if (result.bool) {
        var target2 = result.targets[0];
        player.line(target2, "green");
        player.swapHandcards(target2);
      }
    }
  },
  gzsuzhi: {
    audio: 2,
    derivation: "gzfankui",
    mod: {
      targetInRange(card, player2, target2) {
        if (player2 == _status.currentPhase && player2.countMark("gzsuzhi_count") < 3 && get.type2(card) == "trick") {
          return true;
        }
      }
    },
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event2, player2) {
      return player2.countMark("gzsuzhi_count") < 3;
    },
    content() {
      player.addTempSkills("gzfankui", { player: "phaseBegin" });
    },
    group: ["gzsuzhi_damage", "gzsuzhi_draw", "gzsuzhi_gain"],
    preHidden: ["gzsuzhi_damage", "gzsuzhi_draw", "gzsuzhi_gain"],
    subSkill: {
      damage: {
        audio: "gzsuzhi",
        trigger: { source: "damageBegin1" },
        forced: true,
        filter(event2, player2) {
          return player2 == _status.currentPhase && player2.countMark("gzsuzhi_count") < 3 && event2.card && (event2.card.name == "sha" || event2.card.name == "juedou") && event2.getParent().type == "card";
        },
        content() {
          trigger.num++;
          player.addTempSkill("gzsuzhi_count");
          player.addMark("gzsuzhi_count", 1, false);
        }
      },
      draw: {
        audio: "gzsuzhi",
        trigger: { player: "useCard" },
        forced: true,
        filter(event2, player2) {
          return player2 == _status.currentPhase && player2.countMark("gzsuzhi_count") < 3 && event2.card.isCard && get.type2(event2.card) == "trick";
        },
        content() {
          player.draw();
          player.addTempSkill("gzsuzhi_count");
          player.addMark("gzsuzhi_count", 1, false);
        }
      },
      gain: {
        audio: "gzsuzhi",
        trigger: { global: "loseAfter" },
        forced: true,
        filter(event2, player2) {
          if (player2 != _status.currentPhase || event2.type != "discard" || player2 == event2.player || player2.countMark("gzsuzhi_count") >= 3) {
            return false;
          }
          return event2.player.countGainableCards(player2, "he") > 0;
        },
        logTarget: "player",
        content() {
          "step 0";
          player.addTempSkill("gzsuzhi_count");
          player.addMark("gzsuzhi_count", 1, false);
          if (trigger.delay == false) {
            game.delay();
          }
          "step 1";
          player.gainPlayerCard(trigger.player, "he", true);
        }
      },
      count: {
        onremove: true
      }
    }
  },
  gzfankui: {
    audio: 2,
    inherit: "fankui"
  },
  //夏侯霸
  gzbaolie: {
    audio: 2,
    mod: {
      targetInRange(card, player2, target2) {
        if (card.name == "sha" && target2.hp >= player2.hp) {
          return true;
        }
      },
      cardUsableTarget(card, player2, target2) {
        if (card.name == "sha" && target2.hp >= player2.hp) {
          return true;
        }
      }
    },
    trigger: { player: "phaseUseBegin" },
    forced: true,
    preHidden: true,
    filter(event2, player2) {
      return game.hasPlayer(function(current) {
        return current.isEnemyOf(player2) && player2.inRangeOf(current);
      });
    },
    logTarget(event2, player2) {
      return game.filterPlayer(function(current) {
        return current.isEnemyOf(player2) && player2.inRangeOf(current);
      });
    },
    check: () => false,
    content() {
      "step 0";
      event.targets = game.filterPlayer(function(current) {
        return current.isEnemyOf(player) && player.inRangeOf(current);
      }).sortBySeat();
      "step 1";
      var target2 = event.targets.shift();
      if (target2.isIn()) {
        event.target = target2;
        target2.chooseToUse(
          function(card, player2, event2) {
            if (get.name(card) != "sha") {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          "\u8C79\u70C8\uFF1A\u5BF9" + get.translation(player) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u6216\u4EE4\u5176\u5F03\u7F6E\u4F60\u7684\u4E00\u5F20\u724C"
        ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target3) {
          if (target3 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.filterTarget.apply(this, arguments);
        }).set("sourcex", player);
      } else if (targets.length) {
        event.redo();
      } else {
        event.finish();
      }
      "step 2";
      if (result.bool == false && target2.countCards("he") > 0) {
        player.discardPlayerCard(target2, "he", true);
      }
      if (targets.length) {
        event.goto(1);
      }
    }
  },
  //许攸
  gzchenglve: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    filter(event2, player2) {
      return event2.targets.length > 1 && event2.player.isIn() && event2.player.isFriendOf(player2);
    },
    logTarget: "player",
    check(event2, player2) {
      return get.attitude(player2, event2.player) > 0;
    },
    preHidden: true,
    content() {
      "step 0";
      trigger.player.draw();
      if (player.hasHistory("damage", function(evt) {
        return evt.card == trigger.card;
      }) && game.hasPlayer(function(current) {
        if (current.hasMark("yinyang_mark") || !current.isFriendOf(player)) {
          return false;
        }
        let names = get.nameList(current).filter((i) => i.indexOf("gz_shibing") !== 0);
        game.getAllGlobalHistory("everything", (evt) => {
          if (evt.name !== "showCharacter" || evt.player !== current) {
            return false;
          }
          names.removeArray(evt.toShow);
        });
        return names.length === 0;
      })) {
        player.chooseTarget("\u662F\u5426\u4EE4\u4E00\u540D\u6B66\u5C06\u724C\u5747\u660E\u7F6E\u8FC7\u7684\u5DF1\u65B9\u89D2\u8272\u83B7\u5F97\u201C\u9634\u9633\u9C7C\u201D\u6807\u8BB0\uFF1F", function(card, player2, current) {
          if (current.hasMark("yinyang_mark") || !current.isFriendOf(player2)) {
            return false;
          }
          let names = get.nameList(current).filter((i) => i.indexOf("gz_shibing") !== 0);
          game.getAllGlobalHistory("everything", (evt) => {
            if (evt.name !== "showCharacter" || evt.player !== current) {
              return false;
            }
            names.removeArray(evt.toShow);
          });
          return names.length === 0;
        }).set("ai", function(target3) {
          return get.attitude(_status.event.player, target3) * Math.sqrt(1 + target3.needsToDiscard());
        });
      } else {
        event.finish();
      }
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        player.line(target2, "green");
        target2.addMark("yinyang_mark", 1, false);
        game.delayx();
      }
    }
  },
  gzshicai: {
    audio: 2,
    trigger: { player: "damageEnd" },
    forced: true,
    preHidden: true,
    filter(event2, player2) {
      return event2.num == 1 || player2.countCards("he") > 0;
    },
    check(event2, player2) {
      return event2.num == 1;
    },
    content() {
      if (trigger.num == 1) {
        player.draw();
      } else {
        player.chooseToDiscard(true, "he", 2);
      }
    }
  },
  gzzhuhai: {
    audio: "zhuhai",
    audioname: ["gz_re_xushu"],
    trigger: { global: "phaseJieshuBegin" },
    direct: true,
    preHidden: true,
    filter(event2, player2) {
      return event2.player.isAlive() && event2.player.getStat("damage") && lib.filter.targetEnabled({ name: "sha" }, player2, event2.player) && (player2.hasSha() || _status.connectMode && player2.countCards("h") > 0);
    },
    content() {
      var next = player.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u8BDB\u5BB3\uFF1A\u662F\u5426\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F"
      ).set("logSkill", "gzzhuhai").set("complexSelect", true).set("filterTarget", function(card, player2, target2) {
        if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("sourcex", trigger.player).setHiddenSkill(event.name);
      player.addTempSkill("gzzhuhai2");
      next.oncard = function(card, player2) {
        try {
          if (trigger.player.getHistory("sourceDamage", function(evt) {
            return evt.player.isFriendOf(player2);
          }).length) {
            player2.addTempSkill("gzzhuhai2");
            card.gzzhuhai_tag = true;
          }
        } catch (e) {
          alert("\u53D1\u751F\u4E86\u4E00\u4E2A\u5BFC\u81F4\u3010\u8BDB\u5BB3\u3011\u65E0\u6CD5\u6B63\u5E38\u89E6\u53D1\u65E0\u89C6\u9632\u5177\u6548\u679C\u7684\u9519\u8BEF\u3002\u8BF7\u5173\u95ED\u5341\u5468\u5E74UI/\u624B\u6740UI\u7B49\u6269\u5C55\u4EE5\u89E3\u51B3");
        }
      };
    },
    ai: {
      unequip_ai: true,
      skillTagFilter(player2, tag, arg) {
        var evt = _status.event.getParent();
        if (evt.name != "gzzhuhai" || !arg || !arg.target) {
          return false;
        }
        if (!arg.target.getHistory("sourceDamage", function(evt2) {
          return evt2.player.isFriendOf(player2);
        }).length) {
          return false;
        }
        return true;
      }
    }
  },
  gzzhuhai2: {
    trigger: { player: "shaMiss" },
    forced: true,
    popup: false,
    filter(event2, player2) {
      return event2.card.gzzhuhai_tag == true && event2.target.countCards("he") > 0;
    },
    content() {
      player.line(trigger.target);
      trigger.target.chooseToDiscard("he", true);
    },
    ai: {
      unequip: true,
      skillTagFilter(player2, tag, arg) {
        if (!arg || !arg.card || !arg.card.gzzhuhai_tag) {
          return false;
        }
      }
    }
  },
  quanjin: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    onChooseToUse(event2) {
      if (!game.online) {
        event2.set(
          "quanjin_list",
          game.filterPlayer((i) => i != event2.player && i.getHistory("damage").length)
        );
      }
    },
    filter(event2, player2) {
      return event2.quanjin_list && event2.quanjin_list.length > 0 && player2.countCards("h") > 0;
    },
    filterCard: true,
    filterTarget(card, player2, target2) {
      return _status.event.quanjin_list.includes(target2);
    },
    discard: false,
    lose: false,
    delay: false,
    check(card) {
      var evt = _status.event;
      if (evt.quanjin_list.filter(function(target2) {
        return get.attitude(evt.player, target2) > 0;
      }).length) {
        return 8 - get.value(card);
      }
      return 6.5 - get.value(card);
    },
    content() {
      "step 0";
      player.give(cards, target);
      "step 1";
      player.chooseJunlingFor(target);
      "step 2";
      event.junling = result.junling;
      event.targets = result.targets;
      var str = get.translation(player);
      target.chooseJunlingControl(player, result.junling, result.targets).set("prompt", "\u529D\u8FDB").set("choiceList", ["\u6267\u884C\u8BE5\u519B\u4EE4\uFF0C\u7136\u540E" + str + "\u6478\u4E00\u5F20\u724C", "\u4E0D\u6267\u884C\u8BE5\u519B\u4EE4\uFF0C\u7136\u540E\u5176\u5C06\u624B\u724C\u6478\u81F3\u4E0E\u5168\u573A\u6700\u591A\u76F8\u540C"]).set("ai", function() {
        var evt = _status.event.getParent(2), player2 = evt.target, source = evt.player, junling = evt.junling, targets2 = evt.targets;
        var num3 = 0;
        game.countPlayer(function(current) {
          var num22 = current.countCards("h");
          if (num22 > num3) {
            num3 = num22;
          }
        });
        num3 = Math.max(0, num3 - source.countCards("h"));
        if (num3 > 1) {
          if (get.attitude(player2, target) > 0) {
            return get.junlingEffect(source, junling, player2, targets2, player2) > num3;
          }
          return get.junlingEffect(source, junling, player2, targets2, player2) > -num3;
        }
        if (get.attitude(player2, target) > 0) {
          return get.junlingEffect(source, junling, player2, targets2, player2) > 0;
        }
        return get.junlingEffect(source, junling, player2, targets2, player2) > 1;
      });
      "step 3";
      if (result.index == 0) {
        target.carryOutJunling(player, event.junling, targets);
        player.draw();
      } else {
        var num2 = 0;
        game.countPlayer(function(current) {
          var num22 = current.countCards("h");
          if (num22 > num2) {
            num2 = num22;
          }
        });
        num2 -= player.countCards("h");
        if (num2 > 0) {
          player.draw(Math.min(num2, 5));
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player(player2, target2) {
          if (get.attitude(player2, target2) > 0) {
            return 3.3;
          }
          var num2 = 0;
          game.countPlayer(function(current) {
            var num22 = current.countCards("h");
            if (player2 == current) {
              num22--;
            }
            if (target2 == current) {
              num22++;
            }
            if (num22 > num2) {
              num2 = num22;
            }
          });
          num2 = Math.max(0, num2 - player2.countCards("h"));
          if (!num2) {
            return 0;
          }
          if (num2 > 1) {
            return 2;
          }
          if (ui.selected.cards.length && get.value(ui.selected.cards[0]) > 5) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  zaoyun: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      var num2 = player2.countCards("h");
      return game.hasPlayer(function(current) {
        if (current.isEnemyOf(player2)) {
          var dist = get.distance(player2, current);
          return dist > 1 && dist <= num2;
        }
      });
    },
    selectCard() {
      var list = [], player2 = _status.event.player;
      if (ui.selected.targets.length) {
        return get.distance(player2, ui.selected.targets[0]) - 1;
      }
      game.countPlayer(function(current) {
        if (current.isEnemyOf(player2)) {
          var dist = get.distance(player2, current);
          if (dist > 1) {
            list.push(dist - 1);
          }
        }
      });
      list.sort();
      return [list[0], list[list.length - 1]];
    },
    filterCard: true,
    filterTarget(card, player2, target2) {
      return target2.isEnemyOf(player2) && get.distance(player2, target2) == ui.selected.cards.length + 1;
    },
    check(card) {
      var player2 = _status.event.player;
      if (ui.selected.cards.length && game.hasPlayer(function(current) {
        return current.isEnemyOf(player2) && get.distance(player2, current) == ui.selected.cards.length + 1 && get.damageEffect(current, player2, player2) > 0;
      })) {
        return 0;
      }
      return 7 - ui.selected.cards.length * 2 - get.value(card);
    },
    content() {
      target.damage("nocard");
      if (!player.storage.zaoyun2) {
        player.storage.zaoyun2 = [];
      }
      player.storage.zaoyun2.push(target);
      player.addTempSkill("zaoyun2");
    },
    ai: {
      order: 5,
      result: {
        target(player2, target2) {
          return get.damageEffect(target2, player2, target2);
        }
      }
    }
  },
  zaoyun2: {
    onremove: true,
    charlotte: true,
    mod: {
      globalFrom(player2, target2) {
        if (player2.getStorage("zaoyun2").includes(target2)) {
          return -Infinity;
        }
      }
    }
  },
  gzzhidao: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    forced: true,
    preHidden: true,
    content() {
      "step 0";
      player.chooseTarget("\u8BF7\u9009\u62E9\u3010\u96C9\u76D7\u3011\u7684\u76EE\u6807", "\u672C\u56DE\u5408\u5185\u53EA\u80FD\u5BF9\u81EA\u5DF1\u548C\u8BE5\u89D2\u8272\u4F7F\u7528\u724C\uFF0C\u4E14\u7B2C\u4E00\u6B21\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\u65F6\u6478\u4E00\u5F20\u724C", lib.filter.notMe, true).set("ai", function(target3) {
        var player2 = _status.event.player;
        return (1 - get.sgn(get.attitude(player2, target3))) * Math.max(1, get.distance(player2, target3));
      });
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        player.line(target2, "green");
        game.log(player, "\u9009\u62E9\u4E86", target2);
        player.storage.gzzhidao2 = target2;
        player.addTempSkill("gzzhidao2");
      }
    }
  },
  gzzhidao2: {
    mod: {
      playerEnabled(card, player2, target2) {
        if (target2 != player2 && target2 != player2.storage.gzzhidao2) {
          return false;
        }
      },
      globalFrom(from, to) {
        if (to == from.storage.gzzhidao2) {
          return -Infinity;
        }
      }
    },
    audio: "gzzhidao",
    trigger: { source: "damageSource" },
    forced: true,
    charlotte: true,
    filter(event2, player2) {
      return event2.player == player2.storage.gzzhidao2 && player2.getHistory("sourceDamage", function(evt) {
        return evt.player == event2.player;
      }).indexOf(event2) == 0 && event2.player.countGainableCards(player2, "hej") > 0;
    },
    logTarget: "player",
    content() {
      player.gainPlayerCard(trigger.player, "hej", true);
    }
  },
  gzyjili: {
    audio: 2,
    forced: true,
    preHidden: ["gzyjili_remove"],
    trigger: { target: "useCardToTargeted" },
    filter(event2, player2) {
      if (get.color(event2.card) != "red" || event2.targets.length != 1) {
        return false;
      }
      var type = get.type(event2.card);
      return type == "basic" || type == "trick";
    },
    check() {
      return false;
    },
    content() {
      player.addTempSkill("gzyjili2");
      var evt = trigger.getParent();
      if (!evt.gzyjili) {
        evt.gzyjili = [];
      }
      evt.gzyjili.add(player);
    },
    group: "gzyjili_remove",
    subSkill: {
      remove: {
        audio: "gzyjili",
        trigger: { player: "damageBegin2" },
        forced: true,
        filter(event2, player2) {
          var evt = false;
          for (var i of lib.phaseName) {
            evt = event2.getParent(i);
            if (evt && evt.player) {
              break;
            }
          }
          return evt && evt.player && player2.getHistory("damage", function(evtx) {
            return evtx.getParent(evt.name) == evt;
          }).length == 1;
        },
        content() {
          trigger.cancel();
          player.removeCharacter(get.character(player.name1, 3).includes("gzyjili") ? 0 : 1);
        }
      }
    }
  },
  gzyjili2: {
    trigger: { global: "useCardAfter" },
    charlotte: true,
    popup: false,
    forced: true,
    filter(event2, player2) {
      return event2.gzyjili && event2.gzyjili.includes(player2) && !event2.addedTarget && event2.player && event2.player.isAlive() && event2.player.canUse(
        {
          name: event2.card.name,
          nature: event2.card.nature,
          isCard: true
        },
        player2
      );
    },
    content() {
      trigger.player.useCard(
        {
          name: trigger.card.name,
          nature: trigger.card.nature,
          isCard: true
        },
        player,
        false
      );
    }
  },
  donggui: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      return game.hasPlayer(function(current) {
        return lib.skill.donggui.filterTarget(null, player2, current);
      });
    },
    filterTarget(card, player2, target2) {
      return target2 != player2 && !target2.isUnseen(2) && player2.canUse("diaohulishan", target2);
    },
    content() {
      "step 0";
      player.chooseButton(["\u6697\u7F6E" + get.translation(target) + "\u7684\u4E00\u5F20\u6B66\u5C06\u724C", [[target.name1, target.name2], "character"]], true).set("filterButton", function(button) {
        return !get.is.jun(button.link);
      });
      "step 1";
      var target1 = target.getNext();
      var target2 = target.getPrevious();
      if (target1 == target2 || target.inline(target1) || target.inline(target2) || target1.inline(target2)) {
        event.finish();
      } else {
        event.target1 = target1;
        event.target2 = target2;
      }
      target.hideCharacter(result.links[0] == target.name1 ? 0 : 1);
      target.addTempSkill("donggui2");
      player.useCard({ name: "diaohulishan", isCard: true }, target);
      "step 2";
      if (event.target1.inline(event.target2)) {
        player.draw(
          game.countPlayer(function(current) {
            return current.inline(event.target1);
          })
        );
      }
    },
    ai: {
      order: 2,
      result: {
        player(player2, target2) {
          var target1 = target2.getNext();
          var target22 = target2.getPrevious();
          if (target1 == target22 || target2.inline(target1) || target2.inline(target22) || target1.inline(target22) || !target1.isFriendOf(target22)) {
            return 0;
          }
          var num2 = game.countPlayer(function(current) {
            return current != target1 && current != target22 && (current.inline(target1) || current.inline(target22));
          });
          return 2 + num2;
        }
      }
    }
  },
  donggui2: { ai: { nomingzhi: true } },
  fengyang: {
    audio: 2,
    zhenfa: "inline",
    trigger: { player: "phaseJieshuBegin" },
    filter(event2, player2) {
      var bool = player2.hasSkill("fengyang");
      return game.hasPlayer(function(current) {
        return current != player2 && current.inline(player2);
      }) && game.hasPlayer(function(current) {
        return (current == player2 || bool) && current.inline(player2) && current.countCards("e") > 0;
      });
    },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      event.list = game.filterPlayer(function(current) {
        return current.inline(player);
      }).sortBySeat();
      "step 1";
      var target2 = event.list.shift();
      if ((target2 == player || player.hasSkill("fengyang")) && target2.countCards("e")) {
        event.target = target2;
        var next = target2.chooseToDiscard("e", get.prompt("fengyang"), "\u5F03\u7F6E\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u5E76\u6478\u4E24\u5F20\u724C").set("ai", function(card) {
          return 5.5 - get.value(card);
        });
        next.logSkill = "fengyang";
        if (player == target2) {
          next.setHiddenSkill("fengyang");
        }
      } else {
        event.goto(3);
      }
      "step 2";
      if (result.bool) {
        target2.draw(2);
      }
      "step 3";
      if (event.list.length) {
        event.goto(1);
      }
    }
  },
  fengyang_old: {
    audio: "fengyang",
    zhenfa: "inline",
    global: "fengyang_old_nogain",
    subSkill: {
      nogain: {
        mod: {
          canBeDiscarded(card, player2, target2) {
            if (get.position(card) == "e" && player2.identity != target2.identity && game.hasPlayer(function(current) {
              return current.hasSkill("fengyang_old") && (current == target2 || target2.inline(current));
            })) {
              return false;
            }
          },
          canBeGained(card, player2, target2) {
            if (get.position(card) == "e" && player2.identity != target2.identity && game.hasPlayer(function(current) {
              return current.hasSkill("fengyang_old") && (current == target2 || target2.inline(current));
            })) {
              return false;
            }
          }
        }
      }
    }
  },
  gzrekuangcai: {
    audio: "gzkuangcai",
    forced: true,
    preHidden: true,
    trigger: { player: "phaseDiscardBegin" },
    filter(event2, player2) {
      return !player2.getHistory("useCard").length || !player2.getHistory("sourceDamage").length;
    },
    check(event2, player2) {
      return !player2.getHistory("useCard").length;
    },
    content() {
      lib.skill.rekuangcai.change(player, player.getHistory("useCard").length ? -1 : 1);
    },
    mod: {
      targetInRange(card, player2) {
        if (player2 == _status.currentPhase) {
          return true;
        }
      },
      cardUsable(card, player2) {
        if (player2 == _status.currentPhase) {
          return Infinity;
        }
      }
    }
  },
  gzkuangcai: {
    audio: 2,
    trigger: { player: "useCard1" },
    forced: true,
    firstDo: true,
    noHidden: true,
    preHidden: ["gzkuangcai_discard"],
    filter(event2, player2) {
      return player2 == _status.currentPhase && get.type(event2.card) == "trick";
    },
    content() {
      trigger.nowuxie = true;
    },
    mod: {
      targetInRange(card, player2) {
        if (player2 == _status.currentPhase) {
          return true;
        }
      },
      cardUsable(card, player2) {
        if (player2 == _status.currentPhase) {
          return Infinity;
        }
      }
    },
    ai: {
      unequip: true,
      skillTagFilter(player2) {
        return player2 == _status.currentPhase;
      }
    },
    group: "gzkuangcai_discard",
    subSkill: {
      discard: {
        audio: "gzkuangcai",
        trigger: { player: "phaseDiscardBegin" },
        forced: true,
        filter(event2, player2) {
          var use = player2.getHistory("useCard").length;
          var damage = player2.getStat("damage") || 0;
          if (use && !damage) {
            return true;
          }
          if (damage >= use) {
            return true;
          }
          return false;
        },
        check(event2, player2) {
          var use = player2.getHistory("useCard").length;
          var damage = player2.getStat("damage") || 0;
          if (use && !damage) {
            return false;
          }
          return true;
        },
        content() {
          var use = player.getHistory("useCard").length;
          var damage = player.getStat("damage") || 0;
          if (use && !damage) {
            player.addTempSkill("gzkuangcai_less");
          } else {
            player.drawTo(player.maxHp);
            player.addTempSkill("gzkuangcai_more");
          }
        }
      },
      more: {
        mod: {
          maxHandcard(player2, num2) {
            return num2 + 2;
          }
        },
        charlotte: true
      },
      less: {
        mod: {
          maxHandcard(player2, num2) {
            return num2 - 2;
          }
        },
        charlotte: true
      }
    }
  },
  gzshejian: {
    audio: 2,
    preHidden: true,
    trigger: { target: "useCardToTargeted" },
    filter(event2, player2) {
      if (player2 == event2.player || event2.targets.length != 1 || !event2.player.isIn()) {
        return false;
      }
      if (!event2.player.countCards("he") && _status.event.dying) {
        return false;
      }
      var hs = player2.getCards("h");
      if (hs.length == 0) {
        return false;
      }
      return hs.every((i) => lib.filter.cardDiscardable(i, player2, "gzshejian"));
    },
    check(event2, player2) {
      var target2 = event2.player;
      if (get.damageEffect(target2, player2, player2) <= 0) {
        return false;
      }
      if (target2.hp <= (player2.hasSkill("gzcongjian") ? 2 : 1) && !target2.getEquip("huxinjing") && !game.hasPlayer(function(current) {
        return current != target2 && !current.isFriendOf(player2);
      })) {
        return true;
      }
      if (player2.hasSkill("lirang") && player2.hasFriend()) {
        return true;
      }
      if ((event2.card.name == "guohe" || event2.card.name == "shunshou" || event2.card.name == "zhujinqiyuan") && player2.countCards("h") == 1) {
        return true;
      }
      if (player2.countCards("h") < 3 && !player2.countCards("h", function(card) {
        return get.value(card, player2) > 5;
      })) {
        return true;
      }
      if (player2.hp <= event2.getParent().baseDamage) {
        if (get.tag(event2.card, "respondSha")) {
          if (player2.countCards("h", { name: "sha" }) == 0) {
            return true;
          }
        } else if (get.tag(event2.card, "respondShan")) {
          if (player2.countCards("h", { name: "shan" }) == 0) {
            return true;
          }
        } else if (get.tag(event2.card, "damage")) {
          if (event2.card.name == "shuiyanqijunx") {
            return player2.countCards("e") == 0;
          }
          return true;
        }
      }
      return false;
    },
    logTarget: "player",
    async content(event2, trigger2, player2) {
      const hs = player2.getCards("h"), target2 = trigger2.player;
      const { cards: cards2 } = await player2.modedDiscard(hs).forResult();
      if (!(target2 == null ? void 0 : target2.isIn())) {
        return;
      }
      let choiceList = [`\u5F03\u7F6E${get.translation(target2)}${get.cnNumber(cards2.length)}\u5F20\u724C`, `\u5BF9${get.translation(target2)}\u9020\u62101\u70B9\u4F24\u5BB3`], choice = [0, 1];
      if (_status.event.dying) {
        choice.remove(1);
      }
      if (!(cards2 == null ? void 0 : cards2.length) || target2.countCards("he") < cards2.length) {
        choice.remove(0);
      }
      if (!choice.length) {
        return;
      }
      const result2 = choice.length > 1 ? await player2.chooseControl().set("choiceList", choiceList).set("ai", () => 1).forResult() : {
        index: choice[0]
      };
      if (result2.index == 0) {
        await player2.discardPlayerCard(target2, cards2.length, true, "he");
      } else {
        await target2.damage();
      }
    }
  },
  gzpozhen: {
    audio: 2,
    trigger: { global: "phaseBegin" },
    limited: true,
    preHidden: true,
    filter(event2, player2) {
      return player2 != event2.player;
    },
    logTarget: "player",
    skillAnimation: true,
    animationColor: "orange",
    check(event2, player2) {
      var target2 = event2.player;
      if (get.attitude(player2, target2) >= -3) {
        return false;
      }
      if (event2.player.hasJudge("lebu") && !game.hasPlayer(function(current) {
        return get.attitude(current, target2) > 0 && current.hasWuxie();
      })) {
        return false;
      }
      var num2 = Math.min(
        target2.getCardUsable("sha"),
        target2.countCards("h", function(card) {
          return get.name(card, target2) == "sha" && target2.hasValueTarget(card);
        })
      ) + target2.countCards("h", function(card) {
        return get.name(card, target2) != "sha" && target2.hasValueTarget(card);
      });
      return num2 >= Math.max(2, target2.hp);
    },
    content() {
      "step 0";
      player.awakenSkill("gzpozhen");
      var target2 = trigger.player;
      target2.addTempSkill("gzpozhen2");
      var list = game.filterPlayer(function(current) {
        return current != target2 && (current.inline(target2) || current == target2.getNext().getNext() && current.siege(target2.getNext()) || current == target2.getPrevious().getPrevious() && current.siege(target2.getPrevious()));
      });
      if (list.length) {
        list.add(target2);
        list.sortBySeat(target2);
        event.targets = list;
      } else {
        event.finish();
      }
      "step 1";
      var target2 = targets.shift();
      if (target2.countDiscardableCards(player, "he") > 0) {
        player.discardPlayerCard(target2, "he", true).boolline = true;
      }
      if (targets.length) {
        event.redo();
      }
    }
  },
  gzpozhen2: {
    mod: {
      cardEnabled2(card) {
        if (get.position(card) == "h") {
          return false;
        }
      },
      cardRecastable(card) {
        if (get.position(card) == "h") {
          return false;
        }
      }
    }
  },
  gzjiancai: {
    audio: 2,
    viceSkill: true,
    trigger: { global: "damageBegin4" },
    preHidden: true,
    init(player2, skill) {
      if (player2.checkViceSkill(skill) && !player2.viceChanged) {
        player2.removeMaxHp();
      }
    },
    filter(event2, player2) {
      return event2.player.isFriendOf(player2) && event2.num >= event2.player.hp;
    },
    check(event2, player2) {
      if (get.attitude(player2, event2.player) < 3) {
        return false;
      }
      if (event2.num >= 1 || player2.storage.gzpozhen) {
        return true;
      }
      if (player2.countCards("h", function(card) {
        var mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
        if (mod2 != "unchanged") {
          return mod2;
        }
        var mod = game.checkMod(card, player2, event2.player, "unchanged", "cardSavable", player2);
        if (mod != "unchanged") {
          return mod;
        }
        var savable = get.info(card).savable;
        if (typeof savable == "function") {
          savable = savable(card, player2, event2.player);
        }
        return savable;
      }) >= 1 + event2.num - event2.player.hp) {
        return false;
      }
      return true;
    },
    logTarget: "player",
    skillAnimation: true,
    animationColor: "orange",
    content() {
      trigger.cancel();
      player.changeVice();
    },
    group: "gzjiancai_add",
    subSkill: {
      add: {
        trigger: { global: "changeViceBegin" },
        logTarget: "player",
        forced: true,
        locked: false,
        prompt(event2, player2) {
          return get.translation(event2.player) + "\u5373\u5C06\u53D8\u66F4\u526F\u5C06\uFF0C\u662F\u5426\u53D1\u52A8\u3010\u8350\u624D\u3011\uFF0C\u4EE4\u5176\u6B64\u6B21\u53D8\u66F4\u526F\u5C06\u65F6\u589E\u52A0\u4E24\u5F20\u53EF\u9009\u6B66\u5C06\u724C\uFF1F";
        },
        filter(event2, player2) {
          return event2.player.isFriendOf(player2);
        },
        content() {
          trigger.num += 2;
        }
      }
    }
  },
  gzxingzhao: {
    audio: 2,
    getNum() {
      var list = [], players = game.filterPlayer();
      for (var target2 of players) {
        if (target2.isUnseen() || target2.isHealthy()) {
          continue;
        }
        var add = true;
        for (var i of list) {
          if (i.isFriendOf(target2)) {
            add = false;
            break;
          }
        }
        if (add) {
          list.add(target2);
        }
      }
      return list.length;
    },
    mod: {
      maxHandcard(player2, num2) {
        return num2 + (lib.skill.gzxingzhao.getNum() > 2 ? 4 : 0);
      }
    },
    group: ["gzxingzhao_xunxun", "gzxingzhao_use", "gzxingzhao_lose"],
    preHidden: ["gzxingzhao_xunxun", "gzxingzhao_use", "gzxingzhao_lose"],
    subfrequent: ["use"],
    subSkill: {
      xunxun: {
        audio: 2,
        name: "\u6042\u6042",
        description: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u5176\u4E2D\u7684\u4E24\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u5E76\u5C06\u5176\u4F59\u7684\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u5E95\u3002",
        trigger: { player: "phaseDrawBegin1" },
        filter(event2, player2) {
          return lib.skill.gzxingzhao.getNum() > 0;
        },
        content() {
          "step 0";
          var cards2 = get.cards(4);
          game.cardsGotoOrdering(cards2);
          var next = player.chooseToMove("\u6042\u6042\uFF1A\u5C06\u4E24\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876", true);
          next.set("list", [["\u724C\u5806\u9876", cards2], ["\u724C\u5806\u5E95"]]);
          next.set("filterMove", function(from, to, moved) {
            if (to == 1 && moved[1].length >= 2) {
              return false;
            }
            return true;
          });
          next.set("filterOk", function(moved) {
            return moved[1].length == 2;
          });
          next.set("processAI", function(list) {
            var cards3 = list[0][1].slice(0).sort(function(a, b) {
              return get.value(b) - get.value(a);
            });
            return [cards3, cards3.splice(2)];
          });
          "step 1";
          var top = result.moved[0];
          var bottom = result.moved[1];
          top.reverse();
          game.cardsGotoPile(top.concat(bottom), ["top_cards", top], (event2, card) => {
            if (event2.top_cards.includes(card)) {
              return ui.cardPile.firstChild;
            }
            return null;
          });
          game.updateRoundNumber();
          game.delayx();
        }
      },
      use: {
        audio: "gzxingzhao",
        trigger: {
          player: ["useCard", "damageEnd"]
        },
        forced: true,
        filter(event2, player2) {
          return (event2.name == "damage" || get.type(event2.card) == "equip") && lib.skill.gzxingzhao.getNum() > 1 && !player2.isMaxHandcard();
        },
        frequent: true,
        content() {
          player.draw();
        }
      },
      draw: {
        audio: "gzxingzhao",
        trigger: { player: "damageEnd" },
        forced: true,
        filter(event2, player2) {
          return lib.skill.gzxingzhao.getNum() > 1 && event2.source && event2.source.isAlive() && event2.source.countCards("h") != player2.countCards("h");
        },
        logTarget(event2, player2) {
          var target2 = event2.source;
          return target2.countCards("h") > player2.countCards("h") ? player2 : target2;
        },
        check(event2, player2) {
          return get.attitude(player2, lib.skill.gzxingzhao_draw.logTarget(event2, player2)) > 0;
        },
        content() {
          lib.skill.gzxingzhao_draw.logTarget(trigger, player).draw();
        }
      },
      skip: {
        audio: "gzxingzhao",
        trigger: { player: "phaseDiscardBefore" },
        forced: true,
        filter() {
          return lib.skill.gzxingzhao.getNum() > 2;
        },
        content() {
          trigger.cancel();
          game.log(player, "\u8DF3\u8FC7\u4E86", "#y\u5F03\u724C\u9636\u6BB5");
        }
      },
      lose: {
        audio: "gzxingzhao",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event2, player2) {
          var evt = event2.getl(player2);
          return evt && evt.player == player2 && evt.es && evt.es.length > 0 && lib.skill.gzxingzhao.getNum() > 3;
        },
        forced: true,
        content() {
          player.draw();
        }
      }
    },
    ai: {
      threaten: 3,
      effect: {
        target_use(card, player2, target2, current) {
          if (lib.skill.gzxingzhao.getNum() > 3 && get.type(card) == "equip" && !get.cardtag(card, "gifts")) {
            return [1, 2];
          }
        }
      },
      reverseEquip: true,
      skillTagFilter() {
        return lib.skill.gzxingzhao.getNum() > 3;
      }
    }
  },
  gzwenji: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    direct: true,
    filter(event2, player2) {
      return game.hasPlayer(function(current) {
        return current != player2 && current.countCards("he");
      });
    },
    preHidden: true,
    content() {
      "step 0";
      player.chooseTarget(get.prompt2("gzwenji"), function(card, player2, target3) {
        return target3 != player2 && target3.countCards("he") > 0;
      }).set("ai", function(target3) {
        var att = get.attitude(_status.event.player, target3);
        if (target3.identity == "unknown" && att <= 0) {
          return 20;
        }
        if (att > 0) {
          return Math.sqrt(att) / 10;
        }
        return 5 - att;
      });
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        event.target = target2;
        player.logSkill("gzwenji", target2);
        target2.chooseCard("he", true, "\u95EE\u8BA1\uFF1A\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9" + get.translation(player));
      } else {
        event.finish();
      }
      "step 2";
      if (result.bool) {
        event.card = result.cards[0];
        target2.give(result.cards, player).gaintag.add("gzwenji");
      }
      "step 3";
      if (target2.identity == "unknown" || target2.isFriendOf(player)) {
        player.addTempSkill("gzwenji_respond");
        event.finish();
      } else if (target2.isIn() && player.countCards("he", function(card) {
        return !card.hasGaintag("gzwenji");
      })) {
        player.chooseCard("he", "\u4EA4\u7ED9" + get.translation(target2) + "\u4E00\u5F20\u5176\u4ED6\u724C\uFF0C\u6216\u4EE4\u5176\u6478\u4E00\u5F20\u724C", function(card) {
          return !card.hasGaintag("gzwenji");
        }).set("ai", function(card) {
          return 5 - get.value(card);
        });
      } else {
        event.finish();
      }
      "step 4";
      if (result.bool) {
        player.give(result.cards, target2);
        player.removeGaintag("gzwenji");
      } else {
        target2.draw();
      }
    },
    subSkill: {
      respond: {
        onremove(player2) {
          player2.removeGaintag("gzwenji");
        },
        mod: {
          targetInRange(card, player2, target2) {
            if (!card.cards) {
              return;
            }
            for (var i of card.cards) {
              if (i.hasGaintag("gzwenji")) {
                return true;
              }
            }
          },
          cardUsable(card, player2, target2) {
            if (!card.cards) {
              return;
            }
            for (var i of card.cards) {
              if (i.hasGaintag("gzwenji")) {
                return Infinity;
              }
            }
          }
        },
        trigger: { player: "useCard" },
        forced: true,
        charlotte: true,
        audio: "gzwenji",
        filter(event2, player2) {
          return player2.getHistory("lose", function(evt) {
            if ((evt.relatedEvent || evt.getParent()) != event2) {
              return false;
            }
            for (var i in evt.gaintag_map) {
              if (evt.gaintag_map[i].includes("gzwenji")) {
                return true;
              }
            }
            return false;
          }).length > 0;
        },
        content() {
          trigger.directHit.addArray(
            game.filterPlayer(function(current) {
              return current != player;
            })
          );
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            var stat = player.getStat();
            if (stat && stat.card && stat.card[trigger.card.name]) {
              stat.card[trigger.card.name]--;
            }
          }
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player2, tag, arg) {
            return arg.card && arg.card.cards && arg.card.cards.filter((card) => card.hasGaintag("gzwenji")).length > 0;
          }
        }
      }
    }
  },
  gztunjiang: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    preHidden: true,
    filter(event2, player2) {
      if (!player2.getHistory("useCard", function(evt) {
        return evt.isPhaseUsing();
      }).length) {
        return false;
      }
      return player2.getHistory("useCard", function(evt) {
        if (evt.targets && evt.targets.length && evt.isPhaseUsing()) {
          var targets2 = evt.targets.slice(0);
          while (targets2.includes(player2)) {
            targets2.remove(player2);
          }
          return targets2.length > 0;
        }
        return false;
      }).length == 0;
    },
    content() {
      player.draw(game.countGroup());
    }
  },
  gzbushi: {
    audio: 2,
    trigger: { player: "damageEnd" },
    frequent: true,
    preHidden: true,
    content() {
      "step 0";
      event.count = trigger.num;
      "step 1";
      event.count--;
      player.draw();
      "step 2";
      if (event.count > 0) {
        player.chooseBool(get.prompt2("gzbushi")).set("frequentSkill", "gzbushi");
      } else {
        event.finish();
      }
      "step 3";
      if (result.bool) {
        event.goto(1);
      }
    },
    group: "gzbushi_draw",
    subSkill: {
      draw: {
        trigger: { source: "damageSource" },
        direct: true,
        noHidden: true,
        filter(event2, player2) {
          return event2.player.isEnemyOf(player2) && event2.player.isIn();
        },
        content() {
          "step 0";
          trigger.player.chooseBool("\u662F\u5426\u5BF9" + get.translation(player) + "\u53D1\u52A8\u3010\u5E03\u65BD\u3011\uFF1F", "\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u6478\u4E00\u5F20\u724C");
          "step 1";
          if (result.bool) {
            player.logSkill("gzbushi", trigger.player);
            game.asyncDraw([trigger.player, player]);
          } else {
            event.finish();
          }
          "step 2";
          game.delayx();
        }
      }
    }
  },
  gzbushi_old: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    forced: true,
    filter(event2, player2, name) {
      if (name == "damageSource" && player2 == event2.player) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return current.isFriendOf(event2.player);
      });
    },
    check(event2, player2) {
      return player2.isFriendOf(event2.player);
    },
    content() {
      "step 0";
      event.count = trigger.num;
      if (event.triggername == "damageSource") {
        event.count = 1;
      }
      "step 1";
      event.count--;
      var target2 = trigger.player;
      var list = game.filterPlayer(function(current) {
        return current.isFriendOf(target2);
      });
      if (list.length) {
        if (list.length == 1) {
          event._result = { bool: true, targets: list };
        } else {
          player.chooseTarget("\u5E03\u65BD\uFF1A\u4EE4\u4E00\u540D\u4E0E" + (player == target2 ? "\u4F60" : get.translation(target2)) + "\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C", true, function(card, player2, target3) {
            return target3.isFriendOf(_status.event.target);
          }).set("target", target2);
        }
      } else {
        event.finish();
      }
      "step 2";
      if (result.bool) {
        var target2 = result.targets[0];
        player.line(target2, "green");
        target2.draw();
        if (event.count) {
          event.goto(1);
        }
      }
    }
  },
  gzmidao: {
    audio: 2,
    trigger: { global: "useCardToPlayered" },
    direct: true,
    //noHidden:true,
    filter(event2, player2) {
      var target2 = event2.player;
      return event2.isFirstTarget && target2.isFriendOf(player2) && target2.isPhaseUsing() && (target2 == player2 || player2.hasSkill("gzmidao")) && ["basic", "trick"].includes(get.type(event2.card)) && get.tag(event2.card, "damage") > 0 && event2.cards && event2.cards.length && !target2.hasSkill("gzmidao2");
    },
    preHidden: true,
    content() {
      "step 0";
      var next = trigger.player.chooseBool("\u662F\u5426\u5BF9" + get.translation(player) + "\u53D1\u52A8\u3010\u7C73\u9053\u3011\uFF1F", "\u4EE4\u8BE5\u89D2\u8272\u4FEE\u6539" + get.translation(trigger.card) + "\u7684\u82B1\u8272\u548C\u4F24\u5BB3\u5C5E\u6027");
      next.set("ai", () => false);
      if (player == next.player) {
        next.setHiddenSkill(event.name);
      }
      "step 1";
      if (result.bool) {
        player.logSkill("gzmidao");
        trigger.player.addTempSkill("gzmidao2");
        if (player != trigger.player) {
          trigger.player.line(player, "green");
        }
      } else {
        event.finish();
      }
      "step 2";
      if (player.isUnderControl()) {
        game.swapPlayerAuto(player);
      }
      var switchToAuto = function() {
        _status.imchoosing = false;
        var listn = ["\u666E\u901A"].concat(lib.inpile_nature);
        event._result = {
          bool: true,
          suit: lib.suit.randomGet(),
          nature: listn.randomGet()
        };
        if (event.dialog) {
          event.dialog.close();
        }
        if (event.control) {
          event.control.close();
        }
      };
      var chooseButton = function(player2, card) {
        var event2 = _status.event;
        player2 = player2 || event2.player;
        if (!event2._result) {
          event2._result = {};
        }
        var dialog = ui.create.dialog("\u7C73\u9053\uFF1A\u8BF7\u4FEE\u6539" + card + "\u7684\u82B1\u8272\u548C\u5C5E\u6027", "forcebutton", "hidden");
        event2.dialog = dialog;
        dialog.addText("\u82B1\u8272");
        var table = document.createElement("div");
        table.classList.add("add-setting");
        table.style.margin = "0";
        table.style.width = "100%";
        table.style.position = "relative";
        var listi = ["spade", "heart", "club", "diamond"];
        for (var i = 0; i < listi.length; i++) {
          var td = ui.create.div(".shadowed.reduce_radius.pointerdiv.tdnode");
          td.link = listi[i];
          table.appendChild(td);
          td.innerHTML = "<span>" + get.translation(listi[i]) + "</span>";
          td.addEventListener(lib.config.touchscreen ? "touchend" : "click", function() {
            if (_status.dragged) {
              return;
            }
            if (_status.justdragged) {
              return;
            }
            _status.tempNoButton = true;
            setTimeout(function() {
              _status.tempNoButton = false;
            }, 500);
            var link = this.link;
            var current = this.parentNode.querySelector(".bluebg");
            if (current) {
              current.classList.remove("bluebg");
            }
            this.classList.add("bluebg");
            event2._result.suit = link;
          });
        }
        dialog.content.appendChild(table);
        dialog.addText("\u5C5E\u6027");
        var table2 = document.createElement("div");
        table2.classList.add("add-setting");
        table2.style.margin = "0";
        table2.style.width = "100%";
        table2.style.position = "relative";
        var listn = ["\u666E\u901A"].concat(lib.inpile_nature);
        for (var i = 0; i < listn.length; i++) {
          var td = ui.create.div(".shadowed.reduce_radius.pointerdiv.tdnode");
          var nature = listn[i];
          td.link = nature;
          table2.appendChild(td);
          td.innerHTML = "<span>" + get.translation(nature) + "</span>";
          td.addEventListener(lib.config.touchscreen ? "touchend" : "click", function() {
            if (_status.dragged) {
              return;
            }
            if (_status.justdragged) {
              return;
            }
            _status.tempNoButton = true;
            setTimeout(function() {
              _status.tempNoButton = false;
            }, 500);
            var link = this.link;
            var current = this.parentNode.querySelector(".bluebg");
            if (current) {
              current.classList.remove("bluebg");
            }
            this.classList.add("bluebg");
            event2._result.nature = link;
          });
        }
        dialog.content.appendChild(table2);
        dialog.add("\u3000\u3000");
        event2.dialog.open();
        event2.switchToAuto = function() {
          event2._result = {
            bool: true,
            nature: listn.randomGet(),
            suit: listi.randomGet()
          };
          event2.dialog.close();
          event2.control.close();
          game.resume();
          _status.imchoosing = false;
        };
        event2.control = ui.create.control("ok", "cancel2", function(link) {
          var result2 = event2._result;
          if (link == "cancel2") {
            result2.bool = false;
          } else {
            if (!result2.nature || !result2.suit) {
              return;
            }
            result2.bool = true;
          }
          event2.dialog.close();
          event2.control.close();
          game.resume();
          _status.imchoosing = false;
        });
        for (var i = 0; i < event2.dialog.buttons.length; i++) {
          event2.dialog.buttons[i].classList.add("selectable");
        }
        game.pause();
        game.countChoose();
      };
      if (event.isMine()) {
        chooseButton(player, get.translation(trigger.card));
      } else if (event.isOnline()) {
        event.player.send(chooseButton, event.player, get.translation(trigger.card));
        event.player.wait();
        game.pause();
      } else {
        switchToAuto();
      }
      "step 3";
      var map = event.result || result;
      if (map.bool) {
        game.log(player, "\u5C06", trigger.card, "\u7684\u82B1\u8272\u5C5E\u6027\u4FEE\u6539\u4E3A\u4E86", "#g" + get.translation(map.suit + 2), "#y" + get.translation(map.nature));
        trigger.card.suit = map.suit;
        if (map.nature == "\u666E\u901A") {
          delete trigger.card.nature;
        } else {
          trigger.card.nature = map.nature;
        }
        trigger.player.storage.gzmidao2 = [trigger.card, map.nature];
        player.popup(get.translation(map.suit + 2) + get.translation(map.nature), "thunder");
      }
    }
  },
  gzmidao2: {
    charlotte: true,
    trigger: { global: "damageBefore" },
    forced: true,
    firstDo: true,
    popup: false,
    onremove: true,
    filter(event2, player2) {
      return player2.storage.gzmidao2 && event2.card == player2.storage.gzmidao2[0];
    },
    content() {
      var nature = player.storage.gzmidao2[1];
      if (nature == "\u666E\u901A") {
        delete trigger.nature;
      } else {
        trigger.nature = nature;
      }
    }
  },
  gzbiluan: {
    audio: 2,
    mod: {
      globalTo(from, to, distance) {
        return distance + to.countCards("e");
      }
    }
  },
  gzrelixia: {
    audio: "gzlixia",
    trigger: { global: "phaseZhunbeiBegin" },
    noHidden: true,
    forced: true,
    filter(event2, player2) {
      return player2 != event2.player && !event2.player.isFriendOf(player2) && !player2.inRangeOf(event2.player);
    },
    logTarget: "player",
    content() {
      "step 0";
      var target2 = trigger.player;
      event.target = target2;
      if (!player.countDiscardableCards(target2, "e")) {
        player.draw();
        event.finish();
        return;
      }
      var str = get.translation(player);
      target2.chooseControl().set("prompt", str + "\u53D1\u52A8\u4E86\u3010\u793C\u4E0B\u3011\uFF0C\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", ["\u4EE4" + str + "\u6478\u4E00\u5F20\u724C", "\u5F03\u7F6E" + str + "\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B"]).set("ai", function() {
        var player2 = _status.event.player, target3 = _status.event.getParent().player;
        if (player2.hp <= 1 || get.attitude(player2, target3) >= 0) {
          return 0;
        }
        if (target3.countCards("e", function(card) {
          return get.value(card, target3) >= 7 - player2.hp;
        }) > 0) {
          return 1;
        }
        var dist = get.distance(player2, target3, "attack");
        if (dist > 1 && dist - target3.countCards("e") <= 1) {
          return true;
        }
        return 0;
      });
      "step 1";
      if (result.index == 0) {
        player.draw();
      } else {
        target2.discardPlayerCard(player, "e", true);
        target2.loseHp();
      }
    }
  },
  gzlixia: {
    audio: 2,
    trigger: { global: "phaseZhunbeiBegin" },
    noHidden: true,
    direct: true,
    filter(event2, player2) {
      return player2 != event2.player && !event2.player.isFriendOf(player2) && player2.countDiscardableCards(event2.player, "e") > 0;
    },
    content() {
      "step 0";
      trigger.player.chooseBool("\u662F\u5426\u5BF9" + get.translation(player) + "\u53D1\u52A8\u3010\u793C\u4E0B\u3011\uFF1F", "\u5F03\u7F6E\u5176\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5F03\u7F6E\u4E24\u5F20\u724C\u3002\u2461\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u2462\u4EE4\u5176\u6478\u4E24\u5F20\u724C\u3002").set("ai", function() {
        var player2 = _status.event.player;
        var target3 = _status.event.getParent().player;
        if (get.attitude(player2, target3) > 0) {
          return target3.countCards("e", function(card) {
            return get.value(card, target3) < 3;
          }) > 0;
        }
        if (target3.countCards("e", function(card) {
          return get.value(card, target3) >= 7;
        })) {
          return true;
        }
        var dist = get.distance(player2, target3, "attack");
        if (dist > 1 && dist - target3.countCards("e") <= 1) {
          return true;
        }
        return false;
      });
      "step 1";
      if (result.bool) {
        var target2 = trigger.player;
        event.target = target2;
        player.logSkill("gzlixia");
        target2.line(player, "green");
        target2.discardPlayerCard(player, "e", true);
      } else {
        event.finish();
      }
      "step 2";
      var list = ["\u5931\u53BB1\u70B9\u4F53\u529B", "\u4EE4" + get.translation(player) + "\u6478\u4E24\u5F20\u724C"];
      event.addIndex = 0;
      if (target2.countCards("h", function(card) {
        return lib.filter.cardDiscardable(card, target2, "gzlixia");
      }) > 1) {
        list.unshift("\u5F03\u7F6E\u4E24\u5F20\u724C");
      } else {
        event.addIndex++;
      }
      target2.chooseControl().set("choiceList", list).set("ai", function() {
        var num2 = 2;
        var player2 = _status.event.player;
        var target3 = _status.event.getParent().player;
        if (get.attitude(player2, target3) >= 0) {
          num2 = 2;
        } else if (player2.countCards("he", function(card) {
          return lib.filter.cardDiscardable(card, player2, "gzlixia") && get.value(card, player2) < 5;
        }) > 1) {
          num2 = 0;
        } else if (player2.hp + player2.countCards("h", "tao") > 3 && !player2.hasJudge("lebu")) {
          num2 = 1;
        }
        return num2 - _status.event.getParent().addIndex;
      });
      "step 3";
      switch (result.index + event.addIndex) {
        case 0:
          target2.chooseToDiscard(2, "h", true);
          break;
        case 1:
          target2.loseHp();
          break;
        case 2:
          player.draw(2);
          break;
      }
    }
  },
  yigui: {
    audio: 2,
    hiddenCard(player2, name) {
      var storage = player2.storage.yigui;
      if (name == "shan" || name == "wuxie" || !storage || !storage.character.length || storage.used.includes(name) || !lib.inpile.includes(name)) {
        return false;
      }
      return true;
    },
    init(player2, skill) {
      if (!player2.storage.skill) {
        player2.storage[skill] = {
          character: [],
          used: []
        };
      }
    },
    enable: "chooseToUse",
    filter(event2, player2) {
      if (event2.type == "wuxie" || event2.type == "respondShan") {
        return false;
      }
      var storage = player2.storage.yigui;
      if (!storage || !storage.character.length) {
        return false;
      }
      if (event2.type == "dying") {
        if ((!event2.filterCard({ name: "tao" }, player2, event2) || storage.used.includes("tao")) && (!event2.filterCard({ name: "jiu" }, player2, event2) || storage.used.includes("jiu"))) {
          return false;
        }
        var target2 = event2.dying;
        if (target2.identity == "unknown" || target2.identity == "ye") {
          return true;
        }
        for (var i = 0; i < storage.character.length; i++) {
          var group = lib.character[storage.character[i]][1];
          if (group == "ye" || target2.identity == group) {
            return true;
          }
          var double = get.is.double(storage.character[i], true);
          if (double && double.includes(target2.identity)) {
            return true;
          }
        }
        return false;
      } else {
        return true;
      }
    },
    chooseButton: {
      select: 2,
      dialog(event2, player2) {
        var dialog = ui.create.dialog("\u5F79\u9B3C", "hidden");
        dialog.add([player2.storage.yigui.character, "character"]);
        var list = lib.inpile;
        var list2 = [];
        for (var i = 0; i < list.length; i++) {
          var name = list[i];
          if (name == "shan" || name == "wuxie") {
            continue;
          }
          var type = get.type(name);
          if (name == "sha") {
            list2.push(["\u57FA\u672C", "", "sha"]);
            list2.push(["\u57FA\u672C", "", "sha", "fire"]);
            list2.push(["\u57FA\u672C", "", "sha", "thunder"]);
          } else if (type == "basic") {
            list2.push(["\u57FA\u672C", "", list[i]]);
          } else if (type == "trick") {
            list2.push(["\u9526\u56CA", "", list[i]]);
          }
        }
        dialog.add([list2, "vcard"]);
        return dialog;
      },
      check(button) {
        if (ui.selected.buttons.length) {
          var evt = _status.event.getParent("chooseToUse");
          var name = button.link[2];
          var group = lib.character[ui.selected.buttons[0].link][1];
          var double = get.is.double(ui.selected.buttons[0].link, true);
          var player2 = _status.event.player;
          if (evt.type == "dying") {
            if (evt.dying != player2 && get.effect(evt.dying, { name }, player2, player2) <= 0) {
              return 0;
            }
            if (name == "jiu") {
              return 2.1;
            }
            return 2;
          }
          if (!["tao", "juedou", "guohe", "shunshou", "wuzhong", "xietianzi", "yuanjiao", "taoyuan", "wugu", "wanjian", "nanman", "huoshaolianying"].includes(name)) {
            return 0;
          }
          if (["taoyuan", "wugu", "wanjian", "nanman", "huoshaolianying"].includes(name)) {
            var list = game.filterPlayer(function(current) {
              return (group == "ye" || current.identity == "unknown" || current.identity == "ye" || current.identity == group || double && double.includes(current.identity)) && player2.canUse({ name }, current);
            });
            var num2 = 0;
            for (var i = 0; i < list.length; i++) {
              num2 += get.effect(list[i], { name }, player2, player2);
            }
            if (num2 <= 0) {
              return 0;
            }
            if (list.length > 1) {
              return (1.7 + Math.random()) * Math.max(num2, 1);
            }
          }
        }
        return 1 + Math.random();
      },
      filter(button, player2) {
        var evt = _status.event.getParent("chooseToUse");
        if (!ui.selected.buttons.length) {
          if (typeof button.link != "string") {
            return false;
          }
          if (evt.type == "dying") {
            if (evt.dying.identity == "unknown" || evt.dying.identity == "ye") {
              return true;
            }
            var double = get.is.double(button.link, true);
            return evt.dying.identity == lib.character[button.link][1] || lib.character[button.link][1] == "ye" || double && double.includes(evt.dying.identity);
          }
          return true;
        } else {
          if (typeof ui.selected.buttons[0].link != "string") {
            return false;
          }
          if (typeof button.link != "object") {
            return false;
          }
          var name = button.link[2];
          if (player2.storage.yigui.used.includes(name)) {
            return false;
          }
          var card = { name };
          if (button.link[3]) {
            card.nature = button.link[3];
          }
          var info = get.info(card);
          var group = lib.character[ui.selected.buttons[0].link][1];
          var double = get.is.double(ui.selected.buttons[0].link, true);
          if (evt.type == "dying") {
            return evt.filterCard(card, player2, evt);
          }
          if (!lib.filter.filterCard(card, player2, evt)) {
            return false;
          } else if (evt.filterCard && !evt.filterCard(card, player2, evt)) {
            return false;
          }
          if (info.changeTarget) {
            var list = game.filterPlayer(function(current) {
              return player2.canUse(card, current);
            });
            for (var i = 0; i < list.length; i++) {
              var giveup = false;
              var targets2 = [list[i]];
              info.changeTarget(player2, targets2);
              for (var j = 0; j < targets2.length; j++) {
                if (group != "ye" && targets2[j].identity != "unknown" && targets2[j].identity != "ye" && targets2[j].identity != group && (!double || !double.includes(targets2[j].identity))) {
                  giveup = true;
                  break;
                }
              }
              if (giveup) {
                continue;
              }
              if (giveup == false) {
                return true;
              }
            }
            return false;
          } else {
            return game.hasPlayer(function(current) {
              return evt.filterTarget(card, player2, current) && (group == "ye" || current.identity == "unknown" || current.identity == "ye" || current.identity == group || double && double.includes(current.identity));
            });
          }
        }
      },
      backup(links, player2) {
        var name = links[1][2];
        var nature = links[1][3] || null;
        var character = links[0];
        var group = lib.character[character][1];
        var next = {
          character,
          group,
          filterCard() {
            return false;
          },
          selectCard: -1,
          complexCard: true,
          check() {
            return 1;
          },
          popname: true,
          audio: "yigui",
          viewAs: {
            name,
            nature,
            isCard: true
          },
          filterTarget(card, player3, target2) {
            var xx = lib.skill.yigui_backup;
            var evt = _status.event;
            var group2 = xx.group;
            var double = get.is.double(xx.character, true);
            var info = get.info(card);
            if (!(info.singleCard && ui.selected.targets.length) && group2 != "ye" && target2.identity != "unknown" && target2.identity != "ye" && target2.identity != group2 && (!double || !double.includes(target2.identity))) {
              return false;
            }
            if (info.changeTarget) {
              var targets2 = [target2];
              info.changeTarget(player3, targets2);
              for (var i = 0; i < targets2.length; i++) {
                if (group2 != "ye" && targets2[i].identity != "unknown" && targets2[i].identity != "ye" && targets2[i].identity != group2 && (!double || !double.includes(targets2[i].identity))) {
                  return false;
                }
              }
            }
            if (evt._backup && evt._backup.filterTarget) {
              return evt._backup.filterTarget(card, player3, target2);
            }
            return lib.filter.filterTarget(card, player3, target2);
          },
          onuse(result2, player3) {
            player3.logSkill("yigui");
            var character2 = lib.skill.yigui_backup.character;
            player3.flashAvatar("yigui", character2);
            player3.storage.yigui.character.remove(character2);
            _status.characterlist.add(character2);
            game.log(player3, "\u4ECE\u300C\u9B42\u300D\u4E2D\u79FB\u9664\u4E86", "#g" + get.translation(character2));
            player3.syncStorage("yigui");
            player3.updateMarks("yigui");
            player3.storage.yigui.used.add(result2.card.name);
          }
        };
        return next;
      },
      prompt(links, player2) {
        var name = links[1][2];
        var character = links[0];
        var nature = links[1][3];
        return "\u79FB\u9664\u300C" + get.translation(character) + "\u300D\u5E76\u89C6\u4E3A\u4F7F\u7528" + (get.translation(nature) || "") + get.translation(name);
      }
    },
    group: ["yigui_init", "yigui_refrain"],
    ai: {
      order() {
        return 1 + 10 * Math.random();
      },
      result: {
        player: 1
      }
    },
    mark: true,
    marktext: "\u9B42",
    intro: {
      onunmark(storage, player2) {
        _status.characterlist.addArray(storage.character);
        storage.character = [];
      },
      mark(dialog, storage, player2) {
        if (storage && storage.character.length) {
          if (player2.isUnderControl(true)) {
            dialog.addSmall([storage.character, "character"]);
          } else {
            return "\u5171\u6709" + get.cnNumber(storage.character.length) + "\u5F20\u201C\u9B42\u201D";
          }
        } else {
          return "\u6CA1\u6709\u9B42";
        }
      },
      content(storage, player2) {
        return "\u5171\u6709" + get.cnNumber(storage.character.length) + "\u5F20\u201C\u9B42\u201D";
      },
      markcount(storage, player2) {
        if (storage && storage.character) {
          return storage.character.length;
        }
        return 0;
      }
    }
  },
  yigui_init: {
    audio: "yigui",
    trigger: {
      player: "showCharacterAfter"
    },
    forced: true,
    filter(event2, player2) {
      return event2.toShow.some((name) => {
        return get.character(name, 3).includes("yigui");
      }) && !player2.storage.yigui_init;
    },
    content() {
      player.storage.yigui_init = true;
      var list = _status.characterlist.randomGets(2);
      if (list.length) {
        _status.characterlist.removeArray(list);
        player.storage.yigui.character.addArray(list);
        lib.skill.gzhuashen.drawCharacter(player, list);
        player.syncStorage("yigui");
        player.updateMarks("yigui");
        game.log(player, "\u83B7\u5F97\u4E86" + get.cnNumber(list.length) + "\u5F20\u300C\u9B42\u300D");
      }
    }
  },
  yigui_refrain: {
    trigger: { global: "phaseBefore" },
    forced: true,
    silent: true,
    popup: false,
    content() {
      player.storage.yigui.used = [];
    }
  },
  yigui_shan: {
    enable: "chooseToUse",
    filter(event2, player2) {
      if (event2.type != "respondShan") {
        return false;
      }
      var storage = player2.storage.yigui;
      if (!storage || !storage.character.length || storage.used.includes("shan")) {
        return false;
      }
      return event2.filterCard({ name: "shan" }, player2, event2);
    },
    chooseButton: {
      dialog(event2, player2) {
        var dialog = ui.create.dialog("\u5F79\u9B3C", "hidden");
        dialog.add([player2.storage.yigui.character, "character"]);
        return dialog;
      },
      check(button) {
        return 1 / (1 + game.countPlayer(function(current) {
          return current.identity == button.link;
        }));
      },
      backup(links, player2) {
        var character = links[0];
        var next = {
          character,
          filterCard() {
            return false;
          },
          selectCard: -1,
          complexCard: true,
          check() {
            return 1;
          },
          popname: true,
          audio: "yigui",
          viewAs: {
            name: "shan",
            isCard: true
          },
          onuse(result2, player3) {
            player3.logSkill("yigui");
            var character2 = lib.skill.yigui_shan_backup.character;
            player3.flashAvatar("yigui", character2);
            player3.storage.yigui.character.remove(character2);
            _status.characterlist.add(character2);
            game.log(player3, "\u4ECE\u300C\u9B42\u300D\u4E2D\u79FB\u9664\u4E86", "#g" + get.translation(character2));
            player3.syncStorage("yigui");
            player3.updateMarks("yigui");
            player3.storage.yigui.used.add(result2.card.name);
          }
        };
        return next;
      }
    },
    ai: {
      respondShan: true,
      skillTagFilter(player2) {
        var storage = player2.storage.yigui;
        if (!storage || !storage.character.length || storage.used.includes("shan")) {
          return false;
        }
      },
      order: 0.1,
      result: {
        player: 1
      }
    }
  },
  yigui_wuxie: {
    enable: "chooseToUse",
    filter(event2, player2) {
      if (event2.type != "wuxie") {
        return false;
      }
      var storage = player2.storage.yigui;
      if (!storage || !storage.character.length || storage.used.includes("wuxie")) {
        return false;
      }
      return event2.filterCard({ name: "wuxie" }, player2, event2);
    },
    chooseButton: {
      dialog(event2, player2) {
        var dialog = ui.create.dialog("\u5F79\u9B3C", "hidden");
        dialog.add([player2.storage.yigui.character, "character"]);
        return dialog;
      },
      check(button) {
        return 1 / (1 + game.countPlayer(function(current) {
          return current.identity == button.link;
        }));
      },
      backup(links, player2) {
        var character = links[0];
        var next = {
          character,
          filterCard() {
            return false;
          },
          selectCard: -1,
          complexCard: true,
          check() {
            return 1;
          },
          popname: true,
          audio: "yigui",
          viewAs: {
            name: "wuxie",
            isCard: true
          },
          onuse(result2, player3) {
            player3.logSkill("yigui");
            var character2 = lib.skill.yigui_wuxie_backup.character;
            player3.flashAvatar("yigui", character2);
            player3.storage.yigui.character.remove(character2);
            _status.characterlist.add(character2);
            game.log(player3, "\u4ECE\u300C\u9B42\u300D\u4E2D\u79FB\u9664\u4E86", "#g" + get.translation(character2));
            player3.syncStorage("yigui");
            player3.updateMarks("yigui");
            player3.storage.yigui.used.add(result2.card.name);
          }
        };
        return next;
      }
    },
    ai: {
      order: 0.1,
      result: {
        player: 1
      }
    }
  },
  yigui_gzshan: {
    enable: "chooseToUse",
    filter(event2, player2) {
      if (event2.type != "respondShan" || !event2.filterCard({ name: "shan" }, player2, event2) || !lib.inpile.includes("shan")) {
        return false;
      }
      var storage = player2.storage.yigui, target2 = event2.getParent().player;
      if (!storage || !target2 || !storage.character.length || storage.used.includes("shan")) {
        return false;
      }
      var identity = target2.identity;
      return ["unknown", "ye"].includes(identity) || storage.character.some(function(i) {
        if (lib.character[i][1] == "ye") {
          return true;
        }
        var double = get.is.double(i, true);
        var groups = double ? double : [lib.character[i][1]];
        return groups.includes(identity);
      });
    },
    chooseButton: {
      dialog(event2, player2) {
        var dialog = ui.create.dialog("\u5F79\u9B3C", "hidden");
        dialog.add([player2.storage.yigui.character, "character"]);
        return dialog;
      },
      filter(button, player2) {
        var evt = _status.event.getParent("chooseToUse");
        var target2 = evt.getParent().player, identity = target2.identity;
        if (["unknown", "ye"].includes(identity)) {
          return true;
        }
        if (lib.character[button.link][1] == "ye") {
          return true;
        }
        var double = get.is.double(button.link, true);
        var groups = double ? double : [lib.character[button.link][1]];
        return groups.includes(identity);
      },
      check(button) {
        return 1 / (1 + game.countPlayer(function(current) {
          return current.identity == lib.character[button.link][1];
        }));
      },
      backup(links, player2) {
        var character = links[0];
        var next = {
          character,
          filterCard: () => false,
          selectCard: -1,
          complexCard: true,
          check: () => 1,
          popname: true,
          audio: "yigui",
          viewAs: { name: "shan", isCard: true },
          onuse(result2, player3) {
            player3.logSkill("yigui");
            var character2 = lib.skill.yigui_gzshan_backup.character;
            player3.flashAvatar("yigui", character2);
            player3.storage.yigui.character.remove(character2);
            _status.characterlist.add(character2);
            game.log(player3, "\u4ECE\u300C\u9B42\u300D\u4E2D\u79FB\u9664\u4E86", "#g" + get.translation(character2));
            player3.syncStorage("yigui");
            player3.updateMarks("yigui");
            player3.storage.yigui.used.add(result2.card.name);
          }
        };
        return next;
      }
    },
    ai: {
      respondShan: true,
      skillTagFilter(player2, tag, arg) {
        if (arg == "respond" || !lib.inpile.includes("shan")) {
          return false;
        }
        var storage = player2.storage.yigui;
        if (!storage || !storage.character.length || storage.used.includes("shan")) {
          return false;
        }
      },
      order: 0.1,
      result: { player: 1 }
    }
  },
  yigui_gzwuxie: {
    hiddenWuxie(player2, info) {
      if (!lib.inpile.includes("wuxie")) {
        return false;
      }
      const storage = player2.storage.yigui;
      if (!storage || !storage.character || !storage.character.length || storage.used && storage.used.includes("wuxie")) {
        return false;
      }
      if (_status.connectMode) {
        return true;
      }
      const target2 = info.target;
      if (!target2) {
        return false;
      }
      const identity = target2.identity;
      return ["unknown", "ye"].includes(identity) || storage.character.some(function(i) {
        if (lib.character[i][1] == "ye") {
          return true;
        }
        const double = get.is.double(i, true);
        return (double ? double : [lib.character[i][1]]).includes(identity);
      });
    },
    enable: "chooseToUse",
    filter(event2, player2) {
      if (event2.type != "wuxie" || !lib.inpile.includes("wuxie")) {
        return false;
      }
      const storage = player2.storage.yigui;
      if (!storage || !storage.character || !storage.character.length || storage.used && storage.used.includes("wuxie")) {
        return false;
      }
      const info = event2.info_map, target2 = info.target, identity = target2.identity;
      return ["unknown", "ye"].includes(identity) || storage.character.some(function(i) {
        if (lib.character[i][1] == "ye") {
          return true;
        }
        const double = get.is.double(i, true);
        return (double ? double : [lib.character[i][1]]).includes(identity);
      });
    },
    chooseButton: {
      dialog(event2, player2) {
        let dialog = ui.create.dialog("\u5F79\u9B3C", "hidden");
        dialog.add([player2.storage.yigui.character, "character"]);
        return dialog;
      },
      filter(button, player2) {
        const evt = get.event().getParent("chooseToUse");
        const info = evt.info_map, target2 = info.target, identity = target2.identity;
        if (["unknown", "ye"].includes(identity)) {
          return true;
        }
        if (lib.character[button.link][1] == "ye") {
          return true;
        }
        const double = get.is.double(button.link, true);
        return (double ? double : [lib.character[button.link][1]]).includes(identity);
      },
      check(button) {
        return 1 + Math.random();
      },
      backup(links, player2) {
        return {
          character: links[0],
          filterCard: () => false,
          selectCard: -1,
          complexCard: true,
          check: () => 1,
          popname: true,
          audio: "yigui",
          viewAs: { name: "wuxie", isCard: true },
          onuse(result2, player3) {
            player3.logSkill("yigui");
            const character = lib.skill.yigui_gzwuxie_backup.character;
            player3.flashAvatar("yigui", character);
            player3.storage.yigui.character.remove(character);
            _status.characterlist.add(character);
            game.log(player3, "\u4ECE\u300C\u9B42\u300D\u4E2D\u79FB\u9664\u4E86", "#g" + get.translation(character));
            player3.syncStorage("yigui");
            player3.updateMarks("yigui");
            player3.storage.yigui.used.add(result2.card.name);
          }
        };
      }
    },
    ai: {
      order: 0.1,
      result: { player: 1 }
    }
  },
  jihun: {
    trigger: {
      player: "damageEnd",
      global: "dyingAfter"
    },
    audio: 2,
    frequent: true,
    preHidden: true,
    filter(event2, player2) {
      return event2.name == "damage" || event2.player.isAlive() && !event2.player.isFriendOf(player2);
    },
    content() {
      var list = _status.characterlist.randomGets(1);
      if (list.length) {
        _status.characterlist.removeArray(list);
        player.storage.yigui.character.addArray(list);
        lib.skill.gzhuashen.drawCharacter(player, list);
        player.syncStorage("yigui");
        player.updateMarks("yigui");
        game.log(player, "\u83B7\u5F97\u4E86" + get.cnNumber(list.length) + "\u5F20\u300C\u9B42\u300D");
      }
    }
  },
  gzbuyi: {
    trigger: { global: "dyingAfter" },
    usable: 1,
    filter(event2, player2) {
      if (!(event2.player && event2.player.isAlive() && event2.source && event2.source.isAlive())) {
        return false;
      }
      return event2.player.isFriendOf(player2) && event2.reason && event2.reason.name == "damage";
    },
    check(event2, player2) {
      return get.attitude(player2, event2.player) > 0;
    },
    logTarget: "source",
    preHidden: true,
    content() {
      "step 0";
      player.chooseJunlingFor(trigger.source);
      "step 1";
      event.junling = result.junling;
      event.targets = result.targets;
      var choiceList = [];
      choiceList.push("\u6267\u884C\u8BE5\u519B\u4EE4");
      choiceList.push("\u4EE4" + get.translation(trigger.player) + (trigger.player == trigger.source ? "\uFF08\u4F60\uFF09" : "") + "\u56DE\u590D1\u70B9\u4F53\u529B");
      trigger.source.chooseJunlingControl(player, result.junling, result.targets).set("prompt", "\u8865\u76CA").set("choiceList", choiceList).set("ai", function() {
        if (get.recoverEffect(trigger.player, player, _status.event.player) > 0) {
          return 1;
        }
        return get.attitude(trigger.source, trigger.player) < 0 && get.junlingEffect(player, result.junling, trigger.source, result.targets, trigger.source) >= -2 ? 1 : 0;
      });
      "step 2";
      if (result.index == 0) {
        trigger.source.carryOutJunling(player, event.junling, targets);
      } else {
        trigger.player.recover(player);
      }
    },
    audio: ["buyi", 2]
  },
  keshou: {
    audio: 2,
    trigger: { player: "damageBegin3" },
    filter(event2, player2) {
      return event2.num > 0;
    },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      var check = player.countCards("h", { color: "red" }) > 1 || player.countCards("h", { color: "black" }) > 1;
      player.chooseCard(get.prompt("keshou"), "\u5F03\u7F6E\u4E24\u5F20\u989C\u8272\u76F8\u540C\u7684\u724C\uFF0C\u4EE4\u5373\u5C06\u53D7\u5230\u7684\u4F24\u5BB3-1", "he", 2, function(card) {
        if (ui.selected.cards.length) {
          return get.color(card) == get.color(ui.selected.cards[0]);
        }
        return true;
      }).set("complexCard", true).set("ai", function(card) {
        if (!_status.event.check) {
          return 0;
        }
        var player2 = _status.event.player;
        if (player2.hp == 1) {
          if (!player2.countCards("h", function(card2) {
            return get.tag(card2, "save");
          }) && !player2.hasSkillTag("save", true)) {
            return 10 - get.value(card);
          }
          return 7 - get.value(card);
        }
        return 6 - get.value(card);
      }).set("check", check).setHiddenSkill(event.name);
      "step 1";
      var logged = false;
      if (result.cards) {
        logged = true;
        player.logSkill("keshou");
        player.discard(result.cards);
        trigger.num--;
      }
      if (!player.isUnseen() && !game.hasPlayer(function(current) {
        return current != player && current.isFriendOf(player);
      })) {
        if (!logged) {
          player.logSkill("keshou");
        }
        player.judge(function(card) {
          if (get.color(card) == "red") {
            return 1;
          }
          return 0;
        });
      } else {
        event.finish();
      }
      "step 2";
      if (result.judge > 0) {
        player.draw();
      }
    }
  },
  zhuwei: {
    audio: 2,
    trigger: { player: "judgeEnd" },
    filter(event2) {
      if (get.owner(event2.result.card)) {
        return false;
      }
      if (event2.nogain && event2.nogain(event2.result.card)) {
        return false;
      }
      return true;
    },
    frequent: true,
    preHidden: true,
    content() {
      "step 0";
      player.gain(trigger.result.card, "gain2");
      player.chooseBool("\u662F\u5426\u4EE4" + get.translation(_status.currentPhase) + "\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\u548C\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF1F").ai = function() {
        return get.attitude(player, _status.currentPhase) > 0;
      };
      "step 1";
      if (result.bool) {
        var target2 = _status.currentPhase;
        if (!target2.hasSkill("zhuwei_eff")) {
          target2.addTempSkill("zhuwei_eff");
          target2.storage.zhuwei_eff = 1;
        } else {
          target2.storage.zhuwei_eff++;
        }
        target2.updateMarks();
      }
    },
    subSkill: {
      eff: {
        sub: true,
        mod: {
          cardUsable(card, player2, num2) {
            if (card.name == "sha") {
              return num2 + player2.storage.zhuwei_eff;
            }
          },
          maxHandcard(player2, num2) {
            return num2 + player2.storage.zhuwei_eff;
          }
        },
        mark: true,
        charlotte: true,
        intro: {
          content(storage) {
            if (storage) {
              return "\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+" + storage + "\uFF0C\u624B\u724C\u4E0A\u9650+" + storage;
            }
          }
        }
      }
    }
  },
  gzweidi: {
    init(player2) {
      player2.storage.gzweidi = [];
    },
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      return player2.storage.gzweidi.length > 0;
    },
    filterTarget(card, player2, target2) {
      return target2 != player2 && player2.storage.gzweidi.includes(target2);
    },
    content() {
      "step 0";
      player.chooseJunlingFor(target);
      "step 1";
      event.junling = result.junling;
      event.targets = result.targets;
      var choiceList = ["\u6267\u884C\u8BE5\u519B\u4EE4"];
      if (target != player) {
        choiceList.push("\u4EE4" + get.translation(player) + "\u83B7\u5F97\u4F60\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u4F60\u7B49\u91CF\u7684\u724C");
      } else {
        choiceList.push("\u4E0D\u6267\u884C\u8BE5\u519B\u4EE4");
      }
      target.chooseJunlingControl(player, result.junling, result.targets).set("prompt", "\u4F2A\u5E1D").set("choiceList", choiceList).set("ai", function() {
        if (get.attitude(target, player) >= 0) {
          return get.junlingEffect(player, result.junling, target, result.targets, target) >= 0 ? 0 : 1;
        }
        return get.junlingEffect(player, result.junling, target, result.targets, target) >= -1 ? 0 : 1;
      });
      "step 2";
      if (result.index == 0) {
        target.carryOutJunling(player, event.junling, targets);
      } else if (target != player && target.countCards("h")) {
        event.num = target.countCards("h");
        player.gain(target.getCards("h"), target, "giveAuto");
        player.chooseCard("\u4EA4\u7ED9" + get.translation(target) + get.cnNumber(event.num) + "\u5F20\u724C", "he", event.num, true).set("ai", function(card) {
          return -get.value(card);
        });
      } else {
        event.finish();
      }
      "step 3";
      if (result.cards) {
        player.give(result.cards, target);
      }
    },
    group: ["gzweidi_ft", "gzweidi_ftc"],
    ai: {
      order: 3,
      result: {
        player: 1
      }
    },
    subSkill: {
      ft: {
        sub: true,
        trigger: { global: "gainBefore" },
        silent: true,
        filter(event2, player2) {
          if (player2 == event2.player || player2.storage.gzweidi.includes(event2.player) || _status.currentPhase != player2) {
            return false;
          }
          if (event2.cards.length) {
            if (event2.getParent().name == "draw") {
              return true;
            }
            for (var i = 0; i < event2.cards.length; i++) {
              if (get.position(event2.cards[i]) == "c" || !get.position(event2.cards[i]) && event2.cards[i].original == "c") {
                return true;
              }
            }
          }
          return false;
        },
        content() {
          player.storage.gzweidi.push(trigger.player);
        }
      },
      ftc: {
        sub: true,
        trigger: { global: "phaseAfter" },
        silent: true,
        filter(event2, player2) {
          return event2.player == player2;
        },
        content() {
          player.storage.gzweidi = [];
        }
      }
    },
    audio: ["weidi", 2]
  },
  gzyongsi: {
    audio: "yongsi1",
    init(player2, skill) {
      player2.addExtraEquip(skill, "yuxi", true, (player3) => lib.card.yuxi && !game.hasPlayer((current) => current.getEquip("yuxi")));
    },
    onremove(player2, skill) {
      player2.removeExtraEquip(skill);
    },
    group: ["gzyongsi_eff1", "gzyongsi_eff2", "gzyongsi_eff3"],
    preHidden: ["gzyongsi_eff3"],
    ai: {
      threaten(player2, target2) {
        if (game.hasPlayer(function(current) {
          return current != target2 && current.getEquip("yuxi");
        })) {
          return 0.5;
        }
        return 2;
      },
      forceMajor: true,
      skillTagFilter() {
        return !game.hasPlayer(function(current) {
          return current.getEquip("yuxi");
        });
      }
    },
    subSkill: {
      eff1: {
        sub: true,
        equipSkill: true,
        noHidden: true,
        trigger: { player: "phaseDrawBegin2" },
        //priority:8,
        forced: true,
        filter(event2, player2) {
          if (event2.numFixed || player2.isDisabled(5)) {
            return false;
          }
          return !game.hasPlayer(function(current) {
            return current.getEquips("yuxi").length > 0;
          });
        },
        content() {
          trigger.num++;
        },
        audio: ["yongsi1", 2]
      },
      eff2: {
        sub: true,
        trigger: { player: "phaseUseBegin" },
        //priority:8,
        forced: true,
        noHidden: true,
        equipSkill: true,
        filter(event2, player2) {
          if (player2.isDisabled(5)) {
            return false;
          }
          return game.hasPlayer(function(current) {
            return player2.canUse("zhibi", current);
          }) && !game.hasPlayer(function(current) {
            return current.getEquips("yuxi").length > 0;
          });
        },
        content() {
          player.chooseUseTarget("\u7389\u73BA\uFF08\u5EB8\u8086\uFF09\uFF1A\u9009\u62E9\u77E5\u5DF1\u77E5\u5F7C\u7684\u76EE\u6807", { name: "zhibi" });
        },
        audio: ["yongsi1", 2]
      },
      eff3: {
        sub: true,
        trigger: { global: "useCardToTargeted" },
        //priority:16,
        forced: true,
        filter(event2, player2) {
          return event2.target && event2.target == player2 && event2.card && event2.card.name == "zhibi";
        },
        check() {
          return false;
        },
        content() {
          player.showHandcards();
        }
      }
    }
  },
  gzfudi: {
    trigger: { global: "damageEnd" },
    direct: true,
    preHidden: true,
    audio: 2,
    filter(event2, player2) {
      return event2.source && event2.source.isAlive() && event2.source != player2 && event2.player == player2 && player2.countCards("h") && event2.num > 0;
    },
    content() {
      "step 0";
      var players = game.filterPlayer(function(current) {
        return current.isFriendOf(trigger.source) && current.hp >= player.hp && !game.hasPlayer(function(current2) {
          return current2.hp > current.hp && current2.isFriendOf(trigger.source);
        });
      });
      var check = true;
      if (!players.length) {
        check = false;
      } else {
        if (get.attitude(player, trigger.source) >= 0) {
          check = false;
        }
      }
      player.chooseCard(get.prompt("gzfudi", trigger.source), "\u4EA4\u7ED9\u5176\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5BF9\u5176\u52BF\u529B\u4E2D\u4F53\u529B\u503C\u6700\u5927\u4E14\u4E0D\u5C0F\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3").set("aicheck", check).set("ai", function(card) {
        if (!_status.event.aicheck) {
          return 0;
        }
        return 9 - get.value(card);
      }).setHiddenSkill(event.name);
      "step 1";
      if (result.bool) {
        player.logSkill("gzfudi", trigger.source);
        player.give(result.cards, trigger.source);
      } else {
        event.finish();
      }
      "step 2";
      var list = game.filterPlayer(function(current) {
        return current.hp >= player.hp && current.isFriendOf(trigger.source) && !game.hasPlayer(function(current2) {
          return current2.hp > current.hp && current2.isFriendOf(trigger.source);
        });
      });
      if (list.length) {
        if (list.length == 1) {
          event._result = { bool: true, targets: list };
        } else {
          player.chooseTarget(true, "\u5BF9" + get.translation(trigger.source) + "\u52BF\u529B\u4E2D\u4F53\u529B\u503C\u6700\u5927\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", function(card, player2, target2) {
            return _status.event.list.includes(target2);
          }).set("list", list).set("ai", function(target2) {
            return get.damageEffect(target2, player, player);
          });
        }
      } else {
        event.finish();
      }
      "step 3";
      if (result.bool && result.targets.length) {
        player.line(result.targets[0]);
        result.targets[0].damage();
      }
    },
    ai: {
      maixie: true,
      maixie_defend: true,
      effect: {
        target(card, player2, target2) {
          if (get.tag(card, "damage") && target2.hp > 1) {
            if (player2.hasSkillTag("jueqing", false, target2)) {
              return [1, -2];
            }
            if (!target2.countCards("h")) {
              return [1, -1];
            }
            if (game.countPlayer(function(current) {
              return current.isFriendOf(player2) && current.hp >= target2.hp - 1;
            })) {
              return [1, 0, 0, -2];
            }
          }
        }
      }
    }
  },
  gzcongjian: {
    trigger: {
      player: "damageBegin3",
      source: "damageBegin1"
    },
    forced: true,
    preHidden: true,
    audio: "drlt_congjian",
    filter(event2, player2, name) {
      if (event2.num <= 0) {
        return false;
      }
      if (name == "damageBegin1" && _status.currentPhase != player2) {
        return true;
      }
      if (name == "damageBegin3" && _status.currentPhase == player2) {
        return true;
      }
      return false;
    },
    check(event2, player2) {
      return _status.currentPhase != player2;
    },
    content() {
      trigger.num++;
    }
  },
  jianan: {
    audio: 1,
    unique: true,
    forceunique: true,
    derivation: ["wuziliangjiangdao", "new_retuxi", "qiaobian", "gz_xiaoguo", "gz_jieyue", "gz_duanliang"],
    lordSkill: true,
    global: ["wuziliangjiangdao", "g_jianan"],
    init(player2) {
      player2.markSkill("wuziliangjiangdao");
    }
  },
  g_jianan: {
    trigger: {
      player: ["phaseZhunbeiBegin", "phaseBefore", "dieBegin"]
    },
    audio: "wuziliangjiangdao",
    forceaudio: true,
    filter(event2, player2, name) {
      if (name != "phaseZhunbeiBegin") {
        return get.is.jun(player2) && player2.identity == "wei";
      }
      return this.filter2.apply(this, arguments);
    },
    filter2(event2, player2) {
      if (!get.zhu(player2, "jianan")) {
        return false;
      }
      if (!player2.countCards("he")) {
        return false;
      }
      return !player2.isUnseen();
    },
    direct: true,
    content() {
      "step 0";
      if (event.triggername != "phaseZhunbeiBegin") {
        event.trigger("jiananUpdate");
        event.finish();
        return;
      }
      var skills = ["new_retuxi", "qiaobian", "gz_xiaoguo", "gz_jieyue", "gz_duanliang"];
      game.countPlayer(function(current) {
        if (current.hasSkill("new_retuxi")) {
          skills.remove("new_retuxi");
        }
        if (current.hasSkill("qiaobian")) {
          skills.remove("qiaobian");
        }
        if (current.hasSkill("gz_xiaoguo")) {
          skills.remove("gz_xiaoguo");
        }
        if (current.hasSkill("gz_jieyue")) {
          skills.remove("gz_jieyue");
        }
        if (current.hasSkill("gz_duanliang")) {
          skills.remove("gz_duanliang");
        }
      });
      if (!skills.length) {
        event.finish();
      } else {
        event.skills = skills;
        var next = player.chooseToDiscard("he");
        var str = "";
        for (var i = 0; i < skills.length; i++) {
          str += "\u3001\u3010";
          str += get.translation(skills[i]);
          str += "\u3011";
        }
        next.set("prompt", "\u662F\u5426\u53D1\u52A8\u3010\u4E94\u5B50\u826F\u5C06\u7E9B\u3011\uFF1F");
        next.set("prompt2", get.translation("\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u6697\u7F6E\u4E00\u5F20\u6B66\u5C06\u724C\uFF0C\u83B7\u5F97\u4EE5\u4E0B\u6280\u80FD\u4E2D\u7684\u4E00\u4E2A\u76F4\u5230\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A" + str.slice(1)));
        next.logSkill = "g_jianan";
        next.skills = skills;
        next.ai = function(card) {
          var skills2 = _status.event.skills;
          var player2 = _status.event.player;
          var rank = 0;
          if (skills2.includes("new_retuxi") && game.countPlayer(function(current) {
            return get.attitude(player2, current) < 0 && current.countGainableCards(player2, "h");
          }) > 1) {
            rank = 4;
          }
          if (skills2.includes("gz_jieyue") && player2.countCards("h", function(card2) {
            return get.value(card2) < 7;
          }) > 1) {
            rank = 5;
          }
          if (skills2.includes("qiaobian") && player2.countCards("h") > 4) {
            rank = 6;
          }
          if (get.guozhanRank(player2.name1, player2) < rank && !player2.isUnseen(0) || get.guozhanRank(player2.name2, player2) < rank && !player2.isUnseen(1)) {
            return rank + 1 - get.value(card);
          }
          return -1;
        };
      }
      "step 1";
      if (!result.bool) {
        event.finish();
      } else {
        var list = ["\u4E3B\u5C06", "\u526F\u5C06"];
        if (player.isUnseen(0) || get.is.jun(player)) {
          list.remove("\u4E3B\u5C06");
        }
        if (player.isUnseen(1)) {
          list.remove("\u526F\u5C06");
        }
        if (!list.length) {
          event.goto(3);
        } else if (list.length < 2) {
          event._result = { control: list[0] };
        } else {
          player.chooseControl(list).set("ai", function() {
            return get.guozhanRank(player.name1, player) < get.guozhanRank(player.name2, player) ? "\u4E3B\u5C06" : "\u526F\u5C06";
          }).prompt = "\u8BF7\u9009\u62E9\u6697\u7F6E\u4E00\u5F20\u6B66\u5C06\u724C";
        }
      }
      "step 2";
      if (!result.control) {
        event.finish();
      } else {
        var num2 = result.control == "\u4E3B\u5C06" ? 0 : 1;
        player.hideCharacter(num2);
      }
      "step 3";
      player.chooseControl(event.skills).set("ai", function() {
        var skills2 = event.skills;
        if (skills2.includes("qiaobian") && player.countCards("h") > 3) {
          return "qiaobian";
        }
        if (skills2.includes("gz_jieyue") && player.countCards("h", function(card) {
          return get.value(card) < 7;
        })) {
          return "gz_jieyue";
        }
        if (skills2.includes("new_retuxi")) {
          return "new_retuxi";
        }
        return skills2.randomGet();
      }).set("prompt", "\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u4E2A\u6280\u80FD\u76F4\u5230\u541B\u4E3B\u7684\u56DE\u5408\u5F00\u59CB");
      "step 4";
      var link = result.control;
      player.addTempSkill(link, "jiananUpdate");
      player.addTempSkill("jianan_eff", "jiananUpdate");
      game.log(player, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010" + get.translation(result.control) + "\u3011");
      var map = {
        new_retuxi: "jianan_tuxi",
        qiaobian: "jianan_qiaobian",
        gz_xiaoguo: "jianan_xiaoguo",
        gz_jieyue: "jianan_jieyue",
        gz_duanliang: "jianan_duanliang"
      };
      var mapSkills = map[link];
      game.broadcastAll(function() {
        var info = lib.skill[link];
        if (!info.audioname2) {
          info.audioname2 = {};
        }
        info.audioname2[player.name1] = mapSkills;
        info.audioname2[player.name2] = mapSkills;
      }, link);
    }
  },
  jianan_eff: {
    ai: { nomingzhi: true }
  },
  jianan_tuxi: { audio: 2 },
  jianan_qiaobian: { audio: 2 },
  jianan_xiaoguo: { audio: 2 },
  jianan_jieyue: { audio: 2 },
  jianan_duanliang: { audio: 2 },
  huibian: {
    enable: "phaseUse",
    audio: 2,
    usable: 1,
    filter(event2, player2) {
      return game.countPlayer(function(current) {
        return current.identity == "wei";
      }) > 1 && game.hasPlayer(function(current) {
        return current.isDamaged() && current.identity == "wei";
      });
    },
    filterTarget(card, player2, target2) {
      if (ui.selected.targets.length) {
        return target2.isDamaged() && target2.identity == "wei";
      }
      return target2.identity == "wei";
    },
    selectTarget: 2,
    multitarget: true,
    targetprompt: ["\u53D7\u4F24\u6478\u724C", "\u56DE\u590D\u4F53\u529B"],
    async content(event2, trigger2, player2) {
      const {
        targets: [target1, target2]
      } = event2;
      await target1.damage(player2);
      if (target1.isAlive()) {
        await target1.draw(2);
      }
      await target2.recover();
    },
    ai: {
      threaten: 1.2,
      order: 9,
      result: {
        target(player2, target2) {
          if (ui.selected.targets.length) {
            return 1;
          }
          if (get.damageEffect(target2, player2, player2) > 0) {
            return 2;
          }
          if (target2.hp > 2) {
            return 1;
          }
          if (target2.hp == 1) {
            return -1;
          }
          return 0.1;
        }
      }
    }
  },
  gzzongyu: {
    audio: 2,
    derivation: "liulongcanjia",
    unique: true,
    forceunique: true,
    group: "gzzongyu_others",
    global: "gzzongyu_player",
    ai: {
      threaten: 1.2
    },
    subSkill: {
      others: {
        trigger: { global: "equipAfter" },
        filter(event2, player2) {
          if (event2.player == player2 || !player2.countCards("e", { subtype: ["equip3", "equip4"] })) {
            return false;
          }
          return event2.card.name == "liulongcanjia";
        },
        async cost(event2, trigger2, player2) {
          const target2 = trigger2.player;
          event2.result = await player2.chooseBool("\u662F\u5426\u53D1\u52A8\u3010\u603B\u5FA1\u3011\uFF0C\u4E0E" + get.translation(target2) + "\u4EA4\u6362\u88C5\u5907\u533A\u5185\u5750\u9A91\u724C\uFF1F").set("ai", () => {
            const { player: player3, target: target3 } = get.event();
            if (get.attitude(player3, target3) <= 0) {
              return player3.countCards("e", { subtype: ["equip4", "equip4"] }) < 2;
            }
            return true;
          }).set("target", target2).setHiddenSkill("gzzongyu").forResult();
          event2.result.targets = [target2];
        },
        async content(event2, trigger2, player2) {
          const target2 = trigger2.player, cards1 = player2.getCards("e", { subtype: ["equip3", "equip4"] }), cards2 = trigger2.player.getCards("e", { name: "liulongcanjia" });
          const next = game.createEvent("swapEquip");
          next.player = player2;
          next.target = target2;
          next.cards1 = cards1;
          next.cards2 = cards2;
          next.setContent(async (event3, trigger3, player3) => {
            const { target: target3, cards1: cards12, cards2: cards22 } = event3;
            game.log(player3, "\u548C", target3, "\u4EA4\u6362\u4E86\u88C5\u5907\u533A\u4E2D\u7684\u5750\u9A91\u724C");
            await game.loseAsync({
              player: player3,
              target: target3,
              cards1: cards12,
              cards2: cards22
            }).setContent("swapHandcardsx");
            for (let i of cards22) {
              if (get.position(i, true) == "o") {
                await player3.equip(i);
              }
            }
            for (let i of cards12) {
              if (get.position(i, true) == "o") {
                await target3.equip(i);
              }
            }
          });
          await next;
        }
      },
      player: {
        audio: "gzzongyu",
        forceaudio: true,
        trigger: { player: "equipAfter" },
        forced: true,
        filter(event2, player2) {
          if (!player2.hasSkill("gzzongyu", null, null, false)) {
            return false;
          }
          if (!["equip3", "equip4"].includes(get.subtype(event2.card))) {
            return false;
          }
          for (var i = 0; i < ui.discardPile.childElementCount; i++) {
            if (ui.discardPile.childNodes[i].name == "liulongcanjia") {
              return true;
            }
          }
          return game.hasPlayer(function(current) {
            return current != player2 && current.countCards("ej", "liulongcanjia");
          });
        },
        content() {
          var list = [];
          for (var i = 0; i < ui.discardPile.childElementCount; i++) {
            if (ui.discardPile.childNodes[i].name == "liulongcanjia") {
              list.add(ui.discardPile.childNodes[i]);
            }
          }
          game.countPlayer(function(current) {
            if (current != player) {
              var ej = current.getCards("ej", "liulongcanjia");
              if (ej.length) {
                list.addArray(ej);
              }
            }
          });
          if (list.length) {
            var card = list.randomGet();
            var owner = get.owner(card);
            if (owner) {
              player.line(owner, "green");
              owner.$give(card, player);
            } else {
              player.$gain(card, "log");
            }
            player.equip(card);
          }
        }
      }
    }
  },
  wuziliangjiangdao: {
    audio: 2,
    nopop: true,
    unique: true,
    forceunique: true,
    mark: true,
    intro: {
      content() {
        return get.translation("wuziliangjiangdao_info");
      }
    }
  },
  gzzhengbi: {
    audio: "zhengbi",
    trigger: { player: "phaseUseBegin" },
    filter(event2, player2) {
      return game.hasPlayer(function(current) {
        return current != player2 && current.identity == "unknown";
      }) || player2.countCards("h", { type: "basic" });
    },
    check(event2, player2) {
      if (player2.countCards("h", function(card) {
        return get.value(card) < 7;
      })) {
        if (player2.isUnseen()) {
          return Math.random() > 0.7;
        }
        return true;
      }
    },
    preHidden: true,
    content() {
      "step 0";
      var choices = [];
      if (game.hasPlayer(function(current) {
        return current.isUnseen();
      })) {
        choices.push("\u9009\u62E9\u4E00\u540D\u672A\u786E\u5B9A\u52BF\u529B\u7684\u89D2\u8272");
      }
      if (game.hasPlayer(function(current) {
        return current != player && !current.isUnseen();
      }) && player.countCards("h", { type: "basic" })) {
        choices.push("\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u4EA4\u7ED9\u4E00\u540D\u5DF2\u786E\u5B9A\u52BF\u529B\u7684\u89D2\u8272");
      }
      if (choices.length == 1) {
        event._result = { index: choices[0] == "\u9009\u62E9\u4E00\u540D\u672A\u786E\u5B9A\u52BF\u529B\u7684\u89D2\u8272" ? 0 : 1 };
      } else {
        player.chooseControl().set("ai", function() {
          if (choices.length > 1) {
            var player2 = _status.event.player;
            if (!game.hasPlayer(function(current) {
              return !current.isUnseen() && current.getEquip("yuxi") || current.hasSkill("gzyongsi") && !game.hasPlayer(function(current2) {
                return current2.getEquips("yuxi").length > 0;
              });
            }) && game.hasPlayer(function(current) {
              return current != player2 && current.isUnseen();
            })) {
              var identity;
              for (var i = 0; i < game.players; i++) {
                if (game.players[i].isMajor()) {
                  identity = game.players[i].identity;
                  break;
                }
              }
            }
            if (!player2.isUnseen() && player2.identity != identity && get.population(player2.identity) + 1 >= get.population(identity)) {
              return 0;
            }
            return 1;
          }
          return 0;
        }).set("prompt", "\u5F81\u8F9F\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", choices);
      }
      "step 1";
      if (result.index == 0) {
        player.chooseTarget(
          "\u8BF7\u9009\u62E9\u4E00\u540D\u672A\u786E\u5B9A\u52BF\u529B\u7684\u89D2\u8272",
          function(card, player2, target2) {
            return target2 != player2 && target2.identity == "unknown";
          },
          true
        );
      } else {
        player.chooseCardTarget({
          prompt: "\u8BF7\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u4EA4\u7ED9\u4E00\u540D\u5DF2\u786E\u5B9A\u52BF\u529B\u7684\u5176\u4ED6\u89D2\u8272",
          position: "h",
          filterCard(card) {
            return get.type(card) == "basic";
          },
          filterTarget(card, player2, target2) {
            return target2 != player2 && target2.identity != "unknown";
          },
          ai1(card) {
            return 5 - get.value(card);
          },
          ai2(target2) {
            var player2 = _status.event.player;
            var att = get.attitude(player2, target2);
            if (att > 0) {
              return 0;
            }
            return -(att - 1) / target2.countCards("h");
          }
        }).set("forced", true);
      }
      "step 2";
      event.target = result.targets[0];
      player.line(result.targets, "green");
      if (result.cards.length) {
        event.cards = result.cards;
        player.give(result.cards, result.targets[0]);
      } else {
        player.storage.gzzhengbi_eff1 = result.targets[0];
        player.addTempSkill("gzzhengbi_eff1", "phaseUseAfter");
        event.finish();
      }
      "step 3";
      var choices = [];
      if (target.countCards("he", { type: ["trick", "delay", "equip"] })) {
        choices.push("\u4E00\u5F20\u975E\u57FA\u672C\u724C");
      }
      if (target.countCards("h", { type: "basic" }) > 1) {
        choices.push("\u4E24\u5F20\u57FA\u672C\u724C");
      }
      if (choices.length) {
        target.chooseControl(choices).set("ai", function(event2, player2) {
          if (choices.length > 1) {
            if (player2.countCards("he", { type: ["trick", "delay", "equip"] }, function(card) {
              return get.value(card) < 7;
            })) {
              return 0;
            }
            return 1;
          }
          return 0;
        }).set("prompt", "\u5F81\u8F9F\uFF1A\u4EA4\u7ED9" + get.translation(player) + "\u2026</div>");
      } else {
        if (target.countCards("h")) {
          var cards2 = target.getCards("h");
          target.give(cards2, player);
          event.finish();
        } else {
          event.finish();
        }
      }
      "step 4";
      var check = result.control == "\u4E00\u5F20\u975E\u57FA\u672C\u724C";
      target.chooseCard("he", check ? 1 : 2, { type: check ? ["trick", "delay", "equip"] : "basic" }, true);
      "step 5";
      if (result.cards) {
        target.give(result.cards, player);
      }
    },
    subSkill: {
      eff1: {
        audio: "zhengbi",
        sub: true,
        onremove: true,
        trigger: { player: "phaseUseEnd" },
        forced: true,
        charlotte: true,
        filter(event2, player2) {
          var target2 = player2.storage.gzzhengbi_eff1;
          return target2 && !target2.isUnseen() && target2.countGainableCards(player2, "he") > 0;
        },
        logTarget(event2, player2) {
          return player2.storage.gzzhengbi_eff1;
        },
        content() {
          var num2 = 0;
          var target2 = player.storage.gzzhengbi_eff1;
          if (target2.countGainableCards(player, "h")) {
            num2++;
          }
          if (target2.countGainableCards(player, "e")) {
            num2++;
          }
          if (num2) {
            player.gainPlayerCard(target2, num2, "he", true).set("filterButton", function(button) {
              for (var i = 0; i < ui.selected.buttons.length; i++) {
                if (get.position(button.link) == get.position(ui.selected.buttons[i].link)) {
                  return false;
                }
              }
              return true;
            });
          }
        }
      }
    }
  },
  gzfengying: {
    audio: "fengying",
    limited: true,
    enable: "phaseUse",
    position: "h",
    filterCard: true,
    selectCard: -1,
    filter(event2, player2) {
      return !player2.storage.gzfengying && player2.countCards("h") > 0;
    },
    filterTarget(card, player2, target2) {
      return target2 == player2;
    },
    selectTarget: -1,
    discard: false,
    lose: false,
    content() {
      "step 0";
      player.awakenSkill("gzfengying");
      player.storage.gzfengying = true;
      player.useCard({ name: "xietianzi" }, cards, target);
      "step 1";
      var list = game.filterPlayer(function(current) {
        return current.isFriendOf(player) && current.countCards("h") < current.maxHp;
      });
      list.sort(lib.sort.seat);
      player.line(list, "thunder");
      game.asyncDraw(list, function(current) {
        return current.maxHp - current.countCards("h");
      });
    },
    skillAnimation: "epic",
    animationColor: "gray",
    ai: {
      order: 0.1,
      result: {
        player(player2) {
          var value = 0;
          var cards2 = player2.getCards("h");
          if (cards2.length >= 4) {
            return 0;
          }
          for (var i = 0; i < cards2.length; i++) {
            value += Math.max(0, get.value(cards2[i], player2, "raw"));
          }
          var targets2 = game.filterPlayer(function(current) {
            return current.isFriendOf(player2) && current != player2;
          });
          var eff = 0;
          for (var i = 0; i < targets2.length; i++) {
            var num2 = targets2[i].countCards("h") < targets2[i].maxHp;
            if (num2 <= 0) {
              continue;
            }
            eff += num2;
          }
          return 5 * eff - value;
        }
      }
    }
  },
  junling4_eff: {
    mod: {
      cardEnabled2(card) {
        if (get.position(card) == "h") {
          return false;
        }
      }
    },
    mark: true,
    marktext: "\u4EE4",
    intro: {
      content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C"
    }
  },
  junling5_eff: {
    trigger: { player: "recoverBefore" },
    priority: 44,
    forced: true,
    silent: true,
    popup: false,
    content() {
      trigger.cancel();
    },
    mark: true,
    marktext: "\u4EE4",
    intro: {
      content: "\u4E0D\u80FD\u56DE\u590D\u4F53\u529B"
    },
    ai: {
      effect: {
        target(card, player2, target2) {
          if (get.tag(card, "recover")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  gzjieyue: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event2, player2) {
      return player2.countCards("h") && game.hasPlayer(function(current) {
        return current != player2 && current.identity != "wei";
      });
    },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      player.chooseCardTarget({
        prompt: get.prompt2("gzjieyue"),
        position: "h",
        filterCard: true,
        filterTarget(card, player2, target2) {
          return target2.identity != "wei" && target2 != player2;
        },
        ai1(card, player2, target2) {
          if (get.attitude(player2, target2) > 0) {
            return 11 - get.value(card);
          }
          return 7 - get.value(card);
        },
        ai2(target2) {
          var att = get.attitude(get.event().player, target2);
          if (att < 0) {
            return -att;
          }
          return 1;
        }
      }).setHiddenSkill("gzjieyue");
      "step 1";
      if (result.bool) {
        event.target = result.targets[0];
        player.logSkill("gzjieyue", result.targets);
        player.give(result.cards[0], result.targets[0]);
        player.chooseJunlingFor(result.targets[0]);
      } else {
        event.finish();
      }
      "step 2";
      event.junling = result.junling;
      event.targets = result.targets;
      var choiceList = [];
      choiceList.push("\u6267\u884C\u8BE5\u519B\u4EE4\uFF0C\u7136\u540E" + get.translation(player) + "\u6478\u4E00\u5F20\u724C");
      choiceList.push("\u4EE4" + get.translation(player) + "\u6478\u724C\u9636\u6BB5\u989D\u5916\u6478\u4E09\u5F20\u724C");
      target.chooseJunlingControl(player, result.junling, result.targets).set("prompt", "\u8282\u94BA").set("choiceList", choiceList).set("ai", function() {
        if (get.attitude(target, player) > 0) {
          return get.junlingEffect(player, result.junling, target, result.targets, target) > 1 ? 0 : 1;
        }
        return get.junlingEffect(player, result.junling, target, result.targets, target) >= -1 ? 0 : 1;
      });
      "step 3";
      if (result.index == 0) {
        target.carryOutJunling(player, event.junling, targets);
        player.draw();
      } else {
        player.addTempSkill("gzjieyue_eff");
      }
    },
    ai: { threaten: 2 },
    subSkill: {
      eff: {
        sub: true,
        trigger: { player: "phaseDrawBegin2" },
        filter(event2, player2) {
          return !event2.numFixed;
        },
        forced: true,
        popup: false,
        content() {
          trigger.num += 3;
        }
      }
    },
    audio: ["jieyue", 2],
    audioname2: { gz_jun_caocao: "jianan_jieyue" }
  },
  jianglue: {
    limited: true,
    audio: 2,
    enable: "phaseUse",
    prepare(cards2, player2) {
      var targets2 = game.filterPlayer(function(current) {
        return current.isFriendOf(player2) || current.isUnseen();
      });
      player2.line(targets2, "fire");
    },
    content() {
      "step 0";
      player.awakenSkill(event.name);
      player.addTempSkill("jianglue_count");
      player.chooseJunlingFor(player).set("prompt", "\u9009\u62E9\u4E00\u5F20\u519B\u4EE4\u724C\uFF0C\u4EE4\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u662F\u5426\u6267\u884C");
      "step 1";
      event.junling = result.junling;
      event.targets = result.targets;
      event.players = game.filterPlayer(function(current) {
        if (current == player) {
          return false;
        }
        return current.isFriendOf(player) || player.identity != "ye" && current.isUnseen();
      }).sort(lib.sort.seat);
      event.num = 0;
      event.filterName = function(name) {
        return lib.character[name][1] == player.identity && !get.is.double(name);
      };
      "step 2";
      if (num < event.players.length) {
        event.current = event.players[num];
      }
      if (event.current && event.current.isAlive()) {
        event.showCharacter = false;
        var choiceList = ["\u6267\u884C\u8BE5\u519B\u4EE4\uFF0C\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B", "\u4E0D\u6267\u884C\u8BE5\u519B\u4EE4"];
        if (event.current.isFriendOf(player)) {
          event.current.chooseJunlingControl(player, event.junling, targets).set("prompt", "\u5C06\u7565").set("choiceList", choiceList).set("ai", function() {
            if (event.junling == "junling6" && (event.current.countCards("h") > 3 || event.current.countCards("e") > 2)) {
              return 1;
            }
            return event.junling == "junling5" ? 1 : 0;
          });
        } else if ((event.filterName(event.current.name1) || event.filterName(event.current.name2)) && event.current.wontYe(player.identity)) {
          event.showCharacter = true;
          choiceList[0] = "\u660E\u7F6E\u4E00\u5F20\u6B66\u5C06\u724C\u4EE5" + choiceList[0];
          choiceList[1] = "\u4E0D\u660E\u7F6E\u6B66\u5C06\u724C\u4E14" + choiceList[1];
          event.current.chooseJunlingControl(player, event.junling, targets).set("prompt", "\u5C06\u7565").set("choiceList", choiceList).set("ai", function() {
            if (event.junling == "junling6" && (event.current.countCards("h") > 3 || event.current.countCards("e") > 2)) {
              return 1;
            }
            return event.junling == "junling5" ? 1 : 0;
          });
        } else {
          event.current.chooseJunlingControl(player, event.junling, targets).set("prompt", "\u5C06\u7565").set("controls", ["ok"]);
        }
      } else {
        event.goto(4);
      }
      "step 3";
      event.carry = false;
      if (result.index == 0 && result.control != "ok") {
        event.carry = true;
        if (event.showCharacter) {
          var list = [];
          if (event.filterName(event.current.name1)) {
            list.push("\u4E3B\u5C06");
          }
          if (event.filterName(event.current.name2)) {
            list.push("\u526F\u5C06");
          }
          if (list.length > 1) {
            event.current.chooseControl(["\u4E3B\u5C06", "\u526F\u5C06"]).set("ai", function() {
              let player2 = _status.event.player;
              if (get.character(player2.name1, 3).includes("gzxuanhuo")) {
                return 0;
              }
              if (get.character(player2.name2, 3).includes("gzxuanhuo")) {
                return 1;
              }
              return Math.random() > 0.5 ? 0 : 1;
            }).prompt = "\u9009\u62E9\u5E76\u5C55\u793A\u4E00\u5F20\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u6267\u884C\u519B\u4EE4";
          } else {
            event._result = { index: list[0] == "\u4E3B\u5C06" ? 0 : 1 };
          }
        }
      }
      "step 4";
      if (!event.list) {
        event.list = [player];
      }
      if (event.carry) {
        if (event.showCharacter) {
          event.current.showCharacter(result.index);
        }
        event.current.carryOutJunling(player, event.junling, targets);
        event.list.push(event.current);
      }
      event.num++;
      if (event.num < event.players.length) {
        event.goto(2);
      }
      "step 5";
      event.num = 0;
      player.storage.jianglue_count = 0;
      "step 6";
      if (event.list[num].isAlive()) {
        event.list[num].gainMaxHp(true);
        event.list[num].recover();
      }
      event.num++;
      "step 7";
      if (event.num < event.list.length) {
        event.goto(6);
      } else if (player.storage.jianglue_count > 0) {
        player.draw(player.storage.jianglue_count);
      }
    },
    marktext: "\u7565",
    skillAnimation: "epic",
    animationColor: "soil",
    ai: {
      order: 10,
      result: {
        player(player2) {
          if (player2.isUnseen() && player2.wontYe()) {
            if (get.population(player2.group) >= game.players.length / 4) {
              return 1;
            }
            return Math.random() > 0.7 ? 1 : 0;
          } else {
            return 1;
          }
        }
      }
    },
    subSkill: {
      count: {
        sub: true,
        trigger: { global: "recoverAfter" },
        silent: true,
        filter(event2) {
          return event2.getParent("jianglue");
        },
        content() {
          player.storage.jianglue_count++;
        }
      }
    }
  },
  gzxuanhuo: {
    audio: "xinxuanhuo",
    global: "gzxuanhuo_others",
    derivation: ["fz_wusheng", "fz_new_paoxiao", "fz_new_longdan", "fz_new_tieji", "fz_liegong", "fz_xinkuanggu"],
    ai: {
      threaten(player2, target2) {
        if (game.hasPlayer(function(current) {
          return current != target2 && current.isFriendOf(target2);
        })) {
          return 1.5;
        }
        return 0.5;
      }
    },
    subSkill: {
      others: {
        audio: "xinxuanhuo",
        forceaudio: true,
        enable: "phaseUse",
        usable: 1,
        filter(event2, player2) {
          return !player2.isUnseen() && player2.countCards("h") > 0 && game.hasPlayer(function(current) {
            return current != player2 && current.hasSkill("gzxuanhuo") && player2.isFriendOf(current);
          });
        },
        prompt: "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u4EE5\u4E0B\u6280\u80FD\u4E2D\u7684\u4E00\u4E2A\uFF1A\u3016\u6B66\u5723\u3017\u3016\u5486\u54EE\u3017\u3016\u9F99\u80C6\u3017\u3016\u94C1\u9A91\u3017\u3016\u70C8\u5F13\u3017\u3016\u72C2\u9AA8\u3017",
        position: "h",
        filterCard: true,
        check(card) {
          let player2 = _status.event.player, shas = player2.countCards("h", (cardx) => {
            return cardx != card && cardx.name == "sha" && player2.hasUseTarget(cardx);
          }), count = player2.getCardUsable("sha"), val = (get.name(card) == "sha" ? 2 : 1) * get.value(card);
          if (!shas || count - shas > 1) {
            return (player2.needsToDiscard() ? 7 : 1) - val;
          }
          return 7 - val;
        },
        content() {
          "step 0";
          var list = ["gz_wusheng", "gz_paoxiao", "gz_longdan", "gz_tieji", "liegong", "xinkuanggu"];
          player.chooseControl(list).set("ai", function() {
            let res = get.event().res;
            if (list.includes(res)) {
              return res;
            }
            return 0;
          }).set(
            "res",
            (function() {
              let shas = player.mayHaveSha(player, "use", null, "count"), count = player.getCardUsable("sha");
              if (shas > count) {
                return "gzpaoxiao";
              }
              if (shas < count) {
                return "new_rewusheng";
              }
              if (!shas) {
                return "xinkuanggu";
              }
              return ["new_longdan", "new_tieji", "liegong"].randomGet();
            })()
          ).set("prompt", "\u9009\u62E9\u5E76\u83B7\u5F97\u4E00\u9879\u6280\u80FD\u76F4\u5230\u56DE\u5408\u7ED3\u675F");
          "step 1";
          player.popup(result.control);
          var map = {
            gz_wusheng: "fz_wusheng",
            gz_paoxiao: "fz_new_paoxiao",
            gz_longdan: "fz_new_longdan",
            gz_tieji: "fz_new_tieji",
            liegong: "fz_liegong",
            xinkuanggu: "fz_xinkuanggu"
          };
          player.addTempSkill(map[result.control]);
          game.log(player, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010" + get.translation(result.control) + "\u3011");
          game.delay();
        },
        // forceaudio:true,
        // audio:['xuanhuo',2],
        ai: {
          order: 8,
          result: { player: 1 }
        }
      }
      //used:{},
    }
    // audio:['xuanhuo',2],
  },
  fz_new_paoxiao: {
    audio: true,
    inherit: "gz_paoxiao"
  },
  fz_new_tieji: {
    audio: true,
    inherit: "gz_tieji"
  },
  fz_wusheng: {
    audio: true,
    inherit: "gz_wusheng"
  },
  fz_liegong: {
    audio: true,
    inherit: "liegong"
  },
  fz_xinkuanggu: {
    audio: true,
    inherit: "xinkuanggu"
  },
  fz_new_longdan: {
    audio: true,
    group: ["fz_new_longdan_sha", "fz_new_longdan_shan", "fz_new_longdan_draw", "fz_new_longdan_shamiss", "fz_new_longdan_shanafter"],
    subSkill: {
      shanafter: {
        sub: true,
        audio: "fz_new_longdan",
        trigger: {
          player: "useCard"
        },
        //priority:1,
        filter(event2, player2) {
          return event2.skill == "fz_new_longdan_shan" && event2.getParent(2).name == "sha";
        },
        direct: true,
        content() {
          "step 0";
          player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u9F99\u80C6\u3011\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F", function(card, player2, target2) {
            return target2 != _status.event.source && target2 != player2 && target2.isDamaged();
          }).set("ai", function(target2) {
            return get.attitude(_status.event.player, target2);
          }).set("source", trigger.getParent(2).player);
          "step 1";
          if (result.bool && result.targets && result.targets.length) {
            player.logSkill("fz_new_longdan", result.targets[0]);
            result.targets[0].recover();
          }
        }
      },
      shamiss: {
        sub: true,
        audio: "fz_new_longdan",
        trigger: {
          player: "shaMiss"
        },
        direct: true,
        filter(event2, player2) {
          return event2.skill == "fz_new_longdan_sha";
        },
        content() {
          "step 0";
          player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u9F99\u80C6\u3011\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F", function(card, player2, target2) {
            return target2 != _status.event.target && target2 != player2;
          }).set("ai", function(target2) {
            return -get.attitude(_status.event.player, target2);
          }).set("target", trigger.target);
          "step 1";
          if (result.bool && result.targets && result.targets.length) {
            player.logSkill("fz_new_longdan", result.targets[0]);
            result.targets[0].damage();
          }
        }
      },
      draw: {
        trigger: {
          player: ["useCard", "respond"]
        },
        audio: "fz_new_longdan",
        forced: true,
        locked: false,
        filter(event2, player2) {
          if (!get.zhu(player2, "shouyue")) {
            return false;
          }
          return event2.skill == "fz_new_longdan_sha" || event2.skill == "fz_new_longdan_shan";
        },
        content() {
          player.draw();
        },
        sub: true
      },
      sha: {
        audio: "fz_new_longdan",
        enable: ["chooseToUse", "chooseToRespond"],
        filterCard: {
          name: "shan"
        },
        viewAs: {
          name: "sha"
        },
        viewAsFilter(player2) {
          if (!player2.countCards("hs", "shan")) {
            return false;
          }
        },
        prompt: "\u5C06\u4E00\u5F20\u95EA\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
        position: "hs",
        check() {
          return 1;
        },
        ai: {
          effect: {
            target(card, player2, target2, current) {
              if (get.tag(card, "respondSha") && current < 0) {
                return 0.6;
              }
            }
          },
          respondSha: true,
          skillTagFilter(player2) {
            if (!player2.countCards("hs", "shan")) {
              return false;
            }
          },
          order() {
            return get.order({ name: "sha" }) + 0.1;
          }
        },
        sub: true
      },
      shan: {
        audio: "fz_new_longdan",
        enable: ["chooseToRespond", "chooseToUse"],
        filterCard: {
          name: "sha"
        },
        viewAs: {
          name: "shan"
        },
        position: "hs",
        prompt: "\u5C06\u4E00\u5F20\u6740\u5F53\u95EA\u4F7F\u7528\u6216\u6253\u51FA",
        check() {
          return 1;
        },
        viewAsFilter(player2) {
          if (!player2.countCards("hs", "sha")) {
            return false;
          }
        },
        ai: {
          respondShan: true,
          skillTagFilter(player2) {
            if (!player2.countCards("hs", "sha")) {
              return false;
            }
          },
          effect: {
            target(card, player2, target2, current) {
              if (get.tag(card, "respondShan") && current < 0) {
                return 0.6;
              }
            }
          }
        },
        sub: true
      }
    }
  },
  gzenyuan: {
    locked: true,
    audio: "xinenyuan",
    group: ["gzenyuan_gain", "gzenyuan_damage"],
    preHidden: true,
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player2, target2) {
          if (player2.hasSkillTag("jueqing", false, target2)) {
            return [1, -1.5];
          }
          if (!target2.hasFriend()) {
            return;
          }
          if (get.tag(card, "damage")) {
            return [1, 0, 0, -0.7];
          }
        }
      }
    },
    subSkill: {
      gain: {
        audio: "xinenyuan",
        trigger: { target: "useCardToTargeted" },
        forced: true,
        filter(event2, player2) {
          return event2.card.name == "tao" && event2.player != player2;
        },
        logTarget: "player",
        content() {
          trigger.player.draw();
        }
      },
      damage: {
        audio: "xinenyuan",
        trigger: { player: "damageEnd" },
        forced: true,
        filter(event2, player2) {
          return event2.source && event2.source != player2 && event2.num > 0;
        },
        content() {
          "step 0";
          player.logSkill("enyuan_damage", trigger.source);
          trigger.source.chooseCard("\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u624B\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B", "h").set("ai", function(card) {
            if (get.attitude(_status.event.player, _status.event.getParent().player) > 0) {
              return 11 - get.value(card);
            }
            return 7 - get.value(card);
          });
          "step 1";
          if (result.bool) {
            trigger.source.give(result.cards[0], player, "giveAuto");
          } else {
            trigger.source.loseHp();
          }
        }
      }
    }
  },
  gzjushou: {
    audio: "xinjushou",
    trigger: {
      player: "phaseJieshuBegin"
    },
    preHidden: true,
    content() {
      "step 0";
      var list = [], players = game.filterPlayer();
      for (var target2 of players) {
        if (target2.isUnseen()) {
          continue;
        }
        var add = true;
        for (var i of list) {
          if (i.isFriendOf(target2)) {
            add = false;
            break;
          }
        }
        if (add) {
          list.add(target2);
        }
      }
      event.num = list.length;
      player.draw(event.num);
      if (event.num > 2) {
        player.turnOver();
      }
      "step 1";
      player.chooseCard("h", true, "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u662F\u88C5\u5907\u724C\uFF0C\u5219\u4F60\u6539\u4E3A\u4F7F\u7528\u4E4B").set("ai", function(card) {
        if (get.type(card) == "equip") {
          return 5 - get.value(card);
        }
        return -get.value(card);
      }).set("filterCard", lib.filter.cardDiscardable);
      "step 2";
      if (result.bool && result.cards.length) {
        if (get.type(result.cards[0]) == "equip" && player.hasUseTarget(result.cards[0])) {
          player.chooseUseTarget(result.cards[0], true, "nopopup");
        } else {
          player.discard(result.cards[0]);
        }
      }
    }
  },
  new_duanliang: {
    subSkill: {
      off: {
        sub: true
      }
    },
    mod: {
      targetInRange(card, player2, target2) {
        if (card.name == "bingliang") {
          return true;
        }
      }
    },
    locked: false,
    audio: "duanliang1",
    audioname2: { gz_jun_caocao: "jianan_duanliang" },
    enable: "chooseToUse",
    filterCard(card) {
      if (get.type(card) != "basic" && get.type(card) != "equip") {
        return false;
      }
      return get.color(card) == "black";
    },
    filter(event2, player2) {
      if (player2.hasSkill("new_duanliang_off")) {
        return false;
      }
      return player2.countCards("hes", { type: ["basic", "equip"], color: "black" });
    },
    position: "hes",
    viewAs: {
      name: "bingliang"
    },
    onuse(result2, player2) {
      if (get.distance(player2, result2.targets[0]) > 2) {
        player2.addTempSkill("new_duanliang_off");
      }
    },
    prompt: "\u5C06\u4E00\u9ED1\u8272\u7684\u57FA\u672C\u724C\u6216\u88C5\u5907\u724C\u5F53\u5175\u7CAE\u5BF8\u65AD\u4F7F\u7528",
    check(card) {
      return 6 - get.value(card);
    },
    ai: {
      order: 9,
      basic: {
        order: 1,
        useful: 1,
        value: 4
      },
      result: {
        target(player2, target2) {
          if (target2.hasJudge("caomu")) {
            return 0;
          }
          return -1.5 / Math.sqrt(target2.countCards("h") + 1);
        }
      },
      tag: {
        skip: "phaseDraw"
      }
    }
  },
  new_shushen: {
    audio: "shushen",
    trigger: {
      player: "recoverAfter"
    },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      event.num = trigger.num || 1;
      "step 1";
      player.chooseTarget(get.prompt2("new_shushen"), function(card, player2, target2) {
        return target2 != player2;
      }).set("ai", function(target2) {
        return get.attitude(_status.event.player, target2);
      }).setHiddenSkill("new_shushen");
      "step 2";
      if (result.bool) {
        player.logSkill("new_shushen", result.targets);
        result.targets[0].draw();
        if (event.num > 1) {
          event.num--;
          event.goto(1);
        }
      }
    },
    ai: {
      threaten: 0.8,
      expose: 0.1
    }
  },
  new_luanji: {
    audio: "luanji",
    enable: "phaseUse",
    viewAs: {
      name: "wanjian"
    },
    filterCard(card, player2) {
      if (!player2.storage.new_luanji) {
        return true;
      }
      return !player2.storage.new_luanji.includes(get.suit(card));
    },
    selectCard: 2,
    position: "hs",
    filter(event2, player2) {
      return player2.countCards("hs", function(card) {
        return !player2.storage.new_luanji || !player2.storage.new_luanji.includes(get.suit(card));
      }) > 1;
    },
    check(card) {
      var player2 = _status.event.player;
      var targets2 = game.filterPlayer(function(current) {
        return player2.canUse("wanjian", current);
      });
      var num2 = 0;
      for (var i = 0; i < targets2.length; i++) {
        var eff = get.sgn(get.effect(targets2[i], { name: "wanjian" }, player2, player2));
        if (targets2[i].hp == 1) {
          eff *= 1.5;
        }
        num2 += eff;
      }
      if (!player2.needsToDiscard(-1)) {
        if (targets2.length >= 7) {
          if (num2 < 2) {
            return 0;
          }
        } else if (targets2.length >= 5) {
          if (num2 < 1.5) {
            return 0;
          }
        }
      }
      return 6 - get.value(card);
    },
    group: ["new_luanji_count", "new_luanji_reset", "new_luanji_respond"],
    subSkill: {
      reset: {
        trigger: {
          player: "phaseAfter"
        },
        silent: true,
        filter(event2, player2) {
          return player2.storage.new_luanji ? true : false;
        },
        content() {
          delete player.storage.new_luanji;
        },
        sub: true,
        forced: true,
        popup: false
      },
      count: {
        trigger: {
          player: "useCard"
        },
        silent: true,
        filter(event2) {
          return event2.skill == "new_luanji";
        },
        content() {
          if (!player.storage.new_luanji) {
            player.storage.new_luanji = [];
          }
          for (var i = 0; i < trigger.cards.length; i++) {
            player.storage.new_luanji.add(get.suit(trigger.cards[i]));
          }
        },
        sub: true,
        forced: true,
        popup: false
      },
      respond: {
        trigger: {
          global: "respond"
        },
        silent: true,
        filter(event2) {
          if (event2.player.isUnseen()) {
            return false;
          }
          return event2.getParent(2).skill == "new_luanji" && event2.player.isFriendOf(_status.currentPhase);
        },
        content() {
          trigger.player.draw();
        },
        sub: true,
        forced: true,
        popup: false
      }
    }
  },
  new_qingcheng: {
    audio: "qingcheng",
    enable: "phaseUse",
    filter(event2, player2) {
      return player2.countCards("he", { color: "black" }) && game.hasPlayer(function(current) {
        return current != player2 && !current.isUnseen(2);
      });
    },
    filterCard: {
      color: "black"
    },
    position: "he",
    filterTarget(card, player2, target2) {
      if (target2 == player2) {
        return false;
      }
      return !target2.isUnseen(2);
    },
    check(card) {
      return 6 - get.value(card, _status.event.player);
    },
    content() {
      "step 0";
      event.target = target;
      event.done = false;
      "step 1";
      if (get.is.jun(event.target)) {
        event._result = { control: "\u526F\u5C06" };
      } else {
        var choice = "\u4E3B\u5C06";
        var skills = lib.character[event.target.name2][3];
        for (var i = 0; i < skills.length; i++) {
          var info = get.info(skills[i]);
          if (info && info.ai && info.ai.maixie) {
            choice = "\u526F\u5C06";
            break;
          }
        }
        if (get.character(event.target.name, 3).includes("buqu")) {
          choice = "\u4E3B\u5C06";
        } else if (get.character(event.target.name2, 3).includes("buqu")) {
          choice = "\u526F\u5C06";
        }
        player.chooseControl("\u4E3B\u5C06", "\u526F\u5C06", function() {
          return _status.event.choice;
        }).set("prompt", "\u6697\u7F6E" + get.translation(event.target) + "\u7684\u4E00\u5F20\u6B66\u5C06\u724C").set("choice", choice);
      }
      "step 2";
      if (result.control == "\u4E3B\u5C06") {
        event.target.hideCharacter(0);
      } else {
        event.target.hideCharacter(1);
      }
      event.target.addTempSkill("qingcheng_ai");
      if (get.type(cards[0]) == "equip" && !event.done) {
        player.chooseTarget("\u662F\u5426\u6697\u7F6E\u4E00\u540D\u6B66\u5C06\u724C\u5747\u4E3A\u660E\u7F6E\u7684\u89D2\u8272\u7684\u4E00\u5F20\u6B66\u5C06\u724C\uFF1F", function(card, player2, target2) {
          return target2 != player2 && !target2.isUnseen(2);
        }).set("ai", function(target2) {
          return -get.attitude(_status.event.player, target2);
        });
      } else {
        event.finish();
      }
      "step 3";
      if (result.bool && result.targets && result.targets.length) {
        player.line(result.targets[0], "green");
        event.done = true;
        event.target = result.targets[0];
        event.goto(1);
      }
    },
    ai: {
      order: 8,
      result: {
        target(player2, target2) {
          if (target2.hp <= 0) {
            return -5;
          }
          if (player2.getStat().skill.new_qingcheng) {
            return 0;
          }
          if (!target2.hasSkillTag("maixie")) {
            return 0;
          }
          if (get.attitude(player2, target2) >= 0) {
            return 0;
          }
          if (player2.hasCard(function(card) {
            return get.tag(card, "damage") && player2.canUse(card, target2, true, true);
          })) {
            if (target2.maxHp > 3) {
              return -0.5;
            }
            return -1;
          }
          return 0;
        }
      }
    }
  },
  new_kongcheng: {
    group: ["new_kongcheng_gain", "new_kongcheng_got"],
    subSkill: {
      gain: {
        audio: "kongcheng",
        trigger: {
          player: "gainBefore"
        },
        filter(event2, player2) {
          return event2.source && event2.source != player2 && player2 != _status.currentPhase && !event2.bySelf && player2.countCards("h") == 0;
        },
        content() {
          trigger.name = "addToExpansion";
          trigger.setContent("addToExpansion");
          trigger.gaintag = ["new_kongcheng"];
          trigger.untrigger();
          trigger.trigger("addToExpansionBefore");
        },
        sub: true,
        forced: true
      },
      got: {
        trigger: {
          player: "phaseDrawBegin1"
        },
        filter(event2, player2) {
          return player2.getExpansions("new_kongcheng").length > 0;
        },
        content() {
          player.gain(player.getExpansions("new_kongcheng"), "draw");
        },
        sub: true,
        forced: true
      }
    },
    audio: "kongcheng",
    trigger: {
      target: "useCardToTarget"
    },
    forced: true,
    check(event2, player2) {
      return get.effect(event2.target, event2.card, event2.player, player2) < 0;
    },
    filter(event2, player2) {
      return player2.countCards("h") == 0 && (event2.card.name == "sha" || event2.card.name == "juedou");
    },
    content() {
      trigger.getParent().targets.remove(player);
    },
    ai: {
      effect: {
        target(card, player2, target2, current) {
          if (target2.countCards("h") == 0 && (card.name == "sha" || card.name == "juedou")) {
            return "zeroplayertarget";
          }
        }
      }
    },
    intro: {
      markcount: "expansion",
      mark(dialog, content, player2) {
        var content = player2.getExpansions("new_kongcheng");
        if (content && content.length) {
          if (player2 == game.me || player2.isUnderControl()) {
            dialog.addAuto(content);
          } else {
            return "\u5171\u6709" + get.cnNumber(content.length) + "\u5F20\u724C";
          }
        }
      },
      content(content, player2) {
        var content = player2.getExpansions("new_kongcheng");
        if (content && content.length) {
          if (player2 == game.me || player2.isUnderControl()) {
            return get.translation(content);
          }
          return "\u5171\u6709" + get.cnNumber(content.length) + "\u5F20\u724C";
        }
      }
    },
    onremove(player2, skill) {
      var cards2 = player2.getExpansions(skill);
      if (cards2.length) {
        player2.loseToDiscardpile(cards2);
      }
    }
  },
  new_keji: {
    audio: "keji",
    forced: true,
    trigger: {
      player: "phaseDiscardBegin"
    },
    filter(event2, player2) {
      var list = [];
      player2.getHistory("useCard", function(evt) {
        if (evt.isPhaseUsing(player2)) {
          var color = get.color(evt.card);
          if (color != "nocolor") {
            list.add(color);
          }
        }
      });
      return list.length <= 1;
    },
    check(event2, player2) {
      return player2.needsToDiscard();
    },
    content() {
      player.addTempSkill("keji_add", "phaseAfter");
    }
  },
  keji_add: {
    charlotte: true,
    mod: {
      maxHandcard(player2, num2) {
        return num2 + 4;
      }
    }
  },
  new_mouduan: {
    trigger: {
      player: "phaseJieshuBegin"
    },
    //priority:2,
    audio: "botu",
    filter(event2, player2) {
      var history = player2.getHistory("useCard");
      var suits = [];
      var types = [];
      for (var i = 0; i < history.length; i++) {
        var suit = get.suit(history[i].card);
        if (suit) {
          suits.add(suit);
        }
        types.add(get.type(history[i].card));
      }
      return suits.length >= 4 || types.length >= 3;
    },
    check(event2, player2) {
      return player2.canMoveCard(true);
    },
    content() {
      player.moveCard();
    }
  },
  new_longdan: {
    audio: "longdan_sha",
    audioname2: { gz_jun_liubei: "shouyue_longdan" },
    group: ["new_longdan_sha", "new_longdan_shan", "new_longdan_draw", "new_longdan_shamiss", "new_longdan_shanafter"],
    subSkill: {
      shanafter: {
        sub: true,
        audio: "longdan_sha",
        audioname2: { gz_jun_liubei: "shouyue_longdan" },
        trigger: {
          player: "useCard"
        },
        //priority:1,
        filter(event2, player2) {
          return event2.skill == "new_longdan_shan" && event2.getParent(2).name == "sha";
        },
        direct: true,
        content() {
          "step 0";
          player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u9F99\u80C6\u3011\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F", function(card, player2, target2) {
            return target2 != _status.event.source && target2 != player2 && target2.isDamaged();
          }).set("ai", function(target2) {
            return get.attitude(_status.event.player, target2);
          }).set("source", trigger.getParent(2).player);
          "step 1";
          if (result.bool && result.targets && result.targets.length) {
            player.logSkill("new_longdan", result.targets[0]);
            result.targets[0].recover();
          }
        }
      },
      shamiss: {
        sub: true,
        audio: "longdan_sha",
        audioname2: { gz_jun_liubei: "shouyue_longdan" },
        trigger: {
          player: "shaMiss"
        },
        direct: true,
        filter(event2, player2) {
          return event2.skill == "new_longdan_sha";
        },
        content() {
          "step 0";
          player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u9F99\u80C6\u3011\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F", function(card, player2, target2) {
            return target2 != _status.event.target && target2 != player2;
          }).set("ai", function(target2) {
            return -get.attitude(_status.event.player, target2);
          }).set("target", trigger.target);
          "step 1";
          if (result.bool && result.targets && result.targets.length) {
            player.logSkill("new_longdan", result.targets[0]);
            result.targets[0].damage();
          }
        }
      },
      draw: {
        trigger: {
          player: ["useCard", "respond"]
        },
        audio: "longdan_sha",
        audioname2: { gz_jun_liubei: "shouyue_longdan" },
        forced: true,
        locked: false,
        filter(event2, player2) {
          if (!get.zhu(player2, "shouyue")) {
            return false;
          }
          return event2.skill == "new_longdan_sha" || event2.skill == "new_longdan_shan";
        },
        content() {
          player.draw();
        },
        sub: true
      },
      sha: {
        audio: "longdan_sha",
        audioname2: { gz_jun_liubei: "shouyue_longdan" },
        enable: ["chooseToUse", "chooseToRespond"],
        filterCard: {
          name: "shan"
        },
        viewAs: {
          name: "sha"
        },
        position: "hs",
        viewAsFilter(player2) {
          if (!player2.countCards("hs", "shan")) {
            return false;
          }
        },
        prompt: "\u5C06\u4E00\u5F20\u95EA\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
        check() {
          return 1;
        },
        ai: {
          effect: {
            target(card, player2, target2, current) {
              if (get.tag(card, "respondSha") && current < 0) {
                return 0.6;
              }
            }
          },
          respondSha: true,
          skillTagFilter(player2) {
            if (!player2.countCards("hs", "shan")) {
              return false;
            }
          },
          order() {
            return get.order({ name: "sha" }) + 0.1;
          }
        },
        sub: true
      },
      shan: {
        audio: "longdan_sha",
        audioname2: { gz_jun_liubei: "shouyue_longdan" },
        enable: ["chooseToRespond", "chooseToUse"],
        filterCard: {
          name: "sha"
        },
        viewAs: {
          name: "shan"
        },
        position: "hs",
        prompt: "\u5C06\u4E00\u5F20\u6740\u5F53\u95EA\u4F7F\u7528\u6216\u6253\u51FA",
        check() {
          return 1;
        },
        viewAsFilter(player2) {
          if (!player2.countCards("hs", "sha")) {
            return false;
          }
        },
        ai: {
          respondShan: true,
          skillTagFilter(player2) {
            if (!player2.countCards("hs", "sha")) {
              return false;
            }
          },
          effect: {
            target(card, player2, target2, current) {
              if (get.tag(card, "respondShan") && current < 0) {
                return 0.6;
              }
            }
          }
        },
        sub: true
      }
    }
  },
  gzpaoxiao: {
    audio: "paoxiao",
    audioname2: { gz_jun_liubei: "shouyue_paoxiao" },
    trigger: {
      player: "useCard"
    },
    filter(event2, player2) {
      if (_status.currentPhase != player2) {
        return false;
      }
      if (event2.card.name != "sha") {
        return false;
      }
      var history = player2.getHistory("useCard", function(evt) {
        return evt.card.name == "sha";
      });
      return history && history.indexOf(event2) == 1;
    },
    forced: true,
    preHidden: true,
    content() {
      player.draw();
    },
    mod: {
      cardUsable(card, player2, num2) {
        if (card.name == "sha") {
          return Infinity;
        }
      }
    },
    ai: {
      unequip: true,
      skillTagFilter(player2, tag, arg) {
        if (!get.zhu(player2, "shouyue")) {
          return false;
        }
        if (arg && arg.name == "sha") {
          return true;
        }
        return false;
      }
    }
  },
  new_kurou: {
    audio: "rekurou",
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    check(card) {
      return 8 - get.value(card);
    },
    position: "he",
    content() {
      player.loseHp();
      player.draw(3);
      player.addTempSkill("kurou_effect", "phaseAfter");
    },
    ai: {
      order: 8,
      result: {
        player(player2) {
          if (player2.hp <= 2) {
            return player2.countCards("h") == 0 ? 1 : 0;
          }
          if (player2.countCards("h", { name: "sha", color: "red" })) {
            return 1;
          }
          return player2.countCards("h") <= player2.hp ? 1 : 0;
        }
      }
    }
  },
  kurou_effect: {
    mod: {
      cardUsable(card, player2, num2) {
        if (card.name == "sha") {
          return num2 + 1;
        }
      }
    }
  },
  new_chuli: {
    audio: "chulao",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player2, target2) {
      if (player2 == target2) {
        return false;
      }
      for (var i = 0; i < ui.selected.targets.length; i++) {
        if (ui.selected.targets[i].isFriendOf(target2)) {
          return false;
        }
      }
      return target2.countCards("he") > 0;
    },
    filter(event2, player2) {
      return player2.countCards("he") > 0;
    },
    filterCard: true,
    position: "he",
    selectTarget: [1, 3],
    check(card) {
      if (get.suit(card) == "spade") {
        return 8 - get.value(card);
      }
      return 5 - get.value(card);
    },
    async contentBefore(event2, trigger2, player2) {
      const { cards: cards2 } = event2;
      const evt = event2.getParent();
      evt.draw = [];
      if (get.suit(cards2[0]) == "spade") {
        evt.draw.push(player2);
      }
    },
    async content(event2, trigger2, player2) {
      const { target: target2 } = event2;
      const result2 = await player2.discardPlayerCard(target2, "he", true).forResult();
      if (result2.bool) {
        if (get.suit(result2.cards[0]) == "spade") {
          event2.getParent().draw.push(target2);
        }
      }
    },
    async contentAfter(event2, trigger2, player2) {
      const list = event2.getParent().draw;
      if (!list.length) {
        return;
      } else {
        await game.asyncDraw(list);
      }
      await game.delay();
    },
    ai: {
      result: {
        target: -1
      },
      tag: {
        discard: 1,
        lose: 1,
        loseCard: 1
      },
      threaten: 1.2,
      order: 3
    }
  },
  baka_hunshang: {
    skillAnimation: true,
    animationColor: "wood",
    audio: "hunzi",
    preHidden: true,
    derivation: ["baka_yingzi", "baka_yinghun"],
    viceSkill: true,
    init(player2) {
      if (player2.checkViceSkill("baka_hunshang") && !player2.viceChanged) {
        player2.removeMaxHp();
      }
    },
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event2, player2) {
      return player2.hp <= 1;
    },
    forced: true,
    locked: false,
    //priority:3,
    content() {
      player.addTempSkills(["baka_yingzi", "baka_yinghun"]);
    },
    ai: {
      threaten(player2, target2) {
        if (target2.hp == 1) {
          return 2;
        }
        return 0.5;
      },
      maixie: true,
      effect: {
        target(card, player2, target2) {
          if (!target2.hasFriend()) {
            return;
          }
          if (get.tag(card, "damage") == 1 && target2.hp == 2 && !target2.isTurnedOver() && _status.currentPhase != target2 && get.distance(_status.currentPhase, target2, "absolute") <= 3) {
            return [0.5, 1];
          }
        }
      }
    }
  },
  baka_yinghun: {
    inherit: "yinghun",
    audio: "yinghun_sunce"
  },
  baka_yingzi: {
    mod: {
      maxHandcardBase(player2, num2) {
        return player2.maxHp;
      }
    },
    audio: "reyingzi_sunce",
    trigger: {
      player: "phaseDrawBegin2"
    },
    frequent: true,
    filter(event2) {
      return !event2.numFixed;
    },
    content() {
      trigger.num++;
    },
    ai: {
      threaten: 1.3
    }
  },
  gzyiji: {
    audio: "yiji",
    trigger: {
      player: "damageEnd"
    },
    frequent: true,
    preHidden: true,
    content() {
      "step 0";
      event.cards = game.cardsGotoOrdering(get.cards(2)).cards;
      "step 1";
      if (_status.connectMode) {
        game.broadcastAll(function() {
          _status.noclearcountdown = true;
        });
      }
      event.given_map = {};
      "step 2";
      if (event.cards.length > 1) {
        player.chooseCardButton("\u9057\u8BA1\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C", true, event.cards, [1, event.cards.length]).set("ai", function(button) {
          if (ui.selected.buttons.length == 0) {
            return 1;
          }
          return 0;
        });
      } else if (event.cards.length == 1) {
        event._result = { links: event.cards.slice(0), bool: true };
      } else {
        event.finish();
      }
      "step 3";
      if (result.bool) {
        event.cards.removeArray(result.links);
        event.togive = result.links.slice(0);
        player.chooseTarget("\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(result.links), true).set("ai", function(target2) {
          var att = get.attitude(_status.event.player, target2);
          if (_status.event.enemy) {
            return -att;
          } else if (att > 0) {
            return att / (1 + target2.countCards("h"));
          } else {
            return att / 100;
          }
        }).set("enemy", get.value(event.togive[0], player, "raw") < 0);
      }
      "step 4";
      if (result.targets.length) {
        var id = result.targets[0].playerid, map = event.given_map;
        if (!map[id]) {
          map[id] = [];
        }
        map[id].addArray(event.togive);
      }
      if (cards.length > 0) {
        event.goto(2);
      }
      "step 5";
      if (_status.connectMode) {
        game.broadcastAll(function() {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      var list = [];
      for (var i in event.given_map) {
        var source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
        player.line(source, "green");
        list.push([source, event.given_map[i]]);
      }
      game.loseAsync({
        gain_list: list,
        giver: player,
        animate: "draw"
      }).setContent("gaincardMultiple");
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player2, target2) {
          if (get.tag(card, "damage")) {
            if (player2.hasSkillTag("jueqing", false, target2)) {
              return [1, -2];
            }
            if (!target2.hasFriend()) {
              return;
            }
            var num2 = 1;
            if (get.attitude(player2, target2) > 0) {
              if (player2.needsToDiscard()) {
                num2 = 0.7;
              } else {
                num2 = 0.5;
              }
            }
            if (target2.hp >= 4) {
              return [1, num2 * 2];
            }
            if (target2.hp == 3) {
              return [1, num2 * 1.5];
            }
            if (target2.hp == 2) {
              return [1, num2 * 0.5];
            }
          }
        }
      }
    }
  },
  gzjieming: {
    audio: "jieming",
    trigger: {
      player: "damageEnd"
    },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      player.chooseTarget(get.prompt("gzjieming"), "\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u8865\u81F3X\u5F20\uFF08X\u4E3A\u5176\u4F53\u529B\u4E0A\u9650\u4E14\u81F3\u591A\u4E3A5\uFF09", function(card, player2, target2) {
        return true;
      }).set("ai", function(target2) {
        var att = get.attitude(_status.event.player, target2);
        if (att > 2) {
          return Math.max(0, Math.min(5, target2.maxHp) - target2.countCards("h"));
        }
        return att / 3;
      }).setHiddenSkill("gzjieming");
      "step 1";
      if (result.bool) {
        player.logSkill("gzjieming", result.targets);
        for (var i = 0; i < result.targets.length; i++) {
          var num2 = Math.min(5, result.targets[i].maxHp) - result.targets[i].countCards("h");
          if (num2 > 0) {
            result.targets[i].draw(num2);
          }
        }
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player2, target2, current) {
          if (get.tag(card, "damage") && target2.hp > 1) {
            if (player2.hasSkillTag("jueqing", false, target2)) {
              return [1, -2];
            }
            var max = 0;
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
              if (get.attitude(target2, players[i]) > 0) {
                max = Math.max(Math.min(5, players[i].hp) - players[i].countCards("h"), max);
              }
            }
            switch (max) {
              case 0:
                return 2;
              case 1:
                return 1.5;
              case 2:
                return [1, 2];
              default:
                return [0, max];
            }
          }
          if ((card.name == "tao" || card.name == "caoyao") && target2.hp > 1 && target2.countCards("h") <= target2.hp) {
            return [0, 0];
          }
        }
      }
    }
  },
  gzfangzhu: {
    audio: "fangzhu",
    trigger: {
      player: "damageEnd"
    },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      player.chooseTarget(get.prompt2("gzfangzhu"), function(card, player2, target3) {
        return player2 != target3;
      }).setHiddenSkill("gzfangzhu").ai = function(target3) {
        if (target3.hasSkillTag("noturn")) {
          return 0;
        }
        var player2 = _status.event.player, att = get.attitude(player2, target3);
        if (att == 0) {
          return 0;
        }
        if (att > 0) {
          if (target3.isTurnedOver()) {
            return 1e3 - target3.countCards("h");
          }
          return -1;
        } else {
          if (target3.isTurnedOver()) {
            return -1;
          }
          if (player2.getDamagedHp() >= 3) {
            return -1;
          }
          return target3.countCards("h") + 1;
        }
      };
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        event.target = target2;
        player.logSkill("gzfangzhu", target2);
        var num2 = player.getDamagedHp();
        if (num2 > 0) {
          target2.chooseToDiscard("he", num2, "\u653E\u9010\uFF1A\u5F03\u7F6E" + get.cnNumber(num2) + "\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B", "\u6216\u8005\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u4E0D\u5F03\u724C\uFF0C\u6539\u4E3A\u6478" + get.cnNumber(num2) + "\u5F20\u724C\u5E76\u53E0\u7F6E").set("ai", function(card) {
            var player2 = _status.event.player;
            if (player2.isTurnedOver()) {
              return -1;
            }
            return player2.hp * player2.hp - Math.max(1, get.value(card));
          });
        } else {
          target2.turnOver();
          event.finish();
        }
      } else {
        event.finish();
      }
      "step 2";
      if (result.bool) {
        target2.loseHp();
      } else {
        target2.draw(player.getDamagedHp());
        target2.turnOver();
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player2, target2) {
          if (get.tag(card, "damage")) {
            if (player2.hasSkillTag("jueqing", false, target2)) {
              return [1, -2];
            }
            if (target2.hp <= 1) {
              return;
            }
            if (!target2.hasFriend()) {
              return;
            }
            var hastarget = false;
            var turnfriend = false;
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
              if (get.attitude(target2, players[i]) < 0 && !players[i].isTurnedOver()) {
                hastarget = true;
              }
              if (get.attitude(target2, players[i]) > 0 && players[i].isTurnedOver()) {
                hastarget = true;
                turnfriend = true;
              }
            }
            if (get.attitude(player2, target2) > 0 && !hastarget) {
              return;
            }
            if (turnfriend || target2.hp == target2.maxHp) {
              return [0.5, 1];
            }
            if (target2.hp > 1) {
              return [1, 0.5];
            }
          }
        }
      }
    }
  },
  fengyin_main: {
    init(player2, skill) {
      player2.addSkillBlocker(skill);
    },
    onremove(player2, skill) {
      player2.removeSkillBlocker(skill);
    },
    charlotte: true,
    skillBlocker(skill, player2) {
      return lib.character[player2.name1][3].includes(skill) && !lib.skill[skill].charlotte && !get.is.locked(skill, player2);
    },
    mark: true,
    marktext: "\u4E3B",
    intro: {
      content(storage, player2, skill) {
        var list = player2.getSkills(null, null, false).filter(function(i) {
          return lib.skill.fengyin_main.skillBlocker(i, player2);
        });
        if (list.length) {
          return "\u5931\u6548\u6280\u80FD\uFF1A" + get.translation(list);
        }
        return "\u65E0\u5931\u6548\u6280\u80FD";
      }
    }
  },
  fengyin_vice: {
    init(player2, skill) {
      player2.addSkillBlocker(skill);
    },
    onremove(player2, skill) {
      player2.removeSkillBlocker(skill);
    },
    charlotte: true,
    skillBlocker(skill, player2) {
      return lib.character[player2.name2][3].includes(skill) && !lib.skill[skill].charlotte && !get.is.locked(skill, player2);
    },
    mark: true,
    marktext: "\u526F",
    intro: {
      content(storage, player2, skill) {
        var list = player2.getSkills(null, null, false).filter(function(i) {
          return lib.skill.fengyin_vice.skillBlocker(i, player2);
        });
        if (list.length) {
          return "\u5931\u6548\u6280\u80FD\uFF1A" + get.translation(list);
        }
        return "\u65E0\u5931\u6548\u6280\u80FD";
      }
    }
  },
  new_tieji: {
    audio: "retieji",
    audioname2: { gz_jun_liubei: "shouyue_tieji" },
    trigger: {
      player: "useCardToPlayered"
    },
    check(event2, player2) {
      return get.attitude(player2, event2.target) < 0;
    },
    filter(event2) {
      return event2.card.name == "sha";
    },
    logTarget: "target",
    content() {
      "step 0";
      var target2 = trigger.target;
      var controls = [];
      if (get.zhu(player, "shouyue")) {
        if (!target2.isUnseen(0)) {
          target2.addTempSkill("fengyin_main");
        }
        if (!target2.isUnseen(1)) {
          target2.addTempSkill("fengyin_vice");
        }
        event.goto(2);
      }
      if (!target2.isUnseen(0) && !target2.hasSkill("fengyin_main")) {
        controls.push("\u4E3B\u5C06");
      }
      if (!target2.isUnseen(1) && !target2.hasSkill("fengyin_vice")) {
        controls.push("\u526F\u5C06");
      }
      if (controls.length > 0) {
        if (controls.length == 1) {
          event._result = { control: controls[0] };
        } else {
          player.chooseControl(controls).set("ai", function() {
            var choice = "\u4E3B\u5C06";
            var skills = lib.character[target2.name2][3];
            for (var i = 0; i < skills.length; i++) {
              var info = get.info(skills[i]);
              if (info && info.ai && info.ai.maixie) {
                choice = "\u526F\u5C06";
                break;
              }
            }
            return choice;
          }).set("prompt", "\u8BF7\u9009\u62E9\u4E00\u4E2A\u6B66\u5C06\u724C\uFF0C\u4EE4" + get.translation(target2) + "\u8BE5\u6B66\u5C06\u724C\u4E0A\u7684\u975E\u9501\u5B9A\u6280\u5168\u90E8\u5931\u6548\u3002");
        }
      } else {
        event.goto(2);
      }
      "step 1";
      if (result.control) {
        player.popup(result.control, "fire");
        var target2 = trigger.target;
        if (result.control == "\u4E3B\u5C06") {
          target2.addTempSkill("fengyin_main");
        } else {
          target2.addTempSkill("fengyin_vice");
        }
      }
      "step 2";
      player.judge(function() {
        return 0;
      });
      "step 3";
      var suit = get.suit(result.card);
      var target2 = trigger.target;
      var num2 = target2.countCards("h", "shan");
      target2.chooseToDiscard("\u8BF7\u5F03\u7F6E\u4E00\u5F20" + get.translation(suit) + "\u724C\uFF0C\u5426\u5219\u4E0D\u80FD\u4F7F\u7528\u95EA\u62B5\u6D88\u6B64\u6740", "he", function(card) {
        return get.suit(card) == _status.event.suit;
      }).set("ai", function(card) {
        var num3 = _status.event.num;
        if (num3 == 0) {
          return 0;
        }
        if (card.name == "shan") {
          return num3 > 1 ? 2 : 0;
        }
        return 8 - get.value(card);
      }).set("num", num2).set("suit", suit);
      "step 4";
      if (result && !result.bool) {
        trigger.getParent().directHit.add(trigger.target);
      }
    }
  },
  hmkyuanyu: {
    audio: "zongkui",
    trigger: {
      player: "damageBegin4"
    },
    forced: true,
    preHidden: true,
    check(event2, player2) {
      return true;
    },
    filter(event2, player2) {
      if (event2.num <= 0 || !event2.source) {
        return false;
      }
      var n1 = player2.getNext();
      var p1 = player2.getPrevious();
      if (event2.source != n1 && event2.source != p1) {
        return true;
      }
    },
    content() {
      trigger.cancel();
    },
    ai: {
      effect: {
        target(card, player2, target2) {
          if (player2.hasSkillTag("jueqing", false, target2)) {
            return;
          }
          if (player2 == target2.getNext() || player2 == target2.getPrevious()) {
            return;
          }
          if (get.tag(card, "damage")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  hmkguishu: {
    audio: "bmcanshi",
    enable: "phaseUse",
    filter(event2, player2) {
      return player2.countCards("hs", { suit: "spade" }) > 0;
    },
    init(player2) {
      if (!player2.storage.hmkguishu) {
        player2.storage.hmkguishu = 0;
      }
    },
    chooseButton: {
      dialog(event2, player2) {
        var list = ["yuanjiao", "zhibi"];
        for (var i = 0; i < list.length; i++) {
          list[i] = ["\u9526\u56CA", "", list[i]];
        }
        return ui.create.dialog("\u9B3C\u672F", [list, "vcard"]);
      },
      filter(button, player2) {
        var name = button.link[2];
        if (player2.storage.hmkguishu == 1 && name == "yuanjiao") {
          return false;
        }
        if (player2.storage.hmkguishu == 2 && name == "zhibi") {
          return false;
        }
        return lib.filter.filterCard({ name }, player2, _status.event.getParent());
      },
      check(button) {
        var player2 = _status.event.player;
        if (button.link == "yuanjiao") {
          return 3;
        }
        if (button.link == "zhibi") {
          if (player2.countCards("hs", { suit: "spade" }) > 2) {
            return 1;
          }
          return 0;
        }
      },
      backup(links, player2) {
        return {
          audio: "bmcanshi",
          filterCard(card, player3) {
            return get.suit(card) == "spade";
          },
          position: "hs",
          selectCard: 1,
          popname: true,
          ai(card) {
            return 6 - get.value(card);
          },
          viewAs: { name: links[0][2] },
          onuse(result2, player3) {
            player3.logSkill("hmkguishu");
            if (result2.card.name == "yuanjiao") {
              player3.storage.hmkguishu = 1;
            } else {
              player3.storage.hmkguishu = 2;
            }
          }
        };
      },
      prompt(links, player2) {
        return "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C" + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: {
      order: 4,
      result: {
        player(player2) {
          return 2;
        }
      },
      threaten: 1.6
    }
  },
  _mingzhisuodingji: {
    mode: ["guozhan"],
    enable: "phaseUse",
    filter(event2, player2) {
      if (player2.hasSkillTag("nomingzhi", false, null, true)) {
        return false;
      }
      var bool = false;
      var skillm = lib.character[player2.name1][3];
      var skillv = lib.character[player2.name2][3];
      if (player2.isUnseen(0)) {
        for (var i = 0; i < skillm.length; i++) {
          if (get.is.locked(skillm[i])) {
            bool = true;
          }
        }
      }
      if (player2.isUnseen(1)) {
        for (var i = 0; i < skillv.length; i++) {
          if (get.is.locked(skillv[i])) {
            bool = true;
          }
        }
      }
      return bool;
    },
    popup: false,
    content() {
      "step 0";
      var choice = [];
      var skillm = lib.character[player.name1][3];
      var skillv = lib.character[player.name2][3];
      if (player.isUnseen(0)) {
        for (var i = 0; i < skillm.length; i++) {
          if (get.is.locked(skillm[i]) && !choice.includes("\u660E\u7F6E\u4E3B\u5C06")) {
            choice.push("\u660E\u7F6E\u4E3B\u5C06");
          }
        }
      }
      if (player.isUnseen(1)) {
        for (var i = 0; i < skillv.length; i++) {
          if (get.is.locked(skillv[i]) && !choice.includes("\u660E\u7F6E\u526F\u5C06")) {
            choice.push("\u660E\u7F6E\u526F\u5C06");
          }
        }
      }
      if (choice.length == 2) {
        choice.push("\u5168\u90E8\u660E\u7F6E");
      }
      player.chooseControl(choice);
      "step 1";
      if (result.control) {
        switch (result.control) {
          case "\u53D6\u6D88":
            break;
          case "\u660E\u7F6E\u4E3B\u5C06":
            player.showCharacter(0);
            break;
          case "\u660E\u7F6E\u526F\u5C06":
            player.showCharacter(1);
            break;
          case "\u5168\u90E8\u660E\u7F6E":
            player.showCharacter(2);
            break;
        }
      }
    },
    ai: {
      order: 11,
      result: {
        player: -99
      }
    }
  },
  /*----分界线----*/
  _viewnext: {
    trigger: {
      global: "gameDrawBefore"
    },
    silent: true,
    popup: false,
    forced: true,
    filter() {
      if (_status.connectMode && !lib.configOL.viewnext) {
        return false;
      } else if (!_status.connectMode && !get.config("viewnext")) {
        return false;
      }
      return game.players.length > 1;
    },
    content() {
      var target2 = player.getNext();
      player.viewCharacter(target2, 1);
    }
  },
  _aozhan_judge: {
    trigger: {
      player: "phaseBefore"
    },
    forced: true,
    priority: 22,
    filter(event2, player2) {
      if (get.mode() != "guozhan") {
        return false;
      }
      if (_status.connectMode && !lib.configOL.aozhan) {
        return false;
      } else if (!_status.connectMode && !get.config("aozhan")) {
        return false;
      }
      if (_status._aozhan) {
        return false;
      }
      if (game.players.length > 4) {
        return false;
      }
      if (game.players.length > 3 && game.players.length + game.dead.length <= 7) {
        return false;
      }
      for (var i = 0; i < game.players.length; i++) {
        for (var j = i + 1; j < game.players.length; j++) {
          if (game.players[i].isFriendOf(game.players[j])) {
            return false;
          }
        }
      }
      return true;
    },
    content() {
      var color = get.groupnature(player.group, "raw");
      if (player.isUnseen()) {
        color = "fire";
      }
      player.$fullscreenpop("\u93D6\u6218\u6A21\u5F0F", color);
      game.broadcastAll(function() {
        _status._aozhan = true;
        ui.aozhan = ui.create.div(".touchinfo.left", ui.window);
        ui.aozhan.innerHTML = "\u93D6\u6218\u6A21\u5F0F";
        if (ui.time3) {
          ui.time3.style.display = "none";
        }
        ui.aozhanInfo = ui.create.system("\u93D6\u6218\u6A21\u5F0F", null, true);
        lib.setPopped(
          ui.aozhanInfo,
          function() {
            var uiintro = ui.create.dialog("hidden");
            uiintro.add("\u93D6\u6218\u6A21\u5F0F");
            var list = ["\u5F53\u6E38\u620F\u4E2D\u4EC5\u5269\u56DB\u540D\u6216\u66F4\u5C11\u89D2\u8272\u65F6\uFF08\u4E03\u4EBA\u4EE5\u4E0B\u6E38\u620F\u65F6\u6539\u4E3A\u4E09\u540D\u6216\u66F4\u5C11\uFF09\uFF0C\u82E5\u6B64\u65F6\u5168\u573A\u6CA1\u6709\u8D85\u8FC7\u4E00\u540D\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\uFF0C\u5219\u4ECE\u4E00\u4E2A\u65B0\u7684\u56DE\u5408\u5F00\u59CB\uFF0C\u6E38\u620F\u8FDB\u5165\u93D6\u6218\u6A21\u5F0F\u76F4\u81F3\u6E38\u620F\u7ED3\u675F\u3002", "\u5728\u93D6\u6218\u6A21\u5F0F\u4E0B\uFF0C\u4EFB\u4F55\u89D2\u8272\u5747\u4E0D\u662F\u975E\u8F6C\u5316\u7684\u3010\u6843\u3011\u7684\u5408\u6CD5\u76EE\u6807\u3002\u3010\u6843\u3011\u53EF\u4EE5\u88AB\u5F53\u505A\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002", "\u8FDB\u5165\u93D6\u6218\u6A21\u5F0F\u540E\uFF0C\u5373\u4F7F\u4E4B\u540E\u6709\u4E24\u540D\u6216\u8005\u66F4\u591A\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u51FA\u73B0\uFF0C\u4ECD\u7136\u4E0D\u4F1A\u53D6\u6D88\u93D6\u6218\u6A21\u5F0F\u3002"];
            var intro = '<ul style="text-align:left;margin-top:0;width:450px">';
            for (var i = 0; i < list.length; i++) {
              intro += "<li>" + list[i];
            }
            intro += "</ul>";
            uiintro.add('<div class="text center">' + intro + "</div>");
            var ul = uiintro.querySelector("ul");
            if (ul) {
              ul.style.width = "180px";
            }
            uiintro.add(ui.create.div(".placeholder"));
            return uiintro;
          },
          250
        );
        game.playBackgroundMusic();
        lib.init.sheet(`
					.card[data-card-name = "tao"]>.image {
						background-image: url(${lib.assetURL}image/card/gz_aozhantao.png) !important;
					}
				`);
      });
      game.addGlobalSkill("aozhan");
    }
  },
  _guozhan_marks: {
    ruleSkill: true,
    enable: "phaseUse",
    filter(event2, player2) {
      return ["yexinjia", "xianqu", "yinyang", "zhulianbihe"].some((mark) => player2.hasMark(`${mark}_mark`));
    },
    chooseButton: {
      dialog(event2, player2) {
        return ui.create.dialog("###\u56FD\u6218\u6807\u8BB0###\u5F03\u7F6E\u4E00\u679A\u5BF9\u5E94\u7684\u6807\u8BB0\uFF0C\u53D1\u52A8\u5176\u5BF9\u5E94\u7684\u6548\u679C");
      },
      chooseControl(event2, player2) {
        const list = [], bool = player2.hasMark("yexinjia_mark");
        if (bool || player2.hasMark("xianqu_mark")) {
          list.push("\u5148\u9A71");
        }
        if (bool || player2.hasMark("zhulianbihe_mark")) {
          list.push("\u73E0\u8054(\u6478\u724C)");
          if (event2.filterCard({ name: "tao", isCard: true }, player2, event2)) {
            list.push("\u73E0\u8054(\u6843)");
          }
        }
        if (bool || player2.hasMark("yinyang_mark")) {
          list.push("\u9634\u9633\u9C7C");
        }
        list.push("cancel2");
        return list;
      },
      check() {
        const player2 = get.player(), bool = player2.hasMark("yexinjia_mark"), evt = get.event().getParent();
        if ((bool || player2.hasMark("xianqu_mark")) && !player2.hasSkillTag("keepXianqu", false, null, true) && 4 - player2.countCards("h") > 1) {
          return "\u5148\u9A71";
        }
        if (bool || player2.hasMark("zhulianbihe_mark")) {
          if (evt.filterCard({ name: "tao", isCard: true }, player2, evt) && get.effect_use(player2, { name: "tao" }, player2) > 0) {
            return "\u73E0\u8054(\u6843)";
          }
          if (player2.getHandcardLimit() - player2.countCards("h") > 1 && !game.hasPlayer(function(current) {
            return current != player2 && current.isFriendOf(player2) && current.hp + current.countCards("h", "shan") <= 2;
          })) {
            return "\u73E0\u8054(\u6478\u724C)";
          }
        }
        if (player2.hasMark("yinyang_mark") && player2.getHandcardLimit() - player2.countCards("h") > 0) {
          return "\u9634\u9633\u9C7C";
        }
        return "cancel2";
      },
      backup(result2, player2) {
        switch (result2.control) {
          case "\u73E0\u8054(\u6843)":
            return get.copy(lib.skill._zhulianbihe_mark_tao);
          case "\u73E0\u8054(\u6478\u724C)":
            return {
              async content(event2, trigger2, player3) {
                await player3.draw(2);
                player3.removeMark(player3.hasMark("zhulianbihe_mark") ? "zhulianbihe_mark" : "yexinjia_mark", 1);
              }
            };
          case "\u9634\u9633\u9C7C":
            return {
              async content(event2, trigger2, player3) {
                await player3.draw();
                player3.removeMark(player3.hasMark("yinyang_mark") ? "yinyang_mark" : "yexinjia_mark", 1);
              }
            };
          case "\u5148\u9A71":
            return { content: lib.skill.xianqu_mark.content };
        }
      }
    },
    ai: {
      order: 1,
      result: { player: 1 }
    }
  },
  xianqu_mark: {
    intro: { content: "\u25C7\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6B64\u6807\u8BB0\uFF0C\u7136\u540E\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20\u5E76\u89C2\u770B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u6B66\u5C06\u724C\u3002" },
    async content(event2, trigger2, player2) {
      var _a;
      player2.removeMark(player2.hasMark("xianqu_mark") ? "xianqu_mark" : "yexinjia_mark", 1);
      await player2.drawTo(4);
      if (game.hasPlayer((current) => {
        return current != player2 && current.isUnseen(2);
      })) {
        let result2 = await player2.chooseTarget("\u662F\u5426\u89C2\u770B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u6697\u7F6E\u6B66\u5C06\u724C\uFF1F", (card, player3, target2) => {
          return target2 != player3 && target2.isUnseen(2);
        }).set("ai", (target2) => {
          const player3 = get.player();
          if (target2.isUnseen()) {
            const next = player3.getNext();
            if (target2 != next) {
              return 10;
            }
            return 9;
          }
          return -get.attitude(player3, target2);
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2 == null ? void 0 : result2.targets) == null ? void 0 : _a.length)) {
          const [target2] = result2.targets;
          const controls = [];
          if (target2.isUnseen(0)) {
            controls.push("\u4E3B\u5C06");
          }
          if (target2.isUnseen(1)) {
            controls.push("\u526F\u5C06");
          }
          if (!controls.length) {
            return;
          }
          player2.line(target2, "green");
          result2 = controls.length == 1 ? { control: controls[0] } : await player2.chooseControl(controls).forResult();
          if (!(result2 == null ? void 0 : result2.control)) {
            return;
          }
          await player2.viewCharacter(target2, result2.control == "\u4E3B\u5C06" ? 0 : 1);
        } else {
          player2.removeSkill("xianqu_mark");
        }
      }
    }
  },
  zhulianbihe_mark: {
    intro: { content: "\u25C7\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6B64\u6807\u8BB0\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002<br>\u25C7\u4F60\u53EF\u4EE5\u5C06\u6B64\u6807\u8BB0\u5F53\u505A\u3010\u6843\u3011\u4F7F\u7528\u3002" }
  },
  yinyang_mark: {
    intro: { content: "\u25C7\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6B64\u6807\u8BB0\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002<br>\u25C7\u5F03\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6B64\u6807\u8BB0\uFF0C\u7136\u540E\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+2\u3002" }
  },
  _zhulianbihe_mark_tao: {
    ruleSkill: true,
    enable: "chooseToUse",
    viewAsFilter(player2) {
      return ["yexinjia_mark", "zhulianbihe_mark"].some((mark) => player2.hasMark(mark));
    },
    viewAs: {
      name: "tao",
      isCard: true
    },
    filterCard: () => false,
    selectCard: -1,
    async precontent(event2, trigger2, player2) {
      player2.removeMark(player2.hasMark("zhulianbihe_mark") ? "zhulianbihe_mark" : "yexinjia_mark", 1);
    }
  },
  _yinyang_mark_add: {
    ruleSkill: true,
    trigger: { player: "phaseDiscardBegin" },
    filter(event2, player2) {
      return ["yexinjia_mark", "yinyang_mark"].some((mark) => player2.hasMark(mark)) && player2.needsToDiscard();
    },
    prompt(event2, player2) {
      return `\u662F\u5426\u5F03\u7F6E\u4E00\u679A\u3010${player2.hasMark("yinyang_mark") ? "\u9634\u9633\u9C7C" : "\u91CE\u5FC3\u5BB6"}\u3011\u6807\u8BB0\uFF0C\u4F7F\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+2\uFF1F`;
    },
    async content(event2, trigger2, player2) {
      player2.addTempSkill("yinyang_add", "phaseAfter");
      player2.removeMark(player2.hasMark("yinyang_mark") ? "yinyang_mark" : "yexinjia_mark", 1);
    }
  },
  yinyang_add: {
    charlotte: true,
    mod: {
      maxHandcard(player2, num2) {
        return num2 + 2;
      }
    }
  },
  yexinjia_mark: {
    intro: {
      content: "\u25C7\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6B64\u6807\u8BB0\uFF0C\u5E76\u53D1\u52A8\u3010\u5148\u9A71\u3011\u6807\u8BB0\u6216\u3010\u73E0\u8054\u74A7\u5408\u3011\u6807\u8BB0\u6216\u3010\u9634\u9633\u9C7C\u3011\u6807\u8BB0\u7684\u6548\u679C\u3002"
    }
  },
  yexinjia_friend: {
    marktext: "\u76DF",
    intro: {
      name: "\u7ED3\u76DF",
      content: "\u5DF2\u7ECF\u4E0E$\u7ED3\u6210\u8054\u76DF"
    }
  },
  /*----分界线----*/
  _lianheng: {
    mode: ["guozhan"],
    enable: "phaseUse",
    usable: 1,
    prompt: "\u5C06\u81F3\u591A\u4E09\u5F20\u53EF\u5408\u7EB5\u7684\u724C\u4EA4\u7ED9\u4E00\u540D\u4E0E\u4F60\u52BF\u529B\u4E0D\u540C\u7684\u89D2\u8272\uFF0C\u6216\u672A\u786E\u5B9A\u52BF\u529B\u7684\u89D2\u8272\uFF0C\u82E5\u4F60\u4EA4\u7ED9\u4E0E\u4F60\u52BF\u529B\u4E0D\u540C\u7684\u89D2\u8272\uFF0C\u5219\u4F60\u6478\u7B49\u91CF\u7684\u724C",
    filter(event2, player2) {
      return player2.hasCard(function(card) {
        return card.hasTag("lianheng") || card.hasGaintag("_lianheng");
      }, "h");
    },
    filterCard(card) {
      if (get.itemtype(card) != "card") {
        return false;
      }
      return card.hasTag("lianheng") || card.hasGaintag("_lianheng");
    },
    filterTarget(card, player2, target2) {
      if (target2 == player2) {
        return false;
      }
      if (player2.isUnseen()) {
        return target2.isUnseen();
      }
      return !target2.isFriendOf(player2);
    },
    check(card) {
      if (card.name == "tao") {
        return 0;
      }
      return 7 - get.value(card);
    },
    selectCard: [1, 3],
    discard: false,
    lose: false,
    delay: false,
    content() {
      "step 0";
      player.give(cards, target);
      "step 1";
      if (!target.isUnseen()) {
        player.draw(cards.length);
      }
    },
    ai: {
      basic: {
        order: 8
      },
      result: {
        player(player2, target2) {
          var huoshao = false;
          for (var i = 0; i < ui.selected.cards.length; i++) {
            if (ui.selected.cards[i].name == "huoshaolianying") {
              huoshao = true;
              break;
            }
          }
          if (huoshao && player2.inline(target2.getNext())) {
            return -3;
          }
          if (target2.isUnseen()) {
            return 0;
          }
          if (player2.isMajor()) {
            return 0;
          }
          if (!player2.isMajor() && huoshao && player2.getNext().isMajor()) {
            return -2;
          }
          if (!player2.isMajor() && huoshao && player2.getNext().isMajor() && player2.getNext().getNext().isMajor()) {
            return -3;
          }
          if (!player2.isMajor() && huoshao && !target2.isMajor() && target2.getNext().isMajor() && target2.getNext().getNext().isMajor()) {
            return 3;
          }
          if (!player2.isMajor() && huoshao && !target2.isMajor() && target2.getNext().isMajor()) {
            return 1.5;
          }
          return 1;
        },
        target(player2, target2) {
          if (target2.isUnseen()) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  qianhuan: {
    group: ["qianhuan_add", "qianhuan_use"],
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player2, skill) {
      var cards2 = player2.getExpansions(skill);
      if (cards2.length) {
        player2.loseToDiscardpile(cards2);
      }
    },
    ai: {
      threaten: 1.8
    },
    audio: 2,
    preHidden: true,
    subSkill: {
      add: {
        trigger: { global: "damageEnd" },
        filter(event2, player2) {
          var suits = [], cards2 = player2.getExpansions("qianhuan");
          for (var i = 0; i < cards2.length; i++) {
            suits.add(get.suit(cards2[i]));
          }
          if (suits.length >= lib.suit.length) {
            return false;
          }
          return player2.isFriendOf(event2.player) && player2.hasCard(function(card) {
            if (_status.connectMode && get.position(card) == "h") {
              return true;
            }
            return !suits.includes(get.suit(card));
          }, "he");
        },
        direct: true,
        content() {
          "step 0";
          var suits = [], cards2 = player.getExpansions("qianhuan");
          for (var i = 0; i < cards2.length; i++) {
            suits.add(get.suit(cards2[i]));
          }
          player.chooseCard("he", get.prompt2("qianhuan"), function(card2) {
            return !_status.event.suits.includes(get.suit(card2));
          }).set("ai", function(card2) {
            return 9 - get.value(card2);
          }).set("suits", suits).setHiddenSkill("qianhuan");
          "step 1";
          if (result.bool) {
            player.logSkill("qianhuan");
            var card = result.cards[0];
            player.addToExpansion(card, player, "give").gaintag.add("qianhuan");
          }
        }
      },
      use: {
        trigger: { global: "useCardToTarget" },
        filter(event2, player2) {
          if (!["basic", "trick"].includes(get.type(event2.card, "trick"))) {
            return false;
          }
          return event2.target && player2.isFriendOf(event2.target) && event2.targets.length == 1 && player2.getExpansions("qianhuan").length;
        },
        direct: true,
        content() {
          "step 0";
          var goon = get.effect(trigger.target, trigger.card, trigger.player, player) < 0;
          if (goon) {
            if (["tiesuo", "diaohulishan", "lianjunshengyan", "zhibi", "chiling", "lulitongxin"].includes(trigger.card.name)) {
              goon = false;
            } else if (trigger.card.name == "sha") {
              if (trigger.target.mayHaveShan(player, "use") || trigger.target.hp >= 3) {
                goon = false;
              }
            } else if (trigger.card.name == "guohe") {
              if (trigger.target.countCards("he") >= 3 || !trigger.target.countCards("h")) {
                goon = false;
              }
            } else if (trigger.card.name == "shuiyanqijunx") {
              if (trigger.target.countCards("e") <= 1 || trigger.target.hp >= 3) {
                goon = false;
              }
            } else if (get.tag(trigger.card, "damage") && trigger.target.hp >= 3) {
              goon = false;
            }
          }
          player.chooseButton().set("goon", goon).set("ai", function(button) {
            if (_status.event.goon) {
              return 1;
            }
            return 0;
          }).set("createDialog", [get.prompt("qianhuan"), '<div class="text center">\u79FB\u53BB\u4E00\u5F20\u201C\u5343\u5E7B\u201D\u724C\u4EE4' + get.translation(trigger.player) + "\u5BF9" + get.translation(trigger.target) + "\u7684" + get.translation(trigger.card) + "\u5931\u6548</div>", player.getExpansions("qianhuan")]);
          "step 1";
          if (result.bool) {
            player.logSkill("qianhuan", trigger.player);
            trigger.getParent().targets.remove(trigger.target);
            var card = result.links[0];
            player.loseToDiscardpile(card);
          }
        }
      }
    }
  },
  gzsanyao: {
    audio: "sanyao",
    inherit: "sanyao",
    filterTarget(card, player2, target2) {
      return target2.hp > player2.hp || target2.countCards("h") > player2.countCards("h");
    }
  },
  gzzhiman: {
    audio: "zhiman",
    inherit: "zhiman",
    preHidden: true,
    content() {
      "step 0";
      if (trigger.player.countGainableCards(player, "ej")) {
        player.gainPlayerCard(trigger.player, "ej", true);
      }
      trigger.cancel();
      "step 1";
      if (player.isFriendOf(trigger.player)) {
        trigger.player.mayChangeVice();
      }
    }
  },
  gzdiancai: {
    audio: "diancai",
    trigger: {
      global: "phaseUseEnd"
    },
    filter(event2, player2) {
      if (_status.currentPhase === player2) {
        return false;
      }
      let num2 = 0;
      player2.getHistory("lose", (evt) => {
        if (evt.cards2 && evt.getParent("phaseUse") === event2) {
          num2 += evt.cards2.length;
        }
      });
      return num2 >= player2.hp;
    },
    preHidden: true,
    async content(event2, trigger2, player2) {
      const num2 = player2.maxHp - player2.countCards("h");
      if (num2 > 0) {
        await player2.draw(num2);
      }
      await player2.mayChangeVice();
    }
  },
  xuanlve: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    preHidden: true,
    filter(event2, player2) {
      var evt = event2.getl(player2);
      return evt && evt.es && evt.es.length > 0;
    },
    async cost(event2, trigger2, player2) {
      event2.result = await player2.chooseTarget(get.prompt(event2.skill), "\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C", (card, player3, target2) => {
        return target2 != player3 && target2.countDiscardableCards(player3, "he");
      }).set("ai", (target2) => {
        const player3 = get.player();
        return get.effect(target2, { name: "guohe_copy2" }, player3, player3);
      }).setHiddenSkill(event2.skill).forResult();
    },
    async content(event2, trigger2, player2) {
      await player2.discardPlayerCard(event2.targets[0], "he", true);
    },
    ai: {
      noe: true,
      reverseEquip: true,
      effect: {
        target(card, player2, target2, current) {
          if (get.type(card) == "equip") {
            return [1, 1];
          }
        }
      }
    }
  },
  lianzi: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    derivation: "gz_zhiheng",
    filterCard: true,
    check(card) {
      if (get.type(card) == "equip") {
        return 0;
      }
      var player2 = _status.event.player;
      var num2 = game.countPlayer(function(current) {
        if (current.identity == "wu") {
          return current.countCards("e");
        }
      }) + player2.getExpansions("yuanjiangfenghuotu").length;
      if (num2 >= 5) {
        return 8 - get.value(card);
      }
      if (num2 >= 3) {
        return 7 - get.value(card);
      }
      if (num2 >= 2) {
        return 3 - get.value(card);
      }
      return 0;
    },
    content() {
      "step 0";
      var num2 = game.countPlayer(function(current) {
        if (current.identity == "wu") {
          return current.countCards("e");
        }
      }) + player.getExpansions("yuanjiangfenghuotu").length;
      if (num2) {
        event.shown = get.cards(num2);
        player.showCards(event.shown, get.translation("lianzi"));
      } else {
        event.finish();
        return;
      }
      "step 1";
      var list = [];
      var discards = [];
      var type = get.type(cards[0], "trick");
      for (var i = 0; i < event.shown.length; i++) {
        if (get.type(event.shown[i], "trick") == type) {
          list.push(event.shown[i]);
        } else {
          discards.push(event.shown[i]);
        }
      }
      game.cardsDiscard(discards);
      if (list.length) {
        player.gain(list, "gain2");
        if (list.length >= 3 && player.hasStockSkill("lianzi")) {
          player.changeSkills(["gz_zhiheng"], ["lianzi"]);
        }
      }
    },
    ai: {
      order: 7,
      result: {
        player: 1
      }
    }
  },
  jubao: {
    mod: {
      canBeGained(card, source, player2) {
        if (source != player2 && get.position(card) == "e" && get.subtype(card) == "equip5") {
          return false;
        }
      }
    },
    trigger: { player: "phaseJieshuBegin" },
    audio: 2,
    derivation: "dinglanyemingzhu",
    forced: true,
    unique: true,
    filter(event2, player2) {
      if (game.hasPlayer(function(current) {
        return current.countCards("ej", function(card) {
          return card.name == "dinglanyemingzhu";
        });
      })) {
        return true;
      }
      for (var i = 0; i < ui.discardPile.childElementCount; i++) {
        if (ui.discardPile.childNodes[i].name == "dinglanyemingzhu") {
          return true;
        }
      }
      return false;
    },
    content() {
      "step 0";
      player.draw();
      "step 1";
      var target2 = game.findPlayer(function(current) {
        return current != player && current.countCards("e", "dinglanyemingzhu");
      });
      if (target2 && target2.countGainableCards(player, "he")) {
        player.line(target2, "green");
        player.gainPlayerCard(target2, true);
      }
    },
    ai: {
      threaten: 1.5
    }
  },
  jiahe: {
    audio: true,
    unique: true,
    forceunique: true,
    lordSkill: true,
    mark: true,
    derivation: ["yuanjiangfenghuotu", "jiahe_reyingzi", "jiahe_haoshi", "jiahe_shelie", "jiahe_duoshi"],
    global: ["yuanjiangfenghuotu", "jiahe_damage", "jiahe_put", "jiahe_skill"],
    init(player2) {
      player2.markSkill("yuanjiangfenghuotu");
    }
  },
  jiahe_damage: {
    audio: ["yuanjiangfenghuotu3.mp3", "yuanjiangfenghuotu4.mp3"],
    forceaudio: true,
    ai: {
      threaten: 2
    },
    trigger: { player: "damageEnd" },
    forced: true,
    filter(event2, player2) {
      return event2.card && (event2.card.name == "sha" || get.type(event2.card, "trick") == "trick") && player2.getExpansions("yuanjiangfenghuotu").length > 0;
    },
    content() {
      "step 0";
      player.chooseCardButton("\u5C06\u4E00\u5F20\u201C\u70FD\u706B\u201D\u7F6E\u5165\u5F03\u724C\u5806", player.getExpansions("yuanjiangfenghuotu"), true);
      "step 1";
      if (result.bool) {
        var card = result.links[0];
        player.loseToDiscardpile(card);
      }
    }
  },
  jiahe_put: {
    enable: "phaseUse",
    audio: ["yuanjiangfenghuotu", 2],
    forceaudio: true,
    filter(event2, player2) {
      var zhu = get.zhu(player2, "jiahe");
      if (zhu) {
        return player2.countCards("he", { type: "equip" }) > 0;
      }
      return false;
    },
    filterCard: { type: "equip" },
    position: "he",
    usable: 1,
    check(card) {
      var zhu = get.zhu(_status.event.player, "jiahe");
      if (!zhu) {
        return 0;
      }
      var num2 = 7 - get.value(card);
      if (get.position(card) == "h") {
        if (zhu.getExpansions("huangjintianbingfu").length >= 5) {
          return num2 - 3;
        }
        return num2 + 3;
      } else {
        var player2 = _status.event.player;
        var zhu = get.zhu(player2, "jiahe");
        var sub = get.subtype(card);
        if (player2.countCards("h", function(card2) {
          return get.type(card2) == "equip" && get.subtype(card2) == "sub" && player2.hasValueTarget(card2);
        })) {
          return num2 + 4;
        }
        if (zhu.getExpansions("yuanjiangfenghuotu").length >= 5 && !player2.hasSkillTag("noe")) {
          return num2 - 5;
        }
      }
      return num2;
    },
    discard: false,
    lose: false,
    delay: false,
    prepare(cards2, player2) {
      var zhu = get.zhu(player2, "jiahe");
      player2.line(zhu);
    },
    content() {
      var zhu = get.zhu(player, "jiahe");
      zhu.addToExpansion(cards, player, "give").gaintag.add("yuanjiangfenghuotu");
    },
    ai: {
      order(item, player2) {
        if (player2.hasSkillTag("noe") || !player2.countCards("h", function(card) {
          return get.type(card) == "equip" && !player2.canEquip(card) && player2.hasValueTarget(card);
        })) {
          return 1;
        }
        return 10;
      },
      result: {
        player: 1
      }
    }
  },
  jiahe_skill: {
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    audio: "jiahe_put",
    forceaudio: true,
    filter(event2, player2) {
      var zhu = get.zhu(player2, "jiahe");
      if (zhu && zhu.getExpansions("yuanjiangfenghuotu").length) {
        return true;
      }
      return false;
    },
    content() {
      "step 0";
      var zhu = get.zhu(player, "jiahe");
      event.num = zhu.getExpansions("yuanjiangfenghuotu").length;
      "step 1";
      var list = [];
      if (event.num >= 1 && !(player.hasSkill("reyingzi") || player.hasSkill("jiahe_reyingzi"))) {
        list.push("reyingzi");
      }
      if (event.num >= 2 && !(player.hasSkill("haoshi") || player.hasSkill("jiahe_haoshi"))) {
        list.push("haoshi");
      }
      if (event.num >= 3 && !(player.hasSkill("shelie") || player.hasSkill("jiahe_shelie"))) {
        list.push("shelie");
      }
      if (event.num >= 4 && !(player.hasSkill("gz_duoshi") || player.hasSkill("jiahe_duoshi"))) {
        list.push("gz_duoshi");
      }
      if (!list.length) {
        event.finish();
        return;
      }
      var prompt2 = "\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E0B\u5217\u4E00\u9879\u6280\u80FD\u76F4\u5230\u56DE\u5408\u7ED3\u675F";
      if (list.length >= 5) {
        if (event.done) {
          prompt2 += " (2/2)";
        } else {
          prompt2 += " (1/2)";
        }
      }
      list.push("cancel2");
      player.chooseControl(list).set("prompt", get.translation("yuanjiangfenghuotu")).set("prompt2", prompt2).set("centerprompt2", true).set("ai", function(evt, player2) {
        var controls = _status.event.controls;
        if (controls.includes("haoshi")) {
          var nh = player2.countCards("h");
          if (player2.hasSkill("reyingzi")) {
            if (nh == 0) {
              return "haoshi";
            }
          } else {
            if (nh <= 1) {
              return "haoshi";
            }
          }
        }
        if (controls.includes("shelie")) {
          return "shelie";
        }
        if (controls.includes("reyingzi")) {
          return "reyingzi";
        }
        if (controls.includes("gz_duoshi")) {
          return "gz_duoshi";
        }
        return controls.randomGet();
      });
      "step 2";
      if (result.control != "cancel2") {
        var map = {
          reyingzi: "jiahe_reyingzi",
          haoshi: "jiahe_haoshi",
          shelie: "jiahe_shelie",
          gz_duoshi: "jiahe_duoshi"
        };
        var skills = map[result.control];
        player.addTempSkills(skills);
        if (!event.done) {
          player.logSkill("jiahe_put");
        }
        if (event.num >= 5 && !event.done) {
          event.done = true;
          event.goto(1);
        }
      }
    }
  },
  jiahe_reyingzi: {
    audio: 2,
    inherit: "reyingzi"
  },
  jiahe_haoshi: {
    audio: 2,
    inherit: "haoshi"
  },
  jiahe_shelie: {
    audio: 2,
    inherit: "shelie"
  },
  jiahe_duoshi: {
    audio: 2,
    inherit: "gz_duoshi"
  },
  yuanjiangfenghuotu: {
    audio: 4,
    unique: true,
    forceunique: true,
    nopop: true,
    mark: true,
    onremove(player2, skill) {
      var cards2 = player2.getExpansions(skill);
      if (cards2.length) {
        player2.loseToDiscardpile(cards2);
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion",
      mark(dialog, content, player2) {
        var content = player2.getExpansions("yuanjiangfenghuotu");
        if (content && content.length) {
          dialog.addSmall(content);
        }
        dialog.addText('<ul style="margin-top:5px;padding-left:22px;"><li>\u6BCF\u540D\u5434\u52BF\u529B\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u8BE5\u89D2\u8272\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u201C\u7F18\u6C5F\u70FD\u706B\u56FE\u201D\u4E0A\uFF0C\u79F0\u4E4B\u4E3A\u201C\u70FD\u706B\u201D\u3002<li>\u6839\u636E\u201C\u70FD\u706B\u201D\u7684\u6570\u91CF\uFF0C\u6240\u6709\u5434\u52BF\u529B\u89D2\u8272\u53EF\u4E8E\u5176\u51C6\u5907\u9636\u6BB5\u9009\u62E9\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF1A\u4E00\u5F20\u53CA\u4EE5\u4E0A~\u82F1\u59FF\uFF1B\u4E24\u5F20\u53CA\u4EE5\u4E0A~\u597D\u65BD\uFF1B\u4E09\u5F20\u53CA\u4EE5\u4E0A~\u6D89\u730E\uFF1B\u56DB\u5F20\u53CA\u4EE5\u4E0A~\u5EA6\u52BF\uFF1B\u4E94\u5F20\u53CA\u4EE5\u4E0A~\u53EF\u989D\u5916\u9009\u62E9\u4E00\u9879\u3002<li>\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u3010\u6740\u3011\u6216\u9526\u56CA\u724C\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u4F60\u5C06\u4E00\u5F20\u201C\u70FD\u706B\u201D\u7F6E\u5165\u5F03\u724C\u5806\u3002', false);
      }
    }
  },
  gzqice: {
    enable: "phaseUse",
    usable: 1,
    audio: "qice",
    filter(event2, player2) {
      var hs = player2.getCards("h");
      if (!hs.length) {
        return false;
      }
      for (var i = 0; i < hs.length; i++) {
        var mod2 = game.checkMod(hs[i], player2, "unchanged", "cardEnabled2", player2);
        if (mod2 === false) {
          return false;
        }
      }
      return true;
    },
    group: "gzqice_change",
    subSkill: {
      change: {
        trigger: { player: "useCardAfter" },
        filter(event2, player2) {
          return event2.skill == "gzqice_backup";
        },
        silent: true,
        content() {
          player.mayChangeVice();
          event.skill = "gzqice";
          event.trigger("skillAfter");
        }
      }
    },
    chooseButton: {
      dialog() {
        var list = lib.inpile;
        var list2 = [];
        for (var i = 0; i < list.length; i++) {
          if (list[i] != "wuxie" && get.type(list[i]) == "trick") {
            list2.push(["\u9526\u56CA", "", list[i]]);
          }
        }
        return ui.create.dialog(get.translation("gzqice"), [list2, "vcard"]);
      },
      filter(button, player2) {
        var card = { name: button.link[2] };
        var info = get.info(card);
        var num2 = player2.countCards("h");
        if (get.select(info.selectTarget)[1] == -1) {
          if (game.countPlayer(function(current) {
            return player2.canUse(card, current);
          }) > num2) {
            return false;
          }
        } else if (info.changeTarget) {
          var giveup = true;
          var list = game.filterPlayer(function(current) {
            return player2.canUse(card, current);
          });
          for (var i = 0; i < list.length; i++) {
            var targets2 = [list[i]];
            info.changeTarget(player2, targets2);
            if (targets2.length <= num2) {
              giveup = false;
              break;
            }
          }
          if (giveup) {
            return false;
          }
        }
        return lib.filter.filterCard(card, player2, _status.event.getParent());
      },
      check(button) {
        if (["chiling", "xietianzi", "tiesuo", "lulitongxin", "diaohulishan", "jiedao"].includes(button.link[2])) {
          return 0;
        }
        return _status.event.player.getUseValue(button.link[2]);
      },
      backup(links, player2) {
        return {
          filterCard: true,
          audio: "qice",
          selectCard: -1,
          position: "h",
          selectTarget() {
            var select = get.select(get.info(get.card()).selectTarget);
            var nh = _status.event.player.countCards("h");
            if (select[1] > nh) {
              select[1] = nh;
            }
            return select;
          },
          filterTarget(card, player3, target2) {
            var info = get.info(card);
            if (info.changeTarget) {
              var targets2 = [target2];
              info.changeTarget(player3, targets2);
              if (targets2.length > player3.countCards("h")) {
                return false;
              }
            }
            return lib.filter.filterTarget(card, player3, target2);
          },
          popname: true,
          viewAs: { name: links[0][2] },
          ai1() {
            return 1;
          }
        };
      },
      prompt(links, player2) {
        return "\u5C06\u5168\u90E8\u624B\u724C\u5F53\u4F5C" + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: {
      order: 1,
      result: {
        player(player2) {
          var num2 = 0;
          var cards2 = player2.getCards("h");
          if (cards2.length >= 3 && player2.hp >= 3) {
            return 0;
          }
          for (var i = 0; i < cards2.length; i++) {
            num2 += Math.max(0, get.value(cards2[i], player2, "raw"));
          }
          return 16 - num2;
        }
      },
      threaten: 1.6
    }
  },
  gzyuejian: {
    trigger: { global: "phaseDiscardBegin" },
    audio: "yuejian",
    preHidden: true,
    filter(event2, player2) {
      if (player2.isFriendOf(event2.player)) {
        return event2.player.getHistory("useCard", function(evt) {
          if (evt.targets) {
            var targets2 = evt.targets.slice(0);
            while (targets2.includes(event2.player)) {
              targets2.remove(event2.player);
            }
            return targets2.length != 0;
          }
          return false;
        }) == 0;
      }
      return false;
    },
    content() {
      trigger.player.addTempSkill("gzyuejian_num");
    },
    logTarget: "player",
    forced: true,
    subSkill: {
      num: {
        mod: {
          maxHandcardBase(player2, num2) {
            return player2.maxHp;
          }
        }
      }
    }
  },
  gzxinsheng: {
    trigger: { player: "damageEnd" },
    // frequent:true,
    content() {
      game.log(player, "\u83B7\u5F97\u4E86\u4E00\u5F20", "#g\u5316\u8EAB");
      lib.skill.gzhuashen.addCharacter(player, _status.characterlist.randomGet(), true);
      game.delayx();
    }
  },
  gzhuashen: {
    unique: true,
    group: ["gzhuashen_add", "gzhuashen_swap", "gzhuashen_remove", "gzhuashen_disallow", "gzhuashen_flash"],
    init(player2) {
      player2.storage.gzhuashen = [];
      player2.storage.gzhuashen_removing = [];
      player2.storage.gzhuashen_trigger = [];
      player2.storage.gzhuashen_map = {};
    },
    onremove(player2) {
      delete player2.storage.gzhuashen;
      delete player2.storage.gzhuashen_removing;
      delete player2.storage.gzhuashen_trigger;
      delete player2.storage.gzhuashen_map;
    },
    ondisable: true,
    mark: true,
    intro: {
      mark(dialog, storage, player2) {
        if (storage && storage.length) {
          if (player2.isUnderControl(true)) {
            dialog.addSmall([storage, "character"]);
            var skills = [];
            for (var i in player2.storage.gzhuashen_map) {
              skills.addArray(player2.storage.gzhuashen_map[i]);
            }
            dialog.addText("\u53EF\u7528\u6280\u80FD\uFF1A" + (skills.length ? get.translation(skills) : "\u65E0"));
          } else {
            return "\u5171\u6709" + get.cnNumber(storage.length) + "\u5F20\u201C\u5316\u8EAB\u201D";
          }
        } else {
          return "\u6CA1\u6709\u5316\u8EAB";
        }
      },
      content(storage, player2) {
        if (player2.isUnderControl(true)) {
          var skills = [];
          for (var i in player2.storage.gzhuashen_map) {
            skills.addArray(player2.storage.gzhuashen_map[i]);
          }
          return get.translation(storage) + "\uFF1B\u53EF\u7528\u6280\u80FD\uFF1A" + (skills.length ? get.translation(skills) : "\u65E0");
        } else {
          return "\u5171\u6709" + get.cnNumber(storage.length) + "\u5F20\u201C\u5316\u8EAB\u201D";
        }
      }
    },
    filterSkill(name) {
      var skills = lib.character[name][3].slice(0);
      for (var i = 0; i < skills.length; i++) {
        var info = lib.skill[skills[i]];
        if (info.unique || info.limited || info.mainSkill || info.viceSkill || get.is.locked(skills[i])) {
          skills.splice(i--, 1);
        }
      }
      return skills;
    },
    addCharacter(player2, name, show) {
      var skills = lib.skill.gzhuashen.filterSkill(name);
      if (skills.length) {
        player2.storage.gzhuashen_map[name] = skills;
        for (var i = 0; i < skills.length; i++) {
          player2.addAdditionalSkill("hidden:gzhuashen", skills[i], true);
        }
      }
      player2.storage.gzhuashen.add(name);
      player2.updateMarks("gzhuashen");
      _status.characterlist.remove(name);
      if (show) {
        lib.skill.gzhuashen.drawCharacter(player2, [name]);
      }
    },
    drawCharacter(player2, list) {
      game.broadcastAll(
        function(player3, list2) {
          if (player3.isUnderControl(true)) {
            var cards2 = [];
            for (var i = 0; i < list2.length; i++) {
              var cardname = "huashen_card_" + list2[i];
              lib.card[cardname] = {
                fullimage: true,
                image: "character:" + list2[i]
              };
              lib.translate[cardname] = get.rawName2(list2[i]);
              cards2.push(game.createCard(cardname, "", ""));
            }
            player3.$draw(cards2, "nobroadcast");
          }
        },
        player2,
        list
      );
    },
    removeCharacter(player2, name) {
      var skills = lib.skill.gzhuashen.filterSkill(name);
      if (skills.length) {
        delete player2.storage.gzhuashen_map[name];
        for (var i = 0; i < skills.length; i++) {
          var remove = true;
          for (var j in player2.storage.gzhuashen_map) {
            if (j != name && game.expandSkills(player2.storage.gzhuashen_map[j].slice(0)).includes(skills[i])) {
              remove = false;
              break;
            }
          }
          if (remove) {
            player2.removeAdditionalSkill("hidden:gzhuashen", skills[i]);
            player2.storage.gzhuashen_removing.remove(skills[i]);
          }
        }
      }
      player2.storage.gzhuashen.remove(name);
      player2.updateMarks("gzhuashen");
      _status.characterlist.add(name);
    },
    getSkillSources(player2, skill) {
      if (player2.getStockSkills().includes(skill)) {
        return [];
      }
      var sources = [];
      for (var i in player2.storage.gzhuashen_map) {
        if (game.expandSkills(player2.storage.gzhuashen_map[i].slice(0)).includes(skill)) {
          sources.push(i);
        }
      }
      return sources;
    },
    subfrequent: ["add"],
    subSkill: {
      add: {
        trigger: { player: "phaseBeginStart" },
        frequent: true,
        filter(event2, player2) {
          return player2.storage.gzhuashen.length < 2;
        },
        content() {
          "step 0";
          var list = _status.characterlist.randomGets(5);
          if (!list.length) {
            event.finish();
            return;
          }
          player.chooseButton([1, 2]).set("ai", function(button) {
            return get.rank(button.link, true);
          }).set("createDialog", ["\u9009\u62E9\u81F3\u591A\u4E24\u5F20\u6B66\u5C06\u724C\u4F5C\u4E3A\u201C\u5316\u8EAB\u201D", [list, "character"]]);
          "step 1";
          if (result.bool) {
            for (var i = 0; i < result.links.length; i++) {
              lib.skill.gzhuashen.addCharacter(player, result.links[i]);
            }
            lib.skill.gzhuashen.drawCharacter(player, result.links.slice(0));
            game.delayx();
            player.addTempSkill("gzhuashen_triggered");
            game.log(player, "\u83B7\u5F97\u4E86" + get.cnNumber(result.links.length) + "\u5F20", "#g\u5316\u8EAB");
          }
        }
      },
      swap: {
        trigger: { player: "phaseBeginStart" },
        direct: true,
        filter(event2, player2) {
          if (player2.hasSkill("gzhuashen_triggered")) {
            return false;
          }
          return player2.storage.gzhuashen.length >= 2;
        },
        content() {
          "step 0";
          var list = player.storage.gzhuashen.slice(0);
          if (!list.length) {
            event.finish();
            return;
          }
          player.chooseButton().set("ai", function() {
            return Math.random() - 0.3;
          }).set("createDialog", ["\u662F\u5426\u66FF\u6362\u4E00\u5F20\u201C\u5316\u8EAB\u201D\uFF1F", [list, "character"]]);
          "step 1";
          if (result.bool) {
            player.logSkill("gzhuashen");
            game.log(player, "\u66FF\u6362\u4E86\u4E00\u5F20", "#g\u5316\u8EAB");
            lib.skill.gzhuashen.addCharacter(player, _status.characterlist.randomGet(), true);
            lib.skill.gzhuashen.removeCharacter(player, result.links[0]);
            game.delayx();
          }
        }
      },
      triggered: {},
      flash: {
        hookTrigger: {
          log(player2, skill) {
            var sources = lib.skill.gzhuashen.getSkillSources(player2, skill);
            if (sources.length) {
              player2.flashAvatar("gzhuashen", sources.randomGet());
              player2.storage.gzhuashen_removing.add(skill);
            }
          }
        },
        trigger: { player: ["useSkillBegin", "useCard", "respond"] },
        silent: true,
        filter(event2, player2) {
          return event2.skill && lib.skill.gzhuashen.getSkillSources(player2, event2.skill).length > 0;
        },
        content() {
          lib.skill.gzhuashen_flash.hookTrigger.log(player, trigger.skill);
        }
      },
      clear: {
        trigger: { player: "phaseAfter" },
        silent: true,
        content() {
          player.storage.gzhuashen_trigger.length = 0;
        }
      },
      disallow: {
        hookTrigger: {
          block(event2, player2, name, skill) {
            for (var i = 0; i < player2.storage.gzhuashen_trigger.length; i++) {
              var info = player2.storage.gzhuashen_trigger[i];
              if (info[0] == event2 && info[1] == name && lib.skill.gzhuashen.getSkillSources(player2, skill).length > 0) {
                return true;
              }
            }
            return false;
          }
        }
      },
      remove: {
        trigger: {
          player: ["useSkillAfter", "useCardAfter", "respondAfter", "triggerAfter", "skillAfter"]
        },
        hookTrigger: {
          after(event2, player2) {
            if (event2._direct && !player2.storage.gzhuashen_removing.includes(event2.skill)) {
              return false;
            }
            if (lib.skill[event2.skill].silent) {
              return false;
            }
            return lib.skill.gzhuashen.getSkillSources(player2, event2.skill).length > 0;
          }
        },
        silent: true,
        filter(event2, player2) {
          return event2.skill && lib.skill.gzhuashen.getSkillSources(player2, event2.skill).length > 0;
        },
        content() {
          "step 0";
          if (trigger.name == "trigger") {
            player.storage.gzhuashen_trigger.push([trigger._trigger, trigger.triggername]);
          }
          var sources = lib.skill.gzhuashen.getSkillSources(player, trigger.skill);
          if (sources.length == 1) {
            event.directresult = sources[0];
          } else {
            player.chooseButton(true).set("createDialog", ["\u79FB\u9664\u4E00\u5F20\u201C\u5316\u8EAB\u201D\u724C", [sources, "character"]]);
          }
          "step 1";
          if (!event.directresult && result && result.links[0]) {
            event.directresult = result.links[0];
          }
          var name = event.directresult;
          lib.skill.gzhuashen.removeCharacter(player, name);
          game.log(player, "\u79FB\u9664\u4E86\u5316\u8EAB\u724C", "#g" + get.translation(name));
        }
      }
    },
    ai: {
      nofrequent: true,
      skillTagFilter(player2, tag, arg) {
        if (arg && player2.storage.gzhuashen) {
          if (lib.skill.gzhuashen.getSkillSources(player2, arg).length > 0) {
            return true;
          }
        }
        return false;
      }
    }
  },
  gzxiongsuan: {
    limited: true,
    audio: "xiongsuan",
    enable: "phaseUse",
    filterCard: true,
    filter(event2, player2) {
      return player2.countCards("h");
    },
    filterTarget(card, player2, target2) {
      return target2.isFriendOf(player2);
    },
    check(card) {
      return 7 - get.value(card);
    },
    content() {
      "step 0";
      player.awakenSkill("gzxiongsuan");
      target.damage("nocard");
      "step 1";
      player.draw(3);
      var list = [];
      var skills = target.getOriginalSkills();
      for (var i = 0; i < skills.length; i++) {
        if (lib.skill[skills[i]].limited && target.awakenedSkills.includes(skills[i])) {
          list.push(skills[i]);
        }
      }
      if (list.length == 1) {
        target.storage.gzxiongsuan_restore = list[0];
        target.addTempSkill("gzxiongsuan_restore");
        event.finish();
      } else if (list.length > 1) {
        player.chooseControl(list).set("prompt", "\u9009\u62E9\u4E00\u4E2A\u9650\u5B9A\u6280\u5728\u56DE\u5408\u7ED3\u675F\u540E\u91CD\u7F6E\u4E4B");
      } else {
        event.finish();
      }
      "step 2";
      target.storage.gzxiongsuan_restore = result.control;
      target.addTempSkill("gzxiongsuan_restore");
    },
    subSkill: {
      restore: {
        trigger: { global: "phaseEnd" },
        forced: true,
        popup: false,
        charlotte: true,
        onremove: true,
        content() {
          player.restoreSkill(player.storage.gzxiongsuan_restore);
        }
      }
    },
    ai: {
      order: 4,
      damage: true,
      result: {
        target(player2, target2) {
          if (target2.hp > 1) {
            var skills = target2.getOriginalSkills();
            for (var i = 0; i < skills.length; i++) {
              if (lib.skill[skills[i]].limited && target2.awakenedSkills.includes(skills[i])) {
                return 8;
              }
            }
          }
          if (target2 != player2) {
            return 0;
          }
          if (get.damageEffect(target2, player2, player2) >= 0) {
            return 10;
          }
          if (target2.hp >= 4) {
            return 5;
          }
          if (target2.hp == 3) {
            if (player2.countCards("h") <= 2 && game.hasPlayer(function(current) {
              return current.hp <= 1 && get.attitude(player2, current) < 0;
            })) {
              return 3;
            }
          }
          return 0;
        }
      }
    }
  },
  gzsuishi: {
    audio: "suishi",
    preHidden: ["gzsuishi2"],
    trigger: { global: "dying" },
    forced: true,
    logAudio: () => "suishi1.mp3",
    check() {
      return false;
    },
    filter(event2, player2) {
      return event2.player != player2 && event2.parent.name == "damage" && event2.parent.source && event2.parent.source.isFriendOf(player2);
    },
    content() {
      player.draw();
    },
    group: "gzsuishi2"
  },
  gzsuishi2: {
    audio: "suishi2.mp3",
    trigger: { global: "dieAfter" },
    forced: true,
    filter(event2, player2) {
      return event2.player.isFriendOf(player2);
    },
    content() {
      player.loseHp();
    }
  },
  hongfa_respond: {
    audio: ["huangjintianbingfu", 2],
    forceaudio: true,
    trigger: { player: "chooseToRespondBegin" },
    direct: true,
    filter(event2, player2) {
      if (event2.responded) {
        return false;
      }
      if (!event2.filterCard({ name: "sha" })) {
        return false;
      }
      var zhu = get.zhu(player2, "hongfa");
      if (zhu && zhu.getExpansions("huangjintianbingfu").length > 0) {
        return true;
      }
      return false;
    },
    content() {
      "step 0";
      var zhu = get.zhu(player, "hongfa");
      player.chooseCardButton(get.prompt("huangjintianbingfu"), zhu.getExpansions("huangjintianbingfu")).set("ai", function() {
        if (_status.event.goon) {
          return 1;
        }
        return 0;
      }).set("goon", player.countCards("h", "sha") == 0);
      "step 1";
      if (result.bool) {
        var card = result.links[0];
        trigger.untrigger();
        trigger.responded = true;
        trigger.result = { bool: true, card: { name: "sha" }, cards: [card] };
        var zhu = get.zhu(player, "hongfa");
        player.logSkill("hongfa_respond", zhu);
      }
    }
  },
  hongfa_use: {
    audio: ["huangjintianbingfu", 2],
    forceaudio: true,
    enable: "chooseToUse",
    filter(event2, player2) {
      if (!event2.filterCard({ name: "sha" }, player2)) {
        return false;
      }
      var zhu = get.zhu(player2, "hongfa");
      if (zhu && zhu.getExpansions("huangjintianbingfu").length > 0) {
        return true;
      }
      return false;
    },
    chooseButton: {
      dialog(event2, player2) {
        var zhu = get.zhu(player2, "hongfa");
        return ui.create.dialog("\u9EC4\u5DFE\u5929\u5175\u7B26", zhu.getExpansions("huangjintianbingfu"), "hidden");
      },
      backup(links, player2) {
        return {
          filterCard() {
            return false;
          },
          selectCard: -1,
          viewAs: { name: "sha", cards: links },
          cards: links,
          precontent() {
            var cards2 = lib.skill.hongfa_use_backup.cards;
            event.result.cards = cards2;
            player2.logSkill("hongfa_use", result.targets);
          }
        };
      },
      prompt(links, player2) {
        return "\u9009\u62E9\u6740\u7684\u76EE\u6807";
      }
    },
    ai: {
      respondSha: true,
      skillTagFilter(player2) {
        var zhu = get.zhu(player2, "hongfa");
        if (zhu && zhu.getExpansions("huangjintianbingfu").length > 0) {
          return true;
        }
        return false;
      },
      order() {
        return get.order({ name: "sha" }) - 0.1;
      },
      result: {
        player(player2) {
          if (player2.countCards("h", "sha")) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  hongfa: {
    audio: 3,
    locked: false,
    derivation: "huangjintianbingfu",
    unique: true,
    forceunique: true,
    lordSkill: true,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    init(player2) {
      player2.markSkill("huangjintianbingfu");
    },
    filter(event2, player2) {
      return player2.getExpansions("huangjintianbingfu").length == 0 && get.population("qun") > 0;
    },
    content() {
      var cards2 = get.cards(get.population("qun"));
      player.addToExpansion(cards2, "gain2").gaintag.add("huangjintianbingfu");
    },
    ai: {
      threaten: 2
    },
    group: "hongfa_hp",
    global: ["huangjintianbingfu", "hongfa_use", "hongfa_respond"],
    subSkill: {
      hp: {
        audio: "huangjintianbingfu3.mp3",
        trigger: { player: "loseHpBefore" },
        filter(event2, player2) {
          return player2.getExpansions("huangjintianbingfu").length > 0;
        },
        direct: true,
        content() {
          "step 0";
          player.chooseCardButton(get.prompt("hongfa"), player.getExpansions("huangjintianbingfu")).set("ai", function() {
            return 1;
          });
          "step 1";
          if (result.bool) {
            player.logSkill("hongfa_hp");
            player.loseToDiscardpile(result.links);
            trigger.cancel();
          }
        }
      }
    }
  },
  wendao: {
    audio: 2,
    derivation: "taipingyaoshu",
    unique: true,
    forceunique: true,
    enable: "phaseUse",
    usable: 1,
    filterCard(card) {
      return get.name(card) != "taipingyaoshu" && get.color(card) == "red";
    },
    position: "he",
    check(card) {
      return 6 - get.value(card);
    },
    onChooseToUse(event2) {
      if (game.online) {
        return;
      }
      event2.set(
        "wendao",
        (function() {
          for (var i = 0; i < ui.discardPile.childElementCount; i++) {
            if (ui.discardPile.childNodes[i].name == "taipingyaoshu") {
              return true;
            }
          }
          return game.hasPlayer(function(current) {
            return current.countCards("ej", "taipingyaoshu");
          });
        })()
      );
    },
    filter(event2, player2) {
      return event2.wendao == true;
    },
    content() {
      var list = [];
      for (var i = 0; i < ui.discardPile.childElementCount; i++) {
        if (ui.discardPile.childNodes[i].name == "taipingyaoshu") {
          list.add(ui.discardPile.childNodes[i]);
        }
      }
      game.countPlayer(function(current) {
        var ej = current.getCards("ej", "taipingyaoshu");
        if (ej.length) {
          list.addArray(ej);
        }
      });
      if (list.length) {
        var card = list.randomGet();
        var owner = get.owner(card);
        if (owner) {
          player.gain(card, owner, "give", "bySelf");
          player.line(owner, "green");
        } else {
          player.gain(card, "gain2");
        }
      }
    },
    ai: {
      order: 8.5,
      result: {
        player: 1
      }
    }
  },
  huangjintianbingfu: {
    audio: 3,
    unique: true,
    forceunique: true,
    nopop: true,
    mark: true,
    onremove(player2, skill) {
      var cards2 = player2.getExpansions(skill);
      if (cards2.length) {
        player2.loseToDiscardpile(cards2);
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion",
      mark(dialog, content, player2) {
        var content = player2.getExpansions("huangjintianbingfu");
        if (content && content.length) {
          dialog.addSmall(content);
        }
        dialog.addText('<ul style="margin-top:5px;padding-left:22px;"><li>\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u8BA1\u7B97\u7FA4\u52BF\u529B\u89D2\u8272\u6570\u65F6\uFF0C\u6BCF\u4E00\u5F20\u201C\u5929\u5175\u201D\u5747\u53EF\u89C6\u4E3A\u4E00\u540D\u7FA4\u52BF\u529B\u89D2\u8272\u3002<li>\u6BCF\u5F53\u4F60\u5931\u53BB\u4F53\u529B\u65F6\uFF0C\u4F60\u53EF\u6539\u4E3A\u5C06\u4E00\u5F20\u201C\u5929\u5175\u201D\u7F6E\u5165\u5F03\u724C\u5806\u3002<li>\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u53EF\u5C06\u4E00\u5F20\u201C\u5929\u5175\u201D\u5F53\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002', false);
      }
    }
  },
  wuxin: {
    trigger: { player: "phaseDrawBegin1" },
    audio: 2,
    filter(event2, player2) {
      return get.population("qun") > 0;
    },
    async content(event2, trigger2, player2) {
      let num2 = get.population("qun");
      if (player2.hasSkill("hongfa", null, null, false)) {
        num2 += player2.getExpansions("huangjintianbingfu").length;
      }
      const cards2 = get.cards(num2, true);
      await game.cardsGotoOrdering(cards2);
      const next = player2.chooseToMove("\u609F\u5FC3\uFF1A\u5C06\u5361\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876");
      next.set("list", [["\u724C\u5806\u9876", cards2]]);
      next.set("processAI", function(list) {
        var cards3 = list[0][1].slice(0);
        cards3.sort(function(a, b) {
          return get.value(b) - get.value(a);
        });
        return [cards3];
      });
      const result2 = await next.forResult();
      if (result2.bool) {
        const list = result2.moved[0].slice(0);
        await game.cardsGotoPile(list.reverse(), "insert");
        game.updateRoundNumber();
      }
    }
  },
  zhangwu: {
    audio: 2,
    derivation: "feilongduofeng",
    unique: true,
    forceunique: true,
    ai: {
      threaten: 2
    },
    trigger: {
      global: ["loseAfter", "cardsDiscardAfter", "equipAfter"]
    },
    forced: true,
    filter(event2, player2) {
      if (event2.name == "equip") {
        if (player2 == event2.player) {
          return false;
        }
        if (event2.cards.some((card) => card.name == "feilongduofeng" && event2.player.getCards("e").includes(card))) {
          return true;
        }
        return event2.player.hasHistory("lose", function(evt) {
          if (evt.position != ui.discardPile || evt.getParent().name != "equip") {
            return false;
          }
          if (evt.cards.some((card) => card.name == "feilongduofeng" && get.position(card, true) == "d")) {
            return true;
          }
          return false;
        });
      }
      if (event2.name == "lose" && (event2.position != ui.discardPile || event2.getParent().name == "equip")) {
        return false;
      }
      if (event2.cards.some((card) => card.name == "feilongduofeng" && get.position(card, true) == "d")) {
        return true;
      }
      return false;
    },
    logTarget(event2, player2) {
      if (event2.name == "equip" && event2.cards.some((card) => card.name == "feilongduofeng" && event2.player.getCards("e").includes(card))) {
        return event2.player;
      }
      return [];
    },
    async content(event2, trigger2, player2) {
      await game.delayx();
      let cards2 = [];
      if (trigger2.name == "equip") {
        for (const card of trigger2.cards) {
          if (card.name == "feilongduofeng" && trigger2.player.getCards("e").includes(card)) {
            cards2.push(card);
          }
        }
        trigger2.player.getHistory("lose", function(evt) {
          if (evt.position != ui.discardPile || evt.getParent() != trigger2) {
            return false;
          }
          for (const card of evt.cards) {
            if (card.name == "feilongduofeng" && get.position(card, true) == "d") {
              cards2.push(card);
            }
          }
          return false;
        });
      }
      if (["lose", "cardsDiscard"].includes(trigger2.name)) {
        for (const card of trigger2.cards) {
          if (card.name == "feilongduofeng" && get.position(card, true) == "d") {
            cards2.push(card);
          }
        }
      }
      if (!cards2.length) {
        return;
      }
      let owner = get.owner(cards2[0]);
      if (owner) {
        await player2.gain(cards2, "give", owner, "bySelf");
      } else {
        await player2.gain(cards2, "gain2");
      }
    },
    group: "zhangwu_draw",
    subSkill: {
      draw: {
        audio: "zhangwu",
        trigger: {
          player: "loseEnd",
          global: ["equipEnd", "addJudgeEnd", "gainEnd", "loseAsyncEnd", "addToExpansionEnd"]
        },
        filter(event2, player2) {
          if (event2.getParent().name == "useCard") {
            return false;
          }
          const evt = event2.getl(player2);
          return evt && evt.player == player2 && evt.cards2.filter(function(i) {
            return i.name == "feilongduofeng" && get.owner(i) != player2;
          }).length > 0;
        },
        forced: true,
        async content(event2, trigger2, player2) {
          const cards2 = [], evt = trigger2.getl(player2);
          cards2.addArray(
            evt.cards2.filter(function(i) {
              return i.name == "feilongduofeng" && get.owner(i) != player2;
            })
          );
          await player2.showCards(cards2, get.translation(player2) + "\u53D1\u52A8\u4E86\u3010\u7AE0\u6B66\u3011");
          for (const i of cards2) {
            const owner = get.owner(i);
            if (owner) {
              await owner.lose(i, ui.cardPile).set("_triggered", null);
            } else {
              await game.cardsGotoPile(i);
            }
          }
          await player2.draw(2);
        }
      }
    }
  },
  shouyue: {
    audio: true,
    unique: true,
    forceunique: true,
    global: "wuhujiangdaqi",
    derivation: ["wuhujiangdaqi", "gz_wusheng", "gz_paoxiao", "gz_longdan", "gz_tieji", "gz_liegong"],
    mark: true,
    lordSkill: true,
    init(player2) {
      player2.markSkill("wuhujiangdaqi");
    }
  },
  shouyue_wusheng: { audio: 2 },
  shouyue_paoxiao: { audio: 2 },
  shouyue_longdan: { audio: 2 },
  shouyue_tieji: { audio: 2 },
  shouyue_liegong: { audio: 2 },
  wuhujiangdaqi: {
    unique: true,
    forceunique: true,
    nopop: true,
    mark: true,
    intro: {
      content: '@<div style="margin-top:-5px"><div class="skill">\u3010\u6B66\u5723\u3011</div><div class="skillinfo">\u5C06\u201C\u7EA2\u8272\u724C\u201D\u6539\u4E3A\u201C\u4EFB\u610F\u724C\u201D</div><div class="skill">\u3010\u5486\u54EE\u3011</div><div class="skillinfo">\u589E\u52A0\u63CF\u8FF0\u201C\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u65E0\u89C6\u5176\u4ED6\u89D2\u8272\u7684\u9632\u5177\u201D</div><div class="skill">\u3010\u9F99\u80C6\u3011</div><div class="skillinfo">\u589E\u52A0\u63CF\u8FF0\u201C\u4F60\u6BCF\u53D1\u52A8\u4E00\u6B21\u2018\u9F99\u80C6\u2019\u4FBF\u6478\u4E00\u5F20\u724C\u201D</div><div class="skill">\u3010\u94C1\u9A91\u3011</div><div class="skillinfo">\u5C06\u201C\u4E00\u5F20\u660E\u7F6E\u7684\u6B66\u5C06\u724C\u201D\u6539\u4E3A\u201C\u6240\u6709\u660E\u7F6E\u7684\u6B66\u5C06\u724C\u201D</div><div class="skill">\u3010\u70C8\u5F13\u3011</div><div class="skillinfo">\u589E\u52A0\u63CF\u8FF0\u201C\u4F60\u7684\u653B\u51FB\u8303\u56F4+1\u201D</div></div>'
    }
  },
  jizhao: {
    derivation: "rerende",
    unique: true,
    audio: 2,
    enable: "chooseToUse",
    mark: true,
    skillAnimation: true,
    animationColor: "fire",
    init(player2) {
      player2.storage.jizhao = false;
    },
    filter(event2, player2) {
      if (player2.storage.jizhao) {
        return false;
      }
      if (event2.type == "dying") {
        if (player2 != event2.dying) {
          return false;
        }
        return true;
      }
      return false;
    },
    content() {
      "step 0";
      player.awakenSkill("jizhao");
      player.storage.jizhao = true;
      var num2 = player.maxHp - player.countCards("h");
      if (num2 > 0) {
        player.draw(num2);
      }
      "step 1";
      if (player.hp < 2) {
        player.recover(2 - player.hp);
      }
      "step 2";
      player.removeSkill("wuhujiangdaqi");
      player.changeSkills(["rerende"], ["shouyue"]);
    },
    ai: {
      order: 1,
      skillTagFilter(player2, arg, target2) {
        if (player2 != target2 || player2.storage.jizhao) {
          return false;
        }
      },
      save: true,
      result: {
        player: 10
      }
    },
    intro: {
      content: "limited"
    }
  },
  gzshoucheng: {
    inherit: "shoucheng",
    audio: "shoucheng",
    preHidden: true,
    filter(event2, player2) {
      return game.hasPlayer(function(current) {
        if (current == _status.currentPhase || !current.isFriendOf(player2)) {
          return false;
        }
        var evt = event2.getl(current);
        return evt && evt.hs && evt.hs.length && current.countCards("h") == 0;
      });
    },
    content() {
      "step 0";
      event.list = game.filterPlayer(function(current) {
        if (current == _status.currentPhase || !current.isFriendOf(player)) {
          return false;
        }
        var evt = trigger.getl(current);
        return evt && evt.hs && evt.hs.length;
      }).sortBySeat(_status.currentPhase);
      "step 1";
      var target2 = event.list.shift();
      event.target = target2;
      if (target2.isAlive() && target2.countCards("h") == 0) {
        player.chooseBool(get.prompt2("gzshoucheng", target2)).set("ai", function() {
          return get.attitude(_status.event.player, _status.event.getParent().target) > 0;
        }).setHiddenSkill(event.name);
      } else {
        event.goto(3);
      }
      "step 2";
      if (result.bool) {
        player.logSkill(event.name, target2);
        target2.draw();
      }
      "step 3";
      if (event.list.length) {
        event.goto(1);
      }
    }
  },
  gzyicheng: {
    audio: "yicheng",
    trigger: {
      global: ["useCardToPlayered", "useCardToTargeted"]
    },
    preHidden: true,
    //frequent:true,
    direct: true,
    filter(event2, player2) {
      if (event2.card.name != "sha") {
        return false;
      }
      if (event2.name == "useCardToPlayered" && !event2.isFirstTarget) {
        return false;
      }
      var target2 = lib.skill.gzyicheng.logTarget(event2, player2);
      if (target2 == player2) {
        return true;
      }
      return target2.inline(player2) && target2.isAlive() && player2.hasSkill("gzyicheng");
    },
    logTarget(event2, player2) {
      return event2.name == "useCardToPlayered" ? event2.player : event2.target;
    },
    content() {
      "step 0";
      var target2 = lib.skill.gzyicheng.logTarget(trigger, player);
      event.target = target2;
      target2.chooseBool(get.prompt("gzyicheng"), "\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u5F20\u724C").set("frequentSkill", "gzyicheng");
      "step 1";
      if (result.bool) {
        player.logSkill("gzyicheng", target2);
        target2.draw();
        target2.chooseToDiscard("he", true);
      }
    }
  },
  gzhuyuan: {
    audio: "huyuan",
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    preHidden: true,
    filter(event2, player2) {
      return player2.countCards("he") > 0;
    },
    content() {
      "step 0";
      player.chooseCardTarget({
        filterCard: true,
        position: "he",
        filterTarget(card2, player2, target3) {
          if (player2 == target3) {
            return false;
          }
          var card2 = ui.selected.cards[0];
          if (get.type(card2) != "equip") {
            return true;
          }
          return target3.canEquip(card2);
        },
        prompt: get.prompt2("gzhuyuan"),
        complexSelect: true,
        ai1(card2) {
          if (!_status.event.goon) {
            return false;
          }
          var player2 = _status.event.player;
          if (get.type(card2) != "equip") {
            return 0;
          }
          return 7.5 - get.value(card2);
        },
        ai2(target3) {
          if (!_status.event.goon) {
            return false;
          }
          var player2 = _status.event.player, card2 = ui.selected.cards[0];
          return get.effect(target3, card2, player2, player2);
        },
        goon: game.hasPlayer(function(current) {
          return get.effect(current, { name: "guohe_copy", position: "ej" }, player, player) > 0;
        })
      }).setHiddenSkill("gzhuyuan");
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0], card = result.cards[0];
        player.logSkill("gzhuyuan", target2);
        if (get.type(card) == "equip") {
          player.$give(card, target2, false);
          game.delayx();
          target2.equip(card);
        } else {
          player.give(card, target2);
          event.finish();
        }
      } else {
        event.finish();
      }
      "step 2";
      if (game.hasPlayer(function(current) {
        return current.hasCard(function(card2) {
          return lib.filter.canBeDiscarded(card2, player, current);
        }, "ej");
      })) {
        player.chooseTarget("\u662F\u5426\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20\u724C\uFF1F", function(card2, player2, target3) {
          return target3.hasCard(function(card3) {
            return lib.filter.canBeDiscarded(card3, player2, target3);
          }, "ej");
        }).set("ai", function(target3) {
          const player2 = _status.event.player;
          return get.effect(target3, { name: "guohe_copy", position: "ej" }, player2, player2);
        });
      } else {
        event.finish();
      }
      "step 3";
      if (result.bool) {
        var target2 = result.targets[0];
        player.line(target2, "thunder");
        player.discardPlayerCard(target2, true, "ej");
      }
    }
  },
  huyuan: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    preHidden: true,
    filter(event2, player2) {
      return player2.countCards("he", { type: "equip" }) > 0;
    },
    content() {
      "step 0";
      player.chooseCardTarget({
        filterCard(card) {
          return get.type(card) == "equip";
        },
        position: "he",
        filterTarget(card, player2, target3) {
          return target3.canEquip(card);
        },
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target3) {
          return get.attitude(_status.event.player, target3) - 3;
        },
        prompt: get.prompt2("huyuan")
      }).setHiddenSkill("huyuan");
      "step 1";
      if (result.bool) {
        var target2 = result.targets[0];
        player.logSkill("huyuan", target2);
        event.current = target2;
        target2.equip(result.cards[0]);
        if (target2 != player) {
          player.$give(result.cards, target2, false);
          game.delay(2);
        }
        player.chooseTarget("\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u7684\u4E00\u5F20\u724C", function(card, player2, target3) {
          var source = _status.event.source;
          return get.distance(source, target3) <= 1 && source != target3 && target3.countCards("he");
        }).set("ai", function(target3) {
          var player2 = _status.event.player;
          return get.effect(target3, { name: "guohe_copy2" }, player2, player2);
        }).set("source", target2);
      } else {
        event.finish();
      }
      "step 2";
      if (result.bool && result.targets.length) {
        event.current.line(result.targets, "green");
        player.discardPlayerCard(true, result.targets[0], "he");
      }
    }
  },
  heyi: {
    zhenfa: "inline",
    global: "heyi_distance"
  },
  heyi_distance: {
    mod: {
      globalTo(from, to, distance) {
        if (game.hasPlayer(function(current) {
          return current.hasSkill("heyi") && current.inline(to);
        })) {
          return distance + 1;
        }
      }
    }
  },
  tianfu: {
    init(player2) {
      player2.checkMainSkill("tianfu");
    },
    mainSkill: true,
    inherit: "kanpo",
    zhenfa: "inline",
    viewAsFilter(player2) {
      return _status.currentPhase && _status.currentPhase.inline(player2) && !player2.hasSkill("kanpo") && player2.countCards("h", { color: "black" }) > 0;
    }
  },
  yizhi: {
    init(player2) {
      if (player2.checkViceSkill("yizhi") && !player2.viceChanged) {
        player2.removeMaxHp();
      }
    },
    viceSkill: true,
    inherit: "guanxing",
    filter(event2, player2) {
      return !player2.hasSkill("guanxing");
    }
  },
  gzshangyi: {
    audio: "shangyi",
    enable: "phaseUse",
    usable: 1,
    filter(event2, player2) {
      return player2.countCards("h") > 0;
    },
    filterTarget(card, player2, target2) {
      return player2 != target2 && (target2.countCards("h") || target2.isUnseen(2));
    },
    content() {
      "step 0";
      target.viewHandcards(player);
      "step 1";
      if (!target.countCards("h")) {
        event._result = { index: 1 };
      } else if (!target.isUnseen(2)) {
        event._result = { index: 0 };
      } else {
        player.chooseControl().set("choiceList", ["\u89C2\u770B" + get.translation(target) + "\u7684\u624B\u724C\u5E76\u53EF\u4EE5\u5F03\u7F6E\u5176\u4E2D\u7684\u4E00\u5F20\u9ED1\u8272\u724C", "\u89C2\u770B" + get.translation(target) + "\u7684\u6240\u6709\u6697\u7F6E\u7684\u6B66\u5C06\u724C"]);
      }
      "step 2";
      if (result.index == 0) {
        player.discardPlayerCard(target, "h").set("filterButton", function(button) {
          return get.color(button.link) == "black";
        }).set("visible", true);
      } else {
        player.viewCharacter(target, 2);
      }
    },
    ai: {
      order: 11,
      result: {
        target(player2, target2) {
          return -target2.countCards("h");
        }
      },
      threaten: 1.1
    }
  },
  niaoxiang: {
    zhenfa: "siege",
    audio: "zniaoxiang",
    global: "niaoxiang_sha",
    preHidden: true,
    trigger: { global: "useCardToPlayered" },
    filter(event2, player2) {
      if (event2.card.name != "sha") {
        return false;
      }
      if (game.countPlayer() < 4) {
        return false;
      }
      return player2.siege(event2.target) && event2.player.siege(event2.target);
    },
    forced: true,
    locked: false,
    forceaudio: true,
    logTarget: "target",
    content() {
      var id = trigger.target.playerid;
      var map = trigger.getParent().customArgs;
      if (!map[id]) {
        map[id] = {};
      }
      if (typeof map[id].shanRequired == "number") {
        map[id].shanRequired++;
      } else {
        map[id].shanRequired = 2;
      }
    }
  },
  fengshi: {
    audio: "zfengshi",
    zhenfa: "siege",
    trigger: { global: "useCardToPlayered" },
    filter(event2, player2) {
      if (event2.card.name != "sha" || game.countPlayer() < 4) {
        return false;
      }
      return player2.siege(event2.target) && event2.player.siege(event2.target) && event2.target.countCards("e");
    },
    logTarget: "target",
    content() {
      trigger.target.chooseToDiscard("e", true);
    }
  },
  gzguixiu: {
    unique: true,
    audio: "guixiu",
    trigger: { player: ["showCharacterAfter", "removeCharacterBefore"] },
    filter(event2, player2) {
      if (event2.name == "removeCharacter" || event2.name == "changeVice") {
        return get.character(event2.toRemove, 3).includes("gzguixiu") && player2.isDamaged();
      }
      return event2.toShow.some((name) => {
        return get.character(name, 3).includes("gzguixiu");
      });
    },
    content() {
      if (trigger.name == "showCharacter") {
        player.draw(2);
      } else {
        player.recover();
      }
    }
  },
  gzcunsi: {
    derivation: "gzyongjue",
    enable: "phaseUse",
    audio: "cunsi",
    filter(event2, player2) {
      return player2.checkMainSkill("gzcunsi", false) || player2.checkViceSkill("gzcunsi", false);
    },
    unique: true,
    forceunique: true,
    filterTarget: true,
    skillAnimation: true,
    animationColor: "orange",
    content() {
      "step 0";
      if (player.checkMainSkill("gzcunsi", false)) {
        player.removeCharacter(0);
      } else {
        player.removeCharacter(1);
      }
      "step 1";
      target.addSkills("gzyongjue");
      if (target != player) {
        target.draw(2);
      }
    },
    ai: {
      order: 9,
      result: {
        player(player2, target2) {
          var num2 = 0;
          if (player2.isDamaged() && target2.isFriendOf(player2)) {
            num2++;
            if (target2.hasSkill("kanpo")) {
              num2 += 0.5;
            }
            if (target2.hasSkill("liegong")) {
              num2 += 0.5;
            }
            if (target2.hasSkill("tieji")) {
              num2 += 0.5;
            }
            if (target2.hasSkill("gzrende")) {
              num2 += 1.2;
            }
            if (target2.hasSkill("longdan")) {
              num2 += 1.2;
            }
            if (target2.hasSkill("paoxiao")) {
              num2 += 1.2;
            }
            if (target2.hasSkill("zhangwu")) {
              num2 += 1.5;
            }
            if (target2 != player2) {
              num2 += 0.5;
            }
          }
          return num2;
        }
      }
    }
  },
  gzyongjue: {
    audio: "yongjue",
    trigger: { global: "useCardAfter" },
    filter(event2, player2) {
      if (event2 == event2.player.getHistory("useCard")[0] && event2.card.name == "sha" && _status.currentPhase == event2.player && event2.player.isFriendOf(player2)) {
        for (var i = 0; i < event2.cards.length; i++) {
          if (get.position(event2.cards[i], true) == "o") {
            return true;
          }
        }
      }
      return false;
    },
    mark: true,
    intro: {
      content: "\u82E5\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u4E00\u540D\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\u4E3A\u3010\u6740\u3011\uFF0C\u5219\u8BE5\u89D2\u8272\u53EF\u4EE5\u5728\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u5B8C\u6210\u540E\u83B7\u5F97\u4E4B"
    },
    content() {
      var cards2 = [];
      for (var i = 0; i < trigger.cards.length; i++) {
        if (get.position(trigger.cards[i], true) == "o") {
          cards2.push(trigger.cards[i]);
        }
      }
      trigger.player.gain(cards2, "gain2");
    },
    global: "gzyongjue_ai"
  },
  gzyongjue_ai: {
    ai: {
      presha: true,
      skillTagFilter(player2) {
        if (!game.hasPlayer(function(current) {
          return current.isFriendOf(player2) && current.hasSkill("gzyongjue");
        })) {
          return false;
        }
      }
    }
  },
  baoling: {
    trigger: { player: "phaseUseEnd" },
    init(player2) {
      player2.checkMainSkill("baoling");
    },
    mainSkill: true,
    forced: true,
    preHidden: true,
    filter(event2, player2) {
      return player2.hasViceCharacter();
    },
    check(event2, player2) {
      return player2.hp <= 1 || get.guozhanRank(player2.name2, player2) <= 3;
    },
    content() {
      "step 0";
      player.removeCharacter(1);
      "step 1";
      player.removeSkills("baoling");
      player.gainMaxHp(3, true);
      "step 2";
      player.recover(3);
      player.addSkills("benghuai");
    },
    derivation: "benghuai"
  },
  gzmingshi: {
    audio: "mingshi",
    trigger: { player: "damageBegin3" },
    forced: true,
    preHidden: true,
    filter(event2, player2) {
      return event2.num > 0 && event2.source && event2.source.isUnseen(2);
    },
    content() {
      trigger.num--;
    },
    ai: {
      effect: {
        target(card, player2, target2) {
          if (player2.hasSkillTag("jueqing", false, target2)) {
            return;
          }
          if (!player2.isUnseen(2)) {
            return;
          }
          var num2 = get.tag(card, "damage");
          if (num2) {
            if (num2 > 1) {
              return 0.5;
            }
            return 0;
          }
        }
      }
    }
  },
  hunshang: {
    init(player2) {
      if (player2.checkViceSkill("hunshang") && !player2.viceChanged) {
        player2.removeMaxHp();
      }
    },
    viceSkill: true,
    group: ["hunshang_yingzi", "hunshang_yinghun"]
  },
  reyingzi_sunce: { audio: 2 },
  yinghun_sunce: { audio: 2 },
  hunshang_yingzi: {
    inherit: "yingzi",
    audio: "reyingzi_sunce",
    filter(event2, player2) {
      return player2.hp <= 1 && !player2.hasSkill("yingzi");
    }
  },
  hunshang_yinghun: {
    inherit: "yinghun",
    audio: "yinghun_sunce",
    filter(event2, player2) {
      return player2.hp <= 1 && player2.isDamaged() && !player2.hasSkill("yinghun");
    }
  },
  yingyang: {
    audio: 2,
    trigger: { player: "compare", target: "compare" },
    filter(event2) {
      return !event2.iwhile;
    },
    direct: true,
    preHidden: true,
    content() {
      "step 0";
      player.chooseControl("\u70B9\u6570+3", "\u70B9\u6570-3", "cancel2").set("prompt", get.prompt2("yingyang")).set("ai", function() {
        if (_status.event.small) {
          return 1;
        } else {
          return 0;
        }
      }).set("small", trigger.small);
      "step 1";
      if (result.index != 2) {
        player.logSkill("yingyang");
        if (result.index == 0) {
          game.log(player, "\u62FC\u70B9\u724C\u70B9\u6570+3");
          if (player == trigger.player) {
            trigger.num1 += 3;
            if (trigger.num1 > 13) {
              trigger.num1 = 13;
            }
          } else {
            trigger.num2 += 3;
            if (trigger.num2 > 13) {
              trigger.num2 = 13;
            }
          }
        } else {
          game.log(player, "\u62FC\u70B9\u724C\u70B9\u6570-3");
          if (player == trigger.player) {
            trigger.num1 -= 3;
            if (trigger.num1 < 1) {
              trigger.num1 = 1;
            }
          } else {
            trigger.num2 -= 3;
            if (trigger.num2 < 1) {
              trigger.num2 = 1;
            }
          }
        }
      }
    }
  },
  gzqianxi: {
    audio: "qianxi",
    trigger: { player: "phaseZhunbeiBegin" },
    content() {
      "step 0";
      player.judge();
      "step 1";
      event.color = result.color;
      player.chooseTarget(function(card, player2, target2) {
        return player2 != target2 && get.distance(player2, target2) <= 1;
      }, true).set("ai", function(target2) {
        return -get.attitude(_status.event.player, target2);
      });
      "step 2";
      if (result.bool && result.targets.length) {
        result.targets[0].storage.qianxi2 = event.color;
        result.targets[0].addSkill("qianxi2");
        player.line(result.targets, "green");
        game.addVideo("storage", result.targets[0], ["qianxi2", event.color]);
      }
    }
  },
  gzduanchang: {
    audio: "duanchang",
    trigger: { player: "die" },
    forced: true,
    forceDie: true,
    filter(event2, player2) {
      return event2.source && event2.source.isIn() && event2.source != player2 && (event2.source.hasMainCharacter() || event2.source.hasViceCharacter());
    },
    content() {
      "step 0";
      if (!trigger.source.hasViceCharacter()) {
        event._result = { control: "\u4E3B\u5C06" };
      } else if (!trigger.source.hasMainCharacter()) {
        event._result = { control: "\u526F\u5C06" };
      } else {
        player.chooseControl("\u4E3B\u5C06", "\u526F\u5C06", function() {
          return _status.event.choice;
        }).set("prompt", "\u4EE4" + get.translation(trigger.source) + "\u5931\u53BB\u4E00\u5F20\u6B66\u5C06\u724C\u7684\u6240\u6709\u6280\u80FD").set("forceDie", true).set(
          "choice",
          (function() {
            var rank = get.guozhanRank(trigger.source.name1, trigger.source) - get.guozhanRank(trigger.source.name2, trigger.source);
            if (rank == 0) {
              rank = Math.random() > 0.5 ? 1 : -1;
            }
            return rank * get.attitude(player, trigger.source) > 0 ? "\u526F\u5C06" : "\u4E3B\u5C06";
          })()
        );
      }
      "step 1";
      var skills;
      if (result.control == "\u4E3B\u5C06") {
        trigger.source.showCharacter(0);
        game.broadcastAll(function(player2) {
          player2.node.avatar.classList.add("disabled");
        }, trigger.source);
        skills = lib.character[trigger.source.name][3];
        game.log(trigger.source, "\u5931\u53BB\u4E86\u4E3B\u5C06\u6280\u80FD");
      } else {
        trigger.source.showCharacter(1);
        game.broadcastAll(function(player2) {
          player2.node.avatar2.classList.add("disabled");
        }, trigger.source);
        skills = lib.character[trigger.source.name2][3];
        game.log(trigger.source, "\u5931\u53BB\u4E86\u526F\u5C06\u6280\u80FD");
      }
      var list = skills.filter((skill) => {
        const info = get.info(skill);
        return info && !info.charlotte && !info.persevereSkill;
      });
      if (list.length) {
        trigger.source.removeSkills(list);
      }
      player.line(trigger.source, "green");
    },
    logTarget: "source",
    ai: {
      threaten(player2, target2) {
        if (target2.hp == 1) {
          return 0.2;
        }
        return 1.5;
      },
      effect: {
        target(card, player2, target2, current) {
          if (!target2.hasFriend()) {
            return;
          }
          if (target2.hp <= 1 && get.tag(card, "damage")) {
            return [1, 0, 0, -2];
          }
        }
      }
    }
  },
  gzweimu: {
    audio: "weimu",
    trigger: { target: "useCardToTarget", player: "addJudgeBefore" },
    forced: true,
    priority: 15,
    preHidden: true,
    check(event2, player2) {
      return event2.name == "addJudge" || event2.card.name != "chiling" && get.effect(event2.target, event2.card, event2.player, player2) < 0;
    },
    filter(event2, player2) {
      if (event2.name == "addJudge") {
        return get.color(event2.card) == "black";
      }
      return get.type(event2.card, null, false) == "trick" && get.color(event2.card) == "black";
    },
    content() {
      if (trigger.name == "addJudge") {
        trigger.cancel();
        var owner = get.owner(trigger.card);
        if (owner && owner.getCards("hej").includes(trigger.card)) {
          owner.lose(trigger.card, ui.discardPile);
        } else {
          game.cardsDiscard(trigger.card);
        }
        game.log(trigger.card, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
      } else {
        trigger.getParent().targets.remove(player);
      }
    },
    ai: {
      effect: {
        target(card, player2, target2, current) {
          if (get.type(card, "trick") == "trick" && get.color(card) == "black") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  gzqianxun: {
    audio: "qianxun",
    trigger: {
      target: "useCardToTarget",
      player: "addJudgeBefore"
    },
    forced: true,
    preHidden: true,
    priority: 15,
    check(event2, player2) {
      return event2.name == "addJudge" || get.effect(event2.target, event2.card, event2.player, player2) < 0;
    },
    filter(event2, player2) {
      return event2.card.name == (event2.name == "addJudge" ? "lebu" : "shunshou");
    },
    content() {
      if (trigger.name == "addJudge") {
        trigger.cancel();
        var owner = get.owner(trigger.card);
        if (owner && owner.getCards("hej").includes(trigger.card)) {
          owner.lose(trigger.card, ui.discardPile);
        } else {
          game.cardsDiscard(trigger.card);
        }
        game.log(trigger.card, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
      } else {
        trigger.getParent().targets.remove(player);
      }
    },
    ai: {
      effect: {
        target(card, player2, target2, current) {
          if (card.name == "shunshou" || card.name == "lebu") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  gzkongcheng: {
    audio: "kongcheng",
    trigger: { target: "useCardToTarget" },
    forced: true,
    priority: 15,
    check(event2, player2) {
      return get.effect(event2.target, event2.card, event2.player, player2) < 0;
    },
    filter(event2, player2) {
      return player2.countCards("h") == 0 && (event2.card.name == "sha" || event2.card.name == "juedou");
    },
    content() {
      trigger.getParent().targets.remove(player);
    },
    ai: {
      effect: {
        target(card, player2, target2, current) {
          if (target2.countCards("h") == 0 && (card.name == "sha" || card.name == "juedou")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  gzxiaoji: {
    inherit: "xiaoji",
    audio: "xiaoji",
    preHidden: true,
    getIndex(event2, player2) {
      const evt = event2.getl(player2);
      if (evt && evt.player === player2 && evt.es && evt.es.length) {
        return 1;
      }
      return false;
    },
    content() {
      player.draw(player == _status.currentPhase ? 1 : 3);
    }
  },
  gzrende: {
    audio: "rende",
    group: ["gzrende1"],
    enable: "phaseUse",
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    discard: false,
    prepare: "give",
    filterTarget(card, player2, target2) {
      return player2 != target2;
    },
    check(card) {
      if (ui.selected.cards.length > 2) {
        return 0;
      }
      if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
        return 0;
      }
      if (!ui.selected.cards.length && card.name == "du") {
        return 20;
      }
      var player2 = get.owner(card);
      if (player2.hp == player2.maxHp || player2.storage.gzrende < 0 || player2.countCards("h") + player2.storage.gzrende <= 2) {
        if (ui.selected.cards.length) {
          return -1;
        }
        var players = game.filterPlayer();
        for (var i = 0; i < players.length; i++) {
          if (players[i].hasSkill("haoshi") && !players[i].isTurnedOver() && !players[i].hasJudge("lebu") && get.attitude(player2, players[i]) >= 3 && get.attitude(players[i], player2) >= 3) {
            return 11 - get.value(card);
          }
        }
        if (player2.countCards("h") > player2.hp) {
          return 10 - get.value(card);
        }
        if (player2.countCards("h") > 2) {
          return 6 - get.value(card);
        }
        return -1;
      }
      return 10 - get.value(card);
    },
    content() {
      target.gain(cards, player);
      if (typeof player.storage.gzrende != "number") {
        player.storage.gzrende = 0;
      }
      if (player.storage.gzrende >= 0) {
        player.storage.gzrende += cards.length;
        if (player.storage.gzrende >= 3) {
          player.recover();
          player.storage.gzrende = -1;
        }
      }
    },
    ai: {
      order(skill, player2) {
        if (player2.hp == player2.maxHp || player2.storage.gzrende < 0 || player2.countCards("h") + player2.storage.gzrende <= 2) {
          return 1;
        }
        return 10;
      },
      result: {
        target(player2, target2) {
          if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
            return -10;
          }
          if (target2.hasJudge("lebu")) {
            return 0;
          }
          var nh = target2.countCards("h");
          var np = player2.countCards("h");
          if (player2.hp == player2.maxHp || player2.storage.gzrende < 0 || player2.countCards("h") + player2.storage.gzrende <= 2) {
            if (nh >= np - 1 && np <= player2.hp && !target2.hasSkill("haoshi")) {
              return 0;
            }
          }
          return Math.max(1, 5 - nh);
        }
      },
      effect: {
        target_use(card, player2, target2) {
          if (player2 == target2 && get.type(card) == "equip") {
            if (player2.countCards("e", { subtype: get.subtype(card) })) {
              var players = game.filterPlayer();
              for (var i = 0; i < players.length; i++) {
                if (players[i] != player2 && get.attitude(player2, players[i]) > 0) {
                  return 0;
                }
              }
            }
          }
        }
      },
      threaten: 0.8
    }
  },
  gzrende1: {
    trigger: { player: "phaseUseBegin" },
    silent: true,
    content() {
      player.storage.gzrende = 0;
    }
  },
  duoshi: {
    audio: 2,
    enable: "chooseToUse",
    viewAs: { name: "yiyi" },
    usable: 4,
    filterCard: { color: "red" },
    position: "hs",
    viewAsFilter(player2) {
      return player2.countCards("hs", { color: "red" }) > 0;
    },
    check(card) {
      return 5 - get.value(card);
    }
  },
  gzxiaoguo: {
    inherit: "xiaoguo",
    audio: "xiaoguo",
    preHidden: true,
    content() {
      "step 0";
      var nono = Math.abs(get.attitude(player, trigger.player)) < 3;
      if (get.damageEffect(trigger.player, player, player) <= 0) {
        nono = true;
      }
      var next = player.chooseToDiscard(get.prompt2("gzxiaoguo", trigger.player), {
        type: "basic"
      });
      next.set("ai", function(card) {
        if (_status.event.nono) {
          return 0;
        }
        return 8 - get.useful(card);
      });
      next.set("logSkill", ["gzxiaoguo", trigger.player]);
      next.set("nono", nono);
      next.setHiddenSkill("gzxiaoguo");
      "step 1";
      if (result.bool) {
        var nono = get.damageEffect(trigger.player, player, trigger.player) >= 0;
        trigger.player.chooseToDiscard("\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u6216\u53D7\u52301\u70B9\u4F24\u5BB3", "he", { type: "equip" }).set("ai", function(card) {
          if (_status.event.nono) {
            return 0;
          }
          if (_status.event.player.hp == 1) {
            return 10 - get.value(card);
          }
          return 9 - get.value(card);
        }).set("nono", nono);
      } else {
        event.finish();
      }
      "step 2";
      if (!result.bool) {
        trigger.player.damage();
      }
    }
  },
  _mingzhi1: {
    trigger: { player: "phaseBeginStart" },
    //priority:19,
    ruleSkill: true,
    forced: true,
    popup: false,
    filter(event2, player2) {
      return player2.isUnseen(2) && !player2.hasSkillTag("nomingzhi", false, null, true);
    },
    async content(event2, trigger2, player2) {
      var _a, _b;
      const junzhu = _status.connectMode ? lib.configOL.junzhu : get.config("junzhu");
      if (player2.phaseNumber == 1 && player2.isUnseen(0) && junzhu) {
        let name = player2.name1;
        if (name.indexOf("gz_") == 0 && (lib.junList.includes(name.slice(3)) || ((_a = get.character(name)) == null ? void 0 : _a.junName))) {
          const junzhu_name = (_b = get.character(name).junName) != null ? _b : `gz_jun_${name.slice(3)}`, group = lib.character[junzhu_name][1];
          const notChange = game.hasPlayer((current) => get.is.jun(current) && current.identity == group);
          const result2 = notChange ? {
            bool: false
          } : await player2.chooseBool("\u662F\u5426\u5C06\u4E3B\u6B66\u5C06\u724C\u66FF\u6362\u4E3A\u201C" + get.translation(junzhu_name) + "\u201D\uFF1F").set("createDialog", [`\u662F\u5426\u66FF\u6362\u4E3B\u6B66\u5C06\u724C\u4E3A\u541B\u4E3B\u6B66\u5C06\u201C${get.translation(junzhu_name)}\u201D`, [[junzhu_name], "character"]]).forResult();
          if (result2.bool) {
            const maxHp = player2.maxHp;
            player2.reinit(name, junzhu_name, 4);
            const map = {
              gz_jun_liubei: "shouyue",
              gz_jun_zhangjiao: "hongfa",
              gz_jun_sunquan: "jiahe",
              gz_jun_caocao: "jianan",
              gz_jun_jin_simayi: "smyyingshi"
            };
            game.trySkillAudio(map[junzhu_name], player2);
            await player2.showCharacter(0);
            const yelist = game.filterPlayer(function(current) {
              if (current == player2) {
                return current.identity != group;
              }
              if (current.identity != "ye") {
                return false;
              }
              return current.group == group;
            });
            if (yelist.length > 0) {
              const next = game.createEvent("changeGroupInGuozhan", false);
              next.player = player2;
              next.targets = yelist;
              next.fromGroups = yelist.map((current) => current.identity);
              next.toGroup = group;
              next.setContent("emptyEvent");
              player2.line(yelist, "green");
              if (yelist.includes(player2)) {
                game.log(player2, "\u53D8\u56DE\u4E86", `<span data-nature=${get.groupnature(group, "raw")}m>${get.translation(group + 2)}</span>\u8EAB\u4EFD`);
              }
              game.log(
                yelist.filter((current) => current != player2),
                "\u5931\u53BB\u4E86\u91CE\u5FC3\u5BB6\u8EAB\u4EFD"
              );
              game.broadcastAll(
                function(list, group2) {
                  for (let i = 0; i < list.length; i++) {
                    list[i].identity = group2;
                    list[i].group = group2;
                    list[i].setIdentity();
                  }
                },
                yelist,
                group
              );
              await next;
            }
            game.tryResult();
            if (player2.maxHp > maxHp) {
              await player2.recover(player2.maxHp - maxHp);
            }
          }
        }
      }
      let choice = 1;
      for (let i = 0; i < player2.hiddenSkills.length; i++) {
        if (lib.skill[player2.hiddenSkills[i]].ai) {
          let mingzhi = lib.skill[player2.hiddenSkills[i]].ai.mingzhi;
          if (mingzhi == false) {
            choice = 0;
            break;
          }
          if (typeof mingzhi == "function" && mingzhi(trigger2, player2) == false) {
            choice = 0;
            break;
          }
        }
      }
      let control;
      if (player2.isUnseen()) {
        let group = lib.character[player2.name1][1];
        const result2 = await player2.chooseControl("bumingzhi", "\u660E\u7F6E" + get.translation(player2.name1), "\u660E\u7F6E" + get.translation(player2.name2), "tongshimingzhi", true).set("ai", (event3, player3) => {
          if (player3.hasSkillTag("mingzhi_yes")) {
            return get.rand(1, 2);
          }
          if (player3.hasSkillTag("mingzhi_no")) {
            return 0;
          }
          var popu = get.population(lib.character[player3.name1][1]);
          if (popu >= 2 || popu == 1 && game.players.length <= 4) {
            return Math.random() < 0.5 ? 3 : Math.random() < 0.5 ? 2 : 1;
          }
          if (choice == 0) {
            return 0;
          }
          if (get.population(group) > 0 && player3.wontYe()) {
            return Math.random() < 0.2 ? Math.random() < 0.5 ? 3 : Math.random() < 0.5 ? 2 : 1 : 0;
          }
          var nming = 0;
          for (var i = 0; i < game.players.length; i++) {
            if (game.players[i] != player3 && game.players[i].identity != "unknown") {
              nming++;
            }
          }
          if (nming == game.players.length - 1) {
            return Math.random() < 0.5 ? Math.random() < 0.5 ? 3 : Math.random() < 0.5 ? 2 : 1 : 0;
          }
          return Math.random() < 0.1 * nming / game.players.length ? Math.random() < 0.5 ? 3 : Math.random() < 0.5 ? 2 : 1 : 0;
        }).forResult();
        control = result2.control;
      } else {
        if (Math.random() < 0.5) {
          choice = 0;
        }
        if (player2.isUnseen(0)) {
          const result2 = await player2.chooseControl("bumingzhi", "\u660E\u7F6E" + get.translation(player2.name1), true).set("choice", choice).forResult();
          control = result2.control;
        } else if (player2.isUnseen(1)) {
          const result2 = await player2.chooseControl("bumingzhi", "\u660E\u7F6E" + get.translation(player2.name2), true).set("choice", choice).forResult();
          control = result2.control;
        } else {
          return;
        }
      }
      switch (control) {
        case "\u660E\u7F6E" + get.translation(player2.name1):
          await player2.showCharacter(0);
          break;
        case "\u660E\u7F6E" + get.translation(player2.name2):
          await player2.showCharacter(1);
          break;
        case "tongshimingzhi":
          await player2.showCharacter(2);
          break;
      }
    }
  },
  _mingzhi2: {
    trigger: { player: "triggerHidden" },
    forced: true,
    forceDie: true,
    popup: false,
    priority: 10,
    async content(event2, trigger2, player2) {
      var _a;
      const { skill } = trigger2;
      if (get.info(skill).silent) {
        event2.finish();
      } else {
        event2.skillHidden = true;
        const bool1 = game.expandSkills(lib.character[player2.name1][3]).includes(skill);
        const bool2 = game.expandSkills(lib.character[player2.name2][3]).includes(skill);
        const info = get.info(skill);
        const isLockedCost = get.is.locked(skill, player2) && typeof (info == null ? void 0 : info.cost) == "function";
        const choice = (() => {
          var _a2, _b, _c;
          const yes = !(info == null ? void 0 : info.check) || ((_a2 = info == null ? void 0 : info.check) == null ? void 0 : _a2.call(info, trigger2._trigger, player2, trigger2.triggername, trigger2.indexedData));
          if (!yes) {
            return false;
          }
          if (player2.hasSkillTag("mingzhi_no")) {
            return false;
          }
          if (player2.hasSkillTag("mingzhi_yes")) {
            return true;
          }
          if (player2.identity != "unknown") {
            return true;
          }
          if (Math.random() < 0.5) {
            return true;
          }
          if (((_b = info == null ? void 0 : info.ai) == null ? void 0 : _b.mingzhi) === true) {
            return true;
          }
          if ((_c = info == null ? void 0 : info.ai) == null ? void 0 : _c.maixie) {
            return true;
          }
          const group = lib.character[player2.name1][1];
          const popu = get.population(lib.character[player2.name1][1]);
          if (popu >= 2 || popu == 1 && game.players.length <= 4) {
            return true;
          }
          if (get.population(group) > 0 && player2.wontYe()) {
            return Math.random() < 0.2 ? true : false;
          }
          let nming = 0;
          for (let i = 0; i < game.players.length; i++) {
            if (game.players[i] != player2 && game.players[i].identity != "unknown") {
              nming++;
            }
          }
          if (nming == game.players.length - 1) {
            return Math.random() < 0.5 ? true : false;
          }
          return Math.random() < 0.1 * nming / game.players.length ? true : false;
        })();
        if (bool1 && bool2) {
          event2.name1 = player2.name1;
          event2.name2 = player2.name2;
          const result2 = await player2.chooseButton([`\u660E\u7F6E\uFF1A\u8BF7\u9009\u62E9\u4F60\u8981\u660E\u7F6E\u4EE5\u53D1\u52A8\u3010${get.translation(skill)}\u3011\u7684\u89D2\u8272`, [[event2.name1, event2.name2], "character"]]).set("ai", (button) => {
            const { player: player3, choice: choice2 } = get.event();
            if (!choice2) {
              return 0;
            }
            return 1;
          }).set("choice", choice).forResult();
          if ((_a = result2 == null ? void 0 : result2.links) == null ? void 0 : _a.length) {
            const index = event2.name1 == result2.links[0] ? 0 : 1;
            await player2.showCharacter(index);
            if (!isLockedCost) {
              trigger2.revealed = true;
            }
          } else {
            trigger2.untrigger();
            trigger2.cancelled = true;
          }
        } else {
          event2.name1 = bool1 ? player2.name1 : player2.name2;
          const result2 = await player2.chooseBool(`\u662F\u5426\u660E\u7F6E${get.translation(event2.name1)}\u4EE5\u53D1\u52A8\u3010${get.translation(skill)}\u3011\uFF1F`).set("choice", choice).forResult();
          if (result2 == null ? void 0 : result2.bool) {
            const index = bool1 ? 0 : 1;
            await player2.showCharacter(index);
            if (!isLockedCost) {
              trigger2.revealed = true;
            }
          } else {
            trigger2.untrigger();
            trigger2.cancelled = true;
          }
        }
      }
    }
  },
  _mingzhiSelectGroup: {
    trigger: { player: "showCharacterBegin" },
    forced: true,
    forceDie: true,
    popup: false,
    priority: 11,
    async content(event2, trigger2, player2) {
      var _a, _b;
      const checkChange = (name) => lib.selectGroup.includes(lib.character[name][1]);
      if ((_a = trigger2.toShow) == null ? void 0 : _a.every((name) => !checkChange(name))) {
        return;
      }
      if (!lib.selectGroup.includes(player2.identity) && !get.nameList(player2).every((name) => checkChange(name))) {
        return;
      }
      const groups = ["wei", "shu", "wu", "qun", "jin"];
      if (_status.bannedGroup) {
        groups.remove((_b = _status.bannedGroup) == null ? void 0 : _b.slice(6));
      }
      const willBeYe = groups.filter((group) => {
        if (_status.yeidentity && _status.yeidentity.includes(group)) {
          return true;
        }
        if (get.zhu(player2, null, group)) {
          return false;
        }
        const num2 = player2.identity == group ? 0 : 1;
        return get.totalPopulation(group) + num2 > (_status.separatism ? Math.max(get.population() / 2 - 1, 1) : get.population() / 2);
      });
      if (willBeYe == null ? void 0 : willBeYe.length) {
        groups.removeArray(willBeYe);
        groups.add("ye");
      }
      if (!(groups == null ? void 0 : groups.length)) {
        return;
      }
      const { control: newGroup } = await player2.chooseControl(groups).set("prompt", "\u8BF7\u9009\u62E9\u4E00\u4E2A\u65B0\u7684\u52BF\u529B").set("ai", (event3, player3) => {
        const { groups: groups2 } = get.event();
        const getn = (group) => {
          const targets2 = game.filterPlayer((current) => current.identity == group);
          if (!targets2.length || group == "ye") {
            return 1 + Math.random();
          }
          return targets2.reduce((sum, current) => sum + current.hp, 0) / targets2.length + Math.random();
        };
        return groups2.maxBy(getn);
      }).set("groups", groups).forResult();
      if (newGroup != player2.identity) {
        const next = game.createEvent("changeGroupInGuozhan", false);
        next.player = player2;
        next.targets = [player2];
        next.fromGroups = [player2.identity];
        next.toGroup = newGroup;
        next.setContent("emptyEvent");
        game.log(player2, "\u53D8\u66F4\u4E86\u52BF\u529B\u4E3A", `<span data-nature=${get.groupnature(newGroup, "raw")}m>${get.translation(newGroup)}</span>`);
        game.broadcastAll(
          function(player3, group) {
            player3.identity = group;
            player3.group = group;
            player3.setIdentity();
          },
          player2,
          newGroup
        );
        await next;
        game.tryResult();
      }
    }
  },
  _zhenfazhaohuan: {
    enable: "phaseUse",
    usable: 1,
    getConfig(player2, target2) {
      if (target2 == player2 || !target2.isUnseen()) {
        return false;
      }
      var config = {};
      var skills = player2.getSkills();
      for (var i = 0; i < skills.length; i++) {
        var info = get.info(skills[i]).zhenfa;
        if (info) {
          config[info] = true;
        }
      }
      if (config.inline) {
        var next = target2.getNext();
        var previous = target2.getPrevious();
        if (next == player2 || previous == player2 || next && next.inline(player2) || previous && previous.inline(player2)) {
          return true;
        }
      }
      if (config.siege) {
        if (target2 == player2.getNext().getNext() || target2 == player2.getPrevious().getPrevious()) {
          return true;
        }
      }
      return false;
    },
    filter(event2, player2) {
      if (player2.identity == "ye" || player2.identity == "unknown" || !player2.wontYe(player2.identity)) {
        return false;
      }
      if (player2.hasSkill("undist")) {
        return false;
      }
      if (game.countPlayer(function(current) {
        return !current.hasSkill("undist");
      }) < 4) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return lib.skill._zhenfazhaohuan.getConfig(player2, current);
      });
    },
    content() {
      "step 0";
      event.list = game.filterPlayer(function(current) {
        return current.isUnseen();
      }).sortBySeat();
      "step 1";
      var target2 = event.list.shift();
      event.target = target2;
      if (target2.wontYe(player.identity) && lib.skill._zhenfazhaohuan.getConfig(player, target2)) {
        player.line(target2, "green");
        var list = [];
        if (target2.getGuozhanGroup(0) == player.identity) {
          list.push("\u660E\u7F6E" + get.translation(target2.name1));
        }
        if (target2.getGuozhanGroup(1) == player.identity) {
          list.push("\u660E\u7F6E" + get.translation(target2.name2));
        }
        if (list.length > 0) {
          target2.chooseControl(list, "cancel2").set("prompt", "\u662F\u5426\u54CD\u5E94" + get.translation(player) + "\u53D1\u8D77\u7684\u9635\u6CD5\u53EC\u5524\uFF1F").set("ai", function() {
            return Math.random() < 0.5 ? 0 : 1;
          });
        } else {
          event.goto(3);
        }
      } else {
        event.goto(3);
      }
      "step 2";
      if (result.control != "cancel2") {
        if (result.control == "\u660E\u7F6E" + get.translation(target2.name1)) {
          target2.showCharacter(0);
        } else {
          target2.showCharacter(1);
        }
      }
      "step 3";
      if (event.list.length) {
        event.goto(1);
      }
      "step 4";
      game.delay();
    },
    ai: {
      order: 5,
      result: {
        player: 1
      }
    }
  },
  // OL国战曹植 by WeiqiaoCode
  gz_ol_jiushi: {
    preHidden: true,
    group: ["gz_ol_jiushi_use", "gz_ol_jiushi_recast"],
    subSkill: {
      use: {
        trigger: {
          player: "showCharacterEnd"
        },
        filter(event2, player2) {
          const current = _status.currentPhase;
          if (!(current == null ? void 0 : current.isIn())) {
            return false;
          }
          const card = new lib.element.VCard({ name: "jiu", isCard: true });
          return current.hasUseTarget(card);
        },
        async cost(event2, trigger2, player2) {
          const current = _status.currentPhase;
          const result2 = await player2.chooseBool(`\u9152\u8BD7\uFF1A\u662F\u5426\u4EE4${get.translation(current)}\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\uFF1F`).set("ai", () => true).forResult();
          event2.result = {
            bool: result2.bool
          };
        },
        async content(event2, trigger2, player2) {
          const current = _status.currentPhase;
          if (current == null ? void 0 : current.isIn()) {
            await current.chooseUseTarget(new lib.element.VCard({ name: "jiu", isCard: true }), true);
          }
        }
      },
      recast: {
        trigger: {
          player: "damageEnd"
        },
        filter(event2, player2) {
          return !player2.isUnseen(0) && !player2.isUnseen(1) && player2.countCards("he", (card) => get.suit(card) == "club" && player2.canRecast(card)) > 0;
        },
        async cost(event2, trigger2, player2) {
          const result2 = await player2.chooseCard("he", [1, Infinity], "\u9152\u8BD7\uFF1A\u662F\u5426\u91CD\u94F8\u4EFB\u610F\u5F20\u6885\u82B1\u724C\u5E76\u6697\u7F6E\u66F9\u690D\uFF1F", (card, player3) => {
            return get.suit(card) == "club" && player3.canRecast(card);
          }).set("ai", (card) => 6 - get.value(card)).forResult();
          event2.result = {
            bool: result2.bool,
            cards: result2.cards
          };
        },
        async content(event2, trigger2, player2) {
          await player2.recast(event2.cards);
          if (player2.name1 == "gz_ol_caozhi" && !player2.isUnseen(0)) {
            await player2.hideCharacter(0);
          } else if (player2.name2 == "gz_ol_caozhi" && !player2.isUnseen(1)) {
            await player2.hideCharacter(1);
          }
        }
      }
    }
  },
  gz_ol_zongpei: {
    preHidden: true,
    usable: 1,
    trigger: {
      global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter"]
    },
    filter(event2, player2) {
      return lib.skill.gz_ol_zongpei.getCards(event2, player2).length > 0;
    },
    async cost(event2, trigger2, player2) {
      const cards2 = lib.skill.gz_ol_zongpei.getCards(trigger2, player2);
      const result2 = await player2.chooseBool(`\u7EB5\u8F94\uFF1A\u662F\u5426\u83B7\u5F97${get.translation(cards2)}\uFF1F`).set("ai", () => true).forResult();
      event2.result = {
        bool: result2.bool
      };
    },
    async content(event2, trigger2, player2) {
      const cards2 = lib.skill.gz_ol_zongpei.getCards(trigger2, player2);
      if (cards2.length) {
        await player2.gain({
          cards: cards2,
          animate: "gain2"
        });
      }
    },
    isZongpeiCard(card) {
      if (get.type(card, "trick") == "trick") {
        return true;
      }
      return ["equip3", "equip4"].includes(get.subtype(card, false));
    },
    getCards(event2, player2) {
      var _a;
      if (event2.getParent().name == "useCard") {
        return [];
      }
      let cards2 = [];
      if (event2.name == "lose") {
        if (event2.player == player2 || event2.type == "use" || event2.position != ui.discardPile) {
          return [];
        }
        cards2 = event2.cards2 || event2.cards || [];
      } else if (event2.name == "loseAsync") {
        for (const current of game.players.concat(game.dead)) {
          if (current == player2) {
            continue;
          }
          const evt = event2.getl(current);
          if ((_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.length) {
            cards2.addArray(evt.cards2);
          }
        }
      } else if (event2.name == "cardsDiscard") {
        const parent = event2.getParent();
        const related = parent.name == "orderingDiscard" ? parent.relatedEvent : parent;
        const source = (related == null ? void 0 : related.player) || event2.discarder;
        if (!source || source == player2 || (related == null ? void 0 : related.name) == "useCard" || event2.type == "use") {
          return [];
        }
        cards2 = event2.cards || [];
      }
      return cards2.filter((card) => get.position(card, true) == "d" && lib.skill.gz_ol_zongpei.isZongpeiCard(card)).toUniqued();
    }
  },
  // OL国战孙峻 by WeiqiaoCode
  gz_ol_suchao: {
    enable: "phaseUse",
    usable: 1,
    selectTarget: [1, 3],
    multitarget: true,
    filter(event2, player2) {
      return game.hasPlayer((current) => current != player2 && current.countCards("h") > player2.countCards("h"));
    },
    filterTarget(card, player2, target2) {
      return target2 != player2 && target2.countCards("h") > player2.countCards("h");
    },
    async content(event2, trigger2, player2) {
      const targets2 = event2.targets.slice(0).filter((target2) => target2.isIn());
      if (!targets2.length) {
        return;
      }
      player2.addTempSkill("gz_ol_suchao_after", "phaseUseAfter");
      player2.markAuto("gz_ol_suchao_after", targets2);
      await game.doAsyncInOrder(targets2, async (target2) => {
        await target2.damage({ source: player2 });
      });
    },
    ai: {
      order: 7,
      result: {
        target(player2, target2) {
          return get.damageEffect(target2, player2, player2);
        }
      }
    },
    subSkill: {
      after: {
        charlotte: true,
        trigger: {
          player: "phaseUseEnd"
        },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return player2.getStorage("gz_ol_suchao_after").some((target2) => target2 == null ? void 0 : target2.isIn());
        },
        async content(event2, trigger2, player2) {
          const targets2 = player2.getStorage("gz_ol_suchao_after").filter((target2) => target2 == null ? void 0 : target2.isIn()).toUniqued();
          player2.unmarkAuto("gz_ol_suchao_after", targets2);
          await game.doAsyncInOrder(targets2, async (target2) => {
            if (!target2.isIn()) {
              return;
            }
            await target2.recover();
            if (!target2.isIn() || !player2.isIn()) {
              return;
            }
            const next = target2.chooseToUse(
              function(card, player3, event3) {
                return get.name(card) == "sha" && lib.filter.filterCard.apply(this, arguments);
              },
              `\u8083\u671D\uFF1A\u662F\u5426\u5BF9${get.translation(player2)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F`
            );
            next.set("targetRequired", true);
            next.set("complexSelect", true);
            next.set("complexTarget", true);
            next.set("filterTarget", function(card, player3, target3) {
              if (target3 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
                return false;
              }
              return lib.filter.targetEnabled.apply(this, arguments);
            });
            next.set("sourcex", player2);
            next.set("addCount", false);
            await next;
          });
        }
      }
    }
  },
  gz_ol_zhulian: {
    forced: true,
    trigger: {
      global: "damageBegin1"
    },
    filter(event2, player2) {
      var _a;
      if (_status.currentPhase != player2 || !((_a = event2.player) == null ? void 0 : _a.isIn())) {
        return false;
      }
      return lib.skill.gz_ol_zhulian.hasTaoRecord(event2.player);
    },
    async content(event2, trigger2, player2) {
      trigger2.num++;
    },
    hasTaoRecord(target2) {
      if (target2.hasHistory("useCard", (evt) => {
        var _a;
        return ((_a = evt.card) == null ? void 0 : _a.name) == "tao";
      }) || game.getGlobalHistory("useCard", (evt) => {
        var _a, _b;
        return ((_a = evt.card) == null ? void 0 : _a.name) == "tao" && ((_b = evt.targets) == null ? void 0 : _b.includes(target2));
      }).length) {
        return true;
      }
      return false;
    }
  },
  // OL国战蹇硕 by WeiqiaoCode
  gz_ol_shantong: {
    preHidden: true,
    trigger: {
      global: "phaseZhunbeiBegin"
    },
    filter(event2, player2) {
      const target2 = event2.player;
      return (target2 == null ? void 0 : target2.isIn()) && target2.isFriendOf(player2) && !target2.isUnseen(0) && !target2.isUnseen(1);
    },
    async cost(event2, trigger2, player2) {
      const target2 = trigger2.player;
      const next = target2.chooseControl("\u4E3B\u5C06", "\u526F\u5C06", "cancel2");
      next.set("prompt", "\u64C5\u7EDF\uFF1A\u662F\u5426\u6697\u7F6E\u4E00\u5F20\u6B66\u5C06\u724C\uFF0C\u4EE4\u6B64\u56DE\u5408\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF1F");
      next.set("ai", () => "\u526F\u5C06");
      const result2 = await next.forResult();
      if (result2.control != "cancel2") {
        event2.result = {
          bool: true,
          cost_data: result2.control == "\u4E3B\u5C06" ? 0 : 1
        };
      }
    },
    async content(event2, trigger2, player2) {
      const target2 = trigger2.player;
      const index = event2.cost_data;
      const name = index == 0 ? target2.name1 : target2.name2;
      await target2.hideCharacter(index);
      target2.storage.gz_ol_shantong_effect = true;
      target2.storage.gz_ol_shantong_watch = {
        source: player2,
        name
      };
      target2.addTempSkill("gz_ol_shantong_effect", "phaseAfter");
      target2.addTempSkill("gz_ol_shantong_watch", "phaseAfter");
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: {
          player: "useCardAfter"
        },
        forced: true,
        popup: false,
        filter(event2, player2) {
          return !!player2.storage.gz_ol_shantong_effect;
        },
        async content(event2, trigger2, player2) {
          player2.removeSkill("gz_ol_shantong_effect");
        },
        mod: {
          cardUsable(card, player2) {
            if (player2.storage.gz_ol_shantong_effect) {
              return Infinity;
            }
          },
          targetInRange(card, player2) {
            if (player2.storage.gz_ol_shantong_effect) {
              return true;
            }
          }
        }
      },
      watch: {
        charlotte: true,
        onremove: true,
        trigger: {
          player: "showCharacterEnd"
        },
        forced: true,
        popup: false,
        filter(event2, player2) {
          var _a;
          const info = player2.storage.gz_ol_shantong_watch;
          return !!info && ((_a = event2.toShow) == null ? void 0 : _a.includes(info.name));
        },
        async content(event2, trigger2, player2) {
          const info = player2.storage.gz_ol_shantong_watch;
          const source = info == null ? void 0 : info.source;
          player2.removeSkill("gz_ol_shantong_watch");
          if (!(source == null ? void 0 : source.isIn()) || !player2.isIn()) {
            return;
          }
          await player2.damage({ source });
          const cards2 = player2.getCards("h");
          if (cards2.length && source.isIn() && player2.isIn()) {
            await source.gain({
              cards: cards2,
              source: player2,
              animate: "giveAuto"
            });
          }
        }
      }
    }
  },
  gz_ol_qiuchou: {
    forced: true,
    forceDie: true,
    preHidden: true,
    trigger: {
      player: "dieAfter",
      source: "dieAfter"
    },
    filter(event2, player2) {
      if (event2.player == player2) {
        return event2.source && event2.source.isFriendOf(player2);
      }
      return event2.source == player2;
    },
    async content(event2, trigger2, player2) {
      const target2 = trigger2.player == player2 ? trigger2.source : player2;
      if (target2 == null ? void 0 : target2.isIn()) {
        await target2.changeVice(true);
      }
    },
    ai: {
      noDieAfter: true,
      noDieAfter2: true,
      skillTagFilter(player2, tag, target2) {
        if (tag == "noDieAfter") {
          return target2 == null ? void 0 : target2.isFriendOf(player2);
        }
        return true;
      }
    }
  },
  ushio_huanxin: {
    trigger: {
      player: ["damageEnd", "useCardAfter"],
      source: "damageSource"
    },
    frequent: true,
    preHidden: true,
    filter(event2, player2, name) {
      if (name == "useCardAfter") {
        return get.type(event2.card) == "equip";
      }
      if (name == "damageEnd") {
        return true;
      }
      return event2.getParent().name == "sha";
    },
    content() {
      player.judge().set("callback", function() {
        var card = event.judgeResult.card;
        if (card && get.position(card, true) == "o") {
          player.gain(card, "gain2");
          player.chooseToDiscard(true, "he");
        }
      });
    }
  },
  ushio_xilv: {
    trigger: { player: "judgeEnd" },
    forced: true,
    preHidden: true,
    content() {
      player.addTempSkill("ushio_xilv2", { player: "phaseJieshu" });
      player.addMark("ushio_xilv2", 1, false);
    }
  },
  ushio_xilv2: {
    onremove: true,
    charlotte: true,
    mod: {
      maxHandcard(player2, num2) {
        return num2 + player2.countMark("ushio_xilv2");
      }
    },
    intro: {
      content: "\u624B\u724C\u4E0A\u9650+#"
    }
  }
};
export {
  rest_default as default
};
