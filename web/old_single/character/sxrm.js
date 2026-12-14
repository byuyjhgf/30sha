import { lib, game, get, ui, _status } from "noname";
const characters = {
  //嗔
  sxrm_zhouyu: {
    sex: "male",
    group: "devil",
    hp: 4,
    skills: ["sxrmjiehuo", "sxrmxianger", "sxrmmieguo"],
    groupInGuozhan: "wu"
  },
  sxrm_sunshangxiang: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["sxrmjiaozong", "sxrmfusui"]
  },
  sxrm_zhangzhao: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["sxrmxiezhong", "sxrmqishi"]
  },
  sxrm_lusu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["sxrmwanli", "sxrmlishui"]
  },
  sxrm_chen_caocao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sxrmlanjiao"]
  },
  sxrm_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["sxrmbingqu", "sxrmfanxin"],
    groupBorder: "shen",
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  sxrm_jiahua: {
    sex: "male",
    group: "wu",
    hp: 5,
    skills: ["sxrmfubei", "sxrmdancui"]
  },
  sxrm_zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sxrmzhaduo"]
  },
  sxrm_caoren: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sxrmyangbei", "sxrmyinfeng"]
  },
  //慢
  sxrm_guanyu: {
    sex: "male",
    group: "devil",
    hp: 5,
    skills: ["sxrmhanguo", "sxrmweiwo"],
    groupInGuozhan: "shu"
  },
  sxrm_guanyinping: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["sxrmyinmou", "sxrmquchi"]
  },
  sxrm_yujin: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sxrmsuwu", "sxrmrenwang"]
  },
  sxrm_mifang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["sxrmhuoe", "sxrmtanduo"]
  },
  sxrm_liufeng: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sxrmhuaibing"],
    names: "\u5218|\u5C01"
  },
  sxrm_luxun: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["sxrmchanyu", "sxrmcongfeng"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  sxrm_lvmeng: {
    sex: "male",
    group: "wu",
    hp: 3,
    maxHp: 4,
    skills: ["sxrmkongzhi", "sxrmbizha"]
  },
  sxrm_pangde: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sxrmnuozhan"]
  },
  sxrm_yanwen: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["sxrmhaibian", "sxrmqiewang"],
    names: "\u989C|\u826F-\u6587|\u4E11"
  },
  //疑
  sxrm_caocao: {
    sex: "male",
    group: "devil",
    hp: 3,
    skills: ["sxrmkuxin", "sxrmsigu"],
    groupInGuozhan: "wei"
  },
  sxrm_caopi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["sxrmzhengsi", "sxrmchengming"]
  },
  sxrm_wanghou: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sxrmjugu"]
  },
  sxrm_liubei: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["sxrmchengbian"]
  },
  sxrm_jianggan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["sxrmzongheng", "sxrmduibian"]
  },
  sxrm_huatuo: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["sxrmmiehai"]
  },
  sxrm_lvboshe: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["sxrmqingjun"]
  },
  sxrm_fuhuanghou: {
    sex: "female",
    group: "qun",
    hp: 3,
    maxHp: 4,
    skills: ["sxrmmitu", "sxrmqianliu"]
  },
  sxrm_xunyu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["sxrmhuice", "sxrmyihe", "sxrmjizhi"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  }
};
const cards = {};
const pinyins = {};
const skills = {
  //嗔包
  //魔周瑜
  sxrmjiehuo: {
    audio: 2,
    dutySkill: true,
    trigger: { player: "phaseBegin" },
    check(event, player) {
      return player.hasCards("hs", (card) => get.is.damageCard(card) && player.getUseValue(card) > 0);
    },
    async content(event, trigger, player) {
      player.addTempSkill(`${event.name}_damage`, { player: "dieAfter" });
    },
    group: ["sxrmjiehuo_fail"],
    subSkill: {
      fail: {
        trigger: { player: "sxrmjiehuoFail" },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.awakenSkill("sxrmjiehuo");
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          await player.loseMaxHp();
        }
      },
      damage: {
        intro: { content: "\u672C\u5C40\u4E0B\u6B21\u4F24\u5BB3\u6539\u4E3A3\u70B9\u706B\u7130\u4F24\u5BB3" },
        mark: true,
        charlotte: true,
        trigger: { global: "damageBegin1" },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          game.setNature(trigger, "fire");
          trigger.num = 3;
          if (trigger.source !== player) {
            await event.trigger("sxrmjiehuoFail");
          }
        }
      }
    }
  },
  sxrmxianger: {
    audio: 2,
    dutySkill: true,
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    async content(event, trigger, player) {
      const target = event.target;
      target.addTempSkill("sxrmxianger_limit", { player: "dieAfter" });
      target.addMark("sxrmxianger_limit", 2, false);
      const skill = event.name + "_mark";
      player.addSkill(skill);
      const map = player.getStorage(skill, /* @__PURE__ */ new Map());
      if (map.has(target)) {
        map.set(target, map.get(target) + 1);
      } else {
        map.set(target, 0);
      }
      player.setStorage(skill, map, true);
    },
    group: ["sxrmxianger_fail"],
    subSkill: {
      fail: {
        trigger: { global: "sxrmxiangerFail" },
        filter(event, player) {
          var _a;
          const num = ((_a = event.sxrmxiangerMap) != null ? _a : /* @__PURE__ */ new Map()).get(player);
          return typeof num == "number" && num < 2;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.awakenSkill("sxrmxianger");
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          await player.loseMaxHp();
        }
      },
      mark: {
        intro: {
          content(storage = /* @__PURE__ */ new Map(), player) {
            if (!(storage == null ? void 0 : storage.size)) {
              return "\u76EE\u524D\u6CA1\u6709\u3010\u9999\u9975\u3011\u76EE\u6807";
            } else {
              let str = "\u3010\u9999\u9975\u3011\u76EE\u6807\u53D7\u4F24\u60C5\u51B5\uFF1A<br>";
              for (const [target, num] of storage) {
                str += `<li>${get.translation(target)}\uFF1A${num}`;
              }
              return str;
            }
          }
        },
        charlotte: true,
        onremove: true
      },
      limit: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          const targets = game.filterPlayer((target) => target.getStorage("sxrmxianger_mark", /* @__PURE__ */ new Map()).has(player));
          for (const target of targets) {
            const map = target.getStorage("sxrmxianger_mark", /* @__PURE__ */ new Map());
            map.delete(player);
            target.setStorage("sxrmxianger_mark", map, true);
            if (!map.size) {
              target.removeSkill("sxrmxianger_mark");
            }
          }
        },
        intro: { content: "<li>\u4E0D\u80FD\u4F7F\u7528\u70B9\u6570\u5927\u4E8E6\u7684\u724C<br><li>\u4E0B\u4E2A\u7ED3\u675F\u9636\u6BB5\u56DE\u590D#\u70B9\u4F53\u529B" },
        mod: {
          cardEnabled(card, player) {
            const num = get.number(card);
            if (typeof num === "number" && num > 6) {
              return false;
            }
          },
          cardSavable(card, player) {
            const num = get.number(card);
            if (typeof num === "number" && num > 6) {
              return false;
            }
          }
        },
        trigger: { player: ["phaseJieshuBegin", "damageEnd"] },
        filter(event, player) {
          if (event.name === "damage") {
            return game.hasPlayer((target) => target.getStorage("sxrmxianger_mark", /* @__PURE__ */ new Map()).has(player));
          }
          return true;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          if (trigger.name === "damage") {
            for (const target of game.filterPlayer((target2) => target2.getStorage("sxrmxianger_mark", /* @__PURE__ */ new Map()).has(player))) {
              const map = target.getStorage("sxrmxianger_mark", /* @__PURE__ */ new Map());
              if (map.has(player)) {
                map.set(player, map.get(player) + trigger.num);
              } else {
                map.set(player, 0);
              }
              target.setStorage("sxrmxianger_mark", map, true);
            }
          } else {
            const num = player.countMark(event.name);
            const sxrmxiangerMap = /* @__PURE__ */ new Map();
            for (const target of game.filterPlayer((target2) => target2.getStorage("sxrmxianger_mark", /* @__PURE__ */ new Map()).has(player)).sortBySeat()) {
              const num2 = target.getStorage("sxrmxianger_mark", /* @__PURE__ */ new Map()).get(player) || 0;
              sxrmxiangerMap.set(target, num2);
            }
            event.sxrmxiangerMap = sxrmxiangerMap;
            player.removeSkill(event.name);
            await player.recover({ num });
            await event.trigger("sxrmxiangerFail");
          }
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            const targets = game.filterPlayer((current) => current.getStorage("sxrmxianger_mark", /* @__PURE__ */ new Map()).has(target));
            if (targets.some((current) => get.attitude(player, current) > 0)) {
              return [1, -2];
            }
          }
        }
      }
    }
  },
  sxrmmieguo: {
    audio: 2,
    dutySkill: true,
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      return !event.skill && game.hasPlayer((current) => current != player && current.hasCards("he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          return target !== player2 && target.hasCards("he");
        },
        ai(target) {
          const player2 = get.player();
          if (get.attitude(player2, target) > 0 && target.countCards("he") >= 4) {
            return 10;
          }
          if (get.attitude(player2, target) < 0) {
            return 5;
          }
          return -1;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      let result = await player.gainPlayerCard({
        target,
        prompt: `\u706D\u8662\uFF1A\u8BF7\u9009\u62E9\u83B7\u5F97${get.translation(target)}\u81F3\u591A\u4E09\u5F20\u724C`,
        selectButton: [1, 3],
        position: "he",
        forced: true,
        allowChooseAll: true,
        ai(button) {
          var _a2;
          const { player: player2, target: target2 } = get.event();
          if ((_a2 = ui.selected.buttons) == null ? void 0 : _a2.length) {
            return -1;
          }
          if (get.attitude(player2, target2) > 0) {
            if (get.position(button.link) === "h") {
              return 5;
            }
            return 1;
          } else {
            return 1;
          }
        }
      }).forResult();
      if (!((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const num = result.cards.length;
      result = game.countPlayer() <= num ? { bool: true, targets: game.filterPlayer() } : await target.chooseTarget({
        prompt: `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u706D\u8662\u3011`,
        prompt2: `\u8BF7\u9009\u62E9${get.cnNumber(num)}\u540D\u89D2\u8272\uFF0C${get.translation(player)}\u7684\u989D\u5916\u56DE\u5408\u5185\u65E0\u6CD5\u5BF9\u8FD9\u4E9B\u89D2\u8272\u4F7F\u7528\u724C`,
        selectTarget: num,
        forced: true,
        ai(target2) {
          if (target2 === get.player()) {
            return 5;
          }
          return 1;
        }
      }).forResult();
      if (!((_b = result == null ? void 0 : result.targets) == null ? void 0 : _b.length)) {
        return;
      }
      target.line(result.targets);
      player.addSkill("sxrmmieguo_ban");
      player.markAuto("sxrmmieguo_ban", result.targets);
      player.insertPhase();
    },
    subSkill: {
      ban: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u201C\u706D\u8662\u201D\u56DE\u5408\u5185\u4E0D\u80FD\u5BF9$\u4F7F\u7528\u724C" },
        mod: {
          playerEnabled(card, player, target) {
            if (player.getStorage("sxrmmieguo_ban").includes(target)) {
              return false;
            }
          }
        },
        trigger: { player: "phaseEnd" },
        filter(event, player) {
          return event.skill === "sxrmmieguo";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          if (!player.hasHistory("useCard")) {
            game.log(player, "\u4F7F\u547D\u5931\u8D25");
            player.awakenSkill("sxrmmieguo");
            await player.loseMaxHp();
          }
        }
      }
    }
  },
  //嗔孙尚香
  sxrmjiaozong: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      if (event.name !== "phaseZhunbei" && event.card.name !== "sha") {
        return false;
      }
      return player.canMoveCard(null, true);
    },
    direct: true,
    async content(event, trigger, player) {
      let result = await player.moveCard(get.prompt2(event.name)).set("nojudge", true).set("logSkill", event.name).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      const targets = result.targets;
      const color = get.color(result.card);
      targets[1].addTempSkill(event.name + "_ban");
      targets[1].markAuto(event.name + "_ban", color);
    },
    subSkill: {
      ban: {
        charlotte: true,
        onremove: true,
        intro: {
          content(storage, player) {
            let str = "";
            if (storage == null ? void 0 : storage.length) {
              str = "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528" + storage.map((i) => get.translation(i)).join("\u3001") + "\u724C\u4E14";
            }
            str += "\u53D7\u5230\u7684\u4F24\u5BB3+1";
            return str;
          }
        },
        mod: {
          cardEnabled(card, player) {
            if (player.getStorage("sxrmjiaozong_ban").includes(get.color(card))) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (player.getStorage("sxrmjiaozong_ban").includes(get.color(card))) {
              return false;
            }
          }
        },
        trigger: { player: "damageBegin3" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num++;
        }
      }
    }
  },
  sxrmfusui: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => get.info("sxrmfusui").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      const skills2 = target.getSkills(null, false, false).filter((skill) => {
        const list = get.skillCategoriesOf(skill, target);
        return !list.length;
      });
      return target !== player && target.hasSex("male") && skills2.length > 0;
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      player.awakenSkill(event.name);
      const skills2 = target.getSkills(null, false, false).filter((skill2) => {
        const list = get.skillCategoriesOf(skill2, target);
        return !list.length;
      });
      if (!skills2.length) {
        return;
      }
      const result = await player.chooseButton({
        createDialog: [`\u5987\u968F\uFF1A\u4EE4${get.translation(target)}\u5931\u53BB\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD`, [skills2, "skill"]],
        forced: true
      }).forResult();
      if (!((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        return;
      }
      const skill = result.links[0];
      await target.removeSkills(skill);
      for (const current of [player, target]) {
        current.setStorage("sxrmbiyi_skill", [skill], true);
        await current.changeSkills(["sxrmbiyi"], []).set("$handle", (player2, addSkills, removeSkills) => {
          if (addSkills.length) {
            player2.addSkillLog(addSkills);
            if (addSkills.includes("sxrmbiyi")) {
              lib.skill.sxrmbiyi.init(player2, "sxrmbiyi");
            }
          }
        });
        current.addTempSkill(event.name + "_muteki", "roundStart");
      }
    },
    limited: true,
    derivation: "sxrmbiyi",
    ai: {
      order: 7,
      result: { target: 1 }
    },
    subSkill: {
      muteki: {
        audio: "sxrmfusui",
        charlotte: true,
        mark: true,
        marktext: "\u968F",
        intro: { content: "\u9632\u6B62\u672C\u8F6E\u53D7\u5230\u7684\u4F24\u5BB3" },
        trigger: { player: "damageBegin4" },
        forced: true,
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          nofire: true,
          nothunder: true,
          nodamage: true,
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "damage")) {
                return [0, 0];
              }
            }
          }
        }
      }
    }
  },
  sxrmbiyi: {
    audio: 2,
    mark: true,
    marktext: "\u262F",
    init(player, skill) {
      player.removeAdditionalSkill(skill);
      const skills2 = !player.storage[skill] ? player.getStorage("sxrmbiyi_skill") : ["xiaoji"];
      if (skills2.length) {
        player.addAdditionalSkill(skill, skills2);
      }
    },
    onremove(player, skill) {
      player.removeAdditionalSkill(skill);
      delete player.storage.sxrmbiyi_skill;
    },
    // 由于转换有特殊效果，需要像新杀大谋武将一样采用函数形式
    zhuanhuanji(player, skill) {
      player.storage[skill] = !player.storage[skill];
      player.removeAdditionalSkill(skill);
      const skills2 = !player.storage[skill] ? player.getStorage("sxrmbiyi_skill") : ["xiaoji"];
      if (skills2.length) {
        player.addAdditionalSkill(skill, skills2);
      }
    },
    intro: {
      content(storage, player) {
        if (!storage) {
          const skills2 = player.getStorage("sxrmbiyi_skill");
          if (skills2.length) {
            return `\u5F53\u524D\u72B6\u6001\uFF1A\u9633\uFF08${skills2.map((skill) => get.poptip(skill)).join("\u3001")}\uFF09`;
          }
          return `\u5F53\u524D\u72B6\u6001\uFF1A\u9633\uFF08${skills2.length ? `${skills2.map((skill) => get.poptip(skill)).join("\u3001")}` : "\u65E0\u6280\u80FD"}\uFF09`;
        } else {
          return `\u5F53\u524D\u72B6\u6001\uFF1A\u9634\uFF08${get.poptip("xiaoji")}\uFF09`;
        }
      }
    },
    trigger: { player: ["useSkill", "logSkillBegin"] },
    filter(event, player) {
      const skill = get.sourceSkillFor(event);
      if (!skill) {
        return false;
      }
      const info = get.info(skill);
      if (info == null ? void 0 : info.charlotte) {
        return false;
      }
      const skills2 = !player.storage.sxrmbiyi ? player.getStorage("sxrmbiyi_skill") : ["xiaoji"];
      return skills2.includes(skill);
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      player.changeZhuanhuanji(event.name);
    },
    derivation: "xiaoji",
    ai: { combo: "sxrmfusui" }
  },
  //嗔张昭
  sxrmxiezhong: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      const num = Math.ceil(game.countPlayer() / 2);
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        selectTarget: num,
        ai(target) {
          const player2 = get.player();
          let val;
          if (get.attitude(player2, target) > 0) {
            val = 3;
            if (target.countCards("h") <= 3 && target.hp <= 3) {
              val = -1;
            } else if (target.hp >= 5) {
              val = 5;
            }
          } else {
            val = 2;
            if (target.countCards("h") <= 3 && target.hp <= 3) {
              val = 4;
            } else if (target.countCards("h") >= 6 || target.hp >= 5) {
              val = -1;
            }
          }
          return val;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const targets = event.targets.sortBySeat();
      const choiceMap = /* @__PURE__ */ new Map();
      for (const target2 of targets) {
        if (!target2.isIn()) {
          continue;
        }
        if (!lib.skill.sxrmxiezhong.canUseSha(target2)) {
          choiceMap.set(target2, 0);
        } else {
          let result2 = await target2.chooseControl({
            prompt: "\u631F\u4F17\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
            choiceList: ["\u6478\u4E24\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B", "\u5C06\u4E24\u5F20\u724C\u5F53\u3010\u6740\u3011\u4F7F\u7528"],
            ai() {
              const player2 = get.player();
              if (player2.hp <= 2) {
                return 1;
              }
              if (player2.countCards("he") <= 3) {
                return 0;
              }
              return player2.getUseValue(get.autoViewAs({ name: "sha", isCard: true })) > 1 ? 1 : 0;
            }
          }).forResult();
          if (typeof result2.index == "number") {
            choiceMap.set(target2, result2.index);
          }
        }
      }
      if (!choiceMap.size) {
        return;
      }
      const count1 = Array.from(choiceMap.values()).filter((index) => index == 0).length;
      const count2 = choiceMap.size - count1;
      for (const [target2, index] of choiceMap) {
        if (!target2.isIn()) {
          continue;
        }
        target2.popup(index === 0 ? "\u964D" : "\u6218");
        if (index == 0) {
          await target2.draw(2);
          await target2.loseHp();
        } else {
          if (!lib.skill.sxrmxiezhong.canUseSha(target2)) {
            continue;
          }
          const next = target2.chooseToUse();
          next.set("_backupevent", "sxrmxiezhong_backup");
          next.set("openskilldialog", `###\u631F\u4F17###\u8BF7\u5C06\u4E24\u5F20\u724C\u5F53\u4F5C\u3010\u6740\u3011\u4F7F\u7528`);
          next.backup("sxrmxiezhong_backup");
          next.set("norestore", true);
          next.set("custom", {
            add: {},
            replace: { window() {
            } }
          });
          next.set("forced", true);
          next.set("addCount", false);
          await next;
        }
      }
      if (count1 === count2 || !game.hasPlayer((target2) => !targets.includes(target2))) {
        return;
      }
      const num = count1 > count2 ? 0 : 1;
      const result = await player.chooseTarget({
        prompt: `\u631F\u4F17\uFF1A\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4EE4\u5176\u6267\u884C\u4E24\u6B21\u201C${num == 0 ? "\u6478\u4E24\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B" : "\u5C06\u4E24\u5F20\u724C\u5F53\u3010\u6740\u3011\u4F7F\u7528"}\u201D`,
        filterTarget(card, player2, target2) {
          const { targets: targets2 } = get.event();
          return !(targets2 == null ? void 0 : targets2.includes(target2));
        },
        forced: true,
        ai(target2) {
          const player2 = get.player();
          const att = get.attitude(player2, target2);
          const { num: num2 } = get.event();
          let val;
          if (att > 0) {
            val = 1;
            if (target2.hp >= 6 && num2 === 0) {
              val = 3;
            }
            if (target2.countCards("he") === 1 && num2 === 1) {
              val = 6;
            }
          } else {
            val = 2;
            if (target2.hp <= 1 && num2 === 0) {
              val = 5;
            } else if (target2.countCards("he") <= 4 && target2.countCards("he") > 1 && num2 === 1) {
              val = 4;
            }
            if (target2.countCards("he") === 1 && num2 === 1) {
              val = 0.5;
            }
          }
          return val;
        }
      }).set("num", num).set("targets", targets).forResult();
      if (!((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result.targets[0];
      player.line(target);
      for (let i = 0; i < 2; i++) {
        if (num == 0) {
          await target.draw(2);
          await target.loseHp();
        } else {
          if (!lib.skill.sxrmxiezhong.canUseSha(target)) {
            continue;
          }
          const next = target.chooseToUse();
          next.set("_backupevent", "sxrmxiezhong_backup");
          next.set("openskilldialog", `###\u631F\u4F17###\u8BF7\u5C06\u4E24\u5F20\u724C\u5F53\u4F5C\u3010\u6740\u3011\u4F7F\u7528`);
          next.backup("sxrmxiezhong_backup");
          next.set("norestore", true);
          next.set("custom", {
            add: {},
            replace: { window() {
            } }
          });
          next.set("forced", true);
          next.set("addCount", false);
          await next;
        }
      }
    },
    canUseSha(player) {
      let cards2 = player.getCards("hes");
      if (cards2.length < 2) {
        return false;
      }
      for (let i = 0; i < cards2.length - 1; i++) {
        for (let j = i + 1; j < cards2.length; j++) {
          const sha = get.autoViewAs({ name: "sha" }, [cards2[i], cards2[j]]);
          if (player.hasUseTarget(sha, void 0, false)) {
            return true;
          }
        }
      }
      return false;
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        viewAs: { name: "sha" },
        selectCard: 2,
        position: "hes",
        log: false,
        ai1(card) {
          return 6 - get.value(card);
        }
      }
    }
  },
  sxrmqishi: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    locked(skill, player) {
      var _a;
      if (!((_a = player == null ? void 0 : player.storage) == null ? void 0 : _a.sxrmqishi)) {
        return false;
      }
      return true;
    },
    qidingSkill(skill, player) {
      var _a;
      if (!((_a = player == null ? void 0 : player.storage) == null ? void 0 : _a.sxrmqishi)) {
        return true;
      }
      return false;
    },
    getCards(player) {
      let cards2 = [];
      game.checkGlobalHistory("cardMove", (evt) => {
        if (evt.name == "lose" && evt.player != player && evt.position === ui.discardPile) {
          cards2.addArray(evt.cards);
        } else if (evt.name == "cardsDiscard") {
          for (const current of game.filterPlayer()) {
            if (current != player) {
              cards2.addArray(evt.getd(current, "cards2"));
            }
          }
        }
      });
      cards2 = cards2.filterInD("d").flat().unique();
      return cards2;
    },
    filter(event, player) {
      return get.info("sxrmqishi").getCards(player).length > 0;
    },
    async cost(event, trigger, player) {
      const forced = Boolean(player.storage[event.skill]);
      const cards2 = get.info(event.skill).getCards(player);
      const result = await player.chooseButton({
        createDialog: [`${!forced ? get.prompt2(event.skill) : "###\u4E5E\u65BD###<div class='text center'>\u83B7\u5F97\u672C\u56DE\u5408\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u5F03\u724C\u5806\u7684\u81F3\u591A\u4E94\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u8DF3\u8FC7\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5</div>"}`, cards2],
        selectButton: [1, 5],
        allowChooseAll: true,
        forced,
        ai(button) {
          const { cards: cards3 } = get.event();
          if (cards3.length < 4) {
            return -1;
          }
          return get.value(button.link);
        }
      }).set("cards", cards2).forResult();
      event.result = {
        bool: result.bool,
        cards: result.links
      };
    },
    async content(event, trigger, player) {
      player.awakenQidingSkill(event.name);
      const { cards: cards2 } = event;
      player.gain({
        cards: cards2,
        animate: "gain2"
      });
      player.skip("phaseDraw");
      player.addTempSkill(event.name + "_mark", { player: "phaseDrawSkipped" });
    },
    mark: true,
    intro: { content: "qidingSkill" },
    subSkill: {
      mark: {
        charlotte: true,
        mark: true,
        marktext: "\u997F",
        intro: { content: "\u8DF3\u8FC7\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5" }
      }
    }
  },
  //嗔鲁肃
  sxrmwanli: {
    audio: 2,
    trigger: { global: "roundStart" },
    filter(event, player) {
      return game.roundNumber == 1 && player.hasCards("he") && game.hasPlayer((current) => current != player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        position: "he",
        selectCard: [1, Infinity],
        allowChooseAll: true,
        filterTarget: lib.filter.notMe,
        ai(target) {
          const player2 = get.player();
          return -get.attitude(player2, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        cards: cards2,
        targets: [target]
      } = event;
      await player.give(cards2, target);
      let skill = event.name + "_effect";
      player.addSkill(skill);
      const map = player.getStorage(skill, /* @__PURE__ */ new Map());
      if (map.has(target)) {
        map.get(target).giveNum += 3 * cards2.length;
      } else {
        map.set(target, {
          giveNum: 3 * cards2.length,
          roundNumber: 4,
          huanqian: false
        });
      }
      player.setStorage(skill, map, true);
    },
    group: "sxrmwanli_draw",
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          content(storage = /* @__PURE__ */ new Map()) {
            if (!(storage == null ? void 0 : storage.size)) {
              return "\u8D26\u5355\u662F\u7A7A\u7684\uFF1F\uFF01";
            }
            let str = "\u5F53\u524D\u8D26\u5355\uFF1A<br>";
            for (const [target, { giveNum, roundNumber, huanqian }] of storage) {
              let str1 = `${get.translation(target)}\uFF1A\u7B2C${roundNumber}\u8F6E\u7ED3\u675F\u65F6\u8FD8${get.cnNumber(giveNum)}\u5F20\u724C`;
              let str2 = "";
              if (!target.isAlive()) {
                str2 += "\u5DF2\u6B7B\u4EA1";
              }
              if (huanqian) {
                if (str2) {
                  str2 += "\uFF0C\u4E14\u5DF2\u8FD8\u94B1";
                } else {
                  str2 += "\u5DF2\u8FD8\u94B1";
                }
              }
              if (str2) {
                str1 = `<span style="text-decoration: line-through;">${str1}</span>\uFF08${str2}\uFF09`;
              }
              str1 = `<li>${str1}`;
              str += str1;
            }
            return str;
          }
        },
        audio: "sxrmwanli",
        trigger: { global: "roundEnd" },
        filter(event, player) {
          return get.info("sxrmwanli_effect").logTarget(event, player).length > 0;
        },
        forced: true,
        logTarget(event, player) {
          return game.filterPlayer((current) => {
            const storage = player.getStorage("sxrmwanli_effect", /* @__PURE__ */ new Map());
            return storage.has(current) && !storage.get(current).huanqian && game.roundNumber == storage.get(current).roundNumber;
          }).sortBySeat();
        },
        async content(event, trigger, player) {
          var _a;
          const storage = player.getStorage(event.name, /* @__PURE__ */ new Map());
          for (const target of event.targets) {
            if (!target.isIn() || !storage.has(target)) {
              continue;
            }
            const num = storage.get(target).giveNum;
            const map = player.getStorage(event.name, /* @__PURE__ */ new Map());
            map.get(target).huanqian = true;
            player.setStorage(event.name, map, true);
            const result = await target.chooseToGive(num, player, true).forResult();
            if (((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) < num) {
              target.clearSkills();
            }
          }
        }
      },
      draw: {
        audio: "sxrmwanli",
        trigger: { player: "phaseDrawBegin2" },
        filter(event, player) {
          return !event.numFixed && game.hasPlayer2((current) => {
            const storage = player.getStorage("sxrmwanli_effect", /* @__PURE__ */ new Map());
            if (!storage.has(current)) {
              return false;
            }
            return storage.get(current).huanqian || current.isDead();
          });
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          trigger.num += 3 * game.countPlayer2((current) => {
            const storage = player.getStorage("sxrmwanli_effect", /* @__PURE__ */ new Map());
            if (!storage.has(current)) {
              return false;
            }
            return storage.get(current).huanqian || current.isDead();
          });
        }
      }
    }
  },
  sxrmlishui: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return get.color(event.card) == "black" && game.hasPlayer((current) => {
        const storage = player.getStorage("sxrmwanli_effect", /* @__PURE__ */ new Map());
        return storage.has(current) && !storage.get(current).huanqian;
      });
    },
    async content(event, trigger, player) {
      await player.draw();
      const targets = game.filterPlayer((current) => {
        const storage = player.getStorage("sxrmwanli_effect", /* @__PURE__ */ new Map());
        return storage.has(current) && !storage.get(current).huanqian && player.canCompare(current);
      });
      if (!targets.length) {
        return;
      }
      let result = targets.length == 1 ? { bool: true, targets } : await player.chooseTarget({
        prompt: "\u9009\u62E9\u4E00\u540D\u201C\u4E07\u5229\u201D\u89D2\u8272\u62FC\u70B9",
        filterTarget: (card, player2, target2) => {
          var _a;
          return (_a = get.event().targets) == null ? void 0 : _a.includes(target2);
        },
        forced: true,
        targets,
        ai(target2) {
          const player2 = get.player();
          return -get.attitude(player2, target2);
        }
      }).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      const target = result.targets[0];
      result = await player.chooseToCompare(target).forResult();
      if ((result == null ? void 0 : result.winner) == player) {
        const map = player.getStorage("sxrmwanli_effect", /* @__PURE__ */ new Map());
        if (!map.size) {
          return;
        }
        player.say("\u8FD8\u94B1\uFF01");
        map.get(target).roundNumber--;
        player.setStorage("sxrmwanli_effect", map, true);
        game.log(target, "\u7684\u201C\u8FD8\u94B1\u201D\u65F6\u95F4\u88AB\u63D0\u524D\u4E00\u8F6E");
      }
    },
    ai: { combo: "sxrmwanli" }
  },
  //嗔曹操
  sxrmlanjiao: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => get.info("sxrmlanjiao").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target != player && !player.getStorage("sxrmlanjiao_used").includes(target) && target.countCards("h") >= 2;
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      player.addTempSkill(event.name + "_used", { player: "phaseUseEnd" });
      player.markAuto(event.name + "_used", [target]);
      (_a = event.showCards) != null ? _a : event.showCards = [];
      while (true) {
        let result = await player.choosePlayerCard({
          prompt: `\u63FD\u5A07\uFF1A\u5C55\u793A\u5E76\u83B7\u5F97${get.translation(target)}\u4E24\u5F20\u624B\u724C`,
          forced: true,
          target,
          position: "h",
          selectButton: 2
        }).forResult();
        if (result == null ? void 0 : result.bool) {
          const { cards: cards2 } = result;
          event.showCards = cards2;
          await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u63FD\u5A07\u3011`);
          result = await target.chooseBool({
            ai() {
              const { player: player2, cards: cards3 } = get.event();
              return (player2.hp > 3 || get.effect(player2, { name: "losehp" }, player2, player2) > 4) && !cards3.some((card) => get.color(card) == "red");
            },
            cards: cards2
          }).set("createDialog", [`###${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u63FD\u5A07\u3011###\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u4EE4${get.translation(player)}\u91CD\u65B0\u9009\u62E9\u5C55\u793A\u7684\u624B\u724C`, cards2]).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            break;
          } else {
            await target.draw();
            await target.loseHp();
          }
        } else {
          break;
        }
      }
      if (get.itemtype(event.showCards) == "cards") {
        await player.gain(event.showCards, target, "giveAuto");
        const suits2 = event.showCards.map((card) => get.suit(card, false)).toUniqued();
        const skill = event.name + "_mark";
        player.addTempSkill(skill);
        player.markAuto(skill, suits2);
        player.addTip(
          skill,
          get.translation(skill) + player.getStorage(skill).sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a)).reduce((str, suit) => str + get.translation(suit), "")
        );
      }
      const suits = game.getGlobalHistory("everything", (evt) => evt.name == event.name && evt.player == player && get.itemtype(evt.showCards) == "cards").flatMap((evt) => evt.showCards.map((card) => get.suit(card, false)));
      if (["heart", "diamond"].every((suit) => suits.includes(suit))) {
        player.tempBanSkill(event.name);
      }
    },
    ai: {
      order: 8,
      result: { target: -1 }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u9636\u6BB5\u5DF2\u5C06$\u7F6E\u4E8E\u94DC\u96C0\u53F0" }
      },
      mark: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        intro: { content: "\u672C\u56DE\u5408\u5DF2\u56E0\u3010\u63FD\u77EB\u3011\u83B7\u5F97\u82B1\u8272\uFF1A$" }
      }
    }
  },
  //嗔诸葛亮
  sxrmbingqu: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.countPlayer() > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai(target) {
          const player2 = get.player();
          if (player2.countCards("h") > 4) {
            return 0;
          }
          const att = get.attitude(player2, target);
          if (att > 0) {
            return target.countCards("h") <= 4 ? 1 : -1;
          } else {
            return target.countCards("h") > 4 ? 1 : -1;
          }
        }
      }).forResult();
    },
    getVcards(player) {
      const vcards = get.inpileVCardList((info) => {
        if (info[0] != "trick") {
          return false;
        }
        return player.hasUseTarget({ name: info[2], nature: info[3] });
      });
      return vcards;
    },
    hasUseTarget(player, card) {
      const hs = player.getCards("h");
      const total = hs.length;
      if (total === 0) {
        return false;
      }
      const count = Math.ceil(total / 2);
      function* combinations(cards2, chooseCount) {
        const choose = new Array(chooseCount);
        function* dfs(start, depth) {
          if (depth === chooseCount) {
            yield choose.slice();
            return;
          }
          const limit = cards2.length - (chooseCount - depth);
          for (let i = start; i <= limit; i++) {
            choose[depth] = cards2[i];
            yield* dfs(i + 1, depth + 1);
          }
        }
        yield* dfs(0, 0);
      }
      for (const cards2 of combinations(hs, count)) {
        if (player.hasUseTarget(get.autoViewAs(card, cards2))) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const list = /* @__PURE__ */ new Map();
      for (const current of [player, target]) {
        const vcards = get.info(event.name).getVcards(current);
        if (!vcards.length) {
          continue;
        }
        const targetx = current == player ? target : player;
        const result = await current.chooseButton({
          createDialog: [`###\u8BF7\u58F0\u660E\u4E00\u4E2A\u9526\u56CA\u724C\u540D###<div class='text center'>${get.translation(targetx)}\u5C06\u9009\u62E9\u5176\u534A\u6570\u624B\u724C\u5F53\u6B64\u724C\u4F7F\u7528</div>`, [vcards, "vcard"]],
          forced: true,
          ai(button) {
            const { player: player2, target: target2 } = get.event();
            return -target2.getUseValue({ name: button.link[2], nature: button.link[3] });
          }
        }).set("target", targetx).forResult();
        if (result == null ? void 0 : result.bool) {
          const card = { name: result.links[0][2], nature: result.links[0][3] };
          current.popup(card.name);
          game.log(player, "\u58F0\u660E\u4E86", card);
          list.set(targetx, card);
        }
      }
      if (!(list == null ? void 0 : list.size)) {
        return;
      }
      for (const current of [player, target]) {
        if (!list.has(current) || !current.isIn()) {
          continue;
        }
        const card = list.get(current);
        if (!get.info(event.name).hasUseTarget(current, card)) {
          continue;
        }
        const num = Math.ceil(current.countCards("h") / 2);
        game.broadcastAll(
          (viewAs, num2) => {
            lib.skill.sxrmbingqu_backup.viewAs = viewAs;
            lib.skill.sxrmbingqu_backup.selectCard = num2;
          },
          card,
          num
        );
        const next = current.chooseToUse();
        next.set("_backupevent", "sxrmbingqu_backup");
        next.set("openskilldialog", `###\u5E76\u9A71###\u5C06${get.cnNumber(num)}\u5F20\u624B\u724C\u5F53\u4F5C\u3010${get.translation(card)}\u3011\u4F7F\u7528`);
        next.backup("sxrmbingqu_backup");
        next.set("norestore", true);
        next.set("custom", {
          add: {},
          replace: { window() {
          } }
        });
        next.set("forced", true);
        await next;
      }
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        position: "h",
        log: false,
        allowChooseAll: true,
        ai1(card) {
          return 6 - get.value(card);
        }
      }
    }
  },
  sxrmfanxin: {
    audio: 2,
    trigger: {
      global: ["phaseBefore", "dieAfter"],
      player: "enterGame"
    },
    filter(event, player) {
      if (event.name == "die") {
        return player.getStorage("sxrmfanxin").includes(event.player);
      }
      return (event.name != "phase" || game.phaseNumber == 0) && game.hasPlayer((current) => current != player && !player.getStorage("sxrmfanxin").includes(current));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u83B7\u5F97\u3010\u66B4\u6012\u3011\u548C\u3010\u65E0\u8C0B\u3011",
        filterTarget: (card, player2, target) => {
          return target != player2 && !player2.getStorage("sxrmfanxin").includes(target);
        },
        ai(target) {
          const player2 = get.player();
          return -get.attitude(player2, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.markAuto(event.name, [target]);
      await target.addSkills(["baonu", "wumou"]);
    },
    intro: { content: "\u5F53\u524D\u201C\u71D4\u5FC3\u201D\u89D2\u8272\uFF1A$" },
    onremove: true,
    derivation: ["baonu", "wumou"],
    group: ["sxrmfanxin_draw"],
    subSkill: {
      draw: {
        audio: "sxrmfanxin",
        trigger: { global: "phaseBegin" },
        filter(event, player) {
          const target = event.player;
          return player.getStorage("sxrmfanxin").includes(target) && target.hasMark("baonu");
        },
        async cost(event, trigger, player) {
          const target = trigger.player, num = Math.min(5, target.countMark("baonu"));
          let list = Array.from({ length: num }).map((_, i) => get.cnNumber(i + 1, true));
          list.push("cancel2");
          const result = await player.chooseControl({
            prompt: get.prompt(event.skill, target),
            prompt2: `\u79FB\u53BB${get.translation(target)}\u7684\u81F3\u591A5\u679A\u201C\u66B4\u6012\u201D\u6807\u8BB0\u5E76\u6478\u7B49\u91CF\u5F20\u724C`,
            controls: list,
            ai() {
              return _status.event.choice;
            }
          }).set("choice", num - 1).forResult();
          event.result = {
            bool: result.control != "cancel2",
            cost_data: result.index + 1
          };
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const num = event.cost_data;
          event.targets[0].removeMark("baonu", num);
          await player.draw(num);
        }
      }
    }
  },
  //嗔贾华
  sxrmfubei: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") < player.maxHp;
    },
    manualConfirm: true,
    prompt(event, player) {
      const num = player.maxHp - player.countCards("h");
      return `\u6478${get.cnNumber(num)}\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4E24\u5F20\u724C\u6B63\u9762\u671D\u4E0A\u7F6E\u4E8E\u724C\u5806\u9876\u524D\u5341\u5F20\u7684\u4EFB\u610F\u4F4D\u7F6E`;
    },
    async content(event, trigger, player) {
      var _a, _b;
      await player.drawTo(player.maxHp);
      if (player.countCards("h") < 2) {
        return;
      }
      let result = await player.chooseCard({
        prompt: "\u9009\u62E9\u7F6E\u5165\u724C\u5806\u7684\u4E24\u5F20\u724C",
        forced: true,
        selectCard: 2,
        position: "he",
        ai(card) {
          return 10 - get.value(card);
        }
      }).forResult();
      if (!((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      let { cards: cards2 } = result;
      const [card1, card2] = cards2;
      const insertRange = Math.min(ui.cardPile.childElementCount + 2, 10);
      result = await player.chooseNumbers({
        prompt: "\u8BF7\u4F9D\u6B21\u9009\u62E9\u4E24\u5F20\u724C\u63D2\u5165\u7684\u4F4D\u7F6E",
        forced: true,
        list: [
          {
            prompt: `\u5C06${get.translation(card1)}\u7F6E\u4E8E\u724C\u5806\u9876\u7684\u7B2C\uFF08\uFF09\u5F20`,
            min: 1,
            max: insertRange
          },
          {
            prompt: `\u5C06${get.translation(card2)}\u7F6E\u4E8E\u724C\u5806\u9876\u7684\u7B2C\uFF08\uFF09\u5F20`,
            min: 1,
            max: insertRange
          }
        ],
        filterOk(event2) {
          return event2.numbers.toUniqued().length == 2;
        },
        processAI() {
          const list = Array.from({ length: get.event().range0 }).map((val, idx) => idx + 1);
          if (list.length >= 2) {
            list.remove(1);
          }
          return [list.randomRemove(), list.randomRemove()];
        }
      }).set("range0", insertRange).forResult();
      if (!((_b = result == null ? void 0 : result.numbers) == null ? void 0 : _b.length)) {
        return;
      }
      const [num1, num2] = result.numbers;
      if (num1 > num2) {
        cards2 = [card2, card1];
      }
      player.setStorage("sxrmfubei_effect", player.getStorage("sxrmfubei_effect").concat(cards2));
      game.broadcastAll(function() {
        lib.skill.sxrmfubei.createObserver();
      });
      await player.lose(cards2, ui.cardPile).set("insert_index", (event2, card) => {
        const nums = get.event().nums, cardsx = get.event().cardsx;
        return ui.cardPile.childNodes[nums[cardsx.indexOf(card)] - 1];
      }).set("nums", [num1, num2]).set("cardsx", [card1, card2]);
      game.log(player, "\u5C06", card1, "\u4E0E", card2, `\u5206\u522B\u7F6E\u4E8E\u724C\u5806\u9876\u7684\u7B2C${num1}\u5F20\u4E0E\u7B2C${num2}\u5F20`);
    },
    mark: true,
    marktext: "\u724C",
    intro: {
      markcount: () => 10,
      mark(dialog, storage, player, event, skill) {
        const intronode = ui.create.div(".menubutton.pointerdiv", "\u70B9\u51FB\u89C2\u770B", function() {
          if (!this.classList.contains("disabled")) {
            this.classList.add("disabled");
            this.style.opacity = 0.5;
            lib.skill[skill].clickable(player);
          }
        });
        if (!_status.gameStarted) {
          intronode.classList.add("disabled");
          intronode.style.opacity = 0.5;
        }
        dialog.add(intronode);
      }
    },
    // 【知天】看牌
    clickable(player) {
      const cards2 = lib.skill.sxrmfubei.getCards(player);
      function createDialogWithControl(result) {
        const dialog = ui.create.dialog("\u4F0F\u5907", "peaceDialog");
        if (result.length > 0) {
          dialog.addSmall([
            result,
            (item, type, position, noclick, node) => {
              if (get.is.shownCard(item)) {
                node = ui.create.buttonPresets.card(item, type, position, noclick);
              } else {
                node = ui.create.buttonPresets.blank(item, type, position, noclick);
              }
              return node;
            }
          ]);
        } else {
          dialog.addText("\u724C\u5806\u9876\u65E0\u724C");
        }
        const control = ui.create.control("\u786E\u5B9A", () => dialog.close());
        dialog._close = dialog.close;
        dialog.hide = dialog.close = function(...args) {
          control.close();
          return dialog._close(...args);
        };
        if (_status.sxrmfubei_clickable) {
          _status.sxrmfubei_clickable.close();
        }
        _status.sxrmfubei_clickable = dialog;
        dialog.open();
      }
      if (cards2 instanceof Promise) {
        cards2.then(([ok, result]) => createDialogWithControl(result));
      } else {
        createDialogWithControl(cards2);
      }
    },
    getCards(player) {
      let cards2 = [];
      if (game.online) {
        return game.requestSkillData("sxrmfubei", "getTopCards", 1e4);
      } else {
        if (ui.cardPile.hasChildNodes !== false) {
          cards2 = Array.from(ui.cardPile.childNodes).slice(0, 10);
        }
      }
      return cards2;
    },
    sync: {
      getTopCards(client) {
        if (ui.cardPile.hasChildNodes !== false) {
          const cards2 = Array.from(ui.cardPile.childNodes).slice(0, 10);
          cards2.forEach((card) => {
            if (game.hasPlayer((current) => current.getStorage("sxrmfubei_effect").includes(card))) {
              game.broadcastAll((card2) => {
                card2.addGaintag("visible_sxrmfubei");
              }, card);
            }
          });
          return cards2;
        }
        return [];
      }
    },
    createObserver() {
      if (!_status.postReconnect.sxrmfubei) {
        _status.postReconnect.sxrmfubei = [
          function(list) {
            lib.skill.sxrmfubei.createObserver();
          },
          []
        ];
      }
      ui[`sxrmfubeiUpdate`] = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
          if (mutation.type === "childList") {
            mutation.addedNodes.forEach((card) => {
              if (game.hasPlayer((current) => current.getStorage("sxrmfubei_effect").includes(card))) {
                game.broadcastAll((card2) => {
                  card2.addGaintag("visible_sxrmfubei");
                }, card);
              }
            });
            mutation.removedNodes.forEach((card) => {
              game.filterPlayer((current) => current.getStorage("sxrmfubei_effect").includes(card)).forEach((current) => current.unmarkAuto("sxrmfubei_effect", [card]));
              game.broadcastAll((card2) => {
                var _a;
                if ((_a = card2 == null ? void 0 : card2.gaintag) == null ? void 0 : _a.length) {
                  card2.removeGaintag("visible_sxrmfubei");
                }
              }, card);
            });
          }
        }
      });
      const config = { childList: true, subtree: false };
      ui[`sxrmfubeiUpdate`].observe(ui.cardPile, config);
    },
    ai: {
      order: 2,
      result: {
        player(player) {
          if (player.maxHp - player.countCards("h") >= 2) return 1;
          return -1;
        }
      }
    },
    group: "sxrmfubei_damage",
    subSkill: {
      damage: {
        audio: "sxrmfubei",
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return get.is.shownCard(ui.cardPile.childNodes[0]);
        },
        forced: true,
        locked: false,
        logTarget: "player",
        async content(event, trigger, player) {
          await event.targets[0].damage();
        }
      }
    }
  },
  sxrmdancui: {
    audio: 2,
    locked(skill, player) {
      var _a;
      if (!((_a = player == null ? void 0 : player.storage) == null ? void 0 : _a.sxrmdancui)) {
        return false;
      }
      return true;
    },
    qidingSkill(skill, player) {
      var _a;
      if (!((_a = player == null ? void 0 : player.storage) == null ? void 0 : _a.sxrmdancui)) {
        return true;
      }
      return false;
    },
    trigger: { source: "damageBegin1" },
    async cost(event, trigger, player) {
      const qiding = player.storage["sxrmdancui"], target = trigger.player;
      if (player.countDiscardableCards(player, "he") < 2) {
        const cards2 = player.getDiscardableCards(player, "he");
        if (qiding) {
          event.result = {
            bool: true,
            cards: cards2
          };
        } else {
          const result = await player.chooseBool({
            prompt: get.prompt(event.skill, target),
            prompt2: `${cards2.length ? `\u5F03\u7F6E${get.translation(cards2)}\uFF0C` : ""}\u4F7F${get.translation(target)}\u53D7\u5230\u7684\u4F24\u5BB3\u503C+1\uFF1F`,
            ai() {
              const { player: player2, target: target2 } = get.event();
              return get.attitude(player2, target2) < 0;
            }
          }).set("target", target).forResult();
          event.result = {
            bool: result.bool,
            cards: cards2
          };
        }
      } else {
        const next = player.chooseToDiscard({
          position: "he",
          selectCard: 2,
          ai(card) {
            const { player: player2, target: target2 } = get.event();
            if (get.attitude(player2, target2) >= 0) {
              return -1;
            }
            return 5 - get.value(card);
          },
          chooseonly: true
        }).set("target", target);
        if (!qiding) {
          next.set("prompt", get.prompt(event.skill, target));
          next.set("prompt2", `\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u4F7F${get.translation(target)}\u53D7\u5230\u7684\u4F24\u5BB3\u503C+1`);
        } else {
          next.set("prompt", "\u6B9A\u7601");
          next.set("prompt2", `\u8BF7\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u4F7F${get.translation(target)}\u53D7\u5230\u7684\u4F24\u5BB3\u503C+1`);
          next.set("forced", true);
        }
        event.result = await next.forResult();
      }
    },
    async content(event, trigger, player) {
      player.awakenQidingSkill(event.name);
      const { cards: cards2 } = event;
      if (cards2 == null ? void 0 : cards2.length) {
        await player.discard(cards2);
      }
      trigger.num++;
    },
    mark: true,
    intro: { content: "qidingSkill" }
  },
  //嗔赵云
  sxrmzhaduo: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.countPlayer((current) => {
        return player != current && current.hasGainableCards(player, "he");
      }) >= 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        selectTarget: 2,
        filterTarget(card, player2, target) {
          return player2 != target && target.hasGainableCards(player2, "he");
        },
        ai(target) {
          const player2 = get.player();
          const eff1 = get.effect(target, { name: "shunshou_copy2" }, player2, player2);
          if (!ui.selected.targets.length) {
            return eff1 + get.effect(target, { name: "sha" }, player2, player2) + target.getSkills(null, false, false).filter((skill) => {
              const info = get.info(skill);
              return (info == null ? void 0 : info.ai) && (info.ai.maixie || info.ai.maixie_hp || info.ai.maixie_defend);
            }).length * 3;
          }
          const target1 = ui.selected.targets[0];
          return eff1 + get.effect(player2, { name: "juedou" }, target, player2) + target1.getSkills(null, false, false).filter((skill) => {
            const info = get.info(skill);
            return (info == null ? void 0 : info.ai) && (info.ai.maixie || info.ai.maixie_hp || info.ai.maixie_defend);
          }).length * 3;
        }
      }).set("targetprompt", ["\u51FA\u6740\u5BF9\u8C61", "\u51B3\u6597\u5BF9\u8C61"]).set("multitarget", true).forResult();
    },
    async content(event, trigger, player) {
      const [target1, target2] = event.targets;
      await player.gainMultiple(event.targets, "he");
      const sha = get.autoViewAs({ name: "sha", isCard: true });
      const juedou = get.autoViewAs({ name: "juedou", isCard: true });
      if (player.canUse(sha, target1, false)) {
        const skills1 = target2.getSkills(null, false, false);
        player.addAdditionalSkill(event.name, skills1);
        await player.useCard(sha, target1, false);
        player.removeAdditionalSkill(event.name);
        if (target2.canUse(juedou, player, false)) {
          const skills12 = target1.getSkills(null, false, false);
          player.addAdditionalSkill(event.name, skills12);
          await target2.useCard(juedou, player, false);
          player.removeAdditionalSkill(event.name);
        }
      }
    }
  },
  //嗔曹仁
  sxrmyangbei: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin", "useCardToPlayered"] },
    filter(event, player, name) {
      var _a;
      if (name != "useCardToPlayered") {
        return true;
      }
      const { card } = event;
      if (card.name !== "sha" && get.type(card) !== "trick" || ((_a = event.targets) == null ? void 0 : _a.length) != 1) {
        return false;
      }
      const target = event.targets[0];
      const hs = target.getCards("h");
      if (!hs.length) {
        return false;
      }
      if (hs.some((card2) => !lib.filter.cardDiscardable(card2, player, "sxrmyangbei"))) {
        return false;
      }
      return true;
    },
    async cost(event, trigger, player) {
      if (event.triggername != "useCardToPlayered") {
        event.result = await player.chooseBool({
          prompt: get.prompt(event.skill),
          prompt2: "\u4F60\u53EF\u4EE5\u6478\u4E09\u5F20\u724C\u5E76\u7FFB\u9762"
        }).forResult();
      } else {
        const { target, card } = trigger;
        const hs = target.getCards("h");
        event.result = await target.chooseBool({
          prompt: `###${player == target ? "" : `${get.translation(player)}\u5BF9`}\u4F60\u4F7F\u7528\u4E86${get.translation(card)}###\u4F60\u53EF\u4EE5\u5F03\u7F6E${get.translation(hs)}\uFF0C\u4EE4${player == target ? "" : "\u5176"}\u3010\u4F6F\u5317\u3011\u672C\u56DE\u5408\u5931\u6548`,
          ai() {
            const { player: player2, target: target2 } = get.event();
            if (get.attitude(player2, target2) >= 0) {
              return false;
            }
            if (!target2.isTurnedOver()) {
              return false;
            }
            switch (player2.countCards("h")) {
              case 1:
                return true;
              case 2:
              case 3:
                return player2.countCards("h", (card2) => {
                  return ["shan", "tao"].includes(card2.name);
                }) <= 1;
              default:
                return false;
            }
          }
        }).set("target", player).forResult();
      }
    },
    async content(event, trigger, player) {
      if (event.triggername != "useCardToPlayered") {
        await player.draw(3);
        await player.turnOver();
      } else {
        const target = trigger.target;
        await target.modedDiscard(target.getCards("h"));
        player.tempBanSkill(event.name);
      }
    }
  },
  sxrmyinfeng: {
    audio: 2,
    trigger: { source: "damageSource" },
    filter(event, player) {
      return player.getHistory("sourceDamage").indexOf(event) == 0 && event.player.isIn();
    },
    forced: true,
    check(event, player) {
      return get.attitude(player, event.player) <= 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.addSkill(event.name + "_effect");
      player.markAuto(event.name + "_effect", [target]);
      target.addSkill(event.name + "_debuff");
      const num = target.maxHp - target.getHp();
      if (num > 0) {
        await target.loseMaxHp(num);
        target.addMark(event.name + "_debuff", num, false);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5DF2\u5077\u88AD\u89D2\u8272\uFF1A$" },
        trigger: { player: "phaseBegin" },
        filter(event, player) {
          return game.hasPlayer((current) => player.getStorage("sxrmyinfeng_effect").includes(current));
        },
        forced: true,
        popup: false,
        logTarget(event, player) {
          return game.filterPlayer((current) => player.getStorage("sxrmyinfeng_effect").includes(current)).sortBySeat();
        },
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          for (const target of event.targets) {
            const num = target.countMark("sxrmyinfeng_debuff");
            target.removeSkill("sxrmyinfeng_debuff");
            await target.gainMaxHp(num);
          }
        }
      },
      debuff: {
        charlotte: true,
        init(player, skill) {
          game.addGlobalSkill("sxrmyinfeng_jueqing");
        },
        onremove(player, skill) {
          delete player.storage[skill];
          if (!game.hasPlayer((current) => current.hasSkill("sxrmyinfeng", null, null, false), true)) {
            game.removeGlobalSkill("sxrmyinfeng_jueqing");
          }
        },
        marktext: "\u7BAD",
        intro: {
          content(storage = 0) {
            return `\u4E2D\u4E86\u51B7\u7BAD\uFF0C${storage > 0 ? `\u6682\u65F6\u635F\u5931\u4E86${storage}\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C` : ""}\u671F\u95F4\u9020\u6210\u4E0E\u53D7\u5230\u4F24\u5BB3\u5747\u89C6\u4E3A\u5931\u53BB\u4F53\u529B\u3002`;
          }
        },
        trigger: {
          player: "damageBefore",
          source: "damageBefore"
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.cancel();
          await trigger.player.loseHp(trigger.num);
        },
        ai: { jueqing: true }
      },
      juqing: {
        trigger: { player: "dieAfter" },
        filter(event, player) {
          return !game.hasPlayer((cur) => cur.hasSkill("sxrmyinfeng_debuff", null, null, false));
        },
        silent: true,
        forceDie: true,
        async content(event, trigger, player) {
          game.removeGlobalSkill(event.name);
        },
        ai: {
          jueqing: true,
          skillTagFilter(player, tag, arg) {
            if (tag === "jueqing") {
              return arg == null ? void 0 : arg.hasSkill("sxrmyinfeng_debuff");
            }
          }
        }
      }
    }
  },
  //曼巴
  //关羽
  sxrmhanguo: {
    audio: 2,
    trigger: {
      global: "roundStart"
    },
    filter(event, player) {
      const targets = get.info("sxrmhanguo").getSelected(player);
      return game.hasPlayer((current) => !targets.includes(current));
    },
    async cost(event, trigger, player) {
      const targets = get.info(event.skill).getSelected(player);
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target != player2 && !get.event().usedTarget.includes(target);
      }).set("usedTarget", targets).set("ai", (target) => {
        const player2 = get.player();
        return -get.attitude(player2, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], skill = "sxrmhanguo_hujia";
      target.markAuto(skill, player);
      target.getStorage(skill).forEach((current) => {
        target.addTip(`${skill}_${current.playerid}`, `\u64BC\u56FD ${get.translation(current)}`);
      });
      target.addTempSkill(skill, "roundEnd");
      const cards2 = target.getCards("he");
      if (!cards2.length) {
        return;
      }
      const next = target.addToExpansion(cards2, "giveAuto", target);
      next.gaintag.add(skill);
      await next;
    },
    getSelected(player) {
      const historys = game.getRoundHistory(
        "everything",
        (evt) => {
          return evt.player == player && evt.name == "sxrmhanguo";
        },
        void 0,
        1
      );
      if (!historys.length) {
        return [];
      }
      return historys.map((evt) => evt.targets || []).flat();
    },
    init(player, skill) {
      player.addSkill("sxrmhanguo_effect");
    },
    derivation: "hujia",
    subSkill: {
      effect: {
        charlotte: true,
        audio: "sxrmhanguo",
        trigger: {
          source: "damageSource"
        },
        filter(event, player) {
          var _a, _b, _c;
          if (((_a = event.card) == null ? void 0 : _a.name) != "sha" || !((_b = event.player) == null ? void 0 : _b.isIn())) {
            return false;
          }
          return (_c = event.player.getStorage("sxrmhanguo_hujia")) == null ? void 0 : _c.includes(player);
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          await trigger.player.die({ source: player });
        },
        ai: {
          jueqing: true,
          skillTagFilter(player, tag, arg) {
            var _a;
            return (_a = arg == null ? void 0 : arg.getStorage("sxrmhanguo_hujia")) == null ? void 0 : _a.includes(player);
          }
        }
      },
      hujia: {
        inherit: "hujia",
        charlotte: true,
        sourceSkill: "hujia",
        name: "\u62A4\u9A7E",
        nopop: true,
        audio: "hujia",
        filter(event, player) {
          if (event.responded) {
            return false;
          }
          if (player.storage.hujiaing) {
            return false;
          }
          if (!event.filterCard(get.autoViewAs({ name: "shan", isCard: true }), player, event)) {
            return false;
          }
          return game.hasPlayer((current) => current != player);
        },
        async content(event, trigger, player) {
          const start = _status.currentPhase == player ? _status.currentPhase.getNext() : _status.currentPhase || player;
          while (true) {
            let bool;
            if (!event.current) {
              event.current = start;
            } else if (event.current == start) {
              return;
            }
            if (event.current == player) {
              event.current = event.current.getNext();
              continue;
            }
            if (event.current == game.me && !_status.auto || get.attitude(event.current, player) > 2 || event.current.isOnline()) {
              player.storage.hujiaing = true;
              const next = event.current.chooseToRespond("\u662F\u5426\u66FF" + get.translation(player) + "\u6253\u51FA\u4E00\u5F20\u95EA\uFF1F", { name: "shan" });
              next.set("ai", () => {
                const event2 = _status.event;
                return get.attitude(event2.player, event2.source) - 2;
              });
              next.set("skillwarn", "\u66FF" + get.translation(player) + "\u6253\u51FA\u4E00\u5F20\u95EA");
              next.autochoose = lib.filter.autoRespondShan;
              next.set("source", player);
              bool = (await next.forResult()).bool;
            }
            player.storage.hujiaing = false;
            if (bool) {
              trigger.result = { bool: true, card: { name: "shan", isCard: true } };
              trigger.responded = true;
              trigger.animate = false;
              if (typeof event.current.ai.shown == "number" && event.current.ai.shown < 0.95) {
                event.current.ai.shown += 0.3;
                if (event.current.ai.shown > 0.95) {
                  event.current.ai.shown = 0.95;
                }
              }
              const targets = player.getStorage(event.name).filter((current) => current.countGainableCards(event.current, "he"));
              if (!targets.length) {
                return;
              }
              const result = targets.length > 1 ? await event.current.chooseTarget(`\u64BC\u56FD\uFF1A\u83B7\u5F97${get.translation(targets)}\u4E2D\u7684\u4E00\u540D\u89D2\u8272\u4E00\u5F20\u724C`, true, (card, player2, target) => {
                return get.event().selectTargets.includes(target);
              }).set("selectTargets", targets).set("ai", (target) => {
                const player2 = get.player();
                return get.effect(target, { name: "shunshou_copy2" }, player2, player2);
              }).forResult() : {
                bool: true,
                targets
              };
              if (result == null ? void 0 : result.bool) {
                const target = result.targets[0];
                await event.current.gainPlayerCard(target, "he", true);
              }
              return;
            } else {
              event.current = event.current.getNext();
            }
          }
        },
        ai: {
          respondShan: true,
          skillTagFilter(player) {
            if (player.storage.hujiaing) {
              return false;
            }
            return game.hasPlayer((current) => current != player);
          }
        },
        marktext: "\u6807",
        intro: {
          name: "\u64BC\u56FD",
          markcount: "expansion",
          mark(dialog, storage, player) {
            const cards2 = player.getExpansions("sxrmhanguo_hujia");
            if (player.isUnderControl(true)) {
              dialog.addAuto(cards2);
            } else {
              return "\u5171\u6709" + get.cnNumber(cards2.length) + "\u5F20\u724C";
            }
          }
        },
        onremove(player, skill) {
          const targets = player.getStorage(skill);
          if (targets.length) {
            targets.forEach((current) => {
              player.removeTip(`${skill}_${current.playerid}`);
            });
          }
          const cards2 = player.getExpansions(skill);
          if (cards2.length) {
            if (_status.event.name == "die") {
              player.loseToDiscardpile(cards2);
            } else {
              player.gain(cards2, "draw");
              game.log(player, "\u6536\u56DE\u4E86" + get.cnNumber(cards2.length) + "\u5F20\u201C\u64BC\u56FD\u201D\u724C");
            }
          }
          player.setStorage(skill, null);
        }
      }
    }
  },
  sxrmweiwo: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    async cost(event, trigger, player) {
      const result = await player.chooseButtonTarget({
        createDialog: [get.prompt2(event.skill), [["rende", "qingnang", "longyin"], "skill"]],
        selectButton: [1, 3],
        filterTarget: lib.filter.notMe,
        selectTarget() {
          var _a, _b;
          return (_b = (_a = ui.selected) == null ? void 0 : _a.buttons) == null ? void 0 : _b.length;
        },
        complexSelect: true,
        complexTarget: true,
        targetprompt(target) {
          var _a;
          const index = (_a = ui.selected.targets) == null ? void 0 : _a.indexOf(target);
          if (index >= 0) {
            return get.translation(ui.selected.buttons[index]);
          }
          return "";
        },
        ai1: () => Math.random(),
        ai2(target) {
          return Math.max(0.1, get.attitude(get.player(), target));
        }
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          targets: result.targets,
          cost_data: result.links
        };
      }
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const { targets, cost_data: skills2 } = event;
      for (let i = 0; i < targets.length; i++) {
        const skill = `${event.name}_${skills2[i]}`;
        targets[i].markAuto(skill, player);
        await targets[i].addSkills(skill);
        get.info(skill).init(targets[i], skill);
      }
      await player.addSkills("old_wushen");
    },
    derivation: ["rende", "qingnang", "longyin", "old_wushen"],
    subSkill: {
      rende: {
        inherit: "rende",
        sourceSkill: "rende",
        duplicatePrefix(player, skill) {
          const targets = player.getStorage(skill);
          if (targets.length == 1) {
            return `${get.translation(targets)}\xB7`;
          }
          return "\u9B54";
        },
        name: "\u4EC1\u5FB7",
        audio: "rende",
        init(player, skill) {
          player.getStorage(skill).forEach((current) => {
            player.addTip(`${skill}_${current.playerid}`, `${get.translation(skill)} ${get.translation(current)}`);
          });
        },
        onremove(player, skill) {
          player.getStorage(skill).forEach((current) => {
            player.removeTip(`${skill}_${current.playerid}`);
          });
          player.setStorage(skill, null);
        },
        filterTarget(card, player, target) {
          if (!player.getStorage("sxrmweiwo_rende").length) {
            return player != target;
          }
          return player != target && player.getStorage("sxrmweiwo_rende").includes(target);
        },
        check(card) {
          if (ui.selected.cards.length > 1) {
            return 0;
          }
          if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
            return 0;
          }
          if (!ui.selected.cards.length && card.name == "du") {
            return 20;
          }
          const player = get.owner(card);
          let num = 0;
          const evt2 = _status.event.getParent();
          player.getHistory("lose", (evt) => {
            if (evt.getParent().skill == "sxrmweiwo_rende" && evt.getParent(3) == evt2) {
              num += evt.cards.length;
            }
          });
          if (player.hp == player.maxHp || num > 1 || player.countCards("h") <= 1) {
            if (ui.selected.cards.length) {
              return -1;
            }
            const players = game.filterPlayer();
            for (let i = 0; i < players.length; i++) {
              if (players[i].hasSkill("haoshi") && !players[i].isTurnedOver() && !players[i].hasJudge("lebu") && get.attitude(player, players[i]) >= 3 && get.attitude(players[i], player) >= 3) {
                return 11 - get.value(card);
              }
            }
            if (player.countCards("h") > player.hp) {
              return 10 - get.value(card);
            }
            if (player.countCards("h") > 2) {
              return 6 - get.value(card);
            }
            return -1;
          }
          return 10 - get.value(card);
        },
        async content(event, trigger, player) {
          const evt2 = event.getParent(3);
          let num = 0;
          player.getHistory("lose", (evt) => {
            if (evt.getParent(2).name == "sxrmweiwo_rende" && evt.getParent(5) == evt2) {
              num += evt.cards.length;
            }
          });
          await player.give(event.cards, event.target);
          if (num < 2 && num + event.cards.length > 1) {
            await player.recover();
          }
        },
        ai: {
          order(skill, player) {
            if (player.hp < player.maxHp && player.storage.rende < 2 && player.countCards("h") > 1) {
              return 10;
            }
            return 1;
          },
          result: {
            target(player, target) {
              if (target.hasSkillTag("nogain")) {
                return 0;
              }
              if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
                return target.hasSkillTag("nodu") ? 0 : -10;
              }
              if (target.hasJudge("lebu")) {
                return 0;
              }
              const nh = target.countCards("h");
              const np = player.countCards("h");
              if (player.hp == player.maxHp || player.storage.rende < 0 || player.countCards("h") <= 1) {
                if (nh >= np - 1 && np <= player.hp && !target.hasSkill("haoshi")) {
                  return 0;
                }
              }
              return Math.max(1, 5 - nh);
            }
          },
          effect: {
            target_use(card, player, target) {
              if (player == target && get.type(card) == "equip") {
                if (player.countCards("e", { subtype: get.subtype(card) })) {
                  const players = game.filterPlayer();
                  for (let i = 0; i < players.length; i++) {
                    if (players[i] != player && get.attitude(player, players[i]) > 0) {
                      return 0;
                    }
                  }
                }
              }
            }
          },
          threaten: 0.8
        }
      },
      qingnang: {
        inherit: "qingnang",
        sourceSkill: "qingnang",
        duplicatePrefix(player, skill) {
          const targets = player.getStorage(skill);
          if (targets.length == 1) {
            return `${get.translation(targets)}\xB7`;
          }
          return "\u9B54";
        },
        name: "\u9752\u56CA",
        audio: "qingnang",
        init(player, skill) {
          player.getStorage(skill).forEach((current) => {
            player.addTip(`${skill}_${current.playerid}`, `${get.translation(skill)} ${get.translation(current)}`);
          });
        },
        onremove(player, skill) {
          player.getStorage(skill).forEach((current) => {
            player.removeTip(`${skill}_${current.playerid}`);
          });
          player.setStorage(skill, null);
        },
        filterTarget(card, player, target) {
          if (target.hp >= target.maxHp) {
            return false;
          }
          if (!player.getStorage("sxrmweiwo_qingnang").length) {
            return true;
          }
          return player.getStorage("sxrmweiwo_qingnang").includes(target);
        }
      },
      longyin: {
        inherit: "longyin",
        sourceSkill: "longyin",
        duplicatePrefix(player, skill) {
          const targets = player.getStorage(skill);
          if (targets.length == 1) {
            return `${get.translation(targets)}\xB7`;
          }
          return "\u9B54";
        },
        name: "\u9F99\u541F",
        audio: "longyin",
        init(player, skill) {
          player.getStorage(skill).forEach((current) => {
            player.addTip(`${skill}_${current.playerid}`, `${get.translation(skill)} ${get.translation(current)}`);
          });
        },
        onremove(player, skill) {
          player.getStorage(skill).forEach((current) => {
            player.removeTip(`${skill}_${current.playerid}`);
          });
          player.setStorage(skill, null);
        },
        filter(event, player) {
          if (player.getStorage("sxrmweiwo_longyin").length && !player.getStorage("sxrmweiwo_longyin").includes(event.player)) {
            return false;
          }
          return event.card.name == "sha" && player.countCards("he") > 0 && event.player.isPhaseUsing();
        }
      }
    }
  },
  old_wushen: {
    mod: {
      cardname(card, player, name) {
        if (get.suit(card) == "heart") {
          return "sha";
        }
      },
      cardnature(card, player) {
        if (get.suit(card) == "heart") {
          return false;
        }
      },
      targetInRange(card) {
        if (card.name === "sha") {
          const suit = get.suit(card);
          if (suit === "heart" || suit === "unsure") {
            return true;
          }
        }
      }
    },
    audio: "wushen",
    trigger: {
      player: "useCard"
    },
    forced: true,
    filter(event, player) {
      return !event.audioed && event.card.name == "sha" && get.suit(event.card) == "heart";
    },
    async content(event, trigger, player) {
      trigger.audioed = true;
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "respondSha") && current < 0) {
            return 0.6;
          }
        }
      }
    }
  },
  //关银屏
  sxrmyinmou: {
    audio: 2,
    trigger: {
      global: ["loseAfter", "loseAsyncAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter", "gainAfter"]
    },
    filter(event, player) {
      const evts = game.getGlobalHistory("everything", (evt) => {
        var _a, _b;
        return (_b = (_a = evt == null ? void 0 : evt.sxrmConnectCardsMap) == null ? void 0 : _a.has) == null ? void 0 : _b.call(_a, player);
      });
      return evts.indexOf(event) == 0;
    },
    forced: true,
    locked: false,
    logTarget(event, player) {
      const map = event.sxrmConnectCardsMap;
      return Array.from(map.keys()).sortBySeat();
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      const func = async (target) => {
        await target.draw(Math.min(5, targets.length));
      };
      await game.doAsyncInOrder(targets, func);
    },
    global: "sxrmyinmou_global",
    subSkill: {
      global: {
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          if (!player.hasSex("male") || !player.countCards("h", (card) => !get.is.connectedCard(card))) {
            return false;
          }
          return game.hasPlayer((current) => {
            return current.hasSkill("sxrmyinmou") && current.countCards("h", (card) => !get.is.connectedCard(card));
          });
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget(get.prompt("sxrmyinmou"), "\u8FDE\u63A5\u4F60\u4E0E\u4E00\u540D\u62E5\u6709\u3016\u59FB\u8C0B\u3017\u7684\u89D2\u8272\u5404\u4E00\u5F20\u672A\u8FDE\u63A5\u7684\u624B\u724C", (card, player2, target) => {
            return target.hasSkill("sxrmyinmou") && target.countCards("h", (card2) => !get.is.connectedCard(card2));
          }).set("ai", (target) => {
            return get.attitude(get.player(), target) / (1 + target.countConnectedCards());
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0], connects = /* @__PURE__ */ new Map();
          for (const current of [target, player].sortBySeat().toUniqued()) {
            const cards2 = current.getCards("h", (card) => !get.is.connectedCard(card));
            if (!current.isIn() || !cards2.length) {
              continue;
            }
            const result = cards2.length == 1 ? { bool: true, links: cards2 } : await player.choosePlayerCard(current, "h", true).set("filterButton", (button) => {
              return !get.is.connectedCard(button.link);
            }).forResult();
            if (result == null ? void 0 : result.bool) {
              connects.set(current, result.links);
            }
          }
          for (const [current, cards2] of connects) {
            await current.connectCards(cards2);
          }
        }
      }
    }
  },
  sxrmquchi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    async content(event, trigger, player) {
      const { target } = event;
      const cards2 = target.getConnectedCards();
      let num = cards2.length ? 2 : 1;
      if (cards2.length) {
        await target.resetConnectedCards(cards2);
      }
      const next = target.damage("fire");
      next.num = num;
      await next;
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          return get.damageEffect(target, player, target, "fire");
        }
      }
    }
  },
  //于禁
  sxrmsuwu: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin",
      global: "useCard"
    },
    filter(event, player) {
      if (event.name == "useCard") {
        if ([player, event.player].some((current) => {
          return !current.hasConnectedCards();
        })) {
          return false;
        }
        const evts = event.player.getHistory("useCard", (evt) => get.is.damageCard(evt.card));
        return evts.indexOf(event) == 0;
      }
      return game.hasPlayer((current) => current.countCards("h"));
    },
    async cost(event, trigger, player) {
      if (trigger.name == "useCard") {
        event.result = {
          bool: true,
          targets: [trigger.player]
        };
      } else {
        event.result = await player.chooseTarget(get.prompt(event.skill), "\u8FDE\u63A5\u81F3\u591A\u56DB\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C", [1, 4], (card, player2, target) => {
          return target.countCards("h");
        }).set("ai", (target) => {
          var _a;
          const player2 = get.player();
          const att = get.sgnAttitude(player2, target);
          if (!ui.selected.targets.length) {
            if (player2 == target && (player2.isDamaged() && player2.hasValueTarget({ name: "tao" }) || player2 == _status.currentPhase)) {
              return 12;
            }
            if (att > 0 && target == ((_a = _status.currentPhase) == null ? void 0 : _a.getNext())) {
              return 10;
            }
            return -att / (1 + target.countConnectedCards());
          }
          return -att / (1 + target.countConnectedCards());
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      var _a;
      if (trigger.name == "useCard") {
        trigger.directHit.addArray(game.players);
        trigger.player.when("useCardAfter").filter((evt) => evt == trigger).step(async (event2, trigger2, player2) => {
          await player2.draw(2);
        });
      } else {
        const targets = event.targets, connects = /* @__PURE__ */ new Map();
        for (const current of targets.sortBySeat()) {
          const cards2 = current.getCards("h");
          if (!current.isIn() || !cards2.length) {
            continue;
          }
          const result = cards2.length == 1 ? { links: cards2 } : await player.choosePlayerCard(current, "h", true).set("ai", (button) => {
            const { player: player2, target } = get.event();
            const { link } = button;
            const att = get.attitude(player2, target);
            let val = get.value(link, target);
            if (att > 0) {
              if (player2 == target && player2 == _status.currentPhase) {
                const num = target.countConnectedCards();
                if (num > 0) {
                  if (get.is.connectedCard(link)) {
                    val += 3;
                  }
                  return val;
                } else if (!get.is.connectedCard(link) && !get.tag(link, "damage")) {
                  return 6.5 - val;
                }
                return 6 - val;
              }
              if (get.is.connectedCard(link)) {
                val += 3;
              }
              return val;
            }
            if (!get.is.connectedCard(link)) {
              val += 3;
            }
            return val;
          }).forResult();
          if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
            connects.set(current, result.links);
          }
        }
        for (const [current, cards2] of connects) {
          await current.connectCards(cards2);
        }
      }
    }
  },
  sxrmrenwang: {
    audio: 2,
    enable: "chooseToUse",
    viewAsFilter(player) {
      return player.hasConnectedCards();
    },
    filterCard(card) {
      return get.is.connectedCard(card);
    },
    position: "h",
    viewAs: { name: "tao" },
    prompt: "\u5C06\u4E00\u5F20\u8FDE\u63A5\u724C\u5F53\u6843\u4F7F\u7528",
    check(card) {
      return 15 - get.value(card);
    },
    ai: {
      combo: "sxrmsuwu",
      save: true,
      order(item, player) {
        const num = game.filterPlayer((current) => player != current).reduce((sum, current) => sum + current.countConnectedCards() * -get.sgnAttitude(player, current), 0);
        if (num > 0) {
          return 10;
        }
        return get.order({ name: "tao" }) + 0.1;
      }
    }
  },
  //糜芳
  sxrmhuoe: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    filter(event, player) {
      const card = new lib.element.VCard({ name: "huogong", isCard: true });
      return game.hasPlayer((current) => current != player && player.canUse(card, current));
    },
    async cost(event, trigger, player) {
      const card = new lib.element.VCard({ name: "huogong", isCard: true });
      event.result = await player.chooseTarget(
        get.prompt2(event.skill),
        (card2, player2, target) => {
          const { huogong } = get.event();
          return target != player2 && player2.canUse(huogong, target);
        },
        [1, 4]
      ).set("huogong", card).set("ai", (target) => {
        const { huogong, player: player2 } = get.event();
        return get.effect(target, huogong, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const card = new lib.element.VCard({ name: "huogong", isCard: true, storage: { huoe: true } }), targets = event.targets;
      player.addTempSkill("sxrmhuoe_effect");
      const next = player.useCard(card, targets);
      await next;
      player.removeSkill("sxrmhuoe_effect");
      const cards2 = game.getGlobalHistory("everything", (evt) => {
        return evt.name == "showCards" && evt.getParent((evtx) => evtx == next, true);
      }).reduce((arr, evt) => {
        var _a;
        return arr.concat((_a = evt.cards) != null ? _a : []);
      }, []);
      if (!cards2.length) {
        return;
      }
      let num = 0;
      while (cards2.length) {
        const card2 = cards2.shift();
        num += get.number(card2);
        const result = await player.chooseTarget(`\u706B\u5384\uFF1A\u5206\u914D${get.translation(card2)}\u7ED9\u4E00\u540D\u89D2\u8272`, true).set("ai", (target) => {
          const { cardx, player: player2 } = get.event();
          return get.value(cardx, target) * get.attitude(player2, target);
        }).set("cardx", card2).forResult();
        if (result == null ? void 0 : result.bool) {
          const target = result.targets[0], owner = get.owner(card2);
          if (!owner) {
            await target.gain(card2, "gain2");
          } else if (target != owner) {
            await owner.give(card2, target, true);
          }
        }
      }
      if (num < 13) {
        await player.loseHp();
      }
    },
    subSkill: {
      effect: {
        trigger: {
          player: "chooseToDiscardBegin"
        },
        charlotte: true,
        filter(event, player) {
          var _a, _b;
          const evt = event.getParent();
          return evt.name == "huogong" && ((_b = (_a = evt.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.huoe);
        },
        async cost(event, trigger, player) {
          if (player.countCards(trigger.position, (card) => {
            if (!lib.filter.cardDiscardable(card, player, trigger)) {
              return false;
            }
            return trigger.filterCard(card, player);
          })) {
            trigger.forced = true;
            const evt = trigger.getParent(2);
            evt.targets.splice(evt.num + 1);
          } else if (player.countCards("h")) {
            const evt = trigger.getParent();
            const next = evt.target.viewHandcards(player);
            event.next.remove(next);
            trigger.next.push(next);
          }
        }
      }
    }
  },
  sxrmtanduo: {
    audio: 2,
    trigger: { player: "phaseChange" },
    forced: true,
    filter(event, player) {
      if (!event.phaseList[event.num].startsWith("phaseDiscard")) {
        return false;
      }
      return player.needsToDiscard();
    },
    async content(event, trigger, player) {
      trigger.phaseList[trigger.num] = `phaseDraw|${event.name}`;
      await game.delayx();
    }
  },
  //寇封
  sxrmhuaibing: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.countPlayer((current) => current.countCards("h")) >= 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), 2, (card, player2, target) => {
        return target.countCards("h");
      }).set("ai", (target) => {
        const player2 = get.player();
        let eff = get.effect(target, { name: "shunshou_copy2" }, player2, player2), count = player2.countCards("h", { color: "red" }) - 2;
        if (ui.selected.targets.length) {
          const first = ui.selected.targets[0];
          if (first.hp != target.hp) {
            const current = first.hp > target.hp ? target : first;
            return eff + get.effect(current, { name: "wuzhong" }, current, player2) * count;
          }
        }
        return eff;
      }).forResult();
    },
    async content(event, trigger, player) {
      const gains = event.targets.filter((current2) => current2 != player && current2.countCards("h"));
      if (gains.length) {
        await player.gainMultiple(gains, "h");
      }
      await player.showHandcards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u6000\u5175\u3011`);
      const num = event.targets.reduce((sum, current2) => sum + current2.getHp(), 0) / 2, current = event.targets.find((current2) => current2.getHp() < num);
      if (!current) {
        return;
      }
      const red = player.countCards("h", { color: "red" });
      for (const key of ["Draw", "Use", "Discard"]) {
        current.addTempSkill(`${event.name}_${key}`, { player: `phase${key}After` });
        current.setStorage(`${event.name}_${key}`, red);
        current.markSkill(`${event.name}_${key}`);
      }
    },
    subSkill: {
      Draw: {
        charlotte: true,
        marktext: "\u6478",
        intro: {
          content: "\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570\u6539\u4E3A#"
        },
        onremove: true,
        trigger: {
          player: "phaseDrawBegin2"
        },
        filter(event, player) {
          const storage = player.getStorage("sxrmhuaibing_Draw", 0);
          return !event.numFixed && typeof storage == "number";
        },
        firstDo: true,
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          trigger.num = player.getStorage(event.name, 0);
          trigger.numFixed = true;
        }
      },
      Use: {
        charlotte: true,
        marktext: "\u6740",
        intro: {
          content: "\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u51FA\u3010\u6740\u3011\u6B21\u6570\u6539\u4E3A#"
        },
        onremove: true,
        trigger: {
          player: "phaseUseBegin"
        },
        filter(event, player) {
          const storage = player.getStorage("sxrmhuaibing_Use", 0);
          return typeof storage == "number";
        },
        firstDo: true,
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.when("phaseUseAfter").step(async () => {
          }).assign({
            mod: {
              cardUsable(card, player2, num) {
                const storage = player2.getStorage("sxrmhuaibing_Use", 0);
                if (typeof storage != "number" || card.name != "sha") {
                  return;
                }
                return storage;
              }
            }
          });
        }
      },
      Discard: {
        charlotte: true,
        marktext: "\u5F03",
        intro: {
          content: "\u4E0B\u4E2A\u5F03\u724C\u9636\u6BB5\u624B\u724C\u4E0A\u9650\u6539\u4E3A#"
        },
        onremove: true,
        trigger: {
          player: "phaseDiscardBegin"
        },
        filter(event, player) {
          const storage = player.getStorage("sxrmhuaibing_Discard", 0);
          return typeof storage == "number";
        },
        firstDo: true,
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.when("phaseDiscardAfter").step(async () => {
          }).assign({
            mod: {
              maxHandcardFinal(player2, num) {
                const storage = player2.getStorage("sxrmhuaibing_Discard", 0);
                if (typeof storage != "number") {
                  return;
                }
                return storage;
              }
            }
          });
        }
      }
    }
  },
  //陆逊
  sxrmchanyu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const target = event.target;
      if (target.getHp() > 0) {
        await target.draw(target.getHp());
      }
      [player, target].forEach((current) => {
        const num = Math.min(...current.getCards("h").map((card) => get.number(card, current)));
        current.addGaintag(
          current.getCards("h", (card) => get.number(card, current) <= num),
          "sxrmchanyu_tag"
        );
      });
      const next = player.chooseToCompare(target);
      next.set("filterCard", (card, player2) => {
        const bool = (cardx) => cardx.hasGaintag("sxrmchanyu_tag");
        return !(player2 == null ? void 0 : player2.countCards("h", bool)) || bool(card);
      });
      const result = await next.forResult();
      const func = async (current) => {
        current.removeGaintag("sxrmchanyu_tag");
        await current.showHandcards();
      };
      await game.doAsyncInOrder([player, target], func);
      if (result == null ? void 0 : result.winner) {
        const winner = result.winner, loser = [player, target].find((current) => current != winner);
        const dialog = [`###\u8C04\u8C00###<div class='text center'>\u4F60\u53EF\u4EE5\u4EA4\u6362\u4F60\u4E0E${get.translation(loser)}\u5176\u4E2D\u4E00\u79CD\u989C\u8272\u6216\u7C7B\u522B\u7684\u6240\u6709\u624B\u724C</div>`, `\u4F60\u7684\u624B\u724C`, winner.getCards("h"), `${get.translation(loser)}\u7684\u624B\u724C`, loser.getCards("h")];
        const list1 = Object.keys(lib.color).filter((color) => [winner, loser].some((current) => current.hasCards("h", (card) => get.color(card) == color)));
        const list2 = lib.inpile.map((name) => get.type2(name)).toUniqued().filter((type) => [winner, loser].some((current) => current.hasCards("h", (card) => get.type2(card) == type)));
        const result2 = await winner.chooseControl(list1.concat(list2), "cancel2").set("dialog", dialog).set("ai", () => get.event().resultx).set(
          "resultx",
          (() => {
            const getFilter = (card, key) => {
              if (list1.includes(key)) {
                return get.color(card) == key;
              }
              return get.type2(card) == key;
            };
            const getV = (key) => {
              if (key === "cancel2") {
                return 0;
              }
              const cards1 = winner.getCards("h", (card) => getFilter(card, key)), cards2 = loser.getCards("h", (card) => getFilter(card, key));
              let sum1 = cards1.reduce((sum, card) => {
                sum += get.value(card, winner);
                return sum;
              }, 0);
              let sum2 = cards2.reduce((sum, card) => {
                sum += get.value(card, loser);
                return sum;
              }, 0);
              if (get.attitude(winner, loser) > 0) {
                return Math.abs(sum1 - sum2);
              }
              return sum2 - sum1;
            };
            return list1.addArray([list2, "cancel2"]).maxBy(getV);
          })()
        ).forResult();
        if ((result2 == null ? void 0 : result2.control) != "cancel2") {
          const control = result2.control, getC = (current) => {
            return current.getCards("h", (card) => {
              if (list1.includes(control)) {
                return get.color(card) == control;
              }
              return get.type2(card) == control;
            });
          };
          await winner.swapHandcards(loser, getC(winner), getC(loser));
        }
      }
    },
    ai: {
      order: 9,
      result: {
        player: -1,
        target(player, target) {
          return target.getHp() - 1;
        }
      }
    }
  },
  sxrmcongfeng: {
    audio: 2,
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        const bool = player.getStorage(skill, false);
        return `\u8F6C\u6362\u6280\uFF0C\u4F60\u4F7F\u7528\u724C\u6216\u6210\u4E3A\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5${bool ? "\u5F03\u7F6E\u4F7F\u7528\u8005\u4E24\u5F20\u724C" : "\u4E0E\u4F7F\u7528\u8005\u5404\u6478\u4E00\u5F20\u724C"}`;
      }
    },
    trigger: {
      player: "useCard",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      var _a;
      if (!((_a = event.player) == null ? void 0 : _a.isIn())) {
        return false;
      }
      const bool = player.getStorage("sxrmcongfeng", false);
      return !bool || event.player.countDiscardableCards(player, "he");
    },
    logTarget: "player",
    check(event, player) {
      const bool = player.getStorage("sxrmcongfeng", false), getV = (current, name) => get.effect(current, { name }, player, player);
      if (bool) {
        return getV(event.player, "guohe_copy2") > 0;
      }
      return getV(event.player, "draw") + getV(player, "draw") > 0;
    },
    async content(event, trigger, player) {
      const bool = player.getStorage(event.name, false);
      player.changeZhuanhuanji(event.name);
      if (bool) {
        const num = Math.min(2, trigger.player.countDiscardableCards(player, "he"));
        if (num > 0) {
          await player.discardPlayerCard(trigger.player, "he", num, true);
        }
      } else {
        await game.asyncDraw([player, trigger.player]);
      }
    }
  },
  //吕蒙
  sxrmkongzhi: {
    audio: 2,
    trigger: {
      player: "useCardToPlayered",
      global: "useCard"
    },
    filter(event, player, name) {
      var _a, _b, _c;
      if (name == "useCard") {
        return player.isDamaged() && get.type(event.card) == "trick" && ((_a = event.targets) == null ? void 0 : _a.includes(player));
      }
      return ((_b = event.card) == null ? void 0 : _b.name) == "sha" && ((_c = event.targets) == null ? void 0 : _c.length) === 1 && event.target.countGainableCards(player, "he");
    },
    forced: true,
    async content(event, trigger, player) {
      if (event.triggername == "useCard") {
        trigger.excluded.add(player);
        await game.delayx();
      } else {
        await player.gainPlayerCard(trigger.target, "he", [1, 3], true);
      }
    },
    mod: {
      cardname(card, player) {
        if (player.isDamaged() && lib.card[card.name].type == "basic") {
          return "shan";
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (!target.isDamaged()) {
            return;
          }
          if (get.type(card) == "trick") {
            return "zeroplayertarget";
          }
          if (get.name(card) == "sha") {
            return 0.3;
          }
        }
      }
    }
  },
  sxrmbizha: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    async content(event, trigger, player) {
      await player.draw();
      const targets = game.filterPlayer((current) => player.canCompare(current));
      if (!targets.length) {
        return;
      }
      const result = targets.length > 1 ? await player.chooseTarget("\u9119\u8BC8\uFF1A\u4E0E\u4E00\u540D\u89D2\u8272\u62FC\u70B9", true, (card, player2, target) => player2.canCompare(target)).set("ai", (target) => {
        return -get.attitude(get.player(), target);
      }).forResult() : {
        bool: true,
        targets
      };
      if (result == null ? void 0 : result.bool) {
        const target = result.targets[0];
        const result2 = await player.chooseToCompare(target).forResult();
        if ((result2 == null ? void 0 : result2.winner) != target) {
          await target.loseHp(2);
          let num = 0;
          while (num < 2 && (target == null ? void 0 : target.isIn()) && target.countCards("h")) {
            const result3 = await player.chooseButton([`\u9119\u8BC8\uFF1A\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u70B9\u6570\u5C0F\u4E8E${result2.num2}\u7684\u724C\uFF1F\uFF08${num}/2\uFF09`, target.getCards("h")]).set("filterButton", (button) => {
              const { player: player2, maxNum } = get.event(), card = button.link;
              if (get.number(card) >= maxNum) {
                return false;
              }
              return player2.hasUseTarget(card);
            }).set("maxNum", result2.num2).set("ai", (button) => {
              const { player: player2 } = get.event();
              return player2.getUseValue(button.link);
            }).forResult();
            if (result3 == null ? void 0 : result3.bool) {
              await player.chooseUseTarget(result3.links[0], true);
            } else {
              break;
            }
            num++;
          }
        }
        if ((result2 == null ? void 0 : result2.winner) != player) {
          await player.loseMaxHp();
        }
      }
    }
  },
  //庞德
  sxrmnuozhan: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => get.damageEffect(target, get.player(), get.player())).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      while (target == null ? void 0 : target.isIn()) {
        await player.draw();
        const names = get.inpileVCardList((info) => {
          if (info[0] == "delay") {
            return false;
          }
          const card2 = new lib.element.VCard({ name: info[2], nature: info[3], isCard: true });
          return get.tag(card2, "damage");
        });
        if (!names.length) {
          return;
        }
        const result = await target.chooseButton(["\u58F0\u660E\u4E00\u79CD\u4F24\u5BB3\u7C7B\u724C", [names, "vcard"]], true).set("ai", (button) => {
          const { player: player2, kuangtu } = get.event(), card2 = new lib.element.VCard({ name: button.link[2], nature: button.link[3], isCard: true });
          let eff = Math.max(get.effect(player2, card2, kuangtu, kuangtu), get.effect(kuangtu, card2, player2, kuangtu));
          return eff;
        }).set("kuangtu", player).forResult();
        if (!(result == null ? void 0 : result.bool)) {
          return;
        }
        const card = new lib.element.VCard({ name: result.links[0][2], nature: result.links[0][3], isCard: true });
        const targets = [player, target].filter((current) => current.canUse(card, current == player ? target : player, false));
        if (!(targets == null ? void 0 : targets.length)) {
          return;
        }
        const result2 = targets.length > 1 ? await player.chooseTarget(
          `\u9009\u62E9${get.translation(card)}\u7684\u4F7F\u7528\u8005`,
          (card2, player2, target2) => {
            return get.event().canUse.includes(target2);
          },
          true
        ).set("canUse", targets).set("targetx", target).set("willUse", card).set("ai", (target2) => {
          const { player: player2, targetx: targetx2, willUse } = get.event();
          if (target2 == player2) {
            return get.effect(targetx2, willUse, target2, player2);
          }
          return get.effect(player2, willUse, target2, player2);
        }).forResult() : {
          bool: true,
          targets
        };
        if (!(result2 == null ? void 0 : result2.bool)) {
          return;
        }
        const user = result2.targets[0], targetx = [player, target].remove(user)[0];
        const next = user.useCard(card, targetx);
        (_a = next.baseDamage) != null ? _a : next.baseDamage = 1;
        next.baseDamage++;
        await next;
        if (((_b = next.targets) == null ? void 0 : _b.length) && next.targets.some((current) => {
          return current.hasHistory("damage", (evt) => evt.card == next.card);
        })) {
          break;
        }
        await user.loseHp();
        if (!(player == null ? void 0 : player.isIn()) || !(target == null ? void 0 : target.isIn())) {
          return;
        }
        const { bool } = await player.chooseBool(`\u662F\u5426\u7EE7\u7EED\u5BF9${get.translation(target)}\u6426\u6218\uFF1F`).set("choice", player.hp > 1).forResult();
        if (!bool) {
          break;
        }
      }
    }
  },
  //颜良文丑
  sxrmhaibian: {
    audio: 2,
    trigger: {
      global: "phaseBegin"
    },
    filter(event, player) {
      const historys = player.actionHistory;
      if (historys.length <= 1) {
        return false;
      }
      const { useCard, lose } = historys[historys.length - 2];
      return useCard.some(
        (evt) => lose.some((evtx) => {
          const evtxx = evtx.relatedEvent || evtx.getParent();
          return evtx.hs.length > 0 && evtxx == evt;
        })
      );
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      const historys = _status.globalHistory;
      if (historys.length <= 1) {
        return;
      }
      const { useCard } = historys[historys.length - 2];
      let black, red;
      for (let i = useCard.length - 1; i >= 0; i--) {
        const evt = useCard[i], color = get.color(evt.card);
        if (color === "black" && !black) {
          black = evt.player;
        }
        if (color === "red" && !red) {
          red = evt.player;
        }
        if (black && red) {
          break;
        }
      }
      for (const current of [black, red]) {
        if (current == null ? void 0 : current.isIn()) {
          const card = new lib.element.VCard({ name: "juedou", isCard: true });
          if (current.hasUseTarget(card)) {
            await current.chooseUseTarget(card, "\u662F\u5426\u4F7F\u7528\u3010\u51B3\u6597\u3011\uFF1F");
          }
        }
      }
    }
  },
  sxrmqiewang: {
    audio: 2,
    trigger: {
      global: "damageEnd"
    },
    filter(event, player) {
      var _a;
      return ((_a = event.player) == null ? void 0 : _a.isIn()) && get.distance(player, event.player) <= 1;
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
      player.when({
        global: ["phaseAfter", "phaseBeforeStart"]
      }).step(async () => {
      }).assign({
        mod: {
          cardname(card, player2) {
            if (get.position(card) == "h") {
              return "wuxie";
            }
          }
        }
      });
    }
  },
  //疑包
  //曹操
  sxrmkuxin: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return game.hasPlayer((current) => {
        return current !== player && current.countCards("h") > 0;
      });
    },
    check(event, player) {
      if (player.isTurnedOver()) {
        return true;
      }
      if (game.countPlayer((current) => {
        if (current === player) {
          return 0;
        }
        if (get.attitude(player, current) > 0) {
          return current.countCards("h") >= 4;
        }
        return current.countCards("h");
      }) < 4 / (1 + player.getHp())) {
        return false;
      }
      return true;
    },
    logTarget(event, player) {
      return game.filterPlayer((current) => current !== player).sortBySeat(_status.currentPhase);
    },
    async content(event, trigger, player) {
      var _a, _b, _c, _d;
      const { targets } = event, list = [];
      for (const target of targets) {
        if (!target.countCards("h")) {
          continue;
        }
        const result2 = await target.chooseCard("\u67AF\u5FC3\uFF1A\u5C55\u793A\u4EFB\u610F\u5F20\u624B\u724C", "h", [1, Infinity], true, "allowChooseAll").set("targetx", player).set("ai", (card) => {
          const { player: player2, targetx } = get.event();
          let att = get.attitude(player2, targetx);
          let val = get.value(card);
          if (get.suit(card, false) === "heart") {
            return att * 10086 - val;
          }
          if (att < 0) {
            val = -val;
          } else if (att > 0) {
            val = get.value(card, targetx) - val;
          }
          return val;
        }).forResult();
        if (!((_a = result2 == null ? void 0 : result2.cards) == null ? void 0 : _a.length)) {
          continue;
        }
        list.push([result2.cards, target]);
        await target.showCards(result2.cards);
        await game.delay();
      }
      let result, gains = [];
      if (list.length) {
        result = await player.chooseButtonTarget({
          createDialog: [
            "\u67AF\u5FC3\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879\u6267\u884C",
            [
              list.flatMap(([cards2, target]) => {
                return cards2.map((card) => [card, target]);
              }),
              (item, type, position, noclick, node) => {
                node = ui.create.buttonPresets.card(item[0], type, position, noclick);
                game.createButtonCardsetion(item[1].getName(true), node);
                return node;
              }
            ],
            [
              ["\u83B7\u5F97\u6240\u6709\u89D2\u8272\u7684\u5C55\u793A\u724C", "\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u7684\u672A\u5C55\u793A\u724C"].map((item, i) => {
                return [i, item];
              }),
              "tdnodes"
            ],
            [
              (dialog) => {
                dialog.css({ top: get.is.phoneLayout() ? "20%" : "40%" });
                dialog.buttons.forEach((button) => {
                  if (typeof button.link == "number") {
                    button.style.setProperty("width", "200px", "important");
                    button.style.setProperty("text-align", "left", "important");
                  } else {
                    button.style.setProperty("opacity", "1", "important");
                  }
                });
                dialog.buttons = dialog.buttons.filter((button) => typeof button.link == "number");
              },
              "handle"
            ]
          ],
          forced: true,
          filterTarget: lib.filter.notMe,
          selectTarget() {
            if (ui.selected.buttons.length) {
              const { link: link2 } = ui.selected.buttons[0];
              if (link2 == 1) {
                return 1;
              }
              return 0;
            }
            return 0;
          },
          filterOk() {
            if (ui.selected.buttons.length) {
              const { link: link2 } = ui.selected.buttons[0];
              if (link2 == 1) {
                return ui.selected.targets.length == 1;
              }
              return link2 == 0;
            }
            return false;
          },
          list,
          ai1(button) {
            var _a2;
            const player2 = get.player();
            const cards2 = ((_a2 = get.event().list) == null ? void 0 : _a2.map((i) => i[0]).flat()) || [];
            const { num } = get.event().getTrigger();
            const { link: link2 } = button;
            if (typeof link2 !== "number") {
              return 0;
            }
            if (link2 == 1) {
              if (player2.isTurnedOver() && cards2.some((card) => get.suit(card, false) === "heart")) {
                return 2;
              }
              if (cards2.length <= num * 2 && game.hasPlayer((current) => current != player2 && current.countCards("h", (cardx) => !(cards2 == null ? void 0 : cards2.includes(cardx))) > cards2.length && get.attitude(player2, current) < 0)) {
                return 2;
              }
            }
            if (link2 == 0 && cards2.some((card) => get.suit(card, false) === "heart")) {
              return 1;
            }
            return 1;
          },
          ai2(target) {
            var _a2;
            if (ui.selected.buttons[0].link == 0) {
              return 1;
            }
            const player2 = get.player();
            const cards2 = ((_a2 = get.event().list) == null ? void 0 : _a2.map((i) => i[0]).flat()) || [];
            return -get.attitude(player2, target) * target.countCards("h", (cardx) => !(cards2 == null ? void 0 : cards2.includes(cardx)));
          }
        }).forResult();
        if (!((_b = result == null ? void 0 : result.links) == null ? void 0 : _b.length)) {
          return;
        }
        const [link] = result.links;
        if (link == 0) {
          game.log(player, "\u9009\u62E9\u4E86", "#g\u3010\u67AF\u5FC3\u3011", "\u7684", "#y\u9009\u9879\u4E00");
          gains = list.flatMap(([cards2, target]) => {
            return cards2.filter((card) => lib.filter.canBeGained(card, target, player));
          });
        } else if (link == 1 && ((_c = result == null ? void 0 : result.targets) == null ? void 0 : _c.length)) {
          game.log(player, "\u9009\u62E9\u4E86", "#g\u3010\u67AF\u5FC3\u3011", "\u7684", "#y\u9009\u9879\u4E8C");
          const [target] = result.targets;
          player.line(target);
          gains = target.getCards("h", (card) => !list.flatMap((i) => i[0]).includes(card) && lib.filter.canBeGained(card, target, player));
        }
      } else if (game.hasPlayer((target) => target != player)) {
        const targets2 = game.filterPlayer((target) => target != player);
        result = targets2.length == 1 ? { bool: true, targets: targets2 } : await player.chooseTarget("\u67AF\u5FC3\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u5176\u672A\u5C55\u793A\u7684\u624B\u724C", true, lib.filter.notMe).set("ai", (target) => {
          const player2 = get.player();
          return -get.attitude(player2, target) * target.countCards("h");
        }).forResult();
        if ((_d = result == null ? void 0 : result.targets) == null ? void 0 : _d.length) {
          game.log(player, "\u9009\u62E9\u4E86", "#g\u3010\u67AF\u5FC3\u3011", "\u7684", "#y\u9009\u9879\u4E8C");
          const [target] = result.targets;
          player.line(target);
          gains = target.getCards("h", (card) => lib.filter.canBeGained(card, target, player));
        }
      }
      if (gains.length) {
        await player.gain(gains, "gain2");
        await player.showCards(gains);
      }
      if (!gains.some((card) => get.suit(card, false) === "heart")) {
        if (gains.length) {
          await player.discard(gains);
        }
        await player.turnOver();
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      threaten(player, target) {
        if (target.getHp() == 1) {
          return 2.5;
        }
        return 0.5;
      },
      effect: {
        target(card, player, target) {
          if (!target._dekuxin_eff && get.tag(card, "damage") && target.getHp() > (player.hasSkillTag("damageBonus", true, {
            card,
            target
          }) ? 2 : 1)) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            target._dekuxin_eff = true;
            let gain = game.countPlayer((current) => {
              if (target == current) {
                return 0;
              }
              if (get.attitude(target, current) > 0) {
                return 0;
              }
              if (current.hasCard((cardx) => lib.filter.canBeGained(cardx, target, current, "sxrmkuxin"), "h")) {
                return 0.9;
              }
              return 0;
            });
            if (target.isTurnedOver()) {
              gain += 2.3;
            } else {
              gain -= 2.3;
            }
            delete target._dekuxin_eff;
            return [1, Math.max(0, gain)];
          }
        }
      }
    }
  },
  sxrmsigu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => player !== current);
    },
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await target.judge((card) => {
        if ([4, 5, 6, 8].includes(get.number(card))) {
          return 2;
        }
        if ([9, 12].includes(get.number(card))) {
          return 1;
        }
        return -1;
      }).forResult();
      if (!(result == null ? void 0 : result.number)) {
        return;
      }
      const name = get.info(event.name).pasts[result.number - 1], skill = get.info(event.name).derivation[result.number - 1];
      const mark = `sxrmsigu_${player.playerid}`;
      if (name && skill) {
        game.broadcastAll((player2, name2) => player2.tempname.add(name2), target, "sxrm_caocao");
        await target.addAdditionalSkills(mark, [skill], true);
        target.addTip(mark, `\u4F3C\u6545 ${get.translation(skill)}`);
        target.setAvatar(target.name, name);
      } else {
        player.chat("\u5B69\u5B50\u4F60\u662F\u8C01\uFF1F");
      }
      await target.damage();
      await target.damage();
      if (name && skill) {
        if (Array.isArray(target.tempname)) {
          game.broadcastAll((player2, name2) => player2.tempname.remove(name2), target, "sxrm_caocao");
        }
        target.removeAdditionalSkills(mark);
        target.removeTip(mark);
        target.setAvatar(target.name, target.name);
      }
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }) - 0.1;
      },
      result: {
        target(player, target) {
          let eff = get.damageEffect(target, player, player);
          const att = get.attitude(player, target);
          if (eff <= 0) {
            const numbers = [4, 5, 6, 8, 9, 12];
            if (att > 0 && player.hasSkillTag("rejudge") && target.hp + target.hujia >= 5 && eff >= -2 && player.hasCards("he", (card) => numbers.includes(get.number(card)))) {
              return 0.1;
            }
            if (eff == 0 && att < 0) {
              return -0.1;
            }
            return 0;
          }
          return -eff * get.threaten(target) / Math.sqrt(target.hp + target.hujia + 1) / Math.sqrt(target.countCards("h") + 1);
        }
      },
      tag: {
        damage: 1
      }
    },
    pasts: ["chengong", "re_xiahoudun", "re_simayi", "re_guojia", "ol_xunyu", "sb_caopi", "jushou", "re_caochong", "re_xunyou", "yangxiu", "chengyu", "xizhicai", "shen_guanyu"],
    derivation: ["zhichi", "reganglie", "refankui", "new_reyiji", "oljieming", "fangzhu", "shibei", "rechengxiang", "zhiyu", "jilei", "benyu", "chouce", "new_wuhun"]
  },
  //刘备
  sxrmchengbian: {
    audio: 2,
    trigger: {
      player: ["phaseZhunbeiBegin", "phaseJieshuBegin"]
    },
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return player2.canCompare(target);
      }).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "juedou" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const next = player.chooseToCompare(target).set("isDelay", true);
      await next;
      await game.delay();
      const card = new lib.element.VCard({ name: "juedou", isCard: true });
      if (player.canUse(card, target)) {
        const next2 = player.useCard(card, target);
        player.when({
          player: "useCardAfter"
        }).filter((evt) => evt === next2).step(async (event2, trigger2, player2) => {
          player2.removeSkill("sxrmchengbian_sha");
          target.removeSkill("sxrmchengbian_sha");
          const result = await game.createEvent("chooseToCompare", false).set("player", player2).set("parentEvent", next).setContent("chooseToCompareEffect").forResult();
          if (result == null ? void 0 : result.winner) {
            await result.winner.drawTo(result.winner.maxHp);
          }
        });
        player.addTempSkill("sxrmchengbian_sha");
        target.addTempSkill("sxrmchengbian_sha");
        await next2;
        player.removeSkill("sxrmchengbian_sha");
        target.removeSkill("sxrmchengbian_sha");
      }
    },
    subSkill: {
      sha: {
        audio: "sxrmchengbian",
        enable: "chooseToRespond",
        filterCard: true,
        selectCard() {
          const player = get.player(), num = Math.ceil(player.countCards("h") / 2);
          return [num, Infinity];
        },
        position: "h",
        viewAs: { name: "sha" },
        viewAsFilter(player) {
          if (!player.countCards("h")) {
            return false;
          }
        },
        prompt: "\u5C06\u81F3\u5C11\u534A\u6570\u624B\u724C\u5F53\u6740\u6253\u51FA",
        allowChooseAll: true,
        check(card) {
          const player = get.player(), num = Math.ceil(player.countCards("h") / 2), val = get.value(card);
          if (ui.selected.cards.length >= num) {
            return 0;
          }
          return 1 / Math.max(0.1, val);
        },
        ai: {
          skillTagFilter(player) {
            if (!player.countCards("h")) {
              return false;
            }
          },
          respondSha: true
        }
      }
    }
  },
  //蒋干
  sxrmzongheng: {
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.countPlayer((current) => current.countCards("h") && current != player) > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), 2, (card, player2, target) => {
        return target.countCards("h") && target != player2;
      }).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "guohe_copy2" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      const result = await player.chooseButton(["\u7EB5\u6A2A\uFF1A\u5C55\u793A\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20", `###${get.translation(targets[0])}\u7684\u624B\u724C###`, targets[0].getCards("h"), `###${get.translation(targets[1])}\u7684\u624B\u724C###`, targets[1].getCards("h")], true).set("targets", targets).set("ai", (button) => {
        const { player: player2, targets: targets2 } = get.event(), owner2 = get.owner(button.link), other2 = targets2.find((i) => i != owner2);
        let eff1 = get.value(button.link), eff2 = other2 ? get.effect(other2, { name: "guohe_copy2" }, player2, player2) : 0;
        if (other2) {
          eff2 *= Math.min(
            3,
            other2.countCards("h", (card2) => {
              return ["suit", "type2", "number"].some((key) => {
                return get[key](card2, other2) == get[key](button.link, owner2);
              });
            })
          );
        }
        return eff1 + eff2;
      }).forResult();
      const card = result.links[0], owner = get.owner(card), other = targets.find((i) => i != owner), suit = get.suit(card, owner), num = get.number(card, owner), type = get.type2(card, owner);
      await owner.give(card, player);
      if (other) {
        if (!other.countCards("h", (cardx) => {
          return get.suit(cardx) == suit || get.number(cardx) == num || get.type2(cardx) == type;
        })) {
          return;
        }
        const result2 = await player.chooseToMove_new("\u7EB5\u6A2A\uFF1A\u5F03\u7F6E\u7B26\u5408\u8981\u6C42\u7684\u724C\u5404\u4E00\u5F20", true).set("list", [
          [get.translation(other) + "\u7684\u624B\u724C", other.getCards("h")],
          [[`\u82B1\u8272\u4E3A${get.translation(suit)}`], [`\u70B9\u6570\u4E3A${get.translation(num)}`], [`\u7C7B\u578B\u4E3A${get.translation(type)}`]]
        ]).set("filterOk", (moved) => {
          let list = [null, "suit", "number", "type2"];
          for (let i = 1; i < 4; i++) {
            let key = list[i];
            if (moved[i].some((card2) => get[key](card2) != get.event()[key]) || moved[i].length > 1) {
              return false;
            }
          }
          return moved[1].length + moved[2].length + moved[3].length;
        }).set("filterMove", (from, to, moved) => {
          let list = [null, "suit", "number", "type2"];
          if (typeof to == "number") {
            if (to != 0) {
              return moved[to].length < 1 && get[list[to]](from.link) == get.event()[list[to]];
            }
            return true;
          }
          let num1 = [0, 1, 2, 3].find((i) => moved[i].includes(from.link)), num2 = [0, 1, 2, 3].find((i) => moved[i].includes(to.link));
          if (num1 != 0 && get[list[num1]](to.link) != get.event()[list[num1]]) {
            return false;
          }
          if (num2 != 0 && get[list[num2]](from.link) != get.event()[list[num2]]) {
            return false;
          }
          return true;
        }).set("processAI", (list) => {
          let cards2 = [], cardx = list[0][1].slice().sort((a, b) => get.value(b) - get.value(a)), discards = [[], [], []], keys = ["suit", "number", "type2"];
          for (let i = 0; i < keys.length; i++) {
            let key = keys[i];
            let card2 = cardx.find((j) => !cards2.includes(j) && get[key](j) == get.event()[key]);
            if (card2) {
              cards2.add(card2);
              discards[i].add(card2);
            }
          }
          return [cardx.removeArray(cards2), ...discards];
        }).set("suit", suit).set("number", num).set("type2", type).forResult();
        if (result2.bool) {
          const cards2 = result2.moved.slice(1).flat();
          await other.modedDiscard(cards2, player);
        }
      }
    }
  },
  sxrmduibian: {
    trigger: {
      player: "damageBegin4"
    },
    filter(event, player) {
      if (!event.source || event.source == player) {
        return false;
      }
      if (!player.canCompare(event.source)) {
        return false;
      }
      return game.getGlobalHistory(
        "everything",
        (evt) => {
          return evt.name == "damage" && evt.player == player;
        },
        event
      ).indexOf(event) == 0;
    },
    logTarget: "source",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const next = player.chooseToCompare(target).set("isDelay", true);
      await next;
      trigger.cancel();
      let bool = get.damageEffect(player, target, target) + get.effect(target, { name: "guohe_copy2" }, player, target) > 0;
      bool = Math.random() > 0.4 ? bool : false;
      const result = await target.chooseBool(`\u5BF9\u8FA9\uFF1A\u662F\u5426\u4EE4${get.translation(player)}\u5F03\u7F6E\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u63ED\u793A\u62FC\u70B9\u7ED3\u679C\uFF1F`).set("choice", bool).forResult();
      if (result.bool) {
        await player.discardPlayerCard(target, "he", true);
        const result2 = await game.createEvent("chooseToCompare", false).set("player", player).set("parentEvent", next).setContent("chooseToCompareEffect").forResult();
        if ((result2 == null ? void 0 : result2.winner) == target) {
          await player.loseHp();
        }
      } else {
        await game.delayx();
      }
    }
  },
  //华佗
  sxrmmiehai: {
    audio: 2,
    enable: "chooseToUse",
    filterCard: true,
    selectCard: 2,
    position: "hes",
    viewAs: {
      name: "sha",
      nature: "stab",
      storage: {
        miehai: true
      }
    },
    complexCard: true,
    filter(event, player) {
      return player.countCards("hes") >= 2;
    },
    prompt: "\u5C06\u4E24\u5F20\u724C\u5F53\u523A\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA",
    async precontent(event, trigger, player) {
      player.when("useCardAfter").filter((evt) => evt.getParent() == event.getParent()).step(async (event2, trigger2, player2) => {
        const targets = game.filterPlayer((current) => {
          return current.getHistory("lose", (evt) => {
            const cards2 = evt.cards2;
            if (!evt.getParent((evt2) => evt2 == trigger2, true, true) || !cards2.some((card) => get.suit(card) == "spade")) {
              return false;
            }
            return evt.visible;
          }).length;
        });
        if (!(targets == null ? void 0 : targets.length)) {
          return;
        }
        for (let target of targets) {
          if (target.isDamaged()) {
            await target.draw(2);
            await target.recover();
          }
        }
      });
    },
    check(card) {
      let player = _status.event.player;
      let val = get.value(card);
      if (get.suit(card) == "spade" && player.isDamaged()) {
        val *= 0.6;
      }
      return Math.max(5, 8 - 0.7 * player.hp) - val;
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }) + 0.1;
      }
    },
    locked: false,
    mod: {
      targetInRange(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.miehai) {
          return true;
        }
      },
      cardUsable(card, player, num) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.miehai) {
          return Infinity;
        }
      }
    }
  },
  sxrmqingjun: {
    audio: 2,
    trigger: {
      global: "roundEnd"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        let eff = 5 * get.sgnAttitude(player2, target);
        let targets = game.filterPlayer((current) => {
          return current == player2 || current.inRange(target);
        });
        for (let targetx of targets) {
          eff += get.effect(targetx, { name: "wuzhong" }, targetx, player2);
          eff += get.effect(target, { name: "sha" }, targetx, player2);
        }
        return eff;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], targets = game.filterPlayer((current) => {
        return current == player || current.inRange(target);
      });
      for (let targetx of targets) {
        await targetx.draw(2);
        let skillName = `${event.name}_${player.playerid}`;
        targetx.addAdditionalSkill(skillName, ["sxrmshefu_effect"], true);
        targetx.when({
          global: "phaseEnd"
        }).filter((evt) => evt.skill == event.name).step(async (event2, trigger2, player2) => {
          player2.removeAdditionalSkill(skillName);
          let cards2 = player2.getExpansions("sxrmshefu_effect");
          if (cards2.length) {
            await player2.loseToDiscardpile(cards2);
          }
        });
        if (targetx.countCards("he")) {
          const result = await targetx.chooseCard(get.prompt2("sxrmshefu"), "he", true).set("ai", (card) => {
            let val = get.value(card);
            if (get.type(card) == "basic") {
              val *= 0.5;
            }
            if (get.color(card) == "black") {
              val *= 0.8;
            }
            return 6 - val;
          }).forResult();
          if (result.bool) {
            await targetx.useSkill("sxrmshefu", result.cards);
          }
        }
      }
      target.when(
        {
          player: "phaseEnd"
        },
        false
      ).assign({
        lastDo: true
      }).filter((evt) => evt.skill == event.name).step(async (event2, trigger2, player2) => {
        for (let targetx of targets) {
          if (!targetx.getHistory("damage").length) {
            const card = new lib.element.VCard({ name: "sha", isCard: true });
            if (targetx.canUse(card, player2, false)) {
              await targetx.useCard(card, player2, false);
            }
          }
        }
      }).finish();
      target.insertPhase(event.name);
    },
    derivation: "sxrmshefu"
  },
  sxrmshefu: {
    audio: "shefu",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.countCards("he");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), "he").set("ai", (card) => {
        let val = get.value(card);
        if (get.type(card) == "basic") {
          val *= 0.5;
        }
        if (get.color(card) == "black") {
          val *= 0.8;
        }
        return 6 - val;
      }).forResult();
    },
    // 防止【请君】中useSkill('sxrmshefu')出现player.discard(event.cards)的结算，lose: false也可以
    discard: false,
    async content(event, trigger, player) {
      const next = player.addToExpansion(event.cards, player, "giveAuto");
      next.gaintag.add("sxrmshefu_effect");
      await next;
    },
    onremove(player) {
      let cards2 = player.getExpansions("sxrmshefu_effect");
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    group: "sxrmshefu_effect",
    subSkill: {
      effect: {
        trigger: { global: "useCard" },
        filter(event, player) {
          if (_status.currentPhase == player || event.player == player || event.all_excluded) {
            return false;
          }
          return player.getExpansions("sxrmshefu_effect").some((card) => {
            return get.color(card) == get.color(event.card) && get.type2(card) == get.type2(event.card);
          }) && event.player.getHistory("lose", function(evt) {
            return (evt.relatedEvent || evt.getParent()) == event && evt.hs && evt.hs.length == event.cards.length;
          }).length;
        },
        async cost(event, trigger, player) {
          var _a;
          let effect = 0;
          if (trigger.card.name == "wuxie" || trigger.card.name == "shan") {
            if (get.attitude(player, trigger.player) < -1) {
              effect = -1;
            }
          } else if ((_a = trigger.targets) == null ? void 0 : _a.length) {
            for (let i = 0; i < trigger.targets.length; i++) {
              effect += get.effect(trigger.targets[i], trigger.card, trigger.player, player);
            }
          }
          let str = "\u8BBE\u4F0F\uFF1A\u662F\u5426\u4EE4" + get.translation(trigger.player);
          if (trigger.targets && trigger.targets.length) {
            str += "\u5BF9" + get.translation(trigger.targets);
          }
          str += "\u4F7F\u7528\u7684" + get.translation(trigger.card) + "\u5931\u6548\uFF1F";
          const result = await player.chooseButton([str, player.getExpansions("sxrmshefu_effect")]).set("filterButton", (button) => {
            const { used } = get.event();
            return get.color(button.link) == get.color(used) && get.type2(button.link) == get.type2(used);
          }).set("ai", (button) => {
            const { choice } = get.event();
            if (choice) {
              return Math.random();
            }
            return 0;
          }).set("used", trigger.card).set("choice", effect < 0).forResult();
          event.result = {
            bool: result.bool,
            targets: [trigger.player],
            cards: result.bool ? result.links : []
          };
        },
        async content(event, trigger, player) {
          await player.loseToDiscardpile(event.cards);
          trigger.targets.length = 0;
          trigger.all_excluded = true;
        },
        ai: {
          threaten: 1.8,
          expose: 0.3
        },
        intro: {
          mark(dialog, storage, player) {
            var cards2 = player.getExpansions("sxrmshefu_effect");
            if (player.isUnderControl(true)) {
              dialog.addAuto(cards2);
            } else {
              return "\u5171\u6709" + get.cnNumber(cards2.length) + "\u5F20\u724C";
            }
          },
          markcount: "expansion"
        }
      }
    }
  },
  //伏寿
  sxrmmitu: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current.isDamaged());
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, 3], (card, player2, target) => {
        return target.isDamaged();
      }).set("ai", (target) => {
        return get.attitude(get.player(), target);
      }).forResult();
    },
    async content(event, trigger, player) {
      event.targets.sortBySeat();
      for (const target of event.targets) {
        const next = target.draw();
        next.gaintag.add("sxrmmitu");
        const result = (await next.forResult()).cards;
        if (result == null ? void 0 : result.length) {
          await target.showCards(result, "\u5BC6\u56FE");
          event[target.playerid] = result[0];
        }
        target.addTempSkill("sxrmmitu_ai", "phaseChange");
      }
      for (const target of event.targets) {
        if (!game.hasPlayer((current) => target.canCompare(current))) {
          continue;
        }
        const result = await player.chooseTarget(
          `\u4E3A${get.translation(target)}\u6307\u5B9A\u62FC\u70B9\u76EE\u6807`,
          (card, player2, target2) => {
            return get.event().comparer.canCompare(target2);
          },
          true
        ).set("comparer", target).set("ai", (target2) => {
          const { player: player2, comparer } = get.event();
          return get.effect(target2, { name: "sha" }, comparer, player2);
        }).forResult();
        if (result.bool) {
          const targetx = result.targets[0], card = target.getCards("h").find((card2) => card2.hasGaintag("sxrmmitu"));
          let bool = get.attitude(target, player) >= 0 ? get.effect(targetx, { name: "sha" }, target, target) > 0 : false;
          if (card && get.number(card) < 7 && get.attitude(target, player) > 0) {
            bool = false;
          }
          const result2 = await target.chooseBool(`\u662F\u5426\u4E0E${get.translation(targetx)}\u8FDB\u884C\u62FC\u70B9\uFF1F`, "\u8D62\u7684\u89D2\u8272\u89C6\u4E3A\u5BF9\u6CA1\u8D62\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011").set("choice", bool).forResult();
          if (result2.bool) {
            const result3 = await target.chooseToCompare(targetx).forResult();
            if (result3.winner) {
              const loser = [target, targetx].find((i) => i != result3.winner), sha = new lib.element.VCard({ name: "sha", isCard: true });
              if (loser && result3.winner.canUse(sha, loser, false)) {
                await result3.winner.useCard(sha, loser, false);
              }
            }
          }
        }
      }
    },
    group: "sxrmmitu_benghuai",
    subSkill: {
      ai: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("sxrmmitu");
        },
        mod: {
          aiValue: (player, card, num) => {
            let evt = _status.event.getParent("sxrmmitu", true);
            if (!evt || !evt.player || get.attitude(player, evt.player) <= 0) {
              return;
            }
            if (num > 0 && get.itemtype(card) === "card" && card.hasGaintag("sxrmmitu")) {
              return -114514;
            }
          }
        }
      },
      benghuai: {
        trigger: {
          global: "compare"
        },
        getIndex(event, player) {
          const evt = event.getParent("sxrmmitu", true);
          if (!evt) {
            return [];
          }
          return [event.player, event.target].filter((current) => {
            if (!evt.targets.includes(current)) {
              return false;
            }
            const card = event[event.player == current ? "card1" : "card2"], showed = evt[current.playerid];
            return showed && get.itemtype(showed) == "card" && showed != card;
          });
        },
        logTarget(event, player, name, index) {
          return index;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          await player.loseMaxHp();
        }
      }
    }
  },
  sxrmqianliu: {
    audio: 2,
    trigger: {
      global: "useCardToTargeted"
    },
    filter(event, player) {
      var _a;
      return get.distance(player, event.target) <= 1 && ((_a = event.card) == null ? void 0 : _a.name) == "sha";
    },
    frequent: true,
    logTarget: "target",
    async content(event, trigger, player) {
      const cards2 = get.bottomCards(4);
      await game.cardsGotoOrdering(cards2);
      if (cards2.map((i) => get.suit(i)).toUniqued().length > 3) {
        const result2 = await player.chooseBool(`\u662F\u5426\u5C55\u793A\u5E76\u83B7\u5F97${get.translation(cards2)}\uFF1F`).set("frequentSkill", event.name).forResult();
        if (result2.bool) {
          await player.showCards(cards2);
          await player.gain(cards2, "gain2");
          return;
        }
      }
      const result = await player.chooseToMove().set("list", [["\u724C\u5806\u9876"], ["\u724C\u5806\u5E95", cards2]]).set("prompt", "\u70B9\u51FB\u6216\u62D6\u52A8\u5C06\u724C\u79FB\u52A8\u5230\u724C\u5806\u9876\u6216\u724C\u5806\u5E95").set("processAI", (list) => {
        var _a;
        let cards3 = list[1][1], player2 = _status.event.player, target = _status.currentPhase || player2, name = (_a = _status.event.getTrigger()) == null ? void 0 : _a.name, countWuxie = (current) => {
          let num = current.getKnownCards(player2, (card) => {
            return get.name(card, current) === "wuxie";
          });
          if (num && current !== player2) {
            return num;
          }
          let skills2 = current.getSkills("invisible").concat(lib.skill.global);
          game.expandSkills(skills2);
          for (let i = 0; i < skills2.length; i++) {
            let ifo = get.info(skills2[i]);
            if (!ifo) {
              continue;
            }
            if (ifo.viewAs && typeof ifo.viewAs != "function" && ifo.viewAs.name == "wuxie") {
              if (!ifo.viewAsFilter || ifo.viewAsFilter(current)) {
                num++;
                break;
              }
            } else {
              let hiddenCard = ifo.hiddenCard;
              if (typeof hiddenCard == "function" && hiddenCard(current, "wuxie")) {
                num++;
                break;
              }
            }
          }
          return num;
        }, top2 = [];
        switch (name) {
          case "phaseJieshu": {
            target = target.next;
            cards3.sort((a, b) => {
              return get.value(b, target) - get.value(a, target);
            });
            while (cards3.length) {
              if (get.value(cards3[0], target) > 6) {
                top2.push(cards3.shift());
              } else {
                break;
              }
            }
            return [top2, cards3];
          }
          case "phaseZhunbei": {
            let att = get.sgn(get.attitude(player2, target)), judges = target.getCards("j"), needs = 0, wuxie = countWuxie(target);
            for (let i = Math.min(cards3.length, judges.length) - 1; i >= 0; i--) {
              let j = judges[i];
              j.viewAs ? { name: j.viewAs, cards: j.cards || [j] } : j;
              if (wuxie > 0 && get.effect(target, j, target, target) < 0) {
                wuxie--;
                continue;
              }
              let judge = get.judge(j);
              cards3.sort((a, b) => {
                return (judge(b) - judge(a)) * att;
              });
              if (judge(cards3[0]) * att < 0) {
                needs++;
                continue;
              } else {
                top2.unshift(cards3.shift());
              }
            }
            if (needs > 0 && needs >= judges.length) {
              return [top2, cards3];
            }
            cards3.sort((a, b) => {
              return (get.value(b, target) - get.value(a, target)) * att;
            });
            while (needs--) {
              top2.unshift(cards3.shift());
            }
            while (cards3.length) {
              if (get.value(cards3[0], target) > 6 == att > 0) {
                top2.push(cards3.shift());
              } else {
                break;
              }
            }
            return [top2, cards3];
          }
          default:
            cards3.sort((a, b) => {
              return get.value(b, target) - get.value(a, target);
            });
            while (cards3.length) {
              if (get.value(cards3[0], target) > 6) {
                top2.push(cards3.shift());
              } else {
                break;
              }
            }
            return [top2, cards3];
        }
      }).forResult();
      let top = result.moved[0], bottom = result.moved[1];
      top.reverse();
      await game.cardsGotoPile(top.concat(bottom), ["top_cards", top], (event2, card) => {
        if (event2.top_cards.includes(card)) {
          return ui.cardPile.firstChild;
        }
        return null;
      });
      game.addCardKnower(top, player);
      game.addCardKnower(bottom, player);
      player.popup(get.cnNumber(top.length) + "\u4E0A" + get.cnNumber(bottom.length) + "\u4E0B");
      game.log(player, "\u5C06" + get.cnNumber(top.length) + "\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876");
      game.updateRoundNumber();
      await game.delayx();
    }
  },
  //荀彧
  sxrmhuice: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => player.canCompare(current));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    async content(event, trigger, player) {
      const result1 = await player.chooseToCompare(event.target).forResult();
      if (game.hasPlayer((current) => current != event.target && player.canCompare(current))) {
        const result = await player.chooseTarget("\u8FF4\u7B56\uFF1A\u4E0E\u53E6\u4E00\u540D\u89D2\u8272\u8FDB\u884C\u62FC\u70B9", true, (card, player2, target) => {
          return get.event().first != target && player2.canCompare(target);
        }).set("first", event.target).set("ai", (target) => {
          return get.damageEffect(target, get.player());
        }).forResult();
        if (!result.bool) {
          return;
        }
        const result2 = await player.chooseToCompare(result.targets[0]).forResult();
        if (result1 && result2) {
          if (result1.winner) {
            for (const target of [player, result.targets[0]]) {
              if (target != result2.winner) {
                result1.winner.line(target, "green");
                await target.damage(result1.winner);
              }
            }
          }
          if (result2.winner) {
            for (const target of [player, event.target]) {
              if (target != result1.winner) {
                result2.winner.line(target, "green");
                await target.damage(result2.winner);
              }
            }
          }
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target: -1,
        player(player, target) {
          const targets = game.filterPlayer((current) => {
            return player.canCompare(current) && get.damageEffect(current, current, player) > 0;
          });
          return targets.length > 1 ? 1 : -2;
        }
      }
    }
  },
  sxrmyihe: {
    trigger: {
      global: "damageBegin1"
    },
    filter(event, player) {
      if (player != _status.currentPhase || !event.source) {
        return false;
      }
      let bool1 = get.sgn(event.source.hp - event.source.countCards("h")), bool2 = get.sgn(event.player.hp - event.player.countCards("h"));
      return !player.getStorage("sxrmyihe_used").includes(bool1 == bool2);
    },
    forced: true,
    logTarget: "player",
    check(event, player) {
      let bool1 = get.sgn(event.source.hp - event.source.countCards("h")), bool2 = get.sgn(event.player.hp - event.player.countCards("h"));
      if (get.attitude(player, event.player) > 0) {
        return bool1 == bool2 && get.attitude(player, event.source) >= 0;
      }
      return bool1 != bool2;
    },
    prompt2(event, player) {
      let bool1 = get.sgn(event.source.hp - event.source.countCards("h")), bool2 = get.sgn(event.player.hp - event.player.countCards("h"));
      if (bool1 == bool2) {
        return `\u4EE4\u5176\u548C${get.translation(event.source)}\u4F9D\u6B21\u6478\u4E24\u5F20\u724C`;
      }
      return "\u4EE4\u6B64\u4F24\u5BB3+1";
    },
    async content(event, trigger, player) {
      let bool1 = get.sgn(trigger.source.hp - trigger.source.countCards("h")), bool2 = get.sgn(trigger.player.hp - trigger.player.countCards("h"));
      player.addTempSkill("sxrmyihe_used");
      player.markAuto("sxrmyihe_used", bool1 == bool2);
      if (bool1 == bool2) {
        await trigger.player.draw(2);
        await trigger.source.draw(2);
      } else {
        trigger.num++;
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  sxrmjizhi: {
    trigger: {
      player: "dying"
    },
    filter(event, player) {
      if (game.getGlobalHistory(
        "everything",
        (evt) => {
          return evt.name == "dying" && evt.player == player;
        },
        event
      ).indexOf(event) != 0) {
        return false;
      }
      return player.hp <= 0;
    },
    forced: true,
    async content(event, trigger, player) {
      await player.recover();
    },
    mod: {
      targetEnabled(card, player, target) {
        if (card.name == "tao" && target != player) {
          return false;
        }
      }
    }
  },
  //曹丕
  sxrmzhengsi: {
    enable: "phaseUse",
    filterTarget(card, player, target) {
      if (ui.selected.targets.length > 1 && !ui.selected.targets.includes(player)) {
        if (target != player) {
          return false;
        }
      }
      return target.countCards("h");
    },
    selectTarget: 3,
    complexSelect: true,
    targetprompt: ["\u9996\u5148\u5C55\u793A", "\u968F\u540E\u5C55\u793A"],
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const target = event.targets[0], targets = event.targets.slice(0).remove(target);
      const result = await target.chooseCard("\u4E89\u55E3\uFF1A\u5C55\u793A\u4E00\u5F20\u624B\u724C", true, "h").set("ai", (card) => {
        return 10 - Math.abs(7 - get.number(card));
      }).forResult();
      if (!result.bool) {
        return;
      }
      let cards2 = result.cards.slice(0, 1);
      await target.showCards(result.cards);
      const next = player.chooseCardOL(targets, "h", true, "\u4E89\u55E3\uFF1A\u5C55\u793A\u4E00\u5F20\u624B\u724C");
      next._args.remove("glow_result");
      const result2 = await next.forResult();
      if (!result2) {
        return;
      }
      await targets[0].showCards(result2[0].cards);
      await targets[1].showCards(result2[1].cards);
      await game.delayx();
      cards2.addArray(result2[0].cards).addArray(result2[1].cards);
      const targetx = [target, ...targets];
      game.log(cards2, targetx);
      let max = cards2.map((i) => get.number(i)).maxBy((i) => i), min = cards2.map((i) => get.number(i)).minBy((i) => i);
      for (let i = 0; i < cards2.length; i++) {
        if (get.number(cards2[i]) == max) {
          await targetx[i].chooseToDiscard(2, true, "h");
        }
      }
      for (let i = 0; i < cards2.length; i++) {
        if (get.number(cards2[i]) == min) {
          await targetx[i].loseHp();
        }
      }
    },
    ai: {
      order: 3,
      result: {
        target(player, target) {
          if (target == player) {
            return 0.1;
          }
          return -2;
        },
        player(player, target) {
          if (player.hp > 2 && player.countCards("h") > 2) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  sxrmchengming: {
    trigger: {
      player: "phaseUseEnd"
    },
    getIndex(event, player) {
      let targets = [], bool = false;
      game.filterPlayer((current) => {
        current.checkHistory("useSkill", (evt) => {
          var _a;
          if (evt.skill != "sxrmzhengsi" || ((_a = evt == null ? void 0 : evt.event) == null ? void 0 : _a.getParent("phaseUse")) != event) {
            return false;
          }
          if (current == player) {
            bool = true;
          }
          targets.addArray(evt.targets || []);
        });
      });
      let result = [];
      if (bool && player.countCards("h") == targets.map((i) => i.countCards("h")).maxBy((i) => i)) {
        result.push("recover");
      }
      if (bool && player.hp == targets.map((i) => i.hp).maxBy((i) => i)) {
        result.push(targets.filter((i) => i != player));
      }
      return result;
    },
    filter(event, player, name, data) {
      if (data == "recover") {
        return player.isDamaged();
      }
      return data.some((i) => i != player && i.countGainableCards(player, "he"));
    },
    logTarget(event, player, name, data) {
      if (data == "recover") {
        return player;
      }
      return data;
    },
    prompt2(event, player, name, data) {
      if (data == "recover") {
        return "\u56DE\u590D2\u70B9\u4F53\u529B";
      }
      return `\u83B7\u5F97\u8FD9\u4E9B\u89D2\u8272\u5404\u4E00\u5F20\u724C`;
    },
    async content(event, trigger, player) {
      const data = event.indexedData;
      if (data == "recover") {
        await player.recover(2);
      } else {
        await player.gainMultiple(event.targets, "he");
      }
    },
    ai: {
      combo: "sxrmzhengsi"
    }
  },
  //王垕
  sxrmjugu: {
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards("he"));
    },
    async cost(event, trigger, player) {
      const lose_list = [], selected = [];
      let forced = false;
      do {
        const result = await player.chooseTarget(forced ? "\u805A\u8C37\uFF1A\u662F\u5426\u7EE7\u7EED\u9009\u62E9\u724C\uFF1F" : get.prompt2(event.skill)).set("filterTarget", (card, player2, target2) => {
          const { selected: selected2, lose_list: list } = get.event(), num2 = list.map((i) => i[0]).indexOf(target2);
          if (num2 != -1) {
            target2.prompt(`\u5DF2\u9009\u62E9 ${list[num2][1].length}\u5F20`);
          }
          return target2.countCards("he", (card2) => !selected2.includes(card2));
        }).set("lose_list", lose_list).set("selected", selected).set("ai", (target2) => {
          const { player: player2, selected: selected2 } = get.event();
          if (selected2.length >= 3) {
            return 0;
          }
          return get.effect(target2, { name: "guohe_copy2" }, player2, player2);
        }).forResult();
        if (!result.bool) {
          break;
        }
        forced = true;
        const target = result.targets[0], num = lose_list.map((i) => i[0]).indexOf(target);
        const result2 = await player.choosePlayerCard(target, "he", [1, 5 - selected.length], true, "\u9009\u62E9\u8981\u660E\u7F6E\u4E8E\u724C\u5806\u9876\u7684\u724C").set("filterButton", (button) => {
          return !get.event().selected.includes(button.link);
        }).set("selected", selected).set("ai", (button) => {
          const { player: player2, selected: selected2 } = get.event();
          if (selected2.length + ui.selected.buttons.length >= 3) {
            return 0;
          }
          return get.buttonValue(button);
        }).forResult();
        if (!result2.bool) {
          break;
        }
        const cards2 = result2.links;
        if (num != -1) {
          lose_list[num][1].addArray(cards2);
        } else {
          lose_list.add([target, cards2]);
        }
        selected.addArray(cards2);
      } while (selected.length < 5);
      event.result = {
        bool: forced,
        targets: lose_list.map((i) => i[0]),
        cards: selected,
        cost_data: lose_list
      };
    },
    async content(event, trigger, player) {
      let cards2 = event.cards;
      while (cards2.length) {
        const card = cards2.shift(), owner = get.owner(card);
        owner.$throw(card, 1e3);
        game.log(player, "\u5C06", owner, "\u7684", card, "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
        await owner.lose([card], ui.cardPile, "insert", "visible");
        if (!trigger.getParent().jugu) {
          trigger.getParent().jugu = [];
        }
        trigger.getParent().jugu.push([owner, card]);
      }
      game.addGlobalSkill("sxrmjugu_log");
    },
    group: "sxrmjugu_return",
    subSkill: {
      return: {
        trigger: {
          player: "phaseEnd"
        },
        filter(event, player) {
          var _a;
          return (_a = event == null ? void 0 : event.jugu) == null ? void 0 : _a.length;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          for (let i of trigger.jugu) {
            let card = get.cardPile2((card2) => card2 == i[1]);
            if (card) {
              await i[0].gain(card, "gain2");
            }
          }
          const targets = trigger.jugu.map((i) => i[0]).filter((i) => i.isIn()).toUniqued();
          if (targets.length) {
            await game.asyncDraw(targets);
          }
        }
      },
      log: {
        charlotte: true,
        direct: true,
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        filter(event, player) {
          var _a;
          if (!event.getg || !event.getg(player).length || event.getParent("sxrmjugu_return", true)) {
            return false;
          }
          let evt = event.getParent("phase", true);
          return (_a = evt == null ? void 0 : evt.jugu) == null ? void 0 : _a.map((i) => i[1]).some((i) => event.getg(player).includes(i));
        },
        async content(event, trigger, player) {
          let evt = trigger.getParent("phase", true), cards2 = trigger.getg(player), log = [];
          for (let i = evt.jugu.length - 1; i >= 0; i--) {
            if (cards2.includes(evt.jugu[i][1])) {
              log.add(evt.jugu[i][1]);
            }
          }
          if (!trigger.visible) {
            game.log(player, "\u83B7\u5F97\u7684\u724C\u4E2D\u6709\u660E\u7F6E\u724C", log);
          }
        }
      }
    }
  }
};
const translates = {
  sxrm: "\u8680\u5FC3\u5165\u9B54",
  //蚀心入魔·疑
  sxrm_caocao: "\u9B54\u66F9\u64CD",
  sxrm_caocao_prefix: "\u9B54",
  sxrmkuxin: "\u67AF\u5FC3",
  sxrmkuxin_info: "\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u53EF\u4EE5\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u5C55\u793A\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u6240\u6709\u89D2\u8272\u5C55\u793A\u7684\u724C\u6216\u4E00\u540D\u89D2\u8272\u672A\u5C55\u793A\u7684\u624B\u724C\u5E76\u5C55\u793A\u4E4B\uFF0C\u82E5\u4F60\u672A\u4EE5\u6B64\u6CD5\u83B7\u5F97\u2665\u724C\uFF0C\u4F60\u5F03\u7F6E\u8FD9\u4E9B\u724C\u5E76\u7FFB\u9762\u3002",
  sxrmsigu: "\u4F3C\u6545",
  sxrmsigu_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u5224\u5B9A\uFF0C\u4EE4\u5176\u83B7\u5F97${["zhichi", "reganglie", "refankui", "new_reyiji", "oljieming", "fangzhu", "shibei", "rechengxiang", "zhiyu", "jilei", "benyu", "chouce", "new_wuhun"].map((skill) => get.poptip(skill)).join("")}\u4E2D\u7684\u7B2CX\u4E2A\u6280\u80FD\uFF08X\u4E3A\u5224\u5B9A\u70B9\u6570\uFF09\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u5BF9\u5176\u9020\u6210\u4E24\u6B211\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u5176\u5931\u53BB\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u6280\u80FD\u3002`,
  sxrm_liubei: "\u7591\u5218\u5907",
  sxrm_liubei_prefix: "\u7591",
  sxrmchengbian: "\u4E58\u53D8",
  sxrmchengbian_info: `\u51C6\u5907\u9636\u6BB5\u548C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u89D2\u8272\u8FDB\u884C${get.poptip("sxrm_compare")}\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF0C\u4F60\u4E0E\u5176\u53EF\u4EE5\u5C06\u81F3\u5C11\u4E00\u534A\u7684\u624B\u724C\u5F53\u3010\u6740\u3011\u6253\u51FA\u76F4\u5230\u6B64\u3010\u51B3\u6597\u3011\u7ED3\u7B97\u5B8C\u6210\u3002\u6B64\u3010\u51B3\u6597\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u63ED\u793A\u62FC\u70B9\u7ED3\u679C\uFF0C\u8D62\u7684\u89D2\u8272\u6478\u81F3\u4F53\u529B\u4E0A\u9650\u3002`,
  sxrm_jianggan: "\u7591\u848B\u5E72",
  sxrm_jianggan_prefix: "\u7591",
  sxrmzongheng: "\u7EB5\u6A2A",
  sxrmzongheng_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\uFF0C\u5C55\u793A\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\uFF0C\u7136\u540E\u4F60\u5F03\u7F6E\u53E6\u4E00\u540D\u89D2\u8272\u4E0E\u4F60\u6B64\u6CD5\u5C55\u793A\u724C\u82B1\u8272\u3001\u70B9\u6570\u3001\u7C7B\u578B\u76F8\u540C\u7684\u624B\u724C\u5404\u4E00\u5F20\u3002",
  sxrmduibian: "\u5BF9\u8FA9",
  sxrmduibian_info: `\u4F60\u6BCF\u56DE\u5408\u9996\u6B21\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4F24\u5BB3\u6765\u6E90${get.poptip("sxrm_compare")}\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u4EE4\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u5E76\u63ED\u793A\u62FC\u70B9\u7ED3\u679C\uFF0C\u82E5\u5176\u8D62\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002`,
  sxrm_huatuo: "\u7591\u534E\u4F57",
  sxrm_huatuo_prefix: "\u7591",
  sxrmmiehai: "\u706D\u5BB3",
  sxrmmiehai_info: "\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u724C\u5F53\u4F5C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\u7684\u523A\u3010\u6740\u3011\u4F7F\u7528\u3002\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u6B64\u8FC7\u7A0B\u4E2D\u6B63\u9762\u5931\u53BB\u2660\u724C\u4E14\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u6478\u4E24\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  sxrm_lvboshe: "\u7591\u5415\u4F2F\u5962",
  sxrm_lvboshe_prefix: "\u7591",
  sxrmqingjun: "\u8BF7\u541B",
  sxrmqingjun_info: `\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u4F60\u548C\u653B\u51FB\u8303\u56F4\u542B\u6709\u5176\u7684\u5176\u4ED6\u89D2\u8272\u5404\u6478\u4E24\u5F20\u724C\u5E76\u53D1\u52A8${get.poptip("sxrmshefu")}\uFF1B\u82E5\u5982\u6B64\u505A\uFF0C\u5176\u6267\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\uFF0C\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4EE5\u6B64\u6CD5\u53D1\u52A8\u3016\u8BBE\u4F0F\u3017\u7684\u89D2\u8272\u79FB\u53BB\u201C\u4F0F\u5175\u201D\uFF0C\u7136\u540E\u5176\u4E2D\u6B64\u56DE\u5408\u672A\u53D7\u4F24\u7684\u89D2\u8272\u5404\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002`,
  sxrmshefu: "\u8BBE\u4F0F",
  sxrmshefu_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6263\u7F6E\u4E00\u5F20\u724C\u4E3A\u201C\u4F0F\u5175\u201D\uFF1B\u5176\u4ED6\u89D2\u8272\u4E8E\u4F60\u7684\u56DE\u5408\u5916\u4F7F\u7528\u624B\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u989C\u8272\u4E0E\u7C7B\u522B\u5747\u4E0E\u6B64\u724C\u76F8\u540C\u7684\u201C\u4F0F\u5175\u201D\uFF0C\u4EE4\u6B64\u724C\u65E0\u6548\u3002",
  sxrm_fuhuanghou: "\u7591\u4F0F\u5BFF",
  sxrm_fuhuanghou_prefix: "\u7591",
  sxrmmitu: "\u5BC6\u56FE",
  sxrmmitu_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591A\u4E09\u540D\u5DF2\u53D7\u4F24\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u5E76\u5C55\u793A\u4E4B\uFF0C\u7136\u540E\u4EE4\u8FD9\u4E9B\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u4E0E\u4F60\u6307\u5B9A\u7684\u53E6\u4E00\u540D\u89D2\u8272\u62FC\u70B9\uFF0C\u62FC\u70B9\u8D62\u7684\u89D2\u8272\u89C6\u4E3A\u5BF9\u6CA1\u8D62\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u6BCF\u6709\u4E00\u540D\u89D2\u8272\u672A\u7528\u4EE5\u6B64\u6CD5\u5C55\u793A\u7684\u724C\u8FDB\u884C\u62FC\u70B9\uFF0C\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  sxrmqianliu: "\u6F5C\u6D41",
  sxrmqianliu_info: "\u4E0E\u4F60\u8DDD\u79BB1\u4EE5\u5185\u7684\u89D2\u8272\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u5E95\u56DB\u5F20\u724C\u5E76\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876\u6216\u724C\u5806\u5E95\uFF1B\u82E5\u8FD9\u4E9B\u724C\u82B1\u8272\u5747\u4E0D\u76F8\u540C\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u5E76\u83B7\u5F97\u8FD9\u4E9B\u724C\u3002",
  sxrm_xunyu: "\u7591\u8340\u5F67",
  sxrm_xunyu_prefix: "\u7591",
  sxrmhuice: "\u8FF4\u7B56",
  sxrmhuice_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4F9D\u6B21\u4E0E\u4E24\u540D\u89D2\u8272\u62FC\u70B9\uFF0C\u4E8E\u4E00\u6B21\u62FC\u70B9\u4E2D\u8D62\u7684\u89D2\u8272\u5BF9\u53E6\u4E00\u6B21\u62FC\u70B9\u4E2D\u6CA1\u8D62\u7684\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  sxrmyihe: "\u5F02\u5408",
  sxrmyihe_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u5185\u5404\u9650\u4E00\u6B21\uFF0C\u4E00\u540D\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u5176\u4E0E\u4F24\u5BB3\u6765\u6E90\u7684\u624B\u724C\u6570\u4E0E\u4F53\u529B\u503C\u5927\u5C0F\u5173\u7CFB\uFF1A\u76F8\u540C\uFF0C\u5176\u4E0E\u4F24\u5BB3\u6765\u6E90\u5404\u6478\u4E24\u5F20\u724C\uFF1B\u4E0D\u540C\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  sxrmjizhi: "\u8D4D\u5FD7",
  sxrmjizhi_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u5BF9\u4F60\u4F7F\u7528\u3010\u6843\u3011\uFF1B\u4F60\u6BCF\u56DE\u5408\u9996\u6B21\u8FDB\u5165\u6FD2\u6B7B\u65F6\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  sxrm_caopi: "\u7591\u66F9\u4E15",
  sxrm_caopi_prefix: "\u7591",
  sxrmzhengsi: "\u4E89\u55E3",
  sxrmzhengsi_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u5305\u62EC\u4F60\u5728\u5185\u7684\u4E09\u540D\u6709\u624B\u724C\u7684\u89D2\u8272\uFF0C\u4EE4\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u5148\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5176\u4F59\u89D2\u8272\u540C\u65F6\u5C55\u793A\u4E00\u5F20\u624B\u724C\u3002\u4EE5\u6B64\u6CD5\u5C55\u793A\u724C\u70B9\u6570\u6700\u5927\u7684\u89D2\u8272\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\uFF0C\u4EE5\u6B64\u6CD5\u5C55\u793A\u724C\u70B9\u6570\u6700\u5C0F\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  sxrmchengming: "\u627F\u547D",
  sxrmchengming_info: "\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u6B64\u9636\u6BB5\u53D1\u52A8\u8FC7\u3016\u4E89\u55E3\u3017\uFF0C\u4E14\u4F60\u5728\u6B64\u9636\u6BB5\u6210\u4E3A\u8FC7\u3016\u4E89\u55E3\u3017\u76EE\u6807\u7684\u89D2\u8272\u4E2D\uFF1A\u624B\u724C\u6570\u6700\u5927\uFF0C\u4F60\u53EF\u4EE5\u56DE\u590D2\u70B9\u4F53\u529B\uFF1B\u4F53\u529B\u503C\u6700\u5927\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u8FD9\u4E9B\u89D2\u8272\u5404\u4E00\u5F20\u724C\u3002",
  sxrm_wanghou: "\u7591\u738B\u5795",
  sxrm_wanghou_prefix: "\u7591",
  sxrmjugu: "\u805A\u8C37",
  sxrmjugu_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4F9D\u6B21\u9009\u62E9\u4EFB\u610F\u540D\u89D2\u8272\u81F3\u591A\u5171\u8BA1\u4E94\u5F20\u724C\uFF0C\u5C06\u8FD9\u4E9B\u724C\u6B63\u9762\u5411\u4E0A\u7F6E\u4E8E\u724C\u5806\u9876\uFF1B\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u8FD9\u4E9B\u89D2\u8272\u83B7\u5F97\u724C\u5806\u9876\u5404\u81EA\u4EE5\u6B64\u6CD5\u653E\u7F6E\u7684\u724C\uFF08\u6CA1\u6709\u5219\u8DF3\u8FC7\uFF09\uFF0C\u7136\u540E\u5404\u6478\u4E00\u5F20\u724C\u3002",
  //蚀心入魔·慢
  sxrm_guanyu: "\u9B54\u5173\u7FBD",
  sxrm_guanyu_prefix: "\u9B54",
  sxrmhanguo: "\u64BC\u56FD",
  sxrmhanguo_info: `\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u4E0A\u8F6E\u672A\u4EE5\u6B64\u6CD5\u9009\u62E9\u8FC7\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u6263\u7F6E\u5176\u6240\u6709\u724C\u76F4\u5230\u672C\u8F6E\u7ED3\u675F\uFF0C\u4E14\u672C\u8F6E\u5185\uFF1A\u4F60\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u5176\u6B7B\u4EA1\uFF1B\u5176\u53EF\u4EE5\u53D1\u52A8\u65E0\u52BF\u529B\u9650\u5236\u7684${get.poptip("hujia")}\u4E14\u54CD\u5E94\u5176\u7684\u89D2\u8272\u83B7\u5F97\u4F60\u4E00\u5F20\u724C\u3002`,
  sxrmweiwo: "\u552F\u6211",
  sxrmweiwo_info: `\u9650\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591A\u4E09\u540D\u5176\u4ED6\u89D2\u8272\u5404\u83B7\u5F97${get.poptip("rende")}${get.poptip("qingnang")}${get.poptip("longyin")}\u4E2D\u7684\u4E00\u4E2A\u4E0D\u540C\u6280\u80FD\uFF08\u4EC5\u80FD\u5BF9\u4F60\u53D1\u52A8\uFF09\uFF0C\u7136\u540E\u4F60\u83B7\u5F97${get.poptip("old_wushen")}\u3002`,
  old_wushen: "\u6B66\u795E",
  old_wushen_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u2665\u624B\u724C\u89C6\u4E3A\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u3002",
  sxrm_guanyinping: "\u6162\u5173\u94F6\u5C4F",
  sxrm_guanyinping_prefix: "\u6162",
  sxrmyinmou: "\u59FB\u8C0B",
  sxrmyinmou_info: `\u4E00\u540D\u7537\u6027\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u5176\u53EF\u4EE5\u8FDE\u63A5\u4F60\u4E0E\u5176\u5404\u4E00\u5F20\u672A\u88AB${get.poptip("sxrm_connect")}\u7684\u624B\u724C\u3002\u4F60\u6BCF\u56DE\u5408\u9996\u6B21\u5931\u53BB${get.poptip("sxrm_connect")}\u724C\u540E\uFF0C\u672C\u6B21\u540C\u65F6\u5931\u53BB${get.poptip("sxrm_connect")}\u724C\u7684\u89D2\u8272\u4F9D\u6B21\u6478X\u5F20\u724C\uFF08X\u4E3A\u8FD9\u4E9B\u89D2\u8272\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002`,
  sxrmquchi: "\u9A71\u65A5",
  sxrmquchi_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF0C\u82E5\u5176\u6709${get.poptip("sxrm_connect")}\u724C\uFF0C\u91CD\u7F6E\u8FD9\u4E9B\u724C\u5E76\u4EE4\u6B64\u4F24\u5BB3+1\u3002`,
  sxrm_yujin: "\u6162\u4E8E\u7981",
  sxrm_yujin_prefix: "\u6162",
  sxrmsuwu: "\u8083\u4F0D",
  sxrmsuwu_info: `\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5${get.poptip("sxrm_connect")}\u81F3\u591A\u56DB\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C\uFF1B\u82E5\u4F60\u6709${get.poptip("sxrm_connect")}\u724C\uFF0C\u6709${get.poptip("sxrm_connect")}\u724C\u7684\u89D2\u8272\u6BCF\u56DE\u5408\u4F7F\u7528\u7684\u9996\u5F20\u4F24\u5BB3\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\u4E14\u7ED3\u7B97\u540E\u5176\u6478\u4E24\u5F20\u724C\u3002`,
  sxrmrenwang: "\u4EC1\u738B",
  sxrmrenwang_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20${get.poptip("sxrm_connect")}\u724C\u5F53\u4F5C\u3010\u6843\u3011\u4F7F\u7528\u3002`,
  sxrm_mifang: "\u6162\u7CDC\u82B3",
  sxrm_mifang_prefix: "\u6162",
  sxrmhuoe: "\u706B\u5384",
  sxrmhuoe_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u81F3\u591A\u56DB\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u706B\u653B\u3011\uFF0C\u82E5\u4F60\u6709\u53EF\u5F03\u7F6E\u7684\u724C\uFF0C\u987B\u5F03\u7F6E\u4E4B\u5E76\u53D6\u6D88\u5269\u4F59\u76EE\u6807\uFF0C\u5426\u5219\u5176\u89C2\u770B\u4F60\u7684\u624B\u724C\u3002\u7ED3\u7B97\u7ED3\u675F\u540E\u4F60\u5206\u914D\u56E0\u6B64\u5C55\u793A\u7684\u724C\uFF0C\u82E5\u70B9\u6570\u4E4B\u548C\u5C0F\u4E8E13\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  sxrmtanduo: "\u8D2A\u60F0",
  sxrmtanduo_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u9700\u8981\u5F03\u724C\u7684\u5F03\u724C\u9636\u6BB5\u6539\u4E3A\u6478\u724C\u9636\u6BB5\u3002",
  sxrm_liufeng: "\u6162\u5BC7\u5C01",
  sxrm_liufeng_prefix: "\u6162",
  sxrmhuaibing: "\u6000\u5175",
  sxrmhuaibing_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u9009\u62E9\u4E24\u540D\u6709\u724C\u7684\u89D2\u8272\uFF0C\u83B7\u5F97\u8FD9\u4E9B\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C\uFF08\u4E3A\u4F60\u5219\u8DF3\u8FC7\uFF09\uFF0C\u7136\u540E\u4F60\u5C55\u793A\u624B\u724C\uFF0C\u4EE4\u5176\u4E2D\u4F53\u529B\u503C\u8F83\u5C11\u7684\u89D2\u8272\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570\u3001\u51FA\u724C\u9636\u6BB5\u51FA\u3010\u6740\u3011\u6B21\u6570\u3001\u5F03\u724C\u9636\u6BB5\u624B\u724C\u4E0A\u9650\u6539\u4E3A\u5176\u4E2D\u7EA2\u8272\u724C\u7684\u6570\u91CF\u3002",
  sxrm_luxun: "\u6162\u9646\u900A",
  sxrm_luxun_prefix: "\u6162",
  sxrmchanyu: "\u8C04\u8C00",
  sxrmchanyu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u5176\u4F53\u529B\u503C\u5F20\u724C\u5E76\u4E0E\u5176\u7528\u5404\u81EA\u70B9\u6570\u6700\u5C0F\u7684\u724C\u62FC\u70B9\uFF0C\u7136\u540E\u53CC\u65B9\u5C55\u793A\u624B\u724C\uFF1A\u8D62\u7684\u89D2\u8272\u53EF\u4EE5\u4EA4\u6362\u53CC\u65B9\u4E00\u79CD\u989C\u8272\u6216\u7C7B\u522B\u7684\u6240\u6709\u624B\u724C\u3002",
  sxrmchanyu_tag: "invisible",
  sxrmcongfeng: "\u4ECE\u98CE",
  sxrmcongfeng_info: "\u8F6C\u6362\u6280\uFF0C\u4F60\u4F7F\u7528\u724C\u6216\u6210\u4E3A\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u9633\uFF1A\u4E0E\u4F7F\u7528\u8005\u5404\u6478\u4E00\u5F20\u724C\uFF1B\u9634\uFF1A\u5F03\u7F6E\u4F7F\u7528\u8005\u4E24\u5F20\u724C\u3002",
  sxrm_lvmeng: "\u6162\u5415\u8499",
  sxrm_lvmeng_prefix: "\u6162",
  sxrmkongzhi: "\u7A7A\u5FD7",
  sxrmkongzhi_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u83B7\u5F97\u5176\u81F3\u591A\u4E09\u5F20\u724C\uFF1B\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u666E\u901A\u9526\u56CA\u724C\u5BF9\u4F60\u65E0\u6548\u4E14\u4F60\u7684\u57FA\u672C\u724C\u5747\u89C6\u4E3A\u3010\u95EA\u3011\u3002",
  sxrmbizha: "\u9119\u8BC8",
  sxrmbizha_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u62FC\u70B9\uFF1A\u82E5\u5176\u6CA1\u8D62\uFF0C\u5176\u5931\u53BB2\u70B9\u4F53\u529B\u5E76\u4EE4\u4F60\u89C2\u770B\u5176\u624B\u724C\uFF0C\u4F60\u53EF\u4F7F\u7528\u5176\u4E2D\u81F3\u591A\u4E24\u5F20\u70B9\u6570\u5C0F\u4E8E\u5176\u62FC\u70B9\u724C\u7684\u724C\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  sxrm_pangde: "\u6162\u5E9E\u5FB7",
  sxrm_pangde_prefix: "\u6162",
  sxrmnuozhan: "\u6426\u6218",
  sxrmnuozhan_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u6478\u4E00\u5F20\u724C\u5E76\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u58F0\u660E\u4E00\u4E2A\u4F24\u5BB3\u7C7B\u724C\u7684\u724C\u540D\uFF0C\u7136\u540E\u4F60\u4EE4\u4F60\u6216\u5176\u89C6\u4E3A\u5BF9\u5BF9\u65B9\u4F7F\u7528\u6B64\u724C\u4E14\u4F24\u5BB3+1\uFF1B\u82E5\u6B64\u724C\u672A\u5BF9\u76EE\u6807\u9020\u6210\u4F24\u5BB3\uFF0C\u4F7F\u7528\u8005\u5931\u53BB1\u70B9\u4F53\u529B\u4E14\u4F60\u53EF\u4EE5\u5BF9\u76F8\u540C\u89D2\u8272\u91CD\u590D\u6B64\u6D41\u7A0B\u3002",
  sxrm_yanwen: "\u6162\u989C\u826F\u6587\u4E11",
  sxrm_yanwen_prefix: "\u6162",
  sxrmhaibian: "\u9A87\u53D8",
  sxrmhaibian_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u4E0A\u56DE\u5408\u4F7F\u7528\u8FC7\u624B\u724C\uFF0C\u5219\u4E0A\u56DE\u5408\u6700\u540E\u4E00\u5F20\u9ED1\u8272\u724C\u548C\u7EA2\u8272\u724C\u7684\u4F7F\u7528\u8005\u53EF\u4EE5\u4F9D\u6B21\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\u3002",
  sxrmqiewang: "\u602F\u4EA1",
  sxrmqiewang_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8DDD\u79BB1\u4EE5\u5185\u7684\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u4EE4\u4F60\u7684\u624B\u724C\u672C\u56DE\u5408\u5747\u89C6\u4E3A\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u3002",
  //蚀心入魔·嗔
  sxrm_zhouyu: "\u9B54\u5468\u745C",
  sxrm_zhouyu_prefix: "\u9B54",
  sxrmjiehuo: "\u52AB\u706B",
  sxrmjiehuo_info: "\u4F7F\u547D\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u573A\u4E0A\u4E0B\u6B21\u51FA\u73B0\u7684\u4F24\u5BB3\u6539\u4E3A3\u70B9\u706B\u7130\u4F24\u5BB3\u3002\u5931\u8D25\uFF1A\u82E5\u9020\u6210\u6B64\u4F24\u5BB3\u7684\u89D2\u8272\u4E0D\u4E3A\u4F60\uFF1A\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  sxrmxianger: "\u9999\u9975",
  sxrmxianger_info: "\u4F7F\u547D\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u4E8E\u5176\u4E0B\u4E2A\u7ED3\u675F\u9636\u6BB5\u56DE\u590D2\u70B9\u4F53\u529B\uFF0C\u671F\u95F4\u5176\u4E0D\u80FD\u4F7F\u7528\u70B9\u6570\u5927\u4E8E6\u7684\u724C\u3002\u5931\u8D25\uFF1A\u671F\u95F4\u5176\u53D7\u5230\u7684\u4F24\u5BB3\u503C\u5C0F\u4E8E2\uFF1A\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  sxrmmieguo: "\u706D\u8662",
  sxrmmieguo_info: "\u4F7F\u547D\u6280\uFF0C\u989D\u5B9A\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u81F3\u591A\u4E09\u5F20\u724C\u5E76\u4EE4\u5176\u6307\u5B9A\u7B49\u91CF\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u6267\u884C\u4E00\u4E2A\u4E0D\u80FD\u5BF9\u5176\u6307\u5B9A\u89D2\u8272\u4F7F\u7528\u724C\u7684\u989D\u5916\u56DE\u5408\u3002\u5931\u8D25\uFF1A\u6B64\u56DE\u5408\u4F60\u672A\u4F7F\u7528\u8FC7\u724C\uFF1A\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  sxrm_sunshangxiang: "\u55D4\u5B59\u5C1A\u9999",
  sxrm_sunshangxiang_prefix: "\u55D4",
  sxrmjiaozong: "\u9A84\u7EB5",
  sxrmjiaozong_info: "\u51C6\u5907\u9636\u6BB5\u6216\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u4EE5\u6B64\u6CD5\u88C5\u5907\u533A\u88AB\u7F6E\u5165\u724C\u7684\u89D2\u8272\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u4E0E\u4E4B\u989C\u8272\u76F8\u540C\u7684\u724C\u4E14\u53D7\u5230\u7684\u4F24\u5BB3+1\u3002",
  sxrmfusui: "\u5987\u968F",
  sxrmfusui_info: `\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u7537\u6027\u89D2\u8272\u7684\u4E00\u4E2A\u975E\u6807\u7B7E\u6280\u80FD\uFF0C\u4F60\u4EE4\u5176\u5931\u53BB\u6B64\u6280\u80FD\uFF0C\u7136\u540E\u4F60\u4E0E\u5176\u83B7\u5F97${get.poptip("sxrmbiyi")}\u5E76\u9632\u6B62\u4F60\u4EEC\u672C\u8F6E\u53D7\u5230\u7684\u4F24\u5BB3\u3002`,
  sxrmbiyi: "\u6BD4\u7FFC",
  sxrmbiyi_info: `\u8F6C\u6362\u6280\u3002\u4F60\u89C6\u4E3A\u62E5\u6709\uFF1A\u9633\uFF1A\u56E0${get.poptip("sxrmfusui")}\u5931\u53BB\u7684\u6280\u80FD\uFF1B\u9634\uFF1A${get.poptip("xiaoji")}\u3002\u5F53\u4F60\u53D1\u52A8\u5F53\u524D\u5206\u652F\u7684\u5BF9\u5E94\u6280\u80FD\u65F6\uFF0C\u5207\u6362\u672C\u6280\u80FD\u72B6\u6001\u3002`,
  sxrm_zhangzhao: "\u55D4\u5F20\u662D",
  sxrm_zhangzhao_prefix: "\u55D4",
  sxrmxiezhong: "\u631F\u4F17",
  sxrmxiezhong_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE4\u573A\u4E0A\u534A\u6570\u89D2\u8272\uFF08\u5411\u4E0A\u53D6\u6574\uFF09\u4F9D\u6B21\u9009\u62E9\u5E76\u6267\u884C\u4E00\u9879\uFF1A1.\u6478\u4E24\u5F20\u724C\uFF0C\u5931\u53BB 1 \u70B9\u4F53\u529B\uFF1B2.\u5C06\u4E24\u5F20\u724C\u5F53\u3010\u6740\u3011\u4F7F\u7528\u3002\u7136\u540E\u4F60\u53EF\u4EE5\u4EE4\u53E6\u4E00\u540D\u89D2\u8272\u6267\u884C\u4E24\u6B21\u88AB\u9009\u62E9\u8F83\u591A\u7684\u4E00\u9879\u3002",
  sxrmqishi: "\u4E5E\u65BD",
  sxrmqishi_info: `${get.poptip("sxrm_qidingSkill")}\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u672C\u56DE\u5408\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u5F03\u724C\u5806\u7684\u81F3\u591A\u4E94\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u8DF3\u8FC7\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u3002`,
  sxrm_lusu: "\u55D4\u9C81\u8083",
  sxrm_lusu_prefix: "\u55D4",
  sxrmwanli: "\u4E07\u5229",
  sxrmwanli_info: "\u2460\u9996\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u4EA4\u7ED9\u5176\u4EFB\u610F\u5F20\u724C\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u7B2C\u56DB\u8F6E\u7ED3\u675F\u65F6\uFF0C\u5176\u4EA4\u7ED9\u4F60\u4E09\u500D\u6570\u91CF\u7684\u724C\uFF08\u4E0D\u8DB3\u5219\u5168\u7ED9\u5E76\u5931\u53BB\u6240\u6709\u6280\u80FD\uFF09\u3002\u2461\u6478\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u56E0\u3016\u4E07\u5229\u2460\u3017\u9009\u62E9\u7684\u89D2\u8272\u5DF2\u8FD8\u724C\u6216\u6B7B\u4EA1\uFF0C\u4F60\u591A\u6478\u4E09\u5F20\u724C\u3002",
  sxrmlishui: "\u7406\u8BF4",
  sxrmlishui_info: `\u5F53\u4F60\u6210\u4E3A\u9ED1\u8272\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u4E0E\u4E00\u540D\u672A\u8FD8\u724C\u7684\u56E0\u3016\u4E07\u5229\u2460\u3017\u9009\u62E9\u7684\u89D2\u8272\u62FC\u70B9\uFF1A\u82E5\u4F60\u8D62\uFF0C\u5176\u63D0\u524D\u4E00\u8F6E\u8FD8\u724C\u3002`,
  sxrm_chen_caocao: "\u55D4\u66F9\u64CD",
  sxrm_chen_caocao_prefix: "\u55D4",
  sxrmlanjiao: "\u63FD\u5A07",
  sxrmlanjiao_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E24\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5C55\u793A\u7684\u724C\uFF1B\u5176\u53EF\u4EE5\u5728\u4F60\u5C55\u793A\u8FD9\u4E9B\u724C\u65F6\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u4EE4\u4F60\u91CD\u65B0\u9009\u62E9\u5C55\u793A\u7684\u624B\u724C\u3002\u82E5\u4F60\u4E00\u56DE\u5408\u5185\u56E0\u6B64\u83B7\u5F97\u8FC7\u2665\u548C\u2666\u724C\uFF0C\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548\u3002",
  sxrm_zhugeliang: "\u55D4\u8BF8\u845B\u4EAE",
  sxrm_zhugeliang_prefix: "\u55D4",
  sxrmbingqu: "\u5E76\u9A71",
  sxrmbingqu_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5404\u58F0\u660E\u4E00\u79CD\u666E\u901A\u9526\u56CA\u724C\uFF0C\u7136\u540E\u53CC\u65B9\u4F9D\u6B21\u5C06\u534A\u6570\u624B\u724C\uFF08\u5411\u4E0A\u53D6\u6574\uFF09\u5F53\u5BF9\u65B9\u58F0\u660E\u7684\u724C\u4F7F\u7528\u3002",
  sxrmfanxin: "\u71D4\u5FC3",
  sxrmfanxin_info: `\u2460\u6E38\u620F\u5F00\u59CB\u6216\u4F60\u4EE5\u6B64\u6CD5\u9009\u62E9\u7684\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u79F0\u4E3A\u201C\u71D4\u5FC3\u201D\u89D2\u8272\u3002\u5176\u83B7\u5F97${get.poptip("baonu")}\u548C${get.poptip("wumou")}\u3002\u2461\u201C\u71D4\u5FC3\u201D\u89D2\u8272\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u5176\u81F3\u591A5\u679A\u201C\u66B4\u6012\u201D\u6807\u8BB0\u5E76\u6478\u7B49\u91CF\u5F20\u724C\u3002`,
  sxrm_jiahua: "\u55D4\u8D3E\u534E",
  sxrm_jiahua_prefix: "\u55D4",
  sxrmfubei: "\u4F0F\u5907",
  sxrmfubei_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u5C06\u4E24\u5F20\u724C\u6B63\u9762\u671D\u4E0A\u7F6E\u4E8E\u724C\u5806\u9876\u524D\u5341\u5F20\u7684\u4EFB\u610F\u4F4D\u7F6E\uFF08\u5BF9\u5176\u4ED6\u89D2\u8272\u53EF\u89C1\uFF09\uFF1B\u6BCF\u540D\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u724C\u5806\u9876\u7684\u724C\u6B63\u9762\u671D\u4E0A\uFF0C\u4F60\u987B\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  visible_sxrmfubei: "\u5200\u65A7\u624B",
  sxrmdancui: "\u6B9A\u7601",
  sxrmdancui_info: `${get.poptip("sxrm_qidingSkill")}\u3002\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u724C\uFF08\u65E0\u724C\u5219\u4E0D\u5F03\uFF0C\u4E0D\u8DB3\u5219\u5168\u5F03\uFF09\uFF0C\u4EE4\u6B64\u4F24\u5BB3+1\u3002`,
  sxrm_zhaoyun: "\u55D4\u8D75\u4E91",
  sxrm_zhaoyun_prefix: "\u55D4",
  sxrmzhaduo: "\u8BC8\u593A",
  sxrmzhaduo_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u7136\u540E\u53E6\u4E00\u540D\u89D2\u8272\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF1B\u5728\u548C\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u7B97\u8FC7\u7A0B\u4E2D\uFF0C\u4F60\u89C6\u4E3A\u62E5\u6709\u53E6\u4E00\u540D\u89D2\u8272\u7684\u6240\u6709\u6280\u80FD\u3002",
  sxrm_caoren: "\u55D4\u66F9\u4EC1",
  sxrm_caoren_prefix: "\u55D4",
  sxrmyangbei: "\u4F6F\u5317",
  sxrmyangbei_info: "\u51C6\u5907\u9636\u6BB5\u6216\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u5E76\u6478\u4E09\u5F20\u724C\u3002\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u5176\u53EF\u4EE5\u5F03\u7F6E\u6240\u6709\u624B\u724C\u4EE4\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548\u3002",
  sxrmyinfeng: "\u9634\u950B",
  sxrmyinfeng_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6BCF\u56DE\u5408\u9996\u6B21\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u4EE4\u53D7\u4F24\u89D2\u8272\u83B7\u5F97\u4EE5\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A\u4F53\u529B\u4E0A\u9650\u51CF\u81F3\u5176\u4F53\u529B\u503C\u4E14\u5176\u9020\u6210\u548C\u53D7\u5230\u7684\u4F24\u5BB3\u5747\u89C6\u4E3A\u5931\u53BB\u4F53\u529B\u3002"
};
const characterTitles = {
  sxrm_zhouyu: "\u54C0\u5F26\u4E07\u8033\u60CA",
  sxrm_sunshangxiang: "\u751F\u6B7B\u76F8\u968F",
  sxrm_zhangzhao: "\u8FC2\u5112",
  sxrm_lusu: "\u517B\u867A\u6210\u86C7",
  sxrm_chen_caocao: "\u94DC\u96C0\u56DA\u51F0",
  sxrm_zhugeliang: "\u4EBA\u4E5F\u795E\u4E5F",
  sxrm_jiahua: "\u62D4\u5251\u56DB\u987E",
  sxrm_zhaoyun: "\u5750\u6536\u6E14\u5229",
  sxrm_caoren: "\u575A\u58F3\u4E4B\u868C",
  sxrm_guanyu: "\u56DB\u6D77\u4EF0\u9F3B\u606F",
  sxrm_guanyinping: "\u5929\u9A84\u864E\u5973",
  sxrm_yujin: "\u7ACB\u5730\u6210\u4F5B",
  sxrm_mifang: "\u8D1F\u8346\u4E4B\u81E3",
  sxrm_liufeng: "\u4E0D\u52A8\u5982\u5C71",
  sxrm_luxun: "\u5B7A\u5B50\u4E3A\u5C06",
  sxrm_lvmeng: "\u75C5\u5165\u818F\u8093",
  sxrm_pangde: "\u72C2\u5F92",
  sxrm_yanwen: "\u571F\u9E21\u74E6\u72AC",
  sxrm_caocao: "\u4E00\u76EE\u7AA5\u4E5D\u5DDE",
  sxrm_liubei: "\u6F5C\u9690\u6CE2\u6D9B",
  sxrm_jianggan: "\u820C\u9501\u5343\u5E06",
  sxrm_huatuo: "\u4E0A\u533B\u533B\u56FD",
  sxrm_lvboshe: "\u78A7\u8840\u4E1C\u6D41",
  sxrm_fuhuanghou: "\u767D\u7EEB\u853D\u6708",
  sxrm_xunyu: "\u672B\u8DEF\u89C1\u7591",
  sxrm_caopi: "\u5144\u53CB\u5F1F\u606D",
  sxrm_wanghou: "\u4E00\u5200\u65A9\u8BAB"
};
const characterIntro = {
  sxrm_wanghou: "\u738B\u5795\u662F\u7F57\u8D2F\u4E2D\u521B\u4F5C\u7684\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u53CA\u5176\u884D\u751F\u4F5C\u54C1\u4E2D\u7684\u89D2\u8272\uFF0C\u4E8E\u5C0F\u8BF4\u7B2C\u5341\u4E03\u56DE\u767B\u573A\uFF0C\u4E3A\u66F9\u64CD\u5F81\u8BA8\u8881\u672F\u65F6\u7BA1\u7CAE\u5B98\u4EFB\u5CFB\u90E8\u4E0B\u4ED3\u5B98\uFF0C\u540E\u88AB\u66F9\u64CD\u51A4\u6740\u3002\u4EBA\u540D\u4E0D\u89C1\u4E8E\u6B63\u53F2\u8BB0\u8F7D\uFF0C\u4E8B\u4EF6\u539F\u578B\u6E90\u4E8E\u300A\u4E09\u56FD\u5FD7\u300B\u88F4\u677E\u4E4B\u6CE8\u5F15\u7684\u300A\u66F9\u7792\u4F20\u300B\u3002",
  sxrm_caocao: "&ensp;\u201C\u5C06\u519B\uFF0C\u9B4F\u738B\u9080\u4F60\u53BB\u56DE\u5FC6\u4E2D\u4E00\u53D9\u3002\u201D&ensp;<br>\u201C\u773C\u89C1\u672A\u5FC5\u4E3A\u771F\uFF0C\u8BF7\u52A1\u5FC5\u4FDD\u6301\u6E05\u9192\u3002\u201D",
  sxrm_guanyu: "&ensp;\u201C\u66F9\u5B5F\u5FB7\uFF0C\u91CD\u9022\u4E4B\u671F\u6307\u65E5\u53EF\u5F85\u3002\u201D&ensp;<br>\u201C\u5F7C\u65F6\u5F53\u4E0E\u541B\u5171\u8BDD\u6B64\u9014\u4E4B\u5BB5\u5C0F\u2014\u2014\u2014\u2014\u541B\u4EA6\u5C45\u6B64\u3002\u201D",
  sxrm_zhouyu: "&ensp;\u201C\u6068\u5176\u8BC8\uFF0C\u6068\u5176\u9EE0\uFF0C\u6068\u5176\u72E1\uFF0C\u6068\u5176\u5978\uFF0C\u201D&ensp;<br>\u201C\u6068\u5176...\u4E0D\u4E3A\u543E\u6240\u7528\u3002\u201D",
  sxrm_jiahua: "\u8D3E\u534E\uFF0C\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u7684\u865A\u6784\u4EBA\u7269\uFF0C\u5434\u56FD\u5927\u5E1D\u5B59\u6743\u90E8\u5C06\uFF0C\u5728\u4EAC\u5267\u300A\u7518\u9732\u5BFA\u300B\u4E2D\u5199\u4F5C\u8D3E\u5316\u3002\u8BE5\u89D2\u8272\u521D\u6B21\u767B\u573A\u4E8E\u5C0F\u8BF4\u7B2C\u4E94\u5341\u4E09\u56DE\uFF0C\u6301\u65B9\u5929\u753B\u621F\u4E0E\u5B8B\u8C26\u5171\u540C\u62A4\u536B\u5B59\u6743\u653B\u6253\u5408\u80A5\uFF0C\u4EA4\u6218\u4E2D\u5175\u5668\u88AB\u4E50\u8FDB\u65A9\u65AD\uFF1B\u540E\u5949\u547D\u7387\u4E09\u767E\u5200\u65A7\u624B\u57CB\u4F0F\u4E8E\u7518\u9732\u5BFA\u957F\u5ECA\uFF0C\u6B32\u5728\u5434\u56FD\u592A\u4E0D\u6EE1\u5218\u5907\u65F6\u64D2\u6740\u4E4B\uFF0C\u540E\u6B64\u8BA1\u88AB\u8BC6\u7834\uFF0C\u5728\u6C11\u95F4\u884D\u751F\u51FA\u201C\u7518\u9732\u5BFA\u7684\u4F0F\u5175\u2014\u2014\u5047\u8BDD\uFF08\u8D3E\u534E\uFF09\u201D\u7684\u8C1A\u8BED\u3002"
};
const characterFilters = {};
const dynamicTranslates = {
  sxrmdancui(player, skill) {
    const bool = player.getStorage(skill, false);
    let type = !bool ? get.poptip("sxrm_qidingSkill") : "\u9501\u5B9A\u6280";
    let forced = !bool ? "\u53EF\u4EE5" : "\u987B";
    return `${type}\u3002\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60${forced}\u5F03\u7F6E\u4E24\u5F20\u724C\uFF08\u65E0\u724C\u5219\u4E0D\u5F03\uFF0C\u4E0D\u8DB3\u5219\u5168\u5F03\uFF09\uFF0C\u4EE4\u6B64\u4F24\u5BB3+1\u3002`;
  },
  sxrmqishi(player, skill) {
    const bool = player.getStorage(skill, false);
    let type = !bool ? get.poptip("sxrm_qidingSkill") : "\u9501\u5B9A\u6280";
    let forced = !bool ? "\u53EF\u4EE5" : "";
    return `${type}\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60${forced}\u83B7\u5F97\u672C\u56DE\u5408\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u5F03\u724C\u5806\u7684\u81F3\u591A\u4E94\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u8DF3\u8FC7\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u3002`;
  },
  sxrmbiyi(player, skill) {
    const storage = player.storage[skill];
    const skills2 = player.getStorage("sxrmbiyi_skill");
    let yang = skills2.length ? `${skills2.map((skill2) => get.poptip(skill2)).join("\u3001")}` : "\u65E0\u6280\u80FD", yin = `${get.poptip("xiaoji")}`;
    if (storage) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u4F60\u89C6\u4E3A\u62E5\u6709\uFF1A", end = "\u3002\u5F53\u4F60\u53D1\u52A8\u5F53\u524D\u5206\u652F\u7684\u5BF9\u5E94\u6280\u80FD\u65F6\uFF0C\u5207\u6362\u672C\u6280\u80FD\u72B6\u6001\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  sxrmcongfeng(player, skill) {
    const bool = player.getStorage(skill, false);
    let yang = "\u4E0E\u4F7F\u7528\u8005\u5404\u6478\u4E00\u5F20\u724C", yin = "\u5F03\u7F6E\u4F7F\u7528\u8005\u4E24\u5F20\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u4F60\u4F7F\u7528\u724C\u6216\u6210\u4E3A\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  sxrmweiwo_rende(player, skill) {
    const targets = player.getStorage(skill);
    let info = lib.translate[`${skill}_info`];
    if (!(targets == null ? void 0 : targets.length)) {
      return info;
    }
    let str = `${get.translation(targets)}${targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}`;
    return info.replace("\u5176\u4ED6\u89D2\u8272", str);
  },
  sxrmweiwo_qingnang(player, skill) {
    const targets = player.getStorage(skill);
    let info = lib.translate[`${skill}_info`];
    if (!(targets == null ? void 0 : targets.length)) {
      return info;
    }
    let str = `${get.translation(targets)}${targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}`;
    return info.replace("\u4E00\u540D\u89D2\u8272", str);
  },
  sxrmweiwo_longyin(player, skill) {
    const targets = player.getStorage(skill);
    let info = lib.translate[`${skill}_info`];
    if (!(targets == null ? void 0 : targets.length)) {
      return info;
    }
    let str = `${get.translation(targets)}${targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}`;
    return info.replace("\u4E00\u540D\u89D2\u8272", str);
  }
};
const voices = {
  "#sxrmqingjun1": "\u5C0F\u963F\u7792\uFF0C\u53D4\u7236\u4ECA\u5929\u5B9A\u8981\u597D\u597D\u62DB\u5F85\u4F60\u3002",
  "#sxrmqingjun2": "\u53A8\u5200\u5229\u3001\u956C\u91DC\u6CB8\uFF0C\u70F9\u732A\u5BB0\u7F8A\uFF0C\u5F85\u8001\u592B\u6253\u9152\u800C\u5F52\uFF01\u563F\u563F\u563F\uFF01",
  "#sxrm_lvboshe:die": "\u6211\u672A\u5C3D\u5730\u4E3B\u4E4B\u8C0A\uFF0C\u5C0F\u963F\u7792\u4F55\u6545\u6025\u884C\uFF1F\u554A\uFF01",
  "#sxrmchengbian1": "\u5F85\u543E\u817E\u4E8E\u4E5D\u5929\uFF0C\u5FC5\u4E0E\u516C\u4E00\u4E89\u5929\u4E0B\u3002",
  "#sxrmchengbian2": "\u5907\u6709\u4E0D\u6320\u4E4B\u5FD7\uFF0C\u5C82\u7518\u4E3A\u516C\u6240\u8BA5\u3002",
  "#sxrm_liubei:die": "\u516C\u65E9\u5DF2\u77E5\u5907\uFF0C\u4ECA\u53C8\u4F55\u6545\u518D\u7591\u3002",
  "#sxrmmitu1": "\u5BAB\u95F1\u5BC6\u5BC6\u8C0B\uFF0C\u6697\u5BA4\u7A83\u7A83\u8BED\u3002",
  "#sxrmmitu2": "\u6B64\u8D3C\u5982\u82E5\u4E0D\u6B7B\uFF0C\u7236\u4EB2\u5982\u4F55\u6267\u638C\u671D\u5802\u3002",
  "#sxrmqianliu1": "\u6C5D\u53EF\u533F\u4E8E\u671D\u5802\uFF0C\u5F85\u65F6\u800C\u8D77\u4E4B\u3002",
  "#sxrmqianliu2": "\u671D\u91CE\u6697\u6D41\u6E10\u8D77\uFF0C\u66F9\u8D3C\u5982\u4F55\u5F97\u8131\uFF1F",
  "#sxrm_fuhuanghou:die": "\u66F9\u8D3C\u7591\u5FC3\u751A\u91CD\u2026\u751A\u91CD\u2026\u2026",
  "#sxrmmiehai1": "\u543E\u6B32\u77E5\u5929\u4E0B\u4E4B\u75BE\uFF0C\u5F53\u4ECE\u6743\u81E3\u59CB\u3002",
  "#sxrmmiehai2": "\u543E\u6709\u4E00\u6CD5\uFF0C\u53EF\u7EDD\u4E1E\u76F8\u767E\u822C\u75BE\u75DB\u3002",
  "#sxrm_huatuo:die": "\u7591\u60A3\u4E0D\u9664\uFF0C\u6C5D\u65E0\u836F\u53EF\u533B\u3002",
  "#sxrmkuxin1": "\u4E07\u5C71\u7EC8\u5C3D\uFF0C\u4E07\u6C34\u7EC8\u7AED\uFF0C\u4E07\u4E16\u9752\u53F2\uFF0C\u7EC8\u4ED8\u5317\u9099! ",
  "#sxrmkuxin2": "\u5FF5\u5B64\u5C11\u65F6\u4EA6\u4EE5\u58EE\u5FC3\u5165\u4E16\uFF0C\u800C\u4ECA\u7A7A\u4F59\u6B64\u67AF\u5FC3\u3002",
  "#sxrmsigu1": "\u53F9\u8BF8\u541B\u5148\u5B64\u800C\u6B7B\uFF0C\u7136\u5B64\u5148\u8BF8\u541B\u800C\u51CB\u2026\u2026",
  "#sxrmsigu2": "\u5F80\u6614\u901D\u8005\u5982\u65AF\uFF0C\u68A6\u91CC\u7EB7\u81F3\u6C93\u6765! ",
  "#zhichi_sxrm_caocao1": "\u6614\u5B64\u4EE5\u4E0D\u7591\u5F85\u516C\u53F0\uFF0C\u6545\u62DB\u65E0\u5984\u4E4B\u7978\u3002",
  "#reganglie_sxrm_caocao1": "\u5143\u8BA9\u82E5\u7EC8\u65E0\u6127\u4E8E\u5B64\uFF0C\u4F55\u987B\u7A83\u6C49\u5B98\u4E4B\u5ACC\uFF1F",
  "#refankui_sxrm_caocao1": "\u5B64\u5C1D\u68A6\u4E09\u9A6C\u540C\u69FD\u800C\u98DF\u4E4B\uFF0C\u4EF2\u8FBE\u53EF\u89E3\u4F55\u610F\uFF1F",
  "#reyiji_sxrm_caocao1": "\u5949\u5B5D\u4E4B\u8BA1\uFF0C\u6210\u5219\u6210\u77E3\uFF0C\u8D25\u5219\u5B64\u4E07\u52AB\u4E0D\u590D\uFF01",
  "#oljieming_sxrm_caocao1": "\u5B64\u4E0E\u6587\u82E5\u540C\u8DEF\u800C\u6765\uFF0C\u5948\u4F55\u541B\u7ADF\u5F03\u5B64\u5148\u53BB\uFF01",
  "#fangzhu_sxrm_caocao1": "\u5B50\u6853\u6052\u4EE5\u4F2A\u5FC3\u5BF9\u5B64\uFF0C\u5B64\u77E5\u6B64\u4EA6\u4E3A\u8BDA\u4E5F\uFF01",
  "#shibei_sxrm_caocao1": "\u516C\u4E0E\u5F92\u8A00\u5C3D\u5FE0\u4E8E\u5317\uFF0C\u4E0D\u8FC7\u5782\u6B7B\u4EE5\u640F\u5B64\u601C\u8033\uFF01",
  "#rechengxiang_sxrm_caocao1": "\u4ED3\u8212\u5C1A\u5E7C\u4FBF\u7834\u8863\u853D\u5B64\uFF0C\u53CA\u957F\u53C8\u5C06\u4F55\u4E3A\uFF1F",
  "#zhiyu_sxrm_caocao1": "\u516C\u8FBE\u4E0E\u5B64\u5E10\u4E2D\u79D8\u7B56\uFF0C\u5C82\u6B32\u4F20\u4E4B\u540E\u4E16\uFF1F",
  "#jilei_sxrm_caocao1": "\u5FB7\u7956\u6B32\u5047\u5B64\u4EE5\u663E\u5176\u624D\uFF0C\u5B64\u5C82\u4F1A\u4EE4\u4E4B\u5982\u613F\uFF1F",
  "#benyu_sxrm_caocao1": "\u4EF2\u5FB7\u6709\u6367\u65E5\u4E4B\u5146\uFF0C\u80FD\u6210\u5927\u4E1A\uFF0C\u4F55\u7518\u5C48\u8EAB\u4E8B\u5B64\uFF1F",
  "#chouce_sxrm_caocao1": "\u5FD7\u624D\u8BB8\u5B64\u5C71\u6CB3\u529F\u4E1A\uFF0C\u7136\u7ADF\u6B92\u8EAB\u8D1F\u5B64\uFF01",
  "#wuhun_sxrm_caocao1": "\u5B64\u72EC\u4E0D\u7591\u4E91\u957F\u4E4B\u5FE0\u4E49\uFF0C\u53EA\u6068\u516C\u5FE0\u4E0D\u5728\u5B64\uFF01",
  "#sxrm_caocao:die": "\u543E\u5C1D\u7591\u6709\u751F\u4E4B\u8363\uFF0C\u672A\u5C1D\u7591\u6709\u6B7B\u4E4B\u54C0\u2026\u2026"
};
const characterSort = {
  shixinrumo_yi: ["sxrm_caocao", "sxrm_liubei", "sxrm_jianggan", "sxrm_huatuo", "sxrm_lvboshe", "sxrm_fuhuanghou", "sxrm_xunyu", "sxrm_caopi", "sxrm_wanghou"],
  shixinrumo_man: ["sxrm_guanyu", "sxrm_guanyinping", "sxrm_yujin", "sxrm_mifang", "sxrm_liufeng", "sxrm_luxun", "sxrm_lvmeng", "sxrm_pangde", "sxrm_yanwen"],
  shixinrumo_chen: ["sxrm_zhouyu", "sxrm_sunshangxiang", "sxrm_zhangzhao", "sxrm_lusu", "sxrm_chen_caocao", "sxrm_zhugeliang", "sxrm_jiahua", "sxrm_zhaoyun", "sxrm_caoren"]
};
const characterSortTranslate = {
  shixinrumo_yi: "\u8680\u5FC3\u5165\u9B54\xB7\u7591",
  shixinrumo_man: "\u8680\u5FC3\u5165\u9B54\xB7\u6162",
  shixinrumo_chen: "\u8680\u5FC3\u5165\u9B54\xB7\u55D4"
};
game.import("character", function() {
  return {
    name: "sxrm",
    connect: true,
    character: { ...characters },
    characterSort: {
      sxrm: characterSort
    },
    characterSubstitute: {},
    characterFilter: { ...characterFilters },
    characterTitle: { ...characterTitles },
    dynamicTranslate: { ...dynamicTranslates },
    characterIntro: { ...characterIntro },
    card: { ...cards },
    skill: { ...skills },
    translate: { ...translates, ...voices, ...characterSortTranslate },
    pinyins: { ...pinyins }
  };
});
