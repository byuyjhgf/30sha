import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //神张角
  zhyuanlin: {
    forced: true,
    trigger: {
      global: ["roundStart", "phaseJudgeBegin", "damageEnd"]
    },
    filter(event, player) {
      if (event.name === "phaseJudge") {
        return player !== event.player;
      } else if (event.name === "damage") {
        return event.hasNature("thunder");
      }
      return game.players.length > 1;
    },
    logTarget(event, player) {
      if (event.name === "phaseJudge") {
        return event.player;
      } else if (event.name === "damage") {
        return player;
      }
      return game.filterPlayer((current) => current !== player).sortBySeat();
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      if (trigger.name === "damage") {
        await player.chooseDrawRecover({ forced: true });
      } else {
        await game.doAsyncInOrder(targets, async (target) => {
          await target.executeDelayCardEffect("shandian");
        });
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
  zhkuanglei: {
    forced: true,
    trigger: { target: "useCardToTarget" },
    filter(event, player) {
      return player !== event.player && get.is.damageCard(event.card);
    },
    logTarget: "player",
    derivation: "zhkuanglei_leiji",
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      const result = await target.chooseToGive({
        prompt: `\u72C2\u96F7\uFF1A\u8BF7\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\uFF0C\u5426\u5219\u4F60\u8FDB\u884C\u4E00\u6B21\u3016\u96F7\u51FB\u3017\u5224\u5B9A`,
        target: player,
        position: "he",
        ai(card) {
          const { player: player2, target: target2 } = get.event();
          if (get.attitude(player2, target2) > 0 || player2.hp <= 2) {
            return 114514 - get.value(card);
          }
          return 6 - get.value(card);
        }
      }).set("target", player).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.cards) == null ? void 0 : _a.length)) {
        await player.useSkill({ skill: `${event.name}_leiji`, targets: [target] });
      }
    },
    subSkill: {
      leiji: {
        inherit: "releiji"
      }
    }
  },
  zhqiongshan: {
    round: 1,
    trigger: { global: "judge" },
    filter(event, player) {
      return player !== event.player;
    },
    check(event, player) {
      const target = event.player;
      const card = target.judging[0];
      const suits = ["spade", "club", "diamond", "heart"];
      const numbers = Array.from({ length: 13 }).map((val, idx) => idx + 1);
      for (const suit of suits) {
        for (const number of numbers) {
          const cardx = get.autoViewAs({ name: card.name, nature: card.nature, suit, number }, [card]);
          const num = get.sgnAttitude(player, target) * (event.judge(cardx) - event.judge(card));
          if (num > 0) return true;
        }
      }
      return false;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      const card = target.judging[0];
      if ([card].filterInD("od").length) {
        await player.gain({ cards: [card], animate: "gain2" });
      }
      const str = `\u7A79\u95EA\uFF1A${get.translation(target)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(target.judging[0])}\uFF0C\u8BF7\u4FEE\u6539\u5224\u5B9A\u7ED3\u679C`;
      const suits = ["spade", "club", "diamond", "heart"];
      const suitx = suits.map((suit2) => get.translation(suit2));
      const numbers = Array.from({ length: 13 }).map((val, idx) => idx + 1);
      const numberx = ["A"];
      numberx.addArray(Array.from({ length: 9 }).map((val, idx) => idx + 2));
      numberx.addArray("J", "Q", "K");
      const result = await player.chooseButton({
        createDialog: [str, [suitx, "tdnodes"], [numberx, "tdnodes"]],
        filterButton(button) {
          var _a2, _b;
          const { numberx: numberx2, suitx: suitx2 } = get.event();
          if ((_a2 = ui.selected.buttons) == null ? void 0 : _a2.some((buttonx) => numberx2.includes(buttonx.link))) {
            return !numberx2.includes(button.link);
          }
          if ((_b = ui.selected.buttons) == null ? void 0 : _b.some((buttonx) => suitx2.includes(buttonx.link))) {
            return !suitx2.includes(button.link);
          }
          return true;
        },
        forced: true,
        selectButton: 2,
        ai(button) {
          const { card: card2, suitx: suitx2, numberx: numberx2, suits: suits2, numbers: numbers2, player: player2 } = get.event();
          const list = [];
          const trigger2 = get.event().getTrigger();
          for (const suit2 of suits2) {
            for (const number2 of numbers2) {
              const cardx = get.autoViewAs({ name: card2.name, nature: card2.nature, suit: suit2, number: number2 }, [card2]);
              const num = get.sgnAttitude(player2, trigger2.player) * (trigger2.judge(cardx) - trigger2.judge(card2));
              list.push([suit2, number2, num]);
            }
          }
          if (list.length) {
            list.sort((a, b) => b[2] - a[2]);
            return [suitx2[suits2.indexOf(list[0][0])], numberx2[numbers2.indexOf(list[0][1])]].includes(button.link);
          }
          return 1 + Math.random();
        }
      }).set("card", card).set("numberx", numberx).set("suitx", suitx).set("numbers", numbers).set("suits", suits).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.links) == null ? void 0 : _a.length)) {
        return;
      }
      const suit = suits[result.links.map((link) => suitx.indexOf(link)).filter((i) => i !== -1)[0]];
      const number = numbers[result.links.map((link) => numberx.indexOf(link)).filter((i) => i !== -1)[0]];
      game.log(player, "\u5C06\u5224\u5B9A\u7ED3\u679C\u4FEE\u6539\u4E3A\u4E86", `#g${get.translation(suit + 2)}${get.strNumber(number)}`);
      trigger.fixedResult = {
        suit,
        color: get.color({ suit }),
        number
      };
      player.popup(`${get.translation(suit + 2)}${get.strNumber(number)}`, "thunder");
    }
  }
};
var offline_zongheng_default = skills;
export {
  offline_zongheng_default as default
};
