import { lib, game, ui, get, ai, _status } from "noname";
const type = "card";
var huodong_default = {
  name: "huodong",
  connect: true,
  card: {
    //青囊书
    //杨彪：孩子们我没意见
    mb_qingnangshu: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip5",
      bingzhu: ["\u534E\u4F57"],
      loseDelay: false,
      skills: ["mb_qingnangshu_skill"],
      maxNum: 3,
      async onEquip(event, trigger, player) {
        let card;
        let vcard;
        if (get.itemtype(event.card) === "vcard") {
          card = null;
          vcard = event.card;
        } else {
          card = event.card;
          vcard = card[card.cardSymbol];
        }
        await lib.skill.mb_qingnangshu_skill.broadcast(card, vcard, player);
        const cards = lib.card["mb_qingnangshu"].getCards(player);
        if (cards.length) {
          player.markSkill("mb_qingnangshu_skill");
        }
      },
      async onLose(event, trigger, player) {
        const cards = lib.card["mb_qingnangshu"].getCards(player);
        if (!cards.length) {
          player.unmarkSkill("mb_qingnangshu_skill");
        } else {
          player.markSkill("mb_qingnangshu_skill");
        }
      },
      cardPrompt(card, player) {
        var _a, _b;
        if (typeof ((_a = card.storage) == null ? void 0 : _a.mb_qingnangshu_skill) !== "number") {
          (_b = card.storage) != null ? _b : card.storage = {};
          card.storage.mb_qingnangshu_skill = lib.card["mb_qingnangshu"].maxNum;
        }
        return `\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF08\u5269\u4F59${get.cnNumber(card.storage.mb_qingnangshu_skill)}\u6B21\uFF09`;
      },
      getCards(player) {
        const es = player.getCards("e", { name: "mb_qingnangshu" }).filter((card) => {
          var _a;
          return ((_a = card[card.cardSymbol].storage) == null ? void 0 : _a.mb_qingnangshu_skill) > 0;
        });
        const js = player.getVCards("j", (card) => {
          var _a;
          return (_a = card.storage) == null ? void 0 : _a.equipEnable;
        }).flatMap((card) => card.cards.filter((card2) => card2.name === "mb_qingnangshu")).filter((card) => {
          var _a, _b;
          return ((_a = card.storage) == null ? void 0 : _a.mb_qingnangshu_skill) > 0 || typeof ((_b = card.storage) == null ? void 0 : _b.mb_qingnangshu_skill) !== "number";
        });
        return es.concat(js);
      },
      ai: {
        equipValue: 9
      }
    },
    //传国玉玺
    //受命于天，既寿永昌！
    mb_chuanguoyuxi: {
      audio: true,
      fullskin: true,
      type: "equip",
      subtype: "equip5",
      bingzhu: ["\u5218\u5B8F", "\u8881\u672F", "\u53F8\u9A6C\u708E"],
      skills: ["mb_chuanguoyuxi_skill"],
      ai: {
        equipValue: 9
      }
    },
    //见好就收
    jianhao: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget(card, player, target) {
        return target === player;
      },
      selectTarget: -1,
      toself: true,
      modTarget: true,
      async content(event, trigger, player) {
        const { target } = event;
        const gain = [];
        let num;
        let choice;
        let putback = false;
        do {
          const card = get.cards()[0];
          await game.cardsGotoOrdering([card]);
          const numx = get.number(card, false);
          gain.push(card);
          await target.showCards(card, `${get.translation(target)}\u4F7F\u7528\u4E86\u3010\u89C1\u597D\u5C31\u6536\u3011`);
          if (gain.length > 1) {
            if (choice === "\u5927\u4E8E" && numx > num || choice === "\u5C0F\u4E8E" && numx < num) {
              num = numx;
            } else {
              putback = true;
              target.popup("\u676F\u5177");
              break;
            }
          } else {
            num = numx;
          }
          const str = get.strNumber(numx);
          const choices = [`\u5927\u4E8E${str}`, `\u5C0F\u4E8E${str}`];
          if (gain.length > 1) {
            choices.push("cancel2");
          }
          const result = await target.chooseControl(choices).set("prompt", "\u89C1\u597D\u5C31\u6536\uFF1A\u731C\u6D4B\u4E0B\u4E00\u5F20\u724C\u7684\u70B9\u6570\u5927\u4E8E\u6216\u5C0F\u4E8E\uFF0C\u6216\u8005\u53D6\u6D88\u83B7\u5F97\u6240\u6709\u5C55\u793A\u8FC7\u7684\u724C").set("ai", () => {
            if (get.event().gain.length > 2) {
              return "cancel2";
            }
            return get.event().num < 7 ? 0 : 1;
          }).set("gain", gain).set("num", numx).forResult();
          if (result.control === "cancel2") {
            await target.gain(gain, "gain2");
            break;
          } else {
            choice = result.index === 0 ? "\u5927\u4E8E" : "\u5C0F\u4E8E";
            target.popup(choice, "water");
            game.log(target, "\u731C\u6D4B", `#y${choice}`);
          }
        } while (true);
        if (putback) {
          await game.cardsGotoPile(gain.reverse(), "insert");
        }
      },
      ai: {
        wuxie(target, card, player, viewer) {
          if (target.countCards("h") * Math.max(target.hp, 5) > 6) {
            return 0;
          }
        },
        basic: {
          order: 7,
          useful: 4.5,
          value(card, player) {
            if (player.hp > 2) {
              return 9.2;
            }
            return 9.2 - 0.7 * Math.min(3, player.countCards("hs"));
          }
        },
        result: {
          target: 1
        }
      }
    },
    //望梅止渴
    wangmei: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget: true,
      async content(event, trigger, player) {
        const { target } = event;
        target.addTempSkill(`${event.name}_skill`, { player: "phaseAfter" });
      },
      ai: {
        wuxie(target, card, player, viewer) {
          if (target.countCards("h", { suit: "club" }) > 0 && target.isDamaged()) {
            return 0;
          }
        },
        basic: {
          order: 7,
          useful: 2.5,
          value(card, player) {
            if (player.isDamaged()) {
              return 8.5;
            }
            return 7.2;
          }
        },
        result: {
          target: 1
        }
      }
    },
    //至死方休
    zhisi: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      manualConfirm: true,
      filterTarget(card, player, target) {
        return target === player && player.maxHp > 1;
      },
      selectTarget: -1,
      toself: true,
      modTarget(card, player, target) {
        return target.maxHp > 1;
      },
      async content(event, trigger, player) {
        const { target } = event;
        const num = target.maxHp - 1;
        if (!num) {
          return;
        }
        await target.loseMaxHp(num);
        const card = get.autoViewAs({ name: "sha", nature: "fire", isCard: true });
        for (let i = 0; i < Math.min(9, num); i++) {
          if (!target.hasUseTarget(card, true, false) || !(target == null ? void 0 : target.isIn())) {
            break;
          }
          const result = await target.chooseUseTarget(`###\u662F\u5426\u4F7F\u7528${get.translation(card)}###\u5F53\u524D\u6B21\u6570\uFF1A${i + 1}/${Math.min(9, num)}`, card, false).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            break;
          }
        }
      },
      ai: {
        wuxie(target, card, player, viewer) {
          const cardx = get.autoViewAs({ name: "sha", nature: "fire", isCard: true });
          if (target.maxHp - 1 > 2 && target.hasValueTarget(cardx, true, false)) {
            return 0;
          }
        },
        basic: {
          order: 7,
          useful: 2,
          value(card, player) {
            if (player.getDamagedHp() >= 2) {
              return 8 - player.hp;
            }
            return 1;
          }
        },
        result: {
          target(player, target) {
            const card = get.autoViewAs({ name: "sha", nature: "fire", isCard: true });
            if (target.getDamagedHp() > 2 && target.hasValueTarget(card, true, false)) {
              return target.getDamagedHp();
            }
            return 0;
          }
        }
      }
    },
    //青蒜
    qingsuan: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      global: ["qingsuan_record"],
      filterTarget(card, player, target) {
        return player.getStorage("qingsuan_record").includes(target);
      },
      async content(event, trigger, player) {
        const { target } = event;
        const num = get.rand(0, 2);
        player.popup(num, "fire");
        await target.damage(num);
      },
      ai: {
        wuxie(target, card, player, viewer) {
          if (Math.random() > 0.5) {
            return 0;
          }
        },
        basic: {
          order: 6,
          useful: 2,
          value: 7
        },
        result: {
          target(player, target) {
            return get.damageEffect(target, player, target);
          }
        },
        tag: {
          damage: 0.75
        }
      }
    },
    //火上浇油
    jiaoyou: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      selectTarget: -1,
      filterTarget: true,
      reverseOrder: true,
      global: ["jiaoyou_skill"],
      async content(event, trigger, player) {
        var _a;
        const { target } = event;
        const cards = target.getCards("h", (card) => get.is.damageCard(card));
        const name = event.name;
        if (cards.length) {
          await target.showCards(cards);
          for (const card of cards) {
            let tag = (_a = card.gaintag) == null ? void 0 : _a.find((tag2) => tag2.startsWith(name));
            if (tag) {
              target.removeGaintag(tag, [card]);
            }
            tag = tag ? name + parseFloat(parseInt(tag.slice(name.length)) + 1) : "jiaoyou1";
            game.addTempTag(tag, `\u6D47\u6CB9+${tag.slice(name.length)}`);
            target.addGaintag([card], tag);
          }
        }
      },
      ai: {
        wuxie() {
          return 0;
        },
        order: 9,
        useful: 2.5,
        value: 7.5,
        result: {
          target: 1
        }
      }
    },
    //好运
    haoyun: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget(card, player, target) {
        return target === player;
      },
      selectTarget: -1,
      toself: true,
      modTarget: true,
      async content(event, trigger, player) {
        const cards = [];
        const { target } = event;
        while (true) {
          const result = await target.chooseControl("black", "red").set("prompt", `\u597D\u8FD0\uFF1A\u9009\u62E9\u4E00\u79CD\u989C\u8272\uFF0C\u7136\u540E\u5F00\u59CB\u5224\u5B9A\u3002\u5982\u679C\u989C\u8272\u4E3A\u4F60\u9009\u62E9\u7684\u989C\u8272\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\u4E14\u91CD\u590D\u6B64\u6D41\u7A0B\u3002`).set("ai", () => Math.random() > 0.4 ? "black" : "red").forResult();
          if (result == null ? void 0 : result.control) {
            const color = result.control;
            game.log(target, "\u9009\u62E9\u4E86", `#y${color}`);
            target.popup(color);
            const judgeEvent = target.judge((card) => {
              let event2 = get.event();
              if (event2.name !== "judge") {
                event2 = event2.getParent("judge", true);
              }
              if (get.color(card) === (event2 == null ? void 0 : event2.haoyun_color)) {
                return 1.5;
              }
              return -1.5;
            });
            judgeEvent.set("haoyun_color", color);
            judgeEvent.judge2 = (result2) => result2.bool;
            judgeEvent.set("callback", async (event2) => {
              if (event2.judgeResult.color === event2.getParent().haoyun_color) {
                event2.getParent().orderingCards.remove(event2.card);
              }
            });
            judgeEvent.set("clearArena", false);
            const resultx = await judgeEvent.forResult();
            if ((resultx == null ? void 0 : resultx.bool) && (resultx == null ? void 0 : resultx.card)) {
              cards.push(resultx.card);
            } else {
              game.broadcastAll(ui.clear);
              break;
            }
          }
        }
        if (cards.length) {
          await target.gain(cards, "gain2");
        }
      },
      ai: {
        wuxie(target, card, player, viewer) {
          if (target.countCards("h") * Math.max(target.hp, 5) > 6) {
            return 0;
          }
        },
        basic: {
          order: 7,
          useful: 3,
          value(card, player) {
            if (player.hp > 2) {
              return 7;
            }
            return 7 - 0.5 * Math.min(3, player.countCards("hs"));
          }
        },
        result: {
          target: 1
        }
      }
    },
    //义父
    //时光时光曼些巴，不要再让你变牢了
    yifu: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      allowMultiple: false,
      filterTarget(card, player, target) {
        if (get.mode() === "versus" && _status.mode === "two" || get.mode() === "doudizhu") {
          return player.isFriendOf(target) && player !== target;
        }
        return player !== target;
      },
      modTarget(card, player, target) {
        return player !== target;
      },
      //爆改自 谋陈琳【邀作】
      chooseBool(sons, current) {
        const next = current.chooseBool();
        next.set("prompt", `\u5B69\u5B50\uFF0C\u4F60\u662F\u5426\u60F3\u6210\u4E3A${get.translation(sons.find((son) => son !== current))}\u7684\u4E49\u7236`);
        next.set("choice", true);
        next.set("_global_waiting", true);
        return next;
      },
      async content(event, trigger, player) {
        const targets = [player, event.target];
        let humans = targets.filter((current) => current === game.me || current.isOnline());
        let locals = targets.slice(0).randomSort();
        locals.removeArray(humans);
        const eventId = get.id();
        const send = (sons, current, eventId2) => {
          lib.card.yifu.chooseBool(sons, current, eventId2);
          game.resume();
        };
        event._global_waiting = true;
        let time = 1e4;
        let fathers = [];
        if (lib.configOL && lib.configOL.choose_timeout) {
          time = parseInt(lib.configOL.choose_timeout) * 1e3;
        }
        targets.forEach((current) => current.showTimer(time));
        if (humans.length > 0) {
          const solve = (result, chooser) => {
            if (result && result.bool) {
              fathers.add(chooser);
            }
          };
          await Promise.all(
            humans.map((current) => {
              return new Promise((resolve, reject) => {
                if (current.isOnline()) {
                  current.send(send, targets, current);
                  current.wait((result, player2) => {
                    solve(result, player2);
                    resolve(void 0);
                  });
                } else if (current === game.me) {
                  const next = lib.card.yifu.chooseBool(targets, current);
                  const solver = (result, player2) => {
                    solve(result, player2);
                    resolve(void 0);
                  };
                  if (_status.connectMode) {
                    game.me.wait(solver);
                  }
                  return next.forResult().then((result) => {
                    if (_status.connectMode) {
                      game.me.unwait(result, current);
                    } else {
                      solver(result, current);
                    }
                  });
                }
              });
            })
          );
        }
        if (locals.length > 0) {
          for (const current of locals) {
            const result = await lib.card.yifu.chooseBool(targets, current).forResult();
            if (result && result.bool) {
              fathers.add(current);
            }
          }
        }
        delete event._global_waiting;
        for (const i of targets) {
          i.hideTimer();
          if (fathers.some((key) => i === key)) {
            i.popup("\u62A2\u4E49\u7236", "fire");
          } else {
            i.popup("\u4E0D\u62A2", "wood");
          }
        }
        await game.delayx();
        if (!fathers.length) {
          return;
        }
        const first = fathers[0];
        if (first && first.isIn()) {
          game.log(first, "\u7B2C\u4E00\u4E2A\u62A2\u5230\u4E86\u201C\u4E49\u7236\u201D\u6807\u8BB0");
          const son = targets.find((targetx) => targetx !== first);
          await game.delayx();
          game.log(first, "\u6210\u4E3A\u4E86", son, "\u7684\u4E49\u7236");
          game.log(son, "\u6210\u4E3A\u4E86", first, "\u7684\u4E49\u5B50");
          first.addTempSkill("yifu_skill", "neverEnd");
          first.markAuto("yifu_skill", son);
          son.markAuto("yifu_skill_son", first);
        }
      },
      //ai照搬富贵
      ai: {
        wuxie() {
          return Math.random() > 0.5;
        },
        order: 7,
        useful: 3.5,
        value: 6.5,
        result: {
          player: 1
        }
      }
    },
    //两肋插刀
    //营养师神器了
    chadaox: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      notarget: true,
      async content(event, trigger, player) {
        player.$fullscreenpop("\u5144\u5F1F\u62B1\u4E00\u4E0B\uFF01", "fire");
        game.addGlobalSkill("chadaox_skill");
      },
      ai: {
        order: 1,
        useful: 2.5,
        value: 6,
        result: {
          player: 1
        },
        tag: {
          multitarget: 1,
          multineg: 1
        }
      }
    },
    //天雷
    //妙脆角快乐牌
    tianlei: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      selectTarget: -1,
      filterTarget: true,
      multiline: true,
      async content(event, trigger, player) {
        const { target } = event;
        const card = game.createCard("shandian", "heart", 7);
        if (target.canAddJudge(card)) {
          target.$draw(card);
          await game.delayx();
          await target.addJudge(card);
        }
      },
      ai: {
        wuxie() {
          return Math.random() > 0.75;
        },
        basic: {
          order: 1,
          useful: 0,
          value: 0
        },
        result: {
          target(player, target) {
            return lib.card.shandian.ai.result.target(player, target);
          }
        }
      }
    },
    //烈火
    liehuo: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      /*selectTarget: -1,
      filterTarget: lib.filter.notMe,
      reverseOrder: true,
      multitarget: true,
      multiline: true,*/
      notarget: true,
      async content(event, trigger, player) {
        var _a;
        const targets = game.filterPlayer((target) => target.countCards("h")).sortBySeat();
        player.line(targets);
        const chooseEvent = player.chooseCardOL(targets, "\u70C8\u706B\uFF1A\u8BF7\u9009\u62E9\u4E00\u5F20\u624B\u724C", true).set("ai", (card2) => Math.random()).set("source", player);
        chooseEvent.aiCard = (target) => {
          const hs = target.getCards("h");
          return { bool: true, cards: [hs.randomGet()] };
        };
        chooseEvent._args.remove("glow_result");
        const result = await chooseEvent.forResult();
        if (!targets.includes(player)) {
          return;
        }
        const card = (_a = result[targets.indexOf(player)]) == null ? void 0 : _a.cards[0];
        const damage = [];
        if (!card) {
          return;
        }
        for (const [i, target] of targets.entries()) {
          const color = get.color(result[i].cards[0], target);
          if (target !== player) {
            if (color === get.color(card, player)) {
              damage.push(target);
            }
          }
          target.popup(color);
        }
        if (damage.length) {
          await player.modedDiscard(card);
          player.line(damage, "fire");
          for (const target of damage.sortBySeat()) {
            await target.damage("fire");
          }
        }
      },
      ai: {
        wuxie() {
          return Math.random() > 0.75;
        },
        order: 7,
        useful: 2,
        value: 6.5,
        result: {
          target: -1
        },
        tag: {
          damage: 1,
          fireDamage: 1,
          natureDamage: 1,
          multitarget: 1,
          multineg: 1
        }
      }
    },
    //神兵
    shenbing: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      selectTarget: -1,
      filterTarget: true,
      reverseOrder: true,
      async contentBefore(event, trigger, player) {
        const evt = event.getParent();
        if (!evt.shenbing) {
          const result = await player.chooseControl("\u5F03\u7F6E\u724C", "\u4F7F\u7528\u724C").set("prompt", `\u795E\u5175\uFF1A\u4EE4\u76EE\u6807\u5F03\u7F6E\u88C5\u5907\u533A\u6240\u6709\u724C\u6216\u4F9D\u6B21\u4F7F\u7528\u724C\u5806\u4E0D\u7528\u526F\u7C7B\u578B\u7684\u88C5\u5907\u724C\u5404\u4E00\u5F20\u3002`).set("ai", () => Math.random() > 0.5 ? "\u5F03\u7F6E\u724C" : "\u4F7F\u7528\u724C").forResult();
          if (result == null ? void 0 : result.control) {
            evt.shenbing = result.control === "\u5F03\u7F6E\u724C" ? "discard" : "useCard";
          }
        }
      },
      async content(event, trigger, player) {
        const evt = event.getParent();
        const { target } = event;
        if (evt.shenbing === "discard") {
          const cards = target.getCards("e");
          if (cards.length) {
            await target.modedDiscard(cards);
          }
        }
        if (evt.shenbing === "useCard") {
          for (let i = 1; i < 6; i++) {
            if (!target.hasEnabledSlot(i)) {
              continue;
            }
            const card = get.cardPile2((card2) => get.subtype(card2) === `equip${i}` && target.canUse(card2, target));
            if (card) {
              await target.chooseUseTarget(card, true, "nothrow", "nopopup");
            }
          }
        }
      },
      ai: {
        wuxie() {
          return 0;
        },
        order: 7,
        useful: 1.5,
        value: 6.5,
        result: {
          player: 1
        },
        tag: {
          multitarget: 1
        }
      }
    },
    //金铙
    jinnao: {
      global: ["jinnao_skill"],
      enable: true,
      fullskin: true,
      type: "trick",
      toself: true,
      filterTarget(card, player, target) {
        if (get.mode() === "versus" && _status.mode === "two") {
          return player.isFriendOf(target) && player !== target;
        }
        return player !== target;
      },
      /*changeTarget(player, targets) {
      	targets.push(player);
      },*/
      modTarget(card, player, target) {
        return player !== target;
      },
      async content(event, trigger, player) {
        player.addMark("jinnao_skill");
        event.target.addMark("jinnao_skill");
      },
      ai: {
        wuxie() {
          return Math.random() > 0.5;
        },
        order: 5,
        useful: 1.5,
        value: 6.2,
        result: {
          target: 1
        }
      }
    },
    //鹰狼
    yinglang: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      selectTarget: -1,
      filterTarget: true,
      reverseOrder: true,
      async content(event, trigger, player) {
        event.target.addTempSkill("yinglang_skill", "roundStart");
      },
      ai: {
        wuxie() {
          return 0;
        },
        order: 9,
        useful: 2.5,
        value: 8.5,
        result: {
          target: 1
        }
      }
    },
    //有福同享
    youfu: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget(card, player, target) {
        if (get.mode() === "versus" && _status.mode === "two") {
          return player.isFriendOf(target) && player !== target;
        }
        return player !== target;
      },
      modTarget(card, player, target) {
        return player !== target;
      },
      async content(event, trigger, player) {
        player.addTempSkill("youfu_skill", ["phaseBefore", "phaseChange", "phaseAfter"]);
        player.markAuto("youfu_skill", event.target);
      },
      ai: {
        wuxie() {
          return Math.random() > 0.5;
        },
        order: 8,
        useful: 0.5,
        value: 5,
        result: {
          target: 1
        }
      }
    },
    //富贵
    fugui: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget(card, player, target) {
        if (get.mode() === "versus" && _status.mode === "two") {
          return player.isFriendOf(target) && player !== target;
        }
        return player !== target;
      },
      modTarget(card, player, target) {
        return player !== target;
      },
      async content(event, trigger, player) {
        const { target } = event;
        const source = player;
        target.when(
          {
            player: "gainAfter",
            global: "loseAsyncAfter"
          },
          false
        ).assign({
          firstDo: true
        }).filter((evt) => {
          var _a;
          return (_a = evt.getg(target)) == null ? void 0 : _a.length;
        }).step(async (event2, trigger2, player2) => {
          var _a;
          player2.removeSkill(event2.name);
          await source.draw((_a = trigger2.getg(player2)) == null ? void 0 : _a.length);
        }).finish();
      },
      ai: {
        wuxie() {
          return Math.random() > 0.5;
        },
        order: 7,
        useful: 1.5,
        value: 6.5,
        result: {
          player: 1
        }
      }
    },
    //躺赢狗！
    tangying: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      filterTarget(card, player, target) {
        if (get.mode() === "versus" && _status.mode === "two") {
          return player.isFriendOf(target) && player !== target;
        }
        return player !== target;
      },
      modTarget(card, player, target) {
        return player !== target;
      },
      async content(event, trigger, player) {
        const { target } = event;
        for (const phase of lib.phaseName) {
          const evt2 = event.getParent(phase);
          if ((evt2 == null ? void 0 : evt2.name) === phase && !evt2.finished) {
            evt2.cancel(true, null, true);
            break;
          }
        }
        const evt = event.getParent("phase", true);
        if (evt) {
          game.log(evt.player, "\u7ED3\u675F\u4E86\u56DE\u5408");
          evt.num = evt.phaseList.length;
          evt.goto(11);
        }
        await player.turnOver();
        if (player === game.me && !_status.auto) {
          ui.click.auto();
        } else if (player.isOnline2() && !player.isAuto) {
          player.send(ui.click.auto);
        }
        target.when({ player: "phaseBegin" }).step(async (event2, trigger2, player2) => {
          const result = await player2.chooseControl("\u6478\u724C\u9636\u6BB5", "\u51FA\u724C\u9636\u6BB5").set("prompt", "\u8EBA\u8D62\uFF1A\u9009\u62E9\u8981\u6267\u884C\u7684\u989D\u5916\u9636\u6BB5").set("ai", () => {
            const player3 = get.player();
            return player3.countCards("hs", (card) => player3.hasValueTarget(card)) < 2 ? "\u6478\u724C\u9636\u6BB5" : "\u51FA\u724C\u9636\u6BB5";
          }).forResult();
          if (result == null ? void 0 : result.control) {
            const name = result.control === "\u6478\u724C\u9636\u6BB5" ? "phaseDraw" : "phaseUse";
            trigger2.phaseList.splice(trigger2.num, 0, `${name}|${event2.name}`);
          }
        });
      },
      ai: {
        wuxie() {
          return Math.random() > 0.5;
        },
        order: 1,
        useful: 0.5,
        value: 5,
        result: {
          target: 1
        }
      }
    },
    //大师
    dashi: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      //singleCard: true,
      filterTarget(card, player, target) {
        if (!ui.selected.targets.length) {
          return player !== target;
        }
        return ui.selected.targets.concat([target]).some((target2) => target2.countCards("h")) && player !== target;
      },
      selectTarget: 2,
      /*filterAddedTarget(card, player, target, preTarget) {
      	return target !== preTarget && target !== player && [target, preTarget].some(current => current.countCards("h"));
      },*/
      multicheck(card, player) {
        return game.hasPlayer((current) => {
          return current !== player && game.hasPlayer((currentx) => {
            return currentx !== player && currentx !== current && [currentx, current].some((target) => target.countCards("h"));
          });
        });
      },
      complexSelect: true,
      complexTarget: true,
      multitarget: true,
      async content(event, trigger, player) {
        const { targets } = event;
        if (targets.length < 2) {
          return;
        }
        targets[0].swapHandcards(targets[1]);
      },
      ai: {
        order: 6,
        useful: 1.2,
        value: 7,
        result: {
          target(player, target) {
            var _a;
            const list = [];
            let targets = ui.selected.targets.slice();
            const players = game.filterPlayer();
            if (targets.length === 0) {
              for (const current of players) {
                if (current !== player && get.attitude(player, current) > 3) {
                  list.push(current);
                }
              }
              list.sort((a, b) => a.countCards("h") - b.countCards("h"));
              if (target === list[0]) {
                return get.attitude(player, target);
              }
              return -get.attitude(player, target);
            } else {
              const from = ui.selected.targets[0];
              for (const current of players) {
                if (current !== player && get.attitude(player, current) < 1) {
                  list.push(current);
                }
              }
              list.sort((a, b) => b.countCards("h") - a.countCards("h"));
              if (from.countCards("h") >= ((_a = list[0]) == null ? void 0 : _a.countCards("h"))) {
                return -get.attitude(player, target);
              }
              for (const current of list) {
                if (from.countCards("h") >= current.countCards("h")) {
                  break;
                }
                const count = current.countCards("h") - from.countCards("h");
                if (count < 2 && from.countCards("h") >= 2) {
                  return -get.attitude(player, target);
                }
                if (target === current) {
                  return get.attitude(player, target);
                }
                return -get.attitude(player, target);
              }
            }
          }
        },
        tag: {
          multitarget: 1,
          norepeat: 1
        }
      }
    },
    //武圣归来
    guilai: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      deadTarget: true,
      filterTarget(card, player, target) {
        if (get.mode() === "versus" && _status.mode === "two") {
          return player.isFriendOf(target) && player !== target && target.isDead();
        }
        return player !== target && target.isDead();
      },
      modTarget(card, player, target) {
        return player !== target && target.isDead();
      },
      async content(event, trigger, player) {
        const { target } = event;
        if (!target.isDead()) {
          return;
        }
        await target.reviveEvent();
        await target.draw(3);
      },
      ai: {
        order: 10,
        useful: 3.5,
        value: 7.5,
        result: {
          target: 1
        }
      }
    },
    //新杀的劝酒
    khquanjiux: {
      global: ["khquanjiux_skill"],
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      notarget: true,
      wuxieable: false,
      async content(event, trigger, player) {
        const targets = game.filterPlayer().sortBySeat();
        player.line(targets);
        for (const target2 of targets) {
          const num = get.rand(1, target2.countCards("h"));
          const cards = target2.getCards("h").randomGets(num);
          if (!cards.length) {
            continue;
          }
          target2.addGaintag(cards, "khquanjiux_tag");
          cards.forEach((card) => {
            game.broadcastAll((card2) => {
              var _a;
              if (!((_a = card2.storage) == null ? void 0 : _a.khquanjiux)) {
                card2.storage.khquanjiux = [card2.suit, card2.number, card2.name, card2.nature];
              }
              card2.init([card2.suit, card2.number, "jiu"]);
            }, card);
          });
        }
        let target;
        while (true) {
          target = (target == null ? void 0 : target.getNext()) || player;
          if (!(target == null ? void 0 : target.isIn())) {
            continue;
          }
          const result = await target.chooseToRespond("\u529D\u9152\uFF1A\u6253\u51FA\u4E00\u5F20\u3010\u9152\u3011\u5426\u5219\u53D7\u5230\u6BCF\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u76841\u70B9\u4F24\u5BB3", (card) => get.name(card) === "jiu").set("ai", () => 114514).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            const damage = game.filterPlayer2((current) => current !== target).sortBySeat();
            if (damage.length) {
              while (damage.length && target.isIn()) {
                const current = damage.shift();
                if (current.isIn()) {
                  current.line(target, "yellow");
                  await target.damage(current);
                }
              }
            }
            break;
          }
        }
      },
      ai: {
        order: 1,
        useful: 3,
        value: 7.5,
        result: {
          player: 1
        },
        tag: {
          damage: 0.6,
          multitarget: 1,
          multineg: 1
        }
      }
    },
    //你死我活 —— by 点点
    nisiwohuo: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable(card, player) {
        return game.hasPlayer((target) => target !== player);
      },
      notarget: true,
      wuxieable: false,
      global: "nisiwohuo_end",
      async content(event, trigger, player) {
        player.$skill(get.translation(event.name), null, "thunder", null, "shen_jiaxu");
        await game.delayx();
        const targets = game.filterPlayer((target2) => target2 !== player).sortBySeat();
        if (!targets.length) {
          return;
        }
        player.line(targets);
        game.broadcastAll((event2) => {
          if (!Array.isArray(_status.nisiwohuo)) {
            _status.nisiwohuo = [];
          }
          _status.nisiwohuo.push(event2);
        }, event);
        let count = 0;
        const goon = () => {
          var _a;
          if (!((_a = _status.nisiwohuo) == null ? void 0 : _a.includes(event))) {
            return false;
          }
          return true;
        };
        let target = player;
        while (goon() && count < 100 && (target == null ? void 0 : target.isIn())) {
          count++;
          target = target.getNext();
          if (!(target == null ? void 0 : target.isIn()) || target === player) {
            continue;
          }
          const result = await target.chooseToUse(
            "\u4F60\u6B7B\u6211\u6D3B\uFF1A\u5BF9\u8DDD\u79BB\u4E3A1\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u5931\u53BB1\u70B9\u4F53\u529B",
            (...args) => {
              const card = args[0];
              if (get.name(card) !== "sha") {
                return false;
              }
              return lib.filter.filterCard(...args);
            },
            (...args) => {
              const [card, player2, target2] = args;
              if (player2 === target2) {
                return false;
              }
              const dist = get.distance(player2, target2);
              if (dist > 1) {
                if (game.hasPlayer((current) => current !== player2 && get.distance(player2, current) < dist)) {
                  return false;
                }
              }
              return lib.filter.filterTarget(...args);
            }
          ).set("ai2", (...args) => get.effect_use(...args) - get.event().effect).set("effect", get.effect(target, { name: "losehp" }, target, target)).set("addCount", false).forResult();
          if (!goon()) {
            break;
          }
          if (!(result == null ? void 0 : result.bool)) {
            await target.loseHp();
            await game.delayx();
            if (!goon()) {
              break;
            }
          }
        }
      },
      ai: {
        order: 1,
        useful: 5.5,
        value: 10,
        result: {
          player: 1
        },
        tag: {
          //damage: 0.5,
          multitarget: 1,
          multineg: 1
        }
      }
    },
    //无天无界照搬无中ai
    wutian: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      selectTarget: -1,
      toself: true,
      filterTarget(card, player, target) {
        return target === player;
      },
      modTarget: true,
      async content(event, trigger, player) {
        const next = get.info("olzhouxi").content(event, trigger, event.target);
        if (next) {
          await next;
        }
      },
      //用的无中的ai改的
      ai: {
        wuxie(target, card, player, viewer) {
          if (get.attitude(viewer, player._trueMe || player) > 0) {
            return 0;
          }
        },
        basic: {
          order: 7,
          useful: 3.5,
          value: 9.5
        },
        result: {
          target: 2
        }
      }
    },
    //兄弟齐心ai修改自推心置腹
    qixin: {
      audio: true,
      fullskin: true,
      enable: true,
      type: "trick",
      filterTarget: lib.filter.notMe,
      modTarget: lib.filter.notMe,
      async content(event, trigger, player) {
        var _a, _b, _c;
        const target = event.target;
        const cards1 = player.getCards("h");
        const cards2 = target.getCards("h");
        if (!cards1.length && !cards2.length) {
          return;
        }
        await game.loseAsync({
          lose_list: [
            [player, cards1],
            [target, cards2]
          ]
        }).setContent("chooseToCompareLose");
        const result = await target.chooseToMove(`\u5144\u5F1F\u540C\u5FC3\uFF1A\u8BF7\u5206\u914D${get.translation(player)}\u548C\u4F60\u7684\u624B\u724C`, true, "allowChooseAll").set("list", [
          [`${get.translation(player)}\u83B7\u5F97\u7684\u724C`, cards1],
          ["\u4F60\u83B7\u5F97\u7684\u724C", cards2]
        ]).set("processAI", (list) => {
          const player2 = get.player();
          const target2 = get.event().getParent().player;
          const att = get.attitude(player2, target2);
          const cards12 = get.event().cards1;
          const cardx1 = cards12.filter((card) => card.name === "du");
          const cardy1 = cards12.removeArray(cardx1);
          const cards22 = get.event().cards2;
          const cardx2 = cards22.filter((card) => card.name === "du");
          const cardy2 = cards22.removeArray(cardx2);
          switch (get.sgn(att)) {
            case 1: {
              const cards = cards12.concat(cards22);
              const cardsx = cards.filter((card) => 8 - get.value(card, target2));
              return [cardsx, cards.removeArray(cardsx)];
            }
            case 0:
            case -1:
              return [cardx1.concat(cardx2), cardy1.concat(cardy2)];
          }
        }).set("cards1", cards1).set("cards2", cards2).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.moved) == null ? void 0 : _a.length)) {
          if ((_b = result.moved[0]) == null ? void 0 : _b.length) {
            await player.gain(result.moved[0], "draw");
          }
          if ((_c = result.moved[1]) == null ? void 0 : _c.length) {
            await target.gain(result.moved[1], "draw");
          }
          const num = player.countCards("h") - target.countCards("h");
          if (num > 0) {
            await target.draw();
          } else if (num < 0) {
            await player.draw();
          }
        }
      },
      ai: {
        order: 5,
        tag: {
          loseCard: 1,
          gain: 1
        },
        wuxie(target, card, player, viewer) {
          if (get.attitude(player, target) > 0 && get.attitude(viewer, player) > 0) {
            return 0;
          }
        },
        result: {
          target(player, target) {
            if (get.attitude(player, target) <= 0) {
              return 0;
            }
            return 1 + target.countCards("h");
          }
        }
      }
    },
    //两肋插刀照搬增兵减灶ai
    chadao: {
      audio: true,
      fullskin: true,
      enable: true,
      type: "trick",
      filterTarget: lib.filter.notMe,
      modTarget: true,
      async content(event, trigger, player) {
        const cards = [];
        while (cards.length < 2) {
          const card = get.cardPile((card2) => get.is.damageCard(card2) && !cards.includes(card2));
          if (card) {
            cards.add(card);
          } else {
            break;
          }
        }
        if (cards.length) {
          await event.target.gain(cards, "gain2");
        }
      },
      //增兵减灶的ai
      ai: {
        order: 7,
        useful: 3.5,
        value: 8,
        tag: {
          draw: 2
        },
        result: {
          target(player, target) {
            if (target.hasJudge("lebu")) {
              return 0;
            }
            return Math.max(1, 2 - target.countCards("h") / 10);
          }
        }
      }
    },
    //劝酒ai不完善
    khquanjiu: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      selectTarget: -1,
      filterTarget: true,
      reverseOrder: true,
      async content(event, trigger, player) {
        const { target } = event;
        const result = await target.chooseToUse("\u529D\u9152\uFF1A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u6216\u70B9\u6570\u4E3A9\u7684\u724C\uFF0C\u5426\u5219\u5931\u53BB1\u70B9\u4F53\u529B", (...args) => {
          const card = args[0];
          if (get.name(card) !== "jiu" && get.number(card) !== "unsure" && get.number(card) !== 9) {
            return false;
          }
          return lib.filter.filterCard(...args);
        }).set("ai2", (...args) => get.effect_use(...args) - _status.event.effect).set("effect", get.effect(target, { name: "losehp" }, target, target)).set("addCount", false).forResult();
        if (!result.bool) {
          await target.loseHp();
        }
      },
      ai: {
        wuxie(target, card, player, viewer, status) {
          const att = get.attitude(viewer, target);
          const eff = get.effect(target, card, player, target);
          if (Math.abs(att) < 1 || status * eff * att >= 0) {
            return 0;
          }
          return 1;
        },
        basic: {
          order: 7.2,
          useful: [5, 1],
          value: 5
        },
        result: {
          player(player, target) {
            let res = 0;
            const att = get.sgnAttitude(player, target);
            res -= att * (0.8 * target.countCards("hs") + 0.6 * target.countCards("e") + 3.6);
            return res;
          },
          target(player, target) {
            return -1;
          }
        },
        tag: {
          respond: 1,
          multitarget: 1,
          multineg: 1
        }
      }
    },
    //落井下石改自趁火打劫的ai
    luojing: {
      global: "luojing_skill",
      audio: true,
      fullskin: true,
      type: "trick",
      ai: {
        order: 1,
        useful: 7,
        value: 9,
        result: {
          target: -1
        }
      },
      filterTarget(card, player, target) {
        return player !== target && target.isDying();
      },
      async content(event, trigger, player) {
        const { target } = event;
        player.$skill(get.translation("luojing"), null, get.groupnature(player.group, "raw"));
        const evt = event.getParent("dying");
        if (evt.player === target) {
          evt.set("skipTao", true);
          evt.untrigger();
          game.log(target, "\u8DF3\u8FC7\u4E86\u6FD2\u6B7B\u7ED3\u7B97");
        }
        player.when({ global: "dieAfter" }).filter((evtx) => evtx.player === target).step(async () => {
          await player.draw();
        });
      }
    },
    //红运当头用的树上开花的ai
    hongyun: {
      enable: true,
      fullskin: true,
      type: "trick",
      toself: true,
      filterTarget(card, player, target) {
        return target !== player && target.countCards("h");
      },
      selectTarget: () => 1,
      changeTarget(player, targets) {
        targets.push(player);
      },
      modTarget: true,
      async content(event, trigger, player) {
        const target = event.target;
        const result = await target.chooseToDiscard(`\u7EA2\u8FD0\u5F53\u5934\uFF1A\u662F\u5426\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u724C\u7136\u540E\u83B7\u5F97\u7B49\u91CF\u7EA2\u6843\u724C`, [1, 2], "he").set("ai", (card) => 6 - get.value(card)).forResult();
        if ((result == null ? void 0 : result.bool) && result.cards) {
          const cards = [];
          while (cards.length < result.cards.length) {
            const card = get.cardPile((card2) => get.suit(card2) === "heart" && !cards.includes(card2));
            if (card) {
              cards.add(card);
            } else {
              break;
            }
          }
          if (cards.length) {
            await target.gain(cards, "gain2", "log");
          } else {
            target.chat("\u65E0\u4E8B\u53D1\u751F");
          }
        }
      },
      //修改树上开花的ai
      ai: {
        wuxie() {
          return 0;
        },
        basic: {
          useful: 3,
          value: 3,
          order: 5
        },
        result: {
          target(player, target, card) {
            const cards = ui.selected.cards.concat(card.cards || []);
            const num = player.countCards("he", (card2) => {
              if (cards.includes(card2)) {
                return false;
              }
              return 6 > get.value(card2);
            });
            if (!num) {
              return 0;
            }
            if (num < 2) {
              return 0.5;
            }
            return 1.2;
          }
        },
        tag: {
          loseCard: 1,
          discard: 1
          //norepeat: 1,
        }
      }
    },
    //生死与共改自趁火打劫的ai
    shengsi: {
      global: "shengsi_skill",
      fullskin: true,
      type: "trick",
      filterTarget(card, player, target) {
        return player !== target && target.isDying();
      },
      async content(event, trigger, player) {
        const { target } = event;
        player.addSkill("shengsi_debuff");
        player.markAuto("shengsi_debuff", target);
        target.recover(2);
      },
      ai: {
        order: 1,
        useful: 4,
        value: 6,
        result: { target: 1 },
        tag: { recover: 2 }
      }
    },
    //雷公ai不完善
    leigong: {
      global: ["leigong_skill"],
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      selectTarget: -1,
      filterTarget: true,
      reverseOrder: true,
      async content(event, trigger, player) {
        const target = event.target;
        target.when("damageBefore").filter((evt) => {
          var _a;
          return evt.getParent(event.name) === event && ((_a = evt.card) == null ? void 0 : _a.name) === "shandian";
        }).step(async (evt, trigger2, player2) => {
          trigger2.card = event.card;
        });
        await target.executeDelayCardEffect("shandian");
      },
      ai: {
        wuxie(target, card, player, viewer, status) {
          const att = get.attitude(viewer, target);
          const eff = get.effect(target, card, player, target);
          if (Math.abs(att) < 1 || status * eff * att >= 0) {
            return 0;
          }
          return 1;
        },
        basic: {
          order: 4,
          useful: [5, 1],
          value: 4
        },
        result: {
          target(player, target) {
            return -1;
          }
        },
        tag: {
          damage: 0.16,
          thunderDamage: 0.16,
          natureDamage: 0.16,
          multitarget: 1,
          multineg: 1
        }
      }
    },
    //有难同当照搬铁索ai
    younan: {
      audio: true,
      fullskin: true,
      type: "trick",
      enable: true,
      selectTarget: -1,
      filterTarget(card, player, target) {
        return !target.isLinked();
      },
      reverseOrder: true,
      async content(event, trigger, player) {
        await event.target.link(true);
      },
      //照搬铁索的ai
      ai: {
        wuxie: (target, card, player, viewer, status) => {
          if (status * get.attitude(viewer, player._trueMe || player) > 0 || target.hasSkillTag("noLink") || target.hasSkillTag("nodamage") || target.hasSkillTag("nofire") || target.hasSkillTag("nothunder")) {
            return 0;
          }
          if (get.damageEffect(target, player, viewer, "thunder") >= 0 || get.damageEffect(target, player, viewer, "fire") >= 0) {
            return 0;
          }
          if (target.hp + target.hujia > 2 && target.mayHaveShan(viewer, "use")) {
            return 0;
          }
        },
        basic: {
          order: 7.3,
          useful: 1.2,
          value: 4
        },
        result: {
          target: (player, target) => {
            if (target.hasSkillTag("link") || target.hasSkillTag("noLink")) {
              return 0;
            }
            const curs = game.filterPlayer((current) => {
              if (current.hasSkillTag("noLink") || current.hasSkillTag("nodamage")) {
                return false;
              }
              return !current.hasSkillTag("nofire") || !current.hasSkillTag("nothunder");
            });
            if (curs.length < 2) {
              return 0;
            }
            const f = target.hasSkillTag("nofire");
            const t = target.hasSkillTag("nothunder");
            let res = 0.9;
            if (f && t || target.hasSkillTag("nodamage")) {
              return 0;
            }
            if (f || t) {
              res = 0.45;
            }
            if (!f && target.getEquip("tengjia")) {
              res *= 2;
            }
            if (!target.isLinked()) {
              res = -res;
            }
            if (ui.selected.targets.length) {
              return res;
            }
            let fs = 0;
            let es = 0;
            const att = get.attitude(player, target);
            let linkf = false;
            let alink = true;
            curs.forEach((i) => {
              const atti = get.attitude(player, i);
              if (atti > 0) {
                fs++;
                if (i.isLinked()) {
                  linkf = true;
                }
              } else if (atti < 0) {
                es++;
                if (!i.isLinked()) {
                  alink = false;
                }
              }
            });
            if (es < 2 && !alink) {
              if (att <= 0 || att > 0 && linkf && fs < 2) {
                return 0;
              }
            }
            return res;
          }
        },
        tag: {
          multitarget: 1,
          multineg: 1,
          norepeat: 1
        }
      }
    }
  },
  skill: {
    //青囊书
    mb_qingnangshu_skill: {
      equipSkill: true,
      onremove(player, skill) {
        player.unmarkSkill(skill);
      },
      //mark: true,
      marktext: "\u4E66",
      intro: {
        markcount(_, player) {
          const cards = lib.card["mb_qingnangshu"].getCards(player);
          const num = cards.reduce((sum, card) => {
            if (get.position(card) === "e") {
              return sum + card[card.cardSymbol].storage.mb_qingnangshu_skill;
            }
            return sum + (card.storage.mb_qingnangshu_skill || lib.card["mb_qingnangshu"].maxNum);
          }, 0);
          if (!num) {
            return "0";
          }
          return `${num}/${lib.card.mb_qingnangshu.maxNum}`;
        },
        content(_, player) {
          const cards = lib.card["mb_qingnangshu"].getCards(player);
          const num = cards.reduce((sum, card) => {
            if (get.position(card) === "e") {
              return sum + card[card.cardSymbol].storage.mb_qingnangshu_skill;
            }
            return sum + (card.storage.mb_qingnangshu_skill || lib.card["mb_qingnangshu"].maxNum);
          }, 0);
          return `<li>\u5269\u4F59\u53EF\u7528${num}\u6B21<br><li>\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002`;
        }
      },
      audio: "zhaohan1.mp3",
      trigger: { player: "phaseZhunbeiBegin" },
      getIndex(event, player) {
        return lib.card["mb_qingnangshu"].getCards(player);
      },
      forced: true,
      popup: false,
      async content(event, trigger, player) {
        var _a, _b;
        if (!lib.card["mb_qingnangshu"].getCards(player).includes(event.indexedData)) {
          return;
        }
        await player.logSkill(event.name);
        let card;
        let vcard;
        if (get.position(event.indexedData) === "e") {
          card = event.indexedData;
          vcard = card[card.cardSymbol];
        } else {
          card = player.getCards("j", (card2) => {
            var _a2;
            const vcard2 = card2[card2.cardSymbol];
            return ((_a2 = vcard2 == null ? void 0 : vcard2.storage) == null ? void 0 : _a2.equipEnable) && vcard2.cards.some((c) => c === event.indexedData);
          })[0];
          vcard = event.indexedData;
        }
        if (typeof ((_a = vcard.storage) == null ? void 0 : _a.mb_qingnangshu_skill) !== "number") {
          (_b = vcard.storage) != null ? _b : vcard.storage = {};
          vcard.storage.mb_qingnangshu_skill = lib.card.mb_qingnangshu.maxNum;
        }
        vcard.storage.mb_qingnangshu_skill--;
        game.log(vcard, "\u51CF\u5C11\u4E86", "#y1\u70B9", "#g\u8010\u4E45\u503C");
        await lib.skill.mb_qingnangshu_skill.broadcast(card, vcard, player, get.position(event.indexedData) !== "e");
        await player.gainMaxHp();
        await player.recover();
      },
      async broadcast(card, vcard, player, inJudge) {
        var _a, _b;
        if (typeof ((_a = vcard.storage) == null ? void 0 : _a.mb_qingnangshu_skill) !== "number") {
          (_b = vcard.storage) != null ? _b : vcard.storage = {};
          vcard.storage.mb_qingnangshu_skill = lib.card.mb_qingnangshu.maxNum;
        }
        game.broadcast(
          (vcard2, storage) => {
            vcard2.storage = storage;
          },
          vcard,
          vcard.storage
        );
        if (!inJudge && get.is.ordinaryCard(vcard)) {
          game.broadcastAll(
            (vcard2, num) => {
              vcard2.cards[0].storage.mb_qingnangshu_skill = num;
            },
            vcard,
            vcard.storage.mb_qingnangshu_skill
          );
        }
        if (player) {
          player.markSkill("mb_qingnangshu_skill");
        }
        if (vcard.storage.mb_qingnangshu_skill <= 0) {
          const cardx = inJudge ? vcard : card;
          if (player) {
            if (cardx) {
              if (inJudge) {
                await player.loseToDiscardpile(card);
              }
              await player.lose(cardx, ui.special);
              player.$throw(cardx, 1e3);
            }
            const cards = lib.card["mb_qingnangshu"].getCards(player);
            if (!cards.length) {
              player.unmarkSkill("mb_qingnangshu_skill");
            } else {
              player.markSkill("mb_qingnangshu_skill");
            }
          } else {
            await game.cardsGotoSpecial(cardx);
          }
          game.log(cardx, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
        }
      }
    },
    //传国玉玺
    mb_chuanguoyuxi_skill: {
      equipSkill: true,
      audio: "weidi",
      audioname2: {
        shen_simayi: "lianpo1.mp3",
        xin_simayi: "lianpo1.mp3",
        new_simayi: "lianpo1.mp3"
      },
      trigger: { player: "phaseDiscardBegin" },
      getIndex(event, player) {
        const cards = player.getVCards("e", (card) => card.name === "mb_chuanguoyuxi");
        return cards.length ? cards : 1;
      },
      forced: true,
      async content(event, trigger, player) {
        await player.draw();
        player.addSkill(`${event.name}_add`);
        player.addMark(`${event.name}_add`, 2, false);
        game.log(player, "\u7684\u624B\u724C\u4E0A\u9650", "#y+2");
        let str = "\u53D7\u547D\u4E8E\u5929\uFF0C\u65E2\u5BFF\u6C38\u660C\uFF01";
        if (!player.isZhu2()) {
          await player.loseHp();
          str = ["\u4F60\u4EEC\u90FD\u5F97\u542C\u6211\u7684\u53F7\u4EE4\uFF01", "\u6211\u624D\u662F\u7687\u5E1D\uFF01"].randomGet();
        }
        player.chat(str);
      },
      subSkill: {
        add: {
          charlotte: true,
          onremove: true,
          mark: true,
          markimage: "image/card/handcard.png",
          intro: {
            content: "\u624B\u724C\u4E0A\u9650+#"
          },
          mod: {
            maxHandcard(player, num) {
              return num + player.countMark("mb_chuanguoyuxi_skill_add");
            }
          }
        }
      }
    },
    qingsuan_record: {
      silent: true,
      charlotte: true,
      trigger: { player: "damageEnd" },
      firstDo: true,
      filter(event, player) {
        return event.source && !player.getStorage("qingsuan_record").includes(event.source);
      },
      async content(event, trigger, player) {
        player.markAuto(event.name, trigger.source);
      }
    },
    jiaoyou_skill: {
      charlotte: true,
      silent: true,
      trigger: { player: "useCard" },
      filter(event, player) {
        var _a;
        if (!event.card) {
          return false;
        }
        const evt = event;
        if ((evt == null ? void 0 : evt.card) !== event.card || ((_a = evt.cards) == null ? void 0 : _a.length) !== 1 || !get.is.damageCard(event.card)) {
          return false;
        }
        return player.hasHistory(
          "lose",
          (evtx) => evtx.getParent() === evt && Object.keys(evtx.gaintag_map).some((i) => {
            return evtx.gaintag_map[i].some((tag) => tag.startsWith("jiaoyou"));
          })
        );
      },
      async content(event, trigger, player) {
        const skill = "jiaoyou";
        const evt = trigger;
        const evtx = player.getHistory(
          "lose",
          (evtx2) => evtx2.getParent() === evt && Object.keys(evtx2.gaintag_map).some((i) => {
            return evtx2.gaintag_map[i].some((tag) => tag.startsWith(skill));
          })
        )[0];
        trigger.baseDamage += Object.keys(evtx.gaintag_map).reduce((sum, i) => {
          const tag = evtx.gaintag_map[i].find((tag2) => tag2.startsWith(skill));
          if (tag) {
            sum += parseInt(tag.slice(skill.length));
          }
          return sum;
        }, 0);
      }
    },
    wangmei_skill: {
      charlotte: true,
      mod: {
        cardname(card, player, name) {
          if (get.suit(card, player) === "club") {
            return "tao";
          }
        }
      },
      marktext: "\u6885",
      mark: true,
      intro: {
        content: "\u6885\u82B1\u724C\u89C6\u4E3A\u3010\u6843\u3011"
      }
    },
    khquanjiux_skill: {
      charlotte: true,
      silent: true,
      firstDo: true,
      trigger: { player: "loseBefore" },
      filter(event, player) {
        var _a;
        return (_a = event.cards) == null ? void 0 : _a.some((card) => {
          var _a2, _b;
          return (_b = (_a2 = card.storage) == null ? void 0 : _a2.khquanjiux) == null ? void 0 : _b.length;
        });
      },
      async content(event, trigger, player) {
        const cards = trigger.cards.filter((card) => {
          var _a, _b;
          return (_b = (_a = card.storage) == null ? void 0 : _a.khquanjiux) == null ? void 0 : _b.length;
        });
        game.broadcastAll((cards2) => {
          cards2.forEach((card) => {
            var _a, _b;
            if ((_b = (_a = card.storage) == null ? void 0 : _a.khquanjiux) == null ? void 0 : _b.length) {
              card.init(card.storage.khquanjiux);
              delete card.storage.khquanjiux;
            }
          });
        }, cards);
      }
    },
    jinnao_skill: {
      charlotte: true,
      silent: true,
      firstDo: true,
      trigger: { player: "damageBegin3" },
      filter(event, player) {
        return player.hasMark("jinnao_skill");
      },
      async content(event, trigger, player) {
        player.removeMark(event.name, 1);
        trigger.cancel();
      },
      intro: {
        name: "\u91D1\u94D9\uFF08\u91D1\uFF09",
        name2: "\u91D1",
        content: "mark",
        markcount: "mark"
      }
    },
    yinglang_skill: {
      charlotte: true,
      silent: true,
      firstDo: true,
      trigger: { player: "useCardToPlayered" },
      filter(event, player) {
        return event.target.countGainableCards(player, "he") && event.target !== player;
      },
      async content(event, trigger, player) {
        await player.gainPlayerCard(trigger.target, "he", true);
      },
      mark: true,
      intro: {
        content: "\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\u83B7\u5F97\u5176\u4E00\u5F20\u724C"
      },
      ai: {
        effect: {
          player_use(card, player, target) {
            if (!target || target.countCards("h") || !target.countCards("e")) {
              return;
            }
            const filter = (card2) => {
              var _a;
              return get.type(card2) === "equip" && ((_a = get.info(card2)) == null ? void 0 : _a.toself) === false;
            };
            if (filter(card) && target.getCards("e").every((cardx) => filter(cardx))) {
              return "zeroplayertarget";
            }
          }
        }
      }
    },
    youfu_skill: {
      popup: false,
      charlotte: true,
      onremove: true,
      trigger: { player: "useCard2" },
      filter(event, player) {
        if (!["basic", "trick"].includes(get.type(event.card))) {
          return false;
        }
        if (!Array.isArray(event.targets) || !event.targets.includes(player)) {
          return false;
        }
        return game.hasPlayer((target) => {
          if (!player.getStorage("youfu_skill").includes(target)) {
            return false;
          }
          return !event.targets.includes(target) && lib.filter.targetEnabled2(event.card, player, target);
        });
      },
      async cost(event, trigger, player) {
        const targets = game.filterPlayer((target) => {
          if (!player.getStorage("youfu_skill").includes(target)) {
            return false;
          }
          return !trigger.targets.includes(target) && lib.filter.targetEnabled2(trigger.card, player, target);
        });
        if (targets.length === 1) {
          const target = targets[0];
          const { bool } = await player.chooseBool(get.prompt(event.skill, target), `\u4EE4${get.translation(target)}\u4E5F\u6210\u4E3A${get.translation(trigger.card)}\u7684\u76EE\u6807`).forResult();
          event.result = { bool, targets };
        } else {
          event.result = await player.chooseTarget(
            get.prompt(event.skill),
            `\u4EE4\u4EFB\u610F\u540D\u3010\u6709\u798F\u540C\u4EAB\u3011\u7684\u76EE\u6807\u89D2\u8272\u4E5F\u6210\u4E3A${get.translation(trigger.card)}\u7684\u76EE\u6807`,
            (card, player2, target) => {
              const trigger2 = get.event().getTrigger();
              if (!player2.getStorage("youfu_skill").includes(target)) {
                return false;
              }
              return !trigger2.targets.includes(target) && lib.filter.targetEnabled2(trigger2.card, player2, target);
            },
            [1, targets.length]
          ).set("ai", (target) => {
            const player2 = get.player();
            const trigger2 = get.event().getTrigger();
            return get.effect(target, trigger2.card, player2, player2);
          }).forResult();
        }
      },
      async content(event, trigger, player) {
        player.line(event.targets);
        trigger.targets.addArray(event.targets);
        game.log(event.targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
      },
      mark: true,
      intro: {
        content: "\u5BF9\u81EA\u5DF1\u4F7F\u7528\u57FA\u672C\u724C\u548C\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u53EF\u4EE5\u989D\u5916\u6307\u5B9A $ \u4E3A\u76EE\u6807"
      }
    },
    nisiwohuo_end: {
      trigger: { global: "die" },
      firstDo: true,
      silent: true,
      async content(event, trigger, player) {
        game.broadcastAll(() => {
          var _a;
          if ((_a = _status.nisiwohuo) == null ? void 0 : _a.length) {
            delete _status.nisiwohuo;
          }
        });
      }
    },
    luojing_skill: {
      trigger: { global: "dying" },
      firstDo: true,
      silent: true,
      filter(event, player) {
        if (event.player === player) {
          return false;
        }
        if (!lib.filter.targetEnabled({ name: "luojing" }, player, event.player)) {
          return false;
        }
        if (event.player.hp > 0) {
          return false;
        }
        return player.hasUsableCard("luojing");
      },
      async content(event, trigger, player) {
        player.chooseToUse(
          get.prompt("luojing", trigger.player).replace(/发动/, "\u4F7F\u7528"),
          (card, player2) => {
            if (get.name(card) !== "luojing") {
              return false;
            }
            return lib.filter.cardEnabled(card, player2, "forceEnable");
          },
          -1
        ).set("sourcex", trigger.player).set("filterTarget", (...args) => {
          const [card, player2, target] = args;
          if (target !== _status.event.sourcex) {
            return false;
          }
          return lib.filter.targetEnabled(...args);
        }).set("targetRequired", true);
      }
    },
    shengsi_skill: {
      trigger: { global: "dying" },
      silent: true,
      filter(event, player) {
        if (event.player === player) {
          return false;
        }
        if (!lib.filter.targetEnabled({ name: "shengsi" }, player, event.player)) {
          return false;
        }
        if (event.player.hp > 0) {
          return false;
        }
        return player.hasUsableCard("shengsi");
      },
      async content(event, trigger, player) {
        player.chooseToUse(
          get.prompt("shengsi", trigger.player).replace(/发动/, "\u4F7F\u7528"),
          (card, player2) => {
            if (get.name(card) !== "shengsi") {
              return false;
            }
            return lib.filter.cardEnabled(card, player2, "forceEnable");
          },
          -1
        ).set("sourcex", trigger.player).set("filterTarget", (...args) => {
          const [card, player2, target] = args;
          if (target !== _status.event.sourcex) {
            return false;
          }
          return lib.filter.targetEnabled(...args);
        }).set("targetRequired", true);
      }
    },
    shengsi_debuff: {
      charlotte: true,
      forced: true,
      popup: false,
      intro: {
        content: "\u4F60\u4E0E$\u751F\u6B7B\u4E0E\u5171"
      },
      marktext: "\u751F",
      mark: true,
      trigger: { global: "dieAfter" },
      filter(event, player) {
        return player.getStorage("shengsi_debuff").includes(event.player);
      },
      async content(event, trigger, player) {
        player.$skill(get.translation("shengsi"), null, get.groupnature(player.group, "raw"));
        player.unmarkAuto(event.name, trigger.player);
        player.die();
      }
    },
    leigong_skill: {
      silent: true,
      firstDo: true,
      trigger: { player: "useCardEnd" },
      filter(event, player) {
        return event.card.name === "leigong";
      },
      async content(event, trigger, player) {
        const num = game.countPlayer2((target) => target.hasHistory("damage", (evt) => evt.getParent(4) === trigger && evt.notLink()));
        if (num > 0) {
          await player.draw(num);
        }
      }
    },
    chadaox_skill: {
      charlotte: true,
      popup: false,
      trigger: { player: ["damageBegin4", "loseHpBegin"] },
      filter(event, player) {
        return game.hasPlayer((target) => {
          if (target === player || !target.isFriendOf(player)) {
            return false;
          }
          return !(event._chadaox_skill_players || []).includes(target);
        });
      },
      async cost(event, trigger, player) {
        const targets = game.filterPlayer((target) => {
          if (target === player || !target.isFriendOf(player)) {
            return false;
          }
          return !(trigger._chadaox_skill_players || []).includes(target);
        });
        event.result = targets.length > 1 ? await player.chooseTarget(
          `\u4E24\u808B\u63D2\u5200\uFF1A\u4F60\u987B\u9009\u62E9\u4E00\u540D\u961F\u53CB\u66FF\u4F60\u627F\u53D7\u6B64${trigger.name === "damage" ? "\u53D7\u5230\u4F24\u5BB3" : "\u5931\u53BB\u4F53\u529B"}\u7684\u6548\u679C`,
          (card, player2, target) => {
            const trigger2 = get.event().getTrigger();
            if (target === player2) {
              return false;
            }
            if (!target.isFriendOf(player2)) {
              target.prompt("\u4E0D\u662F\u961F\u53CB", "fire");
              return false;
            }
            if ((trigger2._chadaox_skill_players || []).includes(target)) {
              target.prompt("\u5DF2\u8F6C\u79FB\u8FC7", "orange");
              return false;
            }
            return true;
          },
          true,
          1
        ).set("ai", (target) => get.damageEffect(target, get.event().getTrigger().source, target, get.event().getTrigger().nature)).forResult() : {
          bool: true,
          targets
        };
      },
      async content(event, trigger, player) {
        const target = event.targets[0];
        player.logSkill(event.name, target);
        game.log(target, "\u66FF", player, `\u627F\u53D7\u4E86${trigger.name === "damage" ? "\u53D7\u5230" : "\u5931\u53BB"}\u7684${get.cnNumber(trigger.num)}\u70B9${trigger.nature ? `${get.translation(trigger.nature)}\u5C5E\u6027` : ""}${trigger.name === "damage" ? "\u4F24\u5BB3" : "\u4F53\u529B"}`);
        if (!trigger._chadaox_skill_players) {
          trigger._chadaox_skill_players = [];
        }
        trigger._chadaox_skill_players.add(player);
        trigger.player = target;
      }
    },
    yifu_skill: {
      charlotte: true,
      forced: true,
      intro: {
        content: "\u4F60\u662F$\u7684\u4E49\u7236"
      },
      nopop: true,
      marktext: "\u7236",
      mark: true,
      trigger: { global: "phaseZhunbeiBegin" },
      filter(event, player) {
        return player.getStorage("yifu_skill").includes(event.player) && event.player.countCards("he");
      },
      logTarget: "player",
      async content(event, trigger, player) {
        const target = trigger.player;
        await target.chooseToGive(true, "he", player).set("prompt", `\u4E49\u7236\uFF1A\u9009\u62E9\u4E00\u5F20\u724C\u5B5D\u656C\u7ED9${get.translation(player)}`).forResult();
      },
      subSkill: {
        son: {
          intro: {
            content: "\u4F60\u662F$\u7684\u4E49\u5B50"
          },
          marktext: "\u5B50",
          mark: true
        }
      }
    }
  },
  translate: {
    mb_qingnangshu: "\u9752\u56CA\u4E66",
    mb_qingnangshu_bg: "\u4E66",
    mb_qingnangshu_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF08\u5269\u4F593\u6B21\uFF09\u3002",
    mb_qingnangshu_append: '<span style="font-family: yuanli">\u4F60\u4E5F\u4F1A\u662D\u6C49\uFF1F</span>',
    mb_qingnangshu_skill: "\u9752\u56CA\u4E66",
    mb_qingnangshu_skill_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF08\u5269\u4F593\u6B21\uFF09\u3002",
    mb_chuanguoyuxi: "\u4F20\u56FD\u7389\u73BA",
    mb_chuanguoyuxi_bg: "\u73BA",
    mb_chuanguoyuxi_info: "\u9501\u5B9A\u6280\uFF0C\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u4E14\u624B\u724C\u4E0A\u9650\u6C38\u4E45+2\uFF0C\u7136\u540E\u82E5\u4F60\u4E0D\u4E3A\u4E3B\u516C\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
    mb_chuanguoyuxi_append: '<span style="font-family: yuanli">\u53D7\u547D\u4E8E\u5929\uFF0C\u65E2\u5BFF\u6C38\u660C\uFF01</span>',
    mb_chuanguoyuxi_skill: "\u4F20\u56FD\u7389\u73BA",
    mb_chuanguoyuxi_skill_info: "\u9501\u5B9A\u6280\uFF0C\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u4E14\u624B\u724C\u4E0A\u9650\u6C38\u4E45+2\uFF0C\u7136\u540E\u82E5\u4F60\u4E0D\u4E3A\u4E3B\u516C\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
    jianhao: "\u89C1\u597D\u5C31\u6536",
    jianhao_bg: "\u6536",
    jianhao_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u4F7F\u7528\u3002\u4F60\u5C55\u793A\u724C\u5806\u9876\u4E00\u5F20\u724C\uFF0C\u731C\u6D4B\u724C\u5806\u9876\u7684\u4E0B\u5F20\u724C\u70B9\u6570\u5927\u4E8E\u6216\u5C0F\u4E8E\u6B64\u724C\u5E76\u5C55\u793A\u3002\u82E5\u731C\u5BF9\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A1.\u83B7\u5F97\u6240\u6709\u5C55\u793A\u724C\uFF1B2.\u518D\u6B21\u731C\u6D4B\u3002",
    wangmei: "\u671B\u6885\u6B62\u6E34",
    wangmei_bg: "\u6885",
    wangmei_skill: "\u671B\u6885\u6B62\u6E34",
    wangmei_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3002\u76F4\u5230\u8BE5\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\uFF0C\u5176\u6240\u6709\u6885\u82B1\u624B\u724C\u5747\u89C6\u4E3A\u3010\u6843\u3011\u3002",
    zhisi: "\u81F3\u6B7B\u65B9\u4F11",
    zhisi_bg: "\u4F11",
    zhisi_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u4F7F\u7528\u3002\u76EE\u6807\u5C06\u4F53\u529B\u4E0A\u9650\u51CF\u5C11\u81F31\u3002\u5176\u6BCF\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4FBF\u53EF\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011\uFF08\u81F3\u591A\u4F7F\u7528\u4E5D\u5F20\uFF09\u3002",
    get qingsuan() {
      return Math.random() > 0.05 ? "\u6E05\u7B97" : "\u9752\u849C";
    },
    qingsuan_bg: "\u7B97",
    qingsuan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u4F7F\u7528\u3002\u5BF9\u5176\u968F\u673A\u9020\u62100~2\u70B9\u4F24\u5BB3\u3002",
    jiaoyou: "\u706B\u4E0A\u6D47\u6CB9",
    jiaoyou_skill: "\u706B\u4E0A\u6D47\u6CB9",
    jiaoyou_bg: "\u6CB9",
    jiaoyou_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\u3002\u76EE\u6807\u4F9D\u6B21\u5C55\u793A\u624B\u724C\u4E2D\u7684\u4F24\u5BB3\u724C\uFF0C\u8FD9\u4E9B\u724C\u9020\u6210\u7684\u4F24\u5BB3+1\u76F4\u5230\u79BB\u5F00\u5176\u624B\u724C\u533A\u3002",
    haoyun: "\u597D\u8FD0",
    haoyun_bg: "\u8FD0",
    haoyun_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u4F7F\u7528\u3002\u4F60\u9009\u62E9\u4E00\u79CD\u989C\u8272\uFF0C\u7136\u540E\u5F00\u59CB\u5224\u5B9A\u3002\u5982\u679C\u989C\u8272\u4E3A\u4F60\u9009\u62E9\u7684\u989C\u8272\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\u4E14\u91CD\u590D\u6B64\u6D41\u7A0B\u3002",
    liehuo: "\u70C8\u706B",
    liehuo_bg: "\u70C8",
    liehuo_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u4F60\u548C\u76EE\u6807\u6697\u4E2D\u9009\u62E9\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6709\u89D2\u8272\u4E0E\u4F60\u9009\u62E9\u7684\u724C\u989C\u8272\u76F8\u540C\uFF0C\u4F60\u5F03\u7F6E\u4F60\u9009\u62E9\u7684\u724C\u5BF9\u8FD9\u4E9B\u89D2\u8272\u5404\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
    shenbing: "\u795E\u5175",
    shenbing_bg: "\u5175",
    shenbing_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u76EE\u6807\u5F03\u7F6E\u88C5\u5907\u533A\u6240\u6709\u724C\u6216\u4F9D\u6B21\u4F7F\u7528\u724C\u5806\u4E0D\u540C\u526F\u7C7B\u578B\u7684\u88C5\u5907\u724C\u5404\u4E00\u5F20\u3002",
    jinnao: "\u91D1\u94D9",
    jinnao_skill: "\u91D1\u94D9",
    jinnao_bg: "\u91D1",
    get jinnao_info() {
      const str = get.mode() === "versus" && _status.mode === "two" ? "\u4E00\u540D\u961F\u53CB" : "\u4E00\u540D\u5176\u4ED6\u89D2\u8272";
      return `\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9${str}\u4F7F\u7528\uFF0C\u4EE4\u4F60\u548C\u76EE\u6807\u83B7\u5F97\u4E00\u4E2A\u300C\u91D1\u300D\u6807\u8BB0\u3002\uFF08\u5F53\u76EE\u6807\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u5176\u79FB\u53BB\u4E00\u4E2A\u300C\u91D1\u300D\u9632\u6B62\u6B64\u4F24\u5BB3\uFF09`;
    },
    yinglang: "\u9E70\u72FC",
    yinglang_skill: "\u9E70\u72FC",
    yinglang_bg: "\u9E70",
    yinglang_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u76EE\u6807\u672C\u8F6E\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u83B7\u5F97\u8BE5\u76EE\u6807\u4E00\u5F20\u724C\u3002",
    youfu: "\u6709\u798F\u540C\u4EAB",
    youfu_skill: "\u6709\u798F\u540C\u4EAB",
    youfu_bg: "\u798F",
    get youfu_info() {
      const str = get.mode() === "versus" && _status.mode === "two" ? "\u4E00\u540D\u961F\u53CB" : "\u4E00\u540D\u5176\u4ED6\u89D2\u8272";
      return `\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9${str}\u4F7F\u7528\uFF0C\u4EE4\u4F60\u6B64\u9636\u6BB5\u5BF9\u81EA\u5DF1\u4F7F\u7528\u57FA\u672C\u724C\u548C\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u3002`;
    },
    fugui: "\u5BCC\u8D35",
    fugui_bg: "\u5BCC",
    get fugui_info() {
      const str = get.mode() === "versus" && _status.mode === "two" ? "\u4E00\u540D\u961F\u53CB" : "\u4E00\u540D\u5176\u4ED6\u89D2\u8272";
      return `\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9${str}\u4F7F\u7528\uFF0C\u5176\u4E0B\u6B21\u83B7\u5F97\u724C\u540E\u4F60\u6478\u7B49\u91CF\u5F20\u724C\u3002`;
    },
    tangying: "\u8EBA\u8D62",
    tangying_bg: "\u8EBA",
    get tangying_info() {
      const str = get.mode() === "versus" && _status.mode === "two" ? "\u4E00\u540D\u961F\u53CB" : "\u4E00\u540D\u5176\u4ED6\u89D2\u8272";
      return `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u7ED3\u675F\u5F53\u524D\u56DE\u5408\uFF0C\u7136\u540E\u7FFB\u9762\u5E76\u8FDB\u5165\u6258\u7BA1\u72B6\u6001\u3002\u4EE4${str}\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\u9009\u62E9\u989D\u5916\u6267\u884C\u4E00\u4E2A\u6478\u724C\u6216\u51FA\u724C\u9636\u6BB5\u3002`;
    },
    dashi: "\u5927\u5E08",
    dashi_bg: "\u5E08",
    dashi_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4EE4\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u624B\u724C\u3002",
    guilai: "\u6B66\u5723\u5F52\u6765",
    guilai_bg: "\u5F52",
    get guilai_info() {
      const str = get.mode() === "versus" && _status.mode === "two" ? "\u4E00\u540D\u961F\u53CB" : "\u4E00\u540D\u5176\u4ED6\u89D2\u8272";
      return `\u51FA\u724C\u9636\u6BB5\uFF0C\u4EE4${str}\u590D\u6D3B\u3002`;
    },
    khquanjiux: "\u529D\u9152",
    khquanjiux_tag: "\u529D\u9152",
    khquanjiux_bg: "\u529D",
    khquanjiux_info: "\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\uFF0C\u6240\u6709\u89D2\u8272\u624B\u724C\u968F\u673A\u53D8\u6210\u3010\u9152\u3011\uFF0C\u7136\u540E\u4F9D\u6B21\u6253\u51FA\u4E00\u5F20\u3010\u9152\u3011\uFF0C\u91CD\u590D\u6B64\u6D41\u7A0B\u76F4\u5230\u6709\u89D2\u8272\u4E0D\u6253\u51FA\u3010\u9152\u3011\uFF0C\u8BE5\u89D2\u8272\u53D7\u5230\u6BCF\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u3002\u2461\u6B64\u724C\u4E0D\u80FD\u88AB\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u54CD\u5E94\u3002",
    nisiwohuo: "\u4F60\u6B7B\u6211\u6D3B",
    nisiwohuo_end: "\u4F60\u6B7B\u6211\u6D3B",
    nisiwohuo_bg: "\u6B7B",
    nisiwohuo_info: "\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u5176\u4ED6\u6240\u6709\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u76EE\u6807\u4F9D\u6B21\u5BF9\u8DDD\u79BB\u6700\u8FD1\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u5426\u5219\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u91CD\u590D\u6B64\u6D41\u7A0B\u76F4\u81F3\u6709\u4EBA\u6B7B\u4EA1\u3002\u2461\u6B64\u724C\u4E0D\u80FD\u88AB\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u54CD\u5E94\u3002",
    wutian: "\u65E0\u5929\u65E0\u754C",
    wutian_bg: "\u754C",
    wutian_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u81EA\u5DF1\u4F7F\u7528\uFF0C\u4ECE\u4E09\u4E2A\u53EF\u9020\u6210\u4F24\u5BB3\u7684\u6280\u80FD\u4E2D\u9009\u62E9\u4E00\u4E2A\u83B7\u5F97\u81F3\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002",
    qixin: "\u5144\u5F1F\u9F50\u5FC3",
    qixin_bg: "\u9F50",
    qixin_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u5176\u91CD\u65B0\u5206\u914D\u4F60\u4EEC\u7684\u624B\u724C\uFF0C\u7136\u540E\u4F60\u4EEC\u4E2D\u624B\u724C\u8F83\u5C11\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
    chadao: "\u4E24\u808B\u63D2\u5200",
    chadao_bg: "\u63D2",
    chadao_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u5176\u83B7\u5F97\u4E24\u5F20\u4F24\u5BB3\u724C\u3002",
    khquanjiu: "\u529D\u9152",
    khquanjiu_bg: "\u529D",
    khquanjiu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u76EE\u6807\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u6216\u70B9\u6570\u4E3A9\u7684\u724C\uFF0C\u4E0D\u4F7F\u7528\u724C\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
    luojing: "\u843D\u4E95\u4E0B\u77F3",
    luojing_bg: "\u843D",
    luojing_skill: "\u843D\u4E95\u4E0B\u77F3",
    luojing_info: "\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u5BF9\u5176\u4F7F\u7528\uFF0C\u7ED3\u675F\u5176\u6FD2\u6B7B\u7ED3\u7B97\uFF0C\u5176\u6B7B\u4EA1\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
    hongyun: "\u7EA2\u8FD0\u5F53\u5934",
    hongyun_bg: "\u7EA2",
    hongyun_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u4F60\u548C\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u4F60\u4E0E\u5176\u5404\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u7B49\u91CF\u5F20\u7EA2\u6843\u724C\u3002",
    shengsi: "\u751F\u6B7B\u4E0E\u5171",
    shengsi_bg: "\u751F",
    shengsi_skill: "\u751F\u6B7B\u4E0E\u5171",
    shengsi_debuff: "\u751F\u6B7B\u4E0E\u5171",
    shengsi_info: "\u5176\u4ED6\u89D2\u8272\u6FD2\u6B7B\u65F6\uFF0C\u5BF9\u5176\u4F7F\u7528\uFF0C\u4EE4\u5176\u56DE\u590D2\u70B9\u4F53\u529B\uFF0C\u5176\u6B7B\u4EA1\u540E\u4F60\u7ACB\u5373\u6B7B\u4EA1\u3002",
    younan: "\u6709\u96BE\u540C\u5F53",
    younan_bg: "\u96BE",
    younan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u672A\u5904\u4E8E\u8FDE\u73AF\u72B6\u6001\u7684\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u76EE\u6807\u8FDB\u5165\u8FDE\u73AF\u72B6\u6001\u3002",
    leigong: "\u96F7\u516C\u52A9\u6211",
    leigong_skill: "\u96F7\u516C\u52A9\u6211",
    leigong_bg: "\u96F7",
    leigong_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\uFF0C\u4EE4\u76EE\u6807\u4F9D\u6B21\u8FDB\u884C\u4E00\u6B21\u3010\u95EA\u7535\u3011\u5224\u5B9A\uFF0C\u7136\u540E\u6BCF\u6709\u4E00\u540D\u89D2\u8272\u56E0\u6B64\u53D7\u5230\u975E\u4F20\u5BFC\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
    tianlei: "\u5929\u96F7",
    tianlei_bg: "\u96F7",
    tianlei_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\uFF0C\u76EE\u6807\u89D2\u8272\u5C06\u4E00\u5F20\u6765\u81EA\u6E38\u620F\u5916\u7684\u3010\u95EA\u7535\u3011\u653E\u7F6E\u4E8E\u5176\u5224\u5B9A\u533A\u3002",
    chadaox: "\u4E24\u808B\u63D2\u5200",
    chadaox_bg: "\u63D2",
    //致敬传奇啥比光环描述
    chadaox_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4EE4\u573A\u4E0A\u83B7\u5F97\u201C\u4E24\u808B\u63D2\u5200\u201D\u5149\u73AF\u6548\u679C\u3002",
    chadaox_append: "<span style='font-family:yuanli'>\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u6216\u5931\u53BB\u4F53\u529B\u65F6\uFF0C\u5C06\u6B64\u6548\u679C\u8F6C\u79FB\u7ED9\u4E00\u540D\u672C\u6B21\u4E8B\u4EF6\u4E2D\u672A\u88AB\u9009\u62E9\u8FC7\u7684\u961F\u53CB\uFF08\u6CA1\u6709\u5219\u4E0D\u8F6C\u79FB\uFF09\u3002</span>",
    chadaox_skill: "\u4E24\u808B\u63D2\u5200",
    chadaox_skill_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u6216\u5931\u53BB\u4F53\u529B\u65F6\uFF0C\u5C06\u6B64\u6548\u679C\u8F6C\u79FB\u7ED9\u4E00\u540D\u672C\u6B21\u4E8B\u4EF6\u4E2D\u672A\u88AB\u9009\u62E9\u8FC7\u7684\u961F\u53CB\uFF08\u6CA1\u6709\u5219\u4E0D\u8F6C\u79FB\uFF09\u3002",
    yifu: "\u4E49\u7236",
    yifu_bg: "\u7236",
    get yifu_info() {
      const str = get.mode() === "versus" && _status.mode === "two" || get.mode() === "doudizhu" ? "\u4E00\u540D\u961F\u53CB" : "\u4E00\u540D\u5176\u4ED6\u89D2\u8272";
      return `\u51FA\u724C\u9636\u6BB5\uFF0C\u5BF9${str}\u4F7F\u7528\uFF0C\u4F60\u548C\u76EE\u6807\u540C\u65F6\u9009\u62E9\u662F\u5426\u6210\u4E3A\u5BF9\u65B9\u201C\u4E49\u7236\u201D\u5E76\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u4E49\u5B50\u7684\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u5176\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002\uFF08\u82E5\u5747\u9009\u62E9\u662F\u5219\u5148\u786E\u5B9A\u7684\u89D2\u8272\u6210\u4E3A\u201C\u4E49\u7236\u201D\uFF0C\u82E5\u5747\u9009\u62E9\u5426\u5219\u65E0\u4E8B\u53D1\u751F\uFF09\u3002`;
    },
    yifu_skill: "\u4E49\u7236",
    yifu_skill_info: "\u4F60\u7684\u201C\u4E49\u5B50\u201D\u4E8E\u51C6\u5907\u9636\u6BB5\u987B\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002"
  },
  list: [
    ["heart", 9, "mb_qingnangshu"],
    ["spade", 13, "mb_chuanguoyuxi"],
    [lib.suit.randomGet(), get.rand(1, 13), "haoyun"],
    [lib.suit.randomGet(), get.rand(1, 13), "haoyun"],
    [lib.suit.randomGet(), get.rand(1, 13), "jiaoyou"],
    [lib.suit.randomGet(), get.rand(1, 13), "jiaoyou"],
    [lib.suit.randomGet(), get.rand(1, 13), "qingsuan"],
    [lib.suit.randomGet(), get.rand(1, 13), "qingsuan"],
    [lib.suit.randomGet(), get.rand(1, 13), "zhisi"],
    [lib.suit.randomGet(), get.rand(1, 13), "zhisi"],
    [lib.suit.randomGet(), get.rand(1, 13), "wangmei"],
    [lib.suit.randomGet(), get.rand(1, 13), "wangmei"],
    [lib.suit.randomGet(), get.rand(1, 13), "jianhao"],
    [lib.suit.randomGet(), get.rand(1, 13), "jianhao"],
    [lib.suit.randomGet(), get.rand(1, 13), "tianlei"],
    [lib.suit.randomGet(), get.rand(1, 13), "tianlei"],
    [lib.suit.randomGet(), get.rand(1, 13), "chadaox"],
    [lib.suit.randomGet(), get.rand(1, 13), "chadaox"],
    [lib.suit.randomGet(), get.rand(1, 13), "yifu"],
    [lib.suit.randomGet(), get.rand(1, 13), "yifu"],
    [lib.suit.randomGet(), get.rand(1, 13), "liehuo"],
    [lib.suit.randomGet(), get.rand(1, 13), "liehuo"],
    [lib.suit.randomGet(), get.rand(1, 13), "shenbing"],
    [lib.suit.randomGet(), get.rand(1, 13), "shenbing"],
    [lib.suit.randomGet(), get.rand(1, 13), "jinnao"],
    [lib.suit.randomGet(), get.rand(1, 13), "jinnao"],
    [lib.suit.randomGet(), get.rand(1, 13), "yinglang"],
    [lib.suit.randomGet(), get.rand(1, 13), "yinglang"],
    [lib.suit.randomGet(), get.rand(1, 13), "youfu"],
    [lib.suit.randomGet(), get.rand(1, 13), "youfu"],
    [lib.suit.randomGet(), get.rand(1, 13), "fugui"],
    [lib.suit.randomGet(), get.rand(1, 13), "fugui"],
    [lib.suit.randomGet(), get.rand(1, 13), "tangying"],
    [lib.suit.randomGet(), get.rand(1, 13), "tangying"],
    [lib.suit.randomGet(), get.rand(1, 13), "guilai"],
    [lib.suit.randomGet(), get.rand(1, 13), "dashi"],
    [lib.suit.randomGet(), get.rand(1, 13), "dashi"],
    ["spade", 13, "khquanjiux"],
    ["diamond", 13, "khquanjiux"],
    ["heart", 13, "khquanjiux"],
    ["club", 13, "khquanjiux"],
    ["spade", 13, "nisiwohuo"],
    ["diamond", 13, "nisiwohuo"],
    ["heart", 13, "nisiwohuo"],
    ["club", 13, "nisiwohuo"],
    ["heart", 13, "wutian"],
    ["club", 13, "wutian"],
    ["diamond", 11, "qixin"],
    ["heart", 11, "qixin"],
    ["spade", 10, "chadao"],
    ["diamond", 10, "chadao"],
    ["heart", 10, "chadao"],
    ["club", 10, "chadao"],
    ["diamond", 12, "khquanjiu"],
    ["heart", 12, "khquanjiu"],
    ["heart", 5, "hongyun"],
    ["spade", 5, "hongyun"],
    ["club", 5, "hongyun"],
    ["heart", 7, "luojing"],
    ["club", 7, "luojing"],
    ["diamond", 4, "shengsi"],
    ["heart", 4, "shengsi"],
    ["diamond", 8, "leigong"],
    ["heart", 8, "leigong"],
    ["spade", 8, "leigong"],
    ["spade", 6, "younan"],
    ["diamond", 6, "younan"],
    ["heart", 6, "younan"],
    ["club", 6, "younan"]
  ]
};
export {
  huodong_default as default,
  type
};
