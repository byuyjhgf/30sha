import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //荆襄风云
  jxxiongzi: {
    audio: "reyingzi",
    trigger: {
      player: "phaseDrawBegin2"
    },
    forced: true,
    preHidden: true,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.num += player.hp;
    },
    ai: {
      threaten: 1.5
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.hp;
      }
    }
  },
  jxzhanyan: {
    enable: "phaseUse",
    usable: 1,
    audio: "dcsbronghuo",
    filter(event, player) {
      return player.hasCards("h");
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const target = event.targets[0];
      const list = Array.from(Array(player.countCards("h") + 1)).map((i, p) => p);
      const dialog = [`\u731C\u6D4B${get.translation(player)}\u62E5\u6709\u7684\u7EA2\u8272\u624B\u724C\u6570\u91CF`];
      while (list.length) {
        const nums = list.slice(0, Math.min(10, list.length));
        list.removeArray(nums);
        dialog.push([nums, "tdnodes"]);
      }
      const result = await target.chooseButton(dialog, true).set("ai", () => Math.random()).forResult();
      if (result.bool) {
        target.chat(`\u6211\u731C\u4F60\u6709${result.links[0]}\u5F20\u7EA2\u8272\u724C\uFF01`);
        game.log(target, "\u731C\u6D4B", player, "\u6709\u7EA2\u8272\u724C", `#g${result.links[0]}\u5F20`);
        if (event.isMine() && !event.isOnline()) {
          await game.delay();
        }
        await player.showHandcards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u7EFD\u7130\u3011`);
        const num = Math.min(3, Math.abs(result.links[0] - player.countCards("h", (card) => get.color(card, player) === "red")));
        const redCards = player.getCards("he", (card) => get.color(card, player) === "red");
        if (redCards.length) {
          await player.give(redCards, target);
        }
        if (num > 0) {
          await target.damage("fire", num);
        }
      }
    },
    ai: {
      order: 3,
      result: {
        target(player, target) {
          return get.damageEffect(target, player, target) + player.countCards("he", { color: "red" });
        }
      }
    }
  },
  jxwusheng: {
    mod: {
      targetInRange(card) {
        if (get.suit(card) === "diamond" && card.name === "sha") {
          return true;
        }
      }
    },
    locked: false,
    audio: "wusheng",
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      return get.inpileVCardList((info) => {
        const name = info[2];
        if (info[3]) {
          return false;
        }
        if (name !== "sha" && name !== "jiu") {
          return false;
        }
        return get.type(name) === "basic";
      }).some((card) => player.hasCard((cardx) => get.color(cardx, player) === "red" && event.filterCard({ name: card[2], nature: card[3], cards: [cardx] }, player, event), "hes"));
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          const name = info[2];
          if (info[3]) {
            return false;
          }
          if (name !== "sha" && name !== "jiu") {
            return false;
          }
          return get.type(name) === "basic";
        }).filter((card) => player.hasCard((cardx) => get.color(cardx, player) === "red" && event.filterCard({ name: card[2], nature: card[3], cards: [cardx] }, player, event), "hes"));
        return ui.create.dialog("\u6B66\u5723", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard({ name: button.link[2], nature: button.link[3] }, player, _status.event.getParent());
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = get.event().player;
        const value = player.getUseValue({ name: button.link[2], nature: button.link[3] });
        return value;
      },
      backup(links, player) {
        return {
          audio: "wusheng",
          filterCard(card, player2) {
            return get.color(card, player2) === "red";
          },
          popname: true,
          check(card) {
            return 6 - get.value(card);
          },
          position: "hse",
          viewAs: { name: links[0][2], nature: links[0][3] }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C${get.translation(links[0][3]) || ""}\u3010${get.translation(links[0][2])}\u3011\u4F7F\u7528\u6216\u6253\u51FA`;
      }
    },
    hiddenCard(player, name) {
      if (name !== "jiu") {
        return false;
      }
      return player.hasCards("hes", { color: "red" });
    },
    ai: {
      skillTagFilter(player) {
        if (!player.hasCards("hes", { color: "red" })) {
          return false;
        }
      },
      respondSha: true
    },
    subSkill: { backup: {} }
  },
  //神曹仁
  jxjushou: {
    trigger: {
      player: "phaseJieshuBegin"
    },
    check(event, player) {
      if (game.countPlayer() > 4) {
        return true;
      }
      return event.player.hp + player.countCards("h") < 4;
    },
    async content(event, trigger, player) {
      const num = game.countPlayer();
      await player.turnOver();
      await player.draw(num);
      let eff = num > 4 ? 4 * (4 - num) : 0;
      for (const current of game.players) {
        eff += get.sgnAttitude(player, current) * (current.countCards("e") + 3 + current.isTurnedOver() ? 5 : -5);
      }
      const result = await player.chooseBool("\u662F\u5426\u4EE4\u6240\u6709\u89D2\u8272\u7FFB\u9762\u5E76\u6478\u4E09\u5F20\u724C\uFF1F").set("choice", eff > 0).forResult();
      if (result.bool) {
        for (const current of game.players.sortBySeat(player)) {
          if (current.isIn()) {
            await current.turnOver();
            await current.draw(3);
          }
        }
        const lose_list = [];
        for (const current of game.players.sortBySeat(player)) {
          if (current.countCards("e") && current.isIn()) {
            lose_list.push([current, current.getCards("e")]);
          }
        }
        if (lose_list.length) {
          await game.loseAsync({
            lose_list,
            discarder: player
          }).setContent("discardMultiple");
        }
        await player.changeSkills(["jxtuwei"], ["jxjushou"]);
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (card.name === "guiyoujie") {
            return [0, 1];
          }
        }
      }
    },
    derivation: ["jxtuwei"]
  },
  jxtuwei: {
    enable: "phaseUse",
    intro: {
      content: "\u5DF2\u5BF9$\u53D1\u52A8\u8FC7\u3010\u7A81\u56F4\u3011"
    },
    onremove: true,
    onChooseToUse(event) {
      if (!event.jxtuwei && !game.online) {
        const player = get.player();
        const cards = Array.from(ui.discardPile.childNodes).filter((card) => get.type(card) === "equip");
        event.set("jxtuwei", cards);
      }
    },
    filter(event, player) {
      if (!game.hasPlayer((current) => !player.getStorage("jxtuwei").includes(current))) {
        return false;
      }
      return event.jxtuwei && event.jxtuwei.length;
    },
    chooseButton: {
      dialog(event, player) {
        const list2 = event.jxtuwei;
        const dialog = ui.create.dialog('###\u7A81\u56F4###<div class="text center">\u8BF7\u9009\u62E9\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u5165\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A</div>');
        if (list2.length) {
          dialog.add(list2);
        }
        return dialog;
      },
      check(button) {
        const player = _status.event.player;
        const num = get.value(button.link);
        if (!game.hasPlayer((target) => !player.getStorage("jxtuwei").includes(target) && get.attitude(player, target) > 0)) {
          return num;
        }
        return 5 / num;
      },
      backup(links, player) {
        return {
          card: links[0],
          filterTarget(card, player2, target) {
            return !player2.getStorage("jxtuwei").includes(target) && target.canEquip(links[0], true);
          },
          check: () => 1,
          async content(event, trigger, player2) {
            const cardx = lib.skill.jxtuwei_backup.card;
            const target = event.targets[0];
            target.$gain2(cardx);
            await game.delayx();
            await target.equip(cardx);
            player2.markAuto("jxtuwei", target);
            if (target !== player2) {
              const result = await player2.chooseControl("\u4EE4\u5176\u6478\u4E00\u5F20\u724C", "\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3", "cancel2").set("ai", () => _status.event.choice).set(
                "choice",
                (() => {
                  if (get.damageEffect(target, player2, player2) > 0) {
                    return "\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3";
                  }
                  if (get.effect(target, { name: "draw" }, player2, player2) > 0) {
                    return "\u4EE4\u5176\u6478\u4E00\u5F20\u724C";
                  }
                  return "cancel2";
                })()
              ).forResult();
              if (result.index === 0) {
                await target.draw();
              }
              if (result.index === 1) {
                player2.line(target, "green");
                await target.damage();
              }
            }
          },
          ai: {
            result: {
              target(player2, target) {
                const att = get.attitude(player2, target);
                if (att > 0) {
                  return 3;
                }
                if (att < 0) {
                  return -1;
                }
                return 0;
              }
            }
          }
        };
      },
      prompt(links, player) {
        return `\u8BF7\u9009\u62E9\u7F6E\u5165${get.translation(links)}\u7684\u89D2\u8272`;
      }
    },
    subSkill: {
      backup: {}
    }
  },
  //神刘表
  jxxiongju: {
    trigger: {
      global: ["phaseBefore", "gameDrawBegin"],
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      if (event.name === "gameDraw") {
        return true;
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async content(event, trigger, player) {
      if (trigger.name === "gameDraw") {
        const me = player;
        const numx = trigger.num;
        trigger.num = (player2) => (player2 === me ? game.countGroup() : 0) + (typeof numx === "function" ? numx(player2) : numx);
        return;
      }
      const cards = [];
      while (cards.length < 2) {
        const card = game.createCard2("jingxiangshengshi", "heart", 5);
        cards.push(card);
      }
      if (cards.length) {
        await player.gain(cards, "gain2");
      }
      const num = game.countGroup();
      await player.gainMaxHp(num);
      await player.recover(num);
    },
    mod: {
      maxHandcard(player, num) {
        return num + game.countGroup();
      }
    }
  },
  jxfujing: {
    trigger: {
      player: "phaseDrawBefore"
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
      const card = { name: "jingxiangshengshi", isCard: true };
      if (game.countPlayer((current) => player.canUse(card, current)) < game.countGroup()) {
        return;
      }
      await player.chooseUseTarget(card, true);
      for (const target of game.players) {
        if (target.getHistory("gain", (evt) => evt.getParent(event.name) === event).length && target !== player) {
          target.addTempSkill("jxfujing_effect", "roundStart");
          target.markAuto("jxfujing_effect", player);
        }
      }
    },
    subSkill: {
      effect: {
        mark: true,
        intro: {
          content: "\u672C\u8F6E\u4E0B\u4E00\u6B21\u5BF9$\u4F7F\u7528\u724C\u65F6\u987B\u5F03\u7F6E\u4E00\u5F20\u724C"
        },
        onremove: true,
        trigger: {
          player: "useCardToPlayer"
        },
        filter(event, player) {
          return player.getStorage("jxfujing_effect").includes(event.target);
        },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
          const target = trigger.target;
          if (player.countCards("he")) {
            await player.chooseToDiscard("he", true);
          }
          player.unmarkAuto("jxfujing_effect", [target]);
          if (!player.getStorage("jxfujing_effect").length) {
            player.removeSkill(event.name);
          }
        }
      }
    }
  },
  jxyongrong: {
    trigger: {
      source: "damageBegin1",
      player: "damageBegin3"
    },
    usable: 1,
    filter(event, player, name) {
      const target = name === "damageBegin1" ? event.player : event.source;
      return target && target.isIn() && target.countCards("h") < player.countCards("h");
    },
    async cost(event, trigger, player) {
      const target = event.triggername === "damageBegin1" ? trigger.player : trigger.source;
      const prompt2 = `\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\u5E76\u4EE4\u6B64\u4F24\u5BB3${event.triggername === "damageBegin1" ? "+" : "-"}1`;
      const result = await player.chooseCard(get.prompt(event.skill, target), prompt2, "he").set("ai", (card) => {
        const eff = _status.event.eff;
        const isPlayer = _status.event.isPlayer;
        if (isPlayer && eff < 0 || !isPlayer && eff > 0) {
          return 6 - get.value(card);
        }
        return 0;
      }).set("eff", get.damageEffect(trigger.player, trigger.source, player)).set("isPlayer", player === trigger.player).forResult();
      event.result = {
        bool: result.bool,
        cards: result.cards,
        targets: [target]
      };
    },
    async content(event, trigger, player) {
      await player.give(event.cards, event.targets[0]);
      if (event.triggername === "damageBegin1") {
        trigger.num++;
      } else {
        trigger.num--;
      }
    }
  }
};
var offline_jingxiang_default = skills;
export {
  offline_jingxiang_default as default
};
