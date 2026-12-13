import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //汉末神王允
  caanchao: {
    trigger: {
      global: "phaseAfter"
    },
    frequent: true,
    filter(event, player) {
      return game.hasPlayer2((current) => current.hasHistory("useCard", (evt) => get.is.convertedCard(evt.card) || get.is.virtualCard(evt.card)), true);
    },
    async content(event, trigger, player) {
      await player.draw();
      player.addCharge();
    }
  },
  cayurong: {
    trigger: { target: "useCardToTarget" },
    filter(event, player) {
      if (!get.is.damageCard(event.card)) {
        return false;
      }
      if (player.getStorage("cayurong_targeted").includes(event.card.name)) {
        return false;
      }
      return true;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.getParent().excluded.add(player);
      player.addTempSkill("cayurong_targeted", "roundStart");
      player.markAuto("cayurong_targeted", [trigger.card.name]);
    },
    subSkill: {
      targeted: {
        onremove: true,
        charlotte: true
      }
    }
  },
  cadingxi: {
    beginMarkCount: 4,
    chargeSkill: Infinity,
    locked: false,
    enable: "chooseToUse",
    init(player, skill) {
      const num = lib.skill[skill].beginMarkCount;
      player.addCharge(num, false);
    },
    getCanUse(event, player) {
      return lib.inpile.filter((i) => event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event));
    },
    hiddenCard(player, name) {
      if (lib.inpile.includes(name)) {
        return player.countCharge();
      }
    },
    filter(event, player) {
      if (event.responded || !player.countCharge() || event.cadingxi_result) {
        return false;
      }
      return lib.skill["cadingxi"].getCanUse(event, player).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = lib.skill["cadingxi"].getCanUse(event, player).map((name) => get.type2(name)).unique();
        const dialog = ui.create.dialog("\u5B9A\u897F", [list.map((type) => ["", "", `caoying_${type}`]), "vcard"]);
        dialog.direct = true;
        return dialog;
      },
      check(event, player) {
        return Math.random();
      },
      backup(links, player) {
        const type = links[0][2].slice(8);
        return {
          type,
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          async content(event, trigger, player2) {
            const type2 = lib.skill[event.name].type;
            const evt = event.getParent(2);
            const filterCard = evt.name === "_wuxie" ? (card2, player3, event2) => card2.name === "wuxie" : evt.filterCard;
            player2.removeCharge();
            const cards = get.cards(1, true);
            const card = cards[0];
            await player2.showCards(cards, `${get.translation(player2)}\u53D1\u52A8\u4E86\u3010\u5B9A\u897F\u3011`);
            let key;
            switch (evt.name) {
              case "_wuxie":
                key = "wuxieresult2";
                break;
              default:
                key = "result";
            }
            if (get.type2(card) === type2) {
              event.getParent().set("cadingxi_result", true);
              const history = player2.getAllHistory("useSkill", (evt2) => evt2.skill === event.name);
              const list = history.slice(-Math.min(3, history.length)).map((evt2) => evt2.event.cadingxi_result);
              if (list.slice(-2).length >= 2 && !list.slice(-2).some((i) => !i)) {
                await player2.recoverTo(player2.maxHp);
              }
              if (list.length >= 3 && !list.some((i) => !i)) {
                const damage = async (target) => {
                  await target.damage();
                };
                const targets = game.filterPlayer((target) => target !== player2);
                player2.line(targets);
                await game.doAsyncInOrder(targets, damage);
              }
              if (filterCard(get.autoViewAs(card), player2, evt)) {
                if (evt.name === "chooseToUse") {
                  game.broadcastAll(
                    (result, name) => {
                      lib.skill.cadingxi_backup2.viewAs = { name, cards: [result], isCard: true };
                    },
                    card,
                    card.name
                  );
                  evt.set("_backupevent", "cadingxi_backup2");
                  evt.set("openskilldialog", `\u8BF7\u9009\u62E9${get.translation(card)}\u7684\u76EE\u6807`);
                  evt.backup("cadingxi_backup2");
                } else {
                  delete evt[key].used;
                  evt[key].card = get.autoViewAs(card);
                  evt[key].cards = [card];
                  delete evt[key].skill;
                  evt.redo();
                  return;
                }
              }
            } else {
              event.getParent().set("cadingxi_result", false);
              await player2.draw("bottom");
            }
            evt.goto(0);
          }
        };
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (typeof card === "object" && player.isPhaseUsing()) {
          const evt = lib.skill.dcjianying.getLastUsed(player);
          if (evt && evt.card && get.type2(evt.card) && get.type2(evt.card) === get.type2(card)) {
            return num + 10;
          }
        }
      }
    },
    subSkill: {
      backup2: {
        async precontent(event, trigger, player) {
          var _a, _b, _c;
          const name = (_b = (_a = event.result) == null ? void 0 : _a.card) == null ? void 0 : _b.name;
          const cards = (_c = event.result.card) == null ? void 0 : _c.cards.slice(0);
          event.result.cards = cards;
          const rcard = cards[0];
          let card;
          if (rcard.name === name) {
            card = get.autoViewAs(rcard);
          } else {
            card = get.autoViewAs({ name, isCard: true });
          }
          event.result.card = card;
        },
        filterCard: () => false,
        selectCard: -1,
        log: false
      },
      backup: {},
      init: {
        trigger: {
          player: "enterGame",
          global: "phaseBefore"
        },
        filter(event, player) {
          if (!player.countCharge(true)) {
            return false;
          }
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.addCharge(4);
        }
      }
    }
  },
  //汉末神曹
  cazhaoshao: {
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    getIndex(event) {
      return event.num;
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
      const targets = [];
      let target;
      for (const current of [trigger.source, trigger.player]) {
        if (current == null ? void 0 : current.isIn()) {
          targets.add(current);
        }
      }
      if (!targets.length) {
        return;
      }
      if (targets.length > 1) {
        const result = await player.chooseTarget("\u9009\u62E9\u6267\u884C\u3010\u8BCF\u7ECD\u3011\u7684\u76EE\u6807", true, (card, player2, target2) => {
          const trigger2 = get.event().getTrigger();
          return target2 === trigger2.player || target2 === trigger2.source;
        }).set("ai", (target2) => {
          const player2 = get.player();
          return get.attitude(player2, target2) * (Math.random() - 0.5);
        }).forResult();
        if (!result.bool) {
          return;
        }
        target = result.targets[0];
      } else {
        target = targets[0];
      }
      player.line(target, "green");
      const choices = ["\u83B7\u5F97\u5F03\u724C\u5806\u6216\u573A\u4E0A\u4E00\u5F20\u88C5\u5907\u724C\u5E76\u4F7F\u7528", "\u7FFB\u9762\u5E76\u6478\u4E00\u5F20\u724C", "\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650"];
      const { control } = await player.chooseControl().set("choiceList", choices).set("prompt", `\u4EE4${get.translation(target)}\u6267\u884C\u4E00\u9879`).set("target", target).set("ai", () => {
        const { player: player2, target: target2 } = get.event();
        let eff = 1;
        for (const current of game.players) {
          if (current === target2) {
            continue;
          }
          eff += get.effect(current, { name: "losehp" }, current, player2);
        }
        if (target2.hasSkill("caxiaoxiong") && eff > 0) {
          return "\u9009\u9879\u4E8C";
        }
        if (get.attitude(player2, target2) > 0) {
          return target2.isTurnedOver() ? "\u9009\u9879\u4E8C" : "\u9009\u9879\u4E00";
        }
        if (!target2.isTurnedOver() && Math.random() < 0.2) {
          return "\u9009\u9879\u4E8C";
        }
        return "\u9009\u9879\u4E09";
      }).forResult();
      switch (control) {
        case "\u9009\u9879\u4E00": {
          let bool = false;
          let equip;
          if (game.hasPlayer((current) => current.countGainableCards(target, "e"))) {
            const result2 = await target.chooseTarget("\u83B7\u5F97\u573A\u4E0A\u7684\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u6216\u70B9\u53D6\u6D88\u4ECE\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u88C5\u5907\u724C", (card, player2, target2) => target2.countGainableCards(player2, "e")).set("ai", (target2) => {
              const player2 = get.player();
              if (get.attitude(player2, target2) < 0) {
                if (target2.countCards("e", (card) => get.value(card, player2) >= 6)) {
                  return 12;
                }
                return 0;
              }
              return 0;
            }).forResult();
            if (result2.bool) {
              bool = result2.targets[0];
            }
          }
          if (bool) {
            const result3 = await target.gainPlayerCard(bool, "e", true).forResult();
            equip = result3.links[0];
          } else {
            equip = get.discardPile((card) => {
              var _a;
              return get.type(card) === "equip" && ((_a = get.subtypes(card)) == null ? void 0 : _a.length);
            });
            if (equip) {
              await target.gain(equip, "gain2");
            } else {
              break;
            }
            game.updateRoundNumber();
          }
          target.addSkill("cazhaoshao_equip");
          if (target.getStorage("cazhaoshao_equip").length) {
            const list = target.getStorage("cazhaoshao_equip");
            const equips = target.getCards("e", (card) => list[1].includes(card));
            if (equips.length) {
              await target.loseToDiscardpile(equips);
            }
          }
          const subtypes = get.subtypes(equip);
          await target.expandEquip(subtypes);
          await target.equip(equip);
          target.setStorage("cazhaoshao_equip", [subtypes, [equip]]);
          break;
        }
        case "\u9009\u9879\u4E8C": {
          await target.turnOver();
          await target.draw();
          break;
        }
        case "\u9009\u9879\u4E09": {
          await target.loseMaxHp();
          break;
        }
      }
    },
    closeEquip() {
      const next = game.createEvent("closenEquip");
      next.slots = [];
      for (const argument of arguments) {
        if (get.itemtype(argument) === "player") {
          if (!next.player) {
            next.player = argument;
          } else {
            next.source = argument;
          }
        } else if (Array.isArray(argument)) {
          for (const arg of argument) {
            if (typeof arg === "string") {
              if (arg.startsWith("equip") && parseInt(arg.slice(5)) > 0) {
                next.slots.push(arg);
              }
            } else if (typeof arg === "number") {
              next.slots.push(`equip${arg}`);
            }
          }
        } else if (typeof argument === "string") {
          if (argument.startsWith("equip") && parseInt(argument.slice(5)) > 0) {
            next.slots.push(argument);
          }
        } else if (typeof argument === "number") {
          next.slots.push(`equip${argument}`);
        }
      }
      if (!next.player) {
        next.player = get.player();
      }
      if (!next.source) {
        next.source = get.player();
      }
      if (!next.slots.length) {
        _status.event.next.remove(next);
        next.resolve();
      }
      next.setContent(lib.skill.cazhaoshao.closenEquip);
      return next;
    },
    async closenEquip(event, trigger, player) {
      const slotsx = [];
      if (get.is.mountCombined()) {
        event.slots.forEach((type) => {
          if (type === "equip3" || type === "equip4") {
            slotsx.add("equip3_4");
          } else {
            slotsx.add(type);
          }
        });
      } else {
        slotsx.addArray(event.slots);
      }
      slotsx.sort();
      for (const slot of slotsx) {
        let expand = get.numOf(event.slots, slot);
        let slot_key = slot;
        if (slot === "equip3_4") {
          expand = Math.max(get.numOf(event.slots, "equip3"), get.numOf(event.slots, "equip4"));
          slot_key = "equip3";
        }
        game.log(player, `\u5931\u53BB\u4E86${get.cnNumber(expand)}\u4E2A\u989D\u5916\u7684`, `#g${get.translation(slot)}\u680F`);
        if (!player.expandedSlots) {
          player.expandedSlots = {};
        }
        if (!player.expandedSlots[slot_key]) {
          player.expandedSlots[slot_key] = 0;
        }
        player.expandedSlots[slot_key] -= expand;
      }
      player.$syncExpand();
    },
    subSkill: {
      equip: {
        charlotte: true,
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          if (!player.getStorage("cazhaoshao_equip").length) {
            return false;
          }
          const evt = event.getl(player);
          const list = player.getStorage("cazhaoshao_equip");
          if ((evt == null ? void 0 : evt.player) === player && evt.es) {
            return evt.es.some((card) => list[1].includes(card));
          }
        },
        direct: true,
        forced: true,
        async content(event, trigger, player) {
          await lib.skill.cazhaoshao.closeEquip(player, player.getStorage("cazhaoshao_equip")[0]);
          player.setStorage("cazhaoshao_equip", []);
        },
        mod: {
          canBeReplaced(card, player) {
            const list = player.getStorage("cazhaoshao_equip");
            if (!list.length) {
              return;
            }
            const cards = player.getVCards("e", (card2) => ((card2 == null ? void 0 : card2.cards) || []).some((cardx) => list[1].includes(cardx)));
            if (cards && cards.includes(card)) {
              return false;
            }
          }
        },
        sub: true
      }
    }
  },
  caxiaoxiong: {
    trigger: {
      player: "turnOverBegin"
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
      const targets = game.players.sortBySeat().slice();
      for (const target of targets) {
        if (target === player) {
          continue;
        }
        await target.loseHp();
      }
    }
  },
  //神李郭
  caweijue: {
    forced: true,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    async content(event, trigger, player) {
      let target = player.getNext();
      while (target !== player) {
        if (!target.countCards("h")) {
          target = target.getNext();
          continue;
        }
        const result = await target.chooseCard("h", "\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u5F53\u4F5C\u201C\u5A01\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", [1, Infinity], true, "allowChooseAll").set("ai", () => -1).forResult();
        if (result.bool) {
          const cards = result.cards;
          const next = target.addToExpansion(cards, "giveAuto", target);
          next.gaintag.add("caweijue_tag");
          await next;
          target.addSkill("caweijue_tag");
        }
        target = target.getNext();
      }
    },
    mod: {
      inRangeOf(from, to) {
        const num1 = from.countExpansions("caweijue_tag");
        const num2 = from.countCards("h");
        if (num1 <= num2) {
          return true;
        }
      },
      inRange(from, to) {
        const num1 = to.countExpansions("caweijue_tag");
        const num2 = to.countCards("h");
        if (num1 <= num2) {
          return true;
        }
      }
    },
    subSkill: {
      tag: {
        trigger: {
          global: "phaseEnd"
        },
        forced: true,
        popup: false,
        charlotte: true,
        filter(event, player) {
          return player.getExpansions("caweijue_tag").length > 0;
        },
        async content(event, trigger, player) {
          const cards = player.getExpansions("caweijue_tag");
          await player.gain(cards, "draw");
          game.log(player, `\u6536\u56DE\u4E86${get.cnNumber(cards.length)}\u5F20\u201C\u5A01\u201D\u724C`);
          player.removeSkill("caweijue_tag");
        },
        marktext: "\u5A01",
        intro: {
          content: "expansion",
          markcount: "expansion"
        }
      }
    }
  },
  cachuxiong: {
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return player.countCards("h");
    },
    check(event, player) {
      const colors = player.getCards("h").map((card) => get.color(card, player)).toUniqued();
      for (const color of colors) {
        if (lib.skill.cachuxiong.getVal(color, player) > 0) {
          return true;
        }
      }
      return false;
    },
    getVal(color, player) {
      let val = 0;
      const cards = player.getCards("h", { color });
      val -= cards.length;
      if (color === "black") {
        val += Math.min(
          cards.length,
          game.players.reduce((sum, current) => {
            if (get.attitude(player, current) > 0) {
              return sum;
            }
            return sum + current.countExpansions("caweijue_tag");
          }, 0)
        );
        val++;
      } else if (color === "red") {
        val += game.players.reduce((sum, current) => {
          if (!player.inRange(current) || player === current) {
            return sum;
          }
          return sum + get.damageEffect(current, player, player);
        }, 0);
      }
      return val;
    },
    async content(event, trigger, player) {
      await player.showHandcards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u9664\u51F6\u3011`);
      const colors = player.getCards("h").map((card) => get.color(card, player)).toUniqued();
      if (!colors.length) {
        return;
      }
      colors.sort((a, b) => lib.skill.cachuxiong.getVal(b, player) - lib.skill.cachuxiong.getVal(a, player));
      const result = await player.chooseControl(colors).set("prompt", "\u5F03\u7F6E\u4E00\u79CD\u989C\u8272\u7684\u6240\u6709\u624B\u724C").set("resultC", colors[0]).set("ai", () => get.event().resultC).forResult();
      if (result.control) {
        const color = result.control;
        const cards = player.getDiscardableCards(player, "h").filter((card) => get.color(card, player) === color);
        if (cards.length) {
          await player.discard(cards);
        }
        if (color === "black") {
          let num = cards.length;
          while (num > 0) {
            if (!game.hasPlayer((current) => current.countExpansions("caweijue_tag") > 0)) {
              break;
            }
            const result2 = await player.chooseTarget("\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u7684\u201C\u5A01\u201D", true, (card, player2, target2) => target2.countExpansions("caweijue_tag")).set("ai", (target2) => {
              const player2 = get.player();
              return -get.attitude(player2, target2);
            }).forResult();
            if (!result2.bool) {
              break;
            }
            const target = result2.targets[0];
            const result3 = await player.chooseCardButton(`\u9009\u62E9\u83B7\u5F97\u81F3\u591A${get.cnNumber(num)}\u5F20\u201C\u5A01\u201D`, [1, num], target.getExpansions("caweijue_tag"), true).forResult();
            if (!result3.bool) {
              break;
            }
            const cards2 = result3.links;
            player.line(target);
            await player.gain(cards2, "give", target, "bySelf");
            num -= cards2.length;
          }
        } else if (color === "red") {
          const targets = game.filterPlayer((current) => current !== player && player.inRange(current)).sortBySeat();
          if (targets.length) {
            for (const target of targets) {
              await target.damage();
            }
          }
        }
      }
    }
  },
  //长安樊稠
  caxingwei: {
    audio: "xinfu_xingluan",
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    frequent: true,
    filter(event, player) {
      return event.getg(player).some((i) => get.owner(i) === player && get.color(i, player) === "red");
    },
    async content(event, trigger, player) {
      const cards = trigger.getg(player).filter((i) => get.owner(i) === player && get.color(i, player) === "red");
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u5174\u5A01\u3011`);
      await player.draw(cards.length, "nodelay");
    },
    subfrequent: ["gain"],
    group: "caxingwei_gain",
    subSkill: {
      gain: {
        trigger: {
          player: ["phaseZhunbeiBegin", "damageEnd"]
        },
        prompt2: "\u83B7\u5F97\u5F03\u724C\u5806\u91CC\u7684\u4E00\u5F20\u7EA2\u8272\u724C",
        frequent: true,
        async content(event, trigger, player) {
          const card = get.discardPile((card2) => get.color(card2, false) === "red");
          if (card) {
            await player.gain(card, "gain2");
          }
        }
      }
    }
  },
  caqianmu: {
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (!player.countCards("hse")) {
        return false;
      }
      for (const i of lib.inpile) {
        const type = get.type2(i);
        if (!event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
          continue;
        }
        if (!player.countCards("hes", { suit: type === "basic" ? "diamond" : "heart" })) {
          continue;
        }
        if (["basic", "trick"].includes(type) && !player.getStorage("caqianmu_used").includes(type)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        for (const name of lib.inpile) {
          if (!event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
            continue;
          }
          const type = get.type2(name);
          if (!["basic", "trick"].includes(type)) {
            continue;
          }
          if (!player.countCards("hes", { suit: type === "basic" ? "diamond" : "heart" })) {
            continue;
          }
          if (player.getStorage("caqianmu_used").includes(type)) {
            continue;
          }
          if (name === "sha") {
            list.push([type, "", "sha"]);
            for (const nature of lib.inpile_nature) {
              if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
                list.push([type, "", "sha", nature]);
              }
            }
          } else {
            list.push([type, "", name]);
          }
        }
        return ui.create.dialog("\u6D45\u76EE", [list, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = _status.event.player;
        if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) {
          return 0;
        }
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          filterCard(card, player2) {
            return get.suit(card, player2) === (links[0][0] === "basic" ? "diamond" : "heart");
          },
          audio: "caqianmu",
          popname: true,
          check(card) {
            return 8 - get.value(card);
          },
          position: "hse",
          viewAs: { name: links[0][2], nature: links[0][3] },
          async precontent(event, trigger, player2) {
            player2.addTempSkill("caqianmu_used");
            player2.markAuto("caqianmu_used", get.type2(event.result.card));
            player2.showCards(event.result.cards);
          }
        };
      },
      prompt(links, player) {
        const suit = links[0][0] === "basic" ? "diamond" : "heart";
        return `\u5C06\u4E00\u5F20${get.translation(suit)}\u724C\u5F53\u505A${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528\u6216\u6253\u51FA`;
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      const type = get.type2(name);
      const suit = type === "basic" ? "diamond" : "heart";
      return (type === "basic" || type === "trick") && !player.getStorage("caqianmu_used").includes(type) && player.countCards("she", { suit });
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (player.getStorage("caqianmu_used").includes("basic") || !player.countCards("she", { suit: "diamond" })) {
          return false;
        }
      },
      order: 1,
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true
      },
      backup: {}
    }
  },
  //长安张济
  casilve: {
    audio: "xinfu_tunjun",
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return !event.numFixed;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseTarget(
        get.prompt(event.skill),
        "\u6539\u4E3A\u83B7\u5F97\u4EFB\u610F\u540D\u89D2\u8272\u81F3\u591A\u4E24\u5F20\u724C",
        [1, 2],
        (card, player2, target) => target.countCards("h") > 0,
        (target) => {
          const att = get.attitude(_status.event.player, target);
          if (target.hasSkill("tuntian")) {
            return att / 10;
          }
          return 1 - att;
        }
      ).forResult();
      event.result = result;
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      if (targets.length > 1) {
        await player.gainMultiple(targets, "he");
      } else {
        await player.gainPlayerCard(targets[0], [1, 2], "he", true);
      }
      trigger.changeToZero();
      const num = Math.min(
        player.getHistory("gain", (evt) => evt.getParent(event.name) === event).reduce((sum, evt) => {
          var _a;
          return sum += ((_a = evt.cards) == null ? void 0 : _a.length) || 0;
        }, 0),
        player.countCards("he")
      );
      const result = await player.chooseCard("he", `\u8086\u63A0\uFF1A\u5C06${get.cnNumber(num)}\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A`, num, true).set("ai", (card) => 7 - get.value(card)).forResult();
      if (result.bool) {
        const next = player.addToExpansion(result.cards, player, "giveAuto");
        next.gaintag.add(event.name);
        await next;
      }
    },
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
      threaten: 2,
      expose: 0.3,
      ai: { combo: "casuibian" }
    }
  },
  casuibian: {
    audio: "xinfu_lveming",
    trigger: { global: "useCard" },
    filter(event, player) {
      const suit = get.suit(event.card, event.player);
      return player.getExpansions("casilve").some((card) => get.suit(card, false) === suit);
    },
    async cost(event, trigger, player) {
      const suit = get.suit(trigger.card, trigger.player);
      const result = await player.chooseButton([
        get.prompt(event.skill, trigger.player),
        [
          [
            ["damage", `\u5F03\u7F6E\u6240\u6709\u82B1\u8272\u4E3A${get.translation(suit)}\u7684\u201C\u63A0\u201D\uFF0C\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3`],
            ["draw", "\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C"],
            ["losehp", `\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u4EE4${get.translation(trigger.card)}\u5931\u6548\uFF0C\u7136\u540E\u5C06\u6B64\u724C\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\u5E76\u6478\u4E00\u5F20\u724C`]
          ],
          "textbutton"
        ]
      ]).set("ai", (button) => {
        var _a;
        const { player: player2 } = get.event();
        const trigger2 = get.event().getTrigger();
        switch (button.link) {
          case "damage": {
            return get.damageEffect(trigger2.player, player2, player2) / 10;
          }
          case "draw": {
            return 2;
          }
          case "losehp": {
            let eff = 1 + get.effect(player2, { name: "losehp" }, player2, player2);
            if ((_a = trigger2.targets) == null ? void 0 : _a.length) {
              for (const target of trigger2.targets) {
                eff -= get.effect(target, trigger2.card, player2, player2);
              }
            }
            return eff;
          }
        }
        return 0;
      }).forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.bool ? result.links[0] : null
      };
    },
    async content(event, trigger, player) {
      const sel = event.cost_data;
      switch (sel) {
        case "damage": {
          const cards = player.getExpansions("casilve").filter((card) => get.suit(card, false) === get.suit(trigger.card, trigger.player));
          if (cards.length) {
            await player.loseToDiscardpile(cards);
          }
          player.line(trigger.player, "green");
          await trigger.player.damage();
          break;
        }
        case "draw": {
          await game.asyncDraw([player, trigger.player]);
          break;
        }
        case "losehp": {
          await player.loseHp();
          trigger.targets.length = 0;
          trigger.all_excluded = true;
          if (trigger.cards.length) {
            const result = await player.chooseTarget(`\u968F\u53D8\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97${get.translation(trigger.cards)}`, true).set("ai", (target) => {
              const player2 = get.player();
              return get.attitude(player2, target);
            }).forResult();
            if (result.bool) {
              await result.targets[0].gain(trigger.cards, "gain2");
            }
          }
          await player.draw();
          break;
        }
      }
    },
    ai: { combo: "casilve" }
  },
  //长安郭汜
  casixi: {
    audio: "xinfu_sidao",
    enable: "phaseUse",
    usable: 2,
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    async content(event, trigger, player) {
      const { bool } = await player.chooseToCompare(event.target).forResult();
      if (bool) {
        const card = new lib.element.VCard({ name: "sha", nature: "stab", isCard: true });
        if (player.hasUseTarget(card)) {
          await player.chooseUseTarget(card, false);
        }
      } else {
        player.addTempSkill("casixi_distance", { player: "phaseBegin" });
        const list = player.getStorage("casixi_distance");
        player.setStorage("casixi_distance", list.concat([event.target]), true);
      }
    },
    ai: {
      order(name, player) {
        return get.order({ name: "sha" }) - 1;
      },
      result: {
        target(player, target) {
          if (target.countCards("h") === 1) {
            return -1;
          }
          return -0.5;
        }
      },
      threaten: 1.3
    },
    subfrequent: ["gain"],
    group: "casixi_gain",
    subSkill: {
      gain: {
        audio: "casixi",
        trigger: {
          global: ["chooseToCompareAfter", "compareMultipleAfter"]
        },
        frequent(event, player) {
          const bool = event.compareMeanwhile || event.compareMultiple;
          const cards = bool ? event.cards : [event.card1, event.card2];
          return !cards.filterInD("od").some((card) => card.name === "du");
        },
        filter(event, player) {
          const bool = event.compareMeanwhile || event.compareMultiple;
          const cards = bool ? event.cards : [event.card1, event.card2];
          return cards.someInD("od");
        },
        prompt2(event, player) {
          const bool = event.compareMeanwhile || event.compareMultiple;
          const cards = bool ? event.cards : [event.card1, event.card2];
          return `\u83B7\u5F97${get.translation(cards.filterInD("od"))}`;
        },
        async content(event, trigger, player) {
          const bool = trigger.compareMeanwhile || trigger.compareMultiple;
          const cards = bool ? trigger.cards : [trigger.card1, trigger.card2];
          await player.gain(cards.filterInD("od"), "gain2");
        }
      },
      distance: {
        intro: {
          markcount: () => null,
          content(storage, player) {
            if (!storage || !storage.length) {
              return "\u65E0\u8BB0\u5F55";
            }
            let str = "\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A";
            const list = [];
            for (const target of game.players) {
              if (storage.includes(target)) {
                str += `<br>${get.translation(target)}\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB+${storage.filter((i) => i === target).length}`;
              }
            }
            return str;
          }
        },
        onremove: true,
        mod: {
          globalTo(from, to, distance) {
            var _a, _b;
            return distance + ((_b = (_a = to.getStorage("casixi_distance")) == null ? void 0 : _a.filter((i) => i === from)) == null ? void 0 : _b.length);
          }
        }
      }
    }
  },
  calvedao: {
    audio: "xinfu_tanbei",
    trigger: {
      source: "damageBegin1"
    },
    filter(event, player) {
      var _a;
      return ((_a = event.card) == null ? void 0 : _a.name) === "sha";
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.gainPlayerCard(trigger.player, "he", true);
      await trigger.player.loseMaxHp();
      await trigger.player.addSkills("bixiong");
    },
    derivation: "bixiong"
  },
  //长安李傕
  cacuixi: {
    audio: "xinfu_langxi",
    enable: "phaseUse",
    usable: 2,
    filterCard: lib.filter.cardDiscardable,
    filter(event, player) {
      return player.countCards("h");
    },
    position: "h",
    selectCard: [1, Infinity],
    check(card) {
      var _a, _b;
      if (((_b = (_a = ui.selected) == null ? void 0 : _a.cards) == null ? void 0 : _b.length) >= 3) {
        return 0;
      }
      return 4 - get.value(card);
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      var _a;
      const num = event.cards.length;
      const targets = game.filterPlayer((current) => current.hp < player.hp);
      if (!targets.length) {
        return;
      }
      let result = targets.length > 2 ? await player.chooseTarget("\u6467\u88AD\uFF1A\u4E0E\u4E24\u540D\u4F53\u529B\u503C\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u5C55\u793A\u724C\u5806\u9876\u4E00\u5F20\u724C", (card, player2, target) => target.hp < player2.hp, 2, true).set("ai", (target) => get.damageEffect(target, get.player(), get.player())).forResult() : { bool: true, targets };
      let list = [player];
      if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
        list.addArray(result.targets);
      }
      list = list.toUniqued().sortBySeat(player);
      let cardMap = [];
      for (const current of list) {
        const cards = get.cards();
        await game.cardsGotoOrdering(cards);
        await current.showCards(cards, `${get.translation(current)}\u53D1\u52A8\u4E86\u3010\u6467\u88AD\u3011`);
        cardMap.push([cards[0], get.number(cards[0], false), current]);
        if (player === current && get.number(cards[0], false) === 1) {
          player.chat("\u8FD9\u6CB3\u91CC\u5417\uFF1F");
        }
      }
      result = await player.chooseBool().set("createDialog", [
        `\u6467\u88AD\uFF1A\u662F\u5426\u4EE4\u4F60\u7684\u70B9\u6570+${num}\uFF1F`,
        [
          cardMap,
          (item, type, position, noclick, node) => {
            node = ui.create.buttonPresets.card(item[0], type, position, noclick);
            game.createButtonCardsetion(item[2].getName(true) + item[1], node);
            return node;
          }
        ]
      ]).set(
        "choice",
        (() => {
          const max2 = cardMap.map((item) => item[1]).maxBy((i) => i);
          let bool = false;
          for (const [card, number, target] of cardMap) {
            if (player === target && number <= max2) {
              bool = true;
              break;
            }
          }
          if (bool) {
            return true;
          }
          const list2 = cardMap.map((item) => item[2]);
          if (list2.remove(player).every((current) => get.damageEffect(current, player, player) > 0)) {
            return true;
          }
          return false;
        })()
      ).forResult();
      if (result == null ? void 0 : result.bool) {
        player.popup(num);
        game.log(player, "\u9009\u62E9\u4F5C\u5F0A\u4F7F\u5176\u5C55\u793A\u724C\u70B9\u6570+", `#g${num}`);
        cardMap = cardMap.map((item) => {
          const [card, number, target] = item;
          if (player === target) {
            return [card, number + num, target];
          }
          return item;
        });
      }
      const max = cardMap.map((item) => item[1]).maxBy((i) => i);
      for (const [card, number, target] of cardMap) {
        target.popup(number);
        game.log(target, "\u672C\u6B21\u5C55\u793A\u724C\u70B9\u6570\u4E3A", `#g${number}`);
        if (number < max) {
          player.line(target, "green");
          await target.damage(2);
        }
      }
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          if (player.hp <= 2) {
            return 0;
          }
          return game.countPlayer((current) => get.damageEffect(current, player, player) > 0 && current.hp < player.hp);
        }
      }
    }
  },
  cajujun: {
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    manualConfirm: true,
    filter(event, player) {
      return Math.min(player.hp, player.countCards("h")) < player.maxHp;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recoverTo(player.maxHp);
      await player.drawTo(player.maxHp);
      player.addTempSkill("cajujun_norecover", { source: "dieAfter" });
    },
    ai: {
      order: 2,
      result: {
        player(player, target) {
          if (Math.min(player.hp, player.countCards("h")) > 2) {
            return 0;
          }
          return 1;
        }
      }
    },
    subSkill: {
      norecover: {
        charlotte: true,
        mark: true,
        intro: { content: "\u4E0D\u80FD\u56DE\u590D\u4F53\u529B" },
        trigger: { player: "recoverBefore" },
        forced: true,
        firstDo: true,
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (get.tag(card, "recover")) {
                return "zeroplayertarget";
              }
            }
          }
        }
      }
    }
  },
  //长安吕布
  caliyu: {
    audio: "liyu",
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && current.countGainableCards(player, "he"));
    },
    filterTarget(card, player, target) {
      return target !== player && target.countGainableCards(player, "he");
    },
    async content(event, trigger, player) {
      const target = event.target;
      await player.gainPlayerCard(target);
      player.addTempSkill("caliyu_damage");
      player.addMark("caliyu_damage", 1, false);
      const card = new lib.element.VCard({ name: "juedou", isCard: true });
      if (target.canUse(card, player)) {
        await target.useCard(card, player, "noai");
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          return get.effect(target, { name: "shunshou_copy2" }, player, target);
        },
        player(player, target) {
          return get.effect(player, { name: "juedou" }, target, player) / 2;
        }
      }
    },
    subSkill: {
      damage: {
        trigger: {
          source: "damageBegin1"
        },
        filter(event, player) {
          return player.countMark("caliyu_damage") && event.card && ["sha", "juedou"].includes(event.card.name);
        },
        intro: {
          content: "\u4F7F\u7528\u3010\u6740\u3011\u548C\u3010\u51B3\u6597\u3011\u9020\u6210\u7684\u4F24\u5BB3+$"
        },
        audio: "caliyu",
        onremove: true,
        forced: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
        }
      }
    }
  },
  //长安王允
  calianji: {
    audio: "wylianji",
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const target = event.target;
      await target.draw();
      const list = get.inpileVCardList((info) => {
        const card = new lib.element.VCard({ name: info[2], nature: info[3], isCard: true });
        if (!get.tag(card, "damage") || !["basic", "trick"].includes(get.type(card, false))) {
          return false;
        }
        return target.hasUseTarget(card);
      });
      if (!list.length) {
        return;
      }
      const result = await player.chooseButton([`\u8FDE\u8BA1\uFF1A\u9009\u62E9\u8981\u4EE4${get.translation(target)}\u4F7F\u7528\u7684\u724C`, [list, "vcard"]], true).set("ai", (button) => {
        const card = new lib.element.VCard({ name: button.link[2], nature: button.link[3], isCard: true });
        const { player: player2, target: target2 } = get.event();
        return target2.getUseValue(card) * get.attitude(player2, target2);
      }).set("target", target).forResult();
      if (result.bool) {
        const card = new lib.element.VCard({ name: result.links[0][2], nature: result.links[0][3], isCard: true });
        if (target.hasUseTarget(card)) {
          await target.chooseUseTarget(card, true);
        }
      }
    },
    ai: {
      order: 6,
      result: {
        target: 1
      }
    }
  },
  camoucheng: {
    audio: "moucheng",
    trigger: {
      global: "damageSource"
    },
    filter(event, player) {
      var _a;
      let num = 0;
      const historys = _status.globalHistory;
      refrain: for (const history of historys) {
        const evts = history.everything;
        for (const evt of evts) {
          if (evt.name === "damage" && evt.card && ((_a = evt.getParent(4)) == null ? void 0 : _a.name) === "calianji") {
            num += evt.num || 0;
          }
          if (num >= 3) {
            break refrain;
          }
        }
      }
      return num >= 3;
    },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.removeSkills("calianji");
      await player.recover();
      await player.addSkills("cajingong");
    },
    derivation: "cajingong"
  },
  cajingong: {
    audio: "jingong",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("hes", (card) => card.name === "sha" || get.type(card) === "equip");
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpile("trick").concat(["wy_meirenji", "wy_xiaolicangdao"]).map((i) => ["\u9526\u56CA", "", i]);
        return ui.create.dialog("\u77DC\u529F", [list, "vcard"]);
      },
      filter(button, player) {
        return lib.filter.filterCard({ name: button.link[2] }, player, _status.event.getParent());
      },
      check(button) {
        return _status.event.player.getUseValue({ name: button.link[2] });
      },
      backup(links, player) {
        return {
          audio: "cajingong",
          popname: true,
          position: "hes",
          viewAs: { name: links[0][2] },
          check(card) {
            return 6 - get.value(card);
          },
          filterCard(card) {
            return card.name === "sha" || get.type(card) === "equip";
          },
          async precontent(event, trigger, player2) {
            player2.addTempSkill("cajingong_benghuai");
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u3010\u6740\u3011\u6216\u88C5\u5907\u724C\u5F53\u505A${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    onremove(player) {
      player.removeSkill("cajingong_benghuai");
    },
    ai: {
      order: 2,
      result: {
        player: 1
      }
    },
    subSkill: {
      benghuai: {
        trigger: {
          player: "phaseEnd"
        },
        charlotte: true,
        forced: true,
        locked: false,
        filter(event, player) {
          return !player.getHistory("sourceDamage").length;
        },
        async content(event, trigger, player) {
          await player.loseHp();
        }
      }
    }
  },
  //神贾诩
  zombiesangluan: {
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return get.is.damageCard(event.card) && game.hasPlayer((current) => current !== player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => Boolean(ui.selected.targets.length) || target !== player2, 2).set("ai", (target) => {
        const player2 = get.player();
        const source = ui.selected.targets[0];
        if (!source) {
          return Math.max(
            ...game.filterPlayer((current) => current !== player2).map((current) => {
              const list2 = [get.effect(target, { name: "losehp" }, player2, player2) + get.recoverEffect(player2, player2, player2)];
              const cards2 = target.getCards("h", (card) => get.name(card) === "sha" && target.canUse(card, current));
              if (cards2.length) {
                cards2.sort((a, b) => get.effect(current, b, target, target) - get.effect(current, a, target, target));
                list2.push(get.effect(current, cards2[0], target, player2));
              }
              return Math.max(...list2);
            })
          );
        }
        const list = [get.effect(source, { name: "losehp" }, player2, player2) + get.recoverEffect(player2, player2, player2)];
        const cards = source.getCards("h", (card) => get.name(card) === "sha" && source.canUse(card, target));
        if (cards.length) {
          cards.sort((a, b) => get.effect(target, b, source, source) - get.effect(target, a, source, source));
          list.push(get.effect(target, cards[0], source, player2));
        }
        return Math.max(...list);
      }).set("complexTarget", true).forResult();
    },
    line: false,
    async content(event, trigger, player) {
      player.line2(event.targets);
      await game.delayx();
      const [source, target] = event.targets;
      const result = await source.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) !== "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        `${get.translation(event.name)}\uFF1A\u5BF9${get.translation(target)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B\u4E14${get.translation(player)}\u56DE\u590D1\u70B9\u4F53\u529B`
      ).set("filterTarget", function(card, player2, target2) {
        const source2 = get.event().sourcex;
        if (target2 !== source2 && !ui.selected.targets.includes(source2)) {
          return false;
        }
        return lib.filter.filterTarget.apply(this, arguments);
      }).set("sourcex", target).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        await source.loseHp();
        await player.recover();
      }
    }
  },
  zombieshibao: {
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => get.info("zombieshibao").filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return get.is.playerNames(target, "zombie_zombie") && target.getHp() > 0;
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (target.getHp() > 0) {
        const targets = game.filterPlayer((current) => [current.getPrevious(), current.getNext()].includes(target));
        await target.loseHp(target.getHp());
        if (targets.length > 0) {
          player.line(targets);
          for (const i of targets) {
            await i.damage();
          }
        }
      }
    },
    ai: {
      order: 7,
      result: {
        player(player, target) {
          return game.countPlayer((current) => {
            if (![current.getPrevious(), current.getNext()].includes(target)) {
              return 0;
            }
            return get.damageEffect(current, player, player);
          }) + get.effect(target, { name: "losehp" }, player, player) * target.getHp();
        }
      }
    }
  },
  zombiechuce: {
    enable: "chooseToUse",
    filter(event, player) {
      return get.inpileVCardList((info) => ["basic", "trick", "delay"].includes(info[0])).some(
        (info) => player.hasCard((cardx) => {
          if (get.type2(cardx) !== "trick") {
            return false;
          }
          const card = get.autoViewAs({ name: info[2], nature: info[3], storage: { zombiechuce: true }, cards: [cardx] }, [cardx]);
          return event.filterCard(card, player, event);
        }, "hes")
      );
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => ["basic", "trick", "delay"].includes(info[0]));
        return ui.create.dialog("\u51FA\u7B56", [list, "vcard"]);
      },
      filter(button, player) {
        const event = get.event().getParent();
        return player.hasCard((cardx) => {
          if (get.type2(cardx) !== "trick") {
            return false;
          }
          const card = get.autoViewAs({ name: button.link[2], nature: button.link[3], storage: { zombiechuce: true }, cards: [cardx] }, [cardx]);
          return event.filterCard(card, player, event);
        }, "hes");
      },
      check(button) {
        if (get.event().getParent().type !== "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] }, false);
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u5F53\u4F5C${get.translation(links[0][3]) || ""}\u3010${get.translation(links[0][2])}\u3011\u4F7F\u7528`;
      },
      backup(links, player) {
        return {
          filterCard(card, player2) {
            return get.type2(card) === "trick";
          },
          popname: true,
          check(card) {
            return 6 - get.value(card);
          },
          position: "hes",
          async precontent(event, trigger, player2) {
            event.getParent().addCount = false;
          },
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: {
              zombiechuce: true
            }
          }
        };
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name) || !["basic", "trick", "delay"].includes(get.type(name))) {
        return false;
      }
      return player.hasCard((card) => {
        if (_status.connectMode && get.position(card) === "h") {
          return true;
        }
        return get.type2(card) === "trick";
      }, "hes");
    },
    locked: false,
    mod: {
      cardUsable(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.zombiechuce) {
          return Infinity;
        }
      },
      targetInRange(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.zombiechuce) {
          return true;
        }
      }
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        if (!player.countCards("hes")) {
          return false;
        }
      },
      order(item, player) {
        if (player && _status.event.type === "phase" && player.hasValueTarget({ name: "sha" }, true, true)) {
          let max = 0;
          let names = get.inpileVCardList((info) => {
            const name = info[2];
            if (name !== "sha" && name !== "jiu") {
              return false;
            }
            return get.type(name) === "basic";
          });
          names = names.map((namex) => ({ name: namex[2], nature: namex[3] }));
          names.forEach((card) => {
            if (player.getUseValue(card) > 0) {
              let temp = get.order(card);
              if (card.name === "jiu") {
                const cards = player.getCards("hs", (cardx) => get.value(cardx) < 8);
                cards.sort((a, b) => get.value(a) - get.value(b));
                if (!cards.some((cardx) => get.name(cardx) === "sha" && !cards.slice(0, 2).includes(cardx))) {
                  temp = 0;
                }
              }
              if (temp > max) {
                max = temp;
              }
            }
          });
          if (max > 0) {
            max += 15;
          }
          return max;
        }
        return 0.5;
      },
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    group: "zombiechuce_kanpo",
    subSkill: {
      backup: {},
      kanpo: {
        trigger: { global: "useCard" },
        filter(event, player) {
          return get.type2(event.card) === "trick" && event.player !== player;
        },
        usable: 1,
        check: (event, player) => get.info("sbkanpo").subSkill.kanpo.check(event, player),
        prompt2: (event) => `\u6478\u4E09\u5F20\u724C\uFF0C\u4EE4${get.translation(event.card)}\u65E0\u6548\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u6B64\u724C`,
        logTarget: "player",
        async content(event, trigger, player) {
          await player.draw(3);
          trigger.targets.length = 0;
          trigger.all_excluded = true;
          game.log(trigger.card, "\u88AB\u65E0\u6548\u4E86");
          const card = new lib.element.VCard({ name: trigger.card.name, nature: trigger.card.nature, isCard: true });
          if (get.type(card) !== "delay" && player.hasUseTarget(card)) {
            await player.chooseUseTarget(card, null, false);
          }
        }
      }
    }
  },
  zombielongmu: {
    trigger: { global: ["die", "recoverBefore"] },
    filter(event, player) {
      const target = event.player;
      if (event.name === "recover") {
        return _status.currentPhase === player && target !== player;
      }
      if (get.is.playerNames(target, "zombie_zombie")) {
        return false;
      }
      if (event.reserveOut || player.maxHp <= 0) {
        return false;
      }
      return player.hasAllHistory("useSkill", (evt) => {
        if (evt.type !== "player") {
          return false;
        }
        if (!Array.isArray(evt.targets) || !evt.targets.includes(target)) {
          return false;
        }
        const skill = evt.skill;
        let info = get.info(skill);
        if (!info || info.charlotte) {
          return false;
        }
        if (skill === get.sourceSkillFor(skill)) {
          return true;
        }
        info = get.info(get.sourceSkillFor(skill));
        return info && !info.charlotte;
      });
    },
    forceDie: true,
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      trigger.cancel();
      if (trigger.name === "die") {
        const names = get.nameList(target).filter((i) => i !== "zombie_zombie");
        const result = names.length > 1 ? await player.chooseControl(names).set("ai", () => {
          const { controls } = get.event();
          return controls.slice().sort((a, b) => get.rank(b, true) - get.rank(a, true))[0];
        }).set("prompt", "\u8BF7\u9009\u62E9\u66FF\u6362\u7684\u6B66\u5C06\u724C").forResult() : { control: names[0] };
        if (result.control) {
          game.broadcastAll((player2) => player2.revive(2), target);
          let doubleDraw = false;
          const num = (get.character("zombie_zombie").maxHp || get.character("zombie_zombie").hp) - (get.character(result.control).maxHp || get.character(result.control).hp);
          if (num !== 0) {
            if (typeof target.singleHp === "boolean") {
              if (num % 2 !== 0) {
                if (target.singleHp) {
                  target.maxHp += (num + 1) / 2;
                  target.singleHp = false;
                } else {
                  target.maxHp += (num - 1) / 2;
                  target.singleHp = true;
                  doubleDraw = true;
                }
              } else {
                target.maxHp += num / 2;
              }
            } else {
              target.maxHp += num;
            }
            target.update();
          }
          event.skills = get.character(result.control).skills || [];
          await target.reinitCharacter(result.control, "zombie_zombie");
          if (doubleDraw) {
            await target.doubleDraw();
          }
        }
      }
    },
    group: "zombielongmu_weimu",
    global: "zombielongmu_global",
    subSkill: {
      weimu: {
        trigger: { target: "useCardToTarget", player: "addJudgeBefore" },
        filter(event, player) {
          return event.name === "addJudge" || get.type2(event.card) === "trick";
        },
        forced: true,
        priority: 15,
        async content(event, trigger, player) {
          if (trigger.name === "addJudge") {
            trigger.cancel();
            game.log(trigger.card, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
            const owner = get.owner(trigger.card);
            if (owner == null ? void 0 : owner.getCards("hejxs").includes(trigger.card)) {
              owner.lose(trigger.card, ui.discardPile);
            } else {
              game.cardsDiscard(trigger.card);
            }
          } else {
            trigger.getParent().targets.remove(player);
            game.log(trigger.card, "\u5BF9", player, "\u65E0\u6548");
          }
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (get.type2(card) === "trick") {
                return "zeroplayertarget";
              }
            }
          }
        }
      },
      global: {
        ai: {
          effect: {
            target(card, player, target2) {
              const target = _status.currentPhase;
              if ((target == null ? void 0 : target.hasSkill("zombielongmu")) && target !== player && get.tag(card, "recover")) {
                return "zeroplayertarget";
              }
            }
          }
        }
      }
    }
  },
  zombieshibian: {
    trigger: { player: "changeCharacterAfter" },
    filter(event, player) {
      return event.getParent().name === "zombielongmu" || event.getParent().name === "zombieganran";
    },
    forced: true,
    async content(event, trigger, target) {
      const parent = trigger.getParent();
      let player = parent.player;
      const skills2 = parent.skills;
      player = player["zombieshibian"] || player;
      if (skills2.length) {
        await target.addSkills(skills2);
      }
      game.broadcastAll(
        (player2, target2) => {
          var _a;
          target2["zombieshibian"] = player2;
          const identity = target2.identity = ((identity2) => {
            switch (identity2) {
              case "zhu":
              case "mingzhong":
                return "zhong";
              case "zhu_false":
                return "zhong_false";
              case "bZhu":
                return "bZhong";
              case "rZhu":
                return "rZhong";
              default:
                return identity2;
            }
          })(player2.identity);
          if (!lib.translate[identity]) {
            lib.translate[identity] = "\u5C38";
          }
          const goon = player2 !== game.me && target2 !== game.me && player2.node.identity.classList.contains("guessing") && !player2.identityShown;
          if (goon) {
            if (target2.identityShown) {
              delete target2.identityShown;
            }
            if (!target2.node.identity.classList.contains("guessing")) {
              target2.node.identity.classList.add("guessing");
            }
          }
          target2.setIdentity(goon ? "cai" : void 0);
          if (target2.node.dieidentity) {
            target2.node.dieidentity.innerHTML = get.translation(target2.identity + 2);
          }
          if (typeof ((_a = player2.ai) == null ? void 0 : _a.shown) === "number" && target2.ai) {
            target2.ai.shown = player2.ai.shown;
          }
          if (typeof player2.side === "boolean") {
            target2.side = player2.side;
            target2.node.identity.firstChild.innerHTML = player2.node.identity.firstChild.innerHTML;
            target2.node.identity.dataset.color = player2.node.identity.dataset.color;
          }
          if (_status._zombieshibian) {
            return;
          }
          _status.zombieshibian = true;
          if (typeof game.checkResult === "function") {
            const origin_checkResult = game.checkResult;
            game.checkResult = function() {
              const player3 = game.me._trueMe || game.me;
              if (game.players.filter((i) => i !== player3).every((i) => i["zombieshibian"] === (player3["zombieshibian"] || player3))) {
                game.over(true);
              }
              return origin_checkResult.apply(this, arguments);
            };
          }
          if (typeof game.checkOnlineResult === "function") {
            const origin_checkOnlineResult = game.checkOnlineResult;
            game.checkOnlineResult = function(player3) {
              if (game.players.filter((i) => i !== player3).every((i) => i["zombieshibian"] === (player3["zombieshibian"] || player3))) {
                return true;
              }
              return origin_checkOnlineResult.apply(this, arguments);
            };
          }
          if (typeof lib.element.player.getFriends === "function") {
            const origin_getFriends = lib.element.player.getFriends;
            const getFriends = function(func, includeDie) {
              const player3 = this;
              return [...origin_getFriends.apply(this, arguments), ...game[includeDie ? "filterPlayer2" : "filterPlayer"]((target3) => (target3["zombieshibian"] || target3) === (player3["zombieshibian"] || player3))].filter((i) => i !== player3 || func === true).unique().sortBySeat(player3);
            };
            lib.element.player.getFriends = getFriends;
            [...game.players, ...game.dead].forEach((i) => i.getFriends = getFriends);
          }
          if (typeof lib.element.player.isFriendOf === "function") {
            const origin_isFriendOf = lib.element.player.isFriendOf;
            const isFriendOf = function(player3) {
              if ((this["zombieshibian"] || this) === (player3["zombieshibian"] || player3)) {
                return true;
              }
              return origin_isFriendOf.apply(this, arguments);
            };
            lib.element.player.isFriendOf = isFriendOf;
            [...game.players, ...game.dead].forEach((i) => i.isFriendOf = isFriendOf);
          }
          if (typeof lib.element.player.getEnemies === "function") {
            const origin_getEnemies = lib.element.player.getEnemies;
            const getEnemies = function(func, includeDie) {
              if (this["zombieshibian"]) {
                return this["zombieshibian"].getEnemies(func, includeDie);
              }
              const player3 = this;
              return [...origin_getEnemies.apply(this, arguments), ...game[includeDie ? "filterPlayer2" : "filterPlayer"]((target3) => origin_getEnemies.apply(this, arguments).includes(target3["zombieshibian"] || target3))].filter((i) => player3 !== (i["zombieshibian"] || i)).unique().sortBySeat(player3);
            };
            lib.element.player.getEnemies = getEnemies;
            [...game.players, ...game.dead].forEach((i) => i.getEnemies = getEnemies);
          }
        },
        player,
        target
      );
      target.ai.modAttitudeFrom = (from, to) => {
        if (to === from["zombieshibian"]) {
          return 114514;
        }
        return get.attitude(from["zombieshibian"] || from, to["zombieshibian"] || to);
      };
      target.ai.modAttitudeTo = (from, to, att) => {
        if (from === to["zombieshibian"]) {
          return 7;
        }
        return get.attitude(from["zombieshibian"] || from, to["zombieshibian"] || to);
      };
    },
    mark: true,
    intro: {
      content(_storage, player) {
        return `made in ${(player == null ? void 0 : player["zombieshibian"]) ? get.translation(player["zombieshibian"]) : "\u4E1C\u6C49"}`;
      }
    }
  },
  zombieganran: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.dead.some((target) => {
        if (target["zombieshibian"] || get.is.playerNames(target, "zombie_zombie")) {
          return false;
        }
        return game.getGlobalHistory("everything", (evt) => evt.name === "die" && evt.player === target && evt.source === player).length > 0;
      });
    },
    forced: true,
    logTarget(event, player) {
      return game.dead.filter((target) => {
        if (target["zombieshibian"] || get.is.playerNames(target, "zombie_zombie")) {
          return false;
        }
        return game.getGlobalHistory("everything", (evt) => evt.name === "die" && evt.player === target && evt.source === player).length > 0;
      }).sortBySeat();
    },
    async content(event, trigger, player) {
      for (const target of event.targets) {
        const names = get.nameList(target).filter((i) => i !== "zombie_zombie");
        const result = names.length > 1 ? await player.chooseControl(names).set("ai", () => {
          const { controls } = get.event();
          return controls.slice().sort((a, b) => get.rank(b, true) - get.rank(a, true));
        }).set("prompt", "\u8BF7\u9009\u62E9\u66FF\u6362\u7684\u6B66\u5C06\u724C").forResult() : { control: names[0] };
        if (result.control) {
          game.broadcastAll((player2) => player2.revive(2), target);
          let doubleDraw = false;
          const num = (get.character("zombie_zombie").maxHp || get.character("zombie_zombie").hp) - (get.character(result.control).maxHp || get.character(result.control).hp);
          if (num !== 0) {
            if (typeof target.singleHp === "boolean") {
              if (num % 2 !== 0) {
                if (target.singleHp) {
                  target.maxHp += (num + 1) / 2;
                  target.singleHp = false;
                } else {
                  target.maxHp += (num - 1) / 2;
                  target.singleHp = true;
                  doubleDraw = true;
                }
              } else {
                target.maxHp += num / 2;
              }
            } else {
              target.maxHp += num;
            }
            target.update();
          }
          event.skills = get.character(result.control).skills || [];
          await target.reinitCharacter(result.control, "zombie_zombie");
          if (doubleDraw) {
            await target.doubleDraw();
          }
        }
        if (player.isDamaged()) {
          const num = player.getDamagedHp();
          await player.recover(num);
          await player.draw(num);
        }
      }
    }
  }
};
var offline_changan_default = skills;
export {
  offline_changan_default as default
};
