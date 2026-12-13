import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //神魔孙策
  smxiaoyang: {
    init(player, skill) {
      player.addSkill(skill + "_use");
      if (player.countUsed("sha", true) && player.isPhaseUsing()) {
        player.addTempSkill(skill + "_mark", "phaseAnyAfter");
      }
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_use");
      player.removeSkill(skill + "_mark");
    },
    audio: 2,
    locked: true,
    frequent: true,
    mod: {
      cardEnabled2(card, player, event) {
        if (card.name == "sha" && player.hasSkill("smxiaoyang_mark") && player.isPhaseUsing()) {
          return false;
        }
      }
    },
    trigger: {
      player: "loseAfter",
      global: ["gainAfter", "equipAfter", "loseAsyncAfter", "addToExpansionAfter", "addJudgeAfter"]
    },
    filter(event, player) {
      var _a, _b;
      const evt = (_a = event.getl) == null ? void 0 : _a.call(event, player);
      return (_b = evt == null ? void 0 : evt.cards2) == null ? void 0 : _b.length;
    },
    async content(event, trigger, player) {
      const num = trigger.getl(player).cards2.length;
      await player.draw({ num, nodelay: true });
    },
    subSkill: {
      use: {
        silent: true,
        charlotte: true,
        popup: false,
        trigger: { player: "useCard1" },
        filter(event, player) {
          return event.card.name == "sha" && player.isPhaseUsing() && !player.hasSkill("smxiaoyang_mark");
        },
        async content(event, trigger, player) {
          player.addTempSkill("smxiaoyang_mark", "phaseAnyAfter");
        }
      },
      mark: { charlotte: true }
    }
  },
  smlinyuan: {
    audio: 2,
    initGroup: "shen",
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "wood",
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      const num = player.getHistory("sourceDamage").reduce((sum, evt) => sum + evt.num, 0);
      return num <= 1 || num > player.maxHp;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = player.getHistory("sourceDamage").reduce((sum, evt) => sum + evt.num, 0);
      const skills2 = num <= 1 ? ["smkuangfei", "smaodou", "smbifeng"] : ["smfuqing", "smchengrui"];
      const name = num <= 1 ? "sm_devil_sunce" : "sm_shen_sunce";
      const maxHp = 6;
      const hp = num <= 1 ? 6 : 1;
      await player.changeSkills(skills2, ["smxiaoyang", "smlinyuan"]);
      player.changeSkin({ characterName: "sm_shenmo_sunce" }, name);
      player.maxHp = maxHp;
      player.hp = hp;
      player.update();
    }
  },
  smfuqing: {
    audio: 2,
    trigger: {
      player: "loseEnd",
      global: ["gainEnd", "equipEnd", "loseAsyncEnd", "addToExpansionEnd", "addJudgeEnd"]
    },
    filter(event, player) {
      var _a, _b;
      const evt = (_a = event.getl) == null ? void 0 : _a.call(event, player);
      return ((_b = evt == null ? void 0 : evt.cards2) == null ? void 0 : _b.length) && game.hasPlayer((current) => current.isDamaged());
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          return target.isDamaged();
        },
        ai(target) {
          return get.recoverEffect(target, get.player(), get.player());
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.recover();
    }
  },
  smchengrui: {
    audio: 2,
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      var _a;
      const num = (_a = _status.smchengrui) != null ? _a : 0;
      return num > 0;
    },
    async cost(event, trigger, player) {
      var _a, _b;
      const num = (_a = _status.smchengrui) != null ? _a : 0;
      if (num <= 0) return;
      const list = [["draw", "\u6478\u4E00\u5F20\u724C"]];
      const card = get.autoViewAs({ name: "juedou", isCard: true }, "unsure");
      if (player.hasUseTarget(card)) {
        list.push(["juedou", "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011"]);
      }
      const result = await player.chooseButton({
        createDialog: [`\u9A8B\u9510\uFF1A\u4F60\u53EF\u4EE5\u6267\u884C\u4EE5\u4E0B\u9879\uFF08\u8FD8\u5269${num}\u6B21\uFF09`, [list, "textbutton"]],
        ai(button) {
          const player2 = get.player();
          const juedou = Math.max(...game.filterPlayer().map((current) => get.effect(current, { name: "juedou" }, player2, player2)));
          const draw = get.effect(player2, { name: "draw" }, player2, player2);
          return button.link == juedou >= draw ? "juedou" : "draw";
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_b = result.links) == null ? void 0 : _b.length)) {
        event.result = {
          bool: true,
          cost_data: {
            link: result.links[0],
            num: num - 1
          }
        };
      }
    },
    async content(event, trigger, player) {
      var _a;
      let { link, num } = event.cost_data;
      const func = async (player2, link2) => {
        const card = get.autoViewAs({ name: "juedou", isCard: true }, "unsure");
        if (player2.hasUseTarget(card) && link2 == "juedou") {
          await player2.chooseUseTarget(card, true);
        }
        if (link2 == "draw") {
          await player2.draw();
        }
      };
      await func(player, link);
      while (num > 0) {
        const list = [["draw", "\u6478\u4E00\u5F20\u724C"]];
        const card = get.autoViewAs({ name: "juedou", isCard: true }, "unsure");
        if (player.hasUseTarget(card)) {
          list.push(["juedou", "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011"]);
        }
        const result = await player.chooseButton({
          createDialog: [`\u9A8B\u9510\uFF1A\u4F60\u53EF\u4EE5\u6267\u884C\u4EE5\u4E0B\u9879\uFF08\u8FD8\u5269${num}\u6B21\uFF09`, [list, "textbutton"]],
          ai(button) {
            const player2 = get.player();
            const juedou = Math.max(...game.filterPlayer().map((current) => get.effect(current, { name: "juedou" }, player2, player2)));
            const draw = get.effect(player2, { name: "draw" }, player2, player2);
            return button.link == juedou >= draw ? "juedou" : "draw";
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
          link = result.links[0];
          await func(player, link);
        } else {
          break;
        }
        num--;
      }
    },
    subSkill: {
      mark: {
        charlotte: true,
        silent: true,
        popup: false,
        trigger: { global: ["phaseUseBefore", "phaseUseAfter"] },
        async content(event, trigger, player) {
          if (event.triggername == "phaseUseBefore") {
            _status.smchengrui = 0;
          } else {
            const targets = [];
            game.getGlobalHistory("changeHp", (evt) => {
              if (evt.num !== 0 && !targets.includes(evt.player) && evt.getParent(trigger.name) == trigger) {
                targets.push(evt.player);
              }
            });
            _status.smchengrui = targets.length;
          }
        }
      }
    }
  },
  smkuangfei: {
    audio: 2,
    enable: "phaseUse",
    usable: 50,
    manualConfirm: true,
    async content(event, trigger, player) {
      await player.draw();
    },
    ai: {
      order: 114514,
      result: {
        player(player) {
          if (player.hasSkill("smbifeng", null, false, false)) {
            if (player.isDamaged() && player.maxHp > 3) {
              return 1;
            }
            const num = player.countHistory("useSkill", (evt) => evt.skill != "smbifeng");
            if (num + 1 >= player.maxHp && player.isHealthy()) {
              return 0;
            }
          }
          return 1;
        }
      }
    }
  },
  smaodou: {
    audio: 2,
    trigger: {
      player: "gainEnd",
      global: "loseAsyncEnd"
    },
    filter(event, player) {
      var _a, _b;
      const card = get.autoViewAs({ name: "juedou", isCard: true }, "unsure");
      return player.hasCards("hes") && player.hasUseTarget(card) && ((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length);
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      await player.chooseToUse().set("openskilldialog", `###${get.prompt(event.name)}###\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u4F7F\u7528`).set("norestore", true).set("_backupevent", `${event.name}_backup`).set("custom", {
        add: {},
        replace: { window() {
        } }
      }).backup(`${event.name}_backup`).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("logSkill", event.name);
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        filterTarget(card, player, target) {
          return lib.filter.targetEnabled.apply(this, arguments);
        },
        viewAs: { name: "juedou" },
        selectCard: 1,
        position: "hes",
        log: false,
        ai1(card) {
          return 7 - get.value(card);
        }
      }
    }
  },
  smbifeng: {
    audio: 2,
    forced: true,
    trigger: { player: ["logSkillBegin", "useSkill"] },
    filter(event, player) {
      if (["global", "equip"].includes(event.type)) return false;
      const skill = get.sourceSkillFor(event);
      if (!skill || skill === "smbifeng") return false;
      const info = get.info(skill);
      if (!info || info.charlotte || info.equipSkill) return false;
      const num = player.countHistory("useSkill", (evt) => evt.skill != "smbifeng");
      return num >= player.maxHp;
    },
    async content(event, trigger, player) {
      const result = await player.chooseControl({
        prompt: "\u853D\u950B\uFF1A\u9009\u62E9\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650",
        controls: ["\u5931\u53BB1\u70B9\u4F53\u529B", "\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650"],
        ai() {
          const player2 = get.player();
          if (player2.hp > 3) return "\u5931\u53BB1\u70B9\u4F53\u529B";
          if (player2.isDamaged()) return "\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650";
          return "\u5931\u53BB1\u70B9\u4F53\u529B";
        }
      }).forResult();
      if (typeof (result == null ? void 0 : result.index) == "number") {
        if (result.index == 0) {
          await player.loseHp();
        } else {
          await player.loseMaxHp();
        }
      }
    }
  },
  //神魔孙权（魔不如神这一块）
  smsibian: {
    audio: 2,
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    initGroup: "shen",
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      return player.getHp() % 2 === 1 && player.countMark("smqihua_shen") > player.countMark("smqihua_mo") || player.getHp() % 2 === 0 && player.countMark("smqihua_shen") < player.countMark("smqihua_mo");
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = player.getHp();
      if (player.getHp() % 2 === 1 && player.countMark("smqihua_shen") > player.countMark("smqihua_mo")) {
        player.changeSkin({ characterName: "sm_shenmo_sunquan" }, "sm_shen_sunquan");
        await player.changeSkills(["smshenjiang", "smshengshou", "smshifeng"], ["smsibian", "smqihua", "smdue"]);
        await player.changeGroup("shen");
        player.maxHp = 10;
        const next = game.createEvent("SmhuashenAfter", false);
        next.player = player;
        next.num = num;
        next.setContent("emptyEvent");
      } else {
        player.changeSkin({ characterName: "sm_shenmo_sunquan" }, "sm_mo_sunquan");
        await player.changeSkills(["smmobian", "smyanshi", "smpoyu"], ["smsibian", "smqihua", "smdue"]);
        await player.changeGroup("devil");
        player.maxHp = 3;
        const next = game.createEvent("SmrumoAfter", false);
        next.player = player;
        next.num = num;
        next.setContent("emptyEvent");
      }
    }
  },
  smqihua: {
    audio: 2,
    trigger: { global: "damageBegin4" },
    filter(event, player) {
      var _a;
      if (!event.num || !((_a = event.player) == null ? void 0 : _a.isIn())) {
        return false;
      }
      return event.player !== player && !player.getStorage("smqihua_used").includes("other") || player === event.player && !player.getStorage("smqihua_used").includes("me");
    },
    async cost(event, trigger, player) {
      var _a;
      const target = trigger.player;
      const num = trigger.num;
      if (player !== target) {
        event.result = await player.chooseBool({
          prompt: get.prompt(event.skill, target),
          prompt2: `\u5931\u53BB${num}\u70B9\u4F53\u529B\u9632\u6B62\u6B64\u4F24\u5BB3\u5E76\u83B7\u5F97\u7B49\u91CF\u201C\u795E\u683C\u201D`,
          ai() {
            const { player: player2, target: target2, num: num2 } = get.event();
            if (get.attitude(player2, target2) > 2 && player2.getHp() > num2) {
              return 1;
            }
            return 0;
          }
        }).set("target", target).set("num", num).forResult();
        if ((_a = event.result) == null ? void 0 : _a.bool) {
          event.result.targets = [target];
        }
      } else {
        event.result = await player.chooseTarget({
          prompt: get.prompt(event.skill),
          prompt2: `\u83B7\u5F97${num}\u4E2A\u201C\u9B54\u5FC3\u201D\u5E76\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5931\u53BB\u7B49\u91CF\u4F53\u529B`,
          filterTarget: lib.filter.notMe,
          ai(target2) {
            const player2 = get.player();
            return get.effect(target2, { name: "losehp" }, player2, player2);
          }
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const num = trigger.num;
      player.addTempSkill(`${event.name}_used`);
      player.markAuto(`${event.name}_used`, [player === target ? "me" : "other"]);
      if (player !== target) {
        await player.loseHp(num);
        trigger.cancel();
        player.addMark(`${event.name}_shen`, num);
      } else {
        player.addMark(`${event.name}_mo`, num);
        await event.targets[0].loseHp(num);
      }
    },
    subSkill: {
      used: { charlotte: true, onremove: true },
      shen: { marktext: "\u795E\u683C", intro: { content: "mark" } },
      mo: { marktext: "\u9B54\u5FC3", intro: { content: "mark" } }
    }
  },
  smdue: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    trigger: { player: "changeHpAfter" },
    filter(event, player) {
      return ["smqihua_mo", "smqihua_shen"].some((mark) => player.hasMark(mark)) && player.countMark("smqihua_mo") !== player.countMark("smqihua_shen");
    },
    check(event, player) {
      return player.countMark("smqihua_mo") > player.countMark("smqihua_shen");
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num1 = player.countMark("smqihua_mo");
      const num2 = player.countMark("smqihua_shen");
      player.clearMark("smqihua_mo");
      player.clearMark("smqihua_shen");
      if (num1 > 0) {
        player.addMark("smqihua_shen", num1);
      }
      if (num2 > 0) {
        player.addMark("smqihua_mo", num2);
      }
    },
    ai: { combo: "smqihua" }
  },
  smshenjiang: {
    audio: 2,
    forced: true,
    trigger: { player: "SmhuashenAfter" },
    async content(event, trigger, player) {
      if (trigger.num > 0 && player.getHp() < 2 * trigger.num) {
        await player.recoverTo(trigger.num * 2);
      }
      if (player.getHp() > 2 * trigger.num) {
        await player.loseHp(player.getHp() - 2 * trigger.num);
      }
      const cards = player.getCards("e", (card) => ["equip1", "equip4"].includes(get.subtype(card)));
      if (cards.length) {
        await player.modedDiscard(cards);
      }
    }
  },
  smshengshou: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return player.countMark("smqihua_shen");
    },
    filter(event, player) {
      if (player !== _status.currentPhase) {
        return false;
      }
      return game.hasPlayer((current) => get.info("smshengshou").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return get.inpileVCardList((info) => {
        if (["equip", "delay"].includes(info[0])) {
          return false;
        }
        const card2 = get.autoViewAs({ name: info[2], nature: info[3], isCard: true }, "unsure");
        if (get.is.damageCard(card2)) {
          return false;
        }
        return target.hasUseTarget(card2);
      }).length;
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.target;
      const list = get.inpileVCardList((info) => {
        if (["equip", "delay"].includes(info[0])) {
          return false;
        }
        const card = get.autoViewAs({ name: info[2], nature: info[3], isCard: true }, "unsure");
        if (get.is.damageCard(card)) {
          return false;
        }
        return target.hasUseTarget(card);
      });
      const result = await player.chooseButton({
        createDialog: [`\u5723\u6388\uFF1A\u4EE4${get.translation(target)}\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u975E\u4F24\u5BB3\u724C`, [list, "vcard"]],
        filterButton(button) {
          const card = get.autoViewAs({ name: button.link[2], nature: button.link[3], isCard: true }, "unsure");
          return get.event().target.hasUseTarget(card);
        },
        ai(button) {
          const card = get.autoViewAs({ name: button.link[2], nature: button.link[3], isCard: true }, "unsure");
          return get.event().target.getUseValue(card);
        },
        forced: true
      }).set("target", target).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const card = get.autoViewAs({ name: result.links[0][2], nature: result.links[0][3], isCard: true }, "unsure");
        if (target.hasUseTarget(card)) {
          await target.chooseUseTarget(card, true);
        }
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1,
        target: 1
      }
    }
  },
  smshifeng: {
    audio: 2,
    forced: true,
    trigger: { player: "equipBegin" },
    filter(event, player) {
      return ["equip1", "equip4"].includes(get.subtype(event.card));
    },
    async content(event, trigger, player) {
      var _a;
      trigger.cancel();
      if ((_a = trigger.cards) == null ? void 0 : _a.length) {
        await player.modedDiscard(trigger.cards);
      }
      const skill = get.info(event.name).derivation.slice(0).removeArray(player.getSkills(null, false, false)).randomGet();
      if (skill) {
        await player.addSkills(skill);
      }
    },
    derivation: ["yinghun", "hongde", "bingyi", "smshifeng_guanwei", "bizheng", "anguo", "shelie", "wengua", "rebotu", "rezhiheng", "mbjiexun", "xiashu", "rejieyin", "oldimeng", "xinfu_guanchao", "drlt_jueyan", "lanjiang", "anxu"],
    subSkill: {
      //小巧思观微
      guanwei: {
        audio: "xinfu_guanwei",
        inherit: "xinfu_guanwei",
        filter(event, player) {
          const history = event.player.getHistory("useCard");
          let num = 0;
          let suit = false;
          for (const evt of history) {
            const suit2 = get.suit(evt.card);
            if (suit && suit !== suit2) {
              return false;
            }
            suit = suit2;
            num++;
          }
          return num > 1;
        }
      }
    }
  },
  smmobian: {
    audio: 2,
    forced: true,
    trigger: { player: "SmrumoAfter" },
    async content(event, trigger, player) {
      const num = Math.floor(trigger.num / 2);
      if (player.maxHp > num) {
        await player.loseMaxHp(player.maxHp - num);
      }
      if (player.maxHp < num) {
        await player.gainMaxHp(num - player.maxHp);
      }
      if (num > 0 && player.getHp() < num) {
        await player.recoverTo(num);
      }
      const cards = player.getCards("e", (card) => ["equip2", "equip3"].includes(get.subtype(card))).concat(player.getCards("j"));
      if (cards.length) {
        await player.modedDiscard(cards);
      }
    }
  },
  smyanshi: {
    audio: 2,
    enable: "chooseToUse",
    locked: false,
    mod: {
      cardUsable(card) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.smyanshi) {
          return Infinity;
        }
      },
      targetInRange(card) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.smyanshi) {
          return true;
        }
      }
    },
    getUsed: () => game.getGlobalHistory("useCard", (evt) => get.is.damageCard(evt.card)).map((evt) => get.name(evt.card)).toUniqued(),
    hiddenCard(player, name) {
      if (player !== _status.currentPhase) {
        return false;
      }
      if (["equip", "delay"].includes(get.type(name))) {
        return false;
      }
      if (get.info("smyanshi").getUsed().includes(name)) {
        return false;
      }
      return lib.inpile.includes(name) && get.is.damageCard(name);
    },
    usable(skill, player) {
      return Math.max(1, player.countMark("smqihua_mo") - player.maxHp);
    },
    filter(event, player) {
      if (player !== _status.currentPhase) {
        return false;
      }
      return get.inpileVCardList((info) => {
        const card = get.autoViewAs({ name: info[2], nature: info[3], storage: { smyanshi: true } }, "unsure");
        if (["equip", "delay"].includes(info[0])) {
          return false;
        }
        if (!get.is.damageCard(card)) {
          return false;
        }
        return !(event.smyanshi || []).includes(info[2]) && event.filterCard(card, player, event);
      }).length;
    },
    onChooseToUse(event) {
      if (!game.online && !event.smyanshi) {
        const player = event.player;
        event.set("smyanshi", get.info("smyanshi").getUsed());
      }
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          const card = get.autoViewAs({ name: info[2], nature: info[3], storage: { smyanshi: true } }, "unsure");
          if (["equip", "delay"].includes(info[0])) {
            return false;
          }
          if (!get.is.damageCard(card)) {
            return false;
          }
          return !(event.smyanshi || []).includes(info[2]) && event.filterCard(card, player, event);
        });
        return ui.create.dialog("\u9B47\u566C", [list, "vcard"]);
      },
      check(button) {
        if (get.event().getParent().type !== "phase") {
          return 1;
        }
        return get.event().player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          audio: "smyanshi",
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { smyanshi: true }
          },
          async precontent(event, trigger, player2) {
            event.getParent().addCount = false;
          }
        };
      },
      prompt(links, player2) {
        return `\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${get.translation(links[0][3] || "")}\u3010${get.translation(links[0][2])}\u3011`;
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1
      }
    }
  },
  smpoyu: {
    audio: 2,
    forced: true,
    trigger: { player: "equipBegin" },
    filter(event, player) {
      return ["equip2", "equip3"].includes(get.subtype(event.card));
    },
    async content(event, trigger, player) {
      var _a, _b;
      trigger.cancel();
      if ((_a = trigger.cards) == null ? void 0 : _a.length) {
        await player.modedDiscard(trigger.cards);
      }
      const choices = ["baihong", "qingming", "bixie", "zidian", "baili", "liuxing"].removeArray(player.getStorage(`${event.name}_effect`));
      if (!choices.length) {
        return;
      }
      const result = choices.length > 1 ? await player.chooseButton({
        createDialog: [
          `###\u7834\u5FA1###<div class="text center">\u8BF7\u4E3A\u4F24\u5BB3\u724C\u6C38\u4E45\u6DFB\u52A0\u4E00\u4E2A\u201C\u5434\u516D\u5251\u201D\u6548\u679C</div>`,
          [
            [
              ["baihong", "\u767D\u8679\uFF1A\u57FA\u7840\u4F24\u5BB3\u6539\u4E3A2"],
              ["qingming", "\u9752\u51A5\uFF1A\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807"],
              ["bixie", "\u8F9F\u90AA\uFF1A\u65E0\u89C6\u9632\u5177"],
              ["zidian", "\u7D2B\u7535\uFF1A\u4E0D\u53EF\u54CD\u5E94"],
              ["baili", "\u767E\u91CC\uFF1A\u989D\u5916\u7ED3\u7B97\u4E00\u6B21"],
              ["liuxing", "\u6D41\u661F\uFF1A\u65E0\u6B21\u6570\u9650\u5236"]
            ],
            "textbutton"
          ]
        ],
        filterButton(button, player2) {
          return !player2.getStorage("smpoyu_effect").includes(button.link);
        },
        ai(button) {
          const player2 = get.player();
          if (!player2.getStorage("smpoyu_effect").includes("baili")) {
            return button.link === "baili";
          }
          return 1 + Math.random();
        }
      }).forResult() : { bool: true, links: choices };
      if ((result == null ? void 0 : result.bool) && ((_b = result.links) == null ? void 0 : _b.length)) {
        player.addSkill(`${event.name}_effect`);
        player.markAuto(`${event.name}_effect`, result.links);
      }
    },
    subSkill: {
      effect: {
        audio: "smpoyu",
        charlotte: true,
        forced: true,
        onremove: true,
        trigger: { player: "useCard" },
        marktext: "\u5434\u516D\u5251",
        intro: {
          name: "\u5434\u516D\u5251",
          content(storage, player) {
            let str = "\u5F53\u524D\u62E5\u6709\u6548\u679C\uFF1A";
            const list = [
              ["baihong", "\u767D\u8679\uFF1A\u57FA\u7840\u4F24\u5BB3\u6539\u4E3A2"],
              ["qingming", "\u9752\u51A5\uFF1A\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807"],
              ["bixie", "\u8F9F\u90AA\uFF1A\u65E0\u89C6\u9632\u5177"],
              ["zidian", "\u7D2B\u7535\uFF1A\u4E0D\u53EF\u54CD\u5E94"],
              ["baili", "\u767E\u91CC\uFF1A\u989D\u5916\u7ED3\u7B97\u4E00\u6B21"],
              ["liuxing", "\u6D41\u661F\uFF1A\u65E0\u6B21\u6570\u9650\u5236"]
            ];
            for (const i of list) {
              if (storage.includes(i[0])) {
                str += `<li>${i[1]}`;
              }
            }
            return str;
          }
        },
        filter(event, player) {
          return get.is.damageCard(event.card) && player.getStorage("smpoyu_effect").length;
        },
        async content(event, trigger, player) {
          var _a, _b;
          const storage = player.getStorage("smpoyu_effect");
          if (storage.includes("baihong")) {
            (_a = trigger.baseDamage) != null ? _a : trigger.baseDamage = 1;
            trigger.baseDamage++;
            game.log(trigger.card, "\u57FA\u7840\u4F24\u5BB3\u4E3A2");
          }
          if (storage.includes("qingming")) {
            const targets = game.filterPlayer((target) => {
              if (!trigger.targets || trigger.targets.includes(target)) {
                return false;
              }
              return lib.filter.targetEnabled2(trigger.card, player, target) && lib.filter.targetInRange(trigger.card, player, target);
            });
            if (targets.length) {
              const result = await player.chooseTarget({
                prompt: `\u5434\u516D\u5251\uFF1A\u4F60\u53EF\u4EE5\u4E3A${get.translation(trigger.card)}\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807`,
                filterTarget(card, player2, target) {
                  var _a2;
                  const trigger2 = get.event().triggerx;
                  if ((_a2 = trigger2.targets) == null ? void 0 : _a2.includes(target)) {
                    return false;
                  }
                  return lib.filter.targetEnabled2(trigger2.card, player2, target) && lib.filter.targetInRange(trigger2.card, player2, target);
                },
                ai(target) {
                  const { player: player2, triggerx: trigger2 } = get.event();
                  return get.effect(target, trigger2.card, player2, player2);
                }
              }).set("triggerx", trigger).forResult();
              if ((result == null ? void 0 : result.bool) && ((_b = result.targets) == null ? void 0 : _b.length)) {
                const targets2 = result.targets.sortBySeat();
                player.line(targets2);
                trigger.targets.addArray(targets2);
                game.log(targets2, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
              }
            }
          }
          if (storage.includes("bixie")) {
            for (const target of trigger.targets) {
              target.addTempSkill("qinggang2");
              target.storage.qinggang2.add(trigger.card);
              target.markSkill("qinggang2");
            }
            game.log(trigger.card, "\u65E0\u89C6\u9632\u5177");
          }
          if (storage.includes("zidian")) {
            trigger.directHit.addArray(game.players);
            game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
          }
          if (storage.includes("baili")) {
            trigger.effectCount++;
            game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
          }
          if (storage.includes("liuxing") && trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card;
            const name = trigger.card.name;
            if (typeof stat[name] === "number") {
              stat[name]--;
            }
          }
        },
        mod: {
          cardUsable(card, player) {
            if (get.is.damageCard(card) && player.getStorage("smpoyu_effect").includes("liuxing")) {
              return Infinity;
            }
          }
        },
        ai: {
          unequip_ai: true,
          skillTagFilter(player, tag, arg) {
            if (!(arg == null ? void 0 : arg.card) || !arg.target || !get.is.damageCard(arg.card)) {
              return false;
            }
            return player.getStorage("smpoyu_effect").includes("bixie");
          }
        }
      }
    }
  }
};
var offline_piracyE_shenmo_default = skills;
export {
  offline_piracyE_shenmo_default as default
};
