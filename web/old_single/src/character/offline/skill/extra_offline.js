import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //PE神钟会
  pelinjie: {
    audio: "dclinjie",
    marktext: "\u51DB",
    intro: {
      name: "\u51DB\u754C\uFF08\u51DB\uFF09",
      name2: "\u51DB",
      content: "mark"
    },
    group: "pelinjie_effect",
    trigger: { global: "roundStart" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: `###${get.prompt(event.skill)}###\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u7136\u540E\u4EE4\u5176\u83B7\u5F97\u4E00\u4E2A\u300C\u51DB\u300D\u6807\u8BB0`,
        ai(target) {
          return get.damageEffect(target, get.player(), get.player());
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.damage();
      target.addMark(event.name, 1);
    },
    subSkill: {
      effect: {
        audio: "dclinjie",
        forced: true,
        trigger: { global: "damageEnd" },
        filter(event, player) {
          const target = event.player;
          return target !== player && target.hasMark("pelinjie") && target.hasDiscardableCards(target, "h");
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const target = event.targets[0];
          const hs = target.getDiscardableCards(target, "h");
          if (hs.length) {
            const damage = target.countCards("h") === 1;
            await target.chooseToDiscard({ forced: true, position: "h" });
            if (damage) {
              await target.damage();
            }
          }
        }
      }
    }
  },
  peduzhang: {
    audio: "dcduzhang",
    mod: {
      maxHandcard(player, num) {
        return num += player.countMark("pelinjie");
      }
    },
    locked: false,
    forced: true,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      var _a;
      return get.color(event.card) === "black" && ((_a = event.targets) == null ? void 0 : _a.length) === 1;
    },
    async content(event, trigger, player) {
      await player.draw({ num: 1 });
      player.addMark("pelinjie", 1);
    }
  },
  pejianghuo: {
    audio: "dcjianghuo",
    derivation: "pelishi",
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "thunder",
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      const num = game.filterPlayer((target) => target.hasMark("pelinjie")).map((target) => target.countMark("pelinjie")).reduce((sum, cur) => sum + cur, 0);
      return num > game.players.length;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = game.filterPlayer((target) => target !== player && target.hasMark("pelinjie")).map((target) => target.countMark("pelinjie")).reduce((sum, cur) => sum + cur, 0);
      game.filterPlayer((target) => target !== player).forEach((target) => target.clearMark("pelinjie"));
      if (num > 0) {
        player.addMark("pelinjie", num);
      }
      await player.draw({ num: player.countMark("pelinjie") });
      await player.gainMaxHp();
      await player.changeSkills(["pelishi"], ["pelinjie"]);
      player.markSkill("pelinjie");
    },
    ai: { combo: "pelinjie" }
  },
  pelishi: {
    audio: "dclishi",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return !player.hasMark("pelinjie") || game.hasPlayer((current) => !player.getStorage("pelishi_effect").includes(current));
    },
    async cost(event, trigger, player) {
      if (!player.hasMark("pelinjie")) {
        event.result = {
          bool: true
        };
      } else {
        event.result = await player.chooseTarget({
          prompt: get.prompt(event.skill),
          prompt2: "\u4F60\u53EF\u5931\u53BB\u4EFB\u610F\u679A\u201C\u51DB\u201D\u5E76\u9009\u62E9\u7B49\u91CF\u540D\u89D2\u8272\u4EE4\u5176\u4E8E\u5176\u4E0B\u56DE\u5408\u5F00\u59CB\u65F6\u8DF3\u8FC7\u4E00\u4E2A\u9636\u6BB5",
          filterTarget(card, player2, target) {
            return !player2.getStorage("pelishi_effect").includes(target);
          },
          selectTarget: [1, player.countMark("pelinjie")],
          ai(target) {
            if (game.hasPlayer((current) => get.attitude(player, current) > 2 && current.hasCards("j", (card) => ["lebu", "bingliang", "shandian"].includes(card.name)))) {
              return get.attitude(player, target) * (target.hasCards("j", (card) => get.name(card) === "lebu") ? 2 : 0);
            }
            return -get.attitude(get.player(), target);
          }
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      if (!player.hasMark("pelinjie")) {
        await player.damage("thunder");
      } else {
        const targets = event.targets;
        player.removeMark("pelinjie", targets.length);
        player.addSkill(`${event.name}_effect`);
        player.markAuto(`${event.name}_effect`, targets);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: { content: "$\u7684\u56DE\u5408\u5F00\u59CB\u524D\uFF0C\u4F60\u53EF\u8DF3\u8FC7\u5176\u4E00\u4E2A\u9636\u6BB5" },
        trigger: { global: "phaseBefore" },
        filter(event, player) {
          return player.getStorage("pelishi_effect").includes(event.player);
        },
        logTarget: "player",
        async cost(event, trigger, player) {
          var _a;
          player.unmarkAuto(event.skill, [trigger.player]);
          const list = ["phaseZhunbei", "phaseJudge", "phaseDraw", "phaseUse", "phaseDiscard", "phaseJieshu"];
          const result = await player.chooseButton({
            createDialog: [`\u4F60\u53EF\u4EE4${get.translation(trigger.player)}\u8DF3\u8FC7\u672C\u56DE\u5408\u7684\u4E00\u4E2A\u9636\u6BB5`, [list.map((phase) => [phase, get.translation(phase)]), "tdnodes"]],
            ai(button) {
              const { player: player2, target } = get.event();
              if (get.attitude(player2, target) > 0) {
                if (target.hasCards("j", (card) => ["shandian", "lebu", "bingliang"].includes(get.name(card)))) {
                  return button.link === "phaseJudge";
                }
                return button.link === "phaseDiscard";
              }
              if (target.countCards("h") > 4) {
                return button.link === "phaseUse";
              }
              return button.link === ["phaseUse", "phaseDraw"].randomGet();
            }
          }).set("target", trigger.player).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
            event.result = {
              bool: true,
              cost_data: result.links
            };
          }
        },
        async content(event, trigger, player) {
          const {
            cost_data: [phase],
            targets: [target]
          } = event;
          target.skip(phase);
          game.log(target, "\u8DF3\u8FC7\u4E86", `#y${get.translation(phase)}`);
        }
      }
    },
    ai: { combo: "pelinjie" }
  },
  //线下标记神马
  mark_shouli: {
    audio: "shouli",
    addMark(player, name) {
      const next = game.createEvent("gainShouli", false);
      next.player = player;
      next.num = 1;
      next.mark = name;
      next.setContent("emptyEvent");
      if (player.countMark(name)) {
        next.hasMark = true;
      }
      player.addMark(name, 1);
      return next;
    },
    changeMark(player, target, name) {
      const num = player.countMark(name);
      const next = game.createEvent("gainShouli", false);
      next.player = target;
      next.num = num;
      next.mark = name;
      next.setContent("emptyEvent");
      if (target.countMark(name)) {
        next.hasMark = true;
      }
      player.removeMark(name, num, false);
      target.addMark(name, num, false);
      game.log(player, "\u7684", `#g\u201C${get.translation(name)}\u201D`, "\u88AB\u79FB\u52A8\u7ED9\u4E86", target);
      return next;
    },
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      if (name !== "sha" && name !== "shan") {
        return false;
      }
      return !player.getStorage("mark_shouli_used").includes(name) && game.hasPlayer((current) => current !== player && current.hasMark(`mark_shouli_${name === "sha" ? "jun" : "li"}`));
    },
    filter(event, player) {
      if (event.responded || event.mark_shouli || event.type === "wuxie") {
        return false;
      }
      return ["sha", "shan"].some((name) => {
        if (!game.hasPlayer((current) => current !== player && current.hasMark(`mark_shouli_${name === "sha" ? "jun" : "li"}`))) {
          return false;
        }
        if (player.getStorage("mark_shouli_used").includes(name)) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name, storage: { mark_shouli: true }, isCard: true }, "unsure"), player, event);
      });
    },
    filterTarget(card, player, target) {
      var _a;
      if ((_a = ui.selected.targets) == null ? void 0 : _a.length) {
        const owner = ui.selected.targets[0];
        return target === owner.getNext() || target === owner.getPrevious();
      }
      if (target === player) {
        return false;
      }
      const event = _status.event;
      let evt = event;
      if (event._backup) {
        evt = event._backup;
      }
      return ["sha", "shan"].some((name) => {
        const card2 = get.autoViewAs({ name, storage: { mark_shouli: true }, isCard: true }, "unsure");
        const mark = `mark_shouli_${name === "sha" ? "jun" : "li"}`;
        if (!target.hasMark(mark) || player.getStorage("mark_shouli_used").includes(name)) {
          return false;
        }
        if (!evt.filterCard(card2, player, event)) {
          return false;
        }
        if (name === "sha") {
          return !evt.filterTarget || game.hasPlayer((current) => evt.filterTarget(card2, player, current));
        }
        return true;
      });
    },
    selectTarget: 2,
    complexTarget: true,
    multitarget: true,
    delay: false,
    locked: false,
    prompt: "\u5C06\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6240\u6709\u201C\u9A8F\u201D/\u201C\u9A8A\u201D\u79FB\u52A8\u81F3\u5176\u4E0A\u5BB6\u6216\u4E0B\u5BB6\uFF0C\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u3010\u6740\u3011/\u3010\u95EA\u3011",
    async content(event, trigger, player) {
      const evt = event.getParent(2);
      evt.set("mark_shouli", true);
      const list = [];
      const backupx = _status.event;
      _status.event = evt;
      ["sha", "shan"].forEach((name2) => {
        const card = get.autoViewAs({ name: name2, storage: { mark_shouli: true }, isCard: true }, "unsure");
        const mark2 = `mark_shouli_${name2 === "sha" ? "jun" : "li"}`;
        if (!event.targets[0].hasMark(mark2) || player.getStorage("mark_shouli_used").includes(name2)) {
          return false;
        }
        if (name2 === "sha") {
          if (!evt.filterCard(card, player, evt)) {
            return false;
          }
          if (evt.filterTarget && !game.hasPlayer((current) => evt.filterTarget(card, player, current))) {
            return false;
          }
        } else if (!evt.filterCard(card, player, event)) {
          return false;
        }
        list.push(["", "", name2]);
      });
      _status.event = backupx;
      const result = list.length > 1 ? await player.chooseButton(["\u72E9\u9A8A\uFF1A\u9009\u62E9\u4F60\u8981\u89C6\u4E3A\u4F7F\u7528\u7684\u724C", [list, "vcard"]], true).set("ai", (button) => Math.random()).forResult() : {
        bool: true,
        links: list
      };
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      const name = result.links[0][2];
      const mark = `mark_shouli_${name === "sha" ? "jun" : "li"}`;
      get.info(event.name).changeMark(...event.targets, mark);
      player.addTempSkill("mark_shouli_used");
      player.markAuto("mark_shouli_used", name);
      if (evt.name === "chooseToUse") {
        game.broadcastAll((name2) => {
          lib.skill.mark_shouli_backup.viewAs = {
            name: name2,
            storage: { mark_shouli: true },
            isCard: true
          };
          lib.skill.mark_shouli_backup.prompt = `\u9009\u62E9${get.translation(name2)}\u7684\u76EE\u6807`;
        }, name);
        evt.set("_backupevent", "mark_shouli_backup");
        evt.backup("mark_shouli_backup");
        evt.set("openskilldialog", `\u9009\u62E9${get.translation(name)}\u7684\u76EE\u6807`);
        evt.set("norestore", true);
        evt.set("custom", {
          add: {},
          replace: { window() {
          } }
        });
      } else {
        delete evt.result.used;
        delete evt.result.skill;
        evt.result.card = get.autoViewAs({
          name,
          storage: { mark_shouli: true },
          isCard: true
        });
        evt.result.cards = [];
        evt.redo();
        return;
      }
      evt.goto(0);
    },
    mod: {
      targetInRange(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.mark_shouli) {
          return true;
        }
      },
      cardUsable(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.mark_shouli) {
          return Infinity;
        }
      }
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        return get.info("mark_shouli").hiddenCard(player, tag === "respondSha" ? "sha" : "shan");
      },
      order: 2,
      result: {
        player(player, target) {
          var _a;
          const att = Math.max(8, get.attitude(player, target));
          if ((_a = ui.selected.targets) == null ? void 0 : _a.length) {
            return 10 + att;
          }
          if (_status.event.type !== "phase") {
            return 9 - att;
          }
          if (!player.hasValueTarget({ name: "sha" }, false)) {
            return 0;
          }
          return 9 - att;
        }
      }
    },
    derivation: ["mark_shouli_jun", "mark_shouli_li"],
    group: "mark_shouli_init",
    global: "mark_shouli_effect",
    subSkill: {
      effect: {
        trigger: {
          player: ["phaseDrawBegin2", "useCardToPlayer", "damageBegin3", "damageBegin4"],
          source: "damageBegin1"
        },
        filter(event, player, name) {
          var _a, _b;
          const target = name === "damageBegin1" ? event.source : event.player;
          if (!(target == null ? void 0 : target.isIn()) || !game.hasPlayer((current) => current.hasSkill("mark_shouli"))) {
            return false;
          }
          const jun = target.countMark("mark_shouli_jun");
          const li = target.countMark("mark_shouli_li");
          if (name === "damageBegin4") {
            if (jun + li <= 0) {
              return false;
            }
            if (event.hasNature()) {
              return true;
            }
            return ((_a = event.card) == null ? void 0 : _a.name) && ["wanjian", "nanman"].includes(event.card.name);
          }
          if (name === "useCardToPlayer") {
            return ((_b = event.card) == null ? void 0 : _b.name) === "sha" && jun > 2;
          }
          if (event.name === "damage") {
            return li > 2;
          }
          return (jun > 1 || li > 1) && !event.numFixed;
        },
        async cost(event, trigger, player) {
          event.result = {
            bool: true,
            skill_popup: false
          };
        },
        async content(event, trigger, player) {
          var _a, _b;
          const name = event.triggername;
          const target = trigger[name === "damageBegin1" ? "source" : "player"];
          const jun = target.countMark("mark_shouli_jun");
          const li = target.countMark("mark_shouli_li");
          const num = game.countPlayer((current) => current.hasSkill("mark_shouli"));
          switch (name) {
            case "phaseDrawBegin2": {
              if (jun > 1) {
                trigger.num += num;
              }
              if (li > 1) {
                trigger.num += num;
              }
              break;
            }
            case "useCardToPlayer": {
              trigger.target.addTempSkill("fengyin");
              break;
            }
            case "damageBegin1": {
              if (li > 2) {
                game.setNature(trigger, "thunder");
              }
              if (li > 3) {
                trigger.num += num;
              }
              break;
            }
            case "damageBegin3": {
              if (li > 2) {
                game.setNature(trigger, "thunder");
              }
              if (li > 3) {
                trigger.num += num;
              }
              break;
            }
            default: {
              if (jun > 0 && ((_a = target.getPrevious()) == null ? void 0 : _a.isIn()) && target.getPrevious() !== target) {
                get.info("mark_shouli").changeMark(target, target.getPrevious(), "mark_shouli_jun");
              }
              if (li > 0 && ((_b = target.getNext()) == null ? void 0 : _b.isIn()) && target.getNext() !== target) {
                get.info("mark_shouli").changeMark(target, target.getNext(), "mark_shouli_li");
              }
              break;
            }
          }
        },
        locked: false,
        mod: {
          globalFrom(from, to, distance) {
            if (!from.countMark("mark_shouli_jun")) {
              return;
            }
            const num = game.countPlayer((current) => current.hasSkill("mark_shouli"));
            return distance - num;
          },
          globalTo(from, to, distance) {
            if (!to.countMark("mark_shouli_li")) {
              return;
            }
            const num = game.countPlayer((current) => current.hasSkill("mark_shouli"));
            return distance + num;
          }
        }
      },
      used: {
        charlotte: true,
        onremove: true
      },
      backup: {
        async precontent(event, trigger, player) {
          event.result._apply_args = { addSkillCount: false };
          player.popup(event.result.card.name, "metal");
          await game.delayx();
          event.getParent().addCount = false;
        },
        filterCard: () => false,
        prompt: "\u8BF7\u9009\u62E9\u3010\u6740\u3011\u7684\u76EE\u6807",
        selectCard: -1,
        log: false
      },
      init: {
        audio: "mark_shouli",
        trigger: {
          player: "enterGame",
          global: "phaseBefore"
        },
        filter(event, player) {
          if (!game.hasPlayer((current) => current !== player)) {
            return false;
          }
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        async cost(event, trigger, player) {
          event.result = {
            bool: true,
            targets: game.filterPlayer((current) => current !== player)
          };
        },
        async content(event, trigger, player) {
          const marks = [];
          for (let i = 0; i < 4; i++) {
            marks.push("mark_shouli_li");
            if (i < 3) {
              marks.push("mark_shouli_jun");
            }
          }
          for (const target of event.targets) {
            if (!marks.length) {
              break;
            }
            const mark = marks.randomRemove();
            await get.info("mark_shouli").addMark(target, mark);
          }
        }
      },
      jun: {
        markimage2: "image/card/chitu.png",
        nopop: true,
        intro: {
          name: "\u9A8F",
          content(storage, player) {
            const list = ["\u26A1\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1", "\u26A1\u6478\u724C\u9636\u6BB5\u4F60\u989D\u5916\u6478\u4E00\u5F20\u724C", "\u26A1\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u65F6\uFF0C\u4EE4\u5176\u672C\u56DE\u5408\u975E\u9501\u5B9A\u6280\u5931\u6548"];
            const str = "\u26A1\u5F53\u4F60\u53D7\u5230\u5C5E\u6027\u4F24\u5BB3\u6216\u3010\u5357\u86EE\u5165\u4FB5\u3011\u3001\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u5C06\u6240\u6709\u201C\u9A8F\u201D\u79FB\u52A8\u81F3\u4F60\u4E0A\u5BB6";
            if (typeof storage !== "number" || storage <= 0) {
              return str;
            }
            return `${str}<br>${list.slice(0, storage).join("<br>")}`;
          }
        }
      },
      li: {
        markimage2: "image/card/dilu.png",
        nopop: true,
        intro: {
          name: "\u9A8A",
          content(storage, player) {
            const list = ["\u26A1\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB+1", "\u26A1\u6478\u724C\u9636\u6BB5\u4F60\u989D\u5916\u6478\u4E00\u5F20\u724C", "\u26A1\u4F60\u9020\u6210\u6216\u53D7\u5230\u7684\u4F24\u5BB3\u89C6\u4E3A\u96F7\u7535\u4F24\u5BB3", "\u26A1\u4F60\u9020\u6210\u6216\u53D7\u5230\u7684\u4F24\u5BB3+1"];
            const str = "\u26A1\u5F53\u4F60\u53D7\u5230\u5C5E\u6027\u4F24\u5BB3\u6216\u3010\u5357\u86EE\u5165\u4FB5\u3011\u3001\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u5C06\u6240\u6709\u201C\u9A8A\u201D\u79FB\u52A8\u81F3\u4F60\u4E0B\u5BB6";
            if (typeof storage !== "number" || storage <= 0) {
              return str;
            }
            return `${str}<br>${list.slice(0, storage).join("<br>")}`;
          }
        }
      }
    }
  },
  mark_hengwu: {
    audio: "hengwu",
    trigger: {
      global: "gainShouli"
    },
    filter(event, player) {
      const mark = event.mark;
      return event.hasMark && event.player.countMark(mark);
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw(trigger.player.countMark(trigger.mark));
    },
    ai: {
      combo: "mark_shouli"
    }
  },
  //SM神马超
  sm_tuanlian: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "damageEnd"],
      source: "damageSource"
    },
    filter(event, player, name) {
      if (event.name === "damage") {
        const key = name === "damageSource" ? "sourceDamage" : "damage";
        return player.getHistory(key, (evt) => evt.num > 0).indexOf(event) === 0;
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const info = get.info(event.name);
      const characters = info.getCharacters(trigger.name === "damage" ? 1 : 5);
      info.addVisitors(characters, player);
      const next = game.createEvent("addPrettyDerby", false);
      next.player = player;
      next.characters = characters;
      next.setContent("emptyEvent");
      await next;
    },
    onremove(player, skill) {
      get.info(skill).removeVisitors(player.getStorage(skill), player);
    },
    getCharacters(num) {
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      const list = _status.characterlist.filter((name) => {
        const title = get.characterTitle(name);
        if (title.includes("\u9A6C")) {
          return true;
        }
        const surnames = get.characterSurname(name).map((list2) => list2.join(""));
        return surnames.length && surnames.some((surname) => surname.includes("\u9A6C"));
      });
      if (!list.length) {
        return [];
      }
      return list.randomGets(Math.min(list.length, num));
    },
    getSkills(characters, player) {
      if (!player.hasSkill("sm_jingji")) {
        return [];
      }
      const list = [];
      for (const name of characters) {
        const { skills: skills2 } = get.character(name);
        if (Array.isArray(skills2) && skills2.length) {
          list.add(skills2[0]);
        }
      }
      return list;
    },
    addVisitors(characters, player) {
      _status.characterlist.removeArray(characters);
      game.log(player, "\u5C06", `#y${get.translation(characters)}`, "\u52A0\u5165\u4E86", "#g\u201C\u8D5B\u9A6C\u201D");
      game.broadcastAll(
        (player2, characters2) => {
          player2.tempname.addArray(characters2);
          player2.$draw(
            characters2.map((name) => {
              const cardname = `huashen_card_${name}`;
              lib.card[cardname] = {
                fullimage: true,
                image: `character:${name}`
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
      player.markAuto("sm_tuanlian", characters);
    },
    removeVisitors(characters, player) {
      if (Array.isArray(player.tempname)) {
        game.broadcastAll((player2, characters2) => player2.tempname.removeArray(characters2), player, characters);
      }
      player.unmarkAuto("sm_tuanlian", characters);
      _status.characterlist.addArray(characters);
    },
    marktext: "\u9A6C",
    intro: {
      name: "\u8D5B\u9A6C",
      mark(dialog, storage, player) {
        if (!storage || !storage.length) {
          return "\u5F53\u524D\u6CA1\u6709\u201C\u8D5B\u9A6C\u201D";
        }
        dialog.addSmall([storage, "character"]);
        const skills2 = lib.skill.sm_tuanlian.getSkills(storage, player);
        if (skills2.length) {
          dialog.addText(`<li>\u5F53\u524D\u53EF\u7528\u6280\u80FD\uFF1A${get.translation(skills2)}`, false);
        }
      }
    },
    ai: {
      combo: "sm_jingji"
    }
  },
  sm_jingji: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      if (!player.getStorage("sm_tuanlian").length) {
        return false;
      }
      const equip = get.autoViewAs({ name: "sm_prettyDerby", isCard: true });
      if (event.filterCard(equip, player, event)) {
        return true;
      }
      return get.inpileVCardList((info) => {
        if (!["trick", "basic"].includes(info[0])) {
          return false;
        }
        const card = get.autoViewAs({ name: info[2], nature: info[3], isCard: true });
        return event.filterCard(card, player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (!["trick", "basic"].includes(info[0])) {
            return false;
          }
          const card = get.autoViewAs({ name: info[2], nature: info[3], isCard: true });
          return event.filterCard(card, player, event);
        });
        const equip = get.autoViewAs({ name: "sm_prettyDerby", isCard: true });
        if (event.filterCard(equip, player, event)) {
          list.add(["equip", "", "sm_prettyDerby"]);
        }
        const dialog = ui.create.dialog("\u7ADE\u6FC0", [list, "vcard"], "hidden");
        return dialog;
      },
      check(button) {
        if (get.event().getParent().type !== "phase") {
          return 1;
        }
        const card = get.autoViewAs({ name: button.link[2], nature: button.link[3], isCard: true });
        return get.player().getUseValue(card);
      },
      prompt(links, player) {
        return `\u79FB\u53BB\u4E00\u5F20\u201C\u8D5B\u9A6C\u201D\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528${get.translation(links[0][3] || "")}${get.translation(links[0][2])}`;
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true
          },
          selectCard: -1,
          filterCard: () => false,
          popname: true,
          log: false,
          manualConfirm: true,
          async precontent(event, trigger, player2) {
            var _a;
            const characters = player2.getStorage("sm_tuanlian").slice(0);
            const result = characters.length > 1 ? await player2.chooseButton(["\u7ADF\u6FC0\uFF1A\u79FB\u53BB\u4E00\u5F20\u201C\u8D5B\u9A6C\u201D", [characters, "character"]], true).forResult() : {
              bool: true,
              links: characters
            };
            if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
              player2.logSkill("sm_jingji");
              get.info("sm_tuanlian").removeVisitors(result.links, player2);
              game.log(player2, "\u79FB\u53BB\u4E86", `#y${get.translation(result.links)}`);
              const next = game.createEvent("removePrettyDerby", false);
              next.player = player2;
              next.characters = result.links;
              next.setContent("emptyEvent");
              await next;
            }
            const type = get.type(event.result.card);
            player2.when({
              player: "useCard"
            }).filter((evt) => evt.getParent() === event.getParent()).step(async (event2, trigger2, player3) => {
              var _a2;
              if (type === "basic") {
                (_a2 = trigger2.baseDamage) != null ? _a2 : trigger2.baseDamage = 1;
                trigger2.baseDamage++;
              }
              if (type === "trick") {
                await player3.draw();
              }
            });
          }
        };
      }
    },
    hiddenCard(player, name) {
      if (!["trick", "basic"].includes(get.type(name))) {
        return false;
      }
      return player.getStorage("sm_tuanlian").length;
    },
    init(player, skill) {
      player.addSkill("sm_jingji_load");
    },
    onremove(player, skill) {
      const skills2 = get.info("sm_tuanlian").getSkills(player.getStorage("sm_tuanlian"), player);
      if (skills2 == null ? void 0 : skills2.length) {
        player.removeInvisibleSkill(skills2);
      }
      player.removeSkill("sm_jingji_load");
    },
    ai: {
      order: 2,
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
        }
      },
      combo: "sm_tuanlian"
    },
    group: ["sm_jingji_remove", "sm_jingji_trigger"],
    subSkill: {
      remove: {
        audio: "sm_jingji",
        trigger: { player: ["useSkill", "logSkillBegin"] },
        forced: true,
        locked: false,
        filter(event, player) {
          const skill = get.sourceSkillFor(event);
          const name = "sm_tuanlian";
          if (!player.invisibleSkills.includes(skill)) {
            return false;
          }
          return get.info(name).getSkills(player.getStorage(name), player).includes(skill);
        },
        async content(event, trigger, player) {
          var _a;
          const name = "sm_tuanlian";
          const skill = get.sourceSkillFor(trigger);
          const info = get.info(name);
          const visitors = player.getStorage(name).filter((namex) => {
            var _a2;
            return (_a2 = get.character(namex).skills) == null ? void 0 : _a2.includes(skill);
          });
          if (!(visitors == null ? void 0 : visitors.length)) {
            return;
          }
          const result = visitors.length > 1 ? await player.chooseButton(["\u7ADF\u6FC0\uFF1A\u79FB\u53BB\u4E00\u5F20\u201C\u8D5B\u9A6C\u201D", [visitors, "character"]], true).forResult() : {
            bool: true,
            links: visitors
          };
          if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
            info.removeVisitors(result.links, player);
            game.log(player, "\u79FB\u53BB\u4E86", `#y${get.translation(result.links[0])}`);
            const next = game.createEvent("removePrettyDerby", false);
            next.player = player;
            next.characters = result.links;
            next.setContent("emptyEvent");
            await next;
          }
        }
      },
      trigger: {
        trigger: { player: "triggerInvisible" },
        forced: true,
        forceDie: true,
        popup: false,
        charlotte: true,
        priority: 10,
        filter(event, player, name, indexedData) {
          if (event.revealed) {
            return false;
          }
          const info = get.info(event.skill);
          if (info.charlotte) {
            return false;
          }
          const skills2 = lib.skill.sm_tuanlian.getSkills(player.getStorage("sm_tuanlian"), player);
          game.expandSkills(skills2);
          if (!skills2.includes(event.skill)) {
            return false;
          }
          return lib.filter.filterTrigger(event, player, name, event.skill, indexedData);
        },
        async content(evt, event, player) {
          var _a;
          const info = get.info(event.skill);
          if (info.slient) {
            return;
          }
          const trigger = evt._trigger;
          const check = info.check;
          let str;
          if (info.prompt) {
            str = info.prompt;
          } else {
            if (typeof info.logTarget === "string") {
              str = get.prompt(event.skill, trigger[info.logTarget], player);
            } else if (typeof info.logTarget === "function") {
              const logTarget = info.logTarget(trigger, player, trigger.triggername, trigger.indexedData);
              if (((_a = get.itemtype(logTarget)) == null ? void 0 : _a.indexOf("player")) === 0) {
                str = get.prompt(event.skill, logTarget, player);
              }
            } else {
              str = get.prompt(event.skill, null, player);
            }
          }
          if (typeof str === "function") {
            str = str(trigger, player, trigger.triggername, trigger.indexedData);
          }
          const next = player.chooseBool(`\u7ADF\u6FC0\uFF1A${str}`);
          next.set("yes", !info.check || info.check(trigger, player, trigger.triggername, trigger.indexedData));
          next.set("hsskill", event.skill);
          next.set("forceDie", true);
          next.set("ai", () => _status.event.yes);
          if (typeof info.prompt2 === "function") {
            next.set("prompt2", info.prompt2(trigger, player, trigger.triggername, trigger.indexedData));
          } else if (typeof info.prompt2 === "string") {
            next.set("prompt2", info.prompt2);
          } else if (info.prompt2 !== false) {
            if (lib.dynamicTranslate[event.skill]) {
              next.set("prompt2", lib.dynamicTranslate[event.skill](player, event.skill));
            } else if (lib.translate[`${event.skill}_info`]) {
              next.set("prompt2", lib.translate[`${event.skill}_info`]);
            }
          }
          if (trigger.skillwarn) {
            if (next.prompt2) {
              next.set("prompt2", `<span class="thundertext">${trigger.skillwarn}\u3002</span>${next.prompt2}`);
            } else {
              next.set("prompt2", trigger.skillwarn);
            }
          }
          const result = await next.forResult();
          if (result == null ? void 0 : result.bool) {
            if (!info.cost) {
              trigger.revealed = true;
            }
          } else {
            trigger.untrigger();
            trigger.cancelled = true;
          }
        }
      },
      load: {
        trigger: {
          player: ["addPrettyDerby", "removePrettyDerby"]
        },
        filter(event, player) {
          var _a;
          return (_a = event.characters) == null ? void 0 : _a.length;
        },
        direct: true,
        firstDo: true,
        charlotte: true,
        init(player, skill) {
          player.addSkillBlocker(skill);
        },
        onremove(player, skill) {
          player.removeSkillBlocker(skill);
        },
        skillBlocker(skill, player) {
          if (!player.invisibleSkills.includes(skill) || skill === "sm_tuanlian" || skill === "sm_jingji") {
            return false;
          }
          return !player.hasSkill("sm_jingji");
        },
        async content(event, trigger, player) {
          const skills2 = get.info("sm_tuanlian").getSkills(trigger.characters, player);
          if (!(skills2 == null ? void 0 : skills2.length)) {
            return;
          }
          if (trigger.name === "addPrettyDerby") {
            player.addInvisibleSkill(skills2);
          } else {
            player.removeInvisibleSkill(skills2);
          }
        }
      }
    }
  },
  sm_kuangchi: {
    audio: 2,
    trigger: {
      source: "dieAfter"
    },
    filter(event, player) {
      const target = event.player;
      if (event.reserveOut || target.maxHp <= 0) {
        return false;
      }
      return player.getStorage("sm_tuanlian").length;
    },
    logTarget: "player",
    async cost(event, trigger, player) {
      var _a;
      const names = player.getStorage("sm_tuanlian");
      const target = trigger.player;
      const result = await player.chooseButton([get.prompt(event.skill, target), [names, "character"]]).set("ai", () => Math.random()).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        event.result = {
          bool: true,
          cost_data: result.links[0]
        };
      }
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const name = event.cost_data;
      trigger.cancel();
      const names = get.nameList(target);
      const result = names.length > 1 ? await player.chooseControl(names).set("ai", () => {
        const { controls } = get.event();
        return controls.slice().sort((a, b) => get.rank(b, true) - get.rank(a, true))[0];
      }).set("prompt", "\u8BF7\u9009\u62E9\u66FF\u6362\u7684\u6B66\u5C06\u724C").forResult() : { control: names[0] };
      if (result.control) {
        get.info("sm_tuanlian").removeVisitors([name], player);
        game.log(player, "\u79FB\u53BB\u4E86", `#y${get.translation(name)}`);
        const next = game.createEvent("removePrettyDerby", false);
        next.player = player;
        next.characters = [name];
        next.setContent("emptyEvent");
        await next;
        await target.reviveEvent(2);
        let doubleDraw = false;
        const num = (get.character(name).maxHp || get.character(name).hp) - (get.character(result.control).maxHp || get.character(result.control).hp);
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
        await target.reinitCharacter(result.control, name);
        const owner = player["zombieshibian"] || player;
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
              lib.translate[identity] = "\u9A6C";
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
          owner,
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
        if (doubleDraw) {
          await target.doubleDraw();
        }
      }
    },
    ai: {
      combo: "sm_tuanlian"
    }
  },
  sm_kulian: {
    audio: 2,
    trigger: {
      player: "enterGame",
      global: "phaseBefore"
    },
    filter(event, player) {
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    forced: true,
    logTarget(event, player) {
      return game.filterPlayer(() => true);
    },
    async content(event, trigger, player) {
      const func = async (target) => {
        const card = get.cardPile2((card3) => get.subtypes(card3).containsSome("equip3", "equip4", "equip6"), "random");
        if (card) {
          target.$gain2(card);
          await target.equip(card);
        }
        const card2 = game.createCard2("sm_mabian", "heart", 13);
        target.$gain2(card2);
        await target.equip(card2);
        await game.delayx();
      };
      await game.doAsyncInOrder(event.targets, func);
      game.addGlobalSkill("sm_kulian_prettyDerby");
    },
    derivation: "sm_kulian_reward",
    subSkill: {
      prettyDerby: {
        trigger: {
          global: ["roundStart", "roundEnd", "loseAsyncAfter", "gainAfter", "addJudgeAfter", "equipAfter", "addToExpansionAfter"],
          source: "damageSource",
          player: "loseAfter"
        },
        filter(event, player, name) {
          var _a, _b;
          if (name === "roundStart") {
            return !event._PerttyDerbyed;
          }
          if (name === "roundEnd") {
            return (_a = _status.prettyDerbyDoing) == null ? void 0 : _a.length;
          }
          if (event.name === "damage") {
            if (!player.getEquip("sm_mabian") || player.hasSkill("sm_kulian_damaged")) {
              return false;
            }
            return event.player !== player && event.player.getEquip("sm_mabian");
          }
          const es = (_b = event.getl(player)) == null ? void 0 : _b.es;
          return (es == null ? void 0 : es.length) && es.some((card) => card.name === "sm_mabian");
        },
        direct: true,
        async content(event, trigger, player) {
          switch (event.triggername) {
            case "roundStart": {
              trigger.set("_PerttyDerbyed", true);
              game.log("#y\u65B0\u4E00\u8F6E\u8D5B\u9A6C\u6BD4\u8D5B\u5F00\u59CB\uFF01");
              const list = get.info(event.name).initList(event.name);
              list.forEach((obj, index) => {
                game.log(`\u672C\u8F6E\u8D5B\u9A6C\u5956\u52B1${index + 1}\uFF1A`, `#g${obj.info}[\u5956\u52B1\uFF1A${obj.reward}]`);
              });
              game.broadcastAll((list2) => {
                _status.prettyDerbyDoing = list2;
              }, list);
              const target = game.findPlayer((current) => current.hasSkill("sm_kulian"));
              const func = async (target2) => {
                target2.markSkill(event.name);
              };
              if (target) {
                await func(target);
              } else {
                await game.doAsyncInOrder(
                  game.filterPlayer(() => true),
                  func
                );
              }
              return;
            }
            case "roundEnd": {
              game.log("#y\u8D5B\u9A6C\u6BD4\u8D5B\u7ED3\u675F");
              await game.doAsyncInOrder(
                game.filterPlayer(() => true),
                async (target) => {
                  target.unmarkSkill(event.name);
                }
              );
              const next = game.createEvent("perttyDerbyEnd", false);
              next.set("rewards", _status.prettyDerbyDoing);
              next.setContent("emptyEvent");
              await next;
              while (_status.prettyDerbyDoing.length) {
                const map = _status.prettyDerbyDoing.shift();
                game.broadcastAll((list) => {
                  _status.prettyDerbyDoing = list;
                }, _status.prettyDerbyDoing);
                const targets = game.filterPlayer((current) => current.getEquip("sm_mabian")).sort((a, b) => map.filter(b) - map.filter(a));
                if (!targets.length) {
                  continue;
                }
                if (targets.length > 1 && map.filter(targets[0]) === map.filter(targets[1])) {
                  continue;
                }
                const target = targets[0];
                game.log(target, "\u6267\u884C\u4E86\u8D5B\u9A6C\u5956\u52B1\uFF1A", `#g${map.reward}`);
                await map.content(target);
              }
              return;
            }
            case "damageSource": {
              player.addTempSkill("sm_kulian_damaged");
              player.logSkill("sm_kulian", trigger.player);
              await player.draw();
              return;
            }
            default: {
              game.log(player, "#y\u9000\u8D5B\u4E86\uFF01");
              await event.trigger("withdrawPrettyDerby");
              return;
            }
          }
        },
        mod: {
          targetInRange(card, player) {
            if (player.getEquip("sm_mabian") && ["equip3", "equip4", "equip6"].some((slot) => player.getEquip(slot))) {
              return true;
            }
          }
        },
        intro: {
          content(_storage) {
            const list = _status.prettyDerbyDoing;
            if (!(list == null ? void 0 : list.length)) {
              return "\u672A\u8FDB\u884C\u6BD4\u8D5B";
            }
            return list.map((obj, index) => App({ obj, index })).join("<br />");
            function App(props) {
              const { obj, index } = props;
              const html2 = String.raw;
              return html2`
								目标${index + 1}: ${obj.info}
								<br />
								<ul>
									<li><span style="font-family: yuanli">奖励：${obj.reward}</span></li>
								</ul>
							`;
            }
          }
        },
        rewardList: [
          {
            info: "\u53D7\u5230\u4F24\u5BB3\u552F\u4E00\u6700\u591A",
            reward: "\u56DE\u590D\u5168\u90E8\u4F53\u529B",
            filter(player) {
              return player.getRoundHistory("damage").reduce((sum, evt) => sum + evt.num, 0);
            },
            async content(player) {
              if (player.isDamaged()) {
                await player.recoverTo(player.maxHp);
              }
            }
          },
          {
            info: "\u624B\u724C\u6570\u552F\u4E00\u6700\u591A",
            reward: "\u624B\u724C\u4E0A\u9650\u6539\u4E3A\u4F53\u529B\u4E0A\u9650",
            filter(player) {
              return player.countCards("h");
            },
            async content(player) {
              player.addSkill("sm_kulian_yingzi");
            }
          },
          {
            info: "\u4F53\u529B\u503C\u552F\u4E00\u6700\u9AD8",
            reward: "\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650",
            filter(player) {
              return player.getHp();
            },
            async content(player) {
              await player.gainMaxHp();
            }
          },
          {
            info: "\u88C5\u5907\u533A\u724C\u6570\u552F\u4E00\u6700\u591A",
            reward: "\u83B7\u5F97\u4E00\u5F20\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u724C",
            filter(player) {
              return player.countCards("e");
            },
            async content(player) {
              var _a;
              const targets = game.filterPlayer((current) => current !== player && current.countGainableCards(player, "e"));
              if (!(targets == null ? void 0 : targets.length)) {
                return;
              }
              const result = targets.length > 1 ? await player.chooseTarget("\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u88C5\u5907\u724C", (card, player2, target2) => player2 !== target2 && target2.countGainableCards(player2, "e"), true).set("ai", (target2) => {
                const player2 = get.player();
                return get.effect(target2, { name: "shunshou_copy2", position: "e" }, player2, player2);
              }).forResult() : {
                bool: true,
                targets
              };
              if (!(result == null ? void 0 : result.bool) || !((_a = result.targets) == null ? void 0 : _a.length)) {
                return;
              }
              const target = result.targets[0];
              await player.gainPlayerCard(target, "e", true);
            }
          },
          {
            info: "\u51FB\u6740\u6570\u552F\u4E00\u6700\u591A",
            reward: "\u6267\u884C\u4E00\u4E2A\u4EC5\u6709\u51FA\u724C\u9636\u6BB5\u7684\u989D\u5916\u56DE\u5408",
            filter(player) {
              return game.getRoundHistory("everything", (evt) => evt.name === "die" && evt.source === player).length;
            },
            async content(player) {
              const next = player.insertPhase("sm_kulian");
              next.phaseList = ["phaseUse"];
              next._noTurnOver = true;
            }
          },
          {
            info: "\u4F7F\u7528\u724C\u6570\u552F\u4E00\u6700\u591A",
            reward: "\u6478\u4E94\u5F20\u724C",
            filter(player) {
              return player.getRoundHistory("useCard").length;
            },
            async content(player) {
              await player.draw(5);
            }
          },
          {
            info: "\u9020\u6210\u4F24\u5BB3\u552F\u4E00\u6700\u591A",
            reward: "\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3+1",
            filter(player) {
              return player.getRoundHistory("sourceDamage").reduce((sum, evt) => sum + evt.num, 0);
            },
            async content(player) {
              const skill = "sm_kulian_sha";
              player.addSkill(skill);
              player.addMark(skill, 1, false);
            }
          }
        ],
        initList(skill) {
          if (!_status.prettyDerbyList || _status.prettyDerbyList.length < 2) {
            _status.prettyDerbyList = get.info(skill).rewardList.slice(0);
          }
          const list = _status.prettyDerbyList.randomRemove(2);
          game.broadcastAll((list2) => {
            _status.prettyDerbyList = list2;
          }, _status.prettyDerbyList);
          return list;
        }
      },
      yingzi: {
        charlotte: true,
        mark: true,
        intro: {
          content: "\u4F60\u7684\u624B\u724C\u4E0A\u9650\u6539\u4E3A\u4F53\u529B\u4E0A\u9650"
        },
        mod: {
          maxHandcardBase(player, num) {
            return player.maxHp;
          }
        }
      },
      sha: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u4F7F\u7528\u6740\u9020\u6210\u7684\u4F24\u5BB3+#"
        },
        trigger: {
          source: "damageBegin1"
        },
        filter(event, player) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) === "sha" && player.countMark("sm_kulian_sha");
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
        }
      },
      damaged: {
        charlotte: true
      },
      reward: {
        nobracket: true,
        nopop: true
      }
    }
  },
  sm_lema: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      if (event.type === "wuxie") {
        return false;
      }
      return get.inpileVCardList((info) => get.type(info[2]) === "basic").some((card) => event.filterCard(get.autoViewAs({ name: card[2], nature: card[3], isCard: true }), player, event));
    },
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => get.type(info[2]) === "basic").filter((card) => event.filterCard(get.autoViewAs({ name: card[2], nature: card[3], isCard: true }), player, event));
        return ui.create.dialog("\u4E50\u9A6C", [list, "vcard"], "hidden");
      },
      check(button) {
        const event = get.event().getParent();
        if (event.type !== "phase") {
          return 1;
        }
        return get.player().getUseValue(get.autoViewAs({ name: button.link[2], nature: button.link[3], isCard: true }));
      },
      prompt(links) {
        const num = Math.max(
          1,
          game.countPlayer((current) => current.getCards("e", (card) => get.subtypes(card).containsSome("equip3", "equip4", "equip6")).length)
        );
        return `\u89C6\u4E3A\u4F7F\u7528${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u5E76\u6478${get.cnNumber(num)}\u5F20\u724C`;
      },
      backup(links, player) {
        return {
          audio: "sm_lema",
          selectCard: -1,
          filterCard: () => false,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true
          },
          popname: true,
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("sm_lema");
            const num = Math.max(
              1,
              game.countPlayer((current) => current.getCards("e", (card) => get.subtypes(card).containsSome("equip3", "equip4", "equip6")).length)
            );
            await player2.draw(num);
          }
        };
      }
    },
    hiddenCard(player, name) {
      if (player.getStat("skill").sm_lema) {
        return false;
      }
      return get.type(name) === "basic";
    },
    ai: {
      order: 10,
      respondShan: true,
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        return get.info("sm_lema").hiddenCard(player, tag.slice("respond".length).toLowerCase());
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
    subSkill: {
      backup: {}
    }
  },
  sm_chaoxuan: {
    audio: 2,
    trigger: {
      global: "perttyDerbyEnd"
    },
    filter(event, player) {
      var _a;
      return (_a = event.rewards) == null ? void 0 : _a.length;
    },
    forced: true,
    async content(event, trigger, player) {
      for (const reward of trigger.rewards) {
        game.log(player, "\u6267\u884C\u4E86\u8D5B\u9A6C\u5956\u52B1\uFF1A", `#g${reward.reward}`);
        await reward.content(player);
      }
    }
  },
  sm_wandou: {
    audio: 2,
    trigger: {
      global: "withdrawPrettyDerby"
    },
    filter(event, player) {
      return event.player.getHp() !== 1;
    },
    check(event, player) {
      const bool1 = event.player.getHp() > 1;
      const bool2 = get.attitude(player, event.player) > 0;
      return bool1 !== bool2;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const num = target.getHp() - 1;
      if (num > 0) {
        await target.loseHp(num);
      } else if (num < 0) {
        await target.recoverTo(1);
      }
    }
  },
  sm_mabian_skill: {
    equipSkill: true,
    onremove: true,
    charlotte: true
  },
  //神贾诩
  jxlianpo: {
    init: () => {
      game.addGlobalSkill("jxlianpo_global");
    },
    onremove: () => {
      if (!game.hasPlayer((i) => i.hasSkill("jxlianpo", null, null, false), true)) {
        game.removeGlobalSkill("jxlianpo_global");
      }
    },
    trigger: { global: "dieAfter" },
    filter(event, player) {
      if (lib.skill.jxlianpo.getMax(event.player).length <= 1) {
        return false;
      }
      return event.source && event.source.isIn();
    },
    forced: true,
    logTarget: "source",
    getMax: (dead) => {
      const curs = game.players.slice(0);
      if (get.itemtype(dead) === "player" && !curs.includes(dead)) {
        curs.push(dead);
      }
      const map = {
        zhu: curs.reduce((count, current) => {
          let num = 0;
          if (["zhu", "zhong", "mingzhong"].includes(current.identity)) {
            num++;
          }
          num += current.countMark("jxlianpo_mark_zhong");
          return num + count;
        }, 0),
        fan: curs.reduce((count, current) => {
          let num = 0;
          if (current.identity === "fan") {
            num++;
          }
          num += current.countMark("jxlianpo_mark_fan");
          return num + count;
        }, 0),
        nei: curs.reduce((count, current) => {
          let num = 0;
          if (current.identity === "nei") {
            num++;
          }
          num += current.countMark("jxlianpo_mark_nei");
          return num + count;
        }, 0),
        commoner: curs.reduce((count, current) => {
          let num = 0;
          if (current.identity === "commoner") {
            num++;
          }
          num += current.countMark("jxlianpo_mark_commoner");
          return num + count;
        }, 0)
      };
      let population = 0;
      let identities = [];
      for (const i in map) {
        const curPopulation = map[i];
        if (curPopulation >= population) {
          if (curPopulation > population) {
            identities = [];
          }
          identities.add(i);
          population = curPopulation;
        }
      }
      return identities;
    },
    group: "jxlianpo_show",
    async content(event, trigger, player) {
      const source = trigger.source;
      source.chooseDrawRecover(2, true);
    },
    mark: true,
    intro: {
      content: () => `\u573A\u4E0A\u6700\u5927\u9635\u8425\u4E3A${lib.skill.jxlianpo.getMax().map((i) => {
        if (i === "zhu") {
          return "\u4E3B\u5FE0";
        }
        return get.translation(`${i}2`);
      }).join("\u3001")}`
    },
    $createButton(item, type, position, noclick, node) {
      node = ui.create.identityCard(item, position, noclick);
      node.link = item;
      return node;
    },
    subSkill: {
      show: {
        trigger: { global: "roundStart" },
        filter(event, player) {
          const list = lib.config.mode_config.identity.identity.lastItem.slice();
          list.removeArray(
            game.filterPlayer().map((i) => {
              let identity = i.identity;
              if (identity === "mingzhong") {
                identity = "zhong";
              }
              return identity;
            })
          );
          return list.length;
        },
        forced: true,
        async content(event, trigger, player) {
          const list = lib.config.mode_config.identity.identity.lastItem.slice();
          const needRemoved = game.filterPlayer().map((current) => {
            const identity = current.identity;
            return identity === "mingzhong" ? "zhong" : identity;
          });
          list.removeArray(needRemoved).unique();
          const cards = [list, createCard];
          const title = '###\u70BC\u9B44\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u8EAB\u4EFD###<div class="text center">\u4F60\u9009\u62E9\u7684\u8EAB\u4EFD\u5BF9\u5E94\u7684\u9635\u8425\u89D2\u8272\u6570\u4E8E\u672C\u8F6E\u5185\u89C6\u4E3A+1</div>';
          const next = player.chooseButton([title, cards], true);
          const result = await next.forResult();
          const choice = result.links[0];
          const mark = `jxlianpo_mark_${choice}`;
          player.when({ global: "roundStart" }, false).assign({
            firstDo: true
          }).filter((evt) => evt !== trigger).step(async (event2, trigger2, player2) => {
            for (const storage in player2.storage) {
              if (storage.startsWith("jxlianpo_mark_")) {
                player2.clearMark(storage);
              }
            }
          });
          player.addMark(mark, 1, false);
          event.videoId = lib.status.videoId++;
          const createDialog = (player2, identity, id) => {
            const dialog = ui.create.dialog(`${get.translation(player2)}\u5C55\u793A\u4E86\u201C${get.translation(`${identity}2`)}\u201D\u7684\u8EAB\u4EFD\u724C<br>`, "forcebutton");
            dialog.videoId = id;
            ui.create.spinningIdentityCard(identity, dialog);
          };
          game.broadcastAll(createDialog, player, choice, event.videoId);
          let color = "";
          if (choice === "zhong") {
            color = "#y";
          } else if (choice === "fan") {
            color = "#g";
          } else if (choice === "nei") {
            color = "#b";
          }
          game.log(player, "\u5C55\u793A\u4E86", `${color}${get.translation(`${choice}2`)}`, "\u7684\u8EAB\u4EFD\u724C");
          await game.delay(3);
          game.broadcastAll("closeDialog", event.videoId);
          return;
          function createCard(item, type, position, noclick, node) {
            return lib.skill.jxlianpo.$createButton(item, type, position, noclick, node);
          }
        }
      },
      global: {
        mod: {
          maxHandcard(player, num) {
            if (!lib.skill.jxlianpo.getMax().includes("fan")) {
              return;
            }
            return num - game.countPlayer((current) => current !== player && current.hasSkill("jxlianpo"));
          },
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              if (!lib.skill.jxlianpo.getMax().includes("fan")) {
                return;
              }
              return num + game.countPlayer((current) => current.hasSkill("jxlianpo"));
            }
          },
          attackRange(player, num) {
            if (!lib.skill.jxlianpo.getMax().includes("fan")) {
              return;
            }
            return num + game.countPlayer((current) => current.hasSkill("jxlianpo"));
          },
          cardSavable(card, player, target) {
            if (card.name === "tao" && !player.hasSkill("jxlianpo")) {
              if (!lib.skill.jxlianpo.getMax().includes("zhu")) {
                return;
              }
              if (player === target) {
                return;
              }
              return false;
            }
          },
          playerEnabled(card, player, target) {
            if (card.name === "tao" && !player.hasSkill("jxlianpo")) {
              if (!lib.skill.jxlianpo.getMax().includes("zhu")) {
                return;
              }
              if (player === target) {
                return;
              }
              return false;
            }
          }
        },
        trigger: { player: "dieAfter" },
        filter: () => !game.hasPlayer((i) => i.hasSkill("jxlianpo", null, null, false), true),
        silent: true,
        forceDie: true,
        content: () => {
          game.removeGlobalSkill("jxlianpo_global");
        }
      }
    }
  },
  jxzhaoluan: {
    audio: 4,
    logAudio: () => 2,
    trigger: { global: "dieBegin" },
    filter(event, player) {
      return event.getParent().name === "dying" && event.player.isIn();
    },
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    logTarget: "player",
    check(event, player) {
      if (event.source && event.source.isIn() && get.attitude(player, event.source) > 0 && player.identity === "fan") {
        return false;
      }
      return get.attitude(player, event.player) > 3.5;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      player.awakenSkill(event.name);
      trigger.cancel();
      const skills2 = target.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        if (info && !info.charlotte && !get.is.locked(skill)) {
          return true;
        }
      });
      if (skills2.length) {
        await target.removeSkills(skills2);
      }
      await target.gainMaxHp(3);
      const num = 3 - target.getHp(true);
      if (num > 0) {
        await target.recover(num);
      }
      target.draw(4);
      player.addSkill("jxzhaoluan_effect");
      player.markAuto("jxzhaoluan_effect", target);
    },
    ai: {
      expose: 0.5,
      threaten: 3
    },
    subSkill: {
      effect: {
        audio: ["jxzhaoluan3.mp3", "jxzhaoluan4.mp3"],
        enable: "phaseUse",
        filter(event, player) {
          return player.getStorage("jxzhaoluan_effect").some((i) => i.isIn());
        },
        filterTarget(card, player, target) {
          return !player.getStorage("jxzhaoluan_hit").includes(target);
        },
        line: false,
        locked: true,
        charlotte: true,
        promptfunc() {
          const bodies = _status.event.player.getStorage("jxzhaoluan_effect").filter((i) => i.isIn());
          return `\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4F60\u4EE4${get.translation(bodies)}${bodies.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u4F60\u5BF9\u9009\u62E9\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002`;
        },
        delay: false,
        async content(event, trigger, player) {
          const bodies = player.getStorage("jxzhaoluan_effect").filter((target2) => target2.isIn());
          let result;
          if (bodies.length === 1) {
            result = { bool: true, targets: bodies };
          } else {
            result = await player.chooseTarget("\u5146\u4E71\uFF1A\u8BF7\u9009\u62E9\u88AB\u51CF\u4E0A\u9650\u7684\u5080\u5121", true, (card, player2, target2) => get.event().targets.includes(target2)).set("targets", bodies).set("ai", (target2) => 8 - get.attitude(_status.event.player, target2)).forResult();
          }
          if (!result.bool) {
            return;
          }
          const target = result.targets[0];
          player.line(target);
          await target.loseMaxHp();
          await game.delayex();
          player.line(target);
          await event.targets[0].damage();
          if (!player.storage.jxzhaoluan_hit) {
            player.when("phaseUseAfter").step(async (event2, trigger2, player2) => {
              delete player2.storage.jxzhaoluan_hit;
            });
          }
          player.markAuto("jxzhaoluan_hit", event.targets);
        },
        ai: {
          order: 9,
          result: {
            player(player) {
              const bodies = player.getStorage("jxzhaoluan_effect").filter((i) => i.isIn());
              let body;
              if (bodies.length === 1) {
                body = bodies[0];
              } else {
                body = bodies.sort((a, b) => get.attitude(player, a) - get.attitude(player, b))[0];
              }
              if (get.attitude(player, body) > 4 && !body.isDamaged() && body.getHp() <= 2) {
                return -10;
              }
              return 0;
            },
            target(player, target) {
              return Math.sign(get.damageEffect(target, player, target));
            }
          }
        }
      }
    }
  },
  //26珍藏神黄月英
  zc26_cangqiao: {
    trigger: {
      player: "useCard",
      global: "roundStart"
    },
    filter(event, player) {
      if (event.name === "useCard") {
        if (!["duanjian", "serafuku", "yonglv"].includes(event.card.name)) {
          return false;
        }
        return player.countCards("h") < player.maxHp;
      }
      return true;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseBool(get.prompt(event.skill), () => true).forResult();
    },
    async content(event, trigger, player) {
      if (trigger.name === "useCard") {
        await player.drawTo(player.maxHp);
      } else {
        if (!_status.zc26_cangqiao) {
          game.broadcastAll(() => {
            _status.zc26_cangqiao = [
              { name: "duanjian", number: 13, suit: "club" },
              { name: "serafuku", number: 9, suit: "heart" },
              { name: "yonglv", number: 13, suit: "club" }
            ];
            for (const info of _status.zc26_cangqiao) {
              if (!lib.inpile.includes(info.name)) {
                lib.inpile.add(info.name);
              }
            }
          });
        }
        const list = ["duanjian", "serafuku", "yonglv"];
        const cards = [];
        for (const name of list) {
          let card = get.discardPile(name);
          if (card) {
            cards.add(card);
          } else {
            const info = _status.zc26_cangqiao.find((i) => i.name === name);
            if (info) {
              game.broadcastAll((info2) => {
                _status.zc26_cangqiao.remove(info2);
              }, info);
              card = game.createCard2(name, info.suit, info.number);
              card.addCardtag("gifts");
              cards.add(card);
            }
          }
        }
        if (cards.length) {
          await player.gain(cards, "draw2");
        }
      }
    }
  },
  zc26_shenxie: {
    usable: 1,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      if (!event.targets.includes(player) || event.targets.length !== 1) {
        return false;
      } else if (get.color(event.card) !== "black") {
        return false;
      }
      const storage = player.getStorage(
        "zc26_shenxie",
        lib.inpile.filter((name) => get.type(name) === "delay")
      );
      if (!storage.some((name) => player.hasUseTarget(name))) {
        return false;
      }
      return game.hasPlayer((current) => current.countCards("ej", { type: "equip" }));
    },
    async cost(event, trigger, player) {
      const storage = player.getStorage(
        event.skill,
        lib.inpile.filter((name) => get.type(name) === "delay")
      ).filter((name) => player.hasUseTarget(name));
      const choice = storage.map((name) => [name, player.getUseValue(get.autoViewAs({ name, isCard: false }, "unsure"))]).reduce(
        (max, info) => {
          if (max[1] < info[1]) {
            return info;
          }
          return max;
        },
        [null, 0]
      )[0];
      const result = await player.chooseTarget(get.prompt2(event.skill), (_, player2, target) => target.countCards("ej", { type: "equip" })).set("ai", (target) => {
        const { player: player2, choice: choice2 } = get.event();
        const es = target.getCards("ej", { type: "equip" });
        if (!choice2) {
          return 0;
        }
        if (get.attitude(player2, target) > 0) {
          return 10 - Math.min(...es.map((card) => get.equipValue(card)));
        }
        return Math.max(...es.map((card) => get.equipValue(card)));
      }).set("choice", choice).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        targets: result == null ? void 0 : result.targets,
        cost_data: choice
      };
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target],
        cost_data: choice
      } = event;
      const result = await player.choosePlayerCard(target, `###\u795E\u68B0###\u5C06${get.translation(target)}\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u5F53\u4F5C\u5EF6\u65F6\u9526\u56CA\u724C\u4F7F\u7528`, "ej", true).set("filterButton", ({ link }) => get.type(link) === "equip").set("ai", ({ link }) => {
        const { player: player2, target: target2 } = get.event();
        if (get.attitude(player2, target2) > 0) {
          return 10 - get.equipValue(link);
        }
        return get.equipValue(link);
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const storage = player.getStorage(
          event.name,
          lib.inpile.filter((name) => get.type(name) === "delay")
        ).filter((name) => player.hasUseTarget(name));
        const { links } = await player.chooseVCardButton(true, "\u795E\u68B0\uFF1A\u8BF7\u9009\u62E9\u8981\u4F7F\u7528\u7684\u5EF6\u65F6\u9526\u56CA\u724C", storage.slice()).set("ai", ({ link: [_, __, name] }) => {
          const { player: player2, choice: choice2 } = get.event();
          if (choice2) {
            return name === choice2;
          }
          return player2.getUseValue(name);
        }).set("choice", choice).forResult();
        if (links == null ? void 0 : links.length) {
          const name = links[0][2];
          storage.remove(name);
          if (!storage.length) {
            storage.addArray(lib.inpile.filter((name2) => get.type(name2) === "delay"));
          }
          player.setStorage(event.name, storage, true);
          await player.chooseUseTarget({ name, storage: { equipEnable: true }, isCard: false }, result.cards, true);
        }
      }
    }
  },
  zc26_huaxiu: {
    usable: 1,
    enable: "phaseUse",
    onChooseToUse(event) {
      if (game.online) {
        return;
      }
      event.set(
        "zc26_huaxiu",
        ["duanjian", "serafuku", "yonglv"].filter((i) => i in lib.card)
      );
    },
    filter(event, player) {
      var _a;
      return (_a = event.zc26_huaxiu) == null ? void 0 : _a.length;
    },
    manualConfirm: true,
    async content(event, trigger, player) {
      var _a;
      const list = event.getParent(2).zc26_huaxiu.map((name) => [get.type(name), "", name]);
      const result = await player.chooseButton(true, ["\u5316\u673D", "\u9009\u62E9\u8981\u5347\u7EA7\u7684\u88C5\u5907", [list, "vcard"]]).set("ai", (button) => {
        const player2 = get.player();
        const name = button.link[2];
        const num = game.countPlayer((current) => {
          const hs = current.countVCards("h", (card) => name === card.name);
          const es = current.countVCards("e", (card) => name === card.name);
          const js = current.countVCards("j", (card) => get.type(card) === "delay" && card.storage.equipEnable && name === get.name(card, false));
          return get.sgnAttitude(player2, current) * (es + js + current === player2 ? hs : 0);
        });
        return num;
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        let check = function(name2, target, method) {
          if (method === "e") {
            return target.hasVCard({ name: name2 }, "e");
          } else if (method === "j") {
            return target.hasVCard((card) => {
              var _a2;
              if (!((_a2 = card.storage) == null ? void 0 : _a2.equipEnable)) {
                return false;
              }
              return card.cards.some((cardx) => cardx.name === name2);
            }, "j");
          }
          return false;
        };
        const name = result.links[0][2];
        const map = {
          duanjian: "zc26_zhuge",
          serafuku: "zc26_bagua",
          yonglv: "zc26_lingling"
        };
        game.log(player, "\u5C06", `#y${get.translation({ name })}`, "\u5347\u7EA7\u4E3A", `#y${get.translation({ name: map[name] })}`);
        player.addTempSkill("zc26_huaxiu_restore", { player: "phaseBegin" });
        game.broadcastAll(
          (name2, player2, map2) => {
            var _a2, _b, _c, _d;
            if (!_status.zc26_huaxiu_origin) {
              _status.zc26_huaxiu_origin = {};
              for (const name3 of ["duanjian", "serafuku", "yonglv"]) {
                _status.zc26_huaxiu_origin[name3] = {
                  info: lib.card[name3],
                  translate: lib.translate[name3],
                  translate2: lib.translate[`${name3}_info`]
                };
              }
            }
            lib.card[name2] = lib.card[map2[name2]];
            lib.translate[name2] = lib.translate[map2[name2]];
            lib.translate[`${name2}_info`] = lib.translate[`${map2[name2]}_info`];
            (_b = (_a2 = _status).zc26_huaxiu) != null ? _b : _a2.zc26_huaxiu = {};
            (_d = (_c = _status.zc26_huaxiu)[name2]) != null ? _d : _c[name2] = [];
            _status.zc26_huaxiu[name2].add(player2);
            lib.init.sheet(`
							.card[data-card-name = "${name2}"]>.image {
								background-image: url(${lib.assetURL}image/card/${map2[name2]}.png) !important;
							}
						`);
          },
          name,
          player,
          map
        );
        const removeSkill = get.skillsFromEquips([{ name }]);
        const addSkill = get.skillsFromEquips([{ name: map[name] }]);
        for (const current of game.players) {
          const keepSkills = Object.values(current.additionalSkills).flat();
          const removeSkill2 = removeSkill.slice().removeArray(keepSkills);
          if (removeSkill2.length) {
            current.removeSkill(removeSkill2);
          }
          if (check(name, current, "j")) {
            current.addSkill(addSkill);
          }
          if (check(name, current, "e")) {
            current.addEquipTrigger({ name: map[name] });
          }
          const vcards = current.getVCards("e", { name });
          while (vcards.length) {
            const vcard = vcards.shift();
            current.$addVirtualEquip(vcard, vcard.cards);
          }
        }
      }
    },
    subSkill: {
      restore: {
        charlotte: true,
        onremove(player, skill) {
          get.info(skill).contentx.apply(this, [null, null, player]);
        },
        trigger: { player: "phaseBegin" },
        filter(event, player) {
          var _a, _b;
          for (const name of ["duanjian", "serafuku", "yonglv"]) {
            if ((_b = (_a = _status.zc26_huaxiu) == null ? void 0 : _a[name]) == null ? void 0 : _b.includes(player)) {
              return true;
            }
          }
          return false;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          get.info(event.name).contentx.apply(this, arguments);
        },
        contentx(event, trigger, player) {
          game.broadcastAll((player2) => {
            var _a, _b;
            for (const name of ["duanjian", "serafuku", "yonglv"]) {
              if ((_b = (_a = _status.zc26_huaxiu) == null ? void 0 : _a[name]) == null ? void 0 : _b.includes(player2)) {
                _status.zc26_huaxiu[name].remove(player2);
                lib.init.sheet(`
									.card[data-card-name = "${name}"]>.image {
										background-image: url(${lib.assetURL}image/card/${name}.png) !important;
									}
								`);
              }
            }
          }, player);
          function check(name, target, method) {
            if (method === "e") {
              return target.hasVCard({ name }, "e");
            } else if (method === "j") {
              return target.hasVCard((card) => {
                var _a;
                if (!((_a = card.storage) == null ? void 0 : _a.equipEnable)) {
                  return false;
                }
                return card.cards.some((cardx) => cardx.name === name);
              }, "j");
            }
            return false;
          }
          const map = {
            duanjian: "zc26_zhuge",
            serafuku: "zc26_bagua",
            yonglv: "zc26_lingling"
          };
          for (const name of ["duanjian", "serafuku", "yonglv"]) {
            if (name in _status.zc26_huaxiu && !_status.zc26_huaxiu[name].length) {
              game.log(`#y${get.translation({ name })}`, "\u7684\u6548\u679C\u8FD8\u539F\u4E86");
              game.broadcastAll((name2) => {
                delete _status.zc26_huaxiu[name2];
              }, name);
              lib.card[name] = _status.zc26_huaxiu_origin[name].info;
              lib.translate[name] = _status.zc26_huaxiu_origin[name].translate;
              lib.translate[`${name}_info`] = _status.zc26_huaxiu_origin[name].translate2;
              const addSkill = get.skillsFromEquips([{ name }]);
              const removeSkill = get.skillsFromEquips([{ name: map[name] }]);
              for (const current of game.players) {
                const keepSkills = Object.values(current.additionalSkills).flat();
                const removeSkill2 = removeSkill.slice().removeArray(keepSkills);
                if (removeSkill2.length) {
                  current.removeSkill(removeSkill2);
                }
                if (check(name, current, "j")) {
                  current.addSkill(addSkill);
                } else if (check(name, current, "e")) {
                  current.addEquipTrigger({ name });
                }
                const vcards = current.getVCards("e", { name });
                while (vcards.length) {
                  const vcard = vcards.shift();
                  current.$addVirtualEquip(vcard, vcard.cards);
                }
              }
            }
          }
        }
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  zc26_zhuge_skill: {
    equipSkill: true,
    firstDo: true,
    locked: true,
    audio: "zhuge_skill",
    mod: {
      cardUsable(card, player, num) {
        const cards = player.getCards("e", (card2) => get.name(card2) === "zc26_zhuge");
        if (card.name === "sha") {
          if (!cards.length || player.hasSkill("zc26_zhuge_skill", null, false) || cards.some((card2) => card2 !== _status.zc26_zhuge_temp && !ui.selected.cards.includes(card2))) {
            if (get.is.versus() || get.is.changban()) {
              return num + 3;
            }
            return Infinity;
          }
        }
      },
      cardEnabled2(card, player) {
        if (!_status.event.addCount_extra || player.hasSkill("zc26_zhuge_skill", null, false)) {
          return;
        }
        const cards = player.getCards("e", (card2) => get.name(card2) === "zc26_zhuge");
        if (card && cards.includes(card)) {
          let cardz;
          try {
            cardz = get.card();
          } catch (e) {
            return;
          }
          if (!cardz || cardz.name !== "sha") {
            return;
          }
          _status.zc26_zhuge_temp = card;
          const bool = lib.filter.cardUsable(get.autoViewAs(cardz, ui.selected.cards.concat([card])), player);
          delete _status.zc26_zhuge_temp;
          if (!bool) {
            return false;
          }
        }
      }
    },
    trigger: { player: ["useCard1", "useCardToPlayered"] },
    filter(event, player, triggername) {
      if (event.card.name !== "sha") {
        return false;
      }
      if (event.name === "useCard") {
        return !event.audioed && player.countUsed("sha", true) > 1 && event.getParent().type === "phase";
      }
      return game.dead.length && event.target.countCards("h");
    },
    async cost(event, trigger, player) {
      if (trigger.name === "useCard") {
        event.result = { bool: true };
      } else {
        event.result = await player.chooseTarget(`###${get.prompt(event.skill)}###\u4EE4\u4EFB\u610F\u540D\u6B7B\u4EA1\u89D2\u8272\u4F9D\u6B21\u89C2\u770B${get.translation(trigger.target)}\u624B\u724C\u5E76\u53EF\u4EE5\u91CD\u94F8\u5176\u4E2D\u4E00\u5F20\u724C`, [1, game.dead.length]).set("filterTarget", (_, player2, target) => target.isDead()).set("ai", (target) => get.attitude(get.player(), target) > 0).set("deadTarget", true).forResult();
      }
    },
    async content(event, trigger, player) {
      var _a;
      if (trigger.name === "useCard") {
        trigger.audioed = true;
      } else {
        event.targets.sortBySeat(_status.currentPhase);
        for (const current of event.targets) {
          if (!current.isDead()) {
            continue;
          }
          await current.viewHandcards(trigger.target);
          const cards = trigger.target.getCards("h", (card) => lib.filter.cardRecastable(card, trigger.target, trigger.target));
          if (!cards.length) {
            return;
          }
          const result = await current.chooseCardButton(`\u8BF7\u9009\u62E9\u91CD\u94F8${get.translation(trigger.target)}\u7684\u4E00\u5F20\u624B\u724C`, cards).set("ai", ({ link }) => {
            const { player: player2, target } = get.event();
            if (get.attitude(player2, target) > 0) {
              return 20 - get.value(link);
            }
            return get.value(link);
          }).set("target", trigger.target).set("forceDie", true).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
            await trigger.target.recast(result.links);
          }
        }
      }
    }
  },
  zc26_bagua_skill: {
    equipSkill: true,
    audio: "bagua_skill",
    trigger: { player: ["chooseToRespondBegin", "chooseToUseBegin"] },
    filter(event, player) {
      if (event.responded) {
        return false;
      }
      if (event.zc26_bagua_skill) {
        return false;
      }
      if (!event.filterCard || !event.filterCard(get.autoViewAs({ name: "shan" }, []), player, event)) {
        return false;
      }
      if (event.name === "chooseToRespond" && !lib.filter.cardRespondable(get.autoViewAs({ name: "shan" }, []), player, event)) {
        return false;
      }
      if (player.hasSkillTag("unequip2")) {
        return false;
      }
      const evt = event.getParent();
      if (evt.player && evt.player.hasSkillTag("unequip", false, {
        name: evt.card ? evt.card.name : null,
        target: player,
        card: evt.card
      })) {
        return false;
      }
      return true;
    },
    check(event, player) {
      if (!event) {
        return true;
      }
      if (event.ai) {
        const ai2 = event.ai;
        const tmp = _status.event;
        _status.event = event;
        const result = ai2({ name: "shan" }, _status.event.player, event);
        _status.event = tmp;
        return result > 0;
      }
      const type = event.name === "chooseToRespond" ? "respond" : "use";
      const evt = event.getParent();
      if (player.hasSkillTag("noShan", null, type)) {
        return false;
      }
      if (!evt || !evt.card || !evt.player || player.hasSkillTag("useShan", null, type)) {
        return true;
      }
      if (evt.card && evt.player && player.isLinked() && game.hasNature(evt.card) && get.attitude(player, evt.player._trueMe || evt.player) > 0) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      trigger.zc26_bagua_skill = true;
      if (game.dead.length) {
        const { targets } = await player.chooseTarget(`###${get.prompt(event.name)}###\u4EE4\u4E00\u540D\u6B7B\u4EA1\u89D2\u8272\u535C\u7B973`).set("filterTarget", (_, player2, target) => target.isDead()).set("ai", (target) => get.attitude(get.player(), target) > 0).set("deadTarget", true).forResult();
        if (targets == null ? void 0 : targets.length) {
          player.line(targets[0]);
          game.log(player, "\u4EE4", targets[0], "\u535C\u7B973");
          await targets[0].chooseToGuanxing(3).set("forceDie", true);
        }
      }
      const result = await player.judge("zc26_bagua", (card) => get.color(card) === "red" ? 1.5 : -0.5).set("judge2", (result2) => result2.bool).forResult();
      if (result.bool > 0) {
        trigger.untrigger();
        trigger.set("responded", true);
        trigger.result = { bool: true, card: get.autoViewAs({ name: "shan", isCard: true }, []), cards: [] };
      }
    },
    ai: {
      respondShan: true,
      freeShan: true,
      skillTagFilter(player, tag, arg) {
        if (tag !== "respondShan" && tag !== "freeShan") {
          return;
        }
        if (player.hasSkillTag("unequip2")) {
          return false;
        }
        if (!arg || !arg.player) {
          return true;
        }
        if (arg.player.hasSkillTag("unequip", false, {
          target: player
        })) {
          return false;
        }
        return true;
      },
      effect: {
        target(card, player, target, effect) {
          if (target.hasSkillTag("unequip2")) {
            return;
          }
          if (player.hasSkillTag("unequip", false, {
            name: card ? card.name : null,
            target,
            card
          }) || player.hasSkillTag("unequip_ai", false, {
            name: card ? card.name : null,
            target,
            card
          })) {
            return;
          }
          if (get.tag(card, "respondShan")) {
            return 0.5;
          }
        }
      }
    }
  },
  zc26_lingling_skill: {
    equipSkill: true,
    trigger: {
      player: "phaseZhunbeiBegin",
      global: "roundEnd"
    },
    getIndex(event, player) {
      if (event.name === "phaseZhunbei") {
        return 1;
      }
      const es = player.getCards("e", (card) => {
        var _a;
        return ((_a = get.info(card)) == null ? void 0 : _a.name) === "zc26_lingling";
      });
      const js = player.getCards("j", (card) => {
        var _a;
        if (get.type(card) !== "delay") {
          false;
        }
        const vcard = card[card.cardSymbol];
        if (!vcard || !((_a = vcard.storage) == null ? void 0 : _a.equipEnable)) {
          return false;
        }
        return vcard.cards.some((cardx) => {
          var _a2;
          return ((_a2 = get.info(cardx)) == null ? void 0 : _a2.name) === "zc26_lingling";
        });
      });
      return es.concat(js);
    },
    filter(event, player, triggername, card) {
      var _a, _b;
      if (event.name === "phaseZhunbei") {
        return true;
      }
      if (!game.dead.length) {
        return false;
      }
      return !((_b = (_a = event.next[event.next.length - 1]) == null ? void 0 : _a.zc26_lingling) == null ? void 0 : _b.includes(card));
    },
    forced: true,
    async content(event, trigger, player) {
      var _a, _b;
      if (trigger.name === "phaseZhunbei") {
        const { targets } = await player.chooseTarget(`\u8EE8\u8EE8\uFF1A\u9009\u62E9\u4E00\u540D\u89D2\u8272\u5BF9\u5176\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3`, true).set("ai", (target) => get.damageEffect(target, get.player(), get.player(), "thunder")).forResult();
        if (targets == null ? void 0 : targets.length) {
          await targets[0].damage(player, "thunder");
        }
      } else {
        (_b = (_a = trigger.next[trigger.next.length - 1]).zc26_lingling) != null ? _b : _a.zc26_lingling = [];
        trigger.next[trigger.next.length - 1].zc26_lingling.add(event.indexedData);
        const targets = game.dead.slice();
        const map = await game.chooseAnyOL(targets, get.info(event.name).chooseControl, [player, event.indexedData]).forResult();
        for (const target of targets) {
          const source = game.findPlayer((current) => current.hasCard((card) => card === event.indexedData, "ej"));
          let aim;
          const control = map.get(target).control;
          if (control === "\u4E0A\u5BB6") {
            aim = source == null ? void 0 : source.previous;
          } else if (control === "\u4E0B\u5BB6") {
            aim = source == null ? void 0 : source.next;
          }
          if (!source || !aim) {
            return;
          }
          await target.moveCard(true, source, aim, (card) => {
            const cardx = get.event().card;
            if (get.itemtype(card) === "card") {
              return card === cardx;
            }
            return card === cardx[cardx.cardSymbol];
          }).set("card", event.indexedData).set("forceDie", true).setContent(async (event2, trigger2, player2) => {
            var _a2, _b2;
            if (player2.canMoveCard(null, event2.nojudge, event2.sourceTargets, event2.aimTargets, event2.filter, event2.canReplace ? "canReplace" : "noReplace")) {
              const source2 = event2.sourceTargets[0];
              const aim2 = event2.aimTargets[0];
              let position = "j";
              event2.result = {
                bool: true,
                links: [event2.card],
                card: event2.card
              };
              if (source2.getCards("e").includes(event2.card)) {
                position = "e";
                await aim2.equip(event2.card);
              } else {
                await aim2.addJudge(event2.card, (_a2 = event2.card) == null ? void 0 : _a2.cards);
              }
              if ((_b2 = event2.card.cards) == null ? void 0 : _b2.length) {
                source2.$give(event2.card.cards, aim2, false);
              }
              game.log(source2, "\u7684", event2.card, "\u88AB\u79FB\u52A8\u7ED9\u4E86", aim2);
              event2.result.position = position;
              await game.delay();
            }
          });
        }
      }
    },
    chooseControl(player, source, card, eventId) {
      return player.chooseControl(["\u4E0A\u5BB6", "\u4E0B\u5BB6"]).set("prompt", "\u8EE8\u8EE8\uFF1A\u79D8\u5BC6\u9009\u62E9\u4E00\u4E2A\u65B9\u5411").set("prompt2", `\u4EE4${get.translation(source)}\u7684${get.translation(card)}\u79FB\u52A8\u81F3\u5176\u4E0A\u5BB6\u6216\u4E0B\u5BB6`).set("ai", () => {
        const controls = get.event().controls.slice();
        return get.event().getRand() < 0.5 ? controls[0] : controls[1];
      }).set("id", eventId).set("_global_waiting", true);
    }
  },
  //神貂蝉&高达一号
  xinlonghun: {
    audio: "longhun",
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing() || player.needsToDiscard() < 2) {
          return num;
        }
        const suit = get.suit(card, player);
        if (suit === "heart") {
          return num - 3.6;
        }
      },
      aiValue(player, card, num) {
        if (num <= 0) {
          return num;
        }
        const suit = get.suit(card, player);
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
      aiUseful(player, card, num) {
        if (num <= 0) {
          return num;
        }
        const suit = get.suit(card, player);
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
    prompt: "\u5C06\u2666\u624B\u724C\u5F53\u505A\u706B\u3010\u6740\u3011\uFF0C\u2665\u624B\u724C\u5F53\u505A\u3010\u6843\u3011\uFF0C\u2663\u624B\u724C\u5F53\u505A\u3010\u95EA\u3011\uFF0C\u2660\u624B\u724C\u5F53\u505A\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\u6216\u6253\u51FA",
    viewAs(cards, player) {
      if (cards.length) {
        let name = false;
        let nature = null;
        switch (get.suit(cards[0], player)) {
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
    check(card) {
      const player = _status.event.player;
      if (_status.event.type === "phase") {
        let max = 0;
        let name2;
        const list = ["sha", "tao"];
        const map = { sha: "diamond", tao: "heart" };
        for (const name of list) {
          if (player.countCards("hs", (card2) => (name !== "sha" || get.value(card2) < 5) && get.suit(card2, player) === map[name]) > 0 && player.getUseValue({ name, nature: name === "sha" ? "fire" : null }) > 0) {
            const temp = get.order({ name, nature: name === "sha" ? "fire" : null });
            if (temp > max) {
              max = temp;
              name2 = map[name];
            }
          }
        }
        if (name2 === get.suit(card, player)) {
          return name2 === "diamond" ? 5 - get.value(card) : 20 - get.value(card);
        }
        return 0;
      }
      return 1;
    },
    position: "hs",
    filterCard(card, player, event) {
      event = event || _status.event;
      const filter = event._backup.filterCard;
      const name = get.suit(card, player);
      if (name === "club" && filter({ name: "shan", cards: [card] }, player, event)) {
        return true;
      }
      if (name === "diamond" && filter({ name: "sha", cards: [card], nature: "fire" }, player, event)) {
        return true;
      }
      if (name === "spade" && filter({ name: "wuxie", cards: [card] }, player, event)) {
        return true;
      }
      if (name === "heart" && filter({ name: "tao", cards: [card] }, player, event)) {
        return true;
      }
      return false;
    },
    filter(event, player) {
      const filter = event.filterCard;
      if (filter(get.autoViewAs({ name: "sha", nature: "fire" }, "unsure"), player, event) && player.countCards("hs", { suit: "diamond" })) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "shan" }, "unsure"), player, event) && player.countCards("hs", { suit: "club" })) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "tao" }, "unsure"), player, event) && player.countCards("hs", { suit: "heart" })) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "wuxie" }, "unsure"), player, event) && player.countCards("hs", { suit: "spade" })) {
        return true;
      }
      return false;
    },
    logAudio(event, player) {
      return `longhun${4 - lib.suit.indexOf(get.suit(event.cards[0], player))}.mp3`;
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        let name;
        switch (tag) {
          case "respondSha":
            name = "diamond";
            break;
          case "respondShan":
            name = "club";
            break;
          case "save":
            name = "heart";
            break;
        }
        if (!player.countCards("hs", { suit: name })) {
          return false;
        }
      },
      order(item, player) {
        if (player && _status.event.type === "phase") {
          let max = 0;
          const list = ["sha", "tao"];
          const map = { sha: "diamond", tao: "heart" };
          for (const name of list) {
            if (player.countCards("hs", (card) => (name !== "sha" || get.value(card) < 5) && get.suit(card, player) === map[name]) > 0 && player.getUseValue({
              name,
              nature: name === "sha" ? "fire" : null
            }) > 0) {
              const temp = get.order({
                name,
                nature: name === "sha" ? "fire" : null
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
    hiddenCard(player, name) {
      if (name === "wuxie" && _status.connectMode && player.countCards("hs") > 0) {
        return true;
      }
      if (name === "wuxie") {
        return player.countCards("hs", { suit: "spade" }) > 0;
      }
      if (name === "tao") {
        return player.countCards("hs", { suit: "heart" }) > 0;
      }
    }
  },
  zhanjiang: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      const players = game.filterPlayer();
      for (const current of players) {
        if (current !== player && current.getEquips("qinggang").length > 0) {
          return true;
        }
      }
    },
    async content(event, trigger, player) {
      const players = game.filterPlayer();
      for (const current of players) {
        if (current === player) {
          continue;
        }
        const equips = current.getEquips("qinggang");
        if (equips.length > 0) {
          player.line(current, "green");
          await player.gain(equips, current, "give", "bySelf");
        }
      }
    }
  },
  boss_juejing: {
    audio: "juejing",
    audioname2: {
      dc_zhaoyun: "dcjuejing"
    },
    trigger: { player: "phaseDrawBefore" },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      noh: true,
      nogain: true
    },
    group: "boss_juejing2"
  },
  boss_juejing2: {
    audio: "juejing",
    sourceSkill: "boss_juejing",
    audioname2: {
      dc_zhaoyun: "dcjuejing"
    },
    mod: {
      aiOrder(player, card, num) {
        if (num > 0) {
          return num;
        }
        if (card.name === "zhuge" && player.getCardUsable("sha", true) < 6) {
          return 1;
        }
      },
      aiValue(player, card, num) {
        if (card.name === "zhuge") {
          return 60 / (1 + player.getCardUsable("sha", true));
        }
      },
      aiUseful(player, card, num) {
        if (card.name === "zhuge") {
          return 60 / (1 + player.getCardUsable("sha", true));
        }
      }
    },
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    filter(event, player) {
      if (event.name === "gain" && event.player === player) {
        return player.countCards("h") > 4;
      }
      let evt = event.getl(player);
      if (!evt || !evt.hs || evt.hs.length === 0 || player.countCards("h") >= 4) {
        return false;
      }
      evt = event;
      for (let i = 0; i < 4; i++) {
        evt = evt.getParent("boss_juejing2");
        if (evt.name !== "boss_juejing2") {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const num = 4 - player.countCards("h");
      if (num > 0) {
        await player.draw({ num, nodelay: true });
      } else {
        await player.chooseToDiscard("h", true, -num, "allowChooseAll");
      }
    },
    ai: {
      freeSha: true,
      freeShan: true,
      skillTagFilter() {
        return true;
      }
    }
  },
  dcjuejing: { audio: 2 },
  meihun: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin",
      target: "useCardToTargeted"
    },
    direct: true,
    filter(event, player) {
      if (event.name !== "phaseJieshu" && event.card.name !== "sha") {
        return false;
      }
      return game.hasPlayer((current) => current !== player && current.countCards("h"));
    },
    async content(event, trigger, player) {
      let result = await player.chooseTarget(get.prompt2("meihun"), (card, player2, target2) => target2 !== player2 && target2.countCards("h") > 0).set("ai", (target2) => {
        const player2 = _status.event.player;
        const att = get.attitude(player2, target2);
        if (att > 0) {
          return 0;
        }
        return 0.1 - att / target2.countCards("h");
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("meihun", target);
      event.target = target;
      result = await player.chooseControl(lib.suit).set("prompt", "\u8BF7\u9009\u62E9\u4E00\u79CD\u82B1\u8272").set("ai", () => lib.suit.randomGet()).forResult();
      const suit = result.control;
      player.chat(get.translation(suit + 2));
      game.log(player, "\u9009\u62E9\u4E86", `#y${get.translation(suit + 2)}`);
      if (target.countCards("h", { suit })) {
        result = await target.chooseCard("h", `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20${get.translation(suit)}\u82B1\u8272\u7684\u624B\u724C`, true, (card, player2) => get.suit(card, player2) === _status.event.suit).set("suit", suit).forResult();
      } else {
        await player.discardPlayerCard(target, true, "h", "visible");
        return;
      }
      if (result.bool && result.cards && result.cards.length) {
        await target.give(result.cards, player, "give");
      }
    }
  },
  //Connect Mode support after Angel Beats! -2nd beat-
  huoxin: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (game.countPlayer() < 3) {
        return false;
      }
      for (const suit of lib.suit) {
        if (player.countCards("h", { suit }) > 1) {
          return true;
        }
      }
      return false;
    },
    complexCard: true,
    position: "h",
    filterCard(card, player) {
      if (!ui.selected.cards.length) {
        const suit = get.suit(card);
        return player.countCards("h", (card2) => card !== card2 && get.suit(card2, player) === suit) > 0;
      }
      return get.suit(card, player) === get.suit(ui.selected.cards[0], player);
    },
    selectCard: 2,
    selectTarget: 2,
    filterTarget: lib.filter.notMe,
    multitarget: true,
    multiline: true,
    delay: false,
    discard: false,
    lose: false,
    check(card) {
      return 6 - get.value(card);
    },
    targetprompt: ["\u62FC\u70B9\u53D1\u8D77\u4EBA", "\u62FC\u70B9\u76EE\u6807"],
    async content(event, trigger, player) {
      const { targets, cards } = event;
      const list = [];
      for (const [index, target] of targets.entries()) {
        list.push([target, cards[index]]);
      }
      await game.loseAsync({
        gain_list: list,
        player,
        cards,
        giver: player,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
      await game.delayx();
      if (!targets[0].canCompare(targets[1])) {
        return;
      }
      const result = await targets[0].chooseToCompare(targets[1]).forResult();
      if (result.winner !== targets[0]) {
        targets[0].addMark("huoxin", 1);
      }
      if (result.winner !== targets[1]) {
        targets[1].addMark("huoxin", 1);
      }
    },
    marktext: "\u9B45",
    intro: {
      name: "\u9B45\u60D1",
      name2: "\u9B45\u60D1",
      content: "mark"
    },
    group: "huoxin_control",
    ai: {
      order: 1,
      result: {
        target(player, target) {
          if (target.hasMark("huoxin")) {
            return -2;
          }
          return -1;
        }
      }
    }
  },
  huoxin_control: {
    audio: "huoxin",
    forced: true,
    trigger: { global: "phaseBeginStart" },
    sourceSkill: "huoxin",
    filter(event, player) {
      return player !== event.player && !event.player._trueMe && event.player.countMark("huoxin") > 1;
    },
    logTarget: "player",
    skillAnimation: true,
    animationColor: "key",
    async content(event, trigger, player) {
      trigger.player.removeMark("huoxin", trigger.player.countMark("huoxin"));
      trigger.player._trueMe = player;
      game.addGlobalSkill("autoswap");
      if (trigger.player === game.me) {
        game.notMe = true;
        if (!_status.auto) {
          ui.click.auto();
        }
      }
      trigger.player.addSkill("huoxin2");
    }
  },
  huoxin2: {
    trigger: {
      player: ["phaseAfter", "dieAfter"],
      global: "phaseBeforeStart"
    },
    lastDo: true,
    charlotte: true,
    forceDie: true,
    forced: true,
    silent: true,
    sourceSkill: "huoxin",
    async content(event, trigger, player) {
      player.removeSkill("huoxin2");
    },
    onremove(player) {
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
  },
  //官盗S特015神马超
  psshouli: {
    audio: "shouli",
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      if (player !== _status.currentPhase && (name === "sha" || name === "shan")) {
        return true;
      }
    },
    filter(event, player) {
      if (event.responded || event.psshouli || event.type === "wuxie") {
        return false;
      }
      if (game.hasPlayer((current) => current.getEquips(4).length > 0) && event.filterCard(
        get.autoViewAs(
          {
            name: "sha",
            storage: { psshouli: true }
          },
          "unsure"
        ),
        player,
        event
      )) {
        return true;
      }
      if (game.hasPlayer((current) => current.getEquips(3).length > 0) && event.filterCard(
        get.autoViewAs(
          {
            name: "shan",
            storage: { psshouli: true }
          },
          "unsure"
        ),
        player,
        event
      )) {
        return true;
      }
      return false;
    },
    delay: false,
    locked: true,
    filterTarget(card, player, target) {
      const event = get.event();
      let evt = event;
      if (event._backup) {
        evt = event._backup;
      }
      const equip3 = target.getCards("e", (card2) => get.is.defendingMount(card2, false));
      const equip4 = target.getCards("e", (card2) => get.is.attackingMount(card2, false));
      if (equip3.length && equip3.some(
        (card2) => evt.filterCard(
          get.autoViewAs(
            {
              name: "shan",
              storage: { psshouli: true }
            },
            [card2]
          ),
          player,
          event
        )
      )) {
        return true;
      }
      return equip4.some((card2) => {
        const sha = get.autoViewAs(
          {
            name: "sha",
            storage: { psshouli: true }
          },
          [card2]
        );
        if (!evt.filterCard(sha, player, event)) {
          return false;
        }
        if (!evt.filterTarget) {
          return true;
        }
        return game.hasPlayer((current) => evt.filterTarget(sha, player, current));
      });
    },
    prompt: "\u5C06\u573A\u4E0A\u7684\u4E00\u5F20\u5750\u9A91\u724C\u5F53\u505A\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u4F7F\u7528\u6216\u6253\u51FA",
    async content(event, trigger, player) {
      const { target } = event;
      const evt = event.getParent(2);
      if (evt == null) {
        throw new ReferenceError(`\u3010${get.translation(event.name)}\u3011\u65E0\u6CD5\u627E\u5230\u4F7F\u7528\u724C\u7684\u4E8B\u4EF6`);
      }
      evt.set("psshouli", true);
      const list = [];
      const equip3 = target.getCards("e", (card) => get.is.defendingMount(card, false));
      const equip4 = target.getCards("e", (card) => get.is.attackingMount(card, false));
      const backupx = _status.event;
      _status.event = evt;
      try {
        if (equip3.length && equip3.some((card) => {
          const shan = get.autoViewAs(
            {
              name: "shan",
              storage: { psshouli: true }
            },
            [card]
          );
          return evt.filterCard(shan, player, event);
        })) {
          list.push("shan");
        }
        if (equip4.length && equip4.some((card) => {
          const sha = get.autoViewAs(
            {
              name: "sha",
              storage: { psshouli: true }
            },
            [card]
          );
          if (evt.filterCard(sha, player, evt) && (!evt.filterTarget || game.hasPlayer((current) => evt.filterTarget(sha, player, current)))) {
            return true;
          }
          return false;
        })) {
          list.push("sha");
        }
      } catch (e) {
        game.print(e);
      }
      _status.event = backupx;
      let result;
      let cardName;
      if (list.length === 1) {
        cardName = list[0];
        const cards = cardName === "shan" ? equip3 : equip4;
        if (cards.length === 1) {
          result = {
            bool: true,
            links: [cards[0]]
          };
        } else {
          result = await player.choosePlayerCard({
            target,
            filterButton(button) {
              return _status.event.cards.includes(button.link);
            },
            position: "e",
            forced: true
          }).set("cards", cards).forResult();
        }
      } else {
        result = await player.choosePlayerCard({
          target,
          filterButton(button) {
            return get.is.attackingMount(button.link) || get.is.defendingMount(button.link);
          },
          position: "e",
          forced: true
        }).forResult();
      }
      if (result.bool && result.links && result.links.length) {
        const name = cardName || (get.is.attackingMount(result.links[0]) ? "sha" : "shan");
        if (evt.name === "chooseToUse") {
          game.broadcastAll(
            (result2, name2) => {
              lib.skill.psshouli_backup.viewAs = {
                name: name2,
                cards: [result2],
                storage: { psshouli: true }
              };
              lib.skill.psshouli_backup.prompt = `\u9009\u62E9${get.translation(name2)}\uFF08${get.translation(result2)}\uFF09\u7684\u76EE\u6807`;
            },
            result.links[0],
            name
          );
          evt.set("_backupevent", "psshouli_backup");
          evt.backup("psshouli_backup");
          evt.set("openskilldialog", `\u9009\u62E9${get.translation(name)}\uFF08${get.translation(result.links[0])}\uFF09\u7684\u76EE\u6807`);
          evt.set("norestore", true);
          evt.set("custom", {
            add: {},
            replace: { window() {
            } }
          });
        } else {
          delete evt.result.used;
          delete evt.result.skill;
          evt.result.card = get.autoViewAs(
            {
              name,
              cards: [result.links[0]],
              storage: { psshouli: true }
            },
            result.links
          );
          evt.result.cards = [result.links[0]];
          target.$give(result.links[0], player, false);
          if (player !== target) {
            target.addTempSkill("fengyin");
          }
          target.addTempSkill("psshouli_thunder");
          player.addTempSkill("psshouli_thunder");
          evt.redo();
          return;
        }
      }
      evt.goto(0);
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        const func = get.is[tag === "respondSha" ? "attackingMount" : "defendingMount"];
        return game.hasPlayer((current) => current.hasCard((card) => func(card, false), "e"));
      },
      order: 2,
      result: {
        player(player, target) {
          const att = Math.max(8, get.attitude(player, target));
          if (_status.event.type !== "phase") {
            return 9 - att;
          }
          if (!player.hasValueTarget({ name: "sha" })) {
            return 0;
          }
          return 9 - att;
        }
      }
    },
    group: "psshouli_init",
    subSkill: {
      thunder: {
        charlotte: true,
        trigger: { player: "damageBegin1" },
        forced: true,
        mark: true,
        async content(event, trigger, player) {
          trigger.num++;
          game.setNature(trigger, "thunder");
        },
        marktext: "\u26A1",
        intro: { content: "\u53D7\u5230\u7684\u4F24\u5BB3+1\u4E14\u6539\u4E3A\u96F7\u5C5E\u6027" },
        ai: {
          effect: {
            target: (card, player, target) => {
              if (!get.tag(card, "damage")) {
                return;
              }
              if (target.hasSkillTag("nodamage", null, {
                natures: ["thunder"]
              }) || target.hasSkillTag("nothunder")) {
                return "zeroplayertarget";
              }
              if (target.hasSkillTag("filterDamage", null, {
                player,
                card: new lib.element.VCard(
                  {
                    name: card.name,
                    nature: "thunder"
                  },
                  [card]
                )
              })) {
                return;
              }
              return 2;
            }
          }
        }
      },
      init: {
        audio: "psshouli",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        forced: true,
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        logTarget: () => game.filterPlayer(),
        equips: [
          ["heart", 5, "chitu"],
          ["diamond", 13, "zixin"],
          ["spade", 5, "jueying"],
          ["diamond", 13, "hualiu"],
          ["club", 5, "dilu"],
          ["spade", 13, "dawan"],
          ["heart", 13, "zhuahuang"],
          ["heart", 3, "jingfanma"]
        ],
        async content(event, trigger, player) {
          const targets = game.filterPlayer().sortBySeat(_status.firstAct2 || game.zhong || game.zhu || _status.firstAct || player);
          await game.delayx();
          for (const target of targets) {
            player.line(target, "green");
            const result = await target.chooseToUse({
              prompt: "\u72E9\u9A8A\uFF1A\u4F7F\u7528\u4E00\u5F20\u5750\u9A91\u724C\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u6216\u4F7F\u7528\u4E00\u5F20\u5750\u9A91\u724C\u6307\u793A\u7269",
              filterCard(card2, player2, event2) {
                if (get.subtype(card2) !== "equip3" && get.subtype(card2) !== "equip4" && get.subtype(card2) !== "equip6") {
                  return false;
                }
                return lib.filter.filterCard(card2, player2, event2);
              }
            }).set("ai", () => 1).forResult();
            if (result.bool) {
              await target.draw();
              continue;
            }
            const cardInfo = lib.skill.psshouli_init.equips.randomRemove();
            if (!cardInfo) {
              return;
            }
            const card = game.createCard({
              suit: cardInfo[0],
              number: cardInfo[1],
              name: cardInfo[2]
            });
            if (!_status.psshouli_equips) {
              _status.psshouli_equips = [];
            }
            _status.psshouli_equips.push(card.cardid);
            if (card) {
              const next = target.chooseUseTarget({
                card,
                forced: true,
                nopopup: true,
                animate: false
              });
              player.addSkill("psshouli_remove");
              await next;
            }
          }
        }
      },
      remove: {
        trigger: { global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter", "equipAfter"] },
        forced: true,
        charlotte: true,
        popup: false,
        firstDo: true,
        forceDie: true,
        filter(event, player) {
          if (!_status.psshouli_equips || !_status.psshouli_equips.length) {
            return false;
          }
          const cards = event.getd();
          return cards.filter((i) => _status.psshouli_equips.includes(i.cardid)).length;
        },
        async content(event, trigger, player) {
          const cards = trigger.getd();
          const remove = [];
          for (const card of cards) {
            if (_status.psshouli_equips.includes(card.cardid)) {
              _status.psshouli_equips.remove(card.cardid);
              remove.push(card);
            }
          }
          if (remove.length) {
            game.cardsGotoSpecial(remove);
            lib.skill.psshouli_init.equips.addArray(remove.map((i) => [i.suit, i.number, i.name]));
            game.log("\u5750\u9A91\u6307\u793A\u7269", remove, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
          }
        }
      },
      backup: {
        async precontent(event, trigger, player) {
          event.result._apply_args = { throw: false, addSkillCount: false };
          const cards = event.result.card.cards;
          event.result.cards = cards;
          const owner = get.owner(cards[0]);
          owner.$throw(cards[0]);
          player.popup(event.result.card.name, "metal");
          const next = game.delayx();
          event.getParent().addCount = false;
          await next;
          if (player !== owner) {
            owner.addTempSkill("fengyin");
          }
          owner.addTempSkill("psshouli_thunder");
          player.addTempSkill("psshouli_thunder");
        },
        filterCard: () => false,
        prompt: "\u8BF7\u9009\u62E9\u3010\u6740\u3011\u7684\u76EE\u6807",
        selectCard: -1,
        log: false
      }
    }
  },
  pshengwu: {
    audio: "hengwu",
    mod: {
      aiOrder: (player, card, num) => {
        if (num > 0 && get.tag(card, "draw") && ui.cardPile.childNodes.length + ui.discardPile.childNodes.length < 20) {
          return 0;
        }
      },
      aiValue: (player, card, num) => {
        if (num > 0 && card.name === "zhuge") {
          return 20;
        }
      },
      aiUseful: (player, card, num) => {
        if (num > 0 && card.name === "zhuge") {
          return 10;
        }
      }
    },
    trigger: { player: ["useCard", "respond"] },
    direct: true,
    locked: false,
    filter(event, player) {
      return game.hasPlayer((i) => i.hasCards("ej", (cardx) => get.type(cardx) === "equip" && get.suit(event.card) === get.suit(cardx)));
    },
    async content(event, trigger, player) {
      var _a;
      const suit = get.suit(trigger.card);
      const extra = game.filterPlayer().map((i) => i.countCards("ej", (cardx) => get.type(cardx) === "equip" && get.suit(trigger.card) === get.suit(cardx))).reduce((p, c) => p + c);
      const prompt2 = `\u5F03\u7F6E\u4EFB\u610F\u5F20${get.translation(suit)}\u624B\u724C\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5F03\u7F6E\u7684\u724C\u6570+${extra}\uFF09`;
      const result = await player.chooseToDiscard({
        prompt: get.prompt("pshengwu"),
        prompt2,
        filterCard: (card) => get.suit(card) === _status.event.suit,
        selectCard: [1, player.countCards("h", { suit })],
        position: "h",
        allowChooseAll: true
      }).set("suit", suit).set("ai", (card) => {
        if (_status.event.tie) {
          return 0;
        }
        const current = _status.event.player;
        if (_status.event.goon) {
          return 12 - get.value(card);
        }
        if (current === _status.currentPhase) {
          if (["shan", "caochuan", "tao", "wuxie"].includes(card.name)) {
            return 8 - get.value(card);
          }
          return 6 - get.value(card);
        }
        return 5.5 - get.value(card);
      }).set("goon", player.countCards("h", { suit }) === 1).set("tie", extra > ui.cardPile.childNodes.length + ui.discardPile.childNodes.length).set("logSkill", "pshengwu").forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const currentExtra = game.filterPlayer().map((i) => i.countCards("ej", (cardx) => get.type(cardx) === "equip" && get.suit(trigger.card) === get.suit(cardx))).reduce((p, c) => p + c);
      await player.draw(result.cards.length + currentExtra);
    },
    ai: {
      threaten: 100,
      reverseEquip: true,
      effect: {
        player_use(card, player, target) {
          if (typeof card !== "object") {
            return;
          }
          const suit = get.suit(card);
          if (!lib.suit.includes(suit) || player.hasCard((i) => get.suit(i, player) === suit, "h")) {
            return;
          }
          return [1, game.countPlayer((current) => current.countCards("e", (card2) => get.suit(card2, current) === suit))];
        },
        target(card, player, target) {
          if (card.name === "sha" && !player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target,
              card
            },
            true
          ) && game.hasPlayer((current) => current.hasCard((cardx) => get.subtype(cardx) === "equip3", "e"))) {
            return [0, -0.5];
          }
        }
      }
    }
  },
  //一战成名·群雄逐鹿·长安之战专属神贾诩
  zybishi: {
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.card.name === "sha" && event.player !== player;
    },
    check(event, player) {
      let effect = 0;
      for (const target2 of event.targets || []) {
        effect += get.effect(target2, event.card, event.player, player);
      }
      if (effect >= 0) {
        return false;
      }
      const target = event.targets[0];
      if (target === player) {
        return !player.hasCards("h", "shan");
      }
      return target.hp === 1 || target.countCards("h") <= 2 && target.hp <= 2;
    },
    async content(event, trigger, player) {
      player.line(trigger.player, "green");
      const next = trigger.player.draw();
      const evt = trigger.getParent();
      evt.all_excluded = true;
      game.log(evt.card, "\u88AB\u65E0\u6548\u4E86");
      await next;
    }
  },
  zyjianbing: {
    trigger: { global: "damageBegin3" },
    logTarget: "player",
    filter(event, player) {
      return event.player !== player && event.player.isIn() && event.card && event.card.name === "sha" && event.player.hasGainableCards(player, "he");
    },
    async content(event, trigger, player) {
      const result = await player.gainPlayerCard({
        target: trigger.player,
        position: "he",
        forced: true
      }).forResult();
      if (!result.bool || !result.cards || !result.cards.length) {
        return;
      }
      const card = result.cards[0];
      if (get.suit(card, trigger.player) === "heart") {
        await trigger.player.recover();
      }
    }
  }
};
var extra_offline_default = skills;
export {
  extra_offline_default as default
};
