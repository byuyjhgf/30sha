import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //九鼎-徐晃
  jdsbduanliang: {
    audio: "sbduanliang",
    inherit: "sbduanliang",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.chooseToDuiben(target).set("title", "\u8C0B\u5F08").set("namelist", ["\u56FA\u5B88\u57CE\u6C60", "\u7A81\u51FA\u91CD\u56F4", "\u56F4\u57CE\u65AD\u7CAE", "\u64C2\u9F13\u8FDB\u519B"]).set("translationList", [`\u4EE5\u9632\u6B62${get.translation(player)}\u901A\u8FC7\u6B64\u6280\u80FD\u5BF9\u4F60\u4F7F\u7528\u3010\u51B3\u6597\u3011`, `\u4EE5\u9632\u6B62${get.translation(player)}\u901A\u8FC7\u6B64\u6280\u80FD\u5BF9\u4F60\u4F7F\u7528\u3010\u5175\u7CAE\u5BF8\u65AD\u3011`, `\u82E5\u6210\u529F\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u975E\u9526\u56CA\u724C\u5F53\u505A\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u5BF9${get.translation(target)}\u4F7F\u7528`, `\u82E5\u6210\u529F\uFF0C\u89C6\u4E3A\u5BF9${get.translation(target)}\u4F7F\u7528\u3010\u51B3\u6597\u3011`]).set("ai", (button) => {
        const source = _status.event.getParent().player;
        const target2 = _status.event.getParent().target;
        if (get.effect(target2, { name: "juedou" }, source, source) >= 10 && button.link[2] === "db_def2" && Math.random() < 0.5) {
          return 10;
        }
        return 1 + Math.random();
      }).forResult();
      if (result.bool) {
        if (result.player === "db_def1") {
          await player.draw();
          if (target.hasJudge("bingliang") && target.countGainableCards(player, "he")) {
            await player.gainPlayerCard(target, "he", true);
          } else {
            const next = player.chooseToUse();
            next.set("openskilldialog", `\u65AD\u7CAE\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u9ED1\u8272\u975E\u9526\u56CA\u724C\u5F53\u4F5C\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u5BF9${get.translation(target)}\u4F7F\u7528\uFF1F`);
            next.set("norestore", true);
            next.set("_backupevent", "jdsbduanliang_backup");
            next.set("custom", {
              add: {},
              replace: { window() {
              } }
            });
            next.backup("jdsbduanliang_backup");
            next.set("targetRequired", true);
            next.set("complexSelect", true);
            next.set("filterTarget", function(card, player2, target2) {
              if (target2 !== _status.event.sourcex) {
                return false;
              }
              return lib.filter.targetEnabled.apply(this, arguments);
            });
            next.set("sourcex", target);
            await next;
          }
        } else {
          const card = { name: "juedou", isCard: true };
          if (player.canUse(card, target)) {
            await player.useCard(card, target);
          }
        }
      }
    },
    subSkill: {
      backup: {
        viewAs: {
          name: "bingliang"
        },
        filterCard(card, player) {
          return get.itemtype(card) === "card" && get.color(card, player) === "black" && get.type2(card) !== "trick";
        },
        position: "hes",
        selectCard: 1,
        check(card) {
          return 6 - get.value(card);
        }
      }
    }
  },
  //九鼎--王元姬
  jdshiren: {
    audio: "shiren",
    trigger: { player: "showCharacterAfter" },
    filter(event, player) {
      var _a;
      if (!((_a = event.toShow) == null ? void 0 : _a.some((i) => {
        var _a2;
        return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("jdshiren");
      }))) {
        return false;
      }
      const target = _status.currentPhase;
      return target && target !== player && target.isAlive() && target.countCards("h") > 0;
    },
    logTarget: () => _status.currentPhase,
    hiddenSkill: true,
    async content(event, trigger, player) {
      const next = game.createEvent("jdyanxi", false);
      next.player = player;
      next.target = _status.currentPhase;
      next.setContent(lib.skill["jdyanxi"].content);
    }
  },
  jdyanxi: {
    audio: "yanxi",
    inherit: "yanxi",
    async content(event, trigger, player) {
      var _a;
      const target = event.target;
      const {
        cards: [card]
      } = await player.choosePlayerCard(target, "h", true).forResult();
      if (card) {
        const videoId = lib.status.videoId++;
        game.addVideo("showCards", player, [`${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u5BB4\u620F\u3011`, get.cardsInfo([card])]);
        game.broadcastAll(
          (card2, id, player2, target2) => {
            let dialog;
            if (player2 === game.me) {
              dialog = ui.create.dialog(`${get.translation(target2)}\u624B\u724C\u5C55\u793A\u4E2D...`);
            } else {
              dialog = ui.create.dialog(`${get.translation(player2)}\u5BF9${get.translation(target2)}\u53D1\u52A8\u4E86\u3010\u5BB4\u620F\u3011`, [card2]);
            }
            dialog.forcebutton = true;
            dialog.videoId = id;
          },
          card,
          videoId,
          player,
          target
        );
        await game.delay(2);
        game.broadcastAll("closeDialog", videoId);
        let cards = [card].concat(get.cards(2)).randomSort();
        game.log(player, "\u5C55\u793A\u4E86", cards);
        const videoIdx = lib.status.videoId++;
        const str = `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u5BB4\u620F\u3011`;
        game.broadcastAll(
          (str2, id, cards2) => {
            const dialog = ui.create.dialog(str2, cards2);
            dialog.videoId = id;
          },
          str,
          videoIdx,
          cards
        );
        game.addVideo("showCards", player, [str, get.cardsInfo(cards)]);
        const func = (id, target2) => {
          const dialog = get.idDialog(id);
          if (dialog) {
            dialog.content.firstChild.innerHTML = `\u731C\u731C\u54EA\u5F20\u662F${get.translation(target2)}\u7684\u624B\u724C\uFF1F`;
          }
        };
        if (player === game.me) {
          func(videoIdx, target);
        } else if (player.isOnline()) {
          player.send(func, videoIdx, target);
        }
        const next = player.chooseButton(true);
        next.set("dialog", videoIdx);
        next.set("ai", (button) => {
          const evt = get.event();
          if (evt.answer) {
            return button.link === evt.answer ? 1 : 0;
          }
          return get.value(button.link, evt.player);
        });
        if (player.hasSkillTag("viewHandcard", null, target, true)) {
          next.set("answer", card);
        }
        const result = await next.forResult();
        game.broadcastAll("closeDialog", videoIdx);
        if (result.bool) {
          const card2 = result.links[0];
          cards.remove(card2);
          if (card2 === card) {
            player.popup("\u6D17\u5177");
            player.$gain2(cards);
            await player.gain(cards, "log");
            await player.gain(card, target, "bySelf", "give");
          } else {
            player.popup("\u676F\u5177");
            await player.gain(card2, "gain2");
            const result2 = await player.chooseToMove("\u5BB4\u620F\uFF1A\u5C06\u5269\u4F59\u7684\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876", true).set("list", [["\u724C\u5806\u9876", cards]]).set("reverse", ((_a = _status.currentPhase) == null ? void 0 : _a.next) && get.attitude(player, _status.currentPhase.next) > 0).set("processAI", (list) => {
              const cards2 = list[0][1].slice(0);
              cards2.sort((a, b) => (_status.event.reverse ? 1 : -1) * (get.value(b) - get.value(a)));
              return [cards2];
            }).forResult();
            if (!result2.bool) {
              return;
            }
            cards = result2.moved[0];
            cards.reverse();
            if (cards.includes(card)) {
              target.$throw(1, 1e3);
              await target.lose([card], ui.special);
            }
            await game.cardsGotoPile(cards, "insert");
            game.log(player, "\u5C06", cards, "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
          }
        }
      }
    }
  },
  //九鼎-华歆
  jdcaozhao: {
    audio: "caozhao",
    trigger: { global: "phaseUseBegin" },
    filter(event, player) {
      if (lib.inpile.every((i) => player.getStorage("jdcaozhao").includes(i))) {
        return false;
      }
      return event.player.countCards("h") && event.player.getHp() <= player.getHp();
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      event.result = await player.choosePlayerCard(target, "h", get.prompt2(event.skill, target)).set("ai", () => {
        const player2 = get.player();
        const target2 = get.event().getTrigger().player;
        if (lib.inpile.some((i) => !player2.getStorage("jdcaozhao").includes(i) && target2.getUseValue(i) * get.attitude(player2, target2) > 0)) {
          return 1 + Math.random();
        }
        return 0;
      }).forResult();
    },
    logTarget: "player",
    round: 1,
    async content(event, trigger, player) {
      const target = trigger.player;
      await player.showCards(event.cards, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u8349\u8BCF\u3011`);
      const result = await player.chooseButton(
        [
          "\u8349\u8BCF\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u57FA\u672C\u724C\u6216\u9526\u56CA\u724C",
          [
            lib.inpile.filter((i) => {
              if (!["basic", "trick"].includes(get.type(i))) {
                return false;
              }
              return !player.getStorage("jdcaozhao").includes(i);
            }),
            "vcard"
          ]
        ],
        true
      ).set("ai", (button) => {
        const player2 = get.player();
        const target2 = get.event().getTrigger().player;
        const sgn = get.sgn(get.attitude(player2, target2));
        const cards = get.event().getParent().cards;
        const card = get.autoViewAs({ name: button.link[2] }, cards);
        if (!target2.hasUseTarget(card) || target2.getUseValue(card) * sgn <= 0) {
          Math.random();
        }
        return 5 + target2.getUseValue(card) * sgn;
      }).forResult();
      if (result.bool) {
        const name = result.links[0][2];
        player.markAuto("jdcaozhao", [name]);
        player.popup(name, "thunder");
        game.log(player, "\u58F0\u660E\u4E86", `#y${get.translation(name)}`);
        const card = get.autoViewAs({ name }, event.cards);
        let resultx;
        if (!target.hasUseTarget(card)) {
          resultx = { bool: false };
        } else {
          resultx = await target.chooseUseTarget(`###\u8349\u8BCF###<div class="text center">\u4F7F\u7528${get.translation(card)}\uFF08${get.translation(event.cards)}\uFF09\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B</div>`, card, false).set("cards", event.cards).forResult();
        }
        if (!resultx.bool) {
          await target.loseHp();
        }
      }
    }
  },
  //九鼎-杨婉
  jdmingxuan: {
    audio: "spmingxuan",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      const num = Math.min(
        player.getCards("h").slice().map((i) => get.suit(i, player)).unique().length,
        game.countPlayer((current) => current !== player && !player.getStorage("jdmingxuan").includes(current))
      );
      return num > 0;
    },
    forced: true,
    async content(event, trigger, player) {
      var _a, _b;
      const num = Math.min(
        player.getCards("h").slice().map((i) => get.suit(i, player)).unique().length,
        game.countPlayer((current) => current !== player && !player.getStorage("jdmingxuan").includes(current))
      );
      const result = await player.chooseCard("h", true, [1, num], `\u7791\u6621\uFF1A\u8BF7\u9009\u62E9\u81F3\u591A${get.cnNumber(num)}\u5F20\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u624B\u724C`, (card, player2) => {
        if (!ui.selected.cards.length) {
          return true;
        }
        return !ui.selected.cards.some((i) => get.suit(i, player2) === get.suit(card));
      }).set("complexCard", true).set("ai", (card) => 6 - get.value(card)).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length) > 0) {
        const cards = result.cards.slice().randomSort();
        const targets = game.filterPlayer((current) => current !== player && !player.getStorage("jdmingxuan").includes(current)).sortBySeat(player);
        const dialog = ui.create.dialog("\u7791\u6621", cards, true);
        _status.dieClose.push(dialog);
        dialog.videoId = lib.status.videoId++;
        event.dialogID = dialog.videoId;
        game.addVideo("cardDialog", null, ["\u7791\u6621", get.cardsInfo(cards), dialog.videoId]);
        game.broadcast(
          (cards2, id) => {
            const dialog2 = ui.create.dialog("\u7791\u6621", cards2, true);
            _status.dieClose.push(dialog2);
            dialog2.videoId = id;
          },
          cards,
          dialog.videoId
        );
        while (cards.length && targets.length) {
          await game.delayx();
          const target = targets.shift();
          const resultx = await target.chooseButton(true, (button) => get.value(button.link, _status.event.player)).set("dialog", event.dialogID).set("closeDialog", false).set("dialogdisplay", true).set("cardFilter", cards.slice()).set("filterButton", (button) => _status.event.cardFilter.includes(button.link)).forResult();
          if ((resultx == null ? void 0 : resultx.bool) && ((_b = resultx.links) == null ? void 0 : _b.length)) {
            const card = resultx.links[0];
            if (card) {
              cards.remove(card);
              const capt = `${get.translation(target)}\u9009\u62E9\u4E86${get.translation(card)}`;
              game.broadcastAll(
                (card2, id, name, capt2) => {
                  const dialog2 = get.idDialog(id);
                  if (dialog2) {
                    dialog2.content.firstChild.innerHTML = capt2;
                    for (const button of dialog2.buttons) {
                      if (button.link === card2) {
                        game.createButtonCardsetion(name, button);
                        break;
                      }
                    }
                    game.addVideo("dialogCapt", null, [dialog2.videoId, dialog2.content.firstChild.innerHTML]);
                  }
                },
                card,
                event.dialogID,
                target.getName(true),
                capt
              );
              await target.gain(card, player, "give");
            }
            const resulty = await target.chooseToUse(
              function(card2, player2, event2) {
                if (get.name(card2) !== "sha") {
                  return false;
                }
                return lib.filter.filterCard.apply(this, arguments);
              },
              `\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u5426\u5219\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\u4E14\u5176\u6478\u4E00\u5F20\u724C`
            ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card2, player2, target2) {
              if (target2 !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
                return false;
              }
              return lib.filter.filterTarget.apply(this, arguments);
            }).set("sourcex", player).set("addCount", false).forResult();
            if (resulty == null ? void 0 : resulty.bool) {
              player.markAuto("jdmingxuan", [target]);
            } else {
              await target.chooseToGive("he", true, player, `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`);
              await player.draw();
            }
          }
        }
        for (const dialog2 of ui.dialogs) {
          if (dialog2.videoId === event.dialogID) {
            const dialogx = dialog2;
            dialogx.close();
            _status.dieClose.remove(dialogx);
            break;
          }
        }
        game.broadcast((id) => {
          const dialog2 = get.idDialog(id);
          if (dialog2) {
            dialog2.close();
            _status.dieClose.remove(dialog2);
          }
        }, event.dialogID);
        game.addVideo("cardDialog", null, event.dialogID);
      }
    },
    intro: { content: "\u5DF2\u88AB$\u4F7F\u7528\u8FC7\u6740" }
  },
  //九鼎-黄月英
  jdjizhi: {
    audio: "sbjizhi",
    trigger: { player: "useCard" },
    filter(event, player) {
      return get.type(event.card) === "trick";
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw("nodelay");
      player.addTempSkill("jdjizhi_mark");
      player.addMark("jdjizhi_mark", 1, false);
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+#" },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("jdjizhi_mark");
          }
        }
      }
    }
  },
  jdqicai: {
    audio: "sbqicai",
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he", { type: "equip" });
    },
    filterCard(card) {
      return !ui.selected.cards.length && get.type(card) === "equip";
    },
    selectCard: [1, 2],
    filterTarget: lib.filter.notMe,
    position: "he",
    check(card) {
      return 8 - get.value(card);
    },
    complexCard: true,
    complexSelect: true,
    lose: false,
    discard: false,
    delay: false,
    usable: 1,
    get prompt() {
      return lib.translate.jdqicai_info.slice("\u2460\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002\u2461".length);
    },
    async content(event, trigger, player) {
      const target = event.target;
      const str = get.translation(player);
      await player.showCards(event.cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u5947\u624D\u3011`);
      await player.give(event.cards, target);
      const result = await target.chooseCard(2, "he", (card) => get.type(card) !== "equip", `\u5947\u624D\uFF1A\u4EA4\u7ED9${str}\u4E24\u5F20\u975E\u88C5\u5907\u724C\uFF0C\u6216\u4EE4${str}\u83B7\u5F97\u4E24\u5F20\u666E\u901A\u9526\u56CA\u724C`).set("ai", (card) => {
        if (get.event().att >= 0) {
          return -1;
        }
        return 7 - get.value(card);
      }).set("att", get.attitude(target, player)).forResult();
      if (!result.bool) {
        const gains = [];
        while (gains.length < 2) {
          const card = get.cardPile((i) => get.type(i) === "trick" && !gains.includes(i), false, "random");
          if (card) {
            gains.push(card);
          } else {
            break;
          }
        }
        if (gains.length) {
          await player.gain(gains, "gain2");
        } else {
          player.chat("\u65E0\u724C\u53EF\u5F97\uFF1F\uFF01");
          game.log("\u4F46\u662F\u724C\u5806\u548C\u5F03\u724C\u5806\u90FD\u6CA1\u6709\u666E\u901A\u9526\u56CA\u724C\u4E86\uFF01");
        }
      } else {
        await target.showCards(result.cards);
        await target.give(result.cards, player);
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          const att = get.attitude(player, target);
          return get.sgn(att) * (2 + get.sgn(att));
        }
      }
    },
    mod: {
      targetInRange(card) {
        if (get.type2(card) === "trick") {
          return true;
        }
      }
    },
    locked: false
  },
  //九鼎-赵云
  jdlongdan: {
    audio: "sblongdan",
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (event.type === "wuxie") {
        return false;
      }
      const marked = player.hasSkill("sblongdan_mark", null, null, false);
      for (const name of lib.inpile) {
        if (!marked && name !== "sha" && name !== "shan") {
          continue;
        }
        if (get.type(name) !== "basic") {
          continue;
        }
        if (player.hasCard(lib.skill.jdlongdan.getFilter(name, player), "hs")) {
          if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
            return true;
          }
          if (marked && name === "sha") {
            for (const nature of lib.inpile_nature) {
              if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
                return true;
              }
            }
          }
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        const marked = player.hasSkill("sblongdan_mark", null, null, false);
        for (const name of lib.inpile) {
          if (!marked && name !== "sha" && name !== "shan") {
            continue;
          }
          if (get.type(name) !== "basic") {
            continue;
          }
          if (player.hasCard(lib.skill.jdlongdan.getFilter(name, player), "hs")) {
            if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
              list.push(["\u57FA\u672C", "", name]);
            }
            if (marked && name === "sha") {
              for (const nature of lib.inpile_nature) {
                if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
                  list.push(["\u57FA\u672C", "", name, nature]);
                }
              }
            }
          }
        }
        return ui.create.dialog("\u9F99\u80C6", [list, "vcard"], "hidden");
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = _status.event.player;
        const card = { name: button.link[2], nature: button.link[3] };
        if (card.name === "jiu" && player.countCards("h", { type: "basic" }) < 2) {
          return 0;
        }
        return player.getUseValue(card, null, true);
      },
      backup(links, player) {
        return {
          audio: "jdlongdan",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          filterCard: lib.skill.jdlongdan.getFilter(links[0][2], player),
          position: "he",
          popname: true,
          check(card) {
            return 6 / Math.max(1, get.value(card));
          },
          async precontent(event, trigger, player2) {
            player2.addTempSkill("jdlongdan_draw");
          }
        };
      },
      prompt(links, player) {
        const marked = player.hasSkill("sblongdan_mark", null, null, false);
        const card = {
          name: links[0][2],
          nature: links[0][3],
          isCard: true
        };
        if (marked) {
          return `\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u5F53\u4F5C\u3010${get.translation(card)}\u3011\u4F7F\u7528`;
        }
        return `\u5C06\u4E00\u5F20\u3010${card.name === "sha" ? "\u95EA" : "\u6740"}\u3011\u5F53\u4F5C\u3010${get.translation(card)}\u3011\u4F7F\u7528`;
      }
    },
    hiddenCard(player, name) {
      if (get.type(name) !== "basic") {
        return false;
      }
      const marked = player.hasSkill("sblongdan_mark", null, null, false);
      if (!marked && name !== "sha" && name !== "shan") {
        return false;
      }
      return player.hasCard(lib.skill.jdlongdan.getFilter(name, player), "hs");
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        return lib.skill.jdlongdan.hiddenCard(player, tag === "respondSha" ? "sha" : "shan");
      },
      order: 9,
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    getFilter(name, player) {
      if (!player.hasSkill("sblongdan_mark", null, null, false)) {
        if (name === "sha") {
          return { name: "shan" };
        }
        if (name === "shan") {
          return { name: "sha" };
        }
        return () => false;
      }
      return { type: "basic" };
    },
    derivation: "jdlongdanx",
    onremove(player) {
      player.removeSkill("sblongdan_mark");
    },
    subSkill: {
      backup: { audio: "sblongdan" },
      mark: { charlotte: true },
      draw: {
        charlotte: true,
        trigger: { player: ["useCardAfter", "respondAfter"] },
        filter(event, player) {
          if (player.hasSkill("jdlongdan_mark")) {
            return false;
          }
          return event.skill === "jdlongdan_backup";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const result = (await player.draw(2).forResult()).cards;
          if (get.itemtype(result) === "cards") {
            player.addTempSkill("jdlongdan_mark", ["phaseChange", "phaseAfter"]);
          }
        }
      }
    }
  },
  jdjizhu: {
    inherit: "sbjizhu",
    audio: ["sbjizhu", 3],
    ai: {
      combo: "jdlongdan"
    }
  },
  //九鼎-甘宁
  jdqixi: {
    audio: "sbqixi",
    inherit: "sbqixi",
    filterCard(card) {
      return lib.suit.includes(get.suit(card));
    },
    check(card) {
      return 7 - get.value(card);
    },
    position: "h",
    lose: false,
    discard: false,
    async content(event, trigger, player) {
      const target = event.target;
      const suits = lib.suit.slice().reverse();
      let num = 0;
      while (suits.length > 0) {
        const { control } = await target.chooseControl(suits).set("prompt", `\u5947\u88AD\uFF1A\u731C\u6D4B${get.translation(player)}\u9009\u62E9\u7684\u724C\u7684\u82B1\u8272`).set("ai", () => {
          const player2 = _status.event.getParent().player;
          const controls = _status.event.controls;
          if (player2.countCards("h") <= 3 && controls.includes("diamond") && Math.random() < 0.3) {
            return "diamond";
          }
          return controls.randomGet();
        }).forResult();
        if (control) {
          target.chat(`\u6211\u731C\u662F${get.translation(control)}\uFF01`);
          game.log(target, "\u731C\u6D4B\u4E3A", `#y${control}`);
          if (!event.isMine() && !event.isOnline()) {
            await game.delayx();
          }
          if (get.suit(event.cards[0]) !== control) {
            player.chat("\u731C\u9519\u4E86\uFF01");
            game.log(target, "\u731C\u6D4B", "#y\u9519\u8BEF");
            suits.remove(control);
            num++;
            continue;
          } else {
            player.chat(num === 0 ? "\u8FD9\u4E48\u51C6\uFF1F" : "\u731C\u5BF9\u4E86\uFF01");
            game.log(target, "\u731C\u6D4B", "#g\u6B63\u786E");
            const card = event.cards[0];
            if (get.owner(card) === player && get.position(card) === "h") {
              await player.showCards([card], `${get.translation(player)}\u9009\u62E9\u7684\u624B\u724C`);
              if (lib.filter.cardDiscardable(card, player)) {
                await player.discard([card]);
              }
            }
            if (num > 0 && target.countDiscardableCards(player, "hej")) {
              player.line(target);
              player.discardPlayerCard(target, num, true, "hej");
            }
            break;
          }
        } else {
          break;
        }
      }
    }
  },
  jdfenwei: {
    limited: true,
    audio: "sbfenwei",
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      if (!event.isFirstTarget || get.type(event.card) !== "trick") {
        return false;
      }
      return event.targets.length >= 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), `\u4EE4${get.translation(trigger.card)}\u5BF9\u4EFB\u610F\u540D\u89D2\u8272\u65E0\u6548`, [1, trigger.targets.length], (card, player2, target) => get.event().targets.includes(target)).set("ai", (target) => {
        const player2 = get.player();
        const trigger2 = get.event().getTrigger();
        return -get.effect(target, trigger2.card, trigger2.player, player2);
      }).set("targets", trigger.targets).forResult();
    },
    skillAnimation: true,
    animationColor: "wood",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      trigger.getParent().excluded.addArray(event.targets);
      if (event.targets.includes(player)) {
        player.addTempSkill("jdfenwei_qixi");
      }
    },
    ai: { expose: 0.2 },
    subSkill: {
      qixi: {
        charlotte: true,
        trigger: { global: "phaseEnd" },
        async cost(event, trigger, player) {
          const result = await player.chooseCardTarget({
            prompt: get.prompt("jdqixi"),
            prompt2: lib.translate.jdqixi_info.slice("\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5".length),
            filterCard: lib.skill.jdqixi.filterCard,
            filterTarget: lib.skill.jdqixi.filterTarget,
            position: lib.skill.jdqixi.position,
            ai1: lib.skill.jdqixi.check,
            ai2: (target) => {
              const player2 = get.player();
              return get.effect(target, "twyuanhu", player2, player2);
            }
          }).forResult();
          event.result = result;
          if (result.bool) {
            event.result.cost_data = result;
          }
        },
        popup: false,
        async content(event, trigger, player) {
          const result = event.cost_data;
          result.skill = "jdqixi";
          player.useResult(result, event);
        }
      }
    }
  },
  //九鼎-庞统
  jdlianhuan: {
    audio: "sblianhuan",
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name === "tiesuo" && !event.target.isLinked() && event.target.countCards("he");
    },
    direct: true,
    async content(event, trigger, player) {
      const target = trigger.target;
      player.discardPlayerCard(target, "he", get.prompt("jdlianhuan", target)).logSkill = ["jdlianhuan", target];
    },
    group: "jdlianhuan_lianhuan",
    subSkill: {
      lianhuan: {
        audio: "sblianhuan",
        inherit: "lianhuan",
        prompt: "\u5C06\u2663\u624B\u724C\u5F53\u4F5C\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u4F7F\u7528\u6216\u91CD\u94F8"
      }
    }
  },
  //九鼎-韩龙
  jdcibei: {
    audio: "cibei",
    inherit: "cibei",
    group: ["jdcibei_gain", "jdcibei_fullyReady"],
    subSkill: {
      fullyReady: {
        audio: "cibei",
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          const storage = player.getExpansions("duwang");
          return storage.length > 0 && storage.every((i) => i.name === "sha");
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          await player.gain(player.getExpansions("duwang"), "gain2");
          player.addSkill("jdcibei_effect");
        }
      },
      effect: {
        mod: {
          cardUsable(card) {
            if (card.name === "sha") {
              return Infinity;
            }
          },
          targetInRange(card) {
            if (card.name === "sha") {
              return true;
            }
          }
        },
        charlotte: true,
        mark: true,
        marktext: "\u6740",
        intro: { content: "\u51C6\u5907\u5B8C\u6BD5\uFF01\u672C\u5C40\u6E38\u620F\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236" }
      },
      gain: {
        audio: "cibei",
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return player.hasHistory("lose", (evt) => evt.type === "discard" && evt.cards.filterInD("d").some((i) => i.name === "sha"));
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.gain(
            player.getHistory("lose", (evt) => evt.type === "discard" && evt.cards.filterInD("d").filter((i) => i.name === "sha")).slice().map((evt) => evt.cards.filterInD("d").filter((i) => i.name === "sha")).flat(),
            "gain2"
          );
        }
      }
    }
  },
  //九鼎-夏侯徽
  jdbaoqie: {
    audio: "baoqie",
    trigger: { player: "showCharacterAfter" },
    forced: true,
    hiddenSkill: true,
    filter(event, player) {
      var _a;
      return (_a = event.toShow) == null ? void 0 : _a.some((i) => {
        var _a2;
        return (_a2 = get.character(i).skills) == null ? void 0 : _a2.includes("jdbaoqie");
      });
    },
    async content(event, trigger, player) {
      const card = get.cardPile((card2) => get.subtype(card2, false) === "equip2" && !get.cardtag(card2, "gifts"));
      if (!card) {
        return;
      }
      await player.gain({
        cards: [card],
        animate: "gain2"
      });
      if (get.subtype(card) === "equip2" && player.hasCards("h", (cardx) => card === cardx)) {
        const next = player.chooseUseTarget({ card });
        next.nopopup = true;
        await next;
      }
    }
  },
  //九鼎-曹操
  jdjianxiong: {
    audio: "sbjianxiong",
    inherit: "sbjianxiong",
    filter(event, player) {
      return get.itemtype(event.cards) === "cards" && event.cards.some((i) => get.position(i, true) === "o") || 2 - player.countMark("sbjianxiong") > 0;
    },
    prompt2(event, player) {
      const gain = get.itemtype(event.cards) === "cards" && event.cards.some((i) => get.position(i, true) === "o");
      const draw = 2 - player.countMark("sbjianxiong");
      let str = "";
      if (gain) {
        str += `\u83B7\u5F97${get.translation(event.cards)}`;
      }
      if (gain && draw > 0) {
        str += "\u5E76";
      }
      if (draw > 0) {
        str += `\u6478${get.cnNumber(draw)}\u5F20\u724C`;
      }
      if (player.hasMark("sbjianxiong")) {
        str += "\uFF0C\u7136\u540E\u53EF\u4EE5\u5F031\u679A\u201C\u6CBB\u4E16\u201D";
      }
      return str;
    },
    async content(event, trigger, player) {
      const nextEvents = [];
      if (get.itemtype(trigger.cards) === "cards" && trigger.cards.some((i) => get.position(i, true) === "o")) {
        nextEvents.push(player.gain(trigger.cards, "gain2"));
      }
      const num = player.countMark("sbjianxiong");
      if (2 - num > 0) {
        nextEvents.push(player.draw(2 - num, "nodelay"));
      }
      for (const next of nextEvents) {
        await next;
      }
      if (!num) {
        return;
      }
      const result = await player.chooseBool("\u662F\u5426\u5F031\u679A\u201C\u6CBB\u4E16\u201D\uFF1F").set("ai", () => {
        const player2 = _status.event.player;
        const current = _status.currentPhase;
        return get.distance(current, player2, "absolute") > 3 && player2.hp <= 2;
      }).forResult();
      if (result.bool) {
        player.removeMark("sbjianxiong", 1);
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1];
          }
          if (!get.tag(card, "damage") || player === target) {
            return;
          }
          let cards = card.cards;
          const evt = _status.event;
          if (evt.player === target && card.name === "damage" && evt.getParent().type === "card") {
            cards = evt.getParent().cards.filterInD();
          }
          if (target.hp <= 1) {
            return;
          }
          if (get.itemtype(cards) !== "cards") {
            return;
          }
          for (const current of cards) {
            if (get.name(current, target) === "tao") {
              return [1, 4.5];
            }
          }
          if (get.value(cards, target) >= 7 + target.getDamagedHp()) {
            return [1, 2];
          }
          return [1, 0.55 + 0.05 * Math.max(0, 2 - target.countMark("sbjianxiong"))];
        }
      }
    },
    group: "jdjianxiong_mark"
  },
  //九鼎-诸葛亮
  jdhuoji: {
    audio: "sbhuoji",
    dutySkill: true,
    derivation: ["jdguanxing", "sbkongcheng"],
    group: ["jdhuoji_fire", "jdhuoji_achieve", "jdhuoji_fail", "jdhuoji_mark"],
    subSkill: {
      fire: {
        audio: "sbhuoji1.mp3",
        enable: "phaseUse",
        filterTarget: lib.filter.notMe,
        prompt: "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5BF9\u5176\u4E0E\u5176\u52BF\u529B\u76F8\u540C\u7684\u6240\u6709\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3",
        usable: 1,
        line: "fire",
        async content(event, trigger, player) {
          const { target } = event;
          await target.damage({ nature: "fire" });
          const targets = game.filterPlayer((current) => current !== player && current !== target && current.group === target.group);
          if (targets.length) {
            player.line(targets, "fire");
            await game.delayx();
            await game.doAsyncInOrder(targets, (current) => current.damage({ nature: "fire" }));
          }
        },
        ai: {
          order: 7,
          fireAttack: true,
          result: {
            target(player, target) {
              const att = get.attitude(player, target);
              return get.sgn(att) * game.filterPlayer((current) => current !== player && current.group === target.group).reduce((num, current) => num + get.damageEffect(current, player, player, "fire"), 0);
            }
          }
        }
      },
      achieve: {
        audio: "jdhuoji2.mp3",
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event, player) {
          return player.getAllHistory("sourceDamage", (evt) => evt.hasNature("fire") && evt.player !== player).reduce((num, evt) => num + evt.num, 0) >= game.players.length + game.dead.length;
        },
        forced: true,
        locked: false,
        skillAnimation: true,
        animationColor: "fire",
        async content(event, trigger, player) {
          player.awakenSkill("jdhuoji");
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          player.changeSkin("jdhuoji", "sb_zhugeliang");
          player.changeSkills(["jdguanxing", "sbkongcheng"], ["jdhuoji", "jdkanpo"]);
        }
      },
      fail: {
        audio: "jdhuoji3.mp3",
        trigger: { player: "dying" },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.awakenSkill("jdhuoji");
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
        }
      },
      mark: {
        charlotte: true,
        trigger: { source: "damage" },
        filter(event, player) {
          return event.hasNature("fire");
        },
        firstDo: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.addTempSkill("jdhuoji_count", {
            player: ["jdhuoji_achieveBegin", "jdhuoji_failBegin"]
          });
          player.storage.jdhuoji_count = player.getAllHistory("sourceDamage", (evt) => evt.hasNature("fire") && evt.player !== player).reduce((num, evt) => num + evt.num, 0);
          player.markSkill("jdhuoji_count");
        }
      },
      count: {
        charlotte: true,
        intro: { content: "\u672C\u5C40\u6E38\u620F\u5DF2\u9020\u6210\u8FC7#\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3" }
      }
    }
  },
  jdkanpo: {
    audio: "sbkanpo",
    trigger: {
      global: ["phaseBefore", "useCard"],
      player: "enterGame"
    },
    filter(event, player) {
      if (event.name === "useCard") {
        return player.getExpansions("jdkanpo").map((i) => i.name).includes(event.card.name);
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async cost(event, trigger, player) {
      if (trigger.name === "useCard") {
        event.result = await player.chooseButton([`###${get.prompt(event.skill)}###\u5F03\u7F6E\u4E00\u5F20\u540C\u540D\u724C\uFF0C\u4EE4${get.translation(trigger.card)}\u65E0\u6548`, player.getExpansions(event.skill)]).set("filterButton", (button) => {
          const name = get.event().getTrigger().card.name;
          return button.link.name === name;
        }).set("ai", () => {
          const player2 = get.player();
          const trigger2 = get.event().getTrigger();
          return lib.skill.sbkanpo.subSkill.kanpo.check(trigger2, player2) ? 1 : 0;
        }).forResult();
        if (event.result.bool) {
          event.result.cards = event.result.links;
          event.result.targets = [trigger.player];
        }
      } else {
        event.result = { bool: true };
      }
    },
    async content(event, trigger, player) {
      if (trigger.name === "useCard") {
        await player.loseToDiscardpile(event.cards);
        trigger.targets.length = 0;
        trigger.all_excluded = true;
        game.log(trigger.card, "\u88AB\u65E0\u6548\u4E86");
        await player.draw();
      } else {
        await player.draw(3);
        if (player.countCards("h")) {
          const result = await player.chooseCard("\u770B\u7834\uFF1A\u662F\u5426\u5C06\u81F3\u591A\u4E09\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF1F", [1, 3]).set("ai", (card) => {
            switch (card.name) {
              case "wuxie":
                return 5 + Math.random();
              case "sha":
                return 5 + Math.random();
              case "tao":
                return 4 + Math.random();
              case "jiu":
                return 3 + Math.random();
              case "lebu":
                return 3 + Math.random();
              case "shan":
                return 4.5 + Math.random();
              case "wuzhong":
                return 4 + Math.random();
              case "shunshou":
                return 2.7 + Math.random();
              case "nanman":
                return 2 + Math.random();
              case "wanjian":
                return 1.6 + Math.random();
              default:
                return 0;
            }
          }).forResult();
          if (result.bool) {
            await player.addToExpansion(result.cards, player, "giveAuto").set("gaintag", ["jdkanpo"]);
          }
        }
      }
    },
    marktext: "\u8C0B",
    intro: {
      mark(dialog, storage, player) {
        const cards = player.getExpansions("jdkanpo");
        if (player.isUnderControl(true)) {
          dialog.addAuto(cards);
        } else {
          return `\u5171\u6709${get.cnNumber(cards.length)}\u5F20\u724C`;
        }
      },
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    }
  },
  jdguanxing: {
    audio: "sbguanxing",
    inherit: "sbguanxing",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      const bool = player.hasCard((card) => card.hasGaintag("sbguanxing"), "s");
      return bool || 7 - 2 * player.countMark("sbguanxingx") > 0;
    },
    async content(event, trigger, player) {
      player.addMark("sbguanxingx", 1, false);
      const cards = player.getCards("s", (card) => card.hasGaintag("sbguanxing"));
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
      const num = Math.max(0, 7 - 2 * (player.countMark("sbguanxingx") - 1));
      if (num) {
        const cards2 = get.cards(num);
        player.$gain2(cards2, false);
        game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u4E86\u6B66\u5C06\u724C\u4E0A");
        await player.loseToSpecial(cards2, "sbguanxing").set("visible", true);
        player.markSkill("sbguanxing");
      }
    },
    group: ["sbguanxing_unmark", "jdguanxing_put"],
    subSkill: {
      put: {
        audio: "sbguanxing",
        enable: "phaseUse",
        filter(event, player) {
          return player.hasCard((card) => card.hasGaintag("sbguanxing"), "s");
        },
        filterCard(card) {
          return card.hasGaintag("sbguanxing");
        },
        selectCard: [1, Infinity],
        position: "s",
        lose: false,
        discard: false,
        delay: 0,
        prompt: "\u5C06\u4EFB\u610F\u5F20\u201C\u661F\u201D\u7F6E\u4E8E\u724C\u5806\u9876",
        allowChooseAll: true,
        async content(event, trigger, player) {
          player.loseToDiscardpile(event.cards, ui.cardPile, "insert").log = false;
          game.log(player, "\u5C06", event.cards, "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
        }
      }
    }
  },
  //九鼎-司马师
  jdtairan: {
    audio: "tairan",
    inherit: "tairan",
    trigger: {
      player: "phaseJieshuBegin"
    },
    async content(event, trigger, player) {
      const maxHp = player.maxHp;
      const hp = maxHp - player.getHp();
      if (hp > 0) {
        await player.recoverTo(maxHp);
      }
      const num = maxHp - player.countCards("h");
      if (num > 0) {
        await player.drawTo(maxHp);
      }
      player.when("phaseUseBegin").step(async () => {
        if (hp > 0) {
          await player.loseHp(hp);
        }
        if (player.countCards("h") && num > 0) {
          await player.chooseToDiscard("h", num, true);
        }
      });
    }
  },
  //九鼎-张飞
  jdsbpaoxiao: {
    audio: "sbpaoxiao",
    inherit: "sbpaoxiao",
    async content(event, trigger, player) {
      if (!trigger.card.storage) {
        trigger.card.storage = {};
      }
      trigger.card.storage.jdsbpaoxiao = true;
      trigger.baseDamage++;
      trigger.directHit.addArray(game.players);
      player.addTempSkill(`${event.name}_effect`, "phaseUseAfter");
    },
    subSkill: {
      effect: {
        inherit: "sbpaoxiao_effect",
        filter(event, player) {
          return event.card.storage && event.card.storage.jdsbpaoxiao && event.target.isIn();
        },
        group: "jdsbpaoxiao_recoil"
      },
      recoil: {
        inherit: "sbpaoxiao_recoil",
        filter(event, player) {
          return event.card && event.card.storage && event.card.storage.jdsbpaoxiao && event.player.isIn();
        },
        async content(event, trigger, player) {
          await player.loseHp();
          if (player.countDiscardableCards(trigger.player, "h")) {
            await trigger.player.discardPlayerCard(player, "h", true);
          }
        }
      }
    }
  },
  //九鼎-法正
  jdsbxuanhuo: {
    audio: "sbxuanhuo",
    inherit: "sbxuanhuo",
    group: "jdsbxuanhuo_rob",
    filterTarget(card, player, target) {
      return !target.hasMark("jdsbxuanhuo_mark") && player !== target;
    },
    onremove(player) {
      delete player.storage.jdsbxuanhuo;
      player.unmarkSkill("jdsbxuanhuo");
    },
    subSkill: {
      mark: {
        marktext: "\u7729",
        intro: {
          name: "\u7729\u60D1",
          name2: "\u7729",
          markcount: () => 0,
          content: "\u5DF2\u83B7\u5F97\u201C\u7729\u201D\u6807\u8BB0"
        }
      },
      rob: {
        audio: "jdsbxuanhuo",
        inherit: "sbxuanhuo_rob",
        filter(event, player, name, target) {
          return target == null ? void 0 : target.isIn();
        },
        getIndex(event, player) {
          const evt = event.getParent("phaseDraw");
          if ((evt == null ? void 0 : evt.name) === "phaseDraw") {
            return false;
          }
          return game.filterPlayer((current) => {
            if (!event.getg(current).length || !current.hasMark("jdsbxuanhuo_mark")) {
              return false;
            }
            if ((evt == null ? void 0 : evt.player) === current) {
              return false;
            }
            if (lib.skill.sbxuanhuo.getNum(current, "jdsbxuanhuo_rob", "jdsbxuanhuo_mark") >= 5) {
              return false;
            }
            return current.hasCard((card) => lib.filter.canBeGained(card, current, player), "he");
          }).sortBySeat();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          const hs = target.getCards("h", (card) => lib.filter.canBeGained(card, target, player));
          if (hs.length) {
            await player.gainPlayerCard(target, "h", true);
            if (!player.storage.jdsbxuanhuo) {
              player.storage.jdsbxuanhuo = {};
            }
            player.storage.jdsbxuanhuo[target.playerid] = lib.skill.sbxuanhuo.getNum(target, "jdsbxuanhuo_rob", "jdsbxuanhuo_mark");
            player.markSkill("jdsbxuanhuo");
          }
        }
      }
    }
  },
  jdsbenyuan: {
    audio: "sbenyuan",
    inherit: "sbenyuan",
    filter(event, player, name, target) {
      return target == null ? void 0 : target.isIn();
    },
    getIndex(event, player) {
      return game.filterPlayer((target) => target.hasMark("jdsbxuanhuo_mark")).sortBySeat();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.clearMark("jdsbxuanhuo_mark");
      for (const current of game.players) {
        const storage = current.storage.jdsbxuanhuo;
        if (storage && storage[target.playerid]) {
          delete storage[target.playerid];
        }
        if (storage && get.is.empty(storage)) {
          delete current.storage.jdsbxuanhuo;
          current.unmarkSkill("jdsbxuanhuo");
        }
      }
      const bool = target.countCards("h") < player.countCards("h");
      player.logSkill("jdsbenyuan", target, null, null, [bool ? 1 : 2]);
      if (bool) {
        const num = Math.min(player.countCards("he"), 2);
        if (num) {
          await player.chooseToGive(target, `\u6069\u6028\uFF1A\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(num)}\u5F20\u724C`, true, num, "he");
        }
      } else {
        await target.loseHp();
        await player.recover();
      }
    },
    ai: {
      combo: "jdsbxuanhuo"
    }
  },
  //九鼎-刘备
  jdsbzhangwu: {
    audio: "sbzhangwu",
    enable: "phaseUse",
    filter(event, player) {
      return player.countMark("sbrende");
    },
    limited: true,
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog(`###\u7AE0\u6B66###${get.translation("jdsbzhangwu_info")}`);
      },
      chooseControl(event, player) {
        return Array.from({
          length: player.countMark("sbrende")
        }).map((_, i) => get.cnNumber(i + 1, true)).concat(["cancel2"]);
      },
      check(event, player) {
        const choices = Array.from({
          length: player.countMark("sbrende")
        }).map((_, i) => get.cnNumber(i + 1, true));
        return choices.length - 1;
      },
      backup(result, player) {
        return {
          num: result.index + 1,
          audio: "sbzhangwu",
          filterCard: () => false,
          selectCard: -1,
          skillAnimation: "epic",
          animationColor: "orange",
          async content(event, trigger, player2) {
            player2.awakenSkill("jdsbzhangwu");
            const num = lib.skill.jdsbzhangwu_backup.num;
            player2.removeMark("sbrende", num);
            await player2.draw(num);
            player2.tempBanSkill("sbrende", { player: "dying" });
            player2.addTempSkill("new_repaoxiao2");
          }
        };
      },
      prompt(result, player) {
        return `\u79FB\u53BB${result.index + 1}\u679A\u201C\u4EC1\u671B\u201D\u5E76\u6478\u7B49\u91CF\u5F20\u724C`;
      }
    },
    ai: {
      order: 9,
      combo: "sbrende",
      result: {
        player(player, target) {
          return player.countMark("sbrende") > 3 ? 1 : 0;
        }
      }
    },
    subSkill: {
      backup: {}
    }
  },
  //九鼎-孙尚香
  jdsbjieyin: {
    audio: "sbjieyin",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards("h") <= player.countCards("h"));
    },
    locked: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.name.slice(0, -5)), (card, player2, target) => target.countCards("h") <= player2.countCards("h"), true).set("ai", (target) => get.attitude(get.player(), target) * (target.countCards("h") + 1)).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const num = Math.min(2, Math.max(1, target.countCards("h")));
      let result;
      if (player == target) {
        result = !target.hasCards("h") ? { bool: false } : await player.chooseBool(`\u4F60\u53D1\u52A8\u4E86\u3010\u7ED3\u59FB\u3011`, "\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u83B7\u5F971\u70B9\u62A4\u7532\uFF0C\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u83B7\u5F97\u6240\u6709\u201C\u5986\u201D\uFF0C\u7136\u540E\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u53D8\u66F4\u52BF\u529B\u4E3A\u5434").forResult();
      } else {
        result = await target.chooseToGive(player, `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u7ED3\u59FB\u3011`, `\u4F60\u53EF\u4EE5\u4EA4\u7ED9${get.translation(player)}${get.cnNumber(num)}\u5F20\u624B\u724C\uFF0C\u7136\u540E\u83B7\u5F971\u70B9\u62A4\u7532\uFF1B\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u83B7\u5F97\u6240\u6709\u201C\u5986\u201D\uFF0C\u7136\u540E\u5176\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u53D8\u66F4\u52BF\u529B\u4E3A\u5434`, num, "h").set("ai", (card) => {
          if (_status.event.goon) {
            return 100 - get.value(card);
          }
          return 0;
        }).set("goon", get.attitude(target, player) > 1).forResult();
      }
      if (result == null ? void 0 : result.bool) {
        await target.changeHujia(1, null, true);
      } else {
        await player.recover();
        if (player.getExpansions("jdsbliangzhu").length) {
          await player.gain(player.getExpansions("jdsbliangzhu"), "gain2");
        }
        await player.loseMaxHp();
        if (player.group !== "wu") {
          await player.changeGroup("wu");
        }
      }
    }
  },
  jdsbliangzhu: {
    groupSkill: "shu",
    audio: "sbliangzhu",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.group == "shu" && game.hasPlayer((current) => get.info("jdsbliangzhu").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player != target && target.hasCards("e");
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      let result = await player.choosePlayerCard(target, "e", true).forResult();
      if (!((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const { cards } = result;
      const next = player.addToExpansion(cards, target, "give");
      next.gaintag.add(event.name);
      await next;
      const targets = game.filterPlayer((current) => current != player && current.isDamaged());
      if (!targets.length) {
        return;
      }
      result = targets.length == 1 ? { bool: true, targets } : await player.chooseTarget(`\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B`, (card, player2, target2) => {
        return target2 != player2 && target2.isDamaged();
      }).set("ai", (target2) => {
        const player2 = get.player();
        return get.recoverEffect(target2, player2, player2);
      }).forResult();
      if ((_b = result == null ? void 0 : result.targets) == null ? void 0 : _b.length) {
        await result.targets[0].recover();
      }
    },
    marktext: "\u5986",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile(cards);
      }
    },
    ai: {
      order: 9,
      result: {
        player: 1,
        target: -1
      }
    }
  },
  //九鼎-种地的
  jdsbjieyue: {
    audio: "sbjieyue",
    trigger: {
      player: "phaseJieshuBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt2(event.name.slice(0, -5))).set("ai", (target) => get.attitude(get.player(), target) / Math.sqrt(Math.min(1, target.hp + target.hujia))).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.draw(2);
      await target.changeHujia(1, null, true);
      if (target.countCards("he")) {
        await target.chooseToGive(player, "he", Math.min(2, target.countCards("he")), true);
      }
    }
  },
  //九鼎-高贵名门
  jdsbluanji: {
    audio: "sbluanji",
    inherit: "sbluanji",
    filter(event, player) {
      if (event.name === "chooseToUse") {
        return player.countCards("hs") > 1 && !player.hasSkill("jdsbluanji_used");
      }
      const evt = event.getParent(2);
      return evt.name === "wanjian" && evt.getParent().player === player && event.player !== player && event.player.countCards("h") > player.countCards("h") && player.countCards("h") < player.getHp();
    },
    async precontent(event, trigger, player) {
      player.addTempSkill("jdsbluanji_used", "phaseUseAfter");
    },
    subSkill: {
      used: {
        charlotte: true
      }
    }
  },
  jdsbxueyi: {
    audio: "sbxueyi",
    trigger: {
      global: ["useCardAfter", "respondAfter"]
    },
    filter(event, player) {
      if (!event.respondTo) {
        return false;
      }
      if (player !== event.respondTo[0]) {
        return false;
      }
      return player.hasZhuSkill("jdsbxueyi") && event.player !== player && event.player.group === "qun";
    },
    zhuSkill: true,
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      for (const name of lib.phaseName) {
        const evt = _status.event.getParent(name);
        if (!evt || evt.name !== name) {
          continue;
        }
        trigger.player.addTempSkill(`${event.name}_ban`, `${name}After`);
        break;
      }
    },
    mod: {
      maxHandcard(player, num) {
        if (player.hasZhuSkill("jdsbxueyi")) {
          return num + 2 * game.countPlayer((current) => player !== current && current.group === "qun");
        }
      }
    },
    subSkill: {
      ban: {
        charlotte: true,
        mark: true,
        mod: {
          cardEnabled2(card) {
            if (get.position(card) === "h") {
              return false;
            }
          }
        },
        intro: {
          content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C"
        }
      }
    }
  },
  //九鼎-孟获
  jdsbhuoshou: {
    audio: "sbhuoshou",
    trigger: {
      player: "phaseUseEnd"
    },
    filter(event, player) {
      return player.countCards("h");
    },
    async content(event, trigger, player) {
      await player.discard(player.getCards("h"));
      const nanman = get.autoViewAs({ name: "nanman", isCard: true });
      if (player.hasUseTarget(nanman)) {
        await player.chooseUseTarget(nanman, true, false);
      }
    },
    forced: true,
    group: ["sbhuoshou_cancel", "sbhuoshou_source"]
  },
  jdsbzaiqi: {
    audio: "sbzaiqi",
    trigger: {
      player: "phaseDiscardEnd"
    },
    filter(event, player) {
      return player.getHistory("lose", (evt) => evt.type === "discard").length;
    },
    async cost(event, trigger, player) {
      const num = player.getHistory("lose", (evt) => evt.type === "discard").reduce((num2, evt) => num2 + evt.cards2.length, 0);
      event.result = await player.chooseTarget(get.prompt2(event.name.slice(0, -5)), [1, num]).set("ai", (target) => {
        const player2 = get.player();
        const att = get.attitude(player2, target);
        return 3 - get.sgn(att) + Math.abs(att / 1e3);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      while (targets.length) {
        const target = targets.shift();
        const bool = !target.countCards("he") ? false : (await target.chooseToDiscard(`${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u518D\u8D77\u3011`, "\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u724C\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F\u6216\u8005\u70B9\u51FB\u201C\u53D6\u6D88\u201D\uFF0C\u4EE4\u8BE5\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002", "he").set("ai", (card) => {
          const eff = _status.event.eff;
          const att = _status.event.att;
          if (eff > 0 && att > 0 || eff <= 0 && att < 0) {
            return 5.5 - get.value(card);
          }
          return 0;
        }).set("eff", get.recoverEffect(player, player, target)).set("att", get.attitude(target, player)).forResult()).bool;
        target.line(player);
        if (bool) {
          await player.recover(target);
        } else {
          await player.draw();
        }
      }
    }
  },
  //九鼎-大乔
  jdsbguose: {
    audio: "sbguose",
    inherit: "sbguose",
    usable: 1,
    filterTarget(card, player, target) {
      if (!ui.selected.cards.length) {
        if (!target.hasJudge("lebu")) {
          return false;
        }
        return game.hasPlayer((current) => current !== target && current.canAddJudge("lebu"));
      }
      if (player === target) {
        return false;
      }
      return player.canUse(get.autoViewAs({ name: "lebu" }, ui.selected.cards), target);
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (target.hasJudge("lebu")) {
        await player.moveCard(true, (card) => (card.viewAs || card.name) === "lebu").set("sourceTargets", [target]).set(
          "aimTargets",
          game.filterPlayer((current) => current !== target && current.canAddJudge("lebu"))
        ).set("prompt", `\u79FB\u52A8${get.translation(target)}\u7684\u4E00\u5F20\u3010\u4E50\u4E0D\u601D\u8700\u3011`);
      } else {
        const next = player.useCard({ name: "lebu" }, target, event.cards);
        next.audio = false;
        await next;
      }
    }
  },
  jdsbliuli: {
    audio: "sbliuli",
    inherit: "liuli",
    group: "jdsbliuli_add",
    subSkill: {
      add: {
        trigger: { player: "logSkill" },
        filter(event, player) {
          if (event.skill !== "jdsbliuli") {
            return false;
          }
          return event.targets[0].isIn();
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          game.filterPlayer().forEach((current) => current.removeSkill("jdsbliuli_dangxian"));
          trigger.targets[0].addSkill("jdsbliuli_dangxian");
        }
      },
      dangxian: {
        trigger: { player: "phaseBegin" },
        forced: true,
        charlotte: true,
        mark: true,
        marktext: "\u6D41",
        intro: { content: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u51FA\u724C\u9636\u6BB5" },
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          trigger.phaseList.splice(trigger.num, 0, `phaseUse|${event.name}`);
        }
      }
    }
  },
  //九鼎-姜维
  jdsbtiaoxin: {
    audio: "sbtiaoxin",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => current !== player);
    },
    filterTarget: lib.filter.notMe,
    selectTarget() {
      return [1, get.player().getHp()];
    },
    multiline: true,
    async content(event, trigger, player) {
      const target = event.target;
      const { bool } = await target.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) !== "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        `\u6311\u8845\uFF1A\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u6216\u4EE4\u5176\u83B7\u5F97\u4F60\u4E00\u5F20\u724C`
      ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target2) {
        if (target2 !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("sourcex", player).forResult();
      if (!target.countGainableCards(player, "he")) {
        return;
      }
      if (!bool || bool && !target.hasHistory("sourceDamage", (evt) => evt.getParent(4) === event)) {
        await player.gainPlayerCard(target, "he", true);
      }
    },
    ai: {
      threaten: 1.2,
      order: 4,
      expose: 0.2,
      result: {
        target(player, target) {
          if (target.countGainableCards(player, "he") === 0) {
            return 0;
          }
          return -1;
        },
        player(player, target) {
          if (!target.canUse("sha", player)) {
            return 0;
          }
          if (target.countCards("h") === 0) {
            return 0;
          }
          if (target.countCards("h") === 1) {
            return -0.1;
          }
          if (player.hp <= 2) {
            return -2;
          }
          if (player.countCards("h", "shan") === 0) {
            return -1;
          }
          return -0.5;
        }
      }
    }
  },
  jdsbzhiji: {
    audio: "sbzhiji",
    trigger: {
      player: "dying"
    },
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "fire",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recoverTo(2);
      await player.loseMaxHp();
      await player.addSkills("jdsbbeifa");
      if (player.isMinHandcard()) {
        await player.draw(2);
      }
    },
    derivation: "jdsbbeifa"
  },
  jdsbbeifa: {
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => current !== player);
    },
    filterCard: lib.filter.cardDiscardable,
    selectCard: [1, Infinity],
    check(card) {
      if (ui.selected.cards.length > 2) {
        return 0;
      }
      const player = get.player();
      if (game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0 && current.getCards("h").some((cardx) => get.name(cardx) === get.name(card)))) {
        return 1;
      }
      return 7.5 - get.value(card);
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      const cards = event.cards;
      const num = cards.length;
      const names = cards.map((card) => get.name(card)).toUniqued();
      if (!game.hasPlayer((current) => current !== player && current.countCards("h"))) {
        return;
      }
      const { targets } = await player.chooseTarget(`\u5317\u4F10\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5C55\u793A${num}\u5F20\u624B\u724C`, true, (card, player2, target2) => target2 !== player2 && target2.countCards("h")).set("ai", (target2) => {
        const player2 = get.player();
        return get.attitude(player2, target2) * (1 + target2.countCards("h"));
      }).forResult();
      if (!targets || !targets.length) {
        return;
      }
      const target = targets[0];
      const { cards: showCards } = await target.chooseCard("h", Math.min(num, target.countCards("h")), true, `\u9009\u62E9${get.translation(num)}\u5F20\u624B\u724C\u5C55\u793A`).set("ai", (card) => {
        const player2 = get.player();
        const goon = get.event().goon;
        const names2 = get.event().names;
        if (goon) {
          if (names2.includes(get.name(card))) {
            return 10;
          }
          return 7.5 - get.value(card);
        }
        if (names2.includes(get.name(card))) {
          return 0;
        }
        return 6 - get.value(card);
      }).set("goon", get.attitude(target, player) > 0).set("names", names).forResult();
      if (!showCards || !showCards.length) {
        return;
      }
      await target.showCards(showCards);
      while (showCards.some((card) => names.includes(get.name(card)) && player.hasUseTarget(get.autoViewAs({ name: "sha" }, [card]), false, false))) {
        const { links } = await player.chooseButton(["\u5317\u4F10\uFF1A\u5C06\u5176\u4E2D\u4E00\u5F20\u724C\u5F53\u3010\u6740\u3011\u4F7F\u7528", showCards]).set("filterButton", (button) => {
          const player2 = get.player();
          const card2 = button.link;
          if (!get.event().names.includes(get.name(card2))) {
            return false;
          }
          return player2.hasUseTarget(get.autoViewAs({ name: "sha" }, [card2]), false, false);
        }).set("ai", (button) => get.value(button.link)).set("names", names).forResult();
        if (!links || !links.length) {
          break;
        }
        showCards.removeArray(links);
        const card = links[0];
        const cardx = {
          name: "sha",
          cards: [card]
        };
        await player.chooseUseTarget(cardx, [card], true, false);
      }
    },
    ai: {
      order: 10,
      result: {
        player(player, target) {
          if (!game.hasPlayer((current) => get.effect(current, { name: "sha" }, player, player) > 0)) {
            return 0;
          }
          const names = player.getCards("he").map((card) => get.name(card)).toUniqued();
          if (game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0 && current.getCards("h").some((card) => names.includes(get.name(card))))) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //九鼎-关羽
  jdsbwusheng: {
    audio: "sbwusheng",
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return game.hasPlayer((target) => target !== player && target.countCards("h"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.name.slice(0, -5)), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u672C\u9636\u6BB5\u5BF9\u5176\u4F7F\u7528\u7684\u524DX\u5F20\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u4E14\u7ED3\u7B97\u540E\u4F60\u6478\u4E00\u5F20\u724C\uFF08X\u4E3A\u5176\u4EE5\u6B64\u6CD5\u5C55\u793A\u7684\u7EA2\u8272\u624B\u724C\u6570\uFF09", (card, player2, target) => target !== player2 && target.countCards("h")).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "sha" }, player2, player2) * (1 + target.countCards("h", { color: "red" }));
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.showHandcards();
      if (get.mode() !== "identity" || player.identity !== "nei") {
        player.addExpose(0.25);
      }
      const num = target.countCards("h", { color: "red" });
      if (num > 0) {
        player.addTempSkill("jdsbwusheng_effect", { player: "phaseUseAfter" });
        player.storage.jdsbwusheng_effect[target.playerid] = num;
      }
    },
    group: "sbwusheng_wusheng",
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        init(player, skill) {
          if (!player.storage[skill]) {
            player.storage[skill] = {};
          }
        },
        mod: {
          targetInRange(card, player, target) {
            if (card.name !== "sha" || typeof player.storage.jdsbwusheng_effect[target.playerid] !== "number") {
              return;
            }
            if (player.storage.jdsbwusheng_effect[target.playerid] > 0) {
              return true;
            }
          },
          cardUsableTarget(card, player, target) {
            if (card.name !== "sha" || typeof player.storage.jdsbwusheng_effect[target.playerid] !== "number") {
              return;
            }
            if (player.storage.jdsbwusheng_effect[target.playerid] > 0) {
              return true;
            }
          }
        },
        audio: "sbwusheng",
        trigger: {
          player: ["useCardAfter", "useCard1"]
        },
        filter(event, player, name) {
          if (event.card.name !== "sha" || name === "useCard1" && event.addCount === false) {
            return false;
          }
          return event.targets.some((target) => typeof player.storage.jdsbwusheng_effect[target.playerid] === "number" && player.storage.jdsbwusheng_effect[target.playerid] > 0);
        },
        forced: true,
        async content(event, trigger, player) {
          if (event.triggername === "useCard1") {
            trigger.addCount = false;
            const stat = player.getStat().card;
            const name = trigger.card.name;
            if (typeof stat[name] === "number") {
              stat[name]--;
            }
          } else {
            const targets = trigger.targets.filter((target) => typeof player.storage.jdsbwusheng_effect[target.playerid] === "number" && player.storage.jdsbwusheng_effect[target.playerid] > 0);
            player.line(targets);
            await player.draw(targets.length);
            for (const target of targets) {
              player.storage.jdsbwusheng_effect[target.playerid]--;
            }
          }
        }
      }
    }
  },
  jdsbyijue: {
    audio: "sbyijue",
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player);
    },
    forced: true,
    logTarget(event, player) {
      return game.filterPlayer((current) => current !== player).sortBySeat();
    },
    async content(event, trigger, player) {
      const givers = [];
      for (const target of event.targets) {
        const bool = !target.countCards("he") ? false : (await target.chooseToGive(player, "he", `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u5F53\u4F60\u9996\u6B21\u53D7\u5230\u5176\u7684\u3010\u6740\u3011\u7684\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u4E4B`).set("ai", (card) => {
          const player2 = get.event().player;
          const target2 = get.event().getParent().player;
          const att = get.attitude(player2, target2);
          if (att >= 0) {
            return 0;
          }
          if (player2.getHp() > 1 || !target2.canUse({ name: "sha" }, player2, true, true)) {
            return 0;
          }
          return 7.5 - get.value(card);
        }).forResult()).bool;
        if (bool) {
          givers.add(target);
        }
      }
      if (givers.length) {
        player.addTempSkill(`${event.name}_effect`);
        player.markAuto(`${event.name}_effect`, givers);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u672C\u56DE\u5408$\u9996\u6B21\u53D7\u5230\u4F60\u7684\u3010\u6740\u3011\u7684\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9632\u6B62\u4E4B"
        },
        trigger: {
          global: "damageBegin4"
        },
        filter(event, player) {
          if (!player.getStorage("jdsbyijue_effect").includes(event.player)) {
            return false;
          }
          return event.card && event.card.name === "sha" && event.getParent().type === "card";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.cancel();
          player.unmarkAuto(event.name, [trigger.player]);
        }
      }
    }
  },
  //九鼎-小乔
  jdsbtianxiang: {
    audio: "sbtianxiang",
    trigger: {
      player: "damageBegin4"
    },
    filter(event, player) {
      return player.countCards("h") > 1 && event.num > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard: true,
        selectCard: 2,
        filterTarget: lib.filter.notMe,
        position: "h",
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          const trigger2 = _status.event.getTrigger();
          let da = 0;
          if (_status.event.player.hp === 1) {
            da = 10;
          }
          const eff = get.damageEffect(target, trigger2.source, target);
          if (att === 0) {
            return 0.1 + da;
          }
          if (eff >= 0 && att > 0) {
            return att + da;
          }
          if (att > 0 && target.hp > 1) {
            if (target.maxHp - target.hp >= 3) {
              return att * 1.1 + da;
            }
            if (target.maxHp - target.hp >= 2) {
              return att * 0.9 + da;
            }
          }
          return -att + da;
        },
        prompt: get.prompt(event.skill),
        prompt2: lib.translate[`${event.skill}_info`]
      }).forResult();
    },
    async content(event, trigger, player) {
      const cards = event.cards;
      const target = event.targets[0];
      await player.showCards(cards);
      const { links } = await target.chooseButton(["\u5929\u9999\uFF1A\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C", cards], true).set("ai", (button) => {
        const player2 = get.player();
        const card = button.link;
        return get.value(card);
      }).forResult();
      if (!links || !links.length) {
        return;
      }
      const suit = get.suit(links[0], player);
      await target.gain(links, "gain2");
      if (suit === "heart") {
        trigger.cancel();
        await target.damage(trigger.source || "nosource", trigger.nature, trigger.num).set("card", trigger.card).set("cards", trigger.cards);
      } else {
        target.addTempSkill(`${event.name}_effect`);
        target.markAuto(`${event.name}_effect`, [get.type2(links[0])]);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        mark: true,
        intro: {
          content: (storage) => `\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528${get.translation(storage)}\u724C`
        },
        mod: {
          cardEnabled(card, player) {
            const hs = player.getCards("h");
            const cards = [card];
            if (Array.isArray(card.cards)) {
              cards.addArray(card.cards);
            }
            if (cards.containsSome(...hs) && player.getStorage("jdsbtianxiang_effect").includes(get.type2(card))) {
              return false;
            }
          },
          cardSavable(card, player) {
            const hs = player.getCards("h");
            const cards = [card];
            if (Array.isArray(card.cards)) {
              cards.addArray(card.cards);
            }
            if (cards.containsSome(...hs) && player.getStorage("jdsbtianxiang_effect").includes(get.type2(card))) {
              return false;
            }
          }
        }
      }
    }
  },
  jdsbhongyan: {
    audio: "xinhongyan",
    mod: {
      suit(card, suit) {
        if (suit === "spade") {
          return "heart";
        }
      }
    },
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    filter(event, player) {
      if (player.hasHistory("gain", (evt2) => evt2.getParent().name === "draw" && evt2.getParent(2).name === "jdsbhongyan")) {
        return false;
      }
      const evt = event.getl(player);
      return evt.cards2.some((i) => get.suit(i, player) === "heart");
    },
    async content(event, trigger, player) {
      if (!trigger.visible) {
        const cards = trigger.getl(player).hs.filter((i) => get.suit(i, player) === "heart");
        if (cards.length > 0) {
          await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u7EA2\u989C\u3011`);
        }
      }
      await player.draw();
    }
  },
  //九鼎-孙权
  jdsbzhiheng: {
    audio: "sbzhiheng",
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || get.itemtype(card) !== "card" || get.type(card) !== "equip") {
          return num;
        }
        const eq = player.getEquip(get.subtype(card));
        if (eq && get.equipValue(card) - get.equipValue(eq) < Math.max(1.2, 6 - player.hp)) {
          return 0;
        }
      }
    },
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filterCard: lib.filter.cardDiscardable,
    discard: false,
    lose: false,
    delay: false,
    selectCard: [1, Infinity],
    check(card) {
      const player = _status.event.player;
      if (get.position(card) === "e") {
        if (ui.selected.cards.some((i) => get.position(i) === "e")) {
          return 0;
        }
        const subs = get.subtypes(card);
        if (subs.includes("equip2") || subs.includes("equip3")) {
          return 2 * player.getHp() - get.value(card);
        }
        return 12 - get.value(card);
      }
      return 6 - get.value(card);
    },
    prompt() {
      return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u5305\u62EC\u4F60\u88C5\u5907\u533A\u7684\u724C\uFF0C\u5219\u4F60\u591A\u6478\u4E00\u5F20\u724C";
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      const cards = event.cards;
      const num = cards.some((card) => player.getCards("e").includes(card)) ? 1 : 0;
      await player.discard(cards);
      await player.draw(cards.length + num);
    },
    ai: {
      order(item, player) {
        if (player.hasCard((i) => get.value(i) > Math.max(6, 9 - player.hp), "he")) {
          return 1;
        }
        return 10;
      },
      result: {
        player: 1
      },
      nokeep: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "nokeep") {
          return (!arg || arg && arg.card && get.name(arg.card) === "tao") && player.isPhaseUsing() && !player.getStat().skill.sbzhiheng && player.hasCard((card) => get.name(card) !== "tao", "h");
        }
      },
      threaten: 1.56
    }
  },
  jdsbtongye: {
    init(player) {
      if (game.shuffleNumber === 0) {
        player.addAdditionalSkill("jdsbtongye", get.info("jdsbtongye").derivation);
        lib.onwash.push(() => {
          player.removeAdditionalSkill("jdsbtongye");
        });
      }
    },
    onremove(player) {
      player.removeAdditionalSkill("jdsbtongye");
    },
    derivation: ["sbyingzi", "olguzheng"],
    locked: true
  },
  jdsbjiuyuan: {
    audio: "sbjiuyuan",
    enable: "phaseUse",
    usable: 1,
    zhuSkill: true,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("jdsbjiuyuan").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target !== player && target.group === "wu" && target.countGainableCards(player, "e") && player.hasZhuSkill("jdsbjiuyuan", target);
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.gain(target.getCards("e"), target, "giveAuto", "bySelf");
      await player.recover();
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          return get.effect(target, { name: "shunshou_copy2" }, player, target) * target.countGainableCards(player, "e");
        }
      }
    }
  },
  //九鼎-司马炎
  jdfengtu: {
    mode: ["identity", "guozhan", "doudizhu", "versus"],
    available(mode) {
      if (mode === "versus" && _status.mode === "three") {
        return false;
      }
    },
    trigger: { global: "dieAfter" },
    filter(event, player) {
      return game.hasPlayer((target) => !game.getAllGlobalHistory("everything", (evt) => evt.name === "loseMaxHp" && evt.getParent().name === "jdfengtu" && evt.player === target).length);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => get.event().targets.includes(target)).set("ai", (target) => {
        const player2 = get.event().player;
        const att = get.attitude(player2, target);
        if (target.maxHp <= 1) {
          return 114514119810 * get.sgn(-att);
        }
        if (player2.identity === "nei" && target !== player2) {
          return 0;
        }
        return (target.maxHp - 1) * att;
      }).set(
        "targets",
        game.filterPlayer((target) => !game.getAllGlobalHistory("everything", (evt) => evt.name === "loseMaxHp" && evt.getParent().name === "jdfengtu" && evt.player === target).length)
      ).forResult();
    },
    async content(event, trigger, player) {
      if (!lib.onround.includes(lib.skill.jdfengtu.onRound)) {
        lib.onround.push(lib.skill.jdfengtu.onRound);
      }
      const target = event.targets[0];
      await target.loseMaxHp();
      target.addSkill("jdfengtu_phase");
      target.markAuto("jdfengtu_phase", [trigger.player]);
    },
    onRound(event) {
      return event.getParent().skill !== "jdfengtu_phase" && (event.relatedEvent || event.getParent(2)).name !== "jdfengtu_phase";
    },
    check(source, player) {
      const players = game.players.slice().concat(game.dead).sort((a, b) => parseInt(a.dataset.position) - parseInt(b.dataset.position));
      const num = players.indexOf(source);
      const num2 = players.indexOf(player);
      return num2 - num === 1 || num === players.length - 1 && num2 === 0;
    },
    subSkill: {
      phase: {
        charlotte: true,
        trigger: { global: "phaseOver" },
        filter(event, player) {
          return player.getStorage("jdfengtu_phase").some((target) => !game.players.includes(target) && lib.skill.jdfengtu.check(event.player, target));
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const next = player.insertPhase();
          delete next.skill;
        },
        intro: { content: "\u83B7\u5F97$\u7684\u989D\u5B9A\u56DE\u5408" }
      }
    }
  },
  jdjuqi: {
    trigger: { global: "phaseZhunbeiBegin" },
    filter(event, player) {
      const storage = player.storage.jdjuqi;
      return event.player === player || event.player.countCards("h", (card) => _status.connectMode || (get.color(card, event.player) === storage ? "red" : "black"));
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      if (target === player) {
        event.result = { bool: true };
      } else {
        const color = player.storage.jdjuqi ? "red" : "black";
        event.result = await target.chooseCard((card, player2) => get.color(card, player2) === _status.event.color, `\u4E3E\u68CB\uFF1A\u4F60\u53EF\u4EE5\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20${get.translation(color)}\u624B\u724C`).set("ai", (card) => {
          const player2 = get.player();
          const target2 = get.event().target;
          if (get.attitude(player2, target2) <= 0) {
            return 0;
          }
          return 6 - get.value(card);
        }).set("color", color).set("target", player).forResult();
      }
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      player.changeZhuanhuanji(event.name);
      if (target === player) {
        if (player.storage[event.name]) {
          await player.draw(3);
        } else {
          player.addTempSkill(`${event.name}_effect`);
        }
      } else {
        await target.showCards(event.cards);
        await target.give(event.cards, player, true);
      }
    },
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "<li>\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u4EE4\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\u4E14\u9020\u6210\u7684\u4F24\u5BB3+1<br><li>\u5176\u4ED6\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\uFF0C\u5176\u53EF\u4EE5\u5C55\u793A\u5E76\u4EA4\u7ED9\u4F60\u4E00\u5F20\u7EA2\u8272\u624B\u724C";
        }
        return "<li>\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u6478\u4E09\u5F20\u724C<br><li>\u5176\u4ED6\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\uFF0C\u5176\u53EF\u4EE5\u5C55\u793A\u5E76\u4EA4\u7ED9\u4F60\u4E00\u5F20\u9ED1\u8272\u624B\u724C";
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: { cardUsable: () => Infinity },
        forced: true,
        popup: false,
        trigger: { source: "damageBegin1" },
        filter(event, player) {
          return event.card && event.getParent().type === "card";
        },
        async content(event, trigger, player) {
          trigger.num++;
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\u4E14\u9020\u6210\u7684\u4F24\u5BB3+1" }
      }
    }
  },
  jdtaishi: {
    zhuSkill: true,
    trigger: { global: "phaseBeginStart" },
    filter(event, player) {
      return game.hasPlayer((current) => current.isUnseen(2));
    },
    logTarget() {
      return game.filterPlayer((current) => current.isUnseen(2)).sortBySeat();
    },
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      for (const target of game.filterPlayer((current) => current.isUnseen(2)).sortBySeat()) {
        await target.showCharacter(2);
      }
    }
  }
};
var offline_jiudin_default = skills;
export {
  offline_jiudin_default as default
};
