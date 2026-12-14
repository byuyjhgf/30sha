import { get, lib, _status, game, ui } from "noname";
const characters = {
  huan_noname: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["noname_gongchuang", "huan_duocai", "noname_changeGroup"],
    names: "null|\u65E0"
  },
  noname: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["noname_zhuyuan", "noname_duocai"],
    names: "null|\u65E0"
  },
  ns_shijian: {
    sex: "female",
    group: "key",
    hp: 4,
    skills: ["nspianwu"]
  },
  ns_huangchengyan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["nslongyue", "nszhenyin"]
  },
  ns_sunchensunjun: {
    sex: "male",
    group: "wu",
    hp: 5,
    skills: ["nsxianhai", "nsxingchu"],
    names: "\u5B59|\u7D9D-\u5B59|\u5CFB"
  },
  ns_yuanxi: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["nsshengyan", "nsdaizhan"]
  },
  ns_caoshuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["nsjiquan", "nsfuwei"]
  },
  ns_sunyi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["nsguolie"]
  },
  ns_huangwudie: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["nsdiewu", "nslingying", "nspojian"]
  },
  ns_chentai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["nsweiyuan", "nsjuxian"],
    clans: ["\u988D\u5DDD\u9648\u6C0F"]
  },
  ns_zhangning: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["nsfuzhou", "nsguidao", "nstaiping"]
  },
  ns_yanghu: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["nsbizhao", "nsqingde", "nsyidi"],
    hasHiddenSkill: true
  },
  ns_zanghong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["nsshimeng"]
  },
  ns_ruanji: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["nsshizui", "nsxiaoye"]
  },
  ns_limi: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["nstuilun"]
  },
  ns_zhonglimu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["nskuanhuai", "nsdingbian"],
    names: "\u949F\u79BB|\u7267"
  },
  prp_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["nsxingyun", "nshanlang"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  ns_zhangwei: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["nsqiyue", "nsxuezhu"]
  },
  diy_wenyang: {
    sex: "male",
    group: "wei",
    hp: 4,
    maxHp: 6,
    skills: ["lvli", "choujue"]
  },
  ns_zuoci: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nsxinsheng", "nsdunxing"]
  },
  ns_lvzhi: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["nsnongquan", "nsdufu"],
    names: "\u5415|\u96C9"
  },
  ns_wangyun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["liangji", "jugong", "chengmou"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  ns_nanhua: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nshuanxian", "nstaiping_nh", "nsshoudao"],
    names: "\u5E84|\u5468"
  },
  ns_nanhua_left: {
    sex: "male",
    group: "qun",
    hp: 2,
    skills: [],
    isUnseen: true,
    names: "null|null"
  },
  ns_nanhua_right: {
    sex: "female",
    group: "qun",
    hp: 2,
    skills: [],
    isUnseen: true,
    names: "null|null"
  },
  ns_huamulan: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["nscongjun", "xiaoji", "gongji"],
    names: "null|null"
  },
  ns_huangzu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["nsjihui", "nsmouyun"]
  },
  ns_jinke: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["nspinmin", "nsshishou"],
    names: "\u59DC|\u8346\u8F72"
  },
  ns_yanliang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["nsduijue", "nsshuangxiong", "dualside"],
    dualSideCharacter: "ns_wenchou"
  },
  ns_wenchou: {
    sex: "male",
    group: "qun",
    hp: 2,
    skills: ["nsguanyong", "dualside"],
    isUnseen: true
  },
  ns_caocao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["nscaiyi", "nsgefa", "nshaoling"]
  },
  ns_caocaosp: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nsjianxiong", "nsxionglue"]
  },
  ns_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["nsguanxing", "kongcheng", "nsyunxing"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  ns_wangyue: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["nsjianshu", "nscangjian"]
  },
  ns_yuji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nsyaowang", "nshuanhuo"]
  },
  ns_xinxianying: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["nsdongcha", "nscaijian", "nsgongjian"]
  },
  ns_guanlu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["nsbugua", "nstuiyan", "nstianji"]
  },
  ns_simazhao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["nszhaoxin", "nsxiuxin", "nsshijun"],
    names: "\u53F8\u9A6C|\u662D"
  },
  ns_sunjian: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["nswulie", "nshunyou", "nscangxi"]
  },
  ns_duangui: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nscuanquan", "nsjianning", "nschangshi", "nsbaquan"]
  },
  ns_zhangbao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nsfuhuo", "nswangfeng"]
  },
  ns_masu: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["nstanbing", "nsxinzhan"]
  },
  ns_zhangxiu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["nsbaiming", "nsfuge"]
  },
  ns_lvmeng: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["nsqinxue", "nsbaiyi"]
  },
  ns_shenpei: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nshunji", "shibei"]
  },
  ns_yujisp: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nsguhuo"]
  },
  ns_yangyi: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["nsjuanli", "nsyuanchou"]
  },
  ns_liuzhang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nsanruo", "nsxunshan", "nskaicheng"]
  },
  ns_xinnanhua: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["ns_xiandao", "ns_xiuzheng", "ns_chuanshu"],
    names: "\u5E84|\u5468"
  },
  ns_caimao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["nsdingzhou"]
  },
  ns_luyusheng: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["nshuaishuang", "nsfengli"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  ns_chengpu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["decadelihuo", "decadechunlao"]
  },
  ns_sundeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xinkuangbi"]
  },
  ns_duji: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xinfu_andong", "xinyingshi"]
  },
  ns_mengyou: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["nsmanzhi"]
  },
  junk_zhangrang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["junktaoluan"],
    trashBin: ["sex:male_castrated"]
  },
  old_bulianshi: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["anxu", "zhuiyi"]
  },
  ol_maliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["zishu", "xinyingyuan"]
  },
  junk_liubei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["junkrende", "jijiang"],
    isZhugong: true
  },
  junk_huangyueying: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["junkjizhi", "junkqicai"]
  },
  junk_lidian: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xunxun", "junkwangxi"]
  },
  junk_duanwei: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["langmie"]
  },
  junk_xuyou: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nzry_chenglve", "junkshicai", "nzry_cunmu"]
  },
  junk_guanyu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olsbfumeng", "olsbguidao"]
  },
  junk_liuyan: {
    sex: "male",
    group: "qun",
    hp: 4,
    maxHp: 6,
    skills: ["olpianan", "olyinji", "olkuisi"]
  },
  zhangren: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["chuanxin", "zfengshi"]
    //xdm我打赢复活赛了，虽然在垃圾桶里
  }
};
const cards = {
  nsfuzhou_card: {
    fullskin: true,
    type: "delay",
    wuxieable: false,
    modTarget(card, player, target) {
      return lib.filter.judge(card, player, target);
    },
    enable(card, player) {
      return player.canAddJudge(card);
    },
    filterTarget(card, player, target) {
      return lib.filter.judge(card, player, target) && player === target;
    },
    judge(card) {
      if (get.color(card) === "red") {
        return 0;
      }
      return -4;
    },
    async effect({ cards: cards2, _result: result2, player }) {
      const source = cards2[0].storage.nsfuzhou_source;
      if (!source || !source.isIn()) {
        return;
      }
      source.line(player, "thunder");
      switch (result2.color) {
        case "black":
          player.damage({
            source,
            num: source.storage.nsfuzhou_damage ? 2 : 1,
            nature: "thunder"
          });
          player.chooseToDiscard({ position: "he", forced: true });
          break;
        case "red":
          source.draw(2);
          if (typeof player.storage.nsfuzhou_num !== "number") {
            player.storage.nsfuzhou_num = 0;
          }
          if (source.storage.nsfuzhou_draw) {
            player.recover();
            player.draw();
            player.storage.nsfuzhou_num++;
          } else {
            player.storage.nsfuzhou_num--;
          }
          player.addTempSkill("nsfuzhou_num");
          player.markSkill("nsfuzhou_num");
          break;
      }
    },
    ai: {
      basic: {
        order: 1,
        useful: 0,
        value: 0
      },
      result: {
        target: -1
      },
      tag: {
        damage: 0.5,
        natureDamage: 0.5,
        thunderDamage: 0.5
      }
    }
  },
  //DIY\u6C60\uFF1A\u9EC4\u76D6\uFF08\u7BA1\u7406\u5458\u7070\u5EA6\uFF09
  diy_huanggai: {
    sex: "male",
    group: "wu",
    hp: 1,
    skills: ["diy_tianrou"]
  },
};
const pinyins = {};
const skills = {
  //幻小无
  noname_gongchuang: {
    forced: true,
    trigger: { player: "phaseZhunbeiBegin" },
    logTarget: () => game.filterPlayer().sortBySeat(),
    async content(event, trigger, player) {
      var _a, _b;
      const { targets } = event;
      await game.doAsyncInOrder(targets, async (target) => {
        const cards3 = target.getCards("he");
        let result2;
        if (!(cards3 == null ? void 0 : cards3.length)) {
          result2 = { bool: false };
        } else {
          result2 = await target.chooseToGive(player, "he", `\u5171\u521B\uFF1A\u662F\u5426\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\u5426\u5219\u4EE4\u5176\u83B7\u5F972\u679A\u201C\u6F0F\u6D1E\u201D\uFF08\u81F3\u591A24\u679A\uFF09`).set("ai", (card) => {
            const { sourcex, player: player2 } = get.event();
            const att = get.attitude(player2, sourcex);
            if (sourcex == player2) {
              if (get.position(card) == "e") {
                return -get.value(card, player2);
              }
              return 0;
            }
            if (att > 0) {
              return get.value(card, sourcex) - 4;
            }
            return 5 - get.value(card, player2);
          }).set("sourcex", player).forResult();
        }
        if (!(result2 == null ? void 0 : result2.bool)) {
          get.info(event.name).addMark(player, 2);
          target.chat("\u4E0D\u7ED9\uFF01");
          await game.delayx();
        }
      });
      const give_map = /* @__PURE__ */ new Map();
      const assigned = [];
      if (_status.connectMode) {
        game.broadcastAll(function() {
          _status.noclearcountdown = true;
        });
      }
      while (assigned.length < 4 && player.hasCard((card) => !card.hasGaintag("noname_gongchuang_assigned"), "he")) {
        const result2 = await player.chooseCardTarget({
          prompt: `\u5171\u521B\uFF1A\u4F60\u53EF\u4EE5\u5206\u914D\u81F3\u591A\u56DB\u5F20\u724C\uFF0C\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u5361\u724C\u548C\u76EE\u6807`,
          filterCard(card) {
            if (card.hasGaintag("noname_gongchuang_assigned")) {
              return false;
            }
            return true;
          },
          selectCard: [1, 4 - assigned.length],
          filterTarget: true,
          position: "he",
          ai1: (card) => {
            if (!ui.selected.cards.length) {
              return 1;
            }
            return 0;
          },
          ai2: (target) => {
            const player2 = get.player(), card = ui.selected.cards[0];
            const val = target.getUseValue(card);
            if (val > 0) {
              return val * get.attitude(player2, target) * 2;
            }
            return get.value(card, target) * get.attitude(player2, target);
          }
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length) && ((_b = result2.targets) == null ? void 0 : _b.length)) {
          const {
            cards: cards3,
            targets: [target]
          } = result2;
          player.addGaintag(cards3, "noname_gongchuang_assigned");
          assigned.addArray(cards3);
          give_map.set(target, (give_map.get(target) || []).concat(cards3));
        } else {
          break;
        }
      }
      if (_status.connectMode) {
        game.broadcastAll(function() {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      player.line(Array.from(give_map.keys()), "green");
      for (const target of Array.from(give_map.keys()).sortBySeat()) {
        game.log(target, "\u4ECE", player, `\u83B7\u5F97\u4E86${get.cnNumber(give_map.get(target).length)}\u5F20\u724C`);
      }
      const cards2 = Array.from(give_map.values()).flat();
      await game.loseAsync({
        gain_list: Array.from(give_map.entries()),
        giver: player,
        player,
        cards: cards2,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
      if (cards2.length >= 2) {
        player.addTempSkill(`${event.name}_directHit`);
      }
      if (cards2.length >= 4) {
        player.addTempSkill(`${event.name}_draw`);
      }
    },
    addMark(player, num) {
      num = Math.min(num, 24 - player.countMark("noname_gongchuang"));
      if (num > 0) {
        player.addMark("noname_gongchuang", num);
      }
    },
    removeMark(player, num) {
      player.removeMark("noname_gongchuang", num);
    },
    markimage: "image/card/noname_bug.png",
    intro: {
      name: "\u5171\u521B\uFF08\u6F0F\u6D1E\uFF09",
      name2: "\u6F0F\u6D1E",
      markcount: "mark",
      content: "mark"
    },
    subSkill: {
      assigned: {
        name: "\u5DF2\u5206\u914D"
      },
      directHit: {
        charlotte: true,
        priority: 10,
        forced: true,
        popup: false,
        trigger: {
          player: "useCard"
        },
        async content(event, trigger, player) {
          game.log(trigger.card, "\u4E0D\u53EF\u54CD\u5E94");
          trigger.directHit.addArray(game.players.concat(game.dead));
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return;
          }
        }
      },
      draw: {
        charlotte: true,
        trigger: {
          player: "useCard"
        },
        priority: 9,
        forced: true,
        async content(event, trigger, player) {
          await player.draw("nodelay");
        }
      }
    }
  },
  huan_duocai: {
    enable: "phaseUse",
    filter(event, player) {
      return player.countMark("noname_gongchuang") >= 4;
    },
    getSkills(player, target) {
      const skills2 = target.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        if (!info || info.charlotte || info.unique && !info.gainable || player.hasSkill(skill, null, false, false)) {
          return false;
        }
        return true;
      });
      return skills2;
    },
    filterTarget(card, player, target) {
      return target != player && get.info("huan_duocai").getSkills(player, target).length;
    },
    async content(event, trigger, player) {
      get.info("noname_gongchuang").removeMark(player, 4);
      const { target } = event;
      const skills2 = get.info(event.name).getSkills(player, target);
      let result2;
      if (skills2.length == 1) {
        result2 = { bool: true, links: skills2 };
      } else {
        result2 = await player.chooseButton([`\u591A\u5F69\uFF1A\u83B7\u5F97${get.translation(target)}\u7684\u4E00\u4E2A\u6280\u80FD`, [skills2, "skill"]], true).set("ai", (button) => get.skillRank(button.link, "inout")).forResult();
      }
      const { links } = result2;
      if (links == null ? void 0 : links.length) {
        const [skill] = links;
        player.flashAvatar(event.name, target.name);
        await player.addAdditionalSkills(`${event.name}_${target.playerid}`, skill, true);
        if (!get.info(skill).persevereSkill) {
          target.markAuto(`${event.name}_blocker`, skill);
        }
        target.addTempSkill(`${event.name}_blocker`, { player: "phaseAfter" });
      }
    },
    ai: {
      order: 7,
      result: { target: -1 },
      combo: "noname_gongchuang"
    },
    group: ["huan_duocai_target", "huan_duocai_damage"],
    subSkill: {
      target: {
        trigger: { target: "useCardToTarget" },
        filter(event, player) {
          return event.player != player && player.countMark("noname_gongchuang") > 0;
        },
        logTarget: "player",
        prompt2: (event, player) => `\u79FB\u53BB1\u679A\u201C\u6F0F\u6D1E\u201D\u4EE4${get.translation(event.card)}\u5BF9\u4F60\u65E0\u6548`,
        check(event, player) {
          return get.effect(player, event.card, event.player, player) < 0;
        },
        async content(event, trigger, player) {
          get.info("noname_gongchuang").removeMark(player, 1);
          game.log(trigger.card, "\u5BF9", player, "\u65E0\u6548");
          trigger.getParent().excluded.add(player);
        }
      },
      damage: {
        trigger: { player: "damageEnd" },
        filter(event, player) {
          var _a;
          return (_a = event.source) == null ? void 0 : _a.isIn();
        },
        logTarget: "source",
        prompt2(event, player) {
          return `\u5BF9\u5176\u53D1\u52A8\u4E00\u6B21\u3016\u5171\u521B\u3017`;
        },
        check: () => true,
        async content(event, trigger, player) {
          const next = game.createEvent("noname_gongchuang");
          next.player = player;
          next.targets = event.targets;
          next.setContent(get.info("noname_gongchuang").content);
          player.logSkill("noname_gongchuang", event.targets);
          await next;
        }
      },
      blocker: {
        charlotte: true,
        init(player, skill) {
          player.addSkillBlocker(skill);
        },
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeSkillBlocker(skill);
          game.players.forEach((target) => target.removeAdditionalSkills(`huan_duocai_${player.playerid}`));
        },
        skillBlocker(skill, player) {
          return player.getStorage("huan_duocai_blocker").includes(skill);
        },
        markimage: "image/card/noname_blocker.png",
        mark: true,
        intro: {
          content: (storage, player, skill) => (storage == null ? void 0 : storage.length) ? `\u5931\u6548\u6280\u80FD\uFF1A${get.translation(storage)}` : "\u65E0\u5931\u6548\u6280\u80FD"
        }
      }
    }
  },
  noname_changeGroup: {
    charlotte: true,
    forced: true,
    popup: false,
    trigger: {
      player: ["changeHp", "enterGame"],
      global: "phaseBefore"
    },
    filter(event, player) {
      if (event.name != "changeHp") {
        return event.name != "phase" || game.phaseNumber == 0;
      }
      return event.player.getHp() > 0;
    },
    async content(event, trigger, player) {
      const list = ["wu", "wei", "shu", "qun"];
      const hp = player.getHp();
      if (hp > 0 && hp < 5) {
        const group = list[hp - 1];
        if (player.group != group) {
          await player.changeGroup(group);
        }
      }
      if (hp > 4 && player.group != "shen") {
        await player.changeGroup("shen");
      }
    }
  },
  //诗笺
  nspianwu: {
    skillTrigger(triggerName, player, skill) {
      var next = game.createEvent(triggerName, false);
      next.player = player;
      next.skill = skill;
      next.setContent(async (event, trigger, player2) => {
        event.trigger(event.name);
      });
    },
    init(player, skill) {
      lib.skill[skill].skillTrigger("shijian_init", player, skill);
    },
    onremove(player, skill) {
      lib.skill[skill].skillTrigger("shijian_removeSkill", player, skill);
    },
    audio: 4,
    trigger: {
      global: "phaseBefore",
      player: ["damageEnd", "phaseJieshuBegin"],
      source: "damageSource"
    },
    forced: true,
    superCharlotte: true,
    charlotte: true,
    fixed: true,
    filter(event, player, name) {
      var _a, _b;
      if (name == "phaseBefore" && game.phaseNumber != 0) {
        return false;
      }
      if (name == "damageSource" && game.roundNumber > 3) {
        return false;
      }
      return get.is.playerNames(player, "ns_shijian") || ((_b = (_a = game.ns_shijian) == null ? void 0 : _a.players) == null ? void 0 : _b.includes(player));
    },
    async content(event, trigger, player) {
      lib.skill[event.name].skillTrigger("shijian_addSkill", player, event.name);
      player.chat(["\u83B7\u5F97\u6280\u80FD\u662F\u968F\u673A\u751F\u6210\u7684\uFF0C\u8BF7\u4ED4\u7EC6\u770B\u770B\u3002", "\u662F\u6B27\u7687\u6280\u80FD\u8FD8\u662F\u975E\u914B\u6280\u80FD\u5462\uFF1F"].randomGet());
    },
    ai: {
      maixie: true,
      maixie_hp: true
    },
    global: "nspianwu_global",
    subSkill: {
      global: {
        trigger: {
          player: ["shijian_init", "shijian_removeSkill", "shijian_addSkill"]
        },
        filter(event, player) {
          var _a, _b;
          return event.skill == "nspianwu" && get.is.playerNames(player, "ns_shijian") || ((_b = (_a = game.ns_shijian) == null ? void 0 : _a.players) == null ? void 0 : _b.includes(player));
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          switch (event.triggername) {
            case "shijian_init":
              game.ns_shijian = game.ns_shijian || {
                skills: 0,
                players: []
              };
              game.ns_shijian.players.add(player);
              break;
            case "shijian_removeSkill":
              player.addSkills(event.skill);
              break;
            case "shijian_addSkill": {
              const newSkill = {
                audio: "nspianwu"
              };
              let newSkillTran = "";
              const skillName = "ns_shijian_createSkill_" + game.ns_shijian.skills++;
              const initList = lib.skill.nspianwu_global.initList;
              let randomInit = null;
              if (Math.random() <= 0.45) {
                randomInit = initList.randomGet();
                newSkillTran += "\u5F53\u4F60\u83B7\u5F97\u6B64\u6280\u80FD\u65F6\uFF0C" + randomInit.translate + "\u3002";
                newSkill.init = randomInit.init;
              }
              let usable = Infinity;
              if (Math.random() <= 0.6) {
                usable = [1, 2, 3].randomGet();
                newSkill.usable = usable;
                newSkillTran += `\u6BCF\u56DE\u5408\u9650${usable}\u6B21\uFF0C`;
              }
              if (Math.random() <= 0.35) {
                newSkill.forced = true;
                newSkillTran += "\u9501\u5B9A\u6280\uFF0C";
              }
              const triggerList = lib.skill.nspianwu_global.triggerList;
              const randomTrigger = triggerList[Math.floor(Math.random() * triggerList.length)];
              if (randomTrigger.noUseable) {
                delete newSkill.usable;
                newSkillTran = newSkillTran.replace(`\u6BCF\u56DE\u5408\u9650${usable}\u6B21\uFF0C`, "");
              }
              const triggerSource = lib.skill.nspianwu_global.triggerSource.filter((v) => {
                if (randomTrigger.noSource && v.target == "source") {
                  return false;
                }
                return true;
              });
              const randomTriggerSource = triggerSource[Math.floor(Math.random() * triggerSource.length)];
              const triggerOpportunity = lib.skill.nspianwu_global.triggerOpportunity.filter((v) => {
                if (randomTrigger.noCancel && Array.isArray(v.trigger) && v.trigger[0] == "Skipped") {
                  return false;
                }
                return true;
              });
              let randomTriggerOpportunity = triggerOpportunity[Math.floor(Math.random() * triggerOpportunity.length)];
              newSkillTran += `\u5F53${randomTriggerSource.translate}${randomTrigger.translate}${randomTriggerOpportunity.translate}\uFF0C`;
              newSkill.trigger = {};
              if (Object.prototype.toString.call(randomTriggerOpportunity.trigger) === "[object Object]") {
                newSkill.trigger = randomTriggerOpportunity.trigger;
              } else if (Array.isArray(randomTriggerOpportunity.trigger)) {
                const triggerArr = [];
                for (const trigger2 of randomTriggerOpportunity.trigger) {
                  triggerArr.push(randomTrigger.trigger + trigger2);
                }
                newSkill.trigger[randomTriggerSource.target] = triggerArr;
              } else {
                newSkill.trigger[randomTriggerSource.target] = randomTrigger.trigger + randomTriggerOpportunity.trigger;
              }
              let randomSkillFilter;
              if (Math.random() <= 0.45) {
                let filterList = lib.skill.nspianwu_global.skillFilterList_onlyPlayer;
                if (randomTriggerSource.target != "player") {
                  filterList = filterList.concat(lib.skill.nspianwu_global.skillFilterList_onlyTarget);
                }
                if (randomTrigger.num) {
                  filterList = filterList.concat(lib.skill.nspianwu_global.skillFilterList_hasNum);
                }
                randomSkillFilter = filterList[Math.floor(Math.random() * filterList.length)];
                if (typeof randomSkillFilter.translate == "string") {
                  newSkillTran += randomSkillFilter.translate + "\uFF0C";
                } else {
                  newSkillTran += randomSkillFilter.translate(randomTrigger.translate) + "\uFF0C";
                }
              }
              let contentList = lib.skill.nspianwu_global.skillContentList_onlyPlayer;
              if (randomTriggerSource.target != "player") {
                contentList = contentList.concat(lib.skill.nspianwu_global.skillContentList_onlyTarget);
              }
              if (randomTrigger.num && "End" != randomTriggerOpportunity.trigger && !Array.isArray(randomTriggerOpportunity.trigger)) {
                contentList = contentList.concat(lib.skill.nspianwu_global.skillContentList_hasNum);
              }
              if (!randomTrigger.noCancel && "End" != randomTriggerOpportunity.trigger && !Array.isArray(randomTriggerOpportunity.trigger)) {
                contentList = contentList.concat(lib.skill.nspianwu_global.skillContentList_onlyCancel);
              }
              const exclude = ["\u6478\u724C", "\u4F24\u5BB3", "\u5931\u53BB\u4F53\u529B", "\u5931\u53BB\u4F53\u529B\u4E0A\u9650"];
              const exclude2 = [/摸\S+牌/, /受到\S+伤害/, /失去\S+体力(?!上限)/, /失去\S+体力上限/];
              if (exclude.includes(randomTrigger.translate)) {
                const index = exclude.indexOf(randomTrigger.translate);
                contentList = contentList.filter((list) => exclude2[index].test(list.translate) == false);
              }
              const randomSkillContent = contentList[Math.floor(Math.random() * contentList.length)];
              newSkill.filter = function(event2, player2, name) {
                if (!event2.player.isAlive()) {
                  return false;
                }
                if (typeof randomTrigger.filter == "function") {
                  if (randomTrigger.filter(event2, player2, name) == false) {
                    return false;
                  }
                }
                if (typeof randomSkillContent.filter == "function") {
                  if (randomSkillContent.filter(event2, player2, name) == false) {
                    return false;
                  }
                }
                if (randomSkillFilter) {
                  return randomSkillFilter.filter(event2, player2, name);
                }
                return true;
              };
              newSkillTran += randomSkillContent.translate;
              newSkill.content = randomSkillContent.content;
              if (randomSkillContent.translate == "\u4F60\u989D\u5916\u8FDB\u884C\u4E00\u4E2A\u56DE\u5408(\u6BCF\u8F6E\u9650\u4E00\u6B21)") {
                delete newSkill.usable;
                newSkillTran = newSkillTran.replace(`\u6BCF\u56DE\u5408\u9650${usable}\u6B21\uFF0C`, "");
                newSkill.round = 1;
              }
              newSkill.check = function(event2, player2) {
                let result3 = 0;
                const contentResult = randomSkillContent.result;
                if (randomTrigger.num && lib.skill.nspianwu_global.skillContentList_hasNum.includes(randomSkillContent)) {
                  result3 += contentResult.evtPlayer(event2.player, event2.name);
                } else if (lib.skill.nspianwu_global.skillContentList_onlyCancel.includes(randomSkillContent)) {
                  result3 += contentResult.evtPlayer(event2.player, event2.name);
                } else {
                  if (contentResult.player) {
                    if (typeof contentResult.player == "function") {
                      result3 += contentResult.player(player2, event2.name);
                    } else {
                      result3 += contentResult.player;
                    }
                  } else if (contentResult.evtPlayer) {
                    if (typeof contentResult.evtPlayer == "function") {
                      result3 += contentResult.evtPlayer(event2.player, event2.name);
                    } else {
                      result3 += contentResult.evtPlayer;
                    }
                  }
                }
                if (get.attitude(player2, event2.player) < 0) {
                  const toPlayer = lib.skill.nspianwu_global.skillContentList_onlyPlayer.includes(randomSkillContent);
                  if (!toPlayer) {
                    result3 = -result3;
                  }
                }
                return result3 > 0;
              };
              const skillNameList = ["\u5FAE\u5C18", "\u82B7\u854A", "\u4F59\u5FF5", "\u7A1A\u9047", "\u5E7D\u6BA4", "\u4EE3\u771F", "\u6DE1\u964C", "\u4F59\u5FF5", "\u7D2B\u5BD2", "\u5FC6\u4F24", "\u9152\u5DF7", "\u5343\u5170", "\u4E4B\u67D4", "\u65B0\u857E", "\u7A1A\u8A00", "\u796D\u5FC3", "\u67D3\u5C18", "\u672A\u5B89", "\u5962\u5FF5", "\u66AE\u516E", "\u66FC\u6613", "\u5FC3\u76F2", "\u77DC\u66AE", "\u7D2B\u84DD", "\u4EE5\u4EA6", "\u590F\u84C9", "\u67D2\u590F", "\u4E45\u5B89", "\u5B89\u6696", "\u5999\u5F64", "\u51DB\u7136", "\u5317\u89C5", "\u6674\u5929", "\u6B87\u5FC6", "\u537F\u5C18", "\u58A8\u9ED8", "\u62FE\u5FC6", "\u9752\u742F", "\u9EDB\u513F", "\u6728\u69FF", "\u521D\u590F", "\u964C\u7136", "\u7738\u655B", "\u6DB5\u53CC", "\u60C5\u5BC2", "\u964C\u6CAB", "\u51C9\u751F", "\u6696\u4EA6", "\u51C9\u6800", "\u5FF5\u9732", "\u6155\u9752", "\u5E73\u8776", "\u5B89\u857E", "\u5982\u521D", "\u633D\u5B89", "\u5B9B\u6D77", "\u5C7F\u98CE", "\u5E7B\u67CF", "\u5343\u5BFB", "\u5999\u83E1", "\u96E8\u5BD2", "\u5357\u6D54", "\u521D\u96E8", "\u68A6\u742A", "\u66FC\u6587", "\u6800\u989C", "\u7D20\u7B3A", "\u54FD\u54BD", "\u660E\u7738", "\u964C\u5C7F", "\u964C\u989C", "\u846C\u60C5", "\u5984\u60F3", "\u65AD\u5FF5", "\u60DC\u96EA", "\u8776\u8863", "\u50B2\u73CA", "\u9752\u6800", "\u7199\u598D", "\u8FC1\u5FC3", "\u65E7\u989C", "\u5B64\u97F3", "\u601C\u68A6", "\u542B\u70DF", "\u51B7\u50B2", "\u6653\u7075", "\u6D45\u4F24", "\u65AD\u57CE", "\u559C\u5B64", "\u9752\u6A59", "\u6CA6\u9677", "\u6545\u91CC", "\u5C7F\u6696", "\u7D2B\u7FE0", "\u5B64\u5FC3", "\u6DE1\u7136", "\u58A8\u516E", "\u5357\u5FC6", "\u9152\u7B19", "\u5F52\u5B89", "\u66AE\u51C9", "\u6696\u8A00", "\u4EA1\u5FC3", "\u65B0\u6CE2", "\u6C90\u516E", "\u975E\u58A8", "\u6267\u5FF5", "\u5929\u8377", "\u51E1\u65CB", "\u5C55\u7709", "\u964C\u8DEF", "\u987E\u5FF5", "\u67D2\u5B89", "\u9759\u67AB", "\u6CEA\u96E8", "\u6DF1\u788D", "\u5982\u5357", "\u62D2\u6627", "\u51E1\u857E", "\u98CE\u541F", "\u51B7\u7738", "\u6C9B\u83E1", "\u4E45\u5B64", "\u763E\u60C5", "\u5B89\u6735", "\u590F\u9752", "\u51C9\u8584", "\u4EA6\u7476", "\u65E7\u5922", "\u964C\u82E5", "\u656C\u60C5", "\u96C5\u854A", "\u538C\u79BB", "\u6E29\u5507", "\u9047\u898B", "\u5984\u751F", "\u5143\u971C", "\u5C14\u5C9A", "\u5357\u83B2", "\u964C\u6B87", "\u6CAB\u5FC6", "\u82E5\u96E8", "\u503E\u5FC6", "\u82B7\u857E", "\u5453\u8BED", "\u67AB\u6EAA", "\u51E1\u67D4", "\u6E29\u77B3", "\u58A8\u8F69", "\u82B1\u846C", "\u68B5\u5FC3", "\u6D1B\u96EA", "\u7121\u8A00", "\u516E\u989C", "\u6E05\u6B22"];
              if (!newSkill.trigger.player && !lib.skill.nspianwu_global.skillContentList_onlyPlayer.includes(randomSkillContent)) {
                newSkill.logTarget = (event2) => event2.player;
              }
              if (!newSkill.usable && !newSkill.round) {
                newSkill.usable = 5;
              }
              if (!newSkillTran.endsWith("\u3002")) {
                newSkillTran += "\u3002";
              }
              game.broadcastAll(
                (skill, info, newSkillTranslate, newSkillTran2) => {
                  lib.skill[skill] = info;
                  lib.translate[skill] = newSkillTranslate;
                  lib.translate[skill + "_info"] = newSkillTran2;
                  game.finishSkill(skill);
                },
                skillName,
                newSkill,
                skillNameList.randomGet(),
                newSkillTran
              );
              const next = player.chooseTarget();
              next.set("filterTarget", lib.filter.notMe);
              next.set("prompt", `\u662F\u5426\u5C06\u3010${lib.translate[skillName]}\u3011\u8D60\u4E88\u5176\u4ED6\u89D2\u8272\uFF1F`);
              next.set("prompt2", lib.translate[skillName + "_info"]);
              next.set("ai", (target) => {
                const player2 = _status.event.player;
                const att = get.attitude(player2, target);
                let initResult = 0;
                let initResultOfMe = 0;
                if (randomInit) {
                  if (typeof randomInit.result.player == "function") {
                    initResult += randomInit.result.player(target);
                    initResult += randomInit.result.player(player2);
                  } else if (typeof randomInit.result.player == "number") {
                    initResult += randomInit.result.player;
                    initResultOfMe += randomInit.result.player;
                  }
                }
                if (initResult == -Infinity) {
                  return -att;
                }
                let contentResult = 0, contentResultOfMe = 0, rs = randomSkillContent.result, rp = randomTriggerSource.target, rtr = randomTrigger.result;
                const toTarget = lib.skill.nspianwu_global.skillContentList_onlyPlayer.includes(randomSkillContent);
                if (rtr) {
                  if (typeof rtr.evtPlayer == "function") {
                    rtr = rtr.evtPlayer(target);
                  } else {
                    rtr = rtr.evtPlayer;
                  }
                } else {
                  rtr = 0;
                }
                if (rs.player) {
                  if (typeof rs.player == "function") {
                    contentResult += rs.player(target);
                    contentResultOfMe += rs.player(player2);
                  } else {
                    contentResult += rs.player;
                    contentResultOfMe += rs.player;
                  }
                } else if (rs.evtPlayer) {
                  let result3 = 0;
                  if (typeof rs.evtPlayer == "function") {
                    result3 += rs.evtPlayer(target);
                    if (result3 > 0 && toTarget) {
                      contentResult += result3;
                    } else if (result3 > 0) {
                      contentResult += result3 + 1;
                    } else if (result3 <= 0 && toTarget) {
                      if (lib.skill[skillName].forced) {
                        contentResult += result3 - 3;
                      } else {
                        contentResult += result3 - 2;
                      }
                    } else if (result3 <= 0) {
                      if (lib.skill[skillName].forced) {
                        contentResult += result3 - 3;
                      } else {
                        contentResult -= result3 - 2;
                      }
                    }
                    if (toTarget) {
                      contentResultOfMe += rs.evtPlayer(player2);
                    }
                  } else {
                    if (toTarget) {
                      contentResult += rs.evtPlayer;
                      contentResultOfMe += rs.evtPlayer;
                    } else {
                      if (lib.skill[skillName].forced) {
                        if (rs.evtPlayer > 0) {
                          contentResult += rs.evtPlayer;
                          contentResultOfMe += rs.evtPlayer;
                        } else {
                          contentResult -= rs.evtPlayer;
                          contentResultOfMe -= rs.evtPlayer;
                        }
                      } else {
                        contentResult += rs.evtPlayer;
                        contentResultOfMe += rs.evtPlayer;
                      }
                    }
                  }
                }
                const mySkillLength = player2.skills.filter((skill) => skill.indexOf("ns_shijian_createSkill_") == 0).length;
                if (contentResult > contentResultOfMe && att > 3 && initResult > 0) {
                  return 1e3;
                }
                if (contentResultOfMe > -2 && initResultOfMe > 2) {
                  return 0;
                }
                if (contentResultOfMe > 0 && initResult > -1) {
                  if (mySkillLength < 9) {
                    return 0;
                  }
                  if (game.countPlayer((current) => get.attitude(player2, current) > 3) > 0) {
                    return att;
                  }
                  return 0;
                }
                if (rp != "player") {
                  if (rtr <= 0 && contentResult < 0 && !toTarget) {
                    if (mySkillLength < 9) {
                      return 0;
                    }
                    if (game.countPlayer((current) => get.attitude(player2, current) > 3) > 0) {
                      return att;
                    }
                    return 0;
                  }
                }
                if (contentResult >= 0) {
                  if (mySkillLength < 9) {
                    return 0;
                  }
                  if (game.countPlayer((current) => get.attitude(player2, current) > 3) > 0) {
                    return att;
                  }
                  return 0;
                } else {
                  return 0 - att;
                }
              });
              const result2 = await next.forResult();
              if (result2.bool) {
                player.line(result2.targets[0]);
                await result2.targets[0].addSkills(skillName);
              } else {
                await player.addSkills(skillName);
              }
            }
          }
        },
        /**
         * @type skillInit[] 获得技能时的效果列表
         */
        initList: [
          {
            id: "draw",
            init: (player) => {
              player.draw();
            },
            translate: "\u4F60\u6478\u4E00\u5F20\u724C",
            result: { player: 1 }
          },
          {
            id: "recover",
            init: (player) => {
              player.recover();
            },
            translate: "\u4F60\u56DE\u590D1\u70B9\u4F53\u529B",
            result: { player: 1 }
          },
          {
            id: "loseHp",
            init: (player) => {
              player.loseHp();
            },
            translate: "\u4F60\u5931\u53BB1\u70B9\u4F53\u529B",
            result: {
              player: (player) => player.hasSkillTag("maihp") ? 1 : -1
            }
          },
          {
            id: "damage",
            init: (player) => {
              player.damage(1, "nosource");
            },
            translate: "\u4F60\u53D7\u52301\u70B9\u65E0\u4F24\u5BB3\u6765\u6E90\u7684\u4F24\u5BB3",
            result: {
              // TODO maixie和maixie_hp的区别
              player: (player) => player.hasSkillTag("maixie") ? 1 : -1
            }
          },
          {
            id: "recover",
            init: (player) => {
              player.recover(player.maxHp - player.hp);
            },
            translate: "\u4F60\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F3\u4F53\u529B\u4E0A\u9650",
            result: {
              player: (player) => player.maxHp - player.hp
            }
          },
          {
            id: "chooseToDiscard",
            init: (player) => {
              player.countCards("he") && player.chooseToDiscard("he", true);
            },
            translate: "\u4F60\u9700\u5F03\u7F6E\u4E00\u5F20\u724C",
            result: {
              player: (player) => {
                if (player.countCards("he") == 0) {
                  return 0;
                }
                if (player.hasSkillTag("nodiscard")) {
                  return 1;
                }
                return -1;
              }
            }
          },
          {
            id: "link",
            init: (player) => {
              player.link(true);
            },
            translate: "\u4F60\u6A2A\u7F6E",
            result: {
              player: (player) => {
                if (player.hasSkillTag("noLink")) {
                  return 0;
                }
                if (player.hasSkillTag("nofire") && player.hasSkillTag("nothunder")) {
                  return 0;
                }
                return player.isLinked() ? 1 : -1;
              }
            }
          },
          {
            id: "gainMaxHp",
            init: (player) => {
              player.gainMaxHp();
            },
            translate: "\u4F60\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650",
            result: { player: 1 }
          },
          {
            id: "loseMaxHp",
            init: (player) => {
              player.loseMaxHp();
            },
            translate: "\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u4E0A\u9650",
            result: { player: -2 }
          },
          {
            id: "getBuff",
            init: (player) => {
              player.getBuff();
            },
            translate: "\u4F60\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u6B63\u9762\u6548\u679C",
            result: { player: 1 }
          },
          {
            id: "getDebuff",
            init: (player) => {
              player.getDebuff();
            },
            translate: "\u4F60\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u8D1F\u9762\u6548\u679C",
            result: { player: -1 }
          },
          {
            id: "tempHide",
            init: (player) => {
              player.tempHide();
            },
            translate: "\u4F60\u83B7\u5F97\u3010\u6F5C\u884C\u3011\u5230\u4F60\u7684\u56DE\u5408\u5F00\u59CB",
            result: { player: 3 }
          },
          {
            id: "gainEquip",
            init: (player) => {
              const card = get.cardPile2((card2) => get.type(card2) == "equip");
              if (card) {
                player.equip(card);
              }
            },
            translate: "\u4F60\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u88C5\u5907\u4E00\u5F20\u88C5\u5907\u724C(\u82E5\u6709)",
            result: { player: 2 }
          },
          {
            id: "gainBasic",
            init: (player) => {
              const card = get.cardPile2((card2) => get.type(card2) == "basic");
              if (card) {
                player.gain(card, "gain2", "log");
              }
            },
            translate: "\u4F60\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u57FA\u672C\u724C(\u82E5\u6709)",
            result: { player: 2 }
          },
          {
            id: "gainTrick",
            init: (player) => {
              const card = get.cardPile2((card2) => get.type(card2) == "trick");
              if (card) {
                player.gain(card, "gain2", "log");
              }
            },
            translate: "\u4F60\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C(\u82E5\u6709)",
            result: { player: 2 }
          },
          {
            id: "gainDelay",
            init: (player) => {
              const card = get.cardPile2((card2) => get.type(card2) == "delay");
              if (card) {
                player.gain(card, "gain2", "log");
              }
            },
            translate: "\u4F60\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u5EF6\u65F6\u9526\u56CA\u724C(\u82E5\u6709)",
            result: { player: 2 }
          },
          {
            id: "die",
            init: (player) => {
              player.die();
            },
            translate: "\u4F60\u6B7B\u4EA1",
            result: { player: -Infinity }
          }
        ],
        /**
         * @type triggerOpportunity[] 触发技的前，中，后，取消后，跳过后
         */
        triggerOpportunity: [
          {
            trigger: "Before",
            translate: "\u524D"
          },
          {
            trigger: "Begin",
            translate: "\u65F6"
          },
          {
            trigger: "End",
            translate: "\u540E"
          },
          {
            trigger: ["Skipped", "Cancelled"],
            translate: "\u88AB\u8DF3\u8FC7\u6216\u53D6\u6D88\u540E"
          }
        ],
        /**
         * @type skillTrigger[] 触发技能的时机
         */
        triggerList: [
          {
            trigger: "damage",
            translate: "\u53D7\u5230\u4F24\u5BB3",
            num: true,
            result: {
              evtPlayer: -1
            }
          },
          {
            trigger: "recover",
            translate: "\u56DE\u590D\u4F53\u529B",
            num: true,
            result: {
              evtPlayer: 1
            }
          },
          {
            trigger: "loseHp",
            translate: "\u5931\u53BB\u4F53\u529B",
            num: true,
            noSource: true,
            result: {
              evtPlayer: -1
            }
          },
          {
            trigger: "gainMaxHp",
            translate: "\u589E\u52A0\u4F53\u529B\u4E0A\u9650",
            num: true,
            noSource: true,
            result: {
              evtPlayer: 1
            }
          },
          {
            trigger: "loseMaxHp",
            translate: "\u5931\u53BB\u4F53\u529B\u4E0A\u9650",
            num: true,
            noSource: true,
            result: {
              evtPlayer: -1
            }
          },
          {
            trigger: {
              player: "loseAfter",
              global: "loseAsyncAfter"
            },
            translate: "\u5931\u53BB\u7684\u724C\u56E0\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\u540E",
            filter(event, player) {
              var _a, _b, _c;
              if (event.type !== "discard" || event.getlx === false) {
                return false;
              }
              return (_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.some((card) => get.position(card) === "d");
            },
            noSource: true,
            noCancel: true
          },
          {
            trigger: "phaseDraw",
            translate: "\u6478\u724C\u9636\u6BB5",
            num: true,
            noSource: true,
            noUseable: true,
            result: {
              evtPlayer: 1
            }
          },
          {
            trigger: "phaseJudge",
            translate: "\u5224\u5B9A\u9636\u6BB5",
            noSource: true,
            noUseable: true,
            result: {
              evtPlayer: 0
            }
          },
          {
            trigger: "phaseDiscard",
            translate: "\u5F03\u724C\u9636\u6BB5",
            noSource: true,
            noUseable: true,
            result: {
              evtPlayer: 0
            }
          },
          {
            trigger: "draw",
            translate: "\u6478\u724C",
            noSource: true,
            result: {
              evtPlayer: 1
            }
          },
          {
            trigger: "judge",
            translate: "\u5224\u5B9A",
            noCancel: true,
            noSource: true
          },
          {
            trigger: "turnOver",
            translate: "\u7FFB\u9762",
            noSource: true,
            result: {
              evtPlayer: (player) => {
                if (player.hasSkillTag("noturn")) {
                  return 0;
                }
                return player.isTurnedOver() ? 1 : -1;
              }
            }
          },
          {
            trigger: "link",
            translate: "\u6A2A\u7F6E/\u91CD\u7F6E",
            noSource: true,
            result: {
              evtPlayer: (player) => {
                if (player.hasSkillTag("noLink")) {
                  return 0;
                }
                if (player.hasSkillTag("nofire") && player.hasSkillTag("nothunder")) {
                  return 0;
                }
                return player.isLinked() ? 1 : -1;
              }
            }
          },
          {
            trigger: "useCard",
            translate: "\u4F7F\u7528\u724C",
            noCancel: true,
            noSource: true
          },
          {
            trigger: "useSkill",
            translate: "\u4F7F\u7528\u4E3B\u52A8\u6280\u80FD",
            noCancel: true,
            noSource: true
          },
          {
            trigger: "addJudge",
            translate: "\u7684\u5224\u5B9A\u533A\u6DFB\u52A0\u5EF6\u65F6\u9526\u56CA",
            noCancel: true,
            noSource: true,
            result: {
              evtPlayer: (player) => {
                if (player.hasSkill("reqianxun") && player.hasSkillTag("nolose")) {
                  return 1;
                }
                if (player.hasSkill("xinleiji")) {
                  return 1;
                }
                return -1;
              }
            }
          }
        ],
        /**
         * @type triggerSource[] 时机触发者列表
         */
        triggerSource: [
          {
            target: "player",
            translate: "\u4F60"
          },
          {
            target: "source",
            translate: "\u4EE5\u4F60\u4E3A\u6765\u6E90\u7684\u89D2\u8272"
          },
          {
            target: "global",
            translate: "\u4E00\u540D\u89D2\u8272"
          }
        ],
        /**
         * @type skillFilter[] 技能发动条件(仅player)
         */
        skillFilterList_onlyPlayer: [
          {
            filter(event, player) {
              return player.hp > 2;
            },
            translate: "\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5927\u4E8E2"
          },
          {
            filter(event, player) {
              return player.hp < 2;
            },
            translate: "\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5C0F\u4E8E2"
          },
          {
            filter(event, player) {
              return player.countCards("j") > 0;
            },
            translate: "\u82E5\u4F60\u7684\u5224\u5B9A\u533A\u5185\u6709\u724C"
          },
          {
            filter(event, player) {
              return !player.countCards("j");
            },
            translate: "\u82E5\u4F60\u7684\u5224\u5B9A\u533A\u5185\u6CA1\u6709\u724C"
          },
          {
            filter(event, player) {
              return !player.countCards("h");
            },
            translate: "\u82E5\u4F60\u6CA1\u6709\u624B\u724C"
          },
          {
            filter(event, player) {
              return !player.getHistory("useCard");
            },
            translate: "\u82E5\u4F60\u672C\u56DE\u5408\u6CA1\u6709\u4F7F\u7528\u8FC7\u724C"
          },
          {
            filter(event, player) {
              return player.getHistory("useCard").length > 0;
            },
            translate: "\u82E5\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u724C"
          },
          {
            filter(event, player) {
              return !player.getHistory("respond");
            },
            translate: "\u82E5\u4F60\u672C\u56DE\u5408\u6CA1\u6709\u6253\u51FA\u8FC7\u724C"
          },
          {
            filter(event, player) {
              return player.isDamaged();
            },
            translate: "\u82E5\u4F60\u5DF2\u53D7\u4F24"
          },
          {
            filter(event, player) {
              return player.isHealthy();
            },
            translate: "\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u6EE1"
          },
          {
            filter(event, player) {
              return player.isMaxHp();
            },
            translate: "\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u591A\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return player.isMaxHp(true);
            },
            translate: "\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u591A"
          },
          {
            filter(event, player) {
              return player.isMinHp();
            },
            translate: "\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C11\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return player.isMinHp(true);
            },
            translate: "\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C11"
          },
          {
            filter(event, player) {
              return player.isMaxCard();
            },
            translate: "\u82E5\u4F60\u7684\u724C\u4E3A\u5168\u573A\u6700\u591A\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return player.isMaxCard(true);
            },
            translate: "\u82E5\u4F60\u7684\u724C\u4E3A\u5168\u573A\u6700\u591A"
          },
          {
            filter(event, player) {
              return player.isMinCard();
            },
            translate: "\u82E5\u4F60\u7684\u724C\u4E3A\u5168\u573A\u6700\u5C11\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return player.isMinCard(true);
            },
            translate: "\u82E5\u4F60\u7684\u724C\u4E3A\u5168\u573A\u6700\u5C11"
          },
          {
            filter(event, player) {
              return player.isMaxHandcard();
            },
            translate: "\u82E5\u4F60\u7684\u624B\u724C\u4E3A\u5168\u573A\u6700\u591A\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return player.isMaxHandcard(true);
            },
            translate: "\u82E5\u4F60\u7684\u624B\u724C\u4E3A\u5168\u573A\u6700\u591A"
          },
          {
            filter(event, player) {
              return player.isMinHandcard();
            },
            translate: "\u82E5\u4F60\u7684\u624B\u724C\u4E3A\u5168\u573A\u6700\u5C11\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return player.isMinHandcard(true);
            },
            translate: "\u82E5\u4F60\u7684\u624B\u724C\u4E3A\u5168\u573A\u6700\u5C11"
          },
          {
            filter(event, player) {
              return player.isMaxEquip();
            },
            translate: "\u82E5\u4F60\u88C5\u5907\u533A\u7684\u724C\u4E3A\u5168\u573A\u6700\u591A\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return player.isMaxEquip(true);
            },
            translate: "\u82E5\u4F60\u88C5\u5907\u533A\u7684\u724C\u4E3A\u5168\u573A\u6700\u591A"
          },
          {
            filter(event, player) {
              return player.isMinEquip();
            },
            translate: "\u82E5\u4F60\u88C5\u5907\u533A\u7684\u724C\u4E3A\u5168\u573A\u6700\u5C11\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return player.isMinEquip(true);
            },
            translate: "\u82E5\u4F60\u88C5\u5907\u533A\u7684\u724C\u4E3A\u5168\u573A\u6700\u5C11"
          },
          {
            filter(event, player) {
              return player.getPrevious() != player && player.getPrevious().hp > 1;
            },
            translate: "\u82E5\u4F60\u7684\u4E0A\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u7684\u4F53\u529B\u503C\u5927\u4E8E1"
          },
          {
            filter(event, player) {
              return player.getPrevious() != player && player.getPrevious().hp == 1;
            },
            translate: "\u82E5\u4F60\u7684\u4E0A\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u7684\u4F53\u529B\u503C\u7B49\u4E8E1"
          },
          {
            filter(event, player) {
              return player.getPrevious() != player && player.getPrevious().countCards("h") > 2;
            },
            translate: "\u82E5\u4F60\u7684\u4E0A\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u7684\u624B\u724C\u6570\u5927\u4E8E2"
          },
          {
            filter(event, player) {
              return player.getPrevious() != player && !player.getPrevious().countCards("h");
            },
            translate: "\u82E5\u4F60\u7684\u4E0A\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u6CA1\u6709\u624B\u724C"
          },
          {
            filter(event, player) {
              return player.getPrevious() != player && player.getPrevious().getHistory("useCard").length > 0;
            },
            translate: "\u82E5\u4F60\u7684\u4E0A\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u724C"
          },
          {
            filter(event, player) {
              return player.getPrevious() != player && !player.getPrevious().getHistory("respond");
            },
            translate: "\u82E5\u4F60\u7684\u4E0A\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u672C\u56DE\u5408\u6CA1\u6709\u6253\u51FA\u8FC7\u724C"
          },
          {
            filter(event, player) {
              return player.getPrevious() != player && player.getPrevious().isDamaged();
            },
            translate: "\u82E5\u4F60\u7684\u4E0A\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u5DF2\u53D7\u4F24"
          },
          {
            filter(event, player) {
              return player.getPrevious() != player && player.getPrevious().isHealthy();
            },
            translate: "\u82E5\u4F60\u7684\u4E0A\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u7684\u4F53\u529B\u503C\u4E3A\u6EE1"
          },
          {
            filter(event, player) {
              return player.getNext() != player && player.getNext().hp > 1;
            },
            translate: "\u82E5\u4F60\u7684\u4E0B\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u7684\u4F53\u529B\u503C\u5927\u4E8E1"
          },
          {
            filter(event, player) {
              return player.getNext() != player && player.getNext().hp == 1;
            },
            translate: "\u82E5\u4F60\u7684\u4E0B\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u7684\u4F53\u529B\u503C\u7B49\u4E8E1"
          },
          {
            filter(event, player) {
              return player.getNext() != player && player.getNext().countCards("h") > 2;
            },
            translate: "\u82E5\u4F60\u7684\u4E0B\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u7684\u624B\u724C\u6570\u5927\u4E8E2"
          },
          {
            filter(event, player) {
              return player.getNext() != player && !player.getNext().countCards("h");
            },
            translate: "\u82E5\u4F60\u7684\u4E0B\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u6CA1\u6709\u624B\u724C"
          },
          {
            filter(event, player) {
              return player.getNext() != player && player.getNext().getHistory("useCard").length > 0;
            },
            translate: "\u82E5\u4F60\u7684\u4E0B\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u724C"
          },
          {
            filter(event, player) {
              return player.getNext() != player && !player.getNext().getHistory("respond");
            },
            translate: "\u82E5\u4F60\u7684\u4E0B\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u672C\u56DE\u5408\u6CA1\u6709\u6253\u51FA\u8FC7\u724C"
          },
          {
            filter(event, player) {
              return player.getNext() != player && player.getNext().isDamaged();
            },
            translate: "\u82E5\u4F60\u7684\u4E0B\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u5DF2\u53D7\u4F24"
          },
          {
            filter(event, player) {
              return player.getNext() != player && player.getNext().isHealthy();
            },
            translate: "\u82E5\u4F60\u7684\u4E0B\u5BB6\uFF08\u4E0D\u4E3A\u81EA\u5DF1\uFF09\u7684\u4F53\u529B\u503C\u4E3A\u6EE1"
          }
        ],
        /**
         * @type skillFilter[] 技能发动条件(仅trigger.player)
         */
        skillFilterList_onlyTarget: [
          {
            filter(event, player) {
              return event.player.hp > 1;
            },
            translate: "\u82E5\u5176\u7684\u4F53\u529B\u503C\u5927\u4E8E1"
          },
          {
            filter(event, player) {
              return event.player.countCards("h", "sha") > 0;
            },
            translate: "\u82E5\u5176\u624B\u724C\u4E2D\u6709\u3010\u6740\u3011"
          },
          {
            filter(event, player) {
              return event.player.isDamaged();
            },
            translate: "\u82E5\u5176\u5DF2\u53D7\u4F24"
          },
          {
            filter(event, player) {
              return event.player.isHealthy();
            },
            translate: "\u82E5\u5176\u7684\u4F53\u529B\u503C\u4E3A\u6EE1"
          },
          {
            filter(event, player) {
              return event.player.isMaxHp();
            },
            translate: "\u82E5\u5176\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u591A\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return event.player.isMaxHp(true);
            },
            translate: "\u82E5\u5176\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u591A"
          },
          {
            filter(event, player) {
              return event.player.isMinHp();
            },
            translate: "\u82E5\u5176\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C11\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return event.player.isMinHp(true);
            },
            translate: "\u82E5\u5176\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C11"
          },
          {
            filter(event, player) {
              return event.player.isMaxCard();
            },
            translate: "\u82E5\u5176\u7684\u724C\u4E3A\u5168\u573A\u6700\u591A\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return event.player.isMaxCard(true);
            },
            translate: "\u82E5\u5176\u7684\u724C\u4E3A\u5168\u573A\u6700\u591A"
          },
          {
            filter(event, player) {
              return event.player.isMinCard();
            },
            translate: "\u82E5\u5176\u7684\u724C\u4E3A\u5168\u573A\u6700\u5C11\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return event.player.isMinCard(true);
            },
            translate: "\u82E5\u5176\u7684\u724C\u4E3A\u5168\u573A\u6700\u5C11"
          },
          {
            filter(event, player) {
              return event.player.isMaxHandcard();
            },
            translate: "\u82E5\u5176\u7684\u624B\u724C\u4E3A\u5168\u573A\u6700\u591A\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return event.player.isMaxHandcard(true);
            },
            translate: "\u82E5\u5176\u7684\u624B\u724C\u4E3A\u5168\u573A\u6700\u591A"
          },
          {
            filter(event, player) {
              return event.player.isMinHandcard();
            },
            translate: "\u82E5\u5176\u7684\u624B\u724C\u4E3A\u5168\u573A\u6700\u5C11\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return event.player.isMinHandcard(true);
            },
            translate: "\u82E5\u5176\u7684\u624B\u724C\u4E3A\u5168\u573A\u6700\u5C11"
          },
          {
            filter(event, player) {
              return event.player.isMaxEquip();
            },
            translate: "\u82E5\u5176\u88C5\u5907\u533A\u7684\u724C\u4E3A\u5168\u573A\u6700\u591A\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return event.player.isMaxEquip(true);
            },
            translate: "\u82E5\u5176\u88C5\u5907\u533A\u7684\u724C\u4E3A\u5168\u573A\u6700\u591A"
          },
          {
            filter(event, player) {
              return event.player.isMinEquip();
            },
            translate: "\u82E5\u5176\u88C5\u5907\u533A\u7684\u724C\u4E3A\u5168\u573A\u6700\u5C11\uFF08\u6216\u4E4B\u4E00\uFF09"
          },
          {
            filter(event, player) {
              return event.player.isMinEquip(true);
            },
            translate: "\u82E5\u5176\u88C5\u5907\u533A\u7684\u724C\u4E3A\u5168\u573A\u6700\u5C11"
          }
        ],
        /**
         * @type skillFilter[] 技能发动条件(仅trigger.num存在)
         */
        skillFilterList_hasNum: [
          {
            filter(event, player) {
              return event.num && event.num > 1;
            },
            translate: (translate) => `\u82E5${translate}\u7684\u70B9\u6570\u5927\u4E8E1`
          },
          {
            filter(event, player) {
              return event.num && event.num > 2;
            },
            translate: (translate) => `\u82E5${translate}\u7684\u70B9\u6570\u5927\u4E8E2`
          }
        ],
        /**
         * @type skillContent[] 技能发动效果(仅player)
         */
        skillContentList_onlyPlayer: [
          {
            async content(event, trigger, player) {
              player.insertPhase();
            },
            translate: "\u4F60\u5728\u6B64\u56DE\u5408\u7ED3\u675F\u540E\u6267\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408(\u6BCF\u8F6E\u9650\u4E00\u6B21)",
            result: {
              player: 2
            }
          },
          {
            async content(event, trigger, player) {
              player.chat("\u8349\uFF0C\u600E\u4E48\u662F\u7A7A\u6280\u80FD");
            },
            translate: "undefined",
            result: {
              player: 1
            }
          },
          {
            async content(event, trigger, player) {
              player.draw();
            },
            translate: "\u4F60\u6478\u4E00\u5F20\u724C",
            result: {
              player: 1
            }
          },
          {
            async content(event, trigger, player) {
              player.draw(2);
            },
            translate: "\u4F60\u6478\u4E24\u5F20\u724C",
            result: {
              player: 2
            }
          },
          {
            async content(event, trigger, player) {
              player.draw(3);
            },
            translate: "\u4F60\u6478\u4E09\u5F20\u724C",
            result: {
              player: 3
            }
          },
          {
            async content(event, trigger, player) {
              player.recover();
            },
            translate: "\u4F60\u56DE\u590D1\u70B9\u4F53\u529B",
            filter: (event, player) => !player.isHealthy(),
            result: {
              player: (player) => player.isHealthy() ? 0 : 1
            }
          },
          {
            async content(event, trigger, player) {
              player.recover(player.maxHp - player.hp);
            },
            translate: "\u4F60\u56DE\u590D\u4F53\u529B\u81F3\u4F53\u529B\u4E0A\u9650",
            filter: (event, player) => !player.isHealthy(),
            result: {
              player: (player) => player.isHealthy() ? 0 : player.maxHp - player.hp
            }
          },
          {
            async content(event, trigger, player) {
              player.damage("nocard", "nosource");
            },
            translate: "\u4F60\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u7684\u4F24\u5BB3",
            result: {
              player: (player) => player.hasSkillTag("maixie") ? 1 : -1
            }
          },
          {
            async content(event, trigger, player) {
              player.loseHp();
            },
            translate: "\u4F60\u5931\u53BB1\u70B9\u4F53\u529B",
            result: {
              player: (player) => player.hasSkillTag("maihp") ? 1 : -1
            }
          },
          {
            async content(event, trigger, player) {
              player.chooseToDiscard("he", true);
            },
            filter: (event, player) => player.countCards("he") > 0,
            translate: "\u4F60\u9700\u5F03\u7F6E\u4E00\u5F20\u724C",
            result: {
              player: (player) => {
                if (player.countCards("he") == 0) {
                  return 0;
                }
                if (player.hasSkillTag("nodiscard")) {
                  return 1;
                }
                return -1;
              }
            }
          },
          {
            async content(event, trigger, player) {
              player.gainMaxHp();
            },
            translate: "\u4F60\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650",
            result: {
              player: 1
            }
          },
          {
            async content(event, trigger, player) {
              player.loseMaxHp();
            },
            translate: "\u4F60\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650",
            result: {
              player: (player) => player.maxHp == 1 ? -Infinity : -3
            }
          },
          {
            async content(event, trigger, player) {
              player.die();
            },
            translate: "\u4F60\u7ACB\u5373\u9635\u4EA1",
            result: {
              player: -Infinity
            }
          },
          {
            async content(event, trigger, player) {
              player.turnOver();
            },
            translate: "\u4F60\u7FFB\u9762",
            result: {
              player: (player) => {
                if (player.hasSkillTag("noturn")) {
                  return 0;
                }
                return player.isTurnedOver() ? 1 : -1;
              }
            }
          },
          {
            async content(event, trigger, player) {
              player.link();
            },
            translate: "\u4F60\u6A2A\u7F6E/\u91CD\u7F6E",
            result: {
              player: (player) => {
                if (player.hasSkillTag("noLink")) {
                  return 0;
                }
                if (player.hasSkillTag("nofire") && player.hasSkillTag("nothunder")) {
                  return 0;
                }
                return player.isLinked() ? 1 : -1;
              }
            }
          },
          {
            async content(event, trigger, player) {
              const next = player.judge((card) => {
                if (get.color(card) == "red") {
                  return 2;
                }
                return -0.5;
              });
              next.judge2 = (result3) => {
                return result3.bool;
              };
              const result2 = await next.forResult();
              if (result2.bool) {
                const nextx = player.chooseTarget(lib.filter.notMe);
                next.ai = function(target) {
                  const player2 = _status.event.player;
                  return get.damageEffect(target, player2, player2);
                };
                const resultx = await nextx.forResult();
                if (resultx.bool) {
                  player.line(resultx.targets);
                  resultx.targets[0].damage(1);
                }
              }
            },
            translate: "\u4F60\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A, \u82E5\u7ED3\u679C\u4E3A\u7EA2\u8272\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3",
            result: {
              player: (player) => player.hasSkill("tiandu") || player.hasSkill("xinleiji") ? 3 : 1
            }
          },
          {
            async content(event, trigger, player) {
              player.getBuff();
            },
            translate: "\u4F60\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u6B63\u9762\u6548\u679C",
            result: {
              player: 1
            }
          },
          {
            async content(event, trigger, player) {
              player.tempHide();
            },
            translate: "\u4F60\u83B7\u5F97\u3010\u6F5C\u884C\u3011\u5230\u4F60\u7684\u56DE\u5408\u5F00\u59CB",
            result: {
              player: 3
            },
            filter: (event, player) => !player.hasSkill("qianxing")
          },
          {
            async content(event, trigger, player) {
              var card = get.cardPile2((card2) => get.type(card2) == "equip");
              if (card) {
                await player.equip(card);
              }
            },
            translate: "\u4F60\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u88C5\u5907\u4E00\u5F20\u88C5\u5907\u724C",
            result: {
              player: 2
            }
          },
          {
            async content(event, trigger, player) {
              var card = get.cardPile2((card2) => get.type(card2) == "basic");
              if (card) {
                await player.gain(card, "gain2", "log");
              }
            },
            translate: "\u4F60\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u57FA\u672C\u724C",
            result: {
              player: 2
            }
          },
          {
            async content(event, trigger, player) {
              var card = get.cardPile2((card2) => get.type(card2) == "trick");
              if (card) {
                await player.gain(card, "gain2", "log");
              }
            },
            translate: "\u4F60\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C",
            result: {
              player: 2
            }
          },
          {
            async content(event, trigger, player) {
              var card = get.cardPile2((card2) => get.type(card2) == "delay");
              if (card) {
                await player.gain(card, "gain2", "log");
              }
            },
            translate: "\u4F60\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u5EF6\u65F6\u9526\u56CA\u724C",
            result: {
              player: 2
            }
          },
          {
            async content(event, trigger, player) {
              let cards2 = get.cards(3);
              await game.cardsGotoOrdering(cards2);
              await player.showCards(cards2);
              var num = 0;
              for (var i = 0; i < cards2.length; i++) {
                if (get.suit(cards2[i]) == "heart") {
                  num++;
                  cards2.splice(i--, 1);
                }
              }
              if (num) {
                await player.recover(num);
              }
              if (cards2.length) {
                await player.gain(event.cards, "gain2");
                game.delay();
              }
            },
            translate: "\u4F60\u5C55\u793A\u724C\u5806\u9876\u7684\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u56DE\u590DX\u70B9\u4F53\u529B\uFF08X\u4E3A\u5176\u4E2D\u7EA2\u6843\u724C\u6570\u76EE\uFF09\uFF0C\u7136\u540E\u4F60\u5C06\u5176\u4E2D\u7684\u7EA2\u6843\u724C\u7F6E\u4E8E\u5F03\u724C\u5806\uFF0C\u5E76\u83B7\u5F97\u5176\u4ED6\u724C",
            result: {
              player: 3
            }
          },
          {
            async content(event, trigger, player) {
              await player.chooseToUse();
            },
            translate: "\u4F60\u53EF\u4EE5\u7ACB\u5373\u4F7F\u7528\u4E00\u5F20\u724C",
            filter(event, player) {
              return player.countCards("h") > 0;
            },
            result: {
              player: (player) => player.countCards("h") > 0 ? 1 : 0
            }
          },
          {
            async content(event, trigger, player) {
              player.addTempSkill("fengyin");
            },
            translate: "\u672C\u56DE\u5408\u4F60\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548",
            filter: (event, player) => !player.hasSkill("fengyin"),
            result: {
              player: -2
            }
          }
        ],
        /**
         * @type skillContent[] 技能发动效果(仅trigger.player)
         */
        skillContentList_onlyTarget: [
          {
            async content(event, trigger, player) {
              trigger.player.draw();
            },
            translate: "\u5176\u6478\u4E00\u5F20\u724C",
            result: {
              evtPlayer: 1
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.draw(2);
            },
            translate: "\u5176\u6478\u4E24\u5F20\u724C",
            result: {
              evtPlayer: 2
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.recover();
            },
            translate: "\u5176\u56DE\u590D1\u70B9\u4F53\u529B",
            filter: (event, player) => !event.player.isHealthy(),
            result: {
              evtPlayer: (player) => player.isHealthy() ? 0 : 1
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.damage("nocard", player);
            },
            translate: "\u5176\u53D7\u52301\u70B9\u6765\u81EA\u4E8E\u4F60\u7684\u4F24\u5BB3",
            result: {
              evtPlayer: (player) => player.hasSkillTag("maixie") ? 1 : -1
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.damage(2, "nocard", player);
            },
            translate: "\u5176\u53D7\u52302\u70B9\u6765\u81EA\u4E8E\u4F60\u7684\u4F24\u5BB3",
            result: {
              evtPlayer: (player) => player.hasSkillTag("maixie") && player.hp > 2 ? 2 : -2
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.loseHp();
            },
            translate: "\u5176\u5931\u53BB1\u70B9\u4F53\u529B",
            result: {
              evtPlayer: (player) => player.hasSkillTag("maihp") ? 1 : -1
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.chooseToDiscard("he", true);
            },
            filter: (event, player) => event.player.countCards("he") > 0,
            translate: "\u5176\u9700\u5F03\u7F6E\u4E00\u5F20\u724C",
            result: {
              evtPlayer: (player) => {
                if (player.countCards("he") == 0) {
                  return 0;
                }
                if (player.hasSkillTag("nodiscard")) {
                  return 1;
                }
                return -1;
              }
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.gainMaxHp();
            },
            translate: "\u5176\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650",
            result: {
              evtPlayer: 1
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.loseMaxHp();
            },
            translate: "\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u4E0A\u9650",
            result: {
              evtPlayer: (player) => player.maxHp == 1 ? -Infinity : -2
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.turnOver();
            },
            translate: "\u5176\u7FFB\u9762",
            result: {
              evtPlayer: (player) => {
                if (player.hasSkillTag("noturn")) {
                  return 0;
                }
                return player.isTurnedOver() ? 1 : -1;
              }
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.link();
            },
            translate: "\u5176\u6A2A\u7F6E/\u91CD\u7F6E",
            result: {
              evtPlayer: (player) => {
                if (player.hasSkillTag("noLink")) {
                  return 0;
                }
                if (player.hasSkillTag("nofire") && player.hasSkillTag("nothunder")) {
                  return 0;
                }
                return player.isLinked() ? 1 : -1;
              }
            }
          },
          {
            async content(event, trigger, player) {
              const next = trigger.player.judge((card) => {
                if (get.color(card) == "black") {
                  return 2;
                }
                return -0.5;
              });
              next.judge2 = (result3) => {
                return result3.bool;
              };
              const result2 = next.forResult();
              if (result2.bool) {
                trigger.player.chooseDrawRecover();
              }
            },
            translate: "\u5176\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u5176\u9009\u62E9\u6478\u724C\u6216\u8005\u56DE\u8840",
            result: {
              evtPlayer: (player) => player.hasSkill("tiandu") || player.hasSkill("xinleiji") ? 3 : 1
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.die();
            },
            translate: "\u5176\u7ACB\u5373\u9635\u4EA1",
            result: {
              evtPlayer: -Infinity
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.getBuff();
            },
            translate: "\u5176\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u6B63\u9762\u6548\u679C",
            result: {
              evtPlayer: 1
            }
          },
          {
            async content(event, trigger, player) {
              var card = get.cardPile2((card2) => get.type(card2) == "equip");
              if (card) {
                await trigger.player.equip(card);
              }
            },
            translate: "\u5176\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u88C5\u5907\u4E00\u5F20\u88C5\u5907\u724C",
            result: {
              evtPlayer: 2
            }
          },
          {
            async content(event, trigger, player) {
              var card = get.cardPile2((card2) => get.type(card2) == "basic");
              if (card) {
                await trigger.player.gain(card, "gain2", "log");
              }
            },
            translate: "\u5176\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u57FA\u672C\u724C",
            result: {
              evtPlayer: 2
            }
          },
          {
            async content(event, trigger, player) {
              var card = get.cardPile2((card2) => get.type(card2) == "trick");
              if (card) {
                await trigger.player.gain(card, "gain2", "log");
              }
            },
            translate: "\u5176\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C",
            result: {
              evtPlayer: 2
            }
          },
          {
            async content(event, trigger, player) {
              var card = get.cardPile2((card2) => get.type(card2) == "delay");
              if (card) {
                await trigger.player.gain(card, "gain2", "log");
              }
            },
            translate: "\u5176\u968F\u673A\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u5EF6\u65F6\u9526\u56CA\u724C",
            result: {
              evtPlayer: 2
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.chooseToUse();
            },
            translate: "\u5176\u53EF\u4EE5\u7ACB\u5373\u4F7F\u7528\u4E00\u5F20\u724C",
            filter(event, player) {
              return event.player.countCards("h") > 0;
            },
            result: {
              evtPlayer: (player) => player.countCards("h") > 0 ? 1 : 0
            }
          },
          {
            async content(event, trigger, player) {
              trigger.player.addTempSkill("fengyin");
            },
            filter(event, player) {
              return !event.player.hasSkill("fengyin");
            },
            translate: "\u672C\u56DE\u5408\u5176\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548",
            result: {
              evtPlayer: -2
            }
          }
        ],
        /**
         * @type skillContent[] 技能发动效果(仅trigger.num存在)
         */
        skillContentList_hasNum: [
          {
            async content(event, trigger, player) {
              trigger.num++;
            },
            translate: "\u8BE5\u6570\u503C+1",
            result: {
              evtPlayer(player, triggerName) {
                if (["damage", "loseHp", "loseMaxHp"].includes(triggerName)) {
                  return -1;
                }
                return 1;
              }
            }
          },
          {
            async content(event, trigger, player) {
              trigger.num += 2;
            },
            translate: "\u8BE5\u6570\u503C+2",
            result: {
              evtPlayer(player, triggerName) {
                if (["damage", "loseHp", "loseMaxHp"].includes(triggerName)) {
                  return -2;
                }
                return 2;
              }
            }
          },
          {
            async content(event, trigger, player) {
              trigger.num--;
            },
            translate: "\u8BE5\u6570\u503C-1",
            result: {
              evtPlayer(player, triggerName) {
                if (["damage", "loseHp", "loseMaxHp"].includes(triggerName)) {
                  return 1;
                }
                return -1;
              }
            }
          },
          {
            async content(event, trigger, player) {
              trigger.num -= 2;
            },
            translate: "\u8BE5\u6570\u503C-2",
            result: {
              evtPlayer(player, triggerName) {
                if (["damage", "loseHp", "loseMaxHp"].includes(triggerName)) {
                  return 2;
                }
                return -2;
              }
            }
          },
          {
            async content(event, trigger, player) {
              trigger.num *= 2;
            },
            translate: "\u8BE5\u6570\u503C\u4E582",
            result: {
              evtPlayer(player, triggerName) {
                if (["damage", "loseHp", "loseMaxHp"].includes(triggerName)) {
                  return -2;
                }
                return 2;
              }
            }
          }
        ],
        /**
         * @type skillContent[] 技能发动效果(仅可取消的时机可用)
         */
        skillContentList_onlyCancel: [
          {
            async content(event, trigger, player) {
              trigger.cancel();
            },
            translate: "\u53D6\u6D88\u8BE5\u6548\u679C",
            result: {
              evtPlayer(player, triggerName) {
                if (["damage", "loseHp", "loseMaxHp", "addJudge"].includes(triggerName)) {
                  return 1;
                }
                return -2;
              }
            }
          }
        ]
      }
    }
  },
  //派对浪客
  nsxingyun: {
    audio: 2,
    enable: "chooseToUse",
    getSixiang(card) {
      if (typeof card == "string") {
        card = { name: card };
      }
      if (card.name == "shan") {
        return "\u7384\u6B66";
      }
      var type = get.type(card, null, false);
      if (type == "delay") {
        return "\u6731\u96C0";
      }
      if (get.tag(card, "damage")) {
        return "\u767D\u864E";
      }
      if (get.tag(card, "recover")) {
        return "\u7384\u6B66";
      }
      if (type == "trick") {
        return "\u9752\u9F99";
      }
      return false;
    },
    filter(event, player) {
      if (player.hasSkill("nsxingyun_round")) {
        return false;
      }
      var list = player.getStorage("nsxingyun");
      if (list.length >= 4) {
        return false;
      }
      for (var i of lib.inpile) {
        var type = lib.skill.nsxingyun.getSixiang(i);
        if (!type || list.includes(type)) {
          continue;
        }
        if (event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
          return true;
        }
        if (i == "sha") {
          for (var j of lib.inpile_nature) {
            if (event.filterCard(get.autoViewAs({ name: i, nature: j }, "unsure"), player, event)) {
              return true;
            }
          }
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var map = { \u9752\u9F99: [], \u6731\u96C0: [], \u767D\u864E: [], \u7384\u6B66: [] };
        var list = player.getStorage("nsxingyun");
        for (var i of lib.inpile) {
          var type = lib.skill.nsxingyun.getSixiang(i);
          if (!type || list.includes(type)) {
            continue;
          }
          if (event.filterCard({ name: i }, player, event)) {
            map[type].push([get.type2(i, false), "", i]);
          }
          if (i == "sha") {
            for (var j of lib.inpile_nature) {
              if (event.filterCard({ name: i, nature: j }, player, event)) {
                map[type].push([get.type2(i, false), "", i, j]);
              }
            }
          }
        }
        var dialog = ["\u661F\u9668", "hidden"];
        for (var i in map) {
          if (map[i].length > 0) {
            dialog.push('<div class="text center">' + i + "</div>");
            dialog.push([map[i], "vcard"]);
          }
        }
        return ui.create.dialog.apply(ui.create, dialog);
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
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        return _status.event.player.getUseValue(
          {
            name: button.link[2],
            nature: button.link[3]
          },
          false
        );
      },
      backup(links, player) {
        return {
          selectCard: 1,
          filterCard: true,
          popname: true,
          position: "hs",
          check(card) {
            return 7 - get.value(card);
          },
          viewAs: { name: links[0][2], nature: links[0][3] },
          async precontent(event, trigger, player2) {
            player2.addTempSkill("nsxingyun_round");
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: {
      threaten: 2.6,
      order: 1,
      result: { player: 1 }
    },
    group: "nsxingyun_clear",
    derivation: ["nsxingyun_faq", "bazhen"],
    subSkill: {
      backup: {},
      clear: {
        trigger: { player: "useCardAfter" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.skill == "nsxingyun_backup" && event.cards.length == 1 && lib.skill.nsxingyun.getSixiang(event.card) != lib.skill.nsxingyun.getSixiang(event.cards[0]) && !player.getStorage("nsxingyun").includes(lib.skill.nsxingyun.getSixiang(event.card));
        },
        async content(event, trigger, player) {
          await player.draw({ num: 2 });
          player.markAuto("nsxingyun", [lib.skill.nsxingyun.getSixiang(trigger.card)]);
          if (player.getStorage("nsxingyun").length >= 4) {
            await player.addSkills("bazhen");
          }
        }
      },
      round: {
        charlotte: true,
        onremove: true
      }
    }
  },
  nshanlang: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer((current) => player != current && player.canCompare(current));
    },
    async cost(event, trigger, player) {
      const goon = player.hasCard(function(card) {
        return get.value(card) <= 7;
      }, "h");
      event.result = await player.chooseTarget([1, 3], get.prompt(event.skill), "\u548C\u81F3\u591A\u4E09\u540D\u89D2\u8272\u8FDB\u884C\u62FC\u70B9", function(card, player2, target) {
        return target != player2 && player2.canCompare(target);
      }).set("ai", function(target) {
        if (!_status.event.goon) {
          return false;
        }
        var att = get.attitude(_status.event.player, target);
        if (att >= 0) {
          return 0;
        }
        if (target.hasSkillTag("noh")) {
          att /= 3;
        }
        return -att / Math.sqrt(target.countCards("h"));
      }).set("goon", goon).forResult();
    },
    async content(event, trigger, player) {
      const { targets } = event;
      let result2;
      event.max_num = 0;
      targets.sortBySeat();
      const next = player.chooseToCompare(targets);
      next.callback = lib.skill.nshanlang.callback;
      await next;
      if (!event.target) {
        return;
      }
      const target = event.target;
      result2 = await player.chooseBool("\u662F\u5426\u4EE4" + get.translation(target) + "\u83B7\u5F97\u4E00\u5F20\u724C\uFF1F").set("goon", get.attitude(player, target) > 0).set("ai", () => _status.event.goon).forResult();
      if (result2.bool) {
        const card = get.cardPile2((card2) => {
          return !lib.skill.nsxingyun.getSixiang(card2);
        });
        if (card) {
          await target.gain(card, "gain2");
        }
      }
    },
    async callback(event, trigger, player) {
      const { target } = event;
      var list = [
        [player, event.num1],
        [target, event.num2]
      ], evt = event.getParent(2);
      for (var i of list) {
        if (i[1] > evt.max_num) {
          evt.max_num = i[1];
          evt.target = i[0];
        } else if (evt.target && i[1] == evt.max_num && i[0] != evt.target) {
          delete evt.target;
        }
      }
    }
  },
  //钟离牧
  nskuanhuai: {
    trigger: { player: "phaseUseBegin" },
    async content(event, trigger, player) {
      const card = get.discardPile((card2) => get.type(card2) != "basic");
      if (card) {
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
      }
      player.addTempSkill("nskuanhuai_blocker", "phaseUseAfter");
      player.addTempSkill("nskuanhuai_effect");
    },
    subSkill: {
      blocker: {
        charlotte: true,
        mod: {
          cardEnabled(card) {
            if (get.type(card) == "basic") {
              return false;
            }
          },
          cardSavable(card) {
            if (get.type(card) == "basic") {
              return false;
            }
          }
        }
      },
      effect: {
        trigger: { player: "phaseDiscardEnd" },
        charlotte: true,
        popup: false,
        filter(event, player) {
          return player.hasHistory("lose", function(evt) {
            if (evt.type != "discard" || evt.getParent("phaseDiscard") != event) {
              return false;
            }
            for (var i of evt.cards2) {
              if (get.type(i, null, false) == "basic" && get.position(i, true) == "d" && player.hasUseTarget(i)) {
                return true;
              }
            }
            return false;
          });
        },
        async content(event, trigger, player) {
          var _a;
          let result2;
          const cards2 = player.getHistory("lose", (evt) => evt.type === "discard" && evt.getParent("phaseDiscard") === trigger).flatMap((evt) => evt.cards2).filter((card) => get.type(card, null, false) === "basic" && get.position(card, true) === "d");
          while (true) {
            const cards22 = cards2.filter((card2) => get.position(card2, true) == "d" && player.hasUseTarget(card2));
            if (!cards22.length) {
              return;
            }
            result2 = await player.chooseButton({
              createDialog: ["\u5BBD\u6000\uFF1A\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C\uFF1F", cards22]
            }).forResult();
            if (!result2.bool) {
              return;
            }
            const card = (_a = result2.links) == null ? void 0 : _a[0];
            const index = cards2.indexOf(card);
            if (index != -1) {
              cards2.splice(index, 1);
            }
            await player.chooseUseTarget(card, true);
          }
        }
      }
    }
  },
  nsdingbian: {
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      if (player != _status.currentPhase) {
        return false;
      }
      return get.type(event.card) != "basic";
    },
    async content(event, trigger, player) {
      var _a;
      let result2;
      player.addTempSkill("nsdingbian_mark");
      player.addMark("nsdingbian_mark", 1, false);
      const storage = player.getStorage("nsdingbian_ignore");
      let goon = false;
      for (const name of lib.inpile) {
        if (get.type(name) == "basic" && !storage.includes(name)) {
          goon = true;
          break;
        }
      }
      if (goon) {
        result2 = await player.chooseControl().set("choiceList", ["\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u57FA\u672C\u724C", "\u4EE4\u4E00\u79CD\u57FA\u672C\u724C\u4E8E\u672C\u56DE\u5408\u5185\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650"]).set("prompt", "\u5B9A\u8FB9\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => {
          const player2 = _status.event.player;
          const list2 = ["tao", "shan"];
          const list22 = player2.getStorage("nsdingbian_ignore");
          list2.removeArray(list22);
          if (!list2.length) {
            return 0;
          }
          const num1 = player2.countCards("hs", (card) => {
            return get.type(card) != "basic" && player2.hasValueTarget(card, null, true);
          });
          const num2 = player2.getHandcardLimit();
          if (player2.countCards("h", list2) <= num2 - num1) {
            return 0;
          }
          return 1;
        }).forResult();
      } else {
        result2 = { index: 0 };
      }
      if (result2.index == 0) {
        const card = get.cardPile2((card2) => get.type(card2, null, false) == "basic");
        if (card) {
          await player.gain(card, "gain2");
        }
        return;
      }
      const list = [];
      const storage2 = player.getStorage("nsdingbian_ignore");
      for (const name of lib.inpile) {
        if (get.type(name) == "basic" && !storage2.includes(name)) {
          list.push(name);
        }
      }
      result2 = await player.chooseButton(["\u4EE4\u4E00\u79CD\u57FA\u672C\u724C\u4E8E\u672C\u56DE\u5408\u5185\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650", [list, "vcard"]], true).set("ai", (button) => {
        const name = button.link[2];
        const player2 = _status.event.player;
        if (name == "sha") {
          return 0;
        }
        const cards2 = player2.getCards("h", name);
        if (!cards2.length) {
          return 0;
        }
        return get.value(cards2, player2);
      }).forResult();
      if (result2.bool && ((_a = result2.links) == null ? void 0 : _a.length)) {
        player.markAuto("nsdingbian_ignore", [result2.links[0][2]]);
      }
    },
    subSkill: {
      mark: {
        onremove(player) {
          delete player.storage.nsdingbian_mark;
          delete player.storage.nsdingbian_ignore;
        },
        mod: {
          maxHandcard: (player, num) => num - player.countMark("nsdingbian_mark"),
          ignoredHandcard(card, player) {
            if (player.getStorage("nsdingbian_ignore").includes(get.name(card, player))) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name == "phaseDiscard" && player.getStorage("nsdingbian_ignore").includes(get.name(card, player))) {
              return false;
            }
          }
        },
        intro: { content: "\u624B\u724C\u4E0A\u9650-#" }
      }
    }
  },
  //李密
  nstuilun: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.hp > 1 && player.countCards("h") > 1 && player.hasCard(function(card) {
        return lib.filter.cardDiscardable(card, player, "nstuilun");
      }, "h");
    },
    prompt2: "\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B\uFF08\u81F3\u591A\u5931\u53BB\u81F31\u70B9\uFF09\u5E76\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF08\u81F3\u591A\u5F03\u7F6E\u81F3\u4E00\u5F20\uFF09\u3002",
    check(event, player) {
      if (game.hasPlayer(function(current) {
        return current != player && current.hp >= player.hp;
      })) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      let result2;
      if (player.hp == 2) {
        result2 = { numbers: [1] };
      } else {
        result2 = await player.chooseNumbers({
          list: [
            {
              min: 1,
              max: player.hp - 1,
              prompt: "\u8BF7\u9009\u62E9\u5931\u53BB\u4F53\u529B\u7684\u91CF"
            }
          ],
          processAI() {
            return [Math.floor(get.rand(0, player.hp - 2)) + 1];
          }
        }).forResult();
      }
      await player.loseHp(result2.numbers[0]);
      if (player.countCards("h") > 1 && player.hasCard((card) => lib.filter.cardDiscardable(card, player, "nstuilun"), "h")) {
        await player.chooseToDiscard({
          forced: true,
          position: "h",
          selectCard: [1, player.countCards("h") - 1],
          allowChooseAll: true
        });
      } else {
        await game.delayx();
      }
      player.addTempSkill("nstuilun_effect", {
        player: "phaseBeginStart"
      });
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { global: "phaseBegin" },
        forced: true,
        popup: false,
        filter(event, player) {
          return player.hp < event.player.hp || player.hp > 0 && player.countCards("h") < event.player.countCards("h");
        },
        async content(event, trigger, player) {
          let result2;
          if (player.hp < trigger.player.hp) {
            result2 = await player.chooseTarget("\u9000\u8BBA\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D\u6216\u5931\u53BB1\u70B9\u4F53\u529B\uFF1F").set("ai", (target) => {
              let eff = get.effect(target, { name: "losehp" }, player, player);
              if (target.isDamaged()) {
                eff = Math.max(eff, get.recoverEffect(target, player, player));
              }
              return eff;
            }).forResult();
            if (result2.bool) {
              const target = result2.targets[0];
              player.logSkill("nstuilun_effect", target);
              if (target.isHealthy()) {
                result2 = { index: 1 };
              } else {
                result2 = await player.chooseControl("\u56DE\u590D1\u70B9\u4F53\u529B", "\u5931\u53BB1\u70B9\u4F53\u529B").set("prompt", "\u4EE4" + get.translation(target) + "\u2026").set("ai", () => {
                  if (get.recoverEffect(target, player, player) >= get.effect(target, { name: "losehp" }, player, player)) {
                    return 0;
                  }
                  return 1;
                }).forResult();
              }
              if (result2.index == 0) {
                await target.recover();
              } else {
                await target.loseHp();
              }
            }
          }
          if (trigger.player.countCards("h") > player.countCards("h")) {
            result2 = await player.chooseTarget("\u9000\u8BBA\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u6216\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1F").set("ai", (target) => {
              const att = get.attitude(player, target);
              if (att > 0 || target.countCards("he") == 0) {
                return get.effect(target, { name: "draw" }, player, player);
              }
              return get.effect(target, { name: "guohe_copy2" }, target, player);
            }).forResult();
            if (result2.bool) {
              const target = result2.targets[0];
              player.logSkill("nstuilun_effect", target);
              if (!target.countCards("he")) {
                result2 = { index: 0 };
              } else {
                result2 = await player.chooseControl("\u6478\u4E00\u5F20\u724C", "\u5F03\u7F6E\u4E00\u5F20\u724C").set("prompt", "\u4EE4" + get.translation(target) + "\u2026").set("ai", () => get.attitude(player, target) > 0 ? 0 : 1).forResult();
              }
              if (result2.index == 0) {
                await target.draw();
              } else {
                await target.chooseToDiscard("he", true);
              }
            }
          }
        }
      }
    }
  },
  //阮籍
  nsshizui: {
    trigger: { target: "useCardToTargeted" },
    usable: 1,
    filter(event, player) {
      var type = get.type(event.card, null, false);
      return (type == "basic" || type == "trick") && player.countCards("he") > 0 && player.hasUseTarget({ name: "jiu" }, null, true);
    },
    async cost(event, trigger, player) {
      var suit = get.suit(trigger.card), cards2 = trigger.cards.filterInD();
      var str = "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011";
      if (lib.suit.includes(suit)) {
        str += "\uFF1B\u82E5\u5F03\u7F6E" + get.translation(suit) + "\u724C\uFF0C\u5219" + get.translation(trigger.card) + "\u5BF9\u4F60\u65E0\u6548";
      }
      if (cards2.length) {
        str += "\uFF1B\u82E5\u5F03\u7F6E\u2663\u724C\u5219\u83B7\u5F97" + get.translation(cards2);
      }
      str += "\u3002";
      var next = player.chooseToDiscard("he", get.prompt(event.skill), str, "chooseonly");
      next.set("val1", cards2.length ? get.value(cards2, player) : 0);
      next.set("val2", -get.effect(player, trigger.card, trigger.player, player));
      next.set("suit", suit);
      next.set("ai", function(card) {
        var base = 2, suit2 = get.suit(card);
        if (suit2 == "club") {
          base += _status.event.val1;
        }
        if (suit2 == _status.event.suit) {
          base += _status.event.val2;
        }
        return base - get.value(card);
      });
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.discard(cards2);
      const suit1 = get.suit(cards2[0], player);
      await player.chooseUseTarget("jiu", true);
      const suit2 = get.suit(trigger.card, false);
      if (suit1 == suit2 && lib.suit.includes(suit1)) {
        trigger.excluded.add(player);
      }
      if (suit1 == "club") {
        const cards3 = trigger.cards.filterInD();
        if (cards3.length > 0) {
          await player.gain(cards3, "gain2");
        }
      }
    }
  },
  nsxiaoye: {
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player.hasHistory("useCard", function(evt) {
        return evt.card.name == "jiu";
      }) && event.player.hasHistory("useCard", function(evt) {
        return (evt.card.name == "sha" || get.type(evt.card) == "trick") && player.hasUseTarget({
          name: evt.card.name,
          nature: evt.card.nature,
          isCard: true
        });
      });
    },
    async cost(event, trigger, player) {
      const list = [];
      trigger.player.getHistory("useCard", function(evt) {
        if (evt.card.name != "sha" && get.type(evt.card) != "trick") {
          return;
        }
        if (evt.card.name == "sha" && evt.card.nature) {
          list.add("sha:" + evt.card.nature);
        } else {
          list.add(evt.card.name);
        }
      });
      for (let i = 0; i < list.length; i++) {
        if (list[i].indexOf("sha:") == 0) {
          list[i] = ["\u57FA\u672C", "", "sha", list[i].slice(4)];
        } else {
          list[i] = [get.type(list[i]), "", list[i]];
        }
      }
      const result2 = await player.chooseButton([get.prompt(event.skill), [list, "vcard"]]).set("filterButton", function(button) {
        return player.hasUseTarget({
          name: button.link[2],
          nature: button.link[3],
          isCard: true
        });
      }).set("ai", function(button) {
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3],
          isCard: true
        });
      }).forResult();
      if (result2.bool) {
        event.result = {
          bool: true,
          cost_data: {
            card: {
              name: result2.links[0][2],
              nature: result2.links[0][3],
              isCard: true
            }
          }
        };
      }
    },
    async content(event, trigger, player) {
      player.chooseUseTarget(true, event.cost_data.card);
    }
  },
  //臧洪
  nsshimeng: {
    enable: "phaseUse",
    usable: 1,
    selectTarget: [1, Infinity],
    filterTarget: true,
    async contentBefore(event, trigger, player) {
      const parent = event.getParent();
      if (parent == null) {
        return;
      }
      parent._nsshimeng_count = [0, 0];
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result2;
      if (!target.isIn()) {
        return;
      }
      result2 = await target.chooseToUse("\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u6478\u4E00\u5F20\u724C", function(card, player2) {
        if (get.name(card) != "sha") {
          return false;
        }
        return lib.filter.cardEnabled.apply(this, arguments);
      }).set("addCount", false).forResult();
      const parent = event.getParent();
      if (!parent) {
        return;
      }
      if (result2.bool) {
        parent._nsshimeng_count[0]++;
      } else {
        parent._nsshimeng_count[1]++;
        await target.draw();
      }
    },
    async contentAfter(event, trigger, player) {
      var _a;
      const list = (_a = event.getParent()) == null ? void 0 : _a._nsshimeng_count;
      if (list[0] < list[1]) {
        await player.changeHujia(1);
        await player.loseHp();
      }
    },
    ai: {
      order: 3.05,
      result: {
        player(player, target) {
          var att = get.attitude(player, target);
          if (att <= 0) {
            return 0;
          }
          if (player.hp > 1 || player.countCards("hs", ["tao", "jiu"])) {
            return 1;
          }
          if (!ui.selected.targets.length) {
            if (target != player) {
              return 0;
            }
            if (player.hasSha()) {
              return 1;
            }
            return 0;
          }
          if (ui.selected.targets.length > 1 && !target.hasSha()) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  nsqiyue: {
    trigger: {
      global: ["turnOverEnd", "linkEnd", "showCharacterEnd", "hideCharacterEnd", "removeCharacterEnd"]
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  nsxuezhu: {
    trigger: { player: "damageEnd", source: "damageSource" },
    filter(event, player) {
      return event.player.isIn();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.draw(2);
      await trigger.player.turnOver();
    },
    check(event, player) {
      return !event.player.isTurnedOver() || get.attitude(player, event.player) > 0;
    }
  },
  noname_zhuyuan: {
    charlotte: true,
    enable: "phaseUse",
    position: "he",
    selectCard: 4,
    complexCard: true,
    prompt: "\u5C06\u56DB\u5F20\u82B1\u8272\u5404\u4E0D\u540C\u7684\u724C\u4EA4\u4E00\u540D\u89D2\u8272\u5E76\u4EE4\u4F60\u4E0E\u5176\u83B7\u5F97\u3010\u94C1\u9A91\u3011\u548C\u3010\u6FC0\u6602\u3011\u76F4\u5230\u5404\u81EA\u56DE\u5408\u7ED3\u675F",
    check(card) {
      if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
        return 0;
      }
      if (!ui.selected.cards.length && card.name == "du") {
        return 20;
      }
      var player = get.owner(card);
      if (ui.selected.cards.length >= Math.max(2, player.countCards("h") - player.hp)) {
        return 0;
      }
      if (player.hp == player.maxHp || player.countCards("h") <= 1) {
        var players = game.filterPlayer();
        for (var i = 0; i < players.length; i++) {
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
    filterCard(card, player) {
      var suit = get.suit(card, player);
      for (var i = 0; i < ui.selected.cards.length; i++) {
        if (get.suit(ui.selected.cards[i], player) == suit) {
          return false;
        }
      }
      return true;
    },
    filter(event, player) {
      var suits = [];
      player.countCards("he", function(card) {
        if (suits.length < 4) {
          suits.add(get.suit(card, player));
        }
      });
      if (suits.length < 4) {
        return false;
      }
      var stat = player.getStat();
      if (!stat.noname_zhuyuan) {
        return true;
      }
      return game.hasPlayer(function(current) {
        return current != player && !stat.noname_zhuyuan.includes(current);
      });
    },
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      var stat = player.getStat();
      if (!stat.noname_zhuyuan) {
        return true;
      }
      return !stat.noname_zhuyuan.includes(target);
    },
    discard: false,
    lose: false,
    delay: false,
    derivation: ["noname_retieji", "noname_jiang"],
    async content(event, trigger, player) {
      var _a;
      const stat = player.getStat();
      (_a = stat.noname_zhuyuan) != null ? _a : stat.noname_zhuyuan = [];
      stat.noname_zhuyuan.push(event.target);
      await player.give(event.cards, event.target, true);
      game.log(player, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010\u94C1\u9A91\u3011");
      player.addTempSkill("noname_retieji", {
        player: "phaseAfter"
      });
      game.log(player, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010\u6FC0\u6602\u3011");
      player.addTempSkill("noname_jiang", {
        player: "phaseAfter"
      });
      game.log(event.target, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010\u94C1\u9A91\u3011");
      event.target.addTempSkill("noname_retieji", {
        player: "phaseAfter"
      });
      game.log(event.target, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010\u6FC0\u6602\u3011");
      event.target.addTempSkill("noname_jiang", {
        player: "phaseAfter"
      });
    },
    mod: {
      targetInRange(card, player) {
        var stat = player.getStat();
        if (stat.noname_zhuyuan) {
          return true;
        }
      },
      cardUsable(card, player) {
        var stat = player.getStat();
        if (!stat.noname_zhuyuan) {
          return Infinity;
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target: 10
      }
    }
  },
  noname_retieji: {
    inherit: "retieji",
    mark: true,
    marktext: "<img style=width:21px src=" + lib.assetURL + "image/character/noname_machao.png>",
    intro: {
      name: "\u5C0F\u65E0\xB7\u94C1\u9A91",
      content: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\u5E76\u4EE4\u8BE5\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u9664\u975E\u8BE5\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u4E0E\u5224\u5B9A\u7ED3\u679C\u82B1\u8272\u76F8\u540C\u7684\u724C\uFF0C\u5426\u5219\u4E0D\u80FD\u4F7F\u7528\u3010\u95EA\u3011\u62B5\u6D88\u6B64\u3010\u6740\u3011\u3002"
    }
  },
  noname_jiang: {
    inherit: "jiang",
    mark: true,
    marktext: "<img style=width:21px src=" + lib.assetURL + "image/character/noname_sunce.png>",
    intro: {
      name: "\u5C0F\u65E0\xB7\u6FC0\u6602",
      content: "\u6BCF\u5F53\u4F60\u4F7F\u7528\uFF08\u6307\u5B9A\u76EE\u6807\u540E\uFF09\u6216\u88AB\u4F7F\u7528\uFF08\u6210\u4E3A\u76EE\u6807\u540E\uFF09\u4E00\u5F20\u3010\u51B3\u6597\u3011\u6216\u7EA2\u8272\u7684\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002"
    }
  },
  noname_duocai: {
    charlotte: true,
    trigger: {
      global: ["loseAfter", "gainAfter", "equipAfter", "addJudgeAfter", "loseAsyncAfter", "addToExpansionAfter", "cardsDiscardAfter"]
    },
    filter(event, player) {
      return game.hasPlayer2((i) => i !== player && event.getd(i, "cards2").length);
    },
    direct: true,
    async content(event, trigger, player) {
      var _a, _b;
      let result2;
      if (trigger.delay == false && player != game.me && !player.isOnline()) {
        await game.delayx();
      }
      const cards2 = game.filterPlayer2((i) => i !== player && trigger.getd(i, "cards2").length).flatMap((target) => trigger.getd(target, "cards2"));
      result2 = await player.chooseButton({
        createDialog: [get.prompt2("noname_duocai"), cards2],
        selectButton: [1, cards2.length],
        ai(button) {
          return get.value(button.link);
        }
      }).forResult();
      if (!result2.bool) {
        return;
      }
      player.logSkill("noname_duocai");
      await player.gain({
        cards: result2.links,
        animate: "gain2"
      });
      if (((_a = result2.links) == null ? void 0 : _a.length) && result2.links.length <= 2) {
        if (result2.links.length == 2) {
          await player.draw();
        } else {
          await player.recover();
        }
        return;
      }
      const filterTarget = (card, player2, target) => {
        return target !== player2 && target.countDiscardableCards(player2, "hej") > 0;
      };
      if (!game.hasPlayer((current) => filterTarget(null, player, current))) {
        return;
      }
      result2 = await player.chooseTarget({
        prompt: "\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C",
        forced: true,
        filterTarget,
        ai(target) {
          const player2 = _status.event.player;
          return get.effect(target, { name: "guohe" }, player2, player2);
        }
      }).forResult();
      if (result2.bool && ((_b = result2.targets) == null ? void 0 : _b.length)) {
        const target = result2.targets[0];
        player.line(target, "green");
        await player.discardPlayerCard({
          target,
          position: "hej",
          forced: true
        });
      }
    }
  },
  nsbizhao: {
    trigger: { player: "showCharacterAfter" },
    forced: true,
    hiddenSkill: true,
    filter(event, player) {
      var _a;
      return ((_a = event.toShow) == null ? void 0 : _a.some((name) => {
        return get.character(name, 3).includes("nsbizhao");
      })) && player != _status.currentPhase;
    },
    async content(event, trigger, player) {
      player.addTempSkill(event.name + "_effect", { player: "phaseBeginStart" });
      player.addMark(event.name + "_effect", 1, false);
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5176\u4ED6\u89D2\u8272\u81F3\u81EA\u5DF1\u7684\u8DDD\u79BB+#" },
        mod: {
          globalTo(source, player, distance) {
            return distance + player.countMark("nsbizhao_effect");
          }
        }
      }
    }
  },
  nsqingde: {
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    usable: 1,
    filter(event, player) {
      if (!event.card || !event.cards || event.player == event.source || event.card.name != "sha" && get.type(event.card) != "trick" || event.cards.filterInD().length != 1) {
        return false;
      }
      var target = lib.skill.nsqingde.logTarget(event, player);
      if (player.hasSkillTag("noCompareSource") || target.hasSkillTag("noCompareTarget")) {
        return false;
      }
      return target.countCards("h") > 0;
    },
    logTarget(event, player) {
      if (player == event.source) {
        return event.player;
      }
      return event.source;
    },
    check(event, player) {
      var target = lib.skill.nsqingde.logTarget(event, player);
      return get.attitude(player, target) <= 0;
    },
    async content(event, trigger, player) {
      var _a;
      let result2;
      const target = lib.skill.nsqingde.logTarget(trigger, player);
      const next = player.chooseToCompare(target);
      if (event.triggername == "damageSource") {
        next.set("small", true);
      }
      (_a = next.fixedResult) != null ? _a : next.fixedResult = {};
      next.fixedResult[player.playerid] = trigger.cards.filterInD()[0];
      result2 = await next.forResult();
      if (result2.tie) {
        return;
      }
      let win = result2.bool;
      if (event.triggername == "damageSource") {
        win = !win;
      }
      const target2 = win ? player : target;
      if (event.triggername == "damageSource") {
        result2 = await player.chooseBool("\u662F\u5426\u4EE4" + get.translation(target2) + "\u6478\u4E24\u5F20\u724C\uFF1F").set("ai", () => get.attitude(player, target2) > 0).forResult();
        if (result2.bool) {
          await target2.draw(2);
        }
        return;
      }
      if (!target2.isDamaged()) {
        return;
      }
      result2 = await player.chooseBool("\u662F\u5426\u4EE4" + get.translation(target2) + "\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F").set("ai", () => get.attitude(player, target2) > 0).forResult();
      if (result2.bool) {
        await target2.recover();
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (target.storage.counttrigger && target.storage.counttrigger.nsqingde) {
            return;
          }
          var num = get.number(card);
          if (typeof num == "number") {
            if (target.hasSkillTag("noCompareSource") || player.hasSkillTag("noCompareTarget")) {
              return;
            }
            var hs = player.getCards("h");
            if (card.cards) {
              hs.removeArray(card.cards);
            }
            if (ui.selected.cards) {
              hs.removeArray(ui.selected.cards);
            }
            if (!hs.length) {
              return;
            }
            for (var i of hs) {
              if (get.number(i) >= num) {
                return;
              }
              if (player.hasSkill("tianbian") && get.suit(card) == "heart") {
                return;
              }
            }
            return "zerotarget";
          }
        }
      }
    }
  },
  nsyidi: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterCard: true,
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: false,
    check(card) {
      var player = _status.event.player;
      if (get.type(card) == "basic") {
        if (game.hasPlayer(function(current) {
          return get.attitude(current, player) > 0 && current.getUseValue(card) > player.getUseValue(card, null, true);
        })) {
          return 5 + Math.random();
        }
        return 0;
      }
      if (game.hasPlayer(function(current) {
        return get.attitude(current, player) > 0 && !current.hasJudge("lebu") && current.getUseValue(card) > player.getUseValue(card);
      })) {
        return 4.7 + Math.random();
      }
      if (card.name == "wuxie" && game.hasPlayer(function(current) {
        return get.attitude(current, player) > 0;
      })) {
        return 5 + Math.random();
      }
      return 4 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.give(cards2, target, "visible").forResult();
      if (get.type(cards2[0], player) != "basic") {
        await player.draw().forResult();
        return;
      }
      if (target.getCards("h").includes(cards2[0]) && target.hasUseTarget(cards2[0])) {
        await target.chooseUseTarget(cards2[0]).forResult();
      }
    },
    ai: {
      order: 7,
      result: {
        player(player, target) {
          if (!ui.selected.cards.length || get.type(ui.selected.cards[0], player) == "basic") {
            return 0;
          }
          if (get.value(ui.selected.cards[0]) < 4) {
            return 2;
          }
          return 0.5;
        },
        target: 1
      }
    }
  },
  nsfuzhou: {
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      if (!player.storage.nstaiping && player.getStat("skill").nsfuzhou) {
        return false;
      }
      return player.countCards("he", { color: "black" }) > 0;
    },
    filterCard: { color: "black" },
    filterTarget(card, player, target) {
      return !target.hasJudge("nsfuzhou_card");
    },
    check(card) {
      return 8 - get.value(card);
    },
    prepare: "give",
    position: "he",
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const { target, cards: cards2 } = event;
      await target.addJudge({ name: "nsfuzhou_card" }, cards2[0]);
      cards2[0].storage.nsfuzhou_source = player;
      await game.delayx();
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          if (player.storage.nsfuzhou_draw) {
            if (get.attitude(player, target) > 0 && player.countCards("he", function(card) {
              return get.color(card) == "red";
            })) {
              return 1;
            }
            return 0;
          }
          if (player.storage.nsfuzhou_damage) {
            return -2;
          }
          return -1.5;
        }
      }
    }
  },
  nsfuzhou_num: {
    charlotte: true,
    onremove: true,
    mod: {
      maxHandcard(player, num) {
        return num + player.storage.nsfuzhou_num;
      }
    },
    intro: {
      content(num) {
        return "\u624B\u724C\u4E0A\u9650" + (num < 0 ? "" : "+") + num;
      }
    }
  },
  nsguidao: {
    trigger: { global: "judge" },
    filter(event, player) {
      return player.countCards("hes", function(card) {
        if (player.storage.nstaiping || _status.connectMode && get.position(card) != "e") {
          return true;
        }
        return get.color(card) == "black";
      }) > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(`${get.translation(trigger.player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C${get.prompt(event.skill)}`, "hes", (card) => {
        const player2 = get.player();
        if (!player2.storage.nstaiping && get.color(card) != "black") {
          return false;
        }
        const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
        if (mod2 != "unchanged") {
          return mod2;
        }
        const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
        if (mod != "unchanged") {
          return mod;
        }
        return true;
      }).set("ai", (card) => {
        const trigger2 = get.event().getTrigger();
        const { player: player2, judging } = get.event();
        const result2 = trigger2.judge(card) - trigger2.judge(judging);
        const attitude = get.attitude(player2, trigger2.player);
        let val = get.value(card);
        if (get.subtype(card) == "equip2") {
          val /= 2;
        } else {
          val /= 6;
        }
        if (attitude == 0 || result2 == 0) {
          return 0;
        }
        if (attitude > 0) {
          return result2 - val;
        }
        return -result2 - val;
      }).set("judging", trigger.player.judging[0]).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const next = player.respond(event.cards, event.name, "highlight", "noOrdering");
      await next;
      const { cards: cards2 } = next;
      if (cards2 == null ? void 0 : cards2.length) {
        player.$gain2(trigger.player.judging[0]);
        await player.gain(trigger.player.judging[0]);
        trigger.player.judging[0] = cards2[0];
        trigger.orderingCards.addArray(cards2);
        game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards2);
        await game.delay(2);
      }
    },
    ai: {
      rejudge: true,
      tag: { rejudge: 1 }
    }
  },
  nstaiping: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.getAllHistory("sourceDamage", function(evt) {
        return evt.getParent().name == "nsfuzhou_card";
      }).length > 1 || player.getAllHistory("gain", function(evt) {
        return evt.getParent(2).name == "nsfuzhou_card";
      }).length > 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.nstaiping = true;
      if (player.getAllHistory("sourceDamage", function(evt) {
        return evt.getParent().name == "nsfuzhou_card";
      }).length > 1) {
        player.storage.nsfuzhou_damage = true;
      }
      if (player.getAllHistory("gain", function(evt) {
        return evt.getParent(2).name == "nsfuzhou_card";
      }).length > 1) {
        player.storage.nsfuzhou_draw = true;
      }
    },
    ai: {
      combo: "nsfuzhou"
    },
    derivation: ["nsfuzhou_damage", "nsfuzhou_draw"]
  },
  nsweiyuan: {
    trigger: { player: "useCardToTargeted" },
    direct: true,
    filter(event, player) {
      return player != event.target && event.targets && event.targets.length == 1 && event.target.isIn() && player.isPhaseUsing() && !player.hasSkill("nsweiyuan2") && game.hasPlayer(function(current) {
        return current != player && current != event.target;
      });
    },
    async content(event, trigger, player) {
      let result2;
      result2 = await player.chooseTarget(get.prompt2("nsweiyuan"), (card, player2, target2) => {
        return target2 != player2 && target2 != _status.event.getTrigger().target;
      }).set("ai", (target2) => {
        return Math.max(Math.random(), get.attitude(player, target2));
      }).forResult();
      if (!result2.bool) {
        return;
      }
      player.addTempSkill("nsweiyuan2", "phaseUseAfter");
      const target = result2.targets[0];
      event.target = target;
      player.logSkill("nsweiyuan", target);
      result2 = await target.chooseCard("he", "\u4EA4\u7ED9" + get.translation(trigger.target) + "\u4E00\u5F20\u724C\u5E76\u53D7\u52301\u70B9\u4F24\u5BB3\uFF0C\u6216\u4EE4" + get.translation(player) + "\u6478\u4E00\u5F20\u724C\u4E14\u53EF\u4EE5\u91CD\u590D\u4F7F\u7528\u724C").set("ai", (card) => {
        if (_status.event.goon) {
          return Math.random();
        }
        return 0;
      }).set(
        "goon",
        (() => {
          if (get.attitude(target, player) > 0) {
            return false;
          }
          return Math.random() > 0.5;
        })()
      ).forResult();
      if (result2.bool) {
        await target.gain(result2.cards, trigger.target);
        await target.damage();
      } else {
        player.addTempSkill("nsweiyuan_use");
        await player.draw();
      }
    }
  },
  nsweiyuan2: { charlotte: true },
  nsweiyuan_use_backup: {},
  nsweiyuan_use: {
    enable: "phaseUse",
    charlotte: true,
    sourceSkill: "nsweiyuan",
    mod: {
      cardUsable() {
        if (_status.event.skill == "nsweiyuan_use_backup") {
          return Infinity;
        }
      },
      targetInRange() {
        if (_status.event.skill == "nsweiyuan_use_backup") {
          return true;
        }
      }
    },
    onChooseToUse(event) {
      if (game.online || event.type != "phase") {
        return;
      }
      var list = [];
      event.player.getHistory("useCard", function(evt) {
        var name = evt.card.name;
        var type = get.type(name);
        if (type != "basic" && type != "trick") {
          return;
        }
        if (name == "sha") {
          var nature = evt.card.nature;
          switch (nature) {
            case "fire":
              name = "huosha";
              break;
            case "thunder":
              name = "leisha";
              break;
            case "kami":
              name = "kamisha";
              break;
            case "ice":
              name = "icesha";
              break;
          }
        }
        list.add(type + "\u5495\u5495" + name);
      });
      event.set("nsweiyuan_list", list);
    },
    filter(event, player) {
      return player.countCards("h") > 0 && event.nsweiyuan_list && event.nsweiyuan_list.length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u56F4\u63F4", [
          event.nsweiyuan_list.map(function(i) {
            return i.split("\u5495");
          }),
          "vcard"
        ]);
      },
      filter(button, player) {
        return lib.filter.cardEnabled(
          {
            name: button.link[2],
            nature: button.link[3]
          },
          player
        );
      },
      check(button) {
        return _status.event.player.getUseValue(
          {
            name: button.link[2],
            nature: button.link[3]
          },
          false
        );
      },
      backup(links, player) {
        return {
          popname: true,
          position: "h",
          filterCard: true,
          ai1(card) {
            return 7 - get.value(card);
          },
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          onuse(links2, player2) {
            player2.removeSkill("nsweiyuan_use");
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A" + get.translation(links[0][3] || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: {
      order: 1,
      result: {
        player: 1
      }
    }
  },
  nsjuxian: {
    trigger: { player: "damageBegin2" },
    filter(event, player) {
      return !player.hasSkill("nsjuxian2");
    },
    check(event, player) {
      if (player.countCards("h") + 2 >= player.maxHp) {
        return !event.source || !event.source.countCards("he") || get.attitude(player, event.source) > 0;
      }
      return true;
    },
    async content(event, trigger, player) {
      player.addSkill("nsjuxian2");
      await player.draw(2);
      const target = trigger.source;
      if (player.countCards("h") >= player.maxHp && target && target.countCards("he")) {
        player.line(target, "green");
        await target.chooseToDiscard("he", true);
      }
    }
  },
  nsjuxian2: {
    trigger: { player: "phaseDrawBefore" },
    forced: true,
    charlotte: true,
    sourceSkill: "nsjuxian",
    async content(event, trigger, player) {
      player.removeSkill("nsjuxian2");
      trigger.cancel();
      game.log(player, "\u8DF3\u8FC7\u4E86", "#y\u6478\u724C\u9636\u6BB5");
    }
  },
  nsdiewu: {
    trigger: {
      player: ["damageEnd", "gainAfter"],
      global: "loseAsyncAfter"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      if (event.name != "damage") {
        return event.getg(player).length > 1;
      }
      return true;
    },
    async content(event, trigger, player) {
      player.addMark("nsdiewu", 1);
    },
    intro: {
      content: "mark"
    },
    group: ["nsdiewu_sha", "nsdiewu_shan", "nsdiewu_draw"],
    subSkill: {
      sha: {
        enable: "chooseToUse",
        viewAs: { name: "sha", isCard: true },
        prompt: "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011",
        viewAsFilter(player) {
          return player.countMark("nsdiewu") > 0;
        },
        filterCard: () => false,
        selectCard: -1,
        onuse(links, player) {
          player.removeMark("nsdiewu", 1);
        },
        ai: {
          order() {
            var player = _status.event.player;
            if (!player.storage.nspojian && player.countMark("nsdiewu") <= player.hp) {
              return 0;
            }
            return get.order({ name: "sha" }) + 0.1;
          }
        }
      },
      shan: {
        enable: "chooseToUse",
        viewAs: { name: "shan", isCard: true },
        viewAsFilter(player) {
          return player.countMark("nsdiewu") > 0 && !player.storage.nspojian;
        },
        filterCard: () => false,
        selectCard: -1,
        onuse(links, player) {
          player.removeMark("nsdiewu", 1);
        },
        ai: {
          order() {
            var player = _status.event.player;
            if (player.hp > 1 && player.countMark("nsdiewu") <= player.hp) {
              return 0;
            }
            return get.order({ name: "shan" }) - 0.2;
          }
        }
      },
      draw: {
        trigger: { source: "damageEnd" },
        forced: true,
        popup: false,
        filter(event, player) {
          var evt = event.getParent();
          return evt && evt.type == "card" && evt.skill == "nsdiewu_sha";
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        if (tag == "respondShan" && player.storage.nspojian) {
          return false;
        }
        return player.countMark("nsdiewu") > 0;
      }
    }
  },
  nslingying: {
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + 1;
        }
      },
      targetInRange(card) {
        if (card.name == "sha") {
          return true;
        }
      }
    }
  },
  nspojian: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "fire",
    filter(event, player) {
      return player.countMark("nsdiewu") >= player.hp;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.nspojian = true;
      player.loseMaxHp();
      player.draw(2);
      player.addSkill("nsliegong");
    },
    derivation: "nsliegong",
    ai: {
      combo: "nsdiewu"
    }
  },
  nsliegong: {
    inherit: "xinliegong"
  },
  nsguolie: {
    trigger: { player: "phaseDrawBefore" },
    check(event, player) {
      var h1 = player.getUseValue({ name: "sha" }, false);
      var h2 = player.getUseValue({ name: "guohe" });
      return player.countCards("h", function(card) {
        if (get.color(card) == "red") {
          return h1 > 0;
        }
        return h2 > 0;
      }) > 2;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.addTempSkill("nsguolie2");
    }
  },
  nsguolie2: {
    mod: {
      cardname(card, player) {
        var color = get.color(card, player);
        if (color == "red") {
          return "sha";
        }
        if (color == "black") {
          return "guohe";
        }
      },
      cardnature() {
        return false;
      },
      cardUsable() {
        return Infinity;
      },
      targetInRange() {
        return true;
      }
    },
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    sourceSkill: "nsguolie",
    filter(event, player) {
      var cards2 = [];
      game.getGlobalHistory("cardMove", function(evt) {
        if (evt.player == player) {
          return;
        }
        for (var i of evt.cards) {
          if (get.position(i, true) == "d") {
            cards2.push(i);
          }
        }
      });
      return cards2.length > 0;
    },
    async content(event, trigger, player) {
      const cards2 = [];
      game.getGlobalHistory("cardMove", function(evt) {
        if (evt.player == player) {
          return;
        }
        if (evt.name == "cardsDiscard" && evt.parent.name == "orderingDiscard") {
          return;
        }
        for (var i of evt.cards) {
          if (get.position(i, true) == "d") {
            cards2.push(i);
          }
        }
      });
      await player.gain(cards2, "gain2");
    }
  },
  nslongyue: {
    init: () => {
      game.addGlobalSkill("nslongyue_ai");
    },
    onremove: () => {
      if (!game.hasPlayer((i) => i.hasSkill("nslongyue", null, null, false), true)) {
        game.removeGlobalSkill("nslongyue_ai");
      }
    },
    trigger: { global: "useCard" },
    filter(event, player) {
      return get.type(event.card, "trick") == "trick" && event.player.getHistory("useCard").indexOf(event) == 0;
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      await trigger.player.draw();
    },
    ai: {
      expose: 0.2
    }
  },
  nslongyue_ai: {
    mod: {
      aiOrder(player, card, num) {
        if (!player.getHistory("useCard").length && get.type(card) == "trick" && game.hasPlayer(function(current) {
          return current.hasSkill("nslongyue") && get.attitude(player, current) >= 0;
        })) {
          return num + 6;
        }
      }
    },
    trigger: { player: "dieAfter" },
    filter: () => {
      return !game.hasPlayer((i) => i.hasSkill("nslongyue", null, null, false), true);
    },
    silent: true,
    forceDie: true,
    content: () => {
      game.removeGlobalSkill("nslongyue_ai");
    }
  },
  nszhenyin: {
    trigger: { global: "judge" },
    usable: 1,
    filter(event, player) {
      var _a;
      return ((_a = _status.currentPhase) == null ? void 0 : _a.countCards("hs")) > 0;
    },
    logTarget() {
      return _status.currentPhase;
    },
    check(event, player) {
      var target = _status.currentPhase;
      var judge = event.judge(event.player.judging[0]);
      var max = 0;
      var hs = target.getCards("h", function(card) {
        var mod2 = game.checkMod(card, target, "unchanged", "cardEnabled2", target);
        if (mod2 != "unchanged") {
          return mod2;
        }
        var mod = game.checkMod(card, target, "unchanged", "cardRespondable", target);
        if (mod != "unchanged") {
          return mod;
        }
        return true;
      });
      for (var i of hs) {
        var num = event.judge(i) - judge;
        if (num > max) {
          max = num;
        }
      }
      var att = get.attitude(player, target);
      if (att > 0) {
        return max > 0;
      }
      if (att < 0) {
        return max <= 0;
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a;
      const target = _status.currentPhase;
      if (target == null ? void 0 : target.hasCard((card) => {
        const player2 = _status.currentPhase;
        const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
        if (mod2 != "unchanged") {
          return mod2;
        }
        const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
        if (mod != "unchanged") {
          return mod;
        }
        return true;
      }, "hs")) {
        const result2 = await target.chooseCard(`${target == trigger.player ? "\u4F60" : get.translation(trigger.player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C\u8BF7\u6253\u51FA\u4E00\u5F20\u624B\u724C\u8FDB\u884C\u6539\u5224`, "hs", (card) => {
          const player2 = get.player();
          const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
          if (mod2 != "unchanged") {
            return mod2;
          }
          const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
          if (mod != "unchanged") {
            return mod;
          }
          return true;
        }).set("ai", (card) => {
          const trigger2 = get.event().getTrigger();
          const { player: player2, judging } = get.event();
          const result3 = trigger2.judge(card) - trigger2.judge(judging);
          const attitude = get.attitude(player2, trigger2.player);
          if (attitude == 0 || result3 == 0) {
            return 0;
          }
          if (attitude > 0) {
            return result3 / Math.max(0.1, get.value(card));
          } else {
            return -result3 / Math.max(0.1, get.value(card));
          }
        }).set("judging", trigger.player.judging[0]).forResult();
        if ((_a = result2 == null ? void 0 : result2.cards) == null ? void 0 : _a.length) {
          const next = target.respond(result2.cards, event.name, "highlight", "noOrdering").set("nopopup", true);
          await next;
          const { cards: cards2 } = next;
          if (cards2 == null ? void 0 : cards2.length) {
            if (trigger.player.judging[0].clone) {
              trigger.player.judging[0].clone.classList.remove("thrownhighlight");
              game.broadcast(function(card) {
                if (card.clone) {
                  card.clone.classList.remove("thrownhighlight");
                }
              }, trigger.player.judging[0]);
              game.addVideo("deletenode", player, get.cardsInfo([trigger.player.judging[0].clone]));
            }
            await game.cardsDiscard(trigger.player.judging[0]);
            trigger.player.judging[0] = cards2[0];
            trigger.orderingCards.addArray(cards2);
            game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards2);
            await game.delay(2);
          }
        }
      }
    },
    ai: {
      rejudge: true,
      tag: { rejudge: 1 }
    }
  },
  nsxianhai: {
    trigger: { global: "damageSource" },
    filter(event, player) {
      return event.source && event.source != player && event.source.isIn() && event.source == _status.currentPhase && (event.source.getStat("damage") || 0) > (player.getLastStat("damage") || 0) && !player.hasSkill("nsxianhai_round");
    },
    check(event, player) {
      return player.maxHp > 1 && get.attitude(player, event.source) < -4;
    },
    logTarget: "source",
    async content(event, trigger, player) {
      let result2;
      player.addTempSkill("nsxianhai_round", "roundStart");
      await player.loseMaxHp();
      const slotSet = /* @__PURE__ */ new Set();
      for (const slot of [1, 2, 3, 4, 5]) {
        if (trigger.source.hasEnabledSlot(slot)) {
          slotSet.add(slot === 3 || slot === 4 ? "equip3_4" : `equip${slot}`);
        }
      }
      const list = Array.from(slotSet);
      if (list.length) {
        result2 = await player.chooseControl(list).set("prompt", "\u9009\u62E9\u5E9F\u9664" + get.translation(trigger.source) + "\u7684\u4E00\u79CD\u88C5\u5907\u680F").set("ai", () => {
          const target = _status.event.getTrigger().source;
          if (list.includes("equip6") && target.getEquip("equip3") && target.getEquip("equip4")) {
            return "equip6";
          }
          if (list.includes("equip2") && target.getEquip(2) && get.value(target.getEquip(2), target) > 0) {
            return "equip2";
          }
          if (list.includes("equip5") && target.getEquip(5) && get.value(target.getEquip(5), target) > 0) {
            return "equip5";
          }
          return 0;
        }).forResult();
        if (result2.control !== "equip3_4") {
          trigger.source.disableEquip(result2.control);
        } else {
          trigger.source.disableEquip(3, 4);
        }
      }
      if (player.awakenedSkills.includes("nsxingchu")) {
        const next = game.createEvent("nsxianhai_clear");
        event.next.remove(next);
        event.getParent("phase").after.push(next);
        next.player = player;
        next.setContent(function() {
          player.restoreSkill("nsxingchu");
        });
      }
      if (trigger.source) {
        const hs = trigger.source.getCards("h", "shan");
        if (hs.length) {
          await trigger.source.discard(hs);
        }
      }
    }
  },
  nsxianhai_round: { charlotte: true },
  nsxingchu: {
    trigger: { global: "die" },
    forceDie: true,
    filter(event, player) {
      return player == event.player || player == event.source;
    },
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    direct: true,
    async content(event, trigger, player) {
      const result2 = await player.chooseTarget(get.prompt2("nsxingchu")).set("ai", function(target) {
        return get.attitude(_status.event.player, target);
      }).set("forceDie", true).forResult();
      if (result2.bool) {
        const target = result2.targets[0];
        player.logSkill("nsxingchu", target);
        player.awakenSkill(event.name);
        const he = trigger.player.getCards("he");
        if (he.length) {
          await target.gain(he, trigger.player, "giveAuto", "bySelf");
        }
        await target.gainMaxHp();
      }
    }
  },
  nsshengyan: {
    trigger: { player: "judgeEnd" },
    forced: true,
    filter(event, player) {
      const { currentPhase } = _status;
      return (currentPhase == null ? void 0 : currentPhase.isIn()) && !player.getStorage("nsshengyan_record").includes(event.result.suit);
    },
    logTarget: () => _status.currentPhase,
    async content(event, trigger, player) {
      const record = event.name + "_record";
      player.addTempSkill(record);
      player.markAuto(record, [trigger.result.suit]);
      player.storage[record].sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
      player.addTip(record, get.translation(record) + player.getStorage(record).reduce((str, suit) => str + get.translation(suit), ""));
      const { currentPhase } = _status;
      if (!currentPhase.isIn()) {
        return;
      }
      currentPhase.addTempSkill(event.name + "_effect");
      currentPhase.addMark(event.name + "_effect", 2, false);
    },
    subSkill: {
      record: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        intro: { content: "\u672C\u56DE\u5408\u5DF2\u5224\u5B9A\u82B1\u8272\uFF1A$" }
      },
      effect: {
        charlotte: true,
        onremove: true,
        markimage: "image/card/handcard.png",
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("nsshengyan_effect");
          }
        },
        marktext: "\u7B75"
      }
    }
  },
  nsdaizhan: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return ["lebu", "bingliang"].some((name) => player.hasCard((card) => player.canAddJudge({ name, cards: [card] }) && (_status.connectMode || get.type2(card) != "trick"), "he"));
    },
    async cost(event, trigger, player) {
      const list = ["lebu", "bingliang"].filter((name) => player.hasCard((card) => player.canAddJudge({ name, cards: [card] }) && get.type2(card) != "trick", "he"));
      const result2 = await player.chooseButton([get.prompt2(event.skill), [list.map((name) => [get.type(name), "", name]), "vcard"]]).set("ai", (button) => {
        const player2 = get.player();
        if (button.link[2] == "lebu") {
          return 0;
        }
        const delta = player2.getHandcardLimit() + player2.countCards("j") * 2 + 2 - player2.hp;
        if (delta >= 2) {
          return 1 + Math.random();
        }
        if (delta >= 0 && !player2.countCards("h", (card) => player2.hasValueTarget(card))) {
          return Math.random();
        }
        return 0;
      }).forResult();
      event.result = {
        bool: result2 == null ? void 0 : result2.bool,
        cost_data: result2 == null ? void 0 : result2.links,
        skill_popup: false
      };
    },
    async content(event, trigger, player) {
      const { cost_data: links } = event;
      const card = { name: links[0][2] };
      game.broadcastAll((card2) => {
        lib.skill.nsdaizhan_backup.viewAs = card2;
      }, card);
      const next = player.chooseToUse();
      next.set("openskilldialog", "\u6020\u6218\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u975E\u9526\u56CA\u724C\u5F53\u505A" + get.translation(card) + "\u5BF9\u81EA\u5DF1\u4F7F\u7528\uFF1F");
      next.set("norestore", true);
      next.set("addCount", false);
      next.set("_backupevent", "nsdaizhan_backup");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup("nsdaizhan_backup");
      await next;
    },
    subSkill: {
      backup: {
        filterCard(card, player) {
          return get.itemtype(card) == "card" && get.type2(card) != "trick" && player.canAddJudge({
            name: lib.skill.nsdaizhan_backup.viewAs.name,
            cards: [card]
          });
        },
        filterTarget(card, player, target) {
          return player == target;
        },
        selectTarget: -1,
        check(card) {
          return 8 - get.value(card);
        },
        position: "he",
        async precontent(event, trigger, player) {
          player.addTempSkill("nsdaizhan_effect");
        },
        ai: { result: { target: 1 } }
      },
      effect: {
        charlotte: true,
        trigger: { player: "phaseEnd" },
        forced: true,
        popup: false,
        filter(event, player) {
          return player.countCards("h") < player.getHandcardLimit();
        },
        async content(event, trigger, player) {
          await player.drawTo(player.getHandcardLimit());
        },
        ai: { nowuxie_judge: true }
      }
    }
  },
  nsjiquan: {
    trigger: {
      global: ["damageEnd", "damageSource"]
    },
    direct: true,
    filter(event, player, name) {
      var target = name == "damageSource" ? event.source : event.player;
      return target && target != player && get.distance(player, target) <= 1 && target.countCards("hej") > 0;
    },
    locked(skill, player) {
      return player && player.storage.nsfuwei;
    },
    async content(event, trigger, player) {
      let result2;
      const target = event.triggername == "damageSource" ? trigger.source : trigger.player;
      event.target = target;
      result2 = await player.choosePlayerCard(target, "hej", player.storage.nsfuwei ? true : 1).set("ai", (button) => {
        const val = get.buttonValue(button);
        if (get.attitude(_status.event.player, get.owner(button.link)) > 0) {
          return -val;
        }
        return val;
      }).forResult();
      if (!result2.bool) {
        return;
      }
      player.logSkill("nsjiquan", target);
      const next = player.addToExpansion(result2.cards, target, "give");
      next.gaintag.add("nsjiquan_mark");
      await next;
      await game.delayx();
    },
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + player.getExpansions("nsjiquan_mark").length;
        }
      }
    }
  },
  nsjiquan_mark: {
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    marktext: "\u5A01"
  },
  nsfuwei: {
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.getExpansions("nsjiquan_mark").length > 4;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addSkill("nsdiemou");
      player.addSkill("nszhihuang");
      player.gainMaxHp(2);
    },
    derivation: ["nsdiemou", "nszhihuang"],
    ai: { combo: "nsjiquan" }
  },
  nsdiemou: {
    trigger: { player: "phaseUseBegin" },
    forced: true,
    filter(event, player) {
      return player.getExpansions("nsjiquan_mark").length > game.players.length;
    },
    async content(event, trigger, player) {
      const cards2 = player.getExpansions("nsjiquan_mark");
      player.draw(cards2.length);
      player.loseMaxHp();
      player.loseToDiscardpile(cards2);
      if (cards2.length > 4) {
        player.turnOver();
      }
    },
    ai: {
      combo: "nsjiquan"
    }
  },
  nszhihuang: {
    available(mode) {
      return mode == "identity" || mode == "versus" && (_status.mode == "four" || _status.mode == "guandu") || mode == "guozhan";
    },
    group: "nszhihuang_damage",
    trigger: { global: "useCard" },
    usable: 1,
    filter(event, player) {
      return event.player == get.zhu(player) && player.getExpansions("nsjiquan_mark").length > 0 && event.cards && event.cards.filterInD().length > 0;
    },
    prompt2(event) {
      return "\u79FB\u53BB\u4E00\u5F20\u201C\u5A01\u201D\u5E76\u83B7\u5F97" + get.translation(event.cards.filterInD());
    },
    check(event, player) {
      if (["equip", "delay"].includes(get.type(event.card))) {
        return get.attitude(player, event.player) < 0;
      }
      return get.value(event.cards.filterInD()) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      let result2;
      const cards2 = player.getExpansions("nsjiquan_mark");
      if (cards2.length === 1) {
        result2 = {
          bool: true,
          links: cards2.slice(0)
        };
      } else {
        result2 = await player.chooseButton({
          createDialog: ["\u9009\u62E9\u79FB\u53BB\u4E00\u5F20\u201C\u5A01\u201D", cards2],
          forced: true
        }).forResult();
      }
      if (!result2.bool || !((_a = result2.links) == null ? void 0 : _a.length)) {
        return;
      }
      await player.loseToDiscardpile({
        cards: result2.links
      });
      await player.gain({
        cards: trigger.cards.filterInD(),
        animate: "gain2",
        log: true
      });
    },
    ai: {
      combo: "nsjiquan"
    }
  },
  nszhihuang_damage: {
    trigger: { source: "damageBegin1" },
    forced: true,
    sourceSkill: "nszhihuang",
    filter(event, player) {
      var zhu = get.zhu(player);
      return zhu && player.countCards("h") > zhu.countCards("h") && event.getParent().type == "card";
    },
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  //OL神张角
  junksijun: {
    audio: "sijun",
    inherit: "sijun",
    check(event, player) {
      return ui.cardPile.childNodes.length;
    },
    async content(event, trigger, player) {
      player.removeMark("yizhao", player.countMark("yizhao"));
      const pile = Array.from(ui.cardPile.childNodes);
      if (pile.length) {
        const max = Math.pow(2, Math.min(100, pile.length));
        let bool = false, index, cards2 = [];
        for (let i = 0; i < max; i++) {
          let num = 0;
          index = i.toString(2);
          while (index.length < pile.length) {
            index = "0" + index;
          }
          for (var k = 0; k < index.length; k++) {
            if (index[k] == "1") {
              num += get.number(pile[k]);
            }
            if (num > 36) {
              break;
            }
          }
          if (num == 36) {
            bool = true;
            break;
          }
        }
        if (bool) {
          for (let k2 = 0; k2 < index.length; k2++) {
            if (index[k2] == "1") {
              cards2.push(pile[k2]);
            }
          }
          await player.gain(cards2, "gain2");
        } else {
          let total = 0;
          for (const card of pile) {
            total += get.number(card);
            cards2.push(card);
            if (total >= 36) {
              break;
            }
          }
        }
        if (cards2.length) {
          await player.gain(cards2, "gain2");
        }
      }
    }
  },
  //手杀削弱版许攸
  junkshicai: {
    audio: "nzry_shicai_2",
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      if (!event.cards.filterInD("oe").length) {
        return false;
      }
      return player.getHistory("useCard", (evt) => get.type2(evt.card) == get.type2(event.card)).indexOf(event) == 0;
    },
    prompt2(event, player) {
      const cards2 = event.cards.filterInD("oe");
      return "\u4F60\u53EF\u4EE5\u5C06" + get.translation(cards2) + (cards2.length > 1 ? "\u4EE5\u4EFB\u610F\u987A\u5E8F" : "") + "\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C";
    },
    async content(event, trigger, player) {
      var _a;
      let result2;
      let cards2 = trigger.cards.filterInD("oe");
      const loseList = [];
      for (const card of cards2) {
        const owner = get.owner(card);
        if (!owner) {
          continue;
        }
        const existed = loseList.find((item) => item[0] == owner);
        if (existed) {
          existed[1].push(card);
        } else {
          loseList.push([owner, [card]]);
        }
      }
      if (loseList.length) {
        await game.loseAsync({
          lose_list: loseList
        }).setContent("chooseToCompareLose");
      }
      if (cards2.length > 1) {
        result2 = await player.chooseToMove({ prompt: "\u6043\u624D\uFF1A\u5C06\u724C\u6309\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876" }).set("list", [["\u724C\u5806\u9876", cards2]]).set("reverse", ((_a = _status.currentPhase) == null ? void 0 : _a.next) ? get.attitude(player, _status.currentPhase.next) > 0 : false).set("processAI", (list) => {
          const sorted = list[0][1].slice(0);
          sorted.sort((a, b) => {
            return (_status.event.reverse ? 1 : -1) * (get.value(b) - get.value(a));
          });
          return [sorted];
        }).forResult();
        if (result2.bool && result2.moved && result2.moved[0].length) {
          cards2 = result2.moved[0].slice(0);
        }
      }
      cards2.reverse();
      await game.cardsGotoPile(cards2, "insert");
      game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
      await player.draw();
    },
    ai: {
      reverseOrder: true,
      skillTagFilter(player) {
        if (player.getHistory("useCard", function(evt) {
          return get.type(evt.card) == "equip";
        }).length > 0) {
          return false;
        }
      }
    }
  },
  //削弱版段煨
  junklangmie: {
    audio: "langmie",
    trigger: { global: "phaseJieshuBegin" },
    direct: true,
    filter(event, player) {
      if (player == event.player || player.countCards("he") == 0) {
        return false;
      }
      var num = 0;
      if (event.player.hasHistory("sourceDamage", function(evt) {
        num += evt.num;
        return num >= 2;
      })) {
        return true;
      }
      var map = {};
      return event.player.hasHistory("useCard", function(i) {
        var name = get.type2(i.card, false);
        if (!map[name]) {
          map[name] = true;
          return false;
        }
        return true;
      });
    },
    async content(event, trigger, player) {
      let result2;
      const list = [];
      let num = 0;
      const target = trigger.player;
      event.target = target;
      event.choices = [];
      const map = {};
      if (target.hasHistory("useCard", (i) => {
        const name = get.type2(i.card, false);
        if (!map[name]) {
          map[name] = true;
          return false;
        }
        return true;
      })) {
        list.push("\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C");
        event.choices.push("draw");
      }
      if (target.hasHistory("sourceDamage", (evt) => {
        num += evt.num;
        return num >= 2;
      })) {
        list.push("\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5BF9" + get.translation(target) + "\u9020\u62101\u70B9\u4F24\u5BB3");
        event.choices.push("damage");
      }
      result2 = await player.chooseControl("cancel2").set("choiceList", list).set("ai", function() {
        const player2 = _status.event.player;
        const choices = _status.event.getParent().choices.slice(0);
        choices.push("cancel");
        const choicex = choices.slice(0);
        const getx = function(a) {
          switch (a) {
            case "draw":
              return 2 * get.effect(player2, { name: "draw" }, player2, player2);
            case "damage":
              return get.damageEffect(_status.event.getParent().target, player2, player2);
            default:
              return 0;
          }
        };
        choices.sort(function(a, b) {
          return getx(b) - getx(a);
        });
        return choicex.indexOf(choices[0]);
      }).set("prompt", get.prompt("junklangmie", target)).forResult();
      if (result2.control == "cancel2") {
        return;
      }
      event.choice = event.choices[result2.index];
      result2 = await player.chooseToDiscard("he").set("ai", (card) => 7 - get.value(card)).set("logSkill", event.choice == "draw" ? "junklangmie" : ["junklangmie", target]).forResult();
      if (result2.bool) {
        if (event.choice == "draw") {
          await player.draw(2);
        } else {
          await target.damage();
        }
      }
    }
  },
  //李典光速通渠传说
  junkwangxi: {
    audio: "wangxi",
    inherit: "wangxi",
    async content(event, trigger, player) {
      const target = get.info(event.name).logTarget(trigger, player);
      const result2 = await player.draw(2).forResult();
      if (get.itemtype(result2.cards) == "cards" && target.isIn() && player.hasCard((card) => result2.cards.includes(card), "he")) {
        await player.chooseToGive(target, "he", true, (card) => {
          var _a;
          return (_a = get.event().cards) == null ? void 0 : _a.includes(card);
        }).set("cards", result2.cards);
      }
    }
  },
  //2013标准包双蜀黑
  junkjizhi: {
    audio: "jizhi",
    trigger: { player: "useCard" },
    frequent: true,
    filter(event, player) {
      return get.type(event.card) == "trick" && event.card.isCard;
    },
    async content(event, trigger, player) {
      var _a;
      let result2;
      const card = get.cards()[0];
      await game.cardsGotoOrdering(card);
      await player.showCards(card, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u96C6\u667A\u3011");
      if (get.type(card) !== "basic") {
        await player.gain(card, "gain2");
        return;
      }
      if (!player.countCards("h")) {
        return;
      }
      result2 = await player.chooseCard("h", "\u662F\u5426\u7528\u4E00\u5F20\u624B\u724C\u4EA4\u6362" + get.translation(card) + "\uFF1F", "\u82E5\u9009\u62E9\u300C\u53D6\u6D88\u300D\uFF0C\u5219" + get.translation(card) + "\u5C06\u88AB\u7F6E\u5165\u5F03\u724C\u5806\u3002").forResult();
      if (result2.bool && ((_a = result2.cards) == null ? void 0 : _a.length)) {
        const handcard = result2.cards[0];
        player.$throw(handcard, 1e3);
        game.log(player, "\u5C06", handcard, "\u7F6E\u4E8E\u724C\u5806\u9876");
        await player.lose(handcard, ui.cardPile, "visible", "insert");
        await player.gain(card, "gain2");
      }
    }
  },
  junkqicai: {
    mod: {
      targetInRange(card, player, target, now) {
        var type = get.type(card);
        if (type == "trick" || type == "delay") {
          return true;
        }
      },
      canBeDiscarded(card, player, target) {
        if (get.position(card) == "e" && !get.subtypes(card).some((subtype) => ["equip3", "equip4", "equip6"].includes(subtype)) && player != target) {
          return false;
        }
      }
    }
  },
  junkrende: {
    audio: "rende",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterTarget: lib.filter.notMe,
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards: cards2, target, targets } = event;
      const assignedTargets = targets.slice(0);
      let result2;
      event.num = cards2.length;
      event.targets = assignedTargets;
      await player.give(cards2, target);
      if (event.num > 1) {
        await player.recover();
      }
      while (player.countCards("h") > 0 && game.hasPlayer((current) => current != player && !assignedTargets.includes(current))) {
        result2 = await player.chooseCardTarget({
          prompt: "\u662F\u5426\u7EE7\u7EED\u5206\u914D\u5269\u4F59\u7684\u624B\u724C",
          prompt2: "\u64CD\u4F5C\u63D0\u793A\uFF1A\u8BF7\u5148\u9009\u62E9\u8981\u5206\u914D\u7684\u624B\u724C\uFF0C\u7136\u540E\u518D\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u8BE5\u89D2\u8272\u5C06\u83B7\u5F97\u4F60\u9009\u62E9\u7684\u6240\u6709\u624B\u724C\u3002",
          filterCard: true,
          selectCard: [1, Infinity],
          filterTarget(card, player2, target2) {
            return target2 != player2 && !assignedTargets.includes(target2);
          }
        }).forResult();
        if (!result2.bool) {
          break;
        }
        const currentTarget = result2.targets[0];
        const selectedCards = result2.cards;
        player.line(currentTarget, "green");
        await player.give(selectedCards, currentTarget);
        assignedTargets.push(currentTarget);
        const prevNum = event.num;
        event.num += selectedCards.length;
        if (prevNum < 2 && event.num > 1) {
          await player.recover();
        }
      }
    }
  },
  //十周年削弱版张让
  junktaoluan: {
    hiddenCard(player, name) {
      return !player.getStorage("junktaoluan").includes(name) && player.countCards("hes", (card) => !player.getStorage("junktaoluan2").includes(get.suit(card))) > 0 && !player.hasSkill("junktaoluan3") && lib.inpile.includes(name);
    },
    audio: "taoluan",
    enable: "chooseToUse",
    filter(event, player) {
      return !player.hasSkill("junktaoluan3") && player.countCards("hes", (card) => {
        return lib.inpile.some((name) => {
          if (player.getStorage("junktaoluan2").includes(get.suit(card))) {
            return false;
          }
          if (player.getStorage("junktaoluan").includes(name)) {
            return false;
          }
          if (get.type(name) != "basic" && get.type(name) != "trick") {
            return false;
          }
          if (event.filterCard(
            {
              name,
              isCard: true,
              cards: [card]
            },
            player,
            event
          )) {
            return true;
          }
          if (name == "sha") {
            for (var nature of lib.inpile_nature) {
              if (event.filterCard(
                {
                  name,
                  nature,
                  isCard: true,
                  cards: [card]
                },
                player,
                event
              )) {
                return true;
              }
            }
          }
          return false;
        });
      }) > 0;
    },
    chooseButton: {
      dialog(event, player) {
        var list = [];
        for (var name of lib.inpile) {
          if (get.type(name) == "basic" || get.type(name) == "trick") {
            if (player.getStorage("junktaoluan").includes(name)) {
              continue;
            }
            list.push([get.translation(get.type(name)), "", name]);
            if (name == "sha") {
              for (var j of lib.inpile_nature) {
                list.push(["\u57FA\u672C", "", "sha", j]);
              }
            }
          }
        }
        return ui.create.dialog("\u6ED4\u4E71", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard({ name: button.link[2] }, player, _status.event.getParent());
      },
      check(button) {
        var player = _status.event.player;
        var card = {
          name: button.link[2],
          nature: button.link[3]
        };
        if (player.countCards("hes", (cardx) => cardx.name == card.name)) {
          return 0;
        }
        return _status.event.getParent().type == "phase" ? player.getUseValue(card) : 1;
      },
      backup(links, player) {
        return {
          filterCard(card, player2) {
            return !player2.getStorage("junktaoluan2").includes(get.suit(card));
          },
          audio: "taoluan",
          popname: true,
          check(card) {
            return 7 - get.value(card);
          },
          position: "hse",
          viewAs: { name: links[0][2], nature: links[0][3] },
          onuse(result2, player2) {
            player2.markAuto("junktaoluan2", [get.suit(result2.cards[0], player2)]);
            var evt = _status.event.getParent("phase");
            if (evt && evt.name == "phase" && !evt.junktaoluan) {
              evt.junktaoluan = true;
              var next = game.createEvent("taoluan_clear");
              _status.event.next.remove(next);
              evt.after.push(next);
              next.player = player2;
              next.setContent(async (event, trigger, player3) => {
                delete player3.storage.junktaoluan2;
              });
            }
            player2.markAuto("junktaoluan", [result2.card.name]);
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: {
      order: 4,
      save: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (!player.countCards("hes", (card) => !player.getStorage("junktaoluan2").includes(get.suit(card))) || player.hasSkill("taoluan3")) {
          return false;
        }
        if (tag == "respondSha" || tag == "respondShan") {
          if (arg == "respond") {
            return false;
          }
          return !player.getStorage("taoluan").includes(tag == "respondSha" ? "sha" : "shan");
        }
        return !player.getStorage("taoluan").includes("tao") || !player.getStorage("taoluan").includes("jiu") && arg == player;
      },
      result: {
        player(player) {
          var players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i] != player && players[i].countCards("he") && get.attitude(player, players[i]) > 0) {
              return 1;
            }
          }
          return 0;
        }
      },
      threaten: 1.9
    },
    group: "junktaoluan2"
  },
  junktaoluan2: {
    trigger: { player: ["useCardAfter", "respondAfter"] },
    forced: true,
    popup: false,
    charlotte: true,
    sourceSkill: "junktaoluan",
    filter(event, player) {
      if (!game.hasPlayer((current) => current != player)) {
        return false;
      }
      return event.skill == "junktaoluan_backup";
    },
    async content(event, trigger, player) {
      var _a, _b;
      let result2;
      result2 = await player.chooseTarget(
        true,
        (card, player2, target) => {
          return target != player2;
        },
        "###\u6ED4\u4E71###\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u4E0E\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u7684\u724C\u7C7B\u522B\u4E0D\u540C\u7684\u724C\uFF1B2.\u4F60\u5931\u53BB1\u70B9\u4F53\u529B"
      ).set("ai", (target) => {
        const player2 = _status.event.player;
        if (get.attitude(player2, target) > 0) {
          if (get.attitude(target, player2) > 0) {
            return target.countCards("h");
          }
          return target.countCards("h") / 2;
        }
        return 0;
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.targets) == null ? void 0 : _a.length)) {
        const target = result2.targets[0];
        player.line(target, "green");
        const type = get.type(trigger.card, "trick");
        result2 = await target.chooseCard("###\u6ED4\u4E71###\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u4E0D\u4E3A" + get.translation(type) + "\u724C\u7684\u724C\uFF0C\u6216\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u4E14\u6ED4\u4E71\u65E0\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F", "he", (card, player2, target2) => {
          return get.type(card, "trick") != _status.event.cardType;
        }).set("cardType", type).set("ai", (card) => {
          if (_status.event.att) {
            return 11 - get.value(card);
          }
          return 0;
        }).set("att", get.attitude(target, player) > 0).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.cards) == null ? void 0 : _b.length)) {
          await target.give(result2.cards, player, "visible");
        } else {
          player.addTempSkill("junktaoluan3");
        }
      }
    }
  },
  junktaoluan3: {
    charlotte: true,
    trigger: { global: "phaseEnd" },
    forced: true,
    popup: false,
    sourceSkill: "junktaoluan",
    async content(event, trigger, player) {
      player.loseHp();
    }
  },
  junktaoluan_backup: { charlotte: true },
  nshuaishuang: {
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    async content(event, trigger, player) {
      const card = get.cardPile((card2) => card2.name == "tao");
      if (card) {
        await player.gain(card, "gain2");
      } else {
        return;
      }
      game.updateRoundNumber();
      await player.loseHp();
    }
  },
  nsfengli: {
    trigger: { player: "phaseEnd" },
    direct: true,
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer(function(current) {
        return current != player && !current.hasSkill("nsfengli_use");
      });
    },
    async content(event, trigger, player) {
      const result2 = await player.chooseTarget(get.prompt2("nsfengli"), function(card, player2, target) {
        return target != player2 && !target.hasSkill("nsfengli_use");
      }).set("ai", function(target) {
        return get.attitude(_status.event.player, target) / (5 + target.countCards("h"));
      }).forResult();
      if (result2.bool) {
        const target = result2.targets[0];
        player.logSkill("nsfengli", target);
        const cards2 = player.getCards("h");
        player.addShownCards(cards2, "visible_nsfengli");
        player.addSkill("nsfengli2");
        target.addSkill("nsfengli_use");
        target.storage.nsfengli_use = player;
      }
    },
    group: ["nsfengli_draw", "nsfengli_clear"],
    onremove(player) {
      player.removeSkill("nsfengli2");
    }
  },
  nsfengli_draw: {
    trigger: {
      player: ["loseAfter", "hideShownCardsAfter"],
      global: ["gainAfter", "equipAfter", "addJudgeAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    direct: true,
    charlotte: true,
    sourceSkill: "nsfengli",
    filter(event, player, name) {
      if (event.name == "hideShownCards") {
        const hs = player.countCards("h");
        return game.hasPlayer((current) => current.countCards("h") < hs);
      }
      var num = 0;
      var evt = event.getl(player);
      if (!evt || !evt.gaintag_map) {
        return false;
      }
      for (var i in evt.gaintag_map) {
        if (evt.gaintag_map[i].some((tag) => tag.indexOf("visible_") == 0)) {
          num++;
        }
      }
      if (event.getg) {
        if (event.name == "gain") {
          if (event.getlx === false && event.gaintag.some((tag) => tag.indexOf("visible_") == 0)) {
            num -= event.cards.length;
          }
        } else {
          player.checkHistory("gain", function(evt2) {
            if (evt2.parent == event && evt2.gaintag.some((tag) => tag.indexOf("visible_") == 0)) {
              num -= evt2.cards.length;
            }
          });
        }
      }
      if (num > 0) {
        const hs = player.countCards("h");
        return game.hasPlayer((current) => current.countCards("h") < hs);
      }
    },
    async content(event, trigger, player) {
      var _a;
      const result2 = await player.chooseTarget({
        prompt: "\u5949\u793C\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF1F",
        filterTarget(card, player2, target) {
          return target !== player2 && target.countCards("h") < player2.countCards("h");
        },
        ai(target) {
          const player2 = get.player();
          let att = get.attitude(player2, target) / Math.sqrt(1 + target.countCards("h"));
          if (target.hasSkillTag("nogain")) {
            att /= 10;
          }
          return att;
        }
      }).forResult();
      if (result2.bool && ((_a = result2.targets) == null ? void 0 : _a.length)) {
        const target = result2.targets[0];
        player.logSkill("nsfengli", target);
        await target.draw();
      }
    }
  },
  nsfengli_clear: {
    trigger: { player: "phaseBegin" },
    forced: true,
    sourceSkill: "nsfengli",
    filter(event, player) {
      return player.hasSkill("nsfengli2");
    },
    async content(event, trigger, player) {
      const cards2 = player.getShownCards();
      if (cards2.length > 0) {
        player.hideShownCards(cards2);
      }
      player.removeSkill("nsfengli2");
    }
  },
  nsfengli2: {
    onremove(player) {
      player.removeGaintag("nsfengli2");
      game.countPlayer(function(current) {
        if (current.storage.nsfengli_use == player) {
          current.removeSkill("nsfengli_use");
        }
      });
    }
  },
  nsfengli_use: {
    hiddenCard(player, name) {
      if (player == _status.currentPhase) {
        return false;
      }
      var target = player.storage.nsfengli_use;
      var cards2 = target.getShownCards();
      for (var i of cards2) {
        if (get.name(i, target) == name) {
          return true;
        }
      }
      return false;
    },
    enable: ["chooseToUse", "chooseToRespond"],
    charlotte: true,
    onremove: true,
    sourceSkill: "nsfengli",
    filter(event, player) {
      if (player == _status.currentPhase) {
        return false;
      }
      var target = player.storage.nsfengli_use;
      var cards2 = target.getShownCards();
      for (var i of cards2) {
        if (event.filterCard(
          {
            name: get.name(i, target),
            nature: get.nature(i, target),
            isCard: true
          },
          player,
          event
        )) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var target = player.storage.nsfengli_use;
        var cards2 = target.getShownCards();
        return ui.create.dialog("\u5949\u793C", cards2);
      },
      filter(button, player) {
        var evt = _status.event.getParent();
        var target = player.storage.nsfengli_use;
        return evt.filterCard(
          {
            name: get.name(button.link, target),
            nature: get.nature(button.link, target),
            isCard: true
          },
          player,
          evt
        );
      },
      check(button) {
        var player = _status.event.player;
        var evt = _status.event.getParent();
        if (evt.dying) {
          return get.attitude(player, evt.dying);
        }
        return 1;
      },
      backup(links, player) {
        var target = player.storage.nsfengli_use;
        return {
          viewAs: {
            name: get.name(links[0], target),
            nature: get.nature(links[0], target),
            isCard: true
          },
          card: links[0],
          filterCard: () => false,
          selectCard: -1,
          log: false,
          async precontent(event, trigger, player2) {
            const card = lib.skill.nsfengli_use_backup.card;
            const target2 = player2.storage.nsfengli_use;
            event.target = target2;
            player2.logSkill("nsfengli", target2);
            await player2.showCards(card, get.translation(player2) + "\u53D1\u52A8\u4E86\u3010\u5949\u793C\u3011");
            await target2.hideShownCards(card);
          }
        };
      },
      ai: {
        respondSha: true,
        respondhan: true,
        skillTagFilter(player, tag) {
          var name = "s" + tag.slice("respondS".length);
          return lib.skill.nsfengli_use.hiddenCard(player, name);
        }
      }
    },
    ai: {
      order: 8,
      result: { player: 1 }
    }
  },
  ns_xiandao: {
    audio: ["huashen", 2],
    forced: true,
    noRemove: true,
    trigger: {
      player: "damageBefore"
    },
    filter(event, player) {
      return event.nature != null;
    },
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      nofire: true,
      nothunder: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "natureDamage")) {
            return "zeroplayertarget";
          }
        }
      }
    },
    group: "ns_xiandao_add",
    subSkill: {
      add: {
        audio: ["huashen", 2],
        forced: true,
        priority: 10,
        trigger: {
          global: "gameStart",
          player: ["phaseEnd", "enterGame"]
        },
        async content(event, trigger, player) {
          const n = [1, 2].randomGet();
          if (n === 1) {
            player.addTempSkill("releiji", { player: "phaseUseBegin" });
            player.markSkill("releiji", { player: "phaseUseBegin" });
          } else {
            player.addTempSkill("guidao", { player: "phaseUseBegin" });
            player.markSkill("guidao", { player: "phaseUseBegin" });
          }
        }
      }
    }
  },
  ns_chuanshu: {
    audio: ["xingshuai", 2],
    trigger: { global: "dying" },
    limited: true,
    skillAnimation: true,
    animationColor: "water",
    filter(event, player) {
      return event.player.hp <= 0 && event.player != player;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const result2 = await trigger.player.chooseControl("releiji", "guidao").set("prompt", "" + get.translation(trigger.player) + "\u83B7\u5F97\u4E00\u9879\u6280\u80FD").forResult();
      trigger.player.addSkills(result2.control);
      await trigger.player.recover(1 - trigger.player.hp);
      await trigger.player.draw(2);
      trigger.player.storage.ns_chuanshu2 = player;
      trigger.player.addSkill("ns_chuanshu2");
      player.awakenSkill(event.name);
    }
  },
  ns_chuanshu2: {
    audio: ["songwei", 2],
    mark: "character",
    intro: {
      content: "\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4E00\u6B21\u4F24\u5BB3\u540E\uFF0C$\u6478\u4E00\u5F20\u724C"
    },
    nopop: true,
    trigger: {
      source: "damageEnd",
      player: "damageEnd"
    },
    forced: true,
    popup: false,
    sourceSkill: "ns_chuanshu",
    filter(event, player) {
      return player.storage.ns_chuanshu2 && player.storage.ns_chuanshu2.isIn() && event.num > 0;
    },
    async content(event, trigger, player) {
      await game.delayx();
      const target = player.storage.ns_chuanshu2;
      player.line(target, "green");
      await target.draw();
      await game.delay();
    },
    onremove: true,
    group: "ns_chuanshu3"
  },
  ns_chuanshu3: {
    audio: 1,
    trigger: {
      player: "dieBegin"
    },
    silent: true,
    onremove: true,
    sourceSkill: "ns_chuanshu",
    filter(event, player) {
      return player.storage.ns_chuanshu2 && player.storage.ns_chuanshu2.isIn();
    },
    async content(event, trigger, player) {
      await game.delayx();
      const target = player.storage.ns_chuanshu2;
      player.line(target, "green");
      target.restoreSkill("ns_chuanshu");
      target.update();
    },
    forced: true,
    popup: false
  },
  ns_xiuzheng: {
    audio: ["xinsheng", 2],
    enable: "phaseUse",
    usable: 1,
    priority: 10,
    filter(event, player) {
      return ui.cardPile.childElementCount + ui.discardPile.childElementCount >= 2;
    },
    filterTarget(card, player, target) {
      return player != target;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const cards2 = get.cards(2);
      await player.showCards(cards2);
      const color1 = get.color(cards2[0]);
      const color2 = get.color(cards2[1]);
      if (color1 == "red" && color2 == "red") {
        await target.damage({ nature: "fire" });
      }
      if (color1 != color2) {
        await player.discardPlayerCard({
          target,
          position: "he",
          forced: true
        });
      }
      if (color1 == "black" && color2 == "black") {
        await target.damage({ nature: "thunder" });
      }
      if (cards2.length) {
        await player.gain({
          cards: cards2,
          animate: "gain2"
        });
        await game.delay();
      }
      await player.chooseToDiscard({
        selectCard: 2,
        position: "he",
        prompt: "\u8BF7\u5F03\u7F6E\u4E24\u5F20\u724C",
        forced: true
      });
    },
    ai: {
      threaten: 0.5,
      order: 13,
      result: {
        target(player, target) {
          return get.damageEffect(target, player);
        }
      }
    }
  },
  nsanruo: {
    unique: true,
    locked: true,
    init(player) {
      if (!player.node.handcards1.cardMod) {
        player.node.handcards1.cardMod = {};
      }
      if (!player.node.handcards2.cardMod) {
        player.node.handcards2.cardMod = {};
      }
      var cardMod = function(card) {
        if (get.info(card).multitarget) {
          return;
        }
        if (card.name == "sha" || get.type(card) == "trick") {
          return ["\u6697\u5F31", "\u6740\u6216\u666E\u901A\u9526\u56CA\u724C\u5BF9\u4F60\u4E0D\u53EF\u89C1"];
        }
      };
      player.node.handcards1.cardMod.nsanruo = cardMod;
      player.node.handcards2.cardMod.nsanruo = cardMod;
      player.node.handcards1.classList.add("nsanruo");
      player.node.handcards2.classList.add("nsanruo");
      if (!ui.css.nsanruo) {
        ui.css.nsanruo = lib.init.sheet('.handcards.nsanruo>.card[data-card-type="trick"]:not(*[data-card-multitarget="1"])>*,.handcards.nsanruo>.card[data-card-name="sha"]>*{visibility:hidden !important}');
      }
    },
    onremove(player) {
      player.node.handcards1.classList.remove("nsanruo");
      player.node.handcards2.classList.remove("nsanruo");
      delete player.node.handcards1.cardMod.nsanruo;
      delete player.node.handcards2.cardMod.nsanruo;
    },
    ai: {
      neg: true
    }
  },
  nsxunshan: {
    mod: {
      selectTarget(card, player, range) {
        if (!player.hasSkill("nsanruo")) {
          return;
        }
        if (_status.auto) {
          return;
        }
        if (get.position(card) != "h" || get.owner(card) != player) {
          return;
        }
        if (get.info(card).multitarget) {
          return;
        }
        if (card.name == "sha" || get.type(card) == "trick") {
          range[1] = game.countPlayer();
        }
      }
    },
    ai: {
      combo: "nsanruo"
    }
  },
  nskaicheng: {
    enable: "phaseUse",
    usable: 1,
    zhuSkill: true,
    filter(event, player) {
      if (!player.hasZhuSkill("nskaicheng")) {
        return false;
      }
      if (!player.hasCard(function(card) {
        if (get.info(card).multitarget) {
          return false;
        }
        return card.name == "sha" || get.type(card) == "trick";
      })) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return current != player && current.group == "qun";
      });
    },
    filterCard(card) {
      if (get.info(card).multitarget) {
        return false;
      }
      return card.name == "sha" || get.type(card) == "trick";
    },
    filterTarget(card, player, target) {
      return player != target && target.group == "qun";
    },
    lose: false,
    async content(event, trigger, player) {
      const { target, cards: cards2 } = event;
      let result2;
      result2 = await target.chooseBool("\u662F\u5426\u5C06" + get.translation(cards2) + "\u544A\u77E5" + get.translation(player)).set("ai", () => get.attitude(target, player) > 0).forResult();
      if (!player.hasUseTarget(cards2[0])) {
        if (result2.bool) {
          result2 = await player.chooseControl("\u786E\u5B9A").set("prompt", "\u4F60\u5C55\u793A\u7684\u624B\u724C\u4E3A" + get.translation(cards2)).forResult();
        } else {
          event.hidden = true;
          result2 = await player.chooseControl("\u786E\u5B9A").set("prompt", get.translation(target) + "\u62D2\u7EDD\u544A\u77E5\u4F60\u5361\u724C\u4FE1\u606F").forResult();
        }
      } else {
        if (result2.bool) {
          result2 = await player.chooseBool("\u662F\u5426\u4F7F\u7528\u5C55\u793A\u7684\u724C\uFF1F", "\u4F60\u5C55\u793A\u7684\u624B\u724C\u4E3A" + get.translation(cards2) + "\u3002\u5982\u679C\u4F60\u4F7F\u7528\u6B64\u724C\uFF0C\u5219\u5728\u7ED3\u7B97\u540E\u6478\u4E00\u5F20\u724C\uFF1B\u5982\u679C\u4F60\u4E0D\u4F7F\u7528\u6B64\u724C\uFF0C\u5219\u7ED3\u675F\u51FA\u724C\u9636\u6BB5").forResult();
        } else {
          event.hidden = true;
          result2 = await player.chooseBool("\u662F\u5426\u4F7F\u7528\u5C55\u793A\u7684\u724C\uFF1F", get.translation(target) + "\u62D2\u7EDD\u544A\u77E5\u4F60\u5361\u724C\u4FE1\u606F\u3002\u5982\u679C\u4F60\u4F7F\u7528\u6B64\u724C\uFF0C\u5219\u5728\u7ED3\u7B97\u540E\u6478\u4E00\u5F20\u724C\uFF1B\u5982\u679C\u4F60\u4E0D\u4F7F\u7528\u6B64\u724C\uFF0C\u5219\u7ED3\u675F\u51FA\u724C\u9636\u6BB5").forResult();
        }
      }
      if (result2.bool) {
        await player.chooseUseTarget(true, cards2[0], event.hidden ? "\u9009\u62E9\u6B64\u724C\u7684\u76EE\u6807" : null);
      } else {
        const evt = _status.event.getParent("phaseUse");
        if (evt) {
          evt.skipped = true;
        }
        return;
      }
      await player.draw();
    },
    ai: {
      combo: "nsanruo"
    }
  },
  nsjuanli: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && target.countCards("h");
    },
    filter(event, player) {
      return player.countCards("h");
    },
    init(player) {
      player.storage.nsjuanli_win = [];
      player.storage.nsjuanli_lose = [];
    },
    intro: {
      content(storage, player) {
        var str = "";
        if (player.storage.nsjuanli_win.length) {
          str += get.translation(player.storage.nsjuanli_win) + "\u4E0E\u4F60\u8DDD\u79BB-1\u76F4\u5230\u4E0E\u4F60\u4E0B\u6B21\u8D4C\u724C";
        }
        if (player.storage.nsjuanli_lose.length) {
          if (str.length) {
            str += "\uFF1B";
          }
          str += get.translation(player.storage.nsjuanli_lose) + "\u4E0E\u4F60\u8DDD\u79BB+1\u76F4\u5230\u4E0E\u4F60\u4E0B\u6B21\u8D4C\u724C";
        }
        return str;
      }
    },
    onremove: ["nsjuanli_win", "nsjuanli_lose"],
    async content(event, trigger, player) {
      const { target } = event;
      const prompt2 = "\u8D4C\u724C\u7684\u4E24\u540D\u89D2\u8272\u5206\u522B\u4EAE\u5F00\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u82B1\u8272\u76F8\u540C\u5219\u8D4C\u724C\u5E73\u5C40\uFF0C\u82E5\u82B1\u8272\u4E0D\u540C\uFF0C\u5219\u4F9D\u6B21\u4EAE\u51FA\u724C\u5806\u9876\u7684\u724C\u76F4\u5230\u7FFB\u5F00\u7684\u724C\u4E0E\u5176\u4E2D\u4E00\u4EBA\u4EAE\u51FA\u724C\u7684\u82B1\u8272\u76F8\u540C\uFF0C\u5219\u8BE5\u89D2\u8272\u83B7\u5F97\u8D4C\u724C\u7684\u80DC\u5229";
      let result2;
      player.storage.nsjuanli_win.remove(target);
      player.storage.nsjuanli_lose.remove(target);
      result2 = await player.chooseCard("h", true).set("prompt2", prompt2).forResult();
      if (!result2.bool) {
        return;
      }
      const card1 = result2.cards[0];
      result2 = await target.chooseCard("h", true).set("prompt2", prompt2).forResult();
      if (!result2.bool) {
        return;
      }
      const card2 = result2.cards[0];
      player.$compare(card1, target, card2);
      await game.delay(0, 1500);
      game.log(player, "\u4EAE\u51FA\u7684\u724C\u4E3A", card1);
      game.log(target, "\u4EAE\u51FA\u7684\u724C\u4E3A", card2);
      const suit1 = get.suit(card1);
      const suit2 = get.suit(card2);
      if (suit1 == suit2) {
        game.broadcastAll(function(str) {
          const dialog = ui.create.dialog(str);
          dialog.classList.add("center");
          setTimeout(function() {
            dialog.close();
          }, 1e3);
        }, "\u5E73\u5C40");
        await game.delay(2);
        if (!player.storage.nsjuanli_win.length && !player.storage.nsjuanli_lose.length) {
          player.unmarkSkill("nsjuanli");
        }
        return;
      }
      const cards2 = [];
      for (let i = 0; i < 1e3; i++) {
        const drawn = get.cards();
        if (!drawn || !drawn.length) {
          break;
        }
        const current = drawn[0];
        current.discard();
        cards2.push(current);
        const suit = get.suit(current);
        if (suit == suit1) {
          await player.showCards(cards2, get.translation(player) + "\u8D4C\u724C\u83B7\u80DC");
          player.storage.nsjuanli_win.add(target);
          await target.loseHp();
          player.markSkill("nsjuanli");
          break;
        }
        if (suit == suit2) {
          await player.showCards(cards2, get.translation(target) + "\u8D4C\u724C\u83B7\u80DC");
          player.storage.nsjuanli_lose.add(target);
          await target.recover();
          player.markSkill("nsjuanli");
          break;
        }
      }
    },
    mod: {
      globalTo(from, to, distance) {
        if (to.storage.nsjuanli_win && to.storage.nsjuanli_win.includes(from)) {
          return distance - 1;
        }
        if (to.storage.nsjuanli_lose && to.storage.nsjuanli_lose.includes(from)) {
          return distance + 1;
        }
      }
    },
    ai: {
      order: 4,
      result: {
        target(player, target) {
          if (target.isHealthy()) {
            return -1 / (1 + target.hp);
          } else {
            return -0.3 / (1 + target.hp);
          }
        }
      }
    }
  },
  nsyuanchou: {
    trigger: { target: "useCardToBefore" },
    forced: true,
    priority: 15,
    check(event, player) {
      return get.effect(event.target, event.card, event.player, player) < 0;
    },
    filter(event, player) {
      return get.type(event.card, "trick") == "trick" && get.distance(event.player, player) > 1;
    },
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      effect: {
        target_use(card, player, target, current) {
          if (get.type(card, "trick") == "trick" && get.distance(player, target) > 1) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  nsguhuo: {
    trigger: { player: "useCardAfter" },
    forced: true,
    usable: 2,
    filter(event, player) {
      if (event.parent.name == "nsguhuo") {
        return false;
      }
      if (event.card == event.cards[0]) {
        var type = get.type(event.card, "trick");
        var names = [];
        if (get.cardPile(function(card) {
          if (get.type(card, "trick") != type) {
            return false;
          }
          if (get.info(card).multitarget) {
            return false;
          }
          if (names.includes(card.name)) {
            return false;
          }
          if (player.hasUseTarget(card)) {
            return true;
          } else {
            names.add(card.name);
            return false;
          }
        })) {
          return true;
        }
      }
      return true;
    },
    async content(event, trigger, player) {
      const type = get.type(trigger.card, "trick");
      const names = [];
      const card = get.cardPile((cardx) => {
        if (get.type(cardx, "trick") != type) {
          return false;
        }
        if (get.info(cardx).multitarget) {
          return false;
        }
        if (names.includes(cardx.name)) {
          return false;
        }
        if (player.hasUseTarget(cardx)) {
          return true;
        }
        names.add(cardx.name);
        return false;
      });
      if (!card) {
        return;
      }
      const info = get.info(card);
      const targets = game.filterPlayer((current) => {
        return lib.filter.filterTarget(card, player, current);
      });
      if (!targets.length) {
        return;
      }
      targets.sort(lib.sort.seat);
      const select = get.select(info.selectTarget);
      if (select[0] == -1 || select[1] == -1) {
        await player.useCard(card, targets, "noai");
        return;
      }
      if (targets.length >= select[0]) {
        const num = select[0] + Math.floor(Math.random() * (select[1] - select[0] + 1));
        await player.useCard(card, targets.randomGets(num), "noai");
      }
    }
  },
  nsbaiyi: {
    trigger: { player: "phaseDiscardBefore" },
    filter(event, player) {
      return player.getStorage("nsqinxue_mark").length > 0;
    },
    forced: true,
    async content(event, trigger, player) {
      var _a, _b, _c, _d;
      let result2;
      trigger.cancel();
      const num = player.getStorage("nsqinxue_mark").length;
      if (!num) {
        return;
      }
      result2 = await player.chooseToDiscard("\u767D\u8863\uFF1A\u8BF7\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C", "he", true, num).forResult();
      if (!(result2 == null ? void 0 : result2.bool) || !((_a = result2.cards) == null ? void 0 : _a.length)) {
        return;
      }
      let goon = true;
      if (((_b = result2.cards) == null ? void 0 : _b.length) === 3) {
        const types = /* @__PURE__ */ new Set();
        for (const card of result2.cards) {
          types.add(get.type2(card));
        }
        if (types.size === 3 && ((_c = trigger.getParent("phase")) == null ? void 0 : _c.skill) != "nsbaiyi") {
          goon = false;
          player.insertPhase();
        }
      }
      if (!goon) {
        return;
      }
      const cards2 = get.cards(result2.cards.length, true);
      result2 = await player.chooseCardButton(cards2, "\u767D\u8863\uFF1A\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C", true).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_d = result2.links) == null ? void 0 : _d.length)) {
        await player.gain(result2.links, "draw");
        const discard = cards2.filter((card) => !result2.links.includes(card));
        if (discard.length) {
          player.$throw(discard, 1e3);
          await game.cardsDiscard(discard);
          game.log(discard, "\u8FDB\u5165\u4E86\u5F03\u724C\u5806");
        }
      }
    },
    derivation: "nsqinxue",
    ai: {
      threaten: 1.5,
      combo: "nsqinxue"
    }
  },
  nsqinxue: {
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      const type = get.type2(event.card);
      if (player.getStorage("nsqinxue_mark").includes(type)) {
        return false;
      }
      return ["basic", "trick", "equip"].includes(type);
    },
    async content(event, trigger, player) {
      let card;
      const type0 = get.type2(trigger.card);
      let type = null;
      switch (type0) {
        case "basic": {
          type = "trick";
          break;
        }
        case "trick": {
          type = "equip";
          break;
        }
        case "equip": {
          type = "basic";
          break;
        }
      }
      card = get.cardPile((cardx) => {
        return get.type2(cardx) == type;
      });
      if (card) {
        player.addTempSkill("nsqinxue_mark");
        player.markAuto("nsqinxue_mark", [type0]);
        await player.gain({
          cards: [card],
          animate: "gain2"
        });
      }
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u3010\u52E4\u5B66\u3011\u5DF2\u89E6\u53D1\u7C7B\u522B\uFF1A$" }
      }
    }
  },
  nsfuge: {
    trigger: { player: "phaseAfter" },
    filter(event, player) {
      return !player.storage.nsfuge;
    },
    init(player) {
      lib.onwash.push(function() {
        delete player.storage.nsfuge;
      });
    },
    skillAnimation: true,
    check(event, player) {
      return player.hp == 1 || player.maxHp - player.hp >= 2;
    },
    async content(event, trigger, player) {
      player.storage.nsfuge = true;
      player.insertPhase();
    },
    group: "nsfuge_draw",
    subSkill: {
      draw: {
        trigger: { player: "phaseDrawBegin" },
        silent: true,
        filter(event, player) {
          var evt = event.getParent("phase");
          return evt && evt.skill == "nsfuge";
        },
        async content(event, trigger, player) {
          trigger.num += player.maxHp - player.hp;
        }
      }
    }
  },
  nsbaiming: {
    trigger: { player: "useCard" },
    filter(event, player) {
      var _a, _b, _c;
      if ((_a = player.additionalSkills.nsbaiming) == null ? void 0 : _a.length) {
        return false;
      }
      return ((_b = event.card) == null ? void 0 : _b.name) == "sha" && ((_c = player.storage.nsbaiming) == null ? void 0 : _c.length);
    },
    group: "nsbaiming_clear",
    init(player) {
      var check = function(list) {
        for (var i = 0; i < list.length; i++) {
          var info = lib.skill[list[i]];
          if (!info) {
            continue;
          }
          if (info && info.trigger) {
            for (var j in info.trigger) {
              var cond = info.trigger[j];
              if (typeof cond == "string") {
                cond = [cond];
              }
              if (j == "source" || j == "global") {
                if (cond.indexOf("damageBefore") != -1) {
                  return true;
                }
                if (cond.indexOf("damageBegin") != -1) {
                  return true;
                }
                if (cond.indexOf("damageBegin1") != -1) {
                  return true;
                }
                if (cond.indexOf("damageBegin2") != -1) {
                  return true;
                }
                if (cond.indexOf("damageEnd") != -1) {
                  return true;
                }
                if (cond.indexOf("damageSource") != -1) {
                  return true;
                }
                if (cond.indexOf("damageAfter") != -1) {
                  return true;
                }
              }
            }
          }
          if (get.skillInfoTranslation(list[i], player).includes("\u3010\u6740\u3011")) {
            return true;
          }
        }
        return false;
      };
      player.storage.nsbaiming = get.gainableSkills(function(info, skill) {
        var list = [skill];
        game.expandSkills(list);
        return check(list);
      }, player);
    },
    async cost(event, trigger, player) {
      const skills2 = player.storage.nsbaiming.slice(0);
      const list = skills2.map((skill) => [
        skill,
        '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">' + (() => {
          var _a;
          let str = get.translation(skill);
          if (!((_a = lib.skill[skill]) == null ? void 0 : _a.nobracket)) {
            str = "\u3010" + str + "\u3011";
          }
          return str;
        })() + "</div><div>" + lib.translate[skill + "_info"] + "</div></div>"
      ]);
      const { bool, links } = await player.chooseButton([`###\u767E\u9E23###<div class="text center">\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD</div>`, [list, "textbutton"]]).set("displayIndex", false).set("ai", (button) => {
        const { link } = button, { choice } = get.event();
        if (choice.includes(link)) {
          return 2;
        }
        return 1;
      }).set(
        "choice",
        skills2.filter((skill) => {
          var _a, _b, _c;
          const info = get.info(skill) || {};
          if (((_a = info.ai) == null ? void 0 : _a.neg) || ((_b = info.ai) == null ? void 0 : _b.halfneg) || ((_c = info.ai) == null ? void 0 : _c.combo)) {
            return false;
          }
          return ["\u4F7F\u7528\u3010\u6740\u3011\u65F6", "\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A"].some((str) => get.skillInfoTranslation(skill, player).includes(str));
        })
      ).forResult();
      event.result = {
        bool,
        cost_data: links
      };
    },
    async content(event, trigger, player) {
      const { cost_data: links, name } = event;
      player.addAdditionalSkill(name, links);
      player.popup(links);
      game.log(player, "\u83B7\u5F97\u4E86\u6280\u80FD", "\u3010" + get.translation(links) + "\u3011");
      await game.delay();
      player.storage.nsbaiming.remove(links[0]);
      trigger.nsbaiming = true;
    },
    subSkill: {
      clear: {
        trigger: { player: "useCardAfter" },
        silent: true,
        filter(event) {
          return event.nsbaiming == true;
        },
        async content(event, trigger, player) {
          player.removeAdditionalSkill("nsbaiming");
        }
      }
    }
  },
  nsxinzhan: {
    enable: "phaseUse",
    filterCard: [1, Infinity],
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    usable: 1,
    selectCard: [1, Infinity],
    check(card) {
      var player = _status.event.player;
      if (player.countCards("h") >= 8 && game.hasPlayer(function(current) {
        return current.isDamaged() && get.attitude(player, current) > 3;
      })) {
        if (ui.selected.cards.length >= 6) {
          return 0;
        }
        return 1;
      } else {
        if (ui.selected.cards.length >= 2) {
          return 0;
        }
        if (player.countCards("h", function(card2) {
          return get.value(card2) < 0;
        })) {
          return 8 - get.value(card, player, "raw");
        } else {
          return 4 - get.value(card, player, "raw");
        }
      }
    },
    discard: false,
    prepare: "give2",
    allowChooseAll: true,
    async content(event, trigger, player) {
      const { target, cards: cards2 } = event;
      await target.gain({
        cards: cards2,
        source: player
      });
      const num = Math.floor(cards2.length / 2);
      if (num >= 3) {
        await target.loseMaxHp({
          forced: true
        });
      } else if (num) {
        await target.loseHp(num);
      }
    },
    filterTarget(card, player, target) {
      return target != player;
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (ui.selected.cards.length >= 6) {
            if (target.isDamaged()) {
              return 2;
            }
            return 1;
          }
          if (ui.selected.cards.length == 1) {
            return 1;
          }
          return -1;
        }
      }
    }
  },
  nstanbing: {
    trigger: { player: "phaseDrawBegin" },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    direct: true,
    async content(event, trigger, player) {
      let result2;
      result2 = await player.chooseToDiscard("h", get.prompt2("nstanbing")).set("ai", (card) => {
        if (!player.needsToDiscard(1)) {
          return get.translation(card.name).length - 1;
        }
        return 0;
      }).set("logSkill", "nstanbing").forResult();
      if (result2.bool) {
        await player.draw(get.translation(result2.cards[0].name).length);
        player.addTempSkill("nstanbing_sha");
      }
    },
    subSkill: {
      sha: {
        mod: {
          cardEnabled(card, player) {
            if (card.name == "sha") {
              return false;
            }
          },
          cardUsable(card, player) {
            if (card.name == "sha") {
              return false;
            }
          }
        }
      }
    }
  },
  nswangfeng: {
    trigger: { global: "judge" },
    filter(event, player) {
      return player.countCards("hes", { color: "red" }) > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(`${get.translation(trigger.player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C${get.prompt(event.skill)}`, "hes", (card) => {
        const player2 = get.player();
        if (get.color(card) !== "red") {
          return false;
        }
        const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
        if (mod2 != "unchanged") {
          return mod2;
        }
        const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
        if (mod != "unchanged") {
          return mod;
        }
        return true;
      }).set("ai", (card) => {
        const trigger2 = get.event().getTrigger();
        const { player: player2, judging } = get.event();
        const result2 = trigger2.judge(card) - trigger2.judge(judging);
        const attitude = get.attitude(player2, trigger2.player);
        let val = get.value(card);
        if (get.subtype(card) == "equip2") {
          val /= 2;
        } else {
          val /= 4;
        }
        if (attitude == 0 || result2 == 0) {
          return 0;
        }
        if (attitude > 0) {
          return result2 - val;
        }
        return -result2 - val;
      }).set("judging", trigger.player.judging[0]).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const next = player.respond(event.cards, event.name, "highlight", "noOrdering");
      await next;
      const { cards: cards2 } = next;
      if (cards2 == null ? void 0 : cards2.length) {
        player.$gain2(trigger.player.judging[0]);
        await player.gain(trigger.player.judging[0]);
        trigger.player.judging[0] = cards2[0];
        trigger.orderingCards.addArray(cards2);
        game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards2);
        await game.delay(2);
      }
    },
    ai: {
      rejudge: true,
      tag: { rejudge: 1 }
    }
  },
  nsfuhuo: {
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    filterTarget(card, player, target) {
      return player != target && !target.hasSkill("nsfuhuo2");
    },
    prepare: "throw",
    discard: false,
    async content(event, trigger, player) {
      const { target, cards: cards2 } = event;
      target.$gain2(cards2);
      target.storage.nsfuhuo2 = cards2[0];
      target.addSkill("nsfuhuo2");
      target.storage.nsfuhuo3 = player;
      ui.special.appendChild(cards2[0]);
      target.syncStorage("nsfuhuo2");
    },
    check(card) {
      return 6 - get.value(card);
    },
    ai: {
      expose: 0.1,
      order: 4,
      result: {
        target(player, target) {
          if (target.hasSkillTag("maixie")) {
            return 0;
          }
          return -1;
        }
      }
    },
    group: ["nsfuhuo_die", "nsfuhuo_gain"],
    subSkill: {
      die: {
        trigger: { player: "dieBegin" },
        silent: true,
        async content(event, trigger, player) {
          for (const current of game.players) {
            if (current.hasSkill("nsfuhuo2") && current.storage.nsfuhuo3 === player) {
              current.removeSkill("nsfuhuo2");
            }
          }
        }
      },
      gain: {
        trigger: { player: "phaseBegin" },
        silent: true,
        async content(event, trigger, player) {
          for (const target of game.players) {
            if (target.hasSkill("nsfuhuo2") && target.storage.nsfuhuo3 === player) {
              const card = target.storage.nsfuhuo2;
              target.removeSkill("nsfuhuo2");
              target.$give(card, player);
              await player.gain({
                cards: [card]
              });
            }
          }
        }
      }
    }
  },
  nsfuhuo2: {
    trigger: { player: ["respondAfter", "useCardAfter"] },
    forced: true,
    priority: 10,
    mark: "card",
    popup: false,
    sourceSkill: "nsfuhuo",
    filter(event, player) {
      return event.card && event.card.name == "shan" && player.storage.nsfuhuo3 && player.storage.nsfuhuo3.isIn();
    },
    async content(event, trigger, player) {
      let result2;
      const source = player.storage.nsfuhuo3;
      source.logSkill("nsfuhuo", player);
      result2 = await player.judge({
        judge(card) {
          const suit = get.suit(card);
          if (suit == "heart" || suit == "diamond") {
            return -1;
          }
          return 0;
        }
      }).forResult();
      if (result2.suit == "diamond") {
        await player.damage("fire", source);
        if (player.countCards("h")) {
          await player.randomDiscard("h");
        }
      } else if (result2.suit == "heart") {
        await player.damage("fire", 2, source);
      }
    },
    intro: {
      content: "card"
    },
    onremove(player) {
      player.storage.nsfuhuo2.discard();
      delete player.storage.nsfuhuo2;
      delete player.storage.nsfuhuo3;
    },
    ai: {
      noShan: true
    }
  },
  nshunji: {
    enable: "phaseUse",
    viewAs: { name: "wanjian" },
    usable: 1,
    delay: 0,
    selectCard: 0,
    group: ["nshunji_damage", "nshunji_draw"],
    subSkill: {
      draw: {
        trigger: { player: "useCard" },
        silent: true,
        popup: false,
        filter(event) {
          return event.skill == "nshunji";
        },
        async content(event, trigger, player) {
          player.draw();
        }
      },
      damage: {
        trigger: { source: "damageBegin1" },
        filter(event) {
          var _a;
          return event.getParent(2).skill == "nshunji" && ((_a = event.player) == null ? void 0 : _a.isIn());
        },
        forced: true,
        locked: false,
        logTarget: "player",
        async content(event, trigger, player) {
          let result2;
          const target = event.targets[0];
          if (player.hasCards("he")) {
            result2 = await target.discardPlayerCard(player, "\u6DF7\u51FB", "he").set("boolline", true).set("prompt2", "\u5F03\u7F6E" + get.translation(player) + "\u7684\u4E00\u5F20\u724C\uFF0C\u6216\u53D6\u6D88\u5E76\u6478\u4E00\u5F20\u724C").forResult();
          } else {
            await target.draw();
            return;
          }
          if (!(result2 == null ? void 0 : result2.bool)) {
            await target.draw();
          }
        }
      }
    }
  },
  nsbaquan: {
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    check(event, player) {
      if (player.hasShan() || player.hujia > 0) {
        return false;
      }
      var nh = player.countCards("h");
      if (player.hp == 1) {
        return nh <= 3;
      }
      if (player.hp == 2) {
        return nh <= 1;
      }
      return false;
    },
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      player.discard(cards2);
      player.changeHujia(cards2.length);
      player.storage.nsbaquan = true;
    },
    group: "nsbaquan_clear",
    subSkill: {
      clear: {
        trigger: { player: "phaseBegin" },
        forced: true,
        filter(event, player) {
          return player.storage.nsbaquan && player.hujia > 0;
        },
        async content(event, trigger, player) {
          player.changeHujia(-player.hujia);
          game.log(player, "\u5931\u53BB\u4E86\u6240\u6709\u62A4\u7532");
          delete player.storage.nsbaquan;
        }
      }
    }
  },
  nschangshi: {
    mode: ["identity"],
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.identity == "fan";
    },
    filterTarget(card, player, target) {
      if (target == player) {
        return false;
      }
      if (ui.selected.targets.length) {
        return target.hp != ui.selected.targets[0].hp;
      }
      return true;
    },
    multitarget: true,
    selectTarget: 2,
    async content(event, trigger, player) {
      game.broadcastAll(
        (player2, targets) => {
          player2.showIdentity();
          var tmp = targets[0].hp;
          targets[0].hp = targets[1].hp;
          targets[1].hp = tmp;
          targets[0].update();
          targets[1].update();
          if (Math.abs(targets[0].hp - targets[1].hp) == 1) {
            player2.loseHp();
          }
        },
        player,
        event.targets
      );
    },
    ai: {
      order: 10,
      result: {
        player(player, target) {
          if (ui.selected.targets.length && Math.abs(target.hp - ui.selected.targets[0].hp) === 1) {
            return get.effect(player, { name: "losehp" }, player, player) / 10;
          }
          return 0;
        },
        target(player, target) {
          let att = get.attitude(player, target), max;
          if (!ui.selected.targets.length) {
            let search = false;
            game.countPlayer((cur) => {
              if (player === cur || target === cur || (cur.hp - target.hp) * (get.attitude(player, cur) - att) >= 0) {
                return false;
              }
              if (!search) {
                max = Math.min(cur.hp, target.maxHp) - target.hp;
                search = true;
              } else if (att > 0) {
                max = Math.max(max, Math.min(cur.hp, target.maxHp) - target.hp);
              } else {
                max = Math.min(max, Math.min(cur.hp, target.maxHp) - target.hp);
              }
            });
            if (target === get.zhu(player)) {
              return 2 * max;
            }
            return max;
          }
          max = Math.min(ui.selected.targets[0].hp, target.maxHp) - target.hp;
          if (target === get.zhu(player)) {
            return 2 * max;
          }
          return max;
        }
      }
    }
  },
  nsjianning: {
    mode: ["identity"],
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.identity == "nei";
    },
    filterTarget(card, player, target) {
      return target.countCards("h") < player.countCards("h");
    },
    async content(event, trigger, player) {
      if (!player.identityShown) {
        game.broadcastAll((player2) => {
          player2.showIdentity();
        }, player);
      }
      await player.swapHandcards(event.target);
      await event.target.damage();
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (!player.countCards("h", function(card) {
            return get.value(card) >= 8;
          }) && player.countCards("h") - target.countCards("h") <= 1) {
            if (target.hp == 1 || player.countCards("h", function(card) {
              return get.value(card) < 0;
            })) {
              return get.damageEffect(target, player, target);
            }
          }
          return 0;
        }
      }
    }
  },
  nscuanquan: {
    mode: ["identity"],
    init(player) {
      player.storage.nscuanquan = 0;
    },
    forced: true,
    unique: true,
    forceunique: true,
    skillAnimation: true,
    animationColor: "thunder",
    trigger: { player: "damageAfter" },
    filter(event, player) {
      return player.identity == "zhong" && player.storage.nscuanquan == 3 && game.zhu && game.zhu.isZhu;
    },
    group: "nscuanquan_count",
    subSkill: {
      count: {
        trigger: { player: "damageEnd" },
        silent: true,
        async content(event, trigger, player) {
          player.storage.nscuanquan++;
        }
      }
    },
    logTarget() {
      return [game.zhu];
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      game.broadcastAll((player2) => {
        const tmp = player2.maxHp;
        player2.identity = "zhu";
        player2.maxHp = game.zhu.hp;
        player2.showIdentity();
        player2.update();
        game.zhu.identity = "zhong";
        game.zhu.maxHp = tmp;
        game.zhu.showIdentity();
        game.zhu.update();
        game.zhu = player2;
      }, player);
      await event.trigger("zhuUpdate");
    }
  },
  nstianji: {
    trigger: { global: "dying" },
    limited: true,
    skillAnimation: true,
    animationColor: "water",
    filter(event, player) {
      return event.player.hp <= 0 && event.player != player;
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) > 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await trigger.player.recover({
        num: 1 - trigger.player.hp
      });
      await trigger.player.gainMaxHp();
    }
  },
  nsbugua: {
    group: "nsbugua_use",
    ai: {
      threaten: 1.4
    },
    subSkill: {
      use: {
        enable: "phaseUse",
        usable: 1,
        filterCard: true,
        check(card) {
          return 9 - get.value(card);
        },
        filter(event, player) {
          return player.countCards("he");
        },
        position: "he",
        ai: {
          order: 9.5,
          result: {
            player: 1
          }
        },
        content: [
          async (event, trigger, player) => {
            const num = get.rand(6) + 1;
            const cards2 = get.cards(6);
            event.cards = cards2;
            const cards22 = cards2.slice(0);
            event.cards2 = cards22;
            const card = cards22.splice(num - 1, 1)[0];
            event.cardx = card;
            await player.showCards(get.translation(player) + "\u4EAE\u51FA\u4E86" + get.translation(card), cards2).set("hiddencards", cards22);
            player.throwDice(num);
          },
          async (event, trigger, player) => {
            const { cards: cards2, cards2: cards22, cardx: card } = event;
            card.discard();
            let name = null;
            switch (get.suit(card)) {
              case "club": {
                if (card.number % 2 == 0) {
                  name = "guohe";
                } else {
                  name = "jiedao";
                }
                break;
              }
              case "spade": {
                if (card.number % 2 == 0) {
                  name = "nanman";
                } else {
                  name = "juedou";
                }
                break;
              }
              case "diamond": {
                if (card.number % 2 == 0) {
                  name = "shunshou";
                } else {
                  name = "huogong";
                }
                break;
              }
              case "heart": {
                if (card.number % 2 == 0) {
                  name = "wuzhong";
                } else {
                  name = "wanjian";
                }
                break;
              }
            }
            const togain = get.cardPile(name, "cardPile", "random");
            if (togain) {
              await player.gain(togain, "gain2");
            } else {
              await player.draw();
            }
            event.list = cards22;
            result = await player.chooseCardButton(event.list, true, "\u6309\u987A\u5E8F\u5C06\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF08\u5148\u9009\u62E9\u7684\u5728\u4E0A\uFF09", event.list.length).forResult();
            const list = result.links.slice(0);
            while (list.length) {
              ui.cardPile.insertBefore(list.pop(), ui.cardPile.firstChild);
            }
          }
        ]
      },
      twice: {}
    }
  },
  nstuiyan: {
    trigger: { player: "useCard" },
    filter(event, player) {
      return _status.currentPhase == player && event.getParent("phaseUse", true) && !player.hasSkill("nstuiyan_fail") && typeof player.storage.nstuiyan == "number" && event.card.number > player.storage.nstuiyan;
    },
    frequent: true,
    priority: 2,
    async content(event, trigger, player) {
      await player.draw();
    },
    onremove(player) {
      delete player.storage.nstuiyan;
      delete player.storage.nstuiyan_done;
      delete player.storage.nstuiyan2;
      delete player.storage.nstuiyan2_done;
    },
    intro: {
      mark(dialog, content, player) {
        if (player.storage.nstuiyan_done) {
          dialog.addText("\u63A8\u6F14\u6478\u724C\u5DF2\u7ED3\u675F");
        } else {
          dialog.addText("\u4E0A\u4E00\u5F20\u70B9\u6570\uFF1A" + player.storage.nstuiyan);
        }
        if (player.storage.nstuiyan2_done) {
          dialog.addText("\u603B\u70B9\u65708\u7684\u500D\u6570\u5DF2\u8FBE\u6210");
        } else {
          dialog.addText("\u603B\u70B9\u6570\uFF1A" + player.storage.nstuiyan2);
        }
      },
      content(storage, player) {
        var str = "";
        if (player.storage.nstuiyan_done) {
          str += "\u63A8\u6F14\u6478\u724C\u5DF2\u7ED3\u675F\uFF1B";
        } else {
          str += "\u4E0A\u4E00\u5F20\u724C\u70B9\u6570\uFF1A" + storage + "\uFF1B";
        }
        if (player.storage.nstuiyan2_done) {
          str += "\u603B\u70B9\u65708\u7684\u500D\u6570\u5DF2\u8FBE\u6210";
        } else {
          str += "\u603B\u70B9\u6570\uFF1A" + player.storage.nstuiyan2;
        }
        return str;
      },
      markcount(storage, player) {
        if (player.storage.nstuiyan2_done) {
          if (player.storage.nstuiyan_done) {
            return 0;
          } else {
            return player.storage.nstuiyan;
          }
        } else {
          return player.storage.nstuiyan2;
        }
      }
    },
    group: ["nstuiyan_use", "nstuiyan_clear"],
    subSkill: {
      bugua: {
        trigger: { player: "useCardAfter" },
        direct: true,
        filter(event, player) {
          return player.countCards("h") > 0;
        },
        async content(event, trigger, player) {
          let result2;
          player.removeSkill("nstuiyan_bugua");
          result2 = await player.chooseToDiscard({
            prompt: "\u63A8\u6F14\uFF1A\u662F\u5426\u53D1\u52A8\u4E00\u6B21\u3010\u535C\u5366\u3011\uFF1F",
            position: "he",
            ai(card) {
              return 8 - get.value(card);
            }
          }).set("logSkill", "nstuiyan").forResult();
          if (result2.bool) {
            event.insert(lib.skill.nsbugua.subSkill.use.content, { player });
          }
        }
      },
      use: {
        trigger: { player: "useCard" },
        silent: true,
        priority: -1,
        filter(event, player) {
          return _status.currentPhase == player && event.getParent("phaseUse", true) && typeof event.card.number == "number";
        },
        async content(event, trigger, player) {
          if (typeof player.storage.nstuiyan2 !== "number") {
            player.storage.nstuiyan2 = 0;
          }
          if (!player.hasSkill("nstuiyan_fail") && (trigger.card.number <= player.storage.nstuiyan || typeof trigger.card.number !== "number")) {
            player.storage.nstuiyan_done = true;
            player.addTempSkill("nstuiyan_fail");
          }
          player.storage.nstuiyan = trigger.card.number;
          player.storage.nstuiyan2 += trigger.card.number;
          if (player.storage.nstuiyan2 % 8 === 0 && !player.storage.nstuiyan2_done) {
            player.storage.nstuiyan2_done = true;
            player.addTempSkill("nstuiyan_bugua");
          }
          player.markSkill("nstuiyan");
        }
      },
      clear: {
        trigger: { player: ["phaseUseAfter", "phaseAfter"] },
        silent: true,
        async content(event, trigger, player) {
          delete player.storage.nstuiyan;
          delete player.storage.nstuiyan_done;
          delete player.storage.nstuiyan2;
          delete player.storage.nstuiyan2_done;
          player.unmarkSkill("nstuiyan");
        }
      },
      fail: {}
    },
    ai: {
      threaten: 1.4
    }
  },
  nsshijun: {
    trigger: { source: "damageBegin" },
    forced: true,
    async content(event, trigger, player) {
      trigger.num++;
      trigger.nsshijun = true;
    },
    subSkill: {
      hp: {
        trigger: { source: "damageAfter" },
        silent: true,
        filter(event) {
          return event.nsshijun;
        },
        async content(event, trigger, player) {
          await player.loseHp();
        }
      }
    },
    group: "nsshijun_hp",
    ai: {
      halfneg: true
    }
  },
  nszhaoxin: {
    mark: true,
    intro: {
      mark(dialog, content, player) {
        var hs = player.getCards("h");
        if (hs.length) {
          dialog.addSmall(hs);
        } else {
          dialog.addText("\u65E0\u624B\u724C");
        }
      },
      content(content, player) {
        var hs = player.getCards("h");
        if (hs.length) {
          return get.translation(hs);
        } else {
          return "\u65E0\u624B\u724C";
        }
      }
    },
    locked: true,
    ai: {
      neg: true
    }
  },
  nsxiuxin: {
    mod: {
      targetEnabled(card, player, target) {
        var suit = get.suit(card);
        if (suit && !target.countCards("h", { suit })) {
          return false;
        }
      }
    }
  },
  nscangxi: {
    global: "nscangxi2",
    locked: false,
    zhuSkill: true,
    init(player) {
      player.storage.nscangxi = 0;
    },
    intro: {
      content: "\u624B\u724C\u4E0A\u9650+#"
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.storage.nscangxi;
      }
    }
  },
  nscangxi2: {
    trigger: { player: "phaseDiscardEnd" },
    sourceSkill: "nscangxi",
    filter(event, player) {
      if (!event.cards || event.cards.length <= 1) {
        return false;
      }
      if (player.group != "wu") {
        return false;
      }
      return game.hasPlayer(function(target) {
        return player != target && target.hasZhuSkill("nscangxi", player);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const list = game.filterPlayer((current) => {
        return current != player && current.hasZhuSkill("nscangxi", player);
      }).sortBySeat();
      while (list.length) {
        const current = list.shift();
        let result2 = await player.chooseBool(get.prompt("nscangxi", current)).set("choice", get.attitude(player, current) > 0).forResult();
        if (!result2.bool) {
          continue;
        }
        player.logSkill("nscangxi", current);
        result2 = await player.judge((card) => {
          return get.event().att * (get.color(card) == "black" ? 1 : 0);
        }).set("att", get.sgnAttitude(player, current)).forResult();
        if (result2.color != "black") {
          continue;
        }
        const name = get.translation(current.name);
        let att = 0;
        if (current.needsToDiscard()) {
          att = 1;
        }
        result2 = await player.chooseControlList(["\u4EE4" + name + "\u6478\u4E00\u5F20\u724C\u5C55\u793A", "\u4EE4" + name + "\u624B\u724C\u4E0A\u6C38\u4E45+1", "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4" + name + "\u83B7\u5F97\u4E00\u5F20\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u724C"], () => {
          return _status.event.att;
        }).set("att", att).forResult();
        if (result2.index == 0) {
          await current.draw("visible");
          continue;
        }
        if (result2.index == 1) {
          if (typeof current.storage.nscangxi != "number") {
            current.storage.nscangxi = 0;
          }
          current.storage.nscangxi++;
          current.syncStorage("nscangxi");
          current.markSkill("nscangxi");
          continue;
        }
        if (result2.index == 2) {
          result2 = await player.chooseToDiscard(true, "he").forResult();
          if (!result2.bool) {
            continue;
          }
          const discarded = _status.discarded;
          if (!discarded.length) {
            continue;
          }
          result2 = await current.chooseCardButton("\u9009\u62E9\u4E00\u5F20\u83B7\u5F97\u4E4B", discarded, true).set("ai", (button) => {
            return get.value(button.link);
          }).forResult();
          if (result2.bool && result2.links && result2.links.length) {
            await current.gain(result2.links, "gain2");
          }
        }
      }
    }
  },
  nswulie: {
    trigger: { player: "phaseBegin" },
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    filter(event, player) {
      return ui.discardPile.childElementCount > 0;
    },
    async content(event, trigger, player) {
      var _a;
      let result2;
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      result2 = await player.chooseCardButton(Array.from(ui.discardPile.childNodes), "\u5C06\u81F3\u591A\u4E09\u5F20\u4EFB\u610F\u987A\u7F6E\u4E8E\u724C\u5806\u9876\uFF08\u5148\u9009\u62E9\u7684\u5728\u4E0A\uFF09", true, [1, 3]).forResult();
      if (result2.bool) {
        const cards2 = (_a = result2.links) == null ? void 0 : _a.toReversed();
        for (const card of cards2) {
          ui.cardPile.insertBefore(card, ui.cardPile.firstChild);
        }
        player.addTempSkill("nswulie_end");
      }
    },
    subSkill: {
      end: {
        trigger: { player: "phaseEnd" },
        filter(event, player) {
          return ui.discardPile.childElementCount > 0;
        },
        async content(event, trigger, player) {
          let result2;
          await player.loseMaxHp();
          const choices = Array.from(ui.discardPile.childNodes);
          result2 = await player.chooseCardButton(choices, "\u5C06\u81F3\u591A\u4E09\u5F20\u4EFB\u610F\u987A\u7F6E\u4E8E\u724C\u5806\u9876\uFF08\u5148\u9009\u62E9\u7684\u5728\u4E0A\uFF09", true, [1, 3]).forResult();
          if (result2.bool) {
            const cards2 = result2.links.slice(0);
            for (const card of cards2.reverse()) {
              ui.cardPile.insertBefore(card, ui.cardPile.firstChild);
            }
          }
        }
      }
    }
  },
  nshunyou: {
    enable: "phaseUse",
    usable: 1,
    filterCard: { type: "basic" },
    filter(event, player) {
      return player.countCards("h", { type: "basic" });
    },
    async content(event, trigger, player) {
      let result2;
      let equip = null;
      let trick = null;
      for (const card of ui.discardPile.childNodes) {
        const type = get.type(card, "trick");
        if (type == "trick") {
          trick = card;
        } else if (type == "equip") {
          equip = card;
        }
        if (trick && equip) {
          break;
        }
      }
      const list = [];
      if (trick) {
        list.push(trick);
      }
      if (equip) {
        list.push(equip);
      }
      if (!list.length) {
        await player.draw(Math.min(3, 1 + player.maxHp - player.hp));
        return;
      }
      await player.gain(list, "gain2");
      event.equip = equip;
      if (!(event.equip && get.owner(event.equip) == player)) {
        return;
      }
      result2 = await player.chooseTarget("\u662F\u5426\u5C06" + get.translation(event.equip) + "\u88C5\u5907\u7ED9\u4E00\u5176\u89D2\u8272\uFF1F", (card, player2, target2) => {
        return target2 != player2;
      }).set("ai", (target2) => {
        const att = get.attitude(_status.event.player, target2);
        if (att > 1) {
          if (!target2.getEquip(_status.event.subtype)) {
            return att;
          }
        }
        return 0;
      }).set("subtype", get.subtype(event.equip)).forResult();
      if (!result2.bool) {
        return;
      }
      const target = result2.targets[0];
      player.line(result2.targets, "green");
      player.$give(event.equip, target);
      await player.lose(event.equip, ui.special);
      await game.delay(0.5);
      await target.equip(event.equip);
      await game.delay();
    },
    check(card) {
      return 7 - get.value(card);
    },
    ai: {
      order: 7,
      result: {
        player: 1
      }
    }
  },
  nsgongjian: {
    trigger: { player: "phaseDiscardEnd" },
    forced: true,
    filter(event, player) {
      if (event.cards && event.cards.length > 0) {
        return game.hasPlayer(function(current) {
          return current.hp > player.hp;
        });
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a;
      let result2;
      result2 = await player.chooseTarget("\u606D\u4FED\uFF1A\u5C06\u5F03\u7F6E\u7684\u724C\u4EA4\u7ED9\u4E00\u540D\u4F53\u529B\u503C\u5927\u4E8E\u4F60\u7684\u89D2\u8272", (card, player2, target) => {
        return target.hp > player2.hp;
      }).set("ai", (target) => {
        return get.attitude(_status.event.player, target) / Math.sqrt(target.countCards("h") + 1);
      }).forResult();
      if (result2.bool && ((_a = result2.targets) == null ? void 0 : _a.length)) {
        const target = result2.targets[0];
        player.line(target, "green");
        await target.gain(trigger.cards, "gain2");
      }
    },
    ai: {
      halfneg: true
    }
  },
  nscaijian: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      var nh = player.countCards("h");
      return nh && nh <= player.maxHp;
    },
    async content(event, trigger, player) {
      let result2;
      player.showHandcards();
      const num = player.countCards("h");
      player.directgain(get.cards(num));
      result2 = await player.chooseCard("\u5C06" + get.cnNumber(num) + "\u5F20\u624B\u724C\u4EE5\u6309\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876\uFF08\u5148\u9009\u62E9\u7684\u5728\u4E0A\uFF09", num, true).set("ai", function(card) {
        return -get.value(card);
      }).forResult();
      if (!result2.bool) {
        return;
      }
      const next = player.lose(result2.cards, ui.special);
      next._triggered = null;
      await next;
      const cards2 = result2.cards.slice(0);
      if (player == game.me && _status.auto) {
        await game.delay();
      }
      while (cards2.length) {
        const current = cards2.pop();
        current.fix();
        ui.cardPile.insertBefore(current, ui.cardPile.firstChild);
      }
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  nsdongcha: {
    trigger: { player: "damageBefore" },
    forced: true,
    priority: 15,
    filter(event, player) {
      if (get.type(event.card, "trick") == "trick") {
        if (event.getParent(2).name == "useCard") {
          return event.getParent(2).targets.length == 1;
        }
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      notrick: true,
      effect: {
        target(card, player, target, current) {
          if (get.type(card) == "trick" && get.tag(card, "damage") && !get.tag(card, "multitarget")) {
            return "zeroplayertarget";
          }
        }
      }
    },
    group: "nsdongcha_cancel",
    subSkill: {
      cancel: {
        trigger: { target: "useCardToAfter" },
        silent: true,
        filter(event, player) {
          return get.type(event.card, "trick") == "trick" && _status.currentPhase == event.player && event.player != player;
        },
        async content(event, trigger, player) {
          player.addTempSkill("nsdongcha_disable");
        }
      },
      disable: {
        trigger: { target: "useCardToBefore" },
        forced: true,
        priority: 15,
        onremove: true,
        filter(event, player) {
          return event.player == _status.currentPhase && get.type(event.card, "trick") == "trick";
        },
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.type(card, "trick") == "trick" && _status.currentPhase == player) {
                return "zeroplayertarget";
              }
            }
          }
        }
      }
    }
  },
  nsjianxiong: {
    trigger: { target: "useCardToBefore" },
    direct: true,
    async content(event, trigger, player) {
      await player.chooseToUse(
        function(card) {
          return !get.info(card).multitarget;
        },
        get.prompt("nsjianxiong", trigger.player),
        trigger.player,
        -1
      );
      if (event.damaged) {
        trigger.cancel();
        if (get.color(trigger.card) == "black") {
          await player.draw();
        }
      }
    },
    subSkill: {
      damage: {
        trigger: { source: "damageAfter" },
        silent: true,
        filter(event, player) {
          return event.getParent(4).name == "nsjianxiong";
        },
        async content(event, trigger, player) {
          trigger.getParent(4).damaged = true;
        }
      }
    },
    group: "nsjianxiong_damage",
    ai: {
      effect: {
        player(card, player, target) {
          if (_status.currentPhase != player) {
            return;
          }
          if (get.tag(card, "damage") && !player.needsToDiscard(1) && target.hp > 1) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  nsxionglue: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h", { color: "black" });
    },
    check(card) {
      return 7 - get.value(card);
    },
    filterCard: { color: "black" },
    async content(event, trigger, player) {
      var _a, _b;
      let result2;
      let list = get.inpile("trick");
      list = list.randomGets(3);
      list = list.map((name) => ["\u9526\u56CA", "", name]);
      const dialog = ui.create.dialog("\u9009\u62E9\u4E00\u5F20\u9526\u56CA\u724C\u52A0\u5165\u4F60\u7684\u624B\u724C", [list, "vcard"], "hidden");
      result2 = await player.chooseButton(dialog, true).set("ai", (button) => {
        const card = { name: button.link[2] };
        const value = get.value(card);
        return value;
      }).forResult();
      if (result2 && result2.bool) {
        const choice = ((_a = result2.links) == null ? void 0 : _a[0]) || ((_b = result2.buttons) == null ? void 0 : _b[0]) && result2.buttons[0].link;
        if (choice) {
          const name = choice[2];
          await player.gain(game.createCard(name), "draw");
        }
      }
    },
    ai: {
      order: 9,
      result: {
        player: 1
      }
    }
  },
  nshuanhuo: {
    trigger: { player: ["loseHpAfter", "damageAfter"] },
    filter(event, player) {
      if (game.countPlayer(function(current) {
        return current != player && !current.isUnseen(2);
      }) < 2) {
        return false;
      }
      if (event.name == "damage") {
        return event.num > 1;
      }
      return true;
    },
    direct: true,
    skillAnimation: true,
    animationColor: "thunder",
    async content(event, trigger, player) {
      let result2;
      result2 = await player.chooseTarget(2, get.prompt2("nshuanhuo"), function(card, p, target) {
        return target != player && !target.isUnseen(2);
      }).set("ai", function(target) {
        const att = get.attitude(player, target);
        if (ui.selected.targets.length) {
          if (att < 0) {
            return get.rank(target, true) - get.rank(ui.selected.targets[0], true);
          }
        } else {
          if (att >= 0) {
            return 1 / (1 + get.rank(target, true));
          }
        }
        return 0;
      }).forResult();
      if (result2.bool) {
        player.logSkill("nshuanhuo", result2.targets);
      } else {
        event.finish();
        return;
      }
      const name1 = result2.targets[0].name;
      const name2 = result2.targets[1].name;
      result2.targets[0].reinit(name1, name2, false);
      result2.targets[1].reinit(name2, name1, false);
    }
  },
  nsyaowang: {
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      return game.hasPlayer(
        (current) => player != current && current.getSkills(null, false, false).filter((skill) => {
          const info = get.info(skill);
          return info && !info.charlotte;
        }).length
      );
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return player2 != target && target.getSkills(null, false, false).filter((skill) => {
          const info = get.info(skill);
          return info && !info.charlotte;
        }).length;
      }).set("ai", (target) => {
        if (get.attitude(get.player(), target) > 0) {
          return Math.random();
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const skills2 = target.getSkills(null, false, false).filter((skill2) => {
        const info = get.info(skill2);
        return info && !info.charlotte;
      });
      if (!skills2.length) {
        return;
      }
      const list = skills2.map((skill2) => [
        skill2,
        '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">' + (() => {
          var _a;
          let str = get.translation(skill2);
          if (!((_a = lib.skill[skill2]) == null ? void 0 : _a.nobracket)) {
            str = "\u3010" + str + "\u3011";
          }
          return str;
        })() + "</div><div>" + lib.translate[skill2 + "_info"] + "</div></div>"
      ]);
      const { links } = await player.chooseButton(["\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD", [list, "textbutton"]]).set("displayIndex", false).set("ai", (button) => {
        var _a, _b;
        get.player();
        let info = get.info(button.link);
        if (((_a = info == null ? void 0 : info.ai) == null ? void 0 : _a.neg) || ((_b = info == null ? void 0 : info.ai) == null ? void 0 : _b.halfneg)) {
          return 0;
        }
        return get.skillRank(button.link, "inout");
      }).forResult();
      if (!(links == null ? void 0 : links.length)) {
        return;
      }
      await player.addTempSkills(links[0]);
      const names = game.players.concat(game.dead).reduce((list2, i) => list2.addArray(get.nameList(i)), []);
      const skillList = get.gainableSkills((info, skill2, name) => !names.includes(name));
      if (!skillList.length) {
        return;
      }
      const skill = skillList.randomGet();
      await target.addTempSkills(skill, { player: "phaseAfter" });
    }
  },
  nsjianshu: {
    trigger: { player: "shaBegin" },
    forced: true,
    filter(event, player) {
      return !event.directHit && player.getEquip(1);
    },
    priority: -1,
    async content(event, trigger, player) {
      if (typeof trigger.shanRequired == "number") {
        trigger.shanRequired++;
      } else {
        trigger.shanRequired = 2;
      }
    }
  },
  nscangjian: {
    trigger: { source: "damageEnd" },
    direct: true,
    filter(event) {
      return event.player.isIn() && event.player.countCards("e") > 0;
    },
    async content(event, trigger, player) {
      await player.gainPlayerCard({
        prompt: get.prompt("nscangjian", trigger.player),
        target: trigger.player,
        position: "e"
      }).set("logSkill", ["nscangjian", trigger.player]);
    }
  },
  nsyunxing: {
    trigger: { global: "dieAfter" },
    forced: true,
    check(event, player) {
      return event.player.group == "wei" || event.player.group == "wu" && player.hp == 1;
    },
    filter(event, player) {
      return ["wei", "shu", "wu", "qun"].includes(event.player.group);
    },
    async content(event, trigger, player) {
      let result2;
      switch (trigger.player.group) {
        case "wei": {
          await player.draw();
          break;
        }
        case "shu": {
          await player.loseHp();
          break;
        }
        case "wu": {
          await player.recover();
          break;
        }
        case "qun": {
          const phaseUseEvt = event.getParent("phaseUse");
          if (phaseUseEvt && phaseUseEvt.name == "phaseUse") {
            phaseUseEvt.skipped = true;
          }
          const phaseEvt = event.getParent("phase");
          if (phaseEvt && phaseEvt.name == "phase") {
            phaseEvt.finish();
          }
          break;
        }
      }
      if (trigger.player.group != "wei" || !game.hasPlayer(function(current) {
        return current.countCards("h");
      })) {
        return;
      }
      result2 = await player.chooseTarget("\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C", true, function(card, player2, target) {
        return target.countCards("h");
      }).set("ai", function(target) {
        if (target.hasSkillTag("noh")) {
          return 0;
        }
        return -get.attitude(_status.event.player, target);
      }).forResult();
      if (result2.bool) {
        const target = result2.targets[0];
        await player.discardPlayerCard(target, true, "h");
        player.line(target, "green");
      }
    },
    group: "nsyunxing_self",
    subSkill: {
      self: {
        trigger: { player: "dieBegin" },
        direct: true,
        async content(event, trigger, player) {
          let result2;
          result2 = await player.chooseTarget(get.prompt("nsyunxing"), (card, _player, target) => {
            return target != player;
          }).set("prompt2", "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7FFB\u9762").set("ai", (target) => {
            const att = get.attitude(_status.event.player, target);
            if (target.isTurnedOver()) {
              if (att > 2) {
                return att * 2;
              } else {
                return att;
              }
            } else {
              return -att;
            }
          }).forResult();
          if (result2.bool) {
            player.logSkill("nsyunxing", result2.targets);
            await result2.targets[0].turnOver();
          }
        }
      }
    }
  },
  nsguanxing: {
    trigger: { player: "phaseBegin" },
    forced: true,
    filter(event, player) {
      return player.hp > 0;
    },
    async content(event, trigger, player) {
      let result2;
      const cards2 = get.cards(game.countPlayer());
      const chosen = [];
      let num = player.hp;
      while (num > 0) {
        const judgeCards2 = player.getCards("j");
        let pos = 0;
        let choiceIndex = -1;
        const getVal = (card2, position) => {
          if (judgeCards2[position]) {
            return get.judge(judgeCards2[position])(card2);
          }
          return get.value(card2);
        };
        const limit = Math.min(cards2.length, judgeCards2.length + 2);
        for (const [posIndex] of cards2.slice(0, limit).entries()) {
          pos = posIndex;
          let max = getVal(cards2[posIndex], posIndex);
          choiceIndex = -1;
          for (const [jIndex, currentCard] of cards2.entries()) {
            if (jIndex <= posIndex) {
              continue;
            }
            const current = getVal(currentCard, posIndex);
            if (current > max) {
              choiceIndex = jIndex;
              max = current;
            }
          }
          if (choiceIndex !== -1) {
            break;
          }
        }
        result2 = await player.chooseCardButton(`\u89C2\u661F\uFF1A\u9009\u62E9\u8981\u79FB\u52A8\u7684\u724C\uFF08\u8FD8\u80FD\u79FB\u52A8${num}\u5F20\uFF09`, cards2).set("filterButton", (button) => {
          return !_status.event.chosen.includes(button.link);
        }).set("chosen", chosen).set("ai", (button) => {
          return button.link == _status.event.choice ? 1 : 0;
        }).set("choice", cards2[choiceIndex]).forResult();
        if (!result2.bool) {
          break;
        }
        const card = result2.links[0];
        chosen.push(card);
        cards2.remove(card);
        result2 = await player.chooseControl(() => {
          return _status.event.controlai;
        }).set("controlai", pos || 0).set("sortcard", cards2.slice()).set("tosort", card).forResult();
        if (typeof result2.index !== "number") {
          break;
        }
        if (result2.index > cards2.length) {
          ui.cardPile.appendChild(card);
        } else {
          cards2.splice(result2.index, 0, card);
        }
        num--;
      }
      while (cards2.length) {
        ui.cardPile.insertBefore(cards2.pop(), ui.cardPile.firstChild);
      }
      const judgeCards = player.getCards("j");
      if (judgeCards.length === 1) {
        if (get.judge(judgeCards[0])(ui.cardPile.firstChild) < 0) {
          player.addTempSkill("guanxing_fail");
        }
      }
    },
    ai: {
      guanxing: true
    }
  },
  nshaoling: {
    skillAnimation: true,
    animationColor: "water",
    limited: true,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      return target !== player;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const target = event.target;
      let targets = game.filterPlayer((cur) => {
        return cur !== player && cur !== target;
      }).sortBySeat();
      while (targets.length) {
        const current = targets.shift();
        if (target.isAlive() && current.countCards("he")) {
          const result2 = await current.chooseToUse({ name: "sha" }, target, -1, "\u53F7\u4EE4").set("prompt2", "\u9009\u62E9\u4E00\u9879\uFF1A1. \u5BF9" + get.translation(target) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B2. \u53D6\u6D88\u5E76\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011").forResult();
          if (result2.bool) {
            continue;
          }
          if (current.countCards("he")) {
            const { cards: cards2 } = await current.chooseCard("he", true, "\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u724C").forResult();
            if (cards2) {
              await current.give(cards2, player);
            }
          }
          await player.useCard({ name: "sha" }, current, false);
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          var players = game.filterPlayer();
          if (player.hp > 1) {
            if (game.phaseNumber < game.players.length) {
              return 0;
            }
            if (player.hasUnknown()) {
              return 0;
            }
          }
          var effect = 0;
          for (var i = 0; i < players.length; i++) {
            if (players[i] != target && players[i] != player && players[i].countCards("he")) {
              effect += get.effect(target, { name: "sha" }, players[i], target);
            }
          }
          return effect;
        }
      }
    }
  },
  nsgefa: {
    enable: "chooseToUse",
    filter(event, player) {
      return player.hp <= 0;
    },
    filterCard: { suit: "club" },
    position: "hse",
    viewAs: { name: "tao" },
    prompt: "\u5C06\u4E00\u5F20\u6885\u82B1\u724C\u5F53\u6843\u4F7F\u7528",
    check(card) {
      return 15 - get.value(card);
    },
    ai: {
      skillTagFilter(player) {
        return player.countCards("hes", { suit: "club" }) > 0;
      },
      threaten: 1.5,
      save: true,
      respondTao: true
    }
  },
  nscaiyi: {
    trigger: { global: "drawAfter" },
    check(event, player) {
      if (get.attitude(player, event.player) >= 0) {
        return false;
      }
      if (get.effect(event.player, { name: "sha" }, player, player) <= 0) {
        return false;
      }
      if (get.effect(player, { name: "sha" }, event.player, player) >= 0) {
        return true;
      }
      return player.hasShan() && player.hp >= event.player.hp;
    },
    filter(event, player) {
      return player != event.player && Array.isArray(event.result) && event.result.length > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.viewCards(get.translation(trigger.player) + "\u6478\u5230\u7684\u724C", trigger.result);
      if (!event.isMine()) {
        await game.delayx();
      }
      const list = [];
      for (const card of trigger.result) {
        if (card.name == "sha") {
          list.push(card);
        }
      }
      if (list.length) {
        await player.useCard({ name: "sha" }, trigger.player);
      } else {
        await trigger.player.useCard({ name: "sha" }, player);
      }
    }
  },
  nspinmin: {
    trigger: { player: "dieBefore" },
    forced: true,
    filter(event, player) {
      return player.maxHp > 0 && event.getParent().name != "giveup";
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.hp = 1;
      player.update();
      if (_status.currentPhase == player) {
        const num = 4;
        if (!player.hasSkill("nspinmin_used") && player.maxHp < num) {
          player.gainMaxHp(true);
          player.addTempSkill("nspinmin_used");
        }
      } else {
        await player.loseMaxHp(true);
      }
    },
    subSkill: {
      used: {}
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "save")) {
            if (_status.currentPhase == player) {
              return 0;
            }
            if (target.maxHp > 1 && player != target) {
              return 0;
            }
          }
          if (get.tag(card, "recover")) {
            if (_status.currentPhase == player) {
              return 0;
            }
          }
        }
      }
    }
  },
  nsshishou: {
    trigger: { player: "loseEnd" },
    forced: true,
    filter(event, player) {
      if (_status.currentPhase != player) {
        return false;
      }
      for (var i = 0; i < event.cards.length; i++) {
        if (event.cards[i].original == "h") {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      await player.loseHp();
      await player.draw();
    },
    group: "nsshishou_use",
    subSkill: {
      use: {
        mod: {
          cardEnabled(card, player) {
            if (_status.currentPhase != player) {
              return;
            }
            if (get.cardCount(true, player) >= 4) {
              return false;
            }
          }
        }
      }
    },
    ai: {
      neg: true
    }
  },
  nsduijue: {
    trigger: { player: "phaseUseBegin" },
    direct: true,
    filter(event, player) {
      return player.countCards("h");
    },
    async content(event, trigger, player) {
      const color = {
        black: player.countCards("h", (card) => {
          return get.color(card) == "red" && get.value(card) < 8;
        }),
        red: player.countCards("h", (card) => {
          return get.color(card) == "black" && get.value(card) < 8;
        })
      };
      let result2;
      result2 = await player.chooseToDiscard(get.prompt2("nsduijue")).set("ai", function(card) {
        const num = _status.event.color[get.color(card)];
        if (_status.event.goon && num >= 1) {
          return 7 + num - get.value(card);
        }
      }).set(
        "goon",
        game.hasPlayer((current) => {
          return get.effect(current, { name: "juedou" }, player, player) > 0;
        })
      ).set("color", color).set("logSkill", "nsduijue").forResult();
      if (result2.bool) {
        player.addTempSkill("nsduijue_use", "phaseUseAfter");
        player.storage.nsduijue_use = get.color(result2.cards[0]);
      }
    },
    subSkill: {
      use: {
        enable: "phaseUse",
        viewAs: { name: "juedou" },
        usable: 2,
        filter(event, player) {
          return player.hasCard(function(card) {
            return get.color(card) != player.storage.nsduijue_use;
          }, "hs");
        },
        position: "hs",
        filterCard(card, player) {
          return get.color(card) != player.storage.nsduijue_use;
        },
        check(card) {
          return 8 - get.value(card);
        },
        ai: {
          basic: {
            order: 10
          }
        }
      }
    }
  },
  nsshuangxiong: {
    trigger: { player: "juedouBegin", target: "juedouBegin" },
    check(event, player) {
      return player.isTurnedOver();
    },
    async content(event, trigger, player) {
      await player.turnOver();
    },
    ai: { combo: "nsduijue" }
  },
  nsguanyong: {
    enable: "chooseToRespond",
    filterCard: true,
    viewAs: { name: "sha" },
    viewAsFilter(player) {
      if (!player.countCards("hs")) {
        return false;
      }
    },
    position: "hs",
    prompt: "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u6740\u6253\u51FA",
    check(card) {
      return 7 - get.value(card);
    },
    ai: {
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg !== "respond") {
          return false;
        }
        if (!player.countCards("hs")) {
          return false;
        }
      }
    }
  },
  nsjihui: {
    trigger: { global: "discardAfter" },
    filter(event, player) {
      return event.cards.length >= 3;
    },
    forced: true,
    async content(event, trigger, player) {
      player.insertPhase();
      player.storage.nsjihui_use = _status.currentPhase;
      player.addSkill("nsjihui_use");
    },
    subSkill: {
      use: {
        mark: "character",
        intro: {
          content: "\u4F7F\u7528\u724C\u53EA\u80FD\u6307\u5B9A\u81EA\u5DF1\u4E0E$\u4E3A\u76EE\u6807"
        },
        trigger: { player: "phaseAfter" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.skill == "nsjihui";
        },
        onremove: true,
        async content(event, trigger, player) {
          player.removeSkill("nsjihui_use");
        },
        mod: {
          playerEnabled(card, player, target) {
            if (player != target && player.storage.nsjihui_use != target) {
              return false;
            }
          }
        }
      }
    }
  },
  nsmouyun: {
    enable: "phaseUse",
    round: 2,
    filterTarget(card, player, target) {
      return target.isMinHp() && target != player && target.isDamaged();
    },
    async content(event, trigger, player) {
      const { target } = event;
      if (target.isDamaged()) {
        await player.discardPlayerCard(target, "hej", target.maxHp - target.hp, true);
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          return target.hp - target.maxHp;
        }
      }
    }
  },
  nscongjun: {
    forbid: ["guozhan"],
    unique: true,
    forceunique: true,
    locked: true,
    init(player) {
      if (player.storage.nscongjun_show || ![player.name1, player.name2].includes("ns_huamulan")) {
        return false;
      }
      var change = function(target) {
        if (target == player) {
          var list;
          if (_status.connectMode) {
            list = get.charactersOL(function(i) {
              return lib.character[i][0] != "male";
            });
          } else {
            list = get.gainableCharacters(function(info) {
              return info[0] == "male";
            });
          }
          var name = list.randomGet();
          target.reinit("ns_huamulan", name, "nosmooth");
          target.storage.nscongjun_show = name;
          target.addSkill("nscongjun_show");
          player._inits.remove(change);
          player.hp = player.maxHp;
          player.update();
        }
      };
      if (!player._inits) {
        player._inits = [];
      }
      player._inits.push(change);
    },
    subSkill: {
      show: {
        trigger: { global: "useCard" },
        filter(event, player) {
          return player.storage.nscongjun_show && event.card.name == "wuxie" && event.getRand() < 0.1 && player.getEnemies().includes(event.player);
        },
        direct: true,
        skillAnimation: true,
        animationColor: "thunder",
        async content(event, trigger, player) {
          await game.delay(0.5);
          player.reinit(player.storage.nscongjun_show, "ns_huamulan", "nosmooth");
          player.logSkill("nscongjun_show");
          player.removeSkill("nscongjun_show");
          player.line(trigger.player, "green");
          await trigger.player.damage(2);
        }
      }
    }
  },
  nstaiping_nh: {
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return !event.nshuanxian && player.getSubPlayers("nshuanxian").length && event.num > 0;
    },
    getIndex: (event) => event.num,
    priority: -0.1,
    async cost(event, trigger, player) {
      const left = player.storage.nshuanxian_left;
      const right = player.storage.nshuanxian_right;
      const list = [];
      let choice = 0;
      let hpleft = 0;
      let maxleft = 0;
      if (left && player.hasSkill(left)) {
        if (player.storage[left].hp < player.storage[left].maxHp) {
          list.push("\u4EE4\u5E7B\u8EAB\xB7\u5DE6\u56DE\u590D1\u70B9\u4F53\u529B");
          hpleft = player.storage[left].hp;
        }
        list.push("\u4EE4\u5E7B\u8EAB\xB7\u5DE6\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650");
        maxleft = player.storage[left].hp;
      }
      if (left && player.hasSkill(right)) {
        if (player.storage[right].hp < player.storage[right].maxHp) {
          list.push("\u4EE4\u5E7B\u8EAB\xB7\u53F3\u56DE\u590D1\u70B9\u4F53\u529B");
          if (!hpleft || player.storage[right].hp < hpleft || player.storage[right].hp == hpleft && Math.random() < 0.5) {
            choice = list.length - 1;
          }
        }
        list.push("\u4EE4\u5E7B\u8EAB\xB7\u53F3\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650");
        if (!hpleft && maxleft && choice == 0) {
          if (player.storage[right].maxHp < maxleft || player.storage[right].maxHp == maxleft && Math.random() < 0.5) {
            choice = list.length - 1;
          }
        }
      }
      if (!list.length) {
        return;
      }
      let map = {};
      for (var i = 0; i < list.length; i++) {
        map["\u9009\u9879" + get.cnNumber(i + 1, true)] = list[i];
      }
      const result2 = await player.chooseControlList(list, () => get.event().choice).set("prompt", get.prompt(event.skill)).set("choice", choice).forResult();
      event.result = {
        bool: result2.control != "cancel2",
        cost_data: {
          control: result2.control,
          map
        }
      };
    },
    async content(event, trigger, player) {
      const {
        cost_data: { control, map }
      } = event;
      const left = player.storage.nshuanxian_left;
      const right = player.storage.nshuanxian_right;
      switch (map[control]) {
        case "\u4EE4\u5E7B\u8EAB\xB7\u5DE6\u56DE\u590D1\u70B9\u4F53\u529B":
          player.storage[left].hp++;
          break;
        case "\u4EE4\u5E7B\u8EAB\xB7\u5DE6\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650":
          player.storage[left].maxHp++;
          break;
        case "\u4EE4\u5E7B\u8EAB\xB7\u53F3\u56DE\u590D1\u70B9\u4F53\u529B":
          player.storage[right].hp++;
          break;
        case "\u4EE4\u5E7B\u8EAB\xB7\u53F3\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650":
          player.storage[right].maxHp++;
          break;
      }
      game.log(player, map[control].replace(/一/, "\u4E86\u4E00"));
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      combo: "nshuanxian"
    }
  },
  nsshoudao: {
    group: ["nsshoudao_gain", "nsshoudao_die"],
    subSkill: {
      gain: {
        trigger: { player: "subPlayerDie" },
        forced: true,
        filter(event, player) {
          const left = player.storage.nshuanxian_left;
          if (left && player.hasSkill(left)) {
            return false;
          }
          const right = player.storage.nshuanxian_right;
          if (right && player.hasSkill(right)) {
            return false;
          }
          if (!player.storage.nshuanxian_damage) {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          await player.addSkills(["releiji", "guidao"]);
        }
      },
      die: {
        trigger: { player: "die" },
        filter(event, player) {
          if (!game.hasPlayer((current) => player != current && player != event.source)) {
            return false;
          }
          const left = player.storage.nshuanxian_left;
          if (left && player.hasSkill(left)) {
            return true;
          }
          const right = player.storage.nshuanxian_right;
          if (right && player.hasSkill(right)) {
            return true;
          }
          return false;
        },
        skillAnimation: true,
        animationColor: "wood",
        forceDie: true,
        async cost(event, trigger, player) {
          const { source } = trigger;
          let str;
          const left = player.storage.nshuanxian_left;
          const right = player.storage.nshuanxian_right;
          if (left && player.hasSkill(left) && right && player.hasSkill(right)) {
            str = "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u3010\u96F7\u51FB\u3011\u548C\u3010\u9B3C\u9053\u3011";
          } else {
            str = "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u3010\u96F7\u51FB\u3011\u6216\u3010\u9B3C\u9053\u3011";
          }
          if (source) {
            str += "\uFF08" + get.translation(source) + "\u9664\u5916\uFF09";
          }
          event.result = await player.chooseTarget(
            (card, player2, target) => {
              return target != player2 && target != _status.event.source;
            },
            get.prompt(event.name.slice(0, -5))
          ).set("ai", (target) => {
            if (target.hasSkill("releiji")) {
              return 0;
            }
            return get.attitude(get.player(), target);
          }).set("source", source).set("prompt2", str).set("forceDie", true).forResult();
        },
        async content(event, trigger, player) {
          const {
            targets: [target]
          } = event;
          const left = player.storage.nshuanxian_left;
          const right = player.storage.nshuanxian_right;
          if (left && player.hasSkill(left) && right && player.hasSkill(right)) {
            await target.addSkills(["releiji", "guidao"]);
          } else {
            const { control } = await player.chooseControl("releiji", "guidao").set("prompt", `\u4EE4${get.translation(target)}\u83B7\u5F97\u4E00\u9879\u6280\u80FD`).forResult();
            await target.addSkills(control);
          }
        }
      }
    },
    ai: { combo: "nshuanxian" }
  },
  nshuanxian: {
    trigger: { global: "gameStart", player: "enterGame" },
    forced: true,
    nosub: true,
    unique: true,
    group: ["nshuanxian_left", "nshuanxian_right", "nshuanxian_damage", "nshuanxian_swap", "nshuanxian_draw"],
    async content(event, trigger, player) {
      player.storage.nshuanxian_right = player.addSubPlayer({
        name: "ns_nanhua_right",
        skills: ["nshuanxian_left", "nshuanxian_draw", "nshuanxian_swap"],
        hp: 2,
        maxHp: 2,
        hs: get.cards(2),
        skill: "nshuanxian",
        intro: "\u4F60\u7684\u672C\u4F53\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u5207\u6362\u81F3\u6B64\u968F\u4ECE\u5E76\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\uFF1B\u82E5\u4F60\u7684\u4E0A\u5BB6\u4E0E\u4E0B\u5BB6\u4E0D\u540C\uFF0C\u5728\u4F60\u7684\u4E0B\u5BB6\u7684\u51C6\u5907\u9636\u6BB5\uFF0C\u5207\u6362\u81F3\u6B64\u968F\u4ECE",
        intro2: "\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u5207\u6362\u56DE\u672C\u4F53",
        onremove(player2) {
          delete player2.storage.nshuanxian_right;
        }
      });
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (!target.hasFriend()) {
              return;
            }
            if (target.hp <= 2) {
              return;
            }
            if (!target.storage.nshuanxian_damage) {
              if (get.attitude(player, target) < 0 || get.tag(card, "multineg")) {
                return [0, 1];
              }
              return [1, 1];
            }
          }
        }
      }
    },
    subSkill: {
      chosen: {},
      leftdist: {
        mod: {
          globalFrom(from, to, distance) {
          },
          globalTo(from, to, distance) {
          }
        }
      },
      rightdist: {
        mod: {
          globalFrom(from, to, distance) {
          },
          globalTo(from, to, distance) {
          }
        }
      },
      swap: {
        trigger: { global: "phaseBegin" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.player != player;
        },
        priority: 20,
        async content(event, trigger, player) {
          const { step, source, target, targets, card, cards: cards2, skill, forced, num } = event;
          const next = player.getNext();
          const prev = player.getPrevious();
          const left = player.storage.nshuanxian_left;
          const right = player.storage.nshuanxian_right;
          if (prev == next || trigger.player != next && trigger.player != prev) {
            if (player.hasSkill("subplayer")) {
              player.exitSubPlayer();
            }
          } else if (prev == trigger.player && player.name != left && left) {
            if (!player.hasSkill("subplayer")) {
              player.callSubPlayer(left);
            } else {
              player.toggleSubPlayer(left);
            }
          } else if (next == trigger.player && player.name != right && right) {
            if (!player.hasSkill("subplayer")) {
              player.callSubPlayer(right);
            } else {
              player.toggleSubPlayer(right);
            }
          }
        }
      },
      damage: {
        trigger: { player: "damageEnd" },
        forced: true,
        filter(event, player) {
          return !player.storage.nshuanxian_damage;
        },
        async content(event, trigger, player) {
          player.storage.nshuanxian_damage = true;
          player.storage.nshuanxian_left = player.addSubPlayer({
            name: "ns_nanhua_left",
            skills: ["nshuanxian_middle", "nshuanxian_draw", "nshuanxian_swap"],
            hp: 2,
            maxHp: 2,
            hs: get.cards(2),
            skill: "nshuanxian",
            intro: "\u4F60\u7684\u672C\u4F53\u56DE\u5408\u5F00\u59CB\u524D\uFF0C\u5207\u6362\u81F3\u6B64\u968F\u4ECE\u5E76\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\uFF1B\u82E5\u4F60\u7684\u4E0A\u5BB6\u4E0E\u4E0B\u5BB6\u4E0D\u540C\uFF0C\u5728\u4F60\u7684\u4E0A\u5BB6\u7684\u51C6\u5907\u9636\u6BB5\uFF0C\u5207\u6362\u81F3\u6B64\u968F\u4ECE",
            intro2: "\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u5207\u6362\u56DE\u672C\u4F53",
            onremove(player2) {
              delete player2.storage.nshuanxian_left;
            }
          });
          trigger.nshuanxian = true;
        }
      },
      draw: {
        trigger: { player: "phaseDrawBegin" },
        silent: true,
        filter(event) {
          return event.num > 0;
        },
        async content(event, trigger, player) {
          trigger.num--;
        }
      },
      left: {
        trigger: { player: "phaseBefore" },
        forced: true,
        popup: false,
        priority: 40,
        filter(event, player) {
          if (event.skill == "nshuanxian_middle") {
            return false;
          }
          if (event.skill == "nshuanxian_right") {
            return false;
          }
          var left = player.storage.nshuanxian_left;
          if (player.hasSkill("subplayer")) {
            if (!left) {
              return player.name == player.storage.nshuanxian_right;
            }
            return player.storage.subplayer.skills.includes(left);
          } else {
            if (!left) {
              return false;
            }
            return player.hasSkill(left);
          }
        },
        async content(event, trigger, player) {
          if (player.hasSkill("subplayer")) {
            var left = player.storage.nshuanxian_left;
            if (left && player.storage.subplayer.skills.includes(left)) {
              player.toggleSubPlayer(player.storage.nshuanxian_left);
            } else {
              player.exitSubPlayer();
            }
          } else {
            player.callSubPlayer(player.storage.nshuanxian_left);
          }
        }
      },
      middle: {
        trigger: { player: ["phaseAfter", "phaseCancelled"] },
        forced: true,
        popup: false,
        priority: -40,
        filter(event, player) {
          if (player.hasSkill("nshuanxian_chosen")) {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          await player.exitSubPlayer();
          player.insertPhase(null, true);
        }
      },
      right: {
        trigger: { player: ["phaseAfter", "phaseCancelled"] },
        forced: true,
        popup: false,
        priority: -40,
        filter(event, player) {
          if (player.hasSkill("nshuanxian_chosen")) {
            return false;
          }
          if (player.hasSkill("subplayer")) {
            return false;
          }
          var right = player.storage.nshuanxian_right;
          if (!right) {
            return false;
          }
          return player.hasSkill(right);
        },
        async content(event, trigger, player) {
          player.callSubPlayer(player.storage.nshuanxian_right);
          player.insertPhase(null, true);
          player.addTempSkill("nshuanxian_chosen", ["phaseBegin", "phaseCancelled"]);
        }
      },
      end: {
        trigger: { player: ["phaseAfter", "phaseCancelled"] },
        forced: true,
        popup: false,
        priority: -40,
        filter(event, player) {
          if (player.hasSkill("nshuanxian_chosen")) {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          if (player.hasSkill("subplayer")) {
            player.exitSubPlayer();
          }
        },
        // 理论上我可以不改，但我不想格式化后还得正则替换，于是交给GPT-5 mini了，因为免费
        async content_old(event, trigger, player) {
          let result2;
          const controls = ["\u672C\u4F53"];
          const left = player.storage.nshuanxian_left;
          const right = player.storage.nshuanxian_right;
          if (player.hasSkill("subplayer")) {
            if (player.storage.subplayer.skills.includes(left)) {
              controls.unshift("\u5E7B\u8EAB\xB7\u5DE6");
            }
            if (player.storage.subplayer.skills.includes(right)) {
              controls.push("\u5E7B\u8EAB\xB7\u53F3");
            }
          } else {
            if (player.hasSkill(left)) {
              controls.unshift("\u5E7B\u8EAB\xB7\u5DE6");
            }
            if (player.hasSkill(right)) {
              controls.push("\u5E7B\u8EAB\xB7\u53F3");
            }
          }
          if (controls.length > 1) {
            result2 = await player.chooseControl(controls).set("prompt", "\u9009\u62E9\u4E00\u4E2A\u5F62\u6001\u76F4\u5230\u4E0B\u4E00\u56DE\u5408\u5F00\u59CB").set("ai", () => Math.floor(Math.random() * _status.event.num)).set("num", controls.length).forResult();
          } else {
            return;
          }
          switch (result2.control) {
            case "\u5E7B\u8EAB\xB7\u5DE6": {
              if (!player.hasSkill("subplayer")) {
                player.callSubPlayer(player.storage.nshuanxian_left);
              } else {
                player.toggleSubPlayer(player.storage.nshuanxian_left);
              }
              break;
            }
            case "\u5E7B\u8EAB\xB7\u53F3": {
              if (!player.hasSkill("subplayer")) {
                player.callSubPlayer(player.storage.nshuanxian_right);
              }
              break;
            }
            default: {
              if (player.hasSkill("subplayer")) {
                player.exitSubPlayer();
              }
              break;
            }
          }
          player.addTempSkill("nshuanxian_chosen", "phaseBegin");
        }
      }
    }
  },
  nsnongquan: {
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h") == 1 && player.canUse("wuzhong", player);
    },
    direct: true,
    delay: 0,
    async content(event, trigger, player) {
      player.useCard({ name: "wuzhong" }, player.getCards("h"), player, "nsnongquan");
    },
    ai: {
      order: 10,
      result: {
        player(player, target) {
          return 10 - get.value(player.getCards("h")[0]);
        }
      }
    }
  },
  nsdufu: {
    trigger: { source: "damageBefore" },
    check(event, player) {
      return event.player.hasSkillTag("maixie");
    },
    direct: true,
    async content(event, trigger, player) {
      var _a;
      let result2;
      result2 = await player.chooseTarget(get.prompt2("nsdufu"), (card, player2, target) => {
        return target != player2;
      }).set("ai", (target) => {
        if (_status.event.bool) {
          return -get.attitude(_status.event.player, target);
        }
        return 0;
      }).set("bool", trigger.player.hasSkillTag("maixie_defend")).forResult();
      if (result2.bool && ((_a = result2.targets) == null ? void 0 : _a.length)) {
        player.logSkill("nsdufu", result2.targets);
        trigger.source = result2.targets[0];
      }
    }
  },
  liangji: {
    audio: ["liangji", 2],
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && !target.hasSkill("liangji_1");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result2 = await player.chooseCard("h", "\u73AF\u8BA1\uFF1A\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E" + get.translation(target) + "\u7684\u6B66\u5C06\u724C\u4E0A", true).set("ai", function(card) {
        if (get.attitude(_status.event.player, _status.event.getParent().player) > 0) {
          return 7 - get.value(card);
        }
        return -get.value(card);
      }).forResult();
      if (result2.bool) {
        player.$give(result2.cards, target);
        await player.lose(result2.cards, ui.special);
        target.storage.liangji_1 = result2.cards;
        target.storage.liangji_1_source = target;
        target.syncStorage("liangji_1");
        target.addSkill("liangji_1");
      }
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          if (get.attitude(player, target) > 0) {
            return Math.sqrt(target.countCards("he"));
          }
          return 0;
        },
        player: 1
      }
    },
    subSkill: {
      1: {
        trigger: {
          player: "phaseDrawBegin"
        },
        forced: true,
        mark: true,
        intro: {
          content: "cards"
        },
        async content(event, trigger, player) {
          const cards2 = player.storage.liangji_1;
          if (cards2) {
            await player.gain(cards2, "gain2");
          }
          player.storage.liangji_1 = 0;
          if (player.sex == "male") {
            player.addTempSkill("wushuang");
          }
          if (player.sex == "female") {
            player.addTempSkill("lijian");
          }
          player.removeSkill("liangji_1");
        },
        sub: true
      }
    }
  },
  jugong: {
    audio: ["jingong", 2],
    trigger: {
      global: "damageEnd"
    },
    usable: 1,
    frequent: true,
    marktext: "\u529F",
    init(player) {
      player.storage.jugong = [];
    },
    filter(event, player) {
      return event.card && (event.card.name == "sha" || event.card.name == "juedou") && event.notLink() && _status.currentPhase != player;
    },
    async content(event, trigger, player) {
      await player.draw();
      if (!player.countCards("h")) return;
      const result2 = await player.chooseCard("\u5C06" + get.cnNumber(1) + "\u5F20\u624B\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201D\u529F\u201D", 1, true).forResult();
      if (result2.cards && result2.cards.length) {
        await player.lose(result2.cards, ui.special);
        player.storage.jugong = player.storage.jugong.concat(result2.cards);
        player.syncStorage("jugong");
        player.markSkill("jugong");
        game.log(player, "\u5C06", result2.cards, "\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201D\u529F\u201D");
      }
    },
    intro: {
      content: "cards"
    },
    group: "jugong_1",
    subSkill: {
      1: {
        trigger: {
          player: "damageBegin"
        },
        filter(event, player) {
          return player.storage.jugong.length > 1;
        },
        async content(event, trigger, player) {
          let result2;
          result2 = await player.chooseCardButton("\u79FB\u53BB\u4E24\u5F20\u201C\u529F\u201D", 2, player.storage.jugong, true).forResult();
          if (event.directresult || result2.bool) {
            player.logSkill("jugong");
            const links = event.directresult || result2.links;
            for (const link of links) {
              player.storage.jugong.remove(link);
            }
            player.syncStorage("jugong");
            if (!player.storage.jugong.length) {
              player.unmarkSkill("jugong");
            } else {
              player.markSkill("jugong");
            }
            player.$throw(links);
            game.log(player, "\u88AB\u79FB\u53BB\u4E86", links);
            for (const link of links) {
              ui.discardPile.appendChild(link);
            }
          }
          trigger.cancel();
        },
        sub: true
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (!target.hasFriend()) {
              return;
            }
            if (target.hp >= 4) {
              return [0.5, get.tag(card, "damage") * 2];
            }
            if (!target.hasSkill("paiyi") && target.hp > 1) {
              return [0.5, get.tag(card, "damage") * 1.5];
            }
            if (target.hp == 3) {
              return [0.5, get.tag(card, "damage") * 0.2];
            }
            if (target.hp == 2) {
              return [0.1, get.tag(card, "damage") * 0.1];
            }
          }
        }
      }
    }
  },
  chengmou: {
    audio: ["moucheng", 2],
    trigger: {
      player: "phaseDrawBegin"
    },
    frequent: true,
    filter(event, player) {
      return player.storage.jugong.length > 0;
    },
    async content(event, trigger, player) {
      if (player.storage.jugong.length > 2) {
        await player.loseHp();
      }
      const cards2 = player.storage.jugong;
      if (cards2) {
        await player.gain(cards2, "gain2");
      }
      player.storage.jugong = [];
      trigger.cancel();
    },
    ai: {
      combo: "jugong"
    }
  },
  nsxinsheng: {
    trigger: { source: "damageEnd" },
    frequent: true,
    filter(event, player) {
      return player.isHealthy();
    },
    async content(event, trigger, player) {
      player.gainMaxHp(trigger.num, true);
      player.draw(trigger.num);
    }
  },
  nsdunxing: {
    trigger: { player: "damageBefore" },
    filter(event, player) {
      return player.isDamaged();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.loseMaxHp(trigger.num, true);
      player.draw(trigger.num);
    }
  },
  tiangong: {
    group: ["tiangong2"],
    trigger: { player: "damageBefore" },
    filter(event) {
      if (event.nature == "thunder") {
        return true;
      }
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (card.name == "tiesuo") {
            return 0.1;
          }
          if (get.tag(card, "thunderDamage")) {
            return "zeroplayertarget";
          }
        }
      },
      threaten: 0.5
    }
  },
  tiangong2: {
    trigger: { source: "damageAfter" },
    sourceSkill: "tiangong",
    filter(event) {
      if (event.nature == "thunder") {
        return true;
      }
    },
    forced: true,
    popup: false,
    priority: 1,
    async content(event, trigger, player) {
      player.draw();
    }
  },
  nsdingzhou: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && target.countCards("hej") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result2;
      let cards2 = target.getCards("hej");
      if (get.isLuckyStar(player)) {
        const cardx = ui.cardPile.firstChild;
        if (cardx) {
          const color = get.color(cardx);
          const cardsx = cards2.filter((i) => get.color(i) == color);
          if (cardsx.length > 0) {
            cards2 = cardsx;
          }
        }
      }
      const card = cards2.randomGet();
      event.card = card;
      await player.gain(card, target, "giveAuto", "bySelf");
      result2 = await player.draw().forResult();
      if (Array.isArray(result2 == null ? void 0 : result2.cards) && get.color(card) != get.color(result2.cards[0])) {
        await player.loseHp();
      }
    },
    ai: {
      order: 7,
      result: { target: -1 }
    }
  },
  //比原版更令人难以吐槽的神孙权
  junkyuheng: {
    audio: "yuheng",
    trigger: { player: "phaseBegin" },
    forced: true,
    keepSkill: true,
    filter(event, player) {
      return player.hasCard(function(card) {
        return lib.filter.cardDiscardable(card, player, "junkyuheng");
      }, "he");
    },
    async content(event, trigger, player) {
      let result2;
      const suits = /* @__PURE__ */ new Set();
      for (const card of player.iterableGetCards("he")) {
        const suit = get.suit(card, player);
        suits.add(suit);
      }
      const num = suits.size;
      result2 = await player.chooseToDiscard({
        forced: true,
        position: "he",
        complexCard: true,
        selectCard: [1, num],
        filterCard(card, player2) {
          if (!ui.selected.cards.length) {
            return true;
          }
          const suit = get.suit(card, player2);
          for (const selectedCard of ui.selected.cards) {
            if (get.suit(selectedCard, player2) == suit) {
              return false;
            }
          }
          return true;
        },
        ai(card) {
          if (!player.hasValueTarget(card)) {
            return 5;
          }
          return 5 - get.value(card);
        }
      }).forResult();
      if (result2.bool) {
        const skills2 = lib.skill.junkyuheng.derivation.randomGets(result2.cards.length);
        await player.addAdditionalSkills("junkyuheng", skills2, true);
      }
    },
    group: "junkyuheng_remove",
    derivation: ["olbingyi", "shenxing", "xiashu", "old_anxu", "rezhiheng", "xinanguo", "lanjiang", "xinfu_guanwei", "dimeng", "xindiaodu", "xingxue", "jiexun", "olhongyuan", "xinfu_youdi", "bizheng"],
    subSkill: {
      remove: {
        audio: "yuheng",
        trigger: { player: "phaseEnd" },
        forced: true,
        filter(event, player) {
          return player.additionalSkills.junkyuheng && player.additionalSkills.junkyuheng.length > 0;
        },
        async content(event, trigger, player) {
          const skillslength = player.additionalSkills.junkyuheng.length;
          await player.removeAdditionalSkills("junkyuheng");
          await player.draw(skillslength);
        }
      }
    }
  },
  junkdili: {
    audio: "dili",
    trigger: { player: "changeSkillsAfter" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "wood",
    filter(event, player) {
      if (!event.addSkill.length) {
        return false;
      }
      var skills2 = player.getSkills(null, false, false).filter(function(i) {
        var info = get.info(i);
        return info && !info.charlotte;
      });
      return skills2.length > player.maxHp;
    },
    async content(event, trigger, player) {
      let result2;
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      const skills2 = player.getSkills(null, false, false).filter((skill) => {
        if (skill === "junkdili") {
          return false;
        }
        const info = get.info(skill);
        return info && !info.charlotte;
      });
      result2 = await player.chooseButton(["\u8BF7\u9009\u62E9\u5931\u53BB\u4EFB\u610F\u4E2A\u6280\u80FD", [skills2, "skill"]]).set("forced", true).set("selectButton", [1, skills2.length]).set("skills", skills2).set("ai", (button) => {
        const skill = button.link;
        const skillList = _status.event.skills.slice(0);
        skillList.removeArray(["xinanguo", "lanjiang", "rezhiheng", "junkyuheng"]);
        switch (ui.selected.buttons.length) {
          case 0: {
            if (skillList.includes(skill)) {
              return 2;
            }
            if (skill === "junkyuheng") {
              return 1;
            }
            return Math.random();
          }
          case 1: {
            if (skillList.length < 2) {
              return 0;
            }
            if (skillList.includes(skill)) {
              return 2;
            }
            if (skill === "junkyuheng") {
              return 1;
            }
            return 0;
          }
          case 2: {
            if (skillList.includes(skill)) {
              return 2;
            }
            if (skill === "junkyuheng") {
              return 1;
            }
            return 0;
          }
          default: {
            return 0;
          }
        }
      }).forResult();
      let removeCount = skills2.length;
      if (result2.bool) {
        const removedSkills = result2.links.slice(0);
        removeCount = removedSkills.length;
        await player.removeSkills(removedSkills);
      }
      const derivation = lib.skill.junkdili.derivation;
      const list = derivation.slice(0, Math.min(removeCount, derivation.length));
      await player.addSkills(list);
    },
    ai: {
      combo: "junkyuheng"
    },
    derivation: ["junkshengzhi", "junkquandao", "junkchigang"]
  },
  junkshengzhi: {
    audio: "dili_shengzhi",
    trigger: { player: ["logSkill", "useSkillAfter"] },
    forced: true,
    filter(event, player) {
      if (event.type != "player") {
        return false;
      }
      var skill = get.sourceSkillFor(event);
      if (get.is.locked(skill)) {
        return false;
      }
      var info = get.info(skill);
      return !info.charlotte;
    },
    async content(event, trigger, player) {
      player.addTempSkill("junkshengzhi_effect");
    },
    subSkill: {
      effect: {
        mod: {
          cardUsable: () => Infinity,
          targetInRange: () => true
        },
        trigger: { player: "useCard1" },
        forced: true,
        charlotte: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card;
            const name = trigger.card.name;
            if (typeof stat[name] == "number") {
              stat[name]--;
            }
          }
        },
        mark: true,
        intro: { content: "\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236" }
      }
    }
  },
  junkquandao: {
    audio: "dili_quandao",
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      return event.card.name == "sha" || get.type(event.card, null, false) == "trick";
    },
    async content(event, trigger, player) {
      const cards1 = player.getCards("h", (card) => get.name(card) === "sha"), cards2 = player.getCards("h", (card) => get.type(card) === "trick");
      if (cards1.length !== cards2.length) {
        const num = cards1.length - cards2.length, cards3 = num > 0 ? cards1 : cards2;
        let i = 0;
        cards3.forEach((card) => {
          if (i < Math.abs(num) && lib.filter.cardDiscardable(card, player, "junkquandao")) {
            i++;
          }
        });
        if (i > 0) {
          await player.chooseToDiscard(i, true, `\u6743\u9053\uFF1A\u8BF7\u5F03\u7F6E${get.cnNumber(i)}\u5F20${num > 0 ? "\u6740" : "\u666E\u901A\u9526\u56CA\u724C"}`, num > 0 ? (card) => get.name(card) === "sha" : (card) => get.type(card) === "trick");
        }
      }
      await player.draw();
    }
  },
  junkchigang: {
    audio: "dili_chigang",
    trigger: { player: "phaseChange" },
    forced: true,
    zhuanhuanji: true,
    mark: true,
    marktext: "\u262F",
    filter(event, player) {
      return event.phaseList[event.num].indexOf("phaseJudge") != -1;
    },
    async content(event, trigger, player) {
      player.changeZhuanhuanji(event.name);
      let phase = player.storage.junkchigang ? "phaseDraw" : "phaseUse";
      trigger.phaseList[trigger.num] = `${phase}|${event.name}`;
      game.delayx();
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.type(card) == "delay") {
            return "zeroplayertarget";
          }
        }
      }
    },
    intro: {
      content(storage) {
        return "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u53D6\u6D88\u6B64\u9636\u6BB5\u3002\u7136\u540E\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684" + (storage ? "\u51FA\u724C\u9636\u6BB5" : "\u6478\u724C\u9636\u6BB5") + "\u3002";
      }
    }
  },
  nsmanzhi: {
    audio: "dcmanzhi",
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    direct: true,
    filter(event, player) {
      var nums = [];
      game.countPlayer((current) => {
        nums.add(current.hp);
        nums.add(current.maxHp);
        nums.add(current.countCards("h"));
        nums.add(current.countCards("e"));
        nums.add(current.countCards("j"));
      });
      for (var a of nums) {
        for (var b of nums) {
          if (0.5 * a * a + 2.5 * b - game.roundNumber == game.countPlayer()) {
            return true;
          }
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const nums = [];
      game.countPlayer((current) => {
        nums.add(current.hp);
        nums.add(current.maxHp);
        nums.add(current.countCards("h"));
        nums.add(current.countCards("e"));
        nums.add(current.countCards("j"));
      });
      nums.sort((a2, b2) => a2 - b2);
      const roundNumber = game.roundNumber;
      const playerCount = game.countPlayer();
      let a = null;
      let b = null;
      let goon = false;
      for (const valueA of nums) {
        for (const valueB of nums) {
          if (0.5 * valueA * valueA + 2.5 * valueB - roundNumber == playerCount) {
            a = valueA;
            b = valueB;
            goon = true;
            break;
          }
        }
        if (goon) {
          break;
        }
      }
      const result2 = await player.chooseButton(2, [
        "\u86EE\u667A\uFF1A\u8BF7\u9009\u62E9\u8BA9\u4E0B\u5217\u7B49\u5F0F\u6210\u7ACB\u7684A\u4E0EB\u7684\u503C",
        '<div class="text center">\u76EE\u6807\u7B49\u5F0F</div>',
        `0.5 \xD7 A<sup>2</sup> + 2.5 \xD7 B - ${roundNumber} = ${playerCount}`,
        '<div class="text center">A\u7684\u53EF\u9009\u503C</div>',
        [
          nums.map((i) => {
            return [`A|${i}`, i == a ? `<span class="yellowtext">${i}</span>` : i];
          }),
          "tdnodes"
        ],
        '<div class="text center">B\u7684\u53EF\u9009\u503C</div>',
        [
          nums.map((i) => {
            return [`B|${i}`, i == b ? `<span class="yellowtext">${i}</span>` : i];
          }),
          "tdnodes"
        ]
      ]).set("filterButton", (button) => {
        if (!ui.selected.buttons.length) {
          return true;
        }
        return button.link[0] != ui.selected.buttons[0].link[0];
      }).set("filterOk", () => {
        if (ui.selected.buttons.length != 2) {
          return false;
        }
        let selectedA;
        let selectedB;
        for (const selected of ui.selected.buttons) {
          if (selected.link[0] == "A") {
            selectedA = parseInt(selected.link.slice(2));
          } else {
            selectedB = parseInt(selected.link.slice(2));
          }
        }
        return 0.5 * selectedA * selectedA + 2.5 * selectedB - roundNumber == playerCount;
      }).set("choice", [a, b]).set("ai", (button) => {
        const choice = _status.event.choice;
        if (button.link == `A|${choice[0]}` || button.link == `B|${choice[1]}`) {
          return 1;
        }
        return 0;
      }).forResult();
      if (result2.bool) {
        let selectedA;
        let selectedB;
        for (const link of result2.links) {
          if (link[0] == "A") {
            selectedA = parseInt(link.slice(2));
          } else {
            selectedB = parseInt(link.slice(2));
          }
        }
        const equals = `0.5\xD7${selectedA}<sup>2</sup>+2.5\xD7${selectedB}-${roundNumber}=${playerCount}`;
        player.logSkill("nsmanzhi");
        player.chat(equals);
        game.log(player, "\u7684\u8BA1\u7B97\u7ED3\u679C\u4E3A", equals);
        await player.draw(playerCount);
      }
    }
  },
  //DIY\u6C60\uFF1A\u9EC4\u76D6\uFF08\u7BA1\u7406\u5458\u7070\u5EA6\uFF09
  diy_tianrou: {
    enable: "phaseUse",
    selectTarget: 1,
    filterTarget(card, player, target) {
      return target !== player && target.isIn() && !target.hasSkill("diy_tianrou_dying");
    },
    prompt: "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4F60\u6478\u4E24\u5F20\u724C",
    async content(event, trigger, player) {
      const { target } = event;
      player.logSkill("diy_tianrou", target);
      const loseEvent = target.loseHp(1);
      await loseEvent;
      if (loseEvent._dyinged && target.isIn()) {
        target.addTempSkill("diy_tianrou_dying", "roundStart");
      }
      if (player.isIn()) {
        await player.draw(2);
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (target.hp === 1) {
            return 6;
          }
          return -get.attitude(player, target);
        }
      }
    }
  },
  diy_tianrou_dying: {
    mark: true,
    intro: {
      content: "\u672C\u8F6E\u4E0D\u80FD\u518D\u6210\u4E3A\u3016\u751C\u8089\u3017\u7684\u76EE\u6807"
    }
  },
};
const translates = {
  ns_zuoci: "\u5DE6\u6148",
  ns_wangyun: "\u738B\u5141",
  ns_lvzhi: "\u5415\u540E",
  ns_nanhua: "\u5357\u534E",
  ns_nanhua_left: "\u5E7B\u8EAB\xB7\u5DE6",
  ns_nanhua_right: "\u5E7B\u8EAB\xB7\u53F3",
  ns_huamulan: "SP\u82B1\u6728\u5170",
  ns_huamulan_prefix: "SP",
  ns_huangzu: "\u9EC4\u7956",
  ns_yanliang: "\u989C\u826F",
  ns_wenchou: "\u6587\u4E11",
  ns_jinke: "\u8346\u8F72",
  ns_caocao: "\u66F9\u64CD",
  ns_zhugeliang: "\u8BF8\u845B\u4EAE",
  ns_wangyue: "\u738B\u8D8A",
  ns_yuji: "\u4E8E\u5409",
  ns_caocaosp: "SP\u66F9\u64CD",
  ns_caocaosp_prefix: "SP",
  ns_xinxianying: "\u8F9B\u5BAA\u82F1",
  ns_sunjian: "\u5B59\u575A",
  ns_simazhao: "\u53F8\u9A6C\u662D",
  ns_guanlu: "\u7BA1\u8F82",
  ns_duangui: "\u6BB5\u73EA",
  ns_shenpei: "\u5BA1\u914D",
  ns_zhangbao: "\u5F20\u5B9D",
  ns_masu: "\u9A6C\u8C21",
  ns_zhangxiu: "\u5F20\u7EE3",
  ns_lvmeng: "\u5415\u8499",
  ns_yujisp: "\u4E8E\u5409",
  ns_yangyi: "\u6768\u4EEA",
  ns_liuzhang: "\u5218\u748B",
  ns_xinnanhua: "\u5357\u534E\u8001\u4ED9",
  ns_luyusheng: "\u9646\u90C1\u751F",
  huan_noname: "\u5E7B\u5C0F\u65E0",
  huan_noname_prefix: "\u5E7B",
  noname_gongchuang: "\u5171\u521B",
  noname_gongchuang_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u6240\u6709\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\uFF1A1.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF1B2.\u4EE4\u4F60\u83B7\u5F972\u679A\u201C\u6F0F\u6D1E\u201D\uFF08\u81F3\u591A24\u679A\uFF09\u3002\u7136\u540E\u4F60\u4EA4\u7ED9\u4EFB\u610F\u540D\u89D2\u8272\u81F3\u591A\u56DB\u5F20\u724C\uFF0C\u82E5\u724C\u6570\u4E0D\u5C0F\u4E8E2/4\uFF0C\u672C\u56DE\u5408\u4F60\u4F7F\u7528\u724C\u65F6\u4E0D\u53EF\u88AB\u54CD\u5E94/\u6478\u4E00\u5F20\u724C\u3002",
  huan_duocai: "\u591A\u5F69",
  huan_duocai_info: `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5F03\u7F6E4\u679A\u201C\u6F0F\u6D1E\u201D\uFF0C\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u4E2A\u6280\u80FD\uFF0C\u5176\u8BE5\u6280\u80FD\u5931\u6548\uFF0C\u6548\u679C\u76F4\u81F3\u5176\u4E0B\u56DE\u5408\u7ED3\u675F\u3002\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E1\u679A\u201C\u6F0F\u6D1E\u201D\u53D6\u6D88\u4E4B\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u89C6\u4E3A\u5BF9\u4F24\u5BB3\u6765\u6E90\u53D1\u52A8\u4E00\u6B21${get.poptip("noname_gongchuang")}\u3002`,
  noname: "\u5C0F\u65E0",
  noname_zhuyuan: "\u795D\u613F",
  noname_zhuyuan_info: "\u2460\u6BCF\u56DE\u5408\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u56DB\u5F20\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u4E0E\u5176\u83B7\u5F97\u6280\u80FD\u3016\u94C1\u9A91\u3017\u548C\u3016\u6FC0\u6602\u3017\u81F3\u5404\u81EA\u7684\u56DE\u5408\u7ED3\u675F\u3002\u2461\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u4E8E\u5F53\u524D\u56DE\u5408\u5185\uFF1A\u672A\u53D1\u52A8\u8FC7\u3016\u795D\u613F\u3017\uFF0C\u5219\u4F60\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\uFF1B\u53D1\u52A8\u8FC7\u3016\u795D\u613F\u3017\uFF0C\u5219\u4F60\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002",
  noname_duocai: "\u591A\u5F69",
  noname_duocai_info: "\u5176\u4ED6\u89D2\u8272\u7684\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E4B\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u6570\uFF1A\u5927\u4E8E2\uFF0C\u4F60\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\uFF1B\u7B49\u4E8E2\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u5C0F\u4E8E2\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  ns_huangchengyan: "\u9EC4\u627F\u5F66",
  nslongyue: "\u9F99\u5CB3",
  nslongyue_info: "\u5F53\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u9526\u56CA\u724C\u65F6\uFF0C\u82E5\u6B64\u724C\u662F\u5176\u672C\u56DE\u5408\u5185\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\uFF0C\u5219\u4F60\u53EF\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002",
  nszhenyin: "\u9635\u5F15",
  nszhenyin_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u6253\u51FA\u4E00\u5F20\u624B\u724C\u4EE3\u66FF\u4E4B\u3002",
  ns_sunchensunjun: "\u5B59\u7D9D\u5B59\u5CFB",
  nsxianhai: "\u9669\u5BB3",
  nsxianhai_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E8E\u56DE\u5408\u5185\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u5176\u6B64\u56DE\u5408\u5185\u9020\u6210\u8FC7\u7684\u4F24\u5BB3\u603B\u548C\u5927\u4E8E\u4F60\u4E0A\u4E00\u56DE\u5408\u5185\u9020\u6210\u7684\u4F24\u5BB3\u603B\u548C\uFF0C\u5219\u4F60\u53EF\u4EE5\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4EE4\u5176\u5E9F\u9664\u4E00\u79CD\u88C5\u5907\u680F\u5E76\u5F03\u7F6E\u624B\u724C\u4E2D\u6240\u6709\u7684\u3010\u95EA\u3011\u3002\u82E5\u3016\u5174\u9EDC\u3017\u5DF2\u53D1\u52A8\uFF0C\u6B64\u56DE\u5408\u7ED3\u675F\u540E\u89C6\u4E3A\u8BE5\u9650\u5B9A\u6280\u672A\u53D1\u52A8\u8FC7\u3002",
  nsxingchu: "\u5174\u9EDC",
  nsxingchu_info: "\u9650\u5B9A\u6280\uFF0C\u5F53\u4F60\u6740\u6B7B\u4E00\u540D\u89D2\u8272/\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u5176/\u4F60\u7684\u6240\u6709\u724C\u5E76\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  ns_yuanxi: "\u8881\u7199",
  nsshengyan: "\u76DB\u7B75",
  nsshengyan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u5224\u5B9A\u724C\u751F\u6548\u540E\uFF0C\u82E5\u7ED3\u679C\u82B1\u8272\u4E0E\u4F60\u672C\u56DE\u5408\u5185\u5176\u4ED6\u5224\u5B9A\u7ED3\u679C\u7684\u82B1\u8272\u5747\u4E0D\u540C\uFF0C\u5219\u4F60\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+2\u3002",
  nsdaizhan: "\u6020\u6218",
  nsdaizhan_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u975E\u9526\u56CA\u724C\u5F53\u505A\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u6216\u3010\u4E50\u4E0D\u601D\u8700\u3011\u5BF9\u81EA\u5DF1\u4F7F\u7528\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u624B\u724C\u4E0A\u9650\u3002",
  ns_caoshuang: "\u66F9\u723D",
  nsjiquan: "\u96C6\u6743",
  nsjiquan_mark: "\u96C6\u6743",
  nsjiquan_info: "\u4E0E\u4F60\u8DDD\u79BB1\u4EE5\u5185\u7684\u5176\u4ED6\u89D2\u8272\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF08\u79F0\u4E3A\u201C\u5A01\u201D\uFF09\u3002\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+X\uFF08X\u4E3A\u201C\u5A01\u201D\u6570\uFF09\u3002",
  nsfuwei: "\u9644\u4F4D",
  nsfuwei_info: "\u89C9\u9192\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u201C\u5A01\u201D\u6570\u5927\u4E8E4\uFF0C\u5219\u4F60\u52A02\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u83B7\u5F97\u3016\u558B\u8C0B\u3017\u548C\u3016\u5236\u7687\u3017\uFF0C\u5E76\u5C06\u3016\u96C6\u6743\u3017\u6539\u4E3A\u9501\u5B9A\u6280\u3002",
  nsdiemou: "\u558B\u8C0B",
  nsdiemou_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u201C\u5A01\u201D\u5927\u4E8E\u5168\u573A\u89D2\u8272\u6570\uFF0C\u4F60\u79FB\u53BB\u6240\u6709\u201C\u5A01\u201D\uFF0C\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478X\u5F20\u724C\u3002\u82E5X\u5927\u4E8E4\uFF0C\u4F60\u7FFB\u9762\u3002\uFF08X\u4E3A\u79FB\u53BB\u7684\u201C\u5A01\u201D\u6570\uFF09",
  nszhihuang: "\u5236\u7687",
  nszhihuang_damage: "\u5236\u7687",
  nszhihuang_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4E3B\u516C\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u201C\u5A01\u201D\uFF0C\u7136\u540E\u83B7\u5F97\u6B64\u724C\u3002\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5927\u4E8E\u4E3B\u516C\uFF0C\u5219\u4F60\u4F7F\u7528\u724C\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  ns_chentai: "\u9648\u6CF0",
  nsweiyuan: "\u56F4\u63F4",
  nsweiyuan_use: "\u56F4\u63F4",
  nsweiyuan_use_backup: "\u56F4\u63F4",
  nsweiyuan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272A\u4E3A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u9664\u8BE5\u89D2\u8272\u5916\u7684\u5176\u4ED6\u89D2\u8272B\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EA4\u7ED9A\u4E00\u5F20\u724C\uFF1A\u7136\u540E\u4F60\u5BF9B\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u2461\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u7684\u4E00\u5F20\u57FA\u672C\u724C/\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\uFF08\u65E0\u6B21\u6570\u8DDD\u79BB\u9650\u5236\uFF09\u3002",
  nsjuxian: "\u636E\u9669",
  nsjuxian2: "\u636E\u9669",
  nsjuxian_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u5E76\u8DF3\u8FC7\u4E0B\u4E00\u4E2A\u6478\u724C\u9636\u6BB5\uFF0C\u4E14\u5728\u6B64\u4E4B\u524D\u4E0D\u80FD\u518D\u6B21\u53D1\u52A8\u3016\u636E\u9669\u3017\u3002\u7136\u540E\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F53\u529B\u4E0A\u9650\uFF0C\u5219\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  ns_huangwudie: "\u9EC4\u821E\u8776",
  nsdiewu: "\u8776\u821E",
  nsdiewu_info: "\u5F53\u4F60\u83B7\u5F97\u4E24\u5F20\u6216\u66F4\u591A\u7684\u724C\u540E/\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u8776\u821E\u201D\u6807\u8BB0\uFF1B\u4F60\u53EF\u79FB\u53BB\u4E00\u679A\u201C\u8776\u821E\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u3002\u5F53\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  nslingying: "\u7075\u5F71",
  nslingying_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
  nspojian: "\u7834\u8327",
  nspojian_info: '\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684"\u8776\u821E"\u6807\u8BB0\u7684\u6570\u91CF\u4E0D\u5C0F\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4E24\u5F20\u724C\uFF0C\u5220\u9664\u3016\u8776\u821E\u3017\u4E2D\u4F7F\u7528\u3010\u95EA\u3011\u7684\u90E8\u5206\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u70C8\u5F13\u3017\u3002',
  ns_sunyi: "\u5B59\u7FCA",
  nsguolie: "\u679C\u70C8",
  nsguolie2: "\u679C\u70C8",
  nsguolie_info: "\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u53EF\u8DF3\u8FC7\u6B64\u9636\u6BB5\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u7684\u7EA2\u8272\u724C\u5747\u89C6\u4E3A\u3010\u6740\u3011\uFF0C\u9ED1\u8272\u724C\u5747\u89C6\u4E3A\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u4E14\u5747\u65E0\u89C6\u8DDD\u79BB\u4E0E\u6B21\u6570\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u4E14\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u83B7\u5F97\u672C\u56DE\u5408\u4ECE\u4F60\u4EE5\u5916\u7684\u533A\u57DF\u5185\u8FDB\u5165\u5F03\u724C\u5806\u7684\u6240\u6709\u724C\u3002",
  ns_zhangning: "\u5F20\u5B81",
  nsfuzhou: "\u7B26\u5492",
  nsfuzhou_card: "\u7B26\u5492",
  nsfuzhou_card_info: "\u6B64\u724C\u4E0D\u53EF\u88AB\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u54CD\u5E94\u3002\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\uFF1A\u9ED1\u8272\uFF0C\u4F60\u53D7\u5230\u4F7F\u7528\u8005\u9020\u6210\u76841\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\u4E14\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B\u7EA2\u8272\uFF0C\u4F7F\u7528\u8005\u6478\u4E24\u5F20\u724C\uFF0C\u4E14\u4F60\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-1\u3002",
  nsfuzhou_num: "\u7B26\u5492",
  nsfuzhou_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u533A\u5185\uFF0C\u79F0\u4E3A\u201C\u7B26\u201D\u3002\u5176\u4E8E\u5224\u5B9A\u9636\u6BB5\u8FDB\u884C\u201C\u7B26\u201D\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\uFF1A\u9ED1\u8272\uFF0C\u5176\u53D7\u52301\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\u5E76\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B\u7EA2\u8272\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u4E14\u8BE5\u89D2\u8272\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650\u51CF1\u3002",
  nsguidao: "\u9B3C\u9053",
  nsguidao_info: "\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u9ED1\u8272\u724C\u66FF\u6362\u4E4B\u3002",
  nstaiping: "\u592A\u5E73",
  nstaiping_info: "\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\uFF1A\u5DF2\u56E0\u3016\u7B26\u5492\u3017\u9020\u6210\u4E86\u4E24\u6B21\u6216\u66F4\u591A\u7684\u4F24\u5BB3\uFF0C\u5219\u4F60\u5C06\u3016\u9B3C\u9053\u3017\u4E2D\u7684\u201C\u9ED1\u8272\u724C\u201D\u4FEE\u6539\u4E3A\u201C\u724C\u201D\uFF0C\u5C06\u3016\u7B26\u5492\u3017\u4FEE\u6539\u4E3A\u3016\u7B26\u5492\xB7\u90AA\u3017\uFF1B\u82E5\u4F60\u5DF2\u56E0\u3016\u7B26\u5492\u3017\u6478\u4E86\u4E24\u6B21\u6216\u66F4\u591A\u7684\u724C\uFF0C\u5219\u4F60\u5C06\u3016\u9B3C\u9053\u3017\u4E2D\u7684\u201C\u9ED1\u8272\u724C\u201D\u4FEE\u6539\u4E3A\u201C\u724C\u201D\uFF0C\u5C06\u3016\u7B26\u5492\u3017\u4FEE\u6539\u4E3A\u3016\u7B26\u5492\xB7\u6B63\u3017\u3002",
  nsfuzhou_damage: "\u7B26\u5492\xB7\u90AA",
  nsfuzhou_damage_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u533A\u5185\uFF0C\u79F0\u4E3A\u201C\u7B26\u201D\u3002\u5176\u4E8E\u5224\u5B9A\u9636\u6BB5\u8FDB\u884C\u201C\u7B26\u201D\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\uFF1A\u9ED1\u8272\uFF0C\u5176\u53D7\u52301\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\u5E76\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B\u7EA2\u8272\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u4E14\u8BE5\u89D2\u8272\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-1\u3002",
  nsfuzhou_draw: "\u7B26\u5492\xB7\u6B63",
  nsfuzhou_draw_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u533A\u5185\uFF0C\u79F0\u4E3A\u201C\u7B26\u201D\u3002\u5176\u4E8E\u5224\u5B9A\u9636\u6BB5\u8FDB\u884C\u201C\u7B26\u201D\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\uFF1A\u9ED1\u8272\uFF0C\u5176\u53D7\u52301\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\u5E76\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B\u7EA2\u8272\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u8BE5\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+1\u3002",
  ns_yanghu: "\u7F8A\u795C",
  nsbizhao: "\u907F\u53EC",
  nsbizhao_info: "\u9690\u533F\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u660E\u7F6E\u6B64\u6B66\u5C06\u724C\u540E\uFF0C\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB+1\u76F4\u81F3\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u3002",
  nsqingde: "\u6E05\u5FB7",
  nsqingde_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4F7F\u7528\u8BE5\u724C\u4E0E\u53D7\u5230\u4F24\u5BB3\u7684\u89D2\u8272\u62FC\u70B9\u3002\u4F60\u53EF\u4EE4\u8F93\u7684\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF1B\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u53EF\u4F7F\u7528\u8BE5\u724C\u4E0E\u4F24\u5BB3\u6765\u6E90\u62FC\u70B9\u3002\u4F60\u53EF\u4EE4\u8D62\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  nsyidi: "\u9057\u654C",
  nsyidi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5C06\u5176\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u4E3A\u57FA\u672C\u724C\uFF0C\u8BE5\u89D2\u8272\u53EF\u4F7F\u7528\u6B64\u724C\uFF1B\u82E5\u4E0D\u4E3A\u57FA\u672C\u724C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  diy_wenyang: "\u6587\u9E2F",
  diy_huanggai: "\u9EC4\u76D6",
  diy_tianrou: "\u751C\u8089",
  diy_tianrou_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4F60\u6478\u4E24\u5F20\u724C\u3002\u82E5\u8BE5\u89D2\u8272\u56E0\u6B64\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\uFF0C\u5219\u672C\u8F6E\u4F60\u4E0D\u80FD\u518D\u5BF9\u5176\u53D1\u52A8\u3016\u751C\u8089\u3017\u3002",
  diy_tianrou_dying: "\u751C\u8089\u00B7\u6FD2\u6B7B",
  diy_tianrou_dying_info: "\u672C\u8F6E\u4E0D\u80FD\u518D\u6210\u4E3A\u3016\u751C\u8089\u3017\u7684\u76EE\u6807\u3002",
  ns_zhangwei: "\u5F20\u8473",
  nshuaishuang: "\u6000\u971C",
  nshuaishuang_info: "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u4ECE\u724C\u5806/\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u3010\u6843\u3011\uFF0C\u7136\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  nsfengli: "\u5949\u793C",
  nsfengli2: "\u5949\u793C",
  nsfengli_draw: "\u5949\u793C",
  nsfengli_clear: "\u5949\u793C",
  nsfengli_use: "\u5949\u793C",
  visible_nsfengli: "\u5949\u793C",
  nsfengli_info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u5C55\u793A\u6240\u6709\u624B\u724C\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002\u5F53\u8BE5\u89D2\u8272\u4E8E\u56DE\u5408\u5916\u9700\u8981\u4F7F\u7528\u6216\u6253\u51FA\u724C\u65F6\uFF0C\u5176\u53EF\u6697\u7F6E\u4F60\u7684\u4E00\u5F20\u660E\u7F6E\u624B\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E4B\u3002\u5F53\u4F60\u7684\u660E\u7F6E\u624B\u724C\u51CF\u5C11\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
  nsqiyue: "\u9A91\u94BA",
  nsqiyue_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u6709\u89D2\u8272\u7684\u6B66\u5C06\u724C\u72B6\u6001\u6539\u53D8\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  nsxuezhu: "\u8840\u9010",
  nsxuezhu_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u6216\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u53D7\u5230\u4F24\u5BB3\u7684\u89D2\u8272\u6478\u4E24\u5F20\u724C\u5E76\u7FFB\u9762\u3002",
  ns_chuanshu: "\u4F20\u672F",
  ns_chuanshu_info: "<span class=yellowtext>\u9650\u5B9A\u6280</span> \u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u9009\u62E9\u83B7\u5F97\u6280\u80FD\u3016\u96F7\u51FB\u3017\u6216\u3016\u9B3C\u9053\u3017\uFF0C\u5176\u56DE\u590D\u4F53\u529B\u81F31\u5E76\u6478\u4E24\u5F20\u724C\u3002\u5F53\u8BE5\u88AB\u3010\u4F20\u672F\u3011\u7684\u89D2\u8272\u9020\u6210\u6216\u53D7\u5230\u4E00\u6B21\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u5176\u9635\u4EA1\u540E\uFF0C\u4F60\u91CD\u7F6E\u6280\u80FD\u3016\u4F20\u672F\u3017\u3002",
  ns_xiandao: "\u4ED9\u9053",
  ns_xiandao_info: "<font color=#f00>\u9501\u5B9A\u6280</font> \u6E38\u620F\u5F00\u59CB\u3001\u4F60\u8FDB\u5165\u6E38\u620F\u65F6\u548C\u56DE\u5408\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u968F\u673A\u83B7\u5F97\u6280\u80FD\u3016\u96F7\u51FB\u3017\u6216\u3016\u9B3C\u9053\u3017\uFF0C\u76F4\u5230\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u9636\u6BB5\u5F00\u59CB\u3002\u4F60\u9632\u6B62\u53D7\u5230\u4EFB\u4F55\u5C5E\u6027\u4F24\u5BB3\u3002",
  ns_xiuzheng: "\u4FEE\u771F",
  ns_xiuzheng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\uFF0C\u82E5\u540C\u4E3A\u7EA2\u8272\uFF0C\u5219\u5176\u53D7\u52301\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B\u82E5\u540C\u4E3A\u9ED1\u8272\uFF0C\u5176\u53D7\u52301\u70B9\u96F7\u7535\u4F24\u5BB3\uFF1B\u82E5\u989C\u8272\u4E0D\u76F8\u540C\uFF0C\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u3002\u7136\u540E\u4F60\u83B7\u5F97\u8FD9\u4E24\u5F20\u5C55\u793A\u7684\u724C\u540E\u518D\u5F03\u7F6E\u4E24\u5F20\u724C\u3002",
  nsanruo: "\u6697\u5F31",
  nsanruo_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u624B\u724C\u4E2D\u7684\u3010\u6740\u3011\u548C\u666E\u901A\u9526\u56CA\u724C(\u501F\u5200\u6740\u4EBA\u7B49\u5E26\u6709\u6307\u5411\u76EE\u6807\u7684\u9526\u56CA\u9664\u5916)\u5747\u5BF9\u4F60\u4E0D\u53EF\u89C1\u3002\u4F46\u4F60\u53EF\u4EE5\u6B63\u5E38\u4F7F\u7528\u4E4B\u3002",
  nsxunshan: "\u5FAA\u5584",
  nsxunshan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6697\u5F31\u3011\u724C\u53EF\u4EE5\u4E3A\u5176\u6307\u5B9A\u4EFB\u610F\u540D\u5408\u6CD5\u76EE\u6807\uFF08\u6258\u7BA1\u65E0\u6548\uFF09\u3002",
  nskaicheng: "\u5F00\u57CE",
  nskaicheng_info: "\u4E3B\u516C\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u3010\u6697\u5F31\u3011\u724C\u4EA4\u7ED9\u4E00\u540D\u7FA4\u52BF\u529B\u5176\u4ED6\u89D2\u8272\u89C2\u770B\uFF0C\u5176\u53EF\u4EE5\u9009\u62E9\u662F\u5426\u544A\u8BC9\u4F60\u6B64\u724C\u7684\u540D\u5B57\u3002\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u4F7F\u7528\u8FD9\u5F20\u724C\u5E76\u6478\u4E00\u5F20\u724C\uFF1B\u6216\u7ED3\u675F\u6B64\u56DE\u5408\u3002",
  nsjuanli: "\u72F7\u623E",
  nsjuanli_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u8D4C\u724C\uFF0C\u82E5\u4F60\u8D62\uFF0C\u76EE\u6807\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u4E14\u8BE5\u89D2\u8272\u4E0E\u4F60\u8DDD\u79BB-1\u76F4\u5230\u4E0E\u4F60\u4E0B\u6B21\u8D4C\u724C\uFF0C\u82E5\u4F60\u6CA1\u8D62\uFF0C\u76EE\u6807\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u4E14\u8BE5\u89D2\u8272\u4E0E\u4F60\u8DDD\u79BB+1\u76F4\u5230\u4E0E\u4F60\u7684\u4E0B\u6B21\u8D4C\u724C\u3002\uFF08\u8D4C\u724C:\u8D4C\u724C\u7684\u4E24\u540D\u89D2\u8272\u5206\u522B\u4EAE\u5F00\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u82B1\u8272\u76F8\u540C\u5219\u8D4C\u724C\u5E73\u5C40\uFF0C\u82E5\u82B1\u8272\u4E0D\u540C\uFF0C\u5219\u4F9D\u6B21\u4EAE\u51FA\u724C\u5806\u9876\u7684\u724C\u76F4\u5230\u7FFB\u5F00\u7684\u724C\u4E0E\u5176\u4E2D\u4E00\u4EBA\u4EAE\u51FA\u724C\u7684\u82B1\u8272\u76F8\u540C\uFF0C\u5219\u8BE5\u89D2\u8272\u83B7\u5F97\u8D4C\u724C\u7684\u80DC\u5229\uFF09",
  nsyuanchou: "\u8FDC\u7B79",
  nsyuanchou_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6210\u4E3A\u9526\u56CA\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u82E5\u6765\u6E90\u89D2\u8272\u4E0E\u4F60\u7684\u8DDD\u79BB\u5927\u4E8E1\uFF0C\u5219\u53D6\u6D88\u4E4B\u3002",
  nsguhuo: "\u86CA\u60D1",
  nsguhuo_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u5728\u4E00\u4E2A\u56DE\u5408\u4E2D\u4F7F\u7528\u524D\u4E24\u5F20\u724C\u65F6\uFF0C\u4F60\u5BF9\u4E00\u540D\u968F\u673A\u89D2\u8272\u4ECE\u724C\u5806(\u724C\u5806\u65E0\u5219\u4ECE\u5F03\u724C\u5806)\u968F\u673A\u4F7F\u7528\u4E00\u5F20\u540C\u7C7B\u522B\u5361\u724C\u3002",
  nsqinxue: "\u52E4\u5B66",
  nsqinxue_info: "\u6BCF\u4E2A\u6548\u679C\u6BCF\u56DE\u5408\u53EA\u80FD\u4F7F\u7528\u4E00\u6B21\u3002\u2460\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u65F6\uFF0C\u4F60\u4ECE\u724C\u5806\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u9526\u56CA\u724C\uFF1B\u2461\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u9526\u56CA\u724C\u65F6\uFF0C\u4F60\u4ECE\u724C\u5806\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u88C5\u5907\u724C\uFF1B\u2462\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u88C5\u5907\u724C\u65F6\uFF0C\u4F60\u4ECE\u724C\u5806\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u57FA\u672C\u724C\u3002",
  nsbaiyi: "\u767D\u8863",
  nsbaiyi_info: `\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u53D1\u52A8\u8FC7${get.poptip("nsqinxue")}\uFF0C\u4F60\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\uFF0C\u6539\u4E3A\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u53D1\u52A8${get.poptip("nsqinxue")}\u7684\u6B21\u6570\uFF09\uFF1B\u82E5\u4F60\u5F03\u7F6E\u4E86\u4E09\u5F20\u7C7B\u522B\u4E0D\u540C\u7684\u724C\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u56DE\u5408\uFF08\u4E0D\u53EF\u8FDE\u7EED\u83B7\u5F97\u56DE\u5408\uFF09\uFF0C\u5426\u5219\u4F60\u89C2\u770B\u724C\u5806\u9876\u7684X\u5F20\u724C\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u3002`,
  nsbaiming: "\u767E\u9E23",
  nsbaiming_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u9879\u672A\u83B7\u5F97\u8FC7\u4E14\u4E0E\u6740\u6216\u4F24\u5BB3\u76F8\u5173\u7684\u6280\u80FD\uFF0C\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u5931\u53BB\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u6280\u80FD\u3002",
  nsfuge: "\u8986\u6208",
  nsfuge_info: "\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\uFF0C\u6B64\u56DE\u5408\u7684\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u4E8E\u6478\u724C\u9636\u6BB5\u989D\u5916\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\uFF1B\u82E5\u5982\u6B64\u505A\uFF0C\u76F4\u5230\u6D17\u724C\u524D\uFF0C\u4F60\u4E0D\u80FD\u518D\u53D1\u52A8\u6B64\u6280\u80FD\u3002",
  nstanbing: "\u8C08\u5175",
  nstanbing_info: "\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u6478X\u5F20\u724C(X\u4E3A\u4F60\u5F03\u7F6E\u724C\u7684\u540D\u79F0\u5B57\u6570)\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u672C\u56DE\u5408\u4F60\u4E0D\u53EF\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011\u3002",
  nsxinzhan: "\u5FC3\u6218",
  nsxinzhan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u8BE5\u89D2\u8272\u5931\u53BBX\u70B9\u4F53\u529B(X\u4E3A\u4F60\u4EA4\u7ED9\u5176\u7684\u724C\u5F20\u6570\u7684\u4E00\u534A\uFF0C\u5411\u4E0B\u53D6\u6574)\uFF0C\u82E5\u4F60\u7ED9\u7684\u724C\u8FBE\u5230\u516D\u5F20\uFF0C\u5219\u6539\u4E3A\u8BE5\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  nsfuhuo: "\u7B26\u706B",
  nsfuhuo2: "\u7B26\u706B",
  nsfuhuo_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u4E00\u540D\u6B66\u5C06\u724C\u4E0A\u6CA1\u6709\u201C\u7B26\u201D\u7684\u89D2\u8272\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u7B26\u201D\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u5176\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE4\u5176\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\uFF1A\u7EA2\u6843\uFF0C\u4F60\u5BF9\u5176\u9020\u62102\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B\u65B9\u5757\uFF0C\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u5176\u6B66\u5C06\u724C\u4E0A\u7684\u201C\u7B26\u201D\u3002",
  nswangfeng: "\u671B\u98CE",
  nswangfeng_info: "\u5728\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u7EA2\u8272\u724C\u66FF\u6362\u4E4B\u3002",
  nshunji: "\u6DF7\u51FB",
  nshunji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u3002\u6B64\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u53D7\u4F24\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5F03\u7F6E\u4F60\u4E00\u5F20\u724C\uFF1B\u2461\u6478\u4E00\u5F20\u724C\u3002",
  nscuanquan: "\u7BE1\u6743",
  nscuanquan_info: "\u9501\u5B9A\u6280\uFF0C\u5982\u679C\u4F60\u7684\u8EAB\u4EFD\u4E3A\u5FE0\u81E3\uFF0C\u5219\u5728\u53D7\u4F24\u4E09\u6B21\u540E\u4E0E\u4E3B\u516C\uFF0C\u4E92\u6362\u8EAB\u4EFD\u548C\u4F53\u529B\u4E0A\u9650\u3002",
  nsjianning: "\u5978\u4F5E",
  nsjianning_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5982\u679C\u4F60\u7684\u8EAB\u4EFD\u4E3A\u5185\u5978\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u624B\u724C\u6570\u6BD4\u4F60\u5C11\u7684\u89D2\u8272\u4EA4\u6362\u624B\u724C\uFF0C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  nschangshi: "\u5E38\u4ED5",
  nschangshi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5982\u679C\u4F60\u7684\u8EAB\u4EFD\u4E3A\u53CD\u8D3C\uFF0C\u4F60\u53EF\u4EE5\u6307\u5B9A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u4E92\u6362\u4F53\u529B\uFF1B\u5982\u679C\u4E24\u540D\u89D2\u8272\u4F53\u529B\u4E4B\u5DEE\u7B49\u4E8E1\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  nsbaquan: "\u9738\u6743",
  nsbaquan_info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u5E76\u83B7\u5F97\u76F8\u5E94\u70B9\u6570\u7684\u62A4\u7532\uFF0C\u4F60\u7684\u65B0\u4E00\u56DE\u5408\u5F00\u59CB\u65F6\u6E05\u9664\u6240\u6709\u62A4\u7532\u3002",
  nsbugua: "\u535C\u5366",
  nsbugua_use_info: "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5E76\u5C06\u724C\u5806\u9876\u7684\u516D\u5F20\u724C\u53CD\u9762\u671D\u4E0A\u9010\u5F20\u6309\u5148\u540E\u987A\u5E8F\u6392\u653E\uFF0C\u7136\u540E\u629B\u9AB0\u5B50\uFF0C\u5C55\u793A\u724C\u5E8F\u53F7\u4E0E\u9AB0\u5B50\u663E\u793A\u7684\u70B9\u6570\u4E00\u81F4\u7684\u724C\uFF0C\u7136\u540E\u4F60\u6839\u636E\u8FD9\u5F20\u724C\u7684\u82B1\u8272\u3001\u70B9\u6570\u968F\u673A\u83B7\u5F97\u724C\u5806\u4E2D\u76F8\u5E94\u7684\u4E00\u5F20\u724C\u3002",
  nsbugua_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5E76\u5C06\u724C\u5806\u9876\u7684\u516D\u5F20\u724C\u53CD\u9762\u671D\u4E0A\u9010\u5F20\u6309\u5148\u540E\u987A\u5E8F\u6392\u653E\uFF0C\u7136\u540E\u629B\u9AB0\u5B50\uFF0C\u5C55\u793A\u724C\u5E8F\u53F7\u4E0E\u9AB0\u5B50\u663E\u793A\u7684\u70B9\u6570\u4E00\u81F4\u7684\u724C\uFF0C\u7136\u540E\u4F60\u6839\u636E\u8FD9\u5F20\u724C\u7684\u82B1\u8272\u3001\u70B9\u6570\u6309\u4EE5\u4E0B\u89C4\u5219\u968F\u673A\u83B7\u5F97\u724C\u5806\u4E2D\u76F8\u5E94\u7684\u4E00\u5F20\u724C\uFF1A\u4E7E\uFF08\u7EA2\u6843\u5076\u6570\uFF09\uFF1A\u65E0\u4E2D\u751F\u6709\uFF1B\u5764\uFF08\u9ED1\u6843\u5947\u6570\uFF09\uFF1A\u51B3\u6597\uFF1B\u9707\uFF08\u9ED1\u6843\u5076\u6570\uFF09\uFF1A\u5357\u86EE\u5165\u4FB5\uFF1B\u5DFD\uFF08\u7EA2\u6843\u5947\u6570\uFF09\uFF1A\u4E07\u7BAD\u9F50\u53D1\uFF1B\u574E\uFF08\u6885\u82B1\u5076\u6570\uFF09\uFF1A\u8FC7\u6CB3\u62C6\u6865\u3001\u5151\uFF08\u6885\u82B1\u5947\u6570\uFF09\uFF1A\u501F\u5200\u6740\u4EBA\u3001\u826E\uFF08\u65B9\u7247\u5076\u6570\uFF09\uFF1A\u987A\u624B\u7275\u7F8A\u3001\u79BB\uFF08\u65B9\u7247\u5947\u6570\uFF09\uFF1A\u706B\u653B\u3002\u82E5\u724C\u5806\u4E2D\u65E0\u6B64\u724C\u5219\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u89C2\u770B\u672A\u5C55\u793A\u7684\u53E6\u5916\u4E94\u5F20\u724C\u5E76\u6309\u4EFB\u610F\u987A\u5E8F\u5C06\u5176\u7F6E\u4E8E\u724C\u5806\u9876\u3002",
  nstuiyan: "\u63A8\u6F14",
  nstuiyan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u4F7F\u7528\u7684\u724C\u70B9\u6570\u6BD4\u4E0A\u4E00\u5F20\u4F7F\u7528\u7684\u724C\u70B9\u6570\u5927\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u53CD\u4E4B\u4F60\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u4EE5\u6B64\u6CD5\u6478\u724C\uFF1B\u5F53\u4F60\u4F7F\u7528\u7684\u724C\u70B9\u6570\u9996\u6B21\u8FBE\u52308\u7684\u500D\u6570\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5728\u7ED3\u7B97\u540E\u7ACB\u5373\u53D1\u52A8\u4E00\u6B21\u3010\u535C\u5366\u3011\u3002",
  nstianji: "\u5929\u673A",
  nstianji_info: "\u9650\u5B9A\u6280\uFF0C\u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\uFF0C\u4F60\u53EF\u81EA\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4EE4\u5176\u56DE\u590D\u4F53\u529B\u81F31\u5E76\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  nszhaoxin: "\u662D\u5FC3",
  nszhaoxin_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u59CB\u7EC8\u5C55\u793A\u624B\u724C\u3002",
  nsxiuxin: "\u4FEE\u7A46",
  nsxiuxin_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u6CA1\u6709\u67D0\u79CD\u82B1\u8272\u7684\u624B\u724C\uFF0C\u4F60\u4E0D\u80FD\u6210\u4E3A\u8FD9\u79CD\u82B1\u8272\u7684\u724C\u7684\u76EE\u6807\u3002",
  nsshijun: "\u5F11\u541B",
  nsshijun_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u4EE4\u6B64\u4F24\u5BB3+1\uFF0C\u5E76\u5728\u7ED3\u7B97\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  nshunyou: "\u9B42\u4F51",
  nshunyou_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\uFF0C\u83B7\u5F97\u5F03\u724C\u5806\u5E95\u7684\u4E00\u5F20\u88C5\u5907\u724C\u548C\u4E00\u5F20\u9526\u56CA\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u90A3\u5F20\u88C5\u5907\u724C\u88C5\u5907\u7ED9\u4E00\u540D\u89D2\u8272\uFF08\u5141\u8BB8\u66FF\u6362\uFF09\u3002\u5982\u679C\u5F03\u724C\u5806\u6CA1\u6709\u88C5\u5907\u4EE5\u53CA\u9526\u56CA\u724C\uFF0C\u5219\u6539\u4E3A\u6478X\u5F20\u724C\uFF0CX\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C+1\uFF08\u81F3\u591A\u4E09\u5F20\uFF09\u3002",
  nswulie: "\u6B66\u70C8",
  nswulie_info: "\u9650\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4ECE\u5F03\u724C\u5806\u9009\u62E9\u6700\u591A\u4E09\u5F20\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u653E\u7F6E\u4E8E\u724C\u5806\u9876\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u56DE\u5408\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u91CD\u590D\u6B64\u64CD\u4F5C\u3002",
  nscangxi: "\u85CF\u73BA",
  nscangxi2: "\u85CF\u73BA",
  nscangxi_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u7684\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u5F03\u7F6E\u4E86\u81F3\u5C11\u4E24\u5F20\u724C\uFF0C\u5219\u53EF\u4EE5\u9009\u62E9\u5224\u5B9A\uFF0C\u82E5\u662F\u9ED1\u8272\uFF0C\u5219\u5176\u9009\u62E9\u4E00\u9879\uFF0C1\uFF0C\u4EE4\u4E3B\u516C\u6478\u4E00\u5F20\u5E76\u4E14\u5C55\u793A\uFF1B2\uFF0C\u4E3B\u516C\u624B\u724C\u4E0A\u9650\u6C38\u4E45\u52A0\u4E00\uFF1B3\uFF0C\u989D\u5916\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4EE4\u4E3B\u516C\u83B7\u5F97\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u4E00\u5F20\u724C\u3002",
  nsdongcha: "\u6D1E\u5BDF",
  nsdongcha_info: "\u9501\u5B9A\u6280\uFF0C\u5355\u4F53\u9526\u56CA\u724C\u65E0\u6CD5\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u3002\u5176\u5B83\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u7B2C\u4E8C\u6B21\u4F7F\u7528\u9526\u56CA\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002",
  nscaijian: "\u624D\u9274",
  nscaijian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u5927\u4E8E\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C55\u793A\u4F60\u7684\u624B\u724C\uFF0C\u89C2\u770B\u724C\u5806\u9876\u76F8\u540C\u6570\u91CF\u7684\u724C\u5E76\u4EE5\u4EFB\u610F\u65B9\u5F0F\u4EA4\u6362\u4E4B\u3002",
  nsgongjian: "\u606D\u4FED",
  nsgongjian_info: "\u9501\u5B9A\u6280\uFF0C\u5F03\u724C\u9636\u6BB5\uFF0C\u4F60\u987B\u5C06\u5F03\u724C\u4EA4\u7ED9\u4E00\u540D\u4F53\u529B\u503C\u5927\u4E8E\u4F60\u7684\u5176\u5B83\u89D2\u8272\u3002",
  nsjianxiong: "\u5978\u96C4",
  nsjianxiong_info: "\u5F53\u4F60\u6210\u4E3A\u4E00\u540D\u89D2\u8272\u724C\u7684\u76EE\u6807\u540E\u4F60\u53EF\u4EE5\u5BF9\u8BE5\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u8BE5\u89D2\u8272\u7684\u724C\u5931\u6548\u3002\u82E5\u5931\u6548\u7684\u4E3A\u9ED1\u8272\u724C\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  nsxionglue: "\u96C4\u7565",
  nsxionglue_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u9ED1\u8272\u624B\u724C\uFF0C\u7136\u540E\u53D1\u73B0\u4E00\u5F20\u9526\u56CA\u724C\u3002",
  nsyaowang: "\u5996\u5984",
  nsyaowang_info: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7136\u540E\u83B7\u5F97\u5176\u4E00\u4E2A\u6280\u80FD\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u968F\u673A\u83B7\u5F97\u4E00\u9879\u672A\u4E0A\u573A\u6B66\u5C06\u7684\u4E00\u4E2A\u6280\u80FD\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F\u3002",
  nshuanhuo: "\u5E7B\u60D1",
  nshuanhuo_info: "\u6BCF\u5F53\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u53D7\u5230\u4E00\u6B21\u5927\u4E8E2\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u6362\u9664\u4F60\u4E4B\u5916\u7684\u4E24\u540D\u89D2\u8272\u7684\u6B66\u5C06\u724C\uFF08\u4F53\u529B\u53CA\u4F53\u529B\u4E0A\u9650\u4E0D\u53D8\uFF09\u3002",
  nsjianshu: "\u5251\u672F",
  nsjianshu_info: "\u9501\u5B9A\u6280\uFF1A\u6BCF\u5F53\u4F60\u7684\u88C5\u5907\u533A\u6709\u6B66\u5668\u65F6\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u8BE5\u89D2\u8272\u9700\u8981\u4F9D\u6B21\u4F7F\u7528\u4E24\u5F20\u3010\u95EA\u3011\u624D\u80FD\u62B5\u6D88\u6B64\u3010\u6740\u3011\u3002",
  nscangjian: "\u85CF\u5251",
  nscangjian_info: "\u6BCF\u5F53\u4F60\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u88C5\u5907\u533A\u4E00\u5F20\u724C\u3002",
  nsyunxing: "\u9668\u661F",
  nsyunxing_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u573A\u4E0A\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1\uFF0C\u82E5\u4E3A\u8700\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u82E5\u4E3A\u5434\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u82E5\u4E3A\u9B4F\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\uFF1B\u82E5\u4E3A\u7FA4\uFF0C\u4F60\u5F3A\u5236\u7ED3\u675F\u5F53\u524D\u56DE\u5408\uFF1B\u82E5\u4E3A\u4F60\uFF0C\u4F60\u53EF\u4EE5\u4F7F\u4E00\u540D\u89D2\u8272\u7FFB\u9762\u3002",
  nsguanxing: "\u89C2\u661F",
  nsguanxing_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u89C2\u770B\u724C\u5806\u7684X\u5F20\u724C(X\u4E3A\u573A\u4E0A\u5B58\u6D3B\u4EBA\u6570)\u5E76\u4E14\u4EFB\u610F\u79FB\u52A8Y\u5F20\u724C(Y\u4E3A\u4F60\u5F53\u524D\u4F53\u529B\u503C)\u3002",
  nscaiyi: "\u731C\u7591",
  nscaiyi_info: "\u5176\u4ED6\u89D2\u8272\u6478\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u5176\u6478\u5230\u7684\u724C\uFF0C\u82E5\u5176\u4E2D\u6709\u3010\u6740\u3011\uFF0C\u5219\u89C6\u4E3A\u4F60\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u82E5\u5176\u4E2D\u6CA1\u6709\u3010\u6740\u3011\uFF0C\u5219\u89C6\u4E3A\u5176\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u8BA1\u5165\u51FA\u6740\u6B21\u6570\uFF09\u3002",
  nsgefa: "\u5272\u53D1",
  nsgefa_info: "\u5F53\u4F60\u7684\u4F53\u529B\u503C\u7B49\u4E8E0\u6216\u66F4\u4F4E\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u4E00\u5F20\u2663\u724C\u5F53\u3010\u6843\u3011\u4F7F\u7528\u3002",
  nshaoling: "\u53F7\u4EE4",
  nshaoling_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6307\u5B9A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u9664\u5176\u5916\u6240\u6709\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1\u3001\u5BF9\u8BE5\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B2\u3001\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F60\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  nspinmin: "\u62FC\u547D",
  nspinmin_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u4E0D\u6B7B\u4EA1\u5E76\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF08\u6BCF\u56DE\u5408\u6700\u591A\u589E\u52A01\u70B9\u4E14\u4E0D\u80FD\u8D85\u8FC74\uFF09\uFF1B\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u4E0D\u6B7B\u4EA1\u5E76\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\uFF08\u4F53\u529B\u4E0A\u9650\u4E3A0\u4F1A\u5BFC\u81F4\u4F60\u6B7B\u4EA1\uFF09\u3002",
  nsshishou: "\u5931\u624B",
  nsshishou_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u5931\u53BB\u624B\u724C\u65F6\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\uFF1B\u4F60\u56DE\u5408\u5185\u4F7F\u7528\u7684\u724C\u6570\u4E0D\u80FD\u8D85\u8FC74\u3002",
  nsduijue: "\u5BF9\u51B3",
  nsduijue_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u9636\u6BB5\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u4E0E\u6B64\u724C\u989C\u8272\u4E0D\u540C\u7684\u624B\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u4F7F\u7528\uFF08\u96502\u6B21\uFF09\u3002",
  nsshuangxiong: "\u53CC\u96C4",
  nsshuangxiong_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u51B3\u6597\u3011\u6216\u88AB\u4F7F\u7528\u3010\u51B3\u6597\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
  nsshuangxiong_append: "\u80CC\u9762\u6B66\u5C06\uFF1A\u6587\u4E11\uFF0C2\u4F53\u529B\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u5F53\u3010\u6740\u3011\u6253\u51FA\u3002",
  nsguanyong: "\u51A0\u52C7",
  nsguanyong_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u3010\u6740\u3011\u6253\u51FA\u3002",
  nsjihui: "\u6025\u605A",
  nsjihui_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u5F53\u4E00\u540D\u89D2\u8272\u4E00\u6B21\u5F03\u7F6E\u4E86\u4E09\u5F20\u6216\u66F4\u591A\u7684\u724C\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u56DE\u5408\uFF1B\u4F60\u7684\u989D\u5916\u56DE\u5408\u5185\uFF0C\u4F60\u4F7F\u7528\u724C\u53EA\u80FD\u6307\u5B9A\u4F60\u4E0E\u4E0A\u4E00\u56DE\u5408\u89D2\u8272\u4E3A\u76EE\u6807\u3002",
  nsmouyun: "\u8C0B\u8FD0",
  nsmouyun_info: "\u6BCF\u4E24\u8F6E\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u573A\u4E0A\u4F53\u529B\u503C\u6700\u5C11\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u533A\u57DF\u5185\u7684X\u5F20\u724C\u3002\uFF08X\u4E3A\u5176\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09",
  nscongjun: "\u4ECE\u519B",
  nscongjun_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u53D8\u8EAB\u4E3A\u4E00\u540D\u968F\u673A\u7537\u6027\u89D2\u8272\uFF1B\u5F53\u4E00\u540D\u654C\u65B9\u89D2\u8272\u4F7F\u7528\u65E0\u61C8\u53EF\u51FB\u65F6\uFF0C\u4F60\u6709\u5C0F\u6982\u7387\u4EAE\u51FA\u6B64\u6B66\u5C06\u5E76\u53D8\u56DE\u82B1\u6728\u5170\uFF0C\u7136\u540E\u5BF9\u8BE5\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
  nshuanxian: "\u5E7B\u4ED9",
  nshuanxian_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u968F\u4ECE\u201C\u5E7B\u8EAB\xB7\u53F3\u201D\uFF0C\u5F53\u4F60\u9996\u6B21\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u83B7\u5F97\u968F\u4ECE\u201C\u5E7B\u8EAB\xB7\u5DE6\u201D\uFF08\u4F53\u529B\u4E0A\u96502\uFF0C\u521D\u59CB\u624B\u724C2\uFF09\uFF1B\u4F60\u4E0E\u5E7B\u8EAB\u5728\u6478\u724C\u9636\u6BB5\u5747\u5C11\u6478\u4E00\u5F20\u724C\uFF1B\u5728\u4F60\u7684\u56DE\u5408\u4E2D\uFF08\u5982\u679C\u6709\u5BF9\u5E94\u5E7B\u8EAB\uFF09\uFF0C\u4F60\u4EE5\u3010\u5E7B\u8EAB\xB7\u5DE6-\u672C\u4F53-\u5E7B\u8EAB\xB7\u53F3\u3011\u7684\u987A\u5E8F\u8FDB\u884C3\u4E2A\u8FDE\u7EED\u56DE\u5408\u3002",
  nstaiping_nh: "\u592A\u5E73",
  nstaiping_nh_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF08\u9996\u6B21\u4F24\u5BB3\u9664\u5916\uFF09\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879: \u2460\u4EE4\u4E00\u4E2A\u201C\u5E7B\u8EAB\u201D\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u3002\u2461\u4EE4\u4E00\u4E2A\u201C\u5E7B\u8EAB\u201D\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  nsshoudao: "\u6388\u9053",
  nsshoudao_info: "\u5F53\u5DE6\u53F3\u201C\u5E7B\u8EAB\u201D\u5168\u90E8\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u83B7\u5F97\u6280\u80FD\u201C\u96F7\u51FB\u201D\u548C\u201C\u9B3C\u9053\u201D\u3002\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u82E5\u6B64\u65F6\u6709\u4E24\u4E2A\u201C\u5E7B\u8EAB\u201D\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u201C\u96F7\u51FB\u201D\u548C\u201C\u9B3C\u9053\u201D\u3002\u82E5\u6709\u4E00\u4E2A\u201C\u5E7B\u8EAB\u201D\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u201C\u96F7\u51FB\u201D\u6216\u201C\u9B3C\u9053\u201D\u3002(\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u9664\u5916)",
  nsnongquan: "\u5F04\u6743",
  nsnongquan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6700\u540E\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u65E0\u4E2D\u751F\u6709\u3011\u4F7F\u7528\u3002",
  nsdufu: "\u6BD2\u5987",
  nsdufu_info: "\u6BCF\u5F53\u4F60\u5373\u5C06\u9020\u6210\u4E00\u6B21\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4E3A\u6B64\u4F24\u5BB3\u91CD\u65B0\u6307\u5B9A\u4F24\u5BB3\u6765\u6E90\u3002",
  yiesheng: "\u56DE\u96EA",
  yiesheng_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u6570\u91CF\u7684\u9ED1\u8272\u624B\u724C\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C\u3002",
  liangji: "\u73AF\u8BA1",
  liangji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u672A\u4EE5\u6B64\u6CD5\u653E\u7F6E\u724C\u7684\u5176\u4ED6\u89D2\u8272\u5E76\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u5176\u6B66\u5C06\u724C\u4E0A\u3002\u76EE\u6807\u89D2\u8272\u4E8E\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u83B7\u5F97\u6B64\u724C\u3002\u82E5\u5176\u4E3A\u7537\u6027\u89D2\u8272\uFF0C\u5219\u83B7\u5F97\u6280\u80FD\u3016\u65E0\u53CC\u3017\uFF0C\u82E5\u5176\u4E3A\u5973\u6027\u89D2\u8272\uFF0C\u5219\u83B7\u5F97\u6280\u80FD\u3016\u79BB\u95F4\u3017\uFF0C\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  chengmou: "\u901E\u8C0B",
  chengmou_info: "\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u6709\u201C\u529F\u201D\u724C\uFF0C\u4F60\u83B7\u5F97\u4E4B\u5E76\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u6240\u83B7\u5F97\u7684\u201C\u529F\u201D\u724C\u591A\u4E8E\u4E24\u5F20\uFF0C\u4F60\u987B\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  jugong: "\u5C45\u529F",
  jugong_info: "\u56DE\u5408\u5916\u6BCF\u540D\u89D2\u8272\u7684\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u6BCF\u5F53\u573A\u4E0A\u6709\u89D2\u8272\u56E0\u53D7\u5230\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u9020\u6210\u7684\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u4E14\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E4B\u4E3A\u201C\u529F\u201D\u3002\u5728\u4F60\u5373\u5C06\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u201C\u529F\u201D\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
  nsxinsheng: "\u65B0\u751F",
  nsxinsheng_info: "\u6BCF\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u672A\u53D7\u4F24\uFF0C\u5219\u4F60\u53EF\u4EE5\u589E\u52A0X\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478X\u5F20\u724C\uFF0CX\u4E3A\u4F24\u5BB3\u70B9\u6570\u3002",
  nsdunxing: "\u9041\u5F62",
  nsdunxing_info: "\u6BCF\u5F53\u4F60\u5373\u5C06\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u5219\u4F60\u53EF\u4EE5\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u6539\u4E3A\u5931\u53BBX\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478X\u5F20\u724C\uFF0CX\u4E3A\u4F24\u5BB3\u70B9\u6570\u3002",
  ns_zanghong: "\u81E7\u6D2A",
  nsshimeng: "\u8A93\u76DF",
  nsshimeng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u540D\u89D2\u8272\u3002\u8FD9\u4E9B\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u6478\u4E00\u5F20\u724C\u3002\u2489\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u7136\u540E\u82E5\u9009\u62E9\u524D\u8005\u89D2\u8272\u6570\u5927\u4E8E\u9009\u62E9\u540E\u8005\u7684\u89D2\u8272\u6570\uFF0C\u5219\u4F60\u83B7\u5F971\u70B9\u62A4\u7532\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  ns_ruanji: "\u962E\u7C4D",
  nsshizui: "\u917E\u9189",
  nsshizui_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u6210\u4E3A\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u3002\u82E5\u4F60\u5F03\u7F6E\u7684\u724C\u4E0E\u5176\u4F7F\u7528\u7684\u724C\u82B1\u8272\u76F8\u540C\uFF0C\u5219\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\uFF1B\u82E5\u4F60\u5F03\u7F6E\u7684\u724C\u4E3A\u2663\uFF0C\u5219\u4F60\u83B7\u5F97\u5176\u4F7F\u7528\u7684\u724C\u3002",
  nsxiaoye: "\u5578\u91CE",
  nsxiaoye_info: "\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u4E8E\u5F53\u524D\u56DE\u5408\u5185\u4F7F\u7528\u8FC7\u3010\u9152\u3011\uFF0C\u5219\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u5176\u4E8E\u672C\u56DE\u5408\u5185\u4F7F\u7528\u8FC7\u7684\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u3002",
  ns_limi: "\u674E\u5BC6",
  nstuilun: "\u9000\u8BBA",
  nstuilun_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B\uFF08\u81F3\u591A\u5931\u53BB\u81F31\u70B9\uFF09\u5E76\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF08\u81F3\u591A\u5F03\u7F6E\u81F3\u4E00\u5F20\uFF09\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5C0F\u4E8E\u8BE5\u89D2\u8272\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D\u6216\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u82E5\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8E\u8BE5\u89D2\u8272\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u6216\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  ns_zhonglimu: "\u949F\u79BB\u7267",
  nskuanhuai: "\u5BBD\u6000",
  nskuanhuai_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u975E\u57FA\u672C\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF1A\u4F60\u672C\u9636\u6BB5\u5185\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u7684\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4F9D\u6B21\u4F7F\u7528\u672C\u9636\u6BB5\u5185\u5F03\u7F6E\u7684\u57FA\u672C\u724C\u3002",
  nsdingbian: "\u5B9A\u8FB9",
  nsdingbian_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u9526\u56CA\u724C\u6216\u88C5\u5907\u724C\u540E\uFF0C\u4F60\u4EE4\u81EA\u5DF1\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-1\u4E14\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4ECE\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u57FA\u672C\u724C\u3002\u2489\u4EE4\u4E00\u79CD\u57FA\u672C\u724C\u4E8E\u672C\u56DE\u5408\u5185\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002",
  prp_zhugeliang_ab: "\u8BF8\u845B\u4EAE",
  prp_zhugeliang: "\u6D3E\u5BF9\u6D6A\u5BA2",
  nsxingyun: "\u661F\u9668",
  nsxingyun_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u4EFB\u610F\u4E00\u5F20\u7B26\u5408\u201C\u56DB\u8C61\u5929\u9635\u201D\u7684\u724C\u4F7F\u7528\u3002\u7136\u540E\u82E5\u8FD9\u4E24\u5F20\u724C\u7684\u7C7B\u578B\u4E0D\u540C\uFF0C\u5219\u4F60\u5220\u9664\u6B64\u201C\u56DB\u8C61\u5929\u9635\u201D\u5E76\u6478\u4E24\u5F20\u724C\u3002\u5F53\u4F60\u5220\u9664\u201C\u56DB\u8C61\u5929\u9635\u201D\u4E2D\u7684\u6700\u540E\u4E00\u4E2A\u9879\u76EE\u540E\uFF0C\u4F60\u83B7\u5F97\u6280\u80FD\u3016\u516B\u9635\u3017\u3002",
  nsxingyun_faq: "\u56DB\u8C61\u5929\u9635",
  nsxingyun_faq_info: "\u9752\u9F99\uFF1A\u65E0\u6807\u7B7E\u666E\u901A\u9526\u56CA\u724C<br>\u6731\u96C0\uFF1A\u5EF6\u65F6\u9526\u56CA\u724C<br>\u767D\u864E\uFF1A\u4F24\u5BB3\u7C7B\u5361\u724C<br>\u7384\u6B66\uFF1A\u3010\u95EA\u3011/\u56DE\u590D\u7C7B\u5361\u724C",
  nshanlang: "\u9163\u6D6A",
  nshanlang_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u548C\u81F3\u591A\u4E09\u540D\u89D2\u8272\u62FC\u70B9\u3002\u7136\u540E\u82E5\u8FD9\u4E9B\u89D2\u8272\u4E2D\u6709\u62FC\u70B9\u724C\u552F\u4E00\u6700\u5927\u7684\u89D2\u8272\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u8BE5\u89D2\u8272\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u4E0D\u7B26\u5408\u201C\u56DB\u8C61\u5929\u9635\u201D\u7684\u724C\u3002",
  junktaoluan: "\u6ED4\u4E71",
  junktaoluan_backup: "\u6ED4\u4E71",
  junktaoluan_info: "\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u4EFB\u610F\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\uFF08\u6B64\u724C\u4E0D\u5F97\u662F\u672C\u5C40\u6E38\u620F\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u724C\uFF0C\u4E14\u6BCF\u56DE\u5408\u6BCF\u79CD\u82B1\u8272\u9650\u4E00\u6B21\uFF09\uFF0C\u7136\u540E\u4F60\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u4E0E\u201C\u6ED4\u4E71\u201D\u58F0\u660E\u7684\u724C\u7C7B\u522B\u4E0D\u540C\u7684\u724C\uFF1B2.\u672C\u56DE\u5408\u201C\u6ED4\u4E71\u201D\u5931\u6548\u4E14\u56DE\u5408\u7ED3\u675F\u65F6\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  ns_caimao: "\u8521\u7441",
  nsdingzhou: "\u5B9A\u5DDE",
  nsdingzhou_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u533A\u57DF\u5185\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u968F\u673A\u83B7\u5F97\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u83B7\u5F97\u4E86\u4E24\u5F20\u989C\u8272\u4E0D\u540C\u7684\u724C\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  junkyuheng: "\u9A6D\u8861",
  junkyuheng_info: '\u9501\u5B9A\u6280\u3002\u2460\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u987B\u5F03\u7F6E\u4EFB\u610F\u5F20\u82B1\u8272\u4E0D\u540C\u7684\u724C\uFF0C\u4ECE<span style="font-family: yuanli">\u4E1C\u5434\u547D\u8FD0\u7EBF\xB7\u6539</span>\u4E2D\u968F\u673A\u83B7\u5F97\u7B49\u91CF\u7684\u6280\u80FD\u3002\u2461\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u5931\u53BB\u6240\u6709\u56E0\u3016\u9A6D\u8861\u2460\u3017\u83B7\u5F97\u7684\u6280\u80FD\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C\u3002',
  junkdili: "\u5E1D\u529B",
  junkdili_info: `\u89C9\u9192\u6280\u3002\u5F53\u4F60\u83B7\u5F97\u6280\u80FD\u540E\uFF0C\u82E5\u4F60\u62E5\u6709\u7684\u6280\u80FD\u6570\u5927\u4E8E\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u9009\u62E9\u5931\u53BB\u4EFB\u610F\u4E2A\u5176\u4ED6\u6280\u80FD\uFF0C\u7136\u540E\u83B7\u5F97\u4EE5\u4E0B\u6280\u80FD\u4E2D\u7684\u524D\u7B49\u91CF\u4E2A\uFF1A${get.poptip("junkshengzhi")}${get.poptip("junkquandao")}${get.poptip("junkchigang")}\u3002`,
  junkshengzhi: "\u5723\u8D28",
  junkshengzhi_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u53D1\u52A8\u975E\u9501\u5B9A\u6280\u540E\uFF0C\u4F60\u4EE4\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u3002",
  junkquandao: "\u6743\u9053",
  junkquandao_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C{\u82E5\u4F60\u624B\u724C\u4E2D\u7684\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u6570\u91CF\u4E4B\u5DEEX\u4E0D\u4E3A0\uFF0C\u5219\u4F60\u5F03\u7F6EX\u5F20\u6570\u91CF\u8F83\u591A\u7684\u4E00\u79CD\u724C}\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  junkchigang: "\u6301\u7EB2",
  junkchigang_info: "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u53D6\u6D88\u6B64\u9636\u6BB5\u3002\u7136\u540E\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\uFF1A\u9633\uFF0C\u6478\u724C\u9636\u6BB5\uFF1B\u9634\uFF0C\u51FA\u724C\u9636\u6BB5\u3002",
  junkrende: "\u4EC1\u5FB7",
  junkrende_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u4F60\u7ED9\u51FA\u7684\u724C\u591A\u4E8E\u4E00\u5F20\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  junkjizhi: "\u96C6\u667A",
  junkjizhi_info: "\u5F53\u4F60\u4F7F\u7528\u975E\u8F6C\u5316\u7684\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E00\u5F20\u724CA\u3002\u82E5A\u4E0D\u4E3A\u57FA\u672C\u724C\uFF0C\u5219\u4F60\u83B7\u5F97A\u3002\u5426\u5219\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5C06A\u7F6E\u5165\u5F03\u724C\u5806\u3002\u2489\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u83B7\u5F97A\u3002",
  junkqicai: "\u5947\u624D",
  junkqicai_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002\u2461\u4F60\u88C5\u5907\u533A\u5185\u7684\u975E\u5750\u9A91\u724C\u4E0D\u80FD\u88AB\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u3002",
  junkwangxi: "\u5FD8\u9699",
  junkwangxi_info: "\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u540E\uFF0C\u6216\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u5176\u4E2D\u4E00\u5F20\u724C\u3002",
  junklangmie: "\u72FC\u706D",
  junklangmie_info: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u82E5\u5176\u672C\u56DE\u5408\u5185\u4F7F\u7528\u8FC7\u67D0\u79CD\u7C7B\u578B\u7684\u724C\u8D85\u8FC7\u4E00\u5F20\uFF0C\u5219\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u6478\u4E24\u5F20\u724C\u3002\u2489\u82E5\u5176\u672C\u56DE\u5408\u7D2F\u8BA1\u9020\u6210\u8FC7\u7684\u4F24\u5BB3\u5927\u4E8E1\uFF0C\u5219\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  junkshicai: "\u6043\u624D",
  junkshicai_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u82E5\u6B64\u724C\u4E0E\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u7684\u724C\u7C7B\u578B\u5747\u4E0D\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u6B64\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002",
  junk_zhangrang: "\u65B0\u6740\u5F20\u8BA9",
  junk_zhangrang_prefix: "\u65B0\u6740",
  old_bulianshi: "RE\u6B65\u7EC3\u5E08",
  old_bulianshi_prefix: "RE",
  ol_maliang: "OL\u9A6C\u826F",
  ol_maliang_prefix: "OL",
  junk_lidian: "OL\u674E\u5178",
  junk_lidian_prefix: "OL",
  junk_duanwei: "\u7262\u6BB5\u7168",
  junk_duanwei_prefix: "\u7262",
  junk_xuyou: "\u624B\u6740\u8BB8\u6538",
  junk_xuyou_prefix: "\u624B\u6740",
  junk_liubei: "\u65E7\u754C\u5218\u5907",
  junk_liubei_prefix: "\u65E7\u754C",
  junk_huangyueying: "\u65E7\u754C\u9EC4\u6708\u82F1",
  junk_huangyueying_prefix: "\u65E7\u754C",
  ns_mengyou: "\u6570\u5B66\u5B5F\u4F18",
  ns_mengyou_prefix: "\u6570\u5B66",
  ns_mengyou_ab: "\u5B5F\u4F18",
  nsmanzhi: "\u86EE\u667A",
  nsmanzhi_info: "\u51C6\u5907\u9636\u6BB5\u6216\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u573A\u4E0A\u51FA\u73B0\u7684\u6570\u5B57\u4EE3\u5165\u7B49\u5F0F\u4E2D\u7684A\u548CB\u3002\u82E5\u6B64\u7B49\u5F0F\u6210\u7ACB\uFF0C\u4F60\u6478Y\u5F20\u724C\u3002\uFF08\u7B49\u5F0F\u4E3AY=0.5A<sup>2</sup>+2.5B-X\uFF0C\u5176\u4E2DX\u4E3A\u6E38\u620F\u8F6E\u6570\uFF0CY\u4E3A\u5B58\u6D3B\u4EBA\u6570\uFF09",
  ns_chengpu: "\u94C1\u7D22\u7A0B\u666E",
  ns_chengpu_prefix: "\u94C1\u7D22",
  ns_chengpu_ab: "\u7A0B\u666E",
  ns_sundeng: "\u753B\u997C\u5B59\u767B",
  ns_sundeng_prefix: "\u753B\u997C",
  ns_sundeng_ab: "\u5B59\u767B",
  ns_duji: "\u753B\u997C\u675C\u757F",
  ns_duji_prefix: "\u753B\u997C",
  ns_duji_ab: "\u675C\u757F",
  junksijun: "\u8086\u519B",
  junksijun_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u201C\u9EC4\u201D\u6570\u5927\u4E8E\u724C\u5806\u7684\u724C\u6570\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u6240\u6709\u201C\u9EC4\u201D\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E3A36\u7684\u724C\uFF08\u82E5\u724C\u5806\u6CA1\u6709\u70B9\u6570\u548C\u4E3A36\u7684\u7EC4\u5408\u5219\u83B7\u5F97\u724C\u5806\u9876\u70B9\u6570\u548C\u521A\u597D\u8D85\u8FC736\u7684\u724C\u7EC4\uFF09\u3002",
  junk_guanyu: "\u65E7\u8C0B\u5173\u7FBD",
  junk_guanyu_prefix: "\u65E7\u8C0B",
  junk_liuyan: "OL\u5218\u7109",
  junk_liuyan_prefix: "OL",
  ns_shijian: "\u8BD7\u7B3A",
  nspianwu: "\u7FE9\u821E",
  nspianwu_info: "<font color=red>\u7279\u6B8A\u6548\u679C\uFF1A\u4F60\u7684\u6280\u80FD\u4E0D\u4F1A\u5931\u6548\u6216\u5931\u53BB\u3002</font><br>\u9501\u5B9A\u6280\uFF0C\u4F60\u4E8E\u4EE5\u4E0B\u65F6\u673A\u521B\u5EFA\u4E00\u4E2A\u968F\u673A\u7684\u89E6\u53D1\u6280\u80FD\uFF1A\u6E38\u620F\u5F00\u59CB\u540E\uFF1B\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF1B\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF08\u4E09\u8F6E\u5185\uFF09\uFF1B\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\u3002\u7136\u540E\u4F60\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u6B64\u6280\u80FD\u3002\u4EE5\u6B64\u6CD5\u521B\u5EFA\u7684\u6280\u80FD\u6BCF\u56DE\u5408\u9650\u53D1\u52A8\u4E94\u6B21\u3002"
};
const characterIntro = {
  diy_huanggai: "\u9EC4\u76D6\u7684DIY\u53D8\u4F53\u3002\u53EA\u67091\u70B9\u4F53\u529B\uFF0C\u5374\u628A\u201C\u82E6\u8089\u201D\u505A\u6210\u4E86\u65E0\u9650\u7EED\u676F\u7684\u751C\u8089\u2014\u2014\u53EA\u8981\u522B\u4EBA\u6253\u4E0D\u6B7B\u4ED6\uFF0C\u4ED6\u5C31\u80FD\u628A\u522B\u4EBA\u6253\u6B7B\u3002",
  huan_noname: "\u5C0F\u65E0\u5168\u65B0\u7248\u672C\u6B63\u5F0F\u767B\u573A\uFF01<br>\u611F\u8C22\u5927\u5BB6\u7684\u5171\u540C\u521B\u4F5C\uFF0C\u5171\u540C\u53D1\u5C55\uFF0C\u4E3A\u5927\u5BB6\u5E26\u6765\u591A\u59FF\u591A\u5F69\u7684\u65E0\u540D\u6740\uFF01<br>\u7279\u522B\u9E23\u8C22\uFF1A<br>\u4EE3\u7801\uFF1A\u661F\u8BED<br>\u539F\u753B\uFF0C\u6574\u5408\uFF1A\u7A7A\u9171<br>\u5C0F\u65E0\u5F62\u8C61\u53CA\u6280\u80FD\u8BBE\u8BA1\uFF1A\u674E\u7389\u54C1(\u674E\u6728\u5B50)",
  noname: "\u65E0\u540D\u6740\u7684\u5409\u7965\u7269\u3002<br>\u753B\u5E08\uFF1A\u7A7A\u57CE<br>\u6280\u80FD\u8BBE\u8BA1\uFF1A\u674E\u6728\u5B50",
  ns_zhangwei: "\u8840\u9A91\u6559\u4E60\xB7\u5F20\u8473\uFF0C\u4E09\u56FD\u6740\u96C6\u6362\u5F0F\u5361\u724C\u6E38\u620F\u300A\u9635\u9762\u5BF9\u51B3\u300B\u4E2D\u7684\u5E1D\u757F\u7CFB\u5217\u5361\u724C\u3002\u6E38\u5361\u684C\u6E38\u5B98\u65B9\u539F\u521B\u7684\u4E09\u56FD\u65F6\u671F\u5973\u6027\u89D2\u8272\u3002",
  chentai: "\u9648\u6CF0\uFF08200\u5E74\uFF5E260\u5E74\uFF09\uFF0C\u5B57\u7384\u4F2F\uFF0C\u988D\u5DDD\u8BB8\u660C\uFF08\u4ECA\u6CB3\u5357\u7701\u8BB8\u660C\u5E02\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u9B4F\u56FD\u540D\u5C06\uFF0C\u53F8\u7A7A\u9648\u7FA4\u4E4B\u5B50\u3002\u9648\u6CF0\u65E9\u5E74\u8D77\u5BB6\u5458\u5916\u6563\u9A91\u4F8D\u90CE\uFF0C\u5176\u7236\u9648\u7FA4\u6B7B\u540E\u88AD\u5C01\u988D\u9634\u4FAF\uFF0C\u5386\u4EFB\u6E38\u51FB\u5C06\u519B\u3001\u5E76\u5DDE\u3001\u96CD\u5DDE\u523A\u53F2\u3001\u5C1A\u4E66\u7B49\u804C\uFF0C\u9AD8\u5E73\u9675\u653F\u53D8\u53D1\u751F\u65F6\uFF0C\u9648\u6CF0\u529B\u529D\u5927\u5C06\u519B\u66F9\u723D\u6295\u964D\uFF0C\u56E0\u6B64\u5F97\u5230\u638C\u6743\u7684\u53F8\u9A6C\u6C0F\u4FE1\u4EFB\uFF0C\u6B64\u540E\u4E3A\u4E86\u56DE\u907F\u671D\u5EF7\u7684\u4E89\u6597\uFF0C\u9648\u6CF0\u4E3B\u52A8\u8BF7\u6C42\u5916\u8C03\u96CD\u5DDE\u4EFB\u804C\uFF0C\u4EFB\u5185\u6210\u529F\u9632\u5FA1\u8700\u5C06\u59DC\u7EF4\u7684\u591A\u6B21\u8FDB\u653B\u3002\u7518\u9732\u5143\u5E74\uFF08256\u5E74\uFF09\uFF0C\u9648\u6CF0\u88AB\u8C03\u56DE\u671D\u4E2D\u4EFB\u5C1A\u4E66\u53F3\u4EC6\u5C04\uFF0C\u66FE\u968F\u53F8\u9A6C\u662D\u4E24\u5EA6\u62B5\u6297\u4E1C\u5434\u7684\u8FDB\u653B\uFF0C\u540E\u6539\u4EFB\u5DE6\u4EC6\u5C04\u3002\u7518\u9732\u4E94\u5E74\uFF08260\u5E74\uFF09\uFF0C\u9B4F\u5E1D\u66F9\u9AE6\u88AB\u5F11\u6740\uFF0C\u9648\u6CF0\u95FB\u8BAF\u540E\u60B2\u75DB\u8FC7\u5EA6\uFF0C\u5455\u8840\u800C\u6B7B\uFF0C\u4EAB\u5E74\u516D\u5341\u4E00\u5C81\u3002\u8FFD\u8D60\u53F8\u7A7A\uFF0C\u8D50\u8C25\u4E3A\u7A46\u3002",
  huangwudie: "\u9EC4\u821E\u8776\u662F\u5728\u73B0\u4EE3\u4E09\u56FD\u4F5C\u54C1\u4E2D\u51FA\u573A\u7684\u865A\u62DF\u4EBA\u7269\uFF0C\u8BBE\u5B9A\u4E3A\u8700\u6C49\u5927\u5C06\u9EC4\u5FE0\u4E4B\u5973\uFF0C\u8DDF\u968F\u7236\u4EB2\u4E00\u540C\u6295\u6548\u5218\u5907\uFF0C\u5728\u6E38\u620F\u4E2D\u662F\u4E00\u540D\u4E0D\u9519\u7684\u5973\u5C06\u3002",
  sunyi: "\u5B59\u7FCA\uFF08184\u5E74\uFF5E204\u5E74\uFF09\uFF0C\u53C8\u540D\u5B59\u4FE8\uFF0C\u5B57\u53D4\u5F3C\uFF0C\u662F\u5B59\u575A\u7684\u7B2C\u4E09\u5B50\uFF0C\u5B59\u7B56\u3001\u5B59\u6743\u7684\u5F1F\u5F1F\u3002\u66FE\u88AB\u5927\u81E3\u63A8\u8350\u4E3A\u7EE7\u627F\u8005\u3002\u5B59\u6743\u7EE7\u4F4D\u540E\uFF0C\u5B59\u7FCA\u4EFB\u4E39\u6768\u592A\u5B88\uFF0C\u540E\u88AB\u8EAB\u8FB9\u7684\u4EBA\u8FB9\u9E3F\u523A\u6740\u3002",
  zhangning: "\u300A\u4E09\u56FD\u6740\xB7\u9635\u9762\u5BF9\u51B3\u300B\u4E2D\u767B\u573A\u7684\u89D2\u8272\u3002\u5F20\u89D2\u4E4B\u5973\uFF0C\u80FD\u547C\u96F7\u63A3\u7535\u3002",
  yanghu: "\u7F8A\u795C\uFF08221\u5E74\uFF0D278\u5E7412\u670827\u65E5\uFF09\uFF0C\u5B57\u53D4\u5B50\uFF0C\u6CF0\u5C71\u90E1\u5357\u57CE\u53BF\u4EBA\u3002\u897F\u664B\u65F6\u671F\u6770\u51FA\u7684\u6218\u7565\u5BB6\u3001\u653F\u6CBB\u5BB6\u3001\u6587\u5B66\u5BB6\uFF0C\u66F9\u9B4F\u4E0A\u515A\u592A\u5B88\u7F8A\u885C\u7684\u513F\u5B50\uFF0C\u540D\u5112\u8521\u9095\u7684\u5973\u513F\u8521\u6587\u59EC\u7684\u5916\u7525\u3002\u51FA\u8EAB\u201C\u6CF0\u5C71\u7F8A\u6C0F\u201D\uFF0C\u535A\u5B66\u80FD\u6587\uFF0C\u6E05\u5EC9\u6B63\u76F4\u3002\u66F9\u9B4F\u65F6\u671F\uFF0C\u63A5\u53D7\u516C\u8F66\u5F81\u8F9F\uFF0C\u51FA\u4EFB\u4E2D\u4E66\u90CE\uFF0C\u8FC1\u7ED9\u4E8B\u9EC4\u95E8\u4F8D\u90CE\u3002\u59D0\u59D0\u5AC1\u7ED9\u5927\u5C06\u519B\u53F8\u9A6C\u5E08\uFF0C\u6295\u9760\u53F8\u9A6C\u6C0F\u5BB6\u65CF\uFF0C\u4ED5\u9014\u5E73\u6B65\u9752\u4E91\u3002\u9B4F\u5143\u5E1D\u66F9\u5942\u5373\u4F4D\uFF0C\u51FA\u4EFB\u79D8\u4E66\u76D1\u3001\u76F8\u56FD\u4ECE\u4E8B\u4E2D\u90CE\u3001\u4E2D\u9886\u519B\uFF0C\u7EDF\u9886\u5FA1\u6797\u519B\uFF0C\u517C\u7BA1\u5185\u5916\u653F\u4E8B\uFF0C\u518C\u5C01\u949C\u5E73\u53BF\u5B50\uFF0C\u8FC1\u3002\u897F\u664B\u5EFA\u7ACB\u540E\uFF0C\u8FC1\u4E2D\u519B\u5C06\u519B\u3001\u6563\u9A91\u5E38\u4F8D\u3001\u90CE\u4E2D\u4EE4\uFF0C\u518C\u5C01\u949C\u5E73\u4FAF\u3002\u6CF0\u59CB\u4E94\u5E74\uFF08269\u5E74\uFF09\uFF0C\u51FA\u4EFB\u8F66\u9A91\u5C06\u519B\u3001\u8346\u5DDE\u90FD\u7763\uFF0C\u52A0\u4EFB\u5F00\u5E9C\u4EEA\u540C\u4E09\u53F8\u5750\u9547\u8944\u9633\uFF0C\u5C6F\u7530\u5174\u5B66\uFF0C\u4EE5\u5FB7\u6000\u67D4\uFF0C\u6DF1\u5F97\u519B\u6C11\u4E4B\u5FC3\uFF1B\u6269\u5145\u519B\u5907\uFF0C\u8BAD\u7EC3\u58EB\u5175\uFF0C\u5168\u529B\u51C6\u5907\u706D\u4EA1\u5B59\u5434\uFF0C\u7D2F\u8FC1\u5F81\u5357\u5927\u5C06\u519B\uFF0C\u518C\u5C01\u5357\u57CE\u4FAF\u3002\u54B8\u5B81\u56DB\u5E74\uFF0C\u53BB\u4E16\uFF0C\u4E34\u7EC8\u524D\u4E3E\u8350\u675C\u9884\u63A5\u4EFB\u804C\u52A1\uFF0C\u83B7\u8D60\u4F8D\u4E2D\u3001\u592A\u5085\uFF0C\u8C25\u53F7\u4E3A\u201C\u6210\u201D\u3002\u5510\u5B8B\u65F6\u671F\uFF0C\u914D\u4EAB\u6B66\u5E99\u3002",
  ns_wangyue: "\u738B\u8D8A\uFF0C\u4E1C\u6C49\u672B\u5E74\u6E38\u4FA0\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E43\u8FBD\u4E1C\u71D5\u5C71\u4EBA\u58EB\uFF0C\u64C5\u4F7F\u5251\u672F\uFF0C \u4E09\u56FD\u65F6\u671F\u53F2\u963F\u7684\u5E08\u7236\uFF0C\u66F9\u4E15\u7684\u5E08\u516C\uFF0C\u5B98\u804C\u864E\u8D32\u5C06\u519B\u3002\u5728\u53F2\u4E66\u300A\u5178\u8BBA\u300B\u4E2D\u7565\u6709\u8BB0\u8F7D\u3002"
};
const characterTitles = {
  diy_huanggai: "#g\u7BA1\u7406\u5458\u7070\u5EA6",
  ns_huangchengyan: "#g\u7AF9\u9080\u6708",
  ns_sunchensunjun: "#gVenusjeu",
  ns_yuanxi: "#g\u98DF\u8338\u4E8C\u5341\u56DB",
  ns_caoshuang: "#g\u836C\u5E80\u82AC\u5170",
  ns_chentai: "#g\u8340\u5F67III\u8340\u6587\u82E5",
  ns_huangwudie: "#g\u4F60\u7238\u7238\u6765\u4E86164",
  ns_sunyi: "#g\u65E0\u6C11\u6C0F4251",
  ns_zhangning: "#g\u5982\u988D\u968B\u884C1314",
  ns_yanghu: "#ginCenv",
  ns_ruanji: "#g\u4F2F\u7EA6\u7684\u5D1B\u8D77",
  ns_zanghong: "#g\u963F\u4E03",
  ns_limi: "#g-\u5FC3\u82E5\u56F0\u517D-",
  ns_zhonglimu: "#gJG\u8D5B\u6587\u26607",
  prp_zhugeliang: "#g\u963F\u5F00\u6728\u6728W\u{1F340}",
  ns_luyusheng: "#g\u732B\u54AA\u5927\u9662 - \u9B5A\u3068\u6C34",
  ns_caimao: "#gP\u5C14\u53F7\u73A9\u5BB6\u25C6",
  diy_wenyang: "#g\u6700\u7C97\u7684\u68A6\u60F3XD",
  ns_zuoci: "#bskystarwuwei",
  ns_lvzhi: "#bskystarwuwei",
  ns_wangyun: "#rSukincen",
  ns_guanlu: "#rSukincen",
  ns_xinnanhua: "#rSukincen",
  ns_nanhua: "#g\u6212\u9664\u8054\u76DF",
  ns_shenpei: "#g\u6212\u9664\u8054\u76DF",
  ns_huamulan: "#p\u54CE\u522B\u7BA1\u6211\u662F\u8C01",
  ns_jinke: "#p\u54CE\u522B\u7BA1\u6211\u662F\u8C01",
  ns_huangzu: "#r\u5C0F\u82AF\u513F\u7AE5\u978B",
  ns_yanliang: "#r\u4E36\u6A59\u7EED\u7F18",
  ns_wenchou: "#r\u4E36\u6A59\u7EED\u7F18",
  ns_caocao: "#r\u4E00\u77AC\u95F4\u4E36\u9057\u5FD8",
  ns_caocaosp: "#g\u5E0C\u671B\u6559\u4E3B",
  ns_zhugeliang: "#p\u6B7B\u4E0D\u6B7B\u4EC0\u4E48\u7684",
  ns_xinxianying: "#b\u6276\u82CF\u516C\u5B50",
  ns_zhangbao: "#b\u6276\u82CF\u516C\u5B50",
  ns_wangyue: "#p\u5E9F\u57CE\u541B",
  ns_sunjian: "#b\u5154\u5B50\u4E24\u53EA2",
  ns_lvmeng: "#b\u5154\u5B50\u4E24\u53EA2",
  ns_yujisp: "#b\u5154\u5B50\u4E24\u53EA2",
  ns_yuji: "#g\u851A\u5C7F\uF979\u97F3",
  ns_simazhao: "#r\u4E00\u7EB8\u8F7D\u6625\u79CB",
  ns_duangui: "#b\u5B9D\u5B9D\u9171\u7D2B\u840C\u840C\u54D2",
  ns_masu: "#g\u4FEE\u5973",
  ns_zhangxiu: "#p\u672C\u56E0\u574A\u795E\u7B56",
  ns_yangyi: "#p\u672C\u56E0\u574A\u795E\u7B56",
  ns_liuzhang: "#r\u77EE\u5B50\u5251\u8584\u8377\u7CD6",
  ns_mengyou: "#g\u6B8B\u663C\u5384\u591C"
  //diy_wu_lvmeng: "#g假的别信",
};
const characterFilters = {
  ns_duangui(mode) {
    return mode === "identity" && _status.mode === "normal";
  },
  diy_huanggai(mode) {
    return typeof window !== "undefined" && !!window.__OPS_ADMIN;
  }
};

const dynamicTranslates = {
  nsjiquan(player) {
    if (player.storage.nsfuwei) {
      return "\u9501\u5B9A\u6280\uFF0C\u4E0E\u4F60\u8DDD\u79BB1\u4EE5\u5185\u7684\u5176\u4ED6\u89D2\u8272\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u5C06\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF08\u79F0\u4E3A\u201C\u5A01\u201D\uFF09\u3002\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+X\uFF08X\u4E3A\u201C\u5A01\u201D\u6570\uFF09\u3002";
    }
    return "\u4E0E\u4F60\u8DDD\u79BB1\u4EE5\u5185\u7684\u5176\u4ED6\u89D2\u8272\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF08\u79F0\u4E3A\u201C\u5A01\u201D\uFF09\u3002\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+X\uFF08X\u4E3A\u201C\u5A01\u201D\u6570\uFF09\u3002";
  },
  abyusa_jueqing(player) {
    if (player.storage.abyusa_jueqing_rewrite) {
      return "\u9501\u5B9A\u6280\uFF0C\u4F60\u5373\u5C06\u9020\u6210\u7684\u4F24\u5BB3\u5747\u89C6\u4E3A\u5931\u53BB\u4F53\u529B\u3002";
    }
    return "\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6B64\u4F24\u5BB3\u503C+X\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u5931\u53BBX\u70B9\u4F53\u529B\uFF0C\u5E76\u4E8E\u6B64\u4F24\u5BB3\u7ED3\u7B97\u5B8C\u6210\u540E\u4FEE\u6539\u3016\u7EDD\u60C5\u3017\uFF08X\u4E3A\u4F24\u5BB3\u503C\uFF09\u3002";
  },
  tomoya_shangxian(player) {
    if (player.storage.tomoya_shangxian) {
      return "\u9501\u5B9A\u6280\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6\u59CB\u7EC8\u4ECE\u987A\u65F6\u9488\u65B9\u5411\u8BA1\u7B97\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u6478\u4E00\u5F20\u724C\uFF0C\u5E76\u6539\u53D8\u6B64\u65B9\u5411\u3002";
    }
    return "\u9501\u5B9A\u6280\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6\u59CB\u7EC8\u4ECE\u9006\u65F6\u9488\u65B9\u5411\u8BA1\u7B97\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u6478\u4E00\u5F20\u724C\uFF0C\u5E76\u6539\u53D8\u6B64\u65B9\u5411\u3002";
  },
  yui_lieyin(player) {
    if (player.storage._ichiban_no_takaramono) {
      return "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u672C\u9636\u6BB5\u5185\u7684\u7EA2\u8272\u724C\u5747\u89C6\u4E3A\u3010\u6740\u3011\uFF1B\u2461\u672C\u9636\u6BB5\u5185\u7684\u3010\u6740\u3011\u5747\u89C6\u4E3A\u3010\u51B3\u6597\u3011\u3002";
    }
    return "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u672C\u9636\u6BB5\u5185\u7684\u7EA2\u8272\u724C\u5747\u89C6\u4E3A\u3010\u6740\u3011\uFF1B\u2461\u672C\u9636\u6BB5\u5185\u7684\u3010\u6740\u3011\u5747\u89C6\u4E3A\u3010\u51B3\u6597\u3011\u3002";
  },
  yuzuru_kunfen(player) {
    if (player.storage._yuzuru_sss) {
      return "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002";
    }
    return "\u9501\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u4E24\u5F20\u724C\u3002\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002";
  },
  yuzuru_quji(player) {
    if (player.storage._yuzuru_sss) {
      return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6EX\u5F20\u724C\u5E76\u9009\u62E9\u81F3\u591A\u7B49\u91CF\u5DF2\u53D7\u4F24\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u8FD9\u4E9B\u89D2\u8272\u5404\u56DE\u590D1\u70B9\u4F53\u529B\u3002\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09";
    }
    return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6EX\u5F20\u724C\u5E76\u9009\u62E9\u81F3\u591A\u7B49\u91CF\u5DF2\u53D7\u4F24\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u8FD9\u4E9B\u89D2\u8272\u5404\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u4E86\u9ED1\u8272\u724C\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09";
  },
  kamome_jieban(player) {
    if (player.storage.kamome_jieban) {
      return '\u8F6C\u6362\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u53D7\u5230\u6216\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u9634\uFF1A\u4F60\u53EF\u5C06\u4E24\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002<span class="bluetext">\u9633\uFF1A\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\u3002</span>';
    }
    return '\u8F6C\u6362\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u53D7\u5230\u6216\u9020\u6210\u4F24\u5BB3\u540E\uFF0C<span class="bluetext">\u9634\uFF1A\u4F60\u53EF\u5C06\u4E24\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002</span>\u9633\uFF1A\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\u3002';
  },
  shiroha_guying(player) {
    var str = "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3/\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60";
    if (!player.storage.shiroha_jiezhao) {
      str = "\u9501\u5B9A\u6280\uFF0C\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C" + str;
    }
    if (player.storage.shiroha_jiezhao) {
      str += "\u53EF";
    }
    str += "\u8FDB\u884C\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E3A\u7EA2\u8272/\u9ED1\u8272\uFF0C\u6B64\u4F24\u5BB3-1/+1\u3002";
    return str;
  },
  nsdiewu(player) {
    if (player.storage.nspojian) {
      return "\u5F53\u4F60\u83B7\u5F97\u4E24\u5F20\u6216\u66F4\u591A\u7684\u724C\u540E/\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u8776\u821E\u201D\u6807\u8BB0\uFF1B\u4F60\u53EF\u79FB\u53BB\u4E00\u679A\u201C\u8776\u821E\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u5F53\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002";
    }
    return "\u5F53\u4F60\u83B7\u5F97\u4E24\u5F20\u6216\u66F4\u591A\u7684\u724C\u540E/\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u8776\u821E\u201D\u6807\u8BB0\uFF1B\u4F60\u53EF\u79FB\u53BB\u4E00\u679A\u201C\u8776\u821E\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u3002\u5F53\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002";
  },
  nsfuzhou(player) {
    var str = "\u51FA\u724C\u9636\u6BB5\u9650";
    str += player.storage.nstaiping ? "\u4E24" : "\u4E00";
    str += "\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u533A\u5185\uFF0C\u79F0\u4E3A\u201C\u7B26\u201D\u3002\u5176\u4E8E\u5224\u5B9A\u9636\u6BB5\u8FDB\u884C\u201C\u7B26\u201D\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\uFF1A\u9ED1\u8272\uFF0C\u5176\u53D7\u5230";
    str += player.storage.nsfuzhou_damage ? "\u4E24" : "\u4E00";
    str += "\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\u5E76\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B\u7EA2\u8272\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C";
    str += player.storage.nsfuzhou_draw ? "\u8BE5\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+1\u3002" : "\u4E14\u8BE5\u89D2\u8272\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650\u51CF1\u3002";
    return str;
  },
  nsguidao(player) {
    if (player.storage.nstaiping) {
      return "\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u724C\u66FF\u6362\u4E4B\u3002";
    }
    return "\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u9ED1\u8272\u724C\u66FF\u6362\u4E4B\u3002";
  },
  junkchigang(player) {
    if (player.storage.junkchigang) {
      return `\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u53D6\u6D88\u6B64\u9636\u6BB5\u3002\u7136\u540E\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\uFF1A\u9633\uFF0C\u6478\u724C\u9636\u6BB5\uFF1B<span class="bluetext">\u9634\uFF0C\u51FA\u724C\u9636\u6BB5\u3002</span>`;
    }
    return `\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u53D6\u6D88\u6B64\u9636\u6BB5\u3002\u7136\u540E\u4F60\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\uFF1A<span class="bluetext">\u9633\uFF0C\u6478\u724C\u9636\u6BB5</span>\uFF1B\u9634\uFF0C\u51FA\u724C\u9636\u6BB5\u3002`;
  }
};
const perfectPairs = {};
const voices = {};
const characterSort = {
  diy_yijiang: ["ns_huangchengyan", "ns_sunchensunjun", "ns_yuanxi", "ns_caoshuang"],
  diy_yijiang2: ["ns_chentai", "ns_huangwudie", "ns_sunyi", "ns_zhangning", "ns_yanghu"],
  diy_yijiang3: ["ns_ruanji", "ns_zanghong", "ns_limi", "ns_zhonglimu", "prp_zhugeliang"],
  diy_tieba: ["ns_zuoci", "ns_lvzhi", "ns_wangyun", "ns_nanhua", "ns_nanhua_left", "ns_nanhua_right", "ns_huamulan", "ns_huangzu", "ns_jinke", "ns_yanliang", "ns_wenchou", "ns_caocao", "ns_caocaosp", "ns_zhugeliang", "ns_wangyue", "ns_yuji", "ns_xinxianying", "ns_guanlu", "ns_simazhao", "ns_sunjian", "ns_duangui", "ns_zhangbao", "ns_masu", "ns_zhangxiu", "ns_lvmeng", "ns_shenpei", "ns_yujisp", "ns_yangyi", "ns_liuzhang", "ns_xinnanhua", "ns_luyusheng"],
  diy_graytest: ["diy_huanggai"],
  diy_fakenews: ["diy_wenyang", "ns_zhangwei", "ns_caimao", "ns_chengpu", "ns_sundeng", "ns_duji", "ns_mengyou"],
  diy_noname: ["huan_noname", "noname", "ns_shijian"],
  diy_trashbin: ["junk_guanyu", "junk_zhangrang", "old_bulianshi", "ol_maliang", "junk_liubei", "junk_huangyueying", "junk_lidian", "junk_duanwei", "junk_xuyou", "junk_liuyan", "zhangren"]
};
const characterSortTranslate = {
  diy_tieba: "\u5427\u53CB\u8BBE\u8BA1",
  diy_noname: "\u65E0\u540D\u4E13\u5C5E",
  diy_key: "\u8BBA\u5916",
  diy_yijiang: "\u8BBE\u8BA1\u6BD4\u8D5B2020",
  diy_yijiang2: "\u8BBE\u8BA1\u6BD4\u8D5B2021",
  diy_yijiang3: "\u8BBE\u8BA1\u6BD4\u8D5B2022",
  diy_graytest: "\u7070\u5EA6\u6D4B\u8BD5",
  diy_fakenews: "\u6740\u6D77\u6D41\u8A00",
  diy_trashbin: "\u5783\u573E\u6876"
};
game.import("character", function() {
  if (lib.config.characters.includes("diy")) {
    lib.group.add("key");
  }
  return {
    name: "diy",
    connect: true,
    connectBanned: ["ns_huamulan", "ns_yuji", "ns_duangui", "ns_liuzhang", "key_yuu"],
    character: { ...characters },
    characterSort: {
      diy: characterSort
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
