import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //燕幽烽火
  //全琮
  yyyaoming: {
    audio: "sbyaoming",
    enable: "phaseUse",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        if (target.countCards("he") && target.countCards("h") >= player.countCards("h")) {
          if (target !== player && (event.name === "damage" || !player.getStorage("yyyaoming_used").includes("\u5F03\u724C"))) {
            return true;
          }
        }
        if (target.countCards("h") <= player.countCards("h")) {
          if (event.name === "damage" || !player.getStorage("yyyaoming_used").includes("\u6478\u724C")) {
            return true;
          }
        }
        return false;
      });
    },
    filterTarget(card, player, target) {
      if (target !== player && target.countCards("he") && target.countCards("h") >= player.countCards("h") && !player.getStorage("yyyaoming_used").includes("\u5F03\u724C")) {
        return true;
      }
      if (target.countCards("h") <= player.countCards("h") && !player.getStorage("yyyaoming_used").includes("\u6478\u724C")) {
        return true;
      }
      return false;
    },
    prompt() {
      const player = get.player(), storage = player.getStorage("yyyaoming_used");
      return ["\u5F03\u724C", "\u6478\u724C"].filter((i) => !storage.includes(i)).map((i) => {
        return {
          \u5F03\u724C: "\u5F03\u7F6E\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C",
          \u6478\u724C: "\u4EE4\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C"
        }[i];
      }).join("\uFF0C\u6216");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        get.prompt(event.skill),
        (card, player2, target) => {
          if (target !== player2 && target.countCards("he") && target.countCards("h") >= player2.countCards("h")) {
            return true;
          }
          if (target.countCards("h") <= player2.countCards("h")) {
            return true;
          }
          return false;
        },
        "\u5F03\u7F6E\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF0C\u6216\u4EE4\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C"
      ).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, "yyyaoming", player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.target || event.targets[0];
      let choice = ["\u5F03\u724C", "\u6478\u724C"].filter((choice2) => {
        if (!((trigger == null ? void 0 : trigger.name) === "damage" || !player.getStorage("yyyaoming_used").includes(choice2))) {
          return false;
        }
        if (choice2 === "\u5F03\u724C") {
          return target !== player && target.countCards("he") && target.countCards("h") >= player.countCards("h");
        }
        return target.countCards("h") <= player.countCards("h");
      }), result;
      if (choice.length === 1) {
        result = { control: choice[0] };
      } else {
        result = await player.chooseControl(choice).set("choiceList", ["\u5F03\u7F6E" + get.translation(target) + "\u4E00\u5F20\u724C", "\u4EE4" + get.translation(target) + "\u6478\u4E00\u5F20\u724C"]).set("prompt", "\u9080\u540D\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => {
          const player2 = get.player(), event2 = get.event().getParent(), target2 = event2.target || event2.targets[0];
          return get.effect(target2, { name: "guohe_copy2" }, player2, player2) > get.effect(target2, { name: "draw" }, player2, player2) ? 0 : 1;
        }).forResult();
      }
      if (result.control === "\u5F03\u724C") {
        await player.discardPlayerCard(target, "he", true);
      } else {
        await target.draw();
      }
      if (!((trigger == null ? void 0 : trigger.name) === "damage")) {
        player.addTempSkill("yyyaoming_used", "phaseUseAfter");
        player.markAuto("yyyaoming_used", [result.control]);
      }
    },
    ai: {
      order: 7,
      result: {
        player(player, target) {
          let eff = [0, 0], hs = player.countCards("h"), ht = target.countCards("h");
          if (hs >= ht) {
            eff[0] = get.effect(target, { name: "draw" }, player, player);
          }
          if (hs <= ht) {
            eff[1] = get.effect(target, { name: "guohe_copy2" }, player, player);
          }
          return Math.max.apply(Math, eff);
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
  //白虎骁骑
  yy_baimaxiaoqi_skill: {
    equipSkill: true,
    mod: {
      attackRange(player, num) {
        if (player.countVCards("e") > 0) {
          return num + player.countVCards("e");
        }
      },
      cardUsable(card, player, num) {
        if (card.name != "sha") {
          return;
        }
        if (player.countVCards("e") > 1) {
          return num + player.countVCards("e");
        }
      },
      globalFrom(player, target, num) {
        if (player.countVCards("e") > 2) {
          return num - player.countVCards("e");
        }
      }
    },
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return player.countVCards("e") > 3 && !event.numFixed;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.num += player.countVCards("e");
    }
  },
  //麴义
  yyfuqi: {
    audio: "fuqi",
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      return get.distance(player, event.target) > 1;
    },
    forced: true,
    logTarget: "target",
    async content(event, trigger, player) {
      await player.draw();
    },
    group: "yyfuqi_fuqi",
    subSkill: { fuqi: { audio: "fuqi", inherit: "fuqi" } }
  },
  //公孙瓒
  yyqizhen: {
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name == "sha";
    },
    check(event, player) {
      return get.attitude(player, event.target) < 0 || event.targets.some((i) => get.attitude(player, i) < 0);
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const skill = "yyqizhen_effect";
      player.addTempSkill(skill);
      if (!player.storage[skill]) {
        player.storage[skill] = {};
      }
      const id = trigger.target.playerid;
      if (!player.storage[skill][id]) {
        player.storage[skill][id] = [trigger.target, trigger.getParent()];
      } else {
        player.storage[skill][id].add(trigger.getParent());
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return Object.keys(player.storage["yyqizhen_effect"]).some((id) => player.storage["yyqizhen_effect"][id].includes(event));
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const storage = player.storage["yyqizhen_effect"];
          const targets = Object.keys(storage).filter((id) => {
            return storage[id].includes(trigger);
          }).slice().map((id) => storage[id][0]);
          const goon = game.getGlobalHistory("changeHp", (evt) => evt.getParent().name === "damage" && evt.getParent().card === trigger.card).reduce((sum, evt) => sum - evt.num, 0);
          for (const target of targets) {
            if (goon) {
              player.line(target);
              await player.draw(goon);
            } else {
              if (!target.isIn() || !target.countDiscardableCards(player, "e")) {
                continue;
              }
              player.line(target);
              await player.discardPlayerCard(target, "e", true);
            }
          }
        }
      }
    }
  },
  yymujun: {
    zhuSkill: true,
    limited: true,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      return target.group == "qun" && player.hasZhuSkill("yymujun", target) && !target.hasSkill("yicong", null, false, false);
    },
    skillAnimation: true,
    animationColor: "metal",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await event.target.addSkills("yicong");
    },
    ai: {
      order: 1,
      result: { target: 1 }
    },
    derivation: "yicong"
  },
  //文丑
  yyxuezhan: {
    trigger: { player: "useCard" },
    filter(event) {
      return event.card.name == "juedou";
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.nowuxie = true;
    },
    mod: {
      cardname(card, player) {
        if (get.type(card, "trick", false) == "trick") {
          return "juedou";
        }
      }
    }
  },
  yyyazhen: {
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      return player.countCards("e");
    },
    filterCard: true,
    position: "e",
    viewAs: { name: "sha" },
    check(card) {
      const val = get.value(card);
      if (get.event().name == "chooseToRespond") {
        return 1 / Math.max(0.1, val);
      }
      return 5 - val;
    },
    ai: {
      respondSha: true,
      skillTagFilter(player) {
        if (!player.countCards("e")) {
          return false;
        }
      }
    }
  },
  //公孙渊
  yyxuanshi: {
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards("h") && player.countCards("h", { color: "red" }) === player.countCards("h", { color: "black" });
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasCards("hej");
    },
    usable: 2,
    delay: false,
    async content(event, trigger, player) {
      const target = event.target;
      await player.showHandcards(get.translation(player) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u65CB\u52BF\u3011");
      await player.gainPlayerCard({ target, position: "hej", forced: true });
    },
    ai: {
      order: 20,
      result: {
        player(player, target) {
          return get.effect(target, { name: "shunshou" }, player, player);
        }
      }
    }
  },
  yyxiongye: {
    zhuSkill: true,
    enable: "phaseUse",
    selectCard() {
      if (ui.selected.targets.length) {
        return [ui.selected.targets.length, Infinity];
      }
      return [1, Infinity];
    },
    selectTarget: () => ui.selected.cards.length,
    filterTarget(card, player, target) {
      return target !== player && target.group === "qun" && player.hasZhuSkill("yyxiongye", target);
    },
    filterCard: true,
    check(card) {
      if (get.tag(card, "recover")) {
        return 0;
      }
      return 7 - get.value(card);
    },
    position: "h",
    complexCard: true,
    discard: false,
    lose: false,
    delay: false,
    multitarget: true,
    multiline: true,
    usable: 1,
    async content(event, trigger, player) {
      await game.loseAsync({
        gain_list: Array.from({ length: event.targets.length }).map((_, i) => [event.targets[i], event.cards[i]]),
        giver: player,
        player,
        cards: event.cards,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
      for (const i of event.targets.sortBySeat()) {
        await i.damage();
      }
    },
    ai: {
      order: 5,
      result: {
        player(player, target) {
          return get.damageEffect(target, player, player);
        }
      }
    }
  },
  //袁绍
  yysudi: {
    trigger: { global: ["useCardAfter", "respondAfter"] },
    filter(event, player) {
      if (!Array.isArray(event.respondTo) || event.respondTo[0] !== player) {
        return false;
      }
      return event.player.inRange(player);
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  yyqishe: {
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "phaseJieshuBegin"]
    },
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    frequent: true,
    async cost(event, trigger, player) {
      if (trigger.name !== "phaseJieshu") {
        event.result = { bool: true };
      } else {
        event.result = await player.chooseBool("\u662F\u5426\u53D1\u52A8\u3010\u9F50\u5C04\u3011\uFF0C\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\uFF1F").set("frequentSkill", event.skill).forResult();
      }
    },
    async content(event, trigger, player) {
      const card = trigger.name === "phaseJieshu" ? get.discardPile("wanjian") : game.createCard2("wanjian", "heart", 1);
      if (card) {
        player.gain(card, "gain2");
      }
    }
  },
  yylinzhen: {
    locked: true,
    zhuSkill: true,
    global: "yylinzhen_global",
    subSkill: {
      global: {
        zhuSkill: true,
        mod: {
          inRange(from, to) {
            if (from === to || from.group !== "qun") {
              return;
            }
            if (to.hasZhuSkill("yylinzhen", from)) {
              return true;
            }
          }
        }
      }
    }
  },
  //司马懿
  yyyanggu: {
    enable: "chooseToUse",
    filter(event, player) {
      return player.storage.yyyanggu && player.countCards("h");
    },
    filterCard: true,
    position: "h",
    viewAs: { name: "shengdong" },
    prompt: "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u58F0\u4E1C\u51FB\u897F\u3011\u4F7F\u7528",
    check(card) {
      return 7 - get.value(card);
    },
    onuse(result, player) {
      player.changeZhuanhuanji("yyyanggu");
    },
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u58F0\u4E1C\u51FB\u897F\u3011\u4F7F\u7528";
        }
        return "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u56DE\u590D1\u70B9\u4F53\u529B";
      }
    },
    group: "yyyanggu_effect",
    subSkill: {
      effect: {
        trigger: { player: "damageEnd" },
        filter(event, player) {
          return !player.storage.yyyanggu && player.isDamaged();
        },
        check(event, player) {
          return get.recoverEffect(player, player, player) > 0;
        },
        prompt: "\u56DE\u590D1\u70B9\u4F53\u529B",
        async content(event, trigger, player) {
          player.changeZhuanhuanji("yyyanggu");
          player.recover();
        }
      }
    }
  },
  yyzuifu: {
    trigger: { global: ["gainAfter", "loseAsyncAfter"] },
    filter(event, player, name, target) {
      if (!event.getg || _status.dying.length) {
        return false;
      }
      return target == null ? void 0 : target.isIn();
    },
    getIndex(event, player) {
      if (!event.getg) {
        return false;
      }
      return game.filterPlayer((current) => {
        const evt = event.getParent("phaseDraw");
        if ((evt == null ? void 0 : evt.player) == current) {
          return false;
        }
        return event.getg(current).length;
      }).sortBySeat();
    },
    usable: 1,
    logTarget: (event, player, name, target) => target,
    prompt2: (event, player, name, target) => "\u5BF9" + get.translation(target) + "\u9020\u62101\u70B9\u4F24\u5BB3",
    check: (event, player, name, target) => get.damageEffect(target, player, player) > 0,
    async content(event, trigger, player) {
      event.targets[0].damage();
    }
  },
  //曹叡
  yyhuituo: {
    audio: "huituo",
    trigger: { player: "damageEnd" },
    getIndex: (event) => event.num,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        if (get.attitude(player2, target) > 0) {
          return get.recoverEffect(target, player2, player2) + 1;
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await target.judge((card) => {
        if (get.color(card) == "red") {
          return target.isDamaged() ? 1 : -1;
        }
        return 0;
      }).forResult();
      if (result.color === "red") {
        await target.recover();
      }
      if (result.color === "black") {
        await target.draw();
      }
    }
  },
  yymingjian: {
    audio: "mingjian",
    trigger: { global: "phaseUseBegin" },
    filter(event, player) {
      return event.player !== player && player.countCards("h");
    },
    async cost(event, trigger, player) {
      const suits = player.getCards("h").slice().map((i) => get.suit(i, player)).unique();
      event.result = await player.chooseControl(suits, "cancel2").set("ai", () => {
        const player2 = get.player(), target = get.event().getTrigger().player;
        if (get.attitude(player2, target) < 2) {
          return "cancel2";
        }
        return get.event().controls.randomGet();
      }).set("prompt", get.prompt2(event.skill, trigger.player)).forResult();
      if (event.result.control !== "cancel2") {
        event.result.bool = true;
        event.result.cards = player.getCards("h", { suit: event.result.control });
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      await player.showHandcards(get.translation(player) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u660E\u9274\u3011");
      await player.give(event.cards, target, "visible");
      target.addTempSkill("yymingjian_effect");
      target.addMark("yymingjian_effect", 1, false);
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u989D\u5916\u7ED3\u7B97#\u6B21" },
        trigger: { player: "useCard" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const num = player.countMark(event.name);
          player.removeSkill(event.name);
          if (lib.skill.dcshixian.filterx(trigger)) {
            trigger.effectCount += num;
            game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97" + num + "\u6B21");
          }
        },
        mod: {
          aiOrder(player, card, num) {
            if (typeof card == "object" && !get.tag(card, "norepeat")) {
              const type = get.type(card);
              if (type === "basic" || type === "trick") {
                return num + 20;
              }
            }
          }
        }
      }
    }
  }
};
var offline_yanyou_default = skills;
export {
  offline_yanyou_default as default
};
