import { lib, game, ui, get, ai, _status } from "noname";
const skills = {
  //孙邵重置
  mbdingyi: {
    audio: "mjdingyi",
    forced: true,
    trigger: {
      player: "enterGame",
      global: "phaseBefore"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const result2 = await player.chooseButtonTarget({
        createDialog: [
          "\u5B9A\u4EEA\uFF1A\u9009\u62E9\u4E00\u9879\u6548\u679C\u4EE4\u4EFB\u610F\u540D\u89D2\u8272\u83B7\u5F97",
          [
            [
              ["draw", "\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+1"],
              ["maxhand", "\u624B\u724C\u4E0A\u9650+2"],
              ["attack", "\u653B\u51FB\u8303\u56F4+1"],
              ["dying", "\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\u56DE\u590D1\u70B9\u4F53\u529B"]
            ],
            "textbutton"
          ]
        ],
        forced: true,
        selectTarget: [1, Infinity],
        ai1(button) {
          return button.link == ["draw", "dying"].randomGet();
        },
        ai2(target) {
          return get.attitude(get.player(), target);
        }
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length) && ((_b = result2.links) == null ? void 0 : _b.length)) {
        const targets = result2.targets.sortBySeat();
        player.line(targets);
        const link = result2.links[0];
        for (const target of targets) {
          target.addSkill(event.name + "_buff");
          if (!target.storage.mbdingyi_buff) {
            target.storage.mbdingyi_buff = [0, 0, 0, 0];
          }
          const storage = target.storage.mbdingyi_buff;
          switch (link) {
            case "draw":
              storage[0]++;
              break;
            case "maxhand":
              storage[1] += 2;
              break;
            case "attack":
              storage[2]++;
              break;
            case "dying":
              storage[3]++;
              break;
            default:
              break;
          }
          target.setStorage(event.name + "_buff", storage, true);
        }
      }
    },
    subSkill: {
      buff: {
        charlotte: true,
        forced: true,
        init(player, skill) {
          if (!player.storage[skill]) {
            player.storage[skill] = [0, 0, 0, 0];
          }
        },
        onremove: true,
        intro: {
          markcount: () => 0,
          content(storage, player) {
            storage != null ? storage : storage = [0, 0, 0, 0];
            let str = "\u5B9A\u4EEA\u5DF2\u83B7\u5F97\u6548\u679C\uFF1A";
            if (!storage.some((i) => i > 0)) {
              return "\u5F53\u524D\u65E0\u5B9A\u4EEA\u6548\u679C";
            }
            if (storage[0] > 0) {
              str += `<li>\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+${storage[0]}`;
            }
            if (storage[1] > 0) {
              str += `<li>\u624B\u724C\u4E0A\u9650+${storage[1]}`;
            }
            if (storage[2] > 0) {
              str += `<li>\u653B\u51FB\u8303\u56F4+${storage[2]}`;
            }
            if (storage[3] > 0) {
              str += `<li>\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\u56DE\u590D+${storage[3]}\u70B9\u4F53\u529B`;
            }
            return str;
          }
        },
        mod: {
          maxHandcard(player, num) {
            var _a, _b;
            (_b = (_a = player.storage).mbdingyi_buff) != null ? _b : _a.mbdingyi_buff = [0, 0, 0, 0];
            return num + player.storage.mbdingyi_buff[1];
          },
          attackRange(player, num) {
            var _a, _b;
            (_b = (_a = player.storage).mbdingyi_buff) != null ? _b : _a.mbdingyi_buff = [0, 0, 0, 0];
            return num + player.storage.mbdingyi_buff[2];
          }
        },
        trigger: { player: ["phaseDrawBegin2", "dyingAfter"] },
        filter(event, player) {
          var _a, _b;
          (_b = (_a = player.storage).mbdingyi_buff) != null ? _b : _a.mbdingyi_buff = [0, 0, 0, 0];
          if (event.name == "phaseDraw") {
            return !event.numFixed && player.storage.mbdingyi_buff[0] > 0;
          }
          return player.storage.mbdingyi_buff[3] > 0 && player.isDamaged();
        },
        async content(event, trigger, player) {
          var _a, _b;
          (_b = (_a = player.storage).mbdingyi) != null ? _b : _a.mbdingyi = [0, 0, 0, 0];
          if (trigger.name == "phaseDraw") {
            trigger.num += player.storage.mbdingyi_buff[0];
          } else {
            await player.recover(player.storage.mbdingyi_buff[3]);
          }
        }
      }
    }
  },
  mbzuici: {
    audio: "zuici",
    usable: 1,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return game.hasPlayer((current) => {
        var _a, _b;
        return (_b = (_a = current.storage) == null ? void 0 : _a.mbdingyi_buff) == null ? void 0 : _b.some((i) => i > 0);
      });
    },
    async cost(event, trigger, player) {
      var _a, _b;
      const list = get.zhinangs();
      const result2 = await player.chooseButtonTarget({
        createDialog: ["\u4EE4\u4E00\u540D\u6709\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u7684\u89D2\u8272\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u201C\u667A\u56CA\u201D\u724C\u7136\u540E\u79FB\u53BB\u5176\u201C\u5B9A\u4EEA\u201D\u6548\u679C", [list, "vcard"]],
        filterTarget(card, player2, target) {
          var _a2, _b2;
          return (_b2 = (_a2 = target.storage) == null ? void 0 : _a2.mbdingyi_buff) == null ? void 0 : _b2.some((i) => i > 0);
        },
        ai1(button) {
          return 0;
        },
        ai2(target) {
          return get.attitude(get.player(), target);
        }
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length) && ((_b = result2.links) == null ? void 0 : _b.length)) {
        event.result = {
          bool: true,
          targets: result2.targets,
          cost_data: result2.links
        };
      }
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: links
      } = event;
      const card = get.cardPile2((card2) => card2.name == links[0][2]);
      if (card) {
        await target.gain({ cards: [card], animate: "gain2" });
      }
      target.removeSkill("mbdingyi_buff");
      player.unmarkAuto(event.name + "_clear", [target]);
    },
    ai: { combo: ["mbdingyi", "mbfubi"] }
  },
  mbfubi: {
    audio: "fubi",
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    async content(event, trigger, player) {
      var _a, _b;
      const { target } = event;
      const storage = (_a = target.storage.mbdingyi_buff) != null ? _a : [0, 0, 0, 0];
      const result2 = await player.chooseButton({
        createDialog: [
          `\u8F85\u5F3C\uFF1A\u4EE4${get.translation(target)}\u83B7\u5F97\u4E00\u4E2A\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u6216\u4EE4\u5176\u6240\u6709\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u7FFB\u500D`,
          [
            [
              ["draw", "\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+1"],
              ["maxhand", "\u624B\u724C\u4E0A\u9650+2"],
              ["attack", "\u653B\u51FB\u8303\u56F4+1"],
              ["dying", "\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\u56DE\u590D1\u70B9\u4F53\u529B"],
              ["double", `\u4EE4${get.translation(target)}\u6240\u6709\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u7FFB\u500D`]
            ],
            "textbutton"
          ]
        ],
        filterButton(button) {
          const { storage: storage2 } = get.event();
          const link = button.link;
          switch (link) {
            case "draw":
              return storage2[0] == 0;
            case "maxhand":
              return storage2[1] == 0;
            case "attack":
              return storage2[2] == 0;
            case "dying":
              return storage2[3] == 0;
            default:
              return storage2.some((i) => i > 0);
          }
        },
        forced: true,
        ai(button) {
          const link = button.link;
          switch (link) {
            case "draw":
              return 10;
            case "maxhand":
              return 8;
            case "attack":
              return 3;
            case "dying":
              return 5;
            default:
              return 2;
          }
        }
      }).set("storage", storage).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.links) == null ? void 0 : _b.length)) {
        const link = result2.links[0];
        target.addSkill("mbdingyi_buff");
        switch (link) {
          case "draw":
            storage[0]++;
            break;
          case "maxhand":
            storage[1] += 2;
            break;
          case "attack":
            storage[2]++;
            break;
          case "dying":
            storage[3]++;
            break;
          default:
            storage[0] *= 2;
            storage[1] *= 2;
            storage[2] *= 2;
            storage[3] *= 2;
        }
        target.setStorage("mbdingyi_buff", storage, true);
        if (link == "double") {
          game.log(player, "\u4EE4", target, "\u7684\u201C\u5B9A\u4EEA\u201D\u6548\u679C\u7FFB\u500D");
          player.addSkill(event.name + "_clear");
          player.markAuto(event.name + "_clear", [target]);
        }
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1,
        target: 1
      }
    },
    subSkill: {
      clear: {
        charlotte: true,
        silent: true,
        popup: false,
        trigger: { player: "phaseUseBegin" },
        onremove: true,
        async content(event, trigger, player) {
          var _a;
          const targets = player.getStorage(event.name);
          for (const target of targets) {
            const storage = (_a = target.storage.mbdingyi_buff) != null ? _a : [0, 0, 0, 0];
            if (storage.some((i) => i > 1)) {
              for (let i = 0; i < 4; i++) {
                if (storage[i] > 1) {
                  const num = Math.ceil(storage[i] / 2);
                  storage[i] -= num;
                }
              }
              target.setStorage("mbdingyi_buff", storage, true);
            }
          }
          player.removeSkill(event.name);
        }
      }
    }
  },
  //神孙策
  yingba: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num > 0 && _status.event && _status.event.type === "phase" && get.tag(card, "recover")) {
          if (player.needsToDiscard()) {
            return num / 3;
          }
          return 0;
        }
      },
      targetInRange(card, player, target) {
        if (target.hasMark("yingba_mark")) {
          return true;
        }
      },
      cardUsableTarget(card, player, target) {
        if (target.hasMark("yingba_mark")) {
          return Infinity;
        }
      }
    },
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("yingba").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target !== player && target.maxHp > 1;
    },
    async content(event, trigger, player) {
      const { target } = event;
      await target.loseHp();
      if (target == null ? void 0 : target.isIn()) {
        await target.loseMaxHp();
        target.addSkill("yingba_mark");
        target.addMark("yingba_mark", 1);
      }
      await player.loseMaxHp();
    },
    locked: false,
    group: ["yingba_limit"],
    ai: {
      threaten(player, target) {
        if (player === target || player.isDamaged() || get.attitude(player, target) > 0) {
          return 1;
        }
        return 8 / player.maxHp;
      },
      order: 11,
      result: {
        player(player, target) {
          if (player.maxHp === 1) {
            return -2.5;
          }
          return -0.25;
        },
        target(player, target) {
          if (target.isHealthy()) {
            return -2;
          }
          if (!target.hasMark("yingba_mark")) {
            return -1;
          }
          return -0.2;
        }
      }
    },
    subSkill: {
      limit: {
        silent: true,
        trigger: { player: "useCard1" },
        filter(event, player) {
          var _a;
          return ((_a = event.targets) == null ? void 0 : _a.some((target) => target.hasMark("yingba_mark"))) && event.addCount != false;
        },
        async content(event, trigger, player) {
          trigger.addCount = false;
          const stat = player.getStat().card, name = trigger.card.name;
          if (typeof stat[name] === "number") {
            stat[name]--;
          }
        }
      },
      mark2: { charlotte: true, onremove: true },
      mark: {
        marktext: "\u5B9A",
        intro: {
          name: "\u5E73\u5B9A",
          content(storage, player) {
            const num = player.countMark("yingba_mark2");
            return `<li>\u5F53\u524D\u62E5\u6709${storage}\u4E2A\u5E73\u5B9A\u6807\u8BB0\u4E14\u6BCF\u56DE\u5408\u4F7F\u7528\u7684\u524D${storage}\u5F20\u724C\u4E0D\u80FD\u6307\u5B9A\u62E5\u6709\u3016\u82F1\u9738\u3017\u7684\u89D2\u8272<li>\u672C\u56DE\u5408\u5DF2\u4F7F\u7528${num}\u5F20\u724C`;
          },
          onunmark: true
        },
        init(player, skill) {
          if (player.hasHistory("useCard")) {
            player.addTempSkill("yingba_mark2");
            player.addMark("yingba_mark2", player.countHistory("useCard"), false);
          }
        },
        onremove: true,
        charlotte: true,
        mod: {
          playerEnabled(card, player, target) {
            if (!target.hasSkill("yingba", null, false, false) || !player.hasMark("yingba_mark")) {
              return;
            }
            const num = player.countMark("yingba_mark2");
            if (num < player.countMark("yingba_mark")) {
              return false;
            }
          }
        },
        silent: true,
        popup: false,
        firstDo: true,
        trigger: { player: "useCard1" },
        async content(event, trigger, player) {
          player.addTempSkill("yingba_mark2");
          player.addMark("yingba_mark2", 1, false);
          player.markSkill(event.name);
        }
      }
    }
  },
  scfuhai: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    forced: true,
    filter(event, player) {
      return event.target.hasMark("yingba_mark");
    },
    logTarget: "target",
    async content(event, trigger, player) {
      trigger.getParent().directHit.add(trigger.target);
      if (player.getHistory("gain", (evt) => evt.getParent(2).name === "scfuhai").length < 2) {
        await player.draw();
      }
    },
    group: ["scfuhai_die"],
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return arg && arg.target && arg.target.hasMark("yingba_mark");
      },
      combo: "yingba"
    },
    subSkill: {
      usea: {
        audio: "scfuhai",
        trigger: { player: "useCardAfter" },
        forced: true,
        filter(event, player) {
          return lib.skill.scfuhai_usea.logTarget(event, player).length > 0;
        },
        logTarget(event, player) {
          return event.targets.filter((target) => target.hasMark("yingba_mark")).sortBySeat();
        },
        async content(event, trigger, player) {
          let num = 0;
          for (const target of trigger.targets) {
            const numx = target.countMark("yingba_mark");
            if (numx) {
              num += numx;
              target.clearMark("yingba_mark");
            }
          }
          if (num) {
            await player.gainMaxHp(num);
          }
        }
      },
      die: {
        audio: "scfuhai",
        trigger: { global: "die" },
        forced: true,
        filter(event, player) {
          return event.player.hasMark("yingba_mark");
        },
        async content(event, trigger, player) {
          const num = trigger.player.countMark("yingba_mark");
          await player.gainMaxHp(num);
          await player.draw(num);
        }
      }
    }
  },
  pinghe: {
    derivation: "yingba",
    audio: 2,
    mod: {
      maxHandcardBase(player) {
        return player.maxHp;
      }
    },
    trigger: { player: "damageBegin4" },
    forced: true,
    filter(event, player) {
      return event.source && event.source !== player && player.maxHp > 1 && player.hasCards("he");
    },
    async content(event, trigger, player) {
      var _a, _b;
      trigger.cancel();
      await player.loseMaxHp();
      if (!player.hasCards("he")) {
        return;
      }
      const controls = [], choiceList = ["\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C", "\u91CD\u94F8\u4E00\u5F20\u724C"];
      if (game.hasPlayer((current) => current != player)) {
        controls.push("\u7ED9\u724C");
      } else {
        choiceList[0] = `<span style="opacity:0.5">` + choiceList[0] + "</span>";
      }
      controls.push("\u91CD\u94F8\u724C");
      let result2;
      result2 = controls.length > 1 ? await player.chooseControl({
        prompt: "\u51AF\u6CB3\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
        controls,
        choiceList,
        ai() {
          const player2 = get.player();
          if (game.hasPlayer((current) => current != player2 && get.attitude(player2, current) > 0) && player2.countCards("h") > 3) {
            return "\u7ED9\u724C";
          }
          return "\u91CD\u94F8\u724C";
        }
      }).forResult() : { control: controls[0] };
      if (typeof (result2 == null ? void 0 : result2.control) == "string") {
        const control = result2.control;
        if (control == "\u7ED9\u724C") {
          result2 = await player.chooseCardTarget({
            prompt: "\u51AF\u6CB3\uFF1A\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
            filterCard: true,
            forced: true,
            filterTarget: lib.filter.notMe,
            position: "he",
            ai1(card) {
              const player2 = get.player();
              if (get.tag(card, "recover") && !game.hasPlayer((current) => get.attitude(current, player2) > 0 && !current.hasSkillTag("nogain"))) {
                return 0;
              }
              return 1 / Math.max(0.1, get.value(card));
            },
            ai2(target) {
              const player2 = get.player();
              let att = get.attitude(player2, target);
              if (target.hasSkillTag("nogain")) {
                att /= 9;
              }
              return 4 + att;
            }
          }).forResult();
        } else {
          result2 = await player.chooseCard({
            prompt: "\u51AF\u6CB3\uFF1A\u8BF7\u91CD\u94F8\u4E00\u5F20\u724C",
            filterCard(card, player2) {
              return lib.filter.cardRecastable(card, player2);
            },
            forced: true,
            position: "he",
            ai(card) {
              return 5 - get.value(card);
            }
          }).forResult();
        }
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length)) {
          const { targets, cards } = result2;
          if (targets == null ? void 0 : targets.length) {
            player.line(targets, "green");
            await player.give(cards, targets[0]);
          } else {
            await player.recast(cards);
          }
          if (((_b = trigger.source) == null ? void 0 : _b.isIn()) && player.hasSkill("yingba")) {
            trigger.source.addSkill("yingba_mark");
            trigger.source.addMark("yingba_mark", 1);
          }
        }
      }
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player !== target && target.maxHp > 1 && target.countCards("h") > 0) {
            if (get.tag(card, "damage") && target.hasSkill("yingba")) {
              let damage = 1.6;
              if (target.isHealthy()) {
                damage += 1.6;
              }
              if (game.hasPlayer((cur) => cur !== target && get.attitude(target, cur) > 0)) {
                damage -= 0.9;
              }
              return [0, -damage, 0, -0.4];
            }
            if (card.name === "tiesuo") {
              return 0.4;
            }
          }
          if (get.tag(card, "recover") && _status.event.type === "phase" && !player.needsToDiscard()) {
            return 0;
          }
        }
      }
    }
  },
  tianzuo: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return (event.name !== "phase" || game.phaseNumber === 0) && !lib.inpile.includes("qizhengxiangsheng");
    },
    async content(event, trigger, player) {
      game.addGlobalSkill("tianzuo_global");
      const cards = [];
      for (let i = 2; i < 10; i++) {
        cards.push(game.createCard2("qizhengxiangsheng", i % 2 ? "club" : "spade", i));
      }
      game.broadcastAll(() => void lib.inpile.add("qizhengxiangsheng"));
      game.cardsGotoPile(cards, () => ui.cardPile.childNodes[get.rand(0, ui.cardPile.childNodes.length - 1)]);
    },
    group: "tianzuo_remove",
    subSkill: {
      remove: {
        audio: "tianzuo",
        trigger: { target: "useCardToBefore" },
        forced: true,
        priority: 15,
        filter(event, player) {
          return event.card && event.card.name === "qizhengxiangsheng";
        },
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (card && card.name === "qizhengxiangsheng") {
                return "zeroplayertarget";
              }
            }
          }
        }
      },
      global: {
        trigger: { player: "useCardToPlayered" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.card.name === "qizhengxiangsheng";
        },
        async content(event, trigger, player) {
          const target = trigger.target;
          event.target = target;
          let result2 = await player.chooseControl("\u5947\u5175", "\u6B63\u5175").set("prompt", `\u8BF7\u9009\u62E9${get.translation(target)}\u7684\u6807\u8BB0`).set(
            "choice",
            (() => {
              let e1 = 1.5 * get.sgn(get.damageEffect(target, player, target));
              let e2 = 0;
              if (target.countGainableCards(player, "h") > 0 && !target.hasSkillTag("noh")) {
                e2 = -1;
              }
              let es = target.getGainableCards(player, "e");
              if (es.length) {
                e2 = Math.min(
                  e2,
                  (() => {
                    let max = 0;
                    for (const i of es) {
                      max = Math.max(max, get.value(i, target));
                    }
                    return -max / 4;
                  })()
                );
              }
              if (Math.abs(e1 - e2) <= 0.3) {
                return Math.random() < 0.5 ? "\u5947\u5175" : "\u6B63\u5175";
              }
              if (e1 < e2) {
                return "\u5947\u5175";
              }
              return "\u6B63\u5175";
            })()
          ).set("ai", () => _status.event.choice).forResult();
          let map = trigger.getParent().customArgs;
          let id = target.playerid;
          if (!map[id]) {
            map[id] = {};
          }
          map[id].qizheng_name = result2.control;
        }
      },
      rewrite: {
        audio: "tianzuo",
        trigger: { global: "useCardToTargeted" },
        filter(event, player) {
          return event.card.name === "qizhengxiangsheng";
        },
        logTarget: "target",
        prompt2: "\u89C2\u770B\u5176\u624B\u724C\u5E76\u4FEE\u6539\u201C\u5947\u6B63\u76F8\u751F\u201D\u6807\u8BB0",
        async content(event, trigger, player) {
          let target = trigger.target;
          event.target = target;
          if (player !== target && target.countCards("h") > 0) {
            await player.viewHandcards(target);
          }
          let result2 = await player.chooseControl("\u5947\u5175", "\u6B63\u5175").set("prompt", `\u8BF7\u9009\u62E9${get.translation(target)}\u7684\u6807\u8BB0`).set(
            "choice",
            (() => {
              let shas = target.getCards("h", "sha");
              let shans = target.getCards("h", "shan");
              let e1 = 1.5 * get.sgn(get.damageEffect(target, player, target));
              let e2 = 0;
              if (target.countGainableCards(player, "h") > 0 && !target.hasSkillTag("noh")) {
                e2 = -1;
              }
              let es = target.getGainableCards(player, "e");
              if (es.length) {
                e2 = Math.min(
                  e2,
                  (() => {
                    let max = 0;
                    for (const i of es) {
                      max = Math.max(max, get.value(i, target));
                    }
                    return -max / 4;
                  })()
                );
              }
              if (get.attitude(player, target) > 0) {
                if (shas.length >= Math.max(1, shans.length)) {
                  return "\u5947\u5175";
                }
                if (shans.length > shas.length) {
                  return "\u6B63\u5175";
                }
                return e1 > e2 ? "\u5947\u5175" : "\u6B63\u5175";
              }
              if (shas.length) {
                e1 = -0.5;
              }
              if (shans.length) {
                e2 = -0.7;
              }
              if (Math.abs(e1 - e2) <= 0.3) {
                return Math.random() < 0.5 ? "\u5947\u5175" : "\u6B63\u5175";
              }
              let rand = Math.random();
              if (e1 < e2) {
                return rand < 0.1 ? "\u5947\u5175" : "\u6B63\u5175";
              }
              return rand < 0.1 ? "\u6B63\u5175" : "\u5947\u5175";
            })()
          ).set("ai", () => _status.event.choice).forResult();
          let map = trigger.getParent().customArgs;
          let id = target.playerid;
          if (!map[id]) {
            map[id] = {};
          }
          map[id].qizheng_name = result2.control;
          map[id].qizheng_aibuff = get.attitude(player, target) > 0;
        }
      }
    }
  },
  lingce: {
    audio: 2,
    init: (player) => {
      game.addGlobalSkill("lingce_global");
    },
    trigger: { global: "useCard" },
    forced: true,
    filter(event, player) {
      if (!event.card.isCard || !event.cards || event.cards.length !== 1) {
        return false;
      }
      return event.card.name === "qizhengxiangsheng" || get.zhinangs().includes(event.card.name) || player.getStorage("dinghan").includes(event.card.name);
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    subSkill: {
      global: {
        ai: {
          effect: {
            player_use(card, player, target) {
              if (typeof card !== "object") {
                return;
              }
              let num = 0;
              let nohave = true;
              game.countPlayer((i) => {
                if (i.hasSkill("lingce", null, null, false)) {
                  nohave = false;
                  if (i.isIn() && lib.skill.lingce.filter(
                    {
                      card,
                      cards: card.cards ? card.cards : [card]
                    },
                    i
                  )) {
                    num += get.sgnAttitude(player, i);
                  }
                }
              }, true);
              if (nohave) {
                game.removeGlobalSkill("lingce_global");
              } else {
                return [1, 0.8 * num];
              }
            }
          }
        }
      }
    }
  },
  dinghan: {
    audio: 2,
    trigger: {
      target: "useCardToTarget",
      player: "addJudgeBefore"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      if (event.name === "useCardToTarget" && get.type(event.card, null, false) !== "trick") {
        return false;
      }
      return !player.getStorage("dinghan").includes(event.card.name);
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      player.markAuto("dinghan", [trigger.card.name]);
      if (trigger.name === "addJudge") {
        trigger.cancel();
        if ((_b = (_a = trigger.card) == null ? void 0 : _a.cards) == null ? void 0 : _b.length) {
          const map = /* @__PURE__ */ new Map();
          const targets = [];
          for (const card of trigger.card.cards) {
            const owner = get.owner(card);
            if (owner) {
              targets.add(owner);
              map.set(owner, ((_c = map.get(owner)) != null ? _c : []).concat([card]));
            }
          }
          if (targets.length) {
            await game.loseAsync({
              map,
              targets,
              cards: trigger.card.cards
            }).setContent(async (event2, trigger2, player2) => {
              const { map: map2, targets: targets2, cards } = event2;
              for (const target of targets2) {
                const lose = map2.get(target);
                const next = target.lose(lose, ui.discardPile);
                next.getlx = false;
                await next;
              }
              game.log(cards, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
            });
          }
        }
      } else {
        trigger.targets.remove(player);
        trigger.getParent().triggeredTargets2.remove(player);
        trigger.untrigger();
      }
    },
    onremove: true,
    intro: { content: "\u5DF2\u8BB0\u5F55\u724C\u540D\uFF1A$" },
    group: "dinghan_add",
    subSkill: {
      add: {
        trigger: { player: "phaseBegin" },
        direct: true,
        async content(event, trigger, player) {
          let dialog = [get.prompt("dinghan")];
          let list1 = player.getStorage("dinghan");
          let list2 = lib.inpile.filter((i) => get.type2(i, false) === "trick" && !list1.includes(i));
          if (list1.length) {
            dialog.push('<div class="text center">\u5DF2\u8BB0\u5F55</div>');
            dialog.push([list1, "vcard"]);
          }
          if (list2.length) {
            dialog.push('<div class="text center">\u672A\u8BB0\u5F55</div>');
            dialog.push([list2, "vcard"]);
          }
          let result2 = await player.chooseButton(dialog).set("ai", (button) => {
            let player2 = _status.event.player;
            let name = button.link[2];
            if (player2.getStorage("dinghan").includes(name)) {
              return -get.effect(player2, { name }, player2, player2);
            }
            return get.effect(player2, { name }, player2, player2) * (1 + player2.countCards("hs", name));
          }).forResult();
          if (result2.bool) {
            player.logSkill("dinghan");
            let name = result2.links[0][2];
            if (player.getStorage("dinghan").includes(name)) {
              player.unmarkAuto("dinghan", [name]);
              game.log(player, "\u4ECE\u5B9A\u6C49\u8BB0\u5F55\u4E2D\u79FB\u9664\u4E86", `#y${get.translation(name)}`);
            } else {
              player.markAuto("dinghan", [name]);
              game.log(player, "\u5411\u5B9A\u6C49\u8BB0\u5F55\u4E2D\u6DFB\u52A0\u4E86", `#y${get.translation(name)}`);
            }
            await game.delayx();
          }
        }
      }
    }
  },
  dulie: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return event.card.name === "sha" && event.player.hp > player.hp;
    },
    async content(event, trigger, player) {
      const next = player.judge((result3) => get.suit(result3) === "heart" ? 2 : -1);
      next.set("judge2", (result3) => result3.bool);
      const result2 = await next.forResult();
      if (result2.bool) {
        trigger.targets.remove(player);
        trigger.getParent().triggeredTargets2.remove(player);
        trigger.untrigger();
      }
    },
    ai: {
      effect: {
        target_use(card, player, target, current, isLink) {
          if (card.name === "sha" && !isLink && player.hp > target.hp) {
            return 0.5;
          }
        }
      }
    },
    marktext: "\u56F4",
    intro: {
      name: "\u7834\u56F4(\u56F4)",
      name2: "\u56F4",
      content: "mark"
    }
  },
  tspowei: {
    audio: 3,
    dutySkill: true,
    derivation: "shenzhu",
    group: ["tspowei_init", "tspowei_move", "tspowei_achieve", "tspowei_fail", "tspowei_use", "tspowei_remove"],
    subSkill: {
      remove: {
        audio: "tspowei3.mp3",
        trigger: { global: "damageEnd" },
        filter(event, player) {
          return event.player && event.player.isIn() && event.player.hasMark("dulie");
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.player.removeMark("dulie", trigger.player.countMark("dulie"));
        }
      },
      use: {
        audio: "tspowei3.mp3",
        trigger: { global: "phaseBegin" },
        direct: true,
        filter(event, player) {
          return event.player !== player && event.player.hasMark("dulie") && (player.countCards("h") > 0 || player.hp >= event.player.hp && event.player.countCards("h") > 0);
        },
        async content(event, trigger, player) {
          let list = [];
          let target = trigger.player;
          let choiceList = ["\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3", "\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C"];
          event.target = target;
          if (player.hasCard((card) => lib.filter.cardDiscardable(card, player, "tspowei_use"), "h")) {
            list.push("\u9009\u9879\u4E00");
          } else {
            choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
          }
          if (player.hp >= target.hp && target.countCards("h") > 0) {
            list.push("\u9009\u9879\u4E8C");
          } else {
            choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
          }
          let result2 = await player.chooseControl(list, "cancel2").set("prompt", get.prompt("tspowei", target)).set("choiceList", choiceList).set("ai", () => {
            let evt = _status.event.getParent();
            if (evt.player.hasCard((card) => lib.filter.cardDiscardable(card, evt.player, "tspowei_use") && get.value(card, evt.player) < 7, "h") && get.damageEffect(evt.target, evt.player, evt.player) > 0) {
              return "\u9009\u9879\u4E00";
            }
            if (evt.player.hp >= evt.target.hp && evt.target.countCards("h") > 0 && get.attitude(evt.player, evt.target) <= 0 && !evt.target.hasSkillTag("noh")) {
              return "\u9009\u9879\u4E8C";
            }
            return "cancel2";
          }).forResult();
          if (result2.control !== "cancel2") {
            if (result2.control === "\u9009\u9879\u4E8C") {
              player.logSkill("tspowei_use", target);
              await player.gainPlayerCard(target, "h", true);
            } else if (result2.control === "\u9009\u9879\u4E00") {
              await player.chooseToDiscard("h", true).set("logSkill", ["tspowei_use", target]);
              if (get.mode() !== "identity" || player.identity !== "nei") {
                player.addExpose(0.2);
              }
              await target.damage();
            }
            player.addTempSkill("tspowei_inRange");
          } else {
            return;
          }
        },
        ai: { expose: 0.2 }
      },
      inRange: {
        charlotte: true,
        mod: {
          inRangeOf(from, to) {
            if (from === _status.currentPhase) {
              return true;
            }
          }
        }
      },
      init: {
        audio: "tspowei3.mp3",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        forced: true,
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        logTarget(event, player) {
          return game.filterPlayer((current) => current !== player && !current.hasMark("dulie"));
        },
        async content(event, trigger, player) {
          const list = game.filterPlayer((current) => current !== player && !current.hasMark("dulie")).sortBySeat();
          for (const current of list) {
            current.addMark("dulie", 1, false);
          }
        }
      },
      move: {
        audio: "tspowei3.mp3",
        trigger: { player: "phaseBegin" },
        forced: true,
        filter(event, player) {
          return game.hasPlayer((current) => current !== player && current.hasMark("dulie"));
        },
        async content(event, trigger, player) {
          const list = game.filterPlayer((current) => current !== player && current.hasMark("dulie")).sortBySeat();
          const map = {};
          for (const current of list) {
            const num = current.countMark("dulie");
            current.removeMark("dulie", num);
            map[current.playerid] = num;
          }
          for (const current of list) {
            let next = current.next;
            if (next === player) {
              next = next.next;
            }
            next.addMark("dulie", map[current.playerid]);
          }
        }
      },
      achieve: {
        audio: "tspowei1.mp3",
        trigger: { player: "phaseBegin" },
        forced: true,
        skillAnimation: true,
        animationColor: "metal",
        filter(event, player) {
          return !game.hasPlayer((current) => current.hasMark("dulie"));
        },
        async content(event, trigger, player) {
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          player.awakenSkill("tspowei");
          player.addSkills("shenzhu");
        }
      },
      fail: {
        audio: "tspowei2.mp3",
        trigger: { player: "dying" },
        forced: true,
        async content(event, trigger, player) {
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          player.awakenSkill("tspowei");
          if (player.hp < 1) {
            await player.recover(1 - player.hp);
          }
          const num = player.countCards("e");
          if (num > 0) {
            await player.chooseToDiscard("e", true, num);
          }
        }
      }
    }
  },
  shenzhu: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    forced: true,
    filter(event, player) {
      return event.card.name === "sha" && event.card.isCard && event.cards.length === 1;
    },
    async content(event, trigger, player) {
      const result2 = await player.chooseControl().set("choiceList", ["\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1", "\u6478\u4E09\u5F20\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u4F7F\u7528\u3010\u6740\u3011"]).set("ai", () => _status.event.player.hasSha() ? 0 : 1).forResult();
      if (result2.index === 0) {
        await player.draw();
        player.addTempSkill("shenzhu_more");
        player.addMark("shenzhu_more", 1, false);
      } else {
        await player.draw(3);
        player.addTempSkill("shenzhu_less");
      }
    },
    subSkill: {
      more: {
        charlotte: true,
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("shenzhu_more");
            }
          }
        }
      },
      less: {
        charlotte: true,
        mod: {
          cardEnabled(card) {
            if (card.name === "sha") {
              return false;
            }
          }
        }
      }
    }
  },
  dangmo: {
    audio: 2,
    trigger: { player: "useCard2" },
    direct: true,
    filter(event, player) {
      if (event.card.name !== "sha" || player.hp <= 1) {
        return false;
      }
      let evt = event.getParent("phaseUse");
      return evt && evt.player === player && player.getHistory("useCard", (evtx) => evtx.card.name === "sha" && evtx.getParent("phaseUse") === evt)[0] === event && game.hasPlayer((current) => !event.targets.includes(current) && lib.filter.filterTarget(event.card, player, current));
    },
    async content(event, trigger, player) {
      let num = Math.min(
        player.hp - 1,
        game.countPlayer((current) => !trigger.targets.includes(current) && lib.filter.filterTarget(trigger.card, player, current))
      );
      let result2 = await player.chooseTarget(get.prompt("dangmo"), `\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u81F3\u591A${get.translation(num)}\u4E2A\u76EE\u6807`, [1, num], (card, player2, target) => {
        let evt = _status.event.getTrigger();
        return !evt.targets.includes(target) && lib.filter.filterTarget(evt.card, player2, target);
      }).set("ai", (target) => {
        let evt = _status.event.getTrigger();
        let eff = get.effect(target, evt.card, evt.player, evt.player);
        if (player.hasSkill("tspowei") && target.hasMark("dulie")) {
          return 4 * eff;
        }
        return eff;
      }).forResult();
      if (result2.bool) {
        if (player !== game.me && !player.isOnline()) {
          game.delayx();
        }
        event.targets = result2.targets;
      } else {
        return;
      }
      player.logSkill("dangmo", event.targets);
      trigger.targets.addArray(event.targets);
    }
  },
  reshuishi: {
    audio: "shuishi",
    enable: "phaseUse",
    usable: 1,
    frequent: true,
    manualConfirm: true,
    filter(event, player) {
      return player.maxHp < 10;
    },
    async content(event, trigger, player) {
      event.cards = [];
      event.suits = [];
      event.again = true;
      while (event.again) {
        event.again = false;
        await player.judge((result3) => {
          let evt = _status.event.getParent("reshuishi");
          if (evt && evt.suits && evt.suits.includes(get.suit(result3))) {
            return 0;
          }
          return 1;
        }).set("callback", lib.skill.reshuishi.callback).set("judge2", (result3) => result3.bool);
      }
      const cards = event.cards.filterInD();
      if (!cards.length) {
        return;
      }
      const result2 = await player.chooseTarget(`\u5C06${get.translation(cards)}\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272`, true).set("ai", (target2) => {
        let player2 = _status.event.player;
        let att = get.attitude(player2, target2);
        if (att <= 0) {
          return att;
        }
        if (target2.countCards("h") + _status.event.num >= _status.event.max) {
          att /= 3;
        }
        if (target2.hasSkillTag("nogain")) {
          att /= 10;
        }
        return att;
      }).set("num", cards.length).set(
        "max",
        game.filterPlayer().reduce((num, i) => Math.max(num, i.countCards("h")), 0)
      ).forResult();
      if (!result2.bool) {
        return;
      }
      const target = result2.targets[0];
      event.target = target;
      player.line(target, "green");
      await target.gain(cards, "gain2").set("giver", player);
      if (target.isMaxHandcard()) {
        await player.loseMaxHp();
      }
    },
    async callback(event, trigger, player) {
      const evt = event.getParent(2);
      event.getParent().orderingCards.remove(event.judgeResult.card);
      evt.cards.push(event.judgeResult.card);
      if (!event.getParent().result.bool || player.maxHp >= 10) {
        return;
      }
      evt.suits.push(event.getParent().result.suit);
      await player.gainMaxHp();
      const result2 = await player.chooseBool("\u662F\u5426\u7EE7\u7EED\u53D1\u52A8\u3010\u6167\u8BC6\u3011\uFF1F").set("frequentSkill", "reshuishi").forResult();
      if (result2.bool) {
        event.getParent(2).again = true;
      }
    },
    ai: {
      order: 15,
      result: {
        player: 1
      }
    }
  },
  shuishi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.maxHp < 10;
    },
    filterTarget: true,
    async content(event, trigger, player) {
      const { target } = event;
      while (true) {
        let result2 = await target.draw().forResult();
        if (!result2.bool || !Array.isArray(result2.cards) || result2.cards.length !== 1 || get.itemtype(result2.cards[0]) !== "card") {
          return;
        }
        const card = result2.cards[0];
        const suit = get.suit(card);
        const hs = target.getCards("h");
        if (hs.some((cardx) => cardx !== card && get.suit(cardx, target) === suit)) {
          await player.loseMaxHp();
          await target.showHandcards();
          return;
        }
        await player.gainMaxHp();
        if (player.maxHp >= 10) {
          return;
        }
        result2 = await player.chooseBool("\u662F\u5426\u7EE7\u7EED\u53D1\u52A8\u3010\u6167\u8BC6\u3011\uFF1F").forResult();
        if (!result2.bool) {
          return;
        }
      }
    },
    ai: {
      order: 0.5,
      result: {
        target: 0.2,
        player(player, target) {
          let list = [];
          let hs = target.getCards("h");
          for (const i of hs) {
            list.add(get.suit(i, target));
          }
          if (list.length === 0) {
            return 0;
          }
          if (list.length === 1) {
            return player.maxHp > 2 ? 0 : -2;
          }
          if (list.length === 2) {
            return player.maxHp > 3 ? 0 : -2;
          }
          return -2;
        }
      }
    }
  },
  stianyi: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return !game.hasPlayer((current) => current.getAllHistory("damage").length === 0);
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp(2);
      await player.recover();
      const next = player.chooseTarget(true, "\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u3016\u4F50\u5E78\u3017");
      next.set("ai", (target) => get.attitude(_status.event.player, target));
      const result2 = await next.forResult();
      if (result2.bool) {
        const target = result2.targets[0];
        player.line(target, "green");
        target.storage.zuoxing = player;
        await target.addSkills("zuoxing");
      }
    },
    derivation: "zuoxing"
  },
  zuoxing: {
    audio: 3,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      let target = player.storage.zuoxing;
      if (!target || !target.isIn() || target.maxHp < 2) {
        return false;
      }
      for (const i of lib.inpile) {
        if (get.type(i) === "trick" && event.filterCard({ name: i, isCard: true }, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        let list = [];
        for (const i of lib.inpile) {
          if (get.type(i) === "trick" && event.filterCard({ name: i, isCard: true }, player, event)) {
            list.push(["\u9526\u56CA", "", i]);
          }
        }
        return ui.create.dialog("\u4F50\u5E78", [list, "vcard"]);
      },
      check(button) {
        return _status.event.player.getUseValue({ name: button.link[2], isCard: true });
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2],
            isCard: true
          },
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("zuoxing");
            const target = player2.storage.zuoxing;
            await target.loseMaxHp();
          }
        };
      },
      prompt(links, player) {
        return `\u8BF7\u9009\u62E9${get.translation(links[0][2])}\u7684\u76EE\u6807`;
      }
    },
    ai: { order: 1, result: { player: 1 } }
  },
  resghuishi: {
    onChooseToUse(event) {
      event.targetprompt2.add((target) => {
        if (event.skill !== "resghuishi" || !target.classList.contains("selectable")) {
          return;
        }
        if (event.player.maxHp >= game.players.length && target.getSkills(null, false, false).some((skill) => {
          const info = get.info(skill);
          return (info == null ? void 0 : info.juexingji) && !target.awakenedSkills.includes(skill);
        })) {
          return "\u89C9\u9192";
        }
        return "\u6478\u724C";
      });
    },
    audio: "sghuishi",
    enable: "phaseUse",
    filterTarget: true,
    limited: true,
    skillAnimation: true,
    animationColor: "water",
    prompt() {
      const player = get.player();
      if (player.maxHp >= game.players.length) {
        return "\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u82E5\u5176\u62E5\u6709\u672A\u53D1\u52A8\u8FC7\u7684\u89C9\u9192\u6280\uFF0C\u5219\u4F60\u89E3\u9664\u5176\u4E2D\u4E00\u4E2A\u89C9\u9192\u6280\u7684\u53D1\u52A8\u9650\u5236\uFF1B\u5426\u5219\u5176\u6478\u56DB\u5F20\u724C\u3002\u7136\u540E\u4F60\u51CF2\u70B9\u4F53\u529B\u4E0A\u9650\u3002";
      }
      return "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u51CF2\u70B9\u4F53\u529B\u4E0A\u9650\u3002";
    },
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      player.awakenSkill(event.name);
      const list = target.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        return (info == null ? void 0 : info.juexingji) && !target.awakenedSkills.includes(skill);
      });
      if (player.maxHp >= game.players.length && list.length > 0) {
        const result2 = list.length === 1 ? { bool: true, links: list } : await player.chooseButton([`\u8F89\u901D\uFF1A\u9009\u62E9\u4E00\u4E2A\u89C9\u9192\u6280\uFF0C\u4EE4${get.translation(target)}\u53EF\u65E0\u89C6\u6761\u4EF6\u53D1\u52A8\u8BE5\u6280\u80FD`, [list, "skill"]], true).set("displayIndex", false).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
          const [skill] = result2.links;
          target.storage.resghuishi_mark = skill;
          target.markSkill("resghuishi_mark");
          const info = get.info(skill);
          if (info.filter && !info.charlotte && !info.resghuishi_filter) {
            info.resghuishi_filter = info.filter;
            info.filter = (event2, player2, ...args) => {
              if (player2.storage.resghuishi_mark) {
                return true;
              }
              return info.resghuishi_filter(event2, player2, ...args);
            };
          }
        }
      } else {
        await target.draw(4);
      }
      await player.loseMaxHp(2);
    },
    ai: {
      order: 0.1,
      expose: 0.2,
      result: {
        target(player, target) {
          if (target !== player && player.hasUnknown() || player.maxHp < (player.getDamagedHp() > 1 ? 5 : 6)) {
            return 0;
          }
          if (target === player && player.hasSkill("resghuishi") && game.hasPlayer((current) => current.getAllHistory("damage").length === 0)) {
            return 4;
          }
          let list = target.getSkills(null, false, false).filter((skill) => {
            let info = lib.skill[skill];
            return info && info.juexingji && !target.awakenedSkills.includes(skill);
          });
          if (list.length || target.hasJudge("lebu") || target.hasSkillTag("nogain")) {
            return 0;
          }
          return 4;
        }
      }
    },
    subSkill: { mark: { charlotte: true, intro: { content: "\u53D1\u52A8\u3010$\u3011\u65F6\u65E0\u89C6\u6761\u4EF6" } } }
  },
  sghuishi: {
    onChooseToUse(event) {
      event.targetprompt2.add((target) => {
        if (event.skill !== "sghuishi" || !target.classList.contains("selectable")) {
          return;
        }
        if (target.getSkills(null, false, false).some((skill) => {
          const info = get.info(skill);
          return (info == null ? void 0 : info.juexingji) && !target.awakenedSkills.includes(skill);
        })) {
          return "\u89C9\u9192";
        }
        return "\u6478\u724C";
      });
    },
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "water",
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      player.awakenSkill(event.name);
      const list = target.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        return (info == null ? void 0 : info.juexingji) && !target.awakenedSkills.includes(skill);
      });
      if (list.length) {
        target.addMark(event.name, 1, false);
        for (const skill of list) {
          const info = get.info(skill);
          if (info.filter && !info.charlotte && !info.sghuishi_filter) {
            info.sghuishi_filter = info.filter;
            info.filter = (event2, player2, ...args) => {
              if (player2.hasMark("sghuishi")) {
                return true;
              }
              return info.sghuishi_filter(event2, player2, ...args);
            };
          }
        }
      } else {
        await target.draw(4);
      }
      await player.loseMaxHp(2);
    },
    intro: { content: "\u53D1\u52A8\u975ECharlotte\u89C9\u9192\u6280\u65F6\u65E0\u89C6\u6761\u4EF6" },
    ai: {
      order: 0.1,
      expose: 0.2,
      result: {
        target(player, target) {
          if (player.hasUnknown() || player.maxHp < 5) {
            return 0;
          }
          let list = target.getSkills(null, false, false).filter((skill) => {
            let info = lib.skill[skill];
            return info && info.juexingji;
          });
          if (list.length || target.hasJudge("lebu") || target.hasSkillTag("nogain")) {
            return 0;
          }
          return 4;
        }
      }
    }
  },
  //神鲁肃
  dingzhou: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      const num = player.countCards("he");
      return game.hasPlayer((current) => {
        if (current === player) {
          return false;
        }
        const total = current.countCards("ej");
        return total > 0 && num >= total;
      });
    },
    filterCard: true,
    selectCard() {
      return [1, Math.max(...game.filterPlayer((i) => i !== get.player()).map((i) => i.countCards("ej")))];
    },
    check(card) {
      return 7 - get.value(card);
    },
    filterTarget(card, player, target) {
      const num = target.countCards("ej");
      if (!num) {
        return false;
      }
      return ui.selected.cards.length === num && player !== target;
    },
    filterOk() {
      return ui.selected.cards.length === ui.selected.targets[0].countCards("ej");
    },
    position: "he",
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.give(event.cards, target);
      const cards = target.getGainableCards(player, "ej");
      if (cards.length) {
        player.gain(cards, "give", target);
      }
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          let eff = 0;
          if (ui.selected.cards.length) {
            eff = ui.selected.cards.map((card) => get.value(card)).reduce((p, c) => p + c, 0);
          }
          if (player.hasSkill("zhimeng") && (get.mode() === "identity" || player.countCards("h") - target.countCards("h") > 2 * ui.selected.cards.length)) {
            eff *= 1 + get.sgnAttitude(player, target) * 0.15;
          }
          const es = target.getCards("e");
          const js = target.getCards("j");
          es.forEach((card) => {
            eff -= get.value(card, target);
          });
          js.forEach((card) => {
            eff -= get.effect(
              target,
              {
                name: card.viewAs || card.name,
                cards: [card]
              },
              target,
              target
            );
          });
          return eff;
        }
      }
    }
  },
  tamo: {
    available(mode) {
      if (["boss", "stone", "tafang"].includes(mode) || ["jiange", "standard", "three", "leader"].includes(_status.mode) || get.config("seat_order") === "\u6307\u5B9A") {
        return false;
      }
    },
    getTargets() {
      return game.filterPlayer((current) => !current.isZhu2() && (get.mode() !== "doudizhu" || current.getSeatNum() !== 3));
    },
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return (event.name !== "phase" || game.phaseNumber === 0) && get.info("tamo").getTargets().length > 1;
    },
    seatRelated: "changeSeat",
    derivation: "tamo_faq",
    frequent: true,
    async content(event, trigger, player) {
      const toSortPlayers = get.info(event.name).getTargets();
      toSortPlayers.sortBySeat(game.findPlayer2((current) => current.getSeatNum() === 1, true));
      const next = player.chooseToMove(lib.translate[`${event.name}_info`]);
      next.set("list", [["\uFF08\u4EE5\u4E0B\u6392\u5217\u7684\u987A\u5E8F\u5373\u4E3A\u53D1\u52A8\u6280\u80FD\u540E\u89D2\u8272\u7684\u5EA7\u6B21\u987A\u5E8F\uFF09", [toSortPlayers.map((i) => `${i.getSeatNum()}|${i.name}`), lib.skill.tamo.$createButton]]]);
      next.set("toSortPlayers", toSortPlayers.slice(0));
      next.set("processAI", () => {
        const players = get.event().toSortPlayers;
        const player2 = get.player();
        players.randomSort().sort((a, b) => get.attitude(player2, b) - get.attitude(player2, a));
        return [players.map((i) => `${i.getSeatNum()}|${i.name}`)];
      });
      const result2 = await next.forResult();
      const moved = result2 == null ? void 0 : result2.moved;
      const resultList = moved[0].map((info) => parseInt(info.split("|")[0]));
      const toSwapList = [];
      const cmp = (a, b) => resultList.indexOf(a) - resultList.indexOf(b);
      for (let i = 0; i < toSortPlayers.length; i++) {
        for (let j = 0; j < toSortPlayers.length; j++) {
          if (cmp(toSortPlayers[i].getSeatNum(), toSortPlayers[j].getSeatNum()) < 0) {
            toSwapList.push([toSortPlayers[i], toSortPlayers[j]]);
            [toSortPlayers[i], toSortPlayers[j]] = [toSortPlayers[j], toSortPlayers[i]];
          }
        }
      }
      game.broadcastAll((toSwapList2) => {
        for (const list of toSwapList2) {
          game.swapSeat(list[0], list[1], false);
        }
      }, toSwapList);
      if (trigger.name === "phase" && !trigger.player.isZhu2() && trigger.player !== toSortPlayers[0] && !trigger._finished) {
        trigger.finish();
        trigger._triggered = 5;
        const evt = toSortPlayers[0].insertPhase();
        delete evt.skill;
        const evt2 = trigger.getParent();
        if (evt2.name === "phaseLoop" && evt2._isStandardLoop) {
          evt2.player = toSortPlayers[0];
        }
        evt.pushHandler("onPhase", (event2, option) => {
          if (event2.step === 0 && option.state === "begin") {
            event2.step = 1;
          }
        });
      }
      await game.delay();
    },
    $createButton(item, type, position, noclick, node) {
      const info = item.split("|");
      const _item = item;
      const seat = parseInt(info[0]);
      item = info[1];
      if (node) {
        node.classList.add("button");
        node.classList.add("character");
        node.style.display = "";
      } else {
        node = ui.create.div(".button.character", position);
      }
      node._link = item;
      node.link = item;
      const func = (node2, item2) => {
        const currentPlayer = game.findPlayer((current) => current.getSeatNum() === seat);
        if (currentPlayer.classList.contains("unseen_show")) {
          node2.setBackground("hidden_image", "character");
        } else if (item2 !== "unknown") {
          node2.setBackground(item2, "character");
        }
        if (node2.node) {
          node2.node.name.remove();
          node2.node.hp.remove();
          node2.node.group.remove();
          node2.node.intro.remove();
          if (node2.node.replaceButton) {
            node2.node.replaceButton.remove();
          }
        }
        node2.node = {
          name: ui.create.div(".name", node2),
          group: ui.create.div(".identity", node2),
          intro: ui.create.div(".intro", node2)
        };
        const infoitem = [currentPlayer.sex, currentPlayer.group, `${currentPlayer.hp}/${currentPlayer.maxHp}/${currentPlayer.hujia}`];
        node2.node.name.innerHTML = get.slimName(item2);
        if (lib.config.buttoncharacter_style === "default" || lib.config.buttoncharacter_style === "simple") {
          if (lib.config.buttoncharacter_style === "simple") {
            node2.node.group.style.display = "none";
          }
          node2.classList.add("newstyle");
          node2.node.name.dataset.nature = get.groupnature(get.bordergroup(infoitem));
          node2.node.group.dataset.nature = get.groupnature(get.bordergroup(infoitem), "raw");
        }
        node2.node.name.style.top = "8px";
        if (node2.node.name.querySelectorAll("br").length >= 4) {
          node2.node.name.classList.add("long");
          if (lib.config.buttoncharacter_style === "old") {
            node2.addEventListener("mouseenter", ui.click.buttonnameenter);
            node2.addEventListener("mouseleave", ui.click.buttonnameleave);
          }
        }
        node2.node.intro.innerHTML = lib.config.intro;
        if (!noclick) {
          lib.setIntro(node2);
        }
        node2.node.group.innerHTML = `<div>${get.cnNumber(seat, true)}\u53F7</div>`;
        node2.node.group.style.backgroundColor = get.translation(`${get.bordergroup(infoitem)}Color`);
      };
      node.refresh = func;
      node.refresh(node, item);
      node.link = _item;
      node.seatNumber = seat;
      node._customintro = (uiintro) => {
        uiintro.add(`${get.translation(node._link)}(\u539F${get.cnNumber(node.seatNumber, true)}\u53F7\u4F4D)`);
      };
      return node;
    }
  },
  //什么均贫卡
  zhimeng: {
    audio: 2,
    trigger: { player: "phaseAfter" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        if (target === player || target.countCards("h") + player.countCards("h") === 0) {
          return false;
        }
        return true;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E73\u5206\u624B\u724C", (card, player2, target) => {
        if (target === player2 || target.countCards("h") + player2.countCards("h") === 0) {
          return false;
        }
        return true;
      }).set("ai", (target) => {
        const player2 = get.player();
        const pvalue = -player2.getCards("h").map((card) => get.value(card, player2)).reduce((p, c) => p + c, 0);
        const tvalue = -target.getCards("h").map((card) => get.value(card, target)).reduce((p, c) => p + c, 0) * get.sgnAttitude(player2, target);
        return (pvalue + tvalue) / 2;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const lose_list = [];
      let cards = [];
      [player, target].forEach((current) => {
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
      const pcards = cards.randomGets(Math.ceil(cards.length / 2));
      const tcards = cards.removeArray(pcards);
      const list = [];
      if (pcards.length) {
        list.push([player, pcards]);
        game.log(player, "\u83B7\u5F97\u4E86", get.cnNumber(pcards.length), "\u5F20\u724C");
      }
      if (tcards.length) {
        list.push([target, tcards]);
        game.log(target, "\u83B7\u5F97\u4E86", get.cnNumber(tcards.length), "\u5F20\u724C");
      }
      await game.loseAsync({
        gain_list: list,
        player,
        animate: "draw"
      }).setContent("gaincardMultiple");
    },
    ai: { threaten: 4 }
  },
  //神华佗
  wuling: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => lib.skill.wuling.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return !target.hasSkill("wuling_wuqinxi");
    },
    usable: 2,
    prompt: "\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u5411\u5176\u4F20\u6388\u201C\u4E94\u79BD\u620F\u201D",
    group: "wuling_die",
    async content(event, trigger, player) {
      const { target } = event;
      target.addAdditionalSkill(`wuling_${player.playerid}`, "wuling_wuqinxi");
      const next = player.chooseToMove(`\u4E94\u7075\uFF1A\u8C03\u6574\u5411${get.translation(target)}\u4F20\u6388\u7684\u201C\u4E94\u79BD\u620F\u201D\u987A\u5E8F`);
      const cards = [lib.skill.wuling.wuqinxi, createCard];
      next.set("list", [["", cards]]);
      next.set("processAI", processAI);
      const result2 = await next.forResult();
      const sortedWuqinxi = result2.moved[0].map((card) => card[2]);
      game.log(target, "\u4E60\u5F97\u7684\u4E94\u79BD\u620F\u987A\u5E8F\u4E3A", `#g${sortedWuqinxi.join("\u3001")}`);
      sortedWuqinxi.unshift(sortedWuqinxi[0]);
      target.storage.wuling_wuqinxi = sortedWuqinxi;
      lib.skill.wuling.updateMark(target);
      return;
      function createCard(item, type, position, noclick, node) {
        node = ui.create.buttonPresets.vcard(lib.skill.wuling.wuqinxiMap2[item][0], type, position, noclick);
        node.node.range.innerHTML = lib.skill.wuling.wuqinxiMap2[item][1];
        node.node.range.style.bottom = "2.5px";
        node.node.range.style.width = "100%";
        node.node.range.style.right = "0%";
        node.node.range.style.textAlign = "center";
        node._link = node.link = [null, null, item];
        node._customintro = [(node2) => `\u4E94\u79BD\u620F\uFF1A${node2.link[2]}`, (node2) => lib.skill.wuling.wuqinxiMap[lib.skill.wuling.wuqinxi.indexOf(node2.link[2])].slice(2)];
        return node;
      }
      function processAI() {
        const event2 = get.event().getParent();
        const { player: player2, target: target2 } = event2;
        const spirits = [];
        let nextPlayer = player2;
        do {
          nextPlayer = nextPlayer.getNext();
          if (get.attitude(player2, nextPlayer) < 0) {
            spirits.add("\u718A");
            break;
          }
        } while (nextPlayer !== target2);
        if (!spirits.length) {
          spirits.add("\u733F");
        }
        const effectOk = get.recoverEffect(target2, player2, player2) > 0;
        const hasBadCards = target2.hasCard((card) => {
          const vcard = {
            name: card.viewAs || card.name,
            cards: [card]
          };
          return get.effect(target2, vcard, target2, target2) < -1;
        }, "j");
        if (effectOk || hasBadCards) {
          spirits.add("\u9E7F");
        }
        const others = lib.skill.wuling.wuqinxi.slice().removeArray(spirits);
        do {
          others.randomSort();
        } while (others.length > 1 && others[0] === "\u9E7F");
        return [spirits.concat(others).map((i) => ["", "", i])];
      }
    },
    wuqinxi: ["\u864E", "\u9E7F", "\u718A", "\u733F", "\u9E64"],
    wuqinxiMap: ["\u864E\uFF1A\u5F53\u4F60\u4F7F\u7528\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u7684\u724C\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002", "\u9E7F\uFF1A\u2460\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u5F03\u7F6E\u5224\u5B9A\u533A\u7684\u6240\u6709\u724C\u3002\u2461\u4F60\u4E0D\u80FD\u6210\u4E3A\u5EF6\u65F6\u9526\u56CA\u724C\u7684\u76EE\u6807\u3002", "\u718A\uFF1A\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3-1\u3002", "\u733F\uFF1A\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u83B7\u5F97\u5176\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\u3002", "\u9E64\uFF1A\u5F53\u4F60\u83B7\u5F97\u6B64\u6548\u679C\u65F6\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002"],
    wuqinxiMap2: {
      \u864E: ["wuqinxi_hu", "\u7528\u724C\u52A0\u4F24"],
      \u9E7F: ["wuqinxi_lu", "\u5F03\u5224\u5B9A\u56DE\u8840"],
      \u718A: ["wuqinxi_xiong", "\u51CF\u4F24"],
      \u733F: ["wuqinxi_yuan", "\u5077\u88C5\u5907\u724C"],
      \u9E64: ["wuqinxi_he", "\u6478\u4E09\u5F20\u724C"]
    },
    updateMark(player) {
      let wuqinxi = player.storage.wuling_wuqinxi;
      if (!wuqinxi) {
        return;
      }
      let prevMark = wuqinxi.shift();
      let curMark = wuqinxi[0];
      if (!curMark) {
        for (const skill in player.additionalSkills) {
          if (!skill.startsWith("wuling_")) {
            continue;
          }
          player.removeAdditionalSkill(skill);
        }
        game.log(player, "\u5B8C\u6210\u4E86\u4E94\u79BD\u620F\u7684\u64CD\u7EC3");
        return;
      }
      game.log(player, "\u83B7\u5F97\u4E86", `#g\u3010${curMark}\u3011`, "\u6807\u8BB0");
      player.markSkill("wuling_wuqinxi");
      game.broadcastAll(
        (player2, curMark2) => {
          if (player2.marks.wuling_wuqinxi) {
            player2.marks.wuling_wuqinxi.firstChild.innerHTML = curMark2;
          }
        },
        player,
        curMark
      );
      let next = game.createEvent("wuling_change");
      next.player = player;
      next.setContent("emptyEvent");
    },
    ai: {
      order: 7,
      threaten: 5,
      result: { target: 1 }
    },
    derivation: "wuling_wuqinxi",
    subSkill: {
      wuqinxi: {
        nopop: true,
        charlotte: true,
        intro: {
          markcount: () => 0,
          mark(dialog, storage) {
            const wuqinxiMap = lib.skill.wuling.wuqinxiMap;
            const str = `<li>\u5F53\u524D\u6548\u679C\uFF1A${storage[0]}<br><li>${wuqinxiMap.find((str3) => storage[0] === str3[0]).slice(2)}<br>`;
            dialog.addText(str, false);
            const str2 = `<div class="text center">\u201C\u4E94\u79BD\u620F\u201D\u987A\u5E8F\uFF1A<br>${storage.join(" ")}</div>`;
            dialog.addText(str2);
            if (storage.length > 1) {
              const str3 = `<div class="text" style="font-size:10px; ">[\u4E0B\u4E00\u6548\u679C] ${wuqinxiMap.find((str4) => storage[1] === str4[0])}<br></div>`;
              dialog.add(str3);
            }
          }
        },
        mod: {
          targetEnabled(card, player, target) {
            if (get.type(card) === "delay" && target.storage.wuling_wuqinxi && target.storage.wuling_wuqinxi[0] === "\u9E7F") {
              return false;
            }
          }
        },
        trigger: {
          source: "damageBegin1",
          player: ["phaseZhunbeiBegin", "damageBegin4", "wuling_change"]
        },
        filter(event, player, name) {
          const wuqinxi = player.storage.wuling_wuqinxi && player.storage.wuling_wuqinxi[0];
          if (!wuqinxi) {
            return false;
          }
          if (event.name === "phaseZhunbei") {
            return true;
          }
          switch (name) {
            case "damageBegin1": {
              if (wuqinxi !== "\u864E" || !event.card) {
                return false;
              }
              const evt = event.getParent("useCard");
              return (evt == null ? void 0 : evt.targets.length) === 1 && evt.targets.includes(event.player);
            }
            case "damageBegin4":
              return wuqinxi === "\u718A" && !player.hasSkill("wuling_xiong");
            default:
              switch (wuqinxi) {
                case "\u9E7F":
                  return player.isDamaged() || player.countCards("j") > 0;
                case "\u9E64":
                  return true;
                case "\u733F":
                  return game.hasPlayer((target) => target !== player && target.hasGainableCards(player, "e"));
                default:
                  return false;
              }
          }
        },
        forced: true,
        onremove: true,
        async content(event, trigger, player) {
          let wuqinxi = player.storage.wuling_wuqinxi[0];
          if (trigger.name === "phaseZhunbei") {
            lib.skill.wuling.updateMark(player);
            return;
          }
          let name = event.triggername;
          switch (name) {
            case "damageBegin1":
              player.line(trigger.player);
              trigger.num++;
              break;
            case "damageBegin4":
              player.addTempSkill("wuling_xiong");
              trigger.num--;
              break;
            default:
              switch (wuqinxi) {
                case "\u9E7F":
                  await player.recover();
                  await player.discard(player.getCards("j"), player);
                  break;
                case "\u9E64":
                  await player.draw(3);
                  break;
                case "\u733F": {
                  const { targets } = await player.chooseTarget("\u4E94\u79BD\u620F\uFF1A\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u88C5\u5907\u724C", (card, player2, target) => target !== player2 && target.hasGainableCards(player2, "e"), true).set("ai", (target) => {
                    let player2 = _status.event.player;
                    let att = get.attitude(player2, target);
                    let eff = 0;
                    target.getCards("e", (card) => {
                      let val = get.value(card, target);
                      eff = Math.max(eff, -val * att);
                    });
                    return eff;
                  }).forResult();
                  if (targets == null ? void 0 : targets.length) {
                    player.line(targets, "green");
                    await player.gainPlayerCard(targets[0], "e", true);
                  }
                  break;
                }
              }
              break;
          }
        },
        ai: {
          effect: {
            target(card, player, target) {
              const wuqinxi = target.storage.wuling_wuqinxi;
              if (!wuqinxi || !wuqinxi.length) {
                return;
              }
              const curWuqinxi = wuqinxi[0];
              const nextWuqinxi = wuqinxi[1];
              if (nextWuqinxi === "\u9E7F" && get.type(card) === "delay") {
                return "zerotarget";
              }
              if (curWuqinxi !== "\u718A" || player.hasSkill("wuling_xiong")) {
                return;
              }
              if (player.hasSkillTag("jueqing", false, target)) {
                return;
              }
              let num = get.tag(card, "damage");
              if (num) {
                if (num > 1) {
                  return 0.5;
                }
                return 0;
              }
            }
          }
        }
      },
      xiong: { charlotte: true },
      die: {
        trigger: { player: "die" },
        filter(event, player) {
          return game.hasPlayer((current) => current.additionalSkills[`wuling_${player.playerid}`]);
        },
        forced: true,
        locked: false,
        forceDie: true,
        async content(event, trigger, player) {
          const targets = game.filterPlayer((current) => Reflect.has(current.additionalSkills, `wuling_${player.playerid}`));
          player.line(targets);
          targets.forEach((current) => current.removeAdditionalSkill(`wuling_${player.playerid}`));
        }
      }
    }
  },
  youyi: {
    init(player) {
      player.storage.renku = true;
    },
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return _status.renku.length > 0;
    },
    prompt: "\u5C06\u4EC1\u533A\u6240\u6709\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u4EE4\u6240\u6709\u89D2\u8272\u5404\u56DE\u590D1\u70B9\u4F53\u529B",
    async content(event, trigger, player) {
      const cards = _status.renku.slice();
      const next = game.cardsDiscard(cards);
      next.fromRenku = true;
      await next;
      player.$throw(cards, 1e3);
      game.log(cards, "\u4ECE\u4EC1\u5E93\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
      const targets = game.filterPlayer(() => true);
      player.line(targets);
      await Promise.all(targets.map((target) => target.recover()));
    },
    ai: {
      order(item, player) {
        return get.order({ name: "taoyuan" }, player);
      },
      result: {
        player(player) {
          return Math.max(
            0,
            game.filterPlayer().reduce((num, target) => num + get.recoverEffect(target, player, player), 0)
          );
        }
      }
    },
    group: "youyi_put",
    subSkill: {
      put: {
        audio: "youyi",
        trigger: { player: "phaseDiscardEnd" },
        filter(event, player) {
          return lib.skill.twlijian.getCards(event).length;
        },
        prompt2(event, player) {
          return `\u5C06${get.translation(lib.skill.twlijian.getCards(event))}\u7F6E\u5165\u4EC1\u533A`;
        },
        async content(event, trigger, player) {
          const cards = lib.skill.twlijian.getCards(trigger);
          game.log(player, "\u5C06", cards, "\u7F6E\u4E8E\u4E86\u4EC1\u5E93");
          game.cardsGotoSpecial(cards, "toRenku");
        }
      }
    }
  },
  // 手杀神马超
  yuli: {
    audio: 6,
    trigger: {
      source: "damageBegin1",
      player: "damageBegin4"
    },
    filter(event, player, name) {
      return name === "damageBegin1" || event.hasNature("thunder");
    },
    forced: true,
    direct: true,
    logAudio(event) {
      if (typeof event === "number") {
        return `yuli${event}.mp3`;
      }
      return 2;
    },
    async content(event, trigger, player) {
      switch (event.triggername) {
        case "damageBegin1":
          if (!trigger.hasNature("thunder")) {
            player.logSkill("yuli");
            game.setNature(trigger, "thunder");
          } else {
            player.logSkill("yuli", null, null, null, [get.rand(3, 4)]);
            trigger.num++;
          }
          updateState(player, "atk");
          break;
        case "damageBegin4":
          player.logSkill("yuli", null, null, null, [get.rand(5, 6)]);
          trigger.cancel();
          await player.draw(trigger.num);
          updateState(player, "def");
          break;
      }
      return;
      function updateState(player2, type) {
        if (!player2.awakenedSkills.includes("jimie")) {
          return;
        }
        switch (type) {
          case "atk":
            player2.markAuto("yuli", ["atk"]);
            game.log(player2, "\u89E6\u53D1\u4E86", "#g\u3010\u9A6D\u96F3\u3011", "\u7684\u7B2C\u4E00\u9879");
            break;
          case "def":
            player2.markAuto("yuli", ["def"]);
            game.log(player2, "\u89E6\u53D1\u4E86", "#g\u3010\u9A6D\u96F3\u3011", "\u7684\u7B2C\u4E8C\u9879");
            break;
        }
        if (["atk", "def"].every((item) => player2.getStorage("yuli").includes(item)) && player2.hasSkill("jimie", null, false, false)) {
          player2.logSkill("jimie", null, null, null, [get.rand(3, 4)]);
          player2.refreshSkill("jimie");
          player2.setStorage("yuli", [], true);
        }
      }
    },
    onremove: true,
    intro: {
      content(storage = [], player) {
        if (!(storage == null ? void 0 : storage.length)) {
          return "\u5C1A\u672A\u89E6\u53D1\u3010\u9A6D\u96F3\u3011\u7684\u4EFB\u4E00\u9879";
        }
        let str = "\u5DF2\u89E6\u53D1\u3010\u9A6D\u96F3\u3011\u7684";
        if (storage.includes("atk")) {
          str += "\u7B2C\u4E00\u9879";
          if (storage.includes("def")) {
            str += "\u548C";
          }
        }
        if (storage.includes("def")) {
          str += "\u7B2C\u4E8C\u9879";
        }
        return str;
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
  tingwei: {
    audio: 4,
    trigger: { player: "useCardToPlayered" },
    filter(event) {
      var _a;
      return event.isFirstTarget && ((_a = event.card) == null ? void 0 : _a.name) === "sha";
    },
    logAudio(event) {
      if (typeof event === "number") {
        return `tingwei${event}.mp3`;
      }
      return 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(_card, _player, target) {
          const event2 = get.event();
          return event2.targets.includes(target);
        },
        ai(target) {
          const player2 = get.player();
          const trigger2 = get.event().getTrigger();
          const att = get.attitude(player2, target);
          if (att >= 0) {
            return -1;
          }
          let score = 0;
          const nature = get.nature(trigger2.card);
          const damage = get.damageEffect(target, player2, player2, nature);
          if (damage > 0) {
            score += damage * 1.8;
            if (target.hp <= 2) {
              score += 2;
            }
          }
          const skills2 = target.getSkills(null, false, false).filter((skill) => {
            const info = get.info(skill);
            return info && !info.locked && !info.charlotte;
          });
          score += skills2.length * 1.2;
          const equips1 = target.getGainableCards(player2, "e");
          const equips2 = target.getGainableCards(player2, "h", (card) => card.isKnownBy(player2) && get.type(card) === "equip");
          const equips = equips1.concat(equips2);
          if (equips.length) {
            const values = equips.reduce((sum, card) => sum + get.value(card, target), 0) / equips.length;
            score += Math.min(3, values);
          }
          const cards = target.countDiscardableCards(target, "he");
          if (cards) {
            score += Math.min(3, 1 + 4 / cards);
          }
          if (!target.isLinked()) {
            score += 0.8;
            if (game.hasPlayer((current) => current !== target && current.isLinked())) {
              score += 0.8;
            }
            if (nature) {
              score += 0.6;
            }
          }
          score *= Math.max(1, -att / 3);
          return score;
        }
      }).set("targets", trigger.targets).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      var _a, _b;
      player.addMark("tingwei", 4);
      const target = event.targets[0];
      const result2 = await target.chooseButton({
        createDialog: [
          "\u9706\u5A01\uFF1A\u8BF7\u9009\u62E9\u4EFB\u610F\u9879\uFF0C\u82E5\u70B9\u51FB\u201C\u53D6\u6D88\u201D\uFF0C\u5219\u4F60\u6A2A\u7F6E",
          [
            [
              ["fengyin", "\u975E\u9501\u5B9A\u6280\u5931\u6548\u81F3\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F"],
              ["equip", `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u88C5\u5907\u724C`],
              ["damage", `${get.translation(trigger.card)}\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3+1`],
              ["discard", "\u968F\u673A\u5F03\u4E24\u5F20\u724C"]
            ],
            "textbutton"
          ]
        ],
        filterButton(button, player2) {
          const source = get.event().source;
          const link = button.link;
          const selected = ui.selected.buttons.map((button2) => button2.link);
          switch (link) {
            case "fengyin":
              return !player2.hasSkill("tingwei_fengyin");
            case "equip": {
              const hasEquip = player2.hasGainableCards(source, "he", { type: "equip" });
              if (!hasEquip) {
                return false;
              }
              if (!selected.includes("discard")) {
                return true;
              }
              return player2.hasGainableCards(source, "he", (card) => get.type(card) === "equip" && player2.hasDiscardableCards(player2, "he", (cardx) => cardx !== card));
            }
            case "discard": {
              const hasCard = player2.hasDiscardableCards(player2, "he");
              if (!hasCard) {
                return false;
              }
              if (!selected.includes("equip")) {
                return true;
              }
              return player2.hasGainableCards(source, "he", (card) => get.type(card) === "equip" && player2.hasDiscardableCards(player2, "he", (cardx) => cardx !== card));
            }
            default:
              return true;
          }
        },
        selectButton: [1, 4],
        processAI() {
          const event2 = get.event();
          const target2 = event2.player;
          const player2 = event2.source;
          const parent = event2.getParent();
          if (parent == null) {
            return {
              bool: false
            };
          }
          const trigger2 = parent.getTrigger();
          const resultLinks = [];
          const removeMarkValue = getTingValue(player2, target2);
          const costs = Array(4).fill(0);
          if (target2.hasSkill("tingwei_fengyin")) {
            costs[0] = Infinity;
          } else {
            const skills2 = target2.getSkills(null, false, false).filter((skill) => {
              const info = get.info(skill);
              return info && !info.locked && !info.charlotte;
            });
            costs[0] = skills2.length * 1.2;
            if (skills2.length >= 2) {
              costs[0] += 1;
            }
          }
          const equips = target2.getGainableCards(player2, "he", { type: "equip" });
          if (equips.length) {
            costs[1] = Math.min(4, equips.reduce((sum, card2) => sum + get.value(card2, target2), 0) / equips.length);
          } else {
            costs[1] = Infinity;
          }
          const card = trigger2.card;
          const damageEff = get.damageEffect(target2, player2, target2, get.nature(card));
          if (damageEff < 0) {
            costs[2] = -damageEff * 1.8;
            if (target2.hp <= 2) {
              costs[2] += 3;
            }
            if (target2.hp <= 1) {
              costs[2] += 5;
            }
          } else {
            costs[2] = -damageEff;
          }
          const cards = target2.getDiscardableCards(target2, "he");
          if (cards.length) {
            const values = cards.reduce((sum, card2) => sum + get.value(card2, target2), 0) / cards.length;
            costs[3] = Math.min(4, 1 + 4 / values);
            if (cards.length <= 3) {
              costs[3] += 2;
            }
          } else {
            costs[3] = Infinity;
          }
          const links2 = ["fengyin", "equip", "damage", "discard"];
          for (const [i, cost] of costs.entries()) {
            if (removeMarkValue > cost) {
              resultLinks.push(links2[i]);
            }
          }
          if (resultLinks.includes("equip") && resultLinks.includes("discard")) {
            if (!equips.some((card2) => cards.some((cardx) => cardx !== card2))) {
              const att = get.attitude(target2, player2);
              if (att > 0) {
                resultLinks.remove("discard");
              } else {
                resultLinks.remove("equip");
              }
            }
          }
          if (!resultLinks.length && !target2.isLinked()) {
            let linkCost = 1;
            if (game.hasPlayer((current) => current !== target2 && get.attitude(target2, current) > 0 && current.isLinked())) {
              linkCost += 1;
            }
            if (get.nature(trigger2.card)) {
              linkCost += 1;
            }
            if (get.damageEffect(target2, player2, target2, "fire") < 0) {
              linkCost += 0.8;
            }
            if (get.damageEffect(target2, player2, target2, "thunder") < 0) {
              linkCost += 0.8;
            }
            const minCost = Math.min(...costs);
            const index = costs.indexOf(minCost);
            if (linkCost > minCost) {
              resultLinks.push(links2[index]);
            }
          }
          if (resultLinks.length) {
            return {
              bool: true,
              links: resultLinks
            };
          }
          return {
            bool: false
          };
          function getTingValue(player3, target3) {
            if (!player3.hasSkill("jimie")) {
              return 0;
            }
            if (player3.awakenedSkills.includes("jimie") && !player3.hasSkill("yuli")) {
              return 0;
            }
            if (get.attitude(target3, player3) > 0) {
              return -1;
            }
            const mark = player3.countMark("tingwei");
            let value = 1;
            if (mark >= 5) {
              value += 7;
            } else if (mark === 4) {
              value += 4;
            } else if (mark === 3) {
              value += 2.5;
            } else if (mark === 2) {
              value += 1.5;
            }
            if (_status.currentPhase === player3) {
              value += 2;
            }
            value += Math.min(5, getTingThreat(player3, target3));
            return value;
          }
          function getTingThreat(player3, target3) {
            let threat = 0;
            for (const current of game.filterPlayer((current2) => current2 === target3 || get.attitude(target3, current2) > 0)) {
              const damage = get.damageEffect(current, player3, target3);
              if (damage < 0) {
                threat = Math.max(threat, -damage * Math.max(1, current.maxHp / 2));
              }
            }
            return threat;
          }
        }
      }).set("source", player).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.links) == null ? void 0 : _a.length)) {
        player.logSkill("tingwei", [target], null, null, [get.rand(3, 4)]);
        await target.link(true);
        return;
      }
      const links = ["fengyin", "equip", "damage", "discard"];
      player.removeMark("tingwei", result2.links.length);
      for (const link of links) {
        if (!result2.links.includes(link)) {
          continue;
        }
        switch (link) {
          case "fengyin":
            target.addTempSkill("tingwei_fengyin", { player: "phaseEnd" });
            break;
          case "equip": {
            await target.chooseToGive({
              prompt: `\u8BF7\u9009\u62E9\u8981\u4EA4\u7ED9${get.translation(player)}\u7684\u88C5\u5907\u724C`,
              target: player,
              filterCard(card) {
                const event2 = get.event();
                const target2 = get.player();
                if (get.type(card) !== "equip") {
                  return false;
                }
                if (!event2.discarding) {
                  return true;
                }
                return target2.hasDiscardableCards(target2, "he", (cardx) => cardx !== card);
              },
              position: "he",
              forced: true
            }).set("discarding", result2.links.includes("discard"));
            break;
          }
          case "damage": {
            const id = target.playerid;
            if (id == null) {
              break;
            }
            const map = (_b = trigger.getParent()) == null ? void 0 : _b.customArgs;
            if (map == null) {
              break;
            }
            if (!map[id]) {
              map[id] = {};
            }
            if (typeof map[id].extraDamage !== "number") {
              map[id].extraDamage = 0;
            }
            map[id].extraDamage++;
            break;
          }
          case "discard": {
            await target.randomDiscard({ position: "he", num: 2 });
            break;
          }
        }
      }
      return;
    },
    marktext: "\u9706",
    intro: {
      name: "\u9706",
      content: "mark"
    },
    subSkill: {
      fengyin: {
        inherit: "fengyin"
      }
    }
  },
  jimie: {
    audio: 4,
    trigger: { player: "phaseUseEnd" },
    limited: true,
    skillAnimation: true,
    filter(_event, player) {
      return player.countMark("tingwei") >= 6;
    },
    logAudio(event) {
      if (typeof event === "number") {
        return `jimie${event}.mp3`;
      }
      return 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u5F03\u7F6E6\u679A\u201C\u9706\u201D\u6807\u8BB0\uFF0C\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u7B49\u4E8E\u5176\u4F53\u529B\u4E0A\u9650\u7684\u4F24\u5BB3",
        ai(target) {
          const player2 = get.player();
          return get.damageEffect(target, player2, player2);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill("jimie");
      player.removeMark("tingwei", 6);
      const target = event.targets[0];
      await target.damage({ num: target.maxHp });
      player.setStorage("yuli", [], true);
    },
    ai: { combo: "tingwei" }
  },
  //手杀神姜维
  mbtiantao: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    forced: true,
    async content(event, trigger, player) {
      var _a, _b, _c;
      const position = ["h", "e", "j"];
      const map = { h: "\u624B\u724C\u533A", e: "\u88C5\u5907\u533A", j: "\u5224\u5B9A\u533A" };
      let list = position.map((i) => map[i]);
      let result2;
      result2 = await player.chooseControl({ controls: list }).set("prompt", `###${get.translation(event.name)}\uFF1A\u9009\u62E9\u4E00\u4E2A\u533A\u57DF\u5E76\u5F03\u7F6E\u5176\u4E2D\u6240\u6709\u724C###\u7136\u540E\u9009\u62E9\u5F03\u7F6E\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u5BF9\u5E94\u533A\u57DF\u5185\u7684\u5404\u4E00\u5F20\u724C\u3002`).set("ai", (event2, player2) => {
        const targets = game.filterPlayer((current) => current !== player2);
        const { position: position2, controls } = get.event();
        const list2 = {};
        for (const pos2 of position2) {
          let info = targets.filter((target) => target.countDiscardableCards(player2, pos2)).reduce((sum, target) => {
            const eff = get.effect(target, { name: "guohe_copy", position: pos2 }, player2, player2);
            return eff > 0 ? sum + eff : sum;
          }, 0);
          list2[pos2] = info - (pos2 === "j" ? -1 : 1) * get.value(player2.getDiscardableCards(player2, pos2));
        }
        let choice = Object.entries(list2).sort((a, b) => b[1] - a[1])[0];
        return { h: "\u624B\u724C\u533A", e: "\u88C5\u5907\u533A", j: "\u5224\u5B9A\u533A" }[choice[0]];
      }).set("position", position).forResult();
      if (!(result2 == null ? void 0 : result2.control) || result2.control === "cancel2") {
        return;
      }
      const pos = { \u624B\u724C\u533A: "h", \u88C5\u5907\u533A: "e", \u5224\u5B9A\u533A: "j" }[result2.control];
      let doneList = /* @__PURE__ */ new Map();
      result2 = await player.modedDiscard(player.getCards(pos)).forResult();
      if ((_a = result2 == null ? void 0 : result2.cards) == null ? void 0 : _a.length) {
        doneList.set(player, result2.cards);
      }
      if (game.hasPlayer((current) => current != player && current.hasDiscardableCards(player, pos))) {
        result2 = await player.chooseTarget({
          prompt: `\u5929\u6D9B\uFF1A\u9009\u62E9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5F03\u7F6E\u5176${{ h: "\u624B\u724C\u533A", e: "\u88C5\u5907\u533A", j: "\u5224\u5B9A\u533A" }[pos]}\u5185\u7684\u4E00\u5F20\u724C`,
          filterTarget(card, player2, target) {
            return player2 != target && target.hasDiscardableCards(player2, get.event().pos);
          },
          selectTarget: [1, Infinity],
          ai(target) {
            const { pos: pos2, player: player2 } = get.event();
            return get.effect(target, { name: "guohe_copy", position: pos2 }, player2, player2);
          },
          forced: true
        }).set("pos", pos).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.targets) == null ? void 0 : _b.length)) {
          const targets = result2.targets;
          player.line(targets);
          for (const target of targets) {
            result2 = await player.discardPlayerCard({ target, position: pos, forced: true }).forResult();
            if ((result2 == null ? void 0 : result2.bool) && ((_c = result2.links) == null ? void 0 : _c.length)) {
              doneList.set(target, result2.links);
            }
          }
        }
      }
      if ([...doneList.keys()].length) {
        const targets = [...doneList.entries()].filter(([_, cards]) => !cards.some((card) => get.name(card) === "sha")).map(([target]) => target);
        await game.doAsyncInOrder(targets.sortBySeat(), async (target) => target.loseHp());
      }
    }
  },
  mbxinghun: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    manualConfirm: true,
    async content(event, trigger, player) {
      var _a;
      const num = 5;
      const cards = get.cards(num, true);
      let result2 = await player.chooseToMove_new("\u661F\u9B42\uFF1A\u9009\u62E9\u4EFB\u610F\u5F20\u624B\u724C\u8FDB\u884C\u4EA4\u6362", true).set("list", [
        ["\u724C\u5806\u9876\u7684\u724C", cards],
        ["\u4F60\u7684\u624B\u724C", player.getCards("h")]
      ]).set("filterMove", (from, to, moved) => typeof to !== "number").set("processAI", (list) => {
        const player2 = get.player();
        let cards2 = list.map((i) => i[1]).flat().sort((a, b) => get.value(b, player2) - get.value(a, player2));
        let sha = cards2.filter((card) => get.name(card, player2) === "sha");
        cards2.removeArray(sha);
        const hs = [];
        let num2 = Math.ceil(sha.length / 2);
        if (num2 <= player2.countCards("h")) {
          hs.addArray(sha.slice(0, num2));
          sha.removeArray(hs);
        }
        if (hs.length < player2.countCards("h")) {
          hs.addArray(cards2.slice(0, player2.countCards("h") - hs.length));
          cards2.removeArray(hs);
        }
        const top = sha.concat(cards2);
        return [top, hs];
      }).forResult();
      if (result2 == null ? void 0 : result2.bool) {
        await game.loseAsync({
          player,
          cards: result2.moved.flat(),
          moved: result2.moved
        }).setContent(async (event2, trigger2, player2) => {
          const { cards: cards2, moved } = event2;
          const hs = player2.getCards("h");
          const gain = moved[1].filter((card) => !hs.includes(card));
          const puts = moved[0].filter((card) => hs.includes(card));
          const originPile = cards2.slice().removeArray(hs);
          if (puts.length) {
            player2.$throw(puts.length, 1e3);
            await player2.lose(puts, ui.ordering).set("getlx", false);
          }
          await game.cardsGotoOrdering(originPile);
          if (gain.length) {
            await player2.gain(gain, "draw").set("getlx", false);
          }
          await game.cardsGotoPile(moved[0].slice().reverse(), ["insert_card", true]);
          game.addCardKnower(moved[0], player2);
        });
      }
      if (!game.hasPlayer((current) => current !== player)) {
        return;
      }
      result2 = await player.chooseTarget(`\u661F\u9B42\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u5C55\u793A\u724C\u5806\u9876\u548C\u4F60\u7684\u624B\u724C\u5171\u8BA1${get.cnNumber(num)}\u5F20\u724C`, true).set("filterTarget", (_, player2, target) => target !== player2).set("ai", (target) => {
        const { player: player2 } = get.event();
        return get.effect(target, { name: "sha" }, player2, player2);
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length)) {
        const [target] = result2.targets;
        player.line(target, "thunder");
        let showCards = [];
        const top = get.cards(5, true);
        if (player.countCards("h")) {
          const dialog = [];
          dialog.push("\u661F\u9B42\uFF1A\u8BF7\u9009\u62E9\u4E94\u5F20\u724C");
          dialog.add(`<div class="text center">${get.translation(player)}\u7684\u624B\u724C</div>`);
          if (target.hasSkillTag("viewHandcard", null, player, true)) {
            dialog.push(player.getCards("h"));
          } else {
            dialog.push([player.getCards("h"), "blank"]);
          }
          dialog.addArray([`<div class="text center">\u724C\u5806\u9876</div>`, [top, "blank"]]);
          const result3 = await target.chooseButton(5, true).set("createDialog", dialog).set("top", top).set("target", player).set("ai", () => Math.random()).forResult();
          showCards = (result3 == null ? void 0 : result3.links) || [];
        } else {
          showCards = top;
        }
        await target.showCards(showCards, `${get.translation(target)}\u56E0\u3010${get.translation(event.name)}\u3011\u5C55\u793A`).set("customButton", (button, event2) => {
          var _a2;
          if ((_a2 = event2.top) == null ? void 0 : _a2.includes(button.link)) {
            game.createButtonCardsetion("\u724C\u5806\u9876", button);
          }
        }).set("top", top).set("delay_time", 5);
        if (showCards.some((card) => get.name(card) === "sha")) {
          let sha = showCards.filter((card) => get.name(card) === "sha");
          while (sha.length) {
            let card = sha.shift();
            if (player.canUse(card, target, false, false)) {
              if (top.includes(card)) {
                top.remove(card);
              }
              await player.useCard(card, target, false);
            }
          }
        }
      }
    },
    ai: {
      order(item, player) {
        if (player.countCards("hs", (card) => get.tag(card, "draw"))) {
          return 1;
        }
        return 20;
      },
      result: {
        player(player) {
          if (!game.hasPlayer((current) => current !== player && get.effect(current, { name: "sha" }, player, player) > 0)) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  mbshenpei: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    derivation: ["mbhuitian"],
    trigger: {
      player: "dying"
    },
    check(event, player) {
      return !player.canSave(player) || player.countCards("hs", (card) => get.tag(card, "save")) <= -player.hp;
    },
    async content(event, trigger, player) {
      var _a;
      player.awakenSkill(event.name);
      const num = game.getAllGlobalHistory("everything", (evt) => {
        if (evt.name !== "dying" || evt.player !== player) {
          return false;
        }
        return true;
      }).length;
      if (num > 0) {
        await player.recover(num);
        if (!game.hasPlayer((current) => current != player)) return;
        const result2 = await player.chooseTarget(`\u795E\u9708\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5BF9\u5176\u9020\u6210${num}\u70B9\u96F7\u7535\u4F24\u5BB3`, true, lib.filter.notMe).set("ai", (target) => {
          const { player: player2 } = get.event();
          return get.damageEffect(target, player2, player2, "thunder");
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length)) {
          player.line(result2.targets, "thunder");
          await result2.targets[0].damage(num, "thunder");
        }
      }
      await player.addSkills("mbhuitian");
    }
  },
  mbhuitian: {
    audio: 4,
    trigger: {
      global: ["roundStart", "phaseEnd"]
    },
    filter(event, player, name) {
      if (name === "roundStart") {
        return player.hasAllHistory("useSkill", (evt) => evt.skill === "mbhuitian");
      }
      return event.player.getHp() > player.getHp();
    },
    async cost(event, trigger, player) {
      if (event.triggername === "roundStart") {
        event.result = {
          bool: true,
          die: true
        };
      } else {
        event.result = await player.chooseBool(get.prompt2(event.skill)).set(
          "choice",
          (() => {
            if (player.hasAllHistory("useSkill", (evt) => evt.skill === "mbhuitian")) {
              return true;
            }
            let targets = game.filterPlayer((current) => current !== player, void 0, true);
            if (!targets.length) {
              return false;
            }
            if (!trigger.player.getHistory().isRound) {
              return false;
            }
            return targets.every((current) => {
              let att = get.attitude(player, current);
              return att < -1 || att > 1;
            });
          })()
        ).forResult();
      }
    },
    logAudio: (a, b, c, d, costResult) => costResult.die ? ["mbhuitian3.mp3", "mbhuitian4.mp3"] : 2,
    async content(event, tigger, player) {
      if (event.triggername === "roundStart") {
        await player.die();
      } else {
        await player.draw();
        player.insertPhase(event.name);
      }
    }
  },
  //刘巴
  duanbi: {
    limited: true,
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      let num1 = 0;
      let num2 = 0;
      const count = game.countPlayer((current) => {
        num1 += current.countCards("h");
        num2++;
        return current !== player;
      });
      return count > 0 && num1 > num2 * 2;
    },
    filterTarget: true,
    selectTarget: -1,
    multitarget: true,
    multiline: true,
    skillAnimation: true,
    animationColor: "orange",
    async content(event, trigger, player) {
      var _a;
      player.awakenSkill(event.name);
      const cards = [];
      const targets = event.targets.sortBySeat();
      targets.remove(player);
      for (const target2 of targets) {
        const num = Math.min(3, Math.floor(target2.countCards("h") / 2));
        if (num <= 0) {
          continue;
        }
        const result3 = await target2.chooseToDiscard({
          selectCard: num,
          position: "h",
          forced: true
        }).forResult();
        if (result3.bool && Array.isArray(result3.cards)) {
          cards.addArray(result3.cards);
        }
      }
      const cards2 = cards.filter((card) => get.position(card, true) === "d");
      if (!cards2.length) {
        return;
      }
      const gainText = cards2.length > 3 ? "\u968F\u673A\u83B7\u5F97\u4E09" : `\u83B7\u5F97${get.cnNumber(cards2.length)}`;
      const result2 = await player.chooseTarget({
        prompt: `\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272${gainText}\u5F20\u88AB\u5F03\u7F6E\u7684\u724C\uFF1F`,
        ai(target2) {
          const player2 = get.player();
          let att = get.attitude(player2, target2);
          if (target2.hasSkillTag("nogain")) {
            att /= 10;
          }
          if (target2.hasJudge("lebu")) {
            att /= 4;
          }
          return att * Math.sqrt(Math.max(1, 5 - target2.countCards("h")));
        }
      }).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result2.targets[0];
      player.line(target, "fire");
      await target.gain({
        cards: cards2.randomGets(3),
        animate: "gain2"
      });
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (player === target) {
            return 3;
          }
          return -Math.min(3, Math.floor(target.countCards("h") / 2));
        }
      }
    }
  },
  tongduo: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    usable: 1,
    filter(event, player) {
      return player !== event.player && event.targets.length === 1 && game.hasPlayer((current) => current.countCards("he") > 0);
    },
    async cost(event, trigger, player) {
      event.result = await await player.chooseTarget({
        prompt: get.prompt("tongduo"),
        prompt2: "\u4EE4\u4E00\u540D\u89D2\u8272\u91CD\u94F8\u4E00\u5F20\u724C",
        filterTarget(card, player2, target) {
          return target.hasCards("he", lib.filter.cardRecastable);
        },
        ai(target) {
          return get.attitude(_status.event.player, target) * Math.min(3, Math.floor(target.countCards("h", lib.filter.cardRecastable) / 2));
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      if (!target.hasCards("he", lib.filter.cardRecastable)) {
        return;
      }
      const result2 = await target.chooseCard({
        prompt: "\u8BF7\u91CD\u94F8\u4E00\u5F20\u724C",
        filterCard(card, player2) {
          return lib.filter.cardRecastable(card, player2);
        },
        position: "he",
        forced: true
      }).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.cards) == null ? void 0 : _a.length)) {
        return;
      }
      await target.recast(result2.cards);
    }
  },
  //朱儁
  yangjie: {
    audio: 2,
    group: ["yangjie_add"],
    enable: "phaseUse",
    prompt: "\u6478\u4E00\u5F20\u724C\u5E76\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u62FC\u70B9",
    usable: 1,
    filter(event, player) {
      return !player.hasSkillTag("noCompareSource");
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasCards("h") && !target.hasSkillTag("noCompareTarget");
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.target;
      await player.draw();
      if (!player.canCompare(target)) {
        return;
      }
      const result2 = await player.chooseToCompare(target).set("small", true).forResult();
      if (result2.bool) {
        return;
      }
      const cards = [result2.player, result2.target].filterInD("d");
      if (!cards.length || !game.hasPlayer((current) => current !== player && current !== target)) {
        return;
      }
      event.cards = cards;
      const result22 = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272",
        prompt2: `\u4EE4\u5176\u83B7\u5F97${get.translation(cards)}\uFF0C\u4E14\u89C6\u4E3A\u5BF9${get.translation(target)}\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011`,
        filterTarget(card2, player2, target2) {
          var _a2;
          return target2 !== player2 && target2 !== ((_a2 = get.event().getParent()) == null ? void 0 : _a2.target);
        },
        ai(target2) {
          const player2 = get.player();
          const evt = get.event().getParent();
          if (evt == null) {
            return 0;
          }
          const cards2 = evt.cards;
          const target22 = evt.target;
          const val = get.value(cards2, target2) * get.attitude(player2, target2);
          if (val <= 0) {
            return 0;
          }
          return val + (target2.canUse({ name: "sha", nature: "fire", isCard: true }, target22, false) ? get.effect(target22, { name: "sha", nature: "fire", isCard: true }, target2, player2) : 0);
        }
      }).forResult();
      if (!(result22 == null ? void 0 : result22.bool) || !((_a = result22.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const source = result22.targets[0];
      event.source = source;
      player.line(source);
      await source.gain({
        cards,
        animate: "gain2"
      });
      const card = get.autoViewAs({ name: "sha", nature: "fire", isCard: true });
      if (target.isIn() && source.isIn() && source.canUse(card, target, false)) {
        await source.useCard({
          card,
          targets: [target],
          addCount: false
        });
      }
    },
    subSkill: {
      add: {
        trigger: { player: "compare" },
        forced: true,
        popup: false,
        filter(event, player) {
          var _a;
          return ((_a = event.getParent()) == null ? void 0 : _a.name) === "yangjie" && event.num1 > 1 && player.isDamaged();
        },
        async content(event, trigger, player) {
          const num = player.getDamagedHp();
          game.log(player, "\u7684\u62FC\u70B9\u724C\u70B9\u6570-", num);
          trigger.num1 = Math.max(1, trigger.num1 - num);
        }
      }
    },
    ai: {
      order: 3,
      result: { target: -1.5 }
    }
  },
  zjjuxiang: {
    audio: 2,
    trigger: { global: "dyingAfter" },
    logTarget: "player",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return event.player !== player && event.player.isIn();
    },
    check(event, player) {
      return get.damageEffect(event.player, player, player) > 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await trigger.player.damage();
      if (trigger.player.maxHp > 0) {
        await player.draw(trigger.player.maxHp);
      }
    },
    ai: { expose: 10 }
  },
  xinyangjie: {
    audio: "yangjie",
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => player.canCompare(target));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    usable: 1,
    async content(event, trigger, player) {
      var _a;
      const target = event.target;
      const result2 = await player.chooseToCompare(target).set("small", true).forResult();
      if (result2.bool) {
        return;
      }
      if (!game.hasPlayer((current) => current !== player && current !== target && current.canUse({ name: "sha", nature: "fire", isCard: true }, target, false))) {
        return;
      }
      const result22 = await player.chooseTarget({
        prompt: "\u4F6F\u89E3\uFF1A\u662F\u5426\u9009\u62E9\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1F",
        prompt2: `\u4EE4\u5176\u89C6\u4E3A\u5BF9${get.translation(target)}\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011`,
        filterTarget(card2, player2, target2) {
          const evt = get.event().getParent();
          if (evt == null) {
            return false;
          }
          return target2 !== player2 && target2 !== evt.target;
        },
        ai(target2) {
          const player2 = get.player();
          const evt = get.event().getParent();
          if (evt == null) {
            return 0;
          }
          const target22 = evt.target;
          return get.effect(target22, { name: "sha", nature: "fire", isCard: true }, target2, player2);
        }
      }).set("ai", (target2) => {
        const player2 = _status.event.player;
        const target22 = _status.event.getParent().target;
        return get.effect(target22, { name: "sha", nature: "fire", isCard: true }, target2, player2);
      }).forResult();
      if (!result22.bool || !((_a = result22.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const source = result22.targets[0];
      player.line(source);
      game.log(player, "\u9009\u62E9\u4E86", source);
      const card = get.autoViewAs({ name: "sha", nature: "fire", isCard: true });
      if (!target.isIn() || !source.isIn() || !source.canUse(card, target, false)) {
        return;
      }
      await source.useCard({
        card,
        targets: [target],
        addCount: false,
        noai: true
      });
    },
    ai: {
      order: 3,
      result: {
        target(player, target) {
          const hs = player.getCards("h").sort((a, b) => a.number - b.number);
          const ts = target.getCards("h").sort((a, b) => a.number - b.number);
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (hs[0].number <= ts[0].number) {
            return -3;
          }
          if (player.countCards("h") >= target.countCards("h")) {
            return -10;
          }
          return -1;
        }
      }
    }
  },
  xinjuxiang: {
    audio: "zjjuxiang",
    inherit: "zjjuxiang",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await trigger.player.damage();
    }
  },
  houfeng: {
    audio: 3,
    trigger: { global: "phaseUseBegin" },
    filter(event, player) {
      if (!["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].some((i) => !event.player.hasSkill(i))) {
        return false;
      }
      return player.inRange(event.player);
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    round: 1,
    logAudio: () => 1,
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      const target = trigger.player;
      const result2 = await player.chooseButton({
        createDialog: [`\u9009\u62E9${get.translation(target)}\u8981\u8FDB\u884C\u7684\u6574\u8083\u7C7B\u578B`, [["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].filter((i) => !target.hasSkill(i)), "vcard"]],
        forced: true,
        ai() {
          return Math.random();
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      const name = result2.links[0][2];
      target.addTempSkill("houfeng_share", {
        player: ["phaseDiscardAfter", "phaseAfter"]
      });
      target.markAuto("houfeng_share", [[player, name]]);
      target.addTempSkill(name, { player: ["phaseDiscardAfter", "phaseAfter"] });
      target.markAuto("houfeng", name);
      target.popup(name, "thunder");
      await game.delayx();
    },
    subSkill: {
      share: {
        audio: "houfeng",
        charlotte: true,
        onremove: ["houfeng", "houfeng_share"],
        trigger: { player: "phaseDiscardEnd" },
        forced: true,
        getIndex(event, player) {
          return player.getStorage("houfeng");
        },
        logAudio(event, player, _3, data) {
          if (!player.storage[data]) {
            return "houfeng3.mp3";
          }
          return "houfeng2.mp3";
        },
        async content(event, trigger, player) {
          player.unmarkAuto("houfeng", event.indexedData);
          if (!player.storage[event.indexedData]) {
            player.popup("\u6574\u8083\u5931\u8D25", "fire");
            game.log(player, "\u6574\u8083\u5931\u8D25");
            return;
          }
          player.popup("\u6574\u8083\u6210\u529F", "wood");
          game.log(player, "\u6574\u8083\u6210\u529F");
          const list = player.getStorage("houfeng_share").filter((entry) => entry[1] === event.indexedData && entry[0].isIn()).map((entry) => entry[0]);
          list.unshift(player);
          let control;
          if (list.some((i) => i.isDamaged())) {
            let drawEffect = 0;
            let recoverEffect = 0;
            for (const target of list) {
              drawEffect += 2 * get.effect(target, { name: "draw" }, player, player);
              recoverEffect += get.recoverEffect(target, player, player);
            }
            control = (await trigger.player.chooseControl({
              prompt: `\u6574\u8083\u5956\u52B1\uFF1A\u8BF7\u9009\u62E9${get.translation(list)}\u7684\u6574\u8083\u5956\u52B1`,
              controls: ["\u6478\u4E24\u5F20\u724C", "\u56DE\u590D\u4F53\u529B"],
              ai() {
                const evt = get.event();
                return ["\u6478\u4E24\u5F20\u724C", "\u56DE\u590D\u4F53\u529B"][evt.goon.indexOf(Math.max(...evt.goon))];
              }
            }).set("goon", [drawEffect, recoverEffect]).forResult()).control;
          } else {
            control = "\u6478\u4E24\u5F20\u724C";
          }
          if (control === "\u6478\u4E24\u5F20\u724C") {
            await game.asyncDraw(list, 2);
          } else {
            for (const target of list) {
              await target.recover();
            }
          }
          await game.delayx();
        }
      }
    }
  },
  houfeng1: { audio: true },
  //手杀皇甫嵩
  spzhengjun: {
    audio: 3,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return ["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].some((i) => !player.hasSkill(i));
    },
    async cost(event, trigger, player) {
      var _a;
      const result2 = await player.chooseButton([get.prompt(event.skill), [["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].filter((i) => !player.hasSkill(i)), "vcard"]]).set("ai", () => Math.random()).forResult();
      event.result = {
        bool: result2.bool,
        cost_data: (_a = result2.links) == null ? void 0 : _a[0][2]
      };
    },
    onremove: true,
    logAudio: () => 1,
    async content(event, trigger, player) {
      const name = event.cost_data;
      player.addTempSkill("spzhengjun_share", {
        player: ["phaseDiscardAfter", "phaseAfter"]
      });
      player.addTempSkill(name, { player: ["phaseDiscardAfter", "phaseAfter"] });
      player.markAuto("spzhengjun", name);
      player.popup(name, "thunder");
      await game.delayx();
    },
    subSkill: {
      share: {
        audio: "spzhengjun",
        charlotte: true,
        trigger: { player: "phaseDiscardEnd" },
        forced: true,
        getIndex(event, player) {
          return player.getStorage("spzhengjun");
        },
        logAudio(event, player, _3, data) {
          if (!player.storage[data]) {
            return "spzhengjun3.mp3";
          }
          return "spzhengjun2.mp3";
        },
        async content(event, trigger, player) {
          player.unmarkAuto("spzhengjun", event.indexedData);
          if (!player.storage[event.indexedData]) {
            player.popup("\u6574\u8083\u5931\u8D25", "fire");
            game.log(player, "\u6574\u8083\u5931\u8D25");
            return;
          }
          player.popup("\u6574\u8083\u6210\u529F", "wood");
          game.log(player, "\u6574\u8083\u6210\u529F");
          await player.chooseDrawRecover(2, "\u6574\u8083\u5956\u52B1\uFF1A\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B", true);
          let result2 = await player.chooseTarget("\u6574\u519B\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E5F\u83B7\u5F97\u6574\u8083\u5956\u52B1\uFF1F", lib.filter.notMe).set("ai", (target2) => {
            const player2 = _status.event.player;
            return Math.max(2 * get.effect(target2, { name: "draw" }, target2, player2), get.recoverEffect(target2, target2, player2));
          }).forResult();
          if (!result2.bool) {
            return;
          }
          const target = result2.targets[0];
          player.line(target);
          if (target.isHealthy()) {
            result2.index = 0;
          } else {
            result2 = await player.chooseControl("\u6478\u724C", "\u56DE\u8840").set("prompt", `\u6574\u8083\u5956\u52B1\uFF1A\u4EE4${get.translation(target)}\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B`).set("ai", () => _status.event.goon ? 1 : 0).set("goon", 2 * get.effect(target, { name: "draw" }, target, player) < get.recoverEffect(target, target, player)).forResult();
          }
          if (result2.index) {
            await target.recover();
          } else {
            await target.draw(2);
          }
        }
      }
    }
  },
  spshiji: {
    audio: 2,
    trigger: { source: "damageBegin2" },
    logTarget: "player",
    filter(event, player) {
      return player !== event.player && event.hasNature("linked") && event.player.countCards("h") > 0 && !player.isMaxHandcard(true);
    },
    check(event, player) {
      return get.attitude(player, event.player) <= 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      await player.viewHandcards(target);
      const hs = target.getCards("h", { color: "red" });
      if (hs.length) {
        await target.discard(hs);
        await player.draw(hs.length);
      }
    }
  },
  sptaoluan: {
    audio: 2,
    trigger: { global: "judgeFixing" },
    usable: 1,
    filter(event, player) {
      return event.result && event.result.suit === "spade";
    },
    check(event, player) {
      return event.result.judge * get.attitude(player, event.player) <= 0;
    },
    async content(event, trigger, player) {
      const evt = trigger.getParent();
      if (evt != null) {
        if (evt.name === "phaseJudge") {
          evt.excluded = true;
        } else {
          evt.finish();
          evt._triggered = null;
          if (evt.name.startsWith("pre_")) {
            const parent = evt.getParent();
            if (parent != null) {
              parent.finish();
              parent._triggered = null;
            }
          }
          const nexts = trigger.next.slice();
          for (const next of nexts) {
            if (next.name === "judgeCallback") {
              trigger.next.remove(next);
            }
          }
          const events = game.getGlobalHistory("cardMove", (current) => current.getParent(2) === trigger.getParent());
          const cards = [];
          for (const current of events.slice().reverse()) {
            for (const card of current.cards) {
              if (get.position(card, true) === "o") {
                cards.push(card);
              }
            }
          }
          trigger.orderingCards.addArray(cards);
        }
      }
      const list = [];
      if (get.position(trigger.result.card) === "d") {
        list.push(0);
      }
      if (trigger.player.isIn() && player.canUse({ name: "sha", nature: "fire", isCard: true }, trigger.player, false)) {
        list.push(1);
      }
      if (!list.length) {
        return;
      }
      let index = list[0];
      if (list.length === 2) {
        const result2 = await player.chooseControl({
          choiceList: [`\u83B7\u5F97${get.translation(trigger.result.card)}`, `\u89C6\u4E3A\u5BF9${get.translation(trigger.player)}\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011`],
          choice: get.effect(trigger.player, { name: "sha" }, player, player) > 0 ? 1 : 0
        }).forResult();
        if (result2.index != null) {
          index = result2.index;
        }
      }
      if (index === 0) {
        await player.gain({
          cards: [trigger.result.card],
          animate: "gain2"
        });
      } else {
        await player.useCard({
          card: get.autoViewAs({ name: "sha", nature: "fire", isCard: true }),
          targets: [trigger.player],
          addCount: false
        });
      }
    }
  },
  //吕范
  spdiaodu: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("spdiaodu"),
        prompt2: "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u79FB\u52A8\u5176\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C",
        ai(target) {
          const player2 = _status.event.player;
          const att = get.attitude(player2, target);
          if (att > 0) {
            if (target.hasCards("e", (card) => get.value(card, target) <= 0 && game.hasPlayer((current) => current !== target && current.canEquip(card, false) && get.effect(current, card, player2, player2) > 0))) {
              return 2 * att;
            }
            if (!target.hasCards("e", (card) => game.hasPlayer((current) => current !== target && current.canEquip(card)))) {
              return 1;
            }
            return 0;
          }
          if (att >= 0) {
            return 0;
          }
          if (target.hasCards("e", (card) => get.value(card, target) >= 4.5 && game.hasPlayer((current) => current !== target && current.canEquip(card) && get.effect(current, card, player2, player2) > 0))) {
            return -att;
          }
          return 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      event.target = target;
      await target.draw();
      const es = target.getCards("e", (card2) => game.hasPlayer((current) => current !== target && current.canEquip(card2)));
      if (!es.length) {
        return;
      }
      let card;
      if (es.length === 1) {
        card = es[0];
      } else {
        const result3 = await player.chooseButton({
          createDialog: [`\u79FB\u52A8${get.translation(target)}\u7684\u4E00\u5F20\u88C5\u5907\u724C`, es],
          forced: true,
          ai(button) {
            const player2 = get.player();
            const evt = get.event().getParent();
            if (evt == null) {
              return 0;
            }
            const target3 = evt.target;
            const card2 = button.link;
            if (!game.hasPlayer((current) => current !== target3 && current.canEquip(card2) && get.effect(current, card2, player2, player2) > 0)) {
              return 0;
            }
            return -get.value(card2, target3) * get.attitude(player2, target3);
          }
        }).forResult();
        if (!(result3 == null ? void 0 : result3.bool) || !((_a = result3.links) == null ? void 0 : _a.length)) {
          return;
        }
        card = result3.links[0];
      }
      const result2 = await player.chooseTarget({
        prompt: `\u9009\u62E9${get.translation(card)}\u7684\u79FB\u52A8\u76EE\u6807`,
        filterTarget(card2, player2, target3) {
          return target3.canEquip(get.event().card);
        },
        forced: true,
        ai(target3) {
          const evt = get.event();
          return get.effect(target3, evt.card, evt.player, evt.player);
        }
      }).set("card", card).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_b = result2.targets) == null ? void 0 : _b.length)) {
        return;
      }
      const target2 = result2.targets[0];
      target.line(target2);
      target.$give(card, target2);
      await game.delay(0.5);
      await target2.equip(card);
    }
  },
  spdiancai: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player !== event.player && player.hasHistory("lose", (evt) => evt.hs && evt.hs.length > 0);
    },
    async cost(event, trigger, player) {
      var _a;
      let num = player.getHistory("lose", (evt) => evt.hs).map((evt) => evt.hs.length).reduce((a, b) => a + b);
      num = Math.min(num, game.countPlayer());
      event.result = await player.chooseTarget({
        prompt: get.prompt("spdiancai"),
        prompt2: `\u4EE4\u81F3\u591A${get.cnNumber(num)}\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C`,
        selectTarget: [1, num],
        ai(target) {
          const player2 = get.player();
          return get.attitude(player2, target);
        }
      }).forResult();
      if ((_a = event.result.targets) == null ? void 0 : _a.length) {
        event.result.targets.sortBySeat(trigger.player);
      }
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      if (targets.length === 1) {
        await targets[0].draw();
        return;
      }
      await game.asyncDraw(targets);
      await game.delayx();
    }
  },
  mbdiaodu: {
    audio: "spdiaodu",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target.hasCards("e", (card) => game.hasPlayer((current) => current !== player && current !== target && current.canEquip(card))));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("mbdiaodu"),
        filterTarget(card, player2, target) {
          return target.hasCards("e", (card2) => game.hasPlayer((current) => current !== player2 && current !== target && current.canEquip(card2)));
        },
        ai(target) {
          const player2 = get.player();
          const att = get.attitude(player2, target);
          if (att > 0 && target.hasCard((card) => get.value(card, target) <= 0 && game.hasPlayer((current) => current !== player2 && current !== target && current.canEquip(card, false) && get.effect(current, card, player2, player2) > 0), "e")) {
            return 2 * att;
          }
          if (att < 0 && target.hasCard((card) => get.value(card, target) >= 4.5 && game.hasPlayer((current) => current !== player2 && current !== target && current.canEquip(card) && get.effect(current, card, player2, player2) > 0), "e")) {
            return -att;
          }
          return 0;
        }
      }).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      const es = target.getCards("e", (card2) => game.hasPlayer((current) => current !== target && current.canEquip(card2)));
      const result2 = es.length === 1 ? { bool: true, links: es } : await player.chooseButton({
        createDialog: [`\u79FB\u52A8${get.translation(target)}\u7684\u4E00\u5F20\u88C5\u5907\u724C`, es],
        forced: true,
        ai(button) {
          const { player: player2, target: target3 } = get.event();
          const card2 = button.link;
          if (game.hasPlayer((current) => current !== player2 && current !== target3 && current.canEquip(card2) && get.effect(current, card2, player2, player2) > 0)) {
            return -get.value(card2, target3) * get.attitude(player2, target3);
          }
          return 0;
        }
      }).set("target", target).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      const card = result2.links[0];
      const result22 = await player.chooseTarget({
        prompt: `\u8BF7\u9009\u62E9${get.translation(card)}\u7684\u79FB\u52A8\u76EE\u6807`,
        filterTarget(card2, player2, target3) {
          const { card2: card22 } = get.event();
          return target3 !== player2 && target3.canEquip(card22);
        },
        forced: true,
        ai(target3) {
          const { player: player2, card: card2 } = get.event();
          return get.effect(target3, card2, player2, player2);
        }
      }).set("card", card).forResult();
      if (!(result22 == null ? void 0 : result22.bool) || !((_b = result22.targets) == null ? void 0 : _b.length)) {
        return;
      }
      const target2 = result22.targets[0];
      target.line(target2);
      target.$give(card, target2);
      await game.delay(0.5);
      await target2.equip(card);
      await target.draw();
    }
  },
  mbdiancai: {
    audio: "spdiancai",
    trigger: { global: "phaseUseEnd" },
    filter(event, player) {
      if (_status.currentPhase === player) {
        return false;
      }
      let num = 0;
      player.getHistory("lose", (evt) => {
        if (evt.cards2 && evt.getParent("phaseUse") === event) {
          num += evt.cards2.length;
        }
      });
      return num >= player.hp && player.countCards("h") < player.maxHp;
    },
    frequent: true,
    async content(event, trigger, player) {
      const num = player.maxHp - player.countCards("h");
      if (num > 0) {
        await player.draw(num);
      }
    }
  },
  spyanji: {
    audio: 3,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return ["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].some((i) => !player.hasSkill(i));
    },
    onremove: true,
    logAudio: () => 1,
    async cost(event, trigger, player) {
      var _a;
      const result2 = await player.chooseButton([get.prompt(event.skill), [["zhengsu_leijin", "zhengsu_bianzhen", "zhengsu_mingzhi"].filter((i) => !player.hasSkill(i)), "vcard"]]).set("ai", () => Math.random()).forResult();
      event.result = {
        bool: result2.bool,
        cost_data: (_a = result2.links) == null ? void 0 : _a[0][2]
      };
    },
    async content(event, trigger, player) {
      const name = event.cost_data;
      player.addTempSkill("spyanji_share", {
        player: ["phaseDiscardAfter", "phaseAfter"]
      });
      player.addTempSkill(name, { player: ["phaseDiscardAfter", "phaseAfter"] });
      player.markAuto("spyanji", name);
      player.popup(name, "thunder");
      await game.delayx();
    },
    subSkill: {
      share: {
        audio: "spyanji",
        charlotte: true,
        trigger: { player: "phaseDiscardEnd" },
        forced: true,
        getIndex(event, player) {
          return player.getStorage("spyanji");
        },
        logAudio(event, player, _3, data) {
          if (!player.storage[data]) {
            return "spyanji3.mp3";
          }
          return "spyanji2.mp3";
        },
        async content(event, trigger, player) {
          player.unmarkAuto("spyanji", event.indexedData);
          if (!player.storage[event.indexedData]) {
            player.popup("\u6574\u8083\u5931\u8D25", "fire");
            game.log(player, "\u6574\u8083\u5931\u8D25");
            return;
          }
          player.popup("\u6574\u8083\u6210\u529F", "wood");
          game.log(player, "\u6574\u8083\u6210\u529F");
          await player.chooseDrawRecover(2, "\u6574\u8083\u5956\u52B1\uFF1A\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B", true);
        }
      }
    }
  },
  //蒋钦
  spjianyi: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return player !== event.player && game.getGlobalHistory("cardMove", (evt) => evt.name === "lose" && evt.type === "discard" && evt.cards.some((card) => get.subtype(card, false) === "equip2" && get.position(card, true) === "d")).length > 0;
    },
    async content(event, trigger, player) {
      var _a;
      const cards = [];
      for (const evt of game.getGlobalHistory("cardMove")) {
        if (evt.name !== "lose" || evt.type !== "discard") {
          continue;
        }
        for (const card of evt.cards) {
          if (get.subtype(card, false) === "equip2" && get.position(card, true) === "d") {
            cards.push(card);
          }
        }
      }
      const result2 = await player.chooseButton({
        createDialog: ["\u4FED\u8863\uFF1A\u83B7\u5F97\u4E00\u5F20\u9632\u5177\u724C", cards],
        forced: true,
        ai(button) {
          const player2 = get.player();
          return get.value(button.link, player2);
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      await player.gain({
        cards: result2.links,
        animate: "gain2"
      });
    }
  },
  spshangyi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("he") && game.hasPlayer((current) => lib.skill.spshangyi.filterTarget(null, player, current));
    },
    filterCard: true,
    position: "he",
    check(card) {
      return 6 - get.value(card);
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasCards("h");
    },
    async content(event, trigger, player) {
      const target = event.target;
      await target.viewHandcards(player);
      await player.gainPlayerCard({ target, position: "h", forced: true, visible: true });
    },
    ai: {
      order: 6,
      result: {
        player: 0.5,
        target(player, target) {
          if (target.hasSkillTag("noh")) {
            return 0;
          }
          return -1;
        }
      }
    }
  },
  //蒋琬
  spzhenting: {
    audio: 4,
    logAudio(_1, _2, _3, _4, costResult) {
      if ((costResult == null ? void 0 : costResult.cost_data) === "all") {
        return ["spzhenting3.mp3", "spzhenting4.mp3"];
      }
      return 2;
    },
    trigger: { global: "useCardToTarget" },
    usable: 1,
    filter(event, player) {
      if (event.card.name !== "sha" && get.type(event.card, null, false) !== "delay") {
        return false;
      }
      return event.player !== player && (event.target === player || player.inRange(event.target));
    },
    async cost(event, trigger, player) {
      var _a;
      let list = [
        ["discard", `\u5F03\u7F6E${get.translation(trigger.player)}\u4E00\u5F20\u624B\u724C`],
        ["draw", "\u6478\u4E00\u5F20\u724C"],
        ["all", "\u80CC\u6C34\uFF01\u4EE3\u66FF\u5176\u6210\u4E3A\u6B64\u724C\u76EE\u6807"]
      ];
      if (player.hasSkill("spjincui_delete")) {
        list = list.slice(0, 2);
      }
      const result2 = await player.chooseButton([get.prompt(event.skill, trigger.target), [list, "textbutton"]]).set("filterButton", (button) => {
        const user = get.event().getTrigger().player;
        const player2 = get.player();
        return button.link !== "discard" || user.countDiscardableCards(player2, "h");
      }).set("ai", (button) => {
        const trigger2 = get.event().getTrigger();
        const player2 = get.player();
        const { target, player: user, card } = trigger2;
        let eff1 = get.effect(user, { name: "guohe_copy2" }, player2, player2);
        let eff2 = get.effect(player2, { name: "draw" }, player2, player2);
        if (button.link === "discard") {
          return eff1;
        }
        if (button.link === "draw") {
          return eff2;
        }
        const getV = (current) => get.effect(current, card, user, player2);
        let eff = getV(player2) - getV(target) + eff2;
        if (user.countDiscardableCards(player2, "h")) {
          eff += eff1;
        }
        return eff;
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
        event.result = {
          bool: true,
          cost_data: result2.links[0]
        };
      }
    },
    logTarget: "target",
    async content(event, trigger, player) {
      var _a;
      const { cost_data: link } = event;
      const { target, player: user } = trigger;
      if (link !== "draw" && user.countDiscardableCards(player, "h")) {
        player.line(user, "fire");
        await player.discardPlayerCard(user, "h", true);
      }
      if (link !== "discard") {
        await player.draw();
      }
      if (link !== "all") {
        return;
      }
      const evt = trigger.getParent();
      if ((_a = evt.targets) == null ? void 0 : _a.includes(player)) {
        return;
      }
      evt.triggeredTargets2.remove(target);
      evt.targets.remove(target);
      evt.triggeredTargets2.add(player);
      evt.targets.add(player);
      game.log(trigger.card, "\u7684\u76EE\u6807\u88AB\u6539\u4E3A\u4E86", player);
      trigger.untrigger();
    },
    ai: {
      threaten: 1.4
    }
  },
  spjincui: {
    audio: 4,
    enable: "phaseUse",
    usable: 1,
    seatRelated: "changeSeat",
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    filterTarget: lib.filter.notMe,
    prompt() {
      const player = get.player();
      const num = player.hp - player.getAllHistory("useSkill", (evt) => evt.skill === "spzhenting").length;
      let str = "\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u5EA7\u6B21";
      if (num > 0) {
        str = `${str}\u5E76\u5931\u53BB${num}\u70B9\u4F53\u529B`;
      }
      return str;
    },
    async content(event, trigger, player) {
      const { name, target } = event;
      player.awakenSkill(name);
      game.broadcastAll(
        (target1, target2) => {
          game.swapSeat(target1, target2);
        },
        player,
        target
      );
      const num = player.hp - player.getAllHistory("useSkill", (evt) => evt.skill === "spzhenting").length;
      if (num > 0) {
        await player.loseHp(num);
      }
      if (game.hasGlobalHistory("changeHp", (evt) => {
        if (evt.player !== player || !evt.num) {
          return false;
        }
        return evt.getParent().name === "loseHp" && evt.getParent(2) === event;
      })) {
        return;
      }
      await player.gainMaxHp();
      player.addSkill("spjincui_delete");
    },
    ai: {
      order: 5,
      result: {
        player(player, target) {
          if (player.hasUnknown()) {
            return 0;
          }
          let num = 0;
          let current = player.next;
          while (true) {
            num -= get.sgnAttitude(player, current);
            if (current === target) {
              break;
            }
            current = current.next;
          }
          while (true) {
            if (current === player) {
              break;
            }
            num += get.sgnAttitude(player, current) * 1.1;
            current = current.next;
          }
          const count = Math.max(0, player.hp - player.getAllHistory("useSkill", (evt) => evt.skill === "spzhenting").length);
          return num + 1 - count;
        }
      }
    },
    subSkill: {
      delete: {
        charlotte: true
      }
    }
  },
  //张昌蒲
  spdifei: {
    audio: 2,
    trigger: { player: "damageEnd" },
    forced: true,
    usable: 1,
    async content(event, trigger, player) {
      const next = player.chooseToDiscard({
        prompt: "\u62B5\u8BFD\uFF1A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u6216\u6478\u4E00\u5F20\u724C",
        position: "h",
        ai(card) {
          return -get.value(card);
        }
      });
      if (trigger.card) {
        const suit = get.suit(trigger.card, false);
        if (suit != null && lib.suit.includes(suit)) {
          next.set("suit", suit);
          next.set("prompt2", `\u7136\u540E\u82E5\u6CA1\u6709${get.translation(suit)}\u624B\u724C\u5219\u56DE\u590D1\u70B9\u4F53\u529B`);
          next.set("ai", (card) => {
            const player2 = get.player();
            const suit2 = get.event().suit;
            if (player2.hasCard((cardx) => cardx !== card && get.suit(cardx) === suit2, "h")) {
              return 0;
            }
            if (get.name(card) !== "tao" && (get.position(card) === "h" && get.suit(card) === suit2 || player2.hp === 1)) {
              return 8 - get.value(card);
            }
            return 5 - get.value(card);
          });
        }
      }
      const result2 = await next.forResult();
      if (!result2.bool) {
        await player.draw();
      }
      await player.showHandcards();
      if (trigger.card) {
        const suit = get.suit(trigger.card, false);
        if (suit != null && !lib.suit.includes(suit) || !player.hasCards("h", { suit })) {
          await player.recover();
        }
      }
    }
  },
  spyanjiao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        const list = get.addNewRowList(player.getCards("h"), "suit", player);
        const dialog = ui.create.dialog();
        dialog.add([
          [[`###\u4E25\u6559###<div class="text center">${get.translation("spyanjiao", "info")}</div>`], "addNewRow"],
          [
            (dialog2) => {
              dialog2.classList.add("fullheight");
              dialog2.forcebutton = false;
              dialog2._scrollset = false;
            },
            "handle"
          ],
          list.map((item) => [Array.isArray(item) ? item : [item], "addNewRow"])
        ]);
        return dialog;
      },
      filter(button, player) {
        return button.links.length;
      },
      check(button) {
        const player = get.player();
        let map = {};
        let hs = player.getCards("h");
        let min = Infinity;
        let min_suit = null;
        for (const card of hs) {
          const suit = get.suit(card, player);
          if (!map[suit]) {
            map[suit] = 0;
          }
          map[suit] += get.value(card);
        }
        for (const suit in map) {
          if (map[suit] < min) {
            min = map[suit];
            min_suit = suit;
          }
        }
        if (get.suit(button.links[0], player) === min_suit) {
          return 1;
        }
        return 0;
      },
      backup(links, player) {
        return {
          audio: "spyanjiao",
          filterCard: { suit: links[0] },
          selectCard: -1,
          position: "h",
          filterTarget: lib.filter.notMe,
          discard: false,
          lose: false,
          delay: false,
          async content(event, trigger, player2) {
            const { cards, target } = event;
            player2.addSkill("spyanjiao_draw");
            player2.addMark("spyanjiao_draw", cards.length, false);
            await player2.give(cards, target);
            await target.damage("nocard");
          },
          ai: {
            result: {
              target(player2, target) {
                if (!ui.selected.cards.length) {
                  return 0;
                }
                const val = get.value(ui.selected.cards, target);
                if (val < 0) {
                  return val + get.damageEffect(target, player2, target);
                }
                if (val > 5 || get.value(ui.selected.cards, player2) > 5) {
                  return 0;
                }
                return get.damageEffect(target, player2, target);
              }
            }
          }
        };
      },
      prompt: () => "\u8BF7\u9009\u62E9\u3010\u4E25\u6559\u3011\u7684\u76EE\u6807"
    },
    subSkill: {
      draw: {
        audio: "spyanjiao",
        charlotte: true,
        onremove: true,
        trigger: { player: "phaseBegin" },
        forced: true,
        async content(event, trigger, player) {
          const num = player.countMark(event.name);
          player.removeSkill(event.name);
          await player.draw(num);
        },
        mark: true,
        intro: { content: "\u4E0B\u56DE\u5408\u5F00\u59CB\u65F6\u6478#\u5F20\u724C" }
      },
      backup: { audio: "spyanjiao" }
    },
    ai: {
      order: 1,
      result: { player: 1 }
    }
  },
  //崔琰
  spyajun: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      let hs = player.getCards("h");
      return hs.length > 0 && !player.hasSkillTag("noCompareSource") && player.hasHistory("gain", (evt) => {
        for (const i of evt.cards) {
          if (hs.includes(i)) {
            return true;
          }
        }
        return false;
      }) && game.hasPlayer((current) => current !== player && player.canCompare(current));
    },
    async cost(event, trigger, player) {
      let cards = [];
      const hs = player.getCards("h");
      player.getHistory("gain", (evt) => {
        cards.addArray(evt.cards);
      });
      cards = cards.filter((i) => hs.includes(i));
      event.result = await player.chooseCardTarget({
        prompt: get.prompt("spyajun"),
        prompt2: "\u64CD\u4F5C\u63D0\u793A\uFF1A\u9009\u62E9\u4E00\u5F20\u672C\u56DE\u5408\u65B0\u5F97\u5230\u7684\u724C\u4F5C\u4E3A\u62FC\u70B9\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u540D\u62FC\u70B9\u76EE\u6807",
        cards,
        filterCard(card) {
          return _status.event.cards.includes(card);
        },
        filterTarget(card, player2, target) {
          return player2.canCompare(target);
        },
        ai1(card) {
          return get.number(card) - get.value(card);
        },
        ai2(target) {
          return -get.attitude(_status.event.player, target) * Math.sqrt(5 - Math.min(4, target.countCards("h"))) * (target.hasSkillTag("noh") ? 0.5 : 1);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const {
        cards: [card],
        targets: [target]
      } = event;
      const next = player.chooseToCompare(target);
      (_a = next.fixedResult) != null ? _a : next.fixedResult = {};
      next.fixedResult[player.playerid] = card;
      const result2 = await next.forResult();
      if (result2.bool) {
        const cards = [result2.player, result2.target].filterInD("d");
        if (cards.length) {
          const result22 = await player.chooseButton(["\u96C5\u4FCA\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF1F", cards]).set("ai", (button) => {
            if (get.color(button.link) === "black") {
              return 1;
            }
            return 0;
          }).forResult();
          if (result22.bool && ((_b = result22.links) == null ? void 0 : _b.length)) {
            const { links } = result22;
            game.log(player, "\u5C06", links, "\u7F6E\u4E8E\u724C\u5806\u9876");
            await game.cardsGotoPile(links, "insert");
          }
        }
      } else {
        player.addMark("spyajun_less", 1, false);
        player.addTempSkill("spyajun_less");
      }
    },
    group: "spyajun_draw",
    subSkill: {
      draw: {
        audio: "spyajun",
        trigger: { player: "phaseDrawBegin2" },
        forced: true,
        locked: false,
        filter(event, player) {
          return !event.numFixed;
        },
        async content(event, trigger, player) {
          trigger.num++;
        }
      },
      less: {
        onremove: true,
        charlotte: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650-#" },
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("spyajun_less");
          }
        }
      }
    }
  },
  spzundi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterCard: true,
    filterTarget: true,
    check(card) {
      return 7 - get.value(card);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result2 = await player.judge().forResult();
      if (result2.color) {
        switch (result2.color) {
          case "black":
            await target.draw(3);
            break;
          case "red":
            await target.moveCard();
            break;
          default:
            break;
        }
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (target.canMoveCard(true)) {
            return 3;
          }
          return 1;
        }
      }
    }
  },
  //花蔓
  spxiangzhen: {
    trigger: { target: "useCardToBefore" },
    forced: true,
    audio: 2,
    filter(event, player) {
      return event.card.name === "nanman";
    },
    async content(event, trigger, player) {
      trigger.cancel();
    },
    group: "spxiangzhen_draw",
    subSkill: {
      draw: {
        audio: "spxiangzhen",
        trigger: { global: "useCardAfter" },
        forced: true,
        filter(event, player) {
          return event.card.name === "nanman" && game.hasPlayer2((current) => current.hasHistory("damage", (evt) => evt.card === event.card));
        },
        async content(event, trigger, player) {
          let sources = game.filterPlayer((cur) => cur.hasHistory("sourceDamage", (evt) => evt.card === trigger.card));
          sources.push(player);
          await game.asyncDraw(sources.sortBySeat());
          game.delayx();
        }
      }
    }
  },
  spfangzong: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event, player) {
      return player.countCards("h") < Math.min(8, game.countPlayer());
    },
    async content(event, trigger, player) {
      await player.drawTo(Math.min(8, game.countPlayer()));
    },
    mod: {
      playerEnabled(card, player, target) {
        if (player.isPhaseUsing() && get.tag(card, "damage") > 0 && !player.isTempBanned("spfangzong") && player.inRange(target)) {
          return false;
        }
      },
      targetEnabled(card, player, target) {
        if (get.tag(card, "damage") > 0 && !target.isTempBanned("spfangzong") && player.inRange(target)) {
          return false;
        }
      }
    },
    ai: {
      combo: "spxizhan",
      halfneg: true
    }
  },
  spxizhan: {
    audio: 5,
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      return player !== event.player;
    },
    logAudio(event, player, name, indexedData, costResult) {
      if (!costResult.cards.length) {
        return "spxizhan2.mp3";
      }
      let suit = get.suit(costResult.cards[0]);
      return `spxizhan${[null, "spade", null, "heart", "club", "diamond"].indexOf(suit)}.mp3`;
    },
    async cost(event, trigger, player) {
      const result2 = await player.chooseToDiscard("he", "\u5B09\u6218\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\u6216\u5931\u53BB1\u70B9\u4F53\u529B", `\u6839\u636E\u5F03\u7F6E\u7684\u724C\u5BF9${get.translation(trigger.player)}\u89C6\u4E3A\u4F7F\u7528\u5982\u4E0B\u724C\uFF1A<br>\u2660\uFF0C\u5176\u4F7F\u7528\u3010\u9152\u3011\uFF1B\u2665\uFF0C\u4F60\u4F7F\u7528\u3010\u65E0\u4E2D\u751F\u6709\u3011<br>\u2663\uFF0C\u5BF9\u5176\u4F7F\u7528\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\uFF1B\u2666\uFF1A\u5BF9\u5176\u4F7F\u7528\u706B\u3010\u6740\u3011`).set("ai", (card) => {
        let player2 = _status.event.player;
        let target = _status.event.getTrigger().player;
        let suit = get.suit(card, player2);
        let list;
        switch (suit) {
          case "spade":
            list = [{ name: "jiu" }, target, target];
            break;
          case "heart":
            list = [{ name: "wuzhong" }, player2, player2];
            break;
          case "club":
            list = [{ name: "tiesuo" }, player2, target];
            break;
          case "diamond":
            list = [{ name: "sha", nature: "fire" }, player2, target];
            break;
          default:
            return 0;
        }
        list[0].isCard = true;
        let eff = 0;
        if (list[1].canUse(list[0], list[2], false)) {
          eff = get.effect(list[2], list[0], list[1], player2);
        }
        if (eff >= 0 || suit === "club") {
          eff = Math.max(eff, 5);
        }
        return eff * 1.5 - get.value(card);
      }).set("chooseonly", true).forResult();
      event.result = {
        bool: true,
        cards: result2.cards || [],
        targets: [trigger.player]
      };
    },
    async content(event, trigger, player) {
      if (event.cards && event.cards.length) {
        await player.discard(event.cards);
        player.tempBanSkill("spfangzong");
        let target = trigger.player;
        let card = event.cards[0];
        let suit = get.suit(card, player);
        if (!lib.suit.includes(suit) || (!target || !target.isIn()) && suit !== "heart") {
          return;
        }
        switch (suit) {
          case "spade":
            await target.chooseUseTarget("jiu", true);
            break;
          case "heart":
            await player.chooseUseTarget("wuzhong", true);
            break;
          case "club":
            if (player.canUse("tiesuo", target)) {
              await player.useCard({ name: "tiesuo", isCard: true }, target);
            }
            break;
          case "diamond":
            if (player.canUse({ name: "sha", isCard: true, nature: "fire" }, target, false)) {
              await player.useCard({ name: "sha", isCard: true, nature: "fire" }, target, false);
            }
            break;
        }
      } else {
        await player.loseHp();
      }
    },
    ai: {
      halfneg: true
    }
  },
  //高览
  spjungong: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      const num = player.countMark("spjungong_used");
      return num < player.hp || num <= player.countCards("he");
    },
    filterTarget(card, player, target) {
      return target !== player && player.canUse("sha", target, false);
    },
    filterCard: true,
    position: "he",
    selectCard() {
      const player = get.player();
      const num = player.countMark("spjungong_used") + 1;
      if (ui.selected.cards.length || num > player.hp) {
        return num;
      }
      return [0, num];
    },
    check(card) {
      return 6 - get.value(card);
    },
    prompt() {
      const player = get.player();
      const num = get.cnNumber(player.countMark("spjungong_used") + 1);
      return `\u5F03\u7F6E${num}\u5F20\u724C\u6216\u5931\u53BB${num}\u70B9\u4F53\u529B\uFF0C\u89C6\u4E3A\u4F7F\u7528\u6740`;
    },
    async content(event, trigger, player) {
      const { cards, target } = event;
      player.addTempSkill("spjungong_used");
      player.addMark("spjungong_used", 1, false);
      if (!cards.length) {
        await player.loseHp(player.countMark("spjungong_used"));
      }
      await player.useCard({
        card: get.autoViewAs({ name: "sha", isCard: true }),
        targets: [target],
        addCount: false
      });
      if (player.hasHistory("sourceDamage", (evt) => {
        const card = evt.card;
        if (!card || card.name !== "sha") {
          return false;
        }
        const useEvent = evt.getParent("useCard");
        return useEvent != null && useEvent.card === card && useEvent.getParent() === event;
      })) {
        player.tempBanSkill("spjungong");
      }
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }, player) + 1;
      },
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          return get.effect(target, { name: "sha" }, player, target);
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5DF2\u53D1\u52A8\u8FC7#\u6B21" }
      }
    }
  },
  spdengli: {
    audio: 2,
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    frequent: true,
    filter(event, player) {
      return event.card.name === "sha" && event.player.hp === event.target.hp;
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          let hp = player.hp;
          let evt = _status.event;
          if (evt.name === "chooseToUse" && evt.player === player && evt.skill === "spjungong" && !ui.selected.cards.length) {
            hp -= (player.getStat("skill").spjungong || 0) + 1;
          }
          if (card && card.name === "sha" && hp === target.hp) {
            return [1, 0.3];
          }
        },
        target_use(card, player, target) {
          if (card && card.name === "sha" && player.hp === target.hp) {
            return [1, 0.3];
          }
        }
      }
    }
  },
  //孙翊
  zaoli: {
    trigger: { player: "phaseBegin" },
    audio: 2,
    forced: true,
    filter(event, player) {
      return player.hasMark("zaoli");
    },
    async content(event, trigger, player) {
      var _a;
      const num = player.storage.zaoli;
      player.removeMark("zaoli", num);
      const result2 = player.hasCards("he") ? await player.chooseToDiscard({
        prompt: "\u8E81\u5389\uFF1A\u5F03\u7F6E\u81F3\u5C11\u4E00\u5F20\u724C",
        selectCard: [1, Infinity],
        position: "he",
        forced: true,
        allowChooseAll: true,
        ai(card) {
          return card.hasGaintag("zaoli") ? 1 : 5 - get.value(card);
        }
      }).forResult() : { bool: false, cards: [] };
      await player.draw(num + (result2.bool ? (_a = result2.cards) == null ? void 0 : _a.length : 0));
      if (num > 2) {
        await player.loseHp();
      }
    },
    mod: {
      cardEnabled2(card, player) {
        if (player.isPhaseUsing() && get.itemtype(card) === "card" && card.hasGaintag("zaoli")) {
          return false;
        }
      }
    },
    group: ["zaoli_add", "zaoli_count"],
    init(player) {
      if (player === _status.currentPhase) {
        const gains = player.getHistory("gain").flatMap((evt) => evt.cards);
        const hs = player.getCards("h", (card) => !gains.includes(card));
        if (hs.length) {
          player.addGaintag(hs, "zaoli");
        }
      }
    },
    onremove(player) {
      player.removeGaintag("zaoli");
      delete player.storage.zaoli;
    },
    intro: { content: "mark" },
    subSkill: {
      add: {
        audio: "zaoli",
        trigger: { player: ["useCard", "respond"] },
        forced: true,
        filter(event, player) {
          return player.countMark("zaoli") < 4 && player.hasHistory("lose", (evt) => {
            const evtx = evt.relatedEvent || evt.getParent();
            return evt.hs && evt.hs.length > 0 && evtx === event;
          });
        },
        async content(event, trigger, player) {
          player.addMark("zaoli", 1);
        }
      },
      count: {
        trigger: { global: "phaseBeginStart" },
        forced: true,
        firstDo: true,
        silent: true,
        filter(event, player) {
          if (player === event.player) {
            return player.hasCards("h");
          }
          return player.hasCard((card) => card.hasGaintag("zaoli"));
        },
        async content(event, trigger, player) {
          if (player === trigger.player) {
            player.addGaintag(player.getCards("h"), "zaoli");
          } else {
            player.removeGaintag("zaoli");
          }
        }
      }
    }
  },
  //王双
  yiyong: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.card && event.card.name === "sha" && event.source && event.source.isIn() && player !== event.source && event.cards.filterInD().length > 0 && player.getEquips(1).length > 0;
    },
    check(event, player) {
      const card = {
        name: "sha",
        cards: event.cards.filterInD()
      };
      const target = event.source;
      return !player.canUse(card, target, false) || get.effect(target, card, player, player) > 0;
    },
    async content(event, trigger, player) {
      const cards = trigger.cards.filterInD();
      await player.gain({
        cards,
        animate: "gain2"
      });
      const target = trigger.source;
      const handcards = player.getCards("h");
      if (!target || !target.isIn() || handcards.length < cards.length || !cards.every((card) => handcards.includes(card)) || !player.canUse({ name: "sha", cards }, target, false)) {
        return;
      }
      const useCardEvent = player.useCard({
        card: get.autoViewAs({ name: "sha" }),
        cards,
        targets: [target],
        addCount: false
      });
      if (!target.getEquips(1).length) {
        useCardEvent.baseDamage = 2;
      }
      await useCardEvent;
    }
  },
  shanxie: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      const card = get.cardPile2((card2) => get.subtype(card2) === "equip1");
      if (card) {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
        return;
      }
      const targets = game.filterPlayer((current) => current.getEquips(1).length > 0);
      if (!targets.length) {
        return;
      }
      const target = targets.randomGet();
      await player.gain({
        cards: target.getEquips(1),
        source: target,
        animate: "give",
        bySelf: true
      });
    },
    ai: {
      order: 9,
      result: { player: 1 }
    },
    group: ["shanxie_exclude", "shanxie_shan"],
    subSkill: {
      exclude: {
        trigger: { global: "useCard" },
        forced: true,
        locked: false,
        filter(event, player) {
          var _a;
          if (event.card.name !== "shan" || ((_a = event.getParent(2)) == null ? void 0 : _a.player) !== player) {
            return false;
          }
          const num = get.number(event.card);
          return typeof num !== "number" || num <= player.getAttackRange() * 2;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.all_excluded = true;
        },
        sub: true
      },
      shan: {
        trigger: { player: "useCardToPlayered" },
        filter(event, player) {
          return event.target.isAlive() && event.card.name === "sha";
        },
        silent: true,
        async content(event, trigger, player) {
          trigger.target.addTempSkill("shanxie_banned");
          trigger.target.storage.shanxie_banned = {
            card: trigger.card,
            num: player.getAttackRange() * 2
          };
        },
        sub: true
      },
      banned: {
        init(player) {
          player.storage.shanxie_banned = {};
        },
        onremove(player) {
          delete player.storage.shanxie_banned;
        },
        trigger: { global: "useCardEnd" },
        filter(event, player) {
          return event.card === player.storage.shanxie_banned.card;
        },
        silent: true,
        async content(event, trigger, player) {
          player.removeSkill("shanxie_banned");
        },
        ai: {
          effect: {
            player(card, player, target) {
              if (get.name(card) === "shan") {
                const num = get.number(card);
                if (!num || num <= player.storage.shanxie_banned.num) {
                  return "zeroplayertarget";
                }
              }
            }
          }
        }
      }
    }
  },
  //吴景流兵
  liubing: {
    audio: 2,
    trigger: { player: "useCard1" },
    forced: true,
    filter(event, player) {
      if (event.card.name !== "sha" || !event.cards || !event.cards.length) {
        return false;
      }
      let evt = event.getParent("phaseUse");
      return evt && evt.player === player && player.getHistory("useCard", (evt2) => evt2.card.name === "sha" && evt2.cards && evt2.cards.length && evt2.getParent("phaseUse") === evt).indexOf(event) === 0;
    },
    async content(event, trigger, player) {
      game.log(player, "\u5C06", trigger.card, "\u7684\u82B1\u8272\u6539\u4E3A", "#y\u2666");
      trigger.card.suit = "diamond";
      trigger.card.color = "red";
    },
    group: "liubing_gain",
    subSkill: {
      gain: {
        trigger: { global: "useCardAfter" },
        forced: true,
        audio: "liubing",
        filter(event, player) {
          return event.player !== player && event.card.isCard && event.card.name === "sha" && get.color(event.card) === "black" && event.cards.filterInD().length > 0 && event.player.isPhaseUsing() && !event.player.hasHistory("sourceDamage", (evt) => evt.card === event.card);
        },
        logTarget: "player",
        async content(event, trigger, player) {
          await player.gain(trigger.cards.filterInD(), "gain2");
        }
      }
    }
  },
  //新刘璋
  jutu: {
    audio: "xiusheng",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.storage.yaohu && game.hasPlayer((current) => current.group === player.storage.yaohu);
    },
    async content(event, trigger, player) {
      var _a;
      const cards = player.getExpansions("jutu");
      if (cards.length > 0) {
        await player.gain({
          cards,
          animate: "gain2"
        });
      }
      const num = game.countPlayer((current) => current.group === player.storage.yaohu);
      await player.draw(num + 1);
      if (!num) {
        return;
      }
      const he = player.getCards("he");
      if (!he.length) {
        return;
      }
      let cards2 = he;
      if (he.length >= num) {
        const result2 = await player.chooseCard({
          prompt: `\u9009\u62E9${get.cnNumber(num)}\u5F20\u724C\u4F5C\u4E3A\u201C\u751F\u201D`,
          selectCard: num,
          position: "he",
          forced: true,
          allowChooseAll: true
        }).forResult();
        if (result2.bool && ((_a = result2.cards) == null ? void 0 : _a.length)) {
          cards2 = result2.cards;
        }
      }
      if (cards2) {
        await player.addToExpansion({
          cards: cards2,
          source: player,
          animate: "give",
          gaintag: ["jutu"]
        });
      }
      await game.delayx();
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards = player.getExpansions(skill);
      if (cards.length) {
        player.loseToDiscardpile({ cards });
      }
    },
    ai: {
      combo: "yaohu"
    }
  },
  yaohu: {
    audio: "yinlang",
    trigger: { player: "phaseBegin" },
    locked: false,
    filter(event, player) {
      return !player.hasSkill("yaohu_round") && game.hasPlayer((current) => current.group && current.group !== "unknown");
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer((current) => current.group != null && current.group !== "unknown").map((current) => current.group).unique();
      list.sort((a, b) => lib.group.indexOf(a) - lib.group.indexOf(b));
      if (!player.hasSkill("yaohu")) {
        list.push("cancel2");
      }
      const getn = (group) => game.countPlayer((current) => {
        if (current.group !== group) {
          return false;
        }
        if (player === current) {
          return 2;
        }
        if (get.attitude(current, player) > 0) {
          return 1;
        }
        return 1.3;
      });
      const list2 = list.toSorted((a, b) => getn(b) - getn(a));
      const choice = list2[0];
      const result2 = await player.chooseControl({
        prompt: "\u9080\u864E\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u52BF\u529B",
        controls: list,
        ai() {
          return get.event().choice;
        }
      }).set("choice", choice).forResult();
      event.result = {
        bool: result2.control !== "cancel2",
        targets: game.filterPlayer((current) => current.group === result2.control),
        cost_data: {
          group: result2.control
        }
      };
    },
    async content(event, trigger, player) {
      const group = event.cost_data.group;
      game.log(player, "\u9009\u62E9\u4E86", `#y${get.translation(`${group}2`)}`);
      player.storage.yaohu = group;
      player.markSkill("yaohu");
    },
    ai: {
      combo: "jutu"
    },
    intro: { content: "\u5DF2\u9009\u62E9\u4E86$\u52BF\u529B" },
    group: "yaohu_gain",
    subSkill: {
      round: {},
      gain: {
        audio: "yinlang",
        trigger: { global: "phaseUseBegin" },
        filter(event, player) {
          return event.player !== player && event.player.group === player.storage.yaohu && event.player.isIn() && player.hasExpansions("jutu");
        },
        forced: true,
        locked: false,
        logTarget: "player",
        async content(event, trigger, player) {
          var _a, _b;
          const target = trigger.player;
          if (!player.hasExpansions("jutu")) {
            return;
          }
          const result2 = await target.chooseButton({
            createDialog: ["\u9009\u62E9\u83B7\u5F97\u4E00\u5F20\u201C\u751F\u201D", player.getExpansions("jutu")],
            direct: true,
            forced: true,
            ai(button) {
              const player2 = get.player();
              return get.value(button.link, player2);
            }
          }).forResult();
          if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
            await target.gain({
              cards: result2.links,
              source: player,
              animate: "give",
              bySelf: true
            });
          }
          let useSha = true;
          if (game.hasPlayer((current) => current !== player && current !== target)) {
            let result3 = await player.chooseTarget({
              prompt: `\u9009\u62E9${get.translation(target)}\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807`,
              filterTarget(card, player2, target2) {
                return target2 !== player2 && target2 !== _status.event.source;
              },
              forced: true,
              ai(target2) {
                const evt = get.event();
                return get.effect(target2, { name: "sha" }, evt.source, evt.player);
              }
            }).set("source", target).forResult();
            if (!(result3 == null ? void 0 : result3.bool) || !((_b = result3.targets) == null ? void 0 : _b.length)) {
              useSha = false;
            } else {
              const target2 = result3.targets[0];
              result3 = await target.chooseToUse({
                prompt: `\u4F60\u53EF\u4EE5\u5BF9${get.translation(target2)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u5426\u5219\u672C\u9636\u6BB5\u4F60\u5BF9${get.translation(player)}\u4F7F\u7528\u724C\u65F6\uFF0C\u987B\u4EA4\u7ED9\u5176\u4E24\u5F20\u724C`,
                filterCard(card, player2, event2) {
                  if (get.name(card) !== "sha") {
                    return false;
                  }
                  return lib.filter.filterCard(card, player2, event2);
                },
                filterTarget(card, player2, target3) {
                  if (target3 !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
                    return false;
                  }
                  return lib.filter.targetEnabled(card, player2, target3);
                },
                complexTarget: true
              }).set("targetRequired", true).set("complexSelect", true).set("sourcex", target2).set("addCount", false).forResult();
              if (!(result3 == null ? void 0 : result3.bool)) {
                useSha = false;
              }
            }
          } else {
            useSha = false;
          }
          if (!useSha) {
            player.addTempSkill("yaohu_give", "phaseUseAfter");
            player.markAuto("yaohu_give", [target]);
          }
        }
      },
      give: {
        charlotte: true,
        onremove: true,
        audio: "yinlang",
        trigger: { target: "useCardToPlayer" },
        filter(event, player) {
          return player.getStorage("yaohu_give").includes(event.player) && get.is.damageCard(event.card);
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          const target = event.targets[0];
          const result2 = target.countCards("he") < 2 ? { bool: false } : await target.chooseToGive({
            prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E24\u5F20\u724C\uFF0C\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u53D6\u6D88\u5176\u4E3A${get.translation(trigger.card)}\u7684\u76EE\u6807`,
            selectCard: 2,
            position: "he",
            target: player,
            ai(card) {
              const { player: player2, target: target2 } = get.event();
              const att = get.attitude(player2, target2);
              if (att > 0) {
                return 7 - get.value(card);
              }
              if (player2.countCards("he") <= 4) {
                return 0;
              }
              return 6 - get.value(card);
            }
          }).forResult();
          if (!(result2 == null ? void 0 : result2.bool)) {
            trigger.targets.remove(player);
            trigger.getParent().triggeredTargets1.remove(player);
            trigger.untrigger();
          }
        },
        intro: { content: "\u672C\u9636\u6BB5$\u4F7F\u7528\u4F24\u5BB3\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u65F6\uFF0C\u9664\u975E\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\uFF0C\u5426\u5219\u53D6\u6D88\u4E4B" },
        ai: {
          effect: {
            target(card, player, target) {
              if (target.getStorage("yaohu_give").includes(player) && player.countCards("he") < 3 && get.tag(card, "damage")) {
                return "zerotarget";
              }
            }
          }
        }
      }
    }
  },
  rehuaibi: {
    audio: "huaibi",
    zhuSkill: true,
    mod: {
      maxHandcard(player, num) {
        if (player.storage.yaohu && player.hasZhuSkill("rehuaibi")) {
          return num + game.countPlayer((current) => current.group === player.storage.yaohu);
        }
      }
    },
    ai: { combo: "yaohu" }
  },
  //宗预
  zhibian: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && player.canCompare(current));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("zhibian"),
        prompt2: "\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u62FC\u70B9",
        filterTarget(card, player2, target) {
          return target !== player2 && player2.canCompare(target);
        },
        ai(target) {
          const { player: player2, goon } = get.event();
          if (!goon) {
            return false;
          }
          const att = get.attitude(player2, target);
          if (att < 0 && target.hasCards("e", (card) => player2.canEquip(card) && get.effect(player2, card, target, player2) > 0)) {
            return -att / Math.sqrt(target.countCards("h"));
          }
          if (!player2.isDamaged()) {
            return false;
          }
          if (att <= 0) {
            return (1 - att) / Math.sqrt(target.countCards("h"));
          }
          return Math.sqrt(2 / att * Math.sqrt(target.countCards("h")));
        }
      }).set(
        "goon",
        player.hasCard((card) => card.number >= 14 - player.hp && get.value(card) <= 5)
      ).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result2 = await player.chooseToCompare(target).forResult();
      if (!(result2 == null ? void 0 : result2.bool)) {
        await player.loseHp();
        return;
      }
      const list = [];
      const list2 = [`\u5C06${get.translation(target)}\u88C5\u5907\u533A/\u5224\u5B9A\u533A\u4E2D\u7684\u4E00\u5F20\u724C\u79FB\u52A8\u5230\u4F60\u7684\u533A\u57DF\u5185`, "\u56DE\u590D1\u70B9\u4F53\u529B", "\u80CC\u6C34\uFF01\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\uFF0C\u5E76\u4F9D\u6B21\u6267\u884C\u4E0A\u8FF0\u6240\u6709\u9009\u9879"];
      if (target.hasCard((card) => player.canEquip(card), "e") || target.hasCard((card) => player.canAddJudge(card), "j")) {
        list.push("\u9009\u9879\u4E00");
      }
      if (player.isDamaged()) {
        list.push("\u9009\u9879\u4E8C");
      }
      if (list.includes("\u9009\u9879\u4E00")) {
        list.push("\u80CC\u6C34\uFF01");
      }
      list.push("cancel2");
      const resultx = !player.isDamaged() ? 0 : player.hp <= 2 || target.hasCards("e", (card) => player.canEquip(card) && get.value(card, target) >= 4 + player.getDamagedHp()) ? 1 : 0;
      const result22 = await player.chooseControl({
        controls: list,
        choiceList: list2,
        ai() {
          return get.event().resultx;
        }
      }).set("resultx", resultx).forResult();
      if (result22.control === "cancel2") {
        return;
      }
      const control = result22.control;
      if (control === "\u9009\u9879\u4E00" || control === "\u80CC\u6C34\uFF01") {
        const result3 = await player.choosePlayerCard({
          target,
          position: "ej",
          forced: true,
          ai(button) {
            return get.buttonValue(button);
          }
        }).forResult();
        if (result3.bool) {
          const card = result3.cards[0];
          target.$give(card, player, false);
          await game.delayx();
          if (get.position(card) === "e") {
            await player.equip(card);
          } else {
            await player.addJudge(card);
          }
        }
      }
      if (control === "\u9009\u9879\u4E8C" || control === "\u80CC\u6C34\uFF01") {
        await player.recover();
      }
      if (control === "\u80CC\u6C34\uFF01") {
        player.skip("phaseDraw");
      }
    }
  },
  yuyan: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return event.card.name === "sha" && event.card.isCard && typeof get.number(event.card) === "number" && player.hp < event.player.hp;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const num = get.number(trigger.card);
      let result2 = { bool: false };
      if (typeof num === "number" && num < 13 && trigger.player.hasCards("he", (card) => {
        if (_status.connectMode && get.position(card) === "h") {
          return true;
        }
        const numx = get.number(card);
        return typeof numx === "number" && numx > num;
      })) {
        result2 = await trigger.player.chooseCard({
          prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u70B9\u6570\u5927\u4E8E${get.cnNumber(num)}\u7684\u724C\uFF0C\u6216\u4EE4${get.translation(trigger.card)}\u5BF9\u5176\u65E0\u6548`,
          filterCard(card) {
            const { number } = get.event();
            const numx = get.number(card);
            return typeof numx === "number" && numx > number;
          },
          position: "he",
          ai(card) {
            if (["shan", "tao", "jiu"].includes(card.name)) {
              return 0;
            }
            return 6 - get.value(card);
          }
        }).set("number", num).forResult();
      }
      if (result2.bool && ((_a = result2.cards) == null ? void 0 : _a.length)) {
        await trigger.player.give(result2.cards, player);
        return;
      }
      trigger.targets.remove(player);
      (_b = trigger.getParent()) == null ? void 0 : _b.triggeredTargets2.remove(player);
      trigger.untrigger();
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (card.name === "sha" && player.hp > target.hp && get.attitude(player, target) < 0) {
            const num = get.number(card);
            if (typeof num !== "number") {
              return false;
            }
            const bs = player.getCards("h", (cardx) => get.number(cardx) > num && !["", "", ""].includes(cardx.name));
            if (bs.length < 2) {
              return 0;
            }
            if (player.hasSkill("jiu") || player.hasSkill("tianxianjiu")) {
              return;
            }
            if (bs.length <= 2) {
              for (const cardx of bs) {
                if (get.value(cardx) < 6) {
                  return [1, 0, 1, -0.5];
                }
              }
              return 0;
            }
            return [1, 0, 1, -0.5];
          }
        }
      }
    }
  },
  //袁涣
  qingjue: {
    audio: 2,
    trigger: { global: "useCardToPlayer" },
    logTarget: "player",
    round: 1,
    filter(event, player) {
      return event.player !== player && event.target !== player && event.player !== event.target && event.player.hp > event.target.hp && event.targets.length === 1 && event.player.hasCards("h") && !event.target.isDying() && !event.player.hasSkillTag("noCompareTarget") && !player.hasSkillTag("noCompareSource");
    },
    check(event, player) {
      const target = event.target;
      const source = event.player;
      const eff1 = get.effect(target, event.card, source, player);
      if (eff1 >= 0) {
        return false;
      }
      const eff2 = get.effect(player, event.card, source, player);
      if (eff2 >= 0) {
        return true;
      }
      if (eff2 > eff1 / 3) {
        return player.hasCard((card) => card.number >= 9 && get.value(card) <= 5 || get.value(card) <= 3);
      }
      if (eff2 > eff1 / 2) {
        return player.hasCard((card) => card.number > 10 && get.value(card) <= 5);
      }
      return player.hasCard((card) => card.number > 11 && get.value(card) <= 5);
    },
    async content(event, trigger, player) {
      var _a;
      await player.draw();
      if (!player.canCompare(trigger.player)) {
        return;
      }
      const result2 = await player.chooseToCompare(trigger.player).forResult();
      trigger.targets.remove(trigger.target);
      (_a = trigger.getParent()) == null ? void 0 : _a.triggeredTargets1.remove(trigger.target);
      trigger.untrigger();
      if (!result2.bool) {
        trigger.targets.push(player);
      }
    }
  },
  fengjie: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return game.hasPlayer((current) => current !== player);
    },
    async content(event, trigger, player) {
      var _a;
      const result2 = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u3010\u5949\u8282\u3011\u7684\u76EE\u6807",
        prompt2: "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\uFF08\u81F3\u591A\u6478\u81F3\u56DB\u5F20\uFF09\u6216\u5F03\u7F6E\u81F3\u4E0E\u5176\u4F53\u529B\u503C\u76F8\u7B49\u3002",
        filterTarget: lib.filter.notMe,
        forced: true,
        ai(target2) {
          return (target2.hp - player.countCards("h")) / get.threaten(target2);
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result2.targets[0];
      player.line(target, "green");
      game.log(player, "\u9009\u62E9\u4E86", target);
      player.storage.fengjie2 = target;
      player.addTempSkill("fengjie2", { player: "phaseBegin" });
      await game.delayx();
    }
  },
  fengjie2: {
    audio: "fengjie",
    trigger: { global: "phaseJieshuBegin" },
    forced: true,
    charlotte: true,
    onremove: true,
    sourceSkill: "fengjie",
    filter(event, player) {
      if (!player.storage.fengjie2 || !player.storage.fengjie2.isIn()) {
        return false;
      }
      const num1 = player.countCards("h");
      const num2 = player.storage.fengjie2.hp;
      return num1 !== num2;
    },
    logTarget(event, player) {
      return player == null ? void 0 : player.storage.fengjie2;
    },
    async content(event, trigger, player) {
      const num1 = player.countCards("h");
      const num2 = player.storage.fengjie2.hp;
      if (num1 > num2) {
        await player.chooseToDiscard({
          selectCard: num1 - num2,
          position: "h",
          forced: true,
          allowChooseAll: true
        });
        return;
      }
      await player.drawTo(Math.min(4, num2));
    }
  },
  //陈武董袭
  spyilie: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      const result2 = await player.chooseControl({
        controls: ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "\u80CC\u6C34\uFF01", "cancel2"],
        choiceList: ["\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1", "\u672C\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u88AB\u3010\u95EA\u3011\u62B5\u6D88\u65F6\u6478\u4E00\u5F20\u724C", "\u80CC\u6C34\uFF01\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u4F9D\u6B21\u6267\u884C\u4E0A\u8FF0\u6240\u6709\u9009\u9879"],
        ai() {
          if (player.countCards("hs", (card) => get.name(card) === "sha" && player.hasValueTarget(card)) > player.getCardUsable({ name: "sha" })) {
            return 0;
          }
          return 1;
        }
      }).forResult();
      event.result = {
        bool: result2.control !== "cancel2",
        cost_data: {
          index: result2.index,
          control: result2.control
        }
      };
    },
    async content(event, trigger, player) {
      const { index, control } = event.cost_data;
      game.log(player, "\u9009\u62E9\u4E86", "#g\u3010\u6BC5\u70C8\u3011", "\u7684", `#y${control}`);
      if (index % 2 === 0) {
        player.addTempSkill("spyilie_add", "phaseUseEnd");
      }
      if (index > 0) {
        player.addTempSkill("spyilie_miss");
      }
      if (index === 2) {
        await player.loseHp();
      }
    },
    subSkill: {
      add: {
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + 1;
            }
          }
        }
      },
      miss: {
        charlotte: true,
        audio: "spyilie",
        trigger: { player: "shaMiss" },
        forced: true,
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  spfenming: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter: (event, player) => game.hasPlayer((current) => lib.skill.spfenming.filterTarget(null, player, current)),
    filterTarget(card, player, target) {
      if (target.hp > player.hp) {
        return false;
      }
      return !target.isLinked() || target.hasCard((card2) => lib.filter.canBeGained(card2, player, target), target === player ? "e" : "he");
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (!target.isLinked()) {
        await target.link();
        return;
      }
      await player.gainPlayerCard(target, target === player ? "e" : "he", true);
    },
    ai: {
      order: 10,
      result: {
        player: 1,
        target(player, target) {
          if (!target.isLinked()) {
            return get.sgnAttitude(player, target) * get.effect(target, { name: "tiesuo" }, player, player);
          }
          return get.sgnAttitude(player, target) * get.effect(target, { name: "shunshou_copy2" }, player, player);
        }
      }
    }
  },
  //周处
  rechuhai: {
    audio: "chuhai",
    dutySkill: true,
    locked: false,
    group: ["rechuhai_add", "rechuhai_achieve", "rechuhai_fail", "rechuhai_chuhai"],
    derivation: "zhangming",
    subSkill: {
      chuhai: {
        audio: "chuhai1.mp3",
        inherit: "chuhai",
        prompt: "\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u62FC\u70B9"
      },
      add: {
        trigger: { player: "compare" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.getParent().name === "rechuhai_chuhai" && event.num1 < 13 && player.countCards("e") < 4;
        },
        async content(event, trigger, player) {
          const num = 4 - player.countCards("e");
          game.log(player, "\u7684\u62FC\u70B9\u724C\u70B9\u6570+", num);
          trigger.num1 = Math.min(13, trigger.num1 + num);
        }
      },
      achieve: {
        audio: "chuhai2.mp3",
        trigger: { player: "equipAfter" },
        forced: true,
        skillAnimation: true,
        animationColor: "wood",
        filter(event, player) {
          return player.countCards("e") > 2;
        },
        async content(event, trigger, player) {
          player.awakenSkill("rechuhai");
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          if (player.isDamaged()) {
            await player.recover(player.maxHp - player.hp);
          }
          player.changeSkills(["zhangming"], ["xianghai"]);
        }
      },
      fail: {
        audio: "chuhai3.mp3",
        trigger: { player: "chooseToCompareAfter" },
        forced: true,
        filter(event, player) {
          return event.getParent().name === "rechuhai_chuhai" && event.num1 < 7 && !event.result.bool;
        },
        async content(event, trigger, player) {
          player.awakenSkill("rechuhai");
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
        }
      }
    }
  },
  zhangming: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      return get.suit(event.card) === "club";
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.filterPlayer());
    },
    group: "zhangming_damage",
    subSkill: {
      damage: {
        audio: "zhangming",
        trigger: { source: "damageEnd" },
        forced: true,
        usable: 1,
        filter(event, player) {
          return player !== event.player;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          let list = [];
          let cards = [];
          let target = trigger.player;
          let hs = target.getCards("h");
          let card;
          if (hs.length > 0) {
            card = hs.randomGet();
            list.push(get.type2(card, target));
            player.showCards(card, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u5F70\u540D\u3011`);
          }
          target.discard(card);
          for (const pileCard of ui.cardPile.childNodes) {
            let type = get.type2(pileCard, false);
            if (!list.includes(type)) {
              list.push(type);
              cards.push(pileCard);
            }
          }
          player.gain(cards, "gain2").gaintag.add("zhangming");
          player.addTempSkill("zhangming_keep");
        }
      },
      keep: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("zhangming");
        },
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("zhangming")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name === "phaseDiscard" && card.hasGaintag("zhangming")) {
              return false;
            }
          }
        }
      }
    }
  },
  xianghai: {
    audio: 2,
    global: "xianghai_g",
    mod: {
      cardname(card) {
        if (get.type(card, null, false) === "equip") {
          return "jiu";
        }
      }
    },
    ai: {
      threaten: 2
    }
  },
  xianghai_g: {
    mod: {
      maxHandcard(player, num) {
        return num - game.countPlayer((current) => current !== player && current.hasSkill("xianghai"));
      }
    }
  },
  chuhai: {
    audio: 3,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((target) => player.canCompare(target, true));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target, true);
    },
    async content(event, trigger, player) {
      const { target } = event;
      await player.draw();
      if (!player.canCompare(target)) {
        return;
      }
      const result2 = await player.chooseToCompare(target).forResult();
      if (result2.bool) {
        player.storage.chuhai2 = target;
        player.addTempSkill("chuhai2", "phaseUseEnd");
        if (target.hasCards("h")) {
          player.viewHandcards(target);
          const types = [];
          const cards = [];
          const hs = target.getCards("h");
          for (const i of hs) {
            types.add(get.type2(i, target));
          }
          for (const i of types) {
            const card = get.cardPile((card2) => get.type2(card2, false) === i);
            if (card) {
              cards.push(card);
            }
          }
          if (cards.length) {
            await player.gain({
              cards,
              animate: "gain2",
              log: true
            });
          }
        }
      }
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          if (player.hasCards("hs", (card) => get.tag(card, "damage") > 0 && player.canUse(card, target, null, true) && get.effect(target, card, player, player) > 0 && player.hasValueTarget(card, null, true))) {
            return -3;
          }
          return -1;
        }
      }
    }
  },
  chuhai2: {
    trigger: { source: "damageSource" },
    forced: true,
    charlotte: true,
    onremove: true,
    sourceSkill: "chuhai",
    filter(event, player) {
      if (event.player !== player.storage.chuhai2) {
        return false;
      }
      for (const i of [1, 2, 3, 4, 5]) {
        if (player.hasEmptySlot(i)) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      for (const i of [1, 2, 3, 4, 5, 6]) {
        if (player.hasEmptySlot(i)) {
          const sub = `equip${i}`;
          const card = get.cardPile((card2) => get.subtype(card2, false) === sub && !get.cardtag(card2, "gifts") && player.canEquip(card2));
          if (card) {
            player.$gain2(card);
            await game.delayx();
            await player.equip(card);
            break;
          }
        }
      }
    }
  },
  //文鸯
  dbquedi: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    usable(skill, player) {
      return 1 + player.countMark("dbchoujue_add");
    },
    filter(event, player) {
      const { card, targets, target } = event;
      return ["sha", "juedou"].includes(card.name) && targets.length === 1 && (target.countGainableCards(player, "h") > 0 || player.hasCard((card2) => _status.connectMode || get.type(card2, null, player) === "basic" && lib.filter.cardDiscardable(card2, player, "dbquedi"), "h"));
    },
    async cost(event, trigger, player) {
      const { target } = trigger;
      const list = [];
      if (target.countGainableCards(player, "h") > 0) {
        list.push("\u9009\u9879\u4E00");
      }
      if (player.hasCard((card) => get.type(card, null, player) === "basic" && lib.filter.cardDiscardable(card, player, "dbquedi"), "h")) {
        list.push("\u9009\u9879\u4E8C");
      }
      list.push("\u80CC\u6C34\uFF01");
      list.push("cancel2");
      const result2 = await player.chooseControl(list).set("choiceList", [`\u83B7\u5F97${get.translation(target)}\u7684\u4E00\u5F20\u624B\u724C`, `\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\u5E76\u4EE4${get.translation(trigger.card)}\u4F24\u5BB3+1`, "\u80CC\u6C34\uFF01\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6267\u884C\u6240\u6709\u9009\u9879"]).set("prompt", get.prompt(event.skill, target)).set("ai", () => {
        const evt = _status.event.getTrigger();
        const player2 = evt.player;
        const target2 = evt.target;
        const card = evt.card;
        if (get.attitude(player2, target2) > 0) {
          return "cancel2";
        }
        const bool1 = target2.countGainableCards(player2, "h") > 0;
        const bool2 = player2.hasCard((cardx) => get.type(cardx, null, player2) === "basic" && lib.filter.cardDiscardable(cardx, player2, "dbquedi") && get.value(card, player2) < 5, "h") && !target2.hasSkillTag("filterDamage", null, {
          player: player2,
          card
        });
        if (bool1 && bool2 && player2.isDamaged() && player2.maxHp > 1) {
          return "\u80CC\u6C34\uFF01";
        }
        if (bool1) {
          return "\u9009\u9879\u4E00";
        }
        if (bool2) {
          return "\u9009\u9879\u4E8C";
        }
        return "cancel2";
      }).forResult();
      if (typeof (result2 == null ? void 0 : result2.control) == "string" && result2.control != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result2.control
        };
      }
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const { cost_data: control } = event;
      const { target } = trigger;
      if (["\u9009\u9879\u4E00", "\u80CC\u6C34\uFF01"].includes(control) && target.countGainableCards(player, "h") > 0) {
        await player.gainPlayerCard(target, true, "h");
      }
      if (["\u9009\u9879\u4E8C", "\u80CC\u6C34\uFF01"].includes(control) && player.hasCard((card) => get.type(card, null, player) === "basic" && lib.filter.cardDiscardable(card, player, "dbquedi"), "h")) {
        const { bool } = await player.chooseToDiscard("h", "\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C", { type: "basic" }).forResult();
        if (bool) {
          trigger.getParent().baseDamage++;
        }
      }
      if (control === "\u80CC\u6C34\uFF01") {
        await player.loseMaxHp();
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        if (tag !== "directHit_ai" || !arg || !arg.card || !arg.target || arg.card.name !== "sha" && arg.card.name !== "juedou") {
          return false;
        }
        if (((_a = player.storage.counttrigger) == null ? void 0 : _a.dbquedi) > 0) {
          return false;
        }
        if (arg.target.countCards("h") === 1 && (arg.card.name !== "sha" || !arg.target.hasSkillTag("freeShan", false, {
          player,
          card: arg.card,
          type: "use"
        }) || player.hasSkillTag("unequip", false, {
          name: arg.card ? arg.card.name : null,
          target: arg.target,
          card: arg.card
        }) || player.hasSkillTag("unequip_ai", false, {
          name: arg.card ? arg.card.name : null,
          target: arg.target,
          card: arg.card
        }))) {
          return true;
        }
        return false;
      }
    }
  },
  dbzhuifeng: {
    audio: 2,
    groupSkill: "wei",
    enable: "chooseToUse",
    usable: 2,
    viewAsFilter(player) {
      return player.group === "wei" && player.hp > 0;
    },
    viewAs: { name: "juedou", isCard: true },
    filterCard: () => false,
    selectCard: -1,
    log: false,
    async precontent(event, trigger, player) {
      player.logSkill("dbzhuifeng");
      const loseHpEvent = player.loseHp();
      event.forceDie = true;
      await loseHpEvent;
      if (player.isDead()) {
        const result2 = player.useResult(event.result, event.getParent());
        if (result2 != null) {
          result2.forceDie = true;
        }
      }
    },
    ai: {
      order() {
        return get.order({ name: "juedou" }) - 0.5;
      }
    },
    group: "dbzhuifeng_self",
    subSkill: {
      self: {
        audio: "dbzhuifeng",
        trigger: { player: "damageBegin2" },
        forced: true,
        filter(event, player) {
          const evt = event.getParent();
          return (evt == null ? void 0 : evt.skill) === "dbzhuifeng" && evt.player === player;
        },
        async content(event, trigger, player) {
          trigger.cancel();
          player.tempBanSkill("dbzhuifeng", { player: "phaseUseEnd" });
        }
      }
    }
  },
  dbchongjian: {
    audio: 2,
    groupSkill: "wu",
    hiddenCard(player, name) {
      if (player.group === "wu" && (name === "sha" || name === "jiu") && player.hasCard((card) => get.type(card) === "equip", "hes")) {
        return true;
      }
      return false;
    },
    enable: "chooseToUse",
    filter(event, player) {
      return player.group === "wu" && player.hasCard((card) => get.type(card) === "equip", "hes") && (event.filterCard({ name: "sha" }, player, event) || event.filterCard({ name: "jiu" }, player, event));
    },
    locked: false,
    mod: {
      targetInRange(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.dbchongjian) {
          return true;
        }
      }
    },
    chooseButton: {
      dialog() {
        let list = [];
        list.push(["\u57FA\u672C", "", "sha"]);
        for (const i of lib.inpile_nature) {
          list.push(["\u57FA\u672C", "", "sha", i]);
        }
        list.push(["\u57FA\u672C", "", "jiu"]);
        return ui.create.dialog("\u51B2\u575A", [list, "vcard"]);
      },
      filter(button, player) {
        let evt = _status.event.getParent();
        return evt.filterCard({ name: button.link[2], nature: button.link[3], isCard: true }, player, evt);
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        let player = _status.event.player;
        if (button.link[2] === "jiu" && (player.hasCard((card) => get.name(card) === "sha", "hs") || player.countCards("hes", (card) => {
          if (get.type(card) !== "equip") {
            return false;
          }
          if (get.position(card) === "e") {
            if (player.hasSkillTag("noe")) {
              return 10 - get.value(card) > 0;
            }
            let sub = get.subtype(card);
            if (player.hasCard((card2) => get.subtype(card2) === sub && player.canUse(card2, player) && get.effect(player, card2, player, player) > 0, "hs")) {
              return 10 - get.value(card) > 0;
            }
          }
          return 5 - get.value(card) > 0;
        }) > 1)) {
          return player.getUseValue({ name: "jiu" }) * 4;
        }
        return player.getUseValue({ name: button.link[2], nature: button.link[3] }, false);
      },
      backup(links, player) {
        return {
          audio: "dbchongjian",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { dbchongjian: true }
          },
          filterCard: { type: "equip" },
          position: "hes",
          popname: true,
          async precontent(event, trigger, player2) {
            player2.addTempSkill("dbchongjian_effect");
          },
          check(card) {
            let player2 = _status.event.player;
            if (get.position(card) === "e") {
              if (player2.hasSkillTag("noe")) {
                return 10 - get.value(card);
              }
              let sub = get.subtype(card);
              if (player2.hasCard((card2) => get.subtype(card2) === sub && player2.canUse(card2, player2) && get.effect(player2, card2, player2, player2) > 0, "hs")) {
                return 10 - get.value(card);
              }
            }
            return 5 - get.value(card);
          }
        };
      },
      prompt(links) {
        return `\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u505A${links[0][3] ? get.translation(links[0][3]) : ""}\u3010${get.translation(links[0][2])}\u3011\u4F7F\u7528`;
      }
    },
    ai: {
      respondSha: true,
      unequip_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a, _b;
        if (arg === "respond" || player.group !== "wu") {
          return false;
        }
        if (tag == "unequip_ai") {
          return (_b = (_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.dbchongjian;
        }
        return player.hasCard({ type: "equip" }, "hes");
      },
      order(item, player) {
        if (_status.event.type !== "phase") {
          return 1;
        }
        player = _status.event.player;
        if (player.hasCard((card) => {
          if (get.value(card, player) < 0) {
            return true;
          }
          let sub = get.subtype(card);
          return player.hasCard((card2) => get.subtype(card2) === sub && player.canUse(card2, player) && get.effect(player, card2, player, player) > 0, "hs") > 0;
        }, "e")) {
          return 10;
        }
        if (player.countCards("hs", "sha") || player.countCards("he", (card) => get.type(card) === "equip" && get.value(card, player) < 5) > 1) {
          return get.order({ name: "jiu" }) - 0.1;
        }
        return get.order({ name: "sha" }) - 0.1;
      },
      result: { player: 1 }
    },
    subSkill: {
      effect: {
        audio: "dbchongjian",
        charlotte: true,
        mod: {
          targetInRange(card) {
            var _a;
            if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.dbchongjian) {
              return true;
            }
          }
        },
        trigger: {
          source: "damageSource",
          player: "useCardToPlayer"
        },
        forced: true,
        logTarget(event, player) {
          return event.name == "damage" ? event.player : event.target;
        },
        filter(event, player, name) {
          var _a;
          if (!event.card || event.card.name !== "sha" || !((_a = event.card.storage) == null ? void 0 : _a.dbchongjian)) {
            return false;
          }
          return event.player.hasGainableCards(player, "e") || name == "useCardToPlayer";
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          if (trigger.name == "damage") {
            await player.gainPlayerCard({ target, position: "e", forced: true, selectButton: trigger.num });
          } else {
            target.addTempSkill("qinggang2");
            target.storage.qinggang2.add(trigger.card);
            target.markSkill("qinggang2");
          }
        }
      }
    }
  },
  dbchoujue: {
    audio: 2,
    trigger: { source: "dieAfter" },
    forced: true,
    async content(event, trigger, player) {
      await player.gainMaxHp();
      await player.draw(2);
      player.addTempSkill(`${event.name}_add`);
      player.addMark(`${event.name}_add`, 1, false);
    },
    subSkill: {
      add: {
        charlotte: true,
        onremove: true,
        mark: true,
        intro: {
          markcount: (storage, player) => storage || 0,
          content: (storage, player) => `\u672C\u56DE\u5408\u3016\u5374\u654C\u3017\u53EF\u53D1\u52A8\u6B21\u6570+${storage || 0}`
        }
      }
    }
  },
  //王凌
  xingqi: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    locked: false,
    filter(event, player) {
      return get.type(event.card, null, false) !== "delay" && !player.getStorage("xingqi").includes(event.card.name);
    },
    async content(event, trigger, player) {
      player.markAuto("xingqi", [trigger.card.name]);
      game.log(player, "\u83B7\u5F97\u4E86\u4E00\u4E2A", `#g\u3010\u5907(${get.translation(trigger.card.name)})\u3011`);
    },
    marktext: "\u5907",
    intro: {
      content: "$",
      onunmark(storage, player) {
        delete player.storage.xingqi;
      }
    },
    group: "xingqi_gain",
    subSkill: {
      gain: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        filter(event, player) {
          return player.getStorage("xingqi").length > 0;
        },
        async content(event, trigger, player) {
          var _a;
          player.removeSkill("mibei_mark");
          const result2 = await player.chooseButton({
            createDialog: ["\u661F\u542F\uFF1A\u662F\u5426\u83B7\u5F97\u4E00\u5F20\u724C\uFF1F", [player.getStorage("xingqi"), "vcard"]],
            ai(button) {
              const card2 = { name: button.link[2] };
              const player2 = get.player();
              if (!get.cardPile2((cardx) => cardx.name === card2.name)) {
                return 0;
              }
              return get.value(card2, player2) * player2.getUseValue(card2);
            }
          }).forResult();
          if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
            return;
          }
          player.logSkill("xingqi");
          const name = result2.links[0][2];
          game.log(player, "\u79FB\u53BB\u4E86\u4E00\u4E2A", `#g\u3010\u5907(${get.translation(name)})\u3011`);
          player.unmarkAuto("xingqi", [name]);
          const card = get.cardPile2((cardx) => cardx.name === name);
          if (card) {
            await player.gain({
              cards: [card],
              animate: "gain2"
            });
          }
        }
      }
    }
  },
  xinzifu: {
    audio: "zifu",
    trigger: { player: "phaseUseEnd" },
    forced: true,
    filter(event, player) {
      return player.getStorage("xingqi").length > 0 && !player.hasHistory("useCard", (evt) => evt.getParent("phaseUse") === event);
    },
    async content(event, trigger, player) {
      game.log(player, "\u79FB\u53BB\u4E86\u6240\u6709", "#g\u3010\u5907\u3011");
      player.unmarkSkill("xingqi");
      player.addTempSkill("xinzifu_limit");
      player.addMark("xinzifu_limit", 1, false);
    },
    ai: {
      neg: true,
      combo: "xingqi"
    },
    subSkill: {
      limit: {
        charlotte: true,
        onremove: true,
        markimage: "image/card/handcard.png",
        intro: {
          content(storage, player) {
            let num = -player.countMark("xinzifu_limit");
            return `\u624B\u724C\u4E0A\u9650${num}`;
          }
        },
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("xinzifu_limit");
          }
        }
      }
    }
  },
  mibei: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    dutySkill: true,
    forced: true,
    locked: false,
    filter(event, player) {
      if (!player.storage.xingqi || !player.storage.xingqi.length) {
        return false;
      }
      const map = { basic: 0, trick: 0, equip: 0 };
      for (const name of player.storage.xingqi) {
        const type = get.type(name);
        if (typeof map[type] === "number") {
          map[type]++;
        }
      }
      return Object.values(map).every((num) => num >= 2);
    },
    logAudio: () => 1,
    skillAnimation: true,
    animationColor: "water",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
      const types = ["basic", "equip", "trick"];
      const cards = [];
      for (const type of types) {
        const card = get.cardPile2((card2) => get.type(card2) === type);
        if (card) {
          cards.push(card);
        }
      }
      if (cards.length) {
        await player.gain({
          cards,
          animate: "gain2"
        });
      }
      player.addSkills("xinmouli");
    },
    ai: {
      combo: "xingqi"
    },
    group: ["mibei_fail", "mibei_silent"],
    derivation: "xinmouli",
    subSkill: {
      silent: {
        charlotte: true,
        trigger: { player: "phaseZhunbeiBegin" },
        silent: true,
        lastDo: true,
        filter(event, player) {
          return !player.getStorage("xingqi").length;
        },
        async content(event, trigger, player) {
          player.addTempSkill("mibei_mark");
        }
      },
      mark: { charlotte: true },
      fail: {
        audio: "mibei2.mp3",
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return !player.getStorage("xingqi").length && player.hasSkill("mibei_mark");
        },
        forced: true,
        async content(event, trigger, player) {
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          player.awakenSkill("mibei");
          await player.loseMaxHp();
        }
      }
    }
  },
  xinmouli: {
    audio: "mouli",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.getStorage("xingqi").length > 0;
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      const result2 = await target.chooseButton({
        createDialog: ["\u8C0B\u7ACB\uFF1A\u662F\u5426\u83B7\u5F97\u4E00\u5F20\u724C\uFF1F", [player.getStorage("xingqi"), "vcard"]],
        forced: true,
        ai(button) {
          const card2 = { name: button.link[2] };
          const currentPlayer = _status.event.player;
          return get.value(card2, currentPlayer);
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      const name = result2.links[0][2];
      game.log(player, "\u79FB\u53BB\u4E86\u4E00\u4E2A", `#g\u3010\u5907(${get.translation(name)})\u3011`);
      player.unmarkAuto("xingqi", [name]);
      const card = get.cardPile2((cardx) => cardx.name === name);
      if (card) {
        await target.gain({
          cards: [card],
          animate: "gain2"
        });
      }
    },
    ai: {
      combo: "xingqi",
      order: 1,
      result: {
        target(player, target) {
          if (target.hasSkillTag("nogain")) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  mouli: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterCard: true,
    position: "h",
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: false,
    check(card) {
      return 8 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards, target } = event;
      player.give(cards, target);
      if (!target.storage.mouli2) {
        target.storage.mouli2 = [];
      }
      if (!target.storage.mouli3) {
        target.storage.mouli3 = [];
      }
      target.storage.mouli2.add(player);
      target.storage.mouli3.push(player);
      target.addSkill("mouli_effect");
    },
    ai: {
      threaten: 1.2,
      order: 4,
      result: {
        target: 1
      }
    },
    subSkill: {
      effect: {
        trigger: { player: "useCard" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          if (event.card.name !== "sha" && event.card.name !== "shan") {
            return false;
          }
          for (const target of player.storage.mouli3) {
            if (target.isIn()) {
              return true;
            }
          }
          return false;
        },
        logTarget(event, player) {
          return player == null ? void 0 : player.storage.mouli3;
        },
        async content(event, trigger, player) {
          const delay = game.delayx();
          const targets = player.storage.mouli3;
          targets.sortBySeat();
          if (targets.length === 1) {
            const target = targets[0];
            const draw2 = target.draw(3);
            targets.length = 0;
            await delay;
            await draw2;
            return;
          }
          const draw = game.asyncDraw(targets, 3);
          await delay;
          await draw;
          targets.length = 0;
          await game.delayx();
        },
        group: ["mouli_sha", "mouli_shan", "mouli_clear"],
        mark: true,
        intro: {
          content: "\u5DF2\u56E0$\u83B7\u5F97\u201C\u8C0B\u7ACB\u201D\u6548\u679C"
        }
      },
      sha: {
        enable: "chooseToUse",
        viewAs: { name: "sha" },
        filterCard: { color: "black" },
        position: "he",
        prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u505A\u6740\u4F7F\u7528",
        check(card) {
          return 6 - get.value(card);
        },
        viewAsFilter(player) {
          return player.countCards("he", { color: "black" }) > 0;
        },
        ai: {
          respondSha: true,
          skillTagFilter(player) {
            return player.countCards("he", { color: "black" }) > 0;
          }
        }
      },
      shan: {
        enable: "chooseToUse",
        viewAs: { name: "shan" },
        filterCard: { color: "red" },
        position: "he",
        prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u505A\u95EA\u4F7F\u7528",
        check(card) {
          return 7 - get.value(card);
        },
        viewAsFilter(player) {
          return player.countCards("he", { color: "red" }) > 0;
        },
        ai: {
          respondShan: true,
          skillTagFilter(player) {
            return player.countCards("he", { color: "red" }) > 0;
          }
        }
      },
      clear: {
        trigger: { global: ["phaseBegin", "dieAfter"] },
        forced: true,
        silent: true,
        popup: false,
        lastDo: true,
        forceDie: true,
        filter(event, player) {
          if (event.name === "die" && player === event.player) {
            return true;
          }
          return player.storage.mouli2.includes(event.player);
        },
        async content(event, trigger, player) {
          if (trigger.name === "die" && player === trigger.player) {
            player.removeSkill("mouli_effect");
            delete player.storage.mouli2;
            delete player.storage.mouli3;
            return;
          }
          player.storage.mouli2.remove(trigger.player);
          while (player.storage.mouli3.includes(trigger.player)) {
            player.storage.mouli3.remove(trigger.player);
          }
          if (!player.storage.mouli2.length) {
            player.removeSkill("mouli_effect");
          }
        }
      }
    }
  },
  zifu: {
    audio: 2,
    trigger: { global: "dieAfter" },
    forced: true,
    filter(event, player) {
      return event.player.storage.mouli2 && event.player.storage.mouli2.includes(player);
    },
    async content(event, trigger, player) {
      await player.loseMaxHp(2);
    },
    ai: {
      combo: "mouli",
      neg: true
    }
  },
  //孔融
  xinlirang: {
    audio: "splirang",
    trigger: { global: "phaseDrawBegin2" },
    logTarget: "player",
    filter(event, player) {
      return !event.numFixed && event.player !== player && !player.hasMark("xinlirang");
    },
    prompt2: "\u83B7\u5F97\u4E00\u679A\u201C\u8C26\u201D\u5E76\u4EE4\u5176\u591A\u6478\u4E24\u5F20\u724C",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      trigger.num += 2;
      player.addMark("xinlirang", 1);
      player.addTempSkill("xinlirang_gain");
    },
    marktext: "\u8C26",
    intro: {
      name: "\u8C26",
      content: "mark"
    },
    group: "xinlirang_skip",
    subSkill: {
      gain: {
        audio: "splirang",
        trigger: { global: "phaseDiscardEnd" },
        filter(event, player) {
          return event.player.hasHistory("lose", (evt) => evt.type === "discard" && evt.cards2.filterInD("d").length > 0 && evt.getParent("phaseDiscard") === event);
        },
        async cost(event, trigger, player) {
          var _a;
          const cards = trigger.player.getHistory("lose", (evt) => evt.type === "discard" && evt.getParent("phaseDiscard") === trigger).flatMap((evt) => evt.cards2.filterInD("d")).toUniqued();
          const result2 = await player.chooseButton({
            createDialog: ["\u793C\u8BA9\uFF1A\u662F\u5426\u83B7\u5F97\u5176\u4E2D\u81F3\u591A\u4E24\u5F20\u724C\uFF1F", cards],
            selectButton: [1, 2],
            ai(button) {
              return get.value(button.link);
            }
          }).forResult();
          if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
            event.result = {
              bool: result2.bool,
              cards: result2.links
            };
          }
        },
        logTarget: "player",
        async content(event, trigger, player) {
          await player.gain({ cards: event.cards, animate: "gain2" });
        }
      },
      skip: {
        audio: "splirang",
        trigger: { player: "phaseBegin" },
        forced: true,
        filter(event, player) {
          return player.hasMark("xinlirang");
        },
        async content(event, trigger, player) {
          player.skip("phaseDraw");
          player.clearMark("xinlirang");
        }
      }
    }
  },
  xinmingshi: {
    audio: "spmingshi",
    trigger: { player: "damageEnd" },
    forced: true,
    logTarget: "source",
    filter(event, player) {
      return event.source && event.source.isIn() && player.hasMark("xinlirang") && event.source.hasCards("hej");
    },
    async content(event, trigger, player) {
      var _a;
      const result2 = await trigger.source.discardPlayerCard({
        target: trigger.source,
        position: "hej",
        forced: true,
        ai(card2) {
          return (get.color(card2.link) === get.event().color ? 4 : 0) - get.value(card2.link);
        }
      }).set("color", get.attitude(trigger.source, player) > 0 ? "red" : "black").forResult();
      if (!result2.bool || !((_a = result2.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const card = result2.cards[0];
      if (get.color(card, trigger.source) === "red") {
        await player.recover();
        return;
      }
      if (get.position(card, true) === "d") {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
      }
    },
    ai: {
      combo: "xinlirang",
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && target.hasMark("xinlirang")) {
            const cards = [card];
            if (card.cards && card.cards.length) {
              cards.addArray(card.cards);
            }
            if (ui.selected.cards.length) {
              cards.addArray(ui.selected.cards);
            }
            if (!player.countCards("he", (current) => !cards.includes(current))) {
              return;
            }
            if (!player.countCards("h", (current) => !cards.includes(current) && get.color(current) === "black" && get.value(current, player) < 6)) {
              return "zerotarget";
            }
            return 0.5;
          }
        }
      }
    }
  },
  spmingshi: {
    audio: 2,
    trigger: { player: "damageEnd" },
    forced: true,
    logTarget: "source",
    filter(event, player) {
      return event.source && player !== event.source && event.source.hasDiscardableCards(event.source, "he");
    },
    getIndex: (event) => event.num,
    async content(event, trigger, player) {
      const { source } = trigger;
      if (source.countDiscardableCards(source, "he")) {
        await source.chooseToDiscard("he", true);
      }
    },
    ai: {
      threaten: 0.8,
      maixie: true,
      maixie_defend: true
    }
  },
  splirang: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      const hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      for (const card of hs) {
        if (!lib.filter.cardDiscardable(card, player, "splirang")) {
          return false;
        }
      }
      return true;
    },
    filterCard: true,
    selectCard: -1,
    async content(event, trigger, player) {
      var _a, _b;
      const cards = event.cards.filterInD("d");
      if (cards.length && player.hp > 0) {
        const result2 = await player.chooseButton({
          createDialog: ["\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272", cards],
          selectButton: [1, Math.min(cards.length, player.hp)],
          ai(button) {
            return get.value(button.link);
          }
        }).forResult();
        if (result2.bool && ((_a = result2.links) == null ? void 0 : _a.length)) {
          const cards2 = result2.links;
          const result22 = await player.chooseTarget({
            prompt: `\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97${get.translation(event.cards)}`,
            filterTarget: lib.filter.notMe,
            forced: true,
            ai(target) {
              const player2 = get.player();
              let att = get.attitude(player2, target);
              if (target.hasSkillTag("nogain")) {
                att /= 10;
              }
              if (target.hasJudge("lebu")) {
                att /= 5;
              }
              return att;
            }
          }).forResult();
          if ((_b = result22.targets) == null ? void 0 : _b.length) {
            const target = result22.targets[0];
            player.line(target, "green");
            await target.gain({
              cards2,
              animate: "gain2"
            });
          }
        }
      }
      await player.draw();
    },
    ai: {
      order: 0.1,
      result: {
        player(player) {
          const hs = player.getCards("h");
          if (hs.length <= player.hp && game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0 && !current.hasJudge("lebu") && !current.hasSkillTag("nogain"))) {
            return 1;
          }
          if (get.value(hs, player) < 6) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //糜夫人
  xinguixiu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event, player) {
      return player.hp % 2 === 1 || player.isDamaged();
    },
    async content(event, trigger, player) {
      if (player.hp % 2 === 1) {
        await player.draw();
        return;
      }
      await player.recover();
    }
  },
  qingyu: {
    audio: 3,
    dutySkill: true,
    locked: true,
    group: ["qingyu_achieve", "qingyu_fail", "qingyu_defend"],
    subSkill: {
      defend: {
        audio: "qingyu1.mp3",
        trigger: { player: "damageBegin2" },
        filter(event, player) {
          return player.countCards("he", (card) => lib.filter.cardDiscardable(card, player, "qingyu_defend")) > 1;
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.cancel();
          await player.chooseToDiscard(2, "he", true);
        }
      },
      achieve: {
        audio: "qingyu3.mp3",
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        skillAnimation: true,
        animationColor: "fire",
        filter(event, player) {
          return player.isHealthy() && player.countCards("h") < game.roundNumber;
        },
        async content(event, trigger, player) {
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          player.awakenSkill("qingyu");
          player.addSkills("xuancun");
        }
      },
      fail: {
        audio: "qingyu2.mp3",
        trigger: { player: "dying" },
        forced: true,
        async content(event, trigger, player) {
          var _a;
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          player.awakenSkill("qingyu");
          await player.loseMaxHp();
          const targets = game.filterPlayer((current) => current !== player);
          if (!targets.length) {
            return;
          }
          const result2 = targets.length > 1 ? await player.chooseTarget(`\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97${get.poptip("mbyongjue")}`, true, lib.filter.notMe).set("ai", (target) => get.attitude(get.player(), target)).forResult() : {
            bool: true,
            targets
          };
          if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length)) {
            const target = result2.targets[0];
            player.line(target);
            await target.addSkills("mbyongjue");
          }
        }
      }
    },
    derivation: ["xuancun", "mbyongjue"]
  },
  xuancun: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return player !== event.player && player.countCards("h") < player.hp;
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    prompt2(event, player) {
      return `\u4EE4\u5176\u6478${get.cnNumber(Math.min(2, player.hp - player.countCards("h")))}\u5F20\u724C`;
    },
    async content(event, trigger, player) {
      await trigger.player.draw(Math.min(2, player.hp - player.countCards("h")));
    }
  },
  mbyongjue: {
    audio: "yongjue",
    trigger: {
      global: "useCard"
    },
    filter(event, player) {
      if (event.player !== _status.currentPhase || event.card.name !== "sha") {
        return false;
      }
      return event.player.getHistory("useCard").indexOf(event) === 0;
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      player.when({
        global: "useCardAfter"
      }).filter((evt) => evt === trigger).step(async (event2, trigger2, player2) => {
        const cards = trigger2.cards.filterInD("od");
        if (cards.length) {
          await player2.gain(cards, "gain2");
        }
      });
    }
  },
  //羊祜
  mingfa: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    direct: true,
    filter(event, player) {
      return player.storage.mingfa && player.hasCards("h") && player.getCards("he").includes(player.storage.mingfa) && !player.hasSkillTag("noCompareSource") && game.hasPlayer((current) => current !== player && player.canCompare(current));
    },
    async content(event, trigger, player) {
      var _a;
      event.card = player.storage.mingfa;
      delete player.storage.mingfa;
      const result2 = await player.chooseTarget({
        prompt: get.prompt("mingfa"),
        prompt2: `\u7528${get.translation(event.card)}\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9`,
        filterTarget(card2, player2, target2) {
          return player2.canCompare(target2);
        },
        ai(target2) {
          const player2 = get.player();
          const evt = get.event().getParent();
          if (evt == null) {
            return 0;
          }
          const card2 = evt.card;
          if (card2.number > 9 || !target2.hasCards("h", (cardx) => cardx.number >= card2.number + 2)) {
            return -get.attitude(player2, target2) / Math.sqrt(target2.countCards("h"));
          }
          return 0;
        }
      }).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.targets) == null ? void 0 : _a.length)) {
        player.removeGaintag("mingfa");
        return;
      }
      const target = result2.targets[0];
      player.logSkill("mingfa", target);
      const next = player.chooseToCompare(target);
      if (!next.fixedResult) {
        next.fixedResult = {};
      }
      next.fixedResult[player.playerid] = event.card;
      const result22 = await next.forResult();
      if (!result22.bool) {
        player.addTempSkill("mingfa_block");
        return;
      }
      await player.gainPlayerCard({
        target,
        position: "he",
        forced: true
      });
      if (event.card.number === 1) {
        return;
      }
      const card = get.cardPile2((card2) => card2.number === event.card.number - 1);
      if (card) {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
      }
    },
    group: ["mingfa_choose", "mingfa_add", "mingfa_mark"],
    subSkill: {
      block: {
        mod: {
          playerEnabled(card, player, target) {
            if (player !== target) {
              return false;
            }
          }
        }
      },
      choose: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        filter(event, player) {
          return player.countCards("he") > 0;
        },
        async content(event, trigger, player) {
          var _a;
          const result2 = await player.chooseCard({
            prompt: get.prompt("mingfa"),
            prompt2: "\u9009\u62E9\u5C55\u793A\u81EA\u5DF1\u7684\u4E00\u5F20\u724C",
            position: "he",
            ai(card2) {
              return Math.min(13, get.number(card2) + 2) / Math.pow(Math.min(2, get.value(card2)), 0.25);
            }
          }).forResult();
          if (!result2.bool || !((_a = result2.cards) == null ? void 0 : _a.length)) {
            return;
          }
          const card = result2.cards[0];
          player.logSkill("mingfa");
          player.removeGaintag("mingfa");
          player.addGaintag(card, "mingfa");
          player.storage.mingfa = card;
          await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u660E\u4F10\u3011`);
        }
      },
      add: {
        audio: "mingfa",
        trigger: { player: "compare", target: "compare" },
        filter(event, player) {
          if (event.player === player) {
            return !event.iwhile;
          }
          return true;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          if (player === trigger.player) {
            trigger.num1 = Math.min(13, trigger.num1 + 2);
          } else {
            trigger.num2 = Math.min(13, trigger.num2 + 2);
          }
          game.log(player, "\u7684\u62FC\u70B9\u724C\u70B9\u6570+2");
        }
      },
      mark: {
        trigger: { player: "gainEnd" },
        silent: true,
        firstDo: true,
        filter(event, player) {
          return player.storage.mingfa && event.cards.includes(player.storage.mingfa) && player.getCards("h").includes(player.storage.mingfa);
        },
        async content(event, trigger, player) {
          player.addGaintag(player.storage.mingfa, "mingfa");
        }
      }
    }
  },
  rongbei: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.rongbei.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      for (const i of [1, 2, 3, 4, 5]) {
        if (target.hasEmptySlot(i)) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const { target } = event;
      player.awakenSkill(event.name);
      for (const num of [1, 2, 3, 4, 5]) {
        if (!target.hasEmptySlot(num)) {
          continue;
        }
        const card = get.cardPile2((card2) => get.subtype(card2) === `equip${num}` && target.canUse(card2, target));
        if (card) {
          await target.chooseUseTarget({
            card,
            forced: true,
            nopopup: true
          });
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          return (target.hasSkillTag("noe") ? 2 : 1) * (5 - target.countCards("e") - target.countDisabled());
        }
      }
    }
  },
  //桥公
  yizhu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      var _a;
      await player.draw(2);
      const hs = player.getCards("he");
      if (!hs.length) {
        return;
      }
      let cards;
      if (hs.length <= 2) {
        cards = hs;
      } else {
        const result2 = await player.chooseCard({
          prompt: "\u9009\u62E9\u4E24\u5F20\u724C\u6D17\u5165\u724C\u5806",
          selectCard: 2,
          position: "he",
          forced: true
        }).forResult();
        if (!result2.bool || !((_a = result2.cards) == null ? void 0 : _a.length)) {
          return;
        }
        cards = result2.cards;
      }
      player.$throw(cards.length, 1e3);
      const loseEvent = player.lose({
        cards,
        position: ui.cardPile
      });
      loseEvent.insert_index = () => ui.cardPile.childNodes[get.rand(0, game.players.length * 2 - 2)];
      player.markAuto("yizhu", cards);
      await loseEvent;
      game.updateRoundNumber();
      await game.delayx();
    },
    intro: {
      mark(dialog, content, player) {
        if (player === game.me || player.isUnderControl()) {
          dialog.addAuto(content);
        } else {
          const names = [];
          for (const card of content) {
            names.add(card.name);
          }
          return get.translation(names);
        }
      }
    },
    group: ["yizhu_use", "yizhu_clear"],
    subSkill: {
      use: {
        audio: "yizhu",
        trigger: { global: "useCardToPlayer" },
        filter(event, player) {
          var _a, _b;
          return ((_a = player.storage.yizhu) == null ? void 0 : _a.length) && event.player !== player && event.targets.length === 1 && ((_b = event.cards) == null ? void 0 : _b.some((card) => player.storage.yizhu.includes(card)));
        },
        logTarget: "player",
        check(event, player) {
          return get.effect(event.targets[0], event.card, event.player, player) < 0;
        },
        prompt2(event, player) {
          return `\u4EE4${get.translation(event.card)}\u65E0\u6548`;
        },
        async content(event, trigger, player) {
          trigger.cancel();
          trigger.targets.length = 0;
          trigger.getParent().triggeredTargets1.length = 0;
          const list = trigger.cards.filter((card) => player.storage.yizhu.includes(card));
          player.unmarkAuto("yizhu", list);
          await game.delayx();
        }
      },
      clear: {
        forced: true,
        locked: false,
        audio: "yizhu",
        trigger: {
          global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter", "equipAfter"]
        },
        filter(event, player) {
          var _a;
          if (event.name !== "cardsDiscard") {
            if (event.position !== ui.discardPile) {
              return false;
            }
            if (!game.hasPlayer((current) => {
              var _a2, _b, _c;
              const evt = (_a2 = event.getl) == null ? void 0 : _a2.call(event, current);
              return (_c = (_b = evt == null ? void 0 : evt.cards) == null ? void 0 : _b.filterInD("od")) == null ? void 0 : _c.length;
            })) {
              return false;
            }
          } else {
            const evt = event.getParent();
            if (((_a = evt == null ? void 0 : evt.relatedEvent) == null ? void 0 : _a.name) === "useCard") {
              return false;
            }
          }
          return event.cards.filterInD("od").some((card) => {
            var _a2;
            return ((_a2 = player.storage.yizhu) != null ? _a2 : []).includes(card);
          });
        },
        async content(event, trigger, player) {
          const cards = trigger.cards.filterInD("od").slice();
          player.unmarkAuto("yizhu", cards);
        }
      }
    }
  },
  luanchou: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    selectTarget: 2,
    filterTarget: true,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const targets = event.targets;
      game.countPlayer((current) => {
        const num = current.countMark("luanchou");
        if (num) {
          current.removeMark("luanchou", num);
        }
      });
      targets.sortBySeat();
      for (const i of targets) {
        i.addMark("luanchou", 1);
      }
    },
    global: ["gonghuan", "gonghuan_clear"],
    derivation: "gonghuan",
    marktext: "\u59FB",
    intro: {
      name: "\u5171\u60A3",
      content: () => lib.translate.gonghuan_info,
      onunmark: true
    },
    ai: {
      order: 10,
      expose: 0.2,
      result: {
        target(player, target) {
          if (!ui.selected.targets.length) {
            return -Math.pow(target.hp, 3);
          }
          if (target.hp >= ui.selected.targets[0].hp) {
            return 0;
          }
          return Math.pow(ui.selected.targets[0].hp - target.hp, 3);
        }
      }
    }
  },
  gonghuan: {
    audio: 2,
    forceaudio: true,
    trigger: { global: "damageBegin4" },
    usable: 1,
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return event.player.hp < player.hp && player.hasMark("luanchou") && event.player.hasMark("luanchou") && game.hasPlayer((current) => current.hasSkill("luanchou"));
    },
    async content(event, trigger, player) {
      trigger._gonghuan_player = trigger.player;
      trigger.player = player;
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (_status.luanchou_judging) {
            return;
          }
          if (get.tag(card, "damage") && target.hasMark("luanchou")) {
            let other = game.findPlayer((current) => current !== target && current.hasMark("luanchou") && current.hp > target.hp && (!current.storage.counttrigger || !current.storage.counttrigger.gonghuan));
            if (!other) {
              return;
            }
            _status.luanchou_judging = true;
            let eff = [0, 0, 0, get.damageEffect(other, player, player, get.nature(card)) / get.attitude(player, player)];
            delete _status.luanchou_judging;
            return eff;
          }
        }
      }
    },
    subSkill: {
      clear: {
        trigger: { player: "damageEnd" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event._gonghuan_player;
        },
        async content(event, trigger, player) {
          player.removeMark("luanchou", player.countMark("luanchou"));
          trigger._gonghuan_player.removeMark("luanchou", trigger._gonghuan_player.countMark("luanchou"));
        }
      }
    }
  },
  //刘璋
  xiusheng: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.storage.yinlang && game.hasPlayer((current) => current.group === player.storage.yinlang);
    },
    async content(event, trigger, player) {
      var _a;
      if (player.storage.xiusheng && player.storage.xiusheng.length > 0) {
        player.unmarkSkill("xiusheng");
      }
      const num = game.countPlayer((current) => current.group === player.storage.yinlang);
      if (num <= 0) {
        return;
      }
      await player.draw(num);
      const he = player.getCards("he");
      if (!he.length) {
        return;
      }
      let cards = he;
      if (he.length >= num) {
        const result2 = await player.chooseCard({
          prompt: `\u9009\u62E9${get.cnNumber(num)}\u5F20\u724C\u4F5C\u4E3A\u201C\u751F\u201D`,
          selectCard: num,
          position: "he",
          forced: true,
          allowChooseAll: true
        }).forResult();
        if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.cards) == null ? void 0 : _a.length)) {
          await game.delayx();
          return;
        }
        cards = result2.cards;
      }
      player.markAuto("xiusheng", cards);
      game.log(player, "\u5C06", cards, "\u653E\u5728\u4E86\u6B66\u5C06\u724C\u4E0A");
      await player.lose({
        cards,
        position: ui.special,
        toStorage: true
      });
      await game.delayx();
    },
    intro: {
      content: "cards",
      onunmark: "throw"
    },
    ai: { combo: "yinlang" }
  },
  yinlang: {
    audio: 2,
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      return !player.hasSkill("yinlang_round") && game.hasPlayer((current) => current.group && current.group !== "unknown");
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer((current) => current.group && current.group !== "unknown").map((current) => current.group).toUniqued();
      list.sort((a, b) => lib.group.indexOf(a) - lib.group.indexOf(b));
      if (!player.hasSkill("yinlang")) {
        list.push("cancel2");
      }
      const getn = (group) => game.countPlayer((current) => {
        if (current.group !== group) {
          return false;
        }
        if (get.attitude(current, player) > 0) {
          return 1.5;
        }
        if (!current.inRange(player)) {
          return 1;
        }
        return 0.6;
      });
      const choice = list.toSorted((a, b) => getn(b) - getn(a))[0];
      const result2 = await player.chooseControl({
        prompt: "\u5F15\u72FC\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u52BF\u529B",
        controls: list,
        ai() {
          return get.event().choice;
        }
      }).set("choice", choice).forResult();
      event.result = {
        bool: result2.control !== "cancel2",
        targets: game.filterPlayer((current) => current.group === result2.control),
        cost_data: {
          group: result2.control
        }
      };
    },
    async content(event, trigger, player) {
      const group = event.cost_data.group;
      game.log(player, "\u9009\u62E9\u4E86", `#y${get.translation(`${group}2`)}`);
      player.storage.yinlang = group;
      player.markSkill("yinlang");
    },
    ai: { combo: "xiusheng" },
    intro: { content: "\u5DF2\u9009\u62E9\u4E86$\u52BF\u529B" },
    group: "yinlang_gain",
    subSkill: {
      round: {},
      gain: {
        audio: "yinlang",
        trigger: { global: "phaseUseBegin" },
        forced: true,
        locked: false,
        filter(event, player) {
          return event.player.group === player.storage.yinlang && event.player.isIn() && player.getStorage("xiusheng").length > 0;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          var _a;
          const str = get.translation(player);
          const target = trigger.player;
          const result2 = await target.chooseControl({
            choiceList: [`\u83B7\u5F97${str}\u7684\u4E00\u5F20\u201C\u751F\u201D\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u4F7F\u7528\u724C\u65F6\u53EA\u80FD\u6307\u5B9A\u5176\u4E3A\u76EE\u6807`, `\u4EE4${str}\u83B7\u5F97\u4E00\u5F20\u201C\u751F\u201D`],
            ai() {
              const { player: player2, target: target2 } = get.event();
              if (get.attitude(player2, target2) > 0) {
                return 1;
              }
              if (!player2.hasCards("hs", (card) => player2.hasValueTarget(card, null, true) && (!player2.canUse(card, target2, null, true) || get.effect(target2, card, player2, player2) < 0))) {
                return 0;
              }
              return 1;
            }
          }).set("target", target).forResult();
          if (typeof (result2 == null ? void 0 : result2.index) !== "number") {
            return;
          }
          const gainner = result2.index === 0 ? target : player;
          if (player.getStorage("xiusheng").length) {
            const result22 = await gainner.chooseButton({
              createDialog: ["\u9009\u62E9\u83B7\u5F97\u4E00\u5F20\u201C\u751F\u201D", player.storage.xiusheng],
              forced: true
            }).forResult();
            if ((_a = result22 == null ? void 0 : result22.links) == null ? void 0 : _a.length) {
              player.unmarkAuto("xiusheng", result22.links);
              await gainner.gain(result22.links, "gain2");
            }
          }
          if (result2.index === 0) {
            target.markAuto("yinlang_block", [player]);
            target.addTempSkill("yinlang_block", "phaseUseAfter");
          }
        }
      },
      block: {
        mod: {
          playerEnabled(card, player, target) {
            const info = get.info(card);
            if (info && info.singleCard && ui.selected.cards.length) {
              return;
            }
            if (!player.getStorage("yinlang_block").includes(target)) {
              return false;
            }
          }
        },
        onremove: true
      }
    }
  },
  huaibi: {
    audio: 2,
    zhuSkill: true,
    mod: {
      maxHandcard(player, num) {
        if (player.storage.yinlang && player.hasZhuSkill("huaibi")) {
          return num + game.countPlayer((current) => current.group === player.storage.yinlang);
        }
      }
    },
    ai: { combo: "yinlang" }
  },
  //张温
  gebo: {
    audio: 2,
    trigger: { global: "recoverAfter" },
    forced: true,
    async content(event, trigger, player) {
      await game.cardsGotoSpecial(get.cards(), "toRenku");
    },
    ai: {
      combo: "spsongshu"
    }
  },
  spsongshu: {
    audio: 2,
    trigger: { global: "phaseDrawBegin1" },
    logTarget: "player",
    filter(event, player) {
      return event.player.hp > player.hp && player.hp > 0 && !event.numFixed && _status.renku.length > 0;
    },
    check(event, player) {
      const num = Math.min(5, player.hp, _status.renku.length);
      if (num <= event.num) {
        return get.attitude(player, event.player) < 0;
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a;
      trigger.changeToZero();
      const num = Math.min(5, player.hp, _status.renku.length);
      const target = trigger.player;
      const result2 = await target.chooseButton({
        createDialog: [`\u9009\u62E9\u83B7\u5F97${get.cnNumber(num)}\u5F20\u724C`, _status.renku],
        selectButton: num,
        forced: true
      }).forResult();
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      const cards = result2.links;
      const gainEvent = target.gain({
        cards,
        animate: "gain2",
        areaNames: ["fromRenku"]
      });
      target.addTempSkill("spsongshu_block");
      await gainEvent;
    },
    init(player) {
      player.storage.renku = true;
    },
    subSkill: {
      block: {
        mod: {
          playerEnabled(card, player, target) {
            if (player !== target) {
              return false;
            }
          }
        },
        mark: true,
        intro: { content: "\u4E0D\u80FD\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C" }
      }
    },
    ai: {
      combo: "gebo"
    }
  },
  //张机
  jishi: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    forced: true,
    filter(event, player) {
      return event.cards.filterInD().length > 0 && !player.getHistory("sourceDamage", (evt) => evt.card === event.card).length;
    },
    async content(event, trigger, player) {
      const cards = trigger.cards.filterInD();
      game.log(player, "\u5C06", cards, "\u7F6E\u4E8E\u4E86\u4EC1\u5E93");
      await game.cardsGotoSpecial(cards, "toRenku");
    },
    init(player) {
      player.storage.renku = true;
    },
    group: "jishi_draw",
    subSkill: {
      draw: {
        audio: "jishi",
        trigger: {
          global: ["gainAfter", "cardsDiscardAfter"]
        },
        forced: true,
        filter(event, player) {
          return event.fromRenku === true && !event.outRange;
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    },
    ai: {
      combo: "binglun"
    }
  },
  xinliaoyi: {
    audio: "liaoyi",
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      if (player === event.player) {
        return false;
      }
      if (_status.renku.length) {
        return true;
      }
      return event.player.countCards("h") > event.player.getHp();
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      const num = Math.max(0, target.countCards("h") - target.getHp());
      const choiceList = ["\u4EE4\u5176\u4ECE\u4EC1\u5E93\u4E2D\u83B7\u5F97\u4E00\u5F20\u724C", `\u4EE4\u5176\u5C06${get.cnNumber(num)}\u5F20\u624B\u724C\u7F6E\u5165\u4EC1\u5E93`];
      const choices = [];
      if (_status.renku.length) {
        choices.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      if (target.countCards("h") > target.getHp()) {
        choices.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      if (!choices.length) {
        return;
      }
      const result2 = await player.chooseControl(choices, "cancel2").set("prompt", get.prompt("xinliaoyi", target)).set("choiceList", choiceList).set("ai", () => {
        const { player: player2, target: target2, controls } = get.event();
        const att = get.attitude(player2, target2);
        if (att > 0) {
          if (controls.includes("\u9009\u9879\u4E00")) {
            return "\u9009\u9879\u4E00";
          }
          return "cancel2";
        }
        if (controls.includes("\u9009\u9879\u4E8C")) {
          return "\u9009\u9879\u4E8C";
        }
        return "cancel2";
      }).set("target", target).forResult();
      event.result = {
        bool: result2.control !== "cancel2",
        cost_data: result2.control
      };
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const control = event.cost_data;
      if (control === "\u9009\u9879\u4E00") {
        if (!_status.renku.length) {
          return;
        }
        const result2 = await target.chooseButton(true, ["\u9009\u62E9\u83B7\u5F97\u4E00\u5F20\u724C", _status.renku]).set("ai", (button) => get.value(button.link, get.player())).set("direct", true).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          await target.gain(result2.links, "gain2", "fromRenku");
        }
      } else {
        const hs = target.getCards("h");
        const num = Math.max(0, target.countCards("h") - target.getHp());
        if (!hs.length) {
          return;
        }
        const result2 = hs.length <= num ? { bool: true, cards: hs } : await target.chooseCard("h", true, `\u5C06${get.cnNumber(num)}\u5F20\u624B\u724C\u7F6E\u4E8E\u4EC1\u5E93\u4E2D`, num).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          target.$throw(result2.cards, 1e3);
          game.log(target, "\u5C06", result2.cards, "\u7F6E\u5165\u4E86\u4EC1\u5E93");
          await target.lose(result2.cards, ui.special, "toRenku");
          await game.delayx();
        }
      }
    },
    init(player) {
      player.storage.renku = true;
    },
    ai: { threaten: 3.4 }
  },
  liaoyi: {
    audio: 2,
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      if (player === event.player) {
        return false;
      }
      const num = event.player.getHp() - event.player.countCards("h");
      if (num < 0) {
        return true;
      }
      return num > 0 && _status.renku.length >= Math.min(4, num);
    },
    logTarget: "player",
    prompt2(event, player) {
      const target = event.player;
      const num = target.getHp() - target.countCards("h");
      if (num < 0) {
        return `\u4EE4${get.translation(target)}\u5C06${get.cnNumber(Math.min(4, -num))}\u5F20\u724C\u7F6E\u5165\u4EC1\u5E93`;
      }
      return `\u4EE4${get.translation(target)}\u4ECE\u4EC1\u5E93\u4E2D\u83B7\u5F97${get.cnNumber(Math.min(4, num))}\u5F20\u724C`;
    },
    check(event, player) {
      const target = event.player;
      const num = target.getHp() - target.countCards("h");
      const att = get.attitude(player, target);
      if (num < 0) {
        if (target.countCards("e", (card) => get.value(card, target) <= 0) >= -num / 2) {
          return att > 0;
        }
        return att <= 0;
      }
      return att > 0;
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      let num = target.getHp() - target.countCards("h");
      if (num < 0) {
        num = Math.min(4, -num);
        const hs = target.getCards("he");
        if (!hs.length) {
          return;
        }
        const result2 = hs.length <= num ? { bool: true, cards: hs } : await target.chooseCard("he", true, `\u5C06${get.cnNumber(num)}\u5F20\u724C\u7F6E\u4E8E\u4EC1\u5E93\u4E2D`, num).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          target.$throw(result2.cards, 1e3);
          game.log(target, "\u5C06", result2.cards, "\u7F6E\u5165\u4E86\u4EC1\u5E93");
          await target.lose(result2.cards, ui.special, "toRenku");
          await game.delayx();
        }
      } else {
        num = Math.min(4, num);
        if (!_status.renku.length) {
          return;
        }
        const result2 = await target.chooseButton([`\u9009\u62E9\u83B7\u5F97${get.cnNumber(num)}\u5F20\u724C`, _status.renku], num, true).set("ai", (button) => get.value(button.link, get.player())).set("direct", true).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          await target.gain(result2.links, "gain2", "fromRenku");
        }
      }
    }
  },
  binglun: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return _status.renku.length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u75C5\u8BBA", _status.renku);
      },
      backup(links, player) {
        const obj = lib.skill.binglun_backup;
        obj.card = links[0];
        return obj;
      },
      prompt: () => "\u8BF7\u9009\u62E9\u3010\u75C5\u8BBA\u3011\u7684\u76EE\u6807"
    },
    subSkill: {
      backup: {
        audio: "binglun",
        filterCard: () => false,
        selectCard: -1,
        filterTarget: true,
        delay: false,
        async content(event, trigger, player) {
          const card = lib.skill.binglun_backup.card;
          const { target } = event;
          game.log(card, "\u4ECE\u4EC1\u5E93\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
          player.$throw(card, 1e3);
          await game.delayx();
          const discard = game.cardsDiscard(card);
          discard.fromRenku = true;
          await discard;
          const control = await target.chooseControl().set("choiceList", ["\u6478\u4E00\u5F20\u724C", "\u4E8E\u81EA\u5DF1\u7684\u4E0B\u56DE\u5408\u7ED3\u675F\u540E\u56DE\u590D1\u70B9\u4F53\u529B"]).set("ai", () => _status.event.player.isHealthy() ? 0 : 1).forResult();
          if (control.index === 0) {
            await target.draw();
          } else {
            target.addSkill("binglun_recover");
            target.addMark("binglun_recover", 1, false);
          }
        },
        ai: {
          result: {
            target(player, target) {
              if (target.isDamaged()) {
                return 1.5;
              }
              return 1;
            }
          }
        }
      },
      recover: {
        trigger: { player: "phaseEnd" },
        forced: true,
        popup: false,
        onremove: true,
        charlotte: true,
        async content(event, trigger, player) {
          if (player.isDamaged()) {
            player.logSkill("binglun_recover");
            player.recover({ num: player.countMark("binglun_recover") });
          }
          player.removeSkill("binglun_recover");
        },
        intro: {
          content: "\u4E0B\u56DE\u5408\u7ED3\u675F\u65F6\u56DE\u590D#\u70B9\u4F53\u529B"
        },
        ai: { threaten: 1.7 }
      }
    },
    ai: {
      combo: "jishi",
      order: 2,
      result: {
        player: 1
      }
    }
  },
  mjweipo: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (player.hasSkill("mjweipo_used")) {
        return false;
      }
      return game.hasPlayer((current) => !current.hasSkill("mjweipo_effect"));
    },
    filterTarget(card, player, target) {
      return !target.hasSkill("mjweipo_effect");
    },
    async content(event, trigger, player) {
      var _a;
      player.addTempSkill("mjweipo_used");
      const list = ["binglinchengxiax"];
      list.addArray(get.zhinangs());
      const result2 = await player.chooseButton({
        createDialog: ["\u5371\u8FEB\uFF1A\u9009\u62E9\u4E00\u4E2A\u667A\u56CA", [list, "vcard"]],
        forced: true,
        ai(button) {
          var _a2, _b;
          return (_b = (_a2 = get.event().getParent()) == null ? void 0 : _a2.target.getUseValue({ name: button.link[2] })) != null ? _b : 0;
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      const name = result2.links[0][2];
      const { target } = event;
      game.log(player, "\u9009\u62E9\u4E86", `#y${get.translation(name)}`);
      target.storage.mjweipo_effect = name;
      target.storage.mjweipo_source = player;
      target.addSkill("mjweipo_effect");
      await game.delayx();
    },
    subSkill: {
      used: {
        charlotte: true
      }
    },
    ai: {
      order: 7.1,
      result: {
        target(player, target) {
          if (target === player) {
            return player.hasCards("hs", "sha") ? 10 : 0.01;
          }
          return (target.countCards("hs", "sha") + 0.5) * Math.sqrt(Math.max(1, target.hp));
        }
      }
    }
  },
  mjweipo_effect: {
    audio: "mjweipo",
    enable: "phaseUse",
    sourceSkill: "mjweipo",
    filter(event, player) {
      return player.hasCards("h", "sha");
    },
    prompt() {
      return `\u5F03\u7F6E\u4E00\u5F20\u3010\u6740\u3011\u5E76\u83B7\u5F97\u4E00\u5F20${get.translation(_status.event.player.storage.mjweipo_effect)}`;
    },
    filterCard: { name: "sha" },
    check(card) {
      return 6 - get.value(card);
    },
    position: "h",
    popname: true,
    async content(event, trigger, player) {
      const name = player.storage.mjweipo_effect;
      let card = null;
      if (name === "binglinchengxiax") {
        if (!_status.binglinchengxiax) {
          _status.binglinchengxiax = [
            ["spade", 7],
            ["club", 7],
            ["club", 13]
          ];
          game.broadcastAll(() => {
            lib.inpile.add("binglinchengxiax");
          });
        }
        if (_status.binglinchengxiax.length) {
          let info = _status.binglinchengxiax.randomRemove();
          card = game.createCard2("binglinchengxiax", info[0], info[1]);
        }
      }
      if (!card) {
        card = get.cardPile2(name);
      }
      if (card) {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
      }
      player.removeSkill("mjweipo_effect");
    },
    ai: {
      order: 7,
      result: { player: 1 }
    },
    mark: true,
    marktext: "\u8FEB",
    intro: { content: "\u53EF\u5F03\u7F6E\u4E00\u5F20\u3010\u6740\u3011\u5E76\u83B7\u5F97\u3010$\u3011" },
    group: "mjweipo_remove"
  },
  mjweipo_remove: {
    trigger: { global: ["phaseBegin", "die"] },
    forced: true,
    firstDo: true,
    popup: false,
    sourceSkill: "mjweipo",
    filter(event, player) {
      return event.player === player.storage.mjweipo_source;
    },
    async content(event, trigger, player) {
      player.removeSkill("mjweipo_effect");
    }
  },
  mjchenshi: {
    audio: 2,
    global: ["mjchenshi_player", "mjchenshi_target"],
    ai: { combo: "mjweipo" }
  },
  mjchenshi_player: {
    trigger: { player: "useCardToPlayered" },
    sourceSkill: "mjchenshi",
    filter(event, player) {
      if (!event.card || event.card.name !== "binglinchengxiax" || !event.isFirstTarget) {
        return false;
      }
      return player.countCards("he") > 0 && game.hasPlayer((current) => current !== player && current.hasSkill("mjchenshi"));
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer((current) => current !== player && current.hasSkill("mjchenshi"));
      event.result = await player.chooseCardTarget({
        prompt: `\u662F\u5426\u4EA4\u7ED9${get.translation(list)}\u4E00\u5F20\u724C\uFF0C\u5C06\u724C\u5806\u9876\u4E09\u5F20\u724C\u4E2D\u4E0D\u4E3A\u3010\u6740\u3011\u7684\u724C\u7F6E\u4E8E\u5F03\u724C\u5806\uFF1F`,
        filterCard: true,
        position: "he",
        filterTarget(card, player2, target) {
          return _status.event.list.includes(target);
        },
        list,
        selectTarget: list.length > 1 ? 1 : -1,
        goon: (() => {
          for (const i of list) {
            if (get.attitude(player, i) > 0) {
              return 1;
            }
            return -1;
          }
        })(),
        ai1(card) {
          if (_status.event.goon > 0) {
            return 7 - get.value(card);
          }
          return 0.01 - get.value(card);
        },
        ai2(target) {
          let card = ui.selected.cards[0];
          return get.value(card, target) * get.attitude(_status.event.player, target);
        }
      }).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const {
        cards,
        targets: [target]
      } = event;
      target.logSkill("mjchenshi");
      player.line(target, "green");
      trigger.getParent().mjchenshi_ai = true;
      await player.give(cards, target);
      const top = get.cards(3, true).filter((card) => get.name(card) !== "sha");
      if (top.length) {
        game.log(top, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
        player.$throw(top, 1e3);
        await game.cardsDiscard(top);
        await game.delayx();
      }
    }
  },
  mjchenshi_target: {
    trigger: { target: "useCardToTargeted" },
    sourceSkill: "mjchenshi",
    filter(event, player) {
      if (!event.card || event.card.name !== "binglinchengxiax") {
        return false;
      }
      return player.countCards("he") > 0 && game.hasPlayer((current) => current !== player && current.hasSkill("mjchenshi"));
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer((current) => current !== player && current.hasSkill("mjchenshi"));
      event.result = await player.chooseCardTarget({
        prompt: `\u662F\u5426\u4EA4\u7ED9${get.translation(list)}\u4E00\u5F20\u724C\uFF0C\u5C06\u724C\u5806\u9876\u4E09\u5F20\u724C\u4E2D\u7684\u3010\u6740\u3011\u7F6E\u4E8E\u5F03\u724C\u5806\uFF1F`,
        filterCard: true,
        position: "he",
        filterTarget(card, player2, target) {
          return _status.event.list.includes(target);
        },
        list,
        selectTarget: list.length > 1 ? 1 : -1,
        goon: (() => {
          if (trigger.getParent().chenshi_ai) {
            return 1;
          }
          for (const i of list) {
            if (get.attitude(player, i) > 0) {
              return 1;
            }
            return -1;
          }
        })(),
        ai1(card) {
          if (_status.event.goon > 0) {
            return 7 - get.value(card);
          }
          return 3 - get.value(card);
        },
        ai2(target) {
          let card = ui.selected.cards[0];
          return Math.max(0.1, get.value(card, target) * get.attitude(_status.event.player, target));
        }
      }).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const {
        cards,
        targets: [target]
      } = event;
      target.logSkill("mjchenshi");
      player.line(target, "green");
      await player.give(cards, target);
      const top = get.cards(3, true).filter((card) => get.name(card) === "sha");
      if (top.length) {
        game.log(top, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
        player.$throw(top, 1e3);
        await game.cardsDiscard(top);
        await game.delayx();
      }
    }
  },
  mjmouzhi: {
    audio: 2,
    trigger: { player: "damageBegin2" },
    forced: true,
    filter(event, player) {
      if (!event.card || get.suit(event.card) === "none") {
        return false;
      }
      let all = player.getAllHistory("damage");
      if (!all.length) {
        return false;
      }
      return all[all.length - 1].card && get.suit(all[all.length - 1].card) === get.suit(event.card);
    },
    async content(event, trigger, player) {
      trigger.cancel();
    },
    group: "mjmouzhi_mark",
    intro: { content: "\u4E0A\u6B21\u53D7\u5230\u4F24\u5BB3\u7684\u82B1\u8272\uFF1A$" },
    ai: {
      effect: {
        target: (card, player, target) => {
          if (typeof card === "object" && get.tag(card, "damage")) {
            let suit = get.suit(card);
            if (suit === "none") {
              return;
            }
            let all = target.getAllHistory("damage");
            if (!all.length || !all[all.length - 1].card) {
              return;
            }
            if (get.suit(all[all.length - 1].card) === suit) {
              return "zeroplayertarget";
            }
          }
        }
      }
    },
    subSkill: {
      mark: {
        trigger: { player: "damage" },
        silent: true,
        firstDo: true,
        async content(event, trigger, player) {
          if (!trigger.card || get.suit(trigger.card) === "none") {
            player.unmarkSkill("mjmouzhi");
          } else {
            player.markSkill("mjmouzhi");
            game.broadcastAll(
              (player2, suit) => {
                if (player2.marks.mjmouzhi) {
                  player2.marks.mjmouzhi.firstChild.innerHTML = get.translation(suit);
                }
                player2.storage.mjmouzhi = suit;
              },
              player,
              get.suit(trigger.card)
            );
          }
        }
      }
    }
  },
  mjshengxi: {
    audio: "shengxi",
    audioname: ["feiyi"],
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    filter(event, player) {
      return player.hasHistory("useCard") && !player.hasHistory("sourceDamage");
    },
    async content(event, trigger, player) {
      const list = get.zhinangs();
      const { bool, links } = await player.chooseButton({
        createDialog: [`###${get.prompt("mjshengxi")}###\u83B7\u5F97\u4E00\u5F20\u667A\u56CA\u6216\u6478\u4E00\u5F20\u724C`, [list, "vcard"], [["\u6478\u4E00\u5F20\u724C", "\u53D6\u6D88"], "tdnodes"]],
        forced: true,
        ai(card2) {
          if (card2.link[2]) {
            if (!get.cardPile2((cardx) => cardx.name === card2.link[2])) {
              return 0;
            }
            return (Math.random() + 1.5) * get.value({ name: card2.link[2] }, _status.event.player);
          }
          if (card2.link === "\u6478\u4E00\u5F20\u724C") {
            return 1;
          }
          return 0;
        }
      }).forResult();
      if (!bool || !(links == null ? void 0 : links.length) || links[0] === "\u53D6\u6D88") {
        return;
      }
      player.logSkill("mjshengxi");
      if (links[0] === "\u6478\u4E00\u5F20\u724C") {
        await player.draw();
        return;
      }
      const card = get.cardPile2((card2) => card2.name === links[0][2]);
      if (card) {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
      }
    },
    group: "mjshengxi_zhunbei",
    subfrequent: ["zhunbei"],
    subSkill: {
      zhunbei: {
        audio: "shengxi",
        audioname: ["feiyi"],
        trigger: { player: "phaseZhunbeiBegin" },
        frequent: true,
        prompt2: "\u4ECE\u6E38\u620F\u5916\u6216\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u8C03\u5242\u76D0\u6885\u3011",
        async content(event, trigger, player) {
          if (!_status.tiaojiyanmei_suits || _status.tiaojiyanmei_suits.length > 0) {
            if (!lib.inpile.includes("tiaojiyanmei")) {
              lib.inpile.add("tiaojiyanmei");
            }
            if (!_status.tiaojiyanmei_suits) {
              _status.tiaojiyanmei_suits = lib.suit.slice(0);
            }
            await player.gain(game.createCard2("tiaojiyanmei", _status.tiaojiyanmei_suits.randomRemove(), 6), "gain2");
            return;
          }
          const card = get.cardPile2((card2) => card2.name === "tiaojiyanmei");
          if (card) {
            await player.gain({
              cards: [card],
              animate: "gain2"
            });
          }
        }
      }
    }
  },
  mjkuanji: {
    audio: "fyjianyu",
    usable: 1,
    trigger: {
      player: "loseAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a;
      if (event.type !== "discard") {
        return false;
      }
      const evt = event.getl(player);
      return ((_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.filterInD("d").length) > 0 && game.hasPlayer((current) => player !== current);
    },
    async cost(event, trigger, player) {
      const cards = trigger.getl(player).cards2;
      const { links } = await player.chooseButton(["\u5BBD\u6D4E\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1F", cards.filterInD("d")]).set("ai", (button) => {
        const player2 = get.player();
        if (game.hasPlayer((current) => current !== player2 && get.attitude(player2, current) > 0)) {
          return Math.abs(get.value(button.link, "raw")) + 1;
        }
        return -get.value(button.link, "raw");
      }).forResult();
      if (!(links == null ? void 0 : links.length)) {
        return;
      }
      const card = links[0];
      event.card = card;
      const { bool, targets } = await player.chooseTarget(`\u5C06${get.translation(card)}\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u6478\u4E00\u5F20\u724C`, lib.filter.notMe, true).set("ai", (target) => {
        const evt = _status.event.getParent();
        return get.attitude(evt.player, target) * get.value(evt.card, target) * (target.hasSkillTag("nogain") ? 0.1 : 1);
      }).forResult();
      event.result = {
        bool,
        targets,
        cost_data: card
      };
    },
    async content(event, trigger, player) {
      await event.targets[0].gain(event.cost_data, "gain2");
      await player.draw();
    }
  },
  mjdingyi: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    logTarget() {
      return game.players;
    },
    async content(event, trigger, player) {
      const list = [];
      for (const i of [0, 1, 2, 3]) {
        list.push(lib.skill[`mjdingyi_${i}`].title);
      }
      const { index } = await player.chooseControl({
        prompt: "\u5B9A\u4EEA\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u5168\u5C40\u6548\u679C",
        choiceList: list,
        ai() {
          const list1 = player.getEnemies().length;
          const list2 = game.players.length - list1;
          if (list2 - list1 > 1) {
            return 0;
          }
          if (game.players.length < 6) {
            return 2;
          }
          return 3;
        }
      }).forResult();
      if (typeof index !== "number") {
        return;
      }
      const skill = `mjdingyi_${index}`;
      game.log(player, "\u9009\u62E9\u4E86", `#g${lib.skill[skill].title}`);
      for (const target of game.players) {
        target.addSkill(skill);
      }
      await game.delayx();
    },
    subSkill: {
      0: {
        title: "\u6478\u724C\u9636\u6BB5\u7684\u989D\u5B9A\u6478\u724C\u6570+1",
        charlotte: true,
        mark: true,
        marktext: "\u4EEA",
        trigger: { player: "phaseDrawBegin" },
        forced: true,
        filter(event, player) {
          return !event.numFixed;
        },
        async content(event, trigger, player) {
          trigger.num += (player.storage.mjdingyi_plus || 0) + 1;
        },
        intro: {
          content(storage, player) {
            return `\u6478\u724C\u9636\u6BB5\u7684\u989D\u5B9A\u6478\u724C\u6570+${1 * ((player.storage.mjdingyi_plus || 0) + 1)}`;
          }
        }
      },
      1: {
        title: "\u624B\u724C\u4E0A\u9650+2",
        charlotte: true,
        mark: true,
        marktext: "\u4EEA",
        mod: {
          maxHandcard(player, num) {
            return num + 2 * ((player.storage.mjdingyi_plus || 0) + 1);
          }
        },
        intro: {
          content(storage, player) {
            return `\u624B\u724C\u4E0A\u9650+${2 * ((player.storage.mjdingyi_plus || 0) + 1)}`;
          }
        }
      },
      2: {
        title: "\u653B\u51FB\u8303\u56F4+1",
        charlotte: true,
        mark: true,
        marktext: "\u4EEA",
        mod: {
          attackRange(player, num) {
            return num + ((player.storage.mjdingyi_plus || 0) + 1);
          }
        },
        intro: {
          content(storage, player) {
            return `\u653B\u51FB\u8303\u56F4+${(player.storage.mjdingyi_plus || 0) + 1}`;
          }
        }
      },
      3: {
        title: "\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u540E\u56DE\u590D1\u70B9\u4F53\u529B",
        charlotte: true,
        mark: true,
        marktext: "\u4EEA",
        trigger: { player: "dyingAfter" },
        forced: true,
        filter(event, player) {
          return player.isDamaged();
        },
        async content(event, trigger, player) {
          await player.recover((player.storage.mjdingyi_plus || 0) + 1);
        },
        intro: {
          content(storage, player) {
            return `\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u540E\u56DE\u590D${(player.storage.mjdingyi_plus || 0) + 1}\u70B9\u4F53\u529B`;
          }
        }
      }
    }
  },
  mjzuici: {
    audio: "zuici",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      if (!event.source || !event.source.isIn()) {
        return false;
      }
      for (const i of [0, 1, 2, 3]) {
        if (event.source.hasSkill(`mjdingyi_${i}`)) {
          return true;
        }
      }
      return false;
    },
    logTarget: "source",
    check: () => false,
    async content(event, trigger, player) {
      const target = trigger.source;
      for (const i of [0, 1, 2, 3]) {
        if (target.hasSkill(`mjdingyi_${i}`)) {
          target.removeSkill(`mjdingyi_${i}`);
        }
      }
      const list = get.zhinangs();
      if (!list.length) {
        return;
      }
      const result2 = await player.chooseButton({
        createDialog: [`\u9009\u62E9\u8981\u4EE4${get.translation(target)}\u83B7\u5F97\u7684\u667A\u56CA`, [list, "vcard"]],
        forced: true
      }).forResult();
      if (result2.bool) {
        const card = get.cardPile2((card2) => card2.name === result2.links[0][2]);
        if (card) {
          await target.gain({
            cards: [card],
            animate: "gain2"
          });
        }
      }
    },
    ai: {
      combo: "mjdingyi"
    }
  },
  mjfubi: {
    audio: "fubi",
    enable: "phaseUse",
    filter(event, player) {
      if (player.hasSkill("mjfubi_round")) {
        return false;
      }
      return game.hasPlayer((current) => {
        for (const i of [0, 1, 2, 3]) {
          if (current.hasSkill(`mjdingyi_${i}`)) {
            return true;
          }
        }
        return false;
      });
    },
    filterCard: true,
    selectCard: [0, 1],
    filterTarget(card, player, target) {
      if (ui.selected.cards.length) {
        for (const i of [0, 1, 2, 3]) {
          if (target.hasSkill(`mjdingyi_${i}`)) {
            return true;
          }
        }
      }
      const num = 0;
      for (const i of [0, 1, 2, 3]) {
        if (target.hasSkill(`mjdingyi_${i}`)) {
          return true;
        }
      }
      return num > 1 && num < 4;
    },
    check: () => false,
    position: "he",
    async content(event, trigger, player) {
      const cards = event.cards;
      const target = event.target;
      player.addTempSkill("mjfubi_round", "roundStart");
      if (cards.length) {
        player.addSkill("mjfubi_clear");
        player.markAuto("mjfubi_clear", [target]);
        target.addMark("mjdingyi_plus", 1, false);
        game.log(target, "\u7684", "#g\u3010\u5B9A\u4EEA\u3011", "\u6548\u679C\u589E\u52A0\u4E00\u500D");
        return;
      }
      const list = [];
      const nums = [];
      for (const i of [0, 1, 2, 3]) {
        if (!target.hasSkill(`mjdingyi_${i}`)) {
          list.push(lib.skill[`mjdingyi_${i}`].title);
          nums.push(i);
        }
      }
      if (!list.length) {
        return;
      }
      const result2 = await player.chooseControl({
        prompt: `\u8F85\u5F3C\uFF1A\u8BF7\u9009\u62E9\u4E3A${get.translation(target)}\u66F4\u6362\u7684\u3016\u5B9A\u4EEA\u3017\u6548\u679C`,
        choiceList: list,
        ai() {
          var _a;
          const currentPlayer = _status.event.player;
          const currentTarget = (_a = _status.event.getParent()) == null ? void 0 : _a.target;
          if (get.attitude(currentPlayer, currentTarget) > 0 && !(currentTarget == null ? void 0 : currentTarget.hasSkill("mjdingyi_0"))) {
            return 0;
          }
          return nums.length - 1;
        }
      }).forResult();
      for (const i of [0, 1, 2, 3]) {
        if (target.hasSkill(`mjdingyi_${i}`)) {
          target.removeSkill(`mjdingyi_${i}`);
        }
      }
      const skill = `mjdingyi_${nums[result2.index]}`;
      target.addSkill(skill);
      game.log(target, "\u7684\u6548\u679C\u88AB\u6539\u4E3A", `#g${lib.skill[skill].title}`);
    },
    ai: {
      order: 10,
      expose: 0,
      result: {
        target(player, target) {
          if (target.hasSkill("mjdingyi_0")) {
            return -1;
          }
          return 2;
        }
      },
      combo: "mjdingyi"
    },
    subSkill: {
      round: {},
      clear: {
        trigger: { player: ["phaseBegin", "dieBegin"] },
        forced: true,
        popup: false,
        charlotte: true,
        async content(event, trigger, player) {
          for (const target of player.storage.mjfubi_clear || []) {
            if (target.hasMark("mjdingyi_plus")) {
              target.removeMark("mjdingyi_plus", 1, false);
            }
          }
          delete player.storage.mjfubi_clear;
          player.removeSkill("mjfubi_clear");
        }
      }
    }
  },
  boming: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    filterCard: true,
    position: "he",
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const cards = event.cards;
      const target = event.target;
      await player.give(cards, target);
    },
    check(card) {
      return 5 - get.value(card);
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          let card = ui.selected.cards[0];
          if (player.hasSkill("ejian") && !player.getStorage("ejian").includes(target)) {
            let dam = get.damageEffect(target, player, target);
            if (dam > 0) {
              return dam;
            }
            let type = get.type(card, null, target);
            let ts = target.getCards("he", (card2) => get.type(card2) === type);
            if (ts.length) {
              let val = get.value(ts, target);
              if (val > get.value(card)) {
                return -Math.max(1, val);
              }
              return 0;
            }
          }
          return get.value(card, target) / 1.5;
        }
      }
    },
    group: "boming_draw",
    subSkill: {
      draw: {
        audio: "boming",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        locked: false,
        filter(event, player) {
          return player.getHistory("lose", (evt) => evt.getParent(2).name === "boming").length > 1;
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  ejian: {
    audio: 2,
    trigger: { global: "gainAfter" },
    forced: true,
    filter(event, player) {
      const evt = event.getParent();
      const target = event.player;
      if (evt.name !== "boming" || evt.player !== player || player.getStorage("ejian").includes(target) || !target.isIn()) {
        return false;
      }
      const he = target.getCards("he");
      const card = event.cards[0];
      if (!he.includes(card)) {
        return false;
      }
      const type = get.type2(card);
      for (const current of he) {
        if (current !== card && get.type2(current) === type) {
          return true;
        }
      }
      return false;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const cardType = get.type2(trigger.cards[0]);
      const target = trigger.player;
      player.markAuto("ejian", [target]);
      const result2 = await target.chooseControl({
        choiceList: ["\u53D7\u52301\u70B9\u4F24\u5BB3", `\u5C55\u793A\u624B\u724C\u5E76\u5F03\u7F6E\u6240\u6709${get.translation(cardType)}\u724C`],
        ai(evt, current) {
          if (get.damageEffect(current, evt.getParent().player, current) >= 0) {
            return 0;
          }
          const type = evt.cardType;
          const cards = current.getCards("he", (card) => get.type2(card) === type);
          if (cards.length === 1) {
            return 1;
          }
          if (cards.length >= 2) {
            for (const card of cards) {
              if (get.tag(card, "save")) {
                return 0;
              }
            }
          }
          if (current.hp === 1) {
            return 1;
          }
          for (const card of cards) {
            if (get.value(card) >= 8) {
              return 0;
            }
          }
          if (cards.length > 2 && current.hp > 2) {
            return 0;
          }
          if (cards.length > 3) {
            return 0;
          }
          return 1;
        }
      }).set("cardType", cardType).forResult();
      if (result2.index !== 1) {
        await target.damage();
        return;
      }
      if (target.hasCards("h")) {
        await target.showHandcards();
      }
      await target.discard({
        cards: target.getCards("he", (card) => get.type2(card) === cardType)
      });
    },
    ai: { combo: "boming", halfneg: true },
    onremove: true,
    intro: { content: "\u5DF2\u5BF9$\u53D1\u52A8\u8FC7\u6B64\u6280\u80FD" }
  },
  yuanqing: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    forced: true,
    filter(event, player) {
      return player.hasHistory("useCard", (evt) => evt.getParent("phaseUse") === event);
    },
    async content(event, trigger, player) {
      const map = {};
      const cards = [];
      player.getHistory("useCard", (evt) => {
        let type = get.type2(evt.card, false);
        if (!map[type]) {
          map[type] = [];
        }
      });
      for (const card of ui.discardPile.childNodes) {
        let type = get.type2(card, false);
        if (map[type]) {
          map[type].push(card);
        }
      }
      for (const i in map) {
        if (map[i].length) {
          cards.push(map[i].randomGet());
        }
      }
      if (cards.length) {
        player.$gain2(cards, false);
        game.cardsGotoSpecial(cards, "toRenku");
        game.log(player, "\u5C06", cards, "\u7F6E\u5165\u4E86\u4EC1\u5E93");
        game.delayx();
      }
    },
    init(player) {
      player.storage.renku = true;
    },
    ai: {
      combo: "shuchen"
    }
  },
  shuchen: {
    audio: 2,
    init(player) {
      player.storage.renku = true;
    },
    trigger: { global: "dying" },
    forced: true,
    filter(event, player) {
      return _status.renku.length > 3;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.gain(_status.renku, "gain2", "fromRenku");
      await trigger.player.recover();
    },
    ai: {
      combo: "yuanqing"
    }
  },
  hxrenshi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h") > 0 && (!player.storage.hxrenshi2 || game.hasPlayer((current) => !player.storage.hxrenshi2.includes(current)));
    },
    filterCard: true,
    filterTarget(card, player, target) {
      return !player.storage.hxrenshi2 || !player.storage.hxrenshi2.includes(target);
    },
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    check(cardx) {
      let player = _status.event.player;
      if (player.getStorage("debao").length === 1 && (!game.hasPlayer((current) => get.attitude(player, current) > 0 && current.hp * 1.5 + current.countCards("h") < 4) || game.hasPlayer((current) => get.attitude(player, current) <= 0 && current.hp * 1.5 + current.countCards("h") < 4))) {
        return 0;
      }
      return 5 - get.value(cardx);
    },
    async content(event, trigger, player) {
      const cards = event.cards;
      const target = event.target;
      const targets = event.targets;
      player.addTempSkill("hxrenshi2", "phaseUseEnd");
      player.markAuto("hxrenshi2", targets);
      await player.give(cards, target);
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          if (ui.selected.cards.length) {
            return get.value(ui.selected.cards[0], target) + 0.1;
          }
          return 0;
        }
      }
    }
  },
  hxrenshi2: {
    onremove: true
  },
  debao: {
    audio: 2,
    trigger: { global: "gainAfter" },
    forced: true,
    filter(event, player) {
      if (player === event.player || player.getStorage("debao").length >= player.maxHp) {
        return false;
      }
      let evt = event.getl(player);
      return evt && evt.cards2 && evt.cards2.length > 0;
    },
    async content(event, trigger, player) {
      const cards = get.cards();
      player.markAuto("debao", cards);
      player.$gain2(cards[0], false);
      await game.cardsGotoSpecial(cards);
      game.log(player, "\u5C06", cards[0], "\u653E\u5728\u4E86\u6B66\u5C06\u724C\u4E0A");
      await game.delayx();
    },
    marktext: "\u4EC1",
    intro: { content: "cards", onunmark: "throw" },
    group: "debao_gain",
    subSkill: {
      gain: {
        audio: "debao",
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        filter(event, player) {
          return player.getStorage("debao").length > 0;
        },
        async content(event, trigger, player) {
          const cards = player.storage.debao;
          await player.gain(cards, "gain2", "fromStorage");
          cards.length = 0;
          player.unmarkSkill("debao");
        }
      }
    }
  },
  buqi: {
    audio: 2,
    trigger: { global: "dying" },
    forced: true,
    filter(event, player) {
      return player.getStorage("debao").length > 1;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const storageCards = player.getStorage("debao");
      const result2 = storageCards.length === 2 ? { bool: true, links: storageCards.slice() } : await player.chooseButton({
        createDialog: ["\u4E0D\u5F03\uFF1A\u8BF7\u9009\u62E9\u79FB\u53BB\u4E24\u5F20\u201C\u4EC1\u201D", storageCards],
        selectButton: 2,
        forced: true
      }).forResult();
      if (!result2.bool) {
        return;
      }
      const cards = result2.links;
      player.unmarkAuto("debao", cards);
      player.$throw(cards, 1e3);
      game.log(player, "\u5C06", cards, "\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      await game.delayx();
      await game.cardsDiscard(cards);
      if (trigger.player.isIn() && trigger.player.isDamaged()) {
        await trigger.player.recover();
      }
    },
    group: "buqi_die",
    subSkill: {
      die: {
        audio: "buqi",
        trigger: { global: "dieAfter" },
        forced: true,
        filter(event, player) {
          return player.getStorage("debao").length > 0;
        },
        async content(event, trigger, player) {
          player.unmarkSkill("debao");
        }
      }
    },
    ai: {
      neg: true,
      combo: "debao"
    }
  },
  guying: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["loseAsyncAfter", "gainAfter"]
    },
    forced: true,
    usable: 1,
    filter(event, player) {
      var _a, _b;
      const target = _status.currentPhase;
      const evt = (_a = event.getl) == null ? void 0 : _a.call(event, player);
      if (!(evt == null ? void 0 : evt.cards2) || ((_b = evt.cards2) == null ? void 0 : _b.length) !== 1 || !target || target === player || !target.isIn()) {
        return false;
      }
      return get.position(evt.cards2[0]) === "d" || target.getCards("h").includes(evt.cards2[0]) || target.hasCards("he");
    },
    logTarget() {
      return _status.currentPhase;
    },
    async content(event, trigger, player) {
      if (trigger.delay === false) {
        await game.delayx();
      }
      const target = _status.currentPhase;
      const card = trigger.getl(player).cards2[0];
      player.addMark(event.name, 1, false);
      const choiceList = [];
      const str = get.translation(player);
      let addIndex = 0;
      if (target.hasGainableCards(player, "he")) {
        choiceList.push(`\u968F\u673A\u4EA4\u7ED9${str}\u4E00\u5F20\u724C`);
      } else {
        addIndex++;
      }
      if (get.position(card) === "d" || target.getCards("h").includes(card)) {
        choiceList.push(`\u4EE4${str}\u6536\u56DE${get.translation(card)}`);
      }
      let result2;
      if (choiceList.length === 1) {
        result2 = { index: 0 };
      } else {
        result2 = await target.chooseControl().set("choiceList", choiceList).set("sourcex", player).set("card", card).set("ai", () => {
          const player2 = get.player();
          const { sourcex, card: card2 } = get.event();
          if (get.value(card2, sourcex) * get.attitude(player2, sourcex) > 0) {
            return 0;
          }
          return Math.random() > get.value(card2, sourcex) / 6 ? 1 : 0;
        }).forResult();
      }
      if (typeof (result2 == null ? void 0 : result2.index) !== "number") {
        return;
      }
      if (result2.index + addIndex === 0) {
        await target.give(target.getGainableCards(player, "he").randomGet(), player);
      } else {
        if (get.position(card) === "d") {
          await player.gain({ cards: [card], animate: "gain2" });
        } else {
          await player.gain({ cards: [card], animate: "giveAuto", source: player, bySelf: true });
        }
        if (player.isIn() && player.getCards("h").includes(card) && get.type(card, null, player) === "equip") {
          await player.chooseUseTarget(card, true, "nopopup");
        }
      }
    },
    onremove: true,
    intro: { content: "\u5DF2\u53D1\u52A8\u8FC7#\u6B21" },
    group: "guying_discard",
    subSkill: {
      discard: {
        audio: "guying",
        trigger: { player: "phaseZhunbeiBegin" },
        forced: true,
        filter(event, player) {
          return player.countMark("guying") > 0;
        },
        async content(event, trigger, player) {
          const num = player.countMark("guying");
          player.clearMark("guying", false);
          if (num > 0) {
            await player.chooseToDiscard("he", num, true, "allowChooseAll");
          }
        }
      }
    }
  },
  muzhen: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      const list = player.getStorage("muzhen_used");
      if (!list.includes("gain") && player.hasCard((i) => get.type(i) === "equip", "he") && game.hasPlayer((current) => current !== player)) {
        return true;
      }
      if (!list.includes("give") && player.hasCards("he") && game.hasPlayer((current) => current !== player && current.hasCards("e"))) {
        return true;
      }
      return !list.includes("draw") && game.hasPlayer((current) => current !== player);
    },
    chooseButton: {
      dialog(event, player) {
        const list = [
          ["gain", "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u5185\u5E76\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C"],
          ["give", "\u5C06\u81F3\u591A\u4E24\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u83B7\u5F97\u5176\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C"],
          ["draw", "\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u8FD9\u4E9B\u89D2\u8272\u624B\u724C\u6570\u548C\u88C5\u5907\u533A\u724C\u6570\u6BCF\u6709\u4E00\u9879\u4E0E\u4F60\u76F8\u540C\uFF0C\u5176\u6478\u4E00\u5F20\u724C\uFF0C\u82E5\u8FD9\u4E9B\u89D2\u8272\u5747\u6478\u4E86\u4E24\u5F20\u724C\uFF0C\u4F60\u6478\u9009\u62E9\u89D2\u8272\u6570\u5F20\u724C"]
        ];
        return ui.create.dialog("\u7766\u9635\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879", [list, "textbutton"], "hidden");
      },
      filter(button, player) {
        const list = player.getStorage("muzhen_used");
        if (list.includes(button.link)) {
          return false;
        }
        if (button.link === "gain") {
          return player.hasCard((i) => get.type(i) === "equip", "he") && game.hasPlayer((current) => current !== player && current.hasCards("h"));
        }
        if (button.link === "give") {
          return player.hasCards("he") && game.hasPlayer((current) => current !== player && current.hasCards("e"));
        }
        return game.hasPlayer((current) => current !== player);
      },
      backup(links) {
        const index = ["gain", "give", "draw"].indexOf(links[0]);
        return {
          audio: "muzhen",
          filterTarget: [
            (card, player, target) => {
              if (target === player) {
                return false;
              }
              return target.canEquip(ui.selected.cards[0]);
            },
            (card, player, target) => {
              if (target === player) {
                return false;
              }
              return target.hasCards("e");
            },
            lib.filter.notMe
          ][index],
          selectTarget: [1, 1, [1, Infinity]][index],
          filterCard: [
            (card, player) => {
              if (get.type(card) !== "equip") {
                return false;
              }
              if (ui.selected.targets.length) {
                return ui.selected.targets[0].canEquip(card);
              }
              return game.hasPlayer((current) => current.canEquip(card));
            },
            true,
            () => false
          ][index],
          selectCard: [1, [1, 2], -1][index],
          ai1(card) {
            return 8 - get.value(card);
          },
          ai2: [
            (target) => {
              const player = get.player();
              return get.attitude(player, target);
            },
            (target) => {
              const player = get.player();
              return get.attitude(player, target);
            },
            (target) => {
              const player = get.player();
              let cache = _status.event.getTempCache("muzhen", "targets");
              if (!Array.isArray(cache)) {
                let extras = [];
                let draws = game.filterPlayer((current) => {
                  if (current === player || get.attitude(player, current) <= 0) {
                    return false;
                  }
                  let num = 0;
                  for (const pos of ["h", "e"]) {
                    if (current.countCards(pos) === player.countCards(pos)) {
                      num++;
                    }
                  }
                  if (num === 2) {
                    extras.add(current);
                  }
                  return num === 1;
                });
                if (draws.length > extras.length) {
                  extras.addArray(draws);
                }
                _status.event.putTempCache("muzhen", "targets", extras);
                cache = extras;
              }
              if (cache.length) {
                return cache.includes(target) ? 2 : 0;
              }
              return get.attitude(player, target) > 0;
            }
          ][index],
          position: "he",
          discard: false,
          lose: false,
          delay: false,
          link: links[0],
          multiline: true,
          multitarget: true,
          async content(event, trigger, player) {
            const { cards, targets } = event;
            const target = targets[0];
            const { link } = get.info(event.name);
            player.addTempSkill("muzhen_used", "phaseUseEnd");
            player.markAuto("muzhen_used", link);
            switch (link) {
              case "gain": {
                player.$giveAuto(cards[0], target);
                await game.delayx();
                await target.equip(cards[0]);
                if (target.hasGainableCards(player, "h")) {
                  await player.gainPlayerCard(target, "h", true);
                }
                break;
              }
              case "give": {
                await player.give(cards, target);
                if (target.hasGainableCards(player, "e")) {
                  await player.gainPlayerCard(target, "e", true);
                }
                break;
              }
              default: {
                targets.sortBySeat();
                let draw = true;
                await Promise.all(
                  targets.map((target2) => {
                    let num = 0;
                    for (const pos of ["h", "e"]) {
                      if (target2.countCards(pos) === player.countCards(pos)) {
                        num++;
                      }
                    }
                    if (num !== 2) {
                      draw = false;
                    }
                    if (num > 0) {
                      target2.draw(num, "nodelay");
                    }
                    return target2;
                  })
                );
                if (draw) {
                  await player.draw(targets.length);
                }
                break;
              }
            }
          }
        };
      },
      prompt() {
        return "\u8BF7\u9009\u62E9\u3010\u7766\u9635\u3011\u7684\u724C\u548C\u76EE\u6807";
      }
    },
    ai: {
      order: 6,
      result: {
        player: 1
      }
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true
      }
    }
  },
  sheyi: {
    audio: 2,
    trigger: { global: "damageBegin4" },
    filter(event, player) {
      return player !== event.player && event.player.hp < player.hp && player.countCards("he") >= Math.max(1, player.hp);
    },
    round: 1,
    async cost(event, trigger, player) {
      const num = Math.max(1, player.hp);
      const { player: target } = trigger;
      event.result = await player.chooseCard("he", get.prompt(event.skill, target), `\u4EA4\u7ED9\u5176\u81F3\u5C11${get.cnNumber(num)}\u5F20\u724C\uFF0C\u9632\u6B62\u5373\u5C06\u53D7\u5230\u7684\u4F24\u5BB3\uFF08${trigger.num}\u70B9\uFF09`, [num, player.countCards("he")], "allowChooseAll").set(
        "goon",
        (() => {
          if (get.attitude(player, target) < 0) {
            return false;
          }
          if (trigger.num < target.hp && get.damageEffect(target, trigger.source, player, trigger.nature) >= 0) {
            return false;
          }
          if (trigger.num < 2 && target.hp > trigger.num) {
            return 6 / Math.sqrt(num);
          }
          if (target === get.zhu(player)) {
            return 9;
          }
          return 8 / Math.sqrt(num);
        })()
      ).set("ai", (card) => {
        const { player: player2, goon } = get.event();
        if (ui.selected.cards.length >= Math.max(1, player2.hp)) {
          return 0;
        }
        if (typeof goon === "number") {
          return goon - get.value(card);
        }
        return 0;
      }).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const { player: target } = trigger;
      await player.give(event.cards, target);
      trigger.cancel();
    }
  },
  tianyin: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event, player) {
      let list = [];
      player.getHistory("useCard", (evt) => {
        list.add(get.type2(evt.card, false));
      });
      for (const card of ui.cardPile.childNodes) {
        if (!list.includes(get.type2(card, false))) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const list = [];
      const cards = [];
      player.getHistory("useCard", (evt) => {
        list.add(get.type2(evt.card, false));
      });
      for (const card of ui.cardPile.childNodes) {
        let type = get.type2(card, false);
        if (!list.includes(type)) {
          list.push(type);
          cards.push(card);
        }
      }
      player.gain(cards, "gain2");
    }
  },
  //王甫赵累
  xunyi: {
    audio: 2,
    trigger: {
      global: ["phaseBefore", "dieAfter"],
      player: "enterGame"
    },
    intro: { content: "\u6548\u679C\u76EE\u6807\uFF1A$" },
    filter(event, player) {
      if (event.name === "die") {
        return player.getStorage("xunyi").includes(event.player);
      }
      return !player.getStorage("xunyi").length && (event.name !== "phase" || game.phaseNumber === 0);
    },
    async cost(event, trigger, player) {
      player.removeSkill("xunyi_effect");
      let prompt = trigger.name === "die" ? "\u662F\u5426\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u4E49\u201D\uFF1F" : "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u4E49\u201D";
      event.result = await player.chooseTarget(lib.filter.notMe, "\u6B89\u4E49", prompt, trigger.name !== "die").set("ai", (target) => {
        let player2 = _status.event.player;
        return Math.max(1 + get.attitude(player2, target) * get.threaten(target), Math.random());
      }).forResult();
    },
    async content(event, trigger, player) {
      player.markAuto("xunyi", event.targets);
      player.addSkill("xunyi_effect");
    },
    subSkill: {
      effect: {
        audio: "xunyi",
        trigger: {
          global: ["damageSource", "damageEnd"]
        },
        forced: true,
        charlotte: true,
        onremove(player) {
          player.unmarkAuto("xunyi", player.getStorage("xunyi"));
        },
        getIndex(event) {
          return event.num;
        },
        filter(event, player, name) {
          if (!player.getStorage("xunyi").length) {
            return false;
          }
          let viewer = event[name === "damageEnd" ? "player" : "source"];
          let list = player.getStorage("xunyi").concat([player]);
          if (!list.includes(viewer)) {
            return false;
          }
          let target = list.find((current) => current !== viewer);
          if (!target || name === "damageEnd" && !target.countCards("he")) {
            return false;
          }
          return target.isIn() && target !== event[name !== "damageEnd" ? "player" : "source"];
        },
        logTarget(event, player, name) {
          return player.getStorage("xunyi")[0];
        },
        async content(event, trigger, player) {
          const bool = event.triggername === "damageEnd";
          let viewer = trigger[bool ? "player" : "source"];
          let target = viewer === player ? event.targets[0] : player;
          if (bool) {
            await target.chooseToDiscard("he", true);
          } else {
            await target.draw();
          }
        }
      }
    }
  },
  //狗剩
  reduoji: {
    audio: "duoji",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("he");
    },
    filterCard: true,
    position: "he",
    filterTarget: lib.filter.notMe,
    discard: false,
    toStorage: true,
    delay: false,
    check(card) {
      return 3 - get.value(card);
    },
    async content(event, trigger, player) {
      const cards = event.cards;
      const target = event.target;
      player.$give(cards[0], target, false);
      target.markAuto("reduoji", cards);
      game.log(player, "\u5C06", cards[0], "\u653E\u5728\u4E86", target, "\u7684\u6B66\u5C06\u724C\u4E0A");
      await game.delay();
    },
    group: ["reduoji_equip", "reduoji_gain"],
    intro: {
      content: "cards",
      onunmark: "throw"
    },
    ai: {
      order: 1,
      result: { target: -1 }
    },
    subSkill: {
      equip: {
        audio: "duoji",
        trigger: { global: "equipAfter" },
        forced: true,
        filter(event, player) {
          if (player === event.player || !event.player.getStorage("reduoji").length || !event.player.getCards("e").includes(event.card)) {
            return false;
          }
          const evt = event.getParent(2);
          return (evt == null ? void 0 : evt.name) === "useCard" && evt.player === event.player;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          await player.gain(trigger.card, trigger.player, "give", "bySelf");
          const target = trigger.player;
          const storage = target.getStorage("reduoji");
          if (storage.length) {
            const card = storage[0];
            target.$throw(card, 1e3);
            target.unmarkAuto("reduoji", [card]);
            game.log(target, "\u79FB\u53BB\u4E86", card);
            await game.cardsDiscard(card);
            await target.draw();
          }
        }
      },
      gain: {
        audio: "duoji",
        trigger: { global: "phaseEnd" },
        forced: true,
        filter(event, player) {
          return event.player.getStorage("reduoji").length > 0;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const target = trigger.player;
          const cards = target.storage.reduoji;
          target.$give(cards, player);
          await player.gain(cards, "fromStorage");
          cards.length = 0;
          target.unmarkSkill("reduoji");
          await game.delay();
        }
      }
    }
  },
  //SP辛毗
  spyinju: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const target = event.target;
      const result2 = await target.chooseToUse({
        prompt: `\u5F15\u88FE\uFF1A\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u6216\u8DF3\u8FC7\u4E0B\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5`,
        filterCard(card, player2, event2) {
          if (get.name(card) !== "sha") {
            return false;
          }
          return lib.filter.filterCard(card, player2, event2);
        },
        filterTarget(card, player2, target2) {
          if (target2 !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.targetEnabled(card, player2, target2);
        }
      }).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("sourcex", player).forResult();
      if (result2.bool) {
        return;
      }
      target.addSkill("spyinju2");
    },
    ai: {
      order: 1,
      expose: 0.2,
      result: {
        target: -1.5,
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
          if (player.countCards("h", "shan") === 0) {
            return -1;
          }
          if (player.hp < 2) {
            return -2;
          }
          return -0.5;
        }
      },
      threaten: 1.1
    }
  },
  spyinju2: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    charlotte: true,
    sourceSkill: "spyinju",
    async content(event, trigger, player) {
      player.skip("phaseUse");
      player.skip("phaseDiscard");
      player.removeSkill("spyinju2");
      game.log(player, "\u8DF3\u8FC7\u4E86\u51FA\u724C\u9636\u6BB5");
      game.log(player, "\u8DF3\u8FC7\u4E86\u5F03\u724C\u9636\u6BB5");
    },
    mark: true,
    intro: { content: "\u8863\u895F\u88AB\u62FD\u4F4F\u4E86\uFF0C\u4E0B\u4E2A\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5" }
  },
  spchijie: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    usable: 1,
    filter(event, player) {
      return event.player !== player && event.targets.length === 1;
    },
    check(event, player) {
      return get.effect(player, event.card, event.player, player) < 0;
    },
    async content(event, trigger, player) {
      const result2 = await player.judge({
        judge(card) {
          return get.number(card) > 6 ? 2 : 0;
        },
        judge2(result3) {
          return result3.bool;
        }
      }).forResult();
      if (!result2.bool) {
        return;
      }
      trigger.targets.length = 0;
      trigger.getParent().triggeredTargets2.length = 0;
      trigger.cancel();
    }
  },
  //糜夫人
  spcunsi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return !player.isTurnedOver();
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      await player.turnOver();
      const card = get.cardPile((card2) => card2.name === "sha");
      if (card) {
        await target.gain({
          cards: [card],
          animate: "gain2"
        });
      }
      target.addSkill("spcunsi2");
      target.addMark("spcunsi2", 1, false);
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          const card = { name: "sha", isCard: true };
          if (!target.hasSkillTag("nogain") && game.hasPlayer(
            (current) => get.attitude(target, current) < 0 && !current.hasShan() && target.canUse(card, current) && !current.hasSkillTag("filterDamage", null, {
              player: target,
              card,
              jiu: true
            }) && get.effect(current, card, target) > 0
          )) {
            return 4;
          }
          return 0;
        }
      }
    }
  },
  spcunsi2: {
    charlotte: true,
    trigger: { player: "useCard1" },
    firstDo: true,
    forced: true,
    popup: false,
    onremove: true,
    sourceSkill: "spcunsi",
    filter(event, player) {
      return event.card.name === "sha";
    },
    async content(event, trigger, player) {
      trigger.baseDamage += player.countMark("spcunsi2");
      player.removeSkill("spcunsi2");
    },
    marktext: "\u55E3",
    intro: {
      content: "\u4E0B\u4E00\u5F20\u3010\u6740\u3011\u7684\u4F24\u5BB3+#"
    }
  },
  spguixiu: {
    trigger: { player: "damageEnd" },
    forced: true,
    filter(event, player) {
      if (typeof event.spguixiu === "boolean" && !event.spguixiu) {
        return false;
      }
      return player.isTurnedOver();
    },
    async content(event, trigger, player) {
      await player.turnOver();
    },
    group: ["spguixiu_draw", "spguixiu_count"],
    subSkill: {
      count: {
        trigger: { player: "damageBegin2" },
        lastDo: true,
        silent: true,
        async content(event, trigger, player) {
          event.spguixiu = player.isTurnedOver();
        }
      },
      draw: {
        trigger: { player: "turnOverAfter" },
        forced: true,
        filter(event, player) {
          return !player.isTurnedOver();
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  //那个男人的舅舅
  heji: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    direct: true,
    locked: false,
    filter(event, player) {
      if (event.targets.length !== 1 || event.targets[0] === player || event.targets[0].isDead()) {
        return false;
      }
      if (event.card.name !== "juedou" && (event.card.name !== "sha" || get.color(event.card) !== "red")) {
        return false;
      }
      if (_status.connectMode && player.countCards("h") > 0) {
        return true;
      }
      return player.hasSha() || player.hasUsableCard("juedou");
    },
    clearTime: true,
    async content(event, trigger, player) {
      await player.chooseToUse(
        (card, player2, event2, ...args) => {
          let name = get.name(card);
          if (name !== "sha" && name !== "juedou") {
            return false;
          }
          return lib.filter.cardEnabled(card, player2, event2, ...args);
        },
        `\u5408\u51FB\uFF1A\u662F\u5426\u5BF9${get.translation(trigger.targets[0])}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\uFF1F`
      ).set("logSkill", "heji").set("complexSelect", true).set("filterTarget", (card, player2, target, ...args) => {
        if (target !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled(card, player2, target, ...args);
      }).set("sourcex", trigger.targets[0]).set("addCount", false);
    },
    group: "heji_gain",
    subSkill: {
      gain: {
        trigger: { player: "useCard" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.card.isCard && event.getParent(2).name === "heji";
        },
        async content(event, trigger, player) {
          const card = get.cardPile2((card2) => get.color(card2, false) === "red", "random");
          if (card) {
            await player.gain(card, "gain2");
          }
        }
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (get.name(card, player) === "sha" && get.color(card, player) === "red") {
          return num + 0.6 * (_status.event.name === "chooseToUse" && player.hasHistory("useCard", (evt) => evt.card.name === "sha" && evt.cards.length === 1) ? 1 : -1);
        }
      }
    }
  },
  //始计篇·智
  refubi: {
    audio: "fubi",
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("refubi"),
        filterTarget: lib.filter.notMe,
        ai(target) {
          return 1 + get.attitude(_status.event.player, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addMark("refubi", 1);
    },
    intro: {
      content(info, player) {
        let str = "\u5DF2\u83B7\u5F97\u201C\u8F85\u5F3C\u201D\u6807\u8BB0";
        if (player.storage.refubi_effect0) {
          str = `${str}\uFF1B\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+${player.storage.refubi_effect0}`;
        }
        if (player.storage.refubi_effect1) {
          str = `${str}\uFF1B\u672C\u56DE\u5408\u76840\u624B\u724C\u4E0A\u9650+${player.storage.refubi_effect1 * 3}`;
        }
        return str;
      }
    },
    marktext: "\u5F3C",
    group: "refubi_buff",
    subSkill: {
      buff: {
        trigger: { global: "phaseZhunbeiBegin" },
        filter(event, player) {
          return event.player !== player && event.player.hasMark("refubi");
        },
        async cost(event, trigger, player) {
          const target = trigger.player;
          const name = get.translation(target);
          const result2 = await player.chooseControl({
            controls: ["cancel2"],
            choiceList: [`\u4EE4${name}\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1`, `\u4EE4${name}\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+3`],
            ai() {
              const player2 = _status.event.player;
              const target2 = _status.event.getTrigger().player;
              if (get.attitude(player2, target2) <= 0) {
                return "cancel2";
              }
              if (!target2.hasJudge("lebu") && target2.countCards("h", (card) => get.name(card, target2) === "sha" && target2.hasValueTarget(card)) > target2.getCardUsable("sha")) {
                return 0;
              }
              return 1;
            }
          }).forResult();
          event.result = {
            bool: result2.control !== "cancel2",
            targets: [target],
            cost_data: {
              skill: `refubi_effect${result2.index}`
            }
          };
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          const { skill } = event.cost_data;
          target.addTempSkill(skill);
          target.addMark(skill, 1, false);
          game.log(target, ["\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1", "\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+3"][result.index]);
        }
      },
      effect0: {
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("refubi_effect0");
            }
          }
        }
      },
      effect1: {
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num + 3 * player.countMark("refubi_effect1");
          }
        }
      }
    }
  },
  rezuici: {
    audio: "zuici",
    enable: "chooseToUse",
    filter(event, player) {
      if (event.type === "phase" || event.type === "dying" && player === event.dying) {
        return player.isDamaged() && player.hasCards("e");
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u7F6A\u8F9E###\u9009\u62E9\u5E9F\u9664\u4E00\u4E2A\u6709\u724C\u7684\u88C5\u5907\u680F\uFF0C\u7136\u540E\u56DE\u590D2\u70B9\u4F53\u529B\uFF0C\u5E76\u53EF\u79FB\u52A8\u201C\u8F85\u5F3C\u201D\u6807\u8BB0\u3002");
      },
      chooseControl(event, player) {
        const list = [];
        for (let i = 1; i < 6; i++) {
          if (player.getEquips(i).length > 0) {
            list.push(`equip${i}`);
          }
        }
        list.push("cancel2");
        return list;
      },
      check(event, player) {
        if (player.hp > 1 && player.getDamagedHp() < 2) {
          return "cancel2";
        }
        const cards = player.getCards("e").sort((a, b) => get.value(a) - get.value(b));
        const sub = get.subtype(cards[0], false);
        if (player.hp < 1) {
          return sub;
        }
        const val = get.value(cards[0]);
        if (val < 0) {
          return sub;
        }
        return val < 4 ? sub : "cancel2";
      },
      backup(result2) {
        const next = get.copy(lib.skill.rezuicix);
        next.position = result2.control;
        return next;
      }
    },
    ai: {
      order: 2.7,
      result: {
        player: 1
      },
      save: true,
      skillTagFilter(player, tag, arg) {
        return player === arg;
      }
    }
  },
  rezuicix: {
    audio: "zuici",
    sourceSkill: "rezuici",
    async content(event, trigger, player) {
      await player.disableEquip(lib.skill.rezuici_backup.position);
      await player.recover(2);
      let hasRefubi = false;
      let hasTarget = false;
      for (const current of game.players) {
        if (current.hasMark("refubi")) {
          hasRefubi = true;
        } else if (current !== player) {
          hasTarget = true;
        }
        if (hasRefubi && hasTarget) {
          break;
        }
      }
      if (!hasRefubi || !hasTarget) {
        return;
      }
      const result2 = await player.chooseTarget({
        prompt: "\u662F\u5426\u8F6C\u79FB\u201C\u8F85\u5F3C\u201D\u6807\u8BB0\uFF1F",
        filterTarget(card, player2, target2) {
          return target2 !== player2 && !target2.hasMark("refubi");
        },
        ai(target2) {
          const player2 = get.player();
          const attitude = get.attitude(player2, target2);
          return Math.min(attitude, attitude - get.event().preatt);
        }
      }).set(
        "preatt",
        get.attitude(
          player,
          game.findPlayer((current) => current.hasMark("refubi"))
        )
      ).forResult();
      if (!result2.bool) {
        return;
      }
      const target = result2.targets[0];
      player.line(target, "group");
      for (const current of game.filterPlayer()) {
        const num = current.countMark("refubi");
        if (num) {
          current.removeMark("refubi", 1, false);
        }
      }
      target.addMark("refubi", 1);
    },
    ai: {
      result: {
        player: 1
      }
    }
  },
  reshengxi: {
    audio: "shengxi",
    audioname: ["feiyi"],
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    preHidden: true,
    filter(event, player) {
      return !player.getHistory("sourceDamage").length;
    },
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  fyjianyu: {
    initSkill(skill) {
      if (!lib.skill[skill]) {
        lib.skill[skill] = {
          marktext: "\u55BB",
          intro: {
            markcount: () => 1,
            content: "\u6307\u5B9A\u53E6\u4E00\u540D\u6709\u201C\u55BB\u201D\u7684\u89D2\u8272\u4E3A\u76EE\u6807\u65F6\uFF0C\u5176\u6478\u4E00\u5F20\u724C"
          }
        };
        lib.translate[skill] = "\u8C0F\u55BB";
        lib.translate[`${skill}_bg`] = "\u55BB";
      }
    },
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.countPlayer((current) => !current.hasMark(`fyjianyu_${player.playerid}`)) > 1;
    },
    round: 1,
    filterTarget(card, player, target) {
      return !target.hasMark(`fyjianyu_${player.playerid}`);
    },
    selectTarget: 2,
    async content(event, trigger, player) {
      const target = event.target;
      const skill = `fyjianyu_${player.playerid}`;
      game.broadcastAll(lib.skill.fyjianyu.initSkill, skill);
      player.addTempSkill("fyjianyu_draw", { player: "phaseBegin" });
      target.addMark(skill, 1);
    },
    ai: {
      order: 0.1,
      result: {
        target(player, target) {
          if (!ui.selected.targets.length) {
            return target === player ? 1 : 0;
          }
          if (get.attitude(player, target) < 0) {
            return -1.6 * (1 + target.countCards("h", (card) => target.hasValueTarget(card) && get.effect(player, card, target, target) > 0) * Math.sqrt(target.countCards("h")));
          }
          return 0.3 * (1 + target.countCards("h", (card) => target.hasValueTarget(card) && get.effect(player, card, target, target) > 0) * Math.sqrt(target.countCards("h")));
        }
      }
    },
    subSkill: {
      draw: {
        audio: "fyjianyu",
        charlotte: true,
        trigger: { global: "useCardToPlayer" },
        filter(event, player) {
          if (!event.player.isPhaseUsing()) {
            return false;
          }
          return event.player !== event.target && event.player.hasMark(`fyjianyu_${player.playerid}`) && event.target.hasMark(`fyjianyu_${player.playerid}`) && event.target.isIn();
        },
        forced: true,
        logTarget: "target",
        async content(event, trigger, player) {
          await trigger.target.draw();
        },
        onremove(player) {
          game.countPlayer((current) => {
            let num = current.countMark(`fyjianyu_${player.playerid}`);
            if (num) {
              current.removeMark(`fyjianyu_${player.playerid}`);
            }
          });
        }
      }
    }
  },
  spwanwei: {
    audio: 2,
    enable: "chooseToUse",
    round: 1,
    filter(event, player) {
      if (player.hp < 1) {
        return false;
      }
      if (event.type === "dying") {
        return event.dying !== player;
      }
      if (event.type !== "phase") {
        return false;
      }
      return game.hasPlayer((current) => current !== player && current.isDamaged());
    },
    filterTarget(card, player, target) {
      if (_status.event.type === "dying") {
        return target === _status.event.dying;
      }
      return player !== target && target.isDamaged();
    },
    selectTarget() {
      if (_status.event.type === "dying") {
        return -1;
      }
      return 1;
    },
    prompt(event, player) {
      const num = player.getHp();
      if (event.type === "dying") {
        const target = event.dying;
        return `\u4EE4${get.translation(target)}\u56DE\u590D${Math.max(num + 1, 1 - target.hp)}\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4F60\u5931\u53BB${num}\u70B9\u4F53\u529B`;
      }
      return `\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u56DE\u590D${num + 1}\u70B9\u4F53\u529B\uFF08\u81F3\u5C11\u56DE\u590D\u81F31\uFF09\uFF0C\u7136\u540E\u4F60\u5931\u53BB${num}\u70B9\u4F53\u529B`;
    },
    manualConfirm: true,
    async content(event, trigger, player) {
      const target = event.targets[0];
      const num = player.getHp();
      await target.recover(Math.max(num + 1, 1 - target.hp));
      await player.loseHp(num);
    },
    ai: {
      save: true,
      skillTagFilter(player, tag, target) {
        return player !== target;
      },
      expose: 0.5,
      order: 6,
      result: {
        target(player, target) {
          if (get.attitude(player, target) < 4) {
            return 0;
          }
          if ((!player.hasSkill("spyuejian") || player.countCards("he") < 2) && !player.hasCards("hs", (card) => player.canSaveCard(card, player))) {
            return 0;
          }
          if (_status.event.type !== "dying") {
            const num = player.getHp();
            if (target.getDamagedHp() < 2) {
              return 0;
            }
            return Math.max(num + 1, 1 - target.hp);
          }
          return 1;
        }
      }
    }
  },
  spyuejian: {
    mod: {
      maxHandcardBase(player) {
        return player.maxHp;
      }
    },
    locked: false,
    audio: 2,
    trigger: { player: "dying" },
    filter(event, player) {
      return player.countCards("he") > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard("he", 2, get.prompt(event.skill), "\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B", "chooseonly").set("ai", (card) => 1 / Math.max(0.1, get.value(card))).forResult();
    },
    async content(event, trigger, player) {
      await player.discard(event.cards);
      await player.recover();
    }
  },
  spwuku: {
    audio: 2,
    trigger: { global: "useCard" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      if (get.type(event.card) !== "equip") {
        return false;
      }
      let gz = get.mode() === "guozhan";
      if (gz && event.player.isFriendOf(player)) {
        return false;
      }
      return player.countMark("spwuku") < (gz ? 2 : 3);
    },
    async content(event, trigger, player) {
      player.addMark("spwuku", 1);
    },
    marktext: "\u5E93",
    intro: {
      content: "mark"
    },
    ai: {
      combo: "spmiewu",
      threaten: 3.6
    }
  },
  spsanchen: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.countMark("spwuku") > 2;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recover();
      player.addSkills("spmiewu");
    },
    ai: {
      combo: "spwuku"
    },
    derivation: "spmiewu"
  },
  spmiewu: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (!player.countMark("spwuku") || !player.countCards("hse") || player.hasSkill("spmiewu_used")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (!["basic", "trick", "delay"].includes(info[0])) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (!["basic", "trick", "delay"].includes(info[0])) {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        return ui.create.dialog("\u706D\u5434", [list, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = get.player();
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
          filterCard: true,
          audio: "spmiewu",
          popname: true,
          check(card) {
            return 8 - get.value(card);
          },
          position: "hse",
          viewAs: { name: links[0][2], nature: links[0][3] },
          log: false,
          async precontent(event, trigger, player2) {
            player2.when({ player: ["useCardAfter", "respondAfter"] }).filter((evt) => evt.getParent() === event.getParent()).step(async (event2, trigger2, player3) => {
              await player3.draw();
            });
            player2.addTempSkill("spmiewu_used");
            player2.logSkill("spmiewu");
            player2.removeMark("spwuku", 1);
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u724C\u5F53\u505A${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      const type = get.type2(name);
      return ["basic", "trick"].includes(type) && player.countMark("spwuku") > 0 && !player.hasSkill("spmiewu_used");
    },
    ai: {
      combo: "spwuku",
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.countMark("spwuku") || !player.countCards("hse") || player.hasSkill("spmiewu_used")) {
          return false;
        }
      },
      order: 7,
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
      backup: {},
      used: { charlotte: true }
    }
  },
  qinzheng: {
    audio: 2,
    trigger: { player: ["useCard", "respond"] },
    forced: true,
    filter(event, player) {
      let num = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
      return num % 3 === 0 || num % 5 === 0 || num % 8 === 0;
    },
    async content(event, trigger, player) {
      let num = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
      let cards = [];
      if (num % 3 === 0) {
        const card = get.cardPile2((card2) => card2.name === "sha" || card2.name === "shan");
        if (card) {
          cards.push(card);
        }
      }
      if (num % 5 === 0) {
        const card = get.cardPile2((card2) => ["tao", "jiu", "zong", "xionghuangjiu"].includes(card2.name));
        if (card) {
          cards.push(card);
        }
      }
      if (num % 8 === 0) {
        const card = get.cardPile2((card2) => ["juedou", "wuzhong", "zengbin", "sadouchengbing", "dongzhuxianji", "tongzhougongji"].includes(card2.name));
        if (card) {
          cards.push(card);
        }
      }
      if (cards.length) {
        player.gain(cards, "gain2");
      }
    },
    group: "qinzheng_count",
    intro: {
      content(num) {
        let str = "<li>\u603B\u6B21\u6570\uFF1A";
        str += num;
        str += "<br><li>\u6740/\u95EA\uFF1A";
        str += num % 3;
        str += "/3<br><li>\u6843/\u9152\uFF1A";
        str += num % 5;
        str += "/5<br><li>\u51B3\u6597/\u65E0\u4E2D\u751F\u6709\uFF1A";
        str += num % 8;
        str += "/8";
        return str;
      }
    }
  },
  qinzheng_count: {
    trigger: { player: ["useCard1", "respond"] },
    silent: true,
    firstDo: true,
    noHidden: true,
    sourceSkill: "qinzheng",
    async content(event, trigger, player) {
      player.storage.qinzheng = player.getAllHistory("useCard").length + player.getAllHistory("respond").length;
      player.markSkill("qinzheng");
    }
  },
  spqiai: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("he", (card) => get.type(card) !== "basic");
    },
    filterCard(card) {
      return get.type(card) !== "basic";
    },
    position: "he",
    filterTarget: lib.filter.notMe,
    delay: false,
    discard: false,
    lose: false,
    check(card) {
      const player = _status.event.player;
      if (get.position(card) === "e" && card.name === "jinhe") {
        return 10;
      }
      if (player.isHealthy()) {
        return 7 - get.value(card);
      }
      return 9 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards, target } = event;
      await player.give(cards, target, true);
      if (!target.isIn()) {
        return;
      }
      if (player.isHealthy()) {
        await player.draw(2);
        return;
      }
      const result2 = await target.chooseControl({
        choiceList: [`\u4EE4${get.translation(player)}\u56DE\u590D1\u70B9\u4F53\u529B`, `\u4EE4${get.translation(player)}\u6478\u4E24\u5F20\u724C`]
      }).forResult();
      if (result2.index === 0) {
        await player.recover();
        return;
      }
      await player.draw(2);
    },
    ai: {
      order: 8,
      result: {
        player: 1,
        target(player, target) {
          if (ui.selected.cards.length) {
            const card = ui.selected.cards[0];
            const val = get.value(card, target);
            if (val < 0) {
              return -1;
            }
            if (target.hasSkillTag("nogain")) {
              return 0;
            }
            const useval = target.getUseValue(card);
            if (val < 1 || useval <= 0) {
              return 0.1;
            }
            return Math.sqrt(useval);
          }
          return 0;
        }
      }
    }
  },
  spshanxi: {
    audio: 2,
    init(player) {
      game.addGlobalSkill("spshanxi_bj");
    },
    onremove(player) {
      if (!game.hasPlayer((current) => current.hasSkill("spshanxi", null, null, false), true)) {
        game.removeGlobalSkill("spshanxi_bj");
      }
    },
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && !current.hasMark("spshanxi"));
    },
    async cost(event, trigger, player) {
      let eff = 0;
      const target = game.findPlayer((current) => current !== player && current.hasMark("spshanxi"));
      if (target) {
        eff = -get.attitude(player, target) / Math.sqrt(Math.max(1, target.hp));
      }
      event.result = await player.chooseTarget({
        prompt: get.prompt("spshanxi"),
        prompt2: "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u6A84\u201D",
        filterTarget(card, player2, target2) {
          return target2 !== player2 && !target2.hasMark("spshanxi");
        },
        ai(target2) {
          return -get.attitude(_status.event.player, target2) / Math.sqrt(Math.max(1, target2.hp)) - eff;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      for (const current of game.filterPlayer()) {
        if (current === target) {
          current.addMark("spshanxi", 1);
          continue;
        }
        const num = current.countMark("spshanxi");
        if (num > 0) {
          current.removeMark("spshanxi", num);
        }
      }
    },
    marktext: "\u6A84",
    intro: {
      name2: "\u6A84",
      content: "\u5DF2\u88AB\u8BBE\u4E0B\u7D22\u547D\u6A84\u6587"
    },
    group: "spshanxi_suoming",
    ai: { threaten: 3.3 }
  },
  spshanxi_suoming: {
    audio: "spshanxi",
    trigger: { global: "recoverAfter" },
    forced: true,
    sourceSkill: "spshanxi",
    filter(event, player) {
      return event.player.hasMark("spshanxi") && event.player.hp > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      const target = trigger.player;
      if (target.countCards("he") < 2) {
        await target.loseHp();
        return;
      }
      const result2 = await target.chooseCard({
        prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E24\u5F20\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B`,
        selectCard: 2,
        position: "he",
        ai(card) {
          return 9 - get.value(card);
        }
      }).forResult();
      if (!result2.bool || !((_a = result2.cards) == null ? void 0 : _a.length)) {
        await target.loseHp();
        return;
      }
      await target.give(result2.cards, player);
    }
  },
  spshanxi_bj: {
    trigger: { player: "dieAfter" },
    sourceSkill: "spshanxi",
    filter(event, player) {
      for (const i of game.players) {
        if (i.hasSkill("spshanxi_suoming", null, null, false)) {
          return false;
        }
      }
      return true;
    },
    silent: true,
    forceDie: true,
    charlotte: true,
    async content(event, trigger, player) {
      game.removeGlobalSkill("spshanxi_bj");
    },
    ai: {
      effect: {
        target(card, player, target) {
          const suoming = game.findPlayer((current) => current.hasSkill("spshanxi_suoming"));
          if (suoming && _status.event && target === _status.event.dying && target.hasMark("spshanxi")) {
            if (target.countCards("he") < 2) {
              return "zerotarget";
            }
            return [1, get.attitude(target, suoming) > 0 ? 0 : -1.2];
          }
        }
      }
    }
  },
  shameng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      let hs = player.getCards("h");
      if (hs.length < 2) {
        return false;
      }
      let red = 0;
      let black = 0;
      for (const i of hs) {
        if (get.color(i, player) === "red") {
          red++;
        } else {
          black++;
        }
        if (red > 1 || black > 1) {
          return true;
        }
      }
      return false;
    },
    complexCard: true,
    selectCard: 2,
    filterCard(card, player) {
      if (ui.selected.cards.length) {
        return get.color(card, player) === get.color(ui.selected.cards[0], player);
      }
      let color = get.color(card, player);
      return player.countCards("h", (cardx) => cardx !== card && color === get.color(cardx, player)) > 0;
    },
    filterTarget: lib.filter.notMe,
    check(card) {
      return 7 - get.value(card);
    },
    position: "h",
    async content(event, trigger, player) {
      const target = event.target;
      await target.draw(2);
      await player.draw(3);
    },
    ai: {
      order: 6,
      result: { target: 2 }
    }
  },
  fubi: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    skillAnimation: true,
    animationColor: "wood",
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("fubi"),
        filterTarget: lib.filter.notMe,
        ai(target) {
          return get.attitude(_status.event.player, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addSkill("fubi2");
      target.storage.fubi2.push(player);
    }
  },
  fubi2: {
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = [];
      }
    },
    mod: {
      maxHandcard(player, num) {
        const list = player.getStorage("fubi2");
        for (const i of list) {
          if (i.isIn()) {
            num += 3;
          }
        }
        return num;
      }
    },
    mark: true,
    intro: { content: "\u82E5$\u5B58\u6D3B\uFF0C\u5219\u624B\u724C\u4E0A\u9650+3" }
  },
  zuici: {
    audio: 2,
    trigger: { player: "dying" },
    filter(event, player) {
      return player.hasCards("e");
    },
    async cost(event, trigger, player) {
      const types = player.getCards("e").map((card) => get.subtype(card)).toUniqued();
      types.push("cancel2");
      const result2 = await player.chooseControl({
        prompt: get.prompt2("zuici"),
        controls: types
      }).forResult();
      event.result = {
        bool: result2.control !== "cancel2",
        cost_data: {
          type: result2.control
        }
      };
    },
    async content(event, trigger, player) {
      const { type } = event.cost_data;
      await player.disableEquip(type);
      if (player.hp < 1) {
        await player.recover(1 - player.hp);
      }
    }
  },
  jianzhan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.jianzhan.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      if (target === player) {
        return false;
      }
      if (ui.selected.targets.length) {
        const targetx = ui.selected.targets[0];
        return targetx !== target && targetx.countCards("h") > target.countCards("h") && targetx.inRange(target);
      }
      const num = target.countCards("h");
      return game.hasPlayer((current) => current !== target && current !== player && current.countCards("h") < num && target.inRange(current));
    },
    selectTarget: 2,
    complexTarget: true,
    targetprompt: ["\u51FA\u6740", "\u88AB\u51FA\u6740"],
    multitarget: true,
    async content(event, trigger, player) {
      const targets = event.targets;
      if (!targets[0].canUse("sha", targets[1])) {
        await player.draw();
        return;
      }
      const result2 = await targets[0].chooseControl({
        choiceList: [`\u89C6\u4E3A\u5BF9${get.translation(targets[1])}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011`, `\u4EE4${get.translation(player)}\u6478\u4E00\u5F20\u724C`],
        ai() {
          const effect = get.effect(targets[1], { name: "sha", isCard: true }, targets[0], targets[0]);
          if (effect > 0) {
            return 0;
          }
          if (effect < 0 || get.attitude(targets[0], player) > 1) {
            return 1;
          }
          return 0;
        }
      }).forResult();
      if (result2.index === 0) {
        await targets[0].useCard({
          card: get.autoViewAs({ name: "sha", isCard: true }),
          targets: [targets[1]],
          addCount: false
        });
        return;
      }
      await player.draw();
    },
    ai: {
      result: {
        target(player, target) {
          if (ui.selected.targets.length) {
            const from = ui.selected.targets[0];
            return get.effect(target, { name: "sha" }, from, target);
          }
          const effs = [0, 0];
          for (const current of game.filterPlayer()) {
            if (current !== target && target.canUse("sha", current)) {
              const effect = get.effect(current, { name: "sha" }, target, target);
              if (effect > effs[0]) {
                effs[0] = effect;
              }
              if (effect < effs[1]) {
                effs[1] = effect;
              }
            }
          }
          return effs[get.attitude(player, target) > 0 ? 0 : 1];
        }
      },
      order: 8.5,
      expose: 0.2
    }
  },
  duoji: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    filter(event, player) {
      return player.countCards("h") > 1 && game.hasPlayer((current) => current !== player && current.countGainableCards(player, "e") > 0);
    },
    filterCard: true,
    selectCard: 2,
    filterTarget(card, player, target) {
      return target !== player && target.countGainableCards(player, "e") > 0;
    },
    check(card) {
      return 8 - get.value(card);
    },
    position: "h",
    skillAnimation: true,
    animationColor: "metal",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const target = event.target;
      const cards = target.getGainableCards(player, "e");
      await player.gain(cards, target, "give", "bySelf");
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          let num = 0;
          let es = target.getCards("e");
          let val = 0;
          for (const i of es) {
            num += get.value(i, target);
          }
          for (const i of ui.selected.cards) {
            val += get.value(i, player);
          }
          if (Math.abs(num) > val) {
            return -num;
          }
          return 0;
        }
      }
    }
  }
};
var skill_default = skills;
export {
  skill_default as default
};
