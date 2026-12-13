import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //项羽
  pegaishi: {
    audio: 2,
    forced: true,
    trigger: {
      player: "useCard",
      global: "damageBegin4"
    },
    filter(event, player) {
      const num = player.getSeatNum();
      if (event.name == "damage") {
        return event.source == player && (event.player.getSeatNum() > num || player.hp == 1);
      }
      return game.hasPlayer((current) => current.getSeatNum() < num || player.hp == 1);
    },
    logTarget(event, player) {
      const num = player.getSeatNum();
      return event.name == "damage" ? event.player : game.filterPlayer((current) => current.getSeatNum() < num || player.hp == 1).sortBySeat();
    },
    async content(event, trigger, player) {
      if (trigger.name == "damage") {
        trigger.num++;
      } else {
        const targets = event.targets;
        trigger.directHit.addArray(targets);
        game.log(targets, "\u4E0D\u53EF\u54CD\u5E94", trigger.card);
      }
    }
  },
  pefuqin: {
    audio: 2,
    derivation: ["dcfencheng", "jsrgyansha"],
    dutySkill: true,
    frequent: true,
    trigger: { player: "phaseUseBegin" },
    async content(event, trigger, player) {
      const num = 1 + Array.from(ui.discardPile.childNodes).filter((card) => get.number(card) == 13).length + game.filterPlayer().flatMap((current) => current.getCards("ej", (card) => get.number(card) == 13)).length;
      await player.draw({ num });
      player.addTempSkill(event.name + "_use", "phaseAnyAfter");
      player.addMark(event.name + "_use", num, false);
    },
    group: ["pefuqin_achieve"],
    subSkill: {
      achieve: {
        audio: "pefuqin",
        forced: true,
        locked: false,
        skillAnimation: true,
        animationColor: "wood",
        trigger: { global: "die" },
        async content(event, trigger, player) {
          if (trigger.source == player) {
            player.awakenSkill("pefuqin");
          }
          await player.addSkills(["dcfencheng", "jsrgyansha"]);
          game.broadcastAll((skill) => {
            var _a;
            const info = get.info(skill);
            if (info) {
              (_a = info.audioname2) != null ? _a : info.audioname2 = {};
              info.audioname2.pe_xiangyu = "pefuqin";
            }
          }, "dcfencheng");
        }
      },
      use: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u9636\u6BB5\u4F7F\u7528\u7684\u4E0B#\u5F20\u724C\u65E0\u6B21\u6570\u9650\u5236" },
        mod: {
          cardUsable: () => Infinity
        },
        silent: true,
        firstDo: true,
        popup: false,
        trigger: { player: "useCard" },
        filter(event, player) {
          return player.hasMark("pefuqin_use");
        },
        async content(event, trigger, player) {
          player.removeMark(event.name);
          if (trigger.addCount != false) {
            const stat = player.getStat("card"), name = trigger.card.name;
            if (typeof stat[name] == "number" && stat[name] > 0) {
              stat[name]--;
            }
          }
          if (!player.hasMark(event.name)) {
            player.removeSkill(event.name);
          }
        }
      }
    }
  },
  peyinghao: {
    audio: 2,
    zhuSkill: true,
    locked: false,
    mod: {
      attackRange(player, num) {
        return num + game.countPlayer((current) => current.group == player.group);
      }
    }
  },
  //上官婉儿
  pecaishi: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      return player.hasCards("hes", (card) => {
        if (player.getStorage("pecaishi_used").includes(get.cardNameLength(card))) {
          return false;
        }
        return get.inpileVCardList((info) => {
          if (!["basic", "trick"].includes(info[0])) {
            return false;
          }
          const cardx = get.autoViewAs({ name: info[2], nature: info[3] }, [card]);
          return get.cardNameLength(cardx) === get.cardNameLength(card) && event.filterCard(cardx, player, event);
        }).length;
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (!["basic", "trick"].includes(info[0])) {
            return false;
          }
          return player.hasCards("hes", (card) => {
            if (player.getStorage("pecaishi_used").includes(get.cardNameLength(card))) {
              return false;
            }
            const cardx = get.autoViewAs({ name: info[2], nature: info[3] }, [card]);
            return get.cardNameLength(cardx) === get.cardNameLength(card) && event.filterCard(cardx, player, event);
          });
        });
        return ui.create.dialog("\u624D\u8BD7", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2],
            nature: button.link[3]
          },
          player,
          _status.event.getParent()
        );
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
          filterCard(card, player2) {
            return get.cardNameLength(card) === get.cardNameLength(lib.skill.pecaishi_backup.name);
          },
          name: links[0][2],
          audio: "pecaishi",
          popname: true,
          check(card) {
            return 10 - get.value(card);
          },
          position: "hse",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("pecaishi");
            player2.addTempSkill("pecaishi_used");
            player2.markAuto("pecaishi_used", [get.cardNameLength(event.result.card)]);
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u5B57\u6570\u76F8\u540C\u7684\u724C\u5F53\u505A${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      const type = get.type(name);
      return ["basic", "trick"].includes(type) && player.hasCards("hes", (card) => get.cardNameLength(card) === get.cardNameLength(name)) && !player.getStorage("pecaishi_used").includes(get.cardNameLength(name));
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        const name = tag === "respondSha" ? "sha" : "shan";
        return lib.skill["pecaishi"].hiddenCard(player, name);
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
    subSkill: {
      backup: {},
      used: { charlotte: true, onremove: true, intro: { content: "\u672C\u56DE\u5408\u5DF2\u4F7F\u7528\u8FC7$\u70B9\u7684\u724C" } }
    }
  },
  peculv: {
    audio: 2,
    forced: true,
    init(player, skill) {
      player.addSkill(`${skill}_mark`);
      game.addGlobalSkill(`${skill}_ai`);
    },
    onremove(player, skill) {
      player.removeSkill(`${skill}_mark`);
      game.countPlayer((current) => {
        current.removeSkill(`${skill}_mark2`);
      });
      if (!game.hasPlayer((i) => i.hasSkill(skill, null, null, false), true)) {
        game.removeGlobalSkill(`${skill}_ai`);
      }
    },
    trigger: { global: "useCard" },
    filter(event, player) {
      if (event.player !== _status.currentPhase) {
        return false;
      }
      const history = game.getAllGlobalHistory("useCard");
      const index = history.indexOf(event);
      if (index < 1) {
        return false;
      }
      const evt = history[index - 1];
      return get.cardNameLength(evt.card) === get.cardNameLength(event.card) || get.type2(evt.card) === get.type2(event.card);
    },
    async content(event, trigger, player) {
      await player.draw();
      trigger.player.addTempSkill(`${event.name}_mark2`);
      trigger.player.addMark(`${event.name}_mark2`, 1, false);
    },
    group: "peculv_effect",
    subSkill: {
      mark2: { charlotte: true, onremove: true, intro: { content: "\u672C\u56DE\u5408\u5DF2\u89E6\u53D1\u8FC7#\u6B21\u4FC3\u5F8B" } },
      ai: {
        mod: {
          aiOrder(player, card, num) {
            const history = game.getAllGlobalHistory("useCard");
            const index = history.length;
            if (index < 1) {
              return;
            }
            const evt = history[index - 1];
            if (get.itemtype(card) === "card" && (get.type2(card) === get.type2(evt.card) || get.cardNameLength(card) === get.cardNameLength(evt.card)) && game.hasPlayer((current) => {
              return current.hasSkill("peculv") && get.attitude(player, current) > 0;
            })) {
              return num + 114514;
            }
          }
        },
        trigger: {
          player: "dieAfter"
        },
        filter: () => {
          return !game.hasPlayer((i) => i.hasSkill("peculv", null, null, false), true);
        },
        silent: true,
        forceDie: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          game.removeGlobalSkill(event.name);
        }
      },
      effect: {
        forced: true,
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          let num = 0;
          game.countPlayer((current) => {
            num += current.countHistory("useSkill", (evt) => evt.skill === "peculv");
          });
          return num >= 3;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const target = event.targets[0];
          await target.recover();
          await target.draw(2);
        }
      },
      mark: {
        charlotte: true,
        silent: true,
        init(player, skill) {
          const history = game.getAllGlobalHistory("useCard");
          const length = history.length;
          if (!length) {
            return;
          }
          const card = history[length - 1].card;
          player.storage[skill] = card;
          player.markSkill(skill);
          game.broadcastAll(
            (player2, type) => {
              if (player2.marks.peculv_mark) {
                player2.marks.peculv_mark.firstChild.innerHTML = get.translation(type).slice(0, 1);
              }
            },
            player,
            get.type2(card)
          );
        },
        onremove(player, skill) {
          delete player.storage[skill];
        },
        intro: {
          markcount(storage, player) {
            return get.cardNameLength(storage);
          },
          content(storage, player) {
            let str = "";
            str += `<li>\u7C7B\u578B\uFF1A${get.translation(get.type2(storage))}`;
            str += `<br><li>\u724C\u540D\u5B57\u6570\uFF1A${get.cardNameLength(storage)}`;
            return str;
          }
        },
        trigger: { global: "useCard1" },
        async content(event, trigger, player) {
          lib.skill[event.name].init(player, event.name);
        }
      }
    }
  },
  //武则天
  peersheng: {
    audio: 2,
    forced: true,
    locked: false,
    trigger: {
      global: ["gainAfter", "loseAsyncAfter", "phaseEnd"]
    },
    filter(event, player) {
      var _a, _b;
      const target = game.findPlayer((current) => current.getSeatNum() === 1);
      if (!(target == null ? void 0 : target.isIn())) {
        return false;
      }
      if (event.name === "phase") {
        const cards2 = target.getHistory("useCard").filter((evt) => ["basic", "trick"].includes(get.type(evt.card))).flatMap((evt) => get.autoViewAs({ name: evt.card.name, nature: evt.card.nature, isCard: true }, "unsure")).unique();
        return cards2.some((card) => player.hasUseTarget(card)) && event.player == target;
      }
      const cards = (_a = event.getg) == null ? void 0 : _a.call(event, target);
      return ((_b = event.getParent(2)) == null ? void 0 : _b.name) !== "peersheng" && (cards == null ? void 0 : cards.length) > 0;
    },
    async content(event, trigger, player) {
      var _a;
      const target = game.findPlayer((current) => current.getSeatNum() === 1);
      if (trigger.name === "phase") {
        const cards = target.getHistory("useCard").filter((evt) => ["basic", "trick"].includes(get.type(evt.card))).flatMap((evt) => get.autoViewAs({ name: evt.card.name, nature: evt.card.nature, isCard: true }, "unsure"));
        while (true) {
          if (cards.some((card) => player.hasUseTarget(card))) {
            const result = await player.chooseButton({
              createDialog: ["\u4E8C\u5723\uFF1A\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u724C", [cards, "vcard"]],
              filterButton(button, player2) {
                const card = button.link;
                return player2.hasUseTarget(card);
              },
              ai(button) {
                const player2 = get.player();
                const card = button.link;
                if (card.name === "jiu") {
                  return 114514;
                }
                return player2.getUseValue(card);
              }
            }).forResult();
            if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
              const card = result.links[0];
              cards.removeArray(cards.filter((cardx) => cardx.name === card.name));
              await player.chooseUseTarget(card, true, false);
            } else {
              break;
            }
          } else {
            break;
          }
        }
      } else {
        await player.draw({ num: trigger.getg(target).length });
      }
    }
  },
  pelinchao: {
    audio: 2,
    limited: true,
    derivation: "penvdi",
    skillAnimation: true,
    animationColor: "wood",
    trigger: { global: "dieBegin" },
    filter(event, player) {
      const target = game.findPlayer((current) => current.getSeatNum() === 1);
      return event.player === target;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0 || player === event.player;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      if (player === trigger.player) {
        trigger.cancel();
      }
      await player.recoverTo(player.maxHp);
      let evt = _status.event.getParent("phaseUse");
      if (evt && evt.name === "phaseUse") {
        evt.skipped = true;
      }
      evt = event.getParent("phase", true);
      if (evt) {
        if (_status.currentPhase) {
          game.log(_status.currentPhase, "\u7ED3\u675F\u4E86\u56DE\u5408");
        }
        evt.num = evt.phaseList.length;
        evt.goto(11);
      }
      await player.addSkills("penvdi");
      player.insertPhase();
      if (player !== trigger.player && player.identity !== trigger.player.identity && ["identity", "doudizhu", "brawl"].includes(get.mode())) {
        game.broadcastAll(
          (player2, target) => {
            player2.identity = target.identity;
            if (target.isZhu) {
              delete target.isZhu;
            }
            if (player2.identity === "zhu") {
              game.zhu = player2;
            }
            player2.showIdentity();
          },
          player,
          trigger.player
        );
        if (player.identity === "zhu") {
          await event.trigger("zhuUpdate");
        }
      }
    }
  },
  penvdi: {
    audio: 2,
    zhuSkill: true,
    forced: true,
    trigger: {
      global: ["phaseDrawBegin2", "damageBegin3"],
      player: "useCardToPlayer"
    },
    filter(event, player) {
      if (event.name === "useCardToPlayer") {
        return event.target.hasAllHistory("useCard", (evt) => {
          var _a;
          return get.is.damageCard(evt.card) && ((_a = evt.targets) == null ? void 0 : _a.includes(player));
        });
      }
      if (!event.player.hasSex("female")) {
        return false;
      }
      if (event.name === "damage") {
        return game.getGlobalHistory("everything", (evt) => evt.name === "damage" && evt.player === event.player, event).indexOf(event) === 0;
      }
      return !event.numFixed;
    },
    logTarget(event, player) {
      return event.name === "useCardToPlayer" ? event.target : event.player;
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (trigger.name === "useCardToPlayer") {
        if (trigger.getParent().addCount !== false) {
          trigger.getParent().addCount = false;
          const stat = player.getStat("card");
          const name = trigger.card.name;
          if (typeof stat[name] === "number" && stat[name] > 0) {
            stat[name]--;
          }
        }
        const num = player.countAllHistory("useCard", (evt) => {
          var _a;
          return (_a = evt.targets) == null ? void 0 : _a.includes(target);
        }) + target.countAllHistory("useCard", (evt) => {
          var _a;
          return (_a = evt.targets) == null ? void 0 : _a.includes(player);
        });
        if (num > 0) {
          await target.loseMaxHp(num);
        }
      } else if (trigger.name === "damage") {
        trigger.cancel();
      } else {
        trigger.num++;
      }
    },
    mod: {
      cardUsableTarget(card, player, target) {
        if (target.hasAllHistory("useCard", (evt) => {
          var _a;
          return get.is.damageCard(evt.card) && ((_a = evt.targets) == null ? void 0 : _a.includes(player));
        })) {
          return Infinity;
        }
      }
    }
  },
  //PE刘徽
  pejieshu: {
    audio: "dcjieshu",
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        if (get.itemtype(card) === "card" && card.hasGaintag("pejieshu_tag")) {
          return num + 0.1;
        }
      },
      aiValue(player, card, num) {
        if (get.itemtype(card) === "card" && card.hasGaintag("pejieshu_tag")) {
          return num * 1.1;
        }
      },
      aiUseful() {
        return lib.skill.pejieshu.mod.aiValue.apply(this, arguments);
      }
    },
    trigger: { player: "useCardToPlayered" },
    onremove(player, skill) {
      player.removeGaintag(`${skill}_tag`);
    },
    check(event, player) {
      return get.type(event.card) !== "equip";
    },
    filter(event, player) {
      var _a, _b;
      const cards = player.getHistory("lose", (evt) => {
        var _a2;
        return evt.getParent() === event.getParent() && ((_a2 = evt.cards2) == null ? void 0 : _a2.length) && Object.values(evt.gaintag_map).flat().includes("pejieshu_tag");
      }).flatMap((evt) => evt.cards2 || []);
      return (_b = (_a = event.cards) == null ? void 0 : _a.filterInD("od")) == null ? void 0 : _b.some((card) => !cards.includes(card));
    },
    prompt2(event, player) {
      var _a, _b;
      const cards = player.getHistory("lose", (evt) => {
        var _a2;
        return evt.getParent() === event.getParent() && ((_a2 = evt.cards2) == null ? void 0 : _a2.length) && Object.values(evt.gaintag_map).flat().includes("pejieshu_tag");
      }).map((evt) => evt.cards2).reduce((a, b) => b.addArray(a), []);
      return `\u83B7\u5F97${get.translation((_b = (_a = event.cards) == null ? void 0 : _a.filterInD("od")) == null ? void 0 : _b.filter((card) => !cards.includes(card)))}`;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const cardx = player.getHistory("lose", (evt) => {
        var _a2;
        return evt.getParent() === trigger.getParent() && ((_a2 = evt.cards2) == null ? void 0 : _a2.length) && Object.values(evt.gaintag_map).flat().includes("pejieshu_tag");
      }).map((evt) => evt.cards2).reduce((a, b) => b.addArray(a), []);
      const cards = (_b = (_a = trigger.cards) == null ? void 0 : _a.filterInD("od")) == null ? void 0 : _b.filter((card) => !cardx.includes(card));
      const targets = trigger.targets;
      await player.gain({ cards, animate: "gain2", gaintag: ["pejieshu_tag"] });
      player.addTempSkill(`${event.name}_effect2`, "roundStart");
      cards.forEach((card) => {
        player.markAuto(`${event.name}_effect2`, [[card, targets]]);
      });
      player.addTempSkill(`${event.name}_effect`);
      player.markAuto(`${event.name}_effect`, cards);
    },
    subSkill: {
      tag: {},
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          targetInRange(card, player) {
            if ([card].concat(card.cards || []).some((cardx) => get.itemtype(cardx) === "card" && player.getStorage("pejieshu_effect").includes(cardx))) {
              return true;
            }
          }
        }
      },
      effect2: {
        charlotte: true,
        onremove: true,
        //感谢戏佬qwq
        mod: {
          playerEnabled(card, player, target) {
            if ([card].concat(card.cards || []).some((cardx) => get.itemtype(cardx) === "card" && player.getStorage("pejieshu_effect2").some(([cardxx, targets]) => targets.includes(target) && cardx === cardxx))) {
              return false;
            }
          }
        }
      }
    }
  },
  pegeyuan: {
    audio: "dcgeyuan",
    forced: true,
    init(player, skill) {
      player.addSkill(`${skill}_mark`);
    },
    onremove(player, skill) {
      player.removeSkill(`${skill}_mark`);
    },
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      return player.storage.pegeyuan_mark && player.hasHistory("lose", (evt) => {
        var _a;
        return evt.getParent() === event.getParent() && ((_a = evt.cards2) == null ? void 0 : _a.length) && Object.values(evt.gaintag_map).flat().includes("pejieshu_tag");
      });
    },
    async content(event, trigger, player) {
      const target = trigger.target;
      if (get.distance(player, target) !== get.distance(player, player.storage.pegeyuan_mark) && player.hasDiscardableCards(player, "he")) {
        await player.chooseToDiscard({ forced: true, position: "he", selectCard: 2 });
      } else {
        await player.draw({ num: 2 });
      }
      if (!player.getStorage(event.name).some((i) => i[0] === target && i[1] === player.storage.pegeyuan_mark || i[1] === target && i[0] === player.storage.pegeyuan_mark)) {
        player.markAuto(event.name, [[target, player.storage.pegeyuan_mark]]);
      }
    },
    subSkill: {
      mark: {
        charlotte: true,
        silent: true,
        lastDo: true,
        trigger: { player: "useCardToPlayer" },
        intro: {
          content(storage, player) {
            let str = "\u5F53\u524D\u6CA1\u6709\u201C\u5272\u5706\u201D\u76EE\u6807";
            if (player.storage.pegeyuan_mark) {
              str = `\u4E0A\u4E2A\u5272\u5706\u76EE\u6807\u4E3A${get.translation(player.storage.pegeyuan_mark)}`;
            }
            if (player.getStorage("pegeyuan").length) {
              str += "<br>\u5272\u5706\u7EC4\uFF1A";
              for (const i of player.getStorage("pegeyuan")) {
                str += `<li>${get.translation(i)}`;
              }
            }
            return str;
          }
        },
        onremove(player, skill) {
          player.setStorage(skill, false, true);
          player.removeTip(skill);
        },
        filter(event, player) {
          return player.hasHistory("lose", (evt) => {
            var _a;
            return evt.getParent() === event.getParent() && ((_a = evt.cards2) == null ? void 0 : _a.length) && Object.values(evt.gaintag_map).flat().includes("pejieshu_tag");
          });
        },
        async content(event, trigger, player) {
          const target = trigger.target;
          if (!player.storage[event.name]) {
            player.setStorage(event.name, target, true);
            player.addTip(event.name, `${get.translation(event.name)}\uFF1A${get.translation(target)}`);
          } else {
            player.storage[event.name] = false;
            player.removeTip(event.name);
          }
        }
      }
    },
    ai: { combo: "pejieshu" }
  },
  pegusuan: {
    audio: "dcgusuan",
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "purple",
    trigger: { player: "pegeyuanAfter" },
    filter(event, player) {
      const cards = player.getAllHistory("lose", (evt) => {
        var _a, _b;
        return evt.type === "discard" && ((_a = evt.getParent(3)) == null ? void 0 : _a.name) === "pegeyuan" && ((_b = evt.cards2) == null ? void 0 : _b.length);
      }).map((evt) => evt.cards2).reduce((a, b) => b.addArray(a), []);
      return player.getStorage("pegeyuan").length >= 3 && cards.length < 4;
    },
    async content(event, trigger, player) {
      var _a;
      player.awakenSkill(event.name);
      await player.draw(5);
      const targets = game.filterPlayer((current) => current !== player);
      if (!targets.length) {
        return;
      }
      const result = targets.length > 2 ? await player.chooseTarget({
        forced: true,
        prompt: "\u9009\u62E9\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u4E0E\u4F60\u7684\u8DDD\u79BB\u4E92\u4E3A1",
        filterTarget: lib.filter.notMe,
        selectTarget: 2,
        ai(target) {
          return -get.attitude(get.player(), target);
        }
      }).forResult() : { bool: true, targets };
      if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
        const targets2 = result.targets;
        player.line(targets2);
        player.addSkill(`${event.name}_effect`);
        player.markAuto(`${event.name}_effect`, targets2);
        targets2.forEach((target) => {
          target.addSkill(`${event.name}_effect`);
          target.markAuto(`${event.name}_effect`, [player]);
        });
        player.addSkill(`${event.name}_effect2`);
      }
    },
    ai: { combo: ["pejieshu", "pegeyuan"] },
    subSkill: {
      effect: {
        intro: { content: "\u4E0E$\u8DDD\u79BB\u4E92\u4E3A1" },
        mod: {
          globalFrom(from, to) {
            if (from.getStorage("pegusuan_effect").includes(to)) {
              return -Infinity;
            }
          }
        }
      },
      effect2: {
        mod: {
          cardUsableTarget(card, player, target) {
            if (get.distance(player, target) <= 1) {
              return Infinity;
            }
          }
        }
      }
    }
  },
  //白起
  pewuan: {
    audio: 2,
    forced: true,
    trigger: { source: "damageSource" },
    logTarget: "player",
    filter(event, player) {
      return event.num > 0;
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.addSkill(`${event.name}_dam`);
      player.addMark(`${event.name}_dam`, 1, false);
      player.markAuto(`${event.name}_dam2`, [target]);
      target.addTempSkill(`${event.name}_fengyin`);
    },
    subSkill: {
      dam: {
        audio: "pewuan",
        charlotte: true,
        forced: true,
        onremove: true,
        mod: {
          targetInRange(card, player, target) {
            if (player.getStorage("pewuan_dam2").includes(target)) {
              return true;
            }
          },
          cardUsableTarget(card, player, target) {
            if (player.getStorage("pewuan_dam2").includes(target)) {
              return Infinity;
            }
          }
        },
        intro: {
          content(storage, player) {
            let str = `<li>\u9020\u6210\u4F24\u5BB3+${storage}`;
            if (player.getStorage("pewuan_dam2").length) {
              str += `<li>\u5BF9${get.translation(player.getStorage("pewuan_dam2"))}\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u4E0E\u6B21\u6570\u9650\u5236`;
            }
            return str;
          }
        },
        trigger: {
          source: "damageBegin2",
          player: "useCard1"
        },
        filter(event, player) {
          var _a;
          return event.name === "damage" || event.addCount !== false && ((_a = event.targets) == null ? void 0 : _a.some((target) => player.getStorage("pewuan_dam2").includes(target)));
        },
        async content(event, trigger, player) {
          if (trigger.name === "damage") {
            trigger.num += player.countMark(event.name);
          } else {
            trigger.addCount = false;
            const stat = player.getStat("card");
            const name = trigger.card.name;
            if (typeof stat[name] === "number" && stat[name] > 0) {
              stat[name]--;
            }
          }
        }
      },
      fengyin: {
        charlotte: true,
        inherit: "fengyin"
      }
    }
  },
  peshashen: {
    audio: 2,
    forced: true,
    trigger: { source: "dying" },
    logTarget: "player",
    filter(event, player) {
      return player !== event.player;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await event.targets[0].die(trigger);
      player.when({ global: ["phaseAfter", "phaseBefore"] }).step(async (event2, trigger2, player2) => {
        player2.removeSkill(event2.name);
        if (event2.triggername === "phaseAfter") {
          player2.insertPhase();
        }
      });
    }
  },
  //花木兰
  perongbian: {
    audio: 2,
    forced: true,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return get.type(event.card) === "equip";
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      _status.characterlist.randomSort();
      const list = _status.characterlist.filter((character) => get.character(character, 0) === "female");
      if (!list.length) {
        player.popup("\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u6B66\u5C06\u724C");
        return;
      }
      const name = list.randomGet();
      get.info(event.name).addVisitors([name], player);
      const skills2 = get.character(name).skills.filter((skill) => !player.hasSkill(skill, null, null, false));
      if (skills2.length) {
        const list2 = skills2.map((skill) => [
          skill,
          html`
						<div class="popup text" style="width:calc(100% - 10px);display:inline-block">
							<div class="skill">【${get.translation(skill)}】</div>
							<div>${lib.translate[`${skill}_info`]}</div>
						</div>
					`
        ]);
        const result = await player.chooseButton({
          forced: true,
          createDialog: ["\u620E\u5F01\uFF1A\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD", [list2, "textbutton"]],
          ai(button) {
            return 1 + Math.random();
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
          const skill = result.links[0];
          const skills3 = (_c = (_b = player.additionalSkills) == null ? void 0 : _b[event.name]) != null ? _c : [];
          await player.addAdditionalSkills(event.name, skills3.concat([skill]));
          lib.card[`huashen_card_${name}`].skills.push(skill);
        }
      }
    },
    onremove(player, skill) {
      if (player.getStorage(skill).length) {
        get.info(skill).removeVisitors(player.getStorage(skill), player);
      }
    },
    addVisitors(characters, player) {
      _status.characterlist.removeArray(characters);
      game.log(player, "\u5C06", `#y${get.translation(characters)}`, "\u52A0\u5165\u4E86", "#g\u201C\u620E\u5F01\u201D");
      game.broadcastAll(
        (player2, characters2) => {
          player2.tempname.addArray(characters2);
          player2.$draw(
            characters2.map((name) => {
              const cardname = `huashen_card_${name}`;
              lib.card[cardname] = {
                fullimage: true,
                image: `character:${name}`,
                skills: []
              };
              lib.translate[cardname] = get.rawName2(name);
              return game.createCard(cardname, " ", " ");
            }),
            "nobroadcast"
          );
        },
        player,
        characters
      );
      player.markAuto("perongbian", characters);
    },
    removeVisitors(characters, player) {
      var _a;
      if (Array.isArray(player.tempname)) {
        game.broadcastAll((player2, characters2) => player2.tempname.removeArray(characters2), player, characters);
      }
      player.unmarkAuto("perongbian", characters);
      _status.characterlist.addArray(characters);
      game.log(player, "\u79FB\u53BB\u4E86", `#y${get.translation(characters)}`);
      for (const character of characters) {
        const skills2 = (_a = lib.card[`huashen_card_${character}`]) == null ? void 0 : _a.skills;
        if (skills2 == null ? void 0 : skills2.length) {
          player.removeSkills(skills2);
        }
      }
    },
    intro: {
      name: "\u620E\u5F01",
      mark(dialog, storage, player) {
        if (!storage || !storage.length) {
          return "\u5F53\u524D\u6CA1\u6709\u5973\u5C06\u724C";
        }
        dialog.addSmall([storage, "character"]);
      }
    }
  },
  peliezhan: {
    audio: 2,
    enable: ["chooseToUse"],
    filter(event, player) {
      if (!player.getStorage("perongbian").length) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0])) {
          return false;
        }
        return event.filterCard(
          get.autoViewAs(
            {
              name: info[2],
              nature: info[3],
              storage: { peliezhan: true }
            },
            "unsure"
          ),
          player,
          event
        );
      }).length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (!["basic", "trick"].includes(info[0])) {
            return false;
          }
          return event.filterCard(
            get.autoViewAs(
              {
                name: info[2],
                nature: info[3],
                storage: { peliezhan: true }
              },
              "unsure"
            ),
            player,
            event
          );
        });
        return ui.create.dialog("\u70C8\u77BB", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2],
            storage: { peliezhan: true }
          },
          player,
          _status.event.getParent()
        );
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u5973\u5C06\u724C\u5F53\u505A${get.translation(links[0][3] || "")}${get.translation(links[0][2])}\u4F7F\u7528`;
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { peliezhan: true }
          },
          selectCard: -1,
          filterCard: () => false,
          popname: true,
          log: false,
          manualConfirm: true,
          async precontent(event, trigger, player2) {
            var _a;
            event.getParent().addCount = false;
            const characters = player2.getStorage("perongbian").slice(0);
            const result = characters.length > 1 ? await player2.chooseButton({
              createDialog: ["\u70C8\u77BB\uFF1A\u9009\u62E9\u4E00\u5F20\u5973\u5C06\u724C", [characters, "character"]],
              forced: true,
              ai(button) {
                return 1 + Math.random();
              }
            }).forResult() : { bool: true, links: characters };
            if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
              player2.logSkill("peliezhan");
              get.info("perongbian").removeVisitors(result.links, player2);
              player2.when("useCardAfter").filter((evt) => evt.getParent() === event.getParent()).step(async (event2, trigger2, player3) => {
                await player3.draw({ num: 2 });
              });
            }
          }
        };
      }
    },
    hiddenCard(player, name) {
      if (!["trick", "basic"].includes(get.type(name))) {
        return false;
      }
      return player.getStorage("perongbian").length;
    },
    locked: false,
    mod: {
      cardUsable(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.peliezhan) {
          return Infinity;
        }
      },
      targetInRange(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.peliezhan) {
          return true;
        }
      }
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.getStorage("perongbian").length) {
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
    subSkill: { backup: {} }
  },
  petijun: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => get.info("petijun").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target.hasSex("male") && target.hasGainableCards(player, "e");
    },
    async content(event, trigger, player) {
      const { target } = event;
      player.awakenSkill(event.name);
      const cards = target.getGainableCards(player, "e");
      await player.gain({
        cards,
        source: target,
        animate: "giveAuto",
        bySelf: true
      });
      await player.recoverTo(player.maxHp);
      await target.recoverTo(target.maxHp);
      player.addSkill(`${event.name}_die`);
      player.markAuto(`${event.name}_die`, [target]);
    },
    ai: {
      order: 13,
      result: {
        player: 1,
        target(player, target) {
          if (game.hasPlayer((current) => get.attitude(current, player) < 0 && current.hasGainableCards(player, "e") && current.getDamagedHp() < 2)) {
            return -target.countGainableCards(player, "e") / Math.min(1, target.getDamagedHp());
          }
          return target.countGainableCards(player, "e");
        }
      }
    },
    subSkill: {
      die: {
        forced: true,
        charlotte: true,
        onremove: true,
        audio: "petijun",
        mark: true,
        intro: { content: "\u6740\u6B7B$\u5916\u7684\u89D2\u8272\u540E\u91CD\u7F6E\u6B64\u6280\u80FD" },
        trigger: { source: "dieEnd" },
        filter(event, player) {
          return !player.getStorage("petijun_die").includes(event.player) && player.awakenedSkills.includes("petijun");
        },
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          player.restoreSkill("petijun");
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u66FF\u541B\u3011");
        }
      }
    }
  },
  //杨玉环
  peyichuan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => current !== player);
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog(get.prompt2("peyichuan"), "hidden");
      },
      chooseControl(event, player) {
        return ["basic", "trick", "equip", "cancel2"];
      },
      check(event, player) {
        return "basic";
      },
      backup(result, player) {
        return {
          audio: "peyichuan",
          control: result.control,
          async content(event, trigger, player2) {
            var _a;
            const { control: type } = get.info(event.name);
            const targets = game.filterPlayer((current) => current !== player2).sortBySeat();
            player2.line(targets);
            const map = await game.chooseAnyOL(targets, get.info("peyichuan").chooseToGive, [player2, type]).forResult();
            if (!map.size) {
              return;
            }
            const cards = [];
            let num = 0;
            const gainMax = [];
            for (const target of Array.from(map.keys())) {
              const result2 = map.get(target);
              if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length)) {
                cards.addArray(result2.cards);
                if (result2.cards.length >= num) {
                  if (result2.cards.length > num) {
                    num = result2.cards.length;
                    gainMax.length = 0;
                  }
                  gainMax.push(target);
                }
              } else {
                target.addSkill("peyichuan_direct");
              }
            }
            if (cards.length) {
              await player2.gain({
                cards,
                animate: "giveAuto"
              });
            }
            const next = game.createEvent("PeyichuanAfter", false);
            next.player = player2;
            next.targets = gainMax;
            next.setContent("emptyEvent");
          }
        };
      }
    },
    chooseToGive(target, player, type) {
      const next = target.chooseCard({
        prompt: `\u9A7F\u4F20\uFF1A\u662F\u5426\u4EA4\u7ED9${get.translation(player)}\u4EFB\u610F\u5F20${get.translation(type)}\u724C`,
        position: "he",
        filterCard(card) {
          return get.type2(card) === get.event().type;
        },
        selectCard: [1, Infinity],
        allowChooseAll: true
      });
      next.set("type", type);
      next.set("att", get.attitude(target, player));
      next.set("ai", (card) => {
        const { att, player: player2 } = get.event();
        if (att > 0) {
          return 15 - get.value(card);
        }
        if (!player2.hasSkill("peyichuan_direct")) {
          return 5 - get.value(card);
        }
        return 0;
      });
      return next;
    },
    ai: {
      order: 9,
      result: {
        player: 1
      }
    },
    subSkill: {
      backup: {},
      direct: {
        silent: true,
        charlotte: true,
        mark: true,
        intro: {
          content: "\u4E0D\u80FD\u54CD\u5E941\u53F7\u4F4D\u4F7F\u7528\u7684\u724C"
        },
        trigger: { global: "useCard" },
        filter(event, player) {
          return event.player.getSeatNum() === 1;
        },
        async content(event, trigger, player) {
          trigger.directHit.add(player);
        }
      }
    }
  },
  pexiuhua: {
    audio: 2,
    forced: true,
    trigger: {
      player: ["gainAfter", "PeyichuanAfter"],
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a;
      if (event.name === "PeyichuanAfter") {
        return ((_a = event.targets) == null ? void 0 : _a.length) > 0;
      }
      return game.hasPlayer((current) => {
        var _a2, _b, _c;
        if (current === player) {
          return false;
        }
        return (_c = (_b = (_a2 = event.getl) == null ? void 0 : _a2.call(event, current)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.some((card) => {
          var _a3, _b2;
          return (_b2 = (_a3 = event.getg) == null ? void 0 : _a3.call(event, player)) == null ? void 0 : _b2.includes(card);
        });
      });
    },
    getIndex(event, player) {
      if (event.name === "PeyichuanAfter") {
        return 1;
      }
      if (event.name === "loseAsync" && event.type !== "gain") {
        return [];
      }
      return game.filterPlayer((current) => {
        var _a, _b, _c;
        if (current === player) {
          return false;
        }
        return (_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, current)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.some((card) => {
          var _a2, _b2;
          return (_b2 = (_a2 = event.getg) == null ? void 0 : _a2.call(event, player)) == null ? void 0 : _b2.includes(card);
        });
      });
    },
    logTarget(event, player, name, target) {
      if (event.name === "PeyichuanAfter") {
        return event.targets.sortBySeat();
      }
      return target;
    },
    async content(event, trigger, player) {
      if (trigger.name === "PeyichuanAfter") {
        await game.doAsyncInOrder(trigger.targets.concat([player]), async (target) => {
          await target.recover();
          await target.draw({ num: 3 });
        });
      } else {
        const target = event.targets[0];
        const num = trigger.getl(target).cards2.filter((card) => trigger.getg(player)).length;
        if (num > 0) {
          await target.draw({ num });
        }
      }
    }
  },
  //夏侯岚
  pexunji: {
    audio: 2,
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a, _b;
      if (player !== _status.currentPhase || !((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length)) {
        return false;
      }
      return lib.phaseName.some(
        (phase) => player.getHistory("gain", (evt) => evt.getParent(phase) === event.getParent(phase)).map((evt) => event.name === "gain" ? evt : evt.getParent()).indexOf(event) === 0
      );
    },
    async cost(event, trigger, player) {
      var _a;
      const list = get.inpileVCardList((info) => {
        if (info[0] !== "basic") {
          return false;
        }
        return player.hasUseTarget(
          get.autoViewAs(
            {
              name: info[2],
              nature: info[3]
            },
            "unsure"
          ),
          false,
          false
        );
      });
      const result = await player.chooseButton({
        createDialog: ["\u8FC5\u51FB\uFF1A\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C", [list, "vcard"]],
        ai(button) {
          return get.player().getUseValue({
            name: button.link[2],
            nature: button.link[3]
          });
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        event.result = {
          bool: true,
          cost_data: result.links
        };
      }
    },
    async content(event, trigger, player) {
      const { cost_data: links } = event;
      await player.chooseUseTarget(
        get.autoViewAs(
          {
            name: links[0][2],
            nature: links[0][3]
          },
          "unsure"
        ),
        true,
        false,
        "nodistance"
      ).set("oncard", () => {
        const event2 = _status.event;
        event2.directHit.addArray(game.players);
      });
    }
  },
  peshuangfeng: {
    audio: 2,
    derivation: ["peguiren", "peyichi"],
    trigger: { player: "phaseBegin" },
    async cost(event, trigger, player) {
      const result = await player.chooseControl({
        controls: ["phaseDraw", "phaseUse", "cancel2"],
        prompt: "\u53CC\u950B\uFF1A\u5C06\u672C\u56DE\u5408\u6240\u6709\u9636\u6BB5\u6539\u4E3A\u4E00\u4E2A\u9636\u6BB5",
        ai() {
          const { controls, player: player2 } = get.event();
          if (!player2.hasCard((card) => get.is.damageCard(card) && player2.hasUseTarget(card, false, false), "hs")) {
            controls.remove("phaseUse");
          }
          return controls.slice(0).remove("cancel2").randomGet();
        }
      }).forResult();
      if (typeof (result == null ? void 0 : result.control) === "string" && result.control !== "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    async content(event, trigger, player) {
      const { cost_data: phase } = event;
      let num = 0;
      while (true) {
        if (trigger.phaseList[num]) {
          trigger.phaseList[num] = `${phase}|${event.name}`;
        } else {
          break;
        }
        num++;
      }
      player.addTempSkills(phase === "phaseDraw" ? "peyichi" : "peguiren");
    }
  },
  peguiren: {
    audio: 2,
    forced: true,
    locked: false,
    trigger: { source: "damageSource" },
    async content(event, trigger, player) {
      var _a;
      player.addTempSkill(`${event.name}_effect`, "phaseAnyAfter");
      const result = await player.chooseTarget({
        prompt: "\u5F52\u5203\uFF1A\u9009\u62E9\u4E00\u540D\u89D2\u8272\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C",
        forced: true,
        ai(target) {
          const player2 = get.player();
          return get.effect(target, { name: "draw" }, player2, player2);
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
        const target = result.targets[0];
        player.line(target);
        await game.asyncDraw([player, target]);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mark: true,
        intro: { content: "\u672C\u9636\u6BB5\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236" },
        mod: {
          cardUsable: () => Infinity
        }
      }
    }
  },
  peyichi: {
    audio: 2,
    trigger: { player: "phaseDrawEnd" },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && current.isDamaged());
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B",
        filterTarget(card, player2, target) {
          return target !== player2 && target.isDamaged();
        },
        ai(target) {
          const player2 = get.player();
          return get.recoverEffect(target, player2, player2);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      await event.targets[0].recover();
    }
  },
  //天策上将-李世民
  pepozhen: {
    audio: 2,
    persevereSkill: true,
    forced: true,
    locked: false,
    trigger: { source: "damageSource" },
    filter(event, player) {
      const target = event.player;
      if (player === target || !(target == null ? void 0 : target.isIn())) {
        return false;
      }
      if (!target.getStorage("pepozhen_used").includes("\u9009\u9879\u4E00") && !player.getStorage("pepozhen_use").includes(target)) {
        return true;
      }
      if (!target.getStorage("pepozhen_used").includes("\u9009\u9879\u4E8C") && target.hasGainableCards(player, "hej")) {
        return true;
      }
      if (!target.getStorage("pepozhen_used").includes("\u9009\u9879\u4E09")) {
        return true;
      }
      return false;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      const list = [];
      const choiceList = [`\u4EE4${get.translation(player)}\u5BF9\u4F60\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236`, `\u4EA4\u7ED9${get.translation(player)}\u4E00\u4E2A\u533A\u57DF\u5185\u7684\u6240\u6709\u724C`, "\u4F53\u529B\u4E0A\u9650\u8C03\u6574\u4E3A1\u4E14\u5931\u53BB\u6240\u6709\u6280\u80FD"];
      if (!target.getStorage("pepozhen_used").includes("\u9009\u9879\u4E00") && !player.getStorage("pepozhen_use").includes(target)) {
        list.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      }
      if (!target.getStorage("pepozhen_used").includes("\u9009\u9879\u4E8C") && target.hasGainableCards(player, "hej")) {
        list.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      if (!target.getStorage("pepozhen_used").includes("\u9009\u9879\u4E09")) {
        list.push("\u9009\u9879\u4E09");
      } else {
        choiceList[2] = `<span style="opacity:0.5">${choiceList[2]}</span>`;
      }
      if (list.length) {
        let result;
        result = list.length > 1 ? await target.chooseControl({
          prompt: `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u7834\u9635\u3011\uFF0C\u8BF7\u9009\u62E9\u4E00\u9879`,
          choiceList,
          controls: list,
          ai() {
            const { controls, player: player2, source } = get.event();
            if (get.attitude(player2, source) > 0) {
              if (controls.includes("\u9009\u9879\u4E8C")) {
                return "\u9009\u9879\u4E8C";
              } else if (controls.includes("\u9009\u9879\u4E00")) {
                return "\u9009\u9879\u4E00";
              }
            }
            if (controls.includes("\u9009\u9879\u4E00")) {
              return "\u9009\u9879\u4E00";
            } else if (controls.includes("\u9009\u9879\u4E8C")) {
              return "\u9009\u9879\u4E8C";
            }
            return controls.slice(0).randomGet();
          }
        }).set("source", player).forResult() : { control: list[0] };
        if (typeof (result == null ? void 0 : result.control) === "string") {
          const control = result.control;
          target.addTempSkill(`${event.name}_used`);
          target.markAuto(`${event.name}_used`, [control]);
          if (control === "\u9009\u9879\u4E00") {
            player.addSkill(`${event.name}_use`);
            player.markAuto(`${event.name}_use`, [target]);
          } else if (control === "\u9009\u9879\u4E8C") {
            const map = { h: "\u624B\u724C\u533A", e: "\u88C5\u5907\u533A", j: "\u5224\u5B9A\u533A" };
            const pos = ["h", "e", "j"].filter((i) => target.countGainableCards(player, i));
            if (pos.length) {
              result = pos.length > 1 ? await target.chooseControl({
                controls: pos.map((i) => map[i]),
                prompt: `\u9009\u62E9\u4E00\u4E2A\u533A\u57DF\u5185\u7684\u6240\u6709\u724C\u4EA4\u7ED9${get.translation(player)}`,
                ai() {
                  const { player: player2, source, controls } = get.event();
                  if (get.attitude(player2, source) > 0) {
                    if (controls.includes("h") && player2.countGainableCards(source, "h") > 3) {
                      return "h";
                    }
                  }
                  if (controls.includes("j")) {
                    return "j";
                  }
                  if (controls.includes("e") && player2.countGainableCards(source, "e") < 3) {
                    return "e";
                  }
                  return controls.slice(0).randomGet();
                }
              }).set("source", player).forResult() : { control: pos[0] };
              const reverseMap = Object.fromEntries(Object.entries(map).map(([k, v]) => [v, k]));
              const cards = target.getGainableCards(player, reverseMap[result.control]);
              if (cards == null ? void 0 : cards.length) {
                await target.give(cards, player);
              }
            }
          } else {
            if (target.maxHp > 1) {
              await target.loseMaxHp(target.maxHp - 1);
            } else if (target.maxHp < 1) {
              await target.gainMaxHp(1 - target.maxHp);
            }
            await target.removeSkills(
              target.getSkills(null, false, false).filter((skill) => {
                const info = get.info(skill);
                return info && !info.charlotte;
              })
            );
          }
        }
      }
    },
    subSkill: {
      used: { charlotte: true, onremove: true },
      use: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5BF9$\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236" },
        mod: {
          targetInRange(card, player, target) {
            if (player.getStorage("pepozhen_use").includes(target)) {
              return true;
            }
          },
          cardUsableTarget(card, player, target) {
            if (player.getStorage("pepozhen_use").includes(target)) {
              return Infinity;
            }
          }
        }
      }
    }
  },
  petaoge: {
    audio: 2,
    enable: ["chooseToUse"],
    filter(event, player) {
      if (!["basic", "trick"].some((type) => player.hasCard((card) => get.type2(card) === type, "he") && !player.getStorage("petaoge_used").includes(type))) {
        return false;
      }
      return get.inpileVCardList((info) => {
        const types = ["basic", "trick"].removeArray(player.getStorage("petaoge_used"));
        if (!types.includes(get.type2(info[2]))) {
          return false;
        }
        return event.filterCard(
          get.autoViewAs(
            {
              name: info[2],
              nature: info[3]
            },
            "unsure"
          ),
          player,
          event
        );
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          const types = ["basic", "trick"].removeArray(player.getStorage("petaoge_used")).filter((i) => player.hasCard((card) => get.type2(card) === i, "he"));
          if (!types.includes(get.type2(info[2]))) {
            return false;
          }
          return event.filterCard(
            get.autoViewAs(
              {
                name: info[2],
                nature: info[3]
              },
              "unsure"
            ),
            player,
            event
          );
        });
        return ui.create.dialog("\u97EC\u6208", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2]
          },
          player,
          _status.event.getParent()
        );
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
          link: links[0][2],
          filterCard(card) {
            return get.type2(card) === get.type2(lib.skill.petaoge_backup.link);
          },
          audio: "petaoge",
          popname: true,
          check(card) {
            return 8 - get.value(card);
          },
          position: "he",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("petaoge");
            player2.addTempSkill("petaoge_used");
            player2.markAuto("petaoge_used", [get.type2(event.result.card)]);
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u724C\u5F53\u505A${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name) || !player.countCards("he")) {
        return false;
      }
      const type = get.type2(name);
      return ["basic", "trick"].removeArray(player.getStorage("petaoge_used")).includes(type);
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.countCards("he") || player.getStorage("petaoge_used").includes("basic")) {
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
      used: { charlotte: true, onremove: true }
    }
  },
  pezhenguan: {
    audio: 2,
    zhuSkill: true,
    forced: true,
    locked: false,
    trigger: {
      global: ["roundStart", "roundEnd"]
    },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player);
    },
    async content(event, trigger, player) {
      var _a;
      const groups = game.filterPlayer((current) => current !== player).sortBySeat().map((current) => current.group).unique();
      while (groups.length) {
        const group = groups.shift();
        if (game.hasPlayer((current) => current !== player && current.group === group)) {
          const result = game.countPlayer((current) => current !== player && current.group === group) > 1 ? await player.chooseTarget({
            prompt2: `\u8D1E\u89C2\uFF1A\u4EE4\u4E00\u540D${get.translation(group)}\u52BF\u529B\u7684\u5176\u4ED6\u89D2\u8272\u6478\u4E00\u5F20\u724C`,
            filterTarget(card, player2, target) {
              return target !== player2 && target.group === group;
            },
            forced: true,
            ai(target) {
              return get.attitude(get.player(), target);
            }
          }).forResult() : { bool: true, targets: game.filterPlayer((current) => current !== player && current.group === group) };
          if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
            const target = result.targets[0];
            player.line(target);
            await target.draw({ num: 1 });
          }
        }
      }
      const num = game.countGroup();
      await player.draw({ num });
    }
  },
  //e郭照
  pepianchong: {
    audio: "pianchong",
    trigger: { player: "phaseDrawBegin1" },
    check(event, player) {
      return true;
    },
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      const card = get.bottomCards();
      const next = player.gain(card, "gain2");
      next.gaintag.add(`${event.name}_effect`);
      await next;
      await player.draw();
      trigger.changeToZero();
      player.addTempSkill("pepianchong_effect", { player: "phaseBegin" });
    },
    subSkill: {
      effect: {
        audio: "pepianchong",
        trigger: {
          player: ["loseAfter"],
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        forced: true,
        charlotte: true,
        getIndex(event, player) {
          var _a;
          return ((_a = event.getl) == null ? void 0 : _a.call(event, player).hs.map((card) => card.cardid)) || [];
        },
        async content(event, trigger, player) {
          var _a, _b;
          let next;
          const evt = trigger.getl(player);
          if ((_b = (_a = evt.gaintag_map) == null ? void 0 : _a[event.indexedData]) == null ? void 0 : _b.includes(event.name)) {
            next = player.draw("nodelay");
          } else {
            next = player.gain(get.bottomCards(), "gain2", false);
            next.gaintag.add(event.name);
          }
          await next;
        },
        ai: {
          noh: true
        }
      }
    }
  },
  pezunwei: {
    audio: "zunwei",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      const filter = (index) => {
        const target = game.findPlayer((current) => current[`isMax${["Handcard", "Equip", "Hp"][index]}`]());
        if (!target || target === player || player.getStorage("pezunwei_used").includes(index)) {
          return false;
        }
        const count = (current) => [current.countCards("h"), current.countCards("e"), current.getHp()][index];
        return count(target) > count(player);
      };
      return [0, 1, 2].some(filter);
    },
    chooseButton: {
      dialog(event, player) {
        const list = ["\u5C06\u624B\u724C\u6478\u81F3\u5168\u573A\u6700\u591A", "\u968F\u673A\u4F7F\u7528\u724C\u5806\u4E2D\u7684\u88C5\u5907\u724C\uFF0C\u76F4\u81F3\u4F60\u7684\u88C5\u5907\u533A\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A", "\u5C06\u4F53\u529B\u56DE\u590D\u81F3\u5168\u573A\u6700\u591A"];
        const choiceList = ui.create.dialog("\u5C0A\u4F4D\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879", "forcebutton", "hidden");
        choiceList.add([
          list.map((item, i) => {
            if (player.getStorage("pezunwei_used").includes(i)) {
              item = `<span style="text-decoration: line-through;">${item}</span>`;
            }
            return [i, item];
          }),
          "textbutton"
        ]);
        return choiceList;
      },
      check(button) {
        const player = get.player();
        const target = game.findPlayer((current) => current[`isMax${["Handcard", "Equip", "Hp"][button.link]}`]());
        if (!target || target === player) {
          return 0;
        }
        const count = (current) => [current.countCards("h"), current.countCards("e"), current.getHp()][button.link];
        return (count(target) - count(player)) * button.link;
      },
      filter(button) {
        const player = get.player();
        const filter = (index) => {
          const target = game.findPlayer((current) => current[`isMax${["Handcard", "Equip", "Hp"][index]}`]());
          if (!target || target === player || player.getStorage("pezunwei_used").includes(index)) {
            return false;
          }
          const count = (current) => [current.countCards("h"), current.countCards("e"), current.getHp()][index];
          return count(target) > count(player);
        };
        return filter(button.link);
      },
      backup(links) {
        return {
          index: links[0],
          async content(event, trigger, player) {
            const { index } = get.info(event.name);
            player.addSkill("pezunwei_used");
            player.markAuto("pezunwei_used", index);
            switch (index) {
              case 0: {
                const target = game.findPlayer((current) => current.isMaxHandcard());
                if (target) {
                  await player.drawTo(target.countCards("h"));
                }
                break;
              }
              case 1: {
                do {
                  const card = get.cardPile2((card2) => get.type(card2) === "equip" && player.canUse(card2, player) && player.canEquip(card2));
                  if (card) {
                    const next = player.chooseUseTarget(card, true);
                    next.nopopup = true;
                    await next;
                  } else {
                    break;
                  }
                } while (!player.isMaxEquip() && [1, 2, 3, 4, 5].some((i) => player.hasEmptySlot(i)));
                break;
              }
              case 2: {
                const target = game.findPlayer((current) => current.isMaxHp());
                if (target) {
                  await player.recoverTo(target.getHp());
                }
                break;
              }
            }
          }
        };
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          const value = (index2) => {
            const target2 = game.findPlayer((current) => current[`isMax${["Handcard", "Equip", "Hp"][index2]}`]());
            if (!target2 || target2 === player || player.getStorage("pezunwei_used").includes(index2)) {
              return 0;
            }
            const count = (current) => [current.countCards("h"), current.countCards("e"), current.getHp()][index2];
            return (count(target2) - count(player)) * index2;
          };
          const index = [0, 1, 2].maxBy(value);
          if (value(index) > 3) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      backup: {},
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //线下官盗E系列10-侠曹丕
  //史阿你看看你教了个什么东西
  peqinyi: {
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    filter(event, player, name) {
      const evt = name === "damageSource" ? "sourceDamage" : "damage";
      return player.getHistory(evt).indexOf(event) === 0 && get.info("peqinyi").getList(player).length > 0;
    },
    getList(player) {
      const list = get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0]) || player.getStorage("peqinyi").includes(info[2])) {
          return false;
        }
        const card = new lib.element.VCard({ name: info[2], nature: info[3], isCard: true });
        return player.hasUseTarget(card) || get.info(card).notarget && lib.filter.cardEnabled(card, player);
      });
      return list;
    },
    async cost(event, trigger, player) {
      const list = get.info(event.skill).getList(player);
      if (!list.length) {
        event.result = { bool: false };
        return;
      }
      const { links } = await player.chooseButton(["\u52E4\u827A\uFF1A\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u672A\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF1F", [list, "vcard"]]).set("ai", (button) => {
        const { link } = button;
        return get.player().getUseValue(new lib.element.VCard({ name: link[2], nature: link[3] })) + 1;
      }).forResult();
      event.result = {
        bool: (links == null ? void 0 : links.length) ? true : false,
        cost_data: links
      };
    },
    async content(event, trigger, player) {
      const [[taofen, lulu, name, nature]] = event.cost_data;
      const card = new lib.element.VCard({ name, nature, isCard: true });
      if (player.hasUseTarget(card) || get.info(card).notarget && lib.filter.cardEnabled(card, player)) {
        player.markAuto("peqinyi", name);
        await player.chooseUseTarget(`${get.translation(event.name)}\uFF1A\u8BF7\u9009\u62E9${get.translation(card)}\u7684\u76EE\u6807`, card, true, false);
      }
    },
    marktext: "\u827A",
    intro: { content: "\u5DF2\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7$" }
  },
  //武鹿可以直接撕了
  pejixin: {
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      const name = event.card.name;
      return name && player.getAllHistory("useCard", (evt) => evt.card.name === event.card.name).indexOf(event) === 0;
    },
    //妈妈再也不用担心我一不小心就摸空牌堆辣！
    frequent(event, player) {
      const num = ui.cardPile.childElementCount + ui.discardPile.childElementCount;
      const num2 = player.getRoundHistory("useSkill", (evt) => evt.skill === "pejixin").length + 1;
      return num > num2;
    },
    async content(event, trigger, player) {
      const skill = "pejixin_count";
      player.addTempSkill(skill, "roundStart");
      player.addMark(skill, 1, false);
      const num = player.countMark(skill);
      const result = player.draw(num);
      result.gaintag.add("pejixin_effect");
      const cards = await result.forResult().cards;
      await player.showCards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u6280\u65B0\u3011`, cards);
      player.addSkill("pejixin_effect");
    },
    init(player, skill) {
      player.addSkill("pejixin_mark");
      const num1 = player.getAllHistory("useCard").map((evt) => evt.card.name).unique();
      const num2 = player.getRoundHistory("useSkill", (evt) => evt.skill === skill).length;
      if (num1 > 0) {
        player.setStorage(`${skill}_mark`, num1, true);
      }
      if (num2 > 0) {
        player.setStorage(`${skill}_count`, num2, true);
      }
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeSkill(`${skill}_mark`);
      player.removeSkill(`${skill}_count`);
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        trigger: { player: "useCard1" },
        forced: true,
        silent: true,
        async content(event, trigger, player) {
          player.markAuto(event.name, [trigger.card.name]);
        },
        marktext: "\u65B0",
        intro: { content: "\u672C\u5C40\u6E38\u620F\u5DF2\u4F7F\u7528\u724C\u540D\uFF1A$" }
      },
      count: {
        charlotte: true,
        onremove: true,
        mark: true,
        marktext: "\u6280",
        intro: { content: "\u672C\u8F6E\u5DF2\u53D1\u52A8\u8FC7$\u6B21\u3016\u6280\u65B0\u3017" }
      },
      effect: {
        charlotte: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        trigger: { player: "useCard0" },
        filter(event, player) {
          if (event.addCount === false) {
            return false;
          }
          return player.hasHistory("lose", (evt) => {
            if (evt.getParent() !== event) {
              return false;
            }
            return Object.values(evt.gaintag_map).flat().includes("pejixin_effect");
          });
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          trigger.addCount = false;
          const stat = player.getStat().card;
          const name = trigger.card.name;
          if (typeof stat[name] === "number") {
            stat[name]--;
          }
        },
        mod: {
          targetInRange(card, player, target) {
            var _a;
            if (get.number(card) === "unsure" || ((_a = card.cards) == null ? void 0 : _a.every((card2) => card2.hasGaintag("pejixin_effect")))) {
              return true;
            }
          },
          cardUsable(card, player, num) {
            var _a;
            if (get.number(card) === "unsure" || ((_a = card.cards) == null ? void 0 : _a.every((card2) => card2.hasGaintag("pejixin_effect")))) {
              return Infinity;
            }
          },
          ignoredHandcard(card, player) {
            if (card.hasGaintag("pejixin_effect")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name === "phaseDiscard" && card.hasGaintag("pejixin_effect")) {
              return false;
            }
          }
        }
      }
    }
  },
  pejiwei: {
    init() {
      if (!_status.pejiweiList) {
        _status.pejiweiList = [];
        if (!_status.characterlist) {
          game.initCharacterList();
        }
        for (const name of _status.characterlist) {
          const character = get.character(name);
          const { group, doubleGroup } = character;
          let { skills: skills2 } = character;
          if (group === "wei" || doubleGroup.includes("wei")) {
            skills2 = skills2.filter((skill) => {
              var _a;
              const info = get.info(skill);
              return (info == null ? void 0 : info.zhuSkill) && !((_a = info.ai) == null ? void 0 : _a.combo);
            });
            if (skills2.length) {
              skills2.forEach((skill) => _status.pejiweiList.add(skill));
            }
          }
        }
      }
    },
    trigger: {
      global: "phaseEnd"
    },
    isFirst(target) {
      if (game.hasPlayer2((current) => current.getSeatNum() > 0, true)) {
        return target.getSeatNum() === 1;
      }
      return target === _status.roundStart;
    },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      const taofen = game.findPlayer2((current) => get.info("pejiwei").isFirst(current), true);
      return taofen && player.countMark("pejixin_count") >= taofen.getHp();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recoverTo(player.maxHp);
      if (!_status.pejiweiList) {
        get.info(event.name).init();
      }
      await game.delayx();
      const list = _status.pejiweiList.slice().filter((skill) => !player.hasSkill(skill, null, false, false));
      if (!list.length) {
        return;
      }
      const num = Math.min(5, list.length);
      const { links } = await player.chooseButton([`\u7EE7\u9B4F\uFF1A\u662F\u5426\u9009\u62E9\u5E76\u83B7\u5F97${num}\u4E2A\u9B4F\u52BF\u529B\u4E3B\u516C\u6280\uFF1F`, [list, "skill"]], num).set("ai", (button) => get.skillRank(button.link[0], "inout")).forResult();
      if (links) {
        await game.delayx();
        player.chat(`${get.cnNumber(num, true)}\u7075\u5A01\u529B\uFF0C\u53D8\u8EAB\uFF01`);
        player.addSkills(links);
      }
    },
    ai: { combo: "pejixin" }
  },
  //夏侯玄
  pehuanfu: {
    audio: "olhuanfu",
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      return event.card.name === "sha";
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt2(event.skill), "he", [1, player.maxHp], "chooseonly", "allowChooseAll").set("ai", (card) => 6 - get.value(card)).forResult();
    },
    async content(event, trigger, player) {
      const cards = (await player.modedDiscard(event.cards).forResult()).cards;
      await player.draw(cards.length * 2);
      game.log(trigger.card, "\u7684\u4F24\u5BB3\u6539\u4E3A", `#y${cards.length}`);
      player.addTempSkill(`${event.name}_damage`);
      trigger.card.storage[`${event.name}_damage`] = cards.length;
    },
    subSkill: {
      damage: {
        trigger: {
          global: "damageBegin1"
        },
        filter(event, player) {
          var _a, _b, _c, _d;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.pehuanfu_damage) > 0 && ((_d = (_c = event.getParent(2)) == null ? void 0 : _c.targets) == null ? void 0 : _d.includes(event.player));
        },
        charlotte: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num = trigger.card.storage.pehuanfu_damage;
        }
      }
    }
  },
  //曲阿小将
  peyingzhen: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      if (!game.countPlayer((current) => current !== player)) {
        return false;
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async cost(event, trigger, player) {
      const targets = game.filterPlayer((current) => current !== player);
      event.result = targets.length > 1 ? await player.chooseTarget(
        get.prompt2(event.skill),
        (card, player2, target) => {
          if (target === player2) {
            return false;
          }
          if (ui.selected.targets.length) {
            const targetx = ui.selected.targets[0];
            return target === targetx.getPrevious() || target === targetx.getNext();
          }
          return true;
        },
        true,
        2
      ).set("targetprompt", ["\u6267\u884C\u56DE\u5408", "\u4EA4\u6362\u4F4D\u7F6E"]).set("complexTarget", true).set("ai", (target) => {
        const att = get.attitude(get.player(), target);
        if (ui.selected.targets.length) {
          return -att;
        }
        return att;
      }).forResult() : {
        bool: true,
        targets
      };
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      if (targets.length > 1) {
        game.broadcastAll(
          (target1, target2) => {
            game.swapSeat(target1, target2);
          },
          player,
          targets[1]
        );
      }
      await game.delay(3);
      const evt = player.insertPhase();
      evt.pushHandler("onPhase", (event2, option) => {
        if (event2.step === 0 && option.state === "begin") {
          event2.step = 1;
        }
      });
      targets[0].insertPhase();
      if (trigger.name === "phase" && !trigger._finished) {
        const first = game.findPlayer((current) => current.getSeatNum() === 1) || trigger.player;
        trigger.finish();
        trigger._finished = true;
        trigger._triggered = 5;
        const evtx = first.insertPhase();
        delete evtx.skill;
        const evt2 = trigger.getParent();
        if (evt2.name === "phaseLoop" && evt2._isStandardLoop) {
          evt2.player = first;
        }
      }
    }
  },
  peyuanjue: {
    trigger: {
      player: "phaseDrawBefore"
    },
    zhuanhuanji: true,
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        if (storage) {
          return "\u6240\u6709\u89D2\u8272\u7684\u57FA\u672C\u724C\u89C6\u4E3A\u65E0\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011";
        } else if (storage === false) {
          return "\u6240\u6709\u89D2\u8272\u4E0E\u4F60\u4E92\u76F8\u8BA1\u7B97\u8DDD\u79BB\u4E3A1\uFF0C\u4F60\u89C6\u4E3A\u62E5\u6709\u3016\u540C\u5FFE\u3017";
        }
        return get.skillInfoTranslation(skill, player, false);
      }
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.changeZhuanhuanji(event.name);
      if (player.getStorage(event.name, false)) {
        player.removeAdditionalSkill(event.name);
      } else {
        player.addAdditionalSkill(event.name, ["petongkai"]);
      }
    },
    locked: false,
    mod: {
      globalFrom(from, to) {
        if (from.storage.peyuanjue === false) {
          return -Infinity;
        }
      },
      globalTo(from, to) {
        if (to.storage.peyuanjue === false) {
          return -Infinity;
        }
      }
    },
    global: "peyuanjue_viewas",
    derivation: "petongkai",
    subSkill: {
      viewas: {
        mod: {
          cardname(card, player) {
            var _a;
            if (game.hasPlayer((current) => current.hasSkill("peyuanjue") && current.getStorage("peyuanjue") === true) && ((_a = lib.card[card.name]) == null ? void 0 : _a.type) === "basic") {
              return "sha";
            }
          },
          cardUsable(card, player) {
            var _a;
            if (!game.hasPlayer((current) => current.hasSkill("peyuanjue") && current.getStorage("peyuanjue") === true) || card.name !== "sha") {
              return;
            }
            if (!card.cards || card.cards.length !== 1) {
              return;
            }
            if (get.suit(card) === "unsure" || ((_a = lib.card[card.cards[0].name]) == null ? void 0 : _a.type) === "basic") {
              return Infinity;
            }
          }
        }
      }
    }
  },
  peaoyong: {
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    persevereSkill: true,
    filter(event, player) {
      var _a, _b;
      return ((_a = event.getParent(2, true)) == null ? void 0 : _a.name) !== "peaoyong" && ((_b = event.getg(player)) == null ? void 0 : _b.length);
    },
    async cost(event, trigger, player) {
      const result = await player.chooseControl(["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "\u9009\u9879\u4E09", "\u80CC\u6C34\uFF01", "cancel2"]).set("choiceList", ["\u9009\u9879\u4E00\uFF1A\u6478\u4E00\u5F20\u724C", "\u9009\u9879\u4E8C\uFF1A\u56DE\u590D1\u70B9\u4F53\u529B", "\u9009\u9879\u4E09\uFF1A\u4F7F\u7528\u4E00\u5F20\u724C", "\u80CC\u6C34\uFF0C\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650"]).set("displayIndex", false).set("ai", () => get.player().hp <= 2 ? "\u9009\u9879\u4E8C" : "\u9009\u9879\u4E00").set("prompt", get.prompt(event.skill)).forResult();
      event.result = {
        bool: result.index !== 4,
        cost_data: result.index
      };
    },
    async content(event, trigger, player) {
      const num = event.cost_data;
      if (num === 3) {
        player.popup("\u80CC\u6C34", "thunder");
      }
      if (num === 0 || num === 3) {
        await player.draw();
      }
      if (num === 1 || num === 3) {
        await player.recover();
      }
      if (num === 2 || num === 3) {
        await player.chooseToUse({
          filterCard(card, player2, event2) {
            if (get.itemtype(card) !== "card") {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          prompt: "\u93CA\u52C7\uFF1A\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u724C\uFF1F",
          addCount: false
        });
      }
      if (num === 3) {
        await player.loseMaxHp();
      }
    }
  },
  petongkai: {
    trigger: { global: "useCardToTargeted" },
    filter(event, player) {
      return get.is.damageCard(event.card) && get.distance(player, event.target) <= 1 && event.target.isIn();
    },
    logTarget: "target",
    async content(event, trigger, player) {
      var _a;
      await player.draw();
      if (trigger.target === player || !((_a = trigger.target) == null ? void 0 : _a.isIn()) || !player.countCards("he")) {
        return;
      }
      const result = await player.chooseToGive(true, "he", trigger.target).set("visibleMove", true).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      await game.delay();
      const card = result.cards[0];
      if (trigger.target.getCards("h").includes(card) && get.type(card) === "equip") {
        trigger.target.chooseUseTarget(card);
      }
    },
    ai: { threaten: 1.1 }
  },
  // 曹操＆袁绍
  yjguibei: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return game.hasPlayer((current) => current !== player) && (event.name !== "phase" || game.phaseNumber === 0);
    },
    async content(event, trigger, player) {
      await player.draw(4);
      const zhu = game.findPlayer((i) => i.getSeatNum() === 1);
      if (zhu && zhu.getPrevious() !== player) {
        game.broadcastAll(
          (target1, target2) => {
            game.swapSeat(target1, target2);
          },
          player,
          zhu.getPrevious()
        );
      }
      const newzhu = game.findPlayer((i) => i.getSeatNum() === 1);
      if (trigger.name === "phase" && newzhu !== zhu && !trigger._finished) {
        trigger.finish();
        trigger._finished = true;
        trigger._triggered = 5;
        const evt = newzhu.insertPhase();
        delete evt.skill;
        const evt2 = trigger.getParent();
        if (evt2.name === "phaseLoop" && evt2._isStandardLoop) {
          evt2.player = newzhu;
        }
        evt.pushHandler("onPhase", (event2, option) => {
          if (event2.step === 0 && option.state === "begin") {
            event2.step = 1;
          }
        });
      }
      await game.delay();
    }
  },
  yjjiechu: {
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        if (storage) {
          return "\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u6539\u53D8\u3010\u6740\u3011\u7684\u82B1\u8272\u548C\u5C5E\u6027\u3002";
        }
        return "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u987A\u624B\u7275\u7F8A\u3011\uFF0C\u7ED3\u7B97\u7ED3\u675F\u540E\u6210\u4E3A\u76EE\u6807\u7684\u89D2\u8272\u53EF\u4EE5\u5BF9\u4F60\u4F7F\u4F60\u4E00\u5F20\u3010\u6740\u3011\u3002";
      }
    },
    group: ["yjjiechu_use", "yjjiechu_sha"],
    subSkill: {
      sha: {
        trigger: {
          target: "useCardToTarget"
        },
        filter(event, player) {
          var _a;
          return ((_a = player.storage) == null ? void 0 : _a.yjjiechu) && (event == null ? void 0 : event.card.name) === "sha";
        },
        async cost(event, trigger, player) {
          const suits = [];
          let bool = false;
          game.getAllGlobalHistory("everything", (evt) => {
            if (evt.name === "damage" && evt.player === player && evt.card) {
              suits.add(get.suit(evt.card));
            }
          });
          if (suits.includes(get.suit(trigger.card)) && player.hasSkill("yjdaojue")) {
            bool = true;
          }
          const list = lib.linked.slice(0).remove("kami");
          if (list.some((nature) => {
            var _a;
            if (nature === ((_a = trigger.card) == null ? void 0 : _a.nature)) {
              return false;
            }
            const card = new lib.element.VCard(trigger.card, trigger.cards, null, nature);
            return get.effect(player, card, trigger.player, player) > get.effect(player, trigger.card, trigger.player, player);
          })) {
            bool = true;
          }
          event.result = await player.chooseToDiscard(get.prompt("yjjiechu"), "chooseonly", "h").set("prompt2", `\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u6539\u53D8${get.translation(trigger.card)}\u7684\u82B1\u8272\u548C\u5C5E\u6027\u3002`).set("resultx", bool).set("ai", (card) => {
            if (!get.event().resultx) {
              return 0;
            }
            return 7 - get.value(card);
          }).forResult();
        },
        async content(event, trigger, player) {
          player.changeZhuanhuanji("yjjiechu");
          await player.discard(event.cards);
          const suits = lib.suit.slice(0).remove(get.suit(trigger.card));
          const natures = lib.linked.slice(0).remove("kami").remove(trigger.card.nature);
          const records = suits.slice(0);
          game.getAllGlobalHistory("everything", (evt) => {
            if (evt.name === "damage" && evt.player === player && evt.card) {
              records.remove(get.suit(evt.card));
            }
          });
          let nature = trigger.card.nature;
          for (const i of natures) {
            const card1 = new lib.element.VCard(trigger.card, trigger.cards, null, i);
            const card2 = new lib.element.VCard(trigger.card, trigger.cards, null, nature);
            const eff1 = get.effect(player, card1, trigger.player, player);
            const eff2 = get.effect(player, card2, trigger.player, player);
            if (eff1 > eff2) {
              nature = i;
            }
          }
          const result = await player.chooseButton(["\u52AB\u51FA\uFF1A\u6539\u53D8\u6B64\u724C\u7684\u82B1\u8272\u548C\u5C5E\u6027", [suits.map((i) => ["", "", `lukai_${i}`]), "vcard"], [natures.map((i) => [i, get.translation(i)]), "tdnodes"]], 2, true).set("filterButton", (button) => {
            if (!ui.selected.buttons.length) {
              return true;
            }
            const bool = (link) => Array.isArray(link);
            return bool(button.link) !== bool(ui.selected.buttons[0].link);
          }).set("records", records).set("nature", nature).set("ai", (button) => {
            const { records: records2, nature: nature2 } = get.event();
            if (Array.isArray(button.link)) {
              if (records2.includes(button.link[2].slice(6))) {
                return 1 + Math.random();
              }
              return Math.random();
            }
            if (nature2 === button.link) {
              return 1 + Math.random();
            }
            return Math.random();
          }).forResult();
          if (!result.bool) {
            return;
          }
          if (Array.isArray(result.links[0])) {
            result.links.reverse();
          }
          const naturex = result.links[0];
          const suit = result.links[1][2].slice(6);
          player.popup(get.translation(suit));
          game.log(trigger.card, "\u88AB\u8F6C\u4E3A\u4E86", `#y${get.translation(suit)}`, "\u82B1\u8272");
          game.broadcastAll(
            (card, suit2) => {
              card.suit = suit2;
            },
            trigger.card,
            suit
          );
          player.popup(`${get.translation(naturex)}\u6740`, naturex);
          game.log(trigger.card, "\u88AB\u8F6C\u4E3A\u4E86", `#y${get.translation(naturex)}`, "\u5C5E\u6027");
          game.setNature(trigger.card, naturex);
        }
      },
      effect: {
        trigger: {
          player: "useCardAfter"
        },
        filter(event, player) {
          var _a, _b;
          return event.targets.length && ((_b = (_a = event == null ? void 0 : event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.yjjiechu);
        },
        charlotte: true,
        silent: true,
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          for (const c of trigger.targets.filter((c2) => c2.isIn()).sortBySeat()) {
            await c.chooseToUse(
              (card, player2, event2, ...args) => {
                if (get.name(card) !== "sha") {
                  return false;
                }
                return lib.filter.filterCard(card, player2, event2, ...args);
              },
              `\u4F60\u53EF\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u6740`
            ).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("filterTarget", (card, player2, target, ...args) => {
              const sourcex = get.event().sourcex;
              if (target !== sourcex && !ui.selected.targets.includes(sourcex)) {
                return false;
              }
              return lib.filter.filterTarget(card, player2, target, ...args);
            }).set("sourcex", player);
          }
        }
      },
      use: {
        enable: "phaseUse",
        prompt: "\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u987A\u624B\u7275\u7F8A\u3011\uFF0C\u7ED3\u7B97\u7ED3\u675F\u540E\u6210\u4E3A\u76EE\u6807\u7684\u89D2\u8272\u53EF\u4EE5\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
        viewAs: {
          name: "shunshou",
          storage: {
            yjjiechu: true
          },
          isCard: true
        },
        filterCard: () => false,
        selectCard: -1,
        viewAsFilter(player) {
          var _a;
          return !((_a = player.storage) == null ? void 0 : _a.yjjiechu);
        },
        async precontent(event, trigger, player) {
          player.addTempSkill("yjjiechu_effect");
          player.changeZhuanhuanji("yjjiechu");
        }
      }
    }
  },
  yjdaojue: {
    dutySkill: true,
    onremove(player, skill) {
      player.removeTip(skill);
    },
    derivation: ["yjqingzheng", "yjzhian", "feiying", "rehujia", "olsbshenli", "yjzhuni", "olsbshishou"],
    group: ["yjdaojue_effect", "yjdaojue_achieve", "yjdaojue_fail"],
    subSkill: {
      fail: {
        trigger: {
          player: "useCardAfter"
        },
        filter(event, player) {
          return player.getAllHistory("useCard", (evt) => evt.getParent(3).skill === "yjdaojue_effect").length === 3;
        },
        skillAnimation: true,
        animationColor: "metal",
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.awakenSkill("yjdaojue");
          player.removeTip("yjdaojue");
          player.popup("\u8881\u7ECD");
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          await player.removeSkills("yjjiechu");
          await player.changeGroup("qun");
          await player.addSkills(["olsbshenli", "yjzhuni", "olsbshishou"]);
        }
      },
      achieve: {
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        skillAnimation: true,
        animationColor: "metal",
        forced: true,
        locked: false,
        filter(event, player) {
          return player.getAllHistory("gain", (evt) => evt.getParent(2).skill === "yjdaojue_effect").map((c) => c.cards.length).reduce((sum, cur) => sum + cur, 0) >= 3;
        },
        async content(event, trigger, player) {
          player.awakenSkill("yjdaojue");
          player.removeTip("yjdaojue");
          player.popup("\u66F9\u64CD");
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          await player.removeSkills("yjjiechu");
          await player.changeGroup("wei");
          await player.addSkills(["yjzhian", "yjqingzheng", "rehujia"]);
        }
      },
      effect: {
        audio: "yjdaojue",
        trigger: {
          player: "damageBegin4"
        },
        forced: true,
        locked: false,
        filter(event, player) {
          return lib.suit.includes(get.suit(event.card)) && game.getAllGlobalHistory("everything", (evt) => evt.name === "damage" && evt.player === player && get.suit(evt == null ? void 0 : evt.card, player) === get.suit(event == null ? void 0 : event.card, player), event).length === 1;
        },
        async content(event, trigger, player) {
          trigger.cancel();
          player.addTip(
            "yjdaojue",
            `\u9053\u6289 ${game.getAllGlobalHistory("everything", (evt) => evt.name === "damage" && evt.player === player && lib.suit.includes(get.suit(evt == null ? void 0 : evt.card, player)), trigger).map((c) => get.suit(c == null ? void 0 : c.card, player)).unique().reduce((str, i) => str + get.translation(i), "")}`
          );
          const card = trigger.cards.filter((c) => get.position(c, true) === "o");
          if (!card.length) {
            await player.chooseToUse((card2, player2, event2, ...args) => {
              if (get.name(card2) !== "sha") {
                return false;
              }
              return lib.filter.filterCard(card2, player2, event2, ...args);
            }, "\u662F\u5426\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F").set("targetRequired", true).set("complexSelect", true).set("selectTarget", -1).set("filterTarget", (card2, player2, target, ...args) => lib.filter.targetEnabled(card2, player2, target, ...args));
            return;
          }
          const result = await player.chooseControlList(get.prompt(event.name), [`\u83B7\u5F97${get.translation(card)}`, "\u4F7F\u7528\u4E00\u5F20\u6307\u5B9A\u6240\u6709\u5176\u4ED6\u89D2\u8272\u7684\u3010\u6740\u3011\u3002"], true).set("ai", () => {
            if (get.event().card.map((c) => get.value(c)).reduce((sum, cur) => sum + cur, 0) > 4) {
              return 0;
            }
            return 1;
          }).set("card", card).forResult();
          if (result.index === 0) {
            await player.gain(card, "gain2", "log");
          } else if (player.hasUsableCard("sha", "use")) {
            await player.chooseToUse(
              (card2, player2, event2, ...args) => {
                if (get.name(card2) !== "sha") {
                  return false;
                }
                return lib.filter.filterCard(card2, player2, event2, ...args);
              },
              "\u5BF9\u6240\u6709\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u6740",
              true
            ).set("targetRequired", true).set("complexSelect", true).set("selectTarget", -1).set("filterTarget", (card2, player2, target, ...args) => lib.filter.targetEnabled(card2, player2, target, ...args));
          }
        }
      }
    }
  },
  yjzhian: {
    audio: "twzhian",
    trigger: {
      global: "useCardAfter"
    },
    filter(event, player) {
      if (get.type(event.card) === "basic") {
        return false;
      }
      return player.isDamaged() || player.countCards("h") || !player.hasSkill("yjzhian_delete");
    },
    usable(skill, player) {
      return Math.max(1, player.getDamagedHp());
    },
    async cost(event, trigger, player) {
      var _a;
      const cards = ((_a = trigger.cards) == null ? void 0 : _a.filterInD("ejod")) || [];
      const list = ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "\u9009\u9879\u4E09", "cancel2"];
      const choiceList = [`\u5F03\u7F6E\u4E00\u5F20\u624B\u724C${cards.length ? `\u5E76\u83B7\u5F97${get.translation(cards)}` : ""}`, "\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u6B64\u6280\u80FD\u672C\u8F6E\u5931\u6548", `\u5BF9${get.translation(trigger.player)}\u9020\u6210${get.cnNumber(Math.max(1, player.getDamagedHp()))}\u70B9\u4F24\u5BB3\uFF0C\u83B7\u5F97\u3016\u98DE\u5F71\u3017\u5E76\u5220\u53BB\u6B64\u9879`];
      let choice = "cancel2";
      if (player.isDamaged()) {
        if (player.hp <= 1) {
          choice = "\u9009\u9879\u4E8C";
        }
      } else {
        list.remove("\u9009\u9879\u4E8C");
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      if (!player.countCards("h")) {
        list.remove("\u9009\u9879\u4E00");
        choiceList[0] = `<span style="opacity:0.5">${choiceList[0]}</span>`;
      } else {
        if (cards.length && player.hp > 1) {
          let result2 = 0;
          const card = trigger.card;
          const owner = get.owner(card);
          if (owner) {
            if (get.position(card) === "j") {
              const vcard = { name: card.viewAs || card.name, cards: [card] };
              result2 += get.effect(player, vcard, player, player) * get.sgn(get.attitude(player, owner));
            } else {
              result2 += (get.value(card, owner) - 0.01) * get.sgn(get.attitude(player, owner));
            }
          } else {
            result2 += cards.reduce((sum, i) => sum + get.value(i, player), 0);
          }
          result2 -= get.recoverEffect(player);
          if (result2 > player.getCards("h").map((i) => get.value(i)).minBy((i) => i)) {
            choice = "\u9009\u9879\u4E00";
          }
        }
      }
      if (player.hasSkill("yjzhian_delete")) {
        list.remove("\u9009\u9879\u4E09");
        choiceList[2] = `<span style="opacity:0.5">${choiceList[2]}</span>`;
      } else if (get.damageEffect(trigger.player, player) > 0 && choice === "cancel2") {
        choice = "\u9009\u9879\u4E09";
      }
      const result = await player.chooseControl(list).set("prompt", get.prompt(event.skill, trigger.player)).set("choiceList", choiceList).set("ai", () => get.event().choice).set("choice", choice).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        cost_data: result.control,
        targets: [trigger.player]
      };
    },
    async content(event, trigger, player) {
      switch (event.cost_data) {
        case "\u9009\u9879\u4E00": {
          await player.chooseToDiscard("h", true);
          await player.gain(trigger.cards.filterInD("odej"), "gain2");
          break;
        }
        case "\u9009\u9879\u4E8C": {
          await player.recover();
          player.tempBanSkill(event.name, "roundEnd");
          break;
        }
        case "\u9009\u9879\u4E09": {
          player.addSkill("yjzhian_delete");
          await trigger.player.damage(Math.max(1, player.getDamagedHp()));
          await player.addSkills("feiying");
        }
      }
    },
    subSkill: {
      delete: {
        charlotte: true
      }
    },
    derivation: "feiying"
  },
  yjqingzheng: {
    audio: "sbqingzheng",
    inherit: "mbcmqingzheng",
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target],
        cards: cards1
      } = event;
      await player.showHandcards();
      await player.discard(cards1);
      if (!target.countCards("h") || lib.suits.slice().filter((suit) => target.hasCard((card, playerx) => get.suit(card, playerx) === suit, "h")).every((suit) => target.hasCard((card, playerx) => get.suit(card, playerx) === suit && !lib.filter.cardDiscardable(card, player), "h"))) {
        if (target.countCards("h")) {
          await target.showHandcards();
        }
        return;
      }
      const list = get.addNewRowList(target.getCards("h"), "suit", target);
      const result = await player.chooseButton(
        [
          [
            [[`\u6E05\u6B63\uFF1A\u5F03\u7F6E${get.translation(target)}\u4E00\u79CD\u82B1\u8272\u7684\u6240\u6709\u724C`], "addNewRow"],
            [
              (dialog) => {
                dialog.classList.add("fullheight");
                dialog.forcebutton = false;
                dialog._scrollset = false;
              },
              "handle"
            ],
            list.map((item) => [Array.isArray(item) ? item : [item], "addNewRow"])
          ]
        ],
        true
      ).set("filterButton", (button) => {
        const player2 = get.player();
        if (!button.links.length || button.links.some((card) => !lib.filter.cardDiscardable(card, player2, get.event().getParent().name))) {
          return false;
        }
        return true;
      }).set("ai", (button) => {
        const player2 = get.player();
        return button.links.length;
      }).forResult();
      if (!((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        return;
      }
      await target.showHandcards();
      const cards2 = target.getCards("h", (card) => result.links.includes(get.suit(card, target)));
      if (cards2.length) {
        await target.modedDiscard(cards2, player);
      }
      if (cards1.length > cards2.length) {
        await target.damage(player);
      }
    },
    persevereSkill: false
  },
  yjzhuni: {
    inherit: "jsrgzhuni",
    async contentAfter(event, trigger, player) {
      const num = event.getParent().maxTicket;
      if (num && typeof num === "number") {
        await player.draw(num);
      }
    }
  },
  yjtuonan: {
    trigger: {
      player: "dying"
    },
    mark: true,
    skillAnimation: true,
    limited: true,
    animationColor: "orange",
    unique: true,
    async content(event, trigger, player) {
      var _a;
      player.awakenSkill(event.name);
      await player.recover();
      const skills2 = player.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        if (!info || info.charlotte || get.skillInfoTranslation(skill, player).length === 0) {
          return false;
        }
        const list = get.skillCategoriesOf(skill, player);
        list.removeArray(["Charlotte"]);
        return list.length;
      });
      if (!skills2.length) {
        return;
      }
      const result = skills2.length > 1 ? await player.chooseButton(["\u8131\u96BE\uFF1A\u5931\u53BB\u4E00\u4E2A\u6709\u6807\u7B7E\u7684\u6280\u80FD", [skills2, "skill"]], true).set("displayIndex", false).set("ai", (button) => {
        const { link } = button;
        if (link === "petuonan") {
          return 2;
        }
        return 1;
      }).forResult() : { bool: true, links: skills2 };
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        await player.removeSkills(result.links);
      }
    }
  },
  // 车胄
  // 沟槽的秘密指定还在追我
  psanmou: {
    trigger: {
      player: "enterGame",
      global: "phaseBefore"
    },
    forced: true,
    filter(event, player) {
      return (event.name !== "phase" || game.phaseNumber === 0) && game.hasPlayer((target) => target !== player);
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget(`\u6697\u8C0B\uFF1A\u8BF7\u6697\u4E2D\u6307\u5B9A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u4E0E\u5176\u4E92\u76F8\u5BF9\u5BF9\u65B9\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236`, true, lib.filter.notMe).set("ai", (target) => -get.attitude(get.player(), target)).set("animate", false).forResult();
      if (result == null ? void 0 : result.targets) {
        const target = result.targets[0];
        const skill = `${event.name}_effect`;
        player.addSkill(skill);
        player.updateStorage(skill, (storage) => storage.concat([target]).sortBySeat(), false);
        if (!player.storage[skill]) {
          player.storage[skill] = [];
        }
        player.storage[skill].add(target);
        player.storage[skill].sortBySeat();
        const func = (player2, target2, skill2) => {
          player2.markSkill(skill2, null, null, true);
        };
        if (player === game.me) {
          func(player, target, skill);
        } else if (event.isOnline()) {
          player.send(func, player, target, skill);
        }
        target.addSkill(skill);
        target.updateStorage(skill, (storage) => storage.concat([player]).sortBySeat(), false);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "players"
        },
        mod: {
          cardUsableTarget(card, player, target) {
            if (player.getStorage("psanmou_effect").includes(target)) {
              return Infinity;
            }
          }
        }
      }
    }
  },
  pstousuan: {
    trigger: { global: "damageBegin1" },
    filter(event, player) {
      const skill = "psanmou_effect";
      if (!event.source) {
        return false;
      }
      if (event.source !== player && event.player !== player) {
        return false;
      }
      return event.source.getStorage(skill).includes(event.player) && !event.source.getRoundHistory("sourceDamage", (evt) => evt.player === player).length;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.num++;
      await player.draw(3);
      await player.removeSkills(event.name);
    },
    ai: {
      combo: "psanmou"
    }
  },
  // 雍闿
  // 你也有xiaofan？
  psxiaofan: {
    trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter", "damageEnd"] },
    filter(event, player, name, target) {
      if (!(target == null ? void 0 : target.isIn())) {
        return false;
      }
      if (event.name === "damage") {
        return target.group === "shu" && event.getParent().name !== "psxiaofan";
      }
      return true;
    },
    getIndex(event, player, name) {
      if (event.name === "damage") {
        return [event.player];
      }
      return game.filterPlayer((current) => {
        var _a, _b, _c;
        if (current.group !== "wu") {
          return false;
        }
        return (_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, current)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.some((card) => get.type(card) === "equip");
      }).sortBySeat();
    },
    logTarget: (event, player, triggername, target) => target,
    check(event, player, triggername, target) {
      if (event.name === "damage") {
        return get.damageEffect(target, player, player) > 0;
      }
      return [player, target].reduce((sum, i) => sum + get.effect(i, { name: "draw" }, player, player), 0) > 0;
    },
    prompt2(event, player, triggername, target) {
      if (event.name === "damage") {
        return `\u5BF9${get.translation(target)}\u9020\u62101\u70B9\u4F24\u5BB3${player.group !== "wu" ? "\uFF0C\u7136\u540E\u4F60\u53D8\u66F4\u52BF\u529B\u81F3\u5434" : ""}`;
      }
      return `\u4E0E${get.translation(target)}\u5404\u6478\u4E00\u5F20\u724C${player.group !== "qun" ? "\uFF0C\u7136\u540E\u4F60\u53D8\u66F4\u52BF\u529B\u81F3\u7FA4" : ""}`;
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      if (trigger.name === "damage") {
        await target.damage();
        if (player.group !== "wu") {
          await player.changeGroup("wu");
        }
      } else {
        await game.asyncDraw([player, target].sortBySeat());
        if (player.group !== "qun") {
          await player.changeGroup("qun");
        }
      }
    },
    group: "psxiaofan_source",
    subSkill: {
      source: {
        trigger: { global: "damageSource" },
        filter(event, player) {
          var _a, _b;
          return ((_a = event.source) == null ? void 0 : _a.group) === "qun" && ((_b = event.cards) == null ? void 0 : _b.someInD());
        },
        prompt2(event, player) {
          return `\u83B7\u5F97${get.translation(event.cards.filterInD())}${player.group !== "shu" ? "\uFF0C\u7136\u540E\u4F60\u53D8\u66F4\u52BF\u529B\u81F3\u8700" : ""}`;
        },
        async content(event, trigger, player) {
          var _a;
          if ((_a = trigger.cards) == null ? void 0 : _a.someInD()) {
            await player.gain(trigger.cards.filterInD(), "gain2");
          }
          if (player.group !== "shu") {
            await player.changeGroup("shu");
          }
        }
      }
    }
  },
  psjiaohu: {
    groupSkill: "shu",
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed && player.group === "shu";
    },
    forced: true,
    async content(event, trigger, player) {
      const target = game.findPlayer((current) => get.info("jsrgzhenglve").isFirst(current));
      let num = 1;
      if (target == null ? void 0 : target.getDamagedHp()) {
        num += target.getDamagedHp();
      }
      trigger.num += num;
    }
  },
  psquanpan: {
    groupSkill: "wu",
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a;
      if (!game.hasPlayer((current) => current !== player) || player.group !== "wu") {
        return false;
      }
      return (_a = event.getg) == null ? void 0 : _a.call(event, player).some((card) => get.owner(card) === player && get.position(card) === "h" && get.type(card) === "equip");
    },
    async cost(event, trigger, player) {
      const cards = trigger.getg(player).filter((card) => get.owner(card) === player && get.position(card) === "h" && get.type(card) === "equip");
      event.result = await player.chooseCardTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u5C55\u793A\u5E76\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5176\u4E2D\u4E00\u5F20\u724C",
        filterCard(card) {
          return get.event().cards.includes(card);
        },
        filterTarget: lib.filter.notMe,
        ai1(card) {
          return 3 / (Math.abs(get.value(card)) + 0.1);
        },
        ai2(target) {
          const player2 = get.player();
          return get.value(ui.selected.cards, target) * get.attitude(player2, target);
        }
      }).set("cards", cards).forResult();
    },
    async content(event, trigger, player) {
      const {
        cards,
        targets: [target]
      } = event;
      await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
      await player.give(cards, target);
    }
  },
  pshuoluan: {
    groupSkill: "qun",
    trigger: { global: "damageBegin1" },
    filter(event, player) {
      const { player: target, source } = event;
      if (!source) {
        return false;
      }
      const list = [target, source];
      if (!list.includes(player) || player.group !== "qun") {
        return false;
      }
      if (player === source) {
        list.reverse();
      }
      return list[1].group === "shu";
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  //e系列纪灵
  yjshuangren: {
    audio: "shuangren",
    enable: "phaseUse",
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const { bool } = await player.chooseToCompare(event.target).forResult();
      if (bool) {
        player.addTempSkill("yjshuangren_count");
        player.addMark("yjshuangren_count", 1, false);
        let num = 0;
        while (num < player.countMark("yjshuangren_count")) {
          num++;
          const card = { name: "sha", isCard: true };
          if (player.hasUseTarget(card)) {
            const result = await player.chooseUseTarget(card, false).forResult();
            if (!result.bool) {
              break;
            }
          } else {
            break;
          }
        }
      } else {
        player.addTempSkill("yjshuangren_viewas");
      }
    },
    ai: {
      order(name, player) {
        const cards = player.getCards("h");
        for (const card of cards) {
          if (get.number(card) > 11 && get.value(card) < 7) {
            return 9;
          }
        }
        return get.order({ name: "sha" }) - 0.1;
      },
      result: {
        player(player) {
          const num = player.countCards("h");
          if (num > player.hp) {
            return 0;
          }
          if (num === 1) {
            return -1;
          }
          if (num === 2) {
            return -0.7;
          }
          return -0.5;
        },
        target(player, target) {
          const num = target.countCards("h");
          if (num === 1) {
            return -2;
          }
          if (num === 2) {
            return -1;
          }
          return -0.7;
        }
      },
      threaten: 1.3
    },
    subSkill: {
      count: {
        charlotte: true,
        onremove: true
      },
      viewas: {
        charlotte: true,
        mod: {
          cardname(card, player) {
            if (card.name === "sha") {
              return "shan";
            }
          },
          cardnumber(card) {
            if (card.name === "sha") {
              return 13;
            }
          }
        }
      }
    }
  },
  //线下幻系列
  yjqingjiao: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.hasHistory("sourceDamage", (evt) => evt.player.group === "qun" && evt.player !== player);
    },
    forced: true,
    zhuSkill: true,
    async content(event, trigger, player) {
      player.draw();
    }
  },
  //线下E系列
  //钟会
  psmouchuan: {
    trigger: {
      global: "roundStart"
    },
    async content(event, trigger, player) {
      await player.draw(2);
      if (!player.countCards("he") || !game.hasPlayer((current) => current !== player)) {
        return;
      }
      const { cards, targets } = await player.chooseCardTarget({
        forced: true,
        prompt: get.prompt("psmouchuan"),
        prompt2: "\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
        filterTarget: lib.filter.notMe,
        filterCard: true,
        position: "he",
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target2) {
          const player2 = get.player();
          return get.attitude(player2, target2);
        }
      }).forResult();
      if (!cards || !cards.length || !targets || !targets.length) {
        return;
      }
      const [target] = targets;
      await player.give(cards, target);
      if ([player, target].some((i) => !i.countCards("h"))) {
        return;
      }
      let card1;
      let card2;
      if (player.countCards("h")) {
        const { cards: cardp } = await player.chooseCard("\u8BF7\u5C55\u793A\u4E00\u5F20\u624B\u724C", true, "h").forResult();
        await player.showCards(cardp);
        card1 = cardp[0];
      }
      if (target.countCards("h")) {
        const { cards: cardt } = await target.chooseCard("\u8BF7\u5C55\u793A\u4E00\u5F20\u624B\u724C", true, "h").forResult();
        await target.showCards(cardt);
        card2 = cardt[0];
      }
      if (card1 && card2) {
        const skill = get.color(card1, player) === get.color(card2, target) ? "psdaohe" : "pszhiyi";
        await player.addTempSkills(skill, "roundStart");
      }
    },
    derivation: ["psdaohe", "pszhiyi"]
  },
  pszizhong: {
    mod: {
      maxHandcard(player, num) {
        return num + get.info("jsrgjuxia").countSkill(player);
      }
    },
    trigger: {
      player: ["useCard", "respond"]
    },
    filter(event, player) {
      const num = get.info("jsrgjuxia").countSkill(player) - 2;
      if (num <= 0 || get.type(event.card) === "equip") {
        return false;
      }
      const name = get.name(event.card);
      const stat = player.getRoundHistory("useCard", (evt) => evt !== event && get.name(evt.card) === name).length + player.getRoundHistory("respond", (evt) => evt !== event && get.name(evt.card) === name).length;
      return stat === 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const num = get.info("jsrgjuxia").countSkill(player) - 2;
      await player.draw(num);
    }
  },
  psjizun: {
    trigger: { player: "dyingAfter" },
    filter(event, player) {
      return player.isDamaged() || !player.hasSkill("psqingsuan");
    },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "orange",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      if (!player.hasSkill("psqingsuan")) {
        await player.addSkills("psqingsuan");
      } else {
        await player.recoverTo(player.maxHp);
      }
    },
    derivation: "psqingsuan"
  },
  psqingsuan: {
    locked: true,
    zhuSkill: true,
    getEnemies(player) {
      const enemies = [];
      player.checkAllHistory("damage", (evt) => {
        if (evt.source && player.group !== evt.source.group) {
          enemies.add(evt.source);
        }
      });
      return enemies;
    },
    mod: {
      targetInRange(card, player, target) {
        if (get.info("psqingsuan").getEnemies(player).includes(target)) {
          return true;
        }
      },
      cardUsableTarget(card, player, target) {
        if (get.info("psqingsuan").getEnemies(player).includes(target)) {
          return true;
        }
      }
    }
  },
  psdaohe: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && current.countCards("h"));
    },
    filterTarget(card, player, target) {
      return target !== player && target.countCards("h");
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.chooseToGive(player, "h", [1, Infinity], true, "allowChooseAll").set("ai", (card) => {
        const player2 = get.player();
        const target2 = get.event().target;
        const att = get.attitude(player2, target2);
        if (att <= 0) {
          if (ui.selected.cards.length) {
            return 0;
          }
          return 6 - get.value(card);
        }
        return target2.getUseValue(card);
      });
      await target.recover();
    },
    ai: {
      order: 6,
      result: {
        player(player, target) {
          if (target.isHealthy()) {
            return get.effect(target, { name: "shunshou_copy2" }, player, player);
          }
          return get.recoverEffect(target, player, player);
        }
      }
    }
  },
  pszhiyi: {
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.draw();
      await target.damage();
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          return get.effect(target, { name: "draw" }, player, player) + get.damageEffect(target, player, player);
        }
      }
    }
  },
  //鄂焕
  psdiwan: {
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name === "sha" && event.isFirstTarget;
    },
    frequent: true,
    usable: 1,
    async content(event, trigger, player) {
      player.draw(trigger.targets.length);
    }
  },
  pssuiluan: {
    trigger: { player: "useCard2" },
    filter(event, player) {
      if (player.group !== "qun" || event.card.name !== "sha") {
        return false;
      }
      return game.countPlayer((target) => !event.targets.includes(target) && lib.filter.targetEnabled2(event.card, player, target) && lib.filter.targetInRange(event.card, player, target)) > 1;
    },
    groupSkill: "qun",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        get.prompt2(event.skill),
        (card, player2, target) => {
          const event2 = get.event().getTrigger();
          return !event2.targets.includes(target) && lib.filter.targetEnabled2(event2.card, player2, target) && lib.filter.targetInRange(event2.card, player2, target);
        },
        2
      ).set("ai", (target) => {
        const player2 = get.event().player;
        const event2 = get.event().getTrigger();
        return get.effect(target, event2.card, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.targets.addArray(event.targets);
      player.addTempSkill("pssuiluan_effect");
      trigger.card.pssuiluan = true;
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: ["useCardAfter", "damageEnd"] },
        filter(event, player) {
          if (event.name === "damage") {
            return player.group !== "shu" && event.getParent(4).name === "pssuiluan_effect";
          }
          return event.card.pssuiluan && (event.targets || []).some((i) => i.isIn());
        },
        forced: true,
        popup: false,
        forceDie: true,
        async content(event, trigger, player) {
          if (trigger.name === "damage") {
            await player.changeGroup("shu");
            return;
          }
          const targets = trigger.targets.filter((i) => i.isIn()).sortBySeat();
          for (const target of targets) {
            await target.chooseToUse(
              (card, player2, event2, ...args) => {
                if (get.name(card) !== "sha") {
                  return false;
                }
                return lib.filter.filterCard(card, player2, event2, ...args);
              },
              `\u968F\u4E71\uFF1A\u662F\u5426\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F`
            ).set("filterTarget", (card, player2, target2, ...args) => {
              if (target2 !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
                return false;
              }
              return lib.filter.filterTarget(card, player2, target2, ...args);
            }).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("sourcex", player);
          }
        }
      }
    }
  },
  psconghan: {
    trigger: { global: "damageSource" },
    filter(event, player) {
      if (player.group !== "shu" || !event.source || !event.player.isIn()) {
        return false;
      }
      return event.source.getSeatNum() === 1 && (player.hasSha() || _status.connectMode && player.countCards("hs"));
    },
    direct: true,
    groupSkill: "shu",
    seatRelated: true,
    clearTime: true,
    async content(event, trigger, player) {
      player.chooseToUse(
        (card, player2, event2, ...args) => {
          if (get.name(card) !== "sha") {
            return false;
          }
          return lib.filter.filterCard(card, player2, event2, ...args);
        },
        get.prompt2("psconghan", trigger.player)
      ).set("filterTarget", (card, player2, target, ...args) => {
        if (target !== _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.filterTarget(card, player2, target, ...args);
      }).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("logSkill", ["psconghan", trigger.player]).set("sourcex", trigger.player);
    }
  },
  //肘击
  psyanmou: {
    getCards(event, player) {
      const cards = [];
      if (event.name === "cardsDiscard") {
        const evt = event.getParent().relatedEvent;
        if (evt && evt.name === "judge" && evt.player !== player) {
          cards.addArray(event.cards.filter((i) => get.position(i, true) === "d"));
        }
      } else {
        if (event.type === "discard" && event.getlx !== false) {
          for (const target of game.filterPlayer2()) {
            if (target === player) {
              continue;
            }
            const evt = event.getl(target);
            if (evt && (evt.cards2 || []).length) {
              cards.addArray((evt.cards2 || []).filter((i) => i.original !== "j" && get.position(i, true) === "d"));
            }
          }
        }
      }
      return cards.filter((card) => card.name === "huogong" || card.name === "sha" && game.hasNature(card, "fire"));
    },
    trigger: { global: ["cardsDiscardAfter", "loseAfter", "loseAsyncAfter"] },
    filter(event, player) {
      return lib.skill.psyanmou.getCards(event, player).length;
    },
    prompt2(event, player) {
      return `\u83B7\u5F97${get.translation(lib.skill.psyanmou.getCards(event, player))}`;
    },
    frequent: true,
    async content(event, trigger, player) {
      player.gain(lib.skill.psyanmou.getCards(trigger, player), "gain2");
    },
    group: "psyanmou_chooseToUse",
    subSkill: {
      chooseToUse: {
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        filter(event, player) {
          return event.getg && event.getg(player).length;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          let cards = trigger.getg(player);
          await player.showCards(cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u708E\u8C0B\u3011`);
          cards = cards.filter((card) => {
            if (!player.hasUseTarget(card) || get.owner(card) !== player) {
              return false;
            }
            return get.name(card) === "huogong" || get.name(card) === "sha" && game.hasNature(card, "fire");
          });
          if (cards.length) {
            await player.chooseToUse((card, player2, event2, ...args) => {
              if (get.itemtype(card) !== "card" || !get.event().cards.includes(card)) {
                return false;
              }
              return lib.filter.filterCard(card, player2, event2, ...args);
            }, "\u708E\u8C0B\uFF1A\u9009\u62E9\u4F7F\u7528\u5176\u4E2D\u7684\u4E00\u5F20\u3010\u706B\u653B\u3011\u6216\u706B\u3010\u6740\u3011").set("cards", cards).set("filterTarget", (card, player2, target, ...args) => lib.filter.filterTarget(card, player2, target, ...args)).set("targetRequired", true).set("complexSelect", true).set("forced", true).set("addCount", false);
          }
        }
      }
    }
  },
  pszhanyan: {
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => player.inRange(target));
    },
    usable: 1,
    filterTarget(card, player, target) {
      return player.inRange(target);
    },
    selectTarget: -1,
    multitarget: true,
    multiline: true,
    delay: 0,
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      let damages = 0;
      let puts = 0;
      player.line(targets);
      await game.delay();
      for (const target of targets) {
        const dialog = ["\u7EFD\u7130\uFF1A\u5C06\u624B\u724C\u4E2D\u6216\u5F03\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u3010\u706B\u653B\u3011\u6216\u706B\u3010\u6740\u3011\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u6216\u53D7\u52301\u70B9\u706B\u7130\u4F24\u5BB3"];
        const Tcards = target.getCards("h", (card) => get.name(card) === "huogong" || get.name(card) === "sha" && game.hasNature(card, "fire"));
        const Pcards = Array.from(ui.discardPile.childNodes).filter((card) => card.name === "huogong" || card.name === "sha" && game.hasNature(card, "fire"));
        if (Tcards.length) {
          dialog.push('<div class="text center">\u624B\u724C\u533A</div>');
          dialog.push(Tcards);
        }
        if (Pcards.length) {
          dialog.push('<div class="text center">\u5F03\u724C\u5806</div>');
          dialog.push(Pcards);
        }
        let result;
        if (Tcards.length + Pcards.length === 0) {
          result = { bool: false };
        } else {
          result = await target.chooseButton(dialog).set("ai", (button) => {
            const player2 = get.event().player;
            const source = get.event().getParent().player;
            if (get.damageEffect(source, player2, player2) <= 0 && get.attitude(player2, source) <= 0) {
              return 0;
            }
            if (!get.owner(button.link)) {
              return 114514;
            }
            return 20 - get.value(button.link);
          }).forResult();
        }
        if (result.bool) {
          puts++;
          const card = result.links[0];
          target.$throw([card], 1e3);
          if (get.owner(card)) {
            await get.owner(card).lose([card], ui.cardPile);
          } else {
            ui.discardPile.removeChild(card);
          }
          await game.cardsGotoPile(card, "insert");
          game.updateRoundNumber();
          game.log(target, `\u5C06${get.translation(card)}\u7F6E\u4E8E\u724C\u5806\u9876`);
        } else {
          damages++;
          await target.damage(1, "fire");
        }
        await game.delay(0.5);
      }
      const num = Math.min(damages, puts);
      if (num) {
        await player.draw(num);
      }
    },
    ai: {
      order: 9,
      result: { player: 1 }
    }
  },
  psyuhuo: {
    trigger: { player: "damageBegin4" },
    filter(event) {
      return event.hasNature("fire");
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      nofire: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "fireDamage")) {
            return "zeroplayertarget";
          }
        }
      }
    },
    mod: {
      cardDiscardable(card, player, name) {
        if (name === "phaseDiscard" && (get.name(card) === "huogong" || get.name(card) === "sha" && game.hasNature(card, "fire"))) {
          return false;
        }
      },
      ignoredHandcard(card, player) {
        if (get.name(card) === "huogong" || get.name(card) === "sha" && game.hasNature(card, "fire")) {
          return true;
        }
      }
    }
  },
  //田钏
  pshuying: {
    trigger: {
      global: ["phaseBefore", "dieAfter"],
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      if (event.name === "die") {
        return event.player !== player;
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    async content(event, trigger, player) {
      const cards = [];
      const num = trigger.name === "die" ? 1 : 2;
      while (cards.length < num) {
        const card = game.createCard2("xingbian", "spade", 9);
        cards.push(card);
      }
      if (cards.length) {
        await player.gain(cards, "gain2");
      }
    },
    mod: {
      ignoredHandcard(card, player) {
        if (card.name === "xingbian") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name === "phaseDiscard" && card.name === "xingbian") {
          return false;
        }
      },
      globalTo(from, to, num) {
        let count = 0;
        game.filterPlayer((current) => {
          count += current.countCards("ej", (card) => card.name === "xingbian");
        });
        return num + count;
      }
    }
  },
  psqianjing: {
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    filter(event, player) {
      if (!player.countCards("h", (card) => card.name === "xingbian")) {
        return false;
      }
      return game.hasPlayer((current) => current.hasEnabledSlot());
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard(card) {
          return card.name === "xingbian";
        },
        position: "h",
        prompt: get.prompt(event.skill),
        prompt2: "\u5C06\u624B\u724C\u4E2D\u7684\u4E00\u5F20\u3010\u5211\u97AD\u3011\u7F6E\u5165\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A",
        filterTarget(card, player2, target) {
          return target.hasEnabledSlot();
        },
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target) {
          const player2 = get.player();
          if (target === player2) {
            return 1;
          }
          if (get.attitude(player2, target) < 0) {
            return 3;
          }
          return 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const cardx = event.cards[0];
      const choices = [];
      for (const i of [0, 1, 2, 3, 4, 5]) {
        if (target.hasEquipableSlot(i)) {
          choices.push(`equip${i}`);
        }
      }
      if (!choices.length) {
        return;
      }
      const result = await player.chooseControl(choices).set("prompt", `\u8BF7\u9009\u62E9\u4E3A${get.translation(target)}\u7F6E\u5165\u3010\u5211\u97AD\u3011\u7684\u88C5\u5907\u680F`).set("ai", () => _status.event.controls.randomGet()).forResult();
      const card = get.autoViewAs(cardx);
      card.subtypes = [result.control];
      player.$give(card, target, false);
      await target.equip(card);
      if (target === player) {
        await player.draw();
      }
    },
    group: "psqianjing_use",
    subSkill: {
      use: {
        enable: "chooseToUse",
        filter(event, player) {
          if (!event.filterCard(get.autoViewAs({ name: "sha" }, "unsure"), player, event)) {
            return false;
          }
          if (player.countCards("h", (card) => card.name === "xingbian")) {
            return true;
          }
          return game.hasPlayer((current) => current.countCards("ej", (card) => card.name === "xingbian"));
        },
        delay: false,
        locked: false,
        prompt: "\u5C06\u573A\u4E0A\u6216\u4F60\u624B\u724C\u4E2D\u7684\u4E00\u5F20\u3010\u5211\u97AD\u3011\u5F53\u4F5C\u3010\u6740\u3011\u4F7F\u7528",
        filterTarget(card, player, target) {
          const event = _status.event;
          let evt = event;
          if (event._backup) {
            evt = event._backup;
          }
          const pos = target === player ? "hej" : "ej";
          return target.countCards(pos, (card2) => {
            if (card2.name !== "xingbian") {
              return false;
            }
            const sha = get.autoViewAs({ name: "sha", storage: { qianjing: true } }, [card2]);
            if (evt.filterCard(sha, player, event)) {
              return game.hasPlayer((current) => evt.filterTarget(sha, player, current));
            }
          });
        },
        async content(event, trigger, player) {
          const evt = event.getParent(2);
          const target = event.targets[0];
          evt.set("xingbian", true);
          const result = await player.choosePlayerCard(true, target, target === player ? "hej" : "ej").set("filterButton", (button) => {
            const card = button.link;
            return card.name === "xingbian";
          }).forResult();
          game.broadcastAll(
            (result2, name) => {
              lib.skill.psqianjing_backup.viewAs = {
                name,
                cards: [result2],
                storage: { qianjing: true }
              };
              lib.skill.psqianjing_backup.prompt = `\u9009\u62E9${get.translation(name)}\uFF08${get.translation(result2)}\uFF09\u7684\u76EE\u6807`;
            },
            result.links[0],
            "sha"
          );
          evt.set("_backupevent", "psqianjing_backup");
          evt.backup("psqianjing_backup");
          evt.set("openskilldialog", `\u9009\u62E9\u6740\uFF08${get.translation(result.links[0])}\uFF09\u7684\u76EE\u6807`);
          evt.set("norestore", true);
          evt.set("custom", {
            add: {},
            replace: { window() {
            } }
          });
          evt.goto(0);
        },
        ai: {
          respondSha: true,
          skillTagFilter(player, tag) {
            const func = (card) => card.name === "xingbian";
            return game.hasPlayer((current) => current.countCards(current === player ? "hej" : "ej", func));
          },
          order: 1,
          result: {
            player(player, target) {
              if (_status.event.type !== "phase") {
                return 1;
              }
              if (!player.hasValueTarget({ name: "sha" })) {
                return 0;
              }
              return 0.1;
            }
          }
        }
      },
      backup: {
        async precontent(event, trigger, player) {
          const cards = event.result.card.cards;
          event.result.cards = cards;
          const owner = get.owner(cards[0]);
          event.target = owner;
          owner.$give(cards[0], player, false);
          player.popup(event.result.card.name, "metal");
          game.delayx();
          event.getParent().addCount = false;
        },
        filterCard: () => false,
        prompt: "\u8BF7\u9009\u62E9\u3010\u6740\u3011\u7684\u76EE\u6807",
        selectCard: -1,
        log: false
      }
    }
  },
  psbianchi: {
    trigger: {
      player: "phaseJieshuEnd"
    },
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    logTarget(event, player) {
      return game.filterPlayer((current) => current.countCards("ej", (card) => card.name === "xingbian"));
    },
    filter(event, player) {
      const targets = lib.skill.psbianchi.logTarget(event, player);
      return targets && targets.length;
    },
    check(event, player) {
      const targets = lib.skill.psbianchi.logTarget(event, player);
      let eff = 0;
      for (const target of targets) {
        eff += get.sgnAttitude(player, target);
      }
      return eff < 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const lose_list = [];
      for (const target of event.targets) {
        lose_list.push([target, target.getCards("ej", (card) => card.name === "xingbian")]);
      }
      await game.loseAsync({
        lose_list,
        discarder: player
      }).setContent("discardMultiple");
      for (const target of event.targets) {
        const result = await target.chooseControl().set("choiceList", [`\u4EE4${get.translation(player)}\u64CD\u63A7\u4F60\u6267\u884C\u4E00\u4E2A\u4EC5\u80FD\u4F7F\u7528\u4E24\u5F20\u724C\u7684\u51FA\u724C\u9636\u6BB5`, "\u5931\u53BB2\u70B9\u4F53\u529B"]).set(
          "choice",
          (() => {
            if (get.attitude(target, player) > 0) {
              return "\u9009\u9879\u4E00";
            }
            if (get.effect(target, { name: "losehp" }, target, target) > 0 && target.hp > 2) {
              return "\u9009\u9879\u4E8C";
            }
            return "\u9009\u9879\u4E00";
          })()
        ).set("ai", () => _status.event.choice).forResult();
        if (result.control === "\u9009\u9879\u4E00") {
          target.addTempSkill("psbianchi_control", { player: "phaseUseEnd" });
          const next = target.phaseUse();
          next.owner = ["psbianchi", player];
          await next;
        } else {
          await target.loseHp(2);
        }
      }
    },
    subSkill: {
      control: {
        forced: true,
        charlotte: true,
        direct: true,
        trigger: {
          player: "phaseUseBefore"
        },
        filter(event, player) {
          var _a;
          return !player._trueMe && ((_a = event == null ? void 0 : event.owner) == null ? void 0 : _a[1].isIn()) && player !== event.owner[1];
        },
        async content(event, trigger, player) {
          const owner = trigger.owner[1];
          player._trueMe = owner;
          game.addGlobalSkill("autoswap");
          if (player === game.me) {
            game.notMe = true;
            if (!_status.auto) {
              ui.click.auto();
            }
          }
        },
        mod: {
          cardEnabled(card, player) {
            const history = player.getHistory("useCard", (evt) => {
              var _a;
              const phaseUse = evt.getParent("phaseUse", true);
              return (phaseUse == null ? void 0 : phaseUse.player) === player && ((_a = phaseUse.owner) == null ? void 0 : _a[0]) === "psbianchi";
            });
            if ((history == null ? void 0 : history.length) >= 2) {
              return false;
            }
          },
          cardUsable(card, player) {
            return lib.skill.psbianchi_control.mod.cardEnabled.apply(this, arguments);
          },
          cardSavable(card, player) {
            return lib.skill.psbianchi_control.mod.cardEnabled.apply(this, arguments);
          }
        },
        onremove(player) {
          if (player._trueMe) {
            if (player === game.me) {
              if (!game.notMe) {
                game.swapPlayerAuto(player._trueMe);
              } else {
                delete game.notMe;
              }
              if (_status.auto) {
                ui.click.auto();
              }
            }
            delete player._trueMe;
          }
        }
      }
    }
  },
  xingbian_skill: {
    equipSkill: true,
    mod: {
      attackRange(player, distance) {
        return distance + player.countCards("e", (card) => card.name === "xingbian");
      }
    },
    trigger: {
      player: "phaseUseBegin"
    },
    forced: true,
    intro: {
      content(storage, player) {
        let str = "";
        for (const arg of storage) {
          str += `${get.translation(arg[0])}\u547D\u4F60\u653B\u51FB${get.translation(arg[1])}<br>`;
        }
        return str.slice(0, -4);
      }
    },
    logTarget(event, player) {
      return game.filterPlayer((current) => get.nameList(current).includes("yj_tianchuan"));
    },
    filter(event, player) {
      const targets = lib.skill.xingbian_skill.logTarget(event, player);
      return targets && targets.length;
    },
    async content(event, trigger, player) {
      for (const target of event.targets) {
        const result = await target.chooseTarget(`\u5211\u97AD\uFF1A\u4E3A${get.translation(player)}\u6307\u5B9A\u5854\u5854\u5F00\u76EE\u6807`, true, (card, player2, targetx) => targetx !== _status.event.owner).set("owner", player).set("ai", (target2) => get.distance(_status.event.owner, target2) + 1).forResult();
        if (result.bool) {
          if (!player.getStorage("xingbian_skill").length) {
            player.when("phaseJieshuBegin").step(async () => {
              while (player.storage.xingbian_skill.length) {
                const args = player.storage.xingbian_skill.shift();
                let damage = true;
                if (player.getHistory("useCard", (evt) => {
                  var _a;
                  return evt.card.name === "sha" && ((_a = evt.targets) == null ? void 0 : _a.includes(args[1]));
                }).length) {
                  damage = false;
                }
                if (player.getHistory("sourceDamage", (evt) => evt.player === args[1]).length) {
                  damage = false;
                }
                if (damage === true) {
                  args[0].chat("\u8BE5\u7F5A\uFF01");
                  args[0].line(player, "green");
                  await player.damage(player);
                }
              }
              player.unmarkSkill("xingbian_skill");
              delete player.storage.xingbian_skill;
            });
            player.storage.xingbian_skill = [];
          }
          target.line(result.targets[0], "green");
          player.storage.xingbian_skill.push([target, result.targets[0]]);
          player.markSkill("xingbian_skill");
        }
      }
    }
  }
};
var offline_piracyE_default = skills;
export {
  offline_piracyE_default as default
};
