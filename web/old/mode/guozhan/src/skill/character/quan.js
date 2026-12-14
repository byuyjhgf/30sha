import { lib, game, ui, get, ai, _status } from "noname";
var quan_default = {
  gz_zhengbi: {
    audio: "zhengbi",
    trigger: {
      player: "phaseUseBegin"
    },
    preHidden: true,
    filter(_event, player) {
      return game.hasPlayer((current) => current != player && current.identity == "unknown") || player.countCards("h", { type: "basic" }) > 0;
    },
    check(event, player) {
      if (player.countCards("h", (card) => get.value(card) < 7)) {
        if (player.isUnseen()) {
          return Math.random() > 0.7;
        }
        return true;
      }
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      const choices = [];
      if (game.hasPlayer((current) => current.isUnseen())) {
        choices.push("\u9009\u62E9\u4E00\u540D\u672A\u786E\u5B9A\u52BF\u529B\u7684\u89D2\u8272");
      }
      if (game.hasPlayer((current) => current != player && !current.isUnseen()) && player.countCards("h", { type: "basic" })) {
        choices.push("\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u4EA4\u7ED9\u4E00\u540D\u5DF2\u786E\u5B9A\u52BF\u529B\u7684\u89D2\u8272");
      }
      let result;
      if (choices.length == 1) {
        result = {
          index: choices[0] == "\u9009\u62E9\u4E00\u540D\u672A\u786E\u5B9A\u52BF\u529B\u7684\u89D2\u8272" ? 0 : 1
        };
      } else {
        const next = player.chooseControl();
        next.set("prompt", "\u5F81\u8F9F\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879");
        next.set("choiceList", choices);
        next.set("ai", controlCheck);
        result = await next.forResult();
      }
      switch (result.index) {
        case 0: {
          result = await player.chooseTarget("\u8BF7\u9009\u62E9\u4E00\u540D\u672A\u786E\u5B9A\u52BF\u529B\u7684\u89D2\u8272", (card, player2, target2) => target2 != player2 && target2.identity == "unknown", true).forResult();
          break;
        }
        default: {
          result = await player.chooseCardTarget({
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
              const player2 = get.player();
              const att = get.attitude(player2, target2);
              if (att > 0) {
                return 0;
              }
              return -(att - 1) / target2.countCards("h");
            }
          }).set("forced", true).forResult();
          break;
        }
      }
      if (!((_a = result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result.targets[0];
      player.line(result.targets, "green");
      if ((_b = result.cards) == null ? void 0 : _b.length) {
        await player.give(result.cards, result.targets[0]);
      } else {
        player.storage.gz_zhengbi_eff1 = result.targets[0];
        player.addTempSkill("gz_zhengbi_eff1", "phaseUseAfter");
        return;
      }
      choices.length = 0;
      if (target.countCards("he", { type: ["trick", "delay", "equip"] })) {
        choices.push("\u4E00\u5F20\u975E\u57FA\u672C\u724C");
      }
      if (target.countCards("h", { type: "basic" }) > 1) {
        choices.push("\u4E24\u5F20\u57FA\u672C\u724C");
      }
      if (choices.length) {
        result = await target.chooseControl(choices).set("ai", (event2, player2) => {
          if (choices.length > 1) {
            if (player2.countCards("he", { type: ["trick", "delay", "equip"] }, (card) => get.value(card) < 7)) {
              return 0;
            }
            return 1;
          }
          return 0;
        }).set("prompt", "\u5F81\u8F9F\uFF1A\u4EA4\u7ED9" + get.translation(player) + "\u2026</div>").forResult();
      } else {
        if (target.countCards("h")) {
          const cards = target.getCards("h");
          await target.give(cards, player);
        }
        return;
      }
      const check = result.control == "\u4E00\u5F20\u975E\u57FA\u672C\u724C";
      result = await target.chooseCard("he", check ? 1 : 2, { type: check ? ["trick", "delay", "equip"] : "basic" }, true).forResult();
      if ((_c = result.cards) == null ? void 0 : _c.length) {
        await target.give(result.cards, player);
      }
      return;
      function controlCheck() {
        var _a2;
        if (choices.length > 1) {
          const player2 = get.player();
          let identity = null;
          if (!game.hasPlayer((current) => {
            return !current.isUnseen() && current.getEquip("yuxi") || current.hasSkill("gzyongsi") && !game.hasPlayer(function(current2) {
              return current2.getEquips("yuxi").length > 0;
            });
          }) && game.hasPlayer((current) => {
            return current != player2 && current.isUnseen();
          })) {
            identity = (_a2 = game.players.find((item) => item.isMajor())) == null ? void 0 : _a2.identity;
          }
          if (!player2.isUnseen() && player2.identity != identity && get.population(player2.identity) + 1 >= get.population(identity)) {
            return 0;
          }
          return 1;
        }
        return 0;
      }
    },
    subSkill: {
      eff1: {
        audio: "zhengbi",
        trigger: {
          player: "phaseUseEnd"
        },
        forced: true,
        charlotte: true,
        onremove: true,
        filter(_event, player) {
          const target = player.storage.gz_zhengbi_eff1;
          return target && !target.isUnseen() && target.countGainableCards(player, "he") > 0;
        },
        logTarget(event, player) {
          return player == null ? void 0 : player.storage.gz_zhengbi_eff1;
        },
        async content(_event, _trigger, player) {
          var num = 0;
          var target = player.storage.gz_zhengbi_eff1;
          if (target.countGainableCards(player, "h")) {
            num++;
          }
          if (target.countGainableCards(player, "e")) {
            num++;
          }
          if (num) {
            player.gainPlayerCard(target, num, "he", true).set("filterButton", (button) => {
              for (let i = 0; i < ui.selected.buttons.length; i++) {
                if (get.position(button.link) == get.position(ui.selected.buttons[i].link)) {
                  return false;
                }
              }
              return true;
            });
          }
        },
        sub: true
      }
    }
  },
  gz_fengying: {
    audio: "fengying",
    enable: "phaseUse",
    filterCard: true,
    selectCard: -1,
    position: "h",
    filter(_event, player) {
      return !player.storage.gz_fengying && player.countCards("h") > 0;
    },
    filterTarget(_card, player, target) {
      return target == player;
    },
    selectTarget: -1,
    discard: false,
    lose: false,
    limited: true,
    skillAnimation: "epic",
    animationColor: "gray",
    async content(event, _trigger, player) {
      const { cards, target } = event;
      player.awakenSkill("gz_fengying", void 0);
      player.storage.gz_fengying = true;
      await player.useCard({ name: "xietianzi" }, cards, target);
      const list = game.filterPlayer((current) => current.isFriendOf(player) && current.countCards("h") < current.maxHp);
      list.sort(lib.sort.seat);
      player.line(list, "thunder");
      await game.asyncDraw(list, (current) => current.maxHp - current.countCards("h"));
    },
    ai: {
      order: 0.1,
      result: {
        player(player) {
          let value = 0;
          const cards = player.getCards("h");
          if (cards.length >= 4) {
            return 0;
          }
          for (let i = 0; i < cards.length; i++) {
            value += Math.max(0, get.value(cards[i], player, "raw"));
          }
          const targets = game.filterPlayer(function(current) {
            return current.isFriendOf(player) && current != player;
          });
          let eff = 0;
          for (let i = 0; i < targets.length; i++) {
            var num = targets[i].countCards("h") - targets[i].maxHp;
            if (num <= 0) {
              continue;
            }
            eff += num;
          }
          return 5 * eff - value;
        }
      }
    }
  },
  gz_jieyue: {
    audio: ["jieyue", 2],
    audioname2: {
      gz_jun_caocao: "jianan_jieyue"
    },
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer(function(current) {
        return current != player && current.identity != "wei";
      });
    },
    preHidden: true,
    async cost(event, _trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2("gz_jieyue"),
        position: "h",
        filterCard: true,
        filterTarget(card, player2, target) {
          return target.identity != "wei" && target != player2;
        },
        ai1(card, player2, target) {
          if (get.attitude(player2, target) > 0) {
            return 11 - get.value(card);
          }
          return 7 - get.value(card);
        },
        ai2(target) {
          var att = get.attitude(get.event().player, target);
          if (att < 0) {
            return -att;
          }
          return 1;
        }
      }).setHiddenSkill("gz_jieyue").forResult();
    },
    logTarget: "targets",
    async content(event, _trigger, player) {
      const { targets, cards } = event;
      const target = targets[0];
      await player.give(cards, target);
      const junlingResult = await player.chooseJunlingFor(target).forResult();
      const { junling, targets: junlingTargets } = junlingResult;
      const choiceList = [];
      choiceList.push(`\u6267\u884C\u8BE5\u519B\u4EE4\uFF0C\u7136\u540E${get.translation(player)}\u6478\u4E00\u5F20\u724C`);
      choiceList.push(`\u4EE4${get.translation(player)}\u6478\u724C\u9636\u6BB5\u989D\u5916\u6478\u4E09\u5F20\u724C`);
      const chooseJunlingResult = await target.chooseJunlingControl(player, junling, junlingTargets).set("prompt", "\u8282\u94BA").set("choiceList", choiceList).set("ai", chooseJunlingCheck).forResult();
      if (chooseJunlingResult.index == 0) {
        await target.carryOutJunling(player, junling, junlingTargets);
        await player.draw();
      } else {
        player.addTempSkill("gz_jieyue_eff");
      }
      return;
      function chooseJunlingCheck() {
        if (get.attitude(target, player) > 0) {
          return get.junlingEffect(player, junling, target, junlingTargets, target) > 1 ? 0 : 1;
        }
        return get.junlingEffect(player, junling, target, junlingTargets, target) >= -1 ? 0 : 1;
      }
    },
    ai: {
      threaten: 2
    },
    subSkill: {
      eff: {
        trigger: {
          player: "phaseDrawBegin2"
        },
        filter(event, _player) {
          return !event.numFixed;
        },
        charlotte: true,
        silent: true,
        async content(_event, trigger, _player) {
          trigger.num += 3;
        },
        sub: true
      }
    }
  }
};
export {
  quan_default as default
};
