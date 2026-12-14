import { lib, game, ui, get, ai, _status } from "noname";
var wushuang_default = {
  //神将进攻国战
  //神赵云
  gz_juejing: {
    audio: "juejing",
    mod: {
      maxHandcard(player2, num) {
        return 2 + num;
      },
      aiOrder(player2, card, num) {
        if (num <= 0 || !player2.isPhaseUsing() || !get.tag(card, "recover")) {
          return num;
        }
        if (player2.needsToDiscard() > 1) {
          return num;
        }
        return 0;
      }
    },
    trigger: { player: "dying" },
    forced: true,
    async content(event, trigger2, player2) {
      await player2.draw();
    },
    ai: {
      effect: {
        target(card, player2, target) {
          if (target.getHp() > 1) {
            return;
          }
          if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
            return [1, 0.5];
          }
        }
      }
    }
  },
  gz_longhun: {
    audio: "longhun",
    mod: {
      aiOrder(player2, card, num) {
        if (num <= 0 || !player2.isPhaseUsing() || player2.needsToDiscard() < 2) {
          return num;
        }
        let suit = get.suit(card, player2);
        if (suit === "heart") {
          return num - 3.6;
        }
      },
      aiValue(player2, card, num) {
        if (num <= 0) {
          return num;
        }
        let suit = get.suit(card, player2);
        if (suit === "heart") {
          return num + 3.6;
        }
        if (suit === "club") {
          return num + 1;
        }
        if (suit === "spade") {
          return num + 1.8;
        }
      },
      aiUseful(player2, card, num) {
        if (num <= 0) {
          return num;
        }
        let suit = get.suit(card, player2);
        if (suit === "heart") {
          return num + 3;
        }
        if (suit === "club") {
          return num + 1;
        }
        if (suit === "spade") {
          return num + 1;
        }
      }
    },
    locked: false,
    enable: ["chooseToUse", "chooseToRespond"],
    prompt: "\u5C06\u2666\u724C\u5F53\u505A\u6740\uFF0C\u2665\u724C\u5F53\u505A\u6843\uFF0C\u2663\u724C\u5F53\u505A\u95EA\uFF0C\u2660\u724C\u5F53\u505A\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528\u6216\u6253\u51FA",
    viewAs(cards, player2) {
      if (cards.length) {
        let name = false, nature = null;
        switch (get.suit(cards[0], player2)) {
          case "club":
            name = "shan";
            break;
          case "diamond":
            name = "sha";
            nature = "fire";
            break;
          case "spade":
            name = "wuxie";
            break;
          case "heart":
            name = "tao";
            break;
        }
        if (name) {
          return { name, nature };
        }
      }
      return null;
    },
    async precontent(event, trigger2, player2) {
      player2.addTempSkill("gz_longhun_used");
      player2.markAuto("gz_longhun_used", get.suit(event.result.card, player2));
    },
    logAudio(event, player2) {
      return "longhun" + (4 - lib.suit.indexOf(get.suit(event.cards[0], player2))) + ".mp3";
    },
    check(card) {
      let player2 = _status.event.player;
      if (_status.event.type == "phase") {
        let max = 0;
        let name2;
        let list = ["sha", "tao"];
        let map = { sha: "diamond", tao: "heart" };
        for (let i = 0; i < list.length; i++) {
          let name = list[i];
          if (player2.countCards("hes", function(card2) {
            return (name != "sha" || get.value(card2) < 5) && get.suit(card2, player2) == map[name];
          }) > 0 && player2.getUseValue({ name, nature: name == "sha" ? "fire" : null }) > 0) {
            let temp = get.order({ name, nature: name == "sha" ? "fire" : null });
            if (temp > max) {
              max = temp;
              name2 = map[name];
            }
          }
        }
        if (name2 == get.suit(card, player2)) {
          return name2 == "diamond" ? 5 - get.value(card) : 20 - get.value(card);
        }
        return 0;
      }
      return 1;
    },
    selectCard: 1,
    position: "hes",
    filterCard(card, player2, event) {
      event = event || _status.event;
      let filter = event._backup.filterCard;
      let name = get.suit(card, player2);
      if (player2.getStorage("gz_longhun_used").includes(name)) {
        return false;
      }
      if (name == "club" && filter(get.autoViewAs({ name: "shan" }, "unsure"), player2, event)) {
        return true;
      }
      if (name == "diamond" && filter(get.autoViewAs({ name: "sha", nature: "fire" }, "unsure"), player2, event)) {
        return true;
      }
      if (name == "spade" && filter(get.autoViewAs({ name: "wuxie" }, "unsure"), player2, event)) {
        return true;
      }
      if (name == "heart" && filter(get.autoViewAs({ name: "tao" }, "unsure"), player2, event)) {
        return true;
      }
      return false;
    },
    filter(event, player2) {
      let filter = event.filterCard;
      if (filter(get.autoViewAs({ name: "sha", nature: "fire" }, "unsure"), player2, event) && player2.countCards("hes", { suit: "diamond" })) {
        if (!player2.getStorage("gz_longhun_used").includes("diamond")) {
          return true;
        }
      }
      if (filter(get.autoViewAs({ name: "shan" }, "unsure"), player2, event) && player2.countCards("hes", { suit: "club" })) {
        if (!player2.getStorage("gz_longhun_used").includes("club")) {
          return true;
        }
      }
      if (filter(get.autoViewAs({ name: "tao" }, "unsure"), player2, event) && player2.countCards("hes", { suit: "heart" })) {
        if (!player2.getStorage("gz_longhun_used").includes("heart")) {
          return true;
        }
      }
      if (filter(get.autoViewAs({ name: "wuxie" }, "unsure"), player2, event) && player2.countCards("hes", { suit: "spade" })) {
        if (!player2.getStorage("gz_longhun_used").includes("spade")) {
          return true;
        }
      }
      return false;
    },
    ai: {
      respondSha: true,
      respondShan: true,
      save: true,
      skillTagFilter(player2, tag) {
        let name;
        switch (tag) {
          case "respondSha":
            name = "sha";
            break;
          case "respondShan":
            name = "shan";
            break;
          case "save":
            name = "tao";
            break;
        }
        if (!get.info("gz_longhun").hiddenCard(player2, name)) {
          return false;
        }
      },
      order(item, player2) {
        if (player2 && _status.event.type == "phase") {
          let max = 0;
          let list = ["sha", "tao"];
          let map = { sha: "diamond", tao: "heart" };
          for (let i = 0; i < list.length; i++) {
            let name = list[i];
            if (player2.countCards("hes", function(card) {
              return (name != "sha" || get.value(card) < 5) && get.suit(card, player2) == map[name];
            }) > 0 && player2.getUseValue({
              name,
              nature: name == "sha" ? "fire" : null
            }) > 0) {
              let temp = get.order({
                name,
                nature: name == "sha" ? "fire" : null
              });
              if (temp > max) {
                max = temp;
              }
            }
          }
          max /= 1.1;
          return max;
        }
        return 2;
      }
    },
    hiddenCard(player2, name) {
      const map = {
        wuxie: "spade",
        tao: "heart",
        shan: "club",
        sha: "diamond"
      };
      if (player2.getStorage("gz_longhun_used").includes(map[name])) {
        return false;
      }
      if (name == "wuxie" && _status.connectMode && player2.countCards("hs") > 0) {
        return true;
      }
      return player2.countCards("hes", { suit: map[name] });
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //神关羽
  gz_wushen: {
    audio: "wushen",
    mod: {
      cardname(card, player2, name) {
        if (get.suit(card) == "heart" && lib.card[card.name].type != "basic") {
          return "sha";
        }
      },
      cardnature(card, player2) {
        if (get.suit(card) == "heart" && lib.card[card.name].type != "basic") {
          return false;
        }
      },
      targetInRange(card) {
        if (card.name === "sha") {
          const suit = get.suit(card);
          if (suit === "heart" || suit === "unsure") {
            return true;
          }
        }
      },
      cardUsable(card) {
        if (card.name === "sha") {
          const suit = get.suit(card);
          if (suit === "heart" || suit === "unsure") {
            return Infinity;
          }
        }
      }
    },
    trigger: {
      player: "useCard"
    },
    forced: true,
    filter(event, player2) {
      return event.card.name == "sha" && get.suit(event.card) == "heart";
    },
    content() {
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        if (player.stat[player.stat.length - 1].card.sha > 0) {
          player.stat[player.stat.length - 1].card.sha--;
        }
      }
    },
    ai: {
      effect: {
        target(card, player2, target, current) {
          if (get.tag(card, "respondSha") && current < 0) {
            return 0.6;
          }
        }
      }
    }
  },
  gz_wuhun: {
    audio: "wuhun2",
    trigger: {
      player: ["useCard", "respond"]
    },
    filter(event, player2) {
      return lib.suit.includes(get.suit(event.card));
    },
    frequent: true,
    async content(event, trigger2, player2) {
      const targets = game.filterPlayer((current) => current != player2), suit = get.suit(trigger2.card);
      for (const target of targets) {
        target.addTempSkill("gz_wuhun_ban");
        target.markAuto("gz_wuhun_ban", [suit]);
      }
    },
    subSkill: {
      ban: {
        onremove: true,
        charlotte: true,
        mod: {
          cardEnabled(card, player2) {
            if (player2.getStorage("gz_wuhun_ban").includes(get.suit(card))) {
              return false;
            }
          },
          cardRespondable(card, player2) {
            if (player2.getStorage("gz_wuhun_ban").includes(get.suit(card))) {
              return false;
            }
          },
          cardSavable(card, player2) {
            if (player2.getStorage("gz_wuhun_ban").includes(get.suit(card))) {
              return false;
            }
          }
        },
        mark: true,
        marktext: "\u7EDD",
        intro: {
          content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA$\u7684\u724C"
        }
      }
    }
  },
  //神吕蒙
  gz_shelie: {
    audio: "shelie",
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player2) {
      return !event.numFixed;
    },
    async content(event, trigger2, player2) {
      var _a;
      trigger2.changeToZero();
      const cards = get.cards(5);
      await game.cardsGotoOrdering(cards);
      const videoId = lib.status.videoId++;
      game.broadcastAll(
        function(player3, id, cards2) {
          let str;
          if (player3 == game.me && !_status.auto) {
            str = "\u6D89\u730E\uFF1A\u83B7\u53D6\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u724C";
          } else {
            str = "\u6D89\u730E";
          }
          const dialog = ui.create.dialog(str, cards2);
          dialog.videoId = id;
        },
        player2,
        videoId,
        cards
      );
      let time = get.utc();
      game.addVideo("showCards", player2, ["\u6D89\u730E", get.cardsInfo(cards)]);
      game.addVideo("delay", null, 2);
      const list = [];
      for (const card of cards) {
        list.add(get.suit(card, false));
      }
      const next = player2.chooseButton(list.length, true);
      next.set("dialog", event.videoId);
      next.set("filterButton", function(button) {
        for (let i = 0; i < ui.selected.buttons.length; i++) {
          if (get.suit(ui.selected.buttons[i].link) == get.suit(button.link)) {
            return false;
          }
        }
        return true;
      });
      next.set("ai", function(button) {
        return get.value(button.link, _status.event.player);
      });
      const result = await next.forResult();
      if (!result.bool || !((_a = result.links) == null ? void 0 : _a.length)) {
        return;
      }
      time = 1e3 - (get.utc() - time);
      if (time > 0) {
        await game.delay(0, time);
      }
      game.broadcastAll("closeDialog", videoId);
      await player2.gain(result.links, "log", "gain2");
    },
    ai: {
      threaten: 1.2
    }
  },
  gz_gongxin: {
    audio: "gongxin",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player2, target) {
      return target != player2 && target.countCards("h");
    },
    async content(event, trigger2, player2) {
      const target = event.target, cards = target.getCards("h"), next = player2.chooseToMove_new("\u653B\u5FC3");
      next.set("list", [
        [get.translation(target) + "\u7684\u624B\u724C", cards],
        [["\u5F03\u7F6E"], ["\u7F6E\u4E8E\u724C\u5806\u9876"]]
      ]);
      next.set("filterOk", (moved) => {
        return moved[1].slice().concat(moved[2]).filter((card) => get.suit(card) == "heart").length == 1;
      });
      next.set("filterMove", (from, to, moved) => {
        if (moved[0].includes(from.link) && moved[1].length + moved[2].length >= 1 && [1, 2].includes(to)) {
          return false;
        }
        return get.suit(from) == "heart";
      });
      next.set("processAI", (list) => {
        let card = list[0][1].slice().filter((card2) => {
          return get.suit(card2) == "heart";
        }).sort((a, b) => {
          return get.value(b) - get.value(a);
        })[0];
        if (!card) {
          return false;
        }
        return [list[0][1].slice().remove(card), [card], []];
      });
      const result = await next.forResult();
      if (result.bool) {
        if (result.moved[1].length) {
          await target.discard(result.moved[1]);
        } else {
          await player2.showCards(result.moved[2], get.translation(player2) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u653B\u5FC3\u3011");
          await target.lose(result.moved[2], ui.cardPile, "visible", "insert");
        }
      }
    },
    ai: {
      threaten: 1.5,
      result: {
        target(player2, target) {
          return -target.countCards("h");
        }
      },
      order: 10,
      expose: 0.4
    }
  },
  //神吕布
  gz_wuqian: {
    audio: "ol_wuqian",
    locked: true,
    ai: {
      directHit_ai: true,
      unequip: true,
      unequip_ai: true,
      skillTagFilter(player2, tag, arg) {
        var _a;
        if (!((_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.name) || !["sha", "juedou"].includes(arg.card.name)) {
          return false;
        }
        const history = player2.getHistory("useCard", (evt) => {
          var _a2;
          return ["sha", "juedou"].includes((_a2 = evt.card) == null ? void 0 : _a2.name);
        });
        if (tag == "unequip_ai") {
          return !history.length;
        } else {
          if (tag.startsWith("directHit")) {
            const name = arg.card.name == "juedou" ? "sha" : "shan";
            if (Math.floor(arg.target.countCards("h", name) / 2) > player2.countCards("h", name)) {
              return false;
            }
          }
          if (history.length && history[0].card == arg.card) {
            return true;
          }
          return false;
        }
      }
    },
    group: ["gz_wuqian_add", "gz_wuqian_wushuang"],
    derivation: "gz_wushuang",
    subSkill: {
      add: {
        audio: "gz_wuqian",
        trigger: {
          player: "useCard1"
        },
        filter(event, player2) {
          if (event.card.name != "juedou" || !event.card.isCard) {
            return false;
          }
          const history = player2.getHistory("useCard", (evt) => {
            var _a;
            return ["sha", "juedou"].includes((_a = evt.card) == null ? void 0 : _a.name);
          });
          if (history.indexOf(event) != 0) {
            return false;
          }
          if (event.targets) {
            if (game.hasPlayer(function(current) {
              return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player2, current);
            })) {
              return true;
            }
          }
          return false;
        },
        async cost(event, trigger2, player2) {
          const num = game.countPlayer((current) => !trigger2.targets.includes(current) && lib.filter.targetEnabled2(trigger2.card, player2, current));
          event.result = await player2.chooseTarget("\u65E0\u53CC\uFF1A\u662F\u5426\u4E3A" + get.translation(trigger2.card) + "\u589E\u52A0" + (num > 1 ? "\u81F3\u591A\u4E24\u4E2A" : "\u4E00\u4E2A") + "\u76EE\u6807\uFF1F", [1, Math.min(2, num)], (card, player3, target) => {
            const trigger3 = get.event().getTrigger();
            const cardx = trigger3.card;
            return !trigger3.targets.includes(target) && lib.filter.targetEnabled2(cardx, player3, target);
          }).set("ai", (target) => {
            const player3 = get.event().player;
            const card = get.event().getTrigger().card;
            return get.effect(target, card, player3, player3);
          }).setHiddenSkill("gz_wuqian").forResult();
          if (event.result.bool && player2 != game.me && !player2.isOnline()) {
            await game.delayx();
          }
        },
        logTarget: "targets",
        async content(event, trigger2, player2) {
          const targets = event.targets.sortBySeat();
          trigger2.targets.addArray(targets);
        }
      },
      wushuang: {
        audio: "gz_wuqian",
        trigger: {
          player: "useCardToPlayered",
          target: "useCardToTargeted"
        },
        forced: true,
        logTarget(trigger2, player2) {
          return player2 == trigger2.player ? trigger2.target : trigger2.player;
        },
        filter(event, player2, name) {
          if (name == "useCardToTargeted" && event.card.name == "sha") {
            return false;
          }
          const history = player2.getHistory("useCard", (evt) => {
            var _a;
            return ["sha", "juedou"].includes((_a = evt.card) == null ? void 0 : _a.name);
          });
          return history.indexOf(event.getParent()) == 0;
        },
        async content(event, trigger2, player2) {
          const id = (player2 == trigger2.player ? trigger2.target : trigger2.player)["playerid"];
          const idt = trigger2.target.playerid;
          const map = trigger2.getParent().customArgs;
          if (!map[idt]) {
            map[idt] = {};
          }
          if (trigger2.card.name == "sha") {
            if (typeof map[id].shanRequired != "number") {
              map[id].shanRequired = 1;
            }
            map[id].shanRequired++;
          } else {
            if (!map[idt].shaReq) {
              map[idt].shaReq = {};
            }
            if (!map[idt].shaReq[id]) {
              map[idt].shaReq[id] = 1;
            }
            map[idt].shaReq[id]++;
          }
        }
      }
    }
  },
  gz_shenfen: {
    audio: "ol_shenfen",
    enable: "phaseUse",
    skillAnimation: true,
    animationColor: "metal",
    filter(event, player2) {
      return player2.checkMainSkill("gz_shenfen", false) || player2.checkViceSkill("gz_shenfen", false);
    },
    limited: true,
    manualConfirm: true,
    filterTarget: lib.filter.notMe,
    selectTarget: -1,
    multiline: true,
    multitarget: true,
    async content(event, trigger2, player2) {
      player2.awakenSkill(event.name);
      const targets = event.targets.sortBySeat();
      const damage = (target) => target.damage(), equip = (target) => {
        if (target.countDiscardableCards(target, "e")) {
          target.chooseToDiscard("e", true, target.countDiscardableCards(target, "e"));
        }
      }, discard = (target) => {
        if (target.countDiscardableCards(target, "h")) {
          target.chooseToDiscard("h", true, 4);
        }
      };
      await game.doAsyncInOrder(targets, damage);
      await game.doAsyncInOrder(targets, equip);
      await game.doAsyncInOrder(targets, discard);
      if (player2.checkMainSkill(event.name, false)) {
        await player2.removeCharacter(0);
      } else {
        await player2.removeCharacter(1);
      }
    },
    ai: {
      order: 10,
      result: {
        player(player2) {
          let num = -10;
          game.countPlayer((current) => {
            if (current != player2) {
              num += get.damageEffect(current, player2, player2);
            }
          });
          return num;
        }
      }
    }
  },
  //神曹操
  gz_guixin: {
    audio: "guixin",
    trigger: {
      player: "damageEnd"
    },
    filter(event, player2) {
      return game.hasPlayer((current) => current != player2 && current.countGainableCards(player2, "hej"));
    },
    logTarget(event, player2) {
      return game.filterPlayer((current) => current != player2).sortBySeat(_status.currentPhase);
    },
    async content(event, trigger2, player2) {
      await player2.gainMultiple(event.targets, "hej");
      player2.tempBanSkill(event.name, { player: "phaseBegin" });
    }
  },
  gz_feiying: {
    mod: {
      globalTo(from, to, distance) {
        return distance + 1;
      }
    }
  },
  //神周瑜
  gz_qinyin: {
    audio: "qinyin",
    trigger: { player: "phaseDiscardEnd" },
    logAudio(event) {
      const num = event.cost_data;
      if (typeof num == "number") {
        return `qinyin${num + 1}.mp3`;
      }
      return 2;
    },
    filter(event, player2) {
      const cards = [];
      player2.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == event) {
          cards.addArray(evt.cards2);
        }
      });
      return cards.length > 1;
    },
    async cost(event, trigger2, player2) {
      let recover = 0, lose = 0, players = game.filterPlayer();
      for (let i = 0; i < players.length; i++) {
        if (players[i].hp < players[i].maxHp) {
          if (get.attitude(player2, players[i]) > 0) {
            if (players[i].hp < 2) {
              lose--;
              recover += 0.5;
            }
            lose--;
            recover++;
          } else if (get.attitude(player2, players[i]) < 0) {
            if (players[i].hp < 2) {
              lose++;
              recover -= 0.5;
            }
            lose++;
            recover--;
          }
        } else {
          if (get.attitude(player2, players[i]) > 0) {
            lose--;
          } else if (get.attitude(player2, players[i]) < 0) {
            lose++;
          }
        }
      }
      const result = await player2.chooseControl("\u5931\u53BB\u4F53\u529B", "\u56DE\u590D\u4F53\u529B", "cancel2").set("prompt", get.prompt2(event.skill)).set("ai", function() {
        const { lose: lose2, recover: recover2 } = get.event();
        if (lose2 > recover2 && lose2 > 0) {
          return 0;
        }
        if (lose2 < recover2 && recover2 > 0) {
          return 1;
        }
        return 2;
      }).set("lose", lose).set("recover", recover).forResult();
      if (result.control != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.index
        };
      }
    },
    async content(event, trigger2, player2) {
      const doThing = [(target) => target.loseHp(), (target) => target.recover()][event.cost_data], targets = game.filterPlayer();
      await game.doAsyncInOrder(targets, doThing);
    },
    ai: {
      expose: 0.1,
      threaten: 2
    }
  },
  gz_yeyan: {
    audio: "yeyan",
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    filterTarget: true,
    selectTarget: [1, 3],
    line: "fire",
    multiline: true,
    multitarget: true,
    forceDie: true,
    async content(event, trigger2, player2) {
      player2.awakenSkill(event.name);
      const damage = (target) => target.damage("fire");
      await game.doAsyncInOrder(event.targets.sortBySeat(), damage);
    },
    ai: {
      order: 1,
      result: {
        target(player2, target) {
          return get.damageEffect(target, player2, target);
        }
      }
    }
  },
  //神司马
  gz_jilve: {
    audio: "jilue",
    trigger: {
      global: "changeGroupInGuozhan",
      player: "showCharacterAfter"
    },
    filter(event, player2) {
      const skills = get.info("gz_jilve").getSkills(event, player2);
      return skills == null ? void 0 : skills.some((skill) => !player2.hasSkill(skill, null, false, false));
    },
    getSkills(event, player2) {
      var _a, _b;
      const skills = [];
      if (event.name == "showCharacter" && ((_a = event.toShow) == null ? void 0 : _a.some((name) => {
        return get.character(name, 3).includes("gz_jilve");
      }))) {
        skills.add("guicai");
      }
      const groups = ["ye", "wei", "shu", "wu", "qun"];
      if (!groups.includes(player2.identity)) {
        return skills;
      }
      if (event.name != "showCharacter") {
        const index2 = (_b = event.targets) == null ? void 0 : _b.indexOf(player2);
        if (index2 < 0 || event.fromGroups[index2] == "shen" || event.fromGroups[index2] == event.toGroup) {
          return skills;
        }
      } else {
        if (event.num != 2 && !player2.isUnseen(1 - event.num)) {
          return skills;
        }
      }
      const index = groups.indexOf(player2.identity);
      if (index == 0) {
        skills.addArray(get.info("gz_jilve").derivation.slice(1));
      } else {
        skills.add(get.info("gz_jilve").derivation[index]);
      }
      return skills;
    },
    async cost(event, trigger2, player2) {
      const skills = get.info(event.skill).getSkills(trigger2, player2);
      let prompt = `\u83B7\u5F97${skills.map((i) => `\u3010${get.translation(i)}\u3011`)}`;
      if (player2.identity == "ye" && skills.length > 1) {
        prompt = `\u51CF\u5C111\u4E2A\u9634\u9633\u9C7C\u5E76${prompt}`;
      }
      event.result = {
        bool: true,
        cost_data: skills
      };
    },
    async content(event, trigger2, player2) {
      const skills = event.cost_data;
      if (player2.identity == "ye" && skills.length > 1) {
        if (typeof player2.singleHp == "boolean") {
          if (player2.hasMark("yinyang_mark")) {
            player2.removeMark("yinyang_mark", 1);
          } else {
            player2.addMark("yinyang_mark", 1);
            player2.maxHp--;
          }
          player2.singleHp = !player2.singleHp;
        } else {
          player2.maxHp--;
        }
        player2.update();
      }
      await player2.addSkills(skills);
    },
    derivation: ["guicai", "gz_fangzhu", "fakejizhi", "gz_zhiheng", "wansha"]
  },
  gz_lianpo: {
    audio: "lianpo",
    trigger: {
      global: "phaseAfter"
    },
    frequent: true,
    filter(event, player2) {
      return player2.getStat("kill") > 0;
    },
    async content(event, trigger2, player2) {
      player2.insertPhase();
    }
  },
  //神陆逊
  gz_junlve: {
    audio: "nzry_junlve",
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    forced: true,
    getIndex(event) {
      return event.num;
    },
    intro: {
      content: "mark"
    },
    onremove: true,
    async content(event, trigger2, player2) {
      player2.addMark(event.name, 1);
    },
    ai: {
      combo: "gz_cuike"
    }
  },
  gz_cuike: {
    audio: "nzry_cuike",
    trigger: {
      player: "phaseUseBegin"
    },
    async cost(event, trigger2, player2) {
      const prompt = player2.countMark("gz_junlve") % 2 == 1 ? "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3" : "\u6A2A\u7F6E\u4E00\u540D\u89D2\u8272\u5E76\u5F03\u7F6E\u5176\u533A\u57DF\u91CC\u4E00\u5F20\u724C";
      event.result = await player2.chooseTarget(get.prompt(event.skill), prompt).set("ai", (target) => {
        const player3 = get.player(), bool = player3.countMark("gz_junlve") % 2 == 1;
        if (bool) {
          return get.damageEffect(target, player3, player3);
        }
        return get.effect(target, { name: "guohe" }, player3, player3);
      }).forResult();
    },
    async content(event, trigger2, player2) {
      const target = event.targets[0];
      if (player2.countMark("gz_junlve") % 2 == 1) {
        await target.damage();
      } else {
        await target.link(true);
        await player2.discardPlayerCard(target, 1, "hej", true);
      }
    }
  },
  gz_zhanhuo: {
    audio: "nzry_dinghuo",
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    enable: "phaseUse",
    filter(event, player2) {
      return player2.countMark("gz_junlve") > 0;
    },
    check(event, player2) {
      let num = game.countPlayer(function(current) {
        return get.attitude(player2, current) < 0 && current.isLinked();
      });
      return player2.countMark("gz_junlve") >= num && num == game.countPlayer(function(current) {
        return get.attitude(player2, current) < 0;
      });
    },
    filterTarget(card, player2, target) {
      return target.isLinked();
    },
    selectTarget() {
      return [1, _status.event.player.countMark("gz_junlve")];
    },
    multiline: true,
    multitarget: true,
    async content(event, trigger2, player2) {
      player2.awakenSkill(event.name);
      player2.clearMark("gz_junlve");
      const lose_list = [];
      for (const target of event.targets) {
        if (target.countDiscardableCards(player2, "e")) {
          lose_list.add([target, target.getDiscardableCards(player2, "e")]);
        }
      }
      if (lose_list == null ? void 0 : lose_list.length) {
        await game.loseAsync({
          lose_list,
          discarder: player2
        }).setContent("discardMultiple");
      }
      const result = await player2.chooseTarget("\u7EFD\u706B\uFF1A\u5BF9\u4E00\u540D\u76EE\u6807\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3", true, (card, player3, target) => {
        return get.event().targets.includes(target);
      }).set("targets", event.targets).set("ai", (target) => {
        const player3 = get.player();
        return get.damageEffect(target, player3, player3, "fire");
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        const target = result.targets[0];
        await target.damage("fire", "nocard");
      }
    },
    ai: {
      order: 1,
      fireAttack: true,
      combo: "gz_junlve",
      result: {
        target(player2, target) {
          if (target.hasSkillTag("nofire")) {
            return 0;
          }
          if (player2.hasUnknown()) {
            return 0;
          }
          return get.damageEffect(target, player2) - target.countCards("e");
        }
      }
    }
  },
  //神甘宁
  gz_poxi: {
    inherit: "gz_kuiji",
    audio: "drlt_poxi"
  },
  gz_gn_jieying: {
    audio: "drlt_jieying",
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "phaseBegin"]
    },
    filter(event, player2, name) {
      if (name == "phaseBefore" && game.phaseNumber != 0) {
        return false;
      }
      return !game.hasPlayer((current) => current.hasMark("gz_gn_jieying_mark"));
    },
    forced: true,
    locked: false,
    async content(event, trigger2, player2) {
      player2.addMark("gz_gn_jieying_mark", 1);
    },
    global: "gz_gn_jieying_mark",
    group: ["gz_gn_jieying_effect"],
    subSkill: {
      effect: {
        audio: "gz_gn_jieying",
        trigger: {
          global: ["phaseEnd", "phaseAfter"]
        },
        filter(event, player2, name) {
          var _a;
          if (name == "phaseAfter" === (player2 == event.player)) {
            return false;
          }
          return ((_a = event.player) == null ? void 0 : _a.isIn()) && event.player.hasMark("gz_gn_jieying_mark");
        },
        async cost(event, trigger2, player2) {
          if (event.triggername == "phaseEnd") {
            event.result = await player2.chooseTarget(get.prompt(event.skill), "\u5C06\u201C\u8425\u201D\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272", (card, player3, target) => {
              return target != player3 && !target.hasMark("gz_gn_jieying_mark");
            }).set("ai", (target) => {
              let th = target.countCards("h"), att = get.attitude(_status.event.player, target);
              for (let i in target.skills) {
                let info = get.info(i);
                if (!info) {
                  continue;
                }
                if (get.skillInfoTranslation(i, target).includes("\u3010\u6740\u3011")) {
                  return Math.abs(att);
                }
              }
              if (att > 0) {
                if (th > 3 && target.hp > 2) {
                  return 0.6 * th;
                }
              }
              if (att < 1) {
                if (target.countCards("j", { name: "lebu" })) {
                  return 1 + Math.min((1.5 + th) * 0.8, target.getHandcardLimit() * 0.7);
                }
                if (!th || target.getEquip("zhangba") || target.getEquip("guanshi")) {
                  return 0;
                }
                if (!target.inRange(player2) || player2.countCards("hs", { name: "shan" }) > 1) {
                  return Math.min((1 + th) * 0.3, target.getHandcardLimit() * 0.2);
                }
              }
              return 0;
            }).forResult();
          } else {
            event.result = {
              bool: true,
              targets: [trigger2.player]
            };
          }
        },
        async content(event, trigger2, player2) {
          const target = event.targets[0];
          if (event.triggername == "phaseEnd") {
            const num = player2.countMark("gz_gn_jieying_mark");
            player2.removeMark("gz_gn_jieying_mark", num, false);
            target.addMark("gz_gn_jieying_mark", num, false);
            game.log(player2, "\u5C06", "#g\u201C\u8425\u201D", "\u79FB\u52A8\u7ED9\u4E86", target);
          } else {
            const cards = target.getGainableCards(player2, "h");
            if (cards == null ? void 0 : cards.length) {
              await target.give(cards, player2);
            }
            const num = target.countMark("gz_gn_jieying_mark");
            target.removeMark("gz_gn_jieying_mark", num, false);
            player2.addMark("gz_gn_jieying_mark", num, false);
            game.log(player2, "\u6536\u56DE\u4E86", target, "\u7684", "#g\u201C\u8425\u201D");
          }
        }
      },
      mark: {
        marktext: "\u8425",
        intro: {
          name2: "\u8425",
          content: "mark"
        },
        trigger: {
          player: "phaseDrawBegin2"
        },
        filter(event, player2) {
          if (!game.hasPlayer((current) => current.hasSkill("gz_gn_jieying"))) {
            return false;
          }
          return !event.numFixed && player2.hasMark("gz_gn_jieying_mark");
        },
        forced: true,
        locked: false,
        async content(event, trigger2, player2) {
          const num = game.countPlayer((current) => {
            return current.hasSkill("gz_gn_jieying");
          });
          trigger2.num += num;
        },
        mod: {
          cardUsable(card, player2, num) {
            if (player2.hasMark("gz_gn_jieying_mark") && card.name == "sha") {
              return num + game.countPlayer(function(current) {
                return current.hasSkill("gz_gn_jieying");
              });
            }
          },
          maxHandcard(player2, num) {
            if (player2.hasMark("gz_gn_jieying_mark")) {
              return num + game.countPlayer(function(current) {
                return current.hasSkill("gz_gn_jieying");
              });
            }
          },
          aiOrder(player2, card, num) {
            if (player2.hasMark("gz_gn_jieying_mark") && game.hasPlayer((current) => {
              return current.hasSkill("gz_gn_jieying") && get.attitude(player2, current) <= 0;
            })) {
              return Math.max(num, 0) + 1;
            }
          }
        },
        ai: {
          nokeep: true,
          skillTagFilter(player2) {
            return player2.hasMark("gz_gn_jieying_mark") && game.hasPlayer((current) => {
              return current.hasSkill("gz_gn_jieying") && get.attitude(player2, current) <= 0;
            });
          }
        }
      }
    }
  },
  //神张辽
  gz_duorui: {
    audio: "drlt_duorui",
    trigger: {
      source: "damageSource"
    },
    filter(event, player2) {
      var _a;
      if (!player2.isPhaseUsing() || player2 == event.player) {
        return false;
      }
      return ((_a = event.player) == null ? void 0 : _a.isIn()) && event.player.countGainableCards(player2, "hej");
    },
    logTarget: "player",
    async content(event, trigger2, player2) {
      const pos = trigger2.player.getGainableCards(player2, "hej").map((card) => get.position(card)).toUniqued();
      if (!(pos == null ? void 0 : pos.length)) {
        return;
      }
      await player2.gainPlayerCard(trigger2.player, "hej", pos.length, true).set("filterButton", (button) => {
        var _a;
        return !((_a = ui.selected.buttons) == null ? void 0 : _a.some((but) => get.position(but.link) == get.position(button.link)));
      }).set("complexSelect", true);
      const num = player2.getHistory("gain", (evt) => {
        var _a;
        return ((_a = evt.getParent(2)) == null ? void 0 : _a.name) == event.name && evt.getParent(2).player == player2;
      }).reduce((sum, evt) => {
        var _a;
        return sum + ((_a = evt == null ? void 0 : evt.cards) == null ? void 0 : _a.length);
      }, 0);
      if (num <= 2) {
        return;
      }
      const targets = game.filterPlayer((current) => {
        if (!current.hasHistory("damage")) {
          return false;
        }
        return current.getSkills(null, false, false).filter((skill) => {
          let info = get.info(skill);
          if (!info || info.charlotte || get.skillInfoTranslation(skill, current).length == 0) {
            return false;
          }
          return !current.getStorage("gz_duorui_tieqi").includes(skill);
        }).length > 0;
      });
      if (!(targets == null ? void 0 : targets.length)) {
        return;
      }
      const result = await player2.chooseTarget("\u593A\u9510\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u672C\u56DE\u5408\u53D7\u8FC7\u4F24\u7684\u89D2\u8272\u5931\u6548\u4E00\u4E2A\u6280\u80FD\uFF1F", (card, player3, target2) => {
        return get.event().selectTarget.includes(target2);
      }).set("selectTarget", targets).set("ai", (target2) => {
        const player3 = get.player();
        return -get.attitude(player3, target2) * target2.hp;
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player2.line(target, "green");
      const skills = target.getSkills(null, false, false).filter((skill) => {
        let info = get.info(skill);
        if (!info || info.charlotte || get.skillInfoTranslation(skill, target).length == 0) {
          return false;
        }
        return !target.getStorage("gz_duorui_tieqi").includes(skill);
      });
      if (!(skills == null ? void 0 : skills.length)) {
        return;
      }
      const result2 = skills.length > 1 ? await player2.chooseButton([`\u4EE4${get.translation(target)}\u5931\u6548\u4E00\u4E2A\u6280\u80FD\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F`, [skills, "skill"]], true).forResult() : {
        bool: true,
        links: skills
      };
      if (result2 == null ? void 0 : result2.bool) {
        const skill = result2.links[0], name = "gz_duorui_tieqi";
        target.markAuto(name, skill);
        target.addTempSkill(name, { player: "phaseEnd" });
        get.info(name).init(target, name);
      }
    },
    subSkill: {
      tieqi: {
        init(player2, skill) {
          player2.addSkillBlocker(skill);
          player2.getStorage(skill).forEach((name) => {
            player2.addTip(`${skill}_${name}`, `\u593A\u9510 ${get.translation(name)}\u5931\u6548`);
          });
        },
        onremove(player2, skill) {
          player2.removeSkillBlocker(skill);
          player2.getStorage(skill).forEach((name) => {
            player2.removeTip(`${skill}_${name}`);
          });
          player2.setStorage(skill, [], true);
        },
        charlotte: true,
        skillBlocker(skill, player2) {
          if (lib.skill[skill].persevereSkill || lib.skill[skill].charlotte) {
            return false;
          }
          return player2.getStorage("gz_duorui_tieqi").includes(skill);
        },
        mark: true,
        intro: {
          content(storage, player2, skill) {
            let list = player2.getSkills(null, false, false).filter(function(i) {
              return lib.skill.gz_duorui_tieqi.skillBlocker(i, player2);
            });
            if (list.length) {
              return "\u5931\u6548\u6280\u80FD\uFF1A" + get.translation(list);
            }
            return "\u65E0\u5931\u6548\u6280\u80FD";
          }
        }
      }
    }
  },
  gz_zhiti: {
    audio: "drlt_zhiti",
    trigger: {
      player: "phaseDrawBegin2"
    },
    filter(event, player2) {
      return game.countPlayer((current) => current.isDamaged()) > 1 && !event.numFixed;
    },
    forced: true,
    async content(event, trigger2, player2) {
      trigger2.num++;
    },
    mod: {
      cardUsable(card, player2, num) {
        if (card.name == "sha" && game.countPlayer((current) => current.isDamaged()) > 2) {
          return num + 1;
        }
      }
    }
  },
  //神刘备
  gz_longnu: {
    audio: "nzry_longnu",
    trigger: {
      player: "phaseUseBegin"
    },
    zhuanhuanji: true,
    forced: true,
    marktext: "\u262F",
    intro: {
      content(storage, player2) {
        if (storage === true) {
          return "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u7684\u9526\u56CA\u624B\u724C\u5747\u89C6\u4E3A\u65E0\u6B21\u6570\u9650\u5236\u7684\u96F7\u6740";
        }
        return "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u7684\u7EA2\u8272\u624B\u724C\u5747\u89C6\u4E3A\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u706B\u6740";
      }
    },
    async content(event, trigger2, player2) {
      player2.changeZhuanhuanji(event.name);
      if (player2.getStorage(event.name, false)) {
        await player2.draw();
        await player2.loseHp();
        player2.addTempSkill("gz_longnu_fire");
      } else {
        await player2.loseMaxHp();
        await player2.draw();
        player2.addTempSkill("gz_longnu_thunder");
      }
    },
    init(player2, skill) {
      player2.addSkill("gz_longnu_mark");
    },
    subSkill: {
      mark: {
        charlotte: true,
        trigger: { player: ["hideCharacterBegin", "showCharacterEnd"] },
        filter(event, player2) {
          var _a;
          if (event.name == "hideCharacter") {
            return get.character(event.toHide, 3).includes("gz_longnu");
          }
          return (_a = event.toShow) == null ? void 0 : _a.some((name) => {
            return get.character(name, 3).includes("gz_longnu");
          });
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger2, player2) {
          player2[(trigger2.name == "hideCharacter" ? "un" : "") + "markSkill"]("gz_longnu");
        }
      },
      fire: {
        charlotte: true,
        mod: {
          cardname(card, player2) {
            if (get.color(card) == "red" && get.position(card) == "h") {
              return "sha";
            }
          },
          cardnature(card, player2) {
            if (get.color(card) == "red" && get.position(card) == "h") {
              return "fire";
            }
          },
          targetInRange(card) {
            if (get.color(card) == "red" && get.position(card) == "h") {
              return true;
            }
          }
        },
        ai: {
          effect: {
            target(card, player2, target, current) {
              if (get.tag(card, "respondSha") && current < 0) {
                return 0.6;
              }
            }
          },
          respondSha: true
        }
      },
      thunder: {
        charlotte: true,
        mod: {
          cardname(card, player2) {
            if (["trick", "delay"].includes(lib.card[card.name].type) && get.position(card) == "h") {
              return "sha";
            }
          },
          cardnature(card, player2) {
            if (["trick", "delay"].includes(lib.card[card.name].type) && get.position(card) == "h") {
              return "thunder";
            }
          },
          cardUsable(card) {
            if (["trick", "delay"].includes(lib.card[card.name].type) && get.position(card) == "h") {
              return Infinity;
            }
          }
        },
        ai: {
          effect: {
            target(card, player2, target, current) {
              if (get.tag(card, "respondSha") && current < 0) {
                return 0.6;
              }
            }
          },
          respondSha: true
        }
      }
    }
  },
  gz_jieying: {
    audio: "nzry_jieying",
    trigger: {
      player: ["linkBefore", "enterGame", "phaseEnd"],
      global: "phaseBefore"
    },
    forced: true,
    filter(event, player2, name) {
      if (name == "phaseEnd") {
        return game.hasPlayer((current) => !current.isLinked());
      }
      if (event.name == "link") {
        return player2.isLinked();
      }
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger2, player2) {
      switch (event.triggername) {
        case "phaseEnd": {
          const targets = game.filterPlayer((current) => !current.isLinked());
          if (!(targets == null ? void 0 : targets.length)) {
            return;
          }
          const result = targets.length > 1 ? await player2.chooseTarget("\u7ED3\u8425\uFF1A\u6A2A\u7F6E\u4E00\u540D\u89D2\u8272", true, (card, player3, target) => {
            return !target.isLinked();
          }).set("ai", (target) => {
            const player3 = get.player();
            return get.effect(target, { name: "tiesuo" }, player3, player3);
          }).forResult() : {
            bool: true,
            targets
          };
          if (result.bool) {
            player2.line(result.targets, "green");
            await result.targets[0].link(true);
          }
          break;
        }
        case "linkBefore": {
          trigger2.cancel();
          break;
        }
        default: {
          await player2.link(true);
          break;
        }
      }
    },
    ai: {
      noLink: true,
      effect: {
        target(card) {
          if (card.name == "tiesuo") {
            return "zeroplayertarget";
          }
        }
      }
    },
    global: "gz_jieying_global",
    subSkill: {
      global: {
        mod: {
          maxHandcard(player2, num) {
            const count = game.countPlayer(function(current) {
              return current.hasSkill("gz_jieying");
            });
            if (count > 0 && player2.isLinked()) {
              return num + 2 * count;
            }
          }
        }
      }
    }
  },
  //神诸葛
  gz_qixing: {
    audio: "qixing",
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    filter(event, player2) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger2, player2) {
      const gainEvent = player2.addToExpansion(get.cards(7), "draw");
      gainEvent.gaintag.add("gz_qixing");
      await gainEvent;
      const next = game.createEvent("qixingChose", false);
      next.player = player2;
      next.setContent(get.info("gz_qixing_draw").cost);
      const { bool, cost_data } = await next.forResult();
      if (bool) {
        const next2 = game.createEvent("qixingChange", false);
        next2.player = player2;
        next2.cost_data = cost_data;
        next2.setContent(get.info("gz_qixing_draw").content);
        await next2;
      }
    },
    intro: {
      markcount: "expansion",
      mark(dialog, storage, player2) {
        let cards = player2.getExpansions("gz_qixing");
        if (cards == null ? void 0 : cards.length) {
          if (player2 == game.me || player2.isUnderControl()) {
            dialog.addAuto(cards);
          } else {
            return "\u5171\u6709" + get.cnNumber(cards.length) + "\u5F20\u661F";
          }
        }
      },
      content(storage, player2) {
        let cards = player2.getExpansions("gz_qixing");
        if (cards == null ? void 0 : cards.length) {
          if (player2 == game.me || player2.isUnderControl()) {
            return get.translation(cards);
          }
          return "\u5171\u6709" + get.cnNumber(cards.length) + "\u5F20\u661F";
        }
      }
    },
    group: ["gz_qixing_draw"],
    ai: {
      mingzhi: true,
      notemp: true
    },
    subSkill: {
      draw: {
        audio: "gz_qixing",
        trigger: { player: "phaseDrawEnd" },
        filter(event, player2) {
          return player2.getExpansions("gz_qixing").length > 0 && player2.countCards("h") > 0;
        },
        async cost(event, trigger2, player2) {
          const cards = player2.getExpansions("gz_qixing");
          if (!(cards == null ? void 0 : cards.length) || !player2.countCards("h")) {
            event.result = {
              bool: false
            };
            return;
          }
          const { moved } = await player2.chooseToMove("\u4E03\u661F\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u661F\u201D\u548C\u624B\u724C\uFF1F").set("list", [
            [get.translation(player2) + "\uFF08\u4F60\uFF09\u7684\u661F", cards],
            ["\u624B\u724C\u533A", player2.getCards("h")]
          ]).set("filterMove", function(from, to) {
            return typeof to != "number";
          }).set("processAI", function(list) {
            let player3 = _status.event.player, cards2 = list[0][1].concat(list[1][1]).sort(function(a, b) {
              return get.value(a) - get.value(b);
            }), cards22 = cards2.splice(0, player3.getExpansions("gz_qixing").length);
            return [cards22, cards2];
          }).forResult();
          const [pushs, gains] = moved;
          pushs.removeArray(player2.getExpansions("gz_qixing"));
          gains.removeArray(player2.getCards("h"));
          if (!pushs.length || pushs.length != gains.length) {
            event.result = {
              bool: false
            };
            return;
          }
          event.result = {
            bool: true,
            cost_data: [pushs, gains]
          };
        },
        async content(event, trigger2, player2) {
          const [pushs, gains] = event.cost_data;
          const gainEvent = player2.addToExpansion(pushs, player2, "giveAuto");
          gainEvent.gaintag.add("gz_qixing");
          await gainEvent;
          await player2.gain(gains, "draw");
        }
      }
    }
  },
  gz_kuangfeng: {
    audio: "kuangfeng",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player2) {
      return player2.getExpansions("gz_qixing").length;
    },
    async cost(event, trigger2, player2) {
      var _a;
      const groups = ["wei", "shu", "wu", "qun", "jin", "ye"];
      if (_status.bannedGroup) {
        groups.remove((_a = _status.bannedGroup) == null ? void 0 : _a.slice(6));
      }
      game.filterPlayer((current) => {
        if (current.identity != "unknown") {
          groups.add(current.identity);
        }
      });
      const { bool, links } = await player2.chooseButton([get.prompt2(event.skill), [groups.map((i) => [i, get.translation(i)]), "tdnodes"], player2.getExpansions("gz_qixing")], 2).set("filterButton", (button) => {
        var _a2;
        const check = (button2) => typeof button2.link == "string";
        if ((_a2 = ui.selected.buttons) == null ? void 0 : _a2.length) {
          game.filterPlayer((current) => {
            if (current.identity == ui.selected.buttons[0].link) {
              current.prompt("\u72C2\u98CE", "fire");
              current.classList.add("selected");
            }
          });
          return check(button) != check(ui.selected.buttons[0]);
        }
        return true;
      }).set("complexSelect", true).set("ai", (button) => {
        var _a2;
        if (!((_a2 = ui.selected.buttons) == null ? void 0 : _a2.length)) {
          if (typeof button.link != "string") {
            return 0;
          }
          let num = 0;
          game.filterPlayer((current) => {
            if (current.identity != button.link) {
              return false;
            }
            num -= get.attitude(get.player(), current);
          });
          return num;
        }
        return 1;
      }).forResult();
      if (bool) {
        event.result = {
          bool: true,
          cards: [links[1]],
          cost_data: links[0]
        };
        const targets = game.filterPlayer((current) => current.identity == links[0]);
        if (targets == null ? void 0 : targets.length) {
          event.result.targets = targets;
        }
      }
    },
    async content(event, trigger2, player2) {
      const { cost_data: group, cards } = event;
      player2.addTempSkill("gz_kuangfeng_effect", { player: "phaseZhunbeiBegin" });
      player2.markAuto("gz_kuangfeng_effect", group);
      await player2.loseToDiscardpile(cards);
    },
    ai: {
      combo: "gz_qixing"
    },
    global: "gz_kuangfeng_ai",
    subSkill: {
      ai: {
        ai: {
          effect: {
            target(card, player2, target, current) {
              if (!game.hasPlayer((owner) => owner.getStorage("gz_kuangfeng_effect").includes(target.identity))) {
                return;
              }
              if (get.tag(card, "fireDamage") && current < 0) {
                return 1.5;
              }
            }
          }
        }
      },
      effect: {
        intro: {
          markcount: () => null,
          content: "\u72C2\u98CE\u4EE4<span class = 'firetext'>$</span>\u52BF\u529B\u53D7\u5230\u7684\u706B\u7130\u4F24\u5BB3+1"
        },
        trigger: { global: "damageBegin3" },
        filter(event, player2) {
          return event.hasNature("fire") && player2.getStorage("gz_kuangfeng_effect").includes(event.player.identity);
        },
        charlotte: true,
        forced: true,
        logTarget: "player",
        async content(event, trigger2, player2) {
          trigger2.num++;
        },
        onremove: true
      }
    }
  },
  gz_dawu: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player2) {
      return player2.getExpansions("gz_qixing").length;
    },
    audio: "dawu",
    async cost(event, trigger2, player2) {
      const { bool, targets, links: cost_data } = await player2.chooseButtonTarget({
        createDialog: [get.prompt2(event.skill), player2.getExpansions("gz_qixing")],
        selectButton: [1, game.countPlayer()],
        filterTarget(card, player3, target) {
          return player3.isFriendOf(target);
        },
        selectTarget() {
          return ui.selected.buttons.length;
        },
        complexSelect: true,
        ai1(button) {
          const { player: player3, allUse } = get.event();
          const targets2 = game.filterPlayer((target) => {
            if (target.isMin() || target.hasSkill("biantian2") || target.hasSkill("gz_dawu_mark")) {
              return false;
            }
            let att = get.attitude(player3, target);
            if (att >= 4) {
              if (target.hp > 2 && (target.isHealthy() || target.hasSkillTag("maixie"))) {
                return false;
              }
              if (allUse || target.hp == 1) {
                return true;
              }
              if (target.hp == 2 && target.countCards("he") <= 2) {
                return true;
              }
            }
            return false;
          });
          if (ui.selected.buttons.length < targets2.length) {
            return 1;
          }
          return 0;
        },
        ai2(target) {
          const { player: player3, allUse } = get.event();
          if (target.isMin() || target.hasSkill("biantian2") || target.hasSkill("gz_dawu_mark")) {
            return 0;
          }
          let att = get.attitude(player3, target);
          if (att >= 4) {
            if (target.hp > 2 && (target.isHealthy() || target.hasSkillTag("maixie"))) {
              return 0;
            }
            if (allUse || target.hp == 1) {
              return att;
            }
            if (target.hp == 2 && target.countCards("he") <= 2) {
              return att * 0.7;
            }
            return 0;
          }
          return -1;
        }
      }).set(
        "allUse",
        player2.getExpansions("gz_qixing").length >= game.countPlayer((current) => {
          return player2.isFriendOf(current) && get.attitude(player2, current) > 4;
        }) * 2
      ).forResult();
      event.result = {
        bool,
        targets: targets == null ? void 0 : targets.sortBySeat(),
        cost_data
      };
    },
    async content(event, trigger2, player2) {
      const { targets, cost_data: cards } = event;
      targets.forEach((target) => {
        target.addAdditionalSkill(`gz_dawu_${player2.playerid}`, "gz_dawu_mark");
        target.markAuto("gz_dawu_mark", [player2]);
      });
      player2.addTempSkill("gz_dawu_effect", { player: "phaseBeginStart" });
      await player2.loseToDiscardpile(cards);
    },
    ai: {
      combo: "gz_qixing"
    },
    subSkill: {
      mark: {
        charlotte: true,
        ai: {
          nodamage: true,
          effect: {
            target(card, player2, target, current) {
              if (get.tag(card, "damage") && !get.tag(card, "natureDamage")) {
                return "zeroplayertarget";
              }
            }
          }
        },
        intro: {
          content: "<span class = 'thundertext'>$</span>\u4EE4\u5927\u96FE\u4FDD\u62A4\u4E86\u4F60"
        }
      },
      effect: {
        trigger: { global: "damageBegin4" },
        filter(event, player2) {
          return !event.hasNature() && event.player.getStorage("gz_dawu_mark").includes(player2);
        },
        forced: true,
        charlotte: true,
        logTarget: "player",
        async content(event, trigger2, player2) {
          trigger2.num--;
        },
        onremove(player2) {
          game.countPlayer2((current) => {
            if (current.getStorage("gz_dawu_mark").includes(player2)) {
              current.unmarkAuto("gz_dawu_mark", [player2]);
              current.removeAdditionalSkill(`gz_dawu_${player2.playerid}`);
            }
          }, true);
        }
      }
    }
  },
  //张媱
  gz_yuanyu: {
    audio: "yuanyu",
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger2, player2) {
      await player2.draw();
      if (player2.countCards("h") > 0) {
        const result = await player2.chooseCard("\u6028\u8BED\uFF1A\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u201C\u6028\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", "h", true).set("ai", (card) => {
          const player3 = get.player(), cards = player3.getExpansions("gz_yuanyu");
          if ((cards == null ? void 0 : cards.length) && cards.some((cardx) => get.color(cardx) == get.color(card))) {
            return 5 - get.value(card);
          }
          return 8 - get.value(card);
        }).forResult();
        const gainEvent = player2.addToExpansion(result.cards, player2, "give");
        gainEvent.gaintag.add("gz_yuanyu");
        await gainEvent;
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player2, skill) {
      var cards = player2.getExpansions(skill);
      if (cards.length) {
        player2.loseToDiscardpile(cards);
      }
    },
    ai: {
      order: 7,
      result: {
        player: 1
      }
    }
  },
  gz_xiyan: {
    audio: "xiyan",
    trigger: {
      player: "damageEnd"
    },
    filter(event, player2) {
      var _a;
      if (!event.card || !player2.countExpansions("gz_yuanyu")) {
        return false;
      }
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && player2.getExpansions("gz_yuanyu").some((card) => {
        return get.color(card) == get.color(event.card);
      });
    },
    logTarget: "source",
    check(event, player2) {
      return get.attitude(player2, event.source) <= 0;
    },
    async content(event, trigger2, player2) {
      const target = event.targets[0];
      const result = await target.chooseControl().set("choiceList", ["\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-4", "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C"]).set("prompt", "\u5915\u989C\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => {
        const player3 = get.player();
        if (player3.hasSkill("gz_xiyan_basic")) {
          return 1;
        }
        if (player3.countCards("h", (card) => {
          return get.type(card) == "basic" && player3.hasValueTarget(card);
        }) >= player3.countCards("h") / 2) {
          return 0;
        }
        return 1;
      }).forResult();
      if (result.index == 0) {
        target.addTempSkill("gz_xiyan_limit");
        target.addMark("gz_xiyan_limit", 4, false);
      } else {
        target.addTempSkill("gz_xiyan_basic");
      }
    },
    subSkill: {
      limit: {
        intro: { content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-#" },
        onremove: true,
        charlotte: true,
        mod: {
          maxHandcard(player2, num) {
            return num - player2.countMark("gz_xiyan_limit");
          }
        }
      },
      basic: {
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C" },
        mark: true,
        charlotte: true,
        mod: {
          cardEnabled(card, player2) {
            if (get.type(card) == "basic") {
              return false;
            }
          },
          cardSavable(card, player2) {
            if (get.type(card) == "basic") {
              return false;
            }
          }
        }
      }
    }
  },
  //曹纯
  gz_shanjia: {
    audio: "shanjia",
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player2) {
      const num = game.countPlayer((current) => current.isFriendOf(player2));
      return num > 0;
    },
    frequent: true,
    async content(event, trigger2, player2) {
      const num = game.countPlayer((current) => current.isFriendOf(player2));
      await player2.draw(num);
      const result = await player2.chooseToDiscard("he", true).set("ai", (card) => {
        if (get.type(card) == "equip") {
          return 10 - get.value(card);
        }
        return 7 - get.value(card);
      }).forResult();
      if (result.bool && get.type(result.cards[0]) == "equip") {
        const card = new lib.element.VCard({ name: "sha", isCard: true });
        if (player2.hasUseTarget(card)) {
          await player2.chooseUseTarget(card, true, false);
        }
      }
    }
  },
  //糜竺
  gz_ziyuan: {
    audio: "ziyuan",
    enable: "phaseUse",
    usable: 1,
    filterCard(card) {
      let num = 0;
      for (let i = 0; i < ui.selected.cards.length; i++) {
        num += get.number(ui.selected.cards[i]);
      }
      return get.number(card) + num <= 13;
    },
    complexCard: true,
    selectCard() {
      let num = 0;
      for (let i = 0; i < ui.selected.cards.length; i++) {
        num += get.number(ui.selected.cards[i]);
      }
      if (num == 13) {
        return ui.selected.cards.length;
      }
      return ui.selected.cards.length + 2;
    },
    discard: false,
    lose: false,
    delay: false,
    filterTarget(card, player2, target) {
      return player2 != target && target.isFriendOf(player2);
    },
    check(card) {
      let num = 0;
      for (let i = 0; i < ui.selected.cards.length; i++) {
        num += get.number(ui.selected.cards[i]);
      }
      if (num + get.number(card) == 13) {
        return 9 - get.value(card);
      }
      if (ui.selected.cards.length == 0) {
        let cards = _status.event.player.getCards("h");
        for (let i = 0; i < cards.length; i++) {
          for (let j = i + 1; j < cards.length; j++) {
            if (cards[i].number + cards[j].number == 13) {
              if (cards[i] == card || cards[j] == card) {
                return 8.5 - get.value(card);
              }
            }
          }
        }
      }
      return 0;
    },
    async content(event, trigger2, player2) {
      const { cards, target } = event;
      await player2.showCards(cards, `${get.translation(player2)}\u53D1\u52A8\u4E86\u3010\u8D44\u63F4\u3011`);
      await player2.give(cards, target, true);
      await target.recover();
    },
    ai: {
      order(skill, player2) {
        if (game.hasPlayer(function(current) {
          return current.hp < current.maxHp && current != player2 && get.recoverEffect(current, player2, player2) > 0;
        })) {
          return 10;
        }
        return 1;
      },
      result: {
        player(player2, target) {
          if (get.attitude(player2, target) < 0) {
            return -1;
          }
          let eff = get.recoverEffect(target, player2, player2);
          if (eff < 0) {
            return 0;
          }
          if (eff > 0) {
            if (target.hp == 1) {
              return 3;
            }
            return 2;
          }
          if (player2.needsToDiscard()) {
            return 1;
          }
          return 0;
        }
      },
      threaten: 1.3
    }
  },
  gz_jugu: {
    audio: "jugu",
    trigger: {
      player: "showCharacterAfter"
    },
    forced: true,
    filter(event, player2) {
      return event.toShow.some((name) => {
        return get.character(name, 3).includes("gz_jugu");
      });
    },
    async content(event, trigger2, player2) {
      await player2.draw(player2.maxHp);
    },
    mod: {
      maxHandcard(player2, num) {
        return num + player2.maxHp;
      }
    }
  },
  //群张郃
  gz_zhilve: {
    audio: "zhilve",
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player2) {
        var list = ["\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C", "\u6478\u4E00\u5F20\u724C\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011"];
        var choiceList = ui.create.dialog("\u77E5\u7565\uFF1A\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u9009\u62E9\u4E00\u9879", "forcebutton", "hidden");
        choiceList.add([
          list.map((item, i) => {
            return [i, item];
          }),
          "textbutton"
        ]);
        return choiceList;
      },
      filter(button, player2) {
        if (button.link == 0) {
          return player2.canMoveCard();
        }
        return player2.hasUseTarget({ name: "sha", isCard: true }, false);
      },
      check(button) {
        return button.link;
      },
      backup(links) {
        if (links[0] == 1) {
          return {
            audio: "gz_zhilve",
            async content(event, trigger2, player2) {
              await player2.loseHp();
              player2.addTempSkill("gz_zhilve_limit");
              player2.addMark("gz_zhilve_limit", 1, false);
              await player2.draw();
              const card = new lib.element.VCard({ name: "sha", isCard: true });
              if (player2.hasUseTarget(card, false)) {
                await player2.chooseUseTarget(card, true, false, "nodistance");
              }
            }
          };
        } else {
          return {
            audio: "gz_zhilve",
            async content(event, trigger2, player2) {
              await player2.loseHp();
              player2.addTempSkill("gz_zhilve_limit");
              player2.addMark("gz_zhilve_limit", 1, false);
              if (player2.canMoveCard()) {
                await player2.moveCard(true);
              }
            }
          };
        }
      },
      prompt() {
        return "\u8BF7\u9009\u62E9\u3010\u6740\u3011\u7684\u76EE\u6807";
      }
    },
    ai: {
      order(item, player2) {
        return get.order({ name: "sha" }) + 0.1;
      },
      result: {
        player(player2) {
          if (player2.hp > 2 && player2.hasValueTarget({ name: "sha" })) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      backup: {},
      limit: {
        intro: { content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+#" },
        onremove: true,
        charlotte: true,
        mod: {
          maxHandcard(player2, num) {
            return num + player2.countMark("gz_zhilve_limit");
          }
        }
      }
    }
  },
  //十常侍
  gz_danggu: {
    trigger: {
      player: "enterGame",
      global: "phaseBefore"
    },
    filter(event, player2) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    derivation: ["gz_taoluan", "gz_chiyan", "gz_zimou", "gz_picai", "gz_yaozhuo", "gz_xiaolu", "gz_kuiji", "gz_chihe", "gz_niqu", "gz_miaoyu"],
    forced: true,
    unique: true,
    onremove(player2) {
      delete player2.storage.gz_danggu;
      delete player2.storage.gz_danggu_current;
      player2.changeSkin("gz_mowang", "gz_shichangshi");
    },
    changshi: [
      ["gz_scs_zhangrang", "gz_taoluan"],
      ["gz_scs_zhaozhong", "gz_chiyan"],
      ["gz_scs_sunzhang", "gz_zimou"],
      ["gz_scs_bilan", "gz_picai"],
      ["gz_scs_xiayun", "gz_yaozhuo"],
      ["gz_scs_hankui", "gz_xiaolu"],
      ["gz_scs_lisong", "gz_kuiji"],
      ["gz_scs_duangui", "gz_chihe"],
      ["gz_scs_guosheng", "gz_niqu"],
      ["gz_scs_gaowang", "gz_miaoyu"]
    ],
    async content(event, trigger2, player2) {
      const list = lib.skill.gz_danggu.changshi.map((i) => i[0]);
      player2.markAuto("gz_danggu", list);
      game.broadcastAll(
        function(player3, list2) {
          const cards = [];
          for (let i = 0; i < list2.length; i++) {
            const cardname = "huashen_card_" + list2[i];
            lib.card[cardname] = {
              fullimage: true,
              image: "character/" + list2[i].slice(3)
            };
            lib.translate[cardname] = get.rawName2(list2[i]);
            cards.push(game.createCard(cardname, "", ""));
          }
          player3.$draw(cards, "nobroadcast");
        },
        player2,
        list
      );
      const next = game.createEvent("gz_danggu_clique");
      next.player = player2;
      next.setContent(lib.skill.gz_danggu.contentx);
      await next;
    },
    async contentx(event, trigger2, player2) {
      let list = player2.getStorage("gz_danggu").slice();
      const result = list.length == 1 ? {
        bool: true,
        links: list
      } : await player2.chooseButton(["\u515A\u9522\uFF1A\u8BF7\u9009\u62E9\u4EAE\u51FA\u5E38\u4F8D", [list, "character"]], true).set("ai", (button) => Math.random() * 10).forResult();
      if (result == null ? void 0 : result.bool) {
        const changshis = result.links;
        const skills = [];
        const map = get.info("gz_danggu").changshi;
        player2.unmarkAuto("gz_danggu", changshis);
        player2.storage.gz_danggu_current = changshis;
        for (const changshi of changshis) {
          for (const cs of map) {
            if (changshi == cs[0]) {
              skills.push(cs[1]);
            }
          }
        }
        game.broadcastAll(
          (player3, name) => {
            if (player3.name1 == "gz_shichangshi") {
              player3.node.name.innerHTML = get.slimName(name);
            }
            if (player3.name2 == "gz_shichangshi") {
              player3.node.name2.innerHTML = get.slimName(name);
            }
          },
          player2,
          changshis[0]
        );
        player2.changeSkin("gz_mowang", changshis[0]);
        game.log(player2, "\u9009\u62E9\u4E86\u5E38\u4F8D", "#y" + get.translation(changshis));
        if (skills.length) {
          player2.addAdditionalSkill("gz_danggu", skills);
          let str = "";
          for (const i of skills) {
            str += "\u3010" + get.translation(i) + "\u3011\u3001";
            player2.popup(i);
          }
          str = str.slice(0, -1);
          game.log(player2, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g" + str);
        }
      }
    },
    mod: {
      aiValue(player2, card, num) {
        if (["shan", "tao", "wuxie", "caochuan"].includes(card.name)) {
          return num / 10;
        }
      },
      aiUseful() {
        return lib.skill.gz_danggu.mod.aiValue.apply(this, arguments);
      }
    },
    ai: {
      combo: "gz_mowang",
      nokeep: true,
      mingzhi: true
    },
    intro: {
      mark(dialog, storage, player2) {
        dialog.addText("\u5269\u4F59\u5E38\u4F8D");
        dialog.addSmall([storage, "character"]);
        if (player2.storage.gz_danggu_current && player2.isIn()) {
          dialog.addText("\u5F53\u524D\u5E38\u4F8D");
          dialog.addSmall([player2.storage.gz_danggu_current, "character"]);
        }
      }
    }
  },
  gz_mowang: {
    trigger: {
      player: ["dieBefore", "rest", "dieAfter"]
    },
    filter(event, player2, name) {
      if (name == "rest") {
        return true;
      }
      if (name == "dieAfter") {
        return event.reserveOut;
      }
      return event.getParent().name != "giveup" && player2.maxHp > 0;
    },
    derivation: "mbmowang_faq",
    forced: true,
    forceDie: true,
    forceOut: true,
    direct: true,
    priority: 15,
    group: ["gz_mowang_die", "gz_mowang_return"],
    async content(event, trigger2, player2) {
      if (event.triggername == "rest") {
        if (player2.name1 == "gz_shichangshi") {
          player2.changeSkin("gz_mowang", `${player2.skin.name}_dead`);
        }
        if (player2.name2 == "gz_shichangshi") {
          player2.changeSkin("gz_mowang", `${player2.skin.name2}_dead`);
        }
        return;
      } else if (event.triggername == "dieAfter") {
        if (player2.getStorage("gz_danggu").length) {
          game.broadcastAll(function() {
            if (lib.config.background_speak) {
              game.playAudio("die", "shichangshiRest");
            }
          });
          await player2.rest({ type: "round", count: 1 });
        }
      } else {
        if (player2.isRest()) {
          trigger2.cancel();
        } else {
          if (player2.getStorage("gz_danggu").length) {
            player2.logSkill("gz_mowang");
            trigger2.excludeMark.add("gz_danggu");
            trigger2.noDieAudio = true;
            trigger2.reserveOut = true;
          } else {
            game.broadcastAll((player3) => {
              if (player3.name1 == "gz_shichangshi") {
                player3.node.name.innerHTML = get.slimName(player3.name1);
              }
              if (player3.name2 == "gz_shichangshi") {
                player3.node.name2.innerHTML = get.slimName(player3.name2);
              }
            }, player2);
            player2.changeSkin("gz_mowang", "gz_shichangshi_dead");
          }
        }
      }
    },
    ai: {
      combo: "gz_danggu",
      neg: true
    },
    subSkill: {
      die: {
        audio: "gz_mowang",
        trigger: { player: "phaseAfter" },
        forced: true,
        forceDie: true,
        async content(event, trigger2, player2) {
          if (!player2.getStorage("gz_danggu").length) {
            game.broadcastAll((player3) => {
              if (player3.name1 == "gz_shichangshi") {
                player3.node.name.innerHTML = get.slimName(player3.name1);
              }
              if (player3.name2 == "gz_shichangshi") {
                player3.node.name2.innerHTML = get.slimName(player3.name2);
              }
            }, player2);
            player2.changeSkin("gz_mowang", "gz_shichangshi");
            await game.delay();
          }
          await player2.die();
        }
      },
      return: {
        trigger: { player: "restEnd" },
        forced: true,
        charlotte: true,
        silent: true,
        forceDie: true,
        forceOut: true,
        filter(event, player2) {
          return event.player == player2 && player2.hasSkill("gz_danggu", null, null, false);
        },
        async content(event, trigger2, player2) {
          game.broadcastAll((player3) => {
            if (player3.name1 == "gz_shichangshi") {
              player3.node.name.innerHTML = get.slimName(player3.name1);
            }
            if (player3.name2 == "gz_shichangshi") {
              player3.node.name2.innerHTML = get.slimName(player3.name2);
            }
          }, player2);
          player2.changeSkin("gz_mowang", "gz_shichangshi");
          delete player2.storage.gz_danggu_current;
          const next = game.createEvent("gz_danggu_clique");
          next.player = player2;
          next.setContent(lib.skill.gz_danggu.contentx);
          await next;
          await player2.draw();
        }
      }
    }
  },
  gz_taoluan: {
    audio: "scstaoluan",
    enable: "phaseUse",
    usable: 1,
    filter(event, player2) {
      return player2.countCards("hes") > 0;
    },
    chooseButton: {
      dialog(event, player2) {
        let list = [];
        for (let i = 0; i < lib.inpile.length; i++) {
          let name = lib.inpile[i];
          if (name == "sha") {
            list.push(["\u57FA\u672C", "", "sha"]);
            for (let j of lib.inpile_nature) {
              list.push(["\u57FA\u672C", "", "sha", j]);
            }
          } else if (get.type(name) == "trick") {
            list.push(["\u9526\u56CA", "", name]);
          } else if (get.type(name) == "basic") {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u6ED4\u4E71", [list, "vcard"]);
      },
      filter(button, player2) {
        return _status.event.getParent().filterCard({ name: button.link[2] }, player2, _status.event.getParent());
      },
      check(button) {
        let player2 = _status.event.player;
        if (player2.countCards("hs", button.link[2]) > 0) {
          return 0;
        }
        if (button.link[2] == "wugu") {
          return;
        }
        let effect = player2.getUseValue(button.link[2]);
        if (effect > 0) {
          return effect;
        }
        return 0;
      },
      backup(links, player2) {
        return {
          filterCard: true,
          audio: "gz_taoluan",
          selectCard: 1,
          popname: true,
          check(card) {
            return 6 - get.value(card);
          },
          position: "hes",
          viewAs: { name: links[0][2], nature: links[0][3] }
        };
      },
      prompt(links, player2) {
        return "\u5C06\u4E00\u5F20\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: {
      order: 4,
      result: {
        player: 1
      },
      threaten: 1.9
    },
    subSkill: { backup: {} }
  },
  gz_chiyan: {
    audio: "scschiyan",
    trigger: { player: "useCardToPlayered" },
    filter(event, player2) {
      return event.card.name == "sha" && event.target.countCards("he") && player2.countCards("he");
    },
    logTarget: "target",
    check(event, player2) {
      return get.attitude(player2, event.target) <= 0;
    },
    async content(event, trigger2, player2) {
      var _a;
      for (const target2 of [player2, trigger2.target].sortBySeat()) {
        if (!target2.isIn() || !target2.countCards("he")) {
          continue;
        }
        const result = await target2.chooseCard("\u9E31\u54BD\uFF1A\u5C06\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u76F4\u5230\u56DE\u5408\u7ED3\u675F", [1, Infinity], true, "he", "allowChooseAll").set("ai", (card) => {
          const player3 = get.player();
          if (ui.selected.cards.length) {
            return 0;
          }
          return 6 - get.value(card);
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
          target2.addSkill(event.name + "_gain");
          const next = target2.addToExpansion("giveAuto", result.cards, target2);
          next.gaintag.add(event.name + "_gain");
          await next;
        }
      }
      const { target } = trigger2;
      if (target.countCards("h") <= player2.countCards("h")) {
        target.addTempSkill(event.name + "_damage");
      }
      if (target.countCards("h") >= player2.countCards("h")) {
        target.addTempSkill(event.name + "_effect");
      }
    },
    subSkill: {
      gain: {
        trigger: { global: "phaseEnd" },
        forced: true,
        popup: false,
        charlotte: true,
        filter(event, player2) {
          return player2.countExpansions("gz_chiyan_gain");
        },
        async content(event, trigger2, player2) {
          const cards = player2.getExpansions(event.name);
          await player2.gain(cards, "draw");
          game.log(player2, "\u6536\u56DE\u4E86" + get.cnNumber(cards.length) + "\u5F20\u201C\u9E31\u54BD\u201D\u724C");
          player2.removeSkill(event.name);
        },
        intro: {
          markcount: "expansion",
          mark(dialog, storage, player2) {
            var cards = player2.getExpansions("gz_chiyan_gain");
            if (player2.isUnderControl(true)) {
              dialog.addAuto(cards);
            } else {
              return "\u5171\u6709" + get.cnNumber(cards.length) + "\u5F20\u724C";
            }
          }
        }
      },
      damage: {
        charlotte: true,
        trigger: { player: "damageBegin3" },
        forced: true,
        popup: false,
        async content(event, trigger2, player2) {
          trigger2.num++;
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3+1" }
      },
      effect: {
        charlotte: true,
        mod: {
          cardEnabled(card, player2) {
            const hs = player2.getCards("h");
            if ([card].concat(card.cards || []).containsSome(...hs)) {
              return false;
            }
          },
          cardSavable(card, player2) {
            return lib.skill.gz_chiyan_effect.mod.cardEnabled.apply(this, arguments);
          }
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u624B\u724C" }
      }
    }
  },
  gz_zimou: {
    audio: "scszimou",
    trigger: { player: "phaseUseBegin" },
    forced: true,
    logTarget: () => game.filterPlayer().sortBySeat(),
    async content(event, trigger2, player2) {
      for (const target of event.targets) {
        if (!target.isIn()) {
          continue;
        }
        if (target != player2) {
          const result = !target.countCards("he") ? { bool: false } : await target.chooseToGive(player2, "he", `\u4EA4\u7ED9${get.translation(player2)}\u4E00\u5F20\u724C\uFF0C\u6216\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u5E76\u53D7\u5230\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3`).set("ai", (card) => {
            const { player: player3, target: target2 } = get.event();
            if (get.damageEffect(player3, target2, player3) + get.effect(target2, { name: "guohe_copy2" }, player3, player3) > 0) {
              return 0;
            }
            return 6 - get.value(card);
          }).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            if (player2.countDiscardableCards(target, "he")) {
              await target.discardPlayerCard(player2, "he", true);
              await target.damage();
            }
          }
        } else if (player2.countDiscardableCards(player2, "he")) {
          await player2.chooseToDiscard("he", true);
          await player2.damage();
        }
      }
    }
  },
  gz_picai: {
    audio: "scspicai",
    enable: "phaseUse",
    usable: 1,
    filter(event, player2) {
      return game.countPlayer((current) => current.countCards("h")) >= player2.getHp() && player2.getHp() > 0;
    },
    filterTarget(card, player2, target) {
      return target.countCards("h");
    },
    selectTarget() {
      return get.player().getHp();
    },
    multitarget: true,
    multiline: true,
    async content(event, trigger2, player2) {
      var _a, _b;
      const num = event.targets.length;
      const list = [];
      for (const target of event.targets.sortBySeat()) {
        if (target.isIn() && target.countCards("h")) {
          const result = await target.chooseCard("\u9009\u62E9\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u724C\u5806\u9876", "h", true).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
            list.push(target);
            await target.lose(result.cards, ui.cardPile, "insert");
            game.broadcastAll((player3) => {
              const cardx = ui.create.card();
              cardx.classList.add("infohidden");
              cardx.classList.add("infoflip");
              player3.$throw(cardx, 1e3, "nobroadcast");
            }, target);
          }
          if (player2 == game.me) {
            await game.delay(0.5);
          }
        }
      }
      let cards = get.cards(num);
      await game.cardsGotoOrdering(cards);
      await player2.showCards(cards, get.translation(player2) + `\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
      const draw = cards.map((card) => get.type2(card)).toUniqued().length;
      await player2.draw(draw);
      if (draw == 3 && cards.someInD()) {
        cards = cards.filterInD();
        for (const target of list.sortBySeat()) {
          if (!target.isIn()) {
            continue;
          }
          const result = cards.length == 1 ? { bool: true, links: cards } : await target.chooseButton([`${get.translation(event.name)}\uFF1A\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C`, cards], true).forResult();
          if ((result == null ? void 0 : result.bool) && ((_b = result == null ? void 0 : result.links) == null ? void 0 : _b.length)) {
            const { links } = result;
            await target.gain(links, "gain2");
            cards.remove(links[0]);
          }
        }
      }
    },
    ai: {
      order: 10,
      result: { player: 1 }
    }
  },
  gz_yaozhuo: {
    audio: "scsyaozhuo",
    enable: "phaseUse",
    filter(event, player2) {
      if (!game.hasPlayer((current) => player2.canCompare(current))) {
        return false;
      }
      return true;
    },
    usable: 1,
    filterTarget(card, player2, target) {
      return player2.canCompare(target);
    },
    async content(event, trigger2, player2) {
      const {
        targets: [target]
      } = event;
      const result = await player2.chooseToCompare(target).forResult();
      if (result == null ? void 0 : result.bool) {
        await target.chooseToDiscard(2, true, "h");
      } else {
        await player2.recover();
      }
    },
    ai: {
      order(item, player2) {
        if (player2.isDamaged()) {
          return 10;
        }
        return 1;
      },
      result: {
        target(player2, target) {
          var hs = player2.getCards("h").sort((a, b) => b.number - a.number);
          var ts = target.getCards("h").sort((a, b) => b.number - a.number);
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (hs[0].number > ts[0].number - 2 && hs[0].number > 5 || player2.isDamaged()) {
            return -1;
          }
          return 0;
        }
      }
    },
    group: "gz_yaozhuo_gain",
    subSkill: {
      gain: {
        audio: "gz_yaozhuo",
        getCards: (event, player2) => player2 == event.player ? event.card2 : event.card1,
        trigger: { global: ["chooseToCompareAfter", "compareMultipleAfter"] },
        filter(event, player2) {
          if (![event.player, event.target].includes(player2)) {
            return false;
          }
          if (event.preserve) {
            return false;
          }
          const card = get.info("gz_yaozhuo_gain").getCards(event, player2);
          return !get.owner(card);
        },
        check(event, player2) {
          const card = get.info("gz_yaozhuo_gain").getCards(event, player2);
          return card.name != "du";
        },
        prompt2(event, player2) {
          const card = get.info("gz_yaozhuo_gain").getCards(event, player2);
          return `\u83B7\u5F97${get.translation(card)}`;
        },
        async content(event, trigger2, player2) {
          const card = get.info(event.name).getCards(trigger2, player2);
          if (!get.owner(card)) {
            await player2.gain(card, "gain2");
          }
        }
      }
    }
  },
  gz_xiaolu: {
    audio: "scsxiaolu",
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger2, player2) {
      await player2.draw(2);
      const num = player2.countCards("h");
      if (!num) {
        return;
      }
      const result = num >= 2 ? await player2.chooseControl().set("choiceList", ["\u5C06\u4E24\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272", "\u5F03\u7F6E\u4E24\u5F20\u624B\u724C"]).set("ai", function() {
        if (game.hasPlayer(function(current) {
          return current != player2 && get.attitude(player2, current) > 0;
        })) {
          return 0;
        }
        return 1;
      }).forResult() : {
        index: 1
      };
      if (result.index == 0) {
        const { bool, cards, targets } = await player2.chooseCardTarget({
          position: "h",
          filterCard: true,
          selectCard: 2,
          filterTarget(card, player3, target) {
            return player3 != target;
          },
          ai1(card) {
            return get.unuseful(card);
          },
          ai2(target) {
            var att = get.attitude(_status.event.player, target);
            if (target.hasSkillTag("nogain")) {
              att /= 10;
            }
            if (target.hasJudge("lebu")) {
              att /= 5;
            }
            return att;
          },
          prompt: "\u9009\u62E9\u4E24\u5F20\u624B\u724C\uFF0C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
          forced: true
        }).forResult();
        if (bool) {
          await player2.give(cards, targets[0]);
        }
      } else {
        await player2.chooseToDiscard(2, true, "h");
      }
    },
    ai: {
      order: 9,
      result: { player: 2 }
    }
  },
  gz_kuiji: {
    audio: "scskuiji",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player2, target) {
      return target != player2 && target.countCards("h") > 0;
    },
    async content(event, trigger2, player2) {
      const list1 = [], list2 = [], target = event.target;
      let chooseButton;
      if (player2.countCards("h") > 0) {
        chooseButton = player2.chooseButton(4, ["\u4F60\u7684\u624B\u724C", player2.getCards("h"), get.translation(target.name) + "\u7684\u624B\u724C", target.getCards("h")]);
      } else {
        chooseButton = player2.chooseButton(4, [get.translation(target.name) + "\u7684\u624B\u724C", target.getCards("h")]);
      }
      chooseButton.set("target", target);
      chooseButton.set("ai", function(button) {
        const { player: player3, target: target2 } = get.event();
        let ps = [], ts = [];
        for (let i = 0; i < ui.selected.buttons.length; i++) {
          let card2 = ui.selected.buttons[i].link;
          if (target2.getCards("h").includes(card2)) {
            ts.push(card2);
          } else {
            ps.push(card2);
          }
        }
        let card = button.link;
        let owner = get.owner(card);
        let val = get.value(card) || 1;
        if (owner == target2) {
          return 2 * val;
        }
        return 7 - val;
      });
      chooseButton.set("filterButton", function(button) {
        if (get.owner(button.link) && !lib.filter.canBeDiscarded(button.link, get.owner(button.link), get.player())) {
          return false;
        }
        for (var i = 0; i < ui.selected.buttons.length; i++) {
          if (get.suit(button.link) == get.suit(ui.selected.buttons[i].link)) {
            return false;
          }
        }
        return true;
      });
      const result = await chooseButton.forResult();
      if (result.bool) {
        const list = result.links;
        for (let i = 0; i < list.length; i++) {
          if (get.owner(list[i]) == player2) {
            list1.push(list[i]);
          } else {
            list2.push(list[i]);
          }
        }
        if (list1.length && list2.length) {
          await game.loseAsync({
            lose_list: [
              [player2, list1],
              [target, list2]
            ],
            discarder: player2
          }).setContent("discardMultiple");
        } else if (list2.length) {
          await target.discard(list2);
        } else {
          await player2.discard(list1);
        }
      }
    },
    ai: {
      order: 13,
      result: {
        target: -1
      }
    }
  },
  gz_chihe: {
    audio: "scschihe",
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player2) {
      return event.targets.length == 1 && event.card.name == "sha";
    },
    logTarget(event, player2) {
      return player2 == event.player ? event.targets[0] : event.player;
    },
    check(event, player2) {
      const target = get.info("gz_chihe").logTarget(event, player2);
      return get.attitude(player2, target) <= 0 || !player2.canCompare(target);
    },
    async content(event, trigger2, player2) {
      var _a;
      await player2.draw(2);
      if (!player2.countCards("h")) {
        return;
      }
      const result = await player2.chooseCard("h", true, 2, "\u9009\u62E9\u4E24\u5F20\u624B\u724C\u5C55\u793A").forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        await player2.showCards(result.cards, get.translation(player2) + "\u53D1\u52A8\u4E86\u3010" + get.translation(event.name) + "\u3011");
      }
      const target = get.info(event.name).logTarget(trigger2, player2);
      if (player2.canCompare(target)) {
        const result2 = await player2.chooseToCompare(target).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          const evt = trigger2.getParent();
          if (typeof evt.baseDamage != "number") {
            evt.baseDamage = 1;
          }
          evt.baseDamage++;
        } else if (player2.countDiscardableCards(player2, "he")) {
          await player2.chooseToDiscard("he", 2, true);
        }
      }
    }
  },
  gz_niqu: {
    audio: "scsniqu",
    trigger: { global: "useCardAfter" },
    filter(event, player2) {
      var _a;
      return ((_a = event.card) == null ? void 0 : _a.name) == "shan" && player2.isPhaseUsing();
    },
    check(event, player2) {
      return get.attitude(player2, event.player) <= 0 || player2 == event.player;
    },
    logTarget: "player",
    async content(event, trigger2, player2) {
      await player2.draw();
      const { player: target } = trigger2;
      const sha = get.autoViewAs({ name: "sha", isCard: true });
      if (player2.canUse(sha, target, false)) {
        await player2.useCard(sha, target, false);
      }
    }
  },
  gz_miaoyu: {
    audio: "scsmiaoyu",
    enable: "chooseToUse",
    filterCard(card, player2) {
      return get.suit(card) == "diamond";
    },
    position: "hes",
    viewAs: { name: "sha", nature: "fire" },
    viewAsFilter(player2) {
      if (!player2.countCards("hes", { suit: "diamond" })) {
        return false;
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u2666\u724C\u5F53\u706B\u6740\u4F7F\u7528",
    check(card) {
      const val = get.value(card);
      return 5 - val;
    },
    ai: {
      skillTagFilter(player2) {
        if (!player2.countCards("hes", { suit: "diamond" })) {
          return false;
        }
      },
      respondSha: true
    },
    locked: false,
    mod: {
      cardUsable(card, player2, num) {
        if (card.name == "sha") {
          return Infinity;
        }
      }
    }
  },
  //野刘焉
  gz_tushe: {
    audio: "xinfu_tushe",
    trigger: {
      player: "useCardToPlayer"
    },
    filter(event, player2) {
      var _a;
      if (!game.hasPlayer((current) => current.isMajor())) {
        return false;
      }
      return ((_a = event.targets) == null ? void 0 : _a.some((target) => target != player2)) && event.isFirstTarget;
    },
    frequent: true,
    async content(event, trigger2, player2) {
      const targets = game.filterPlayer((current) => current.isMajor());
      if (targets == null ? void 0 : targets.length) {
        await player2.draw(targets.length);
      }
    }
  },
  gz_limu: {
    audio: "xinfu_limu",
    enable: "phaseUse",
    discard: false,
    filter(event, player2) {
      if (player2.hasJudge("lebu")) {
        return false;
      }
      return player2.countCards("hes", { suit: "diamond" }) > 0;
    },
    viewAs: { name: "lebu" },
    position: "hes",
    filterCard(card, player2, event) {
      const lebu = get.autoViewAs({ name: "lebu", cards: [card] }, [card]);
      return get.suit(card) == "diamond" && lib.filter.judge(lebu, player2, player2);
    },
    selectTarget: -1,
    filterTarget(card, player2, target) {
      return player2 == target;
    },
    check(card) {
      return 13 - get.number(card);
    },
    onuse(result, player2) {
      var next = game.createEvent("limu_recover", false, _status.event.getParent());
      next.player = player2;
      next.card = result.card;
      next.setContent(async (event, trigger2, player3) => {
        await player3.recover();
        const num = get.number(event.card);
        player3.addTempSkill("gz_limu_effect");
        player3.addMark("gz_limu_effect", num, false);
      });
    },
    ai: {
      result: {
        target(player2, target) {
          let res = lib.card.lebu.ai.result.target(player2, target);
          if (player2.countCards("hs", "sha") >= player2.hp) {
            res++;
          }
          if (target.isDamaged()) {
            return res + 2 * Math.abs(get.recoverEffect(target, player2, target));
          }
          return res;
        },
        ignoreStatus: true
      },
      order(item, player2) {
        if (player2.hp > 1 && player2.countCards("j")) {
          return 0;
        }
        return 12;
      },
      effect: {
        target(card, player2, target) {
          if (target.isPhaseUsing() && typeof card === "object" && get.type(card, null, target) === "delay" && !target.countCards("j")) {
            let shas = target.getCards("hs", (i) => {
              if (card === i || card.cards && card.cards.includes(i)) {
                return false;
              }
              return get.name(i, target) === "sha" && target.getUseValue(i) > 0;
            }) - target.getCardUsable("sha");
            if (shas > 0) {
              return [1, 1.5 * shas];
            }
          }
        }
      }
    },
    subSkill: {
      effect: {
        intro: {
          content: "\u672C\u56DE\u5408\u53EF\u4EE5\u989D\u5916\u4F7F\u7528$\u5F20\u6740"
        },
        locked: false,
        onremove: true,
        charlotte: true,
        mod: {
          cardUsable(card, player2, num) {
            if (card.name == "sha") {
              return num + player2.countMark("gz_limu_effect");
            }
          }
        }
      }
    }
  },
  //野袁术
  gz_new_yongsi: {
    audio: "drlt_yongsi",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player2, target) {
      return target != player2 && target.countGainableCards(player2, "he");
    },
    filter(event, player2) {
      return game.hasPlayer((target) => target != player2 && target.countGainableCards(player2, "he"));
    },
    selectTarget: [1, 2],
    multiline: true,
    async content(event, trigger2, player2) {
      await player2.gainPlayerCard(event.target, "he", true);
    },
    async contentAfter(event, trigger2, player2) {
      if (!player2.getHistory("sourceDamage").length) {
        await player2.chooseToDiscard(2, true, "he");
        await player2.loseHp();
      }
    },
    ai: {
      order: 5,
      result: {
        target(player2, target) {
          const eff = (name) => get.effect(target, { name }, player2, target);
          if (!player2.getHistory("sourceDamage").length) {
            return Math.max(0, eff("guohe_copy2") + get.effect(player2, { name: "losehp" }, player2, player2) / 2);
          }
          return eff("shunshou_copy2");
        }
      }
    },
    preHidden: ["yingzi"],
    group: "gz_new_yongsi_yingzi",
    subSkill: {
      yingzi: {
        audio: "drlt_yongsi",
        trigger: {
          player: "phaseDrawBegin2"
        },
        forced: true,
        filter(event, player2) {
          if (event.numFixed) {
            return false;
          }
          return game.hasPlayer((current) => current.identity != "unknown" && current.isNotMajor());
        },
        async content(event, trigger2, player2) {
          const num = game.countPlayer((current) => current.identity != "unknown" && current.isNotMajor());
          trigger2.num += num;
        }
      }
    }
  },
  gz_new_weidi: {
    audio: "drlt_weidi",
    init(player2, skill) {
      player2.addExtraEquip(skill, "yuxi", true, (player3) => player3.hasEmptySlot(5) && lib.card.yuxi && !game.hasPlayer((current) => current.getEquip("yuxi")));
    },
    onremove(player2, skill) {
      player2.removeExtraEquip(skill);
    },
    group: ["gz_new_weidi_draw", "gz_new_weidi_zhibi"],
    ai: {
      threaten(player2, target) {
        if (game.hasPlayer(function(current) {
          return current.getEquip("yuxi");
        }) || !target.hasEmptySlot(5)) {
          return 0.5;
        }
        return 2;
      },
      forceMajor: true,
      skillTagFilter(player2, tag, arg) {
        return !game.hasPlayer(function(current) {
          return current.getEquip("yuxi");
        }) && player2.hasEmptySlot(5);
      }
    },
    subSkill: {
      draw: {
        audio: "gz_new_weidi",
        equipSkill: true,
        noHidden: true,
        trigger: {
          player: "phaseDrawBegin2"
        },
        forced: true,
        filter(event, player2) {
          if (event.numFixed || !player2.hasEmptySlot(5)) {
            return false;
          }
          return !game.hasPlayer(function(current) {
            return current.getEquips("yuxi").length > 0;
          });
        },
        async content(event, trigger2, player2) {
          trigger2.num++;
        }
      },
      zhibi: {
        audio: "gz_new_weidi",
        trigger: {
          player: "phaseUseBegin"
        },
        forced: true,
        noHidden: true,
        equipSkill: true,
        filter(event, player2) {
          if (!player2.hasEmptySlot(5)) {
            return false;
          }
          return game.hasPlayer(function(current) {
            return player2.canUse("zhibi", current);
          }) && !game.hasPlayer(function(current) {
            return current.getEquips("yuxi").length > 0;
          });
        },
        async content(event, trigger2, player2) {
          await player2.chooseUseTarget("\u7389\u73BA\uFF08\u4F2A\u5E1D\uFF09\uFF1A\u9009\u62E9\u77E5\u5DF1\u77E5\u5F7C\u7684\u76EE\u6807", { name: "zhibi" });
        }
      }
    }
  },
  //野吕布
  gz_wuchang: {
    audio: ["olyuyu", "ollbzhiji"],
    logAudio: () => "olyuyu",
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    forced: true,
    getIndex(event, player2) {
      if (!event.getg || !event.getl) {
        return [];
      }
      return game.filterPlayer((current) => {
        var _a;
        return current != player2 && ((_a = event.getl(current).cards2) == null ? void 0 : _a.length);
      });
    },
    filter(event, player2, name, target) {
      var _a;
      const cards = event.getg(player2);
      if (!cards.length || target.identity == "unknown") {
        return false;
      }
      return (_a = event.getl(target).cards2) == null ? void 0 : _a.containsSome(...cards);
    },
    preHidden: true,
    logTarget(_1, _2, _3, target) {
      return target;
    },
    async content(event, trigger2, player2) {
      const skill = `${event.name}_effect`, map = player2.getStorage(skill, /* @__PURE__ */ new Map()), group = event.targets[0].identity;
      player2.addTempSkill(skill);
      let num = (map.has(group) ? map.get(group) : 0) + 1;
      map.set(group, num);
      player2.setStorage(skill, map, true);
    },
    group: "gz_wuchang_draw",
    subSkill: {
      draw: {
        audio: "gz_wuchang",
        logAudio: () => "ollbzhiji",
        trigger: {
          global: ["dieAfter", "changeGroupInGuozhan", "diaohulishanAfter"]
        },
        filter(event, player2, name) {
          if (event.name == "die") {
            return event.player && !game.hasPlayer((current) => current.isFriendOf(event.player));
          }
          if (event.name == "diaohulishan") {
            return event.target && !game.hasPlayer((current) => current.isFriendOf(event.target));
          }
          let groups = event.fromGroups.reduce((groups2, group, index) => {
            if (group === "ye") {
              groups2.add(`ye${index}`);
            }
            if (!game.hasPlayer((current) => current.identity == group)) {
              groups2.add(group);
            }
            return groups2;
          }, []);
          return groups.length > 1 || game.hasPlayer((current) => !event.targets.includes(current) && current.identity == event.toGroup);
        },
        forced: true,
        async content(event, trigger2, player2) {
          const result = await player2.chooseToUse().set("openskilldialog", "###\u65E0\u5E38###\u5C06\u4E00\u5F20\u724C\u5F53\u3010\u51FA\u5176\u4E0D\u610F\u3011\u4F7F\u7528\uFF0C\u6216\u70B9\u53D6\u6D88\u6478\u4E24\u5F20\u724C").set("norestore", true).set("_backupevent", "gz_wuchang_backup").set("custom", {
            add: {},
            replace: { window() {
            } }
          }).backup("gz_wuchang_backup").forResult();
          if (!(result == null ? void 0 : result.bool)) {
            await player2.draw(2);
          }
        }
      },
      backup: {
        audio: "gz_wuchang",
        logAudio: () => "ollbzhiji",
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        position: "hes",
        viewAs: {
          name: "chuqibuyi"
        },
        popname: true,
        prompt: "\u5C06\u4E00\u5F20\u724C\u5F53\u51FA\u5176\u4E0D\u610F\u4F7F\u7528",
        check(card) {
          return 7 - get.value(card);
        }
      },
      effect: {
        intro: {
          markcount: () => null,
          content(storage, player2) {
            if (!storage) {
              return "\u672A\u53D1\u52A8\u8FC7\u3010\u65E0\u5E38\u3011";
            }
            let list = [];
            storage.forEach((num, group) => {
              if (num > 0) {
                list.push(`\u5BF9${get.translation(group)}\u52BF\u529B\u9020\u6210\u7684\u4F24\u5BB3+${num}`);
              }
            });
            return list.join("<br>");
          }
        },
        onremove: true,
        charlotte: true,
        trigger: {
          source: "damageBegin1"
        },
        audio: "gz_wuchang",
        logAudio: () => "olyuyu",
        filter(event, player2) {
          const map = player2.getStorage("gz_wuchang_effect", /* @__PURE__ */ new Map()), group = event.player.identity;
          return group != "unknown" && map.has(group) && typeof map.get(group) == "number";
        },
        forced: true,
        async content(event, trigger2, player2) {
          const map = player2.getStorage("gz_wuchang_effect", /* @__PURE__ */ new Map()), group = trigger2.player.identity;
          trigger2.num += map.get(group);
        }
      }
    }
  },
  gz_liyu: {
    audio: ["sbwushuang", "sbliyu"],
    logAudio: () => ["sbliyu"],
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player2) {
      return game.hasPlayer((current) => current.countGainableCards(player2, "ej"));
    },
    preHidden: true,
    async cost(event, trigger2, player2) {
      event.result = await player2.chooseTarget(`###${get.prompt(event.skill)}###\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u573A\u4E0A\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u6478\u4E00\u5F20\u724C`, (card, player3, target) => {
        return target.countGainableCards(player3, "ej");
      }).set("ai", (target) => {
        const player3 = get.player();
        const eff = (name) => get.effect(target, { name }, player3, player3);
        return eff("shunshou") + eff("draw");
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger2, player2) {
      const target = event.targets[0];
      await player2.gainPlayerCard(target, "ej", true);
      await target.draw();
    },
    locked: false,
    mod: {
      cardUsable(card, player2, num) {
        if (card.name == "sha" && player2.countCards("e")) {
          return num + player2.countCards("e");
        }
      }
    },
    group: "gz_liyu_wushuang",
    subSkill: {
      wushuang: {
        audio: "gz_liyu",
        logAudio: () => ["sbwushuang"],
        trigger: {
          player: "useCardToPlayered"
        },
        forced: true,
        locked: false,
        filter(event, player2) {
          if (!player2.countCards("e")) {
            return false;
          }
          return event.card.name == "sha" && !event.getParent().directHit.includes(event.target);
        },
        logTarget: "target",
        async content(event, trigger2, player2) {
          const id = trigger2.target.playerid;
          const map = trigger2.getParent().customArgs;
          if (!map[id]) {
            map[id] = {};
          }
          if (typeof map[id].shanRequired != "number") {
            map[id].shanRequired = 1;
          }
          const num = Math.max(0, player2.countCards("e") - 1);
          map[id].shanRequired += num;
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player2, tag, arg) {
            if (arg.card.name != "sha" || arg.target.countCards("h", "shan") > 1) {
              return false;
            }
          }
        }
      }
    }
  },
  //野魏延
  gz_new_kuanggu: {
    audio: "potkuanggu_pot_weiyan_achieve",
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    getIndex(event) {
      return event.num || 0;
    },
    frequent: true,
    async content(event, trigger2, player2) {
      await player2.draw();
    },
    locked: false,
    mod: {
      selectTarget(card, player2, range) {
        if (range[1] == -1 || !get.is.damageCard(card)) {
          return;
        }
        let info = lib.card[card.name];
        if (!info || info.notarget || info.selectTarget != 1) {
          return;
        }
        let num = player2.getDamagedHp() + 1;
        range[1] += num;
      }
    }
  },
  //蛋神
  gz_gongao: {
    audio: "gongao",
    trigger: {
      player: "phaseZhunbeiBegin",
      global: "die"
    },
    forced: true,
    filter(event, player2) {
      if (event.name == "die") {
        return event.player != player2;
      }
      return player2.countCards("h") < player2.maxHp;
    },
    async content(event, trigger2, player2) {
      if (trigger2.name == "die") {
        await player2.gainMaxHp();
        await player2.recover();
      } else {
        await player2.drawTo(player2.maxHp);
      }
    },
    ai: {
      threaten: 114514
    }
  },
  //辛宪英
  gz_caishi: {
    audio: "caishi",
    trigger: { player: "phaseDrawEnd" },
    async cost(event, trigger2, player2) {
      const choices = [];
      const choiceList = ["\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+2", "\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u4E0D\u80FD\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C"];
      choices.push("\u9009\u9879\u4E00");
      if (player2.isDamaged()) {
        choices.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
      }
      const result = await player2.chooseControl(choices, "cancel2").set("choiceList", choiceList).set("prompt", get.prompt(event.skill)).set("ai", () => {
        return get.event().choice;
      }).set(
        "choice",
        (() => {
          if (player2.isDamaged()) {
            if (player2.countCards("h", "tao")) {
              return 0;
            }
            if (player2.hp < 2) {
              return 1;
            }
            if (!game.hasPlayer((current) => {
              if (get.attitude(player2, current) >= 0) {
                return false;
              }
              return player2.countCards("h", (card) => {
                return player2.canUse(card, current) && get.effect(current, card, player2, player2) > 0;
              }) >= player2.getHandcardLimit();
            })) {
              return 1;
            }
            return 0;
          }
          return 0;
        })()
      ).forResult();
      event.result = {
        bool: (result == null ? void 0 : result.control) !== "cancel2",
        cost_data: result == null ? void 0 : result.index
      };
    },
    async content(event, trigger2, player2) {
      const index = event.cost_data;
      if (index == 0) {
        player2.addTempSkill(event.name + "_effect");
        player2.addMark(event.name + "_effect", 2, false);
      } else if (index == 1) {
        await player2.recover();
        player2.addTempSkill(event.name + "_buff");
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        markimage: "image/card/handcard.png",
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" },
        mod: {
          maxHandcard(player2, num) {
            return num + player2.countMark("gz_caishi_effect");
          }
        }
      },
      buff: {
        charlotte: true,
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C" },
        mod: {
          playerEnabled(card, player2, target) {
            if (player2 != target) {
              return false;
            }
          }
        }
      }
    }
  },
  //关银屏
  gz_huxiao: {
    audio: "huxiao",
    trigger: {
      source: "damageSource"
    },
    forced: true,
    filter(event, player2) {
      if (event._notrigger.includes(event.player) || !event.player.isIn()) {
        return false;
      }
      return event.hasNature("fire");
    },
    logTarget: "player",
    async content(event, trigger2, player2) {
      const target = trigger2.player;
      await target.draw();
      player2.addTempSkill("gz_huxiao_effect");
      const map = player2.getStorage("gz_huxiao_effect", /* @__PURE__ */ new Map());
      map.set(target, 3);
      player2.setStorage("gz_huxiao_effect", map);
    },
    subSkill: {
      effect: {
        onremove: true,
        charlotte: true,
        mark: true,
        intro: {
          markcount: () => null,
          content(storage, player2) {
            var _a, _b;
            const map = player2.getStorage("gz_huxiao_effect", /* @__PURE__ */ new Map()), list = [];
            for (let i of map) {
              if (((_b = (_a = i[0]) == null ? void 0 : _a.isIn) == null ? void 0 : _b.call(_a)) && i[1] > 0) {
                list.add(`${get.translation(i[0])} \u5269\u4F59${i[1]}\u6B21`);
              }
            }
            if (!list.length) {
              return "\u65E0\u5269\u4F59\u6B21\u6570";
            }
            return list.join("<br>");
          }
        },
        trigger: {
          player: "useCardToPlayer"
        },
        filter(event, player2) {
          const map = player2.getStorage("gz_huxiao_effect", /* @__PURE__ */ new Map());
          return map.has(event.target);
        },
        async cost(event, trigger2, player2) {
          const map = player2.getStorage(event.skill, /* @__PURE__ */ new Map());
          map.set(trigger2.target, map.get(trigger2.target) - 1);
          player2.setStorage(event.skill, map);
          if (!map.some((num, current) => num > 0)) {
            player2.unmarkSkill(event.skill);
          }
          event.result = {
            bool: true,
            skill_popup: false
          };
        },
        async content(event, trigger2, player2) {
          if (trigger2.getParent().addCount !== false) {
            trigger2.getParent().addCount = false;
            player2.getStat().card[trigger2.card.name]--;
          }
        },
        mod: {
          cardUsableTarget(card, player2, target) {
            const map = player2.getStorage("gz_huxiao_effect", /* @__PURE__ */ new Map());
            if (map.has(target) && map.get(target) > 0) {
              return true;
            }
          }
        }
      }
    }
  },
  //张璇
  gz_tongli: {
    audio: "tongli",
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player2) {
      var _a;
      if (!((_a = get.info("gz_tongli")) == null ? void 0 : _a.filterx(event)) || get.tag(event.card, "norepeat")) {
        return false;
      }
      return event.isFirstTarget && player2.countCards("h");
    },
    filterx(event) {
      if (event.targets.length == 0) {
        return false;
      }
      var type = get.type(event.card);
      if (type != "basic" && type != "trick") {
        return false;
      }
      return true;
    },
    usable: 1,
    check(event, player2) {
      var _a, _b;
      return ((_b = (_a = player2.getCards("h").map((card) => get.color(card))) == null ? void 0 : _a.toUniqued()) == null ? void 0 : _b.length) == 1;
    },
    preHidden: true,
    async content(event, trigger2, player2) {
      var _a, _b, _c;
      await player2.showHandcards();
      if (((_b = (_a = player2.getCards("h").map((card) => get.color(card))) == null ? void 0 : _a.toUniqued()) == null ? void 0 : _b.length) != 1) {
        return;
      }
      if (!((_c = get.info("gz_tongli")) == null ? void 0 : _c.filterx(trigger2))) {
        return;
      }
      trigger2.getParent().effectCount++;
      game.log(trigger2.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
    }
  },
  gz_shezang: {
    audio: "shezang",
    trigger: {
      player: "dying"
    },
    frequent: true,
    filter(event, player2) {
      return game.getAllGlobalHistory("everything", (evt) => {
        return evt.name == "dying" && evt.player == player2;
      }).indexOf(event) == 0;
    },
    async content(event, trigger2, player2) {
      await player2.draw(4);
    }
  },
  //关索
  gz_zhengnan: {
    audio: "zhengnan",
    trigger: { global: "dieAfter" },
    frequent: true,
    async content(event, trigger2, player2) {
      await player2.draw(3);
      const list = lib.skill.gz_zhengnan.derivation.filter((skill) => !player2.hasSkill(skill, null, false, false));
      if (list.length > 0) {
        const result = list.length > 1 ? await player2.chooseControl(list).set("prompt", "\u9009\u62E9\u83B7\u5F97\u4E00\u9879\u6280\u80FD").set("ai", function() {
          const controls = get.event().controls;
          if (controls.includes("gzdangxian")) {
            return "gzdangxian";
          }
          return controls[0];
        }).forResult() : { control: list[0] };
        if (result.control) {
          await player2.addSkills(result.control);
        }
      }
    },
    ai: { threaten: 2 },
    derivation: ["gz_wusheng", "gzdangxian", "gz_zhiman"]
  },
  //曹婴
  gz_lingren: {
    audio: "xinfu_lingren",
    trigger: { player: "useCardToPlayered" },
    filter(event, player2) {
      var _a;
      if (!event.isFirstTarget || !get.is.damageCard(event.card)) {
        return false;
      }
      return (_a = event.targets) == null ? void 0 : _a.some((target) => target.countCards("h") <= player2.countCards("h"));
    },
    preHidden: true,
    usable: 1,
    async cost(event, trigger2, player2) {
      var _a;
      const targets = (_a = trigger2.targets) == null ? void 0 : _a.filter((target) => target.countCards("h") <= player2.countCards("h"));
      if (targets.length > 1) {
        event.result = await player2.chooseTarget(get.prompt2(event.skill), (card, player3, target) => {
          return get.event().targetx.includes(target);
        }).set("targetx", targets).set("ai", (target) => {
          return 10 - get.attitude(get.player(), target);
        }).setHiddenSkill(event.skill).forResult();
      } else {
        event.result = await player2.chooseBool(get.prompt2(event.skill, targets)).setHiddenSkill(event.skill).forResult();
        event.result.targets = targets;
      }
    },
    async content(event, trigger2, player2) {
      var _a, _b, _c, _d;
      const target = event.targets[0];
      const result = await player2.chooseBool(`\u4EE4${get.translation(trigger2.card)}\u5BF9${get.translation(target)}\u9020\u6210\u7684\u4F24\u5BB3+1\uFF0C\u6216\u70B9\u53D6\u6D88\u6478\u4E24\u5F20\u724C`).set(
        "choice",
        (() => {
          if (get.damageEffect(target, player2, player2) <= 0) {
            return false;
          }
          return Math.random() > 0.6;
        })()
      ).forResult();
      if (result.bool) {
        const map = (_a = trigger2.getParent()) == null ? void 0 : _a.customArgs;
        const id = target.playerid;
        (_b = map[id]) != null ? _b : map[id] = {};
        (_d = (_c = map[id]).extraDamage) != null ? _d : _c.extraDamage = 0;
        map[id].extraDamage++;
      } else {
        await player2.draw(2);
      }
    }
  },
  gz_fujian: {
    audio: "xinfu_fujian",
    trigger: {
      player: ["phaseZhunbeiBegin", "phaseJieshuBegin"]
    },
    filter(event, player2) {
      const card = new lib.element.VCard({ name: "zhibi", isCard: true });
      return game.hasPlayer((current) => current != player2 && player2.canUse(card, current) && current.countCards("h") <= player2.countCards("h"));
    },
    preHidden: true,
    async cost(event, trigger2, player2) {
      event.result = await player2.chooseTarget(get.prompt2(event.skill), (cardx, player3, target) => {
        const card = new lib.element.VCard({ name: "zhibi", isCard: true });
        return target != player3 && player3.canUse(card, target) && target.countCards("h") <= player3.countCards("h");
      }).set("ai", (target) => {
        const card = new lib.element.VCard({ name: "zhibi", isCard: true }), player3 = get.player();
        return get.effect(target, card, player3, player3);
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger2, player2) {
      const card = new lib.element.VCard({ name: "zhibi", isCard: true });
      await player2.useCard(card, event.targets);
    }
  },
  //鲁芝
  gz_qingzhong: {
    audio: "qingzhong",
    trigger: { player: "phaseUseBegin" },
    check(event, player2) {
      if (game.hasPlayer(function(current) {
        return current != player2 && current.isMinHandcard() && get.attitude(player2, current) > 0;
      })) {
        return true;
      }
      if (player2.countCards("h") <= 2) {
        return true;
      }
      return false;
    },
    preHidden: true,
    async content(event, trigger2, player2) {
      await player2.draw(2);
      player2.when("phaseUseEnd").filter((evt) => evt == trigger2).step(async (event2, trigger3, player3) => {
        const targets = game.filterPlayer((current) => {
          if (!current.isMinHandcard() || current == player3) {
            return false;
          }
          return player3.isFriendOf(current) || current.isUnseen();
        });
        if (!(targets == null ? void 0 : targets.length)) {
          return;
        }
        const result = targets.length > 1 ? await player3.chooseTarget("\u6E05\u5FE0\uFF1A\u4E0E\u4E00\u540D\u624B\u724C\u6570\u6700\u5C11\u4E14\u548C\u4F60\u52BF\u529B\u76F8\u540C\u6216\u672A\u786E\u5B9A\u52BF\u529B\u7684\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u624B\u724C", true, (card, player4, current) => {
          if (!current.isMinHandcard() || current == player4) {
            return false;
          }
          return player4.isFriendOf(current) || current.isUnseen();
        }).set("ai", (target) => {
          return get.attitude(get.player(), target);
        }).forResult() : {
          bool: true,
          targets
        };
        if (result == null ? void 0 : result.bool) {
          const [target] = result.targets;
          player3.logSkill("gz_qingzhong", [target]);
          await player3.swapHandcards(target);
        }
      });
    }
  },
  gz_weijing: {
    audio: "weijing",
    enable: "chooseToUse",
    filter(event, player2) {
      if (event.type == "wuxie" || !player2.countCards("hes") || player2.hasSkill("gz_weijing_used")) {
        return false;
      }
      for (let name of lib.inpile) {
        if (name != "sha" && name != "shan") {
          continue;
        }
        if (event.filterCard(get.autoViewAs({ name }, "unsure"), player2, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player2) {
        let list = [];
        for (var name of lib.inpile) {
          if (name != "sha" && name != "shan") {
            continue;
          }
          if (event.filterCard(get.autoViewAs({ name }, "unsure"), player2, event)) {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        const dialog = ui.create.dialog("\u536B\u5883", [list, "vcard"], "hidden");
        dialog.direct = true;
        return dialog;
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        let player2 = _status.event.player, card = { name: button.link[2], nature: button.link[3] };
        return player2.getUseValue(card, null, true);
      },
      backup(links, player2) {
        return {
          audio: "gz_weijing",
          viewAs: {
            name: links[0][2]
          },
          filterCard: true,
          position: "hes",
          popname: true,
          check(card) {
            return 6 / Math.max(1, get.value(card));
          },
          async precontent(event, trigger2, player3) {
            player3.addTempSkill("gz_weijing_used", "roundEnd");
          }
        };
      },
      prompt(links, player2) {
        const card = links[0][2];
        return `\u5C06\u4E00\u5F20\u724C\u5F53\u505A${get.translation(card)}\u4F7F\u7528`;
      }
    },
    hiddenCard(player2, name) {
      if (name != "sha" && name != "shan") {
        return false;
      }
      return player2.countCards("hes") && !player2.hasSkill("gz_weijing_used");
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player2, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        return lib.skill.gz_weijing.hiddenCard(player2, tag == "respondSha" ? "sha" : "shan");
      },
      order: 9,
      result: {
        player(player2) {
          if (_status.event.dying) {
            return get.attitude(player2, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      backup: {},
      used: {
        charlotte: true
      }
    }
  },
  //张星彩
  gz_qiangwu: {
    enable: "phaseUse",
    usable: 1,
    audio: "qiangwu",
    async content(event, trigger2, player2) {
      const result = await player2.judge((card) => 1 / get.number(card)).forResult();
      if (typeof result.number == "number") {
        for (let eff of ["limit", "distance"]) {
          const skill = `${event.name}_${eff}`;
          player2.addTempSkill(skill);
          player2.setStorage(skill, result.number);
          player2.addTip(skill, `${eff == "limit" ? "\u4E0D\u8BA1\u6B21\u6570 >" : "\u65E0\u89C6\u8DDD\u79BB <"}${result.number}`);
        }
      }
    },
    subSkill: {
      limit: {
        trigger: {
          player: "useCard1"
        },
        onremove(player2, skill) {
          player2.removeTip(skill);
          player2.setStorage(skill);
        },
        filter(event, player2) {
          var _a;
          if (((_a = event.card) == null ? void 0 : _a.name) != "sha") {
            return false;
          }
          const num = get.number(event.card);
          return typeof num == "number" && num > player2.getStorage("gz_qiangwu_limit", 13);
        },
        charlotte: true,
        direct: true,
        async content(event, trigger2, player2) {
          if (trigger2.addCount !== false) {
            trigger2.addCount = false;
            player2.getStat().card.sha--;
          }
          player2.removeSkill(event.name);
        },
        locked: false,
        mod: {
          cardUsable(card, player2) {
            if (card.name == "sha") {
              const num = get.number(card);
              if (num == "unsure" || num > player2.getStorage("gz_qiangwu_limit", 13)) {
                return true;
              }
            }
          }
        }
      },
      distance: {
        trigger: {
          player: "useCard1"
        },
        onremove(player2, skill) {
          player2.removeTip(skill);
          player2.setStorage(skill);
        },
        filter(event, player2) {
          var _a;
          if (((_a = event.card) == null ? void 0 : _a.name) != "sha") {
            return false;
          }
          const num = get.number(event.card);
          return typeof num == "number" && num < player2.getStorage("gz_qiangwu_distance", 1);
        },
        charlotte: true,
        direct: true,
        async content(event, trigger2, player2) {
          player2.removeSkill(event.name);
        },
        locked: false,
        mod: {
          targetInRange(card, player2) {
            if (card.name == "sha") {
              const num = get.number(card);
              if (num == "unsure" || num < player2.getStorage("gz_qiangwu_distance", 1)) {
                return true;
              }
            }
          }
        }
      }
    },
    ai: {
      order: 11,
      result: {
        player: 1
      }
    }
  },
  //高览
  gz_jungong: {
    audio: "spjungong",
    enable: "phaseUse",
    usable: 1,
    filter(event, player2) {
      var num = player2.countMark("spjungong_used");
      return num < player2.hp || num <= player2.countCards("he");
    },
    filterTarget(card, player2, target) {
      return target != player2 && player2.canUse("sha", target, false);
    },
    filterCard: true,
    position: "he",
    selectCard() {
      var player2 = _status.event.player, num = player2.countMark("spjungong_used") + 1;
      if (ui.selected.cards.length || num > player2.hp) {
        return num;
      }
      return [0, num];
    },
    check(card) {
      return 6 - get.value(card);
    },
    prompt() {
      var player2 = _status.event.player, num = get.cnNumber(player2.countMark("spjungong_used") + 1);
      return "\u5F03\u7F6E" + num + "\u5F20\u724C\u6216\u5931\u53BB" + num + "\u70B9\u4F53\u529B\uFF0C\u89C6\u4E3A\u4F7F\u7528\u6740";
    },
    async content(event, trigger2, player2) {
      const { cards, target } = event;
      if (!cards.length) {
        await player2.loseHp();
      }
      await player2.useCard({ name: "sha", isCard: true }, target, false);
    },
    ai: {
      order(item, player2) {
        return get.order({ name: "sha" }, player2) + 1;
      },
      result: {
        target(player2, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          return get.effect(target, { name: "sha" }, player2, target);
        }
      }
    }
  },
  gz_dengli: {
    audio: "spdengli",
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    frequent: true,
    filter(event, player2, name) {
      var _a;
      if (event.card.name != "sha" || name == "useCardToPlayered" && ((_a = event.targets) == null ? void 0 : _a.length) != 1) {
        return false;
      }
      return event.player.hp == event.target.hp;
    },
    async content(event, trigger2, player2) {
      await player2.draw();
    },
    ai: {
      effect: {
        player_use(card, player2, target) {
          var hp = player2.hp, evt = _status.event;
          if (evt.name == "chooseToUse" && evt.player == player2 && evt.skill == "gz_jungong" && !ui.selected.cards.length) {
            hp--;
          }
          if (card && card.name == "sha" && hp == target.hp) {
            return [1, 0.3];
          }
        },
        target_use(card, player2, target) {
          if (card && card.name == "sha" && player2.hp == target.hp) {
            return [1, 0.3];
          }
        }
      }
    }
  },
  //双势力文鸯
  gz_quedi: {
    audio: ["dbquedi1.mp3", "dbquedi2.mp3", "dbchoujue1.mp3", "dbchoujue2.mp3"],
    logAudio: () => "dbquedi",
    trigger: { player: "useCardToPlayer" },
    filter(event, player2) {
      const { card, targets, target } = event;
      return ["sha", "juedou"].includes(card.name) && targets.length == 1 && (target.countGainableCards(player2, "h") > 0 || player2.hasCard((card2) => {
        return _status.connectMode || get.type(card2, null, player2) == "basic" && lib.filter.cardDiscardable(card2, player2, "gz_quedi");
      }, "h"));
    },
    async cost(event, trigger2, player2) {
      const { target } = trigger2;
      const list = [];
      if (target.countGainableCards(player2, "h") > 0) {
        list.push("\u9009\u9879\u4E00");
      }
      if (player2.hasCard((card) => get.type(card, null, player2) == "basic" && lib.filter.cardDiscardable(card, player2, "dbquedi"), "h")) {
        list.push("\u9009\u9879\u4E8C");
      }
      list.push("cancel2");
      const { control } = await player2.chooseControl(list).set("choiceList", [`\u83B7\u5F97${get.translation(target)}\u7684\u4E00\u5F20\u624B\u724C`, `\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\u5E76\u4EE4${get.translation(trigger2.card)}\u4F24\u5BB3+1`]).set("prompt", get.prompt(event.skill, target)).set("ai", () => {
        const evt = _status.event.getTrigger(), player3 = evt.player, target2 = evt.target, card = evt.card;
        if (get.attitude(player3, target2) > 0) {
          return "cancel2";
        }
        const bool1 = target2.countGainableCards(player3, "h") > 0;
        const bool2 = player3.hasCard((cardx) => {
          return get.type(cardx, null, player3) == "basic" && lib.filter.cardDiscardable(cardx, player3, "dbquedi") && get.value(card, player3) < 5;
        }, "h") && !target2.hasSkillTag("filterDamage", null, {
          player: player3,
          card
        });
        if (bool1) {
          return "\u9009\u9879\u4E00";
        }
        if (bool2) {
          return "\u9009\u9879\u4E8C";
        }
        return "cancel2";
      }).forResult();
      event.result = {
        bool: control != "cancel2",
        cost_data: control
      };
    },
    logTarget: "target",
    async content(event, trigger2, player2) {
      const { cost_data: control } = event, { target } = trigger2;
      if (["\u9009\u9879\u4E00", "\u80CC\u6C34\uFF01"].includes(control) && target.countGainableCards(player2, "h") > 0) {
        await player2.gainPlayerCard(target, true, "h");
      }
      if (["\u9009\u9879\u4E8C", "\u80CC\u6C34\uFF01"].includes(control) && player2.hasCard((card) => get.type(card, null, player2) == "basic" && lib.filter.cardDiscardable(card, player2, "dbquedi"), "h")) {
        const { bool } = await player2.chooseToDiscard("h", "\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C", { type: "basic" }, true).forResult();
        if (bool) {
          trigger2.getParent().baseDamage++;
        }
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player2, tag, arg) {
        if (tag !== "directHit_ai" || !arg || !arg.card || !arg.target || arg.card.name != "sha" && arg.card.name != "juedou") {
          return false;
        }
        if (arg.target.countCards("h") == 1 && (arg.card.name != "sha" || !arg.target.hasSkillTag("freeShan", false, {
          player: player2,
          card: arg.card,
          type: "use"
        }) || player2.hasSkillTag("unequip", false, {
          name: arg.card ? arg.card.name : null,
          target: arg.target,
          card: arg.card
        }) || player2.hasSkillTag("unequip_ai", false, {
          name: arg.card ? arg.card.name : null,
          target: arg.target,
          card: arg.card
        }))) {
          return true;
        }
        return false;
      }
    },
    group: "gz_quedi_choujue",
    subSkill: {
      choujue: {
        logAudio: () => "dbchoujue",
        trigger: { source: "dieAfter" },
        prompt2: "\u4EA4\u6362\u4E3B\u526F\u5C06",
        async content(event, trigger2, player2) {
          await player2.showCharacter(2);
          game.broadcastAll(
            (player3, name1, name2) => {
              player3.name = name2;
              player3.sex = get.character(name2).sex;
              player3.smoothAvatar(false);
              player3.name1 = name2;
              player3.skin.name = name2;
              player3.node.avatar.setBackground(name2, "character");
              player3.node.name.innerHTML = get.slimName(name2);
              player3.smoothAvatar(true);
              player3.name2 = name1;
              player3.skin.name2 = name1;
              player3.node.avatar2.setBackground(name1, "character");
              player3.node.name2.innerHTML = get.slimName(name1);
            },
            player2,
            player2.name1,
            player2.name2
          );
          player2.update();
          player2.getSkills(null, false, false).forEach((skill) => {
            const info = get.info(skill);
            if ((info == null ? void 0 : info.viceSkill) && player2.checkViceSkill(skill)) {
              player2.restoreSkill(skill);
            }
            if ((info == null ? void 0 : info.mainSkill) && player2.checkMainSkill(skill)) {
              player2.restoreSkill(skill);
            }
          });
          game.log(player2, "\u4EA4\u6362\u4E86\u4E3B\u526F\u5C06");
        }
      }
    }
  },
  gz_zhuifeng: {
    mainSkill: true,
    init(player2, skill) {
      player2.checkMainSkill(skill);
    },
    audio: "dbzhuifeng",
    enable: "phaseUse",
    usable: 1,
    viewAs: {
      name: "juedou",
      isCard: true
    },
    selectCard: -1,
    filterCard: () => false
  },
  gz_chongjian: {
    viceSkill: true,
    init(player2, skill) {
      player2.checkViceSkill(skill);
    },
    audio: "dbchongjian",
    hiddenCard(player2, name) {
      if ((name == "sha" || name == "jiu") && player2.hasCard(function(card) {
        return get.type(card) == "equip";
      }, "hes")) {
        return true;
      }
      return false;
    },
    enable: "chooseToUse",
    filter(event, player2) {
      return player2.hasCard(function(card) {
        return get.type(card) == "equip";
      }, "hes") && (event.filterCard({ name: "sha", storage: { gzchongjian: true } }, player2, event) || event.filterCard({ name: "jiu", storage: { gzchongjian: true } }, player2, event));
    },
    locked: false,
    mod: {
      cardUsable(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.gzchongjian) {
          return Infinity;
        }
      }
    },
    chooseButton: {
      dialog() {
        let list = [];
        list.push(["\u57FA\u672C", "", "sha"]);
        for (var i of lib.inpile_nature) {
          list.push(["\u57FA\u672C", "", "sha", i]);
        }
        list.push(["\u57FA\u672C", "", "jiu"]);
        return ui.create.dialog("\u51B2\u575A", [list, "vcard"]);
      },
      filter(button, player2) {
        let evt = _status.event.getParent();
        return evt.filterCard({ name: button.link[2], nature: button.link[3], storage: { gzchongjian: true } }, player2, evt);
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        let player2 = _status.event.player;
        if (button.link[2] == "jiu" && (player2.hasCard(function(card) {
          return get.name(card) == "sha";
        }, "hs") || player2.countCards("hes", function(card) {
          if (get.type(card) != "equip") {
            return false;
          }
          if (get.position(card) == "e") {
            if (player2.hasSkillTag("noe")) {
              return 10 - get.value(card) > 0;
            }
            var sub = get.subtype(card);
            if (player2.hasCard(function(card2) {
              return get.subtype(card2) == sub && player2.canUse(card2, player2) && get.effect(player2, card2, player2, player2) > 0;
            }, "hs")) {
              return 10 - get.value(card) > 0;
            }
          }
          return 5 - get.value(card) > 0;
        }) > 1)) {
          return player2.getUseValue({ name: "jiu" }) * 4;
        }
        return player2.getUseValue({ name: button.link[2], nature: button.link[3], storage: { gzchongjian: true } }, false);
      },
      backup(links, player2) {
        return {
          audio: "gz_chongjian",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { gzchongjian: true }
          },
          filterCard: { type: "equip" },
          position: "hes",
          popname: true,
          async precontent(event, trigger2, player3) {
            event.getParent().addCount = false;
          },
          check(card) {
            var player3 = _status.event.player;
            if (get.position(card) == "e") {
              if (player3.hasSkillTag("noe")) {
                return 10 - get.value(card);
              }
              var sub = get.subtype(card);
              if (player3.hasCard(function(card2) {
                return get.subtype(card2) == sub && player3.canUse(card2, player3) && get.effect(player3, card2, player3, player3) > 0;
              }, "hs")) {
                return 10 - get.value(card);
              }
            }
            return 5 - get.value(card);
          }
        };
      },
      prompt(links) {
        return "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u505A" + (links[0][3] ? get.translation(links[0][3]) : "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    ai: {
      respondSha: true,
      skillTagFilter(player2, tag, arg) {
        return player2.hasCard({ type: "equip" }, "hes");
      },
      order(item, player2) {
        if (_status.event.type != "phase") {
          return 1;
        }
        var player2 = _status.event.player;
        if (player2.hasCard(function(card) {
          if (get.value(card, player2) < 0) {
            return true;
          }
          var sub = get.subtype(card);
          return player2.hasCard(function(card2) {
            return get.subtype(card2) == sub && player2.canUse(card2, player2) && get.effect(player2, card2, player2, player2) > 0;
          }, "hs") > 0;
        }, "e")) {
          return 10;
        }
        if (player2.countCards("hs", "sha") || player2.countCards("he", function(card) {
          return get.type(card) == "equip" && get.value(card, player2) < 5;
        }) > 1) {
          return get.order({ name: "jiu" }) - 0.1;
        }
        return get.order({ name: "sha" }) - 0.1;
      },
      result: { player: 1 }
    },
    subSkill: {
      backup: {}
    }
  }
};
export {
  wushuang_default as default
};
