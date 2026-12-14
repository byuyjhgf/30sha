import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //雁翎孙策 by WeiqiaoCode
  ylyg_jiang: {
    trigger: { global: "useCardToPlayered" },
    frequent: true,
    locked: false,
    filter(event, player) {
      var _a, _b, _c;
      if (!(((_a = event.card) == null ? void 0 : _a.name) === "juedou" || ((_b = event.card) == null ? void 0 : _b.name) === "sha" && get.color(event.card) === "red")) {
        return false;
      }
      if (!event.isFirstTarget) {
        return false;
      }
      return (_c = event.player) == null ? void 0 : _c.isIn();
    },
    prompt2(event, player) {
      return event.player === player ? "\u4F60\u6478\u4E24\u5F20\u724C" : `\u4F60\u4E0E${get.translation(event.player)}\u5404\u6478\u4E00\u5F20\u724C`;
    },
    async content(event, trigger, player) {
      if (trigger.player === player) {
        await player.draw(2);
      } else {
        await game.asyncDraw([trigger.player, player]);
      }
    },
    mod: {
      cardname(card, player, name) {
        if (get.number(card, player) === 13) {
          return "sha";
        }
      }
    }
  },
  ylyg_hunzi: {
    juexingji: true,
    skillAnimation: true,
    animationColor: "wood",
    derivation: ["reyingzi", "yinghun"],
    trigger: { player: "changeHp" },
    forced: true,
    filter(event, player) {
      return player.hp === 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.addSkills(["reyingzi", "yinghun"]);
    },
    ai: {
      maixie: true,
      threaten(player, target) {
        return target.hp === 1 ? 2 : 0.5;
      }
    }
  },
  ylyg_zhiba: {
    zhuSkill: true,
    trigger: { global: "phaseZhunbeiBegin" },
    direct: true,
    filter(event, player) {
      const current = event.player;
      return player.hasZhuSkill("ylyg_zhiba") && current.group === "wu" && current.countCards("h") > 0 && game.hasPlayer((target) => target !== current && current.canCompare(target));
    },
    async content(event, trigger, player) {
      var _a;
      const current = trigger.player;
      const currentName = current === player ? "\u4F60" : get.translation(current);
      const choose = await player.chooseTarget({
        prompt: `\u5236\u9738\uFF1A\u4F60\u53EF\u4EE5\u4EE4${currentName}\u4E0E\u53E6\u4E00\u540D\u89D2\u8272\u62FC\u70B9`,
        filterTarget(card, player2, target2) {
          const current2 = get.event().current;
          return target2 !== current2 && current2.canCompare(target2);
        },
        ai(target2) {
          const current2 = get.event().current;
          return get.attitude(get.player(), current2) * get.effect(target2, { name: "juedou" }, current2, get.player());
        },
        current
      }).forResult();
      if (!choose.bool || !((_a = choose.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = choose.targets[0];
      if (!current.isIn() || !target.isIn() || !current.canCompare(target)) {
        return;
      }
      player.logSkill(event.name, [current, target]);
      const result = await current.chooseToCompare(target).forResult();
      if (result.bool && current.isIn() && target.isIn()) {
        const duel = { name: "juedou", isCard: true };
        if (current.canUse(duel, target)) {
          await current.useCard(duel, target);
        }
      }
    }
  },
  //雁翎蔡文姬 by WeiqiaoCode
  ylyg_duanchang: {
    locked: true,
    trigger: { player: "die" },
    forced: true,
    forceDie: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event) {
      var _a;
      return (_a = event.source) == null ? void 0 : _a.isIn();
    },
    logTarget: "source",
    async content(event, trigger, player) {
      const source = trigger.source;
      const result = await player.chooseControl("\u5931\u53BB\u6240\u6709\u6280\u80FD", "\u5F03\u7F6E\u6240\u6709\u724C").set("prompt", `\u65AD\u80A0\uFF1A\u4EE4${get.translation(source)}\u6267\u884C\u4E00\u9879`).set("forceDie", true).set("ai", () => source.countCards("hej") > 3 ? "\u5F03\u7F6E\u6240\u6709\u724C" : "\u5931\u53BB\u6240\u6709\u6280\u80FD").forResult();
      if (result.control === "\u5F03\u7F6E\u6240\u6709\u724C") {
        const cards = source.getCards("hej");
        if (cards.length) {
          await source.discard(cards);
        }
      } else {
        source.clearSkills();
      }
    },
    ai: {
      maixie_defend: true,
      threaten(player, target) {
        return target.hp === 1 ? 0.2 : 1.5;
      }
    }
  },
  ylyg_beige: {
    trigger: { global: "damageEnd" },
    filter(event, player) {
      var _a, _b, _c;
      return ((_a = event.card) == null ? void 0 : _a.name) === "sha" && ((_b = event.source) == null ? void 0 : _b.isIn()) && ((_c = event.player) == null ? void 0 : _c.isIn()) && player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseToDiscard({
        position: "he",
        prompt: get.prompt2(event.skill, trigger.player),
        ai(card) {
          var _a, _b;
          const victim = ((_b = (_a = trigger.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.ylyg_quzhong) ? trigger.source : trigger.player;
          return get.attitude(player, victim) > 0 ? 8 - get.value(card) : 0;
        }
      }).forResult();
      event.result = result;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const swapped = ((_b = (_a = trigger.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.ylyg_quzhong) === true;
      const victim = swapped ? trigger.source : trigger.player;
      const source = swapped ? trigger.player : trigger.source;
      const result = await victim.judge().forResult();
      switch (result.suit) {
        case "heart":
          await victim.recover(trigger.num);
          break;
        case "diamond":
          await victim.draw(3);
          break;
        case "club":
          await source.chooseToDiscard({ position: "he", selectCard: 2, forced: true });
          break;
        case "spade":
          await source.turnOver();
          break;
      }
      player.markAuto(event.name, [result.suit]);
      const suits = player.getStorage(event.name);
      if (["heart", "diamond", "club", "spade"].every((suit) => suits.includes(suit))) {
        await player.addSkills("ylyg_quzhong");
      }
    },
    mark: true,
    marktext: "\u6B4C",
    intro: {
      markcount(storage) {
        const suits = [
          ["heart", "\u2665", "\u2661"],
          ["diamond", "\u2666", "\u2662"],
          ["club", "\u2663", "\u2667"],
          ["spade", "\u2660", "\u2664"]
        ];
        return suits.map(([suit, recorded, missing]) => (storage == null ? void 0 : storage.includes(suit)) ? recorded : missing).join("");
      },
      content(storage) {
        const names = {
          heart: '<span class="firetext">\u2665 \u7EA2\u6843</span>',
          diamond: '<span class="firetext">\u2666 \u65B9\u7247</span>',
          club: "\u2663 \u6885\u82B1",
          spade: "\u2660 \u9ED1\u6843"
        };
        const suits = ["heart", "diamond", "club", "spade"];
        return suits.map((suit) => `${(storage == null ? void 0 : storage.includes(suit)) ? "\u5DF2\u8BB0\u5F55" : "\u672A\u8BB0\u5F55"}\uFF1A${names[suit]}`).join("<br>");
      }
    },
    ai: { expose: 0.3 }
  },
  ylyg_quzhong: {
    trigger: { global: "phaseJieshuBegin" },
    direct: true,
    getDiscardedCards(player) {
      return player.getHistory("lose", (evt) => evt.type === "discard").flatMap((evt) => (evt.cards2 || []).filterInD("d")).toUniqued();
    },
    filter(event, player) {
      const cards = lib.skill.ylyg_quzhong.getDiscardedCards(player);
      return cards.some((card) => {
        const sha = get.autoViewAs({ name: "sha", isCard: true, storage: { ylyg_quzhong: true } }, [card]);
        return player.hasUseTarget(sha);
      });
    },
    async content(event, trigger, player) {
      var _a;
      const cards = lib.skill.ylyg_quzhong.getDiscardedCards(player);
      const result = await player.chooseButton({
        createDialog: ["\u66F2\u7EC8\uFF1A\u4F60\u53EF\u4EE5\u5C06\u672C\u56DE\u5408\u5F03\u7F6E\u7684\u4E00\u5F20\u724C\u5F53\u3010\u6740\u3011\u4F7F\u7528", cards],
        filterButton(button) {
          const card2 = button.link;
          const sha2 = get.autoViewAs({ name: "sha", isCard: true, storage: { ylyg_quzhong: true } }, [card2]);
          return get.player().hasUseTarget(sha2);
        },
        ai(button) {
          return 6 - get.value(button.link);
        }
      }).forResult();
      if (!result.bool || !((_a = result.links) == null ? void 0 : _a.length)) {
        return;
      }
      const card = result.links[0];
      const sha = get.autoViewAs({ name: "sha", isCard: true, storage: { ylyg_quzhong: true } }, [card]);
      await player.chooseUseTarget({
        prompt: "\u66F2\u7EC8\uFF1A\u8BF7\u9009\u62E9\u3010\u6740\u3011\u7684\u76EE\u6807",
        card: sha,
        cards: [card],
        forced: true
      });
    }
  },
  //雁翎徐晃
  ylyg_duanliang: {
    audio: "duanliang",
    enable: "chooseToUse",
    filterCard(card) {
      return get.type2(card) !== "trick" && get.color(card) === "black";
    },
    filter(event, player) {
      return player.hasCard((card) => get.type2(card) !== "trick" && get.color(card) === "black", "hes");
    },
    position: "hes",
    viewAs: {
      name: "bingliang"
    },
    filterTarget(card, player, target) {
      return lib.filter.targetEnabled.call(this, card, player, target);
    },
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u975E\u9526\u56CA\u724C\u5F53\u505A\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u5175\u7CAE\u5BF8\u65AD\u4F7F\u7528",
    check(card) {
      return 6 - get.value(card);
    },
    onuse(result, player) {
      player.addTempSkill(`${result.skill}_draw`);
    },
    subSkill: {
      draw: {
        charlotte: true,
        forced: true,
        trigger: {
          player: "useCardAfter"
        },
        filter(event, player) {
          return event.skill === "ylyg_duanliang" && event.targets[0].countCards("h") > player.countCards("h");
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  ylyg_zier: {
    audio: "jiezi",
    trigger: {
      global: "phaseBegin"
    },
    round: 1,
    filter(event, player) {
      var _a;
      return ((_a = event.phaseList) == null ? void 0 : _a.length) && player.getStorage("ylyg_zier").length > 0;
    },
    async cost(event, trigger, player) {
      var _a;
      const target = trigger.player;
      const result = await player.chooseButton({
        createDialog: [get.prompt2(event.skill, target), `<div class="text center">${get.translation(target)}\u5F53\u524D\u56DE\u5408\u7684\u9636\u6BB5</div>`, [trigger.phaseList.map((name, index) => [index + 1, "", `lusu_${name.split("|")[0]}`]), "vcard"], `<div class="text center">\u4F60\u5DF2\u8BB0\u5F55\u7684\u9636\u6BB5</div>`, [player.getStorage(event.skill).map((name) => ["", "", `lusu_${name.split("|")[0]}`]), "vcard"]],
        filterButton(button) {
          var _a2;
          if (!((_a2 = ui.selected.buttons) == null ? void 0 : _a2.length)) {
            return typeof button.link[0] === "number";
          }
          return typeof button.link[0] !== "number";
        },
        selectButton: 2,
        att: get.attitude(player, target),
        target,
        ai(button) {
          var _a2;
          const { att, target: target2 } = get.event();
          const { link } = button;
          if (!((_a2 = ui.selected.buttons) == null ? void 0 : _a2.length)) {
            if (att > 0) {
              if (link[2].includes("phaseDiscard")) {
                return 5;
              }
              if (link[2].includes("phaseJudge") && target2.hasCards("j")) {
                return 4;
              }
            }
            if (att < 0) {
              if (link[2].includes("phaseUse")) {
                return 5;
              }
              if (link[2].includes("phaseDraw")) {
                return 4;
              }
            }
            return 0;
          } else {
            if (att > 0) {
              if (link[2].includes("phaseUse")) {
                return 5;
              }
              if (link[2].includes("phaseDraw")) {
                return 4 + (target2.countCards("h") < 3 ? 2 : 0);
              }
            }
            if (att < 0) {
              if (!["phaseUse", "phaseDraw"].some((i) => link[2].includes(i))) {
                return 5;
              }
            }
            return 0;
          }
        }
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        (_a = result.links) == null ? void 0 : _a.forEach((i) => i[2] = i[2].slice(5));
        event.result = {
          bool: true,
          cost_data: result.links
        };
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        cost_data: [prev, cur]
      } = event;
      game.log(event.targets[0], "\u7684", `#g${get.translation(prev[2])}`, "\u6539\u4E3A\u4E86", `#g${get.translation(cur[2])}`);
      trigger.phaseList[prev[0] - 1] = `${cur[2]}|${event.name}`;
    },
    intro: {
      content: "\u5DF2\u8BB0\u5F55\uFF1A$"
    },
    group: "ylyg_zier_record",
    subSkill: {
      record: {
        trigger: {
          global: ["phaseAnyCancelled", "phaseAnySkipped"]
        },
        filter(event, player) {
          return !player.getStorage("ylyg_zier").includes(event.name);
        },
        prompt2(event, player) {
          return `\u8BB0\u5F55${get.translation(event.name)}`;
        },
        async content(event, trigger, player) {
          player.markAuto("ylyg_zier", trigger.name);
          player.addTempSkill("ylyg_zier_clear", "roundStart");
        }
      },
      clear: {
        charlotte: true,
        onremove(player, skill) {
          player.setStorage("ylyg_zier", [], true);
        }
      }
    }
  },
  //雁翎祝融
  ylyg_lieren: {
    audio: "lieren",
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player) {
      var _a;
      if (get.name(event.card) !== "sha" || ((_a = event.targets) == null ? void 0 : _a.length) !== 1) {
        return false;
      }
      return player.getHistory("useCard", (evt) => get.name(evt.card) === "sha").indexOf(event.getParent()) === 0 && player.canCompare(event.target);
    },
    logTarget: "target",
    check(event, player) {
      const { target } = event;
      if (get.attitude(player, target) > 0) {
        return false;
      }
      let maxnum = 0;
      const cards2 = target.getCards("h");
      for (const card of cards2) {
        if (get.number(card) > maxnum) {
          maxnum = get.number(card);
        }
      }
      if (maxnum > 10) {
        maxnum = 10;
      }
      if (maxnum < 5 && cards2.length > 1) {
        maxnum = 5;
      }
      const cards = player.getCards("h");
      for (const card of cards) {
        if (get.number(card) < maxnum) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target]
      } = event;
      const result = await player.chooseToCompare(target).set("small", get.attitude(player, target) < 0).forResult();
      if (!((_a = result.winner) == null ? void 0 : _a.isIn())) {
        return;
      }
      const { winner } = result;
      winner.when({ global: "useCardAfter" }).filter((evt) => evt.card === trigger.card).then(async (event2, trigger2, player2) => {
        const hs = player2.getCards("h");
        if (!hs.length) {
          return;
        }
        const vcard = get.autoViewAs({ name: "nanman" }, hs);
        if (player2.hasUseTarget(vcard)) {
          await player2.chooseUseTarget({
            card: vcard,
            cards: hs,
            forced: true
          });
        }
      });
    }
  },
  ylyg_juxiang: {
    audio: "juxiang",
    trigger: {
      global: "useCard"
    },
    filter(event, player) {
      return event.card.name === "nanman";
    },
    async cost(event, trigger, player) {
      if (trigger.player === player) {
        event.result = await player.chooseBool({
          prompt: get.prompt(event.skill),
          prompt2: `\u4EE4${get.translation(trigger.card)}\u5BF9\u4F53\u529B\u503C\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3+1`,
          choice: (() => {
            const { targets, card } = trigger;
            let eff = 0;
            for (const target of targets) {
              eff += get.effect(target, card, player, player);
            }
            return eff > 0;
          })()
        }).forResult();
      } else {
        event.result = { bool: true };
      }
    },
    async content(event, trigger, player) {
      if (trigger.player === player) {
        player.addTempSkill(`${event.name}_damage`);
        player.markAuto(`${event.name}_damage`, trigger.card);
      } else {
        trigger.excluded.add(player);
        player.when({ global: "useCardAfter" }).filter((evt) => evt.card === trigger.card).then(async (event2, trigger2, player2) => {
          const { cards } = trigger2;
          if (cards.someInD()) {
            await player2.gain({ cards: cards.filterInD(), animate: "gain2" });
          }
        });
      }
    },
    subSkill: {
      damage: {
        charlotte: true,
        onremove: true,
        forced: true,
        popup: false,
        trigger: {
          source: "damageBegin1"
        },
        filter(event, player) {
          return player.getStorage("ylyg_juxiang_damage").includes(event.card) && event.player.getHp() > player.getHp();
        },
        async content(event, trigger, player) {
          trigger.num++;
        }
      }
    }
  },
  //雁翎庞统
  ylygxiangxing: {
    locked: true,
    derivation: ["reyingzi", "rebiyue"],
    global: ["ylygxiangxing_yingzi", "ylygxiangxing_biyue"]
  },
  ylygxiangxing_yingzi: {
    inherit: "reyingzi",
    filter(event, player) {
      return game.hasPlayer((target) => target !== player && target.hasSkill("ylygxiangxing")) && !event.numFixed;
    },
    mod: {
      maxHandcardBase(player, num) {
        if (game.hasPlayer((target) => target !== player && target.hasSkill("ylygxiangxing"))) {
          return player.maxHp;
        }
      }
    }
  },
  ylygxiangxing_biyue: {
    inherit: "rebiyue",
    frequent: false,
    filter(event, player) {
      return game.hasPlayer((target) => target !== player && target.hasSkill("ylygxiangxing"));
    }
  },
  ylyglianhuan: {
    enable: "phaseUse",
    filterCard: true,
    viewAsFilter(player) {
      return player.countCards("hes") > 0;
    },
    usable(skill, player) {
      return game.shuffleNumber + 1;
    },
    viewAs: {
      name: "tiesuo"
    },
    position: "hes",
    onuse(result, player) {
      player.addTempSkill(`${result.skill}_effect`);
    },
    subSkill: {
      effect: {
        charlotte: true,
        forced: true,
        trigger: {
          player: "useCardAfter"
        },
        filter(event, player) {
          var _a;
          return event.skill === "ylyglianhuan" && ((_a = event.targets) == null ? void 0 : _a.length) === 2 && event.targets.some((target) => target.countCards("h") > 0);
        },
        logTarget: "targets",
        async content(event, trigger, player) {
          const { targets } = event;
          const lose_list = [];
          let cards = [];
          targets.forEach((current) => {
            const hs = current.getCards("h");
            if (hs.length) {
              cards.addArray(hs);
              current.$throw(hs.length, 500);
              game.log(current, "\u5C06", get.cnNumber(hs.length), "\u5F20\u724C\u7F6E\u5165\u4E86\u5904\u7406\u533A");
              lose_list.push([current, hs]);
            }
          });
          if (lose_list.length) {
            await game.loseAsync({
              lose_list
            }).setContent("chooseToCompareLose");
          }
          await game.delay();
          cards = cards.filterInD();
          const list = [];
          const num = Math.floor(cards.length / 2);
          targets.forEach((target) => {
            const gain = cards.randomRemove(num);
            if (gain.length) {
              list.push([target, gain]);
              game.log(target, "\u83B7\u5F97\u4E86", get.cnNumber(gain.length), "\u5F20\u724C");
            }
          });
          await game.loseAsync({
            gain_list: list,
            player,
            animate: "draw"
          }).setContent("gaincardMultiple");
          cards = cards.filterInD();
          if (cards.length) {
            game.log(player, "\u83B7\u5F97\u4E86", get.cnNumber(cards.length), "\u5F20\u724C");
            await player.gain({ cards, animate: "draw" });
          }
        }
      }
    }
  },
  ylygniepan: {
    enable: "chooseToUse",
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    filter(event, player) {
      if (event.type === "dying") {
        if (player !== event.dying) {
          return false;
        }
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addSkill(`${event.name}_restore`);
      await player.draw({ num: 3 });
      await player.recoverTo(3);
      const result = await player.chooseTarget({
        prompt: "\u6D85\u69C3\uFF1A\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u706B\u7130\u4F24\u5BB3",
        filterTarget: lib.filter.all,
        ai(target2) {
          return get.damageEffect(target2, get.player(), get.player(), "fire");
        },
        forced: true
      }).forResult();
      const { targets } = result;
      if (!targets.length) {
        return;
      }
      const [target] = targets;
      player.line(target, "fire");
      await target.damage({ num: 2, nature: "fire" });
    },
    ai: {
      order: 0.5,
      skillTagFilter(player, tag, target) {
        if (player !== target || player.storage.ylygniepan) {
          return false;
        }
      },
      save: true,
      result: {
        player: 10
      }
    },
    subSkill: {
      restore: {
        forced: true,
        charlotte: true,
        trigger: {
          global: "washCard"
        },
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          player.refreshSkill("ylygniepan");
        }
      }
    }
  },
  //雁翎典韦
  ylygqiangxi: {
    enable: "phaseUse",
    onChooseToUse(event) {
      if (!game.online && !event.ylygqiangxi_targets && event.type === "phase") {
        event.set(
          "ylygqiangxi_targets",
          event.player.getHistory("useSkill", (evt) => evt.skill === "ylygqiangxi").flatMap((evt) => evt.targets)
        );
      }
    },
    filter(event, player) {
      return game.hasPlayer((target) => !event.ylygqiangxi_targets.includes(target) && player.canCompare(target));
    },
    filterTarget(card, player, target) {
      return !get.event().ylygqiangxi_targets.includes(target) && player.canCompare(target);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await player.chooseToCompare(target).forResult();
      event.getParent().set(event.name, !!result.bool);
      if (result.bool) {
        let result2;
        if (!target.countDiscardableCards(player, "he")) {
          result2 = { index: 0 };
        } else {
          result2 = await player.chooseControl({
            choiceList: [`\u6478\u4E00\u5F20\u724C`, `\u5F03\u7F6E${get.translation(target)}\u4E00\u5F20\u724C`],
            choice: get.effect(target, { name: "draw" }, player, player) > get.effect(target, { name: "guohe_copy2" }, player, player) ? 0 : 1
          }).forResult();
        }
        if (result2.index === 0) {
          await player.draw();
        } else {
          await player.discardPlayerCard({ target, position: "he", forced: true });
        }
      } else {
        const list = player.getHistory("useSkill", (evt) => evt.skill === event.name && evt.event[event.name] === false);
        if (list.length === 2) {
          await player.loseHp();
          let targets = list.flatMap((evt) => evt.targets).sortBySeat();
          let prevs = [targets[0]];
          let nexts = [targets[0]];
          while (prevs[0] !== targets[1] || nexts[0] !== targets[1]) {
            if (prevs[0] !== targets[1]) {
              const prev = prevs[0].previousSeat;
              prevs.unshift(prev);
            }
            if (nexts[0] !== targets[1]) {
              const next = nexts[0].nextSeat;
              nexts.unshift(next);
            }
          }
          prevs = prevs.filter((target2) => targets.includes(target2) || target2.isIn());
          nexts = nexts.filter((target2) => targets.includes(target2) || target2.isIn());
          if (prevs.length !== 0 && nexts.length !== 0) {
            if (prevs.length === nexts.length) {
              const getEff = (targets2) => targets2.slice().remove(player).reduce((sum, target2) => sum + get.damageEffect(target2, player, player), 0);
              const result2 = await player.chooseControl({
                prompt: `\u5F3A\u88AD\uFF1A\u8BF7\u9009\u62E9\u4ECE${get.translation(targets[0])}\u7684\u54EA\u4E2A\u65B9\u5411\u5411${get.translation(targets[1])}\u9010\u4E2A\u8098\u51FB`,
                controls: ["\u987A\u65F6\u9488", "\u9006\u65F6\u9488"],
                choice: getEff(prevs) >= getEff(nexts) ? 0 : 1
              }).forResult();
              if (result2.index === 0) {
                targets = prevs.slice();
              } else {
                targets = nexts.slice();
              }
            } else if (prevs.length < nexts.length) {
              targets = prevs.slice();
            } else if (prevs.length > nexts.length) {
              targets = nexts.slice();
            }
            targets = targets.filter((target2) => target2 !== player && target2.isIn());
            if (targets.length) {
              player.line(targets);
              player.chat("\u72E0\u72E0\u8098\u51FB\uFF01");
              await game.doAsyncInOrder(targets, async (target2) => target2.damage());
            }
          }
          player.tempBanSkill(event.name);
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          let hs = player.getCards("h");
          if (hs.some((card) => get.value(card) <= 6 && card.number > 10) || player.getHp() < 2 && player.getHp() + player.countCards("h", { name: ["tao", "jiu"] }) > 2 || player.getHp() > 1 && player.getHp() + player.countCards("h", { name: "tao" }) > 2) {
            return -1;
          }
          return 0;
        }
      }
    }
  },
  //雁翎小乔
  ylygtianxiang: {
    audio: "retianxiang",
    trigger: {
      player: "damageBegin4"
    },
    filter(event, player) {
      return player.countDiscardableCards(player, "he", { suit: "heart" }) > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt(event.skill), `\u5F03\u7F6E\u4E00\u5F20\u7EA2\u6843\u724C\u9632\u6B62${trigger.source ? `${get.translation(trigger.source)}\u9020\u6210\u7684` : ""}\u4F24\u5BB3`, { suit: "heart" }, "he", "chooseonly").set("ai", (card) => {
        const { source, player: player2, nature } = get.event().getTrigger();
        if (get.damageEffect(player2, source, player2, nature) < 0) {
          return 7 - get.value(card);
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const { cards } = event;
      await player.modedDiscard(cards);
      trigger.cancel();
    },
    group: "ylygtianxiang_lose",
    subSkill: {
      lose: {
        trigger: {
          player: ["loseAfter", "compare"],
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"],
          target: "compare"
        },
        filter(event, player) {
          if (!["chooseToCompare", "equip"].includes(event.name) && !event.visible) {
            return false;
          }
          return get.info("ylygtianxiang_lose").getCards(event, player).length > 0;
        },
        getCards(event, player) {
          var _a, _b;
          let cards;
          if (event.name === "chooseToCompare") {
            if (player === event.player) {
              if (event.iwhile > 0) {
                cards = [];
              }
              return cards = [event.card1];
            }
            return cards = [event.card2];
          } else {
            cards = ((_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2) || [];
          }
          return cards.filter((card) => get.suit(card, player) === "heart" && get.position(card) === "d");
        },
        async cost(event, trigger, player) {
          const cards = get.info(event.skill).getCards(trigger, player);
          event.result = await player.chooseTarget(lib.filter.notMe).set("createDialog", [`###${get.prompt(event.skill)}###\u5C06\u8FD9\u4E9B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5176\u4E8E\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\u5931\u53BB1\u70B9\u4F53\u529B\uFF08\u4E0D\u53E0\u52A0\uFF09`, cards, [(dialog) => dialog.buttons.forEach((i) => i.style.opacity = 1), "handle"]]).set("ai", (target) => {
            const { cardsVal, targetsList, player: player2 } = get.event();
            const att = get.attitude(player2, target);
            const eff = get.effect(target, { name: "losehp" }, player2, player2);
            if (target.hasSkill("ylygtianxiang_loseHp") && att < 0) {
              return 0;
            }
            return att * (cardsVal - eff) * (targetsList.indexOf(target) / targetsList.length);
          }).set("cardsVal", get.value(cards)).set(
            "targetsList",
            (() => game.filterPlayer((current) => current !== player).sort((a, b) => get.attitude(player, b) - get.attitude(player, a)))()
          ).forResult();
        },
        async content(event, trigger, player) {
          const {
            targets: [target]
          } = event;
          const cards = get.info(event.name).getCards(trigger, player);
          const next = target.gain(cards, "gain2");
          next.giver = player;
          target.addTempSkill(`${event.name}Hp`);
          await next;
        }
      },
      loseHp: {
        charlotte: true,
        forced: true,
        popup: false,
        mark: true,
        intro: {
          content: "\u56DE\u5408\u7ED3\u675F\u65F6\u5931\u53BB1\u70B9\u4F53\u529B"
        },
        trigger: { global: "phaseEnd" },
        async content(event, trigger, player) {
          await player.loseHp();
        }
      }
    }
  },
  ylyghongyan: {
    audio: "hongyan",
    mod: {
      suit(card, suit) {
        if (suit === "spade") {
          return "heart";
        }
      }
    },
    trigger: {
      player: "enterGame",
      global: "phaseBefore"
    },
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    forced: true,
    async content(event, trigger, player) {
      var _a, _b;
      const keys = ["\u82B1\u8272", "\u989C\u8272", "\u7EA2\u8272", "\u9ED1\u8272"].concat(lib.suit.flatMap((i) => [get.translation(i), get.translation(`${i}2`)]));
      const map = /* @__PURE__ */ new Map();
      game.filterPlayer((target) => target !== player && target.hasSex("male")).forEach((target) => {
        map.set(target, []);
        const skills2 = target.getSkills(null, false, false).filter((i) => !get.info(i).charlotte);
        if (skills2.length) {
          map.get(target).push(
            ...skills2.filter((i) => {
              const info = get.skillInfoTranslation(i, target, true);
              return keys.some((i2) => info.includes(i2));
            })
          );
        }
      });
      if (!Array.from(map.values()).flat().length) {
        player.chat("\u4F60\u8D70\u4E86\uFF0C\u6211\u4EEC\u5403\u4EC0\u4E48\u554A");
        return;
      }
      const next = player.chooseTarget("###\u7EA2\u989C###\u9009\u62E9\u83B7\u5F97\u5176\u4ED6\u7537\u6027\u89D2\u8272\u7684\u4E00\u4E2A\u542B\u989C\u8272\u6216\u82B1\u8272\u7684\u6280\u80FD", true, (card, player2, target) => {
        var _a2;
        return ((_a2 = get.event().map.get(target)) == null ? void 0 : _a2.length) > 0;
      }).set("map", map).set("ai", (target) => Math.random());
      next.targetprompt2.push((target) => {
        var _a2;
        const { map: map2 } = get.event();
        if (!target.classList.contains("selectable") || !((_a2 = map2.get(target)) == null ? void 0 : _a2.length)) {
          return;
        }
        return map2.get(target).map((i) => get.translation(i));
      });
      const result = await next.forResult();
      if ((_a = result.targets) == null ? void 0 : _a.length) {
        const {
          targets: [target]
        } = result;
        player.line(target, "yellow");
        const skills2 = map.get(target);
        let result2;
        skills2.length === 1 ? result2 = { bool: true, links: skills2 } : result2 = await player.chooseButton([`\u7EA2\u989C\uFF1A\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD`, [skills2, "skill"]], true).set("ai", (button) => Math.random()).forResult();
        if ((_b = result2.links) == null ? void 0 : _b.length) {
          const { links } = result2;
          await player.addSkills(links);
        }
      }
    }
  },
  //雁翎于吉
  ylygguhuo: {
    audio: "reguhuo",
    derivation: ["ylyghuinu"],
    getList(event, player) {
      return get.inpileVCardList((info) => {
        if (!["basic", "trick"].removeArray(player.getStorage("ylygguhuo_used")).includes(info[0])) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      });
    },
    hiddenCard(player, name) {
      return lib.inpile.includes(name) && player.countCards("hs") && !player.getStorage("ylygguhuo_used").includes(get.type(name));
    },
    enable: "chooseToUse",
    filter(event, player) {
      return player.countCards("hs") && get.info("ylygguhuo").getList(event, player).length;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u86CA\u60D1", [get.info("ylygguhuo").getList(event, player), "vcard"], "hidden");
      },
      check(button) {
      },
      backup(links, player) {
        return {
          filterCard(card) {
            let bool = true;
            const vcard = get.autoViewAs(card, [card]);
            vcard.suit = "none";
            vcard.number = null;
            const mod = game.checkMod(vcard, player, "unchanged", "cardEnabled2", player);
            if (mod !== "unchanged") {
              bool = mod;
            }
            return bool;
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
            const enemyNum = game.countPlayer((current) => current !== player2 && !current.hasSkill("ylyghuinu") && (get.realAttitude || get.attitude)(current, player2) < 0);
            const cardx = lib.skill.ylygguhuo_backup.viewAs;
            if (enemyNum) {
              if (card.name === cardx.name && (card.name !== "sha" || get.is.sameNature(card, cardx))) {
                return 2 + Math.random() * 3;
              } else if (lib.skill.ylygguhuo_backup.aiUse < 0.5 && !player2.isDying()) {
                return 0;
              }
            }
            return 6 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            player2.logSkill("ylygguhuo");
            player2.addTempSkill("ylygguhuo_guess");
            player2.addTempSkill("ylygguhuo_used");
            player2.markAuto("ylygguhuo_used", get.type(event.result.card.name));
            const [card] = event.result.cards;
            event.result.card.suit = get.suit(card);
            event.result.card.number = get.number(card);
          }
        };
      },
      prompt(links, player) {
        return `\u6263\u7F6E\u4E00\u5F20\u624B\u724C\u5F53\u4F5C${get.translation(links[0][3]) || ""}\u3010${get.translation(links[0][2])}\u3011\u4F7F\u7528`;
      }
    },
    ai: {
      save: true,
      respondSha: true,
      respondShan: true,
      fireAttack: true,
      skillTagFilter(player) {
        if (!player.countCards("hs") || player.getStorage("ylygguhuo_used").includes("basic")) {
          return false;
        }
      },
      tag: {
        save: 1,
        recover: 1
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
          player: ["useCardBefore"]
        },
        forced: true,
        silent: true,
        popup: false,
        firstDo: true,
        charlotte: true,
        filter(event, player) {
          return event.skill === "ylygguhuo_backup";
        },
        async content(event, trigger, player) {
          var _a, _b;
          let isFake = false;
          const [card] = trigger.cards;
          if (card.name !== trigger.card.name || card.name === "sha" && !get.is.sameNature(trigger.card, card)) {
            isFake = true;
          }
          player.popup(trigger.card.name, "metal");
          const next = player.lose(card, ui.ordering).set("relatedEvent", trigger);
          await next;
          trigger.throw = false;
          trigger.skill = "ylygguhuo_backup";
          game.log(player, "\u58F0\u660E", ((_a = trigger.targets) == null ? void 0 : _a.length) ? "\u5BF9" : "", trigger.targets || "", "\u4F7F\u7528", trigger.card);
          const targets = game.filterPlayer((target) => target.countCards("h") > player.countCards("h"));
          const doubter = targets.filter((target) => target.hasSkill("ylyghuinu"));
          const acceptor = [];
          game.broadcastAll(
            (card2, player2) => {
              _status.guhuoNode = card2.copy("thrown");
              if (lib.config.cardback_style !== "default") {
                _status.guhuoNode.style.transitionProperty = "none";
                ui.refresh(_status.guhuoNode);
                _status.guhuoNode.classList.add("infohidden");
                ui.refresh(_status.guhuoNode);
                _status.guhuoNode.style.transitionProperty = "";
              } else {
                _status.guhuoNode.classList.add("infohidden");
              }
              _status.guhuoNode.style.transform = "perspective(600px) rotateY(180deg) translateX(0)";
              player2.$throwordered2(_status.guhuoNode);
            },
            trigger.cards[0],
            player
          );
          event.onEnd01 = () => {
            _status.guhuoNode.removeEventListener("webkitTransitionEnd", _status.event.onEnd01);
            setTimeout(() => {
              _status.guhuoNode.style.transition = "all ease-in 0.3s";
              _status.guhuoNode.style.transform = "perspective(600px) rotateY(270deg)";
              const onEnd = () => {
                _status.guhuoNode.classList.remove("infohidden");
                _status.guhuoNode.style.transition = "all 0s";
                ui.refresh(_status.guhuoNode);
                _status.guhuoNode.style.transform = "perspective(600px) rotateY(-90deg)";
                ui.refresh(_status.guhuoNode);
                _status.guhuoNode.style.transition = "";
                ui.refresh(_status.guhuoNode);
                _status.guhuoNode.style.transform = "";
                _status.guhuoNode.removeEventListener("webkitTransitionEnd", onEnd);
              };
              _status.guhuoNode.listenTransition(onEnd);
            }, 300);
          };
          const prompt = `${get.translation(player)}\u58F0\u660E${((_b = trigger.targets) == null ? void 0 : _b.length) ? `\u5BF9${get.translation(trigger.targets)}` : ""}\u4F7F\u7528${get.translation(trigger.card)}\uFF0C\u662F\u5426\u8D28\u7591\uFF1F`;
          for (const target of targets) {
            if (doubter.includes(target)) {
              game.log(target, "#y\u8D28\u7591");
              target.popup("\u8D28\u7591\uFF01", "fire");
              continue;
            }
            const { links } = await target.chooseButton([prompt, [["reguhuo_ally", "reguhuo_betray"], "vcard"]], true).set("ai", (button) => {
              const player2 = _status.event.player;
              const evt = _status.event.getParent("ylygguhuo_guess");
              const evtx = evt.getTrigger();
              if (!evt) {
                return Math.random();
              }
              const card2 = { name: evtx.card.name, nature: evtx.card.nature, isCard: true };
              const ally = button.link[2] === "reguhuo_ally";
              if (ally && (player2.hp <= 1 || get.attitude(player2, evt.player) >= 0)) {
                return 1.1;
              }
              if (!ally && get.attitude(player2, evt.player) < 0 && evtx.name === "useCard") {
                let eff = 0;
                const targetsx = evtx.targets || [];
                for (const target2 of targetsx) {
                  const isMe = target2 === evt.player;
                  eff += get.effect(target2, card2, evt.player, player2) / (isMe ? 1.5 : 1);
                }
                eff /= 1.5 * targetsx.length || 1;
                if (eff > 0) {
                  return 0;
                }
                if (eff < -7) {
                  return Math.random() + Math.pow(-(eff + 7) / 8, 2);
                }
                return Math.pow((get.value(card2, evt.player, "raw") - 4) / (eff === 0 ? 5 : 10), 2);
              }
              return Math.random();
            }).forResult();
            if (links[0][2] === "reguhuo_betray") {
              target.addExpose(0.2);
              game.log(target, "#y\u8D28\u7591");
              target.popup("\u8D28\u7591\uFF01", "fire");
              doubter.add(target);
            } else {
              game.log(target, "#g\u4E0D\u8D28\u7591");
              target.popup("\u4E0D\u8D28\u7591", "wood");
              acceptor.add(target);
            }
          }
          await game.delayx();
          game.broadcastAll((onEnd) => {
            _status.event.onEnd01 = onEnd;
            if (_status.guhuoNode) {
              _status.guhuoNode.listenTransition(onEnd, 300);
            }
          }, event.onEnd01);
          await game.delay(2);
          if (isFake) {
            if (doubter.length) {
              doubter.forEach((target) => target.popup("\u8D28\u7591\u6B63\u786E", "wood"));
              game.log(player, "\u58F0\u660E\u7684", trigger.card, "\u4F5C\u5E9F\u4E86");
              trigger.cancel();
              trigger.getParent().goto(0);
              trigger.line = false;
              const giver = acceptor.concat(game.filterPlayer((target) => target !== player && !targets.includes(target)));
              if (giver.length) {
                player.line(giver, "yellow");
                await game.doAsyncInOrder(giver, async (target) => target.chooseToGive(player, "h", true));
              }
            }
          } else if (doubter.length) {
            doubter.forEach((target) => target.popup("\u8D28\u7591\u9519\u8BEF", "fire"));
            player.line(doubter, "fire");
            await game.doAsyncInOrder(doubter, async (target) => {
              await target.loseHp();
              await target.addSkills("ylyghuinu");
            });
          }
          await game.delay(2);
          if (isFake) {
            game.broadcastAll(() => ui.clear());
          }
        }
      },
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u8F6C\u5316\u8FC7<span class=thundertext>$\u724C</span>"
        }
      }
    }
  },
  ylyghuinu: {
    locked: true,
    mark: true,
    intro: {
      content: (storage, player, skill) => get.skillInfoTranslation(skill, player)
    }
  }
};
var offline_yanling_default = skills;
export {
  offline_yanling_default as default
};
