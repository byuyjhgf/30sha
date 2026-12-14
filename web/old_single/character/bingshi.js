import { lib, get, ui, _status, game } from "noname";
const characters = {
  pot_heqi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["potshanxi", "potqizhou"]
  },
  pot_xiaoqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["potheyun", "potyinhui"],
    names: "\u6865|null"
  },
  pot_zhouyu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["potchiyun", "potyanhui", "potfentao", "potxiongzi"]
  },
  pot_chengpu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["potduzuo", "potbihan"]
  },
  pot_xiahouba: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["potlibing", "potpoxi"],
    names: "\u590F\u4FAF|\u9738"
  },
  pot_chenqun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["potfaen", "potdingpin"]
  },
  pot_caozhen: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["potsifeng"]
  },
  pot_lvyi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["pothuilv", "potsongyan", "potshishi"]
  },
  pot_caoshuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["potdianyi", "potshequan", "potjianzhuan"]
  },
  pot_zhangren: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["potfuan", "potyinxian"]
  },
  pot_sunchen: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["potnigu", "potlulian"]
  },
  sp_zhonghui: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["mbsizi", "mbxiezhi", "mbyunan", "mbkechang"],
    isZhugong: true,
    clans: ["\u988D\u5DDD\u949F\u6C0F"],
    doubleGroup: ["wei", "qun"]
  },
  pot_zanghong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["pot_liezhi", "pot_jugu"]
  },
  pot_chenjiao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["potqingyan", "potceduan"]
  },
  pot_chendao: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["potwanglie", "pothongyi"]
  },
  pot_dengai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["pottuntian", "potzaoxian", "potjixi"]
  },
  pot_huanjie: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["potgongmou", "potzhengshuo"]
  },
  pot_xinxianying: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["potjiejie", "potqingshi"]
  },
  mb_chenzhi: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["mbquanchong", "mbrenxing"]
  },
  pot_lusu: {
    sex: "male",
    hp: 3,
    group: "wu",
    skills: ["pothaoshi", "potdimeng"]
  },
  mb_sunjun: {
    sex: "male",
    hp: 3,
    group: "wu",
    skills: ["mbxiongtu", "mbxianshuai"]
  },
  pot_weiyan: {
    hp: 4,
    sex: "male",
    group: "shu",
    skills: ["potzhongao", "potzhuangshi", "potyinzhan"]
  },
  mb_zhangyan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mbfeijing", "mbxiaoge"]
  },
  guoyuan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["mbqingdao", "mbxiugeng", "mbchenshe"]
  },
  mb_huangzu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mbchizhang", "mbduanyang"]
  },
  mb_tianfeng: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["mbganggeng", "mbsijian"]
  },
  mb_luyusheng: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["mbrunwei", "mbshuanghuai"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  mb_yanghong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["mbjianji", "mbyuanmo"]
  },
  mb_xiahoushang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["mbtanfeng"],
    dieAudios: ["tw_xiahoushang"],
    img: "image/character/tw_xiahoushang.jpg",
    names: "\u590F\u4FAF|\u5C1A"
  },
  sunsh\u00E1o: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["mbganjue", "mbzhuji"]
  },
  //跟孙邵拼音字母相同了
  pangxi: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["mbxuye", "mbkuangxiang"]
  },
  pot_yuji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["potfuji", "potdaozhuan"]
  },
  pot_lougui: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["potguansha", "potjiyu"]
  },
  pot_dongzhao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["spmiaolve", "spyingjia"],
    dieAudios: ["tw_dongzhao"]
  },
  pot_taishici: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["pothanzhan", "potzhanlie", "potzhenfeng"],
    names: "\u592A\u53F2|\u6148"
  }
};
const cards = {};
const pinyins = {};
const skills = {
  //potential--潜在, 潜力, 可能, 电位, 潜能, 势
  //势贺齐
  potshanxi: {
    audio: 4,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards("h", (card) => card.hasGaintag("potshanxi_tag"));
    },
    filterTarget(card, player, target) {
      return !player.getStorage("potshanxi_used").includes(target) && player.canUse(card, target);
    },
    filterCard(card) {
      return card.hasGaintag("potshanxi_tag");
    },
    position: "h",
    check(card) {
      return 114514 - get.value(card);
    },
    viewAs: {
      name: "juedou"
    },
    async precontent(event, trigger, player) {
      const target = event.result.targets[0];
      player.addTempSkill("potshanxi_used", "phaseAnyAfter");
      player.markAuto("potshanxi_used", [target]);
    },
    ai: {
      combo: "potqizhou",
      order: 6,
      result: {
        player: 1,
        target: -1
      }
    },
    subSkill: {
      used: { charlotte: true, onremove: true },
      tag: {
        charlotte: true,
        silent: true,
        popup: false,
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return player.hasCards("h", (card) => card.hasGaintag("potshanxi_tag"));
        },
        async content(event, trigger, player) {
          const cards2 = player.getCards("h", (card) => card.hasGaintag("potshanxi_tag"));
          if (cards2.length) {
            await player.loseToDiscardpile({ cards: cards2 });
          }
        }
      }
    }
  },
  potqizhou: {
    audio: 2,
    init(player, skill) {
      game.addGlobalSkill("potshanxi_tag");
    },
    trigger: {
      player: ["addJudgeAfter", "equipAfter"]
    },
    filter(event, player) {
      return game.hasPlayer((current) => current.hasCards("h"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: `\u5C06\u4E00\u540D\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\u6807\u8BB0\u4E3A\u5E94\u673A\u724C`,
        filterTarget(card, player2, target) {
          return target.hasCards("h");
        },
        ai(target) {
          const player2 = get.player();
          return get.effect(target, { name: "guohe_copy", position: "h" }, player2, player2) * (target.countCards("h") - target.countCards("h", (card) => card.hasGaintag("potshanxi_tag")));
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      const result = await player.choosePlayerCard({
        prompt: `\u5C06${get.translation(target)}\u7684\u4E00\u5F20\u624B\u724C\u6807\u8BB0\u4E3A\u5E94\u673A\u724C`,
        target,
        forced: true,
        position: "h",
        ai(button) {
          const { player: player2, target: target2 } = get.event();
          if (player2 == target2 && button.link.name == "sha") {
            return 1;
          }
          return 1 + Math.random();
        }
      }).set("target", target).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const cards2 = result.links;
        target.addGaintag(cards2, "potshanxi_tag");
        if (get.name(cards2[0]) == "sha") {
          player.when({ player: "potqizhouAfter" }).filter((evt) => evt != event).step(async (event2, trigger2, player2) => {
            await player2.draw({ num: 2, gaintag: ["potshanxi_tag"] });
          });
        }
      }
    },
    locked: false,
    //应机牌仅对自己可见所以只给自己加个ai
    mod: {
      aiOrder(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("potshanxi_tag")) {
          return num + 0.1;
        }
      },
      aiValue(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("potshanxi_tag")) {
          return num / 114514;
        }
      },
      aiUseful() {
        return lib.skill.potqizhou.mod.aiValue.apply(this, arguments);
      }
    },
    group: "potqizhou_draw",
    subSkill: {
      draw: {
        audio: "potqizhou",
        forced: true,
        locked: false,
        trigger: { player: "phaseDrawBegin2" },
        filter(event, player) {
          return !event.numFixed;
        },
        async content(event, trigger, player) {
          await player.draw({ num: 2, gaintag: ["potshanxi_tag"] });
        }
      }
    }
  },
  //势小乔
  potheyun: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      const skills2 = player.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        const dizhuSkill = ["\u98DE\u626C", "\u8DCB\u6248", "\u6043\u5F3A", "\u6BB7\u5BCC"];
        const t = lib.translate[skill];
        if (dizhuSkill.includes(t)) {
          return true;
        }
        return info && !info.charlotte;
      });
      return skills2.length && game.hasPlayer((current) => get.info("potheyun").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      const skills2 = player.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        const dizhuSkill = ["\u98DE\u626C", "\u8DCB\u6248", "\u6043\u5F3A", "\u6BB7\u5BCC"];
        const t = lib.translate[skill];
        if (dizhuSkill.includes(t)) {
          return true;
        }
        return info && !info.charlotte;
      });
      return target.getSkills(null, false, false).containsSome(...skills2);
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.target;
      const skills2 = player.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        const dizhuSkill = ["\u98DE\u626C", "\u8DCB\u6248", "\u6043\u5F3A", "\u6BB7\u5BCC"];
        const t = lib.translate[skill];
        if (dizhuSkill.includes(t)) {
          return true;
        }
        return info && !info.charlotte;
      });
      const list = [];
      for (const skill of skills2) {
        list.push([skill, `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010` + get.translation(skill) + "\u3011</div><div>" + lib.translate[skill + "_info"] + "</div></div>"]);
      }
      const result = skills2.length > 1 ? await player.chooseButton({
        createDialog: ["\u5408\u97F5\uFF1A\u8BF7\u5931\u53BB\u4E00\u4E2A\u6280\u80FD", [list, "textbutton"]],
        forced: true,
        ai(button) {
          var _a2, _b, _c;
          const player2 = get.player();
          if ((_b = (_a2 = player2.additionalSkills) == null ? void 0 : _a2.potyinhui) == null ? void 0 : _b.includes(button.link)) return 10 + Math.random();
          if ((_c = get.info(button.link).ai) == null ? void 0 : _c.neg) return 100 + Math.random();
          return 1 + Math.random();
        }
      }).forResult() : { bool: true, links: skills2 };
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const skills3 = result.links;
        await player.removeSkills(skills3);
        await target.draw({ num: 2 });
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          const skills2 = player.getSkills(null, false, false).filter((skill) => {
            const info = get.info(skill);
            const dizhuSkill = ["\u98DE\u626C", "\u8DCB\u6248", "\u6043\u5F3A", "\u6BB7\u5BCC"];
            const t = lib.translate[skill];
            if (dizhuSkill.includes(t)) return true;
            return info && !info.charlotte;
          });
          return skills2.some((skill) => {
            var _a, _b, _c;
            if ((_b = (_a = player.additionalSkills) == null ? void 0 : _a.potyinhui) == null ? void 0 : _b.includes(skill)) return true;
            return (_c = get.info(skill).ai) == null ? void 0 : _c.neg;
          }) ? 1 : -1;
        },
        target: 1
      }
    }
  },
  potyinhui: {
    audio: 12,
    keepSkill: true,
    logAudio: (index) => typeof index == "number" ? `potyinhui${index}.mp3` : 2,
    trigger: { global: "roundStart" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        if (target === player) return false;
        return target.getSkills(null, false, false).filter((skill) => {
          if (player.hasSkill(skill)) return false;
          const info = get.info(skill);
          const dizhuSkill = ["\u98DE\u626C", "\u8DCB\u6248", "\u6043\u5F3A", "\u6BB7\u5BCC"];
          const t = lib.translate[skill];
          if (dizhuSkill.includes(t)) {
            return true;
          }
          return info && !info.charlotte;
        }).length > 0;
      });
    },
    //参考朱佩兰
    refreshSkill(player, skills2) {
      if (typeof skills2 === "string") skills2 = [skills2];
      Object.keys(player.storage).filter((i) => skills2.some((skill) => i.startsWith(skill))).forEach((storage) => delete player.storage[storage]);
      const suffixs = ["used", "round", "block", "blocker"];
      for (const skill of skills2) {
        const info = get.info(skill);
        if (info.usable !== void 0) {
          if (typeof player.getStat("triggerSkill")[skill] == "number" && player.getStat("triggerSkill")[skill] >= 1) {
            delete player.getStat("triggerSkill")[skill];
          }
          if (typeof player.getStat("skill")[skill] == "number" && player.getStat("skill")[skill] >= 1) {
            delete player.getStat("skill")[skill];
          }
        }
        if (info.round && player.storage[skill + "_roundcount"]) {
          delete player.storage[skill + "_roundcount"];
        }
        if (player.storage[`temp_ban_${skill}`]) {
          delete player.storage[`temp_ban_${skill}`];
        }
        if (player.awakenedSkills.includes(skill)) {
          player.restoreSkill(skill);
        }
        for (const suffix of suffixs) {
          if (player.hasSkill(skill + "_" + suffix)) {
            player.removeSkill(skill + "_" + suffix);
          }
        }
      }
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          if (target === player2) return false;
          return target.getSkills(null, false, false).filter((skill) => {
            if (player2.hasSkill(skill)) return false;
            const info = get.info(skill);
            const dizhuSkill = ["\u98DE\u626C", "\u8DCB\u6248", "\u6043\u5F3A", "\u6BB7\u5BCC"];
            const t = lib.translate[skill];
            if (dizhuSkill.includes(t)) {
              return true;
            }
            return info && !info.charlotte;
          }).length > 0;
        },
        ai(target) {
          const { player: player2, filterTarget } = get.event();
          const targets = game.filterPlayer((target2) => filterTarget(null, player2, target2));
          return Math.max(
            ...targets.map((target2) => {
              const skills2 = target2.getSkills(null, false, false).filter((skill) => {
                if (player2.hasSkill(skill)) return false;
                const info = get.info(skill);
                const dizhuSkill = ["\u98DE\u626C", "\u8DCB\u6248", "\u6043\u5F3A", "\u6BB7\u5BCC"];
                const t = lib.translate[skill];
                if (dizhuSkill.includes(t)) {
                  return true;
                }
                return info && !info.charlotte;
              });
              return Math.max(...skills2.map((skill) => get.skillRank(skill)));
            })
          );
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      const target = event.targets[0];
      if ((_b = (_a = player.additionalSkills) == null ? void 0 : _a[event.name]) == null ? void 0 : _b.length) {
        get.info("potyinhui").refreshSkill(player, player.additionalSkills[event.name]);
        await player.removeAdditionalSkills(event.name);
      }
      const skills2 = target.getSkills(null, false, false).removeArray(player.getSkills(null, false, false)).filter((skill) => {
        const info = get.info(skill);
        const dizhuSkill = ["\u98DE\u626C", "\u8DCB\u6248", "\u6043\u5F3A", "\u6BB7\u5BCC"];
        const t = lib.translate[skill];
        if (dizhuSkill.includes(t)) {
          return true;
        }
        return info && !info.charlotte;
      });
      if (skills2.length) {
        const list = [];
        for (let skill of skills2) {
          if (skill == "bahu") skill = "jsrgbahu";
          if (skill == "feiyang") skill = "jsrgfeiyang";
          list.push([skill, `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010` + get.translation(skill) + "\u3011</div><div>" + lib.translate[skill + "_info"] + "</div></div>"]);
        }
        const result = skills2.length > 1 ? await player.chooseButton({
          createDialog: ["\u97F3\u6D04\uFF1A\u8BF7\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD", [list, "textbutton"]],
          forced: true,
          ai(button) {
            const info = get.info(button.link);
            if (!info || info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
              return 0;
            }
            return 1 + Math.random();
          }
        }).forResult() : { bool: true, links: skills2 };
        if ((result == null ? void 0 : result.bool) && ((_c = result.links) == null ? void 0 : _c.length)) {
          const skill = result.links[0];
          get.info("potyinhui").refreshSkill(player, skill);
          await player.addAdditionalSkills(event.name, skill, true);
          game.broadcastAll((skill2) => {
            const skills3 = [skill2];
            game.expandSkills(skills3);
            for (const i of skills3) {
              const info = get.info(i);
              if (!info) {
                continue;
              }
              if (!info.audioname2) {
                info.audioname2 = {};
              }
              info.audioname2.pot_xiaoqiao = "potyinhui_audio";
            }
          }, skill);
        }
      }
    },
    subSkill: {
      audio: {
        get audio() {
          const list = [];
          for (let i = 3; i <= 12; i++) {
            list.push(`potyinhui${i}.mp3`);
          }
          return list;
        }
      }
    }
  },
  //势周瑜
  potchiyun: {
    audio: 2,
    audioname2: {
      pot_zhouyu_shadow: "potchiyun_pot_zhouyu_shadow"
    },
    logAudio2: {
      pot_zhouyu_shadow: (event, player) => "potchiyun_pot_zhouyu_shadow" + (player.storage.potchiyun1 ? get.rand(3, 4) : get.rand(1, 2)) + ".mp3"
    },
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a, _b;
      if (!player.countCards("h")) {
        return false;
      }
      if ((player.storage.potchiyun1 || player.storage.potchiyun2) && player != _status.currentPhase) {
        return false;
      }
      return ((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length) && lib.phaseName.some((phase) => {
        return player.getHistory("gain", (evt) => evt.getParent(phase) === event.getParent(phase)).map((evt) => event.name == "gain" ? evt : evt.getParent()).indexOf(event) === 0;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u70BD\u6C84\uFF1A\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EFB\u610F\u5F20\u624B\u724C",
        filterCard: true,
        selectCard: [1, Infinity],
        filterTarget: lib.filter.notMe,
        position: "h",
        complexCard: true,
        ai1(card) {
          var _a;
          if ((_a = ui.selected.cards) == null ? void 0 : _a.length) {
            return 0;
          }
          return 8 - get.value(card);
        },
        ai2(target) {
          const player2 = get.player();
          if (player2.storage.potchiyun1 && game.hasPlayer((current) => get.attitude(player2, current) > 0 && player2 != current)) {
            return get.attitude(player2, target);
          } else {
            return -get.attitude(player2, target);
          }
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        cards: cards2,
        targets: [target]
      } = event;
      const colors = cards2.map((card) => get.color(card)).unique();
      await player.give(cards2, target);
      const list = [], choiceList = ["\u5C55\u793A\u6240\u6709" + get.translation(colors) + "\u624B\u724C\u5E76\u53D7\u5230\u6765\u81EA" + get.translation(player) + "\u76841\u70B9\u706B\u7130\u4F24\u5BB3", "\u4EE4" + get.translation(player) + "\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u8FDB\u5165\u8FDE\u73AF\u72B6\u6001"];
      if (target.hasCards("h", (card) => colors.includes(get.color(card))) && !player.storage[event.name + "1"]) {
        list.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = `<span style="opacity:0.5">` + choiceList[0] + "</span>";
      }
      if (!player.storage[event.name + "2"]) {
        list.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">` + choiceList[1] + "</span>";
      }
      if (!list.length) {
        return;
      }
      const result = list.length > 1 ? await target.chooseControl(list).set("choiceList", choiceList).set("prompt", "\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => {
        const { player: player2, target: target2 } = get.event();
        if (get.damageEffect(player2, target2, target2, "fire") > 0) {
          return "\u9009\u9879\u4E00";
        }
        return "\u9009\u9879\u4E8C";
      }).set("target", player).forResult() : { control: list[0] };
      if (typeof (result == null ? void 0 : result.control) == "string") {
        if (result.control == "\u9009\u9879\u4E00") {
          await target.showCards(
            target.getCards("h", (card) => colors.includes(get.color(card))),
            `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`
          );
          await target.damage("fire");
        } else {
          target.line(player);
          await player.draw({ num: 2 });
          await target.link(true);
        }
      }
    },
    subSkill: {
      pot_zhouyu_shadow: { audio: 4 }
    }
  },
  potyanhui: {
    audio: 6,
    audioname: ["pot_zhouyu_shadow"],
    logAudio: (player, indexedData) => "potyanhui" + (lib.skill.potyanhui.audioname.includes(player.skin.name) ? "_pot_zhouyu_shadow" : "") + (indexedData ? indexedData : get.rand(1, 2)) + ".mp3",
    popup: false,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      var _a;
      if ((player.storage.potyanhui1 || player.storage.potyanhui2) && player != _status.currentPhase) {
        return false;
      }
      return ((_a = event.targets) == null ? void 0 : _a.some((target) => target.hasCards("h"))) && event.isFirstTarget;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u7130\u6D04\uFF1A\u5C55\u793A\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C",
        filterTarget(card, player2, target) {
          var _a;
          return (_a = get.event().targets) == null ? void 0 : _a.includes(target);
        },
        ai(target) {
          return -get.attitude(get.player(), target);
        }
      }).set(
        "targets",
        trigger.targets.filter((target) => target.hasCards("h"))
      ).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      if (!target.hasCards("h")) {
        return;
      }
      player.logSkill(event.name, [target], null, null, [player]);
      const result = await player.choosePlayerCard({
        forced: true,
        position: "h",
        prompt: `\u5C55\u793A${get.translation(target)}\u7684\u4E00\u5F20\u624B\u724C`,
        target
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const cards2 = result.links;
        const shown = game.getGlobalHistory("everything", (evt) => {
          var _a2;
          return evt.name == "showCards" && ((_a2 = evt.cards) == null ? void 0 : _a2.length) > 0;
        }).map((evt) => evt.cards).flat();
        await target.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
        if (shown.includes(cards2[0])) {
          await target.modedDiscard({ cards: cards2, discarder: player });
        }
      }
      if (!player.hasSkill(event.name + "_used")) {
        player.addTempSkill("potyanhui_used", "phaseAnyAfter");
        player.when({ global: "phaseAnyEnd" }).step(async (event2, trigger2, player2) => {
          var _a2;
          const bool1 = game.hasPlayer((current) => {
            return current.hasHistory("lose", (evt) => evt.type == "discard" && evt.getParent(2).name == "potyanhui" && evt.getParent(trigger2.name) == event2.getParent(trigger2.name));
          }) && !player2.storage.potyanhui1, bool2 = game.hasPlayer2((current) => {
            return game.hasGlobalHistory("everything", (evt) => {
              var _a3;
              return evt.name == "showCards" && ((_a3 = evt.cards) == null ? void 0 : _a3.length) > 0 && evt.player == current;
            });
          }) && !player2.storage.potyanhui2;
          if (!bool1 && !bool2) {
            return;
          }
          const num = game.countPlayer2((current) => {
            return game.hasGlobalHistory("everything", (evt) => {
              var _a3;
              return evt.name == "showCards" && ((_a3 = evt.cards) == null ? void 0 : _a3.length) > 0 && evt.player == current;
            });
          });
          const targets = game.filterPlayer((current) => {
            return current.hasHistory("lose", (evt) => evt.type == "discard" && evt.getParent(2).name == "potyanhui" && evt.getParent(trigger2.name) == event2.getParent(trigger2.name));
          });
          const result2 = await player2.chooseButtonTarget({
            createDialog: [
              "\u7130\u6D04\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
              [
                [
                  ["damage", "\u5BF9\u4E00\u540D\u672C\u9636\u6BB5\u56E0\u6B64\u5F03\u7F6E\u8FC7\u724C\u7684\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF08" + get.translation(targets) + ")"],
                  ["draw", "\u6478" + num + "\u5F20\u724C"]
                ],
                "textbutton"
              ]
            ],
            complexSelect: true,
            forced: true,
            filterButton(button) {
              const { player: player3, targets: targets2, num: num2 } = get.event();
              if (button.link == "damage") {
                return targets2.length > 0 && !player3.storage.potyanhui1;
              }
              return num2 > 0 && !player3.storage.potyanhui2;
            },
            filterTarget(card, player3, target2) {
              var _a3;
              return (_a3 = get.event().targets) == null ? void 0 : _a3.includes(target2);
            },
            selectTarget() {
              var _a3, _b;
              if (((_b = (_a3 = ui.selected.buttons) == null ? void 0 : _a3[0]) == null ? void 0 : _b.link) == "damage") {
                return 1;
              }
              return -1;
            },
            ai1(button) {
              const { player: player3, targets: targets2, num: num2 } = get.event();
              if (button.link == "draw") {
                if (player3.isPhaseUsing() && player3.needsToDiscard()) {
                  return 0;
                }
                return num2 * get.effect(player3, { name: "draw" }, player3, player3);
              }
              return Math.max(
                ...targets2.map((current) => {
                  return get.damageEffect(current, player3, player3, "fire");
                })
              );
            },
            ai2(target2) {
              const player3 = get.player();
              return get.damageEffect(target2, player3, player3, "fire");
            }
          }).set("num", num).set("targets", targets).forResult();
          if ((result2 == null ? void 0 : result2.bool) && ((_a2 = result2.links) == null ? void 0 : _a2.length)) {
            const {
              links: [link],
              targets: [target2]
            } = result2;
            if (link == "damage") {
              if (target2 == null ? void 0 : target2.isIn()) {
                player2.line(target2);
                player2.logSkill("potyanhui", [target2], null, null, [player2, get.rand(5, 6)]);
                await target2.damage("fire");
              }
            } else {
              player2.logSkill("potyanhui", null, null, null, [player2, get.rand(3, 4)]);
              await player2.draw({ num });
            }
          }
        });
      }
    },
    init(player, skill) {
      player.addSkill(skill + "_mark");
      game.countPlayer((current) => {
        const cards2 = current.getCards("h", (card) => {
          const shown = game.getGlobalHistory("everything", (evt) => {
            var _a;
            return evt.name == "showCards" && ((_a = evt.cards) == null ? void 0 : _a.length) > 0;
          }).map((evt) => evt.cards).flat();
          return shown.includes(card);
        });
        if (cards2.length) {
          current.addGaintag(cards2, skill);
        }
      });
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
      game.countPlayer((current) => current.removeGaintag(skill));
    },
    subSkill: {
      used: { charlotte: true },
      mark: {
        popup: false,
        forced: true,
        silent: true,
        charlotte: true,
        trigger: {
          global: ["showCardsAfter", "gainAfter", "loseAsyncAfter", "phaseAfter"]
        },
        filter(event, player) {
          return player == _status.currentPhase || !player.storage.potyanhui1 && !player.storage.potyanhui2;
        },
        getIndex(event, player) {
          if (event.name == "phase") {
            return game.filterPlayer();
          }
          if (event.name == "showCards") {
            return [event.player];
          }
          return game.filterPlayer((current) => {
            var _a, _b;
            if (!((_b = (_a = event.getg) == null ? void 0 : _a.call(event, current)) == null ? void 0 : _b.length)) {
              return false;
            }
            return current.hasCards("h", (card) => {
              const shown = game.getGlobalHistory("everything", (evt) => {
                var _a2;
                return evt.name == "showCards" && ((_a2 = evt.cards) == null ? void 0 : _a2.length) > 0;
              }).map((evt) => evt.cards).flat();
              return shown.includes(card);
            });
          });
        },
        async content(event, trigger, player) {
          const target = event.indexedData;
          if (trigger.name == "phase") {
            target.removeGaintag("potyanhui");
          } else if (trigger.name == "showCards") {
            const cards2 = trigger.cards;
            game.broadcastAll((cards3) => {
              cards3.forEach((card) => card.addGaintag("potyanhui"));
            }, cards2);
          } else {
            const cards2 = target.getCards("h", (card) => {
              const shown = game.getGlobalHistory("everything", (evt) => {
                var _a;
                return evt.name == "showCards" && ((_a = evt.cards) == null ? void 0 : _a.length) > 0;
              }).map((evt) => evt.cards).flat();
              return shown.includes(card);
            });
            if (cards2.length) {
              target.addGaintag(cards2, "potyanhui");
            }
          }
        }
      }
    }
  },
  potfentao: {
    audio: 2,
    forced: true,
    audioname2: {
      pot_zhouyu_shadow: "potfentao_pot_zhouyu_shadow"
    },
    logAudio2: {
      pot_zhouyu_shadow: (event, player) => "potfentao_pot_zhouyu_shadow" + (player.storage.potfentao2 ? get.rand(3, 4) : get.rand(1, 2)) + ".mp3"
    },
    trigger: { global: "damageBegin4" },
    filter(event, player) {
      if ((player.storage.potfentao1 || player.storage.potfentao2) && player != _status.currentPhase) {
        return false;
      }
      return event.hasNature("fire") && event.player.isLinked() && player != event.player;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0], bool1 = player.storage[event.name + "1"], bool2 = player.storage[event.name + "2"];
      if (bool1 && bool2) {
        return;
      }
      if (target == null ? void 0 : target.isIn()) {
        let result;
        if (bool2) {
          result = { bool: false };
        } else {
          const forced = bool1 ? true : false;
          if (bool1 && !target.hasDiscardableCards(target, "he")) {
            return;
          }
          result = target.hasDiscardableCards(target, "he") ? await target.chooseToDiscard({
            forced,
            prompt: `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u711A\u6D9B\uFF1A\u8BF7\u9009\u62E9\u5F03\u7F6E\u4E00\u534A\u724C` + (bool1 ? "" : "\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u4EE4\u672C\u6B21\u4F20\u5BFC\u4F24\u5BB3+1"),
            position: "he",
            selectCard: Math.ceil(target.countCards("he") / 2),
            ai(card) {
              const { player: player2, num } = get.event();
              if (num + 1 >= player2.getHp() + player2.hujia) {
                return 114514 - get.value(card);
              }
              return 7 - get.value(card);
            }
          }).set("num", trigger.num).forResult() : { bool: false };
        }
        if (!(result == null ? void 0 : result.bool) || !((_a = result.cards) == null ? void 0 : _a.length)) {
          if (trigger.notLink()) {
            trigger.num++;
            player.removeSkill(event.name + "_dam");
          } else {
            player.addTempSkill(event.name + "_dam");
            player.addMark(event.name + "_dam", 1, false);
            trigger.num += player.countMark(event.name + "_dam");
          }
        } else {
          target.when({ player: "damageAfter" }).filter((evt) => evt === trigger).step(async (event2, trigger2, player2) => {
            player.logSkill("potfentao", target, null, null, [event2, player]);
            await player2.link(true);
          });
        }
      }
    },
    subSkill: {
      dam: { charlotte: true, onremove: true },
      pot_zhouyu_shadow: { audio: 4 }
    }
  },
  potxiongzi: {
    audio: 4,
    logAudio(event, player, triggername, _, costResult) {
      if (costResult.cost_data == "\u4FDD\u7559\u9009\u9879\u4E8C") {
        return ["potxiongzi3.mp3", "potxiongzi4.mp3"];
      }
      return 2;
    },
    trigger: { player: "phaseZhunbeiBegin" },
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    filter(event, player) {
      return ["potchiyun", "potyanhui", "potfentao"].some((skill) => player.hasSkill(skill, null, null, false));
    },
    async cost(event, trigger, player) {
      const result = await player.chooseControl({
        controls: ["\u4FDD\u7559\u9009\u9879\u4E00", "\u4FDD\u7559\u9009\u9879\u4E8C", "cancel2"],
        prompt: get.prompt2(event.skill),
        ai() {
          return ["\u4FDD\u7559\u9009\u9879\u4E00", "\u4FDD\u7559\u9009\u9879\u4E8C"].randomGet();
        }
      }).forResult();
      if (typeof (result == null ? void 0 : result.control) == "string" && result.control != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    async content(event, trigger, player) {
      const { cost_data: link } = event;
      player.awakenSkill(event.name);
      player.changeSkin({ characterName: "pot_zhouyu" }, "pot_zhouyu_shadow");
      for (const skill of ["potchiyun", "potyanhui", "potfentao"]) {
        player.setStorage(skill + (link === "\u4FDD\u7559\u9009\u9879\u4E00" ? "2" : "1"), true, true);
      }
      await player.draw({ num: 2 });
    }
  },
  //势程普
  potduzuo: {
    audio: 2,
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a, _b;
      return ((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length) && event.getParent().name != "potduzuo";
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u9009\u62E9\u4E00\u540D\u89D2\u8272\u4EE4\u5176\u83B7\u5F97\u4E00\u5F20\u706B\u3010\u6740\u3011",
        ai(target) {
          return get.attitude(get.player(), target) * (114514 - target.countCards("h"));
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const card = get.cardPile((card2) => get.name(card2) == "sha" && get.nature(card2) == "fire");
      if (card) {
        await target.gain({ cards: [card], animate: "gain2" });
      } else {
        target.popup("\u6CA1\u55BD");
      }
    }
  },
  potbihan: {
    audio: 2,
    trigger: { global: "damageBegin3" },
    filter(event, player) {
      var _a;
      if (!event.card || event.card.name != "sha") {
        return false;
      }
      if (!((_a = event.player) == null ? void 0 : _a.isIn())) {
        return false;
      }
      return [player, event.player].some((i) => i.countCards("h") > i.getHp());
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill, trigger.player),
        prompt2: "\u5C06\u4F60\u6216\u5176\u5C06\u624B\u724C\u5F03\u81F3\u5F53\u524D\u4F53\u529B\u5E76\u4EE4\u6B64\u4F24\u5BB3-1",
        filterTarget(card, player2, target2) {
          const targetx = get.event().targetx;
          return [targetx, player2].includes(target2) && target2.countCards("h") > target2.getHp();
        },
        ai(target2) {
          const { player: player2, targetx } = get.event();
          if (get.attitude(player2, targetx) > 0 && [player2, targetx].some((i) => i.countCards("h") - i.getHp() <= 2)) {
            return get.attitude(player2, target2) * (114514 - target2.countCards("h"));
          } else {
            if (targetx.countCards("h") - targetx.getHp() >= 5) {
              return -get.attitude(player2, target2);
            }
          }
          return 0;
        }
      }).set("targetx", target).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const num = target.countCards("h") - target.getHp();
      if (target.hasDiscardableCards(target, "h")) {
        const { cards: cards2 } = await target.chooseToDiscard({ forced: true, position: "h", selectCard: num }).forResult();
        if ((cards2 == null ? void 0 : cards2.length) >= num) {
          trigger.num--;
        }
      }
    }
  },
  //势夏侯霸
  potlibing: {
    audio: 2,
    forced: true,
    trigger: { player: "useCardAfter" },
    mark: true,
    intro: {
      markcount(storage, player) {
        if (!storage) {
          return 1;
        }
        return 1 + storage;
      },
      content(storage, player) {
        const num = player.countMark("potlibing_attack");
        let str = "<li>\u653B\u51FB\u8303\u56F4+" + num;
        str += "<li>\u4F7F\u7528\u975E\u4F24\u5BB3\u724C\u7ED3\u7B97\u540E\uFF1A<br>";
        if (!storage) {
          str += "\u653B\u51FB\u8303\u56F4+1";
        } else if (typeof storage == "number" && storage == 1) {
          const num2 = 1 + player.countMark("potlibing_draw");
          str += "\u6478" + num2 + "\u5F20\u724C";
        } else if (typeof storage == "number" && storage == 2) {
          str += "\u4F7F\u7528\u4E0B\u4E00\u5F20\u4F24\u5BB3\u724C\u4F24\u5BB3+1";
        }
        return str;
      }
    },
    filter(event, player) {
      return !get.is.damageCard(event.card) || player.storage.potlibing || player.hasMark("potlibing_attack") || player.hasMark("potlibing_draw");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_attack");
      player.removeSkill(skill + "_draw");
      delete player.storage[skill];
    },
    async content(event, trigger, player) {
      if (get.is.damageCard(trigger.card)) {
        get.info(event.name).onremove(player, event.name);
        game.log(player, "\u91CD\u7F6E\u4E86\u6280\u80FD", `#g${get.translation(event.name)}`);
      } else {
        if (!player.storage[event.name]) {
          player.addSkill(event.name + "_attack");
          player.addMark(event.name + "_attack", 1, false);
          player.setStorage(event.name, 1, true);
        } else if (typeof player.storage[event.name] == "number" && player.storage[event.name] == 1) {
          const num = 1 + player.countMark(event.name + "_draw");
          await player.draw({ num });
          player.addSkill(event.name + "_draw");
          player.addMark(event.name + "_draw", 1, false);
          player.setStorage(event.name, 2, true);
        } else {
          delete player.storage[event.name];
          player.addSkill(event.name + "_dam");
          player.addMark(event.name + "_dam", 1, false);
        }
      }
      player.markSkill(event.name);
    },
    subSkill: {
      draw: { charlotte: true, onremove: true },
      attack: {
        onremove: true,
        charlotte: true,
        mod: {
          attackRange(player, num) {
            return num + player.countMark("potlibing_attack");
          }
        }
      },
      dam: {
        charlotte: true,
        mark: true,
        intro: {
          content: "\u4E0B\u4E00\u5F20\u4F24\u5BB3\u724C\u4F24\u5BB3+#"
        },
        forced: true,
        onremove: true,
        audio: "potlibing",
        trigger: { player: "useCard" },
        filter(event, player) {
          return get.is.damageCard(event.card) && player.hasMark("potlibing_dam");
        },
        async content(event, trigger, player) {
          if (typeof trigger.baseDamage != "number") {
            trigger.baseDamage = 1;
          }
          trigger.baseDamage += player.countMark(event.name);
          player.removeSkill(event.name);
        }
      }
    }
  },
  potpoxi: {
    audio: 2,
    locked: true,
    trigger: {
      player: "loseAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a, _b;
      if (event.type != "discard") {
        return false;
      }
      const evt = (_a = event.getl) == null ? void 0 : _a.call(event, player);
      return (_b = evt == null ? void 0 : evt.cards2) == null ? void 0 : _b.some((card) => card.name == "sha");
    },
    getIndex(event, player) {
      const evt = event.getl(player), cards2 = evt.cards2.filter((card) => card.name == "sha" && player.hasUseTarget(card, false, false));
      return cards2;
    },
    direct: true,
    async content(event, trigger, player) {
      const card = event.indexedData;
      if (player.hasUseTarget(card, false, false)) {
        await player.chooseUseTarget({
          card,
          forced: true,
          addCount: false,
          nodistance: true
        }).set("oncard", () => {
          const event2 = get.event();
          const targets = game.filterPlayer((current) => current.countCards("h") <= player.countCards("h"));
          event2.directHit.addArray(targets);
        }).set("logSkill", event.name);
      }
    }
  },
  //势陈群
  potfaen: {
    audio: 4,
    logAudio: () => 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      var _a;
      const history = game.getAllGlobalHistory("useCard");
      const index = history.indexOf(event);
      if (!((_a = event.player) == null ? void 0 : _a.isIn())) {
        return false;
      }
      if (index > 0) {
        return history[index - 1].player == player;
      }
      return false;
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      const list = [`\u4EE4${get.translation(target)}\u6478\u4E00\u5F20\u724C`];
      if (target.countDiscardableCards(target, "he")) {
        list.push(`\u4EE4${get.translation(target)}\u5F03\u4E00\u5F20\u724C`);
      }
      list.push("cancel2");
      const result = await player.chooseControl({
        controls: list,
        prompt: "\u6CD5\u6069\uFF1A\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879",
        ai() {
          const { player: player2, target: target2, controls } = get.event();
          if (get.attitude(player2, target2) > 0) {
            controls.remove(controls[1]);
          }
          return controls.slice(0).remove("cancel2").randomGet();
        }
      }).set("target", target).forResult();
      if (typeof (result == null ? void 0 : result.control) == "string" && result.control != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        cost_data: link,
        targets: [target]
      } = event;
      if (link == `\u4EE4${get.translation(target)}\u6478\u4E00\u5F20\u724C`) {
        await target.draw({ num: 1 });
      } else {
        if (target.countDiscardableCards(target, "he")) {
          await target.chooseToDiscard({ forced: true, position: "he" });
        }
      }
      player.addTempSkill(event.name + "_effect");
      player.markAuto(event.name + "_effect", [link == `\u4EE4${get.translation(target)}\u6478\u4E00\u5F20\u724C` ? "discard" : "draw"]);
    },
    subSkill: {
      effect: {
        audio: "potfaen",
        logAudio: () => ["potfaen3.mp3", "potfaen4.mp3"],
        charlotte: true,
        forced: true,
        onremove: true,
        firstDo: true,
        intro: {
          content(storage, player) {
            return "\u672C\u56DE\u5408\u4E0B\u4E00\u5F20\u724C\u88AB\u4F7F\u7528\u65F6\uFF0C\u4F7F\u7528\u8005\u987B" + (storage.includes("draw") ? "\u6478" : "") + (storage.includes("discard") ? "\u5F03" : "") + "\u4E00\u5F20\u724C";
          }
        },
        trigger: { global: "useCard" },
        filter(event, player) {
          var _a;
          return player.getStorage("potfaen_effect").length && ((_a = event.player) == null ? void 0 : _a.isIn());
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const {
            targets: [target]
          } = event;
          const storage = player.getStorage(event.name).slice();
          player.removeSkill(event.name);
          if (storage.includes("draw")) {
            await target.draw({ num: 1 });
          }
          if (storage.includes("discard") && target.countDiscardableCards(target, "he")) {
            await target.chooseToDiscard({ forced: true, position: "he" });
          }
        }
      }
    }
  },
  potdingpin: {
    audio: 2,
    round: 1,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return game.hasPlayer((current) => current.hasHistory("lose", (evt) => {
        var _a;
        return (_a = evt.cards2) == null ? void 0 : _a.length;
      }));
    },
    async cost(event, trigger, player) {
      let maxLose = 0, targets = [];
      for (const target of game.filterPlayer()) {
        const lose = target.iterHistory("lose", (evt) => {
          var _a;
          return (_a = evt.cards2) == null ? void 0 : _a.length;
        }).map((evt) => evt.cards2.length).reduce((sum, len) => sum + len, 0);
        if (lose > maxLose) {
          maxLose = lose;
          targets = [target];
        } else if (lose === maxLose) {
          targets.push(target);
        }
      }
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          return get.event().targets.includes(target);
        },
        ai(target) {
          return get.attitude(get.player(), target) * (114514 - target.countCards("h"));
        }
      }).set("targets", targets).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const next = target.phaseDraw();
      event.next.remove(next);
      trigger.next.push(next);
    }
  },
  //势曹真
  potsifeng: {
    audio: 6,
    logAudio: () => 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    check(event, player) {
      return game.hasPlayer((current) => get.attitude(player, current) < 0);
    },
    async content(event, trigger, player) {
      var _a;
      const cards2 = get.cards(3, true);
      if (!cards2.length || !game.hasPlayer((current) => current != player)) {
        return;
      }
      await game.cardsGotoOrdering(cards2);
      while (cards2.length) {
        const result = await player.chooseButtonTarget({
          createDialog: [`\u4F3A\u950B\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u201C\u4F3A\u950B\u201D\u724C\u548C\u76EE\u6807\uFF08\u5148\u9009\u62E9\u7684\u724C\u5728\u524D\u9762\uFF09`, cards2],
          forced: true,
          allowChooseAll: true,
          selectButton: [1, Infinity],
          filterTarget: lib.filter.notMe,
          ai1(button) {
            return 1 + Math.random();
          },
          ai2(target) {
            const player2 = get.player();
            return -get.attitude(player2, target);
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          const {
            links,
            targets: [target]
          } = result;
          cards2.removeArray(links);
          player.line(target);
          await target.addToExpansion({ cards: links.reverse(), source: player, animate: "give", gaintag: [event.name] });
        }
      }
    },
    intro: {
      name: "\u4F3A\u950B",
      markcount: "expansion",
      mark(dialog, content, player) {
        const cards2 = player.getExpansions("potsifeng");
        if (cards2.length) {
          if (player.hasSkill("potsifeng", null, null, false)) {
            dialog.addAuto(cards2);
          } else {
            return "\u5171\u6709" + get.cnNumber(cards2.length) + "\u5F20\u201C\u4F3A\u950B\u201D";
          }
        }
      },
      content(content, player) {
        const cards2 = player.getExpansions("potsifeng");
        if (cards2.length) {
          if (player.hasSkill("potsifeng", null, null, false)) {
            return get.translation(cards2);
          }
          return "\u5171\u6709" + get.cnNumber(cards2.length) + "\u5F20\u201C\u4F3A\u950B\u201D";
        }
      }
    },
    group: ["potsifeng_use", "potsifeng_effect"],
    subSkill: {
      use: {
        audio: "potsifeng",
        logAudio: () => ["potsifeng3.mp3", "potsifeng4.mp3"],
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          return event.player.hasExpansions("potsifeng") && event.player == _status.currentPhase;
        },
        forced: true,
        locked: false,
        logTarget: "player",
        async content(event, trigger, player) {
          const color = get.color(trigger.card);
          const {
            targets: [target]
          } = event;
          if (target.hasExpansions("potsifeng")) {
            const card = target.getExpansions("potsifeng")[0];
            await target.loseToDiscardpile({ cards: [card] });
            if (color != get.color(card) && target.hasDiscardableCards(target, "h")) {
              await target.chooseToDiscard({ forced: true, position: "h" });
            }
          }
        }
      },
      effect: {
        audio: "potsifeng",
        logAudio: () => ["potsifeng5.mp3", "potsifeng6.mp3"],
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return event.player.hasExpansions("potsifeng");
        },
        logTarget: "player",
        async cost(event, trigger, player) {
          const target = trigger.player;
          const list = [`\u5BF9${get.translation(target)}\u9020\u62101\u70B9\u4F24\u5BB3`, `\u83B7\u5F97${get.translation(target)}\u6240\u6709\u201C\u4F3A\u950B\u201D\u724C`];
          const result = await player.chooseControl({
            choiceList: list,
            prompt: "\u4F3A\u950B\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
            ai() {
              const { player: player2, target: target2 } = get.event();
              const controls = get.event().controls.slice();
              const cards2 = target2.getExpansions("potsifeng");
              if (get.attitude(player2, target2) > 0) {
                return "\u9009\u9879\u4E00";
              } else {
                if (cards2.length >= 3) {
                  controls.remove("\u9009\u9879\u4E00");
                }
                return controls.randomGet();
              }
            }
          }).set("target", target).forResult();
          if (typeof (result == null ? void 0 : result.index) == "number") {
            event.result = {
              bool: true,
              cost_data: result.index
            };
          }
        },
        async content(event, trigger, player) {
          const target = event.targets[0], cards2 = target.getExpansions("potsifeng");
          if (event.cost_data == 0) {
            if (cards2.length) {
              await target.loseToDiscardpile({ cards: cards2 });
            }
            await target.damage();
          } else {
            if (cards2.length) {
              await player.gain({ cards: cards2, animate: "give" });
            }
          }
        }
      }
    }
  },
  //势吕壹
  pothuilv: {
    audio: 2,
    trigger: { global: "phaseUseBegin" },
    filter(event, player) {
      if (player == event.player) {
        return false;
      }
      return ["red", "black"].some((color) => !player.getStorage("pothuilv_round").includes(color));
    },
    async cost(event, trigger, player) {
      const list = ["red", "black", "cancel2"].removeArray(player.getStorage(event.skill + "_round")), target = trigger.player;
      const result = await player.chooseControl({
        controls: list,
        prompt: get.prompt(event.skill, target),
        prompt2: "\u4EE4\u5176\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u6B64\u989C\u8272\u7684\u724C",
        ai() {
          const { player: player2, controls, target: target2 } = get.event();
          if (get.attitude(player2, target2) > 0) {
            return "cancel2";
          }
          if (controls.includes("red")) {
            return "red";
          }
          return controls.slice(0).remove("cancel2").randomGet();
        }
      }).set("target", target).forResult();
      if (typeof (result == null ? void 0 : result.control) == "string" && result.control != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        cost_data: color,
        targets: [target]
      } = event;
      player.addTempSkill(event.name + "_round", "roundStart");
      player.markAuto(event.name + "_round", [color]);
      const card = get.cardPile2((card2) => get.color(card2) == color);
      if (card) {
        player.addTempSkill(event.name + "_effect", "phaseUseAfter");
        player.markAuto(event.name + "_effect", [card]);
        player.when({ global: "phaseUseEnd" }).filter((evt) => evt == trigger).then(async (event2, trigger2, player2) => {
          trigger2.pothuilv_check = true;
        });
        target.addTempSkill(event.name + "_mark", "phaseUseAfter");
        await target.gain({
          cards: [card],
          animate: "gain2",
          gaintag: ["pothuilv_mark"]
        });
        await target.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
      } else {
        player.chat("\u6CA1\u724C\u55BD");
      }
    },
    subSkill: {
      round: { charlotte: true, onremove: true },
      mark: {
        charlotte: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
        }
      },
      effect: {
        audio: "pothuilv",
        charlotte: true,
        onremove: true,
        trigger: { global: "phaseUseEnd" },
        filter(event, player) {
          if (!event.pothuilv_check) {
            return false;
          }
          const bool1 = event.player.hasHistory("useCard", (evt) => {
            var _a;
            return evt.getParent("phaseUse") == event && ((_a = evt.cards) == null ? void 0 : _a.some((card) => player.getStorage("pothuilv_effect").includes(card)));
          });
          const bool2 = player.getStorage("pothuilv_effect").some((card) => get.position(card) !== "d");
          return bool1 || bool2;
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          var _a;
          const target = event.targets[0];
          const bool1 = target.hasHistory("useCard", (evt) => {
            var _a2;
            return evt.getParent("phaseUse") == trigger && ((_a2 = evt.cards) == null ? void 0 : _a2.some((card) => player.getStorage(event.name).includes(card)));
          });
          const bool2 = player.getStorage(event.name).some((card) => get.position(card) !== "d");
          if (bool1) {
            await target.damage();
          }
          if (bool2) {
            await player.damage({ source: target, unreal: true });
            const cards2 = player.getStorage(event.name).filter((card) => get.position(card) !== "d");
            if (cards2.length && game.hasPlayer((current) => current != target)) {
              const result = await player.chooseTarget({
                prompt: `\u96B3\u5F8B\uFF1A\u4F60\u53EF\u4EE5\u5C06${get.translation(cards2)}\u4EA4\u7ED9\u53E6\u4E00\u540D\u89D2\u8272`,
                filterTarget(card, player2, target2) {
                  return target2 != get.event().target;
                },
                ai(target2) {
                  const player2 = get.player();
                  if (get.event().cards.some((card) => get.name(card) == "du")) {
                    return -get.attitude(player2, target2);
                  }
                  return get.attitude(player2, target2);
                }
              }).set("cards", cards2).set("target", target).forResult();
              if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
                const target2 = result.targets[0];
                player.line(target2);
                await target2.gain({
                  cards: cards2,
                  animate: "gain2",
                  giver: player
                });
              }
            }
          }
        }
      }
    }
  },
  potsongyan: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "damageEnd"] },
    filter(event, player) {
      return player.hasUseTarget(get.autoViewAs({ name: "wuzhong", isCard: true }));
    },
    prompt2: "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u65E0\u4E2D\u751F\u6709\u3011",
    frequent: true,
    async content(event, trigger, player) {
      game.filterPlayer().forEach((current) => current.addTempSkill(event.name + "_wuxie"));
      await player.chooseUseTarget(get.autoViewAs({ name: "wuzhong", isCard: true }), true);
      game.filterPlayer().forEach((current) => current.removeSkill(event.name + "_wuxie"));
    },
    getColors(player) {
      const colors = player.getRoundHistory("lose", (evt) => evt.type == "discard").flatMap((evt) => evt.cards).map((card) => get.color(card)).unique();
      return colors;
    },
    subSkill: {
      wuxie: {
        charlotte: true,
        onChooseToUse(event) {
          if (!game.online && !event.potsongyan) {
            const player = event.player;
            event.set("potsongyan", get.info("potsongyan").getColors(player));
          }
        },
        enable: "chooseToUse",
        filter(event, player) {
          if (event.type != "wuxie") {
            return false;
          }
          return player.hasCards("hes", (card) => (event.potsongyan || []).includes(get.color(card)));
        },
        position: "hes",
        filterCard(card, player) {
          var _a;
          return (_a = get.event().potsongyan) == null ? void 0 : _a.includes(get.color(card));
        },
        viewAs: { name: "wuxie" },
        prompt: "\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528",
        check(card) {
          return 8 - get.value(card);
        }
      }
    }
  },
  potshishi: {
    getRespondEvts(event, player) {
      let respondEvts = [];
      for (const current of game.filterPlayer2((current2) => current2 != player, null, true)) {
        respondEvts.addArray(current.getAllHistory("useCard", (evt) => {
          var _a;
          return ((_a = evt.respondTo) == null ? void 0 : _a[0]) === player;
        }, event));
        respondEvts.addArray(current.getAllHistory("respond", (evt) => {
          var _a;
          return ((_a = evt.respondTo) == null ? void 0 : _a[0]) === player;
        }, event));
      }
      return respondEvts;
    },
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeSkill(skill + "_mark");
    },
    intro: { content: "$\u4E0D\u80FD\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u724C\uFF0C\u76F4\u5230\u4F60\u4F7F\u7528\u724C\u88AB\u5176\u4ED6\u89D2\u8272\u54CD\u5E94" },
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      const respondEvts = get.info("potshishi").getRespondEvts(null, player);
      if (player.hasAllHistory("useCard", (evt) => {
        return respondEvts.some((evtx) => evtx.respondTo[1] == evt.card);
      })) {
        return false;
      }
      return get.info("potshishi").logTarget(event, player).length > 0;
    },
    forced: true,
    logTarget(event, player) {
      return player.getAllHistory("damage", (evt) => {
        var _a;
        return (_a = evt.source) == null ? void 0 : _a.isIn();
      }).map((evt) => evt.source).toUniqued().sortBySeat();
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(event.targets);
      game.log(event.targets, "\u4E0D\u53EF\u54CD\u5E94", trigger.card);
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (player.getStorage("potshishi").includes(arg == null ? void 0 : arg.target)) {
          return true;
        }
      }
    },
    subSkill: {
      mark: {
        charlotte: true,
        trigger: {
          player: "damage",
          global: ["useCard", "respond"]
        },
        filter(event, player) {
          const respondEvts = get.info("potshishi").getRespondEvts(event.name == "damage" ? null : event, player);
          if (event.name == "damage") {
            if (get.itemtype(event.source) !== "player" || player.getStorage("potshishi").includes(event.source)) {
              return false;
            }
            return !player.hasAllHistory("useCard", (evt) => {
              return respondEvts.some((evtx) => evtx.respondTo[1] == evt.card);
            });
          }
          if (!player.getStorage("potshishi").length) {
            return false;
          }
          if (!Array.isArray(event.respondTo)) {
            return false;
          }
          if (player == event.player || event.respondTo[0] !== player) {
            return false;
          }
          return respondEvts.indexOf(event) == 0;
        },
        silent: true,
        firstDo: true,
        async content(event, trigger, player) {
          if (trigger.name == "damage") {
            player.markAuto("potshishi", [trigger.source]);
          } else {
            player.setStorage("potshishi", [], true);
          }
        }
      }
    }
  },
  //势曹爽
  potdianyi: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource",
      global: "dying"
    },
    filter(event, player, name) {
      const { triggers, triggered } = player.getStorage("potdianyi", { triggers: [], triggered: [] });
      if (!triggers.includes(name)) {
        return false;
      }
      if (event.name === "damage" && event.num < 1) {
        return false;
      }
      return !triggered.includes(name);
    },
    forced: true,
    async content(event, trigger, player) {
      const name = event.triggername;
      const storage = player.getStorage(event.name, { triggers: [], triggered: [] });
      storage.triggered.push(name);
      player.setStorage(event.name, storage);
      const num = player.getRoundHistory("useSkill", (evt) => evt.skill == event.name).length;
      const shequanCards = game.filterPlayer((current) => current != player).flatMap((cur) => cur.getCards("hej", (card) => card.hasGaintag("eternal_potshequan")));
      Array.from(ui.cardPile.childNodes).forEach((c) => {
        if (c.hasGaintag("eternal_potshequan")) {
          shequanCards.push(c);
        }
      });
      Array.from(ui.discardPile.childNodes).forEach((c) => {
        if (c.hasGaintag("eternal_potshequan")) {
          shequanCards.push(c);
        }
      });
      if (!shequanCards.length) {
        return;
      }
      const gain = shequanCards.randomGets(num);
      if (gain.length) {
        await game.loseAsync({
          cards: gain,
          gain_list: [[player, gain]]
        }).setContent(async (event2) => {
          event2.type = "gain";
          const { cards: cards2, gain_list } = event2;
          const position = [];
          const [[player2]] = gain_list;
          for (const card of cards2) {
            position.push(get.position(card, "judge"));
          }
          for (const index in position) {
            const card = cards2[index];
            const pos = position[index];
            if ("hesx".includes(pos)) {
              const owner = get.owner(card);
              owner == null ? void 0 : owner.$giveAuto([card], player2);
            } else {
              player2.$gain2([card], true);
            }
          }
          await game.delay(0, get.delayx(500, 500));
          await player2.gain({ cards: cards2 }).set("getlx", false);
          await game.delayx();
        });
      }
      const gained = player.getRoundHistory("gain", (evt) => {
        var _a;
        return ((_a = evt.getParent(2)) == null ? void 0 : _a.name) === event.name;
      }).flatMap((evt) => evt.cards).length;
      if (gained > player.maxHp) {
        await player.loseHp(1);
      }
    },
    group: ["potdianyi_clear"],
    subSkill: {
      clear: {
        charlotte: true,
        trigger: {
          global: "roundStart"
        },
        firstDo: true,
        silent: true,
        async content(event, trigger, player) {
          const storage = player.getStorage("potdianyi", { triggers: [], triggered: [] });
          storage.triggered = [];
          player.setStorage("potdianyi", storage, true);
        }
      }
    },
    ai: {
      threaten: 1.3
    }
  },
  potshequan: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource",
      global: "dying"
    },
    filter(event, player, name) {
      const { triggers, triggered } = player.getStorage("potshequan", { triggers: [], triggered: [] });
      if (!triggers.includes(name)) {
        return false;
      }
      if (event.name === "damage" && event.num < 1) {
        return false;
      }
      return !triggered.includes(name);
    },
    forced: true,
    logTarget(event, player) {
      return game.filterPlayer((cur) => cur != player && cur.isIn()).sortBySeat(player);
    },
    async content(event, trigger, player) {
      var _a;
      const name = event.triggername;
      const storage = player.getStorage(event.name, { triggers: [], triggered: [] });
      storage.triggered.push(name);
      player.setStorage(event.name, storage);
      const targets = game.filterPlayer((current) => current != player && current.isIn() && current.hasCards("h", (c) => !c.hasGaintag("eternal_potshequan")));
      if (!targets.length) {
        return;
      }
      const map = await game.chooseAnyOL(targets, get.info(event.name).chooseCard, []).forResult();
      for (const target of targets) {
        const result = map.get(target);
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          target.addGaintag(result.cards, "eternal_potshequan");
        }
      }
    },
    chooseCard(player, eventId) {
      return player.chooseCard({
        prompt: "\u5962\u6743\uFF1A\u9009\u62E9\u4E00\u5F20\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u5962\u6743\u201D",
        forced: true,
        position: "h",
        selectCard: 1,
        filterCard(card) {
          return !card.hasGaintag("eternal_potshequan");
        }
      }).set("ai", (card) => {
        return -get.value(card);
      }).set("id", eventId).set("_global_waiting", true);
    },
    group: ["potshequan_clear"],
    subSkill: {
      clear: {
        charlotte: true,
        trigger: {
          global: "roundStart"
        },
        firstDo: true,
        silent: true,
        async content(event, trigger, player) {
          const storage = player.getStorage("potshequan", { triggers: [], triggered: [] });
          storage.triggered = [];
          player.setStorage("potshequan", storage, true);
        }
      }
    },
    ai: {
      threaten: 1.2
    }
  },
  potjianzhuan: {
    mark: true,
    marktext: "\u4E13",
    intro: {
      name: "\u6E10\u4E13",
      mark(dialog, storage, player) {
        const { triggers: potdianyi } = player.getStorage("potdianyi", { triggers: [] });
        const { triggers: potshequan } = player.getStorage("potshequan", { triggers: [] });
        const map = {
          damageSource: "\u9020\u6210\u4F24\u5BB3\u540E",
          damageEnd: "\u53D7\u5230\u4F24\u5BB3\u540E",
          dying: "\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6"
        };
        if (!potdianyi.length && !potshequan.length) {
          dialog.addText("\u5C1A\u672A\u89E6\u53D1\u4EFB\u4F55\u65F6\u673A");
        }
        if (potdianyi.length > 0) {
          dialog.addText(`\u5178\u6613\u5DF2\u6DFB\u52A0\uFF1A${potdianyi.map((t) => map[t]).join("\u3001")}`);
        }
        if (potshequan.length > 0) {
          dialog.addText(`\u5962\u6743\u5DF2\u6DFB\u52A0\uFF1A${potshequan.map((t) => map[t]).join("\u3001")}`);
        }
      }
    },
    derivation: ["potnizun"],
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource",
      global: "dying"
    },
    filter(event, player, name) {
      if (!player.hasSkill("potdianyi", null, false, false) && !player.hasSkill("potshequan", null, false, false)) {
        return false;
      }
      if (event.name === "damage" && event.num < 1) {
        return false;
      }
      const { triggers: potdianyi } = player.getStorage("potdianyi", { triggers: [] });
      const { triggers: potshequan } = player.getStorage("potshequan", { triggers: [] });
      const alltriggers = potdianyi.concat(potshequan);
      if (alltriggers.length === 3) {
        return true;
      }
      return !alltriggers.includes(name);
    },
    forced: true,
    popup: false,
    async content(event, trigger, player) {
      const name = event.triggername;
      const map = {
        damageSource: "\u9020\u6210\u4F24\u5BB3\u540E",
        damageEnd: "\u53D7\u5230\u4F24\u5BB3\u540E",
        dying: "\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6"
      };
      const choices = ["potdianyi", "potshequan"].filter((skill) => player.hasSkill(skill, null, false, false)).map((skill) => get.translation(skill));
      const { triggers: potdianyi } = player.getStorage("potdianyi", { triggers: [] });
      const { triggers: potshequan } = player.getStorage("potshequan", { triggers: [] });
      if (potdianyi.concat(potshequan).length == 3) {
        player.logSkill(`${event.name}_animate`);
        player.awakenSkill(event.name);
        const result = await player.chooseControl({
          controls: choices,
          prompt: "\u6E10\u4E13\uFF1A\u9009\u62E9\u5931\u53BB\u4E00\u4E2A\u6280\u80FD",
          ai() {
            return 0;
          }
        }).forResult();
        const skillToRemove = (result == null ? void 0 : result.index) == 0 ? "potdianyi" : "potshequan";
        const x = player.getStorage(skillToRemove, { triggers: [] }).triggers.length - 1;
        await player.changeSkills(["potnizun"], [skillToRemove]);
        await player.gainMaxHp({ num: x });
        await player.recover({ num: x });
      } else {
        player.logSkill(event.name);
        const result = await player.chooseControl({
          controls: choices,
          prompt: `\u6E10\u4E13\uFF1A\u9996\u6B21${map[name]}\uFF0C\u9009\u62E9\u4E3A\u54EA\u4E2A\u6280\u80FD\u6DFB\u52A0\u89E6\u53D1\u65F6\u673A`,
          ai(event2) {
            if (get.event().controls.length == 1) {
              return 0;
            }
            return event2.triggername == "dying" ? 0 : 1;
          }
        }).forResult();
        const skillToAdd = (result == null ? void 0 : result.index) == 0 ? "potdianyi" : "potshequan";
        const storage = player.getStorage(skillToAdd, { triggers: [], triggered: [] });
        storage.triggers.push(name);
        player.setStorage(skillToAdd, storage, true);
        game.log(player, "\u7684", `#g\u3010${get.translation(skillToAdd)}\u3011`, "\u589E\u52A0\u89E6\u53D1\u65F6\u673A", `#y${map[name]}`);
        player.markSkill("potjianzhuan");
      }
    },
    global: ["potjianzhuan_mod"],
    subSkill: {
      animate: {
        skillAnimation: true,
        animationColor: "water"
      },
      mod: {
        mod: {
          cardnumber(card, owner) {
            var _a;
            if (((_a = card.hasGaintag) == null ? void 0 : _a.call(card, "eternal_potshequan")) && get.position(card) === "h") {
              if (owner && get.itemtype(owner) == "player") {
                return owner.hasSkill("potjianzhuan") ? 13 : 1;
              }
            }
          }
        }
      }
    },
    ai: {
      combo: ["potdianyi", "potshequan"],
      threaten: 1.5
    }
  },
  potnizun: {
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile({ cards: cards2 });
      }
    },
    mark: true,
    marktext: "\u5962",
    intro: {
      markcount: "expansion",
      mark(dialog, storage, player) {
        const usedCount = player.countRoundHistory("useCard", (evt) => evt.skill == "potnizun_backup");
        if (usedCount > 0) {
          dialog.addText(`\u672C\u8F6E\u53D7\u5230\u7684\u4F24\u5BB3+${usedCount}`);
        }
        const cards2 = player.getExpansions("potnizun");
        if (cards2.length > 0) {
          dialog.addSmall(cards2);
        } else {
          dialog.addText("\u6B66\u5C06\u724C\u4E0A\u65E0\u201D\u5962\u6743\u201C\u724C");
        }
      }
    },
    audio: 2,
    enable: ["chooseToUse"],
    usable: 1,
    hiddenCard(player, name) {
      const cards2 = player.getExpansions("potnizun");
      return cards2.some((card) => card.name === name);
    },
    filter(event, player) {
      const cards2 = player.getExpansions("potnizun");
      if (cards2.length === 0) {
        return false;
      }
      return cards2.some((card) => event.filterCard(card, player, event));
    },
    chooseButton: {
      dialog(event, player) {
        const cards2 = player.getExpansions("potnizun");
        const dialog = ui.create.dialog("\u6EBA\u5C0A\uFF1A\u9009\u62E9\u8981\u4F7F\u7528\u7684\u201D\u5962\u6743\u201C\u724C", cards2);
        return dialog;
      },
      filter(button, player) {
        var _a, _b;
        const card = button.link;
        const evt = get.event().getParent();
        return (_b = (_a = evt == null ? void 0 : evt.filterCard) == null ? void 0 : _a.call(evt, card, player, evt)) != null ? _b : false;
      },
      check(button) {
        const player = get.player();
        const card = button.link;
        return player.getUseValue(card) + 0.1;
      },
      backup(links, player) {
        const card = links[0];
        return {
          audio: "potnizun",
          card,
          viewAs: get.autoViewAs(card, [card]),
          selectCard: -1,
          filterCard() {
            return false;
          },
          async precontent(event, _, player2) {
            const card2 = lib.skill.potnizun_backup.card;
            event.result.cards = [card2];
            event.result.card = get.autoViewAs(card2, [card2]);
          },
          popname: true
        };
      },
      prompt(links, player) {
        const card = links[0];
        return `\u9009\u62E9${get.translation(card.name)}\u7684\u76EE\u6807`;
      }
    },
    group: ["potnizun_damage", "potnizun_phaseEnd"],
    subSkill: {
      damage: {
        audio: "potnizun",
        trigger: {
          player: "damageBegin3"
        },
        filter(event, player) {
          return player.hasRoundHistory("useCard", (evt) => evt.skill == "potnizun_backup");
        },
        forced: true,
        async content(event, trigger, player) {
          const usedCount = player.countRoundHistory("useCard", (evt) => evt.skill == "potnizun_backup");
          trigger.num += usedCount;
        }
      },
      phaseEnd: {
        trigger: {
          global: "phaseEnd"
        },
        filter(event, player) {
          if (!player.hasHistory("useCard")) {
            return false;
          }
          const discarded = get.discarded().filter((card) => card.hasGaintag("eternal_potshequan"));
          return discarded.filterInD("d").length > 0;
        },
        forced: true,
        async content(event, trigger, player) {
          const discarded = get.discarded().filter((card) => card.hasGaintag("eternal_potshequan"));
          const shequanCards = discarded.filterInD("d");
          if (shequanCards.length > 0) {
            await player.addToExpansion({
              cards: shequanCards,
              animate: "gain2",
              gaintag: ["potnizun"]
            });
          }
        }
      }
    },
    ai: {
      threaten: 2,
      order: 10,
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      },
      respondSha: true,
      respondShan: true,
      save: true,
      skillTagFilter(player, tag, arg) {
        const cards2 = player.getExpansions("potnizun");
        return cards2.some((card) => get.tag(card, tag));
      }
    }
  },
  //势张任
  potfuan: {
    audio: 2,
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeTip(skill);
    },
    trigger: {
      player: "phaseJieshuBegin"
    },
    check: (event, player) => player.hasSkill("potyinxian"),
    filter(event, player) {
      return player.getAttackRange() > 0;
    },
    prompt2: `\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F60\u57FA\u7840\u7684\u653B\u51FB\u8303\u56F4\u8C03\u6574\u81F30\uFF0C\u5E76\u5931\u53BB\u56E0${get.poptip("potyinxian")}\u589E\u52A0\u7684\u653B\u51FB\u8303\u56F4\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u6478\u56E0\u6B64\u51CF\u5C11\u7684\u653B\u51FB\u8303\u56F4\u5F20\u724C\uFF08\u81F3\u591A\u64785\u5F20\uFF09\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u4E2A\u624B\u724C\u4E2D\u7684\u82B1\u8272\u5E76\u8BB0\u5F55\uFF08\u6BCF\u8F6E\u6BCF\u4E2A\u82B1\u8272\u9650\u4E00\u6B21\uFF09\u3002`,
    async content(event, trigger, player) {
      const prevRange = player.getAttackRange();
      player.addSkill(event.name + "_range");
      player.clearMark("potyinxian_range", false);
      const currRange = player.getAttackRange();
      const num = Math.min(prevRange - currRange, 5);
      if (num > 0) {
        await player.draw(num);
      }
      const used = player.getStorage(event.name + "_used");
      const storage = player.getStorage(event.name);
      const suits = player.getCards("h").map((card) => get.suit(card)).unique().filter((i) => !storage.includes(i) && !used.includes(i));
      if (suits.length) {
        const result = await player.chooseControl({
          prompt: "\u4F0F\u6697\uFF1A\u8BF7\u9009\u62E9\u8981\u8BB0\u5F55\u7684\u82B1\u8272",
          controls: suits,
          choice: get.rand(0, suits.length - 1)
        }).forResult();
        if (result.control) {
          const suit = result.control;
          player.addTempSkill(event.name + "_used", "roundStart");
          player.markAuto(event.name + "_used", suit);
          player.markAuto(event.name, suit);
          player.addTip(
            event.name,
            `${get.translation(event.name)} ${player.getStorage(event.name).map((i) => get.translation(i)).join("")}`
          );
        }
      }
    },
    intro: {
      content: "\u5DF2\u8BB0\u5F55\u82B1\u8272\uFF1A$"
    },
    group: "potfuan_sha",
    subSkill: {
      sha: {
        trigger: {
          global: "phaseEnd"
        },
        filter(event, player) {
          if (_status.currentPhase == player) {
            return false;
          }
          const storage = player.getStorage("potfuan");
          return get.discarded().some((i) => storage.includes(get.suit(i))) && player.hasUseTarget(get.autoViewAs({ name: "sha", isCard: true }), false, false);
        },
        async cost(event, trigger, player) {
          const storage = player.getStorage("potfuan");
          const suits = get.discarded().map((card) => get.suit(card)).unique().filter((i) => storage.includes(i));
          event.result = await player.chooseTarget({
            prompt: get.prompt(event.skill),
            prompt2: `\u79FB\u9664${get.translation(suits)}\uFF0C\u7136\u540E\u5BF9\u4E00\u540D\u89D2\u8272\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F53\u6B64\u724C\u9020\u6210\u4F24\u5BB3\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u518D\u53D1\u52A8\u4E00\u6B21\u3016\u4F0F\u6697\u2461\u3017\uFF0C\u4EE5\u6B64\u6CD5\u53D1\u52A8\u540E\u4E0D\u80FD\u518D\u6B21\u9009\u62E9\uFF1B2.\u4EE4\u5176\u6280\u80FD\u5931\u6548\u76F4\u81F3\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u3002`,
            filterTarget(card, player2, target) {
              return player2.canUse(card, target, false, false);
            },
            ai(target) {
              return get.effect(target, get.card(), get.player(), get.player());
            }
          }).set("_get_card", get.autoViewAs({ name: "sha", isCard: true })).forResult();
        },
        async content(event, trigger, player) {
          const {
            targets: [target]
          } = event;
          const name = "potfuan";
          const storage = player.getStorage(name);
          const suits = get.discarded().map((card2) => get.suit(card2)).unique().filter((i) => storage.includes(i));
          player.unmarkAuto(name, suits);
          if (!storage.length) {
            player.removeTip(name);
          } else {
            player.addTip(
              name,
              `${get.translation(name)} ${player.getStorage(name).map((i) => get.translation(i)).join("")}`
            );
          }
          const card = get.autoViewAs({ name: "sha", isCard: true });
          const next = player.useCard({
            card,
            targets: [target],
            addCount: false
          });
          await next;
          if (game.hasPlayer2((target2) => target2.hasHistory("damage", (evt) => evt.card == next.card), true)) {
            let result;
            if (player.storage.potfuan_only) {
              result = { index: 1 };
            } else {
              result = await player.chooseControl({
                choiceList: [`\u518D\u53D1\u52A8\u4E00\u6B21\u3016\u4F0F\u6697\u2461\u3017\uFF0C\u4EE5\u6B64\u6CD5\u53D1\u52A8\u540E\u4E0D\u80FD\u518D\u6B21\u9009\u62E9`, `\u4EE4${get.translation(target)}\u6280\u80FD\u5931\u6548\u76F4\u81F3\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F`],
                choice: 0
              }).forResult();
            }
            if (typeof result.index == "number") {
              if (result.index == 0) {
                player.setStorage("potfuan_only", true);
                player.logSkill(event.name, target);
                await player.useCard({
                  card,
                  targets: [target],
                  addCount: false
                });
              } else {
                target.addTempSkill("baiban", { player: "phaseAfter" });
              }
            }
          }
        }
      },
      used: {
        charlotte: true,
        onremove: true
      },
      range: {
        charlotte: true,
        mod: {
          attackRangeBase(player, num) {
            return 0;
          }
        }
      }
    }
  },
  potyinxian: {
    audio: 2,
    trigger: {
      player: ["useCard", "useCardAfter"]
    },
    filter(event, player, name) {
      var _a;
      if (name == "useCard") {
        return event.card.name == "sha" && ((_a = event.targets) == null ? void 0 : _a.some((target) => {
          const distance = get.distance(player, target);
          return player.inRange(target) && !game.hasPlayer((current) => current != target && player.inRange(current) && get.distance(player, current) > distance);
        }));
      }
      return _status.currentPhase != player;
    },
    forced: true,
    async content(event, trigger, player) {
      if (event.triggername == "useCard") {
        trigger.baseDamage++;
        game.log(trigger.card, "\u7684\u57FA\u7840\u4F24\u5BB3+1");
      } else {
        player.addSkill(event.name + "_range");
        player.addMark(event.name + "_range", 1, false);
      }
    },
    subSkill: {
      range: {
        charlotte: true,
        onremove: true,
        markimage: "image/card/attackRange.png",
        intro: {
          content: "\u653B\u51FB\u8303\u56F4+#"
        },
        mod: {
          attackRange(player, num) {
            return num + player.countMark("potyinxian_range");
          }
        }
      }
    }
  },
  //势孙綝
  potnigu: {
    audio: 4,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasDiscardableCards(player, "he");
    },
    complexCard: true,
    filterCard(card, player) {
      var _a;
      if ((_a = ui.selected.cards) == null ? void 0 : _a.some((cardx) => get.suit(cardx) == get.suit(card))) {
        return false;
      }
      return lib.filter.cardDiscardable(card, player);
    },
    position: "he",
    check(card) {
      return 6 - get.value(card);
    },
    selectCard: [1, Infinity],
    async content(event, trigger, player) {
      const targets = game.filterPlayer((target) => player.inRange(target));
      player.line(targets);
      const resultMap = await game.chooseAnyOL(targets, get.info(event.name).chooseToGive, [player]).forResult();
      let count = 0;
      for (const target of targets.sortBySeat()) {
        const result = resultMap.get(target);
        if (result == null ? void 0 : result.bool) {
          await target.give(result.cards, player);
        } else {
          count++;
        }
      }
      if (count > 0) {
        player.addMark(event.name + "_damage", count, false);
        player.addTempSkill(event.name + "_damage");
      }
    },
    /**
     *
     * @param {Player} player
     * @param {Player} source
     * @param {string} eventId
     * @returns {GameEvent}
     */
    chooseToGive(player, source, eventId) {
      const next = player.chooseCard({
        prompt: `\u9006\u56FA\uFF1A\u662F\u5426\u4EA4\u7ED9${get.translation(source)}\u4E00\u5F20\u724C`,
        position: "he",
        ai(card) {
          const { sourcex, player: player2 } = get.event();
          return get.attitude(player2, sourcex) > 0 ? sourcex.getUseValue(card) : 6 - get.value(card);
        }
      });
      next.set("sourcex", source);
      next.set("id", eventId);
      next.set("_global_waiting", true);
      return next;
    },
    subSkill: {
      damage: {
        audio: "potnigu",
        onremove: true,
        charlotte: true,
        forced: true,
        trigger: {
          source: "damageBegin1"
        },
        filter(event, player) {
          return player.hasMark("potnigu_damage");
        },
        logTarget: "player",
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false);
          trigger.num++;
          if (!player.hasMark(event.name)) {
            player.removeSkill(event.name);
          }
        },
        intro: {
          content: "\u672C\u56DE\u5408\u4E0B#\u6B21\u4F24\u5BB3+1"
        }
      }
    },
    ai: {
      order: 7,
      result: {
        player: 1
      }
    }
  },
  potlulian: {
    audio: 4,
    trigger: {
      player: "useCardAfter"
    },
    forced: true,
    filter(event, player) {
      var _a;
      const type = get.type2(event.card);
      return player.hasHistory("lose", (evt) => {
        var _a2;
        return (evt.relatedEvent || evt.getParent()) == event && ((_a2 = evt.hs) == null ? void 0 : _a2.length);
      }) && !player.hasCards("h", (card) => get.type2(card) == type) && ((_a = event.targets) == null ? void 0 : _a.some((target) => {
        return target.getHp() <= player.getHp() || target.countCards("e") <= player.countCards("e");
      }));
    },
    async content(event, trigger, player) {
      var _a;
      const { targets } = trigger;
      let bool1 = false, bool2 = false;
      for (const target of targets) {
        if (!bool1 && target.getHp() <= player.getHp()) {
          bool1 = true;
        }
        if (!bool2 && target.countCards("e") <= player.countCards("e")) {
          bool2 = true;
        }
      }
      if (bool1) {
        await game.doAsyncInOrder(targets, async (target) => target.link(true));
      }
      if (bool2) {
        await player.draw();
      }
      if (bool1 && bool2) {
        const selectableTargets = game.filterPlayer((target) => !target.isMinHp());
        if (selectableTargets.length) {
          let result;
          if (selectableTargets.length == 1) {
            result = { targets: selectableTargets };
          } else {
            result = await player.chooseTarget({
              prompt: "\u622E\u8FDE\uFF1A\u5BF9\u4E00\u540D\u4F53\u529B\u503C\u4E0D\u4E3A\u6700\u5C0F\u7684\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3",
              forced: true,
              filterTarget(card, player2, target) {
                return get.event().targets.includes(target);
              },
              ai(target) {
                return get.damageEffect(target, get.player(), get.player(), "fire");
              }
            }).set("targets", selectableTargets).forResult();
          }
          if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
            const {
              targets: [target]
            } = result;
            player.line(target, "fire");
            await target.damage({ num: 1, nature: "fire" });
          }
        }
      }
    }
  },
  //势邓艾·重做
  pottuntian: {
    audio: 2,
    chargeSkill: 0,
    locked: false,
    forced: true,
    group: ["pottuntian_phaseUse"],
    trigger: {
      player: "loseAfter",
      global: ["loseAsyncAfter", "gainAfter", "addToExpansionAfter", "addJudgeAfter", "equipAfter", "phaseBegin"]
    },
    filter(event, player) {
      var _a, _b;
      if (event.name == "phase") {
        return !player.countCharge(true);
      }
      if (!((_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2.some((card) => !get.is.damageCard(card))) || !player.countCharge(true)) {
        return false;
      }
      const evt2 = event.relatedEvent || event.getParent();
      if (evt2.name === "useCard" && evt2.player === player && get.type(evt2.card, null, false) === "equip") {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      if (trigger.name == "phase") {
        await player.draw();
        game.log(player, "\u7684\u84C4\u529B\u503C\u4E0A\u9650+1");
        player.addMark(event.name, 1, false);
        player.markSkill("charge");
      } else {
        player.addCharge(1);
      }
    },
    mod: {
      maxCharge(player, num) {
        return num + player.countMark("pottuntian");
      }
    },
    subSkill: {
      phaseUse: {
        audio: "pottuntian",
        enable: "phaseUse",
        filter(event, player) {
          return player.countCharge() > 0;
        },
        usable: 1,
        async precontent(event, trigger, player) {
          var _a;
          const skill = event.name.slice(4);
          const result = await player.chooseNumbers(`###${get.translation(skill)}###\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6D88\u8017\u4EFB\u610F\u70B9\u84C4\u529B\u503C\uFF0C\u4EE4\u81F3\u591A\u7B49\u91CF\u540D\u89D2\u8272\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u5404\u83B7\u5F97\u4E00\u5F20\u7EA2\u6843\u724C`, [{ prompt: "\u8BF7\u9009\u62E9\u8981\u79FB\u53BB\u7684\u84C4\u529B\u503C", min: 1, max: player.countCharge() }]).set("processAI", () => {
            const player2 = get.player();
            const num = Math.min(player2.countCharge(), 7);
            return [num];
          }).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.numbers) == null ? void 0 : _a.length)) {
            event.result = {
              bool: true
            };
            event.getParent().set(skill, result.numbers[0]);
          } else {
            event.getParent().goto(0);
          }
        },
        async content(event, trigger, player) {
          const { [event.name]: num } = event.getParent(2);
          if (!num) {
            return;
          }
          player.removeCharge(num);
          const result = await player.chooseTarget(`\u5C6F\u7530\uFF1A\u4EE4\u81F3\u591A${num}\u540D\u89D2\u8272\u5404\u83B7\u5F97\u4E00\u5F20\u7EA2\u6843\u724C`, [1, num], true).set("ai", (target) => get.attitude(get.player(), target) > 0).forResult();
          const { targets } = result;
          if (!(targets == null ? void 0 : targets.length)) {
            return;
          }
          player.line(targets);
          await game.doAsyncInOrder(targets, async (target) => {
            const card = get.cardPile((card2) => get.suit(card2) == "heart");
            if (card) {
              return target.gain(card, "gain2");
            } else if (target != player) {
              target.throwEmotion(player, "egg");
              target.chat("\u6211\u7684\u514D\u8D39\u9E21\u86CB\u5462");
            }
          });
        },
        ai: {
          order: 8,
          result: {
            player: 1
          }
        }
      }
    }
  },
  potzaoxian: {
    audio: 2,
    forced: true,
    trigger: { player: "removeMark" },
    filter(event, player) {
      return event.markName == "charge" && event.num >= 2;
    },
    async content(event, trigger, player) {
      const { num } = trigger;
      const list = ["wuzhong", "wuxie", "wugu"];
      const numList = [2, 5, 7], cards2 = [];
      for (let i = 0; i < numList.length; i++) {
        if (num >= numList[i]) {
          const card = get.discardPile((card2) => get.name(card2) == list[i]);
          if (card) {
            cards2.push(card);
          } else {
            player.chat(`\u6CA1\u6709${get.translation(list[i])}!`);
          }
        }
      }
      if (cards2.length) {
        await player.gain(cards2, "gain2");
      }
    }
  },
  potjixi: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      var _a;
      return get.info("potjixi").getTargets(player).length && ((_a = _status.currentPhase) == null ? void 0 : _a.countDiscardableCards(player, "he")) > 0;
    },
    getTargets(player) {
      return player.getHistory("useCard").flatMap((evt) => evt.targets || []).unique().remove(player);
    },
    logTarget: () => _status.currentPhase,
    check(event, player) {
      return get.info("potjixi").getTargets(player).some((target) => get.effect(target, { name: "shunshou" }, player, player) > 0);
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      await player.discardPlayerCard({ target, position: "he", forced: true });
      const card = get.autoViewAs({ name: "shunshou", isCard: true });
      const targets = get.info(event.name).getTargets(player).filter((target2) => player.canUse(card, target2, false));
      if (targets.length) {
        await player.chooseUseTarget({
          card,
          prompt: `\u6025\u88AD\uFF1A\u89C6\u4E3A\u5BF9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u987A\u624B\u7275\u7F8A\u3011`,
          selectTarget: [1, targets.length],
          filterTarget(card2, player2, target2) {
            return get.event().targets.includes(target2);
          }
        }).set("targets", targets);
      }
    }
  },
  //势钟会
  mbsizi: {
    audio: 7,
    logAudio(event) {
      if (typeof event == "number") {
        return `mbsizi${event}.mp3`;
      }
      return 2;
    },
    enable: "phaseUse",
    usable: 1,
    beginMarkCount: 4,
    chargeSkill: 4,
    init(player, skill) {
      const num = lib.skill[skill].beginMarkCount;
      player.addCharge(num, false);
    },
    filter(event, player) {
      return player.countCharge() > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog(get.prompt2("mbsizi"), "hidden");
      },
      chooseControl(event, player) {
        const choices = Array.from(Array(player.countCharge())).map((v, i) => i + 1);
        return [...choices, "cancel2"];
      },
      check(event, player) {
        return get.rand(1, player.countCharge());
      },
      backup(result, player) {
        return {
          audio: "mbsizi",
          logAudio: () => 2,
          control: result.control,
          async content(event, trigger, player2) {
            const { control: num } = get.info(event.name), skill = "mbsizi_effect";
            player2.removeCharge(num);
            player2.addTempSkill(skill, { player: "phaseBegin" });
            player2.addMark(skill, num, false);
            if (num > player2.getHp()) {
              player2.addTempSkill("mbsizi_extra", { player: "phaseBegin" });
            }
          }
        };
      },
      prompt(result, player) {
        let prompt = `\u76F4\u5230\u4F60\u7684\u56DE\u5408\u5F00\u59CB\uFF0C\u63A5\u4E0B\u6765${get.cnNumber(result.control)}\u4E2A\u56DE\u5408\uFF1A`;
        let list = ["\u6240\u6709\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1", "\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u672C\u56DE\u5408\u5185\u4F7F\u7528\u8FC7\u3010\u6740\u3011\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4F60\u6478\u4E24\u5F20\u724C", "\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u672A\u6709\u89D2\u8272\u4F7F\u7528\u8FC7\u3010\u6740\u3011\uFF0C\u4F60\u4E0E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5404\u5931\u53BB1\u70B9\u4F53\u529B"];
        if (result.control <= player.hp) {
          list = list.slice(0, 2);
        }
        return `###${prompt}###${list.join("<br>")}`;
      }
    },
    subSkill: {
      backup: {},
      extra: {
        charlotte: true
      },
      effect: {
        charlotte: true,
        onremove(player, skill) {
          player.clearMark(skill, false);
          player.removeSkill("mbsizi_extra");
        },
        intro: {
          content(storage, player) {
            if (!storage) {
              return "\u5DF2\u65E0\u6548\u679C";
            }
            let list = ["\u6240\u6709\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1", "\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u4E14\u672C\u56DE\u5408\u5185\u4F7F\u7528\u8FC7\u3010\u6740\u3011\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B", "\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u672A\u6709\u89D2\u8272\u4F7F\u7528\u8FC7\u3010\u6740\u3011\uFF0C\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B"];
            if (!player.hasSkill("mbsizi_extra")) {
              list = list.slice(0, 2);
            }
            return `\u5269\u4F59\u53EF\u7528${storage || "0"}\u4E2A\u56DE\u5408<br>${list.map((i) => `<li>${i}`).join("<br>")}`;
          }
        },
        trigger: {
          global: ["phaseEnd", "damageBegin1"]
        },
        filter(event, player) {
          var _a;
          if (!player.countMark("mbsizi_effect")) {
            return false;
          }
          return event.name == "phase" || ((_a = event.card) == null ? void 0 : _a.name) == "sha" && event.notLink();
        },
        async cost(event, trigger, player) {
          if (trigger.name == "phase") {
            player.removeMark(event.skill, 1, false);
            event.result = {
              bool: true,
              skill_popup: false
            };
          } else {
            player.logSkill("mbsizi", null, null, null, [3]);
            trigger.num++;
          }
        },
        async content(event, trigger, player) {
          const targets = game.filterPlayer2(
            (current) => {
              return current.hasHistory("useCard", (evt) => {
                var _a;
                return ((_a = evt.card) == null ? void 0 : _a.name) == "sha";
              });
            },
            void 0,
            true
          );
          const func = async (target) => {
            if (!(target == null ? void 0 : target.isIn())) {
              return;
            }
            await target.loseHp();
          };
          player.logSkill("mbsizi", null, null, null, [get.rand(4, 5)]);
          await player.draw(2);
          if (targets.length) {
            await game.doAsyncInOrder(targets, func);
          }
          if (player.hasSkill("mbsizi_extra") && !(targets == null ? void 0 : targets.length)) {
            player.logSkill("mbsizi", null, null, null, [get.rand(6, 7)]);
            await game.doAsyncInOrder([_status.currentPhase], func);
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
  mbxiezhi: {
    audio: 2,
    trigger: { player: "changeHpAfter" },
    filter(event, player) {
      return event.changedHp != 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const max = Math.max(player.countCharge(true), 0);
      const num = Math.min(Math.abs(trigger.changedHp), max);
      if (num > 0) {
        player.addCharge(num);
      }
      const num2 = Math.abs(trigger.changedHp) - num;
      if (num2 > 0) {
        const buff = `${event.name}_effect`;
        player.addSkill(buff);
        player.addMark(buff, 1, false);
        game.log(player, "\u7684\u624B\u724C\u4E0A\u9650\u548C\u51FA\u6740\u6B21\u6570", "#y+1");
        await game.delayx();
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650\u548C\u51FA\u6740\u6B21\u6570+#" },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("mbxiezhi_effect");
          },
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("mbxiezhi_effect");
            }
          }
        }
      }
    }
  },
  mbyunan: {
    audio: 4,
    trigger: {
      source: "dying"
    },
    juexingji: true,
    initGroup: "wei",
    forced: true,
    skillAnimation: true,
    animationColor: "purple",
    filter(event, player) {
      return game.getRoundHistory("everything", (evt) => evt.name == "die").length > 0;
    },
    async content(event, trigger, player) {
      await player.changeGroup("qun");
      player.awakenSkill(event.name);
      const skill = "mbkechang";
      if (!player.hasSkill(skill, null, null, false)) {
        await player.addSkills(skill);
      } else {
        player.setStorage(skill, true);
        player.popup(skill, "purple");
        game.log(player, "\u5347\u7EA7\u4E86\u6280\u80FD", `#g\u3010${get.translation(skill)}\u3011`);
        await game.delayx();
      }
    },
    derivation: ["mbkechang"]
  },
  mbkechang: {
    audio: 2,
    onremove: true,
    zhuSkill: true,
    forced: true,
    trigger: {
      player: "useCard1"
    },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      return player.getStorage("mbkechang", false) === true;
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.players);
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        return player.getStorage("mbkechang", false) && ((_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.name) == "sha";
      }
    },
    derivation: ["mbkechang_rewrite"],
    global: "mbkechang_global",
    subSkill: {
      rewrite: {
        nopop: true
      },
      global: {
        charlotte: true,
        mod: {
          targetInRange(card, player) {
            if (player.group != "qun" || card.name != "sha") {
              return;
            }
            if (game.hasPlayer((current) => current.hasSkill("mbkechang"))) {
              return true;
            }
          }
        }
      }
    }
  },
  //势臧洪
  pot_liezhi: {
    audio: 2,
    enable: "chooseToUse",
    usable: 1,
    locked: false,
    mod: {
      cardUsable(card) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.potliezhi) {
          return Infinity;
        }
      }
    },
    filter(event, player) {
      return ["tao", "jiu"].some((name) => {
        const card = new lib.element.VCard({ name, isCard: true, storage: { potliezhi: true } });
        return event.filterCard(card, player, event);
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = ["tao", "jiu"].filter((name) => {
          const card = new lib.element.VCard({ name, isCard: true, storage: { potliezhi: true } });
          return event.filterCard(card, player, event);
        });
        const dialog = ui.create.dialog("\u70C8\u5FD7", [list, "vcard"], "hidden");
        dialog.direct = true;
        return dialog;
      },
      check(button) {
        if (get.event().getParent().type != "phase") {
          return 1;
        }
        const player = get.player(), card = new lib.element.VCard({ name: button.link[2], isCard: true, storage: { potliezhi: true } });
        if (button.link[2] == "tao" && player.getDamagedHp() <= 1) {
          return 0;
        }
        return player.getUseValue(card);
      },
      prompt(links) {
        return `\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${get.translation(links[0][2])}`;
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2],
            isCard: true,
            storage: {
              potliezhi: true
            }
          },
          filterCard: () => false,
          selectCard: -1,
          manualConfirm: true,
          log: false,
          popname: true,
          async precontent(event, trigger, player2) {
            event.getParent().addCount = false;
            player2.logSkill("pot_liezhi");
            await player2.loseMaxHp();
          }
        };
      }
    },
    hiddenCard(player, name) {
      return ["tao", "jiu"].includes(name);
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          if (player.maxHp <= 1) {
            return -2;
          }
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    }
  },
  pot_jugu: {
    audio: 2,
    trigger: {
      target: "useCardToTargeted"
    },
    filter(event, player) {
      return !player.isDamaged();
    },
    check(event, player) {
      return player.getHistory("useSkill", (evt) => evt.skill == "pot_jugu").length < 2;
    },
    async content(event, trigger, player) {
      await player.draw(2);
      const num = Math.min(player.countDiscardableCards(player, "he"), player.getHistory("useSkill", (evt) => evt.skill == event.name).length);
      if (num > 0) {
        await player.chooseToDiscard(num, "he", true);
      }
    }
  },
  //势陈矫
  potqingyan: {
    audio: 3,
    enable: "chooseToUse",
    onChooseToUse(event) {
      if (game.online) {
        return;
      }
      const num = Math.min(event.player.getRoundHistory("useSkill", (evt) => evt.skill == "potqingyan").length + 1, 5);
      event.set("qingyanCount", num);
    },
    filter(event, player) {
      if (player.countCards("h", (card) => card.hasGaintag("potqingyan"))) {
        return false;
      }
      if (player.countCards("h") < event.qingyanCount) {
        return false;
      }
      return ["shan", "wuxie"].some((name) => {
        const card = new lib.element.VCard({ name, isCard: true });
        return event.filterCard(card, player, event);
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = ["shan", "wuxie"].filter((name) => {
          const card = new lib.element.VCard({ name, isCard: true });
          return event.filterCard(card, player, event);
        });
        const dialog = ui.create.dialog("\u6E05\u4E25", [list, "vcard"], "hidden");
        dialog.direct = true;
        return dialog;
      },
      backup(links, player) {
        const num = get.event().qingyanCount;
        return {
          filterCard: true,
          ignoreMod: true,
          position: "h",
          selectCard: num,
          popname: true,
          viewAs: {
            name: links[0][2],
            isCard: true,
            suit: "none",
            number: null
          },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("potqingyan");
            const evt = event.result;
            await player2.showCards(evt.cards, `${get.translation(player2)}\u53D1\u52A8\u4E86\u3010\u6E05\u4E25\u3011`);
            player2.addGaintag(evt.cards, "potqingyan");
            evt.card = new lib.element.VCard({ name: evt.card.name, isCard: true });
            evt.cards = [];
          }
        };
      },
      prompt(links, player) {
        const event = get.event();
        return `###\u6E05\u4E25###\u5C55\u793A${get.cnNumber(event.qingyanCount)}\u5F20\u624B\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${get.translation(links[0][2])}`;
      }
    },
    hiddenCard(player, name) {
      if (!["shan", "wuxie"].includes(name)) {
        return false;
      }
      if (player.countCards("h", (card) => card.hasGaintag("potqingyan"))) {
        return false;
      }
      const num = player.getRoundHistory("useSkill", (evt) => evt.skill == "potqingyan").length + 1;
      return player.countCards("h") >= num;
    },
    ai: {
      order(item, player) {
        player != null ? player : player = get.player();
        return get.order({ name: "shan" }, player) + 0.1;
      },
      result: {
        player: 1
      }
    }
  },
  potceduan: {
    audio: 3,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target.inRange(player);
    },
    async content(event, trigger, player) {
      var _a;
      const { target } = event, targets = game.filterPlayer((current) => target.inRange(current) && current.countCards("h"));
      const map = await game.chooseAnyOL(targets, get.info(event.name).showCard, []).forResult();
      const cards2 = [];
      for (const target2 of targets) {
        const result = map.get(target2);
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          cards2.addArray(result.cards);
        }
      }
      if (!(cards2 == null ? void 0 : cards2.length)) {
        return;
      }
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u7B56\u65AD\u3011`).set("multipleShow", true);
      const colorMap = /* @__PURE__ */ new Map();
      for (const card of cards2) {
        const color = get.color(card);
        let num2 = 0;
        if (colorMap.has(color)) {
          num2 = colorMap.get(color);
        }
        num2++;
        colorMap.set(color, num2);
      }
      const colors = Array.from(colorMap.keys()), maxColor = colors.maxBy((color) => colorMap.get(color));
      if (!maxColor) {
        return;
      }
      const num = colorMap.get(maxColor);
      const cards22 = player.getCards("h", (card) => {
        const color = get.color(card);
        return colorMap.has(color) && colorMap.get(color) == num;
      });
      if (cards22.length) {
        const card = get.autoViewAs({ name: "sha" }, cards22);
        if (player.canUse(card, target, false, true)) {
          const next = player.useCard(card, cards22, target, false);
          await next;
          if (player.hasHistory("sourceDamage", (evt) => evt.getParent(2) == next)) {
            await player.draw();
          }
        }
      }
    },
    showCard(player, eventId) {
      const next = player.chooseCard("\u7B56\u65AD\uFF1A\u5C55\u793A\u4E00\u5F20\u624B\u724C", "h", true);
      next.set("id", eventId);
      next.set("_global_waiting", true);
      return next;
    },
    ai: {
      order(item, player) {
        player != null ? player : player = get.player();
        return get.order({ name: "sha" }, player) + 0.1;
      },
      result: {
        target(player, target) {
          const card = get.autoViewAs({ name: "sha" }, "unsure");
          if (player.canUse(card, target, false, true)) {
            return get.effect(target, card, player, target);
          }
          return 0;
        },
        player(player) {
          if (player.countCards("h") >= 4) {
            return -3;
          }
          return -1;
        }
      }
    }
  },
  //旧的势邓艾（神笔三技能互绑的三血白）
  old_pottuntian: {
    audio: "pottuntian",
    beginMarkCount: 1,
    chargeSkill: 3,
    init(player, skill) {
      const num = lib.skill[skill].beginMarkCount;
      player.addCharge(num, false);
    },
    getNum(player) {
      const num = game.getGlobalHistory("everything", (evt) => {
        if (evt.player != player || evt.name != "removeMark") {
          return false;
        }
        return evt.markName == "charge";
      }).reduce((sum, evt) => sum + evt.num, 0);
      return num;
    },
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCharge();
    },
    filterTarget(event, player, target) {
      return target.countCards("he");
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.removeCharge();
      const { cards: cards2 } = await target.chooseCard("he", true, "\u9009\u62E9\u4E00\u5F20\u724C\u7F6E\u4E8E" + get.translation(player) + "\u7684\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u300C\u7530\u300D").set("ai", (card) => {
        const player2 = get.player(), target2 = get.event().target, att = get.attitude(player2, target2);
        if (att <= 0) {
          return 6 - get.value(card);
        }
        return target2.getUseValue(card);
      }).set("target", player).forResult();
      if (cards2 == null ? void 0 : cards2.length) {
        const next = player.addToExpansion(cards2, target, "give");
        next.gaintag.add("old_pottuntian");
        await next;
      }
    },
    marktext: "\u7530",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    group: ["old_pottuntian_biyue", "old_pottuntian_addCharge"],
    subSkill: {
      biyue: {
        audio: "pottuntian",
        trigger: { player: "phaseEnd" },
        filter(event, player) {
          const num = lib.skill.old_pottuntian.getNum(player);
          return num > 0;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const num = lib.skill.old_pottuntian.getNum(player);
          if (num > 0) {
            await player.draw(num);
          }
        }
      },
      addCharge: {
        audio: "pottuntian",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          if (player == _status.currentPhase || !player.countCharge(true)) {
            return false;
          }
          if (event.name != "addToExpansion") {
            if (event.name == "lose" && event.getlx !== false) {
              for (var i in event.gaintag_map) {
                if (event.gaintag_map[i].includes("old_pottuntian")) {
                  return true;
                }
              }
            }
            if (game.getGlobalHistory("cardMove", (evt2) => {
              if (evt2.name != "lose" || event != evt2.getParent()) {
                return false;
              }
              for (var i2 in evt2.gaintag_map) {
                if (evt2.gaintag_map[i2].includes("old_pottuntian") && evt2.player == player) {
                  return true;
                }
              }
              return false;
            }).length) {
              return true;
            }
          }
          if (event.name == "gain" && event.player == player) {
            return false;
          }
          const evt = event.getl(player);
          return evt && evt.cards2 && evt.cards2.length > 0;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.addCharge(1);
        }
      }
    },
    ai: {
      order: 7,
      result: {
        player(player, target) {
          return get.effect(target, { name: "shunshou_copy2" }, player, player);
        }
      },
      //剩下这部分ai直接照抄手杀界屯田力
      effect: {
        target() {
          return lib.skill.tuntian.ai.effect.target.apply(this, arguments);
        }
      },
      threaten(player, target) {
        if (target.countCards("h") == 0) {
          return 2;
        }
        return 0.5;
      },
      nodiscard: true,
      nolose: true,
      notemp: true
    }
  },
  old_potjixi: {
    audio: "potjixi",
    mod: {
      targetInRange(card) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.old_potjixi) {
          return true;
        }
      }
    },
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      if (player.hasSkill("old_pottuntian", null, null, false) && player.hasMark("old_potzaoxian") && player.getExpansions("old_pottuntian").some((card) => card.name == name)) {
        return true;
      }
    },
    filter(event, player) {
      if (event.responded || event.old_potjixi || !player.hasSkill("old_pottuntian", null, null, false) || !player.hasMark("old_potzaoxian")) {
        return false;
      }
      return player.getExpansions("old_pottuntian").some((card) => event.filterCard(get.autoViewAs({ name: card.name, nature: card.nature, storage: { old_potjixi: true } }, [card]), player, event));
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u6025\u88AD", player.getExpansions("old_pottuntian"), "hidden");
      },
      filter(button, player) {
        const evt = _status.event.getParent();
        return evt.filterCard(get.autoViewAs({ name: button.link.name, nature: button.link.nature, storage: { old_potjixi: true } }, [button.link]), player, evt);
      },
      check(button) {
        const card = button.link, player = get.player();
        return player.getUseValue({
          name: card.name,
          nature: card.nature,
          storage: { old_potjixi: true }
        });
      },
      backup(links, player) {
        return {
          audio: "potjixi",
          filterCard(card) {
            return card === lib.skill.old_potjixi_backup.card;
          },
          selectCard: -1,
          viewAs: {
            name: links[0].name,
            nature: links[0].nature,
            storage: { old_potjixi: true }
          },
          card: links[0],
          position: "x",
          async precontent(event, trigger, player2) {
            var _a, _b, _c;
            player2.removeMark("old_potzaoxian", 1);
            event.result.card = get.autoViewAs((_a = event.result.cards) == null ? void 0 : _a[0]);
            (_b = event.getParent()) == null ? void 0 : _b.set("addCount", false);
            game.log((_c = event.result.cards) == null ? void 0 : _c[0], "\u4E0D\u8BA1\u5165\u6B21\u6570");
          }
        };
      },
      prompt(links, player) {
        return "\u6025\u88AD\uFF1A\u8BF7\u9009\u62E9" + get.translation(links[0]) + "\u7684\u76EE\u6807";
      }
    },
    ai: {
      combo: ["old_pottuntian", "old_potzaoxian"],
      effect: {
        target(card, player, target, effect) {
          if (get.tag(card, "respondShan")) {
            return 0.7;
          }
          if (get.tag(card, "respondSha")) {
            return 0.7;
          }
        }
      },
      order: 9,
      respondShan: true,
      respondSha: true,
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
      backup: { audio: "potjixi" }
    }
  },
  old_potzaoxian: {
    audio: "potzaoxian",
    trigger: {
      global: "phaseEnd"
    },
    filter(event, player) {
      if (!player.hasSkill("old_pottuntian", null, null, false)) {
        return false;
      }
      const num = player.countCharge();
      return [0, 3].includes(num);
    },
    forced: true,
    async content(event, trigger, player) {
      player.addMark("old_potzaoxian", 1);
    },
    marktext: "\u5CE5",
    intro: {
      name: "\u5CE5\u5D58",
      content: "mark"
    },
    ai: {
      combo: ["old_pottuntian", "old_potjixi"]
    }
  },
  //势桓阶（传奇搅屎棍，新时代鲁大师）
  potgongmou: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        if (target == player || target.countCards("h") + player.countCards("h") == 0) {
          return false;
        }
        return true;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget("\u4F60\u53EF\u53D1\u52A8\u5171\u8C0B\uFF0C\u4E0E1\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u624B\u724C\u5E76\u83B7\u5F97\u6280\u80FD", (card, player2, target) => {
        if (target == player2 || target.countCards("h") + player2.countCards("h") == 0) {
          if (target != player2) {
            target.prompt("\u6CA1\u724C\u4EA4\u6362", "fire");
          }
          return false;
        }
        return true;
      }).set("ai", (target) => {
        const player2 = get.player();
        return -get.attitude(player2, target) * (target.countCards("h") - player2.countCards("h"));
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.swapHandcards(target);
      await player.addTempSkills(get.info(event.name).derivation[0]);
      await target.addTempSkills(get.info(event.name).derivation[1]);
    },
    derivation: ["qice", "kanpo"],
    ai: {
      threaten: 3
    }
  },
  potzhengshuo: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    filter(event, player) {
      return true;
    },
    filterTarget: true,
    selectTarget: -1,
    multiline: true,
    multitarget: true,
    line: "thunder",
    prompt: "\u4F60\u53EF\u4EE4\u5168\u573A\u89D2\u8272\u4F9D\u6B21\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u6D17\u724C\u5E76\u91CD\u65B0\u5206\u53D1\u624B\u724C",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const { targets } = event;
      player.chat("\u65B0\u5E74\u597D\u554A\uFF01");
      await game.doAsyncInOrder(targets, async (target) => target.modedDiscard(target.getCards("h")));
      await game.washCard();
      player.chat("\u53D1\u724C\uFF01");
      await game.asyncDraw(targets.sortBySeat(), 4);
    },
    ai: {
      //贯彻搅屎棍精神，有大直接开
      //孩子们，有人对这个AI哈气了
      order: 114514,
      threaten: 1919810,
      result: {
        player(player, target) {
          if (player.hasUnknown()) {
            return 0;
          }
          return game.countPlayer((current) => {
            const att = Math.sign(Math.sign(get.attitude(player, current)) - 0.5);
            return (4 - current.countCards("h")) * att;
          });
        }
      }
    }
  },
  //势辛宪英
  potjiejie: {
    global: "potjiejie_global",
    audio: 2,
    subSkill: {
      global: {
        audio: "potjiejie",
        enable: "phaseUse",
        filter(event, player) {
          if (player != _status.currentPhase) {
            return false;
          }
          if (!player.countCards("h") || player.hasSkill("potjiejie_used")) {
            return false;
          }
          return game.hasPlayer((current) => current.hasSkill("potjiejie"));
        },
        filterTarget(card, player, target) {
          return target.hasSkill("potjiejie");
        },
        selectTarget() {
          if (game.countPlayer((current) => {
            return current.hasSkill("potjiejie");
          }) > 1) {
            return 1;
          }
          return -1;
        },
        prompt() {
          const player = get.player(), targets = game.filterPlayer((current) => {
            return current.hasSkill("potjiejie");
          });
          let list = get.translation(targets);
          if (targets.length > 1) {
            list += "\u4E2D\u7684\u4E00\u4EBA";
          }
          if (targets.length == 1 && targets[0] == player) {
            return "\u89C2\u770B\u81EA\u5DF1\u624B\u724C\u5E76\u9009\u62E9\u82B1\u8272\u6267\u884C\u5BF9\u5E94\u6548\u679C";
          }
          return `\u4EE4${list}\u89C2\u770B\u4F60\u7684\u624B\u724C\u5E76\u9009\u62E9\u82B1\u8272\u6267\u884C\u6548\u679C`;
        },
        prepare(cards2, player, targets) {
          targets[0].logSkill("potjiejie", [player]);
        },
        log: false,
        manualConfirm: true,
        async content(event, trigger, player) {
          var _a;
          const target = event.target;
          player.addTempSkill("potjiejie_used", "phaseUseAfter");
          game.addCardKnower(player.getCards("h"), target);
          player.getHistory("custom").push({
            potjiejie: true,
            suits: player.getCards("h").map((card) => get.suit(card, player)).toUniqued(),
            target
          });
          const list = get.addNewRowList(player.getCards("h"), "suit", player);
          const result = await target.chooseButton([
            [
              [[`\u8BEB\u8282\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u82B1\u8272<div class="text center">\u82E5${get.translation(player)}\u624B\u724C\u5305\u542B\u6B64\u82B1\u8272\uFF0C\u5176\u672C\u56DE\u5408\u4F7F\u7528\u6B64\u82B1\u8272\u7684\u724C\u65E0\u6B21\u6570\u9650\u5236\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u4F59\u82B1\u8272\u7684\u624B\u724C\uFF0C\u5426\u5219\u5176\u83B7\u5F97\u6B64\u82B1\u8272\u7684\u4E00\u5F20\u724C</div>`], "addNewRow"],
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
          ]).set("ai", (button) => {
            const { player: player2, target: target2 } = get.event();
            const att = get.attitude(player2, target2);
            const { links } = button;
            const hs = target2.getCards("h");
            if (att > 0) {
              if (!links.length) {
                return 2;
              }
              if (links.filter((card) => card.name == "sha" && target2.getUseValue(card, true, false)).length > 1 && hs.length - links.length < 3) {
                return 1;
              }
              return get.event().getRand();
            } else if (att <= 0) {
              if (!links.length) {
                return 0;
              }
              if (links.length < 2) {
                return 2;
              }
              if (links.filter((card) => card.name == "sha" && target2.getUseValue(card, true, false)).length < 2) {
                return 1;
              }
              return 0;
            }
          }).set("target", player).forResult();
          if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
            const [choice] = result.links;
            game.log(target, "\u9009\u62E9\u4E86" + get.translation(choice));
            target.popup(choice);
            if (player.hasCard((card) => get.suit(card, player) == choice, "h")) {
              const skill = "potjiejie_effect";
              player.markAuto(skill, [choice]);
              player.addTip(
                skill,
                `\u8BEB\u8282${player.getStorage(skill).sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a)).map((suit) => get.translation(suit)).join("")}`
              );
              player.addTempSkill(skill);
              await player.modedDiscard(player.getCards("h", (card) => get.suit(card, player) != choice));
            } else {
              const card = get.cardPile((card2) => {
                return get.suit(card2) == choice;
              });
              if (card) {
                await player.gain(card, "gain2");
              }
            }
          }
          if (target.countMark("potjiejie_blocker") >= 2) {
            return;
          }
          let getSuits = (current) => current.getRoundHistory("custom", (evt) => {
            return (evt == null ? void 0 : evt.potjiejie) && evt.target == target;
          }).reduce((arr, evt) => arr.addArray((evt == null ? void 0 : evt.suits) || []), []);
          const num = getSuits(player).length;
          if (!game.hasPlayer((current) => current != player && getSuits(current).length >= num)) {
            target.addTempSkill("potjiejie_blocker", { global: "roundStart" });
            target.addMark("potjiejie_blocker", 1, false);
            await target.useSkill("potqingshi", [player]);
          }
        },
        ai: {
          order: 5,
          result: {
            player(player, target) {
              return get.attitude(player, target);
            }
          }
        }
      },
      blocker: {
        charlotte: true,
        onremove: true
      },
      used: {
        charlotte: true
      },
      effect: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        mark: true,
        intro: {
          content: (storage) => `\u672C\u56DE\u5408\u4F7F\u7528${get.translation(storage)}\u724C\u65E0\u6B21\u6570\u9650\u5236`
        },
        mod: {
          cardUsable(card, player) {
            const list = player.getStorage("potjiejie_effect");
            const suit = get.suit(card);
            if (suit === "unsure" || list.includes(suit)) {
              return Infinity;
            }
          }
        }
      }
    }
  },
  potqingshi: {
    audio: 4,
    logAudio(event, player, triggername, _, costResult) {
      let target;
      if (event.name == "useSkill") {
        target = event.targets[0];
      } else {
        target = costResult.targets[0];
      }
      if (player.getFriends(true).includes(target)) {
        return ["potqingshi1.mp3", "potqingshi2.mp3"];
      }
      return ["potqingshi3.mp3", "potqingshi4.mp3"];
    },
    trigger: {
      player: "damageEnd"
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        if (player2.getFriends(true).includes(target)) {
          return get.effect(player2, { name: "draw" }, player2, player2) + get.effect(target, { name: "draw" }, player2, player2) > 0;
        }
        return get.effect(target, { name: "guohe_copy2" }, target, player2) + get.effect(player2, { name: "guohe_copy2" }, player2, player2) > 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (player.getFriends(true).includes(target)) {
        await game.asyncDraw([player, target]);
      } else {
        await player.chooseToDiscard(true, "he");
        await player.discardPlayerCard(target, "he", true);
      }
    }
  },
  //陈祇
  mbquanchong: {
    audio: 4,
    logAudio: (index) => typeof index == "number" ? `mbquanchong${index}.mp3` : 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    forced: true,
    round: 1,
    filter(event, player) {
      return player.countDiscardableCards(player, "he");
    },
    async content(event, trigger, player) {
      if (player.countDiscardableCards(player, "he")) {
        await player.modedDiscard(player.getCards("he"));
        player.insertPhase();
        if (!player.isMaxHp(true)) {
          player.when({ player: "phaseBegin" }, false).assign({ firstDo: true }).filter((evt) => evt.skill == event.name).step(async (event2, trigger2, player2) => {
            player2.logSkill("mbquanchong", null, null, null, [get.rand(3, 4)]);
            await player2.loseHp();
          }).finish();
        }
      }
    }
  },
  mbrenxing: {
    audio: 2,
    trigger: { global: ["loseAfter", "loseAsyncAfter"] },
    filter(event, player) {
      var _a;
      if (game.players.every((target) => {
        var _a2, _b;
        return !((_b = (_a2 = event.getl(target)) == null ? void 0 : _a2.cards) == null ? void 0 : _b.length);
      }) || event.getParent("phaseDiscard", true)) {
        return false;
      }
      if (player.countMark("mbrenxing_used") >= 2) {
        return false;
      }
      return game.getGlobalHistory("everything", (evt) => {
        if (!["lose", "loseAsync"].includes(evt.name) || evt.type != "discard" || evt.getParent("phaseDiscard", true)) {
          return false;
        }
        return game.players.some((target) => {
          var _a2, _b;
          return (_b = (_a2 = evt.getl(target)) == null ? void 0 : _a2.cards) == null ? void 0 : _b.length;
        });
      }).indexOf(event) == 0 && (((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) || game.hasPlayer((current) => {
        return ["useCard", "respond"].every((key) => !current.getHistory(key, (evt) => {
          var _a2;
          return ((_a2 = evt.card) == null ? void 0 : _a2.name) == "sha";
        }).length) && current.countDiscardableCards(player, "he");
      }));
    },
    async cost(event, trigger, player) {
      const result = await player.chooseButtonTarget({
        createDialog: [
          "\u4EFB\u884C\uFF1A\u4F60\u53EF\u9009\u62E9\u4E00\u9879",
          [
            [
              ["draw", "\u4F60\u4E0E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C"],
              ["discard", "\u5F03\u7F6E\u4E00\u540D\u672C\u56DE\u5408\u672A\u4F7F\u7528\u6216\u6253\u51FA\u8FC7\u3010\u6740\u3011\u7684\u89D2\u8272\u4E00\u5F20\u724C"]
            ],
            "textbutton"
          ]
        ],
        noShas: (() => {
          return game.filterPlayer((current) => {
            return ["useCard", "respond"].every((key) => !current.getHistory(key, (evt) => {
              var _a;
              return ((_a = evt.card) == null ? void 0 : _a.name) == "sha";
            }).length) && current.countDiscardableCards(player, "he");
          });
        })(),
        filterButton(button) {
          var _a, _b;
          if (button.link == "discard") {
            return (_a = get.event().noShas) == null ? void 0 : _a.length;
          }
          return (_b = _status.currentPhase) == null ? void 0 : _b.isIn();
        },
        selectTarget() {
          var _a, _b;
          const link = (_b = (_a = ui.selected.buttons) == null ? void 0 : _a[0]) == null ? void 0 : _b.link;
          return link == "discard" ? 1 : -1;
        },
        filterTarget(card, player2, target) {
          var _a, _b, _c;
          const link = (_b = (_a = ui.selected.buttons) == null ? void 0 : _a[0]) == null ? void 0 : _b.link;
          if (link == "discard") {
            return (_c = get.event().noShas) == null ? void 0 : _c.includes(target);
          }
          return target == _status.currentPhase || target == player2;
        },
        ai1(button) {
          const player2 = get.player();
          const target = _status.currentPhase;
          if (button.link === "draw" && (target == null ? void 0 : target.isIn())) {
            return get.effect(target, { name: "draw" }, target, player2) + get.effect(player2, { name: "draw" }, player2, player2);
          } else {
            return Math.max(...game.filterPlayer().map((current) => get.effect(current, { name: "guohe_copy2" }, player2, player2)));
          }
        },
        ai2(target) {
          const player2 = get.player();
          return get.effect(target, { name: "guohe_copy2" }, player2, player2);
        }
      }).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        targets: result == null ? void 0 : result.targets,
        cost_data: result == null ? void 0 : result.links
      };
    },
    async content(event, trigger, player) {
      const { targets, cost_data: choice } = event, name = "mbrenxing_used";
      player.addTempSkill(name, "roundStart");
      player.addMark(name, 1, false);
      if (choice.includes("draw")) {
        if (player == _status.currentPhase) {
          targets.push(player);
        }
        await game.asyncDraw(targets);
      } else {
        await player.discardPlayerCard(event.targets[0], "he", true);
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //势鲁肃
  pothaoshi: {
    audio: 3,
    logAudio: () => 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target != player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target != player2;
      }).set("ai", (target) => {
        return get.attitude(get.player(), target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], skill = event.name + "_clear";
      target.markAuto(event.name + "_use", player);
      target.addAdditionalSkill(`${event.name}_use_${player.playerid}`, event.name + "_use");
      player.addTempSkill(skill, { player: "phaseBegin" });
      player.storage[skill].set(target, 2);
      player.addTip(
        skill,
        [...player.storage[skill].entries()].map(([target2, num]) => {
          return `${get.translation(skill)}${get.translation(target2)} ${num}`;
        }).join("<br>")
      );
      player.addTempSkill(event.name + "_change", { player: "phaseBegin" });
    },
    group: ["pothaoshi_draw"],
    subSkill: {
      tag: {},
      draw: {
        audio: "pothaoshi",
        logAudio: () => "pothaoshi3.mp3",
        trigger: { player: "loseAfter" },
        forced: true,
        locked: false,
        filter(event, player) {
          var _a, _b;
          const storage = player.storage["pothaoshi_clear"], target = event.getParent().pothaoshi;
          return ((_b = (_a = event.getl(player)) == null ? void 0 : _a.hs) == null ? void 0 : _b.length) && !player.countCards("h") && (storage == null ? void 0 : storage.has(target)) && storage.get(target) > 0;
        },
        async content(event, trigger, player) {
          const skill = "pothaoshi_clear";
          player.storage[skill].set(trigger.getParent().pothaoshi, player.storage[skill].get(trigger.getParent().pothaoshi) - 1);
          player.addTip(
            skill,
            [...player.storage[skill].entries()].map(([target, num]) => {
              return `${get.translation(skill)}${get.translation(target)} ${num}`;
            }).join("<br>")
          );
          await player.drawTo(3);
        }
      },
      clear: {
        charlotte: true,
        init(player, skill) {
          player.storage[skill] = /* @__PURE__ */ new Map([]);
        },
        onremove(player, skill) {
          [...player.storage[skill].entries()].forEach(([target, num]) => {
            target.unmarkAuto("pothaoshi_use", [player]);
            lib.skill.pothaoshi_use.init(target, "pothaoshi_use");
            target.removeAdditionalSkill(`pothaoshi_use_${player.playerid}`);
          });
          player.removeTip(skill);
          delete player.storage[skill];
        }
      },
      change: {
        trigger: {
          global: ["loseEnd", "loseAsyncEnd", "gainEnd", "addToExpansionEnd", "equipEnd", "addJudgeEnd"]
        },
        silent: true,
        charlrotte: true,
        filter(event, player) {
          var _a, _b, _c, _d, _e;
          return ((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length) || ((_e = (_d = (_c = event.getl) == null ? void 0 : _c.call(event, player)) == null ? void 0 : _d.hs) == null ? void 0 : _e.length);
        },
        forceDie: true,
        async content(event, trigger, player) {
          var _a, _b, _c;
          const toAdd = ((_a = trigger.getg) == null ? void 0 : _a.call(trigger, player)) || [], toRemove = ((_c = (_b = trigger.getl) == null ? void 0 : _b.call(trigger, player)) == null ? void 0 : _c.hs) || [];
          event.set("toAdd", toAdd);
          event.set("toRemove", toRemove);
          await event.trigger("pothaoshiChange");
        }
      },
      use: {
        init(player, skill) {
          const toRemove = player.getCards("s", (card) => card.hasGaintag("pothaoshi_tag"));
          game.deleteFakeCards(toRemove);
          const cards2 = player.getStorage(skill).reduce((cards3, target) => {
            const fake = target.isAlive() && target.countCards("h") ? game.createFakeCards(target.getCards("h")) : [];
            return cards3.addArray(fake);
          }, []);
          player.directgains(cards2, null, "pothaoshi_tag");
        },
        onremove(player, skill) {
          const toRemove = player.getCards("s", (card) => card.hasGaintag("pothaoshi_tag"));
          game.deleteFakeCards(toRemove);
        },
        mark: true,
        intro: {
          content: "\u4F60\u53EF\u4EE5\u5982\u624B\u724C\u822C\u4F7F\u7528\u6216\u6253\u51FA<span class=thundertext>$</span>\u7684\u624B\u724C"
        },
        forced: true,
        popup: false,
        delay: false,
        charlotte: true,
        trigger: {
          player: ["useCardBefore", "respondBefore"],
          global: ["pothaoshiChange"]
        },
        filter(event, player) {
          if (["useCard", "respond"].includes(event.name)) {
            const cards2 = player.getCards("s", (card) => card.hasGaintag("pothaoshi_tag"));
            return event.cards && event.cards.some((card) => cards2.includes(card));
          }
          return player.getStorage("pothaoshi_use").includes(event.player);
        },
        async content(event, trigger, player) {
          const tag = "pothaoshi_tag";
          if (["useCard", "respond"].includes(trigger.name)) {
            trigger.set("pothaoshi", player);
            const real = player.getStorage(event.name).reduce((cards2, target) => {
              const hs = target.isAlive() && target.countCards("h") ? target.getCards("h") : [];
              return cards2.addArray(hs);
            }, []);
            for (let i = 0; i < trigger.cards.length; i++) {
              const card = trigger.cards[i];
              const cardx = real.find((cardx2) => cardx2.cardid == card._cardid);
              if (cardx) {
                trigger.cards[i] = cardx;
                trigger.card.cards[i] = cardx;
              }
            }
          } else {
            game.deleteFakeCards(player.getCards("s", (card) => trigger.toRemove.find((cardx) => cardx.cardid == card._cardid)));
            player.directgains(game.createFakeCards(trigger.toAdd), null, tag);
          }
        }
      }
    }
  },
  potdimeng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.countPlayer() > 1;
    },
    filterTarget(card, player, target) {
      const selected = ui.selected.targets;
      if (!selected.length) {
        return true;
      }
      return Math.abs(target.countCards("h") - selected[0].countCards("h")) <= 3;
    },
    complexTarget: true,
    selectTarget: 2,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      var _a;
      const { targets } = event, num = player.getDamagedHp();
      await targets[0].swapHandcards(targets[1]);
      if (num == 0) {
        return;
      }
      const discard = Math.min(num, player.countDiscardableCards(player, "he")), count = targets[0].countCards("h") - targets[1].countCards("h");
      if (discard == 0 && count == 0) {
        return;
      }
      if (count == 0) {
        await player.chooseToDiscard(`\u7F14\u76DF\uFF1A\u662F\u5426\u5F03\u7F6E${get.cnNumber(discard)}\u5F20\u724C\uFF1F`, discard, "he");
        return;
      }
      const target = targets.sort((a, b) => a.countCards("h") - b.countCards("h"))[0];
      if (discard == 0) {
        const result2 = await player.chooseBool(`\u7F14\u76DF\uFF1A\u662F\u5426\u4EE4${get.translation(target)}\u6478${get.cnNumber(num)}\u5F20\u724C\uFF1F`).set("choice", get.effect(target, { name: "draw" }, player, player) > 0).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          await target.draw(num);
        }
        return;
      }
      const result = await player.chooseToDiscard(`\u7F14\u76DF\uFF1A\u5F03\u7F6E${get.cnNumber(discard)}\u5F20\u724C\u6216\u4EE4${get.translation(target)}\u6478${get.cnNumber(num)}\u5F20\u724C`, discard, "he").set("targetx", target).set("ai", (card) => {
        const player2 = get.player(), target2 = get.event().targetx, eff = get.effect(target2, { name: "wuzhong" }, player2, player2);
        if (eff > 0) {
          return 0;
        }
        return 6.5 - get.value(card);
      }).forResult();
      if (!((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        await target.draw(num);
      }
    },
    ai: {
      order: 6,
      threaten: 3,
      expose: 0.9,
      result: {
        target(player, target) {
          const list = [];
          const num = player.getDamagedHp();
          const players = game.filterPlayer();
          if (ui.selected.targets.length == 0) {
            for (let i = 0; i < players.length; i++) {
              if (players[i] != player && get.attitude(player, players[i]) > 3) {
                list.push(players[i]);
              }
            }
            list.sort(function(a, b) {
              return a.countCards("h") - b.countCards("h");
            });
            if (target == list[0]) {
              return get.attitude(player, target);
            }
            return -get.attitude(player, target);
          } else {
            const from = ui.selected.targets[0];
            for (let i = 0; i < players.length; i++) {
              if (players[i] != player && get.attitude(player, players[i]) < 1) {
                list.push(players[i]);
              }
            }
            list.sort(function(a, b) {
              return b.countCards("h") - a.countCards("h");
            });
            if (from.countCards("h") >= list[0].countCards("h")) {
              return -get.attitude(player, target);
            }
            for (let i = 0; i < list.length && from.countCards("h") < list[i].countCards("h"); i++) {
              if (list[i].countCards("h") - from.countCards("h") <= num) {
                const count = list[i].countCards("h") - from.countCards("h");
                if (count < 2 && from.countCards("h") >= 2) {
                  return -get.attitude(player, target);
                }
                if (target == list[i]) {
                  return get.attitude(player, target);
                }
                return -get.attitude(player, target);
              }
            }
          }
        }
      }
    }
  },
  //孙峻
  mbxiongtu: {
    audio: 4,
    logAudio: (index) => typeof index === "number" ? `mbxiongtu${index}.mp3` : 2,
    enable: "phaseUse",
    usable(skill, player) {
      return player.hasSkill(skill + "_double") ? 2 : 1;
    },
    filter(event, player) {
      return game.hasPlayer((target) => target.hasCards("h") && target != player);
    },
    filterTarget(card, player, target) {
      return target.hasCards("h") && target != player;
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      if (!target.hasCards("h")) {
        return;
      }
      const result = await player.choosePlayerCard(`\u51F6\u56FE\uFF1A\u8BF7\u5C55\u793A${get.translation(target)}\u7684\u4E00\u5F20\u624B\u724C`, target, "h", true).forResult();
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        const card = result.cards[0];
        await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
        const num = lib.suit.slice(0).removeArray(
          get.discarded().map((card2) => get.suit(card2)).unique()
        ).length;
        const resultx = num > 0 ? await player.chooseToDiscard({
          prompt: `\u51F6\u56FE\uFF1A\u5F03\u7F6E${num}\u5F20\u724C\u5BF9${get.translation(target)}\u9020\u62101\u70B9\u4F24\u5BB3\u6216\u53D6\u6D88\u5E76\u5F03\u7F6E${get.translation(card)}`,
          position: "he",
          selectCard: num,
          ai(card2) {
            if (get.event().num > 2) {
              return 0;
            }
            return 6 - get.value(card2);
          }
        }).set("num", num).forResult() : await player.chooseBool({
          prompt: `\u51F6\u56FE\uFF1A\u5BF9${get.translation(target)}\u9020\u62101\u70B9\u4F24\u5BB3\u6216\u53D6\u6D88\u5E76\u5F03\u7F6E${get.translation(card)}`,
          ai() {
            const { player: player2, target: target2 } = get.event();
            if (get.damageEffect(target2, player2, player2) > 0) return true;
            return false;
          }
        }).set("target", target).forResult();
        if (resultx == null ? void 0 : resultx.bool) {
          player.logSkill("mbxiongtu", [target], null, null, [get.rand(3, 4)]);
          await target.damage();
        } else {
          await target.modedDiscard(card, player);
        }
        player.addTempSkill(event.name + "_effect");
      }
    },
    ai: {
      order: 1,
      result: {
        target: -1
      }
    },
    subSkill: {
      effect: {
        audio: "mbxiongtu",
        charlotte: true,
        forced: true,
        trigger: {
          source: "damageSource"
        },
        filter(event, player) {
          return event.getParent().name != "mbxiongtu";
        },
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          player.addTempSkill("mbxiongtu_double", "phaseChange");
          await player.draw();
        },
        mark: true,
        intro: {
          content: "\u4E0B\u6B21\u4E0D\u56E0\u6B64\u6280\u80FD\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u6478\u4E00\u5F20\u724C\u5E76\u6539\u4E3A\u9650\u4E24\u6B21"
        }
      },
      double: {
        charlotte: true
      }
    }
  },
  mbxianshuai: {
    audio: 2,
    init(player, skill) {
      player.addSkill(skill + "_record");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_record");
    },
    mod: {
      cardUsable(card, player, num) {
        if (_status.currentPhase != player) {
          return;
        }
        const cards2 = card.cards;
        if (cards2.length == 1) {
          if (player.getCards("h").includes(cards2[0]) && !player.getStorage("mbxianshuai_record").includes(get.suit(cards2[0], player))) {
            return Infinity;
          }
        }
        return;
      }
    },
    trigger: { player: "useCard1" },
    filter(event, player) {
      if (_status.currentPhase != player) {
        return false;
      }
      return event.mbxianshuai && event.addCount !== false;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.addCount = false;
      const stat = player.getStat().card, name = trigger.card.name;
      if (typeof stat[name] === "number") {
        stat[name]--;
      }
    },
    subSkill: {
      record: {
        init(player, skill) {
          if (_status.currentPhase != player) {
            return;
          }
          const suits = player.getHistory("lose", (evt) => {
            var _a;
            if ((evt.relatedEvent || evt.getParent()).name != "useCard") {
              return false;
            }
            return evt.cards.length == 1 && ((_a = evt.hs) == null ? void 0 : _a.length) == 1;
          }).map((evt) => {
            var _a;
            return get.suit((_a = evt.getParent()) == null ? void 0 : _a.card);
          }).unique();
          if (suits.length) {
            player.addTempSkill("mbxianshuai_clear");
            player.markAuto(
              skill,
              suits.sort((a, b) => lib.suit.indexOf(a) - lib.suit.indexOf(b))
            );
            player.addTip(skill, `${get.translation(skill)} ${player.getStorage(skill).reduce((str, suit) => str += get.translation(suit), "")}`);
          }
        },
        trigger: { player: "useCard0" },
        charlotte: true,
        silent: true,
        filter(event, player) {
          if (_status.currentPhase != player) {
            return false;
          }
          return event.cards.length == 1 && !player.getStorage("mbxianshuai_record").includes(get.suit(event.card)) && player.hasHistory("lose", (evt) => {
            var _a;
            const evtx = evt.relatedEvent || evt.getParent();
            return evtx == event && ((_a = evt.hs) == null ? void 0 : _a.length) == 1;
          });
        },
        async content(event, trigger, player) {
          trigger.set("mbxianshuai", true);
          player.addTempSkill("mbxianshuai_clear");
          player.markAuto(event.name, get.suit(trigger.card));
          player.storage[event.name] = player.getStorage(event.name).sort((a, b) => lib.suit.indexOf(a) - lib.suit.indexOf(b));
          player.addTip(event.name, `${get.translation(event.name)} ${player.getStorage(event.name).reduce((str, suit) => str += get.translation(suit), "")}`);
        },
        intro: {
          content: "\u5DF2\u4F7F\u7528\u8FC7\u7684\u82B1\u8272:$"
        }
      },
      clear: {
        onremove(player, skill) {
          delete player.storage.mbxianshuai_record;
          player.unmarkSkill("mbxianshuai_record");
          player.removeTip("mbxianshuai_record");
        },
        charlotte: true
      }
    }
  },
  //势魏延
  potzhongao: {
    audio: 5,
    dutySkill: true,
    derivation: ["potkuanggu", "potkuanggu_pot_weiyan_achieve", "kunfen"],
    group: ["potzhongao_start", "potzhongao_achieve", "potzhongao_fail"],
    subSkill: {
      start: {
        audio: "potzhongao1.mp3",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        filter(event, player) {
          return event.name != "phase" || game.phaseNumber == 0;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          await player.addSkills("potkuanggu");
        }
      },
      achieve: {
        audio: ["potzhongao2.mp3", "potzhongao3.mp3"],
        trigger: {
          source: "dieAfter"
        },
        forced: true,
        locked: false,
        skillAnimation: true,
        animationColor: "fire",
        async content(event, trigger, player) {
          player.awakenSkill(event.name.slice(0, -8));
          game.log(player, "\u6210\u529F\u5B8C\u6210\u4F7F\u547D");
          player.changeSkin("potzhongao", "pot_weiyan_achieve");
          game.broadcastAll(() => {
            _status.tempMusic = "effect_yinzhanBGM";
            game.playBackgroundMusic();
          });
          player.setStorage("potkuanggu", 1);
          const num1 = player.countMark("potzhuangshi_limit"), num2 = player.countMark("potzhuangshi_directHit");
          if (num2 > 0) {
            await player.draw();
          }
          if (num1 > 0) {
            if (!player.isDamaged()) {
              await player.draw();
            } else {
              await player.recover();
            }
          }
        }
      },
      fail: {
        audio: ["potzhongao4.mp3", "potzhongao5.mp3"],
        trigger: {
          player: ["dying", "phaseUseBegin"]
        },
        filter(event, player) {
          return event.name == "dying" || !event.usedZhuangshi;
        },
        lastDo: true,
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.awakenSkill(event.name.slice(0, -5));
          game.log(player, "\u4F7F\u547D\u5931\u8D25");
          player.changeSkin("potzhongao", "pot_weiyan_fail");
          game.broadcastAll(() => {
            _status.tempMusic = "effect_tuishouBGM";
            game.playBackgroundMusic();
          });
          await player.changeSkills(["kunfen"], ["potzhuangshi"]);
        }
      }
    }
  },
  potzhuangshi: {
    audio: 2,
    audioname: ["pot_weiyan_achieve"],
    trigger: {
      player: "phaseUseBegin"
    },
    async cost(event, trigger, player) {
      const { bool: bool1, cards: cards2 } = await player.chooseToDiscard(get.prompt(event.skill), [1, Infinity], "h", "allowChooseAll").set("prompt2", "\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u4EE4\u4F60\u6B64\u9636\u6BB5\u4F7F\u7528\u7684\u524D\u7B49\u91CF\u5F20\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u53EF\u88AB\u54CD\u5E94").set("ai", (card) => {
        const player2 = get.player();
        let num = Math.floor(player2.countCards("h") / 2);
        if (!game.hasPlayer((current) => get.attitude(player2, current) < 0)) {
          num = 1;
        }
        if (ui.selected.cards.length < num && card.name != "du") {
          if (get.tag(card, "damage")) {
            return 0.1 - ui.selected.cards.length;
          }
          return 7 - get.value(card);
        }
        return 0;
      }).set("chooseonly", true).forResult();
      if (bool1 && cards2.length) {
        game.broadcastAll((cards3) => {
          cards3.forEach((card) => card.addGaintag("potzhuangshi_tag"));
        }, cards2);
      }
      const { bool: bool2, numbers } = await player.chooseNumbers(get.prompt(event.skill), [
        {
          prompt: "\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B\u503C\uFF0C\u4EE4\u4F60\u6B64\u9636\u6BB5\u4F7F\u7528\u7684\u524D\u7B49\u91CF\u5F20\u724C\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236",
          min: 1,
          max: player.getHp()
        }
      ]).set("processAI", () => {
        const player2 = get.player();
        if (player2.hp < 2 || !game.hasPlayer((current) => get.attitude(player2, current) < 0)) {
          return false;
        }
        let num = Math.min(Math.floor(player2.countCards("h") / 2), player2.hp - 1);
        return [num];
      }).forResult();
      event.result = {
        bool: bool1 || bool2,
        cards: cards2,
        cost_data: numbers
      };
      player.removeGaintag("potzhuangshi_tag");
    },
    async content(event, trigger, player) {
      trigger.set("usedZhuangshi", true);
      const { cards: cards2, cost_data: numbers } = event;
      if (cards2) {
        const number = cards2.length;
        player.addTempSkill("potzhuangshi_directHit", "phaseChange");
        player.addMark("potzhuangshi_directHit", number, false);
        player.addTip("potzhuangshi_directHit", `\u4E0D\u53EF\u54CD\u5E94 ${number}`);
      }
      if (numbers) {
        const number = numbers[0];
        player.addTempSkill("potzhuangshi_limit", "phaseChange");
        player.addMark("potzhuangshi_limit", number, false);
        player.addTip("potzhuangshi_limit", `\u4E0D\u8BA1\u6B21\u6570 ${number}`);
      }
      if (cards2) {
        await player.modedDiscard(cards2);
      }
      if (numbers) {
        const number = numbers[0];
        await player.loseHp(number);
      }
    },
    onremove(player) {
      player.removeSkill("potzhuangshi_directHit");
      player.removeSkill("potzhuangshi_limit");
    },
    subSkill: {
      limit: {
        trigger: {
          player: "useCard0"
        },
        charlotte: true,
        filter(event, player) {
          return player.hasMark("potzhuangshi_limit");
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card, name = trigger.card.name;
            if (typeof stat[name] == "number") {
              stat[name]--;
            }
          }
          player.removeMark("potzhuangshi_limit", 1, false);
          const num = player.countMark("potzhuangshi_limit");
          if (num > 0) {
            player.addTip("potzhuangshi_limit", `\u4E0D\u8BA1\u6B21\u6570 ${num}`);
          } else {
            player.removeTip("potzhuangshi_limit");
          }
        },
        onremove(player, skill) {
          player.clearMark(skill, false);
          player.removeTip(skill);
        },
        ai: {
          presha: true,
          skillTagFilter(player, tag, arg) {
            if (!player.hasMark("potzhuangshi_limit")) {
              return false;
            }
          }
        }
      },
      directHit: {
        trigger: {
          player: "useCard0"
        },
        charlotte: true,
        filter(event, player) {
          return player.hasMark("potzhuangshi_directHit");
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
          player.removeMark("potzhuangshi_directHit", 1, false);
          const num = player.countMark("potzhuangshi_directHit");
          if (num > 0) {
            player.addTip("potzhuangshi_directHit", `\u4E0D\u53EF\u54CD\u5E94 ${num}`);
          } else {
            player.removeTip("potzhuangshi_directHit");
          }
        },
        onremove(player, skill) {
          player.clearMark(skill, false);
          player.removeTip(skill);
        },
        mod: {
          targetInRange(card, player) {
            if (player.hasMark("potzhuangshi_directHit")) {
              return true;
            }
          }
        }
      }
    }
  },
  potyinzhan: {
    audio: 3,
    audioname: ["pot_weiyan_achieve", "pot_weiyan_fail"],
    trigger: {
      source: "damageBegin1"
    },
    forced: true,
    filter(event, player) {
      var _a;
      if (((_a = event.card) == null ? void 0 : _a.name) != "sha") {
        return false;
      }
      const target = event.player;
      if (player.hp <= target.hp || player.countCards("h") <= target.countCards("h")) {
        return true;
      }
      return false;
    },
    logTarget: "player",
    popup: false,
    logAudio: (player, indexedData) => "potyinzhan" + (lib.skill.potyinzhan.audioname.includes(player.skin.name) ? "_" + player.skin.name : "") + (indexedData ? indexedData : get.rand(1, 2)) + ".mp3",
    async content(event, trigger, player) {
      const target = trigger.player, bool1 = target.hp >= player.hp, bool2 = target.countCards("h") >= player.countCards("h");
      player.logSkill("potyinzhan", null, null, null, [player, bool1 && bool2 ? 3 : get.rand(1, 2)]);
      if (bool1) {
        trigger.num++;
      }
      if (bool2) {
        if (bool1) {
          player.popup("\u4E58\u52BF", "fire");
        }
        player.when("useCardAfter").filter((evt) => evt == trigger.getParent(2)).step(async (event2, trigger2, player2) => {
          var _a;
          let result;
          if (target.isIn() && target.countDiscardableCards(player2, "he")) {
            result = await player2.discardPlayerCard(target, "he", true).forResult();
          }
          if (bool1) {
            await player2.recover();
            if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
              await player2.gain(result.cards.filterInD("od"), "gain2");
            }
          }
        });
      }
    }
  },
  potkuanggu: {
    audio: 2,
    audioname: ["pot_weiyan_fail"],
    audioname2: {
      pot_weiyan_achieve: "potkuanggu_pot_weiyan_achieve"
    },
    trigger: {
      source: "damageSource"
    },
    filter(event, player) {
      return event.checkKuanggu && event.num > 0;
    },
    frequent: true,
    popup: false,
    logAudio: (player, indexedData) => "potkuanggu" + (lib.skill.potkuanggu.audioname.includes(player.skin.name) ? "_" + player.skin.name : "") + (indexedData ? indexedData : get.rand(1, 2)) + ".mp3",
    logAudio2: {
      pot_weiyan_achieve: (player, indexedData) => "potkuanggu_pot_weiyan_achieve" + (indexedData ? indexedData : get.rand(1, 2)) + ".mp3"
    },
    async cost(event, trigger, player) {
      let choice, list = ["draw_card"], choiceList = ["\u9009\u9879\u4E00\uFF1A\u56DE\u590D1\u70B9\u4F53\u529B", "\u9009\u9879\u4E8C\uFF1A\u6478\u4E00\u5F20\u724C"];
      if (player.getStorage(event.skill, 0) && player.countCards("he")) {
        list.push("\u80CC\u6C34\uFF01");
        choiceList.push("\u80CC\u6C34\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4\u4F60\u672C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570+1");
      }
      if (player.isDamaged()) {
        list.unshift("recover_hp");
      } else {
        choiceList[0] = `<span class = 'transparent'>${choiceList[0]}</span>`;
      }
      if (list.length == 1) {
        event.result = await player.chooseBool(get.prompt(event.skill), "\u6478\u4E00\u5F20\u724C").set("frequentSkill", event.skill).forResult();
        event.result.cost_data = "draw_card";
      } else {
        list.push("cancel2");
        if (player.isDamaged() && get.recoverEffect(player) > 0 && player.countCards("hs", function(card) {
          return card.name == "sha" && player.hasValueTarget(card);
        }) >= player.getCardUsable("sha")) {
          if (player.countCards("he") > 1 && list.includes("\u80CC\u6C34\uFF01")) {
            choice = "\u80CC\u6C34\uFF01";
          } else {
            choice = "recover_hp";
          }
        } else {
          choice = "draw_card";
        }
        const { control } = await player.chooseControl(list).set("prompt", get.prompt(event.skill)).set("choiceList", choiceList).set("displayIndex", false).set("choice", choice).set("ai", () => {
          return get.event().choice;
        }).forResult();
        event.result = {
          bool: control != "cancel2",
          cost_data: control
        };
      }
    },
    async content(event, trigger, player) {
      const result = event.cost_data;
      if (result == "\u80CC\u6C34\uFF01" && player.skin.name === "pot_weiyan_achieve") {
        player.logSkill("potkuanggu", null, null, null, [player, get.rand(3, 4)]);
      } else {
        player.logSkill("potkuanggu", null, null, null, [player]);
      }
      if (result == "recover_hp" || result == "\u80CC\u6C34\uFF01") {
        await player.recover();
      }
      if (result == "draw_card" || result == "\u80CC\u6C34\uFF01") {
        await player.draw();
      }
      if (result == "\u80CC\u6C34\uFF01" && player.countCards("he")) {
        await player.chooseToDiscard("he", true);
        player.addTempSkill("potkuanggu_effect", "phaseChange");
        player.addMark("potkuanggu_effect", 1, false);
      }
    },
    subSkill: {
      pot_weiyan_achieve: {
        audio: 4
      },
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (player.countMark("potkuanggu_effect") && card.name == "sha") {
              return num + player.countMark("potkuanggu_effect");
            }
          }
        }
      }
    }
  },
  kunfen_pot_weiyan: { audio: 2 },
  //张燕
  mbfeijing: {
    audio: 4,
    logAudio() {
      return ["mbfeijing1.mp3", "mbfeijing3.mp3"];
    },
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      var _a, _b;
      if (event.card.name != "sha" || !event.isFirstTarget) {
        return false;
      }
      if (((_a = event.targets) == null ? void 0 : _a.length) != 1 || !((_b = event.target) == null ? void 0 : _b.isIn())) {
        return false;
      }
      const [left, right] = get.info("mbfeijing").getTargets(player, event.target);
      return left.length || right.length;
    },
    usable: 2,
    getTargets(source, target) {
      let left = [], right = [], left2 = source, right2 = source;
      while (!(left2 == target && right2 == target)) {
        if (left2 != target) {
          left2 = left2.getPrevious();
          if (left2.isIn() && left2 != target) {
            left.push(left2);
          }
        }
        if (right2 != target) {
          right2 = right2.getNext();
          if (right2.isIn() && right2 != target) {
            right.push(right2);
          }
        }
      }
      return [left, right];
    },
    async cost(event, trigger, player) {
      var _a, _b;
      const [left, right] = get.info(event.skill).getTargets(player, trigger.target);
      if (left.length && right.length) {
        const shun = `\u987A\u65F6\u9488\uFF1A${left.map((i) => get.translation(i)).join("\u3001")}`, ni = `\u9006\u65F6\u9488\uFF1A${right.map((i) => get.translation(i)).join("\u3001")}`, prompt = "\u4EE4\u987A\u65F6\u9488\u6216\u9006\u65F6\u9488\u4E0A\u7684\u89D2\u8272\u540C\u65F6\u5C55\u793A\u5E76\u4F9D\u6B21\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE4\u5F03\u7F6E\u4E00\u79CD\u989C\u8272\u724C\u7684\u6240\u6709\u89D2\u8272\u6210\u4E3A\u6B64\u3010\u6740\u3011\u989D\u5916\u76EE\u6807";
        const result = await player.chooseButton([
          get.prompt(event.skill),
          prompt,
          [
            [
              [left, shun],
              [right, ni]
            ],
            "textbutton"
          ]
        ]).set("ai", (button) => {
          const player2 = get.player(), trigger2 = get.event().getTrigger(), targets = button.link;
          let eff = 0;
          for (let target of targets) {
            if (lib.filter.targetEnabled2(trigger2.card, player2, target)) {
              eff += get.effect(target, trigger2.card, player2, player2);
            }
          }
          return eff;
        }).forResult();
        event.result = {
          bool: result == null ? void 0 : result.bool,
          targets: (_a = result == null ? void 0 : result.links) == null ? void 0 : _a[0]
        };
      } else {
        const targets = left.length ? left : right;
        event.result = await player.chooseBool(get.prompt2(event.skill, targets)).forResult();
        if ((_b = event.result) == null ? void 0 : _b.bool) {
          event.result.targets = targets;
        }
      }
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      const targets = event.targets.filter((target) => target.countCards("h", (card) => lib.filter.cardDiscardable(card, target, "mbfeijing")));
      if (targets.length) {
        const next = player.chooseCardOL(targets, "h", true, "\u98DE\u5F84\uFF1A\u5C55\u793A\u5E76\u5F03\u7F6E\u4E00\u5F20\u624B\u724C", (card, player2) => {
          return lib.filter.cardDiscardable(card, player2, "mbfeijing");
        }).set("ai", get.unuseful).set("aiCard", (target) => {
          const cards3 = target.getCards("h");
          return { bool: true, cards: [cards3.randomGet()] };
        });
        next._args.remove("glow_result");
        const result = await next.forResult();
        const cards2 = [];
        for (let i = 0; i < result.length; i++) {
          targets[i];
          const card = result[i].cards[0];
          cards2.push(card);
        }
        await player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u98DE\u5F84\u3011").set("customButton", (button) => {
          const target = get.owner(button.link);
          if (target) {
            game.createButtonCardsetion(`${target.getName(true)}`, button);
          }
        }).set("delay_time", 4).set("multipleShow", true);
        const colors = {};
        for (let i = 0; i < result.length; i++) {
          const current = targets[i], card = result[i].cards[0], color = get.color(card, current);
          await current.discard([card]);
          if (!colors[color]) {
            colors[color] = [];
          }
          colors[color].add(current);
        }
        const list = [];
        for (let color in colors) {
          list.add([colors[color], `${get.translation(color)}\uFF1A${colors[color].map((i) => get.translation(i)).join("\u3001")}`]);
        }
        if (!list.length) {
          return;
        }
        const result2 = await player.chooseButton(["\u98DE\u5F84\uFF1A\u662F\u5426\u4EE4\u5F03\u7F6E\u4E00\u79CD\u989C\u8272\u724C\u7684\u6240\u6709\u89D2\u8272\u6210\u4E3A\u6B64\u3010\u6740\u3011\u989D\u5916\u76EE\u6807\uFF1F", [list, "textbutton"]]).set("ai", (button) => {
          const player2 = get.player(), trigger2 = get.event().getTrigger(), targets2 = button.link;
          let eff = 0;
          for (let target of targets2) {
            if (lib.filter.targetEnabled2(trigger2.card, player2, target)) {
              eff += get.effect(target, trigger2.card, player2, player2);
            }
          }
          return eff;
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.links) == null ? void 0 : _a.length)) {
          const targetx = result2.links[0].filter((target) => lib.filter.targetEnabled2(trigger.card, player, target));
          if (targetx.length) {
            player.line(targetx);
            trigger.targets.addArray(targetx);
            (_c = (_b = trigger.getParent()).feijingExtra) != null ? _c : _b.feijingExtra = [];
            trigger.getParent().feijingExtra.addArray(targetx);
          }
        }
      }
    },
    group: "mbfeijing_viewas",
    subSkill: {
      viewas: {
        audio: ["mbfeijing2.mp3", "mbfeijing4.mp3"],
        enable: ["chooseToRespond", "chooseToUse"],
        filterCard(card, player) {
          return get.type2(card) == "trick" && get.tag(card, "damage");
        },
        position: "hes",
        viewAs: {
          name: "sha"
        },
        viewAsFilter(player) {
          if (!player.countCards("hes", (card) => get.type2(card) == "trick" && get.tag(card, "damage"))) {
            return false;
          }
        },
        prompt: "\u5C06\u4E00\u5F20\u4F24\u5BB3\u7C7B\u9526\u56CA\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
        check(card) {
          const val = get.value(card);
          if (_status.event.name == "chooseToRespond") {
            return 1 / Math.max(0.1, val);
          }
          return 7 - val;
        },
        ai: {
          skillTagFilter(player) {
            if (!player.countCards("hes", (card) => get.type2(card) == "trick" && get.tag(card, "damage"))) {
              return false;
            }
          },
          respondSha: true
        }
      }
    }
  },
  mbxiaoge: {
    audio: 4,
    trigger: {
      source: "damageBegin2",
      player: "useCardAfter"
    },
    forced: true,
    filter(event, player) {
      var _a, _b, _c;
      if (event.name == "damage") {
        const evt = event.getParent("useCard", true);
        return ((_a = evt == null ? void 0 : evt.feijingExtra) == null ? void 0 : _a.includes(event.player)) && ((_b = evt == null ? void 0 : evt.targets) == null ? void 0 : _b.includes(event.player)) && ((_c = evt == null ? void 0 : evt.card) == null ? void 0 : _c.name) == "sha";
      }
      return event.card.name == "sha" && event.targets.length == 1;
    },
    logTarget(event, player) {
      return event[event.name == "damage" ? "player" : "targets"];
    },
    logAudio(event) {
      if (event.name == "damage") {
        return 2;
      }
      return ["mbxiaoge3.mp3", "mbxiaoge4.mp3"];
    },
    async content(event, trigger, player) {
      if (trigger.name == "damage") {
        trigger.cancel();
        if (player.isDamaged()) {
          await player.recover();
        }
        const target = trigger.player, evt = trigger.getParent("useCard", true);
        let cards2;
        target.getHistory("lose", (evtx) => {
          var _a;
          const evtv = evtx.getParent(2);
          if ((evtv == null ? void 0 : evtv.name) != "mbfeijing") {
            return false;
          }
          if (((_a = evtv == null ? void 0 : evtv.getTrigger()) == null ? void 0 : _a.getParent()) != evt) {
            return false;
          }
          cards2 = evtx.cards2.filterInD("d");
        });
        if (cards2 == null ? void 0 : cards2.length) {
          await player.gain(cards2, "gain2");
        }
      } else {
        const card = { name: "juedou", isCard: true }, target = event.targets[0];
        if (player.canUse(card, target)) {
          await player.useCard(card, target);
        }
      }
    }
  },
  //国渊
  mbqingdao: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      var _a;
      return event.player != player && get.is.damageCard(event.card) && ((_a = event.targets) == null ? void 0 : _a.includes(player));
    },
    async cost(event, trigger, player) {
      const damaged = player.hasHistory("damage", (evt) => evt.card && evt.getParent(2) == trigger);
      let result;
      if (damaged) {
        result = await player.chooseButtonTarget({
          createDialog: [
            `###${get.prompt(event.skill)}###<div class="text center">\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u95EA\u3011\uFF0C\u6216\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C</div>`,
            [
              [
                ["shan", "\u83B7\u5F97\u3010\u95EA\u3011"],
                ["discard", "\u5F03\u7F6E\u724C"]
              ],
              "tdnodes"
            ]
          ],
          filterButton(button) {
            if (button.link == "discard") {
              return game.hasPlayer((target) => target.countDiscardableCards(get.player(), "hej"));
            }
            return true;
          },
          filterTarget(card, player2, target) {
            return target.countDiscardableCards(player2, "hej");
          },
          selectTarget() {
            if (ui.selected.buttons.length) {
              const link = ui.selected.buttons[0].link;
              if (link == "discard") {
                return 1;
              }
              return 0;
            }
            return 0;
          },
          filterOk() {
            if (ui.selected.buttons.length) {
              const link = ui.selected.buttons[0].link;
              if (link == "discard") {
                return ui.selected.targets.length == 1;
              }
              return true;
            }
            return false;
          },
          ai1(button) {
            const player2 = get.player();
            if (button.link == "discard") {
              const values = game.filterPlayer((target) => target.countDiscardableCards(player2, "hej")).map((target) => get.effect(target, { name: "guohe_copy" }, player2, player2)).sort((a, b) => b - a);
              return values.length ? values[0] : 0;
            }
            if (button.link == "shan") {
              if (!player2.countCards("h", "shan")) {
                return get.effect(player2, { name: "wuzhong" }, player2, player2) * 2;
              }
              return get.effect(player2, { name: "wuzhong" }, player2, player2) / 3;
            }
          },
          ai2(target) {
            if (ui.selected.buttons[0].link != "discard") {
              return 1;
            }
            return get.effect(target, { name: "guohe_copy" }, get.player(), get.player());
          }
        }).forResult();
      } else {
        result = await player.chooseButton([
          `###${get.prompt(event.skill)}###<div class="text center">\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u4F7F\u7528\u4E00\u5F20\u624B\u724C\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09</div>`,
          [
            [
              ["sha", "\u83B7\u5F97\u3010\u6740\u3011"],
              ["use", "\u4F7F\u7528\u624B\u724C"]
            ],
            "tdnodes"
          ]
        ]).set("filterButton", (button) => {
          if (button.link == "use") {
            return get.player().hasCard((card) => get.player().hasUseTarget(card, false, false), "hs");
          }
          return true;
        }).set("ai", (button) => {
          const player2 = get.player();
          if (button.link == "use") {
            const values = player2.getCards("hs", (card) => player2.hasUseTarget(card, false, false)).map((card) => player2.getUseValue(card)).sort((a, b) => b - a);
            return values.length ? values[0] * 1.5 : 0;
          }
          if (button.link == "sha") {
            if (!player2.countCards("h", "sha")) {
              return get.effect(player2, { name: "wuzhong" }, player2, player2);
            }
            return get.effect(player2, { name: "wuzhong" }, player2, player2) / 3;
          }
        }).forResult();
      }
      if (result.bool) {
        event.result = {
          bool: true,
          cost_data: {
            links: result.links,
            targets: (result == null ? void 0 : result.targets) || []
          }
        };
      }
    },
    async content(event, trigger, player) {
      const link = event.cost_data.links[0], targets = event.cost_data.targets;
      if (link == "sha" || link == "shan") {
        const card = get.cardPile((card2) => card2.name == link);
        if (card) {
          await player.gain({ cards: [card], animate: "draw" });
        } else {
          player.chat(`\u5B69\u5B50\u4EEC\uFF0C\u4E00\u5F20${get.translation(link)}\u90FD\u6CA1\u6709\u529B`);
        }
      }
      if (link == "discard" && targets.length) {
        player.line(targets);
        if (!targets[0].countDiscardableCards(player, "hej")) {
          return;
        }
        await player.discardPlayerCard(targets[0], "hej", true);
      }
      if (link == "use" && player.hasCard((card) => player.hasUseTarget(card, false, false), "hs")) {
        await player.chooseToUse({
          filterCard(card) {
            if (get.itemtype(card) != "card" || !["h", "s"].includes(get.position(card))) {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          filterTarget(card, player2, target) {
            return lib.filter.targetEnabled.apply(this, arguments);
          },
          prompt: "\u6E05\u8E48\uFF1A\u4F7F\u7528\u4E00\u5F20\u624B\u724C\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09",
          addCount: false,
          forced: true
        });
      }
    }
  },
  mbxiugeng: {
    audio: 4,
    logAudio: (index) => typeof index === "number" ? "mbxiugeng" + index + ".mp3" : 2,
    trigger: { player: "phaseBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, 2]).set("ai", (target) => get.attitude(get.player(), target)).forResult();
    },
    async content(event, trigger, player) {
      player.line(event.targets);
      for (const target of event.targets.sortBySeat()) {
        target.removeSkill("mbxiugeng_effect");
        target.setStorage("mbxiugeng_effect", target.countCards("h"));
        target.addSkill("mbxiugeng_effect");
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        forced: true,
        popup: false,
        init(player, skill) {
          const storage = player.storage[skill];
          if (storage >= 0) {
            player.addTip(skill, `${get.translation(skill)} ${storage}`);
          }
        },
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        mark: true,
        intro: {
          content: "\u5F53\u524D\u8BB0\u5F55\u503C\u4E3A\uFF1A#"
        },
        trigger: { player: "phaseDrawBegin" },
        async content(event, trigger, player) {
          const record = player.storage[event.name];
          if (typeof record === "number") {
            player.logSkill("mbxiugeng", null, null, null, [player.countCards("h") >= record ? 4 : 3]);
            const num = player.countCards("h");
            if (num <= record) {
              await player.draw({ num: 2, nodelay: true });
            }
            if (num >= record) {
              player.addSkill("mbxiugeng_handcard");
              player.addMark("mbxiugeng_handcard", 1, false);
            }
          }
          player.removeSkill(event.name);
        }
      },
      handcard: {
        markimage: "image/card/handcard.png",
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u624B\u724C\u4E0A\u9650+#"
        },
        mark: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("mbxiugeng_handcard");
          }
        }
      }
    }
  },
  mbchenshe: {
    audio: 3,
    logAudio: (index) => typeof index === "number" ? "mbchenshe" + index + ".mp3" : 2,
    trigger: { global: "dying" },
    filter(event, player) {
      return event.player != player && lib.skill.mbchenshe.logTarget(event, player).length;
    },
    logTarget(event, player) {
      return [player, event.player, event.source].filter((target) => (target == null ? void 0 : target.isIn()) && (target == null ? void 0 : target.hasDiscardableCards(player, "he")));
    },
    check(event, player) {
      const targets = lib.skill.mbchenshe.logTarget(event, player), target = event.player;
      if (get.attitude(player, target) > 0 || targets.length < 3) {
        return targets.reduce((sum, target2) => {
          return sum + get.effect(target2, { name: "guohe_copy2" }, player, player);
        }, 0) > 0;
      }
      return false;
    },
    async content(event, trigger, player) {
      const targets = lib.skill.mbchenshe.logTarget(trigger, player), cards2 = [];
      for (const target of targets) {
        let result;
        if (!target.hasDiscardableCards(player, "he")) {
          continue;
        }
        if (target == player) {
          result = await target.chooseToDiscard(`\u9648\u8D66\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C`, "he", true).forResult();
        } else {
          result = await player.discardPlayerCard(`\u9648\u8D66\uFF1A\u8BF7\u5F03\u7F6E${get.translation(target)}\u4E00\u5F20\u724C`, target, "he", true).forResult();
        }
        if (result == null ? void 0 : result.cards) {
          cards2.addArray(result.cards);
        }
      }
      if (cards2.length == 3 && cards2.map((card) => get.suit(card, false)).unique().length == 1) {
        player.logSkill("mbchenshe", trigger.player, null, null, [3]);
        await trigger.player.recoverTo(trigger.player.maxHp);
        await player.removeSkills(event.name);
      }
    }
  },
  //手杀黄祖
  mbchizhang: {
    mod: {
      targetInRange(card, player, target) {
        if (get.is.damageCard(card)) {
          return true;
        }
      }
    },
    locked: false,
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.isFirstTarget && get.is.damageCard(event.card) && player.countDiscardableCards(player, "h") && player.hasHistory("lose", (evt) => {
        var _a;
        const evtx = evt.relatedEvent || evt.getParent();
        return evtx == event.getParent() && ((_a = evt.hs) == null ? void 0 : _a.length);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt2(event.skill), [1, Infinity], "chooseonly").set("ai", (card) => {
        var _a;
        const suits = (_a = ui.selected.cards) == null ? void 0 : _a.map((card2) => get.suit(card2, get.player())).unique();
        if (suits == null ? void 0 : suits.includes(get.suit(card, get.player()))) {
          return 0;
        }
        return 6 - get.value(card);
      }).forResult();
    },
    logTarget(event, player) {
      return game.filterPlayer((target) => target != player);
    },
    async content(event, trigger, player) {
      var _a, _b;
      const cards2 = event.cards, colors = cards2.map((card) => get.color(card)).unique(), targets = game.filterPlayer((target) => target != player);
      await player.discard(cards2);
      targets.forEach((target) => target.addTempSkill(event.name + "_global"));
      (_b = (_a = trigger.card).storage) != null ? _b : _a.storage = {};
      trigger.card.storage.mbchizhang = [targets, colors];
    },
    subSkill: {
      global: {
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            var _a, _b;
            let evt = get.event();
            if (evt.name != "chooseToUse") {
              evt = evt.getParent("chooseToUse");
            }
            if (!(evt == null ? void 0 : evt.respondTo) || !((_b = (_a = evt.respondTo[1]) == null ? void 0 : _a.storage) == null ? void 0 : _b.mbchizhang)) {
              return;
            }
            const color = get.color(card, player), colors = evt.respondTo[1].storage.mbchizhang[1], targets = evt.respondTo[1].storage.mbchizhang[0];
            if (color === "unsure" || !targets.includes(player)) {
              return;
            }
            if (colors.includes(color)) {
              return false;
            }
          },
          cardRespondable(card, player) {
            var _a, _b;
            let evt = get.event();
            if (evt.name != "chooseToRespond") {
              evt = evt.getParent("chooseToRespond");
            }
            if (!(evt == null ? void 0 : evt.respondTo) || !((_b = (_a = evt.respondTo[1]) == null ? void 0 : _a.storage) == null ? void 0 : _b.mbchizhang)) {
              return;
            }
            const color = get.color(card, player), colors = evt.respondTo[1].storage.mbchizhang[1], targets = evt.respondTo[1].storage.mbchizhang[0];
            if (color === "unsure" || !targets.includes(player)) {
              return;
            }
            if (colors.includes(color)) {
              return false;
            }
          }
        }
      }
    }
  },
  mbduanyang: {
    audio: 3,
    logAudio: (index) => typeof index === "number" ? "mbduanyang" + index + ".mp3" : 2,
    trigger: {
      player: "loseAfter",
      global: ["loseAsyncAfter", "equipAfter", "addJudgeAfter", "gainAfter", "addToExpansionAfter"]
    },
    usable: 1,
    filter(event, player) {
      var _a, _b, _c;
      if (event.getParent().name == "useCard") {
        return false;
      }
      return (_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.hs) == null ? void 0 : _c.some((card) => get.name(card, false) == "sha" && !get.owner(card));
    },
    async content(event, trigger, player) {
      const card = trigger.getl(player).hs.filter((card2) => get.name(card2, false) == "sha" && !get.owner(card2)).randomGet();
      await player.addToExpansion(card, "gain2").set("gaintag", ["mbduanyang"]);
    },
    intro: {
      markcount: "expansion",
      content: "expansion"
    },
    group: ["mbduanyang_damage", "mbduanyang_use"],
    subSkill: {
      use: {
        audio: ["mbduanyang1.mp3", "mbduanyang2.mp3"],
        charlotte: true,
        trigger: {
          global: "phaseAnyEnd"
        },
        filter(event, player) {
          return player.getExpansions("mbduanyang").length;
        },
        forced: true,
        async content(event, trigger, player) {
          for (const card of player.getExpansions("mbduanyang")) {
            if (!player.hasUseTarget(card, true, false)) {
              continue;
            }
            player.$gain2(card);
            const sha = get.autoViewAs(card, [card]);
            sha.storage.mbduanyang = true;
            await player.chooseUseTarget(sha, [card], true, false);
          }
          await player.loseToDiscardpile(player.getExpansions("mbduanyang"));
        }
      },
      damage: {
        popup: false,
        trigger: { source: "damageSource" },
        filter(event, player) {
          var _a, _b, _c;
          const target = event.player;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.mbduanyang) && ((_c = event.card) == null ? void 0 : _c.name) == "sha" && target.isIn() && target.countCards("hej", (card) => target.canRecast(card));
        },
        async cost(event, trigger, player) {
          const target = trigger.player;
          event.result = await player.choosePlayerCard(get.prompt2(event.skill, target), target, "hej", [1, 2], (card) => target.canRecast(card)).forResult();
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const cards2 = event.cards, target = trigger.player;
          player.logSkill("mbduanyang", target, null, null, [3]);
          await target.recast(cards2);
          await player.draw(4);
        }
      }
    }
  },
  //手杀田丰
  mbganggeng: {
    audio: 4,
    logAudio: (index) => typeof index === "number" ? "mbganggeng" + index + ".mp3" : 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 1;
    },
    filterCard: true,
    selectCard: [2, Infinity],
    filterTarget: lib.filter.notMe,
    lose: false,
    discard: false,
    delay: false,
    check(card) {
      if (get.player().countCards("h") < 3) {
        8 - get.value(card);
      }
      return 7 - get.value(card);
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      const cards2 = event.cards, target = event.targets[0];
      await player.give(cards2, target);
      player.addTempSkill(event.name + "_effect");
      player.markAuto(event.name + "_effect", [target]);
    },
    subSkill: {
      effect: {
        intro: {
          content: "players"
        },
        onremove: true,
        charlotte: true,
        forced: true,
        popup: false,
        trigger: { player: "phaseEnd" },
        filter(event, player) {
          return lib.skill.mbganggeng_effect.logTarget(event, player).length;
        },
        logTarget(event, player) {
          return player.getStorage("mbganggeng_effect").filter((target) => target.isIn()).sortBySeat();
        },
        async content(event, trigger, player) {
          const targets = lib.skill[event.name].logTarget(trigger, player);
          for (const target of targets) {
            player.logSkill("mbganggeng", [target], null, null, [target.isMaxHandcard() ? 3 : 4]);
            if (target.isMaxHandcard()) {
              await player.draw();
            } else {
              await player.discardPlayerCard(target, "hej", true);
            }
          }
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          return 1;
        }
      }
    }
  },
  mbsijian: {
    audio: 2,
    trigger: {
      player: ["loseAfter", "dying"],
      global: ["loseAsyncAfter", "equipAfter", "addJudgeAfter", "gainAfter", "addToExpansionAfter"]
    },
    usable: 2,
    filter(event, player) {
      var _a, _b;
      if (event.name == "dying") {
        return true;
      }
      return ((_b = (_a = event.getl(player)) == null ? void 0 : _a.hs) == null ? void 0 : _b.length) && !player.countCards("h");
    },
    async cost(event, trigger, player) {
      const count = player.getAllHistory("useSkill", (evt) => evt.skill == event.skill && evt.event.mbsijian_both).length;
      const result = await player.chooseButton([
        get.prompt(event.skill),
        [
          [
            ["discard", `\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65F6\u9700\u5F03\u7F6E\u4E00\u5F20\u724C`],
            ["draw", `\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u6478\u4E24\u5F20\u724C`],
            ["both", `\u80CC\u6C34\uFF01\u6267\u884C\u4EE5\u4E0A\u6240\u6709\u9009\u9879\uFF0C\u7136\u540E\u5931\u53BB${count}\u70B9\u4F53\u529B`]
          ],
          "textbutton"
        ]
      ]).set("filterButton", (button) => {
        var _a;
        const bool1 = game.hasPlayer((target) => target != get.player()), bool2 = (_a = _status.currentPhase) == null ? void 0 : _a.isIn();
        if (button.link == "discard") {
          return bool1;
        }
        if (button.link == "draw") {
          return bool2;
        }
        if (button.link == "both") {
          return (bool1 || bool2) && !_status.dying.length;
        }
      }).set("ai", (button) => {
        if (button.link == "discard") {
          return 1;
        }
        const target = _status.currentPhase;
        if ((target == null ? void 0 : target.isIn()) && get.attitude(get.player(), target) > 0) {
          if (button.link == "both") {
            return get.event().count > 1 ? 0 : 3;
          }
          return 2;
        }
        return 0;
      }).set("count", count).forResult();
      if (result == null ? void 0 : result.links) {
        event.result = {
          bool: true,
          cost_data: result.links[0]
        };
      }
    },
    async content(event, trigger, player) {
      var _a;
      const link = event.cost_data;
      if (link != "draw" && game.hasPlayer((target) => target != player)) {
        const result = await player.chooseTarget(`\u6B7B\u8C0F\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65F6\u9700\u5F03\u7F6E\u4E00\u5F20\u724C`, true, lib.filter.notMe).set("ai", (target) => {
          const has = target.hasSkill("mbsijian_handcard") ? 0 : 2;
          return -get.attitude(get.player(), target) * target.countCards("he") + has;
        }).forResult();
        if (result == null ? void 0 : result.targets) {
          const target = result.targets[0];
          player.line(target);
          target.addSkill(event.name + "_discard");
          target.addMark(event.name + "_discard", 1, false);
        }
      }
      if (link != "discard" && ((_a = _status.currentPhase) == null ? void 0 : _a.isIn())) {
        await _status.currentPhase.draw(2);
      }
      if (link == "both") {
        const num = player.getAllHistory("useSkill", (evt) => evt.skill == event.name && evt.event.mbsijian_both).length;
        await player.loseHp(num);
        event.getParent().set("mbsijian_both", true);
      }
    },
    group: "mbsijian_die",
    subSkill: {
      die: {
        silent: true,
        popup: false,
        forceDie: true,
        trigger: { player: "die" },
        async content(event, trigger, player) {
          game.countPlayer((current) => current.removeSkill("mbsijian_discard"));
        }
      },
      discard: {
        trigger: { player: "useCard1" },
        charlotte: true,
        onremove: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const num = player.countMark(event.name);
          player.removeSkill(event.name);
          if (num > 0 && player.hasDiscardableCards(player, "he")) {
            await player.chooseToDiscard({
              prompt: `\u6B7B\u8C0F\uFF1A\u8BF7\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C`,
              position: "he",
              forced: true,
              selectCard: num
            });
          }
        },
        intro: { content: "\u4E0B\u6B21\u4F7F\u7528\u724C\u65F6\u5F03\u7F6E#\u5F20\u724C" }
      }
    }
  },
  //手杀陆郁生
  mbrunwei: {
    audio: 4,
    logAudio: (index) => typeof index === "number" ? "mbrunwei" + index + ".mp3" : 2,
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog(get.prompt2("mbrunwei"));
      },
      chooseControl(event, player) {
        return [1, 2, 3, 4, 5, "cancel2"];
      },
      check() {
        return 4;
      },
      backup(result, player) {
        return {
          num: result.control,
          log: false,
          delay: false,
          async content(event, trigger, player2) {
            var _a;
            const num = lib.skill.mbrunwei_backup.num, skill = "mbrunwei";
            const cards2 = get.cards(num, true);
            player2.logSkill("mbrunwei", null, null, null, [get.rand(1, 2)]);
            await player2.showCards(cards2, `${get.translation(player2)}\u53D1\u52A8\u4E86\u3010${get.translation(skill)}\u3011`);
            const used = player2.hasSkill(skill + "_twice");
            if (used && !game.hasPlayer((target) => {
              return !target.hasHistory("gain", (evt) => {
                var _a2;
                return (_a2 = evt.cards) == null ? void 0 : _a2.length;
              });
            })) {
              return;
            }
            const list = get.addNewRowList(cards2, "color");
            const result2 = await player2.chooseButtonTarget({
              createDialog: [
                [
                  [[`\u6DA6\u5FAE\uFF1A\u9009\u62E9\u4E00\u540D\u89D2\u8272\u4EE4\u5176\u83B7\u5F97\u5176\u4E2D\u4E00\u79CD\u989C\u8272\u7684\u724C`], "addNewRow"],
                  [
                    (dialog) => {
                      dialog.forcebutton = false;
                      dialog._scrollset = false;
                      dialog.css({
                        top: "20%"
                      });
                    },
                    "handle"
                  ],
                  list.map((item) => [Array.isArray(item) ? item : [item], "addNewRow"])
                ]
              ],
              forced: true,
              used,
              targetsx: game.filterPlayer((target) => !target.hasHistory("gain", (evt) => {
                var _a2;
                return (_a2 = evt.cards) == null ? void 0 : _a2.length;
              })),
              filterButton(button) {
                return button.links.length;
              },
              filterTarget(card, player3, target) {
                var _a2;
                if (get.event().used) {
                  return (_a2 = get.event().targetsx) == null ? void 0 : _a2.includes(target);
                }
                return true;
              },
              ai1(button) {
                return button.links.length;
              },
              ai2(target) {
                const player3 = get.player();
                if (!get.event().used && player3 == target) {
                  return 114514;
                }
                return get.attitude(player3, target);
              }
            }).forResult();
            if (((_a = result2 == null ? void 0 : result2.links) == null ? void 0 : _a.length) && (result2 == null ? void 0 : result2.targets.length)) {
              const target = result2.targets[0], gain = cards2.filter((card) => get.color(card, false) == result2.links[0]);
              player2.line(target);
              if (!player2.hasSkill(skill + "_twice")) {
                player2.addTempSkill(skill + "_twice", "phaseChange");
                player2.addMark(skill + "_twice", gain.length, false);
                player2.addTip(skill + "_twice", `\u6DA6\u5FAE  ${gain.length}`);
              }
              let gaintag = [];
              if (player2 == target) {
                gaintag = ["mbrunwei"];
                player2.when({ player: "phaseUseEnd" }).filter((evt) => event.getParent("phaseUse") == evt).step(async () => {
                  const cards3 = player2.getCards("h", (card) => card.hasGaintag("mbrunwei"));
                  if (cards3.length) {
                    player2.logSkill("mbrunwei", null, null, null, [4]);
                    await player2.modedDiscard(cards3, player2);
                  }
                });
              }
              const next = target.gain(gain, "gain2");
              next.gaintag.addArray(gaintag);
              await next;
            }
          }
        };
      }
    },
    ai: {
      order: 10,
      result: {
        player(player) {
          const used = player.hasSkill("mbrunwei_twice");
          if (!used) {
            return 1;
          } else if (game.hasPlayer((target) => {
            return !target.hasHistory("gain", (evt) => evt.cards.length) && get.attitude(player, target) > 0;
          })) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      twice: {
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        intro: {
          markcount: "mark",
          content: "\u518D\u5931\u53BB#\u5F20\u724C\u91CD\u7F6E\u6280\u80FD"
        },
        trigger: {
          player: "loseAfter",
          global: ["loseAsyncAfter", "equipAfter", "gainAfter", "addToExpansionAfter", "addJudgeAfter"]
        },
        filter(event, player) {
          var _a, _b, _c;
          if (!((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.length) || !player.hasMark("mbrunwei_twice")) {
            return false;
          }
          const evt2 = event.relatedEvent || event.getParent();
          if (evt2.name === "useCard" && evt2.player === player && get.type(evt2.card, null, false) === "equip") {
            return false;
          }
          return true;
        },
        silent: true,
        async content(event, trigger, player) {
          var _a, _b;
          const num = (_b = (_a = trigger.getl(player)) == null ? void 0 : _a.cards2) == null ? void 0 : _b.length;
          if (num >= player.countMark(event.name)) {
            player.logSkill("mbrunwei", null, null, null, [3]);
            const info = get.info(event.name);
            if (typeof info.onremove === "function") {
              info.onremove(player, event.name);
            }
            player.unmarkSkill(event.name);
            delete player.getStat().skill.mbrunwei;
            game.log(player, "\u91CD\u7F6E\u4E86", `#g\u3010${get.translation(event.name)}\u3011`);
          } else {
            player.removeMark(event.name, num, false);
            player.addTip(event.name, `\u6DA6\u5FAE  ${player.countMark(event.name)}`);
          }
        }
      }
    }
  },
  mbshuanghuai: {
    audio: 3,
    logAudio: (index) => typeof index === "number" ? "mbshuanghuai" + index + ".mp3" : 3,
    init(player, skill) {
      const history = player.getAllHistory("useSkill", (evt) => evt.skill == skill && evt.targets);
      if (history.length) {
        const target = history[history.length - 1].targets[0];
        if (target) {
          player.storage[skill] = target;
          player.markSkill(skill);
          player.addTip(skill, `\u971C\u6000 ${get.translation(target)}`);
        }
      }
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeTip(skill);
    },
    trigger: { global: "damageBegin4" },
    usable: 1,
    filter(event, player) {
      return get.distance(event.player, player) <= 1;
    },
    popup: false,
    logTarget: "player",
    async cost(event, trigger, player) {
      const result = await player.chooseButton([
        get.prompt2(event.skill, trigger.player),
        [
          [
            ["cancel", `\u9632\u6B62\u6B64\u4F24\u5BB3`],
            ["tao", `\u4EE4\u5176\u4ECE\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u3010\u6843\u3011`]
          ],
          "textbutton"
        ]
      ]).set("filterButton", (button) => {
        return get.event().links.includes(button.link);
      }).set(
        "links",
        ["cancel", "tao"].filter((link) => {
          if (link == "tao") {
            const card = get.discardPile((cardx) => cardx.name == "tao");
            if (!card) {
              return false;
            }
          }
          return true;
        })
      ).set("ai", (button) => {
        const trigger2 = get.event().getTrigger(), eff = get.damageEffect(trigger2.player, trigger2.source, get.player());
        if (eff > 0) {
          return 0;
        }
        if (trigger2.player.hasSkillTag("maixie") && trigger2.num === 1 && button.link == "tao") {
          return 1 + Math.random();
        }
        return Math.random();
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          cost_data: result.links[0]
        };
      }
    },
    async content(event, trigger, player) {
      const link = event.cost_data, target = trigger.player, last = player.storage[event.name];
      player.logSkill("mbshuanghuai", target, null, null, [link == "cancel" ? 1 : 2]);
      if (link == "cancel") {
        trigger.cancel();
      } else {
        const card = get.discardPile("tao");
        if (card) {
          await target.gain(card, "gain2");
        }
      }
      if (last && last == target) {
        await game.asyncDraw([player, target]);
        return;
      }
      if (last && last != target) {
        player.logSkill("mbshuanghuai", null, null, null, [3]);
        await player.loseHp();
      }
      player.storage[event.name] = target;
      player.markSkill(event.name);
      player.addTip(event.name, `\u971C\u6000 ${get.translation(target)}`);
    },
    intro: {
      content: "player",
      markcount: () => 0
    }
  },
  //势陈到
  potwanglie: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.countCards("h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), "h").set("ai", (card) => {
        const player2 = get.player();
        if (player2.hasValueTarget(card, true)) {
          return player2.getUseValue(card, false, true) * (get.tag(card, "damage") && get.type(card) != "delay" ? 2 : 1);
        }
        return 0.1 + Math.random();
      }).forResult();
    },
    async content(event, trigger, player) {
      const card = event.cards[0];
      player.addGaintag(card, "potwanglie");
      player.addTempSkill(event.name + "_effect", "phaseUseAfter");
      await game.delayx();
    },
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        if (!player.isPhaseUsing() || typeof card !== "object" || num <= 0) {
          return;
        }
        if (get.itemtype(card) == "card" && card.hasGaintag("potwanglie")) ;
        return num;
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("potwanglie");
        },
        mod: {
          targetInRange(card, player, target) {
            var _a;
            if ((_a = card.cards) == null ? void 0 : _a.some((cardx) => cardx.hasGaintag("potwanglie"))) {
              return true;
            }
          }
        },
        audio: "potwanglie",
        trigger: { player: ["useCard", "useCardAfter"] },
        filter(event, player) {
          return player.hasHistory("lose", (evt) => {
            const evtx = evt.relatedEvent || evt.getParent();
            if (event !== evtx) {
              return false;
            }
            return Object.values(evt.gaintag_map).flat().includes("potwanglie");
          });
        },
        silent: true,
        async content(event, trigger, player) {
          if (event.triggername == "useCard") {
            player.logSkill(event.name);
            if (Array.isArray(trigger.directHit)) {
              trigger.directHit.addArray(game.players);
            }
            game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
          } else {
            player.addTempSkill("potwanglie_debuff", "phaseUseAfter");
          }
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            var _a, _b;
            if ((_b = (_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.cards) == null ? void 0 : _b.some((card) => card.hasGaintag("potwanglie"))) {
              return true;
            }
          }
        }
      },
      debuff: {
        mark: true,
        charlotte: true,
        intro: { content: "\u672C\u9636\u6BB5\u4E0D\u80FD\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C" },
        mod: {
          playerEnabled(card, player, target) {
            if (player !== target) {
              return false;
            }
          }
        }
      }
    }
  },
  pothongyi: {
    audio: 4,
    locked: true,
    popup: false,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.hasMark("pothongyi");
    },
    //提前若为
    maxMark() {
      return 5;
    },
    logAudio: (index) => typeof index === "number" ? "pothongyi" + index + ".mp3" : 2,
    async cost(event, trigger, player) {
      const num = player.countMark("pothongyi");
      let list = [`\u6478${get.cnNumber(num)}\u5F20\u724C`, `\u79FB\u53BB\u6240\u6709\u201C\u6BC5\u201D\u6807\u8BB0`];
      const result = await player.chooseControl().set("prompt", get.translation(event.skill) + "\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879\u6267\u884C\uFF0C\u5E76\u4E8E\u7ED3\u675F\u9636\u6BB5\u6267\u884C\u53E6\u4E00\u9879").set("choiceList", list).set("num", num).set("ai", () => {
        return 1;
      }).forResult();
      event.result = { bool: true, cost_data: result.index };
    },
    async content(event, trigger, player) {
      player.logSkill("pothongyi", null, null, null, [get.rand(3, 4)]);
      const control = event.cost_data;
      const num = player.countMark("pothongyi");
      if (!num) {
        return;
      }
      if (control == 0) {
        player.draw({ num });
      } else if (control == 1) {
        player.clearMark("pothongyi");
      }
      player.when({ player: "phaseJieshuBegin" }).filter((evt) => evt.getParent("phase") == trigger.getParent("phase")).step(async (event2, trigger2, player2) => {
        if (control == 1) {
          await player2.draw({ num });
        } else if (control == 0) {
          player2.clearMark("pothongyi");
        }
      });
    },
    marktext: "\u6BC5",
    intro: {
      name2: "\u6BC5",
      content: "mark"
    },
    group: "pothongyi_mark",
    subSkill: {
      mark: {
        audio: ["pothongyi1.mp3", "pothongyi2.mp3"],
        trigger: {
          global: "phaseBefore",
          source: "damageSource",
          player: ["enterGame", "damageEnd"]
        },
        //getIndex: event => (event.name === "damage" ? event.num : 1),
        filter(event, player) {
          if (player.countMark("pothongyi") >= get.info("pothongyi").maxMark()) {
            return false;
          }
          return event.name != "phase" || game.phaseNumber == 0;
        },
        forced: true,
        async content(event, trigger, player) {
          const num = get.info("pothongyi").maxMark() - player.countMark("pothongyi");
          player.addMark("pothongyi", Math.min(trigger.name === "damage" ? trigger.num : 3, num));
        }
      }
    }
  },
  //手杀杨弘
  //用同一张牌拼点神将
  mbjianji: {
    audio: 3,
    logAudio: (index) => typeof index === "number" ? "mbjianji" + index + ".mp3" : "mbjianji" + get.rand(2, 3) + ".mp3",
    enable: "phaseUse",
    usable: 1,
    filter: (event, player) => player.hasCard(true, "h"),
    filterTarget(card, player, target) {
      if (ui.selected.targets.length) {
        return ui.selected.targets[0].canCompare(target) && !ui.selected.targets[0].hasSkillTag("noCompareSource") && !target.hasSkillTag("noCompareTarget");
      }
      return game.hasPlayer((current) => target.canCompare(current));
    },
    targetprompt: ["\u53D1\u8D77\u8005", "\u62FC\u70B9\u76EE\u6807"],
    filterCard: true,
    discard: false,
    lose: false,
    delay: false,
    check(card) {
      if (get.player().getHp() == 1) {
        return 8 - get.value(card);
      }
      if (get.name(card, get.player()) == "sha") {
        return 7 - get.value(card);
      }
      return 6 - get.value(card);
    },
    selectTarget: 2,
    multitarget: true,
    multiline: true,
    complexTarget: true,
    complexSelect: true,
    async content(event, trigger, player) {
      const target1 = event.targets[0], target2 = event.targets[1], card = event.cards[0];
      player.addGaintag(card, "mbjianji");
      player.addTempSkill(event.name + "_put");
      event.targets.forEach((target) => target.addTempSkill(event.name + "_fake"));
      const result = await target1.chooseToCompare(target2, function(card2) {
        if (typeof card2 == "string" && lib.skill[card2]) {
          var ais = lib.skill[card2].check || function() {
            return 0;
          };
          return ais();
        }
        var addi = get.value(card2) >= 8 && get.type(card2) != "equip" ? -3 : 0;
        if (card2.name == "du") {
          addi -= 3;
        }
        var source = _status.event.source;
        var player2 = _status.event.player;
        var event2 = _status.event.getParent();
        var getn = function(card3) {
          if (card3.hasGaintag("mbjianji")) {
            if (!player2.hasCard(function(card4) {
              var val = get.value(card4);
              return val < 0 || val <= 5 && get.number(card4) >= 10;
            }, "h")) {
              return 10 + Math.random() * 3;
            }
          }
          if (player2.hasSkillTag("forceWin", null, { card: card3 })) {
            return 13 * (event2.small ? -1 : 1);
          }
          return get.number(card3) * (event2.small ? -1 : 1);
        };
        if (source && source != player2) {
          if (get.attitude(player2, source) > 1) {
            if (event2.small) {
              return getn(card2) - get.value(card2) / 3 + addi;
            }
            return -getn(card2) - get.value(card2) / 3 + addi;
          }
          if (event2.small) {
            return -getn(card2) - get.value(card2) / 5 + addi;
          }
          return getn(card2) - get.value(card2) / 5 + addi;
        } else {
          if (event2.small) {
            return -getn(card2) - get.value(card2) / 5 + addi;
          }
          return getn(card2) - get.value(card2) / 5 + addi;
        }
      }).set("mbjianji", true).set("mbjianji_card", card).set("position", "hs").set("filterCard", function(card2) {
        if (get.position(card2) == "s") {
          return card2.hasGaintag("mbjianji");
        }
        return true;
      }).forResult();
      const sha = async function sha2(target, victim) {
        if (!target.canUse({ name: "sha", isCard: true }, victim, false, false)) {
          return;
        }
        await target.useCard({ name: "sha", isCard: true }, victim).set("addCount", false);
      };
      player.removeGaintag("mbjianji");
      if (result.bool) {
        await sha(target1, target2);
      } else if (!result.tie) {
        await sha(target2, target1);
      }
      if (get.name(event.cards[0], player) === "sha") {
        let targets = [
          [target1, result.player],
          [target2, result.target]
        ].filter((list) => {
          if (list[1] == card) {
            return true;
          }
        }).map((list) => list[0]).sortBySeat();
        if (targets.length) {
          for (const target of targets) {
            await target.chat("\u6211\u4E5F\u5E72\u4E86");
          }
          await game.delayx();
          player.logSkill("mbjianji", [targets], null, null, [1]);
          for (const target of targets) {
            await target.damage();
          }
        }
      }
    },
    subSkill: {
      fake: {
        charlotte: true,
        trigger: {
          global: ["chooseCardOLBegin", "chooseCardOLEnd"]
        },
        filter(event, player) {
          return event.type == "compare" && event.getParent().mbjianji;
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          const evt = trigger.getParent(2);
          const card = evt.cards[0];
          if (!card) {
            return;
          }
          if (event.triggername == "chooseCardOLBegin") {
            const cardx = game.createFakeCards(card, true, "mbjianji_card")[0];
            player.directgains([cardx], null, "mbjianji");
          } else {
            const cards2 = player.getCards("s", (card2) => card2.hasGaintag("mbjianji"));
            game.deleteFakeCards(cards2);
            if (!trigger.result[trigger.list.indexOf(player)].skill) {
              if (trigger.result[trigger.list.indexOf(player)].cards[0]._cardid === card.cardid) {
                trigger.result[trigger.list.indexOf(player)].cards = [card];
              }
            }
          }
        }
      },
      put: {
        charlotte: true,
        trigger: { global: "compareCardShowBefore" },
        filter(event, player) {
          if (!(event == null ? void 0 : event.mbjianji)) {
            return false;
          }
          const evt = event.getParent();
          if (!((evt == null ? void 0 : evt.name) === "mbjianji" && evt.player === player)) {
            return false;
          }
          return [event.card1, event.card2].includes(evt.cards[0]);
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          const card = trigger.getParent().cards[0];
          if (get.position(card) !== "o") {
            const owner = get.owner(card);
            if (owner) {
              await owner.lose([card], ui.ordering, false).set("log", false);
            } else {
              await game.cardsGotoOrdering([card]);
            }
          }
        }
      }
    },
    ai: {
      expose: 0.4,
      order: 4,
      result: {
        target(player, target) {
          if (ui.selected.targets.length) {
            return -1;
          }
          return -0.5;
        }
      }
    }
  },
  mbyuanmo: {
    audio: 3,
    trigger: { player: ["phaseZhunbeiBegin", "damageEnd"] },
    filter: (event, player) => player.canMoveCard(),
    logAudio: (index) => typeof index === "number" ? "mbyuanmo" + index + ".mp3" : 1,
    async cost(event, trigger, player) {
      let nums = {};
      game.filterPlayer().forEach((target) => nums[target.playerid] = game.countPlayer((c) => c.inRangeOf(target)));
      event.result = await player.moveCard(get.prompt2(event.skill)).set("logSkill", [event.skill, null, null, null, [get.rand(2, 3)]]).forResult();
      event.result.cost_data = nums;
    },
    usable: 2,
    popup: false,
    async content(event, trigger, player) {
      const drawer = event.targets[0];
      const num = event.cost_data[drawer.playerid] - game.countPlayer((c) => c.inRangeOf(drawer));
      if (num > 0) {
        const result = await player.chooseBool("\u8FDC\u8C1F", `\u662F\u5426\u4EE4${get.translation(drawer)}\u6478${get.cnNumber(num)}\u5F20\u724C\uFF1F`).set("choice", get.effect(drawer, { name: "draw" }, player, player) > 0).forResult();
        if (result == null ? void 0 : result.bool) {
          player.logSkill("mbyuanmo", [drawer], null, null, [1]);
          await drawer.draw(Math.min(5, num));
        }
      }
    }
  },
  //夏侯尚
  mbtanfeng: {
    audio: "twtanfeng",
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      const result = await player.chooseButton([
        get.prompt(event.skill),
        [
          [
            ["discard", "\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u5176\u624B\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E\u4F60,\u4F60\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5"],
            ["damage", "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF0C\u7136\u540E\u82E5\u5176\u4F53\u529B\u503C\u5C0F\u4E8E\u7B49\u4E8E\u4F60\uFF0C\u4F60\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u3002"]
          ],
          "textbutton"
        ]
      ]).set("filterButton", (button) => !(button.link === "discard" && !game.hasPlayer((c) => c.countDiscardableCards(get.player(), "he")))).set("ai", (button) => {
        const player2 = get.player();
        if (button.link === "discard") {
          if (!game.hasPlayer((target) => {
            return target.countCards("he") - 2 > player2.countCards("he") && get.effect(target, { name: "guohe_copy2" }, player2);
          })) {
            return 0;
          }
          return 1;
        } else if (button.link === "damage") {
          if (!game.hasPlayer((target) => target.getHp() - 1 > player2.getHp() && get.damageEffect(target, player2, player2, "fire"))) {
            return 0;
          }
          return 1;
        }
      }).set("selectButton", [1, 2]).forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.links
      };
    },
    async content(event, trigger, player) {
      const choices = event.cost_data;
      if (choices.includes("discard") && game.hasPlayer((c) => c.countDiscardableCards(player, "he"))) {
        const result = await player.chooseTarget("\u63A2\u950B\uFF1A\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u81F3\u591A\u4E24\u5F20\u724C", true, (card, player2, target) => {
          return target.countDiscardableCards(player2, "he");
        }).set("ai", (target) => {
          return get.effect(target, { name: "guohe_copy2" }, get.player());
        }).forResult();
        player.line(result.targets);
        await player.discardPlayerCard(result.targets[0], true, "he", [1, 2]);
        if (result.targets[0].countCards("h") <= player.countCards("h")) {
          player.skip("phaseDraw");
        }
      }
      if (choices.includes("damage")) {
        const result = await player.chooseTarget("\u63A2\u950B\uFF1A\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3", true).set("ai", (target) => {
          const player2 = get.player();
          return get.damageEffect(target, player2, player2, "fire");
        }).forResult();
        player.line(result.targets);
        await result.targets[0].damage("fire");
        if (result.targets[0].getHp() <= player.getHp()) {
          player.skip("phaseUse");
        }
      }
    }
  },
  //孙韶
  mbganjue: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("e") > 0;
    },
    filterCard: true,
    position: "e",
    viewAs: {
      name: "sha",
      storage: { mbganjue: true }
    },
    viewAsFilter(player) {
      if (!player.countCards("e")) {
        return false;
      }
    },
    prompt: "\u5C06\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C\u5F53\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA",
    check(card) {
      return 6 - get.value(card);
    },
    async precontent(event, trigger, player) {
      event.getParent().addCount = false;
      event.result._apply_args = {
        oncard: (card, currentPlayer) => {
          const evt = get.event();
          evt.directHit.addArray(
            evt.targets.filter((target) => {
              return !target.hasCard((cardx) => get.suit(cardx, target) == get.suit(card), "h");
            })
          );
        }
      };
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }, player) - 0.2;
      },
      result: { player: 1 }
    },
    locked: false,
    mod: {
      cardUsable(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.mbganjue) {
          return Infinity;
        }
      },
      targetInRange(card, player, target) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.mbganjue) {
          return true;
        }
      }
    }
  },
  mbzhuji: {
    audio: 4,
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    logAudio: (index) => typeof index === "number" ? "mbzhuji" + index + ".mp3" : 2,
    popup: false,
    async cost(event, trigger, player) {
      var _a;
      const list = get.addNewRowList(player.getCards("h"), "suit", player);
      const result = await player.chooseButton([
        [
          [[`${get.translation(event.skill)}\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u82B1\u8272\u7684\u724C`], "addNewRow"],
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
      ]).set("filterButton", (button) => {
        const player2 = get.player();
        if (!button.links.length || button.links.some((card) => !lib.filter.cardDiscardable(card, player2, get.event().getParent().name))) {
          return false;
        }
        return true;
      }).set("ai", (button) => {
        const player2 = get.player();
        const es = player2.countCards("e");
        if (!es) {
          return 4 - button.links.length;
        }
        if (button.links.length > es && button.links.length <= 3) {
          return 5 - button.links.length;
        }
        return 0;
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        event.result = {
          bool: result == null ? void 0 : result.bool,
          cost_data: result == null ? void 0 : result.links,
          cards: player.getCards("h").filter((card) => {
            var _a2;
            return (_a2 = result == null ? void 0 : result.links) == null ? void 0 : _a2.includes(get.suit(card, player));
          })
        };
      }
    },
    async content(event, trigger, player) {
      var _a;
      const cards2 = event.cards;
      const suit = get.suit(cards2[0], player);
      const es = player.countCards("e");
      const next = player.modedDiscard(cards2);
      await next;
      const card = get.cardPile2((card2) => get.type(card2) == "equip" && get.suit(card2) == suit);
      if (!card) {
        player.chat(`\u5B69\u5B50\u4EEC\uFF0C\u724C\u5806\u6CA1\u6709${get.translation(suit)}\u88C5\u5907\u724C\u4E86`);
        return;
      }
      await player.gain(card, "draw");
      if (player.hasCard((cardx) => cardx == card, "h")) {
        await player.chooseUseTarget(card, true);
      }
      const num = next.cards.length;
      player.logSkill("mbzhuji", null, null, null, [num >= es ? get.rand(1, 2) : get.rand(3, 4)]);
      if (num >= es) {
        const result = await player.chooseButton(
          [
            "\u7B51\u58BC\uFF1A\u9009\u62E9\u4E00\u9879\u6267\u884C",
            [
              [
                ["draw", "\u6478\u4E24\u5F20\u724C"],
                ["recover", "\u56DE\u590D1\u70B9\u4F53\u529B"],
                ["hujia", "\u83B7\u5F971\u70B9\u62A4\u7532"]
              ],
              "textbutton"
            ]
          ],
          true
        ).set("filterButton", (button) => {
          const player2 = get.player();
          if (button.link == "recover") {
            return player2.isDamaged();
          }
          if (button.link == "hujia") {
            return player2.hujia < 5;
          }
          return true;
        }).set("ai", (button) => {
          if (button.link == "recover") {
            return get.recoverEffect(player, player, player) > 0 ? 1 : 0;
          }
          return Math.random();
        }).forResult();
        if (!(result == null ? void 0 : result.bool) || !((_a = result.links) == null ? void 0 : _a.length)) {
          return;
        }
        switch (result.links[0]) {
          case "draw": {
            await player.draw(2);
            break;
          }
          case "recover": {
            await player.recover();
            break;
          }
          case "hujia": {
            await player.changeHujia(1, null, true);
            break;
          }
        }
      }
    }
  },
  //庞羲
  mbxuye: {
    audio: 3,
    trigger: { global: "damageEnd" },
    filter(event, player) {
      return event.player.isMinHandcard() && event.player.isAlive();
    },
    usable: 1,
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    logAudio: (index) => "mbxuye" + (typeof index === "number" ? index : [1, 3].randomGet()) + ".mp3",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const isMax = target.isMaxHandcard();
      await target.draw(2);
      if (!isMax && target.isMaxHandcard() && target.countCards("hej") > 0) {
        player.logSkill("mbxuye", target, null, null, [2]);
        const result = await player.choosePlayerCard(`\u84C4\u4E1A\uFF1A\u5C06${get.translation(target)}\u573A\u4E0A\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876`, target, "hej", true).forResult();
        const card = result.cards[0];
        target.$throw(card, 1e3);
        game.log(player, "\u5C06", card, "\u7F6E\u4E8E\u724C\u5806\u9876");
        await target.lose(card, ui.cardPile, "insert");
        game.updateRoundNumber();
      }
    },
    ai: { expose: 0.2 }
  },
  mbkuangxiang: {
    audio: 3,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => {
        return target != player && target.countCards("h") <= player.countCards("h");
      });
    },
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") <= player.countCards("h");
    },
    usable: 1,
    logAudio: (index) => "mbkuangxiang" + [1, 3].randomGet() + ".mp3",
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.addTempSkill("mbkuangxiang_effect", { player: "phaseUseBegin" });
      player.markAuto("mbkuangxiang_effect", [player, target]);
      await player.swapHandcards(target);
    },
    derivation: "mbxuye",
    //ai待补充
    ai: {
      order: 6,
      result: {
        target(player, target) {
          const hs1 = player.getCards("h"), hs2 = target.getCards("h");
          return get.value(hs1, player) - get.value(hs2, target);
        }
      }
    },
    group: ["mbkuangxiang_mark"],
    subSkill: {
      //给交换的牌上标记
      mark: {
        charlotte: true,
        trigger: { global: "loseAsyncBegin" },
        filter(event, player) {
          return event.getParent(2).name == "mbkuangxiang" && event.getParent(2).player == player;
        },
        silent: true,
        firstDo: true,
        async content(event, trigger, player) {
          game.broadcastAll((player2) => {
            lib.translate["mbkuangxiang_" + player2.playerid] = "\u5321\u8944";
          }, player);
          trigger.set("gaintag", ["mbkuangxiang_" + player.playerid]);
        }
      },
      effect: {
        charlotte: true,
        onremove(player, skill) {
          game.filterPlayer((target) => {
            return player.storage[skill].includes(target);
          }).forEach((target) => target.removeGaintag("mbkuangxiang_" + player.playerid));
          delete player.storage[skill];
        },
        intro: { content: "players" },
        audio: "mbkuangxiang2.mp3",
        trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
        getIndex(event, player) {
          return game.filterPlayer2((target) => {
            var _a;
            if (!player.getStorage("mbkuangxiang_effect").includes(target)) {
              return false;
            }
            let evt = event.getl(target);
            if (!((_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.length)) {
              return false;
            }
            if (event.name == "lose") {
              return Object.values(event.gaintag_map).flat().includes("mbkuangxiang_" + player.playerid);
            }
            return target.hasHistory("lose", (evtx) => {
              return evtx.getParent() == event && evtx.hs.length && Object.values(evtx.gaintag_map).flat().includes("mbkuangxiang_" + player.playerid);
            });
          }).sortBySeat();
        },
        check: () => true,
        prompt2: "\u4F60\u6267\u884C\u4E00\u6B21\u3016\u84C4\u4E1A\u3017\u7684\u6548\u679C\uFF1A\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u624B\u724C\u6570\u56E0\u6B64\u6210\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u4F60\u5C06\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002",
        filter(event, player, triggername, target) {
          return !target.hasCard((card) => card.hasGaintag("mbkuangxiang_" + player.playerid), "h");
        },
        async content(event, trigger, player) {
          var next = game.createEvent("mbkuangxiang_xuye");
          next.set("player", player);
          next.set("targets", [player]);
          next.setContent(lib.skill.mbxuye.content);
        }
      }
    }
  },
  //势娄圭
  potguansha: {
    limited: true,
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return player.hasCards("he");
    },
    check(event, player) {
      return player.getCards("he").reduce((sum, card) => sum + get.info("zhiheng").check(card), 0) > 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards2 = player.getCards("he");
      await player.loseToDiscardpile({ cards: cards2 });
      let gains = [];
      while (gains.length < cards2.length) {
        const card = get.cardPile2((card2) => get.type(card2) === "basic" && !gains.includes(card2));
        if (card) {
          gains.push(card);
        } else {
          break;
        }
      }
      if (gains.length) {
        await player.gain({ cards: gains, animate: "gain2" });
        player.addTempSkill("potguansha_hand");
        player.addMark("potguansha_hand", gains.map((card) => card.name).unique().length, false);
      }
    },
    subSkill: {
      hand: {
        charlotte: true,
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("potguansha_hand");
          }
        },
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      }
    }
  },
  potjiyu: {
    audio: 3,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCard((card) => lib.filter.cardDiscardable(card, player), "h");
    },
    filterCard: lib.filter.cardDiscardable,
    check(card) {
      return 8 - get.value(card);
    },
    prompt() {
      return lib.translate["potjiyu_info"].split("\u2461")[0].slice(1);
    },
    usable: 1,
    async content(event, trigger, player) {
      let gains = [];
      let types = [get.type2(event.cards[0])];
      while (true) {
        const card = get.cardPile2((card2) => !types.includes(get.type2(card2)));
        if (card) {
          gains.push(card);
          types.push(get.type2(card));
        } else {
          break;
        }
      }
      if (gains.length) {
        player.addTempSkill("potjiyu_effect", ["phaseBefore", "phaseChange", "phaseAfter", ...lib.phaseName.map((i) => i + "After")]);
        await player.gain({
          cards: gains,
          animate: "gain2",
          gaintag: ["potjiyu_effect"]
        });
      }
    },
    ai: {
      order: 10,
      result: { player: 1 }
    },
    group: "potjiyu_refresh",
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player, skill) {
          var _a, _b;
          player.removeGaintag(skill);
          if (typeof ((_b = (_a = player.storage) == null ? void 0 : _a.counttrigger) == null ? void 0 : _b["potjiyu_refresh"]) === "number") {
            delete player.storage.counttrigger["potjiyu_refresh"];
          }
        }
      },
      refresh: {
        audio: "potjiyu",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var _a, _b;
          if (player.hasCard((card) => card.hasGaintag("potjiyu_effect"), "h") || typeof ((_a = player.getStat("skill")) == null ? void 0 : _a["potjiyu"]) !== "number") {
            return false;
          }
          const evt = event.getl(player);
          if (!((_b = evt == null ? void 0 : evt.hs) == null ? void 0 : _b.length)) {
            return false;
          }
          if (event.name === "lose") {
            return Object.values(event.gaintag_map).flat().includes("potjiyu_effect");
          }
          return player.hasHistory("lose", (evt2) => {
            if (event !== evt2.getParent()) {
              return false;
            }
            return Object.values(evt2.gaintag_map).flat().includes("potjiyu_effect");
          });
        },
        usable: 2,
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          delete player.getStat("skill")["potjiyu"];
          player.popup("potjiyu");
          game.log(player, "\u91CD\u7F6E\u4E86\u6280\u80FD", "#g\u3010" + get.translation("potjiyu") + "\u3011");
        }
      }
    }
  },
  //势于吉
  potdaozhuan: {
    audio: 4,
    enable: "chooseToUse",
    logAudio: (index) => typeof index === "number" ? "potdaozhuan" + index + ".mp3" : 2,
    filter(event, player) {
      var _a;
      if (event.potdaozhuan) {
        return false;
      }
      let num = player.countCards("he");
      if (((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) && _status.currentPhase !== player) {
        num += _status.currentPhase.countCards("he");
      }
      if (num <= 0) {
        return false;
      }
      return get.inpileVCardList((info) => {
        const name = info[2];
        if (get.type(name) !== "basic") {
          return false;
        }
        return !player.getStorage("potdaozhuan_used").includes(name);
      }).some((card) => event.filterCard(new lib.element.VCard({ name: card[2], nature: card[3], isCard: true }), player, event));
    },
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u9053\u8F6C", [get.inpileVCardList((info) => get.type(info[2]) === "basic"), "vcard"]);
      },
      filter(button, player) {
        const event = get.event().getParent();
        if (player.getStorage("potdaozhuan_used").includes(button.link[2])) {
          return false;
        }
        return event.filterCard(new lib.element.VCard({ name: button.link[2], nature: button.link[3], isCard: true }), player, event);
      },
      check(button) {
        const event = get.event().getParent();
        if (event.type !== "phase") {
          return 1;
        }
        return get.player().getUseValue(new lib.element.VCard({ name: button.link[2], nature: button.link[3], isCard: true }));
      },
      prompt(links, player) {
        var _a;
        let prompt = "\u5C06\u4F60";
        if (((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) && _status.currentPhase !== player) {
          prompt += "\u6216" + get.translation(_status.currentPhase);
        }
        prompt += "\u7684\u4E00\u5F20\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF0C";
        return '###\u9053\u8F6C###<div class="text center">' + prompt + "\u89C6\u4E3A\u4F7F\u7528" + (get.translation(links[0][3]) || "") + "\u3010" + get.translation(links[0][2]) + "\u3011</div>";
      },
      backup(links) {
        return {
          filterCard: () => false,
          selectCard: -1,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true
          },
          log: false,
          async precontent(event, trigger, player) {
            var _a, _b;
            const goon = ((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) && _status.currentPhase !== player;
            let prompt = "\u5C06\u4F60";
            if (goon) {
              prompt += "\u6216" + get.translation(_status.currentPhase);
            }
            prompt += "\u7684\u4E00\u5F20\u724C\u7F6E\u5165\u5F03\u724C\u5806";
            let dialog = ["\u9053\u8F6C\uFF1A" + prompt];
            if (player.countCards("h")) {
              dialog.push('<div class="text center">\u4F60\u7684\u624B\u724C</div>');
              dialog.push(player.getCards("h"));
            }
            if (player.countCards("e")) {
              dialog.push('<div class="text center">\u4F60\u7684\u88C5\u5907\u724C</div>');
              dialog.push(player.getCards("e"));
            }
            if (goon) {
              const target = _status.currentPhase;
              if (target.countCards("h")) {
                const cards2 = target.getCards("h");
                dialog.push('<div class="text center">' + get.translation(target) + "\u7684\u624B\u724C</div>");
                if (player.hasSkillTag("viewHandcard", null, target, true)) {
                  dialog.push(cards2);
                } else {
                  dialog.push([cards2.slice().randomSort(), "blank"]);
                }
              }
              if (target.countCards("e")) {
                dialog.push('<div class="text center">' + get.translation(target) + "\u7684\u88C5\u5907\u724C</div>");
                dialog.push(target.getCards("e"));
              }
            }
            const result = await player.chooseButton(dialog).set("filterButton", (button) => {
              const card = button.link, { player: player2, useCard, targets } = get.event();
              if (!(targets == null ? void 0 : targets.length)) {
                return true;
              }
              ui.selected.cards.add(card);
              const bool = targets.some((target) => {
                if (!lib.filter.cardEnabled(useCard, player2, "forceEnable")) {
                  return false;
                }
                return lib.filter.targetEnabled2(useCard, player2, target) && lib.filter.targetInRange(useCard, player2, target);
              });
              ui.selected.cards.remove(card);
              return bool;
            }).set("useCard", event.result.card).set("targets", event.result.targets).set("ai", (button) => {
              const player2 = get.player(), source = get.owner(button.link);
              return get.value(button.link, get.owner(source)) * Math.sign(-get.attitude(player2, source));
            }).forResult();
            if (result == null ? void 0 : result.bool) {
              player.logSkill("potdaozhuan", null, null, null, [get.rand(1, 2)]);
              player.addTempSkill("potdaozhuan_used", "roundStart");
              player.markAuto("potdaozhuan_used", [event.result.card.name]);
              if ((_b = result.links) == null ? void 0 : _b.length) {
                const target = _status.currentPhase;
                const owners = result.links.map((i) => get.owner(i)).unique();
                await owners[0].loseToDiscardpile(result.links);
                if (owners[0] === target) {
                  player.tempBanSkill("potdaozhuan", "roundStart");
                  player.logSkill("potdaozhuan", null, null, null, [get.rand(3, 4)]);
                }
              }
              return;
            }
            const evt = event.getParent();
            evt.set("potdaozhuan", true);
            evt.goto(0);
          }
        };
      }
    },
    hiddenCard(player, name) {
      if (player.isTempBanned("potdaozhuan") || player.getStat("skill")["potdaozhuan"]) {
        return false;
      }
      return get.type(name) === "basic" && !player.getStorage("potdaozhuan_used").includes(name);
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        return get.info("potdaozhuan").hiddenCard(
          player,
          (() => {
            switch (tag) {
              case "fireAttack":
                return "sha";
              default:
                return tag.slice("respond".length).toLowerCase();
            }
          })()
        );
      },
      order(item, player) {
        if (player && _status.event.type === "phase") {
          let max = 0, names = get.inpileVCardList((info) => {
            const name = info[2];
            if (get.type(name) !== "basic") {
              return false;
            }
            return !player.getStorage("potdaozhuan_used").includes(name);
          });
          names = names.map((namex) => new lib.element.VCard({ name: namex[2], nature: namex[3] }));
          names.forEach((card) => {
            if (player.getUseValue(card) > 0) {
              let temp = get.order(card);
              if (temp > max) {
                max = temp;
              }
            }
          });
          return max + (max > 0 ? 0.2 : 0);
        }
        return 10;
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
      backup: {},
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u8F6E\u5DF2\u4F7F\u7528\u724C\u540D\uFF1A$" }
      }
    }
  },
  potfuji: {
    audio: 5,
    enable: "phaseUse",
    logAudio: (index) => typeof index == "number" ? `potfuji${index}.mp3` : 2,
    filter(event, player) {
      return player.countCards("he") > 0 && game.hasPlayer((target) => target !== player);
    },
    filterCard: true,
    position: "he",
    selectCard: () => [1, Infinity],
    filterTarget: lib.filter.notMe,
    selectTarget: () => ui.selected.cards.length,
    targetprompt() {
      const links = ui.selected.cards;
      return ["\u83B7\u5F97", get.translation(links[ui.selected.targets.length - 1])].join("<br>");
    },
    check(card) {
      const player = get.player();
      if (ui.selected.cards.length >= game.countPlayer((current) => {
        return current != player && get.attitude(player, current) > 0;
      })) {
        return 0;
      }
      return 8 - get.value(card);
    },
    multiline: true,
    multitarget: true,
    complexSelect: true,
    usable: 1,
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const { targets, cards: links } = event;
      await player.showCards(links, get.translation(player) + "\u53D1\u52A8\u4E86\u3010" + get.translation(event.name) + "\u3011");
      const gain_list = targets.map((target, i) => [target, [links[i]]]);
      await game.loseAsync({
        gain_list,
        player,
        cards: links,
        giver: player,
        animate: "give",
        gaintag: ["potfuji"]
      }).setContent("gaincardMultiple");
      for (const list of gain_list) {
        list[0].addSkill("potfuji_effect");
      }
      if (player.isMinHandcard()) {
        player.logSkill("potfuji", null, null, null, [3]);
        player.changeSkin({ characterName: "pot_yuji" }, "pot_yuji_shadow");
        get.info(event.name).dynamic(player);
        await player.draw(2);
        player.addTempSkill(["potfuji_sha", "potfuji_shan"], { player: "phaseBegin" });
      }
      player.when({ player: ["phaseBegin"] }, false).assign({
        lastDo: true
      }).step(async () => {
        player.changeSkin({ characterName: "pot_yuji" }, "pot_yuji");
        game.broadcastAll(function(player2) {
          if (player2.node.potfuji_dynamic) {
            player2.node.potfuji_dynamic.delete();
            player2.node.potfuji_dynamic2.delete();
            delete player2.node.potfuji_dynamic;
            delete player2.node.potfuji_dynamic2;
          }
        }, player);
      }).finish();
    },
    dynamic(player) {
      game.broadcastAll(function(player2) {
        if ((() => {
          for (const sheet of document.styleSheets) {
            try {
              const rules = sheet.cssRules || sheet.rules;
              for (const rule of rules) {
                if (rule.selectorText === ".player .player_fuji") {
                  return false;
                }
              }
            } catch (e) {
              continue;
            }
          }
          return true;
        })()) {
          lib.init.sheet(".player .player_fuji { animation: game_start 0.5s; -webkit-animation: game_start 0.5s; position: absolute; width: 100%; height: 100%; left: 0; top: 0; z-index: 4; pointer-events: none; background: linear-gradient( to top, rgba(0, 255, 255, 0.3) 0%, rgba(0, 255, 255, 0.3) 60%, rgba(0, 255, 255, 0) 80%, rgba(0, 255, 255, 0) 100% );}");
        }
        if (!player2.node.potfuji_dynamic) {
          player2.node.potfuji_dynamic = ui.create.div(".player_fuji", player2.node.avatar);
          player2.node.potfuji_dynamic2 = ui.create.div(".player_fuji", player2.node.avatar2);
        }
      }, player);
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          var card = ui.selected.cards[ui.selected.targets.length];
          if (!card) {
            return 0;
          }
          if (get.value(card) < 0) {
            return -1;
          }
          return Math.sqrt(5 - Math.min(4, target.countCards("h")));
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: {
          player: ["useCard", "useCardAfter"],
          source: "damageBegin1"
        },
        mark: true,
        marktext: "\u7B26",
        intro: {
          mark(dialog, content, player) {
            const cards2 = player.getCards("h", (card) => card.hasGaintag("potfuji"));
            if (cards2 == null ? void 0 : cards2.length) {
              dialog.addAuto(cards2);
            } else {
              dialog.addText("\u65E0\u7B26\u6D4E\u724C");
            }
          }
        },
        filter(event, player, name) {
          const ori_event = event.name === "damage" ? event.getParent("useCard") : event;
          if (!ori_event || ori_event.name !== "useCard" || !player.hasHistory("lose", (evt) => {
            const evtx = evt.relatedEvent || evt.getParent();
            if (evtx !== ori_event) {
              return false;
            }
            return Object.values(evt.gaintag_map).flat().includes("potfuji");
          })) {
            return false;
          }
          return name === "useCard" || ori_event.card.name === (event.name === "damage" ? "sha" : "shan");
        },
        forced: true,
        logTarget: "player",
        popup: false,
        async content(event, trigger, player) {
          if (trigger.name === "damage" || event.triggername === "useCardAfter") {
            player.logSkill("potfuji", null, null, null, [trigger.name === "damage" ? 4 : 5]);
          }
          if (trigger.name === "damage") {
            trigger.num++;
          } else if (event.triggername === "useCardAfter") {
            await player.draw();
          } else {
            const history = player.getHistory("lose", (evt) => {
              if ((evt.relatedEvent || evt.getParent()) !== trigger) {
                return false;
              }
              return Object.values(evt.gaintag_map).flat().includes("potfuji");
            })[0], cards2 = history.getl(player).cards2.filter((card) => {
              var _a;
              return (_a = history.gaintag_map[card.cardid]) == null ? void 0 : _a.includes("potfuji");
            });
            let gains = [];
            for (const card of cards2) {
              const gain = get.cardPile2((gain2) => !gains.includes(gain2) && get.suit(gain2) === get.suit(card, false));
              if (gain) {
                gains.push(gain);
              }
            }
            if (gains.length) {
              await player.gain({ cards: gains, animate: "draw" });
            }
          }
        }
      },
      sha: {
        charlotte: true,
        mark: true,
        marktext: "\u6740",
        intro: {
          name: "\u7B26\u6D4E - \u6740",
          content: "\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1"
        },
        audio: "potfuji4.mp3",
        trigger: { player: "useCard" },
        filter(event, player) {
          return event.card.name === "sha";
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          var _a;
          const gain = get.cardPile2((gain2) => get.suit(gain2) === get.suit(trigger.card, false));
          if (gain) {
            await player.gain({ cards: [gain], animate: "draw" });
          }
          (_a = trigger.baseDamage) != null ? _a : trigger.baseDamage = 1;
          trigger.baseDamage++;
          player.when({
            player: "useCardAfter"
          }).filter((evt) => evt === trigger).step(async () => {
            player.removeSkill("potfuji_sha");
            if (!player.hasSkill("potfuji_shan")) {
              player.changeSkin({ characterName: "pot_yuji" }, "pot_yuji");
              game.broadcastAll(function(player2) {
                if (player2.node.potfuji_dynamic) {
                  player2.node.potfuji_dynamic.delete();
                  player2.node.potfuji_dynamic2.delete();
                  delete player2.node.potfuji_dynamic;
                  delete player2.node.potfuji_dynamic2;
                }
              }, player);
            }
          });
        }
      },
      shan: {
        charlotte: true,
        mark: true,
        marktext: "\u95EA",
        intro: {
          name: "\u7B26\u6D4E - \u95EA",
          content: "\u4F7F\u7528\u3010\u95EA\u3011\u7ED3\u7B97\u5B8C\u6BD5\u540E\u6478\u4E00\u5F20\u724C"
        },
        audio: "potfuji5.mp3",
        trigger: { player: "useCard" },
        filter(event, player) {
          return event.card.name === "shan";
        },
        forced: true,
        async content(event, trigger, player) {
          const gain = get.cardPile2((gain2) => get.suit(gain2) === get.suit(trigger.card, false));
          if (gain) {
            await player.gain({ cards: [gain], animate: "draw" });
          }
          player.when("useCardAfter").filter((evt) => evt === trigger).step(async () => {
            player.removeSkill("potfuji_shan");
            await player.draw();
            if (!player.hasSkill("potfuji_sha")) {
              player.changeSkin({ characterName: "pot_yuji" }, "pot_yuji");
              game.broadcastAll(function(player2) {
                if (player2.node.potfuji_dynamic) {
                  player2.node.potfuji_dynamic.delete();
                  player2.node.potfuji_dynamic2.delete();
                  delete player2.node.potfuji_dynamic;
                  delete player2.node.potfuji_dynamic2;
                }
              }, player);
            }
          });
        }
      }
    }
  },
  //势董昭
  spmiaolve: {
    audio: "twmiaolve",
    inherit: "twmiaolve",
    getIndex: () => 1,
    async cost(event, trigger, player) {
      var _a;
      if (trigger.name == "damage") {
        const result = await player.chooseButton([`###${get.prompt(event.skill)}###\u83B7\u5F97\u4E00\u5F20\u667A\u56CA\u6216\u6478\u4E24\u5F20\u724C`, [get.zhinangs(), "vcard"], [["\u6478\u4E24\u5F20\u724C", "\u53D6\u6D88"], "tdnodes"]], true).set("ai", (button) => {
          const player2 = get.player();
          const { link } = button;
          if (Array.isArray(link)) {
            if (!get.cardPile((cardx) => cardx.name == link[2])) {
              return 0;
            }
            return (Math.random() + 1.5) * player2.getUseValue({ name: link[2] });
          }
          if (link == "\u6478\u4E24\u5F20\u724C") {
            return get.effect(player2, { name: "draw" }, player2, player2) * 2;
          }
          return 0;
        }).forResult();
        event.result = {
          bool: (result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a[0]) != "\u53D6\u6D88",
          cost_data: result == null ? void 0 : result.links
        };
      } else {
        event.result = { bool: true };
      }
    },
    async content(event, trigger, player) {
      if (trigger.name == "damage") {
        if (event.cost_data[0] == "\u6478\u4E24\u5F20\u724C") {
          await player.draw(2);
        } else {
          const card = get.cardPile((card2) => card2.name == event.cost_data[0][2]);
          if (card) {
            await player.gain(card, "gain2");
          }
        }
      } else {
        if (!lib.inpile.includes("dz_mantianguohai")) {
          lib.inpile.add("dz_mantianguohai");
        }
        if (!_status.dz_mantianguohai_suits) {
          _status.dz_mantianguohai_suits = lib.suit.slice(0);
        }
        const list = _status.dz_mantianguohai_suits.randomRemove(2).map((i) => game.createCard2("dz_mantianguohai", i, 5));
        if (list.length) {
          await player.gain(list, "gain2", "log");
        }
      }
    }
  },
  spyingjia: {
    audio: "twyingjia",
    inherit: "twyingjia",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    async content(event, trigger, player) {
      const {
        targets: [target],
        cards: cards2
      } = event;
      player.awakenSkill(event.name);
      await player.discard({ cards: cards2 });
      target.insertPhase(event.name);
      target.addSkill(event.name + "_draw");
    },
    subSkill: {
      mark: {
        charlotte: true,
        init(player, skill) {
          const history = player.getHistory("useCard"), map = {};
          if (!history.length) {
            return;
          }
          let num = 0;
          for (const i of history) {
            if (get.type2(i.card) == "trick") {
              if (!map[i.card.name]) {
                if (num == 0) {
                  num = 1;
                }
                map[i.card.name] = true;
              } else {
                num = 2;
              }
            }
          }
          if (num > 0) {
            player.addTip(skill, `${get.translation(skill)} ${num}`, "phaseAfter");
          }
        },
        onremove(player, skill) {
          player.removeTip(skill);
        },
        silent: true,
        popup: false,
        firstDo: true,
        trigger: { player: "useCard" },
        filter(event, player) {
          return get.type2(event.card) == "trick";
        },
        async content(event, trigger, player) {
          const history = player.getHistory("useCard"), map = {};
          let num = 0;
          for (const i of history) {
            if (get.type2(i.card) == "trick") {
              if (!map[i.card.name]) {
                map[i.card.name] = true;
                if (num == 0) {
                  num = 1;
                }
              } else {
                num = 2;
              }
            }
          }
          player.addTip(event.name, `${get.translation(event.name)} ${num}`, "phaseAfter");
        }
      },
      draw: {
        charlotte: true,
        trigger: { player: "phaseBegin" },
        filter(event, player) {
          return event.skill == "spyingjia";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          await player.draw(2);
        }
      }
    }
  },
  //势太史慈 ---
  potzhanlie: {
    audio: 3,
    trigger: { global: "phaseBegin" },
    forced: true,
    locked: false,
    logAudio: () => 2,
    async content(event, trigger, player) {
      const effectMap = /* @__PURE__ */ new Map([
        ["hp", player.getHp()],
        ["damagedHp", player.getDamagedHp()],
        ["countplayer", game.countPlayer()]
      ]);
      const num = effectMap.get(player.storage.potzhanlie) || player.getAttackRange();
      player.addTempSkill("potzhanlie_addMark");
      if (num > 0) {
        player.addMark("potzhanlie_addMark", num, false);
      }
    },
    get limit() {
      return 6;
    },
    group: "potzhanlie_lie",
    subSkill: {
      addMark: {
        charlotte: true,
        onremove: true,
        audio: "potzhanlie3.mp3",
        trigger: { global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter"] },
        getIndex(event, player) {
          return Math.min(
            event.getd().filter((i) => i.name === "sha").length,
            get.info("potzhanlie").limit - player.countMark("potzhanlie_lie"),
            Math.max(
              player.countMark("potzhanlie_addMark") - game.getGlobalHistory(
                "everything",
                (evt) => {
                  if (evt === event) {
                    return false;
                  }
                  return ["lose", "loseAsync", "cardsDiscard"].includes(evt.name) && evt.getd().some((i) => i.name === "sha");
                },
                event
              ).reduce((sum, evt) => sum + evt.getd().filter((i) => i.name === "sha").length, 0),
              0
            )
          );
        },
        forced: true,
        async content(event, trigger, player) {
          player.addMark("potzhanlie_lie", 1);
        },
        intro: { content: "\u672C\u56DE\u5408\u524D#\u5F20\u3010\u6740\u3011\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u83B7\u5F97\u7B49\u91CF\u201C\u70C8\u201D\u6807\u8BB0" }
      },
      lie: {
        trigger: { player: "phaseUseEnd" },
        filter: (event, player) => player.hasUseTarget(new lib.element.VCard({ name: "sha", isCard: true }), false) && player.hasMark("potzhanlie_lie"),
        direct: true,
        async content(event, trigger, player) {
          const str = player.hasMark("potzhanlie_lie") ? "\u79FB\u53BB\u6240\u6709\u201C\u70C8\u201D\uFF0C" : "";
          const next = player.chooseUseTarget({
            prompt: get.prompt("potzhanlie"),
            prompt2: `<div class="text center">${str}\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011</div>`,
            card: get.autoViewAs({ name: "sha", isCard: true }),
            addCount: false
          });
          next.set("oncard", () => {
            const currentEvent = get.event();
            const currentPlayer = currentEvent.player;
            const num = currentPlayer.countMark("potzhanlie_lie");
            currentPlayer.addTempSkill("potzhanlie_buff");
            currentPlayer.clearMark("potzhanlie_lie");
            currentEvent.set("potzhanlie", Math.floor(num / 2));
          });
          next.set("logSkill", "potzhanlie");
          await next;
        },
        marktext: "\u70C8",
        intro: {
          name: "\u70C8",
          content: "mark"
        }
      },
      buff: {
        charlotte: true,
        trigger: { player: "useCard1" },
        filter: (event) => event == null ? void 0 : event.potzhanlie,
        forced: true,
        locked: false,
        popup: false,
        async content(event, trigger, player) {
          const num = trigger.potzhanlie, str = get.translation(trigger.card);
          const result = await player.chooseButton([
            "\u6218\u70C8\uFF1A\u662F\u5426\u9009\u62E9\u81F3\u591A" + get.cnNumber(num) + "\u9879\u6267\u884C\uFF1F",
            [
              [
                ["\u76EE\u6807+1", "\u4EE4" + str + "\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807"],
                ["\u4F24\u5BB3+1", "\u4EE4" + str + "\u57FA\u7840\u4F24\u5BB3\u503C+1"],
                ["\u5F03\u724C\u54CD\u5E94", "\u4EE4" + str + "\u9700\u989D\u5916\u5F03\u7F6E\u4E00\u5F20\u724C\u65B9\u53EF\u54CD\u5E94"],
                ["\u6478\u724C", str + "\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u6478\u4E09\u5F20\u724C"]
              ],
              "textbutton"
            ]
          ]).set("selectButton", [1, num]).set("ai", (button) => {
            const player2 = get.player(), trigger2 = get.event().getTrigger(), choice = button.link;
            switch (choice) {
              case "\u76EE\u6807+1":
                return Math.max(
                  ...game.filterPlayer((target) => {
                    var _a;
                    return !((_a = trigger2.targets) == null ? void 0 : _a.includes(target)) && lib.filter.targetEnabled2(trigger2.card, player2, target) && lib.filter.targetInRange(trigger2.card, player2, target);
                  }).map((target) => get.effect(target, trigger2.card, player2, player2))
                );
              case "\u4F24\u5BB3+1":
                return (trigger2.targets || []).reduce((sum, target) => {
                  const effect = get.damageEffect(target, player2, player2);
                  return sum + effect * (target.hasSkillTag("filterDamage", null, {
                    player: player2,
                    card: trigger2.card
                  }) ? 1 : 1 + (trigger2.baseDamage || 1) + (trigger2.extraDamage || 0));
                }, 0);
              case "\u5F03\u724C\u54CD\u5E94":
                return (trigger2.targets || []).reduce((sum, target) => {
                  const card = get.autoViewAs({ name: "sha", nature: "stab" }, "unsure");
                  return sum + get.effect(target, card, player2, player2);
                }, 0);
              case "\u6478\u724C":
                return get.effect(player2, { name: "draw" }, player2, player2) * 3;
            }
          }).forResult();
          if (result.bool) {
            const choices = result.links;
            for (const choice of choices) {
              switch (choice) {
                case "\u76EE\u6807+1":
                  player.when("useCard2").filter((evt) => evt === trigger).step(async (event2, trigger2, player2) => {
                    var _a;
                    const result2 = await player2.chooseTarget("\u662F\u5426\u4E3A" + get.translation(trigger2.card) + "\u589E\u52A0\u4E00\u4E2A\u76EE\u6807\uFF1F", (card, player3, target) => {
                      const evt = get.event().getTrigger();
                      return !evt.targets.includes(target) && lib.filter.targetEnabled2(evt.card, player3, target) && lib.filter.targetInRange(evt.card, player3, target);
                    }).set("ai", (target) => {
                      const player3 = get.player(), evt = get.event().getTrigger();
                      return get.effect(target, evt.card, player3);
                    }).forResult();
                    if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length)) {
                      const [target] = result2.targets;
                      player2.line(target, trigger2.card.nature);
                      trigger2.targets.add(target);
                      game.log(target, "\u6210\u4E3A\u4E86", trigger2.card, "\u7684\u989D\u5916\u76EE\u6807");
                    }
                  });
                  break;
                case "\u4F24\u5BB3+1":
                  trigger.baseDamage++;
                  game.log(trigger.card, "\u9020\u6210\u7684\u4F24\u5BB3", "#y+1");
                  break;
                case "\u5F03\u724C\u54CD\u5E94":
                  player.addTempSkill("potzhanlie_guanshi");
                  player.markAuto("potzhanlie_guanshi", [trigger.card]);
                  break;
                case "\u6478\u724C":
                  player.when("useCardAfter").filter((evt) => evt === trigger).step(async () => await player.draw(3));
                  break;
              }
            }
          }
        }
      },
      guanshi: {
        charlotte: true,
        onremove: true,
        audio: "potzhanlie",
        trigger: { player: "useCardToBegin" },
        filter(event, player) {
          var _a;
          if (!((_a = event.target) == null ? void 0 : _a.isIn())) {
            return false;
          }
          return !event.getParent().directHit.includes(event.target) && player.getStorage("potzhanlie_guanshi").includes(event.card);
        },
        forced: true,
        logTarget: "target",
        async content(event, trigger, player) {
          const { target } = trigger;
          const result = await target.chooseToDiscard("\u6218\u70C8\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5426\u5219\u4E0D\u53EF\u54CD\u5E94" + get.translation(trigger.card), "he").set("ai", (card) => {
            const player2 = get.player(), trigger2 = get.event().getTrigger();
            if (get.effect(player2, trigger2.card, trigger2.player, player2) >= 0) {
              return 0;
            }
            const num = player2.countCards("hs", { name: "shan" });
            if (num === 0) {
              return 0;
            }
            if (card.name === "shan" && num <= 1) {
              return 0;
            }
            return 8 - get.value(card);
          }).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            trigger.set("directHit", true);
            game.log(target, "\u4E0D\u53EF\u54CD\u5E94", trigger.card);
          }
        }
      }
    }
  },
  pothanzhan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const target = event.targets[0];
      for (const drawer of [player, target]) {
        const num = (() => {
          var _a;
          return ((_a = {
            hp: drawer.getHp(),
            damagedHp: drawer.getDamagedHp(),
            countplayer: game.countPlayer()
          }[player.storage.pothanzhan]) != null ? _a : drawer.maxHp) - drawer.countCards("h");
        })();
        if (num > 0) {
          await drawer.draw(Math.min(num, 3));
        }
      }
      const juedou = new lib.element.VCard({ name: "juedou", isCard: true });
      if (player.canUse(juedou, target)) {
        await player.useCard(juedou, target, false);
      }
    },
    ai: {
      order(item, player) {
        if ((player.countCards("h", { name: "sha" }) || player.maxHp - player.countCards("h")) > 1) {
          return 10;
        }
        return 1;
      },
      result: {
        target(player, target) {
          return get.effect(target, new lib.element.VCard({ name: "juedou", isCard: true }), player, player) - Math.max(
            0,
            Math.min(
              3,
              (() => {
                var _a;
                return ((_a = {
                  hp: target.getHp(),
                  damagedHp: target.getDamagedHp(),
                  countplayer: game.countPlayer()
                }[player.storage.pothanzhan]) != null ? _a : target.maxHp) - target.countCards("h");
              })()
            )
          ) * get.effect(target, { name: "draw" }, player, player);
        }
      }
    }
  },
  potzhenfeng: {
    limited: true,
    audio: 4,
    enable: "phaseUse",
    filter(event, player) {
      return player.isDamaged() || ["pothanzhan", "potzhanlie"].some((skill) => player.hasSkill(skill, null, null, false));
    },
    skillAnimation: true,
    animationColor: "metal",
    logAudio: (index) => typeof index === "number" ? "potzhenfeng" + index + ".mp3" : 2,
    chooseButton: {
      dialog(event, player) {
        const dialog = ui.create.dialog("\u632F\u950B\uFF1A\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879", "hidden");
        dialog.add([
          [
            ["recover", "\u56DE\u590D2\u70B9\u4F53\u529B"],
            ["cover", "\u4FEE\u6539\u3016\u9163\u6218\u3017\u548C\u3016\u6218\u70C8\u3017\u63CF\u8FF0\u4E2D\u7684\u201CX\u201D\u503C"]
          ],
          "textbutton"
        ]);
        return dialog;
      },
      filter(button, player) {
        switch (button.link) {
          case "recover":
            return player.isDamaged();
          case "cover":
            return ["pothanzhan", "potzhanlie"].some((skill) => player.hasSkill(skill, null, null, false));
        }
      },
      check(button) {
        const player = get.player();
        if (button.link == "recover") {
          return player.getHp() <= 2;
        }
        if (button.link == "cover") {
          let numbers = [player.getHp(), player.getDamagedHp(), game.countPlayer()];
          if (numbers.some((c) => c > player.getAttackRange())) {
            return Math.max(...numbers) * 2;
          }
        }
        return 0.1;
      },
      backup(links) {
        return {
          item: links[0],
          skillAnimation: true,
          animationColor: "metal",
          log: false,
          async content(event, trigger, player) {
            var _a;
            player.awakenSkill("potzhenfeng");
            if (get.info(event.name).item === "recover") {
              player.logSkill("potzhenfeng", null, null, null, [null]);
              player.changeSkin({ characterName: "pot_taishici" }, "pot_taishici_shadow1");
              await player.recover(2);
            } else {
              let dialog = [], skills2 = ["pothanzhan", "potzhanlie"].filter((skill) => player.hasSkill(skill, null, null, false)), list = [
                ["hp", "\u5F53\u524D\u4F53\u529B\u503C"],
                ["damagedHp", "\u5F53\u524D\u5DF2\u635F\u5931\u4F53\u529B\u503C"],
                ["countplayer", "\u573A\u4E0A\u5B58\u6D3B\u89D2\u8272\u6570"]
              ];
              dialog.push("\u632F\u950B\uFF1A\u4FEE\u6539" + skills2.map((skill) => "\u3016" + get.translation(skill) + "\u3017").join("\u548C") + "\u63CF\u8FF0\u4E2D\u7684\u201CX\u201D\u4E3A...");
              for (const skill of skills2) {
                dialog.push('<div class="text center">' + get.translation(skill) + "</div>");
                dialog.push([list.map((item) => [item[0] + "|" + skill, item[1]]), "tdnodes"]);
              }
              const result = await player.chooseButton(dialog, [1, Math.min(2, skills2.length)], true).set("filterButton", (button) => {
                return !ui.selected.buttons.some((but) => but.link.split("|")[1] === button.link.split("|")[1]);
              }).set("ai", (button) => {
                const player2 = get.player();
                switch (button.link.split("|")[0]) {
                  case "hp":
                    return player2.getHp();
                  case "damagedHp":
                    return player2.getDamagedHp();
                  case "countplayer":
                    return game.countPlayer();
                }
              }).forResult();
              if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
                player.logSkill("potzhenfeng", null, null, null, [get.rand(3, 4)]);
                let changeList = [];
                for (const link of result.links) {
                  const [change, skill] = link.split("|");
                  if (skill == "pothanzhan") {
                    changeList.push(change);
                  }
                  player.storage[skill] = change;
                  player.popup(skill);
                  game.log(player, "\u4FEE\u6539", "#g\u3010" + get.translation(skill) + "\u3011", "\u7684", "#yX", "\u4E3A", "#g" + list.find((item) => item[0] === change)[1]);
                }
                if (changeList[0]) {
                  switch (changeList[0]) {
                    case "hp":
                      player.changeSkin({ characterName: "pot_taishici" }, "pot_taishici_shadow3");
                      break;
                    case "damagedHp":
                      player.changeSkin({ characterName: "pot_taishici" }, "pot_taishici_shadow2");
                      break;
                    case "countplayer":
                      player.changeSkin({ characterName: "pot_taishici" }, "pot_taishici_shadow4");
                  }
                } else {
                  player.changeSkin({ characterName: "pot_taishici" }, "pot_taishici_shadow1");
                }
              }
            }
          }
        };
      },
      prompt(links) {
        return `\u70B9\u51FB\u201C\u786E\u5B9A\u201D\uFF0C${links[0] === "recover" ? "\u56DE\u590D2\u70B9\u4F53\u529B" : "\u4FEE\u6539\u3016\u9163\u6218\u3017\u548C\u3016\u6218\u70C8\u3017\u63CF\u8FF0\u4E2D\u7684\u201CX\u201D\u503C"}`;
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 15,
      threaten: 2,
      result: {
        player(player) {
          if (player.getDamagedHp() >= 2) {
            return 1;
          }
          return -1;
        }
      }
    }
  }
};
const translates = {
  pot_heqi: "\u52BF\u8D3A\u9F50",
  pot_heqi_prefix: "\u52BF",
  potshanxi: "\u95EA\u88AD",
  potshanxi_tag: "\u5E94\u673A",
  potshanxi_info: `\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20${get.poptip({
    id: "potshanxi_yingji",
    name: "\u5E94\u673A\u724C",
    info: "\u6BCF\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u6240\u6709\u89D2\u8272\u624B\u724C\u4E2D\u7684\u5E94\u673A\u724C\u4F1A\u88AB\u7F6E\u5165\u5F03\u724C\u5806\u3002",
    type: "character"
  })}\u5F53\u3010\u51B3\u6597\u3011\u4F7F\u7528\u3002`,
  potqizhou: "\u7EEE\u80C4",
  potqizhou_info: `\u5F53\u6709\u724C\u8FDB\u5165\u4F60\u7684\u573A\u4E0A\u540E\uFF0C\u4F60\u53EF\u5C06\u4E00\u540D\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\u6807\u8BB0\u4E3A${get.poptip("potshanxi_yingji")}\uFF0C\u82E5\u6B64\u724C\u4E3A\u3010\u6740\u3011\uFF0C\u4F60\u4E0B\u6B21\u53D1\u52A8\u6B64\u6280\u80FD\u540E\u6478\u4E24\u5F20${get.poptip("potshanxi_yingji")}\u3002\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u989D\u5916\u6478\u4E24\u5F20${get.poptip("potshanxi_yingji")}\u3002`,
  pot_xiaoqiao: "\u52BF\u5C0F\u4E54",
  pot_xiaoqiao_prefix: "\u52BF",
  potheyun: "\u5408\u97F5",
  potheyun_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u4E0E\u4F60\u6709\u76F8\u540C\u6280\u80FD\u7684\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u5931\u53BB\u4E00\u4E2A\u6280\u80FD\u5E76\u4EE4\u5176\u6478\u4E24\u5F20\u724C\u3002",
  potyinhui: "\u97F3\u6D04",
  potyinhui_info: "\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB\u56E0\u6B64\u83B7\u5F97\u7684\u6280\u80FD\uFF08\u82E5\u65E0\u5219\u8DF3\u8FC7\uFF09\uFF0C\u7136\u540E\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u4E2A\u6280\u80FD\u3002",
  pot_zhouyu: "\u52BF\u5468\u745C",
  pot_zhouyu_prefix: "\u52BF",
  potchiyun: "\u70BD\u6C84",
  potchiyun_info: "\u4F60\u6BCF\u9636\u6BB5\u9996\u6B21\u83B7\u5F97\u724C\u540E\uFF0C\u53EF\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u5C55\u793A\u6240\u6709\u4E0E\u8FD9\u4E9B\u724C\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B2.\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u5176\u8FDB\u5165\u8FDE\u73AF\u72B6\u6001\u3002",
  potyanhui: "\u7130\u6D04",
  potyanhui_info: "\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u53EF\u5C55\u793A\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6B64\u724C\u672C\u56DE\u5408\u5DF2\u88AB\u5C55\u793A\u8FC7\uFF0C\u4F60\u5F03\u7F6E\u4E4B\u3002\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF08\u4E0D\u53EF\u53E0\u52A0\uFF09\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u5BF9\u4E00\u540D\u672C\u9636\u6BB5\u56E0\u6B64\u88AB\u5F03\u7F6E\u8FC7\u724C\u7684\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B2\uFF0C\u6478X\u5F20\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u88AB\u5C55\u793A\u8FC7\u724C\u7684\u89D2\u8272\u6570\uFF09\u3002",
  potfentao: "\u711A\u6D9B",
  potfentao_info: "\u9501\u5B9A\u6280\uFF0C\u6709\u8FDE\u73AF\u72B6\u6001\u7684\u5176\u4ED6\u89D2\u8272\u53D7\u5230\u706B\u7130\u4F24\u5BB3\u65F6\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u6B64\u6B21\u4F20\u5BFC\u4E2D\u7684\u4F24\u5BB3+1\uFF1B2.\u5F03\u7F6E\u4E00\u534A\u724C\uFF08\u5411\u4E0A\u53D6\u6574\uFF09\uFF0C\u6B64\u4F24\u5BB3\u7ED3\u7B97\u540E\u5176\u8FDB\u5165\u8FDE\u73AF\u72B6\u6001\u3002",
  potxiongzi: "\u96C4\u59FF",
  potxiongzi_info: `\u9650\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE4\u672C\u5C40\u6E38\u620F\u7684${get.poptip("potchiyun")}\u3001${get.poptip("potyanhui")}\u548C${get.poptip("potfentao")}\u53EA\u80FD\u5728\u4F60\u7684\u56DE\u5408\u5185\u53D1\u52A8\uFF0C\u7136\u540E\u4EC5\u4FDD\u7559\u5176\u4E2D\u5168\u90E8\u7684\u4E00\u9009\u9879\u6216\u4E8C\u9009\u9879\uFF0C\u5E76\u6478\u4E24\u5F20\u724C\u3002`,
  pot_chengpu: "\u52BF\u7A0B\u666E",
  pot_chengpu_prefix: "\u52BF",
  potduzuo: "\u7763\u4F50",
  potduzuo_info: "\u4F60\u4E0D\u56E0\u6B64\u6280\u80FD\u83B7\u5F97\u724C\u540E\uFF0C\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4E00\u5F20\u706B\u3010\u6740\u3011\u3002",
  potbihan: "\u853D\u625E",
  potbihan_info: "\u4E00\u540D\u89D2\u8272\u53D7\u5230\u3010\u6740\u3011\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4F60\u6216\u5176\u5C06\u624B\u724C\u5F03\u81F3\u5F53\u524D\u4F53\u529B\u503C\uFF0C\u4EE4\u6B64\u3010\u6740\u3011\u4F24\u5BB3-1\u3002",
  pot_xiahouba: "\u52BF\u590F\u4FAF\u9738",
  pot_xiahouba_prefix: "\u52BF",
  potlibing: "\u5389\u5175",
  potlibing_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u975E\u4F24\u5BB3\u724C\u7ED3\u7B97\u540E\uFF0C\u6267\u884C\u4E0A\u6B21\u6267\u884C\u9879\u7684\u4E0B\u4E00\u9879\uFF1A1.\u653B\u51FB\u8303\u56F4+1\uFF1B2.\u6478X\u5F20\u724C\uFF08X\u4E3A\u6267\u884C\u6B64\u9009\u9879\u6B21\u6570+1\uFF09\uFF1B3.\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u4F24\u5BB3\u724C\u4F24\u5BB3+1\u3002\u4F60\u4F7F\u7528\u4F24\u5BB3\u724C\u7ED3\u7B97\u540E\uFF0C\u91CD\u7F6E\u6B64\u6280\u80FD\u3002",
  potpoxi: "\u8FEB\u88AD",
  potpoxi_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u724C\u56E0\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\u65F6\uFF0C\u82E5\u6B64\u724C\u4E3A\u3010\u6740\u3011\uFF0C\u4F60\u4F7F\u7528\u4E4B\uFF08\u65E0\u6B21\u6570\u4E0E\u8DDD\u79BB\u9650\u5236\uFF09\u3002\u4EE5\u6B64\u6CD5\u4F7F\u7528\u7684\u3010\u6740\u3011\u4E0D\u80FD\u88AB\u624B\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u54CD\u5E94\u3002",
  pot_chenqun: "\u52BF\u9648\u7FA4",
  pot_chenqun_prefix: "\u52BF",
  potfaen: "\u6CD5\u6069",
  potfaen_info: "\u5F53\u6709\u89D2\u8272\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u4E0A\u4E00\u5F20\u724C\u7684\u4F7F\u7528\u8005\u4E3A\u4F60\uFF0C\u4F60\u53EF\u9009\u62E9\uFF1A1.\u4EE4\u5176\u6478\u4E00\u5F20\u724C\uFF1B2.\u4EE4\u5176\u5F03\u7F6E\u4E00\u5F20\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u672C\u56DE\u5408\u4E0B\u4E00\u5F20\u724C\u88AB\u4F7F\u7528\u65F6\uFF0C\u4F60\u4EE4\u4F7F\u7528\u8005\u989D\u5916\u6267\u884C\u53E6\u4E00\u9879\u3002",
  potdingpin: "\u5B9A\u54C1",
  potdingpin_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4E00\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE4\u672C\u56DE\u5408\u5931\u53BB\u724C\u6700\u591A\u7684\u4E00\u540D\u89D2\u8272\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u6478\u724C\u9636\u6BB5\u3002",
  pot_caozhen: "\u52BF\u66F9\u771F",
  pot_caozhen_prefix: "\u52BF",
  potsifeng: "\u4F3A\u950B",
  potsifeng_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u724C\u5806\u9876\u4E09\u5F20\u724C\u5206\u914D\u5E76\u6263\u7F6E\u5728\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6B66\u5C06\u724C\u4E0A\u3002\u5176\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u724C\u540E\uFF0C\u4F60\u79FB\u53BB\u5176\u6B66\u5C06\u724C\u4E0A\u7684\u7B2C\u4E00\u5F20\u201C\u4F3A\u950B\u201D\u724C\uFF0C\u82E5\u6B64\u724C\u4E0E\u79FB\u53BB\u7684\u201C\u4F3A\u950B\u201D\u724C\u989C\u8272\u4E0D\u540C\uFF0C\u5176\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF1B\u5176\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u83B7\u5F97\u5176\u6B66\u5C06\u724C\u4E0A\u7684\u201C\u4F3A\u950B\u201D\uFF1B2.\u79FB\u53BB\u5176\u5269\u4F59\u7684\u201C\u4F3A\u950B\u201D\u5E76\u5BF9\u8BE5\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  pot_lvyi: "\u52BF\u5415\u58F9",
  pot_lvyi_prefix: "\u52BF",
  pothuilv: "\u96B3\u5F8B",
  pothuilv_info: "\u6BCF\u8F6E\u6BCF\u79CD\u989C\u8272\u9650\u4E00\u6B21\uFF0C\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u79CD\u989C\u8272\uFF0C\u4EE4\u5176\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u8BE5\u989C\u8272\u7684\u724C\u5E76\u5C55\u793A\u3002\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u8BE5\u89D2\u8272\u4E8E\u6B64\u9636\u6BB5\u5185\u4F7F\u7528\u8FC7\u6B64\u724C\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u82E5\u6B64\u724C\u4E0D\u5728\u5F03\u724C\u5806\uFF0C\u5176\u5BF9\u4F60\u9020\u62101\u70B9\u865A\u62DF\u4F24\u5BB3\uFF0C\u7136\u540E\u4F60\u53EF\u5C06\u8BE5\u724C\u4EA4\u7ED9\u53E6\u4E00\u540D\u89D2\u8272\u3002",
  potsongyan: "\u8038\u8A00",
  potsongyan_info: "\u51C6\u5907\u9636\u6BB5\u6216\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u65E0\u4E2D\u751F\u6709\u3011\uFF0C\u6B64\u3010\u65E0\u4E2D\u751F\u6709\u3011\u7ED3\u7B97\u8FC7\u7A0B\u4E2D\uFF0C\u672C\u8F6E\u56E0\u5F03\u7F6E\u5931\u53BB\u8FC7\u724C\u7684\u89D2\u8272\u53EF\u4EE5\u5C06\u4E00\u5F20\u4E0E\u5176\u672C\u8F6E\u5F03\u7F6E\u7684\u724C\u989C\u8272\u76F8\u540C\u7684\u724C\u5F53\u505A\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\u3002",
  potshishi: "\u6043\u52BF",
  potshishi_info: "\u9501\u5B9A\u6280\uFF0C\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u4E0D\u80FD\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u724C\uFF0C\u76F4\u5230\u4F60\u4F7F\u7528\u7684\u724C\u88AB\u5176\u4ED6\u89D2\u8272\u54CD\u5E94\u3002",
  pot_caoshuang: "\u52BF\u66F9\u723D",
  pot_caoshuang_prefix: "\u52BF",
  potdianyi: "\u5178\u6613",
  potdianyi_info: "\u9501\u5B9A\u6280\uFF0C\u89E6\u53D1\u5BF9\u5E94\u65F6\u673A\u540E\uFF0C\u4F60\u968F\u673A\u83B7\u5F97X\u5F20\u201C\u5962\u6743\u201D\u724C\uFF08X\u4E3A\u6B64\u6280\u80FD\u672C\u8F6E\u7684\u53D1\u52A8\u6B21\u6570\uFF09\u3002\u82E5\u4F60\u672C\u8F6E\u4EE5\u6B64\u6CD5\u83B7\u5F97\u724C\u6570\u5927\u4E8E\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  potshequan: "\u5962\u6743",
  potshequan_info: "\u9501\u5B9A\u6280\uFF0C\u89E6\u53D1\u5BF9\u5E94\u65F6\u673A\u540E\uFF0C\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u540C\u65F6\u9009\u62E9\u4E00\u5F20\u624B\u724C\uFF0C\u5E76\u6807\u8BB0\u4E3A\u201C\u5962\u6743\u201D\u3002",
  potjianzhuan: "\u6E10\u4E13",
  potjianzhuan_info: `\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u201C\u5962\u6743\u201D\u624B\u724C\u70B9\u6570\u4E3AK\uFF0C\u5176\u4ED6\u89D2\u8272\u7684\u201C\u5962\u6743\u201D\u624B\u724C\u70B9\u6570\u4E3AA\u3002\u5F53\u4F60\u672C\u5C40\u6E38\u620F\u9996\u6B21\u9020\u6210\u4F24\u5BB3\u540E\u3001\u53D7\u5230\u4F24\u5BB3\u540E\u6216\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u4E3A${get.poptip("potshequan")}\u6216${get.poptip("potdianyi")}\u589E\u52A0\u4E00\u4E2A\u6BCF\u8F6E\u9650\u4E00\u6B21\u7684\u5BF9\u5E94\u89E6\u53D1\u65F6\u673A\u3002\u5F53\u589E\u52A0\u8FC7\u6240\u6709\u65F6\u673A\u540E\uFF0C\u4F60\u5931\u53BB${get.poptip("potshequan")}\u6216${get.poptip("potdianyi")}\uFF0C\u83B7\u5F97${get.poptip("potnizun")}\u5E76\u589E\u52A0X\u70B9\u4F53\u529B\u4E0A\u9650\u56DE\u590DX\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F60\u5931\u53BB\u5BF9\u5E94\u6280\u80FD\u7684\u65F6\u673A\u6570\uFF09\u3002`,
  potnizun: "\u6EBA\u5C0A",
  potnizun_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u8FC7\u724C\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u5C06\u672C\u56DE\u5408\u5F03\u724C\u5806\u4E2D\u7684\u201C\u5962\u6743\u201D\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5982\u624B\u724C\u822C\u4F7F\u7528\u8FD9\u4E9B\u724C\uFF0C\u7136\u540E\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3\u503C+X\uFF08X\u4E3A\u4F60\u672C\u8F6E\u4EE5\u6B64\u6CD5\u4F7F\u7528\u724C\u7684\u6570\u91CF\uFF09\u3002",
  pot_zhangren: "\u52BF\u5F20\u4EFB",
  pot_zhangren_prefix: "\u52BF",
  potfuan: "\u4F0F\u6697",
  potfuan_info: `\u2460\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F60\u57FA\u7840\u7684\u653B\u51FB\u8303\u56F4\u8C03\u6574\u81F30\uFF0C\u5E76\u5931\u53BB\u56E0${get.poptip("potyinxian")}\u589E\u52A0\u7684\u653B\u51FB\u8303\u56F4\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u6478\u56E0\u6B64\u51CF\u5C11\u7684\u653B\u51FB\u8303\u56F4\u5F20\u724C\uFF08\u81F3\u591A\u64785\u5F20\uFF09\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u4E2A\u624B\u724C\u4E2D\u7684\u82B1\u8272\u5E76\u8BB0\u5F55\uFF08\u6BCF\u8F6E\u6BCF\u4E2A\u82B1\u8272\u9650\u4E00\u6B21\uFF09\u3002\u2461\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u6709\u4F60\u8BB0\u5F55\u82B1\u8272\u7684\u724C\u8FDB\u5165\u4E86\u5F03\u724C\u5806\uFF0C\u4F60\u53EF\u4EE5\u79FB\u9664\u5BF9\u5E94\u82B1\u8272\uFF0C\u7136\u540E\u5BF9\u4E00\u540D\u89D2\u8272\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F53\u6B64\u724C\u9020\u6210\u4F24\u5BB3\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u518D\u53D1\u52A8\u4E00\u6B21\u3016\u4F0F\u6697\u2461\u3017\uFF0C\u4EE5\u6B64\u6CD5\u53D1\u52A8\u540E\u4E0D\u80FD\u518D\u6B21\u9009\u62E9\uFF1B2.\u4EE4\u5176\u6280\u80FD\u5931\u6548\u76F4\u81F3\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u3002`,
  potyinxian: "\u5F15\u5F26",
  potyinxian_info: "\u9501\u5B9A\u6280\uFF0C\u2460\u4F60\u5BF9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u4E0E\u5176\u8DDD\u79BB\u6700\u8FDC\u7684\u89D2\u8272\u4F7F\u7528\u7684\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1\u3002\u2461\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u4E00\u5F20\u724C\u540E\uFF0C\u4F60\u7684\u653B\u51FB\u8303\u56F4+1\u3002",
  pot_sunchen: "\u52BF\u5B59\u7D9D",
  pot_sunchen_prefix: "\u52BF",
  potnigu: "\u9006\u56FA",
  potnigu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u82B1\u8272\u4E0D\u540C\u7684\u724C\uFF0C\u4EE4\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u540C\u65F6\u9009\u62E9\u662F\u5426\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u9020\u6210\u7684\u4E0BX\u6B21\u4F24\u5BB3+1\uFF08X\u4E3A\u9009\u62E9\u4E0D\u4EA4\u7ED9\u4F60\u724C\u7684\u89D2\u8272\u6570\uFF09\u3002",
  potlulian: "\u622E\u8FDE",
  potlulian_info: `\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u624B\u724C\u7ED3\u7B97\u540E\uFF0C\u82E5\u4F60\u6CA1\u6709\u6B64\u7C7B\u522B\u7684\u624B\u724C\uFF0C\u4E14\u6709\u76EE\u6807\u89D2\u8272\uFF1A\u4F53\u529B\u503C\u5C0F\u4E8E\u7B49\u4E8E\u4F60\uFF0C\u6A2A\u7F6E\u6B64\u724C\u6240\u6709\u76EE\u6807\uFF1B\u88C5\u5907\u533A\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E\u4F60\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002${get.poptip("rule_chengshi")}\uFF1A\u4F60\u5BF9\u4E00\u540D\u4F53\u529B\u503C\u4E0D\u4E3A\u6700\u5C0F\u7684\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002`,
  sp_zhonghui: "\u52BF\u949F\u4F1A",
  sp_zhonghui_prefix: "\u52BF",
  mbsizi: "\u8086\u6063",
  mbsizi_info: `\u84C4\u529B\u6280\uFF084/4\uFF09\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u6D88\u8017\u4EFB\u610F\u84C4\u529B\u503C\uFF0C\u4EE4\u4ECE\u6B64\u56DE\u5408\u5F00\u59CB\u7684\u7B49\u91CF\u4E2A\u56DE\u5408\uFF0C\u6267\u884C\u4EE5\u4E0B\u6548\u679C\uFF0C\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A1.\u6240\u6709\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1\uFF1B2.\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u4E14\u672C\u56DE\u5408\u5185\u4F7F\u7528\u8FC7\u3010\u6740\u3011\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u82E5\u4F60\u6D88\u8017\u7684\u84C4\u529B\u503C\u5927\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u6267\u884C\u4E00\u4E2A\u989D\u5916\u6548\u679C\uFF1A\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u672A\u6709\u89D2\u8272\u4F7F\u7528\u8FC7\u3010\u6740\u3011\uFF0C\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002`,
  mbxiezhi: "\u631F\u5FD7",
  mbxiezhi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u7684\u4F53\u529B\u503C\u53D8\u5316\u540E\uFF0C\u4F60\u83B7\u5F97X\u70B9\u84C4\u529B\u503C\uFF08X\u4E3A\u672C\u6B21\u53D8\u5316\u7684\u503C\uFF09\u3002\u82E5\u4F60\u6709\u56E0\u6B64\u672A\u83B7\u5F97\u7684\u84C4\u529B\u503C\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650\u4E0E\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u6C38\u4E45+1\u3002",
  mbyunan: "\u8FC2\u96BE",
  mbyunan_info: `\u89C9\u9192\u6280\uFF0C\u4F60\u7684\u767B\u573A\u52BF\u529B\u4E3A\u9B4F\u3002\u5F53\u4F60\u4EE4\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u82E5\u672C\u8F6E\u5DF2\u6709\u89D2\u8272\u6B7B\u4EA1\uFF0C\u4F60\u5C06\u52BF\u529B\u53D8\u66F4\u4E3A\u7FA4\uFF0C\u7136\u540E\u83B7\u5F97${get.poptip("mbkechang")}\uFF0C\u82E5\u5DF2\u6709\u5219\u6539\u4E3A\u5347\u7EA7${get.poptip({
    id: "yunan_kechang",
    name: "\u3016\u514B\u660C\u3017",
    type: "character",
    info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u7FA4\u52BF\u529B\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\uFF1B\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002"
  })}\u3002`,
  mbkechang: "\u514B\u660C",
  mbkechang_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u7FA4\u52BF\u529B\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u3002",
  mbkechang_rewrite: "\u514B\u660C\xB7\u4E8C\u7EA7",
  get mbkechang_rewrite_info() {
    return lib.poptip.getInfo("yunan_kechang");
  },
  pot_taishici: "\u52BF\u592A\u53F2\u6148",
  pot_taishici_prefix: "\u52BF",
  pothanzhan: "\u9163\u6218",
  pothanzhan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4E0E\u5176\u5C06\u624B\u724C\u6570\u6478\u81F3X\u5F20\uFF08X\u4E3A\u5404\u81EA\u4F53\u529B\u4E0A\u9650\u4E14\u81F3\u591A\u6478\u4E09\u5F20\uFF09\uFF0C\u7136\u540E\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\u3002",
  potzhanlie: "\u6218\u70C8",
  potzhanlie_info: "\u2460\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u8BB0\u5F55X\uFF08X\u4E3A\u4F60\u7684\u653B\u51FB\u8303\u56F4\uFF09\uFF0C\u672C\u56DE\u5408\u4E2D\u7684\u524DX\u5F20\u3010\u6740\u3011\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u83B7\u5F97\u7B49\u91CF\u201C\u70C8\u201D\u6807\u8BB0\uFF08\u4F60\u81F3\u591A\u62E5\u67096\u4E2A\u201C\u70C8\u201D\u6807\u8BB0\uFF09\u3002\u2461\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u79FB\u9664\u5168\u90E8\u201C\u70C8\u201D\u6807\u8BB0\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u5E76\u9009\u62E9\u4EE5\u4E0B\u9009\u9879\u4E2D\u7684\u81F3\u591AY\u9879\uFF08Y\u4E3A\u4F60\u672C\u6B21\u79FB\u9664\u7684\u6807\u8BB0\u6570/2\uFF0C\u5411\u4E0B\u53D6\u6574\uFF09\uFF1A1.\u4EE4\u6B64\u3010\u6740\u3011\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\uFF1B2.\u4EE4\u6B64\u3010\u6740\u3011\u57FA\u7840\u4F24\u5BB3\u503C+1\uFF1B3.\u4EE4\u6B64\u3010\u6740\u3011\u9700\u989D\u5916\u5F03\u7F6E\u4E00\u5F20\u724C\u65B9\u53EF\u54CD\u5E94\uFF1B4.\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002",
  potzhenfeng: "\u632F\u950B",
  potzhenfeng_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u56DE\u590D2\u70B9\u4F53\u529B\uFF1B\u2461\u4FEE\u6539\u3016\u9163\u6218\u3017\u548C\u3016\u6218\u70C8\u3017\u63CF\u8FF0\u4E2D\u7684\u201CX\u201D\u4E3A\u5F53\u524D\u4F53\u529B\u503C\u3001\u5DF2\u635F\u5931\u4F53\u529B\u503C\u3001\u5B58\u6D3B\u89D2\u8272\u6570\u4E2D\u7684\u4E00\u9879\uFF08\u62E5\u6709\u5BF9\u5E94\u6280\u80FD\u65B9\u53EF\u9009\u62E9\uFF09\u3002",
  pot_dongzhao: "\u52BF\u8463\u662D",
  pot_dongzhao_prefix: "\u52BF",
  spmiaolve: "\u5999\u7565",
  spmiaolve_info: `\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E24\u5F20${get.poptip("dz_mantianguohai")}\uFF1B\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1\uFF1A\u6478\u4E24\u5F20\u724C\uFF1B2\uFF1A\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20${get.poptip("rule_zhinang")}\u3002`,
  spyingjia: "\u8FCE\u9A7E",
  spyingjia_info: "\u9650\u5B9A\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u4E86\u5927\u4E8E\u7B49\u4E8E\u4E24\u5F20\u540C\u540D\u9526\u56CA\u724C\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u4EE4\u4E00\u540D\u89D2\u8272\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\uFF0C\u6B64\u989D\u5916\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u5176\u6478\u4E24\u5F20\u724C\u3002",
  pot_lougui: "\u52BF\u5A04\u572D",
  pot_lougui_prefix: "\u52BF",
  potguansha: "\u704C\u6C99",
  potguansha_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u724C\u66FF\u6362\u4E3A\u7B49\u91CF\u57FA\u672C\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u4F60\u83B7\u5F97\u7684\u57FA\u672C\u724C\u540D\u6570\uFF09\u3002",
  potjiyu: "\u6025\u5FA1",
  potjiyu_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E0E\u6B64\u724C\u7C7B\u522B\u4E0D\u540C\u7684\u724C\u5404\u4E00\u5F20\u3002\u2461\u6BCF\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u5F53\u4F60\u5931\u53BB\u672C\u9636\u6BB5\u56E0\u3016\u6025\u5FA1\u2460\u3017\u83B7\u5F97\u7684\u6240\u6709\u724C\u540E\uFF0C\u4F60\u91CD\u7F6E\u3016\u6025\u5FA1\u2460\u3017\u3002",
  pot_yuji: "\u52BF\u4E8E\u5409",
  pot_yuji_prefix: "\u52BF",
  potdaozhuan: "\u9053\u8F6C",
  potdaozhuan_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F60\u6216\u8005\u5F53\u524D\u56DE\u5408\u89D2\u8272\u7684\u4E00\u5F20\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\uFF08\u6BCF\u8F6E\u6BCF\u79CD\u724C\u540D\u9650\u4E00\u6B21\uFF09\u3002\u82E5\u5F53\u524D\u56DE\u5408\u89D2\u8272\u56E0\u6B64\u5931\u53BB\u4E86\u724C\uFF0C\u5219\u672C\u8F6E\u6B64\u6280\u80FD\u5931\u6548\u3002",
  potfuji: "\u7B26\u6D4E",
  potfuji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u81F3\u591AX\u5F20\u724C\u5E76\u4EA4\u7ED9\u7B49\u91CF\u5176\u4ED6\u89D2\u8272\uFF0C\u79F0\u4E3A\u201C\u7B26\u6D4E\u201D\uFF08X\u4E3A\u573A\u4E0A\u5176\u4ED6\u89D2\u8272\u6570\uFF09\u3002\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u201C\u7B26\u6D4E\u201D\u724C\u65F6\u83B7\u5F97\u4E00\u5F20\u4E0E\u201C\u7B26\u6D4E\u201D\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\uFF1B\u7136\u540E\u82E5\u6B64\u724C\u4E3A\uFF1A\u3010\u6740\u3011\uFF0C\u6B64\u724C\u9020\u6210\u7684\u4F24\u5BB3+1\uFF1B\u3010\u95EA\u3011\uFF0C\u7ED3\u7B97\u5B8C\u6BD5\u540E\u5176\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u4F4E\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u4E14\u4F60\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u3010\u6740\u3011\u548C\u3010\u95EA\u3011\u89C6\u4E3A\u62E5\u6709\u5BF9\u5E94\u6548\u679C\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u3002",
  pot_chendao: "\u52BF\u9648\u5230",
  pot_chendao_prefix: "\u52BF",
  potwanglie: "\u5F80\u70C8",
  potwanglie_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u5F20\u624B\u724C\uFF0C\u4F60\u6B64\u9636\u6BB5\u4F7F\u7528\u6B64\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u53EF\u88AB\u54CD\u5E94\uFF0C\u4E14\u4F60\u4F7F\u7528\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u4E8E\u6B64\u9636\u6BB5\u4E0D\u80FD\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u3002",
  pothongyi: "\u5F18\u6BC5",
  pothongyi_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F973\u679A\u201C\u6BC5\u201D\u6807\u8BB0\uFF1B\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4E00\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F971\u679A\u201C\u6BC5\u201D\u6807\u8BB0\uFF1B\u4F60\u81F3\u591A\u62E5\u67095\u4E2A\u201C\u6BC5\u201D\u6807\u8BB0\u3002\u2461\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF0C\u5E76\u4E8E\u7ED3\u675F\u9636\u6BB5\u6267\u884C\u53E6\u4E00\u9879\uFF1A1.\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5F53\u524D\u62E5\u6709\u7684\u201C\u6BC5\u201D\u6807\u8BB0\u6570\uFF09\uFF1B2.\u79FB\u53BB\u6240\u6709\u201C\u6BC5\u201D\u6807\u8BB0\u3002",
  pothongyi_append: `<span style="font-family: yuanli"><li>\u8BE5\u6280\u80FD\u4E3A\u6D77\u5916\u7248</span>`,
  pangxi: "\u52BF\u5E9E\u7FB2",
  pangxi_prefix: "\u52BF",
  mbxuye: "\u84C4\u4E1A",
  mbxuye_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u5168\u573A\u624B\u724C\u6570\u6700\u5C11\u7684\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u5176\u624B\u724C\u6570\u56E0\u6B64\u6210\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u4F60\u5C06\u5176\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002",
  mbkuangxiang: "\u5321\u8944",
  mbkuangxiang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5927\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u624B\u724C\uFF0C\u4E14\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u6216\u5176\u5931\u53BB\u6240\u6709\u56E0\u6B64\u83B7\u5F97\u7684\u624B\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u6267\u884C\u4E00\u6B21\u3016\u84C4\u4E1A\u3017\u7684\u6548\u679C\uFF08\u4E0D\u53D7\u53D1\u52A8\u6B21\u6570\u5F71\u54CD\uFF09\u3002",
  sunsh\u00E1o: "\u52BF\u5B59\u97F6",
  sunsh\u00E1o_prefix: "\u52BF",
  mbganjue: "\u6562\u51B3",
  mbganjue_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u533A\u7684\u724C\u5F53\u505A\u4E0D\u8BA1\u5165\u6B21\u6570\u4E14\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u7684\u666E\u901A\u3010\u6740\u3011\u4F7F\u7528\uFF0C\u82E5\u76EE\u6807\u89D2\u8272\u6CA1\u6709\u4E0E\u6B64\u3010\u6740\u3011\u82B1\u8272\u76F8\u540C\u7684\u624B\u724C\uFF0C\u5176\u4E0D\u53EF\u54CD\u5E94\u6B64\u3010\u6740\u3011\u3002",
  mbzhuji: "\u7B51\u58BC",
  mbzhuji_info: "\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u79CD\u82B1\u8272\u7684\u6240\u6709\u624B\u724C\uFF08\u81F3\u5C11\u4E00\u5F20\uFF09\uFF0C\u83B7\u5F97\u5E76\u4F7F\u7528\u724C\u5806\u4E2D\u4E00\u5F20\u8BE5\u82B1\u8272\u7684\u88C5\u5907\u724C\u3002\u82E5\u4F60\u5F03\u7F6E\u7684\u724C\u6570\u5927\u4E8E\u7B49\u4E8E\u4F60\u5F03\u724C\u65F6\u88C5\u5907\u533A\u7684\u724C\u6570\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u6478\u4E24\u5F20\u724C\uFF1B2.\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B3.\u83B7\u5F971\u70B9\u62A4\u7532\u3002",
  mb_xiahoushang: "\u52BF\u590F\u4FAF\u5C1A",
  mb_xiahoushang_prefix: "\u52BF",
  mbtanfeng: "\u63A2\u950B",
  mbtanfeng_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u5176\u624B\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E\u4F60\uFF0C\u4F60\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\uFF1B2.\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF0C\u7136\u540E\u82E5\u5176\u4F53\u529B\u503C\u5C0F\u4E8E\u7B49\u4E8E\u4F60\uFF0C\u4F60\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u3002",
  mb_yanghong: "\u52BF\u6768\u5F18",
  mb_yanghong_prefix: "\u52BF",
  mbjianji: "\u95F4\u8BA1",
  mbjianji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u79D8\u5BC6\u9009\u62E9\u4E00\u5F20\u624B\u724C\uFF0C\u5E76\u4EE4\u4E24\u540D\u89D2\u8272\u8FDB\u884C\u62FC\u70B9\uFF0C\u8D62\u7684\u89D2\u8272\u89C6\u4E3A\u5BF9\u6CA1\u8D62\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF0C\u4E14\u6B64\u6B21\u62FC\u70B9\u4E2D\u8FD9\u4E9B\u89D2\u8272\u53EF\u79D8\u5BC6\u9009\u62E9\u6539\u4E3A\u7528\u6B64\u724C\u8FDB\u884C\u62FC\u70B9\u3002\u7136\u540E\u82E5\u6B64\u724C\u4E3A\u3010\u6740\u3011\uFF0C\u4F60\u5BF9\u9009\u62E9\u7528\u6B64\u724C\u62FC\u70B9\u7684\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  mbjianji_card: "\u95F4\u8BA1",
  mbjianji_card_info: "\u79D8\u5BC6\u9009\u62E9\u7684\u724C\uFF0C\u53EF\u7528\u4E8E\u62FC\u70B9",
  mbyuanmo: "\u8FDC\u8C1F",
  mbyuanmo_info: "\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u51C6\u5907\u9636\u6BB5\u6216\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4EE4\u56E0\u6B64\u5931\u53BB\u724C\u7684\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u653B\u51FB\u8303\u56F4\u5185\u56E0\u6B64\u51CF\u5C11\u7684\u89D2\u8272\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09",
  mb_luyusheng: "\u52BF\u9646\u90C1\u751F",
  mb_luyusheng_prefix: "\u52BF",
  mbrunwei: "\u6DA6\u5FAE",
  mbrunwei_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u724C\u5806\u9876\u81F3\u591A\u4E94\u5F20\u724C\uFF0C\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u5176\u4E2D\u4E00\u79CD\u989C\u8272\u7684\u6240\u6709\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF1A1.\u6BCF\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u4E0D\u56E0\u81EA\u5DF1\u4F7F\u7528\u88C5\u5907\u724C\u800C\u518D\u5931\u53BBX\u5F20\u724C\u540E\uFF08X\u4E3A\u5176\u56E0\u6B64\u83B7\u5F97\u7684\u724C\u6570\uFF09\uFF0C\u8BE5\u6280\u80FD\u672C\u9636\u6BB5\u6539\u4E3A\u201C\u9650\u4E24\u6B21\u201D\uFF0C\u4F46\u4E0D\u80FD\u4EE5\u672C\u56DE\u5408\u83B7\u5F97\u8FC7\u724C\u7684\u89D2\u8272\u4E3A\u76EE\u6807\uFF1B2.\u672C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u5F03\u7F6E\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u624B\u724C\u3002",
  mbshuanghuai: "\u971C\u6000",
  mbshuanghuai_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4E0E\u4F60\u8DDD\u79BB1\u4EE5\u5185\u7684\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u9632\u6B62\u6B64\u4F24\u5BB3\uFF1B2.\u4EE4\u5176\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6843\u3011\u3002\u82E5\u8BE5\u89D2\u8272\u4E0E\u4F60\u4E0A\u4E00\u6B21\u53D1\u52A8\u65F6\uFF1A\u76F8\u540C\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF1B\u4E0D\u540C\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  mb_tianfeng: "\u52BF\u7530\u4E30",
  mb_tianfeng_prefix: "\u52BF",
  mbganggeng: "\u521A\u9CA0",
  mbganggeng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u81F3\u5C11\u4E24\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u624B\u724C\u6570\uFF1A\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u4E0D\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u4F60\u5F03\u7F6E\u5176\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\u3002",
  mbsijian: "\u6B7B\u8C0F",
  mbsijian_info: `\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u5F53\u4F60\u5931\u53BB\u6700\u540E\u7684\u624B\u724C\u540E\uFF0C\u6216\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5176\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65F6\u987B\u5F03\u7F6E\u4E00\u5F20\u724C\u30022.\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u6478\u4E24\u5F20\u724C\u3002\u82E5\u6B64\u65F6\u6CA1\u6709\u89D2\u8272\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\uFF0C\u4F60\u53EF\u4EE5${get.poptip("rule_beishui")}\uFF1A\u5931\u53BBX\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F60\u6B64\u524D\u53D1\u52A8\u8FC7\u80CC\u6C34\u7684\u6B21\u6570\uFF09\u3002`,
  mb_huangzu: "\u52BF\u9EC4\u7956",
  mb_huangzu_prefix: "\u52BF",
  mbchizhang: "\u9E31\u5F20",
  mbchizhang_info: "\u4F60\u4F7F\u7528\u4F24\u5BB3\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002\u5F53\u4F60\u4F7F\u7528\u624B\u724C\u4E2D\u9664\u3010\u95EA\u7535\u3011\u5916\u7684\u4F24\u5BB3\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u6570\u91CF\u7684\u624B\u724C\uFF0C\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u4E0E\u4F60\u6B64\u6CD5\u5F03\u7F6E\u724C\u989C\u8272\u76F8\u540C\u7684\u724C\u54CD\u5E94\u6B64\u724C\u3002",
  mbduanyang: "\u65AD\u9785",
  mbduanyang_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u7684\u624B\u724C\u4E0D\u56E0\u4F7F\u7528\u800C\u8FDB\u5165\u5F03\u724C\u5806\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u4E2D\u968F\u673A\u4E00\u5F20\u3010\u6740\u3011\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u5E76\u4E8E\u672C\u9636\u6BB5\u7ED3\u675F\u65F6\u4F7F\u7528\u4E4B\uFF1B\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u7684\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u53D7\u4F24\u89D2\u8272\u533A\u57DF\u5185\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u6478\u56DB\u5F20\u724C\u3002",
  guoyuan: "\u52BF\u56FD\u6E0A",
  guoyuan_prefix: "\u52BF",
  mbqingdao: "\u6E05\u8E48",
  mbqingdao_info: "\u5F53\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u7684\u4F24\u5BB3\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u82E5\u4F60\uFF1A\u56E0\u6B64\u724C\u53D7\u5230\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u4EE5\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u95EA\u3011\uFF0C\u6216\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\uFF1B\u672A\u56E0\u6B64\u724C\u53D7\u5230\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u4EE5\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u4F7F\u7528\u4E00\u5F20\u624B\u724C\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002",
  mbxiugeng: "\u4FEE\u8015",
  mbxiugeng_info: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u8BB0\u5F55\u81F3\u591A\u4E24\u540D\u89D2\u8272\u7684\u624B\u724C\u6570\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u8FD9\u4E9B\u89D2\u8272\u7684\u4E0B\u4E00\u4E2A\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u82E5\u5176\u624B\u724C\u6570\uFF1A\u5C0F\u4E8E\u7B49\u4E8E\u8BB0\u5F55\u503C\uFF0C\u5176\u6478\u4E24\u5F20\u724C\uFF1B\u5927\u4E8E\u7B49\u4E8E\u8BB0\u5F55\u503C\uFF0C\u5176\u624B\u724C\u4E0A\u9650+1\u3002",
  mbchenshe: "\u9648\u8D66",
  mbchenshe_info: "\u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4F9D\u6B21\u5F03\u7F6E\u4F60\u3001\u8BE5\u89D2\u8272\u3001\u4F24\u5BB3\u6765\u6E90\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u82E5\u8FD9\u4E9B\u89D2\u8272\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u4E86\u5171\u8BA1\u4E09\u5F20\u724C\uFF0C\u4E14\u8FD9\u4E9B\u724C\u7684\u82B1\u8272\u7686\u76F8\u540C\uFF0C\u5219\u5176\u56DE\u590D\u4F53\u529B\u81F3\u4E0A\u9650\uFF0C\u7136\u540E\u4F60\u5931\u53BB\u6B64\u6280\u80FD\u3002",
  mb_zhangyan: "\u52BF\u5F20\u71D5",
  mb_zhangyan_prefix: "\u52BF",
  mbfeijing: "\u98DE\u5F84",
  mbfeijing_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u4F24\u5BB3\u7C7B\u9526\u56CA\u724C\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u53EF\u4EE5\u4EE4\u4F60\u4E0E\u5176\u4E2D\u95F4\u9006\u65F6\u9488\u6216\u987A\u65F6\u9488\u65B9\u5411\u4E0A\u7684\u6240\u6709\u89D2\u8272\u540C\u65F6\u5C55\u793A\u5E76\u4F9D\u6B21\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u79CD\u989C\u8272\uFF0C\u4EE4\u5F03\u7F6E\u6B64\u989C\u8272\u724C\u7684\u89D2\u8272\u6210\u4E3A\u6B64\u3010\u6740\u3011\u7684\u989D\u5916\u76EE\u6807\u3002",
  mbxiaoge: "\u9A81\u6208",
  mbxiaoge_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\uFF1A\u5BF9\u56E0\u3016\u98DE\u5F84\u3017\u6210\u4E3A\u6B64\u3010\u6740\u3011\u76EE\u6807\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u4E4B\uFF0C\u7136\u540E\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u83B7\u5F97\u5176\u56E0\u3016\u98DE\u5F84\u3017\u5F03\u7F6E\u7684\u724C\uFF1B\u4EC5\u6307\u5B9A\u4E86\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\uFF0C\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u540E\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\u3002",
  pot_weiyan: "\u52BF\u9B4F\u5EF6",
  pot_weiyan_prefix: "\u52BF",
  potzhongao: "\u5FE0\u50B2",
  potzhongao_info: `\u4F7F\u547D\u6280\uFF0C\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97${get.poptip("potkuanggu")}\u3002\u2461\u6210\u529F\uFF1A\u4F60\u6740\u6B7B\u4E00\u540D\u89D2\u8272\u540E\uFF0C\u5347\u7EA7${get.poptip("potkuanggu")}\u4E3A${get.poptip("potkuanggu_pot_weiyan_achieve")}\uFF0C\u7136\u540E\u82E5\u4F60\u672C\u9636\u6BB5\u4F7F\u7528\u7684\u724C\u6570\uFF1A\u5C0F\u4E8E\u56E0${get.poptip("potzhuangshi")}\u5F03\u7F6E\u7684\u724C\u6570\uFF0C\u6478\u4E00\u5F20\u724C\uFF1B\u5C0F\u4E8E\u56E0${get.poptip("potzhuangshi")}\u5931\u53BB\u7684\u4F53\u529B\u503C\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\uFF08\u4F53\u529B\u503C\u5DF2\u6EE1\u5219\u6539\u4E3A\u6478\u4E00\u5F20\u724C\uFF09\u3002\u2462\u5931\u8D25\uFF1A\u4F60\u8FDB\u5165\u6FD2\u6B7B\uFF0C\u6216\u4F60\u672A\u4E8E\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u6267\u884C${get.poptip("potzhuangshi")}\uFF0C\u5931\u53BB${get.poptip("potzhuangshi")}\u5E76\u83B7\u5F97${get.poptip("kunfen")}\u3002`,
  potzhuangshi: "\u58EE\u8A93",
  potzhuangshi_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6267\u884C\u4EFB\u610F\u9879\uFF1A1.\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u4EE4\u4F60\u6B64\u9636\u6BB5\u4F7F\u7528\u7684\u524D\u7B49\u91CF\u5F20\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u53EF\u88AB\u54CD\u5E94\uFF1B2.\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B\uFF0C\u4EE4\u4F60\u6B64\u9636\u6BB5\u4F7F\u7528\u7684\u524D\u7B49\u91CF\u5F20\u724C\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u3002",
  potzhuangshi_tag: "\u5DF2\u9009\u62E9\u5F03\u7F6E",
  potyinzhan: "\u996E\u6218",
  potyinzhan_info: `\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\uFF1A1.\u4F60\u7684\u4F53\u529B\u503C\u5C0F\u4E8E\u7B49\u4E8E\u5176\uFF0C\u6B64\u4F24\u5BB3+1\uFF1B2.\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E\u5176\uFF0C\u4F60\u4E8E\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF1B${get.poptip("rule_chengshi")}\uFF1A\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u83B7\u5F97\u5176\u5F03\u7F6E\u7684\u724C\u3002`,
  potkuanggu: "\u72C2\u9AA8",
  potkuanggu_info: "\u4F60\u5BF9\u8DDD\u79BB1\u4EE5\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B2.\u6478\u4E00\u5F20\u724C\u3002",
  potkuanggu_pot_weiyan_achieve: "\u72C2\u9AA8\xB7\u4E8C\u7EA7",
  potkuanggu_pot_weiyan_achieve_info: `\u4F60\u5BF9\u8DDD\u79BB1\u4EE5\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B2.\u6478\u4E00\u5F20\u724C\uFF1B3.${get.poptip("rule_beishui")}\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4\u4F60\u6B64\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570+1\u3002`,
  pot_lusu: "\u52BF\u9C81\u8083",
  pot_lusu_prefix: "\u52BF",
  pothaoshi: "\u597D\u65BD",
  pothaoshi_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1A\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF0C\u5176\u53EF\u4EE5\u5982\u624B\u724C\u822C\u4F7F\u7528\u6216\u6253\u51FA\u4F60\u7684\u624B\u724C\uFF0C\u4E14\u5176\u524D\u4E24\u6B21\u56E0\u6B64\u4EE4\u4F60\u5931\u53BB\u6700\u540E\u7684\u624B\u724C\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u4E09\u5F20\u3002",
  potdimeng: "\u7F14\u76DF",
  potdimeng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E24\u540D\u624B\u724C\u6570\u4E4B\u5DEE\u5C0F\u4E8E\u7B49\u4E8E3\u7684\u89D2\u8272\uFF0C\u4EE4\u4ED6\u4EEC\u4EA4\u6362\u624B\u724C\u3002\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6EX\u5F20\u724C\uFF08\u4E0D\u8DB3\u5219\u5168\u5F03\uFF09\uFF1B2.\u4EA4\u6362\u540E\u624B\u724C\u8F83\u5C11\u7684\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002",
  mb_sunjun: "\u52BF\u5B59\u5CFB",
  mb_sunjun_prefix: "\u52BF",
  mbxiongtu: "\u51F6\u56FE",
  mbxiongtu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\u5E76\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u6B64\u724C\uFF1A2.\u5F03\u7F6EX\u5F20\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF08X\u4E3A\u672C\u56DE\u5408\u672A\u8FDB\u5165\u8FC7\u5F03\u724C\u5806\u7684\u82B1\u8272\u6570\uFF09\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u672C\u56DE\u5408\u4F60\u4E0D\u56E0\u6B64\u6280\u80FD\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u6B64\u6280\u80FD\u672C\u9636\u6BB5\u6539\u4E3A\u9650\u4E24\u6B21\u3002",
  mbxianshuai: "\u5148\u7387",
  mbxianshuai_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u624B\u724C\u4E2D\u6BCF\u4E2A\u82B1\u8272\u7684\u9996\u5F20\u724C\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u4E14\u65E0\u6B21\u6570\u9650\u5236\u3002",
  mb_chenzhi: "\u52BF\u9648\u7957",
  mb_chenzhi_prefix: "\u52BF",
  mbquanchong: "\u6743\u5BA0",
  mbquanchong_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u5F03\u7F6E\u6240\u6709\u724C\uFF0C\u6267\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\uFF0C\u82E5\u4F60\u4F53\u529B\u503C\u4E0D\u4E3A\u5168\u573A\u552F\u4E00\u6700\u5927\uFF0C\u5219\u4EE5\u6B64\u6CD5\u6267\u884C\u7684\u56DE\u5408\u5F00\u59CB\u65F6\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  mbrenxing: "\u4EFB\u884C",
  mbrenxing_info: "\u6BCF\u8F6E\u9650\u4E24\u6B21\uFF0C\u6BCF\u56DE\u5408\u9996\u6B21\u6709\u724C\u4E0D\u4E8E\u5F03\u724C\u9636\u6BB5\u88AB\u5F03\u7F6E\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A1.\u4E0E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF1B2.\u5F03\u7F6E\u4E00\u540D\u672C\u56DE\u5408\u672A\u4F7F\u7528\u6216\u6253\u51FA\u8FC7\u3010\u6740\u3011\u7684\u89D2\u8272\u4E00\u5F20\u724C\u3002",
  pot_xinxianying: "\u52BF\u8F9B\u5BAA\u82F1",
  pot_xinxianying_prefix: "\u52BF",
  potjiejie: "\u8BEB\u8282",
  potjiejie_info: `\u6BCF\u540D\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5F53\u524D\u56DE\u5408\u89D2\u8272\u53EF\u4EE5\u4EE4\u4F60\u89C2\u770B\u5176\u624B\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u79CD\u82B1\u8272\uFF0C\u82E5\u5176\u624B\u724C\uFF1A1.\u5305\u542B\u6B64\u82B1\u8272\uFF0C\u5176\u672C\u56DE\u5408\u4F7F\u7528\u6B64\u82B1\u8272\u7684\u724C\u65E0\u6B21\u6570\u9650\u5236\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u4F59\u82B1\u8272\u7684\u624B\u724C\uFF1B2.\u4E0D\u5305\u542B\u6B64\u82B1\u8272\uFF0C\u5176\u83B7\u5F97\u6B64\u82B1\u8272\u7684\u4E00\u5F20\u724C\u3002\u6BCF\u8F6E\u9650\u4E24\u6B21\uFF0C\u82E5\u5176\u672C\u8F6E\u4EE5\u6B64\u6CD5\u5411\u4F60\u5C55\u793A\u724C\u6240\u5305\u542B\u7684\u82B1\u8272\u4E3A\u552F\u4E00\u6700\u591A\uFF0C\u4F60\u5BF9\u5176\u53D1\u52A8\u4E00\u6B21${get.poptip("potqingshi")}\u3002`,
  potqingshi: "\u6E05\u8BC6",
  potqingshi_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u7136\u540E\u82E5\u4F60\u4E0E\u5176\u9635\u8425\uFF1A\u76F8\u540C\uFF1A\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF1B\u4E0D\u540C\uFF1A\u4F60\u5F03\u7F6E\u4F60\u4E0E\u5176\u5404\u4E00\u5F20\u724C\u3002",
  pot_huanjie: "\u52BF\u6853\u9636",
  pot_huanjie_prefix: "\u52BF",
  potgongmou: "\u5171\u8C0B",
  potgongmou_info: `\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u624B\u724C\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u83B7\u5F97\u6280\u80FD${get.poptip("qice")}\u4E14\u5176\u83B7\u5F97\u6280\u80FD${get.poptip("kanpo")}\u81F3\u672C\u56DE\u5408\u7ED3\u675F\u3002`,
  potzhengshuo: "\u6B63\u6714",
  potzhengshuo_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u89D2\u8272\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u6D17\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u6240\u6709\u89D2\u8272\u5404\u6478\u56DB\u5F20\u724C\u3002",
  pot_dengai: "\u52BF\u9093\u827E",
  pot_dengai_prefix: "\u52BF",
  pottuntian: "\u5C6F\u7530",
  pottuntian_info: "\u84C4\u529B\u6280\uFF080/0\uFF09\uFF0C\u5F53\u4F60\u4E0D\u56E0\u81EA\u5DF1\u4F7F\u7528\u88C5\u5907\u724C\u800C\u5931\u53BB\u975E\u4F24\u5BB3\u724C\u540E\uFF0C\u4F60\u83B7\u5F971\u70B9\u84C4\u529B\u503C\uFF1B\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6D88\u8017\u4EFB\u610F\u70B9\u84C4\u529B\u503C\uFF0C\u4EE4\u81F3\u591A\u7B49\u91CF\u540D\u89D2\u8272\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u5404\u83B7\u5F97\u4E00\u5F20\u7EA2\u6843\u724C\uFF1B\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u84C4\u529B\u503C\u5DF2\u6EE1\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u4E14\u84C4\u529B\u503C\u4E0A\u9650+1\u3002",
  potjixi: "\u6025\u88AD",
  potjixi_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u573A\u4E0A\u5B58\u5728\u672C\u56DE\u5408\u4F60\u4F7F\u7528\u8FC7\u724C\u6307\u5B9A\u4E3A\u76EE\u6807\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u53EF\u5F03\u7F6E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u6307\u5B9A\u5176\u4E2D\u4EFB\u610F\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u7684\u65E0\u89C6\u8DDD\u79BB\u7684\u3010\u987A\u624B\u7275\u7F8A\u3011\u3002",
  potzaoxian: "\u51FF\u9669",
  potzaoxian_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E00\u6B21\u6027\u6D88\u8017\u7684\u84C4\u529B\u503C\u6570\u91CF\uFF1A\u4E0D\u5C0F\u4E8E2\uFF0C\u4F60\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u65E0\u4E2D\u751F\u6709\u3011\uFF1B\u4E0D\u5C0F\u4E8E5\uFF0C\u4F60\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u65E0\u61C8\u53EF\u51FB\u3011\uFF1B\u4E0D\u5C0F\u4E8E7\uFF0C\u4F60\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u4E94\u8C37\u4E30\u767B\u3011\u3002",
  old_pottuntian: "\u5C6F\u7530",
  old_pottuntian_info: "\u84C4\u529B\u6280\uFF081/3\uFF09\uFF0C\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u51CF\u5C111\u70B9\u84C4\u529B\u503C\uFF0C\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u7530\u201D\u3002\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u7684\u84C4\u529B\u503C\u6570\u91CF\uFF09\u3002\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\u6216\u201C\u7530\u201D\u540E\uFF0C\u83B7\u5F971\u70B9\u84C4\u529B\u503C\u3002",
  old_potjixi: "\u6025\u88AD",
  old_potjixi_info: `\u82E5\u4F60\u62E5\u6709\u6280\u80FD${get.poptip("old_pottuntian")}\uFF0C\u4F60\u53EF\u79FB\u96641\u679A\u201C\u5CE5\u5D58\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u5C06\u4E00\u5F20\u201C\u7530\u201D\u4EE5\u4E0D\u8BA1\u5165\u6B21\u6570\u4E14\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u65B9\u5F0F\u4F7F\u7528\u6216\u6253\u51FA\u3002`,
  old_potzaoxian: "\u51FF\u9669",
  old_potzaoxian_info: `\u9501\u5B9A\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u62E5\u6709\u6280\u80FD${get.poptip("old_pottuntian")}\uFF0C\u4E14\u4F60\u62E5\u67090\u62163\u70B9\u84C4\u529B\u503C\uFF0C\u4F60\u83B7\u5F971\u679A\u201C\u5CE5\u5D58\u201D\u6807\u8BB0\u3002`,
  pot_chenjiao: "\u52BF\u9648\u77EB",
  pot_chenjiao_prefix: "\u52BF",
  potqingyan: "\u6E05\u4E25",
  potqingyan_info: "\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u95EA\u3011\u6216\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u65F6\uFF0C\u53EF\u4EE5\u5C55\u793AX\u5F20\u624B\u724C\uFF08X\u4E3A\u672C\u8F6E\u53D1\u52A8\u6B64\u6280\u80FD\u7684\u6B21\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E4B\uFF0C\u7136\u540E\u6B64\u6280\u80FD\u5931\u6548\u76F4\u5230\u4F60\u624B\u724C\u4E2D\u6CA1\u6709\u4EE5\u6B64\u6CD5\u5C55\u793A\u8FC7\u7684\u724C\u3002",
  potceduan: "\u7B56\u65AD",
  potceduan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5305\u542B\u4F60\u7684\u89D2\u8272\uFF0C\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u6240\u6709\u89D2\u8272\u540C\u65F6\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u5C06\u624B\u724C\u4E2D\u5C55\u793A\u724C\u6700\u591A\u989C\u8272\u7684\u6240\u6709\u724C\u5F53\u505A\u4E00\u5F20\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u5BF9\u5176\u4F7F\u7528\uFF0C\u82E5\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  pot_zanghong: "\u52BF\u81E7\u6D2A",
  pot_zanghong_prefix: "\u52BF",
  pot_liezhi: "\u70C8\u5FD7",
  pot_liezhi_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u6B21\u6570\u9650\u5236\u7684\u3010\u6843\u3011/\u3010\u9152\u3011\u3002",
  pot_jugu: "\u636E\u5B64",
  pot_jugu_info: "\u5F53\u4F60\u6210\u4E3A\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u672A\u53D7\u4F24\uFF0C\u4F60\u53EF\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u53D1\u52A8\u6B64\u6280\u80FD\u7684\u6B21\u6570\uFF09\u3002"
};
const characterTitles = {
  pot_heqi: "\u9752\u92AE\u4E91\u8038",
  pot_xiaoqiao: "\u8877\u97F3\u6170\u6E5F",
  pot_zhouyu: "\u71CE\u7430\u6DA4\u6D6A",
  pot_chengpu: "\u711A\u4E4C\u8361\u5BC7",
  //pot_xiahouba: "",
  //pot_chenqun: "",
  pot_caozhen: "\u8377\u56FD\u5929\u7763",
  //pot_lvyi: "",
  pot_caoshuang: "\u64C5\u653F\u4E13\u6743",
  //pot_zhangren: "",
  pot_sunchen: "\u51F6\u7AD6\u76C8\u6EA2",
  pot_dengai: "\u52C7\u6C14\u9675\u4E91",
  //pot_chenjiao: "",
  //pot_zanghong: "",
  sp_zhonghui: "\u8361\u871A\u7F34\u5FD7",
  mb_chenzhi: "\u627F\u62C5\u63A5\u8D24",
  mb_sunjun: "\u6A2A\u9006\u81EA\u56FA",
  guoyuan: "\u6E05\u4ECB\u6709\u5B88",
  mb_huangzu: "\u5B88\u6B81\u67AD\u5BD2",
  mb_tianfeng: "\u6CB3\u5317\u7470\u6770",
  mb_luyusheng: "\u4E49\u59D1",
  mb_xiahoushang: "\u9B4F\u80E4\u524D\u9A71",
  pangxi: "\u58C1\u7389\u4F50\u541B",
  sunsh\u00E1o: "\u660E\u654C\u5FA1\u7586",
  mb_yanghong: "\u67D4\u8FE9\u9A6D\u8FDC",
  pot_xinxianying: "\u660E\u9274\u81F4\u8282",
  pot_lusu: "\u5ED3\u5F00\u5927\u8BA1",
  pot_weiyan: "\u77DC\u5FE0\u8DE8\u4E07\u5C71",
  pot_taishici: "\u5FD7\u8E0F\u5929\u9636",
  pot_dongzhao: "\u9648\u7B79\u5B9A\u52BF",
  pot_lougui: "\u4E00\u65E5\u4E4B\u5BD2",
  pot_yuji: "\u5919\u4ED9\u671B\u9053",
  pot_chendao: "\u767D\u6BE6\u7763",
  mb_zhangyan: "\u8F7B\u52C7\u9A87\u52BF",
  pot_huanjie: "\u624D\u5468\u6258\u547D"
};
const characterIntro = {
  lvyi: "\u5415\u58F9\uFF08\uFF1F\u2014\u7EA6238\u5E74\uFF09\uFF0C\u4E09\u56FD\u65F6\u671F\u5B59\u5434\u5B98\u5458\u3002\u5415\u58F9\u51FA\u8EAB\u4E0D\u8BE6\uFF0C\u56E0\u53D7\u5B59\u6743\u5BA0\u4FE1\u800C\u5B98\u81F3\u4E2D\u4E66\u5178\u6821\u90CE\uFF08\u4EA6\u79F0\u201C\u6821\u4E8B\u201D\uFF09\uFF0C\u8D1F\u8D23\u76D1\u5BDF\u4E2D\u592E\u548C\u5730\u65B9\u5DDE\u90E1\u7684\u6587\u4E66\u4E8B\u52A1\u3002\u5415\u58F9\u6027\u82DB\u60E8\uFF0C\u7528\u6CD5\u6DF1\u523B\uFF0C\u5584\u4E8E\u7F57\u7EC7\u7F6A\u540D\u3001\u8BEC\u9677\u5927\u81E3\u3002\u4ED6\u5148\u540E\u8BEC\u9677\u4E1E\u76F8\u987E\u96CD\u3001\u5DE6\u5C06\u519B\u6731\u636E\uFF08\u5B59\u6743\u5973\u5A7F\uFF09\u3001\u6C5F\u590F\u592A\u5B88\u5201\u5609\u7B49\u4EBA\uFF0C\u671D\u91CE\u9707\u6050\uFF0C\u592A\u5E38\u6F58\u6FEC\u751A\u81F3\u8BA1\u5212\u5728\u5BB4\u4F1A\u4E0A\u4EB2\u624B\u523A\u6740\u4ED6\u4EE5\u9664\u56FD\u5BB3\u3002\u5927\u5C06\u519B\u9646\u900A\u7B49\u4EBA\u4EA6\u201C\u5FE7\u58F9\u4E71\u56FD\uFF0C\u6BCF\u8A00\u4E4B\u8F84\u6D41\u6D95\u201D\u3002\u540E\u6731\u636E\u4E00\u6848\u771F\u76F8\u5927\u767D\uFF0C\u5B59\u6743\u5E61\u7136\u9192\u609F\uFF0C\u4E0B\u4EE4\u5904\u6B7B\u5415\u58F9\uFF0C\u5E76\u201C\u5F15\u548E\u8D23\u8EAC\u201D\uFF0C\u5411\u7FA4\u81E3\u81F4\u6B49\u3002\u5415\u58F9\u4E8B\u4EF6\u662F\u5B59\u6743\u665A\u5E74\u501F\u6821\u4E8B\u5236\u8861\u6C5F\u4E1C\u5927\u65CF\u3001\u5DE9\u56FA\u7687\u6743\u4E4B\u4E3E\uFF0C\u4F46\u4EA6\u53CD\u6620\u5176\u665A\u5E74\u731C\u5FCC\u7FA4\u81E3\u3001\u6CBB\u56FD\u4E25\u82DB\u7684\u4E00\u9762\u3002",
  zanghong: "\u81E7\u6D2A\uFF08\uFF1F\u2014\u7EA6196\u5E74 [21]\uFF09\uFF0C\u5B57\u5B50\u6E90\uFF0C\u5E7F\u9675\u5C04\u9633\uFF08\u4ECA\u6C5F\u82CF\u5B9D\u5E94\u53BF\u4E1C\uFF09\u4EBA\uFF0C\u4E1C\u6C49\u6587\u5B66\u5BB6\u3002\u81E7\u6D2A\u5341\u4E94\u5C81\u65F6\uFF0C\u4EE5\u7236\u529F\u62DC\u7AE5\u5B50\u90CE\uFF0C\u77E5\u540D\u592A\u5B66\u3002\u540E\u4E3E\u5B5D\u5EC9\u4E3A\u90CE\uFF0C\u4EFB\u5373\u4E18\u957F\u3002\u4E2D\u5E73\u672B\uFF0C\u5F03\u5B98\u8FD8\u5BB6\uFF0C\u592A\u5B88\u5F20\u8D85\u4EFB\u4E3A\u529F\u66F9\u3002\u540E\u8463\u5353\u4E13\u6743\uFF0C\u81E7\u6D2A\u529D\u8BF4\u5F20\u8D85\u8054\u5408\u5156\u5DDE\u523A\u53F2\u5218\u5CB1\u7B49\u8D77\u5175\u8BA8\u5353\uFF0C\u4E8E\u9178\u67A3\u8BBE\u575B\u3002\u81E7\u6D2A\u5347\u575B\u76DF\u8A93\uFF0C\u8F9E\u6C14\u6177\u6168\uFF0C\u6D95\u6CE3\u6A2A\u4E0B\uFF0C\u95FB\u8005\u83AB\u4E0D\u6FC0\u626C\u3002\u540E\u5F52\u8881\u7ECD\uFF0C\u4EFB\u9752\u5DDE\u523A\u53F2\u3001\u4E1C\u90E1\u592A\u5B88\u3002\u540E\u5F20\u8D85\u88AB\u66F9\u64CD\u56F4\u56F0\uFF0C\u6C42\u6551\u4E8E\u81E7\u6D2A\uFF0C\u8881\u7ECD\u4E0D\u5141\u53D1\u5175\uFF0C\u81E7\u6D2A\u9042\u4E0E\u8881\u7ECD\u51B3\u88C2\u3002\u8881\u7ECD\u5174\u5175\u56F4\u4E1C\u90E1\uFF0C\u5386\u5E74\u653B\u57CE\u4E0D\u4E0B\uFF0C\u4FBF\u4EE4\u9648\u7433\u5199\u4FE1\u7ED9\u81E7\u6D2A\uFF0C\u529D\u5176\u5F52\u964D\u3002\u4F46\u81E7\u6D2A\u56DE\u4FE1\u62D2\u7EDD\uFF0C\u540E\u57CE\u7834\u88AB\u6740\u3002\u81E7\u6D2A\u5728\u201C\u7F14\u8C0B\u8FDE\u8861\u201D\u897F\u4F10\u8463\u5353\u7684\u8FC7\u7A0B\u4E2D\uFF0C\u8D77\u4E86\u91CD\u5927\u7684\u79EF\u6781\u4F5C\u7528\u7684\u3002\u81E7\u6D2A\u8457\u6709\u300A\u9178\u67A3\u76DF\u8F9E\u300B\u300A\u7B54\u9648\u7433\u4E66\u300B\u3002",
  huanjie: "\u6853\u9636\uFF08\uFF1F\u2014221\u5E74\uFF09\uFF0C\u5B57\u4F2F\u7EEA\uFF08\u300A\u5B59\u592B\u4EBA\u7891\u300B\u4F5C\u4F2F\u5E8F\uFF09\uFF0C\u957F\u6C99\u4E34\u6E58\uFF08\u4ECA\u6E56\u5357\u957F\u6C99\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5927\u81E3\uFF0C\u5148\u4E3A\u90E1\u529F\u66F9\uFF0C\u592A\u5B88\u5B59\u575A\u4E3E\u4E3A\u5B5D\u5EC9\uFF0C\u671D\u5EF7\u4EFB\u547D\u4ED6\u505A\u5C1A\u4E66\u90CE\u3002\u5B59\u575A\u6218\u6B7B\uFF0C\u6853\u9636\u5192\u9669\u6C42\u89C1\u5218\u8868\uFF0C\u7D22\u56DE\u5B59\u575A\u5C38\u4F53\u3002\u66F9\u64CD\u5E73\u5B9A\u8346\u5DDE\uFF0C\u611F\u5FF5\u6853\u9636\u66FE\u6E38\u8BF4\u957F\u6C99\u592A\u5B88\u5F20\u7FA1\u6295\u66F9\uFF0C\u4EFB\u547D\u4ED6\u5F53\u4E1E\u76F8\u4E3B\u8584\u3001\u8D75\u90E1\u592A\u5B88\u3002\u66F9\u64CD\u5C01\u516C\u5EFA\u56FD\uFF0C\u6853\u9636\u4EFB\u864E\u8D32\u4E2D\u90CE\u5C06\u3001\u4F8D\u4E2D\u3002\u66F9\u4E15\u7EE7\u4F4D\uFF0C\u6853\u9636\u4EFB\u5C1A\u4E66\u4EE4\u3001\u4F8D\u4E2D\uFF0C\u5C01\u9AD8\u4E61\u4EAD\u4FAF\uFF0C\u88AB\u66F9\u4E15\u89C6\u4E3A\u5BC4\u547D\u4E4B\u81E3\u3002\u9EC4\u521D\u4E8C\u5E74\uFF08221\u5E74\uFF09\uFF0C\u6853\u9636\u5F97\u75C5\uFF0C\u8FDB\u7235\u5B89\u4E50\u4E61\u4FAF\uFF0C\u6539\u4EFB\u592A\u5E38\uFF0C\u540C\u5E74\u53BB\u4E16\uFF0C\u8C25\u53F7\u8D1E\u4FAF\u3002",
  chenzhi: "\u9648\u7957\uFF08\uFF1F\u2015258\u5E74/259\u5E749\u670823\u65E5\uFF09\uFF0C\u5B57\u5949\u5B97\uFF0C\u6C5D\u5357\uFF08\u4ECA\u6CB3\u5357\u5E73\u8206\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u5927\u81E3\uFF0C\u5927\u53F8\u5F92\u8BB8\u9756\u5144\u957F\u7684\u5916\u5B59\u3002\u9648\u7957\u65E9\u5E74\u53D7\u8D39\u794E\u7684\u8D4F\u62D4\uFF0C\u8463\u5141\u6B7B\u540E\u62C5\u4EFB\u4F8D\u4E2D\uFF0C\u9010\u6E10\u6210\u4E3A\u8700\u6C49\u540E\u4E3B\u5218\u7985\u7684\u5BA0\u81E3\uFF0C\u5B98\u81F3\u5C1A\u4E66\u4EE4\u3001\u9547\u519B\u5C06\u519B\u3002\u9648\u7957\u4E0A\u627F\u4E3B\u6307\uFF0C\u4E0B\u63A5\u9609\u7AD6\uFF0C\u6743\u529B\u751A\u81F3\u8D85\u8FC7\u5927\u5C06\u519B\u59DC\u7EF4\uFF0C\u4E5F\u5BFC\u81F4\u5BA6\u5B98\u9EC4\u7693\u5F00\u59CB\u5E72\u9884\u653F\u4E8B\u3002\u666F\u8000\u5143\u5E74\uFF08\u300A\u534E\u9633\u56FD\u5FD7\u300B\u4F5C\u666F\u8000\u4E8C\u5E74\u516B\u6708\u4E19\u5B50\uFF09\uFF0C\u9648\u7957\u53BB\u4E16\uFF0C\u88AB\u8FFD\u8C25\u4E3A\u201C\u5FE0\u4FAF\u201D\u3002",
  guoyuan: "\u56FD\u6E0A\uFF0C\u5B57\u5B50\u5C3C\uFF0C\u4E50\u5B89\u90E1\u76D6\u53BF\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5B98\u540F\u3002\u6C49\u672B\u7ECF\u5B66\u5927\u5E08\u90D1\u7384\u7684\u9AD8\u8DB3\uFF0C\u66FE\u8DDF\u4ECE\u7BA1\u5B81\u201C\u90B4\u539F\u907F\u4E71\u8FBD\u4E1C\uFF0C\u540E\u6765\u56DE\u5F52\u4E2D\u539F\uFF0C\u66F9\u64CD\u4EFB\u5176\u4E3A\u53F8\u7A7A\u8C6B\uFF0C\u800C\u56FD\u6E0A\u4EA6\u5FE0\u4E8E\u804C\u5B88\uFF0C\u5728\u671D\u8BAE\u4E0A\u8BA8\u8BBA\u95EE\u9898\u65F6\uFF0C\u7ECF\u5E38\u5389\u8A00\u75BE\u8272\uFF0C\u6562\u4E8E\u53D1\u8A00\uFF0C\u6B63\u76F4\u65E0\u79C1\u3002\u66F9\u64CD\u63A8\u884C\u5C6F\u7530\u5236\uFF0C\u4EE4\u56FD\u6E0A\u8D1F\u8D23\u5904\u7406\u5C6F\u7530\u4E8B\u5B9C\u3002\u56FD\u6E0A\u53D1\u6325\u5176\u7BA1\u7406\u624D\u80FD\uFF0C\u591A\u65B9\u9762\u5E73\u8861\u653F\u7B56\u5229\u5BB3\uFF0C\u5C06\u5C6F\u7530\u7684\u571F\u5730\u5206\u914D\u7ED9\u4EBA\u6C11\uFF0C\u53C8\u6309\u7167\u4EBA\u6C11\u6BD4\u4F8B\u5B89\u6392\u66F4\u5458\u8DDF\u8FDB\uFF0C\u66F4\u5217\u660E\u5C6F\u7530\u7684\u5404\u9879\u5B9E\u884C\u63AA\u65BD\uFF0C\u77ED\u77ED\u4E94\u5E74\u95F4\u5C31\u4EE4\u5230\u56FD\u5BB6\u4ED3\u5EEA\u4E30\u5B9E\uFF0C\u767E\u59D3\u4EA6\u80FD\u5B89\u5C45\u4E50\u4E1A\u3002\u66F9\u64CD\u8BC1\u4F10\u5173\u4E2D\uFF0C\u7559\u56FD\u6E0A\u4F5C\u540E\u52E4\uFF0C\u62C5\u4EFB\u5C45\u5E9C\u957F\u53F2\uFF0C\u7EDF\u6444\u5E9C\u4E2D\u8BF8\u4E8B\u3002\u4E0D\u4E45\uFF0C\u7530\u94F6\u3001\u82CF\u4F2F\u4E8E\u6CB3\u95F4\u9020\u53CD\uFF0C\u5C06\u519B\u8D3E\u4FE1\u7834\u4E4B\uFF0C\u7530\u94F6\u5C5E\u4E0B\u5343\u4F59\u4EBA\u4F17\u8BF7\u6C42\u6295\u964D\uFF0C\u7A0B\u663E\u529D\u66F9\u64CD\u4E0D\u8BDB\u964D\u4F17\uFF0C\u56FD\u6E0A\u4EA6\u8BA4\u4E3A\u8BF7\u964D\u4F59\u515A\u5E76\u975E\u9996\u6076\uFF0C\u4E3A\u5176\u6C42\u6551\uFF0C\u7ED3\u679C\u8FD9\u5343\u4F59\u4EBA\u90FD\u5F97\u4EE5\u4FDD\u547D\u3002\u540E\u6765\u56FD\u6E0A\u4EFB\u804C\u592A\u4EC6\uFF0C\u4F4D\u5217\u4E5D\u537F\uFF0C\u4F46\u662F\u4ECD\u7A7F\u5E03\u8863\u5403\u7D20\u98DF\uFF0C\u628A\u4FF8\u7984\u8D4F\u8D50\u90FD\u5206\u7ED9\u4EB2\u670B\u6545\u65E7\uFF0C\u81EA\u5DF1\u5374\u4FDD\u6301\u7740\u8C26\u606D\u8282\u4FED\uFF0C\u6700\u540E\u6B7B\u5728\u5B98\u4EFB\u4E0A\u3002",
  sunsh\u00E1o: "\u5B59\u97F6\uFF08188\u5E74\u4E00241\u5E74\uFF09\uFF0C\u5B57\u516C\u793C\uFF0C\u5434\u90E1\u5BCC\u6625\uFF08\u4ECA\u6D59\u6C5F\u676D\u5DDE\u5BCC\u9633\u533A\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u5B97\u5BA4\u3001\u5C06\u9886\u3002\u5B59\u97F6\u7684\u4F2F\u7236\u5B59\u6CB3\uFF0C\u672C\u59D3\u4FDE\uFF0C\u5B59\u7B56\u5F88\u559C\u7231\u4ED6\uFF0C\u4FBF\u8D50\u59D3\u5B59\uFF0C\u5C06\u4ED6\u5217\u540D\u5B59\u6C0F\u5BB6\u65CF\u4E4B\u4E2D\u3002\u5EFA\u5B89\u4E5D\u5E74\uFF08204\u5E74\uFF09\uFF0C\u5B59\u6CB3\u88AB\u6740\uFF0C\u5B59\u97F6\u7EDF\u5E05\u5B59\u6CB3\u7684\u519B\u961F\uFF0C\u88AB\u5B59\u6743\u4EFB\u547D\u4E3A\u627F\u70C8\u6821\u5C09\u3002\u540E\u4EFB\u5E7F\u9675\u592A\u5B88\u3001\u504F\u5C06\u519B\u3002\u9EC4\u521D\u4E8C\u5E74\uFF08221\u5E74\uFF09\uFF0C\u5B59\u6743\u53D7\u5C01\u5434\u738B\u3002\u5347\u4EFB\u4ED6\u4E3A\u626C\u5A01\u5C06\u519B\uFF0C\u5C01\u5EFA\u5FB7\u4FAF\u3002\u9EC4\u6B66\u56DB\u5E74\uFF08225\u5E74\uFF09\u5341\u6708\uFF0C\u5B59\u97F6\u6D3E\u9063\u5C06\u9886\u9AD8\u5BFF\u7B49\u4EBA\u7387\u9886\u4E94\u767E\u6562\u6B7B\u58EB\u5175\uFF0C\u4ECE\u5C0F\u8DEF\u591C\u88AD\u9B4F\u6587\u5E1D\u66F9\u4E15\u7684\u519B\u961F\uFF0C\u66F9\u4E15\u5927\u60CA\uFF0C\u9AD8\u5BFF\u7B49\u4EBA\u593A\u5F97\u5176\u8F66\u76D6\u800C\u56DE\u3002\u9EC4\u9F99\u5143\u5E74\uFF08229\u5E74\uFF09\uFF0C\u5B59\u6743\u79F0\u5E1D\uFF0C\u4EFB\u547D\u5B59\u97F6\u4E3A\u9547\u5317\u5C06\u519B\u3002\u5B59\u6743\u540E\u52A0\u4EFB\u5B59\u97F6\u517C\u4EFB\u5E7D\u5DDE\u7267\uFF0C\u5047\u8282\u3002\u8D64\u4E4C\u56DB\u5E74\uFF08241\u5E74\uFF09\uFF0C\u5B59\u97F6\u53BB\u4E16\u3002",
  pangxi: "\u5E9E\u7FB2\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u6C49\u672B\u4E09\u56FD\u65F6\u8700\u5730\u5B98\u540F\u3002\u6CB3\u5357\uFF08\u6CBB\u4ECA\u6CB3\u5357\u6D1B\u9633\uFF09\u4EBA\u3002\u4E00\u751F\u624E\u6839\u8700\u5730\uFF0C\u8F85\u4F50\u8FC7\u5218\u7109\u3001\u5218\u748B\u3001\u5218\u5907\u3002\u521D\u4E3A\u8BAE\u90CE\uFF0C\u4E0E\u5218\u7109\u6709\u901A\u5BB6\u4E4B\u597D\u3002\u957F\u5E73\u89C2\u4E4B\u6218\u540E\uFF0C\u5357\u4E0B\u76CA\u5DDE\uFF0C\u8F85\u4F50\u5218\u7109\u3001\u5218\u748B\u7236\u5B50\u3002\u5218\u748B\u3001\u5F20\u9C81\u53CD\u76EE\u65F6\uFF0C\u51FA\u4EFB\u5DF4\u90E1\u592A\u5B88\uFF0C\u62B5\u5FA1\u5F20\u9C81\uFF0C\u540E\u6539\u4EFB\u5DF4\u897F\u592A\u5B88\u3002\u5EFA\u5B89\u5341\u4E5D\u5E74\uFF08214\u5E74\uFF09\uFF0C\u5218\u5907\u5B9A\u6210\u90FD\uFF0C\u4EFB\u5E9E\u7FB2\u4E3A\u5DE6\u5C06\u519B\u53F8\u9A6C\u3002\u5EFA\u5B89\u4E8C\u5341\u56DB\u5E74\uFF08219\u5E74\uFF09\u79CB\uFF0C\u5E9E\u7FB2\u7B49\u4EBA\u5171\u529D\u5218\u5907\u8FDB\u4F4D\u6C49\u4E2D\u738B\u3002"
};
const characterFilters = {};
const dynamicTranslates = {
  potchiyun(player, skill) {
    let s1 = player.storage[skill + "1"], s2 = player.storage[skill + "2"], t1 = "1.\u5C55\u793A\u6240\u6709\u4E0E\u8FD9\u4E9B\u724C\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B", t2 = "2.\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u5176\u8FDB\u5165\u8FDE\u73AF\u72B6\u6001";
    if (s1) {
      t1 = `<span style="text-decoration: line-through;">${t1}</span>`;
    }
    if (s2) {
      t2 = `<span style="text-decoration: line-through;">${t2}</span>`;
    }
    return `\u4F60\u6BCF\u9636\u6BB5\u9996\u6B21\u83B7\u5F97\u724C\u540E\uFF0C\u53EF\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A${t1}${t2}\u3002`;
  },
  potyanhui(player, skill) {
    let s1 = player.storage[skill + "1"], s2 = player.storage[skill + "2"], t1 = "1.\u5BF9\u4E00\u540D\u56E0\u6B64\u5F03\u7F6E\u8FC7\u724C\u7684\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B", t2 = "2.\u6478X\u5F20\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u5C55\u793A\u8FC7\u724C\u7684\u89D2\u8272\u6570\uFF09";
    if (s1) {
      t1 = `<span style="text-decoration: line-through;">${t1}</span>`;
    }
    if (s2) {
      t2 = `<span style="text-decoration: line-through;">${t2}</span>`;
    }
    return `\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u53EF\u5C55\u793A\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6B64\u724C\u672C\u56DE\u5408\u5DF2\u88AB\u5C55\u793A\u8FC7\uFF0C\u4F60\u5F03\u7F6E\u4E4B\u3002\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A${t1}${t2}\u3002`;
  },
  potfentao(player, skill) {
    let s1 = player.storage[skill + "1"], s2 = player.storage[skill + "2"], t1 = "1.\u6B64\u6B21\u4F20\u5BFC\u4E2D\u7684\u4F24\u5BB3+1\uFF1B", t2 = "2.\u5F03\u7F6E\u4E00\u534A\u724C\uFF08\u5411\u4E0A\u53D6\u6574\uFF09\uFF0C\u6B64\u4F24\u5BB3\u7ED3\u7B97\u540E\u5176\u8FDB\u5165\u8FDE\u73AF\u72B6\u6001";
    if (s1) {
      t1 = `<span style="text-decoration: line-through;">${t1}</span>`;
    }
    if (s2) {
      t2 = `<span style="text-decoration: line-through;">${t2}</span>`;
    }
    return `\u9501\u5B9A\u6280\uFF0C\u6709\u8FDE\u73AF\u72B6\u6001\u7684\u5176\u4ED6\u89D2\u8272\u53D7\u5230\u706B\u7130\u4F24\u5BB3\u65F6\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A${t1}${t2}\u3002`;
  },
  mbkechang(player, skill) {
    if (player.getStorage(skill, false)) {
      return lib.translate[`${skill}_rewrite_info`];
    }
    return lib.translate[`${skill}_info`];
  },
  potkuanggu(player) {
    if (player.getStorage("potkuanggu", 0)) {
      return lib.translate["potkuanggu_pot_weiyan_achieve_info"];
    }
    return lib.translate["potkuanggu_info"];
  },
  pothanzhan(player) {
    let str = lib.translate.pothanzhan_info;
    if (!player.storage.pothanzhan) {
      return str;
    }
    return str.replace(
      "X\u4E3A\u5404\u81EA\u4F53\u529B\u4E0A\u9650",
      "X\u4E3A" + {
        hp: "\u5404\u81EA\u4F53\u529B\u503C",
        damagedHp: "\u5404\u81EA\u635F\u5931\u4F53\u529B\u503C",
        countplayer: "\u573A\u4E0A\u5B58\u6D3B\u89D2\u8272\u6570"
      }[player.storage.pothanzhan]
    );
  },
  potzhanlie(player) {
    let str = lib.translate.potzhanlie_info;
    if (!player.storage.potzhanlie) {
      return str;
    }
    return str.replace(
      "X\u4E3A\u4F60\u7684\u653B\u51FB\u8303\u56F4",
      "X\u4E3A" + {
        hp: "\u4F60\u7684\u4F53\u529B\u503C",
        damagedHp: "\u4F60\u7684\u635F\u5931\u4F53\u529B\u503C",
        countplayer: "\u573A\u4E0A\u5B58\u6D3B\u89D2\u8272\u6570"
      }[player.storage.potzhanlie]
    );
  }
};
const perfectPairs = {};
const voices = {
  "#potdingpin1": "\u4EE5\u5F62\u72B6\u5B9A\u6750\uFF0C\u8F85\u4EE5\u5BB6\u4E16\u4E3A\u8003\uFF0C\u5219\u5B98\u54C1\u81EA\u5B9A\u3002",
  "#potdingpin2": "\u4E3E\u5DDE\u58EB\u4E2D\u6B63\u5B9A\u54C1\uFF0C\u8FDB\u8D24\u624D\u805A\u4E8E\u6BBF\u524D\u3002",
  "#potfaen1": "\u4EBA\u6240\u4E0D\u53CA\u8005\u8BDB\u6B7B\uFF0C\u5F85\u6B7B\u8005\u5F53\u4EE5\u5211\u6740\u3002",
  "#potfaen2": "\u552F\u656C\u4E94\u5211\uFF0C\u65B9\u6210\u4E09\u5FB7\uFF0C\u662F\u4EE5\u8F85\u653F\u60E9\u6076\u4E5F\u3002",
  "#potfaen3": "\u4ECA\u4E4F\u6709\u91CD\u4F53\u4E4B\u5FB7\uFF0C\u7136\u4EA6\u6709\u8F7B\u547D\u4E4B\u5F0A\u3002",
  "#potfaen4": "\u5F53\u4ECA\u519B\u4E8B\u672A\u7F62\uFF0C\u4FEE\u6CD5\u5F53\u518D\u62E9\u826F\u673A\u3002",
  "#pot_chenqun:die": "\u4E5D\u54C1\u521D\u4EE5\u624D\u6C14\u8BBA\u4EBA\uFF0C\u4ECA\u590D\u4F55\u4EE5\u5BB6\u4E16\u5B9A\u4E4B\uFF1F",
  "#potshanxi1": "\u6211\u519B\u5175\u52A8\u5982\u98CE\uFF0C\u51FA\u4E4B\u5FC5\u4F0F\u5C71\u8D8A\uFF01",
  "#potshanxi2": "\u75BE\u5982\u96F7\u9706\u4E4B\u5A01\uFF0C\u5203\u5377\u79CB\u971C\u4E4B\u5BD2\uFF01",
  "#potshanxi3": "\u5C71\u4E2D\u98CE\u75BE\uFF0C\u6211\u519B\u5175\u5389\uFF0C\u95EE\u5C14\u4F55\u4E0D\u5F52\u670D\uFF1F",
  "#potshanxi4": "\u5C71\u8D8A\u6C11\u4E01\u6563\u6F2B\uFF0C\u9047\u6211\u4F55\u4EE5\u79F0\u519B\uFF1F",
  "#potqizhou1": "\u519B\u52C7\u4F55\u8DB3\u9053\u54C9\uFF1F\u5668\u5584\u65B9\u4E3A\u7CBE\u5175\uFF01",
  "#potqizhou2": "\u8981\u8BF4\u519B\u5BB9\u7EEE\u9761\uFF0C\u5929\u4E0B\u552F\u6211\u4E00\u4EBA\uFF01",
  "#pot_heqi:die": "\u81F3\u5C0A\u82E5\u4E0D\u6301\u91CD\uFF0C\u5FC5\u8981\u518D\u906D\u7978\u8D25\u554A\u2026 ",
  "#potheyun1": "\u6211\u6709\u4E00\u66F2\u96C5\u4E50\uFF0C\u968F\u6C5F\u9065\u52A9\u519B\u5A01\u3002",
  "#potheyun2": "\u6C5F\u4E1C\u5C82\u72EC\u90CE\u624D\uFF0C\u66F2\u9AD8\u4EA6\u80FD\u548C\u4E4B\u3002",
  "#potyinhui1": "\u591C\u591C\u542C\u6C34\u89C2\u6F9C\uFF0C\u4EFF\u5176\u58F0\u800C\u5F04\u6B64\u7434\u3002",
  "#potyinhui2": "\u65E5\u65E5\u95FB\u5F26\u8046\u97F3\uFF0C\u767D\u77E5\u6B64\u97F5\u4F55\u610F\u3002",
  "#potyinhui3": "\u53EA\u6015\u6B64\u66F2\u672A\u7F62\uFF0C\u66F9\u8D3C\u5DF2\u5927\u8D25\u800C\u5F52\uFF01",
  "#potyinhui4": "\u5531\u7F62\u5927\u6C5F\u4E1C\u53BB\uFF0C\u541B\u5F53\u5F15\u519B\u7834\u66F9\uFF01",
  "#potyinhui5": "\u6C5F\u4E1C\u5B89\u4E50\u4E4B\u571F\uFF0C\u5C82\u5BB9\u5317\u5175\u8F7B\u72AF\uFF1F",
  "#potyinhui6": "\u767E\u59D3\u6240\u6B32\u65E0\u4ED6\uFF0C\u552F\u5B89\u4E50\u4E4B\u97F5\u4E0D\u7EDD\u77E3\u3002",
  "#potyinhui7": "\u5F85\u541B\u529F\u6210\u4E4B\u65E5\uFF0C\u59BE\u518D\u4E3A\u541B\u629A\u7434\u3002",
  "#potyinhui8": "\u5982\u4ECA\u5927\u519B\u538B\u5883\uFF0C\u6211\u4EA6\u5F53\u6709\u6240\u4E3A\u3002",
  "#potyinhui9": "\u6B64\u66F2\u6E05\u5BD2\uFF0C\u8046\u4E4B\u72B9\u89C1\uFF0C\u96FE\u9501\u5927\u6C5F\u3002",
  "#potyinhui10": "\u8D3C\u65E2\u6562\u6765\uFF0C\u5FC5\u56F0\u6B64\u6C5F\u6D41\u4E4B\u4E2D\u3002",
  "#potyinhui11": "\u975E\u6B64\u9C7C\u7C73\u4E4B\u4E61\uFF0C\u4F55\u6709\u5927\u96C5\u4E4B\u97F5\uFF1F",
  "#potyinhui12": "\u6C11\u65E0\u9965\u5BD2\u4E4B\u82E6\uFF0C\u65B9\u6709\u793C\u4E50\u4E4B\u6559\u3002",
  "#pot_xiaoqiao:die": "\u4F55\u5176\u58EE\u54C9\uFF0C\u4F55\u5176\u54C0\u54C9\u2026\u2026",
  "#potchiyun1": "\u5B59\u90CE\u65E2\u6709\u51CC\u9704\u58EE\u9B44\uFF0C\u745C\u5F53\u9988\u4EE5\u5C55\u5FD7\u9752\u5929\u3002",
  "#potchiyun2": "\u4F46\u51ED\u745C\u4E4B\u80FD\u5668\uFF0C\u6210\u6C5F\u4E1C\u58C1\u624D\u4E4B\u613F\u3002",
  "#potchiyun_pot_zhouyu_shadow1": "\u4EE5\u6B64\u5251\u950B\uFF0C\u9001\u96C4\u5175\u968F\u6C5F\u800C\u53BB\uFF01",
  "#potchiyun_pot_zhouyu_shadow2": "\u638C\u4E2D\u661F\u706B\uFF0C\u6210\u71CE\u539F\u711A\u5929\u4E4B\u52BF\u3002",
  "#potchiyun_pot_zhouyu_shadow3": "\u8BF8\u4F4D\u96C4\u5FC3\u58EE\u5FD7\uFF0C\u770B\u6211\u9A71\u7B56\u9886\u56FE\u3002",
  "#potchiyun_pot_zhouyu_shadow4": "\u8EAB\u540E\u5434\u571F\u706F\u706B\uFF0C\u5F53\u7531\u543E\u6765\u5B88\u62A4\uFF01",
  "#potyanhui1": "\u65E2\u6709\u593A\u57CE\u4E4B\u529B\uFF0C\u6240\u56FE\u5C82\u5728\u4E00\u65B9\uFF01",
  "#potyanhui2": "\u4F60\u6211\u540C\u5FC3\u5171\u5FD7\uFF0C\u5929\u4E0B\u5782\u624B\u53EF\u5F97\uFF01",
  "#potyanhui3": "\u5F15\u5B50\u656C\u800C\u5B9A\u5B8F\u56FE\uFF0C\u632F\u957F\u7B56\u5171\u541E\u5929\u4E0B\uFF01",
  "#potyanhui4": "\u95FB\u5F26\u800C\u77E5\u96C5\u610F\uFF0C\u629A\u7476\u7434\u4EE5\u4F1A\u7FA4\u82F1\uFF01",
  "#potyanhui5": "\u4FBF\u8D81\u6B64\u80DC\uFF0C\u4F5C\u6C14\u8FDE\u6377\uFF01",
  "#potyanhui6": "\u654C\u52BF\u5DF2\u5F31\uFF0C\u8FDB\u8D77\u80DC\u7130\uFF01",
  "#potyanhui_pot_zhouyu_shadow1": "\u4F60\u6211\u7686\u56FE\u6B64\u8BA1\uFF0C\u5B9A\u662F\u4E07\u65E0\u4E00\u5931\u3002",
  "#potyanhui_pot_zhouyu_shadow2": "\u4E14\u770B\u543E\u7565\uFF0C\u5982\u4F55\u901F\u5B9A\u4E5D\u5DDE\u3002",
  "#potyanhui_pot_zhouyu_shadow3": "\u5B5F\u5FB7\u81EA\u6301\u52BF\u4F17\uFF0C\u4EA6\u96BE\u64BC\u52A8\u6C5F\u4E1C\uFF01",
  "#potyanhui_pot_zhouyu_shadow4": "\u5929\u4E0B\u82F1\u96C4\u5C3D\u51FA\u6211\u8F88\uFF0C\u745C\u81EA\u4FE1\u72EC\u9886\u98CE\u6D41\uFF01",
  "#potyanhui_pot_zhouyu_shadow5": "\u706B\u96E8\u9F50\u843D\uFF0C\u7130\u541E\u4E09\u5343\u821F\u696B\u3002",
  "#potyanhui_pot_zhouyu_shadow6": "\u96C4\u825F\u5C3D\u53D1\uFF0C\u6F6E\u6CA1\u767E\u4E07\u66F9\u519B\u3002",
  "#potfentao1": "\u4EE5\u4F60\u6211\u957F\u5FD7\u96C4\u624D\uFF0C\u5E2D\u5377\u4E5D\u5DDE\uFF01",
  "#potfentao2": "\u6C5F\u4E1C\u661F\u706B\uFF0C\u7EC8\u8981\u5E2D\u5377\u5929\u4E0B\uFF01",
  "#potfentao_pot_zhouyu_shadow1": "\u5B5F\u5FB7\u65E0\u9700\u5FE7\u8D25\uFF0C\u4F60\u6211\u8BB8\u90FD\u518D\u4F1A\u3002",
  "#potfentao_pot_zhouyu_shadow2": "\u66F9\u516C\u4F55\u987B\u9A6C\u9769\uFF1F\u4E09\u6C5F\u4EA6\u53EF\u846C\u541B\uFF01",
  "#potfentao_pot_zhouyu_shadow3": "\u957F\u6C5F\u5343\u91CC\uFF0C\u4E1A\u706B\u5C3D\u4ED8\u4E1C\u6D41\uFF01",
  "#potfentao_pot_zhouyu_shadow4": "\u5317\u5352\u767E\u4E07\uFF0C\u4ECA\u65E5\u5F53\u5165\u5927\u6C5F\uFF01",
  "#potxiongzi1": "\u4E5D\u5DDE\u72B9\u5728\uFF0C\u8BD5\u95EE\u8C01\u4E3B\u6C89\u6D6E\uFF1F",
  "#potxiongzi2": "\u4EE5\u543E\u4E00\u4EBA\u85AA\u706B\uFF0C\u711A\u6CA1\u767E\u4E07\u5EB8\u8D3C\u3002",
  "#potxiongzi3": "\u7EB5\u6709\u6CE2\u6C79\u6D6A\u6D8C\uFF0C\u5C82\u963B\u6C5F\u6D77\u5954\u6D41\uFF1F",
  "#potxiongzi4": "\u96C4\u56FE\u5C3D\u5C55\uFF0C\u5750\u6E05\u5929\u4E0B\u5F52\u5434\u3002",
  "#pot_zhouyu:die": "\u5927\u4E1A\u7EC8\u6709\u6210\u65F6\uFF0C\u53EA\u6068\u672A\u4E0E\u4F2F\u7B26\u5171\u89C1\u5450\u2026\u2026",
  "#pot_zhouyu_shadow:die": "\u6068\u745C\u4EE5\u6709\u6DAF\u4E4B\u751F\uFF0C\u7EC8\u96BE\u5C3D\u65E0\u7A77\u4E4B\u5FD7\u2026\u2026",
  "#potsifeng1": "\u5404\u8DEF\u575A\u5B88\u81EA\u56FA\uFF0C\u8700\u519B\u75B2\u800C\u81EA\u9000\u77E3\u3002",
  "#potsifeng2": "\u6211\u519B\u5341\u500D\u4E8E\u8D3C\uFF0C\u53C8\u6709\u4F55\u60E7\u4E4B\u6709\u3002",
  "#potsifeng3": "\u54FC\uFF01\u4EE5\u6B64\u89C2\u4E4B\uFF0C\u8700\u519B\u4E0D\u8FC7\u5C14\u5C14\u3002",
  "#potsifeng4": "\u8700\u519B\u60EF\u7528\u6B64\u8BA1\uFF0C\u5AE3\u80FD\u518D\u8BC8\u4E8E\u6211\u3002",
  "#potsifeng5": "\u901F\u5272\u9647\u4E0A\u4E4B\u7CAE\uFF0C\u52FF\u6559\u8700\u519B\u6E05\u83B7\u3002",
  "#potsifeng6": "\u8700\u519B\u5175\u8D25\u6E83\u6563\uFF0C\u6B63\u5B9C\u543E\u7B49\u8FFD\u51FB\u3002",
  "#pot_caozhen:die": "\u8FD9\u8BF8\u845B\u4EAE\u2026\u2026\u4E07\u4E0D\u53EF\u6DF1\u8FFD\u554A\u2026\u2026",
  "#potduzuo1": "\u4F60\u6211\u5404\u6267\u4E07\u519B\uFF0C\u66F9\u8D3C\u5C06\u4EE5\u4F55\u80DC\uFF1F",
  "#potduzuo2": "\u5982\u4ECA\u5927\u654C\u4E34\u524D\uFF0C\u6211\u5F53\u4E3A\u541B\u52A9\uFF01",
  "#potbihan1": "\u6C5F\u4E1C\u6709\u6211\u5728\u65E5\uFF0C\u5B59\u6C0F\u81EA\u7136\u4E0D\u503E\uFF01",
  "#potbihan2": "\u5C11\u4E3B\u5982\u82E5\u6709\u5931\uFF0C\u6211\u7F6A\u4E07\u6B7B\u96BE\u8D4E\uFF01",
  "#pot_chengpu:die": "\u6CC9\u4E0B\u5F97\u89C1\u8001\u4E3B\u516C\uFF0C\u6211\u4EA6\u65E0\u6240\u6127\u77E3\u3002",
  "#potnigu1": "\u6211\u4EE4\u65E2\u4E0D\u5F97\u884C\uFF0C\u6211\u5211\u5F53\u5F97\u884C\u4E5F\uFF01",
  "#potnigu2": "\u5929\u5B50\u82E5\u6709\u4ED6\u610F\uFF0C\u6211\u4EA6\u5F53\u590D\u6539\u56FE\uFF01",
  "#potnigu3": "\u6B63\u503C\u5C3D\u5FE0\u6B7B\u6218\u4E4B\u65F6\uFF0C\u4F55\u6545\u751F\u6B64\u8FDF\u7591\uFF01",
  "#potnigu4": "\u8BF8\u537F\u82E5\u4E0D\u5949\u6211\uFF0C\u4FBF\u662F\u5DF2\u6709\u53CD\u5FC3\uFF01",
  "#potlulian1": "\u6211\u5FC3\u6027\u5584\uFF0C\u4E0D\u5FCD\u89C1\u79BB\uFF0C\u81EA\u8BB8\u6C5D\u4E3E\u65CF\u56E2\u5706\uFF01",
  "#potlulian2": "\u83AB\u8A00\u6CC9\u4E0B\u5B64\u82E6\uFF0C\u81EA\u6709\u6C5D\u65CF\u76F8\u966A\uFF01",
  "#potlulian3": "\u671D\u4E8B\u5728\u541B\uFF0C\u751F\u6740\u5728\u6211\uFF01",
  "#potlulian4": "\u672C\u671D\u53EF\u65E0\u5929\u5B50\uFF0C\u53EF\u65E0\u6211\u5B59\u7D9D\u5426\uFF1F",
  "#pot_sunchen:die": "\u81E3\u65E0\u529F\u52B3\u4EA6\u6709\u82E6\u52B3\uFF0C\u671B\u965B\u4E0B\u9976\u547D\uFF0C\u9976\u547D\u554A\uFF01",
  "#mbsizi1": "\u6614\u97E9\u4FE1\u6697\u5EA6\u9648\u4ED3\uFF0C\u4E43\u5B9A\u4E09\u79E6\u4E4B\u5730\u3002",
  "#mbsizi2": "\u4ECA\u543E\u5927\u519B\u5341\u4E07\uFF0C\u5C82\u60E7\u8700\u9053\u4E4B\u9669\uFF1F",
  "#mbsizi3": "\u5FB7\u5F70\u529F\u663E\uFF0C\u53D6\u4E4B\u4F55\u6127\uFF1F",
  "#mbsizi4": "\u664B\u516C\u65E2\u7591\u6211\uFF0C\u543E\u7B49\u4EA6\u5F53\u65E9\u51B3\u3002",
  "#mbsizi5": "\u5FCD\u8FB1\u8D1F\u91CD\uFF0C\u53EA\u4E3A\u4ECA\u671D\u95EE\u9F0E\u3002",
  "#mbsizi6": "\u516C\u65E0\u5FE7\u5929\u4E0B\uFF0C\u6545\u4EE5\u5EB7\u4E3A\u8651\u8033\u3002",
  "#mbsizi7": "\u516C\u547D\u540C\u4E58\uFF0C\u4F55\u4EE5\u5F03\u6211\u800C\u53BB\uFF1F",
  "#mbxiezhi1": "\u897F\u8700\u6C83\u91CE\u5343\u91CC\uFF0C\u4F55\u6545\u601D\u5F52\u9B4F\u9619\uFF1F",
  "#mbxiezhi2": "\u6210\u5219\u5929\u4E0B\u4E4B\u4E3B\uFF0C\u8D25\u4EA6\u897F\u8700\u5218\u5907\u3002",
  "#mbyunan1": "\u7EB5\u6709\u5B50\u623F\u4E4B\u8C0B\uFF0C\u4EA6\u96BE\u9003\u8C17\u8A00\u4E2D\u4F24\u3002",
  "#mbyunan2": "\u6B64\u751F\u5982\u5C65\u8584\u51B0\uFF0C\u4E00\u671D\u8E59\u5219\u4E07\u52AB\u4E0D\u590D\u3002",
  "#mbyunan3": "\u53F8\u9A6C\u6C0F\u5FC3\u72E0\u624B\u6BD2\uFF0C\u4E0D\u53EF\u540C\u7518\uFF0C\u53EA\u53EF\u5171\u82E6\u3002",
  "#mbyunan4": "\u800C\u4ECA\u529F\u9AD8\u9707\u4E3B\uFF0C\u5C82\u53EF\u5750\u5F85\u5176\u7978\uFF1F",
  "#mbkechang1": "\u5047\u4F7F\u5929\u547D\u5728\u9B4F\uFF0C\u4F55\u4F7F\u53F8\u9A6C\u4E13\u6743\uFF1F",
  "#mbkechang2": "\u664B\u516C\u7686\u8D56\u6211\u8BA1\uFF0C\u4F55\u4E0D\u53EF\u8C0B\u800C\u81EA\u7ACB\uFF1F",
  "#sp_zhonghui:die": "\u6B64\u8C0B\u867D\u8D25\uFF0C\u4EA6\u8FDC\u80DC\u5C48\u819D\u4ED6\u4EBA\uFF01",
  "#potqingyan1": " \u884C\u5982\u572D\u81EC\uFF0C\u65E0\u504F\u6BEB\u5398\u3002",
  "#potqingyan2": " \u65E2\u6267\u6743\u67C4\uFF0C\u4E0D\u7EB5\u79C1\u6B32\u3002",
  "#potqingyan3": " \u6E05\u98CE\u4E24\u8896\uFF0C\u6B63\u8272\u4E00\u5802\u3002",
  "#potceduan1": "\u82E5\u8499\u6551\u63F4\uFF0C\u4F7F\u4E3A\u5916\u85E9\uFF0C\u5219\u5434\u4EBA\u53EF\u632B\u4E5F\u3002",
  "#potceduan2": "\u9119\u90E1\u867D\u5C0F\uFF0C\u5F62\u4FBF\u4E4B\u56FD\u4E5F\u3002",
  "#potceduan3": "\u6C5F\u4E1C\u864E\u72FC\uFF0C\u975E\u738B\u5E08\u4E0D\u80FD\u5236\u4E4B\u3002",
  "#pot_chenjiao:die": "\u7EB5\u65E0\u7533\u80E5\u4E4B\u6548\uFF0C\u6562\u5FD8\u5F18\u6F14\u4E4B\u4E49\u4E4E\uFF1F",
  "#pot_liezhi1": "\u4ECA\u738B\u5BA4\u5C06\u5371\uFF0C\u8D3C\u81E3\u672A\u67AD\uFF0C\u6B64\u8BDA\u62A5\u6069\u6548\u547D\u4E4B\u79CB\u4E5F\u3002",
  "#pot_liezhi2": "\u6C49\u5BA4\u4E0D\u5E78\uFF0C\u7687\u7EB2\u5931\u7EDF\uFF0C\u4ECA\u5F53\u7EA0\u5408\u4E49\u5175\uFF0C\u5171\u8D74\u56FD\u96BE\u3002",
  "#pot_jugu1": "\u6D2A\u4E3A\u5927\u4E49\uFF0C\u4E0D\u5F97\u4E0D\u6B7B\uFF0C\u4ECA\u8BF8\u541B\u65E0\u4E8B\u7A7A\u4E0E\u6B64\u7978\u3002",
  "#pot_jugu2": "\u8881\u6C0F\u65E0\u9053\uFF0C\u6240\u56FE\u4E0D\u8F68\uFF0C\u6D2A\u5B89\u53EF\u80CC\u56FD\u800C\u4E8B\u8D3C\uFF1F",
  "#pot_zanghong:die": "\u60DC\u6D2A\u529B\u52A3\uFF0C\u4E0D\u80FD\u63A8\u5203\u4E3A\u5929\u4E0B\u62A5\u4EC7\uFF0C\u4F55\u8C13\u670D\u4E4E\uFF1F",
  "#potjiejie1": "\u804C\u5B88\uFF0C\u4EBA\u4E4B\u5927\u4E49\u4E5F\uFF0C\u5B89\u53EF\u4E0D\u51FA\uFF1F",
  "#potjiejie2": "\u4E3A\u4EBA\u6267\u97AD\u800C\u5F03\u5176\u4E8B\uFF0C\u4E0D\u7965\uFF0C\u4E0D\u53EF\u4E5F\uFF01",
  "#potqingshi1": "\u519B\u65C5\u4E4B\u95F4\u53EF\u4EE5\u6D4E\u8005\uFF0C\u552F\u4EC1\u4E0E\u6055\u3002",
  "#potqingshi2": "\u5728\u804C\u601D\u5176\u6240\u53F8\uFF0C\u5728\u4E49\u601D\u5176\u6240\u7ACB\u3002",
  "#potqingshi3": "\u4F1A\u5728\u4E8B\u7EB5\u6063\uFF0C\u975E\u6301\u4E45\u5904\u4E0B\u4E4B\u9053\u3002",
  "#potqingshi4": "\u667A\u591A\u800C\u8086\uFF0C\u543E\u754F\u5176\u6709\u4ED6\u5FD7\u3002",
  "#pot_xinxianying:die": "\u6C5D\u82E5\u4F9D\u8A00\u884C\u4E4B\uFF0C\u5FC5\u53EF\u5168\u8EAB\u800C\u9000\u3002",
  "#mbquanchong1": "\u8FD9\u7B49\u5C0F\u4E8B\uFF0C\u4F55\u52B3\u965B\u4E0B\u8FC7\u95EE\uFF1F",
  "#mbquanchong2": "\u965B\u4E0B\u4E07\u822C\u6069\u5BA0\uFF0C\u81E3\u5E38\u601D\u7AED\u8BDA\u76F8\u62A5\u3002",
  "#mbquanchong3": "\u5927\u80C6\u5E9E\u5B8F\uFF0C\u7ADF\u6562\u77A7\u6211\u4E0D\u8D77\uFF1F",
  "#mbquanchong4": "\u671D\u5802\u6709\u6211\u4E00\u65E5\uFF0C\u6C5D\u4FBF\u4F11\u60F3\u7FFB\u8EAB\u3002",
  "#mbrenxing1": "\u543E\u4E43\u5929\u5B50\u8FD1\u81E3\uFF0C\u81EA\u4F9D\u5723\u547D\u884C\u4E8B\u3002",
  "#mbrenxing2": "\u965B\u4E0B\u91D1\u53E3\u7389\u8A00\uFF0C\u5C82\u4F1A\u6709\u8BEF\uFF1F",
  "#mb_chenzhi:die": "\u5FAE\u81E3\u5BF8\u529F\u672A\u5EFA\uFF0C\u6709\u8FB1\u5723\u6069\u554A\u3002",
  "#potgongmou1": "\u592B\u5C45\u4E07\u6B7B\u4E4B\u5730\uFF0C\u5FC5\u6709\u6B7B\u4E89\u4E4B\u5FC3\u3002",
  "#potgongmou2": "\u5927\u738B\u6848\u516D\u519B\u4EE5\u793A\u4F59\u529B\uFF0C\u4F55\u5FE7\u4E8E\u8D25\u800C\u6B32\u81EA\u5F80\uFF1F",
  "#potzhengshuo1": "\u5B89\u5E1D\u4EE5\u6765\uFF0C\u552F\u6709\u540D\u53F7\uFF0C\u5C3A\u571F\u4E00\u6C11\uFF0C\u7686\u975E\u6C49\u6709\u3002",
  "#potzhengshuo2": "\u5B59\u6743\u5728\u8FDC\u79F0\u81E3\uFF0C\u6B64\u5373\u5929\u4EBA\u4E4B\u5E94\u4E5F\u3002",
  "#qice_pot_huanjie1": "\u65E0\u6709\u5947\u7B56\uFF0C\u4F55\u4EE5\u89E3\u4E4B\uFF1F",
  "#qice_pot_huanjie2": "\u4E3A\u4ECA\u4E4B\u9645\uFF0C\u552F\u6548\u56FE\u7EAC\u6545\u4E8B\u3002",
  "#pot_huanjie:die": "\u965B\u4E0B\u539A\u9047\uFF0C\u81E3\u552F\u7ED3\u8349\u76F8\u62A5\u3002",
  "#pot_huanjie:victory": "\u6BBF\u4E0B\u8EAB\u627F\u5929\u547D\uFF0C\u65E0\u6240\u4E0E\u8BA9\u4E5F\u3002",
  "#pottuntian1": "\u5C6F\u7530\u5F00\u6E20\uFF0C\u4E3A\u519B\u519C\u8981\u7528\u3002",
  "#pottuntian2": "\u519C\u8005\uFF0C\u80DC\u4E4B\u672C\u4E5F\u3002",
  "#potjixi1": "\u4ECA\u63A9\u5176\u7A7A\u865A\uFF0C\u7834\u4E4B\u5FC5\u77E3\u3002",
  "#potjixi2": "\u5B58\u4EA1\u4E4B\u5206\uFF0C\u5728\u6B64\u4E00\u4E3E\u3002",
  "#potzaoxian1": "\u4E58\u80DC\u8FDB\u51FB\uFF0C\u4E00\u9F13\u4F5C\u6C14\u3002",
  "#potzaoxian2": "\u4E3A\u5EFA\u7834\u8700\u4E4B\u529F\uFF0C\u4F55\u60E7\u4E27\u8EAB\u4E4B\u9669\u3002",
  "#pot_dengai:die": "\u5FE0\u5FC3\u5929\u65E5\u53EF\u8868\uFF0C\u5948\u4F55\u4E3A\u4E71\u8D3C\u6240\u853D\u3002",
  "#pothaoshi1": "\u4E07\u8D2F\u5BB6\u8D22\uFF0C\u5C3D\u65BD\u767E\u59D3\u53C8\u4F55\u59A8\uFF1F",
  "#pothaoshi2": "\u4ECA\u6218\u4E8B\u9891\u8D77\uFF0C\u767E\u59D3\u6D41\u79BB\uFF0C\u543E\u5B89\u5FCD\u5750\u89C6\uFF1F",
  "#pothaoshi3": "\u4EE5\u5176\u65E0\u79C1\uFF0C\u6545\u80FD\u6210\u5176\u79C1\u4E5F\u3002",
  "#potdimeng1": "\u4E24\u5BB6\u8054\u76DF\u82E5\u6210\uFF0C\u5219\u65E0\u8651\u5F3A\u66F9\u4E4B\u60A3\u3002",
  "#potdimeng2": "\u4ECA\u4E3A\u5C06\u519B\u9648\u4EE5\u65F6\u52BF\uFF0C\u671B\u660E\u7F14\u76DF\u4E4B\u91CD\u4E5F\u3002",
  "#pot_lusu:die": "\u4F46\u6050\u65F6\u79FB\u4E16\u6613\uFF0C\u8054\u76DF\u4E0D\u518D\u554A\u3002",
  "#mbxiongtu1": "\u660E\u65E5\u7F6E\u9152\u8BBE\u5BB4\uFF0C\u8FD8\u671B\u4F7F\u541B\u52FF\u9189\u3002",
  "#mbxiongtu2": "\u4F7F\u541B\u75C5\u672A\u5584\u5E73\uFF0C\u6709\u5E26\u670D\u836F\u9152\uFF0C\u53EF\u53D6\u4E4B\u3002",
  "#mbxiongtu3": "\u8BF8\u845B\u606A\u6C11\u5FC3\u5C3D\u5931\uFF0C\u6B64\u5B9E\u4E3A\u5927\u597D\u4E4B\u673A\u3002",
  "#mbxiongtu4": "\u8BF8\u845B\u606A\u8DCB\u6248\u81EA\u6063\uFF0C\u5CFB\u8BF7\u4E3A\u965B\u4E0B\u9664\u4E4B\u3002",
  "#mbxianshuai1": "\u543E\u4E0D\u4E3A\u965B\u4E0B\u5206\u5FE7\uFF0C\u8C01\u4E3A\u965B\u4E0B\u5206\u5FE7\uFF1F",
  "#mbxianshuai2": "\u81E3\u5373\u7387\u5175\u9A6C\uFF0C\u5F81\u4F10\u66F9\u9B4F\u3002",
  "#mb_sunjun:die": "\u554A\u554A\uFF0C\u8BF8\u845B\u606A\uFF0C\u6C5D\u751F\u65F6\u543E\u5C1A\u4E14\u4E0D\u60E7\uFF0C\u66F4\u51B5\u6B7B\u4E4E\uFF1F",
  "#potzhongao1": "\u4E3B\u516C\u6709\u5EF6\u52A9\u529B\uFF0C\u4F55\u5FE7\u6C49\u5BA4\u96BE\u5174\uFF01",
  "#potzhongao2": "\u6B64\u756A\u65A9\u5C06\u5F97\u80DC\uFF0C\u53EA\u662F\u8FDE\u6377\u4E4B\u59CB\uFF01",
  "#potzhongao3": "\u6B64\u8EAB\u640F\u6740\u4E0D\u61C8\uFF0C\u53EA\u4E3A\u6210\u4E3B\u516C\u4E4B\u4E1A\uFF01",
  "#potzhongao4": "\u4E00\u65F6\u5F97\u5931\u4F55\u987B\u6302\u6000\uFF0C\u81EA\u6709\u518D\u5EFA\u529F\u4E1A\u4E4B\u673A\uFF01",
  "#potzhongao5": "\u543E\u8EAB\u65E0\u9700\u62C5\u5FE7\uFF0C\u8BF8\u4F4D\u8FD8\u9700\u594B\u8FDB\uFF01",
  "#potkuanggu1": "\u66F9\u8D3C\u543E\u72AC\uFF0C\u6211\u6709\u4F55\u60E7\u54C9\uFF1F",
  "#potkuanggu2": "\u6211\u5C1A\u672A\u5168\u529B\u4E00\u640F\uFF0C\u53C8\u8BD5\u95EE\u8C01\u80FD\u963B\u6321\uFF1F",
  "#potkuanggu_pot_weiyan_achieve1": "\u996E\u7F62\u8D3C\u8840\uFF0C\u770B\u6211\u518D\u7ACB\u529F\u7EE9\uFF01",
  "#potkuanggu_pot_weiyan_achieve2": "\u4E0E\u6211\u4E3A\u654C\uFF0C\u662F\u6C5D\u7B49\u6700\u5927\u7684\u4E0D\u5E78\uFF01",
  "#potkuanggu_pot_weiyan_achieve3": "\u8D3C\u5BC7\u5C1A\u672A\u5C3D\u622E\uFF0C\u6211\u5C82\u4F1A\u8FD8\u8425\uFF01",
  "#potkuanggu_pot_weiyan_achieve4": "\u53EF\u8FD8\u6709\u5F3A\u654C\uFF0C\u80FD\u8BA9\u6211\u6D45\u5C1D\u4E00\u8D25\uFF01",
  "#potkuanggu_pot_weiyan_fail1": "\u8D81\u6B64\u756A\u5C0F\u80DC\uFF0C\u518D\u56FE\u4E00\u96EA\u524D\u803B\uFF01",
  "#potkuanggu_pot_weiyan_fail2": "\u6211\u81EA\u5F53\u7387\u519B\u51FB\u8D3C\uFF0C\u5C82\u53EF\u4E3A\u65AD\u540E\u4E4B\u5C06\uFF01",
  "#potzhuangshi1": "\u82E5\u9B4F\u5BC7\u5C06\u5341\u4E07\u4E4B\u4F17\uFF0C\u5EF6\u5F53\u4E3A\u4E3B\u516C\u5C3D\u6B7C\uFF01",
  "#potzhuangshi2": "\u7EB5\u66F9\u8D3C\u4E3E\u5929\u4E0B\u8FDB\u72AF\uFF0C\u5EF6\u4EA6\u53EF\u52E0\u529B\u62D2\u9000\uFF01",
  "#potzhuangshi_pot_weiyan_achieve1": "\u4E1E\u76F8\u65E0\u9700\u591A\u8651\uFF0C\u6211\u5B9A\u80FD\u4EB2\u8EAB\u7ACB\u529F\uFF01",
  "#potzhuangshi_pot_weiyan_achieve2": "\u590F\u4FAF\u6959\u602F\u800C\u65E0\u8C0B\uFF0C\u6709\u4F55\u8BA1\u8BAE\u4E4B\u9700\uFF01",
  "#potyinzhan1": "\u5F81\u6218\u6C99\u573A\uFF0C\u5B9E\u4E43\u5E73\u751F\u5FEB\u4E8B\uFF01",
  "#potyinzhan2": "\u4E3A\u4E3B\u7834\u654C\uFF0C\u5982\u9C7C\u996E\u6C34\uFF01",
  "#potyinzhan3": "\u9B4F\u6587\u957F\u5728\u6B64\uFF0C\u5C14\u8F88\u4F55\u6562\u4E43\u5C14\uFF01",
  "#potyinzhan_pot_weiyan_achieve1": "\u65E2\u9047\u6211\u9B4F\u5EF6\uFF0C\u4F11\u518D\u5984\u60F3\u751F\u8FD8\uFF01",
  "#potyinzhan_pot_weiyan_achieve2": "\u6562\u963B\u6211\u950B\u8292\uFF0C\u81EA\u662F\u8981\u4E22\u76D4\u5F03\u7532\uFF01",
  "#potyinzhan_pot_weiyan_achieve3": "\u5F3A\u654C\u6211\u65A9\uFF0C\u575A\u7532\u6211\u6467\uFF01",
  "#potyinzhan_pot_weiyan_fail1": "\u5B81\u6218\u6B7B\u6C99\u573A\uFF0C\u7EDD\u4E0D\u5F03\u7532\u800C\u964D\uFF01",
  "#potyinzhan_pot_weiyan_fail2": "\u7EB5\u58EB\u5C11\u5175\u75B2\uFF0C\u4EA6\u53EF\u6740\u51FA\u91CD\u56F4\uFF01",
  "#potyinzhan_pot_weiyan_fail3": "\u6218\u4E8B\u4F55\u8BA1\u5175\u5C06\u591A\u5BE1\uFF0C\u4F46\u770B\u5FC3\u6000\u4E4B\u6C14\uFF01",
  "#kunfen_pot_weiyan1": "\u8EAB\u627F\u4E3B\u516C\u6DF1\u4FE1\uFF0C\u5C82\u53EF\u4E3A\u5C0F\u9519\u6240\u6270\uFF01",
  "#kunfen_pot_weiyan2": "\u524D\u8DEF\u65E2\u8270\uFF0C\u66F4\u9700\u500D\u9053\u800C\u884C\uFF01",
  "#pot_weiyan:die": "\u6B62\u4E3A\u5927\u6C49\u732E\u8EAB\uFF0C\u7EB5\u6B7B\u53C8\u6709\u4F55\u6068\uFF1F",
  "#pot_weiyan_achieve:die": "\u6218\u6B7B\u6C99\u573A\u56FA\u4E3A\u5FEB\u4E8B\uFF0C\u4E14\u5F85\u6765\u751F\u770B\u5927\u6C49\u5174\u590D\uFF01",
  "#pot_weiyan_fail:die": "\u4E0D\u6028\u5C0F\u4EBA\u6784\u9677\uFF0C\u53EA\u6068\u4E3B\u516C\u96C4\u5FD7\u672A\u6210\u2026\u2026",
  "#mbrunwei1": "\u4EE5\u59BE\u8EAB\u5FAE\u8EAF\uFF0C\u4EA6\u53EF\u5949\u53D4\u59B9\u65E0\u865E\u3002",
  "#mbrunwei2": "\u59BE\u529B\u867D\u5FAE\uFF0C\u7136\u8DB3\u6311\u4E00\u80A9\u5BB6\u8BA1\u3002",
  "#mbrunwei3": "\u541B\u7B49\u56F0\u987F\u672A\u89E3\uFF0C\u6211\u5C82\u53EF\u534A\u9014\u800C\u5E9F\u3002",
  "#mbrunwei4": "\u6709\u820D\u6709\u5F97\uFF0C\u6B64\u56FA\u81EA\u7136\u4E4B\u7406\u3002",
  "#mbshuanghuai1": "\u5973\u5B50\u6709\u8282\uFF0C\u5B81\u5170\u6467\u7389\u6298\uFF0C\u65E0\u8D1F\u5FC3\u8FDD\u613F\u3002",
  "#mbshuanghuai2": "\u8C26\u5219\u5FB7\u4E4B\u67C4\uFF0C\u987A\u5219\u5987\u4E4B\u884C\u3002",
  "#mbshuanghuai3": "\u989C\u5B50\u8D35\u4E8E\u80FD\u6539\uFF0C\u4EF2\u5C3C\u5609\u5176\u4E0D\u8D30\uFF0C\u800C\u51B5\u5987\u4EBA\u8005\u54C9!",
  "#mb_luyusheng:die": "\u6709\u8FB1\u5BB6\u65CF\u4E4B\u8363\uFF0C\u4EA6\u8D1F\u7236\u4EB2\u4E4B\u671B\u3002",
  "#mbganggeng1": "\u72AF\u989C\u6562\u8C0F\uFF0C\u4F55\u60E7\u4E00\u6B7B\u4E4E\uFF1F",
  "#mbganggeng2": "\u4E30\u6709\u826F\u8A00\uFF0C\u5C06\u519B\u4F55\u4E0D\u7EB3\u4E4B\uFF1F",
  "#mbganggeng3": "\u5C06\u519B\u4ECA\u5F97\u5929\u65F6\uFF0C\u6B64\u6218\u5FC5\u53EF\u80DC\u4E4B\u3002",
  "#mbganggeng4": "\u5509!\u5927\u4E8B\u53BB\u77E3\uFF0C\u5927\u4E8B\u53BB\u77E3!",
  "#mbsijian1": "\u82E5\u53EF\u529D\u5F97\u4E3B\u516C\uFF0C\u4E30\u6B7B\u4E4B\u65E0\u6094!",
  "#mbsijian2": "\u90C1\u5BC4\u4E8E\u5FC3\uFF0C\u4E30\u4E0D\u5410\u4E0D\u5FEB!",
  "#mb_tianfeng:die": "\u7528\u4EBA\u4E0D\u7591\uFF0C\u7591\u4EBA\u4E0D\u7528\uFF0C\u4E3B\u516C\u5C82\u4E0D\u77E5\u6B64\u7406\uFF1F",
  "#mbchizhang1": "\u5B59\u6743\u5C61\u5C61\u72AF\u6211\uFF0C\u5FC5\u5C06\u5176\u751F\u64D2\u6CC4\u6124!",
  "#mbchizhang2": "\u7AD6\u5B50\uFF0C\u5B89\u6562\u53E3\u51FA\u72C2\u8A00\uFF01",
  "#mbduanyang1": "\u4F17\u58EB\u5411\u524D\uFF0C\u9000\u8005\u7ACB\u65A9\uFF01",
  "#mbduanyang2": "\u5927\u80C6\u7AD6\u5B50\uFF0C\u5B89\u6562\u4E71\u6211\u519B\u5FC3!",
  "#mbduanyang3": "\u8BF8\u5C06\u6240\u4E3A\u751A\u662F\u5F97\u5F53\uFF0C\u543E\u5B89\u53EF\u4E0D\u8D4F\uFF1F",
  "#mb_huangzu:die": "\u4EBA\u9A82\u6C5D\u7236\u4F5C\u953B\u9521\u516C\uFF0C\u5948\u4F55\u4E0D\u6740\uFF1F",
  "#mbchenshe1": "\u6B64\u7B49\u4F59\u515A\uFF0C\u975E\u4E3A\u9996\u6076\uFF0C\u8BF7\u66F9\u516C\u514D\u4E8E\u884C\u5211\u3002",
  "#mbchenshe2": "\u7530\u94F6\u3001\u82CF\u4F2F\u65E2\u7834\uFF0C\u4F59\u515A\u590D\u4F55\u8651\u54C9\uFF1F",
  "#mbchenshe3": "\u4ECA\u8005\u5343\u4EBA\u5F97\u751F\uFF0C\u5168\u8D56\u66F9\u516C\u6069\u5FB7\u3002",
  "#mbxiugeng1": "\u65E2\u53D7\u6B64\u6258\uFF0C\u5B89\u53EF\u8D1F\u66F9\u516C\u4E4B\u4EFB!",
  "#mbxiugeng2": "\u76F8\u571F\u5904\u6C11\uFF0C\u8BA1\u6C11\u7F6E\u540F\uFF0C\u65B9\u53EF\u6210\u5C6F\u7530\u4E4B\u529F\u3002",
  "#mbxiugeng3": "\u767E\u59D3\u7ADE\u529D\u4E50\u4E1A\uFF0C\u5B9E\u662F\u4EBA\u95F4\u4E50\u571F\u3002",
  "#mbxiugeng4": "\u6240\u5E78\u98CE\u8C03\u96E8\u987A\uFF0C\u5C81\u5C81\u4ED3\u5EEA\u4E30\u5B9E\u3002",
  "#mbqingdao1": "\u4E0A\u4E0D\u6B3A\u541B\uFF0C\u4E0B\u4E0D\u8650\u6C11\uFF0C\u6B64\u4E3A\u5B98\u4E4B\u9053\u4E5F\u3002",
  "#mbqingdao2": "\u4E3A\u5B98\u4E4B\u6CD5\uFF0C\u60DF\u6709\u4E09\u4E8B\uFF0C\u66F0\u6E05\u3001\u66F0\u614E\u3001\u66F0\u52E4\u3002",
  "#guoyuan:die": "\u543E\u4E00\u751F\u6E05\u4FED\uFF0C\u6B7B\u4EA6\u5F53\u8584\u846C\u3002",
  "#potfuji1": "\u6B64\u7B26\u4E0A\u683C\u795E\u660E\uFF0C\u4E0B\u901A\u5E7D\u5E9C\uFF0C\u6709\u8BF8\u822C\u4E4B\u795E\u6548\u3002",
  "#potfuji2": "\u543E\u6240\u4E66\u4E4B\u7B26\u4E0A\u53EF\u97AD\u7B1E\u767E\u9B3C\uFF0C\u66F4\u51B5\u4E9B\u8BB8\u5C0F\u75BE\u3002",
  "#potfuji3": "\u5929\u5730\u6709\u5E38\u6CD5\uFF0C\u4E0D\u5931\u94E2\u5206\u4E5F\u3002",
  "#potfuji4": "\u5F97\u5929\u610F\u8005\u5BFF\uFF0C\u5931\u5929\u610F\u8005\u4EA1\u3002",
  "#potfuji5": "\u5929\u8005\u517B\u4EBA\u547D\uFF0C\u5730\u8005\u517B\u4EBA\u5F62\u3002",
  "#potdaozhuan1": "\u543E\u627F\u5929\u9053\u6CD5\uFF0C\u95ED\u5176\u51F6\u6076\u4E4B\u8DEF\uFF0C\u5F00\u5929\u592A\u5E73\u4E4B\u9636\u3002",
  "#potdaozhuan2": "\u5E78\u6B32\u62A5\u5929\u5730\u4E4B\u529F\u800C\u5F97\u5BFF\u8005\uFF0C\u52AA\u529B\u4FE1\u9053\u52FF\u61C8\u3002",
  "#potdaozhuan3": "\u4E0D\u5B66\u65E0\u6C42\u8D24\uFF0C\u4E0D\u8015\u65E0\u6C42\u6536\uFF0C\u5B50\u77E5\u4E4B\u4E4E\uFF1F",
  "#potdaozhuan4": "\u54C0\u54C9\uFF0C\u6709\u5FD7\u4E4B\u58EB\uFF0C\u65E9\u8BA1\u65E9\u8BA1\uFF0C\u65E0\u8D1F\u4ECA\u8A00\u3002",
  "#pot_yuji:die": "\u5B50\u4E3A\u611A\u8005\uFF0C\u5C1A\u8FF7\u4E0D\u4FE1\u9053\uFF0C\u5815\u5351\u8D31\u82E6\uFF0C\u5C82\u4E0D\u54C0\u54C9!",
  "#pot_yuji_shadow:die": "\u5B50\u601D\u5176\u610F\u65E0\u90AA\u503E\uFF0C\u79EF\u5FB7\u7D2F\u884C\u9053\u81EA\u6210\u3002",
  "#mbkuangxiang1": "\u543E\u4E0E\u76CA\u5DDE\u6709\u901A\u5BB6\u4E4B\u597D\uFF0C\u5B89\u5FCD\u5176\u8BF8\u5B59\u53D7\u5BB3\uFF1F",
  "#mbkuangxiang2": "\u4F10\u9C81\u4E4B\u4E8B\uFF0C\u543E\u53EF\u4E3A\u541B\u4E4B\u52A9\u529B\u3002",
  "#mbkuangxiang3": "\u5321\u541B\u8F85\u653F\uFF0C\u4E08\u592B\u4E4B\u4EFB\u4E5F\u3002",
  "#mbxuye1": "\u4ECA\u4E16\u5B9C\u987B\u5175\u4F4D\uFF0C\u4E14\u53EC\u6C49\u660C\u8CE8\u6C11\u4E3A\u5175\u3002",
  "#mbxuye2": "\u52DF\u5175\u4F46\u4E3A\u5FA1\u654C\uFF0C\u5C82\u6562\u6000\u6709\u8D30\u5FC3\uFF1F",
  "#mbxuye3": "\u4ECA\u5929\u4E0B\u6270\u4E71\uFF0C\u6CBB\u4E0B\u5C82\u53EF\u65E0\u4EBA\uFF1F",
  "#pangxi:die": "\u543E\u6551\u541B\u8BF8\u5B50\uFF0C\u5E7F\u6709\u5321\u8944\uFF0C\u5DDE\u7267\u5B89\u53EF\u7591\u6211\uFF1F",
  "#mbzhuji1": "\u6709\u6B64\u91D1\u6C64\u4E4B\u56FA\uFF0C\u4F55\u60E7\u8FDC\u5F81\u4E4B\u654C\u3002",
  "#mbzhuji2": "\u7532\u575A\u5175\u5229\uFF0C\u654C\u519B\u81EA\u662F\u96BE\u653B\u3002",
  "#mbzhuji3": "\u8D77\u697C\u6A79\uFF0C\u4FEE\u5668\u5907\uFF0C\u4EE5\u5FA1\u654C\u5BC7\u3002",
  "#mbzhuji4": "\u82E5\u65E0\u57CE\u7532\u4E4B\u575A\uFF0C\u4F55\u4EE5\u62D2\u654C\u4E4B\u5916\u3002",
  "#mbganjue1": "\u575A\u6BC5\u679C\u6562\uFF0C\u52C7\u800C\u6709\u51B3\uFF0C\u5927\u4E08\u592B\u5F53\u5982\u662F\u4E5F\u3002",
  "#mbganjue2": "\u5C06\u8D35\u53CA\u65F6\u5E94\u53D8\uFF0C\u65E9\u6E83\u654C\u519B\u3002",
  "#sunsh\xE1o:die": "\u81F3\u5C0A\u6069\u9047\uFF0C\u81E3\u6050\u4E0D\u80FD\u62A5\u8FD8\u2026\u2026",
  "#mbjianji1": "\u5148\u64D2\u5218\u5907\uFF0C\u540E\u56FE\u5415\u5E03\uFF0C\u5219\u5F90\u5DDE\u53EF\u5F97\u4E5F\u3002",
  "#mbjianji2": "\u4ECA\u65E5\u4E0D\u53EF\u529B\u6218\uFF0C\u9700\u4EE5\u8BA1\u56FE\u8C0B\u3002",
  "#mbjianji3": "\u5218\u5907\u6613\u53D6\uFF0C\u4F46\u6050\u5415\u5E03\u76F8\u6551\uFF0C\u6545\u9700\u4EE5\u95F4\u8BA1\u56FE\u4E4B\u3002",
  "#mbyuanmo1": "\u67D0\u4ECA\u732E\u4E00\u8BA1\uFF0C\u53EF\u4F7F\u5218\u5907\u5373\u65E5\u5C31\u64D2\u3002",
  "#mbyuanmo2": "\u5B59\u7B56\u636E\u957F\u6C5F\u4E4B\u9669\uFF0C\u5175\u7CBE\u826F\u5E7F\uFF0C\u672A\u53EF\u56FE\u4E5F\u3002",
  "#mbyuanmo3": "\u4ECA\u5F53\u5148\u4F10\u5218\u5907\uFF0C\u7136\u540E\u56FE\u53D6\u5B59\u7B56\u672A\u8FDF\u3002",
  "#mb_yanghong:die": "\u4ECA\u65E5\u56FA\u6B7B\uFF0C\u6B7B\u53C8\u4F55\u60E7\u3002",
  "#potwanglie1": "\u4E0A\u5C06\u8005\uFF0C\u4F46\u5EFA\u4ECA\u65E5\u4E4B\u529F\uFF0C\u4E0D\u52D8\u5F80\u6614\u4E4B\u70C8\u3002",
  "#potwanglie2": "\u4E00\u4EBA\u4E4B\u5175\uFF0C\u5982\u9707\u5982\u9706\uFF0C\u9706\u9706\u51A5\u51A5\uFF0C\u5929\u4E0B\u7686\u60CA!",
  "#pothongyi1": "\u975E\u5F18\u4E0D\u80FD\u80DC\u5176\u91CD\uFF0C\u975E\u6BC5\u65E0\u4EE5\u81F4\u5176\u8FDC\u3002",
  "#pothongyi2": "\u58EB\u4E0D\u53EF\u4EE5\u4E0D\u5F18\u6BC5\uFF0C\u4EFB\u91CD\u800C\u9053\u8FDC\u3002",
  "#pothongyi3": "\u7EB5\u5177\u4E07\u9669\uFF0C\u4EA6\u9700\u4E00\u8BD5\u3002",
  "#pothongyi4": "\u8DEF\u867D\u5343\u91CC\uFF0C\u884C\u5219\u5C06\u81F3\u3002",
  "#pot_chendao:die": "\u5148\u5E1D\u529F\u4E1A\uFF0C\u7EC8\u6B62\u4E8E\u6B64\u4E4E\uFF1F",
  "#potguansha1": "\u5982\u6B64\u575A\u58C1\u53EF\u6210\uFF0C\u867D\u91D1\u6C64\u4E4B\u56FA\uFF0C\u672A\u80FD\u8FC7\u4E5F\u3002",
  "#potguansha2": "\u4ECA\u8D81\u5929\u5BD2\uFF0C\u53EF\u704C\u6C99\u4E3A\u57CE\uFF0C\u4E0D\u8FC7\u8FBE\u6653\u4E4B\u529F\u3002",
  "#potjiyu1": "\u4E1E\u76F8\u4ECA\u4E0E\u8D3C\u6218\uFF0C\u5F53\u5373\u7B51\u8425\u5BE8\uFF0C\u4EE5\u5FA1\u654C\u53D8\u4E5F\u3002",
  "#potjiyu2": "\u4E1E\u76F8\u82F1\u660E\u4E00\u4E16\uFF0C\u5C82\u4E3A\u6B64\u4E8B\u6240\u8FF7\uFF1F",
  "#potjiyu3": "\u4E09\u519B\u65E2\u51FA\uFF0C\u8425\u4E3A\u9996\u52A1\uFF0C\u5B89\u53EF\u4E0D\u7B51\u57CE\u4EE5\u5FA1\u4E4E\uFF1F",
  "#pot_lougui:die": "\u4E1E\u76F8\u7559\u6B65\uFF0C\u8001\u592B\u544A\u8F9E\u3002",
  "#pothanzhan1": "\u541B\u58EE\u60C5\u70C8\u80C6\uFF0C\u67D0\u5FC5\u5F53\u5949\u966A\uFF01",
  "#pothanzhan2": "\u54FC\uFF01\u4F60\u6211\u518D\u6597\u4E00\u756A\uFF0C\u65B9\u77E5\u5B70\u4E3A\u9738\u738B\uFF01",
  "#potzhanlie1": "\u541B\u5934\u5DF2\u5728\u6B64\uFF0C\u8FD8\u4E0D\u6388\u9996\u6765\u964D\uFF01",
  "#potzhanlie2": "\u4E14\u770B\u6B64\u7BAD\u4E4B\u4E0B\uFF0C\u7109\u6709\u5077\u751F\u4E4B\u4EBA\uFF1F",
  "#potzhanlie3": "\u54FC\uFF0C\u6C5D\u8FD8\u80FD\u6218\u5426\uFF1F",
  "#potzhenfeng1": "\u524D\u756A\u672A\u89C1\u9AD8\u4E0B\uFF0C\u6B64\u756A\u5B9A\u51B3\u751F\u6B7B\uFF01",
  "#potzhenfeng2": "\u5929\u9053\u62E9\u4E49\u800C\u8944\uFF0C\u82F1\u96C4\u5F85\u673A\u800C\u80DC\uFF01",
  "#potzhenfeng3": "\u5F85\u543E\u91CD\u632F\u5175\u9A6C\uFF0C\u80DC\u8D1F\u72B9\u672A\u53EF\u77E5\uFF01",
  "#potzhenfeng4": "\u6709\u80C6\u6C14\u8005\uFF0C\u968F\u67D0\u524D\u53BB\u4E00\u6218\uFF01",
  "#pot_taishici:die": "\u8EAB\u5F81\u5927\u4E49\uFF0C\u9B42\u5FF5\u6C5F\u4E1C\u2026\u2026"
};
const characterSort = {
  bingshi_qi: ["pot_zhangren", "pot_lougui", "pot_yuji", "mb_xiahoushang", "sunsh\xE1o", "mb_yanghong", "pot_dengai", "pot_lvyi", "pot_xiahouba", "pot_heqi"],
  bingshi_zheng: ["pot_chenjiao", "guoyuan", "pot_taishici", "pot_chendao", "mb_tianfeng", "pot_chenqun", "pot_chengpu"],
  bingshi_shi: ["pot_weiyan", "mb_huangzu", "pot_dongzhao", "pangxi", "mb_zhangyan", "mb_chenzhi", "sp_zhonghui", "pot_zhouyu", "pot_xiaoqiao", "pot_sunchen", "mb_sunjun"],
  bingshi_jie: ["pot_xinxianying", "pot_lusu", "mb_luyusheng", "pot_huanjie", "pot_zanghong", "pot_caozhen"]
};
const characterSortTranslate = {
  bingshi_qi: "\u5175\u52BF\u7BC7\xB7\u5947",
  bingshi_zheng: "\u5175\u52BF\u7BC7\xB7\u6B63",
  bingshi_shi: "\u5175\u52BF\u7BC7\xB7\u52BF",
  bingshi_jie: "\u5175\u52BF\u7BC7\xB7\u8282"
};
game.import("character", function() {
  return {
    name: "bingshi",
    connect: true,
    character: { ...characters },
    characterSort: {
      bingshi: characterSort
    },
    characterFilter: { ...characterFilters },
    characterTitle: { ...characterTitles },
    dynamicTranslate: { ...dynamicTranslates },
    characterIntro: { ...characterIntro },
    card: { ...cards },
    skill: { ...skills },
    perfectPair: { ...perfectPairs },
    translate: { ...translates, ...voices, ...characterSortTranslate },
    pinyins: { ...pinyins }
  };
});
