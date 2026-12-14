import { lib, game, get, ui, _status } from "noname";
const characters = {
  ol_zhonghui: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["olquanji", "olzili"]
  },
  ol_shen_huangzhong: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["shenyu", "huaren"],
    groupInGuozhan: "shu"
  },
  ol_sb_zhurong: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["olsbrenche", "olsbyalian"],
    names: "null|null"
  },
  ol_liufeng: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olxiansi", "olqinling"]
  },
  ol_bulianshi: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["olanxu", "olzhuiyi"]
  },
  ol_quancong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["olyaoming"]
  },
  ol_caoxiu: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["olqianju", "olqingxi"]
  },
  ol_guanping: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["longyin", "oljieyong"]
  },
  dm_zhangfei: {
    sex: "male",
    group: "shu",
    hp: 5,
    skills: ["olzhuohun", "olchenshi"]
  },
  ol_xiahoushi: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["olqiaoshi", "olyanyu"]
  },
  junk_zhangjiao: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["yizhao", "junksijun", "tianjie"],
    groupInGuozhan: "qun",
    dieAudios: ["shen_zhangjiao"]
  },
  shen_sunquan: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["junkyuheng", "junkdili"],
    groupInGuozhan: "wu"
  },
  shen_dianwei: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["juanjia", "qiexie", "cuijue"],
    groupInGuozhan: "wei"
  },
  ol_zhangliao: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["olduorui", "olzhiti"],
    groupInGuozhan: "wei",
    dieAudios: ["shen_zhangliao"]
  },
  shen_caopi: {
    sex: "male",
    group: "shen",
    hp: 5,
    skills: ["chuyuan", "dengji"],
    groupInGuozhan: "wei"
  },
  shen_zhenji: {
    sex: "female",
    group: "shen",
    hp: 3,
    skills: ["shenfu", "qixian"],
    groupInGuozhan: "wei"
  },
  ol_zhangsong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["olqiangzhi", "olxiantu"]
  },
  ol_jsrg_zhanghe: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olqiongtu", "olxianzhu"],
    doubleGroup: ["wei", "qun"],
    dieAudios: ["jsrg_zhanghe"]
  },
  ol_caojie: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["olshouxi", "olhuimin"]
  },
  ol_re_xinxianying: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["olcaishi", "olzhongjian"]
  },
  ol_sb_dongzhao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["olsbshunji", "olsbyishi"]
  },
  ol_sb_chengyu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["olsbliduan", "olsbdanchi"]
  },
  dm_caocao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["olbachao", "olfuzai"]
  },
  ol_sb_xizhicai: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["olsbxinchuan", "olsbjinjin"]
  },
  dm_sunquan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["olquanyu", "oltianen", "olqiangang"]
  },
  ol_sb_guojia: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["olsbdinglun", "olsbjieli"]
  },
  ol_re_yujin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["ol_zhenjun", "ol_yizhong"]
  },
  ol_jsrg_zhujun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olfendi", "oljuxiang"]
  },
  ol_jsrg_sunjian: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olpingtao", "oljuelie"],
    img: "image/character/jsrg_sunjian.jpg"
  },
  ol_jsrg_zhangliao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olzhengbing", "jsrgtuwei"],
    doubleGroup: ["wei", "qun"],
    dieAudios: ["jsrg_zhangliao"]
  },
  ol_sb_xuyou: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olsbqianfu", "olsbyushi", "olsbfenchao"]
  },
  ol_sb_lusu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["olsbduduan", "olsbyinglve", "olsbmengshi"]
  },
  ol_sb_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["olsbzhitian", "olsbwujing", "olsbzhijue"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  ol_sunluban: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["olzenhui", "oljiaojin"]
  },
  dm_lvbu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olduoqi", "olkuangmo", "olgangquan"]
  },
  dm_diaochan: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["olhuanhuo", "olqingshi"],
    names: "null|null"
  },
  ol_guohuanghou: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["oljiaozhao", "oldanxin"],
    names: "\u90ED|null"
  },
  ol_sb_xiaoqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["olmiluo", "oljueyan"],
    names: "\u6865|null"
  },
  dm_simayi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["olguifu", "olmoubian"],
    //,"olzhouxi"
    name: "\u53F8\u9A6C|\u61FF"
  },
  ol_madai: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mashu", "olqianxi"]
  },
  ol_sb_yl_luzhi: {
    sex: "male",
    group: "qun",
    hp: 3,
    maxHp: 4,
    skills: ["olsibing", "olliance"]
  },
  ol_guanzhang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olfuhun"],
    names: "\u5173|\u5174-\u5F20|\u82DE"
  },
  ol_jsrg_liuhong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olchaozheng", "olshenchong", "oljulian"],
    isZhugong: true,
    img: "image/character/jsrg_liuhong.jpg",
    dieAudios: ["jsrg_liuhong"]
  },
  ol_jsrg_zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["ollonglin", "olzhendan"],
    img: "image/character/jsrg_zhaoyun.jpg",
    dieAudios: ["jsrg_zhaoyun"]
  },
  ol_sb_jiaxu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olsbwance", "olsbchenzhi", "olsbluanchao"]
  },
  ol_sb_wenchou: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olsblunzhan", "olsbjuejue"]
  },
  ol_sb_zhangrang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olsblucun", "olsbtuisheng"],
    trashBin: ["sex:male_castrated"],
    dieAudios: ["3"]
  },
  ol_fuhuanghou: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["rezhuikong", "olqiuyuan"]
  },
  ol_guohuai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["oljingce"]
  },
  ol_sunxiu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["reyanzhu", "rexingxue", "xinzhaofu"],
    isZhugong: true
  },
  ol_sb_zhangxiu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olsbchoulie", "olsbzhuijiao"]
  },
  ol_sb_zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olsbnilan", "olsbjueya"]
  },
  ol_sb_zhangfei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olsbjingxian", "olsbxieyong"]
  },
  ol_sb_huangyueying: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["olsblixian", "olsbbingcai"]
  },
  ol_sb_jushou: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olsbguliang", "olsbxutu"]
  },
  ol_sb_gongsunzan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olsbjiaodi", "olsbbaojing"],
    names: "\u516C\u5B59|\u74D2"
  },
  ol_sb_dengai: {
    sex: "male",
    group: "wei",
    hp: 4,
    maxHp: 5,
    skills: ["olsbjigu", "olsbjiewan"]
  },
  ol_sb_dongzhuo: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olguanbian", "olxiongni", "olfengshang", "olzhibin"],
    isZhugong: true,
    dieAudios: ["3"]
  },
  ol_sb_huaxiong: {
    sex: "male",
    group: "qun",
    hp: 6,
    skills: ["olsbbojue", "olsbyangwei"]
  },
  ol_sb_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olsbjinming", "olsbxiaoshi", "olsbyanliang"],
    isZhugong: true
  },
  ol_sb_sunjian: {
    sex: "male",
    group: "wu",
    hp: 4,
    maxHp: 5,
    skills: ["olsbhulie", "olsbyipo"]
  },
  ol_sb_jiangwei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olsbzhuri", "olsbranji"]
  },
  ol_caozhang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["oljiangchi"],
    dieAudios: ["xin_caozhang"]
  },
  ol_jianyong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["olqiaoshui", "jyzongshi"],
    tempname: ["re_jianyong"],
    dieAudios: ["re_jianyong"]
  },
  ol_lingtong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["olxuanfeng"],
    tempname: ["re_lingtong"],
    dieAudios: ["re_lingtong"]
  },
  ol_sb_guanyu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olsbweilin", "olsbduoshou"]
  },
  ol_sb_taishici: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["olsbdulie", "olsbdouchan"],
    names: "\u592A\u53F2|\u6148"
  },
  ol_gaoshun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olxianzhen", "decadejinjiu"],
    dieAudios: ["re_gaoshun"]
  },
  ol_sb_yuanshao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olsbhetao", "olsbshenli", "olsbyufeng", "olsbshishou"],
    dieAudios: ["2"],
    isZhugong: true
  },
  ol_yufan: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["olzongxuan", "olzhiyan"]
  },
  ol_chengpu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["dclihuo", "olchunlao"],
    tempname: ["xin_chengpu"],
    dieAudios: ["xin_chengpu"]
  },
  ol_wangyi: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["olzhenlie", "olmiji"]
  },
  ol_sb_pangtong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["olsbhongtu", "olsbqiwu"],
    dieAudios: ["3"]
  },
  ol_fazheng: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["olxuanhuo", "olenyuan"]
  },
  ol_caifuren: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["olqieting", "xianzhou"],
    names: "\u8521|null"
  },
  ol_liru: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["oljuece", "olmieji", "dcfencheng"]
  },
  ol_liubiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olzishou", "olzongshi"]
  },
  ol_wuguotai: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["olganlu", "olbuyi"],
    names: "\u4E01|null"
  },
  ol_sb_kongrong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olsbliwen", "olsbzhengyi"]
  },
  ol_zhangchunhua: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["jueqing", "shangshi", "oljianmie"]
  },
  ol_caochong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["olchengxiang", "olrenxin"]
  },
  ol_caozhi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["reluoying", "oljiushi"]
  },
  ol_liaohua: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["oldangxian", "olfuli"]
  }
};
const cards = {
  chixueren: {
    derivation: "ol_shen_huangzhong",
    cardcolor: "heart",
    type: "equip",
    subtype: "equip1",
    distance: {
      attackFrom: -2,
      attackRange(card, player) {
        if (!player.hasSkill("shenyu", null, false, false)) {
          return 0;
        }
        return 3;
      }
    },
    loseDelay: false,
    cardPrompt(card, player) {
      var _a, _b;
      let str = lib.translate[card.name + "_info"];
      const vcard = card[card.cardSymbol];
      if (vcard) {
        const storage = (_b = (_a = vcard.storage) == null ? void 0 : _a.chixueren) == null ? void 0 : _b.filter((i) => get.translation(i) != i);
        if (storage == null ? void 0 : storage.length) {
          str += `<br><span class="yellowtext"><li>\u5DF2\u541E\u566C\u6280\u80FD\uFF1A${storage.map((i) => get.poptip(i)).join("\u3001")}</span>`;
        }
      }
      return str;
    },
    async onLose(event, trigger, player) {
      const { cards: cards2 } = event;
      if ((!event.getParent(2) || event.getParent(2).name != "swapEquip") && (event.getParent().type != "equip" || event.getParent().swapEquip)) {
        game.log(cards2, "\u88AB\u9500\u6BC1");
        await game.cardsGotoSpecial(cards2, false);
        if (event.getParent().type == "gain") {
          event.getParent(2).cards.removeArray(cards2);
        }
      }
    },
    ai: {
      equipValue(card, player) {
        if (!player.hasSkill("shenyu", null, false, false)) {
          return 0;
        }
        return 5;
      },
      basic: { equipValue: 5 }
    },
    skills: ["chixueren_skill"]
  },
  lusu_phaseZhunbei: {
    fullskin: true,
    noname: true
  },
  lusu_phaseJudge: {
    fullskin: true,
    noname: true
  },
  lusu_phaseDraw: {
    fullskin: true,
    noname: true
  },
  lusu_phaseUse: {
    fullskin: true,
    noname: true
  },
  lusu_phaseDiscard: {
    fullskin: true,
    noname: true
  },
  lusu_phaseJieshu: {
    fullskin: true,
    noname: true
  },
  sizhaojian: {
    derivation: "ol_sb_yuanshao",
    cardcolor: "diamond",
    fullskin: true,
    type: "equip",
    subtype: "equip1",
    async onLose(event, trigger, player) {
      const { cards: cards2 } = event;
      if (!lib.card.sizhaojian.inShanShanFestival() && (!event.getParent(2) || event.getParent(2).name != "swapEquip") && (event.getParent().type != "equip" || event.getParent().swapEquip)) {
        cards2.forEach((card) => {
          card.fix();
          card.remove();
          card.destroyed = true;
          game.log(card, "\u88AB\u9500\u6BC1\u4E86");
        });
      }
    },
    inShanShanFestival() {
      const date = /* @__PURE__ */ new Date();
      return date.getMonth() + 1 == 3 && date.getDate() >= 2 && date.getDate() <= 15;
    },
    distance: { attackFrom: -1 },
    ai: { basic: { equipValue: 7 } },
    skills: ["sizhaojian_skill"]
  }
};
const pinyins = {};
const skills = {
  //界钟会
  olquanji: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    frequent: true,
    locked: false,
    filter(event) {
      return event.num > 0;
    },
    getIndex: (event) => event.num,
    async content(event, trigger, player) {
      var _a;
      await player.draw();
      const target = _status.currentPhase;
      if (!(target == null ? void 0 : target.isIn())) {
        return;
      }
      const hs = target.getCards("h");
      if (!hs.length) {
        return;
      }
      const result = hs.length == 1 ? { bool: true, cards: hs } : await target.chooseCard({
        position: "h",
        forced: true,
        prompt: `\u6743\u8BA1\uFF1A\u5C06\u4E00\u5F20\u724C\u4F5C\u4E3A\u201C\u6743\u201D\u7F6E\u4E8E${get.translation(player)}\u6B66\u5C06\u724C\u4E0A`
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        await player.addToExpansion({ cards: result.cards, source: target, animate: "give", gaintag: [event.name] });
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile({ cards: cards2 });
      }
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.countExpansions("olquanji");
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      notemp: true,
      threaten: 0.8,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && (player.hasSkill("paiyi") || player.hasSkill("zili"))) {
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
              return [0.5, get.tag(card, "damage") * 1.5];
            }
            if (target.hp == 2) {
              return [1, get.tag(card, "damage") * 0.5];
            }
          }
        }
      }
    }
  },
  olzili: {
    skillAnimation: true,
    animationColor: "thunder",
    audio: 2,
    juexingji: true,
    trigger: {
      global: "phaseZhunbeiBegin"
    },
    forced: true,
    derivation: "olpaiyi",
    filter(event, player) {
      return player.countExpansions("olquanji") >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.chooseDrawRecover({
        num1: 2,
        num2: 1,
        forced: true,
        ai(event2, player2) {
          if (player2.hp == 1 && player2.getDamagedHp() > 1) {
            return "recover_hp";
          }
          return "draw_card";
        }
      });
      await player.loseMaxHp();
      await player.addSkills("olpaiyi");
    },
    ai: {
      combo: "olquanji"
    }
  },
  olpaiyi: {
    enable: "phaseUse",
    audio: 2,
    usable(skill, player) {
      return player.hasSkill("olpaiyi_twice") ? 2 : 1;
    },
    filter(event, player) {
      return player.countExpansions("olquanji") > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u6392\u5F02", player.getExpansions("olquanji"), "hidden");
      },
      backup(links, player) {
        return {
          audio: "olpaiyi",
          filterTarget: true,
          filterCard() {
            return false;
          },
          selectCard: -1,
          card: links[0],
          delay: false,
          content: lib.skill.olpaiyi.contentx,
          ai: {
            order: 10,
            result: {
              target(player2, target) {
                if (player2 != target) {
                  return 0;
                }
                if (player2.countCards("h") + 2 <= player2.hp + player2.countExpansions("olquanji")) {
                  return 1;
                }
                return 0;
              }
            }
          }
        };
      },
      prompt() {
        return "\u8BF7\u9009\u62E9\u3016\u6392\u5F02\u3017\u7684\u76EE\u6807";
      }
    },
    async contentx(event, trigger, player) {
      const { target } = event;
      const card = lib.skill.olpaiyi_backup.card;
      await player.loseToDiscardpile(card);
      const result = await player.chooseControl({
        prompt: `\u6743\u8BA1\uFF1A\u4EE4${get.translation(target)}\u6478\u4E24\u5F20\u724C\u6216\u5BF9\u5176\u9020\u6210\u4E00\u70B9\u4F24\u5BB3`,
        controls: ["\u6478\u724C", "\u4F24\u5BB3"],
        choice: get.damageEffect(target, player, player) > 0 ? 1 : 0
      }).forResult();
      if (typeof result.index == "number") {
        if (result.index == 0) {
          await target.draw({ num: 2 });
        } else {
          await target.damage();
        }
        if (target.countCards("h") > player.countCards("h")) {
          if (result.index == 0) {
            await target.damage();
          } else {
            await target.draw({ num: 2 });
          }
          player.addTempSkill("olpaiyi_twice", "phaseChange");
        }
      }
    },
    subSkill: {
      twice: { charlotte: true },
      backup: {}
    },
    ai: {
      order: 1,
      combo: "olquanji",
      result: {
        player: 1
      }
    }
  },
  //神黄忠
  shenyu: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      const vcard = get.autoViewAs({ name: "sha", isCard: true });
      return game.hasPlayer((target) => player.canUse(vcard, target, false, false));
    },
    direct: true,
    async content(event, trigger, player) {
      var _a;
      const vcard = get.autoViewAs({ name: "sha", isCard: true });
      const next = player.chooseUseTarget({
        card: vcard,
        nodistance: true,
        addCount: false,
        prompt: get.prompt2(event.name, player)
      }).set("logSkill", event.name).set("oncard", () => {
        var _a2, _b;
        const evt2 = get.event();
        (_b = (_a2 = evt2 == null ? void 0 : evt2.getParent) == null ? void 0 : _a2.call(evt2)) == null ? void 0 : _b.set("useCardEvent", evt2);
      });
      const result = await next.forResult();
      const evt = next.useCardEvent;
      if ((result == null ? void 0 : result.bool) && ((_a = evt.targets) == null ? void 0 : _a.length) == 1) {
        const {
          targets: [target]
        } = evt;
        if (!target.isIn()) {
          return;
        }
        let card = _status[event.name];
        if (!card) {
          card = game.createCard2("chixueren", "heart", 13);
          _status[event.name] = card;
        }
        if (!card._selfDestroyed && card.destoryed !== true && target.canEquip(card, true)) {
          await target.equip(card);
        }
      }
    },
    group: "shenyu_jieshu",
    subSkill: {
      jieshu: {
        audio: "shenyu",
        trigger: {
          global: "phaseJieshuBegin"
        },
        filter(event, player) {
          var _a;
          const card = _status.shenyu;
          if (!card || card._selfDestroyed || card.destoryed || get.position(card) !== "e" || get.owner(card) == player || !((_a = get.owner(card)) == null ? void 0 : _a.isIn())) {
            return false;
          }
          return (player.hasHistory("sourceDamage") || player.getHistory("useCard", (evt) => get.is.damageCard(evt.card)).length >= 2) && player.canEquip(card, true);
        },
        async cost(event, trigger, player) {
          const card = _status.shenyu;
          const choices = [];
          const { skill } = event;
          const target = get.owner(card);
          if (!(target == null ? void 0 : target.isIn())) {
            return;
          }
          const [left, right, left2, right2] = get.info("saodi").getTargets(player, target);
          if (target == left2) {
            choices.push("\u2196\u987A\u65F6\u9488");
          }
          if (target == right2) {
            choices.push("\u9006\u65F6\u9488\u2197");
          }
          choices.push("cancel2");
          const str = get.translation(target);
          const { control } = await player.chooseControl({
            controls: choices,
            prompt: get.prompt(skill, target),
            prompt2: `\u5C06${get.translation(card)}\u79FB\u52A8\u81F3\u4F60\u7684\u88C5\u5907\u533A\uFF08\u66FF\u6362\u539F\u88C5\u5907\uFF09\uFF0C\u83B7\u5F97${str}\u548C${str}\u4E0E\u4F60\u4E4B\u95F4\u89D2\u8272\u5404\u968F\u673A\u4E00\u5F20\u724C`,
            ai() {
              const evt = get.event();
              const { player: player2, target: target2 } = evt;
              let left3 = false, right3 = false;
              let eff_left = 0, eff_right = 0;
              const [left4, right4, left22, right22] = get.info("saodi").getTargets(player2, target2);
              if (target2 == left22) {
                for (const i of left4) {
                  if (i.countGainableCards(player2, "he")) {
                    left3 = true;
                    eff_left += get.effect(i, { name: "shunshou_copy2" }, player2, player2);
                  }
                }
              }
              if (target2 == right22) {
                for (const i of right4) {
                  if (i.countGainableCards(player2, "he")) {
                    right3 = true;
                    eff_right += get.effect(i, { name: "shunshou_copy2" }, player2, player2);
                  }
                }
              }
              let bool = true;
              if (left3 && right3) {
                if (eff_left > Math.max(0, eff_right)) {
                  return "\u2196\u987A\u65F6\u9488";
                }
                if (eff_right > Math.max(0, eff_left)) {
                  return "\u9006\u65F6\u9488\u2197";
                }
                return "cancel2";
              } else if (left3) {
                {
                  return eff_left > 0 ? "\u2196\u987A\u65F6\u9488" : "cancel2";
                }
              } else if (right3) {
                {
                  return eff_right > 0 ? "\u9006\u65F6\u9488\u2197" : "cancel2";
                }
              } else {
                return bool ? "cancel2" : 0;
              }
            }
          }).set("target", target).forResult();
          if (control === "cancel2") {
            return;
          }
          const targets = [target];
          game.log(player, "\u9009\u62E9\u4E86", "#g" + control);
          if (control == "\u9006\u65F6\u9488\u2197") {
            let current = target.getPrevious();
            while (current != player && current) {
              if (current.countGainableCards(player, "he")) {
                targets.push(current);
              }
              current = current.getPrevious();
            }
          } else {
            let current = target.getNext();
            while (current != player && current) {
              if (current.countGainableCards(player, "he")) {
                targets.push(current);
              }
              current = current.getNext();
            }
          }
          event.result = {
            bool: true,
            targets,
            cards: [card]
          };
        },
        async content(event, trigger, player) {
          const {
            cards: [card],
            targets
          } = event;
          await player.equip(card);
          await game.doAsyncInOrder(
            targets,
            async (target) => {
              return player.randomGain({ target, position: "he" });
            },
            () => 0
          );
        }
      }
    }
  },
  huaren: {
    audio: 2,
    limited: true,
    animationColor: "metal",
    skillAnimation: true,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      const check = (card) => get.subtype(card) == "equip1";
      return game.hasPlayer((target) => target == player ? target.hasCards("he", check) : target.hasCards("e", check));
    },
    async cost(event, trigger, player) {
      var _a;
      const check = (card) => get.subtype(card) == "equip1";
      const cards2 = game.filterPlayer().reduce((cards3, target) => {
        return [...cards3, ...target == player ? target.getCards("he", check) : target.getCards("e", check)];
      }, []);
      const result = await player.chooseButton({
        createDialog: [
          get.prompt2(event.skill),
          cards2,
          [
            (dialog) => {
              const buttons = dialog.buttons;
              buttons.forEach((button) => {
                game.createButtonCardsetion(get.translation(get.owner(button.link)), button);
              });
            },
            "handle"
          ]
        ],
        ai(button) {
          if (get.name(button.link) == "chixueren") {
            return 0;
          }
          return Math.random() - 0.5;
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        event.result = {
          bool: true,
          cards: result.links,
          targets: [get.owner(result.links[0])]
        };
      }
    },
    keepSkill: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const {
        cards: [card],
        targets: [target]
      } = event;
      const skills2 = get.skillsFromEquips([card]);
      const num = target.getEquipRange([card]);
      card.destroyed = true;
      await target.lose({ cards: [card], position: ui.special }).set("notrigger", true);
      player.markAuto(event.name + "_mark", skills2);
      player.addAdditionalSkill(event.name, skills2, true);
      await player.draw({ num });
    },
    subSkill: {
      mark: {
        charlotte: true,
        intro: {
          content(storage, player, skill) {
            return `\u5DF2\u89C6\u4E3A\u62E5\u6709\u6280\u80FD\uFF1A${get.translation(storage)}`;
          }
        }
      }
    }
  },
  chixueren_skill: {
    equipSkill: true,
    forced: true,
    trigger: {
      source: "damageBegin1",
      player: "equipAfter"
    },
    filter(event, player) {
      var _a;
      if (event.name == "equip") {
        return get.skillsFromEquips([event.card]).includes("chixueren_skill") && player.hasHistory("lose", (evt) => {
          var _a2;
          return evt.getlx == false && evt.type == "equip" && evt.getParent() == event && ((_a2 = evt.es) == null ? void 0 : _a2.length) > 0;
        });
      } else {
        event.player;
        return ((_a = event.card) == null ? void 0 : _a.name) == "sha" && event.checkChixueren && game.getGlobalHistory("everything", (evt) => {
          var _a2;
          return evt.name == "damage" && evt.source == player && ((_a2 = evt.card) == null ? void 0 : _a2.name) == "sha" && evt.checkChixueren;
        }).indexOf(event) == 0;
      }
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      if (trigger.name == "equip") {
        const { card } = trigger;
        const { cards: cards2 } = card;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.chixueren) {
          return;
        }
        const loseCards = (_c = (_b = player.getHistory("lose", (evt) => {
          var _a2;
          return evt.getlx == false && evt.type == "equip" && evt.getParent() == trigger && ((_a2 = evt.es) == null ? void 0 : _a2.length) > 0;
        })) == null ? void 0 : _b[0]) == null ? void 0 : _c.es;
        if (loseCards.some((card2) => get.subtype(card2) == "equip1")) {
          const skills2 = get.skillsFromEquips(loseCards.filter((card2) => get.subtype(card2) == "equip1"));
          const addSkill = (card2) => {
            game.broadcastAll(
              (card3, skills3) => {
                var _a2;
                (_a2 = card3.storage) != null ? _a2 : card3.storage = {};
                card3.storage.chixueren = skills3;
                if (!Array.isArray(card3.skills)) {
                  card3.skills = [...get.info(card3).skills, ...skills3];
                } else {
                  card3.skills.addArray(skills3);
                }
              },
              card2,
              skills2
            );
          };
          if (!(skills2 == null ? void 0 : skills2.length)) {
            game.log(card, "\u5403\u4E86\u4E2A\u5BC2\u5BDE");
          } else {
            game.log(
              card,
              "\u541E\u566C\u4E86\u6280\u80FD",
              `#g${skills2.map((i) => `\u3016${get.translation(i)}\u3017`).join("\u3001")}`
            );
          }
          addSkill(card);
          if (get.is.ordinaryCard(card)) {
            addSkill(cards2[0]);
          }
          if (player.getVCards("e").includes(card)) {
            player.addEquipTrigger(card);
          }
        }
      } else {
        trigger.num++;
      }
    }
  },
  //谋祝融
  olsbrenche: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countDiscardableCards(player, "he") >= get.info("olsbrenche").getShaLength() && game.hasPlayer((current) => current != player && current.hasCards("he"));
    },
    getShaLength() {
      return Math.max(
        1,
        get.discarded().filter((card) => card.name == "sha").filterInD("d").length
      );
    },
    usable(skill, player) {
      return get.info(skill).getShaLength();
    },
    filterCard: lib.filter.cardDiscardable,
    position: "he",
    discard: false,
    lose: false,
    delay: false,
    selectCard() {
      return get.info("olsbrenche").getShaLength();
    },
    check(card) {
      if (card.name == "sha") {
        return 4 - get.value(card);
      }
      return 8 - get.value(card);
    },
    filterTarget(card, player, target) {
      return target != player && target.hasCards("he");
    },
    selectTarget() {
      return [1, get.info("olsbrenche").getShaLength()];
    },
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      const { cards: cards2 } = await player.modedDiscard(event.cards).forResult();
      if (cards2 == null ? void 0 : cards2.some((card) => card.name != "sha")) {
        await player.draw();
      }
      await game.doAsyncInOrder(targets, async (target) => {
        var _a;
        const result = await target.chooseToDiscard({
          forced: true,
          prompt: `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3016\u5203\u63A3\u3017\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u82E5\u4E0D\u4E3A\u3010\u6740\u3011\uFF0C\u5176\u6478\u4E00\u5F20\u724C`,
          position: "he",
          ai(card) {
            return 8 - get.value(card);
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          const cards3 = result.cards;
          if (cards3 == null ? void 0 : cards3.some((card) => card.name != "sha")) {
            await player.draw();
          }
        }
      });
    },
    ai: {
      order: 13,
      result: {
        player: 1,
        target: -1
      }
    }
  },
  olsbyalian: {
    audio: 2,
    trigger: { player: "phaseAnyEnd" },
    filter(event, player) {
      const card = get.autoViewAs({ name: "sha", nature: "fire", isCard: true }, "unsure");
      const num = get.info("olsbrenche").getShaLength();
      const bool = game.hasPlayer((current) => current.countCards("h") <= num && player.canUse(card, current, false, false));
      return bool && player.hasHistory("lose", (evt) => {
        var _a;
        const evt2 = evt.relatedEvent || evt.getParent();
        if (evt2.name == "useCard" && evt2.player == player && evt2.card.name == "sha") {
          return;
        }
        return ((_a = evt.cards2) == null ? void 0 : _a.length) && evt.cards2.some((card2) => card2.name == "sha") && evt.getParent(event.name) == event;
      });
    },
    async cost(event, trigger, player) {
      const card = get.autoViewAs({ name: "sha", nature: "fire", isCard: true }, "unsure");
      const num = get.info("olsbrenche").getShaLength();
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: `\u5BF9\u4EFB\u610F\u540D\u624B\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E${num}\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011`,
        filterTarget(card2, player2, target) {
          const { num: num2, cardx } = get.event();
          return target.countCards("h") <= num2 && player2.canUse(cardx, target, false, false);
        },
        selectTarget: [1, Infinity],
        ai(target) {
          const { player: player2, cardx } = get.event();
          return get.effect(target, cardx, player2, player2);
        }
      }).set("num", num).set("cardx", card).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets;
      const card = get.autoViewAs({ name: "sha", nature: "fire", isCard: true }, "unsure");
      await player.useCard({ card, targets });
    }
  },
  //界步练师
  olanxu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.countPlayer((current) => get.info("olanxu").filterTarget(null, player, current)) > 1;
    },
    filterTarget(card, player, target) {
      if (player == target) {
        return target.hasGainableCards(player, "e");
      }
      return target.hasGainableCards(player, "he");
    },
    selectTarget: 2,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      var _a;
      const { targets } = event;
      for (const target2 of targets.sortBySeat()) {
        await player.gainPlayerCard({ target: target2, position: player == target2 ? "e" : "he", forced: true });
      }
      if (targets[0].countCards("h") === targets[1].countCards("h")) {
        return;
      }
      const target = targets[0].countCards("h") > targets[1].countCards("h") ? targets[1] : targets[0];
      if (player.hasCards("he") && (target == null ? void 0 : target.isIn())) {
        const result = await player.chooseCard({
          prompt: `\u5B89\u6064\uFF1A\u5C55\u793A\u4E00\u5F20\u724C\u5E76\u5C06\u5176\u4EA4\u7ED9${get.translation(target)}`,
          position: "he",
          forced: true,
          ai(card) {
            const { player: player2, target: target2 } = get.event();
            if (get.attitude(player2, target2) > 0) {
              return get.value(card) * (get.suit(card) !== "spade" ? 2 : 1);
            }
            return -get.value(card);
          }
        }).set("target", target).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          const card = result.cards[0];
          await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
          if (player != target) {
            await player.give(card, target);
          }
          if (get.suit(card) != "spade") {
            await player.draw({ num: 1 });
          }
        }
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1,
        target(player, target) {
          var num = target.countCards("h");
          var att = get.attitude(player, target);
          if (ui.selected.targets.length == 0) {
            if (att > 0) {
              return -1;
            }
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
              var num2 = players[i].countCards("h");
              var att2 = get.attitude(player, players[i]);
              if (att2 >= 0 && num2 < num) {
                return -1;
              }
            }
            return 0;
          } else {
            return 1;
          }
        }
      }
    }
  },
  olzhuiyi: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.players.length > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E09\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B",
        filterTarget: lib.filter.notMe,
        ai(target) {
          const player2 = get.player();
          let num = get.attitude(player2, target);
          if (num > 0) {
            if (target.getHp() == 1) {
              num += 2;
            }
            if (target.isDamaged()) {
              num += 2;
            }
          }
          return num;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const {
        targets: [target]
      } = event;
      await target.draw({ num: 3 });
      await target.recover();
      player.addSkill(event.name + "_die");
      player.markAuto(event.name + "_die", [target]);
    },
    subSkill: {
      die: {
        charlotte: true,
        onremove: true,
        forceDie: true,
        audio: "olzhuiyi",
        skillAnimation: true,
        animationColor: "wood",
        trigger: { player: "die" },
        filter(event, player) {
          return player.getStorage("olzhuiyi_die").some((target) => target.isIn());
        },
        prompt2(event, player) {
          const targets = player.getStorage("olzhuiyi_die").filter((target) => target.isIn());
          return `\u4EE4${get.translation(targets)}\u6478\u4E09\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B`;
        },
        logTarget(event, player) {
          return player.getStorage("olzhuiyi_die").filter((target) => target.isIn()).sortBySeat();
        },
        async content(event, trigger, player) {
          const targets = event.targets;
          await game.doAsyncInOrder(targets, async (target) => {
            await target.draw({ num: 3 });
            await target.recover();
          });
        }
      }
    }
  },
  //界刘封
  olxiansi: {
    audio: 4,
    logAudio: () => 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current.hasCards("he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u9009\u62E9\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5C06\u5176\u5171\u8BA1\u81F3\u591A\u4E24\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A",
        selectTarget: [1, 2],
        filterTarget(card, player2, target) {
          return target.hasCards("he");
        },
        ai(target) {
          return get.effect(target, { name: "guohe_copy", position: "he" }, target, get.player());
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const targets = event.targets.sortBySeat();
      const prompt = `\u5C06${get.translation(targets)}\u81F3\u591A\u4E24\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A`;
      let dialog = ["\u9677\u55E3\uFF1A" + prompt];
      for (const target of targets) {
        if (target.hasCards("h")) {
          const cards2 = target.getCards("h");
          dialog.push(`<div class="text center">${get.translation(target)}\u7684\u624B\u724C</div>`);
          if (player.hasSkillTag("viewHandcard", null, target, true)) {
            dialog.push(cards2);
          } else {
            dialog.push([cards2.slice(0).randomSort(), "blank"]);
          }
        }
        if (target.hasCards("e")) {
          const cards2 = target.getCards("e");
          dialog.push(`<div class="text center">${get.translation(target)}\u7684\u88C5\u5907</div>`);
          dialog.push(cards2);
        }
      }
      const result = await player.chooseButton({
        createDialog: dialog,
        selectButton: [1, 2],
        ai(button) {
          const card = button.link;
          return get.value(card);
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const cards2 = result.links;
        let cardx = cards2.slice(0), owner = get.owner(cards2[0]);
        if (owner == get.owner(cards2[1])) {
          await player.addToExpansion({
            cards: cardx,
            source: owner,
            animate: "give",
            gaintag: ["olxiansi"]
          });
        } else {
          for (const card of cards2) {
            owner = get.owner(card);
            await player.addToExpansion({
              cards: [card],
              source: owner,
              animate: "give",
              gaintag: ["olxiansi"]
            });
          }
        }
      }
    },
    global: "olxiansi_sha",
    group: "olxiansi_x",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    ai: {
      threaten: 2
    },
    subSkill: {
      x: {},
      sha: {
        audio: "olxiansi",
        logAudio: () => ["olxiansi3.mp3", "olxiansi4.mp3"],
        enable: "chooseToUse",
        viewAs: {
          name: "sha",
          isCard: true
        },
        filter(event, player) {
          return game.hasPlayer((current) => current.hasSkill("olxiansi_x") && current.getExpansions("olxiansi").length > 1 && event.filterTarget({ name: "sha" }, player, current));
        },
        filterTarget(card, player, target) {
          let bool = false;
          const players = ui.selected.targets.slice(0);
          for (const current of players) {
            if (current.hasSkill("olxiansi_x") && current.getExpansions("olxiansi").length > 1) {
              bool = true;
            }
          }
          if (!bool && (!target.hasSkill("olxiansi_x") || target.getExpansions("olxiansi").length <= 1)) {
            return false;
          }
          return _status.event._backup.filterTarget.apply(this, arguments);
        },
        filterCard() {
          return false;
        },
        selectCard: -1,
        complexSelect: true,
        forceaudio: true,
        prompt: "\u5F03\u7F6E\u4E00\u540D\u6709\u3010\u9006\u3011\u7684\u89D2\u8272\u7684\u4E24\u5F20\u3010\u9006\u3011\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9\u5305\u542B\u5176\u5728\u5185\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u3002",
        delay: false,
        log: false,
        async precontent(event, trigger, player) {
          const targets = event.result.targets.filter((current) => current.getExpansions("olxiansi").length > 1 && current.hasSkill("olxiansi_x"));
          if (!targets.length) {
            return;
          }
          let target;
          if (targets.length == 1) {
            target = targets[0];
          } else {
            const result = await player.chooseTarget({
              prompt: "\u9009\u62E9\u5F03\u7F6E\u3010\u9677\u55E3\u3011\u724C\u7684\u76EE\u6807",
              filterTarget(card, player2, target2) {
                return get.event().list.includes(target2);
              },
              forced: true,
              ai(target2) {
                const player2 = get.player();
                return get.attitude(player2, target2);
              }
            }).set("list", targets).forResult();
            if (!result.bool || !result.targets.length) {
              return;
            }
            target = result.targets[0];
          }
          let links;
          if (target.getExpansions("olxiansi").length == 2) {
            links = target.getExpansions("olxiansi").slice(0);
          } else {
            const result = await player.chooseCardButton("\u79FB\u53BB\u4E24\u5F20\u201C\u9006\u201D", 2, target.getExpansions("olxiansi"), true).forResult();
            if (!result.bool) {
              return;
            }
            links = result.links;
          }
          player.logSkill("olxiansi_sha", target);
          await target.loseToDiscardpile(links);
        },
        ai: {
          order() {
            return get.order({ name: "sha" }) + 0.05;
          }
        }
      }
    }
  },
  olqinling: {
    audio: 2,
    enable: "chooseToUse",
    usable: 1,
    locked: false,
    mod: {
      cardUsable(card) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.olqinling) {
          return Infinity;
        }
      }
    },
    filter(event, player) {
      if (!player.hasDiscardableCards(player, "he")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[2] != "sha") {
          return false;
        }
        return event.filterCard(
          get.autoViewAs(
            {
              name: info[2],
              nature: info[3],
              isCard: true,
              storage: { olqinling: true }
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
          if (info[2] != "sha") {
            return false;
          }
          return event.filterCard(
            get.autoViewAs(
              {
                name: info[2],
                nature: info[3],
                storage: { olqinling: true }
              },
              "unsure"
            ),
            player,
            event
          );
        });
        return ui.create.dialog("\u4FB5\u51CC", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2],
            nature: button.link[3],
            storage: { olqinling: true }
          },
          player,
          _status.event.getParent()
        );
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        const player = get.player();
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          filterCard: lib.filter.cardDiscardable,
          audio: "olqinling",
          popname: true,
          check(card) {
            return 8 - get.value(card);
          },
          position: "he",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true,
            suit: "none",
            color: "none",
            number: null
          },
          log: false,
          ignoreMod: true,
          async precontent(event, trigger, player2) {
            player2.logSkill("olqinling");
            event.getParent().addCount = false;
            const { cards: cards2 } = event.result;
            await player2.modedDiscard(cards2);
            event.result.cards = [];
            player2.when({ player: "useCardAfter" }).filter((evt) => evt.getParent() == event.getParent()).step(async (event2, trigger2, player3) => {
              if (player3.hasHistory("sourceDamage", (evt) => evt.card == trigger2.card)) {
                await player3.draw({ num: 1 });
              } else {
                await player3.addToExpansion({
                  cards: cards2,
                  source: player3,
                  animate: "give",
                  gaintag: ["olxiansi"]
                });
              }
            });
          }
        };
      },
      prompt(links, player) {
        return "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u89C6\u4E3A\u4F7F\u7528" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]);
      }
    },
    hiddenCard(player, name2) {
      return name2 == "sha" && player.hasDiscardableCards(player, "he");
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      skillTagFilter(player) {
        if (!player.hasDiscardableCards(player, "he")) {
          return false;
        }
      },
      order: 3,
      result: {
        player: 1
      }
    }
  },
  //界全琮
  olyaoming: {
    audio: 2,
    derivation: ["olzhenshan"],
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    usable: 1,
    async cost(event, trigger, player) {
      const next = player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          let bool = false;
          if (player2.countCards("h") <= target.countCards("h")) {
            bool = target.hasDiscardableCards(player2, "he");
          }
          if (player2.countCards("h") >= target.countCards("h")) {
            bool = true;
          }
          return bool;
        },
        ai(target) {
          let eff = 0;
          const player2 = get.player();
          if (player2.countCards("h") >= target.countCards("h")) {
            eff += get.effect(target, { name: "draw" }, player2, player2);
          }
          if (player2.countCards("h") <= target.countCards("h")) {
            eff += get.effect(target, { name: "guohe_copy2" }, player2, player2);
          }
          if (!player2.getStorage("olyaoming_effect").includes(target)) {
            eff += 2;
          }
          return eff;
        }
      });
      next.targetprompt2.add((target) => {
        if (!target.classList.contains("selectable")) {
          return;
        }
        let str = "";
        const player2 = get.player();
        if (player2.countCards("h") >= target.countCards("h")) {
          str += "\u6478\u724C";
        }
        if (player2.countCards("h") <= target.countCards("h")) {
          str += "\u5F03\u724C";
        }
        return str;
      });
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      if (player.countCards("h") <= target.countCards("h")) {
        await player.discardPlayerCard({ target, position: "he", forced: true });
      }
      if (player.countCards("h") >= target.countCards("h")) {
        await target.draw();
      }
      if (_status.currentPhase == target) {
        player.addTempSkill("olzhenshan");
      }
      player.addSkill(event.name + "_effect");
      player.markAuto(event.name + "_effect", target);
    },
    subSkill: {
      effect: {
        forced: true,
        charlotte: true,
        popup: false,
        trigger: {
          global: ["phaseBeginStart"]
        },
        intro: {
          content: `$\u7684\u56DE\u5408\u5185\uFF0C\u4F60\u89C6\u4E3A\u62E5\u6709\u6280\u80FD${get.poptip("olzhenshan")}\u3002`
        },
        filter(event, player) {
          return player.getStorage("olyaoming_effect").includes(event.player);
        },
        async content(event, trigger, player) {
          player.addTempSkill("olzhenshan");
        }
      }
    }
  },
  olzhenshan: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (event.type == "wuxie") {
        return false;
      }
      const nh = player.countCards("h");
      if (!game.hasPlayer(function(current) {
        return current != player && current.countCards("h") < nh;
      })) {
        return false;
      }
      for (const i of lib.inpile) {
        if (get.type(i) != "basic") {
          continue;
        }
        const card = { name: i, isCard: true };
        if (event.filterCard(card, player, event)) {
          return true;
        }
        if (i == "sha") {
          for (const j of lib.inpile_nature) {
            card.nature = j;
            if (event.filterCard(card, player, event)) {
              return true;
            }
          }
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        for (const i of lib.inpile) {
          if (get.type(i) != "basic") {
            continue;
          }
          const card = { name: i, isCard: true };
          if (event.filterCard(card, player, event)) {
            list.push(["\u57FA\u672C", "", i]);
          }
          if (i == "sha") {
            for (const j of lib.inpile_nature) {
              card.nature = j;
              if (event.filterCard(card, player, event)) {
                list.push(["\u57FA\u672C", "", i, j]);
              }
            }
          }
        }
        return ui.create.dialog("\u632F\u8D61", [list, "vcard"], "hidden");
      },
      check(button) {
        const player = _status.event.player;
        const card = { name: button.link[2], nature: button.link[3] };
        if (card.name == "jiu") {
          return 0;
        }
        if (game.hasPlayer(function(current) {
          return get.effect(current, card, player, player) > 0;
        })) {
          if (card.name == "sha") {
            const eff = player.getUseValue(card);
            if (eff > 0) {
              return 2.9 + eff / 10;
            }
            return 0;
          } else if (card.name == "tao" || card.name == "shan") {
            return 4;
          }
        }
        return 0;
      },
      backup(links, player) {
        return {
          filterCard: () => false,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true,
            storage: {
              olzhenshan: player
            }
          },
          selectCard: -1,
          log: false,
          async precontent(event, trigger, player2) {
            const result = await player2.chooseTarget({
              prompt: "\u8D48\u8D61\uFF1A\u9009\u62E9\u4E00\u540D\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\u4EA4\u6362\u624B\u724C",
              filterTarget(card, player3, target) {
                return target != player3 && target.countCards("h") < player3.countCards("h");
              },
              forced: true,
              ai(target) {
                return get.attitude(get.player(), target) * Math.sqrt(target.countCards("h") + 1);
              }
            }).forResult();
            if (result == null ? void 0 : result.bool) {
              player2.logSkill("olzhenshan", result.targets);
              await player2.swapHandcards(result.targets[0]);
              player2.addTempSkill("olzhenshan_restore");
            } else {
              event.result.cancel = true;
            }
          }
        };
      },
      prompt(links, player) {
        return "\u9009\u62E9" + get.translation(links[0][3] || "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u7684\u76EE\u6807";
      }
    },
    ai: {
      order() {
        const player = _status.event.player;
        const event = _status.event;
        const nh = player.countCards("h");
        if (game.hasPlayer(function(current) {
          return get.attitude(player, current) > 0 && current.countCards("h") < nh;
        })) {
          if (event.type == "dying") {
            if (event.filterCard({ name: "tao" }, player, event)) {
              return 0.5;
            }
          } else {
            if (event.filterCard({ name: "tao" }, player, event) || event.filterCard({ name: "shan" }, player, event)) {
              return 4;
            }
            if (event.filterCard({ name: "sha" }, player, event)) {
              return 2.9;
            }
          }
        }
        return 0;
      },
      save: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (player.getStat().skill.olzhenshan > 0) {
          return false;
        }
        const nh = player.countCards("h");
        return game.hasPlayer(function(current) {
          return current != player && current.countCards("h") < nh;
        });
      },
      result: {
        player(player) {
          if (_status.event.type == "dying") {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      restore: {
        charlotte: true,
        trigger: {
          global: ["useCardAfter", "respondAfter"]
        },
        filter(event, player) {
          var _a, _b;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.olzhenshan) == player;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.refreshSkill("olyaoming");
        }
      }
    }
  },
  //界曹休
  olqianju: {
    audio: 2,
    mod: {
      globalFrom(from, to, distance) {
        return distance - from.getDamagedHp();
      },
      cardUsable(card, player, num) {
        if (card.name == "sha" && !game.hasPlayer((target) => target != player && !player.inRange(target))) {
          return num + 1;
        }
      }
    }
  },
  olqingxi: {
    audio: 2,
    trigger: {
      source: "damageBegin1"
    },
    filter(event, player) {
      var _a, _b, _c;
      return ((_a = event.card) == null ? void 0 : _a.name) == "sha" && ((_c = (_b = event.getParent((evt) => evt.name == "useCard" && evt.card == event.card, true)) == null ? void 0 : _b.targets) == null ? void 0 : _c.includes(event.player));
    },
    logTarget: "player",
    check(event, player) {
      return get.damageEffect(event.player, player, player) > 0;
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      let result;
      if (player.getEquips(1).length > 0) {
        result = { index: 2 };
      } else if (!target.hasDiscardableCards(target, "he") || !player.getAttackRange()) {
        result = { index: 1 };
      } else {
        result = await target.chooseControl({
          choiceList: [`\u5F03\u7F6E${get.cnNumber(player.getAttackRange())}\u5F20\u724C`, `\u6B64\u6B21\u4F24\u5BB3+1`],
          choice: (() => {
            if (target.hp == 1) {
              return 0;
            }
            if (player.getAttackRange() > 2) {
              return 1;
            }
            return 0;
          })(),
          prompt: `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u503E\u88AD\u3011\uFF0C\u8BF7\u9009\u62E9\u4E00\u9879`
        }).forResult();
      }
      if (typeof result.index !== "number") {
        return;
      }
      if (result.index % 2 == 0) {
        await target.chooseToDiscard({
          forced: true,
          position: "he",
          selectCard: player.getAttackRange()
        }).forResult();
      }
      if (result.index > 0) {
        trigger.num++;
      }
      if (result.index == 2) {
        await player.modedDiscard({ cards: player.getEquips(1) });
      }
    }
  },
  //界关平
  oljieyong: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    viewAsFilter(player) {
      return player.countCards("h", { color: "red" }) == 1;
    },
    viewAs: {
      name: "sha"
    },
    filterCard(card, player) {
      return get.color(card) == "red";
    },
    selectCard: -1
  },
  //魔张飞
  olzhuohun: {
    audio: 6,
    forced: true,
    mod: {
      cardname(card, player) {
        if (_status.currentPhase == player && card.name == "shan") {
          return "sha";
        }
      }
    },
    trigger: {
      global: ["changeHpAfter", "loseMaxHpAfter", "gainMaxHpAfter"]
    },
    filter(event, player) {
      if (_status.currentPhase != player) {
        return false;
      }
      const curColor = get.hpColor(event.player);
      const prevColor = get.hpColor({ hp: event.originalHp, maxHp: event.originalMaxHp });
      if (curColor == prevColor) {
        return false;
      }
      const list = [];
      for (const evt of _status.globalHistory[_status.globalHistory.length - 1]["everything"]) {
        if (!["changeHp", "gainMaxHp", "loseMaxHp"].includes(evt.name)) {
          continue;
        }
        if (evt.player != event.player) {
          continue;
        }
        const { originalHp, originalMaxHp, changedHp, changedMaxHp } = evt;
        const cur = get.hpColor({ hp: originalHp + changedHp, maxHp: originalMaxHp + changedMaxHp });
        const prev = get.hpColor({ hp: originalHp, maxHp: originalMaxHp });
        if (cur == prev || list.includes(cur)) {
          continue;
        }
        list.add(cur);
        if (cur == curColor && evt == event) {
          return true;
        }
      }
      return false;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        targets: [target],
        name: name2
      } = event;
      const bool = player.storage[name2];
      if (!bool) {
        await player.draw();
      } else {
        await player.drawTo(player.maxHp);
        const color = get.hpColor(trigger.player);
        switch (color) {
          case "green":
            target.addTempSkill(`${name2}_draw`);
            break;
          case "yellow":
            target.addTempSkill("fengyin");
            break;
          case "red":
            if (!game.hasPlayer2((i) => i.isDying())) {
              await target.loseHp(target.getHp());
            }
            break;
        }
      }
    },
    subSkill: {
      draw: {
        charlotte: true,
        forced: true,
        mark: true,
        intro: {
          content: "\u672C\u56DE\u5408\u6478\u724C\u6539\u4E3A\u4ECE\u724C\u5806\u83B7\u5F97\u7B49\u91CF\u3010\u6740\u3011"
        },
        trigger: {
          player: "drawBefore"
        },
        async content(event, trigger, player) {
          trigger.cancel();
          const { num } = trigger;
          const cards2 = [];
          for (let i = 0; i < num; i++) {
            const card = get.cardPile2((card2) => get.name(card2) == "sha" && !cards2.includes(card2));
            if (card) {
              cards2.push(card);
            } else {
              break;
            }
          }
          if (cards2.length) {
            await player.gain({ cards: cards2, animate: "gain2" });
          } else {
            player.chat("\u662F\u554A\uFF0C\u6478\u4EC0\u4E48");
          }
        }
      }
    }
  },
  olchenshi: {
    audio: 3,
    forced: true,
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    filter(event, player, name2) {
      const { card } = event;
      const checkCard = (card2) => {
        return ["sha", "juedou"].includes(get.name(card2));
      };
      if (!card || !checkCard(card) || player.hasSkill("olrumo", null, false, false)) {
        return false;
      }
      return player.getAllHistory(name2 == "damageSource" ? "sourceDamage" : "damage", (evt) => {
        return evt.card && checkCard(evt.card);
      }).reduce((sum, evt) => sum + evt.num, 0) >= 3;
    },
    skillAnimation: true,
    animationColor: "red",
    async content(event, trigger, player) {
      await player.recover();
      player.setStorage("olzhuohun", true);
      game.log(player, "\u4FEE\u6539\u4E86\u3016\u707C\u9B42\u3017");
      player.addSkill("olrumo");
    },
    group: ["olchenshi_useCard"],
    subSkill: {
      useCard: {
        audio: "olchenshi",
        forced: true,
        trigger: {
          player: ["useCard2"],
          global: ["useCard0"]
        },
        filter(event, player, name2) {
          const { card, targets } = event;
          if (get.name(card) != "sha" || get.color(card) != "black") {
            return false;
          }
          if (name2 == "useCard2") {
            return game.hasPlayer((target) => {
              return !targets.includes(target) && get.hpColor(target) != get.hpColor(player) && lib.filter.targetEnabled2(card, player, target);
            });
          }
          return event.player == player ? targets.some((target) => get.hpColor(target) == get.hpColor(player)) : get.hpColor(event.player) == get.hpColor(player) && targets.includes(player);
        },
        async content(event, trigger, player) {
          var _a;
          const { card, targets, cards: cards2 } = trigger;
          if (event.triggername == "useCard2") {
            const result = await player.chooseTarget({
              prompt: `\u778B\u89C6\uFF1A\u4E3A${get.translation(card)}\u589E\u52A0\u4EFB\u610F\u4E2A\u76EE\u6807`,
              selectTarget: [1, Infinity],
              filterTarget(card2, player2, target) {
                return !get.event().targets.includes(target) && get.hpColor(target) != get.hpColor(player2) && lib.filter.targetEnabled2(get.event().card, player2, target);
              },
              ai(target) {
                return get.effect(target, get.event().card, get.player(), get.player());
              }
            }).set("targets", targets).set("card", card).forResult();
            if (result.bool && ((_a = result.targets) == null ? void 0 : _a.length)) {
              const { targets: targets2 } = result;
              player.line(targets2);
              trigger.targets.addArray(targets2);
              game.log(targets2, "\u6210\u4E3A", card, "\u7684\u989D\u5916\u76EE\u6807");
            }
          } else {
            if (trigger.addCount !== false) {
              trigger.addCount = false;
              const stat = trigger.player.getStat().card, name2 = card.name;
              if (typeof stat[name2] == "number") {
                stat[name2]--;
              }
            }
            trigger.card.name = "juedou";
            delete trigger.card.nature;
            for (const node of cards2) {
              const clone = node.clone;
              if (clone) {
                ui.create.cardTempName(card, clone);
              }
            }
          }
        }
      }
    }
  },
  //界夏侯氏
  olqiaoshi: {
    audio: 2,
    trigger: {
      global: "phaseJieshuBegin"
    },
    logTarget: () => _status.currentPhase,
    filter(event, player) {
      var _a;
      return (_a = _status.currentPhase) == null ? void 0 : _a.isIn();
    },
    check(event, player) {
      return get.attitude(player, _status.currentPhase) > 0;
    },
    async content(event, trigger, player) {
      let { targets } = event;
      targets = [player, ...targets];
      await game.asyncDraw(targets);
      if (targets[0].countCards("h") != targets[1].countCards("h")) {
        player.tempBanSkill(event.name, "roundStart");
      }
    },
    ai: {
      expose: 0.25,
      tag: {
        draw: 1
      }
    }
  },
  olyanyu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCard((card) => get.name(card) == "sha" && player.canRecast(card), "h");
    },
    filterCard: (card, player) => get.name(card) == "sha" && player.canRecast(card),
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      await player.recast(event.cards);
    },
    ai: {
      order: 1,
      result: {
        player: 1
      }
    },
    group: ["olyanyu_draw"],
    subSkill: {
      draw: {
        audio: "olyanyu",
        trigger: {
          player: "phaseUseEnd"
        },
        filter(event, player) {
          return player.getHistory("lose", (evt) => evt.getParent("phaseUse") == event).reduce((list, evt) => list.addArray(evt.cards2.filter((card) => get.name(card) == "sha")), []).length >= 2 && game.hasPlayer((target) => target.sex == "male");
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget({
            prompt: get.prompt(event.skill),
            prompt2: "\u4EE4\u4E00\u540D\u7537\u6027\u89D2\u8272\u6478\u4E24\u5F20\u724C",
            filterTarget(card, player2, target) {
              return target.sex == "male";
            },
            ai(target) {
              return get.effect(target, { name: "draw" }, get.player(), get.player());
            }
          }).forResult();
        },
        async content(event, trigger, player) {
          const {
            targets: [target]
          } = event;
          await target.draw({ num: 2 });
        }
      }
    }
  },
  //神典韦
  juanjia: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && player.hasEnabledSlot(2);
    },
    async content(event, trigger, player) {
      await player.disableEquip(2);
      await player.expandEquip(1);
    }
  },
  qiexie: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.countEmptySlot(1) > 0;
    },
    async content(event, trigger, player) {
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      _status.characterlist.randomSort();
      const list = [];
      for (const name2 of _status.characterlist) {
        if (get.character(name2, 3).some((skill) => {
          const info = get.plainText(get.skillInfoTranslation(skill));
          if (!info.includes("\u3010\u6740\u3011")) {
            return false;
          }
          const list2 = get.skillCategoriesOf(skill, player);
          list2.remove("\u9501\u5B9A\u6280");
          return list2.length == 0;
        })) {
          list.push(name2);
          if (list.length >= 5) {
            break;
          }
        }
      }
      const num = player.countEmptySlot(1);
      if (!list.length || !num) {
        return;
      }
      const result = await player.chooseButton(
        [
          "\u6308\u631F\uFF1A\u9009\u62E9" + (num > 1 ? "\u81F3\u591A" : "") + get.cnNumber(num) + "\u5F20\u6B66\u5C06\u7F6E\u5165\u6B66\u5668\u680F",
          [
            list,
            (item, type, position, noclick, node) => {
              return lib.skill.qiexie.$createButton(item, type, position, noclick, node);
            }
          ]
        ],
        [1, num],
        true
      ).set("ai", (button) => {
        const name2 = button.link;
        const skills2 = get.character(name2, 3).filter((skill) => {
          const info = get.plainText(get.skillInfoTranslation(skill));
          if (!info.includes("\u3010\u6740\u3011")) {
            return false;
          }
          const list2 = get.skillCategoriesOf(skill, get.player());
          list2.remove("\u9501\u5B9A\u6280");
          return list2.length == 0;
        });
        let eff = 0.2;
        for (const skill of skills2) {
          eff += get.skillRank(skill, "in");
        }
        return eff;
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        const list2 = result.links;
        game.addVideo("skill", player, [event.name, [list2]]);
        _status.characterlist.removeArray(list2);
        game.broadcastAll(
          (player2, list3) => {
            player2.tempname.addArray(list3);
            for (var name2 of list3) {
              lib.skill.qiexie.createCard(name2);
            }
          },
          player,
          list2
        );
        const cards2 = list2.map((name2) => {
          const card = game.createCard(`qiexie_${name2}`, "none", "none");
          return card;
        });
        player.$gain2(cards2);
        await game.delayx();
        for (const card of cards2) {
          await player.equip(card);
        }
      }
    },
    $createButton(item, type, position, noclick, node) {
      node = ui.create.buttonPresets.character(item, "character", position, noclick);
      const info = lib.character[item];
      const skills2 = info[3].filter(function(skill) {
        var info2 = get.skillInfoTranslation(skill);
        if (!info2.includes("\u3010\u6740\u3011")) {
          return false;
        }
        var list = get.skillCategoriesOf(skill, get.player());
        list.remove("\u9501\u5B9A\u6280");
        return list.length == 0;
      });
      if (skills2.length) {
        const skillstr = skills2.map((i) => `[${get.translation(i)}]`).join("<br>");
        const skillnode = ui.create.caption(`<div class="text" data-nature=${get.groupnature(info[1], "raw")}m style="font-family: ${lib.config.name_font || "xinwei"},xinwei">${skillstr}</div>`, node);
        skillnode.style.left = "2px";
        skillnode.style.bottom = "2px";
      }
      node._customintro = function(uiintro, evt) {
        const character = node.link, characterInfo = get.character(node.link);
        let capt = get.translation(character);
        if (characterInfo) {
          const infoHp = get.infoMaxHp(characterInfo[2]);
          capt += `&nbsp;&nbsp;\u8303\u56F4\uFF1A${infoHp}`;
        }
        uiintro.add(capt);
        if (lib.characterTitle[node.link]) {
          uiintro.addText(get.colorspan(lib.characterTitle[node.link]));
        }
        for (let i = 0; i < skills2.length; i++) {
          if (lib.translate[skills2[i] + "_info"]) {
            let translation = lib.translate[skills2[i] + "_ab"] || get.translation(skills2[i]).slice(0, 2);
            if (lib.skill[skills2[i]] && lib.skill[skills2[i]].nobracket) {
              uiintro.add('<div><div class="skilln">' + get.translation(skills2[i]) + "</div><div>" + get.skillInfoTranslation(skills2[i], null, false) + "</div></div>");
            } else {
              uiintro.add('<div><div class="skill">\u3010' + translation + "\u3011</div><div>" + get.skillInfoTranslation(skills2[i], null, false) + "</div></div>");
            }
            if (lib.translate[skills2[i] + "_append"]) {
              uiintro._place_text = uiintro.add('<div class="text">' + lib.translate[skills2[i] + "_append"] + "</div>");
            }
          }
        }
      };
      return node;
    },
    video(player, info) {
      for (var name2 of info[0]) {
        lib.skill.qiexie.createCard(name2);
      }
    },
    createCard(name2) {
      if (!_status.postReconnect.qiexie) {
        _status.postReconnect.qiexie = [
          function(list) {
            for (var name3 of list) {
              lib.skill.qiexie.createCard(name3);
            }
          },
          []
        ];
      }
      _status.postReconnect.qiexie[1].add(name2);
      if (!lib.card["qiexie_" + name2]) {
        if (lib.translate[name2 + "_ab"]) {
          lib.translate["qiexie_" + name2] = lib.translate[name2 + "_ab"];
        } else {
          lib.translate["qiexie_" + name2] = lib.translate[name2];
        }
        var info = lib.character[name2];
        var card = {
          fullimage: true,
          image: "character:" + name2,
          type: "equip",
          subtype: "equip1",
          enable: true,
          selectTarget: -1,
          filterTarget(card2, player, target) {
            if (player != target) {
              return false;
            }
            return target.canEquip(card2, true);
          },
          modTarget: true,
          allowMultiple: false,
          content: lib.element.content.equipCard,
          toself: true,
          ai: {},
          skills: ["qiexie_destroy"]
        };
        var maxHp = get.infoMaxHp(info[2]);
        if (maxHp != 1) {
          card.distance = { attackFrom: 1 - maxHp };
        }
        var skills2 = info[3].filter(function(skill2) {
          var info2 = get.skillInfoTranslation(skill2);
          if (!info2.includes("\u3010\u6740\u3011")) {
            return false;
          }
          var list = get.skillCategoriesOf(skill2, get.player());
          list.remove("\u9501\u5B9A\u6280");
          return list.length == 0;
        });
        var str = "\u9501\u5B9A\u6280\u3002";
        if (skills2.length) {
          card.skills.addArray(skills2);
          str += "\u4F60\u89C6\u4E3A\u62E5\u6709\u6280\u80FD";
          for (var skill of skills2) {
            str += "\u3016" + get.translation(skill) + "\u3017";
            str += "\u3001";
          }
          str = str.slice(0, str.length - 1);
          str += "\uFF1B";
          card.ai.equipValue = function(card2, player) {
            let val = maxHp;
            if (player.hasSkill("qiexie")) {
              val *= 0.4;
            } else {
              val *= 0.6;
            }
            return val += skills2.length;
          };
        }
        str += "\u6B64\u724C\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\u540E\uFF0C\u6539\u4E3A\u7F6E\u5165\u5269\u4F59\u6B66\u5C06\u724C\u724C\u5806\u3002";
        lib.translate["qiexie_" + name2 + "_info"] = str;
        var append = "";
        if (skills2.length) {
          for (var skill of skills2) {
            if (lib.skill[skill].nobracket) {
              append += '<div class="skilln">' + get.translation(skill) + '</div><div><span style="font-family: yuanli">' + get.skillInfoTranslation(skill) + "</span></div><br><br>";
            } else {
              var translation = lib.translate[skill + "_ab"] || get.translation(skill).slice(0, 2);
              append += '<div class="skill">\u3010' + translation + '\u3011</div><div><span style="font-family: yuanli">' + get.skillInfoTranslation(skill) + "</span></div><br><br>";
            }
          }
          str = str.slice(0, str.length - 8);
        }
        lib.translate["qiexie_" + name2 + "_append"] = append;
        lib.card["qiexie_" + name2] = card;
        game.finishCard("qiexie_" + name2);
      }
    },
    subSkill: {
      destroy: {
        trigger: { player: "loseBegin" },
        equipSkill: true,
        forceDie: true,
        charlotte: true,
        forced: true,
        popup: false,
        filter(event, player) {
          return event.cards.some((card) => card.name.indexOf("qiexie_") == 0);
        },
        async content(event, trigger, player) {
          for (const card of trigger.cards) {
            if (card.name.indexOf("qiexie_") == 0) {
              card._destroy = true;
              game.log(card, "\u88AB\u653E\u56DE\u6B66\u5C06\u724C\u5806");
              const name2 = card.name.slice(7);
              if (player.tempname && player.tempname.includes(name2)) {
                game.broadcastAll(
                  (player2, name3) => {
                    player2.tempname.remove(name3);
                  },
                  player,
                  name2
                );
              }
              if (lib.character[name2]) {
                _status.characterlist.add(name2);
              }
            }
          }
        }
      }
    }
  },
  cuijue: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    filterCard: true,
    filterTarget(card, player, target) {
      if (player.getStorage("cuijue_used").includes(target) || !player.inRange(target)) {
        return false;
      }
      var distance = get.distance(player, target);
      return !game.hasPlayer((current) => current != target && player.inRange(current) && get.distance(player, current) > distance);
    },
    selectTarget: [0, 1],
    filterOk() {
      var player = _status.event.player;
      if (game.hasPlayer((target) => lib.skill.cuijue.filterTarget("SB", player, target))) {
        return ui.selected.targets.length > 0;
      }
      return true;
    },
    position: "he",
    complexTarget: true,
    check: (card) => {
      var player = _status.event.player, goon = 0;
      try {
        ui.selected.cards.add(card);
        if (game.hasPlayer((target) => {
          return lib.skill.cuijue.filterTarget("SB", player, target);
        })) {
          goon = 6;
        }
      } catch (e) {
        console.trace(e);
      }
      ui.selected.cards.remove(card);
      return goon - get.value(card);
    },
    async content(event, trigger, player) {
      const { target } = event;
      if (target) {
        player.addTempSkill("cuijue_used", "phaseUseAfter");
        player.markAuto("cuijue_used", [target]);
        target.damage("nocard");
      }
    },
    ai: {
      order: 2,
      result: {
        target: -1.5
      },
      tag: {
        damage: 1
      }
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true
      }
    }
  },
  //神曹丕 神甄姬 OL神张辽
  caopi_xingdong: {
    audio: true,
    subSkill: {
      mark: {
        mark: true,
        marktext: "\u4EE4",
        intro: {
          content: "\u8DF3\u8FC7\u4E0B\u4E2A\u56DE\u5408\u7684\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5"
        }
      }
    },
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h", lib.skill.caopi_xingdong.filterCard) > 0;
    },
    filterCard(card) {
      return card.name == "sha" || get.type(card) == "trick";
    },
    check(card) {
      return 1;
    },
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: 0,
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.give(cards2, target);
      let result;
      if (!target.getCards("h").includes(cards2[0])) {
        result = { bool: false };
      } else {
        result = await target.chooseUseTarget(
          cards2[0],
          game.filterPlayer((current) => current !== player),
          "\u8BF7\u4F7F\u7528\u5F97\u5230\u7684\u724C\uFF0C\u6216\u8005\u8DF3\u8FC7\u4E0B\u56DE\u5408\u7684\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5"
        ).forResult();
      }
      if (result.bool) {
        await game.asyncDraw([player, target]);
        await game.delay();
      } else {
        target.addTempSkill("caopi_xingdong_mark", "phaseJudgeSkipped");
        target.skip("phaseJudge");
        target.skip("phaseDraw");
      }
    },
    ai: {
      order: 12,
      result: {
        target(player, target) {
          var card = ui.selected.cards[0];
          if (target.hasSkill("pingkou")) {
            return 1;
          }
          if (!card) {
            return 0;
          }
          var info = get.info(card);
          if (info.selectTarget == -1) {
            var eff = 0;
            game.countPlayer(function(current) {
              if (current != player && target.canUse(card, current)) {
                eff += get.effect(current, card, target, target) > 0;
              }
            });
            if (eff > 0 || get.value(card) < 3) {
              return eff;
            }
            return 0;
          } else if (game.hasPlayer(function(current) {
            return current != player && target.canUse(card, current) && get.effect(current, card, target, target) > 0;
          })) {
            return 1.5;
          } else if (get.value(card) < 3) {
            return -1;
          }
          return 0;
        }
      }
    }
  },
  shenfu: {
    audio: 2,
    trigger: { player: "phaseEnd" },
    direct: true,
    async content(event, trigger, player) {
      let logged = false;
      const chosen = /* @__PURE__ */ new Set(), odd = player.countCards("h") % 2 === 1;
      event.chosen = chosen;
      while (true) {
        if (odd) {
          const result = await player.chooseTarget(get.prompt("shenfu"), "\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3", (card, player2, target2) => {
            return target2 !== player2 && !get.event().getParent().chosen.has(target2);
          }).set("ai", (target2) => {
            const player2 = get.player();
            return get.damageEffect(target2, player2, player2, "thunder") * (target2.hp == 1 ? 2 : 1);
          }).forResult();
          if (!result.bool) {
            return;
          }
          const target = result.targets[0];
          if (!logged) {
            logged = true;
            player.logSkill("shenfu", target, "thunder");
          } else {
            player.line(target, "thunder");
          }
          chosen.add(target);
          await target.damage("thunder");
          if (!target.getHistory("damage", (evt) => evt.getParent("shenfu") === event && evt._dyinged).length) {
            return;
          }
        } else {
          let result = await player.chooseTarget(get.prompt("shenfu"), "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u6216\u5F03\u7F6E\u5176\u4E00\u5F20\u624B\u724C", (card, player2, target2) => {
            return !get.event().getParent().chosen.has(target2);
          }).set("ai", (target2) => {
            const att = get.attitude(_status.event.player, target2);
            const delta = target2.hp - target2.countCards("h");
            if (Math.abs(delta) == 1 && get.sgn(delta) == get.sgn(att)) {
              return 3 * Math.abs(att);
            }
            if (att > 0 || target2.countCards("h") > 0) {
              return Math.abs(att);
            }
            return 0;
          }).forResult();
          if (!result) {
            return;
          }
          const target = result.targets[0];
          if (!logged) {
            logged = true;
            player.logSkill("shenfu", target);
          } else {
            player.line(target, "green");
          }
          chosen.add(target);
          if (target.countCards("h") === 0) {
            result = { index: 0 };
          } else {
            result = await player.chooseControl("\u6478\u4E00\u5F20\u724C", "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C").set("prompt", "\u9009\u62E9\u4E00\u9879\u4EE4" + get.translation(target) + "\u6267\u884C\u2026").set("goon", get.attitude(player, target) > 0 ? 0 : 1).set("ai", () => _status.event.goon).forResult();
          }
          if (result.index == 0) {
            await target.draw();
          } else {
            await target.chooseToDiscard("h", true);
          }
          if (target.hp !== target.countCards("h")) {
            return;
          }
        }
      }
    },
    ai: { expose: 0.25 }
  },
  qixian: {
    mod: {
      maxHandcardBase(player, num) {
        return 7;
      }
    }
  },
  chuyuan: {
    audio: 2,
    trigger: { global: "damageEnd" },
    filter(event, player) {
      return event.player.isIn() && player.getExpansions("chuyuan").length < player.maxHp;
    },
    logTarget: "player",
    locked: false,
    async content(event, trigger, player) {
      await trigger.player.draw();
      if (!trigger.player.countCards("h")) {
        return;
      }
      const result = await trigger.player.chooseCard("h", true, "\u9009\u62E9\u4E00\u5F20\u724C\u7F6E\u4E8E" + get.translation(player) + "\u7684\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u300C\u50A8\u300D").forResult();
      player.addToExpansion(result.cards, trigger.player, "give").gaintag.add("chuyuan");
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      var cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    ai: {
      notemp: true
    }
  },
  dengji: {
    audio: 2,
    derivation: ["tianxing", "new_rejianxiong", "rerende", "rezhiheng", "olluanji", "caopi_xingdong"],
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "water",
    filter(event, player) {
      return player.getExpansions("chuyuan").length >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.addSkills(["tianxing", "new_rejianxiong"]);
      await player.loseMaxHp();
      await player.gain(player.getExpansions("chuyuan"), "gain2", "fromStorage");
    },
    ai: {
      combo: "chuyuan"
    }
  },
  tianxing: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.getExpansions("chuyuan").length >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.gain(player.getExpansions("chuyuan"), "gain2", "fromStorage");
      await player.removeSkills("chuyuan");
      const result = await player.chooseControl("rerende", "rezhiheng", "olluanji", "caopi_xingdong").set("prompt", "\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD").set("ai", processAI).forResult();
      await player.addSkills(result.control);
      return;
      function processAI() {
        const player2 = get.player();
        if (!player2.hasSkill("luanji") && !player2.hasSkill("olluanji") && player2.getUseValue({ name: "wanjian" }) > 4) {
          return "olluanji";
        }
        if (!player2.hasSkill("rezhiheng")) {
          return "rezhiheng";
        }
        if (!player2.hasSkill("caopi_xingdong")) {
          return "caopi_xingdong";
        }
        return "rerende";
      }
    },
    ai: {
      combo: "chuyuan"
    }
  },
  rerende_shen_caopi: { audio: 1 },
  rezhiheng_shen_caopi: { audio: 1 },
  olluanji_shen_caopi: { audio: 1 },
  olzhiti: {
    audio: "drlt_zhiti",
    global: "olzhiti2",
    mod: {
      maxHandcard(player, num) {
        if (game.hasPlayer(function(current) {
          return current.isDamaged();
        })) {
          return num + 1;
        }
      }
    },
    trigger: { player: ["phaseDrawBegin2", "phaseEnd"] },
    forced: true,
    filter(event, player) {
      var num = event.name == "phase" ? 5 : 3;
      if (num == 3 ? event.numFixed : !game.hasPlayer(function(current) {
        return current.hasEnabledSlot();
      })) {
        return false;
      }
      return game.countPlayer(function(current) {
        return current.isDamaged();
      }) >= num;
    },
    direct: true,
    async content(event, trigger, player) {
      if (trigger.name == "phaseDraw") {
        player.logSkill("olzhiti");
        trigger.num++;
        return;
      }
      const result = await player.chooseTarget(get.prompt("olzhiti"), "\u5E9F\u9664\u4E00\u540D\u89D2\u8272\u7684\u4E00\u4E2A\u968F\u673A\u88C5\u5907\u680F", (card, player2, target) => {
        return target.hasEnabledSlot();
      }).set("ai", (target) => {
        return -get.attitude(_status.event.player, target) * (target.countCards("e") + 1);
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.logSkill("olzhiti", target);
        const list = [];
        for (let i = 1; i < 6; i++) {
          if (target.hasEnabledSlot(i)) {
            list.add(i == 3 || i == 4 ? 6 : i);
          }
        }
        const num = list.randomGet();
        if (num != 6) {
          await target.disableEquip(num);
        } else {
          await target.disableEquip(3, 4);
        }
      }
    }
  },
  olzhiti2: {
    mod: {
      maxHandcard(player, num) {
        if (player.isDamaged()) {
          return num - game.countPlayer(function(current) {
            return current.hasSkill("olzhiti") && current.inRange(player);
          });
        }
      }
    }
  },
  olduorui: {
    audio: "drlt_duorui",
    trigger: { source: "damageSource" },
    filter(event, player) {
      const target = event.player;
      if (!player.isPhaseUsing() || target.isDead()) {
        return false;
      }
      if (Object.keys(target.disabledSkills).some((key) => target.disabledSkills[key].includes("olduorui_effect"))) {
        return false;
      }
      const skills2 = target.getStockSkills(false, true).filter((skill) => {
        const info = get.info(skill);
        return !info.charlotte || !info.persevereSkill;
      });
      return skills2.length > 0;
    },
    check(event, player) {
      if (get.attitude(player, event.player) >= 0) {
        return false;
      }
      if (event.getParent("phaseUse").skipped) {
        return true;
      }
      const nd = player.needsToDiscard();
      return player.countCards("h", function(card) {
        return player.getUseValue(card, null, true) > 0 && (nd ? true : get.tag(card, "damage") > 0);
      }) == 0;
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      const skills2 = target.getStockSkills(false, true).filter((skill) => {
        const info = get.info(skill);
        return !info.charlotte || !info.persevereSkill;
      });
      const list = skills2.map((skill) => [
        skill,
        `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">${(() => {
          var _a;
          let str = get.translation(skill);
          if (!((_a = lib.skill[skill]) == null ? void 0 : _a.nobracket)) {
            str = `\u3010${str}\u3011`;
          }
          return str;
        })()}</div><div>${get.translation(skill, "info")}</div></div>`
      ]);
      const result = await player.chooseButton([`\u9009\u62E9${get.translation(target)}\u6B66\u5C06\u724C\u4E0A\u7684\u4E00\u4E2A\u6280\u80FD\u5E76\u4EE4\u5176\u5931\u6548`, [list, "textbutton"]]).set("ai", (button) => {
        if (!get.event().check) {
          return 0;
        }
        const { link } = button;
        return get.skillRank(link, "inout");
      }).set("displayIndex", false).set("check", get.info(event.skill).check(trigger, player)).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        cost_data: result == null ? void 0 : result.links
      };
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: [skill]
      } = event;
      target.disableSkill(event.name + "_effect", skill);
      target.addTempSkill(event.name + "_effect", { player: "phaseAfter" });
      game.log(player, "\u9009\u62E9\u4E86", target, "\u7684\u6280\u80FD", `#g\u3010${get.translation(skill)}\u3011`);
      event.getParent("phaseUse").skipped = true;
    },
    subSkill: {
      effect: {
        onremove(player, skill) {
          player.enableSkill(skill);
        },
        locked: true,
        mark: true,
        charlotte: true,
        intro: {
          content(storage, player, skill) {
            const list = Object.keys(player.disabledSkills).filter((key) => player.disabledSkills[key].includes(skill)).flatMap((key) => {
              return lib.translate[key + "_info"] ? [get.translation(key)] : [];
            });
            if (list.length) {
              return `\u5931\u6548\u6280\u80FD\uFF1A${list.join("\u3001")}`;
            }
          }
        }
      }
    }
  },
  //界张松
  olqiangzhi: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current != player && current.countCards("h") > 0;
      });
    },
    subfrequent: ["draw"],
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          return target != player2 && target.countCards("h") > 0;
        },
        ai: () => Math.random()
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target]
      } = event;
      await player.viewHandcards(target);
      const check = (card) => player.hasUseTarget(card, void 0, true) || get.info(card).notarget && lib.filter.cardEnabled(card, player);
      const hs = player.getCards("h", (card) => check(card));
      const map = Object.groupBy(hs, (card) => get.type2(card));
      const types = Object.keys(map).sort((a, b) => map[a] - map[b]);
      const result = await player.choosePlayerCard({
        prompt: "\u5F3A\u8BC6\uFF1A\u8BF7\u9009\u62E9\u8981\u5C55\u793A\u7684\u724C",
        visible: true,
        target,
        forced: true,
        position: "h",
        ai(button) {
          const { types: types2 } = get.event();
          return types2.indexOf(get.type2(button.link)) + 2;
        }
      }).set("types", types).forResult();
      if ((_a = result.cards) == null ? void 0 : _a.length) {
        const {
          cards: [card]
        } = result;
        await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u5F3A\u8BC6\u3011`);
        player.addTempSkill(`${event.name}_draw`, "phaseChange");
        player.markAuto(`${event.name}_draw`, get.type2(card));
      }
    },
    subSkill: {
      draw: {
        trigger: {
          player: "useCard"
        },
        frequent: true,
        popup: false,
        charlotte: true,
        prompt: "\u662F\u5426\u6267\u884C\u3010\u5F3A\u8BC6\u3011\u7684\u6548\u679C\u6478\u4E00\u5F20\u724C\uFF1F",
        filter(event, player) {
          return player.getStorage("olqiangzhi_draw").includes(get.type2(event.card));
        },
        async content(event, trigger, player) {
          await player.draw({ nodelay: true });
        },
        onremove: true,
        mark: true,
        intro: {
          content: "\u4F7F\u7528$\u724C\u65F6\uFF0C\u53EF\u4EE5\u6478\u4E00\u5F20\u724C"
        }
      }
    }
  },
  olxiantu: {
    audio: 2,
    trigger: {
      global: "phaseUseBegin"
    },
    filter(event, player) {
      return event.player != player;
    },
    logTarget: "player",
    check(event, player) {
      if (get.attitude(_status.event.player, event.player) < 1) {
        return false;
      }
      return player.hp > 1 || player.hasCard((card) => (get.name(card) === "tao" || get.name(card) === "jiu") && lib.filter.cardEnabled(card, player), "hs");
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      const result = await player.chooseControl({
        prompt: get.prompt2(event.skill, target),
        controls: ["\u4E00\u5F20", "\u4E24\u5F20", "cancel2"],
        choice: (() => {
          if (get.attitude(player, target) < 1) {
            return 2;
          }
          if (player.hp > 1 || player.hasCard((card) => (get.name(card) === "tao" || get.name(card) === "jiu") && lib.filter.cardEnabled(card, player), "hs")) {
            return 1;
          }
          return 2;
        })()
      }).forResult();
      event.result = {
        bool: result.control != "cancel2",
        cost_data: { num: result.index + 1 }
      };
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: { num }
      } = event;
      await player.draw({ num });
      await player.chooseToGive({
        target,
        selectCard: num,
        position: "he",
        forced: true,
        ai(card) {
          if (ui.selected.cards.length && card.name == ui.selected.cards[0].name) {
            return -1;
          }
          if (get.is.damageCard(card)) {
            return 1;
          }
          if (get.type(card) == "equip") {
            return 1;
          }
          return 0;
        }
      });
      player.when({ global: "phaseAnyEnd" }).filter((evt) => evt == trigger).then(async (event2, trigger2, player2) => {
        const numx = target.getHistory("sourceDamage", (evt) => evt.num > 0).reduce((sum, evt) => sum + evt.num, 0);
        if (numx < num) {
          player2.popup("\u676F\u5177");
          await player2.loseHp();
        }
      });
    },
    ai: {
      threaten(player, target) {
        return 1 + game.countPlayer((current) => {
          if (current != target && get.attitude(target, current) > 0) {
            return true;
          }
          return false;
        });
      },
      expose: 0.3
    }
  },
  //闪张郃
  olqiongtu: {
    audio: "jsrgqiongtu",
    enable: "chooseToUse",
    groupSkill: "qun",
    viewAs: {
      name: "wuxie",
      isCard: true
    },
    viewAsFilter(player) {
      return player.group == "qun";
    },
    filterCard: () => false,
    selectCard: 0,
    usable: 1,
    log: false,
    async precontent(event, trigger, player) {
      player.logSkill("olqiongtu");
      player.addTempSkill("olqiongtu_effect");
    },
    intro: {
      markcount: "expansion",
      content: "expansion"
    },
    subSkill: {
      effect: {
        charlotte: true,
        forced: true,
        popup: false,
        trigger: { player: ["useCard", "useCardAfter"] },
        filter(event, player) {
          return event.skill == "olqiongtu";
        },
        async content(event, trigger, player) {
          var _a;
          if (event.triggername == "useCard") {
            await player.draw();
          } else {
            const skill = "olqiongtu";
            let result;
            if (!player.hasCard((card) => get.type(card) != "basic", "he")) {
              result = { bool: false };
            } else {
              result = await player.chooseCard({
                prompt: "\u7A77\u9014\uFF1A\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A",
                forced: true,
                position: "he",
                filterCard(card) {
                  return get.type(card) != "basic";
                },
                ai(card) {
                  return -get.value(card);
                }
              }).forResult();
            }
            if (result.bool && ((_a = result.cards) == null ? void 0 : _a.length)) {
              const { cards: cards2 } = result;
              await player.addToExpansion({ cards: cards2, gaintag: [skill], animate: "give", source: player });
            } else {
              const cards2 = player.getExpansions(skill);
              if (cards2.length) {
                await player.gain({ cards: cards2, animate: "give", source: player });
              }
              await player.changeGroup("wei");
            }
          }
        }
      }
    }
  },
  olxianzhu: {
    audio: "jsrgxianzhu",
    enable: "phaseUse",
    filter(event, player) {
      const types = ["equip", "trick"].removeArray(player.getStorage("olxianzhu_used"));
      return player.group == "wei" && types.length > 0 && player.countDiscardableCards(player, "he", (card) => {
        const type = get.type2(card);
        return types.includes(type);
      }) > 0;
    },
    groupSkill: "wei",
    locked: false,
    viewAs: {
      name: "sha",
      isCard: true,
      cards: [],
      storage: {
        olxianzhu: true
      }
    },
    ignoreMod: true,
    log: false,
    position: "he",
    filterCard(card, player) {
      const types = ["equip", "trick"].removeArray(player.getStorage("olxianzhu_used"));
      return types.includes(get.type2(card)) && lib.filter.cardDiscardable(card, player, "olxianzhu");
    },
    check(card) {
      const player = _status.event.player;
      const cardx = get.info("olxianzhu").viewAs;
      if (game.hasPlayer((current) => {
        return player.canUse(cardx, current) && get.effect(current, card, player, player) > 0 && get.effect(current, cardx, player, player) > 0;
      })) {
        return 15 - get.value(card);
      }
      return 0;
    },
    async precontent(event, trigger, player) {
      const skill = "olxianzhu";
      const { cards: cards2 } = event.result;
      player.logSkill(skill);
      player.addTempSkill(`${skill}_used`, "phaseChange");
      player.markAuto(`${skill}_used`, get.type2(cards2 == null ? void 0 : cards2[0]));
      await player.discard({ cards: cards2 });
      event.result.cards = [];
      event.getParent().oncard = () => {
        const { card, player: player2 } = get.event();
        player2.when("useCardAfter").filter((evt) => evt.card == card).then(async (event2, trigger2, player3) => {
          if (game.hasPlayer2((target) => target.hasHistory("damage", (evt) => evt.card == trigger2.card))) {
            await player3.chooseUseTarget({ card: cards2 == null ? void 0 : cards2[0], addCount: false });
          }
        });
      };
      event.getParent().addCount = false;
    },
    mod: {
      cardUsable(card) {
        if (card.storage && card.storage.olxianzhu) {
          return Infinity;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u5F03\u7F6E\u8FC7\uFF1A $"
        }
      }
    }
  },
  //界曹节
  olshouxi: {
    audio: 2,
    trigger: {
      target: "useCardToTargeted"
    },
    usable: 1,
    filter(event, player) {
      return get.is.damageCard(event.card) && player.countDiscardableCards(player, "he", (card) => get.is.damageCard(card)) > 0;
    },
    async cost(event, trigger, player) {
      const { player: source, card } = trigger;
      event.result = await player.chooseToDiscard({
        prompt: get.prompt2(event.skill, source),
        selectCard: [1, Infinity],
        position: "he",
        chooseonly: true,
        filterCard: (card2) => get.is.damageCard(card2),
        ai(card2) {
          const { sourcex, cardx, player: player2 } = get.event();
          if (get.effect(player2, cardx, sourcex, player2) >= 0 || get.damageEffect(sourcex, player2, player2) <= 0) {
            return 0;
          }
          return 7 - get.value(card2);
        }
      }).set("sourcex", source).set("cardx", card).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        cards: cards2,
        targets: [target]
      } = event;
      await player.modedDiscard(cards2);
      await target.damage();
      player.when({ global: "useCardAfter" }).filter((evt) => evt.card == trigger.card).step(async (event2, trigger2, player2) => {
        if (!player2.hasHistory("damage", (evt) => evt.card == trigger2.card)) {
          await player2.drawTo(player2.getHandcardLimit());
        }
      });
    }
  },
  olhuimin: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((target) => get.info("olhuimin").filterTarget(void 0, player, target));
    },
    selectTarget: [1, Infinity],
    filterTarget(card, player, target) {
      return target.countCards("h") <= target.getHp();
    },
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      const { targets } = event;
      await game.asyncDraw(targets.sortBySeat());
      const num = targets.filter((target) => target.countCards("h") > target.getHp()).length;
      if (num > 0) {
        player.addTempSkill(`${event.name}_effect`, { player: "phaseBeforeStart" });
        player.addMark(`${event.name}_effect`, num, false);
      }
    },
    ai: {
      order: 3,
      result: {
        target: 1
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u624B\u724C\u4E0A\u9650+#"
        },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("olhuimin_effect");
          }
        }
      }
    }
  },
  //界辛宪英
  olcaishi: {
    audio: 2,
    forced: true,
    locked: false,
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      const type = get.type2(event.card);
      return player.getRoundHistory("useCard", (evt) => get.type2(evt.card) == type).indexOf(event) == 0;
    },
    async content(event, trigger, player) {
      var _a;
      player.addTempSkill(`${event.name}_effect`, "roundStart");
      player.addMark(`${event.name}_effect`, 1, false);
      if (!get.info("clanmuyin").isMax(player) && game.hasPlayer((target) => target.isDamaged())) {
        const result = await player.chooseTarget({
          prompt: "\u624D\u8BC6\uFF1A\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548",
          filterTarget(card, player2, target) {
            return target.isDamaged();
          },
          ai(target) {
            return get.recoverEffect(target, get.player(), get.player());
          }
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          const {
            targets: [target]
          } = result;
          player.line(target, "green");
          await target.recover();
          player.tempBanSkill(event.name);
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        markimage: "image/card/handcard.png",
        intro: {
          content: "\u624B\u724C\u4E0A\u9650+#"
        },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("olcaishi_effect");
          }
        }
      }
    }
  },
  olzhongjian: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return 1 + player.countMark(skill);
    },
    filterTarget(card, player, target) {
      return player != target && target.countCards("h") > 0 && target.getHp() > 0;
    },
    async content(event, trigger, player) {
      const { target, name: name2 } = event;
      const result = await player.choosePlayerCard(target, "h", target.getHp(), true).forResult();
      const { cards: shown } = result;
      await player.showCards(shown, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
      if (!player.countCards("h")) {
        return;
      }
      const result2 = await player.chooseCard(`\u5FE0\u9274\uFF1A\u8BF7\u4F60\u5C55\u793A\u4E00\u5F20\u624B\u724C`, "h", true).set("shown", shown).set("ai", (card2) => {
        let val = 0;
        const { shown: shown2 } = get.event();
        if (shown2.some((i) => get.color(i) == get.color(card2))) {
          val += 1;
        }
        if (shown2.some((i) => get.name(i) == get.name(card2))) {
          val += 2;
        }
        return val;
      }).forResult();
      const {
        cards: [card]
      } = result2;
      await player.showCards(card);
      if (shown.some((i) => get.color(i) == get.color(card))) {
        const result3 = await player.discardPlayerCard({
          prompt: `\u5FE0\u9274\uFF1A\u5F03\u7F6E${get.translation(target)}\u4E00\u5F20\u724C\u6216\u53D6\u6D88\u4F60\u6478\u4E00\u5F20\u724C`,
          target,
          position: "he"
        }).forResult();
        if (!(result3 == null ? void 0 : result3.bool)) {
          await player.draw();
        }
      }
      if (shown.some((i) => get.name(i) == get.name(card)) && !player.hasMark(name2)) {
        player.addMark(name2, 1, false);
        player.when({ global: "phaseChange" }).step(async (event2, trigger2, player2) => {
          player2.clearMark(name2, false);
        });
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          return -Math.min(target.getHp(), target.countCards("h"));
        }
      }
    }
  },
  //谋程昱
  olsbliduan: {
    audio: 2,
    forced: true,
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        if (player.hasSkill("olsbliduan_trick") && get.type(card) == "trick" && get.info(card).allowMultiple !== false) {
          return num + 5;
        }
        if (player.hasSkill("olsbliduan_sha") && get.name(card) == "sha") {
          return num + 5;
        }
      }
    },
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      return event.card.name == "sha" || get.type2(event.card) == "trick";
    },
    async content(event, trigger, player) {
      if (trigger.card.name == "sha") {
        player.addSkill("olsbliduan_trick");
        player.addMark("olsbliduan_trick", 1, false);
      }
      if (get.type2(trigger.card) == "trick") {
        player.addSkill("olsbliduan_sha");
        player.addMark("olsbliduan_sha", 1, false);
      }
    },
    subSkill: {
      sha: {
        charlotte: true,
        forced: true,
        popup: false,
        trigger: {
          player: "useCard2"
        },
        filter(event, player) {
          return event.card.name == "sha";
        },
        onremove: true,
        async content(event, trigger, player) {
          var _a;
          const num = player.countMark(event.name);
          player.removeSkill(event.name);
          const { card, targets } = trigger;
          const info = get.info(card);
          if (info.allowMultiple == false) {
            return;
          }
          if ((targets == null ? void 0 : targets.length) && !info.multitarget) {
            if (game.hasPlayer(function(target) {
              return !targets.includes(target) && lib.filter.targetEnabled2(card, player, target) && lib.filter.targetInRange(card, player, target);
            })) {
              const result = await player.chooseTarget(`\u623E\u65AD\uFF1A\u53EF\u4EE5\u4E3A${get.translation(card)}\u989D\u5916\u9009\u62E9\u81F3\u591A${num}\u4E2A\u76EE\u6807`, [1, num], (_, player2, target) => {
                const { card: card2, targets: targets2 } = get.event();
                return !targets2.includes(target) && lib.filter.targetEnabled2(card2, player2, target) && lib.filter.targetInRange(card2, player2, target);
              }).set("card", card).set("targets", targets).set("ai", (target) => {
                return get.effect(target, get.event().card, get.player(), get.player());
              }).forResult();
              if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
                const { targets: targets2 } = result;
                player.line(targets2);
                trigger.targets.addArray(targets2);
                game.log(targets2, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
              }
            }
          }
        },
        mark: true,
        marktext: "\u6740",
        intro: {
          content: "\u4F60\u4F7F\u7528\u7684\u4E0B\u5F20\u3010\u6740\u3011\u76EE\u6807+#"
        }
      },
      trick: {
        inherit: "olsbliduan_sha",
        filter(event, player) {
          return get.type2(event.card) == "trick";
        },
        marktext: "\u9526",
        intro: {
          content: "\u4F60\u4F7F\u7528\u7684\u4E0B\u5F20\u9526\u56CA\u724C\u76EE\u6807+#"
        }
      }
    }
  },
  olsbdanchi: {
    audio: 2,
    usable: 1,
    trigger: {
      global: "damageEnd"
    },
    logTarget: "player",
    check(event, player) {
      var _a;
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source.isPhaseUsing();
    },
    filter(event, player) {
      return get.distance(player, event.player) <= 1;
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target]
      } = event;
      const result = await target.chooseButton([`\u80C6\u6301\uFF1A\u8BF7\u9009\u62E9\u4E00\u79CD\u7C7B\u578B`, [["basic", "trick", "equip"].map((i) => `caoying_${i}`), "vcard"]], true).set("ai", () => Math.random()).forResult();
      if ((_a = result.links) == null ? void 0 : _a.length) {
        const type = result.links[0][2].slice(8);
        game.log(target, "\u9009\u62E9\u4E86", `#g${get.translation(type)}`);
        target.popup(get.translation(type));
        const { source } = trigger;
        if (source == null ? void 0 : source.isIn()) {
          const last = source.getHistory("useCard").length;
          player.when({
            global: ["useCardAfter", "phaseAfter", "phaseBeforeStart"]
          }).filter((evt) => {
            if (evt.name == "phase") {
              return true;
            }
            return evt.player == source && evt.player.getHistory("useCard").indexOf(evt) == last;
          }).step(async (event2, trigger2, player2) => {
            if (trigger2.name == "phase") {
              return;
            }
            const typex = get.type2(trigger2.card);
            await player2.chooseUseTarget({ card: get.autoViewAs({ name: "wuzhong", isCard: true }), forced: true });
            if (typex != type) {
              await player2.chooseUseTarget({ card: get.autoViewAs({ name: "sha", isCard: true }), addCount: false });
            }
          });
        }
      }
    }
  },
  old_olsbdanchi: {
    audio: 2,
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    filter(event, player, name2) {
      var _a;
      if (!event.card) {
        return false;
      }
      const evt = event.getParent((evtx) => evtx.name == "useCard" && evtx.card == event.card, true);
      if (!evt || !((_a = evt.targets) == null ? void 0 : _a.some((target) => target.isIn()))) {
        return false;
      }
      if (name2 == "damageSource") {
        return player.getHistory("sourceDamage", (evt2) => !!evt2.card).indexOf(event) == 0;
      }
      return player.getHistory("damage", (evt2) => !!evt2.card).indexOf(event) == 0;
    },
    check: () => true,
    logTarget(event, player) {
      var _a;
      const evt = event.getParent((evtx) => evtx.name == "useCard" && evtx.card == event.card, true);
      return (_a = evt.targets) == null ? void 0 : _a.filter((target) => target.isIn()).sortBySeat();
    },
    chooseControl(player, source, eventId) {
      return player.chooseControl(["\u6740", "\u9526\u56CA\u724C"]).set("prompt", `\u80C6\u6301\uFF1A\u731C\u6D4B${get.translation(source)}\u672C\u56DE\u5408\u4E0B\u6B21\u4F7F\u7528\u7684\u724C`).set("choice", Math.random() > 0.5 ? 0 : 1).set("id", eventId).set("_global_waiting", true);
    },
    async content(event, trigger, player) {
      const { targets } = event;
      const { source, card } = trigger;
      const map = await game.chooseAnyOL(targets, get.info(event.name).chooseControl, [source]).forResult();
      const list = [];
      for (const target of targets.sortBySeat()) {
        const { index, control } = map.get(target);
        list.push(index);
        target.popup(control);
        game.log(target, "\u731C\u6D4B\u4E86", "#y" + control);
      }
      const sourcex = player;
      source.when({
        global: ["phaseBeforeStart", "phaseAfter", "phaseEnd"],
        player: "useCard"
      }).filter((evt) => true).step(async (event2, trigger2, player2) => {
        if (trigger2.name == "useCard") {
          const { card: cardx } = trigger2;
          sourcex.when({ global: "phaseEnd" }).step(async (event3, trigger3, player3) => {
            const action = [
              () => player3.draw(2),
              () => {
                const sha = get.autoViewAs({ name: "sha", isCard: true });
                if (player3.hasUseTarget(sha, true, false)) {
                  return player3.chooseUseTarget(sha, true, false);
                }
              }
            ];
            if (get.name(cardx) == "sha") {
              if (list.some((i) => i == 0)) {
                await action[0]();
              }
              if (list.some((i) => i != 0)) {
                await action[1]();
              }
            } else if (get.type2(cardx) == "trick") {
              if (list.some((i) => i == 1)) {
                await action[0]();
              }
              if (list.some((i) => i != 1)) {
                await action[1]();
              }
            } else {
              await action[1]();
            }
          });
        } else if (event2.triggername == "phaseEnd") {
          const sha = get.autoViewAs({ name: "sha", isCard: true });
          if (player2.hasUseTarget(sha, true, false)) {
            await player2.chooseUseTarget(sha, true, false);
          }
        }
      });
    }
  },
  //谋董昭
  olsbshunji: {
    audio: 3,
    trigger: {
      global: "damageEnd"
    },
    filter(event, player) {
      var _a;
      return !player.getStorage("olsbshunji_used").includes(event.player) && ((_a = event.player) == null ? void 0 : _a.isIn());
    },
    logTarget: "player",
    check(event, player) {
      const target = event.player;
      if (target == player) {
        return true;
      }
      const att = get.attitude(player, target);
      const hs = player.getCards("he", (card) => !player.hasCard((cardx) => cardx != card && get.name(cardx) == get.name(card) && !player.getStorage(`olsbshunji_damaged`).includes(get.name(card)), "he"));
      if (hs.length && att <= 0 && get.damageEffect(target, player, player) > 0) {
        return true;
      }
      if (att > 0 && player.hasCard((card) => !hs.includes(card), "he")) {
        return true;
      }
      return false;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseControl("\u4E00\u5F20", "\u4E24\u5F20", "cancel2").set("prompt", get.prompt2(event.skill, trigger.player)).set("ai", () => {
        const { resultx, att } = get.event();
        if (!resultx) {
          return "cancel2";
        }
        return att > 0 ? 1 : 0;
      }).set("att", get.attitude(player, trigger.player)).set("resultx", get.info(event.skill).check(trigger, player)).forResult();
      if (result.control != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.index + 1
        };
      }
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target],
        cost_data: num
      } = event;
      player.addTempSkill(`${event.name}_used`, "roundStart");
      player.markAuto(`${event.name}_used`, target);
      await player.draw(num);
      if (player == target) {
        return;
      }
      const damaged = player.getStorage(`${event.name}_damaged`);
      const hs = player.getCards("he", (card) => !damaged.includes(get.name(card), "he"));
      if (hs.length) {
        player.addGaintag(hs, `${event.name}_tag`);
      }
      const result = await player.chooseToGive(target, "he", true, num).set("hs", hs).set("custom", {
        add: {
          confirm(bool) {
            get.player().removeGaintag(`olsbshunji_tag`);
          }
        },
        replace: {}
      }).set("ai", (card) => {
        const { player: player2, target: target2, hs: hs2 } = get.event();
        const att = get.attitude(player2, target2);
        if (att > 0) {
          if (hs2.includes(card)) {
            return 0;
          }
          return get.value(card);
        } else {
          if (hs2.includes(card)) {
            return 7.5 - get.value(card);
          }
          return 5 - get.value(card);
        }
      }).forResult();
      player.removeGaintag(`${event.name}_tag`);
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const { cards: cards2 } = result;
        const names = cards2.filter((card) => {
          const name2 = get.name(card);
          return !player.hasCard((i) => get.name(i) == name2, "he") && !damaged.includes(name2);
        }).map((card) => get.name(card)).toUniqued();
        if (names == null ? void 0 : names.length) {
          player.markAuto(`${event.name}_damaged`, names);
          await target.damage();
        }
      }
    },
    subSkill: {
      used: {
        intro: {
          content: "\u672C\u8F6E\u5DF2\u89E6\u53D1\uFF1A$"
        },
        charlotte: true,
        onremove: true
      },
      tag: {
        name: "\u53EF\u4F24\u5BB3"
      }
    }
  },
  olsbyishi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterCard(card, player) {
      const { cards: cards2 } = ui.selected;
      if (!(cards2 == null ? void 0 : cards2.length)) {
        return true;
      }
      return !cards2.some((cardx) => get.suit(cardx) == get.suit(card));
    },
    filterOk() {
      const { cards: cards2 } = ui.selected;
      if (cards2 == null ? void 0 : cards2.length) {
        const player = get.player();
        const suits = player.getCards("h").map((card) => get.suit(card)).unique();
        return cards2.map((card) => get.suit(card)).unique().length == suits.length;
      }
      return false;
    },
    complexCard: true,
    selectCard: [1, Infinity],
    lose: false,
    discard: false,
    delay: false,
    check(card) {
      return get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
      let discard = player.getCards("h", (card) => !cards2.includes(card));
      if (discard.length) {
        await player.loseToDiscardpile(discard);
      }
      if (player.canMoveCard()) {
        const result = await player.moveCard(true).forResult();
        if ((result == null ? void 0 : result.card) && !(discard == null ? void 0 : discard.length)) {
          const { card } = result;
          player.addTempSkill(`${event.name}_draw`, { player: "phaseBeginStart" });
          player.markAuto(`${event.name}_draw`, get.suit(card));
        }
      }
    },
    subSkill: {
      draw: {
        audio: "olsbyishi",
        charlotte: true,
        onremove: true,
        forced: true,
        intro: {
          content: "\u4E0D\u56E0\u4F7F\u7528\u5931\u53BB$\u724C\u540E\uFF0C\u6478\u4E00\u5F20\u724C"
        },
        trigger: {
          player: "loseAfter",
          global: ["loseAsyncAfter", "gainAfter", "addToExpansionAfter", "equipAfter", "addJudgeAfter"]
        },
        filter(event, player) {
          var _a, _b, _c;
          if (event.name.startsWith("lose")) {
            const evt = event.relatedEvent || event.getParent();
            if (evt.name == "useCard") {
              return false;
            }
          }
          const suits = player.getStorage("olsbyishi_draw");
          return (_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.some((card) => suits.includes(get.suit(card)));
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    },
    ai: {
      order: 2,
      result: {
        player(player, target) {
          const suits = player.getCards("h").map((card) => get.suit(card)).unique();
          const num = player.needsToDiscard();
          if (player.canMoveCard(true) && num >= player.countCards("h") - suits.length) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //魔曹操
  olbachao: {
    audio: 5,
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    logTarget(event, player) {
      return game.filterPlayer((current) => current != player);
    },
    check(event, player) {
      if (player.hp > 1) {
        return true;
      }
      return game.countPlayer((current) => current != player) > 1;
    },
    chooseToGive(target, player) {
      const next = target.chooseCard(`\u9738\u671D\uFF1A\u662F\u5426\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`, "he");
      next.set("sourcex", player);
      next.set("att", get.attitude(target, player));
      next.set("ai", (card) => {
        const { player: player2, att, sourcex } = get.event();
        if (att > 0) {
          return 15 - get.value(card);
        }
        if (game.countPlayer((current) => current != sourcex) <= 3) {
          return (get.type(card) != "basic" ? 10 : 8) - get.value(card);
        }
        return 0;
      });
      return next;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const map = await game.chooseAnyOL(event.targets, get.info(event.name).chooseToGive, [player]).forResult();
      if (!map.size) {
        return;
      }
      const cards2 = [];
      for (const target of Array.from(map.keys())) {
        const result2 = map.get(target);
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length)) {
          cards2.addArray(result2.cards);
        }
      }
      let next;
      if (cards2.length) {
        next = player.gain(cards2, "giveAuto");
        await next;
      }
      const targets = game.filterPlayer((current) => {
        return !current.hasHistory("lose", (evt) => evt.getParent() == next && get.type(evt.cards[0]) != "basic");
      });
      if (!targets.length) {
        return;
      }
      const result = await player.chooseTarget("\u9738\u671D\uFF1A\u662F\u5426\u5BF9\u4E00\u540D\u672A\u4EA4\u7ED9\u4F60\u975E\u57FA\u672C\u724C\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", (card, player2, target) => {
        return get.event().targetx.includes(target);
      }).set("targetx", targets).set("ai", (target) => {
        const player2 = get.player();
        return get.damageEffect(target, player2, player2);
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_b = result.targets) == null ? void 0 : _b.length)) {
        const target = result.targets[0];
        player.line(target, "green");
        await target.damage(player);
        if (target == player) {
          player.addTempSkill("olbachao_effect", { global: "phaseAnyAfter" });
          player.addGaintag(player.getCards("h"), "olbachao_effect");
          if (!player.hasSkill("olrumo", null, null, false)) {
            player.addSkill("olrumo");
          }
        }
      }
    },
    subSkill: {
      effect: {
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        trigger: {
          player: "useCard1"
        },
        firstDo: true,
        charlotte: true,
        filter(event, player) {
          if (event.addCount === false) {
            return false;
          }
          return player.hasHistory("lose", (evt) => {
            var _a, _b;
            const evtx = evt.relatedEvent || evt.getParent();
            if (evtx != event) {
              return false;
            }
            return (_b = (_a = Object.values(evt.gaintag_map)) == null ? void 0 : _a.flat()) == null ? void 0 : _b.includes("olbachao_effect");
          });
        },
        async cost(event, trigger, player) {
          trigger.addCount = false;
          const stat = player.getStat("card"), name2 = trigger.card.name;
          if (typeof stat[name2] == "number" && stat[name2] > 0) {
            stat[name2]--;
          }
        },
        mod: {
          targetInRange(card, player) {
            var _a;
            if (get.number(card) === "unsure" || ((_a = card.cards) == null ? void 0 : _a.some((card2) => card2.hasGaintag("olbachao_effect")))) {
              return true;
            }
          },
          cardUsable(card, player) {
            var _a;
            if (get.number(card) === "unsure" || ((_a = card.cards) == null ? void 0 : _a.some((card2) => card2.hasGaintag("olbachao_effect")))) {
              return Infinity;
            }
          }
        }
      }
    }
  },
  olfuzai: {
    audio: 5,
    enable: "chooseToUse",
    locked: true,
    filter(event, player) {
      const hs = player.getCards("he", (card) => get.type(card) == "equip");
      if (!hs.length) {
        return false;
      }
      return ["jiedao", "wuzhong"].some((name2) => {
        return hs.some((card) => {
          const vcard = get.autoViewAs({ name: name2 }, [card]);
          return event.filterCard(vcard, player, event) && player.hasUseTarget(vcard);
        });
      });
    },
    chooseButton: {
      dialog(event, player) {
        const hs = player.getCards("he", (card) => get.type(card) == "equip");
        const list = ["jiedao", "wuzhong"].filter((name2) => {
          return hs.some((card) => {
            const vcard = get.autoViewAs({ name: name2 }, [card]);
            return event.filterCard(vcard, player, event) && player.hasUseTarget(vcard);
          });
        });
        const dialog = ui.create.dialog("\u8986\u8F7D", [list, "vcard"], "hidden");
        dialog.direct = true;
        return dialog;
      },
      check(button) {
        const player = get.player(), card = get.autoViewAs({ name: button.link[2] }, "unsure");
        return player.getUseValue(card);
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2]
          },
          position: "he",
          filterCard(card, player2) {
            return get.type(card) == "equip";
          },
          async precontent(event, trigger, player2) {
            event.result.skill = "olfuzai";
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    hiddenCard(player, name2) {
      if (!["jiedao", "wuzhong"].includes(name2)) {
        return false;
      }
      return player.countCards("he", (card) => get.type(card) == "equip") > 0;
    },
    mod: {
      cardEnabled(card, player) {
        if (["jiedao", "wuzhong"].includes(get.name(card))) {
          return;
        }
        const hs = player.getCards("he", (card2) => get.type(card2) == "equip");
        if (get.type(card) == "equip" && "cards" in card && Array.isArray(card.cards) && card.cards.containsSome(...hs)) {
          return false;
        }
      },
      cardSavable(card, player) {
        if (["jiedao", "wuzhong"].includes(get.name(card))) {
          return;
        }
        const hs = player.getCards("he", (card2) => get.type(card2) == "equip");
        if (get.type(card) == "equip" && "cards" in card && Array.isArray(card.cards) && card.cards.containsSome(...hs)) {
          return false;
        }
      }
    },
    ai: {
      order: 8,
      result: {
        player: 1
      }
    },
    intro: {
      content: "\u89C6\u4E3A\u88C5\u5907\u7740\uFF1A$"
    },
    onremove(player, skill) {
      player.removeAdditionalSkill(skill);
      player.setStorage(skill, null, true);
    },
    group: "olfuzai_equip",
    subSkill: {
      equip: {
        audio: "olfuzai",
        trigger: {
          global: ["phaseBefore", "loseAfter", "loseAsyncAfter", "equipAfter", "addToExpansionAfter", "addJudgeAfter", "gainAfter"],
          player: ["enterGame", "expandEquipAfter", "disableEquipAfter", "enableEquipAfter", "changeHpAfter", "changeSkillsAfter"]
        },
        filter(event, player) {
          var _a;
          if (player.countCards("e")) {
            return player.getStorage("olfuzai").length;
          }
          if (event.name == "phase" && game.phaseNumber !== 0) {
            return false;
          }
          if (event.name == "changeSkills" && !((_a = event.addSkill) == null ? void 0 : _a.includes("olfuzai"))) {
            return false;
          }
          if (event.name.indexOf("Equip") > 0) {
            if (event.name == "disableEquip") {
              return player.getStorage("olfuzai").some((name2) => {
                const slot = get.subtype(name2);
                return event.slots.includes(slot) && !player.hasEmptySlot(slot);
              });
            }
            return ["equip1", "equip2"].some((slot) => {
              if (!event.slots.includes(slot) || !player.hasEmptySlot(slot)) {
                return false;
              }
              return !player.getStorage("olfuzai").some((name2) => get.subtype(name2) == slot);
            });
          }
          if (event.name != "changeHp" && player.getStorage("olfuzai").length) {
            return false;
          }
          return player.hasEmptySlot(1) || player.hasEmptySlot(2);
        },
        forced: true,
        async content(event, trigger, player) {
          if (player.getStorage("olfuzai").length) {
            let list = [];
            if (trigger.name == "disableEquip") {
              list = player.getStorage("olfuzai").filter((name2) => {
                return player.hasEmptySlot(get.subtype(name2));
              });
            }
            if (list.length) {
              player.setStorage("olfuzai", list, true);
              const skills3 = [];
              for (const name2 of list) {
                const info = lib.card[name2];
                if ((info == null ? void 0 : info.skills) && Array.isArray(info.skills)) {
                  skills3.addArray(info.skills);
                }
              }
              player.addExtraEquip(`olfuzai`, list, true);
              if (skills3.length) {
                player.addAdditionalSkill("olfuzai", skills3);
              }
            } else {
              player.removeExtraEquip("olfuzai");
              player.setStorage("olfuzai", [], true);
              player.removeAdditionalSkill("olfuzai");
            }
          }
          if (player.countCards("e")) {
            return;
          }
          const cards2 = [];
          const check = (slot) => {
            if (!player.hasEmptySlot(slot)) {
              return false;
            }
            return player.getStorage("olfuzai").every((name2) => get.subtype(name2) != slot);
          };
          if (check("equip1")) {
            const equip1 = lib.inpile.filter((name2) => get.subtype(name2) == "equip1").concat(["qibaodao", "baipidao"]).randomSort();
            let card = equip1.find((name2) => {
              var _a;
              const info = lib.card[name2];
              let range = 1;
              if ((_a = info == null ? void 0 : info.distance) == null ? void 0 : _a.attackFrom) {
                range -= info.distance.attackFrom;
              }
              return range == player.getHp();
            });
            if (!card) {
              card = equip1.randomGet();
            }
            cards2.push(card);
          }
          if (check("equip2")) {
            const equip2 = lib.inpile.filter((name2) => get.subtype(name2) == "equip2").randomSort();
            let card = equip2.find((name2) => {
              const num = get.cardNameLength(name2);
              return num == player.getHp();
            });
            if (!card) {
              card = equip2.randomGet();
            }
            cards2.push(card);
          }
          if (!cards2.length) {
            return;
          }
          const skills2 = [];
          for (const name2 of cards2) {
            const info = lib.card[name2];
            if ((info == null ? void 0 : info.skills) && Array.isArray(info.skills)) {
              skills2.addArray(info.skills);
            }
          }
          player.addExtraEquip(`olfuzai`, cards2, true);
          if (skills2.length) {
            player.addAdditionalSkill("olfuzai", skills2);
          }
          player.setStorage("olfuzai", cards2, true);
        },
        mod: {
          attackRangeBase(player) {
            var _a;
            const equips = player.getStorage("olfuzai");
            let range = 1;
            for (const card of equips) {
              const info = lib.card[card];
              if ((_a = info == null ? void 0 : info.distance) == null ? void 0 : _a.attackFrom) {
                range -= info.distance.attackFrom;
              }
            }
            return Math.max(player.getEquipRange(player.getCards("e")), range);
          }
        }
      }
    }
  },
  //谋戏子
  olsbxinchuan: {
    audio: 2,
    trigger: {
      global: "cardsDiscardAfter"
    },
    getSuits() {
      const suits = [];
      game.getGlobalHistory("cardMove", (evt) => {
        if (suits.length >= 4) {
          return;
        }
        if (evt.name == "lose") {
          if (evt.position == ui.discardPile) {
            for (let i of evt.cards) {
              if (get.position(i) == "d") {
                const suit = get.suit(i, false);
                if (suit && lib.suit.includes(suit)) {
                  suits.add(suit);
                }
              }
            }
          }
        } else {
          if (evt.name == "cardsDiscard") {
            for (let i of evt.cards) {
              if (get.position(i) == "d") {
                const suit = get.suit(i, false);
                if (suit && lib.suit.includes(suit)) {
                  suits.add(suit);
                }
              }
            }
          }
        }
      });
      return suits;
    },
    filter(event, player) {
      const evt = event.getParent();
      if (evt.name != "orderingDiscard") {
        return false;
      }
      const suits = get.info("olsbxinchuan").getSuits();
      if (suits.length >= 4) {
        return false;
      }
      const evtx = evt.relatedEvent || evt.getParent();
      return player.hasHistory("useCard", (evtxx) => {
        if (get.type2(evtxx.card) != "trick") {
          return false;
        }
        return evtx.getParent() == (evtxx.relatedEvent || evtxx.getParent());
      });
    },
    async cost(event, trigger, player) {
      const suits = get.info(event.skill).getSuits(), num = 4 - suits.length;
      let prompt = get.prompt2(event.skill).replaceAll("\u4E3A\u672C\u56DE\u5408\u5F03\u724C\u5806\u7F3A\u5C11\u7684\u82B1\u8272\u6570", `\u76EE\u524D\u4E3A${num}`);
      event.result = await player.chooseTarget(prompt).set("numx", num).set("ai", (target) => {
        const { player: player2, numx: num2 } = get.event();
        let list = [1, -1].map((key) => Array.from(Array(num2)).map((i) => key)).flat(), current = target, map = /* @__PURE__ */ new Map(), att = get.sgnAttitude(player2, current), val = 0.4 * att;
        while (list.length) {
          let count = list.shift();
          map.set(current, (map.has(current) ? map.get(current) : 0) + count);
          val += att * count;
          if (current.countCards("h") + map.get(current) == current.getHp()) {
            current = current.getNext();
            att = get.sgnAttitude(player2, current);
          }
        }
        return val;
      }).forResult();
    },
    async content(event, trigger, player) {
      const draw = async (current2) => await current2.draw(), discard = async (current2) => {
        if (current2.countDiscardableCards(current2, "he")) {
          await current2.chooseToDiscard("he", true);
        }
      };
      let num = 4 - get.info(event.name).getSuits().length, count = 0, current = event.targets[0];
      while (count < num) {
        if (!current) {
          break;
        }
        count++;
        await draw(current);
        if (current.countCards("h") == current.getHp()) {
          current = current.getNext();
          while (!(current == null ? void 0 : current.isIn())) {
            current = current.getNext();
          }
        }
        num = 4 - get.info(event.name).getSuits().length;
      }
      count = 0;
      while (count < num) {
        if (!current) {
          break;
        }
        count++;
        await discard(current);
        if (current.countCards("h") == current.getHp()) {
          current = current.getNext();
          while (!(current == null ? void 0 : current.isIn())) {
            current = current.getNext();
          }
        }
        num = 4 - get.info(event.name).getSuits().length;
      }
    }
  },
  olsbjinjin: {
    audio: 2,
    enable: "chooseToUse",
    onChooseToUse(event) {
      if (game.online) {
        return;
      }
      event.set("olsbjinjin", get.discarded().filterInD("d"));
    },
    filter(event, player) {
      var _a;
      if (!((_a = event.olsbjinjin) == null ? void 0 : _a.length)) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[0] !== "trick") {
          return false;
        }
        const card = new lib.element.VCard({ name: info[2], isCard: true });
        return event.filterCard(card, player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const cards2 = get.inpileVCardList((info) => {
          if (info[0] !== "trick") {
            return false;
          }
          const card = new lib.element.VCard({ name: info[2], isCard: true });
          return event.filterCard(card, player, event);
        });
        return ui.create.dialog("\u91D1\u70EC", [cards2, "vcard"]);
      },
      check(button) {
        const player = get.player(), link = button.link;
        const card = new lib.element.VCard({ name: link[2], isCard: true });
        return player.getUseValue(card);
      },
      backup(links, player) {
        return {
          audio: "olsbjinjin",
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true
          },
          log: false,
          async precontent(event, trigger, player2) {
            var _a;
            const skill = "olsbjinjin";
            player2.logSkill(skill);
            const cards2 = get.discarded().filterInD("d");
            if (cards2.length) {
              const num = cards2.reduce((list, card) => list.add(get.suit(card, false)), []).length;
              const result = cards2.length == 1 ? { bool: true, links: cards2 } : await player2.chooseButton(["\u91D1\u70EC\uFF1A\u79FB\u51FA\u4EFB\u610F\u5F20\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u724C", cards2], [1, num], true).set("filterButton", (button) => {
                var _a2;
                const suit = get.suit(button.link, false);
                return (_a2 = ui.selected.buttons) == null ? void 0 : _a2.every((buttonx) => get.suit(buttonx.link, false) !== suit);
              }).set("complexSelect", true).forResult();
              if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
                const next = player2.addToExpansion(result.links, "draw2");
                next.gaintag.add(skill);
                await next;
                game.log(player2, "\u5C06", result.links, "\u79FB\u51FA\u4E86\u6E38\u620F");
              }
            }
            await player2.removeSkills(skill);
            player2.markSkill(skill);
            player2.when({
              global: "phaseEnd"
            }).filter((evt) => player2.hasHistory("damage")).step(async (event2, trigger2, player3) => {
              var _a2;
              const result = await player3.chooseTarget(`###\u91D1\u70EC###\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u3016\u91D1\u70EC\u3017${player3.countExpansions(skill) ? `\u548C${get.translation(player3.getExpansions(skill))}` : ""}`, true).set("ai", (target) => {
                return get.attitude(get.player(), target);
              }).forResult();
              if ((result == null ? void 0 : result.bool) && ((_a2 = result.targets) == null ? void 0 : _a2.length)) {
                const target = result.targets[0];
                player3.line(target, "green");
                const cards3 = player3.getExpansions(skill);
                if (cards3 == null ? void 0 : cards3.length) {
                  await target.gain(cards3, "give", player3);
                }
                await target.addSkills(skill);
              }
            }).assign({ audio: "olsbjinjin", popup: true }).translation("\u91D1\u70EC");
          }
        };
      },
      prompt(links, player) {
        return `###\u91D1\u70EC###\u9009\u62E9${get.translation(links[0][2])}\u7684\u76EE\u6807`;
      }
    },
    marktext: "\u70EC",
    intro: {
      mark(dialog, storage, player) {
        const cards2 = player.getExpansions("olsbjinjin");
        if (player.isUnderControl(true)) {
          dialog.addAuto(cards2);
        } else {
          return "\u5171\u6709" + get.cnNumber(cards2.length) + "\u5F20\u724C";
        }
      },
      markcount: "expansion"
    },
    hiddenCard(player, name2) {
      if (get.type(name2) != "trick") {
        return false;
      }
      return get.discarded().filterInD("d").length;
    },
    ai: {
      order: 1,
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
  //闪朱儁
  olfendi: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.targets.length == 1 && event.card.name == "sha" && event.targets[0].countCards("h") > 0;
    },
    logTarget: "target",
    async cost(event, trigger, player) {
      const { target } = trigger;
      event.result = await player.choosePlayerCard(target, "h", [1, player.maxHp], `\u5206\u654C\uFF1A\u5C55\u793A${get.translation(target)}\u81F3\u591A${get.cnNumber(player.maxHp, true)}\u5F20\u624B\u724C`, "allowChooseAll").set("ai", (button) => {
        if (_status.event.all) {
          return 1;
        }
        if (ui.selected.buttons.length) {
          return 0;
        }
        return Math.random();
      }).set("all", !target.mayHaveShan(player, "use") && Math.random() < 0.75).set("forceAuto", true).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2, name: name2 } = event, { target } = trigger;
      await target.showCards(cards2, get.translation(player) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u5206\u654C\u3011");
      target.addTempSkill("olfendi_tag");
      target.addGaintag(cards2, "olfendi_tag");
      target.markAuto("olfendi_tag", [trigger.getParent()]);
      player.when({
        source: "damageSource",
        player: "useCardAfter"
      }).filter((evt) => {
        if (evt.name == "useCard") {
          return evt == trigger.getParent();
        }
        return evt.getParent((evtx) => evtx == trigger.getParent(), true) && evt.player == target;
      }).step(async (event2, trigger2, player2) => {
        if (trigger2.name == "useCard") {
          return;
        }
        player2.logSkill(name2, [target]);
        const cardsx = [...target.getCards("h"), ...Array.from(ui.discardPile)].filter((card) => cards2.includes(card));
        if (cardsx.length) {
          await player2.gain(cardsx, "give");
        }
      });
    },
    subSkill: {
      tag: {
        charlotte: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
          delete player.storage[skill];
        },
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          return player.getStorage("olfendi_tag").includes(event);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const { name: name2 } = event;
          player.unmarkAuto(name2, [trigger]);
          if (!player.getStorage(name2).length) {
            player.removeSkill(name2);
          }
        },
        mod: {
          cardEnabled(card, player) {
            var _a, _b;
            if (!((_a = card == null ? void 0 : card.cards) == null ? void 0 : _a.length) || ((_b = card.cards) == null ? void 0 : _b.some((i) => !i.hasGaintag("olfendi_tag")))) {
              return false;
            }
            if (get.itemtype(card) == "card") {
              if (!card.hasGaintag("olfendi_tag")) {
                return false;
              }
            }
          },
          cardRespondable(card, player) {
            return lib.skill.olfendi_tag.mod.cardEnabled.apply(this, arguments);
          },
          cardSavable(card, player) {
            return lib.skill.olfendi_tag.mod.cardEnabled.apply(this, arguments);
          }
        }
      }
    }
  },
  oljuxiang: {
    audio: 2,
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    usable: 1,
    filter(event, player) {
      const evt = event.getParent("phaseDraw");
      if ((evt == null ? void 0 : evt.name) == "phaseDraw") {
        return false;
      }
      const hs = player.getCards("h"), cards2 = event.getg(player).filter((i) => hs.includes(i));
      return cards2.length && cards2.every((card) => lib.filter.cardDiscardable(card, player, "oljuxiang"));
    },
    check(event, player) {
      const target = _status.currentPhase;
      if (!target || get.attitude(player, target) <= 0) {
        return false;
      }
      const evt = event.getParent("phase");
      if (!evt || !evt.phaseList.some((phase, index) => index >= evt.num && phase.startsWith("phaseUse"))) {
        return false;
      }
      if (target.getCardUsable({ name: "sha" }) >= target.countCards("hs", "sha")) {
        return false;
      }
      if (!target.hasValueTarget({ name: "sha" })) {
        return false;
      }
      const hs = player.getCards("h"), cards2 = event.getg(player).filter((i) => hs.includes(i));
      return cards2.reduce((val, card) => val + get.value(card), 0) < 10;
    },
    prompt2(event, player) {
      const hs = player.getCards("h"), cards2 = event.getg(player).filter((i) => hs.includes(i)), target = _status.currentPhase;
      let str = `\u5F03\u7F6E${get.translation(cards2)}`;
      if (target == null ? void 0 : target.isIn()) {
        str = `${str}\uFF0C\u7136\u540E\u4EE4${get.translation(target)}\u672C\u56DE\u5408\u51FA\u6740\u6B21\u6570+${cards2.length}`;
      }
      return str;
    },
    async content(event, trigger, player) {
      const hs = player.getCards("h"), cards2 = trigger.getg(player).filter((i) => hs.includes(i));
      await player.modedDiscard(cards2);
      const target = _status.currentPhase;
      if (target == null ? void 0 : target.isIn()) {
        player.line(target);
        target.addTempSkill("oljuxiang_sha");
        target.addMark("oljuxiang_sha", cards2.length, false);
      }
    },
    subSkill: {
      sha: {
        charlotte: true,
        intro: { content: "\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" },
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("oljuxiang_sha");
            }
          }
        }
      }
    }
  },
  //闪孙坚
  olpingtao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      const att = get.attitude(target, player);
      const card = new lib.element.VCard({ name: "sha", isCard: true });
      const bool = player.canUse(card, target, false, true);
      if (!bool && !target.hasCards("he")) {
        return;
      }
      const result = await target.chooseToGive(player, `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u5E73\u8BA8\u3011`, `\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\u5E76\u4EE4\u5176\u672C\u56DE\u5408\u83B7\u5F97\u4E00\u4E2A\u201C\u8BA8\u201D\u6807\u8BB0${bool ? "\uFF1B\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u4EE4\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011" : ""}`, "he").set("ai", (card2) => {
        const { give, att: att2 } = get.event();
        if (give) {
          if (card2.name == "tao" || card2.name == "jiu") {
            return 0;
          }
          return 8 - get.value(card2);
        }
        if (att2 < 0 && card2.name == "sha") {
          return -1;
        }
        return 6 - get.value(card2);
      }).set("forced", !bool).set("give", !bool || (att >= 0 || target.hp == 1 && target.countCards("hs", "shan") <= 1) && get.effect(target, { name: "sha" }, player, target) < 0).set("att", att).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        player.addTempSkill(event.name + "_sha");
        player.addMark(event.name + "_sha", 1);
      } else if (player.canUse(card, target, false, true)) {
        await player.useCard(card, target);
      }
    },
    ai: {
      expose: 0.15,
      order: 8,
      result: {
        target(player, target) {
          if (get.attitude(player, target) >= 0) {
            return Math.sqrt(target.countCards("he"));
          }
          if (player.countCards("hs", "sha")) {
            return -0.2;
          }
          return get.effect(target, { name: "sha", isCard: true }, player, target);
        }
      }
    },
    subSkill: {
      sha: {
        audio: "olpingtao",
        charlotte: true,
        onremove: true,
        marktext: "\u8BA8",
        intro: { content: "\u672C\u56DE\u5408\u4F7F\u7528\u7684\u3010\u6740\u3011\u53EF\u5F03\u7F6E\u4E00\u679A\u201C\u8BA8\u201D\u5E76\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807" },
        trigger: {
          player: "useCard1"
        },
        filter(event, player) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) == "sha" && player.hasMark("olpingtao_sha");
        },
        async cost(event, trigger, player) {
          const targets = game.filterPlayer((current) => {
            var _a;
            return !((_a = trigger.targets) == null ? void 0 : _a.includes(current)) && lib.filter.targetEnabled2(trigger.card, trigger.player, current) && lib.filter.targetInRange(trigger.card, trigger.player, current);
          }), num = Math.min(player.countMark(event.skill), targets.length);
          if (num <= 0) {
            return;
          }
          event.result = await player.chooseTarget(`\u5E73\u8BA8\uFF1A\u5F03\u7F6E\u4E00\u679A\u201C\u8BA8\u201D\u5E76\u4E3A\u6B64\u6740\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807`, (card, player2, target) => {
            return get.event().targetx.includes(target);
          }).set("targetx", targets).set("ai", (target) => {
            const trigger2 = get.event().getTrigger();
            return get.effect(target, trigger2.card, trigger2.player, trigger2.player);
          }).forResult();
        },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1);
          trigger.targets.addArray(event.targets);
        }
      }
    }
  },
  oljuelie: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return player.hasCard((card) => {
        if (get.position(card) === "h" && _status.connectMode) {
          return true;
        }
        return lib.filter.cardDiscardable(card, player);
      }, "he") && event.card.name == "sha" && player.getHp() > 0 && event.isFirstTarget;
    },
    logTarget: "targets",
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt(event.skill, trigger.targets), [1, player.getHp()], "he").set("allowChooseAll", true).set("ai", (card) => {
        if (ui.selected.cards.length >= _status.event.max) {
          return 0;
        }
        if (_status.event.goon) {
          return 4.5 - get.value(card);
        }
        return 0;
      }).set(
        "max",
        trigger.targets.reduce((sum, target) => sum + target.countDiscardableCards(player, "he"), 0)
      ).set(
        "goon",
        trigger.targets.every((target) => get.attitude(player, target) < 0)
      ).set("chooseonly", true).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b, _c, _d;
      const { cards: cards2 } = event;
      await player.discard(cards2);
      let num = cards2.length;
      const targets = [...trigger.targets].sortBySeat();
      for (let index = 0; index < targets.length; index++) {
        const next = targets[index].chooseToDiscard("he");
        next.forced = index === targets.length - 1;
        next.selectCard = next.forced ? num : [1, num];
        const result = await next.forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          num -= result.cards.length;
          if (num <= 0) {
            break;
          }
        }
      }
      player.addTempSkill("oljuelie_draw");
      const evt = trigger.getParent();
      (_c = (_b = evt.card).storage) != null ? _c : _b.storage = {};
      evt.card.storage.oljuelie = true;
      if (player.isMinHandcard() || player.isMinHp()) {
        (_d = evt.baseDamage) != null ? _d : evt.baseDamage = 1;
        evt.baseDamage++;
      }
    },
    group: "oljuelie_draw",
    subSkill: {
      draw: {
        charlotte: true,
        audio: "oljuelie",
        trigger: { source: "dieAfter" },
        filter(event, player) {
          var _a;
          return (_a = event.reason) == null ? void 0 : _a.getParent((evt) => {
            var _a2;
            return evt.name == "useCard" && ((_a2 = evt.card.storage) == null ? void 0 : _a2.oljuelie);
          }, true);
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          await player.drawTo(player.maxHp);
        }
      }
    },
    ai: {
      unequip_ai: true,
      skillTagFilter(player, tag, arg) {
        if (!arg || !arg.name || arg.name != "sha") {
          return false;
        }
        if (!arg.target) {
          return false;
        }
        var card = arg.target.getEquip(2);
        return card && get.value(card) > 0 && player.hasCard((cardx) => {
          return lib.filter.cardDiscardable(cardx, player, "oljuelie") && get.value(cardx) < 5;
        });
      }
    }
  },
  //魔孙权
  olquanyu: {
    init(player, skill) {
      var _a, _b;
      (_b = (_a = player.storage)[skill]) != null ? _b : _a[skill] = /* @__PURE__ */ new Map([]);
    },
    audio: 2,
    trigger: {
      global: "roundStart",
      player: "useCardToPlayer"
    },
    filter(event, player) {
      var _a, _b;
      if (event.name === "useCardToPlayer") {
        if (event.card.name !== "sha" || !event.isFirstTarget || event.targets.length > 1) return false;
        const storage = (_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(player)) != null ? _a : [[], void 0];
        const choice = storage[1], filter = (_b = lib.skill[choice]) == null ? void 0 : _b.filter;
        if (!choice) return false;
        return filter ? filter(event, player) : true;
      }
      return game.hasPlayer((target) => {
        var _a2;
        return ((_a2 = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(target)) != null ? _a2 : [[], void 0])[0].length < 6;
      });
    },
    forced: true,
    logTarget(event, player) {
      if (event.name === "useCardToPlayer") return event.target;
      return game.filterPlayer((target) => {
        var _a;
        return ((_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(target)) != null ? _a : [[], void 0])[0].length < 6;
      }).sortBySeat(player);
    },
    async content(event, trigger, player) {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      if (trigger.name === "useCardToPlayer") {
        const choice = (_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(player)) == null ? void 0 : _a[1];
        if (choice) await lib.skill[choice].contentx(trigger, player);
        return;
      }
      const result = await game.chooseAnyOL(
        event.targets,
        (target, player2) => {
          var _a2;
          const choosed = ((_a2 = player2.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(target)) != null ? _a2 : [[], void 0])[0];
          const choices = ["baihong", "qingming", "bixie", "zidian", "baili", "liuxing"].map((i) => `olquanyu_${i}`);
          return target.chooseButton(
            [
              '###\u6743\u5FA1###<div class="text center">\u8BF7\u9009\u62E9\u4E00\u9879\u201C\u6743\u5FA1\u201D\u6548\u679C</div>',
              [choices.slice(0, 3).map((i) => [i, lib.skill[i].description]), "tdnodes"],
              [choices.slice(3).map((i) => [i, lib.skill[i].description]), "tdnodes"],
              [
                (dialog) => {
                  dialog.buttons.forEach((i) => {
                    i.style.setProperty("width", "120px", "important");
                    i.style.setProperty("text-align", "center", "important");
                  });
                },
                "handle"
              ]
            ],
            true
          ).set("choosed", choosed).set("filterButton", (button) => {
            var _a3;
            return !((_a3 = get.event().choosed) == null ? void 0 : _a3.includes(button.link));
          }).set("ai", () => 1 + Math.random()).set("_global_waiting", true);
        },
        [player]
      ).forResult();
      if (result) {
        player.addTempSkill("olquanyu_clear", "roundStart");
        let num = 0, choice = (_c = (_b = result.get(player)) == null ? void 0 : _b.links) == null ? void 0 : _c[0];
        for (const [target, result2] of result.entries()) {
          const choice2 = (_d = result2.links) == null ? void 0 : _d[0];
          if (!choice2) continue;
          (_f = (_e = player.storage).olquanyu) != null ? _f : _e.olquanyu = /* @__PURE__ */ new Map([]);
          const choosed = ((_g = player.storage.olquanyu.get(target)) != null ? _g : [[], void 0])[0];
          const choices = [...choosed, choice2];
          player.storage.olquanyu.set(target, [choices, choice2]);
          game.broadcast((player2, storage) => player2.storage.olquanyu = storage, player, player.storage.olquanyu);
          const rumo = player.hasSkill("olqiangang_effect") && target !== player;
          for (const i of choices) {
            if (!rumo) target.removeTip(i);
            target.unmarkSkill(i);
          }
          const func = (target2, choices2, choice3) => {
            var _a2;
            for (const i of choices2) target2.addTip(i, lib.skill[i].description, false, { width: "fit-content" }, true);
            target2.markSkill(choice3, null, null, true);
            if ((_a2 = target2.marks[choice3]) == null ? void 0 : _a2.firstChild.innerHTML) {
              target2.marks[choice3].firstChild.innerHTML = lib.skill[choice3].intro.name.slice(0, target2.marks[choice3].firstChild.innerHTML.length);
            }
          };
          if (player === game.me) func(target, rumo ? choices : [choice2], choice2);
          else if (player.isOnline2()) player.send(func, target, rumo ? choices : [choice2], choice2);
          if (target === game.me) func(target, rumo ? choices : [choice2], choice2);
          else if (target.isOnline2()) target.send(func, target, rumo ? choices : [choice2], choice2);
          if (choice2 === (choice || ((_h = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(player)) == null ? void 0 : _h[1])) && num < 3) num++;
        }
        if (num > 0) await player.draw(num);
      }
    },
    mod: {
      cardUsableTarget(card, player, target) {
        var _a;
        const storage = (_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(player)) != null ? _a : [[], void 0];
        if (storage[1] === "olquanyu_liuxing" && card.name === "sha" && ![...ui.selected.targets].remove(target).length) return true;
      }
    },
    ai: {
      unequip_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        if (!(arg == null ? void 0 : arg.card) || !arg.target || arg.card.name !== "sha" || !![...ui.selected.targets].remove(arg.target).length) return false;
        const storage = (_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(player)) != null ? _a : [[], void 0];
        return storage[1] === "olquanyu_bixie";
      }
    },
    subSkill: {
      clear: {
        charlotte: true,
        onremove(player) {
          for (const target of game.filterPlayer()) {
            if (!player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).has(target)) return;
            const [choices, choice] = player.storage.olquanyu.get(target);
            if (!player.hasSkill("olqiangang_effect") || target === player) target.removeTip(choice);
            target.unmarkSkill(choice);
            player.storage.olquanyu.set(target, [choices, void 0]);
            game.broadcast((player2, storage) => player2.storage.olquanyu = storage, player, player.storage.olquanyu);
          }
        }
      },
      baihong: {
        description: "\u4F24\u5BB3+1",
        intro: {
          name: "\u767D\u8679",
          content: ["\u4F24\u5BB3+1", '<span style="font-family:yuanli">\u201C\u767D\u8679\u8D2F\u82CD\u7A79\uFF0C\u6325\u5203\u8840\u6E85\u5BAB\u201D</span>'].join("<br><br>")
        },
        async contentx(trigger, player) {
          trigger.getParent().baseDamage++;
          game.log(trigger.card, "\u9020\u6210\u7684\u4F24\u5BB3+1");
        }
      },
      qingming: {
        description: "\u76EE\u6807+1",
        intro: {
          name: "\u9752\u51A5",
          content: ["\u76EE\u6807+1", '<span style="font-family:yuanli">\u201C\u5203\u4F3C\u5BD2\u6F6D\u6C34\uFF0C\u5251\u51FA\u6420\u7A7A\u660E\u201D</span>'].join("<br><br>")
        },
        filter(evt, player) {
          const event = evt.getParent();
          return game.hasPlayer((target) => {
            if (event.targets.includes(target)) return false;
            return lib.filter.targetEnabled2(event.card, player, target) && lib.filter.targetInRange(event.card, player, target);
          });
        },
        async contentx(evt, player) {
          var _a;
          const trigger = evt.getParent();
          const targets = game.filterPlayer((target) => {
            if (trigger.targets.includes(target)) return false;
            return lib.filter.targetEnabled2(trigger.card, player, target) && lib.filter.targetInRange(trigger.card, player, target);
          });
          if (!targets.length) return;
          const result = targets.length > 1 ? await player.chooseTarget(
            `\u6743\u5FA1\uFF1A\u4E3A${get.translation(trigger.card)}\u989D\u5916\u9009\u62E9\u4E00\u4E2A\u76EE\u6807`,
            (card, player2, target) => {
              var _a2;
              const trigger2 = get.event().triggerx;
              if ((_a2 = trigger2.targets) == null ? void 0 : _a2.includes(target)) return false;
              return lib.filter.targetEnabled2(trigger2.card, player2, target) && lib.filter.targetInRange(trigger2.card, player2, target);
            },
            true
          ).set("triggerx", trigger).set("ai", (target) => {
            const { player: player2, triggerx: trigger2 } = get.event();
            return get.effect(target, trigger2.card, player2, player2);
          }).forResult() : { bool: true, targets };
          if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
            const targets2 = result.targets.sortBySeat();
            player.line(targets2);
            trigger.targets.addArray(targets2);
            game.log(targets2, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
          }
        }
      },
      bixie: {
        description: "\u65E0\u89C6\u9632\u5177",
        intro: {
          name: "\u8F9F\u90AA",
          content: ["\u65E0\u89C6\u9632\u5177", '<span style="font-family:yuanli">\u201C\u795E\u950B\u6240\u5411\u8BDB\u90AA\u6076\uFF0C\u5229\u5203\u98DE\u51FA\u9B3C\u9B45\u60CA\u201D</span>'].join("<br><br>")
        },
        async contentx(trigger, player) {
          trigger.target.addTempSkill("qinggang2");
          trigger.target.storage.qinggang2.add(trigger.card);
          trigger.target.markSkill("qinggang2");
        }
      },
      zidian: {
        description: "\u4E0D\u53EF\u54CD\u5E94",
        intro: {
          name: "\u7D2B\u7535",
          content: ["\u4E0D\u53EF\u54CD\u5E94", '<span style="font-family:yuanli">\u201C\u6070\u4F3C\u660E\u7A7A\u7D2B\u7535\u751F\uFF0C\u795E\u5175\u821E\u8D77\u5FEB\u5982\u98CE\u201D</span>'].join("<br><br>")
        },
        filter(event, player) {
          return !event.getParent().directHit.includes(event.target);
        },
        async contentx(trigger, player) {
          trigger.getParent().directHit.add(trigger.target);
          game.log(trigger.target, "\u4E0D\u53EF\u54CD\u5E94", trigger.card);
        }
      },
      baili: {
        description: "\u989D\u5916\u7ED3\u7B97",
        intro: {
          name: "\u767E\u91CC",
          content: ["\u989D\u5916\u7ED3\u7B97", '<span style="font-family:yuanli">\u201C\u950B\u8292\u9707\u56DB\u65B9\uFF0C\u53EF\u606F\u5929\u4E0B\u5175\u201D</span>'].join("<br><br>")
        },
        async contentx(trigger, player) {
          trigger.getParent().effectCount++;
          game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
        }
      },
      liuxing: {
        description: "\u65E0\u6B21\u6570",
        intro: {
          name: "\u6D41\u661F",
          content: ["\u65E0\u6B21\u6570\u9650\u5236", '<span style="font-family:yuanli">\u201C\u6D41\u884C\u98DE\u7389\u5F39\uFF0C\u7834\u9635\u6E05\u8FB9\u5C18\u201D</span>'].join("<br><br>")
        },
        filter(event, player) {
          return event.getParent().addCount !== false;
        },
        async contentx(trigger, player) {
          trigger.getParent().addCount = false;
          const stat = player.getStat().card, name2 = trigger.card.name;
          if (typeof stat[name2] === "number") stat[name2]--;
          game.log(trigger.card, "\u4E0D\u8BA1\u5165\u6B21\u6570");
        }
      }
    }
  },
  oltianen: {
    audio: 3,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      var _a, _b;
      if (!event.isFirstTarget || event.targets.length > 1) return false;
      const playerChoice = ((_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(player)) != null ? _a : [[], void 0])[1];
      const targetChoice = ((_b = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(event.target)) != null ? _b : [[], void 0])[1];
      if (!playerChoice || !targetChoice) return false;
      return !player.getStorage("oltianen_used").includes(playerChoice === targetChoice);
    },
    forced: true,
    logTarget: "target",
    async content(event, trigger, player) {
      var _a, _b, _c, _d;
      const target = trigger.target;
      player.addTempSkill("oltianen_used");
      const playerChoice = (_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(player)) == null ? void 0 : _a[1];
      const targetChoice = (_b = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(target)) == null ? void 0 : _b[1];
      player.markAuto("oltianen_used", [playerChoice === targetChoice]);
      if (playerChoice === targetChoice) {
        const card = get.cardPile("sha");
        if (card) {
          player.addSkill("oltianen_effect");
          const next = player.gain(card, "gain2");
          next.gaintag.add("oltianen_effect");
          await next;
        }
      } else {
        const cards2 = target.getDiscardableCards(player, "he");
        if (cards2.length) {
          const next = target.discard(cards2.randomGet());
          next.discarder = player;
          await next;
        }
        if (((_d = (_c = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(target)) == null ? void 0 : _c[0]) == null ? void 0 : _d.length) < 6) {
          player.logSkill("olquanyu", target);
          const next = game.createEvent("olquanyu");
          next.player = player;
          next.targets = [target];
          next._trigger = event;
          next.setContent(lib.skill.olquanyu.content);
          await next;
        }
      }
    },
    ai: { combo: "olquanyu" },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      effect: {
        charlotte: true,
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("oltianen_effect")) return true;
          },
          cardDiscardable(card, player, name2) {
            if (name2 === "phaseDiscard" && card.hasGaintag("oltianen_effect")) return false;
          }
        }
      }
    }
  },
  olqiangang: {
    audio: 3,
    enable: "phaseUse",
    filter(event, player) {
      return !player.hasSkill("olrumo", null, false, false) && player.hasSkill("oltianen", null, false, false);
    },
    skillAnimation: true,
    animationColor: "wood",
    manualConfirm: true,
    async content(event, trigger, player) {
      player.addSkill("olrumo");
      await player.removeSkills("oltianen");
      player.addSkill(`${event.name}_effect`);
    },
    ai: {
      combo: "olquanyu",
      order(item, player) {
        return get.order({ name: "sha" }, player) + 0.1;
      },
      result: {
        player(player) {
          var _a;
          const playerChoice = ((_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(player)) != null ? _a : [[], void 0])[1];
          return player.countCards("hs", (card) => {
            if (card.name !== "sha" || !player.hasUseTarget(card)) return false;
            return game.hasPlayer((target) => {
              var _a2;
              if (!player.canUse(card, target) || get.effect(target, card, player, player) < 0) return false;
              const targetChoices = ((_a2 = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(target)) != null ? _a2 : [[], void 0])[0];
              return [playerChoice, ...targetChoices].unique().length > 3;
            });
          });
        }
      }
    },
    derivation: "olrumo",
    subSkill: {
      effect: {
        charlotte: true,
        init(player) {
          var _a;
          for (const target of game.filterPlayer()) {
            if (target === player) continue;
            const choices = ((_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(target)) != null ? _a : [[], void 0])[0];
            if (!choices.length) continue;
            const func = (player2, target2, choices2) => {
              for (const i of choices2) target2.addTip(i, lib.skill[i].description, false, { width: "fit-content" }, true);
            };
            if (player === game.me) func(player, target, choices);
            else if (player.isOnline2()) player.send(func, player, target, choices);
            if (target === game.me) func(player, target, choices);
            else if (target.isOnline2()) target.send(func, player, target, choices);
          }
        },
        onChooseToUse(event) {
          event.targetprompt2.add((target) => {
            var _a;
            const player = get.player(), card = get.card();
            if (!card || card.name !== "sha" || !target.classList.contains("selectable")) return false;
            const choices = ((_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(target)) != null ? _a : [[], void 0])[0];
            if (choices.length) return `<span class='bluetext'>${choices.map((i) => lib.skill[i].intro.name[0]).join("")}</span>`;
          });
        },
        audio: "olqiangang",
        trigger: { player: "useCardToPlayer" },
        filter(event, player) {
          var _a;
          if (event.card.name !== "sha" || !event.isFirstTarget || event.targets.length > 1) return false;
          const storage = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(event.target);
          return (_a = storage == null ? void 0 : storage[0]) == null ? void 0 : _a.some((choice) => {
            var _a2;
            const filter = (_a2 = lib.skill[choice]) == null ? void 0 : _a2.filter;
            return filter ? filter(event, player) : true;
          });
        },
        forced: true,
        logTarget: "target",
        async content(event, trigger, player) {
          var _a;
          const storage = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(trigger.target);
          for (const choice of (storage == null ? void 0 : storage[0]) || []) {
            const filter = (_a = lib.skill[choice]) == null ? void 0 : _a.filter;
            if (filter ? filter(trigger, player) : true) await lib.skill[choice].contentx(trigger, player);
          }
        },
        mod: {
          cardUsableTarget(card, player, target) {
            var _a;
            const storage = (_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(target)) != null ? _a : [[], void 0];
            if (storage[1] === "olquanyu_liuxing" && card.name === "sha" && ![...ui.selected.targets].remove(target).length) return true;
          }
        },
        ai: {
          unequip_ai: true,
          skillTagFilter(player, tag, arg) {
            var _a;
            if (!(arg == null ? void 0 : arg.card) || !arg.target || arg.card.name !== "sha" || !![...ui.selected.targets].remove(arg.target).length) return false;
            const storage = (_a = player.getStorage("olquanyu", /* @__PURE__ */ new Map([])).get(arg.target)) != null ? _a : [[], void 0];
            return storage[1] === "olquanyu_bixie";
          }
        }
      }
    }
  },
  //谋郭嘉
  olsbdinglun: {
    audio: 2,
    derivation: ["olsbquxi"],
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    selectTarget() {
      return [1, Math.ceil(game.countPlayer() / 2)];
    },
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      const { targets } = event;
      let num1 = 0, num2 = 0;
      game.filterPlayer().forEach((target) => {
        const num = target.countCards("h");
        if (targets.includes(target)) {
          num1 += num;
        } else {
          num2 += num;
        }
      });
      if (num1 > num2) {
        player.popup("\u6D17\u5177");
        player.addSkill(`${event.name}_clear`);
        player.markAuto(`${event.name}_clear`, targets);
        await game.doAsyncInOrder(targets, async (target, index) => {
          await target.addAdditionalSkills(`${event.name}_${player.playerid}`, "olsbquxi");
          await target.draw();
        });
      } else {
        player.popup("\u676F\u5177");
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          const targets = game.filterPlayer((i) => get.attitude(player, i) > 0);
          let num1 = 0, num2 = 0;
          game.filterPlayer().forEach((i) => {
            const num = i.countCards("h");
            if (targets.includes(i)) {
              num1 += num;
            } else {
              num2 += num;
            }
          });
          if (num1 > num2) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      clear: {
        charlotte: true,
        onremove: true,
        forceDie: true,
        forced: true,
        popup: false,
        trigger: {
          global: "die",
          player: "phaseZhunbeiBegin"
        },
        filter(event, player) {
          if (event.name == "die") {
            return player == event.player || player.getStorage("olsbdinglun_clear").includes(event.player);
          }
          return player.getStorage("olsbdinglun_clear").length > 0;
        },
        async content(event, trigger, player) {
          let targets = [];
          if (trigger.name == "die" && trigger.player !== player) {
            targets = [trigger.player];
          } else {
            targets = player.getStorage(event.name).slice();
          }
          await game.doAsyncInOrder(targets, async (target, index) => {
            player.unmarkAuto(event.name, target);
            await target.removeAdditionalSkills(`olsbdinglun_${player.playerid}`);
          });
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
        }
      }
    }
  },
  olsbquxi: {
    audio: 2,
    enable: "phaseUse",
    list: [
      ["guohe", "shan"],
      ["shunshou", "tao"]
    ],
    filter(event, player) {
      const list = get.info("olsbquxi").list;
      const storage = player.getStorage("olsbquxi_used");
      return list.some((arr) => !storage.includes(arr[0]) && player.hasCard(arr[1], "hes") && event.filterCard(get.autoViewAs({ name: arr[0] }, "unsure"), player, event));
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.info("olsbquxi").list.map((arr) => ["trick", "", arr[0]]);
        return ui.create.dialog("\u8D8B\u88AD", [list, "vcard"], "hidden");
      },
      filter(button) {
        const player = get.player();
        const name2 = get.info("olsbquxi").list.find((arr) => arr[0] == button.link[2])[1];
        return !player.getStorage("olsbquxi_used").includes(button.link[2]) && player.hasCard(name2, "hes") && get.event().getParent().filterCard(get.autoViewAs({ name: button.link[2] }, "unsure"), player, get.event().getParent());
      },
      check(button) {
        return get.player().getUseValue(get.autoViewAs({ name: button.link[2] }, "unsure"));
      },
      backup(links, player) {
        const name2 = get.info("olsbquxi").list.find((arr) => arr[0] == links[0][2])[1];
        return {
          filterCard: { name: name2 },
          position: "hes",
          viewAs: {
            name: links[0][2]
          },
          log: false,
          check(card) {
            return 7 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            player2.logSkill("olsbquxi");
            player2.addTempSkill("olsbquxi_used", "phaseChange");
            player2.markAuto("olsbquxi_used", event.result.card.name);
          }
        };
      },
      prompt(links, player) {
        const name2 = get.info("olsbquxi").list.find((arr) => arr[0] == links[0][2])[1];
        return `\u5C06\u4E00\u5F20\u3010${get.translation(name2)}\u3011\u5F53\u4F5C\u3010${get.translation(links[0][2])}\u3011\u4F7F\u7528`;
      }
    },
    ai: {
      order: 8,
      result: {
        player: 1
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u8F6C\u5316\uFF1A$"
        }
      }
    }
  },
  olsbjieli: {
    audio: 2,
    round: 1,
    trigger: { target: "useCardToTarget" },
    filter(event, player) {
      var _a;
      return ((_a = event.targets) == null ? void 0 : _a.length) == 1;
    },
    async cost(event, trigger, player) {
      const list = [`\u7531\u4F60\u91CD\u65B0\u9009\u62E9${get.translation(trigger.card)}\u7684\u76EE\u6807`, `\u89C2\u770B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6240\u6709\u624B\u724C\uFF0C\u83B7\u5F97\u5176\u4E2D\u4E0E${get.translation(trigger.card)}\u82B1\u8272\u76F8\u540C\u7684\u724C`];
      const canChangeTarget = game.hasPlayer((target) => trigger.player.canUse(trigger.card, target) && get.effect(target, trigger.card, trigger.player, player) > get.effect(trigger.target, trigger.card, trigger.player, player));
      if (!game.hasPlayer((target) => target != player && target.countCards("h"))) {
        const result = await player.chooseBool(get.prompt(event.skill), list[0]).set("choice", canChangeTarget).forResult();
        if (result == null ? void 0 : result.bool) {
          event.result = { bool: true, cost_data: 0 };
        }
      } else {
        let choice = 0;
        if (get.suit(trigger.card) != "none" && game.hasPlayer((target) => get.attitude(player, target) < 0 && target.countCards("h") > 5)) {
          choice = 1;
        } else if (canChangeTarget) {
          choice = 0;
        } else {
          choice = 2;
        }
        const result = await player.chooseControl("cancel2").set("choiceList", list).set("prompt", get.prompt2(event.skill)).set("choice", choice).forResult();
        if ((result == null ? void 0 : result.control) != "cancel2") {
          event.result = { bool: true, cost_data: result.index };
        }
      }
    },
    async content(event, trigger, player) {
      var _a, _b;
      const { cost_data: index } = event;
      if (index == 0) {
        const next = player.chooseTarget(`\u89E3\u7F79\uFF1A\u4E3A${get.translation(trigger.card)}\u91CD\u65B0\u6307\u5B9A\u76EE\u6807`, true, (card, player2, target) => {
          return get.event().getTrigger().player.canUse(card, target);
        }).set("_get_card", trigger.card).set("ai", (target) => get.effect(target, get.event().getTrigger().card, get.event().getTrigger().player, get.player()));
        next.targetprompt2.add((target) => {
          if (!target.isIn() || target != get.event().getTrigger().target) {
            return false;
          }
          return "\u539F\u76EE\u6807";
        });
        const result = await next.forResult();
        if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
          const { targets } = result;
          player.line(targets, "yellow");
          const evt = trigger.getParent();
          evt.targets.length = 0;
          evt.targets.addArray(targets);
          game.log(targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u65B0\u76EE\u6807");
        }
      } else {
        const result = await player.chooseTarget(`\u89E3\u7F79\uFF1A\u8BF7\u9009\u62E9\u8981\u89C2\u770B\u624B\u724C\u7684\u89D2\u8272`, true, lib.filter.notMe).set("ai", (target) => -get.attitude(get.player(), target) * target.countCards("h")).forResult();
        if ((_b = result == null ? void 0 : result.targets) == null ? void 0 : _b.length) {
          const {
            targets: [target]
          } = result;
          player.line(target, "yellow");
          await player.viewHandcards(target);
          const cards2 = target.getGainableCards(player, "h", { suit: get.suit(trigger.card) });
          if (cards2.length) {
            await player.gain(cards2, target, "give", "bySelf");
          }
        }
      }
    }
  },
  //界于禁
  ol_zhenjun: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current.countDiscardableCards(player, "he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("filterTarget", (_, player2, target) => target.countDiscardableCards(player2, "he")).set("ai", (target) => -get.attitude(get.player(), target) * (target.countCards("e") + 1)).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      const result = await player.discardPlayerCard(true, target, "he", Math.max(target.countCards("h") - target.hp, 1), "allowChooseAll").forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const num = result.cards.filter((card) => get.type(card) != "equip").length;
        if (num == 0) {
          return;
        }
        let resultx;
        if (num > player.countDiscardableCards(player, "he")) {
          resultx = { bool: false, cards: [] };
        } else {
          let prompt = `\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C\uFF0C\u6216\u4EE4${get.translation(target)}\u4E8E\u4F60\u7ED3\u675F\u9636\u6BB5\u6478${get.cnNumber(num)}\u5F20\u724C`;
          resultx = await player.chooseToDiscard(prompt, num, "he", "allowChooseAll").set("ai", (card) => {
            var _a2;
            const event2 = get.event();
            const phase = event2.getTrigger().getParent("phase");
            if ((phase == null ? void 0 : phase.name) == "phase" && ((_a2 = phase.phaseList) == null ? void 0 : _a2.length)) {
              const phaseJieshu = phase.phaseList.find((v, i) => i > phase.num && v.startsWith("phaseJieshu"));
              if (!phaseJieshu) {
                return 0;
              }
            }
            return 6 - get.value(card);
          }).forResult();
        }
        if (!(resultx == null ? void 0 : resultx.bool)) {
          target.when({ global: "phaseJieshuBegin" }).filter((evt) => {
            return evt.player == player;
          }).step(async function(event2, trigger2, player2) {
            await player2.draw(num);
          });
        }
      }
    }
  },
  ol_yizhong: {
    audio: 2,
    trigger: {
      player: "useCard",
      target: "useCardToBefore"
    },
    forced: true,
    filter(event, player) {
      if (event.card.name != "sha" || get.color(event.card) != "black") {
        return false;
      }
      if (event.player == player) {
        const num = player.countCards("h");
        return event.targets.some((target) => target.countCards("h") <= num);
      }
      return event.player.getHp() >= player.getHp();
    },
    logTarget(event, player) {
      if (event.player == player) {
        const num = player.countCards("h");
        return event.targets.filter((target) => target.countCards("h") <= num).sortBySeat(_status.currentPhase);
      }
      return null;
    },
    async content(event, trigger, player) {
      if (trigger.player == player) {
        trigger.directHit.addArray(event.targets);
        game.log(event.targets, "\u4E0D\u53EF\u54CD\u5E94", trigger.card);
      } else {
        trigger.cancel();
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a, _b;
        return ((_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.name) == "sha" && get.color(arg == null ? void 0 : arg.card, player) == "black" && ((_b = arg == null ? void 0 : arg.target) == null ? void 0 : _b.countCards("h")) < player.countCards("h");
      },
      effect: {
        target(card, player, target) {
          if (card.name != "sha" && get.color(card) != "black") {
            return;
          }
          if (player.getHp() > target.getHp()) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  //闪张辽
  olzhengbing: {
    audio: "jsrgzhengbing",
    enable: "phaseUse",
    usable: 3,
    filter(event, player) {
      return player.group == "qun" && player.countCards("he");
    },
    filterCard: lib.filter.cardRecastable,
    check(card) {
      var player = _status.event.player, val = 5 + ["shan", "tao"].includes(get.name(card)) * 1.5;
      if (player.needsToDiscard() > 2 && get.name(card) == "sha" && player.countCards("hs", "sha") > 1) {
        val += 0.5;
      }
      return val - get.value(card);
    },
    position: "he",
    groupSkill: "qun",
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards: cards2, name: name2 } = event;
      await player.recast(cards2);
      let type;
      switch (get.name(cards2[0])) {
        case "sha":
          type = "sha";
          player.addSkill("olzhengbing_sha");
          player.addMark("olzhengbing_sha", 1, false);
          break;
        case "shan":
          type = "shan";
          await player.draw();
          break;
        case "tao":
        case "jiu":
          type = "tao/jiu";
          player.addTempSkill("olzhengbing_dianjun", { global: ["phaseAfter", "phaseBeforeStart"] });
          break;
      }
      if (type) {
        player.getHistory("custom").push({ skill: name2, type });
      }
      if (player.getAllHistory("custom", (evt) => {
        return evt.skill == name2;
      }).map((evt) => evt.type).toUniqued().length >= 3) {
        await player.changeGroup("wei");
      }
    },
    ai: {
      order: 7,
      result: { player: 1 }
    },
    subSkill: {
      dianjun: {
        audio: "jsrgzhengbing",
        charlotte: true,
        trigger: { player: "phaseEnd" },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          trigger.phaseList.splice(trigger.num, 0, `phaseUse|${event.name}`);
        }
      },
      sha: {
        charlotte: true,
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("olzhengbing_sha");
          }
        },
        intro: {
          content: "\u624B\u724C\u4E0A\u9650+#"
        }
      }
    }
  },
  //谋许攸
  olsbqianfu: {
    audio: 2,
    zhuanhuanji: true,
    marktext: "\u262F",
    mark: true,
    intro: {
      content(storage, player) {
        if (!storage) {
          return `\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u4F7F\u7528\u3002\u7ED3\u7B97\u540E\uFF0C\u4F60\u53EF\u5C06\u56E0\u6B64\u5F03\u7F6E\u7684\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002`;
        }
        return `\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u3010\u706B\u653B\u3011\u4F7F\u7528\u3002\u7ED3\u7B97\u540E\uFF0C\u4F60\u53EF\u5C06\u56E0\u6B64\u5F03\u7F6E\u7684\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002`;
      }
    },
    group: "olsbqianfu_put",
    enable: "phaseUse",
    filter(event, player) {
      const bool = player.storage.olsbqianfu;
      return player.countCards("hes", (card) => get.color(card, player) == (!bool ? "black" : "red")) && event.filterCard(get.autoViewAs({ name: !bool ? "guohe" : "huogong" }, "unsure"), player, event) && (player.hasSkill("olsbqianfu_remove") ? !player.getStorage("olsbqianfu_used").includes(!bool ? "guohe" : "huogong") : true);
    },
    filterCard(card, player) {
      return get.color(card, player) === (!player.storage[get.event().skill] ? "black" : "red");
    },
    position: "hes",
    check(card) {
      return 7 - get.value(card);
    },
    viewAs(cards2, player) {
      const filter = get.event()._backup.filterCard;
      const viewAs = { name: !player.storage[get.event().skill] ? "guohe" : "huogong" };
      if (!filter(get.autoViewAs(viewAs, "unsure"))) {
        return null;
      }
      return viewAs;
    },
    prompt(event) {
      const name2 = !event.player.storage[event.skill] ? "guohe" : "huogong";
      const color = !event.player.storage[event.skill] ? "black" : "red";
      return `\u5C06\u4E00\u5F20${get.translation(color)}\u724C\u5F53\u4F5C${get.translation(name2)}\u4F7F\u7528`;
    },
    async precontent(event, trigger, player) {
      player.changeZhuanhuanji(event.name.slice(4));
      if (player.hasSkill(event.name.slice(4) + "_remove")) {
        player.addTempSkill(event.name.slice(4) + "_used", "phaseChange");
        player.markAuto(event.name.slice(4) + "_used", event.result.card.name);
      }
    },
    ai: {
      order: 6,
      result: {
        player: 1
      }
    },
    subSkill: {
      put: {
        audio: "olsbqianfu",
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return event.skill == "olsbqianfu" && get.info("olsbqianfu_put").getCards(event).length;
        },
        getCards(event) {
          const cards2 = game.players.reduce((list, target) => {
            const history = target.getHistory("lose", (evt) => {
              return evt.type == "discard" && evt.getlx !== false && evt.getParent(4) === event;
            });
            if (!history.length) {
              return list;
            }
            return list.addArray(history.reduce((listx, evt) => [...listx, ...evt.cards], []));
          }, []);
          return cards2.filterInD("d");
        },
        prompt2(event, player) {
          return `\u5C06${get.translation(get.info("olsbqianfu_put").getCards(event))}\u7F6E\u4E8E\u724C\u5806\u9876`;
        },
        async content(event, trigger, player) {
          const cards2 = get.info("olsbqianfu_put").getCards(trigger);
          game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u724C\u5806\u9876");
          await game.cardsGotoPile(cards2, "insert");
        }
      },
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u8F6C\u5316\uFF1A$"
        }
      },
      remove: {
        charlotte: true,
        forced: true,
        popup: false,
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          if (player.countCards("h")) {
            return false;
          }
          var evt = event.getl(player);
          return evt && evt.hs && evt.hs.length;
        },
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          await player.removeSkills("olsbqianfu");
        }
      }
    }
  },
  olsbyushi: {
    audio: 2,
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    getSkills(target) {
      return target.getSkills(null, false, false).filter((skill) => get.is.zhuanhuanji(skill, target));
    },
    async cost(event, trigger, player) {
      const next = player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const bool = !!get.info("olsbyushi").getSkills(target).length;
        const att = get.attitude(get.player(), target);
        if (!bool) {
          return att;
        }
        return false;
      });
      next.set(
        "targetprompt2",
        next.targetprompt2.concat([
          (target) => {
            if (!(target == null ? void 0 : target.isIn()) || !target.classList.contains("selectable")) {
              return;
            }
            return get.info("olsbyushi").getSkills(target).length ? "\u6709\u8F6C\u6362\u6280" : "\u65E0\u8F6C\u6362\u6280";
          }
        ])
      );
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const [target] = event.targets;
      const skills2 = get.info("olsbyushi").getSkills(target);
      if (!skills2.length) {
        target.addSkill("olsbqianfu_remove");
        await target.addSkills("olsbqianfu");
      } else {
        const result = await player.chooseButton([`\u9A6D\u52BF\uFF1A\u9009\u62E9\u53D8\u66F4${get.translation(target)}\u4E00\u4E2A\u6280\u80FD\u7684\u72B6\u6001`, [skills2, "skill"]], true).forResult();
        if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
          const skill = result.links[0];
          game.log(target, "\u7684", "#g\u3010" + get.translation(skill) + "\u3011", "\u53D1\u751F\u4E86\u72B6\u6001\u53D8\u66F4");
          target.popup(skill, "wood");
          target.changeZhuanhuanji(skill);
        }
      }
    },
    group: ["olsbyushi_draw"],
    subSkill: {
      draw: {
        audio: "olsbyushi",
        forced: true,
        locked: false,
        trigger: { global: "changeZhuanhuanji" },
        filter(event, player) {
          const index = game.getRoundHistory("everything", (evt) => evt.name == "changeZhuanhuanji").indexOf(event);
          return index >= 0 && index < player.maxHp;
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  olsbfenchao: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => get.attitude(get.player(), target)).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      player.awakenSkill(event.name);
      let cards2 = Array.from(ui.discardPile.childNodes).filter((card) => get.is.damageCard(card));
      if (cards2.length > game.players.length) {
        cards2 = cards2.randomGets(game.players.length);
      }
      target.addSkill(event.name + "_fire");
      if (cards2.length) {
        const next = target.gain(cards2, "gain2");
        next.gaintag.add(event.name + "_fire");
        await next;
      }
    },
    subSkill: {
      fire: {
        charlotte: true,
        forced: true,
        trigger: {
          global: "damageBegin1"
        },
        filter(event, player) {
          return event.card && player.hasHistory("lose", (evt) => {
            const evtx = evt.relatedEvent || evt.getParent();
            if (evtx.card !== event.card) {
              return false;
            }
            return Object.values(evt.gaintag_map).flat().includes("olsbfenchao_fire");
          });
        },
        async content(event, trigger, player) {
          game.setNature(trigger, "fire");
        }
      }
    }
  },
  //谋鲁肃
  olsbduduan: {
    audio: 2,
    phasename: ["phaseJudge", "phaseDraw", "phaseUse", "phaseDiscard"],
    trigger: {
      player: "phaseBegin"
    },
    //frequent: true,
    check: () => true,
    async content(event, trigger, player) {
      await player.draw();
      const phasename = get.info(event.name).phasename, isPhase = (name2) => phasename.includes(name2.split("|")[0]);
      const list = trigger.phaseList.map((name2, index) => [index + 1, "", name2.split("|")[0]]);
      if (list == null ? void 0 : list.some((info) => isPhase(info[2]) && !player.getStorage(event.name + "_used").includes(info[2]))) {
        const result = await player.chooseButton(
          [
            "\u72EC\u65AD\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u9636\u6BB5\u4E8E\u672C\u56DE\u5408\u8DF3\u8FC7",
            [
              list.filter((info) => {
                return isPhase(info[2]) && !player.getStorage(event.name + "_used").includes(info[2]);
              }),
              (item, type, position, noclick, node) => {
                let showCard = [item[0], item[1], `lusu_${item[2]}`];
                node = ui.create.buttonPresets.vcard(showCard, type, position, noclick);
                node.node.info.innerHTML = `<span style = "color:#ffffff">${item[0]}</span>`;
                node.node.info.style["font-size"] = "20px";
                node._link = node.link = item;
                node._customintro = (uiintro) => {
                  uiintro.add(get.translation(node._link[2]));
                  uiintro.addText(`\u6B64\u9636\u6BB5\u4E3A\u672C\u56DE\u5408\u7B2C${get.cnNumber(node._link[0], true)}\u4E2A\u9636\u6BB5`);
                  return uiintro;
                };
                return node;
              }
            ]
          ],
          true
        ).set("forceAuto", true).forResult();
        let choice = result == null ? void 0 : result.links[0];
        player.addSkill(event.name + "_used");
        player.markAuto(event.name + "_used", choice[2]);
        let phase = trigger.phaseList[choice[0] - 1].replace(choice[2], `skip${choice[2].slice(5)}-${event.name}`);
        trigger.phaseList[choice[0] - 1] = phase;
        const list2 = trigger.phaseList.filter((name2, index) => isPhase(name2) && index != choice[0] - 1);
        if (list2.length > 1) {
          if (list2.length == 2) {
            const indexList2 = list2.map((name2) => trigger.phaseList.indexOf(name2));
            [trigger.phaseList[indexList2[0]], trigger.phaseList[indexList2[1]]] = [trigger.phaseList[indexList2[1]], trigger.phaseList[indexList2[0]]];
            return;
          }
          const choices = trigger.phaseList.reduce((list3, name2, index) => index != choice[0] - 1 && isPhase(name2) ? [...list3, [index + 1, "", name2.split("|")[0]]] : list3, []);
          const indexList = choices.map((i) => i[0] - 1);
          const result2 = await player.chooseToMove("\u72EC\u65AD\uFF1A\u4EA4\u6362\u53E6\u5916\u4E24\u4E2A\u9636\u6BB5", true).set("checkMove", (moved) => {
            const { choices: choices2 } = get.event();
            const list3 = moved[0].reduce((list4, i, index) => choices2[index][0] != i[0] ? [...list4, i[0]] : list4, []).sort();
            return list3;
          }).set("choices", choices).set("list", [
            [
              "\u5269\u4F59\u9636\u6BB5",
              [
                choices,
                (item, type, position, noclick, node) => {
                  let showCard = [item[0], item[1], `lusu_${item[2]}`];
                  node = ui.create.buttonPresets.vcard(showCard, type, position, noclick);
                  node.node.info.innerHTML = `<span style = "color:#ffffff">${item[0]}</span>`;
                  node.node.info.style["font-size"] = "20px";
                  node._link = node.link = item;
                  node._customintro = (uiintro) => {
                    uiintro.add(get.translation(node._link[2]));
                    uiintro.addText(`\u6B64\u9636\u6BB5\u4E3A\u672C\u56DE\u5408\u7B2C${get.cnNumber(node._link[0], true)}\u4E2A\u9636\u6BB5`);
                    return uiintro;
                  };
                  return node;
                }
              ]
            ]
          ]).set("filterOk", (moved) => {
            return get.event().checkMove(moved).length == 2;
          }).set("filterMove", (from, to, moved) => {
            if (!(to == null ? void 0 : to.link) || !(from == null ? void 0 : from.link)) {
              return false;
            }
            const list3 = get.event().checkMove(moved);
            if (list3.length < 2) {
              return true;
            }
            if (list3.length == 2) {
              if ([from.link[0], to.link[0]].sort().every((num, i) => num == list3[i])) {
                return true;
              }
            }
            return false;
          }).set("processAI", (list3) => {
            let moved = list3[0][1][0].slice(0);
            return [[moved.at(-1), ...moved.slice(1, -1), moved.at(0)]];
          }).forResult();
          if (!(result2 == null ? void 0 : result2.bool)) {
            return;
          }
          indexList.forEach((i, index) => {
            trigger.phaseList[i] = result2.moved[0][index][2];
          });
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u8DF3\u8FC7 $"
        }
      },
      skip: {
        trigger: {
          player: ["phaseJudge", "phaseDraw", "phaseUse", "phaseDiscard"].map((i) => i + "Before")
        },
        charlotte: true,
        popup: false,
        forced: true,
        onremove: true,
        filter(event, player) {
          if (!player.getStorage("olsbduduan_skip").includes(event.name)) {
            return false;
          }
          return !event._extraPhaseReason;
        },
        async content(event, trigger, player) {
          trigger.cancel();
        }
      }
    }
  },
  olsbyinglve: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.getStorage("olsbyinglve_used").length < 2;
    },
    position: "he",
    chooseButton: {
      dialog(_, player) {
        const dialog = ui.create.dialog("\u82F1\u7565\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879", "hidden");
        const list = [];
        if (!player.getStorage("olsbyinglve_used").includes(0)) {
          list.push([0, "\u4EE4\u4E00\u540D\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u5176\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+2"]);
        }
        if (!player.getStorage("olsbyinglve_used").includes(1)) {
          list.push([1, "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF0C\u5176\u4E0B\u4E2A\u5F03\u724C\u9636\u6BB5\u5185\u624B\u724C\u4E0A\u9650-2"]);
        }
        dialog.add([list, "textbutton"]);
        dialog.direct = true;
        return dialog;
      },
      check(button) {
        return 1;
      },
      backup(links, player) {
        return {
          audio: "olsbyinglve",
          choice: links[0],
          filterTarget: true,
          async content(event, trigger, player2) {
            const choice = get.info(event.name).choice;
            const target = event.targets[0];
            player2.addTempSkill("olsbyinglve_used", "phaseUseAfter");
            player2.markAuto("olsbyinglve_used", [choice]);
            if (choice == 0) {
              await target.loseHp();
              target.when({ player: "phaseDrawBegin2" }).filter((evt) => !evt.numFixed).step(async (event2, trigger2, player3) => {
                trigger2.num += 2;
              });
            } else {
              await target.draw(2);
              target.when({ player: "phaseDiscardBegin" }).step(async (event2, trigger2, player3) => {
                player3.addTempSkill("olsbyinglve_debuff", ["phaseBeforeStart", "phaseChange", "phaseAfter"]);
                player3.addMark("olsbyinglve_debuff", 2, false);
              });
            }
          },
          ai: {
            result: {
              target(player2, target) {
                const choice = get.info("olsbyinglve_backup");
                if (choice === 0) {
                  return get.effect(target, { name: "losehp" }, player2, player2);
                } else {
                  return get.effect(target, { name: "draw" }, player2, player2);
                }
              }
            }
          }
        };
      },
      prompt(links, player) {
        const choice = links[0];
        let str;
        if (choice == 0) {
          str = "\u4EE4\u4E00\u540D\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+2";
        } else {
          str = "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF0C\u5176\u4E0B\u4E2A\u5F03\u724C\u9636\u6BB5\u5185\u624B\u724C\u4E0A\u9650-2";
        }
        return `###\u82F1\u7565###<div class="text center">${str}</div>`;
      }
    },
    ai: {
      order: 9,
      result: {
        player: 1
      }
    },
    subSkill: {
      backup: {},
      used: {
        onremove: true,
        charlotte: true
      },
      debuff: {
        onremove: true,
        charlotte: true,
        markimage: "image/card/handcard.png",
        intro: {
          content: "\u624B\u724C\u4E0A\u9650-#"
        },
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("olsbyinglve_debuff");
          }
        }
      }
    }
  },
  olsbmengshi: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    skillAnimation: true,
    limited: true,
    animationColor: "wood",
    filter(event, player) {
      return game.filterPlayer((target) => target !== player).map((current) => {
        return current.getHp();
      }).toUniqued().length >= 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        if (target == player2) {
          return false;
        }
        return ui.selected.targets.every((current) => current.getHp() != target.getHp());
      }).set("selectTarget", 2).set("multitarget", true).set("ai", (target) => {
        const player2 = get.player();
        const trigger2 = _status.event.getTrigger();
        const getCache = (trigger3, player3) => {
          let cache2 = trigger3.getTempCache("olsbmengshi", player3.playerid);
          if (Array.isArray(cache2)) {
            return cache2;
          }
          const hp = player3.getHp();
          const save = player3.countCards("hs", (card) => player3.canSaveCard(card, player3));
          const others = game.filterPlayer((current) => current !== player3);
          const list = [];
          for (let i = 0; i < others.length; i++) {
            for (let j = i + 1; j < others.length; j++) {
              const target1 = others[i];
              const target2 = others[j];
              if (target1.getHp() == target2.getHp()) {
                continue;
              }
              const diff = target1.getHp() - target2.getHp();
              const num = Math.abs(diff);
              if (num >= save + hp) {
                continue;
              }
              const targets = diff > 0 ? [target2, target1] : [target1, target2];
              const att1 = get.attitude(player3, targets[0]);
              const att2 = get.attitude(player3, targets[1]);
              let type = "";
              if (att1 < 0 && att2 < 0) {
                type = "\u654C\u654C";
              } else if (att1 > 0 && att2 < 0) {
                type = "\u654C\u53CB";
              } else if (att1 == 0 && att2 < 0) {
                type = "\u654C\u4E2D";
              } else if (att1 > 0 && att2 > 0) {
                type = "\u53CB\u53CB";
              } else if (att1 == 0 && att2 > 0) {
                type = "\u53CB\u4E2D";
              } else if (att1 == 0 && att2 == 0) {
                type = "\u4E2D\u4E2D";
              }
              if (!type) {
                continue;
              }
              list.push({
                targets,
                type,
                diff: num
              });
            }
          }
          const scoredList = list.map((item, index, array) => {
            const { targets, type, diff } = item;
            let score = 0;
            switch (type) {
              case "\u654C\u654C":
                if (["\u53CB", "\u4E2D"].every((str) => !array.some((item2) => item2.type.startsWith(str)))) {
                  if (diff <= 2) {
                    score = 2 + Math.random() - diff;
                  } else {
                    score = 0;
                  }
                }
                break;
              case "\u654C\u53CB":
                score = (diff + 1) * 20 + get.recoverEffect(targets[0], player3, player3) + get.effect(targets[1], { name: "losehp" }, player3, player3);
                break;
              case "\u654C\u4E2D":
                score = diff * 20 + get.recoverEffect(targets[0], player3, player3) + get.effect(targets[1], { name: "losehp" }, player3, player3);
                break;
              case "\u53CB\u53CB":
                if (!array.some((item2) => item2.type.startsWith("\u654C"))) {
                  if (diff <= 2) {
                    score = 3 + Math.random() - diff + Math.max(0, get.effect(targets[1], { name: "losehp" }, targets[1], targets[1])) / 2;
                  } else {
                    score = 0;
                  }
                }
                break;
              case "\u53CB\u4E2D":
                if (!array.some((item2) => item2.type.startsWith("\u654C"))) {
                  if (diff <= 2) {
                    score = 4 + Math.random() - diff;
                  } else {
                    score = 0;
                  }
                }
                break;
              case "\u4E2D\u4E2D":
                if (["\u654C", "\u53CB"].every((str) => !array.some((item2) => item2.type.startsWith(str)))) {
                  if (diff <= 2) {
                    score = 2 + Math.random() - diff;
                  } else {
                    score = 0;
                  }
                }
                break;
            }
            return { ...item, score };
          });
          scoredList.sort((a, b) => b.score - a.score);
          trigger3.putTempCache("olsbmengshi", player3.playerid, scoredList);
          return scoredList;
        };
        const cache = getCache(trigger2, player2);
        if (!(cache == null ? void 0 : cache.length) || !cache[0].targets.includes(target)) {
          return 0;
        }
        return 1;
      }).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const [target1, target2] = event.targets.sortBySeat();
      if ([target1, target2].some((target) => !target.isIn())) {
        player.chat("\u600E\u4E48\u8098\u4E86");
        return;
      }
      const num = Math.abs(target1.getHp() - target2.getHp());
      if (num) {
        await player.loseHp(num);
        const num1 = target1.getHp();
        const num2 = target2.getHp();
        if (num1 > num2) {
          await target1.loseHp(Math.abs(num1 - num2));
          await target2.recoverTo(num1);
        } else if (num2 > num1) {
          await target1.recoverTo(num2);
          await target2.loseHp(Math.abs(num1 - num2));
        }
      }
      player.addTempSkill("olsbmengshi_effect", { player: "dieAfter" });
      player.markAuto("olsbmengshi_effect", event.targets);
    },
    subSkill: {
      effect: {
        audio: "olsbmengshi",
        trigger: { global: ["dieAfter", "phaseEnd"] },
        charlotte: true,
        popup: false,
        forced: true,
        filter(event, player) {
          const storage = player.getStorage("olsbmengshi_effect");
          if (event.name == "die") {
            return storage.includes(event.player);
          }
          return storage.length;
        },
        async content(event, trigger, player) {
          if (trigger.name == "die") {
            player.removeSkill(event.name);
          } else {
            await player.draw();
            await player.recover();
          }
        },
        onremove: true,
        intro: { content: "\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u6478\u4E00\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u76F4\u5230$\u4E2D\u7684\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1" }
      }
    }
  },
  //界大虎
  olzenhui: {
    audio: 2,
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      var _a;
      if (!event.targets.length || !event.isFirstTarget) {
        return false;
      }
      const card = event.card, info = get.info(card);
      if (card.name != "sha" && info.type != "trick" || info.singleCard) {
        return false;
      }
      if (!player.isPhaseUsing() || ((_a = player.getStorage("olzenhui_used")) == null ? void 0 : _a.length) > 1) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return current != player && !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current) && lib.filter.targetInRange(card, player, current);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        if (player2 == target) {
          return false;
        }
        const evt = _status.event.getTrigger();
        return !evt.targets.includes(target) && lib.filter.targetEnabled2(evt.card, player2, target) && lib.filter.targetInRange(evt.card, player2, target);
      }).set("ai", function(target) {
        const trigger2 = _status.event.getTrigger(), player2 = _status.event.player;
        return Math.max(target.countGainableCards(player2, "he") ? get.effect(target, { name: "shunshou_copy2" }, player2, player2) : 0, get.effect(target, trigger2.card, player2, player2));
      }).forResult();
    },
    async content(event, trigger, player) {
      player.addTempSkill("olzenhui_used", "phaseUseAfter");
      const target = event.targets[0];
      const result = player.getStorage("olzenhui_used").length ? {
        index: 1 - player.getStorage("olzenhui_used")[0]
      } : target.countGainableCards(player, "he") ? await target.chooseControl().set("choiceList", [`\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE3\u66FF\u5176\u6210\u4E3A${get.translation(trigger.card)}\u7684\u4F7F\u7528\u8005`, `\u6210\u4E3A${get.translation(trigger.card)}\u7684\u989D\u5916\u76EE\u6807`]).set("ai", function() {
        const trigger2 = _status.event.getTrigger(), { player: player2, source } = get.event();
        if (!player2.countGainableCards(source, "he")) {
          return 0;
        }
        const eff = get.effect(player2, trigger2.card, source, source);
        if (get.attitude(player2, source) > 0 && eff < 0) {
          return 0;
        }
        return get.effect(player2, { name: "shunshou_copy2" }, source, source) > eff ? 1 : 0;
      }).set("source", player).forResult() : {
        index: 1
      };
      player.markAuto("olzenhui_used", [result.index]);
      const evt = trigger.getParent();
      if (result.index == 0) {
        trigger.untrigger();
        if (evt.addCount !== false) {
          evt.addCount = false;
          const stat = evt.player.getStat().card, name2 = trigger.card.name;
          if (typeof stat[name2] === "number") {
            stat[name2]--;
          }
        }
        evt.player = target;
        game.log(target, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u4F7F\u7528\u8005");
        await target.chooseToGive(player, "he", true);
      } else {
        game.log(target, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
        evt.targets.push(target);
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  oljiaojin: {
    audio: 2,
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      return player.countCards("he", (card) => !get.is.damageCard(card) && get.type2(card) == "trick" || get.type(card) == "equip") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard({
        position: "he",
        prompt: get.prompt2(event.skill),
        filterCard(card, player2) {
          return !get.is.damageCard(card) && get.type2(card) == "trick" || get.type(card) == "equip";
        },
        ai(card) {
          let player2 = _status.event.player;
          if (player2.hp == 1 || _status.event.getTrigger().num > 1) {
            return 9 - get.value(card);
          }
          if (player2.hp == 2) {
            return 8 - get.value(card);
          }
          return 7 - get.value(card);
        },
        chooseonly: true
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      await player.modedDiscard({ cards: event.cards });
      await game.delay(0.5);
      trigger.cancel();
      if ((_a = trigger.cards) == null ? void 0 : _a.someInD("od")) {
        await player.gain({ cards: trigger.cards.filterInD("od"), animate: "gain2" });
      }
    }
  },
  //谋诸葛亮
  olsbzhitian: {
    audio: 2,
    clickableFilter(player) {
      return player.hasSkill("olsbzhitian") && player.hasSkill("olsbzhitian_viewTop");
    },
    init(player, skill) {
      if (player.isPhaseUsing()) {
        player.addTempSkill(`${skill}_viewTop`, { global: ["phaseChange", "phaseAfter", "phaseBeforeStart"] });
      }
    },
    forced: true,
    locked: false,
    trigger: { player: "phaseUseBegin" },
    async content(event, trigger, player) {
      player.addTempSkill(`${event.name}_viewTop`, { global: ["phaseChange", "phaseAfter", "phaseBeforeStart"] });
    },
    clickable(player) {
      if (player.isUnderControl(true)) {
        let createDialogWithControl = function(result) {
          const dialog = ui.create.dialog("\u77E5\u5929", "peaceDialog");
          result.length > 0 ? dialog.add(result, true) : dialog.addText("\u724C\u5806\u9876\u65E0\u724C");
          const control = ui.create.control("\u786E\u5B9A", () => dialog.close());
          dialog._close = dialog.close;
          dialog.hide = dialog.close = function(...args) {
            control.close();
            return dialog._close(...args);
          };
          if (_status.olsbzhitian_clickable) {
            _status.olsbzhitian_clickable.close();
          }
          _status.olsbzhitian_clickable = dialog;
          dialog.open();
        };
        const cards2 = lib.skill.olsbzhitian.getCards(player);
        if (cards2 instanceof Promise) {
          cards2.then(([ok, result]) => createDialogWithControl(result));
        } else {
          createDialogWithControl(cards2);
        }
      }
    },
    getCards(player) {
      let cards2 = [];
      const num = Math.max(1, 7 - player.countMark("olsbzhitian"));
      if (game.online) {
        return game.requestSkillData("olsbzhitian", "getTopCards", 1e4);
      } else {
        if (ui.cardPile.hasChildNodes !== false) {
          cards2 = Array.from(ui.cardPile.childNodes).slice(0, num);
        }
      }
      return cards2;
    },
    sync: {
      getTopCards(client) {
        if (ui.cardPile.hasChildNodes !== false) {
          return Array.from(ui.cardPile.childNodes).slice(0, Math.max(1, 7 - client.countMark("olsbzhitian")));
        }
        return [];
      }
    },
    mark: true,
    marktext: "\u724C",
    intro: {
      markcount(storage = 0, player) {
        return Math.max(1, 7 - storage);
      },
      mark(dialog, count = 0, player, event, skill) {
        const intronode = ui.create.div(".menubutton.pointerdiv", "\u70B9\u51FB\u53D1\u52A8", function() {
          if (!this.classList.contains("disabled")) {
            this.classList.add("disabled");
            this.style.opacity = 0.5;
            lib.skill[skill].clickable(player);
          }
        });
        if (!_status.gameStarted || !player.isUnderControl(true) || !lib.skill[skill].clickableFilter(player)) {
          intronode.classList.add("disabled");
          intronode.style.opacity = 0.5;
        }
        dialog.addText(`\u89C2\u770B\u724C\u6570-${count}`);
        dialog.add(intronode);
      }
    },
    group: ["olsbzhitian_huogong"],
    subSkill: {
      viewTop: {
        charlotte: true
      },
      huogong: {
        enable: "chooseToDiscard",
        filter(event, player) {
          return event.getParent().name == "huogong" && get.itemtype(_status.pileTop) == "card" && !event.olsbzhitian_huogong;
        },
        async precontent(event, trigger, player) {
          var _a;
          const evt = event.getParent();
          const cards2 = await get.info("olsbzhitian").getCards(player);
          const result = await player.chooseButton([`\u77E5\u5929\uFF1A\u8BF7\u9009\u62E9\u4E00\u5F20\u724C\u4F5C\u4E3A\u6B64\u6B21\u201C\u706B\u653B\u201D\u9700\u8981\u5F03\u7F6E\u7684\u724C`, cards2]).set("filterButton", (button) => {
            return get.event().links.includes(button.link);
          }).set(
            "links",
            cards2.filter((card) => evt.filterCard(card, player))
          ).set("ai", (button) => Math.random()).forResult();
          if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
            const cards3 = result.links;
            event.result.bool = result.bool;
            event.result.cards = cards3;
            player.logSkill("olsbzhitian");
            player.when("discardBegin").filter((evtx) => evtx.getParent() == evt).step(async (event2, trigger2, player2) => {
              trigger2.setContent(async (event3, trigger3, player3) => {
                const { cards: cards4 } = event3;
                player3.$throw(cards4, 1e3);
                game.log(player3, "\u5F03\u7F6E\u4E86", "#g\u724C\u5806", "\u7684", cards4);
                await game.cardsDiscard(cards4);
              });
            });
          } else {
            evt.set(event.name.slice(4), true);
            evt.goto(0);
          }
        }
      },
      tag: {}
    }
  },
  olsbwujing: {
    audio: 2,
    trigger: {
      global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter", "equipAfter"]
    },
    forced: true,
    priority: 10,
    filter(event, player) {
      var _a, _b, _c;
      if (player !== _status.currentPhase) {
        return false;
      }
      if (event.name.indexOf("lose") == 0) {
        if (event.getlx === false || event.position != ui.discardPile) {
          return false;
        }
      } else if (event.name == "cardsDiscard") {
        const evt = event.getParent();
        if (((_a = evt.relatedEvent) == null ? void 0 : _a.name) == "useCard") {
          return false;
        }
      }
      return (_c = (_b = event.getd) == null ? void 0 : _b.call(event)) == null ? void 0 : _c.length;
    },
    async content(event, trigger, player) {
      player.addSkill(event.name + "_effect");
    },
    group: ["olsbwujing_draw"],
    subSkill: {
      draw: {
        audio: "olsbwujing",
        trigger: {
          global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter", "equipAfter"]
        },
        forced: true,
        priority: 9,
        filter(event, player) {
          return get.info("olsbwujing_draw").getEvents().indexOf(event) == 0;
        },
        getEvents() {
          return game.getGlobalHistory("cardMove", (event) => {
            var _a, _b;
            if (event.name == "lose") {
              if (event.position != ui.discardPile) {
                return false;
              }
              return (_a = event.cards) == null ? void 0 : _a.some((card) => {
                var _a2;
                return !((_a2 = event.hs) == null ? void 0 : _a2.includes(card));
              });
            } else if (event.name == "cardsDiscard") {
              const evt = event.getParent();
              if (evt.name !== "orderingDiscard") {
                return true;
              }
              const evt2 = evt.relatedEvent || evt.getParent();
              if (evt2) {
                const hs = game.filterPlayer2().reduce((list, target) => {
                  const cards2 = [];
                  target.checkHistory("lose", (evtx) => {
                    const evtx2 = evtx.relatedEvent || evtx.getParent();
                    if (evtx2 !== evt2) {
                      return false;
                    }
                    cards2.addArray(evtx.hs);
                  });
                  return list.addArray(cards2);
                }, []);
                return (_b = event.cards) == null ? void 0 : _b.some((card) => !hs.includes(card));
              }
            }
            return false;
          });
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      },
      effect: {
        mod: {
          cardUsable: () => Infinity
        },
        trigger: {
          player: "useCard1"
        },
        forced: true,
        charlotte: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card;
            const name2 = trigger.card.name;
            if (typeof stat[name2] === "number") {
              stat[name2]--;
            }
          }
        },
        mark: true,
        intro: {
          content: "\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65E0\u6B21\u6570\u9650\u5236"
        }
      }
    }
  },
  olsbzhijue: {
    audio: 5,
    zhuanhuanji: true,
    marktext: "\u262F",
    mark: true,
    intro: {
      content(storage, player) {
        if (!storage) {
          return `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C06\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u5F53\u3010\u706B\u653B\u3011\u4F7F\u7528\uFF0C\u82E5\u4F60\u4EE5\u6B64\u6CD5\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u4EE4\u3016\u77E5\u5929\u3017\u53EF\u89C1\u724C\u4E0E\u89C2\u770B\u724C\u6570-1\uFF08\u81F3\u5C11\u51CF\u81F31\uFF09\uFF0C\u7136\u540E\u4F60\u6478\u4E24\u5F20\u724C\u3002`;
        }
        return `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C06\u4E00\u79CD\u989C\u8272\u7684\u624B\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF08\u6BCF\u79CD\u989C\u8272\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\uFF0C\u7136\u540E\u53EF\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF0C\u82E5\u4F60\u4EE5\u6B64\u6CD5\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u4EE4\u3016\u77E5\u5929\u3017\u53EF\u89C1\u724C\u4E0E\u89C2\u770B\u724C\u6570-1\uFF08\u81F3\u5C11\u51CF\u81F31\uFF09\uFF0C\u7136\u540E\u4F60\u6478\u4E24\u5F20\u724C\u3002`;
      }
    },
    enable: "phaseUse",
    filter(event, player) {
      const bool = player.storage.olsbzhijue;
      if (!bool) {
        return event.filterCard(get.autoViewAs({ name: "huogong" }, "unsure"), player, event);
      }
      if (bool) {
        const used = player.getStorage("olsbzhijue_used");
        return player.hasCard((card) => !used.includes(get.color(card, player)), "h");
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const bool = player.storage.olsbzhijue;
        const dialog = ui.create.dialog("\u667A\u7EDD", "hidden");
        if (!bool) {
          dialog.add([["huogong"], "vcard"]);
          dialog.direct = true;
        } else {
          const colors = player.getCards("h").map((card) => get.color(card, player)).unique();
          dialog.addText("\u8BF7\u5C06\u4E00\u79CD\u989C\u8272\u7684\u624B\u724C\u7F6E\u5165\u5F03\u724C\u5806");
          dialog.add([colors.map((i) => [i, get.translation(i)]), "tdnodes"]);
        }
        return dialog;
      },
      filter(button, player) {
        if (button.link == "huogong") {
          return true;
        }
        return !player.getStorage("olsbzhijue_used").includes(button.link);
      },
      check(button) {
        if (button.link == "huogong") {
          return true;
        }
        const player = get.player();
        return 114514 - player.countCards("h", (card) => get.color(card, player) == button.link);
      },
      backup(links, player) {
        const bool = player.storage.olsbzhijue;
        const backup = get.copy(lib.skill[`olsbzhijue_${!bool ? "yang" : "yin"}`]);
        if (bool) {
          backup.filterCard = function(card, player2) {
            return get.color(card, player2) == links[0];
          };
          backup.link = links[0];
        }
        return backup;
      },
      prompt(links, player) {
        const link = links[0];
        if (!player.storage.olsbzhijue) {
          return `\u5C06\u724C\u5806\u9876\u7684${get.translation(_status.pileTop)}\u5F53\u706B\u653B\u4F7F\u7528`;
        } else {
          return `\u5C06${get.translation(link)}\u624B\u724C\u7F6E\u5165\u5F03\u724C\u5806`;
        }
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u7F6E\u5165\u8FC7\u7684\u989C\u8272\uFF1A$"
        }
      },
      backup: {},
      yang: {
        audio: "olsbzhijue",
        logAudio: () => ["olsbzhijue", 3],
        filterCard: () => false,
        selectCard: -1,
        viewAs(cards2, player) {
          const event = get.event(), filter = event._backup.filterCard;
          const viewAs = {
            name: "huogong",
            cards: [_status.pileTop]
          };
          if (filter(get.autoViewAs(viewAs, _status.pileTop), player, event)) {
            return viewAs;
          }
          return null;
        },
        async precontent(event, trigger, player) {
          player.changeZhuanhuanji("olsbzhijue");
          event.result.cards = get.cards(1, true);
          player.addTempSkill("olsbzhijue_effect");
        }
      },
      yin: {
        audio: "olsbzhijue",
        logAudio: () => ["olsbzhijue4.mp3", "olsbzhijue5.mp3"],
        position: "h",
        selectCard: -1,
        lose: false,
        discard: false,
        delay: false,
        async content(event, trigger, player) {
          var _a;
          player.changeZhuanhuanji("olsbzhijue");
          player.addTempSkill("olsbzhijue_used");
          player.markAuto("olsbzhijue_used", get.info(event.name).link);
          const { cards: cards2 } = event;
          await player.loseToDiscardpile(cards2);
          let noDamage = true;
          const viewAs = (card) => new lib.element.VCard({ name: card.name, nature: card.nature, isCard: true });
          const cardsx = cards2.filter((card) => ["basic", "trick"].includes(get.type(card)) && player.hasUseTarget(viewAs(card)));
          if (cardsx.length) {
            const result = await player.chooseButton([`\u667A\u7EDD\uFF1A\u4F60\u53EF\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C`, cards2]).set("cards", cardsx).set("filterButton", (button) => get.event().cards.includes(button.link)).set("ai", (button) => {
              const player2 = get.player(), card = button.link;
              return player2.getUseValue({ name: card.name, nature: card.nature, isCard: true });
            }).forResult();
            if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
              const card = viewAs(result.links[0]);
              const next = player.chooseUseTarget(card, true);
              await next;
              if (game.hasPlayer2(
                (target) => target.hasHistory("damage", (evt) => {
                  var _a2;
                  return ((_a2 = evt.getParent("useCard", true)) == null ? void 0 : _a2.getParent()) == next;
                }),
                true
              )) {
                noDamage = false;
              }
            }
          }
          if (noDamage && player.countMark("olsbzhitian") < 6) {
            await player.useResult({ skill: "olsbzhijue_effect" }, event);
          }
        }
      },
      effect: {
        audio: "olsbzhijue",
        logAudio(event, player) {
          const bool = player.getStorage("olsbzhijue", false);
          if (bool) {
            return ["olsbzhijue4.mp3", "olsbzhijue5.mp3"];
          }
          return ["olsbzhijue", 3];
        },
        forced: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return event.skill == "olsbzhijue_backup" && !game.hasPlayer2((target) => target.hasHistory("damage", (evt) => evt.card == event.card), true) && player.countMark("olsbzhitian") < 6;
        },
        async content(event, trigger, player) {
          player.addMark("olsbzhitian", 1, false);
          await player.draw(2);
        }
      }
    }
  },
  //魔吕布
  olduoqi: {
    audio: 2,
    group: ["olduoqi_gain", "olduoqi_mark"],
    trigger: { global: "phaseBeforeEnd" },
    forced: true,
    cardslist(player, target, killGain = false) {
      const filterCard = (card) => {
        var _a;
        return card.hasGaintag("eternal_olduoqi_tag") && ((_a = target._start_cards) == null ? void 0 : _a.includes(card));
      };
      let cards2 = [...ui.cardPile.childNodes, ...ui.discardPile.childNodes].filter(filterCard);
      const lose_list = [];
      const targets = game.filterPlayer();
      targets.forEach((targetx) => {
        const pos = "ej" + (targetx !== player ? "h" : "");
        const cardsx = targetx.getCards(pos, filterCard);
        if (cardsx.length) {
          cards2 = cards2.concat(cardsx);
          if (killGain) {
            targetx.$throw(cards2, 1e3);
            lose_list.push([targetx, cards2]);
          }
        }
      });
      return killGain ? [cards2, lose_list] : cards2;
    },
    filter(event, player) {
      var _a, _b;
      if (event.player.getSeatNum() != 1 || ((_b = (_a = _status) == null ? void 0 : _a.olduoqi_record) == null ? void 0 : _b.includes(player)) || event.finished) {
        return false;
      }
      let history = event.player.actionHistory;
      if (history.length > 1) {
        for (let i = 0; i < history.length - 2; i++) {
          if (!history[i].isMe || history[i].isSkipped) {
            continue;
          }
          return false;
        }
      }
      return !player.isTurnedOver() || event._noTurnOver;
    },
    onRound(event) {
      return !event.olduoqi_phase;
    },
    async content(event, trigger, player) {
      var _a;
      if (!_status.olduoqi_record) {
        _status.olduoqi_record = [];
      }
      _status.olduoqi_record.add(player);
      game.broadcastAll((record) => {
        _status.olduoqi_record = record;
      }, _status.olduoqi_record);
      const next = player.insertPhase();
      next._noTurnOver = true;
      next.set("phaseList", ["phaseUse"]);
      player.when({ player: "phaseBegin" }, false).assign({ firstDo: true }).filter((evt) => evt.skill == "olduoqi").step(async () => {
        player.addTempSkill("olduoqi_limit");
      }).finish();
      if (!trigger._finished) {
        trigger.finish();
        trigger._finished = true;
        trigger.untrigger(true);
        trigger._triggered = 5;
        if (!lib.onround.includes(get.info("olduoqi").onRound)) {
          lib.onround.push(get.info("olduoqi").onRound);
        }
        const evt = trigger.player.insertPhase();
        evt.set("olduoqi_phase", true);
        evt.relatedEvent = trigger.relatedEvent || trigger.getParent(2);
        evt.skill = trigger.skill;
        evt._noTurnOver = trigger._noTurnOver;
        evt.set("phaseList", trigger.phaseList);
        evt.pushHandler("olduoqi_phase", (event2, option) => {
          if (event2.step === 0 && option.state === "begin") {
            event2.step = 4;
            _status.globalHistory.push({
              cardMove: [],
              custom: [],
              useCard: [],
              changeHp: [],
              everything: []
            });
            let players = game.players.slice(0).concat(game.dead);
            for (let i = 0; i < players.length; i++) {
              let current = players[i];
              current.actionHistory.push({
                useCard: [],
                respond: [],
                skipped: [],
                lose: [],
                gain: [],
                sourceDamage: [],
                damage: [],
                custom: [],
                useSkill: []
              });
              current.stat.push({ card: {}, skill: {} });
            }
          }
        });
      }
      const nexts = (_a = trigger.getParent()) == null ? void 0 : _a.next;
      if (nexts == null ? void 0 : nexts.length) {
        for (let evt of nexts.slice(0)) {
          if (evt.finished) {
            continue;
          }
          if (evt == next) {
            break;
          }
          nexts.remove(evt);
          nexts.push(evt);
        }
      }
    },
    subSkill: {
      gain: {
        audio: "olduoqi",
        trigger: { source: "damageSource" },
        forced: true,
        filter(event, player) {
          var _a, _b;
          const cards2 = get.info("olduoqi").cardslist(player, event.player);
          return player.getHistory("sourceDamage", (evt) => {
            return evt.player === event.player;
          }).indexOf(event) == 0 && ((_b = (_a = event.player) == null ? void 0 : _a._start_cards) == null ? void 0 : _b.some((card) => cards2.includes(card)));
        },
        async content(event, trigger, player) {
          const cards2 = get.info("olduoqi").cardslist(player, trigger.player);
          if (cards2.length) {
            const card = cards2.randomGet();
            if (get.owner(card)) {
              await player.gain(card, "give", get.owner(card));
            } else {
              await player.gain(card, "gain2");
            }
          }
        }
      },
      mark: {
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        forced: true,
        popup: false,
        filter(event, player) {
          return (event.name != "phase" || game.phaseNumber == 0) && game.hasPlayer((target) => {
            var _a;
            return (_a = target._start_cards) == null ? void 0 : _a.length;
          });
        },
        async content(event, trigger, player) {
          game.filterPlayer().forEach((target) => target.addGaintag(target._start_cards || [], "eternal_olduoqi_tag"));
        }
      },
      tag: {},
      limit: {
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            if (get.type(card) == "delay") {
              return false;
            }
          },
          cardSavable(card, player) {
            if (get.type(card) == "delay") {
              return false;
            }
          }
        }
      }
    }
  },
  olkuangmo: {
    group: "olkuangmo_point",
    audio: 3,
    enable: "phaseUse",
    skillAnimation: "epic",
    animationColor: "metal",
    filter(event, player) {
      return game.hasPlayer((current) => player !== current) && !player.hasSkill("olrumo");
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      player.addSkill("olrumo");
      const target = event.targets[0];
      const name2 = event.name + "_effect";
      player.markAuto(name2, target);
      target.markAuto(name2, player);
      player.addTip(name2, "\u72C2 " + player.getStorage(name2).map((targetx) => get.translation(targetx)));
      target.addTip(name2, "\u72C2 " + target.getStorage(name2).map((targetx) => get.translation(targetx)));
      target.addSkill(name2);
      player.addSkill(name2);
    },
    ai: {
      order: 8,
      result: {
        player: 8,
        target(player, target) {
          return get.damageEffect(target, player, target);
        }
      }
    },
    subSkill: {
      point: {
        trigger: {
          global: "dieAfter"
        },
        forced: true,
        lastDo: true,
        skillAnimation: "epic",
        animationColor: "metal",
        filter(event, player) {
          return player.getStorage("olkuangmo_effect").includes(event.player) && game.hasPlayer((current) => player !== current && !player.getStorage("olkuangmo_effect").includes(current));
        },
        async content(event, trigger, player) {
          var _a, _b;
          const result = await player.chooseTarget(get.prompt("olkuangmo"), "\u91CD\u65B0\u6307\u5B9A\u4E00\u540D\u89D2\u8272\uFF0C\u4F60\u4E0E\u5176\u6210\u4E3A\u201C\u72C2\u201D\u89D2\u8272", lib.filter.notMe, true).set("ai", (target2) => {
            const player2 = get.player();
            return get.damageEffect(target2, player2, player2);
          }).forResult();
          if (!((_b = (_a = result == null ? void 0 : result.targets) == null ? void 0 : _a[0]) == null ? void 0 : _b.isIn())) {
            return;
          }
          const target = result.targets[0];
          player.line(target, "fire");
          const name2 = "olkuangmo_effect";
          player.unmarkAuto(name2, trigger.player);
          player.markAuto(name2, target);
          target.markAuto(name2, player);
          player.addTip(name2, "\u72C2 " + player.getStorage(name2).map((targetx) => get.translation(targetx)));
          target.addTip(name2, "\u72C2 " + target.getStorage(name2).map((targetx) => get.translation(targetx)));
          target.addSkill(name2);
          player.addSkill(name2);
        }
      },
      effect: {
        mark: true,
        marktext: "\u72C2",
        intro: {
          content: "\u8DDF$\u9B54\u6014\u4E0A\u4E86"
        },
        trigger: {
          source: ["damageBegin1", "dieAfter"]
        },
        charlotte: true,
        popup: false,
        forced: true,
        filter(event, player) {
          if (event.name == "damage" && game.getGlobalHistory("everything", (evt) => {
            return evt.name == "damage" && evt.source == player && event.player == evt.player;
          }).indexOf(event) != 0) {
            return false;
          }
          return player.getStorage("olkuangmo_effect").includes(event.player);
        },
        async content(event, trigger, player) {
          if (trigger.name == "damage") {
            trigger.num++;
          } else {
            const target = trigger.player;
            const list = get.info("olduoqi").cardslist(player, target, true);
            const cards2 = list[0];
            const lose_list = list[1];
            await game.loseAsync({ lose_list }).setContent("chooseToCompareLose");
            await game.delayx();
            await player.gain(cards2, "gain2");
          }
        },
        ai: {
          presha: true
        }
      }
    }
  },
  olgangquan: {
    audio: 2,
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    enable: "chooseToUse",
    filter(event, player) {
      const bool = event.olgangquan, type = bool ? "equip" : "trick", viewAs = bool ? { name: "sha", nature: "fire" } : { name: "juedou" }, card = get.autoViewAs(viewAs, "unsure");
      return event.filterCard(card, player, event) && player.hasCard((card2) => get.type2(card2) == type, "hes");
    },
    hiddenCard(player, name2) {
      return name2 == "juedou" && player.hasCard((card) => get.type2(card) == "trick", "hes") || name2 == "sha" && player.hasCard((card) => get.type2(card) == "equip", "hes");
    },
    /*locked: false,
    mod: {
    	playerEnabled(card, player, target) {
    		if (!card.storage?.olgangquan || get.name(card) != "sha" || player._olgangquanCheck) {
    			return;
    		}
    		player._olgangquanCheck = true;
    		const bool = [player.getNext(), player.getPrevious()].some(target => {
    			return target?.isIn() && !player.canUse(get.card(), target, null, true);
    		});
    		delete player._olgangquanCheck;
    		if (bool) {
    			return false;
    		}
    	},
    },*/
    onChooseToUse(event) {
      var _a;
      if (game.online || (event == null ? void 0 : event.olgangquan)) {
        return;
      }
      const evt = get.info("dcjianying").getLastUsed(event.player);
      event.set(
        "olgangquan",
        (_a = evt.cards) == null ? void 0 : _a.some((card) => card.hasGaintag("eternal_olduoqi_tag"))
      );
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          return event.olgangquan ? info[2] == "sha" && info[3] === "fire" : info[2] == "juedou";
        });
        const dialog = ui.create.dialog("\u7F61\u62F3", [list, "vcard"]);
        dialog.direct = true;
        return dialog;
      },
      check(button) {
        return get.player().getUseValue({
          name: button.link[2],
          nature: button == null ? void 0 : button.link[3]
        });
      },
      backup(links, player) {
        return {
          audio: "olgangquan",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: {
              olgangquan: true
            }
          },
          choice: links[0][2],
          filterCard(card) {
            if (get.info("olgangquan_backup").choice == "sha") {
              return get.type2(card) == "equip";
            }
            return get.type2(card) == "trick";
          },
          position: "hes",
          selectCard: 1,
          filterTarget(card, player2, target) {
            if (get.info("olgangquan_backup").choice == "sha") {
              if (![player2.getPrevious(), player2.getNext()].includes(target)) {
                return false;
              }
              return lib.filter.targetEnabled.apply(this, arguments);
            }
            return lib.filter.filterTarget.apply(this, arguments);
          },
          selectTarget() {
            return get.info("olgangquan_backup").choice != "sha" ? 1 : -1;
          },
          filterOk() {
            var _a;
            return ((_a = ui.selected.targets) == null ? void 0 : _a.length) > 0;
          },
          popname: true
        };
      },
      prompt(links, player) {
        const card = `${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}`;
        return `###\u7F61\u62F3###\u5C06\u4E00\u5F20${links[0][2] === "sha" ? "\u88C5\u5907" : "\u9526\u56CA"}\u724C\u5F53\u505A${card}\u4F7F\u7528`;
      }
    },
    ai: {
      order: 9,
      result: {
        player: 8
      }
    },
    subSkill: {
      backup: {},
      mark: {
        charlotte: true,
        silent: true,
        markColor: ["rgba(72, 118, 255, 1)", "rgba(255, 69, 0, 1)"],
        init(player, skill) {
          var _a;
          const evt = get.info("dcjianying").getLastUsed(player);
          const bool = (_a = evt.cards) == null ? void 0 : _a.some((card) => card.hasGaintag("eternal_olduoqi_tag"));
          player.markSkill(skill);
          game.broadcastAll(
            function(index, player2) {
              const name2 = "olgangquan_mark";
              const bgColor = get.info(name2).markColor[index], text = `<span style = "color:#000000;font-weight:bold">${index ? "\u6740" : "\u6597"}</span>`;
              if (player2.marks[name2]) {
                player2.marks[name2].firstChild.style.backgroundColor = bgColor;
                player2.marks[name2].firstChild.innerHTML = text;
              }
              player2.update();
            },
            Number(!!bool),
            player
          );
        },
        trigger: {
          player: "useCard1"
        },
        async content(event, trigger, player) {
          get.info(event.name).init(player, event.name);
        },
        intro: {
          content: "\u56FE\u6807\u7684\u6587\u5B57\u5C31\u662F\u3010\u7F61\u62F3\u3011\u80FD\u5370\u7684\u724C"
        }
      }
    }
  },
  //魔貂蝉
  olhuanhuo: {
    audio: 2,
    trigger: { global: "roundStart" },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      var _a, _b;
      await player.draw(2);
      const num = Math.min(
        2,
        game.countPlayer((target) => target != player)
      );
      if (!num) {
        return;
      }
      const result = await player.chooseCardTarget({
        prompt: get.prompt(event.name),
        prompt2: `\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u724C\u5E76\u9009\u62E9\u7B49\u91CF\u5176\u4ED6\u89D2\u8272\uFF0C\u8FD9\u4E9B\u89D2\u8272\u4E0B\u56DE\u5408\u51FA\u724C\u9636\u6BB5\u5F3A\u5236\u9009\u4E2D\u4E00\u5F20\u53EF\u4EE5\u4F7F\u7528\u7684\u624B\u724C\uFF0C\u4E14\u4F7F\u7528\u4E00\u5F20\u724C\u540E\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u76F4\u5230\u5176\u4F7F\u7528\u4E86\u4E24\u5F20\u724C`,
        filterCard: lib.filter.cardDiscardable,
        selectCard: [1, num],
        filterTarget: lib.filter.notMe,
        selectTarget: [1, num],
        complexCard: true,
        position: "he",
        filterOk() {
          if (!ui.selected.cards.length) {
            return false;
          }
          return ui.selected.cards.length == ui.selected.targets.length;
        },
        ai1(card) {
          return get.event().resultAI.cards.includes(card);
        },
        ai2(target) {
          return get.event().resultAI.targets.includes(target);
        }
      }).set(
        "resultAI",
        (function() {
          let cards2 = player.getDiscardableCards(player, "he", (card) => get.value(card) < 7.5).sort((a, b) => get.value(a) - get.value(b)), targets = game.filterPlayer((current) => current != player && -get.attitude(player, current) * current.countCards("hs") > 0).sort((a, b) => {
            let num1 = -get.attitude(get.player(), a) * a.countCards("hs"), num22 = -get.attitude(get.player(), b) * b.countCards("hs");
            return num22 - num1;
          });
          const num2 = Math.min(cards2.length, targets.length, num);
          cards2 = cards2.slice(0, num2);
          targets = targets.slice(0, num2);
          return { cards: cards2, targets };
        })()
      ).forResult();
      if (((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
        const { cards: cards2, targets } = result;
        await player.discard(cards2);
        player.line(targets);
        targets.forEach((target) => target.addSkill(event.name + "_mark"));
      }
    },
    subSkill: {
      backup: {
        filterCard(card, player, event) {
          return get.itemtype(card) == "card" && card == get.event().olhuanhuo_debuff;
        },
        viewAs(cards2, player) {
          if (cards2.length) {
            const card = get.event().olhuanhuo_debuff;
            return {
              name: get.name(card, player),
              nature: get.nature(card, player),
              cards: [card],
              isCard: true
            };
          }
          return null;
        },
        popname: true,
        log: false
      },
      mark: {
        charlotte: true,
        mark: true,
        intro: { content: "\u4E0B\u56DE\u5408\u51FA\u724C\u9636\u6BB5\u5F3A\u5236\u9009\u4E2D\u4E00\u5F20\u53EF\u4EE5\u4F7F\u7528\u7684\u624B\u724C\uFF0C\u4E14\u4F7F\u7528\u4E00\u5F20\u724C\u540E\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u76F4\u5230\u4F7F\u7528\u4E86\u4E24\u5F20\u724C" },
        trigger: { player: "phaseBegin" },
        firstDo: true,
        silent: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          player.addTempSkill("olhuanhuo_limit");
        }
      },
      limit: {
        charlotte: true,
        trigger: { player: "phaseUseBegin" },
        silent: true,
        async content(event, trigger, player) {
          player.addTempSkill("olhuanhuo_debuff", "phaseUseAfter");
          player.addMark("olhuanhuo_debuff", 2, false);
        }
      },
      debuff: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5F53\u524D\u201C\u5E7B\u60D1\u201D\u5269\u4F59\u6B21\u6570\uFF1A#" },
        trigger: { player: ["chooseToUseBegin", "useCardAfter"] },
        filter(event, player) {
          if (event.name == "chooseToUse") {
            return event.type == "phase";
          }
          return event.isPhaseUsing(player);
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          if (trigger.name == "useCard") {
            player.removeMark(event.name, 1, false);
            const hs = player.getDiscardableCards(player, "h"), es = player.getDiscardableCards(player, "e");
            const card = hs.length ? hs.randomGet() : es == null ? void 0 : es.randomGet();
            if (card) {
              await player.discard(card);
            }
            if (!player.hasMark(event.name)) {
              player.removeSkill(event.name);
            }
          } else {
            game.broadcastAll(() => _status._olhuanhuo_debuff_check = true);
            const cards2 = player.getCards("h", (card2) => player.hasUseTarget(card2, null, trigger));
            game.broadcastAll(() => delete _status._olhuanhuo_debuff_check);
            if (!cards2.length) {
              return;
            }
            const card = cards2.randomGet();
            trigger.set(event.name, card);
            const name2 = "olhuanhuo_backup";
            trigger.set("openskilldialog", `\u53D7\u3010${get.translation(event.name)}\u3011\u5F71\u54CD\uFF0C\u987B\u4F7F\u7528${get.translation(card)}`);
            trigger.set("norestore", true);
            trigger.set("_backupevent", name2);
            trigger.set("custom", {
              add: {},
              replace: { window() {
              } }
            });
            trigger.backup(name2);
          }
        }
      }
    }
  },
  olqingshi: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return !player.hasSkill("olrumo") || !game.hasPlayer((target) => target.countCards("h", (card) => card.hasGaintag("olqingshi_tag")));
    },
    async cost(event, trigger, player) {
      let result;
      if (!player.hasSkill("olrumo")) {
        result = await player.chooseBool(get.prompt2(event.skill)).set("choice", true).forResult();
      } else {
        result = { bool: true };
      }
      if (result.bool) {
        event.result = {
          bool: true,
          targets: game.filterPlayer().sortBySeat()
        };
      }
    },
    async content(event, trigger, player) {
      if (!player.hasSkill("olrumo")) {
        const name2 = event.name + "_animate";
        player.trySkillAnimate(name2, name2, player.checkShow(name2));
        player.addSkill("olrumo");
      }
      const { targets } = event;
      const effect = async (target) => {
        const card = get.cardPile((card2) => {
          const info = get.info(card2);
          return get.is.damageCard(card2) && info.selectTarget && get.select(info.selectTarget).every((num) => num == 1);
        });
        if (card) {
          const next = target.gain(card, "draw");
          next.gaintag.add("olqingshi_tag");
          await next;
        } else {
          target.chat("\u65E0\u724C\u53EF\u62FF");
        }
      };
      await game.doAsyncInOrder(targets, effect);
    },
    group: ["olqingshi_effect"],
    subSkill: {
      tag: {},
      animate: {
        skillAnimation: true,
        animationColor: "metal"
      },
      effect: {
        audio: "olqingshi",
        trigger: {
          global: ["damageSource", "loseAfter", "cardsDiscardAfter", "loseAsyncAfter", "useCardToPlayer"]
        },
        filter(event, player, name2) {
          var _a;
          const tag = "olqingshi_tag";
          if (name2 == "useCardToPlayer") {
            const evtx = event.getParent();
            return event.targets.length == 1 && event.player != player && event.isFirstTarget && game.hasPlayer2((target) => {
              return target.hasHistory("lose", (evt2) => {
                if ((evt2.relatedEvent || evt2.getParent()) != evtx) {
                  return false;
                }
                return Object.values(evt2.gaintag_map || {}).flat().includes(tag);
              });
            });
          } else if (event.name == "damage") {
            return event.card && event.cards && game.hasPlayer2((target) => {
              return target.hasHistory("lose", (evt2) => {
                var _a2;
                if (evt2.getParent().card != event.card || ((_a2 = evt2.relatedEvent) == null ? void 0 : _a2.card) == event.card) {
                  return false;
                }
                return Object.values(evt2.gaintag_map || {}).flat().includes(tag);
              });
            });
          }
          if (event.name.indexOf("lose") == 0) {
            if (event.getlx === false || event.position != ui.discardPile) {
              return false;
            }
          } else {
            var evt = event.getParent();
            if (((_a = evt.relatedEvent) == null ? void 0 : _a.name) == "useCard") {
              return false;
            }
          }
          return lib.skill.olqingshi_effect.getCards(event, tag).length;
        },
        getCards(event, tag) {
          const cards2 = [];
          const targets = game.filterPlayer2();
          for (const target of targets) {
            if (event.name.startsWith("lose")) {
              const evt = event.getl(target);
              cards2.addArray(evt.cards2.filter((card) => {
                var _a, _b;
                return ((_b = (_a = evt.gaintag_map) == null ? void 0 : _a[card.cardid]) == null ? void 0 : _b.includes(tag)) && get.position(card) == "d";
              }));
            } else {
              game.checkGlobalHistory("cardMove", (evt) => {
                if (evt.name != "cardsDiscard" || evt != event) {
                  return false;
                }
                const evtx = evt.getParent();
                if (evtx.name != "orderingDiscard") {
                  return false;
                }
                const evt2 = evtx.relatedEvent || evtx.getParent();
                target.checkHistory("lose", (evt3) => {
                  const evt4 = evt3.relatedEvent || evt3.getParent();
                  if (evt2 != evt4) {
                    return false;
                  }
                  cards2.addArray(evt3.getl(target).cards2.filter((card) => {
                    var _a, _b;
                    return ((_b = (_a = evt3.gaintag_map) == null ? void 0 : _a[card.cardid]) == null ? void 0 : _b.includes(tag)) && get.position(card) == "d";
                  }));
                });
              });
            }
          }
          return cards2;
        },
        async cost(event, trigger, player) {
          const name2 = event.triggername;
          if (name2 == "useCardToPlayer") {
            const targets = game.filterPlayer((target) => lib.filter.targetEnabled2(trigger.card, trigger.player, target));
            const next = player.chooseCardTarget({
              prompt: `###${get.prompt(event.skill, trigger.player)}###\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4E3A${get.translation(trigger.card)}\u91CD\u65B0\u6307\u5B9A\u76EE\u6807\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09`,
              filterCard: lib.filter.cardDiscardable,
              position: "he",
              filterTarget(card, player2, target) {
                return get.event().targets.includes(target);
              },
              ai1(card) {
                if (get.event().goon) {
                  return 7 - get.value(card);
                }
                return 0;
              },
              ai2(target) {
                return get.effect(target, get.event().getTrigger().card, get.event().getTrigger().player, get.player());
              },
              targets,
              goon: Math.max(...targets.filter((target) => target != trigger.target).map((target) => get.effect(target, trigger.card, trigger.player, player))) > get.effect(trigger.target, trigger.card, trigger.player, player)
            });
            next.targetprompt2.add((target) => {
              if (!target.isIn() || target != get.event().getTrigger().target) {
                return false;
              }
              return "\u539F\u76EE\u6807";
            });
            event.result = await next.forResult();
          } else {
            event.result = {
              bool: true
            };
          }
        },
        async content(event, trigger, player) {
          const name2 = event.triggername;
          if (name2 == "useCardToPlayer") {
            const { cards: cards2, targets } = event;
            await player.discard(cards2);
            const evt = trigger.getParent();
            player.line(targets);
            evt.targets.length = 0;
            evt.targets.addArray(targets);
            game.log(targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u65B0\u76EE\u6807");
          } else if (trigger.name == "damage") {
            await player.draw();
          } else {
            const cards2 = lib.skill[event.name].getCards(trigger, "olqingshi_tag");
            await player.gain(cards2, "gain2");
          }
        }
      }
    }
  },
  //界郭皇后 ——by 阿巴阿巴
  oljiaozhao: {
    audio: 2,
    derivation: ["oljiaozhao_lv1", "oljiaozhao_lv2"],
    onChooseToUse(event) {
      if (!game.online && event.type == "phase" && !event.oljiaozhao_list && !event.player.countMark("oldanxin")) {
        event.set(
          "oljiaozhao_list",
          game.getRoundHistory("useCard").map((evt) => get.name(evt.card)).unique()
        );
      }
    },
    hiddenCard(player, name2) {
      var _a;
      const event = get.event();
      if (!lib.inpile.includes(name2) || !["basic", "trick"].includes(get.type(name2)) || player.hasSkill("oljiaozhao_used")) {
        return false;
      }
      const num = player.countMark("oldanxin");
      if (!num) {
        return event.type == "phase" && player.countCards("hes") > 0 && !((_a = event.oljiaozhao_list) == null ? void 0 : _a.includes(name2));
      }
      return num == 1 ? player.countCards("hes") > 0 : true;
    },
    enable: ["chooseToUse"],
    getList(event, player) {
      const num = player.countMark("oldanxin");
      const exclude = event.oljiaozhao_list || [];
      return get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0]) || exclude.includes(info[2])) {
          return false;
        }
        let vcard = [{ name: info[2], nature: info[3] }];
        if (num < 2) {
          vcard = [...vcard, "unsure"];
        } else {
          vcard[0].isCard = true;
        }
        return event.filterCard(get.autoViewAs(...vcard), player, event);
      });
    },
    filter(event, player) {
      const num = player.countMark("oldanxin");
      if (!num && event.type != "phase") {
        return false;
      }
      if (player.hasSkill("oljiaozhao_used")) {
        return false;
      }
      return get.info("oljiaozhao").getList(event, player).length > 0 && (num < 2 ? player.countCards("hes") > 0 : true);
    },
    chooseButton: {
      dialog(event, player) {
        const dialog = ui.create.dialog("\u77EB\u8BCF", [get.info("oljiaozhao").getList(event, player), "vcard"], "hidden");
        return dialog;
      },
      check(button) {
        return get.player().getUseValue({
          name: button.link[2],
          nature: button == null ? void 0 : button.link[2]
        }) || 0.1;
      },
      backup(links, player) {
        const num = player.countMark("oldanxin");
        const viewAs = { name: links[0][2], nature: links[0][3] };
        if (num == 2) {
          viewAs.isCard = true;
        }
        return {
          log: false,
          viewAs,
          selectCard: num < 2 ? 1 : 0,
          filterCard: num < 2 ? true : () => false,
          position: "hes",
          async precontent(event, trigger, player2) {
            const num2 = player2.countMark("oldanxin");
            player2.logSkill("oljiaozhao");
            player2.addTempSkill("oljiaozhao_used", !num2 ? "phaseChange" : "roundStart");
          }
        };
      },
      prompt(links, player) {
        const num = player.countMark("oldanxin");
        const card = `${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}`;
        if (num < 2) {
          return `###\u77EB\u8BCF###\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C${card}\u4F7F\u7528`;
        }
        return `###\u77EB\u8BCF###\u89C6\u4E3A\u4F7F\u7528${card}`;
      }
    },
    ai: {
      order: 9,
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        return player.countMark("oldanxin") > 0 && (() => {
          switch (tag) {
            case "fireAttack":
              return ["sha"];
            default:
              return [tag.slice("respond".length).toLowerCase()];
          }
        })().some((name2) => get.info("oljiaozhao").hiddenCard(player, name2));
      },
      result: {
        player(player) {
          if (_status.event.dying && player.countMark("oldanxin") > 0) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true
      },
      lv1: {
        nopop: true
      },
      lv2: {
        nopop: true
      },
      backup: {}
    }
  },
  oldanxin: {
    audio: 2,
    trigger: {
      player: "damageEnd"
    },
    frequent: true,
    intro: { content: "\u5F53\u524D\u5347\u7EA7\u7B49\u7EA7\uFF1ALv#" },
    async content(event, trigger, player) {
      const num = player.countMark("oldanxin");
      if (num > 0) {
        await player.draw({ num });
      }
      if (num < 2) {
        player.addMark("oldanxin", 1, false);
        if (num == 1) {
          player.removeSkill("oljiaozhao_used");
        }
      }
    },
    ai: {
      maixie: true,
      effect: {
        target: (card, player, target) => {
          if (!get.tag(card, "damage") || !game.hasPlayer((targetx) => targetx != target && targetx.isFriendsOf(target))) {
            return;
          }
          if (target.hp + target.hujia < 2 || player.hasSkillTag("jueqing", false, target)) {
            return 2;
          }
          if (!target.hasSkill("oljiaozhao")) {
            return [1, 1];
          }
          return [1, 0.8 * target.hp - 0.4 * target.countMark("oldanxin")];
        }
      }
    }
  },
  old_oljiaozhao: {
    audio: "oljiaozhao",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0])) {
          return false;
        }
        if (player.countMark("old_oldanxin") > 1) {
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3], storage: { old_oljiaozhao: player } }), player, event);
        }
        return player.countMark("old_oldanxin") || !player.getStorage("old_oljiaozhao_used").includes(info[2]);
      }).length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (!["basic", "trick"].includes(info[0])) {
            return false;
          }
          if (player.countMark("old_oldanxin") > 1) {
            return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3], storage: { old_oljiaozhao: player } }), player, event);
          }
          return player.countMark("old_oldanxin") || !player.getStorage("old_oljiaozhao_used").includes(info[2]);
        });
        const dialog = ui.create.dialog("\u77EB\u8BCF", [list, "vcard"]);
        dialog.direct = true;
        return dialog;
      },
      check(button) {
        return get.player().getUseValue({
          name: button.link[2],
          nature: button == null ? void 0 : button.link[2],
          storage: { old_oljiaozhao: get.player() }
        }) || 0.1;
      },
      backup(links, player) {
        if (player.countMark("old_oldanxin") > 1) {
          return {
            audio: "old_oljiaozhao",
            viewAs: {
              name: links[0][2],
              nature: links[0][3],
              storage: { old_oljiaozhao: player },
              isCard: true
            },
            filterCard: () => false,
            selectCard: -1,
            popname: true
          };
        } else {
          return {
            ai1(card) {
              return 8 - get.value(card);
            },
            viewasCard: {
              name: links[0][2],
              nature: links[0][3],
              storage: { old_oljiaozhao: player }
            },
            filterCard: true,
            discard: false,
            lose: false,
            delay: false,
            async content(event, trigger, player2) {
              var _a;
              const card = event.cards[0];
              await player2.showCards(card);
              const fakecard = (_a = get.info(event.name)) == null ? void 0 : _a.viewasCard;
              game.broadcastAll((card2) => {
                card2.addGaintag("old_oljiaozhao");
              }, card);
              player2.addSkill("old_oljiaozhao_used");
              player2.markAuto("old_oljiaozhao_used", fakecard.name);
              player2.chat(get.translation(fakecard));
              game.log(player2, "\u58F0\u660E\u4E86", "#g" + get.translation(fakecard));
              player2.addTempSkill("old_oljiaozhao_viewas");
              const map = player2.getStorage("old_oljiaozhao_viewas", /* @__PURE__ */ new Map());
              map.set(card, (map.get(card) || []).concat([fakecard]));
              player2.setStorage("old_oljiaozhao_viewas", map);
            },
            ai: {
              order: 9,
              result: {
                player: 8
              }
            }
          };
        }
      },
      prompt(links, player) {
        let card = `${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}`;
        if (player.countMark("old_oldanxin") > 1) {
          return `###\u77EB\u8BCF###\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${card}\uFF08\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u5408\u6CD5\u76EE\u6807\uFF09`;
        }
        return `###\u77EB\u8BCF###\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u672C\u56DE\u5408\u4F60\u53EF\u5C06\u6B64\u724C\u5F53\u505A${card}\u4F7F\u7528\uFF08\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u5408\u6CD5\u76EE\u6807\uFF09\u3002`;
      }
    },
    ai: {
      order: 9,
      result: {
        player: 8
      }
    },
    locked: false,
    mod: {
      targetEnabled(card, player, target) {
        var _a;
        if (((_a = card.storage) == null ? void 0 : _a.old_oljiaozhao) == target) {
          return false;
        }
      }
    },
    derivation: ["old_oljiaozhao_lv1", "old_oljiaozhao_lv2"],
    subSkill: {
      lv1: {
        nopop: true
      },
      lv2: {
        nopop: true
      },
      backup: {},
      viewas_backup: {},
      used: {
        onremove: true,
        charlotte: true
      },
      viewas: {
        enable: "chooseToUse",
        charlotte: true,
        locked: false,
        mod: {
          targetEnabled(card, player, target) {
            var _a;
            if (((_a = card.storage) == null ? void 0 : _a.old_oljiaozhao) == target) {
              return false;
            }
          }
        },
        onChooseToUse(event) {
          if (game.online || event.old_oljiaozhao_record) {
            return;
          }
          event.set("old_oljiaozhao_record", event.player.getStorage("old_oljiaozhao_viewas", /* @__PURE__ */ new Map()));
        },
        filter(event, player) {
          const map = event.old_oljiaozhao_record;
          return map && player.countCards("h", (card) => {
            var _a;
            if (!map.has(card)) {
              return false;
            }
            return (_a = map.get(card)) == null ? void 0 : _a.some((vcard) => {
              return event.filterCard(get.autoViewAs(vcard, [card]), player, event);
            });
          });
        },
        chooseButton: {
          dialog(event, player) {
            var _a;
            const map = event.old_oljiaozhao_record, list = [], names = [];
            map.forEach((vcards, card) => {
              if (!player.getCards("h").includes(card)) {
                return false;
              }
              for (let vcard of vcards) {
                if (event.filterCard(get.autoViewAs(vcard, [card]), player, event)) {
                  list.push(vcard);
                  names.push(card);
                }
              }
            });
            const dialog = ui.create.dialog("\u77EB\u8BCF", [list, "vcard"]);
            for (let i = 0; i < ((_a = dialog.buttons) == null ? void 0 : _a.length); i++) {
              dialog.buttons[i].node.gaintag.innerHTML = get.translation(names[i]);
            }
            dialog.direct = true;
            return dialog;
          },
          check(button) {
            return get.player().getUseValue({
              name: button.link[2],
              nature: button.link[3],
              storage: { old_oljiaozhao: get.player() }
            });
          },
          backup(links, player) {
            return {
              audio: "old_oljiaozhao",
              viewAs: links[0],
              record: get.event().old_oljiaozhao_record,
              filterCard(card) {
                var _a;
                const { viewAs, record } = get.info("old_oljiaozhao_viewas_backup");
                return card.hasGaintag("old_oljiaozhao") && (record == null ? void 0 : record.has(card)) && ((_a = record.get(card)) == null ? void 0 : _a.includes(viewAs));
              },
              popname: true
            };
          },
          prompt(links, player) {
            return `###\u77EB\u8BCF###\u5C06\u5BF9\u5E94\u201C\u77EB\u8BCF\u201D\u724C\u5F53\u505A${get.translation(get.translation(links[0]))}\u4F7F\u7528`;
          }
        },
        hiddenCard(player, name2) {
          if (!lib.inpile.includes(name2)) {
            return false;
          }
          const map = player.getStorage("old_oljiaozhao_viewas", /* @__PURE__ */ new Map());
          return map.some((vcards, card) => {
            return player.getCards("h").includes(card) && vcards.some((vcard) => vcard.name == name2);
          });
        },
        onremove(player, skill) {
          player.removeGaintag("old_oljiaozhao");
          player.removeStorage(skill);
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
  old_oldanxin: {
    audio: "oldanxin",
    trigger: {
      player: "damageEnd"
    },
    frequent: true,
    intro: { content: "\u5F53\u524D\u5347\u7EA7\u7B49\u7EA7\uFF1ALv#" },
    async content(event, trigger, player) {
      await player.draw();
      if (player.countMark("old_oldanxin") < 2) {
        player.addMark("old_oldanxin", 1, false);
      }
    },
    ai: {
      maixie: true,
      effect: {
        target: (card, player, target) => {
          if (!get.tag(card, "damage")) {
            return;
          }
          if (target.hp + target.hujia < 2 || player.hasSkillTag("jueqing", false, target)) {
            return 2;
          }
          if (!target.hasSkill("old_oljiaozhao") || target.countMark("old_oldanxin") > 1) {
            return [1, 1];
          }
          return [1, 0.8 * target.hp - 0.4];
        }
      }
    }
  },
  //谋小乔
  //洗脚女将，再添一员（？）
  olmiluo: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") && game.hasPlayer((target) => target != player);
    },
    filterCard: true,
    position: "he",
    selectCard: () => [1, 2],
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
      return 6 - get.value(card);
    },
    multiline: true,
    multitarget: true,
    complexSelect: true,
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const { targets, cards: links } = event;
      await player.showCards(links, get.translation(player) + "\u53D1\u52A8\u4E86\u3010" + get.translation(event.name) + "\u3011");
      const gain_list = targets.reduce((list, target, i) => {
        const card = links[i];
        if (get.owner(card) == player && "he".includes(get.position(card))) {
          return [...list, [target, card]];
        }
        return list;
      }, []);
      await game.loseAsync({
        gain_list,
        player,
        cards: links,
        giver: player,
        animate: "give",
        gaintag: ["olmiluo"]
      }).setContent("gaincardMultiple");
      player.addTempSkill(event.name + "_clear", "roundStart");
      player.markAuto(event.name + "_clear", targets);
    },
    group: ["olmiluo_end"],
    subSkill: {
      clear: {
        charlotte: true,
        onremove(player, skill) {
          player.storage[skill].forEach((target) => {
            target.removeGaintag("olmiluo");
          });
          delete player.storage[skill];
        }
      },
      end: {
        audio: "olmiluo",
        trigger: {
          global: "roundEnd"
        },
        filter(event, player) {
          return player.getStorage("olmiluo_clear").some((target) => target.isIn());
        },
        async cost(event, trigger, player) {
          const next = player.chooseTarget(`###${get.prompt(event.skill)}###\u4EE4\u4E00\u540D\u6CA1\u6709\u201C\u8FF7\u843D\u201D\u724C\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u6216\u4EE4\u4E00\u540D\u6709\u201C\u8FF7\u843D\u201D\u724C\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002`, (card, player2, target) => {
            return player2.getStorage("olmiluo_clear").includes(target);
          }).set("ai", (target) => {
            const player2 = get.player();
            if (target.countCards("h", (card) => card.hasGaintag("olmiluo"))) {
              return get.recoverEffect(target, player2, player2);
            }
            return get.effect(target, { name: "losehp" }, player2, player2);
          });
          next.set(
            "targetprompt2",
            next.targetprompt2.concat([
              (target) => {
                if (!target.isIn() || !get.event().filterTarget(null, get.player(), target)) {
                  return false;
                }
                return target.countCards("h", (card) => card.hasGaintag("olmiluo")) ? "\u56DE\u590D\u4F53\u529B" : "\u5931\u53BB\u4F53\u529B";
              }
            ])
          );
          event.result = await next.forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          if (target.countCards("h", (card) => card.hasGaintag("olmiluo"))) {
            if (target.isDamaged()) {
              await target.recover();
            }
          } else {
            await target.loseHp();
          }
        }
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1
      }
    }
  },
  oljueyan: {
    audio: 2,
    enable: "chooseToUse",
    hiddenCard(player, name2) {
      const storage = player.getStorage("oljueyan_round");
      return player.hasCard((card) => {
        const type = get.type(card, player);
        const color = get.color(card, player);
        if (type == "trick" || type == "basic" && color == "red") {
          return !storage.includes(type) && get.name(card, player) == name2;
        }
        return false;
      }, "h");
    },
    filter(event, player) {
      const storage = player.getStorage("oljueyan_round");
      return player.hasCard((card) => {
        const type = get.type(card, player);
        const color = get.color(card, player);
        if (type == "trick" || type == "basic" && color == "red") {
          return event.filterCard(
            get.autoViewAs({
              name: get.name(card, player),
              suit: "none",
              nature: get.nature(card, player),
              number: null,
              isCard: true
            }),
            player,
            event
          ) && !storage.includes(type);
        }
        return false;
      }, "h");
    },
    filterCard(card, player, event) {
      event = event || _status.event;
      const storage = player.getStorage("oljueyan_round");
      const type = get.type(card, player);
      if (type == "trick" || type == "basic" && get.color(card, player) == "red") {
        return event._backup.filterCard(
          get.autoViewAs({
            name: get.name(card, player),
            suit: "none",
            nature: get.nature(card, player),
            number: null,
            isCard: true
          }),
          player,
          event
        ) && !storage.includes(type);
      }
      return false;
    },
    ignoreMod: true,
    position: "h",
    viewAs(cards2, player) {
      if (cards2.length) {
        const card = cards2[0];
        return {
          name: get.name(card, player),
          suit: "none",
          nature: get.nature(card, player),
          number: null,
          isCard: true
        };
      }
      return null;
    },
    prompt: "\u5C55\u793A\u5E76\u89C6\u4E3A\u4F7F\u7528\u624B\u724C\u4E2D\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u6216\u7EA2\u8272\u57FA\u672C\u724C",
    async precontent(event, trigger, player) {
      const cards2 = event.result.cards;
      const type = get.type(event.result.card);
      player.addTempSkill("oljueyan_round", "roundStart");
      player.markAuto("oljueyan_round", type);
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u7EDD\u989C\u3011`);
      delete event.result.cards;
    },
    ai: {
      order: 7,
      result: {
        player: 1
      }
    },
    group: ["oljueyan_draw"],
    subSkill: {
      round: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u4F7F\u7528\u8FC7 $"
        }
      },
      draw: {
        audio: "oljueyan",
        trigger: {
          player: "showCardsAfter"
        },
        filter(event, player) {
          var _a, _b;
          const map = lib.skill.oljueyan_draw.getFirstShow(player);
          return ((_b = (_a = event.getShown(player)) == null ? void 0 : _a.hs) == null ? void 0 : _b.length) && Object.values(map).flat().some((evt) => evt == event);
        },
        getFirstShow(player) {
          const history = game.getAllGlobalHistory(), map = {};
          if (history.length <= 1) {
            return map;
          }
          for (let i = history.length - 1; i >= 0; i--) {
            history[i]["everything"].slice().reverse().forEach((evt) => {
              if (evt.name !== "showCards") {
                return false;
              }
              const cards2 = evt.getShown(player).hs;
              if (cards2.length) {
                cards2.map((card) => get.suit(card)).unique().forEach((suit) => map[suit] = evt);
              }
            });
            if (history[i].isRound) {
              break;
            }
          }
          return map;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const map = lib.skill.oljueyan_draw.getFirstShow(player), num = Object.values(map).flat().filter((evt) => evt == trigger).length, skill = "oljueyan", str = Object.keys(map).sort((a, b) => lib.suit.indexOf(a) - lib.suit.indexOf(b)).map((i) => get.translation(i)).join("");
          player.addTip(skill, `${get.translation(skill)} ${str}`, "roundStart");
          await player.draw(num);
        }
      }
    }
  },
  //魔司马懿
  //舍身入魔，佛奈我何！
  olguifu: {
    audio: 2,
    trigger: {
      global: "roundStart",
      player: "changeHpAfter"
    },
    filter(event, player) {
      return event.name != "changeHp" || event.changedHp != 0;
    },
    check: () => true,
    frequent: true,
    prompt2: "\u968F\u673A\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u7684\u3010\u95EA\u3011",
    async content(event, trigger, player) {
      const card = get.cardPile("shan", null, "random");
      if (!card) {
        player.chat("\u6840\u6840\u6840\uFF0C\u5C45\u7136\u6CA1\u95EA\u4E86\u5417");
        return;
      }
      const next = player.gain(card, "gain2");
      next.gaintag.add(event.name);
      await next;
    },
    group: ["olguifu_viewAs", "olguifu_record"],
    locked: false,
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("olguifu")) {
          return true;
        }
      },
      cardDiscardable(card, player, name2) {
        if (name2 == "phaseDiscard" && card.hasGaintag("olguifu")) {
          return false;
        }
      },
      cardUsable(card, player) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.olguifu_viewAs) {
          return Infinity;
        }
      }
    },
    subSkill: {
      viewAs: {
        enable: "chooseToUse",
        hiddenCard(player, name2) {
          var _a, _b;
          if (((_b = (_a = player.storage.olguifu_record) == null ? void 0 : _a.card) == null ? void 0 : _b.includes(name2)) && !player.getStorage("olguifu_used").includes(name2) && player.hasCard((card) => card.hasGaintag("olguifu"), "h")) {
            return true;
          }
        },
        filter(event, player) {
          var _a;
          const names = (((_a = player.storage.olguifu_record) == null ? void 0 : _a.card) || []).slice(0).removeArray(player.getStorage("olguifu_used"));
          return player.hasCard((card) => card.hasGaintag("olguifu"), "h") && names.some((name2) => event.filterCard(get.autoViewAs({ name: name2, storage: { olguifu_viewAs: true } }, "unsure"), player, event));
        },
        chooseButton: {
          dialog(event, player) {
            const list = [];
            for (const name2 of player.storage.olguifu_record.card) {
              list.push([get.type(name2), "", name2]);
            }
            return ui.create.dialog("\u8BE1\u4F0F", [list, "vcard"], "hidden");
          },
          filter(button, player) {
            if (player.getStorage("olguifu_used").includes(button.link[2])) {
              return false;
            }
            return get.event().getParent().filterCard(get.autoViewAs({ name: button.link[2], nature: button.link[3], storage: { olguifu_viewAs: true } }, "unsure"), player, get.event().getParent());
          },
          check(button) {
            return get.player().getUseValue(get.autoViewAs({ name: button.link[2], nature: button.link[3] }, "unsure"));
          },
          backup(links, player) {
            return {
              audio: "olguifu",
              filterCard(card, player2) {
                return get.itemtype(card) == "card" && card.hasGaintag("olguifu");
              },
              viewAs: {
                name: links[0][2],
                nature: links[0][3],
                storage: {
                  olguifu_viewAs: true
                }
              },
              position: "h",
              check(card) {
                return 8 - get.value(card);
              },
              log: false,
              async precontent(event, trigger, player2) {
                const skill = "olguifu";
                const card = event.result.card;
                player2.logSkill(skill);
                player2.addTempSkill(skill + "_used");
                player2.markAuto(skill + "_used", card.name);
                event.getParent().addCount = false;
              }
            };
          },
          prompt(links, player) {
            const name2 = links[0][2], nature = links[0][3];
            return "\u5C06\u4E00\u5F20\u300C\u8BE1\u4F0F\u300D\u724C\u5F53\u4F5C" + (get.translation(nature) || "") + get.translation(name2) + "\u4F7F\u7528";
          }
        },
        ai: {
          order: 7,
          result: {
            player: 1
          }
        }
      },
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5DF2\u8F6C\u5316\u8FC7$" }
      },
      record: {
        audio: "olguifu",
        init(player, skill) {
          player.storage[skill] = { card: [], skill: [] };
        },
        trigger: { global: "damageSource" },
        filter(event, player) {
          var _a;
          const storage = player.storage.olguifu_record;
          if ((_a = event.card) == null ? void 0 : _a.name) {
            return !storage.card.includes(event.card.name);
          }
          const skill = game.findSkill(event);
          return skill && !storage.skill.includes(skill);
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          let storage = player.storage[event.name];
          const skill = game.findSkill(trigger);
          if (trigger.card) {
            storage["card"].add(trigger.card.name);
          } else if (skill) {
            storage["skill"].add(skill);
          }
          player.markSkill(event.name);
        },
        intro: {
          markcount(storage, player) {
            if (!storage) {
              return "\u5F53\u524D\u6682\u65E0\u8BB0\u5F55";
            }
            return Object.values(storage).flat().length;
          },
          content(storage, player) {
            if (!storage) {
              return "\u5F53\u524D\u6682\u65E0\u8BB0\u5F55";
            }
            const cards2 = storage["card"], skills2 = storage["skill"];
            let str = "";
            if (cards2.length) {
              str += `<li>\u8BB0\u5F55\u7684\u724C\uFF1A${cards2.map((card) => get.poptip(card)).join("\u3001")}<br>`;
            }
            if (skills2.length) {
              str += `<li>\u8BB0\u5F55\u7684\u6280\u80FD\uFF1A${skills2.map((skill) => get.poptip(skill)).join("\u3001")}`;
            }
            if (!str) {
              return "\u65E0\u8BB0\u5F55\u7684\u724C\u6216\u6280\u80FD";
            }
            return str;
          }
        },
        onremove: true
      }
    }
  },
  olmoubian: {
    audio: 4,
    derivation: ["olzhouxi"],
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      const storage = player.storage.olguifu_record;
      if (!storage) {
        return false;
      }
      return Object.values(storage).flat().length >= 3 && !player.hasSkill("olrumo");
    },
    skillAnimation: "epic",
    animationColor: "thunder",
    check: () => true,
    async content(event, trigger, player) {
      var _a;
      player.addSkill("olrumo");
      const skills2 = (_a = player.storage.olguifu_record) == null ? void 0 : _a.skill;
      if (skills2 == null ? void 0 : skills2.length) {
        await player.addSkills(skills2);
      }
      await player.addSkills(["olzhouxi"]);
    },
    ai: {
      combo: "olguifu"
    }
  },
  olzhouxi: {
    audio: 2,
    damageSkills: ["oljuece", "reganglie", "nzry_kuizhu", "zhefu", "tianjie", "xinleiji", "zhendu", "olqiangxi", "duwu", "olsanyao", "oljianhe", "clanlieshi", "xueji", "quhu", "olshuzi"],
    initList() {
      var _a;
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      const skills2 = _status.characterlist.map((i) => get.character(i, 3)).flat().unique();
      game.expandSkills(skills2, true);
      const list = [];
      for (let skill of skills2) {
        let info = get.info(skill);
        info = info.content || ((_a = info.chooseButton) == null ? void 0 : _a.backup);
        const str = info == null ? void 0 : info.toString();
        if (str == null ? void 0 : str.includes(".damage(")) {
          skill = get.sourceSkillFor(skill);
          info = get.info(skill);
          if (!skill || !get.skillInfoTranslation(skill).includes("\u4F24\u5BB3")) {
            continue;
          }
          if (!info || info.silent || info.juexingji || info.hiddenSkill || info.groupSkill || info.zhuSkill) {
            continue;
          }
          if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
            continue;
          }
          list.add(skill);
        }
      }
      _status.damageSkills = list;
    },
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      if (!_status.damageSkills) {
        lib.skill.olzhouxi.initList();
      }
      const skills2 = _status.damageSkills.filter((skill2) => !player.hasSkill(skill2, null, null, false)).randomGets(3);
      if (!skills2.length) {
        return;
      }
      const result = await player.chooseButton([`###${get.translation(event.name)}###\u4F60\u4ECE\u4E09\u4E2A\u53EF\u9020\u6210\u4F24\u5BB3\u7684\u6280\u80FD\u4E2D\u9009\u62E9\u4E00\u4E2A\u83B7\u5F97\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002`, [skills2, "skill"]], true).set("ai", () => 1 + Math.random()).forResult();
      if (!(result == null ? void 0 : result.links)) {
        return;
      }
      const skill = result.links[0];
      await player.addTempSkills(skill, { player: "phaseBegin" });
    },
    group: ["olzhouxi_tiaoxin"],
    subSkill: {
      tiaoxin: {
        audio: "olzhouxi",
        trigger: { global: "roundEnd" },
        filter(event, player) {
          return lib.skill.olzhouxi_tiaoxin.logTarget(event, player).length > 0;
        },
        forced: true,
        logTarget(event, player) {
          var _a;
          return (_a = player.getRoundHistory("sourceDamage", (evt) => evt.num > 0)) == null ? void 0 : _a.map((evt) => evt.player).unique().filter((target) => target.isIn() && target.canUse({ name: "sha", isCard: true }, player, false, false)).sortBySeat();
        },
        async content(event, trigger, player) {
          const targets = lib.skill.olzhouxi_tiaoxin.logTarget(trigger, player);
          if (!targets.length) {
            return;
          }
          const card = get.autoViewAs({ name: "sha", isCard: true });
          for (const target of targets) {
            if (target.canUse(card, player, false, false)) {
              await target.useCard(card, player, false);
            }
          }
        }
      }
    }
  },
  olrumo: {
    charlotte: true,
    trigger: { global: "roundEnd" },
    filter(event, player) {
      return !player.getRoundHistory("sourceDamage", (evt) => evt.num > 0).length;
    },
    forced: true,
    popup: false,
    async content(event, trigger, player) {
      await player.loseHp();
    },
    nopop: true,
    mark: true,
    marktext: "\u9B54",
    intro: { content: "\u4F60\u5DF2\u5165\u9B54" }
  },
  //OL界马岱
  olqianxi: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), "he").set("ai", (card) => {
        const player2 = get.player();
        let value = 0;
        if (get.tag(card, "damage") && get.type(card) != "delay") {
          value += player2.getUseValue(card);
        }
        value += get.color(card, player2) == "red" ? 7 - get.value(card, player2) : 6 - get.value(card, player2);
        return value;
      }).forResult();
    },
    async content(event, trigger, player) {
      const card = event.cards[0], color = get.color(card, player);
      await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3016${get.translation(event.name)}\u3017`);
      player.addTempSkill(event.name + "_damage");
      player.addGaintag(card, event.name + "_damage");
      const targets = game.filterPlayer((target) => {
        return player != target && get.distance(player, target) == 1;
      }).sortBySeat();
      if (targets.length) {
        player.line(targets, "green");
        targets.forEach((target) => {
          target.addTempSkill(event.name + "_effect");
          target.markAuto(event.name + "_effect", [color]);
        });
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (tag !== "directHit_ai" || !arg.target.hasSkill("olqianxi_effect")) {
          return false;
        }
        if (arg.card.name == "sha") {
          return arg.target.getStorage("olqianxi_effect").includes("red") && (!arg.target.hasSkillTag(
            "freeShan",
            false,
            {
              player,
              card: arg.card,
              type: "use"
            },
            true
          ) || player.hasSkillTag("unequip", false, {
            name: arg.card ? arg.card.name : null,
            target: arg.target,
            card: arg.card
          }) || player.hasSkillTag("unequip_ai", false, {
            name: arg.card ? arg.card.name : null,
            target: arg.target,
            card: arg.card
          }));
        }
        return arg.target.getStorage("olqianxi_effect").includes("black");
      }
    },
    subSkill: {
      damage: {
        audio: "olqianxi",
        charlotte: true,
        forced: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        trigger: { source: "damageBegin1" },
        filter(event, player) {
          return event.card && player.hasHistory("lose", (evt) => {
            return evt.getParent() == event.getParent("useCard") && Object.values(evt.gaintag_map).flat().includes("olqianxi_damage");
          });
        },
        async content(event, trigger, player) {
          trigger.num++;
        },
        mod: {
          aiOrder(player, card, num) {
            if (get.itemtype(card) == "card" && card.hasGaintag("olqianxi_damage") && get.event().name == "chooseToUse") {
              return num + 0.5;
            }
          }
        }
      },
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          cardEnabled2(card, player) {
            if (player.getStorage("olqianxi_effect").includes(get.color(card, player)) && get.position(card) == "h") {
              return false;
            }
          }
        },
        intro: {
          markcount: () => 0,
          content(storage) {
            return "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA" + get.translation(storage) + "\u7684\u624B\u724C";
          }
        }
      }
    }
  },
  //OL谋卢植
  olsibing: {
    audio: 2,
    trigger: {
      player: "useCardToPlayer",
      global: "useCardAfter"
    },
    filter(event, player, name2) {
      var _a;
      if (name2 == "useCardToPlayer") {
        return get.is.damageCard(event.card) && event.targets.length == 1 && player.countDiscardableCards(player, "he", (card) => get.color(card, player) == "red") && !player.hasSkill("olsibing_used");
      }
      return get.is.damageCard(event.card) && ((_a = event.targets) == null ? void 0 : _a.includes(player)) && !player.hasHistory("damage", (evt) => evt.getParent("useCard") == event) && player.countDiscardableCards(player, "he", (card) => get.color(card, player) == "black") && player.hasUseTarget({ name: "sha", isCard: true }, false, false);
    },
    usable: 1,
    async cost(event, trigger, player) {
      const name2 = event.triggername;
      if (name2 == "useCardToPlayer") {
        event.result = await player.chooseToDiscard(`###${get.prompt(event.skill, trigger.target)}###\u5F03\u7F6E\u4EFB\u610F\u5F20\u7EA2\u8272\u724C\u5E76\u4EE4\u5176\u5F03\u7F6E\u7B49\u91CF\u7EA2\u8272\u624B\u724C\uFF0C\u5426\u5219\u4E0D\u80FD\u54CD\u5E94\u8BE5\u724C`, [1, Infinity], "he", "chooseonly", (card, player2) => get.color(card, player2) == "red", "allowChooseAll").set("ai", (card) => {
          var _a;
          const player2 = get.player(), target = get.event().getTrigger().target, cardx = get.event().getTrigger().card;
          if (get.effect(target, cardx, player2, player2) < 0 || cardx.name == "huogong") {
            return 0;
          }
          if (((_a = ui.selected.cards) == null ? void 0 : _a.length) == target.countCards("h", { color: "red" })) {
            return 0;
          }
          return 7 - get.value(card);
        }).forResult();
        if (event.result.bool) {
          event.result.targets = [trigger.target];
        }
      } else {
        event.result = await player.chooseToDiscard(`###${get.prompt(event.skill)}###\u5F03\u7F6E\u4E00\u5F20\u9ED1\u8272\u724C\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011`, "he", "chooseonly", (card, player2) => get.color(card, player2) == "black").set("ai", (card) => {
          if (!get.player().hasValueTarget({ name: "sha", isCard: true }, false, false)) {
            return 0;
          }
          return 6 - get.value(card);
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      const cards2 = event.cards, name2 = event.triggername;
      await player.discard(cards2);
      if (name2 == "useCardToPlayer") {
        const target = trigger.target;
        const result = await target.chooseToDiscard(`\u53F8\u5175\uFF1A\u8BF7\u5F03\u7F6E${cards2.length}\u5F20\u7EA2\u8272\u624B\u724C\uFF0C\u6216\u53D6\u6D88\u4EE4\u4F60\u4E0D\u53EF\u54CD\u5E94${get.translation(trigger.card)}`, cards2.length, (card) => {
          return get.color(card, get.player()) == "red";
        }).set("ai", (card) => {
          const trigger2 = get.event().getTrigger(), player2 = get.player();
          if (get.event().num > 2 || !player2.canRespond(trigger2) || trigger2.card.name == "huogong") {
            return 0;
          }
          if (player2.canRespond(trigger2, card)) {
            return 6 - get.value(card);
          }
          return 7 - get.value(card);
        }).set("num", cards2.length).forResult();
        if ((result == null ? void 0 : result.bool) === false) {
          trigger.getParent().directHit.add(target);
          target.popup("\u4E0D\u53EF\u54CD\u5E94");
          game.log(target, "\u4E0D\u53EF\u54CD\u5E94", trigger.card);
        }
      } else {
        const card = get.autoViewAs({ name: "sha", isCard: true });
        await player.chooseUseTarget(card, true, false, "nodistance");
      }
    },
    subSkill: { used: { charlotte: true } }
  },
  olliance: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["loseAsyncAfter", "equipAfter", "addToExpansionAfter", "gainAfter", "addJudgeAfter"]
    },
    usable: 1,
    filter(event, player) {
      var _a, _b, _c;
      const bool1 = event.getg && ((_a = event.getg(player)) == null ? void 0 : _a.length), bool2 = event.getl && ((_c = (_b = event.getl(player)) == null ? void 0 : _b.hs) == null ? void 0 : _c.length);
      return (bool1 || bool2) && player.isMinHandcard() && player.countCards("h") < player.maxHp && !player.getStorage("olliance_used").length;
    },
    check(event, player) {
      return player.countCards("h") < player.maxHp;
    },
    async content(event, trigger, player) {
      player.addTempSkill(event.name + "_used", "roundStart");
      player.markAuto(event.name + "_used", _status.currentPhase == player ? "isMe" : "notMe");
      await player.drawTo(player.maxHp);
      player.addTempSkill(event.name + "_damage");
      player.addMark(event.name + "_damage", 1, false);
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      damage: {
        audio: "olliance",
        charlotte: true,
        forced: true,
        forceDie: true,
        onremove: true,
        trigger: { global: "damageBegin1" },
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        mark: true,
        intro: {
          content: "\u672C\u56DE\u5408\u4E0B\u4E00\u6B21\u6709\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3+#"
        }
      }
    }
  },
  //OL界关兴张苞
  olfuhun: {
    inherit: "fuhun",
    position: "hes",
    global: ["olfuhun_block"],
    group: ["olfuhun_effect"],
    prompt: "\u5C06\u4E24\u5F20\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
    viewAsFilter(player) {
      return player.countCards("hes") > 1;
    },
    subSkill: {
      effect: {
        audio: "olfuhun",
        trigger: {
          source: "damageSource"
        },
        forced: true,
        filter(event, player) {
          var _a;
          if (["new_rewusheng", "olpaoxiao"].every((skill) => player.hasSkill(skill, null, false, false))) {
            return false;
          }
          return player.isPhaseUsing() && ((_a = event.card) == null ? void 0 : _a.name) == "sha";
        },
        async content(event, trigger, player) {
          player.addTempSkills(["new_rewusheng", "olpaoxiao"]);
        }
      },
      //根据思召剑和谋韩当的弓骑修改
      block: {
        mod: {
          cardEnabled(card, player) {
            let evt = get.event();
            if (evt.name != "chooseToUse") {
              evt = evt.getParent("chooseToUse");
            }
            if (!(evt == null ? void 0 : evt.respondTo) || !evt.respondTo[0].hasSkill("olfuhun") || !get.is.convertedCard(evt.respondTo[1])) {
              return;
            }
            const color1 = get.color(card), color2 = get.color(evt.respondTo[1]), hs = player.getCards("h"), cards2 = [card];
            if (color1 === "unsure") {
              return;
            }
            if (Array.isArray(card.cards)) {
              cards2.addArray(card.cards);
            } else {
              return false;
            }
            if (color1 != color2 || !cards2.containsSome(...hs)) {
              return false;
            }
          }
        },
        charlotte: true
      }
    }
  },
  //闪刘宏
  olchaozheng: {
    audio: "jsrgchaozheng",
    logAudio: (index) => typeof index === "number" ? "jsrgchaozheng" + index + ".mp3" : ["jsrgchaozheng1.mp3", "jsrgchaozheng2.mp3"],
    inherit: "jsrgchaozheng",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      if (!player.hasCards("h")) {
        return false;
      }
      return game.hasPlayer((current) => current !== player && current.hasCards("h"));
    },
    logTarget(event, player) {
      return game.filterPlayer((current) => current !== player && current.hasCards("h"));
    },
    prompt2() {
      return lib.translate["olchaozheng_info"].split("\u2461")[0].slice(1);
    },
    async content(event, trigger, player) {
      await player.chooseToDebate({
        list: game.filterPlayer((current) => current.hasCards("h")),
        args: []
      }).set("callback", async (event2, trigger2, player2) => {
        const { debateResult: result } = event2;
        const { bool, opinion, targets, opinions } = result;
        if (bool && opinion) {
          if (opinion && ["red", "black"].includes(opinion)) {
            player2.logSkill("olchaozheng", targets, null, null, [opinion == "red" ? 3 : 4]);
            for (const target of result.red.map((i) => i[0]).unique().sortBySeat()) {
              if (target === player2 && opinion !== "red") {
                continue;
              }
              await target[opinion == "red" ? "recover" : "loseHp"]();
            }
          }
        }
        const ops = opinions.filter((i) => result[i].flat().includes(player2));
        if (ops) {
          await player2.draw(
            Math.min(
              2,
              ops.reduce((sum, op) => sum + result[op].map((i) => i[0]).unique().length, 0)
            )
          );
        }
      });
    },
    group: "olchaozheng_debate",
    subSkill: {
      debate: {
        audio: "olchaozheng",
        trigger: { global: "debateShowOpinion" },
        filter(event, player) {
          return event.targets.includes(player) && event.opinions.some((i) => event[i].flat().includes(player));
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const ops = trigger.opinions.filter((i) => trigger[i].flat().includes(player));
          for (const op of ops) {
            for (const list of trigger[op]) {
              if (list[0] === player) {
                const color = typeof list[1] == "string" ? list[1] : get.color(list[1], list[0]);
                trigger[op].push([player, color]);
                game.log(player, "\u7684", "#g" + get.translation(color) + "\u610F\u89C1+1");
                break;
              }
            }
          }
        }
      }
    }
  },
  olshenchong: {
    limited: true,
    audio: "jsrgshenchong",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => {
        return target !== player && lib.skill.olshenchong.derivation.some((i) => !target.hasSkill(i, null, false, false));
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target !== player2 && lib.skill.olshenchong.derivation.some((i) => !target.hasSkill(i, null, false, false));
      }).set("ai", (target) => {
        if (player.hasUnknown()) {
          return 0;
        }
        return get.effect(target, "jsrgshenchong", player, player);
      }).forResult();
    },
    skillAnimation: true,
    animationColor: "soil",
    async content(event, trigger, player) {
      const {
        targets: [target],
        name: skillName
      } = event;
      player.awakenSkill(skillName);
      await target.addSkills(get.info(skillName).derivation);
      player.addSkill(skillName + "_die");
      player.markAuto(skillName + "_die", [target]);
    },
    derivation: ["olrefeiyang", "jsrgbahu"],
    subSkill: {
      die: {
        charlotte: true,
        audio: "jsrgshenchong",
        trigger: { player: "die" },
        filter(event, player) {
          var _a;
          return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source.countCards("h") || player.getStorage("olshenchong_die").some((current) => current.isIn());
        },
        forced: true,
        forceDie: true,
        async content(event, trigger, player) {
          const source = trigger.source;
          if ((source == null ? void 0 : source.isIn()) && source.countCards("h")) {
            player.line(source);
            await source.chooseToDiscard(source.countCards("h"), "h", true);
            await game.delayx();
          }
          const targets = player.getStorage("olshenchong_die").filter((current) => current.isIn()).sortBySeat();
          if (targets.length > 0) {
            player.line(targets);
            for (const current of targets) {
              await current.removeSkills(current.getSkills(null, false, false));
            }
            await game.delayx();
          }
        }
      }
    }
  },
  olrefeiyang: {
    trigger: { player: "phaseJudgeBegin" },
    filter(event, player) {
      return player.countCards("j") && player.countCards("he", (card) => {
        if (get.position(card) === "h" && _status.connectMode) {
          return false;
        }
        return lib.filter.cardDiscardable(card, player);
      }) > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard("he", 2, get.prompt(event.skill), "\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u5224\u5B9A\u533A\u91CC\u7684\u6240\u6709\u724C").set("logSkill", event.skill).set("ai", (card) => {
        return _status.event.goon ? 9 - get.value(card) : 0;
      }).set(
        "goon",
        (() => {
          if (player.hasSkillTag("rejudge") && player.countCards("j") < 2) {
            return false;
          }
          if (player.hasSkill("dckanyu", null, false, false) && !player.hasCards("j", (card) => card.name == "lebu")) {
            return false;
          }
          return player.hasCard(function(card) {
            if (get.tag(card, "damage") && get.damageEffect(player, player, _status.event.player, get.natureList(card)) >= 0) {
              return false;
            }
            return get.effect(
              player,
              {
                name: card.viewAs || card.name,
                cards: [card]
              },
              player,
              player
            ) < 0;
          }, "j");
        })()
      ).forResult();
      event.result.skill_popup = false;
    },
    async content(event, trigger, player) {
      await player.discardPlayerCard(player, "j", true, player.countCards("j"));
    }
  },
  oljulian: {
    audio: "jsrgjulian",
    inherit: "jsrgjulian",
    filter(event, player) {
      const { player: source } = event;
      const skill = "oljulian";
      if (source == player || source.group != "qun" || source.countMark(`${skill}_count`) >= lib.skill[skill].maxNum) {
        return false;
      }
      const evt = event.getParent("phaseDraw");
      return (!evt || evt.player != source) && event.getParent().name == "draw" && event.getParent(2).name != skill && player.hasZhuSkill(skill, event.player);
    },
    maxNum: 1,
    group: "oljulian_gain",
    subSkill: {
      gain: {
        audio: ["jsrgjulian3.mp3", "jsrgjulian4.mp3"],
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return lib.skill["oljulian_gain"].logTarget(null, player).length;
        },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u805A\u655B\u3011\uFF1F",
        prompt2: "\u83B7\u5F97\u5176\u4ED6\u6240\u6709\u7FA4\u52BF\u529B\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C",
        logTarget(event, player) {
          return game.filterPlayer((current) => {
            return current.group == "qun" && current.hasGainableCards(player, "h") && current != player;
          }).sortBySeat();
        },
        async content(event, trigger, player) {
          for (const target of event.targets) {
            await player.gainPlayerCard({ target, position: "h", forced: true });
          }
        }
      },
      count: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //闪赵云
  ollonglin: {
    audio: "jsrglonglin",
    inherit: "jsrglonglin",
    async content(event, trigger, player) {
      const juedou = new lib.element.VCard({ name: "juedou", storage: { ollonglin: true }, isCard: true });
      const result = await player.chooseToDiscard(get.prompt2("ollonglin"), "he").set("ai", (card) => {
        if (get.event().goon) {
          return 5 - get.value(card);
        }
        return 0;
      }).set(
        "goon",
        (trigger.player.canUse(juedou, player) ? Math.max(0, get.effect(player, juedou, trigger.player, trigger.player)) : 0) + trigger.targets.map((target) => {
          return get.effect(target, trigger.card, trigger.player, player);
        }).reduce((p, c) => {
          return p + c;
        }, 0) < -4
      ).set("logSkill", ["ollonglin", trigger.player]).forResult();
      if (result.bool) {
        trigger.excluded.addArray(trigger.targets);
        await game.delayx();
        if (trigger.player.canUse(juedou, player)) {
          const result2 = await trigger.player.chooseBool(`\u662F\u5426\u89C6\u4E3A\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF1F`).set("choice", get.effect(player, juedou, trigger.player, trigger.player) >= 0).forResult();
          if (result2.bool) {
            player.addTempSkill("ollonglin_source");
            trigger.player.useCard(juedou, player);
          }
        }
      }
    },
    subSkill: {
      source: {
        charlotte: true,
        trigger: { source: "damageSource" },
        filter(event, player) {
          var _a, _b;
          return (_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.ollonglin;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.line(trigger.player);
          trigger.player.addTempSkill("ollonglin_forbid", {
            player: "useCard1",
            global: "phaseUseAfter"
          });
        }
      },
      forbid: {
        charlotte: true,
        mark: true,
        intro: { content: "\u4E0D\u80FD\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807" },
        mod: {
          playerEnabled(card, player, target) {
            if (target !== player) {
              return false;
            }
          }
        }
      }
    }
  },
  olzhendan: {
    audio: "jsrgzhendan",
    enable: ["chooseToUse", "chooseToRespond"],
    onChooseToUse(event) {
      if (!game.online && !event.onzhendan) {
        event.set("olzhendan", get.info("olzhendan").getUsed(event.player));
      }
    },
    onChooseToRespond(event) {
      if (!game.online && !event.onzhendan) {
        event.set("olzhendan", get.info("olzhendan").getUsed(event.player));
      }
    },
    filter(event, player) {
      if (event.type === "wuxie") {
        return false;
      }
      if (!player.hasCard((card) => {
        return _status.connectMode || get.type(card) !== "basic";
      }, "hs")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        var _a;
        if (info[0] !== "basic" || ((_a = event.olzhendan) == null ? void 0 : _a.includes(info[2]))) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const vcards = get.inpileVCardList((info) => {
          var _a;
          if (info[0] !== "basic" || ((_a = event.olzhendan) == null ? void 0 : _a.includes(info[2]))) {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        return ui.create.dialog("\u9547\u80C6", [vcards, "vcard"]);
      },
      check(button) {
        if (get.event().getParent().type !== "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
      },
      backup(links, player) {
        return {
          audio: "jsrgzhendan",
          popname: true,
          viewAs: { name: links[0][2], nature: links[0][3] },
          filterCard(card, player2) {
            return get.type2(card) !== "basic";
          },
          position: "hs"
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u624B\u724C\u5F53\u4F5C" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528\u6216\u6253\u51FA";
      }
    },
    hiddenCard(player, name2) {
      if (!lib.inpile.includes(name2) || get.type(name2) !== "basic" || player.isTempBanned("olzhendan")) {
        return false;
      }
      return !get.info("olzhendan").getUsed(player).includes(name2) && player.hasCard((card) => {
        return _status.connectMode || get.type(card) !== "basic";
      }, "hs");
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        return get.info("olzhendan").hiddenCard(player, name.slice("respond".length).toLowerCase());
      },
      order: 0.5,
      result: {
        player(player) {
          if (get.event().dying) {
            return get.attitude(player, get.event().dying);
          }
          return 1;
        }
      }
    },
    getUsed: (player) => player.getRoundHistory("useCard", (evt) => get.type(evt.card) === "basic").map((evt) => evt.card.name).unique(),
    group: "olzhendan_damage",
    subSkill: {
      backup: {},
      damage: {
        audio: "jsrgzhendan",
        trigger: {
          player: "damageEnd",
          global: "roundEnd"
        },
        filter(event, player) {
          if (event.name === "damage" && !player.isTempBanned("olzhendan")) {
            return true;
          }
          const history = _status.globalHistory;
          if (event.name !== "damage" || !history[history.length - 1].isRound) {
            for (let i = history.length - (event.name === "damage" ? 2 : 1); i >= 0; i--) {
              if (game.hasPlayer2((current) => {
                const actionHistory = current.actionHistory[i];
                return actionHistory.isMe && !actionHistory.isSkipped;
              })) {
                return true;
              }
              if (history[i].isRound) {
                break;
              }
            }
          }
          return false;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const history = _status.globalHistory;
          let num = 0;
          if (trigger.name !== "damage" || !history[history.length - 1].isRound) {
            for (let i = history.length - (trigger.name === "damage" ? 2 : 1); i >= 0; i--) {
              game.hasPlayer2((current) => {
                const actionHistory = current.actionHistory[i];
                return actionHistory.isMe && !actionHistory.isSkipped;
              }) && num++;
              if (num === 5 || history[i].isRound) {
                break;
              }
            }
          }
          num > 0 && await player.draw(num);
          trigger.name === "damage" && player.tempBanSkill("olzhendan", "roundStart");
        }
      }
    }
  },
  //OL谋贾诩
  olsbwance: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (!game.hasPlayer((target) => target.countCards("h"))) {
        return false;
      }
      return lib.inpile.some((name2) => {
        if (name2 == "jiedao") {
          return false;
        }
        const info = get.info({ name: name2 });
        return info && info.type === "trick" && !info.notarget && (info.toself || info.singleCard || !info.selectTarget || info.selectTarget === 1);
      });
    },
    filterTarget(card, player, target) {
      return target.countCards("h");
    },
    usable: 1,
    async content(event, trigger, player) {
      var _a;
      const names = lib.inpile.filter((name3) => {
        if (name3 == "jiedao") {
          return false;
        }
        const info = get.info({ name: name3 });
        return info && info.type === "trick" && !info.notarget && (info.toself || info.singleCard || !info.selectTarget || info.selectTarget === 1);
      }), target = event.target;
      const name2 = names.length > 1 ? ((_a = (await player.chooseButton([get.translation(event.name) + "\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u5355\u76EE\u6807\u666E\u901A\u9526\u56CA\u724C\u724C\u540D", [names, "vcard"]], true).set("ai", (button) => {
        const player2 = get.player();
        const target2 = get.event().getParent().target;
        const effectCard = (cardx) => {
          const card = get.autoViewAs({ name: button.link[2] }, [cardx]);
          let targets = game.filterPlayer((current) => target2.canUse(card, current));
          if (!targets.length) {
            return 0;
          }
          targets.sort((a, b) => get.effect(b, card, target2, target2) - get.effect(a, card, target2, target2));
          let sum = get.effect(target2, { name: "guohe_copy", position: "h" }, player2, player2);
          const effect = get.effect(targets[0], card, target2, player2);
          if (effect < 0) {
            let targets2 = game.filterPlayer((current) => lib.filter.targetEnabled2(card, target2, current) && lib.filter.targetInRange(card, target2, current));
            if (targets2.length) {
              targets2.sort((a, b) => get.effect(b, card, target2, player2) - get.effect(a, card, target2, player2));
              const effect2 = get.effect(targets2[0], card, target2, player2);
              if (effect2 > 0) {
                sum += get.effect(player2, { name: "guohe_copy2" }, player2, player2);
                sum += effect2;
              }
            } else {
              sum += effect;
            }
          } else {
            sum += effect;
          }
          return sum;
        };
        let cards2 = target2.getCards("h");
        return cards2.sort((a, b) => effectCard(b) - effectCard(a)).slice(0, Math.min(3, game.roundNumber)).reduce((num, card) => num + effectCard(card), 0);
      }).forResult()).links) != null ? _a : [])[0][2] : names[0];
      if (name2) {
        player.popup(name2);
        game.log(player, "\u58F0\u660E\u4E86", "#y" + get.translation(name2));
        let sum = Math.min(3, game.roundNumber);
        player.addTempSkill("olsbwance_effect");
        while (sum > 0 && target.hasCard((card) => target.hasUseTarget(get.autoViewAs({ name: name2 }, [card])), "h")) {
          sum--;
          game.broadcastAll((viewAs) => lib.skill.olsbwance_backup.viewAs = viewAs, { name: name2 });
          const next = target.chooseToUse();
          next.set("openskilldialog", get.translation(event.name) + "\uFF1A\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u3010" + get.translation(name2) + "\u3011\u4F7F\u7528");
          next.set("forced", true);
          next.set("norestore", true);
          next.set("addCount", false);
          next.set("_backupevent", "olsbwance_backup");
          next.set("custom", {
            add: {},
            replace: { window() {
            } }
          });
          next.backup("olsbwance_backup");
          await next;
        }
      }
    },
    ai: {
      order: 10,
      result: {
        player(player, target) {
          const names = lib.inpile.filter((name2) => {
            const info = get.info({ name: name2 });
            return info && info.type === "trick" && !info.notarget && (info.toself || info.singleCard || !info.selectTarget || info.selectTarget === 1);
          });
          return Math.max(
            ...names.map((name2) => {
              const effectCard = (cardx) => {
                const card = get.autoViewAs({ name: name2 }, [cardx]);
                let targets = game.filterPlayer((current) => target.canUse(card, current));
                if (!targets.length) {
                  return 0;
                }
                targets.sort((a, b) => get.effect(b, card, target, target) - get.effect(a, card, target, target));
                let sum = get.effect(target, { name: "guohe_copy", position: "h" }, player, player);
                const effect = get.effect(targets[0], card, target, player);
                if (effect < 0) {
                  let targets2 = game.filterPlayer((current) => lib.filter.targetEnabled2(card, target, current) && lib.filter.targetInRange(card, target, current));
                  if (targets2.length) {
                    targets2.sort((a, b) => get.effect(b, card, target, player) - get.effect(a, card, target, player));
                    const effect2 = get.effect(targets2[0], card, target, player);
                    if (effect2 > 0) {
                      sum += get.effect(player, { name: "guohe_copy2" }, player, player);
                      sum += effect2;
                    }
                  } else {
                    sum += effect;
                  }
                } else {
                  sum += effect;
                }
                return sum;
              };
              let cards2 = target.getCards("h");
              return cards2.sort((a, b) => effectCard(b) - effectCard(a)).slice(0, Math.min(3, game.roundNumber)).reduce((num, card) => num + effectCard(card), 0);
            })
          );
        }
      }
    },
    subSkill: {
      backup: {
        filterCard(card, player) {
          return get.itemtype(card) === "card";
        },
        position: "h",
        filterTarget: lib.filter.filterTarget,
        check: (card) => 8 - get.value(card),
        log: false
      },
      effect: {
        charlotte: true,
        audio: "olsbwance",
        trigger: { global: "useCardToPlayer" },
        filter(event, player) {
          if (!player.hasCard((card) => {
            if (get.position(card) === "h" && _status.connectMode) {
              return true;
            }
            return lib.filter.cardDiscardable(card, player);
          }, "he")) {
            return false;
          }
          return event.isFirstTarget && event.getParent(3).name === "olsbwance" && event.getParent(3).player === player;
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseCardTarget({
            prompt: get.prompt(event.skill),
            prompt2: '<div class="text center">\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u91CD\u65B0\u4E3A' + get.translation(trigger.card) + "\u6307\u5B9A\u76EE\u6807\uFF08\u539F\u76EE\u6807\u4E3A" + get.translation(trigger.targets) + "\uFF09</div>",
            filterCard: lib.filter.cardDiscardable,
            position: "he",
            filterTarget(card, player2, target) {
              const evt = get.event().getTrigger();
              if (evt.targets.length === 1 && evt.targets[0] === target) {
                return false;
              }
              return lib.filter.targetEnabled2(evt.card, evt.player, target) && lib.filter.targetInRange(evt.card, evt.player, target);
            },
            selectTarget: trigger.targets.length,
            filterOk() {
              const evt = get.event().getTrigger();
              return ui.selected.targets.some((target) => !evt.targets.includes(target));
            },
            ai1(card) {
              return 7.5 - get.value(card);
            },
            ai2(target) {
              const player2 = get.player(), evt = get.event().getTrigger();
              if (evt.targets.every((aim) => get.effect(aim, evt.card, evt.player, player2) > 0)) {
                return 0;
              }
              return get.effect(target, evt.card, evt.player, player2);
            }
          }).forResult();
        },
        async content(event, trigger, player) {
          await player.discard(event.cards);
          const targets = event.targets.sortBySeat();
          trigger.targets = targets;
          trigger.getParent().targets = targets;
          trigger.getParent().triggeredTargets1 = targets;
          game.log(targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u65B0\u76EE\u6807");
        }
      }
    }
  },
  olsbchenzhi: {
    audio: 2,
    //加个标记
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
      player.removeSkill(skill + "_mark2");
    },
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      return player.getRoundHistory("damage").length >= Math.min(3, game.roundNumber) && player.hasDiscardableCards(player, "he");
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      await player.chooseToDiscard({ position: "he", forced: true });
      trigger.cancel();
    },
    ai: {
      nothunder: true,
      nofire: true,
      nodamage: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (target.getRoundHistory("damage").length >= Math.min(3, game.roundNumber)) {
              return "zeroplayertarget";
            }
          }
        }
      }
    },
    group: "olsbchenzhi_effect",
    subSkill: {
      mark: {
        charlotte: true,
        silent: true,
        popup: false,
        trigger: { player: "damageEnd" },
        filter(event, player) {
          return player.getRoundHistory("damage").length >= Math.min(3, game.roundNumber) && !player.hasSkill("olsbchenzhi_mark2");
        },
        async content(event, trigger, player) {
          player.addTempSkill(event.name + "2", "roundStart");
        }
      },
      mark2: { charlotte: true, mark: true, intro: { content: "\u6C89\u667A\u2460\u5DF2\u6FC0\u6D3B" } },
      effect: {
        audio: "olsbchenzhi",
        trigger: { global: "roundEnd" },
        filter(event, player) {
          if (player.getRoundHistory("useSkill", (evt) => evt.skill === "olsbchenzhi").length > 0) {
            return false;
          }
          return game.hasPlayer((target) => {
            return target.getSkills(null, false, false).some((skill) => {
              const info = get.info(skill);
              if (!info || info.charlotte) {
                return false;
              }
              return info.limited && target.awakenedSkills.includes(skill);
            });
          });
        },
        firstDo: true,
        skillAnimation: true,
        animationColor: "thunder",
        async cost(event, trigger, player) {
          const func = (event2, player2) => {
            game.countPlayer((target) => {
              const skills2 = target.getSkills(null, false, false).filter((skill) => {
                const info = get.info(skill);
                if (!info || info.charlotte) {
                  return false;
                }
                return info.limited && target.awakenedSkills.includes(skill);
              });
              if (skills2.length) {
                target.prompt(skills2.map((skill) => get.translation(skill)).join("<br>"));
              }
            });
          };
          if (event.player == game.me) {
            func();
          } else if (event.isOnline()) {
            player.send(func, event, player);
          }
          event.result = await player.chooseTarget(
            (card, player2, target) => {
              return target.getSkills(null, false, false).some((skill) => {
                const info = get.info(skill);
                if (!info || info.charlotte) {
                  return false;
                }
                return info.limited && target.awakenedSkills.includes(skill);
              });
            },
            get.prompt(event.skill),
            "\u590D\u539F\u4E00\u540D\u89D2\u8272\u7684\u4E00\u4E2A\u9650\u5B9A\u6280"
          ).set("ai", (target) => {
            const player2 = get.player();
            if (player2.hasUnknown()) {
              return 0;
            }
            return Math.sign(get.attitude(player2, target)) * Math.max(
              target.getSkills(null, false, false).filter((skill) => {
                const info = get.info(skill);
                if (!info || info.charlotte) {
                  return false;
                }
                return info.limited && target.awakenedSkills.includes(skill);
              }).map((skill) => {
                _status.event.skillRankPlayer = target;
                const num = get.skillRank(skill);
                delete _status.event.skillRankPlayer;
                return num;
              })
            );
          }).forResult();
        },
        async content(event, trigger, player) {
          player.tempBanSkill(event.name, "forever", false);
          const target = event.targets[0];
          const skills2 = target.getSkills(null, false, false).filter((skill2) => {
            const info = get.info(skill2);
            if (!info || info.charlotte) {
              return false;
            }
            return info.limited && target.awakenedSkills.includes(skill2);
          });
          const skill = skills2.length > 1 ? (await player.chooseControl(skills2).set(
            "choiceList",
            skills2.map((i) => {
              return '<div class="skill">\u3010' + get.translation(lib.translate[i + "_ab"] || get.translation(i).slice(0, 2)) + "\u3011</div><div>" + get.skillInfoTranslation(i, target, false) + "</div>";
            })
          ).set("displayIndex", false).set("ai", () => {
            let { player: player2, target: target2, controls } = get.event();
            return controls.sort((a, b) => {
              _status.event.skillRankPlayer = target2;
              const limit = get.skillRank(b) - get.skillRank(a);
              delete _status.event.skillRankPlayer;
              return limit * Math.sign(get.attitude(player2, target2));
            })[0];
          }).set("prompt", get.translation(event.name) + "\uFF1A\u8BF7\u9009\u62E9\u4F60\u8981\u83B7\u5F97\u7684\u6280\u80FD").set("target", target).forResult()).control : skills2[0];
          if (skill) {
            player.line(target);
            game.log(player, "\u9009\u62E9\u4E86\u6280\u80FD", "#g\u3010" + get.translation(skill) + "\u3011");
            target.popup(skill);
            target.restoreSkill(skill);
          }
        }
      }
    }
  },
  olsbluanchao: {
    limited: true,
    audio: 2,
    trigger: { global: "roundStart" },
    check(event, player) {
      if (player.hasUnknown()) {
        return false;
      }
      return game.countPlayer((target) => Math.sign(get.attitude(player, target))) > 0;
    },
    skillAnimation: true,
    animationColor: "thunder",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const targets = game.filterPlayer().sortBySeat();
      player.line(targets);
      for (const target of targets) {
        const { control: choice } = await target.chooseControl("sha", "shan").set("ai", () => {
          const { player: player2, controls } = get.event();
          const choices = controls.filter((choice2) => get.cardPile2({ name: choice2 }));
          if (choices.length === 1) {
            return choices[0];
          }
          return player2.hasValueTarget("sha") ? "sha" : "shan";
        }).set("prompt", "\u9009\u62E9\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u3002\u82E5\u9009\u62E9\u83B7\u5F97\u3010\u6740\u3011\uFF0C\u5219\u672C\u8F6E\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1").forResult();
        const card = get.cardPile2({ name: choice });
        if (card) {
          await target.gain(card, "gain2");
        }
        if (choice === "sha") {
          target.addTempSkill("olsbluanchao_effect", "roundStart");
          target.addMark("olsbluanchao_effect", 1, false);
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u8F6E\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+#" },
        trigger: { source: "damageBegin1" },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          const num = player.countMark(event.name);
          player.removeSkill(event.name);
          trigger.num += num;
        }
      }
    }
  },
  //OL谋文丑
  olsblunzhan: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      const nums = Array.from({ length: 5 }).map((_, i) => i + 1).removeArray(player.getStorage("olsblunzhan_used"));
      return nums.length > 0 && player.countCards("hes") >= Math.min(...nums);
    },
    onChooseToUse(event) {
      if (!game.online && !event.olsblunzhan) {
        const player = get.player();
        event.set("olsblunzhan", player.getHistory("useCard"));
      }
      event.targetprompt2.add((target) => {
        if (!target.isIn() || get.event().skill != "olsblunzhan" || !get.event().filterTarget(get.card(), get.player(), target)) {
          return false;
        }
        get.player();
        const history = get.event().olsblunzhan;
        const num = history == null ? void 0 : history.filter((evt) => {
          var _a;
          return (_a = evt.targets) == null ? void 0 : _a.includes(target);
        }).length;
        return `\u8F6E\u6218${num}`;
      });
    },
    filterCard: true,
    selectCard: () => [1, 5],
    position: "hes",
    filterOk: () => !get.player().getStorage("olsblunzhan_used").includes(ui.selected.cards.length),
    viewAs: { name: "juedou", storage: { olsblunzhan: true } },
    allowChooseAll: true,
    async precontent(event, trigger, player) {
      player.addTempSkill("olsblunzhan_used");
      player.markAuto("olsblunzhan_used", event.result.cards.length);
      player.addTempSkill("olsblunzhan_effect");
    },
    ai: {
      order(item, player) {
        return get.order({ name: "juedou" }, player) - 0.1;
      }
    },
    locked: false,
    mod: {
      playerEnabled(card, player, target) {
        var _a;
        if (((_a = card.storage) == null ? void 0 : _a.olsblunzhan) && player.getStorage("olsblunzhan_ban").includes(target)) {
          return false;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      ban: {
        charlotte: true,
        onremove: true
      },
      effect: {
        charlottte: true,
        audio: "olsblunzhan",
        trigger: { source: "damageSource" },
        filter(event, player) {
          var _a, _b, _c;
          const evt = event.getParent(2);
          if (!evt || evt.name !== "useCard" || evt.player !== player || !((_b = (_a = evt.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.olsblunzhan)) {
            return false;
          }
          return ((_c = evt.targets) == null ? void 0 : _c.length) === 1 && evt.targets[0] === event.player;
        },
        prompt2(event, player) {
          const num = player.getHistory("useCard", (evt) => {
            var _a;
            return (_a = evt.targets) == null ? void 0 : _a.includes(event.player);
          }).length;
          return "\u6478" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u5BF9\u5176\u53D1\u52A8\u3016\u8F6E\u6218\u3017";
        },
        logTarget: "player",
        async content(event, trigger, player) {
          await player.draw(player.getHistory("useCard", (evt) => {
            var _a;
            return (_a = evt.targets) == null ? void 0 : _a.includes(trigger.player);
          }).length);
          player.addTempSkill("olsblunzhan_ban");
          player.markAuto("olsblunzhan_ban", [trigger.player]);
        }
      }
    }
  },
  olsbjuejue: {
    audio: 2,
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      if (_status.currentPhase !== player) {
        return false;
      }
      if (!event.isFirstTarget || event.targets.length !== 1 || event.target === player) {
        return false;
      }
      return player.getHistory("useCard", (evt) => {
        var _a;
        if (!evt.olsbjuejue) {
          return false;
        }
        return ((_a = evt.targets) != null ? _a : []).length === 1 && evt.targets[0] !== player;
      }).indexOf(event.getParent()) === 0;
    },
    forced: true,
    logTarget: "target",
    async content(event, trigger, player) {
      const { target } = trigger;
      target.chooseToDiscard("he", true, player.getHistory("useCard", (evt) => {
        var _a;
        return (_a = evt.targets) == null ? void 0 : _a.includes(target);
      }).length);
    },
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    subSkill: {
      mark: {
        charlotte: true,
        trigger: {
          player: "loseEnd",
          global: ["equipEnd", "addJudgeEnd", "gainEnd", "loseAsyncEnd", "addToExpansionEnd"]
        },
        filter(event, player) {
          var _a;
          if (_status.currentPhase !== player) {
            return false;
          }
          if (player.countCards("h") || event.getParent().name !== "useCard") {
            return false;
          }
          const evt = event.getl(player);
          return (evt == null ? void 0 : evt.player) == player && ((_a = evt.hs) == null ? void 0 : _a.length) > 0 && evt.hs.length === evt.cards.length;
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          trigger.getParent().set("olsbjuejue", true);
        }
      }
    }
  },
  //OL谋张让
  olsblucun: {
    audio: 6,
    enable: "chooseToUse",
    filter(event, player) {
      const types = ["basic", "trick"].removeArray(player.getStorage("olsblucun_round"));
      return get.inpileVCardList((info) => {
        const name2 = info[2];
        if (!types.includes(get.type(name2))) {
          return false;
        }
        const infox = get.info({ name: name2 });
        if (!infox || infox.notarget || !infox.filterTarget) {
          return false;
        }
        return !player.getStorage("olsblucun_used").some((item) => item.name === info[2] && item.nature === info[3]);
      }).some((info) => event.filterCard(get.autoViewAs({ name: info[2], nature: info[3], isCard: true }, "unsure"), player, event));
    },
    chooseButton: {
      dialog(event, player) {
        const types = ["basic", "trick"].removeArray(player.getStorage("olsblucun_round"));
        const vcards = get.inpileVCardList((info) => {
          const name2 = info[2];
          if (!types.includes(get.type(name2))) {
            return false;
          }
          const infox = get.info({ name: name2 });
          if (!infox || infox.notarget || !infox.filterTarget) {
            return false;
          }
          if (player.getStorage("olsblucun_used").some((item) => item.name === info[2] && item.nature === info[3])) {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3], isCard: true }, "unsure"), player, event);
        });
        return ui.create.dialog("\u8D42\u5B58", [vcards, "vcard"]);
      },
      check(button) {
        const event = get.event().getParent();
        if (event.type !== "phase") {
          return 1;
        }
        return get.player().getUseValue(new lib.element.VCard({ name: button.link[2], nature: button.link[3], isCard: true }));
      },
      prompt(links) {
        return '###\u8D42\u5B58###<div class="text center">\u89C6\u4E3A\u4F7F\u7528' + (get.translation(links[0][3]) || "") + "\u3010" + get.translation(links[0][2]) + "\u3011</div>";
      },
      backup(links) {
        return {
          audio: "olsblucun",
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          log: false,
          viewAs: { name: links[0][2], nature: links[0][3], isCard: true },
          async precontent(event, trigger, player) {
            player.logSkill("olsblucun");
            const name2 = "ol_sb_zhangrang";
            const key = ["name", "name2"].find((i) => player[i] == name2);
            if (key) {
              player.changeSkin({ characterName: name2 }, `${name2}${player.skin[key] == name2 ? "_shadow" : ""}`);
            }
            player.addTempSkill("olsblucun_round", "roundStart");
            player.markAuto("olsblucun_round", [get.type(event.result.card.name)]);
            player.addSkill("olsblucun_used");
            player.markAuto("olsblucun_used", [event.result.card]);
            player.addTempSkill("olsblucun_effect");
          }
        };
      }
    },
    hiddenCard(player, name2) {
      const type = get.type(name2);
      if (player.getStorage("olsblucun_round").includes(type) || !["basic", "trick"].includes(type)) {
        return false;
      }
      const info = get.info({ name: name2 });
      if (!info || info.notarget || !info.filterTarget) {
        return false;
      }
      if (get.inpileVCardList().some((info2) => info2[2] === name2 && player.getStorage("olsblucun_used").some((item) => item.name === info2[2] && item.nature === info2[3]))) {
        return false;
      }
      return true;
    },
    marktext: "\u8D42",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile({ cards: cards2 });
      }
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        return (() => {
          switch (tag) {
            case "fireAttack":
              return ["sha", "huogong"];
            default:
              return [tag.slice("respond".length).toLowerCase()];
          }
        })().some((name2) => get.info("olsblucun").hiddenCard(player, name2));
      },
      order(item, player) {
        if (player && _status.event.type === "phase") {
          let max = 0, names = get.inpileVCardList((info) => {
            const name2 = info[2];
            if (!["basic", "trick"].includes(get.type(name2))) {
              return false;
            }
            const infox = get.info({ name: name2 });
            if (!infox || infox.notarget || !infox.filterTarget) {
              return false;
            }
            return !player.getStorage("olsblucun_used").some((item2) => item2.name === info[2] && item2.nature === info[3]);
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
    group: ["olsblucun_draw"],
    subSkill: {
      round: {
        charlotte: true,
        onremove: true
      },
      backup: {},
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          mark(dialog, storage = []) {
            if (!storage.length) {
              return "\u5F53\u524D\u672A\u56E0\u3010\u8D42\u5B58\u3011\u89C6\u4E3A\u4F7F\u7528\u724C";
            }
            dialog.addText("\u5DF2\u56E0\u3010\u8D42\u5B58\u3011\u89C6\u4E3A\u4F7F\u7528\u724C");
            dialog.addSmall([storage, "vcard"]);
          }
        }
      },
      draw: {
        audio: "olsblucun",
        forced: true,
        popup: false,
        trigger: { global: "phaseEnd" },
        async content(event, trigger, player) {
          const name2 = "ol_sb_zhangrang";
          if (player.countExpansions("olsblucun") > 0) {
            player.logSkill(event.name);
            player.changeSkin({ characterName: name2 }, `${name2}_shadow`);
            const cards2 = player.getExpansions("olsblucun").randomGets(1);
            await player.loseToDiscardpile({ cards: cards2 });
            await player.draw();
          }
          player.changeSkin({ characterName: name2 }, name2);
        }
      },
      effect: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          var _a;
          return event.skill === "olsblucun_backup" && ((_a = event.targets) == null ? void 0 : _a.some((target) => target.isIn() && !event.targets.some((targetx) => targetx.countCards("h") > target.countCards("h"))));
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a;
          const target = trigger.targets.filter((target2) => target2.isIn() && !trigger.targets.some((targetx) => targetx.countCards("h") > target2.countCards("h"))).randomGet();
          if (!target) {
            return;
          }
          player.line(target);
          const result = await target.chooseCard({
            prompt: "\u8D42\u5B58\uFF1A\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E" + get.translation(player) + "\u7684\u6B66\u5C06\u724C",
            position: "h",
            forced: true
          }).forResult();
          if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
            const name2 = "ol_sb_zhangrang";
            player.changeSkin({ characterName: name2 }, `${name2}_shadow`);
            await player.addToExpansion({
              cards: result.cards,
              source: target,
              animate: "give",
              gaintag: ["olsblucun"]
            });
          }
        }
      }
    }
  },
  olsbtuisheng: {
    limited: true,
    audio: 6,
    trigger: { player: ["phaseZhunbeiBegin", "dying"] },
    filter(event, player) {
      return player.getStorage("olsblucun_used").length > 0;
    },
    check(event, player) {
      if (event.name === "dying") {
        return true;
      }
      return player.isDamaged() && player.getExpansions("olsblucun").length >= 5;
    },
    skillAnimation: true,
    animationColor: "water",
    //笑点解析——以水蜕生
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const names = player.getStorage("olsblucun_used").map((item) => item.name).toUniqued().slice();
      player.removeSkill("olsblucun_used");
      const goon = player.countCards("h") > 0;
      let result;
      const discard = Array.from(ui.discardPile.childNodes).filter((i) => names.includes(get.name(i)));
      if (!goon) {
        result = { index: 1 };
      } else {
        const num = get.cnNumber(game.roundNumber);
        result = await player.chooseControl({
          choiceList: ["\u5C06\u6240\u6709\u624B\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u8D42\u201D", `\u968F\u673A\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97${num}\u5F20\u724C\uFF08${get.translation(names)}\uFF09`],
          prompt: "\u8715\u751F\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879\u6267\u884C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B",
          ai: () => {
            const { player: player2, discard: discard2 } = get.event();
            return Math.min(discard2.length, game.roundNumber) >= player2.countCards("h") ? 1 : 0;
          }
        }).set("discard", discard).forResult();
      }
      if ((result == null ? void 0 : result.index) === 0) {
        await player.addToExpansion({
          cards: player.getCards("h"),
          source: player,
          animate: "give",
          gaintag: ["olsblucun"]
        });
      } else {
        const cards2 = discard.randomGets(game.roundNumber);
        if (cards2.length) {
          await player.gain({ cards: cards2, animate: "gain2" });
        } else {
          player.popup("\u676F\u5177");
        }
      }
      await player.recover();
    },
    ai: { combo: "olsblucun" }
  },
  //OL界伏皇后
  olqiuyuan: {
    inherit: "qiuyuan",
    filter(event, player) {
      const { card } = event;
      return (card.name == "sha" || get.type(card) == "trick" && get.tag(card, "damage") && get.type(card) != "delay") && game.hasPlayer((current) => {
        return current != player && !event.targets.includes(current) && lib.filter.targetEnabled(card, event.player, current);
      });
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const { card } = trigger;
      const name2 = get.name(card), type = get.type2(card);
      const result = await target.chooseToGive(
        (card2, player2) => {
          const name3 = get.name(card2, player2);
          return name3 != get.event().namex && get.type2(name3) == get.event().type;
        },
        `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u4E0D\u4E3A\u3010${get.translation(name2)}\u3011\u7684${get.translation(type)}\u724C\uFF0C\u6216\u6210\u4E3A${get.translation(card)}\u7684\u989D\u5916\u76EE\u6807`,
        player
      ).set("ai", (card2) => {
        const { player: player2, target: target2 } = get.event();
        return Math.sign(Math.sign(get.attitude(player2, target2)) - 0.5) * get.value(card2);
      }).set("namex", name2).set("type", type).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        trigger.getParent().targets.push(target);
        trigger.getParent().triggeredTargets2.push(target);
        game.log(target, "\u6210\u4E3A\u4E86", card, "\u7684\u989D\u5916\u76EE\u6807");
      }
    }
  },
  //OL界郭淮
  oljingce: {
    audio: 2,
    inherit: "rejingce",
    trigger: { global: "phaseUseEnd" },
    group: "oljingce_add",
    subSkill: {
      add: {
        trigger: { player: "loseEnd" },
        silent: true,
        firstDo: true,
        filter(event, player) {
          if (_status.currentPhase !== player) {
            return false;
          }
          if (event.getParent().name != "useCard") {
            return false;
          }
          const list = player.getStorage("oljingce_effect");
          return event.cards.some((card) => !list.includes(get.suit(card, player)));
        },
        async content(event, trigger, player) {
          const effect = "oljingce_effect";
          player.addTempSkill(effect);
          player.markAuto(
            effect,
            trigger.cards.map((card) => get.suit(card, player))
          );
          player.storage[effect].sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
          player.addTip(effect, get.translation(effect) + player.getStorage(effect).reduce((str, suit) => str + get.translation(suit), ""));
        }
      },
      effect: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        intro: { content: "\u5F53\u524D\u5DF2\u4F7F\u7528\u82B1\u8272\uFF1A$" },
        mod: {
          maxHandcard(player, num) {
            return num + player.getStorage("oljingce_effect").length;
          }
        }
      }
    }
  },
  //OL谋张绣
  olsbchoulie: {
    audio: 2,
    trigger: { player: "phaseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        return player2.countDiscardableCards(player2, "he") * get.effect(target, { name: "sha" }, player2);
      }).forResult();
    },
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    async content(event, trigger, player) {
      const { targets } = event;
      player.awakenSkill(event.name);
      player.addTempSkill(["olsbchoulie_buff", "olsbchoulie_excluded"]);
      player.markAuto("olsbchoulie_buff", targets);
    },
    subSkill: {
      buff: {
        audio: "olsbchoulie",
        charlotte: true,
        onremove: true,
        trigger: { player: "phaseAnyBegin" },
        getIndex(event, player) {
          const storage = player.getStorage("olsbchoulie_buff");
          const vcard = new lib.element.VCard({ name: "sha", isCard: true });
          return storage.filter((current) => player.canUse(vcard, current, false)).sortBySeat();
        },
        filter(event, player) {
          return player.hasCard((card) => {
            if (get.position(card) === "h" && _status.connectMode) {
              return true;
            }
            return lib.filter.cardDiscardable(card, player);
          }, "he");
        },
        async cost(event, trigger, player) {
          const target = event.indexedData;
          const list = [event.skill, target];
          event.result = await player.chooseToDiscard("he", "chooseonly").set("prompt", get.prompt2(...list)).set("prompt2", `\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u5BF9${get.translation(target)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u5F53\u524D\u4E3A${get.translation(trigger.name)}\uFF09`).set("ai", (card) => {
            const player2 = get.player(), target2 = get.event().getParent().indexedData;
            const vcard = new lib.element.VCard({ name: "sha", isCard: true });
            if (get.effect(target2, vcard, player2, player2) > 0) {
              return 7 - get.value(card);
            }
            return 0;
          }).set("logSkill", list).forResult();
        },
        popup: false,
        async content(event, trigger, player) {
          const target = event.indexedData;
          await player.discard(event.cards);
          const vcard = new lib.element.VCard({ name: "sha", isCard: true });
          if (player.canUse(vcard, target, false)) {
            await player.useCard(vcard, target, false);
          }
        }
      },
      excluded: {
        charlotte: true,
        trigger: { global: "useCardToTargeted" },
        filter(event, player) {
          return event.getParent(2).name == "olsbchoulie_buff" && player.getStorage("olsbchoulie_buff").includes(event.target);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const { target } = trigger;
          const result = await target.chooseToDiscard(`\u4EC7\u730E\uFF1A\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\u6216\u6B66\u5668\u724C\uFF0C\u4EE4${get.translation(trigger.card)}\u5BF9\u4F60\u65E0\u6548`, "he").set("filterCard", (card) => {
            return get.type(card) == "basic" || get.subtypes(card).includes("equip1");
          }).set("ai", (card) => {
            const player2 = get.player(), trigger2 = get.event().getTrigger();
            return -get.effect(player2, trigger2.card, trigger2.player, player2) - get.value(card);
          }).forResult();
          if (result == null ? void 0 : result.bool) {
            trigger.excluded.add(target);
            game.log(trigger.card, "\u5BF9", target, "\u65E0\u6548");
            await game.delayx();
          }
        }
      }
    }
  },
  olsbzhuijiao: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      const evtx = get.info("dcjianying").getLastUsed(player, event);
      if (!evtx) {
        return false;
      }
      return !player.hasHistory("sourceDamage", (evt) => evt.card == evtx.card);
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
      trigger.baseDamage++;
      player.addTempSkill("olsbzhuijiao_debuff");
      trigger.olsbzhuijiao = true;
    },
    subSkill: {
      debuff: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          if (!event.olsbzhuijiao) {
            return false;
          }
          return !player.hasHistory("sourceDamage", (evt) => evt.card == event.card);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.chooseToDiscard("he", true);
        }
      }
    }
  },
  //OL谋赵云
  olsbnilan: {
    audio: 2,
    trigger: { source: "damageSource" },
    filter(event, player) {
      var _a;
      return !((_a = event.getParent().name) == null ? void 0 : _a.startsWith("olsbnilan"));
    },
    async cost(event, trigger, player) {
      var _a;
      const result = await player.chooseButton([
        get.prompt(event.skill),
        [
          [
            ["discard", "\u5F03\u7F6E\u6240\u6709\u624B\u724C"],
            ["draw", "\u6478\u4E24\u5F20\u724C"]
          ],
          "textbutton"
        ]
      ]).set("filterButton", (button) => {
        if (button.link == "discard") {
          const player2 = get.player();
          return player2.countCards("h") && !player2.hasCard((card) => !lib.filter.cardDiscardable(card, player2, "olsbnilan"), "h");
        }
        return true;
      }).set("ai", (button) => {
        const player2 = get.player();
        const { link } = button;
        if (link == "discard") {
          return player2.countCards("h") < 4 && game.hasPlayer((current) => current != player2 && get.damageEffect(current, player2, player2) > 0) && player2.countCards("h", "sha");
        }
        if (link == "draw") {
          return 1;
        }
        return 0;
      }).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        cost_data: (_a = result == null ? void 0 : result.links) == null ? void 0 : _a[0]
      };
    },
    choice: {
      async discard(player) {
        var _a;
        const cards2 = player.getCards("h");
        if (cards2.length) {
          await player.discard(cards2);
          if (cards2.some((card) => get.name(card) == "sha")) {
            const result = await player.chooseTarget("\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", lib.filter.notMe).set("ai", (target) => {
              const player2 = get.player();
              return get.damageEffect(target, player2, player2);
            }).forResult();
            if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
              player.line(result.targets);
              await result.targets[0].damage();
            }
          }
        }
      },
      async draw(player) {
        await player.draw(2);
      }
    },
    async content(event, trigger, player) {
      const { cost_data } = event;
      player.addSkill("olsbnilan_buff");
      if (cost_data == "discard") {
        player.markAuto("olsbnilan_buff", ["draw"]);
        await lib.skill.olsbnilan.choice.discard(player);
      } else {
        player.markAuto("olsbnilan_buff", ["discard"]);
        await lib.skill.olsbnilan.choice.draw(player);
      }
    },
    subSkill: {
      buff: {
        audio: "olsbnilan",
        charlotte: true,
        onremove: true,
        trigger: { player: "damageEnd" },
        prompt2(event, player) {
          const list = player.getStorage("olsbnilan_buff").toUniqued();
          return `\u4F60\u53EF\u4EE5${list.length > 0 ? "\u4F9D\u6B21" : ""}\u6267\u884C\uFF1A<br>${list.map((type) => {
            if (type == "draw") {
              return "\u6478\u4E24\u5F20\u724C";
            }
            return "\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u82E5\u5176\u4E2D\u6709\u3010\u6740\u3011\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3";
          }).join("\uFF1B<br>")}\u3002`;
        },
        async content(event, trigger, player) {
          const list = player.getStorage(event.name);
          player.removeSkill(event.name);
          for (const i of list) {
            await lib.skill.olsbnilan.choice[i](player);
          }
        }
      }
    }
  },
  olsbjueya: {
    audio: 2,
    enable: "chooseToUse",
    // "chooseToRespond", // 没有打出喵
    hiddenCard(player, name2) {
      return get.type(name2) == "basic" && !player.countCards("h") && !player.getStorage("olsbjueya").includes(name2);
    },
    marktext: "\u5D16",
    onremove: true,
    intro: { content: "\u5DF2\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7$" },
    filter(event, player) {
      if (event.type == "wuxie" || player.countCards("h")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[0] != "basic" || player.getStorage("olsbjueya").includes(info[2])) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (info[0] != "basic" || player.getStorage("olsbjueya").includes(info[2])) {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        return ui.create.dialog("\u7EDD\u5D16", [list, "vcard"], "hidden");
      },
      check(button) {
        if (get.event().getParent().type != "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
      },
      backup(links, player) {
        return {
          audio: "olsbjueya",
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          viewAs: { name: links[0][2], nature: links[0][3], isCard: true },
          async precontent(event, trigger, player2) {
            player2.markAuto("olsbjueya", event.result.card.name);
          }
        };
      },
      prompt(links, player) {
        return "\u9009\u62E9\u3010" + get.translation(links[0][2]) + "\u3011\u7684\u76EE\u6807";
      }
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg == "respond") {
          return false;
        }
        const name2 = tag == "respondSha" ? "sha" : "shan";
        return get.info("olsbjueya").hiddenCard(player, name2);
      },
      order: 2,
      result: {
        player(player) {
          if (get.event().dying) {
            return get.attitude(player, get.event().dying);
          }
          return 1;
        }
      }
    },
    subSkill: { backup: {} }
  },
  //OL谋张飞
  olsbjingxian: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (!player.countCards("he", (card) => get.type(card) != "basic")) {
        return false;
      }
      return game.hasPlayer((target) => {
        if (target.hasSkill("olsbjingxian_used")) {
          return false;
        }
        return player != target;
      });
    },
    filterTarget(card, player, target) {
      if (target.hasSkill("olsbjingxian_used")) {
        return false;
      }
      return player != target;
    },
    filterCard(card) {
      return get.type(card) != "basic";
    },
    selectCard: [1, 2],
    position: "he",
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards: cards2, targets } = event;
      const target = targets[0];
      player.give(cards2, target);
      if (event.cards.length != 2) {
        const result = await target.chooseButton(
          [
            "\u8BF7\u9009\u62E9\u4E00\u9879",
            [
              [
                ["draw", `\u4F60\u4E0E${get.translation(player)}\u5404\u6478\u4E00\u5F20\u724C`],
                ["gain", `\u4EE4${get.translation(player)}\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011`]
              ],
              "textbutton"
            ]
          ],
          true
        ).forResult();
        for (const i of result.links) {
          if (i == "draw") {
            await game.asyncDraw([player, target]);
          } else if (i == "gain") {
            const card = get.cardPile(function(card2) {
              return card2.name == "sha";
            });
            if (card) {
              await player.gain(card, "draw");
            } else {
              player.chat("\u4E0D\u662F\u54E5\u4EEC\uFF0C\u6740\u5462");
            }
          }
        }
      } else {
        await game.asyncDraw([player, target]);
        const card = get.cardPile(function(card2) {
          return card2.name == "sha";
        });
        if (card) {
          await player.gain(card, "draw");
        } else {
          player.chat("\u4E0D\u662F\u54E5\u4EEC\uFF0C\u6740\u5462");
        }
      }
      target.addTempSkill("olsbjingxian_used");
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  olsbxieyong: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      player.addSkill(["olsbxieyong_jiu", "olsbxieyong_buff"]);
      player.markAuto("olsbxieyong_jiu", event.targets);
      if (!player.storage.jiu) {
        player.storage.jiu = 0;
      }
      player.storage.jiu += 1;
      game.broadcastAll(function(player2) {
        player2.addSkill("jiu");
        if (!player2.node.jiu && lib.config.jiu_effect) {
          player2.node.jiu = ui.create.div(".playerjiu", player2.node.avatar);
          player2.node.jiu2 = ui.create.div(".playerjiu", player2.node.avatar2);
        }
      }, player);
    },
    subSkill: {
      jiu: {
        charlotte: true,
        silent: true,
        trigger: {
          global: ["phaseAfter", "die"]
        },
        filter(event, player) {
          return player.getStorage("olsbxieyong_jiu").includes(event.player);
        },
        async content(event, trigger, player) {
          game.broadcastAll(function(player2) {
            player2.removeSkill(["olsbxieyong_jiu", "olsbxieyong_buff"]);
            player2.removeSkill("jiu");
          }, player);
          game.addVideo("jiuNode", player, false);
        },
        ai: {
          jiuSustain: true
        },
        onremove: true,
        intro: {
          content: "\u5DF2\u9009\u62E9$"
        }
      },
      buff: {
        charlotte: true,
        trigger: {
          global: "useCardAfter"
        },
        filter(event, player) {
          var _a;
          if (!player.getStorage("olsbxieyong_jiu").includes(event.player)) {
            return false;
          }
          return !((_a = event.targets) == null ? void 0 : _a.includes(event.player));
        },
        direct: true,
        clearTime: true,
        async content(event, trigger, player) {
          const target = trigger.player;
          const next = player.chooseToUse();
          next.set("prompt", `\u72ED\u52C7\uFF1A\u662F\u5426\u5BF9${get.translation(target)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F`);
          next.set("targetx", target);
          next.set("filterCard", function(card) {
            return get.name(card) == "sha";
          });
          next.set("filterTarget", function(card, player2, target2) {
            const evt = get.event();
            return evt.targetx == target2 && lib.filter.filterTarget.apply(this, arguments);
          });
          next.set("oncard", () => {
            const evt = get.event();
            const { targets } = evt;
            for (const target2 of targets) {
              target2.addTempSkill("qinggang2");
              target2.storage.qinggang2.add(evt.card);
              target2.markSkill("qinggang2");
            }
          });
          next.set("addCount", false);
          next.set("logSkill", event.name);
          await next;
        }
      }
    }
  },
  //OL界廖化
  oldangxian: {
    audio: 2,
    audioname2: { guansuo: "dangxian_guansuo" },
    trigger: { player: "phaseBegin" },
    forced: true,
    async content(event, trigger, player) {
      player.addSkill(`${event.name}_effect`);
      trigger.phaseList.splice(trigger.num, 0, `phaseUse|${event.name}`);
    },
    subSkill: {
      effect: {
        mod: {
          targetInRange(card) {
            var _a;
            if (((_a = card.cards) != null ? _a : []).length === 1) {
              const card2 = card.cards[0];
              if (get.itemtype(card2) === "card" && card2.hasGaintag("oldangxian")) {
                return true;
              }
            }
          }
        },
        charlotte: true,
        audio: "oldangxian",
        audioname2: { guansuo: "dangxian_guansuo" },
        trigger: { player: ["phaseUseBegin", "phaseUseEnd"] },
        filter(event, player, name2) {
          if (event._extraPhaseReason !== "oldangxian") {
            return false;
          }
          return name2.endsWith("Begin") || event.oldangxian_draw && !player.hasHistory("sourceDamage", (evt) => evt.getParent(event.name) === event);
        },
        async cost(event, trigger, player) {
          if (event.triggername.endsWith("Begin")) {
            event.result = await player.chooseBool("\u5F53\u5148\uFF1A\u662F\u5426\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF1F").set("prompt2", '<div class="text center">\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672A\u4E8E\u6B64\u9636\u6BB5\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u5BF9\u81EA\u5DF1\u9020\u62101\u70B9\u4F24\u5BB3</div>').set(
              "choice",
              get.cardPile((card) => card.name === "sha" && player.hasUseTarget(card, false))
            ).forResult();
          } else {
            event.result = { bool: true };
          }
        },
        async content(event, trigger, player) {
          if (event.triggername.endsWith("Begin")) {
            trigger.set("oldangxian_draw", true);
            const card = get.cardPile({ name: "sha" });
            if (card) {
              await player.gain(card, "draw").gaintag.add("oldangxian");
            }
          } else {
            await player.damage();
          }
        }
      }
    }
  },
  olfuli: {
    limited: true,
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      return event.type === "dying" && player == event.dying;
    },
    skillAnimation: true,
    animationColor: "soil",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const sum = game.countGroup();
      await player.recoverTo(sum);
      await player.drawTo(sum);
      const maxDamage = player.getAllHistory("sourceDamage").reduce((num, evt) => num + evt.num, 0);
      if (maxDamage < sum) {
        await player.turnOver();
      }
    },
    ai: {
      save: true,
      skillTagFilter(player, arg, target) {
        return player == target && player.storage.olfuli != true;
      },
      result: {
        player: 10
      },
      threaten(player, target) {
        if (!target.storage.olfuli) {
          return 0.9;
        }
      }
    }
  },
  //OL谋黄月英
  olsblixian: {
    audio: 2,
    trigger: {
      player: ["damageEnd", "phaseZhunbeiBegin", "phaseJieshuBegin"]
    },
    filter(event, player) {
      if (!player.countCards("hes")) {
        return false;
      }
      if (event.name == "damage") {
        return event.num;
      }
      return player.getStorage("olsblixian_triggers").includes(event.name);
    },
    async cost(event, trigger, player) {
      var _a;
      const list = ["wuzhong", ...player.getStorage("olsblixian_names")].map((name2) => ["", "", name2]);
      if (!list.length) {
        return;
      }
      const result = await player.chooseButton([get.prompt2(event.skill), [list, "vcard"]]).set("viewAs", (button, cards2) => get.autoViewAs({ name: button.link[2] }, cards2 ? cards2 : "unsure")).set("filterButton", (button) => {
        const player2 = get.player();
        const cards2 = player2.getCards("hes");
        return cards2.some((card) => player2.hasUseTarget(get.event().viewAs(button, [card]), true, false));
      }).set("ai", (button) => get.player().getUseValue(get.event().viewAs(button))).forResult();
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        event.result = {
          bool: true,
          cost_data: result.links[0][2]
        };
      }
    },
    async content(event, trigger, player) {
      const name2 = event.cost_data;
      game.broadcastAll((name3) => {
        lib.skill.olsblixian_backup.viewAs = { name: name3 };
      }, name2);
      await player.chooseToUse(true).set("openskilldialog", `\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C\u3010${get.translation(name2)}\u3011\u4F7F\u7528`).set("norestore", true).set("_backupevent", `${event.name}_backup`).set("custom", {
        add: {},
        replace: { window() {
        } }
      }).backup(`${event.name}_backup`).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("addCount", false);
    },
    group: ["olsblixian_addTrigger"],
    subSkill: {
      addTrigger: {
        audio: "olsblixian",
        forced: true,
        locked: false,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return event.skill == "olsblixian_backup" && !player.getStorage("olsblixian_triggers").includes("phaseJieshu") && player.getAllHistory("useCard", (evt) => evt.skill == event.skill).map((evt) => evt.card.name).unique().length >= 3;
        },
        async content(event, trigger, player) {
          player.markAuto("olsblixian_triggers", "phaseJieshu");
          game.log(player, "\u7684", "#g\u3010\u7406\u8D24\u3011", "\u4E8E", "#y\u7ED3\u675F\u9636\u6BB5", "\u4E5F\u53EF\u53D1\u52A8");
        }
      },
      backup: {
        log: false,
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        position: "hes",
        check(card) {
          return 7 - get.value(card);
        }
      }
    }
  },
  olsbbingcai: {
    audio: 2,
    trigger: {
      global: "useCard"
    },
    filter(event, player) {
      if (!player.countCards("he")) {
        return false;
      }
      return game.getGlobalHistory("everything", (evt) => evt.name === "useCard" && get.type(evt.card) === "basic").indexOf(event) === 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard("he").set("prompt", get.prompt(event.name.slice(0, -5))).set("prompt2", "\u4F60\u53EF\u91CD\u94F8\u4E00\u5F20\u724C\u3002\u82E5\u91CD\u94F8\u724C\u4E3A" + (get.tag(trigger.card, "damage") ? "" : "\u975E") + "\u4F24\u5BB3\u7C7B\uFF0C\u5219" + get.translation(trigger.card) + "\u5BF9\u76F8\u540C\u76EE\u6807\u518D\u7ED3\u7B97\u4E00\u6B21\u3002").set("ai", (card) => {
        const eff = get.event().eff;
        if (get.tag(card, "damage") === Boolean(eff[0])) {
          return 6 - get.value(card) + eff[1];
        }
        return 6 - get.value(card);
      }).set("eff", [
        Boolean(get.tag(trigger.card, "damage")),
        trigger.targets.reduce((acc, target) => {
          if (trigger.card.name === "tao" && target.getDamagedHp() < 2) {
            return acc;
          }
          return acc + get.effect(target, trigger.card, trigger.player, player);
        }, 0)
      ]).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      await player.recast(event.cards);
      const card = event.cards[0];
      if (Boolean(get.tag(card, "damage")) === Boolean(get.tag(trigger.card, "damage"))) {
        trigger.effectCount++;
        if ((get.mode() !== "identity" || player.identity !== "nei") && trigger.targets.reduce((acc, target) => {
          if (trigger.card.name === "tao" && target.getDamagedHp() < 2) {
            return acc;
          }
          return acc + get.effect(target, trigger.card, trigger.player, player);
        }, 0) > 6) {
          player.addExpose(0.16);
        }
      }
      if (get.type2(card, player) == "trick" && player.getStorage("olsblixian_names").length < 3) {
        const list = ["shunshou", "guohe", "tiesuo"].removeArray(player.getStorage("olsblixian_names")).map((i) => ["trick", "", i]);
        let result;
        list.length == 1 ? result = { bool: true, links: list } : result = await player.chooseButton([`\u5E76\u624D\uFF1A\u4E3A\u3010\u7406\u8D24\u3011\u6DFB\u52A0\u4E00\u4E2A\u724C\u540D`, [list, "vcard"]], true).set("ai", (button) => get.player().getUseValue(get.autoViewAs({ name: button.link[2] }))).forResult();
        if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
          const name2 = result.links[0][2];
          player.markAuto("olsblixian_names", name2);
          game.log(player, "\u7684", "#g\u3010\u7406\u8D24\u3011", "\u589E\u52A0\u724C\u540D", "#y" + get.translation(name2));
          if (player.getStorage("olsblixian_names").length >= 3) {
            player.markAuto("olsblixian_triggers", "phaseZhunbei");
            game.log(player, "\u7684", "#g\u3010\u7406\u8D24\u3011", "\u4E8E", "#y\u51C6\u5907\u9636\u6BB5", "\u4E5F\u53EF\u53D1\u52A8");
          }
        }
      }
    }
  },
  old_olsblixian: {
    mod: {
      cardEnabled(card, player, result) {
        const evt = get.event();
        if (get.itemtype(card) == "vcard" && Array.isArray(card.cards)) {
          if (card.cards.some((c) => c.hasGaintag("old_olsblixian")) && !["old_olsblixian_sha", "old_olsblixian_shan"].includes(evt.skill)) {
            return false;
          }
        }
        if (card.hasGaintag("old_olsblixian") && !["old_olsblixian_sha", "old_olsblixian_shan"].includes(evt.skill)) {
          return false;
        }
      }
    },
    group: ["old_olsblixian_gain", "old_olsblixian_sha", "old_olsblixian_shan"],
    subSkill: {
      gain: {
        audio: "old_olsblixian",
        trigger: {
          global: "phaseJieshuBegin"
        },
        forced: true,
        filter(event, player) {
          const gain = [];
          game.getGlobalHistory("useCard").forEach((evt) => {
            if (get.type2(evt.card) != "trick" || get.position(evt.card) != "d") {
              return false;
            }
            if (!evt.targets || !evt.targets.includes(player)) {
              return false;
            }
            gain.addArray(evt.cards);
          });
          return gain.length;
        },
        async content(event, trigger, player) {
          const gain = [];
          game.getGlobalHistory("useCard").forEach((evt) => {
            if (get.type2(evt.card) != "trick" || get.position(evt.card) != "d") {
              return false;
            }
            if (!evt.targets || !evt.targets.includes(player)) {
              return false;
            }
            gain.addArray(evt.cards);
          });
          await player.gain(gain, "draw").gaintag.add("old_olsblixian");
        }
      },
      sha: {
        audio: "old_olsblixian",
        enable: ["chooseToUse", "chooseToRespond"],
        filterCard(card) {
          return card.hasGaintag("old_olsblixian");
        },
        viewAs: {
          name: "sha"
        },
        viewAsFilter(player) {
          if (!player.countCards("hs", lib.skill["old_olsblixian_sha"].filterCard)) {
            return false;
          }
        },
        position: "hs",
        prompt: "\u5C06\u4E00\u5F20\u201C\u7406\u8D24\u201D\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
        check() {
          return 1;
        },
        ai: {
          respondSha: true,
          skillTagFilter(player) {
            if (!player.countCards("hs", lib.skill["old_olsblixian_sha"].filterCard)) {
              return false;
            }
          },
          order() {
            return get.order({ name: "sha" }) - 0.1;
          }
        }
      },
      shan: {
        audio: "old_olsblixian",
        enable: ["chooseToRespond", "chooseToUse"],
        filterCard(card) {
          return card.hasGaintag("old_olsblixian");
        },
        viewAs: {
          name: "shan"
        },
        prompt: "\u5C06\u4E00\u5F20\u201C\u7406\u8D24\u201D\u724C\u5F53\u95EA\u6253\u51FA",
        check() {
          return 1;
        },
        viewAsFilter(player) {
          if (!player.countCards("hs", lib.skill["old_olsblixian_sha"].filterCard)) {
            return false;
          }
        },
        position: "hs",
        ai: {
          respondShan: true,
          skillTagFilter(player) {
            if (!player.countCards("hs", lib.skill["old_olsblixian_sha"].filterCard)) {
              return false;
            }
          }
        }
      }
    }
  },
  //OL谋沮授
  olsbguliang: {
    audio: 2,
    trigger: { target: "useCardToPlayer" },
    filter(event, player) {
      return event.player != player;
    },
    usable: 1,
    check(event, player) {
      return get.effect(player, event.card, event.player, player) < 0;
    },
    async content(event, trigger, player) {
      trigger.getParent().excluded.add(player);
      player.addTempSkill("olsbguliang_debuff");
      player.markAuto("olsbguliang_debuff", trigger.player);
    },
    subSkill: {
      debuff: {
        charlotte: true,
        onremove: true,
        trigger: { target: "useCardToPlayer" },
        silent: true,
        filter(event, player) {
          return player.getStorage("olsbguliang_debuff").includes(event.player);
        },
        async content(event, trigger, player) {
          trigger.getParent().directHit.add(player);
        }
      }
    }
  },
  olsbxutu: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    marktext: "\u8D44",
    mark: true,
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      const cards2 = get.cards(3);
      const next = player.addToExpansion(cards2, player, "giveAuto");
      next.gaintag.add(event.name);
      await next;
    },
    group: ["olsbxutu_exchange"],
    subSkill: {
      exchange: {
        audio: "olsbxutu",
        trigger: { global: "phaseJieshuBegin" },
        filter(event, player) {
          return get.discarded().someInD("d") && player.countExpansions("olsbxutu");
        },
        async cost(event, trigger, player) {
          const cards2 = player.getExpansions("olsbxutu");
          const discardPile = get.discarded().filterInD("d");
          const dialog = ["\u5F90\u56FE\uFF1A\u9009\u62E9\u8981\u4EA4\u6362\u7684\u724C", '<div class="text center">\u201C\u8D44\u201D</div>', cards2, '<div class="text center">\u5F03\u724C\u5806</div>', discardPile];
          const result = await player.chooseButton(dialog, 2).set("filterButton", (button) => {
            if (ui.selected.buttons.length) {
              return get.position(button.link) != get.position(ui.selected.buttons[0].link);
            }
            return true;
          }).set("cards1", cards2).set("cards2", discardPile).set("ai", (button) => {
            get.player();
            const { link } = button;
            let cards1 = get.event().cards1.slice(0), cards22 = get.event().cards2.slice(0);
            if (!ui.selected.buttons.length) {
              if (!cards22.includes(link)) {
                return 0;
              }
              cards22.remove(link);
              const suits = cards1.filter((card) => get.suit(card) == get.suit(link));
              const numbers = cards1.filter((card) => get.number(card) == get.number(link));
              if (suits.length > 2 || numbers.length > 2) {
                return 20 + get.value(link);
              }
              return get.value(link);
            }
            cards1.push(ui.selected.buttons[0].link);
            cards1.remove(link);
            const bool = cards1.every((card) => get.suit(card) == get.suit(cards1[0])) || cards1.every((card) => get.number(card) == get.number(cards1[0]));
            if (bool) {
              return 20 - get.value(link);
            }
            return get.value(ui.selected.buttons[0].link) - get.value(link);
          }).forResult();
          event.result = {
            bool: result.bool,
            cost_data: result.links
          };
        },
        async content(event, trigger, player) {
          var _a;
          const { cost_data } = event;
          const cards2 = cost_data;
          if (get.position(cards2[0]) != "x") {
            cards2.reverse();
          }
          const next = player.addToExpansion(cards2[1], player, "giveAuto");
          next.gaintag.add("olsbxutu");
          await next;
          await player.loseToDiscardpile(cards2[0]);
          const expansion = player.getExpansions("olsbxutu");
          if (!expansion.length) {
            return;
          }
          const bool = expansion.every((card) => get.suit(card) == get.suit(expansion[0])) || expansion.every((card) => get.number(card) == get.number(expansion[0]));
          if (!bool) {
            return;
          }
          const result = await player.chooseTarget(true).set("prompt", `\u5C06${get.translation(expansion)}\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272`).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
            await result.targets[0].gain(expansion, "draw");
            const num = 3 - player.countExpansions("olsbxutu");
            if (num > 0) {
              const next2 = player.addToExpansion(get.cards(num), player, "giveAuto");
              next2.gaintag.add("olsbxutu");
              await next2;
            }
          }
        }
      }
    }
  },
  //OL谋公孙
  olsbjiaodi: {
    audio: 3,
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      return event.card.name === "sha" && event.isFirstTarget && event.targets.length === 1;
    },
    forced: true,
    logTarget: "target",
    async content(event, trigger, player) {
      var _a;
      const { target } = trigger, num = target.getAttackRange() - player.getAttackRange();
      if (num <= 0) {
        trigger.getParent().baseDamage++;
        await player.gainPlayerCard(target, "h", true);
      }
      if (num >= 0) {
        await player.discardPlayerCard(target, "hej", true);
        const evt = trigger.getParent();
        if (game.hasPlayer((target2) => {
          return !evt.targets.includes(target2) && lib.filter.targetEnabled2(evt.card, player, target2) && lib.filter.targetInRange(evt.card, player, target2);
        })) {
          const result = await player.chooseTarget(
            (card, player2, target2) => {
              const { evt: evt2 } = get.event();
              return !evt2.targets.includes(target2) && lib.filter.targetEnabled2(evt2.card, player2, target2) && lib.filter.targetInRange(evt2.card, player2, target2);
            },
            get.translation(event.name) + "\uFF1A\u4E3A" + get.translation(trigger.card) + "\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807",
            true
          ).set("evt", evt).set("ai", (target2) => {
            const player2 = get.player(), { evt: evt2 } = get.event();
            return get.effect(target2, evt2.card, evt2.player, player2);
          }).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
            const { targets } = result;
            player.line(targets, "yellow");
            trigger.targets.addArray(targets);
            trigger.getParent().triggeredTargets1.addArray(targets);
            game.log(targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
          }
        }
      }
    },
    mod: { attackRange: (player) => player.getHp() }
  },
  olsbbaojing: {
    audio: 3,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => target !== player);
    },
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      let { index } = await player.chooseControl(" +1 ", "-1").set("ai", () => {
        const player2 = get.player(), { target: target2 } = get.event().getParent();
        return get.attitude(player2, target2) > 0 ? 0 : 1;
      }).set("prompt", "\u4EE4" + get.translation(target) + "\u7684\u653B\u51FB\u8303\u56F4+1\u6216-1").forResult();
      if (typeof index === "number") {
        index = Math.sign(0.5 - index);
        player.popup((index > 0 ? "+" : "") + index);
        target.addSkill("olsbbaojing_effect");
        if (!target.storage["olsbbaojing_effect"][player.playerid]) {
          target.storage["olsbbaojing_effect"][player.playerid] = 0;
        }
        target.storage["olsbbaojing_effect"][player.playerid] += index;
        target.markSkill("olsbbaojing_effect");
      }
    },
    ai: {
      order: 10,
      result: {
        player(player, target) {
          if (get.attitude(player, target) < 0) {
            return 1 / (target.getAttackRange() + 1);
          }
          return target.getAttackRange();
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        init: (player, skill) => player.storage[skill] = player.storage[skill] || {},
        onremove: true,
        intro: {
          markcount(storage = {}) {
            const num = Object.keys(storage).reduce((sum, i) => sum + storage[i], 0);
            if (!num) {
              return num;
            }
            return (num > 0 ? "+" : "") + num.toString();
          },
          content(storage = {}) {
            const num = Object.keys(storage).reduce((sum, i) => sum + storage[i], 0);
            if (!num) {
              return "\u653B\u51FB\u8303\u56F4\u65E0\u53D8\u5316";
            }
            return "\u653B\u51FB\u8303\u56F4" + (num > 0 ? "+" : "") + num;
          }
        },
        mod: {
          attackRange(player, num) {
            const storage = player.storage["olsbbaojing_effect"] || {};
            const numx = Object.keys(storage).reduce((sum2, i) => sum2 + storage[i], 0);
            if (!numx) {
              return;
            }
            const sum = num + numx;
            if (numx > 0 || sum >= 1) {
              return sum;
            }
          }
        },
        trigger: { global: "phaseUseBegin" },
        filter(event, player) {
          var _a, _b;
          return (_b = (_a = player.storage) == null ? void 0 : _a["olsbbaojing_effect"]) == null ? void 0 : _b[event.player.playerid];
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const target = trigger.player;
          delete player.storage[event.name][target.playerid];
          player[Object.keys(player.storage[event.name]).length ? "markSkill" : "removeSkill"](event.name);
        }
      }
    }
  },
  //谋邓艾
  olsbjigu: {
    audio: 2,
    trigger: { global: ["cardsDiscardAfter", "phaseBegin"] },
    filter(event, player) {
      var _a;
      const num1 = player.maxHp, num2 = player.countExpansions("olsbjigu");
      if (event.name == "cardsDiscard") {
        if (num2 >= num1) {
          return false;
        }
        if (!event.cards.filterInD("d").some((card) => get.suit(card) != "heart")) {
          return false;
        }
        const evtx = event.getParent();
        if (evtx.name !== "orderingDiscard") {
          return false;
        }
        const evt2 = evtx.relatedEvent || evtx.getParent();
        return evt2.name == "useCard" && evt2.player != ((_a = event.getParent("phaseUse")) == null ? void 0 : _a.player);
      }
      return event.player.maxHp == num1 && num2 && player.countCards("h");
    },
    locked: true,
    async cost(event, trigger, player) {
      if (trigger.name == "cardsDiscard") {
        event.result = {
          bool: true
        };
      } else {
        const next = player.chooseToMove("\u79EF\u8C37\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u8C37\u201D\u548C\u624B\u724C\uFF1F");
        next.set("list", [
          [get.translation(player) + "\uFF08\u4F60\uFF09\u7684\u201C\u8C37\u201D", player.getExpansions("olsbjigu")],
          ["\u624B\u724C\u533A", player.getCards("h")]
        ]);
        next.set("filterMove", (from, to) => {
          return typeof to != "number";
        });
        next.set("processAI", (list) => {
          let player2 = get.player(), cards2 = list[0][1].concat(list[1][1]).sort((a, b) => get.useful(a) - get.useful(b)), cards22 = cards2.splice(0, player2.getExpansions("olsbjigu").length);
          return [cards22, cards2];
        });
        const { bool, moved } = await next.forResult();
        event.result = {
          bool,
          cost_data: moved
        };
      }
    },
    async content(event, trigger, player) {
      if (trigger.name == "cardsDiscard") {
        const cards2 = trigger.cards.filter((card) => get.position(card, true) == "d" && get.suit(card) != "heart");
        const next = player.addToExpansion(cards2, "gain2");
        next.gaintag.add(event.name);
        await next;
      } else {
        const { cost_data: moved } = event;
        const pushs = moved[0], gains = moved[1];
        pushs.removeArray(player.getExpansions(event.name));
        gains.removeArray(player.getCards("h"));
        if (!pushs.length || pushs.length != gains.length) {
          return;
        }
        const next = player.addToExpansion(pushs);
        next.gaintag.add(event.name);
        await next;
        await player.gain(gains, "draw");
      }
    },
    marktext: "\u8C37",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    }
  },
  olsbjiewan: {
    audio: 2,
    trigger: { global: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    filter(event, player) {
      const num1 = player.maxHp, num2 = player.countExpansions("olsbjigu");
      if (event.name == "phaseZhunbei") {
        if (!num1 && num2 < 1) {
          return false;
        }
        return player.countCards("hs", (card) => player.hasUseTarget(get.autoViewAs({ name: "shunshou", storage: { olsbjiewan: true } }, [card]), false, false));
      }
      return player.countCards("h") == num2 && !player.isMaxMaxHp(true);
    },
    async cost(event, trigger, player) {
      if (trigger.name == "phaseJieshu") {
        event.result = {
          bool: true
        };
      } else {
        const next = player.chooseButton([
          "\u89E3\u8155\uFF1A\u662F\u5426\u9009\u62E9\u4E00\u9879\u6267\u884C\uFF1F",
          [
            [
              ["lose", "\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650"],
              ["discard", "\u79FB\u53BB\u4E24\u5F20\u201C\u8C37\u201D"]
            ],
            "textbutton"
          ]
        ]);
        next.set("filterButton", (button) => {
          const { link } = button, player2 = get.player();
          return link == "lose" && player2.maxHp > 0 || link == "discard" && player2.countExpansions("olsbjigu") > 1;
        });
        next.set("ai", (button) => {
          const { link } = button, player2 = get.player();
          if (player2.getUseValue({} <= 0)) {
            return 0;
          }
          let num1 = player2.maxHp, num2 = player2.countExpansions("olsbjigu"), num3 = player2.countCards("h");
          if (num3 == num2 - 1 && link == "discard") {
            return 3;
          }
          if ((num3 == num2 + 1 || player2.maxHp > 3) && (player2.isDamaged() || event.getRand() < 0.5) && !game.hasPlayer((current) => {
            if (player2 == current) {
              return false;
            }
            return current.maxHp <= num1 - 1 && num1 - 1 < 3;
          }) && link == "lose") {
            return 2;
          }
          return 0;
        });
        const { bool, links } = await next.forResult();
        event.result = {
          bool,
          cost_data: links
        };
      }
    },
    async content(event, trigger, player) {
      var _a;
      if (trigger.name == "phaseJieshu") {
        await player.gainMaxHp();
      } else {
        const { cost_data: links } = event;
        if (links.includes("lose")) {
          await player.loseMaxHp();
        } else {
          const result = await player.chooseButton([`\u89E3\u8155\uFF1A\u79FB\u53BB\u4E24\u5F20\u201C\u8C37\u201D`, player.getExpansions("olsbjigu")], 2, true).set("ai", (button) => 6 - get.value(button.link)).set("direct", true).forResult();
          if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
            await player.loseToDiscardpile(result.links);
          }
        }
        if (!player.countCards("hs", (card) => player.hasUseTarget(get.autoViewAs({ name: "shunshou", storage: { olsbjiewan: true } }, [card]), void 0, false))) {
          return;
        }
        const next = player.chooseToUse();
        next.set("openskilldialog", `###${get.prompt(event.name)}###\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u8DDD\u79BB\u9650\u5236\u4E3A${Math.max(1, player.countExpansions("olsbjigu"))}\u7684\u3010\u987A\u624B\u7275\u7F8A\u3011\u4F7F\u7528`);
        next.set("norestore", true);
        next.set("_backupevent", `${event.name}_backup`);
        next.set("forced", true);
        next.set("custom", {
          add: {},
          replace: { window() {
          } }
        });
        next.set("targetRequired", true);
        next.set("complexSelect", true);
        next.backup(`${event.name}_backup`);
        await next;
      }
    },
    locked: false,
    mod: {
      targetInRange(card, player, target) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.olsbjiewan) {
          return 1 - Math.max(1, player.countExpansions("olsbjigu"));
        }
      }
    },
    subSkill: {
      backup: {
        audio: "olsbjiewan",
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        viewAs: {
          name: "shunshou",
          storage: {
            olsbjiewan: true
          }
        },
        position: "hs",
        ai1(card) {
          const player = get.player();
          if (player.hasSkill("olsbjigu") && get.suit(card) != "heart") {
            return 10;
          }
          return 6 - get.value(card);
        }
      }
    }
  },
  //谋董卓
  olguanbian: {
    audio: 2,
    trigger: {
      global: ["phaseBefore", "roundEnd"],
      player: ["enterGame", "olxiongniAfter", "olfengshangAfter"]
    },
    filter(event, player, name2) {
      if (name2 == "roundEnd") {
        return game.roundNumber == 1;
      }
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      if (event.triggername == "roundEnd" || ["olxiongni", "olfengshang"].includes(trigger.name)) {
        await player.removeSkills(event.name);
      } else {
        player.addMark(event.name, game.players.length + game.dead.length, false);
      }
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("olguanbian");
      },
      globalFrom(from, to, current) {
        return current + from.countMark("olguanbian");
      },
      globalTo(from, to, current) {
        return current + to.countMark("olguanbian");
      }
    },
    intro: {
      content: "<li>\u624B\u724C\u4E0A\u9650+#<br><li>\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB+#<br><li>\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB+#"
    }
  },
  olxiongni: {
    audio: 6,
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      if (!game.hasPlayer((target) => target != player)) {
        return false;
      }
      return player.countCards("he", (card) => _status.connectMode || lib.filter.cardDiscardable(card, player));
    },
    async cost(event, trigger, player) {
      const skillName = event.name.slice(0, -5);
      event.result = await player.chooseToDiscard(get.prompt2(skillName), "he").set("ai", (card) => {
        const player2 = get.player();
        if (!game.hasPlayer((target) => player2 != target && get.damageEffect(target, player2, player2) > 0)) {
          return 0;
        }
        if (get.suit(card, player2) == "heart") {
          return 8 - get.value(card);
        }
        return 7.5 - get.value(card);
      }).set("logSkill", [skillName, get.info(skillName).logTarget(trigger, player)]).forResult();
    },
    popup: false,
    logTarget: (event, player) => game.filterPlayer((target) => target != player).sortBySeat(),
    async content(event, trigger, player) {
      player.changeSkin({ characterName: "ol_sb_dongzhuo" }, "ol_sb_dongzhuo_shadow1");
      const suit = get.suit(event.cards[0]);
      for (const target of event.targets) {
        const { bool } = await target.chooseToDiscard(`\u5F03\u7F6E\u4E00\u5F20${get.translation(suit)}\u724C\uFF0C\u5426\u5219${get.translation(player)}\u5BF9\u4F60\u9020\u62101\u70B9\u4F24\u5BB3`, "he", (card, player2) => {
          return get.event().suit == get.suit(card);
        }).set("ai", (card) => {
          const player2 = get.player(), target2 = get.event().getParent().player;
          if (get.damageEffect(player2, target2, player2) > 0) {
            return 0;
          }
          return 7.5 - get.value(card);
        }).set("suit", suit).forResult();
        if (!bool) {
          await target.damage();
        }
      }
    }
  },
  olfengshang: {
    audio: 6,
    getCards(player) {
      const cards2 = [];
      game.checkGlobalHistory("cardMove", (evt) => {
        if (evt.name != "cardsDiscard" && (evt.name != "lose" || evt.position != ui.discardPile)) {
          return;
        }
        cards2.addArray(evt.cards.filter((card) => !player.getStorage("olfengshang_clear").includes(get.suit(card))));
      });
      return cards2.filterInD("d");
    },
    enable: "phaseUse",
    trigger: { global: "dying" },
    filter(event, player) {
      const cards2 = event.name == "chooseToUse" ? event.olfengshang_cards || [] : get.info("olfengshang").getCards(player);
      if (!cards2.map((i) => get.suit(i)).unique().some((suit) => cards2.filter((card) => get.suit(card) == suit).length > 1)) {
        return false;
      }
      return !player.hasSkill("olfengshang_" + (event.name === "chooseToUse" ? "used" : "round"), null, null, false);
    },
    onChooseToUse(event) {
      if (!game.online && !event.olfengshang_cards) {
        event.set("olfengshang_cards", get.info("olfengshang").getCards(event.player));
      }
    },
    prompt: (event) => event.name === "chooseToUse" ? get.info("olfengshang").prompt2() : get.prompt("olfengshang"),
    prompt2: () => lib.translate["olfengshang_info"].split("\u4F60\u53EF\u4EE5")[1],
    async content(event, trigger, player) {
      player.addTempSkill(event.name + (trigger ? "_round" : "_used"), trigger ? "phaseAfter" : "phaseUseAfter");
      if (_status.connectMode) {
        game.broadcastAll(() => _status.noclearcountdown = true);
      }
      player.changeSkin({ characterName: "ol_sb_dongzhuo" }, "ol_sb_dongzhuo_shadow2");
      const cards2 = !trigger ? event.getParent(2).olfengshang_cards : get.info(event.name).getCards(player);
      const result = await player.chooseButtonTarget({
        createDialog: ["\u5C01\u8D4F\uFF1A\u9009\u62E9\u4E24\u5F20\u724C\u4F9D\u6B21\u5206\u914D\u7ED9\u4E24\u540D\u89D2\u8272", cards2],
        forced: true,
        selectButton: 2,
        cardx: cards2,
        filterButton(button) {
          var _a;
          const { link } = button;
          if (!((_a = ui.selected.buttons) == null ? void 0 : _a.length)) {
            return get.event().cardx.filter((card) => get.suit(card) == get.suit(link)).length > 1;
          }
          return get.suit(link) == get.suit(ui.selected.buttons[0].link);
        },
        ai1(button) {
          return get.buttonValue(button);
        },
        complexSelect: true,
        filterTarget: true,
        selectTarget: 2,
        ai2(target) {
          const player2 = get.player(), att = get.attitude(player2, target);
          let button = ui.selected.buttons[ui.selected.targets.length];
          if (!(button == null ? void 0 : button.link)) {
            return 0;
          }
          if (get.value(button.link, player2, "raw") < 0) {
            return Math.max(0.01, 100 - att);
          } else if (att > 0) {
            if (player2.getUseValue({ name: "jiu" }) && player2 != target) {
              return 10;
            }
            return Math.max(0.1, att / Math.sqrt(1 + target.countCards("h")));
          } else {
            return Math.max(0.01, (100 + att) / 200);
          }
        }
      }).forResult();
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      player.addTempSkill("olfengshang_clear", "roundStart");
      player.markAuto("olfengshang_clear", [get.suit(result.links[0])]);
      player.storage["olfengshang_clear"].sort((a, b) => lib.suit.indexOf(b) - lib.suit.indexOf(a));
      player.addTip("olfengshang_clear", ["olfengshang", ...player.getStorage("olfengshang_clear")].map((i) => get.translation(i)).join(""));
      const gain_list = [];
      for (let i = 0; i < result.links.length; i++) {
        const source = result.targets[i];
        player.line(source, "green");
        game.log(source, "\u83B7\u5F97\u4E86", result.links[i]);
        gain_list.push([source, result.links[i]]);
      }
      await game.loseAsync({
        gain_list,
        giver: player,
        animate: "gain2"
      }).setContent("gaincardMultiple");
      await game.delayx();
      if (!player.hasHistory("gain", (evt) => evt.getParent(2) == event) && player.hasUseTarget({ name: "jiu", isCard: true }, true, false)) {
        await player.chooseUseTarget({ name: "jiu", isCard: true }, true, false);
      }
    },
    ai: {
      order: 7,
      result: { player: 1 }
    },
    subSkill: {
      used: { charlotte: true },
      round: { charlotte: true },
      clear: {
        marktext: "\u8D4F",
        charlotte: true,
        onremove(player, skill) {
          player.removeTip(skill);
          delete player.storage[skill];
        },
        intro: { content: "\u672C\u8F6E\u5DF2\u8D4F\u8D50\u8FC7$\u82B1\u8272\u7684\u724C" }
      }
    }
  },
  olzhibin: {
    audio: 6,
    getNum(player) {
      let num = 0;
      game.countPlayer2((current) => {
        if (current != player && current.group == "qun") {
          num += current.getAllHistory("useCard", (evt) => get.color(evt.card) == "black").length;
        }
      });
      return num;
    },
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      const num = get.info("olzhibin").getNum(player);
      return get.info("olzhibin").filterx(player, num) || get.info("olzhibin").filtery(player, num) || get.info("olzhibin").filterz(player, num);
    },
    filterx(player, num) {
      return num >= 3 && !game.getAllGlobalHistory("everything", (evt) => evt.name == "gainMaxHp" && evt.player == player && evt.getParent().name == "olzhibin").length;
    },
    filtery(player, num) {
      return num >= 6 && !player.hasSkill("dcfencheng", null, null, false) && !game.getAllGlobalHistory("everything", (evt) => evt.name == "changeSkills" && evt.player == player && evt.getParent().name == "olzhibin" && evt.addSkill.includes("dcfencheng")).length;
    },
    filterz(player, num) {
      return num >= 9 && !player.hasSkill("benghuai", null, null, false) && !game.getAllGlobalHistory("everything", (evt) => evt.name == "changeSkills" && evt.player == player && evt.getParent().name == "olzhibin" && evt.addSkill.includes("benghuai")).length;
    },
    zhuSkill: true,
    forced: true,
    async content(event, trigger, player) {
      const skillName = event.name, num = get.info(skillName).getNum(player);
      if (get.info(skillName).filterx(player, num)) {
        await player.gainMaxHp();
        await player.recover();
      }
      if (get.info(skillName).filtery(player, num)) {
        await player.addSkills("dcfencheng");
      }
      if (get.info(skillName).filterz(player, num)) {
        await player.addSkills("benghuai");
      }
    },
    derivation: ["dcfencheng", "benghuai"]
  },
  //谋华雄
  olsbbojue: {
    audio: 2,
    enable: "phaseUse",
    filterTarget: lib.filter.notMe,
    usable: 2,
    async content(event, trigger, player) {
      const target = event.target, targets = [player, target], total = player.countCards("h") + target.countCards("h");
      const map = await game.chooseAnyOL(targets, get.info(event.name).chooseCard, [targets]).forResult();
      let count = 0;
      for (const i of targets) {
        const result = map.get(i);
        i.popup(result.bool ? "\u5F03\u724C" : "\u6478\u724C");
        if (result.bool) {
          count++;
        }
      }
      switch (count) {
        case 0:
          await player.draw("nodelay");
          await target.draw();
          break;
        case 2:
          await game.loseAsync({
            lose_list: [
              [player, map.get(player).cards],
              [target, map.get(target).cards]
            ]
          }).setContent("discardMultiple");
          break;
        default:
          for (const current of [player, target]) {
            if (map.get(current).bool) {
              await current.discard(map.get(current).cards);
            } else {
              await current.draw();
            }
          }
          break;
      }
      await game.delay(0.5);
      switch (Math.abs(total - player.countCards("h") - target.countCards("h"))) {
        case 0:
          for (const current of [player, target]) {
            const aim = current === player ? target : player;
            if (current.isIn()) {
              current.line(aim);
              await current.discardPlayerCard(aim, "he", true);
            }
          }
          break;
        case 2:
          for (const current of [player, target]) {
            const aim = current === player ? target : player;
            const sha = new lib.element.VCard({ name: "sha", isCard: true });
            if (current.isIn() && current.canUse(sha, aim, false)) {
              current.line(aim);
              await current.useCard(sha, aim, false, "noai");
            }
          }
          break;
      }
    },
    ai: {
      order: 4,
      result: {
        player(player, target) {
          return get.effect(player, { name: "guohe" }, target, player) + get.effect(player, { name: "sha" }, target, player);
        },
        target(player, target) {
          return get.effect(target, { name: "guohe" }, player, target) + get.effect(target, { name: "sha" }, player, target);
        }
      }
    },
    chooseCard(player, targets, eventId) {
      const str = get.translation(targets[0] == player ? targets[1] : targets[0]);
      return player.chooseCard("he", (card, player2) => {
        return lib.filter.cardDiscardable(card, player2, "olsbbojue");
      }).set("prompt", "\u640F\u51B3\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u6478\u4E00\u5F20\u724C").set("prompt2", "\u82E5\u4F60\u4E0E" + str + "\u7684\u624B\u724C\u6570\u4E4B\u548C\u7684\u53D8\u5316\u503C\u4E3A\uFF1A0\uFF0C\u4F60\u4E0E\u5176\u4F9D\u6B21\u5F03\u7F6E\u5BF9\u65B9\u4E00\u5F20\u724C\uFF1B2\uFF0C\u4F60\u4E0E\u5176\u4F9D\u6B21\u89C6\u4E3A\u5BF9\u5BF9\u65B9\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011").set("ai", (card) => {
        return 0;
      }).set("id", eventId).set("_global_waiting", true);
    }
  },
  olsbyangwei: {
    audio: 2,
    trigger: { player: "gainAfter" },
    filter(event, player) {
      if (event.getParent().name !== "draw" || event.getParent("phaseDraw").player === player) {
        return false;
      }
      let history = player.getHistory(
        "gain",
        (evt) => {
          return evt.getParent().name === "draw" && evt.getParent("phaseDraw").player !== player;
        },
        event
      );
      history = history.slice().map((evt) => evt.cards).flat();
      return history.length >= 2 && event.cards.includes(history[1]);
    },
    forced: true,
    usable: 1,
    async content(event, trigger, player) {
      player.addSkill("olsbyangwei_attack");
      player.addMark("olsbyangwei_attack", 1, false);
    },
    group: "olsbyangwei_discard",
    subSkill: {
      discard: {
        audio: "olsbyangwei",
        trigger: {
          player: "loseAfter",
          global: "loseAsyncAfter"
        },
        filter(event, player) {
          var _a, _b;
          if (player.countSkill("olsbyangwei_discard")) {
            return false;
          }
          if (event.type != "discard" || event.getlx === false || event.getParent("phaseDiscard").player === player) {
            return false;
          }
          if (!((_b = (_a = event.getl(player)) == null ? void 0 : _a.cards2) == null ? void 0 : _b.length)) {
            return false;
          }
          let history = game.getGlobalHistory(
            "everything",
            (evt) => {
              var _a2, _b2;
              if (evt.name !== "loseAsync" && (event.name !== "lose" || evt.player !== player)) {
                return false;
              }
              if (evt.type != "discard" || evt.getlx === false || evt.getParent("phaseDiscard").player === player) {
                return false;
              }
              return ((_b2 = (_a2 = evt.getl(player)) == null ? void 0 : _a2.cards2) == null ? void 0 : _b2.length) > 0;
            },
            event
          );
          history = history.slice().map((evt) => evt.getl(player).cards2).flat();
          return history.length >= 2 && event.getl(player).cards2.includes(history[1]);
        },
        forced: true,
        usable: 1,
        async content(event, trigger, player) {
          player.addSkill("olsbyangwei_defend");
          player.addMark("olsbyangwei_defend", 1, false);
        }
      },
      attack: {
        audio: "olsbyangwei",
        charlotte: true,
        onremove: true,
        trigger: { source: "damageBegin1" },
        forced: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        markimage: "image/card/pss_stone.png",
        intro: {
          name: "\u626C\u5A01 - \u589E\u4F24",
          content: "\u4E0B\u6B21\u9020\u6210\u7684\u4F24\u5BB3+#"
        },
        ai: {
          damageBonus: true,
          effect: {
            player(card, player, target) {
              if (get.tag(card, "damage")) {
                return [1, 0, 2, 0];
              }
            }
          }
        }
      },
      defend: {
        audio: "olsbyangwei",
        charlotte: true,
        onremove: true,
        trigger: { player: "damageBegin2" },
        forced: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        markimage: "image/card/pss_paper.png",
        intro: {
          name: "\u626C\u5A01 - \u53D7\u4F24",
          content: "\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+#"
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (get.tag(card, "damage")) {
                return 2;
              }
            }
          }
        }
      }
    }
  },
  //界曹植
  oljiushi: {
    audio: 2,
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      if (!player.isTurnedOver()) {
        return false;
      }
      return event.player.hasHistory("lose", function(evt) {
        const evtx = evt.relatedEvent || evt.getParent();
        if (evtx != event) {
          return false;
        }
        for (var i in evt.gaintag_map) {
          if (evt.gaintag_map[i].includes("reluoying")) {
            return true;
          }
        }
        return false;
      });
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.players);
    },
    forced: true,
    locked: false,
    mod: {
      targetInRange(card, player, target) {
        if (!player.isTurnedOver()) {
          return;
        }
        if (!card.cards) {
          return;
        }
        for (var i of card.cards) {
          if (i.hasGaintag("reluoying")) {
            return true;
          }
        }
      }
    },
    init(player) {
      player.addSkill("oljiushi_gain");
    },
    onremove(player) {
      player.removeSkill("oljiushi_gain");
    },
    group: ["oljiushi_use", "oljiushi_damage"],
    subSkill: {
      gain: {
        audio: "oljiushi",
        trigger: {
          player: ["gainAfter", "turnOverAfter"]
        },
        onremove: true,
        filter(event, player) {
          if (event.name == "turnOver") {
            return !player.isTurnedOver();
          }
          return event.getParent().name.indexOf("reluoying") != -1;
        },
        charlotte: true,
        async cost(event, trigger, player) {
          event.result = { bool: false };
          if (trigger.name != "turnOver") {
            player.addGaintag(trigger.cards, "reluoying");
            let bool = player.isTurnedOver() && player != _status.currentPhase && player.hasSkill("oljiushi", null, false);
            player.markAuto("oljiushi_gain", trigger.cards);
            if (bool && player.getStorage("oljiushi_gain").length >= player.maxHp) {
              const result = await player.chooseBool("\u662F\u5426\u53D1\u52A8\u3010\u9152\u8BD7\u3011\uFF0C\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF1F").forResult();
              event.result = result;
            }
          } else {
            player.setStorage("oljiushi_gain", [], true);
          }
        },
        async content(event, trigger, player) {
          await player.turnOver();
        },
        intro: {
          content(storage, player) {
            return `\u5DF2\u83B7\u5F97\u4E86${storage.length}\u5F20\u724C`;
          }
        }
      },
      use: {
        audio: "oljiushi",
        enable: "chooseToUse",
        hiddenCard(player, name2) {
          if (name2 == "jiu") {
            return !player.isTurnedOver();
          }
          return false;
        },
        filter(event, player) {
          if (player.isTurnedOver()) {
            return false;
          }
          return event.filterCard({ name: "jiu", isCard: true }, player, event);
        },
        async content(event, trigger, player) {
          if (_status.event.getParent(2).type == "dying") {
            event.dying = player;
            event.type = "dying";
          }
          await player.turnOver();
          await player.useCard({ name: "jiu", isCard: true }, player);
        },
        ai: {
          save: true,
          skillTagFilter(player, tag, arg) {
            var _a;
            return !player.isTurnedOver() && ((_a = _status.event) == null ? void 0 : _a.dying) == player;
          },
          order: 5,
          result: {
            player(player) {
              if (_status.event.parent.name == "phaseUse") {
                if (player.countCards("h", "jiu") > 0) {
                  return 0;
                }
                if (player.getEquip("zhuge") && player.countCards("h", "sha") > 1) {
                  return 0;
                }
                if (!player.countCards("h", "sha")) {
                  return 0;
                }
                var targets = [];
                var target;
                var players = game.filterPlayer();
                for (var i = 0; i < players.length; i++) {
                  if (get.attitude(player, players[i]) < 0) {
                    if (player.canUse("sha", players[i], true, true)) {
                      targets.push(players[i]);
                    }
                  }
                }
                if (targets.length) {
                  target = targets[0];
                } else {
                  return 0;
                }
                var num = get.effect(target, { name: "sha" }, player, player);
                for (var i = 1; i < targets.length; i++) {
                  var num2 = get.effect(targets[i], { name: "sha" }, player, player);
                  if (num2 > num) {
                    target = targets[i];
                    num = num2;
                  }
                }
                if (num <= 0) {
                  return 0;
                }
                var e2 = target.getEquip(2);
                if (e2) {
                  if (e2.name == "tengjia") {
                    if (!player.countCards("h", {
                      name: "sha",
                      nature: "fire"
                    }) && !player.getEquip("zhuque")) {
                      return 0;
                    }
                  }
                  if (e2.name == "renwang") {
                    if (!player.countCards("h", { name: "sha", color: "red" })) {
                      return 0;
                    }
                  }
                  if (e2.name == "baiyin") {
                    return 0;
                  }
                }
                if (player.getEquip("guanshi") && player.countCards("he") > 2) {
                  return 1;
                }
                return target.countCards("h") > 3 ? 0 : 1;
              }
              if (player == _status.event.dying || player.isTurnedOver()) {
                return 3;
              }
            }
          },
          effect: {
            target(card, player, target) {
              if (target.isTurnedOver()) {
                if (get.tag(card, "damage")) {
                  if (player.hasSkillTag("jueqing", false, target)) {
                    return [1, -2];
                  }
                  if (target.hp == 1) {
                    return;
                  }
                  return [1, target.countCards("h") / 2];
                }
              }
            }
          }
        }
      },
      damage: {
        audio: "oljiushi",
        trigger: { player: "damageEnd" },
        check(event, player) {
          return player.isTurnedOver();
        },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u9152\u8BD7\u3011\uFF0C\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF1F",
        filter(event, player) {
          if (event.checkJiushi) {
            return true;
          }
          return false;
        },
        async content(event, trigger, player) {
          player.turnOver();
        }
      }
    }
  },
  //谋袁术
  olsbjinming: {
    audio: 2,
    trigger: { player: "phaseBegin" },
    init(player, skill) {
      player.storage[skill] = [1, 2, 3, 4];
    },
    onremove: true,
    locked: true,
    filter(event, player) {
      return player.getStorage("olsbjinming").length;
    },
    async cost(event, trigger, player) {
      var _a;
      let choiceList = ["1.\u56DE\u590D\u8FC71\u70B9\u4F53\u529B", "2.\u5F03\u7F6E\u8FC7\u4E24\u5F20\u724C", "3.\u4F7F\u7528\u8FC7\u4E09\u79CD\u7C7B\u578B\u7684\u724C", "4.\u9020\u6210\u8FC74\u70B9\u4F24\u5BB3"];
      for (let i = 0; i < choiceList.length; i++) {
        if (!player.getStorage("olsbjinming").includes(i + 1)) {
          choiceList[i] = `<span style="text-decoration: line-through;">${choiceList[i]}</span>`;
        }
      }
      const result = event.result = await player.chooseButton([`###\u77DC\u540D\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879###<div class='text center'>\u672C\u56DE\u5408\u7ED3\u675F\u65F6\u4F60\u6478X\u5F20\u724C\uFF0C\u82E5\u672A\u6EE1\u8DB3\u9009\u62E9\u7684\u6761\u4EF6\uFF0C\u5219\u5220\u9664\u6B64\u9009\u9879\uFF08X\u4E3A\u4F60\u6700\u540E\u4E00\u6B21\u53D1\u52A8\u3016\u77DC\u540D\u3017\u9009\u62E9\u7684\u9009\u9879\u5E8F\u53F7\uFF09</div>`, [choiceList.slice(0, 2), "tdnodes"], [choiceList.slice(2, 4), "tdnodes"]]).set(
        "filterButton",
        (button) => {
          const player2 = get.player();
          return player2.getStorage("olsbjinming").includes(parseInt(button.link.slice(0, 1)));
        },
        true
      ).set("ai", (button) => parseInt(button.link.slice(0, 1))).forResult();
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        event.result = {
          bool: true,
          cost_data: result.links[0]
        };
      }
    },
    async content(event, trigger, player) {
      const choice = event.cost_data;
      player.addSkill("olsbjinming_used");
      player.addTempSkill("olsbjinming_target");
      player.storage.olsbjinming_used = player.storage.olsbjinming_target = choice;
      player.markSkill("olsbjinming_used");
      player.markSkill("olsbjinming_target");
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeSkill("olsbjinming_target");
        },
        marktext: "\u73BA",
        intro: {
          name: "\u7389\u73BA",
          markcount(storage, player) {
            if (!storage) {
              return null;
            }
            return parseInt(storage.slice(0, 1));
          },
          content(storage, player) {
            if (!storage) {
              return "\u5F53\u524D\u672A\u53D1\u52A8\u8FC7\u3016\u77DC\u540D\u3017";
            }
            return `\u6700\u540E\u4E00\u6B21\u53D1\u52A8\u3016\u77DC\u540D\u3017\u6240\u9009\u9009\u9879\u4E3A${storage.slice(0, 1)}`;
          }
        }
      },
      target: {
        charlotte: true,
        onremove: true,
        audio: "olsbjinming",
        trigger: { player: "phaseEnd" },
        forced: true,
        async content(event, trigger, player) {
          var _a;
          const choice = player.storage[event.name], num = parseInt(choice.slice(0, 1));
          await player.draw(num);
          if (lib.skill.olsbjinming_target.checkTarget(player, num)) {
            player.popup("\u6210\u529F", "wood");
            return;
          }
          player.popup("\u5931\u8D25", "fire");
          (_a = player.storage.olsbjinming) == null ? void 0 : _a.remove(num);
          game.log(player, "\u5220\u9664\u4E86", "#g\u3010\u77DC\u540D\u3011", "\u7684\u9009\u9879", `#y${choice.slice(2)}`);
        },
        intro: {
          markcount: () => null,
          content(storage) {
            if (!storage) {
              return "\u672C\u56DE\u5408\u6CA1\u6709\u3016\u77DC\u540D\u3017\u76EE\u6807";
            }
            return `\u672C\u56DE\u5408\u9700\u8981${storage.slice(2)}`;
          }
        },
        checkTarget(player, key) {
          let num = 0;
          switch (key) {
            case 1: {
              game.getGlobalHistory("everything", (evt) => {
                if (evt.name == "recover" && evt.player == player && evt.num > 0) {
                  num += evt.num;
                }
              });
              break;
            }
            case 2: {
              player.getHistory("lose", (evt) => {
                var _a;
                if (evt.type == "discard" && ((_a = evt.cards2) == null ? void 0 : _a.length)) {
                  num += evt.cards2.length;
                }
              });
              break;
            }
            case 3: {
              let types = [];
              player.getHistory("useCard", (evt) => {
                let type = get.type2(evt.card);
                if (!types.includes(type)) {
                  types.add(type);
                }
              });
              num = types.length;
              break;
            }
            case 4: {
              player.getHistory("sourceDamage", (evt) => {
                if (evt.num > 0) {
                  num += evt.num;
                }
              });
              break;
            }
          }
          return num >= key;
        }
      }
    }
  },
  olsbxiaoshi: {
    audio: 2,
    trigger: { player: "useCard2" },
    filter(event, player) {
      if (!player.isPhaseUsing() || player.getStorage("olsbxiaoshi_used").includes(event.getParent("phaseUse"))) {
        return false;
      }
      if (!["trick", "basic"].includes(get.type(event.card))) {
        return false;
      }
      return game.hasPlayer((current) => !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current));
    },
    async cost(event, trigger, player) {
      const num = player.storage.olsbjinming_used ? parseInt(player.storage.olsbjinming_used.slice(0, 1)) : 0;
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        const trigger2 = get.event().getTrigger();
        if (trigger2.targets.includes(target)) {
          return false;
        }
        return lib.filter.targetEnabled2(trigger2.card, get.player(), target);
      }).set("num", num).set("ai", (target) => {
        const trigger2 = get.event().getTrigger();
        const eff1 = get.effect(target, trigger2.card, trigger2.player, get.player());
        const eff2 = get.effect(target, { name: "draw" }, get.player(), get.player());
        return eff1 + eff2 * get.event().num;
      }).forResult();
    },
    async content(event, trigger, player) {
      player.addTempSkill("olsbxiaoshi_used");
      player.markAuto("olsbxiaoshi_used", [trigger.getParent("phaseUse")]);
      player.addTempSkill("olsbxiaoshi_effect");
      player.markAuto("olsbxiaoshi_effect", [trigger]);
      trigger.targets.addArray(event.targets);
      game.log(event.targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return player.getStorage("olsbxiaoshi_effect").includes(event) && !player.hasHistory("sourceDamage", (evt) => evt.card === event.card);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a;
          const num = player.storage.olsbjinming_used ? parseInt(player.storage.olsbjinming_used.slice(0, 1)) : 0;
          const result = !num ? {} : await player.chooseTarget(
            get.translation("olsbxiaoshi") + "\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
            (card, player2, target) => {
              var _a2;
              const trigger2 = get.event().getTrigger();
              return (_a2 = trigger2.targets) == null ? void 0 : _a2.includes(target);
            },
            "\u4EE4\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u6478" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B"
          ).set("ai", (target) => {
            const { finalTarget } = get.event();
            return finalTarget == target;
          }).set(
            "finalTarget",
            (function() {
              const [finalTarget, drawEff] = trigger.targets.reduce(([targetx, effx = 0], target) => {
                if (!(targetx == null ? void 0 : targetx.isIn())) {
                  return [target, 0];
                }
                const eff = get.effect(target, { name: "draw" }, player, player);
                return eff > effx ? [target, eff] : [targetx, effx];
              }, []);
              if (drawEff <= 0) {
                const losehpEff = get.effect(player, { name: "losehp" }, player, player);
                if (losehpEff >= 0) {
                  return 0;
                }
                return drawEff * num - losehpEff > 0 ? finalTarget : 0;
              }
              return finalTarget;
            })()
          ).set("num", num).forResult();
          if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
            await result.targets[0].draw(parseInt(player.storage.olsbjinming_used.slice(0, 1)));
          } else {
            await player.loseHp();
          }
        }
      }
    },
    derivation: ["olsbjinming"]
  },
  olsbyanliang: {
    audio: 2,
    zhuSkill: true,
    global: "olsbyanliang_give",
    subSkill: {
      used: {
        charlotte: true
      },
      give: {
        audio: "olsbyanliang",
        enable: "phaseUse",
        discard: false,
        lose: false,
        delay: false,
        line: true,
        prepare(cards2, player, targets) {
          targets[0].logSkill("olsbyanliang");
        },
        prompt() {
          let player = _status.event.player;
          let list = game.filterPlayer((target) => {
            return target != player && target.hasZhuSkill("olsbyanliang", player) && !target.hasSkill("olsbyanliang_used");
          });
          let str = "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u4EA4\u7ED9" + get.translation(list);
          if (list.length > 1) {
            str += "\u4E2D\u7684\u4E00\u4EBA";
          }
          str += "\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011";
          return str;
        },
        filter(event, player) {
          if (player.group != "qun") {
            return false;
          }
          if (!game.hasPlayer((target) => {
            return target != player && target.hasZhuSkill("olsbyanliang", player) && !target.hasSkill("olsbyanliang_used");
          })) {
            return false;
          }
          if (!player.canUse({ name: "jiu", isCard: true }, player, true, true)) {
            return false;
          }
          return player.hasCard((card) => {
            return lib.skill.olsbyanliang_give.filterCard(card, player);
          }, "he");
        },
        filterCard(card, player) {
          return get.type(card) == "equip";
        },
        position: "he",
        log: false,
        visible: true,
        filterTarget(card, player, target) {
          return target != player && target.hasZhuSkill("olsbyanliang", player) && !target.hasSkill("olsbyanliang_used");
        },
        async content(event, trigger, player) {
          player.give(event.cards, event.target);
          await player.useCard({ name: "jiu", isCard: true }, player);
          event.target.addTempSkill("olsbyanliang_used", "phaseUseEnd");
        },
        ai: {
          expose: 0.3,
          order() {
            return get.order({ name: "jiu" }) + 0.2;
          },
          result: {
            target: 5
          }
        }
      }
    }
  },
  //谋孙坚
  olsbhulie: {
    audio: 3,
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player) {
      if (event.targets.length != 1 || !["sha", "juedou"].includes(event.card.name)) {
        return false;
      }
      return !player.getStorage("olsbhulie_used").includes(event.card.name);
    },
    check(event, player) {
      return get.attitude(player, event.targets[0]) <= 0;
    },
    logTarget: (event) => event.targets[0],
    async content(event, trigger, player) {
      const evt = trigger.getParent();
      if (typeof evt.baseDamage != "number") {
        evt.baseDamage = 1;
      }
      evt.baseDamage++;
      player.addTempSkill("olsbhulie_used");
      player.markAuto("olsbhulie_used", trigger.card.name);
      const target = trigger.targets[0], sha = get.autoViewAs({ name: "sha", isCard: true });
      player.when("useCardAfter").filter(
        (evt2) => evt2 == trigger.getParent() && target.canUse(sha, player, false) && target.isIn() && !game.hasPlayer2((current) => {
          return current.hasHistory("damage", (evtx) => evtx.card === evt2.card);
        })
      ).step(async (event2, trigger2, player2) => {
        const { bool } = await player2.chooseBool("\u864E\u70C8", `\u662F\u5426\u4EE4${get.translation(target)}\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F`).set("choice", get.effect(player2, sha, target, player2) > 0).forResult();
        if (bool) {
          await target.useCard(sha, player2, false);
        }
      });
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  olsbyipo: {
    audio: 3,
    trigger: { player: "changeHpAfter" },
    filter(event, player) {
      const hp = player.getHp();
      if (hp <= 0 || event.changedHp == 0) {
        return false;
      }
      return !player.getAllHistory("custom", (evt) => evt.olsbyipo_num).map((evt) => evt.olsbyipo_num).includes(hp);
    },
    async cost(event, trigger, player) {
      player.getHistory("custom").push({
        olsbyipo_num: player.getHp()
      });
      event.result = await player.chooseTarget(get.prompt2(event.name.slice(0, -5))).set("ai", (target) => {
        const player2 = get.player();
        if (player2.getDamagedHp() == 1 && target.countCards("he") == 0) {
          return 0;
        }
        if (get.attitude(player2, target) > 0) {
          return 10 + get.attitude(player2, target);
        }
        if (player2.getDamagedHp() == 1) {
          return -1;
        }
        return 1;
      }).forResult();
    },
    async content(event, trigger, player) {
      const num = Math.max(player.getDamagedHp(), 1);
      const [target] = event.targets;
      let directcontrol = num == 1;
      if (!directcontrol) {
        const str1 = "\u6478" + get.cnNumber(num, true) + "\u5F03\u4E00";
        const str2 = "\u6478\u4E00\u5F03" + get.cnNumber(num, true);
        directcontrol = str1 == (await player.chooseControl(str1, str2, function(event2, player2) {
          return _status.event.choice;
        }).set("choice", get.attitude(player, target) > 0 ? str1 : str2).set("prompt", "\u6BC5\u9B44\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").forResult()).control;
      }
      if (directcontrol) {
        await target.draw(num);
        await target.chooseToDiscard(true, "he");
      } else {
        await target.draw();
        await target.chooseToDiscard(num, true, "he", "allowChooseAll");
      }
    }
  },
  //OL界曹冲
  olchengxiang: {
    audioname: ["strong_caochong"],
    inherit: "chengxiang",
    getIndex(event, player) {
      return event.num;
    },
    getNum(player, num) {
      const mark = player.countMark("olchengxiang");
      player.clearMark("olchengxiang", false);
      return num + mark;
    },
    async callback(event, trigger, player) {
      var _a;
      if (((_a = event.cards2) == null ? void 0 : _a.length) && event.cards2.map((card) => {
        return get.number(card);
      }).reduce((sum, num) => {
        return sum += num;
      }, 0) == 13) {
        player.addMark(event.name, 1, false);
      }
    },
    intro: { content: "\u4E0B\u6B21\u53D1\u52A8\u3010\u79F0\u8C61\u3011\u591A\u4EAE\u51FA$\u5F20\u724C" }
  },
  olrenxin: {
    audio: 2,
    trigger: {
      global: "dying"
    },
    filter(event, player) {
      return event.player != player && player.countCards("he", { type: "equip" }) > 0;
    },
    logTarget: "player",
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt(event.name.slice(0, -5), trigger.player), `\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u5E76\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u7136\u540E${get.translation(trigger.player)}\u56DE\u590D\u81F31\u70B9\u4F53\u529B`, { type: "equip" }, "he").set("ai", (card) => {
        const player2 = get.player();
        if (get.attitude(player2, get.event().getTrigger().player) > 3) {
          return 11 - get.value(card);
        }
        return -1;
      }).forResult();
    },
    async content(event, trigger, player) {
      await player.turnOver();
      await trigger.player.recoverTo(1);
    },
    ai: {
      expose: 0.5
    }
  },
  //OL张春华
  oljianmie: {
    audio: 2,
    enable: "phaseUse",
    filterTarget: lib.filter.notMe,
    usable: 1,
    async content(event, trigger, player) {
      const target = event.target, targets = [player, target];
      const map = await game.chooseAnyOL(targets, get.info(event.name).chooseControl, [targets]).forResult();
      const getColor = (result) => {
        return result.control == "none2" ? "none" : result.control;
      }, cards_player = player.getDiscardableCards(player, "h", (card) => get.color(card) == getColor(map.get(player))), cards_target = target.getDiscardableCards(target, "h", (card) => get.color(card) == getColor(map.get(target)));
      if (cards_player.length && cards_target.length) {
        await game.loseAsync({
          lose_list: [
            [player, cards_player],
            [target, cards_target]
          ]
        }).setContent("discardMultiple");
      } else if (cards_player.length) {
        await player.discard(cards_player);
      } else if (cards_target.length) {
        await target.discard(cards_target);
      }
      if (cards_player.length != cards_target.length) {
        const user = cards_player.length > cards_target.length ? player : target;
        const aim = user == player ? target : player;
        const juedou = new lib.element.VCard({ name: "juedou", isCard: true });
        if (user.canUse(juedou, aim, false)) {
          await user.useCard(juedou, aim, false);
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          let num = (player.hasSkill("shangshi") ? Math.max(0, player.getDamagedHp() - player.countCards("h") / 2) : 0) - player.countDiscardableCards(player, "h") / 2;
          return get.effect(player, { name: "juedou" }, target, player) + get.effect(player, { name: "draw" }, player, player) * num;
        },
        target(player, target) {
          return get.effect(target, { name: "juedou" }, player, target) - get.effect(target, { name: "draw" }, target, target) * target.countDiscardableCards(target, "h") / 2;
        }
      }
    },
    chooseControl(player, targets, eventId) {
      let colors = ["red", "black"];
      if (player.getDiscardableCards(player, "h").some((card) => get.color(card) == "none")) {
        colors.push("none2");
      }
      const str = get.translation(targets[0] == player ? targets[1] : targets[0]);
      return player.chooseControl(colors).set("prompt", "\u7FE6\u706D\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u989C\u8272").set("prompt2", "\u5F03\u7F6E\u9009\u62E9\u989C\u8272\u7684\u624B\u724C\uFF0C\u7136\u540E\u82E5\u4F60/" + str + "\u5F03\u7F6E\u7684\u724C\u66F4\u591A\uFF0C\u5219\u4F60/" + str + "\u89C6\u4E3A\u5BF9" + str + "/\u4F60\u4F7F\u7528\u3010\u51B3\u6597\u3011").set("ai", () => {
        const player2 = get.event().player;
        let controls = get.event().controls.slice();
        return controls.sort((a, b) => {
          return player2.getDiscardableCards(player2, "h").filter((card) => {
            return get.color(card) == (a == "none2" ? "none" : a);
          }).reduce((sum, card) => sum + get.value(card, player2), 0) - player2.getDiscardableCards(player2, "h").filter((card) => {
            return get.color(card) == (b == "none2" ? "none" : b);
          }).reduce((sum, card) => sum + get.value(card, player2), 0);
        })[0];
      }).set("id", eventId).set("_global_waiting", true);
    }
  },
  //OL谋孔融
  olsbliwen: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (typeof card == "object" && _status.currentPhase === player) {
          const evt = player.getLastUsed(1);
          if (evt && evt.card && (get.suit(evt.card) && get.suit(evt.card) == get.suit(card) || get.type2(evt.card) == get.type2(card))) {
            return num + 10;
          }
        }
      }
    },
    trigger: {
      global: "phaseBefore",
      player: ["phaseEnd", "useCardAfter", "respondAfter", "enterGame"]
    },
    filter(event, player, name2) {
      if (name2 == "phaseEnd") {
        return game.hasPlayer((current) => current !== player && current.countMark("olsbliwen") < 5) && player.hasMark("olsbliwen");
      }
      if (player.countMark("olsbliwen") >= 5) {
        return false;
      }
      if (!["respond", "useCard"].includes(event.name)) {
        return event.name !== "phase" || game.phaseNumber === 0;
      }
      const evts = game.getAllGlobalHistory("everything", (evt) => ["useCard", "respond"].includes(evt.name) && evt.player == player && evt != event);
      if (!evts.length) {
        return false;
      }
      const {
        lastItem: { card }
      } = evts;
      return get.suit(card) == get.suit(event.card) || get.type2(card) == get.type2(event.card);
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      if (event.triggername == "phaseEnd") {
        const list = game.filterPlayer((current) => current !== player && current.countMark("olsbliwen") < 5);
        const num = Math.min(player.countMark("olsbliwen"), list.length);
        if (num > 0) {
          const result = await player.chooseTarget(
            "\u662F\u5426\u53D1\u52A8\u3010\u7ACB\u6587\u3011\uFF1F",
            "\u5C06\u4EFB\u610F\u679A\u201C\u8D24\u201D\u6807\u8BB0\u5206\u914D\u7ED9\u7B49\u91CF\u4EFB\u610F\u5176\u4ED6\u89D2\u8272",
            (card, player2, target) => {
              return target !== player2 && target.countMark("olsbliwen") < 5;
            },
            [1, num]
          ).set("ai", (target) => get.attitude(get.event().player, target) * (target.countCards("h") + 1)).forResult();
          if (result == null ? void 0 : result.bool) {
            player.line(result.targets);
            player.removeMark("olsbliwen", result.targets.length);
            for (const target of result.targets.sortBySeat()) {
              target.addMark("olsbliwen", 1);
            }
          }
        }
        const targets = game.filterPlayer((target) => target.hasMark("olsbliwen")).sort((a, b) => b.countMark("olsbliwen") - a.countMark("olsbliwen"));
        if (!targets.length) {
          return;
        }
        player.line(targets);
        for (const target of targets) {
          const result = await target.chooseToUse(
            function(card) {
              const evt = _status.event;
              if (!lib.filter.cardEnabled(card, evt.player, evt)) {
                return false;
              }
              return get.position(card) == "h";
            },
            '###\u7ACB\u6587###<div class="text center">\u4F7F\u7528\u4E00\u5F20\u624B\u724C\uFF0C\u6216\u79FB\u53BB\u6240\u6709\u201C\u8D24\u201D\u6807\u8BB0\u5E76\u4EE4' + get.translation(player) + "\u6478\u7B49\u91CF\u7684\u724C</div>"
          ).set("addCount", false).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            const num2 = target.countMark("olsbliwen");
            target.clearMark("olsbliwen");
            await player.draw(num2);
          }
        }
      } else {
        player.addMark("olsbliwen", ["useCard", "respond"].includes(trigger.name) ? 1 : Math.min(3, 5 - player.countMark("olsbliwen")));
      }
    },
    intro: {
      name2: "\u8D24",
      content: "mark"
    },
    marktext: "\u8D24",
    ai: { threaten: 3 }
  },
  olsbzhengyi: {
    audio: 2,
    trigger: { global: "damageBegin4" },
    filter(event, player) {
      if (event.hasNature() || !event.player.hasMark("olsbliwen")) {
        return false;
      }
      return game.hasPlayer((target) => target != event.player && target.hasMark("olsbliwen"));
    },
    logTarget(event, player) {
      return game.filterPlayer((target) => target != event.player && target.hasMark("olsbliwen"));
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      const targets = game.filterPlayer((target) => target != trigger.player && target.hasMark("olsbliwen"));
      const choices = [];
      const map = await game.chooseAnyOL(targets, get.info(event.name).chooseBool, [trigger]).forResult();
      for (const current of targets) {
        const { bool } = map.get(current);
        if (bool) {
          choices.add(current);
        }
        current.chat(bool ? "\u540C\u610F" : "\u62D2\u7EDD");
      }
      if (!choices.length) {
        trigger.player.chat("\u676F\u5177");
      } else {
        trigger.cancel();
        trigger.player.chat("\u6D17\u5177");
        game.log(choices, "\u54CD\u5E94\u4E86", trigger.player, "\u7684\u53F7\u53EC");
        const max = Math.max(...choices.slice().map((current) => current.getHp()));
        const target = choices.find((current) => current.getHp() == max);
        if (target) {
          await target.loseHp(trigger.num);
        }
      }
    },
    chooseBool(player, trigger, eventId) {
      return player.chooseBool().set("prompt", "\u662F\u5426\u5931\u53BB" + trigger.num + "\u70B9\u4F53\u529B\uFF0C\u4E3A" + get.translation(trigger.player) + "\u53D6\u6D88\u6B64\u6B21\u4F24\u5BB3\uFF1F").set(
        "choice",
        (function(player2, trigger2) {
          const target = trigger2.player;
          let eff1 = get.damageEffect(target, trigger2.source, player2);
          if (trigger2.num > 1) {
            eff1 = Math.min(-1, eff1) * trigger2.num;
          }
          const eff2 = get.effect(player2, { name: "losehp" }, player2, player2) * trigger2.num;
          return eff2 > eff1;
        })(player, trigger)
      ).set("id", eventId).set("_global_waiting", true);
    },
    ai: { combo: "olsbliwen" }
  },
  //OL界吴国太
  olganlu: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    selectTarget: 2,
    delay: 0,
    filterTarget(card, player, target) {
      if (target.isMin()) {
        return false;
      }
      if (ui.selected.targets.length == 0) {
        return true;
      }
      if (!ui.selected.targets[0].hasCards("e") && !target.hasCards("e")) {
        return false;
      }
      const num = Math.abs(ui.selected.targets[0].countCards("e") - target.countCards("e"));
      return player.getDamagedHp() >= num || player.countDiscardableCards(player, "h") >= num;
    },
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const { targets } = event;
      const num = Math.abs(targets[0].countCards("e") - targets[1].countCards("e"));
      if (player.getDamagedHp() < num && player.hasDiscardableCards(player, "h")) {
        await player.chooseToDiscard({ position: "h", selectCard: num, forced: true });
      }
      await targets[0].swapEquip(targets[1]);
      await game.delayx();
    }
  },
  olbuyi: {
    audio: 2,
    trigger: {
      global: "dying"
    },
    filter(event, player) {
      return event.player.hp <= 0 && event.player.countCards("he") > 0;
    },
    logTarget: "player",
    async cost(event, trigger, player) {
      const target = trigger.player;
      let check;
      if (trigger.player.isUnderControl(true, player)) {
        check = player.hasCard((card) => {
          return get.type(card) != "basic";
        }, "he");
      } else {
        check = get.attitude(player, target) > 0;
      }
      event.result = await player.choosePlayerCard(target, get.prompt(event.name.slice(0, -5), target), "he").set("ai", (button) => {
        if (!get.event().check) {
          return 0;
        }
        if (get.event().target.isUnderControl(true, get.player())) {
          if (get.type(button.link) != "basic") {
            return 10 - get.value(button.link);
          }
          return 0;
        } else {
          return Math.random();
        }
      }).set("check", check).set("filterButton", (button) => {
        if (get.player() == get.event().target) {
          return lib.filter.cardDiscardable(button.link, get.player());
        }
        return true;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      await player.showCards(event.cards, get.translation(player) + "\u5BF9" + (player == target ? "\u81EA\u5DF1" : get.translation(target)) + "\u53D1\u52A8\u4E86\u3010\u8865\u76CA\u3011");
      if (get.type(event.cards[0]) != "basic") {
        await target.discard(event.cards[0]);
        await target.recover();
      }
    }
  },
  //OL界刘表（袁术
  olzishou: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed;
    },
    check(event, player) {
      return player.countCards("h") <= (player.hasSkill("olzongshi") ? player.maxHp : player.hp - 2) || player.skipList.includes("phaseUse") || !player.countCards("h", function(card) {
        return get.tag(card, "damage") && player.hasUseTarget(card);
      });
    },
    async content(event, trigger, player) {
      trigger.num += game.countGroup();
      player.when("phaseJieshuBegin").filter((evt) => evt.getParent() == trigger.getParent()).step(async () => {
        if (player.hasHistory("useCard", (evtx) => get.is.damageCard(evtx.card)) && player.countDiscardableCards(player, "he")) {
          await player.chooseToDiscard("he", game.countGroup(), true);
        }
      });
    },
    ai: { threaten: 1.5 }
  },
  olzongshi: {
    mod: {
      maxHandcard(player, num) {
        return num + game.countGroup();
      }
    },
    audio: 2,
    trigger: {
      player: "damageBegin4"
    },
    filter(event, player) {
      const source = event.source;
      if (!source || source == player || !source.isIn()) {
        return false;
      }
      return !player.getStorage("olzongshi_record").includes(source.group);
    },
    forced: true,
    logTarget: "source",
    async content(event, trigger, player) {
      const target = trigger.source;
      trigger.cancel();
      player.addSkill("olzongshi_record");
      player.markAuto("olzongshi_record", [target.group]);
      if (player.countGainableCards(target, "hej")) {
        await target.gainPlayerCard(player, "hej", true);
      }
    },
    ai: {
      filterDamage: true,
      skillTagFilter(player, tag, arg) {
        if (arg && arg.player && player.getStorage("olzongshi_record").includes(arg.player.group)) {
          return true;
        }
        return false;
      }
    },
    subSkill: {
      record: {
        charlotte: true,
        intro: {
          content: (storage, player) => `\u5DF2\u8BB0\u5F55\u52BF\u529B\uFF1A${get.translation(storage)}`
        }
      }
    }
  },
  //OL界李儒
  oljuece: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.hasPlayer((target) => target !== player && player.countCards("h") >= target.countCards("h"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return target !== player2 && player2.countCards("h") >= target.countCards("h");
      }).set("ai", (target) => {
        const player2 = get.player();
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      await event.targets[0].damage();
    }
  },
  olmieji: {
    audio: 2,
    inherit: "xinmieji",
    filter(event, player) {
      return player.countCards("h", { type: ["trick", "delay"] });
    },
    filterCard(card) {
      return get.type2(card) == "trick";
    },
    async content(event, trigger, player) {
      const { target, cards: cards2 } = event;
      player.$throw(cards2.length, 1e3);
      if (!target.countCards("he", (card) => lib.filter.cardDiscardable(card, target))) {
        return;
      }
      const result = await target.chooseToDiscard("he", true).set("prompt", "\u8BF7\u5F03\u7F6E\u4E00\u5F20\u9526\u56CA\u724C\uFF0C\u6216\u4F9D\u6B21\u5F03\u7F6E\u4E24\u5F20\u724C\u3002").forResult();
      if ((!result.cards || get.type(result.cards[0], "trick", result.cards[0].original == "h" ? target : false) != "trick") && target.countCards("he", (card) => lib.filter.cardDiscardable(card, target))) {
        await target.chooseToDiscard("he", true).set("prompt", "\u8BF7\u5F03\u7F6E\u7B2C\u4E8C\u5F20\u724C");
      }
    }
  },
  //OL界蔡夫人
  olqieting: {
    audio: 2,
    trigger: {
      global: "phaseEnd"
    },
    filter(event, player) {
      const target = event.player;
      if (target == player || !target.isIn()) {
        return false;
      }
      return !target.hasHistory("sourceDamage", (evt) => evt.player != target) || !target.hasHistory("useCard", (evt) => evt.targets && evt.targets.some((i) => i != target));
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      let num = 0;
      if (!target.hasHistory("useCard", (evt) => evt.targets && evt.targets.some((i) => i != target))) {
        num += 2;
      }
      if (!target.hasHistory("sourceDamage", (evt) => evt.player != target)) {
        num += 1;
      }
      const next = player.chooseButton([
        "\u7A83\u542C\uFF1A\u8BF7\u9009\u62E9" + (num > 1 ? "\u4E00\u81F3\u4E24" : "\u4E00") + "\u9879",
        [
          [
            ["move", "\u5C06" + get.translation(target) + "\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u88C5\u5907\u533A"],
            ["draw", "\u6478\u4E00\u5F20\u724C"]
          ],
          "textbutton"
        ]
      ]);
      next.set("selectButton", [1, num]);
      next.set("filterButton", (button) => {
        if (button.link == "move" && !get.event().getTrigger().player.countCards("e", (card) => {
          return get.player().canEquip(card);
        })) {
          return false;
        }
        return true;
      });
      next.set("ai", (button) => {
        const target2 = get.event().getTrigger().player, val = target2.hasSkillTag("noe") ? 6 : 0, player2 = get.player();
        if (button.link == "move" && (get.attitude(player2, target2) > 0 || !target2.countCards("e", function(card) {
          return player2.canEquip(card) && get.value(card, target2) > val && get.effect(player2, card, player2, player2) > 0;
        }))) {
          return 0;
        }
        return 1;
      });
      const { bool, links } = await next.forResult();
      event.result = {
        bool,
        cost_data: links
      };
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player, choices = event.cost_data;
      if (choices.includes("move")) {
        const { cards: cards2 } = await player.choosePlayerCard(target, "e", true).set("filterButton", (button) => {
          return get.player().canEquip(button.link);
        }).set("ai", (button) => {
          const player2 = get.player();
          return get.effect(player2, button.link, player2, player2);
        }).forResult();
        const card = cards2[0];
        target.$give(card, player, false);
        await game.delay(0.5);
        await player.equip(card);
      }
      if (choices.includes("draw")) {
        await player.draw();
      }
    }
  },
  //谋庞统
  olsbhongtu: {
    audio: 6,
    trigger: {
      global: "phaseAnyEnd"
    },
    filter(event, player) {
      let count = 0;
      player.checkHistory("gain", (evt) => {
        if (evt.getParent(event.name) !== event) {
          return;
        }
        count += evt.cards.length;
      });
      return count >= 2;
    },
    derivation: ["nzry_feijun", "qianxi"],
    check(event, player) {
      if (game.hasPlayer((current) => {
        return current !== player && get.attitude(player, current) > 0;
      })) {
        return true;
      }
      const eff = get.damageEffect(player, player, player, "fire");
      if (game.hasPlayer((current) => {
        return get.damageEffect(current, player, player, "fire") > eff && player.countCards("h", (card) => {
          return !current.hasUseTarget(card);
        }) >= 2 + (player.getHp() > 1);
      })) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      await player.draw(3);
      if (player.countCards("h") < 3 || !game.hasPlayer((current) => player != current)) {
        return;
      }
      let result = await player.chooseCardTarget({
        prompt: "\u9E3F\u56FE\uFF1A\u8BF7\u5C55\u793A\u4E09\u5F20\u624B\u724C\u5E76\u9009\u62E9\u4E00\u540D\u89D2\u8272",
        prompt2: "\u4F60\u9009\u62E9\u7684\u89D2\u8272\u987B\u9009\u62E9\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u7684\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u4F60\u968F\u673A\u5F03\u7F6E\u5176\u4E2D\u7684\u53E6\u4E00\u5F20\u724C",
        position: "h",
        filterCard: true,
        selectCard: 3,
        filterTarget: lib.filter.notMe,
        forced: true,
        hasFriend: game.hasPlayer((current) => {
          return current !== player && get.attitude(player, current) > 0;
        }),
        ai1(card) {
          const player2 = get.player(), val = player2.getUseValue(card);
          if (get.event().hasFriend) {
            if (ui.selected.cards.some((cardx) => {
              return player2.getUseValue(cardx) > 5;
            })) {
              return -val - get.value(card);
            }
            return val - 5;
          }
          if (game.hasPlayer((current) => {
            return get.attitude(get.player(), current) < 0 && !current.hasUseTarget(card);
          })) {
            return 100 - val;
          }
          return -val;
        },
        ai2(target2) {
          const att = get.attitude(get.player(), target2);
          if (!ui.selected.cards.length) {
            return 0;
          }
          if (ui.selected.cards.every((card) => !target2.hasUseTarget(card))) {
            return 10 * (get.damageEffect(target2, player, player, "fire") - get.damageEffect(player, player, player, "fire"));
          }
          return Math.max(...ui.selected.cards.map((card) => target2.getUseValue(card) * att));
        }
      }).forResult();
      if (!((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) || !((_b = result.targets) == null ? void 0 : _b.length)) {
        return;
      }
      const {
        targets: [target],
        cards: cards2
      } = result;
      player.line(target, "green");
      await player.showCards(cards2, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u9E3F\u56FE\u3011`);
      const numbers = cards2.map((card) => get.number(card, player)).toUniqued();
      const min = Math.min(...numbers);
      const max = Math.max(...numbers);
      result = await target.chooseButton([
        `\u9E3F\u56FE\uFF1A\u662F\u5426\u4F7F\u7528${get.translation(player)}\u5C55\u793A\u7684\u5176\u4E2D\u4E00\u5F20\u724C\uFF1F`,
        [
          cards2.map((card) => [
            card,
            (() => {
              const num = get.number(card, player);
              if (cards2.every((cardx) => {
                return cardx === card || get.number(cardx) < num;
              })) {
                return get.translation("nzry_feijun");
              } else if (cards2.every((cardx) => {
                return cardx === card || get.number(cardx) > num;
              })) {
                return "\u624B\u724C\u4E0A\u9650";
              } else if (num != min && num != max) {
                return get.translation("qianxi");
              } else {
                return "";
              }
            })()
          ]),
          (item, type, position, noclick, node) => {
            node = ui.create.buttonPresets.card(item[0], type, position, noclick);
            game.createButtonCardsetion(item[1], node);
            return node;
          }
        ]
      ]).set("filterButton", (button) => {
        const player2 = get.player(), card = button.link;
        const cardx = get.autoViewAs(
          {
            name: get.name(card),
            nature: get.nature(card)
          },
          [card]
        );
        return player2.hasUseTarget(cardx, null, false);
      }).set("ai", (button) => {
        return get.player().getUseValue(button.link);
      }).forResult();
      if (!((_c = result == null ? void 0 : result.links) == null ? void 0 : _c.length)) {
        for (const current of [target, player]) {
          if (!current.isIn()) {
            continue;
          }
          player.line(current, "fire");
          await current.damage("fire");
        }
      } else {
        const {
          links: [card]
        } = result;
        cards2.remove(card);
        const cardx = get.autoViewAs(
          {
            name: get.name(card),
            nature: get.nature(card)
          },
          [card]
        );
        const next = target.chooseUseTarget(cardx, [card], true, false);
        if (card.name === cardx.name && get.is.sameNature(card, cardx, true)) {
          next.set("viewAs", false);
        }
        await next;
        const restCards = cards2.filter((card2) => {
          return get.owner(card2) === player && get.position(card2) === "h" && lib.filter.cardDiscardable(card2, player, "olsbhongtu");
        });
        if (restCards.length) {
          await player.discard(restCards.randomGet());
        }
        const num = get.number(card, player);
        let skill = null;
        if (cards2.every((cardx2) => {
          if (cardx2 === card) {
            return true;
          }
          return get.number(cardx2) < num;
        })) {
          skill = "nzry_feijun";
        } else if (cards2.every((cardx2) => {
          if (cardx2 === card) {
            return true;
          }
          return get.number(cardx2) > num;
        })) {
          target.addSkill("olsbhongtu_limit");
          if (!target.storage.olsbhongtu_limit) {
            target.storage.olsbhongtu_limit = [0, 0];
          }
          target.storage.olsbhongtu_limit[0] += 2;
          target.markSkill("olsbhongtu_limit");
        } else if (num != min && num != max) {
          skill = "qianxi";
        }
        if (skill) {
          let skillName = `olsbhongtu_${player.playerid}`;
          await target.addAdditionalSkills(skillName, [skill], true);
          delete target.storage.olsbhongtu_phased;
          target.when({ player: "phaseBegin" }).step(async () => {
            target.storage.olsbhongtu_phased = true;
          });
          target.when({ player: "phaseEnd" }, false).filter(() => {
            return target.storage.olsbhongtu_phased;
          }).assign({
            firstDo: true,
            priority: Infinity
          }).step(async () => {
            delete target.storage.olsbhongtu_phased;
            target.removeAdditionalSkills(skillName);
          }).finish();
        }
      }
    },
    subSkill: {
      limit: {
        markimage: "image/card/handcard.png",
        intro: {
          content(storage, player) {
            return "\u624B\u724C\u4E0A\u9650+" + storage[0];
          }
        },
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.storage.olsbhongtu_limit[0];
          }
        },
        trigger: { player: "phaseEnd" },
        silent: true,
        lastDo: true,
        async content(event, trigger, player) {
          const skillName = event.name;
          player.storage[skillName] = [player.storage[skillName][1], 0];
          if (!player.storage[skillName][0]) {
            player.removeSkill(skillName);
          }
        }
      }
    }
  },
  olsbqiwu: {
    audio: 6,
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      if (!event.source) {
        return false;
      }
      if (event.source !== player && !event.source.inRangeOf(player)) {
        return false;
      }
      return game.getGlobalHistory(
        "everything",
        (evt) => {
          return evt.name == "damage" && evt.player == player;
        },
        event
      ).indexOf(event) === 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt(event.skill), `\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u7EA2\u8272\u724C\uFF0C\u9632\u6B62${get.translation(trigger.source)}\u5BF9\u4F60\u9020\u6210\u7684${trigger.num}\u70B9\u4F24\u5BB3\u3002`, "chooseonly", { color: "red" }, "he").set("ai", (card) => {
        if (get.event().goon) {
          return 6 - get.value(card);
        }
        return 0;
      }).set("goon", get.damageEffect(player, trigger.source, player) < 0).forResult();
    },
    async content(event, trigger, player) {
      await player.discard(event.cards);
      trigger.cancel();
    }
  },
  //法正
  olxuanhuo: {
    audio: 2,
    trigger: { player: "phaseDrawEnd" },
    filter(event, player) {
      return player.countCards("he") > 1 && game.hasPlayer((target) => target != player);
    },
    async cost(event, trigger, player) {
      const ai2 = function(target) {
        const player2 = _status.event.player;
        if (!game.hasPlayer((current) => {
          return current != player2 && current != target;
        })) {
          return get.effect(target, new lib.element.VCard({ name: "shunshou_copy2" }), player2, player2);
        }
        if (get.attitude(player2, target) <= 0) {
          return 0;
        }
        let num = target.getUseValue(new lib.element.VCard({ name: "sha", isCard: true }), false);
        if (target.hasSkillTag("nogain")) {
          num /= 4;
        }
        return num;
      };
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard: true,
        selectCard: 2,
        position: "he",
        filterTarget: lib.filter.notMe,
        goon: game.hasPlayer(function(current) {
          return current != player && ai2(player) > 0;
        }),
        ai1(card) {
          if (!_status.event.goon && game.countPlayer((target) => target != _status.event.player) > 1) {
            return 0;
          }
          return 7 - get.value(card);
        },
        ai2
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.give(event.cards, target);
      if (game.hasPlayer(function(current) {
        return current != player && current != target;
      })) {
        const result2 = await player.chooseTarget(
          function(card, player2, target2) {
            return target2 != player2 && target2 != _status.event.target;
          },
          "\u8BF7\u9009\u62E9" + get.translation(target) + "\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807",
          true
        ).set("target", target).set("ai", function(target2) {
          const evt = _status.event, card = new lib.element.VCard({ name: "sha", isCard: true });
          if (!evt.target.canUse(card, target2, false)) {
            return 0;
          }
          return get.effect(target2, card, evt.target, evt.player);
        }).set("target", target).forResult();
        if (result2.bool) {
          const target2 = result2.targets[0];
          player.line(target2);
          const result = await target.chooseToUse(
            function(card, player2, event2) {
              if (get.name(card) != "sha") {
                return false;
              }
              return lib.filter.filterCard.apply(this, arguments);
            },
            "\u7729\u60D1\uFF1A\u5BF9" + get.translation(target2) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u4EE4" + get.translation(player) + "\u89C2\u770B\u5E76\u83B7\u5F97\u4F60\u7684\u4E24\u5F20\u724C"
          ).set("filterTarget", function(card, player2, target3) {
            if (target3 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
              return false;
            }
            return lib.filter.targetEnabled.apply(this, arguments);
          }).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("sourcex", target2).forResult();
          if (result.bool) {
            return;
          }
        }
      }
      await player.gainPlayerCard(target, 2, "he", true, "visible");
    },
    ai: { expose: 0.15 }
  },
  olenyuan: {
    audio: 2,
    group: ["olenyuan1", "olenyuan2"]
  },
  olenyuan1: {
    inherit: "xinenyuan1",
    sourceSkill: "olenyuan"
  },
  olenyuan2: {
    inherit: "xinenyuan2",
    sourceSkill: "olenyuan",
    prompt2: (event) => "\u4EE4" + get.translation(event.source) + "\u4EA4\u7ED9\u4F60\u4E00\u5F20\u7EA2\u8272\u624B\u724C\u6216\u5931\u53BB1\u70B9\u4F53\u529B",
    async content(event, trigger, player) {
      const result = await trigger.source.chooseToGive(
        "\u6069\u6028\uFF1A\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u7EA2\u8272\u624B\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B",
        (card, player2) => {
          return get.color(card) == "red";
        },
        "h",
        player
      ).set("ai", (card) => {
        const { player: player2, target } = get.event();
        if (get.effect(player2, { name: "losehp" }, player2, player2) >= 0) {
          return 0;
        }
        if (get.attitude(target, player2) > 0) {
          return 11 - get.value(card);
        }
        return 7 - get.value(card);
      }).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        await trigger.source.loseHp();
      }
    }
  },
  //王异
  olzhenlie: {
    audio: 2,
    inherit: "zhenlie",
    async content(event, trigger, player) {
      const target = trigger.player;
      if (get.attitude(player, target) < 0 && target.countDiscardableCards(player, "he")) {
        player.addTempSkill("zhenlie_lose");
      }
      await player.loseHp();
      player.removeSkill("zhenlie_lose");
      trigger.getParent().excluded.add(player);
      if (!player.isIn()) {
        return;
      }
      const goon = target.hasCard((card) => {
        if (get.position(card) == "h") {
          return true;
        }
        return lib.filter.canBeGained(card, player, target);
      }, "he");
      if (goon || !player.hasSkill("olzhenlie_effect")) {
        let result;
        if (goon && !player.hasSkill("olzhenlie_effect")) {
          result = await player.chooseControl().set("choiceList", ["\u83B7\u5F97" + get.translation(target) + "\u7684\u4E00\u5F20\u724C", "\u4E8E\u672C\u56DE\u5408\u7684\u7ED3\u675F\u9636\u6BB5\u53D1\u52A8\u4E00\u6B21\u3016\u79D8\u8BA1\u3017"]).set("ai", () => {
            const player2 = get.event().player, target2 = get.event().getTrigger().player;
            return get.effect(target2, { name: "shunshou_copy2" }, player2, player2) > get.effect(player2, { name: "draw" }, player2, player2) * player2.getDamagedHp() ? 0 : 1;
          }).forResult();
        } else {
          result = { index: goon ? 0 : 1 };
        }
        if (result.index == 0) {
          await player.gainPlayerCard({ target, position: "he", forced: true });
        } else {
          player.addTempSkill("olzhenlie_effect");
          player.addMark("olzhenlie_effect", 1, false);
        }
      }
    },
    subSkill: {
      effect: {
        audio: "olzhenlie",
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u56DE\u5408\u7684\u7ED3\u675F\u9636\u6BB5\u989D\u5916\u53D1\u52A8\u4E00\u6B21\u3016\u79D8\u8BA1\u3017" },
        trigger: { global: "phaseJieshuBegin" },
        filter(event, player) {
          if (player.isHealthy()) {
            return false;
          }
          return player.hasMark("olzhenlie_effect");
        },
        forced: true,
        inherit: "olmiji"
      }
    },
    derivation: "olmiji"
  },
  olmiji: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    filter(event, player) {
      return player.isDamaged();
    },
    async content(event, trigger, player) {
      var _a, _b;
      if (!player.isDamaged()) return;
      let num = player.getDamagedHp();
      await player.draw(num);
      if (player.countCards("he") && game.hasPlayer((target) => target != player)) {
        if (_status.connectMode) {
          game.broadcastAll(() => _status.noclearcountdown = true);
        }
        let given_map = [];
        while (num > 0 && player.hasCard((card) => !card.hasGaintag("olsujian_given"), "he") && game.hasPlayer((current) => current != player)) {
          const result = await player.chooseCardTarget({
            filterCard(card, player2) {
              return !card.hasGaintag("olsujian_given");
            },
            selectCard: [1, num],
            position: "he",
            filterTarget: lib.filter.notMe,
            prompt: "\u79D8\u8BA1\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u5361\u724C\u548C\u76EE\u6807",
            prompt2: "\uFF08\u8FD8\u53EF\u5206\u914D" + num + "\u5F20\uFF09",
            ai1(card) {
              return !ui.selected.cards.length && card.name == "du" ? 1 : 0;
            },
            ai2(target) {
              const player2 = get.event().player;
              const card = ui.selected.cards[0];
              if (card) {
                return get.value(card, target) * get.attitude(player2, target);
              }
              return 0;
            },
            allowChooseAll: true
          }).forResult();
          if (((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
            const {
              cards: cards2,
              targets: [target]
            } = result;
            num -= cards2.length;
            if (given_map.some((i) => i[0] == target)) {
              given_map[given_map.indexOf(given_map.find((i) => i[0] == target))][1].addArray(cards2);
            } else {
              given_map.push([target, cards2]);
            }
            player.addGaintag(cards2, "olsujian_given");
          } else {
            break;
          }
        }
        if (_status.connectMode) {
          game.broadcastAll(() => {
            delete _status.noclearcountdown;
            game.stopCountChoose();
          });
        }
        if (given_map.length) {
          await game.loseAsync({
            gain_list: given_map,
            player,
            cards: given_map.slice().flatMap((list) => list[1]),
            giver: player,
            animate: "giveAuto"
          }).setContent("gaincardMultiple");
        }
      }
    }
  },
  //程普
  dclihuo: {
    audio: "relihuo",
    trigger: { player: "useCard1" },
    filter(event, player) {
      return event.card.name == "sha" && !game.hasNature(event.card, "fire");
    },
    check(event, player) {
      let card = new lib.element.VCard(get.copy(event.card));
      game.setNature(card, "fire");
      const eff1 = event.targets.reduce((sum, target) => {
        return sum + get.effect(target, event.card, player, player);
      }, 0);
      let targets = event.targets.slice();
      if (get.info("lihuo2").filter(event, player)) {
        let targetx = game.filterPlayer((target) => {
          return !targets.includes(target) && player.canUse(card, target) && get.effect(target, card, player, player) > 0;
        });
        if (targetx.length) {
          targets.add(
            targetx.sort((a, b) => {
              return get.effect(b, card, player, player) - get.effect(a, card, player, player);
            })[0]
          );
        }
      }
      const eff2 = targets.reduce((sum, target) => {
        return sum + get.effect(target, card, player, player);
      }, 0);
      return eff2 > eff1;
    },
    async content(event, trigger, player) {
      game.log(player, "\u5C06", trigger.card, "\u6539\u4E3A\u4E86\u706B\u5C5E\u6027");
      game.setNature(trigger.card, "fire");
      player.when("useCardAfter").filter((evt) => evt == trigger).step(async (event2, trigger2, player2) => {
        if (game.hasPlayer2((target) => {
          return target.getHistory("damage", (evt) => evt.card && evt.card == trigger2.card).length;
        })) {
          const result = await player2.chooseToDiscard("he", "\u75A0\u706B\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B").set("ai", (card) => {
            const player3 = get.event().player, cards2 = player3.getCards("h");
            if ((get.name(card) == "tao" || get.name(card) == "jiu") && lib.filter.cardSavable(card, player3, player3)) {
              return -1;
            }
            if (player3.hp <= 1) {
              if (cards2.length < player3.getEnemies().length && player3.hasCard((cardx) => {
                return (get.name(cardx) == "tao" || get.name(cardx) == "jiu") && lib.filter.cardSavable(cardx, player3, player3);
              }, "hs")) {
                return 7 - get.value(card);
              }
              return -1;
            }
            return 24 - 5 * cards2.length - 2 * Math.min(4, player3.getHp()) - get.value(card);
          }).forResult();
          if (!result.bool) {
            await player2.loseHp();
          }
        }
      });
    },
    ai: { fireAttack: true },
    group: "dclihuo_add",
    subSkill: {
      add: {
        inherit: "lihuo2",
        sourceSkill: "dclihuo",
        audio: "dclihuo"
      }
    }
  },
  olchunlao: {
    audio: "chunlao",
    audioname: ["xin_chengpu"],
    trigger: { global: ["loseAfter", "loseAsyncAfter"] },
    filter(event, player) {
      if (event.type != "discard" || event.getlx === false) {
        return false;
      }
      if (player.getExpansions("olchunlao").length >= 9) {
        return false;
      }
      return game.hasPlayer((target) => {
        var _a, _b;
        if (![player.getPrevious(), player, player.getNext()].includes(target)) {
          return false;
        }
        return (_b = (_a = event.getl(target)) == null ? void 0 : _a.cards2) == null ? void 0 : _b.some((i) => i.name == "sha" && get.position(i) == "d");
      });
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      const cards2 = game.filterPlayer((target) => {
        var _a, _b;
        if (![player.getPrevious(), player, player.getNext()].includes(target)) {
          return false;
        }
        return (_b = (_a = trigger.getl(target)) == null ? void 0 : _a.cards2) == null ? void 0 : _b.some((i) => i.name == "sha" && get.position(i) == "d");
      }).map((target) => {
        return trigger.getl(target).cards2.filter((i) => i.name == "sha" && get.position(i) == "d");
      }).flat().unique();
      const gain = cards2.slice(0, Math.min(cards2.length, 9 - player.getExpansions("olchunlao").length));
      if (gain.length) {
        const gainEvent = player.addToExpansion(gain, "gain2");
        gainEvent.gaintag.add("olchunlao");
        await gainEvent;
      }
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (_status.currentPhase != player) {
            return;
          }
          if (card.name == "sha" && !player.getExpansions("olchunlao").length && target.hp > 1) {
            return "zeroplayertarget";
          }
        }
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      var cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    group: ["olchunlao_save"],
    subSkill: {
      save: {
        inherit: "chunlao2",
        filter(event, player) {
          const num = player.getRoundHistory("useCard", (evt) => {
            var _a, _b, _c;
            return ((_a = evt.card) == null ? void 0 : _a.name) == "jiu" && ((_c = (_b = evt.card) == null ? void 0 : _b.storage) == null ? void 0 : _c.olchunlao);
          }).length + 1;
          return event.type == "dying" && event.dying && event.dying.hp <= 0 && player.getExpansions("olchunlao").length >= num;
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          const num = player.getRoundHistory("useCard", (evt) => {
            var _a, _b, _c;
            return ((_a = evt.card) == null ? void 0 : _a.name) == "jiu" && ((_c = (_b = evt.card) == null ? void 0 : _b.storage) == null ? void 0 : _c.olchunlao);
          }).length + 1;
          const { bool, links } = await player.chooseCardButton(get.translation("olchunlao"), player.getExpansions("olchunlao"), num).forResult();
          if (bool) {
            player.logSkill("olchunlao", target);
            await player.loseToDiscardpile(links);
            event.type = "dying";
            await target.useCard({ name: "jiu", isCard: true, storage: { olchunlao: true } }, target);
          }
        },
        ai: {
          save: true,
          skillTagFilter(player) {
            const num = player.getRoundHistory("useCard", (evt) => {
              var _a, _b, _c;
              return ((_a = evt.card) == null ? void 0 : _a.name) == "jiu" && ((_c = (_b = evt.card) == null ? void 0 : _b.storage) == null ? void 0 : _c.olchunlao);
            }).length + 1;
            return player.getExpansions("olchunlao").length >= num;
          },
          order: 6,
          result: { target: 1 }
        }
      },
      gain: {
        audio: "chunlao",
        audioname: ["xin_chengpu"],
        trigger: { global: "loseHpEnd" },
        filter(event, player) {
          return player.getExpansions("olchunlao").length;
        },
        async cost(event, trigger, player) {
          const cards2 = player.getExpansions("olchunlao");
          event.result = await player.chooseButton(["###" + get.prompt("olchunlao") + "###\u83B7\u5F97\u81F3\u591A\u4E24\u5F20\u201C\u9187\u201D\uFF1F", cards2], [1, 2]).set("ai", (button) => {
            const player2 = get.event().player;
            return player2.hasSha() ? 0 : get.value(button.link);
          }).forResult();
          if (event.result.bool) {
            event.result.cards = event.result.links;
          }
        },
        async content(event, trigger, player) {
          await player.gain(event.cards, player, "give");
        }
      }
    }
  },
  //虞翻
  olzongxuan: {
    audio: 2,
    trigger: { global: ["loseAfter", "loseAsyncAfter"] },
    filter(event, player) {
      if (event.type != "discard" || event.getlx === false) {
        return false;
      }
      return get.info("olzongxuan").getCards(event, player).length;
    },
    check(event, player) {
      if (event.getParent(3).name != "phaseDiscard") {
        return false;
      }
      const cards2 = get.info("olzongxuan").getCards(event, player);
      return game.hasPlayer((target) => {
        if (cards2.some((i) => get.type(i, null, target) == "equip") && (get.attitude(player, target) > 0 || get.recoverEffect(target, player, player) > 0)) {
          return true;
        }
        if (cards2.some((i) => get.type(i, null, target) != "equip") && target.getHp() >= player.getHp() && get.effect(target, { name: "losehp" }, player, player) > 0) {
          return true;
        }
        return false;
      });
    },
    async content(event, trigger, player) {
      const { bool, moved } = await player.chooseToMove("\u7EB5\u7384\uFF1A\u5C06\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876", true).set("list", [["\u672C\u6B21\u5F03\u7F6E\u7684\u724C", get.info("olzongxuan").getCards(trigger, player)], ["\u724C\u5806\u9876"]]).set("filterOk", (moved2) => moved2[1].length).set("processAI", (list) => {
        const player2 = get.event().player;
        const cards2 = list[0][1].slice(), cards22 = cards2.filter((card) => {
          return game.hasPlayer((target) => {
            if (get.type(card, null, target) == "equip" && (get.attitude(player2, target) > 0 || get.recoverEffect(target, player2, player2) > 0)) {
              return true;
            }
            if (get.type(card, null, target) != "equip" && target.getHp() >= player2.getHp() && get.effect(target, { name: "losehp" }, player2, player2) > 0) {
              return true;
            }
            return false;
          });
        }), cards3 = cards22.length ? cards22.randomGet() : cards2.randomGet();
        return [[], [cards3]];
      }).forResult();
      if (bool) {
        let cards2 = moved[1].slice();
        game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
        await game.cardsGotoPile(cards2.reverse(), "insert");
      }
    },
    getCards(event, player) {
      let cards2 = [];
      for (const target of [player, player.getPrevious()]) {
        const evt = event.getl(target);
        if (evt && evt.cards2 && evt.cards2.some((i) => get.position(i) == "d")) {
          if (target == player || target.getHistory("lose", (evt2) => {
            return evt2.type == "discard" && evt2.getlx !== false;
          }).indexOf(event) == 0) {
            cards2.addArray(evt.cards2.filter((i) => get.position(i) == "d"));
          }
        }
      }
      return cards2;
    }
  },
  olzhiyan: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return event.player == player || event.player == player.getPrevious();
    },
    direct: true,
    async content(event, trigger, player) {
      const { bool, targets } = await player.chooseTarget(get.prompt2("olzhiyan")).set("ai", (target) => {
        const player2 = get.event().player, cards2 = get.event().cards;
        if (!cards2.length) {
          return 0;
        }
        const card = cards2[0], att = get.attitude(player2, target);
        if (get.type(card, null, target) == "equip" && (get.attitude(player2, target) > 0 || get.recoverEffect(target, player2, player2) > 0)) {
          return get.recoverEffect(target, player2, player2) * 20 + att / 114514;
        }
        if (get.type(card, null, target) != "equip") {
          if (target.getHp() !== player2.getHp()) {
            return get.effect(target, { name: "losehp" }, player2, player2) * 20 - att / 114514;
          }
          return get.effect(target, { name: "draw" }, player2, player2);
        }
        return 0;
      }).set("cards", Array.from(ui.cardPile.childNodes || []) || []).forResult();
      if (bool) {
        const target = targets[0];
        player.logSkill("olzhiyan", target);
        const result = (await target.draw("visible").forResult()).cards;
        if (result) {
          const card = result[0];
          if (get.type(card, null, target) == "equip") {
            if (target.getCards("h").includes(card) && target.hasUseTarget(card)) {
              const { bool: bool2 } = await target.chooseUseTarget(card, true, "nopopup").forResult();
              if (bool2) {
                await target.recover();
              }
            }
          } else if (target.getHp() !== player.getHp()) {
            await target.loseHp();
          }
        }
      }
    },
    ai: { expose: 0.2 }
  },
  //OL谋袁绍
  //真·四世三公——袁神，启动
  olsbhetao: {
    audio: 6,
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      return event.player != player && event.isFirstTarget && event.targets.length > 1 && player.countCards("he", (card) => {
        if (get.position(card) == "h" && _status.connectMode) {
          return true;
        }
        return get.color(card) == get.color(event.card) && lib.filter.cardDiscardable(card, player);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const { bool, cards: cards2, targets } = await player.chooseCardTarget({
        prompt: get.prompt("olsbhetao"),
        filterCard(card, player2) {
          return get.color(card) == get.color(get.event().getTrigger().card) && lib.filter.cardDiscardable(card, player2);
        },
        position: "he",
        filterTarget(card, player2, target) {
          return get.event().getTrigger().targets.includes(target);
        },
        ai1(card) {
          return 7.5 - get.value(card);
        },
        ai2(target) {
          const player2 = get.event().player, trigger2 = get.event().getTrigger();
          const att = get.attitude(player2, target), eff = get.effect(target, trigger2.card, trigger2.player, player2);
          if (trigger2.card.name == "tiesuo") {
            return eff > 0 ? 0 : get.sgn(att) * (2 + get.sgn(att));
          }
          const sum = trigger2.targets.reduce((i, j) => i + get.effect(j, trigger2.card, trigger2.player, player2), 0);
          return eff * 2 - sum;
        }
      }).set("prompt2", "\u5F03\u7F6E\u4E00\u5F20" + get.translation(get.color(trigger.card)) + "\u724C\uFF0C\u4EE4" + get.translation(trigger.card) + "\u6539\u4E3A\u5BF9\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u7ED3\u7B97\u4E24\u6B21").forResult();
      if (bool) {
        const target = targets[0];
        player.logSkill("olsbhetao", target);
        player.changeSkin({ characterName: "ol_sb_yuanshao" }, "ol_sb_yuanshao");
        player.discard(cards2);
        trigger.getParent().effectCount++;
        trigger.getParent().excluded.addArray(game.filterPlayer((i) => trigger.targets.includes(i) && target != i));
      }
    },
    ai: { threaten: 3.5 },
    global: "olsbhetao_ai",
    subSkill: {
      ai: {
        ai: {
          effect: {
            player_use(card, player) {
              if (typeof card != "object" || !game.hasPlayer((target) => {
                return target.hasSkill("olsbhetao") && (get.attitude(player, target) < 0 || get.attitude(target, player) < 0);
              }) || game.countPlayer((target) => {
                return player.canUse(card, target);
              }) < 2) {
                return;
              }
              const select = get.info(card).selectTarget;
              let range;
              if (select == void 0) {
                range = [1, 1];
              } else if (typeof select == "number") {
                range = [select, select];
              } else if (get.itemtype(select) == "select") {
                range = select;
              } else if (typeof select == "function") {
                range = select(card, player);
                if (typeof range == "number") {
                  range = [range, range];
                }
              }
              game.checkMod(card, player, range, "selectTarget", player);
              if (range[1] == -1 || range[1] > 1 && ui.selected.targets && ui.selected.targets.length) {
                return "zeroplayertarget";
              }
            }
          }
        }
      }
    }
  },
  olsbshenli: {
    audio: 6,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (!player.isPhaseUsing() || player.hasSkill("olsbshenli_used")) {
        return false;
      }
      return event.card.name == "sha" && game.hasPlayer((target) => {
        return !event.targets.includes(target) && player.canUse(event.card, target, false);
      }) && event.isFirstTarget;
    },
    check(event, player) {
      const targets = game.filterPlayer((target) => player.canUse(event.card, target, false));
      const num1 = event.targets.reduce((sum2, target) => sum2 + get.effect(target, event.card, player, player), 0);
      const num2 = targets.reduce((sum2, target) => sum2 + get.effect(target, event.card, player, player), 0);
      if (num2 >= num1) {
        return true;
      }
      let num = event.baseDamage || 1;
      if (event.extraDamage) {
        num += event.extraDamage;
      }
      let extra_num = 0;
      for (const target of targets) {
        if (target.mayHaveShan(player, "use") && !player.hasSkillTag(
          "directHit_ai",
          true,
          {
            target,
            card: event.card
          },
          true
        )) {
          if (player.hasSkillTag("jueqing", false, target)) {
            extra_num--;
          } else if (target.hasSkillTag("filterDamage", null, {
            player: event.player,
            card: event.card
          })) {
            extra_num++;
          }
        } else {
          extra_num += num;
        }
      }
      const sum = targets.length + extra_num;
      return num2 + (sum > player.countCards("h") ? Math.min(5, sum) : 0) + (sum > player.getHp() ? num2 : 0) >= num1;
    },
    async content(event, trigger, player) {
      player.changeSkin({ characterName: "ol_sb_yuanshao" }, "ol_sb_yuanshao_shadow");
      player.addTempSkill(event.name + "_used", "phaseUseAfter");
      trigger.getParent().targets.addArray(
        game.filterPlayer((target) => {
          return !trigger.targets.includes(target) && player.canUse(trigger.card, target, false);
        })
      );
      player.when("useCardAfter").filter((evt) => evt == trigger.getParent()).step(async (event2, trigger2, player2) => {
        const sum = player2.getHistory("sourceDamage", (evt) => evt.card && evt.card == trigger2.card).reduce((num, evt) => {
          return num + evt.num;
        }, 0);
        const bool = sum > player2.countCards("h"), goon = sum > player2.getHp();
        if (bool) {
          await player2.draw(Math.min(5, sum));
        }
        if (goon) {
          const targets = game.filterPlayer((target) => trigger2.targets.includes(target) && player2.canUse(trigger2.card, target, false));
          if (targets.length && (!trigger2.cards || !trigger2.cards.length || trigger2.cards.every((card) => {
            return !get.owner(card);
          }))) {
            await player2.useCard(trigger2.card, trigger2.cards, targets, false);
          }
        }
      });
    },
    ai: { threaten: 3.5 },
    subSkill: { used: { charlotte: true } }
  },
  olsbyufeng: {
    audio: 3,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      const card = get.cardPile("sizhaojian", "field") || game.createCard2("sizhaojian", "diamond", 6);
      return (event.name != "phase" || game.phaseNumber == 0) && player.canEquip(card, true);
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      if (lib.card.sizhaojian.inShanShanFestival()) {
        game.broadcastAll(() => lib.inpile.add("sizhaojian"));
      }
      const card = get.cardPile("sizhaojian", "field") || game.createCard2("sizhaojian", "diamond", 6);
      if (get.owner(card)) {
        get.owner(card).$give(card, player, false);
      } else {
        player.$gain2(card, false);
        await game.delayx();
      }
      player.equip(card);
    },
    subSkill: {
      block: {
        mod: {
          cardEnabled(card, player) {
            if (!player.storage.olsbyufeng_block) {
              return;
            }
            const storage = player.getStorage("olsbyufeng_block");
            let evt = get.event();
            if (evt.name != "chooseToUse") {
              evt = evt.getParent("chooseToUse");
            }
            if (!evt || !evt.respondTo || !storage.some((i) => i.cardid == evt.respondTo[1].cardid)) {
              return;
            }
            const num = get.number(card);
            if (num != "unsure" && typeof num == "number" && num < get.number(evt.respondTo[1])) {
              return false;
            }
          }
        },
        onremove(player) {
          delete player.storage.olsbyufeng_block;
        },
        charlotte: true,
        trigger: {
          player: ["damageBefore", "damageCancelled", "damageZero"],
          target: ["shaMiss", "useCardToExcluded", "useCardToEnd"],
          global: ["useCardEnd"]
        },
        filter(event, player) {
          const evt = event.getParent("useCard", true, true);
          if (evt && evt.effectedCount < evt.effectCount) {
            return false;
          }
          if (!event.card || !player.storage.olsbyufeng_block) {
            return false;
          }
          return player.getStorage("olsbyufeng_block").includes(event.card);
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.unmarkAuto(event.name, [trigger.card]);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
        }
      }
    }
  },
  sizhaojian_skill: {
    equipSkill: true,
    mod: {
      aiOrder(player, card, num) {
        if (card.name == "sha" && typeof get.number(card) == "number") {
          return num + get.number(card) / 114514;
        }
      }
    },
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name == "sha" && typeof get.number(event.card) == "number";
    },
    forced: true,
    locked: false,
    logTarget: "target",
    async content(event, trigger, player) {
      const target = trigger.target;
      target.addTempSkill("olsbyufeng_block");
      target.markAuto("olsbyufeng_block", [trigger.card]);
    }
  },
  olsbshishou: {
    audio: 6,
    trigger: {
      global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      if (player.getEquip(1)) {
        return false;
      }
      const card = get.cardPile("sizhaojian", "field") || game.createCard2("sizhaojian", "diamond", 6);
      if (!player.canEquip(card, true)) {
        return false;
      }
      return game.hasPlayer((target) => {
        if (target == player || target.group != "qun") {
          return false;
        }
        const evt = event.getl(target);
        return evt && evt.player == target && evt.es && evt.es.length > 0;
      });
    },
    direct: true,
    zhuSkill: true,
    async content(event, trigger, player) {
      const targets = game.filterPlayer((target) => {
        if (target == player || target.group != "qun") {
          return false;
        }
        const evt = trigger.getl(target);
        return evt && evt.player == target && evt.es && evt.es.length > 0;
      }).sortBySeat();
      const card = get.cardPile("sizhaojian", "field") || game.createCard2("sizhaojian", "diamond", 6);
      for (const target of targets) {
        const { bool } = await target.chooseBool(get.prompt("olsbshishou", player), "\u5C06" + get.translation(card) + "\u7F6E\u5165" + get.translation(player) + "\u7684\u88C5\u5907\u533A\u4E2D").set("choice", get.attitude(target, player) > 0).forResult();
        if (bool) {
          target.logSkill("olsbshishou", player);
          if (get.owner(card)) {
            get.owner(card).$give(card, player, false);
          } else {
            player.$gain2(card, false);
            await game.delayx();
          }
          player.equip(card);
          break;
        }
      }
    }
  },
  //界高顺
  olxianzhen: {
    audio: "rexianzhen",
    inherit: "xianzhen",
    async content(event, trigger, player) {
      const target = event.target;
      const { bool } = await player.chooseToCompare(target).forResult();
      if (bool) {
        player.markAuto("olxianzhen_effect", [target]);
        player.addTempSkill("olxianzhen_effect");
      } else {
        player.markAuto("olxianzhen_buff", [target]);
        player.addTempSkill("olxianzhen_buff");
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        audio: "rexianzhen",
        mod: {
          targetInRange(card, player, target) {
            if (player.getStorage("olxianzhen_effect").includes(target)) {
              return true;
            }
          },
          cardUsableTarget(card, player, target) {
            if (player.getStorage("olxianzhen_effect").includes(target)) {
              return true;
            }
          }
        },
        trigger: { player: "useCard2" },
        filter(event, player) {
          if (event.card.name != "sha" && get.type(event.card) != "trick") {
            return false;
          }
          if (!Array.isArray(event.targets)) {
            return false;
          }
          return game.hasPlayer((target) => {
            if (!player.getStorage("olxianzhen_effect").includes(target)) {
              return false;
            }
            return !event.targets.includes(target) && lib.filter.targetEnabled2(event.card, player, target);
          });
        },
        async cost(event, trigger, player) {
          const targets = game.filterPlayer((target) => {
            if (!player.getStorage("olxianzhen_effect").includes(target)) {
              return false;
            }
            return !trigger.targets.includes(target) && lib.filter.targetEnabled2(trigger.card, player, target);
          });
          if (targets.length == 1) {
            const target = targets[0];
            const { bool } = await player.chooseBool(get.prompt(event.skill, target), "\u4EE4" + get.translation(target) + "\u4E5F\u6210\u4E3A" + get.translation(trigger.card) + "\u7684\u76EE\u6807").forResult();
            event.result = { bool, targets };
          } else {
            event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4EFB\u610F\u540D\u3010\u9677\u9635\u3011\u62FC\u70B9\u6210\u529F\u7684\u76EE\u6807\u89D2\u8272\u4E5F\u6210\u4E3A" + get.translation(trigger.card) + "\u7684\u76EE\u6807", (card, player2, target) => {
              const trigger2 = get.event().getTrigger();
              if (!player2.getStorage("olxianzhen_effect").includes(target)) {
                return false;
              }
              return !trigger2.targets.includes(target) && lib.filter.targetEnabled2(trigger2.card, player2, target);
            }).set("ai", (target) => {
              const player2 = get.event().player, trigger2 = get.event().getTrigger();
              return get.effect(target, trigger2.card, player2, player2);
            }).forResult();
          }
        },
        async content(event, trigger, player) {
          trigger.targets.addArray(event.targets);
          game.log(event.targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
        },
        ai: {
          unequip: true,
          skillTagFilter(player, tag, arg) {
            if (!arg || !arg.target || !player.getStorage("olxianzhen_effect").includes(arg.target)) {
              return false;
            }
          },
          effect: {
            player_use(card, player, target, current, isLink) {
              if (isLink || !target || player._olxianzhen_effect_temp) {
                return;
              }
              if (!player.getStorage("olxianzhen_effect").includes(target) && ["sha", "guohe", "shunshou", "huogong", "juedou"].includes(card.name)) {
                player._olxianzhen_effect_temp = true;
                let eff = get.effect(target, card, player, player);
                delete player._olxianzhen_effect_temp;
                if (eff > 0) {
                  return [1, 2];
                }
              }
            }
          }
        }
      },
      buff: {
        charlotte: true,
        onremove: true,
        mod: {
          playerEnabled(card, player, target) {
            if (get.name(card, player) == "sha" && player.getStorage("olxianzhen_buff").includes(target)) {
              return false;
            }
          },
          ignoredHandcard(card, player) {
            if (get.name(card, player) == "sha") {
              return true;
            }
          },
          cardDiscardable(card, player, name2) {
            if (name2 == "phaseDiscard" && get.name(card, player) == "sha") {
              return false;
            }
          }
        }
      }
    }
  },
  //新OL谋关羽
  olsbweilin: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      return get.inpileVCardList((info) => {
        const name2 = info[2];
        if (name2 != "sha" && name2 != "jiu") {
          return false;
        }
        return get.type(name2) == "basic";
      }).some((card) => player.hasCard((cardx) => event.filterCard({ name: card[2], nature: card[3], cards: [cardx] }, player, event), "hes"));
    },
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          const name2 = info[2];
          if (name2 != "sha" && name2 != "jiu") {
            return false;
          }
          return get.type(name2) == "basic";
        }).filter((card) => player.hasCard((cardx) => event.filterCard({ name: card[2], nature: card[3], cards: [cardx] }, player, event), "hes"));
        return ui.create.dialog("\u5A01\u4E34", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(get.autoViewAs({ name: button.link[2], nature: button.link[3] }, "unsure"), player, _status.event.getParent());
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        const player = get.event().player, value = player.getUseValue({ name: button.link[2], nature: button.link[3] });
        if (button.link[2] == "sha" && !player.getHistory("useCard", (evt) => get.type(evt.card) == "basic").length) {
          if (value > 0) {
            return value + 20;
          }
        }
        return value;
      },
      backup(links, player) {
        return {
          audio: "olsbweilin",
          filterCard: true,
          popname: true,
          check(card) {
            const name2 = lib.skill.olsbweilin_backup.viewAs.name, color = get.color(card);
            const phase = _status.event.getParent().type == "phase";
            if (phase && name2 == "sha" && color == "red") {
              return 10 - get.value(card);
            }
            if (name2 == "tao") {
              return 7 + [-2, 0, 2][["black", "red", "none"].indexOf(color)] - get.value(card);
            }
            return 6 - get.value(card);
          },
          position: "hse",
          viewAs: { name: links[0][2], nature: links[0][3] },
          async precontent(event, trigger, player2) {
            player2.addTempSkill("olsbweilin_effect");
          },
          ai: {
            directHit_ai: true,
            skillTagFilter(player2, tag, arg) {
              if (get.event().skill != "olsbweilin_backup") {
                return false;
              }
              return arg && arg.card && arg.card.name == "sha" && get.color(arg.card) == "red";
            }
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C" + (get.translation(links[0][3]) || "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    hiddenCard(player, name2) {
      if (!lib.inpile.includes(name2) || name2 != "jiu") {
        return false;
      }
      return get.type(name2) == "basic" && !player.getStat("skill").olsbweilin && player.countCards("hes");
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg == "respond") {
          return false;
        }
        if (player.getStat("skill").olsbweilin || !player.countCards("hes")) {
          return false;
        }
      },
      order(item, player) {
        if (player && _status.event.type == "phase" && player.hasValueTarget({ name: "sha" }, true, true)) {
          let max = 0, names = get.inpileVCardList((info) => {
            const name2 = info[2];
            if (name2 != "sha" && name2 != "jiu") {
              return false;
            }
            return get.type(name2) == "basic";
          });
          names = names.map((namex) => {
            return { name: namex[2], nature: namex[3] };
          });
          names.forEach((card) => {
            if (player.getUseValue(card) > 0) {
              let temp = get.order(card);
              if (card.name == "jiu") {
                let cards2 = player.getCards("hs", (cardx) => get.value(cardx) < 8);
                cards2.sort((a, b) => get.value(a) - get.value(b));
                if (!cards2.some((cardx) => get.name(cardx) == "sha" && !cards2.slice(0, 2).includes(cardx))) {
                  temp = 0;
                }
              }
              if (temp > max) {
                max = temp;
              }
            }
          });
          if (max > 0) {
            max += 15;
          }
          return max;
        }
        return 0.5;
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
      effect: {
        charlotte: true,
        trigger: { player: "useCardToBegin" },
        filter(event, player) {
          var _a;
          return ((_a = event.target) == null ? void 0 : _a.isIn()) && event.skill === "olsbweilin_backup";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const target = trigger.target;
          target.addTempSkill("olsbweilin_wusheng");
          target.markAuto("olsbweilin_wusheng", [get.color(trigger.card)]);
        }
      },
      wusheng: {
        charlotte: true,
        onremove: true,
        mod: {
          cardname(card, player) {
            if (player.getStorage("olsbweilin_wusheng").includes(get.color(card))) {
              return "sha";
            }
          }
        },
        intro: { content: "\u624B\u724C\u4E2D\u6240\u6709$\u724C\u5747\u89C6\u4E3A\u3010\u6740\u3011" }
      }
    }
  },
  olsbduoshou: {
    init(player) {
      if (player.getHistory("useCard", (evt) => get.color(evt.card) == "red").length) {
        player.addTempSkill("olsbduoshou_used");
      }
    },
    mod: {
      targetInRange(card, player, target) {
        if (get.color(card) == "red" && !player.hasSkill("olsbduoshou_used")) {
          return true;
        }
      }
    },
    audio: 2,
    trigger: {
      player: "useCard",
      source: "damageSource"
    },
    filter(event, player) {
      if (event.name == "damage") {
        return player.getHistory("sourceDamage").indexOf(event) == 0;
      }
      if (get.color(event.card) == "red" && !player.hasSkill("olsbduoshou_used")) {
        return true;
      }
      return get.type(event.card) == "basic" && player.getHistory("useCard", (evt) => get.type(evt.card) == "basic").indexOf(event) == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.name == "damage") {
        player.draw();
      } else {
        if (get.color(trigger.card) == "red" && !player.hasSkill("olsbduoshou_used")) {
          game.log(trigger.card, "\u65E0\u8DDD\u79BB\u9650\u5236");
          player.addTempSkill("olsbduoshou_used");
        }
        if (get.type(trigger.card) == "basic" && player.getHistory("useCard", (evt) => get.type(evt.card) == "basic").indexOf(trigger) == 0) {
          game.log(trigger.card, "\u4E0D\u8BA1\u5165\u6B21\u6570\u4E0A\u9650");
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.stat[player.stat.length - 1].card;
            if (typeof stat[trigger.card.name] === "number") {
              stat[trigger.card.name]--;
            }
          }
        }
      }
    },
    subSkill: { used: { charlotte: true } }
  },
  //OL谋太史慈
  olsbdulie: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    filter(event, player) {
      if (event.player == player || !event.isFirstTarget || event.targets.length != 1) {
        return false;
      }
      if (player.getAttackRange() <= 0) {
        return;
      }
      return ["basic", "trick"].includes(get.type(event.card));
    },
    prompt2(event, player) {
      return "\u4EE4" + get.translation(event.card) + "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF0C\u6B64\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u6478\u7B49\u540C\u4E8E\u4F60\u653B\u51FB\u8303\u56F4\u7684\u724C";
    },
    check(event, player) {
      const num = Math.min(5, player.getAttackRange());
      if (get.effect(player, event.card, event.player, player) > 0) {
        return true;
      }
      if (event.card.name == "guohe" || event.card.name == "shunshou" || event.card.name == "zhujinqiyuan") {
        return num > (event.effectCount || 0);
      }
      if (!get.tag(event.card, "damage")) {
        return true;
      }
      return num > 1;
    },
    usable: 1,
    async content(event, trigger, player) {
      trigger.getParent().effectCount++;
      player.when({ global: "useCardAfter" }).filter((evt) => evt == trigger.getParent()).step(async () => {
        const num = Math.min(5, player.getAttackRange());
        if (num > 0) {
          await player.draw(num);
        }
      });
    }
  },
  olsbdouchan: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    async content(event, trigger, player) {
      const card = get.cardPile2((card2) => card2.name == "juedou");
      if (card) {
        player.gain(card, "gain2");
      } else if (player.countMark("olsbdouchan") < game.players.length + game.dead.length) {
        player.addMark("olsbdouchan", 1, false);
      }
    },
    mod: {
      attackRange(player, num) {
        return num + player.countMark("olsbdouchan");
      },
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + player.countMark("olsbdouchan");
        }
      }
    },
    intro: { content: "<li>\u653B\u51FB\u8DDD\u79BB+#<br><li>\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" }
  },
  //OL谋关羽
  //可以和手杀谋关羽组成卧龙凤雏了
  olsbfumeng: {
    audio: 2,
    trigger: { global: "roundStart" },
    filter(event, player) {
      return player.countCards("h", (card) => {
        if (_status.connectMode) {
          return true;
        }
        return get.name(card, player) != "sha";
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const { bool, cards: cards2 } = await player.chooseCard(
        get.prompt2("olsbfumeng"),
        [1, Infinity],
        (card, player2) => {
          return get.name(card, player2) != "sha";
        },
        "allowChooseAll"
      ).set("ai", (card) => {
        const player2 = get.event().player;
        if (player2.hasSkill("olsbfumeng")) {
          return 7 - get.value(card);
        }
        return 4.5 - get.value(card);
      }).forResult();
      if (!bool) {
        return;
      }
      player.logSkill("olsbfumeng");
      player.addSkill("olsbfumeng_buff");
      player.addGaintag(cards2, "olsbfumeng_buff");
    },
    subSkill: {
      buff: {
        charlotte: true,
        mod: {
          cardname(card) {
            if (get.itemtype(card) == "card" && card.hasGaintag("olsbfumeng_buff")) {
              return "sha";
            }
          }
        }
      }
    }
  },
  olsbguidao: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (event.olsbguidao_num > 2) {
        return false;
      }
      const card = new lib.element.VCard({ name: "juedou", storage: { olsbguidao: true }, isCard: true });
      return game.hasPlayer((target) => {
        return player.canUse(card, target, false);
      }) && player.countCards("he", (cardx) => {
        return player.canRecast(cardx);
      }) >= 2 && player.countCards("he", (cardx) => {
        return get.name(cardx, player) == "sha" && player.canRecast(cardx);
      }) >= event.olsbguidao_num;
    },
    onChooseToUse(event) {
      if (!game.online && !event.olsbguidao_num) {
        const player = event.player, history = player.getHistory("custom", (evt) => evt.olsbguidao_num);
        if (!history.length) {
          event.set("olsbguidao_num", 1);
        } else {
          const evt = history[history.length - 1];
          event.set("olsbguidao_num", evt.olsbguidao_num);
        }
      }
    },
    filterCard(card, player) {
      const num = get.event().olsbguidao_num;
      if (ui.selected.cards.filter((cardx) => get.name(cardx, player) == "sha").length < num && get.name(card, player) != "sha") {
        return false;
      }
      return player.canRecast(card);
    },
    selectCard: 2,
    position: "he",
    check(card) {
      const player = get.event().player;
      if (get.name(card, player) == "sha") {
        return 1 / (get.value(card) || 0.5);
      }
      return 7 - get.value(card);
    },
    complexCard: true,
    lose: false,
    discard: false,
    delay: 0,
    filterTarget(card, player, target) {
      const cardx = new lib.element.VCard({ name: "juedou", storage: { olsbguidao: true }, isCard: true });
      return player.canUse(cardx, target, false);
    },
    prompt() {
      let str = "\u91CD\u94F8\u4E24\u5F20\u724C";
      const num = get.event().olsbguidao_num;
      if (num > 0) {
        str += "\uFF08\u81F3\u5C11\u91CD\u94F8" + get.cnNumber(num) + "\u5F20\u3010\u6740\u3011\uFF09";
      }
      str += "\u5E76\u89C6\u4E3A\u4F7F\u7528\u3010\u51B3\u6597\u3011";
      return str;
    },
    async content(event, trigger, player) {
      const target = event.target, cards2 = event.cards;
      player.getHistory("custom").push({
        olsbguidao_num: cards2.filter((card2) => get.name(card2, player) == "sha").length + 1
      });
      const card = new lib.element.VCard({ name: "juedou", storage: { olsbguidao: true }, isCard: true });
      await player.recast(cards2);
      player.addTempSkill("olsbguidao_buff");
      if (player.canUse(card, target, false)) {
        player.useCard(card, target, false);
      }
    },
    ai: {
      order(item, player) {
        const card = new lib.element.VCard({ name: "juedou", storage: { olsbguidao: true }, isCard: true });
        const order = get.order(card, player);
        if (order <= 0) {
          return 0;
        }
        return order + 0.1;
      },
      result: {
        target(player, target) {
          const card = new lib.element.VCard({
            name: "juedou",
            storage: { olsbguidao: true },
            isCard: true
          });
          return get.sgn(get.attitude(player, target)) * get.effect(target, card, player, player);
        }
      }
    },
    subSkill: {
      buff: {
        charlotte: true,
        trigger: { global: "damageBegin3" },
        filter(event, player) {
          if (!event.card || !event.card.storage || !event.card.storage.olsbguidao) {
            return false;
          }
          if (!event.source || event.source != player) {
            return false;
          }
          const evt = event.getParent("useCard");
          return evt.player == player && evt.targets.includes(event.player);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const target = trigger.player;
          const { control } = await target.chooseControl("\u3010\u6740\u3011\u66F4\u591A", "\u975E\u3010\u6740\u3011\u66F4\u591A").set("prompt", "\u5F52\u5200\uFF1A\u8BF7\u731C\u6D4B" + get.translation(player) + "\u624B\u724C\u4E2D\u3010\u6740\u3011\u4E0E\u975E\u3010\u6740\u3011\u724C\u6570\u54EA\u4E2A\u66F4\u591A").set("prompt2", "\u82E5\u731C\u9519\uFF0C\u5219" + get.translation(trigger.card) + "\u5BF9\u4F60\u9020\u6210\u7684\u4F24\u5BB3+1").set("ai", () => _status.event.controls.randomGet()).forResult();
          const goon1 = player.countCards("h", (card) => get.name(card, player) == "sha") >= player.countCards("h", (card) => get.name(card, player) != "sha");
          const goon2 = player.countCards("h", (card) => get.name(card, player) != "sha") >= player.countCards("h", (card) => get.name(card, player) == "sha");
          if (goon1 && control == "\u3010\u6740\u3011\u66F4\u591A" || goon2 && control == "\u975E\u3010\u6740\u3011\u66F4\u591A") {
            target.popup("\u6D17\u5177");
            game.log(target, "\u731C\u6D4B", "#g\u6B63\u786E");
          } else {
            target.popup("\u676F\u5177");
            game.log(target, "\u731C\u6D4B", "#y\u9519\u8BEF");
            trigger.num++;
          }
        }
      }
    }
  },
  //OL谋姜维
  olsbzhuri: {
    audio: 2,
    trigger: {
      player: "phaseAnyEnd"
    },
    filter(event, player) {
      if (!game.hasPlayer((target) => player.canCompare(target))) {
        return false;
      }
      return player.getHistory("gain", (evt) => evt.getParent(event.name) == event).length + player.getHistory("lose", (evt) => evt.getParent(event.name) == event && evt.hs.length).length;
    },
    direct: true,
    async content(event, trigger, player) {
      var result = await player.chooseTarget(get.prompt2("olsbzhuri"), (card2, player2, target2) => {
        return player2.canCompare(target2);
      }).set("ai", (target2) => {
        var player2 = _status.event.player;
        var ts = target2.getCards("h").sort((a, b) => get.number(a) - get.number(b));
        if (get.attitude(player2, target2) < 0) {
          var hs = player2.getCards("h").sort((a, b) => get.number(b) - get.number(a));
          var ts = target2.getCards("h").sort((a, b) => get.number(b) - get.number(a));
          if (get.number(hs[0]) > get.number(ts[0])) {
            return 1;
          }
          if (get.effect(player2, { name: "losehp" }, player2, player2) > 0) {
            return Math.random() + 0.2;
          }
          if (player2.getHp() > 2) {
            return Math.random() - 0.5;
          }
          return 0;
        }
        return 0;
      }).forResult();
      if (result.bool) {
        var target = result.targets[0];
        player.logSkill("olsbzhuri", target);
        var result2 = await player.chooseToCompare(target).forResult();
        if (result2.bool) {
          var cards2 = [result2.player, result2.target].filterInD("d");
          cards2 = cards2.filter((card2) => player.hasUseTarget(card2));
          if (cards2.length) {
            var result3 = await player.chooseButton(["\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u7684\u724C\uFF1F", cards2]).set("ai", (button) => _status.event.player.getUseValue(button.link)).forResult();
            if (result3.bool) {
              var card = result3.links[0];
              player.$gain2(card, false);
              await game.delayx();
              await player.chooseUseTarget(true, card, false);
            }
          }
        } else {
          var list = lib.skill.olsbranji.getList(trigger);
          var result3 = await player.chooseControl("\u5931\u53BB\u4F53\u529B", "\u6280\u80FD\u5931\u6548").set("prompt", "\u9010\u65E5\uFF1A\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u6216\u4EE4\u6B64\u6280\u80FD\u4E8E\u672C\u56DE\u5408\u5931\u6548").set("ai", () => {
            var player2 = _status.event.player;
            if (player2.getHp() > 2) {
              var list2 = _status.event.list;
              list2.removeArray(player2.skipList);
              if (list2.includes("phaseDraw") || list2.includes("phaseUse")) {
                return "\u5931\u53BB\u4F53\u529B";
              }
            }
            if (get.effect(player2, { name: "losehp" }, player2, player2) > 0) {
              return "\u5931\u53BB\u4F53\u529B";
            }
            return "\u6280\u80FD\u5931\u6548";
          }).set("list", list.slice(trigger.getParent().num, list.length)).forResult();
          if (result3.control == "\u5931\u53BB\u4F53\u529B") {
            player.loseHp(1);
          } else {
            player.addTempSkill("olsbzhuri_block");
            player.tempBanSkill("olsbzhuri");
          }
        }
      }
    },
    subSkill: {
      block: {
        charlotte: true,
        mark: true,
        marktext: '<span style="text-decoration: line-through;">\u65E5</span>',
        intro: { content: "\u8FFD\u4E0D\u52A8\u592A\u9633\u4E86" }
      }
    }
  },
  olsbranji: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    prompt2(event, player) {
      var str = "\u83B7\u5F97\u6280\u80FD";
      var num = lib.skill.olsbranji.getNum(player);
      if (num >= player.getHp()) {
        str += "\u3010\u56F0\u594B\u3011";
      }
      if (num == player.getHp()) {
        str += "\u548C";
      }
      if (num <= player.getHp()) {
        str += "\u3010\u8BC8\u964D\u3011";
      }
      str += "\uFF0C\u7136\u540E";
      var num1 = player.countCards("h") - player.getHandcardLimit();
      if (num1 || player.isDamaged()) {
        if (num1) {
          str += num1 < 0 ? "\u6478" + get.cnNumber(-num1) + "\u5F20\u724C" : "\u5F03\u7F6E" + get.cnNumber(num1) + "\u5F20\u724C";
        }
        if (num1 && player.isDamaged()) {
          str += "\u6216";
        }
        if (player.isDamaged()) {
          str += "\u56DE\u590D" + player.getDamagedHp() + "\u70B9\u4F53\u529B";
        }
        str += "\uFF0C\u6700\u540E";
      }
      str += "\u4F60\u4E0D\u80FD\u56DE\u590D\u4F53\u529B\u76F4\u5230\u4F60\u6740\u6B7B\u89D2\u8272\u3002";
      return str;
    },
    check(event, player) {
      var num = lib.skill.olsbranji.getNum(player);
      if (num == player.getHp()) {
        return true;
      }
      return player.getHandcardLimit() - player.countCards("h") >= 3 || player.getDamagedHp() >= 2;
    },
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      var num = lib.skill.olsbranji.getNum(player);
      const skills2 = [];
      if (num >= player.getHp()) {
        skills2.push("kunfen");
        player.storage.kunfen = true;
      }
      if (num <= player.getHp()) {
        skills2.push("zhaxiang");
      }
      player.addSkills(skills2);
      if (player.countCards("h") != player.getHandcardLimit() || player.isDamaged()) {
        var result, num1 = player.countCards("h") - player.getHandcardLimit();
        if (!num1) {
          result = { index: 1 };
        } else if (player.isHealthy()) {
          result = { index: 0 };
        } else {
          result = await player.chooseControl("\u624B\u724C\u6570", "\u4F53\u529B\u503C").set("choiceList", [num1 < 0 ? "\u6478" + get.cnNumber(-num1) + "\u5F20\u724C" : "\u5F03\u7F6E" + get.cnNumber(num1) + "\u5F20\u724C", "\u56DE\u590D" + player.getDamagedHp() + "\u70B9\u4F53\u529B"]).set("ai", () => {
            var player2 = _status.event.player;
            var list = _status.event.list;
            var num12 = get.effect(player2, { name: "draw" }, player2, player2);
            var num2 = get.recoverEffect(player2, player2, player2);
            return num12 * list[0] > num2 * list[1] ? 0 : 1;
          }).set("list", [-num1, player.getDamagedHp()]).forResult();
        }
        if (result.index == 0) {
          if (num1 < 0) {
            await player.drawTo(player.getHandcardLimit());
          } else {
            await player.chooseToDiscard(num1, "h", true, "allowChooseAll");
          }
        } else {
          await player.recover(player.maxHp - player.hp);
        }
      }
      player.addSkill("olsbranji_norecover");
      player.when({ source: "dieAfter" }).step(async () => player.removeSkill("olsbranji_norecover"));
    },
    derivation: ["kunfenx", "zhaxiang"],
    getList(event) {
      return event.getParent().phaseList.map((list) => list.split("|")[0]);
    },
    getNum(player) {
      return player.getHistory("useCard", (evt) => {
        return lib.phaseName.some((name2) => {
          return evt.getParent(name2).name == name2;
        });
      }).reduce((list, evt) => {
        return list.add(evt.getParent(lib.phaseName.find((name2) => evt.getParent(name2).name == name2)));
      }, []).length;
    },
    subSkill: {
      norecover: {
        audio: "olsbranji",
        charlotte: true,
        mark: true,
        intro: { content: "\u4E0D\u80FD\u56DE\u590D\u4F53\u529B" },
        trigger: { player: "recoverBefore" },
        forced: true,
        firstDo: true,
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (get.tag(card, "recover")) {
                return "zeroplayertarget";
              }
            }
          }
        }
      }
    }
  },
  kunfenx: {
    audio: "kunfen",
    audioname2: { ol_sb_jiangwei: "kunfen_ol_sb_jiangwei" }
  },
  kunfen_ol_sb_jiangwei: { audio: 1 },
  zhaxiang_ol_sb_jiangwei: { audio: 1 },
  //界曹彰
  oljiangchi: {
    audio: "rejiangchi",
    trigger: { player: "phaseDrawEnd" },
    direct: true,
    logAudio: (index) => typeof index === "number" ? "rejiangchi" + index + ".mp3" : 2,
    async content(event, trigger, player) {
      var choiceList = ["\u6478\u4E00\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650-1\uFF0C\u4E14\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002", "\u91CD\u94F8\u4E00\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002"], list = ["cancel2"];
      if (player.countCards("he", (card) => player.canRecast(card))) {
        list.unshift("\u91CD\u94F8\uFF0C+1");
      } else {
        choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
      }
      list.unshift("\u6478\u724C\uFF0C-1");
      var result = await player.chooseControl(list).set("ai", () => {
        var player2 = _status.event.player;
        var controls = _status.event.controls.slice();
        if (controls.includes("\u91CD\u94F8\uFF0C+1") && player2.countCards("hs", (card) => get.name(card) == "sha" && player2.hasValueTarget(card)) >= 2) {
          return "\u91CD\u94F8\uFF0C+1";
        }
        return "\u6478\u724C\uFF0C-1";
      }).set("choiceList", choiceList).set("prompt", get.prompt("oljiangchi")).forResult();
      if (result.control != "cancel2") {
        player.logSkill("oljiangchi", null, null, null, [result.control == "\u6478\u724C\uFF0C-1" ? 1 : 2]);
        if (result.control == "\u6478\u724C\uFF0C-1") {
          player.draw();
          player.addTempSkill("oljiangchi_less");
          player.addMark("oljiangchi_less", 1, false);
        } else {
          var result2 = await player.chooseCard("he", "\u5C06\u9A70\uFF1A\u8BF7\u91CD\u94F8\u4E00\u5F20\u724C", true, (card, player2) => player2.canRecast(card)).forResult();
          if (result2.bool) {
            player.recast(result2.cards);
            player.addTempSkill("oljiangchi_more");
            player.addMark("oljiangchi_more", 1, false);
          }
        }
      }
    },
    subSkill: {
      less: {
        charlotte: true,
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num - player.countMark("oljiangchi_less");
            }
          },
          ignoredHandcard(card, player) {
            if (card.name == "sha") {
              return true;
            }
          },
          cardDiscardable(card, player, name2) {
            if (name2 == "phaseDiscard" && card.name == "sha") {
              return false;
            }
          }
        }
      },
      more: {
        charlotte: true,
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("oljiangchi_more");
            }
          },
          targetInRange(card, player) {
            if (card.name == "sha") {
              return true;
            }
          }
        }
      }
    }
  },
  //界简雍
  olqiaoshui: {
    audio: "reqiaoshui",
    inherit: "reqiaoshui",
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const target = event.target;
      const result = await player.chooseToCompare(target).forResult();
      if (result.bool) {
        player.addTempSkill("olqiaoshui_target", { player: "phaseUseAfter" });
      } else {
        player.addTempSkill("qiaoshui2");
        player.addTempSkill("olqiaoshui_used");
        player.tempBanSkill("olqiaoshui");
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        mark: true,
        marktext: '<span style="text-decoration: line-through;">\u8BF4</span>',
        intro: { content: "\u88AB\u8FEB\u95ED\u5634" }
      },
      target: {
        audio: "olqiaoshui",
        inherit: "qiaoshui3",
        sourceSkill: "olqiaoshui"
      }
    }
  },
  //界凌统
  olxuanfeng: {
    audio: "xuanfeng",
    audioname: ["boss_lvbu3", "re_lingtong"],
    trigger: {
      player: ["loseAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      const evt = event.getl(player);
      return evt && (evt.es.length || evt.cards2.length > 1) && game.hasPlayer((current) => current != player && current.countDiscardableCards(player, "he"));
    },
    getIndex: () => 2,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C", (card, player2, target) => {
        if (player2 == target) {
          return false;
        }
        return target.countDiscardableCards(player2, "he");
      }).set("ai", (target) => {
        const player2 = get.event().player;
        return get.effect(target, { name: "guohe_copy2" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.discardPlayerCard(target, "he", true);
    },
    ai: {
      reverseEquip: true,
      noe: true,
      effect: {
        target(card, player, target, current) {
          if (get.type(card) == "equip" && !get.cardtag(card, "gifts")) {
            return [1, 3];
          }
        }
      }
    }
  }
};
const translates = {
  ol_zhonghui: "OL\u754C\u949F\u4F1A",
  ol_zhonghui_prefix: "OL|\u754C",
  olquanji: "\u6743\u8BA1",
  olquanji_info: "\u5F53\u4F60\u9020\u6210\u6216\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u6743\u201D\u3002\u4F60\u6BCF\u6709\u4E00\u5F20\u201C\u6743\u201D\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650\u4FBF+1\u3002",
  olzili: "\u81EA\u7ACB",
  olzili_info: `\u89C9\u9192\u6280\uFF0C\u6BCF\u4E2A\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u201C\u6743\u201D\u7684\u6570\u91CC\u5927\u4E8E\u7B49\u4E8E3\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u83B7\u5F97${get.poptip("olpaiyi")}\u3002`,
  olpaiyi: "\u6392\u5F02",
  olpaiyi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u201C\u6743\u201D\uFF0C\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u5E76\u9009\u62E9\uFF1A1.\u5176\u6478\u4E24\u5F20\u724C\uFF1B2.\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u7136\u540E\u82E5\u5176\u624B\u724C\u6570\u5927\u4E8E\u4F60\uFF0C\u6267\u884C\u53E6\u4E00\u9879\uFF0C\u672C\u9636\u6BB5\u6B64\u6280\u80FD\u6539\u4E3A\u9650\u4E24\u6B21\u3002",
  ol_shen_huangzhong: "OL\u795E\u9EC4\u5FE0",
  ol_shen_huangzhong_prefix: "OL\u795E",
  shenyu: "\u795E\u5FA1",
  shenyu_info: `\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF0C\u7136\u540E\u5C06${get.poptip("chixueren")}\u7F6E\u5165\u552F\u4E00\u76EE\u6807\u89D2\u8272\u7684\u88C5\u5907\u533A\uFF08\u66FF\u6362\u539F\u88C5\u5907\uFF09\u3002\u6BCF\u4E2A\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u9020\u6210\u8FC7\u4F24\u5BB3\u6216\u4F7F\u7528\u8FC7\u81F3\u5C11\u4E24\u5F20\u4F24\u5BB3\u724C\uFF0C\u4E14${get.poptip("chixueren")}\u5728\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\uFF0C\u4F60\u53EF\u5C06\u5176\u79FB\u52A8\u81F3\u4F60\u7684\u88C5\u5907\u533A\uFF08\u66FF\u6362\u539F\u88C5\u5907\uFF09\uFF0C\u83B7\u5F97\u5176\u548C\u5176\u4E0E\u4F60\u4E4B\u95F4\u89D2\u8272\u5404\u968F\u673A\u4E00\u5F20\u724C\u3002`,
  huaren: "\u5316\u5203",
  huaren_info: "\u9650\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C06\u573A\u4E0A\u6216\u4F60\u7684\u4E00\u5F20\u6B66\u5668\u724C\u6C38\u4E45\u79FB\u51FA\u6E38\u620F\uFF0C\u6478\u7B49\u540C\u4E8E\u5176\u653B\u51FB\u8303\u56F4\u6570\u91CC\u7684\u724C\uFF0C\u89C6\u4E3A\u62E5\u6709\u5176\u6280\u80FD\u3002",
  chixueren: "\u8D64\u8840\u5203",
  chixueren_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u56DE\u5408\u9996\u6B21\u4F60\u7684\u3010\u6740\u3011\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u6700\u8FDC\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002\u6B64\u724C\u9996\u6B21\u66FF\u6362\u5176\u4ED6\u6B66\u5668\u724C\u540E\uFF0C\u83B7\u5F97\u8BE5\u6B66\u5668\u724C\u7684\u6280\u80FD\u3002",
  chixueren_skill: "\u8D64\u8840\u5203",
  chixueren_skill_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u56DE\u5408\u9996\u6B21\u4F60\u7684\u3010\u6740\u3011\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u6700\u8FDC\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002\u6B64\u724C\u9996\u6B21\u66FF\u6362\u5176\u4ED6\u6B66\u5668\u724C\u540E\uFF0C\u83B7\u5F97\u8BE5\u6B66\u5668\u724C\u7684\u6280\u80FD\u3002",
  ol_sb_zhurong: "OL\u8C0B\u795D\u878D",
  ol_sb_zhurong_prefix: "OL\u8C0B",
  olsbrenche: "\u5203\u63A3",
  olsbrenche_info: "\u51FA\u724C\u9636\u6BB5\u9650X\u6B21\uFF0C\u4F60\u53EF\u5F03\u7F6EX\u5F20\u724C\u5E76\u4EE4\u81F3\u591AX\u540D\u5176s\u4ED6\u89D2\u8272\u5404\u5F03\u7F6E\u4E00\u5F20\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u5F03\u724C\u5806\u4E2D\u3010\u6740\u3011\u7684\u6570\u91CF\u4E14\u81F3\u5C11\u4E3A1\uFF09\u3002\u6BCF\u6709\u89D2\u8272\u56E0\u6B64\u5F03\u7F6E\u724C\u4E0D\u4E3A\u3010\u6740\u3011\uFF0C\u4F60\u4FBF\u6478\u4E00\u5F20\u724C\u3002",
  olsbyalian: "\u7259\u9570",
  olsbyalian_info: "\u6BCF\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u6B64\u9636\u6BB5\u4E0D\u56E0\u4F7F\u7528\u5931\u53BB\u8FC7\u3010\u6740\u3011\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u4EFB\u610F\u540D\u624B\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8EX\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011\uFF08X\u4E3A\u672C\u56DE\u5408\u5F03\u724C\u5806\u4E2D\u3010\u6740\u3011\u7684\u6570\u91CF\u4E14\u81F3\u5C11\u4E3A1\uFF09\u3002",
  ol_liufeng: "OL\u754C\u5218\u5C01",
  ol_liufeng_prefix: "OL\u754C",
  olxiansi: "\u9677\u55E3",
  olxiansi_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5171\u8BA1\u81F3\u591A\u4E24\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u9006\u201D\u3002\u5176\u4ED6\u89D2\u8272\u53EF\u4EE5\u79FB\u53BB\u4E24\u5F20\u201C\u9006\u201D\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  olqinling: "\u4FB5\u51CC",
  olqinling_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u82E5\u6B64\u3010\u6740\u3011\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u5426\u5219\u4F60\u5C06\u4F60\u5F03\u7F6E\u7684\u724C\u7F6E\u4E3A\u201C\u9006\u201D\u3002",
  ol_bulianshi: "OL\u754C\u6B65\u7EC3\u5E08",
  ol_bulianshi_prefix: "OL\u754C",
  olanxu: "\u5B89\u6064",
  olanxu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E24\u540D\u89D2\u8272\u5404\u4E00\u5F20\u724C\u3002\u7136\u540E\u4F60\u5C55\u793A\u4E00\u5F20\u724C\u5E76\u4EA4\u7ED9\u5176\u4E2D\u624B\u724C\u8F83\u5C11\u7684\u89D2\u8272\uFF0C\u82E5\u4E0D\u4E3A\u9ED1\u6843\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  olzhuiyi: "\u8FFD\u5FC6",
  olzhuiyi_info: "\u9650\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E09\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u7136\u540E\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u53EF\u4EE5\u5BF9\u5176\u518D\u6B21\u53D1\u52A8\u6B64\u6280\u80FD\u3002",
  ol_quancong: "OL\u754C\u5168\u742E",
  ol_quancong_prefix: "OL\u754C",
  olyaoming: "\u9080\u540D",
  olyaoming_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u82E5\u5176\u624B\u724C\u6570: \u5927\u4E8E\u7B49\u4E8E\u4F60\uFF0C\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF1B \u5C0F\u4E8E\u7B49\u4E8E\u4F60\uFF0C\u5176\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u5176\u56DE\u5408\u5185\uFF0C\u4F60\u89C6\u4E3A\u62E5\u6709\u6280\u80FD${get.poptip("olzhenshan")}\u3002`,
  olzhenshan: "\u8D48\u8D61",
  olzhenshan_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u6216\u6253\u51FA\u57FA\u672C\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u624B\u6570\u5C0F\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272\u4EA4\u6362\u624B\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E4B\uFF0C\u7136\u540E${get.poptip("olyaoming")}\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\u3002`,
  ol_caoxiu: "OL\u754C\u66F9\u4F11",
  ol_caoxiu_prefix: "OL\u754C",
  olqianju: "\u5343\u9A79",
  olqianju_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6BCF\u635F\u59311\u70B9\u4F53\u529B\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u4FBF-1\u3002\u82E5\u5168\u573A\u89D2\u8272\u5747\u5728\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u4F60\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570+1\u3002",
  olqingxi: "\u503E\u88AD",
  olqingxi_info: "\u5F53\u4F60\u4F7F\u7528\u6740\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE4\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4F60\u653B\u51FB\u8303\u56F4\u5F20\u724C\uFF1B2.\u6B64\u3010\u6740\u3011\u5BF9\u5176\u4F24\u5BB3+1\u3002\u82E5\u4F60\u7684\u88C5\u5907\u533A\u6709\u6B66\u5668\u724C\uFF0C\u5219\u6539\u4E3A\u5176\u4F9D\u6B21\u6267\u884C\u8FD9\u4E24\u9879\uFF0C\u7136\u540E\u5F03\u7F6E\u6B64\u724C\u3002",
  ol_guanping: "OL\u754C\u5173\u5E73",
  ol_guanping_prefix: "OL\u754C",
  oljieyong: "\u7AED\u52C7",
  oljieyong_info: "\u4F60\u53EF\u5C06\u624B\u724C\u4E2D\u6700\u540E\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  dm_zhangfei: "\u9B54\u5F20\u98DE",
  dm_zhangfei_prefix: "\u9B54",
  olzhuohun: "\u707C\u9B42",
  olzhuohun_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u5185\uFF1A\u4F60\u7684\u3010\u95EA\u3011\u5747\u89C6\u4E3A\u3010\u6740\u3011\uFF1B\u4E00\u540D\u89D2\u8272\u7684\u52FE\u7389\u9996\u6B21\u53D8\u4E3A\u4E00\u4E2A\u989C\u8272\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  olchenshi: "\u778B\u89C6",
  olchenshi_info: `\u9501\u5B9A\u6280\uFF0C\u82E5\u5176\u4ED6\u89D2\u8272\u7684\u52FE\u7389\u989C\u8272\u4E0E\u4F60\uFF1A\u4E0D\u540C\uFF0C\u4F60\u4F7F\u7528\u9ED1\u8272\u3010\u6740\u3011\u80FD\u989D\u5916\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\uFF1B\u76F8\u540C\uFF0C\u4F60\u5BF9\u5176\uFF0C\u6216\u5176\u5BF9\u4F60\u4F7F\u7528\u7684\u9ED1\u8272\u3010\u6740\u3011\u6539\u4E3A\u3010\u51B3\u6597\u3011\u3002\u4F60\u56E0\u3010\u6740\u3011\u548C\u3010\u51B3\u6597\u3011\u9996\u6B21\u9020\u6210\u4E86\u6216\u53D7\u5230\u4E86\u81F3\u5C113\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C${get.poptip({
    id: "olzhuohun_rewrite",
    name: "\u4FEE\u6539\u3016\u707C\u9B42\u3017",
    type: "character",
    info: "\u4F60\u7684\u56DE\u5408\u5185\uFF1A\u4F60\u7684\u3010\u95EA\u3011\u5747\u89C6\u4E3A\u3010\u6740\u3011\uFF1B\u4E00\u540D\u89D2\u8272\u7684\u52FE\u7389\u9996\u6B21\u53D8\u4E3A\u4E00\u4E2A\u989C\u8272\u540E\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u6267\u884C\u5BF9\u5E94\u6548\u679C\uFF1A\u7EFF\u8272\uFF0C\u5176\u672C\u56DE\u5408\u6478\u724C\u6539\u4E3A\u4ECE\u724C\u5806\u83B7\u5F97\u7B49\u91CF\u3010\u6740\u3011\uFF1B\u9EC4\u8272\uFF0C\u5176\u672C\u56DE\u5408\u975E\u9501\u5B9A\u6280\u5931\u6548\uFF1B\u7EA2\u8272\uFF0C\u82E5\u65E0\u89D2\u8272\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\uFF0C\u5176\u5931\u53BB\u6240\u6709\u4F53\u529B\u3002"
  })}\u5E76${get.poptip("olrumo")}\u3002`,
  ol_xiahoushi: "OL\u754C\u590F\u4FAF\u6C0F",
  ol_xiahoushi_prefix: "OL\u754C",
  olqiaoshi: "\u6A35\u62FE",
  olqiaoshi_info: "\u6BCF\u4E2A\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u82E5\u5176\u4E0E\u4F60\u624B\u724C\u6570\u4E0D\u76F8\u7B49\uFF0C\u6B64\u6280\u80FD\u672C\u8F6E\u5931\u6548\u3002",
  olyanyu: "\u71D5\u8BED",
  olyanyu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u3010\u6740\u3011\u3002\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u9636\u6BB5\u5931\u53BB\u8FC7\u81F3\u5C11\u4E24\u5F20\u3010\u6740\u3011\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u7537\u6027\u89D2\u8272\u6478\u4E24\u5F20\u724C\u3002",
  ol_zhangliao: "OL\u795E\u5F20\u8FBD",
  ol_zhangliao_prefix: "OL\u795E",
  olduorui: "\u593A\u9510",
  olduorui_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u8BE5\u89D2\u8272\u6B66\u5C06\u724C\u4E0A\u7684\u4E00\u4E2A\u6280\u80FD\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u7ED3\u675F\u51FA\u724C\u9636\u6BB5\uFF0C\u4E14\u4F60\u4EE4\u6B64\u6280\u80FD\u4E8E\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u4E4B\u524D\u65E0\u6548\u3002",
  olzhiti: "\u6B62\u557C",
  olzhiti_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u653B\u51FB\u8303\u56F4\u5185\u5DF2\u53D7\u4F24\u89D2\u8272\u7684\u624B\u724C\u4E0A\u9650-1\u3002\u82E5\u573A\u4E0A\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u6570\uFF1A\u4E0D\u5C0F\u4E8E1\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+1\uFF1B\u4E0D\u5C0F\u4E8E3\uFF0C\u4F60\u4E8E\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u4EE4\u989D\u5B9A\u6478\u724C\u6570+1\uFF1B\u4E0D\u5C0F\u4E8E5\uFF0C\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u5E9F\u9664\u4E00\u540D\u89D2\u8272\u7684\u4E00\u4E2A\u968F\u673A\u88C5\u5907\u680F\u3002",
  shen_caopi: "\u795E\u66F9\u4E15",
  shen_caopi_prefix: "\u795E",
  chuyuan: "\u50A8\u5143",
  chuyuan_info: "\u4E00\u540D\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u6B66\u5C06\u724C\u4E0A\u300C\u50A8\u300D\u7684\u6570\u91CF\u5C0F\u4E8E\u4F53\u529B\u4E0A\u9650\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u5176\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u300C\u50A8\u300D\u3002",
  dengji: "\u767B\u6781",
  dengji_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6B66\u5C06\u724C\u4E0A\u7684\u300C\u50A8\u300D\u6570\u4E0D\u5C0F\u4E8E3\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97\u6240\u6709\u300C\u50A8\u300D\uFF0C\u7136\u540E\u83B7\u5F97\u6280\u80FD${get.poptip("tianxing")}\u548C${get.poptip("new_rejianxiong")}\u3002`,
  tianxing: "\u5929\u884C",
  tianxing_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6B66\u5C06\u724C\u4E0A\u7684\u300C\u50A8\u300D\u6570\u4E0D\u5C0F\u4E8E3\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97\u6240\u6709\u300C\u50A8\u300D\uFF0C\u7136\u540E\u5931\u53BB\u6280\u80FD\u3016\u50A8\u5143\u3017\uFF0C\u9009\u62E9\u83B7\u5F97\u4EE5\u4E0B\u6280\u80FD\u4E2D\u7684\u4E00\u4E2A\uFF1A${get.poptip("rerende")}/${get.poptip("rezhiheng")}/${get.poptip("olluanji")}/${get.poptip("caopi_xingdong")}\u3002`,
  shen_zhenji: "\u795E\u7504\u5B93",
  shen_zhenji_prefix: "\u795E",
  shenfu: "\u795E\u8D4B",
  shenfu_info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E3A\uFF1A\u5947\u6570\uFF0C\u4F60\u53EF\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\u3002\u82E5\u5176\u56E0\u6B64\u8FDB\u5165\u8FC7\u6FD2\u6B7B\u72B6\u6001\uFF0C\u4F60\u53EF\u91CD\u590D\u6B64\u6D41\u7A0B\uFF08\u4E0D\u80FD\u9009\u62E9\u672C\u6B21\u5DF2\u9009\u62E9\u8FC7\u7684\u89D2\u8272\uFF09\u3002\u5076\u6570\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4F60\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u6216\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002\u82E5\u5176\u624B\u724C\u6570\u7B49\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u91CD\u590D\u6B64\u6D41\u7A0B\uFF08\u4E0D\u80FD\u9009\u62E9\u672C\u6B21\u5DF2\u9009\u62E9\u8FC7\u7684\u89D2\u8272\uFF09\u3002",
  qixian: "\u4E03\u5F26",
  qixian_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650\u89C6\u4E3A7\u3002",
  caopi_xingdong: "\u884C\u52A8",
  caopi_xingdong_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u5BF9\u9664\u4F60\u4EE5\u5916\u7684\u89D2\u8272\u4F7F\u7528\u6B64\u724C\u5E76\u5728\u6B64\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\u548C\u4F60\u5404\u6478\u4E00\u5F20\u724C\uFF1B\u6216\u8DF3\u8FC7\u4E0B\u56DE\u5408\u7684\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5\u3002",
  shen_dianwei: "\u795E\u5178\u97E6",
  shen_dianwei_prefix: "\u795E",
  juanjia: "\u6350\u7532",
  juanjia_info: "\u9501\u5B9A\u6280\u3002\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5E9F\u9664\u4E00\u4E2A\u9632\u5177\u680F\uFF0C\u7136\u540E\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u6B66\u5668\u680F\u3002",
  qiexie: "\u6308\u631F",
  qiexie_info: `\u9501\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u5728\u5269\u4F59\u6B66\u5C06\u724C\u5806\u4E2D\u968F\u673A\u89C2\u770B\u4E94\u5F20\u724C\uFF0C\u9009\u62E9\u5176\u4E2D\u7684\u4EFB\u610F\u5F20\uFF0C\u5C06\u5176\u8F6C\u5316\u4E3A${get.poptip({
    id: "qiexie_equip1",
    name: "\u6B66\u5668\u724C",
    type: "character",
    info: "1.\u6B64\u724C\u4E0D\u5177\u6709\u82B1\u8272\u548C\u70B9\u6570\uFF0C\u4E14\u5176\u653B\u51FB\u8303\u56F4\u7B49\u4E8E\u6B64\u6B66\u5C06\u724C\u7684\u4F53\u529B\u4E0A\u9650\u3002<br>2.\u6B64\u6B66\u5668\u724C\u7684\u6280\u80FD\u4E3A\u8BE5\u6B66\u5C06\u724C\u4E0A\u6240\u6709\u63CF\u8FF0\u4E2D\u5305\u542B\u201C\u3010\u6740\u3011\u201D\u4E14\u4E0D\u5177\u6709\u9501\u5B9A\u6280\u4EE5\u5916\u7684\u6807\u7B7E\u7684\u6280\u80FD\u3002<br>3.\u6B64\u6B66\u5668\u724C\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\u65F6\uFF0C\u6539\u4E3A\u653E\u56DE\u6B66\u5C06\u724C\u5806\u3002"
  })}\u7F6E\u5165\u4F60\u7684\u6B66\u5668\u680F\u3002`,
  cuijue: "\u6467\u51B3",
  cuijue_info: "\u6BCF\u56DE\u5408\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u8DDD\u79BB\u6700\u8FDC\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF08\u6CA1\u6709\u5219\u4E0D\u9009\uFF09\u3002",
  shen_sunquan: "\u795E\u5B59\u6743",
  shen_sunquan_prefix: "\u795E",
  junk_zhangjiao: "OL\u795E\u5F20\u89D2",
  junk_zhangjiao_prefix: "OL\u795E",
  ol_zhangsong: "OL\u754C\u5F20\u677E",
  ol_zhangsong_prefix: "OL\u754C",
  olqiangzhi: "\u5F3A\u8BC6",
  olqiangzhi_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u89C2\u770B\u5E76\u5C55\u793A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u672C\u9636\u6BB5\u4F7F\u7528\u6B64\u7C7B\u522B\u7684\u724C\u540E\u53EF\u6478\u4E00\u5F20\u724C\u3002",
  olxiantu: "\u732E\u56FE",
  olxiantu_info: "\u5176\u4ED6\u89D2\u8272\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u81F3\u591A\u4E24\u5F20\u724C\u7136\u540E\u4EA4\u7ED9\u5176\u7B49\u91CF\u724C\u3002\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u9020\u6210\u4F24\u5BB3\u5C0F\u4E8E\u4F60\u4EE5\u6B64\u6CD5\u4EA4\u7ED9\u5176\u7684\u724C\u6570\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  ol_jsrg_zhanghe: "\u95EA\u5F20\u90C3",
  ol_jsrg_zhanghe_prefix: "\u95EA",
  olqiongtu: "\u7A77\u9014",
  olqiongtu_info: "\u7FA4\u52BF\u529B\u6280\uFF0C\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u987B\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u3002\u82E5\u4F60\u672A\u56E0\u6B64\u653E\u7F6E\u724C\uFF0C\u4F60\u83B7\u5F97\u6B66\u5C06\u724C\u4E0A\u7684\u6240\u6709\u724C\uFF0C\u5E76\u53D8\u66F4\u52BF\u529B\u4E3A\u9B4F\u3002",
  olxianzhu: "\u5148\u8457",
  olxianzhu_info: "\u9B4F\u52BF\u529B\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5404\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u9526\u56CA\u724C\u6216\u88C5\u5907\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u3002\u82E5\u6B64\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4F7F\u7528\u672C\u6B21\u5F03\u7F6E\u7684\u724C\u3002",
  ol_caojie: "OL\u754C\u66F9\u8282",
  ol_caojie_prefix: "OL\u754C",
  olshouxi: "\u5B88\u73BA",
  olshouxi_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6210\u4E3A\u4F24\u5BB3\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u5F03\u7F6E\u81F3\u5C11\u4E00\u5F20\u4F24\u5BB3\u724C\uFF0C\u5BF9\u4F7F\u7528\u8005\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u7136\u540E\u82E5\u6B64\u724C\u672A\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u6478\u724C\u81F3\u624B\u724C\u4E0A\u9650\u3002",
  olhuimin: "\u60E0\u6C11",
  olhuimin_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u4EFB\u610F\u624B\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E\u4F53\u529B\u503C\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\u81F3\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF08X\u4E3A\u8FD9\u4E9B\u89D2\u8272\u4E2D\u624B\u724C\u6570\u5927\u4E8E\u4F53\u529B\u503C\u7684\u89D2\u8272\u6570\uFF09\u3002",
  ol_re_xinxianying: "OL\u754C\u8F9B\u5BAA\u82F1",
  ol_re_xinxianying_prefix: "OL\u754C",
  olcaishi: "\u624D\u8BC6",
  olcaishi_info: "\u5F53\u4F60\u6BCF\u8F6E\u9996\u6B21\u4F7F\u7528\u4E00\u79CD\u7C7B\u578B\u7684\u724C\u540E\uFF0C\u672C\u8F6E\u4F60\u7684\u624B\u724C\u4E0A\u9650+1\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u4E0A\u9650\u4E0D\u4E3A\u5168\u573A\u6700\u5927\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u672C\u56DE\u5408\u6B64\u6280\u80FD\u5931\u6548\u3002",
  olzhongjian: "\u5FE0\u9274",
  olzhongjian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C55\u793A\u4E00\u540D\u5176\u4ED6\u89D2\u8272X\u5F20\u624B\u724C\uFF08X\u4E3A\u5176\u4F53\u529B\u503C\uFF09\uFF0C\u7136\u540E\u4F60\u5C55\u793A\u4E00\u5F20\u624B\u724C\u3002\u82E5\u5C55\u793A\u5176\u7684\u724C\u5305\u542B\u4E0E\u4F60\u5C55\u793A\u724C\uFF1A\u989C\u8272\u76F8\u540C\u7684\u724C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u6216\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF1B\u724C\u540D\u76F8\u540C\u7684\u724C\uFF0C\u672C\u9636\u6BB5\u6B64\u6280\u80FD\u6539\u4E3A\u9650\u4E24\u6B21\u3002",
  ol_sb_chengyu: "OL\u8C0B\u7A0B\u6631",
  ol_sb_chengyu_prefix: "OL\u8C0B",
  olsbliduan: "\u623E\u65AD",
  olsbliduan_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u540E\uFF0C\u4EE4\u4F60\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u9526\u56CA\u724C\u53EF\u4EE5\u591A\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\uFF1B\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u540E\uFF0C\u4EE4\u4F60\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u3010\u6740\u3011\u53EF\u4EE5\u591A\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u3002",
  olsbdanchi: "\u80C6\u6301",
  olsbdanchi_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4E0E\u4F60\u8DDD\u79BB1\u4EE5\u5185\u7684\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u53D7\u5230\u4F24\u5BB3\u7684\u89D2\u8272\u9009\u62E9\u4E00\u4E2A\u7C7B\u578B\u3002\u7136\u540E\u4F24\u5BB3\u6765\u6E90\u672C\u56DE\u5408\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u540E\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u65E0\u4E2D\u751F\u6709\u3011\uFF0C\u82E5\u4E0E\u201D\u80C6\u6301\u201D\u9009\u62E9\u7684\u7C7B\u578B\u4E0D\u540C\uFF0C\u4F60\u53EF\u989D\u5916\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  old_olsbdanchi: "\u80C6\u6301",
  old_olsbdanchi_info: "\u4F60\u6BCF\u56DE\u5408\u9996\u6B21\u56E0\u724C\u9020\u6210\u4F24\u5BB3\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u6B64\u724C\u76EE\u6807\u89D2\u8272\u540C\u65F6\u731C\u6D4B\uFF0C\u4F24\u5BB3\u6765\u6E90\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u4E3A\u3010\u6740\u3011\u6216\u9526\u56CA\u724C\u3002\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u6709\u89D2\u8272\u731C\u5BF9\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF1B\u82E5\u6709\u89D2\u8272\u731C\u9519\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  ol_sb_dongzhao: "OL\u8C0B\u8463\u662D",
  ol_sb_dongzhao_prefix: "OL\u8C0B",
  olsbshunji: "\u987A\u673A",
  olsbshunji_info: "\u6BCF\u8F6E\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\uFF0C\u5F53\u4E00\u540D\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u6478\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u7B49\u91CF\u5F20\u724C\u3002\u82E5\u4F60\u56E0\u6B64\u5931\u53BB\u4E86\u4E00\u4E2A\u724C\u540D\u7684\u6240\u6709\u724C\uFF08\u6BCF\u4E2A\u724C\u540D\u9650\u4E00\u6B21\uFF09\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  olsbyishi: "\u79FB\u52BF",
  olsbyishi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4FDD\u7559\u624B\u724C\u4E2D\u6BCF\u4E2A\u82B1\u8272\u5404\u4E00\u5F20\u724C\u5E76\u5C55\u793A\uFF0C\u5C06\u5176\u4F59\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u672A\u56E0\u6B64\u5931\u53BB\u624B\u724C\uFF0C\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF0C\u4F60\u4E0D\u56E0\u4F7F\u7528\u800C\u5931\u53BB\u4E0E\u79FB\u52A8\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u540E\uFF0C\u6478\u4E00\u5F20\u724C\u3002",
  ol_sb_xizhicai: "OL\u8C0B\u620F\u5FD7\u624D",
  ol_sb_xizhicai_prefix: "OL\u8C0B",
  olsbxinchuan: "\u85AA\u4F20",
  olsbxinchuan_info: "\u4F60\u4F7F\u7528\u7684\u9526\u56CA\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u4F9D\u6B21\u6267\u884CX\u6B21\u6478\u4E00\u5F20\u724C\u548CX\u6B21\u5F03\u7F6E\u4E00\u5F20\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u5F03\u724C\u5806\u7F3A\u5C11\u7684\u82B1\u8272\u6570\uFF09\uFF0C\u7136\u540E\u82E5\u5176\u624B\u724C\u6570\u53D8\u4E3A\u4F53\u529B\u503C\uFF0C\u4EE4\u5176\u4E0B\u5BB6\u6267\u884C\u5269\u4F59\u6D41\u7A0B\u3002",
  olsbjinjin: "\u91D1\u70EC",
  olsbjinjin_info: "\u4F60\u9700\u8981\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u53EF\u4EE5\u5C06\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u4EFB\u610F\u5F20\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u724C\u79FB\u51FA\u6E38\u620F\u5E76\u5931\u53BB\u3016\u91D1\u70EC\u3017\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E4B\uFF1B\u7136\u540E\u4F60\u4E8E\u4E0B\u4E2A\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u56DE\u5408\u7ED3\u675F\u65F6\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u79FB\u51FA\u6E38\u620F\u7684\u724C\u548C\u3016\u91D1\u70EC\u3017\u3002",
  ol_jsrg_zhujun: "\u95EA\u6731\u5101",
  ol_jsrg_zhujun_prefix: "\u95EA",
  olfendi: "\u5206\u654C",
  olfendi_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u5C55\u793A\u5176\u81F3\u591AX\u5F20\u624B\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u76F4\u5230\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\uFF0C\u5176\u53EA\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u5BF9\u5E94\u5B9E\u4F53\u724C\u5168\u4E3A\u8FD9\u4E9B\u724C\u7684\u724C\uFF0C\u4E14\u6B64\u3010\u6740\u3011\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F97\u5176\u624B\u724C\u6216\u5F03\u724C\u5806\u4E2D\u7684\u8FD9\u4E9B\u724C\u3002",
  oljuxiang: "\u62D2\u964D",
  oljuxiang_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u4E8E\u6478\u724C\u9636\u6BB5\u5916\u83B7\u5F97\u724C\u540E\uFF0C\u53EF\u4EE5\u5F03\u7F6E\u8FD9\u4E9B\u724C\uFF0C\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u672C\u56DE\u5408\u51FA\u3010\u6740\u3011\u6B21\u6570+X\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\uFF09\u3002",
  ol_jsrg_sunjian: "\u95EA\u5B59\u575A",
  ol_jsrg_sunjian_prefix: "\u95EA",
  olpingtao: "\u5E73\u8BA8",
  olpingtao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u4F60\u672C\u56DE\u5408\u83B7\u5F97\u4E00\u4E2A\u201C\u8BA8\u201D\u6807\u8BB0\uFF1B2.\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u6709\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u3002\u4F60\u4F7F\u7528\u3010\u6740\u3011\u53EF\u5F03\u7F6E\u4E00\u679A\u201C\u8BA8\u201D\u6807\u8BB0\u5E76\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u3002",
  oljuelie: "\u7EDD\u70C8",
  oljuelie_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u5F03\u7F6E\u81F3\u591AX\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\uFF0C\u7136\u540E\u4EE4\u76EE\u6807\u89D2\u8272\u5171\u5F03\u7F6E\u7B49\u91CF\u7684\u724C\uFF1B\u7136\u540E\u82E5\u4F60\u7684\u624B\u724C\u6570\u6216\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C0F\uFF0C\u6B64\u3010\u6740\u3011\u57FA\u7840\u4F24\u5BB3+1\u3002\u4F60\u56E0\u6B64\u3010\u6740\u3011\u6740\u6B7B\u4E00\u540D\u89D2\u8272\u540E\uFF0C\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\u3002",
  dm_sunquan: "\u9B54\u5B59\u6743",
  dm_sunquan_prefix: "\u9B54",
  olquanyu: "\u6743\u5FA1",
  olquanyu_info: `\u9501\u5B9A\u6280\uFF0C\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u89D2\u8272\u540C\u65F6\u9009\u62E9\u4E00\u9879\u5176\u672C\u5C40\u672A\u9009\u62E9\u8FC7\u7684\u201C${get.poptip({
    id: "quanyu_effect",
    name: "\u6743\u5FA1",
    type: "character",
    info: "<li>\u767D\u8679\uFF1A\u4F24\u5BB3+1<br><li>\u9752\u51A5\uFF1A\u76EE\u6807+1<br><li>\u8F9F\u90AA\uFF1A\u65E0\u89C6\u9632\u5177<br><li>\u7D2B\u7535\uFF1A\u4E0D\u53EF\u54CD\u5E94<br><li>\u767E\u91CC\uFF1A\u989D\u5916\u7ED3\u7B97<br><li>\u6D41\u661F\uFF1A\u65E0\u6B21\u6570\u9650\u5236"
  })}\u201D\u6548\u679C\uFF0C\u7136\u540E\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u4E0E\u4F60\u9009\u62E9\u6548\u679C\u76F8\u540C\u7684\u89D2\u8272\u6570\u4E14\u81F3\u591A\u4E3A3\uFF09\u3002\u4F60\u4F7F\u7528\u7684\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u7684\u3010\u6740\u3011\u9644\u5E26\u4F60\u672C\u8F6E\u6240\u9009\u7684\u201C\u6743\u5FA1\u201D\u6548\u679C\u3002`,
  oltianen: "\u5929\u6069",
  oltianen_effect: "\u4E0D\u8BA1\u4E0A\u9650",
  oltianen_info: `\u9501\u5B9A\u6280\uFF0C\u6BCF\u56DE\u5408\u5404\u9650\u4E00\u6B21\uFF0C\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF1A\u82E5\u672C\u8F6E\u4F60\u4E0E\u5176\u9009\u62E9\u7684\u201C\u6743\u5FA1\u201D\u6548\u679C\u4E0D\u540C\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF0C\u5BF9\u5176\u53D1\u52A8\u4E00\u6B21${get.poptip("olquanyu")}\uFF1B\u82E5\u4E0E\u4F60\u76F8\u540C\uFF0C\u4F60\u4ECE\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u7684\u3010\u6740\u3011\u3002`,
  olqiangang: "\u4E7E\u7EB2",
  olqiangang_info: `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF${get.poptip("rule_rumo")}\uFF0C\u5931\u53BB${get.poptip("oltianen")}\uFF0C\u7136\u540E\u672C\u5C40\u4F60\u4F7F\u7528\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u7684\u3010\u6740\u3011\u5747\u6267\u884C\u76EE\u6807\u6240\u9009\u62E9\u8FC7\u7684\u6240\u6709\u201C\u6743\u5FA1\u201D\u6548\u679C\u3002`,
  ol_sb_guojia: "OL\u8C0B\u90ED\u5609",
  ol_sb_guojia_prefix: "OL\u8C0B",
  olsbdinglun: "\u5B9A\u8BBA",
  olsbdinglun_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u9009\u62E9\u81F3\u591A\u534A\u6570\u89D2\u8272\uFF08\u5411\u4E0A\u53D6\u6574\uFF09\uFF0C\u82E5\u8FD9\u4E9B\u89D2\u8272\u7684\u624B\u724C\u6570\u4E4B\u548C\u5927\u4E8E\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\u6570\u4E4B\u548C\uFF0C\u8FD9\u4E9B\u89D2\u8272\u83B7\u5F97${get.poptip("olsbquxi")}\u81F3\u4F60\u4E0B\u4E2A\u51C6\u5907\u9636\u6BB5\u5E76\u6478\u4E00\u5F20\u724C\u3002`,
  olsbquxi: "\u8D8B\u88AD",
  olsbquxi_info: "\u51FA\u724C\u9636\u6BB5\u5404\u9650\u4E00\u6B21\uFF0C\u4F60\u7684\u3010\u95EA\u3011/\u3010\u6843\u3011\u53EF\u4EE5\u5F53\u505A\u3010\u8FC7\u6CB3\u62C6\u6865\u3011/\u3010\u987A\u624B\u7275\u7F8A\u3011\u4F7F\u7528\u3002",
  olsbjieli: "\u89E3\u7F79",
  olsbjieli_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6210\u4E3A\u4E00\u5F20\u724C\u7684\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u7531\u4F60\u91CD\u65B0\u9009\u62E9\u6B64\u724C\u7684\u76EE\u6807\uFF1B2\u89C2\u770B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u6240\u6709\u624B\u724C\uFF0C\u83B7\u5F97\u5176\u4E2D\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u3002",
  ol_re_yujin: "OL\u754C\u4E8E\u7981",
  ol_re_yujin_prefix: "OL|\u754C",
  ol_zhenjun: "\u9547\u519B",
  ol_zhenjun_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u540D\u89D2\u8272X\u5F20\u724C\uFF08X\u4E3A\u5176\u624B\u724C\u6570\u51CF\u4F53\u529B\u503C\u4E14\u81F3\u5C11\u4E3A1\uFF09\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F60\u5F03\u7F6E\u4E0E\u5176\u4E2D\u975E\u88C5\u5907\u724C\u6570\u7B49\u91CF\u7684\u724C\uFF1A2.\u7ED3\u675F\u9636\u6BB5\uFF0C\u5176\u6478\u4E0E\u5176\u4E2D\u975E\u88C5\u5907\u724C\u6570\u7B49\u91CF\u7684\u724C\u3002",
  ol_yizhong: "\u6BC5\u91CD",
  ol_yizhong_info: "\u9501\u5B9A\u6280\uFF0C\u4F53\u529B\u503C\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u7684\u9ED1\u8272\u3010\u6740\u3011\u65E0\u6548\uFF0C\u624B\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u65E0\u6CD5\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u9ED1\u8272\u3010\u6740\u3011\u3002",
  ol_sb_xuyou: "OL\u8C0B\u8BB8\u6538",
  ol_sb_xuyou_prefix: "OL\u8C0B",
  olsbqianfu: "\u8FC1\u9644",
  olsbqianfu_info: "\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u9633\uFF1A\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u4F7F\u7528\uFF1A\u9634\uFF1A\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u3010\u706B\u653B\u3011\u4F7F\u7528\u3002\u7ED3\u7B97\u540E\uFF0C\u4F60\u53EF\u5C06\u56E0\u6B64\u5F03\u7F6E\u7684\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002",
  olsbyushi: "\u9A6D\u52BF",
  olsbyushi_info: `\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\uFF1A\u6709\u8F6C\u6362\u6280\u7684\u89D2\u8272\u5207\u6362\u5176\u4E00\u4E2A\u8F6C\u6362\u6280\u7684\u72B6\u6001\uFF1A\u65E0\u8F6C\u6362\u6280\u7684\u89D2\u8272\u83B7\u5F97\u51FA\u724C\u9636\u6BB5\u5404\u9650\u4E00\u6B21\u7684${get.poptip("olsbqianfu")}\uFF0C\u76F4\u5230\u5176\u5931\u53BB\u6700\u540E\u7684\u624B\u724C\u3002\u6BCF\u8F6E\u524DX\u6B21\uFF0C\u6709\u8F6C\u6362\u6280\u5207\u6362\u72B6\u6001\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\u3002`,
  olsbfenchao: "\u711A\u5DE2",
  olsbfenchao_info: "\u9650\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u5F03\u724C\u5806\u4E2D\u7684\u4F24\u5BB3\u724C\uFF08\u4E0D\u8D85\u8FC7\u5B58\u6D3B\u4EBA\u6570\uFF09\u4E14\u4EE4\u8FD9\u4E9B\u724C\u9020\u6210\u4F24\u5BB3\u65F6\u6539\u4E3A\u706B\u7130\u4F24\u5BB3\u3002",
  ol_sb_lusu: "OL\u8C0B\u9C81\u8083",
  ol_sb_lusu_prefix: "OL\u8C0B",
  lusu_phaseZhunbei: "\u51C6\u5907\u9636\u6BB5",
  lusu_phaseZhunbei_info: "\u51C6\u5907\u9636\u6BB5",
  lusu_phaseJudge: "\u5224\u5B9A\u9636\u6BB5",
  lusu_phaseJudge_info: "\u5224\u5B9A\u9636\u6BB5",
  lusu_phaseDraw: "\u6478\u724C\u9636\u6BB5",
  lusu_phaseDraw_info: "\u6478\u724C\u9636\u6BB5",
  lusu_phaseUse: "\u51FA\u724C\u9636\u6BB5",
  lusu_phaseUse_info: "\u51FA\u724C\u9636\u6BB5",
  lusu_phaseDiscard: "\u5F03\u724C\u9636\u6BB5",
  lusu_phaseDiscard_info: "\u5F03\u724C\u9636\u6BB5",
  lusu_phaseJieshu: "\u7ED3\u675F\u9636\u6BB5",
  lusu_phaseJieshu_info: "\u7ED3\u675F\u9636\u6BB5",
  olsbduduan: "\u72EC\u65AD",
  olsbduduan_info: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u8DF3\u8FC7\u672C\u56DE\u5408\u5224\u5B9A\u3001\u6478\u724C\u3001\u51FA\u724C\u548C\u5F03\u724C\u9636\u6BB5\u4E2D\u7684\u4E00\u4E2A\u9636\u6BB5\uFF08\u6BCF\u9636\u6BB5\u9650\u4E00\u6B21\uFF09\uFF0C\u5E76\u4EA4\u6362\u5176\u4E2D\u53E6\u5916\u4E24\u4E2A\u9636\u6BB5\u3002",
  olsbyinglve: "\u82F1\u7565",
  olsbyinglve_info: "\u51FA\u724C\u9636\u6BB5\u5404\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\uFF1A1.\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+2\uFF1B2.\u6478\u4E24\u5F20\u724C\uFF0C\u4E0B\u4E2A\u5F03\u724C\u9636\u6BB5\u624B\u724C\u4E0A\u9650-2\u3002",
  olsbmengshi: "\u76DF\u52BF",
  olsbmengshi_info: "\u9650\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u5931\u53BBX\u70B9\u4F53\u529B\uFF08X\u4E3A\u8FD9\u4E24\u540D\u89D2\u8272\u4F53\u529B\u503C\u4E4B\u5DEE\u4E14\u4E0D\u80FD\u4E3A0\uFF09\uFF0C\u4EE4\u8FD9\u4E24\u540D\u89D2\u8272\u4EA4\u6362\u4F53\u529B\u503C\u3002\u7136\u540E\u76F4\u5230\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1\uFF0C\u6BCF\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  ol_sb_zhugeliang: "OL\u8C0B\u8BF8\u845B\u4EAE",
  ol_sb_zhugeliang_prefix: "OL\u8C0B",
  olsbzhitian: "\u77E5\u5929",
  olsbzhitian_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u724C\u5806\u9876\u7684\u4E03\u5F20\u724C\u5BF9\u4F60\u53EF\u89C1\u3002\u4F60\u7684\u3010\u706B\u653B\u3011\u7ED3\u7B97\u4E2D\uFF0C\u4F60\u53EF\u89C2\u770B\u5E76\u9009\u62E9\u724C\u5806\u9876\u4E03\u5F20\u724C\u4E2D\u7684\u4E00\u5F20\u724C\u4EE3\u66FF\u3010\u706B\u653B\u3011\u5F03\u724C\u3002",
  olsbwujing: "\u6B66\u9756",
  olsbwujing_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u6709\u724C\u4E0D\u56E0\u4F7F\u7528\u800C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u65E0\u6B21\u6570\u9650\u5236\uFF1B\u6BCF\u56DE\u5408\u9996\u6B21\u6709\u4E0D\u4E3A\u624B\u724C\u7684\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  olsbzhijue: "\u667A\u7EDD",
  olsbzhijue_info: "\u8F6C\u6362\u6280\uFF0C\u9633\uFF1A\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C06\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u5F53\u3010\u706B\u653B\u3011\u4F7F\u7528\uFF1B\u9634\uFF1A\u5C06\u4E00\u79CD\u989C\u8272\u7684\u624B\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF08\u6BCF\u79CD\u989C\u8272\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\uFF0C\u7136\u540E\u53EF\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u4EE4\u3016\u77E5\u5929\u3017\u53EF\u89C1\u724C\u4E0E\u89C2\u770B\u724C\u6570-1\uFF08\u81F3\u591A\u51CF\u81F31\uFF09\uFF0C\u7136\u540E\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  ol_madai: "OL\u754C\u9A6C\u5CB1",
  ol_madai_prefix: "OL\u754C",
  olqianxi: "\u6F5C\u88AD",
  olqianxi_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u8DDD\u79BB\u4E3A1\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u4E0E\u6B64\u724C\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\uFF0C\u4E14\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u6B64\u724C\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  ol_sb_yl_luzhi: "OL\u8C0B\u5362\u690D",
  ol_sb_yl_luzhi_prefix: "OL\u8C0B",
  olsibing: "\u53F8\u5175",
  olsibing_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u2460\u5F53\u4F60\u4F7F\u7528\u4F24\u5BB3\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u7EA2\u8272\u724C\u4EE4\u76EE\u6807\u5F03\u7F6E\u7B49\u91CF\u7EA2\u8272\u624B\u724C\uFF0C\u5426\u5219\u4E0D\u80FD\u54CD\u5E94\u8BE5\u724C\uFF1B\u2461\u4EE5\u4F60\u4E3A\u76EE\u6807\u7684\u4F24\u5BB3\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u672A\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u9ED1\u8272\u724C\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  olliance: "\u655B\u7B56",
  olliance_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u7684\u624B\u724C\u6570\u53D8\u5316\u540E\uFF0C\u82E5\u4E3A\u5168\u573A\u6700\u5C11\uFF0C\u4F60\u53EF\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4E0B\u4E00\u6B21\u6709\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  ol_guanzhang: "OL\u754C\u5173\u5174\u5F20\u82DE",
  ol_guanzhang_prefix: "OL\u754C",
  olfuhun: "\u7236\u9B42",
  olfuhun_info: `\u4F60\u53EF\u5C06\u4E24\u5F20\u724C\u5F53\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002\u4F60\u4F7F\u7528\u7684\u8F6C\u5316\u3010\u6740\u3011\u76EE\u6807\u89D2\u8272\u53EA\u80FD\u4F7F\u7528\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\u54CD\u5E94\uFF1B\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u672C\u56DE\u5408\u83B7\u5F97${get.poptip("new_rewusheng")}\u548C${get.poptip("olpaoxiao")}\u3002`,
  ol_sunxiu: "OL\u754C\u5B59\u4F11",
  ol_sunxiu_prefix: "OL\u754C",
  ol_sb_zhangxiu: "OL\u8C0B\u5F20\u7EE3",
  ol_sb_zhangxiu_prefix: "OL\u8C0B",
  olsbchoulie: "\u4EC7\u730E",
  olsbchoulie_info: "\u9650\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u672C\u56DE\u5408\u4F60\u7684\u6BCF\u4E2A\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u5F53\u5176\u6210\u4E3A\u6B64\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u5176\u53EF\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\u6216\u6B66\u5668\u724C\u4EE4\u6B64\u3010\u6740\u3011\u65E0\u6548\u3002",
  olsbzhuijiao: "\u8FFD\u527F",
  olsbzhuijiao_info: "\u9501\u5B9A\u6280\u3002\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u82E5\u4F60\u4F7F\u7528\u7684\u4E0A\u4E00\u5F20\u724C\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u4EE4\u6B64\u3010\u6740\u3011\u4F24\u5BB3+1\u3002\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u540E\uFF0C\u82E5\u4ECD\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  ol_sb_zhaoyun: "OL\u8C0B\u8D75\u4E91",
  ol_sb_zhaoyun_prefix: "OL\u8C0B",
  olsbnilan: "\u9006\u6F9C",
  olsbnilan_info: "\u5F53\u4F60\u4E0D\u56E0\u6B64\u6280\u80FD\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u82E5\u5176\u4E2D\u6709\u3010\u6740\u3011\uFF0C\u4F60\u53EF\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B2.\u6478\u4E24\u5F20\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u4E0B\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\u53EF\u4EE5\u6267\u884C\u53E6\u4E00\u9879\u3002",
  olsbjueya: "\u7EDD\u5D16",
  olsbjueya_info: "\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u4E00\u5F20\u4F60\u672A\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u57FA\u672C\u724C\u65F6\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E4B\u3002",
  ol_sb_zhangfei: "OL\u8C0B\u5F20\u98DE",
  ol_sb_zhangfei_prefix: "OL\u8C0B",
  olsbjingxian: "\u656C\u8D24",
  olsbjingxian_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u5176\u81F3\u591A\u4E24\u5F20\u975E\u57FA\u672C\u724C\uFF0C\u7136\u540E\u5176\u9009\u62E9\u7B49\u91CF\u9879\uFF1A1.\u5176\u4E0E\u4F60\u5404\u6478\u4E00\u5F20\u724C\uFF1B2.\u4EE4\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\u3002",
  olsbxieyong: "\u72ED\u52C7",
  olsbxieyong_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u76F4\u81F3\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\uFF0C\u4F60\u5904\u4E8E\u3010\u9152\u3011\u7684\u72B6\u6001\u3002\u5176\u4E8E\u6B64\u671F\u95F4\u4F7F\u7528\u4E00\u5F20\u724C\u540E\uFF08\u76EE\u6807\u4E0D\u4E3A\u5176\u81EA\u5DF1\uFF09\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u65E0\u89C6\u9632\u5177\u7684\u3010\u6740\u3011\u3002",
  ol_liaohua: "OL\u754C\u5ED6\u5316",
  ol_liaohua_prefix: "OL\u754C",
  oldangxian: "\u5F53\u5148",
  oldangxian_info: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u51FA\u724C\u9636\u6BB5\u3002\u6B64\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672A\u4E8E\u6B64\u9636\u6BB5\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u5BF9\u81EA\u5DF1\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  olfuli: "\u4F0F\u67A5",
  olfuli_info: "\u9650\u5B9A\u6280\uFF0C\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u5C06\u4F53\u529B\u56DE\u590D\u81F3X\u70B9\uFF0C\u5C06\u624B\u724C\u6478\u81F3X\u5F20\u3002\u82E5\u4F60\u672C\u5C40\u6E38\u620F\u9020\u6210\u7684\u4F24\u5BB3\u6570\u5C0F\u4E8EX\uFF0C\u5219\u4F60\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF08X\u4E3A\u5B58\u6D3B\u52BF\u529B\u6570\uFF09\u3002",
  ol_sb_huangyueying: "OL\u8C0B\u9EC4\u6708\u82F1",
  ol_sb_huangyueying_prefix: "OL\u8C0B",
  olsblixian: "\u7406\u8D24",
  olsblixian_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u5F53\u3010\u65E0\u4E2D\u751F\u6709\u3011\u4F7F\u7528\u3002\u5F53\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u4E09\u79CD\u4E0D\u540C\u724C\u540D\u7684\u9526\u56CA\u724C\u540E\uFF0C\u6B64\u6280\u80FD\u4E8E\u4F60\u7684\u7ED3\u675F\u9636\u6BB5\u4E5F\u53EF\u53D1\u52A8\u3002",
  olsbbingcai: "\u5E76\u624D",
  olsbbingcai_info: "\u6BCF\u56DE\u5408\u7B2C\u4E00\u5F20\u57FA\u672C\u724C\u88AB\u4F7F\u7528\u65F6\uFF0C\u4F60\u53EF\u91CD\u94F8\u4E00\u5F20\u724C\u3002\u82E5\u4E24\u5F20\u724C\u5747\u4E3A\u4F24\u5BB3\u7C7B\u6216\u975E\u4F24\u5BB3\u7C7B\uFF0C\u5219\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\u3002\u7136\u540E\u82E5\u91CD\u94F8\u7684\u724C\u4E3A\u9526\u56CA\u724C\uFF0C\u4F60\u4E3A\u3016\u7406\u8D24\u3017\u6DFB\u52A0\u4E00\u4E2A\u724C\u540D\uFF1A\u3010\u987A\u624B\u7275\u7F8A\u3011\uFF1B\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\uFF1B\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u3002\u4EE5\u4E0A\u724C\u540D\u5747\u6DFB\u52A0\u540E\uFF0C\u3016\u7406\u8D24\u3017\u4E8E\u4F60\u7684\u51C6\u5907\u9636\u6BB5\u4E5F\u53EF\u53D1\u52A8\u3002",
  old_olsblixian: "\u7406\u8D24",
  old_olsblixian_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u4E2A\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u83B7\u5F97\u5F03\u724C\u5806\u4E2D\u6240\u6709\u672C\u56DE\u5408\u76EE\u6807\u5305\u542B\u4F60\u7684\u9526\u56CA\u724C\u3002\u4F60\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u724C\u4EC5\u53EF\u5F53\u4F5C\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u4F7F\u7528\u3002",
  ol_sb_jushou: "OL\u8C0B\u6CAE\u6388",
  ol_sb_jushou_prefix: "OL\u8C0B",
  olsbguliang: "\u56FA\u7CAE",
  olsbguliang_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u65E0\u6CD5\u54CD\u5E94\u5176\u5BF9\u4F60\u4F7F\u7528\u7684\u724C\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  olsbxutu: "\u5F90\u56FE",
  olsbxutu_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u724C\u5806\u9876\u4E09\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u8D44\u201D\u3002\u6BCF\u4E2A\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u5C06\u672C\u56DE\u5408\u5F03\u724C\u5806\u7684\u4E00\u5F20\u724C\u4E0E\u4E00\u5F20\u201C\u8D44\u201D\u4EA4\u6362\uFF0C\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4E09\u5F20\u82B1\u8272\u6216\u70B9\u6570\u76F8\u540C\u7684\u201C\u8D44\u201D\uFF0C\u7136\u540E\u5C06\u201C\u8D44\u201D\u8865\u81F3\u4E09\u5F20\u3002",
  ol_lingtong: "OL\u754C\u51CC\u7EDF",
  ol_lingtong_prefix: "OL\u754C",
  olxuanfeng: "\u65CB\u98CE",
  olxuanfeng_info: "\u5F53\u4F60\u4E00\u6B21\u6027\u5931\u53BB\u81F3\u5C11\u4E24\u5F20\u724C\u540E\uFF0C\u6216\u5931\u53BB\u88C5\u5907\u533A\u7684\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u4F9D\u6B21\u5F03\u7F6E\u4E00\u81F3\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5171\u8BA1\u4E24\u5F20\u724C\u3002",
  ol_jianyong: "OL\u754C\u7B80\u96CD",
  ol_jianyong_prefix: "OL\u754C",
  olqiaoshui: "\u5DE7\u8BF4",
  olqiaoshui_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u4E0B\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u53EF\u4EE5\u4E3A\u6B64\u724C\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF0C\u6B64\u6280\u80FD\u4E8E\u672C\u56DE\u5408\u5931\u6548\u4E14\u672C\u56DE\u5408\u4F60\u4E0D\u80FD\u4F7F\u7528\u9526\u56CA\u724C\u3002",
  ol_caozhang: "OL\u754C\u66F9\u5F70",
  ol_caozhang_prefix: "OL\u754C",
  oljiangchi: "\u5C06\u9A70",
  oljiangchi_info: "\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u6478\u4E00\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650-1\uFF0C\u4E14\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2461\u91CD\u94F8\u4E00\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
  ol_sb_jiangwei: "OL\u8C0B\u59DC\u7EF4",
  ol_sb_jiangwei_prefix: "OL\u8C0B",
  olsbzhuri: "\u9010\u65E5",
  olsbzhuri_info: "\u4F60\u7684\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u9636\u6BB5\u5931\u53BB\u8FC7\u624B\u724C\u6216\u5F97\u5230\u8FC7\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u4F60\u53EF\u4EE5\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u62FC\u70B9\u724C\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u4EE4\u6B64\u6280\u80FD\u4E8E\u672C\u56DE\u5408\u65E0\u6548\u3002",
  olsbranji: "\u71C3\u5DF1",
  olsbranji_info: `\u9650\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\u3002\u82E5\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u724C\u7684\u9636\u6BB5\u6570\u5927\u4E8E\u7B49\u4E8E/\u5C0F\u4E8E\u7B49\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u6280\u80FD${get.poptip("kunfenx")}/${get.poptip("zhaxiang")}\uFF08\u540C\u65F6\u6EE1\u8DB3\u5219\u90FD\u83B7\u5F97\uFF0C\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u3016\u56F0\u594B\u3017\u76F4\u63A5\u4FEE\u6539\u4E3A\u975E\u9501\u5B9A\u6280\uFF09\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u5C06\u624B\u724C\u6570\u8C03\u6574\u81F3\u624B\u724C\u4E0A\u9650\u6216\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u4F60\u4E0D\u80FD\u56DE\u590D\u4F53\u529B\u76F4\u5230\u4F60\u6740\u6B7B\u89D2\u8272\u3002`,
  kunfenx: "\u56F0\u594B",
  kunfenx_info: "\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002",
  ol_sb_guanyu: "OL\u8C0B\u5173\u7FBD",
  ol_sb_guanyu_prefix: "OL\u8C0B",
  olsbfumeng: "\u8D74\u68A6",
  olsbfumeng_info: "\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4EFB\u610F\u5F20\u624B\u724C\u7684\u724C\u540D\u89C6\u4E3A\u3010\u6740\u3011\u3002",
  olsbguidao: "\u5F52\u5200",
  olsbguidao_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E24\u5F20\u724C\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF08\u91CD\u94F8\u7684\u3010\u6740\u3011\u6570\u987B\u6BD4\u672C\u56DE\u5408\u4E0A\u6B21\u53D1\u52A8\u3016\u5F52\u5200\u3017\u91CD\u94F8\u7684\u3010\u6740\u3011\u6570\u591A\uFF09\u3002\u76EE\u6807\u89D2\u8272\u53D7\u5230\u6B64\u724C\u4F24\u5BB3\u65F6\uFF0C\u5176\u987B\u731C\u6D4B\u4F60\u624B\u724C\u4E2D\u724C\u540D\u4E3A\u3010\u6740\u3011\u7684\u724C\u6570\u91CF\u591A\u8FD8\u662F\u724C\u540D\u4E0D\u4E3A\u3010\u6740\u3011\u7684\u724C\u6570\u591A\uFF0C\u82E5\u5176\u731C\u9519\uFF0C\u5219\u6B64\u3010\u51B3\u6597\u3011\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  ol_sb_taishici: "OL\u8C0B\u592A\u53F2\u6148",
  ol_sb_taishici_prefix: "OL\u8C0B",
  olsbdulie: "\u7B03\u70C8",
  olsbdulie_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u653B\u51FB\u8303\u56F4\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  olsbdouchan: "\u6597\u7F20",
  olsbdouchan_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF0C\u82E5\u724C\u5806\u6CA1\u6709\u3010\u51B3\u6597\u3011\uFF0C\u5219\u4F60\u7684\u653B\u51FB\u8303\u56F4\u548C\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF08\u589E\u52A0\u6B21\u6570\u4E0D\u8D85\u8FC7\u672C\u5C40\u6E38\u620F\u4EBA\u6570\uFF09\u3002",
  olsbweilin: "\u5A01\u4E34",
  olsbweilin_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C\u4EFB\u610F\u3010\u6740\u3011\u6216\u3010\u9152\u3011\u4F7F\u7528\uFF0C\u4E14\u76EE\u6807\u89D2\u8272\u672C\u56DE\u5408\u4E0E\u6B64\u724C\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\u5747\u89C6\u4E3A\u3010\u6740\u3011\u3002",
  olsbduoshou: "\u593A\u9996",
  olsbduoshou_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u6BCF\u56DE\u5408\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u7EA2\u8272\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002\u2461\u4F60\u6BCF\u56DE\u5408\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u57FA\u672C\u724C\u4E0D\u8BA1\u5165\u4F7F\u7528\u6B21\u6570\u3002\u2462\u4F60\u6BCF\u56DE\u5408\u7B2C\u4E00\u6B21\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  ol_gaoshun: "OL\u754C\u9AD8\u987A",
  ol_gaoshun_prefix: "OL\u754C",
  olxianzhen: "\u9677\u9635",
  olxianzhen_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u672C\u56DE\u5408\u4F60\u65E0\u89C6\u8BE5\u89D2\u8272\u7684\u9632\u5177\u4E14\u5BF9\u5176\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570\u548C\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u76EE\u6807\u65F6\uFF0C\u53EF\u4EE5\u4EE4\u8BE5\u89D2\u8272\u4E5F\u6210\u4E3A\u6B64\u724C\u7684\u76EE\u6807\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF0C\u672C\u56DE\u5408\u4F60\u4E0D\u80FD\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011\u4E14\u4F60\u7684\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002",
  ol_sb_yuanshao: "OL\u8C0B\u8881\u7ECD",
  ol_sb_yuanshao_prefix: "OL\u8C0B",
  olsbhetao: "\u5408\u8BA8",
  olsbhetao_info: "\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u82E5\u6B64\u724C\u6307\u5B9A\u7684\u76EE\u6807\u6570\u5927\u4E8E1\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u4E0E\u6B64\u724C\u989C\u8272\u76F8\u540C\u7684\u724C\u5E76\u4EE4\u6B64\u724C\u6539\u4E3A\u5BF9\u5176\u4E2D\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7ED3\u7B97\u4E24\u6B21\u3002",
  olsbshenli: "\u795E\u79BB",
  olsbshenli_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u53EF\u6210\u4E3A\u6B64\u724C\u76EE\u6807\u7684\u5176\u4ED6\u89D2\u8272\u5747\u6210\u4E3A\u6B64\u724C\u76EE\u6807\uFF0C\u6B64\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u82E5\u4F60\u56E0\u6B64\u724C\u9020\u6210\u7684\u4F24\u5BB3\u503CX\uFF1A\u5927\u4E8E\u4F60\u7684\u624B\u724C\u6570\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09\uFF1B\u5927\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u4F60\u518D\u6B21\u5BF9\u6240\u6709\u76EE\u6807\u89D2\u8272\u4E2D\u53EF\u4EE5\u6210\u4E3A\u6B64\u724C\u76EE\u6807\u7684\u89D2\u8272\u4F7F\u7528\u6B64\u724C\u3002",
  olsbyufeng: "\u7389\u950B",
  olsbyufeng_block: "\u601D\u53EC\u5251",
  olsbyufeng_info: `\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06${get.poptip("sizhaojian")}\u7F6E\u5165\u88C5\u5907\u533A\u3002`,
  sizhaojian: "\u601D\u53EC\u5251",
  sizhaojian_info: "\u5F53\u4F60\u4F7F\u7528\u6709\u70B9\u6570\u7684\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u4EE4\u76EE\u6807\u89D2\u8272\u53EA\u80FD\u4F7F\u7528\u65E0\u70B9\u6570\u6216\u70B9\u6570\u5927\u4E8E\u7B49\u4E8E\u6B64\u3010\u6740\u3011\u7684\u3010\u95EA\u3011\u54CD\u5E94\u6B64\u724C\u3002",
  sizhaojian_append: '<span class="text" style="font-family: yuanli">\u3010\u601D\u53EC\u5251\u3011\u4E8E\u95EA\u95EA\u8282\uFF083\u67082\u65E5-3\u670815\u65E5\uFF09\u5916\u79BB\u5F00\u88C5\u5907\u533A\u540E\uFF0C\u9500\u6BC1\u6B64\u724C</span>',
  sizhaojian_skill: "\u601D\u53EC\u5251",
  sizhaojian_skill_info: "\u5F53\u4F60\u4F7F\u7528\u6709\u70B9\u6570\u7684\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u4EE4\u76EE\u6807\u89D2\u8272\u53EA\u80FD\u4F7F\u7528\u65E0\u70B9\u6570\u6216\u70B9\u6570\u5927\u4E8E\u7B49\u4E8E\u6B64\u3010\u6740\u3011\u7684\u3010\u95EA\u3011\u54CD\u5E94\u6B64\u724C\u3002",
  olsbshishou: "\u58EB\u9996",
  olsbshishou_info: `\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u5931\u53BB\u88C5\u5907\u533A\u7684\u724C\u540E\uFF0C\u82E5\u4F60\u7684\u88C5\u5907\u533A\u4E2D\u6CA1\u6709\u6B66\u5668\u724C\uFF0C\u5176\u53EF\u5C06${get.poptip("sizhaojian")}\u7F6E\u5165\u4F60\u7684\u88C5\u5907\u533A\u3002`,
  ol_yufan: "OL\u754C\u865E\u7FFB",
  ol_yufan_prefix: "OL\u754C",
  olzongxuan: "\u7EB5\u7384",
  olzongxuan_info: "\u5F53\u4F60\u5F03\u7F6E\u800C\u5931\u53BB\u724C\u540E\uFF0C\u6216\u4F60\u7684\u4E0A\u5BB6\u6BCF\u56DE\u5408\u56E0\u5F03\u7F6E\u9996\u6B21\u5931\u53BB\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F4D\u4E8E\u5F03\u724C\u5806\u7684\u8FD9\u4E9B\u724C\u4E2D\u7684\u4EFB\u610F\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876\u3002",
  olzhiyan: "\u76F4\u8A00",
  olzhiyan_info: "\u4F60\u6216\u4F60\u7684\u4E0A\u5BB6\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u6B63\u9762\u671D\u4E0A\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u6B64\u724C\uFF1A\u4E3A\u88C5\u5907\u724C\uFF0C\u5219\u5176\u4F7F\u7528\u6B64\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u4E0D\u4E3A\u88C5\u5907\u724C\u4E14\u5176\u4F53\u529B\u503C\u4E0D\u7B49\u4E8E\u4F60\uFF0C\u5219\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  ol_chengpu: "OL\u754C\u7A0B\u666E",
  ol_chengpu_prefix: "OL\u754C",
  dclihuo: "\u75A0\u706B",
  dclihuo_info: "\u2460\u4F60\u4F7F\u7528\u7684\u975E\u706B\u3010\u6740\u3011\u53EF\u4EE5\u6539\u4E3A\u706B\u3010\u6740\u3011\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u82E5\u6B64\u724C\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u6216\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u2461\u4F60\u4F7F\u7528\u706B\u3010\u6740\u3011\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u3002",
  olchunlao: "\u9187\u91AA",
  olchunlao_info: "\u2460\u5F53\u4F60\u6216\u4F60\u7684\u4E0A\u4E0B\u5BB6\u7684\u3010\u6740\u3011\u56E0\u5F03\u7F6E\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u5C06\u4F4D\u4E8E\u5F03\u724C\u5806\u7684\u8FD9\u4E9B\u724C\u79F0\u4E3A\u201C\u9187\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF08\u6700\u591A\u4E3A9\uFF09\u3002\u2461\u4E00\u540D\u89D2\u8272\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06X\u5F20\u201C\u9187\u201D\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u7136\u540E\u4EE4\u5176\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\uFF08X\u4E3A\u4F60\u672C\u8F6E\u4EE5\u6B64\u6CD5\u4F7F\u7528\u3010\u9152\u3011\u7684\u6B21\u6570\uFF09\u3002",
  ol_wangyi: "OL\u754C\u738B\u5F02",
  ol_wangyi_prefix: "OL\u754C",
  olzhenlie: "\u8D1E\u70C8",
  olzhenlie_info: `\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u83B7\u5F97\u4F7F\u7528\u8005\u7684\u4E00\u5F20\u724C\uFF1B\u2461\u4E8E\u672C\u56DE\u5408\u7684\u7ED3\u675F\u9636\u6BB5\u53D1\u52A8\u4E00\u6B21${get.poptip("olmiji")}\uFF08\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\u3002`,
  olzhenlie_effect: "\u79D8\u8BA1",
  olmiji: "\u79D8\u8BA1",
  olmiji_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u5219\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5C06\u81F3\u591AX\u5F20\u724C\u4EFB\u610F\u5206\u914D\u7ED9\u5176\u4ED6\u89D2\u8272\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002",
  ol_sb_pangtong: "OL\u8C0B\u5E9E\u7EDF",
  ol_sb_pangtong_prefix: "OL\u8C0B",
  olsbhongtu: "\u9E3F\u56FE",
  olsbhongtu_info: `\u4E00\u540D\u89D2\u8272\u7684\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u4E8E\u6B64\u9636\u6BB5\u5F97\u5230\u8FC7\u81F3\u5C11\u4E24\u5F20\u724C\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E09\u5F20\u724C\uFF0C\u5C55\u793A\u4E09\u5F20\u624B\u724C\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u662F\u5426\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C\u5E76\u4EE4\u4F60\u968F\u673A\u5F03\u7F6E\u5176\u4E2D\u53E6\u4E00\u5F20\u724C\u3002\u82E5\u4F7F\u7528\u724C\u7684\u70B9\u6570\u4E8E\u4E09\u5F20\u724C\u4E2D\u6EE1\u8DB3\u4EE5\u4E0B\u6761\u4EF6\uFF0C\u5176\u83B7\u5F97\u5982\u4E0B\u6280\u80FD\u6216\u6548\u679C\u76F4\u5230\u5176\u4E0B\u4E00\u4E2A\u56DE\u5408\u7684\u56DE\u5408\u7ED3\u675F\uFF1A\u552F\u4E00\u6700\u5927\uFF0C\u5176\u83B7\u5F97${get.poptip("nzry_feijun")}\uFF1B\u4E0D\u4E3A\u6700\u5927\u4E14\u4E0D\u4E3A\u6700\u5C0F\uFF0C\u5176\u83B7\u5F97${get.poptip("qianxi")}\uFF1B\u552F\u4E00\u6700\u5C0F\uFF0C\u5176\u624B\u724C\u4E0A\u9650+2\u3002\u82E5\u5176\u672A\u4EE5\u6B64\u6CD5\u4F7F\u7528\u724C\uFF0C\u4F60\u5BF9\u5176\u4E0E\u4F60\u5404\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002`,
  olsbqiwu: "\u6816\u68A7",
  olsbqiwu_info: "\u5F53\u4F60\u6BCF\u56DE\u5408\u9996\u6B21\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F24\u5BB3\u6765\u6E90\u4E3A\u4F60\u6216\u5728\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u7EA2\u8272\u724C\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
  ol_fazheng: "OL\u754C\u6CD5\u6B63",
  ol_fazheng_prefix: "OL\u754C",
  olxuanhuo: "\u7729\u60D1",
  olxuanhuo_info: "\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u5BF9\u4F60\u9009\u62E9\u7684\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C2.\u4EE4\u4F60\u89C2\u770B\u5E76\u83B7\u5F97\u5176\u4E24\u5F20\u724C\u3002",
  olenyuan: "\u6069\u6028",
  olenyuan1: "\u6069\u6028",
  olenyuan2: "\u6069\u6028",
  olenyuan_info: "\u2460\u5F53\u4F60\u4E00\u6B21\u6027\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8D85\u8FC7\u4E00\u5F20\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002\u2461\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4F24\u5BB3\u6765\u6E90\u9009\u62E9\u4E00\u9879\uFF1A1.\u5C06\u4E00\u5F20\u7EA2\u8272\u624B\u724C\u4EA4\u7ED9\u4F60\uFF1B2.\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  ol_caifuren: "OL\u754C\u8521\u592B\u4EBA",
  ol_caifuren_prefix: "OL\u754C",
  olqieting: "\u7A83\u542C",
  olqieting_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u672A\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3/\u4F7F\u7528\u8FC7\u724C\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879/\u81F3\u591A\u4E24\u9879\uFF1A1.\u5C06\u5176\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C\u7F6E\u5165\u4F60\u7684\u88C5\u5907\u533A\uFF1B2.\u6478\u4E00\u5F20\u724C\u3002",
  ol_liru: "OL\u754C\u674E\u5112",
  ol_liru_prefix: "OL\u754C",
  oljuece: "\u7EDD\u7B56",
  oljuece_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5927\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  olmieji: "\u706D\u8BA1",
  olmieji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u9526\u56CA\u724C\u6216\u4F9D\u6B21\u5F03\u7F6E\u4E24\u5F20\u724C\u3002",
  ol_liubiao: "OL\u754C\u5218\u8868",
  ol_liubiao_prefix: "OL\u754C",
  olzishou: "\u81EA\u5B88",
  olzishou_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u591A\u6478X\u5F20\u724C\uFF0C\u4F60\u4EE5\u6B64\u6CD5\u6478\u724C\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u4F24\u5BB3\u724C\uFF0C\u4F60\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u5168\u573A\u52BF\u529B\u6570\uFF09\u3002",
  olzongshi: "\u5B97\u5BA4",
  olzongshi_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u5168\u573A\u52BF\u529B\u6570\uFF09\u3002\u2461\u6BCF\u79CD\u52BF\u529B\u9650\u4E00\u6B21\uFF0C\u5F53\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\u5E76\u4EE4\u5176\u83B7\u5F97\u4F60\u533A\u57DF\u5185\u4E00\u5F20\u724C\u3002",
  ol_wuguotai: "OL\u754C\u5434\u56FD\u592A",
  ol_wuguotai_prefix: "OL\u754C",
  olganlu: "\u7518\u9732",
  olganlu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u6362\u4E24\u540D\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u7684\u5DF2\u635F\u5931\u4F53\u529B\u503C\u5C0F\u4E8EX\uFF0C\u4F60\u5F03\u7F6EX\u5F20\u624B\u724C\uFF08X\u4E3A\u4EA4\u6362\u524D\u4E24\u8005\u88C5\u5907\u533A\u724C\u6570\u4E4B\u5DEE\uFF09\u3002",
  olbuyi: "\u8865\u76CA",
  olbuyi_info: "\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u5C55\u793A\u5176\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u4E0D\u4E3A\u57FA\u672C\u724C\uFF0C\u5219\u5176\u5F03\u7F6E\u6B64\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  ol_sb_kongrong: "OL\u8C0B\u5B54\u878D",
  ol_sb_kongrong_prefix: "OL\u8C0B",
  olsbliwen: "\u7ACB\u6587",
  olsbliwen_info: (() => {
    let list = ["\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F973\u679A\u201C\u8D24\u201D\u6807\u8BB0\uFF08\u4E00\u540D\u89D2\u8272\u7684\u201C\u8D24\u201D\u6807\u8BB0\u4E0A\u9650\u4E3A5\uFF09", "\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u724C\u540E\uFF0C\u82E5\u6B64\u724C\u4E0E\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u7684\u4E0A\u4E00\u5F20\u724C\u7684\u82B1\u8272\u6216\u7C7B\u578B\u76F8\u540C\uFF0C\u5219\u4F60\u83B7\u5F971\u679A\u201C\u8D24\u201D\u6807\u8BB0", "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u4F9D\u6B21\u6267\u884C\uFF1A\u2488\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u679A\u201C\u8D24\u201D\u6807\u8BB0\u5206\u914D\u7ED9\u7B49\u91CF\u5176\u4ED6\u89D2\u8272\uFF1B\u2489\u573A\u4E0A\u6240\u6709\u6709\u201C\u8D24\u201D\u6807\u8BB0\u7684\u89D2\u8272\u6309\u7167\u201C\u8D24\u201D\u6807\u8BB0\u7531\u5927\u5230\u5C0F\u7684\u987A\u5E8F\uFF08\u201C\u8D24\u201D\u6807\u8BB0\u6570\u76F8\u540C\u7684\u89D2\u8272\u6309\u5EA7\u6B21\u9006\u65F6\u9488\u6392\u5E8F\uFF09\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u4E0D\u9009\u62E9\u4F7F\u7528\uFF0C\u5219\u5176\u79FB\u53BB\u6240\u6709\u201C\u8D24\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u4F60\u6478\u7B49\u91CF\u7684\u724C"];
    return list.map((item, i) => ["\u2460", "\u2461", "\u2462"][i] + item).join("\u3002") + "\u3002";
  })(),
  olsbzhengyi: "\u4E89\u4E49",
  olsbzhengyi_info: "\u5F53\u4E00\u540D\u6709\u201C\u8D24\u201D\u6807\u8BB0\u7684\u89D2\u8272\u53D7\u5230\u975E\u5C5E\u6027\u4F24\u5BB3\u65F6\uFF0C\u5176\u4EE5\u5916\u6240\u6709\u6709\u201C\u8D24\u201D\u6807\u8BB0\u7684\u89D2\u8272\u540C\u65F6\u9009\u62E9\u662F\u5426\u53D6\u6D88\u6B64\u4F24\u5BB3\uFF0C\u6240\u6709\u89D2\u8272\u9009\u62E9\u5B8C\u6BD5\u540E\uFF0C\u82E5\u6709\u89D2\u8272\u9009\u62E9\u662F\uFF0C\u5219\u53D6\u6D88\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u9009\u62E9\u662F\u7684\u89D2\u8272\u4E2D\u4F53\u529B\u503C\u6700\u5927\u7684\u4E00\u540D\u89D2\u8272\u4F9D\u6B21\u5931\u53BBX\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F24\u5BB3\u503C\uFF09\u3002",
  ol_zhangchunhua: "OL\u754C\u5F20\u6625\u534E",
  ol_zhangchunhua_prefix: "OL\u754C",
  oljianmie: "\u7FE6\u706D",
  oljianmie_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4E0E\u5176\u540C\u65F6\u9009\u62E9\u4E00\u4E2A\u989C\u8272\uFF0C\u7136\u540E\u5F03\u7F6E\u5404\u81EA\u9009\u62E9\u989C\u8272\u7684\u624B\u724C\uFF0C\u82E5\u4F60/\u5176\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u4E86\u66F4\u591A\u624B\u724C\uFF0C\u5219\u4F60/\u5176\u89C6\u4E3A\u5BF9\u5176/\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\u3002",
  ol_caochong: "OL\u754C\u66F9\u51B2",
  ol_caochong_prefix: "OL\u754C",
  olchengxiang: "\u79F0\u8C61",
  olchengxiang_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u4E2D\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E0D\u5927\u4E8E13\u7684\u724C\uFF1B\u82E5\u83B7\u5F97\u7684\u724C\u70B9\u6570\u4E4B\u548C\u521A\u597D\u4E3A13\uFF0C\u4E0B\u6B21\u53D1\u52A8\u3016\u79F0\u8C61\u3017\u989D\u5916\u4EAE\u51FA\u4E00\u5F20\u724C\u3002",
  olrenxin: "\u4EC1\u5FC3",
  olrenxin_info: "\u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u5E76\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u7136\u540E\u4EE4\u8BE5\u89D2\u8272\u56DE\u590D\u4F53\u529B\u81F31\u70B9\u3002",
  ol_sb_sunjian: "OL\u8C0B\u5B59\u575A",
  ol_sb_sunjian_prefix: "OL\u8C0B",
  olsbhulie: "\u864E\u70C8",
  olsbhulie_info: "\u6BCF\u56DE\u5408\u5404\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6B64\u724C\u4F24\u5BB3\u503C\u57FA\u6570+1\u3002\u82E5\u6B64\u724C\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u76EE\u6807\u89D2\u8272\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  olsbyipo: "\u6BC5\u9B44",
  olsbyipo_info: "\u4F60\u7684\u4F53\u529B\u503C\u53D8\u5316\u540E\uFF0C\u82E5\u4F60\u4F53\u529B\u503C\u5927\u4E8E0\u4E14\u4E3A\u4F60\u9996\u6B21\u8FBE\u5230\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\u5E76\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u5176\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B2.\u4EE4\u5176\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u4F53\u529B\u503C\u4E14\u81F3\u5C11\u4E3A1\uFF09\u3002",
  ol_sb_yuanshu: "OL\u8C0B\u8881\u672F",
  ol_sb_yuanshu_prefix: "OL\u8C0B",
  olsbjinming: "\u77DC\u540D",
  olsbjinming_info: "\u9501\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u56DE\u590D\u8FC71\u70B9\u4F53\u529B\uFF1B2.\u5F03\u7F6E\u8FC7\u4E24\u5F20\u724C\uFF1B3.\u4F7F\u7528\u8FC7\u4E09\u79CD\u7C7B\u578B\u7684\u724C\uFF1B4.\u9020\u6210\u8FC74\u70B9\u4F24\u5BB3\u3002\u7136\u540E\u672C\u56DE\u5408\u7ED3\u675F\u65F6\u4F60\u6478X\u5F20\u724C\uFF0C\u82E5\u672A\u6EE1\u8DB3\u9009\u62E9\u7684\u6761\u4EF6\uFF0C\u5219\u5220\u9664\u6B64\u9009\u9879\uFF08X\u4E3A\u4F60\u6700\u540E\u4E00\u6B21\u53D1\u52A8\u3016\u77DC\u540D\u3017\u9009\u62E9\u7684\u9009\u9879\u5E8F\u53F7\uFF09\u3002",
  olsbxiaoshi: "\u67AD\u566C",
  olsbxiaoshi_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u4F7F\u7528\u724C\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002\u6B64\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u82E5\u6B64\u724C\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u4EE4\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u6700\u540E\u4E00\u6B21\u53D1\u52A8${get.poptip("olsbjinming")}\u9009\u62E9\u7684\u9009\u9879\u5E8F\u53F7\uFF09\u3002`,
  olsbyanliang: "\u538C\u7CB1",
  olsbyanliang_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5176\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u3002",
  ol_caozhi: "OL\u754C\u66F9\u690D",
  ol_caozhi_prefix: "OL\u754C",
  oljiushi: "\u9152\u8BD7",
  oljiushi_info: "\u2460\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u6B63\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u4E8E\u53D7\u5230\u4F24\u5BB3\u65F6\u80CC\u9762\u5411\u4E0A\uFF0C\u6216\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u7D2F\u8BA1\u56E0\u3016\u843D\u82F1\u3017\u83B7\u53D6\u81F3\u5C11X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u80CC\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u3002\u2462\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u80CC\u9762\u5411\u4E0A\uFF0C\u4F60\u4F7F\u7528\u56E0\u3016\u843D\u82F1\u3017\u83B7\u5F97\u7684\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002",
  ol_sb_huaxiong: "OL\u8C0B\u534E\u96C4",
  ol_sb_huaxiong_prefix: "OL\u8C0B",
  olsbbojue: "\u640F\u51B3",
  olsbbojue_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u540C\u65F6\u4E0E\u5176\u9009\u62E9\u6478\u4E00\u5F20\u724C\u6216\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u4E0E\u5176\u7684\u624B\u724C\u6570\u4E4B\u548C\u7684\u53D8\u5316\u503C\u4E3A\uFF1A0\uFF0C\u4F60\u4E0E\u5176\u4F9D\u6B21\u5F03\u7F6E\u5BF9\u65B9\u4E00\u5F20\u724C\uFF1B2\uFF0C\u4F60\u4E0E\u5176\u4F9D\u6B21\u89C6\u4E3A\u5BF9\u5BF9\u65B9\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  olsbyangwei: "\u626C\u5A01",
  olsbyangwei_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4E8E\u6478\u724C/\u5F03\u724C\u9636\u6BB5\u5916\u6478/\u5F03\u7F6E\u4E86\u672C\u56DE\u5408\u7684\u7B2C\u4E8C\u5F20\u724C\u540E\uFF0C\u4F60\u4E0B\u4E00\u6B21\u9020\u6210/\u53D7\u5230\u7684\u4F24\u5BB3+1\u3002",
  ol_sb_dongzhuo: "OL\u8C0B\u8463\u5353",
  ol_sb_dongzhuo_prefix: "OL\u8C0B",
  olguanbian: "\u89C2\u53D8",
  olguanbian_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650\u3001\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB\u3001\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB+X\uFF08X\u4E3A\u6E38\u620F\u4EBA\u6570\uFF09\u3002\u2461\u9996\u8F6E\u7ED3\u675F\u65F6\uFF0C\u6216\u5F53\u4F60\u53D1\u52A8\u3016\u51F6\u9006\u3017\u6216\u3016\u5C01\u8D4F\u3017\u540E\uFF0C\u4F60\u5931\u53BB\u3016\u89C2\u53D8\u3017\u3002",
  olxiongni: "\u51F6\u9006",
  olxiongni_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u6240\u6709\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u5F20\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\uFF1B2.\u53D7\u5230\u4F60\u76841\u70B9\u4F24\u5BB3\u3002",
  olfengshang: "\u5C01\u8D4F",
  olfengshang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u6216\u6709\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF08\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u4E2D\u7684\u672C\u8F6E\u672A\u4EE5\u6B64\u6CD5\u9009\u62E9\u8FC7\u7684\u76F8\u540C\u82B1\u8272\u7684\u724C\u5206\u914D\u7ED9\u7B49\u91CF\u89D2\u8272\u3002\u82E5\u4F60\u672A\u4EE5\u6B64\u6CD5\u83B7\u5F97\u724C\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u4E0D\u8BA1\u5165\u6B21\u6570\u7684\u3010\u9152\u3011\u3002",
  olzhibin: "\u6267\u67C4",
  olzhibin_info: `\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u7D2F\u8BA1\u4F7F\u7528\u9ED1\u8272\u724C\u7684\u6B21\u6570\u8FBE\u5230\uFF1A\u4E09\u5F20\uFF0C\u4F60\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u516D\u5F20\uFF0C\u4F60\u83B7\u5F97${get.poptip("dcfencheng")}\uFF1B\u4E5D\u5F20\uFF1A\u4F60\u83B7\u5F97${get.poptip("benghuai")}\u3002`,
  ol_sb_dengai: "OL\u8C0B\u9093\u827E",
  ol_sb_dengai_prefix: "OL\u8C0B",
  olsbjigu: "\u79EF\u8C37",
  olsbjigu_info: "\u9501\u5B9A\u6280\u3002\u4E00\u540D\u89D2\u8272\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5916\u4F7F\u7528\u7684\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u82E5\u201C\u8C37\u201D\u7684\u6570\u91CF\u5C0F\u4E8E\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF0C\u4F60\u5C06\u5176\u4E2D\u7684\u975E\u2665\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u8C37\u201D\u3002\u4F53\u529B\u4E0A\u9650\u4E0E\u4F60\u76F8\u540C\u7684\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u7528\u4EFB\u610F\u5F20\u624B\u724C\u66FF\u6362\u7B49\u91CF\u201C\u8C37\u201D\u3002",
  olsbjiewan: "\u89E3\u8155",
  olsbjiewan_info: "\u2460\u6BCF\u4E2A\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u51CF\u5C111\u70B9\u4F53\u529B\u4E0A\u9650\u6216\u79FB\u53BB\u4E24\u5F20\u201C\u8C37\u201D\uFF0C\u7136\u540E\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u8DDD\u79BB\u9650\u5236\u4E3AX\u7684\u3010\u987A\u624B\u7275\u7F8A\u3011\u4F7F\u7528\uFF08X\u4E3A\u4F60\u7684\u201C\u8C37\u201D\u6570\u4E14\u81F3\u5C11\u4E3A1\uFF09\u3002\u2461\u6BCF\u4E2A\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0E\u201C\u8C37\u201D\u7684\u6570\u91CF\u76F8\u540C\u4E14\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u4E0D\u4E3A\u5168\u573A\u552F\u4E00\u6700\u9AD8\uFF0C\u4F60\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  ol_sb_gongsunzan: "OL\u8C0B\u516C\u5B59\u74D2",
  ol_sb_gongsunzan_prefix: "OL\u8C0B",
  olsbjiaodi: "\u527F\u72C4",
  olsbjiaodi_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u653B\u51FB\u8303\u56F4\u89C6\u4E3A\u4F60\u7684\u4F53\u529B\u503C\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u82E5\u5176\u653B\u51FB\u8303\u56F4\uFF1A\u5C0F\u4E8E\u7B49\u4E8E\u4F60\uFF0C\u4F60\u4EE4\u6B64\u724C\u9020\u6210\u7684\u4F24\u5BB3+1\uFF0C\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C\uFF1B\u5927\u4E8E\u7B49\u4E8E\u4F60\uFF0C\u4F60\u5F03\u7F6E\u5176\u533A\u57DF\u4E00\u5F20\u724C\uFF0C\u9009\u62E9\u4E00\u540D\u89D2\u8272\u4F5C\u4E3A\u6B64\u724C\u7684\u989D\u5916\u76EE\u6807\u3002",
  olsbbaojing: "\u4FDD\u4EAC",
  olsbbaojing_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4+1\u6216-1\uFF08\u81F3\u591A\u51CF\u81F31\uFF09\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u3002",
  ol_guohuai: "OL\u754C\u90ED\u6DEE",
  ol_guohuai_prefix: "OL\u754C",
  oljingce: "\u7CBE\u7B56",
  oljingce_info: "\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u9996\u6B21\u4F7F\u7528\u67D0\u79CD\u82B1\u8272\u7684\u624B\u724C\u65F6\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+1\u3002\u4E00\u540D\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u8FC7\u7684\u724C\u7684\u7C7B\u578B\u6570\uFF09\u3002",
  ol_fuhuanghou: "OL\u754C\u4F0F\u5BFF",
  ol_fuhuanghou_prefix: "OL\u754C",
  olqiuyuan: "\u6C42\u63F4",
  olqiuyuan_info: "\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u6216\u4F24\u5BB3\u9526\u56CA\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u4E0E\u6B64\u724C\u540C\u7C7B\u578B\u4E14\u4E0D\u540C\u724C\u540D\u7684\u724C\uFF1B2.\u6210\u4E3A\u6B64\u724C\u7684\u989D\u5916\u76EE\u6807\u3002",
  ol_sb_zhangrang: "OL\u8C0B\u5F20\u8BA9",
  ol_sb_zhangrang_prefix: "OL\u8C0B",
  olsblucun: "\u8D42\u5B58",
  olsblucun_info: "\u2460\u6BCF\u8F6E\u6BCF\u9879\u5404\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u672A\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u6709\u76EE\u6807\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF0C\u7136\u540E\u76EE\u6807\u4E2D\u624B\u724C\u6700\u591A\u7684\u968F\u673A\u4E00\u540D\u89D2\u8272\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u8D42\u201D\u3002\u2461\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u968F\u673A\u79FB\u53BB\u4E00\u5F20\u201C\u8D42\u201D\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002",
  olsbtuisheng: "\u8715\u751F",
  olsbtuisheng_info: `\u9650\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u6216\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u91CD\u7F6E\u672C\u5C40${get.poptip("olsblucun")}\u4F7F\u7528\u8FC7\u7684\u724C\u540D\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1A\u2460\u5C06\u6240\u6709\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u8D42\u201D\uFF1B\u2461\u4F60\u968F\u673A\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u6E38\u620F\u8F6E\u6570\u5F20\u91CD\u7F6E\u524D\u201C\u8D42\u5B58\u201D\u4F7F\u7528\u724C\u540D\u7684\u724C\u3002`,
  ol_sb_wenchou: "OL\u8C0B\u6587\u4E11",
  ol_sb_wenchou_prefix: "OL\u8C0B",
  olsblunzhan: "\u8F6E\u6218",
  olsblunzhan_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C06\u4EFB\u610F\u5F20\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u4F7F\u7528\uFF08\u81F3\u591A\u4E94\u5F20\uFF0C\u4E14\u9009\u62E9\u7684\u8F6C\u5316\u724C\u6570\u4E0D\u5F97\u4E3A\u4F60\u672C\u56DE\u5408\u53D1\u52A8\u3016\u8F6E\u6218\u3017\u5DF2\u7ECF\u8F6C\u5316\u8FC7\u7684\u724C\u6570\uFF09\u3002\u82E5\u4F60\u56E0\u6B64\u5BF9\u552F\u4E00\u76EE\u6807\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u5BF9\u5176\u53D1\u52A8\u6B64\u6280\u80FD\uFF08X\u4E3A\u672C\u56DE\u5408\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u7684\u6B21\u6570\uFF09\u3002",
  olsbjuejue: "\u51B3\u7EDD",
  olsbjuejue_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u9996\u6B21\u4EC5\u4F7F\u7528\u6240\u6709\u624B\u724C\u6307\u5B9A\u4EC5\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u65F6\uFF0C\u4F60\u4EE4\u5176\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u7684\u6B21\u6570\uFF09\u3002",
  ol_sb_jiaxu: "OL\u8C0B\u8D3E\u8BE9",
  ol_sb_jiaxu_prefix: "OL\u8C0B",
  olsbwance: "\u5B8C\u7B56",
  olsbwance_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u6709\u624B\u724C\u7684\u89D2\u8272\u5E76\u9009\u62E9\u4E00\u4E2A\u5355\u76EE\u6807\u666E\u901A\u9526\u56CA\u724C\u724C\u540D\uFF0C\u5176\u4F9D\u6B21\u5C06X\u5F20\u624B\u724C\u5F53\u4F5C\u6B64\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\uFF08X\u4E3A\u6E38\u620F\u8F6E\u6570\u4E14\u81F3\u591A\u4E3A3\uFF09\u3002\u5176\u4EE5\u6B64\u6CD5\u4F7F\u7528\u7684\u724C\u6307\u5B9A\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4FEE\u6539\u6B64\u724C\u7684\u76EE\u6807\u3002",
  olsbchenzhi: "\u6C89\u667A",
  olsbchenzhi_info: "\u2460\u4F60\u6BCF\u8F6E\u53D7\u5230\u7B2CX\u6B21\u4EE5\u540E\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u9632\u6B62\u4E4B\uFF08X\u4E3A\u6E38\u620F\u8F6E\u6570\u4E14\u81F3\u591A\u4E3A3)\u3002\u2461\u6BCF\u5C40\u6E38\u620F\u9650\u4E00\u6B21\uFF0C\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u8F6E\u672A\u53D1\u52A8\u8FC7\u3016\u6C89\u667A\u2460\u3017\uFF0C\u5219\u4F60\u53EF\u4EE5\u590D\u539F\u4E00\u540D\u89D2\u8272\u7684\u4E00\u4E2A\u9650\u5B9A\u6280\u3002",
  olsbluanchao: "\u4E71\u671D",
  olsbluanchao_info: "\u9650\u5B9A\u6280\uFF0C\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u3002\u9009\u62E9\u83B7\u5F97\u3010\u6740\u3011\u7684\u89D2\u8272\u672C\u8F6E\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  ol_jsrg_zhaoyun: "\u95EA\u8D75\u4E91",
  ol_jsrg_zhaoyun_prefix: "\u95EA",
  ollonglin: "\u9F99\u4E34",
  ollonglin_info: "\u5176\u4ED6\u89D2\u8272\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5185\u9996\u6B21\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u4EE4\u6B64\u3010\u6740\u3011\u65E0\u6548\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF0C\u4F60\u4EE5\u6B64\u6CD5\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u5176\u672C\u9636\u6BB5\u4F7F\u7528\u7684\u4E0B\u4E00\u5F20\u724C\u4E0D\u80FD\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u3002",
  olzhendan: "\u9547\u80C6",
  olzhendan_info: "\u2460\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u624B\u724C\u5F53\u4F5C\u4F60\u672C\u8F6E\u672A\u4F7F\u7528\u8FC7\u7684\u4EFB\u610F\u57FA\u672C\u724C\u4F7F\u7528\u6216\u6253\u51FA\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\u6216\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u4F60\u6478X\u5F20\u724C\u5E76\u4EE4\u8BE5\u6280\u80FD\u672C\u8F6E\u5931\u6548\uFF08X\u4E3A\u672C\u8F6E\u6240\u6709\u89D2\u8272\u6267\u884C\u8FC7\u7684\u56DE\u5408\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  ol_jsrg_liuhong: "\u95EA\u5218\u5B8F",
  ol_jsrg_liuhong_prefix: "\u95EA",
  olchaozheng: "\u671D\u4E89",
  olchaozheng_info: "\u2460\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u6240\u6709\u5176\u4ED6\u89D2\u8272\u8BAE\u4E8B\u3002\u82E5\u7ED3\u679C\u4E3A\uFF1A\u7EA2\u8272\uFF0C\u610F\u89C1\u4E3A\u7EA2\u8272\u7684\u89D2\u8272\u5404\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u9ED1\u8272\uFF0C\u610F\u89C1\u4E3A\u7EA2\u8272\u7684\u5176\u4ED6\u89D2\u8272\u5404\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u7136\u540E\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u6B64\u6B21\u8BAE\u4E8B\u610F\u89C1\u4E0E\u4F60\u76F8\u540C\u7684\u89D2\u8272\u6570\u4E14\u81F3\u591A\u4E3A2\uFF09\u3002\u2461\u5F53\u4F60\u53C2\u4E0E\u7684\u8BAE\u4E8B\u5C55\u793A\u610F\u89C1\u65F6\uFF0C\u4F60\u7684\u610F\u89C1\u6743\u91CD+1\u3002",
  olshenchong: "\u751A\u5BA0",
  olshenchong_info: `\u9650\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97${get.poptip("olrefeiyang")}\u548C${get.poptip("jsrgbahu")}\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u5176\u5931\u53BB\u6240\u6709\u6280\u80FD\u3002`,
  oljulian: "\u805A\u655B",
  oljulian_info: "\u4E3B\u516C\u6280\u3002\u2460\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u5176\u4E0D\u4E8E\u6478\u724C\u9636\u6BB5\u4E14\u4E0D\u56E0\u3016\u805A\u655B\u3017\u6478\u724C\u540E\uFF0C\u5176\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u6240\u6709\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C\u3002",
  olrefeiyang: "\u98DE\u626C",
  olrefeiyang_info: "\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u5224\u5B9A\u533A\u6709\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4F60\u5224\u5B9A\u533A\u7684\u6240\u6709\u724C\u3002",
  dm_simayi: "\u9B54\u53F8\u9A6C\u61FF",
  dm_simayi_prefix: "\u9B54",
  olguifu: "\u8BE1\u4F0F",
  olguifu_info: "\u2460\u6BCF\u8F6E\u5F00\u59CB\u65F6\u6216\u5F53\u4F60\u7684\u4F53\u529B\u503C\u53D8\u5316\u540E\uFF0C\u4F60\u53EF\u4EE5\u968F\u673A\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u7684\u3010\u95EA\u3011\u3002\u2461\u672C\u5C40\u6E38\u620F\u4E2D\u724C\u6216\u6280\u80FD\u76F4\u63A5\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u8BB0\u5F55\u6B64\u724C\u540D\u6216\u6280\u80FD\u3002\u2462\u6BCF\u56DE\u5408\u6BCF\u79CD\u724C\u540D\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u56E0\u6B64\u6280\u80FD\u83B7\u5F97\u7684\u3010\u95EA\u3011\u5F53\u505A\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u7684\u3016\u8BE1\u4F0F\u2461\u3017\u8BB0\u5F55\u8FC7\u7684\u724C\u540D\u4F7F\u7528\u3002",
  olmoubian: "\u8C0B\u53D8",
  olmoubian_info: `\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u8BB0\u5F55\u7684\u724C\u540D\u548C\u6280\u80FD\u4E4B\u548C\u5927\u4E8E\u7B49\u4E8E3\uFF0C\u4F60\u53EF\u4EE5${get.poptip("rule_rumo")}\uFF0C\u83B7\u5F97\u8BB0\u5F55\u7684\u5168\u90E8\u6280\u80FD\uFF0C\u7136\u540E\u83B7\u5F97${get.poptip("olzhouxi")}\u3002`,
  //olmoubian_append: `<span style="font-family:yuanli"><li>入魔：每局游戏限一次，当你满足条件后，可入魔。入魔后，每轮结束时，若本轮你未造成过伤害，你失去1点体力。</span>`,
  olzhouxi: "\u9AA4\u88AD",
  olzhouxi_info: "\u2460\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u4ECE\u4E09\u4E2A\u53EF\u9020\u6210\u4F24\u5BB3\u7684\u6280\u80FD\u4E2D\u9009\u62E9\u4E00\u4E2A\u83B7\u5F97\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002\u2461\u672C\u8F6E\u53D7\u5230\u4F60\u4F24\u5BB3\u7684\u89D2\u8272\u4E8E\u672C\u8F6E\u7ED3\u675F\u65F6\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  olrumo: "\u5165\u9B54",
  olrumo_info: "\u6BCF\u5C40\u6E38\u620F\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6EE1\u8DB3\u6761\u4EF6\u540E\uFF0C\u53EF\u5165\u9B54\u3002\u5165\u9B54\u540E\uFF0C\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u8F6E\u4F60\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  ol_sb_xiaoqiao: "OL\u8C0B\u5C0F\u4E54",
  ol_sb_xiaoqiao_prefix: "OL\u8C0B",
  olmiluo: "\u8FF7\u843D",
  olmiluo_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C55\u793A\u5E76\u4EA4\u7ED9\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u724C\uFF0C\u8FD9\u4E9B\u724C\u672C\u8F6E\u79F0\u4E3A\u201C\u8FF7\u843D\u201D\u724C\u3002\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE4\u5176\u4E2D\u4E00\u540D\u624B\u724C\u4E2D\u6CA1\u6709/\u6709\u201C\u8FF7\u843D\u201D\u724C\u7684\u89D2\u8272\u5931\u53BB/\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  oljueyan: "\u7EDD\u989C",
  oljueyan_info: "\u6BCF\u8F6E\u5404\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u624B\u724C\u4E2D\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u6216\u7EA2\u8272\u57FA\u672C\u724C\u65F6\uFF0C\u53EF\u6539\u4E3A\u5C55\u793A\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E4B\uFF1B\u4F60\u6BCF\u8F6E\u9996\u6B21\u5C55\u793A\u4E00\u79CD\u82B1\u8272\u7684\u624B\u724C\u540E\u6478\u4E00\u5F20\u724C\u3002",
  ol_guohuanghou: "OL\u754C\u90ED\u7687\u540E",
  ol_guohuanghou_prefix: "OL\u754C",
  oljiaozhao: "\u77EB\u8BCF",
  oljiaozhao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u5F53\u672C\u8F6E\u672A\u6709\u89D2\u8272\u4F7F\u7528\u8FC7\u7684\u57FA\u672C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u3002",
  oljiaozhao_lv1: "\u77EB\u8BCF\xB7\u5347\u7EA7lv1",
  oljiaozhao_lv1_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u5F53\u4EFB\u610F\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u3002",
  oljiaozhao_lv2: "\u77EB\u8BCF\xB7\u5347\u7EA7lv2",
  oljiaozhao_lv2_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u3002",
  oldanxin: "\u6B9A\u5FC3",
  oldanxin_info: `\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u4FEE\u6539${get.poptip("oljiaozhao")}\uFF08X\u4E3A\u4F60\u4FEE\u6539${get.poptip("oljiaozhao")}\u7684\u6B21\u6570\uFF09\u3002`,
  old_oljiaozhao: "\u77EB\u8BCF",
  old_oljiaozhao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\u5E76\u58F0\u660E\u4E00\u79CD\u672A\u4EE5\u6B64\u6CD5\u58F0\u660E\u8FC7\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF0C\u4F60\u672C\u56DE\u5408\u53EF\u4EE5\u5C06\u5C55\u793A\u724C\u5F53\u58F0\u660E\u7684\u724C\u4F7F\u7528\uFF08\u4E0D\u80FD\u5BF9\u81EA\u5DF1\u4F7F\u7528\uFF09\u3002",
  old_oljiaozhao_lv1: "\u77EB\u8BCF\xB7\u5347\u7EA7lv1",
  old_oljiaozhao_lv1_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\u5E76\u58F0\u660E\u4E00\u79CD\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF0C\u4F60\u672C\u56DE\u5408\u53EF\u4EE5\u5C06\u5C55\u793A\u724C\u5F53\u58F0\u660E\u7684\u724C\u4F7F\u7528\uFF08\u4E0D\u80FD\u5BF9\u81EA\u5DF1\u4F7F\u7528\uFF09\u3002",
  old_oljiaozhao_lv2: "\u77EB\u8BCF\xB7\u5347\u7EA7lv2",
  old_oljiaozhao_lv2_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF08\u4E0D\u80FD\u5BF9\u81EA\u5DF1\u4F7F\u7528\uFF09\u3002",
  old_oldanxin: "\u6B9A\u5FC3",
  old_oldanxin_info: `\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u5347\u7EA7\u3016\u77EB\u8BCF\u3017\u3002`,
  ol_sunluban: "OL\u754C\u5B59\u9C81\u73ED",
  ol_sunluban_prefix: "OL\u754C",
  olzenhui: "\u8C2E\u6BC1",
  olzenhui_info: "\u51FA\u724C\u9636\u6BB5\u5404\u9650\u4E00\u6B21\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\uFF08\u3010\u501F\u5200\u6740\u4EBA\u3011\u7B49\u5E26\u6709\u6307\u5411\u6027\u76EE\u6807\u7684\u724C\u9664\u5916\uFF09\u6307\u5B9A\u76EE\u6807\u65F6\uFF0C\u53EF\u4EE5\u4EE4\u4E00\u540D\u80FD\u6210\u4E3A\u6B64\u724C\u76EE\u6807\u7684\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u5E76\u4EE3\u66FF\u4F60\u6210\u4E3A\u6B64\u724C\u4F7F\u7528\u8005\uFF08\u4E0D\u8BA1\u6B21\u6570\uFF09\uFF1B2.\u6210\u4E3A\u6B64\u724C\u7684\u989D\u5916\u76EE\u6807\u3002",
  oljiaojin: "\u9A84\u77DC",
  oljiaojin_info: "\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u975E\u4F24\u5BB3\u9526\u56CA\u724C\u6216\u88C5\u5907\u724C\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u83B7\u5F97\u9020\u6210\u4F24\u5BB3\u7684\u724C\u3002",
  dm_diaochan: "\u9B54\u8C82\u8749",
  dm_diaochan_prefix: "\u9B54",
  olhuanhuo: "\u5E7B\u60D1",
  olhuanhuo_info: "\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u724C\u5E76\u9009\u62E9\u7B49\u91CF\u5176\u4ED6\u89D2\u8272\u3002\u5176\u4E0B\u56DE\u5408\u51FA\u724C\u9636\u6BB5\u83B7\u5F97\u4EE5\u4E0B\u6548\u679C\u76F4\u5230\u5176\u672C\u9636\u6BB5\u4F7F\u7528\u4E86\u4E24\u5F20\u724C\uFF1A\u2460\u82E5\u5176\u6709\u53EF\u7528\u7684\u624B\u724C\uFF0C\u5176\u4E0D\u80FD\u4F7F\u7528\u4E3B\u52A8\u6280\u80FD\u4E14\u5F53\u5176\u9700\u8981\u4F7F\u7528\u724C\u65F6\uFF0C\u5176\u5F3A\u5236\u4F7F\u7528\u5176\u4E2D\u968F\u673A\u7684\u4E00\u5F20\u724C\u3002\u2461\u5176\u4F7F\u7528\u4E00\u5F20\u724C\u540E\u968F\u673A\u5F03\u4E00\u5F20\u724C\u3002",
  olqingshi: "\u503E\u4E16",
  olqingshi_info: `\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF${get.poptip("rule_rumo")}\uFF0C\u4EE4\u6240\u6709\u89D2\u8272\u83B7\u5F97\u4E00\u5F20\u5355\u76EE\u6807\u4F24\u5BB3\u724C\u3002\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u6B64\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u91CD\u65B0\u6307\u5B9A\u724C\u7684\u76EE\u6807\uFF08\u65E0\u8DDD\u79BB\u9650\u5236)\u3002\u8FD9\u4E9B\u724C\uFF1A\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u672A\u56E0\u4F7F\u7528\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u83B7\u5F97\u4E4B\u3002\uFF08\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u8FD9\u4E9B\u724C\u5747\u79BB\u5F00\u5176\u624B\u724C\u533A\uFF0C\u4F60\u518D\u4EE4\u6240\u6709\u89D2\u8272\u83B7\u5F97\u724C\u3002\uFF09`,
  dm_lvbu: "\u9B54\u5415\u5E03",
  dm_lvbu_prefix: "\u9B54",
  olduoqi: "\u593A\u7081",
  olduoqi_info: "\u9501\u5B9A\u6280\u3002\u2460\u6240\u6709\u89D2\u8272\u7684\u521D\u59CB\u624B\u724C\u79F0\u4E3A\u201C\u7081\u201D\u3002\u2461\u4E00\u53F7\u4F4D\u9996\u4E2A\u56DE\u5408\u5F00\u59CB\u524D\uFF0C\u4F60\u6267\u884C\u4E00\u4E2A\u4E0D\u80FD\u4F7F\u7528\u5EF6\u65F6\u9526\u56CA\u724C\u7684\u51FA\u724C\u9636\u6BB5\u3002\u2462\u4F60\u6BCF\u56DE\u5408\u5BF9\u4E00\u540D\u89D2\u8272\u9996\u6B21\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u4ECE\u5F03\u724C\u5806\u3001\u724C\u5806\u3001\u573A\u4E0A\u89D2\u8272\u7684\u533A\u57DF\u5185\u4E2D\u83B7\u5F97\u5176\u4E00\u5F20\u201C\u7081\u201D\u3002",
  olduoqi_tag: "\u7081",
  olkuangmo: "\u72C2\u9B54",
  olkuangmo_info: `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5${get.poptip("rule_rumo")}\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4E0E\u5176\u6210\u4E3A\u201C\u72C2\u201D\u89D2\u8272\uFF0C\u6BCF\u56DE\u5408\u5BF9\u5F7C\u6B64\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1\uFF1B\u6740\u6B7B\u5BF9\u65B9\u540E\uFF0C\u83B7\u5F97\u5BF9\u65B9\u6240\u6709\u201C\u7081\u201D\u3002\u201C\u72C2\u201D\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u91CD\u65B0\u6307\u5B9A\u3002`,
  olgangquan: "\u7F61\u62F3",
  olgangquan_info: "\u82E5\u4F60\u4F7F\u7528\u7684\u4E0A\u4E00\u5F20\u724C\u4E3A\u201C\u7081\u201D\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u6307\u5B9A\u76F8\u90BB\u89D2\u8272\u4E3A\u76EE\u6807\u7684\u706B\u3010\u6740\u3011\u4F7F\u7528\uFF1B\u5426\u5219\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u5F53\u3010\u51B3\u6597\u3011\u4F7F\u7528\u3002",
  ol_jsrg_zhangliao: "\u95EA\u5F20\u8FBD",
  ol_jsrg_zhangliao_prefix: "\u95EA",
  olzhengbing: "\u6574\u5175",
  olzhengbing_info: "\u7FA4\u52BF\u529B\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E09\u6B21\u3002\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u4E3A\uFF1A\u3010\u6740\u3011\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+1\uFF1B\u3010\u95EA\u3011\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u3010\u6843\u3011/\u3010\u9152\u3011\uFF0C\u4F60\u4E8E\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\u6267\u884C\u4E00\u4E2A\u51FA\u724C\u9636\u6BB5\u3002\u7136\u540E\u82E5\u4F60\u4EE5\u6B64\u6CD5\u89E6\u53D1\u8FC7\u6240\u6709\u9009\u9879\uFF0C\u53D8\u66F4\u52BF\u529B\u4E3A\u9B4F\u3002",
  dm_caocao: "OL\u9B54\u66F9\u64CD",
  dm_caocao_prefix: "OL|\u9B54",
  olbachao: "\u9738\u671D",
  olbachao_info: `\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u540C\u65F6\u9009\u62E9\u662F\u5426\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u5BF9\u4E00\u540D\u672A\u4EE5\u6B64\u6CD5\u4EA4\u7ED9\u4F60\u975E\u57FA\u672C\u724C\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u82E5\u8BE5\u89D2\u8272\u4E3A\u4F60\uFF0C\u672C\u9636\u6BB5\u4F60\u4F7F\u7528\u5F53\u524D\u624B\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\u5E76${get.poptip("rule_rumo")}\u3002`,
  olfuzai: "\u8986\u8F7D",
  olfuzai_info: "\u9501\u5B9A\u6280\uFF0C\u2460\u4F60\u7684\u88C5\u5907\u724C\u53EA\u80FD\u5F53\u3010\u501F\u5200\u6740\u4EBA\u3011\u6216\u3010\u65E0\u4E2D\u751F\u6709\u3011\u4F7F\u7528\u3002\u2461\u82E5\u4F60\u7684\u88C5\u5907\u533A\u6CA1\u6709\u724C\uFF0C\u4F60\u89C6\u4E3A\u88C5\u5907\u7740\u968F\u673A\u6B66\u5668\u548C\u9632\u5177\u5404\u4E00\u4EF6\uFF08\u4F18\u5148\u88C5\u5907\u653B\u51FB\u8DDD\u79BB/\u724C\u540D\u5B57\u6570\u4E0E\u4F60\u7684\u4F53\u529B\u503C\u76F8\u540C\u7684\u6B66\u5668/\u9632\u5177\uFF09\u3002"
};
const characterTitles = {
  //ol_zhonghui: "",
  ol_shen_huangzhong: "\u8840\u5203\u65A9\u7A79",
  ol_sb_zhurong: "\u89C1\u653E\u5D07\u5C71",
  ol_bulianshi: "\u65E0\u5195\u4E4B\u540E",
  //ol_liufeng: "",
  ol_quancong: "\u5176\u65F6\u58F0\u660E",
  ol_caoxiu: "\u5343\u91CC\u9A90\u9AA5",
  ol_guanping: "\u5A01\u7075\u663E\u5316",
  dm_zhangfei: "\u796D\u547D\u7684\u6218\u795E",
  ol_xiahoushi: "\u75BE\u51B2\u4E4B\u604B",
  shen_sunquan: "\u5750\u65AD\u4E1C\u5357",
  shen_dianwei: "\u8962\u88FC\u66B4\u864E",
  ol_shen_dianwei: "\u8962\u88FC\u66B4\u864E",
  ol_shen_zhangjiao: "\u9A6D\u9053\u9707\u6CFD",
  junk_zhangjiao: "\u9A6D\u9053\u9707\u6CFD",
  ol_zhangliao: "\u6563\u654C\u64D2\u5B59",
  shen_caopi: "\u8BF0\u5929\u4EF0\u9882",
  shen_zhenji: "\u6D1B\u6C34\u51CC\u6CE2",
  ol_zhangsong: "\u8DFB\u8DEF\u8E0C\u8E87",
  ol_jsrg_zhanghe: "\u5FAE\u5B50\u53BB\u6BB7",
  ol_caojie: "\u660E\u6BBF\u63B7\u73BA",
  ol_re_xinxianying: "\u8BC6\u4EBA\u8BFB\u5FC3",
  ol_sb_dongzhao: "\u5929\u9636\u767B\u5FD7",
  ol_sb_chengyu: "\u5C81\u807F\u8D23\u8C0B",
  ol_sb_yl_luzhi: "\u4EBA\u4E4B\u671B",
  //ol_sunxiu: "弥殇的景君", //暂无称号，先取别的称号顶替一下
  //ol_sb_zhaoyun: "七进七出", //暂无称号，先取别的称号顶替一下
  //ol_sb_zhangfei: "义付桃园", //暂无称号，先取别的称号顶替一下
  //ol_sb_jushou: "忠不逢时", //暂无称号，先取别的称号顶替一下
  //ol_re_yujin: "",
  dm_sunquan: "\u96B3\u5815\u7684\u82F1\u8C0B",
  dm_caocao: "\u9006\u6EAF\u7684\u5E1D\u9B54",
  ol_jsrg_zhujun: "\u5F81\u65E0\u9057\u8651",
  ol_jsrg_sunjian: "\u62D4\u5B9A\u70C8\u5FD7",
  ol_sb_xizhicai: "\u85AA\u706B\u76F8\u4F20",
  ol_sb_guojia: "\u7EB5\u624D\u626C\u519B",
  ol_re_yujin: "\u6CBB\u6CD5\u5FA1\u4EBA",
  ol_sb_xuyou: "\u5E37\u5E44\u64CE\u70AC",
  ol_sb_lusu: "\u6E0A\u8C1F\u8087\u77F3\u57CE",
  ol_sb_zhugeliang: "\u6B66\u4FAF",
  ol_madai: "\u4E34\u5371\u53D7\u547D",
  ol_guanzhang: "\u7236\u9B42\u5B50\u9B44",
  ol_sb_zhangxiu: "\u67AA\u5578\u98CE\u541F",
  ol_liaohua: "\u679C\u6562\u521A\u76F4",
  ol_sb_huangyueying: "\u624D\u60E0\u53CC\u7EDD",
  ol_lingtong: "\u8C6A\u60C5\u70C8\u80C6",
  ol_jianyong: "\u60A0\u6E38\u98CE\u8BAE",
  ol_caozhang: "\u9EC4\u987B\u513F",
  ol_sb_jiangwei: "\u708E\u5FD7\u707C\u5FC3",
  ol_sb_guanyu: "\u5A01\u9707\u534E\u590F",
  ol_sb_taishici: "\u77E2\u5FD7\u5168\u5FE0\u5B5D",
  ol_gaoshun: "\u653B\u65E0\u4E0D\u514B",
  ol_sb_yuanshao: "\u5E2D\u5377\u516B\u8352",
  ol_yufan: "\u72C2\u76F4\u4E4B\u58EB",
  ol_chengpu: "\u4E09\u671D\u864E\u81E3",
  ol_wangyi: "\u7FF3\u6708\u4E4B\u5937\u5149",
  ol_sb_pangtong: "\u5B9A\u9F0E\u5DF4\u8700",
  ol_fazheng: "\u8700\u6C49\u7684\u8F85\u7FFC",
  ol_caifuren: "\u8944\u6C5F\u7684\u84B2\u82C7",
  ol_liru: "\u9B54\u4ED5",
  ol_liubiao: "\u5101\u624D\u79C0\u62D4",
  ol_wuguotai: "\u6B66\u70C8\u7687\u540E",
  ol_sb_kongrong: "\u8C6A\u6C14\u8D2F\u957F\u8679",
  ol_zhangchunhua: "\u7FE6\u8349\u9664\u6839",
  ol_caochong: "\u4EC1\u7231\u7684\u795E\u7AE5",
  ol_sb_sunjian: "\u4E4C\u7A0B\u4FAF",
  ol_sb_yuanshu: "\u753B\u8102\u9542\u51B0",
  ol_caozhi: "\u9152\u864E\u8BD7\u9F99",
  ol_sb_huaxiong: "\u6C5C\u6C34\u5173\u6B7B\u795E",
  ol_sb_dongzhuo: "\u7FE6\u8986\u56DB\u6D77",
  ol_sb_dengai: "\u66DC\u5A01\u594B\u6B66",
  ol_sb_gongsunzan: "\u8FBD\u6D77\u9F99\u541F",
  ol_guohuai: "\u5782\u95EE\u79E6\u96CD",
  ol_fuhuanghou: "\u5DFE\u5E3C\u62DA\u751F",
  ol_sb_zhangrang: "\u4FB5\u5A01\u4E71\u5929\u5E38",
  ol_sb_wenchou: "\u4E07\u592B\u4E4B\u52C7",
  ol_sb_jiaxu: "\u8BA1\u6DF1\u4F3C\u6D77",
  //暂无称号，先取别的称号顶替一下
  ol_jsrg_zhaoyun: "\u5317\u4F10\u4E4B\u67F1",
  ol_jsrg_liuhong: "\u8F67\u5EAD\u711A\u793C",
  ol_jsrg_zhangliao: "\u5229\u5203\u98CE\u9A91",
  dm_simayi: "\u65E0\u5929\u7684\u9B54\u72FC",
  ol_sb_xiaoqiao: "\u9189\u6708\u8FF7\u82B1",
  ol_guohuanghou: "\u6708\u534E\u9A71\u973E",
  ol_sunluban: "\u4E3A\u864E\u4F5C\u4F25",
  dm_diaochan: "\u503E\u4E16\u7684\u9B45\u5F71",
  dm_lvbu: "\u8361\u5B87\u7684\u6377\u62F3",
  junk_lidian: "\u79BB\u72D0\u592A\u5B88",
  ol_le_liushan: "\u5BE1\u4EBA\u796D\u4E4B",
  you_zhugeliang: "\u8C22\u9080\u8349\u5E90",
  bigsb_dengai: "\u8C0B\u8C0B\u51FF\u5DC5"
};
const characterIntro = {};
const characterFilters = {};
const dynamicTranslates = {
  olzhuohun(player, skill) {
    const bool = player.storage[skill];
    if (bool) {
      return `\u4F60\u7684\u56DE\u5408\u5185\uFF1A\u4F60\u7684\u3010\u95EA\u3011\u5747\u89C6\u4E3A\u3010\u6740\u3011\uFF1B\u4E00\u540D\u89D2\u8272\u7684\u52FE\u7389\u9996\u6B21\u53D8\u4E3A\u4E00\u4E2A\u989C\u8272\u540E\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u6267\u884C\u5BF9\u5E94\u6548\u679C\uFF1A\u7EFF\u8272\uFF0C\u5176\u672C\u56DE\u5408\u6478\u724C\u6539\u4E3A\u4ECE\u724C\u5806\u83B7\u5F97\u7B49\u91CF\u3010\u6740\u3011\uFF1B\u9EC4\u8272\uFF0C\u5176\u672C\u56DE\u5408\u975E\u9501\u5B9A\u6280\u5931\u6548\uFF1B\u7EA2\u8272\uFF0C\u82E5\u65E0\u89D2\u8272\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\uFF0C\u5176\u5931\u53BB\u6240\u6709\u4F53\u529B\u3002`;
    }
    return lib.translate[skill + "_info"];
  },
  olsblixian(player) {
    let names = player.getStorage("olsblixian_names").map((name2, i, arr) => `${i == arr.length - 1 ? "\u6216" : "\u3001"}\u3010${get.translation(name2)}\u3011`).join("") || "";
    let triggers = player.getStorage("olsblixian_triggers").map((i) => get.translation(i)).join("\u3001") + "\u6216";
    if (triggers.length < 2) {
      triggers = "";
    }
    return `${triggers}\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u5F53\u3010\u65E0\u4E2D\u751F\u6709\u3011${names}\u4F7F\u7528\u3002\u5F53\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u4E09\u79CD\u4E0D\u540C\u724C\u540D\u7684\u9526\u56CA\u724C\u540E\uFF0C\u6B64\u6280\u80FD\u4E8E\u4F60\u7684\u7ED3\u675F\u9636\u6BB5\u4E5F\u53EF\u53D1\u52A8\u3002`;
  },
  olsbqianfu(player) {
    const bool = player.storage.olsbqianfu;
    let yang = "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u4F7F\u7528", yin = "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u3010\u706B\u653B\u3011\u4F7F\u7528";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = `\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5${player.hasSkill("olsbqianfu_remove") ? "\u5404\u9650\u4E00\u6B21" : ""}\uFF0C`, end = "\u3002\u7ED3\u7B97\u540E\uFF0C\u4F60\u53EF\u5C06\u56E0\u6B64\u5F03\u7F6E\u7684\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  olsbzhijue(player) {
    const bool = player.storage.olsbzhijue;
    let yang = "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C06\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u5F53\u3010\u706B\u653B\u3011\u4F7F\u7528", yin = "\u5C06\u4E00\u79CD\u989C\u8272\u7684\u624B\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF08\u6BCF\u79CD\u989C\u8272\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\uFF0C\u7136\u540E\u53EF\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C", end = "\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u4EE4\u3016\u77E5\u5929\u3017\u53EF\u89C1\u724C\u4E0E\u89C2\u770B\u724C\u6570-1\uFF08\u81F3\u5C11\u51CF\u81F31\uFF09\uFF0C\u7136\u540E\u4F60\u6478\u4E24\u5F20\u724C\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  olsbjinming(player) {
    let str = "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A";
    for (let i of ["1.\u56DE\u590D\u8FC71\u70B9\u4F53\u529B\uFF1B", "2.\u5F03\u7F6E\u8FC7\u4E24\u5F20\u724C\uFF1B", "3.\u4F7F\u7528\u8FC7\u4E09\u79CD\u7C7B\u578B\u7684\u724C\uFF1B", "4.\u9020\u6210\u8FC74\u70B9\u4F24\u5BB3\u3002"]) {
      if (!player.getStorage("olsbjinming").includes(parseInt(i.slice(0, 1)))) {
        i = `<span style="text-decoration: line-through;">${i}</span>`;
      }
      str += i;
    }
    str += "\u7136\u540E\u672C\u56DE\u5408\u7ED3\u675F\u65F6\u4F60\u6478X\u5F20\u724C\uFF0C\u82E5\u672A\u6EE1\u8DB3\u9009\u62E9\u7684\u6761\u4EF6\uFF0C\u5219\u5220\u9664\u6B64\u9009\u9879\uFF08X\u4E3A\u4F60\u6700\u540E\u4E00\u6B21\u53D1\u52A8\u3016\u77DC\u540D\u3017\u9009\u62E9\u7684\u9009\u9879\u5E8F\u53F7\uFF09\u3002";
    return str;
  },
  old_oljiaozhao(player) {
    if (player.countMark("old_oldanxin")) {
      return lib.translate[`old_oljiaozhao_lv${player.countMark("old_oldanxin")}_info`];
    }
    return lib.translate["old_oljiaozhao_info"];
  },
  oljiaozhao(player) {
    if (player.countMark("oldanxin")) {
      return lib.translate[`oljiaozhao_lv${player.countMark("oldanxin")}_info`];
    }
    return lib.translate["oljiaozhao_info"];
  }
};
const voices = {
  "#shenyu1": "\u795E\u5175\u5E94\u53EC\uFF0C\u4E07\u91CC\u5F52\u9798\u3002",
  "#shenyu2": "\u8D60\u4F60\u795E\u5175\uFF0C\u4F60\u53EF\u53D7\u5F97\u4F4F\uFF1F",
  "#huaren1": "\u4ECE\u4ECA\u5F80\u540E\uFF0C\u6211\u4FBF\u662F\u5200\uFF0C\u5200\u4FBF\u662F\u6211\u3002",
  "#huaren2": "\u65E0\u5200\u4E00\u4E00\u4EA6\u65E0\u5904\u4E0D\u662F\u5200\uFF01",
  "#ol_shen_huangzhong:die": "\u8424\u60D1\u5F52\u5929\uFF0C\u543E\u4EA6\u5F80\u77E3\u2026\u2026",
  "#puji1": "\u60AC\u58F6\u6D4E\u4E16\uFF0C\u666E\u6E21\u4F17\u751F\u3002",
  "#puji2": "\u795B\u75C5\u9664\u9B54\uFF0C\u5999\u624B\u56DE\u6625\u3002",
  "#olsbrenche1": "\u98CE\u9A70\u7535\u63A3\uFF0C\u4F8B\u65E0\u865A\u53D1\uFF01",
  "#olsbrenche2": "\u5BB3\u6015\u4E86\u5417\uFF1F\u6211\u5357\u4E2D\u7684\u6218\u5203\u98DE\u5200\uFF01",
  "#olsbyalian1": "\u6211\u8FD9\u5723\u706B\u5DE8\u9570\uFF0C\u4F60\u5403\u5F97\u6D88\u5417\uFF01",
  "#olsbyalian2": "\u559C\u6B22\u5417\uFF0C\u8FD9\u62DB\u5F88\u75DB\u5427\uFF1F",
  "#ol_sb_zhurong:die": "\u5723\u706B\u2026\u2026\u7184\u706D\u4E86\u2026\u2026",
  "#olqingxi1": "\u7B56\u9A6C\u503E\u51FA\uFF0C\u5954\u88AD\u7834\u654C\u3002",
  "#olqingxi2": "\u5C3D\u9063\u9A81\u9510\uFF0C\u503E\u88AD\u654C\u519B\u3002",
  "#ol_caoxiu:die": "\u8D3E\u6881\u9053\uFF0C\u6C5D\u4F55\u8FDF\u4E5F\uFF01",
  "#olanxu1": "\u65BD\u4EC1\u4EE5\u6D4E\u6064\uFF0C\u6E05\u5FC3\u800C\u5B89\u795E\u3002",
  "#olanxu2": "\u5199\u5FC3\u4E4B\u8212\u60A6\uFF0C\u5C55\u5BB9\u4E4B\u89E3\u9890\u3002",
  "#olzhuiyi1": "\u591C\u9611\u542C\u5453\u8BED\uFF0C\u51C9\u98CE\u6170\u76F8\u601D\u3002",
  "#olzhuiyi2": "\u6731\u989C\u968F\u6D41\u6C34\uFF0C\u4E00\u5FC6\u4E00\u6BB5\u6101\u3002",
  "#ol_bulianshi:die": "\u6714\u98CE\u5982\u89E3\u610F\uFF0C\u5BB9\u6613\u83AB\u6467\u6B8B\u2026\u2026 ",
  "#olsbliduan1": "\u6301\u4E13\u65AD\u4E4B\u52C7\uFF0C\u517C\u8BE6\u62E9\u4E4B\u667A\uFF01",
  "#olsbliduan2": "\u547C\u5438\u4E4B\u95F4\uFF0C\u5373\u606F\u5929\u4E0B\u4E4B\u4E71\u3002",
  "#olsbdanchi1": "\u654C\u519B\u52BF\u5927\uFF0C\u5FC5\u8F7B\u6613\u4E0D\u6765\u653B\u3002",
  "#olsbdanchi2": "\u4E24\u519B\u76F8\u6301\uFF0C\u4ECE\u6765\u6709\u80C6\u8005\u80DC\uFF0C\u65E0\u80C6\u8005\u4EA1\u3002",
  "#ol_sb_chengyu:die": "\u519B\u7CAE\u2026\u2026\u5473\u513F\u8FD8\u662F\u4E0D\u5BF9\u2026\u2026 ",
  "#olsbluanchao1": "\u8FD9\u5929\u4E0B\u7684\u706B\uFF0C\u6211\u4FBF\u518D\u66FF\u4F60\u4EEC\u6DFB\u4E00\u628A\uFF01",
  "#olsbluanchao2": "\u8BF8\u541B\u2026\u2026\u662F\u8981\u675F\u624B\u5F85\u6BD9\uFF0C\u8FD8\u662F\u653E\u624B\u4E00\u640F\uFF1F",
  "#olsbwance1": "\u4F60\u2026\u2026\u770B\u5F97\u6E05\u8FD9\u5C40\u52BF\u5417\uFF1F",
  "#olsbwance2": "\u4F60\u8D8A\u662F\u6323\u8131\uFF0C\u4FBF\u9677\u5F97\u8D8A\u6DF1\u3002",
  "#olsbchenzhi1": "\u6C89\u5F97\u4F4F\u6C14\uFF0C\u624D\u5B88\u5F97\u4F4F\u6700\u540E\u7684\u5E95\u724C\u3002",
  "#olsbchenzhi2": "\u8FD9\u684C\u4E0A\u7559\u5230\u6700\u540E\u7684\u4EBA\uFF0C\u4E00\u5B9A\u662F\u6211\uFF01",
  "#ol_sb_jiaxu:die": "\u613F\u8D4C\u2026\u2026\u670D\u8F93\u3002",
  "#olshouxi1": "\u7687\u5929\u5728\u4E0A\uFF0C\u5FC5\u4E0D\u4F51\u5C14\u4F5E\u81E3\u8D3C\u5B50\u3002",
  "#olshouxi2": "\u6614\u7236\u6267\u97AD\u4EE5\u5B89\u5929\u4E0B\uFF0C\u4ECA\u5144\u4F55\u529F\u5F97\u5FA1\u4E5D\u5DDE\uFF1F",
  "#olhuimin1": "\u767E\u59D3\u9965\u9991\uFF0C\u543E\u5C82\u5B89\u5FC3\u89C1\u4E4B\uFF1F",
  "#olhuimin2": "\u6C49\u6CFD\u60E0\u5E03\uFF0C\u5206\u8D48\u4ED3\u5EEA\u4EE5\u6D4E\u6C11\u4E4F\u3002",
  "#ol_caojie:die": "\u7236\u5B50\u6E98\u7136\uFF0C\u6B64\u4E3A\u5929\u7F5A\uFF01",
  "#olcaishi1": "\u5165\u5219\u81F4\u5B5D\u65BC\u4EB2\uFF0C\u51FA\u5219\u81F4\u8282\u65BC\u56FD\u3002",
  "#olcaishi2": "\u5728\u804C\u601D\u5176\u6240\u53F8\uFF0C\u5728\u4E49\u601D\u5176\u6240\u7ACB\u3002",
  "#olzhongjian1": "\u89C1\u5FAE\u77E5\u8457\uFF0C\u89C2\u5176\u884C\u53EF\u7AA5\u5176\u5FC3\u3002",
  "#olzhongjian2": "\u4E00\u53F6\u77E5\u79CB\uFF0C\u67E5\u5176\u8A00\u800C\u89C9\u5176\u5FD7\u3002",
  "#ol_re_xinxianying:die": "\u867D\u65E0\u6587\u666F\u4E4B\u60E0\uFF0C\u540E\u4EA6\u4E0D\u81F3\u5929\u4E0B\u615C\u6000\u3002",
  "#longyin_ol_guanping1": "\u9F20\u8F88\u600E\u6562\uFF1F",
  "#longyin_ol_guanping2": "\u5434\u72D7\u4F55\u5728\uFF01",
  "#oljieyong1": "\u6740\uFF01\u6740\uFF01\u6740\uFF01",
  "#oljieyong2": "\u9000\uFF01\u9000\uFF01\u9000\uFF01",
  "#ol_guanping:die": "\u7236\u4EB2\u2026\u2026",
  "#olzhuohun1": "\u70BC\u72F1\u707C\u9B42\u867D\u75DB\uFF0C\u4E0D\u53CA\u4E27\u5144\u4E4B\u75DB\uFF01",
  "#olzhuohun2": "\u524D\u65B9\u6E38\u9B42\uFF0C\u53EF\u66FE\u89C1\u8FC7\u7EA2\u9762\u957F\u9AEF\u4E4B\u4EBA\uFF01",
  "#olzhuohun3": "\u65E2\u5DF2\u8EAB\u5815\u5728\u6B64\uFF0C\u518D\u65E0\u9000\u8DEF\uFF01",
  "#olzhuohun4": "\u65E0\u8BBA\u5F80\u54EA\u770B\uFF0C\u773C\u91CC\u53EA\u5269\u4E0B\u8083\u6740\uFF01",
  "#olzhuohun5": "\u9003\u5F97\u51FA\u5730\u72F1\uFF0C\u9003\u4E0D\u51FA\u56F0\u9501\uFF01",
  "#olzhuohun6": "\u7EB5\u662F\u6C38\u5815\u5730\u72F1\uFF0C\u6B64\u6068\uFF0C\u96BE\u5FD8\u96BE\u89E3\uFF01",
  "#olchenshi1": "\u6765\u6765\uFF0C\u4E0E\u6211\u7EC3\u7EC3\u8EAB\u624B\uFF01",
  "#olchenshi2": "\u963B\u6211\u590D\u4EC7\uFF0C\u90A3\u4FBF\u4E00\u9F50\u53D7\u6B7B\uFF01",
  "#olchenshi3": "\u590D\u4EC7\u4E4B\u6012\uFF0C\u4E3A\u86C7\u77DB\u6DEC\u706B\uFF01",
  "#dm_zhangfei:die": "\u5919\u4EC7\u5F97\u62A5\uFF0C\u9B42\u98DE\u9B44\u6563\u53C8\u4F55\u59A8\uFF01",
  "#olqiaoshi1": "\u7A7F\u6797\u89C5\u5E72\u67F4\uFF0C\u6EE1\u76EE\u677E\u7AF9\u6885\u5170\u3002",
  "#olqiaoshi2": "\u665A\u51C9\u62AC\u62C5\u5F52\uFF0C\u8273\u8273\u91CE\u82B1\u63D2\u9B13\u3002",
  "#olyanyu1": "\u9ED8\u542C\u83BA\u513F\u557C\uFF0C\u4E91\u6797\u4E00\u53DA\u677E\u82B1\u6EE1\u3002",
  "#olyanyu2": "\u95F2\u770B\u71D5\u5B50\u5F52\uFF0C\u8033\u7554\u4E0D\u95FB\u5E72\u6208\u58F0\u3002",
  "#ol_xiahoushi:die": "\u597D\u4F3C\u542C\u5F97\uFF0C\u90A3\u65E5\u4F10\u6728\u4E01\u58F0\u2026\u2026",
  "#olquanyu1": "\u767E\u5DDD\u5954\u6D41\u5165\u6D77\uFF0C\u5374\u5C3D\u5165\u6715\u4E4B\u5F40\u4E2D\u3002",
  "#olquanyu2": "\u6069\u5A01\u4E88\u53D6\uFF0C\u529F\u8FC7\u7686\u5728\u6715\u5FC3\u3002",
  "#oltianen1": "\u81E3\u662F\u85AA\uFF0C\u6069\u662F\u706B\uFF0C\u83AB\u8BA9\u6715\u5BD2\u4E86\u5FC3\u3002",
  "#oltianen2": "\u96F7\u9706\u96E8\u9732\uFF0C\u4FF1\u662F\u6715\u8D4F\u4F60\u7684\u3002",
  "#oltianen3": "\u5E99\u5802\u4E4B\u4E0A\uFF0C\u8D24\u826F\u5FE0\u81E3\u72EC\u6C5D\u4E00\u4EBA\uFF1F",
  "#olqiangang1": "\u6E05\u6D4A\u4E4B\u5206\uFF0C\u6715\u8BF4\u65E0\u7528\u4FBF\u662F\u65E0\u7528\u3002",
  "#olqiangang2": "\u8FD9\u5929\u4E0B\u6B20\u6715\u7684\uFF0C\u8BE5\u8FD8\u4E86\u3002",
  "#olqiangang3": "\u6715\u5FC3\u5373\u5929\u610F\uFF0C\u537F\u5F53\u8DEA\u542C\u5929\u6012\uFF01",
  "#dm_sunquan:die": "\u6715\u975E\u6715\uFF0C\u5929\u4E0B\u7686\u6715\uFF01",
  "#ol_jsrg_zhanghe:die": "\u516C\u5929\u5A01\u96BE\u62B5\uFF0C\u90C3\u5FC5\u6548\u6B7B\u529B\u3002",
  "#olqiangzhi1": "\u4ECA\u89C2\u4E1E\u76F8\u4E4B\u5A01\uFF0C\u53EF\u6BD4\u5F53\u5E74\u8463\u5353\u82F1\u96C4\u5341\u500D\u3002",
  "#olqiangzhi2": "\u4E1E\u76F8\u6709\u60C5\u6709\u4E49\uFF0C\u543E\u7B49\u897F\u5DDD\u964B\u4EBA\u5C82\u6562\u9119\u4E4B\uFF1F",
  "#olxiantu1": "\u5373\u5165\u6C49\u4E2D\uFF0C\u7687\u53D4\u5F97\u5DDD\u4E43\u662F\u5929\u610F\u3002",
  "#olxiantu2": "\u5165\u5DDD\u5728\u5373\uFF0C\u7687\u53D4\u4F55\u60E7\u543E\u7B49\u4EC1\u4E49\u4E4B\u89C1\uFF1F",
  "#ol_zhangsong:die": "\u5728\u4E0B\u771F\u662F\u5E84\u677E\u554A\uFF01",
  "#olsbshunji1": "\u4EBA\u81E3\u5321\u4E16\uFF0C\u5C82\u5904\u4ECA\u65E5\u4E4B\u529F\u800C\u80FD\u4E45\u8005\uFF1F",
  "#olsbshunji2": "\u516C\u590D\u95F4\u4E4B\uFF0C\u53EF\u4F7F\u4E24\u8D3C\u76F8\u6301\uFF0C\u5750\u5F85\u5176\u5F0A\u3002",
  "#olsbshunji3": "\u543E\u4F46\u987A\u65F6\u800C\u884C\uFF0C\u81EA\u5F97\u5176\u6240\u6210\u4E5F\u3002",
  "#olsbyishi1": "\u8FCE\u5929\u5B50\u9A7E\u4E07\u4E58\uFF0C\u90FD\u8BB8\uFF0C\u4F7F\u5929\u4E0B\u6709\u5F52\u5FC3\u3002",
  "#olsbyishi2": "\u5174\u4E49\u5175\u8BDB\u66B4\u4E71\uFF0C\u52BF\u8FC7\u4E94\u4F2F\uFF0C\u9B4F\u516C\u4E4B\u8BAE\u590D\u4F55\u8651\u54C9\uFF1F",
  "#ol_sb_dongzhao:die": "\u6614\u5C0F\u540F\u5F97\u51ED\u5929\u9636\u800C\u767B\u5FD7\uFF0C\u8DB3\u77E3\u3002",
  "#juanjia1": "\u5C1A\u653B\u8005\u5F03\u5B88\uFF0C\u5176\u63D0\u53CC\u5203\uFF0C\u65A9\u4E07\u654C\uFF01",
  "#juanjia2": "\u820D\u8863\u4E8B\u529B\uFF0C\u63D0\u5175\u9A71\u654C\uFF01",
  "#qiexie1": "\u4ECA\u631F\u53CC\u621F\u640F\u6218\uFF0C\u5B9A\u62A4\u4E3B\u516C\u592A\u5E73\uFF01",
  "#qiexie2": "\u543E\u4E43\u5178\u97E6\u662F\u4E5F\uFF0C\u8C01\u6562\u5411\u524D\uFF0C\u8C01\u6562\u5411\u524D\uFF01",
  "#cuijue1": "\u5F53\u950B\u6467\u51B3\uFF0C\u8D2F\u9050\u6D1E\u575A\uFF01",
  "#cuijue2": "\u6B92\u8EAB\u4E0D\u6064\uFF0C\u6B7B\u6218\u6210\u4EC1\uFF01",
  "#shen_dianwei:die": "\u6218\u6B7B\u6C99\u573A\uFF0C\u5FEB\u54C9\u5FEB\u54C9\uFF01",
  "#yuheng1": "\u6743\u672F\u5999\u7528\uFF0C\u5B58\u4E4E\u4E00\u5FC3\u3002",
  "#yuheng2": "\u5A01\u6743\u4E4B\u9053\uFF0C\u7686\u5728\u4E8E\u8861\u3002",
  "#dili1": "\u8EAB\u5904\u5DC5\u5CF0\uFF0C\u89C8\u5929\u4E0B\u5927\u4E8B\u3002",
  "#dili2": "\u4F4D\u5C45\u81F3\u5C0A\uFF0C\u638C\u81F3\u9AD8\u4E4B\u6743\u3002",
  "#shen_sunquan:die": "\u56F0\u5C45\u6C5F\u4E1C\uFF0C\u6789\u79F0\u81F3\u5C0A\u2026\u2026",
  "#chuyuan1": "\u50A8\u541B\u4E4B\u4F4D\uFF0C\u56CA\u4E2D\u4E4B\u7269\u3002",
  "#chuyuan2": "\u6B64\u5F79\uFF0C\u6211\u4E4B\u80DC\u3002",
  "#dengji1": "\u767B\u9AD8\u4F4D\uFF0C\u4EAB\u6781\u4E50\u3002",
  "#dengji2": "\u4ECA\u65E5\uFF0C\u4FBF\u662F\u6211\u79F0\u5E1D\u4E4B\u65F6\u3002",
  "#tianxing1": "\u5B64\u4E4B\u884C\uFF0C\u5929\u4E4B\u610F\u3002",
  "#tianxing2": "\u6211\u505A\u7684\u51B3\u5B9A\uFF0C\u4FBF\u662F\u5929\u7684\u65E8\u610F\u3002",
  "#rejianxiong_shen_caopi1": "\u5B64\u4E4B\u6240\u957F\uFF0C\u7EE7\u7236\u4E4B\u6240\u957F\u3002",
  "#rejianxiong_shen_caopi2": "\u4E71\u4E16\u67AD\u96C4\uFF0C\u54FC\uFF0C\u5B64\u4EA6\u662F\u3002",
  "#rerende_shen_caopi1": "\u8FD9\u4E9B\u90FD\u662F\u5B64\u8D4F\u8D50\u7ED9\u4F60\u7684\u3002",
  "#rezhiheng_shen_caopi1": "\u6709\u4E9B\u4E8B\u60C5\uFF0C\u8FD8\u9700\u591A\u52A0\u601D\u7D22\u3002",
  "#olluanji_shen_caopi1": "\u8FDD\u9006\u6211\u7684\uFF0C\u90FD\u8BE5\u5904\u7F5A\u3002",
  "#caopi_xingdong": "\u6B64\u7B49\u5C0F\u4E8B\uFF0C\u4F60\u4EEC\u5904\u7406\u5373\u53EF\u3002",
  "#shen_caopi:die": "\u66F9\u9B4F\u9526\u7EE3\uFF0C\u5B64\u8FD8\u672A\u770B\u5C3D\u2026\u2026",
  "#shenfu1": "\u6CB3\u6D1B\u4E4B\u795E\uFF0C\u8BD7\u8D4B\u53EF\u6292\u3002",
  "#shenfu2": "\u4E91\u795E\u9C7C\u6E38\uFF0C\u7F57\u6247\u63A9\u9762\u3002",
  "#shen_zhenji:die": "\u4F17\u53E3\u94C4\u91D1\uFF0C\u96BE\u8BC1\u543E\u6E05\u2026\u2026",
  "#olzenhui1": "\u7236\u75BE\uFF0C\u800C\u5B50\u4E0D\u4F8D\uFF0C\u6B64\u4E3A\u4E0D\u5B5D\u3002",
  "#olzenhui2": "\u541B\u60A3\uFF0C\u800C\u81E3\u4E0D\u5FE7\uFF0C\u662F\u4E3A\u4E0D\u5FE0\u3002",
  "#oljiaojin1": "\u5929\u5BB6\u8D35\u80C4\uFF0C\u5C82\u662F\u6C5D\u8BCF\u53EF\u6536\uFF1F",
  "#oljiaojin2": "\u540C\u6CFD\u65E0\u6028\uFF0C\u54FC\uFF0C\u60DF\u5FC3\u4E0D\u81EA\u5B89\u3002",
  "#ol_sunluban:die": "\u6B64\u7686\u718A\u3001\u635F\u6240\u767D\uFF0C\u6211\u5B9E\u4E0D\u77E5\u3002",
  "#olpingtao1": "\u4E8C\u8D3C\u4F5C\u4E71\u65E5\u4E45\uFF0C\u8BE5\u4EE5\u65F6\u8FDB\u8BA8\uFF01",
  "#olpingtao2": "\u738B\u5E08\u5929\u5175\u5DF2\u81F3\uFF0C\u8D3C\u5F92\u8FD8\u4E0D\u901F\u964D\uFF01",
  "#oljuelie1": "\u6B64\u6218\uFF0C\u5F53\u7ACB\u5343\u79CB\u4E4B\u529F\u70C8\uFF0C\u7EDD\u4E07\u4E16\u4E4B\u7978\u5371\uFF01",
  "#oljuelie2": "\u575A\u56FA\u4EE5\u8EAF\u547D\uFF0C\u4E0E\u8D3C\u4E89\u751F\u6B7B\uFF01",
  "#ol_jsrg_sunjian:die": "\u7F6A\u9006\u8463\u5353\uFF0C\u8BE5\u6740\u8BE5\u6740\u3002",
  "#olfendi1": "\u5584\u653B\u8005\uFF0C\u654C\u4E0D\u77E5\u5176\u6240\u5B88\uFF0C\u662F\u4EE5\u56F4\u5E08\u5FC5\u9619\uFF01",
  "#olfendi2": "\u6211\u82E5\u64A4\u56F4\u4EE5\u56DE\u57CE\uFF0C\u8D3C\u5FC5\u81EA\u51FA\u800C\u610F\u6563\u3002",
  "#oljuxiang1": "\u975E\u8BA8\u4E4B\u65E0\u4EE5\u60E9\u6076\uFF0C\u5C82\u5BB9\u9006\u8F88\u4E5E\u964D\uFF1F",
  "#oljuxiang2": "\u5229\u5219\u8FDB\u6218\uFF0C\u949D\u5219\u4E5E\u964D\uFF0C\u9006\u8D3C\u6B64\u53EF\u884C\u90AA\uFF1F",
  "#ol_jsrg_zhujun:die": "\u90ED\u591A\u7AD6\u5B50\uFF0C\u6068\u4E0D\u80FD\u60AC\u5934\u89C1\u4F60\u6B81\u4EA1\u4E4B\u65E5\u2026\u2026",
  "#oljiaozhao1": "\u6B64\u8BCF\u4E88\u537F\uFF0C\u613F\u4E0D\u8D1F\u5E1D\u5BA4\u4E4B\u671B\u3002",
  "#oljiaozhao2": "\u5E78\u6709\u5148\u5E1D\u9057\u8BCF\uFF0C\u4FDD\u5BB6\u65CF\u4FF1\u8363\u3002",
  "#oldanxin1": "\u636E\u5E9C\u5E93\uFF0C\u622E\u5FE0\u826F\uFF0C\u6B64\u547D\u81E3\u4E4B\u6240\u4E3A\uFF1F",
  "#oldanxin2": "\u6709\u5B50\u4E0D\u5B5D\uFF0C\u4ECA\u5C82\u590D\u6210\u4EBA\u4E3B\u90AA\u3002",
  "#ol_guohuanghou:die": "\u4E94\u5211\u4E4B\u7F6A\uFF0C\u83AB\u5927\u4E8E\u4E0D\u5B5D\u3002",
  "#olbachao1": "\u4F17\u537F\uFF0C\u522B\u6765\u65E0\u6059\u3002",
  "#olbachao2": "\u6539\u5F26\u66F4\u5F20\uFF0C\u4E7E\u5764\u5012\u8F6C\uFF0C\u5F85\u6211\u91CD\u6574\u6C5F\u5C71\u3002",
  "#olbachao3": "\u8C7A\u72FC\u805A\u91CE\uFF0C\u4E07\u6C11\u7686\u5524\u6211\uFF0C\u9B42\u5F52\u6765\u516E\uFF01",
  "#olbachao4": "\u949D\u52A3\u65E0\u80FD\u8005\uFF0C\u8DEA\u670D\u4FBF\u7F62\u3002",
  "#olbachao5": "\u5929\u4E0B\u79BB\u5B64\u4E45\u77E3\uFF0C\u6B64\u6765\u5F53\u8FD8\u9ECE\u5EB6\u4EE5\u592A\u660E\uFF01",
  "#olfuzai1": "\u820D\u53BB\u6148\u60B2\u82E6\uFF0C\u76EE\u4E2D\u552F\u8574\u5E1D\u738B\u5FD7\uFF01",
  "#olfuzai2": "\u846C\u5C3D\u8863\u51A0\u65E7\uFF0C\u9B54\u6C14\u805A\u5316\u7EE3\u9F99\u888D\u3002",
  "#olfuzai3": "\u4E07\u5316\u5F52\u4E00\uFF0C\u5F00\u4EE5\u9634\u9633\uFF0C\u6301\u4EE5\u7EAF\u76F8\u3002",
  "#olfuzai4": "\u5929\u5B50\u5251\u5728\u5FC3\uFF0C\u4F55\u51ED\u5200\u5175\u80C4\u7532\u3002",
  "#olfuzai5": "\u51E1\u4FD7\u5175\u5203\uFF0C\u4F55\u80C6\u4E0E\u795E\u5668\u4E89\u950B\uFF1F",
  "#dm_caocao:die": "\u8EAB\u767B\u5E1D\u5EA7\uFF0C\u4E5F\u6551\u4E0D\u4E86\u5927\u9B4F\u6C5F\u5C71\u3002",
  "#olsbjiaodi1": "\u72AF\u5F3A\u6C49\u8005\uFF0C\u867D\u8FDC\u5FC5\u8BDB\uFF01",
  "#olsbjiaodi2": "\u975E\u6211\u65CF\u7C7B\uFF0C\u5176\u5FC3\u5FC5\u5F02\uFF01",
  "#olsbjiaodi3": "\u5F02\u65CF\u8D3C\u5BC7\uFF0C\u5B89\u6562\u72AF\u6211\u6C49\u5BB6\u7586\u571F\uFF01",
  "#olsbbaojing1": "\u51ED\u4F60\u8881\u672C\u521D\uFF0C\u8FD8\u7834\u4E0D\u4E86\u8FD9\u6613\u4EAC\u57CE\uFF01",
  "#olsbbaojing2": "\u4EBA\u5728\u57CE\u5728\uFF0C\u543E\u8A93\u4E0E\u6B64\u57CE\u5171\u5B58\u4EA1\uFF01",
  "#olsbbaojing3": "\u4F17\u5FD7\u4E3A\u57CE\uFF0C\u767D\u9A6C\u4E3A\u579B\uFF0C\u5FC5\u8BA9\u5C14\u7B49\u6709\u72AF\u65E0\u56DE\uFF01",
  "#ol_sb_gongsunzan:die": "\u5C06\u519B\u79BB\u9B42\u706D\uFF0C\u767D\u9A6C\u5578\u897F\u98CE\u2026\u2026",
  "#ol_zhenjun1": "\u5949\u4EE4\u65E0\u72AF\uFF0C\u5F53\u654C\u5236\u51B3\uFF0C\u9761\u6709\u9057\u5931\uFF01",
  "#ol_zhenjun2": "\u519B\u4EE4\u5728\u6B64\uFF0C\u56F4\u800C\u540E\u964D\u8005\u7686\u4E0D\u8D66\u3002",
  "#ol_yizhong1": "\u5728\u4E71\u80FD\u6574\uFF0C\u8BA8\u66B4\u514B\u575A\uFF0C\u6B64\u6BC5\u91CD\u4E5F\u3002",
  "#ol_yizhong2": "\u8D28\u5FE0\u6027\u4E00\uFF0C\u5B88\u6267\u8282\u4E49\uFF0C\u81EA\u5F53\u65E0\u575A\u4E0D\u9677\u3002",
  "#ol_re_yujin:die": "\u8FD9\u6F2B\u5929\u5927\u96E8\uFF0C\u7EC8\u7A76\u662F\u5FD8\u4E0D\u6389\u5417\uFF1F",
  "#olsbxinchuan1": "\u706B\u5149\u867D\u5FAE\uFF0C\u4F46\u706B\u79CD\u4E0D\u706D\u3002",
  "#olsbxinchuan2": "\u6B64\u8EAB\u867D\u673D\uFF0C\u672A\u7ADF\u4E4B\u8C0B\u5F53\u4ED8\u6765\u4EBA\u3002",
  "#olsbjinjin1": "\u5F53\u71C3\u81F3\u6700\u540E\u4E00\u523B\uFF0C\u7167\u4EAE\u524D\u8DEF\u3002",
  "#olsbjinjin2": "\u4F59\u4E0B\u7684\uFF0C\u4FBF\u4EA4\u7ED9\u4F60\u4E86\u3002",
  "#ol_sb_xizhicai:die": "\u671B\u4E3B\u516C\u5BFB\u5F97\u90A3\u7EE7\u6211\u85AA\u706B\u4E4B\u4EBA\u2026\u2026",
  "#oljingce1": "\u6B64\u5730\u8584\u5F31\uFF0C\u5F53\u52A0\u5F3A\u9632\u5FA1\u3002",
  "#oljingce2": "\u8BF8\u845B\u5C0F\u8BA1\uFF0C\u543E\u65E9\u5DF2\u9884\u6599\u3002",
  "#ol_guohuai:die": "\u65E0\u4E94\u5B50\uFF0C\u4EA6\u65E0\u6DEE\u4E5F\u2026\u2026",
  "#olsbjigu1": "\u79EF\u4E94\u8C37\u4EE5\u4F9B\u516D\u519B\uFF0C\u6218\u5219\u5927\u80DC\u3002",
  "#olsbjigu2": "\u7CAE\u8349\u5148\u4E8E\u5175\u9A6C\u800C\u884C\uFF0C\u65E0\u8C37\u5219\u4E0D\u80DC\u3002",
  "#olsbjiewan1": "\u65AD\u4E00\u8155\u800C\u5B58\u5168\u8EAB\uFF0C\u4E3A\u4E4B\u4F55\u59A8\u3002",
  "#olsbjiewan2": "\u58EE\u58EB\u89E3\u8155\u6C42\u5B58\uFF0C\u7EDD\u5883\u5B64\u6CE8\u4E00\u63B7\u3002",
  "#ol_sb_dengai:die": "\u949F\u4F1A\u5C0F\u513F\u5F97\u5FD7\uFF0C\u5FC5\u906D\u5929\u8C34\uFF01",
  "#olsbduduan1": "\u56FE\u9AD8\u5E1D\u4E4B\u4E1A\uFF0C\u89C2\u66F9\u64CD\u51F6\u8845\uFF0C\u4E0D\u60A3\u8D2B\u800C\u60A3\u4E0D\u5B89\u3002",
  "#olsbduduan2": "\u5750\u4E1C\u5357\u5434\u4F1A\uFF0C\u671B\u4E5D\u5DDE\u79BB\u4E71\uFF0C\u4E0D\u60A3\u5BE1\u800C\u60A3\u4E0D\u5747\u3002",
  "#olsbyinglve1": "\u5546\u4EBA\u8D8B\u5229\uFF0C\u5BDF\uFF0C\u867D\u4E07\u96BE\u5FC5\u8E48\u3002",
  "#olsbyinglve2": "\u5546\u4EBA\u62E9\u826F\uFF0C\u7528\uFF0C\u867D\u4E00\u5E03\u5FC5\u614E\u3002",
  "#olsbmengshi1": "\u76DF\u582A\u5E02\u8086\uFF0C\u8FD1\u5B85\u5174\u5BB6\uFF0C\u9189\u5BBE\u5BA2\u800C\u80FD\u8D35\u4E1C\u4E3B\u3002",
  "#olsbmengshi2": "\u52BF\u5982\u660E\u6E20\uFF0C\u51B3\u5DDD\u62D2\u6D77\uFF0C\u6D3B\u652F\u6D41\u7136\u5C3D\u6CE8\u4E94\u6E56\u3002",
  "#ol_sb_lusu:die": "\u5229\u6765\u5229\u5F80\uFF0C\u9EC4\u6CC9\u8DEF\u4E0A\u7199\u6518\u2026",
  "#olsbqianfu1": "\u4ECA\u4ECE\u5B5F\u5FB7\uFF0C\u5B9A\u80FD\u52A9\u5176\u6210\u9738\u4E1A\u3002",
  "#olsbqianfu2": "\u826F\u81E3\uFF0C\u5F53\u4E3A\u660E\u4E3B\u7B79\u8C0B\u3002",
  "#olsbyushi1": "\u52BF\u8005\uFF0C\u975E\u7531\u5929\u5B9A\uFF0C\u4E43\u51ED\u4EBA\u8C0B\u3002",
  "#olsbyushi2": "\u8881\u66F9\u76F8\u4E89\uFF0C\u4E71\u4E2D\u53D6\u5229\u3002",
  "#olsbfenchao1": "\u8881\u672C\u521D\uFF0C\u4F60\u4E00\u751F\u7684\u5FC3\u8840\u5C31\u6B64\u4ED8\u4E4B\u4E00\u70AC\u5427\uFF01",
  "#olsbfenchao2": "\u8FD9\u4E00\u628A\u706B\u8D77\uFF0C\u5B9A\u53EB\u4ED6\u519B\u5FC3\u5927\u4E71\uFF01",
  "#ol_sb_xuyou:die": "\u5B5F\u5FB7\u5C0F\u513F\uFF0C\u4F60\u2026\u4F60\u8FC7\u6CB3\u62C6\u6865\uFF01",
  "#olmiluo1": "\u66F2\u7EC8\u4EBA\u4E0D\u89C1\uFF0C\u83F1\u82B1\u955C\u91CC\uFF0C\u770B\u706F\u5FFD\u660E\u706D\u3002",
  "#olmiluo2": "\u4E00\u66F2\u76F8\u916C\uFF0C\u7EB5\u79BB\u522B\u672A\u80AF\u8854\u5FE7\u3002",
  "#oljueyan1": "\u5F15\u5F26\u94EE\u94EE\u4F5C\u5175\u6208\uFF0C\u963F\u59CA\uFF0C\u83AB\u56DE\u5934\u3002",
  "#oljueyan2": "\u7B5D\u58F0\u7EB7\u7EB7\u82B1\u96E8\u4E0B\uFF0C\u6CBE\u6E7F\u7696\u57CE\u6708\u3002",
  "#ol_sb_xiaoqiao:die": "\u66F2\u7EC8\u4E0D\u6210\u8C03\uFF0C\u77E5\u5DF1\u7EC8\u96F6\u843D\u3002",
  "#olzhenlie1": "\u5973\u5B50\u6709\u8282\uFF0C\u5B81\u6B7B\u4E0D\u6298\uFF01",
  "#olzhenlie2": "\u4F24\u5728\u6211\u8EAB\uFF0C\u75DB\u5728\u8C01\u5FC3\uFF1F",
  "#olmiji1": "\u8EAB\u5165\u864E\u7A74\uFF0C\u4F46\u8C0B\u864E\u5B50\u3002",
  "#olmiji2": "\u4EE5\u8EAB\u4E3A\u9975\uFF0C\u5FC5\u64D2\u9A6C\u513F\u3002",
  "#ol_wangyi:die": "\u5339\u592B\uFF0C\u8FD8\u6211\u513F\u547D\u6765\uFF01",
  "#olduoqi1": "\u4F60\u7684\u810A\u6881\uFF0C\u4E0D\u582A\u4E00\u51FB\uFF01",
  "#olduoqi2": "\u4F60\u7684\u80C6\u6C14\uFF0C\u4E00\u6587\u4E0D\u503C\uFF01",
  "#olkuangmo1": "\u8349\u82A5\uFF0C\u4E5F\u914D\u547C\u5438\uFF1F",
  "#olkuangmo2": "\u54FC\uFF0C\u877C\u8681\uFF0C\u6740\u4E86\u89E3\u95F7\u3002",
  "#olkuangmo3": "\u9A84\u72C2\u7EB5\u610F\uFF0C\u5929\u5730\u552F\u6211\uFF01",
  "#olgangquan1": "\u7F61\u98CE\u8D2F\u8033\uFF0C\u4E3A\u6211\u6218\u6B4C\uFF01",
  "#olgangquan2": "\u7528\u8FD9\u62F3\u5934\uFF0C\u6253\u7834\u4E00\u5207\uFF01",
  "#dm_lvbu:die": "\u4EBA\u95F4\u65E0\u654C\uFF0C\u8BE5\u53BB\u5730\u72F1\u6311\u6218\u4E86\u3002",
  "#olhuanhuo1": "\u4F60\u4EEC\u7684\u4E89\u6597\uFF0C\u4E0D\u8FC7\u662F\u6211\u6307\u95F4\u7684\u5080\u5121\u620F\u3002",
  "#olhuanhuo2": "\u6211\u52A8\u52A8\u6307\u5C16\uFF0C\u4FBF\u80FD\u8BA9\u5C71\u6CB3\u53D8\u8272\uFF0C\u7FA4\u96C4\u7686\u9189\u3002",
  "#olqingshi1": "\u770B\u4F60\u4EEC\u4E3A\u6211\u75AF\u9B54\u53AE\u6740\uFF0C\u624D\u662F\u8FD9\u4E16\u95F4\u6700\u7F8E\u7684\u98CE\u666F\u3002",
  "#olqingshi2": "\u8840\u6D41\u6210\u6CB3\uFF0C\u65B9\u4E0D\u8D1F\u6211\u503E\u4E16\u7684\u5BB9\u989C\u3002",
  "#dm_diaochan:die": "\u5F85\u6211\u5F52\u6765\uFF0C\u5B9A\u8BA9\u8FD9\u5929\u4E0B\u518D\u4E3A\u6211\u766B\u72C2\uFF01",
  "#olfuhun1": "\u4E1C\u5434\u9526\u5E06\u4F55\u5904\u5BFB\uFF0C\u4E14\u5230\u6211\u5144\u5F1F\u5200\u4E0B\u95EE\u4EA1\u9B42\uFF01",
  "#olfuhun2": "\u9752\u9F99\u5578\u897F\u5DDD\uFF0C\u86C7\u77DB\u9707\u7941\u5C71\uFF0C\u6B64\u5203\u5F53\u996E\u4EC7\u96E0\u8840\uFF01",
  "#wusheng_ol_guanzhang1": "\u6C34\u6DF9\u4E03\u519B\u72B9\u5728\u76EE\uFF0C\u4ECA\u5316\u9647\u4E0A\u65AD\u540E\u950B\uFF01",
  "#paoxiao_ol_guanzhang1": "\u5F53\u9633\u6865\u5934\u96F7\u672A\u7EDD\uFF0C\u7941\u5C71\u9635\u524D\u518D\u663E\u5A01\uFF01",
  "#ol_guanzhang:die": "\u5174/\u82DE\u6B7B\u65E0\u788D\uFF0C\u552F\u6C49\u5FD7\u957F\u5B58\uFF01",
  "#olzishou1": "\u4E5D\u5DDE\u70FD\u70DF\u8D77\uFF0C\u6B64\u5730\u72B9\u59D3\u5218\u3002",
  "#olzishou2": "\u5B88\u4E00\u65B9\u6C34\u571F\uFF0C\u5B9A\u4E71\u4E16\u592A\u5E73\u3002",
  "#olzongshi1": "\u975E\u5218\u59D3\u8005\uFF0C\u4E0D\u53EF\u4E3A\u738B\u3002",
  "#olzongshi2": "\u4E07\u5343\u5FD7\u58EB\uFF0C\u7686\u4E3A\u4E00\u59D3\u5929\u4E0B\u3002",
  "#ol_liubiao:die": "\u4E71\u4E16\u65E0\u4E49\uFF0C\u5C3D\u662F\u5931\u5FB7\u4E4B\u5F92\u3002",
  "#oldangxian1": "\u8001\u5C06\u4E34\u6218\uFF0C\u4EA6\u53EF\u4E00\u9A6C\u5F53\u5148\u3002",
  "#oldangxian2": "\u6211\u4E43\u662D\u70C8\u65E7\u5C06\uFF0C\u5C82\u80FD\u5C45\u5C0F\u8F88\u4E4B\u540E\uFF01",
  "#olfuli1": "\u5EC9\u9887\u5C1A\u80FD\u53E4\u7A00\u6302\u5E05\uFF0C\u6211\u5982\u4F55\u4E0D\u80FD\uFF1F",
  "#olfuli2": "\u543E\u867D\u8001\uFF0C\u7136\u80FD\u98DF\u996D\u4E09\u6597\u3001\u5F00\u5F13\u4E94\u77F3\uFF01",
  "#ol_liaohua:die": "\u56FD\u7834\u5BB6\u4EA1\uFF0C\u8001\u5352\u6B7B\u6709\u4F59\u8F9C\u3002",
  "#reluoying_ol_caozhi1": "\u82B1\u843D\u767D\u5BA3\u4E0A\uFF0C\u79C9\u7B14\u6709\u5929\u5DE5\u3002",
  "#reluoying_ol_caozhi2": "\u6CFC\u58A8\u67D3\u79CB\u610F\uFF0C\u843D\u82B1\u4EA6\u6709\u60C5\u3002",
  "#oljiushi1": "\u7EFF\u8681\u6D17\u58A8\u950B\uFF0C\u5165\u5589\u9152\u9999\u6D53\u3002",
  "#oljiushi2": "\u65B0\u9152\u8D4B\u65E7\u8BCD\uFF0C\u58A8\u9999\u6B63\u9189\u4EBA\u3002",
  "#ol_caozhi:die": "\u9152\u9189\u4E0D\u77E5\u5F52\u8DEF\uFF0C\u552F\u89C1\u661F\u6CB3\u6F2B\u5929\u3002",
  "#olguifu1": "\u5929\u547D\u5728\u6211\uFF0C\u4F55\u987B\u6025\u4E8E\u4E00\u65F6\u3002",
  "#olguifu2": "\u5929\u6570\u5DF2\u5B9A\uFF0C\u5982\u6E0A\u6F5C\u9F99\uFF01",
  "#olmoubian1": "\u522B\u8DDF\u6211\u8C08\u4EC0\u4E48\u5BF9\u9519\uFF01\u6211\u7684\u7075\u9B42\uFF0C\u5373\u662F\u6211\u7684\u6B63\u4E49\uFF01",
  "#olmoubian2": "\u6211\u8FD9\u628A\u5251\uFF0C\u8BE5\u89C1\u89C1\u8840\u4E86\uFF01",
  "#olmoubian3": "\u65E0\u5929\u65E0\u754C\uFF0C\u6211\u5C31\u662F\u5929\u547D\uFF01",
  "#olmoubian4": "\u81EA\u4ECA\u65E5\u8D77\uFF0C\u6211\u5251\u7531\u6211\u4E0D\u7531\u4EBA\uFF01",
  "#olzhouxi1": "\u4F60\u964D\uFF0C\u4E0D\u964D\uFF0C\u90FD\u5F97\u6B7B\uFF01",
  "#olzhouxi2": "\u6211\u5C31\u50CF\u8FD9\u591C\uFF0C\u7EC8\u5C06\u541E\u566C\u4E00\u5207\uFF01",
  "#dm_simayi:die": "\u54C8\u54C8\u54C8\u54C8\u54C8\u54C8\uFF0C\u5929\u6570\u2026\u2026\u6211\u8FD8\u662F\u8F93\u7ED9\u4E86\u5929\u6570\uFF1F",
  "#rezhuikong_ol_fuhuanghou1": "\u66F9\u8D3C\u4E00\u65E5\u4E0D\u9664\uFF0C\u65E6\u5915\u5982\u4E0D\u7EC8\u65E5\u3002",
  "#rezhuikong_ol_fuhuanghou2": "\u89C1\u8BB8\u7530\u66F9\u7792\u9A96\u4E58\uFF0C\u53EB\u4EBA\u5982\u8292\u5728\u80CC\u3002",
  "#olqiuyuan1": "\u6211\u7236\u4F0F\u5B8C\u5E38\u6709\u6740\u64CD\u4E4B\u5FC3\uFF0C\u4ECA\u5F53\u4FEE\u4E66\u4E00\u5C01\uFF0C\u79D8\u5BC6\u56FE\u4E4B\u3002",
  "#olqiuyuan2": "\u4E2D\u671D\u80FD\u79F0\u5FE0\u4E49\u8005\uFF0C\u83AB\u5F53\u9EC4\u95E8\u7A46\u987A\u3002",
  "#ol_fuhuanghou:die": "\u53EA\u6068\u90AA\u98CE\u4E0D\u9759\uFF0C\u4E0D\u80FD\u6740\u4E86\u8001\u8D3C\u2026\u2026",
  "#olsblunzhan1": "\u6740!\u5C3D\u6B7C\u8D3C\u8D25\u519B\u4E4B\u4F17!",
  "#olsblunzhan2": "\u767D\u9A6C\u516C\u5B59?\u54FC\uFF0C\u4E0D\u8FC7\u543E\u4E00\u5408\u4E4B\u654C!",
  "#olsbjuejue1": "\u51A0\u7EDD\u6CB3\u5317\uFF0C\u5A01\u9707\u5180\u5E7D\uFF0C\u4E00\u52C7\u53EF\u5F53\u4E07\u592B!",
  "#olsbjuejue2": "\u4ECA\u4E11\u5355\u9A91\u72EC\u5F80\uFF0C\u5FC5\u7EDD\u66F9\u519B\u4E4B\u5A01!",
  "#ol_sb_wenchou:die": "\u4F55\u4EBA\u2026\u6740\u543E\u5144\u5F1F\u2026\u2026\u2026",
  "#olsbchoulie1": "\u5339\u592B\u6B3A\u6211\u592A\u751A\uFF0C\u6B64\u4EC7\u4E0D\u6B7B\u4E0D\u4F11\uFF01",
  "#olsbchoulie2": "\u552F\u6709\u90A3\u66F9\u64CD\u9879\u4E0A\u4EBA\u5934\uFF0C\u65B9\u80FD\u89E3\u6211\u5FC3\u5934\u4E4B\u6068\u3002",
  "#olsbzhuijiao1": "\u66F9\u963F\u7792\uFF0C\u8FD9\u6B21\u770B\u4F60\u5F80\u54EA\u91CC\u9003\uFF01",
  "#olsbzhuijiao2": "\u6211\u5012\u8981\u770B\u770B\uFF0C\u4F60\u66F9\u5B5F\u5FB7\u6709\u51E0\u4E2A\u513F\u5B50\uFF01",
  "#ol_sb_zhangxiu:die": "\u6587\u548C\uFF0C\u53EF\u6709\u826F\u8BA1\u6551\u6211\uFF1F",
  "#olsbjinming1": "\u58EB\u4E3E\u4E49\u6216\u4E3E\u5229\uFF0C\u543E\uFF0C\u5F53\u4E3E\u5927\u540D\u8033\uFF01",
  "#olsbjinming2": "\u4EBA\u751F\u767E\u4EE3\uFF0C\u6211\u6B32\u5782\u540D\u4E8E\u9752\u53F2\u3002",
  "#olsbxiaoshi1": "\u80F8\u6709\u6B32\u58D1\uFF0C\u6CF0\u5C71\u96BE\u586B\u3001\u606F\u58E4\u96BE\u63A9\u3002",
  "#olsbxiaoshi2": "\u5B50\u6B32\u5949\u6C5D\u4E4B\u9AA8\u8089\u4E3A\u5BB4\u5426\uFF1F",
  "#olsbyanliang1": "\u6B64\u9152\u9178\u6DA9\uFF0C\u5FEB\u53BB\u53D6\u6211\u7684\u91D1\u6D46\u9152\u6765\u3002",
  "#olsbyanliang2": "\u8BF8\u541B\u4E14\u996E\u6B64\u676F\uFF0C\u5F85\u660E\u65E5\u6C99\u573A\u5EFA\u529F\uFF01",
  "#ol_sb_yuanshu:die": "\u8C0B\u4E8B\u5728\u4EBA\uFF0C\u5948\u4F55\u6210\u4E8B\u4E0D\u5728\u4EBA\u3002",
  "#olguanbian1": "\u4ECA\u65E5\uFF0C\u8001\u592B\u4E5F\u60F3\u5C1D\u5C1D\u8FD9\u9E7F\u8840\u7684\u6ECB\u5473\uFF01",
  "#olguanbian2": "\u8FD9\u6C34\u6405\u7684\u8D8A\u6D51\uFF0C\u8FD9\u9C7C\u4FBF\u8D8A\u597D\u6349\uFF01",
  "#olxiongni1": "\u4E0D\u613F\u505A\u6211\u6BBF\u4E0A\u5BBE\u5BA2\uFF1F\u54FC\u54FC\uFF01\u90A3\u4FBF\u505A\u6211\u5200\u4E0B\u9B3C\uFF01",
  "#olxiongni2": "\u5C14\u7B49\uFF0C\u8981\u8BD5\u8BD5\u6211\u5B9D\u5251\u950B\u5229\u5426\uFF01",
  "#olxiongni3": "\u7687\u5E1D\uFF1F\u54FC\uFF01\u4E0D\u8FC7\u662F\u8001\u592B\u638C\u4E2D\u73A9\u7269\u7F62\u4E86\uFF01",
  "#olxiongni4": "\u4EBA\u5FC3\u9694\u809A\u76AE\uFF0C\u53EA\u6709\u5256\u8179\u89C2\u5FC3\uFF0C\u65B9\u80FD\u8FA8\u5176\u5FE0\u5978\u3002",
  "#olxiongni5": "\u987A\u543E\u610F\u8005\u751F\uFF0C\u9006\u543E\u610F\u8005\u6B7B\uFF01",
  "#olxiongni6": "\u603B\u6709\u4EBA\uFF0C\u4E0D\u613F\u5403\u8FD9\u656C\u9152\uFF0C\u53CD\u53BB\u8BA8\u7F5A\u9152\u5403\uFF01",
  "#olfengshang1": "\u5E72\u4E86\u8FD9\u676F\u9152\uFF0C\u4F60\u4FBF\u662F\u8001\u592B\u751F\u6B7B\u5F1F\u5144\uFF01",
  "#olfengshang2": "\u6765\u6765\u6765\uFF0C\u91D1\u676F\u5171\u6C5D\u996E\uFF0C\u8363\u534E\u5171\u6C5D\u4EAB\uFF01",
  "#olfengshang3": "\u8001\u592B\u8EAB\u767B\u5927\u5B9D\u3001\u4F4D\u5C45\u5C1A\u7236\uFF0C\u4EBA\u4EBA\u7686\u6709\u5C01\u8D4F\uFF01",
  "#olfengshang4": "\u987A\u6211\u610F\u8005\uFF0C\u5F53\u91D1\u7389\u52A0\u8EAB\uFF0C\u4E3A\u4EBA\u4E0A\u4EBA\uFF01",
  "#olfengshang5": "\u6211\u4EE5\u5929\u5730\u4E3A\u9152\u7235\uFF0C\u6C5D\u6B32\u4E0E\u6211\u540C\u9189\u5426\uFF1F",
  "#olfengshang6": "\u6211\u4E0E\u6C5D\u7B49\u5171\u4EAB\u5929\u5730\u7E41\u534E\uFF0C\u5C82\u4E0D\u5FEB\u54C9\uFF01",
  "#olzhibin1": "\u8001\u592B\u4E3A\u8FD9\u5927\u6C49\u6C5F\u5C71\uFF0C\u662F\u64CD\u788E\u4E86\u5FC3\u5450\uFF01",
  "#olzhibin2": "\u8001\u592B\u8A00\u5C3D\u4E8E\u6B64\uFF0C\u54EA\u4E2A\u6562\u8BF4\u534A\u4E2A\u4E0D\u5B57\uFF01",
  "#olzhibin3": "\u4EC0\u4E48\u793C\u5236\u7EB2\u5E38\uFF1F\u6211\u8BF4\u7684\uFF0C\u5C31\u662F\u7EB2\u5E38\uFF01",
  "#olzhibin4": "\u5929\u5927\u5730\u5927\uFF0C\u6211\u8463\u5353\u6700\u5927\uFF01",
  "#olzhibin5": "\u6211\u4E3A\u5929\u4E0B\u8BA1\uFF0C\u5C82\u60DC\u5C0F\u6C11\u54C9\uFF01",
  "#olzhibin6": "\u9189\u5367\u7F8E\u4EBA\u819D\uFF0C\u9192\u638C\u5929\u4E0B\u6743\uFF01",
  "#dcfencheng_ol_sb_dongzhuo1": "\u711A\u57CE\u4E3A\u7130\uFF0C\u7099\u810D\u7292\u4E09\u519B\u3002",
  "#ol_sb_dongzhuo1:die": "\u5173\u4E1C\u9F20\u8F88\uFF0C\u600E\u6562\u5FE4\u9006\u5929\u547D\uFF1F",
  "#ol_sb_dongzhuo2:die": "\u6094\u4E0D\u8BE5\u8E0C\u8E87\u4E0D\u524D\u5450\u2026\u2026",
  "#ol_sb_dongzhuo3:die": "\u5B5F\u5FB7\u4E3E\u5200\uFF0C\u610F\u6B32\u4F55\u4E3A\uFF1F",
  "#oljuece1": "\u6C5D\u4E3A\u5B64\u5BB6\u5BE1\u4EBA\uFF0C\u751F\u6B7B\u81EA\u5F53\u7531\u6211\u3002",
  "#oljuece2": "\u6211\u4EE5\u62F3\u6BB4\u5E1D\uFF0C\u5E1D\u53EF\u6709\u8FD8\u624B\u4E4B\u529B\uFF1F",
  "#olmieji1": "\u559D\u4E86\u8FD9\u676F\u9152\uFF0C\u522B\u518D\u7406\u8FD9\u4E16\u95F4\u4E8B\uFF01",
  "#olmieji2": "\u6211\u6B32\u501F\u965B\u4E0B\u6027\u547D\u4E00\u7528\u3002",
  "#dcfencheng_ol_liru1": "\u613F\u8FD9\u706B\u5149\uFF0C\u7167\u4EAE\u8463\u516C\u897F\u884C\u4E4B\u8DEF\uFF01",
  "#dcfencheng_ol_liru2": "\u8BF8\u516C\u4E14\u770B\uFF0C\u6B64\u706B\u53EF\u620F\u5929\u4E0B\u8BF8\u4FAF\u5426\uFF1F",
  "#ol_liru:die": "\u706B\u7184\u4EBA\u4EA1\uFF0C\u90FD\u7ED3\u675F\u4E86\u3002",
  "#olsbbojue1": "\u5339\u592B\uFF0C\u4ECA\u65E5\u4FBF\u8BA9\u4F60\u5C1D\u5C1D\u6211\u5927\u5200\u4E4B\u5229\uFF01",
  "#olsbbojue2": "\u5B59\u575A\uFF01\u4F60\u82E5\u6709\u80C6\uFF0C\u4FBF\u4E0E\u6211\u4E00\u5BF9\u4E00\uFF01",
  "#olsbyangwei1": "\u672C\u5C06\u519B\u5200\u4E0B\uFF0C\u4E0D\u5206\u5F3A\u5F31\uFF0C\u53EA\u95EE\u751F\u6B7B\uFF01",
  "#olsbyangwei2": "\u654C\u5C06\u4F55\u5728\uFF0C\u901F\u6765\u53D7\u6B7B\uFF01",
  "#ol_sb_huaxiong:die": "\u6211\u5DF2\u8FDE\u6218\u4E09\u573A\uFF0C\u5339\u592B\u80DC\u4E4B\u4E0D\u6B66\u2026\u2026",
  "#olzongxuan1": "\u6613\u5B57\u4ECE\u65E5\u4E0B\u6708\uFF0C\u6B64\u4E43\u81EA\u7136\u4E4B\u7406\u3002",
  "#olzongxuan2": "\u7B14\u8457\u592A\u7384\u5341\u56DB\u5377\uFF0C\u7EE7\u5F80\u5723\u4E4B\u5B66\u3002",
  "#olzhiyan1": "\u5C14\u964D\u864F\uFF0C\u4F55\u6562\u4E0E\u543E\u541B\u9F50\u9A6C\u9996\u4E4E\uFF01",
  "#olzhiyan2": "\u5F53\u95ED\u53CD\u5F00\uFF0C\u5F53\u5F00\u53CD\u95ED\uFF0C\u5339\u592B\u4F55\u6545\u53CD\u590D\uFF1F",
  "#ol_yufan:die": "\u5F7C\u7686\u6B7B\u4EBA\uFF0C\u4F55\u8BED\u795E\u4ED9\uFF1F",
  "#olsbliwen1": "\u4F10\u7AF9\u7B51\u5B66\u5BAB\uFF0C\u5927\u5E87\u5929\u4E0B\u58EB\u5B50\u3002",
  "#olsbliwen2": "\u5B66\u800C\u4E0D\u538C\uFF0C\u8BF2\u4EBA\u4E0D\u5026\uFF0C\u4F55\u6709\u4E8E\u6211\u54C9\u3002",
  "#olsbzhengyi1": "\u4FDD\u7EB3\u820D\u85CF\u8005\uFF0C\u878D\u4E5F\uFF0C\u5F53\u5750\u4E4B\u3002",
  "#olsbzhengyi2": "\u5B50\u66F0\u5F53\u4EC1\u4E0D\u8BA9\uFF0C\u5F53\u4E49\uFF0C\u4EA6\u4E0D\u80FD\u8BA9\u3002",
  "#ol_sb_kongrong:die": "\u4E3A\u7236\u5C06\u53BB\uFF0C\u5B50\u4F55\u4EE5\u4E0D\u8F9E\uFF1F",
  "#olsbhulie1": "\u5339\u592B\u72AF\u6211\uFF0C\u543E\u5FC5\u65A9\u4E4B\uFF01",
  "#olsbhulie2": "\u9F20\u8F88\uFF01\u8FD9\u4E00\u5200\u4E0B\u53BB\u5B9A\u8BA9\u4F60\u770B\u4E0D\u5230\u660E\u5929\u7684\u592A\u9633\u3002",
  "#olsbhulie3": "\u8FD9\u5927\u6C49\uFF0C\u5C31\u662F\u6211\u6C5F\u4E1C\u5B50\u5F1F\u7684\u5929\u4E0B\uFF01",
  "#olsbyipo1": "\u4E71\u81E3\u8D3C\u5B50\uFF0C\u5929\u5730\u4E0D\u5BB9\uFF01",
  "#olsbyipo2": "\u8EAB\u65E2\u6B7B\u516E\u795E\u4EE5\u7075\uFF0C\u9B42\u9B44\u6BC5\u516E\u4E3A\u9B3C\u96C4\uFF01",
  "#olsbyipo3": "\u5E74\u5C11\u675F\u53D1\u4ECE\u7FBD\u6797\uFF0C\u7EB5\u6B7B\u4E0D\u6539\u62A5\u56FD\u5FD7\u3002",
  "#ol_sb_sunjian:die": "\u6C5F\u4E1C\u5B50\u5F1F\u4EEC\uFF0C\u6211\u5148\u8D70\u4E00\u6B65\u4E86\u2026\u2026",
  "#olbuyi1": "\u4ECA\u690D\u6851\u829C\uFF0C\u53EF\u836B\u6765\u8005\u3002",
  "#olbuyi2": "\u8865\u6C14\u51DD\u795E\uFF0C\u767E\u90AA\u4E0D\u4FB5\u3002",
  "#olganlu1": "\u543E\u5BB6\u6709\u5973\uFF0C\u5F53\u62E9\u826F\u5A7F\u3002",
  "#olganlu2": "\u4ECA\u89C1\u7384\u5FB7\uFF0C\u771F\u4F73\u5A7F\u4E5F\u3002",
  "#ol_wuguotai:die": "\u7AD6\u5B50\uFF0C\u4F55\u4EE5\u80DE\u59B9\u4E3A\u9975\u4E4E\uFF1F",
  "#jueqing_ol_zhangchunhua1": "\u60C5\u4E1D\u5982\u96EA\uFF0C\u96BE\u5F53\u6696\u9633\u3002",
  "#jueqing_ol_zhangchunhua2": "\u6709\u60C5\u603B\u88AB\u65E0\u60C5\u8D1F\uFF0C\u7EDD\u60C5\u65B9\u65E0\u8F6F\u808B\u751F\u3002",
  "#shangshi_ol_zhangchunhua1": "\u4F24\u6211\u6700\u6DF1\u7684\uFF0C\u7ADF\u662F\u4F60\u53F8\u9A6C\u61FF\u3002",
  "#shangshi_ol_zhangchunhua2": "\u4E16\u95F4\u5200\u5251\u6570\u4E07\uFF0C\u4F55\u4EE5\u60C5\u5B57\u4F24\u4EBA\uFF1F",
  "#oljianmie1": "\u83AB\u8BF4\u662F\u4F60\uFF0C\u5929\u6F62\u8D35\u80C4\u4EA6\u53EF\u6740\u5F97\uFF01",
  "#oljianmie2": "\u4F60\u6211\u4E0D\u5230\u9EC4\u6CC9\uFF0C\u4E0D\u590D\u76F8\u89C1\uFF01",
  "#ol_zhangchunhua:die": "\u6211\u4E0D\u8D1F\u61FF\uFF0C\u61FF\u8D1F\u6211\u3002",
  "#olchengxiang1": "\u8C01\u77E5\u9053\u79F0\u5927\u8C61\u9700\u8981\u51E0\u6B65\uFF1F",
  "#olchengxiang2": "\u8C61\u867D\u5927\uFF0C\u7136\u53EF\u5E76\u821F\u79F0\u4E4B\u3002",
  "#olrenxin1": "\u5F85\u4E09\u65E5\u4E2D\uFF0C\u7136\u540E\u81EA\u5F52\u3002",
  "#olrenxin2": "\u738B\u8005\u4EC1\u5FC3\uFF0C\u5C1A\u6027\u5584\u4E4B\u672C\u3002",
  "#ol_caochong:die": "\u6027\u6167\u65E9\u592D\uFF0C\u4E3A\u4E4B\u5948\u4F55\uFF1F",
  "#olxuanhuo1": "\u7729\u60D1\u4E4B\u672F\uFF0C\u975E\u4E3A\u8FF7\u60D1\uFF0C\u4E43\u4E3A\u660E\u8FA8\u8D24\u611A\u3002",
  "#olxuanhuo2": "\u4EE5\u7729\u60D1\u8BD5\u4EBA\u5FC3\uFF0C\u4EE5\u771F\u60C5\u5F85\u8D24\u624D\uFF0C\u65B9\u80FD\u5F97\u5929\u4E0B\u3002",
  "#olenyuan1": "\u6069\u91CD\u5982\u5C71\uFF0C\u5FC5\u62A5\u4E4B\u4EE5\u96F7\u9706\u4E4B\u52BF\uFF01",
  "#olenyuan2": "\u6028\u6DF1\u4F3C\u6D77\uFF0C\u5FC5\u8FD8\u4E4B\u4EE5\u70C8\u706B\u4E4B\u6012\uFF01",
  "#ol_fazheng:die": "\u5B5D\u76F4\u4E0D\u5FE0\uFF0C\u4E0D\u80FD\u4F51\u4E3B\u516C\u590D\u6C49\u5BA4\u4E86\u2026\u2026",
  "#olqieting1": "\u597D\u4F60\u4E2A\u5218\u7384\u5FB7\uFF0C\u6562\u574F\u6211\u513F\u5927\u4E8B\u3002",
  "#olqieting2": "\u4E24\u4E2A\u5927\u7537\u4EBA\u7A83\u7A83\u79C1\u8BED\uFF0C\u5B9A\u6CA1\u6709\u597D\u4E8B\u3002",
  "#xianzhou_ol_caifuren1": "\u4ECA\u732E\u5DDE\u4EE5\u964D\uFF0C\u8BF7\u4E1E\u76F8\u5584\u5F85\u6211\u5B64\u513F\u5BE1\u6BCD\u3002",
  "#xianzhou_ol_caifuren2": "\u6211\u513F\u5FD7\u77ED\u624D\u758F\uFF0C\u53EA\u6C42\u65B9\u5BF8\u4E4B\u5730\u5B89\u4EAB\u5BCC\u8D35\u3002",
  "#ol_caifuren:die": "\u8FD9\u54EA\u91CC\u662F\u9752\u5DDE\uFF0C\u5206\u660E\u662F\u9EC4\u6CC9\u2026\u2026",
  "#olsbhongtu1": "\u5F53\u4E0B\u6625\u98CE\u6B63\u597D\uFF0C\u541B\u53EF\u6276\u6447\u800C\u4E0A\u3002",
  "#olsbhongtu2": "\u5F97\u5367\u9F99\u51E4\u96CF\u76F8\u52A9\uFF0C\u4E3B\u516C\u5927\u4E1A\u53EF\u6210\u3002",
  "#olsbhongtu3": "\u6211\u6709\u4E00\u8BA1\uFF0C\u7BA1\u6559\u5218\u748B\u62F1\u624B\u6765\u964D\u3002",
  "#olsbhongtu4": "\u6211\u6709\u4E00\u8BA1\uFF0C\u53EF\u5B9A\u5343\u91CC\u8700\u5DDD\u3002",
  "#olsbhongtu5": "\u6211\u6709\u4E00\u8BA1\uFF0C\u53EF\u4F7F\u4E3B\u516C\u5927\u5C55\u9E3F\u56FE\u3002",
  "#olsbhongtu6": "\u6211\u6709\u4E00\u8BA1\uFF0C\u8BF7\u8BF8\u4F4D\u503E\u8033\u9759\u542C\u3002",
  "#olsbqiwu1": "\u54CE~\u6CA1\u6253\u7740~",
  "#olsbqiwu2": "\u9664\u4E86\u98DE\u6765\u7684\u6697\u7BAD\uFF0C\u65E0\u7269\u53EF\u4F24\u6211\u3002",
  "#olsbqiwu3": "\u51E4\u6816\u68A7\u6850\uFF0C\u4E0D\u4E3A\u866B\u8681\u6240\u4F24\u3002",
  "#olsbqiwu4": "\u65E2\u6709\u51B2\u5929\u4E4B\u5FC3\uFF0C\u4F55\u60E7\u98CE\u971C\u4E4B\u5BD2\u3002",
  "#olsbqiwu5": "\u98DF\u8150\u9F20\u4E4B\u72F8\uFF0C\u5B89\u6562\u89CA\u89CE\u679D\u4E0A\u4E4B\u51E4\uFF1F",
  "#olsbqiwu6": "\u5750\u9AD8\u5904\u89C2\u6708\uFF0C\u8FDC\u866B\u9E23\u4E4B\u6270\u3002",
  "#ol_sb_pangtong1:die": "\u672A\u4E0E\u5B54\u660E\u628A\u9152\u9526\u5B98\u57CE\uFF0C\u6068\u4E5F\uFF0C\u6068\u4E5F\u2026\u2026",
  "#ol_sb_pangtong2:die": "\u5367\u9F99\u51E4\u96CF\uFF0C\u53EA\u53EF\u5F97\u5176\u4E00\u2026\u2026",
  "#ol_sb_pangtong3:die": "\u4E3B\u516C\u5927\u4E1A\u672A\u6210\uFF0C\u7EDF\u5982\u4F55\u7791\u76EE\u2026\u2026",
  "#olsbzhuri1": "\u6548\u9010\u65E5\u4E4B\u5938\u7236\uFF0C\u6000\u5FE0\u5FD7\u800C\u957F\u5B58\u3002",
  "#olsbzhuri2": "\u77E5\u5929\u547D\u800C\u4E0D\u987A\uFF0C\u5C65\u7A77\u9014\u800C\u5F3A\u4E3A\u3002",
  "#olsbranji1": "\u6B64\u8EAB\u4E3A\u85AA\uFF0C\u70AC\u6210\u7070\u4EA6\u662D\u5927\u6C49\u957F\u660E\uFF01",
  "#olsbranji2": "\u7EF4\u4E4B\u4E00\u8154\u9AA8\u8840\uFF0C\u53EF\u9A71\u9A70\u6765\u5317\u9A6C\u5426\uFF1F",
  "#kunfen_ol_sb_jiangwei1": "\u867D\u5343\u4E07\u4EBA\uFF0C\u543E\u5F80\u77E3\uFF01",
  "#zhaxiang_ol_sb_jiangwei1": "\u4EA1\u56FD\u4E4B\u5C06\u59DC\u7EF4\uFF0C\u8BF7\u660E\u516C\u9A71\u9A70\u3002",
  "#ol_sb_jiangwei:die": "\u59DC\u7EF4\u59DC\u7EF4\u2026\u2026\u53C8\u5C06\u4F55\u4E3A\uFF1F",
  "#xuanfeng_re_lingtong1": "\u77ED\u5175\u76F8\u63A5\uFF0C\u8BA9\u654C\u4EBA\u4E22\u76D4\u5F03\u7532\uFF01",
  "#xuanfeng_re_lingtong2": "\u653B\u654C\u4E0D\u5907\uFF0C\u770B\u4ED6\u4EEC\u95FB\u98CE\u800C\u9003\uFF01",
  "#olsbweilin1": "\u6C5D\u7B49\u9F20\u8F88\uFF0C\u5C82\u6562\u4E0E\u67D0\u76F8\u6297\uFF01",
  "#olsbweilin2": "\u4E49\u8944\u5343\u91CC\uFF0C\u5A01\u9707\u534E\u590F\uFF01",
  "#olsbduoshou1": "\u4ECA\u65E5\u4E4B\u654C\uFF0C\u5FC5\u6B7B\u4E8E\u6211\u5200\u4E0B\uFF01",
  "#olsbduoshou2": "\u9752\u9F99\u6240\u5411\uFF0C\u6218\u65E0\u4E0D\u80DC\uFF01",
  "#ol_sb_guanyu:die": "\u7389\u788E\u4E0D\u6539\u767D\uFF0C\u7AF9\u711A\u4E0D\u6BC1\u8282\u2026\u2026",
  "#olsbdulie1": "\u79C9\u540C\u96BE\u5171\u60A3\u4E4B\u4E49\uFF0C\u83AB\u6562\u8F9E\u4E5F\u3002",
  "#olsbdulie2": "\u6148\u8D74\u5E9C\u541B\u4E4B\u6025\uFF0C\u6B7B\u53C8\u4F55\u60E7\u5C14\uFF1F",
  "#olsbdouchan1": "\u6B64\u65F6\u4E0D\u6349\u5B59\u7B56\uFF0C\u66F4\u5F85\u4F55\u65F6\uFF01",
  "#olsbdouchan2": "\u6709\u80C6\u6C14\u8005\uFF0C\u90FD\u968F\u6211\u6765\uFF01",
  "#ol_sb_taishici:die": "\u4EBA\u751F\u5F97\u9047\u77E5\u5DF1\uFF0C\u6B7B\u53C8\u4F55\u61BE\u2026\u2026",
  "#olsbhetao1": "\u5408\u8BF8\u4FAF\u4E4B\u7FA4\u529B\uFF0C\u6276\u5927\u6C49\u4E4B\u5C06\u503E\u3002",
  "#olsbhetao2": "\u731B\u864E\u5578\u4E8E\u5C71\u91CE\uFF0C\u7FA4\u58EB\u6267\u6208\u76F8\u5F85\u3002",
  "#olsbhetao3": "\u5408\u5175\u8BA8\u8D3C\uFF0C\u5176\u5229\u65AD\u91D1\uFF01",
  "#olsbhetao4": "\u4F17\u5C06\u4E00\u5FC3\uFF0C\u6218\u65E0\u4E0D\u80DC\uFF01",
  "#olsbhetao5": "\u79E3\u9A6C\u5389\u5175\uFF0C\u4ECA\u4E43\u62A5\u56FD\u4E4B\u65F6\uFF01",
  "#olsbhetao6": "\u9F50\u5FC3\u534F\u529B\uFF0C\u7F14\u4E09\u9020\u5927\u6C49\u4E4B\u4E3E\uFF01",
  "#olsbshenli1": "\u6CA7\u6D77\u4E4B\u6C34\u96BE\u8986\uFF0C\u5C06\u503E\u4E4B\u53A6\u96BE\u6276\u3002",
  "#olsbshenli2": "\u8BF8\u541B\u5FC3\u6000\u82DF\u4E14\uFF0C\u5B89\u80FD\u5E76\u529B\u897F\u5411\uFF1F",
  "#olsbshenli3": "\u8054\u519B\u79BB\u5FC3\uFF0C\u5404\u9010\u5176\u5229\u3002",
  "#olsbshenli4": "\u4EC0\u4E48\u56FD\u6069\u5927\u4E49\uFF0C\u4E0D\u8FC7\u853D\u5C65\u800C\u5DF2\uFF01",
  "#olsbshenli5": "\u672C\u76DF\u4E3B\u7684\u8BDD\uFF0C\u4F60\u662F\u542C\u8FD8\u662F\u4E0D\u542C\uFF1F",
  "#olsbshenli6": "\u5C14\u7B49\u7686\u4E3A\u5899\u5934\u8349\uFF0C\u968F\u98CE\u800C\u6446\u3002",
  "#olsbyufeng1": "\u68A6\u795E\u4EBA\u6388\u5251\uFF0C\u6000\u795E\u5175\u6D4E\u4E16\u3002",
  "#olsbyufeng2": "\u54FC\uFF01\u6211\u5251\u4E5F\u672A\u5C1D\u4E0D\u5229\uFF01",
  "#olsbyufeng3": "\u58EB\u8005\uFF0C\u600E\u53EF\u5F92\u624B\u800C\u6218\uFF01",
  "#olsbshishou1": "\u4ECA\u6267\u725B\u8033\uFF0C\u5F53\u4E3A\u5929\u4E0B\u4E4B\u5148\u3002",
  "#olsbshishou2": "\u58EB\u8005\u4E0D\u5F92\u624B\u800C\u6218\uFF0C\u51B5\u5176\u9996\u4E4E\u3002",
  "#olsbshishou3": "\u543E\u5C45\u7FA4\u58EB\u4E4B\u9996\uFF0C\u53EF\u914D\u5251\u5C65\u5426\uFF1F",
  "#olsbshishou4": "\u5251\u6765\uFF01",
  "#olsbshishou5": "\u4ECA\u79C9\u4E03\u5C3A\u4E4B\u8EAF\uFF0C\u4E0D\u8D1F\u4E09\u5C3A\u4E4B\u5251\uFF01",
  "#olsbshishou6": "\u62D4\u5251\u56DB\u987E\uFF0C\u8BF8\u4F4D\u8BC6\u5F97\u6211\u8881\u672C\u521D\uFF1F",
  "#ol_sb_yuanshao1:die": "\u4F17\u4EBA\u5408\u800C\u65E0\u529B\uFF0C\u5F92\u8D1F\u5927\u4E49\u4E5F\u2026\u2026",
  "#ol_sb_yuanshao2:die": "\u8881\u6C0F\u51CB\u96F6\uFF0C\u7686\u6211\u4E00\u4EBA\u4E4B\u7F6A\u2026\u2026",
  "#olsbbingcai1": "\u4E3E\u6848\u5E76\u80A9\uFF0C\u826F\u7F18\u5929\u5B9A\u3002",
  "#olsbbingcai2": "\u613F\u5F97\u4E00\u5FC3\u4EBA\uFF0C\u767D\u9996\u4E0D\u76F8\u79BB\u3002",
  "#olsblixian1": "\u67F4\u7C73\u6CB9\u76D0\u4E5F\u662F\u5BB6\u56FD\u5927\u4E8B\uFF0C\u9A6C\u864E\u4E0D\u5F97\u3002",
  "#olsblixian2": "\u519B\u5E08\u5927\u4EBA\uFF0C\u59BE\u8EAB\u8FD9\u6B65\u68CB\u8D70\u5F97\u5982\u4F55\uFF1F",
  "#ol_sb_huangyueying:die": "\u4E94\u4E08\u539F\u4E0A\u5BD2\u98CE\u8D77\uFF0C\u4ECE\u6B64\u4E0D\u89C1\u591C\u5F52\u4EBA\u3002",
  "#olsbzhitian1": "\u5929\u706B\u718A\u718A\uFF0C\u518D\u5174\u708E\u6C49\u56FD\u795A\u3002",
  "#olsbzhitian2": "\u5730\u706B\u6114\u6114\uFF0C\u71CE\u5C3D\u4E0D\u81E3\u4E4B\u8D3C\u3002",
  "#olsbwujing1": "\u5929\u5730\u534F\u529B\uFF0C\u6B62\u6208\u4E3A\u6B66\uFF0C\u4E5D\u9F0E\u5408\u5F52\u51E4\u4E91\u53F0\u3002",
  "#olsbwujing2": "\u738B\u5E08\u5317\u5B9A\uFF0C\u5C71\u6CB3\u91CD\u6574\uFF0C\u4E07\u6C11\u4E89\u8FCE\u6C49\u5BB6\u6765\u3002",
  "#olsbzhijue1": "\u4F9D\u5929\u65F6\uFF0C\u5C45\u5730\u5229\uFF0C\u6B64\u8BA1\u5F53\u5174\u4EBA\u548C\u3002",
  "#olsbzhijue2": "\u77E5\u5929\u610F\uFF0C\u80DC\u4EBA\u8C0B\uFF0C\u6B64\u6218\u5B9A\u8FD8\u65E7\u90FD\u3002",
  "#olsbzhijue3": "\u6447\u6B64\u7FBD\u6247\uFF0C\u7ACB\u5524\u4E1C\u98CE\u3002",
  "#olsbzhijue4": "\u4EAE\u7D20\u4EE5\u8C0B\u5236\u4EBA\uFF0C\u5C82\u4E3A\u4EBA\u8C0B\u6240\u5236\uFF1F",
  "#olsbzhijue5": "\u5929\u4E0B\u4E8B\u5C06\u4E86\uFF0C\u529F\u6210\u8FD8\u505A\u9647\u4EA9\u6C11\u3002",
  "#ol_sb_zhugeliang:die": "\u4ECA\u8D25\u4E43\u8BA1\u62D9\uFF0C\u975E\u5929\u4E0D\u60DC\u6C49\u3002",
  "#olsblucun1": "\u6C49\u5BB6\u957F\u57CE\uFF1F\u8001\u7CCA\u6D82\uFF0C\u8FD9\u6BBF\u4E0A\u54EA\u6765\u7684\u4EC0\u4E48\u957F\u57CE\uFF01",
  "#olsblucun2": "\u5165\u7269\u8005\u8865\u5B98\uFF0C\u51FA\u8D27\u8005\u7F6A\u9664\uFF0C\u54B1\u5BB6\u5411\u6765\u516C\u6B63\u3002",
  "#olsblucun3": "\u9970\u8C82\u5E26\u7389\uFF0C\u914D\u7EF6\u6000\u91D1\uFF0C\u4ECA\u65E5\u4E4B\u8D35\u7686\u8D56\u5E1D\u6069\u3002",
  "#olsblucun4": "\u624B\u63E1\u738B\u7235\uFF0C\u53E3\u542B\u5929\u5BAA\uFF0C\u4ECA\u975E\u590D\u5EF7\u5DF7\u5C0F\u5BA6\u3002",
  "#olsblucun5": "\u5934\u6234\u8FDB\u8D24\uFF0C\u8170\u4F69\u7EF6\u5E26\uFF0C\u54C8\u54C8\uFF0C\u597D\u4E00\u4E2A\u72D7\u5B98\uFF01",
  "#olsblucun6": "\u5567\u5567\u5567\uFF0C\u767E\u91CC\u595A\u624D\u503C\u4E94\u5F20\u7F8A\u76AE\uFF0C\u6C5D\u8FD9\u5EB8\u5974\u8981\u4EC0\u4E48\u94B1\uFF1F",
  "#olsbtuisheng1": "\u965B\u4E0B\u660E\u9274\uFF0C\u6B64\u738B\u4FAF\u6240\u4E3A\uFF0C\u543E\u7B49\u5B9E\u4E0D\u77E5\u3002",
  "#olsbtuisheng2": "\u5BAB\u5185\u6C61\u79FD\uFF1F\u6562\u95EE\u516C\u537F\u4EE5\u4E0B\u5FE0\u6E05\u8005\u4E3A\u8C01\uFF1F",
  "#olsbtuisheng3": "\u5978\u81E3\u80C1\u56FD\uFF0C\u5F53\u4F0F\u5176\u7F6A\uFF0C\u6211\u7B49\u5171\u56FE\u4E4B\u3002",
  "#olsbtuisheng4": "\u524D\u513F\u4E2A\u5949\u4F8D\u6211\u7B49\u7684\u5974\u624D\uFF0C\u4ECA\u513F\u5C31\u60F3\u8981\u53CD\u4E3B\u5417\uFF1F",
  "#olsbtuisheng5": "\u6211\u7B49\u613F\u5C3D\u732E\u5BB6\u8D22\uFF0C\u552F\u4E5E\u592A\u540E\u601C\u60AF\u3002",
  "#olsbtuisheng6": "\u4F17\u5E38\u4F8D\u5982\u7F1A\u8C55\u5F85\u5BB0\uFF0C\u60DF\u5F85\u5927\u5C06\u519B\u2026\u2026\u524D\u6765\u3002",
  "#ol_sb_zhangrang1:die": "\u5C14\u4EE5\u6B64\u59CB\uFF0C\u5FC5\u4EE5\u6B64\u7EC8\u3002",
  "#ol_sb_zhangrang2:die": "\u5929\u4E0B\u6126\u6126\uFF0C\u975E\u72EC\u6211\u7F6A\u3002",
  "#ol_sb_zhangrang3:die": "\u6211\u7B49\u867D\u6B7B\uFF0C\u5374\u4E5F\u4EAB\u5C3D\u8FD9\u5BCC\u8D35\u8363\u534E\uFF01",
  "#olsibing1": "\u94B2\u9F13\u9E23\uFF0C\u5C71\u6CB3\u52A8\u3002\u8001\u592B\u5B9A\u4E3A\u5929\u5B50\u8361\u5E73\u9006\u4E71\u3002",
  "#olsibing2": "\u7B51\u56F4\u51FF\u5811\u5408\u800C\u4E0D\u653B\uFF0C\u5F85\u4EE5\u65F6\u65E5\u8D3C\u81EA\u751F\u53D8\u3002",
  "#olliance1": "\u6301\u519B\u5408\u52BF\uFF0C\u8D3C\u805A\u800C\u4E0D\u51FA\uFF0C\u54FC\uFF0C\u60DF\u9669\u52BF\u53EF\u56FE\u3002",
  "#olliance2": "\u65E5\u6666\u6708\u89C1\uFF0C\u6B64\u519B\u653F\u7F13\u7B56\uFF0C\u975E\u8C28\u7565\u80FD\u5B89\u3002",
  "#ol_sb_yl_luzhi:die": "\u6614\u536B\u970D\u706D\u5308\u5974\u5C1A\u4E0D\u7B51\u4EAC\u89C2\uFF0C\u51B5\u4E4E\u6C49\u5BB6\u5B50\u6C11\uFF1F",
  "#olqianxi1": "\u85CF\u950B\u5F11\u8840\u5934\u4E0A\u5200\uFF0C\u987B\u81FE\u5251\u5F71\u65A9\u9E92\u9E9F\uFF01",
  "#olqianxi2": "\u957F\u53F2\u4E3A\u5176\u5916\uFF0C\u4F59\u6697\u4E3A\u5176\u5185\uFF0C\u9B4F\u5EF6\u8DB3\u5B9A\uFF01",
  "#ol_madai:die": "\u6587\u2026\u6587\u957F\uFF0C\u541B\u4F55\u5140\u81EA\u56DE\u5934\uFF1F"
};
const characterSort = {
  extra_ol: ["shen_dianwei", "ol_zhangliao", "shen_caopi", "shen_zhenji", "shen_sunquan", "junk_zhangjiao", "ol_shen_huangzhong"],
  onlyOL_yijiang1: ["ol_zhangchunhua", "ol_lingtong", "ol_gaoshun", "ol_fazheng", "ol_wuguotai", "ol_caozhi", "ol_re_yujin"],
  onlyOL_yijiang2: ["ol_zhonghui", "ol_liaohua", "ol_caozhang", "ol_chengpu", "ol_wangyi", "ol_liubiao", "ol_guanzhang", "ol_madai", "ol_bulianshi"],
  onlyOL_yijiang3: ["ol_jianyong", "ol_guohuai", "ol_fuhuanghou", "ol_yufan", "ol_liru", "ol_caochong", "ol_guanping", "ol_liufeng"],
  onlyOL_yijiang4: ["ol_zhangsong", "ol_caifuren", "ol_sunluban"],
  onlyOL_yijiang5: ["ol_xiahoushi", "ol_sunxiu", "ol_quancong", "ol_caoxiu"],
  onlyOL_yijiang6: ["ol_guohuanghou"],
  onlyOL_yijiang7: ["ol_caojie", "ol_re_xinxianying"],
  onlyOL_ol_jsrg: ["ol_jsrg_zhanghe", "ol_jsrg_zhaoyun", "ol_jsrg_liuhong", "ol_jsrg_zhangliao", "ol_jsrg_zhujun", "ol_jsrg_sunjian"],
  onlyOL_sb_mouding: ["ol_sb_lusu", "ol_sb_zhugeliang", "ol_sb_jiangwei", "ol_sb_pangtong", "ol_sb_jiaxu", "ol_sb_guojia"],
  onlyOL_sb_wudong: ["ol_sb_zhaoyun", "ol_sb_zhangfei", "ol_sb_guanyu", "ol_sb_dongzhuo"],
  onlyOL_sb_fenwu: ["ol_sb_gongsunzan", "ol_sb_zhangxiu", "ol_sb_dengai", "ol_sb_taishici", "ol_sb_yuanshao", "ol_sb_sunjian", "ol_sb_huaxiong", "ol_sb_wenchou"],
  onlyOL_sb_shiren: ["ol_sb_kongrong", "ol_sb_yl_luzhi"],
  onlyOL_sb_daquan: ["ol_sb_dongzhao", "ol_sb_xuyou", "ol_sb_jushou", "ol_sb_yuanshu", "ol_sb_zhangrang"],
  onlyOL_sb_jichu: ["ol_sb_chengyu", "ol_sb_xizhicai"],
  onlyOL_sb_huahao: ["ol_sb_xiaoqiao", "ol_sb_huangyueying", "ol_sb_zhurong"],
  onlyOL_demonized: ["dm_simayi", "dm_diaochan", "dm_lvbu", "dm_sunquan", "dm_caocao", "dm_zhangfei"],
  onlyOL_waitingforsort: []
};
const characterSortTranslate = {
  onlyOL_yijiang1: "OL\u4E13\u5C5E\xB7\u5C061",
  onlyOL_yijiang2: "OL\u4E13\u5C5E\xB7\u5C062",
  onlyOL_yijiang3: "OL\u4E13\u5C5E\xB7\u5C063",
  onlyOL_yijiang4: "OL\u4E13\u5C5E\xB7\u5C064",
  onlyOL_yijiang5: "OL\u4E13\u5C5E\xB7\u5C065",
  onlyOL_yijiang6: "OL\u4E13\u5C5E\xB7\u539F6",
  onlyOL_yijiang7: "OL\u4E13\u5C5E\xB7\u539F7",
  onlyOL_ol_jsrg: "\u95EA\u8000\u661F\u6CB3\xB7\u6C5F\u5C71\u5982\u6545",
  onlyOL_sb_mouding: "\u4E0A\u5175\u4F10\u8C0B\xB7\u8C0B\u5B9A\u5929\u4E0B",
  onlyOL_sb_wudong: "\u4E0A\u5175\u4F10\u8C0B\xB7\u6B66\u52A8\u4E7E\u5764",
  onlyOL_sb_fenwu: "\u4E0A\u5175\u4F10\u8C0B\xB7\u594B\u52C7\u626C\u5A01",
  onlyOL_sb_shiren: "\u4E0A\u5175\u4F10\u8C0B\xB7\u65BD\u4EC1\u5E03\u5FB7",
  onlyOL_sb_daquan: "\u4E0A\u5175\u4F10\u8C0B\xB7\u8FBE\u6743\u901A\u53D8",
  onlyOL_sb_jichu: "\u4E0A\u5175\u4F10\u8C0B\xB7\u8BA1\u51FA\u4E07\u5168",
  onlyOL_sb_huahao: "\u4E0A\u5175\u4F10\u8C0B\xB7\u82B1\u597D\u6708\u5706",
  onlyOL_demonized: "OL\xB7\u9B54",
  onlyOL_waitingforsort: "\u7B49\u5F85\u5206\u5305",
  extra_ol: "\u795E\u5C06\u5F02\u6784\xB7OL"
};
game.import("character", function() {
  return {
    name: "onlyOL",
    connect: true,
    character: { ...characters },
    characterSort: {
      onlyOL: characterSort
    },
    characterFilter: { ...characterFilters },
    characterTitle: { ...characterTitles },
    dynamicTranslate: { ...dynamicTranslates },
    characterIntro: { ...characterIntro },
    characterSubstitute: {
      ol_sb_yuanshao: [["ol_sb_yuanshao_shadow", ["die:ol_sb_yuanshao"]]],
      ol_sb_dongzhuo: [
        ["ol_sb_dongzhuo_shadow1", ["die:ol_sb_dongzhuo", "tempname:ol_sb_dongzhuo"]],
        ["ol_sb_dongzhuo_shadow2", ["die:ol_sb_dongzhuo", "tempname:ol_sb_dongzhuo"]]
      ],
      ol_sb_zhangrang: [["ol_sb_zhangrang_shadow", ["die:ol_sb_zhangrang"]]]
    },
    card: { ...cards },
    skill: { ...skills },
    translate: { ...translates, ...voices, ...characterSortTranslate },
    pinyins: { ...pinyins }
  };
});
