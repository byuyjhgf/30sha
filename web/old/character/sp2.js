import { lib, get, game, _status, ui } from "noname";
const characters = {
  star_zhugejin: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["starzunjian", "starhongya"]
  },
  caobao: {
    sex: "male",
    group: "qun",
    hp: 4,
    maxHp: 5,
    skills: ["yanjiu", "poyin"]
  },
  star_zhangsong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["starxisong", "starfanglang"]
  },
  star_zhanghe: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["starjunxi", "starjixian"]
  },
  dc_yanxiang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcyuzheng", "dcyxsuishi"]
  },
  cuilie: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dczijue", "dcchibi"]
  },
  star_jiangwan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["starzhenting", "starchiguo"]
  },
  star_taishici: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["starchongwei", "starchongzu"]
  },
  star_zhangrang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["starduhai", "starlingse"]
  },
  star_wenchou: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["starlianzhan", "starweiming"]
  },
  star_yanliang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["starjizhan", "starcuxia"]
  },
  star_dingfeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["stardangchen", "starjianyu"]
  },
  star_fazheng: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["starzhiji", "staranji"]
  },
  matie: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["twodcspzhuiji", "dcquxian"]
  },
  hansong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcyinbi", "dcshuaiyan"]
  },
  chezhou: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dcshefu", "dcpigua"]
  },
  star_xunyu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["staranshu", "starkuangzuo"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  star_zhangzhao: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["starzhongyan", "starjinglun"]
  },
  star_sunjian: {
    sex: "male",
    group: "qun",
    hp: 4,
    maxHp: 5,
    skills: ["starruijun", "stargangyi"]
  },
  star_xiahouba: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["starweigu", "starjuefa"],
    names: "\u590F\u4FAF|\u9738"
  },
  liqueguosi: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xiongsuan"],
    names: "\u674E|\u5095-\u90ED|\u6C5C"
  },
  star_zhangchunhua: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["starliangyan", "starminghui"]
  },
  star_yuanshao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["starxiaoyan", "starzongshi", "starjiaowang", "staraoshi"],
    isZhugong: true
  },
  star_dongzhuo: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["starweilin", "starzhangrong", "starhaoshou"],
    isZhugong: true
  },
  star_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["starcanxi", "starpizhi", "starzhonggu"],
    isZhugong: true
  },
  star_caoren: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["starsujun", "starlifeng"]
  },
  star_sunshangxiang: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["starsaying", "starjiaohao"]
  },
  dc_jikang: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["new_qingxian", "dcjuexiang"],
    dieAudios: ["jikang"]
  },
  dc_jsp_guanyu: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["new_rewusheng", "dcdanji"],
    dieAudios: ["jsp_guanyu"],
    tempname: ["jsp_guanyu"]
  },
  dc_mengda: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dclibang", "dcwujie"]
  },
  gu\u0101nning: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dcxiuwen", "longsong"]
  },
  sunhuan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["dcniji"]
  },
  sunlang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dctingxian", "dcbenshi"]
  },
  shiyi: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["dccuichuan", "dczhengxu"]
  },
  dc_hujinding: {
    sex: "female",
    group: "shu",
    hp: 3,
    maxHp: 6,
    skills: ["dcdeshi", "dcwuyuan", "huaizi"]
  },
  liyixiejing: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["dcdouzhen"],
    names: "\u674E|\u5F02-\u8C22|\u65CC"
  },
  mushun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcjinjian", "dcshizhao"]
  },
  dc_zhaoy\u01CEn: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dcfuning", "dcbingji"]
  },
  wangwei: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcruizhan", "dcshilie"]
  },
  dc_huban: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dcchongyi"]
  },
  niufu: {
    sex: "male",
    group: "qun",
    hp: 4,
    maxHp: 7,
    skills: ["dcxiaoxi", "xiongrao"]
  },
  bianxi: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dunxi"]
  },
  fengfang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcditing", "dcbihuo"]
  },
  qinyilu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["piaoping", "tuoxian", "zhuili"]
  },
  yanrou: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["choutao", "xiangshu"]
  },
  dc_zhuling: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dczhanyi"]
  },
  licaiwei: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["yijiao", "qibie"],
    groupBorder: "wei"
  },
  yanfuren: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["channi", "nifu"],
    names: "\u4E25|null"
  },
  haomeng: {
    sex: "male",
    group: "qun",
    hp: 7,
    skills: ["xiongmang"]
  },
  re_pangdegong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["heqia", "yinyi"]
  },
  hanmeng: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jieliang", "quanjiu"]
  },
  xinping: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["fuyuan", "zhongjie", "yongdi"]
  },
  zhangning: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["tianze", "difa"]
  },
  tongyuan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["chaofeng", "chuanshu"]
  },
  sp_mifangfushiren: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["fengshi"],
    names: "\u7CDC|\u82B3-\u5085|\u58EB\u4EC1"
  },
  re_nanhualaoxian: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["gongxiu", "jinghe"],
    names: "\u5E84|\u5468"
  },
  dufuren: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["yise", "shunshi"],
    names: "\u675C|null"
  },
  caoanmin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xianwei"]
  },
  re_zoushi: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["rehuoshui", "reqingcheng"],
    names: "\u90B9|null",
    dieAudios: ["zoushi"]
  },
  qiuliju: {
    sex: "male",
    group: "qun",
    hp: 4,
    maxHp: 6,
    skills: ["koulve", "qljsuiren"],
    names: "null|null"
  },
  re_hucheer: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["redaoji", "fuzhong"]
  },
  re_dongcheng: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xuezhao"]
  },
  tangji: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["kangge", "jielie"],
    names: "\u5510|null"
  },
  zhangheng: {
    sex: "male",
    group: "qun",
    hp: 8,
    skills: ["dangzai", "liangjue"]
  },
  duanwei: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["junklangmie"]
  },
  re_niujin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["recuorui", "reliewei"]
  },
  zhangmiao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mouni", "zongfan"]
  },
  liangxing: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["lulve", "lxzhuixi"]
  },
  caosong: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["cslilu", "csyizheng"]
  },
  re_taoqian: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["zhaohuo", "reyixiang", "reyirang"]
  },
  zhaozhong: {
    sex: "male",
    group: "qun",
    hp: 6,
    skills: ["yangzhong", "huangkong"]
  },
  hanfu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["hfjieying", "weipo"],
    clans: ["\u988D\u5DDD\u97E9\u6C0F"]
  },
  re_quyi: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["refuqi", "jiaozi"],
    dieAudios: ["quyi"]
  },
  dongxie: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["dcjiaoxia", "dchumei"]
  },
  wangrong: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["minsi", "jijing", "zhuide"]
  },
  ol_dingyuan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["cixiao", "xianshuai"]
  },
  re_hejin: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spmouzhu", "spyanhuo"],
    dieAudios: ["hejin"]
  },
  re_hansui: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spniluan", "spweiwu"],
    dieAudios: ["hansui"]
  },
  liuhong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["yujue", "tuxing"]
  },
  zhujun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["gongjian", "kuimang"]
  },
  re_maliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["rexiemu", "heli"]
  },
  caobuxing: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["moying", "juanhui"]
  },
  lijue: {
    sex: "male",
    group: "qun",
    hp: 4,
    maxHp: 6,
    skills: ["xinfu_langxi", "xinfu_yisuan"]
  },
  zhangji: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinfu_lveming", "xinfu_tunjun"]
  },
  fanchou: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinxingluan"]
  },
  guosi: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinfu_tanbei", "xinfu_sidao"]
  },
  lvkai: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xinfu_tunan", "xinfu_bijing"]
  },
  zhanggong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xinfu_zhenxing", "xinfu_qianxin"]
  },
  weiwenzhugezhi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xinfu_fuhai"],
    names: "\u536B|\u6E29-\u8BF8\u845B|\u76F4"
  },
  beimihu: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["zongkui", "guju", "baijia"],
    names: "null|null"
  },
  sp_liuqi: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["rewenji", "sptunjiang"]
  },
  xf_tangzi: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xinfu_xingzhao"]
  },
  xf_huangquan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xinfu_dianhu", "xinfu_jianji"]
  },
  xf_sufei: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xinfu_lianpian"]
  },
  xushao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["pingjian"]
  },
  xinpi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xpchijie", "yinju"]
  },
  lisu: {
    sex: "male",
    group: "qun",
    hp: 2,
    skills: ["lslixun", "lskuizhu"]
  },
  zhangwen: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["songshu", "sibian"]
  },
  mangyachang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spjiedao"],
    names: "null|null"
  },
  xugong: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["biaozhao", "yechou"]
  },
  zhangchangpu: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["yanjiao", "xingshen"]
  },
  gaolan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xiying"]
  },
  sp_shenpei: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["gangzhi", "beizhan"]
  },
  xunchen: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["fenglve", "mouzhi"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  sp_zhanghe: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["yuanlve"]
  },
  sp_xuyou: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["spshicai", "spfushi"]
  },
  chunyuqiong: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["cangchu", "sushou", "liangying"],
    names: "\u6DF3\u4E8E|\u743C"
  },
  lvkuanglvxiang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["liehou", "qigong"],
    names: "\u5415|\u65F7-\u5415|\u7FD4"
  },
  duji: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xinfu_andong", "xinfu_yingshi"]
  },
  liuyao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinfu_kannan", "twniju"],
    isZhugong: true
  },
  lvdai: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xinfu_qinguo"]
  },
  sp_taishici: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinfu_jixu"],
    names: "\u592A\u53F2|\u6148"
  },
  re_zhangliang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinfu_jijun", "xinfu_fangtong"]
  }
};
const cards = {};
const pinyins = {};
const skills = {
  //星诸葛瑾
  starzunjian: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasDiscardableCards(player, "h", (card) => !player.getStorage("starzunjian_used").includes(get.suit(card)));
    },
    filterCard(card, player) {
      if (player.getStorage("starzunjian_used").includes(get.suit(card))) {
        return false;
      }
      if (!lib.filter.cardDiscardable(card, player, "starzunjian")) {
        return false;
      }
      if (ui.selected.cards.length) {
        return get.suit(card) === get.suit(ui.selected.cards[0]);
      }
      return true;
    },
    selectCard() {
      var _a;
      if ((_a = ui.selected.cards) == null ? void 0 : _a.length) {
        return -1;
      }
      return 1;
    },
    position: "h",
    filterTarget: true,
    check(card) {
      return 8 - get.value(card);
    },
    async content(event, trigger, player) {
      const cards2 = event.cards;
      const target = event.target;
      player.addTempSkill(event.name + "_used");
      player.markAuto(event.name + "_used", [get.suit(cards2[0])]);
      const num = lib.suit.slice().removeArray(player.getCards("h").map((card) => get.suit(card))).length;
      if (num > 0) {
        await target.draw({ num });
      }
      if (target.isMaxHandcard(true) && target != player) {
        await target.chooseToGive({ target: player, selectCard: [1, 2], position: "h", prompt: `\u5C0A\u8C0F\uFF1A\u4F60\u53EF\u4EE5\u4EA4\u7ED9${get.translation(player)}\u81F3\u591A\u4E24\u5F20\u624B\u724C` });
      }
      if (target.isMinHp(true) && target.isDamaged()) {
        const result = await player.chooseBool({
          prompt: `\u5C0A\u8C0F\uFF1A\u662F\u5426\u4EE4${get.translation(target)}\u56DE\u590D\u4E00\u70B9\u4F53\u529B`,
          ai() {
            const { player: player2, target: target2 } = get.event();
            if (get.attitude(player2, target2) > 0) {
              return 1;
            }
            return 0;
          }
        }).set("target", target).forResult();
        if (result == null ? void 0 : result.bool) {
          await target.recover();
        }
      }
    },
    ai: {
      order: 0.01,
      result: {
        player: 1,
        target(player, target) {
          if (target.hasSkillTag("nogain")) {
            return 0;
          }
          if (get.attitude(player, target) < 0) {
            return 0;
          }
          return target.countCards("h") * Math.max(1, target.getDamagedHp());
        }
      }
    },
    subSkill: { used: { charlotte: true, onremove: true, intro: { content: "\u672C\u56DE\u5408\u5DF2\u5F03\u7F6E\u82B1\u8272\uFF1A$" } } }
  },
  starhongya: {
    audio: 2,
    trigger: { target: "useCardToTarget" },
    filter(event, player) {
      return player.hasCards("h") && player != event.player && typeof get.number(event.card) == "number";
    },
    usable: 2,
    async cost(event, trigger, player) {
      const num = get.number(trigger.card);
      event.result = await player.chooseCard({
        prompt: get.prompt(event.skill),
        prompt2: `\u91CD\u94F8\u4E00\u5F20\u70B9\u6570\u6BD4${num}\u66F4\u5927\u7684\u624B\u724C\u4EE4${get.translation(trigger.card)}\u5BF9\u4F60\u65E0\u6548`,
        filterCard(card, player2) {
          if (!lib.filter.cardRecastable(card, player2)) {
            return false;
          }
          return get.number(card) > get.event().num;
        },
        ai(card) {
          const { player: player2, target, cardx } = get.event();
          if (get.effect(player2, cardx, target, player2) <= 0) {
            return 114514 - get.value(card);
          }
          return 0;
        }
      }).set("num", num).set("target", trigger.player).set("cardx", trigger.card).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      trigger.getParent().excluded.add(player);
      const num = lib.suit.slice().removeArray(player.getCards("h").map((card) => get.suit(card))).length;
      const num1 = get.number(cards2[0]), num2 = Math.max(0, ...player.getCards("h").map((card) => get.number(card)));
      await player.recast(cards2);
      if (num1 >= num2 && num > 0) {
        await player.draw({ num });
      }
    }
  },
  //曹豹
  yanjiu: {
    audio: 2,
    forced: true,
    trigger: { global: "roundEnd" },
    getNum(player) {
      return player.countRoundHistory("useCard", (evt) => evt.card.name == "jiu");
    },
    async content(event, trigger, player) {
      const num = get.info(event.name).getNum(player);
      if (num > 0) {
        await player.loseHp(num);
        if (game.hasPlayer((current) => current != player)) {
          const result = await player.chooseTarget(lib.filter.notMe, "\u8BF7\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5176\u4E0B\u6B21\u53D7\u5230\u3010\u6740\u3011\u7684\u4F24\u5BB3+1", true).set("ai", (target) => {
            const player2 = get.player();
            return -get.attitude(player2, target);
          }).forResult();
          if (result == null ? void 0 : result.bool) {
            const target = result.targets[0];
            player.line(target);
            target.addSkill(event.name + "_effect");
            target.addMark(event.name + "_effect", 1, false);
          }
        }
      } else {
        await player.recover();
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { player: "damageBegin3" },
        filter(event, player) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) == "sha";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        intro: { content: "\u4E0B\u6B21\u53D7\u5230\u3010\u6740\u3011\u7684\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+#" }
      }
    }
  },
  poyin: {
    audio: 2,
    forced: true,
    trigger: { player: "phaseBegin" },
    async content(event, trigger, player) {
      var _a;
      let result = await player.draw({ num: player.maxHp }).forResult();
      if (get.itemtype(result == null ? void 0 : result.cards) != "cards") {
        return;
      }
      const list = [player.getDamagedHp(), player.getHp()].sort((a, b) => a - b);
      const hs = player.getCards("h", (card) => result.cards.includes(card));
      if (hs.length <= list[1]) {
        result = { bool: true, cards: hs };
      } else {
        result = await player.chooseCard({
          prompt: `\u8FEB\u996E\uFF1A\u9009\u62E9\u5176\u4E2D${get.cnNumber(list[0])}\u5F20\u6216${get.cnNumber(list[1])}\u5F20\u724C\u89C6\u4E3A\u3010\u9152\u3011`,
          forced: true,
          position: "h",
          selectCard: list,
          filterCard(card, player2) {
            var _a2;
            return (_a2 = get.event().cards) == null ? void 0 : _a2.includes(card);
          },
          filterOk() {
            var _a2;
            return get.event().list.includes((_a2 = ui.selected.cards) == null ? void 0 : _a2.length);
          },
          ai(card) {
            const num = get.event().selectCard[0];
            if (num == 0) {
              if (player.getHp() >= 3) {
                return 0;
              }
              return 6 - get.value(card);
            } else {
              if (ui.selected.cards.length == get.event().selectCard[0]) {
                return 0;
              }
              return 6 - get.value(card);
            }
          }
        }).set("list", list).set("cards", result.cards).forResult();
      }
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        player.addSkill(`${event.name}_jiu`);
        player.addGaintag(result.cards, `${event.name}_jiu`);
      }
    },
    group: "poyin_end",
    subSkill: {
      end: {
        audio: "poyin",
        trigger: { player: "phaseEnd" },
        forced: true,
        logTarget(event, player, name) {
          return game.filterPlayer((target) => target.isMaxHandcard()).sortBySeat();
        },
        async content(event, trigger, player) {
          var _a;
          const { targets } = event;
          for (const target of targets.sortBySeat()) {
            if (!target.isIn()) {
              continue;
            }
            const reality = player.countCards("h", "jiu") > player.countCards("h", (card) => get.name(card) != "jiu");
            const result = await target.chooseBool({
              prompt: `\u8FEB\u996E\uFF1A\u8BF7\u731C\u6D4B${get.translation(player)}\u624B\u724C\u4E2D\u7684\u3010\u9152\u3011\u662F\u5426\u591A\u4E8E\u5176\u4F59\u624B\u724C`,
              choice: (() => {
                const view = target.hasSkillTag("viewHandcard", null, player, true);
                if (view) {
                  return reality;
                }
                if (player == target) {
                  return !reality;
                }
                return Math.random() > 0.5;
              })()
            }).forResult();
            const bool = Boolean(result == null ? void 0 : result.bool);
            if (bool == reality) {
              target.popup("\u731C\u6D4B\u6B63\u786E");
              game.log(target, "#g\u731C\u6D4B\u6B63\u786E");
              const card = get.cardPile2((card2) => get.name(card2) == "sha");
              if (card) {
                await target.gain({ cards: [card], animate: "gain2" });
              }
            } else {
              target.popup("\u731C\u6D4B\u9519\u8BEF");
              game.log(target, "#g\u731C\u6D4B\u9519\u8BEF");
              const result2 = await player.chooseCard({
                prompt: `\u8FEB\u996E\uFF1A\u4F60\u53EF\u4EE5\u91CD\u94F8\u4EFB\u610F\u5F20\u724C`,
                selectCard: [1, Infinity],
                filterCard: lib.filter.cardRecastable,
                position: "he",
                ai(card) {
                  const player2 = get.player();
                  if (player2.hasSkill("yanjiu") && get.name(card) == "jiu") {
                    return 8 - get.value(card);
                  }
                  return 6 - get.value(card);
                }
              }).forResult();
              if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length)) {
                await player.recast(result2.cards);
              }
            }
          }
        }
      },
      jiu: {
        charlotte: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        mod: {
          cardname(card, player) {
            if (get.itemtype(card) == "card" && card.hasGaintag("poyin_jiu")) {
              return "jiu";
            }
          }
        }
      }
    }
  },
  //星张松
  starxisong: {
    audio: 2,
    trigger: {
      global: "phaseUseBegin"
    },
    round: 1,
    filter(event, player) {
      return event.player != player && event.player.countCards("h") > 0;
    },
    logTarget: "player",
    check(event, player) {
      return get.attitude(player, event.player) < 0;
    },
    getList: (card) => [get.type2(card), get.suit(card), get.number(card)],
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      await player.viewHandcards(target);
      player.addTempSkill(`${event.name}_mark`, "phaseChange");
      player.markAuto(`${event.name}_mark`, target.getCards("h"));
      player.when({ global: "phaseUseEnd" }).filter((evt) => evt == trigger).then(async (event2, trigger2, player2) => {
        if (!target.isIn() || !target.countCards("h")) {
          return;
        }
        const known = target.getCards("h", (card) => card.isKnownBy(player2));
        const types = ["basic", "trick", "equip"];
        const suits = lib.suit.slice();
        const numbers = Array.from({ length: 13 }).map((val, i) => i + 1);
        const getList = get.info("starxisong").getList;
        const result = await player2.chooseButton([`\u6089\u8BF5\uFF1A\u8BF7\u58F0\u660E\u4E00\u4E2A\u7C7B\u522B\u3001\u82B1\u8272\u548C\u70B9\u6570\u5E76\u5C55\u793A${get.translation(target)}\u7684\u624B\u724C`, [types.map((i) => [i, get.translation(i)]), "tdnodes"], [suits.map((i) => [i, get.translation(i)]), "tdnodes"], [numbers.map((i) => [i, get.strNumber(i)]), "tdnodes"]], 3, true).set("filterButton", (button) => {
          const { buttons } = ui.selected;
          const { link } = button;
          if (!buttons.length) {
            return ["basic", "trick", "equip"].includes(link);
          } else if (buttons.length == 1) {
            return lib.suit.includes(link);
          } else {
            return typeof link == "number";
          }
        }).set(
          "list",
          known.randomGets(1).flatMap((i) => getList(i))
        ).set("ai", (button) => {
          const { list } = get.event();
          if (!(list == null ? void 0 : list.length)) {
            return Math.random();
          }
          return list.includes(button.link);
        }).forResult();
        const { links } = result;
        if (links == null ? void 0 : links.length) {
          game.log(player2, "\u58F0\u660E\u4E86", `#g${get.translation(links[0])}\u3001${get.translation(links[1])}\u3001${get.strNumber(links[2])}`);
          await target.showHandcards();
          const hs = target.getCards("h").filter((card) => getList(card).every((val, idx) => val == links[idx]));
          if (hs.length) {
            player2.popup("\u6D17\u5177");
            await target.modedDiscard(hs);
            player2.refreshSkill("starxisong");
            while (hs.length) {
              const card = hs.shift();
              if (get.position(card) == "d" && (player2.hasUseTarget(card, void 0, true) || get.info(card).notarget && lib.filter.cardEnabled(card, player2))) {
                await player2.chooseUseTarget(card, true, false);
              }
            }
          } else {
            player2.popup("\u676F\u5177");
          }
        }
      });
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        intro: {
          name: "\u6089\u8BF5\uFF08\u89C2\u770B\u7684\u724C\uFF09",
          markcount: () => 0,
          mark(dialog, storage, player) {
            if (player.isUnderControl(true)) {
              dialog.add(storage);
            } else {
              dialog.addText("\u96E8\u5973\u65E0\u74DC");
            }
          }
        }
      }
    }
  },
  starfanglang: {
    audio: 2,
    trigger: { player: "phaseDrawEnd" },
    filter(event, player) {
      const hs = player.getCards("he");
      return player.getHistory("gain", (evt) => evt.getParent("phaseDraw") == event).reduce((list, evt) => [...list, ...evt.cards], []).containsSome(...hs);
    },
    check: () => true,
    async cost(event, trigger, player) {
      const cards2 = player.getHistory("gain", (evt) => evt.getParent("phaseDraw") == trigger).reduce((list, evt) => [...list, ...evt.cards], []);
      event.result = await player.chooseCard({
        prompt: get.prompt2(event.skill),
        position: "he",
        filterCard(card, player2) {
          return get.event().cards.includes(card);
        },
        cards: cards2,
        ai(card) {
          return Math.random();
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      player.addTempSkill(event.name + "_draw", { player: "phaseBeforeStart" });
      player.markAuto(event.name + "_draw", cards2);
      await player.showCards(cards2);
    },
    group: ["starfanglang_gain"],
    subSkill: {
      draw: {
        audio: "starfanglang",
        charlotte: true,
        onremove: true,
        intro: { content: "cards" },
        trigger: { player: ["useCard", "respond"] },
        forced: true,
        filter(event, player) {
          const storage = player.getStorage("starfanglang_draw");
          return storage.length > 0 && (player.getHistory("useCard").indexOf(event) == 0 || player.getHistory("respond").indexOf(event) == 0) && !event.cards.containsSome(...storage) && get.info("starfanglang_draw").getNum(player, event.card) > 0;
        },
        getNum(player, card) {
          const getList = get.info("starxisong").getList;
          const storage = player.getStorage("starfanglang_draw");
          const list = storage.map((i) => getList(i));
          const keys = ["type2", "suit", "number"];
          return keys.filter((key, idx) => list.some((i) => i[idx] == get[key](card))).length;
        },
        async content(event, trigger, player) {
          await player.draw(get.info(event.name).getNum(player, trigger.card));
        }
      },
      gain: {
        audio: "starfanglang",
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.hasDiscardableCards(player, "he");
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseToDiscard(`###${get.prompt(event.skill)}###\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5F03\u724C\u5806\u4E2D\u4E0E\u6B64\u724C\u7C7B\u522B\u3001\u70B9\u6570\u3001\u82B1\u8272\u76F8\u540C\u7684\u724C\u5404\u4E00\u5F20\u724C\u3002`, "he", "chooseonly").set("ai", (card) => 7 - get.value(card)).forResult();
        },
        async content(event, trigger, player) {
          const { cards: cards2 } = event;
          await player.discard(cards2);
          const gain = [];
          const keys = ["type2", "suit", "number"];
          keys.forEach((key, idx) => {
            const card = get.discardPile((card2) => {
              return !gain.includes(card2) && get[key](card2) == get[key](cards2[0]);
            });
            if (card) {
              gain.push(card);
            }
          });
          if (gain.length) {
            await player.gain(gain, "gain2");
          }
        }
      }
    }
  },
  //星张郃
  starjunxi: {
    audio: 2,
    trigger: {
      player: ["phaseUseBegin", "phaseUseEnd"]
    },
    filter(event, player, name, list) {
      var _a;
      if (name == "phaseUseEnd") {
        return (_a = list[0]) == null ? void 0 : _a.isIn();
      }
      return game.hasPlayer((current) => current != player);
    },
    getIndex(event, player, name) {
      if (name == "phaseUseEnd") {
        return player.getStorage("starjunxi");
      }
      return 1;
    },
    async cost(event, trigger, player) {
      if (event.triggername == "phaseUseEnd") {
        event.result = {
          bool: true,
          targets: [event.indexedData[0]]
        };
        return;
      }
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        return -get.attitude(get.player(), target);
      }).forResult();
    },
    intro: {
      content(storage) {
        return storage.map((info) => `${get.translation(info[0])}\uFF1A${info[1]}`).join("<br>");
      }
    },
    onremove: true,
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0], num = player.countCards("h");
      if (event.triggername == "phaseUseBegin") {
        player.markAuto(event.name, [[target, num]]);
        return;
      }
      const list = player.getStorage(event.name), index = list.findIndex((info) => info[0] == target);
      if (index < 0) {
        return;
      }
      const num2 = list.splice(index, 1)[0][1];
      player.setStorage(event.name, list, true);
      const numx = Math.abs(num - num2);
      if (numx == 0) {
        await player.chooseToDiscard("he", true, 2);
        return;
      }
      const result = target.countDiscardableCards(target, "he") > 0 ? await target.chooseToDiscard(`\u5F03\u7F6E${get.cnNumber(numx)}\u5F20\u724C\uFF0C\u6BCF\u5C11\u5F03\u7F6E\u4E00\u5F20\u724C\u4FBF\u5931\u53BB1\u70B9\u4F53\u529B`, [1, numx], "he").set("ai", (card) => {
        const { eff, maxNum: num3, player: player2 } = get.event();
        if (eff > 0) {
          const numx2 = num3 - ui.selected.cards.length;
          if (numx2 < player2.hp) {
            return 0;
          }
        }
        return 10 - get.value(card);
      }).set("complexCard", true).set("maxNum", numx).set("eff", get.effect(target, { name: "losehp" }, target, target)).forResult() : {
        bool: false
      };
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const numx2 = numx - result.cards.length;
        if (numx2 > 0) {
          await target.loseHp(numx2);
        }
      } else {
        await target.loseHp(numx);
      }
    }
  },
  starjixian: {
    audio: 2,
    trigger: {
      player: "phaseDiscardAfter"
    },
    filter(event, player) {
      const evt = game.getGlobalHistory("everything", (evt2) => evt2.name == "phaseUse" && evt2.player == player)[0];
      if (!evt || _status.currentPhase != player) {
        return false;
      }
      return !player.hasHistory("useCard", (evtx) => evtx.getParent("phaseUse") == evt && ["basic", "trick"].includes(get.type2(evtx.card)));
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      const evt = trigger.getParent("phase", true);
      if (evt) {
        evt.phaseList.splice(evt.num + 1, 0, `phaseUse|${event.name}`);
        player.when("phaseUseBegin").filter((evt2) => evt2._extraPhaseReason == event.name).step(async (event2, trigger2, player2) => {
          player2.addTempSkill(`starjixian_limit`, "phaseChange");
        });
      }
    },
    subSkill: {
      limit: {
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            if (get.type(card) == "equip") {
              return false;
            }
          }
        }
      }
    }
  },
  old_starjixian: {
    audio: 2,
    trigger: {
      player: "phaseBegin"
    },
    forced: true,
    filter(event, player) {
      var _a;
      return ((_a = event.phaseList) == null ? void 0 : _a.length) > 1;
    },
    async content(event, trigger, player) {
      var _a;
      const evts = game.getAllGlobalHistory("everything", (evt) => {
        var _a2;
        if (evt.name != "phase" || evt.player != player) {
          return false;
        }
        return !evt._finished && ((_a2 = evt.phaseList) == null ? void 0 : _a2.length);
      }), filter = (phase) => lib.phaseName.includes(phase);
      let lastPhaseList = [];
      if ((evts == null ? void 0 : evts.length) > 1) {
        lastPhaseList = evts.at(-2).phaseList.filter(filter);
      }
      const list = trigger.phaseList.map((name, index) => [index + 1, "", name]).filter((info) => filter(info[2]));
      const result = await player.chooseToMove("\u673A\u5148\uFF1A\u8C03\u6574\u672C\u56DE\u5408\u989D\u5B9A\u9636\u6BB5\u987A\u5E8F", true).set("list", [
        [
          "\u989D\u5B9A\u9636\u6BB5",
          [
            list,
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
        const { lastPhaseList: preList } = get.event(), list2 = moved[0];
        if (preList.length != list2.length) {
          return true;
        }
        return list2.some((info, index) => preList[index] != info[2]);
      }).set("lastPhaseList", lastPhaseList).set("filterMove", (from, to, moved) => {
        return typeof to != "number";
      }).set("processAI", (list2) => {
        const { lastPhaseList: preList, player: player2, filterOk } = get.event();
        let moved = list2[0][1][0].slice(0), newList = [];
        const addPhase = (name, pre) => {
          const index = moved.findIndex((info) => info[2] == name);
          if (index < 0) {
            return newList;
          }
          const tempList = [newList, moved.splice(index, 1)];
          if (pre === true) {
            tempList.reverse();
          }
          newList = tempList.flat();
          return newList;
        };
        addPhase("phaseUse");
        const bool = player2.countCards("hs", (card) => player2.hasValueTarget(card)) <= 1;
        addPhase("phaseDraw", bool);
        const bool2 = player2.needsToDiscard() <= 0;
        addPhase("phaseDiscard", bool2);
        addPhase("phaseJudge");
        while (moved.length) {
          addPhase(moved.randomGet()[2], Math.random() > 0.5);
        }
        if (!filterOk([newList])) {
          newList = [...newList.slice(0, -2), ...newList.slice(-2).reverse()];
        }
        return [newList];
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.moved) == null ? void 0 : _a.length)) {
        return;
      }
      result.moved[0].forEach((info, index) => {
        const name = info[2];
        const newIndex = list[index][0] - 1;
        trigger.phaseList[newIndex] = name;
      });
    }
  },
  //阎象
  dcyuzheng: {
    audio: 2,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      if (!player.getStorage("dcyuzheng_used").includes(1)) {
        return target.maxHp > 0;
      }
      return !target.isMinHandcard();
    },
    filter(event, player) {
      return player.getStorage("dcyuzheng_used").length < 2 && game.hasPlayer((current) => get.info("dcyuzheng").filterTarget(null, player, current));
    },
    async content(event, trigger, player) {
      var _a;
      const { target } = event;
      const list = [`\u5C06\u624B\u724C\u6570\u8C03\u6574\u81F3\u4E0E\u5168\u573A\u6700\u5C11\u89D2\u8272\u76F8\u540C\uFF0C\u672C\u8F6E\u4E0BX\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u724C\u540E\u6478\u4E24\u5F20\u724C\uFF08X\u4E3A\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\uFF09`, `\u6478\u7B49\u540C\u4E8E\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF08\u81F3\u591A\u4E3A5\uFF09\uFF0C\u672C\u8F6E\u589E\u52A0\u7B49\u91CF\u624B\u724C\u4E0A\u9650\uFF0C\u4E14\u672C\u8F6E\u81F3\u591A\u53EF\u4EE5\u518D\u4F7F\u7528\u7B49\u91CF\u5F20\u724C`];
      const storage = player.getStorage(`${event.name}_used`);
      let result;
      if (storage.length == 1) {
        result = { index: storage[0] == 0 ? 1 : 0 };
      } else if (target.isMinHandcard()) {
        result = { index: 1 };
      } else {
        result = await target.chooseControl({ choiceList: list, choice: 1 }).forResult();
      }
      if (typeof (result == null ? void 0 : result.index) == "number") {
        const { index } = result;
        player.addTempSkill(`${event.name}_used`, "phaseChange");
        player.markAuto(`${event.name}_used`, index);
        if (index == 0) {
          const num = (_a = game.findPlayer((i) => i.isMinHandcard())) == null ? void 0 : _a.countCards("h");
          if (num == null) {
            return;
          }
          const numx = num - target.countCards("h");
          if (numx > 0) {
            await target.draw({ num: numx });
          } else if (numx < 0) {
            const count = Math.max(1, -numx);
            if (numx < 0) {
              await target.chooseToDiscard({
                position: "h",
                selectCard: -numx,
                forced: true,
                allowChooseAll: true
              });
            }
            target.addTempSkill(`${event.name}_effect1`, "roundStart");
            target.addMark(`${event.name}_effect1`, count, false);
          }
        } else if (index == 1) {
          const num = Math.min(target.maxHp, 5);
          await target.draw({ num });
          target.addTempSkill(`${event.name}_debuff`, "roundStart");
          target.setMark(`${event.name}_debuff`, num, false);
          target.addTempSkill(`${event.name}_effect2`, "roundStart");
          target.addMark(`${event.name}_effect2`, num, false);
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          if (!player.getStorage("dcyuzheng_used").length) {
            return 114514 - target.countCards("h");
          }
          return -target.countCards("h");
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      effect1: {
        charlotte: true,
        onremove: true,
        forced: true,
        trigger: { player: ["useCardAfter", "respondAfter"] },
        filter(event, player) {
          return player.hasMark("dcyuzheng_effect1");
        },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false);
          if (!player.hasMark(event.name)) {
            player.removeSkill(event.name);
          }
          await player.draw({ num: 2 });
        },
        intro: {
          content: "\u4E0B#\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u724C\u540E\u6478\u4E24\u5F20\u724C"
        }
      },
      effect2: {
        charlotte: true,
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("dcyuzheng_effect2");
          }
        },
        markimage: "image/card/handcard.png",
        intro: {
          content: "\u672C\u8F6E\u624B\u724C\u4E0A\u9650+#"
        }
      },
      debuff: {
        charlotte: true,
        onremove: true,
        mod: {
          cardEnabled(card, player) {
            if (!player.hasMark("dcyuzheng_debuff")) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (!player.hasMark("dcyuzheng_debuff")) {
              return false;
            }
          }
        },
        trigger: { player: "useCard1" },
        firstDo: true,
        forced: true,
        popup: false,
        filter(event, player) {
          return player.hasMark("dcyuzheng_debuff");
        },
        async content(event, trigger, player) {
          player.removeMark(event.name, 1, false);
        },
        intro: {
          content: "\u8FD8\u80FD\u518D\u4F7F\u7528#\u5F20\u724C"
        }
      }
    }
  },
  dcyxsuishi: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return event.player.countCards("h") >= event.player.getHp();
    },
    async cost(event, trigger, player) {
      var _a;
      const list = get.inpileVCardList((info) => {
        if (info[3] || info[0] == "delay") {
          return false;
        }
        return get.tag({ name: info[2] }, "damage");
      });
      if (list.length) {
        const result = await player.chooseButton([get.prompt2(event.skill, trigger.player), [list, "vcard"]]).set("goon", get.attitude(player, trigger.player) > 0).set("target", trigger.player).set("ai", (button) => {
          if (!get.event().goon) {
            return 0;
          }
          const { target } = get.event();
          const card = get.autoViewAs({ name: button.link[2] }, "unsure");
          return Math.max(...game.players.map((targetx) => target.canUse(card, target) ? get.effect(targetx, card, target, get.player()) : 0));
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
          event.result = {
            bool: true,
            cost_data: { name: result.links[0][2] }
          };
        }
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        cost_data: card,
        targets: [target]
      } = event;
      game.broadcastAll(function(card2) {
        lib.skill.dcyxsuishi_backup.viewAs = card2;
      }, card);
      const next = target.chooseToUse();
      next.set("openskilldialog", `###${get.translation(event.name)}###\u662F\u5426\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u3010${get.translation(card.name)}\u3011\u4F7F\u7528\uFF1F`);
      next.set("norestore", true);
      next.set("addCount", false);
      next.set("_backupevent", `${event.name}_backup`);
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup(`${event.name}_backup`);
      await next;
    },
    subSkill: {
      backup: {
        audio: "dcyxsuishi",
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        position: "hes",
        selectCard: 1,
        check: (card) => 6 - get.value(card),
        popname: true,
        async precontent(event, trigger, player) {
          event.getParent().oncard = function() {
            const { card } = get.event();
            player.when("useCardAfter").filter((evt) => evt.card == card).step(async (event2, trigger2, player2) => {
              const targets = game.filterPlayer((target) => target.hasHistory("damage", (evt) => evt.card == trigger2.card));
              player2.line(targets, "yellow");
              targets.forEach((target) => {
                target.addTempSkill("dcyxsuishi_debuff", { player: "phaseAfter" });
                target.markAuto("dcyxsuishi_debuff", get.color(trigger2.card));
              });
            });
          };
        }
      },
      debuff: {
        charlotte: true,
        onremove: true,
        mod: {
          cardEnabled(card, player) {
            if (player.getStorage("dcyxsuishi_debuff").includes(get.color(card))) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (player.getStorage("dcyxsuishi_debuff").includes(get.color(card))) {
              return false;
            }
          }
        },
        intro: {
          content: "\u4E0D\u80FD\u4F7F\u7528$\u7684\u724C\u76F4\u5230\u4F60\u56DE\u5408\u7ED3\u675F"
        }
      }
    }
  },
  //崔烈
  dczijue: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      var _a;
      const { target, name } = event;
      const result = await target.chooseControl("\u4E24\u5F20", "\u4E09\u5F20", "\u56DB\u5F20").set("prompt", "\u58F0\u660E\u4E00\u4E2A\u6570\u5B57").set("ai", () => {
        return get.event().resultx;
      }).set(
        "resultx",
        (() => {
          if (get.attitude(target, player) > 0 && player.getDamagedHp() < 2) {
            return "\u56DB\u5F20";
          }
          return "\u4E24\u5F20";
        })()
      ).forResult();
      target.popup(result.control, "wood");
      const num = result.index + 2;
      game.log(target, "\u58F0\u660E\u7684\u6570\u5B57\u4E3A", `#y${num}`);
      const result2 = await player.chooseToGive(target, "he", num, `\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(num)}\u5F20\u724C\uFF0C\u5426\u5219\u4F60\u6478${get.cnNumber(num)}\u5F20\u724C`).set("ai", (card) => {
        const { player: player2 } = get.event();
        if (player2.getDamagedHp() < 2) {
          return 0;
        }
        return 7 - get.value(card);
      }).forResult();
      if ((result2 == null ? void 0 : result2.bool) && ((_a = result2.cards) == null ? void 0 : _a.length)) {
        await player.recover();
        player.addTempSkill(`${name}_effect`, { player: "phaseBegin" });
        player.addMark(`${name}_effect`, num, false);
      } else {
        await player.draw(num);
      }
    },
    subSkill: {
      effect: {
        audio: "dczijue",
        charlotte: true,
        onremove: true,
        forced: true,
        locked: false,
        intro: { content: "\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB\u548C\u4F60\u7684\u62FC\u70B9\u70B9\u6570+#\u4E14\u4F60\u62FC\u70B9\u65F6\u6478\u4E00\u5F20\u724C" },
        trigger: {
          player: "compare",
          target: "compare"
        },
        filter(event, player, name) {
          if (player != event.target && event.iwhile) {
            return false;
          }
          return player.countMark("dczijue_effect");
        },
        async content(event, trigger, player) {
          const key = player == trigger.player ? "num1" : "num2";
          trigger[key] = Math.min(13, trigger[key] + player.countMark(event.name));
          game.log(player, "\u7684\u62FC\u70B9\u724C\u70B9\u6570+", player.countMark(event.name));
          await player.draw();
        },
        mod: {
          globalTo(from, to, num) {
            return num + to.countMark("dczijue_effect");
          }
        }
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          if (game.hasPlayer((current) => get.attitude(player, current) > 0)) {
            return 1;
          }
          return get.sgnAttitude(player, target);
        },
        player: 1
      }
    }
  },
  dcchibi: {
    audio: 2,
    trigger: { global: "useCardToPlayer" },
    filter(event, player) {
      if (event.player == player || event.player == event.target) {
        return false;
      }
      return get.distance(event.player, event.target) > 1 && player.canCompare(event.player);
    },
    logTarget: "player",
    check(event, player) {
      if (event.target != player && get.tag(event.card, "damage") && player.hp < 2) {
        return false;
      }
      return get.effect(event.target, event.card, event.player, player) < -2;
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      const result = await player.chooseToCompare(target).forResult();
      const evt = trigger.getParent();
      if (result.bool) {
        evt.targets.length = 0;
        evt.all_excluded = true;
        if ((_a = evt.cards) == null ? void 0 : _a.someInD()) {
          await player.gain(evt.cards.filterInD(), "gain2");
        }
      } else {
        player.tempBanSkill(event.name);
        if (!["basic", "trick"].includes(get.type(evt.card))) {
          return;
        }
        if (evt.targets.includes(player)) {
          return;
        }
        if (!lib.filter.targetEnabled2(evt.card, evt.player, player)) {
          return;
        }
        evt.targets.add(player);
      }
    }
  },
  //星蒋琬
  starzhenting: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return game.countPlayer2((current) => {
        return current.hasHistory("damage");
      }, true) > 1;
    },
    async cost(event, trigger, player) {
      var _a;
      const damage = game.filterPlayer((current) => current.hasHistory("damage"));
      const sourceDamage = game.filterPlayer((current) => current.hasHistory("sourceDamage"));
      const target = game.players.maxBy((current) => {
        let eff = get.effect(current, { name: "draw" }, player, player), eff1 = 0, eff2 = 0;
        if (damage.includes(current)) {
          eff1 = eff + get.recoverEffect(current, player, player);
        }
        if (sourceDamage.includes(current)) {
          eff2 = 3 * eff;
        }
        return Math.max(eff1, eff2);
      });
      const result = await player.chooseButtonTarget({
        createDialog: [
          get.prompt(event.skill),
          [
            [
              ["damage", "\u4EE4\u4E00\u540D\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C"],
              ["sourceDamage", "\u4EE4\u4E00\u540D\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u83B7\u5F97\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u4E24\u5F20\u724C"]
            ],
            "textbutton"
          ]
        ],
        filterButton(button) {
          var _a2;
          return (_a2 = get.event()[button.link]) == null ? void 0 : _a2.length;
        },
        filterTarget(card, player2, target2) {
          var _a2, _b, _c;
          const type = (_b = (_a2 = ui.selected.buttons) == null ? void 0 : _a2[0]) == null ? void 0 : _b.link;
          if (!type) {
            return false;
          }
          return (_c = get.event()[type]) == null ? void 0 : _c.includes(target2);
        },
        ai1(button) {
          var _a2;
          const { targetx } = get.event();
          if (!targetx) {
            return 0;
          }
          if ((_a2 = get.event()[button.link]) == null ? void 0 : _a2.includes(targetx)) {
            return 1;
          }
          return 0;
        },
        ai2(target2) {
          const { targetx } = get.event();
          if (target2 == targetx) {
            return 1;
          }
          return 0;
        }
      }).set("complexTarget", true).set("damage", damage).set("sourceDamage", sourceDamage).set("targetx", target).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        targets: result == null ? void 0 : result.targets,
        cost_data: (_a = result == null ? void 0 : result.links) == null ? void 0 : _a[0]
      };
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target],
        cost_data: type
      } = event;
      if (type == "damage") {
        await target.recover();
        await target.draw();
      } else {
        const cards2 = get.discarded().filterInD("d");
        if (!cards2.length) {
          return;
        }
        const result = await player.chooseButton([`\u9547\u5EAD\uFF1A\u9009\u62E9\u4EE4${get.translation(target)}\u83B7\u5F97\u7684\u724C`, cards2], true, Math.min(cards2.length, 2)).set("ai", (button) => {
          const { player: player2, target: target2 } = get.event();
          return get.sgnAttitude(player2, target2) * get.value(button.link, target2);
        }).set("target", target).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
          await target.gain(result.links, "gain2");
        }
      }
    }
  },
  starchiguo: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    async content(event, trigger, player) {
      const cards2 = get.bottomCards(3, true);
      await player.chooseControl("ok").set("dialog", ["\u6301\u56FD\uFF1A\u724C\u5806\u5E95\u4E09\u5F20\u724C", cards2]);
      player.addTempSkill("starchiguo_effect", "phaseChange");
    },
    subSkill: {
      effect: {
        audio: "starchiguo",
        trigger: {
          player: "useCard1"
        },
        charlotte: true,
        async cost(event) {
          event.result = {
            bool: true
          };
        },
        async content(event, trigger, player) {
          var _a, _b;
          const card = get.bottomCards()[0];
          await game.cardsGotoOrdering([card]);
          await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u6301\u56FD\u3011`, true);
          if (get.suit(card) == get.suit(trigger.card)) {
            const info = get.info(trigger.card);
            if (!["trick", "basic"].includes(info.type) || info.multitarget) {
              return;
            }
            if ((_a = trigger.targets) == null ? void 0 : _a.length) {
              const targets = game.filterPlayer((current) => {
                var _a2;
                if ((_a2 = trigger.targets) == null ? void 0 : _a2.includes(current)) {
                  return trigger.targets.length > 1;
                }
                return lib.filter.targetEnabled2(trigger.card, player, current);
              });
              if (targets.length) {
                const result = targets.length > 1 ? await player.chooseTarget(
                  `\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807`,
                  (card2, player2, target) => {
                    return get.event().targetx.includes(target);
                  },
                  true
                ).set("ai", (target) => {
                  var _a2;
                  const player2 = get.player(), trigger2 = get.event().getTrigger(), eff = get.effect(target, trigger2.card, trigger2.player, player2);
                  if ((_a2 = trigger2.targets) == null ? void 0 : _a2.includes(target)) {
                    return -eff;
                  }
                  return eff;
                }).set("targetx", targets).forResult() : {
                  bool: true,
                  targets
                };
                if (result.bool) {
                  player.line(result.targets);
                  if (trigger.targets.containsSome(...result.targets)) {
                    trigger.targets.removeArray(result.targets);
                  } else {
                    trigger.targets.addArray(result.targets);
                  }
                }
              }
            }
            await game.cardsDiscard(card);
          } else {
            if ((_b = trigger.targets) == null ? void 0 : _b.length) {
              const result = trigger.targets.length > 1 ? await player.chooseTarget(
                `\u6301\u56FD\uFF1A\u5C06${get.translation(card)}\u4EA4\u7ED9\u4E00\u540D\u76EE\u6807\u89D2\u8272`,
                (card2, player2, target) => {
                  var _a2;
                  const trigger2 = get.event().getTrigger();
                  return (_a2 = trigger2.targets) == null ? void 0 : _a2.includes(target);
                },
                true
              ).set("ai", (target) => {
                const { player: player2, cardx } = get.event();
                return target.getUseValue(cardx) * get.attitude(player2, target);
              }).set("cardx", card).forResult() : {
                bool: true,
                targets: trigger.targets
              };
              if (result.bool) {
                const target = result.targets[0];
                player.line(target);
                await target.gain(card, "gain2");
              }
            }
          }
        }
      }
    }
  },
  //星太史慈
  starchongwei: {
    audio: 2,
    trigger: {
      source: "damageSource"
    },
    mark: true,
    marktext: "\u56F4",
    intro: {
      markcount(storage) {
        let num = 3;
        if (typeof storage == "number") {
          num -= storage;
        }
        return Math.max(0, num);
      },
      content(storage, player) {
        let num = 3;
        if (typeof storage == "number") {
          num -= storage;
        }
        num = Math.max(0, num);
        return `\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB+${num}`;
      }
    },
    async content(event, trigger, player) {
      player.addMark(event.name, 1, false);
      if (player.countMark(event.name) >= 3) {
        await player.recover();
        if (player.getHp() > 0) {
          await player.draw(player.getHp());
        }
        player.setStorage("starchongzu", true);
        await player.removeSkills(event.name);
      }
    },
    onremove: true,
    forced: true,
    mod: {
      globalFrom(from, to, current) {
        const num = Math.max(0, 3 - from.countMark("starchongwei"));
        return current + num;
      }
    }
  },
  starchongzu: {
    audio: 2,
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      var _a;
      return (_a = event.targets) == null ? void 0 : _a.some((target) => target == player);
    },
    async cost(event, trigger, player) {
      let list = [
        ["limit", "\u4F60\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236"],
        ["draw", "\u6478\u4E24\u5F20\u724C\u4E14\u6B64\u9879\u672C\u56DE\u5408\u5931\u6548"],
        ["damage", "\u4F60\u4E0B\u6B21\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u53EF\u5BF9\u5176\u4E2D\u4E00\u4E2A\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3"]
      ];
      if (!player.getStorage(event.skill, false)) {
        list.splice(2);
      }
      const result = await player.chooseButton([get.prompt(event.skill), [list, "textbutton"]]).set("filterButton", (button) => {
        const { link } = button, player2 = get.player();
        return link != "draw" || !player2.hasSkill("starchongzu_used");
      }).set("ai", (button) => {
        const { link } = button;
        return [null, "limit", "damage", "draw"].indexOf(link);
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          cost_data: result.links
        };
      }
    },
    async content(event, trigger, player) {
      const link = event.cost_data[0];
      switch (link) {
        case "draw": {
          player.addTempSkill(`${event.name}_used`);
          await player.draw(2);
          break;
        }
        case "limit": {
          player.when({
            player: "useCard1"
          }).step(async (event2, trigger2, player2) => {
            if (trigger2.addCount !== false) {
              trigger2.addCount = false;
              const stat = player2.getStat().card, name = trigger2.card.name;
              if (typeof stat[name] === "number") {
                stat[name]--;
              }
            }
          }).assign({
            mod: {
              cardUsable: () => Infinity,
              targetInRange: () => true
            },
            ai: {
              presha: true
            }
          });
          break;
        }
        default: {
          player.when({
            player: "useCardToPlayered"
          }).filter((evt, player2) => {
            var _a;
            return (_a = evt.targets) == null ? void 0 : _a.some((target) => target != player2);
          }).step(async (event2, trigger2, player2) => {
            const targets = trigger2.targets.filter((target) => target != player2);
            const result = await player2.chooseTarget("\u51B2\u963B\uFF1A\u662F\u5426\u5BF9\u76EE\u6807\u89D2\u8272\u4E2D\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F", (card, player3, target) => {
              return get.event().targetsx.includes(target);
            }).set("targetsx", targets).set("ai", (target) => {
              const player3 = get.player();
              return get.damageEffect(target, player3, player3);
            }).forResult();
            if (result.bool) {
              const target = result.targets[0];
              player2.line(target);
              await target.damage(player2);
            }
          });
          break;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true
      }
    },
    derivation: "starchongzu_rewrite"
  },
  //星张让
  starduhai: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.player != player && event.player.isIn() && event.player.getStorage("starduhai_debuff").length < 4;
    },
    logTarget: "player",
    async cost(event, trigger, player) {
      const suits = lib.suit.slice().filter((suit) => !trigger.player.getStorage("starduhai_debuff").includes(suit));
      if (!suits.length) {
        return;
      }
      const result = await player.chooseControl(suits, "cancel2").set("prompt", get.prompt2(event.skill, trigger.player)).set("ai", () => {
        const player2 = get.player(), target = get.event().targetx;
        if (get.attitude(player2, target) > 0) {
          return "cancel2";
        }
        return get.event().choices.randomGet();
      }).set("targetx", trigger.player).set("choices", suits).forResult();
      if ((result == null ? void 0 : result.control) != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.control
        };
      }
    },
    async content(event, trigger, player) {
      const suit = event.cost_data, skill = event.name + "_debuff", target = trigger.player;
      player.addTempSkill(skill, { player: "dieAfter" });
      target.markAuto(skill, [suit]);
      game.log(target, "\u83B7\u5F97\u4E86\u4E00\u4E2A", `#g\u3010\u8839\u3011(${get.translation(suit)})`);
    },
    subSkill: {
      debuff: {
        onremove(player, skill) {
          if (!game.hasPlayer((target) => target != player && target.hasSkill("starduhai"))) {
            game.players.forEach((target) => {
              target.unmarkAuto(skill, target.getStorage(skill));
              delete target.storage[skill];
            });
          }
        },
        charlotte: true,
        forced: true,
        intro: {
          content: (storage) => `\u5DF2\u83B7\u5F97\u6807\u8BB0\uFF1A<span class=thundertext>${storage.reduce((str, suit) => str + get.translation(suit), "")}</span>`
        },
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return event.player.hasCard((card) => event.player.getStorage("starduhai_debuff").includes(get.suit(card, event.player)), "h");
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const skill = event.name, target = trigger.player, suits = target.getStorage(skill).filter((suit) => target.hasCard((card) => get.suit(card, target) == suit, "h"));
          await target.loseHp(suits.length);
          if (!(target == null ? void 0 : target.isIn())) {
            return;
          }
          target.unmarkAuto(skill, suits);
          game.log(target, "\u79FB\u53BB\u4E86", get.cnNumber(suits.length), "\u4E2A", `#g\u3010\u8839\u3011(${suits.reduce((str, suit) => str + get.translation(suit), "")})`);
        }
      }
    }
  },
  starlingse: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he") && game.hasPlayer((target) => target != player);
    },
    filterCard: true,
    filterTarget: lib.filter.notMe,
    lose: false,
    discard: false,
    delay: false,
    check(card) {
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const card = event.cards[0], type = get.type2(card, false), target = event.targets[0];
      await player.give(card, target);
      const cards2 = target.getCards("he", (cardx) => get.type2(cardx) == type), sha = get.autoViewAs({ name: "sha", isCard: true });
      let gain = [];
      if (cards2.length > 0 && cards2.length <= 2) {
        gain = cards2.slice();
      } else if (cards2.length > 2) {
        gain = cards2.randomGets(2);
      }
      await player.gain(gain, target, "giveAuto", "bySelf");
      if (cards2.length < 2 && target.canUse(sha, player, false, false)) {
        await target.useCard(sha, player, false);
        if (player.hasHistory("damage", (evt) => evt.getParent(3) == event)) {
          delete player.getStat("skill")[event.name];
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u4EE4\u8272\u3011");
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target: -1
      }
    }
  },
  //颜良
  starjizhan: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      var _a, _b;
      if (!((_b = (_a = event.getParent()) == null ? void 0 : _a.targets) == null ? void 0 : _b.length) || !event.isFirstTarget) {
        return false;
      }
      return player.getHistory("useCard", (evt) => get.is.damageCard(evt.card)).indexOf(event.getParent()) == 0;
    },
    async cost(event, trigger, player) {
      const num = 2 - player.getHistory("useCard", (evt) => !get.is.damageCard(evt.card), trigger.getParent()).length;
      let str = num > 0 ? `\u4EE4\u6B64\u724C\u5BF9\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u9020\u6210\u7684\u4F24\u5BB3+${num}` : "\u9009\u62E9\u4E00\u4E2A\u76EE\u6807";
      event.result = await player.chooseTarget(get.prompt(event.skill), `${str}\uFF0C\u82E5\u6B64\u724C\u7ED3\u7B97\u540E\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5176\u5BF9\u4F60\u9020\u62101\u70B9\u4F24\u5BB3`).set("filterTarget", (card, player2, target) => {
        var _a;
        const trigger2 = get.event().getTrigger();
        return (_a = trigger2.targets) == null ? void 0 : _a.includes(target);
      }).set("ai", (target) => {
        const { player: player2, num: num2 } = get.event();
        let eff = 0;
        if (num2 <= 0 || player2.hp <= 1) {
          eff += get.damageEffect(player2, target, player2);
        }
        if (num2 > 0) {
          eff += get.damageEffect(target, player2, player2);
        }
        return eff;
      }).set("numx", num).forResult();
      event.result.cost_data = Math.max(0, num);
    },
    async content(event, trigger, player) {
      var _a;
      const map = trigger.getParent().customArgs, {
        targets: [target],
        cost_data: num
      } = event, id = target.playerid;
      (_a = map[id]) != null ? _a : map[id] = {};
      if (typeof map[id].extraDamage !== "number") {
        map[id].extraDamage = 0;
      }
      map[id].extraDamage += num;
      player.when("useCardAfter").filter((evt) => evt == trigger.getParent()).step(async (event2, trigger2, player2) => {
        if (game.hasPlayer((current) => {
          return current.hasHistory("damage", (evt) => evt.card == trigger2.card);
        })) {
          return;
        }
        if (target.isIn() && (player2 == null ? void 0 : player2.isIn())) {
          target.line(player2);
          await player2.damage(target);
        }
      });
    },
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        if (get.is.damageCard(card) && !player.hasHistory("useCard", (evt) => get.is.damageCard(evt.card))) {
          return num + 15;
        }
      }
    }
  },
  starcuxia: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      var _a;
      if (event.player === player || !((_a = event.targets) == null ? void 0 : _a.includes(player))) {
        return false;
      }
      return event.player.getHp() > player.getHp() || event.player.getRoundHistory("sourceDamage", (evt) => {
        return player == evt.player;
      }).length > 0;
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.randomDiscard("h");
      if (trigger.player.getHp() > player.getHp() && trigger.player.getRoundHistory("sourceDamage", (evt) => {
        return player == evt.player;
      }).length > 0) {
        await player.draw();
      }
    }
  },
  //文丑
  starlianzhan: {
    audio: 2,
    trigger: { player: "useCardToPlayer" },
    filter(event, player) {
      if (event.targets.length !== 1) {
        return false;
      }
      return get.is.damageCard(event.card);
    },
    filterx(event, player) {
      const info = get.info(event.card);
      if (info.allowMultiple == false) {
        return false;
      }
      if (event.targets && !info.multitarget) {
        return game.hasPlayer((current) => {
          return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current);
        });
      }
      return false;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseButton([
        get.prompt2(event.skill),
        [
          [
            ["extraTarget", `\u4F7F${get.translation(trigger.card)}\u589E\u52A0\u4E00\u4E2A\u76EE\u6807`],
            ["extraEffect", `\u4EE4${get.translation(trigger.card)}\u989D\u5916\u7ED3\u7B97\u4E00\u6B21`]
          ],
          "textbutton"
        ]
      ]).set("filterButton", (button) => {
        const { player: player2, evt: event2 } = get.event();
        if (button.link == "extraTarget") {
          return lib.skill.starlianzhan.filterx(event2, player2);
        }
        return true;
      }).set("ai", (button) => {
        const { player: player2, evt: event2 } = get.event();
        if (button.link == "extraTarget") {
          const targets = game.filterPlayer((current) => {
            return !event2.targets.includes(current) && lib.filter.targetEnabled2(event2.card, player2, current) && lib.filter.targetInRange(event2.card, player2, current);
          });
          return Math.max(...targets.map((target) => get.effect(target, event2.card, player2, player2)));
        }
        return event2.targets.reduce((sum, target) => sum + get.effect(target, event2.card, player2, player2), 0);
      }).set("evt", trigger.getParent()).forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.links
      };
    },
    async content(event, trigger, player) {
      var _a;
      const { cost_data } = event;
      player.addTempSkill("starlianzhan_check");
      trigger.getParent().set("starlianzhan_check", true);
      if (cost_data[0] == "extraTarget") {
        const result = await player.chooseTarget(
          "\u8BF7\u9009\u62E9" + get.translation(trigger.card) + "\u7684\u989D\u5916\u76EE\u6807",
          (card, player2, target) => {
            const event2 = get.event().getTrigger();
            if (event2.targets.includes(target)) {
              return false;
            }
            return lib.filter.targetEnabled2(event2.card, player2, target) && lib.filter.targetInRange(event2.card, player2, target);
          },
          true
        ).set("ai", (target) => {
          const player2 = get.player(), event2 = get.event().getTrigger();
          return get.effect(target, event2.card, player2, player2);
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          player.line(result.targets);
          trigger.targets.addArray(result.targets);
          game.log(result.targets, "\u6210\u4E3A\u4E86", trigger.card, "\u7684\u989D\u5916\u76EE\u6807");
        }
      } else {
        trigger.getParent().effectCount++;
        game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
      }
    },
    subSkill: {
      check: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          var _a;
          if (!event.starlianzhan_check) {
            return false;
          }
          const history = player.getHistory("sourceDamage", (evt) => {
            return event.targets.includes(evt.player) && evt.card == event.card;
          });
          if (history.length == 2) {
            return true;
          }
          if (history.length !== 0) {
            return false;
          }
          const card = new lib.element.VCard({ name: event.card.name, isCard: true });
          return (_a = event.targets) == null ? void 0 : _a.some((target) => {
            if (!(target == null ? void 0 : target.isIn())) {
              return false;
            }
            return target.canUse(card, player, false);
          });
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const history = player.getHistory("sourceDamage", (evt) => {
            return trigger.targets.includes(evt.player) && evt.card == trigger.card;
          });
          if (history.length == 0) {
            const card = new lib.element.VCard({ name: trigger.card.name, isCard: true });
            for (const target of trigger.targets || []) {
              if (!(target == null ? void 0 : target.isIn())) {
                continue;
              }
              if (target.canUse(card, player, false)) {
                await target.useCard(card, player, false);
              }
            }
          } else if (history.length == 2) {
            const prompt = player.isDamaged() ? "\u56DE\u590D1\u70B9\u4F53\u529B" : "\u6478\u4E24\u5F20\u724C";
            await player.chooseBool(`\u8FDE\u6218\uFF1A\u662F\u5426${prompt}\uFF1F`).forResult();
            const next = player.isDamaged() ? player.recover() : player.draw(2);
            await next;
          }
        }
      }
    }
  },
  starweiming: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      var _a;
      if (event.player === player || !((_a = event.targets) == null ? void 0 : _a.includes(player))) {
        return false;
      }
      return event.player.getHp() < player.getHp() || player.getRoundHistory("sourceDamage", (evt) => {
        return event.player == evt.player;
      }).length > 0;
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.randomDiscard("h");
      if (trigger.player.getHp() < player.getHp() && player.getRoundHistory("sourceDamage", (evt) => {
        return trigger.player == evt.player;
      }).length > 0) {
        await player.draw();
      }
    }
  },
  //丁奉
  stardangchen: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return player2 != target && target.countCards("he");
      }).set("ai", (target) => {
        const player2 = get.player();
        return -get.attitude(player2, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      let result = await target.chooseToGive(player, "he", true, [1, Infinity], "allowChooseAll").set("ai", (card) => {
        const { player: player2, target: target2 } = get.event();
        const att = get.attitude(player2, target2);
        if (att <= 0) {
          if (ui.selected.cards.length > 1) {
            return 0;
          }
          return 6 - get.value(card);
        }
        if (ui.selected.cards.length) {
          return 0;
        }
        return 7 - get.value(card);
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const num = result.cards.length;
        const next = player.chooseToDiscard("he", num);
        next.set("prompt", "\u8361\u5C18\uFF1A\u662F\u5426\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C\u5E76\u83B7\u5F97\u540E\u7EED\u6548\u679C\uFF1F");
        next.set("prompt2", `\u5F53\u4F60\u4E8E\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A${get.translation(target)}\u4E3A\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7684\u70B9\u6570\u4E3A` + num + "\u7684\u500D\u6570\uFF0C\u5219\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
        next.set("ai", (card) => {
          const { isDiscard } = get.event();
          if (isDiscard) {
            if (get.tag("draw", card)) {
              return -5;
            } else if (player.getUseValue(card, true, true) > 0) {
              return get.type(card) == "basic" ? 1 : 0.5;
            }
            return 8 - get.value(card);
          }
          return 0;
        });
        next.set(
          "isDiscard",
          (function() {
            const hs = player.getDiscardableCards(player, "h");
            const basic = hs.filter((card) => get.type(card) == "basic" && player.getUseValue(card, true, true) > 0);
            if (!basic.length) {
              return false;
            }
            return hs.length - basic.length >= num - 1;
          })()
        );
        result = await next.forResult();
        if (!(result == null ? void 0 : result.bool) || !((_b = result.cards) == null ? void 0 : _b.length)) {
          return;
        }
        player.addTempSkill("stardangchen_buff", { player: "phaseUseEnd" });
        player.setStorage("stardangchen_buff", [num, target], true);
      }
    },
    subSkill: {
      buff: {
        charlotte: true,
        onremove: true,
        audio: "stardangchen",
        trigger: { player: "useCardToPlayered" },
        filter(event, player) {
          const [num, target] = player.getStorage("stardangchen_buff");
          if (event.card.name != "sha" && get.type(event.card) != "trick") {
            return false;
          }
          if (typeof num != "number" || !(target == null ? void 0 : target.isIn()) || event.target != target) {
            return false;
          }
          return true;
        },
        check(event, player) {
          return get.effect(event.target, event.card, player, player) > 0;
        },
        prompt2(event, player) {
          const [num, target] = player.getStorage("stardangchen_buff");
          return "\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A" + num + "\u7684\u500D\u6570\uFF0C\u5219" + get.translation(event.card) + "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21";
        },
        async content(event, trigger, player) {
          const [num, target] = player.getStorage("stardangchen_buff");
          const result = await player.judge((card) => {
            const number2 = get.number(card);
            return 10 * (0.5 - (number2 % get.event().num !== 0));
          }).set("judge2", (result2) => Boolean(result2.bool)).set("num", num).forResult();
          const { number } = result;
          if (number % num === 0) {
            trigger.getParent().effectCount++;
            game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
          }
        },
        intro: {
          content([num, target], player) {
            return `\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A${get.translation(target)}\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7684\u70B9\u6570\u4E3A${num}\u7684\u500D\u6570\uFF0C\u5219\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21`;
          }
        }
      }
    }
  },
  starjianyu: {
    audio: 2,
    trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
    getIndex(event, player) {
      if (_status.currentPhase !== player) {
        return false;
      }
      return game.filterPlayer2((target) => {
        var _a, _b, _c;
        return target !== player && ((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, target)) == null ? void 0 : _b.es) == null ? void 0 : _c.length);
      });
    },
    filterTarget: (event, player, name, target) => target,
    logTarget: (event, player, name, target) => target,
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //法正
  starzhiji: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      const next = player.chooseToDiscard(get.prompt2(event.skill), [0, Infinity], "allowChooseAll").set("logSkill", "starzhiji");
      if (_status.auto || !(player === game.me || player.isOnline())) {
        next.complexCard = true;
        next.ai = function(card) {
          const player2 = get.player();
          switch (get.sgn(player2.countCards("h") - 5)) {
            case 1: {
              const num = game.countPlayer((target) => target !== player2 && get.damageEffect(target, player2, player2) > 0);
              if (ui.selected.cards.length < num) {
                return 8 - get.value(card);
              }
              return 0;
            }
            default:
              return lib.skill.zhiheng.check(card) + (5 - player2.countCards("h")) * get.effect(player2, { name: "draw" }, player2, player2);
          }
        };
      }
      event.result = await next.forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const discardedCards = event.cards || [];
      const num = discardedCards.length - ((await player.drawTo(5).forResult()).cards || []).length;
      switch (get.sgn(num)) {
        case 1: {
          const result = await player.chooseTarget("\u662F\u5426\u5BF9\u81F3\u591A" + num + "\u540D\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F", lib.filter.notMe, [1, num]).set("ai", (target) => {
            const player2 = get.player();
            return get.damageEffect(target, player2, player2);
          }).forResult();
          if (result.bool) {
            const targets = result.targets.sortBySeat();
            player.line(targets);
            for (const i of targets) {
              await i.damage();
            }
          }
          break;
        }
        case 0:
          player.addTempSkill("starzhiji_fuqi");
          break;
        case -1:
          player.addTempSkill("starzhiji_hand");
          player.addMark("starzhiji_hand", 2, false);
          break;
      }
    },
    subSkill: {
      fuqi: {
        charlotte: true,
        audio: "starzhiji",
        trigger: { player: "useCard" },
        forced: true,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
          game.log(trigger.cards, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        },
        ai: { directHit_ai: true },
        mark: true,
        intro: { content: "\u4F7F\u7528\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94" }
      },
      hand: {
        charlotte: true,
        onremove: true,
        mod: { maxHandcard: (player, num) => num + player.countMark("starzhiji_hand") },
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      }
    }
  },
  staranji: {
    getUsed(player) {
      let history = game.getRoundHistory("useCard"), suits = lib.suit.slice();
      const map = history.reduce((map2, evt) => {
        const suit = get.suit(evt.card);
        if (!map2[suit]) {
          map2[suit] = 1;
          suits.add(suit);
        } else {
          map2[suit]++;
        }
        return map2;
      }, {});
      return [map, suits];
    },
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      const [map, suits] = get.info("staranji").getUsed(player), min = Math.min(...suits.slice().map((suit) => map[suit] || 0));
      return map[get.suit(event.card)] === min;
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw();
    },
    init(player, skill) {
      const [map] = get.info(skill).getUsed(player);
      if (Object.keys(map).length) {
        player.storage[skill] = map;
        player.markSkill(skill);
      }
    },
    onremove: true,
    intro: {
      content(storage = {}, player) {
        if (!storage) {
          return "\u5F53\u524D\u6682\u65E0\u8BB0\u5F55";
        }
        let str = "\u672C\u8F6E\u6E38\u620F\u6240\u6709\u89D2\u8272\u4F7F\u7528\u724C\u7684\u82B1\u8272\u60C5\u51B5\uFF1A<br>";
        const list = lib.suit.slice();
        const entries = Object.entries(storage).sort((a, b) => list.indexOf(a[0]) - list.indexOf(b[0]));
        for (const entry of entries) {
          str += "<li>" + get.translation(entry[0]) + "\uFF1A" + entry[1];
        }
        return str;
      }
    },
    ai: { threaten: 2 },
    group: "staranji_count",
    subSkill: {
      count: {
        charlotte: true,
        trigger: { global: ["useCard1", "roundStart"] },
        filter(event, player, name) {
          return name == "useCard1" || Object.keys(player.storage.staranji || {}).length;
        },
        firstDo: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a, _b, _c, _d;
          if (event.triggername == "roundStart") {
            delete player.storage.staranji;
            player.unmarkSkill("staranji");
          } else {
            const key = get.suit(trigger.card);
            (_b = (_a = player.storage).staranji) != null ? _b : _a.staranji = {};
            (_d = (_c = player.storage.staranji)[key]) != null ? _d : _c[key] = 0;
            player.storage.staranji[key]++;
            player.markSkill("staranji");
          }
        }
      }
    }
  },
  //荀彧
  staranshu: {
    audio: 2,
    trigger: { global: "roundEnd" },
    filter(event, player) {
      return get.discardPile((card) => get.type(card) == "basic");
    },
    prompt2: "\u5C06\u5F03\u724C\u5806\u4E2D\u4E0D\u540C\u724C\u540D\u7684\u57FA\u672C\u724C\u5404\u4E00\u5F20\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u4E94\u8C37\u4E30\u767B\u3011\uFF08\u4ECE\u4F60\u6216\u4E00\u540D\u5DF2\u53D7\u4F24\u89D2\u8272\u5F00\u59CB\u7ED3\u7B97\uFF09",
    async content(event, trigger, player) {
      var _a;
      game.players.forEach((current) => current.addTempSkill("staranshu_remove", "roundEnd"));
      const cardx = Array.from(ui.discardPile.childNodes).filter((card) => get.type(card) == "basic").randomSort();
      const cards2 = [];
      for (const card of cardx) {
        if (!cards2.some((c) => c.name == card.name)) {
          cards2.push(card);
        }
      }
      if (!cards2.length) return;
      await game.cardsGotoPile(cards2, "insert");
      const targets = game.filterPlayer((current) => current == player || current.isDamaged());
      let target = player;
      if (targets.length > 1) {
        const result = await player.chooseTarget("\u8BF7\u9009\u62E9\u3010\u4E94\u8C37\u4E30\u767B\u3011\u7684\u8D77\u70B9", true, function(card, player2, target2) {
          return get.event().targets.includes(target2);
        }).set("targets", targets).set("ai", (target2) => {
          return get.attitude(get.player(), target2);
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
          target = result.targets[0];
        }
      }
      player.when({ global: "useCardToTargeted" }).filter((evt) => {
        var _a2, _b, _c, _d;
        return ((_a2 = evt.card) == null ? void 0 : _a2.anshu) && ((_b = evt == null ? void 0 : evt.targets) == null ? void 0 : _b.length) == ((_d = (_c = evt.getParent()) == null ? void 0 : _c.triggeredTargets4) == null ? void 0 : _d.length);
      }).step(async (event2, trigger2, player2) => {
        delete trigger2.card.anshu;
        trigger2.getParent().targets = trigger2.getParent().targets.sortBySeat(target);
        trigger2.getParent().triggeredTargets4 = trigger2.getParent().triggeredTargets4.sortBySeat(target);
      });
      await player.chooseUseTarget({ name: "wugu", isCard: true, anshu: true }, true);
    },
    group: "staranshu_draw",
    subSkill: {
      draw: {
        audio: "staranshu",
        trigger: { global: "phaseEnd" },
        getIndex(event, player) {
          return game.filterPlayer((current) => {
            return current.hasHistory("lose", (evt) => {
              for (var i in evt.gaintag_map) {
                if (evt.gaintag_map[i].includes("staranshu")) {
                  return true;
                }
              }
              return false;
            });
          }).sortBySeat();
        },
        filter(event, player, name, target) {
          return target.countCards("h") < target.maxHp;
        },
        logTarget(event, player, name, target) {
          return target;
        },
        check(event, player, name, target) {
          return get.attitude(player, target) > 0;
        },
        prompt2: "\u4EE4\u5176\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09",
        async content(event, trigger, player) {
          const target = event.targets[0];
          const num = Math.min(5, target.maxHp - target.countCards("h"));
          if (num > 0) {
            await target.draw(num);
          }
        }
      },
      remove: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("staranshu");
        },
        trigger: { player: "gainAfter" },
        filter(event, player) {
          return event.getParent("staranshu", true) && event.getParent("wugu", true);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.addGaintag(trigger.cards, "staranshu");
        }
      }
    }
  },
  starkuangzuo: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "water",
    filterTarget: true,
    async content(event, trigger, player) {
      var _a, _b;
      player.awakenSkill(event.name);
      const target = event.target;
      const list = ["starchengfeng"];
      if (target.isZhu2() && !target.getSkills(null, false, false).filter((skill) => {
        var info = get.info(skill);
        if (!info || info.charlotte || !info.zhuSkill || get.skillInfoTranslation(skill, player).length == 0) {
          return false;
        }
        return true;
      }).length) {
        list.push("startongyin");
      }
      await target.addSkills(list);
      const targets = game.filterPlayer((current) => current != target && current.countCards("he"));
      let targetx;
      if (!targets.length) {
        return;
      } else if (targets.length == 1) {
        targetx = targets[0];
      } else {
        const result2 = await player.chooseTarget(`\u4EE4\u53E6\u4E00\u540D\u89D2\u8272\u5C06\u724C\u7F6E\u4E8E${get.translation(target)}\u6B66\u5C06\u724C\u4E0A`, true, function(card, player2, target2) {
          return target2 != get.event().gainer && target2.countCards("he");
        }).set("gainer", target).set("ai", (target2) => {
          return -get.attitude(get.player(), target2) * target2.countCards("he");
        }).forResult();
        if ((_a = result2 == null ? void 0 : result2.targets) == null ? void 0 : _a.length) {
          targetx = result2.targets[0];
        } else {
          return;
        }
      }
      let suits = [];
      for (let card of targetx.getCards("he")) {
        suits.add(get.suit(card));
      }
      const result = await targetx.chooseCard("he", true, suits.length).set("complexCard", true).set("filterCard", (card) => {
        return ui.selected.cards.every((cardx) => get.suit(cardx) != get.suit(card));
      }).forResult();
      if ((_b = result == null ? void 0 : result.cards) == null ? void 0 : _b.length) {
        const next = target.addToExpansion(result.cards, targetx, "give");
        next.gaintag.add("starchengfeng");
        await next;
      }
    },
    ai: {
      order: 10,
      result: {
        target: 1
      }
    },
    derivation: ["starchengfeng", "startongyin"]
  },
  starchengfeng: {
    marktext: "\u5321",
    intro: {
      name: "\u5321\u795A",
      markcount: "expansion",
      content: "expansion"
    },
    audio: 2,
    usable: 1,
    enable: "chooseToUse",
    filter(event, player) {
      for (const name of ["shan", "wuxie"]) {
        if (name == "wuxie") {
          let info = event.info_map;
          if (info && player != info.target) {
            continue;
          }
        } else if (!event.respondTo) {
          continue;
        }
        const color = name == "shan" ? "red" : "black";
        if (!event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
          continue;
        }
        if (player.getExpansions("starchengfeng").some((card) => get.color(card) == color)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u627F\u5949", player.getExpansions("starchengfeng"), "hidden");
      },
      filter(button, player) {
        const card = button.link;
        if (!game.checkMod(card, player, "unchanged", "cardEnabled2", player)) {
          return false;
        }
        const evt = _status.event.getParent();
        const name = get.color(card) == "red" ? "shan" : "wuxie";
        return evt.filterCard(get.autoViewAs({ name }, [card]), player, evt);
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        var player = _status.event.player;
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          audio: "starchengfeng",
          selectCard: -1,
          position: "x",
          filterCard: (card) => card == lib.skill.starchengfeng_backup.card,
          viewAs(cards2, player2) {
            const name = get.color(cards2[0]) == "red" ? "shan" : "wuxie";
            return { name };
          },
          card: links[0]
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u5F53\u505A" + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    hiddenCard(player, name) {
      const color = name == "shan" ? "red" : "black";
      if (player.getExpansions("starchengfeng").some((card) => get.color(card) == color)) {
        return true;
      }
    },
    ai: {
      respondShan: true,
      skillTagFilter(player, tag) {
        if (player.getExpansions("starchengfeng").some((card) => get.color(card) == "red")) {
          return true;
        }
      },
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
    group: "starchengfeng_use",
    subSkill: {
      backup: {},
      use: {
        audio: "starchengfeng",
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          let colors = [];
          for (let card of player.getExpansions("starchengfeng")) {
            colors.add(get.color(card));
          }
          return event.skill == "starchengfeng_backup" && colors.length < 2;
        },
        prompt2: "\u5C06\u724C\u5806\u9876\u4E00\u5F20\u724C\u7F6E\u5165\u201C\u5321\u795A\u201D",
        async content(event, trigger, player) {
          player.addToExpansion(get.cards(1), "gain2").gaintag.add("starchengfeng");
        }
      }
    }
  },
  startongyin: {
    trigger: {
      player: "damageEnd"
    },
    filter(event, player) {
      var _a;
      if (!event.source || !event.card) {
        return false;
      }
      if (event.source == player) {
        return false;
      }
      if (event.source.group == player.group) {
        return (_a = event.cards) == null ? void 0 : _a.length;
      }
      return event.source.countCards("he");
    },
    zhuSkill: true,
    logTarget: "source",
    async content(event, trigger, player) {
      let next;
      if (trigger.source.group == player.group) {
        next = player.addToExpansion(trigger.cards, "gain2");
      } else {
        const result = await player.choosePlayerCard(trigger.source, "he", true).forResult();
        next = player.addToExpansion(result.cards, trigger.source, "give");
      }
      next.gaintag.add("starchengfeng");
      await next;
    }
  },
  //马铁
  dczhuiwang: {
    mod: {
      globalFrom(from, to) {
        if (from.hp >= to.hp) {
          return -Infinity;
        }
      }
    }
  },
  dcquxian: {
    audio: 2,
    trigger: { player: ["phaseBegin", "phaseEnd"] },
    async content(event, trigger, player) {
      var _a;
      const card = get.cardPile2("sha");
      if (card) {
        await player.gain(card, "gain2");
      }
      const next = player.chooseTarget(true, "\u9A71\u9669\uFF1A\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u5176\u7684\u89D2\u8272\u53EF\u4EE5\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011", lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        return -get.attitude(player2, target);
      });
      next.set(
        "targetprompt2",
        next.targetprompt2.concat([
          (target) => {
            if (!target.isIn() || !target.classList.contains("selectable")) {
              return;
            }
            return `\u9A71\u9669${game.countPlayer((current) => target.inRangeOf(current))}`;
          }
        ])
      );
      const result = await next.forResult();
      if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
        const target = result.targets[0];
        player.line(target);
        const targets = game.filterPlayer((current) => current.inRange(target)).sortBySeat();
        if (!targets.length) {
          return;
        }
        let num = 0;
        const sha = [], nosha = [];
        while (targets.length) {
          const current = targets.shift();
          const { bool } = await current.chooseToUse(
            function(card2, player2, event2) {
              if (get.name(card2) != "sha") {
                return false;
              }
              return lib.filter.filterCard.apply(this, arguments);
            },
            "\u9A71\u9669\uFF1A\u662F\u5426\u5BF9" + get.translation(target) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F"
          ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card2, player2, target2) {
            if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
              return false;
            }
            return lib.filter.targetEnabled.apply(this, arguments);
          }).set("sourcex", target).set("addCount", false).forResult();
          if (bool) {
            sha.push(current);
            num++;
          } else {
            nosha.push(current);
          }
        }
        if (num > 0) {
          await player.draw({ num });
        }
        if (!target.hasHistory("damage", (evt) => evt.getParent().type == "card" && evt.getParent(4) == event) && sha.length && nosha.length) {
          player.line(nosha, "green");
          await game.doAsyncInOrder(nosha, async (targetx, i) => targetx.loseHp(sha.length));
        }
      }
    }
  },
  //韩嵩
  dcyinbi: {
    audio: 2,
    mod: {
      targetInRange(card, player) {
        if (!game.hasPlayer((current) => current != player && current.countCards("h") == player.countCards("h"))) {
          return true;
        }
      },
      cardUsable(card, player) {
        if (!game.hasPlayer((current) => current != player && current.countCards("h") == player.countCards("h"))) {
          return Infinity;
        }
      },
      maxHandcardBase(player) {
        if (_status.dcyinbi) {
          return;
        }
        _status.dcyinbi = true;
        const num = Math.max(...game.filterPlayer().map((target) => target.getHandcardLimit()));
        delete _status.dcyinbi;
        return num;
      }
    }
  },
  dcshuaiyan: {
    audio: 2,
    trigger: {
      global: ["phaseDrawEnd", "phaseDiscardEnd"]
    },
    filter(event, player) {
      const num = player.countCards("h");
      if (event.player == player) {
        return game.hasPlayer((current) => {
          return current.countCards("h") == num;
        });
      }
      return event.player.countCards("h") == num;
    },
    async cost(event, trigger, player) {
      const num = player.countCards("h");
      if (trigger.player == player) {
        const count = game.countPlayer((current) => {
          return current.countCards("h") == num;
        });
        event.result = await player.chooseBool(get.prompt(event.skill), `\u6478${get.cnNumber(count)}\u5F20\u724C`).forResult();
      } else {
        event.result = await player.chooseBool(get.prompt(event.skill, trigger.player), "\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u6216\u6478\u4E00\u5F20\u724C").forResult();
        event.result.targets = [trigger.player];
      }
    },
    async content(event, trigger, player) {
      if (trigger.player == player) {
        const num = player.countCards("h");
        const count = game.countPlayer((current) => {
          return current.countCards("h") == num;
        });
        await player.draw(count);
        return;
      }
      const target = event.targets[0], goon = target.countDiscardableCards(player, "he");
      let result;
      if (goon) {
        result = await player.discardPlayerCard(target, "he", "\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF0C\u5426\u5219\u6478\u4E00\u5F20\u724C").set("ai", (button) => {
          const { player: player2, target: target2 } = get.event();
          if (get.effect(target2, { name: "guohe_copy2" }, player2, player2) > 0) {
            return get.buttonValue(button);
          }
          return 0;
        }).set("target", target).forResult();
      } else {
        result = { bool: false };
      }
      if (!(result == null ? void 0 : result.bool)) {
        await player.draw();
      }
    }
  },
  //侧肘
  dcshefu: {
    audio: 2,
    trigger: {
      global: "damageBefore"
    },
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    filter(event, player) {
      if (!event.source || event.source == event.player || ![event.source, event.player].includes(player)) {
        return false;
      }
      const evt = event.getParent(2);
      return evt && evt.name == "useCard";
    },
    forced: true,
    logTarget(event, player) {
      return event.source == player ? event.player : event.source;
    },
    async content(event, trigger, player) {
      var _a;
      if (!((_a = trigger.cards) == null ? void 0 : _a.length)) {
        trigger.cancel();
        return;
      }
      const evt = trigger.getParent(2);
      const cards2 = evt.cards.filter((card) => {
        var _a2;
        if ((_a2 = trigger.source._start_cards) == null ? void 0 : _a2.includes(card)) {
          return true;
        }
        return trigger.source.getAllHistory("gain", (evt2) => {
          return evt2.cards.includes(card);
        }).length;
      });
      trigger.num = Math.min(
        5,
        cards2.length + cards2.reduce((sum, card) => {
          var _a2;
          let num = 0, history = trigger.source.actionHistory;
          for (let i = history.length - 1; i >= 0; i--) {
            if (history[i].gain.some((evtx) => evtx.cards.includes(card))) {
              break;
            }
            if (history[i].isRound) {
              num++;
            }
            if (i == 0 && ((_a2 = trigger.source._start_cards) == null ? void 0 : _a2.includes(card))) {
              num--;
            }
          }
          return sum + num;
        }, 0)
      );
    },
    ai: {
      effect: {
        target(card, player, target) {
          var _a, _b, _c;
          if (target == player || !get.tag(card, "damage")) {
            return;
          }
          if (((_a = card.name) == null ? void 0 : _a.endsWith("damage")) && lib.card[(_b = _status.event) == null ? void 0 : _b.name]) {
            if (!(((_c = _status.event) == null ? void 0 : _c.cards) || []).length) {
              return "zerotarget";
            }
          } else {
            if (!(card.cards || []).length) {
              return "zerotarget";
            }
          }
        },
        player() {
          return lib.skill.dcshefu.ai.effect.target.apply(this, arguments);
        }
      }
    },
    subSkill: {
      mark: {
        charlotte: true,
        silent: true,
        popup: false,
        firstDo: true,
        init(player, skill) {
          var _a;
          const cards2 = player.getCards("h");
          get.info(skill).onremove(player, skill);
          if (cards2.length) {
            for (const card of cards2) {
              let num = 1, history = player.actionHistory;
              for (let i = history.length - 1; i >= 0; i--) {
                if (history[i].gain.some((evtx) => evtx.cards.includes(card))) {
                  break;
                }
                if (history[i].isRound) {
                  num++;
                }
                if (i == 0 && ((_a = player._start_cards) == null ? void 0 : _a.includes(card))) {
                  num--;
                }
              }
              num = Math.min(5, num);
              game.broadcastAll((card2) => {
                card2.addGaintag(skill + num);
              }, card);
            }
          }
        },
        onremove(player, skill) {
          for (let i = 1; i < 6; i++) {
            player.removeGaintag(skill + i);
          }
        },
        trigger: {
          player: "gainAfter",
          global: ["loseAsyncAfter", "roundStart"]
        },
        filter(event, player, name) {
          var _a, _b;
          return name == "roundStart" || ((_b = (_a = event.getg) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.length);
        },
        async content(event, trigger, player) {
          get.info(event.name).init(player, event.name);
        }
      }
    }
  },
  dcpigua: {
    audio: 2,
    trigger: { source: "damageSource" },
    filter(event, player) {
      if (event.player == player) {
        return false;
      }
      return event.num > 1 && event.player.isIn() && event.player.countCards("he") && game.roundNumber > 0;
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      let result = await player.gainPlayerCard(target, "he", [1, game.roundNumber]).set("prompt", get.prompt2(event.skill, target)).set("logSkill", [event.skill, target]).forResult();
      result.bool = Boolean((result.cards || []).length);
      event.result = result;
    },
    popup: false,
    async content(event, trigger, player) {
      player.addTempSkill("dcpigua_effect");
      player.addGaintag(event.cards, "dcpigua_effect");
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
        },
        mod: {
          ignoredHandcard(card) {
            if (card.hasGaintag("dcpigua_effect")) {
              return true;
            }
          },
          cardDiscardable(card, _, name) {
            if (name == "phaseDiscard" && card.hasGaintag("dcpigua_effect")) {
              return false;
            }
          }
        }
      }
    }
  },
  //星张昭
  starzhongyan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("starzhongyan").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target.countCards("h");
    },
    async content(event, trigger, player) {
      const target = event.targets[0], topCards = get.cards(3);
      await game.cardsGotoOrdering(topCards);
      await player.showCards(topCards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5FE0\u8A00\u3011");
      if (!target.countCards("h")) {
        return;
      }
      const result = await target.chooseToMove("\u5FE0\u8A00\uFF1A\u4EA4\u6362\u5176\u4E2D\u4E00\u5F20\u724C", true).set("list", [
        ["\u724C\u5806\u9876", topCards],
        ["\u4F60\u7684\u624B\u724C", target.getCards("h")]
      ]).set("filterMove", (from, to, moved) => {
        if (typeof to == "number") {
          return false;
        }
        var player2 = _status.event.player;
        var hs = player2.getCards("h");
        var changed = hs.filter(function(card) {
          return !moved[1].includes(card);
        });
        var changed2 = moved[1].filter(function(card) {
          return !hs.includes(card);
        });
        var pos1 = moved[0].includes(from.link) ? 0 : 1, pos2 = moved[0].includes(to.link) ? 0 : 1;
        if (pos1 == pos2) {
          return false;
        }
        if (changed.length < 1) {
          return true;
        }
        if (pos1 == 0) {
          if (changed.includes(from.link)) {
            return true;
          }
          return changed2.includes(to.link);
        }
        if (changed2.includes(from.link)) {
          return true;
        }
        return changed.includes(to.link);
      }).set("filterOk", (moved) => {
        return moved[0].filter((card) => get.owner(card)).length == 1;
      }).set("processAI", function(list) {
        var cards1 = list[0][1].slice(), cards2 = list[1][1].slice();
        var card1 = cards1.slice().sort((a, b) => get.value(b) - get.value(a))[0];
        var card2 = cards2.slice().sort((a, b) => get.value(a) - get.value(b))[0];
        if (card1 && card2) {
          var index1 = cards1.indexOf(card1), index2 = cards2.indexOf(card2);
          cards1[index1] = card2;
          cards2[index2] = card1;
        }
        return [cards1, cards2];
      }).forResult();
      if (result.bool) {
        const lose = result.moved[0].slice();
        const gain = result.moved[1].slice().filter((i) => !get.owner(i));
        if (lose.some((i) => get.owner(i))) {
          await target.lose(
            lose.filter((i) => get.owner(i)),
            ui.special
          );
        }
        await game.cardsGotoPile(lose.slice().reverse(), "insert");
        game.updateRoundNumber();
        if (gain.length) {
          await target.gain(gain, "draw");
        }
        if (lose.map((card) => get.color(card)).toUniqued().length == 1) {
          const chosen = [], list = player != target ? [target, player] : [target];
          for (const current of list) {
            const goon = game.hasPlayer((i) => i.countGainableCards(current, "ej"));
            const choices = [];
            const choiceList = ["\u56DE\u590D1\u70B9\u4F53\u529B", "\u83B7\u5F97\u573A\u4E0A\u4E00\u5F20\u724C"];
            if (current.isDamaged() && !chosen.includes("\u9009\u9879\u4E00")) {
              choices.push("\u9009\u9879\u4E00");
            } else {
              choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
            }
            if (goon && !chosen.includes("\u9009\u9879\u4E8C")) {
              choices.push("\u9009\u9879\u4E8C");
            } else {
              choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
            }
            if (!choices.length) {
              continue;
            }
            const control = choices.length == 1 ? choices[0] : (await current.chooseControl(choices).set("choiceList", choiceList).set("prompt", "\u5FE0\u8A00\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => {
              const player2 = get.player();
              const eff2 = get.recoverEffect(player2, player2, player2);
              return eff2 ? 0 : 1;
            }).forResult()).control;
            chosen.push(control);
            if (control == "\u9009\u9879\u4E00") {
              await current.recover();
            } else {
              const { targets } = await current.chooseTarget("\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u573A\u4E0A\u7684\u4E00\u5F20\u724C", true, (card, player2, target2) => {
                const targetx = get.event().targetx;
                return target2.countGainableCards(targetx, "ej") > 0;
              }).set("ai", (target2) => {
                const player2 = get.player();
                let att = get.attitude(player2, target2);
                if (att < 0) {
                  att = -Math.sqrt(-att);
                } else {
                  att = Math.sqrt(att);
                }
                return att * lib.card.shunshou.ai.result.target(player2, target2);
              }).set("targetx", current).forResult();
              await current.gainPlayerCard(targets[0], "ej", true);
            }
          }
        }
      } else {
        await game.cardsGotoPile(topCards.slice().reverse(), "insert");
        game.updateRoundNumber();
      }
    },
    ai: {
      order: 8,
      result: {
        player: 1,
        target: 1
      }
    }
  },
  starjinglun: {
    audio: 2,
    trigger: {
      global: "damageSource"
    },
    filter(event, player) {
      const target = event.source;
      return target && target.isIn() && get.distance(player, target) <= 1;
    },
    check(event, player) {
      return get.attitude(player, event.source) > 0;
    },
    usable: 1,
    logTarget: "source",
    async content(event, trigger, player) {
      const target = trigger.source, num = target.countCards("e");
      if (num) {
        await target.draw(num);
      }
      await player.useSkill("starzhongyan", [target]);
    },
    derivation: "starzhongyan"
  },
  //星孙坚
  starruijun: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing()) {
          return num;
        }
        if (get.tag(card, "recover")) {
          if (player.needsToDiscard()) {
            return num / 3;
          }
          return 0;
        }
        if (player.hasSkill("starruijun_effect")) {
          return num;
        }
        const info = get.info(card);
        if (info == null ? void 0 : info.toself) {
          return num;
        }
        if (game.hasPlayer((cur) => {
          return player.canUse(card, cur, true, true) && get.attitude(player, cur) < 0 && get.effect(cur, card, player, player) > 0 && get.damageEffect(cur, player, player) > 0 && !cur.hasSkillTag("filterDamage", null, {
            player,
            card
          });
        })) {
          return num + 2;
        }
        return num / 10;
      }
    },
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player) {
      if (!player.isPhaseUsing() || player.hasHistory("useCard", (evt) => {
        if (evt === event.getParent()) {
          return false;
        }
        const targets = evt.targets;
        return evt.isPhaseUsing() && targets.some((target) => target !== player);
      })) {
        return false;
      }
      return event.isFirstTarget && (event.targets || []).some((target) => target !== player && target.isIn());
    },
    locked: false,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.name.slice(0, -5)), `\u9009\u62E9\u5176\u4E2D\u4E00\u540D\u76EE\u6807\u89D2\u8272\uFF0C\u6478${get.cnNumber(player.getDamagedHp() + 1)}\u5F20\u724C\uFF0C\u4EE4\u6240\u6709\u9664\u5176\u5916\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u5728\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u4E14\u4F60\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3\u9010\u6B21\u589E\u52A0\u3002`, (card, player2, target) => {
        return target != player2 && get.event().getTrigger().targets.includes(target) && target.isIn();
      }).set("ai", (target) => {
        const player2 = get.player(), original = get.event().original, draw = 1 + player2.getDamagedHp();
        if (Array.isArray(original)) {
          if (original.includes(target)) {
            return -get.attitude(player2, target);
          }
          return 0;
        }
        if (get.attitude(player2, target) >= 0) {
          return draw * get.effect(player2, { name: "draw" }, player2, player2) - original;
        }
        let shas = player2.getCardUsable("sha"), filterDamage = target.hasSkillTag("filterDamage", null, {
          player: player2
        }), idx = filterDamage ? 1 : 0;
        return player2.countCards("hs", (card) => {
          if (get.info(card).toself || !player2.canUse(card, target, false, true)) {
            return 0;
          }
          let eff = get.effect(target, card, player2, player2);
          if (eff <= 0) {
            return 0;
          }
          if (card.name === "sha" && shas-- <= 0) {
            return 0;
          }
          if (!get.tag(card, "damage") || get.type(card, null, player2) === "delay") {
            return eff;
          }
          if (!filterDamage && idx < 3) {
            idx += 0.65;
          }
          return eff * idx;
        }) + draw * get.effect(player2, { name: "draw" }, player2, player2) - original;
      }).set(
        "original",
        (function() {
          const cards2 = player.getCards("hs");
          let shas = player.getCardUsable("sha"), damage = trigger.targets.filter((tar) => {
            return get.attitude(player, tar) < 0 && get.damageEffect(tar, player, player) > 0 && !tar.hasSkillTag("filterDamage", null, {
              player
            });
          }).map((i) => [i, 0]), eff = 0;
          for (let card of cards2) {
            if (card.name === "sha" && shas-- <= 0) {
              continue;
            }
            if (get.info(card).toself) {
              continue;
            }
            if (get.tag(card, "damage") && get.type(card, null, player) !== "delay") {
              for (let arr of damage) {
                if (player.canUse(card, arr[0], false, true) && get.effect(arr[0], card, player, player) > 0) {
                  arr[1]++;
                  if (arr[1] > 4) {
                    return damage.filter((cur) => {
                      return cur[1] > 3;
                    }).map((i) => i[0]);
                  }
                }
              }
            }
            let val = player.getUseValue(card, true, true);
            if (val <= 0) {
              continue;
            }
            eff += val;
          }
          return eff;
        })()
      ).forResult();
    },
    async content(event, trigger, player) {
      await player.draw(player.getDamagedHp() + 1);
      player.addTempSkill("starruijun_effect", "phaseChange");
      player.markAuto("starruijun_effect", event.targets[0]);
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (!target || target === player || player._starruijun_effect_use || !player.isPhaseUsing() || player.countSkill("starruijun")) {
            return;
          }
          player._starruijun_effect_use = true;
          if (get.attitude(player, target) < 0 && get.damageEffect(target, player, player) > 0 && !target.hasSkillTag("filterDamage", null, {
            player,
            card
          })) {
            delete player._starruijun_effect_use;
            return [1, 1 + player.getDamagedHp(), 1, -1.8 * player.countCards("hs", (i) => get.tag(i, "damage") && get.type(i) != "delay")];
          }
          delete player._starruijun_effect_use;
        }
      },
      threaten(player, target) {
        if (target.hp < 3) {
          return 9 / (1 + target.getHp());
        }
        return 1 + 0.3 * target.getDamagedHp();
      }
    },
    subSkill: {
      effect: {
        audio: "starruijun",
        trigger: {
          source: "damageBegin2"
        },
        filter(event, player) {
          if (!player.getStorage("starruijun_effect").includes(event.player)) {
            return false;
          }
          let evt = event.getParent("phaseUse");
          return evt && player.hasHistory("sourceDamage", (evt2) => {
            return evt2.source === player && evt2.player === event.player && evt2.getParent("phaseUse") === evt;
          });
        },
        charlotte: true,
        forced: true,
        onremove: true,
        async content(event, trigger, player) {
          let num = 1;
          const evts = player.getHistory("sourceDamage", (evt) => {
            return evt.source === player && evt.player === trigger.player && evt.getParent("phaseUse") === trigger.getParent("phaseUse");
          });
          if (evts.length) {
            num += evts.lastItem.num;
          }
          trigger.num = Math.min(5, num);
        },
        ai: {
          damageBonus: true,
          skillTagFilter(player, tag, arg) {
            if (tag !== "damageBonus") {
              return false;
            }
            return arg && arg.target && player.hasHistory("sourceDamage", (evt) => {
              return evt.source === player && evt.player === arg.target && evt.getParent("phaseUse") === _status.event.getParent("phaseUse");
            });
          },
          effect: {
            player(card, player, target) {
              if (!target || !player.getStorage("starruijun_effect").includes(target) || !get.tag(card, "damage")) {
                return;
              }
              return [2.5, 0, 2.5, 0];
            }
          }
        },
        mod: {
          inRange(from, to) {
            if (!from.getStorage("starruijun_effect").includes(to)) {
              return false;
            }
          },
          targetInRange(card, player, target) {
            if (player.getStorage("starruijun_effect").includes(target)) {
              return true;
            }
          }
        }
      }
    }
  },
  stargangyi: {
    audio: 2,
    trigger: {
      source: "damage"
    },
    silent: true,
    forced: true,
    group: "stargangyi_recover",
    async content(event, trigger, player) {
      player.addTempSkill("stargangyi_access");
    },
    ai: {
      halfneg: true
    },
    subSkill: {
      recover: {
        audio: "stargangyi",
        trigger: {
          player: "recoverBegin"
        },
        filter(event, player) {
          const evt = event.getParent(3);
          if (!player.isDying() || evt.type !== "dying") {
            return false;
          }
          return ["tao", "jiu"].includes(event.getParent().name);
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.num++;
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (target.hp <= 0 && get.tag(card, "recover")) {
                return 2;
              }
            }
          }
        }
      },
      access: {
        charlotte: true
      }
    },
    mod: {
      cardEnabled(card, player) {
        if (player.hasSkill("stargangyi_access")) {
          return;
        }
        if (player === _status.currentPhase && card.name === "tao") {
          return false;
        }
      },
      cardSavable(card, player) {
        if (player.hasSkill("stargangyi_access")) {
          return;
        }
        if (player === _status.currentPhase && card.name === "tao") {
          return false;
        }
      }
    }
  },
  //李傕郭汜
  xiongsuan: {
    audio: 2,
    enable: "phaseUse",
    filterTarget: true,
    filterCard: lib.filter.cardDiscardable,
    position: "h",
    usable: 1,
    async content(event, trigger, player) {
      const target = event.target;
      await target.damage();
      await player.draw(3);
      if (target != player) {
        await player.loseHp();
      }
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          let res = 2 * get.effect(player, { name: "draw" }, player, player);
          if (player.hp <= 1 && !player.hasCard((i) => {
            let name = get.name(i, player);
            if (name != "tao" && name != "jiu") {
              return false;
            }
            return lib.filter.cardSavable(i, player, player);
          }, "hs")) {
            res = -res / 2;
          }
          if (player !== target) {
            res += get.effect(player, { name: "losehp" }, player, player);
          }
          return res;
        },
        target(player, target) {
          return get.damageEffect(target, player, target);
        }
      }
    }
  },
  // 星夏侯霸
  starweigu: {
    audio: 2,
    trigger: {
      player: "useCardToPlayer",
      target: "useCardToTarget"
    },
    filter(event, player) {
      var _a;
      if (!get.is.damageCard(event.card)) {
        return false;
      }
      if (((_a = event.targets) == null ? void 0 : _a.length) !== 1) {
        return false;
      }
      if (!player.hasCards("he", (card) => get.info("starweigu").isSelf(card, player) && lib.filter.cardDiscardable(card, player, "starweigu"))) {
        return false;
      }
      return true;
    },
    async cost(event, trigger, player) {
      let prompt = "\u5F03\u7F6E\u4E00\u5F20\u53EF\u6307\u5B9A\u81EA\u5DF1\u4E3A\u76EE\u6807\u7684\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879:";
      if (player.getStorage("starweigu", false)) {
        prompt += "<span class=text center>1\u3001\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3\uFF1B</span>";
      } else {
        prompt += "<span class=text center>1\u3001\u79FB\u52A8\u573A\u4E0A\u4E00\u5F20\u724C\uFF1B</span>";
      }
      prompt += "2\u3001\u4EE4\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u6240\u6709\u89D2\u8272\u4E5F\u6210\u4E3A\u6B64\u724C\u76EE\u6807\uFF08\u4E0D\u5305\u62EC\u6B64\u724C\u4F7F\u7528\u8005\uFF09\u3002\u6B64\u724C\u7ED3\u7B97\u540E\u82E5\u724C\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u4E24\u5F20\u724C\u3002";
      event.result = await player.chooseToDiscard({
        prompt: get.prompt("starweigu"),
        prompt2: prompt,
        filterCard: get.info("starweigu").isSelf,
        position: "he",
        ai(card) {
          return get.value(card);
        },
        chooseonly: true
      }).forResult();
    },
    getTargets(card, player, source) {
      return game.filterPlayer((current) => {
        if (player === current || source == current) {
          return false;
        }
        if (!player.inRange(current)) {
          return false;
        }
        return lib.filter.targetEnabled2(card, source, current);
      });
    },
    isSelf(card, player, evt = get.event()) {
      const info = get.info(card);
      if (info.toself) {
        return true;
      }
      return lib.filter.targetEnabled3(card, player, player);
    },
    async content(event, trigger, player) {
      var _a, _b;
      await player.discard({ cards: event.cards });
      const choiceList = [];
      if (!player.getStorage("starweigu", false)) {
        if (player.canMoveCard()) {
          choiceList.push(["move", "\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C"]);
        }
      } else {
        choiceList.push(["damage", "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3"]);
      }
      const source = trigger.player == player ? player : trigger.player;
      const targets = get.info("starweigu").getTargets(trigger.card, player, source);
      choiceList.push(["addtarget", `\u4EE4\u653B\u51FB\u8303\u56F4\u5185\u7684\u6240\u6709\u89D2\u8272\uFF08${targets.length ? get.translation(targets) : "\u6EDA\u6728"}\uFF09\u6210\u4E3A${get.translation(trigger.card)}\u7684\u989D\u5916\u76EE\u6807`]);
      if (choiceList.length) {
        let choice;
        if (choiceList.length == 2) {
          const result = await player.chooseButton({
            createDialog: ["\u9009\u62E9\u4E00\u9879\uFF1A", [choiceList, "textbutton"]],
            selectButton: 1,
            forced: true,
            ai(button) {
              const player2 = get.player();
              const { card, targets: targets2 } = get.event();
              if (button.link === "move") {
                return 1;
              } else if (button.link === "damage") {
                for (const current of game.filterPlayer((current2) => current2 !== player2)) {
                  if (get.damageEffect(current, player2, player2) > 0) {
                    return 666;
                  }
                }
              } else if (button.link === "addtarget") {
                let num = 0;
                targets2.forEach((target) => num += get.effect(target, { name: card.name }, player2, player2));
                return num;
              }
              return 0;
            }
          }).set("choiceList", choiceList).set("targets", targets).set("card", trigger.card).forResult();
          choice = (_a = result == null ? void 0 : result.links) == null ? void 0 : _a[0];
        } else {
          choice = choiceList[0][0];
        }
        if (choice === "move") {
          await player.moveCard({
            prompt: "\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C",
            forced: true
          });
        } else if (choice === "damage") {
          const result = await player.chooseTarget({
            prompt: "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3",
            ai(target) {
              return -get.attitude(get.player(), target);
            }
          }).forResult();
          if (result.bool && ((_b = result.targets) == null ? void 0 : _b.length)) {
            await result.targets[0].damage({
              num: 2,
              source: player
            });
          }
        } else if (choice === "addtarget") {
          trigger.targets.addArray(targets.filter((target) => target.isIn()));
        }
      }
      player.when({ global: "useCardAfter" }).filter((evt) => evt.card === trigger.card).then(async (event2, trigger2, player2) => {
        if (!game.hasGlobalHistory("everything", (evt) => evt.name === "damage" && evt.card === trigger2.card)) {
          await player2.loseHp();
          await player2.draw(2);
        }
      });
    }
  },
  starjuefa: {
    //批量改名前记得这里有starweigu
    audio: 2,
    enable: "phaseUse",
    skillAnimation: true,
    limited: true,
    animationColor: "red",
    manualConfirm: true,
    filter(event, player) {
      return !player.getStorage("starweigu", false);
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addSkill("starjuefa_effect");
    },
    subSkill: {
      effect: {
        audio: "starjuefa",
        charlotte: true,
        forced: true,
        init(player, skill) {
          player.setStorage("starweigu", true);
          player.addSkill("starjuefa_remove");
          player.markAuto("starjuefa_remove", "die");
        },
        trigger: {
          source: "dieAfter"
        },
        async content(event, trigger, player) {
          var _a;
          player.unmarkAuto("starjuefa_remove", "die");
          if ((_a = trigger.reason) == null ? void 0 : _a.getParent("starweigu")) {
            const num1 = player.countCards("h");
            const num2 = player.maxHp;
            const num3 = player.hp;
            if (num1 > num2) {
              await player.chooseToDiscard({
                selectCard: num1 - num2
              });
            } else if (num1 < num2) {
              await player.drawTo(num2);
            }
            if (num3 != num2) {
              await player.recover({ num: num2 - num3 });
            }
          }
        }
      },
      remove: {
        audio: "starjuefa",
        charlotte: true,
        forced: true,
        trigger: {
          player: "phaseEnd"
        },
        async content(event, trigger, player) {
          if (!player.getStorage("starjuefa_remove").includes("remove")) {
            player.markAuto("starjuefa_remove", "remove");
          } else {
            player.setStorage("starweigu", false);
            player.removeSkill("starjuefa_effect");
            player.removeSkill("starjuefa_remove");
            if (player.getStorage("starjuefa_remove").includes("die")) {
              if (player.hp > 0) {
                await player.loseHp(player.getHp());
              }
            }
          }
        }
      }
    }
  },
  //张春华
  starliangyan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    chooseButton: {
      dialog(event, player) {
        const name = get.translation(event.result.targets[0]);
        const list = ["\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u5176\u5F03\u7F6E\u4E00\u5F20\u724C", "\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5176\u6478\u4E00\u5F20\u724C", "\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u5176\u5F03\u7F6E\u4E24\u5F20\u724C", "\u4F60\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u5176\u6478\u4E24\u5F20\u724C"].map((item, i) => [i, item]);
        const dialog = ui.create.dialog(`\u6881\u71D5\uFF1A\u8BF7\u9009\u62E9\u4F60\u4E0E${name}\u8981\u6267\u884C\u7684\u9009\u9879`, [list.slice(0, 2), "tdnodes"], [list.slice(2, 4), "tdnodes"], "hidden");
        return dialog;
      },
      filter(button, player) {
        const link = button.link;
        if (link % 2 === 0) {
          return true;
        }
        return player.countDiscardableCards(player, "he") >= (link + 1) / 2;
      },
      check(button) {
        const player = get.player(), target = get.event().getParent().result.targets[0];
        const link = button.link;
        if (get.attitude(player, target) <= 0 && link === 2) {
          return 100;
        }
        const ph = player.countCards("h"), th = target.countCards("h");
        if (link % 2 === 0) {
          const num = link / 2 + 1;
          if (ph + num === th - num) {
            return 10;
          }
        } else {
          const num = (link + 1) / 2;
          if (ph - num === th + num) {
            return 10;
          }
        }
        return 5;
      },
      backup(links) {
        return {
          audio: "starliangyan",
          target: get.event().result.targets[0],
          link: links[0],
          filterTarget(card, player, target) {
            return target === lib.skill.starliangyan_backup.target;
          },
          selectTarget: -1,
          async content(content, trigger, player) {
            const target = lib.skill.starliangyan_backup.target;
            const link = lib.skill.starliangyan_backup.link;
            const num = link <= 1 ? 1 : 2;
            const fn = ["draw", "chooseToDiscard"];
            if (link % 2 === 1) {
              fn.reverse();
            }
            await player[fn[0]](num, true, "he");
            await target[fn[1]](num, true, "he");
            if (player.countCards("h") === target.countCards("h")) {
              const skipper = [player, target][link % 2];
              skipper.skip("phaseDiscard");
              game.log(skipper, "\u8DF3\u8FC7\u4E86\u4E0B\u4E00\u4E2A", "#y\u5F03\u724C\u9636\u6BB5");
            }
          }
        };
      },
      prompt(links) {
        return "\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u4EE5\u6267\u884C\u6548\u679C";
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order(item, player) {
        if (!game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0) && game.hasPlayer((current) => get.attitude(player, current) <= 0)) {
          return 10;
        }
        if (game.hasPlayer((current) => {
          const del = player.countCards("h") - current.countCards("h"), toFind = [2, 4].find((num) => Math.abs(del) === num);
          if (toFind === 4 && del < 0 && get.attitude(player, current) <= 0) {
            return true;
          }
          return false;
        })) {
          return 10;
        }
        return 1;
      },
      result: {
        target(player, target) {
          const del = player.countCards("h") - target.countCards("h"), toFind = [2, 4].find((num) => Math.abs(del) === num);
          if (toFind) {
            return -del * (get.attitude(player, target) * Math.min(3, target.countCards("h"))) * toFind / 10;
          }
          return -1;
        }
      }
    }
  },
  starminghui: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return player.isMinHandcard() || player.isMaxHandcard();
    },
    direct: true,
    async content(event, trigger, player) {
      var _a, _b, _c;
      let logged = false;
      if (player.isMinHandcard()) {
        const card = new lib.element.VCard({
          name: "sha",
          isCard: true
        });
        const result = await player.chooseUseTarget(`###${get.prompt("starminghui")}###\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011`, card, false, "nodistance").set("logSkill", "starminghui").forResult();
        if (result == null ? void 0 : result.bool) {
          logged = true;
        }
      }
      const num = player.countCards("h");
      if (player.isMaxHandcard() && num > 0) {
        const maxNum = (_a = game.findPlayer((current) => {
          if (current === player) {
            return false;
          }
          return !game.hasPlayer((current2) => {
            if (current2 === player) {
              return false;
            }
            return current2.countCards("h") > current.countCards("h");
          });
        })) == null ? void 0 : _a.countCards("h");
        if (!maxNum || !player.hasDiscardableCards(player, "h")) {
          return;
        }
        const leastDiscardNum = num - maxNum + 1;
        const prompt = logged ? `\u662F\u5426\u5C06\u624B\u724C\u5F03\u7F6E\u81F3\u4E0D\u4E3A\u6700\u591A\uFF1F` : get.prompt("starminghui");
        const next = player.chooseToDiscard(prompt, `\u5F03\u7F6E${get.cnNumber(leastDiscardNum)}\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B`, "allowChooseAll").set("selectCard", leastDiscardNum).set(
          "goon",
          game.hasPlayer((current) => get.recoverEffect(current, get.player(), get.player()))
        ).set("ai", (card) => {
          if (!get.event().goon) {
            return 0;
          }
          if (get.tag(card, "recover")) {
            return 0;
          }
          if (ui.selected.cards.length === get.event().selectCard[0] - 1) {
            return 6.5 - get.value(card);
          }
          return 4 - get.value(card);
        });
        if (!logged) {
          next.set("logSkill", "starminghui");
        }
        const result = await next.forResult();
        if (!(result == null ? void 0 : result.bool) || !((_b = result.cards) == null ? void 0 : _b.length)) {
          return;
        }
        if (!player.isUnderControl(true) && !player.isOnline()) {
          await game.delayx();
        }
        if (game.hasPlayer((current) => current.isDamaged())) {
          const result2 = await player.chooseTarget("\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B", (card, player2, target) => {
            return target.isDamaged();
          }).set("ai", (target) => get.recoverEffect(target, get.player(), get.player())).forResult();
          if ((_c = result2 == null ? void 0 : result2.targets) == null ? void 0 : _c.length) {
            const target = result2.targets[0];
            player.line(target, "green");
            await target.recover();
          }
        }
      }
    }
  },
  //星袁绍
  starxiaoyan: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: [
        "enterGame"
        /*,'logSkill'*/
      ]
    },
    filter(event, player) {
      if (!game.hasPlayer((current) => current != player)) {
        return false;
      }
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      let targets = game.filterPlayer((current) => current != player).sortBySeat();
      player.line(targets);
      for (const target of targets) {
        await target.damage("fire");
      }
      targets = targets.filter((i) => i.isIn());
      if (targets.length) {
        for (const target of targets) {
          if (!target.countCards("he")) {
            continue;
          }
          const { bool } = await target.chooseToGive("he", player).set("prompt", "\u662F\u5426\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u724C" + (target.isDamaged() ? "\u5E76\u56DE\u590D1\u70B9\u4F53\u529B" : "") + "\uFF1F").set("ai", (card) => {
            const target2 = get.event().player, player2 = get.event().target;
            const att = get.attitude(target2, player2);
            if (get.recoverEffect(target2, target2, target2) <= 0) {
              if (att <= 0) {
                return -get.value(card);
              }
              return 0;
            }
            return 7 - get.value(card);
          }).set("target", player).forResult();
          if (bool) {
            await target.recover();
          }
        }
      }
    }
  },
  starzongshi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      const cards2 = player.getCards("h", (card) => {
        const type = get.type(card, null, player);
        if (type != "basic" && type != "trick") {
          return false;
        }
        return lib.filter.cardUsable(card, player) && game.hasPlayer((target) => {
          return lib.filter.targetEnabled2(card, player, target);
        });
      });
      if (!cards2.length) {
        return false;
      }
      return cards2.some((card) => {
        const cardss = player.getCards("h", (cardx) => card != cardx && get.suit(card, player) == get.suit(cardx, player));
        return cardss.length && !cardss.some((cardx) => !game.checkMod(cardx, player, "unchanged", "cardEnabled2", player));
      });
    },
    filterCard(card, player) {
      if (ui.selected.cards.length) {
        return false;
      }
      const cards2 = player.getCards("h", (card2) => {
        const type = get.type(card2, null, player);
        if (type != "basic" && type != "trick") {
          return false;
        }
        return lib.filter.cardUsable(card2, player) && game.hasPlayer((target) => {
          return lib.filter.targetEnabled2(card2, player, target);
        });
      });
      if (!cards2.includes(card)) {
        return false;
      }
      const cardss = player.getCards("h", (cardx) => card != cardx && get.suit(card, player) == get.suit(cardx, player));
      return cardss.length && !cardss.some((cardx) => !game.checkMod(cardx, player, "unchanged", "cardEnabled2", player));
    },
    selectCard: [1, 2],
    complexCard: true,
    check(card) {
      const player = get.event().player, select = get.copy(get.info(card).selectTarget);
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
      const cards2 = player.getCards("h", (cardx) => card != cardx && get.suit(card, player) == get.suit(cardx, player));
      let targets = game.filterPlayer((target) => lib.filter.targetEnabled2(card, player, target) && get.effect(target, card, player, player) > 0);
      const max = range[1], max2 = Math.min(cards2.length, targets.length);
      if (max > max2) {
        return 0;
      }
      targets = targets.sort((a, b) => get.effect(b, card, player, player) - get.effect(a, card, player, player)).slice(0, max2);
      const sum = targets.reduce((num, target) => num + get.effect(target, card, player, player), 0);
      if (max == -1) {
        if (game.filterPlayer((target) => {
          return lib.filter.targetEnabled2(card, player, target);
        }).reduce((num, target) => num + get.effect(target, card, player, player), 0) > sum) {
          return 0;
        }
      }
      return sum;
    },
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const card = event.cards[0], cards2 = player.getCards("h", (cardx2) => card != cardx2 && get.suit(card, player) == get.suit(cardx2, player));
      await player.showCards([card], get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u7EB5\u52BF\u3011");
      const cardx = new lib.element.VCard({
        name: get.name(card, player),
        nature: get.nature(card, player),
        cards: cards2
      });
      const { bool, targets } = await player.chooseTarget((card2, player2, target) => {
        return lib.filter.targetEnabled2(get.event().cardx, player2, target);
      }, true).set("cardx", cardx).set("selectTarget", [1, cards2.length]).set("prompt", "\u8BF7\u9009\u62E9" + (game.hasNature(cardx) ? get.translation(get.nature(cardx)) : "") + "\u3010" + get.translation(cardx) + "\u3011\uFF08" + get.translation(cards2) + "\uFF09\u7684\u76EE\u6807").set("ai", (target) => {
        const player2 = get.event().player, card2 = get.event().cardx;
        return get.effect(target, card2, player2, player2);
      }).forResult();
      if (bool) {
        player.useCard(cardx, cards2, targets.sortBySeat());
      }
    },
    ai: {
      order: 9,
      result: { player: 1 }
    }
  },
  starjiaowang: {
    audio: 2,
    trigger: { global: "roundEnd" },
    filter(event, player) {
      const history = game.getAllGlobalHistory();
      for (let i = history.length - 1; i >= 0; i--) {
        const evt = history[i]["everything"];
        for (let j = evt.length - 1; j >= 0; j--) {
          if (evt[j].name == "die") {
            return false;
          }
        }
        if (history[i].isRound) {
          break;
        }
      }
      return true;
    },
    forced: true,
    derivation: "starxiaoyan",
    async content(event, trigger, player) {
      await player.loseHp();
      if (game.hasPlayer((current) => current != player)) {
        player.useResult({ skill: "starxiaoyan" }, event);
      }
    }
  },
  staraoshi: {
    audio: 2,
    zhuSkill: true,
    global: "staraoshi_global",
    derivation: "starzongshi",
    subSkill: {
      global: {
        audio: "staraoshi",
        forceaudio: true,
        enable: "phaseUse",
        filter(event, player) {
          return player.group == "qun" && game.hasPlayer((target) => lib.skill.staraoshi.subSkill.global.filterTarget(null, player, target));
        },
        filterTarget(card, player, target) {
          return target != player && target.hasZhuSkill("staraoshi");
        },
        prompt() {
          const player = get.event().player;
          const targets = game.filterPlayer((target) => lib.skill.staraoshi.subSkill.global.filterTarget(null, player, target));
          return "\u4EA4\u7ED9" + get.translation(targets) + (targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : "") + "\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u53D1\u52A8\u4E00\u6B21\u3010\u7EB5\u52BF\u3011";
        },
        filterCard: true,
        check(card) {
          const player = get.event().player;
          const target = game.filterPlayer((target2) => {
            return lib.skill.staraoshi.subSkill.global.filterTarget(null, player, target2);
          }).sort((a, b) => b.countCards("h") - a.countCards("h"))[0];
          return target.getUseValue(card);
        },
        discard: false,
        lose: false,
        delay: false,
        usable: 1,
        async content(event, trigger, player) {
          const target = event.target, info = get.info("starzongshi");
          await player.give(event.cards, target);
          const { bool, cards: cards2 } = await target.chooseCard(info.position, (card, player2) => {
            return get.event().info.filterCard(card, player2);
          }).set("info", info).set("ai", (card) => get.event().info.check(card)).set("selectCard", [1, 2]).set("complexCard", true).set("prompt", get.prompt("starzongshi")).set("prompt2", lib.translate.starzongshi_info.slice(8).slice(0, -1)).forResult();
          if (bool) {
            target.useResult({ skill: "starzongshi", cards: cards2 }, event);
          }
        },
        ai: {
          order: 9,
          result: {
            target(player, target) {
              return target.countCards("h") + 1;
            }
          }
        }
      }
    }
  },
  //星董卓
  starweilin: {
    audio: 2,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      if (_status.currentPhase !== player) {
        return false;
      }
      return !event.player.getHistory("damage").length && player.getHistory("useCard").length >= event.player.getHp();
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  starzhangrong: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.getHp() > 0;
    },
    direct: true,
    async content(event, trigger, player) {
      var str = get.cnNumber(player.getHp());
      var choiceList = ["\u4EE4\u81F3\u591A" + str + "\u540D\u4F53\u529B\u503C\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u5931\u53BB1\u70B9\u4F53\u529B", "\u4EE4\u81F3\u591A" + str + "\u540D\u624B\u724C\u6570\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u5F03\u7F6E\u4E00\u5F20\u624B\u724C"], list = ["cancel2"];
      if (game.hasPlayer((target) => {
        if (target == player) {
          return player.countCards("h", (card) => lib.filter.cardDiscardable(card, player));
        }
        return target.countCards("h") >= Math.max(1, player.countCards("h"));
      })) {
        list.unshift("\u5F03\u724C");
      } else {
        choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
      }
      list.unshift("\u6263\u8840");
      var result = await player.chooseControl(list).set("prompt", "###" + get.prompt("starzhangrong") + "###\u9009\u62E9\u5176\u4E2D\u4E00\u9879\u4EE4\u4EFB\u610F\u540D\u7B26\u5408\u6761\u4EF6\u7684\u89D2\u8272\u6267\u884C\uFF0C\u7136\u540E\u4F60\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u8FD9\u4E9B\u89D2\u8272\u4E2D\u6709\u672C\u56DE\u5408\u672A\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B").set("ai", () => {
        var player2 = _status.event.player;
        var controls = _status.event.controls.slice();
        var targets1 = game.filterPlayer(
          (target) => get.attitude(player2, target) < 0 && target.getHp() >= player2.getHp() && get.effect(target, { name: "losehp" }, player2, player2) > 0
          /*&&cards.some(card=>player.canUse(card,target))*/
        );
        _status.starzhangrong_check = true;
        var targets2 = game.filterPlayer(
          (target) => get.attitude(player2, target) < 0 && target.countCards("h") >= Math.max(1, player2.countCards("h")) && get.effect(target, { name: "guohe_copy2" }, player2, player2) > 0
          /*&&cards.some(card=>player.canUse(card,target))*/
        );
        delete _status.starzhangrong_check;
        [targets1, targets2].forEach((list2) => {
          list2.sort((a, b) => get.damageEffect(b) - get.damageEffect(a));
          list2 = list2.slice(0, Math.min(
            player2.getHp()
            /*,cards.length*/
          ));
        });
        if (!controls.includes("\u5F03\u724C")) {
          return 1 - get.sgn(targets1.length);
        }
        return Math.max(0, get.sgn(targets2.length - targets1.length));
      }).set("choiceList", choiceList).forResult();
      if (result.control != "cancel2") {
        var choice = result.index;
        var result2 = await player.chooseTarget([1, player.getHp()], "\u8BF7\u9009\u62E9\u3010\u638C\u620E\u3011\u7684\u76EE\u6807", "\u4EE4\u81F3\u591A" + str + "\u540D" + (choice ? "\u624B\u724C\u6570" : "\u4F53\u529B\u503C") + "\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u5404" + (choice ? "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C" : "\u5931\u53BB1\u70B9\u4F53\u529B"), (card, player2, target) => {
          var name = _status.event.card.name;
          if (name == "guohe_copy2") {
            if (target == player2) {
              return player2.countCards("h", (card2) => lib.filter.cardDiscardable(card2, player2));
            }
            return target.countCards("h") >= Math.max(1, player2.countCards("h"));
          }
          return target.getHp() >= player2.getHp();
        }).set("ai", (target) => {
          var player2 = _status.event.player;
          if (get.attitude(player2, target) >= 0) {
            return 0;
          }
          return get.effect(target, _status.event.card, player2, player2);
        }).set("card", { name: choice ? "guohe_copy2" : "losehp" }).forResult();
        if (result2.bool) {
          var targets = result2.targets.sortBySeat();
          player.logSkill("starzhangrong", targets);
          targets.forEach((target) => {
            target.addTempSkill("starzhangrong_threaten");
            if (choice) {
              target.chooseToDiscard("h", true);
            } else {
              target.loseHp();
            }
          });
          player.draw(targets.length);
          player.when("phaseEnd").step(async () => {
            targets.forEach((target) => target.removeSkill("starzhangrong_threaten"));
            var targetx = targets.filter((target) => !target.getHistory("damage").length);
            if (targetx.length) {
              targetx.forEach((target) => target.chat("\u4E50"));
              player.popup("\u676F\u5177");
              await player.loseHp();
              return;
            }
            player.popup("\u6D17\u5177");
          });
        }
      }
    },
    global: "starzhangrong_check",
    subSkill: {
      check: {
        mod: {
          canBeDiscarded(card, player, target) {
            if (!_status.starzhangrong_check) {
              return;
            }
            if (player.hasSkill("starzhangrong") && get.position(card) != "h") {
              return false;
            }
          }
        }
      },
      threaten: {
        charlotte: true,
        trigger: { player: "damageEnd" },
        firstDo: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.removeSkill("starzhangrong_threaten");
        },
        ai: { threaten: 114514 + 1919810 },
        mark: true,
        markimage: "image/card/sha.png",
        intro: { content: "\u6211\u8FD8\u6CA1\u53D7\u5230\u4F24\u5BB3\u54DF\uFF01" }
      }
    }
  },
  starhaoshou: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      return event.player != player && event.card.name == "jiu" && player.isDamaged() && event.player.group == "qun";
    },
    direct: true,
    zhuSkill: true,
    async content(event, trigger, player) {
      var target = trigger.player;
      var result = await target.chooseBool(get.prompt("starhaoshou", player), "\u4EE4" + get.translation(player) + "\u56DE\u590D1\u70B9\u4F53\u529B").set("choice", get.recoverEffect(player, target, target) > 0).forResult();
      if (result.bool) {
        target.line(player);
        player.logSkill("starhaoshou");
        player.recover(target);
      }
    },
    //global:'starhaoshou_global',
    subSkill: {
      global: {
        audio: "starhaoshou",
        forceaudio: true,
        filter(event, player) {
          if (!player.countCards("hes", (card) => {
            if (get.position(card) == "h" && _status.connectMode) {
              return true;
            }
            return get.name(card) == "jiu";
          })) {
            return false;
          }
          return event.type == "dying" && event.dying && event.dying != player && event.dying.hp <= 0 && event.dying.hasZhuSkill("starhaoshou") && player.group == "qun";
        },
        filterCard(card, player) {
          return get.name(card) == "jiu";
        },
        check: () => 1,
        viewAs: { name: "tao" },
        position: "hes",
        prompt() {
          return "\u5C06\u4E00\u5F20\u3010\u9152\u3011\u5F53\u4F5C\u3010\u6843\u3011\u5BF9" + get.translation(_status.event.dying) + "\u4F7F\u7528";
        },
        ai: {
          save: true,
          skillTagFilter(player, arg, target) {
            if (!player.countCards("hes", (card) => {
              if (get.position(card) == "h" && _status.connectMode) {
                return true;
              }
              return get.name(card) == "jiu";
            }) || player == target || !target.hasSkill("starhaoshou") || player.group != "qun") {
              return false;
            }
          }
        }
      }
    }
  },
  //星袁术
  starcanxi: {
    audio: 2,
    trigger: {
      global: ["phaseBefore", "roundStart"],
      player: "enterGame"
    },
    filter(event, player, name) {
      if (name === "roundStart") {
        return player.getSkills().some((skill) => skill.indexOf("starcanxi_") === 0);
      }
      return event.name !== "phase" || game.phaseNumber === 0;
    },
    forced: true,
    async content(event, trigger, player) {
      if (event.triggername !== "roundStart") {
        const list = game.filterPlayer().reduce((list2, target) => list2.add(target.group), []);
        list.sort((a, b) => lib.group.indexOf(a) - lib.group.indexOf(b));
        const lacks = lib.group.filter((group2) => group2 !== "shen" && !list.includes(group2));
        list.forEach((group2) => lib.skill.starcanxi.create(group2, player));
        if (lacks.length) {
          await player.gainMaxHp(lacks.length);
        }
        return;
      }
      const groups = player.getSkills().filter((skill2) => skill2.indexOf("starcanxi_") === 0).map((group2) => group2.slice(10));
      groups.sort((a, b) => lib.group.indexOf(a) - lib.group.indexOf(b));
      const result = await player.chooseButton({
        createDialog: [
          '###\u6B8B\u73BA###<div class="text center">\u8BF7\u9009\u62E9\u52BF\u529B\u548C\u6548\u679C</div>',
          [groups.map((group2) => [group2, lib.translate[`${group2}2`] || lib.translate[group2]]), "tdnodes"],
          [
            [
              ["wangsheng", '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010\u5984\u751F\u3011</div><div>\u88AB\u9009\u62E9\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1\u4E14\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u95F4\u7684\u8DDD\u79BB-1</div></div>'],
              ["xiangsi", '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">\u3010\u5411\u6B7B\u3011</div><div>\u5176\u4ED6\u88AB\u9009\u62E9\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u56DE\u590D\u4F53\u529B\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u4E14\u6BCF\u56DE\u5408\u5BF9\u4F60\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\u65E0\u6548</div></div>']
            ],
            "textbutton"
          ]
        ],
        selectButton: 2,
        forced: true,
        filterButton: (button) => {
          const effects = ["wangsheng", "xiangsi"];
          if (!ui.selected.buttons.length) {
            return true;
          }
          return effects.includes(ui.selected.buttons[0].link) !== effects.includes(button.link);
        },
        ai: (button) => {
          const currentPlayer = _status.event.player;
          const map = _status.event.map;
          const effects = ["wangsheng", "xiangsi"];
          const getNum = (group2, effect) => {
            let num = 0;
            const sgn = effect === "wangsheng" ? 1.05 : -1;
            game.countPlayer((current) => {
              if (!(current === currentPlayer && sgn === -1) && current.group === group2) {
                num += get.sgn(get.attitude(currentPlayer, current)) * sgn;
              }
            });
            return num;
          };
          const list = [];
          for (const group2 of map) {
            for (const effect of effects) {
              list.push([group2, effect]);
            }
          }
          list.sort((a, b) => getNum(b[0], b[1]) - getNum(a[0], a[1]));
          return button.link === list[0][0] || button.link === list[0][1] ? 1 : 0;
        }
      }).set("map", groups).forResult();
      if (!result.bool) {
        return;
      }
      const links = result.links.slice();
      if (!groups.includes(links[0])) {
        links.reverse();
      }
      const group = links[0];
      const skill = `starcanxi_${links[1]}`;
      const str = lib.translate[`${group}2`] || lib.translate[group];
      player.popup([str, skill]);
      game.log(player, "\u9009\u62E9\u4E86", `#g${str}`, "\u3001", `#y${get.translation(skill)}`);
      player.addTempSkill(skill, "roundStart");
      player.markAuto(skill, [group]);
    },
    create(group, player) {
      const skill = `starcanxi_${group}`;
      get.info("starcanxi").createSkill(skill);
      if (!_status.postReconnect.starcanxi) {
        _status.postReconnect.starcanxi = [get.info("starcanxi").createSkill, []];
      }
      _status.postReconnect.starcanxi[1].add(skill);
      player.addSkill(skill);
    },
    createSkill(skill) {
      if (!lib.skill[skill]) {
        game.broadcastAll((skill2) => {
          const group = skill2.slice("starcanxi_".length);
          lib.skill[skill2] = {
            mark: true,
            charlotte: true,
            onremove(player) {
              player.addMark("starpizhi", 1, false);
            },
            intro: { content: "\u7389\u73BA\u7684\u4E00\u89D2" }
          };
          lib.translate[skill2] = `\u6B8B\u73BA\xB7${get.translation(`${group}2`)}`;
          lib.skill[skill2].marktext = get.translation(group);
          lib.translate[`${skill2}_bg`] = get.translation(group);
        }, skill);
      }
    },
    subSkill: {
      wangsheng: {
        charlotte: true,
        onremove: true,
        trigger: { global: "damageBegin1" },
        filter(event, player) {
          if (!event.source || !player.getStorage("starcanxi_wangsheng").includes(event.source.group)) {
            return false;
          }
          return !event.source.getHistory("sourceDamage").length;
        },
        forced: true,
        logTarget: "source",
        async content(event, trigger, player) {
          trigger.num++;
        },
        group: "starcanxi_remove",
        global: "starcanxi_effect",
        intro: { content: "$\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1\u4E14\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u95F4\u7684\u8DDD\u79BB-1" }
      },
      xiangsi: {
        charlotte: true,
        onremove: true,
        trigger: { global: "recoverEnd" },
        filter(event, player) {
          if (!player.getStorage("starcanxi_xiangsi").includes(event.player.group) || event.player === player) {
            return false;
          }
          return game.getGlobalHistory("changeHp", (evt) => evt.getParent().name === "recover" && evt.player === event.player).map((evt) => evt.getParent()).indexOf(event) === 0;
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          await trigger.player.loseHp();
        },
        group: ["starcanxi_remove", "starcanxi_cancel"],
        global: "starcanxi_effect",
        intro: { content: "\u5176\u4ED6$\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u56DE\u590D\u4F53\u529B\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u4E14\u6BCF\u56DE\u5408\u5BF9\u4F60\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\u65E0\u6548" }
      },
      cancel: {
        charlotte: true,
        trigger: { global: "useCard" },
        filter(event, player) {
          if (!event.targets || !event.targets.includes(player) || !player.getStorage("starcanxi_xiangsi").includes(event.player.group) || event.player === player) {
            return false;
          }
          return event.player.getHistory("useCard", (evt) => evt.targets && evt.targets.includes(player)).indexOf(event) === 0;
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.excluded.add(player);
        }
      },
      effect: {
        mod: {
          globalFrom(from, to, distance) {
            if (game.hasPlayer((target) => target.getStorage("starcanxi_wangsheng").includes(from.group))) {
              return distance - 1;
            }
          }
        },
        ai: {
          effect: {
            player(card, player, target) {
              if (get.itemtype(card) !== "card" || !player || !target) {
                return;
              }
              const targets = game.filterPlayer((targetx) => targetx !== player && targetx.getStorage("starcanxi_xiangsi").includes(player.group));
              if (!targets.length) {
                return;
              }
              if (get.tag(card, "recover") && target === player && target.hp > 2) {
                return 0;
              }
              if (get.tag(card, "damage") && targets.includes(target)) {
                return 0.5;
              }
            }
          }
        }
      },
      remove: {
        charlotte: true,
        trigger: { player: "die" },
        forced: true,
        popup: false,
        firstDo: true,
        forceDie: true,
        async content(event, trigger, player) {
          player.removeSkill("starcanxi_wangsheng");
          player.removeSkill("starcanxi_xiangsi");
        }
      }
    }
  },
  starpizhi: {
    audio: 2,
    trigger: { player: "phaseEnd", global: "die" },
    filter(event, player) {
      if (event.name === "phase") {
        return player.hasMark("starpizhi");
      }
      if (!game.hasPlayer((current) => current !== event.player && current.group === event.player.group)) {
        return true;
      }
      if (!player.getStorage("starcanxi_wangsheng").includes(event.player.group) && !player.getStorage("starcanxi_xiangsi").includes(event.player.group)) {
        return false;
      }
      const groups = player.getSkills().filter((skill) => skill.indexOf("starcanxi_") === 0).map((group) => group.slice(10));
      return groups.includes(event.player.group);
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.name === "die") {
        const skills2 = player.getSkills().filter((skill) => skill.indexOf("starcanxi_") === 0 && skill.slice(10) === trigger.player.group);
        player.removeSkill(skills2);
      }
      await player.draw(player.countMark("starpizhi"));
      if (player.isDamaged() && trigger.name === "die") {
        await player.recover();
      }
    },
    intro: { content: "\u5DF2\u5931\u53BB#\u4E2A\u201C\u73BA\u89D2\u201D" },
    ai: { combo: "starcanxi" }
  },
  starzhonggu: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed;
    },
    forced: true,
    zhuSkill: true,
    async content(event, trigger, player) {
      const num = game.roundNumber >= game.countPlayer((current) => current.group === "qun") ? 2 : -1;
      trigger.num += num;
    }
  },
  //星曹仁
  starsujun: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      return player.countCards("h", { type: "basic" }) * 2 === player.countCards("h");
    },
    frequent: true,
    locked: false,
    async content(event, trigger, player) {
      await player.draw(2);
    },
    mod: {
      aiOrder(player, card, num) {
        const delta = player.countCards("h") - 2 * player.countCards("h", { type: "basic" });
        if (Math.abs(delta) !== 1) {
          return;
        }
        if (delta === 1 && get.type(card) !== "basic") {
          return delta + 10;
        }
        if (delta === -1 && get.type(card) === "basic") {
          return delta + 10;
        }
      }
    }
  },
  starlifeng: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      if (!event.filterCard(get.autoViewAs({ name: "sha", storage: { starlifeng: true } }, "unsure"), player, event) && !event.filterCard(get.autoViewAs({ name: "wuxie", storage: { starlifeng: true } }, "unsure"), player, event)) {
        return false;
      }
      return player.hasCard((card) => !player.getStorage("starlifeng_count").includes(get.color(card, player)), "hs");
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        if (event.filterCard(get.autoViewAs({ name: "sha", storage: { starlifeng: true } }, "unsure"), player, event)) {
          list.push(["\u57FA\u672C", "", "sha"]);
        }
        if (event.filterCard(get.autoViewAs({ name: "wuxie", storage: { starlifeng: true } }, "unsure"), player, event)) {
          list.push(["\u9526\u56CA", "", "wuxie"]);
        }
        const dialog = ui.create.dialog("\u783A\u950B", [list, "vcard"]);
        dialog.direct = true;
        return dialog;
      },
      check(button) {
        const player = _status.event.player;
        return _status.event.getParent().type === "phase" ? player.getUseValue({ name: button.link[2] }) : 1;
      },
      backup(links, player) {
        return {
          filterCard(card, player2) {
            return !player2.getStorage("starlifeng_count").includes(get.color(card, player2));
          },
          async precontent(event, trigger, player2) {
            player2.logSkill("starlifeng");
            event.getParent().addCount = false;
          },
          log: false,
          popname: true,
          viewAs: {
            name: links[0][2],
            storage: {
              starlifeng: true
            }
          },
          ai1(card) {
            const player2 = _status.event.player;
            const num = player2.countCards("h") - 2 * player2.countCards("h", { type: "basic" });
            if (player2.hasSkill("starsujin") && Math.abs(num) === 1) {
              if (num === 1 && get.type(card) !== "basic") {
                return 15 - get.value(card);
              }
              if (num === -1 && get.type(card) === "basic") {
                return 15 - get.value(card);
              }
            }
            return 7 - get.value(card);
          }
        };
      },
      prompt(links) {
        return `\u5C06\u4E00\u5F20\u672C\u56DE\u5408\u672A\u4F7F\u7528\u8FC7\u7684\u989C\u8272\u7684\u624B\u724C\u5F53\u505A\u3010${get.translation(links[0][2])}\u3011\u4F7F\u7528`;
      }
    },
    hiddenCard(player, name) {
      if (name === "wuxie") {
        return player.hasCards("hs", (card) => !player.getStorage("starlifeng_count").includes(get.color(card, player)) || _status.connectMode);
      }
    },
    ai: {
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond") {
          return false;
        }
        if (!player.hasCards("hs", (card) => !player.getStorage("starlifeng_count").includes(get.color(card, player)) || _status.connectMode)) {
          return false;
        }
      },
      order: 10,
      result: { player: 1 }
    },
    locked: false,
    mod: {
      cardUsable(card, player) {
        var _a;
        if ((_a = card == null ? void 0 : card.storage) == null ? void 0 : _a.starlifeng) {
          return Infinity;
        }
      }
    },
    group: "starlifeng_mark",
    subSkill: {
      mark: {
        charlotte: true,
        trigger: { global: "useCard1" },
        filter(event, player) {
          return !player.getStorage("starlifeng_count").includes(get.color(event.card));
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.addTempSkill("starlifeng_count");
          player.markAuto("starlifeng_count", [get.color(trigger.card)]);
        }
      },
      count: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //星孙尚香
  starsaying: {
    audio: 2,
    enable: "chooseToUse",
    hiddenCard(player, name) {
      if (player.getStorage("starsaying").includes(name)) {
        return false;
      }
      if (["shan", "sha"].includes(name)) {
        return player.hasCards("hs", (card) => get.type(card) === "equip" && player.canEquip(card, true));
      }
      if (["tao", "jiu"].includes(name)) {
        return player.hasCards("e");
      }
    },
    filter(event, player) {
      for (const name of ["shan", "sha"]) {
        if (player.getStorage("starsaying").includes(name)) {
          continue;
        }
        if (!player.hasCards("hs", (card) => get.type(card) === "equip" && player.canEquip(card, true))) {
          continue;
        }
        if (event.filterCard({ name, isCard: true }, player, event)) {
          return true;
        }
      }
      for (const name of ["tao", "jiu"]) {
        if (player.getStorage("starsaying").includes(name)) {
          continue;
        }
        if (!player.hasCards("e")) {
          continue;
        }
        if (event.filterCard({ name, isCard: true }, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        for (const name of ["shan", "sha"]) {
          if (player.getStorage("starsaying").includes(name)) {
            continue;
          }
          if (!player.hasCards("hs", (card) => get.type(card) === "equip" && player.canEquip(card, true))) {
            continue;
          }
          if (event.filterCard({ name, isCard: true }, player, event)) {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        for (const name of ["tao", "jiu"]) {
          if (player.getStorage("starsaying").includes(name)) {
            continue;
          }
          if (!player.hasCards("e")) {
            continue;
          }
          if (event.filterCard({ name, isCard: true }, player, event)) {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u98D2\u5F71", [list, "vcard"], "hidden");
      },
      check(button) {
        const player = _status.event.player;
        const card = { name: button.link[2], isCard: true };
        return player.getUseValue(card);
      },
      backup(links, player) {
        return {
          check(card) {
            return 1 / Math.max(0.1, get.value(card));
          },
          filterCard(card) {
            if (["sha", "shan"].includes(links[0][2])) {
              return get.position(card) !== "e" && get.type(card) === "equip" && player.canEquip(card, true);
            }
            return get.position(card) === "e";
          },
          position: "hes",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            suit: "none",
            number: null,
            isCard: true
          },
          popname: true,
          ignoreMod: true,
          async precontent(event, trigger, player2) {
            player2.logSkill("starsaying");
            const card = event.result.cards[0];
            player2.$give(card, player2, false);
            if (["sha", "shan"].includes(event.result.card.name)) {
              await player2.equip(card);
            } else {
              await player2.gain({ cards: [card], animate: "gain2" });
            }
            const viewAs = {
              name: event.result.card.name,
              nature: event.result.card.nature
            };
            event.result.card = viewAs;
            event.result.cards = [];
            if (!player2.storage.starsaying) {
              player2.when({ global: "roundStart" }).step(async () => {
                delete player2.storage.starsaying;
              });
            }
            player2.markAuto("starsaying", viewAs.name);
          }
        };
      },
      prompt(links, player) {
        const str = ["sha", "shan"].includes(links[0][2]) ? "\u4F7F\u7528\u4E00\u5F20\u88C5\u5907\u724C" : "\u83B7\u5F97\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C";
        return `${str}\uFF0C\u89C6\u4E3A\u4F7F\u7528${get.translation(links[0][3] || "")}${get.translation(links[0][2])}`;
      }
    },
    ai: {
      order() {
        const player = _status.event.player;
        const event = _status.event;
        if (event.filterCard({ name: "jiu" }, player, event) && get.effect(player, { name: "jiu" }) > 0) {
          return 6.3;
        }
        return 6.1;
      },
      skillTagFilter(player, tag, arg) {
        const name = tag === "respondSha" ? "sha" : "shan";
        if (player.getStorage("starsaying").includes(name)) {
          return false;
        }
        if (!player.hasCards("hs", (card) => get.type(card) === "equip" && player.canEquip(card, true))) {
          return false;
        }
      },
      result: {
        player: 1
      },
      respondSha: true,
      respondShan: true
    }
  },
  starjiaohao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") && game.hasPlayer((current) => lib.skill.starjiaohao.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player.canCompare(target) && player.countCards("e") >= target.countCards("e");
    },
    async content(event, trigger, player) {
      const target = event.target;
      const result = await player.chooseToCompare(target).forResult();
      if (result.winner) {
        const cards2 = [result.player, result.target].filterInD("d");
        const result2 = await player.chooseControl("cancel2").set("choiceList", ["\u4EE4" + get.translation(result.winner) + "\u83B7\u5F97" + (cards2.length ? get.translation(cards2) : "\u7A7A\u6C14"), "\u4EE4" + get.translation(result.winner) + "\u4F7F\u7528\u4E00\u5F20\u6740"]).set("ai", function() {
          return _status.event.check;
        }).set(
          "check",
          (function() {
            if (get.attitude(player, result.winner) <= 0) {
              return "cancel2";
            }
            if (!game.hasPlayer((current) => {
              return result.winner.canUse({ name: "sha" }, current, false) && get.effect(current, { name: "sha" }, result.winner, result.winner) > 0;
            }) || !cards2.length) {
              return "\u9009\u9879\u4E00";
            }
            let eff1 = result.winner.getUseValue({ name: "sha" }), eff2 = 0;
            for (let card of cards2) {
              eff2 += get.value(card, result.winner);
            }
            if (eff1 > eff2 * 2.5) {
              return "\u9009\u9879\u4E8C";
            }
            return "\u9009\u9879\u4E00";
          })()
        ).forResult();
        switch (result2.control) {
          case "\u9009\u9879\u4E8C": {
            const next = result.winner.chooseToUse("\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F", { name: "sha" }).set("filterTarget", function(card, player2, target2) {
              return lib.filter.filterTarget.apply(this, arguments);
            }).set("addCount", false);
            await next;
            break;
          }
          case "\u9009\u9879\u4E00": {
            await result.winner.gain(cards2, "gain2");
            break;
          }
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          var hs = player.getCards("h").sort(function(a, b) {
            return b.number - a.number;
          });
          var ts = target.getCards("h").sort(function(a, b) {
            return b.number - a.number;
          });
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (hs[0].number <= ts[0].number) {
            return 2;
          }
          if (player.countCards("h") >= target.countCards("h")) {
            return -10;
          }
          return -1;
        }
      }
    }
  },
  //十周年嵇康
  dcjuexiang: {
    derivation: "dccanyun",
    audio: "juexiang",
    trigger: { player: "die" },
    forced: true,
    locked: false,
    forceDie: true,
    skillAnimation: true,
    animationColor: "water",
    async content(event, trigger, player) {
      if (trigger.source && trigger.source.isIn()) {
        await trigger.source.discard({ cards: trigger.source.getCards("e") });
        await trigger.source.loseHp();
      }
      const result = await player.chooseTarget({
        prompt: "\u7EDD\u54CD\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u3016\u6B8B\u97F5\u3017\uFF1F",
        filterTarget: lib.filter.notMe,
        ai: (target2) => get.attitude(_status.event.player, target2)
      }).set("forceDie", true).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.line(target, "thunder");
      await target.addSkills("dccanyun");
    }
  },
  dccanyun: {
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((target) => lib.skill.dccanyun.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      const list = [player];
      player.getAllHistory("useSkill", (evt) => {
        if (evt.skill === "dccanyun") {
          list.addArray(evt.targets);
        }
      });
      return !list.includes(target) && !ui.selected.targets.length;
    },
    selectTarget: [1, 2],
    targetprompt(target) {
      const pe = _status.event.player.countCards("e", (card) => !ui.selected.cards.includes(card));
      const te = target.countCards("e");
      if (pe > te) {
        return "\u56DE\u590D\u4F53\u529B";
      }
      if (pe === te) {
        return "\u6478\u4E00\u5F20\u724C";
      }
      return "\u5931\u53BB\u4F53\u529B";
    },
    filterCard: true,
    position: "he",
    check(cardx) {
      const player = _status.event.player;
      const number = game.countPlayer((target) => {
        if (player === target) {
          return false;
        }
        const pe = player.countCards("e", (card) => card !== cardx && !ui.selected.cards.includes(card));
        const te = target.countCards("e");
        if (pe > te && target.isDamaged() && get.attitude(player, target) > 2) {
          return true;
        }
        if (pe < te && get.attitude(player, target) < 0) {
          return true;
        }
        return false;
      });
      if (ui.selected.cards.length < number) {
        return 6 - get.value(cardx);
      }
      return 0;
    },
    usable: 1,
    async content(event, trigger, player) {
      const { target } = event;
      const pe = player.countCards("e");
      const te = target.countCards("e");
      if (pe > te) {
        await target.recover();
        return;
      }
      if (pe === te) {
        await target.draw();
        return;
      }
      await target.loseHp();
    },
    async contentAfter(event, trigger, player) {
      if (player.hp === 1) {
        await player.draw();
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          const pe = player.countCards("e");
          const te = target.countCards("e");
          if (pe > te && target.isDamaged()) {
            return 2;
          }
          if (pe === te) {
            return 1;
          }
          if (pe < te) {
            return -2.5;
          }
          return 0;
        }
      }
    }
  },
  //董翓
  dcjiaoxia: {
    mod: {
      cardUsableTarget(card, player, target) {
        if (!player.isPhaseUsing()) {
          return;
        }
        if (card.name === "sha" && !player.getStorage("dcjiaoxia_mark").includes(target)) {
          return true;
        }
      },
      targetInRange(card, player, target) {
        if (!player.isPhaseUsing()) {
          return;
        }
        if (card.name === "sha" && !player.getStorage("dcjiaoxia_mark").includes(target)) {
          return true;
        }
      }
    },
    audio: 2,
    locked: false,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasCards("h");
    },
    check(event, player) {
      return player.hasCards("h", (card) => {
        return game.hasPlayer((target) => {
          const cardx = get.autoViewAs({ name: "sha" }, [card]);
          return player.canUse(cardx, target) && get.effect(target, cardx, player, player) > 0 && (!player.hasUseTarget(card) || player.hasValueTarget(card));
        });
      });
    },
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      player.addTempSkill("dcjiaoxia_viewas", "phaseUseAfter");
      player.addGaintag(cards2, "dcjiaoxia_viewas");
    },
    group: "dcjiaoxia_load",
    subSkill: {
      load: {
        charlotte: true,
        trigger: { player: "useCard1" },
        filter(event, player) {
          if (!player.isPhaseUsing()) {
            return false;
          }
          return event.card.name === "sha" && event.targets && event.targets.some((target) => !player.getStorage("dcjiaoxia_mark").includes(target));
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          if (trigger.addCount !== false) {
            trigger.addCount = false;
            const stat = player.getStat().card;
            const name = trigger.card.name;
            if (typeof stat[name] === "number") {
              stat[name]--;
            }
          }
          player.addTempSkill("dcjiaoxia_mark", "phaseUseAfter");
          player.markAuto(
            "dcjiaoxia_mark",
            trigger.targets.filter((target) => !player.getStorage("dcjiaoxia_mark").includes(target))
          );
        }
      },
      mark: {
        charlotte: true,
        onremove: true
      },
      viewas: {
        mod: {
          aiOrder(player, card, num) {
            if (get.itemtype(card) === "card" && card.hasGaintag("dcjiaoxia_viewas")) {
              return num + 1;
            }
          },
          cardname(card, player) {
            if (get.itemtype(card) === "card" && card.hasGaintag("dcjiaoxia_viewas")) {
              return "sha";
            }
          }
        },
        charlotte: true,
        onremove(player) {
          player.removeGaintag("dcjiaoxia_viewas");
        },
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return event.cards && event.cards.length === 1 && player.hasUseTarget(get.copy(event.cards[0])) && player.getHistory("lose", (evt) => {
            if ((evt.relatedEvent || evt.getParent()) !== event) {
              return false;
            }
            for (const i in evt.gaintag_map) {
              if (evt.gaintag_map[i].includes("dcjiaoxia_viewas")) {
                return true;
              }
            }
            return false;
          }).length && player.getHistory("sourceDamage", (evt) => evt.card === event.card).length && player.hasUseTarget(event.cards[0]);
        },
        direct: true,
        async content(event, trigger, player) {
          const card = trigger.cards[0];
          await player.chooseUseTarget({
            card,
            prompt: get.prompt("dcjiaoxia"),
            prompt2: `\u4F7F\u7528${get.translation(card)}`,
            addCount: false,
            logSkill: "dcjiaoxia"
          });
        }
      }
    }
  },
  dchumei: {
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    },
    onChooseToUse(event) {
      if (!game.online && !event.dchumei_num) {
        const player = event.player;
        const evtx = event.getParent("phaseUse");
        event.set(
          "dchumei_num",
          player.getHistory("sourceDamage", (evt) => evt.getParent("phaseUse") === evtx).reduce((sum, evt) => sum + evt.num, 0)
        );
      }
    },
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (typeof event.dchumei_num !== "number") {
        return false;
      }
      return game.hasPlayer((target) => lib.skill.dchumei.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      if (target.getHp() > _status.event.dchumei_num) {
        return false;
      }
      const list = player.getStorage("dchumei_used");
      if (!list.includes("draw")) {
        return true;
      }
      if (!list.includes("give") && target.countCards("he")) {
        return true;
      }
      if (!list.includes("recover") && target.isDamaged()) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const str = get.translation(target);
      const result = await player.chooseButton({
        createDialog: [
          "\u72D0\u9B45\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
          [
            [
              ["draw", `\u4EE4${str}\u6478\u4E00\u5F20\u724C`],
              ["give", `\u4EE4${str}\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C`],
              ["recover", `\u4EE4${str}\u56DE\u590D1\u70B9\u4F53\u529B`]
            ].filter((list) => {
              if (player.getStorage("dchumei_used").includes(list[0])) {
                return false;
              }
              if (list[0] === "give" && !target.countCards("he")) {
                return false;
              }
              if (list[0] === "recover" && target.isHealthy()) {
                return false;
              }
              return true;
            }),
            "textbutton"
          ]
        ],
        forced: true,
        filterButton: (button) => {
          const { player: player2, target: target2 } = get.event();
          if (player2.getStorage("dchumei_used").includes(button.link)) {
            return false;
          }
          if (button.link === "give" && !target2.countCards("he")) {
            return false;
          }
          if (button.link === "recover" && target2.isHealthy()) {
            return false;
          }
          return true;
        },
        ai: (button) => {
          const current = _status.event.player;
          const target2 = _status.event.target;
          switch (button.link) {
            case "draw": {
              return get.effect(target2, { name: "draw" }, current, current);
            }
            case "give": {
              return get.effect(target2, { name: "shunshou_copy2" }, current, current);
            }
            case "recover": {
              return get.recoverEffect(target2, current, current);
            }
          }
          return 0;
        }
      }).set("target", target).forResult();
      if (!result.bool) {
        return;
      }
      player.addTempSkill("dchumei_used", "phaseUseAfter");
      player.markAuto("dchumei_used", result.links);
      switch (result.links[0]) {
        case "draw": {
          await target.draw();
          return;
        }
        case "recover": {
          await target.recover();
          return;
        }
      }
      const giveResult = await target.chooseCard({
        prompt: `\u72D0\u9B45\uFF1A\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`,
        position: "he",
        forced: true
      }).forResult();
      if (!giveResult.bool) {
        return;
      }
      await player.gain({ cards: giveResult.cards, source: target, animate: "giveAuto" });
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          const list = player.getStorage("dchumei_used");
          if (!list.includes("draw")) {
            return 1;
          }
          if (!list.includes("give")) {
            return -1;
          }
          if (!list.includes("recover")) {
            return 1;
          }
        }
      }
    }
  },
  //魏关羽
  dcdanji: {
    audio: "danji",
    skillAnimation: true,
    animationColor: "water",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    derivation: ["mashu", "dcnuchen"],
    filter(event, player) {
      return player.countCards("hej") > player.getHp();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      const num = player.maxHp - player.hp;
      if (num) {
        await player.recover(num);
        await player.draw(num);
      }
      await player.addSkills(["mashu", "dcnuchen"]);
    },
    ai: {
      maixie: true,
      skillTagFilter: (player, tag, arg) => {
        if (tag === "maixie") {
          return player.hp >= 2 && !player.storage.dcdanji && !player.hasSkill("dcnuchen") && player.countCards("h") === player.hp;
        }
      },
      effect: {
        target: (card, player, target) => {
          let hs = target.countCards("h");
          if (target.hp < 3 || target.storage.dcdanji || target.hasSkill("dcnuchen") || hs > target.hp + 1) {
            return;
          }
          if (get.tag(card, "draw")) {
            return 1.6;
          }
          if (get.tag(card, "lose") || get.tag(card, "discard")) {
            return [1, -0.8];
          }
          if (hs === target.hp && get.tag(card, "damage")) {
            return [1, target.hp / 3];
          }
          if (hs > target.hp && target.hp > 3 && (card.name === "shan" || card.name === "wuxie")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  dcnuchen: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target.hasCards("h") && target !== player;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const { target } = event;
      const result = await player.choosePlayerCard({
        target,
        forced: true,
        position: "h"
      }).forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const card = result.cards[0];
      await player.showCards(card, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u6012\u55D4\u3011`);
      const suit = get.suit(card);
      const str = get.translation(suit);
      const num = (() => {
        const eff = get.damageEffect(target, player, player);
        if (eff <= 0) {
          return 0;
        }
        if (get.attitude(player, target) > 0) {
          return 1;
        }
        const cards3 = target.getCards("h", { suit });
        if (cards3.length > 2 || get.value(cards3) >= 6) {
          return 0;
        }
        if (!player.hasSkillTag("jueqing", false, target) && target.hasSkillTag("filterDamage", null, { player })) {
          return 1;
        }
        return Infinity;
      })();
      const result2 = await player.chooseToDiscard({
        prompt: `\u6012\u55D4\uFF1A\u662F\u5426\u5F03\u7F6E\u81F3\u5C11\u4E00\u5F20${str}\u724C\uFF1F`,
        prompt2: `\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u5BF9\u5176\u9020\u6210\u7B49\u91CF\u4F24\u5BB3\uFF1B\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\uFF0C\u83B7\u5F97\u5176\u6240\u6709${str}\u624B\u724C`,
        position: "he",
        filterCard: { suit },
        selectCard: [1, Infinity],
        allowChooseAll: true,
        ai: (card2) => {
          if (ui.selected.cards.length >= _status.event.num) {
            return 0;
          }
          return 6 - get.value(card2);
        }
      }).set("num", num).forResult();
      if (result2.bool && ((_b = result2.cards) == null ? void 0 : _b.length)) {
        await target.damage({ num: result2.cards.length, nocard: true });
        return;
      }
      const cards2 = target.getCards("h", { suit });
      if (cards2.length) {
        await player.gain({ cards: cards2, source: target, animate: "giveAuto", bySelf: true });
      }
    },
    ai: {
      expose: 0.4,
      order: 10,
      result: {
        target(player, target) {
          return -Math.sqrt(target.countCards("h"));
        }
      }
    }
  },
  //孟达
  dclibang: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    position: "he",
    filter(event, player) {
      return player.hasCard((card) => lib.filter.cardDiscardable(card, player, "dclibang"), "he") && game.countPlayer((current) => current !== player) >= 2;
    },
    filterTarget(card, player, target) {
      return target !== player;
    },
    selectTarget: 2,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      var _a;
      const { targets } = event;
      event.cardsx = [];
      targets.sortBySeat();
      for (const current of targets) {
        if (!current.hasCards("he")) {
          continue;
        }
        const result = await player.gainPlayerCard({
          target: current,
          position: "he",
          forced: true,
          visibleMove: true
        }).forResult();
        if (result.bool && ((_a = result.cards) == null ? void 0 : _a.length)) {
          event.cardsx.push(result.cards[0]);
        }
      }
      await player.judge().set("callback", lib.skill.dclibang.contentx);
    },
    async contentx(event, trigger, player) {
      const { card, color } = event.judgeResult;
      const parent = event.getParent(2);
      if (parent.cardsx.some((cardx) => get.color(cardx) === color)) {
        if (get.position(card, true) === "o") {
          await player.gain({
            cards: [card],
            animate: "gain2"
          });
        }
        const targets = parent.targets.filter((target) => player.canUse("sha", target));
        if (!targets.length) {
          return;
        }
        const result2 = await player.chooseTarget({
          prompt: "\u5229\u508D\uFF1A\u89C6\u4E3A\u5BF9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011",
          forced: true,
          filterTarget: (card2, player2, target) => _status.event.targets.includes(target),
          ai: (target) => get.effect(target, { name: "sha" }, player, player)
        }).set("targets", targets).forResult();
        if (result2.bool) {
          await player.useCard({
            card: { name: "sha", isCard: true },
            targets: [result2.targets[0]],
            addCount: false
          });
        }
        return;
      }
      const result = await player.chooseCardTarget({
        filterCard(card2) {
          return get.itemtype(card2) === "card";
        },
        filterTarget(card2, player2, target) {
          return _status.event.targets.includes(target);
        },
        selectCard: 2,
        targets: parent.targets,
        position: "he",
        prompt: "\u4EA4\u7ED9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u4E24\u5F20\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B",
        ai1(card2) {
          return 1;
        },
        ai2(target) {
          const player2 = _status.event.player;
          const card2 = ui.selected.cards[0];
          const val = get.value(card2, target);
          if (val > 0) {
            return get.attitude(player2, target) * 2;
          }
          return (val - 2) * get.attitude(player2, target);
        }
      }).forResult();
      if (result.bool) {
        await player.give(result.cards, result.targets[0]);
        return;
      }
      await player.loseHp();
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          if (get.attitude(player, target) > 0 && ui.selected.targets.length) {
            return 0.1;
          }
          return -1;
        }
      }
    }
  },
  dcwujie: {
    audio: 2,
    trigger: {
      player: "dieBefore"
    },
    forced: true,
    forceDie: true,
    logTarget: "source",
    filter(event, player) {
      var _a;
      return get.mode() == "identity" && ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source != player;
    },
    async content(event, trigger, player) {
      trigger.set("noDieAfter2", true);
    },
    group: "dcwujie_inf",
    subSkill: {
      inf: {
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          if (get.color(event.card) == "none" && event.addCount !== false) {
            return true;
          }
          return false;
        },
        async content(event, trigger, player) {
          trigger.addCount = false;
          const stat = player.getStat().card;
          const name = trigger.card.name;
          if (typeof stat[name] == "number") {
            stat[name]--;
          }
        }
      }
    },
    mod: {
      targetInRange(card, player) {
        const color = get.color(card);
        if (color === "none" || color === "unsure") {
          return true;
        }
      },
      cardUsable(card) {
        const color = get.color(card);
        if (color === "none" || color === "unsure") {
          return Infinity;
        }
      }
    }
  },
  //关宁
  dcxiuwen: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      return !player.getStorage("dcxiuwen").includes(event.card.name);
    },
    frequent: true,
    async content(event, trigger, player) {
      player.markAuto("dcxiuwen", [trigger.card.name]);
      await player.draw();
    },
    intro: { content: "\u5DF2\u4F7F\u7528\uFF1A$" }
  },
  oldlongsong: {
    audio: "dclongsong",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasCards("h");
    },
    getSkills(target, player, trigger) {
      return target.getSkills(null, false).filter((skill) => {
        const skills2 = game.expandSkills([skill]);
        return skills2.some((skillx) => {
          const info = get.info(skillx);
          if (!info || !info.enable || info.usable && !(info.usable >= 1)) {
            return false;
          }
          if (info.enable !== "phaseUse" && (!Array.isArray(info.enable) || !info.enable.includes("phaseUse"))) {
            return false;
          }
          if (info.viewAs && info.usable && info.usable !== 1) {
            return false;
          }
          if (info.juexingji || info.hiddenSkill || info.charlotte || info.limited || info.dutySkill) {
            return false;
          }
          if ((!info.usable || info.usable > 1) && info.filter) {
            let bool1;
            let bool2;
            let bool3;
            try {
              bool1 = info.filter(trigger, player);
              const num = player.getStat().skill[skillx];
              player.getStat().skill[skillx] = 1;
              bool2 = info.filter(trigger, player);
              if (!num) {
                delete player.getStat().skill[skillx];
              } else {
                player.getStat().skill[skillx] = num;
              }
              bool3 = !(bool1 && !bool2);
            } catch (e) {
              console.trace(e);
            }
            if (!bool1 && !bool2 && get.skillInfoTranslation(skill, player).indexOf("\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21") === -1) {
              return false;
            }
            if ((bool1 || bool2) && bool3) {
              return false;
            }
          }
          return true;
        });
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard: true,
        selectCard: 1,
        filterTarget(card, player2, target) {
          return player2 !== target;
        },
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          const trigger2 = _status.event.getTrigger();
          const player2 = _status.event.player;
          return lib.skill.oldlongsong.getSkills(target, player2, trigger2).length * 3 + att / 3;
        },
        prompt: get.prompt2(event.skill)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.line(target, "green");
      await player.give(event.cards, target);
      const skills2 = lib.skill.oldlongsong.getSkills(target, player, trigger);
      if (!skills2.length) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      target.disableSkill("oldlongsong_back", skills2);
      target.markAuto("oldlongsong_back", skills2);
      target.addTempSkill("oldlongsong_back", ["phaseUseAfter", "phaseAfter"]);
      const skillNames = skills2.map((skill) => `\u3010${get.translation(skill)}\u3011`).join("\u3001");
      game.log(target, "\u7684\u6280\u80FD", `#g${skillNames}`, "\u5931\u6548\u4E86");
      for (const skill of skills2) {
        player.addTempSkills(skill, ["phaseUseAfter", "phaseAfter"]);
      }
    },
    ai: { expose: 0.2 },
    subSkill: {
      back: {
        charlotte: true,
        onremove(player, skill) {
          const skills2 = player.getStorage("oldlongsong_back");
          for (const key of skills2) {
            game.log(player, "\u6062\u590D\u4E86\u6280\u80FD", `#g\u3010${get.translation(key)}\u3011`);
            delete player.storage[key];
          }
          player.enableSkill(skill);
          player.popup(skills2, "thunder");
        }
      }
    }
  },
  dclongsong: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.hasCards("h");
    },
    getSkills(target, skills2) {
      return (target && !skills2 ? target.getSkills(null, false) : skills2).filter((skill) => {
        const description = get.skillInfoTranslation(skill, target);
        if (description.indexOf("\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5") !== -1) {
          return true;
        }
        const expandedSkills = game.expandSkills([skill]);
        return expandedSkills.some((skillx) => {
          const info = get.info(skillx);
          if (!info || !info.enable) {
            return false;
          }
          if (info.enable !== "phaseUse" && info.enable !== "chooseToUse" && (!Array.isArray(info.enable) || !info.enable.includes("phaseUse") && !info.enable.includes("chooseToUse"))) {
            return false;
          }
          if (info.juexingji || info.hiddenSkill || info.charlotte || info.limited || info.dutySkill) {
            return false;
          }
          if (info.ai && info.ai.notemp) {
            return false;
          }
          return true;
        });
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard: { color: "red" },
        selectCard: 1,
        position: "he",
        filterTarget(card, player2, target) {
          return player2 !== target;
        },
        ai1(card) {
          return 6 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          return lib.skill.dclongsong.getSkills(target).length * 2 + att / 2.5;
        },
        prompt: get.prompt2(event.skill)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.line(target, "green");
      await player.give(event.cards, target);
      const skills2 = lib.skill.dclongsong.getSkills(target);
      if (!skills2.length) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      target.disableSkill("dclongsong_back", skills2);
      target.markAuto("dclongsong_back", skills2);
      player.addTempSkill("dclongsong_remove", ["phaseUseAfter", "phaseAfter"]);
      player.markAuto("dclongsong_remove", skills2);
      target.addTempSkill("dclongsong_back", ["phaseUseAfter", "phaseAfter"]);
      const skillNames = skills2.map((skill) => `\u3010${get.translation(skill)}\u3011`).join("\u3001");
      game.log(target, "\u7684\u6280\u80FD", `#g${skillNames}`, "\u5931\u6548\u4E86");
      for (const skill of skills2) {
        player.addTempSkills(skill, ["phaseUseAfter", "phaseAfter"]);
      }
    },
    ai: { expose: 0.2 },
    subSkill: {
      back: {
        charlotte: true,
        onremove(player, skill) {
          const skills2 = player.getStorage("dclongsong_back");
          for (const key of skills2) {
            game.log(player, "\u6062\u590D\u4E86\u6280\u80FD", `#g\u3010${get.translation(key)}\u3011`);
          }
          player.enableSkill(skill);
          player.popup(skills2, "thunder");
        }
      },
      remove: {
        trigger: { player: ["useSkill", "logSkillBegin"] },
        forced: true,
        charlotte: true,
        popup: false,
        onremove: true,
        filter(event, player) {
          const skill = get.sourceSkillFor(event);
          return player.getStorage("dclongsong_remove").includes(skill) && !player.getStockSkills(false, true).includes(skill);
        },
        async content(event, trigger, player) {
          const skill = get.sourceSkillFor(trigger);
          await player.removeSkills(skill);
          player.unmarkAuto("dclongsong_remove", [skill]);
        }
      }
    }
  },
  longsong: {
    audio: "dclongsong",
    trigger: { player: "phaseUseBegin" },
    getSkills(skills2, len) {
      skills2 = skills2.filter((skill) => {
        let str = get.skillInfoTranslation(skill, get.event().player);
        if (str.indexOf("\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5916") != -1) {
          return false;
        }
        if (str.indexOf("\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5") != -1) {
          return true;
        }
        let ss = game.expandSkills([skill]);
        if (ss.some((skillx) => {
          let info = get.info(skillx);
          if (!info || !info.enable) {
            return false;
          }
          if (info.enable != "phaseUse" && info.enable != "chooseToUse" && (!Array.isArray(info.enable) || !info.enable.includes("phaseUse") && !info.enable.includes("chooseToUse"))) {
            return false;
          }
          if (info.juexingji || info.hiddenSkill || info.charlotte || info.limited || info.dutySkill) {
            return false;
          }
          if (info.ai && info.ai.notemp) {
            return false;
          }
          return true;
        })) {
          return true;
        }
        return false;
      });
      if (len && !skills2.length) {
        if (!_status.characterlist) {
          game.initCharacterList();
        }
        let allList = _status.characterlist.slice(0);
        allList.randomSort();
        for (const name of allList) {
          const curSkills = lib.character[name][3];
          const filteredSkills = lib.skill.longsong.getSkills(curSkills);
          if (filteredSkills.length > 0) {
            return filteredSkills.randomGets(1);
          }
        }
      }
      return skills2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          if (target === player2) {
            return false;
          }
          const skills2 = lib.skill.longsong.getSkills(target.getSkills(null, false)).map((skill) => get.translation(skill));
          if (skills2.length) {
            target.prompt(skills2.join("<br>"));
          }
          return true;
        },
        filterCard: { color: "red" },
        selectCard: [0, 1],
        ai1(card) {
          const ai2 = get.event().ai2;
          if (game.hasPlayer((current) => {
            return ai2(current) > 0;
          })) {
            return -1 - get.value(card);
          }
          return 6 - get.value(card);
        },
        ai2(target) {
          const player2 = get.event().player, att = get.attitude(player2, target);
          if (att > 0 && !target.hasGainableCards(player2, "he")) {
            return 0;
          }
          return lib.skill.longsong.getSkills(target.getSkills(null, false)).length + (att > 0 ? 0 : Math.max(0, get.effect(target, { name: "shunshou_copy2" }, player2, player2)));
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], cards2 = event.cards, gainableCards = target.getGainableCards(player, "he").filter((card) => get.color(card) == "red");
      if (cards2) {
        await player.give(cards2, target);
      } else {
        if (gainableCards.length) {
          await player.gain(gainableCards.randomGet(), target, "giveAuto", "bySelf");
        } else {
          player.popup("\u676F\u5177");
          player.chat("\u65E0\u724C\u53EF\u5F97\uFF1F\uFF01");
          game.log("\u4F46\u662F", target, "\u6CA1\u6709\u7EA2\u8272\u724C\u53EF\u88AB" + get.translation(player) + "\u83B7\u5F97\uFF01");
        }
      }
      let skills2 = lib.skill.longsong.getSkills(target.getSkills(null, false), true);
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      if (!skills2.length) {
        return;
      }
      let skill;
      if (skills2.length == 1) {
        skill = skills2[0];
      } else {
        skill = (await player.chooseControl(skills2).set(
          "choiceList",
          skills2.map((i) => {
            return '<div class="skill">' + (lib.translate[i + "_ab"] || lib.translate[i]) + "</div><div>" + get.skillInfoTranslation(i, player, false) + "</div>";
          })
        ).set("displayIndex", false).set("prompt", "\u9F99\u8BF5\uFF1A\u8BF7\u9009\u62E9\u4F60\u8981\u83B7\u5F97\u7684\u6280\u80FD").set("ai", () => {
          var list = _status.event.controls.slice();
          return list.sort((a, b) => {
            return get.skillRank(b, "in") - get.skillRank(a, "in");
          })[0];
        }).forResult()).control;
      }
      player.addTempSkill("dclongsong_remove", ["phaseUseAfter", "phaseAfter"]);
      player.markAuto("dclongsong_remove", [skill]);
      await player.addTempSkills(skill, ["phaseUseAfter", "phaseAfter"]);
    }
  },
  //伏完
  dcmoukui: {
    audio: "moukui",
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      var _a;
      return ((_a = event.card) == null ? void 0 : _a.name) == "sha" && event.isFirstTarget;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseButton([
        get.prompt(event.skill),
        [
          [
            ["draw", "\u6478\u4E00\u5F20\u724C"],
            ["discard", "\u5F03\u7F6E" + (trigger.targets.length == 1 ? get.translation(trigger.targets[0]) : "\u4E00\u540D\u76EE\u6807\u89D2\u8272") + "\u7684\u4E00\u5F20\u724C"]
          ],
          "textbutton"
        ]
      ]).set("filterButton", (button) => {
        const player2 = get.player();
        if (button.link == "discard" && _status.event.getTrigger().targets.every((target) => {
          return !target.hasDiscardableCards(player2, "he");
        })) {
          return false;
        }
        return true;
      }).set("ai", (button) => {
        const player2 = get.player();
        if (button.link == "discard" && _status.event.getTrigger().targets.every((target) => {
          return get.effect(target, { name: "guohe_copy2" }, player2, player2) <= 0;
        })) {
          return 0;
        }
        return 1;
      }).set("selectButton", [1, 2]).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        cost_data: result == null ? void 0 : result.links
      };
    },
    async content(event, trigger, player) {
      const choices = event.cost_data;
      if (choices.includes("draw")) {
        game.log(player, "\u9009\u62E9\u4E86", "#y\u9009\u9879\u4E00");
        await player.draw();
      }
      if (choices.includes("discard")) {
        game.log(player, "\u9009\u62E9\u4E86", "#y\u9009\u9879\u4E8C");
        const targets = trigger.targets.filter((current) => current.hasDiscardableCards(player, "he"));
        if (!targets.length) {
          return;
        }
        const reult = targets.length == 1 ? { bool: true, targets } : await player.chooseTarget("\u8C0B\u6E83\uFF1A\u5F03\u7F6E\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u724C", true, (card, player2, target) => {
          var _a;
          return (_a = get.event().targets) == null ? void 0 : _a.includes(target);
        }).set("targets", targets).set("ai", (target) => {
          const player2 = get.player();
          return get.effect(target, { name: "guohe_copy2" }, player2, player2);
        }).forResult();
        if (reult == null ? void 0 : reult.bool) {
          const target = reult.targets[0];
          await player.discardPlayerCard(target, true, "he").set("boolline", true);
          if (choices.includes("draw")) {
            player.addTempSkill(event.name + "_conseq");
            player.markAuto(event.name + "_conseq", [[trigger.card, target]]);
          }
        }
      }
    },
    subSkill: {
      conseq: {
        charlotte: true,
        onremove: true,
        trigger: { global: ["shaMiss", "useCardToExcluded", "eventNeutralized", "shaCancelled"] },
        filter(event, player) {
          if (!event.card) {
            return false;
          }
          if (!player.getStorage("dcmoukui_conseq").some(([card, target]) => event.card == card && (target == null ? void 0 : target.isIn()))) {
            return false;
          }
          return true;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          let list = player.getStorage(event.name).filter(([card, target]) => trigger.card == card);
          player.unmarkAuto(event.name, list);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
          list = list.filter(([card, target]) => target == null ? void 0 : target.isIn()).map((item) => item[1]);
          for (const target of list.sortBySeat()) {
            if (!target.isIn()) {
              continue;
            }
            await game.delayx();
            await target.discardPlayerCard(player, true, "he").set("boolline", true);
          }
        }
      }
    }
  },
  //孙桓
  dcniji: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return get.type(event.card) !== "equip";
    },
    frequent: true,
    group: "dcniji_discard",
    async content(event, trigger, player) {
      const next = player.draw();
      const evt = trigger.getParent("dcniji_discard");
      if (!evt || evt.player !== player) {
        next.gaintag = ["dcniji"];
      }
      player.addTempSkill("dcniji_clear");
      await next;
    },
    subSkill: {
      clear: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("dcniji");
        }
      },
      discard: {
        audio: "dcniji",
        trigger: { global: "phaseJieshuBegin" },
        filter(event, player) {
          return player.hasCard((card) => card.hasGaintag("dcniji"), "h");
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const cards2 = player.getCards("h", (card) => card.hasGaintag("dcniji") && lib.filter.cardDiscardable(card, player, "dcniji"));
          if (cards2.some((card) => player.hasUseTarget(card))) {
            const result = await player.chooseToUse({
              prompt: "\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u201C\u9006\u51FB\u201D\u724C\uFF1F",
              filterCard(card, player2) {
                if (![card].concat(card.cards || []).some((current) => get.itemtype(current) === "card" && current.hasGaintag("dcniji"))) {
                  return false;
                }
                return lib.filter.filterCard.apply(this, arguments);
              },
              ai1(card) {
                return get.player().getUseValue(card);
              }
            }).forResult();
            if (result.bool) {
              await game.delayex();
            }
          }
          const remainingCards = cards2.filter((card) => get.owner(card) === player && get.position(card) === "h" && lib.filter.cardDiscardable(card, player, "dcniji"));
          if (remainingCards.length) {
            await player.discard({ cards: remainingCards });
          }
        }
      }
    }
  },
  //孙狼
  dctingxian: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    usable: 1,
    filter(event, player) {
      var _a;
      return event.card.name === "sha" && ((_a = event.getParent()) == null ? void 0 : _a.triggeredTargets3.length) === event.targets.length;
    },
    async content(event, trigger, player) {
      var _a;
      const num = player.countCards("e") + 1;
      await player.draw(num);
      const maxTargets = Math.min(trigger.targets.length, num);
      const result = await player.chooseTarget({
        prompt: `\u94E4\u9669\uFF1A\u662F\u5426\u4EE4\u6B64\u6740\u5BF9\u5176\u4E2D\u81F3\u591A${get.cnNumber(maxTargets)}\u4E2A\u76EE\u6807\u65E0\u6548\uFF1F`,
        selectTarget: [1, maxTargets],
        filterTarget: (card, player2, target) => _status.event.getTrigger().targets.includes(target),
        ai: (target) => 1 - get.effect(target, _status.event.getTrigger().card, _status.event.player, _status.event.player)
      }).forResult();
      if (!result.bool) {
        return;
      }
      player.line(result.targets);
      (_a = trigger.getParent()) == null ? void 0 : _a.excluded.addArray(result.targets);
    }
  },
  dcbenshi: {
    audio: 2,
    forced: true,
    trigger: { player: "useCard1" },
    filter(event, player) {
      if (event.card.name !== "sha") {
        return false;
      }
      const card = event.card;
      const info = get.info(card);
      const select = get.copy(info.selectTarget);
      let range;
      if (select === void 0) {
        if (info.filterTarget === void 0) {
          return false;
        }
        range = [1, 1];
      } else if (typeof select === "number") {
        range = [select, select];
      } else if (get.itemtype(select) === "select") {
        range = select;
      } else if (typeof select === "function") {
        range = select(card, player);
        if (typeof range === "number") {
          range = [range, range];
        }
      }
      game.checkMod(card, player, range, "selectTarget", player);
      return range[1] === -1;
    },
    async content(event, trigger, player) {
    },
    mod: {
      attackRange(player, num) {
        return num + 1;
      },
      selectTarget(card, player, range) {
        if (card.name === "sha") {
          range[0] = -1;
          range[1] = -1;
        }
      }
    }
  },
  //是仪
  dccuichuan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    filterCard: true,
    derivation: "dczuojian",
    filter(event, player) {
      return player.hasCards("h");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const num = target.countCards("e");
      const subtypes = [];
      for (let i = 1; i < 7; i++) {
        if (target.hasEmptySlot(i)) {
          subtypes.push(`equip${i}`);
        }
      }
      subtypes.randomSort();
      for (const subtype of subtypes) {
        const card = get.cardPile2((card2) => get.subtype(card2) === subtype, "random");
        if (!card || !target.canUse(card, target)) {
          continue;
        }
        await target.chooseUseTarget({ card, forced: true, nopopup: true });
        break;
      }
      const numx = target.countCards("e");
      if (numx > 0) {
        await player.draw(numx);
      }
      await game.delayx();
      if (target.countCards("e") !== 4 || num === 4) {
        return;
      }
      player.trySkillAnimate("dccuichuan_animate", "dccuichuan_animate", player.checkShow("dccuichuan"));
      await player.changeSkills(["dczuojian"], ["dccuichuan"]);
      target.insertPhase();
      await game.delayx();
    },
    subSkill: {
      animate: {
        audio: "dccuichuan",
        skillAnimation: true,
        animationColor: "wood"
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          if (target.countCards("e") === 3) {
            return 2;
          }
          return 1;
        },
        player(player, target) {
          if (target.countCards("e") === 3) {
            return 0.5;
          }
          return target.countCards("e") + 1;
        }
      }
    }
  },
  dczhengxu: {
    audio: 2,
    group: ["dczhengxu_lose", "dczhengxu_damage"],
    subSkill: {
      lose: {
        audio: "dczhengxu",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        prompt2(event, player) {
          return `\u5F53\u4F60\u5931\u53BB\u724C\u540E\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u6478\u7B49\u91CF\u7684\u724C\uFF08${get.cnNumber(event.getl(player).cards2.length)}\u5F20\uFF09`;
        },
        check: () => true,
        filter(event, player) {
          if (event.name === "gain" && event.player === player) {
            return false;
          }
          if (!player.getHistory("damage").length || player.hasHistory("useSkill", (evt2) => evt2.skill === "dczhengxu_lose")) {
            return false;
          }
          const evt = event.getl(player);
          return evt && evt.cards2 && evt.cards2.length > 0;
        },
        async content(event, trigger, player) {
          await player.draw(trigger.getl(player).cards2.length);
        },
        ai: {
          effect: {
            target: (card, player, target) => {
              if ((get.tag(card, "lose") || get.tag(card, "discard")) && target.getHistory("damage").length && !target.hasHistory("useSkill", (evt) => evt.skill === "dczhengxu_lose")) {
                return [1, 1];
              }
            }
          }
        }
      },
      damage: {
        audio: "dczhengxu",
        trigger: {
          player: "damageBegin4"
        },
        prompt2: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u724C\uFF0C\u4F60\u53EF\u4EE5\u9632\u6B62\u4E4B",
        check: () => true,
        filter(event, player) {
          return player.hasHistory("lose", (evt) => evt.cards2 && evt.cards2.length) && !player.hasHistory("useSkill", (evt) => evt.skill === "dczhengxu_damage");
        },
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          effect: {
            target: (card, player, target) => {
              if (player.hasSkillTag("jueqing", false, target) || !get.tag(card, "damage")) {
                return;
              }
              if (target.hasHistory("useSkill", (evt) => evt.skill === "dczhengxu_damage") || !target.hasHistory("lose", (evt) => evt.cards2 && evt.cards2.length)) {
                return;
              }
              if (get.attitude(player, target) >= 0) {
                return "zeroplayertarget";
              }
              let num = 0;
              let shas = player.getCardUsable("sha");
              const hs = player.getCards("hs", (i) => {
                if (i === card || card.cards && card.cards.includes(i) || !get.tag(i, "damage") || !player.canUse(i, target)) {
                  return false;
                }
                if (get.name(i) === "sha") {
                  num++;
                  return false;
                }
                return true;
              });
              if (card.name === "sha") {
                shas--;
              }
              num = Math.min(num, shas);
              num += hs.length;
              if (!num) {
                return "zeroplayertarget";
              }
              num = 1 - 2 / 3 / num;
              return [num, 0, num, 0];
            }
          }
        }
      }
    }
  },
  dczuojian: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return player.getHistory("useCard", (evt) => {
        const phaseUseEvent = evt.getParent("phaseUse");
        return phaseUseEvent === event;
      }).length >= player.hp;
    },
    async cost(event, trigger, player) {
      const choices = [];
      const choiceList = ["\u4EE4\u88C5\u5907\u533A\u724C\u6570\u591A\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C", "\u4EE4\u88C5\u5907\u533A\u724C\u6570\u5C11\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u5F03\u7F6E\u4E00\u5F20\u624B\u724C"];
      const num = player.countCards("e");
      const drawTargets = [];
      const discardTargets = [];
      let drawEffect = 0;
      let discardEffect = 0;
      for (const target of game.filterPlayer()) {
        if (target.countCards("e") > num) {
          drawTargets.push(target);
          drawEffect += get.attitude(player, target);
        }
        if (target.countCards("e") < num) {
          discardTargets.push(target);
          discardEffect -= get.attitude(player, target);
        }
      }
      if (drawTargets.length) {
        choices.push("\u9009\u9879\u4E00");
        choiceList[0] += `\uFF08${get.translation(drawTargets)}\uFF09`;
      } else {
        choiceList[0] = `<span style="opacity:0.5; ">${choiceList[0]}</span>`;
      }
      if (discardTargets.length) {
        choices.push("\u9009\u9879\u4E8C");
        choiceList[1] += `\uFF08${get.translation(discardTargets)}\uFF09`;
      } else {
        choiceList[1] = `<span style="opacity:0.5; ">${choiceList[1]}</span>`;
      }
      if (!choices.length) {
        event.result = { bool: false };
        return;
      }
      const result = await player.chooseControl({
        controls: [...choices, "cancel2"],
        prompt: get.prompt("dczuojian"),
        choiceList,
        ai: () => {
          const controls = _status.event.controls;
          const choice = _status.event.choice;
          if (!controls.includes("\u9009\u9879\u4E00") || controls.includes("\u9009\u9879\u4E8C") && choice === 1) {
            return "\u9009\u9879\u4E8C";
          }
          return "\u9009\u9879\u4E00";
        }
      }).set("choice", drawEffect <= 0 && discardEffect <= 0 ? "cancel2" : drawEffect > -discardEffect ? 0 : 1).forResult();
      const targets = result.control === "\u9009\u9879\u4E00" ? drawTargets : result.control === "\u9009\u9879\u4E8C" ? discardTargets : [];
      event.result = {
        bool: targets.length > 0,
        targets,
        cost_data: result.control
      };
    },
    async content(event, trigger, player) {
      if (event.cost_data === "\u9009\u9879\u4E00") {
        await game.asyncDraw(event.targets, 1);
      } else {
        for (const target of event.targets) {
          await player.discardPlayerCard({
            target,
            position: "h",
            forced: true
          });
        }
      }
    }
  },
  //胡金定
  dcdeshi: {
    audio: 2,
    trigger: { player: "damageBegin4" },
    forced: true,
    filter(event, player) {
      return player.isDamaged() && event.card && event.card.name === "sha";
    },
    async content(event, trigger, player) {
      trigger.cancel();
      for (const func of ["discardPile", "cardPile2"]) {
        const card = get[func]((card2) => card2.name === "sha");
        if (card) {
          await player.gain({
            cards: [card],
            animate: "gain2"
          });
          break;
        }
      }
      await player.loseMaxHp();
    },
    ai: {
      halfneg: true,
      filterDamage: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        return ((_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.name) === "sha";
      }
    }
  },
  dcwuyuan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("h", "sha");
    },
    filterCard: { name: "sha" },
    filterTarget: lib.filter.notMe,
    check(card) {
      const player = _status.event.player;
      if (get.color(card) === "red" && game.hasPlayer((current) => current !== player && current.isDamaged() && get.attitude(player, current) > 2)) {
        return 2;
      }
      if (get.natureList(card).length) {
        return 1.5;
      }
      return 1;
    },
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const cards2 = event.cards;
      const target = event.target;
      await player.give(cards2, target, true);
      await player.recover();
      let num = 1;
      if (get.natureList(cards2[0]).length) {
        num++;
      }
      await player.draw({ nodelay: true });
      await target.draw(num);
      if (get.color(cards2[0]) === "red") {
        await target.recover();
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          return player.isDamaged() ? 1 : 0;
        },
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 1;
          }
          let num = 1;
          if (get.natureList(ui.selected.cards[0]).length) {
            num++;
          }
          if (target.hasSkillTag("nogain")) {
            num = 0;
          }
          if (get.color(ui.selected.cards[0]) === "red") {
            return num + 2;
          }
          return num + 1;
        }
      }
    }
  },
  //李异谢旌
  dcdouzhen: {
    audio: 2,
    trigger: {
      player: ["useCard", "respond"]
    },
    forced: true,
    zhuanhuanji: "number",
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage, player) {
        let str = `<li>\u5DF2\u8F6C\u6362\u8FC7${get.cnNumber(storage || 0)}\u6B21\u3002<li>\u4F60\u7684\u56DE\u5408\u5185\uFF0C`;
        str += player.countMark("dcdouzhen") % 2 ? "\u4F60\u7684\u7EA2\u8272\u57FA\u672C\u724C\u5747\u89C6\u4E3A\u666E\u3010\u6740\u3011\u4E14\u65E0\u6B21\u6570\u9650\u5236\u3002" : "\u4F60\u7684\u9ED1\u8272\u57FA\u672C\u724C\u5747\u89C6\u4E3A\u3010\u51B3\u6597\u3011\u4E14\u4F7F\u7528\u65F6\u83B7\u5F97\u76EE\u6807\u7684\u4E00\u5F20\u724C\u3002";
        return str;
      }
    },
    filter(event, player) {
      if (player !== _status.currentPhase || !event.card.isCard || !event.cards || event.cards.length !== 1 || get.type(event.cards[0]) !== "basic") {
        return false;
      }
      if (player.countMark("dcdouzhen") % 2) {
        return get.color(event.cards[0]) === "red" && event.card.name === "sha";
      }
      return event.name !== "respond" && get.color(event.cards[0]) === "black" && event.card.name === "juedou";
    },
    async content(event, trigger, player) {
      if (player.countMark("dcdouzhen") % 2) {
        if (trigger.addCount !== false) {
          trigger.addCount = false;
          const stat = player.getStat().card;
          const name = trigger.card.name;
          if (stat[name] > 0) {
            stat[name]--;
          }
        }
        player.changeZhuanhuanji("dcdouzhen");
        return;
      }
      if (trigger.targets.some((target) => target.hasGainableCards(player, "he"))) {
        await player.gainMultiple(trigger.targets.sortBySeat(), "he");
      }
      player.changeZhuanhuanji("dcdouzhen");
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (card.name !== "juedou") {
            return;
          }
          if (player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target,
              card
            },
            true
          )) {
            return [1, 1];
          }
          const hs1 = target.getCards("h", "sha");
          const hs2 = player.getCards("h", (card2) => get.color(card2) === "red" && get.type(card2) === "basic" || get.name(card2) === "sha");
          const hsx = target.getCards("h");
          if (hs1.length > hs2.length + 1 || hsx.length > 2 && hs2.length === 0 && hsx[0].number < 6 || hsx.length > 3 && hs2.length === 0 || hs1.length > hs2.length && (!hs2.length || hs1[0].number > hs2[0].number)) {
            return [1, -2];
          }
          return [1, -0.5];
        }
      }
    },
    mod: {
      cardname(card, player) {
        if (get.type(card, null, false) !== "basic" || player !== _status.currentPhase) {
          return;
        }
        if (player.countMark("dcdouzhen") % 2) {
          if (get.color(card) === "red") {
            return "sha";
          }
          return;
        }
        if (get.color(card) === "black") {
          return "juedou";
        }
      },
      cardnature(card, player) {
        if (get.type(card, null, false) !== "basic" || player !== _status.currentPhase) {
          return;
        }
        if (player.countMark("dcdouzhen") % 2 && get.color(card) === "red") {
          return false;
        }
      },
      cardUsable(card, player) {
        if (_status.currentPhase === player && card.name === "sha" && player.countMark("dcdouzhen") % 2 && get.color(card) === "red" && card.isCard) {
          return Infinity;
        }
      }
    }
  },
  //穆顺
  dcjinjian: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    forced: true,
    locked: false,
    filter(event, player, name) {
      return name === "damageSource" || event.source && event.source !== player && event.source.isIn();
    },
    async content(event, trigger, player) {
      player.addMark("dcjinjian", 1);
      await game.delayx();
      const source = trigger.source;
      if (!source || source === player || !source.isIn() || !player.canCompare(source)) {
        return;
      }
      const goon = (player.countCards("h") === 1 || player.hasCard((card) => get.value(card) <= 5 || get.number(card) > 10)) && (get.attitude(player, source) <= 0 || source.countCards("h") >= 4);
      const result = await player.chooseBool({
        prompt: `\u662F\u5426\u548C${get.translation(source)}\u62FC\u70B9\uFF1F`,
        prompt2: "\u82E5\u4F60\u8D62\uFF0C\u5219\u4F60\u6062\u590D1\u70B9\u4F53\u529B",
        ai: () => _status.event.goon
      }).set("goon", goon).forResult();
      if (!result.bool) {
        return;
      }
      player.line(source, "green");
      const result2 = await player.chooseToCompare(source).forResult();
      if (result2.bool) {
        await player.recover();
      }
    },
    intro: {
      name2: "\u52B2",
      content: "mark"
    },
    mod: {
      attackRange(player, num) {
        return num + player.countMark("dcjinjian");
      }
    }
  },
  dcshizhao: {
    audio: 2,
    usable: 1,
    trigger: {
      player: ["loseAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    filter(event, player) {
      return player !== _status.currentPhase && !player.hasCards("h") && event.getl(player).hs.length > 0;
    },
    async content(event, trigger, player) {
      if (!player.hasMark("dcjinjian")) {
        player.addTempSkill("dcshizhao_effect");
        player.addMark("dcshizhao_effect", 1, false);
        await game.delayx();
        return;
      }
      player.removeMark("dcjinjian", 1);
      await player.draw(2);
    },
    subSkill: {
      effect: {
        audio: "dcshizhao",
        charlotte: true,
        onremove: true,
        trigger: { player: "damageBegin1" },
        forced: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        }
      }
    },
    ai: {
      combo: "dcjinjian",
      halfneg: true
    }
  },
  //赵俨
  dcfuning: {
    audio: 2,
    trigger: { player: "useCard" },
    prompt2(event, player) {
      const num = 1 + player.getHistory("useSkill", (evt) => evt.skill === "dcfuning").length;
      return `\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C`;
    },
    check(event, player) {
      return player.getHistory("useSkill", (evt) => evt.skill === "dcfuning").length < 2;
    },
    async content(event, trigger, player) {
      await player.draw(2);
      const num = player.getHistory("useSkill", (evt) => evt.skill === "dcfuning").length;
      await player.chooseToDiscard({ position: "he", forced: true, selectCard: num });
    }
  },
  dcbingji: {
    mod: {
      cardUsable(card, player, num) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.dcbingji) {
          return Infinity;
        }
      },
      cardEnabled(card, player) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.dcbingji) {
          return true;
        }
      }
    },
    locked: false,
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      const hs = player.getCards("h");
      const suits = player.getStorage("dcbingji_used");
      if (!hs.length) {
        return false;
      }
      const suit = get.suit(hs[0], player);
      if (suit === "none" || suits.includes(suit)) {
        return false;
      }
      for (const card of hs.slice(1)) {
        if (get.suit(card, player) !== suit) {
          return false;
        }
      }
      return true;
    },
    ai: {
      order: 10,
      result: { player: 1 }
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u79C9\u7EAA", [["sha", "tao"], "vcard"], "hidden");
      },
      filter(button, player) {
        return lib.filter.cardEnabled(
          {
            name: button.link[2],
            isCard: true,
            storage: { dcbingji: true }
          },
          player,
          "forceEnable"
        );
      },
      check(button) {
        const card = {
          name: button.link[2],
          isCard: true,
          storage: { dcbingji: true }
        };
        const player = _status.event.player;
        const targets = game.filterPlayer((target) => {
          if (player === target) {
            return false;
          }
          return lib.filter.targetEnabled2(card, player, target) && lib.filter.targetInRange(card, player, target);
        });
        return Math.max(...targets.map((target) => get.effect(target, card, player, player)));
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2],
            isCard: true,
            storage: { dcbingji: true }
          },
          filterCard: () => false,
          selectCard: -1,
          filterTarget(card, player2, target) {
            if (!card) {
              card = get.card();
            }
            if (player2 === target) {
              return false;
            }
            return lib.filter.targetEnabled2(card, player2, target) && lib.filter.targetInRange(card, player2, target);
          },
          selectTarget: 1,
          ignoreMod: true,
          filterOk: () => true,
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("dcbingji");
            const hs = player2.getCards("h");
            event.getParent().addCount = false;
            await player2.showCards(hs, `${get.translation(player2)}\u53D1\u52A8\u4E86\u3010\u79C9\u7EAA\u3011`);
            player2.markAuto("dcbingji_used", [get.suit(hs[0], player2)]);
            player2.addTempSkill("dcbingji_used");
          }
        };
      },
      prompt(links, player) {
        return `\u8BF7\u9009\u62E9\u3010${get.translation(links[0][2])}\u3011\u7684\u76EE\u6807`;
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //王威
  dcruizhan: {
    audio: 2,
    trigger: { global: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player !== event.player && event.player.countCards("h") >= Math.max(1, event.player.hp) && player.canCompare(event.player);
    },
    logTarget: "player",
    check(event, player) {
      const goon = player.hasCard((card) => card.name === "sha" || get.value(card) <= 5);
      const target = event.player;
      if (goon && get.attitude(player, target) < 0) {
        return get.effect(target, { name: "sha" }, player, player) > 0;
      }
      return 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const result = await player.chooseToCompare(target, (card) => {
        if (typeof card === "string" && lib.skill[card]) {
          const ais = lib.skill[card].check || (() => 0);
          return ais();
        }
        const owner = get.owner(card);
        const getn = (card2) => {
          if (owner.hasSkill("tianbian") && get.suit(card2) === "heart") {
            return 13;
          }
          return get.number(card2);
        };
        const compareEvent = _status.event.getParent();
        let addi = get.value(card) >= 8 && get.type(card) !== "equip" ? -6 : 0;
        if (card.name === "du") {
          addi -= 5;
        }
        if (owner === compareEvent.player) {
          if (get.name(card, owner) === "sha") {
            return 10 + getn(card);
          }
          return getn(card) - get.value(card) / 2 + addi;
        }
        if (get.name(card, owner) === "sha") {
          return -10 - getn(card) - get.value(card) / 2 + addi;
        }
        return getn(card) - get.value(card) / 2 + addi;
      }).forResult();
      const compareWon = result.bool;
      const revealedSha = get.name(result.player, player) === "sha" || get.name(result.target, target) === "sha";
      if (!compareWon && !revealedSha || !player.canUse("sha", target, false)) {
        return;
      }
      await player.useCard({
        card: { name: "sha", isCard: true },
        targets: [target],
        addCount: false
      });
      if (!compareWon || !revealedSha || !target.hasCard((card) => lib.filter.canBeGained(card, player, target), "he")) {
        return;
      }
      const dealtDamage = player.hasHistory("sourceDamage", (evt) => {
        const useEvent = evt.getParent("useCard");
        return useEvent && useEvent.card === evt.card && useEvent.getParent() === event;
      });
      if (dealtDamage) {
        await player.gainPlayerCard({
          target,
          forced: true,
          position: "he"
        });
      }
    }
  },
  dcshilie: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog(
          "\u793A\u70C8\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879",
          [
            [
              ["recover", "\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u5C06\u4E24\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u793A\u70C8\u201D"],
              ["losehp", "\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u83B7\u5F97\u4E24\u5F20\u201C\u793A\u70C8\u201D\u724C"]
            ],
            "textbutton"
          ],
          "hidden"
        );
      },
      check(button) {
        return button.link === "recover" ? 1 : 0;
      },
      backup(links, player) {
        return get.copy(lib.skill[`dcshilie_${links[0]}`]);
      },
      prompt: () => "\u70B9\u51FB\u201C\u786E\u5B9A\u201D\u4EE5\u6267\u884C\u9009\u9879"
    },
    intro: {
      markcount: "expansion",
      content: "expansion"
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile({ cards: cards2 });
      }
    },
    group: "dcshilie_die",
    ai: {
      order: 0.5,
      result: {
        player(player) {
          if (player.isDamaged() && !player.countCards("h", "tao")) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      backup: {},
      recover: {
        audio: "dcshilie",
        selectCard: -1,
        selectTarget: -1,
        filterCard: () => false,
        filterTarget: () => false,
        multitarget: true,
        async content(event, trigger, player) {
          await player.recover();
          const hs = player.getCards("he");
          if (!hs.length) {
            return;
          }
          let cards2 = hs;
          if (hs.length > 2) {
            const result = await player.chooseCard({
              position: "he",
              selectCard: 2,
              forced: true,
              prompt: "\u9009\u62E9\u4E24\u5F20\u724C\u4F5C\u4E3A\u201C\u793A\u70C8\u201D\u724C"
            }).forResult();
            if (!result.bool) {
              return;
            }
            cards2 = result.cards;
          }
          await player.addToExpansion({
            cards: cards2,
            source: player,
            animate: "give",
            gaintag: ["dcshilie"]
          });
          const expansions = player.getExpansions("dcshilie");
          const count = game.countPlayer();
          if (expansions.length > count) {
            await player.loseToDiscardpile({ cards: expansions.slice(count) });
          }
        }
      },
      losehp: {
        audio: "dcshilie",
        selectCard: -1,
        selectTarget: -1,
        filterCard: () => false,
        filterTarget: () => false,
        multitarget: true,
        async content(event, trigger, player) {
          await player.loseHp();
          const hs = player.getExpansions("dcshilie");
          if (!hs.length) {
            return;
          }
          let cards2 = hs;
          if (hs.length > 2) {
            const result = await player.chooseButton({
              createDialog: ["\u9009\u62E9\u83B7\u5F97\u4E24\u5F20\u201C\u793A\u70C8\u201D\u724C", hs],
              selectButton: 2,
              forced: true
            }).forResult();
            if (!result.bool) {
              return;
            }
            cards2 = result.links;
          }
          await player.gain({ cards: cards2, animate: "gain2" });
        }
      },
      die: {
        audio: "dcshilie",
        forceDie: true,
        trigger: { player: "die" },
        filter(event, player) {
          return player.getExpansions("dcshilie").length > 0;
        },
        direct: true,
        skillAnimation: true,
        animationColor: "metal",
        async content(event, trigger, player) {
          const result = await player.chooseTarget({
            prompt: get.prompt("dcshilie"),
            prompt2: "\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4F60\u7684\u201C\u793A\u70C8\u201D\u724C",
            filterTarget: (card, player2, target2) => target2 !== player2 && target2 !== _status.event.getTrigger().source
          }).forResult();
          if (!result.bool) {
            return;
          }
          const target = result.targets[0];
          player.logSkill("dcshilie_die", target);
          await player.give(player.getExpansions("dcshilie"), target, "give");
        }
      }
    }
  },
  //胡班
  dcchongyi: {
    audio: 2,
    init: () => {
      game.addGlobalSkill("dcchongyi_ai");
    },
    onremove: () => {
      if (!game.hasPlayer((i) => i.hasSkill("dcchongyi", null, null, false), true)) {
        game.removeGlobalSkill("dcchongyi_ai");
      }
    },
    trigger: { global: "useCard" },
    logTarget: "player",
    filter(event, player) {
      if (event.card.name !== "sha" || !event.player.isIn()) {
        return false;
      }
      const evt = event.getParent("phaseUse");
      if (!evt || evt.player !== event.player) {
        return false;
      }
      const firstUse = event.player.getHistory("useCard").find((evtx) => evtx.getParent("phaseUse") === evt);
      return firstUse === event;
    },
    prompt2: (event) => "\u4EE4\u5176\u6478\u4E24\u5F20\u724C\uFF0C\u4E14\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1",
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      await target.draw(2);
      target.addMark("dcchongyi_sha", 1, false);
      target.addTempSkill("dcchongyi_sha");
    },
    group: "dcchongyi_end",
    subSkill: {
      ai: {
        mod: {
          aiOrder(player, card, num) {
            if (card.name !== "sha") {
              return;
            }
            const evt = _status.event.getParent("phaseUse");
            if (!evt || evt.player !== player) {
              return;
            }
            if (player.hasHistory("useCard", (evtx) => evtx.getParent("phaseUse") === evt)) {
              return;
            }
            if (game.hasPlayer((current) => current.hasSkill("dcchongyi") && get.attitude(player, current) >= 0)) {
              return num + 10;
            }
          }
        },
        trigger: { player: "dieAfter" },
        filter: () => !game.hasPlayer((i) => i.hasSkill("dcchongyi", null, null, false), true),
        silent: true,
        forceDie: true,
        content: async () => {
          game.removeGlobalSkill("dcchongyi_ai");
        }
      },
      end: {
        audio: "dcchongyi",
        trigger: { global: "phaseUseEnd" },
        logTarget: "player",
        filter(event, player) {
          if (!event.player.isIn()) {
            return false;
          }
          const history = event.player.getHistory("useCard", (evt) => evt.getParent("phaseUse") === event);
          return history.length && history[history.length - 1].card.name === "sha";
        },
        prompt2(event, player) {
          const target = event.player;
          const history = target.getHistory("useCard", (evt2) => evt2.getParent("phaseUse") === event);
          const evt = history.lastItem;
          const cards2 = evt.cards.filterInD("d");
          let str = `\u4EE4${get.translation(target)}\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+1`;
          if (cards2.length) {
            str += `\uFF0C\u7136\u540E\u4F60\u83B7\u5F97${get.translation(cards2)}`;
          }
          str += "\u3002";
          return str;
        },
        check(event, player) {
          return get.attitude(player, event.player) > 0;
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          target.addMark("dcchongyi_keep", 1, false);
          target.addTempSkill("dcchongyi_keep");
          const history = target.getHistory("useCard", (evt2) => evt2.getParent("phaseUse") === trigger);
          const evt = history.lastItem;
          const cards2 = evt.cards.filterInD("d");
          if (!cards2.length) {
            await game.delayx();
            return;
          }
          await player.gain({ cards: cards2, animate: "gain2" });
        }
      },
      sha: {
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("dcchongyi_sha");
            }
          }
        },
        onremove: true,
        intro: { content: "\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" }
      },
      keep: {
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("dcchongyi_keep");
          }
        },
        onremove: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      }
    }
  },
  //牛辅
  dcxiaoxi: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    forced: true,
    filter(event, player) {
      return player.maxHp > 1;
    },
    async content(event, trigger, player) {
      let index = 0;
      if (player.maxHp > 2) {
        const controlResult = await player.chooseControl({
          controls: ["1\u70B9", "2\u70B9"],
          prompt: "\u5BB5\u88AD\uFF1A\u51CF\u5C111\u62162\u70B9\u4F53\u529B\u4E0A\u9650",
          ai: () => {
            if (!game.hasPlayer((current) => {
              if (!player.inRange(current) || get.attitude(player, current) >= 0) {
                return false;
              }
              if (get.effect(current, { name: "shunshou_copy2" }, player, player) > 0 && current.countCards("h") + current.countCards("e", (card) => get.value(card, current) > 0) > 1) {
                return true;
              }
              if (get.effect(current, { name: "sha" }, player, player) > 0 && current.countCards("hs", "shan") + current.hp > 1) {
                return true;
              }
            })) {
              return 0;
            }
            return 1;
          }
        }).forResult();
        index = controlResult.index;
      }
      const num = 1 + index;
      await player.loseMaxHp(num);
      if (!game.hasPlayer((current) => player.inRange(current))) {
        return;
      }
      const targetResult = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u3010\u5BB5\u88AD\u3011\u7684\u76EE\u6807",
        prompt2: `\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u83B7\u5F97\u8BE5\u89D2\u8272\u7684${get.cnNumber(num)}\u5F20\u724C\u3002\u2489\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528${get.cnNumber(num)}\u5F20\u3010\u6740\u3011\u3002`,
        filterTarget: (_card, player2, target2) => player2.inRange(target2),
        forced: true,
        ai: (target2) => {
          if (get.attitude(player, target2) >= 0) {
            return 0;
          }
          let gainEffect = get.effect(target2, { name: "shunshou_copy2" }, player, player);
          if (gainEffect > 0 && target2.countCards("h") + target2.countCards("e", (card) => get.value(card, target2) > 0) > 1) {
            gainEffect *= 1.6;
          }
          let damageEffect = player.canUse("sha", target2) ? get.effect(target2, { name: "sha" }, player, player) : 0;
          if (damageEffect > 0 && target2.countCards("hs", "shan") + target2.hp > 1) {
            damageEffect *= 2;
          }
          return Math.max(gainEffect, damageEffect);
        }
      }).forResult();
      const target = targetResult.targets[0];
      player.line(target, "green");
      const canGain = target.countGainableCards(player, "he") > 0;
      const canUseSha = player.canUse("sha", target);
      if (!canGain && !canUseSha) {
        return;
      }
      let choiceIndex = canGain ? 0 : 1;
      if (canGain && canUseSha) {
        const targetName = get.translation(target);
        const countText = get.cnNumber(num);
        const choiceResult = await player.chooseControl({
          choiceList: [`\u83B7\u5F97${targetName}\u7684${countText}\u5F20\u724C`, `\u89C6\u4E3A\u5BF9${targetName}\u4F7F\u7528${countText}\u5F20\u3010\u6740\u3011`],
          ai: () => {
            let gainEffect = get.effect(target, { name: "shunshou_copy2" }, player, player);
            if (gainEffect > 0 && target.countCards("h") + target.countCards("e", (card) => get.value(card, target) > 0) > 1) {
              gainEffect *= 1.6;
            }
            let damageEffect = player.canUse("sha", target) ? get.effect(target, { name: "sha" }, player, player) : 0;
            if (damageEffect > 0 && target.countCards("hs", "shan") + target.hp > 1) {
              damageEffect *= 2;
            }
            return gainEffect > damageEffect ? 0 : 1;
          }
        }).forResult();
        choiceIndex = choiceResult.index;
      }
      if (choiceIndex === 0) {
        await player.gainPlayerCard({
          target,
          forced: true,
          selectButton: num,
          position: "he"
        });
        return;
      }
      for (let i = 0; i < num; i++) {
        if (!player.canUse("sha", target, false)) {
          break;
        }
        await player.useCard({
          card: { name: "sha", isCard: true },
          targets: [target],
          addCount: false
        });
      }
    },
    ai: {
      neg: true
    }
  },
  xiongrao: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    limited: true,
    skillAnimation: true,
    animationColor: "soil",
    prompt(event, player) {
      return `\u662F\u5426\u53D1\u52A8\u3010\u718A\u6270\u3011\uFF1F\uFF08\u53EF\u6478${get.cnNumber(Math.max(0, 7 - player.maxHp))}\u5F20\u724C\uFF09`;
    },
    logTarget: (event, player) => game.filterPlayer((current) => current !== player),
    check(event, player) {
      return player.maxHp <= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      game.countPlayer((current) => {
        if (current !== player) {
          current.addTempSkill("xiongrao_blocker");
        }
      });
      const num = 7 - player.maxHp;
      if (num > 0) {
        await player.gainMaxHp(num);
        await player.draw(num);
      }
    },
    subSkill: {
      blocker: {
        init(player, skill) {
          player.addSkillBlocker(skill);
        },
        onremove(player, skill) {
          player.removeSkillBlocker(skill);
        },
        charlotte: true,
        locked: true,
        skillBlocker(skill, player) {
          const info = get.info(skill);
          return info && !info.charlotte && !info.persevereSkill && !get.is.locked(skill) && !info.limited && !info.juexingji;
        },
        mark: true,
        marktext: "\u6270",
        intro: {
          content(list, player, skill) {
            const storage = player.getSkills(null, false, false).filter((i) => lib.skill.xiongrao_blocker.skillBlocker(i, player));
            if (storage.length) {
              return `\u5931\u6548\u6280\u80FD\uFF1A${get.translation(storage)}`;
            }
            return "\u65E0\u5931\u6548\u6280\u80FD";
          }
        }
      }
    }
  },
  //卞喜
  dunxi: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      if (!get.tag(event.card, "damage")) {
        return false;
      }
      return event.targets.some((target) => target !== player && target.isIn());
    },
    async cost(event, trigger, player) {
      const targets = trigger.targets.filter((current) => current !== player && current.isIn());
      if (targets.length === 1) {
        const target = targets[0];
        const result = await player.chooseBool({
          prompt: get.prompt(event.skill, target),
          prompt2: `\u4EE4${get.translation(target)}\u83B7\u5F97\u4E00\u679A\u201C\u949D\u201D\u6807\u8BB0`,
          ai: () => _status.event.goon
        }).set("goon", get.attitude(player, target) < 0).forResult();
        event.result = {
          bool: result.bool,
          targets: [target]
        };
      } else {
        event.result = await player.chooseTarget({
          prompt: get.prompt(event.skill),
          prompt2: "\u9009\u62E9\u4E00\u540D\u76EE\u6807\u89D2\u8272\u83B7\u5F97\u4E00\u679A\u201C\u949D\u201D\u6807\u8BB0",
          filterTarget: (card, player2, target) => target !== player2 && _status.event.getTrigger().targets.includes(target),
          ai: (target) => {
            const att = get.attitude(_status.event.player, target);
            if (att >= 0) {
              return 0;
            }
            return -att / (1 + target.hasMark("dunxi"));
          }
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addMark("dunxi", 1);
      await game.delayx();
    },
    intro: { content: "mark", name2: "\u949D" },
    group: "dunxi_random",
    subSkill: {
      random: {
        audio: "dunxi",
        trigger: { global: "useCard" },
        forced: true,
        locked: false,
        filter(event, player) {
          if (!event.player.hasMark("dunxi") || event.targets.length !== 1 || event._dunxi || _status.dying.length) {
            return false;
          }
          const type = get.type2(event.card, false);
          return type === "basic" || type === "trick";
        },
        logTarget: "player",
        line: "fire",
        async content(event, trigger, player) {
          trigger._dunxi = true;
          trigger.player.removeMark("dunxi", 1);
          const target = trigger.targets[0];
          trigger.targets.remove(target);
          await game.delayx();
          const filter = get.type(trigger.card) !== "delay" ? (current) => lib.filter.targetEnabled2(trigger.card, trigger.player, current) : (current) => lib.filter.judge(trigger.card, trigger.player, current);
          const list = game.filterPlayer(filter);
          if (!list.length) {
            return;
          }
          const targetx = list.randomGet();
          trigger.targets.push(targetx);
          trigger.player.line(targetx, "fire");
          game.log(trigger.card, "\u7684\u76EE\u6807\u88AB\u6539\u4E3A", targetx);
          if (targetx === target) {
            await trigger.player.loseHp();
            const evt = trigger.getParent("phaseUse");
            if (evt && evt.player === trigger.player) {
              evt.skipped = true;
            }
          }
        }
      }
    }
  },
  //冯方
  dcditing: {
    audio: 2,
    trigger: { global: "phaseUseBegin" },
    logTarget: "player",
    filter(event, player) {
      return player.hp > 0 && event.player.hasCards("h") && event.player.inRange(player);
    },
    prompt2: (event, player) => `\u89C2\u770B\u5176${get.cnNumber(Math.min(player.hp, event.player.countCards("h")))}\u5F20\u624B\u724C\u5E76\u9009\u62E9\u5176\u4E2D\u4E00\u5F20`,
    check(event, player) {
      const target = event.player;
      if (get.attitude(player, target) > 0) {
        return true;
      }
      if (Math.min(player.hp, target.countCards("h")) > 2) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const cards2 = target.getCards("h");
      const num = Math.min(cards2.length, player.hp);
      const shownCards = cards2.randomGets(num);
      const result = await player.chooseButton({
        createDialog: [`${get.translation(target)}\u7684\u624B\u724C\uFF08${num}/${cards2.length}\uFF09`, shownCards],
        forced: true,
        ai: (button) => {
          const player2 = _status.event.player;
          const target2 = _status.event.getTrigger().player;
          const card = button.link;
          const attitude = get.attitude(player2, target2);
          let value = target2.getUseValue(card, null, true);
          if (value <= 0) {
            return -get.value(card, target2) / 2 * get.sgn(attitude - 0.05);
          }
          if (target2.canUse(card, player2) && get.effect(player2, card, target2, target2) > 0) {
            const effect = get.effect(player2, card, target2, player2);
            if (effect < 0) {
              value -= effect;
            }
          }
          return value;
        }
      }).forResult();
      if (!result.bool) {
        return;
      }
      player.addTempSkill("dcditing_effect", "phaseUseAfter");
      player.storage.dcditing_effect = [trigger.player, result.links[0]];
    },
    subSkill: {
      effect: {
        audio: "dcditing",
        charlotte: true,
        trigger: { target: "useCardToTargeted" },
        forced: true,
        filter(event, player) {
          const list = player.storage.dcditing_effect;
          return list && event.player === list[0] && event.cards.includes(list[1]);
        },
        async content(event, trigger, player) {
          trigger.excluded.add(player);
          await game.delayx();
        },
        group: ["dcditing_draw", "dcditing_gain"]
      },
      draw: {
        audio: "dcditing",
        charlotte: true,
        trigger: { global: "useCardAfter" },
        forced: true,
        filter(event, player) {
          const list = player.storage.dcditing_effect;
          return list && event.player === list[0] && event.cards.includes(list[1]) && !event.targets.includes(player);
        },
        async content(event, trigger, player) {
          await player.draw(2);
        }
      },
      gain: {
        audio: "dcditing",
        charlotte: true,
        trigger: { global: "phaseUseEnd" },
        forced: true,
        filter(event, player) {
          const list = player.storage.dcditing_effect;
          return list && event.player === list[0] && event.player.getCards("h").includes(list[1]);
        },
        async content(event, trigger, player) {
          const list = player.storage.dcditing_effect;
          await player.gain({
            cards: [list[1]],
            source: list[0],
            animate: "giveAuto",
            bySelf: true
          });
        }
      }
    }
  },
  dcbihuo: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    filter(event, player) {
      return event.source && event.player != event.source;
    },
    async cost(event, trigger, player) {
      const num = event.triggername == "damageEnd" ? 1 : -1;
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u89D2\u8272\u4E0B\u56DE\u5408\u7684\u989D\u5B9A\u6478\u724C\u6570" + (num > 0 ? "+1" : "-1")).set("ai", (target) => {
        const { player: player2, numx: num2 } = get.event();
        const att = get.attitude(player2, target);
        if (num2 > 0) {
          if (att <= 0) {
            return 0;
          }
          if (target.hasJudge("lebu")) {
            return att / 10;
          }
          return att / Math.sqrt(Math.min(5, 1 + target.countCards("h"))) * Math.sqrt(1 + target.hp);
        }
        if (num2 < 0) {
          if (att >= 0) {
            return 0;
          }
          if ((target.storage.dcbihuo_effect || 0) <= -2) {
            return -att / 10;
          }
          return -att / Math.sqrt(Math.min(5, 1 + target.countCards("h"))) * Math.sqrt(1 + target.hp);
        }
      }).set("numx", num).forResult();
    },
    async content(event, trigger, player) {
      const num = event.triggername == "damageEnd" ? 1 : -1;
      const target = event.targets[0];
      const effect = event.name + "_effect";
      if (typeof target.storage[effect] != "number") {
        target.storage[effect] = 0;
      }
      target.storage[effect] += num;
      target.addTempSkill(effect, { player: "phaseAfter" });
      target.markSkill(effect);
      await game.delayx();
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { player: "phaseDrawBegin2" },
        filter(event, player) {
          return typeof player.storage.dcbihuo_effect == "number" && !event.numFixed;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const num = player.countMark(event.name);
          trigger.num += num;
          game.log(player, "\u7684\u989D\u5B9A\u6478\u724C\u6570", "#g" + (num >= 0 ? "+" : "") + num);
        },
        mark: true,
        intro: { content: (num) => "\u989D\u5B9A\u6478\u724C\u6570" + (num >= 0 ? "+" : "") + num }
      }
    }
  },
  //秦宜禄
  piaoping: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    zhuanhuanji: true,
    async content(event, trigger, player) {
      player.changeZhuanhuanji("piaoping");
      const num = Math.min(player.hp, player.getHistory("useSkill", (evt) => evt.skill === "piaoping").length);
      if (num <= 0) {
        return;
      }
      if (player.storage.piaoping === true) {
        await player.draw(num);
      } else if (player.hasCard((card) => lib.filter.cardDiscardable(card, player, "piaoping"), "he")) {
        await game.delayx();
        await player.chooseToDiscard({ forced: true, position: "he", selectCard: num });
      }
    },
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u724C\u65F6\uFF0C\u4F60\u5F03\u7F6EX\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u672C\u9636\u6BB5\u5185\u53D1\u52A8\u8FC7\u3016\u6F02\u840D\u3017\u7684\u6B21\u6570\u4E14\u81F3\u591A\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF09";
        }
        return "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u724C\u65F6\uFF0C\u4F60\u6478X\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u672C\u9636\u6BB5\u5185\u53D1\u52A8\u8FC7\u3016\u6F02\u840D\u3017\u7684\u6B21\u6570\u4E14\u81F3\u591A\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF09";
      }
    }
  },
  tuoxian: {
    audio: 2,
    ai: { combo: "piaoping" },
    trigger: { player: "loseAfter" },
    marktext: "\u6817",
    filter(event, player) {
      return event.type == "discard" && event.getParent(3).name == "piaoping" && player.countMark("tuoxian") > player.countMark("tuoxian_used") && event.cards.filterInD("d").length > 0;
    },
    async cost(event, trigger, player) {
      const cards2 = trigger.cards.filterInD("d");
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt(event.skill), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97" + get.translation(cards2)).set("ai", function(target) {
        const player2 = _status.event.player;
        let att = get.attitude(player2, target);
        if (att < 0) {
          return 0;
        }
        if (target.hasSkillTag("nogain")) {
          att /= 10;
        }
        return att * Math.pow(1 + target.countCards("he"), 0.25);
      }).forResult();
      event.result.cards = cards2;
    },
    async content(event, trigger, player) {
      const target = event.targets[0], cards2 = event.cards;
      player.addSkill(event.name + "_used");
      player.addMark(event.name + "_used", 1, false);
      await target.gain(cards2, "gain2");
      const result = await target.chooseControl().set("choiceList", ["\u5F03\u7F6E\u533A\u57DF\u5185\u7684" + get.cnNumber(cards2.length) + "\u5F20\u724C", "\u4EE4" + get.translation(player) + "\u7684\u3016\u6F02\u840D\u3017\u4E8E\u672C\u56DE\u5408\u5185\u5931\u6548"]).set("ai", function() {
        const player2 = _status.event.player, target2 = _status.event.getParent().player;
        if (player2.hasCard(function(card) {
          return get.effect(player2, { name: card.viewAs || card.name }, player2, player2) < 0;
        }, "j") || player2.hasCard(function(card) {
          return get.value(card, player2) <= 0;
        })) {
          return 0;
        }
        if (get.attitude(player2, target2) <= 0 || !target2.isPhaseUsing()) {
          return 1;
        }
        if (!target2.needsToDiscard() && !target2.hasCard(function(card) {
          return !target2.hasValueTarget(card, null, true);
        }, "hs")) {
          return 1;
        }
        return 0;
      }).forResult();
      if (result.index == 0) {
        const num = Math.min(target.countCards("hej"), cards2.length);
        if (target.countCards("j") > 0) {
          await target.discardPlayerCard(target, num, true, "hej");
        } else {
          await target.chooseToDiscard("he", true, num);
        }
      } else {
        player.tempBanSkill("piaoping");
      }
    },
    init(player) {
      player.addMark("tuoxian", 1, false);
    },
    onremove: true,
    intro: {
      name2: "\u6817",
      markcount(storage, player) {
        return player.countMark("tuoxian") - player.countMark("tuoxian_used");
      },
      content(storage, player) {
        return `\u5269\u4F59\u53EF\u7528${player.countMark("tuoxian") - player.countMark("tuoxian_used")}\u6B21`;
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  zhuili: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      if (player === event.player || get.color(event.card) !== "black") {
        return false;
      }
      return player.hasSkill("piaoping", null, null, false);
    },
    async content(event, trigger, player) {
      if (player.storage.piaoping === true) {
        player.changeZhuanhuanji("piaoping");
      } else {
        player.addMark("tuoxian", 1, false);
        if (player.getAllHistory("useSkill", (evt) => evt.skill === "tuoxian").length > 3) {
          player.tempBanSkill("zhuili");
        }
      }
      await game.delayx();
    },
    ai: { combo: "piaoping" }
  },
  //闫柔
  choutao: {
    audio: 2,
    trigger: {
      player: "useCard",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      if (event.card.name !== "sha" || !event.player.isIn()) {
        return false;
      }
      if (player === event.player) {
        return player.hasCard((card) => lib.filter.cardDiscardable(card, player, "choutao"), "he");
      }
      return event.player.hasCard((card) => lib.filter.canBeDiscarded(card, player, event.player), "he");
    },
    check(event, player) {
      if (player === event.player) {
        if (!player.hasCard((card) => get.value(card) <= 5, "he")) {
          return false;
        }
        for (const target of event.targets) {
          const effect = get.damageEffect(target, player, player);
          if (effect < 0) {
            return false;
          }
          if (target.hasShan() && effect > 0) {
            return true;
          }
        }
        let hasSha = false;
        return player.getCardUsable({ name: "sha" }) <= 0 && player.hasCard((card) => {
          if (!hasSha && get.name(card) === "sha" && player.getUseValue(card) > 0) {
            hasSha = true;
            return false;
          }
          return hasSha && get.value(card) <= 5;
        }, "hs");
      }
      const discardEffect = get.effect(event.player, { name: "guohe_copy2" }, player, player);
      const damageEffect = get.damageEffect(player, event.player, player);
      if (!player.hasShan()) {
        return discardEffect > 0;
      }
      if (damageEffect > 0) {
        return discardEffect > 0;
      }
      return player.hp > 2 && damageEffect < discardEffect;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      if (player !== game.me && !player.isOnline() && !player.isUnderControl()) {
        await game.delayx();
      }
      if (player === trigger.player) {
        await player.chooseToDiscard({
          position: "he",
          forced: true,
          ai: (card) => {
            const player2 = _status.event.player;
            let value = player2.getUseValue(card);
            if (get.name(card) === "sha" && player2.getUseValue(card) > 0) {
              value += 5;
            }
            return 20 - value;
          }
        });
      } else {
        await player.discardPlayerCard({
          target: trigger.player,
          forced: true,
          position: "he"
        });
      }
      trigger.directHit.addArray(game.players);
      if (player === trigger.player && trigger.addCount !== false) {
        trigger.addCount = false;
        const stat = player.getStat().card;
        const name = trigger.card.name;
        if (typeof stat[name] === "number") {
          stat[name]--;
        }
      }
    }
  },
  xiangshu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    limited: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      var _a;
      return ((_a = player.getStat("damage")) != null ? _a : 0) > 0 && game.hasPlayer((current) => current.isDamaged());
    },
    async cost(event, trigger, player) {
      var _a;
      const num = Math.min(5, (_a = player.getStat("damage")) != null ? _a : 0);
      const result = await player.chooseTarget({
        prompt: "\u662F\u5426\u53D1\u52A8\u9650\u5B9A\u6280\u3010\u8944\u620D\u3011\uFF1F",
        prompt2: `\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D${num}\u70B9\u4F53\u529B\u5E76\u6478${get.cnNumber(num)}\u5F20\u724C`,
        filterTarget: (card, player2, target) => target.isDamaged(),
        ai: (target) => {
          const att = get.attitude(player, target);
          if (att > 0 && num >= Math.min(player.hp, 2)) {
            return att * Math.sqrt(target.getDamagedHp());
          }
          return 0;
        }
      }).forResult();
      event.result = {
        bool: result.bool,
        targets: result.targets,
        cost_data: num
      };
    },
    async content(event, trigger, player) {
      const num = event.cost_data;
      const target = event.targets[0];
      player.awakenSkill(event.name);
      await target.recover(num);
      await target.draw(num);
      if (player !== target) {
        player.addExpose(0.2);
      }
    }
  },
  //朱灵
  dczhanyi: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      const types = ["basic", "trick", "equip"];
      const cards2 = player.getCards("he");
      return types.some((type) => {
        const ofType = cards2.filter((card) => get.type2(card, player) === type);
        return ofType.length > 0 && ofType.every((card) => lib.filter.cardDiscardable(card, player, "dczhanyi"));
      });
    },
    async cost(event, trigger, player) {
      const allTypes = ["basic", "trick", "equip"];
      const cards2 = player.getCards("he");
      const types = allTypes.filter((type) => {
        const ofType = cards2.filter((card) => get.type2(card, player) === type);
        return ofType.length > 0 && ofType.every((card) => lib.filter.cardDiscardable(card, player, "dczhanyi"));
      });
      const result = await player.chooseControl({
        controls: [...types, "cancel2"],
        prompt: get.prompt("dczhanyi"),
        prompt2: "\u5F03\u7F6E\u4E00\u79CD\u7C7B\u578B\u7684\u6240\u6709\u724C",
        ai: () => {
          const player2 = _status.event.player;
          const getval = (control) => {
            if (control === "cancel2") {
              return 0;
            }
            const hs = player2.getCards("h");
            let eff2 = 0;
            const es = player2.getCards("e");
            const ss = player2.getCards("s");
            let sha = player2.getCardUsable({ name: "sha" });
            for (const card of hs) {
              const type = get.type2(card);
              if (type === control) {
                eff2 -= get.value(card, player2);
              } else {
                switch (type) {
                  case "basic":
                    if (sha > 0 && get.name(card) === "sha") {
                      sha--;
                      let add = 3;
                      if (!player2.hasValueTarget(card) && player2.hasValueTarget(card, false)) {
                        add += player2.getUseValue(card, false);
                      }
                      eff2 += add;
                    }
                    break;
                  case "trick":
                    if (player2.hasValueTarget(card)) {
                      eff2 += 6;
                    }
                    break;
                  case "equip":
                    if (player2.hasValueTarget({ name: "guohe_copy2" })) {
                      eff2 += player2.getUseValue({ name: "guohe_copy2" });
                    }
                    break;
                }
              }
            }
            if (control === "equip") {
              for (const card of es) {
                eff2 -= get.value(card, player2);
              }
            } else {
              for (const card of ss) {
                const type = get.type2(card);
                if (type === control) {
                  continue;
                }
                switch (type) {
                  case "basic":
                    if (sha > 0 && get.name(card) === "sha") {
                      sha--;
                      let add = 3;
                      if (!player2.hasValueTarget(card) && player2.hasValueTarget(card, false)) {
                        add += player2.getUseValue(card, false);
                      }
                      eff2 += add;
                    }
                    break;
                  case "trick":
                    if (player2.hasValueTarget(card)) {
                      eff2 += 6;
                    }
                    break;
                  case "equip":
                    if (player2.hasValueTarget({ name: "guohe_copy2" })) {
                      eff2 += player2.getUseValue({ name: "guohe_copy2" });
                    }
                    break;
                }
              }
            }
            return eff2;
          };
          const controls = _status.event.controls.slice(0);
          let eff = 0;
          let current = "cancel2";
          for (const control of controls) {
            const effx = getval(control);
            if (effx > eff) {
              eff = effx;
              current = control;
            }
          }
          return current;
        }
      }).forResult();
      if (result.control === "cancel2") {
        return;
      }
      const cards22 = player.getCards("he", (card) => get.type2(card, player) === result.control);
      if (!cards22.length) {
        return;
      }
      event.result = {
        bool: true,
        cards: cards22,
        cost_data: {
          type: result.control
        }
      };
    },
    async content(event, trigger, player) {
      const cards2 = event.cards;
      const { type } = event.cost_data;
      await player.discard({ cards: cards2 });
      for (const currentType of ["basic", "trick", "equip"]) {
        if (currentType !== type) {
          player.addTempSkill(`dczhanyi_${currentType}`, { player: "phaseBegin" });
        }
      }
    },
    subSkill: {
      basic: {
        audio: "dczhanyi",
        charlotte: true,
        marktext: "\u57FA",
        mark: true,
        intro: {
          content: "\u4F7F\u7528\u57FA\u672C\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u4F24\u5BB3\u503C\u548C\u56DE\u590D\u503C\u57FA\u6570+1"
        },
        trigger: { source: ["damageBegin1", "recoverBegin"] },
        filter(event, player) {
          const evt = event.getParent();
          return evt != null && evt.type === "card" && get.type(evt.card, null, false) === "basic";
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          ++trigger.num;
        },
        mod: {
          targetInRange(card) {
            if (get.type(card) === "basic") {
              return true;
            }
          }
        },
        ai: {
          damageBonus: true
        }
      },
      trick: {
        audio: "dczhanyi",
        charlotte: true,
        marktext: "\u9526",
        mark: true,
        intro: {
          content: "\u4F7F\u7528\u9526\u56CA\u724C\u65F6\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u9526\u56CA\u724C\u4E0D\u8BA1\u5165\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650"
        },
        trigger: { player: "useCard" },
        filter(event, player) {
          return get.type2(event.card) === "trick";
        },
        forced: true,
        async content(event, trigger, player) {
          await player.draw();
        },
        mod: {
          ignoredHandcard(card, player) {
            if (get.type2(card, player) === "trick") {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name === "phaseDiscard" && get.type2(card, player) === "trick") {
              return false;
            }
          }
        }
      },
      equip: {
        audio: "dczhanyi",
        charlotte: true,
        marktext: "\u88C5",
        mark: true,
        intro: {
          content: "\u6709\u88C5\u5907\u724C\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u65F6\uFF0C\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C"
        },
        trigger: { player: "equipAfter" },
        filter(event, player) {
          return game.hasPlayer((target) => target !== player && target.hasDiscardableCards(player, "he"));
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget({
            prompt: "\u6218\u610F\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF1F",
            filterTarget: (_card, player2, target) => target !== player2 && target.hasDiscardableCards(player2, "he"),
            ai: (target) => {
              const player2 = _status.event.player;
              return get.effect(target, { name: "guohe_copy2" }, player2, player2);
            }
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          await player.discardPlayerCard({ target, position: "he", forced: true });
        }
      }
    }
  },
  //李采薇
  yijiao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && !current.hasMark("yijiao"));
    },
    filterTarget(card, player, target) {
      return target !== player && !target.hasMark("yijiao");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await player.chooseControl({
        controls: ["10\u4E2A", "20\u4E2A", "30\u4E2A", "40\u4E2A"],
        prompt: `\u8981\u4EE4${get.translation(target)}\u83B7\u5F97\u591A\u5C11\u6807\u8BB0\uFF1F`,
        ai: () => {
          const player2 = _status.event.player;
          const target2 = _status.event.getParent().target;
          if (get.attitude(player2, target2) < 0) {
            return 3;
          }
          return 0;
        }
      }).forResult();
      target.addMark("yijiao", 10 * (1 + result.index));
    },
    ai: {
      order: 1.1,
      result: {
        player: 1,
        target: -0.5
      }
    },
    group: "yijiao_effect",
    subSkill: {
      effect: {
        audio: "yijiao",
        trigger: { global: "phaseJieshuBegin" },
        forced: true,
        filter(event, player) {
          return event.player.isIn() && event.player !== player && event.player.hasMark("yijiao");
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const target = trigger.player;
          const num = target.countMark("yijiao");
          let num2 = 0;
          target.getHistory("useCard", (evt) => {
            const numz = get.number(evt.card);
            if (typeof numz === "number") {
              num2 += numz;
            }
          });
          if (num > num2) {
            const hs = target.getCards("h", (card) => lib.filter.cardDiscardable(card, target, "yijiao_effect"));
            if (hs.length) {
              await target.discard({ cards: hs.randomGets(get.rand(1, 3)) });
            }
          } else if (num === num2) {
            await target.insertPhase();
            await player.draw(2);
          } else {
            await player.draw(3);
          }
          target.removeMark("yijiao", num);
        }
      }
    },
    intro: {
      onunmark: true,
      name2: "\u5F02",
      content: "mark"
    }
  },
  qibie: {
    audio: 2,
    trigger: { global: "die" },
    filter(event, player) {
      return player.hasCards("h") && player.hasCard((card) => lib.filter.cardDiscardable(card, player, "qibie"), "h");
    },
    check(event, player) {
      return player.isDamaged() && player.countCards("h", "tao") < Math.max(2, player.hp);
    },
    async content(event, trigger, player) {
      const hs = player.getCards("h");
      await player.discard({ cards: hs });
      await player.recover();
      await player.draw(hs.length + 2);
    }
  },
  //严夫人
  channi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("h");
    },
    filterTarget: lib.filter.notMe,
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    check(card) {
      const player = _status.event.player;
      const num = player.hasSkill("nifu") ? 15 : 8;
      if (ui.selected.cards.length <= Math.max(1, player.needsToDiscard(), player.countCards("h") - 4)) {
        return num - get.value(card);
      }
      return num / 2 - get.value(card);
    },
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      const giveEvent = player.give(cards2, target);
      player.addTempSkill("channi_effect");
      await giveEvent;
      if (target.countCards("h") > 0) {
        game.broadcastAll((num) => {
          lib.skill.channi_backup.selectCard = [1, num];
        }, cards2.length);
        const next = target.chooseToUse({
          openskilldialog: `\u5C06\u81F3\u591A${get.cnNumber(cards2.length)}\u5F20\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528`,
          norestore: true,
          addCount: false,
          _backupevent: "channi_backup",
          custom: {
            add: {},
            replace: { window() {
            } }
          }
        });
        next.backup("channi_backup");
        await next;
      }
      player.removeSkill("channi_effect");
    },
    subSkill: {
      effect: {
        trigger: { global: ["damageSource", "damageEnd"] },
        filter(event, player, name) {
          if (!event.card || event.card.name !== "juedou") {
            return false;
          }
          const evt = event.getParent(2);
          if (!evt || evt.name !== "useCard" || evt.card.name !== "juedou") {
            return false;
          }
          const user = evt.player;
          const evtx = event.getParent("channi", true);
          if (!evtx || evtx.player !== player) {
            return false;
          }
          if (name === "damageSource") {
            return event.source === user && evt.cards.length;
          }
          return event.player === user && player.countCards("h");
        },
        forced: true,
        charlotte: true,
        logTarget(event, player, name) {
          return event[name === "damageSource" ? "source" : "player"];
        },
        async content(event, trigger, player) {
          const evt = trigger.getParent(2);
          if (event.triggername === "damageSource") {
            await evt.player.draw(evt.cards.length);
          } else {
            await player.chooseToDiscard({
              position: "h",
              forced: true,
              selectCard: player.countCards("h")
            });
          }
        }
      },
      backup: {
        filterCard(card) {
          return get.itemtype(card) === "card";
        },
        viewAs: { name: "juedou" },
        position: "h",
        filterTarget: lib.filter.targetEnabled,
        ai1: (card) => {
          if (get.name(card) === "sha") {
            return 0;
          }
          return 5.5 - get.value(card);
        },
        log: false,
        allowChooseAll: true
      }
    },
    ai: {
      order: 0.3,
      result: {
        target(player, target) {
          if (target === game.me || target.isOnline() || target.hasValueTarget({ name: "juedou" })) {
            return 2;
          }
          if (player.needsToDiscard()) {
            return 0.5;
          }
          return 0;
        }
      }
    }
  },
  nifu: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return player.countCards("h") !== 4;
    },
    async content(event, trigger, player) {
      const num = player.countCards("h") - 4;
      if (num > 0) {
        await player.chooseToDiscard({ position: "h", selectCard: num, forced: true, allowChooseAll: true });
      } else {
        await player.draw(-num);
      }
    }
  },
  //郝萌
  xiongmang: {
    audio: 2,
    enable: "chooseToUse",
    viewAs: { name: "sha" },
    viewAsFilter(player) {
      return player.hasCards("hs");
    },
    selectCard() {
      return [1, 4];
    },
    selectTarget() {
      const card = get.card();
      const player = get.player();
      if (card === void 0) {
        return;
      }
      const range = [1, Math.max(1, ui.selected.cards.length)];
      game.checkMod(card, player, range, "selectTarget", player);
      return range;
    },
    complexCard: true,
    filterCard(card) {
      if (!ui.selected.cards.length) {
        return true;
      }
      const suit = get.suit(card);
      for (const i of ui.selected.cards) {
        if (get.suit(i) === suit) {
          return false;
        }
      }
      return true;
    },
    filterOk() {
      if (!ui.selected.targets.length) {
        return false;
      }
      const card = get.card();
      const player = get.player();
      if (card === void 0) {
        return;
      }
      const range = [1, Math.max(1, ui.selected.cards.length)];
      game.checkMod(card, player, range, "selectTarget", player);
      return range[0] <= ui.selected.targets.length && range[1] >= ui.selected.targets.length || range[0] === -1;
    },
    check(card) {
      const player = _status.event.player;
      card = get.autoViewAs({ name: "sha" }, ui.selected.cards.concat(card));
      if (game.countPlayer((current) => (_status.event.filterTarget || lib.filter.filterTarget)(card, player, current) && get.effect_use(current, card, player, player) > 0) <= ui.selected.cards.length) {
        return 0;
      }
      return 5 - get.value(card);
    },
    position: "hs",
    onuse(links, player) {
      player.addTempSkill("xiongmang_effect");
    },
    ai: {
      order: () => get.order({ name: "sha" }) + 0.2,
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        return player.hasCards("hs");
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return event.skill === "xiongmang";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          if (!game.getGlobalHistory("changeHp", (evt) => evt.getParent().name === "damage" && evt.getParent().card && evt.getParent().card === trigger.card).length) {
            await player.loseMaxHp();
          } else {
            player.addTempSkill("xiongmang_more", ["phaseChange", "phaseAfter"]);
            player.addMark("xiongmang_more", 1, false);
          }
        }
      },
      more: {
        charlotte: true,
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("xiongmang_more");
            }
          }
        },
        intro: { content: "\u4F7F\u7528\u3010\u6740\u3011\u7684\u989D\u5B9A\u6B21\u6570+#" }
      }
    }
  },
  //庞德公
  heqia: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards(current == player ? "he" : "h") > 0);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u64CD\u4F5C\u63D0\u793A\uFF1A\u9009\u62E9\u8981\u7ED9\u51FA\u7684\u724C\u548C\u76EE\u6807\u89D2\u8272\uFF0C\u6216\u76F4\u63A5\u9009\u62E9\u4E00\u540D\u76EE\u6807\u89D2\u8272\uFF0C\u4EE4\u5176\u5C06\u724C\u4EA4\u7ED9\u81EA\u5DF1",
        filterCard: true,
        position: "he",
        selectCard() {
          if (ui.selected.targets.length && !ui.selected.targets[0].countCards("h")) {
            return [1, Infinity];
          }
          return [0, Infinity];
        },
        filterTarget(card, player2, target) {
          if (player2 == target) {
            return false;
          }
          if (!ui.selected.cards.length) {
            return target.countCards("h") > 0;
          }
          return true;
        },
        allowChooseAll: true,
        ai1(card) {
          if (!get.event().nogive || ui.selected.cards.length) {
            return 0 - get.value(card);
          }
          return 1 / Math.max(1, get.value(card));
        },
        ai2(target) {
          return (get.attitude(get.player(), target) - 0.1) * (ui.selected.cards.length ? 1 : -1);
        },
        nogive: !game.hasPlayer((current) => current != player && get.attitude(player, current) <= 0 && current.countCards("h"))
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const {
        targets: [target],
        cards: cards2
      } = event;
      let source, num;
      if (cards2 == null ? void 0 : cards2.length) {
        await player.give(cards2, target);
        source = target;
        num = cards2.length;
      } else if (target.countCards("h")) {
        event.source = target;
        const result = await target.chooseToGive(player, "he", true, [1, Infinity], `\u9009\u62E9\u4EA4\u7ED9${get.translation(player)}\u4EFB\u610F\u5F20\u724C`, "allowChooseAll").set("ai", (card) => -get.value(card)).forResult();
        if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
          source = player;
          num = result.cards.length;
        }
      }
      event.num = num;
      if ((source == null ? void 0 : source.isIn()) && source.countCards("h")) {
        const list = get.inpileVCardList((info) => {
          if (info[0] != "basic") {
            return false;
          }
          return source.hasUseTarget({ name: info[2], nature: info[3] }, false);
        });
        if (!list.length) {
          return;
        }
        const result = await source.chooseButton(["\u662F\u5426\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u4E00\u79CD\u57FA\u672C\u724C\u4F7F\u7528\uFF1F", [list, "vcard"]]).set("ai", (button) => get.player().getUseValue({ name: button.link[2], nature: button.link[3] }, false)).forResult();
        if (!((_b = result == null ? void 0 : result.links) == null ? void 0 : _b.length)) {
          return;
        }
        source.addSkill(event.name + "_add");
        const card = { name: result.links[0][2], nature: result.links[0][3] };
        game.broadcastAll((card2) => {
          lib.skill.heqia_backup.viewAs = card2;
        }, card);
        const next = source.chooseToUse();
        next.set("openskilldialog", "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A" + get.translation(card) + "\u4F7F\u7528");
        next.set("norestore", true);
        next.set("addCount", false);
        next.set("_backupevent", "heqia_backup");
        next.set("custom", {
          add: {},
          replace: { window() {
          } }
        });
        next.backup("heqia_backup");
        await next;
      }
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        position: "h",
        filterTarget: lib.filter.targetEnabled,
        selectCard: 1,
        check: (card) => 6 - get.value(card),
        log: false
      },
      add: {
        charlotte: true,
        trigger: { player: "useCard2" },
        filter(event, player) {
          var _a;
          const evt = event.getParent(2);
          if (evt.name != "heqia" || !((_a = event.targets) == null ? void 0 : _a.length) || typeof evt.num != "number" || evt.num <= event.targets.length) {
            return false;
          }
          const { card } = event, info = get.info(card);
          if (info.allowMultiple == false) {
            return false;
          }
          if (event.targets && !info.multitarget) {
            return game.hasPlayer((current) => {
              return !event.targets.includes(current) && lib.filter.targetEnabled2(card, event.player, current);
            });
          }
          return false;
        },
        async cost(event, trigger, player) {
          player.removeSkill(event.skill);
          const num = trigger.getParent(2).num - trigger.targets.length;
          const prompt2 = "\u662F\u5426\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u81F3\u591A" + get.cnNumber(num) + "\u4E2A\u76EE\u6807\uFF1F";
          event.result = await player.chooseTarget(prompt2, [1, num], (card, player2, target) => {
            return !get.event().targets.includes(target) && lib.filter.targetEnabled2(get.event().card, get.player(), target);
          }).set("ai", (target) => {
            const trigger2 = get.event().getTrigger();
            const player2 = get.player();
            return get.effect(target, trigger2.card, player2, player2);
          }).set("card", trigger.card).set("targets", trigger.targets).forResult();
        },
        popup: false,
        async content(event, trigger, player) {
          player.line(event.targets);
          game.log(event.targets, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
          trigger.targets.addArray(event.targets);
        }
      }
    }
  },
  yinyi: {
    audio: 2,
    trigger: { player: "damageBegin1" },
    forced: true,
    usable: 1,
    filter(event, player) {
      return event.source && event.source.hp !== player.hp && !event.hasNature("linked") && event.source.countCards("h") !== player.countCards("h");
    },
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (!get.tag(card, "damage")) {
            return;
          }
          if (player.hp === target.hp || lib.linked.includes(get.nature(card))) {
            return;
          }
          const cards2 = [card];
          if (card.cards && card.cards.length) {
            cards2.addArray(card.cards);
          }
          if (ui.selected.cards.length) {
            cards2.addArray(ui.selected.cards);
          }
          if (player.countCards("h", (cardx) => !cards2.includes(cardx)) === target.countCards("h")) {
            return;
          }
          return "zeroplayertarget";
        }
      }
    }
  },
  //韩猛
  jieliang: {
    audio: 2,
    trigger: { global: "phaseDrawBegin2" },
    filter(event, player) {
      return event.player !== player && !event.numFixed && event.num > 1 && player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      const target = trigger.player;
      event.result = await player.chooseToDiscard({
        prompt: get.prompt2(event.skill, target),
        position: "he",
        chooseonly: true,
        ai: (card) => {
          if (!_status.event.goon) {
            return 0;
          }
          return 7 - get.value(card);
        }
      }).set("goon", get.attitude(player, target) < -2).forResult();
      event.result.targets = [target];
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.discard(event.cards);
      trigger.num--;
      if (get.mode() !== "identity" || player.identity !== "nei") {
        player.addExpose(0.15);
      }
      target.addMark("jieliang_less", 1, false);
      target.addTempSkill("jieliang_less");
      player.addTempSkill("jieliang_gain");
    },
    subSkill: {
      less: {
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("jieliang_less");
          }
        },
        onremove: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650-#" }
      },
      gain: {
        trigger: { global: "loseAfter" },
        charlotte: true,
        direct: true,
        filter(event, player) {
          return event.type === "discard" && event.player === _status.currentPhase && event.getParent(3).name === "phaseDiscard" && event.cards2.filterInD("d").length > 0;
        },
        async content(event, trigger, player) {
          const result = await player.chooseButton({
            createDialog: ["\u622A\u7CAE\uFF1A\u662F\u5426\u83B7\u5F97\u4E00\u5F20\u724C?", trigger.cards2.filterInD("d")],
            ai: (button) => get.value(button.link, _status.event.player)
          }).forResult();
          if (!result.bool) {
            return;
          }
          player.logSkill("jieliang", trigger.player);
          await player.gain({ cards: result.links, animate: "gain2" });
        }
      }
    }
  },
  quanjiu: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if ((card.name === "jiu" || card.name === "xujiu") && get.name(card) === "sha") {
          return num + 0.5;
        }
      },
      cardname(card, player, name) {
        if (card.name === "jiu" || card.name === "xujiu") {
          return "sha";
        }
      }
    },
    trigger: { player: "useCard1" },
    forced: true,
    filter(event, player) {
      return event.addCount !== false && event.card.isCard && event.card.name === "sha" && event.cards.length === 1 && (event.cards[0].name === "jiu" || event.cards[0].name === "xujiu");
    },
    async content(event, trigger, player) {
      trigger.addCount = false;
      const stat = player.getStat().card;
      const name = trigger.card.name;
      if (typeof stat[name] === "number") {
        stat[name]--;
      }
    }
  },
  //辛评
  fuyuan: {
    audio: 2,
    trigger: { player: ["useCard", "respond"] },
    filter(event, player) {
      const target = _status.currentPhase;
      return target && target !== player && target.isIn();
    },
    logTarget(event, player) {
      const target = _status.currentPhase;
      return target.countCards("h") < player.countCards("h") ? target : player;
    },
    check(event, player) {
      const target = lib.skill.fuyuan.logTarget(event, player);
      return get.attitude(player, target) > 0;
    },
    prompt: "\u662F\u5426\u53D1\u52A8\u3010\u8F85\u8881\u3011\uFF1F",
    prompt2(event, player) {
      const target = lib.skill.fuyuan.logTarget(event, player);
      return `\u4EE4${get.translation(target)}${target === player ? "\uFF08\u4F60\uFF09" : ""}\u6478\u4E00\u5F20\u724C`;
    },
    async content(event, trigger, player) {
      await lib.skill.fuyuan.logTarget(trigger, player).draw();
    }
  },
  zhongjie: {
    audio: 2,
    trigger: { player: "die" },
    forceDie: true,
    skillAnimation: true,
    animationColor: "gray",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai: (target) => get.attitude(_status.event.player, target)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.gainMaxHp();
      await target.recover();
      await target.draw();
    }
  },
  //张宁
  tianze: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      if (player === event.player || !event.player.isIn() || player.hasSkill("tianze_block")) {
        return false;
      }
      let evt = event.getParent("phaseUse");
      if (!evt || evt.player !== event.player) {
        return false;
      }
      return get.color(event.card) === "black" && event.player.hasHistory("lose", (event2) => {
        return event2 && event2.hs.length && (event2.relatedEvent || event2.getParent()) === event;
      }) && event.player.getHistory("useCard", (event2) => {
        return event2.getParent("phaseUse") === evt && get.color(event2.card) === "black";
      }).indexOf(event) === 0 && player.hasCard((card) => {
        if (_status.connectMode && get.position(card) == "h") {
          return true;
        }
        return get.color(card, player) == "black";
      }, "he");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(
        "he",
        "chooseonly",
        function(card, player2) {
          return get.color(card, player2) == "black";
        },
        get.prompt(event.skill, trigger.player),
        "\u5F03\u7F6E\u4E00\u5F20\u9ED1\u8272\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3"
      ).set("ai", function(card) {
        if (!_status.event.goon) {
          return 0;
        }
        return 8 - get.value(card);
      }).set("goon", get.damageEffect(trigger.player, player, player) > 0).set("logSkill", [event.skill, trigger.player]).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      await player.discard(event.cards);
      player.addTempSkill("tianze_block");
      if (get.mode() != "identity" || player.identity != "nei") {
        player.addExpose(0.2);
      }
      await trigger.player.damage();
      await game.delayx();
    },
    group: "tianze_draw",
    subSkill: {
      block: { charlotte: true },
      draw: {
        audio: "tianze",
        trigger: { global: "judgeEnd" },
        forced: true,
        locked: false,
        filter(event, player) {
          return event.player != player && event.result && event.result.color == "black";
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  difa: {
    audio: 2,
    trigger: { player: "gainAfter" },
    filter(event, player) {
      if (player != _status.currentPhase) {
        return false;
      }
      var hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      for (var i of event.cards) {
        if (hs.includes(i) && get.color(i, player) == "red" && lib.filter.cardDiscardable(i, player, "difa")) {
          return true;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      let hs = player.getCards("h"), cards2 = trigger.cards.filter(function(i) {
        return hs.includes(i) && get.color(i, player) == "red" && lib.filter.cardDiscardable(i, player, "difa");
      }), tricks = [];
      for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
        let card = ui.cardPile.childNodes[i], type = get.type2(card, false);
        if (type != "trick" || tricks.includes(type)) {
          continue;
        }
        tricks.push([card.name, get.event().player.getUseValue(card)]);
      }
      for (let i = 0; i < ui.discardPile.childNodes.length; i++) {
        let card = ui.discardPile.childNodes[i], type = get.type2(card, false);
        if (type != "trick" || tricks.includes(type)) {
          continue;
        }
        tricks.push([card.name, get.event().player.getUseValue(card)]);
      }
      tricks.sort((a, b) => b[1] - a[1]);
      let result = await player.chooseToDiscard(get.prompt2(event.skill), (card) => {
        return get.event().cards.includes(card);
      }).set("ai", (card) => {
        let val = get.event().val;
        if (typeof val !== "number") {
          return 0;
        }
        return val - get.value(card);
      }).set(
        "val",
        (function() {
          if (!tricks.length) {
            return false;
          }
          return 3 * tricks[0][1];
        })()
      ).set("cards", cards2).set("chooseonly", true).forResult();
      event.result = {
        bool: result.bool,
        cards: result.cards,
        cost_data: tricks
      };
    },
    usable: 1,
    async content(event, trigger, player) {
      await player.discard(event.cards);
      let list = lib.inpile.filter(function(i) {
        return get.type2(i, false) == "trick";
      });
      if (!list.length) {
        return;
      }
      const result = await player.chooseButton(["\u9009\u62E9\u83B7\u5F97\u4E00\u79CD\u9526\u56CA\u724C", [list.map((i) => ["\u9526\u56CA", "", i]), "vcard"]], true).set("ai", function(button) {
        var name = button.link[2];
        for (let i of get.event().list) {
          if (i[0] == name) {
            return i[1];
          }
        }
        return 0;
      }).set("list", event.cost_data).forResult();
      if (result.bool) {
        let card = get.cardPile((i) => {
          return i.name == result.links[0][2];
        });
        if (card) {
          await player.gain(card, "gain2");
        }
      }
    }
  },
  //童渊
  chaofeng: {
    audio: 2,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      return player.countCards("h") > 0 && player.isPhaseUsing() && !player.hasSkill("chaofeng_used");
    },
    popup: false,
    async cost(event, trigger, player) {
      let str = "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u6478\u4E00\u5F20\u724C", color, type;
      if (trigger.card) {
        type = get.type2(trigger.card, false);
        color = get.color(trigger.card, false);
        if (color != "none") {
          str += "\uFF1B\u82E5\u5F03\u7F6E" + get.translation(color) + "\u724C\u5219\u6539\u4E3A\u6478\u4E24\u5F20\u724C";
        }
        if (type) {
          str += "\uFF1B\u82E5\u5F03\u7F6E\u7C7B\u578B\u4E3A" + get.translation(type) + "\u7684\u724C\u5219\u4F24\u5BB3+1";
        }
      }
      const next = player.chooseToDiscard("h", get.prompt(event.skill, trigger.player), str);
      next.set("ai", (card) => {
        const { player: player2, att, color: color2, type: type2 } = get.event();
        let val = 4.2 - get.value(card);
        if (get.color(card) == color2) {
          val += 3;
        }
        if (get.type2(card) == type2) {
          if (att < 0) {
            val += 4;
          } else if (att === 0) {
            val += 2;
          } else {
            val = 0;
          }
        }
        return val;
      });
      next.set("att", get.attitude(player, trigger.player));
      next.logSkill = ["chaofeng", trigger.player];
      if (color != "none") {
        next.set("color", color);
      }
      if (type) {
        next.set("type", type);
      }
      event.result = await next.forResult();
      event.result.cost_data = [color, type];
    },
    async content(event, trigger, player) {
      player.addTempSkill(event.name + "_used", "phaseUseEnd");
      const {
        cards: [card],
        cost_data: [color, type]
      } = event;
      await player.draw(color && get.color(card, card.original == "h" ? player : false) == color ? 2 : 1);
      if (type && get.type2(card, card.original == "h" ? player : false) == type) {
        trigger.num++;
      }
    },
    subSkill: { used: { charlotte: true } }
  },
  chuanshu: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "die"] },
    limited: true,
    forceDie: true,
    filter(event, player) {
      return player.isDamaged() && (event.name == "die" || player.isIn()) && game.hasPlayer((current) => current != player);
    },
    skillAnimation: true,
    animationColor: "gray",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt2(event.skill)).set("ai", (target) => {
        return get.attitude(get.player(), target);
      }).set("forceDie", true).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      player.awakenSkill(event.name);
      const {
        targets: [target]
      } = event;
      await target.addSkills("chaofeng");
      if (player.isIn()) {
        await player.addSkills((_a = get.info(event.name).derivation) == null ? void 0 : _a.slice(1));
      }
    },
    derivation: ["chaofeng", "ollongdan", "drlt_congjian", "chuanyun"],
    ai: {
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (target.isHealthy() && target.maxHp > 1 && game.hasPlayer((current) => current != target && get.attitude(current, target) > 0)) {
              return [1, 1.6];
            }
          } else if (get.tag(card, "recover") && target.getDamagedHp() == 1) {
            return [0, 0];
          }
        }
      }
    }
  },
  longdan_tongyuan: { audio: true },
  ocongjian_tongyuan: { audio: true },
  chuanyun: {
    audio: true,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name === "sha" && event.target.hasCards("e");
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const target = trigger.target;
      const card = target.getCards("e").randomGet();
      if (card) {
        await target.discard({ cards: [card] });
      }
    }
  },
  //南华老仙
  jinghe: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return !player.hasSkill("jinghe_clear");
    },
    selectCard() {
      if (ui.selected.targets.length) {
        return [ui.selected.targets.length, 4];
      }
      return [1, 4];
    },
    selectTarget() {
      return ui.selected.cards.length;
    },
    filterTarget: true,
    filterCard(card) {
      if (ui.selected.cards.length) {
        const name = get.name(card);
        for (const selectedCard of ui.selected.cards) {
          if (get.name(selectedCard) === name) {
            return false;
          }
        }
      }
      return true;
    },
    check(card) {
      const player = _status.event.player;
      if (game.countPlayer((current) => get.attitude(player, current) > 0) > ui.selected.cards.length) {
        return 1;
      }
      return 0;
    },
    position: "h",
    complexCard: true,
    discard: false,
    lose: false,
    delay: false,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const { cards: cards2, targets } = event;
      const showEvent = player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u7ECF\u5408\u3011`);
      const skills2 = lib.skill.jinghe.derivation.randomGets(4);
      player.addTempSkill("jinghe_clear", { player: "phaseBegin" });
      targets.sortBySeat();
      await showEvent;
      for (const target of targets) {
        const result = await target.chooseControl({
          controls: [...skills2, "cancel2"],
          choiceList: skills2.map((skill2) => `<div class="skill">\u3010${get.translation(lib.translate[`${skill2}_ab`] || get.translation(skill2).slice(0, 2))}\u3011</div><div>${get.skillInfoTranslation(skill2, player, false)}</div>`),
          displayIndex: false,
          prompt: "\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD"
        }).forResult();
        const skill = result.control;
        if (skill !== "cancel2") {
          skills2.remove(skill);
          await target.addAdditionalSkills(`jinghe_${player.playerid}`, skill, true);
        }
        if (target !== game.me && !target.isOnline2()) {
          await game.delayx();
        }
      }
    },
    ai: {
      threaten: 3,
      order: 10,
      result: {
        target: 1
      }
    },
    derivation: ["releiji", "rebiyue", "new_retuxi", "remingce", "xinzhiyan", "nhyinbing", "nhhuoqi", "nhguizhu", "nhxianshou", "nhlundao", "nhguanyue", "nhyanzheng"],
    subSkill: {
      clear: {
        onremove(player) {
          game.countPlayer((current) => current.removeAdditionalSkills(`jinghe_${player.playerid}`));
        }
      }
    }
  },
  gongxiu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.hasSkill("jinghe_clear");
    },
    async cost(event, trigger, player) {
      const list1 = [];
      const list2 = [];
      let addIndex = 0;
      const choices = [];
      for (const current of game.filterPlayer()) {
        if (current.additionalSkills[`jinghe_${player.playerid}`]) {
          list1.push(current);
        } else {
          list2.push(current);
        }
      }
      list1.sortBySeat();
      if (list1.length) {
        choices.push(`\u4EE4${get.translation(list1)}${list1.length > 1 ? "\u5404" : ""}\u6478\u4E00\u5F20\u724C`);
      } else {
        addIndex++;
      }
      list2.sortBySeat();
      if (list2.length) {
        choices.push(`\u4EE4${get.translation(list2)}${list2.length > 1 ? "\u5404" : ""}\u5F03\u7F6E\u4E00\u5F20\u624B\u724C`);
      }
      const result = await player.chooseControl({
        controls: ["cancel2"],
        choiceList: choices,
        prompt: get.prompt("gongxiu"),
        ai: () => {
          if (list2.filter((current) => get.attitude(player, current) <= 0 && !current.hasSkillTag("noh")).length - list1.length > 1) {
            return 1 - addIndex;
          }
          return 0;
        }
      }).forResult();
      if (result.control === "cancel2") {
        event.result = { bool: false };
        return;
      }
      const discard = result.index + addIndex !== 0;
      event.result = {
        bool: true,
        targets: discard ? list2 : list1,
        cost_data: discard
      };
    },
    async content(event, trigger, player) {
      if (event.cost_data) {
        const discardEvents = event.targets.map(
          (current) => current.chooseToDiscard({
            position: "h",
            forced: true
          })
        );
        await Promise.all(discardEvents);
        return;
      }
      await game.asyncDraw(event.targets);
      await game.delayx();
    },
    ai: {
      combo: "jinghe"
    }
  },
  nhyinbing: {
    trigger: { source: "damageBefore" },
    forced: true,
    filter(event, player) {
      return event.card && event.card.name === "sha";
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await trigger.player.loseHp(trigger.num);
    },
    group: "nhyinbing_draw",
    subSkill: {
      draw: {
        trigger: { global: "loseHpAfter" },
        forced: true,
        filter(event, player) {
          return player !== event.player;
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    },
    ai: {
      jueqing: true
    }
  },
  nhhuoqi: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("he");
    },
    position: "he",
    filterCard: true,
    filterTarget(card, player, target) {
      return target.isMinHp();
    },
    check(card) {
      return 7 - get.value(card);
    },
    async content(event, trigger, player) {
      await event.target.recover();
      await event.target.draw();
    },
    ai: {
      order: 1,
      tag: {
        draw: 1,
        recover: 1
      },
      result: {
        target(player, target) {
          if (target.isDamaged()) {
            return 3;
          }
          if (ui.selected.cards.length) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  nhguizhu: {
    trigger: { global: "dying" },
    usable: 1,
    logTarget: "player",
    frequent: true,
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  nhxianshou: {
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    async content(event, trigger, player) {
      await event.target.draw(event.target.isHealthy() ? 2 : 1);
    },
    ai: {
      order: 1,
      tag: {
        draw: 1
      },
      result: {
        target(player, target) {
          return target.isHealthy() ? 2 : 0.5;
        }
      }
    }
  },
  nhlundao: {
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.source && player !== event.source && player.countCards("h") !== event.source.countCards("h");
    },
    logTarget: "source",
    check(event, player) {
      return player.countCards("h") < event.source.countCards("h") || get.effect(event.source, { name: "guohe_copy2" }, player, player) > 0;
    },
    async content(event, trigger, player) {
      if (player.countCards("h") > trigger.source.countCards("h")) {
        await player.draw();
      } else {
        await player.discardPlayerCard({ target: trigger.source, position: "he", forced: true });
      }
    }
  },
  nhguanyue: {
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    async content(event, trigger, player) {
      var _a;
      const cards2 = get.cards(2, true);
      const result = await player.chooseButton(["\u89C2\u6708\uFF1A\u9009\u62E9\u83B7\u5F97\u4E00\u5F20\u724C", cards2.slice(0)], true).set("ai", function(button) {
        return get.value(button.link, _status.event.player);
      }).forResult();
      if (result.bool && ((_a = result.links) == null ? void 0 : _a.length)) {
        await player.gain(result.links, "gain2");
      }
    }
  },
  nhyanzheng: {
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    filter(event, player) {
      return player.hasCards("h");
    },
    async content(event, trigger, player) {
      const num = player.countCards("h") - 1;
      const goon = game.countPlayer((current) => get.damageEffect(current, player, player) > 0) >= Math.min(3, num);
      const cardResult = await player.chooseCard({
        position: "h",
        prompt: get.prompt("nhyanzheng"),
        ai: (card) => {
          if (_status.event.goon) {
            return Math.max(1, get.value(card));
          }
          return 0;
        }
      }).set("goon", goon).forResult();
      if (!cardResult.bool) {
        return;
      }
      player.logSkill("nhyanzheng");
      const cards2 = player.getCards("h", (card) => card !== cardResult.cards[0] && lib.filter.cardDiscardable(card, player, "nhyanzheng"));
      if (!cards2.length) {
        return;
      }
      await player.discard({ cards: cards2 });
      const targetNum = Math.min(cards2.length, game.countPlayer());
      const targetResult = await player.chooseTarget({
        selectTarget: [1, targetNum],
        forced: true,
        prompt: `\u5BF9${targetNum > 1 ? "\u81F3\u591A" : ""}${get.cnNumber(targetNum)}\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3`,
        ai: (target) => {
          const player2 = _status.event.player;
          return get.damageEffect(target, player2, player2);
        }
      }).forResult();
      if (!targetResult.bool) {
        return;
      }
      const targets = targetResult.targets.sortBySeat();
      player.line(targets, "green");
      for (const target of targets) {
        await target.damage();
      }
    }
  },
  //樊稠
  xinxingluan: {
    audio: "xinfu_xingluan",
    usable: 1,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return player.isPhaseUsing();
    },
    async cost(event, trigger, player) {
      const choiceList = ["\u89C2\u770B\u724C\u5806\u4E2D\u4E24\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20", "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\u6216\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C", "\u83B7\u5F97\u573A\u4E0A\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C"];
      const choices = ["\u9009\u9879\u4E00"];
      if (game.hasPlayer((current) => current !== player && current.countCards("he") > 0)) {
        choices.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = `<span style="opacity:0.5">${choiceList[1]}</span>`;
      }
      if (game.hasPlayer((current) => current.hasCard((card) => get.number(card) === 6 && lib.filter.canBeGained(card, current, player), "ej"))) {
        choices.push("\u9009\u9879\u4E09");
      } else {
        choiceList[2] = `<span style="opacity:0.5">${choiceList[2]}</span>`;
      }
      const result = await player.chooseControl({
        controls: [...choices, "cancel2"],
        choiceList,
        prompt: get.prompt(event.skill),
        ai: () => {
          if (game.hasPlayer((current) => {
            if (current === player) {
              return false;
            }
            const att = -get.sgn(get.attitude(player, current) - 0.1);
            return current.hasCard((card) => get.number(card) === 6 && lib.filter.canBeGained(card, current, player) && get.sgn(get.useful(card, current)) === att, "ej");
          })) {
            return "\u9009\u9879\u4E09";
          }
          if (game.hasPlayer((target) => {
            if (target === player) {
              return false;
            }
            const att = get.attitude(player, target);
            return att < 0 && target.countCards("he") > 0 && !target.hasCard((card) => get.value(card, target) <= 0, "he");
          })) {
            return "\u9009\u9879\u4E8C";
          }
          return "\u9009\u9879\u4E00";
        }
      }).forResult();
      if (result.control === "cancel2") {
        return;
      }
      const results = { bool: true, cost_data: { index: choices.indexOf(result.control) } };
      if (results.cost_data.index === 1) {
        const { targets } = await player.chooseTarget({
          prompt: "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\uFF0C\u5426\u5219\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C",
          forced: true,
          filterTarget: (_card, player2, current) => current !== player2 && current.countCards("he") > 0,
          ai: (target) => {
            const att = get.attitude(player, target);
            if (att >= 0) {
              return 0;
            }
            if (!target.hasCard((card) => get.value(card, target) <= 0, "he")) {
              return -att / Math.sqrt(target.countCards("he"));
            }
            return 0;
          }
        }).forResult();
        results.targets = targets;
      } else if (results.cost_data.index === 2) {
        const { targets } = await player.chooseTarget({
          prompt: "\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u6216\u5224\u5B9A\u533A\u5185\u70B9\u6570\u4E3A6\u7684\u724C",
          forced: true,
          filterTarget: (_card, player2, current) => current.hasCard((card) => get.number(card) === 6 && lib.filter.canBeGained(card, current, player2), "ej"),
          ai: (target) => {
            const att = -get.sgn(get.attitude(player, target) - 0.1);
            const cards2 = target.getCards("ej", (card) => get.number(card) === 6 && lib.filter.canBeGained(card, target, player));
            let max = 0;
            for (const card of cards2) {
              const num = get.useful(card, target) * att;
              if (num > max) {
                max = num;
              }
              return max;
            }
          }
        }).forResult();
        results.targets = targets;
      }
      event.result = results;
    },
    async content(event, trigger, player) {
      const { index } = event.cost_data;
      if (index === 2) {
        const target = event.targets[0];
        await player.gainPlayerCard({
          target,
          position: "ej",
          forced: true,
          filterButton: (button) => get.number(button.link) === 6
        });
        return;
      }
      if (index === 1) {
        const target = event.targets[0];
        const discardResult = await target.chooseToDiscard({
          position: "he",
          prompt: `\u5F03\u7F6E\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\uFF0C\u5426\u5219\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`,
          filterCard: (card) => get.number(card) === 6,
          ai: (card) => 8 - get.value(card)
        }).forResult();
        if (discardResult.bool) {
          return;
        }
        const giveResult = await target.chooseCard({
          position: "he",
          forced: true,
          prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`
        }).forResult();
        if (giveResult.bool) {
          await target.give(giveResult.cards, player, "giveAuto");
        }
        return;
      }
      const cards2 = [];
      for (let i = 0; i < 2; i++) {
        const card = get.cardPile2((card2) => !cards2.includes(card2) && get.number(card2) === 6);
        if (!card) {
          break;
        }
        cards2.push(card);
      }
      if (!cards2.length) {
        await player.draw(6);
        return;
      }
      let gainCards = cards2;
      if (cards2.length > 1) {
        const buttonResult = await player.chooseButton({
          createDialog: ["\u5174\u4E71\uFF1A\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20", cards2],
          forced: true,
          ai: (button) => get.value(button.link, player)
        }).forResult();
        if (!buttonResult.bool) {
          return;
        }
        gainCards = buttonResult.links;
      }
      await player.gain({ cards: gainCards, animate: "gain2" });
    }
  },
  rexingluan: {
    audio: "xinfu_xingluan",
    usable: 1,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return event.targets && event.targets.length === 1 && typeof get.number(event.card, false) === "number" && player.isPhaseUsing();
    },
    async cost(event, trigger, player) {
      const num = get.number(trigger.card, false);
      const nums = get.strNumber(num);
      const list = game.filterPlayer((current) => current.hasCard((card) => get.number(card) === num && lib.filter.canBeGained(card, current, player), "ej"));
      let result;
      if (list.length) {
        result = await player.chooseTarget({
          prompt: get.prompt(event.skill),
          prompt2: `\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u6216\u5224\u5B9A\u533A\u5185\u7684\u4E00\u5F20\u70B9\u6570\u4E3A${nums}\u7684\u724C\uFF0C\u6216\u76F4\u63A5\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u70B9\u6570\u4E3A${nums}\u7684\u724C`,
          selectTarget: [0, 1],
          filterTarget: (_card, _player, target) => list.includes(target),
          ai: (target) => {
            if (!target) {
              return 1;
            }
            const att = -get.sgn(get.attitude(player, target));
            if (target.hasCard((card) => get.number(card) === num && get.effect(target, card, target, player) < 0, "j")) {
              return 1.2 * Math.abs(get.attitude(player, target));
            }
            if (target.hasCard((card) => get.number(card) === num && get.sgn(get.value(card, target) + 0.1) === att, "e")) {
              return Math.abs(get.attitude(player, target));
            }
            return 0;
          }
        }).forResult();
      } else {
        result = await player.chooseBool({
          prompt: get.prompt(event.skill),
          prompt2: `\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u70B9\u6570\u4E3A${nums}\u7684\u724C`,
          ai: () => true
        }).forResult();
      }
      result.cost_data = num;
      event.result = result;
    },
    async content(event, trigger, player) {
      var _a;
      const num = event.cost_data;
      if ((_a = event.targets) == null ? void 0 : _a.length) {
        const target = event.targets[0];
        await player.gainPlayerCard({
          target,
          position: "ej",
          forced: true,
          filterButton: (button) => get.number(button.link) === num
        });
        return;
      }
      const card = get.cardPile2((i) => get.number(i, false) === num, "random");
      if (!card) {
        return;
      }
      await player.gain({ cards: [card], animate: "gain2" });
    }
  },
  //杜夫人
  yise: {
    audio: 2,
    trigger: {
      global: "gainAfter",
      player: "loseAsyncAfter"
    },
    filter(event, player, name, target) {
      if (event.name == "loseAsync") {
        if (event.type != "gain") {
          return false;
        }
      }
      return target == null ? void 0 : target.isIn();
    },
    getIndex(event, player) {
      var _a, _b;
      const cards2 = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2;
      if (!(cards2 == null ? void 0 : cards2.length)) {
        return false;
      }
      return game.filterPlayer((current) => {
        var _a2, _b2;
        if (current == player) {
          return false;
        }
        return (_b2 = (_a2 = event.getg) == null ? void 0 : _a2.call(event, current)) == null ? void 0 : _b2.some((card) => {
          if (!cards2.includes(card)) {
            return false;
          }
          return get.color(card, player) == "red" && current.isDamaged() || get.color(card, player) == "black";
        });
      }).sortBySeat();
    },
    async cost(event, trigger, player) {
      const target = event.indexedData;
      const colors = ["red", "black"].filter((color) => trigger.getg(target).some((card) => trigger.getl(player).cards2.includes(card) && get.color(card, player) == color));
      const result = await player.chooseButton(
        [
          get.prompt(event.skill, target),
          [
            [
              ["recover", `\u4EE4${get.translation(target)}\u56DE\u590D1\u70B9\u4F53\u529B`],
              ["damage", `\u4EE4${get.translation(target)}\u4E0B\u6B21\u53D7\u5230\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1`]
            ],
            "textbutton"
          ]
        ],
        [1, colors.length]
      ).set("filterButton", (button) => {
        const { player: player2, target: target2, colors: colors2 } = get.event();
        const link = button.link;
        if (link == "recover") {
          return colors2.includes("red") && target2.isDamaged();
        }
        return colors2.includes("black");
      }).set("ai", (button) => {
        const { player: player2, target: target2, colors: colors2 } = get.event();
        const link = button.link;
        if (link == "recover" && get.recoverEffect(target2, player2, player2) > 0) {
          return 2;
        }
        if (link == "damage" && get.attitude(player2, target2) < 0) {
          return 1;
        }
        return 0;
      }).set("target", target).set("colors", colors).forResult();
      event.result = {
        bool: result == null ? void 0 : result.bool,
        cost_data: result == null ? void 0 : result.links,
        targets: [target]
      };
    },
    async content(event, trigger, player) {
      const { indexedData: target, cost_data } = event;
      if (cost_data.includes("recover")) {
        await target.recover();
      }
      if (cost_data.includes("damage")) {
        target.addSkill(event.name + "_damage");
        target.addMark(event.name + "_damage", 1, false);
        game.log(target, "\u4E0B\u4E00\u6B21\u53D7\u5230\u3010\u6740\u3011\u7684\u4F24\u5BB3", "#g+1");
      }
    },
    subSkill: {
      damage: {
        charlotte: true,
        onremove: true,
        trigger: { player: "damageBegin3" },
        filter(event, player) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) == "sha";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        intro: { content: "\u4E0B\u4E00\u6B21\u53D7\u5230\u6740\u7684\u4F24\u5BB3+#" }
      }
    }
  },
  shunshi: {
    audio: 2,
    trigger: { player: ["damageEnd", "phaseZhunbeiBegin"] },
    filter(event, player) {
      return (event.name != "damage" || player != _status.currentPhase) && player.countCards("he") > 0 && game.hasPlayer((current) => current != player && current != event.source);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard: true,
        filterTarget(card, player2, target) {
          return target != player2 && target != _status.event.source;
        },
        position: "he",
        source: trigger.source,
        ai1(card) {
          const { player: player2, source } = get.event();
          if (player2.hasSkill("yise")) {
            if (get.color(card, player2) == "red" && game.hasPlayer((current) => {
              return current != player2 && current != source && current.isDamaged() && get.recoverEffect(current, player2, player2) > 0;
            })) {
              return 10 - get.value(card);
            }
            if (get.color(card, player2) == "black") {
              return 4 - get.value(card);
            }
          }
          return 8 - get.value(card);
        },
        ai2(target) {
          const player2 = get.player(), card = ui.selected.cards[0];
          if (player2.hasSkill("yise")) {
            if (get.color(card) == "red" && target.isDamaged()) {
              return 2 * get.recoverEffect(target, player2, player2);
            }
            if (get.color(card) == "black") {
              return -get.attitude(player2, target);
            }
          }
          if (get.value(card, target) < 0) {
            return -get.attitude(player2, target);
          }
          if (get.value(card, target) < 1) {
            return 0.01 * -get.attitude(player2, target);
          }
          return Math.max(1, get.value(card, target) - get.value(card, player2)) * get.attitude(player2, target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      await player.give(event.cards, event.targets[0]);
      player.addMark(event.name + "_mark", 1, false);
      player.addTempSkill(event.name + "_mark", { player: "phaseEnd" });
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        trigger: { player: "phaseDrawBegin2" },
        filter(event, player) {
          return !event.numFixed;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
        },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("shunshi_mark");
          },
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("shunshi_mark");
            }
          }
        },
        intro: { content: "\u62E5\u6709#\u5C42\u201C\u987A\u4E16\u201D\u6548\u679C" }
      }
    }
  },
  xianwei: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.hasEnabledSlot();
    },
    async content(event, trigger, player) {
      const disableResult = await player.chooseToDisable({
        ai: (event2, player2, list) => {
          const getVal = (num2) => {
            const card2 = player2.getEquip(num2);
            if (card2) {
              const val = get.value(card2);
              if (val > 0) {
                return 0;
              }
              return 5 - val;
            }
            switch (num2) {
              case "equip3":
                return 4.5;
              case "equip4":
                return 4.4;
              case "equip5":
                return 4.3;
              case "equip2":
                return (3 - player2.hp) * 1.5;
              case "equip1": {
                if (game.hasPlayer((current) => (get.realAttitude || get.attitude)(player2, current) < 0 && get.distance(player2, current) > 1)) {
                  return 0;
                }
                return 3.2;
              }
            }
          };
          list.sort((a, b) => getVal(b) - getVal(a));
          return list[0];
        }
      }).forResult();
      const cardType = disableResult.control;
      const num = player.countDisabledSlot();
      if (num < 5) {
        await player.draw(5 - num);
      }
      if (!game.hasPlayer((current) => current !== player)) {
        return;
      }
      const targetResult = await player.chooseTarget({
        filterTarget: lib.filter.notMe,
        forced: true,
        prompt: `\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4ECE\u724C\u5806\u4E2D\u4F7F\u7528\u4E00\u5F20${get.translation(cardType)}\u724C`,
        ai: (target2) => {
          const card2 = get.cardPile2((card3) => get.subtype(card3) === cardType && target2.canUse(card3, target2));
          if (!card2) {
            return 0;
          }
          return get.effect(target2, card2, target2, player);
        }
      }).forResult();
      if (!targetResult.bool) {
        return;
      }
      const target = targetResult.targets[0];
      player.line(target, "green");
      const card = get.cardPile2((card2) => get.subtype(card2) === cardType && target.canUse(card2, target));
      if (card) {
        await target.chooseUseTarget({ card, nopopup: true, forced: true });
      } else {
        await target.draw();
      }
    },
    group: "xianwei_all",
    subSkill: {
      all: {
        audio: "xianwei",
        trigger: { player: "disableEquipAfter" },
        forced: true,
        filter(event, player) {
          return !player.hasEnabledSlot();
        },
        async content(event, trigger, player) {
          await player.gainMaxHp(2);
          player.addSkill("xianwei_effect");
        }
      },
      effect: {
        charlotte: true,
        mark: true,
        intro: { content: "\u548C\u5176\u4ED6\u89D2\u8272\u89C6\u4E3A\u5728\u5F7C\u6B64\u7684\u653B\u51FB\u8303\u56F4\u5185" },
        mod: {
          inRange: () => true,
          inRangeOf: () => true
        }
      }
    }
  },
  rehuoshui: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      const num = Math.min(game.countPlayer() - 1, Math.max(1, player.getDamagedHp()));
      let prompt2;
      if (num > 1) {
        const descriptions = ["\u7B2C\u4E00\u540D\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F", "\uFF1B\u7B2C\u4E8C\u540D\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C", "\uFF1B\u7B2C\u4E09\u540D\u53CA\u4E4B\u540E\u89D2\u8272\u5F03\u7F6E\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C"];
        prompt2 = `\u9009\u62E9\u81F3\u591A${get.cnNumber(num)}\u540D\u5176\u4ED6\u89D2\u8272\u3002${descriptions.slice(0, Math.min(3, num)).join("")}\u3002`;
      } else {
        prompt2 = "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u672C\u56DE\u5408\u5185\u5931\u6548";
      }
      event.result = await player.chooseTarget({
        selectTarget: [1, num],
        prompt: get.prompt("rehuoshui"),
        prompt2,
        filterTarget: lib.filter.notMe,
        ai: (target) => {
          let attitude = -get.attitude(player, target);
          if (attitude <= 0) {
            return 0;
          }
          if (target.hasSkillTag("maixie") || target.hasSkill("maixie_hp") || target.hasSkill("maixie_defed")) {
            attitude *= 3;
          }
          return attitude / get.threaten(target);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const targets = event.targets;
      targets[0].addTempSkill("fengyin");
      if ((_a = targets[1]) == null ? void 0 : _a.hasCards("h")) {
        const result = await targets[1].chooseCard({
          position: "h",
          forced: true,
          prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u624B\u724C`
        }).forResult();
        if (result.bool && ((_b = result.cards) == null ? void 0 : _b.length)) {
          await targets[1].give(result.cards, player);
        }
      }
      for (const target of targets.slice(2)) {
        const equipCount = target.countCards("e");
        if (equipCount > 0) {
          await target.chooseToDiscard({
            position: "e",
            forced: true,
            selectCard: equipCount
          });
        }
      }
      await game.delayx();
    }
  },
  reqingcheng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.reqingcheng.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasSex("male") && target.countCards("h") <= player.countCards("h");
    },
    async content(event, trigger, player) {
      await player.swapHandcards(event.target);
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          if (target.hasCards("h")) {
            return -Math.max(get.value(target.getCards("h"), player) - get.value(player.getCards("h"), player), 0);
          }
          return 0;
        }
      }
    }
  },
  //丘力居
  koulve: {
    audio: 2,
    trigger: { source: "damageSource" },
    logTarget: "player",
    filter(event, player) {
      return event.player.isDamaged() && event.player.countCards("h") > 0 && player.isPhaseUsing();
    },
    check(event, player) {
      if (player.hp === 1 && player.isHealthy()) {
        return false;
      }
      return get.attitude(player, event.player) <= 0;
    },
    async content(event, trigger, player) {
      var _a;
      const target = trigger.player;
      const result = await player.choosePlayerCard({
        target,
        position: "h",
        forced: true,
        selectButton: target.getDamagedHp()
      }).forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const cards2 = result.cards;
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u5BBC\u7565\u3011`);
      const gains = [];
      let red = false;
      for (const card of cards2) {
        const type = get.type2(card, target);
        if ((type === "basic" || type === "trick") && get.tag(card, "damage") > 0) {
          gains.push(card);
        }
        if (!red && get.color(card, target) === "red") {
          red = true;
        }
      }
      if (gains.length) {
        await player.gain({ cards: gains, animate: "give" });
      }
      if (!red) {
        return;
      }
      if (player.isDamaged()) {
        await player.loseMaxHp();
      } else {
        await player.loseHp();
      }
      await player.draw(2);
    }
  },
  qljsuiren: {
    audio: 2,
    trigger: { player: "die" },
    forceDie: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.hasCards("h", (card) => {
        const type = get.type(card, null, player);
        return (type === "basic" || type === "trick") && get.tag(card, "damage") > 0;
      });
    },
    async cost(event, trigger, player) {
      const filterCard = (card) => {
        const type = get.type(card, null, player);
        return (type === "basic" || type === "trick") && get.tag(card, "damage") > 0;
      };
      const cards2 = player.getCards("h", filterCard);
      event.result = await player.chooseTarget({
        filterTarget: lib.filter.notMe,
        prompt: get.prompt(event.skill),
        prompt2: "\u5C06\u6240\u6709\u4F24\u5BB3\u6027\u57FA\u672C\u724C\u548C\u9526\u56CA\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
        ai: (target) => {
          let att = get.attitude(player, target);
          if (att <= 0) {
            return 0;
          }
          if (target.hasSkillTag("nogain")) {
            att /= 100;
          }
          let num = 0.1;
          for (const card of cards2) {
            num += Math.max(0, target.getUseValue(card));
          }
          return num * att;
        }
      }).set("forceDie", true).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const filterCard = (card) => {
        const type = get.type(card, null, player);
        return (type === "basic" || type === "trick") && get.tag(card, "damage") > 0;
      };
      await player.give(player.getCards("h", filterCard), target, "give");
    }
  },
  //胡车儿
  redaoji: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      if (player === event.player || get.subtype(event.card, false) !== "equip1" || event.player.isDead() && !event.cards.filterInD().length) {
        return false;
      }
      const all = event.player.getAllHistory("useCard");
      for (const evt of all) {
        if (get.subtype(evt.card, false) === "equip1") {
          return evt === event;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      const cards2 = trigger.cards.filterInD();
      const list = [];
      const addIndex = cards2.length ? 0 : 1;
      if (cards2.length) {
        list.push(`\u83B7\u5F97${get.translation(cards2)}`);
      }
      if (trigger.player.isIn()) {
        list.push(`\u4EE4${get.translation(trigger.player)}\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011`);
      }
      const result = await player.chooseControl({
        controls: ["cancel2"],
        choiceList: list,
        prompt: get.prompt(event.skill, trigger.player),
        ai: () => {
          if (addIndex === 0) {
            const choice = get.attitude(player, trigger.player) < 0 ? 1 : "cancel2";
            if (player.countMark("fuzhong") === 3) {
              return choice;
            }
            if (get.effect(trigger.targets[0], trigger.card, trigger.player, player) <= 0) {
              return 0;
            }
            return choice;
          }
          return get.attitude(player, trigger.player) < 0 ? 0 : "cancel2";
        }
      }).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        targets: [trigger.player],
        cost_data: {
          index: result.index + addIndex,
          cards: cards2
        }
      };
    },
    async content(event, trigger, player) {
      await game.delayx();
      if (event.cost_data.index === 0) {
        await player.gain({ cards: event.cost_data.cards, animate: "gain2" });
        return;
      }
      trigger.player.addTempSkill("redaoji2");
    }
  },
  redaoji2: {
    charlotte: true,
    mark: true,
    mod: {
      cardEnabled(card) {
        if (card.name === "sha") {
          return false;
        }
      },
      cardRespondable(card) {
        if (card.name === "sha") {
          return false;
        }
      }
    },
    intro: {
      content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u6740"
    }
  },
  fuzhong: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event, player) {
      return player.countMark("fuzhong") > 3;
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        filterTarget: lib.filter.notMe,
        prompt: "\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3",
        forced: true,
        ai: (target) => {
          const player2 = _status.event.player;
          return get.damageEffect(target, player2, player2);
        }
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.line(target);
        await target.damage({ nocard: true });
      }
      player.removeMark("fuzhong", 4);
    },
    marktext: "\u91CD",
    intro: { content: "mark" },
    group: ["fuzhong_gain", "fuzhong_yingzi"],
    mod: {
      maxHandcard(player, num) {
        if (player.countMark("fuzhong") > 2) {
          return num + 3;
        }
      },
      globalFrom(player, target, num) {
        if (player.countMark("fuzhong") > 1) {
          return num - 2;
        }
      }
    },
    subSkill: {
      gain: {
        audio: "fuzhong",
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        forced: true,
        filter(event, player) {
          return player !== _status.currentPhase && event.getg(player).length > 0;
        },
        async content(event, trigger, player) {
          player.addMark("fuzhong", 1);
        }
      },
      yingzi: {
        audio: "fuzhong",
        trigger: { player: "phaseDrawBegin2" },
        forced: true,
        filter(event, player) {
          return !event.numFixed && player.countMark("fuzhong") > 0;
        },
        async content(event, trigger, player) {
          trigger.num++;
        }
      }
    }
  },
  //董承
  xuezhao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.maxHp > 0 && player.hasCards("h");
    },
    filterCard: true,
    position: "h",
    filterTarget: lib.filter.notMe,
    selectTarget() {
      return [1, _status.event.player.maxHp];
    },
    check(card) {
      return 2 * (_status.event.player.maxHp + 2) - get.value(card);
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result = { bool: false };
      if (target.hasCards("he")) {
        result = await target.chooseCard({
          position: "he",
          prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u6216\u4E0D\u80FD\u54CD\u5E94\u5176\u4F7F\u7528\u7684\u724C\u76F4\u5230\u56DE\u5408\u7ED3\u675F`,
          ai: (card) => {
            const player2 = _status.event.player;
            const target2 = _status.event.getParent().player;
            const val = get.value(card);
            if (get.attitude(player2, target2) <= 0) {
              return -val;
            }
            if (get.name(card, target2) === "sha" && target2.hasValueTarget(card)) {
              return 30 - val;
            }
            return 20 - val;
          }
        }).forResult();
      }
      if (!result.bool) {
        player.addTempSkill("xuezhao_hit");
        player.markAuto("xuezhao_hit", [target]);
        return;
      }
      player.addTempSkill("xuezhao_sha");
      player.addMark("xuezhao_sha", 1, false);
      await target.give(result.cards, player);
      await target.draw();
    },
    async contentAfter(event, trigger, player) {
      if (!player.getHistory("gain", (evt) => evt.getParent("useSkill") === event.getParent("useSkill")).length) {
        await player.drawTo(player.maxHp);
      }
    },
    ai: {
      threaten: 2.4,
      order: 3.6,
      result: {
        player(player, target) {
          if (get.attitude(target, player) > 0) {
            if (target.hasCards("e", (card) => get.value(card, target) < 0)) {
              return 3;
            }
            return Math.sqrt(target.countCards("he"));
          }
          if (target.mayHaveShan(player, "use") && player.hasCards("hs", (card) => !ui.selected.cards.includes(card) && get.name(card) === "sha" && player.canUse(card, target) && get.effect(target, card, player, player) !== 0)) {
            return -Math.sqrt(Math.abs(get.attitude(player, target))) / 2;
          }
          return 0.1;
        }
      }
    },
    subSkill: {
      sha: {
        charlotte: true,
        onremove: true,
        marktext: "\u8840",
        intro: { content: "\u591A\u6740#\u5200\uFF0C\u8A93\u8BDB\u66F9\u8D3C\uFF01" },
        mod: {
          cardUsable(card, player, num) {
            if (card.name === "sha") {
              return num + player.countMark("xuezhao_sha");
            }
          }
        }
      },
      hit: {
        charlotte: true,
        onremove: true,
        marktext: "\u8BCF",
        intro: { content: "$\u7BE1\u6C49\uFF0C\u5176\u5FC3\u53EF\u8BDB\uFF01" },
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.directHit.addArray(player.getStorage("xuezhao_hit"));
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return player.getStorage("xuezhao_hit").includes(arg.target);
          }
        }
      }
    }
  },
  //唐姬
  kangge: {
    audio: 2,
    trigger: { player: "phaseBegin" },
    direct: true,
    filter(event, player) {
      return player.phaseNumber === 1 && !player.storage.kangge && game.hasPlayer((current) => current !== player);
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        prompt: "\u8BF7\u9009\u62E9\u3010\u6297\u6B4C\u3011\u7684\u76EE\u6807",
        prompt2: "\u5176\u4E8E\u56DE\u5408\u5916\u6478\u724C\u540E\uFF0C\u4F60\u6478\u7B49\u91CF\u7684\u724C\uFF1B\u5176\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE4\u5176\u56DE\u590D\u4F53\u529B\u81F31\u70B9\uFF1B\u5176\u6B7B\u4EA1\u540E\uFF0C\u4F60\u5F03\u7F6E\u6240\u6709\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B",
        filterTarget: lib.filter.notMe,
        forced: true,
        ai: (target2) => get.attitude(_status.event.player, target2)
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("kangge", target);
      if ((get.mode() !== "identity" || player.identity !== "nei") && (target.identityShown || typeof target.ai.expose === "number" && target.ai.expose > 0.5)) {
        player.addExpose(0.4);
      }
      player.addSkill("kangge_clear");
      player.storage.kangge = target;
      player.markSkill("kangge");
      await game.delayx();
    },
    intro: { content: "\u5DF2\u6307\u5B9A$\u4E3A\u76EE\u6807" },
    group: ["kangge_draw", "kangge_dying", "kangge_die"],
    subSkill: {
      draw: {
        audio: "kangge",
        trigger: {
          global: ["gainAfter", "loseAsyncAfter"]
        },
        forced: true,
        filter(event, player) {
          if (player.countMark("kangge_draw") >= 3) {
            return false;
          }
          const target = player.storage.kangge;
          return target && target !== _status.currentPhase && event.getg(target).length > 0;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const num = Math.min(3 - player.countMark("kangge_draw"), trigger.getg(player.storage.kangge).length);
          player.addMark("kangge_draw", num, false);
          await player.draw(num);
        }
      },
      clear: {
        trigger: { global: "phaseBeginStart" },
        forced: true,
        firstDo: true,
        popup: false,
        charlotte: true,
        filter(event, player) {
          return player.countMark("kangge_draw") > 0;
        },
        async content(event, trigger, player) {
          player.removeMark("kangge_draw", player.countMark("kangge_draw"), false);
        }
      },
      dying: {
        audio: "kangge",
        trigger: { global: "dying" },
        logTarget: "player",
        filter(event, player) {
          return event.player === player.storage.kangge && event.player.hp < 1 && !player.hasSkill("kangge_temp");
        },
        check(event, player) {
          return get.attitude(player, event.player) > 0;
        },
        prompt2: "\u4EE4\u5176\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F31\u70B9",
        async content(event, trigger, player) {
          player.addTempSkill("kangge_temp", "roundStart");
          await trigger.player.recover(1 - trigger.player.hp);
        }
      },
      temp: {},
      die: {
        audio: "kangge",
        trigger: { global: "dieAfter" },
        filter(event, player) {
          return event.player === player.storage.kangge;
        },
        forced: true,
        async content(event, trigger, player) {
          const cards2 = player.getCards("he");
          if (cards2.length) {
            await player.discard({ cards: cards2 });
          }
          await player.loseHp();
        }
      }
    },
    ai: {
      threaten: 2
    }
  },
  jielie: {
    audio: 2,
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      return (!event.source || event.source !== player && event.source !== player.storage.kangge) && player.storage.kangge && player.storage.kangge.isIn();
    },
    async cost(event, trigger, player) {
      const result = await player.chooseControl({
        controls: [...lib.suit, "cancel2"],
        prompt: get.prompt("jielie"),
        prompt2: `\u9632\u6B62\u4F24\u5BB3\u5E76\u6539\u4E3A\u5931\u53BB\u7B49\u91CF\u4F53\u529B\uFF0C\u4E14\u4EE4${get.translation(player.storage.kangge)}\u4ECE\u5F03\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u7B49\u91CF\u7684\u82B1\u8272\u724C`,
        ai: () => {
          if (get.attitude(player, player.storage.kangge) <= 0) {
            return "cancel2";
          }
          return lib.suit.randomGet();
        }
      }).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        cost_data: {
          suit: result.control
        }
      };
    },
    logTarget(_event, player) {
      return player == null ? void 0 : player.storage.kangge;
    },
    async content(event, trigger, player) {
      const { suit } = event.cost_data;
      trigger.cancel();
      await player.loseHp(trigger.num);
      const cards2 = [];
      while (cards2.length < trigger.num) {
        const card = get.discardPile((card2) => get.suit(card2, false) === suit && !cards2.includes(card2), "random");
        if (card) {
          cards2.push(card);
        } else {
          break;
        }
      }
      if (cards2.length) {
        await player.storage.kangge.gain({
          cards: cards2,
          animate: "gain2"
        });
      }
    }
  },
  //张横
  dangzai: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return !player.isDisabledJudge() && game.hasPlayer(function(current) {
        return current != player && current.countCards("j", function(card) {
          return player.canAddJudge(card);
        }) > 0;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        function(card, player2, target) {
          return target != player2 && target.countCards("j", function(card2) {
            return player2.canAddJudge(card2);
          }) > 0;
        },
        get.prompt(event.skill),
        "\u5C06\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5224\u5B9A\u533A\u5185\u7684\u4EFB\u610F\u5F20\u724C\u79FB\u52A8\u5230\u4F60\u7684\u5224\u5B9A\u533A\u5185"
      ).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.choosePlayerCard(target, "j", true, [1, Infinity]).set("filterButton", function(button) {
        return _status.event.player.canAddJudge(button.link);
      }).forResult();
      if (result.bool && result.cards) {
        while (result.cards.length) {
          const card = result.cards.shift();
          target.$give(card, player);
          await game.delay();
          const name = card.viewAs || card.name;
          if (card.name != name) {
            await player.addJudge(name, card);
          } else {
            await player.addJudge(card);
          }
        }
      }
    }
  },
  liangjue: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    getIndex(event, player, triggername) {
      let num = 0;
      if (event.player == player) {
        if (event.name == "equip" && get.color(event.card, player) == "black") {
          num++;
        }
        if (event.name == "addJudge" && get.color(event.cards[0], player) == "black") {
          num++;
        }
      }
      if (!event.getl) {
        return num;
      }
      let evt = event.getl(player);
      if (evt.es && evt.es.length) {
        for (var i of evt.es) {
          if (get.color(i, player) == "black") {
            num++;
          }
        }
      }
      if (evt.js && evt.js.length) {
        for (var i of evt.js) {
          if (get.color(i, player) == "black") {
            num++;
          }
        }
      }
      return num;
    },
    async content(event, trigger, player) {
      await player.draw(2);
      if (player.hp > 1) {
        await player.loseHp();
      }
    }
  },
  //狼灭
  langmie: {
    audio: 2,
    trigger: { global: "phaseUseEnd" },
    filter(event, player) {
      if (player === event.player || !player.hasCards("he")) {
        return false;
      }
      const map = {};
      const list = event.player.getHistory("useCard", (evt) => {
        const phaseUseEvent = evt.getParent("phaseUse");
        return phaseUseEvent === event;
      });
      for (const evt of list) {
        const name = get.type2(evt.card, false);
        if (!map[name]) {
          map[name] = true;
          continue;
        }
        return true;
      }
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
    },
    group: "langmie_damage"
  },
  langmie_damage: {
    audio: "langmie",
    trigger: { global: "phaseEnd" },
    sourceSkill: "langmie",
    filter(event, player) {
      return event.player !== player && (event.player.getStat("damage") || 0) > 1 && player.hasCards("he");
    },
    async cost(event, trigger, player) {
      const next = player.chooseToDiscard({
        position: "he",
        chooseonly: true,
        prompt: get.prompt("langmie", trigger.player),
        prompt2: "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3",
        ai: (card) => {
          if (!_status.event.goon) {
            return 0;
          }
          return 7 - get.value(card);
        }
      }).set("goon", get.damageEffect(trigger.player, player, player) > 0);
      event.result = await next.forResult();
      event.result.targets = [trigger.player];
    },
    async content(event, trigger, player) {
      await player.discard(event.cards);
      await trigger.player.damage();
    },
    ai: { expose: 0.2 }
  },
  //牛金
  recuorui: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.hp > 0 && game.hasPlayer((current) => current !== player && current.hasGainableCards(player, "h"));
    },
    filterTarget(card, player, target) {
      return target !== player && target.hasGainableCards(player, "h");
    },
    selectTarget() {
      return [1, _status.event.player.hp];
    },
    async content(event, trigger, player) {
      if (event.num === 0) {
        player.awakenSkill(event.name);
      }
      await player.gainPlayerCard({
        target: event.target,
        forced: true,
        position: "h"
      });
    },
    ai: {
      order: 10,
      result: {
        player: 1,
        target(player, target) {
          if (target.hasSkillTag("noh")) {
            return 0;
          }
          return -1;
        }
      }
    }
  },
  reliewei: {
    audio: 2,
    trigger: { global: "dying" },
    filter(event, player) {
      return player === _status.currentPhase || player.getHistory("useSkill", (evt) => evt.skill === "reliewei").length < player.getHp();
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  //张邈
  mouni: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    filter(event, player) {
      return player.hasCards("h", "sha");
    },
    async content(event, trigger, player) {
      player.addSkill("mouni2");
      const result = await player.chooseTarget({
        prompt: get.prompt2("mouni"),
        filterTarget: lib.filter.notMe,
        ai: (target2) => {
          const player2 = _status.event.player;
          const cards3 = player2.getCards("h", "sha");
          if (get.attitude(player2, target2) >= 0 || !player2.canUse(cards3[0], target2, false) || !player2.hasJudge("lebu") && target2.mayHaveShan(player2, "use") && !player2.hasSkillTag(
            "directHit_ai",
            true,
            {
              target: target2,
              card: cards3[0]
            },
            true
          )) {
            return 0;
          }
          return get.effect(target2, cards3[0], player2, player2);
        }
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      event.target = target;
      player.logSkill("mouni", target);
      let cards2 = player.getCards("h", "sha");
      while (!event.mouni_dying) {
        const hs = player.getCards("h");
        cards2 = cards2.filter(
          (card2) => hs.includes(card2) && get.name(card2, player) === "sha" && player.canUse(
            {
              name: "sha",
              nature: get.nature(card2, player),
              isCard: true,
              cards: [card2]
            },
            target,
            false
          )
        );
        if (!cards2.length) {
          break;
        }
        const card = cards2.randomRemove(1)[0];
        await player.useCard({
          card,
          targets: [target],
          addCount: false
        });
      }
      if (player.getHistory("useCard", (evt) => {
        return evt.getParent() === event && !player.getHistory("sourceDamage", (evt2) => evt.card === evt2.card).length;
      }).length) {
        player.skip("phaseUse");
        player.skip("phaseDiscard");
      }
      player.removeSkill("mouni2");
    }
  },
  mouni2: {
    charlotte: true,
    trigger: { global: "dying" },
    forced: true,
    firstDo: true,
    popup: false,
    sourceSkill: "mouni",
    filter(event, player) {
      const evt = event.getParent("mouni");
      return evt && evt.player === player && evt.target === event.player;
    },
    async content(event, trigger, player) {
      trigger.getParent("mouni").mouni_dying = true;
    }
  },
  zongfan: {
    derivation: "zhangu",
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return !player.getHistory("skipped").includes("phaseUse") && player.countHistory("useCard", (evt) => evt.getParent().name === "mouni") > 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = player.countCards("he");
      if (num > 0) {
        const result = await player.chooseCardTarget({
          prompt: "\u662F\u5426\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1F",
          selectCard: [1, num],
          filterCard: true,
          filterTarget: lib.filter.notMe,
          position: "he",
          allowChooseAll: true,
          ai1(card) {
            if (card.name === "du") {
              return 10;
            }
            if (ui.selected.cards.length && ui.selected.cards[0].name === "du") {
              return 0;
            }
            if (ui.selected.cards.length > 4 || !game.hasPlayer((current) => get.attitude(player, current) > 0 && !current.hasSkillTag("nogain"))) {
              return 0;
            }
            return 1 / Math.max(0.1, get.value(card));
          },
          ai2(target) {
            let att = get.attitude(player, target);
            if (ui.selected.cards[0].name === "du") {
              return -att;
            }
            if (target.hasSkillTag("nogain")) {
              att /= 6;
            }
            return att;
          }
        }).forResult();
        if (result.bool) {
          const cards2 = result.cards;
          const target = result.targets[0];
          const gainNum = Math.min(5, cards2.length);
          await player.give(cards2, target);
          await player.gainMaxHp(gainNum);
          await player.recover(gainNum);
        }
      }
      await player.changeSkills(["zhangu"], ["mouni"]);
    },
    ai: {
      combo: "mouni"
    }
  },
  zhangu: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.maxHp > 1 && (!player.hasCards("h") || !player.hasCards("e"));
    },
    async content(event, trigger, player) {
      const cards2 = [];
      const types = [];
      for (let i = 0; i < 3; i++) {
        const card = get.cardPile2((card2) => !cards2.includes(card2) && !types.includes(get.type2(card2, false)));
        if (!card) {
          break;
        }
        cards2.push(card);
        types.push(get.type2(card, false));
      }
      if (cards2.length) {
        await player.gain({ cards: cards2, animate: "gain2" });
      }
      await player.loseMaxHp();
    }
  },
  //梁兴
  lulve: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      const hs = player.countCards("h");
      return hs > 1 && game.hasPlayer((target) => {
        const ts = target.countCards("h");
        return target !== player && ts > 0 && hs > ts;
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        prompt: get.prompt2("lulve"),
        filterTarget: (card, player2, target2) => {
          const hs = player2.countCards("h");
          const ts = target2.countCards("h");
          return target2 !== player2 && ts > 0 && hs > ts;
        },
        ai: (target2) => {
          const player2 = _status.event.player;
          const att = get.attitude(player2, target2);
          if (target2.isTurnedOver()) {
            return att / 10;
          }
          if (!player2.hasShan() && target2.canUse({ name: "sha", isCard: true }, player2, false) && get.effect(player2, { name: "sha", isCard: true }, target2, player2) < 0 && player2.hp < 4) {
            return 0;
          }
          return -att * Math.sqrt(target2.countCards("h"));
        }
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("lulve", target);
      const str = get.translation(player);
      const controlResult = await target.chooseControl({
        choiceList: [`\u5C06\u6240\u6709\u624B\u724C\u4EA4\u7ED9${str}\uFF0C\u7136\u540E\u5176\u5C06\u6B66\u5C06\u724C\u7FFB\u9762`, `\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9${str}\u4F7F\u7528\u3010\u6740\u3011`],
        ai: () => {
          const player2 = _status.event.player;
          const target2 = _status.event.getParent().player;
          if (player2.isTurnedOver()) {
            return 1;
          }
          if (!target2.hasShan() && player2.canUse({ name: "sha", isCard: true }, target2, false) && get.effect(target2, { name: "sha", isCard: true }, player2, player2) < 0) {
            return 0;
          }
          return Math.random() < 0.5 ? 0 : 1;
        }
      }).forResult();
      if (controlResult.index === 0) {
        await target.give(target.getCards("h"), player);
        await player.turnOver();
        return;
      }
      await target.turnOver();
      if (target.canUse({ name: "sha", isCard: true }, player, false)) {
        await target.useCard({
          card: { name: "sha", isCard: true },
          targets: [player],
          addCount: false
        });
      }
    }
  },
  lxzhuixi: {
    audio: 2,
    trigger: {
      player: "damageBegin3",
      source: "damageBegin1"
    },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return event.source && event.player.isTurnedOver() !== event.source.isTurnedOver();
    },
    async content(event, trigger, player) {
      trigger.num++;
    },
    ai: {
      combo: "lulve",
      halfneg: true
    }
  },
  //陶谦和曹嵩
  reyirang: {
    audio: "yirang",
    audioname: ["re_taoqian"],
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      if (!player.hasCards("he", (card) => get.type(card) !== "basic")) {
        return false;
      }
      return game.hasPlayer((current) => current !== player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: (_card, player2, target) => target !== player2,
        ai: (target) => (get.attitude(_status.event.player, target) - 2) * target.maxHp
      }).forResult();
    },
    async content(event, trigger, player) {
      const cards2 = player.getCards("he", (card) => get.type(card) !== "basic");
      const target = event.targets[0];
      await player.give(cards2, target, "give");
      if (target.maxHp <= player.maxHp) {
        return;
      }
      await player.gainMaxHp({
        num: target.maxHp - player.maxHp,
        forced: true
      });
      await player.recover(cards2.length);
    }
  },
  cslilu: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return !event.numFixed;
    },
    check(event, player) {
      return Math.min(player.maxHp, 5) - player.countCards("h") > 3 || game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0);
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      await player.drawTo(Math.min(player.maxHp, 5));
      const handCount = player.countCards("h");
      if (!handCount) {
        return;
      }
      let prompt = "\u5C06\u81F3\u5C11\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272";
      const markCount = player.countMark("cslilu");
      if (markCount < handCount) {
        if (markCount > 0) {
          prompt += `\u3002\u82E5\u7ED9\u51FA\u7684\u724C\u6570\u5927\u4E8E${get.cnNumber(markCount)}\u5F20\uFF0C\u5219\u4F60`;
        } else {
          prompt += "\uFF0C\u5E76";
        }
        prompt += "\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B";
      }
      const hasBeneficiary = game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain") && !current.hasJudge("lebu"));
      const goon = hasBeneficiary && markCount < handCount ? markCount + 1 : 1;
      const result = await player.chooseCardTarget({
        prompt,
        filterCard: true,
        filterTarget: lib.filter.notMe,
        selectCard: [1, Infinity],
        forced: true,
        ai1: (card) => {
          if (ui.selected.cards.length >= _status.event.goon) {
            return 0;
          }
          if (get.tag(card, "damage") && game.hasPlayer((current) => current !== player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain") && !current.hasJudge("lebu") && current.hasValueTarget(card))) {
            return 1;
          }
          return 1 / Math.max(0.1, get.value(card));
        },
        ai2: (target) => Math.sqrt(5 - Math.min(4, target.countCards("h"))) * get.attitude(_status.event.player, target),
        allowChooseAll: true
      }).set("goon", goon).forResult();
      if (!result.bool) {
        return;
      }
      const currentMarkCount = player.countMark("cslilu");
      const giveEvent = player.give(result.cards, result.targets[0]);
      let gainMaxHpEvent;
      let recoverEvent;
      if (result.cards.length > currentMarkCount) {
        gainMaxHpEvent = player.gainMaxHp();
        recoverEvent = player.recover();
      }
      player.storage.cslilu = result.cards.length;
      player.markSkill("cslilu");
      await giveEvent;
      if (gainMaxHpEvent) {
        await gainMaxHpEvent;
        await recoverEvent;
      }
    }
  },
  csyizheng: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai: (target) => {
          if (target.isTurnedOver() || target.hasJudge("lebu")) {
            return 0;
          }
          return get.attitude(_status.event.player, target) * Math.max(0, target.countCards("h") - 2);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.storage.csyizheng2 = target;
      player.addTempSkill("csyizheng2", { player: "phaseBegin" });
    },
    ai: {
      combo: "cslilu"
    }
  },
  csyizheng2: {
    audio: "csyizheng",
    trigger: {
      global: ["recoverBegin", "damageBegin1"]
    },
    forced: true,
    charlotte: true,
    sourceSkill: "csyizheng",
    logTarget(event) {
      return event.name === "damage" ? event.source : event.player;
    },
    filter(event, player) {
      const target = lib.skill.csyizheng2.logTarget(event);
      if (target !== player.storage.csyizheng2) {
        return false;
      }
      return player.maxHp > target.maxHp;
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      trigger.num++;
    },
    mark: "character",
    intro: {
      content: "$\u9020\u6210\u4F24\u5BB3\u6216\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5927\u4E8E\u5176\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u6B64\u4F24\u5BB3/\u56DE\u590D\u91CF+1"
    }
  },
  reyixiang: {
    audio: "yixiang",
    audioname: ["re_taoqian"],
    trigger: { player: "damageBegin1" },
    forced: true,
    filter(event, player) {
      const evt = event.getParent(2);
      if (evt.name !== "useCard" || evt.card !== event.card) {
        return false;
      }
      const source = evt.player;
      const phsu = evt.getParent("phaseUse");
      if (!source || source === player || source !== phsu.player) {
        return false;
      }
      return source.getHistory("useCard", (evt2) => evt2.getParent("phaseUse") === phsu)[0] === evt;
    },
    async content(event, trigger, player) {
      trigger.num--;
    },
    group: "reyixiang_card",
    subSkill: {
      card: {
        audio: "yixiang",
        audioname: ["re_taoqian"],
        trigger: { target: "useCardToTargeted" },
        forced: true,
        filter(event, player) {
          if (get.color(event.card) !== "black") {
            return false;
          }
          const evt = event.getParent();
          const source = evt.player;
          const phsu = evt.getParent("phaseUse");
          if (!source || source === player || source !== phsu.player) {
            return false;
          }
          return source.getHistory("useCard", (evt2) => evt2.getParent("phaseUse") === phsu).indexOf(evt) === 1;
        },
        async content(event, trigger, player) {
          trigger.excluded.add(player);
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target, current, isLink) {
          if (isLink || typeof card !== "object" || !player.isPhaseUsing()) {
            return;
          }
          let num;
          const evt = _status.event.getParent("useCard");
          const evt2 = _status.event.getParent("phaseUse");
          if (evt.card === card) {
            num = player.getHistory("useCard", (evt3) => evt3.getParent("phaseUse") === evt2).indexOf(evt);
          } else {
            num = player.getHistory("useCard", (evt3) => evt3.getParent("phaseUse") === evt2).length;
          }
          if (num < 0 || num > 1) {
            return;
          }
          if (num === 0 && get.tag(card, "damage")) {
            if (target.hasSkillTag("filterDamage", null, {
              player,
              card
            }) || !player.hasSkillTag("damageBonus", true, {
              target,
              card
            })) {
              return "zeroplayertarget";
            }
            return [0.5, 0, 0.5, 0];
          }
          if (num === 1 && get.color(card) === "black") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  //赵忠
  yangzhong: {
    audio: 2,
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    direct: true,
    filter(event, player) {
      const target = event.player;
      const source = event.source;
      if (player !== source && !player.hasSkill("yangzhong")) {
        return false;
      }
      if (!target || !source || !target.isIn() || !source.isIn()) {
        return false;
      }
      return source.countCards("he") > 1;
    },
    async content(event, trigger, player) {
      const next = trigger.source.chooseToDiscard({
        prompt: `\u662F\u5426\u5BF9${get.translation(trigger.player)}\u53D1\u52A8\u3010\u6B83\u4F17\u3011\uFF1F`,
        prompt2: "\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u5E76\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B",
        position: "he",
        selectCard: 2,
        ai: (card) => {
          const evt = _status.event;
          if (get.attitude(evt.player, evt.getTrigger().player) >= 0) {
            return 0;
          }
          return 7 - get.value(card);
        }
      });
      next.logSkill = ["yangzhong", trigger.player];
      const result = await next.forResult();
      if (result.bool) {
        await trigger.player.loseHp();
      }
    }
  },
  huangkong: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      if (player === _status.currentPhase || player.hasCards("h")) {
        return false;
      }
      return event.card.name === "sha" || get.type(event.card, null, false) === "trick";
    },
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  hfjieying: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai: (target) => get.attitude(player, target) * (1 + target.countCards("h", (card) => !get.tag(card, "damage") && target.hasValueTarget(card))) / (1 + target.countCards("h"))
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addTempSkill("hfjieying2", { player: "phaseEnd" });
    },
    ai: {
      expose: 0.05
    }
  },
  hfjieying2: {
    mod: {
      cardEnabled(card, player) {
        return player.storage.hfjieying2 ? false : void 0;
      },
      cardSavable(card, player) {
        return player.storage.hfjieying2 ? false : void 0;
      },
      targetInRange(card, player) {
        if (player === _status.currentPhase && (card.name === "sha" || get.type(card) === "trick")) {
          return true;
        }
      },
      aiOrder(player, card, num) {
        const info = get.info(card);
        if (!get.tag(card, "damage") && (!info || !info.toself)) {
          return num + 8;
        }
      }
    },
    onremove: true,
    trigger: { player: "useCard2" },
    direct: true,
    charlotte: true,
    sourceSkill: "hfjieying",
    filter(event, player) {
      if (player !== _status.currentPhase || event.targets.length !== 1) {
        return false;
      }
      const card = event.card;
      if (card.name !== "sha" && get.type(card) !== "trick") {
        return false;
      }
      const info = get.info(card);
      if (info.allowMultiple === false) {
        return false;
      }
      if (!event.targets || info.multitarget) {
        return false;
      }
      return game.hasPlayer((current) => !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current));
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        prompt: get.prompt("hfjieying2"),
        prompt2: `\u4E3A${get.translation(trigger.card)}\u589E\u52A0\u4E00\u4E2A\u76EE\u6807`,
        filterTarget: (card, player2, target) => !_status.event.targets.includes(target) && lib.filter.targetEnabled2(_status.event.card, player2, target),
        ai: (target) => {
          const trigger2 = _status.event.getTrigger();
          const player2 = _status.event.player;
          return get.effect(target, trigger2.card, player2, player2);
        }
      }).set("card", trigger.card).set("targets", trigger.targets).forResult();
      if (!result.bool) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      const targets = result.targets;
      player.logSkill("hfjieying2", targets);
      trigger.targets.addArray(targets);
    },
    group: "hfjieying3",
    mark: true,
    intro: {
      content(player) {
        if (player) {
          return "\u4E0D\u80FD\u4F7F\u7528\u724C\u76F4\u5230\u56DE\u5408\u7ED3\u675F";
        }
        return "\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u65F6\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u53EF\u4EE5\u591A\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807";
      }
    }
  },
  hfjieying3: {
    trigger: { source: "damageSource" },
    forced: true,
    popup: false,
    sourceSkill: "hfjieying",
    filter(event, player) {
      return !player.storage.hfjieying2 && player === _status.currentPhase;
    },
    async content(event, trigger, player) {
      player.storage.hfjieying2 = true;
    }
  },
  weipo: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      return player !== event.player && player.countCards("h") < Math.min(5, player.maxHp) && (event.card.name === "sha" || get.type(event.card) === "trick");
    },
    async content(event, trigger, player) {
      player.addTempSkill("weipo2");
      await player.drawTo(Math.min(5, player.maxHp));
      const evt = trigger.getParent();
      if (!evt.weipo) {
        evt.weipo = {};
      }
      evt.weipo[player.playerid] = player.countCards("h");
    }
  },
  weipo2: {
    charlotte: true,
    trigger: { global: "useCardAfter" },
    forced: true,
    popup: false,
    sourceSkill: "weipo",
    filter(event, player) {
      return event.weipo && event.weipo[player.playerid] !== void 0 && event.weipo[player.playerid] > player.countCards("h");
    },
    async content(event, trigger, player) {
      player.tempBanSkill("weipo", { player: "phaseBegin" });
      if (!player.hasCards("h") || !trigger.player.isIn()) {
        return;
      }
      const result = await player.chooseCard({
        position: "h",
        forced: true,
        prompt: `\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9${get.translation(trigger.player)}`
      }).forResult();
      if (result.bool) {
        await player.give(result.cards, trigger.player);
      }
    }
  },
  refuqi: {
    audio: "fuqi",
    forced: true,
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      return event.card && (get.type(event.card) === "trick" || get.type(event.card) === "basic" && !["shan", "tao", "jiu", "du"].includes(event.card.name)) && game.hasPlayer((current) => current !== player && get.distance(player, current) <= 1);
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.filterPlayer((current) => current !== player && get.distance(player, current) <= 1));
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return get.distance(player, arg.target) <= 1;
      }
    }
  },
  zhuide: {
    audio: 2,
    trigger: { player: "die" },
    forceDie: true,
    skillAnimation: true,
    animationColor: "thunder",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai: (target) => get.attitude(_status.event.player, target)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const names = [];
      const cards2 = [];
      for (let i = 0; i < 4; i++) {
        const card = get.cardPile2((card2) => !cards2.includes(card2) && !names.includes(card2.name) && get.type(card2) === "basic");
        if (!card) {
          break;
        }
        cards2.push(card);
        names.push(card.name);
      }
      if (cards2.length) {
        await target.gain({
          cards: cards2,
          animate: "gain2"
        });
      }
    }
  },
  juntun: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.maxHp > 1;
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      await player.draw(player.maxHp);
    }
  },
  jiaojie: {
    audio: 2,
    mod: {
      ignoredHandcard(card, player) {
        if (get.color(card) == "red") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && get.color(card) == "red") {
          return false;
        }
      },
      targetInRange(card) {
        const color = get.color(card);
        if (color === "black" || color === "unsure") {
          return true;
        }
      },
      cardUsable(card) {
        const color = get.color(card);
        if (color === "black" || color === "unsure") {
          return Infinity;
        }
      }
    }
  },
  decadewuniang: {
    trigger: {
      player: ["useCard", "respond"]
    },
    audio: "xinfu_wuniang",
    filter(event, player) {
      return event.card.name === "sha";
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("decadewuniang"),
        filterTarget: (card, player2, target) => player2 !== target && target.countGainableCards(player2, "he") > 0,
        ai: (target) => 10 - get.attitude(_status.event.player, target)
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.line(target, "fire");
      await player.gainPlayerCard({
        target,
        position: "he",
        forced: true
      });
      await target.draw();
      if (!player.storage.decadexushen) {
        return;
      }
      const list = game.filterPlayer((current) => current.name === "dc_guansuo" || current.name2 === "dc_guansuo");
      if (!list.length) {
        return;
      }
      await game.asyncDraw(list);
      await game.delayx();
    }
  },
  minsi: {
    audio: 2,
    enable: "phaseUse",
    getResult(cards2) {
      const l = cards2.length;
      const all = Math.pow(l, 2);
      const list = [];
      for (let i = 1; i < all; i++) {
        const array = [];
        for (let j = 0; j < l; j++) {
          if (Math.floor(i % Math.pow(2, j + 1) / Math.pow(2, j)) > 0) {
            array.push(cards2[j]);
          }
        }
        let num = 0;
        for (const card of array) {
          num += get.number(card);
        }
        if (num === 13) {
          list.push(array);
        }
      }
      if (list.length) {
        list.sort((a, b) => a.length !== b.length ? b.length - a.length : get.value(a) - get.value(b));
        return list[0];
      }
      return list;
    },
    usable: 1,
    filterCard(card) {
      let num = 0;
      for (const selected of ui.selected.cards) {
        num += get.number(selected);
      }
      return get.number(card) + num <= 13;
    },
    complexCard: true,
    selectCard() {
      let num = 0;
      for (const selected of ui.selected.cards) {
        num += get.number(selected);
      }
      if (num === 13) {
        return ui.selected.cards.length;
      }
      return ui.selected.cards.length + 2;
    },
    check(card) {
      const evt = _status.event;
      if (!evt.minsi_choice) {
        evt.minsi_choice = lib.skill.minsi.getResult(evt.player.getCards("he"));
      }
      if (!evt.minsi_choice.includes(card)) {
        return 0;
      }
      return 1;
    },
    position: "he",
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.draw({ num: cards2.length * 2, gaintag: ["minsi2"] });
      player.addTempSkill("minsi2");
    },
    ai: {
      order: 5,
      result: { player: 1 }
    }
  },
  minsi2: {
    onremove(player) {
      player.removeGaintag("minsi2");
    },
    mod: {
      targetInRange(card, player, target) {
        if (!card.cards || !card.cards.length) {
          return;
        }
        for (const i of card.cards) {
          if (!i.hasGaintag("minsi2") || get.color(i) !== "black") {
            return;
          }
        }
        return true;
      },
      ignoredHandcard(card, player) {
        if (card.hasGaintag("minsi2") && get.color(card) === "red") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name === "phaseDiscard" && card.hasGaintag("minsi2") && get.color(card) === "red") {
          return false;
        }
      },
      aiOrder(player, card, num) {
        if (get.itemtype(card) === "card" && card.hasGaintag("minsi2") && get.color(card) === "black") {
          return num - 0.1;
        }
      }
    }
  },
  jijing: {
    audio: 2,
    trigger: { player: "damageEnd" },
    frequent: true,
    async content(event, trigger, player) {
      const judgeResult = await player.judge().forResult();
      const num = judgeResult.number;
      const cards2 = player.getCards("he");
      const length = cards2.length;
      const all = Math.pow(length, 2);
      const list = [];
      for (let index = 1; index < all; index++) {
        const combination = [];
        for (let cardIndex = 0; cardIndex < length; cardIndex++) {
          if (Math.floor(index % Math.pow(2, cardIndex + 1) / Math.pow(2, cardIndex)) > 0) {
            combination.push(cards2[cardIndex]);
          }
        }
        let sum = 0;
        for (const card of combination) {
          sum += get.number(card);
        }
        if (sum === num) {
          list.push(combination);
        }
      }
      if (list.length) {
        list.sort((a, b) => get.value(a) - get.value(b));
      }
      const cardResult = list.length ? list[0] : list;
      const next = player.chooseToDiscard({
        prompt: `\u662F\u5426\u5F03\u7F6E\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E3A${get.cnNumber(num)}\u7684\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F`,
        filterCard: (card) => {
          let sum = 0;
          for (const selectedCard of ui.selected.cards) {
            sum += get.number(selectedCard);
          }
          return get.number(card) + sum <= _status.event.num;
        },
        position: "he",
        complexCard: true,
        selectCard: () => {
          let sum = 0;
          for (const card of ui.selected.cards) {
            sum += get.number(card);
          }
          if (sum === _status.event.num) {
            return ui.selected.cards.length;
          }
          return ui.selected.cards.length + 2;
        },
        ai: (card) => {
          if (!_status.event.cardResult.includes(card)) {
            return 0;
          }
          return 6 - get.value(card);
        }
      });
      next.set("num", num);
      next.set("cardResult", cardResult);
      const result = await next.forResult();
      if (!result.bool) {
        return;
      }
      await player.recover();
    }
  },
  cixiao: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    filter(event, player) {
      if (!game.hasPlayer((current) => current.hasSkill("panshi"))) {
        return true;
      }
      return player.countCards("he") >= 1 && game.hasPlayer((current) => current !== player && !current.hasSkill("panshi"));
    },
    async content(event, trigger, player) {
      if (!game.hasPlayer((current) => current.hasSkill("panshi"))) {
        const result2 = await player.chooseTarget({
          filterTarget: lib.filter.notMe,
          prompt: get.prompt("cixiao"),
          prompt2: "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u300C\u4E49\u5B50\u300D\u6807\u8BB0",
          ai: (target3) => {
            const player2 = _status.event.player;
            const attitude2 = -get.attitude(player2, target3);
            return attitude2 * target3.countCards("h");
          }
        }).forResult();
        if (!result2.bool) {
          return;
        }
        const target2 = result2.targets[0];
        player.logSkill("cixiao", target2);
        await target2.addSkills("panshi");
        return;
      }
      const list = game.filterPlayer((current) => current.hasSkill("panshi"));
      const panshiPlayer = list[0];
      const attitude = -get.attitude(player, panshiPlayer);
      const result = await player.chooseCardTarget({
        prompt: get.prompt("cixiao"),
        prompt2: `\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5C06${get.translation(list)}\u7684\u300C\u4E49\u5B50\u300D\u6807\u8BB0\u8F6C\u79FB\u7ED9\u5176\u4ED6\u89D2\u8272`,
        position: "he",
        filterTarget(card, player2, target2) {
          return player2 !== target2 && !target2.hasSkill("panshi");
        },
        filterCard: lib.filter.cardDiscardable,
        ai1(card) {
          if (_status.event.goon) {
            return 5 - get.value(card);
          }
          return 0;
        },
        ai2(target2) {
          const player2 = _status.event.player;
          const attitude2 = -get.attitude(player2, target2);
          return attitude2 * target2.countCards("h");
        },
        goon: attitude * panshiPlayer.countCards("h") <= 0
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("cixiao");
      const discardEvent = player.discard({ cards: result.cards }).set("delay", false);
      const panshiPlayers = game.filterPlayer((current) => current.hasSkill("panshi"));
      for (const current of panshiPlayers) {
        current.removeSkills("panshi");
      }
      player.line2(panshiPlayers.concat(result.targets), "green");
      target.addSkills("panshi");
      await discardEvent;
      await game.delayx();
    },
    derivation: "panshi",
    ai: { threaten: 8 }
  },
  panshi: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.hasCards("h") && game.hasPlayer((current) => current !== player && current.hasSkill("cixiao"));
    },
    async content(event, trigger, player) {
      var _a;
      const targets = game.filterPlayer((current) => current !== player && current.hasSkill("cixiao"));
      let target;
      let result;
      if (targets.length === 1) {
        event.target = targets[0];
        target = event.target;
        result = await player.chooseCard({
          position: "h",
          forced: true,
          prompt: `\u53DB\u5F11\uFF1A\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9${get.translation(targets)}`
        }).forResult();
      } else {
        result = await player.chooseCardTarget({
          prompt: `\u53DB\u5F11\uFF1A\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9${get.translation(targets)}\u4E2D\u7684\u4E00\u540D\u89D2\u8272`,
          filterCard: true,
          position: "h",
          targets,
          forced: true,
          filterTarget(card, player2, target2) {
            return _status.event.targets.includes(target2);
          }
        }).forResult();
        target = (_a = result.targets) == null ? void 0 : _a[0];
      }
      if (!result.bool) {
        return;
      }
      player.line(target);
      await player.give(result.cards, target);
    },
    mark: true,
    marktext: "\u5B50",
    intro: {
      name: "\u4E49\u5B50",
      content(_, player) {
        const targets = game.filterPlayer2((target) => target.hasSkill("cixiao", null, null, false)).sortBySeat(player);
        if (!targets.length) {
          return "\u6211\u4E49\u7236\u5462\uFF1F\uFF01";
        }
        if (["name", "name1", "name2"].some((name) => {
          if (!player[name] || !get.character(player[name]) || typeof get.translation(player[name]) !== "string") {
            return false;
          }
          return player[name].includes("lvbu") && get.translation(player[name]).includes("\u5415\u5E03");
        })) {
          return "\u516C\u82E5\u4E0D\u5F03\uFF0C\u5E03\u613F\u62DC\u4E3A\u4E49\u7236";
        }
        return `\u6211\u662F${get.translation(targets)}\u7684${((player2) => {
          switch (player2.sex) {
            case "female":
              return "\u4E49\u5973";
            case "double":
              return "\u4E49\u5B50\u4E49\u5973";
            default:
              return "\u4E49\u5B50";
          }
        })(player)}`;
      }
    },
    group: "panshi_damage",
    ai: {
      halfneg: true
    }
  },
  panshi_damage: {
    trigger: { source: "damageBegin1" },
    forced: true,
    logTarget: "player",
    sourceSkill: "panshi",
    filter(event, player) {
      return player.isPhaseUsing() && event.card && event.card.name === "sha" && event.player.hasSkill("cixiao");
    },
    async content(event, trigger, player) {
      trigger.num++;
      if (["name", "name1", "name2"].some((name) => {
        if (!player[name] || !get.character(player[name]) || typeof get.translation(player[name]) !== "string") {
          return false;
        }
        return player[name].includes("lvbu") && get.translation(player[name]).includes("\u5415\u5E03");
      })) {
        player.chat("\u543E\u5802\u5802\u4E08\u592B\uFF0C\u5B89\u80AF\u4E3A\u6C5D\u5B50\u4E4E\uFF01");
      }
      const evt = event.getParent("phaseUse");
      if (evt && evt.player === player) {
        evt.skipped = true;
      }
    }
  },
  xianshuai: {
    audio: 2,
    trigger: { global: "damageSource" },
    forced: true,
    filter(event, player) {
      return event.source && event.source.isIn() && !player.hasSkill("xianshuai2");
    },
    async content(event, trigger, player) {
      player.addTempSkill("xianshuai2", "roundStart");
      await player.draw();
      if (player === trigger.source && trigger.player.isIn()) {
        player.line(trigger.player, "green");
        await trigger.player.damage();
      }
    }
  },
  xianshuai2: { charlotte: true },
  decadexushen: {
    derivation: "decadezhennan",
    audio: "xinfu_xushen",
    trigger: { player: "dying" },
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    filter(event, player) {
      return player.hp < 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const addSkillsEvent = player.addSkills("decadezhennan");
      player.addTempSkill("decadexushen2");
      trigger.decadexushen = true;
      await addSkillsEvent;
      await player.recover();
    }
  },
  decadexushen2: {
    trigger: { player: "dyingAfter" },
    forced: true,
    popup: false,
    charlotte: true,
    sourceSkill: "decadexushen",
    filter(event, player) {
      return event.decadexushen === true && !game.hasPlayer((current) => current.name === "dc_guansuo" || current.name2 === "dc_guansuo");
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget({
        filterTarget: lib.filter.notMe,
        prompt: "\u8BB8\u8EAB\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u662F\u5426\u5C06\u5176\u6B66\u5C06\u724C\u66FF\u6362\u4E3A\u201C\u5173\u7D22\u201D\u5E76\u4EE4\u5176\u6478\u4E09\u5F20\u724C\uFF1F",
        ai: (target2) => get.attitude(_status.event.player, target2)
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      event.target = target;
      player.line(target, "fire");
      const chooseResult = await target.chooseBool({ prompt: `\u8BB8\u8EAB\uFF1A\u662F\u5426\u5C06\u81EA\u5DF1\u7684\u4E00\u5F20\u6B66\u5C06\u724C\u66FF\u6362\u4E3A\u201C\u5173\u7D22\u201D\u5E76\u4EE4${get.translation(player)}\u6478\u4E09\u5F20\u724C\uFF1F` }).forResult();
      if (chooseResult.bool) {
        let control = target.name1;
        if (target.name2 !== void 0) {
          const controlResult = await target.chooseControl({
            controls: [target.name1, target.name2],
            prompt: "\u8BF7\u9009\u62E9\u8981\u66F4\u6362\u7684\u6B66\u5C06\u724C"
          }).forResult();
          control = controlResult.control;
        }
        target.reinitCharacter(control, "dc_guansuo");
      }
      await target.draw(3);
    }
  },
  decadezhennan: {
    audio: "xinfu_zhennan",
    trigger: {
      global: "useCardToPlayered"
    },
    filter(event, player) {
      return event.isFirstTarget && event.targets && event.targets.length > 1 && get.type2(event.card) === "trick";
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3",
        filterTarget: (card, player2, target) => target !== player2,
        ai: (target) => {
          const player2 = _status.event.player;
          return get.damageEffect(target, player2, player2);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      await event.targets[0].damage();
    },
    ai: {
      expose: 0.25
    }
  },
  yujue: {
    initSkill(skill) {
      if (!lib.skill[skill]) {
        lib.skill[skill] = {
          charlotte: true,
          onremove: true,
          mark: "character",
          intro: { content: "\u4EE5$\u4E4B\u540D\uFF0C\u6388\u4E88\u6C5D\u6280\u80FD\u3016\u6267\u7B0F\u3017\uFF0C\u76F4\u81F3$\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u4E3A\u6B62\uFF01" }
        };
        lib.translate[skill] = "\u6267\u7B0F";
      }
    },
    audio: 2,
    derivation: "zhihu",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasEnabledSlot();
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u9B3B\u7235###" + lib.translate.yujue_info);
      },
      chooseControl(event, player) {
        const list = [];
        for (let i = 1; i < 6; i++) {
          if (player.hasEnabledSlot(i)) {
            list.push("equip" + i);
          }
        }
        list.push("cancel2");
        return list;
      },
      check(event, player) {
        if (player.countEnabledSlot() == 1 && player.maxHp <= 3 && player.hasSkill("tuxing")) {
          return "cancel2";
        }
        for (let i = 5; i > 0; i--) {
          if (player.hasEmptySlot(i)) {
            return "equip" + i;
          }
        }
        return "cancel2";
      },
      backup(result) {
        return {
          audio: "yujue",
          position: result.control,
          async content(event, trigger, player) {
            await player.disableEquip(lib.skill.yujue_backup.position);
            if (player.isIn() && game.hasPlayer((current) => {
              return current != player && current.countCards("h");
            })) {
              const result2 = await player.chooseTarget(true, "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u6267\u7B0F\u3017", (card, player2, target) => {
                if (player2 == target) {
                  return false;
                }
                return target.countCards("h") > 0;
              }).set("ai", (target) => {
                return get.attitude(get.player(), target) * target.countCards("h");
              }).forResult();
              if (result2 == null ? void 0 : result2.bool) {
                const target = result2.targets[0];
                player.line(target);
                const result22 = await target.chooseToGive(player, "h", true).forResult();
                if (result22 == null ? void 0 : result22.bool) {
                  player.addTempSkill("yujue_clear", { player: "phaseBeginStart" });
                  const skill = `yujue_${player.playerid}`;
                  game.broadcastAll(lib.skill.yujue.initSkill, skill);
                  target.storage[skill] = player;
                  target.addSkill(skill);
                  await target.addAdditionalSkills(skill, "zhihu");
                }
              }
            }
          }
        };
      }
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          if (player.countEnabledSlot() == 1 && player.maxHp <= 3 && player.hasSkill("tuxing")) {
            return 0;
          }
          if (game.hasPlayer(function(target) {
            if (player == target) {
              return false;
            }
            var hs = target.countCards("h");
            return hs > 2 && get.attitude(player, target) > 0;
          })) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: {
      backup: {},
      clear: {
        charlotte: true,
        onremove(player) {
          game.countPlayer((current) => {
            current.removeSkill(`yujue_${player.playerid}`);
          });
        }
      }
    }
  },
  zhihu: {
    usable: 2,
    trigger: { source: "damageSource" },
    forced: true,
    filter(event, player) {
      return player != event.player;
    },
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  tuxing: {
    audio: 2,
    trigger: { player: "disableEquipEnd" },
    forced: true,
    async content(event, trigger, player) {
      const num = trigger.slots.length;
      await player.gainMaxHp(num);
      await player.recover(num);
      if (!player.hasEnabledSlot()) {
        await player.loseMaxHp(4);
        player.addSkill(event.name + "_effect");
        player.addMark(event.name + "_effect", 1, false);
      }
    },
    ai: { combo: "yujue" },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        audio: "tuxing",
        trigger: { source: "damageBegin1" },
        forced: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
        },
        intro: { content: "\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+#" }
      }
    }
  },
  gongjian: {
    audio: 2,
    trigger: { global: "useCardToPlayered" },
    usable: 1,
    logTarget(event) {
      return event.parent.gongjian_targets.filter((target) => event.targets.includes(target) && target.hasCards("he"));
    },
    filter(event, player) {
      var _a;
      if (event.card.name !== "sha" || !event.isFirstTarget) {
        return false;
      }
      return ((_a = event.parent.gongjian_targets) == null ? void 0 : _a.some((target) => event.targets.includes(target) && target.hasCards("he"))) === true;
    },
    check(event, player) {
      const targets = event.parent.gongjian_targets.filter((target) => event.targets.includes(target) && target.hasCards("he"));
      let attitude = 0;
      for (const target of targets) {
        attitude += get.attitude(player, target);
      }
      return attitude < 0;
    },
    async content(event, trigger, player) {
      const targets = trigger.parent.gongjian_targets.filter((target) => trigger.targets.includes(target));
      for (const target of targets) {
        await player.discardPlayerCard({
          target,
          forced: true,
          position: "he",
          selectButton: [1, 2]
        }).set("forceAuto", true);
      }
      const cards2 = game.getGlobalHistory("cardMove", (evt) => evt.player && evt.hs && evt.type === "discard" && evt.getParent(3) === event).map((evt) => [evt.hs, evt.player]).flatMap(([cards3, playerx]) => cards3.filter((card) => get.name(card, playerx) === "sha" && get.position(card, true) === "d"));
      if (cards2.length) {
        await player.gain({
          cards: cards2,
          animate: "gain2"
        });
      }
    },
    group: "gongjian_count",
    subSkill: {
      count: {
        trigger: { global: "useCard1" },
        silent: true,
        firstDo: true,
        filter(event, player) {
          return event.card && event.card.name === "sha";
        },
        async content(event, trigger, player) {
          if (player.storage.gongjian) {
            trigger.gongjian_targets = player.storage.gongjian;
          }
          player.storage.gongjian = trigger.targets;
        }
      }
    }
  },
  kuimang: {
    audio: 2,
    trigger: { global: "dieAfter" },
    forced: true,
    filter(event, player) {
      return player.getAllHistory("sourceDamage", (damage) => damage.player === event.player).length > 0;
    },
    async content(event, trigger, player) {
      await player.draw(2);
    }
  },
  rexiemu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return !game.hasPlayer((current) => current.hasMark("rexiemu"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: lib.filter.notMe,
        ai: (target) => {
          const player2 = _status.event.player;
          return get.attitude(player2, target) * Math.sqrt(Math.max(1 + player2.countCards("h"), 1 + target.countCards("h")));
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addMark("rexiemu", 1);
      player.addSkill("rexiemu2");
    },
    intro: { content: "mark" },
    ai: {
      expose: 0.1
    }
  },
  rexiemu2: {
    audio: "rexiemu",
    trigger: { global: ["loseAfter"] },
    forced: true,
    charlotte: true,
    usable: 1,
    sourceSkill: "rexiemu",
    filter(event, player) {
      return (event.player === player || event.player.hasMark("rexiemu")) && ["useCard", "respond"].includes(event.getParent().name) && event.hs && event.hs.length && event.player !== _status.currentPhase && game.hasPlayer((current) => current.hasMark("rexiemu"));
    },
    async content(event, trigger, player) {
      await game.asyncDraw(game.filterPlayer((current) => current === player || current === trigger.player || current.hasMark("rexiemu")));
      await game.delayx();
    },
    group: "rexiemu3"
  },
  rexiemu3: {
    trigger: { player: "phaseBegin" },
    forced: true,
    charlotte: true,
    silent: true,
    firstDo: true,
    sourceSkill: "rexiemu",
    async content(event, trigger, player) {
      player.removeSkill("rexiemu2");
      for (const current of game.filterPlayer()) {
        const num = current.countMark("rexiemu");
        if (num) {
          current.removeMark("rexiemu", num);
        }
      }
    }
  },
  heli: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.heli.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target.countCards("h") < player.countCards("h");
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (target.hasCards("h")) {
        await target.showHandcards();
      }
      const list = [];
      const cards2 = [];
      for (const name of lib.inpile) {
        list.add(get.type2(name));
      }
      for (const type of list) {
        if (target.hasCards("h", (card2) => get.type2(card2, target) === type)) {
          continue;
        }
        const card = get.cardPile2((card2) => get.type2(card2, false) === type, "random");
        if (card) {
          cards2.push(card);
        }
      }
      if (cards2.length) {
        await target.gain({
          cards: cards2,
          animate: "gain2",
          log: true
        });
      }
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          return 1 / Math.sqrt(1 + target.countCards("h"));
        }
      }
    }
  },
  moying: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      var _a;
      if (player == _status.currentPhase || ((_a = event.relatedEvent || event.getParent()) == null ? void 0 : _a.name) == "useCard") {
        return false;
      }
      if (event.name == "gain" && event.player == player) {
        return false;
      }
      const evt = event.getl(player);
      return evt && evt.cards2 && evt.cards2.length == 1 && ["equip", "trick"].includes(get.type2(evt.cards2[0], evt.type == "discard" && evt.hs.includes(evt.cards2[0]) ? player : false));
    },
    usable: 1,
    async cost(event, trigger, player) {
      var _a;
      const number = trigger.getl(player).cards2[0].number;
      const numbers = [number - 2, number - 1, number, number + 1, number + 2].filter(function(number2) {
        return number2 >= 1 && number2 <= 13;
      });
      const suits = lib.suit.slice();
      const result = await player.chooseButton([get.prompt2("moying"), `<div class="text center">\u82B1\u8272</div>`, [suits.map((suit) => [suit, get.translation(suit)]), "tdnodes"], `<div class="text center">\u70B9\u6570</div>`, [numbers, "tdnodes"]], 2).set("filterButton", (button) => {
        const selected = ui.selected.buttons;
        if (!selected.length) {
          return true;
        }
        return typeof button.link != typeof selected[0].link;
      }).set("ai", (button) => {
        return Math.random();
      }).forResult();
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        const links = result.links;
        if (!suits.includes(links[0])) {
          links.reverse();
        }
        event.result = {
          bool: true,
          cost_data: [links[0], links[1]]
        };
      }
    },
    async content(event, trigger, player) {
      const {
        cost_data: [suit, number]
      } = event;
      const cards2 = [];
      for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
        const card = ui.cardPile.childNodes[i];
        if (get.suit(card) == suit && get.number(card) == number) {
          cards2.push(card);
        }
      }
      if (cards2.length) {
        await player.gain(cards2, "gain2");
      }
    }
  },
  //moying2: {},
  juanhui: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt("juanhui"), lib.filter.notMe, "\u9009\u62E9\u8BB0\u5F55\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u8FC7\u7684\u724C").set("ai", function(target) {
        if (target.isTurnedOver() || target.hasJudge("lebu")) {
          return Math.random();
        }
        return (1 + target.countCards("h")) * 2 + Math.random();
      }).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      player.storage.juanhui2 = target;
      player.storage.juanhui3 = [];
      player.addSkill("juanhui2");
    }
  },
  juanhui2: {
    charlotte: true,
    mark: true,
    mod: {
      cardUsable(card) {
        if (card.name === "sha" && _status.event.skill === "juanhui2_backup") {
          return Infinity;
        }
      }
    },
    intro: {
      markcount(storage, player) {
        return player.getStorage("juanhui3").length;
      },
      mark(dialog, storage, player) {
        dialog.addText("\u8BB0\u5F55\u76EE\u6807");
        dialog.addSmall([storage]);
        const vcard = player.getStorage("juanhui3");
        if (vcard.length) {
          dialog.addText("\u8BB0\u5F55\u5361\u724C");
          dialog.addSmall([vcard, "vcard"]);
        }
      },
      content(storage, player) {
        let str = `\u8BB0\u5F55\u76EE\u6807\uFF1A${get.translation(storage)}`;
        const vcard = player.getStorage("juanhui3");
        if (vcard.length) {
          str += "<br>\u8BB0\u5F55\u5361\u724C\uFF1A";
          for (const i of vcard) {
            if (i[2] === "sha" && i[3]) {
              str += get.translation(i[3]);
            }
            str += `${get.translation(i[2])}\u3001`;
          }
          str = str.slice(0, -1);
        }
        return str;
      }
    },
    onremove(player) {
      delete player.storage.juanhui2;
      delete player.storage.juanhui3;
    },
    group: "juanhui3",
    enable: "phaseUse",
    sourceSkill: "juanhui",
    filter(event, player) {
      return player.getStorage("juanhui3").length > 0 && player.hasCards("hs");
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u7EE2\u7ED8", [player.getStorage("juanhui3"), "vcard"], "hidden");
      },
      filter(button, player) {
        return lib.filter.cardEnabled(
          {
            name: button.link[2],
            nature: button.link[3]
          },
          player,
          _status.event.getParent()
        );
      },
      check(button) {
        const player = _status.event.player;
        const card = {
          name: button.link[2],
          nature: button.link[3]
        };
        return player.getUseValue(card) > 0 ? get.order(card) : -1;
      },
      backup(links, player) {
        return {
          audio: "juanhui",
          popname: true,
          filterCard: true,
          position: "hs",
          viewAs: {
            name: links[0][2],
            nature: links[0][3]
          },
          check(card) {
            return 6 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            const card = event.result.card;
            if (card.name === "sha") {
              event.getParent().addCount = false;
            }
            const vcard = player2.storage.juanhui3;
            for (let i = vcard.length - 1; i >= 0; i--) {
              if (vcard[i][2] === card.name) {
                vcard.splice(i, 1);
              }
            }
            if (vcard.length) {
              player2.markSkill("juanhui2");
            } else {
              player2.unmarkSkill("juanhui2");
              event.getParent().juanhui = true;
            }
          }
        };
      },
      prompt(links, player) {
        return `\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A${links[0][2] === "sha" && links[0][3] ? get.translation(links[0][3]) : ""}${get.translation(links[0][2])}\u4F7F\u7528`;
      }
    },
    ai: {
      order(item, player) {
        const muniu = player.getStorage("juanhui3");
        let order = 0;
        for (const info of muniu) {
          const card = { name: info[2], nature: info[3] };
          if (player.getUseValue(card) > 0) {
            order = Math.max(order, get.order(card));
          }
        }
        return order + 0.1;
      },
      result: {
        player: 1
      }
    }
  },
  juanhui3: {
    charlotte: true,
    firstDo: true,
    trigger: {
      global: "useCard2",
      player: ["phaseUseEnd", "phaseUseSkipped", "useCardAfter"]
    },
    silent: true,
    sourceSkill: "juanhui",
    filter(event, player, name) {
      if (event.name == "phaseUse") {
        return true;
      } else if (name == "useCardAfter") {
        return event.getParent().juanhui;
      }
      return event.player == player.storage.juanhui2 && event.player.isPhaseUsing() && ["basic", "trick"].includes(get.type(event.card)) && player.getStorage("juanhui3").filter(function(vcard) {
        return vcard[2] == event.card.name;
      }).length == 0;
    },
    async content(event, trigger, player) {
      if (trigger.name == "phaseUse") {
        player.removeSkill("juanhui2");
      } else if (event.triggername == "useCardAfter") {
        await player.recover();
        await player.drawTo(3);
      } else {
        var vcard = [get.type(trigger.card), "", trigger.card.name];
        if (game.hasNature(trigger.card)) {
          vcard.push(get.nature(trigger.card));
        }
        player.storage.juanhui3.push(vcard);
        player.markSkill("juanhui2");
      }
    }
  },
  mubing: {
    audio: 2,
    audioname: ["sp_key_yuri"],
    trigger: { player: "phaseUseBegin" },
    //direct:true,
    frequent: true,
    filter(event, player) {
      return player.hasCards("he");
    },
    async content(event, trigger, player) {
      const num = player.storage.mubing2 ? 4 : 3;
      const cards2 = get.cards(num);
      const orderingEvent = game.cardsGotoOrdering(cards2);
      game.log(player, "\u5C55\u793A\u4E86", cards2);
      const videoId = lib.status.videoId++;
      game.broadcastAll(
        (player2, id, cards3) => {
          const prompt = `${get.translation(player2)}\u53D1\u52A8\u4E86\u3010\u52DF\u5175\u3011`;
          const dialog = ui.create.dialog(prompt, cards3);
          dialog.videoId = id;
        },
        player,
        videoId,
        cards2
      );
      game.addVideo("showCards", player, [`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u52DF\u5175\u3011`, get.cardsInfo(cards2)]);
      await orderingEvent;
      await game.delay(2);
      cards2.sort((a, b) => a.number - b.number);
      const numa = cards2.reduce((sum, card) => get.value(card, player) > 0 ? sum + get.number(card) : sum, 0);
      const updateDialogPrompt = (id, prompt) => {
        const dialog = get.idDialog(id);
        if (dialog) {
          dialog.content.firstChild.innerHTML = prompt;
        }
      };
      const discardEvent = player.chooseToDiscard({
        selectCard: [1, Infinity],
        position: "h",
        ai: (card) => {
          const player2 = _status.event.player;
          const numa2 = _status.event.numa;
          const selectedNumber = ui.selected.cards.reduce((sum, selectedCard) => sum + selectedCard.number, 0);
          if (selectedNumber >= numa2) {
            return 0;
          }
          if (card.number + selectedNumber >= numa2) {
            return 15 - get.value(card);
          }
          if (!ui.selected.cards.length) {
            const min = _status.event.min;
            if (card.number < min && !player2.countCards("h", (xcard) => xcard !== card && card.number + xcard.number > min)) {
              return 0;
            }
            return card.number;
          }
          return Math.max(5 - get.value(card), card.number);
        }
      }).set("prompt", false).set("numa", numa).set("min", cards2[0].number);
      if (player === game.me) {
        updateDialogPrompt(videoId, "\u8BF7\u9009\u62E9\u8981\u5F03\u7F6E\u7684\u724C");
      } else if (player.isOnline()) {
        player.send(updateDialogPrompt, videoId, "\u8BF7\u9009\u62E9\u8981\u5F03\u7F6E\u7684\u724C");
      }
      const discardResult = await discardEvent.forResult();
      let selectedCards = [];
      if (discardResult.bool) {
        const maxNum = discardResult.cards.reduce((sum, card) => sum + get.number(card), 0);
        const buttonEvent = player.chooseButton({
          selectButton: [0, num],
          filterButton: (button) => {
            const selectedNumber = ui.selected.buttons.reduce((sum, selectedButton) => sum + get.number(selectedButton.link), 0);
            return selectedNumber + get.number(button.link) <= _status.event.maxNum;
          },
          ai: (button) => get.value(button.link, _status.event.player)
        }).set("dialog", videoId).set("maxNum", maxNum);
        if (player === game.me) {
          updateDialogPrompt(videoId, "\u8BF7\u9009\u62E9\u8981\u83B7\u5F97\u7684\u724C");
        } else if (player.isOnline()) {
          player.send(updateDialogPrompt, videoId, "\u8BF7\u9009\u62E9\u8981\u83B7\u5F97\u7684\u724C");
        }
        const buttonResult = await buttonEvent.forResult();
        if (buttonResult.bool) {
          selectedCards = buttonResult.links;
        }
      }
      game.broadcastAll("closeDialog", videoId);
      game.addVideo("cardDialog", null, videoId);
      if (!selectedCards.length) {
        return;
      }
      await player.gain({ cards: selectedCards, log: true, animate: "gain2" });
      if (!player.storage.mubing2) {
        return;
      }
      const given = [];
      let remainingCards = [...selectedCards];
      for (let i = 1; i < game.countPlayer(); i++) {
        const handCards = player.getCards("h");
        remainingCards = remainingCards.filter((card) => handCards.includes(card));
        if (!remainingCards.length || !game.hasPlayer((current) => current !== player && !given.includes(current))) {
          break;
        }
        const giveResult = await player.chooseCardTarget({
          prompt: "\u662F\u5426\u5C06\u5F97\u5230\u7684\u724C\u4E2D\u7684\u4EFB\u610F\u5F20\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\uFF1F",
          selectCard: [1, remainingCards.length],
          filterCard: (card) => _status.event.cards.includes(card),
          filterTarget: (_card, player2, target2) => target2 !== player2 && !_status.event.given.includes(target2),
          cards: remainingCards,
          given,
          ai1: () => -1
        }).forResult();
        if (!giveResult.bool) {
          break;
        }
        const target = giveResult.targets[0];
        const cardsToGive = giveResult.cards;
        given.push(target);
        remainingCards.removeArray(cardsToGive);
        player.line(target, "green");
        await player.give(cardsToGive, target);
      }
    }
  },
  ziqu: {
    audio: 2,
    audioname: ["sp_key_yuri"],
    trigger: { source: "damageBegin2" },
    filter(event, player) {
      return event.player !== player && !player.getStorage("ziqu").includes(event.player);
    },
    check(event, player) {
      const target = event.player;
      const eff = get.damageEffect(target, player, player);
      if (get.attitude(player, target) > 0) {
        if (eff >= 0) {
          return false;
        }
        return true;
      }
      if (eff <= 0) {
        return true;
      }
      if (target.hp === 1) {
        return false;
      }
      if (event.num > 1) {
        return false;
      }
      const cards2 = target.getCards("he");
      for (const card of cards2) {
        if (get.number(card) > 10) {
          return true;
        }
      }
      return false;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      trigger.cancel();
      if (!player.storage.ziqu) {
        player.storage.ziqu = [];
      }
      player.storage.ziqu.push(trigger.player);
      player.markSkill("ziqu");
      const result = await trigger.player.chooseCard({
        forced: true,
        position: "he",
        filterCard: (card, player2) => !player2.hasCards("he", (cardx) => cardx.number > card.number)
      }).forResult();
      if (!result.bool || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      await trigger.player.give(result.cards, player);
    },
    intro: { content: "\u5DF2\u5BF9$\u53D1\u52A8\u8FC7" }
  },
  mubing_rewrite: {
    mark: true,
    intro: {
      content: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\u3002\u4F60\u53EF\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u5E76\u53EF\u83B7\u5F97\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E0D\u5927\u4E8E\u4F60\u5F03\u7F6E\u7684\u724C\u70B9\u6570\u4E4B\u548C\u7684\u724C\u3002\u7136\u540E\u4F60\u53EF\u5C06\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u4EE5\u4EFB\u610F\u65B9\u5F0F\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u3002"
    },
    ai: {
      combo: "mubing"
    }
  },
  diaoling: {
    audio: 2,
    audioname: ["sp_key_yuri"],
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "metal",
    filter(event, player) {
      let num = 0;
      player.getAllHistory("gain", (evt) => {
        const evt2 = evt.getParent();
        if (evt2.name === "mubing" && evt2.player === player) {
          num += evt.cards.filter((card) => card.name === "sha" || get.subtype(card, false) === "equip1" || get.type2(card, false) === "trick" && get.tag({ name: card.name }, "damage")).length;
        }
      });
      return num >= 6;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.mubing2 = true;
      player.markSkill("mubing_rewrite");
      await player.chooseDrawRecover(2, true);
    },
    ai: {
      combo: "mubing"
    },
    derivation: "mubing_rewrite"
  },
  refenyin_wufan: { audio: 2 },
  //官渡之战
  xiying: {
    trigger: { player: "phaseUseBegin" },
    audio: 2,
    filter(event, player) {
      return player.hasCards("h", (card) => _status.connectMode || get.type(card) !== "basic");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard({
        prompt: get.prompt2("xiying"),
        position: "h",
        filterCard: (card) => get.type(card) !== "basic",
        chooseonly: true,
        ai: (card) => _status.event.val - get.value(card)
      }).set("val", 4 * Math.sqrt(game.countPlayer((current) => get.attitude(player, current) < 0 && current.hasCards("he")))).forResult();
      if (event.result.bool) {
        event.result.targets = game.filterPlayer((current) => current !== player);
        event.result.targets.sortBySeat();
      }
    },
    async content(event, trigger, player) {
      await player.discard({ cards: event.cards, discarder: player });
      player.addTempSkill("xiying_gain");
      for (const target of event.targets) {
        if (!target.isIn()) {
          continue;
        }
        const result = await target.chooseToDiscard({
          position: "he",
          prompt: "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C",
          ai: (card) => {
            const current = _status.event.player;
            const source = _status.event.getTrigger().player;
            if (get.attitude(source, current) > 0) {
              return -1;
            }
            if (_status.event.getRand() > 0.5) {
              return 5 - get.value(card);
            }
            return -1;
          }
        }).forResult();
        if (!result.bool) {
          target.addTempSkill("xiying2");
        }
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return arg.target.hasSkill("xiying2");
      }
    },
    subSkill: {
      gain: {
        audio: "xiying",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return player.getHistory("sourceDamage", (evt) => evt.isPhaseUsing(player)).length > 0;
        },
        async content(event, trigger, player) {
          const card = get.cardPile2((card2) => {
            const type = get.type(card2, null, false);
            if (type !== "basic" && type !== "trick") {
              return false;
            }
            return get.tag(card2, "damage") > 0;
          });
          if (!card) {
            return;
          }
          await player.gain({ cards: [card], animate: "gain2" });
        }
      }
    }
  },
  xiying2: {
    mark: true,
    intro: { content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C" },
    mod: {
      cardEnabled(card) {
        return false;
      },
      cardSavable(card) {
        return false;
      },
      cardRespondable(card) {
        return false;
      }
    }
  },
  gangzhi: {
    audio: 2,
    trigger: {
      player: "damageBefore",
      source: "damageBefore"
    },
    forced: true,
    filter(event, player) {
      if (event.source === event.player) {
        return false;
      }
      if (event.player === player) {
        return event.source && event.source.isIn();
      }
      return true;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await trigger.player.loseHp(trigger.num);
    },
    ai: {
      jueqing: true
    },
    init(player) {
      game.addGlobalSkill("gangzhi_jueqing");
    },
    onremove() {
      if (!game.hasPlayer((cur) => cur.hasSkill("gangzhi", null, null, false), true)) {
        game.removeGlobalSkill("gangzhi_jueqing");
      }
    },
    subSkill: {
      jueqing: {
        trigger: { player: "dieAfter" },
        filter(event, player) {
          return !game.hasPlayer((cur) => cur.hasSkill("gangzhi", null, null, false));
        },
        silent: true,
        forceDie: true,
        async content(event, trigger, player) {
          game.removeGlobalSkill("gangzhi_jueqing");
        },
        ai: {
          jueqing: true,
          skillTagFilter(player, tag, arg) {
            if (tag === "jueqing") {
              return arg && arg.hasSkill("gangzhi");
            }
          }
        }
      }
    }
  },
  beizhan: {
    trigger: { player: "phaseEnd" },
    audio: 2,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        ai: (target) => {
          const player2 = _status.event.player;
          const attitude = get.attitude(player2, target);
          const handcardCount = target.countCards("h");
          const maxHp = target.maxHp;
          if (handcardCount >= maxHp && target.isMaxHandcard()) {
            return -attitude * handcardCount;
          }
          if (handcardCount < maxHp && game.hasPlayer((current) => current.countCards("h") > maxHp)) {
            return attitude * 2 * (maxHp - handcardCount);
          }
          return 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const drawEvent = target.drawTo(Math.min(5, target.maxHp));
      target.addSkill("beizhan2");
      await drawEvent;
    },
    ai: {
      expose: 0.25
    }
  },
  beizhan2: {
    trigger: { player: "phaseBegin" },
    silent: true,
    firstDo: true,
    sourceSkill: "beizhan",
    async content(event, trigger, player) {
      player.removeSkill("beizhan2");
      if (player.isMaxHandcard()) {
        player.addTempSkill("zishou2");
      }
    },
    mark: true,
    intro: { content: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u5219\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807" }
  },
  fenglve: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    direct: true,
    async content(event, trigger, player) {
      const goon = player.hasCard((card) => {
        if (get.position(card) !== "h") {
          return false;
        }
        const val = get.value(card);
        if (val < 0) {
          return true;
        }
        if (val <= 5) {
          return card.number >= 12;
        }
        if (val <= 6) {
          return card.number >= 13;
        }
        return false;
      });
      const targetResult = await player.chooseTarget({
        prompt: get.prompt2("fenglve"),
        filterTarget: (card, player2, target2) => player2.canCompare(target2),
        ai: (target2) => {
          if (!_status.event.goon) {
            return 0;
          }
          return -get.attitude(player, target2) * (1 + target2.countCards("e")) / (1 + target2.countCards("j"));
        }
      }).set("goon", goon).forResult();
      if (!targetResult.bool) {
        return;
      }
      const target = targetResult.targets[0];
      player.logSkill("fenglve", target);
      const compareResult = await player.chooseToCompare(target).forResult();
      let gainner;
      let giver;
      let cardResult;
      if (compareResult.bool) {
        const num = ["h", "e", "j"].filter((position) => target.hasCards(position)).length;
        if (!num) {
          return;
        }
        gainner = player;
        giver = target;
        cardResult = await target.choosePlayerCard({
          target,
          selectButton: num,
          position: "hej",
          forced: true,
          filterButton: (button) => ui.selected.buttons.every((selected) => get.position(button.link) !== get.position(selected.link)),
          prompt: `\u9009\u62E9\u4EA4\u7ED9${get.translation(gainner)}\u7684\u724C`
        }).forResult();
      } else {
        if (!player.countCards("he")) {
          return;
        }
        gainner = target;
        giver = player;
        cardResult = await player.choosePlayerCard({
          target: player,
          forced: true,
          position: "he",
          prompt: `\u9009\u62E9\u4EA4\u7ED9${get.translation(gainner)}\u7684\u724C`
        }).forResult();
      }
      await giver.give(cardResult.links, gainner);
    },
    group: "fenglve2",
    ai: {
      expose: 0.25
    }
  },
  fenglve2: {
    trigger: {
      player: "chooseToCompareAfter",
      target: "chooseToCompareAfter"
    },
    sourceSkill: "fenglve",
    check(event, player) {
      const card = player === event.player ? event.card1 : event.card2;
      const target = player === event.player ? event.target : event.player;
      return get.attitude(player, target) * get.value(card, target, "raw") > 0;
    },
    filter(event, player) {
      if (event.targets) {
        return false;
      }
      const card = player === event.player ? event.card1 : event.card2;
      return get.position(card, true) === "o";
    },
    prompt(event, player) {
      const card = player === event.player ? event.card1 : event.card2;
      const target = player === event.player ? event.target : event.player;
      return `\u662F\u5426\u53D1\u52A8\u3010\u950B\u7565\u3011\uFF0C\u4EE4${get.translation(target)}\u83B7\u5F97${get.translation(card)}\uFF1F`;
    },
    logTarget(event, player) {
      return player === event.player ? event.target : event.player;
    },
    async content(event, trigger, player) {
      const card = player === trigger.player ? trigger.card1 : trigger.card2;
      const target = player === trigger.player ? trigger.target : trigger.player;
      await target.gain({ cards: [card], animate: "gain2", log: true });
    }
  },
  mouzhi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCards("h");
    },
    filterCard: true,
    filterTarget(card, player, target) {
      if (target.storage.mouzhi2 && target.storage.mouzhi2.includes(player)) {
        return false;
      }
      return target !== player;
    },
    delay: 0,
    lose: false,
    discard: false,
    check(card) {
      if (card.name === "du") {
        return 20;
      }
      const player = _status.event.player;
      const useValue = player.getUseValue(card);
      let maxValue = 0;
      game.countPlayer((current) => {
        if (current !== player && !current.hasSkillTag("nogain") && get.attitude(player, current) > 0) {
          const currentValue = current.getUseValue(card);
          if (currentValue > maxValue) {
            maxValue = currentValue;
          }
        }
      });
      if (maxValue > 0 && get.tag(card, "damage")) {
        return 15;
      }
      if (maxValue > useValue) {
        return 10;
      }
      if (player.needsToDiscard()) {
        return 1 / Math.max(0.1, get.value(card));
      }
      return -1;
    },
    async content(event, trigger, player) {
      const cards2 = event.cards;
      const target = event.target;
      const giveEvent = player.give(cards2, target);
      target.addTempSkill("mouzhi2", { player: "phaseEnd" });
      target.storage.mouzhi2.add(player);
      target.storage.mouzhi2.sortBySeat(target);
      target.markSkill("mouzhi2");
      await giveEvent;
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          const card = ui.selected.cards[0];
          if (card.name === "du") {
            return target.hasSkill("lucia_duqu") ? 1 : -1;
          }
          const targetValue = target.getUseValue(card);
          const playerValue = player.getUseValue(card);
          if (targetValue > playerValue) {
            return 2;
          }
          if (targetValue > 0) {
            return 1.5;
          }
          if (player.needsToDiscard()) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  mouzhi2: {
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = [];
      }
    },
    onremove: true,
    trigger: { source: "damageSource" },
    forced: true,
    intro: {
      content: "\u51FA\u724C\u9636\u6BB5\u5185\u7B2C\u4E00\u6B21\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C$\u6478\u4E00\u5F20\u724C"
    },
    sourceSkill: "mouzhi",
    filter(event, player) {
      const phaseUseEvent = event.getParent("phaseUse");
      if (!phaseUseEvent || phaseUseEvent.player !== player) {
        return false;
      }
      const history = event.player.getHistory("damage", (evt) => evt.source === player && evt.getParent("phaseUse") === phaseUseEvent);
      return history[0] === event;
    },
    async content(event, trigger, player) {
      await game.asyncDraw(player.storage.mouzhi2);
      await game.delay();
    }
  },
  yuanlve: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    filter(event, player) {
      return player.hasCards("h", (card) => get.type(card) !== "equip");
    },
    filterCard(card) {
      return get.type(card) !== "equip";
    },
    filterTarget: lib.filter.notMe,
    delay: false,
    discard: false,
    lose: false,
    check(card) {
      if (card.name === "du") {
        return 20;
      }
      const player = _status.event.player;
      const useValue = player.getUseValue(card);
      let maxValue = 0;
      game.countPlayer((current) => {
        if (current !== player && !current.hasSkillTag("nogain") && get.attitude(player, current) > 0) {
          const currentValue = current.getUseValue(card);
          if (currentValue > maxValue) {
            maxValue = currentValue;
          }
        }
      });
      if (maxValue > useValue) {
        return 15;
      }
      if (maxValue > 0) {
        return 10;
      }
      if (player.needsToDiscard()) {
        return 1 / Math.max(0.1, get.value(card));
      }
      return -1;
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.give(cards2, target);
      const result = await target.chooseUseTarget({
        card: cards2[0]
      }).forResult();
      if (!result.bool) {
        return;
      }
      await player.draw();
    },
    ai: {
      order: 10,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          const card = ui.selected.cards[0];
          if (card.name === "du") {
            return target.hasSkill("lucia_duqu") ? 1 : -1;
          }
          const targetValue = target.getUseValue(card);
          const playerValue = player.getUseValue(card);
          if (targetValue > playerValue) {
            return 2;
          }
          if (targetValue > 0) {
            return 1.5;
          }
          if (player.needsToDiscard()) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //吕旷吕翔和淳于琼和官渡哔哔机
  spshicai: {
    audio: 2,
    enable: "phaseUse",
    position: "he",
    filter(event, player) {
      return !player.storage.spshicai2 || !player.hasCards("h", (card) => card === player.storage.spshicai2);
    },
    filterCard: true,
    prompt() {
      const str = get.itemtype(_status.pileTop) === "card" ? get.translation(_status.pileTop) : "\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C";
      return `\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97${str}`;
    },
    check(card) {
      const player = _status.event.player;
      const cardx = _status.pileTop;
      if (get.itemtype(cardx) !== "card") {
        return 0;
      }
      const val = player.getUseValue(cardx, null, true);
      if (!val) {
        return 0;
      }
      const val2 = player.getUseValue(card, null, true);
      return (val - val2) / Math.max(0.1, get.value(card));
    },
    async content(event, trigger, player) {
      const card = get.cards()[0];
      player.storage.spshicai2 = card;
      await player.gain({
        cards: [card],
        animate: "draw"
      });
      game.log(player, "\u83B7\u5F97\u4E86\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C");
    },
    group: "spshicai_mark",
    ai: {
      order: 1,
      result: { player: 1 }
    }
  },
  spshicai_mark: {
    trigger: { player: "phaseUseBegin" },
    silent: true,
    firstDo: true,
    sourceSkill: "spshicai",
    async content(event, trigger, player) {
      player.addTempSkill("spshicai2", "phaseUseEnd");
    }
  },
  spshicai2: {
    onremove: true,
    mark: true,
    intro: {
      mark(dialog, content, player) {
        if (player !== game.me) {
          return `${get.translation(player)}\u89C2\u770B\u724C\u5806\u4E2D...`;
        }
        if (get.itemtype(_status.pileTop) !== "card") {
          return "\u724C\u5806\u9876\u65E0\u724C";
        }
        dialog.add([_status.pileTop]);
      }
    }
  },
  spfushi: {
    group: ["zezhu", "chenggong"],
    derivation: ["zezhu", "chenggong"],
    locked: true
  },
  zezhu: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      let enemy = 0;
      let friend = 0;
      let zhu = 0;
      for (const current of game.players) {
        if (current.isEnemyOf(player)) {
          enemy++;
        } else {
          friend++;
        }
        if (current !== player && current.isZhu) {
          zhu++;
        }
      }
      return zhu > 0 && enemy < friend;
    },
    filterTarget(card, player, target) {
      return target !== player && target.isZhu;
    },
    selectTarget: -1,
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      const { targets } = event;
      targets.sortBySeat();
      for (const target of targets) {
        if (target.hasGainableCards(player, "he")) {
          await player.gainPlayerCard({ target, position: "he", forced: true });
        } else {
          await player.draw();
        }
      }
      if (player.countCards("he") < targets.length) {
        return;
      }
      const result = await player.chooseCard({
        position: "he",
        forced: true,
        prompt: `\u4F9D\u6B21\u9009\u62E9${get.cnNumber(targets.length)}\u5F20\u724C\uFF0C\u5206\u522B\u4EA4\u7ED9${get.translation(targets)}`,
        selectCard: targets.length,
        ai: (card) => {
          const target = _status.event.getParent().targets[ui.selected.cards.length];
          const current = _status.event.player;
          return get.attitude(current, target) * get.value(card, target);
        }
      }).forResult();
      const list = targets.map((target, index) => [target, result.cards[index]]);
      await game.loseAsync({
        gain_list: list,
        giver: player,
        player,
        cards: result.cards,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
    },
    ai: {
      order: 6,
      result: { player: 1 }
    }
  },
  chenggong: {
    audio: 2,
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      if (!(event.isFirstTarget && event.targets && event.targets.length > 1 && event.player.isIn())) {
        return false;
      }
      let enemy = 0;
      let friend = 0;
      for (const i of game.players) {
        if (i.isEnemyOf(player)) {
          enemy++;
        } else {
          friend++;
        }
      }
      return enemy > friend;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.draw();
    }
  },
  cangchu: {
    trigger: {
      global: "phaseBefore",
      player: ["damageEnd", "enterGame"]
    },
    audio: 2,
    forced: true,
    filter(event, player) {
      if (event.name !== "damage") {
        return event.name !== "phase" || game.phaseNumber === 0;
      }
      return event.hasNature("fire") && player.countMark("cangchu") > 0;
    },
    async content(event, trigger, player) {
      if (trigger.name !== "damage") {
        player.addMark("cangchu", 3);
        return;
      }
      player.removeMark("cangchu", Math.min(trigger.num, player.countMark("cangchu")));
      if (!player.hasMark("cangchu")) {
        event.trigger("cangchuAwaken");
      }
    },
    marktext: "\u7CAE",
    intro: {
      name2: "\u7CAE",
      content: "mark"
    },
    ai: {
      threaten(player, target) {
        return 1 + target.countMark("cangchu") / 2;
      },
      effect: {
        target(card, player, target, current) {
          if (target.hasMark("cangchu")) {
            if (card.name === "sha") {
              if (lib.skill.global.includes("huoshaowuchao") || game.hasNature(card, "fire") || player.hasSkill("zhuque_skill")) {
                return 2;
              }
            }
            if (get.tag(card, "fireDamage") && current < 0) {
              return 2;
            }
          }
        }
      },
      combo: "liangying"
    }
  },
  sushou: {
    audio: 2,
    trigger: { player: "phaseDiscardBegin" },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw(1 + player.countMark("cangchu"));
      const num = Math.min(
        player.countCards("h"),
        player.countCards("he"),
        game.countPlayer((target) => target != player && target.isFriendOf(player))
      );
      if (num) {
        let list = [];
        if (_status.connectMode) {
          game.broadcastAll(() => _status.noclearcountdown = true);
        }
        while (num - list.length > 0) {
          const { bool, targets, cards: cards2 } = await player.chooseCardTarget({
            prompt: "\u5BBF\u5B88\uFF1A\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u53CB\u65B9\u89D2\u8272\u5404\u4E00\u5F20\u724C",
            position: "he",
            animate: false,
            filterCard(card, player2) {
              return !get.event().list.some((list2) => list2[1] == card);
            },
            filterTarget(card, player2, target) {
              return target != player2 && target.isFriendOf(player2) && !get.event().list.some((list2) => list2[0] == target);
            },
            ai1(card) {
              if (card.name == "shan") {
                return 1;
              }
              return Math.random();
            },
            ai2(target) {
              return get.attitude(get.event().player, target);
            }
          }).set("list", list).forResult();
          if (bool) {
            list.push([targets[0], cards2[0]]);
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
        if (list.length) {
          await game.loseAsync({
            gain_list: list,
            player,
            cards: list.slice().flatMap((list2) => list2[1]),
            giver: player,
            animate: "giveAuto"
          }).setContent("gaincardMultiple");
        }
      }
    }
  },
  liangying: {
    trigger: {
      global: "phaseDrawBegin2",
      player: "cangchuAwaken"
    },
    forced: true,
    audio: false,
    logTarget(event, player) {
      if (event.name === "phaseDraw") {
        return event.player;
      }
      return game.filterPlayer((current) => current.isEnemyOf(player));
    },
    filter(event, player) {
      if (event.name === "cangchu") {
        return true;
      }
      return player.hasMark("cangchu") && !event.numFixed && event.player.isFriendOf(player);
    },
    async content(event, trigger, player) {
      if (trigger.name !== "cangchu") {
        trigger.num++;
        return;
      }
      const loseMaxHpEvent = player.loseMaxHp();
      const list = game.filterPlayer((current) => current.isEnemyOf(player));
      const drawPromise = list.length ? game.asyncDraw(list, 2) : null;
      await loseMaxHpEvent;
      if (drawPromise) {
        await drawPromise;
      }
      await game.delay();
    },
    ai: {
      combo: "cangchu"
    }
  },
  liehou: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    filterTarget(card, player, target) {
      return player.inRange(target) && target.countCards("h");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const giveResult = await target.chooseCard({
        position: "h",
        forced: true,
        prompt: `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C`
      }).forResult();
      if (!giveResult.bool) {
        return;
      }
      await target.give(giveResult.cards, player);
      if (!player.countCards("h") || !game.hasPlayer((current) => current !== target && player.inRange(current))) {
        return;
      }
      const result = await player.chooseCardTarget({
        position: "h",
        filterCard: true,
        filterTarget: (card, player2, target2) => target2 !== _status.event.getParent().target && player2.inRange(target2),
        forced: true,
        prompt: "\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u7684\u5176\u4ED6\u89D2\u8272",
        ai1: (card) => {
          const current = _status.event.player;
          if (get.name(card) === "du") {
            return 20;
          }
          if (game.hasPlayer((target2) => target2 !== _status.event.getParent().target && current.inRange(target2) && get.attitude(current, target2) > 0 && target2.getUseValue(card) > current.getUseValue(card))) {
            return 12;
          }
          if (game.hasPlayer((target2) => target2 !== current && get.attitude(current, target2) > 0)) {
            if (card.name === "wuxie") {
              return 11;
            }
            if (card.name === "shan" && current.countCards("h", "shan") > 1) {
              return 9;
            }
          }
          return 6 / Math.max(1, get.value(card));
        },
        ai2: (target2) => {
          const current = _status.event.player;
          const card = ui.selected.cards[0];
          const attitude = get.attitude(current, target2);
          if (card.name === "du") {
            return -6 * attitude;
          }
          if (attitude > 0) {
            if (get.position(card) === "h" && target2.getUseValue(card) > current.getUseValue(card)) {
              return 4 * attitude;
            }
            if (get.value(card, target2) > get.value(card, current)) {
              return 2 * attitude;
            }
            return 1.2 * attitude;
          }
          return -attitude * Math.min(4, target2.countCards("he")) / 6;
        }
      }).forResult();
      if (!result.bool) {
        return;
      }
      await player.give(result.cards, result.targets[0]);
    },
    ai: {
      order: 6,
      result: {
        target: -1
      }
    }
  },
  qigong: {
    trigger: { player: "shaMiss" },
    audio: 2,
    filter(event, player) {
      var _a, _b;
      return ((_a = event.targets) == null ? void 0 : _a.length) === 1 && ((_b = event.target) == null ? void 0 : _b.isIn()) && game.hasPlayer((current) => current !== event.target && current.canUse("sha", event.target, false));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt(event.skill),
        prompt2: `\u4EE4\u4E00\u540D\u89D2\u8272\u53EF\u518D\u5BF9${get.translation(trigger.target)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011`,
        filterTarget: (card, player2, target) => {
          const source = _status.event.getTrigger().target;
          return target !== source && target.canUse("sha", source, false);
        },
        ai: (target) => {
          const player2 = _status.event.player;
          const card = { name: "sha" };
          const source = _status.event.getTrigger().target;
          if (target.hasSha()) {
            const effect = get.effect(source, card, target, target);
            if (effect > 0) {
              return get.effect(source, card, target, player2);
            }
          }
          return target !== player2 ? Math.random() * get.attitude(player2, target) : 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addTempSkill("qigong_ai", "chooseToUseEnd");
      const next = target.chooseToUse({
        prompt: `\u662F\u5426\u518D\u5BF9${get.translation(trigger.target)}\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F`,
        filterCard: (card, player2, event2) => get.name(card) === "sha" && lib.filter.filterCard(card, player2, event2),
        filterTarget: (card, player2, target2) => target2 === trigger.target,
        selectTarget: -1
      }).set("addCount", false).set("oncard", () => {
        _status.event.directHit.addArray(game.players);
      });
      await next;
    },
    subSkill: {
      ai: {
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return arg.card && arg.card.name === "sha";
          }
        }
      }
    }
  },
  //和沙摩柯一起上线的新服三将
  spjiedao: {
    audio: 2,
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      return player.isDamaged() && game.getGlobalHistory("everything", (evt) => evt.name === "damage" && evt.source === player, event).indexOf(event) === 0 && event.player.isIn();
    },
    logTarget: "player",
    check(trigger, player) {
      if (get.attitude(player, trigger.player) >= -1) {
        return false;
      }
      return !trigger.player.hasSkillTag("filterDamage", null, {
        player,
        card: trigger.card
      });
    },
    async cost(event, trigger, player) {
      const num = player.getDamagedHp();
      const map = {};
      const controls = [];
      for (let i = 1; i <= num; i++) {
        const cn = get.cnNumber(i, true);
        map[cn] = i;
        controls.push(cn);
      }
      controls.push("cancel2");
      const result = await player.chooseControl({
        controls,
        prompt: get.prompt2(event.skill, trigger.player),
        ai: () => {
          if (!lib.skill.spjiedao.check(_status.event.getTrigger(), player)) {
            return "cancel2";
          }
          return get.cnNumber(_status.event.goon, true);
        }
      }).set("goon", num).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        cost_data: map[result.control] || 1
      };
    },
    async content(event, trigger, player) {
      const selectedNum = event.cost_data;
      trigger.num += selectedNum;
      player.when({ global: "damageEnd" }).filter((evt) => evt === trigger).step(async (event2, trigger2, player2) => {
        if (!trigger2.player.isIn()) {
          return;
        }
        await player2.chooseToDiscard({
          selectCard: selectedNum,
          forced: true,
          position: "he"
        });
      });
    }
  },
  biaozhao: {
    audio: 2,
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
    trigger: {
      player: "phaseJieshuBegin"
    },
    direct: true,
    filter(event, player) {
      return player.countCards("he") > 0 && !player.getExpansions("biaozhao").length;
    },
    async content(event, trigger, player) {
      const result = await player.chooseCard({
        position: "he",
        prompt: get.prompt("biaozhao"),
        prompt2: "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u8868\u201D",
        ai: (card) => 6 - get.value(card)
      }).forResult();
      if (!result.bool) {
        return;
      }
      player.logSkill("biaozhao");
      await player.addToExpansion({
        cards: result.cards,
        source: player,
        animate: "give",
        gaintag: ["biaozhao"]
      });
    },
    ai: {
      notemp: true
    },
    group: ["biaozhao2", "biaozhao3"]
  },
  biaozhao2: {
    trigger: {
      global: ["loseAsyncAfter", "loseAfter", "cardsDiscardAfter"]
    },
    forced: true,
    audio: "biaozhao",
    sourceSkill: "biaozhao",
    filter(event, player) {
      if (event.name === "loseAsyncAfter" && event.type !== "discard") {
        return false;
      }
      if (event.name === "lose" && (event.getlx === false || event.position !== ui.discardPile)) {
        return false;
      }
      const expansionCards = player.getExpansions("biaozhao");
      if (!expansionCards.length) {
        return false;
      }
      const suit = get.suit(expansionCards[0]);
      const num = get.number(expansionCards[0]);
      const discardedCards = event.getd();
      for (const card of discardedCards) {
        if (get.suit(card) === suit && get.number(card) === num) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const card = player.getExpansions("biaozhao")[0];
      if (trigger.getParent().name === "discard") {
        await trigger.player.gain({
          cards: [card],
          source: player,
          animate: "give",
          bySelf: true
        });
      } else {
        await player.loseToDiscardpile({ cards: [card] });
      }
      await player.loseHp();
    }
  },
  biaozhao3: {
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    forced: true,
    charlotte: true,
    audio: "biaozhao",
    sourceSkill: "biaozhao",
    filter(event, player) {
      return player.getExpansions("biaozhao").length > 0;
    },
    async content(event, trigger, player) {
      const card = player.getExpansions("biaozhao")[0];
      await player.loseToDiscardpile({ cards: [card] });
      let num = 0;
      game.countPlayer((current) => {
        if (current.countCards("h") > num) {
          num = current.countCards("h");
        }
      });
      const result = await player.chooseTarget({
        prompt: `\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3${num}\u5F20\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F`,
        ai: (target2) => {
          let value = Math.min(_status.event.num - target2.countCards("h"), 5);
          if (target2.isDamaged()) {
            value++;
          }
          return value * get.attitude(_status.event.player, target2);
        }
      }).set("num", num).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.line(target, "green");
      const draw = Math.min(num - target.countCards("h"), 5);
      if (draw > 0) {
        await target.draw(draw);
      }
      await target.recover();
    }
  },
  yechou: {
    audio: 2,
    trigger: {
      player: "die"
    },
    forceDie: true,
    skillAnimation: true,
    animationColor: "wood",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: (card, player2, target) => player2 !== target && target.getDamagedHp() > 1,
        ai: (target) => {
          const attitude = get.attitude(_status.event.player, target);
          if (attitude > 0) {
            return 0;
          }
          const adjustedAttitude = Math.sqrt(0.01 - attitude);
          return adjustedAttitude * (get.distance(_status.currentPhase, target, "absolute") || game.players.length);
        }
      }).set("forceDie", true).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.line(target, "green");
      target.addTempSkill("yechou2", { player: "phaseZhunbeiBegin" });
    },
    ai: {
      expose: 0.5,
      maixie_defend: true
    }
  },
  yechou2: {
    mark: true,
    marktext: "\u4EC7",
    intro: {
      content: "\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\u5931\u53BB1\u70B9\u4F53\u529B\u76F4\u5230\u56DE\u5408\u5F00\u59CB"
    },
    trigger: {
      global: "phaseAfter"
    },
    forced: true,
    sourceSkill: "yechou",
    async content(event, trigger, player) {
      await player.loseHp();
    }
  },
  yanjiao: {
    audio: 2,
    ai: {
      order: 10,
      result: {
        player: 1,
        target: 1.1
      }
    },
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target !== player;
    },
    async content(event, trigger, player) {
      const { target } = event;
      let num = 4;
      if (player.storage.xingshen) {
        num += player.storage.xingshen;
        player.storage.xingshen = 0;
        player.unmarkSkill("xingshen");
      }
      if (player.storage.olxingshen) {
        num += player.storage.olxingshen;
        player.storage.olxingshen = 0;
        player.unmarkSkill("olxingshen");
      }
      num = Math.min(10, num);
      const cards2 = get.cards(num);
      await game.cardsGotoOrdering(cards2);
      await player.showCards(cards2);
      let getedResult = lib.skill.yanjiao.getResult(cards2);
      if (!getedResult.length) {
        player.addTempSkill("yanjiao2");
        return;
      }
      const { control } = await target.chooseControl({
        controls: ["\u81EA\u52A8\u5206\u914D", "\u624B\u52A8\u5206\u914D"],
        prompt: "\u3010\u4E25\u6559\u3011\uFF1A\u662F\u5426\u8BA9\u7CFB\u7EDF\u81EA\u52A8\u5206\u914D\u65B9\u6848\uFF1F",
        ai: () => 0
      }).forResult();
      if (control === "\u624B\u52A8\u5206\u914D") {
        const moveResult = await target.chooseToMove({
          prompt: "\u4E25\u6559\uFF1A\u5206\u51FA\u70B9\u6570\u76F8\u7B49\u7684\u4E24\u7EC4\u724C",
          list: [
            ["\u672A\u5206\u914D", cards2, (list2) => `\u672A\u5206\u914D\uFF08\u70B9\u6570\u548C${list2.reduce((sum, card) => sum + card.number, 0)}\uFF09`],
            ["\u7B2C\u4E00\u7EC4", [], (list2) => `\u7B2C\u4E00\u7EC4\uFF08\u70B9\u6570\u548C${list2.reduce((sum, card) => sum + card.number, 0)}\uFF09`],
            ["\u7B2C\u4E8C\u7EC4", [], (list2) => `\u7B2C\u4E8C\u7EC4\uFF08\u70B9\u6570\u548C${list2.reduce((sum, card) => sum + card.number, 0)}\uFF09`]
          ],
          processAI: () => false
        }).set("chooseTime", `${cards2.length * 4}`).set("filterOk", (moved2) => {
          const num1 = moved2[1].reduce((sum, card) => sum + card.number, 0);
          if (num1 === 0) {
            return false;
          }
          const num2 = moved2[2].reduce((sum, card) => sum + card.number, 0);
          return num1 === num2;
        }).forResult();
        if (!moveResult.bool) {
          player.addTempSkill("yanjiao2");
          return;
        }
        const moved = moveResult.moved;
        getedResult = [[moved[1], moved[2], moved[0]]];
      }
      const togain = getedResult[0];
      await target.showCards(togain[0], `${get.translation(target)}\u5206\u51FA\u7684\u7B2C\u4E00\u4EFD\u724C`);
      await target.showCards(togain[1], `${get.translation(target)}\u5206\u51FA\u7684\u7B2C\u4E8C\u4EFD\u724C`);
      const { index } = await target.chooseControl({
        choiceList: [`\u83B7\u5F97${get.translation(togain[0])}`, `\u83B7\u5F97${get.translation(togain[1])}`],
        ai: () => Math.random() < 0.5 ? 1 : 0
      }).forResult();
      const list = [
        [target, togain[index]],
        [player, togain[1 - index]]
      ];
      await game.loseAsync({
        gain_list: list,
        giver: target,
        animate: "gain2"
      }).setContent("gaincardMultiple");
      if (togain[2].length > 1) {
        player.addTempSkill("yanjiao2");
      }
    },
    getResult(cards2) {
      const cl = cards2.length;
      const maxmium = Math.pow(3, cl);
      const filter = (list) => {
        if (!list[1].length || !list[0].length) {
          return false;
        }
        const num1 = list[1].reduce((sum, card) => sum + card.number, 0);
        const num2 = list[0].reduce((sum, card) => sum + card.number, 0);
        return num1 === num2;
      };
      const results = [];
      for (let i = 0; i < maxmium; i++) {
        const result = [[], [], []];
        for (let j = 0; j < cl; j++) {
          result[Math.floor(i % Math.pow(3, j + 1) / Math.pow(3, j))].push(cards2[j]);
        }
        if (filter(result)) {
          results.push(result);
        }
      }
      const filterSame = (list1, list2) => {
        if (list1[1].length !== list2[0].length || list1[0].length !== list2[1].length) {
          return false;
        }
        return list1[0].every((card) => list2[1].includes(card)) && list1[1].every((card) => list2[0].includes(card));
      };
      for (let i = 0; i < results.length; i++) {
        for (let j = i + 1; j < results.length; j++) {
          if (filterSame(results[i], results[j])) {
            results.splice(j--, 1);
          }
        }
      }
      results.sort((a, b) => a[2].length - b[2].length);
      return results.slice(0, 50);
    }
  },
  yanjiao2: {
    marktext: "\u6559",
    mark: true,
    intro: {
      content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-1"
    },
    mod: {
      maxHandcard(player, num) {
        return num - 1;
      }
    }
  },
  xingshen: {
    audio: 2,
    intro: {
      content: "\u4E0B\u4E00\u6B21\u53D1\u52A8\u3010\u4E25\u6559\u3011\u65F6\u591A\u5C55\u793A#\u5F20\u724C"
    },
    trigger: {
      player: "damageEnd"
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw(player.isMinHandcard() ? 2 : 1);
      if (!player.storage.xingshen) {
        player.storage.xingshen = 0;
      }
      player.storage.xingshen += player.isMinHp() ? 2 : 1;
      if (player.storage.xingshen > 4) {
        player.storage.xingshen = 4;
      }
      player.markSkill("xingshen");
    }
  },
  pingjian: {
    initList() {
      game.initCharacterList();
    },
    init(player) {
      player.addSkill("pingjian_check");
      if (!player.storage.pingjian_check) {
        player.storage.pingjian_check = {};
      }
    },
    audio: 2,
    trigger: { player: ["damageEnd", "phaseJieshuBegin"] },
    frequent: true,
    async content(event, trigger, player) {
      var _a;
      if ((_a = Object.keys(player.storage.pingjian_check)) == null ? void 0 : _a.length) {
        Object.keys(player.storage.pingjian_check).forEach((skill) => {
          player.removeSkill(skill);
          const names = player.tempname && player.tempname.filter((i) => {
            var _a2;
            return (_a2 = get.character(i, 3)) == null ? void 0 : _a2.includes(skill);
          });
          if (names) {
            get.nameList(player).forEach((name2) => {
              const { tempname } = get.character(name2);
              if (tempname && Array.isArray(tempname)) {
                names.removeArray(tempname);
              }
            });
            game.broadcastAll((player2, names2) => player2.tempname.removeArray(names2), player, names);
          }
          delete player.storage.pingjian_check[skill];
        });
      }
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      const allList = _status.characterlist.slice(0);
      game.countPlayer((current) => {
        if (current.name && lib.character[current.name] && current.name.indexOf("gz_shibing") !== 0 && current.name.indexOf("gz_jun_") !== 0) {
          allList.add(current.name);
        }
        if (current.name1 && lib.character[current.name1] && current.name1.indexOf("gz_shibing") !== 0 && current.name1.indexOf("gz_jun_") !== 0) {
          allList.add(current.name1);
        }
        if (current.name2 && lib.character[current.name2] && current.name2.indexOf("gz_shibing") !== 0 && current.name2.indexOf("gz_jun_") !== 0) {
          allList.add(current.name2);
        }
      });
      const list = [];
      const skills2 = [];
      const map = [];
      allList.randomSort();
      const triggerName = event.triggername;
      for (const name2 of allList) {
        if (name2.indexOf("zuoci") !== -1 || name2.indexOf("xushao") !== -1) {
          continue;
        }
        const characterSkills = lib.character[name2][3];
        for (const skill of characterSkills) {
          if (player.getStorage("pingjian").includes(skill)) {
            continue;
          }
          if (player.hasSkill(skill, null, null, false)) {
            continue;
          }
          if (skills2.includes(skill)) {
            list.add(name2);
            if (!map[name2]) {
              map[name2] = [];
            }
            map[name2].push(skill);
            skills2.add(skill);
            continue;
          }
          const expandedSkills = [skill];
          game.expandSkills(expandedSkills);
          for (const expandedSkill of expandedSkills) {
            const info = lib.skill[expandedSkill];
            if (get.is.zhuanhuanji(expandedSkill, player)) {
              continue;
            }
            if (!info || !info.trigger || !info.trigger.player || info.silent || info.limited || info.juexingji || info.hiddenSkill || info.dutySkill || info.zhuSkill && !player.isZhu2()) {
              continue;
            }
            if (info.trigger.player === triggerName || Array.isArray(info.trigger.player) && info.trigger.player.includes(triggerName)) {
              if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
                continue;
              }
              if (info.init) {
                continue;
              }
              if (info.filter) {
                try {
                  const bool = info.filter(trigger, player, triggerName);
                  if (!bool) {
                    continue;
                  }
                } catch (e) {
                  continue;
                }
              }
              list.add(name2);
              if (!map[name2]) {
                map[name2] = [];
              }
              map[name2].push(skill);
              skills2.add(skill);
              break;
            }
          }
        }
        if (list.length > 2) {
          break;
        }
      }
      if (!skills2.length) {
        return;
      }
      event.list = list;
      const result = await player.chooseControl({ controls: skills2 }).set("dialog", ["\u8BC4\u9274\uFF1A\u8BF7\u9009\u62E9\u5C1D\u8BD5\u53D1\u52A8\u7684\u6280\u80FD", [list, "character"]]).forResult();
      player.markAuto("pingjian", [result.control]);
      player.addTempSkill(result.control);
      player.storage.pingjian_check[result.control] = trigger.name === "damage" ? trigger : "phaseJieshu";
      const name = event.list.find((name2) => lib.character[name2][3].includes(result.control));
      if (name) {
        game.broadcastAll((player2, name2) => player2.tempname.add(name2), player, name);
      }
    },
    group: "pingjian_use",
    phaseUse_special: [],
    ai: { threaten: 5 }
  },
  pingjian_use: {
    audio: "pingjian",
    enable: "phaseUse",
    usable: 1,
    sourceSkill: "pingjian",
    prompt: () => lib.translate.pingjian_info,
    async content(event, trigger, player) {
      var _a, _b;
      if ((_a = Object.keys(player.storage.pingjian_check)) == null ? void 0 : _a.length) {
        Object.keys(player.storage.pingjian_check).forEach((skill) => {
          player.removeSkill(skill);
          const names = player.tempname && player.tempname.filter((i) => {
            var _a2;
            return (_a2 = get.character(i, 3)) == null ? void 0 : _a2.includes(skill);
          });
          if (names) {
            get.nameList(player).forEach((name2) => {
              const { tempname } = get.character(name2);
              if (tempname && Array.isArray(tempname)) {
                names.removeArray(tempname);
              }
            });
            game.broadcastAll((player2, names2) => player2.tempname.removeArray(names2), player, names);
          }
          delete player.storage.pingjian_check[skill];
        });
      }
      const list = [];
      const skills2 = [];
      const map = [];
      const phaseUseEvent = event.getParent(2);
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      const allList = _status.characterlist.slice(0);
      game.countPlayer((current) => {
        if (current.name && lib.character[current.name] && current.name.indexOf("gz_shibing") !== 0 && current.name.indexOf("gz_jun_") !== 0) {
          allList.add(current.name);
        }
        if (current.name1 && lib.character[current.name1] && current.name1.indexOf("gz_shibing") !== 0 && current.name1.indexOf("gz_jun_") !== 0) {
          allList.add(current.name1);
        }
        if (current.name2 && lib.character[current.name2] && current.name2.indexOf("gz_shibing") !== 0 && current.name2.indexOf("gz_jun_") !== 0) {
          allList.add(current.name2);
        }
      });
      allList.randomSort();
      for (const name2 of allList) {
        if (name2.indexOf("zuoci") !== -1 || name2.indexOf("xushao") !== -1) {
          continue;
        }
        const characterSkills = lib.character[name2][3];
        for (const skill of characterSkills) {
          if (player.getStorage("pingjian").includes(skill)) {
            continue;
          }
          if (player.hasSkill(skill, null, null, false)) {
            continue;
          }
          if (get.is.locked(skill, player)) {
            continue;
          }
          const skillInfoText = get.plainText(lib.translate[`${skill}_info`] || "");
          if (skills2.includes(skill) || skillInfoText.includes("\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5") && !skillInfoText.includes("\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5916")) {
            list.add(name2);
            (_b = map[name2]) != null ? _b : map[name2] = [];
            map[name2].push(skill);
            skills2.add(skill);
            continue;
          }
          const expandedSkills = [skill];
          game.expandSkills(expandedSkills);
          for (const expandedSkill of expandedSkills) {
            const skillInfo = lib.skill[expandedSkill];
            if (get.is.zhuanhuanji(expandedSkill, player)) {
              continue;
            }
            if (!skillInfo || !skillInfo.enable || skillInfo.charlotte || skillInfo.limited || skillInfo.juexingji || skillInfo.hiddenSkill || skillInfo.dutySkill || skillInfo.zhuSkill && !player.isZhu2()) {
              continue;
            }
            if (skillInfo.enable === "phaseUse" || Array.isArray(skillInfo.enable) && skillInfo.enable.includes("phaseUse") || skillInfo.enable === "chooseToUse" || Array.isArray(skillInfo.enable) && skillInfo.enable.includes("chooseToUse")) {
              if (skillInfo.ai && (skillInfo.ai.combo || skillInfo.ai.notemp || skillInfo.ai.neg)) {
                continue;
              }
              if (skillInfo.init || skillInfo.onChooseToUse) {
                continue;
              }
              if (skillInfo.filter) {
                try {
                  const bool = skillInfo.filter(phaseUseEvent, player);
                  if (!bool) {
                    continue;
                  }
                } catch (e) {
                  continue;
                }
              } else if (skillInfo.viewAs && typeof skillInfo.viewAs !== "function") {
                try {
                  if (phaseUseEvent.filterCard && !phaseUseEvent.filterCard(skillInfo.viewAs, player, phaseUseEvent)) {
                    continue;
                  }
                  if (skillInfo.viewAsFilter && skillInfo.viewAsFilter(player) === false) {
                    continue;
                  }
                } catch (e) {
                  continue;
                }
              }
              list.add(name2);
              if (!map[name2]) {
                map[name2] = [];
              }
              map[name2].push(skill);
              skills2.add(skill);
              break;
            }
          }
        }
        if (list.length > 2) {
          break;
        }
      }
      if (!skills2.length) {
        return;
      }
      event.list = list;
      const result = await player.chooseControl({ controls: skills2 }).set("dialog", ["\u8BC4\u9274\uFF1A\u8BF7\u9009\u62E9\u5C1D\u8BD5\u53D1\u52A8\u7684\u6280\u80FD", [list, "character"]]).forResult();
      player.markAuto("pingjian", [result.control]);
      player.addTempSkill(result.control);
      player.storage.pingjian_check[result.control] = "phaseUse";
      const name = event.list.find((name2) => lib.character[name2][3].includes(result.control));
      if (name) {
        game.broadcastAll((player2, name2) => player2.tempname.add(name2), player, name);
      }
    },
    ai: { order: 12, result: { player: 1 } }
  },
  pingjian_check: {
    charlotte: true,
    trigger: { player: ["useSkill", "logSkillBegin"] },
    sourceSkill: "pingjian",
    filter(event, player) {
      const info = get.info(event.skill);
      if (info && info.charlotte) {
        return false;
      }
      const skill = get.sourceSkillFor(event);
      return player.storage.pingjian_check[skill];
    },
    direct: true,
    firstDo: true,
    priority: Infinity,
    async content(event, trigger, player) {
      const skill = get.sourceSkillFor(trigger);
      player.removeSkill(skill);
      const names = player.tempname && player.tempname.filter((i) => {
        var _a;
        return (_a = get.character(i, 3)) == null ? void 0 : _a.includes(skill);
      });
      if (names) {
        get.nameList(player).forEach((name) => {
          const { tempname } = get.character(name);
          if (tempname && Array.isArray(tempname)) {
            names.removeArray(tempname);
          }
        });
        game.broadcastAll((player2, names2) => player2.tempname.removeArray(names2), player, names);
      }
      delete player.storage.pingjian_check[skill];
    },
    group: "pingjian_check2"
  },
  pingjian_check2: {
    charlotte: true,
    trigger: { player: ["phaseUseEnd", "damageEnd", "phaseJieshuBegin"] },
    sourceSkill: "pingjian",
    filter(event, player) {
      return Object.keys(player.storage.pingjian_check).find((skill) => {
        if (event.name !== "damage") {
          return player.storage.pingjian_check[skill] === event.name;
        }
        return player.storage.pingjian_check[skill] === event;
      });
    },
    direct: true,
    lastDo: true,
    priority: -Infinity,
    async content(event, trigger, player) {
      const skills2 = Object.keys(player.storage.pingjian_check).filter((skill) => {
        if (trigger.name !== "damage") {
          return player.storage.pingjian_check[skill] === trigger.name;
        }
        return player.storage.pingjian_check[skill] === trigger;
      });
      player.removeSkill(skills2);
      const names = player.tempname && player.tempname.filter((i) => skills2.some((skill) => {
        var _a;
        return (_a = get.character(i, 3)) == null ? void 0 : _a.includes(skill);
      }));
      if (names) {
        get.nameList(player).forEach((name) => {
          const { tempname } = get.character(name);
          if (tempname && Array.isArray(tempname)) {
            names.removeArray(tempname);
          }
        });
        game.broadcastAll((player2, names2) => player2.tempname.removeArray(names2), player, names);
      }
      for (const skill of skills2) {
        delete player.storage.pingjian_check[skill];
      }
    }
  },
  //上兵伐谋
  //伊籍在标包 不会移动
  songshu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards("h");
    },
    filterTarget(card, player, target) {
      return target !== player && player.canCompare(target);
    },
    async content(event, trigger, player) {
      const target = event.target;
      const result = await player.chooseToCompare(target).set("small", get.attitude(player, target) > 0).forResult();
      if (result.bool) {
        target.addTempSkill("songshu_ai");
        return;
      }
      const playerDrawEvent = player.draw({
        num: 2,
        nodelay: true
      });
      const targetDrawEvent = target.draw(2);
      player.tempBanSkill("songshu", "phaseUseAfter");
      await playerDrawEvent;
      await targetDrawEvent;
    },
    ai: {
      basic: {
        order: 1
      },
      expose: 0.2,
      result: {
        target(player, target) {
          if (target.hasSkill("songshu_ai", null, null, false)) {
            return 0;
          }
          let maxNumber = 0;
          const targetCards = target.getCards("h");
          for (const card of targetCards) {
            if (get.number(card) > maxNumber) {
              maxNumber = get.number(card);
            }
          }
          if (maxNumber > 10) {
            maxNumber = 10;
          }
          if (maxNumber < 5 && targetCards.length > 1) {
            maxNumber = 5;
          }
          const cards2 = player.getCards("h");
          for (const card of cards2) {
            if (get.number(card) < maxNumber) {
              return 1;
            }
          }
          return 0;
        }
      }
    }
  },
  songshu_ai: { charlotte: true },
  sibian: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      const cards2 = get.cards(4);
      await game.cardsGotoOrdering(cards2);
      await player.showCards(cards2);
      cards2.sort((a, b) => b.number - a.number);
      const gains = [];
      const remainingCards = [];
      const extremeNumbers = [cards2[0].number, cards2[3].number];
      for (const card of cards2) {
        if (extremeNumbers.includes(card.number)) {
          gains.push(card);
        } else {
          remainingCards.push(card);
        }
      }
      await player.gain({
        cards: gains,
        animate: "gain2"
      });
      if (!remainingCards.length) {
        return;
      }
      const result = await player.chooseTarget({
        prompt: `\u662F\u5426\u4EE4\u4E00\u540D\u624B\u724C\u6570\u6700\u5C11\u7684\u89D2\u8272\u83B7\u5F97${get.translation(remainingCards)}`,
        filterTarget: (_card, _player, target2) => target2.isMinHandcard(),
        ai: (target2) => get.attitude(_status.event.player, target2)
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.line(target);
      player.addExpose(0.2);
      await target.gain({
        cards: remainingCards,
        animate: "gain2"
      });
    }
  },
  lslixun: {
    audio: 2,
    forced: true,
    trigger: { player: "damageBegin4" },
    marktext: "\u73E0",
    intro: {
      name2: "\u73E0",
      content: "\u5171\u6709#\u4E2A\u201C\u73E0\u201D"
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.addMark("lslixun", trigger.num);
    },
    group: "lslixun_fate"
  },
  lslixun_fate: {
    audio: "lslixun",
    trigger: { player: "phaseUseBegin" },
    forced: true,
    sourceSkill: "lslixun",
    filter(event, player) {
      return player.countMark("lslixun") > 0;
    },
    async content(event, trigger, player) {
      var _a;
      event.forceDie = true;
      _status.lslixun = player.countMark("lslixun");
      const judgeResult = await player.judge({
        judge: (card) => {
          if (get.number(card) < _status.lslixun) {
            return -_status.lslixun;
          }
          return 1;
        },
        judge2: (result) => result.bool
      }).forResult();
      delete _status.lslixun;
      if (judgeResult.bool) {
        return;
      }
      const discardResult = await player.chooseToDiscard({
        selectCard: [1, player.countMark("lslixun")],
        position: "h",
        ai: lib.skill.qiangxi.check
      }).forResult();
      let num = player.countMark("lslixun");
      if ((_a = discardResult.cards) == null ? void 0 : _a.length) {
        num -= discardResult.cards.length;
      }
      if (num) {
        await player.loseHp(num);
      }
    }
  },
  lskuizhu: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return !player.isMaxHp(true);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("lskuizhu"),
        filterTarget: (_card, player2, target) => target !== player2 && target.isMaxHp(),
        ai: (target) => {
          const targetHandCount = Math.min(5, target.countCards("h"));
          const delta = targetHandCount - player.countCards("h");
          if (delta <= 0) {
            return 0;
          }
          if (get.attitude(player, target) < 1) {
            return false;
          }
          return target.countCards("he", (card) => lib.skill.zhiheng.check(card) > 0) > 1 ? delta : 0;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      await player.drawTo(Math.min(5, target.countCards("h")));
      if (!player.hasCards("h")) {
        return;
      }
      await target.viewHandcards(player);
      if (!target.hasCards("h")) {
        return;
      }
      const result = await target.chooseToDiscard({
        forced: true,
        position: "h",
        selectCard: [0, player.countCards("h")],
        prompt: `\u5F03\u7F6E\u81F3\u591A${get.cnNumber(player.countCards("h"))}\u5F20\u624B\u724C\uFF0C\u5E76\u83B7\u5F97${get.translation(player)}\u7B49\u91CF\u7684\u624B\u724C`,
        allowChooseAll: true,
        ai: (card) => {
          if (ui.selected.cards.length > 1) {
            return -1;
          }
          return lib.skill.zhiheng.check(card);
        }
      }).forResult();
      let result2 = result;
      if (result.bool && ((_a = result.cards) == null ? void 0 : _a.length) && player.hasGainableCards(target, "h")) {
        result2 = await target.gainPlayerCard({
          target: player,
          position: "h",
          forced: true,
          selectButton: result.cards.length,
          visible: true
        }).forResult();
      }
      if (!result2.bool || !result2.cards || result2.cards.length <= 1) {
        return;
      }
      const forced = !(player.storage.lslixun > 0);
      const result3 = await player.chooseTarget({
        forced,
        prompt: `\u4EE4${get.translation(target)}\u5BF9\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3${forced ? "" : "\uFF0C\u6216\u70B9\u300C\u53D6\u6D88\u300D\u79FB\u53BB\u4E00\u4E2A\u201C\u73E0\u201D"}`,
        filterTarget: (_card, _player, damageTarget) => damageTarget !== target && target.inRange(damageTarget),
        ai: (damageTarget) => get.damageEffect(damageTarget, target, player)
      }).forResult();
      if (!result3.bool || !((_b = result3.targets) == null ? void 0 : _b.length)) {
        player.removeMark("lslixun", 1);
        return;
      }
      const target2 = result3.targets[0];
      player.line(target2);
      await target2.damage({ source: target });
    },
    ai: {
      expose: 0.25
    }
  },
  xpchijie: {
    audio: 2,
    trigger: {
      target: "useCardToAfter"
    },
    filter(event, player) {
      const evt = event.getParent();
      const targets = evt.targets.slice(evt.num + 1);
      return event.player !== player && targets.length > 0;
    },
    usable: 1,
    prompt2(event, player) {
      const evt = event.getParent();
      const targets = evt.targets.slice(evt.num + 1);
      return `\u4EE4${get.translation(event.card)}\u5BF9${get.translation(targets)}\u65E0\u6548`;
    },
    check(event, player) {
      const evt = event.getParent();
      const targets = evt.targets.slice(evt.num + 1);
      let num = 0;
      for (const current of targets) {
        num += get.effect(current, evt.card, evt.player, player);
      }
      return num < -1;
    },
    async content(event, trigger, player) {
      const evt = trigger.getParent();
      evt.excluded.addArray(evt.targets);
    },
    group: "xpchijie2"
  },
  xpchijie2: {
    trigger: { global: "useCardAfter" },
    audio: "xpchijie",
    sourceSkill: "xpchijie",
    filter(event, player) {
      return event.player !== player && event.targets.includes(player) && event.cards.filterInD().length > 0 && !game.hasPlayer2((current) => current.getHistory("damage", (evt) => evt.card === event.card).length > 0);
    },
    usable: 1,
    check(event, player) {
      return get.value(event.cards.filterInD(), player, "raw") > 0;
    },
    prompt2(event, player) {
      return `\u83B7\u5F97${get.translation(event.cards.filterInD())}\u3002`;
    },
    async content(event, trigger, player) {
      await player.gain({
        cards: trigger.cards.filterInD(),
        log: true,
        animate: "gain2"
      });
    }
  },
  xpchijie4: {},
  yinju: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    filterTarget: lib.filter.notMe,
    skillAnimation: true,
    animationColor: "water",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.yinju2 = event.target;
      player.addTempSkill("yinju2");
      event.target.addTempSkill("yinju2_target");
    },
    ai: {
      result: {
        order: 10,
        player(player, target) {
          if (player.hasCards("hs", (card) => get.tag(card, "damage") && player.canUse(card, target)) && target.hp <= 2) {
            return 0.1;
          }
          if (player.countCards("hes", (card) => player.canUse(card, target)) <= 2) {
            return -100;
          }
          return 1;
        },
        target(player, target) {
          return target.isDamaged() ? 5 : 3;
        }
      }
    }
  },
  yinju2: {
    trigger: {
      player: "useCardToPlayered",
      source: "damageBefore"
    },
    forced: true,
    onremove: true,
    filter(event, player, name) {
      if (name == "useCardToPlayered") {
        return event.target == player.storage.yinju2;
      }
      return event.player == player.storage.yinju2;
    },
    logTarget(event) {
      return event[event.name == "damage" ? "player" : "target"];
    },
    async content(event, trigger, player) {
      if (trigger.name === "damage") {
        trigger.cancel();
        await trigger.player.recover(trigger.num);
      } else {
        await game.asyncDraw([player, trigger.target]);
        await game.delayx();
      }
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (target !== player.storage.yinju2) {
            return;
          }
          if (card.name === "lebu") {
            return;
          }
          return [1, 0.6, 1, 0.6];
        }
      }
    },
    subSkill: {
      target: {
        charlotte: true,
        ai: {
          effect: {
            target(card, player, target) {
              if (!player || target !== player.storage.yinju2) {
                return;
              }
              if (card.name !== "huogong" && get.tag(card, "damage")) {
                return [0, target.isDamaged() ? 2.5 : 0.6, 0, 1];
              }
              return [1, 0.6, 1, 1];
            }
          }
        }
      }
    }
  },
  rewenji: {
    audio: "spwenji",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && current.hasCards("he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: (_card, player2, target) => target !== player2 && target.hasCards("he"),
        ai: (target) => {
          const att = get.attitude(_status.event.player, target);
          if (att > 0) {
            return Math.sqrt(att) / 10;
          }
          return 5 - att;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const cardResult = await target.chooseCard({
        position: "he",
        forced: true,
        prompt: `\u95EE\u8BA1\uFF1A\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${get.translation(player)}`
      }).forResult();
      if (!cardResult.bool) {
        return;
      }
      player.addTempSkill("rewenji_respond");
      player.storage.rewenji_respond = get.type2(cardResult.cards[0], target);
      await target.give(cardResult.cards, player, true);
    },
    subSkill: {
      respond: {
        onremove: true,
        trigger: { player: "useCard" },
        forced: true,
        charlotte: true,
        audio: "spwenji",
        filter(event, player) {
          return get.type2(event.card) === player.storage.rewenji_respond;
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer((current) => current !== player));
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return get.type2(arg.card) === player.storage.rewenji_respond;
          }
        }
      }
    }
  },
  spwenji: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current !== player && current.countCards("he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget: (_card, player2, target) => target !== player2 && target.countCards("he") > 0,
        ai: (target) => {
          const att = get.attitude(_status.event.player, target);
          if (att > 0) {
            return Math.sqrt(att) / 10;
          }
          return 5 - att;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const cardResult = await target.chooseCard({
        position: "he",
        forced: true,
        prompt: `\u95EE\u8BA1\uFF1A\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${get.translation(player)}`
      }).forResult();
      if (!cardResult.bool) {
        return;
      }
      player.addTempSkill("spwenji_respond");
      player.storage.spwenji_respond = cardResult.cards[0].name;
      await target.give(cardResult.cards, player, true);
    },
    subSkill: {
      respond: {
        onremove: true,
        trigger: { player: "useCard" },
        forced: true,
        charlotte: true,
        audio: "spwenji",
        filter(event, player) {
          return event.card.name === player.storage.spwenji_respond;
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer((current) => current !== player));
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            return arg.card.name === player.storage.spwenji_respond;
          }
        }
      }
    }
  },
  sptunjiang: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    filter(event, player) {
      return player.getHistory("useCard", (evt) => {
        if (evt.targets && evt.targets.length && evt.isPhaseUsing()) {
          const targets = evt.targets.slice(0);
          while (targets.includes(player)) {
            targets.remove(player);
          }
          return targets.length > 0;
        }
        return false;
      }).length === 0;
    },
    async content(event, trigger, player) {
      await player.draw(game.countGroup());
    }
  },
  bingzhao: {
    audio: 2,
    trigger: {
      global: ["phaseBefore", "zhuUpdate"],
      player: "enterGame"
    },
    filter(event, player) {
      if (player.storage.bingzhao) {
        return false;
      }
      return lib.group.some((group) => group != player.group) && player.hasZhuSkill("bingzhao") && (event.name != "phase" || game.phaseNumber == 0);
    },
    zhuSkill: true,
    async cost(event, trigger, player) {
      const list = lib.group.filter((group) => group != player.group).slice();
      const maxGroup = list.slice().sort((a, b) => {
        return game.countPlayer((current) => {
          return current.group == b && current != player;
        }) - game.countPlayer((current) => {
          return current.group == a && current != player;
        });
      })[0];
      const { control } = await player.chooseControl(list).set("prompt", "\u79C9\u8BCF\uFF1A\u8BF7\u9009\u62E9\u4E00\u4E2A\u5176\u4ED6\u52BF\u529B").set("ai", () => {
        return get.event().choice;
      }).set("choice", maxGroup).forResult();
      event.result = { bool: true, cost_data: control };
    },
    async content(event, trigger, player) {
      const { cost_data: group } = event;
      player.popup(get.translation(group) + "\u52BF\u529B", get.groupnature(group, "raw"));
      game.log(player, "\u9009\u62E9\u4E86", "#y" + get.translation(group) + "\u52BF\u529B");
      player.storage[event.name] = group;
      player.markSkill(event.name);
    },
    intro: { content: "\u5DF2\u9009\u62E9\u4E86$\u52BF\u529B" },
    ai: { combo: "guju" }
  },
  baijia: {
    audio: 2,
    audioname: ["tw_beimihu"],
    derivation: "bmcanshi",
    juexingji: true,
    ai: { combo: "guju" },
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.getAllHistory("gain", (evt) => evt.getParent().name == "draw" && evt.getParent(2).name == "guju").reduce((num, evt) => num + evt.cards.length, 0) >= 7;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recover();
      const targets = game.filterPlayer((current) => player != current && !current.hasMark("zongkui_mark"));
      if (targets.length) {
        for (const target of targets.sortBySeat()) {
          target.addMark("zongkui_mark", 1);
          player.line(target, "green");
        }
      }
      await player.changeSkills(["bmcanshi"], ["guju"]);
    }
  },
  bmcanshi: {
    audio: 2,
    audioname: ["tw_beimihu"],
    trigger: {
      player: "useCard2",
      target: "useCardToTarget"
    },
    filter(event, player, name) {
      const { targets, card } = event;
      if (!["basic", "trick"].includes(get.type(card))) {
        return false;
      }
      if (!targets || targets.length != 1) {
        return false;
      }
      if (name == "useCardToTarget") {
        return event.player.hasMark("zongkui_mark");
      }
      const info = get.info(card);
      if (info.multitarget) {
        return false;
      }
      if (info.allowMultiple == false) {
        return false;
      }
      return game.hasPlayer((current) => {
        if (!current.hasMark("zongkui_mark")) {
          return false;
        }
        return !targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
      });
    },
    check(event, player) {
      return get.attitude(event.player, player) < 0 && get.effect(player, event.card, event.player, player) < 0;
    },
    async cost(event, trigger, player) {
      if (event.triggername == "useCardToTarget") {
        const { player: target } = trigger;
        const result = await player.chooseBool(get.prompt2(event.skill, target)).set("choice", get.info(event.skill).check(trigger, player)).forResult();
        if (result == null ? void 0 : result.bool) {
          event.result = { bool: true, targets: [target] };
        }
      } else {
        event.result = await player.chooseTarget(get.prompt2(event.skill), [1, Infinity], (card, player2, target) => {
          if (!target.hasMark("zongkui_mark")) {
            return false;
          }
          const trigger2 = get.event().getTrigger();
          return !trigger2.targets.includes(target) && lib.filter.targetEnabled2(trigger2.card, player2, target);
        }).set("ai", (target) => {
          const player2 = get.player();
          return get.effect(target, get.event().getTrigger().card, player2, player2);
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      if (event.triggername == "useCardToTarget") {
        trigger.targets.remove(player);
        trigger.getParent().triggeredTargets2.remove(player);
        await game.delay();
        trigger.player.removeMark("zongkui_mark");
      } else {
        if (!event.isMine() && !event.isOnline()) {
          await game.delayx();
        }
        const { targets } = event;
        targets.sortBySeat().forEach((current) => current.removeMark("zongkui_mark", 1));
        trigger.targets.addArray(event.targets);
      }
    },
    ai: { combo: "zongkui" }
  },
  guju: {
    audio: 2,
    audioname: ["tw_beimihu"],
    trigger: { global: "damageEnd" },
    forced: true,
    filter(event, player) {
      return event.player != player && event.player.hasMark("zongkui_mark");
    },
    async content(event, trigger, player) {
      await player.draw();
      player.addMark(event.name, 1, false);
      const { player: target } = trigger;
      if (player.hasZhuSkill("bingzhao", target) && target.group == player.storage.bingzhao && target.isIn()) {
        const result = await target.chooseBool(`\u662F\u5426\u5BF9${get.translation(player)}\u53D1\u52A8\u3010\u79C9\u8BCF\u3011\uFF1F`).set("choice", get.attitude(target, player) > 1).forResult();
        if (!(result == null ? void 0 : result.bool)) {
          return;
        }
        target.logSkill("bingzhao", player);
        await player.draw();
        player.addMark(event.name, 1, false);
      }
    },
    intro: { content: "\u5DF2\u56E0\u3016\u9AA8\u75BD\u3017\u83B7\u5F97#\u5F20\u724C" },
    ai: { combo: "zongkui" }
  },
  zongkui: {
    trigger: {
      player: "phaseBeforeEnd",
      global: "roundStart"
    },
    audio: 2,
    audioname: ["tw_beimihu"],
    filter(event, player, name) {
      return game.hasPlayer((current) => {
        if (name == "roundStart" && !current.isMinHp()) {
          return false;
        }
        return current != player && !current.hasMark("zongkui_mark");
      });
    },
    async cost(event, trigger, player) {
      const targets = game.filterPlayer((current) => {
        if (event.triggername == "roundStart" && !current.isMinHp()) {
          return false;
        }
        return current != player && !current.hasMark("zongkui_mark");
      });
      if (event.triggername == "roundStart" && targets.length == 1) {
        event.result = { bool: true, targets };
      } else {
        const round = event.triggername == "roundStart";
        const next = player.chooseTarget(get.prompt(event.skill), `\u4EE4\u4E00\u540D${event.triggername == "roundStart" ? "\u4F53\u529B\u503C\u6700\u5C0F\u7684" : ""}\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u5080\u201D\u6807\u8BB0`, (card, player2, target) => {
          if (get.event().round && !target.isMinHp()) {
            return false;
          }
          return target != player2 && !target.hasMark("zongkui_mark");
        }).set("ai", (target) => {
          const num = target.isMinHp() ? 0.5 : 1;
          return num * get.threaten(target);
        }).set("round", round);
        if (round) {
          next.set("forced", true);
        }
        event.result = await next.forResult();
      }
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      target.addMark("zongkui_mark", 1);
      await game.delayx();
    },
    subSkill: {
      mark: {
        marktext: "\u5080",
        intro: {
          name2: "\u5080",
          content: "mark"
        }
      }
    },
    ai: {
      combo: "guju",
      threaten: 1.4
    }
  },
  xinfu_langxi: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current != player && current.hp <= player.hp;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.name.slice(0, -5)), "\u5BF9\u4E00\u540D\u4F53\u529B\u503C\u4E0D\u5927\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62100-2\u70B9\u968F\u673A\u4F24\u5BB3", (card, player2, target) => {
        return target !== player2 && target.hp <= player2.hp;
      }).set("ai", (target) => {
        const player2 = get.event().player, att = get.attitude(player2, target);
        if (att > 0) {
          return 0;
        }
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (get.mode() !== "identity" || player.identity !== "nei") {
        player.addExpose(0.3);
      }
      event.num = get.rand(1, 6);
      const num = Math.ceil(event.num / 2 - 1);
      player.popup(num ? get.cnNumber(num) + "\u70B9" : "\u{1F40F}\u88AD");
      await target.damage(Math.ceil(event.num / 2 - 1));
    },
    ai: {
      threaten: 1.7
    }
  },
  xinfu_yisuan: {
    usable: 1,
    audio: 2,
    trigger: {
      player: "useCardEnd"
    },
    check(event, player) {
      return get.value(event.cards) + player.maxHp * 2 - 18 > 0;
    },
    prompt2(event, player) {
      return `\u4F60\u53EF\u4EE5\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u83B7\u5F97${get.translation(event.cards.filterInD())}\u3002`;
    },
    filter(event, player) {
      return player.isPhaseUsing() && get.type(event.card) === "trick" && event.cards.filterInD().length > 0;
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      await player.gain({
        cards: trigger.cards.filterInD(),
        animate: "gain2",
        log: true
      });
    }
  },
  xinfu_xingluan: {
    usable: 1,
    audio: 2,
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      if (!player.isPhaseUsing()) {
        return false;
      }
      if (get.type(event.card) === void 0) {
        return false;
      }
      return event.targets && event.targets.length === 1;
    },
    async content(event, trigger, player) {
      const card = get.cardPile2((card2) => card2.number === 6, "random");
      if (!card) {
        player.chat("\u65E0\u724C\u53EF\u5F97\u4E86\u5417");
        game.log("\u4F46\u662F\u724C\u5806\u91CC\u9762\u5DF2\u7ECF\u6CA1\u6709\u70B9\u6570\u4E3A6\u7684\u724C\u4E86\uFF01");
        return;
      }
      await player.gain({ cards: [card], animate: "gain2" });
    }
  },
  xinfu_lveming: {
    intro: {
      content: "\u5DF2\u53D1\u52A8\u8FC7#\u6B21"
    },
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player !== target && target.countCards("e") < player.countCards("e");
    },
    async content(event, trigger, player) {
      const target = event.target;
      const list = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((index) => get.strNumber(index));
      const controlResult = await target.chooseControl({
        controls: list,
        prompt: "\u8BF7\u9009\u62E9\u4E00\u4E2A\u70B9\u6570",
        ai: () => get.rand(0, 12)
      }).forResult();
      const num = controlResult.control ? controlResult.index + 1 : 13;
      target.$damagepop(controlResult.control || "K", "thunder");
      event.num = num;
      game.log(target, "\u9009\u62E9\u7684\u70B9\u6570\u662F", `#y${get.strNumber(num)}`);
      player.addMark(event.name, 1, false);
      const judgeResult = await player.judge({
        judge: (card2) => {
          if (card2.number === _status.event.getParent("xinfu_lveming").num) {
            return 4;
          }
          return 0;
        }
      }).forResult();
      if (judgeResult.bool) {
        await target.damage(2);
        return;
      }
      const card = target.getCards("hej").randomGet();
      if (card) {
        await player.gain({
          cards: [card],
          source: target,
          animate: "giveAuto",
          bySelf: true
        });
      }
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          if (target.countCards("hej")) {
            return 0.92;
          }
          return 0;
        },
        target(player, target) {
          const numj = target.countCards("j");
          const numhe = target.countCards("he");
          if (numhe + numj > 0) {
            return (1.6 * numj - numhe) / (numj + numhe) - 0.3;
          }
          return -0.3;
        }
      },
      threaten: 1.1
    }
  },
  xinfu_tunjun: {
    skillAnimation: true,
    animationColor: "metal",
    limited: true,
    enable: "phaseUse",
    audio: 2,
    filter(event, player) {
      return player.hasMark("xinfu_lveming");
    },
    filterTarget: true,
    selectTarget: 1,
    async content(event, trigger, player) {
      const { target } = event;
      player.awakenSkill(event.name);
      let num = player.countMark("xinfu_lveming");
      while (num > 0) {
        num--;
        const card = get.cardPile2((card2) => get.type(card2) == "equip" && target.canEquip(card2));
        if (card) {
          target.$gain(card);
          await target.chooseUseTarget({ forced: true, card, animate: false, nopopup: true });
        } else {
          break;
        }
      }
    },
    ai: {
      combo: "xinfu_lveming",
      order(item, player) {
        player != null ? player : player = get.player();
        let num = 0;
        for (let i = 1; i < 6; i++) {
          num += player.countEquipableSlot(i);
        }
        if (num <= 2) {
          return 6;
        }
        if (player.hp <= 2 || !game.hasPlayer((current) => {
          if (player == current || get.attitude(player, current) < 0 || current.hp <= 1) {
            return false;
          }
          return current.hp > 2 || current.countCards("hs") > 2;
        })) {
          return 1;
        }
        return 0;
      },
      result: {
        target(player, target) {
          let num = 0;
          for (let i = 1; i < 6; i++) {
            num += target.countEquipableSlot(i);
          }
          return num;
        }
      }
    }
  },
  xinfu_tanbei: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player !== target;
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result = { index: 1 };
      if (target.hasCards("hej")) {
        result = await target.chooseControl({
          choiceList: [`\u4EE4${get.translation(player)}\u968F\u673A\u83B7\u5F97\u4F60\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u4F60\u4F7F\u7528\u724C\u3002`, `\u4EE4${get.translation(player)}\u672C\u56DE\u5408\u5185\u5BF9\u4F60\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570\u4E0E\u8DDD\u79BB\u9650\u5236\u3002`],
          ai: () => [0, 1].randomGet()
        }).forResult();
      }
      player.addTempSkill("tanbei_effect3");
      if (result.index !== 0) {
        target.addTempSkill("tanbei_effect1");
        return;
      }
      const card = target.getCards("hej").randomGet();
      await player.gain({ cards: [card], source: target, animate: "giveAuto", bySelf: true });
      target.addTempSkill("tanbei_effect2");
    },
    ai: {
      order() {
        return [2, 4, 6, 8, 10].randomGet();
      },
      result: {
        target(player, target) {
          return -2 - target.countCards("h");
        }
      },
      threaten: 1.1
    }
  },
  tanbei_effect3: {
    charlotte: true,
    mod: {
      targetInRange(card, player, target) {
        if (target.hasSkill("tanbei_effect1")) {
          return true;
        }
      },
      cardUsableTarget(card, player, target) {
        if (target.hasSkill("tanbei_effect1")) {
          return true;
        }
      },
      playerEnabled(card, player, target) {
        if (target.hasSkill("tanbei_effect2")) {
          return false;
        }
      }
    }
  },
  xinfu_sidao: {
    audio: 2,
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      if (player.hasSkill("xinfu_sidaoy") || !player.hasCards("hs")) {
        return false;
      }
      if (!event.targets || !event.targets.length || !event.isPhaseUsing(player)) {
        return false;
      }
      const history = player.getHistory("useCard");
      const index = history.indexOf(event) - 1;
      if (index < 0) {
        return false;
      }
      const evt = history[index];
      if (!evt || !evt.targets || !evt.targets.length || !evt.isPhaseUsing(player)) {
        return false;
      }
      for (const target of event.targets) {
        if (evt.targets.includes(target) && lib.filter.filterTarget({ name: "shunshou" }, player, target)) {
          return true;
        }
      }
      return false;
    },
    direct: true,
    async content(event, trigger, player) {
      const targets = player.getLastUsed(1).targets;
      const next = player.chooseToUse();
      next.set(
        "targets",
        game.filterPlayer((current) => targets.includes(current) && trigger.targets.includes(current))
      );
      next.set("openskilldialog", get.prompt2("xinfu_sidao"));
      next.set("norestore", true);
      next.set("_backupevent", "xinfu_sidaox");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup("xinfu_sidaox");
      await next;
    }
  },
  xinfu_sidaox: {
    audio: "xinfu_sidao",
    sourceSkill: "xinfu_sidao",
    filterCard(card) {
      return get.itemtype(card) === "card";
    },
    position: "hs",
    viewAs: {
      name: "shunshou"
    },
    filterTarget(card, player, target) {
      return _status.event.targets && _status.event.targets.includes(target) && lib.filter.filterTarget.apply(this, arguments);
    },
    prompt: "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u987A\u624B\u7275\u7F8A\u4F7F\u7528",
    check(card) {
      return 7 - get.value(card);
    },
    onuse(links, player) {
      player.addTempSkill("xinfu_sidaoy");
    }
  },
  xinfu_sidaoy: {},
  tanbei_effect1: {
    charlotte: true
  },
  tanbei_effect2: {
    charlotte: true
  },
  xinfu_tunan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const cards2 = get.cards(1, true);
      await target.viewCards(get.translation(player) + "\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u56FE\u5357\u3011", cards2);
      const [card] = cards2;
      const bool1 = game.hasPlayer(function(current) {
        return target.canUse(card, current, false);
      });
      const bool2 = game.hasPlayer(function(current) {
        return target.canUse(get.autoViewAs({ name: "sha" }, [card]), current);
      });
      let result;
      if (bool1 && bool2) {
        result = await target.chooseControl(function() {
          return 0;
        }).set("choiceList", ["\u4F7F\u7528" + get.translation(cards2) + "\u3002\uFF08\u6CA1\u6709\u8DDD\u79BB\u9650\u5236\uFF09", "\u5C06" + get.translation(cards2) + "\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u3002"]).set("ai", function() {
          return _status.event.choice;
        }).set("choice", target.getUseValue(card, false) > target.getUseValue({ name: "sha", cards: cards2 }) ? 0 : 1).forResult();
      } else if (bool1) {
        result = { index: 0 };
      } else if (bool2) {
        result = { index: 1 };
      } else {
        return;
      }
      if (typeof result.index == "number") {
        const { index } = result;
        if (index == 1) {
          await target.chooseUseTarget({ name: "sha" }, cards2, true, false).set("viewAs", false);
        } else {
          await target.chooseUseTarget(card, true, false, "nodistance");
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target: 1
      }
    }
  },
  xinfu_bijing: {
    audio: 2,
    subSkill: {
      lose: {
        trigger: {
          global: "phaseDiscardBegin"
        },
        audio: "xinfu_bijing",
        charlotte: true,
        filter(event, player) {
          if (event.player === player) {
            return false;
          }
          return player.getHistory("lose", (evt) => {
            for (const i in evt.gaintag_map) {
              if (evt.gaintag_map[i].includes("xinfu_bijing")) {
                return true;
              }
            }
          }).length > 0 && event.player.hasCards("he");
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          await trigger.player.chooseToDiscard({ selectCard: 2, forced: true, position: "he" });
        },
        sub: true
      },
      discard: {
        audio: "xinfu_bijing",
        trigger: {
          player: "phaseZhunbeiBegin"
        },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return player.hasCard((card) => card.hasGaintag("xinfu_bijing") && player.canRecast(card), "h");
        },
        async content(event, trigger, player) {
          await player.recast(player.getCards("h", (card) => card.hasGaintag("xinfu_bijing") && player.canRecast(card)));
        },
        sub: true
      }
    },
    trigger: {
      player: "phaseJieshuBegin"
    },
    filter(event, player) {
      return player.hasCards("h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard({
        prompt: get.prompt2(event.skill),
        position: "h",
        selectCard: [1, 2],
        ai: (card) => {
          if (card.name === "shan") {
            return 6;
          }
          return 6 - get.value(card);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      player.addGaintag(event.cards, "xinfu_bijing");
      player.addSkill("xinfu_bijing_lose");
      player.addSkill("xinfu_bijing_discard");
    }
  },
  xinfu_zhenxing: {
    audio: 2,
    trigger: {
      player: ["damageEnd", "phaseJieshuBegin"]
    },
    async cost(event, trigger, player) {
      const result = await player.chooseControl("\u4E00\u5F20", "\u4E24\u5F20", "\u4E09\u5F20", "cancel2").set("prompt", get.prompt2(event.skill)).set("ai", function() {
        return 0;
      }).forResult();
      event.result = {
        bool: result.control !== "cancel2",
        cost_data: result.index + 1
      };
    },
    async content(event, trigger, player) {
      const cards2 = get.cards(event.cost_data);
      await game.cardsGotoOrdering(cards2);
      let result = await player.chooseButton(["\u3010\u9547\u884C\u3011\uFF1A\u8BF7\u9009\u62E9\u8981\u83B7\u5F97\u7684\u724C", cards2]).set("filterButton", function(button) {
        var cards3 = _status.event.cards;
        for (var i = 0; i < cards3.length; i++) {
          if (button.link != cards3[i] && get.suit(cards3[i]) == get.suit(button.link)) {
            return false;
          }
        }
        return true;
      }).set("ai", function(button) {
        return get.value(button.link);
      }).set("cards", cards2).forResult();
      if (result.bool) {
        await player.gain(result.links, "gain2");
      }
    }
  },
  xinfu_qianxin: {
    audio: 2,
    group: ["xinfu_qianxin2"],
    enable: "phaseUse",
    usable: 1,
    onChooseToUse(event) {
      if (!game.online) {
        var num1 = game.players.length - 1;
        var player = event.player;
        var num2 = ui.cardPile.childElementCount;
        var num3 = num2;
        if (num1 > num2) {
          num3 = 0;
        } else if (player.storage.xinfu_qianxin) {
          for (var i = 0; i < num2; i++) {
            if (player.storage.xinfu_qianxin.includes(ui.cardPile.childNodes[i])) {
              num3 = 0;
              break;
            }
          }
        }
        event.set("qianxinNum", num3);
      }
    },
    filter(event, player) {
      return event.qianxinNum && event.qianxinNum > 0;
    },
    filterTarget(card, player, target) {
      return target != player;
    },
    filterCard: true,
    selectCard() {
      var num1 = game.players.length - 1;
      var num2 = _status.event.qianxinNum;
      return [1, Math.floor(num2 / num1)];
    },
    discard: false,
    check() {
      return -1;
    },
    delay: false,
    lose: false,
    prompt() {
      return "\u9009\u62E9\u4E00\u540D\u89D2\u8272\u5E76\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u653E\u7F6E\u4E8E\u724C\u5806\u4E2D" + get.cnNumber(game.players.length) + "\u500D\u6570\u7684\u4F4D\u7F6E\uFF08\u5148\u9009\u62E9\u7684\u724C\u5728\u4E0A\uFF09";
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      player.$throw(cards2.length);
      player.storage.xinfu_qianxin = cards2.slice(0);
      player.storage.xinfu_qianxin2 = target;
      game.log(player, "\u628A", get.cnNumber(cards2.length), "\u5F20\u724C\u653E\u5728\u4E86\u724C\u5806\u91CC");
      await player.lose(cards2, ui.cardPile).set("insert_index", function(event2, card) {
        const num1 = game.players.length, i = event2.cards.indexOf(card);
        const num3 = num1 * (i + 1) - 1;
        return ui.cardPile.childNodes[num3];
      });
      await game.delayx();
    },
    ai: {
      order: 1,
      result: {
        target: -1
      }
    }
  },
  xinfu_qianxin2: {
    subSkill: {
      dis: {
        mod: {
          maxHandcard(player, num) {
            return num - 2;
          }
        },
        sub: true
      }
    },
    forced: true,
    locked: false,
    audio: "xinfu_qianxin",
    logTarget: "player",
    sourceSkill: "xinfu_qianxin",
    trigger: {
      global: "phaseDiscardBegin"
    },
    filter(event, player) {
      if (player.storage.xinfu_qianxin2 != event.player) {
        return false;
      }
      if (!player.storage.xinfu_qianxin) {
        return false;
      }
      var hs = event.player.getCards("h");
      var cs = player.storage.xinfu_qianxin;
      var history = event.player.getHistory("gain");
      for (var i = 0; i < history.length; i++) {
        for (var j = 0; j < history[i].cards.length; j++) {
          var card = history[i].cards[j];
          if (hs.includes(card) && cs.includes(card)) {
            return true;
          }
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      delete player.storage.xinfu_qianxin2;
      let result;
      if (player.countCards("h") >= 4) {
        result = { index: 1 };
      } else {
        result = await target.chooseControl().set("choiceList", ["\u4EE4" + get.translation(player) + "\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20", "\u4EE4\u81EA\u5DF1\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-2"]).set("ai", function() {
          const player2 = _status.event.player;
          const source = _status.event.getParent().player;
          if (get.attitude(player2, source) > 0) {
            return 0;
          }
          if (player2.hp - player2.countCards("h") > 1) {
            return 1;
          }
          return [0, 1].randomGet();
        }).forResult();
      }
      if (typeof result.index == "number") {
        if (result.index == 0) {
          await player.drawTo(4);
        } else {
          target.addTempSkill("xinfu_qianxin2_dis");
        }
      }
    }
  },
  xinfu_fuhai: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards("h") && game.hasPlayer((target) => get.info("xinfu_fuhai").filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return [player.next, player.previous].includes(target) && !player.getStorage("xinfu_fuhai_used").includes(target);
    },
    line: false,
    async content(event, trigger, player) {
      var _a, _b;
      const { target } = event;
      let current, result;
      const side = target == player.next ? "next" : "previous";
      player.addTempSkill(event.name + "_used", "phaseAnyAfter");
      player.addTempSkill(event.name + "_mark");
      while (true) {
        current = !current ? target : current[side];
        if (!player.hasCards("h") || !current.hasCards("h") || player == current || player.getStorage(event.name + "_used").includes(current)) {
          return;
        }
        player.line(current, "green");
        player.markAuto(event.name + "_used", [current]);
        player.markAuto(event.name + "_mark", [current]);
        const next = current[side];
        let stopm = false, stopt = false;
        if (get.attitude(current, player) > 0) {
          if (get.attitude(next, target) <= 0 || !next.hasCards("h") || player.countCards("h") == 1) {
            stopm = true;
            stopt = true;
          }
        } else {
          if (get.attitude(next, target) >= 0) {
            stopt = true;
            stopm = false;
          }
        }
        result = await player.chooseCard({
          prompt: "\u6D6E\u6D77\uFF1A\u8BF7\u5C55\u793A\u4E00\u5F20\u724C",
          forced: true,
          ai(card) {
            if (get.event().stopm) {
              return 14 - get.number(card);
            }
            return get.number(card);
          }
        }).set("stopm", stopm).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          const cards2 = result.cards;
          await player.showCards(cards2);
          result = await current.chooseCard({
            prompt: "\u6D6E\u6D77\uFF1A\u8BF7\u5C55\u793A\u4E00\u5F20\u724C",
            forced: true,
            ai(card) {
              if (get.event().stopt) {
                return 14 - get.number(card);
              }
              return get.number(card);
            }
          }).set("stopt", stopt).forResult();
          if ((result == null ? void 0 : result.bool) && ((_b = result.cards) == null ? void 0 : _b.length)) {
            const cardx = result.cards;
            await current.showCards(cardx);
            const num1 = get.number(cards2[0]);
            const num2 = get.number(cardx[0]);
            if (num1 < num2) {
              await current.modedDiscard({ cards: cardx });
              await game.asyncDraw([player, current], player.getStorage(event.name + "_mark").length);
              player.tempBanSkill(event.name, "phaseAnyAfter");
              break;
            } else {
              await player.modedDiscard({ cards: cards2 });
            }
          }
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          const hs = player.countCards("h");
          const side = target == player.next ? "next" : "previous";
          let current = player;
          for (let i = 0; i < hs; i++) {
            current = current[side];
            if (current == player || !current.countCards("h")) {
              return 0;
            }
            if (get.attitude(current, player) > 0) {
              return 1;
            }
          }
          return 0;
        }
      }
    },
    subSkill: {
      used: { charlotte: true, onremove: true, intro: { content: "\u672C\u9636\u6BB5$\u5DF2\u6210\u4E3A\u8FC7\u6D6E\u6D77\u7684\u76EE\u6807" } },
      mark: { charlotte: true, onremove: true }
    }
  },
  xz_xunxun: {
    filter(event, player) {
      const num = game.countPlayer((current) => current.isDamaged());
      return num >= 1 && !player.hasSkill("xunxun");
    },
    audio: 2,
    trigger: {
      player: "phaseDrawBegin1"
    },
    //priority:10,
    async content(event, trigger, player) {
      const cards2 = get.cards(4);
      await game.cardsGotoOrdering(cards2);
      const result = await player.chooseToMove({
        prompt: "\u6042\u6042\uFF1A\u5C06\u4E24\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876",
        forced: true,
        list: [["\u724C\u5806\u9876", cards2], ["\u724C\u5806\u5E95"]],
        processAI: (list) => {
          const cards3 = list[0][1].slice().sort((a, b) => get.value(b) - get.value(a));
          return [cards3, cards3.splice(2)];
        }
      }).set("filterMove", (from, to, moved) => {
        if (to === 1 && moved[1].length >= 2) {
          return false;
        }
        return true;
      }).set("filterOk", (moved) => moved[1].length === 2).forResult();
      const top = result.moved[0];
      const bottom = result.moved[1];
      top.reverse();
      for (const card of top) {
        ui.cardPile.insertBefore(card, ui.cardPile.firstChild);
      }
      for (const card of bottom) {
        ui.cardPile.appendChild(card);
      }
      game.updateRoundNumber();
      await game.delayx();
    }
  },
  xinfu_xingzhao: {
    audio: 2,
    group: ["xz_xunxun", "xinfu_xingzhao2", "xinfu_xingzhao3"],
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    filter(event, player) {
      if (game.countPlayer((current) => current.isDamaged()) < 2) {
        return false;
      }
      const evt = event.getl(player);
      if (event.name === "equip" && event.player === player) {
        return true;
      }
      return evt && evt.es.length;
    },
    getIndex(event, player) {
      const evt = event.getl(player);
      if (event.name === "equip" && event.player === player && evt && evt.es.length) {
        return 2;
      }
      return 1;
    },
    async content(event, trigger, player) {
      await player.draw();
    },
    derivation: "xz_xunxun",
    mark: true,
    intro: {
      content(storage, player) {
        const num = game.countPlayer((current) => current.isDamaged());
        let str = "<li>\u9020\u6210\u7684\u4F24\u5BB3+1";
        if (num >= 1) {
          str = "<li>\u89C6\u4E3A\u62E5\u6709\u6280\u80FD\u201C\u6042\u6042\u201D";
        }
        if (num >= 2) {
          str += "<br><li>\u88C5\u5907\u724C\u8FDB\u5165\u6216\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\u65F6\u6478\u4E00\u5F20\u724C";
        }
        if (num >= 3) {
          str += "<br><li>\u59CB\u7EC8\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5";
        }
        if (num >= 4) {
          str += "<br><li>\u9020\u6210\u7684\u4F24\u5BB3+1";
        }
        return str;
      }
    }
  },
  xinfu_xingzhao2: {
    audio: "xinfu_xingzhao",
    sourceSkill: "xinfu_xingzhao",
    trigger: {
      player: ["phaseJudgeBefore", "phaseDiscardBefore"]
    },
    forced: true,
    filter(event, player) {
      const num = game.countPlayer((current) => current.isDamaged());
      return num >= 3;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      game.log(player, `\u8DF3\u8FC7\u4E86${trigger.name === "phaseJudge" ? "\u5224\u5B9A" : "\u5F03\u724C"}\u9636\u6BB5`);
    }
  },
  xinfu_xingzhao3: {
    audio: "xinfu_xingzhao",
    sourceSkill: "xinfu_xingzhao",
    trigger: {
      source: "damageBegin1"
    },
    forced: true,
    filter(event, player) {
      const num = game.countPlayer((current) => current.isDamaged());
      return num === 0 || num >= 4;
    },
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  xinfu_dianhu: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    locked: true,
    filter(event, player) {
      return game.hasPlayer((current) => current != player) && (event.name != "phase" || game.phaseNumber == 0);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget("\u9009\u62E9\u3010\u70B9\u864E\u3011\u7684\u76EE\u6807", lib.translate.xinfu_dianhu_info, true, function(card, player2, target) {
        return target != player2;
      }).set("ai", function(target) {
        var att = get.attitude(_status.event.player, target);
        if (att < 0) {
          return -att + 3;
        }
        return Math.random();
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      game.log(target, "\u6210\u4E3A\u4E86", "\u3010\u70B9\u864E\u3011", "\u7684\u76EE\u6807");
      if (get.mode() != "identity" || player.identity != "nei") {
        player.addExpose(0.25);
      }
      target.addSkill("xinfu_dianhu_effect");
      target.markAuto("xinfu_dianhu_effect", player);
    },
    subSkill: {
      effect: {
        intro: {
          content: "\u5F53\u4F60\u53D7\u5230\u6765\u81EA$\u7684\u4F24\u5BB3\u6216\u56DE\u590D\u4F53\u529B\u540E\uFF0C\u5176\u6478\u4E00\u5F20\u724C"
        },
        trigger: {
          player: ["damageEnd", "recoverEnd"]
        },
        charlotte: true,
        forceDie: true,
        filter(event, player) {
          var _a;
          const targets = player.getStorage("xinfu_dianhu_effect");
          if (targets == null ? void 0 : targets.length) {
            if (event.name == "damage") {
              return ((_a = event.source) == null ? void 0 : _a.isIn()) && targets.includes(event.source);
            }
            return targets.some((target) => target.isIn());
          }
        },
        async cost(event, trigger, player) {
          const targets = player.getStorage(event.skill);
          for (const target of targets.sortBySeat(_status.currentPhase)) {
            if (!target.isIn() || trigger.name == "damage" && target != trigger.source) {
              continue;
            }
            await target.useSkill(event.skill, [player]);
          }
        },
        async content(event, trigger, player) {
          await player.draw();
        }
      }
    }
  },
  xinfu_dianhu2: {
    mark: "character",
    intro: {
      content: "\u5F53\u4F60\u53D7\u5230\u6765\u81EA$\u7684\u4F24\u5BB3\u6216\u56DE\u590D\u4F53\u529B\u540E\uFF0C$\u6478\u4E00\u5F20\u724C"
    },
    nopop: true,
    trigger: {
      player: ["damageEnd", "recoverEnd"]
    },
    forced: true,
    popup: false,
    charlotte: true,
    sourceSkill: "xinfu_dianhu",
    filter(event, player) {
      const target = player.storage.xinfu_dianhu2;
      if (!(target == null ? void 0 : target.isIn())) {
        return false;
      }
      if (event.name !== "damage") {
        return true;
      }
      return event.source === target;
    },
    async content(event, trigger, player) {
      const target = player.storage.xinfu_dianhu2;
      target.logSkill("xinfu_dianhu");
      await target.draw();
    },
    onremove: true
  },
  xinfu_jianji: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target !== player;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const { cards: cards2 } = await target.draw().forResult();
      const card = cards2 == null ? void 0 : cards2[0];
      if (!card || !game.hasPlayer((current) => target.canUse(card, current)) || get.owner(card) !== target) {
        return;
      }
      await target.chooseToUse({
        prompt: `\u662F\u5426\u4F7F\u7528${get.translation(card)}\uFF1F`,
        filterCard: (cardx) => cardx === _status.event.cardx,
        cardx: card
      });
    },
    ai: {
      order: 7.5,
      result: {
        target: 1
      }
    }
  },
  xinfu_lianpian: {
    audio: 2,
    usable: 3,
    trigger: {
      player: "useCardToPlayered"
    },
    frequent: true,
    filter(event, player) {
      var _a, _b, _c;
      if (!((_a = event.targets) == null ? void 0 : _a.length) || ((_b = event.getParent()) == null ? void 0 : _b.triggeredTargets3.length) > 1 || !event.isPhaseUsing(player)) {
        return false;
      }
      const evt = player.getLastUsed(1);
      if (!((_c = evt == null ? void 0 : evt.targets) == null ? void 0 : _c.length) || !evt.isPhaseUsing(player)) {
        return false;
      }
      for (let i = 0; i < event.targets.length; i++) {
        if (evt.targets.includes(event.targets[i])) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      const { cards: cards2 } = await player.draw().forResult();
      if (!(cards2 == null ? void 0 : cards2.length)) {
        return;
      }
      const card = cards2[0];
      const ablers = (_b = (_a = player.getLastUsed(1)) == null ? void 0 : _a.targets.slice(0)) != null ? _b : [];
      for (let i = 0; i < ablers.length; i++) {
        if (ablers[i] == player || !trigger.targets.includes(ablers[i])) {
          ablers.splice(i--, 1);
        }
      }
      if (get.owner(card) == player && ablers.length) {
        const result = await player.chooseTarget({
          prompt: `\u8054\u7FE9\uFF1A\u662F\u5426\u5C06${get.translation(card)}\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272`,
          filterTarget(card2, player2, target) {
            return get.event().ablers.includes(target) && target != player2;
          },
          ai: (target) => 0
        }).set("ablers", ablers).forResult();
        if ((result == null ? void 0 : result.bool) && ((_c = result.targets) == null ? void 0 : _c.length)) {
          const target = result.targets[0];
          player.line(target);
          await player.give(card, target, true);
        }
      }
    },
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        var _a;
        if (player.isPhaseUsing() && (!player.storage.counttrigger || !player.storage.counttrigger.xinfu_lianpian || player.storage.counttrigger.xinfu_lianpian < 3)) {
          const evt = player.getLastUsed();
          if (((_a = evt == null ? void 0 : evt.targets) == null ? void 0 : _a.length) && evt.isPhaseUsing(player) && game.hasPlayer((current) => {
            return evt.targets.includes(current) && player.canUse(card, current) && get.effect(current, card, player, player) > 0;
          })) {
            return num + 10;
          }
        }
      }
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          var evt = player.getLastUsed();
          if (evt && evt.targets.includes(target) && (!player.storage.counttrigger || !player.storage.counttrigger.xinfu_lianpian || player.storage.counttrigger.xinfu_lianpian < 3) && player.isPhaseUsing(player)) {
            return [1.5, 0];
          }
        }
      }
    }
  },
  //糜芳傅士仁
  fengshi: {
    audio: "mffengshi",
    audioname: ["sp_mifangfushiren"],
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (!event.isFirstTarget) {
        return false;
      }
      return event.targets.some((target) => {
        return player.countCards("h") > target.countCards("h") && (target.hasCards("he") || player.hasDiscardableCards(player, "he"));
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const { bool, targets } = await player.chooseTarget(get.prompt("fengshi"), "\u5F03\u7F6E\u4F60\u4E0E\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4" + get.translation(event.card) + "\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3+1", (card, player2, target) => {
        const targets2 = get.event().getTrigger().targets;
        if (!targets2.includes(target)) {
          return false;
        }
        return player2.countCards("h") > target.countCards("h") && target.hasCards("he");
      }).set("ai", (target) => {
        let trigger2 = get.event().getTrigger(), player2 = trigger2.player;
        if (get.attitude(player2, target) > 0) {
          return 0;
        }
        let eff = get.effect(player2, { name: "guohe" }, player2, get.event().player) + get.effect(target, { name: "guohe" }, player2, get.event().player);
        if (get.tag(trigger2.card, "damage")) {
          eff += get.effect(target, trigger2.card, trigger2.player, get.event().player);
        }
        return eff;
      }).forResult();
      if (bool) {
        const target = targets[0];
        player.logSkill("fengshi", target);
        if (player.hasDiscardableCards(player, "he")) {
          await player.chooseToDiscard("he", true);
        }
        if (target.hasCards("he")) {
          await player.discardPlayerCard(target, "he", true);
        }
        if (get.tag(trigger.card, "damage")) {
          var id = target.playerid;
          var map = trigger.getParent().customArgs;
          if (!map[id]) {
            map[id] = {};
          }
          if (typeof map[id].extraDamage != "number") {
            map[id].extraDamage = 0;
          }
          map[id].extraDamage++;
        }
      }
    },
    group: "fengshi_target",
    subSkill: {
      target: {
        trigger: { target: "useCardToTargeted" },
        filter(event, player) {
          if (event.player == event.target) {
            return false;
          }
          return event.player.countCards("h") > player.countCards("h") && (event.player.hasCards("he") || player.hasDiscardableCards(player, "he"));
        },
        audio: "mffengshi",
        audioname: ["sp_mifangfushiren"],
        logTarget(event, player) {
          return player == event.player ? event.target : event.player;
        },
        prompt2(event, player) {
          var target = lib.skill.dcmffengshi.logTarget(event, player);
          return "\u5F03\u7F6E\u4F60\u4E0E" + get.translation(target) + "\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4" + get.translation(event.card) + "\u7684\u4F24\u5BB3+1";
        },
        check(event, player) {
          let viewer = get.event().player, user = event.player, target = event.target;
          if (get.attitude(player, target) > 0) {
            return 0;
          }
          let eff = get.effect(user, { name: "guohe" }, user, viewer) + get.effect(target, { name: "guohe" }, user, viewer);
          if (get.tag(event.card, "damage")) {
            eff += get.effect(target, event.card, player, viewer);
          }
          return eff > 0;
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          if (player.hasDiscardableCards(player, "he")) {
            await player.chooseToDiscard("he", true);
          }
          if (target.hasCards("he")) {
            await player.discardPlayerCard(target, "he", true);
          }
          if (get.tag(trigger.card, "damage")) {
            var id = player.playerid;
            var map = trigger.getParent().customArgs;
            if (!map[id]) {
              map[id] = {};
            }
            if (typeof map[id].extraDamage != "number") {
              map[id].extraDamage = 0;
            }
            map[id].extraDamage++;
          }
        }
      }
    }
  },
  dcmffengshi: {
    audio: "mffengshi",
    audioname: ["sp_mifangfushiren"],
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player, name) {
      if (event.player === event.target || event.targets.length !== 1) {
        return false;
      }
      return event.player.countCards("h") > event.target.countCards("h") && event.target.hasCards("he") && player.hasCard((card) => lib.filter.cardDiscardable(card, player, "dcmffengshi"), "he");
    },
    logTarget(event, player) {
      return player === event.player ? event.target : event.player;
    },
    prompt2(event, player) {
      const target = lib.skill.dcmffengshi.logTarget(event, player);
      return `\u5F03\u7F6E\u4F60\u4E0E${get.translation(target)}\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4${get.translation(event.card)}\u7684\u4F24\u5BB3+1`;
    },
    check(event, player) {
      const viewer = get.event().player;
      const user = event.player;
      const target = event.target;
      if (get.attitude(player, target) > 0) {
        return 0;
      }
      let eff = get.effect(user, { name: "guohe" }, user, viewer) + get.effect(target, { name: "guohe" }, user, viewer);
      if (get.tag(event.card, "damage")) {
        eff += get.effect(target, event.card, player, viewer);
      }
      return eff > 0;
    },
    async content(event, trigger, player) {
      if (get.tag(trigger.card, "damage")) {
        trigger.getParent().baseDamage++;
      }
      const target = lib.skill.dcmffengshi.logTarget(trigger, player);
      await player.chooseToDiscard({ position: "he", forced: true });
      await player.discardPlayerCard({ target, position: "he", forced: true });
    }
  },
  mffengshi: {
    audio: 2,
    audioname: ["sp_mifangfushiren"],
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    direct: true,
    preHidden: true,
    filter(event, player) {
      if (event.player === event.target || event.targets.length !== 1) {
        return false;
      }
      if (player !== event.player && !player.hasSkill("mffengshi")) {
        return false;
      }
      return event.player.countCards("h") > event.target.countCards("h") && event.target.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      const source = trigger.player;
      const target = player === trigger.target ? trigger.player : trigger.target;
      const action = player === trigger.player ? "\u5F03\u7F6E\u81EA\u5DF1\u7684\u548C\u8BE5\u89D2\u8272" : "\u4EE4\u5176\u5F03\u7F6E\u5176\u4E0E\u4F60\u7684";
      let bool = 0;
      if (get.attitude(trigger.player, player) <= 0) {
        let effect = get.effect(trigger.player, { name: "guohe" }, player, trigger.player) + get.effect(trigger.target, { name: "guohe" }, player, trigger.player);
        if (get.tag(trigger.card, "damage")) {
          effect += get.effect(trigger.target, trigger.card, trigger.player, trigger.player);
        }
        bool = effect > 0;
      }
      const next = trigger.player.chooseBool({
        prompt: `\u662F\u5426\u5BF9${get.translation(trigger.target)}\u53D1\u52A8\u3010\u950B\u52BF\u3011\uFF1F`,
        prompt2: `${action}\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4${get.translation(trigger.card)}\u7684\u4F24\u5BB3+1`,
        ai: () => get.event().bool
      }).set("bool", bool);
      if (player === next.player) {
        next.setHiddenSkill("mffengshi");
      }
      const result = await next.forResult();
      if (!result.bool) {
        return;
      }
      if (player === source) {
        player.logSkill("mffengshi", target);
      } else {
        player.logSkill("mffengshi");
        source.line(player, "green");
      }
      if (get.tag(trigger.card, "damage")) {
        trigger.getParent().baseDamage++;
      }
      await player.chooseToDiscard({
        position: "he",
        forced: true
      });
      if (target.countDiscardableCards(player, "he") > 0) {
        await player.discardPlayerCard({
          target,
          position: "he",
          forced: true
        });
      }
    }
  }
};
const translates = {
  star_zhugejin: "\u661F\u8BF8\u845B\u747E",
  star_zhugejin_prefix: "\u661F",
  starzunjian: "\u5C0A\u8C0F",
  starzunjian_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u79CD\u82B1\u8272\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u79CD\u82B1\u8272\u7684\u6240\u6709\u624B\u724C\u5E76\u4EE4\u4E00\u540D\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u624B\u724C\u4E2D\u7F3A\u5C11\u7684\u82B1\u8272\u6570\uFF09\uFF0C\u7136\u540E\u82E5\u5176\u624B\u724C\u6570\u4E3A\u5168\u573A\u552F\u4E00\u6700\u591A\uFF0C\u5176\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u81F3\u591A\u4E24\u5F20\u624B\u724C\uFF1B\u82E5\u5176\u4F53\u529B\u503C\u5168\u573A\u552F\u4E00\u6700\u5C11\uFF0C\u4F60\u53EF\u4EE4\u5176\u56DE\u590D\u4E00\u70B9\u4F53\u529B\u3002",
  starhongya: "\u5F18\u96C5",
  starhongya_info: "\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u6BD4\u5176\u4F7F\u7528\u7684\u724C\u70B9\u6570\u66F4\u5927\u7684\u624B\u724C\u4EE4\u5176\u4F7F\u7528\u7684\u724C\u5BF9\u4F60\u65E0\u6548\uFF1B\u82E5\u4F60\u91CD\u94F8\u7684\u724C\u70B9\u6570\u4E3A\u4F60\u624B\u724C\u4E2D\u70B9\u6570\u6700\u5927\u7684\u724C\uFF0C\u5219\u4F60\u989D\u5916\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u624B\u724C\u4E2D\u7F3A\u5C11\u7684\u82B1\u8272\u6570\uFF09\u3002",
  lijue: "\u674E\u5095",
  zhangji: "\u5F20\u6D4E",
  fanchou: "\u6A0A\u7A20",
  guosi: "\u90ED\u6C5C",
  lvkai: "\u5415\u51EF",
  zhanggong: "\u5F20\u606D",
  weiwenzhugezhi: "\u536B\u6E29\u8BF8\u845B\u76F4",
  sp_liuqi: "\u5218\u7426",
  xf_tangzi: "\u5510\u54A8",
  gz_xf_huangquan: "\u9EC4\u6743",
  xf_huangquan: "OL\u9EC4\u6743",
  xf_huangquan_prefix: "OL",
  gz_xf_sufei: "\u82CF\u98DE",
  xf_sufei: "OL\u82CF\u98DE",
  xf_sufei_prefix: "OL",
  xinfu_langxi: "\u72FC\u88AD",
  xinfu_langxi_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u4F53\u529B\u5C0F\u4E8E\u6216\u7B49\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62100\uFF5E2\u70B9\u968F\u673A\u4F24\u5BB3\u3002",
  xinfu_yisuan: "\u4EA6\u7B97",
  xinfu_yisuan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7684\u9526\u56CA\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97\u6B64\u724C\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\u3002",
  xinfu_xingluan: "\u5174\u4E71",
  xinfu_xingluan_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7684\u4EC5\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\u3002",
  xinfu_lveming: "\u63A0\u547D",
  xinfu_lveming_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u88C5\u5907\u533A\u88C5\u5907\u6BD4\u4F60\u5C11\u7684\u89D2\u8272\uFF0C\u4EE4\u5176\u9009\u62E9\u4E00\u4E2A\u70B9\u6570\uFF0C\u7136\u540E\u4F60\u8FDB\u884C\u5224\u5B9A\uFF1A<br>\u82E5\u70B9\u6570\u76F8\u540C\uFF0C\u4F60\u5BF9\u5176\u9020\u62102\u70B9\u4F24\u5BB3\uFF1B<br>\u82E5\u70B9\u6570\u4E0D\u540C\uFF0C\u5219\u4F60\u968F\u673A\u83B7\u5F97\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002",
  xinfu_tunjun: "\u5C6F\u519B",
  xinfu_tunjun_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4EE4\u5176\u968F\u673A\u4F7F\u7528\u724C\u5806\u4E2D\u7684X\u5F20\u88C5\u5907\u724C\uFF08X\u4E3A\u4F60\u53D1\u52A8\u8FC7\u201C\u63A0\u547D\u201D\u7684\u6B21\u6570\uFF09\u3002",
  xinfu_tanbei: "\u8D2A\u72C8",
  xinfu_tanbei_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u4F60\u968F\u673A\u83B7\u5F97\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u5185\u4F60\u4E0D\u80FD\u5BF9\u5176\u4F7F\u7528\u724C\u30022.\u4EE4\u4F60\u6B64\u56DE\u5408\u5185\u5BF9\u5176\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570\u4E0E\u8DDD\u79BB\u9650\u5236\u3002",
  xinfu_sidao: "\u4F3A\u76D7",
  xinfu_sidaox: "\u4F3A\u76D7",
  xinfu_sidao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDE\u7EED\u4F7F\u7528\u4E24\u5F20\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u3010\u987A\u624B\u7275\u7F8A\u3011\u5BF9\u5176\u4F7F\u7528\u3002",
  tanbei_effect1: "\u8D2A\u72C8",
  tanbei_effect1_info: "",
  tanbei_effect2: "\u8D2A\u72C8",
  tanbei_effect2_info: "",
  xinfu_tunan: "\u56FE\u5357",
  xinfu_tunan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u89C2\u770B\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F7F\u7528\u6B64\u724C\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\uFF1B2.\u5C06\u6B64\u724C\u5F53\u666E\u901A\u3010\u6740\u3011\u4F7F\u7528\u3002",
  xinfu_bijing: "\u95ED\u5883",
  xinfu_bijing_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591A\u4E24\u5F20\u624B\u724C\u5E76\u6807\u8BB0\u4E3A\u201C\u95ED\u5883\u201D\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A1.\u5176\u4ED6\u89D2\u8272\u7684\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u4E8E\u672C\u56DE\u5408\u5185\u5931\u53BB\u8FC7\u201C\u95ED\u5883\u201D\uFF0C\u5176\u5F03\u7F6E\u4E24\u5F20\u724C\uFF1B2.\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u91CD\u94F8\u6240\u6709\u201C\u95ED\u5883\u201D\u724C\u3002",
  xinfu_zhenxing: "\u9547\u884C",
  xinfu_zhenxing_info: "\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\u6216\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684\u81F3\u591A\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5176\u4E2D\u4E0E\u5176\u4F59\u724C\u82B1\u8272\u5747\u4E0D\u76F8\u540C\u7684\u4E00\u5F20\u724C\u3002",
  xinfu_qianxin: "\u9063\u4FE1",
  xinfu_qianxin_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u724C\u5806\u4E2D\u6CA1\u6709\u201C\u4FE1\u201D\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\u5E76\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u653E\u7F6E\u4E8E\u724C\u5806\u4E2DX\u500D\u6570\u7684\u4F4D\u7F6E\uFF08X\u4E3A\u5B58\u6D3B\u4EBA\u6570\uFF09\uFF0C\u79F0\u4E3A\u201C\u4FE1\u201D\u3002\u8BE5\u89D2\u8272\u7684\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u624B\u724C\u533A\u5185\u6709\u4E8E\u672C\u56DE\u5408\u5185\u83B7\u5F97\u8FC7\u7684\u201C\u4FE1\u201D\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A\u4EE4\u4F60\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20\uFF1B\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-2\u3002",
  qianxin_effect: "\u9063\u4FE1",
  qianxin_effect_info: "",
  xinfu_qianxin2: "\u9063\u4FE1",
  xinfu_qianxin2_info: "",
  xinfu_fuhai: "\u6D6E\u6D77",
  xinfu_fuhai_info: "\u51FA\u724C\u9636\u6BB5\u5BF9\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\u5E76\u9009\u62E9\u4E0A\u5BB6\u6216\u4E0B\u5BB6\uFF0C\u8BE5\u89D2\u8272\u5C55\u793A\u4E00\u5F20\u624B\u724C\u3002\u82E5\u4F60\u5C55\u793A\u7684\u724C\u70B9\u6570\u5927\u4E8E\u7B49\u4E8E\u5176\u5C55\u793A\u7684\u724C\u70B9\u6570\uFF0C\u4F60\u5F03\u7F6E\u4F60\u5C55\u793A\u7684\u724C\uFF0C\u7136\u540E\u7EE7\u7EED\u5BF9\u5176\u4E0A\u5BB6\u6216\u4E0B\u5BB6\u91CD\u590D\u6B64\u6D41\u7A0B\uFF1B\u82E5\u4F60\u5C55\u793A\u7684\u724C\u70B9\u6570\u5C0F\u4E8E\u8BE5\u5C55\u793A\u89D2\u8272\u724C\u7684\u70B9\u6570\uFF0C\u5219\u8BE5\u89D2\u8272\u5F03\u7F6E\u5176\u5C55\u793A\u7684\u724C\uFF0C\u7136\u540E\u4F60\u4E0E\u5176\u5404\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u6B64\u56DE\u5408\u5185\u53D1\u52A8\u6B64\u6280\u80FD\u9009\u62E9\u7684\u89D2\u8272\u6570\uFF09\uFF0C\u4E14\u4F60\u6B64\u9636\u6BB5\u5185\u3016\u6D6E\u6D77\u3017\u5931\u6548\u3002",
  fuhai_clear: "\u6D6E\u6D77",
  fuhai_clear_info: "",
  xz_xunxun: "\u6042\u6042",
  xz_xunxun_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u5176\u4E2D\u7684\u4E24\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u5E76\u5C06\u5176\u4F59\u7684\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u5E95\u3002",
  xinfu_xingzhao: "\u5174\u68F9",
  xinfu_xingzhao_info: "\u9501\u5B9A\u6280\u3002\u82E5\u573A\u4E0A\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u6570\uFF1A\u22651\uFF0C\u4F60\u89C6\u4E3A\u62E5\u6709\u6280\u80FD\u3016\u6042\u6042\u3017\uFF1BX\u22652\uFF0C\u6709\u88C5\u5907\u724C\u8FDB\u5165\u6216\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1BX\u22653\uFF0C\u5224\u5B9A\u9636\u6BB5\u6216\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u8DF3\u8FC7\u6B64\u9636\u6BB5\uFF1B\u4E3A0\u6216\u22654\uFF0C\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  xinfu_xingzhao2: "\u5174\u68F9",
  xinfu_xingzhao2_info: "",
  xinfu_xingzhao3: "\u5174\u68F9",
  xinfu_dianhu: "\u70B9\u864E",
  xinfu_dianhu_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u5F53\u5176\u53D7\u5230\u6765\u81EA\u4F60\u7684\u4F24\u5BB3\u540E\u6216\u56DE\u590D\u4F53\u529B\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  xinfu_dianhu2: "\u70B9\u864E",
  xinfu_dianhu2_info: "",
  xinfu_jianji: "\u8C0F\u8BA1",
  xinfu_jianji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u8BE5\u89D2\u8272\u53EF\u4EE5\u4F7F\u7528\u6B64\u724C\u3002",
  xinfu_lianpian: "\u8054\u7FE9",
  xinfu_lianpian_info: "\u6BCF\u56DE\u5408\u9650\u4E09\u6B21\u3002\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5BF9\u4E00\u540D\u89D2\u8272\u8FDE\u7EED\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u5C06\u6B64\u724C\u4EA4\u7ED9\u8BE5\u89D2\u8272\u3002",
  spwenji: "\u95EE\u8BA1",
  spwenji_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002\u4F60\u4E8E\u672C\u56DE\u5408\u5185\u4F7F\u7528\u4E0E\u8BE5\u724C\u540D\u79F0\u76F8\u540C\u7684\u724C\u65F6\u4E0D\u80FD\u88AB\u5176\u4ED6\u89D2\u8272\u54CD\u5E94\u3002",
  rewenji: "\u95EE\u8BA1",
  rewenji_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002\u4F60\u4E8E\u672C\u56DE\u5408\u5185\u4F7F\u7528\u4E0E\u8BE5\u724C\u7C7B\u578B\u76F8\u540C\u7684\u724C\u65F6\u4E0D\u80FD\u88AB\u5176\u4ED6\u89D2\u8272\u54CD\u5E94\u3002",
  sptunjiang: "\u5C6F\u6C5F",
  sptunjiang_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672A\u4E8E\u672C\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u724C\u6307\u5B9A\u8FC7\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\uFF0C\u5219\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF08X\u4E3A\u5168\u573A\u52BF\u529B\u6570\uFF09\u3002",
  zongkui: "\u7EB5\u5080",
  zongkui_mark: "\u7EB5\u5080",
  zongkui_mark_bg: "\u5080",
  zongkui_info: "\u56DE\u5408\u5F00\u59CB\u524D\uFF0C\u4F60\u53EF\u4EE5\u6307\u5B9A\u4E00\u540D\u672A\u62E5\u6709\u201C\u5080\u201D\u6807\u8BB0\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u83B7\u5F97\u4E00\u679A\u201C\u5080\u201D\u6807\u8BB0\u3002\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u6307\u5B9A\u4E00\u540D\u4F53\u529B\u503C\u6700\u5C11\u4E14\u6CA1\u6709\u201C\u5080\u201D\u6807\u8BB0\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u83B7\u5F97\u4E00\u679A\u201C\u5080\u201D\u6807\u8BB0\u3002",
  guju: "\u9AA8\u75BD",
  guju_info: "\u9501\u5B9A\u6280\uFF0C\u62E5\u6709\u201C\u5080\u201D\u6807\u8BB0\u7684\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  baijia: "\u62DC\u5047",
  baijia_info: "\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u56E0\u3016\u9AA8\u75BD\u3017\u5F97\u5230\u7684\u724C\u4E0D\u5C11\u4E8E\u4E03\u5F20\uFF0C\u5219\u4F60\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4EE4\u6240\u6709\u672A\u62E5\u6709\u201C\u5080\u201D\u6807\u8BB0\u7684\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u201C\u5080\u201D\u6807\u8BB0\uFF0C\u6700\u540E\u5931\u53BB\u6280\u80FD\u3016\u9AA8\u75BD\u3017\uFF0C\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u8695\u98DF\u3017\u3002",
  bmcanshi: "\u8695\u98DF",
  bmcanshi_info: "\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u4F60\u4E3A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u82E5\u5176\u6709\u201C\u5080\u201D\u6807\u8BB0\uFF0C\u4F60\u53EF\u4EE5\u53D6\u6D88\u4E4B\uFF0C\u7136\u540E\u5176\u5931\u53BB\u201C\u5080\u201D\u6807\u8BB0\uFF1B\u4F60\u4F7F\u7528\u724C\u4EC5\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4EFB\u610F\u540D\u5E26\u6709\u201C\u5080\u201D\u6807\u8BB0\u7684\u89D2\u8272\u4E3A\u76EE\u6807\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\uFF0C\u7136\u540E\u8FD9\u4E9B\u89D2\u8272\u5931\u53BB\u201C\u5080\u201D\u6807\u8BB0\u3002",
  xinpi: "\u8F9B\u6BD7",
  lisu: "\u674E\u8083",
  zhangwen: "\u5F20\u6E29",
  xushao: "\u8BB8\u52AD",
  mangyachang: "\u5FD9\u7259\u957F",
  xugong: "\u8BB8\u8D21",
  zhangchangpu: "\u5F20\u660C\u84B2",
  pingjian: "\u8BC4\u8350",
  pingjian_use: "\u8BC4\u8350",
  pingjian_info: "\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6/\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E/\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u7CFB\u7EDF\u968F\u673A\u68C0\u7D22\u51FA\u4E09\u5F20\u62E5\u6709\u53D1\u52A8\u65F6\u673A\u4E3A\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6/\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E/\u51FA\u724C\u9636\u6BB5\u7684\u6280\u80FD\u7684\u6B66\u5C06\u724C\u3002\u7136\u540E\u4F60\u53EF\u4EE5\u9009\u62E9\u5C1D\u8BD5\u53D1\u52A8\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD\u3002\u6BCF\u4E2A\u6280\u80FD\u6BCF\u5C40\u6E38\u620F\u53EA\u80FD\u9009\u62E9\u4E00\u6B21\u3002",
  songshu: "\u9882\u8700",
  songshu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u548C\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E24\u5F20\u724C\uFF0C\u4E14\u4F60\u672C\u9636\u6BB5\u5185\u4E0D\u80FD\u518D\u53D1\u52A8\u3016\u9882\u8700\u3017\u3002",
  sibian: "\u601D\u8FA9",
  sibian_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u653E\u5F03\u6478\u724C\uFF0C\u6539\u4E3A\u4EAE\u51FA\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u4E2D\u6240\u6709\u70B9\u6570\u6700\u5927\u4E0E\u70B9\u6570\u6700\u5C0F\u7684\u724C\uFF0C\u4E14\u53EF\u4EE5\u5C06\u5269\u4F59\u7684\u724C\u4EA4\u7ED9\u624B\u724C\u6570\u6700\u5C11\u7684\u89D2\u8272\u3002",
  lslixun: "\u5229\u718F",
  lslixun_fate: "\u5229\u718F",
  lslixun_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u83B7\u5F97\u7B49\u540C\u4E8E\u4F24\u5BB3\u503C\u7684\u201C\u73E0\u201D\u6807\u8BB0\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u70B9\u6570\u5C0F\u4E8E\u201C\u73E0\u201D\u7684\u6570\u91CF\uFF0C\u4F60\u5F03\u7F6E\u7B49\u540C\u4E8E\u201C\u73E0\u201D\u6570\u91CF\u7684\u624B\u724C\uFF08\u82E5\u5F03\u724C\u7684\u724C\u6570\u4E0D\u591F\uFF0C\u5219\u5931\u53BB\u5269\u4F59\u6570\u91CF\u7684\u4F53\u529B\u503C\uFF09\u3002",
  lskuizhu: "\u9988\u73E0",
  lskuizhu_info: "\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u591A\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5C06\u624B\u724C\u6478\u81F3\u4E0E\u8BE5\u89D2\u8272\u76F8\u540C\uFF08\u6700\u591A\u6478\u81F3\u4E94\u5F20\uFF09\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u89C2\u770B\u4F60\u7684\u624B\u724C\uFF0C\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\u5E76\u4ECE\u89C2\u770B\u7684\u724C\u4E2D\u83B7\u5F97\u7B49\u91CF\u7684\u724C\u3002\u82E5\u5176\u5F97\u5230\u7684\u724C\u5927\u4E8E\u4E00\u5F20\uFF0C\u5219\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u79FB\u53BB\u4E00\u4E2A\u201C\u73E0\u201D\uFF1B\u6216\u4EE4\u5176\u5BF9\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  xpchijie: "\u6301\u8282",
  xpchijie_info: "\u6BCF\u56DE\u5408\u6BCF\u9879\u5404\u9650\u4E00\u6B21\u30021.\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u724C\u5BF9\u4F60\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6B64\u724C\u5BF9\u6240\u6709\u540E\u7EED\u76EE\u6807\u65E0\u6548\u30022.\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u65F6\uFF0C\u82E5\u4F60\u662F\u6B64\u724C\u7684\u76EE\u6807\u4E4B\u4E00\u4E14\u6B64\u724C\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u4EE5\u83B7\u5F97\u6B64\u724C\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\u3002",
  xpchijie2: "\u6301\u8282",
  yinju: "\u5F15\u88FE",
  yinju_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF1A1.\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF1B2.\u5F53\u4F60\u5373\u5C06\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u5176\u56DE\u590D\u7B49\u91CF\u7684\u4F53\u529B\u3002",
  yinju2: "\u5F15\u88FE",
  spjiedao: "\u622A\u5200",
  spjiedao_info: "\u5F53\u4F60\u6BCF\u56DE\u5408\u7B2C\u4E00\u6B21\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE4\u6B64\u4F24\u5BB3\u81F3\u591A+X\uFF08X\u4E3A\u4F60\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002\u7136\u540E\u82E5\u53D7\u5230\u6B64\u4F24\u5BB3\u7684\u89D2\u8272\u6CA1\u6709\u6B7B\u4EA1\uFF0C\u4F60\u5F03\u7F6E\u7B49\u540C\u4E8E\u6B64\u4F24\u5BB3\u52A0\u503C\u7684\u724C\u3002",
  biaozhao: "\u8868\u53EC",
  biaozhao_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u8868\u201D\u3002\u5F53\u6709\u4E00\u5F20\u4E0E\u201C\u8868\u201D\u82B1\u8272\u70B9\u6570\u5747\u76F8\u540C\u7684\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u5C06\u201C\u8868\u201D\u7F6E\u5165\u5F03\u724C\u5806\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u82E5\u6B64\u724C\u662F\u5176\u4ED6\u89D2\u8272\u56E0\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\u7684\uFF0C\u5219\u6539\u4E3A\u8BE5\u89D2\u8272\u83B7\u5F97\u201C\u8868\u201D\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u6709\u201C\u8868\u201D\uFF0C\u5219\u4F60\u5C06\u201C\u8868\u201D\u7F6E\u5165\u5F03\u724C\u5806\u3002\u7136\u540E\u4F60\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u8BE5\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u4E14\u5C06\u624B\u724C\u6478\u81F3\u4E0E\u5168\u573A\u624B\u724C\u6570\u6700\u591A\u7684\u4EBA\u76F8\u540C\uFF08\u6700\u591A\u6478\u4E94\u5F20\uFF09\u3002",
  biaozhao2: "\u8868\u53EC",
  biaozhao2_info: "",
  biaozhao3: "\u8868\u53EC",
  biaozhao3_info: "",
  yechou: "\u4E1A\u4EC7",
  yechou_info: "\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5DF2\u635F\u5931\u4F53\u529B\u503C\u5927\u4E8E1\u7684\u89D2\u8272\u3002\u76F4\u5230\u5176\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u524D\uFF0C\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u8BE5\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  yechou2: "\u4E1A\u4EC7",
  yechou2_info: "",
  yanjiao: "\u4E25\u6559",
  yanjiao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u4ECE\u724C\u5806\u9876\u4EAE\u51FA\u56DB\u5F20\u724C\u3002\u8BE5\u89D2\u8272\u5C06\u8FD9\u4E9B\u724C\u5206\u6210\u70B9\u6570\u4E4B\u548C\u76F8\u7B49\u7684\u4E24\u7EC4\uFF0C\u4F60\u4E0E\u5176\u5404\u83B7\u5F97\u5176\u4E2D\u4E00\u7EC4\uFF0C\u7136\u540E\u5C06\u5269\u4F59\u672A\u5206\u7EC4\u7684\u724C\u7F6E\u5165\u5F03\u724C\u5806\u3002\u82E5\u672A\u5206\u7EC4\u7684\u724C\u8D85\u8FC7\u4E00\u5F20\uFF0C\u5219\u4F60\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-1\u3002",
  yanjiao2: "\u4E25\u6559",
  yanjiao2_info: "",
  xingshen: "\u7701\u8EAB",
  xingshen_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u4E14\u4E0B\u4E00\u6B21\u53D1\u52A8\u3016\u4E25\u6559\u3017\u4EAE\u51FA\u7684\u724C\u6570+1\u3002\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u5C11\uFF0C\u5219\u6539\u4E3A\u6478\u4E24\u5F20\u724C\uFF1B\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C11\uFF0C\u5219\u3016\u4E25\u6559\u3017\u4EAE\u51FA\u7684\u724C\u6570\u6539\u4E3A+2\uFF08\u52A0\u503C\u603B\u6570\u4E0D\u80FD\u8D85\u8FC74\uFF09\u3002",
  sp_zhanghe: "SP\u5F20\u90C3",
  sp_zhanghe_prefix: "SP",
  yuanlve: "\u8FDC\u7565",
  yuanlve_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u975E\u88C5\u5907\u724C\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u53EF\u4EE5\u4F7F\u7528\u8BE5\u724C\u5E76\u4EE4\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  xunchen: "OL\u8340\u8C0C",
  xunchen_prefix: "OL",
  fenglve: "\u950B\u7565",
  fenglve2: "\u950B\u7565",
  fenglve_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u89D2\u8272\u62FC\u70B9\uFF0C\u82E5\u4F60\u8D62\uFF0C\u8BE5\u89D2\u8272\u5C06\u5176\u533A\u57DF\u5185\u7684\u5404\u4E00\u5F20\u724C\u4EA4\u7ED9\u4F60\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\u3002\u5F53\u4F60\u7684\u5355\u4EBA\u62FC\u70B9\u7ED3\u7B97\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5BF9\u65B9\u83B7\u5F97\u4F60\u62FC\u70B9\u7684\u724C\u3002",
  mouzhi: "\u8C0B\u8BC6",
  mouzhi2: "\u8C0B\u8BC6",
  mouzhi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u5F53\u5176\u4E8E\u5176\u4E0B\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u5185\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u662F\u6B64\u9636\u6BB5\u5176\u7B2C\u4E00\u6B21\u5BF9\u8BE5\u89D2\u8272\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  sp_shenpei: "SP\u5BA1\u914D",
  sp_shenpei_prefix: "SP",
  gangzhi: "\u521A\u76F4",
  gangzhi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u5373\u5C06\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u6216\u5373\u5C06\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u6539\u4E3A\u53D7\u5230\u4F24\u5BB3\u7684\u89D2\u8272\u5931\u53BB\u7B49\u91CF\u7684\u4F53\u529B\u3002",
  beizhan: "\u5907\u6218",
  beizhan2: "\u5907\u6218",
  beizhan_info: "\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF08\u81F3\u591A\u4E3A5\uFF09\u3002\u5176\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u5219\u5176\u6B64\u56DE\u5408\u5185\u4F7F\u7528\u7684\u724C\u4E0D\u80FD\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u3002",
  gaolan: "OL\u9AD8\u89C8",
  gaolan_prefix: "OL",
  xiying: "\u88AD\u8425",
  xiying2: "\u88AD\u8425",
  xiying_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u975E\u57FA\u672C\u624B\u724C\uFF0C\u7136\u540E\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4E00\u9879\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C\uFF1B\u4E14\u4F60\u672C\u56DE\u5408\u5185\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u4E8E\u672C\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u5185\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u4F24\u5BB3\u6027\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u3002",
  lvkuanglvxiang: "OL\u5415\u65F7\u5415\u7FD4",
  lvkuanglvxiang_prefix: "OL",
  liehou: "\u5217\u4FAF",
  liehou_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u653B\u51FB\u8303\u56F4\u5185\u7684\u53E6\u4E00\u540D\u89D2\u8272\u3002",
  qigong: "\u9F50\u653B",
  qigong_info: "\u5F53\u4F60\u4F7F\u7528\u7684\u4EC5\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u7684\u3010\u6740\u3011\u88AB\u3010\u95EA\u3011\u62B5\u6D88\u4E4B\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u518D\u5BF9\u76EE\u6807\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u4E0D\u53EF\u88AB\u54CD\u5E94\uFF09\u3002",
  chunyuqiong: "\u6DF3\u4E8E\u743C",
  sushou: "\u5BBF\u5B88",
  sushou_info: "\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478X+1\u5F20\u724C\uFF08X\u4E3A\u201C\u7CAE\u201D\u6570\uFF09\uFF0C\u7136\u540E\u53EF\u4EE5\u4EA4\u7ED9\u4EFB\u610F\u540D\u53CB\u65B9\u89D2\u8272\u5404\u4E00\u5F20\u724C\u3002",
  cangchu: "\u4ED3\u50A8",
  cangchu_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F973\u679A\u201C\u7CAE\u201D\u6807\u8BB0\uFF0C\u5F53\u4F60\u53D7\u52301\u70B9\u706B\u7130\u4F24\u5BB3\u540E\uFF0C\u4F60\u5931\u53BB\u4E00\u679A\u201C\u7CAE\u201D\u6807\u8BB0\u3002",
  liangying: "\u7CAE\u8425",
  liangying_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u6709\u201C\u7CAE\u201D\u6807\u8BB0\uFF0C\u5219\u53CB\u65B9\u89D2\u8272\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570+1\uFF1B\u5F53\u4F60\u5931\u53BB\u6240\u6709\u201C\u7CAE\u201D\u6807\u8BB0\u540E\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u4EE4\u654C\u65B9\u89D2\u8272\u5404\u6478\u4E24\u5F20\u724C\u3002",
  sp_xuyou: "SP\u8BB8\u6538",
  sp_xuyou_prefix: "SP",
  spshicai: "\u6043\u624D",
  spshicai2: "\u6043\u624D",
  spshicai_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u5BF9\u4F60\u53EF\u89C1\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\uFF0C\u4E14\u4E0D\u80FD\u518D\u53D1\u52A8\u3016\u6043\u624D\u3017\u76F4\u5230\u6B64\u724C\u79BB\u5F00\u4F60\u7684\u624B\u724C\u533A\u3002",
  spfushi: "\u9644\u52BF",
  spfushi_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u5DF1\u65B9\u5B58\u6D3B\u89D2\u8272\u6570\uFF1A\u5927\u4E8E\u654C\u65B9\uFF0C\u4F60\u89C6\u4E3A\u62E5\u6709\u3016\u62E9\u4E3B\u3017\uFF1B\u5C0F\u4E8E\u654C\u65B9\uFF0C\u4F60\u89C6\u4E3A\u62E5\u6709\u3016\u901E\u529F\u3017\u3002",
  zezhu: "\u62E9\u4E3B",
  zezhu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u53CC\u65B9\u4E3B\u5E05\u7684\u5404\u4E00\u5F20\u724C\uFF08\u82E5\u65E0\u724C\u5219\u6539\u4E3A\u4F60\u6478\u4E00\u5F20\u724C\uFF09\uFF0C\u7136\u540E\u4EA4\u7ED9\u53CC\u65B9\u4E3B\u5E05\u5404\u4E00\u5F20\u724C\u3002",
  chenggong: "\u901E\u529F",
  chenggong_info: "\u5F53\u6709\u89D2\u8272\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u82E5\u6B64\u724C\u5BF9\u76EE\u6807\u6570\u5927\u4E8E1\uFF0C\u5219\u4F60\u53EF\u4EE4\u4F7F\u7528\u8005\u6478\u4E00\u5F20\u724C\u3002",
  sp_zhangliao: "SP\u5F20\u8FBD",
  sp_zhangliao_prefix: "SP",
  //这仨技能给SP仲村由理毫无违和感好吗！！！
  mubing: "\u52DF\u5175",
  mubing_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E09\u5F20\u724C\u3002\u4F60\u53EF\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u5E76\u53EF\u83B7\u5F97\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E0D\u5927\u4E8E\u4F60\u5F03\u7F6E\u7684\u724C\u70B9\u6570\u4E4B\u548C\u7684\u724C\u3002",
  ziqu: "\u8D44\u53D6",
  ziqu_info: "\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u7136\u540E\u5176\u5C06\u5176\u70B9\u6570\u6700\u5927\u7684\u724C\u4EA4\u7ED9\u4F60\u3002",
  diaoling: "\u8C03\u4EE4",
  diaoling_info: "\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF2\u56E0\u3016\u52DF\u5175\u3017\u83B7\u5F97\u4E86\u516D\u5F20\u6216\u66F4\u591A\u7684\u3010\u6740\u3011\u6216\u6B66\u5668\u724C\u6216\u4F24\u5BB3\u9526\u56CA\u724C\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4FEE\u6539\u3016\u52DF\u5175\u3017\u3002",
  mubing_rewrite: "\u52DF\u5175\xB7\u6539",
  mubing_rewrite_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\u3002\u4F60\u53EF\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u5E76\u53EF\u83B7\u5F97\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E0D\u5927\u4E8E\u4F60\u5F03\u7F6E\u7684\u724C\u70B9\u6570\u4E4B\u548C\u7684\u724C\u3002\u7136\u540E\u4F60\u53EF\u5C06\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u4EE5\u4EFB\u610F\u65B9\u5F0F\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u3002",
  caobuxing: "\u66F9\u4E0D\u5174",
  moying: "\u58A8\u5F71",
  moying_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4E0D\u56E0\u4F7F\u7528\u800C\u5931\u53BB\u5355\u4E00\u4E00\u5F20\u9526\u56CA\u724C\u6216\u88C5\u5907\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u4E2A\u82B1\u8272\u548C\u4E0E\u6B64\u724C\u70B9\u6570\u5DEE\u7EDD\u5BF9\u503C\u4E0D\u8D85\u8FC72\u7684\u70B9\u6570\uFF0C\u7136\u540E\u83B7\u5F97\u724C\u5806\u4E2D\u6240\u6709\u4E0E\u6B64\u724C\u82B1\u8272\u70B9\u6570\u76F8\u540C\u7684\u724C\u3002",
  juanhui: "\u7EE2\u7ED8",
  juanhui2: "\u7EE2\u7ED8",
  juanhui2_backup: "\u7EE2\u7ED8",
  juanhui_info: '\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BB0\u5F55\u8BE5\u89D2\u8272\u4E0B\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u91CC\u4F7F\u7528\u7684\u57FA\u672C\u724C\u548C\u666E\u901A\u9526\u56CA\u724C\uFF08\u6BCF\u79CD\u724C\u540D\u9650\u8BB0\u4E00\u6B21\uFF09\uFF0C\u4F60\u7684\u4E0B\u56DE\u5408\u51FA\u724C\u9636\u6BB5\uFF0C\u53EF\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u8FD9\u4E9B\u724C\u91CC\u7684\u4EFB\u610F\u4E00\u5F20\u724C\u4F7F\u7528\uFF08\u6BCF\u5F20\u9650\u4F7F\u7528\u4E00\u6B21\uFF0C\u4E14\u3010\u6740\u3011\u4E0D\u8BA1\u6B21\u6570\uFF09\u3002\u5F53"\u7EE2\u7ED8"\u7684\u724C\u5168\u90E8\u7528\u5B8C\u65F6\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u5C06\u624B\u724C\u6478\u81F3\u4E09\u5F20\u3002',
  re_maliang: "\u65B0\u6740\u9A6C\u826F",
  re_maliang_prefix: "\u65B0\u6740",
  rexiemu: "\u534F\u7A46",
  rexiemu_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u5168\u573A\u6CA1\u6709\u201C\u534F\u7A46\u201D\u6807\u8BB0\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u201C\u534F\u7A46\u201D\u6807\u8BB0\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002\u4F60\u6216\u8BE5\u89D2\u8272\u5728\u5404\u81EA\u7684\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C\u65F6\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF08\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\u3002",
  heli: "\u8D3A\u52B1",
  heli_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u624B\u724C\u6570\u6BD4\u4F60\u5C11\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u6BCF\u7F3A\u5C11\u4E00\u79CD\u7C7B\u578B\u7684\u724C\uFF0C\u4FBF\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u6B64\u7C7B\u578B\u7684\u724C\u3002",
  zhujun: "\u6731\u5101",
  gongjian: "\u653B\u575A",
  gongjian_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u6709\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u7684\u76EE\u6807\u548C\u672C\u5C40\u6E38\u620F\u5185\u88AB\u4F7F\u7528\u7684\u4E0A\u4E00\u5F20\u3010\u6740\u3011\u7684\u76EE\u6807\u7684\u4EA4\u96C6A\u4E0D\u4E3A\u7A7A\uFF0C\u5219\u4F60\u53EF\u4EE5\u4F9D\u6B21\u5F03\u7F6EA\u4E2D\u6240\u6709\u89D2\u8272\u7684\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u6240\u6709\u3010\u6740\u3011\u3002",
  kuimang: "\u6E83\u87D2",
  kuimang_info: "\u9501\u5B9A\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u82E5\u4F60\u5BF9\u5176\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  liuhong: "\u5218\u5B8F",
  yujue: "\u9B3B\u7235",
  yujue_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5E9F\u9664\u4E00\u4E2A\u88C5\u5907\u680F\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\u3002\u5176\u83B7\u5F97${get.poptip("zhihu")}\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002`,
  zhihu: "\u6267\u7B0F",
  zhihu_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\uFF0C\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  tuxing: "\u56FE\u5174",
  tuxing_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u5E9F\u9664\u4E00\u4E2A\u88C5\u5907\u680F\u65F6\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u7136\u540E\u82E5\u4F60\u6240\u6709\u7684\u88C5\u5907\u680F\u5747\u5DF2\u88AB\u5E9F\u9664\uFF0C\u5219\u4F60\u51CF4\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4E14\u672C\u5C40\u6E38\u620F\u5185\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  re_hejin: "\u65B0\u6740\u4F55\u8FDB",
  re_hejin_prefix: "\u65B0\u6740",
  xin_baosanniang: "\u65B0\u6740\u9C8D\u4E09\u5A18",
  xin_baosanniang_prefix: "\u65B0\u6740",
  decadexushen: "\u8BB8\u8EAB",
  decadexushen2: "\u8BB8\u8EAB",
  decadexushen_info: `\u9650\u5B9A\u6280\uFF0C\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u540E\uFF0C\u4F60\u53EF\u4EE5\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u83B7\u5F97\u6280\u80FD${get.poptip("decadezhennan")}\uFF0C\u7136\u540E\u5982\u679C\u4F60\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u4E14${get.poptip({
    id: "character_dc_guansuo",
    name: "\u5173\u7D22",
    type: "character",
    dialog: "characterDialog"
  })}\u4E0D\u5728\u573A\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u662F\u5426\u7528${get.poptip("character_dc_guansuo")}\u4EE3\u66FF\u5176\u6B66\u5C06\u5E76\u4EE4\u5176\u6478\u4E09\u5F20\u724C\u3002`,
  decadezhennan: "\u9547\u5357",
  decadezhennan_info: "\u5F53\u6709\u89D2\u8272\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u82E5\u6B64\u724C\u76EE\u6807\u6570\u5927\u4E8E1\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  ol_dingyuan: "\u4E01\u539F",
  cixiao: "\u6148\u5B5D",
  cixiao_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u573A\u4E0A\u6CA1\u6709\u201C\u4E49\u5B50\u201D\u6807\u8BB0\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u4E00\u4E2A\u201C\u4E49\u5B50\u201D\u6807\u8BB0\uFF1B\u82E5\u573A\u4E0A\u6709\u201C\u4E49\u5B50\u201D\u6807\u8BB0\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u79FB\u52A8\u201C\u4E49\u5B50\u201D\u6807\u8BB0\u3002\u62E5\u6709\u201C\u4E49\u5B50\u201D\u6807\u8BB0\u7684\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u201C\u53DB\u5F11\u201D\u3002",
  panshi: "\u53DB\u5F11",
  panshi_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u4EA4\u7ED9\u6709\u201C\u6148\u5B5D\u201D\u6280\u80FD\u7684\u89D2\u8272\u4E00\u5F20\u624B\u724C\uFF1B\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u56E0\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u5176\u62E5\u6709\u6280\u80FD\u201C\u6148\u5B5D\u201D\uFF0C\u5219\u6B64\u4F24\u5BB3+1\uFF0C\u4E14\u4F60\u7ED3\u675F\u51FA\u724C\u9636\u6BB5\u3002",
  xianshuai: "\u5148\u7387",
  xianshuai_info: "\u9501\u5B9A\u6280\uFF0C\u6709\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u6B64\u4F24\u5BB3\u662F\u672C\u8F6E\u7B2C\u4E00\u6B21\u9020\u6210\u4F24\u5BB3\uFF1A\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u82E5\u4F24\u5BB3\u6765\u6E90\u662F\u4F60\uFF0C\u5219\u4F60\u5BF9\u53D7\u4F24\u89D2\u8272\u518D\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  wangrong: "\u738B\u8363",
  minsi: "\u654F\u601D",
  minsi2: "\u654F\u601D",
  minsi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E3A13\u7684\u724C\uFF0C\u7136\u540E\u6478\u4E24\u500D\u6570\u91CF\u7684\u724C\u3002\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u4E2D\uFF0C\u9ED1\u8272\u724C\u672C\u56DE\u5408\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u7EA2\u8272\u724C\u672C\u56DE\u5408\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002",
  jijing: "\u5409\u5883",
  jijing_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u7136\u540E\u82E5\u4F60\u5F03\u7F6E\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E0E\u5224\u5B9A\u7ED3\u679C\u70B9\u6570\u76F8\u540C\u7684\u724C\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  zhuide: "\u8FFD\u5FB7",
  zhuide_info: "\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u56DB\u5F20\u540D\u79F0\u5404\u4E0D\u76F8\u540C\u7684\u57FA\u672C\u724C\u3002",
  decadewuniang: "\u6B66\u5A18",
  decadewuniang_info: "\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5176\u6478\u4E00\u5F20\u724C\u3002\uFF08\u82E5\u4F60\u5DF2\u53D1\u52A8\u8BB8\u8EAB\uFF0C\u5219\u5173\u7D22\u4E5F\u6478\u4E00\u5F20\u724C\uFF09",
  dongxie: "\u8463\u7FD3",
  juntun: "\u519B\u5C6F",
  juntun_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5X\u5927\u4E8E1\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\u3002",
  jiaojie: "\u72E1\u9EE0",
  jiaojie_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u7EA2\u8272\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u4F60\u4F7F\u7528\u9ED1\u8272\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u3002",
  dcjiaoxia: "\u72E1\u9EE0",
  dcjiaoxia_info: "\u2460\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81EA\u5DF1\u7684\u6240\u6709\u624B\u724C\u4E8E\u6B64\u9636\u6BB5\u5747\u89C6\u4E3A\u3010\u6740\u3011\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u4F7F\u7528\u4EE5\u6B64\u6CD5\u8F6C\u5316\u7684\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4F7F\u7528\u6B64\u724C\u5BF9\u5E94\u7684\u539F\u5361\u724C\u3002\u2461\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u5BF9\u4F60\u672C\u9636\u6BB5\u672A\u4F7F\u7528\u8FC7\u3010\u6740\u3011\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u3002",
  dchumei: "\u72D0\u9B45",
  dchumei_info: "\u51FA\u724C\u9636\u6BB5\u5404\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u4F53\u529B\u503C\u4E0D\u5927\u4E8EX\u7684\u89D2\u8272\uFF0C\u4EE4\u5176\uFF1A\u2460\u6478\u4E00\u5F20\u724C\u3002\u2461\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002\u2462\u56DE\u590D1\u70B9\u4F53\u529B\u3002\uFF08X\u4E3A\u4F60\u672C\u9636\u6BB5\u9020\u6210\u7684\u4F24\u5BB3\u6570\uFF09",
  buchen: "\u4E0D\u81E3",
  buchen_info: "\u9690\u533F\u6280\uFF0C\u4F60\u4E8E\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u767B\u573A\u65F6\uFF0C\u53EF\u83B7\u5F97\u5F53\u524D\u56DE\u5408\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
  smyyingshi: "\u9E70\u89C6",
  smyyingshi_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u89C2\u770B\u724C\u5806\u9876\u7684X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\u3002",
  xiongzhi: "\u96C4\u5FD7",
  xiongzhi_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u89C2\u770B\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u5E76\u4F7F\u7528\u4E4B\uFF08\u4F7F\u7528\u3010\u6740\u3011\u6709\u6B21\u6570\u9650\u5236\uFF09\uFF0C\u4E14\u4F60\u91CD\u590D\u6B64\u6D41\u7A0B\u76F4\u5230\u4F60\u65E0\u6CD5\u4F7F\u7528\u89C2\u770B\u7684\u724C\u3002",
  quanbian: "\u6743\u53D8",
  quanbian2: "\u6743\u53D8",
  quanbian_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528/\u6253\u51FA\u624B\u724C\u65F6\uFF0C\u82E5\u6B64\u724C\u6709\u82B1\u8272\u4E14\u4F60\u672C\u56DE\u5408\u5185\u672A\u4F7F\u7528/\u6253\u51FA\u8FC7\u8BE5\u82B1\u8272\u7684\u5176\u4ED6\u624B\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u6478\u4E00\u5F20\u724C\u3002\u2461\u5C06\u724C\u5806\u9876X\u5F20\u724C\u4E2D\u7684\u4E00\u5F20\u7F6E\u4E8E\u724C\u5806\u5E95\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\u3002\u82E5\u4F60\u53D1\u52A8\u6B64\u6280\u80FD\uFF0C\u5219\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u4F7F\u7528\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u624B\u724C\u3002",
  re_hansui: "\u65B0\u6740\u97E9\u9042",
  re_hansui_prefix: "\u65B0\u6740",
  re_quyi: "\u65B0\u6740\u9EB4\u4E49",
  re_quyi_prefix: "\u65B0\u6740",
  refuqi: "\u4F0F\u9A91",
  refuqi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u8DDD\u79BB\u4E3A1\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u724C\u54CD\u5E94\u6B64\u724C\u3002",
  hanfu: "\u97E9\u99A5",
  hfjieying: "\u8282\u5E94",
  hfjieying2: "\u8282\u5E94",
  hfjieying3: "\u8282\u5E94",
  hfjieying_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u8BE5\u89D2\u8272\u4E0B\u56DE\u5408\u4F7F\u7528\u76EE\u6807\u6570\u4E3A1\u7684\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u53EF\u591A\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\uFF0C\u4E14\u5F53\u5176\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u5176\u65E0\u6CD5\u518D\u4F7F\u7528\u724C\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  weipo: "\u5371\u8FEB",
  weipo_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8EX\uFF0C\u5219\u4F60\u5C06\u624B\u724C\u6478\u81F3X\u5F20\uFF0C\u5E76\u8BB0\u5F55\u6478\u724C\u4E8B\u4EF6\u7ED3\u7B97\u540E\u7684\u624B\u724C\u6570Y\u3002\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8EY\uFF0C\u5219\u4F60\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u6B64\u724C\u7684\u4F7F\u7528\u8005\uFF0C\u4E14\u6B64\u6280\u80FD\u5931\u6548\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u4E14\u81F3\u591A\u4E3A5\uFF09",
  zhaozhong: "\u8D75\u5FE0",
  yangzhong: "\u6B83\u4F17",
  yangzhong_info: "\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u53D7\u4F24\u89D2\u8272\u548C\u4F24\u5BB3\u6765\u6E90\u5747\u5B58\u6D3B\uFF0C\u5219\u4F24\u5BB3\u6765\u6E90\u53EF\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u53D7\u4F24\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  huangkong: "\u60F6\u6050",
  huangkong_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u6210\u4E3A\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  re_taoqian: "\u9676\u8C26",
  reyixiang: "\u4E49\u8944",
  reyixiang_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\u5BF9\u4F60\u7684\u4F24\u5BB3-1\uFF1B\u5176\u4F7F\u7528\u7684\u7B2C\u4E8C\u5F20\u724C\u82E5\u4E3A\u9ED1\u8272\uFF0C\u5219\u5BF9\u4F60\u65E0\u6548\u3002",
  caosong: "\u66F9\u5D69",
  cslilu: "\u793C\u8D42",
  cslilu_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u653E\u5F03\u6478\u724C\uFF0C\u6539\u4E3A\u5C06\u624B\u724C\u6478\u81F3X\u5F20\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u548C5\u4E2D\u7684\u6700\u5C0F\u503C\uFF09\uFF0C\u7136\u540E\u5C06\u81F3\u5C11\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u7ED9\u51FA\u7684\u724C\u6570\u5927\u4E8E\u4F60\u4E0A\u6B21\u4EE5\u6B64\u6CD5\u7ED9\u51FA\u7684\u724C\u6570\uFF0C\u5219\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  csyizheng: "\u7FCA\u6B63",
  csyizheng2: "\u7FCA\u6B63",
  csyizheng_info: "\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u524D\uFF0C\u5F53\u8BE5\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u6216\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u4E0A\u9650\u5C0F\u4E8E\u4F60\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u4E14\u4EE4\u6B64\u4F24\u5BB3\u503C/\u56DE\u590D\u503C+1\u3002",
  reyirang: "\u63D6\u8BA9",
  reyirang_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u975E\u57FA\u672C\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u5176\u4F53\u529B\u4E0A\u9650\u5927\u4E8E\u4F60\uFF0C\u5219\u4F60\u5C06\u4F53\u529B\u4E0A\u9650\u8C03\u6574\u81F3\u4E0E\u5176\u76F8\u540C\u5E76\u56DE\u590DX\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u4EA4\u7ED9\u5176\u7684\u724C\u6570\uFF09\u3002",
  liangxing: "\u6881\u5174",
  lulve: "\u63B3\u63A0",
  lulve_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u6709\u624B\u724C\u4E14\u624B\u724C\u6570\u5C11\u4E8E\u4F60\u7684\u89D2\u8272\u3002\u5176\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5C06\u6240\u6709\u624B\u724C\u4EA4\u7ED9\u4F60\uFF0C\u7136\u540E\u4F60\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\u3002\u2461\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  lxzhuixi: "\u8FFD\u88AD",
  lxzhuixi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u6216\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u53D7\u4F24\u89D2\u8272\u7684\u7FFB\u9762\u72B6\u6001\u548C\u4F24\u5BB3\u6765\u6E90\u7684\u7FFB\u9762\u72B6\u6001\u4E0D\u540C\uFF0C\u5219\u6B64\u4F24\u5BB3+1\u3002",
  zhangmiao: "\u5F20\u9088",
  mouni: "\u8C0B\u9006",
  mouni_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u4F7F\u7528\u4F60\u624B\u724C\u4E2D\u6240\u6709\u7684\u3010\u6740\u3011\uFF08\u82E5\u5176\u8FDB\u5165\u4E86\u6FD2\u6B7B\u72B6\u6001\uFF0C\u5219\u7EC8\u6B62\u6B64\u6D41\u7A0B\uFF09\u3002\u7136\u540E\u82E5\u8FD9\u4E9B\u3010\u6740\u3011\u4E2D\u6709\u672A\u9020\u6210\u4F24\u5BB3\u7684\u3010\u6740\u3011\uFF0C\u5219\u4F60\u8DF3\u8FC7\u672C\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u548C\u5F03\u724C\u9636\u6BB5\u3002",
  zongfan: "\u7EB5\u53CD",
  zongfan_info: "\u89C9\u9192\u6280\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5185\u56E0\u3016\u8C0B\u9006\u3017\u4F7F\u7528\u8FC7\u3010\u6740\u3011\u4E14\u672A\u8DF3\u8FC7\u672C\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\uFF0C\u5219\u4F60\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u52A0X\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590DX\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u7ED9\u51FA\u7684\u724C\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002\u6700\u540E\u5931\u53BB\u3016\u8C0B\u9006\u3017\u5E76\u83B7\u5F97\u3016\u6218\u5B64\u3017\u3002",
  zhangu: "\u6218\u5B64",
  zhangu_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5927\u4E8E1\u4E14\u6CA1\u6709\u624B\u724C/\u88C5\u5907\u533A\u5185\u6CA1\u6709\u724C\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E09\u5F20\u7C7B\u578B\u4E0D\u540C\u7684\u724C\u3002",
  re_niujin: "\u65B0\u6740\u725B\u91D1",
  re_niujin_prefix: "\u65B0\u6740",
  recuorui: "\u6467\u9510",
  recuorui_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4F9D\u6B21\u83B7\u5F97\u81F3\u591AX\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\u3002",
  reliewei: "\u88C2\u56F4",
  reliewei_info: "\u6BCF\u56DE\u5408\u9650Y\u6B21\uFF0C\u5F53\u6709\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF08Y\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u82E5\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4E3A\u4F60\uFF0C\u5219Y\u4E3AInfinity\uFF09\u3002",
  duanwei: "\u6BB5\u7168",
  langmie: "\u72FC\u706D",
  langmie_damage: "\u72FC\u706D",
  langmie_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u8FC7\u7684\u724C\u4E2D\u6709\u7C7B\u578B\u76F8\u540C\u7684\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF1B\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u5185\u9020\u6210\u7684\u4F24\u5BB3\u5927\u4E8E1\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  zhangheng: "\u5F20\u6A2A",
  dangzai: "\u6321\u707E",
  dangzai_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5C06\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5224\u5B9A\u533A\u5185\u7684\u4EFB\u610F\u5F20\u724C\u79FB\u52A8\u81F3\u4F60\u7684\u5224\u5B9A\u533A\u5185\u3002",
  liangjue: "\u7CAE\u7EDD",
  liangjue_info: "\u9501\u5B9A\u6280\uFF0C\u4E00\u5F20\u9ED1\u8272\u724C\u8FDB\u5165\u6216\u8005\u79BB\u5F00\u4F60\u7684\u5224\u5B9A\u533A\u6216\u88C5\u5907\u533A\u540E\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5927\u4E8E1\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  tangji: "\u5510\u59EC",
  kangge: "\u6297\u6B4C",
  kangge_info: "\u4F60\u7684\u7B2C\u4E00\u4E2A\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u8BE5\u89D2\u8272\u6BCF\u6B21\u4E8E\u5176\u56DE\u5408\u5916\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u6478\u7B49\u91CF\u7684\u724C\uFF08\u6BCF\u56DE\u5408\u81F3\u591A\u6478\u4E09\u5F20\uFF09\uFF1B\u5176\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE4\u5176\u56DE\u590D\u4F53\u529B\u81F31\u70B9\uFF08\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF09\u3002\u8BE5\u89D2\u8272\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u5F03\u7F6E\u6240\u6709\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  jielie: "\u8282\u70C8",
  jielie_info: "\u5F53\u4F60\u53D7\u5230\u9664\u81EA\u5DF1\u548C\u201C\u6297\u6B4C\u201D\u89D2\u8272\u4EE5\u5916\u7684\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9632\u6B62\u6B64\u4F24\u5BB3\u5E76\u9009\u62E9\u4E00\u79CD\u82B1\u8272\uFF0C\u7136\u540E\u4F60\u5931\u53BBX\u70B9\u4F53\u529B\uFF0C\u4EE4\u201C\u6297\u6B4C\u201D\u89D2\u8272\u4ECE\u5F03\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97X\u5F20\u6B64\u82B1\u8272\u7684\u724C\uFF08X\u4E3A\u4F24\u5BB3\u503C\uFF09\u3002",
  re_dongcheng: "\u8463\u627F",
  xuezhao: "\u8840\u8BCF",
  xuezhao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u9009\u62E9\u81F3\u591AX\u540D\u5176\u4ED6\u89D2\u8272(X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\u3002\u8FD9\u4E9B\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u82E5\u9009\u62E9\u662F\uFF0C\u8BE5\u89D2\u8272\u6478\u4E00\u5F20\u724C\u4E14\u4F60\u672C\u56DE\u5408\u53EF\u591A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u82E5\u9009\u62E9\u5426\uFF0C\u8BE5\u89D2\u8272\u672C\u56DE\u5408\u65E0\u6CD5\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u724C\u3002\u82E5\u6CA1\u6709\u89D2\u8272\u4EA4\u7ED9\u4F60\u724C\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\u3002",
  re_hucheer: "\u80E1\u8F66\u513F",
  redaoji: "\u76D7\u621F",
  redaoji2: "\u76D7\u621F",
  redaoji_info: "\u5176\u4ED6\u89D2\u8272\u7B2C\u4E00\u6B21\u4F7F\u7528\u6B66\u5668\u724C\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u83B7\u5F97\u6B64\u724C\u3002\u2461\u4EE4\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011\u3002",
  fuzhong: "\u8D1F\u91CD",
  fuzhong_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u679A\u201C\u91CD\u201D\u6807\u8BB0\u3002\u82E5X\uFF1A\u5927\u4E8E0\uFF0C\u4F60\u4E8E\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u4EE4\u989D\u5B9A\u6478\u724C\u6570+1\uFF1B\u5927\u4E8E1\uFF0C\u4F60\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-2\uFF1B\u5927\u4E8E2\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+3\uFF1B\u5927\u4E8E3\uFF0C\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u79FB\u53BB4\u679A\u201C\u91CD\u201D\uFF08X\u4E3A\u201C\u91CD\u201D\u6570\uFF09\u3002",
  qiuliju: "\u4E18\u529B\u5C45",
  koulve: "\u5BC7\u7565",
  koulve_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u5176X\u5F20\u624B\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002\u82E5\u8FD9\u4E9B\u724C\u4E2D\uFF1A\u6709\u5E26\u6709\u4F24\u5BB3\u6807\u7B7E\u7684\u57FA\u672C\u724C\u6216\u9526\u56CA\u724C\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\uFF1B\u6709\u7EA2\u8272\u724C\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\uFF08\u82E5\u5DF2\u53D7\u4F24\u5219\u6539\u4E3A\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF09\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002",
  qljsuiren: "\u968F\u8BA4",
  qljsuiren_info: "\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u4E2D\u6240\u6709\u7684\u5E26\u6709\u4F24\u5BB3\u6807\u7B7E\u7684\u57FA\u672C\u724C\u6216\u9526\u56CA\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002",
  re_zoushi: "\u90B9\u6C0F",
  rehuoshui: "\u7978\u6C34",
  rehuoshui_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591AX\u540D\u5176\u4ED6\u89D2\u8272\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\u4E14\u81F3\u5C11\u4E3A1\uFF09\u3002\u4F60\u4EE4\u8FD9\u4E9B\u89D2\u8272\u4E2D\u7B2C\u4E00\u540D\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF1B\u7B2C\u4E8C\u540D\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\uFF1B\u7B2C\u4E09\u540D\u53CA\u4E4B\u540E\u89D2\u8272\u5F03\u7F6E\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\u3002",
  reqingcheng: "\u503E\u57CE",
  reqingcheng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5927\u4E8E\u4F60\u7684\u7537\u6027\u89D2\u8272\u4EA4\u6362\u624B\u724C\u3002",
  caoanmin: "\u66F9\u5B89\u6C11",
  xianwei: "\u9669\u536B",
  xianwei_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u5E9F\u9664\u4E00\u4E2A\u88C5\u5907\u680F\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u672A\u5E9F\u9664\u7684\u88C5\u5907\u680F\u6570\uFF09\uFF0C\u7136\u540E\u4F60\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5BF9\u5176\u81EA\u5DF1\u4F7F\u7528\u4E00\u5F20\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u4E0E\u6B64\u88C5\u5907\u680F\u526F\u7C7B\u522B\u76F8\u540C\u7684\u88C5\u5907\u724C\uFF08\u6CA1\u6709\u53EF\u4F7F\u7528\u7684\u724C\u5219\u6539\u4E3A\u6478\u4E00\u5F20\u724C\uFF09\u3002\u5F53\u4F60\u5E9F\u9664\u6240\u6709\u88C5\u5907\u680F\u540E\uFF0C\u4F60\u52A02\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u4F60\u4E0E\u6240\u6709\u5176\u4ED6\u89D2\u8272\u89C6\u4E3A\u5728\u5F7C\u6B64\u7684\u653B\u51FB\u8303\u56F4\u5185\u3002",
  dufuren: "\u675C\u592B\u4EBA",
  yise: "\u5F02\u8272",
  yise_info: "\u5176\u4ED6\u89D2\u8272\u5F97\u5230\u4F60\u7684\u724C\u540E\uFF0C\u82E5\u8FD9\u4E9B\u724C\u4E2D\uFF1A\u6709\u7EA2\u8272\u724C\uFF0C\u4F60\u53EF\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u6709\u9ED1\u8272\u724C\uFF0C\u5176\u4E0B\u6B21\u53D7\u5230\u56E0\u6267\u884C\u3010\u6740\u3011\u7684\u6548\u679C\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  shunshi: "\u987A\u4E16",
  shunshi_info: "\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u6216\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u4E0D\u4E3A\u4F24\u5BB3\u6765\u6E90\u7684\u5176\u4ED6\u89D2\u8272\u5E76\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u7684\u56DE\u5408\u7ED3\u675F\uFF1A\u6478\u724C\u9636\u6BB5\u7684\u989D\u5B9A\u6478\u724C\u6570+1\uFF0C\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF0C\u624B\u724C\u4E0A\u9650+1\u3002",
  rexingluan: "\u5174\u4E71",
  rexingluan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u7684\u4EC5\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u573A\u4E0A\u4E00\u5F20\u4E0E\u6B64\u724C\u70B9\u6570\u76F8\u540C\u7684\u724C\uFF0C\u6216\u83B7\u5F97\u724C\u5806\u4E2D\u968F\u673A\u4E00\u5F20\u70B9\u6570\u4E0E\u6B64\u724C\u76F8\u540C\u7684\u724C\u3002",
  xinxingluan: "\u5174\u4E71",
  xinxingluan_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u89C2\u770B\u724C\u5806\u4E2D\u7684\u4E24\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\u5E76\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\uFF08\u6CA1\u6709\u5219\u6539\u4E3A\u6478\u516D\u5F20\u724C\uFF09\uFF1B\u2461\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\u6216\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF1B\u2462\u83B7\u5F97\u573A\u4E0A\u7684\u4E00\u5F20\u70B9\u6570\u4E3A6\u7684\u724C\u3002",
  re_nanhualaoxian: "\u5357\u534E\u8001\u4ED9",
  gongxiu: "\u5171\u4FEE",
  gongxiu_info: `\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5185\u53D1\u52A8\u8FC7${get.poptip("jinghe")}\uFF0C\u5219\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EE4\u6240\u6709\u672C\u56DE\u5408\u5185\u6210\u4E3A\u8FC7${get.poptip("jinghe")}\u76EE\u6807\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF1B\u2461\u4EE4\u6240\u6709\u672C\u56DE\u5408\u5185\u672A\u6210\u4E3A\u8FC7${get.poptip("jinghe")}\u76EE\u6807\u7684\u89D2\u8272\u5404\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002`,
  jinghe: "\u7ECF\u5408",
  jinghe_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u81F3\u591A\u56DB\u5F20\u724C\u540D\u5404\u4E0D\u76F8\u540C\u7684\u624B\u724C\u5E76\u9009\u62E9\u7B49\u91CF\u7684\u89D2\u8272\u3002\u7CFB\u7EDF\u4ECE\u201C\u5199\u6EE1\u6280\u80FD\u7684\u5929\u4E66\u201D\uFF08${["releiji", "rebiyue", "new_retuxi", "remingce", "xinzhiyan", "nhyinbing", "nhhuoqi", "nhguizhu", "nhxianshou", "nhlundao", "nhguanyue", "nhyanzheng"].map((skill) => get.poptip(skill)).join("\u3001")} \uFF09\u4E2D\u968F\u673A\u9009\u62E9\u56DB\u4E2A\u6280\u80FD\uFF0C\u7136\u540E\u8FD9\u4E9B\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u4E2A\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002`,
  nhyinbing: "\u9634\u5175",
  nhyinbing_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u6539\u4E3A\u5931\u53BB\u4F53\u529B\u3002\u5176\u4ED6\u89D2\u8272\u5931\u53BB\u4F53\u529B\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  nhhuoqi: "\u6D3B\u6C14",
  nhhuoqi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4F53\u529B\u503C\u6700\u5C11\u7684\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\u3002",
  nhguizhu: "\u9B3C\u52A9",
  nhguizhu_info: "\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF08\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\u3002",
  nhxianshou: "\u4ED9\u6388",
  nhxianshou_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002\u82E5\u5176\u672A\u53D7\u4F24\uFF0C\u5219\u591A\u6478\u4E00\u5F20\u3002",
  nhlundao: "\u8BBA\u9053",
  nhlundao_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F24\u5BB3\u6765\u6E90\u6BD4\u4F60\u624B\u724C\u591A\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF1B\u82E5\u4F24\u5BB3\u6765\u6E90\u6BD4\u4F60\u624B\u724C\u5C11\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  nhguanyue: "\u89C2\u6708",
  nhguanyue_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\uFF0C\u53E6\u4E00\u5F20\u653E\u56DE\u724C\u5806\u9876\u3002",
  nhyanzheng: "\u8A00\u653F",
  nhyanzheng_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5927\u4E8E1\uFF0C\u4F60\u53EF\u4EE5\u4FDD\u7559\u4E00\u5F20\u624B\u724C\u5E76\u5F03\u7F6E\u5176\u4F59\u7684\u724C\uFF0C\u7136\u540E\u9009\u62E9\u81F3\u591A\u7B49\u4E8E\u5F03\u724C\u6570\u91CF\u7684\u89D2\u8272\uFF0C\u5BF9\u8FD9\u4E9B\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  sp_mifangfushiren: "\u7CDC\u82B3\u5085\u58EB\u4EC1",
  mffengshi: "\u950B\u52BF",
  mffengshi_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u6216\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u82E5\u6B64\u724C\u4F7F\u7528\u8005\u7684\u624B\u724C\u6570\u5927\u4E8E\u6B64\u724C\u76EE\u6807\u7684\u624B\u724C\u6570\uFF0C\u5219\u6B64\u724C\u7684\u4F7F\u7528\u8005\u53EF\u4EE4\u4F60\u5F03\u7F6E\u81EA\u5DF1\u548C\u5BF9\u65B9\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u6B64\u724C\u7684\u4F24\u5BB3\u503C+1\u3002",
  dcmffengshi: "\u950B\u52BF",
  dcmffengshi_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u6216\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u82E5\u6B64\u724C\u4F7F\u7528\u8005\u7684\u624B\u724C\u6570\u5927\u4E8E\u6B64\u724C\u76EE\u6807\u7684\u624B\u724C\u6570\uFF0C\u5219\u4F60\u53EF\u5F03\u7F6E\u81EA\u5DF1\u548C\u5BF9\u65B9\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u6B64\u724C\u7684\u4F24\u5BB3\u503C+1\u3002",
  fengshi: "\u950B\u52BF",
  fengshi_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4F60\u4E0E\u5176\u4E2D\u4E00\u540D\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u76EE\u6807\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u6B64\u724C\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3+1\uFF1B\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8E\u5176\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4F60\u4E0E\u5176\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u6B64\u724C\u5BF9\u4F60\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  tongyuan: "\u7AE5\u6E0A",
  chaofeng: "\u671D\u51E4",
  chaofeng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u4F24\u5BB3\u7684\u6E20\u9053\u4E3A\u724C\u4E14\u4F60\u5F03\u7F6E\u7684\u724C\uFF1A\u4E0E\u6B64\u724C\u989C\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u6539\u4E3A\u6478\u4E24\u5F20\u724C\uFF1B\u4E0E\u6B64\u724C\u7C7B\u578B\u76F8\u540C\uFF0C\u5219\u6B64\u4F24\u5BB3+1\u3002",
  chuanshu: "\u4F20\u672F",
  chuanshu_info: `\u9650\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF1B\u6216\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97${get.poptip("chaofeng")}\u3002\u7136\u540E\u4F60\u83B7\u5F97${get.poptip("ollongdan")}\u3001${get.poptip("drlt_congjian")}\u548C${get.poptip("chuanyun")}\u3002`,
  chuanyun: "\u7A7F\u4E91",
  chuanyun_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE4\u76EE\u6807\u89D2\u8272\u968F\u673A\u5F03\u7F6E\u5176\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u3002",
  zhangning: "\u5F20\u5B81",
  tianze: "\u5929\u5219",
  tianze_info: "\u2460\u5176\u4ED6\u89D2\u8272\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u9ED1\u8272\u724C\uFF0C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u2461\u5176\u4ED6\u89D2\u8272\u7684\u5224\u5B9A\u751F\u6548\u540E\uFF0C\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  difa: "\u5730\u6CD5",
  difa_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u5F97\u5230\u7EA2\u8272\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u5176\u4E2D\u4E00\u5F20\u3002\u7136\u540E\u4F60\u9009\u62E9\u4E00\u4E2A\u9526\u56CA\u724C\u7684\u724C\u540D\uFF0C\u5E76\u4ECE\u724C\u5806/\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u6B64\u724C\u540D\u7684\u724C\u3002",
  xinping: "\u8F9B\u8BC4",
  fuyuan: "\u8F85\u8881",
  fuyuan_info: "\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u724C\u65F6\uFF0C\u82E5\u5F53\u524D\u56DE\u5408\u89D2\u8272\u7684\u624B\u724C\u6570\uFF1A\u4E0D\u5C0F\u4E8E\u4F60\uFF0C\u4F60\u53EF\u6478\u4E00\u5F20\u724C\uFF1B\u5C0F\u4E8E\u4F60\uFF0C\u4F60\u53EF\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002",
  zhongjie: "\u5FE0\u8282",
  zhongjie_info: "\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002",
  hanmeng: "\u97E9\u731B",
  jieliang: "\u622A\u7CAE",
  jieliang_info: "\u5176\u4ED6\u89D2\u8272\u7684\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4EE4\u5176\u672C\u9636\u6BB5\u7684\u6478\u724C\u6570\u548C\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-1\u3002\u7136\u540E\u5F53\u5176\u4E8E\u672C\u56DE\u5408\u7684\u5F03\u724C\u9636\u6BB5\u5185\u56E0\u5F03\u7F6E\u800C\u5931\u53BB\u724C\u540E\uFF0C\u4F60\u53EF\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u5F20\u3002",
  quanjiu: "\u529D\u9152",
  quanjiu_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u624B\u724C\u533A\u4E2D\u7684\u3010\u9152\u3011\u7684\u724C\u540D\u89C6\u4E3A\u3010\u6740\u3011\u3002\u2461\u4F60\u4F7F\u7528\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u4E3A\u4E00\u5F20\u3010\u9152\u3011\u7684\u975E\u8F6C\u5316\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u3002",
  re_pangdegong: "\u5E9E\u5FB7\u516C",
  heqia: "\u548C\u6D3D",
  heqia_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u2461\u4EE4\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u4EA4\u7ED9\u4F60\u4EFB\u610F\u5F20\u724C\u3002\u7136\u540E\u4EE5\u6B64\u6CD5\u5F97\u5230\u724C\u7684\u89D2\u8272\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u4EFB\u610F\u57FA\u672C\u724C\u4F7F\u7528\uFF08\u6B64\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF09\uFF0C\u4E14\u5F53\u5176\u58F0\u660E\u4F7F\u7528\u6B64\u724C\u540E\uFF0C\u53EF\u4EE5\u4E3A\u6B64\u724C\u589E\u52A0\u81F3\u81F3\u591AX\u4E2A\u76EE\u6807\uFF08X\u4E3A\u4EE5\u6B64\u6CD5\u79FB\u52A8\u7684\u724C\u6570\uFF09\u3002",
  yinyi: "\u9690\u9038",
  yinyi_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u53D7\u5230\u975E\u5C5E\u6027\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u548C\u4F53\u529B\u503C\u4E0E\u4F24\u5BB3\u6765\u6E90\u5747\u4E0D\u76F8\u540C\uFF0C\u5219\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
  haomeng: "\u90DD\u840C",
  xiongmang: "\u96C4\u83BD",
  xiongmang_info: "\u4F60\u53EF\u5C06\u4EFB\u610F\u5F20\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u624B\u724C\u5F53\u505A\u76EE\u6807\u6570\u4E0A\u9650\u4E3AX\u7684\u3010\u6740\u3011\u4F7F\u7528\uFF08X\u4E3A\u6B64\u3010\u6740\u3011\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u6570\uFF09\u3002\u6B64\u3010\u6740\u3011\u4F7F\u7528\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u6B64\u724C\u9020\u6210\u8FC7/\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u672C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u989D\u5B9A\u6B21\u6570+1/\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  yanfuren: "\u4E25\u592B\u4EBA",
  channi: "\u8C17\u9006",
  channi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u5C06\u81F3\u591A\u7B49\u91CF\u7684\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528\u3002\u5F53\u5176\u56E0\u6B64\u3010\u51B3\u6597\u3011\uFF1A\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u5176\u6478X\u5F20\u724C\uFF08X\u4E3A\u6B64\u3010\u51B3\u6597\u3011\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u6570\uFF09\uFF1B\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u5F03\u7F6E\u6240\u6709\u624B\u724C\u3002",
  nifu: "\u533F\u4F0F",
  nifu_info: "\u9501\u5B9A\u6280\u3002\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u6216\u5F03\u7F6E\u81F3\u56DB\u5F20\u3002",
  licaiwei: "\u674E\u91C7\u8587",
  yijiao: "\u5F02\u6559",
  yijiao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u6CA1\u6709\u201C\u5F02\u201D\u6807\u8BB0\u7684\u5176\u4ED6\u89D2\u8272\u5E76\u58F0\u660E\u4E00\u4E2A\u6574\u6570X\uFF08X\u2208[1,4]\uFF09\uFF0C\u8BE5\u89D2\u8272\u83B7\u5F9710X\u4E2A\u201C\u5F02\u201D\u6807\u8BB0\u3002\u6709\u201C\u5F02\u201D\u6807\u8BB0\u7684\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u5176\u79FB\u53BB\u201C\u5F02\u201D\u6807\u8BB0\uFF0C\u4E14\u82E5\u5176\u672C\u56DE\u5408\u4F7F\u7528\u724C\u7684\u70B9\u6570\u4E4B\u548C\uFF1A1.\u5C0F\u4E8E\u201C\u5F02\u201D\u6807\u8BB0\u6570\uFF0C\u5176\u968F\u673A\u5F03\u7F6E\u81F3\u591A\u4E09\u5F20\u624B\u724C\uFF1B2.\u7B49\u4E8E\u201C\u5F02\u201D\u6807\u8BB0\u6570\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u4E14\u8BE5\u89D2\u8272\u672C\u56DE\u5408\u7ED3\u675F\u540E\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\uFF1B3.\u5927\u4E8E\u201C\u5F02\u201D\u6807\u8BB0\u6570\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002",
  qibie: "\u6CE3\u522B",
  qibie_info: "\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u82E5\u4F60\u6709\u624B\u724C\u4E14\u8FD9\u4E9B\u624B\u724C\u5747\u53EF\u88AB\u5F03\u7F6E\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478X+2\u5F20\u724C\uFF08X\u4E3A\u4F60\u5F03\u7F6E\u7684\u724C\u6570\uFF09\u3002",
  dc_zhuling: "\u65B0\u6740\u6731\u7075",
  dc_zhuling_prefix: "\u65B0\u6740",
  dczhanyi: "\u6218\u610F",
  dczhanyi_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6240\u6709\u57FA\u672C\u724C/\u9526\u56CA\u724C/\u88C5\u5907\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u53E6\u5916\u4E24\u79CD\u7C7B\u578B\u7684\u724C\u5BF9\u5E94\u7684\u6548\u679C\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF1A\u57FA\u672C\u724C\u3001\u4F60\u4F7F\u7528\u57FA\u672C\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u4F24\u5BB3\u503C\u548C\u56DE\u590D\u503C\u57FA\u6570+1\uFF1B\u9526\u56CA\u724C\u3001\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u65F6\u6478\u4E00\u5F20\u724C\uFF0C\u4E14\u9526\u56CA\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\uFF1B\u88C5\u5907\u724C\uFF0C\u5F53\u88C5\u5907\u724C\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
  yanrou: "\u960E\u67D4",
  choutao: "\u4EC7\u8BA8",
  choutao_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u6216\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6B64\u3010\u6740\u3011\u4F7F\u7528\u8005\u7684\u4E00\u5F20\u724C\uFF0C\u4EE4\u6B64\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002\u82E5\u4F60\u662F\u6B64\u3010\u6740\u3011\u7684\u4F7F\u7528\u8005\uFF0C\u5219\u4F60\u4EE4\u6B64\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u3002",
  xiangshu: "\u8944\u620D",
  xiangshu_info: "\u9650\u5B9A\u6280\u3002\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5185\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u56DE\u590DX\u70B9\u4F53\u529B\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u9020\u6210\u7684\u4F24\u5BB3\u503C\u603B\u548C\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  qinyilu: "\u79E6\u5B9C\u7984",
  piaoping: "\u6F02\u840D",
  piaoping_info: "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u724C\u65F6\uFF0C\u9633\uFF1A\u4F60\u6478X\u5F20\u724C\u3002\u9634\uFF1A\u4F60\u5F03\u7F6EX\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u672C\u9636\u6BB5\u5185\u53D1\u52A8\u8FC7\u3016\u6F02\u840D\u3017\u7684\u6B21\u6570\u4E14\u81F3\u591A\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF09",
  tuoxian: "\u6258\u732E",
  tuoxian_info: "\u6BCF\u5C40\u6E38\u620F\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u56E0\u6267\u884C\u3016\u6F02\u840D\u3017\u7684\u6548\u679C\u800C\u5F03\u7F6E\u724C\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u8FD9\u4E9B\u724C\uFF0C\u7136\u540E\u4EE4\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6E\u533A\u57DF\u5185\u7B49\u91CF\u7684\u724C\u3002\u2489\u4EE4\u4F60\u7684\u3016\u6F02\u840D\u3017\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  zhuili: "\u60F4\u6817",
  zhuili_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u9ED1\u8272\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u3016\u6F02\u840D\u3017\uFF1A\u5904\u4E8E\u9634\u72B6\u6001\uFF0C\u5219\u4F60\u5C06\u3016\u6F02\u840D\u3017\u8F6C\u6362\u81F3\u9633\u72B6\u6001\uFF1B\u5904\u4E8E\u9633\u72B6\u6001\uFF0C\u5219\u4F60\u4EE4\u3016\u6258\u732E\u3017\u53D1\u52A8\u6B21\u6570+1\uFF0C\u7136\u540E\u82E5\u3016\u6258\u732E\u3017\u53D1\u52A8\u6B21\u6570\u5927\u4E8E3\uFF0C\u5219\u3016\u60F4\u6817\u3017\u4E8E\u672C\u56DE\u5408\u5185\u5931\u6548\u3002",
  fengfang: "\u51AF\u65B9",
  dcditing: "\u8C1B\u542C",
  dcditing_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u5728\u8BE5\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u5219\u4F60\u53EF\u4EE5\u89C2\u770B\u5176\u7684X\u5F20\u624B\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\u5E76\u9009\u62E9\u5176\u4E2D\u4E00\u5F20\uFF0C\u4E14\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u2460\u5F53\u5176\u4F7F\u7528\u5BF9\u5E94\u5B9E\u4F53\u724C\u5305\u542B\u6B64\u724C\u7684\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002\u2461\u5F53\u5176\u4F7F\u7528\u5BF9\u5E94\u5B9E\u4F53\u724C\u5305\u542B\u6B64\u724C\u7684\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u76EE\u6807\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u3002\u2462\u5176\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u6B64\u724C\u4F4D\u4E8E\u5176\u7684\u624B\u724C\u533A\uFF0C\u5219\u4F60\u83B7\u5F97\u6B64\u724C\u3002",
  dcbihuo: "\u907F\u7978",
  dcbihuo_info: "\u2460\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u4E0B\u56DE\u5408\u6478\u724C\u9636\u6BB5\u7684\u989D\u5B9A\u6478\u724C\u6570+1\u3002\u2461\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u4E0B\u56DE\u5408\u6478\u724C\u9636\u6BB5\u7684\u989D\u5B9A\u6478\u724C\u6570-1\u3002",
  bianxi: "\u535E\u559C",
  dunxi: "\u949D\u88AD",
  dunxi_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u5177\u6709\u4F24\u5BB3\u6807\u7B7E\u7684\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u4E0D\u4E3A\u4F60\u7684\u76EE\u6807\u89D2\u8272\u83B7\u5F97\u4E00\u679A\u201C\u949D\u201D\u3002\u2461\u6709\u201C\u949D\u201D\u7684\u89D2\u8272\u4F7F\u7528\u57FA\u672C\u724C\u6216\u9526\u56CA\u724C\u65F6\uFF0C\u82E5\u6B64\u724C\u76EE\u6807\u6570\u4E3A1\u4E14\u6B64\u65F6\u6CA1\u6709\u89D2\u8272\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\uFF0C\u4F60\u4EE4\u5176\u79FB\u53BB\u4E00\u679A\u201C\u949D\u201D\u3002\u7CFB\u7EDF\u968F\u673A\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u5E76\u5C06\u6B64\u724C\u7684\u76EE\u6807\u6539\u4E3A\u8BE5\u89D2\u8272\u3002\u82E5\u8BE5\u89D2\u8272\u548C\u539F\u76EE\u6807\u76F8\u540C\uFF0C\u5219\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u82E5\u5176\u6B63\u5904\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\uFF0C\u5219\u7ED3\u675F\u6B64\u9636\u6BB5\u3002",
  niufu: "\u725B\u8F85",
  dcxiaoxi: "\u5BB5\u88AD",
  dcxiaoxi_info: "\u9501\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u58F0\u660EX\u5E76\u51CFX\u70B9\u4F53\u529B\u4E0A\u9650\uFF08X\u2208[1,2]\uFF09\u3002\u7136\u540E\u4F60\u9009\u62E9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u7684\u5176\u4ED6\u89D2\u8272\u5E76\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u83B7\u5F97\u8BE5\u89D2\u8272\u7684X\u5F20\u724C\u3002\u2489\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528X\u5F20\u3010\u6740\u3011\u3002",
  xiongrao: "\u718A\u6270",
  xiongrao_info: "\u9650\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u6240\u6709\u5176\u4ED6\u89D2\u8272\u3002\u8FD9\u4E9B\u89D2\u8272\u672C\u56DE\u5408\u5185\u6240\u6709\u4E0D\u4E3A\u9501\u5B9A\u6280\u3001\u9650\u5B9A\u6280\u3001\u89C9\u9192\u6280\u7684\u666E\u901A\u6280\u80FD\u5931\u6548\u3002\u7136\u540E\u4F60\u5C06\u4F53\u529B\u4E0A\u9650\u589E\u52A0\u81F37\u70B9\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u589E\u52A0\u7684\u4F53\u529B\u4E0A\u9650\u6570\uFF09\u3002",
  dc_huban: "\u80E1\u73ED",
  dcchongyi: "\u5D07\u4E49",
  dcchongyi_info: "\u2460\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u82E5\u6B64\u724C\u662F\u5176\u4E8E\u5F53\u524D\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478\u4E24\u5F20\u724C\uFF0C\u4E14\u5176\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u4E8E\u6B64\u9636\u6BB5\u5185\u4F7F\u7528\u7684\u6700\u540E\u4E00\u5F20\u724C\u4E3A\u3010\u6740\u3011\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+1\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u6B64\u3010\u6740\u3011\u3002",
  wangwei: "\u738B\u5A01",
  dcruizhan: "\u9510\u6218",
  dcruizhan_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u7684\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u5176\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u4EE5\u548C\u5176\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\u6216\u62FC\u70B9\u724C\u4E2D\u6709\u3010\u6740\u3011\uFF0C\u5219\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u7136\u540E\u82E5\u6B64\u3010\u6740\u3011\u9020\u6210\u4E86\u4F24\u5BB3\u4E14\u4EE5\u4E0A\u4E24\u4E2A\u6761\u4EF6\u5747\u88AB\u6EE1\u8DB3\uFF0C\u5219\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\u3002",
  dcshilie: "\u793A\u70C8",
  dcshilie_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u5C06\u4E24\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u793A\u70C8\u201D\u3002\u82E5\u201C\u793A\u70C8\u201D\u724C\u6570\u5927\u4E8E\u5B58\u6D3B\u4EBA\u6570\uFF0C\u5219\u4F60\u5C06\u6700\u65E9\u7684\u591A\u4F59\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF1B\u2489\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u83B7\u5F97\u4E24\u5F20\u201C\u793A\u70C8\u201D\u724C\u3002\uFF08\u6EE1\u8840\u5219\u4E0D\u56DE\u8840\uFF0C\u65E0\u724C\u5219\u4E0D\u79FB\u52A8\uFF09\u2461\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u201C\u793A\u70C8\u201D\u724C\u4EA4\u7ED9\u4E00\u540D\u4E0D\u4E3A\u4F24\u5BB3\u6765\u6E90\u7684\u5176\u4ED6\u89D2\u8272\u3002",
  dc_zhaoy\u01CEn: "\u8D75\u4FE8",
  dcfuning: "\u629A\u5B81",
  dcfuning_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u53D1\u52A8\u8FC7\u3016\u629A\u5B81\u3017\u7684\u6B21\u6570\uFF09\u3002",
  dcbingji: "\u79C9\u7EAA",
  dcbingji_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u79CD\u82B1\u8272\u5404\u9650\u4E00\u6B21\u3002\u82E5\u4F60\u6709\u624B\u724C\u4E14\u8FD9\u4E9B\u724C\u7684\u82B1\u8272\u5747\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C55\u793A\u624B\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u6843\u3011\uFF08\u6709\u8DDD\u79BB\u9650\u5236\uFF09\u3002",
  mushun: "\u7A46\u987A",
  dcjinjian: "\u52B2\u575A",
  dcjinjian_info: "\u2460\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u540E\u6216\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u679A\u201C\u52B2\u201D\u3002\u7136\u540E\u4F60\u53EF\u4EE5\u548C\u4F24\u5BB3\u6765\u6E90\u62FC\u70B9\uFF0C\u82E5\u4F60\u8D62\uFF0C\u4F60\u6062\u590D1\u70B9\u4F53\u529B\u3002\u2461\u4F60\u7684\u653B\u51FB\u8303\u56F4+X\uFF08X\u4E3A\u201C\u52B2\u201D\u6570\uFF09\u3002",
  dcshizhao: "\u5931\u8BCF",
  dcshizhao_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u624B\u724C\u540E\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u4E14\u4F60\uFF1A\u6709\u201C\u52B2\u201D\uFF0C\u5219\u4F60\u79FB\u53BB\u4E00\u679A\u201C\u52B2\u201D\u5E76\u6478\u4E24\u5F20\u724C\uFF1B\u6CA1\u6709\u201C\u52B2\u201D\uFF0C\u5219\u4F60\u672C\u56DE\u5408\u4E0B\u4E00\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+1\u3002",
  liyixiejing: "\u674E\u5F02\u8C22\u65CC",
  dcdouzhen: "\u6597\u9635",
  dcdouzhen_info: "\u9501\u5B9A\u6280\u3002\u2460\u8F6C\u6362\u6280\u3002\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u9633\uFF1A\u5F53\u4F60\u4F7F\u7528\u975E\u8F6C\u5316\u4E14\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u4E3A\u4E00\u5F20\u9ED1\u8272\u57FA\u672C\u724C\u7684\u3010\u51B3\u6597\u3011\u65F6\uFF0C\u4F60\u83B7\u5F97\u76EE\u6807\u89D2\u8272\u5404\u4E00\u5F20\u724C\u5E76\u83B7\u5F971\u679A\u201C\u262F\u201D\uFF1B\u9634\uFF1A\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u975E\u8F6C\u5316\u4E14\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u4E3A\u4E00\u5F20\u7EA2\u8272\u57FA\u672C\u724C\u7684\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u83B7\u5F971\u679A\u201C\u262F\u201D\u3002\u2461\u82E5\u4F60\u7684\u201C\u262F\u201D\u6570\u4E3A\uFF1A\u5076\u6570\uFF0C\u4F60\u7684\u9ED1\u8272\u57FA\u672C\u724C\u5747\u89C6\u4E3A\u3010\u51B3\u6597\u3011\uFF1B\u5947\u6570\uFF0C\u4F60\u7684\u7EA2\u8272\u57FA\u672C\u724C\u5747\u89C6\u4E3A\u65E0\u6B21\u6570\u9650\u5236\u7684\u666E\u3010\u6740\u3011\u3002",
  dc_hujinding: "\u65B0\u6740\u80E1\u91D1\u5B9A",
  dc_hujinding_prefix: "\u65B0\u6740",
  dcdeshi: "\u5FB7\u91CA",
  dcdeshi_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u53D7\u5230\u3010\u6740\u3011\u7684\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u5219\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\u5E76\u4EE4\u7CFB\u7EDF\u4ECE\u5F03\u724C\u5806/\u724C\u5806\u4E2D\u68C0\u7D22\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4F60\u83B7\u5F97\u6B64\u3010\u6740\u3011\uFF0C\u7136\u540E\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  dcwuyuan: "\u6B66\u7F18",
  dcwuyuan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u5C06\u4E00\u5F20\u3010\u6740\u3011\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u3010\u6740\u3011\u4E3A\uFF1A\u7EA2\u8272\u3010\u6740\u3011\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u5C5E\u6027\u3010\u6740\u3011\uFF0C\u5176\u6539\u4E3A\u6478\u4E24\u5F20\u724C\u3002",
  shiyi: "\u662F\u4EEA",
  dccuichuan: "\u69B1\u693D",
  dccuichuan_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u5176\u968F\u673A\u4F7F\u7528\u724C\u5806\u91CC\u4E00\u5F20\u5176\u7A7A\u7F6E\u88C5\u5907\u680F\u5BF9\u5E94\u526F\u7C7B\u522B\u4E14\u5176\u80FD\u5BF9\u5176\u4F7F\u7528\u7684\u88C5\u5907\u724C\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u88C5\u5907\u533A\u91CC\u7684\u724C\u6570\uFF09\u3002\u7136\u540E\u82E5\u5176\u88C5\u5907\u533A\u91CC\u7684\u724C\u6570\u589E\u52A0\u81F3\u56DB\u5F20\uFF0C\u4F60\u5931\u53BB\u3016\u69B1\u693D\u3017\uFF0C\u83B7\u5F97${get.poptip("dczuojian")}\uFF0C\u4E14\u4EE4\u5176\u4E8E\u6B64\u56DE\u5408\u7ED3\u675F\u540E\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\u3002`,
  dczhengxu: "\u6B63\u5E8F",
  dczhengxu_info: "\u6BCF\u56DE\u5408\u6BCF\u9879\u9650\u4E00\u6B21\u3002\u2460\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u724C\uFF0C\u4F60\u53EF\u4EE5\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u2461\u5F53\u4F60\u5931\u53BB\u724C\u540E\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u6478\u7B49\u91CF\u7684\u724C\u3002",
  dczuojian: "\u4F50\u8C0F",
  dczuojian_info: "\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u4E8E\u6B64\u9636\u6BB5\u4F7F\u7528\u8FC7\u7684\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u88C5\u5907\u533A\u724C\u6570\u591A\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF1B2.\u5F03\u7F6E\u88C5\u5907\u533A\u724C\u6570\u5C11\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C\u3002",
  sunlang: "\u5B59\u72FC",
  dctingxian: "\u94E4\u9669",
  dctingxian_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u6700\u540E\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u4EE4\u6B64\u3010\u6740\u3011\u5BF9\u5176\u4E2D\u81F3\u591AX\u4E2A\u76EE\u6807\u65E0\u6548\uFF08X\u4E3A\u4F60\u88C5\u5907\u533A\u7684\u724C\u6570+1\uFF09\u3002",
  dcbenshi: "\u5954\u77E2",
  dcbenshi_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u653B\u51FB\u8303\u56F4+1\u3002\u2461\u7531\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u7684\u724C\u9762\u4FE1\u606F\u4E2D\u7684\u201C\u4F7F\u7528\u76EE\u6807\u201D\u4EA7\u751F\u7684\u89C4\u5219\u6539\u4E3A\u201C\u653B\u51FB\u8303\u56F4\u5185\u7684\u6240\u6709\u89D2\u8272\u201D\u3002",
  sunhuan: "\u5B59\u6853",
  dcniji: "\u9006\u51FB",
  dcniji_info: "\u2460\u5F53\u4F60\u6210\u4E3A\u975E\u88C5\u5907\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u79F0\u4E3A\u201C\u9006\u51FB\u201D\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E00\u5F20\u201C\u9006\u51FB\u201D\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u6240\u6709\u201C\u9006\u51FB\u201D\u724C\u3002",
  dcmoukui: "\u8C0B\u6E83",
  dcmoukui_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u9879\uFF1A1.\u6478\u4E00\u5F20\u724C\uFF1B2.\u5F03\u7F6E\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u5747\u9009\u62E9\uFF0C\u5F53\u6B64\u3010\u6740\u3011\u88AB\u65E0\u6548\u540E\u6216\u88AB\u62B5\u6D88\u540E\uFF0C\u8BE5\u89D2\u8272\u5F03\u7F6E\u4F60\u4E00\u5F20\u724C\u3002",
  gu\u0101nning: "\u5173\u5B81",
  dcxiuwen: "\u4FEE\u6587",
  dcxiuwen_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u4F60\u672A\u8BB0\u5F55\u6B64\u724C\u724C\u540D\uFF0C\u4F60\u53EF\u4EE5\u8BB0\u5F55\u4E4B\u5E76\u6478\u4E00\u5F20\u724C\u3002",
  oldlongsong: "\u9F99\u8BF5",
  oldlongsong_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u7136\u540E\u5176\u987B\u9009\u62E9\u5176\u6240\u6709\u7684\u53D1\u52A8\u65F6\u673A\u4E3A\u51FA\u724C\u9636\u6BB5\u5185\u7684\u7A7A\u95F2\u65F6\u95F4\u70B9\u4E14\u4F60\u81F3\u591A\u80FD\u4E8E\u6B64\u9636\u6BB5\u53D1\u52A8\u4E00\u6B21\u7684\u6280\u80FD\uFF0C\u5176\u4E8E\u6B64\u9636\u6BB5\u8FD9\u4E9B\u6280\u80FD\u5931\u6548\uFF0C\u4F60\u83B7\u5F97\u8FD9\u4E9B\u6280\u80FD\u3002",
  dclongsong: "\u9F99\u8BF5",
  dclongsong_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u7136\u540E\u5176\u987B\u9009\u62E9\u5176\u6240\u6709\u7684\u53D1\u52A8\u65F6\u673A\u5305\u542B\u201C\u51FA\u724C\u9636\u6BB5\u201D\u7684\u6280\u80FD\uFF0C\u5176\u4E8E\u6B64\u9636\u6BB5\u8FD9\u4E9B\u6280\u80FD\u5931\u6548\uFF0C\u4F60\u83B7\u5F97\u8FD9\u4E9B\u6280\u80FD\u4E14\u81F3\u591A\u53EF\u4EE5\u53D1\u52A8\u4E00\u6B21\u3002",
  longsong: "\u9F99\u8BF5",
  longsong_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u6216\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u7EA2\u8272\u724C\uFF0C\u7136\u540E\u4F60\u672C\u9636\u6BB5\u83B7\u5F97\u5176\u53D1\u52A8\u65F6\u673A\u5305\u542B\u201C\u51FA\u724C\u9636\u6BB5\u201D\u7684\u4E00\u9879\u6280\u80FD\u4E14\u81F3\u591A\u53EF\u4EE5\u53D1\u52A8\u4E00\u6B21\u3002\u82E5\u5176\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u6280\u80FD\uFF0C\u5219\u6539\u4E3A\u968F\u673A\u83B7\u5F97\u4E00\u4E2A\u6EE1\u8DB3\u6761\u4EF6\u7684\u6280\u80FD\u3002",
  dc_mengda: "\u5B5F\u8FBE",
  dclibang: "\u5229\u508D",
  dclibang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6B63\u9762\u5411\u4E0A\u83B7\u5F97\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\u3002\u7136\u540E\u4F60\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E0E\u8FD9\u4E24\u5F20\u724C\u7684\u989C\u8272\u5747\u4E0D\u540C\uFF0C\u4F60\u4EA4\u7ED9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u4E24\u5F20\u724C\u6216\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u5426\u5219\u4F60\u83B7\u5F97\u5224\u5B9A\u724C\u5E76\u89C6\u4E3A\u5BF9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  dcwujie: "\u65E0\u8282",
  dcwujie_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4F7F\u7528\u65E0\u8272\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u8BA1\u5165\u4F7F\u7528\u6B21\u6570\u3002\u2461\u5176\u4ED6\u89D2\u8272\u6740\u6B7B\u4F60\u540E\u4E0D\u6267\u884C\u8EAB\u4EFD\u5956\u60E9\u3002",
  dc_jsp_guanyu: "\u65B0\u6740SP\u5173\u7FBD",
  dc_jsp_guanyu_prefix: "\u65B0\u6740SP",
  dcdanji: "\u5355\u9A91",
  dcdanji_info: "\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u533A\u57DF\u5185\u7684\u724C\u6570\u5927\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5C06\u4F53\u529B\u56DE\u590D\u81F3\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u7B49\u91CF\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u3016\u9A6C\u672F\u3017\u548C\u3016\u6012\u55D4\u3017\u3002",
  dcnuchen: "\u6012\u55D4",
  dcnuchen_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4EFB\u610F\u5F20\u8BE5\u82B1\u8272\u7684\u724C\uFF0C\u5BF9\u5176\u9020\u6210\u7B49\u91CF\u4F24\u5BB3\uFF1B2.\u83B7\u5F97\u8BE5\u89D2\u8272\u624B\u724C\u4E2D\u6240\u6709\u6B64\u82B1\u8272\u7684\u724C\u3002",
  dc_jikang: "\u65B0\u6740\u5D47\u5EB7",
  dc_jikang_prefix: "\u65B0\u6740",
  dcjuexiang: "\u7EDD\u54CD",
  dcjuexiang_info: "\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u5F03\u7F6E\u5176\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u3016\u6B8B\u97F5\u3017\u3002",
  dccanyun: "\u6B8B\u97F5",
  dccanyun_info: "\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u82E5\u5176\u88C5\u5907\u533A\u91CC\u7684\u724C\u6570\uFF1A\u5C0F\u4E8E\u4F60\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u5927\u4E8E\u4F60\uFF0C\u5176\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u7B49\u4E8E\u4F60\uFF0C\u5176\u6478\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A1\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  star_caoren: "\u661F\u66F9\u4EC1",
  star_caoren_prefix: "\u661F",
  starsujun: "\u8083\u519B",
  starsujun_info: "\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u724C\u65F6\uFF0C\u82E5\u4F60\u624B\u724C\u4E2D\u7684\u57FA\u672C\u724C\u548C\u975E\u57FA\u672C\u724C\u7684\u724C\u6570\u76F8\u7B49\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\u3002",
  starlifeng: "\u783A\u950B",
  starlifeng_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u672C\u56DE\u5408\u672A\u6709\u89D2\u8272\u4F7F\u7528\u8FC7\u7684\u989C\u8272\u7684\u624B\u724C\u5F53\u505A\u65E0\u6B21\u6570\u9650\u5236\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\u7684\u3010\u6740\u3011\u6216\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\u3002",
  star_yuanshu: "\u661F\u8881\u672F",
  star_yuanshu_prefix: "\u661F",
  starcanxi: "\u6B8B\u73BA",
  starcanxi_wangsheng: "\u5984\u751F",
  starcanxi_xiangsi: "\u5411\u6B7B",
  starcanxi_cancel: "\u5411\u6B7B",
  starcanxi_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u573A\u4E0A\u6240\u6709\u89D2\u8272\u7684\u52BF\u529B\u5BF9\u5E94\u7684\u201C\u73BA\u89D2\u201D\u6807\u8BB0\uFF08\u521D\u59CB\u52BF\u529B\u4E2D\u672A\u83B7\u5F97\u7684\u201C\u73BA\u89D2\u201D\u6807\u8BB0\u6539\u4E3A\u589E\u52A0\u7B49\u91CF\u7684\u4F53\u529B\u4E0A\u9650\uFF09\u3002\u2461\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u4E2A\u201C\u73BA\u89D2\u201D\u5BF9\u5E94\u52BF\u529B\u5E76\u9009\u62E9\u4EE5\u4E0B\u4E00\u9879\uFF1A1.\u5984\u751F\uFF1A\u672C\u8F6E\u88AB\u9009\u62E9\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1\u4E14\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u95F4\u7684\u8DDD\u79BB-1\uFF1B2.\u5411\u6B7B\uFF1A\u672C\u8F6E\u5176\u4ED6\u88AB\u9009\u62E9\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u56DE\u590D\u4F53\u529B\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u4E14\u6BCF\u56DE\u5408\u5BF9\u4F60\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\u65E0\u6548\u3002",
  starpizhi: "\u572E\u79E9",
  starpizhi_info: "\u9501\u5B9A\u6280\u3002\u2460\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u82E5\u4F60\u62E5\u6709\u8BE5\u89D2\u8272\u5BF9\u5E94\u7684\u201C\u73BA\u89D2\u201D\u6807\u8BB0\u4E14\u4F60\u672C\u8F6E\u53D1\u52A8\u3016\u6B8B\u73BA\u3017\u7684\u52BF\u529B\u4E0E\u5176\u76F8\u540C\uFF0C\u6216\u5176\u662F\u8BE5\u52BF\u529B\u6700\u540E\u4E00\u540D\u89D2\u8272\uFF0C\u4F60\u5931\u53BB\u4E4B\uFF0C\u7136\u540E\u6478X\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u6478X\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u672C\u5C40\u6E38\u620F\u5931\u53BB\u7684\u201C\u73BA\u89D2\u201D\u6807\u8BB0\u6570\uFF09",
  starzhonggu: "\u51A2\u9AA8",
  starzhonggu_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u6478\u724C\u9636\u6BB5\uFF0C\u82E5\u6E38\u620F\u8F6E\u6570\u5927\u4E8E\u7B49\u4E8E\u573A\u4E0A\u7684\u7FA4\u52BF\u529B\u89D2\u8272\u6570\uFF0C\u5219\u4F60\u989D\u5916\u6478\u4E24\u5F20\u724C\uFF0C\u5426\u5219\u4F60\u5C11\u6478\u4E00\u5F20\u724C\u3002",
  star_dongzhuo: "\u661F\u8463\u5353",
  star_dongzhuo_prefix: "\u661F",
  starweilin: "\u5A01\u4E34",
  starweilin_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u672A\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4E14\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u7684\u724C\u6570\u5927\u4E8E\u7B49\u4E8E\u5176\u4F53\u529B\u503C\uFF0C\u5219\u6B64\u4F24\u5BB3+1\u3002",
  starzhangrong: "\u638C\u620E",
  starzhangrong_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4EE4\u81F3\u591AX\u540D\u4F53\u529B\u503C\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u4EE4\u81F3\u591AX\u540D\u624B\u724C\u6570\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u6478\u7B49\u540C\u4E8E\u9009\u62E9\u89D2\u8272\u6570\u7684\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u8FD9\u4E9B\u89D2\u8272\u4E2D\u5B58\u5728\u672C\u56DE\u5408\u672A\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  starhaoshou: "\u8C6A\u9996",
  //starhaoshou_info:'主公技。①其他群势力角色使用【酒】结算完毕后，其可以令你回复1点体力。②当你处于濒死状态时，其他群势力角色可以将【酒】当作【桃】对你使用。',
  starhaoshou_info: "\u4E3B\u516C\u6280\u3002\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u4F7F\u7528\u3010\u9152\u3011\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u5176\u53EF\u4EE5\u4EE4\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  star_yuanshao: "\u661F\u8881\u7ECD",
  star_yuanshao_prefix: "\u661F",
  starxiaoyan: "\u785D\u7130",
  starxiaoyan_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5BF9\u6240\u6709\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\uFF0C\u7136\u540E\u8FD9\u4E9B\u89D2\u8272\u53EF\u4F9D\u6B21\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  starzongshi: "\u7EB5\u52BF",
  starzongshi_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u53EF\u5C55\u793A\u76EE\u6807\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF0C\u7136\u540E\u4F60\u5C06\u624B\u724C\u4E2D\u6240\u6709\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u5176\u4ED6\u724C\u5F53\u4F5C\u6B64\u724C\u4F7F\u7528\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\uFF0C\u4E14\u6B64\u724C\u81F3\u591A\u6307\u5B9A\u8F6C\u5316\u724C\u6570\u7684\u76EE\u6807\u3002",
  starjiaowang: "\u9A84\u5984",
  starjiaowang_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u8F6E\u6CA1\u6709\u89D2\u8272\u6B7B\u4EA1\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u53D1\u52A8\u3016\u785D\u7130\u3017\u3002",
  staraoshi: "\u50B2\u52BF",
  staraoshi_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5176\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u53D1\u52A8\u4E00\u6B21\u3016\u7EB5\u52BF\u3017\u3002",
  star_zhangchunhua: "\u661F\u5F20\u6625\u534E",
  star_zhangchunhua_prefix: "\u661F",
  starliangyan: "\u6881\u71D5",
  starliangyan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u6478/\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u4EE4\u5176\u5F03\u7F6E/\u6478\u7B49\u91CF\u7684\u724C\u3002\u7136\u540E\u82E5\u4F60\u4E0E\u5176\u624B\u724C\u6570\u76F8\u540C\uFF0C\u4EE5\u6B64\u6CD5\u6478\u724C\u7684\u89D2\u8272\u8DF3\u8FC7\u5176\u4E0B\u4E00\u4E2A\u5F03\u724C\u9636\u6BB5\u3002",
  starminghui: "\u660E\u6167",
  starminghui_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\uFF1A\u6700\u5C11\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF1B\u6700\u591A\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u5F03\u7F6E\u81F3\u4F60\u624B\u724C\u6570\u4E0D\u4E3A\u6700\u591A\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  star_sunshangxiang: "\u661F\u5B59\u5C1A\u9999",
  star_sunshangxiang_prefix: "\u661F",
  starsaying: "\u98D2\u5F71",
  starsaying_info: "\u6BCF\u8F6E\u6BCF\u79CD\u724C\u540D\u9650\u4E00\u6B21\uFF0C\u4F60\u9700\u8981\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E4B\uFF1B\u4F60\u9700\u8981\u4F7F\u7528\u3010\u6843\u3011\u6216\u3010\u9152\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6536\u56DE\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E4B\u3002",
  starjiaohao: "\u9A84\u8C6A",
  starjiaohao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u88C5\u5907\u533A\u724C\u6570\u4E0D\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u62FC\u70B9\uFF0C\u7136\u540E\u4F60\u53EF\u4EE4\u8D62\u7684\u89D2\u8272\u83B7\u5F97\u62FC\u70B9\u724C\u6216\u4EE4\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  liqueguosi: "\u674E\u5095\u90ED\u6C5C",
  xiongsuan: "\u51F6\u7B97",
  xiongsuan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u4F60\u6478\u4E09\u5F20\u724C\u3002\u82E5\u8BE5\u89D2\u8272\u4E0D\u4E3A\u4F60\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  star_sunjian: "\u661F\u5B59\u575A",
  star_sunjian_prefix: "\u661F",
  starruijun: "\u9510\u519B",
  starruijun_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u9996\u6B21\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u5176\u4E2D\u4E00\u540D\u76EE\u6807\u89D2\u8272\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C+1\uFF09\u3002\u76F4\u5230\u6B64\u9636\u6BB5\u7ED3\u675F\uFF0C\u9664\u5176\u5916\u7684\u5176\u4ED6\u89D2\u8272\u5747\u4E0D\u5728\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u4F60\u5BF9\u5176\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u5F53\u4F60\u5BF9\u5176\u9020\u6210\u975E\u9996\u6B21\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3\u503C\u6539\u4E3AY\uFF08Y\u4E3A\u4F60\u6B64\u9636\u6BB5\u4E0A\u6B21\u5BF9\u5176\u9020\u6210\u7684\u4F24\u5BB3\u503C+1\uFF0C\u81F3\u591A\u4E3A5\uFF09\u3002",
  stargangyi: "\u521A\u6BC5",
  stargangyi_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u6CA1\u6709\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011\u3002\u2461\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4EE5\u4F60\u4E3A\u76EE\u6807\u7684\u3010\u6843\u3011\u6216\u3010\u9152\u3011\u7684\u56DE\u590D\u503C+1\u3002",
  star_xiahouba: "\u661F\u590F\u4FAF\u9738",
  star_xiahouba_prefix: "\u661F",
  starweigu: "\u7EF4\u8C37",
  starweigu_info: "\u4F60\u4F7F\u7528\u4F24\u5BB3\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u6216\u6210\u4E3A\u4F24\u5BB3\u724C\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u53EF\u6307\u5B9A\u81EA\u5DF1\u4E3A\u76EE\u6807\uFF08toself\u4E3Atrue\u6216\u724C\u9762\u76EE\u6807\u5408\u6CD5\uFF09\u7684\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A1\u3001\u79FB\u52A8\u573A\u4E0A\u4E00\u5F20\u724C\uFF1B2\u3001\u4EE4\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u6240\u6709\u89D2\u8272\u4E5F\u6210\u4E3A\u6B64\u724C\u76EE\u6807\uFF08\u4E0D\u5305\u62EC\u6B64\u724C\u4F7F\u7528\u8005\uFF09\u3002\u6B64\u724C\u7ED3\u7B97\u540E\u82E5\u724C\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u4E24\u5F20\u724C\u3002",
  starjuefa: "\u7EDD\u4F10",
  starjuefa_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u201C\u7EF4\u8C37\u201D\u4E2D\u201C\u79FB\u52A8\u573A\u4E0A\u4E00\u5F20\u724C\u201D\u6539\u4E3A\u201C\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3\u201D\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F53\u4F60\u4E8E\u6B64\u671F\u95F4\u901A\u8FC7\u201C\u7EF4\u8C37\u201D\u6740\u6B7B\u89D2\u8272\u540E\uFF0C\u4F60\u5C06\u624B\u724C\u6570\u548C\u4F53\u529B\u503C\u8C03\u6574\u81F3\u4F53\u529B\u4E0A\u9650\uFF1B\u82E5\u4E8E\u6B64\u671F\u95F4\u4F60\u672A\u6740\u6B7B\u8FC7\u89D2\u8272\uFF0C\u6548\u679C\u7ED3\u675F\u65F6\u4F60\u5931\u53BB\u6240\u6709\u4F53\u529B\u3002",
  star_zhangzhao: "\u661F\u5F20\u662D",
  star_zhangzhao_prefix: "\u661F",
  starzhongyan: "\u5FE0\u8A00",
  starzhongyan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C55\u793A\u724C\u5806\u9876\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4E00\u5F20\u624B\u724C\u4E0E\u5176\u4E2D\u4E00\u5F20\u724C\u4EA4\u6362\u3002\u7136\u540E\u82E5\u8FD9\u4E9B\u724C\u989C\u8272\u76F8\u540C\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u83B7\u5F97\u573A\u4E0A\u4E00\u5F20\u724C\u3002\u7136\u540E\u82E5\u8BE5\u89D2\u8272\u4E0D\u4E3A\u4F60\uFF0C\u4F60\u6267\u884C\u5176\u672A\u6267\u884C\u7684\u4E00\u9879\u3002",
  starjinglun: "\u7ECF\u7EB6",
  starjinglun_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u8DDD\u79BB1\u4EE5\u5185\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478X\u5F20\u724C\u5E76\u5BF9\u5176\u53D1\u52A8\u3016\u5FE0\u8A00\u3017\uFF08X\u4E3A\u5176\u88C5\u5907\u533A\u7684\u724C\u6570\uFF09\u3002",
  chezhou: "\u8F66\u80C4",
  dcshefu: "\u6151\u4F0F",
  dcshefu_mark1: "\u6151\u4F0F1",
  dcshefu_mark2: "\u6151\u4F0F2",
  dcshefu_mark3: "\u6151\u4F0F3",
  dcshefu_mark4: "\u6151\u4F0F4",
  dcshefu_mark5: "\u6151\u4F0F5",
  dcshefu_info: "\u9501\u5B9A\u6280\u3002\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272/\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u724C\u7684\u4F24\u5BB3\u57FA\u6570\u6539\u4E3AX\uFF08X\u4E3A\u6B64\u724C\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\u6700\u8FD1\u4E00\u6B21\u88AB\u4F24\u5BB3\u6765\u6E90\u83B7\u5F97\u540E\u81F3\u73B0\u5728\u7ECF\u8FC7\u7684\u8F6E\u6B21\u6570\u4E4B\u548C\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  dcpigua: "\u62AB\u6302",
  dcpigua_info: "\u5F53\u4F60\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u8D85\u8FC71\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u81F3\u591A\u7B49\u540C\u4E8E\u6E38\u620F\u8F6E\u6B21\u7684\u724C\uFF0C\u8FD9\u4E9B\u724C\u672C\u56DE\u5408\u4E0D\u8BA1\u5165\u4F60\u7684\u624B\u724C\u4E0A\u9650\u3002",
  hansong: "\u97E9\u5D69",
  dcyinbi: "\u9690\u907F",
  dcyinbi_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u624B\u724C\u4E0A\u9650\u4E0E\u573A\u4E0A\u624B\u724C\u4E0A\u9650\u6700\u591A\u7684\u89D2\u8272\u76F8\u540C\u3002\u2461\u82E5\u6CA1\u6709\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\u6570\u4E0E\u4F60\u76F8\u7B49\uFF0C\u5219\u4F60\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u3002",
  dcshuaiyan: "\u7387\u8A00",
  dcshuaiyan_info: "\u2460\u5176\u4ED6\u89D2\u8272\u7684\u6478\u724C\u9636\u6BB5\u6216\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u624B\u724C\u6570\u4E0E\u4F60\u76F8\u7B49\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u6216\u6478\u4E00\u5F20\u724C\u3002\u2461\u4F60\u7684\u6478\u724C\u9636\u6BB5\u6216\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u53EF\u4EE5\u6478X\u5F20\u724C\uFF08X\u4E3A\u624B\u724C\u6570\u4E0E\u4F60\u76F8\u540C\u7684\u89D2\u8272\u6570\uFF09\u3002",
  matie: "\u9A6C\u94C1",
  dczhuiwang: "\u8FFD\u4EA1",
  dczhuiwang_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8BA1\u7B97\u4F53\u529B\u503C\u5C0F\u4E8E\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u7684\u8DDD\u79BB\u89C6\u4E3A1\u3002",
  dcquxian: "\u9A71\u9669",
  dcquxian_info: "\u56DE\u5408\u5F00\u59CB\u4E0E\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u5176\u7684\u89D2\u8272\u53EF\u4EE5\u4F9D\u6B21\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6BCF\u6709\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u4F60\u4FBF\u5728\u6240\u6709\u3010\u6740\u3011\u7ED3\u7B97\u540E\u6478\u4E00\u5F20\u724C\u3002\u82E5\u5176\u672A\u4EE5\u6B64\u6CD5\u53D7\u5230\u4F24\u5BB3\uFF0C\u8FD9\u4E9B\u89D2\u8272\u4E2D\u672A\u4F7F\u7528\u3010\u6740\u3011\u7684\u89D2\u8272\u5931\u53BBX\u70B9\u4F53\u529B\uFF08X\u4E3A\u8FD9\u4E9B\u89D2\u8272\u4E2D\u4F7F\u7528\u3010\u6740\u3011\u7684\u89D2\u8272\u6570\uFF09\u3002",
  star_xunyu: "\u661F\u8340\u5F67",
  star_xunyu_prefix: "\u661F",
  staranshu: "\u5B89\u5EB6",
  staranshu_info: "\u2460\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u5C06\u5F03\u724C\u5806\u4E2D\u4E0D\u540C\u724C\u540D\u7684\u57FA\u672C\u724C\u5404\u4E00\u5F20\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u4E94\u8C37\u4E30\u767B\u3011\uFF08\u4ECE\u4F60\u6216\u4E00\u540D\u5DF2\u53D7\u4F24\u89D2\u8272\u5F00\u59CB\u7ED3\u7B97\uFF09\uFF1B\u2461\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u6709\u89D2\u8272\u672C\u56DE\u5408\u5931\u53BB\u4E86\u4E0A\u8F6E\u56E0\u3016\u5B89\u5EB6\u3017\u2460\u83B7\u5F97\u7684\u724C\uFF0C\u4F60\u53EF\u4EE4\u5176\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09\u3002",
  starkuangzuo: "\u5321\u795A",
  starkuangzuo_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272A\u83B7\u5F97\u3016\u627F\u5949\u3017\uFF08\u82E5\u5176\u4E3A\u4E3B\u516C\u4E14\u6CA1\u6709\u4E3B\u516C\u6280\uFF0C\u5176\u989D\u5916\u83B7\u5F97\u3016\u7EDF\u836B\u3017\uFF09\uFF0C\u7136\u540E\u4EE4\u53E6\u4E00\u540D\u89D2\u8272B\u5C06\u6BCF\u79CD\u82B1\u8272\u7684\u724C\u5404\u4E00\u5F20\u7F6E\u4E8EA\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u5321\u795A\u201D\u3002",
  starchengfeng: "\u627F\u5949",
  starchengfeng_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272/\u9ED1\u8272\u201C\u5321\u795A\u201D\u724C\u5F53\u4F5C\u3010\u95EA\u3011/\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u5BF9\u5373\u5C06\u5BF9\u4F60\u751F\u6548\u7684\u724C\u4F7F\u7528\u3002\u6B64\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u4F60\u7684\u201C\u5321\u795A\u201D\u724C\u5305\u542B\u989C\u8272\u6570\u5C11\u4E8E2\uFF0C\u4F60\u53EF\u4EE5\u5C06\u724C\u5806\u9876\u4E00\u5F20\u724C\u5F53\u4F5C\u201C\u5321\u795A\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u3002",
  startongyin: "\u7EDF\u836B",
  startongyin_info: "\u4E3B\u516C\u6280\uFF0C\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F24\u5BB3\u6765\u6E90\u4E0E\u4F60\u52BF\u529B\u76F8\u540C/\u4E0D\u540C\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6B64\u724C/\u5176\u4E00\u5F20\u724C\u5F53\u4F5C\u201C\u5321\u795A\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u3002",
  star_fazheng: "\u661F\u6CD5\u6B63",
  star_fazheng_prefix: "\u661F",
  starzhiji: "\u77E5\u673A",
  starzhiji_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\u5E76\u5C06\u624B\u724C\u6570\u6478\u81F3\u4E94\u5F20\uFF0C\u7136\u540E\u82E5\u4F60\u5F03\u7F6E\u7684\u724C\u6570\u4E0E\u4F60\u6478\u7684\u724C\u6570\u4E4B\u5DEEX\uFF1A\u5927\u4E8E0\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u81F3\u591AX\u540D\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u7B49\u4E8E0\uFF0C\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u724C\u65E0\u6CD5\u88AB\u54CD\u5E94\uFF1B\u5C0F\u4E8E0\uFF0C\u4F60\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+2\u3002",
  staranji: "\u8C19\u8BA1",
  staranji_info: "\u9501\u5B9A\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u6B64\u82B1\u8272\u7684\u724C\u672C\u8F6E\u6E38\u620F\u4F7F\u7528\u7684\u552F\u4E00\u6700\u5C11\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  star_dingfeng: "\u661F\u4E01\u5949",
  star_dingfeng_prefix: "\u661F",
  stardangchen: "\u8361\u5C18",
  stardangchen_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u4EA4\u7ED9\u4F60\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u5176\u4EA4\u7ED9\u4F60\u7684\u724C\u6570\uFF09\u3002\u82E5\u4F60\u56E0\u6B64\u5F03\u724C\uFF0C\u5219\u5F53\u4F60\u4E8E\u672C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u5176\u4E3A\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7684\u70B9\u6570\u4E3AX\u7684\u500D\u6570\uFF0C\u5219\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\u3002",
  starjianyu: "\u7FE6\u7FBD",
  starjianyu_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u5728\u4F60\u56DE\u5408\u5185\u5931\u53BB\u88C5\u5907\u533A\u7684\u724C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  star_wenchou: "\u661F\u6587\u4E11",
  star_wenchou_prefix: "\u661F",
  starlianzhan: "\u8FDE\u6218",
  starlianzhan_info: "\u5F53\u4F60\u4F7F\u7528\u4F24\u5BB3\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4E3A\u6B64\u724C\u589E\u52A0\u4E00\u4E2A\u76EE\u6807\uFF1B\u2461\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u82E5\u6B64\u724C\u9020\u6210\u4F24\u5BB3\u7684\u6B21\u6570\uFF1A\u4E3A2\uFF0C\u4F60\u53EF\u4EE5\u56DE\u590D1\u70B9\u4F53\u529B\uFF08\u82E5\u4F60\u672A\u53D7\u4F24\u5219\u6539\u4E3A\u6478\u4E24\u5F20\u724C\uFF09\uFF1B\u4E3A0\uFF0C\u76EE\u6807\u89D2\u8272\u4F9D\u6B21\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u540C\u540D\u724C\u3002",
  starweiming: "\u5A01\u540D",
  starweiming_info: "\u9501\u5B9A\u6280\uFF0C\u4F53\u529B\u503C\u5C0F\u4E8E\u4F60\u6216\u672C\u8F6E\u53D7\u5230\u8FC7\u4F60\u9020\u6210\u4F24\u5BB3\u7684\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u5176\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6240\u6709\u6761\u4EF6\u540C\u65F6\u6EE1\u8DB3\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  star_yanliang: "\u661F\u989C\u826F",
  star_yanliang_prefix: "\u661F",
  starjizhan: "\u6025\u6218",
  starjizhan_info: "\u4F60\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u9996\u5F20\u4F24\u5BB3\u724C\u6307\u5B9A\u9996\u4E2A\u76EE\u6807\u540E\uFF0C\u53EF\u4EE4\u6B64\u724C\u5BF9\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u9020\u6210\u4F24\u5BB3+2\uFF08\u4F60\u672C\u56DE\u5408\u6B64\u524D\u6BCF\u4F7F\u7528\u8FC7\u4E00\u5F20\u975E\u4F24\u5BB3\u724C\uFF0C\u6B64\u6570\u503C-1\uFF09\uFF1B\u82E5\u6B64\u724C\u7ED3\u7B97\u540E\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5176\u5BF9\u4F60\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  starcuxia: "\u4FC3\u72ED",
  starcuxia_info: "\u9501\u5B9A\u6280\uFF0C\u4F53\u529B\u503C\u5927\u4E8E\u4F60\u6216\u672C\u8F6E\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u5176\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6240\u6709\u6761\u4EF6\u540C\u65F6\u6EE1\u8DB3\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  star_zhangrang: "\u661F\u5F20\u8BA9",
  star_zhangrang_prefix: "\u661F",
  starduhai: "\u8839\u5BB3",
  starduhai_info: "\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u79CD\u82B1\u8272\uFF0C\u7136\u540E\u4EE4\u5176\u589E\u52A0\u6B64\u82B1\u8272\u7684\u300C\u8839\u300D\u6807\u8BB0\u3002\u8BE5\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u624B\u724C\u4E2D\u6709\u4E0E\u300C\u8839\u300D\u82B1\u8272\u76F8\u540C\u7684\u724C\uFF0C\u5219\u5176\u5931\u53BB\u5BF9\u5E94\u82B1\u8272\u6570\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u79FB\u53BB\u8FD9\u4E9B\u82B1\u8272\u7684\u300C\u8839\u300D\u3002",
  starlingse: "\u4EE4\u8272",
  starlingse_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u968F\u673A\u83B7\u5F97\u8BE5\u89D2\u8272\u4E0E\u6B64\u724C\u7C7B\u578B\u76F8\u540C\u7684\u4E24\u5F20\u724C\uFF0C\u4E0D\u8DB3\u4E24\u5F20\u5219\u89C6\u4E3A\u5176\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011 \u3002\u82E5\u6B64\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\u3002",
  star_taishici: "\u661F\u592A\u53F2\u6148",
  star_taishici_prefix: "\u661F",
  starchongwei: "\u91CD\u56F4",
  starchongwei_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB+3\u3002\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u6B64\u6570\u503C-1\uFF0C\u51CF\u5C11\u81F30\u65F6\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4F53\u529B\u503C\u5F20\u724C\uFF0C\u4FEE\u6539\u3016\u51B2\u963B\u3017\u5E76\u5931\u53BB\u6B64\u6280\u80FD\u3002",
  starchongzu: "\u51B2\u963B",
  starchongzu_info: "\u4F60\u4F7F\u7528\u6307\u5B9A\u81EA\u5DF1\u4E3A\u76EE\u6807\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u53EF\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F60\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\uFF1B2.\u6478\u4E24\u5F20\u724C\u4E14\u6B64\u9879\u672C\u56DE\u5408\u5931\u6548\u3002",
  starchongzu_rewrite: "\u51B2\u963B\xB7\u6539",
  starchongzu_rewrite_info: "\u4F60\u4F7F\u7528\u6307\u5B9A\u81EA\u5DF1\u4E3A\u76EE\u6807\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u53EF\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F60\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u65E0\u8DDD\u79BB\u6B21\u6570\u9650\u5236\uFF1B2.\u6478\u4E24\u5F20\u724C\u4E14\u6B64\u9879\u672C\u56DE\u5408\u5931\u6548\uFF1B3.\u4F60\u4E0B\u6B21\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u53EF\u5BF9\u5176\u4E2D\u4E00\u4E2A\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  star_jiangwan: "\u661F\u848B\u742C",
  star_jiangwan_prefix: "\u661F",
  starzhenting: "\u9547\u5EAD",
  starzhenting_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u81F3\u5C11\u4E24\u540D\u89D2\u8272\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u672C\u56DE\u5408\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\uFF1B2.\u4EE4\u672C\u56DE\u5408\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u4E24\u5F20\u724C\u3002",
  starchiguo: "\u6301\u56FD",
  starchiguo_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u5E95\u4E09\u5F20\u724C\uFF0C\u672C\u9636\u6BB5\u4F60\u4F7F\u7528\u4E00\u5F20\u724C\u65F6\uFF0C\u4EAE\u51FA\u724C\u5806\u5E95\u4E00\u5F20\u724C\uFF0C\u82E5\u4E24\u5F20\u724C\u82B1\u8272\u76F8\u540C\uFF0C\u4F60\u4E3A\u4F60\u4F7F\u7528\u7684\u724C\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807\uFF08\u76EE\u6807\u6570\u81F3\u5C11\u4E3A1\uFF09\uFF0C\u7136\u540E\u5C06\u6B64\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF1B\u5426\u5219\u4F60\u5C06\u4EAE\u51FA\u724C\u4EA4\u7ED9\u4E00\u540D\u76EE\u6807\u89D2\u8272\u3002",
  cuilie: "\u5D14\u70C8",
  dczijue: "\u8D40\u7235",
  dczijue_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u58F0\u660E2-4\u4E2D\u7684\u4E00\u4E2A\u6570\u5B57\uFF0C\u4F60\u53EF\u4EA4\u7ED9\u5176X\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB\u548C\u4F60\u7684\u62FC\u70B9\u724C\u70B9\u6570+X\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u4E14\u4F60\u62FC\u70B9\u65F6\u6478\u4E00\u5F20\u724C\uFF1B\u82E5\u4F60\u672A\u4EA4\u7ED9\u5176\u724C\uFF0C\u5219\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u58F0\u660E\u7684\u6570\u5B57\uFF09\u3002",
  dcchibi: "\u65A5\u907F",
  dcchibi_info: "\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u8BA1\u7B97\u8DDD\u79BB\u5927\u4E8E1\u7684\u89D2\u8272\u4E3A\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4E0E\u5176\u62FC\u70B9\uFF1A\u82E5\u4F60\u8D62\uFF0C\u4F60\u4EE4\u6B64\u724C\u65E0\u6548\u5E76\u83B7\u5F97\u6B64\u724C\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u6210\u4E3A\u6B64\u724C\u7684\u989D\u5916\u76EE\u6807\u4E14\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548\u3002",
  dc_yanxiang: "\u65B0\u6740\u960E\u8C61",
  dc_yanxiang_prefix: "\u65B0\u6740",
  dcyuzheng: "\u8C15\u8BE4",
  dcyuzheng_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u9879\u5404\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u5C06\u624B\u724C\u6570\u8C03\u6574\u81F3\u4E0E\u5168\u573A\u6700\u5C11\u89D2\u8272\u76F8\u540C\uFF0C\u672C\u8F6E\u4E0BX\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u724C\u540E\u6478\u4E24\u5F20\u724C\uFF08X\u4E3A\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\uFF09\uFF1B2.\u6478\u7B49\u540C\u4E8E\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF08\u81F3\u591A\u4E3A5\uFF09\uFF0C\u672C\u8F6E\u589E\u52A0\u7B49\u91CF\u624B\u724C\u4E0A\u9650\uFF0C\u4E14\u672C\u8F6E\u81F3\u591A\u53EF\u4EE5\u518D\u4F7F\u7528\u7B49\u91CF\u5F20\u724C\u3002",
  dcyxsuishi: "\u9083\u8BC6",
  dcyxsuishi_info: "\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u5176\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u4EE5\u58F0\u660E\u4E00\u79CD\u4F24\u5BB3\u724C\u724C\u540D\uFF0C\u5176\u53EF\u5C06\u4E00\u5F20\u724C\u5F53\u6B64\u724C\u4F7F\u7528\uFF0C\u82E5\u6B64\u724C\u9020\u6210\u4F24\u5BB3\uFF0C\u53D7\u5230\u4F24\u5BB3\u7684\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u4E0E\u9020\u6210\u4F24\u5BB3\u7684\u724C\u989C\u8272\u76F8\u540C\u7684\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F\u3002",
  star_zhanghe: "\u661F\u5F20\u90C3",
  star_zhanghe_prefix: "\u661F",
  starjunxi: "\u5CFB\u88AD",
  starjunxi_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u8BB0\u5F55\u4F60\u7684\u624B\u724C\u6570\uFF1B\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u8BE5\u89D2\u8272\u987B\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B\uFF08\u5F03\u7F6E\u724C\u6570\u4E0E\u4F53\u529B\u503C\u4E4B\u548C\u4E3AX\uFF09\uFF0C\u82E5X\u7B49\u4E8E0\uFF0C\u4F60\u5F03\u7F6E\u4E24\u5F20\u724C\uFF08X\u4E3A\u4F60\u5F53\u524D\u624B\u724C\u6570\u4E0E\u8BB0\u5F55\u503C\u7684\u5DEE\u503C\uFF09\u3002",
  starjixian: "\u673A\u5148",
  starjixian_info: "\u82E5\u4F60\u56DE\u5408\u7684\u7B2C\u4E00\u4E2A\u51FA\u724C\u9636\u6BB5\u6CA1\u6709\u4F7F\u7528\u57FA\u672C\u548C\u9526\u56CA\u724C\uFF0C\u5219\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u540E\u4F60\u53EF\u4EE5\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u51FA\u724C\u9636\u6BB5\uFF0C\u6B64\u9636\u6BB5\u4F60\u4E0D\u80FD\u4F7F\u7528\u88C5\u5907\u724C\u3002",
  old_starjixian: "\u673A\u5148",
  old_starjixian_info: "\u9501\u5B9A\u6280\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u987B\u8C03\u6574\u672C\u56DE\u5408\u989D\u5B9A\u9636\u6BB5\u7684\u987A\u5E8F\uFF08\u4E0D\u53EF\u4E0E\u4E0A\u56DE\u5408\u76F8\u540C\uFF09\u3002",
  star_zhangsong: "\u661F\u5F20\u677E",
  star_zhangsong_prefix: "\u661F",
  starxisong: "\u6089\u8BF5",
  starxisong_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u89C2\u770B\u5176\u624B\u724C\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u58F0\u660E\u4E00\u4E2A\u7C7B\u522B\u3001\u82B1\u8272\u548C\u70B9\u6570\u5E76\u5C55\u793A\u5176\u624B\u724C\u3002\u82E5\u5176\u4E2D\u6709\u5B8C\u5168\u7B26\u5408\u4F60\u58F0\u660E\u7684\u724C\uFF0C\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\uFF0C\u7136\u540E\u5176\u5F03\u7F6E\u6B64\u724C\uFF0C\u82E5\u4F60\u80FD\u4F7F\u7528\u5219\u4F7F\u7528\u4E4B\u3002",
  starfanglang: "\u653E\u6D6A",
  starfanglang_info: "\u2460\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u6B64\u9636\u6BB5\u6478\u5230\u7684\u724C\uFF0C\u7136\u540E\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u5F53\u4F60\u6BCF\u56DE\u5408\u4F7F\u7528\u6216\u6253\u51FA\u7B2C\u4E00\u5F20\u9664\u5C55\u793A\u724C\u5916\u7684\u724C\u65F6\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u6B64\u724C\u4E0E\u5C55\u793A\u724C\u7C7B\u522B\u3001\u82B1\u8272\u3001\u70B9\u6570\u76F8\u540C\u7684\u9879\u6570\uFF09\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5F03\u724C\u5806\u4E2D\u4E0E\u6B64\u724C\u7C7B\u522B\u3001\u70B9\u6570\u3001\u82B1\u8272\u76F8\u540C\u7684\u724C\u5404\u4E00\u5F20\u3002",
  caobao: "\u66F9\u8C79",
  yanjiu: "\u538C\u9152",
  yanjiu_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u82E5X\u4E3A0\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u5426\u5219\u4F60\u5931\u53BBX\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E0B\u6B21\u53D7\u5230\u3010\u6740\u3011\u7684\u4F24\u5BB3+1\u3002\uFF08X\u4E3A\u4F60\u672C\u8F6E\u4F7F\u7528\u7684\u3010\u9152\u3011\u6570\u91CF\uFF09",
  poyin: "\u8FEB\u996E",
  poyin_info: "\u9501\u5B9A\u6280\u3002\u2460\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u6478\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u5176\u4E2D\u4F53\u529B\u503C\u6216\u5DF2\u635F\u5931\u4F53\u529B\u503C\u5F20\u724C\u89C6\u4E3A\u3010\u9152\u3011\u3002\u2461\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u624B\u724C\u6700\u591A\u7684\u89D2\u8272\u731C\u6D4B\u4F60\u624B\u724C\u4E2D\u7684\u3010\u9152\u3011\u662F\u5426\u591A\u4E8E\u5176\u4F59\u624B\u724C\uFF0C\u82E5\u5176\u731C\u5BF9\uFF0C\u5219\u5176\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u5426\u5219\u4F60\u53EF\u4EE5\u91CD\u94F8\u4EFB\u610F\u5F20\u724C\u3002"
};
const characterTitles = {
  star_zhugejin: "\u6000\u7389\u4E4B\u81E3",
  caobao: "\u676F\u76CF\u6E38\u795E",
  star_zhangsong: "\u4E4C\u9E4A\u6298\u69C1",
  star_zhanghe: "\u6CB3\u5317\u4E4B\u5EAD\u67F1",
  dc_yanxiang: "\u51A2\u4E2D\u9E23\u9E2E",
  cuilie: "\u9547\u7EB2\u8D23\u50ED",
  star_jiangwan: "\u8BAC\u5FE0\u8D5E\u4E1A",
  star_yanliang: "\u72F0\u98A4\u56DB\u65B9",
  lijue: "\u5978\u8C0B\u6076\u52C7",
  zhangji: "\u6B66\u5A01\u96C4\u8C6A",
  fanchou: "\u5EB8\u751F\u53D8\u96BE",
  guosi: "\u515A\u8C7A\u4E3A\u8650",
  lvkai: "\u94C1\u5FC3\u53F8\u5357",
  zhanggong: "\u897F\u57DF\u957F\u6B4C",
  weiwenzhugezhi: "\u5E06\u81F3\u5937\u6D32",
  sp_liuqi: "\u5C45\u5916\u800C\u5B89",
  xf_tangzi: "\u5DE5\u5B66\u4E4B\u5947\u624D",
  gz_xf_huangquan: "\u9053\u7EDD\u6B8A\u9014",
  xf_huangquan: "\u9053\u7EDD\u6B8A\u9014",
  gz_xf_sufei: "\u4E0E\u5B50\u540C\u888D",
  xf_sufei: "\u4E0E\u5B50\u540C\u888D",
  xinpi: "\u4E00\u8282\u8083\u516D\u519B",
  lisu: "\u9B54\u4F7F",
  zhangwen: "	\u51B2\u5929\u5B64\u9E6D",
  xushao: "\u8BC6\u4EBA\u8BFB\u5FC3",
  mangyachang: "\u622A\u5934\u86EE\u950B",
  xugong: "\u72EC\u8BA1\u51FB\u6D41",
  zhangchangpu: "\u77DC\u4E25\u660E\u8BAD",
  sp_zhanghe: "\u540D\u95E8\u7684\u6881\u67F1",
  xunchen: "\u5355\u950B\u8C0B\u5B64\u57CE",
  sp_shenpei: "\u603B\u5E55\u5E9C",
  gaolan: "\u8BFD\u6B87\u4E4B\u67F1",
  lvkuanglvxiang: "\u6570\u5408\u65A9\u5C06",
  chunyuqiong: "\u897F\u56ED\u53F3\u6821\u5C09",
  sp_xuyou: "\u6043\u624D\u50B2\u7269",
  sp_zhangliao: "\u529F\u679C\u663E\u540D",
  caobuxing: "\u4E00\u70B9\u987B\u5F25",
  re_maliang: "\u6587\u7ECF\u52E4\u7C7B",
  zhujun: "\u5F81\u65E0\u7591\u8651",
  liuhong: "\u6C49\u7075\u5E1D",
  re_hejin: "\u8272\u5389\u5185\u834F",
  ol_dingyuan: "\u517B\u864E\u4E3A\u60A3",
  wangrong: "\u7075\u6000\u7687\u540E",
  dongxie: "\u6697\u591C\u8C7A\u72D0",
  re_hansui: "\u96C4\u8E1E\u5317\u7586",
  re_quyi: "\u540D\u95E8\u7684\u9A81\u5C06",
  hanfu: "\u5EA6\u52BF\u6047\u7136",
  zhaozhong: "\u9A84\u7EB5\u7A83\u5E78",
  re_taoqian: "\u81BA\u79C9\u6E29\u4EC1",
  caosong: "\u4F9D\u6743\u5F3C\u5B50",
  liangxing: "\u51F6\u8C7A\u63A0\u8C79",
  zhangmiao: "\u82D4\u5C91\u5F80\u5374",
  re_niujin: "\u65B0\u6740\u725B\u91D1",
  duanwei: "\u51C9\u56FD\u4E4B\u82F1",
  zhangheng: "\u623E\u9E58\u67AD\u9E70",
  tangji: "\u5F18\u519C\u738B\u5983",
  re_dongcheng: "\u626C\u4E49\u8A93\u8BDB",
  re_hucheer: "\u60E9\u5978\u9664\u6076",
  qiuliju: "\u4E4C\u4E38\u738B",
  re_zoushi: "\u60D1\u5FC3\u4E4B\u9B45",
  caoanmin: "\u5C65\u8584\u4E34\u6DF1",
  dufuren: "\u6C9B\u738B\u592A\u5983",
  re_nanhualaoxian: "\u4ED9\u4EBA\u6307\u8DEF",
  zhangning: "\u5927\u8D24\u540E\u4EBA",
  xinping: "\u5168\u5FE0\u6298\u8282",
  hanmeng: "\u9525\u950B\u4E0D\u865E",
  re_pangdegong: "\u5FB7\u61FF\u4E3E\u4E16",
  haomeng: "\u6096\u864E\u4E4B\u4F25",
  yanfuren: "\u971C\u5929\u8584\u88F3",
  licaiwei: "\u557C\u96E8\u5B64\u9E2F",
  dc_zhuling: "\u826F\u5C06\u4E4B\u4E9A",
  yanrou: "\u51A0\u7389\u5578\u5317",
  qinyilu: "\u5C18\u57A2\u7C83\u7CE0",
  fengfang: "\u76D1\u5F7B\u4EAC\u5E08",
  bianxi: "\u4F0F\u9F9B\u86C7\u5F71",
  niufu: "\u9B54\u90CE",
  dc_huban: "\u8840\u706B\u7167\u8DEF",
  wangwei: "\u82CD\u5FC3\u8F9F\u9053",
  dc_zhaoy\u01CEn: "\u626C\u5386\u5E72\u529F",
  mushun: "\u75BE\u98CE\u52B2\u8349",
  liyixiejing: "\u8E35\u8E51\u88AD\u8FDB",
  dc_hujinding: "\u6000\u5B50\u6C42\u601C",
  shiyi: "\u6E05\u606A\u8D1E\u4F50",
  sunlang: "\u6076\u60EE\u8FDC\u5F79",
  sunhuan: "\u627C\u9F99\u51B3\u9669",
  gu\u0101nning: "\u627F\u4E49\u79C9\u6587",
  dc_mengda: "\u636E\u56FD\u5411\u5DF1",
  dc_jsp_guanyu: "\u6C49\u5BFF\u4EAD\u4FAF",
  dc_jikang: "\u767B\u9AD8\u8FDC\u671B",
  //疑似被购卡雪藏起来的新杀嵇康，只能用皮肤称号了
  star_caoren: "\u4F0F\u6CE2\u56DB\u65B9",
  star_yuanshu: "\u72C2\u8C94\u7316\u8C85",
  star_dongzhuo: "\u5343\u91CC\u8349\u7684\u9B54\u9600",
  star_yuanshao: "\u718F\u707C\u7FA4\u9B54",
  star_zhangchunhua: "\u7691\u96EA\u768E\u6708",
  star_sunshangxiang: "\u9E33\u8896\u8854\u5251\u73EE",
  liqueguosi: "\u72AF\u795A\u503E\u7978",
  star_sunjian: "\u7834\u864F\u5C06\u519B",
  star_xiahouba: "\u7B8D\u56F4\u6297\u5C3D",
  star_zhangzhao: "\u5FE0\u8B07\u65B9\u76F4",
  chezhou: "\u5F53\u8F66\u87B3\u81C2",
  junk_zhangrang: "\u5BA6\u52BF\u63A7\u6743",
  hansong: "\u695A\u56FD\u4E4B\u671B",
  matie: "\u7EE7\u5FD7\u4F0F\u6CE2",
  star_xunyu: "\u6000\u5FE0\u5FF5\u6CBB",
  star_fazheng: "\u5B9A\u519B\u4F50\u529F",
  star_dingfeng: "\u5ED3\u6E05\u9636\u965B",
  star_wenchou: "\u5914\u5A01\u5929\u4E0B",
  star_zhangrang: "\u6597\u7B72\u7A7F\u7AAC",
  star_taishici: "\u4FE1\u4E49\u4E3A\u5148",
  tongyuan: "\u84EC\u83B1\u67AA\u795E\u6563\u4EBA",
  sp_mifangfushiren: "\u8FDB\u9000\u7EF4\u8C37"
};
const characterIntro = {
  cuilie: "\u5D14\u70C8\uFF08\uFF1F\u2014192\u5E746\u670828\u65E5\uFF09\uFF0C\u5B57\u5A01\u8003\uFF0C\u5180\u5DDE\u535A\u9675\u90E1\u5B89\u5E73\u53BF\uFF08\u4ECA\u6CB3\u5317\u7701\u5B89\u5E73\u53BF\uFF09\u4EBA\u3002\u4E1C\u6C49\u5927\u81E3\u3001\u540D\u58EB\u3002\u4E2D\u5E73\u4E8C\u5E74\uFF08185\u5E74\uFF09\uFF0C\u8017\u8D39\u4E94\u767E\u4E07\u94B1\uFF0C\u62C5\u4EFB\u53F8\u5F92\u3002\u4E2D\u5E73\u56DB\u5E74\uFF0C\u8FC1\u592A\u5C09\u3002\u521D\u5E73\u5143\u5E74\uFF08190\u5E74\uFF09\uFF0C\u53D7\u7D2F\u4E8E\u513F\u5B50\u5D14\u94A7\u8BA8\u4F10\u8463\u5353\uFF0C\u902E\u6355\u5165\u72F1\u3002\u521D\u5E73\u4E09\u5E74\uFF08192\u5E74\uFF09\u56DB\u6708\uFF0C\u8463\u5353\u53D7\u8BDB\uFF0C\u5D14\u70C8\u91CA\u653E\u51FA\u72F1\uFF0C\u62C5\u4EFB\u57CE\u95E8\u6821\u5C09\u3002\u540C\u5E74\u516D\u6708\uFF0C\u674E\u5095\u4E0E\u90ED\u6C5C\u7387\u9886\u51C9\u5DDE\u519B\u653B\u7834\u957F\u5B89\uFF0C\u5D14\u70C8\u6218\u6B7B\u3002\u5D14\u70C8\u6709\u6587\u624D\uFF0C\u6240\u8457\u8BD7\u3001\u4E66\u3001\u6559\u3001\u9882\u7B49\u51E1\u56DB\u7BC7\u3002",
  liqueguosi: "\u8BF7\u5206\u522B\u67E5\u770B\u300C\u674E\u5095\u300D\u548C\u300C\u90ED\u6C5C\u300D\u7684\u6B66\u5C06\u4ECB\u7ECD\u3002",
  tangji: "\u5510\u59EC\uFF0C\u4F1A\u7A3D\u592A\u5B88\u5510\u7441\u5973\uFF0C\u5F18\u519C\u6000\u738B\u5218\u8FA9\u7684\u5983\u5B50\u3002\u5218\u8FA9\u6B7B\u540E\uFF0C\u5510\u59EC\u56DE\u5F52\u6545\u91CC\uFF0C\u56E0\u8282\u70C8\u4E0D\u613F\u6539\u5AC1\u4ED6\u4EBA\uFF0C\u540E\u88AB\u6C49\u732E\u5E1D\u4E0B\u8BCF\u5C01\u4E3A\u5F18\u519C\u738B\u5983\u3002",
  lijue: "\u674E\u5095\uFF08\u4E00\u8BF4\u201C\u5095\u201D\u8BFB\u97F3\u201Cqu\xE8\u201D\uFF09\uFF08\uFF1F\u2014198\u5E74\uFF09\uFF0C\u5B57\u7A1A\u7136\u3002\u5317\u5730\u90E1\u6CE5\u9633\u53BF\uFF08\u4ECA\u9655\u897F\u7701\u8000\u53BF\uFF09\u4EBA\uFF0C\u6C49\u672B\u7FA4\u96C4\u4E4B\u4E00\u3002\u4E1C\u6C49\u672B\u5E74\u6C49\u732E\u5E1D\u65F6\u7684\u519B\u9600\u3001\u6743\u81E3\uFF0C\u5B98\u81F3\u5927\u53F8\u9A6C\u3001\u8F66\u9A91\u5C06\u519B\u3001\u5F00\u5E9C\u3001\u9886\u53F8\u96B6\u6821\u5C09\u3001\u5047\u8282\u3002<br>\u674E\u5095\u672C\u4E3A\u8463\u5353\u90E8\u5C06\uFF0C\u540E\u88AB\u8463\u5353\u7684\u5973\u5A7F\u725B\u8F85\u6D3E\u9063\u81F3\u4E2D\u725F\u4E0E\u6731\u5101\u4EA4\u6218\uFF0C\u5927\u7834\u6731\u5101\uFF0C\u8FDB\u800C\u81F3\u9648\u7559\u3001\u988D\u5DDD\u7B49\u5730\u52AB\u63A0\u3002\u521D\u5E73\u4E09\u5E74\uFF08192\u5E74\uFF09\u8463\u5353\u548C\u725B\u8F85\u88AB\u6740\u540E\uFF0C\u674E\u5095\u5F52\u65E0\u6240\u4F9D\uFF0C\u4E8E\u662F\u91C7\u7528\u8D3E\u8BE9\u4E4B\u8C0B\uFF0C\u4F19\u540C\u90ED\u6C5C\u3001\u5F20\u6D4E\u3001\u6A0A\u7A20\u7B49\u539F\u8463\u5353\u90E8\u66F2\u5C06\u653B\u5411\u957F\u5B89\u3002\u51FB\u8D25\u5415\u5E03\uFF0C\u6740\u6B7B\u738B\u5141\u7B49\u4EBA\uFF0C\u5360\u9886\u957F\u5B89\uFF0C\u628A\u6301\u671D\u5EF7\u5927\u6743\u3002\u540E\u8BF8\u5C06\u4E0D\u548C\uFF0C\u674E\u5095\u5728\u4F1A\u8BAE\u4E0A\u6740\u6B7B\u4E86\u6A0A\u7A20\uFF0C\u53C8\u4E0E\u90ED\u6C5C\u5206\u522B\u52AB\u6301\u4E86\u6C49\u732E\u5E1D\u548C\u4F17\u81E3\uFF0C\u76F8\u4E92\u4EA4\u6218\uFF0C\u5F20\u6D4E\u7387\u5175\u8D76\u6765\u548C\u89E3\uFF0C\u4E8E\u662F\u4E8C\u4EBA\u7F62\u5175\uFF0C\u674E\u5095\u51FA\u5C6F\u6C60\u9633\u9EC4\u767D\u57CE\uFF0C\u90ED\u6C5C\u3001\u5F20\u6D4E\u7B49\u4EBA\u968F\u6C49\u732E\u5E1D\u4E1C\u5F52\u524D\u5F80\u5F18\u519C\u3002<br>\u540E\u6765\uFF0C\u674E\u5095\u3001\u90ED\u6C5C\u3001\u5F20\u6D4E\u53CD\u6094\uFF0C\u8054\u5408\u8D77\u6765\u8FFD\u51FB\u6C49\u732E\u5E1D\uFF0C\u4E0E\u6768\u5949\u3001\u8463\u627F\u7B49\u4EBA\u51E0\u756A\u4EA4\u6218\u3002\u6C49\u732E\u5E1D\u4E00\u8DEF\u9003\u4EA1\uFF0C\u72FC\u72C8\u4E0D\u582A\uFF0C\u5230\u8FBE\u5B89\u9091\uFF0C\u4E0E\u674E\u5095\u7B49\u4EBA\u8BB2\u548C\u3002\u4E0D\u4E45\uFF0C\u6C49\u732E\u5E1D\u88AB\u66F9\u64CD\u8FCE\u5F80\u8BB8\u90FD\u3002\u5EFA\u5B89\u4E09\u5E74\uFF08198\u5E74\uFF09\uFF0C\u66F9\u64CD\u6D3E\u8C12\u8005\u4EC6\u5C04\u88F4\u8302\u53EC\u96C6\u5173\u897F\u8BF8\u5C06\u6BB5\u7168\u7B49\u4EBA\u5F81\u8BA8\u674E\u5095\uFF0C\u706D\u5176\u4E09\u65CF\u3002",
  zhangji: "\u5F20\u6D4E\uFF08\uFF1F\uFF0D196\u5E74\uFF09\uFF0C\u6B66\u5A01\u90E1\u7956\u5389\u53BF\uFF08\u4ECA\u7518\u8083\u9756\u8FDC\u4E1C\u5357\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u5272\u636E\u519B\u9600\u4E4B\u4E00\u3002 \u5F20\u6D4E\u539F\u4E3A\u8463\u5353\u90E8\u5C06\uFF0C\u8463\u5353\u88AB\u8BDB\u6740\u540E\uFF0C\u5F20\u6D4E\u4E0E\u674E\u5095\u4E00\u540C\u7387\u519B\u653B\u7834\u957F\u5B89\uFF0C\u4EFB\u4E2D\u90CE\u5C06\u3002\u4E0D\u4E45\uFF0C\u5347\u4EFB\u9547\u4E1C\u5C06\u519B\uFF0C\u5C01\u5E73\u9633\u4FAF\uFF0C\u51FA\u5C6F\u5F18\u519C\u3002\u732E\u5E1D\u4E1C\u8FC1\u65F6\uFF0C\u5F20\u6D4E\u5347\u4EFB\u9AA0\u9A91\u5C06\u519B\uFF0C\u7387\u519B\u62A4\u536B\u732E\u5E1D\uFF0C\u540E\u6765\u56E0\u4E0E\u8463\u627F\u7B49\u4EBA\u6709\u77DB\u76FE\uFF0C\u4FBF\u4E0E\u674E\u5095\u3001\u90ED\u6C5C\u4E00\u540C\u8FFD\u8D76\u732E\u5E1D\u3002 \u5EFA\u5B89\u5143\u5E74\uFF08196\u5E74\uFF09\uFF0C\u5F20\u6D4E\u56E0\u519B\u961F\u7F3A\u7CAE\u800C\u8FDB\u653B\u7A70\u57CE\uFF0C\u4E2D\u6D41\u77E2\u800C\u6B7B\u3002\u6B7B\u540E\uFF0C\u90E8\u961F\u7531\u4F84\u513F\u5F20\u7EE3\u63A5\u7BA1\u3002",
  guosi: "\u90ED\u6C5C\uFF08\uFF1F\uFF0D197\u5E74\uFF09\uFF0C\u53C8\u540D\u90ED\u591A\uFF0C\u51C9\u5DDE\u5F20\u6396\uFF08\u4ECA\u7518\u8083\u5F20\u6396\u897F\u5317\uFF09\u4EBA\uFF0C\u4E1C\u6C49\u672B\u5E74\u5C06\u9886\u3001\u519B\u9600\uFF0C\u732E\u5E1D\u65F6\u6743\u81E3\u3002\u539F\u4E3A\u8463\u5353\u90E8\u4E0B\u3002\u8463\u5353\u88AB\u6740\u540E\uFF0C\u51C9\u5DDE\u4F17\u5C06\u5F52\u65E0\u6240\u4F9D\uFF0C\u4E8E\u662F\u91C7\u7528\u8D3E\u8BE9\u4E4B\u8C0B\uFF0C\u8054\u5175\u5C06\u653B\u5411\u957F\u5B89\uFF0C\u51FB\u8D25\u5415\u5E03\uFF0C\u6740\u6B7B\u738B\u5141\u7B49\u4EBA\uFF0C\u5360\u9886\u957F\u5B89\uFF0C\u628A\u6301\u671D\u5EF7\u5927\u6743\u3002\u51E0\u5E74\u540E\uFF0C\u90ED\u6C5C\u88AB\u90E8\u5C06\u4F0D\u4E60\u6740\u6B7B\u3002",
  fanchou: "\u6A0A\u7A20\uFF08\uFF1F\u2014195\u5E74\uFF09\uFF0C\u51C9\u5DDE\u91D1\u57CE\uFF08\u6CBB\u4ECA\u7518\u8083\u6C38\u9756\u897F\u5317\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u519B\u9600\u3001\u5C06\u9886\u3002\u5B98\u81F3\u53F3\u5C06\u519B\uFF0C\u5C01\u4E07\u5E74\u4FAF\u3002 \u539F\u4E3A\u8463\u5353\u90E8\u5C06\uFF0C\u8463\u5353\u6B7B\u540E\uFF0C\u4F19\u540C\u674E\u5095\u3001\u90ED\u6C5C\u3001\u5F20\u6D4E\u7B49\u4EBA\u5408\u4F17\u5341\u4F59\u4E07\u53CD\u6251\u957F\u5B89\uFF0C\u8D25\u5415\u5E03\u3001\u6740\u738B\u5141\uFF0C\u628A\u6301\u671D\u653F\u3002\u540E\u9A6C\u817E\u56E0\u4E0E\u674E\u5095\u6709\u9699\uFF0C\u4E8E\u662F\u8054\u5408\u97E9\u9042\u4E3E\u5175\u8FDB\u653B\uFF0C\u674E\u5095\u6D3E\u6A0A\u7A20\u3001\u90ED\u6C5C\u7B49\u4E0E\u5176\u4EA4\u6218\uFF0C\u5927\u8D25\u9A6C\u817E\u3001\u97E9\u9042\u4E8E\u957F\u5E73\u89C2\u4E0B\u3002\u6A0A\u7A20\u8FFD\u81F3\u9648\u4ED3\uFF0C\u4E0E\u97E9\u9042\u53CB\u597D\u7F62\u5175\uFF0C\u5374\u906D\u674E\u5095\u731C\u7591\u3002\u5174\u5E73\u4E8C\u5E74\uFF08195\u5E74\uFF09\uFF0C\u674E\u5095\u8BA9\u5916\u7525\u9A91\u90FD\u5C09\u80E1\u5C01\u5728\u4F1A\u8BAE\u4E0A\u5C06\u6A0A\u7A20\u523A\u6B7B\uFF08\u4E00\u8BF4\u8D81\u9189\u7528\u6756\u51FB\u6740\uFF09\u3002",
  lvkai: "\u5415\u51EF\uFF08\uFF1F\u2015225\u5E74\uFF09\uFF0C\u5B57\u5B63\u5E73\uFF0C\u6C38\u660C\u90E1\u4E0D\u97E6\u53BF\uFF08\u4ECA\u4E91\u5357\u4FDD\u5C71\u4E1C\u5317\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u5B98\u5458\u3002\u521D\u4EFB\u6C38\u660C\u90E1\u4E94\u5B98\u63BE\u529F\u66F9\u3002\u7AE0\u6B66\u4E09\u5E74\uFF08223\u5E74\uFF09\uFF0C\u5EFA\u5B81\u592A\u5B88\u96CD\u95FF\u53CD\u53DB\uFF0C\u6295\u964D\u5434\u56FD\uFF0C\u5434\u56FD\u4EFB\u96CD\u95FF\u4E3A\u6C38\u660C\u592A\u5B88\uFF0C\u5415\u51EF\u95ED\u5883\u6297\u62D2\u96CD\u95FF\u3002\u5EFA\u5174\u4E09\u5E74\uFF08225\u5E74\uFF09\uFF0C\u4E1E\u76F8\u8BF8\u845B\u4EAE\u5357\u5F81\uFF0C\u8868\u594F\u5415\u51EF\u529F\u52B3\uFF0C\u4EFB\u547D\u4ED6\u4E3A\u4E91\u5357\u592A\u5B88\uFF0C\u5C01\u9633\u8FC1\u4EAD\u4FAF\u3002\u5415\u51EF\u8FD8\u672A\u4E0A\u4EFB\uFF0C\u4FBF\u88AB\u53DB\u4E71\u7684\u5C11\u6570\u6C11\u65CF\u6740\u5BB3\u3002",
  zhanggong: "\u5F20\u606D\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E09\u56FD\u65F6\u671F\u9B4F\u56FD\u5927\u81E3\uFF0C\u4E0E\u5B50\u5F20\u5C31\u4E00\u540C\u95FB\u540D\u4E8E\u897F\u57DF\u3002\u5B98\u81F3\u897F\u57DF\u620A\u5DF1\u6821\u5C09\u3001\u5173\u5185\u4FAF\uFF0C\u8D60\u6267\u91D1\u543E\u3002\u521D\u4E3A\u6566\u714C\u90E1\u529F\u66F9\u3002\u4E1C\u6C49\u672B\u6CB3\u897F\u5927\u4E71\uFF0C\u592A\u5B88\u9A6C\u827E\u5352\u5B98\uFF0C\u4ED6\u88AB\u4F17\u4EBA\u63A8\u4E3A\u4EE3\u7406\u957F\u53F2\uFF0C\u9042\u6D3E\u513F\u5B50\u5F20\u5C31\u8BF7\u66F9\u64CD\u59D4\u4EFB\u592A\u5B88\uFF0C\u76F4\u81F3\u65B0\u592A\u5B88\u5230\u4EFB\u3002\u9B4F\u6587\u5E1D\u65F6\u62DC\u897F\u57DF\u620A\u5DF1\u6821\u5C09\u3002\u9B4F\u660E\u5E1D\u65F6\u53BB\u4E16\u3002",
  weiwenzhugezhi: "\u536B\u6E29 \uFF08\uFF1F\u2014231\u5E74\uFF09\uFF0C\u4E09\u56FD\u65F6\u671F\u4E1C\u5434\u5C06\u9886\uFF0C\u66FE\u4EFB\u5C06\u519B\u804C\u3002\u8BF8\u845B\u76F4\uFF08\uFF1F\u2014231\u5E74\uFF09\uFF0C\u4E09\u56FD\u65F6\u671F\u4E1C\u5434\u5C06\u9886\u3002\u9EC4\u9F99\u4E8C\u5E74\uFF08230\u5E74\uFF09\u6B63\u6708\uFF0C\u5B59\u6743\u6D3E\u536B\u6E29\u3001\u8BF8\u845B\u76F4\u5E26\u9886\u4E0A\u4E07\u58EB\u5175\u51FA\u6D77\u5BFB\u627E\u5937\u6D32\u3001\u4EB6\u6D32\uFF0C\u60F3\u8981\u4FD8\u83B7\u90A3\u91CC\u7684\u6C11\u4F17\u4EE5\u5145\u5B9E\u4E1C\u5434\u7684\u4EBA\u53E3\uFF0C\u9646\u900A\u548C\u5168\u742E\u90FD\u8C0F\u8A00\u53CD\u5BF9\uFF0C\u5B59\u6743\u4E0D\u542C\u3002230\u5E74\u548C\u536B\u6E29\u4E00\u8D77\u767B\u4E0A\u53F0\u6E7E\uFF08\u5F53\u65F6\u7684\u53F0\u6E7E\u53EB\u505A\u5937\u6D32\uFF09\uFF0C\u4ED6\u4EEC\u662F\u4E2D\u56FD\u5386\u53F2\u4E0A\u8BB0\u8F7D\u7684\u6700\u65E9\u767B\u9646\u53F0\u6E7E\u7684\u4EBA\u3002\u536B\u6E29\u548C\u8BF8\u845B\u76F4\u82B1\u8D39\u4E86\u7EA6\u4E00\u5E74\u65F6\u95F4\u884C\u519B\uFF0C\u58EB\u5175\u4EEC\u56E0\u4E3A\u75BE\u75C5\u6B7B\u53BB\u4E86\u5341\u5206\u4E4B\u516B\u5230\u5341\u5206\u4E4B\u4E5D\uFF0C\u56E0\u4E3A\u4EB6\u6D32\u592A\u8FC7\u9065\u8FDC\uFF0C\u536B\u6E29\u548C\u8BF8\u845B\u76F4\u6700\u7EC8\u6CA1\u80FD\u5230\u8FBE\u90A3\u91CC\uFF0C\u53EA\u5E26\u4E86\u51E0\u5343\u540D\u5937\u6D32\u7684\u4EBA\u8FD4\u56DE\u3002\u9EC4\u9F99\u4E09\u5E74\uFF08231\u5E74\uFF09\uFF0C\u5B59\u6743\u8BA4\u4E3A\u8BF8\u845B\u76F4\u8FDD\u80CC\u8BCF\u4EE4\uFF0C\u52B3\u8D22\u4F24\u6C11\uFF0C\u65E0\u529F\u800C\u8FD4\uFF0C\u548C\u536B\u6E29\u4E00\u540C\u5165\u72F1\u88AB\u5904\u6B7B\u3002",
  beimihu: "\u5351\u5F25\u547C\uFF08\u3072\u307F\u3053\uFF0C\u7EA6159\u5E74-\u7EA6249\u5E74\uFF0C\u6709\u7684\u53F2\u4E66\u4E5F\u5199\u6210\u201C\u4FFE\u5F25\u547C\u201D\uFF09\u662F\u65E5\u672C\u5F25\u751F\u65F6\u4EE3\u90AA\u9A6C\u53F0\u56FD\uFF08\u4ECA\u65E5\u672C\u672C\u5DDE\u8FD1\u757F\u5730\u533A\uFF09\u7684\u5973\u738B\uFF0C\u5728\u300A\u4E09\u56FD\u5FD7\xB7\u9B4F\u4E66\xB7\u502D\u4EBA\u4F20\u300B\u4E2D\u6709\u5173\u4E8E\u5979\u7684\u8BB0\u8F7D\u3002\u5173\u4E8E\u5979\u7684\u771F\u5B9E\u8EAB\u4EFD\u4E00\u76F4\u4F17\u8BF4\u7EB7\u7EAD\uFF0C\u662F\u4E2A\u6781\u5177\u795E\u79D8\u8272\u5F69\u7684\u53E4\u4EE3\u5973\u6027\u7EDF\u6CBB\u8005\u3002\u4EA6\u662F\u65E5\u672C\u53E4\u4EE3\u5B97\u6559\u9B3C\u9053\u6559\u7684\u53D1\u6E90\u8005\u3002",
  liuqi: "\u5218\u7426\uFF08\uFF1F\uFF0D209\u5E74\uFF09\u3002\u5156\u5DDE\u5C71\u9633\u90E1\u9AD8\u5E73\u53BF\uFF08\u4ECA\u5C71\u4E1C\u7701\u6D4E\u5B81\u5E02\u5FAE\u5C71\u53BF\u4E24\u57CE\u9547\uFF09\u4EBA\u3002\u8346\u5DDE\u7267\u5218\u8868\u7684\u957F\u5B50\u3001\u8C0F\u8BAE\u5927\u592B\u5218\u742E\u5144\u3002\u5B98\u81F3\u8346\u5DDE\u523A\u53F2\u3002\u5EFA\u5B89\u5341\u56DB\u5E74\uFF08209\u5E74\uFF09\u75C5\u901D\u3002",
  tangzi: "\u5510\u54A8\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E09\u56FD\u65F6\u9B4F\u5229\u57CE\uFF08\u4ECA\u6C5F\u82CF\u8D63\u6986\u897F\uFF09\u4EBA\u3002\u9B4F\u6587\u5E1D\u9EC4\u521D\u4E2D\u5229\u57CE\u90E1\u53CD\uFF0C\u63A8\u5510\u54A8\u4E3A\u4E3B\u3002\u540E\u4E3A\u9B4F\u519B\u51FB\u7834\uFF0C\u9042\u4EA1\u81F3\u5434\uFF0C\u5B98\u81F3\u5DE6\u5C06\u519B\uFF0C\u5C01\u4FAF\u3001\u6301\u8282\u3002\u540E\u52A9\u8BF8\u845B\u8BDE\u62D2\u9B4F\uFF0C\u5175\u8D25\u88AB\u4FD8\u3002\u4E3A\u5B89\u629A\u5434\u56FD\u519B\u6C11\uFF0C\u9B4F\u4E3B\u62DC\u5510\u54A8\u4E3A\u5B89\u8FDC\u5C06\u519B\u3002",
  huangquan: "\u9EC4\u6743\uFF08\uFF1F\uFF0D240\u5E74\uFF09\uFF0C\u5B57\u516C\u8861\u3002\u5DF4\u897F\u90E1\u9606\u4E2D\u53BF\uFF08\u4ECA\u56DB\u5DDD\u9606\u4E2D\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u3001\u66F9\u9B4F\u5C06\u9886\u3002<br>\u9EC4\u6743\u5E74\u8F7B\u65F6\u4E3A\u90E1\u540F\uFF0C\u540E\u88AB\u76CA\u5DDE\u7267\u5218\u748B\u53EC\u4E3A\u4E3B\u7C3F\u3002\u66FE\u529D\u8C0F\u5218\u748B\u4E0D\u8981\u8FCE\u63A5\u5218\u5907\uFF0C\u56E0\u800C\u88AB\u5916\u653E\u4E3A\u5E7F\u6C49\u53BF\u957F\u3002\u5218\u748B\u8D25\uFF0C\u624D\u964D\u5218\u5907\uFF0C\u88AB\u62DC\u4E3A\u504F\u5C06\u519B\u3002\u5EFA\u8BA1\u53D6\u6C49\u4E2D\uFF0C\u62DC\u62A4\u519B\u3002\u5218\u5907\u4E3A\u6C49\u4E2D\u738B\uFF0C\u4ECD\u9886\u76CA\u5DDE\u7267\uFF0C\u4EE5\u9EC4\u6743\u4E3A\u6CBB\u4E2D\u4ECE\u4E8B\u3002\u53CA\u5218\u5907\u79F0\u5E1D\uFF0C\u5C06\u4F10\u5434\uFF0C\u9EC4\u6743\u529D\u8C0F\u800C\u4E0D\u7EB3\u3002\u4EE5\u5176\u4E3A\u9547\u5317\u5C06\u519B\uFF0C\u7763\u6C5F\u5317\u519B\u4EE5\u9632\u9B4F\u5E08\u8FDB\u653B\u3002\u5218\u5907\u4F10\u5434\u8D25\u8FD8\uFF0C\u800C\u5F52\u9014\u9694\u7EDD\uFF0C\u9EC4\u6743\u4E0D\u5F97\u5F52\uFF0C\u65E0\u5948\u4E4B\u4E0B\u7387\u90E8\u964D\u9B4F\u3002\u88AB\u9B4F\u6587\u5E1D\u6240\u8D4F\u8BC6\uFF0C\u62DC\u9547\u5357\u5C06\u519B\uFF0C\u5C01\u80B2\u9633\u4FAF\uFF0C\u52A0\u4F8D\u4E2D\uFF0C\u4F7F\u540C\u8F66\u966A\u4E58\u3002\u540E\u9886\u76CA\u5DDE\u523A\u53F2\uFF0C\u8FDB\u9A7B\u6CB3\u5357\u3002\u666F\u521D\u4E09\u5E74\uFF08239\u5E74\uFF09\uFF0C\u8FC1\u8F66\u9A91\u5C06\u519B\u3001\u4EEA\u540C\u4E09\u53F8\u3002\u6B63\u59CB\u5143\u5E74\uFF08240\u5E74\uFF09\uFF0C\u9EC4\u6743\u53BB\u4E16\uFF0C\u8C25\u53F7\u201C\u666F\u201D\u3002",
  sufei: "\u82CF\u98DE\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E1C\u6C49\u672B\u5E74\u4EBA\u7269\uFF0C\u539F\u4E3A\u4E1C\u6C49\u672B\u5E74\u8346\u5DDE\u7267\u5218\u8868\u7684\u90E8\u5C06\uFF0C\u4EFB\u6C5F\u590F\u90FD\u7763\u3002<br>\u82CF\u98DE\u4E0E\u7518\u5B81\u4EA4\u597D\uFF0C\u4F46\u662F\u6570\u6B21\u5411\u9EC4\u7956\u63A8\u8350\u90FD\u5931\u8D25\u3002\u7518\u5B81\u51B3\u5B9A\u6295\u6548\u5B59\u6743\u65F6\u52A9\u5176\u9003\u79BB\u3002\u540E\u6765\u7518\u5B81\u7387\u5434\u519B\u653B\u7834\u6C5F\u590F\uFF0C\u82CF\u98DE\u5175\u8D25\u88AB\u4FD8\u3002\u5B59\u6743\u6253\u7B97\u5C06\u82CF\u98DE\u5904\u65A9\uFF0C\u4F46\u662F\u56E0\u4E3A\u7518\u5B81\u7528\u6027\u547D\u62C5\u4FDD\u800C\u8D66\u514D\u4E86\u82CF\u98DE\u3002\u964D\u5434\u540E\u5B98\u81F3\u519B\u90FD\u7763\u3002",
  zhangchangpu: "\u949F\u4F1A\u7684\u6BCD\u4EB2\u3002\u300A\u6BCD\u592B\u4EBA\u5F20\u6C0F\u4F20\u300B\uFF1A\u592B\u4EBA\u5F20\u6C0F\uFF0C\u5B57\u660C\u84B2\uFF0C\u592A\u539F\u5179\u6C0F\u4EBA\uFF0C\u592A\u5085\u5B9A\u9675\u6210\u4FAF\u4E4B\u547D\u5987\u4E5F\u3002",
  xugong: "\u8BB8\u8D21\u662F\u4E1C\u6C49\u672B\u5B98\u540F\u3002\u5148\u540E\u4EFB\u5434\u90E1\u90FD\u5C09\u3001\u592A\u5B88\uFF0C\u6B32\u9001\u5BC6\u4FE1\u7ED9\u66F9\u64CD\uFF0C\u8981\u66F9\u64CD\u6CE8\u610F\u5B59\u7B56\uFF0C\u5374\u88AB\u5B59\u7B56\u53D1\u73B0\u800C\u88AB\u6740\u3002\u8BB8\u8D21\u751F\u524D\u62DB\u63FD\u4E86\u4E00\u4E9B\u95E8\u5BA2\uFF0C\u5F53\u4E2D\u6709\u4E09\u4EBA\u4E0D\u5FD8\u6545\u4E3B\uFF0C\u5343\u65B9\u767E\u8BA1\u60F3\u8981\u624B\u5203\u4EC7\u4EBA\u3002\u5EFA\u5B89\u4E94\u5E74\uFF08\u516C\u5143200\u5E74\uFF09\uFF0C\u5E7F\u9675\u592A\u5B88\u9648\u767B\u6D3E\u4EBA\u79D8\u5BC6\u8054\u7CFB\u5B59\u7B56\u6CBB\u4E0B\u7684\u5C71\u8D3C\u4F59\u515A\uFF0C\u4F01\u56FE\u98A0\u8986\u5B59\u7B56\u5728\u6C5F\u4E1C\u7684\u7EDF\u6CBB\u3002\u5B59\u7B56\u51B3\u5B9A\u8BA8\u4F10\u9648\u767B\uFF0C\u884C\u519B\u5230\u4E39\u5F92\u65F6\uFF0C\u8BB8\u8D21\u95E8\u5BA2\u7EC8\u4E8E\u627E\u5230\u4E86\u673A\u4F1A\u3002\u56E0\u4E3A\u5B59\u7B56\u6709\u5355\u9A91\u51FA\u730E\uFF0C\u5728\u91CE\u5916\u601D\u8003\u7684\u4E60\u60EF\uFF0C\u4E09\u95E8\u5BA2\u8D81\u5B59\u7B56\u8F7B\u88C5\u5916\u51FA\u6253\u730E\u65F6\uFF0C\u653E\u51B7\u7BAD\u5C04\u4E2D\u5B59\u7B56\u9762\u988A\u3002\u8FD9\u4E9B\u95E8\u5BA2\u540E\u6765\u5728\u4E0E\u5B59\u7B56\u7684\u640F\u6597\u4E2D\uFF0C\u88AB\u8D76\u5230\u7684\u4F8D\u536B\u6740\u6B7B\u3002\u5B59\u7B56\u6B64\u540E\u56E0\u4E3A\u4F24\u53E3\u611F\u67D3\uFF0C\u5E76\u4E14\u4FCA\u7F8E\u7684\u5BB9\u8C8C\u88AB\u6BC1\uFF0C\u7EC8\u4E8E\u4E0D\u6CBB\u8EAB\u4EA1\uFF0C\u53BB\u4E16\u65F6\u5E74\u4EC526\u5C81\u3002",
  mangyachang: "\u5357\u86EE\u738B\u5B5F\u83B7\u7684\u90E8\u5C06\uFF0C\u4F7F\u4E00\u53E3\u622A\u5934\u5927\u5200\uFF0C\u9A91\u4E00\u5339\u9EC4\u9AA0\u9A6C\u3002\u7387\u519B\u4E0E\u8700\u519B\u4EA4\u6218\uFF0C\u6218\u8D25\u738B\u5E73\u3002\u540E\u88AB\u5E73\u5317\u5C06\u519B\u9A6C\u5CB1\u65A9\u6740\u3002\u53EA\u51FA\u73B0\u5728\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u91CC\uFF0C\u6B63\u53F2\u4E2D\u65E0\u6B64\u4EBA\u3002",
  xushao: "\u8BB8\u52AD\uFF08150\u5E74\u2014195\u5E74\uFF09\uFF0C\u5B57\u5B50\u5C06\u3002\u6C5D\u5357\u5E73\u8206\uFF08\u4ECA\u6CB3\u5357\u5E73\u8206\u53BF\u5C04\u6865\u9547\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u8457\u540D\u4EBA\u7269\u8BC4\u8BBA\u5BB6\u3002\u636E\u8BF4\u4ED6\u6BCF\u6708\u90FD\u8981\u5BF9\u5F53\u65F6\u4EBA\u7269\u8FDB\u884C\u4E00\u6B21\u54C1\u8BC4\uFF0C\u4EBA\u79F0\u4E3A\u201C\u6708\u65E6\u8BC4\u201D\u3002\u66FE\u4EFB\u6C5D\u5357\u90E1\u529F\u66F9\uFF0C\u540E\u5357\u6E21\u6295\u9760\u626C\u5DDE\u523A\u53F2\u5218\u7E47\u3002\u5218\u7E47\u88AB\u5B59\u7B56\u51FB\u8D25\u540E\uFF0C\u8BB8\u52AD\u968F\u5176\u9003\u5F80\u8C6B\u7AE0\u90E1\uFF0C\u5E76\u5728\u8C6B\u7AE0\u53BB\u4E16\u3002",
  zhangwen: "\u5F20\u6E29\uFF08193\u5E74\u2014230\u5E74\uFF09\uFF0C\u5B57\u60E0\u6055\uFF0C\u5434\u90E1\u5434\u53BF\uFF08\u4ECA\u6C5F\u82CF\u82CF\u5DDE\uFF09\u4EBA\u3002\u5C11\u4FEE\u8282\u64CD\uFF0C\u5BB9\u8C8C\u5947\u4F1F\u3002\u5B59\u6743\u53EC\u62DC\u8BAE\u90CE\u3001\u9009\u66F9\u5C1A\u4E66\uFF0C\u5F99\u592A\u5B50\u592A\u5085\u3002\u9EC4\u6B66\u4E09\u5E74\uFF08224\uFF09\uFF0C\u4EE5\u8F85\u4E49\u4E2D\u90CE\u5C06\u8EAB\u4EFD\u51FA\u4F7F\u8700\u6C49\uFF0C\u5B59\u6743\u539F\u5148\u5BB3\u6015\u8BF8\u845B\u4EAE\u4F1A\u6709\u610F\u7559\u96BE\u5F20\u6E29\uFF0C\u4F46\u5F20\u6E29\u4E0D\u62C5\u5FC3\u3002\u5728\u5448\u4E0A\u8700\u6C49\u671D\u5EF7\u7684\u6587\u4E66\u523B\u610F\u79F0\u9882\u8700\u6C49\uFF0C\u4EE5\u8868\u660E\u548C\u89E3\u7684\u8BDA\u610F\uFF0C\u91CD\u5EFA\u4E24\u56FD\u5173\u7CFB\u3002\u4ED6\u5728\u8700\u6C49\u8868\u73B0\u51FA\u8272\uFF0C\u5F97\u8700\u6C49\u671D\u5EF7\u91CD\u89C6\u3002\u56DE\u4E1C\u5434\u540E\u4E0D\u4E45\uFF0C\u88AB\u8C03\u8FDB\u8C6B\u7AE0\u7684\u519B\u961F\uFF0C\u4E8B\u4E1A\u4E0A\u518D\u65E0\u8FDB\u5C55\u3002\u5B59\u6743\u4E00\u65B9\u9762\u4ECB\u6000\u4ED6\u51FA\u4F7F\u8700\u6C49\u65F6\u79F0\u9882\u8700\u6C49\uFF0C\u53C8\u5ACC\u4ED6\u58F0\u540D\u592A\u76DB\uFF0C\u6050\u6015\u5F20\u6E29\u4E0D\u4F1A\u5C3D\u5FE0\u5730\u7531\u4ED6\u4EFB\u7528\u3002\u5F53\u65F6\u6B63\u597D\u78B0\u4E0A\u66A8\u8273\u4E8B\u4EF6\uFF0C\u66A8\u8273\u662F\u5F20\u6E29\u5F15\u8350\u7684\u81E3\u5B50\uFF0C\u4F46\u4ED6\u6EE5\u7528\u804C\u6743\uFF0C\u5347\u8FC1\u8BC4\u5B9A\u7B49\u53EA\u770B\u81EA\u5DF1\u559C\u6076\u3002\u4E8B\u4EF6\u88AB\u63ED\u53D1\u540E\u66A8\u8273\u53CA\u540C\u515A\u5F90\u5F6A\u90FD\u81EA\u6740\u3002\u5B59\u6743\u89C1\u6B64\uFF0C\u4E8E\u662F\u4EE5\u5F20\u6E29\u4E0E\u66A8\u8273\u3001\u5F90\u5F6A\u7B49\u4EBA\u591A\u6709\u6765\u5F80\u800C\u4E0B\u7F6A\u5F20\u6E29\uFF0C\u540E\u66F4\u5C06\u5F20\u6E29\u53D1\u8FD8\u5230\u5BB6\u4E61\u5434\u90E1\u3002\u5C06\u519B\u9A86\u7EDF\u66FE\u4E0A\u4E66\u4E3A\u5F20\u6E29\u8FA9\u89E3\uFF0C\u4F46\u5B59\u6743\u4E0D\u7406\u4F1A\u3002\u516D\u5E74\u540E\uFF0C\u5F20\u6E29\u75C5\u901D\u3002",
  lisu: "\u674E\u8083\uFF08\uFF1F\uFF0D192\u5E74\uFF09\uFF0C\u4E94\u539F\uFF08\u6CBB\u4ECA\u5185\u8499\u53E4\u5305\u5934\u897F\u5317\uFF09\u4EBA\u3002\u6C38\u6C49\u4E09\u5E74\u56DB\u6708\uFF0C\u53F8\u5F92\u738B\u5141\u3001\u5C1A\u4E66\u4EC6\u5C04\u58EB\u5B59\u745E\u3001\u5353\u5C06\u5415\u5E03\u5171\u8C0B\u8BDB\u5353\u3002\u662F\u65F6\uFF0C\u5929\u5B50\u6709\u75BE\u65B0\u6108\uFF0C\u5927\u4F1A\u672A\u592E\u6BBF\u3002\u5E03\u4F7F\u540C\u90E1\u9A91\u90FD\u5C09\u8083\u7B49\u3001\u5C06\u4EB2\u5175\u5341\u9980\u4EBA\uFF0C\u4F2A\u8457\u536B\u58EB\u670D\u5B88\u6396\u95E8\u3002\u5E03\u6000\u8BCF\u4E66\u3002\u5353\u81F3\uFF0C\u8083\u7B49\u683C\u5353\u3002\u5353\u60CA\u547C\u5E03\u6240\u5728\u3002\u5E03\u66F0\u201C\u6709\u8BCF\u201D\uFF0C\u9042\u6740\u5353\uFF0C\u5937\u4E09\u65CF\u3002\u540E\u5353\u5973\u5A7F\u4E2D\u90CE\u5C06\u725B\u8F85\u5178\u5175\u522B\u5C6F\u9655\uFF0C\u5206\u9063\u6821\u5C09\u674E\u5095\u3001\u90ED\u6C5C\u3001\u5F20\u6D4E\u7565\u9648\u7559\u3001\u988D\u5DDD\u8BF8\u53BF\u3002\u5353\u6B7B\uFF0C\u5415\u5E03\u4F7F\u674E\u8083\u81F3\u9655\uFF0C\u6B32\u4EE5\u8BCF\u547D\u8BDB\u8F85\u3002\u8F85\u7B49\u9006\u4E0E\u8083\u6218\uFF0C\u8083\u8D25\u8D70\u5F18\u519C\uFF0C\u5E03\u8BDB\u8083\u3002",
  xinpi: "\u8F9B\u6BD7\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u4F50\u6CBB\uFF0C\u988D\u5DDD\u9633\u7FDF\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5927\u81E3\u3002\u539F\u5C45\u9647\u897F\uFF08\u90E1\u6CBB\u5728\u4ECA\u7518\u8083\u4E34\u6D2E\u53BF\uFF09\uFF0C\u4E1C\u6C49\u5149\u6B66\u5E1D\u5EFA\u6B66\u5E74\u95F4\uFF0C\u5176\u5148\u4EBA\u4E1C\u8FC1\u3002\u5F53\u521D\uFF0C\u8F9B\u6BD7\u8DDF\u968F\u5176\u5144\u4E8B\u8881\u7ECD\u3002\u66F9\u64CD\u4EFB\u53F8\u7A7A\u65F6\uFF0C\u5F81\u53EC\u8F9B\u6BD7\uFF0C\u4ED6\u4E0D\u53D7\u547D\u3002\u5B98\u6E21\u6218\u540E\uFF0C\u8F9B\u6BD7\u4E8B\u8881\u7ECD\u7684\u513F\u5B50\u8881\u8C2D\u3002\u516C\u5143204\u5E74\uFF0C\u66F9\u64CD\u653B\u4E0B\u90BA\u57CE\uFF0C\u4E0A\u8868\u63A8\u8350\u8F9B\u6BD7\u4EFB\u8BAE\u90CE\uFF0C\u540E\u4E3A\u4E1E\u76F8\u957F\u53F2\u3002\u516C\u5143220\u5E74\uFF0C\u66F9\u4E15\u5373\u7687\u5E1D\u4F4D\uFF0C\u4EE5\u8F9B\u6BD7\u4E3A\u4F8D\u4E2D\uFF0C\u8D50\u7235\u5173\u5185\u4FAF\uFF0C\u540E\u8D50\u5E7F\u5E73\u4EAD\u4FAF\u3002\u9B4F\u660E\u5E1D\u5373\u4F4D\uFF0C\u5C01\u8F9B\u6BD7\u988D\u4E61\u4FAF\uFF0C\u98DF\u9091\u4E09\u767E\u6237\uFF0C\u540E\u4E3A\u536B\u5C09\u3002\u516C\u5143234\u5E74\uFF0C\u8BF8\u845B\u4EAE\u5C6F\u5175\u6E2D\u5357\uFF0C\u53F8\u9A6C\u61FF\u4E0A\u8868\u9B4F\u660E\u5E1D\u3002\u9B4F\u660E\u5E1D\u4EFB\u8F9B\u6BD7\u4E3A\u5927\u5C06\u519B\u519B\u5E08\uFF0C\u52A0\u4F7F\u6301\u8282\u53F7\u3002\u8BF8\u845B\u4EAE\u75C5\u901D\u540E\uFF0C\u8F9B\u6BD7\u8FD4\u56DE\uFF0C\u4ECD\u4EFB\u536B\u5C09\u3002\u4E0D\u4E45\uFF0C\u901D\u4E16\uFF0C\u8C25\u8083\u4FAF\u3002",
  liuzan: "\u5B57\u6B63\u660E\uFF0C\u4F1A\u7A3D\u957F\u5C71\u4EBA\u4EBA\uFF0C\u66FE\u4EFB\u5DE6\u62A4\u519B\uFF0C\u6709\u4E24\u5B50\uFF1A\u7559\u7565\u3001\u7559\u5E73\u3002\u5C11\u4E3A\u4F1A\u7A3D\u90E1\u540F\uFF0C\u66FE\u53C2\u4E0E\u9547\u538B\u9EC4\u5DFE\u8D77\u4E49\uFF0C\u540E\u88AB\u4E1C\u5434\u5927\u5C06\u51CC\u7EDF\u6240\u5F15\u7528\uFF0C\u4EFB\u5C6F\u9A91\u6821\u5C09\u3002\u5434\u4E94\u51E4\u4E8C\u5E74\uFF08\u516C\u5143255\u5E74\uFF09\u7559\u8D5E\u4EFB\u5DE6\u62A4\u519B\uFF0C\u968F\u5B59\u5CFB\u5F81\u6DEE\u5357\uFF0C\u56E0\u75C5\u64A4\u519B\uFF0C\u88AB\u9B4F\u5C06\u848B\u73ED\u56F4\u56F0\u4E8E\u9053\uFF0C\u529B\u6218\u800C\u6B7B\uFF0C\u65F6\u5E7473\u5C81\u3002",
  zhujun: "\u6731\u5101\uFF08\uFF1F\uFF0D195\u5E74\uFF09\uFF0C\u5B57\u516C\u4F1F\u3002\u4F1A\u7A3D\u90E1\u4E0A\u865E\u53BF\uFF08\u4ECA\u6D59\u6C5F\u7ECD\u5174\u4E0A\u865E\u533A\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u540D\u5C06\u3002\u6731\u5101\u51FA\u8EAB\u5BD2\u95E8\uFF0C\u8D61\u517B\u6BCD\u4EB2\uFF0C\u4EE5\u597D\u4E49\u8F7B\u8D22\u95FB\u540D\uFF0C\u53D7\u4E61\u91CC\u656C\u91CD\u3002\u540E\u88AB\u592A\u5B88\u5F90\u73EA\u4E3E\u4E3A\u5B5D\u5EC9\uFF0C\u4EFB\u5170\u9675\u4EE4\uFF0C\u9887\u6709\u6CBB\u7EE9\u3002\u518D\u5347\u4EFB\u4EA4\u5DDE\u523A\u53F2\uFF0C\u4EE5\u5BB6\u5175\u4E94\u5343\u5927\u7834\u53DB\u519B\uFF0C\u5E73\u5B9A\u4EA4\u5DDE\u3002\u6218\u540E\u4EE5\u529F\u5C01\u90FD\u4EAD\u4FAF\uFF0C\u5165\u671D\u4E3A\u8C0F\u8BAE\u5927\u592B\u3002\u5149\u548C\u4E03\u5E74\uFF08184\u5E74\uFF09\uFF0C\u9EC4\u5DFE\u8D77\u4E49\u7206\u53D1\uFF0C\u6731\u5101\u4EE5\u53F3\u4E2D\u90CE\u5C06\u3001\u6301\u8282\u5E73\u5B9A\u4E09\u90E1\u4E4B\u5730\uFF0C\u4EE5\u529F\u8FDB\u5C01\u897F\u4E61\u4FAF\uFF0C\u8FC1\u9547\u8D3C\u4E2D\u90CE\u5C06\u3002\u53C8\u7387\u519B\u8BA8\u5E73\u9EC4\u5DFE\uFF0C\u201C\u5A01\u58F0\u6EE1\u5929\u4E0B\u201D\u3002\u4E2D\u5E73\u4E8C\u5E74\uFF08185\u5E74\uFF09\uFF0C\u8FDB\u62DC\u53F3\u8F66\u9A91\u5C06\u519B\uFF0C\u66F4\u5C01\u94B1\u5858\u4FAF\u3002\u540E\u4E3A\u6CB3\u5185\u592A\u5B88\uFF0C\u51FB\u9000\u8FDB\u903C\u7684\u5F20\u71D5\u3002\u6743\u81E3\u8463\u5353\u79C9\u653F\u65F6\uFF0C\u60F3\u4EFB\u6731\u5101\u4E3A\u526F\u624B\uFF0C\u906D\u5176\u5A49\u62D2\u3002\u5176\u540E\u51FA\u9003\u8346\u5DDE\uFF0C\u66F4\u5C6F\u519B\u4E2D\u725F\uFF0C\u5F90\u5DDE\u523A\u53F2\u9676\u8C26\u7B49\u6B32\u63A8\u4E3E\u4ED6\u4E3A\u592A\u5E08\uFF0C\u5E76\u4F20\u6A84\u5404\u5DDE\u7267\u4F2F\uFF0C\u76F8\u9080\u8BA8\u4F10\u674E\u5095\u3001\u5949\u8FCE\u5929\u5B50\u3002\u4F46\u6731\u5101\u5374\u5949\u8BCF\u5165\u4EAC\u4EFB\u592A\u4EC6\u3002\u521D\u5E73\u4E09\u5E74\uFF08192\u5E74\uFF09\uFF0C\u5347\u4EFB\u592A\u5C09\u3001\u5F55\u5C1A\u4E66\u4E8B\u3002\u5174\u5E73\u5143\u5E74\uFF08194\u5E74\uFF09\uFF0C\u884C\u9AA0\u9A91\u5C06\u519B\u4E8B\uFF0C\u6301\u8282\u9547\u5173\u4E1C\uFF0C\u56E0\u6545\u672A\u6210\u884C\u3002\u5174\u5E73\u4E8C\u5E74\uFF08195\u5E74\uFF09\uFF0C\u674E\u5095\u4E0E\u90ED\u6C5C\u76F8\u4E92\u653B\u6740\uFF0C\u90ED\u6C5C\u6263\u7559\u6731\u5101\u4F5C\u4E3A\u4EBA\u8D28\u3002\u6731\u5101\u6027\u683C\u521A\u70C8\uFF0C\u5373\u65E5\u53D1\u75C5\u800C\u6B7B\u3002",
  liuhong: "\u6C49\u7075\u5E1D\u5218\u5B8F\uFF08157\u5E74\uFF0C\u4E00\u4F5C156\u5E74\uFF0D189\u5E745\u670813\u65E5\uFF09\uFF0C\u751F\u4E8E\u5180\u5DDE\u6CB3\u95F4\u56FD\uFF08\u4ECA\u6CB3\u5317\u6DF1\u5DDE\uFF09\u3002\u4E1C\u6C49\u7B2C\u5341\u4E8C\u4F4D\u7687\u5E1D\uFF08168\u5E74\uFF0D189\u5E74\u5728\u4F4D\uFF09\uFF0C\u6C49\u7AE0\u5E1D\u5218\u709F\u7684\u7384\u5B59\u3002\u5218\u5B8F\u65E9\u5E74\u4E16\u88AD\u89E3\u6E0E\u4EAD\u4FAF\u3002\u6C38\u5EB7\u5143\u5E74\uFF08167\u5E74\uFF09\u5341\u4E8C\u6708\uFF0C\u6C49\u6853\u5E1D\u5218\u5FD7\u901D\u4E16\uFF0C\u5218\u5B8F\u88AB\u5916\u621A\u7AA6\u6C0F\u6311\u9009\u4E3A\u7687\u4F4D\u7EE7\u627F\u4EBA\uFF0C\u4E8E\u5EFA\u5B81\u5143\u5E74\uFF08168\u5E74\uFF09\u6B63\u6708\u5373\u4F4D\u3002\u5218\u5B8F\u5728\u4F4D\u7684\u5927\u90E8\u5206\u65F6\u671F\uFF0C\u65BD\u884C\u515A\u9522\u53CA\u5BA6\u5B98\u653F\u6CBB\u3002\u4ED6\u53C8\u8BBE\u7F6E\u897F\u56ED\uFF0C\u5DE7\u7ACB\u540D\u76EE\u641C\u522E\u94B1\u8D22\uFF0C\u751A\u81F3\u5356\u5B98\u9B3B\u7235\u4EE5\u7528\u4E8E\u81EA\u5DF1\u4EAB\u4E50\u3002\u5728\u4F4D\u665A\u671F\uFF0C\u7206\u53D1\u4E86\u9EC4\u5DFE\u8D77\u4E49\uFF0C\u800C\u51C9\u5DDE\u7B49\u5730\u4E5F\u9677\u5165\u6301\u7EED\u52A8\u4E71\u4E4B\u4E2D\u3002\u4E2D\u5E73\u516D\u5E74\uFF08189\u5E74\uFF09\uFF0C\u5218\u5B8F\u53BB\u4E16\uFF0C\u8C25\u53F7\u5B5D\u7075\u7687\u5E1D\uFF0C\u846C\u4E8E\u6587\u9675\u3002\u5218\u5B8F\u559C\u597D\u8F9E\u8D4B\uFF0C\u4F5C\u6709\u300A\u7687\u7FB2\u7BC7\u300B\u3001\u300A\u8FFD\u5FB7\u8D4B\u300B\u3001\u300A\u4EE4\u4EEA\u9882\u300B\u3001\u300A\u62DB\u5546\u6B4C\u300B\u7B49\u3002",
  wangrong: "\u6C49\u7075\u6000\u7687\u540E\u738B\u8363\uFF08\uFF1F~181\u5E74\uFF09\uFF0C\u8D75\u56FD\u90AF\u90F8\uFF08\u4ECA\u6CB3\u5317\u90AF\u90F8\u5E02\uFF09\u4EBA\u3002\u4E94\u5B98\u4E2D\u90CE\u5C06\u738B\u82DE\u5B59\u5973\uFF0C\u6C49\u7075\u5E1D\u5218\u5B8F\u5983\u5B50\uFF0C\u6C49\u732E\u5E1D\u5218\u534F\u751F\u6BCD\u3002\u521D\u4EE5\u826F\u5BB6\u5B50\u9009\u5165\u6396\u5EAD\uFF0C\u5C01\u4E3A\u7F8E\u4EBA\uFF0C\u670D\u4F8D\u6C49\u7075\u5E1D\u3002\u5149\u548C\u56DB\u5E74\uFF08181\u5E74\uFF09\uFF0C\u751F\u4E0B\u9648\u7559\u738B\u5218\u534F\uFF0C\u60E8\u906D\u7075\u601D\u7687\u540E\u6BD2\u6740\u3002\u738B\u8363\u6B7B\u540E\uFF0C\u6C49\u7075\u5E1D\u66FE\u4F5C\u300A\u8FFD\u5FB7\u8D4B\u300B\u3001\u300A\u4EE4\u4EEA\u9882\u300B\u3002\u6C38\u6C49\u5143\u5E74\uFF08189\u5E74\uFF09\uFF0C\u5176\u5B50\u5218\u534F\u5373\u4F4D\uFF0C\u662F\u4E3A\u6C49\u732E\u5E1D\uFF0C\u8FFD\u8C25\u7075\u6000\u7687\u540E\uFF0C\u846C\u4E8E\u6587\u662D\u9675\u3002",
  hanfu: "\u97E9\u99A5\uFF08\uFF1F\u2014191\u5E74\uFF09\uFF0C\u5B57\u6587\u8282\uFF0C\u988D\u5DDD\u90E1\uFF08\u4ECA\u6CB3\u5357\u79B9\u5DDE\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u7684\u8BF8\u4FAF\uFF0C\u5180\u5DDE\u7267\u3002\u97E9\u99A5\u62C5\u4EFB\u8FC7\u4E1C\u6C49\u7684\u5FA1\u53F2\u4E2D\u4E1E\uFF0C\u4E4B\u540E\u88AB\u8463\u5353\u4E3E\u8350\u4E3A\u5180\u5DDE\u7267\uFF1B\u5728\u5404\u8BF8\u4FAF\u8D77\u5175\u8BA8\u4F10\u8463\u5353\u65F6\uFF0C\u97E9\u99A5\u4E5F\u662F\u5176\u4E2D\u4E4B\u4E00\u7684\u53C2\u4E0E\u8005\u3002\u97E9\u99A5\u4E0E\u8881\u7ECD\u4E5F\u66FE\u7ECF\u6709\u610F\u7ACB\u5218\u865E\u4E3A\u7687\u5E1D\u3002\u5F53\u65F6\u5180\u5DDE\u6C11\u6BB7\u4EBA\u76DB\uFF0C\u5175\u7CAE\u4F18\u8DB3\uFF0C\u4E8E\u662F\u8881\u7ECD\u4FBF\u7528\u8BA1\u593A\u53D6\u5180\u5DDE\uFF0C\u97E9\u99A5\u88AB\u8FEB\u6295\u9760\u5F20\u9088\uFF1B\u4E4B\u540E\u5F20\u9088\u4E0E\u8881\u7ECD\u7684\u4F7F\u8005\u89C1\u9762\uFF0C\u97E9\u99A5\u4EE5\u4E3A\u662F\u8981\u6765\u6740\u5BB3\u81EA\u5DF1\u7684\uFF0C\u4E8E\u662F\u5728\u5395\u6240\u4E2D\u4EE5\u523B\u4E66\u7528\u7684\u5C0F\u5200\u81EA\u6740\u3002",
  zhaozhong: "\u8D75\u5FE0\uFF08\uFF1F\u2014189\u5E74\uFF09\uFF0C\u5B89\u5E73\u4EBA\uFF0C\u4E1C\u6C49\u672B\u5E74\u5BA6\u5B98\uFF0C\u8D75\u5EF6\u4E4B\u5144\u3002\u6853\u5E1D\u3001\u7075\u5E1D\u65F6\uFF0C\u5386\u4E3A\u5C0F\u9EC4\u95E8\u3001\u4E2D\u5E38\u4F8D\u3001\u5927\u957F\u79CB\u3001\u8F66\u9A91\u5C06\u519B\u7B49\u804C\uFF0C\u5C01\u90FD\u4E61\u4FAF\u3002\u5728\u804C\u65F6\u4EE5\u641C\u522E\u66B4\u655B\u3001\u9A84\u7EB5\u8D2A\u5A6A\u89C1\u79F0\uFF0C\u7075\u5E1D\u6781\u4E3A\u5BA0\u4FE1\uFF0C\u5E38\u8C13\u201C\u8D75\u5E38\u4F8D\u662F\u6211\u6BCD\u201D\u3002\u4E2D\u5E73\u516D\u5E74\uFF08189\u5E74\uFF09\uFF0C\u4F55\u8FDB\u8C0B\u8BDB\u5BA6\u5B98\uFF0C\u4E8B\u6CC4\uFF0C\u4ED6\u548C\u5176\u4F59\u51E0\u4E2A\u5E38\u4F8D\u8BBE\u8BA1\u4F0F\u6740\u4F55\u8FDB\uFF0C\u8881\u7ECD\u3001\u8881\u672F\u7B49\u4EBA\u95FB\u4F55\u8FDB\u88AB\u6740\uFF0C\u5165\u5BAB\u6740\u5C3D\u5BA6\u5B98\uFF0C\u540E\u6355\u6740\u8D75\u5FE0\u3002",
  caosong: "\u66F9\u5D69\uFF08\uFF1F\u2014194\u5E74\uFF09\uFF0C\u5B57\u5DE8\u9AD8\uFF0C\u6C9B\u90E1\u8C2F\u53BF\uFF08\u4ECA\u5B89\u5FBD\u7701\u4EB3\u5DDE\u5E02\uFF09\u4EBA\u3002\u4E1C\u6C49\u5927\u81E3\uFF0C\u5927\u957F\u79CB\u66F9\u817E\u7684\u517B\u5B50\uFF0C\u66F9\u64CD\u4E4B\u7236\u4EB2\u3002\u95E8\u836B\u5165\u4ED5\uFF0C\u5386\u4EFB\u53F8\u96B6\u6821\u5C09\u3001\u9E3F\u80EA\u537F\u3001\u5927\u53F8\u519C\uFF0C\u4F4D\u5217\u4E5D\u537F\uFF0C\u4F4D\u9AD8\u6743\u91CD\u3002\u4E2D\u5E73\u56DB\u5E74\uFF08187\u5E74\uFF09\uFF0C\u9760\u7740\u8D3F\u8D42\u4E2D\u5B98\uFF0C\u51FA\u4EFB\u592A\u5C09\uFF0C\u4F4D\u5217\u4E09\u516C\u3002\u4E2D\u5E73\u4E94\u5E74\uFF08188\u5E74\uFF09\uFF0C\u53D7\u7D2F\u4E8E\u9EC4\u5DFE\u4E4B\u4E71\uFF0C\u5750\u7F6A\u514D\u5B98\u3002\u5174\u5E73\u5143\u5E74\uFF08194\u5E74\uFF09\uFF0C\u6295\u5954\u5156\u5DDE\u7267\u66F9\u64CD\uFF0C\u9047\u5BB3\u4E8E\u5F90\u5DDE\u3002\u5EF6\u5EB7\u5143\u5E74\uFF08220\u5E74\uFF09\uFF0C\u8FFD\u5C0A\u9B4F\u56FD\u592A\u738B\u3002\u66F9\u9B4F\u5EFA\u7ACB\u540E\uFF0C\u8FFD\u5C0A\u7687\u5E1D\uFF0C\u8C25\u53F7\u4E3A\u592A\u3002",
  liangxing: "\u6881\u5174\uFF08\uFF1F-212\u5E74\uFF09\uFF0C\u6B66\u5A01\u90E1\u59D1\u81E7\u4EBA\u4E5F\uFF0C\u4E1C\u6C49\u672B\u5E74\u51C9\u5DDE\u519B\u9600\u4E4B\u4E00\u3002\u4E0E\u5F20\u6A2A\u3001\u8D3E\u8BE9\u3001\u6BB5\u7168\u662F\u540C\u4E61\uFF0C\u66FE\u65A9\u6740\u674E\u5095\u3002\u5EFA\u5B89\u5341\u516D\u5E74\uFF0C\u540C\u97E9\u9042\u3001\u9A6C\u8D85\u8054\u5408\uFF0C\u8D77\u5175\u53CD\u6297\u66F9\u64CD\u3002\u6881\u5174\u7387\u6B65\u9A91\u4E94\u5343\u591C\u88AD\u66F9\u519B\u5148\u5934\u90E8\u961F\u5F90\u6643\uFF0C\u88AB\u51FB\u9000\u3002\u8054\u519B\u6218\u8D25\u540E\uFF0C\u6881\u5174\u9003\u5230\u84DD\u7530\uFF0C\u52AB\u63A0\u5468\u56F4\u90E1\u53BF\u3002\u590F\u4FAF\u6E0A\u8FDB\u653B\u84DD\u7530\u8054\u5408\u90D1\u6D51\u5F81\u8BA8\u6881\u5174\uFF0C\u6881\u5174\u6218\u8D25\uFF0C\u4E0D\u77E5\u6240\u7EC8\u3002",
  zhangmiao: "\u5F20\u9088\uFF08\uFF1F\uFF0D195\u5E74\uFF09\uFF0C\u5B57\u5B5F\u5353\uFF0C\u4E1C\u5E73\u5BFF\u5F20\uFF08\u4ECA\u5C71\u4E1C\u4E1C\u5E73\u53BF\uFF09\u4EBA\u3002\u4E1C\u6C49\u5927\u81E3\u3001\u540D\u58EB\uFF0C\u201C\u516B\u53A8\u201D\u4E4B\u4E00\u3002\u4E3E\u5B5D\u5EC9\u51FA\u8EAB\uFF0C\u6388\u9A91\u90FD\u5C09\uFF0C\u51FA\u4EFB\u9648\u7559\u592A\u5B88\u3002\u53C2\u4E0E\u8BA8\u4F10\u8463\u5353\uFF0C\u53C2\u52A0\u6C74\u6C34\u4E4B\u6218\uFF0C\u5F52\u9644\u4E8E\u66F9\u64CD\u3002\u5174\u5E73\u5143\u5E74\uFF08194\u5E74\uFF09\uFF0C\u8D81\u7740\u66F9\u64CD\u8BA8\u4F10\u5F90\u5DDE\u7267\u9676\u8C26\uFF0C\u8054\u5408\u9648\u5BAB\u53D1\u52A8\u53DB\u4E71\uFF0C\u8FCE\u7ACB\u5415\u5E03\u4E3A\u5156\u5DDE\u7267\u3002\u53D7\u5230\u66F9\u64CD\u8BA8\u4F10\uFF0C\u5175\u8D25\u6295\u5954\u5F90\u5DDE\u7267\u5218\u5907\u3002\u5174\u5E73\u4E8C\u5E74\uFF0C\u5F20\u9088\u5411\u8881\u672F\u501F\u5175\u9014\u4E2D\uFF0C\u88AB\u90E8\u4E0B\u6240\u6740\u3002",
  duanwei: "\u6BB5\u7168\uFF08\uFF1F\uFF5E209\u5E74\uFF09\uFF0C\u5B57\u5FE0\u660E\uFF0C\u6B66\u5A01\u90E1\u59D1\u81E7\uFF08\u4ECA\u7518\u8083\u7701\u6B66\u5A01\u5E02\uFF09\u4EBA\u4E5F\u3002\u4E1C\u6C49\u672B\u5E74\u5C06\u9886\uFF0C\u4E1C\u6C49\u592A\u5C09\u6BB5\u988E\u540C\u65CF\u5144\u5F1F\uFF0C\u4E0E\u592A\u5C09\u8D3E\u8BE9\u3001\u5F20\u6D4E\u3001\u5BA3\u5A01\u4FAF\u5F20\u7EE3\u4E43\u662F\u540C\u4E61\u3002\u539F\u4E3A\u8463\u5353\u5E10\u4E0B\u5C06\u9886\uFF0C\u5949\u547D\u5C6F\u5175\u534E\u9634\uFF0C\u52E4\u52B3\u519C\u4E1A\u3002\u5174\u5E73\u4E8C\u5E74\uFF08195\u5E74\uFF09\uFF0C\u8FCE\u63A5\u6C49\u732E\u5E1D\u5218\u534F\u4E1C\u5F52\u6D1B\u9633\uFF0C\u4F9B\u7ED9\u8863\u98DF\u8865\u7ED9\uFF0C\u4E0E\u62A4\u9A7E\u5C06\u9886\u6768\u5B9A\u4E0D\u548C\uFF0C\u5F15\u53D1\u6FC0\u6218\u5341\u4F59\u5929\uFF0C\u542C\u4ECE\u6C49\u732E\u5E1D\u5218\u534F\u529D\u89E3\u3002\u4E1C\u6C49\u5EFA\u5B89\u4E09\u5E74\uFF08198\u5E74\uFF09\uFF0C\u653B\u6253\u9EC4\u767D\u57CE\uFF0C\u51FB\u6740\u674E\u5095\uFF0C\u5937\u5176\u4E09\u65CF\uFF0C\u5C01\u4E3A\u9547\u8FDC\u5C06\u519B\u3001\u95C5\u4E61\u4EAD\u4FAF\u3001\u5317\u5730\u592A\u5B88\uFF0C\u7D2F\u8FC1\u5927\u9E3F\u80EA\u3001\u91D1\u5149\u7984\u5927\u592B\u3002\u5EFA\u5B89\u5341\u56DB\u5E74\uFF08209\u5E74\uFF09\uFF0C\u5BFF\u7EC8\u6B63\u5BDD\u3002",
  zhangheng: "\u5F20\u6A2A\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u6B66\u5A01\u90E1\u59D1\u81E7\u4EBA\uFF0C\u4E1C\u6C49\u672B\u5E74\u51C9\u5DDE\u519B\u9600\u4E4B\u4E00\u3002\u4E0E\u6881\u5174\u3001\u8D3E\u8BE9\u3001\u6BB5\u7168\u4E43\u662F\u540C\u4E61\u3002\u5EFA\u5B89\u4E09\u5E74\uFF08198\uFF09\uFF0C\u5F20\u6A2A\u4E0E\u6881\u5174\u3001\u6BB5\u7168\u7B49\u65A9\u6740\u674E\u5095\u3002\u5341\u516D\u5E74\uFF08211\uFF09\uFF0C\u540C\u97E9\u9042\u3001\u9A6C\u8D85\u8054\u5408\uFF0C\u8D77\u5175\u53CD\u6297\u66F9\u64CD\uFF0C\u5175\u8D25\u540E\u4E0D\u77E5\u6240\u7EC8\u3002",
  wenqin: "\u6587\u94A6\uFF08\uFF1F~258\u5E74\uFF09\uFF0C\u5B57\u4EF2\u82E5\uFF0C\u6C9B\u56FD\u8C2F\u90E1\uFF08\u4ECA\u5B89\u5FBD\u7701\u4EB3\u5DDE\u5E02\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5C06\u9886\uFF0C\u66F9\u64CD\u90E8\u5C06\u6587\u7A37\u4E4B\u5B50\u3002\u9B4F\u660E\u5E1D\u592A\u548C\u5E74\u95F4\u6587\u94A6\u4EFB\u7259\u95E8\u5C06\u3001\u4E94\u8425\u6821\u7763\uFF0C\u540E\u62DC\u5E90\u6C5F\u592A\u5B88\u3001\u51A0\u519B\u5C06\u519B\uFF0C\u5609\u5E73\u5143\u5E74\uFF08249\u5E74\uFF09\uFF0C\u66F9\u723D\u53CA\u5176\u540C\u515A\u5728\u9AD8\u5E73\u9675\u4E4B\u53D8\u4E2D\u88AB\u6740\uFF0C\u6587\u94A6\u5FC3\u4E2D\u4E0D\u5B89\uFF0C\u6267\u653F\u7684\u53F8\u9A6C\u6C0F\u96C6\u56E2\u4E3A\u4E86\u5B89\u629A\u6587\u94A6\uFF0C\u5347\u5176\u4E3A\u524D\u5C06\u519B\u3001\u626C\u5DDE\u523A\u53F2\uFF0C\u4EFB\u804C\u671F\u95F4\u7ED3\u4EA4\u9547\u4E1C\u5C06\u519B\u6BCC\u4E18\u4FED\u3002\u51FB\u9000\u5434\u56FD\u592A\u5085\u8BF8\u845B\u606A\u8FDB\u653B\uFF0C\u53D6\u5F97\u4E00\u5B9A\u6218\u679C\u3002\u6B63\u5143\u4E8C\u5E74\uFF08255\u5E74\uFF09\uFF0C\u6587\u94A6\u4E0E\u9547\u4E1C\u5C06\u519B\u6BCC\u4E18\u4FED\u5728\u626C\u5DDE\u8D77\u5175\u8BA8\u4F10\u53F8\u9A6C\u5E08\uFF0C\u5175\u8D25\u540E\u6295\u5954\u5434\u56FD\uFF0C\u88AB\u5C01\u4E3A\u9547\u5317\u5927\u5C06\u519B\u3001\u5E7D\u5DDE\u7267\uFF0C\u5C01\u8C2F\u4FAF\u3002\u7518\u9732\u4E8C\u5E74\uFF08257\u5E74\uFF09\uFF0C\u6587\u94A6\u968F\u5434\u519B\u63F4\u6551\u8D77\u5175\u53CD\u6297\u53F8\u9A6C\u6C0F\u7684\u8BF8\u845B\u8BDE\uFF0C\u6B64\u540E\u56E0\u88AB\u53F8\u9A6C\u662D\u5927\u519B\u56F4\u56F0\uFF0C\u519B\u60C5\u544A\u6025\uFF0C\u6587\u94A6\u4E0E\u8BF8\u845B\u8BDE\u672C\u5C31\u6709\u77DB\u76FE\uFF0C\u5BF9\u6587\u94A6\u65E5\u76CA\u4E0D\u6EE1\u7684\u8BF8\u845B\u8BDE\u9042\u5C06\u6587\u94A6\u6740\u6B7B\u3002\u6DEE\u5357\u5E73\u5B9A\u4E4B\u540E\uFF0C\u6587\u94A6\u9057\u4F53\u88AB\u5176\u4E8C\u5B50\u6536\u655B\u5B89\u846C\u3002",
  qiuliju: "\u4E18\u529B\u5C45\uFF0C\u4E1C\u6C49\u672B\u5E74\u7684\u8FBD\u897F\u4E4C\u4E38\u5927\u4EBA\u3002\u62C9\u62E2\u4E2D\u5C71\u592A\u5B88\u5F20\u7EAF\u53CD\u53DB\u4E1C\u6C49\uFF0C\u5BC7\u7565\u9752\u3001\u5F90\u3001\u5E7D\u3001\u5180\u56DB\u5DDE\uFF0C\u6740\u7565\u540F\u6C11\u3002\u6B7B\u65F6\u8BA4\u4E3A\u513F\u5B50\u697C\u73ED\u5E74\u5E7C\uFF0C\u4E8E\u662F\u8BA9\u4ECE\u5B50\u8E4B\u987F\u603B\u6444\u4E09\u738B\u90E8\u3002",
  liuba: "\u5218\u5DF4\uFF08\uFF1F\uFF0D222\u5E74\uFF09\uFF0C\u5B57\u5B50\u521D\uFF0C\u8346\u5DDE\u96F6\u9675\u90E1\u70DD\u9633\u53BF\uFF08\u4ECA\u6E56\u5357\u7701\u8861\u9633\u53BF\u3001\u90B5\u4E1C\u53BF\u4E00\u5E26\uFF09\u4EBA\uFF0C\u4E1C\u6C49\u672B\u5E74\u81F3\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u65F6\u671F\u5B98\u5458\u3001\u540D\u58EB\u3002\u5218\u5DF4\u5C11\u77E5\u540D\uFF0C\u8346\u5DDE\u7267\u5218\u8868\u591A\u6B21\u5F81\u7528\u63A8\u4E3E\uFF0C\u5218\u5DF4\u5747\u4E0D\u5E94\u5C31\u3002\u66F9\u64CD\u5F81\u4F10\u8346\u5DDE\uFF0C\u8346\u5DDE\u58EB\u4EBA\u591A\u5F52\u5218\u5907\uFF0C\u5218\u5DF4\u5374\u5317\u4E0A\u6295\u9760\u66F9\u64CD\u3002\u540E\u53D7\u66F9\u64CD\u547D\u4EE4\u62DB\u964D\u8346\u5357\u4E09\u90E1\uFF0C\u4E0D\u6599\u5148\u4E3A\u5218\u5907\u6240\u5F97\uFF0C\u5218\u5DF4\u4E0D\u80FD\u590D\u547D\u66F9\u64CD\uFF0C\u9042\u8FDC\u81F3\u4EA4\u8DBE\uFF0C\u53C8\u8F97\u8F6C\u8FDB\u5165\u76CA\u5DDE\u3002\u5218\u5907\u5E73\u5B9A\u76CA\u5DDE\u540E\uFF0C\u5218\u5DF4\u5F52\u9644\u5218\u5907\uFF0C\u4E3A\u5DE6\u5C06\u519B\u897F\u66F9\u63BE\uFF0C\u6CD5\u6B63\u6B7B\u540E\u63A5\u4EFB\u5C1A\u4E66\u4EE4\u3002\u7AE0\u6B66\u4E8C\u5E74\uFF08222\u5E74\uFF09\u53BB\u4E16\u3002\u5218\u5DF4\u535A\u5B66\u591A\u624D\uFF0C\u4E3A\u5218\u5907\u89E3\u51B3\u5165\u8700\u540E\u7684\u8D22\u653F\u56F0\u96BE\u95EE\u9898\uFF0C\u53C8\u4E0E\u8BF8\u845B\u4EAE\u7B49\u5171\u5236\u8700\u6C49\u7684\u6CD5\u5F8B\u6587\u4EF6\u300A\u8700\u79D1\u300B\u3002\u4E3A\u4EBA\u7B80\u6734\u6E05\u9AD8\uFF0C\u9000\u65E0\u79C1\u4EA4\uFF0C\u66F9\u9B4F\u5927\u81E3\u9648\u7FA4\u751A\u656C\u91CD\u4E4B\u3002\u6240\u8457\u5F55\u4E8E\u300A\u5218\u4EE4\u541B\u96C6\u300B\u3002",
  pengyang: "\u5F6D\u7F95\uFF08184\u5E74\uFF0D220\u5E74\uFF09\uFF0C\u5B57\u6C38\u5E74\uFF0C\u5E7F\u6C49\uFF08\u4ECA\u56DB\u5DDD\u5E7F\u6C49\u5317\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u5B98\u540F\u3002\u5F6D\u7F95\u8D77\u521D\u5728\u76CA\u5DDE\u4EFB\u4E66\u4F50\uFF0C\u4F46\u540E\u6765\u5176\u4ED6\u4EBA\u5411\u76CA\u5DDE\u7267\u5218\u748B\u8BFD\u8C24\u4ED6\uFF0C\u5218\u748B\u4E8E\u662F\u4EE5\u201C\u9AE1\u94B3\u201D\uFF08\u5243\u53BB\u5934\u53D1\u548C\u80E1\u987B\uFF0C\u5E76\u6234\u4E0A\u5211\u5177\uFF09\u5904\u7F5A\u4ED6\uFF0C\u5E76\u4E14\u8D2C\u5974\u96B6\u3002\u6B64\u65F6\u5218\u5907\u5165\u8700\uFF0C\u5F6D\u7F95\u60F3\u6295\u9760\u5218\u5907\uFF0C\u4E8E\u662F\u53BB\u89C1\u5E9E\u7EDF\u3002\u5E9E\u7EDF\u548C\u4ED6\u4F1A\u9762\u540E\u5F88\u6B23\u8D4F\u4ED6\uFF0C\u800C\u6CD5\u6B63\u4EA6\u5F88\u6E05\u695A\u5F6D\u7F95\uFF0C\u4E8E\u662F\u4E8C\u4EBA\u5171\u540C\u5411\u5218\u5907\u63A8\u8350\u5F6D\u7F95\u3002\u5218\u5907\u591A\u6B21\u547D\u4EE4\u5F6D\u7F95\u4F20\u9012\u519B\u60C5\u548C\u6307\u793A\u7ED9\u8BF8\u5C06\uFF0C\u8868\u73B0\u90FD\u5341\u5206\u6EE1\u610F\uFF0C\u65E5\u6E10\u88AB\u8D4F\u8BC6\u3002\u5218\u5907\u5165\u4E3B\u76CA\u5DDE\uFF0C\u9886\u76CA\u5DDE\u7267\u540E\u5C31\u4EFB\u547D\u4ED6\u4E3A\u6CBB\u5DDE\u4ECE\u4E8B\u3002\u5F6D\u7F95\u89C1\u6B64\uFF0C\u53C8\u53D8\u5F97\u56A3\u5F20\u81EA\u77DC\uFF0C\u8BF8\u845B\u4EAE\u5BF9\u4ED6\u793C\u5F85\u4F46\u5FC3\u4E2D\u5E76\u4E0D\u559C\u6B22\u4ED6\uFF0C\u591A\u6B21\u5BC6\u544A\u5218\u5907\uFF0C\u8BF4\u5F6D\u7F95\u201C\u5FC3\u5927\u5FD7\u5E7F\uFF0C\u96BE\u53EF\u4FDD\u5B89\u201D\u3002\u5218\u5907\u89C1\u8BF8\u845B\u4EAE\u8FD9\u6837\u8BF4\uFF0C\u51B3\u5B9A\u758F\u8FDC\u5F6D\u7F95\uFF0C\u53C8\u89C2\u5BDF\u4ED6\u884C\u4E8B\uFF0C\u4E8E\u662F\u8D2C\u4ED6\u4E3A\u6C5F\u9633\u592A\u5B88\u3002\u5F6D\u7F95\u89C1\u5C06\u88AB\u6D3E\u5F80\u5916\u5730\uFF0C\u5FC3\u611F\u4E0D\u60A6\uFF0C\u4E0E\u9A6C\u8D85\u89C1\u9762\u65F6\u53C8\u66FE\u5BF9\u4ED6\u8BF4\u201C\u8001\u9769\u8352\u6096\uFF0C\u53EF\u590D\u9053\u90AA\uFF01\u201D\u201C\u537F\u4E3A\u5176\u5916\uFF0C\u6211\u4E3A\u5176\u5185\uFF0C\u5929\u4E0B\u4E0D\u8DB3\u5B9A\u4E5F\u3002\u201D\u9A6C\u8D85\u542C\u540E\u5927\u60CA\uFF0C\u5F6D\u7F95\u8D70\u540E\u4EE5\u4ED6\u7684\u8BF4\u8BDD\u544A\u53D1\u5F6D\u7F95\uFF0C\u5F6D\u7F95\u4E8E\u662F\u88AB\u6536\u76D1\u4E0B\u72F1\u3002\u6700\u540E\u5F6D\u7F95\u88AB\u5904\u6B7B\uFF0C\u6B7B\u65F6\u4E09\u5341\u4E03\u5C81\u3002",
  dongxie: "\u8463\u5353\u4E4B\u5973\uFF0C\u725B\u8F85\u4E4B\u59BB\u3002\u5728\u300A\u4E09\u56FD\u7FA4\u82F1\u4F20\u300B\u4E2D\u540D\u4E3A\u8463\u5B9C\uFF0C\u5728\u7535\u89C6\u5267\u300A\u4E09\u56FD\u7FA4\u82F1\u4F1A\u4E4B\u5415\u5E03\u4E0E\u8C82\u8749\u300B\u4E2D\u540D\u4E3A\u8463\u5A9B\u3002",
  caoanmin: "\u66F9\u5B89\u6C11\uFF08\uFF1F-197\u5E74\uFF09\uFF0C\u6C9B\u56FD\u8C2F\u53BF\uFF08\u4ECA\u5B89\u5FBD\u4EB3\u5DDE\uFF09\u4EBA\uFF0C\u5B57\u5B89\u6C11\u3002\u4E1C\u6C49\u65F6\u671F\u4EBA\u7269\uFF0C\u66F9\u5FB7\u4E4B\u5B50\uFF0C\u66F9\u64CD\u4E4B\u4F84\uFF0C\u66F9\u6602\u7684\u5802\u5144\u5F1F\uFF0C\u66F9\u4E15\u7684\u5802\u5144\uFF0C\u6B7B\u4E8E\u5B9B\u57CE\u4E4B\u6218\u3002\u6309\u66F9\u4E15\u300A\u5178\u8BBA\u300B\u8BB0\u8F7D\u7684\u201C\u4EA1\u5144\u5B5D\u5EC9\u5B50\u8129\u3001\u4ECE\u5144\u5B89\u6C11\u9047\u5BB3\u3002\u201D\u7B49\u60C5\u51B5\u6765\u770B\uFF0C\u5B89\u6C11\u5E94\u8BE5\u662F\u66F9\u64CD\u4F84\u5B50\u9519\u4E0D\u4E86\uFF0C\u66F9\u4E15\u662F\u4ED6\u4EEC\u5C5E\u4E8E\u5144\u5F1F\u5173\u7CFB\u80AF\u5B9A\u4E0D\u4F1A\u5F04\u9519\u3002\u53E6\u5916\u4ECE\u5178\u8BBA\u7684\u8BB0\u8F7D\u6765\u770B\u5B89\u6C11\u662F\u548C\u5B50\u8129\u5E76\u63D0\u7684\uFF0C\u5B50\u8129\u662F\u66F9\u6602\u7684\u5B57\uFF0C\u5B89\u6C11\u5219\u80AF\u5B9A\u4E5F\u662F\u5B57\u4E0D\u662F\u540D\uFF0C\u81F3\u4E8E\u4E09\u56FD\u5FD7\u4E2D\u8BB0\u8F7D\u5219\u5E94\u53D6\u81EA\u66F9\u4E15\u4E4B\u300A\u5178\u8BBA\u300B\u4F46\u9648\u5BFF\u53C8\u4E0D\u77E5\u66F9\u5B89\u6C11\u5176\u540D\uFF0C\u6545\u5199\u4E3A\u201C\u957F\u5B50\u6602\u3001\u5F1F\u5B50\u5B89\u6C11\u201D\u3002",
  dufuren: "\u675C\u592B\u4EBA\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E1C\u6C49\u672B\u5E74\u81F3\u4E09\u56FD\u65F6\u4EBA\u3002\u6709\u5F02\u8272\uFF0C\u539F\u4E3A\u5415\u5E03\u5C06\u79E6\u5B9C\u7984\u4E4B\u59BB\uFF0C\u751F\u5B50\u79E6\u6717\u3002\u540E\u4E3A\u66F9\u64CD\u7EB3\u4E3A\u59BE\uFF0C\u53C8\u751F\u66F9\u6797\u3001\u66F9\u886E\u3001\u91D1\u4E61\u516C\u4E3B\u3002",
  mifangfushiren: "\u7CDC\u82B3\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u5B50\u65B9\uFF0C\u4E1C\u6D77\u90E1\u6710\u53BF\uFF08\u4ECA\u6C5F\u82CF\u7701\u8FDE\u4E91\u6E2F\u5E02\uFF09\u4EBA\u3002\u6C49\u672B\u4E09\u56FD\u65F6\u671F\u8700\u56FD\u5C06\u9886\uFF0C\u5218\u5907\u7CDC\u592B\u4EBA\u7684\u5144\u5F1F\u3002\u7CDC\u82B3\u672C\u4E3A\u5F90\u5DDE\u7267\u9676\u8C26\u90E8\u4E0B\uFF0C\u66FE\u88AB\u66F9\u64CD\u8868\u4E3A\u5F6D\u57CE\u76F8\u3002\u540E\u6765\u8F9E\u5B98\uFF0C\u968F\u5218\u5907\u4ECE\u5F90\u5DDE\u8F97\u8F6C\u81F3\u90BA\u57CE\u3001\u6C5D\u5357\u3001\u65B0\u91CE\u3001\u957F\u5742\u5761\u3001\u6C5F\u590F\u7B49\u5730\uFF0C\u5954\u6CE2\u591A\u5E74\u3002\u5085\u58EB\u4EC1\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u541B\u4E49\uFF0C\u5E7D\u5DDE\u5E7F\u9633\u90E1\uFF08\u4ECA\u5317\u4EAC\u5E02\uFF09\u4EBA\uFF0C\u5218\u5907\u624B\u4E0B\u5C06\u9886\u3002\u53D7\u5230\u5218\u5907\u7684\u91CD\u7528\uFF0C\u4F46\u88AB\u5173\u7FBD\u8F7B\u6162\u3002<br>\u5218\u5907\u79F0\u6C49\u4E2D\u738B\u65F6\uFF0C\u7CDC\u82B3\u4E3A\u5357\u90E1\u592A\u5B88\uFF0C\u4F46\u53D7\u5230\u5173\u7FBD\u7684\u8F7B\u6162\u3002\u540E\u6765\uFF0C\u56E0\u672A\u5B8C\u6210\u4F9B\u7ED9\u519B\u8D44\u7684\u4EFB\u52A1\u800C\u88AB\u5173\u7FBD\u8D23\u9A82\uFF0C\u5FC3\u4E2D\u4E0D\u5B89\u3002\u5415\u8499\u88AD\u53D6\u8346\u5DDE\u65F6\uFF0C\u5C06\u5DF2\u7ECF\u6295\u964D\u7684\u5085\u58EB\u4EC1\u5C55\u793A\u7ED9\u7CDC\u82B3\uFF0C\u7CDC\u82B3\u4E8E\u662F\u9009\u62E9\u6295\u964D\uFF0C\u5BFC\u81F4\u5173\u7FBD\u5175\u8D25\u88AB\u6740\u3002\u6B64\u540E\uFF0C\u5728\u5434\u56FD\u62C5\u4EFB\u5C06\u519B\uFF0C\u5E76\u4E14\u4E3A\u5434\u5F81\u4F10\u3002",
  tongyuan: "\u7AE5\u6E0A\uFF0C\u5B57\u96C4\u4ED8\uFF0C\u6B66\u672F\u540D\u5BB6\uFF0C\u4E0E\u5E76\u5DDE\u674E\u5F66\u662F\u7ED3\u62DC\u5144\u5F1F\uFF0C\u4E24\u4EBA\u5747\u5E08\u627F\u4E49\u7236\u7389\u771F\u5B50\uFF0C\u4E24\u4EBA\u5206\u522B\u5A36\u4E86\u6CB3\u5317\u989C\u5BB6\u7684\u4E24\u4F4D\u5927\u5C0F\u59D0\u989C\u4E91\u3001\u989C\u96E8\u3002\u7AE5\u98DE\u4E4B\u7236\uFF0C\u6709\u5F20\u4EFB\u3001\u5F20\u7EE3\u4E3A\u5165\u5BA4\u5F1F\u5B50\uFF0C\u665A\u5E74\u6536\u8D75\u4E91\u4E3A\u5173\u95E8\u5F1F\u5B50\uFF0C\u4F20\u5176\u6BD5\u751F\u6240\u5B66\u3002\u5176\u6210\u540D\u6280\u4E3A\u201C\u767E\u9E1F\u671D\u51E4\u67AA\u201D\u3002\u7AE5\u6E0A\u662F\u5357\u65B9\u82CF\u5DDE\u8BC4\u8BDD\u4E09\u56FD\u4E2D\u7684\u539F\u521B\u4EBA\u7269\uFF0C\u5728\u5386\u53F2\u4E2D\u4EE5\u53CA\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u5E76\u4E0D\u5B58\u5728\u3002",
  //zhangning:'张宁，东汉末年大贤良师张角的女儿。自幼学习太平道法，掌握天地法则。',
  xinping: "\u8F9B\u8BC4\uFF08\uFF1F\uFF0D204\u5E74\uFF09\uFF0C\u5B57\u4EF2\u6CBB\uFF0C\u988D\u5DDD\u9633\u7FDF\u4EBA\uFF0C\u4E1C\u6C49\u672B\u5E74\u4EBA\u7269\u3002\u66F9\u9B4F\u536B\u5C09\u8F9B\u6BD7\u4E4B\u5144\u3002\u539F\u662F\u97E9\u99A5\u90E8\u4E0B\uFF0C\u97E9\u99A5\u9003\u4EA1\u540E\u8F6C\u800C\u8F85\u4F50\u8881\u7ECD\u3002\u8881\u7ECD\u6B7B\u540E\uFF0C\u8F9B\u8BC4\u3001\u90ED\u56FE\u6B32\u7ACB\u8881\u8C2D\u4E3A\u4E3B\uFF0C\u4E0E\u5BA1\u914D\u7B49\u4E0D\u548C\u3002\u540E\u6765\u66F9\u64CD\u7834\u90BA\uFF0C\u5176\u5F1F\u8F9B\u6BD7\u5728\u57CE\u4E0B\u529D\u964D\u3002\u5BA1\u914D\u6012\u9063\u624B\u4E0B\u5C06\u8F9B\u8BC4\u5168\u5BB6\u6740\u5BB3\u3002",
  hanmeng: "\u97E9\u731B\uFF0C\u53C8\u540D\u97E9\u82E5\u3001\u97E9\u8340\u3001\u97E9\u6CE3\uFF08\u4E0A\u8340\u4E0B\u5927\uFF09 \uFF0C\u4E1C\u6C49\u672B\u5E74\u8881\u7ECD\u5E10\u4E0B\u540D\u5C06\uFF0C\u6216\u4E0E\u300A\u66F9\u7792\u4F20\u300B\u6240\u8A00\u97E9\u8392\u5B50\u4E3A\u540C\u4E00\u4EBA\u3002\u516C\u5143200\u5E74\uFF0C\u5B98\u6E21\u4E4B\u6218\u7206\u53D1\u3002\u8881\u7ECD\u6D3E\u9063\u97E9\u731B\u52AB\u63A0\u66F9\u64CD\u519B\u7684\u897F\u9053\uFF0C\u88AB\u66F9\u519B\u90E8\u5C06\u66F9\u4EC1\u51FB\u7834\u4E8E\u9E21\u6D1B\u5C71\u3002\u8881\u7ECD\u53C8\u6D3E\u97E9\u731B\u524D\u53BB\u8FD0\u9001\u7CAE\u8F66\uFF0C\u56E0\u4E3A\u8F7B\u654C\u88AB\u66F9\u519B\u90E8\u5C06\u5F90\u6643\u3001\u53F2\u6DA3\u51FB\u9000\u3002",
  yanfuren: "\u300A\u4E09\u56FD\u5FD7\u300B\u4E2D\u4E1C\u6C49\u672B\u5E74\u8457\u540D\u6B66\u5C06\u5415\u5E03\u6709\u4E00\u59BB\u5B50\uFF0C\u4F46\u59D3\u540D\u672A\u8F7D\u4E8E\u53F2\u4E66\uFF0C\u6216\u4E3A\u9B4F\u7EED\u7684\u59D0\u59B9\u9B4F\u6C0F\u3002\u5728\u674E\u5095\u90ED\u6C5C\u4E4B\u4E71\u671F\u95F4\u66FE\u53D7\u56F0\uFF0C\u5E78\u4E8F\u88AB\u5E9E\u8212\u6240\u6551\uFF0C\u79C1\u85CF\u4E8E\u5E9C\u4E2D\u800C\u5F97\u4EE5\u5E78\u514D\u3002\u5415\u5E03\u88AB\u66F9\u64CD\u56F4\u56F0\u65F6\uFF0C\u53CD\u5BF9\u9648\u5BAB\u7684\u8BA1\u8C0B\uFF0C\u5BFC\u81F4\u4E86\u5415\u5E03\u7684\u5931\u8D25\u3002\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\uFF0C\u59D3\u4E25\uFF0C\u901A\u79F0\u4E25\u592B\u4EBA\uFF0C\u548C\u5415\u5E03\u751F\u6709\u4E00\u5973\u6B32\u5AC1\u4E8E\u8881\u672F\u4E4B\u5B50\uFF0C\u672A\u679C\uFF0C\u5415\u5E03\u5931\u8D25\u540E\u4E0E\u5176\u5973\u4E00\u540C\u9001\u5F80\u8BB8\u660C\u3002",
  haomeng: "\u90DD\u840C\uFF08\uFF1F\uFF0D196\u5E74\uFF09\uFF0C\u4E1C\u6C49\u672B\u5E74\u5415\u5E03\u5E10\u4E0B\u540D\u5C06\u3002\u5EFA\u5B89\u5143\u5E74\uFF08196\u5E74\uFF09\uFF0C\u90DD\u840C\u5728\u8881\u672F\u7684\u6002\u607F\u4E0B\u53CD\u53DB\u5415\u5E03\uFF0C\u66FE\u4E00\u5EA6\u6253\u5F97\u5415\u5E03\u8EB2\u5165\u5395\u6240\u3002\u540E\u6765\uFF0C\u88AB\u5415\u5E03\u90E8\u5C06\u9AD8\u987A\u6240\u963B\uFF0C\u5176\u90E8\u5C06\u66F9\u6027\u4E34\u9635\u53CD\u53DB\uFF0C\u6700\u7EC8\u88AB\u9AD8\u987A\u6240\u6740\u3002\u5728\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\uFF0C\u5415\u5E03\u88AB\u56F4\u4E0B\u90B3\u65F6\uFF0C\u90DD\u840C\u62A4\u9001\u8BB8\u6C5C\u738B\u6977\u56DE\u57CE\u65F6\uFF0C\u88AB\u5F20\u98DE\u64D2\u83B7\uFF0C\u88AB\u66F9\u64CD\u6240\u6740\u3002",
  licaiwei: "\u674E\u91C7\u8587\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u6C49\u672B\u5C06\u9886\u5E9E\u5FB7\u4E4B\u59BB\uFF0C\u5E9E\u4F1A\u4E4B\u6BCD\u3002\u8944\u6A0A\u4E4B\u6218\u65F6\uFF0C\u5E9E\u5FB7\u4EFB\u5148\u950B\uFF0C\u968F\u4E8E\u7981\u7387\u519B\u589E\u63F4\u9A7B\u5B88\u6A0A\u57CE\u7684\u66F9\u4EC1\u3002\u51FA\u6218\u524D\uFF0C\u4ED6\u5C06\u59BB\u5B50\u674E\u91C7\u8587\u4E0E\u5E74\u4EC5\u516D\u5C81\u7684\u513F\u5B50\u5E9E\u4F1A\u53EB\u6765\u9762\u524D\uFF0C\u5BF9\u674E\u91C7\u8587\u8BF4\uFF1A\u201C\u543E\u4ECA\u4E3A\u5148\u950B\uFF0C\u4E49\u5F53\u6548\u6B7B\u7586\u573A\u3002\u6211\u82E5\u6B7B\uFF0C\u6C5D\u597D\u751F\u770B\u517B\u543E\u513F\u3002\u543E\u513F\u6709\u5F02\u76F8\uFF0C\u957F\u5927\u5FC5\u5F53\u4E0E\u543E\u62A5\u4EC7\u4E5F\u3002\u201D\u674E\u91C7\u8587\u95FB\u8A00\uFF0C\u4E0E\u513F\u5B50\u75DB\u54ED\u9001\u522B\u5E9E\u5FB7\u3002\u5979\u77E5\u9053\u4E08\u592B\u5DF2\u4E0B\u5B9A\u51B3\u5FC3\uFF0C\u82E5\u65E0\u6CD5\u80DC\u5229\u5F52\u8FD8\u5219\u5FC5\u5F53\u6218\u6B7B\u6C99\u573A\uFF0C\u7EDD\u4E0D\u4F1A\u6295\u964D\u6C42\u751F\u3002\u5176\u540E\u524D\u7EBF\u679C\u7136\u4F20\u6765\u6D88\u606F\uFF1A\u9B4F\u519B\u5168\u519B\u8986\u6CA1\uFF0C\u4E8E\u7981\u6295\u964D\uFF0C\u5E9E\u5FB7\u8A93\u6B7B\u4E0D\u964D\u88AB\u5173\u7FBD\u6240\u6740\u3002\u5176\u5B50\u5E9E\u4F1A\u81EA\u5E7C\u4E27\u7236\uFF0C\u7531\u6BCD\u4EB2\u629A\u517B\u957F\u5927\u3002\u6210\u5E74\u540E\uFF0C\u5E9E\u4F1A\u6027\u683C\u52C7\u70C8\uFF0C\u6709\u5148\u7236\u4E4B\u98CE\u3002\u4ED6\u591A\u6B21\u7ACB\u4E0B\u6218\u529F\uFF0C\u6DF1\u53D7\u9B4F\u6587\u5E1D\u66F9\u4E15\u7684\u559C\u7231\u3002\u540E\u6765\u5E9E\u4F1A\u968F\u949F\u4F1A\u3001\u9093\u827E\u4F10\u8700\uFF0C\u6210\u90FD\u57CE\u7834\u4E4B\u540E\uFF0C\u5C3D\u706D\u5173\u6C0F\u5BB6\u4EE5\u62A5\u7236\u4EC7\u3002",
  yanrou: "\u960E\u67D4\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u71D5\u56FD\u5E7F\u9633\uFF08\u4ECA\u5317\u4EAC\u5E02\u9644\u8FD1\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u540D\u5C06\u3002\u5E74\u5C11\u65F6\u66FE\u88AB\u4E4C\u4E38\u3001\u9C9C\u5351\u4FD8\u864F\uFF0C\u540E\u6765\u5374\u5F97\u5230\u4ED6\u4EEC\u7684\u4FE1\u4EFB\u3002\u5218\u865E\u6B7B\u540E\uFF0C\u960E\u67D4\u88AB\u9C9C\u4E8E\u8F85\u7B49\u63A8\u4E3E\u4E3A\u4E4C\u4E38\u53F8\u9A6C\uFF0C\u8054\u7CFB\u9C9C\u5351\u4E3A\u5218\u865E\u62A5\u4EC7\uFF0C\u548C\u516C\u5B59\u74D2\u5BF9\u6297\u3002\u5728\u5B98\u6E21\u4E4B\u6218\u65F6\u5F52\u66F9\u64CD\uFF0C\u62DC\u62A4\u4E4C\u4E38\u6821\u5C09\uFF0C\u5BF9\u66F9\u64CD\u8BA8\u4F10\u4E4C\u4E38\u6709\u529F\uFF0C\u8D50\u7235\u5173\u5185\u4FAF\u3002\u66F9\u64CD\u5F85\u5176\u5982\u5B50\uFF0C\u66F9\u4E15\u4E5F\u89C6\u5176\u5982\u4EB2\u5144\u5F1F\uFF0C\u960E\u67D4\u5750\u9547\u5317\u65B9\uFF0C\u7EDF\u5E05\u5E7D\u5DDE\u5175\u9A6C\uFF0C\u6297\u51FB\u80E1\u4EBA\u7684\u5165\u4FB5\u3002\u66F9\u4E15\u5373\u4F4D\u540E\uFF0C\u960E\u67D4\u88AB\u62DC\u4E3A\u5EA6\u8FBD\u5C06\u519B\u3002",
  qinyilu: "\u79E6\u5B9C\u7984\uFF08\uFF1F\u2014200\u5E74\uFF09\uFF0C\u5E76\u5DDE\u4E91\u4E2D\u90E1\u4E91\u4E2D\u53BF\u4EBA\uFF08\u4ECA\u5185\u8499\u53E4\u81EA\u6CBB\u533A\u547C\u548C\u6D69\u7279\u5E02\u6258\u514B\u6258\u53BF\u53E4\u57CE\u9547\uFF09\u3002\u4E1C\u6C49\u519B\u9600\u5415\u5E03\u7684\u90E8\u5C06\u3002\u5415\u5E03\u6218\u8D25\u540E\u5F52\u964D\u66F9\u64CD\uFF0C\u540E\u4E3A\u5F20\u98DE\u6240\u6740\u3002",
  fengfang: "\u51AF\u65B9\uFF0C\u5176\u5B57\u4E0D\u8BE6\uFF0C\u53F8\u96B6\u4EBA\u3002\u521D\u638C\u6821\u4E8B\uFF0C\u76D1\u5BDF\u4EAC\u5E08\u53CA\u5468\u8FB9\u5730\u533A\uFF0C\u523A\u63A2\u6587\u6B66\u767E\u5B98\u79D8\u4E8B\u3002\u5341\u5E38\u4F8D\u4E4B\u4E71\u540E\uFF0C\u8463\u5353\u8FDB\u4EAC\uFF0C\u638C\u63A7\u671D\u653F\u3002\u51AF\u65B9\u8BA4\u4E3A\u4ED6\u80F8\u6000\u4E0D\u81E3\u4E4B\u5FC3\uFF0C\u4E8E\u662F\u5F03\u5B98\u643A\u5973\u513F\u51AF\u59A4\u81F3\u6C5F\u5357\u907F\u7978\u3002\u5176\u540E\u8463\u5353\u679C\u7136\u4E71\u653F\uFF0C\u4EAC\u5E08\u4E4B\u5730\u751F\u7075\u6D82\u70AD\uFF0C\u66F4\u5C06\u6D1B\u9633\u4ED8\u4E4B\u4E00\u70AC\u3002\u51AF\u65B9\u56E0\u5176\u5148\u89C1\u4E4B\u660E\u5F97\u4EE5\u4FDD\u5168\u5BB6\u4EBA\u3002<br>\u51AF\u59A4\u957F\u5927\u6210\u4EBA\u540E\uFF0C\u6709\u503E\u56FD\u4E4B\u8C8C\u3002\u4E00\u65E5\u8881\u672F\u767B\u57CE\u89C2\u666F\uFF0C\u5F97\u89C1\u51AF\u59A4\uFF0C\u5FC3\u4E2D\u975E\u5E38\u559C\u6B22\uFF0C\u4E8E\u662F\u5C06\u5176\u7EB3\u4E3A\u592B\u4EBA\u3002\u51AF\u65B9\u5FC3\u5FE7\u81EA\u5BB6\u5973\u513F\u4E0D\u8C19\u4E16\u4E8B\uFF0C\u4E8E\u662F\u5C06\u53EF\u4EE5\u8BA9\u4EBA\u66F4\u663E\u59A9\u5A9A\u7684\u5BB6\u4F20\u5B9D\u68B3\u4EA4\u7ED9\u5979\uFF0C\u5E0C\u671B\u80FD\u501F\u6B64\u4F7F\u5176\u83B7\u5F97\u8881\u672F\u7684\u5BA0\u7231\u3002\u5176\u540E\u679C\u7136\u4F20\u6765\u8881\u672F\u504F\u7231\u51AF\u592B\u4EBA\u7684\u6D88\u606F\uFF0C\u51AF\u65B9\u56E0\u6B64\u5BBD\u5FC3\uFF0C\u63A5\u53D7\u4E86\u8881\u672F\u7684\u5F81\u8F9F\uFF0C\u4E3A\u5176\u6548\u529B\u3002\u7136\u800C\u597D\u666F\u4E0D\u957F\uFF0C\u6CA1\u8FC7\u591A\u4E45\uFF0C\u51AF\u59A4\u81EA\u7F22\u8EAB\u4EA1\u7684\u6D88\u606F\u4F20\u51FA\uFF0C\u51AF\u65B9\u60B2\u6124\u4E0D\u5DF2\uFF0C\u5F03\u5B98\u800C\u8D70\uFF0C\u81EA\u6B64\u9500\u58F0\u533F\u8FF9\u3002",
  bianxi: "\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u91CC\u7684\u4EBA\u7269\u3002\u6C5C\u6C34\u5173\u5B88\u5C06\uFF0C\u5E76\u5DDE\u4EBA\u6C0F\u3002\u539F\u662F\u9EC4\u5DFE\u4F59\u515A\uFF0C\u540E\u6295\u66F9\u64CD\uFF0C\u62E8\u6765\u5B88\u6C5C\u6C34\u5173\u3002\u5584\u4F7F\u6D41\u661F\u9524\u3002\u5728\u9547\u56FD\u5BFA\u8BBE\u4E0B\u4F0F\u5175\u6B32\u8C0B\u5BB3\u5343\u91CC\u5BFB\u5144\u7684\u5173\u7FBD\uFF0C\u4F46\u662F\u5BFA\u4E2D\u50E7\u4EBA\u666E\u51C0\u6697\u793A\u52A0\u4EE5\u89E3\u6551\u3002\u6700\u540E\u88AB\u5173\u7FBD\u65A9\u6740\u3002",
  niufu: "\u725B\u8F85\uFF0C\u4E1C\u6C49\u672B\u5E74\u6B66\u5C06\uFF0C\u4E1C\u6C49\u76F8\u56FD\u8463\u5353\u7684\u5973\u5A7F\u3002\u66FE\u4EFB\u4E2D\u90CE\u5C06\uFF0C\u5F81\u8BA8\u767D\u6CE2\u519B\uFF0C\u4E0D\u80FD\u53D6\u80DC\u3002\u8463\u5353\u88AB\u6740\u65F6\uFF0C\u725B\u8F85\u522B\u5C6F\u4E8E\u9655\u5730\u3002\u5415\u5E03\u6D3E\u674E\u8083\u524D\u53BB\u5F81\u8BA8\u725B\u8F85\uFF0C\u88AB\u725B\u8F85\u51FB\u8D25\u3002\u540E\u6765\uFF0C\u725B\u8F85\u8425\u4E2D\u6709\u58EB\u5175\u534A\u591C\u80CC\u53DB\u51FA\u9003\uFF0C\u9020\u6210\u5185\u4E71\uFF0C\u725B\u8F85\u4EE5\u4E3A\u6574\u8425\u7686\u53DB\uFF0C\u4E8E\u662F\u5E26\u7740\u91D1\u94F6\u73E0\u5B9D\uFF0C\u72EC\u4E0E\u4EB2\u4FE1\u80E1\u8D64\u513F\u7B49\u4E94\u516D\u4EBA\u903E\u57CE\u5317\u6E21\u6CB3\u3002\u8D64\u513F\u7B49\u4EBA\u4EE5\u7EF3\u7D22\u7CFB\u5728\u725B\u8F85\u8170\u95F4\u5C06\u5176\u4ECE\u57CE\u5934\u653E\u4E0B\uFF0C\u4F46\u8D64\u513F\u7B49\u56E0\u4E3A\u8C0B\u8D22\u800C\u5728\u79BB\u5730\u9762\u6570\u4E08\u9AD8\u7684\u5730\u65B9\u5C31\u677E\u5F00\u4E86\u7EF3\u5B50\u4F7F\u5F97\u725B\u8F85\u91CD\u91CD\u6454\u5728\u5730\u4E0A\u8170\u90E8\u53D7\u4F24\uFF0C\u800C\u540E\u8D64\u513F\u4E0E\u8BF8\u80E1\u4EBA\u5C06\u725B\u8F85\u65A9\u9996\uFF0C\u5C06\u5176\u9996\u7EA7\u9001\u53BB\u957F\u5B89\u3002",
  wangwei: "\u738B\u5A01\uFF0C\u4E1C\u6C49\u672B\u5E74\u4EBA\u3002\u8346\u5DDE\u523A\u53F2\u5218\u8868\u90E8\u4E0B\u5C06\u9886\uFF0C\u4E43\u5FE0\u4E49\u4E4B\u58EB\u3002\u5218\u8868\u4EA1\u540E\uFF0C\u5218\u742E\u6295\u964D\u66F9\u64CD\uFF0C\u738B\u5A01\u5411\u5218\u742E\u732E\u8BA1\u5077\u88AD\u66F9\u64CD\uFF0C\u5218\u742E\u6CA1\u6709\u91C7\u7EB3\u3002\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\uFF0C\u66F9\u64CD\u8868\u5218\u742E\u4E3A\u9752\u5DDE\u523A\u53F2\uFF0C\u4F7F\u8FDC\u79BB\u6545\u4E61\uFF0C\u65F6\u53EA\u6709\u738B\u5A01\u8FFD\u968F\uFF0C\u66F9\u64CD\u590D\u9063\u4E8E\u7981\u8FFD\u6740\u5218\u742E\u7B49\u4EBA\uFF0C\u738B\u5A01\u4EA6\u4E8E\u4E71\u519B\u4E2D\u6B89\u4E3B\u3002",
  liyixiejing: "\u674E\u5F02\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E09\u56FD\u65F6\u5434\u5C06\u9886\uFF0C\u66FE\u968F\u9646\u900A\u5927\u8D25\u8700\u519B\u3002\u8C22\u65CC\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u540D\u5C06\uFF0C\u4F1A\u7A3D\uFF08\u4ECA\u5C5E\u6D59\u6C5F\uFF09\u4EBA\u3002\u5EFA\u5B89\u672B\uFF0C\u674E\u5F02\u4E0E\u8C22\u65CC\u7387\u6C34\u9646\u4E09\u5343\uFF0C\u7834\u8700\u5C06\u8A79\u664F\u3001\u9648\u51E4\u3002\u5218\u5907\u9886\u5175\u653B\u5B59\u6743\uFF0C\u674E\u5F02\u4E0E\u9646\u8BAE\u7B49\u5C6F\u5DEB\u3001\u79ED\u5F52\uFF0C\u4E3A\u8700\u5C06\u6240\u7834\u3002\u9EC4\u6B66\u5143\u5E74\uFF08222\uFF09\uFF0C\u9646\u900A\u7834\u5218\u5907\u4E8E\u7307\u4EAD\uFF0C\u4ED6\u8FFD\u8E2A\u8700\u519B\uFF0C\u5C6F\u9A7B\u5357\u5C71\u3002\u5EFA\u5B89\u4E8C\u5341\u56DB\u5E74\uFF0C\u9646\u900A\u51FB\u8D25\u5173\u7FBD\u540E\uFF0C\u9063\u674E\u5F02\u3001\u8C22\u65CC\u4E8C\u4EBA\u5C06\u6C34\u9646\u519B\u4E09\u5343\uFF0C\u8FDB\u653B\u8700\u5C06\u8A79\u664F\u3001\u9648\u51E4\u3002\u674E\u5F02\u7387\u6C34\u519B\uFF0C\u8C22\u65CC\u7387\u9646\u519B\uFF0C\u4E8E\u9669\u8981\u4E4B\u5730\u8BBE\u9632\uFF0C\u51FB\u8D25\u8A79\u664F\uFF0C\u751F\u64D2\u9648\u51E4\u3002\u5176\u540E\u8FDB\u653B\u623F\u9675\u592A\u5B88\u9093\u8F85\u3001\u5357\u4E61\u592A\u5B88\u90ED\u7766\uFF0C\u5927\u7834\u4E4B\u3002\u53C8\u653B\u79ED\u5F52\u5927\u59D3\u6587\u5E03\u3001\u9093\u51EF\u7B49\u6240\u5408\u5937\u5175\u6570\u5343\u4EBA\uFF0C\u5927\u80DC\uFF0C\u6587\u5E03\u3001\u9093\u51EF\u843D\u8352\u800C\u9003\u3002\u5728\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\uFF0C\u4E24\u4EBA\u4E3A\u5B59\u6853\u9EBE\u4E0B\u90E8\u5C06\uFF0C\u7686\u6709\u201C\u4E07\u592B\u4E0D\u5F53\u4E4B\u52C7\u201D\u3002\u5218\u5907\u653B\u5434\u65F6\uFF0C\u8C22\u65CC\u8FCE\u6218\u5F20\u82DE\uFF0C\u4E0D\u654C\u8D25\u8D70\u3002\u674E\u5F02\u63A5\u6218\uFF0C\u88AB\u5173\u5174\u6240\u65A9\u3002\u6B21\u65E5\uFF0C\u8C22\u65CC\u4E8E\u4E71\u519B\u4E2D\u88AB\u5F20\u82DE\u4E00\u77DB\u523A\u6B7B\u3002",
  shiyi: "\u662F\u4EEA\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u672C\u540D\u6C0F\u4EEA\uFF0C\u5B57\u5B50\u7FBD\uFF0C\u5317\u6D77\u90E1\u8425\u9675\u53BF\uFF08\u4ECA\u5C71\u4E1C\u660C\u4E50\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u5B98\u5458\u3002\u4ED5\u4E1C\u6C49\u3001\u4E1C\u5434\u4E24\u671D\uFF0C\u65E9\u5E74\u66FE\u5728\u672C\u53BF\u8425\u9675\u53BF\u53CA\u672C\u90E1\u5317\u6D77\u90E1\u4EFB\u5B98\uFF0C\u540E\u5728\u4E1C\u5434\u5386\u4EFB\u9A91\u90FD\u5C09\u3001\u5FE0\u4E49\u6821\u5C09\u3001\u88E8\u5C06\u519B\u3001\u504F\u5C06\u519B\u3001\u4F8D\u4E2D\u3001\u4E2D\u6267\u6CD5\u3001\u5C1A\u4E66\u4EC6\u5C04\u7B49\u5B98\u3002\u5148\u5C01\u90FD\u4EAD\u4FAF\uFF0C\u540E\u8FDB\u5C01\u90FD\u4E61\u4FAF\u3002\u5E74\u516B\u5341\u4E00\u5C81\u65F6\u75C5\u901D\uFF0C\u6B7B\u524D\u8981\u6C42\u8282\u846C\u3002",
  sunlang: "\u5B59\u72FC\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E1C\u6C49\u672B\u519C\u6C11\u8D77\u4E49\u519B\u9996\u9886\u3002\u5EFA\u5B89\u4E8C\u5341\u4E09\u5E74\uFF08218\uFF09\u9646\u6D51\uFF08\u4ECA\u6CB3\u5357\u5D69\u53BF\u4E1C\u5317\uFF09\u53BF\u957F\u5F20\u56FA\u53D1\u6C11\u670D\u5FAD\u5F79\uFF0C\u767E\u59D3\u60F6\u4FF1\uFF0C\u72FC\u7B49\u4E58\u673A\u53D1\u52A8\u8D77\u4E49\uFF0C\u6740\u53BF\u4E3B\u7C3F\uFF0C\u653B\u7834\u53BF\u57CE\uFF0C\u540E\u5357\u4E0B\u6295\u5954\u8700\u5C06\u5173\u7FBD\u3002",
  sp_jiaxu: "\u5B57\u6587\u548C\uFF0C\u6B66\u5A01\u59D1\u81E7\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u9B4F\u56FD\u8457\u540D\u8C0B\u58EB\u3002\u66FE\u5148\u540E\u62C5\u4EFB\u4E09\u56FD\u519B\u9600\u674E\u5095\u3001\u5F20\u7EE3\u3001\u66F9\u64CD\u7684\u8C0B\u58EB\u3002\u5B98\u81F3\u9B4F\u56FD\u592A\u5C09\uFF0C\u8C25\u66F0\u8083\u4FAF\u3002",
  sunhuan: "\u5B59\u6853\uFF08198\u5E74\uFF0D223\u5E74\uFF09\uFF0C\u5B57\u53D4\u6B66\uFF0C\u5434\u90E1\u5BCC\u6625\uFF08\u4ECA\u6D59\u6C5F\u676D\u5DDE\u5BCC\u9633\u533A\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u5EFA\u6B66\u5C06\u519B\u3002\u5B59\u6CB3\u7B2C\u4E09\u5B50\u3002\u4EEA\u5BB9\u7AEF\u6B63\uFF0C\u5668\u6000\u806A\u660E\uFF0C\u535A\u5B66\u5F3A\u8BB0\uFF0C\u80FD\u8BBA\u8BAE\u5E94\u5BF9\uFF0C\u5B59\u6743\u5E38\u79F0\u4E3A\u201C\u5B97\u5BA4\u989C\u6E0A\u201D\u3002\u521D\u64E2\u4E3A\u6B66\u536B\u90FD\u5C09\u3002\u5EFA\u5B89\u4E8C\u5341\u56DB\u5E74\uFF08219\u5E74\uFF09\uFF0C\u53C2\u4E0E\u7531\u5415\u8499\u6307\u6325\u7684\u88AD\u51FB\u8346\u5DDE\u884C\u52A8\uFF0C\u4ECE\u8BA8\u5173\u7FBD\u4E8E\u534E\u5BB9\uFF0C\u62DB\u63FD\u5173\u7FBD\u4F59\u4F17\uFF0C\u5F97\u4E94\u5343\u4EBA\u4EE5\u53CA\u5927\u91CF\u725B\u9A6C\u5668\u68B0\u3002\u9EC4\u6B66\u5143\u5E74\uFF08222\u5E74\uFF09\uFF0C\u5B59\u6853\u4E8C\u5341\u4E94\u5C81\uFF0C\u62DC\u5B89\u4E1C\u4E2D\u90CE\u5C06\uFF0C\u8DDF\u968F\u9646\u900A\u6297\u51FB\u8FDB\u653B\u4E1C\u5434\u7684\u5218\u5907\u3002\u5F53\u65F6\u5218\u5907\u7387\u9886\u4F17\u591A\u5175\u4F17\u8FDB\u653B\uFF0C\u6EE1\u5C71\u90FD\u662F\u8700\u519B\uFF0C\u5B59\u6853\u594B\u6218\uFF0C\u4E0E\u9646\u900A\u7B49\u534F\u529B\u51FB\u7834\u8700\u519B\u3002\u5218\u5907\u5175\u8D25\u9003\u8D70\uFF0C\u5B59\u6853\u622A\u51FB\uFF0C\u201C\u65A9\u4E0A\u5914\u9053\uFF0C\u627C\u8981\u5F84\u201D\uFF0C\u5DEE\u70B9\u751F\u64D2\u5218\u5907\u3002\u6218\u540E\u5B59\u6853\u56E0\u529F\u62DC\u5EFA\u6B66\u5C06\u519B\uFF0C\u5C01\u4E39\u5F92\u4FAF\uFF0C\u7763\u725B\u6E1A\uFF0C\u4FEE\u7B51\u6A2A\u6C5F\u575E\uFF0C\u671F\u95F4\u901D\u4E16\u3002",
  gu\u0101nning: "\u5173\u5B81\uFF0C\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u7684\u865A\u6784\u4EBA\u7269\uFF0C\u4E3A\u5173\u5B9A\u4E4B\u5B50\uFF0C\u5173\u5E73\u7684\u54E5\u54E5\uFF0C\u5B66\u6587\u3002\u5173\u7FBD\u524D\u5F80\u5180\u5DDE\u5BFB\u627E\u5218\u5907\u65F6\u66FE\u5C45\u4E8E\u5173\u5B9A\u5E84\uFF0C\u5173\u5B9A\u547D\u5173\u5B81\u3001\u5173\u5E73\u4E8C\u5B50\u51FA\u62DC\u3002\u540E\u5173\u7FBD\u540C\u5218\u5907\u56DE\u5230\u5173\u5B9A\u5E84\u65F6\uFF0C\u5173\u7FBD\u5411\u5218\u5907\u4ECB\u7ECD\u5173\u5B81\u3001\u5173\u5E73\u4E8C\u4EBA\uFF0C\u5173\u5B9A\u5373\u63D0\u51FA\u8BA9\u5173\u5E73\u62DC\u5173\u7FBD\u4E3A\u4E49\u7236\u3002",
  mushun: "\u7A46\u987A\uFF0C\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u7684\u4EBA\u7269\uFF0C\u7537\uFF0C\u4E1C\u6C49\u672B\u5BA6\u5B98\u3002\u732E\u5E1D\u6B32\u4FEE\u4E66\u4E0E\u56FD\u8205\u4F0F\u5B8C\uFF0C\u5171\u8C0B\u56FE\u66F9\u516C\u3002\u56E0\u987A\u4E3A\u5BA6\u5B98\u4E2D\u4E4B\u5FE0\u4E49\u53EF\u6258\u8005\uFF0C\u4E43\u547D\u987A\u5F80\u9001\u4E66\u3002\u987A\u85CF\u4E66\u4E8E\u53D1\u4E2D\uFF0C\u6F5C\u51FA\u7981\u5BAB\uFF0C\u5F84\u81F3\u5B8C\u5B85\uFF0C\u5C06\u4E66\u5448\u4E0A\u3002\u53CA\u5B8C\u56DE\u4E66\u4ED8\u987A\uFF0C\u987A\u4E43\u85CF\u4E8E\u5934\u9AFB\u5185\uFF0C\u8F9E\u5B8C\u56DE\u5BAB\u3002\u7136\u516C\u95FB\u4FE1\uFF0C\u5148\u4E8E\u5BAB\u95E8\u7B49\u5019\uFF0C\u987A\u56DE\u9047\u516C\uFF0C\u516C\u559D\u5DE6\u53F3\uFF0C\u904D\u641C\u8EAB\u4E0A\uFF0C\u5E76\u65E0\u5939\u5E26\uFF0C\u653E\u884C\u3002\u5FFD\u7136\u98CE\u5439\u843D\u5176\u5E3D\u3002\u516C\u53C8\u5524\u56DE\uFF0C\u53D6\u5E3D\u89C6\u4E4B\uFF0C\u904D\u89C2\u65E0\u7269\uFF0C\u8FD8\u5E3D\u4EE4\u6234\u3002\u987A\u53CC\u624B\u5012\u6234\u5176\u5E3D\u3002\u516C\u5FC3\u7591\uFF0C\u4EE4\u5DE6\u53F3\u641C\u5176\u5934\u53D1\u4E2D\uFF0C\u641C\u51FA\u4F0F\u5B8C\u4E66\u6765\u3002\u516C\u89C1\u4E66\u5927\u6012\uFF0C\u6267\u4E0B\u987A\u4E8E\u5BC6\u5BA4\u95EE\u4E4B\uFF0C\u987A\u4E0D\u80AF\u62DB\u3002\u5F53\u665A\u5C06\u987A\u3001\u5B8C\u7B49\u5B97\u65CF\u4E8C\u767E\u4F59\u53E3\uFF0C\u7686\u65A9\u4E8E\u5E02\u3002",
  jsp_guanyu: "\u5173\u7FBD\uFF0C\u5B57\u4E91\u957F\u3002\u66FE\u6C34\u6DF9\u4E03\u519B\u3001\u64D2\u4E8E\u7981\u3001\u65A9\u5E9E\u5FB7\u3001\u5A01\u9707\u534E\u590F\uFF0C\u5413\u5F97\u66F9\u64CD\u5DEE\u70B9\u8FC1\u90FD\u8EB2\u907F\uFF0C\u4F46\u662F\u4E1C\u5434\u5077\u88AD\u8346\u5DDE\uFF0C\u5173\u7FBD\u5175\u8D25\u88AB\u5BB3\u3002\u540E\u4F20\u8BF4\u5415\u8499\u56E0\u5173\u7FBD\u4E4B\u9B42\u7D22\u547D\u800C\u6B7B\u3002",
  chezhou: "\u8F66\u80C4\uFF08\uFF1F\uFF0D199\u5E74\u81F3200\u5E74\uFF09\uFF0C\u4E1C\u6C49\u672B\u5E74\u6B66\u5C06\uFF0C\u4E3A\u66F9\u64CD\u6240\u7F6E\u5F90\u5DDE\u523A\u53F2\u3002\u5EFA\u5B89\u56DB\u5E74\uFF0C\u5DE6\u5C06\u519B\u5218\u5907\u7387\u519B\u51FA\u5F81\uFF0C\u524D\u5F80\u4E0B\u90B3\uFF0C\u4E8E\u540C\u5E74\u6216\u6B21\u5E74\u6740\u6B7B\u8F66\u80C4\u3002",
  hansong: "\u97E9\u5D69\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u5FB7\u9AD8\uFF0C\u5357\u9633\u4EBA\u3002\u5C11\u597D\u5B66\uFF0C\u8D2B\u4E0D\u6539\u64CD\u3002\u4E0D\u5E94\u4E09\u516C\u8F9F\u547D\uFF0C\u4E0E\u540C\u597D\u6570\u4EBA\u9690\u5C45\u90E6\u897F\u5C71\u4E2D\u3002\u540E\u62C5\u4EFB\u5218\u8868\u624B\u4E0B\u7684\u522B\u9A7E\uFF0C\u8F6C\u4E3A\u4ECE\u4E8B\u4E2D\u90CE\u3002\u51FA\u4F7F\u8BB8\u90FD\uFF0C\u88AB\u62DC\u4E3A\u4F8D\u4E2D\uFF0C\u8FC1\u96F6\u9675\u592A\u5B88\u3002\u5EFA\u5B89\u5341\u4E09\u5E74\uFF08208\u5E74\uFF09\uFF0C\u97E9\u5D69\u4E0E\u84AF\u8D8A\u3001\u5085\u5DFD\u529D\u5218\u742E\u964D\u66F9\u3002\u66F9\u64CD\u5E73\u5B9A\u8346\u5DDE\u540E\uFF0C\u62DC\u97E9\u5D69\u4E3A\u5927\u9E3F\u80EA\u3002",
  matie: "\u9A6C\u94C1\uFF08\uFF1F\uFF0D212\u5E74\uFF09\uFF0C\u6276\u98CE\u8302\u9675\uFF08\u4ECA\u9655\u897F\u5174\u5E73\uFF09\u4EBA\u3002\u9A6C\u817E\u4E4B\u5B50\uFF0C\u9A6C\u8D85\u4E4B\u5F1F\u3002\u9A6C\u817E\u906D\u97E9\u9042\u8FDB\u653B\uFF0C\u4E43\u643A\u9A6C\u94C1\u7B49\u5165\u4EAC\u53D7\u804C\u3002\u9A6C\u94C1\u88AB\u5C01\u4E3A\u9A91\u90FD\u5C09\u3002\u540E\u5728\u90BA\u57CE\u5C45\u4F4F\u3002\u56E0\u5176\u5144\u9A6C\u8D85\u53CD\u66F9\u800C\u88AB\u66F9\u64CD\u5937\u706D\u3002"
};
const characterFilters = {
  chunyuqiong(mode) {
    return mode != "identity" && mode != "guozhan";
  },
  sp_xuyou(mode) {
    return mode == "versus" && ["guandu", "4v4", "four"].includes(_status.mode);
  }
};
const dynamicTranslates = {
  starchongzu(player) {
    if (player.getStorage("starchongzu", false)) {
      return lib.translate["starchongzu_rewrite_info"];
    }
    return lib.translate["starchongzu_info"];
  },
  mubing(player) {
    if (player.storage.mubing2) {
      return "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\u3002\u4F60\u53EF\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u5E76\u53EF\u83B7\u5F97\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E0D\u5927\u4E8E\u4F60\u5F03\u7F6E\u7684\u724C\u70B9\u6570\u4E4B\u548C\u7684\u724C\u3002\u7136\u540E\u4F60\u53EF\u5C06\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u4EE5\u4EFB\u610F\u65B9\u5F0F\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u3002";
    }
    return "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E09\u5F20\u724C\u3002\u4F60\u53EF\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u5E76\u53EF\u83B7\u5F97\u4EFB\u610F\u5F20\u70B9\u6570\u4E4B\u548C\u4E0D\u5927\u4E8E\u4F60\u5F03\u7F6E\u7684\u724C\u70B9\u6570\u4E4B\u548C\u7684\u724C\u3002";
  },
  piaoping(player) {
    const bool = player.storage.piaoping;
    let yang = "\u4F60\u6478X\u5F20\u724C", yin = "\u4F60\u5F03\u7F6EX\u5F20\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u4E00\u5F20\u724C\u65F6\uFF0C", end = "\uFF08X\u4E3A\u4F60\u672C\u9636\u6BB5\u5185\u53D1\u52A8\u8FC7\u3016\u6F02\u840D\u3017\u7684\u6B21\u6570\u4E14\u81F3\u591A\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF09\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  zhuili(player) {
    if (!player.hasSkill("piaoping", null, null, false)) {
      return "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u9ED1\u8272\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u3016\u6F02\u840D\u3017\uFF1A\u5904\u4E8E\u9633\u72B6\u6001\uFF0C\u5219\u4F60\u5C06\u3016\u6F02\u840D\u3017\u8F6C\u6362\u81F3\u9634\u72B6\u6001\uFF1B\u5904\u4E8E\u9634\u72B6\u6001\uFF0C\u5219\u4F60\u4EE4\u3016\u6258\u732E\u3017\u53D1\u52A8\u6B21\u6570+1\uFF0C\u7136\u540E\u82E5\u3016\u6258\u732E\u3017\u53D1\u52A8\u6B21\u6570\u5927\u4E8E3\uFF0C\u5219\u3016\u60F4\u6817\u3017\u4E8E\u672C\u56DE\u5408\u5185\u5931\u6548\u3002";
    }
    if (player.storage.piaoping) {
      return '\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u9ED1\u8272\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u3016\u6F02\u840D\u3017\uFF1A<span class="bluetext">\u5904\u4E8E\u9633\u72B6\u6001\uFF0C\u5219\u4F60\u5C06\u3016\u6F02\u840D\u3017\u8F6C\u6362\u81F3\u9634\u72B6\u6001\uFF1B</span>\u5904\u4E8E\u9634\u72B6\u6001\uFF0C\u5219\u4F60\u4EE4\u3016\u6258\u732E\u3017\u53D1\u52A8\u6B21\u6570+1\uFF0C\u7136\u540E\u82E5\u3016\u6258\u732E\u3017\u53D1\u52A8\u6B21\u6570\u5927\u4E8E3\uFF0C\u5219\u3016\u60F4\u6817\u3017\u4E8E\u672C\u56DE\u5408\u5185\u5931\u6548\u3002';
    }
    return '\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u9ED1\u8272\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u3016\u6F02\u840D\u3017\uFF1A\u5904\u4E8E\u9633\u72B6\u6001\uFF0C\u5219\u4F60\u5C06\u3016\u6F02\u840D\u3017\u8F6C\u6362\u81F3\u9634\u72B6\u6001\uFF1B<span class="bluetext">\u5904\u4E8E\u9634\u72B6\u6001\uFF0C\u5219\u4F60\u4EE4\u3016\u6258\u732E\u3017\u53D1\u52A8\u6B21\u6570+1\uFF0C\u7136\u540E\u82E5\u3016\u6258\u732E\u3017\u53D1\u52A8\u6B21\u6570\u5927\u4E8E3\uFF0C\u5219\u3016\u60F4\u6817\u3017\u4E8E\u672C\u56DE\u5408\u5185\u5931\u6548\u3002</span>';
  },
  dcdouzhen(player) {
    const bool = player.countMark("dcdouzhen") % 2;
    let yang = "\u9ED1\u8272\u57FA\u672C\u724C\u5747\u89C6\u4E3A\u3010\u51B3\u6597\u3011\uFF0C\u4F60\u7684\u56DE\u5408\u5185\uFF1A\u5F53\u4F60\u4F7F\u7528\u975E\u8F6C\u5316\u4E14\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u4E3A\u4E00\u5F20\u9ED1\u8272\u57FA\u672C\u724C\u7684\u3010\u51B3\u6597\u3011\u65F6\uFF0C\u4F60\u83B7\u5F97\u76EE\u6807\u89D2\u8272\u5404\u4E00\u5F20\u724C\u5E76\u83B7\u5F971\u679A\u201C\u262F\u201D", yin = "\u7EA2\u8272\u57FA\u672C\u724C\u5747\u89C6\u4E3A\u65E0\u6B21\u6570\u9650\u5236\u7684\u666E\u3010\u6740\u3011\uFF0C\u4F60\u7684\u56DE\u5408\u5185\uFF1A\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u975E\u8F6C\u5316\u4E14\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u4E3A\u4E00\u5F20\u7EA2\u8272\u57FA\u672C\u724C\u7684\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u83B7\u5F971\u679A\u201C\u262F\u201D";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u9501\u5B9A\u6280\u3002\u8F6C\u6362\u6280\u3002\u4F60\u7684", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  }
};
const perfectPairs = {};
const voices = {
  "#starweigu1": "\u8FDB\u9000\u7686\u6B7B\u8DEF\uFF0C\u552F\u6709\u4E00\u6218\u5C14\uFF01",
  "#starweigu2": "\u524D\u6709\u72FC\u864E\uFF0C\u540E\u65E0\u5F52\u4E61\uFF0C\u552F\u4EE5\u547D\u76F8\u640F\uFF01",
  "#starjuefa1": "\u5929\u610F\u9AD8\u96BE\u95EE\uFF0C\u4EBA\u4E8B\u5C3D\u53EF\u4E3A\uFF01",
  "#starjuefa2": "\u6211\u672C\u65E0\u6839\u5BA2\uFF0C\u66F4\u4F55\u60DC\u6B64\u5934\uFF01",
  "#star_xiahouba:die": "\u6211\u5982\u65E0\u6839\u4E4B\u840D\uFF0C\u4E0D\u77E5\u57CB\u9AA8\u4F55\u5904\u3002",
  "#yanjiu1": "\u559D\u559D\u559D\uFF01\u5C31\u77E5\u9053\u559D\uFF01",
  "#yanjiu2": "\u8FD9\u5165\u5589\u7684\u9152\uFF0C\u5C31\u662F\u7A7F\u80A0\u7684\u836F\uFF01",
  "#poyin1": "\u9ED1\u53AE\u4E0D\u8BB2\u60C5\u9762\uFF01\u54EA\u6709\u4E0D\u5403\u9152\u8FD8\u8981\u88AB\u7F5A\u7684\u9053\u7406\uFF01",
  "#poyin2": "\u9002\u624D\u670D\u4E86\u6C64\u836F\uFF0C\u533B\u5631\u4E0D\u53EF\u996E\u9152~",
  "#caobao:die": "\u4FFA\u4E0D\u6562\u5566\uFF01\u4FFA\u4E0D\u6562\u5566\uFF01",
  "#starxisong1": "\u4E00\u76EE\u5341\u884C\uFF0C\u901F\u800C\u4E0D\u6F0F\uFF0C\u535A\u800C\u4E0D\u6742\u3002",
  "#starxisong2": "\u5F20\u76EE\u53EF\u9605\u4E09\u5343\u724D\uFF0C\u5F39\u820C\u80FD\u8FA8\u4E8C\u767E\u8BEF\uFF01",
  "#starfanglang1": "\u543E\u5F53\u7275\u9EC4\u64CE\u82CD\uFF0C\u730E\u5C3D\u5929\u4E0B\u4F2A\u541B\u5B50\u9762\u76AE\uFF01",
  "#starfanglang2": "\u63B7\u9774\u6295\u94DC\u9E64\uFF0C\u547C\u5C14\u83AB\u4E0A\u8239\uFF01",
  "#star_zhangsong:die": "\u5218\u5B63\u7389\uFF01\u4F60\u4E5F\u914D\u67D0\u4E00\u58F0\u4E3B\u516C\uFF01",
  "#dcyuzheng1": "\u6587\u738B\u8D24\u8A89\u5929\u4E0B\uFF0C\u72B9\u77E5\u4E0D\u53EF\u4E3A\u4F17\u77E2\u4E4B\u7684\u3002",
  "#dcyuzheng2": "\u8881\u516C\u8DEF\uFF0C\u6C5D\u5F53\u771F\u8981\u5192\u5929\u4E0B\u4E4B\u5927\u4E0D\u97EA\u5417\uFF1F",
  "#dcyxsuishi1": "\u5B59\u4F2F\u7B26\uFF0C\u6C5D\u5F53\u771F\u8981\u4F5C\u5FD8\u6069\u8D1F\u4E49\u4E4B\u5F92\u5417\uFF1F",
  "#dcyxsuishi2": "\u517B\u864E\u4E0D\u7F81\uFF0C\u9972\u8005\u5FC5\u6210\u864E\u53E3\u4E4B\u4F25\u3002",
  "#dc_yanxiang:die": "\u6211\u7B49\u8981\u7686\u4E3A\u9636\u4E0B\u56DA\u4E86\uFF01",
  "#starjunxi1": "\u8FDB\u4EA6\u6B7B\uFF0C\u9000\u4EA6\u6B7B\uFF0C\u5411\u6B7B\u800C\u751F\u53EF\u4E4E\uFF01",
  "#starjunxi2": "\u4E0E\u5176\u5750\u4EE5\u5F85\u6BD9\uFF0C\u4F55\u4E0D\u653E\u624B\u4E00\u640F\uFF01",
  "#starjixian1": "\u5378\u7532\u75BE\u884C\uFF0C\u654C\u867D\u8FDC\u4EA6\u4E00\u5915\u53EF\u81F3\u3002",
  "#starjixian2": "\u7528\u5175\u5982\u6C34\uFF0C\u65E0\u5E38\u52BF\u4EA6\u65E0\u5E38\u5F62\u3002",
  "#star_zhanghe:die": "\u4F5E\u81E3\u4E4B\u8A00\uFF0C\u731B\u4E8E\u86C7\u864E\u3002",
  "#dcyinbi1": "\u51E4\u4E0D\u6816\u67AF\u6728\uFF0C\u541B\u5B50\u4E0D\u5C45\u5371\u5899\u3002",
  "#dcyinbi2": "\u541B\u4E0D\u89C1\uFF0C\u591A\u5C11\u6C5F\u9CAB\u4F5C\u4E86\u4FCE\u4E0A\u810D\u3002",
  "#dcshuaiyan1": "\u5C06\u519B\u62E5\u4F17\u5341\u4E07\uFF0C\u5B89\u80FD\u5750\u89C2\u8C6A\u6770\u5E76\u4E89\uFF1F",
  "#dcshuaiyan2": "\u6211\u4E3A\u5C06\u519B\u8BA1\uFF0C\u4E0D\u82E5\u4E3E\u5DDE\u4EE5\u9644\u66F9\u516C\u3002",
  "#hansong:die": "\u5218\u666F\u5347\u5916\u5BBD\u5185\u5FCC\uFF0C\u975E\u660E\u4E3B\u3002",
  "#starjizhan1": "\u4E3A\u5C06\u8005\uFF0C\u4E0D\u53EF\u5931\u5176\u52C7\uFF01",
  "#starjizhan2": "\u9635\u524D\u4F11\u5F97\u5570\u55E6\uFF0C\u54EA\u4E2A\u6562\u6765\u9886\u6B7B\uFF1F",
  "#starcuxia1": "\u672C\u5C06\u7EB5\u6A2A\u5E7D\u5180\uFF0C\u4E0D\u77E5\u4F55\u4E3A\u654C\u624B\uFF01",
  "#starcuxia2": "\u5140\u90A3\u957F\u987B\u8D3C\u5C06\uFF0C\u8138\u7EA2\u4EC0\u4E48\uFF01",
  "#star_yanliang:die": "\u6765\u5C06\u53EF\u662F\u5173\uFF0C\u554A\uFF01",
  "#dczijue1": "\u6068\u6731\u7D2B\u6709\u4EF7\uFF0C\u6028\u5BD2\u95E8\u65E0\u9636\u3002",
  "#dczijue2": "\u543E\u4E00\u8154\u624D\u5B66\uFF0C\u4E0D\u5F53\u4E94\u767E\u4E07\u94B1\u5426? ",
  "#dcchibi1": "\u51C9\u5DDE\u9119\u592B\uFF0C\u5B89\u6562\u7ACB\u9A6C\u541B\u524D! ",
  "#dcchibi2": "\u9000! \u9000! \u9000! ",
  "#cuilie:die": "\u5509\uFF0C\u5C14\u4EE5\u543E\u4E3A\u77BD\u53DF\u4E5F\u3002",
  "#starzhenting1": "\u81E3\u8005\uFF0C\u56FD\u4E4B\u80A1\u80B1\uFF0C\u541B\u6240\u501A\u4ED7\u4E5F\u3002",
  "#starzhenting2": "\u5FE0\u81E3\u4E8B\u541B\uFF0C\u5F53\u97A0\u8EAC\u5C3D\u7601\uFF0C\u6B7B\u800C\u540E\u5DF2\u3002",
  "#starchiguo1": "\u56FD\u4E4B\u5174\u4EA1\uFF0C\u5339\u592B\u6709\u8D23\uFF0C\u51B5\u543E\u7B49\u5C1A\u98DF\u541B\u7984\u3002",
  "#starchiguo2": "\u76CA\u5DDE\u75B2\u5F0A\uFF0C\u975E\u5FE0\u5FD7\u4E4B\u58EB\u4E0D\u53EF\u6301\u4E4B\u3002",
  "#star_jiangwan:die": "\u742C\u65E0\u529F\u4E8E\u56FD\uFF0C\u6127\u8D1F\u4E1E\u76F8\u91CD\u6258\u3002",
  "#zhuiji_matie1": "\u4F0F\u6CE2\u4E4B\u88D4\uFF0C\u5C82\u60E7\u9669\u5730\u3002",
  "#zhuiji_matie2": "\u7EB5\u9F99\u6F6D\u864E\u7A74\u5728\u524D\uFF0C\u543E\u4EA6\u4E0D\u60E7\u534A\u5206\u3002",
  "#dcquxian1": "\u7B56\u9A6C\u8D74\u56FD\u96BE\uFF0C\u9189\u5367\u9752\u5C71\u5934\u3002",
  "#dcquxian2": "\u66F9\u8D3C\u5750\u636E\u4E4B\u5904\uFF0C\u5EFA\u529F\u7ACB\u4E1A\u4E4B\u9014\u3002",
  "#matie:die": "\u94C1\u89C6\u6B7B\u5982\u5F52\uFF0C\u65E0\u61BE\uFF01",
  "#starchongwei1": "\u654C\u805A\u5982\u8757\uFF0C\u4E0D\u53EF\u7B49\u95F2\u89C6\u4E4B\u3002",
  "#starchongwei2": "\u8D3C\u56F4\u751A\u5BC6\uFF0C\u552F\u4E58\u591C\u4F3A\u9699\u3002",
  "#starchongzu1": "\u9EC4\u5929\u5DF2\u6B7B\uFF0C\u5317\u6D77\u5F53\u7ACB\uFF01",
  "#starchongzu2": "\u4E09\u65E5\u7EC3\u9776\uFF0C\u4ECA\u65E5\u4FBF\u7A7F\u6C5D\u5589\u820C\uFF01",
  "#star_taishici:die": "\u58EB\u4E3A\u77E5\u5DF2\u8005\u6B7B\uFF0C\u4F55\u61BE\u4E4B\u6709\uFF1F",
  "#dcshefu1": "\u5218\u5907\uFF01\u4F60\u4E00\u4ECB\u7EC7\u978B\u8D29\u592B\uFF0C\u51ED\u4EC0\u4E48\u5728\u8FD9\u8000\u6B66\u626C\u5A01\u5440\uFF1F",
  "#dcshefu2": "\u7237\u4EEC\u6C34\u91CC\u8FDB\u706B\u91CC\u51FA\uFF0C\u662F\u54CD\u5F53\u5F53\u7684\u94C1\u6C49\u5B50\uFF0C\u786C\u9AA8\u5934\uFF01",
  "#dcpigua1": "\u4ECA\u65E5\u62AB\u6302\u4E0A\u9635\uFF0C\u5B9A\u8981\u65A9\u5173\u7FBD\uFF0C\u8BDB\u5F20\u98DE\uFF01",
  "#dcpigua2": "\u575A\u57CE\u5728\u63E1\uFF0C\u4F60\u5218\u7384\u5FB7\u53C8\u5948\u6211\u4F55\uFF1F",
  "#chezhou:die": "\u7384\u5FB7\u5144\uFF0C\u9002\u624D\u76F8\u620F\u8033\u3002",
  "#starlianzhan1": "\u654C\u867D\u4F17\uFF0C\u4E8E\u6211\u5982\u6D6E\u4E91\uFF01",
  "#starlianzhan2": "\u5148\u65A9\u90A3\u767D\u9A6C\uFF0C\u518D\u64D2\u4ED6\u516C\u5B59\u74D2\uFF01",
  "#starweiming1": "\u65E2\u77E5\u672C\u5C06\u5728\u6B64\uFF0C\u5B89\u6562\u5F15\u5175\u6765\u72AF\uFF01",
  "#starweiming2": "\u524D\u756A\u9976\u8FC7\u5C14\u7B49\uFF0C\u6B64\u756A\u5374\u53C8\u6765\u627E\u6B7B\uFF01",
  "#star_wenchou:die": "\u4ECA\u65E5\u4E4B\u8D25\uFF0C\u5B9E\u5728\u662F\u5929\u610F\u5F04\u4EBA\u554A\uFF01",
  "#starduhai1": "\u671D\u5802\u597D\u4F3C\u5927\u67D3\u7F38\uFF0C\u8FDB\u6765\u4E86\uFF0C\u4F11\u60F3\u6E05\u767D\u51FA\u53BB\uFF01",
  "#starduhai2": "\u540E\u751F\uFF0C\u4F60\u4E5F\u914D\u6253\u54B1\u5BB6\u4E3B\u610F\uFF1F",
  "#starlingse1": "\u965B\u4E0B\u5C1A\u5524\u54B1\u5BB6\u4E00\u58F0\u963F\u8036\uFF0C\u4F60\u600E\u5F97\u5F20\u4E0D\u5F00\u5634\uFF1F",
  "#starlingse2": "\u8FD9\u5BAB\u91CC\u7684\u6C34\u6DF1\u7684\u5F88\uFF0C\u4F60\u5440\uFF0C\u628A\u63E1\u4E0D\u4F4F\uFF01",
  "#star_zhangrang:die": "\u5148\u7687\u5440\uFF0C\u5C0F\u965B\u4E0B\u4ED6\u62FF\u54B1\u4E0D\u5F53\u4EBA\uFF01",
  "#stardangchen1": "\u4E3E\u5E06\u636E\u5F90\u5858\uFF0C\u5BD2\u591C\u8361\u654C\u5C18\uFF01",
  "#stardangchen2": "\u65E0\u6043\u654C\u4E4B\u4E0D\u81F3\uFF0C\u6043\u543E\u6709\u4EE5\u80DC\u4E4B\uFF01",
  "#starjianyu1": "\u7D9D\u53CB\u515A\u751A\u76DB\uFF0C\u5F53\u7FE6\u7FBD\u800C\u540E\u8BDB\u4E4B\u3002",
  "#starjianyu2": "\u5949\u867D\u4E0D\u80FD\u540F\u4E66\uFF0C\u72B9\u6000\u4E00\u8154\u5FE0\u80C6\uFF01",
  "#star_dingfeng:die": "\u91CE\u8C55\u5165\u8425\uFF0C\u6B64\u51F6\u5F81\u4E5F\u3002",
  "#starzhongyan1": "\u5343\u592B\u8BFA\u8BFA\uFF0C\u4E0D\u5982\u4E00\u58EB\u8C14\u8C14\u3002",
  "#starzhongyan2": "\u5FE0\u8A00\u5982\u836F\uFF0C\u82E6\u53E3\u800C\u5229\u8EAB\u3002",
  "#starjinglun1": "\u8179\u6709\u73E0\u7391\uFF0C\u53EF\u5760\u5728\u6BBF\u4E4B\u7389\u76D8\u3002",
  "#starjinglun2": "\u80F8\u7EB3\u767E\u5DDD\uFF0C\u5F53\u6C47\u51CC\u65E5\u4E4B\u6CA7\u6D77\u3002",
  "#star_zhangzhao:die": "\u66F9\u516C\u864E\u8C79\u4E5F\uFF0C\u4E0D\u5982\u4EE5\u793C\u65E9\u964D\u3002",
  "#starzhiji1": "\u7B79\u8C0B\u90E8\u5212\uFF0C\u77E5\u5929\u673A\uFF0C\u884C\u4EBA\u4E8B\u3002",
  "#starzhiji2": "\u6E0A\u5B64\u519B\u51FA\u5BE8\uFF0C\u53EF\u4E00\u9F13\u51FB\u4E4B\u3002",
  "#staranji1": "\u5175\u6CD5\u8C19\u719F\u4E8E\u80F8\uFF0C\u4ECA\u4E43\u65BD\u4E3A\u4E4B\u65F6\u3002",
  "#staranji2": "\u6211\u519B\u5F85\u65F6\u800C\u52A8\uFF0C\u4EE5\u6709\u5907\u51FB\u4E0D\u5907\u3002",
  "#star_fazheng:die": "\u6211\u5F53\u4E3A\u541B\u4E4B\u5B50\u623F\uFF0C\u5948\u4F55\u547D\u5BFF\u5C06\u5C3D\u3002",
  "#staranshu1": "\u4E0E\u6C11\u4F11\u517B\u751F\u606F\uFF0C\u5219\u56FD\u53EF\u5F97\u5B89\u6CF0\u3002",
  "#staranshu2": "\u6625\u79CD\u5176\u7C9F\uFF0C\u79CB\u5F97\u5176\u5B9E\u3002",
  "#starkuangzuo1": "\u543E\u8F88\u5411\u6C49\uFF0C\u5F53\u77E2\u5FD7\u4E0D\u6E1D\uFF0C\u4E0D\u53EF\u5750\u89C6\u795E\u5DDE\u9646\u6C89\u3002",
  "#starkuangzuo2": "\u5BB6\u56FD\u5174\u8870\uFF0C\u7CFB\u4E8E\u4E00\u80A9\u4E4B\u4E0A\uFF0C\u671D\u7EB2\u5F85\u91CD\u6574\u4E4B\u65F6\u3002",
  "#starchengfeng1": "\u627F\u5929\u5B50\u4E4B\u4EFB\uFF0C\u5949\u5929\u5B50\u4E4B\u7EDF\u3002",
  "#starchengfeng2": "\u81E3\u7C07\u4E8E\u541B\u4FA7\uFF0C\u4E3A\u8033\u76EE\uFF0C\u4E3A\u80A1\u80B1\u3002",
  "#star_xunyu:die": "\u81E3\u56FA\u5FE0\u4E8E\u56FD\uFF0C\u975E\u4E00\u5BB6\u4E4B\u81E3\u3002",
  "#mpjianlin1": "\u543E\u6027\u81F3\u4FED\uFF0C\u4E0D\u80FD\u81EA\u5949\uFF0C\u4F55\u51B5\u9057\u4EBA\uFF1F",
  "#mpjianlin2": "\u4EE5\u8D22\u81EA\u6C61\uFF0C\u5219\u514D\u6E05\u9AD8\u4E4B\u7978\u3002",
  "#mpsixiao1": "\u98CE\u6728\u4E4B\u60B2\uFF0C\u75DB\u5F7B\u80BA\u8151\u3002",
  "#mpsixiao2": "\u5916\u5BB9\u6BC1\u60B4\uFF0C\u5185\u5FC3\u795E\u4F24\u3002",
  "#mp_wangrong:die": "\u81EA\u962E\u3001\u5D47\u4E91\u4EA1\uFF0C\u4E3A\u4E16\u6240\u7F81\uFF0C\u5B9E\u6709\u6240\u53F9\u2026\u2026",
  "#starliangyan1": "\u4F73\u71D5\u5E76\u5934\u8BED\uFF0C\u4E0D\u604B\u96D5\u6881\u800C\u5F52\u4E8E\u4E07\u91CC\u3002",
  "#starliangyan2": "\u7075\u79BD\u975E\u91B4\u6CC9\u4E0D\u996E\uFF0C\u975E\u79EF\u5584\u4E4B\u5BB6\u4E0D\u6816\u3002",
  "#starminghui1": "\u5927\u667A\u82E5\u611A\uFF0C\u5973\u5B50\u4E4B\u9526\u7EE3\u5E38\u9690\u4E8E\u534E\u670D\u3002",
  "#starminghui2": "\u77E5\u8005\u4E0D\u60D1\uFF0C\u5FC3\u6709\u660E\u955C\u4EE5\u7167\u4EBA\u3002",
  "#star_zhangchunhua:die": "\u6211\u4F55\u4E3A\u4E5F\uFF0C\u7ADF\u79F0\u53EF\u618E\u4E4B\u8001\u7269\uFF1F",
  "#xiongsuan1": "\u671D\u4E2D\u65E0\u4E00\u662F\u7537\u513F\uFF0C\u8C01\u6562\u62E6\u6211\u4E8C\u4EBA\uFF01",
  "#xiongsuan2": "\u631F\u6301\u5929\u5B50\uFF0C\u6267\u638C\u91CD\u5175\uFF0C\u5929\u4E0B\u53EF\u56FE\uFF01",
  "#liqueguosi:die": "\u6587\u548C\u4E4B\u8A00\uFF0C\u8BDA\u4E0D\u6B3A\u6211\u2026\u2026",
  "#starxiaoyan1": "\u4E07\u519B\u4ED8\u85AA\u67F4\uFF0C\u623E\u706B\u71C3\u82CD\u7A79\u3002",
  "#starxiaoyan2": "\u4E5D\u5DDE\u785D\u70DF\u8D77\uFF0C\u70FD\u706B\u707C\u94C1\u8863\u3002",
  "#starzongshi1": "\u56DB\u4E16\u4E09\u516C\u4E4B\u5BB6\uFF0C\u5F53\u4E3A\u5929\u4E0B\u4E4B\u671B\u3002",
  "#starzongshi2": "\u5927\u52BF\u5728\u6211\uFF0C\u53EF\u6000\u95EE\u9F0E\u4E4B\u5FC3\u3002",
  "#starjiaowang1": "\u5251\u987E\u56DB\u91CE\uFF0C\u9A6C\u8E0F\u9752\u5C71\uFF0C\u4ECA\u8C01\u582A\u654C\u624B\uFF1F",
  "#starjiaowang2": "\u5E76\u571F\u56DB\u5DDE\uFF0C\u5E26\u7532\u767E\u4E07\uFF0C\u543E\u53EF\u5C45\u5927\u5426\uFF1F",
  "#staraoshi1": "\u65E0\u50B2\u9AA8\u8FD1\u4E8E\u9119\u592B\uFF0C\u6709\u50B2\u5FC3\u65B9\u4E3A\u541B\u5B50\u3002",
  "#staraoshi2": "\u5F97\u5FD7\u5219\u559C\uFF0C\u4E34\u5BCC\u8D35\u5982\u4F55\u4E0D\u9A84\uFF1F",
  "#star_yuanshao:die": "\u9A84\u5175\u5FC5\u8D25\uFF0C\u5948\u4F55\u4E0D\u8BB0\u524D\u8F99\u2026\u2026",
  "#starweilin1": "\u4ECA\u543E\u5165\u4EAC\u57CE\uFF0C\u6B32\u5BFB\u4EBA\u800C\u98DF\u3002",
  "#starweilin2": "\u5929\u4E0B\u4E8B\u5728\u6211\uFF0C\u6211\u4ECA\u4E3A\u4E4B\uFF0C\u8C01\u6562\u4E0D\u4ECE\uFF1F",
  "#starzhangrong1": "\u5C14\u6B32\u884C\u5927\u4E8B\uFF0C\u95EE\u8FC7\u543E\u638C\u4E2D\u5175\u5203\u5426\uFF1F",
  "#starzhangrong2": "\u897F\u51C9\u94C1\u9A91\u66F3\u57CE\uFF0C\u5929\u4E0B\u9AD8\u697C\u53EF\u6467\uFF01",
  "#starhaoshou1": "\u6EE1\u671D\u8BF8\u516C\uFF0C\u89C6\u543E\u5251\u4E0D\u5229\u5426\uFF1F",
  "#starhaoshou2": "\u987A\u6211\u8005\u751F\uFF0C\u9006\u6211\u8005\u5341\u6B7B\u65E0\u751F\uFF01",
  "#star_dongzhuo:die": "\u7F8E\u4EBA\u8FF7\u4EBA\u773C\uFF0C\u6EA2\u6743\u660F\u4EBA\u667A\u2026\u2026",
  "#starcanxi1": "\u5927\u52BF\u6563\u4E8E\u5929\u4E0B\uFF0C\u5168\u5B9D\u73BA\u8005\u5176\u8C01\uFF1F",
  "#starcanxi2": "\u6C49\u795A\u5DF2\u50F5\u5F85\u6B7B\uFF0C\u543E\u53EF\u53D6\u800C\u4EE3\u4E4B\u3002",
  "#starpizhi1": "\u6625\u79CB\u65E0\u4E49\uFF0C\u79C9\u7B14\u6C57\u9752\u8005\uFF0C\u80DC\u8005\u5C14\u3002",
  "#starpizhi2": "\u5927\u53A6\u5C06\u503E\uFF0C\u5C45\u5371\u5899\u4E4B\u4E0B\u8005\uFF0C\u611A\u592B\u5C14\u3002",
  "#starzhonggu1": "\u65E2\u767B\u4E5D\u4E94\u4E4B\u5C0A\u4F4D\uFF0C\u4F55\u60E7\u4E3A\u51A2\u4E2D\u4E4B\u67AF\u9AA8\uFF1F",
  "#starzhonggu2": "\u5929\u4E0B\u82F1\u96C4\u591A\u77E3\uFF0C\u5927\u6D6A\u6DD8\u6C99\uFF0C\u8C01\u4E0D\u8001\u51A2\u4E2D\uFF1F",
  "#star_yuanshu:die": "\u82F1\u96C4\u4E0D\u6B7B\u5219\u5DF2\uFF0C\u6B7B\u5219\u4E3E\u5927\u540D\u5C14\u2026\u2026",
  "#starsujun1": "\u5C06\u4E3A\u519B\u9B42\uFF0C\u9700\u4EE5\u8EAB\u4F5C\u5219\u3002",
  "#starsujun2": "\u6574\u8083\u4E09\u519B\uFF0C\u53EF\u80B2\u864E\u8D32\u3002",
  "#starlifeng1": "\u950B\u51FA\u767E\u783A\uFF0C\u5065\u5352\u4EA6\u5982\u662F\u3002",
  "#starlifeng2": "\u5F3A\u519B\u8005\uFF0C\u5FC5\u6821\u4E4B\u4EE5\u4E09\u4E5D\uFF0C\u7EC3\u4E4B\u4E09\u4F0F\u3002",
  "#star_caoren:die": "\u6FE1\u987B\u4E4B\u8D25\uFF0C\u6B64\u751F\u4E4B\u803B\u2026\u2026",
  "#mpjiusong1": "\u5927\u4EBA\u4EE5\u5929\u5730\u4E3A\u4E00\u671D\uFF0C\u4EE5\u4E07\u671F\u4E3A\u987B\u81FE\u3002",
  "#mpjiusong2": "\u4EE5\u5929\u4E3A\u5E55\uFF0C\u4EE5\u5730\u4E3A\u5E2D\uFF01",
  "#mpmaotao1": "\u75DB\u996E\u9155\u9184\uFF0C\u9189\u751F\u68A6\u6B7B\uFF01",
  "#mpmaotao2": "\u675C\u5EB7\u65E2\u4E3A\u9152\u5723\uFF0C\u543E\u5B9A\u4E3A\u9189\u4FAF\uFF01",
  "#mpbishi1": "\u5F80\u77E3\uFF01\u543E\u5C06\u66F3\u5C3E\u4E8E\u6D82\u4E2D\u3002",
  "#mpbishi2": "\u4ED5\u9014\u591A\u821B\uFF0C\u54EA\u6709\u9189\u5367\u5C71\u91CE\u75DB\u5FEB\uFF01",
  "#mp_liuling:die": "\u54C8\u2026\u2026\u547C\u2026\u2026\uFF08\u9F3E\u58F0\u6E10\u5C0F\uFF09",
  "#wusheng_dc_jsp_guanyu1": "\u4EE5\u4E49\u4F20\u9B42\uFF0C\u4EE5\u6B66\u5165\u5723\uFF01",
  "#wusheng_dc_jsp_guanyu2": "\u4E49\u51FB\u9006\u6D41\uFF0C\u6B66\u5B89\u9ECE\u5EB6\u3002",
  "#dclibang1": "\u5929\u4E0B\u7199\u6518\uFF0C\u6240\u4E3A\u8005\u5229\u5C14\u3002",
  "#dclibang2": "\u6211\u6709\u6B66\u529B\u508D\u8EAB\uFF0C\u5FC5\u53EF\u5F85\u4EF7\u800C\u6CBD\u3002",
  "#dcwujie1": "\u8179\u4E2D\u6709\u7CAE\u5219\u810A\u81EA\u76F4\uFF0C\u975E\u8282\u76C8\u4E4B\u3002",
  "#dcwujie2": "\u6C14\u8282\uFF1F\u53EF\u5F53\u7C9F\u7C73\u679C\u8179\u4E4E\uFF01",
  "#dc_mengda:die": "\u53F8\u9A6C\u8001\u8D3C\u5BB3\u6211\uFF0C\u8BF8\u845B\u8001\u8D3C\u8BEF\u6211\u2026\u2026",
  "#dcxiuwen1": "\u4E66\u751F\u7B14\u4E0B\u4E09\u5C3A\u5251\uFF0C\u6BEB\u950B\u53EF\u6740\u4EBA\u3002",
  "#dcxiuwen2": "\u543E\u4EE5\u4E66\u6267\u5251\uFF0C\u53EF\u65A9\u4E16\u95F4\u9B4D\u9B49\u3002",
  "#dclongsong1": "\u767E\u5BB6\u8BF8\u5B50\uFF0C\u4E14\u542C\u4E5D\u9704\u9F99\u541F\u3002",
  "#dclongsong2": "\u6717\u6717\u4E66\u58F0\uFF0C\u5C82\u865A\u4E8E\u5200\u65A7\u94EE\u9E23\u3002",
  "#gu\u0101nning:die": "\u4E3A\u56FD\u6350\u751F\uFF0C\u867D\u6B7B\u65E0\u61BE\u2026\u2026",
  "#dcniji1": "\u5584\u6218\u8005\u540E\u52A8\uFF0C\u4E00\u51FB\u800C\u6BD9\u654C\u3002",
  "#dcniji2": "\u6211\u6240\u5584\u8005\uFF0C\u540E\u53D1\u5236\u4EBA\u5C14\u3002",
  "#sunhuan:die": "\u6B64\u5EFA\u529F\u7ACB\u4E1A\u4E4B\u65F6\uFF0C\u5948\u4F55\u2026\u2026",
  "#dctingxian1": "\u5927\u4E89\u4E4B\u4E16\uFF0C\u5F53\u4E3E\u5175\u884C\u4E49\u3002",
  "#dctingxian2": "\u805A\u5175\u4E09\u5343\u4F17\uFF0C\u53EF\u4E3A\u5929\u4E0B\u5148\u3002",
  "#dcbenshi1": "\u4ECA\uFF0C\u6216\u4E3A\u9C7C\u8089\uFF0C\u6216\u4E3A\u5200\u4FCE\u3002",
  "#dcbenshi2": "\u6240\u5F81\u5FAD\u8005\u5FC5\u6B7B\uFF0C\u53EF\u5148\u65A9\u4E4B\u3002",
  "#sunlang:die": "\u4E3A\u5173\u5C06\u519B\u6B7B\uFF0C\u65E0\u61BE\u2026\u2026",
  "#dccuichuan1": "\u8001\u81E3\u5728\uFF0C\u5FC5\u4E0D\u4F7F\u5434\u5792\u503E\u9893\u3002",
  "#dccuichuan2": "\u820D\u8001\u673D\u4E4B\u8EAF\uFF0C\u64CE\u5E7F\u53A6\u4E4B\u67F1\u3002",
  "#dczhengxu1": "\u965B\u4E0B\u601C\u5B50\u65E0\u5E8F\uFF0C\u6B64\u53D6\u7978\u4E4B\u9053\u3002",
  "#dczhengxu2": "\u53E4\u8BED\u6709\u4E91\uFF0C\u4E0A\u5C0A\u800C\u4E0B\u5351\u3002",
  "#shiyi:die": "\u543E\u6545\u540E\uFF0C\u52A1\u4ECE\u7701\u7EA6\u2026\u2026",
  "#dcdeshi1": "\u4F60\u6211\u7D20\u65E0\u4EC7\u6028\uFF0C\u4F55\u6545\u6B3A\u4E4B\u592A\u6025\u3002",
  "#dcdeshi2": "\u6043\u5F3A\u51CC\u5F31\uFF0C\u975E\u5927\u4E08\u592B\u4E4B\u6240\u4E3A\u3002",
  "#dcwuyuan1": "\u751F\u4E3A\u5173\u6C0F\u4E4B\u5987\uFF0C\u867D\u6B7B\u4EA6\u4E0D\u6094\u3002",
  "#dcwuyuan2": "\u6211\u592B\u5173\u957F\u751F\uFF0C\u4E43\u76D6\u4E16\u4E4B\u82F1\u96C4\u3002",
  "#dc_hujinding:die": "\u59BE\u4E0D\u754F\u6B7B\uFF0C\u552F\u754F\u541B\u65AD\u60C5\u2026\u2026",
  "#dcdouzhen1": "\u64C2\u9F13\u51FB\u67DD\uFF0C\u5E86\u6211\u5144\u5F1F\u51EF\u65CB\u3002",
  "#dcdouzhen2": "\u5339\u592B\u6B3A\u6211\u6C5F\u4E1C\u65E0\u4EBA\u4E4E\u3002",
  "#liyixiejing:die": "\u8700\u519B\u51F6\u731B\uFF0C\u867D\u529B\u6218\u72B9\u4E0D\u654C\u2026\u2026",
  "#dcjinjian1": "\u5351\u5FAE\u4E4B\u4EBA\uFF0C\u810A\u4E2D\u4EA6\u6709\u4E03\u5BF8\u786C\u9AA8\uFF01",
  "#dcjinjian2": "\u76EE\u4E0D\u8BC6\u4E01\uFF0C\u80F8\u4E2D\u5374\u542B\u4E09\u5206\u6D69\u6C14\uFF01",
  "#dcshizhao1": "\u5E76\u65E0\u5939\u5E26\uFF0C\u9601\u4E0B\u591A\u5FC3\u4E86\u3002",
  "#dcshizhao2": "\u5C06\u519B\u591A\u8651\uFF0C\u987A\u5B89\u6709\u5FE4\u9006\u4E4B\u5FC3\uFF1F",
  "#mushun:die": "\u8FD9\uFF0C\u4F55\u6765\u7684\u5927\u98CE\uFF1F",
  "#dcfuning1": "\u4E3A\u56FD\u6548\u529B\uFF0C\u4E0D\u53EF\u901E\u4E00\u65F6\u4E4B\u6C14\u3002",
  "#dcfuning2": "\u8BF8\u5C06\u548C\u7766\uFF0C\u65B9\u4E3A\u56FD\u5BB6\u4E4B\u5E78\u3002",
  "#dcbingji1": "\u6743\u5176\u8F7B\u91CD\uFF0C\u800C\u540E\u65BD\u4EE4\u3002",
  "#dcbingji2": "\u7F6A\u800C\u540E\u8D66\uFF0C\u4EE5\u7ACB\u6069\u5A01\u3002",
  "#dc_zhaoy\u01CEn:die": "\u80CC\u4FE1\u98DF\u8A00\uFF0C\u5F53\u6709\u6B64\u52AB\u2026\u2026",
  "#dcruizhan1": "\u654C\u52BF\u6C79\u6C79\uFF0C\u5F53\u6025\u653B\u4EE5\u632B\u5176\u9510\u3002",
  "#dcruizhan2": "\u5A01\u613F\u9886\u9A91\u5175\u5343\u4EBA\uFF0C\u4EE5\u7834\u654C\u524D\u519B\u3002",
  "#dcshilie1": "\u8346\u5DDE\u4E03\u90E1\uFF0C\u4EA6\u6709\u6000\u4E49\u4E4B\u4EBA\uFF01",
  "#dcshilie2": "\u98DF\u7984\u534A\u751F\uFF0C\u5B89\u80FD\u5F03\u65E7\u4E3B\u800C\u53BB\uFF01",
  "#wangwei:die": "\u540E\u6709\u8FFD\u5175\uFF0C\u4E3B\u516C\u5148\u884C\uFF01",
  "#dcchongyi1": "\u73ED\u867D\u5351\u5FAE\uFF0C\u4EA6\u77E5\u4F55\u4E3A\u5927\u4E49\u3002",
  "#dcchongyi2": "\u5927\u4E49\u5F53\u5934\uFF0C\u4E14\u52A9\u541B\u4E00\u81C2\u4E4B\u529B\u3002",
  "#dc_huban:die": "\u884C\u4E49\u800C\u4EA1\uFF0C\u867D\u6B7B\u65E0\u61BE\u2026\u2026",
  "#dcxiaoxi1": "\u591C\u6DF1\u67AD\u557C\uFF0C\u4EA1\u547D\u593A\u88AD\uFF01",
  "#dcxiaoxi2": "\u4EE5\u591C\u4E3A\u5E55\uFF0C\u7EB5\u5175\u901E\u51F6\uFF01",
  "#xiongrao1": "\u52BF\u5982\u718A\u7F74\uFF0C\u5A01\u9707\u56DB\u6D77\uFF01",
  "#xiongrao2": "\u5578\u805A\u718A\u864E\uFF0C\u5154\u8D70\u72D0\u60CA\uFF01",
  "#niufu:die": "\u80E1\u513F\u5B89\u6562\u6740\u6211\uFF01",
  "#dunxi1": "\u770B\u9524\uFF01",
  "#dunxi2": "\u4E14\u5403\u6211\u4E00\u9524\uFF01",
  "#bianxi:die": "\u4EE5\u529B\u7834\u5DE7\uFF0C\u96BE\u6321\u5176\u950B\u2026\u2026",
  "#dcditing1": "\u5949\u547D\u67E5\u9A8C\uFF0C\u8FD8\u8BF7\u914D\u5408\u3002",
  "#dcditing2": "\u4E14\u5BB9\u6211\u67E5\u9A8C\u4E00\u4E8C\u3002",
  "#dcbihuo1": "\u8463\u5353\u4E71\u653F\uFF0C\u4EAC\u5E08\u4E0D\u53EF\u4E45\u7559\u3002",
  "#dcbihuo2": "\u6743\u81E3\u5F53\u671D\uFF0C\u4E0D\u5982\u65E9\u65E5\u8131\u8EAB\u3002",
  "#fengfang:die": "\u638C\u63A7\u6821\u4E8B\uFF0C\u4E3A\u4EBA\u6240\u5FCC\u2026\u2026",
  "#piaoping1": "\u5954\u6CE2\u56DB\u5904\uFF0C\u524D\u9014\u672A\u660E\u3002",
  "#piaoping2": "\u8F97\u8F6C\u5404\u5730\uFF0C\u529F\u4E1A\u96BE\u5BFB\u3002",
  "#tuoxian1": "\u4E00\u8D35\u4E00\u8D31\uFF0C\u5176\u60C5\u4E43\u89C1\u3002",
  "#tuoxian2": "\u4E00\u6B7B\u4E00\u751F\uFF0C\u4E43\u77E5\u4EA4\u60C5\u3002",
  "#zhuili1": "\u8FD1\u51B5\u8270\u96BE\uFF0C\u4F55\u4E0D\u5FE7\u6101\uFF1F",
  "#zhuili2": "\u5F62\u52BF\u5982\u6B64\uFF0C\u60F4\u60D5\u96BE\u5F53\u3002",
  "#qinyilu:die": "\u6211\u7ADF\u843D\u5F97\u5982\u6B64\u4E0B\u573A\u2026\u2026",
  "#choutao1": "\u5927\u6068\u6DF1\u4EC7\uFF0C\u6B64\u5251\u8BA8\u4E4B\uFF01",
  "#choutao2": "\u662F\u975E\u6069\u6028\uFF0C\u6B64\u5F79\u51B3\u4E4B\uFF01",
  "#xiangshu1": "\u5F97\u9053\u591A\u8944\uFF0C\u4E3A\u516C\u662F\u77BB\uFF01",
  "#xiangshu2": "\u613F\u4E3A\u4E2D\u539F\uFF0C\u6C38\u620D\u5317\u7586\uFF01",
  "#yanrou:die": "\u5BD2\u98CE\u6298\u620D\u77DB\uFF0C\u94C1\u8863\u88F9\u67AF\u9AA8\u2026\u2026",
  "#dczhanyi1": "\u4EE5\u5F79\u5174\u56FD\uFF0C\u6218\u610F\u78C5\u7934\uFF01",
  "#dczhanyi2": "\u6B64\u547D\u4E0D\u5DF2\uFF0C\u6B64\u6218\u4E0D\u4F11\uFF01",
  "#dc_zhuling:die": "\u543E\uFF0C\u9519\u4ED8\u66F9\u516C\u2026\u2026",
  "#yijiao1": "\u516C\u547C\u5F02\u6559\uFF0C\u601D\u6C49\u4E5F\u5DF2\u3002",
  "#yijiao2": "\u975E\u6211\u540C\u76DF\uFF0C\u5176\u5FC3\u5FC5\u5F02\u3002",
  "#qibie1": "\u5FFD\u95FB\u541B\u522B\uFF0C\u6CE3\u4E0B\u6CBE\u895F\u3002",
  "#qibie2": "\u76F8\u4E0E\u6CE3\u522B\uFF0C\u627F\u5176\u9057\u5FD7\u3002",
  "#licaiwei:die": "\u968F\u541B\u800C\u53BB\u2026\u2026",
  "#channi1": "\u6B64\u4EBA\u5FC3\u6000\u53F5\u6D4B\uFF0C\u5C06\u519B\u5F53\u62D4\u5251\u8BDB\u4E4B\uFF01",
  "#channi2": "\u8BF7\u592B\u541B\u542C\u59BE\u8EAB\u4E4B\u8A00\uFF0C\u52FF\u4E3A\u5C0F\u4EBA\u6240\u8BEF\uFF01",
  "#nifu1": "\u5F53\u4E3A\u8D24\u59BB\u5B9C\u5BA4\uFF0C\u83AB\u505A\u5992\u5987\u7978\u5BB6\u3002",
  "#nifu2": "\u5C06\u519B\u4E14\u5F80\u6C99\u573A\u9A70\u9A8B\uFF0C\u59BE\u8EAB\u81EA\u6709\u82DF\u5168\u4E4B\u6CD5\u3002",
  "#yanfuren:die": "\u59BE\u8EAB\u7EDD\u4E0D\u4F1A\u5BB3\u5C06\u519B\u5440\uFF01",
  "#xiongmang1": "\u529B\u902E\u5343\u519B\uFF0C\u552F\u6B66\u4E3A\u96C4\uFF01",
  "#xiongmang2": "\u83BD\u884C\u6C99\u573A\uFF0C\u4E71\u4E16\u79F0\u96C4\uFF01",
  "#haomeng:die": "\u66F9\u6027\uFF0C\u6C5D\u6B32\u53CD\u6211\u4E0D\u6210\uFF1F",
  "#heqia1": "\u548C\u6D3D\u4E0D\u57FA\uFF0C\u8D35\u8D31\u65E0\u53F8\u3002",
  "#heqia2": "\u6559\u5316\u5927\u884C\uFF0C\u5929\u4E0B\u548C\u6D3D\u3002",
  "#yinyi1": "\u91C7\u5C71\u996E\u6CB3\uFF0C\u6240\u4EE5\u517B\u6027\u3002",
  "#yinyi2": "\u9690\u4E8E\u9C7C\u6881\uFF0C\u7387\u5C14\u4F11\u7545\u3002",
  "#re_pangdegong:die": "\u7EC8\u65E0\u53EF\u907F\u3002",
  "#jieliang1": "\u4F0F\u5175\u8D77\uFF0C\u7CAE\u9053\u7EDD\uFF01",
  "#jieliang2": "\u7CAE\u8349\u6839\u672C\uFF0C\u622A\u4E4B\u7834\u654C\uFF01",
  "#quanjiu1": "\u5927\u654C\u5F53\u524D\uFF0C\u600E\u53EF\u677E\u61C8\u7545\u996E\uFF1F",
  "#quanjiu2": "\u4E4C\u5DE2\u91CD\u5730\uFF0C\u4E0D\u5B9C\u996E\u9152\u3002",
  "#hanmeng:die": "\u66F9\u64CD\u72E1\u8BC8\uFF0C\u9632\u4E0D\u80DC\u9632\u2026\u2026",
  "#fuyuan1": "\u8881\u95E8\u4E00\u4F53\uFF0C\u4F11\u621A\u4E0E\u5171\u3002",
  "#fuyuan2": "\u8881\u6C0F\u8363\u5149\uFF0C\u4FEF\u4EF0\u552F\u537F\u3002",
  "#zhongjie1": "\u4E49\u58EB\u6709\u5FE0\u8282\uFF0C\u53EF\u6740\u4E0D\u53EF\u91CF\uFF01",
  "#zhongjie2": "\u613F\u4EE5\u9AA8\u8840\u4E3A\u9972\uFF0C\u4E8B\u6C5D\u541B\u4E34\u5929\u4E0B\u3002",
  "#yongdi_xinping1": "\u8881\u95E8\u5F53\u5174\uFF0C\u5174\u5728\u660E\u516C\uFF01",
  "#yongdi_xinping2": "\u4E3B\u516C\u4E4B\u4F4D\uFF0C\u975E\u541B\u83AB\u5C5E\u3002",
  "#xinping:die": "\u8001\u81E3\uFF0C\u5C3D\u529B\u4E86\u2026\u2026",
  "#tianze1": "\u89C2\u5929\u5219\uFF0C\u4EE5\u65AD\u4EBA\u4E8B\u3002",
  "#tianze2": "\u4E7E\u5143\u7528\u4E5D\uFF0C\u4E43\u89C1\u5929\u5219\u3002",
  "#difa1": "\u5730\u8574\u5929\u6210\uFF0C\u5FAE\u5999\u7384\u901A\u3002",
  "#difa2": "\u89C2\u5730\u4E4B\u6CD5\uFF0C\u5409\u5728\u5176\u4E2D\u3002",
  "#zhangning:die": "\u5168\u6C14\u4E4B\u5730\uFF0C\u5F53\u846C\u5176\u6B62\u2026\u2026",
  "#chaofeng1": "\u9E3E\u51E4\u5F52\u5DE2\uFF0C\u767E\u9E1F\u9F50\u9E23\u3002",
  "#chaofeng2": "\u9E3E\u51E4\u4E4B\u54CD\uFF0C\u6240\u95FB\u7686\u671D\u3002",
  "#chuanshu1": "\u6B64\u672F\u4E0D\u4F20\u5B50\uFF0C\u72EC\u4F20\u4E8E\u8D24\u3002",
  "#chuanshu2": "\u5B9A\u503E\u4E4B\u672F\uFF0C\u8D24\u8005\u53EF\u4E60\u4E4B\u3002",
  "#tongyuan:die": "\u4E00\u95E8\u4E09\u6770\uFF0C\u65E0\u61BE\u77E3\uFF01",
  "#mffengshi_sp_mifangfushiren1": "\u950B\u8292\u4E4B\u9510\uFF0C\u52BF\u4E0D\u53EF\u6321\uFF01",
  "#mffengshi_sp_mifangfushiren2": "\u52BF\u987B\u7825\u783A\uFF0C\u5C31\u5176\u950B\u8292\u3002",
  "#sp_mifangfushiren:die": "\u6127\u5BF9\u5C06\u519B\u2026\u2026",
  "#gongxiu1": "\u798F\u7978\u4E0E\u5171\uFF0C\u4E1A\u5C71\u53EF\u79FB\u3002",
  "#gongxiu2": "\u4FEE\u884C\u9000\u667A\uFF0C\u9042\u4E4B\u9053\u4E5F\u3002",
  "#jinghe1": "\u5927\u54C9\u4E7E\u5143\uFF0C\u4E07\u7269\u8D44\u59CB\u3002",
  "#jinghe2": "\u65E0\u6781\u4E4B\u5916\uFF0C\u590D\u65E0\u65E0\u6781\u3002",
  "#re_nanhualaoxian:die": "\u9053\u4EA6\u6709\u7A77\u65F6\u2026\u2026",
  "#yise1": "\u660E\u4E3D\u7AEF\u5E84\uFF0C\u53CC\u77B3\u526A\u6C34\u3002",
  "#yise2": "\u59FF\u8272\u5929\u7136\uFF0C\u8C8C\u82E5\u6843\u674E\u3002",
  "#shunshi1": "\u987A\u5E94\u65F6\u8FD0\uFF0C\u5F97\u4FDD\u5B89\u5EB7\u3002",
  "#shunshi2": "\u968F\u9047\u800C\u5B89\uFF0C\u5BA0\u8FB1\u4E0D\u60CA\u3002",
  "#dufuren:die": "\u5F80\u4E8B\u4E91\u70DF\uFF0C\u53BB\u65E5\u82E6\u591A\u2026\u2026",
  "#xianwei1": "\u66F9\u5BB6\u513F\u90CE\uFF0C\u4F55\u60E7\u4E00\u6B7B\uFF01",
  "#xianwei2": "\u6B64\u5F79\u5F53\u6218\uFF0C\u6709\u6B7B\u65E0\u751F\uFF01",
  "#caoanmin:die": "\u4F2F\u7236\u5FEB\u8D70\uFF01",
  "#rehuoshui1": "\u8D70\u4E0D\u52A8\u4E86\u561B\uFF1F",
  "#rehuoshui2": "\u522B\u8D70\u4E86\uFF0C\u518D\u73A9\u4E00\u4F1A\u513F\u561B\u3002",
  "#reqingcheng1": "\u6211\u548C\u4F60\u4EEC\u771F\u662F\u6295\u7F18\u5450\u3002",
  "#reqingcheng2": "\u54FC\uFF0C\u773C\u775B\u90FD\u76F4\u4E86\u5440\u3002",
  "#koulve1": "\u5175\u5F3A\u9A6C\u58EE\uFF0C\u65F6\u51FA\u5BC7\u7565\u3002",
  "#koulve2": "\u9965\u5219\u5BC7\u7565\uFF0C\u9971\u5219\u5F03\u9980\u3002",
  "#qljsuiren1": "\u5C31\u4EA4\u7ED9\u4F60\u4E86\u3002",
  "#qljsuiren2": "\u6211\u7684\u8D22\u5BCC\uFF0C\u6536\u597D\uFF01",
  "#qiuliju:die": "\u4E4C\u4E38\u5371\u77E3\uFF01",
  "#redaoji1": "\u5178\u97E6\u52C7\u731B\uFF0C\u76D7\u621F\u53EF\u9664\u3002",
  "#redaoji2": "\u4F60\u7684\uFF0C\u5C31\u662F\u6211\u7684\u3002",
  "#fuzhong1": "\u8EAB\u8D1F\u91CD\u4EFB\uFF0C\u7EDD\u65E0\u61C8\u6020\u3002",
  "#fuzhong2": "\u52C7\u51A0\u5176\u519B\uFF0C\u8D1F\u91CD\u524D\u884C\u3002",
  "#re_hucheer:die": "\u597D\u5FEB\u7684\u6DAF\u89D2\u67AA\uFF01",
  "#xuezhao1": "\u5949\u65E8\u884C\u4E8B\uFF0C\u83AB\u6562\u4E0D\u4ECE\uFF1F",
  "#xuezhao2": "\u8863\u5E26\u5BC6\u8BCF\uFF0C\u5F53\u8BDB\u66F9\u516C\uFF01",
  "#re_dongcheng:die": "\u662F\u8C01\u8D70\u6F0F\u4E86\u98CE\u58F0\uFF1F",
  "#kangge1": "\u6177\u6168\u60B2\u6B4C\uFF0C\u4EE5\u6297\u51F6\u9006\u3002",
  "#kangge2": "\u5FE7\u60F6\u663C\u591C\uFF0C\u6297\u4E4B\u4EE5\u6B4C\u3002",
  "#jielie1": "\u8282\u70C8\u4E4B\u5987\uFF0C\u4ECE\u4E00\u800C\u7EC8\u4E5F\uFF01",
  "#jielie2": "\u6E05\u95F2\u8D1E\u9759\uFF0C\u5B88\u8282\u6574\u9F50\u3002",
  "#tangji:die": "\u7687\u5929\u5D29\u516E\u540E\u571F\u9893\u2026\u2026",
  "#dangzai1": "\u6B64\u5904\u6709\u6211\uFF0C\u4F11\u5F97\u653E\u8086\uFF01",
  "#dangzai2": "\u9000\u540E\uFF0C\u8BA9\u6211\u6765\uFF01",
  "#liangjue1": "\u884C\u519B\u8005\uFF0C\u5207\u4E0D\u53EF\u65E0\u7CAE\uFF01",
  "#liangjue2": "\u7CAE\u5C3D\u63F4\u7EDD\uFF0C\u987B\u53E6\u8C0B\u51FA\u8DEF\u3002",
  "#zhangheng:die": "\u519B\u7CAE\u532E\u4E4F\u2026\u2026",
  "#langmie1": "\u7FA4\u72FC\u56DB\u8D77\uFF0C\u706D\u5176\u4E00\u5A01\u4F17\u3002",
  "#langmie2": "\u8D2A\u72FC\u5F3A\u529B\uFF0C\u5BE1\u4E49\u800C\u8D8B\u5229\u3002",
  "#duanwei:die": "\u72FC\u4F34\u5176\u4FA7\uFF0C\u7EC8\u4E0D\u80DC\u9632\u2026\u2026",
  "#recuorui1": "\u632B\u5176\u9510\u6C14\uFF0C\u6298\u5176\u65CC\u65D7\u3002",
  "#recuorui2": "\u6467\u6298\u9510\u6C14\uFF0C\u672A\u6218\u5148\u8870\u3002",
  "#reliewei1": "\u90FD\u7ED9\u6211\u4EA4\u51FA\u6765\uFF01",
  "#reliewei2": "\u8FD8\u6709\u70B9\u7528\uFF0C\u6682\u4E14\u9976\u4F60\u4E00\u547D\uFF01",
  "#re_niujin:die": "\u8FD9\u9152\u6709\u6BD2\uFF01",
  "#mouni1": "\u53CD\u5236\u4E8E\u4EBA\uFF0C\u4E0D\u4EE5\u9119\u4E4E\uFF01",
  "#mouni2": "\u4E0E\u8BF8\u541B\u7EC8\u4E3A\u654C\uFF0C\u543E\u6B32\u5148\u624B\u3002",
  "#zongfan1": "\u4ECA\u5929\u4E0B\u672A\u5B9A\uFF0C\u6709\u80FD\u8005\u7686\u53EF\u8C0B\u4E4B\uFF01",
  "#zongfan2": "\u543E\u4EE5\u5343\u91CC\u4E4B\u4F17\uFF0C\u5F53\u56DB\u6218\u4E4B\u5730\uFF0C\u53EF\u53CD\u4E5F\uFF01",
  "#zhangmiao:die": "\u72EC\u6728\u7EC8\u96BE\u652F\u77E3\u2026\u2026",
  "#lulve1": "\u8D81\u706B\u6253\u52AB\uFF0C\u4E58\u5371\u63B3\u63A0\u3002",
  "#lulve2": "\u5929\u4E0B\u5927\u4E71\uFF0C\u63B3\u63A0\u4EE5\u81EA\u4FDD\u3002",
  "#lxzhuixi1": "\u5F97\u52BF\u8FFD\u51FB\uFF0C\u80DC\u671B\u5728\u63E1\uFF01",
  "#lxzhuixi2": "\u8BF8\u5C06\u5F97\u4EE4\uFF0C\u8FFD\u800C\u88AD\u4E4B\uFF01",
  "#liangxing:die": "\u590F\u4FAF\u6E0A\uFF0C\u4F60\u7ADF\u6562\uFF01",
  "#cslilu1": "\u4E71\u72F1\u6ECB\u4E30\uFF0C\u4EE5\u793C\u8D42\u4E4B\u3002",
  "#cslilu2": "\u5FAE\u8584\u4E4B\u793C\uFF0C\u804A\u8868\u656C\u610F\uFF01",
  "#csyizheng1": "\u7389\u6811\u76C8\u9636\uFF0C\u671B\u5B50\u6210\u9F99\uFF01",
  "#csyizheng2": "\u62E9\u5584\u8005\uFF0C\u7FCA\u8D5E\u5B63\u5174\u3002",
  "#caosong:die": "\u5B5F\u5FB7\uFF0C\u52FF\u5FD8\u6C5D\u7236\u4E4B\u4EC7\uFF01",
  "#zhaohuo_re_taoqian1": "\u8986\u5DE2\u4E4B\u4E0B\uFF0C\u5B89\u6709\u5B8C\u5375\u3002",
  "#zhaohuo_re_taoqian2": "\u56DB\u6218\u4E4B\u5730\uFF0C\u5175\u8FDE\u7978\u7ED3\u3002",
  "#yixiang_re_taoqian1": "\u963F\u7792\uFF01\u4F60\u53EF\u653B\u7684\u4E0B\u8FD9\u5F90\u5DDE\u57CE\uFF01",
  "#yixiang_re_taoqian2": "\u5F97\u9053\u591A\u52A9\uFF0C\u5931\u9053\u5BE1\u52A9\uFF01",
  "#yirang_re_taoqian1": "\u767E\u4E07\u9ECE\u5EB6\uFF0C\u5C3D\u5631\u660E\u516C\uFF01",
  "#yirang_re_taoqian2": "\u5F90\u5DDE\u4E4B\u4E3B\uFF0C\u820D\u541B\u5176\u8C01\uFF01",
  "#re_taoqian:die": "\u539F\u77E5\u4E07\u4E8B\u7A7A\uFF0C\u8C01\u89E3\u6258\u5DDE\u610F\uFF1F",
  "#yangzhong1": "\u5BA6\u7978\u6240\u8D77\uFF0C\u6C60\u9C7C\u6240\u7EC8\uFF01",
  "#yangzhong2": "\u7A83\u6743\u5229\u5DF1\uFF0C\u5F04\u7978\u6B83\u4F17\uFF01",
  "#huangkong1": "\u6EE1\u8179\u5FE0\u5FC3\uFF0C\u5982\u5C65\u8584\u51B0\uFF01",
  "#huangkong2": "\u54B1\u5BB6\u4E43\u7687\u5E1D\u4E4B\u6BCD\uFF0C\u80FD\u6709\u4EC0\u4E48\u574F\u5FC3\u601D\uFF1F",
  "#zhaozhong:die": "\u54B1\u5BB6\u5FE0\u5FC3\u53EF\u9274\u554A\uFF01\uFF01",
  "#hfjieying1": "\u79C9\u5FD7\u6301\u8282\uFF0C\u5E94\u65F6\u800C\u52A8\u3002",
  "#hfjieying2": "\u6388\u8282\u4E8E\u6C5D\uFF0C\u968F\u673A\u5E94\u53D8\uFF01",
  "#weipo1": "\u4E34\u6E0A\u52D2\u9A6C\uFF0C\u8FDB\u9000\u7EF4\u8C37\uFF01",
  "#weipo2": "\u524D\u72FC\u540E\u864E\uFF0C\u671D\u4E0D\u4FDD\u5915\uFF01",
  "#hanfu:die": "\u8881\u672C\u521D\uFF0C\u4F60\u4E3A\u4F55\u4E0D\u653E\u8FC7\u6211\uFF01",
  "#dcjiaoxia1": "\u6697\u5251\u533F\u8E2A\uFF0C\u73B0\u65F6\u5FC5\u6363\u9EC4\u9F99\u3002",
  "#dcjiaoxia2": "\u8896\u4E2D\u85CF\u5203\uFF0C\u6B32\u53D6\u8BF8\u541B\u4E4B\u5934\u3002",
  "#dchumei1": "\u5C14\u4E3A\u9774\u4E0B\u4E4B\u81E3\uFF0C\u5F53\u884C\u987A\u6211\u4E4B\u4E8B\u3002",
  "#dchumei2": "\u59BE\u8EAB\u4E00\u7B11\uFF0C\u53EF\u503E\u5C06\u519B\u4E4B\u57CE\u5426\uFF1F",
  "#dongxie:die": "\u8986\u5DE2\u4E4B\u4E0B\uFF0C\u65AD\u65E0\u5B8C\u5375\u4F59\u751F\u3002",
  "#minsi1": "\u80FD\u4E66\u4F1A\u8BB0\uFF0C\u5FC3\u601D\u7075\u5DE7\u3002",
  "#minsi2": "\u624D\u60C5\u517C\u5907\uFF0C\u9009\u5165\u6396\u5EAD\u3002",
  "#jijing1": "\u5409\u68A6\u8D50\u798F\uFF0C\u987A\u5E94\u5929\u547D\u3002",
  "#jijing2": "\u68A6\u4E4B\u6307\u5F15\uFF0C\u5FC5\u4E3A\u5409\u8FD0\u3002",
  "#zhuide1": "\u601D\u7F8E\u4EBA\uFF0C\u4E24\u60C5\u60A6\u3002",
  "#zhuide2": "\u82B1\u9999\u8776\u604B\uFF0C\u541B\u5FB7\u59BE\u6155\u3002",
  "#wangrong:die": "\u8C01\u80FD\u62A4\u59BE\u8EAB\u5E7C\u5B50\u2026\u2026",
  "#cixiao1": "\u543E\u513F\u5949\u5148\uFF0C\u5929\u4E0B\u65E0\u654C\uFF01",
  "#cixiao2": "\u7236\u6148\u5B50\u5B5D\uFF0C\u4E49\u7406\u4E3A\u5148\uFF01",
  "#xianshuai1": "\u4E5D\u5DDE\u9F50\u5591\uFF0C\u9996\u4E49\u77A9\u543E\uFF01",
  "#xianshuai2": "\u96C4\u5175\u4E00\u51FB\uFF0C\u5219\u5929\u4E0B\u5927\u767D\uFF01",
  "#ol_dingyuan:die": "\u4F60\u6211\u7236\u5B50\uFF0C\u6B64\u6069\u4ECA\u65E5\u65AD\uFF01",
  "#spweiwu1": "\u51C9\u5DDE\u5BF8\u571F\uFF0C\u4E0D\u53EF\u62F1\u624B\u8BA9\u4EBA\u3002",
  "#spweiwu2": "\u660E\u9075\u65E8\uFF0C\u6697\u5FE4\u610F\u3002",
  "#yujue1": "\u56FD\u5E93\u7A7A\u865A\uFF0C\u9B3B\u7235\u53EF\u89E3\u3002",
  "#yujue2": "\u5356\u5B98\u9B3B\u7235\uFF0C\u9163\u6B4C\u7545\u996E\u3002",
  "#tuxing1": "\u56FD\u4E4B\u5174\u4EA1\uFF0C\u4F11\u621A\u76F8\u5173\u3002",
  "#tuxing2": "\u5174\u4E1A\u5B89\u6C11\uFF0C\u5B8F\u56FE\u53EF\u7ED8\u3002",
  "#liuhong:die": "\u6743\u5229\u7684\u6ECB\u5473\uFF0C\u8BA9\u4EBA\u6C89\u6CA6\u2026\u2026",
  "#gongjian1": "\u5584\u653B\u8005\uFF0C\u654C\u4E0D\u77E5\u5176\u6240\u5B88\u3002",
  "#gongjian2": "\u56F4\u89E3\u81EA\u51FA\uFF0C\u52BF\u5FC5\u610F\u6563\u3002",
  "#kuimang1": "\u9EC4\u5DFE\u6D41\u5BC7\uFF0C\u4E0D\u8FC7\u5982\u6B64\u3002",
  "#kuimang2": "\u9EC4\u5DFE\u4F5C\u4E71\uFF0C\u5949\u65E8\u5E73\u53DB\uFF01",
  "#zhujun:die": "\u4E5E\u964D\u4E0D\u53D7\uFF0C\u613F\u4E00\u6218\uFF01",
  "#xinfu_langxi1": "\u88AD\u593A\u4E4B\u52BF\uFF0C\u5982\u72FC\u566C\u9AA8\u3002",
  "#xinfu_langxi2": "\u5F15\u543E\u81F3\u6B64\uFF0C\u600E\u80FD\u4E0D\u88AD\u63A0\u4E4B\uFF1F",
  "#xinfu_yisuan1": "\u543E\u4EA6\u80FD\u5584\u7B97\u8C0B\u5212\u3002",
  "#xinfu_yisuan2": "\u7B97\u8BA1\u4EBA\u5FC3\uFF0C\u6211\u4E5F\u53EF\u7565\u65BD\u4E00\u4E8C\u3002",
  "#lijue:die": "\u82E5\u65E0\u5185\u8BA7\uFF0C\u4E5F\u4E0D\u81F3\u5982\u6B64\u2026\u2026",
  "#xinfu_lveming1": "\u52AB\u547D\u63A0\u8D22\uFF0C\u6BEB\u4E0D\u8D39\u529B\u3002",
  "#xinfu_lveming2": "\u4EBA\u8D22\uFF0C\u7686\u63A0\u4E4B\uFF0C\u54C8\u54C8\uFF01",
  "#xinfu_tunjun1": "\u5F97\u5C01\u4FAF\u7235\uFF0C\u5C6F\u519B\u5F18\u519C\u3002",
  "#xinfu_tunjun2": "\u5C6F\u519B\u5F18\u519C\uFF0C\u517B\u7CBE\u84C4\u9510\u3002",
  "#zhangji:die": "\u54EA\uFF0C\u54EA\u91CC\u6765\u7684\u4E71\u7BAD\uFF1F",
  "#xinfu_xingluan1": "\u5927\u5174\u5175\u4E89\uFF0C\u957F\u5B89\u5F53\u4E71\u3002",
  "#xinfu_xingluan2": "\u52C7\u731B\u5174\u519B\uFF0C\u4E71\u4E16\u5F53\u7ACB\u3002",
  "#fanchou:die": "\u5509\uFF0C\u7A1A\u7136\u7591\u5FC3\uFF0C\u751A\u91CD\u2026\u2026",
  "#xinfu_tanbei1": "\u6B64\u673A\uFF0C\u6211\u600E\u4E48\u4F1A\u9519\u5931\u3002",
  "#xinfu_tanbei2": "\u4F60\u7684\u4E1C\u897F\uFF0C\u73B0\u5728\u662F\u6211\u7684\u4E86\uFF01",
  "#xinfu_sidao1": "\u8FDE\u53D1\u4F3A\u52A8\uFF0C\u987A\u624B\u53EF\u5F97\u3002",
  "#xinfu_sidao2": "\u4F3A\u673A\u800C\u52A8\uFF0C\u6B64\u5730\u53EF\u7A83\u3002",
  "#guosi:die": "\u4F0D\u4E60\uFF0C\u4F60\u2026\u2026",
  "#xinfu_tunan1": "\u6562\u95EE\u4E1E\u76F8\uFF0C\u4F55\u65F6\u6325\u5E08\u5357\u4E0B\uFF1F",
  "#xinfu_tunan2": "\u653B\u4F10\u4E4B\u9053\uFF0C\u4E00\u5FF5\u4E4B\u95F4\u3002",
  "#xinfu_bijing1": "\u62D2\u5434\u95ED\u5883\uFF0C\u81E3\u8A93\u4FDD\u6C38\u660C\uFF01",
  "#xinfu_bijing2": "\u4E00\u81E3\u65E0\u4E8C\u4E3B\uFF0C\u53EF\u6218\u4E0D\u53EF\u964D\uFF01",
  "#lvkai:die": "\u5B88\u8282\u4E0D\u6613\uFF0C\u543E\u613F\u820D\u8EAB\u4E3A\u8700\u2026\u2026",
  "#xinfu_zhenxing1": "\u4E1C\u5F81\u897F\u8BA8\uFF0C\u52DF\u519B\u767E\u91CC\u6311\u4E00\u3002",
  "#xinfu_zhenxing2": "\u4F17\u53E3\u94C4\u91D1\uFF0C\u79EF\u6BC1\u9500\u9AA8\u3002",
  "#xinfu_qianxin1": "\u5175\u56F0\u7EDD\u5730\uFF0C\u5C06\u81F3\u5982\u5F52\uFF01",
  "#xinfu_qianxin2": "\u4E34\u5371\u4E4B\u9645\uFF0C\u901F\u901F\u6765\u63F4\uFF01",
  "#zhanggong:die": "\u5927\u6F20\u5B64\u70DF\uFF0C\u5B64\u7ACB\u65E0\u63F4\u554A\u2026\u2026",
  "#xinfu_fuhai1": "\u8DE8\u6D77\u5357\u5F81\uFF0C\u6CE2\u6D9B\u8D77\u6D6E\u3002",
  "#xinfu_fuhai2": "\u5BA6\u6D77\u6C89\u6D6E\uFF0C\u751F\u6B7B\u96BE\u6599\uFF01",
  "#weiwenzhugezhi:die": "\u543E\u7686\u6D77\u5CB1\u6E05\u58EB\uFF0C\u5C82\u6599\u751F\u6B7B\u6613\u901D\u2026\u2026",
  "#zongkui1": "\u51C6\u5907\u597D\uFF0C\u542C\u5019\u5973\u738B\u7684\u5DEE\u9063\u4E86\u5417\uFF1F",
  "#zongkui2": "\u5951\u7EA6\u5DF2\u5B9A\uFF01",
  "#guju1": "\u6211\u80FD\u770B\u5230\uFF0C\u4F60\u7684\u7075\u9B42\u5728\u98A4\u6296\u3002",
  "#guju2": "\u4F60\u6B7B\u540E\uFF0C\u6211\u5C06\u8D85\u5EA6\u4F60\u7684\u4EA1\u9B42\u3002",
  "#baijia1": "\u4EE5\u90AA\u9A6C\u53F0\u7684\u540D\u4E49\uFF01",
  "#baijia2": "\u6211\u8981\u6467\u6BC1\u4F60\u7684\u4E00\u5207\uFF0C\u7136\u540E\u5EFA\u7ACB\u6211\u7684\u56FD\u5EA6\u3002",
  "#beimihu:die": "\u6211\u8FD8\u4F1A\u4ECE\u9EC4\u6CC9\u6BD4\u826F\u5742\u56DE\u6765\u7684\u2026\u2026",
  "#spwenji1": "\u8FD8\u671B\u5148\u751F\u6551\u6211\uFF01",
  "#spwenji2": "\u8A00\u51FA\u5B50\u53E3\uFF0C\u5165\u4E8E\u543E\u8033\uFF0C\u53EF\u4EE5\u8A00\u672A\uFF1F",
  "#sptunjiang1": "\u6C5F\u590F\u51B2\u8981\u4E4B\u5730\uFF0C\u5B69\u513F\u613F\u5F80\u5B88\u4E4B\u3002",
  "#sptunjiang2": "\u7687\u53D4\u52FF\u60CA\uFF0C\u543E\u4E0E\u5173\u5C06\u519B\u5DF2\u5230\u3002",
  "#sp_liuqi:die": "\u7236\u4EB2\uFF0C\u5B69\u513F\u6765\uFF0C\u89C1\u4F60\u4E86\u2026\u2026",
  "#xinfu_xingzhao1": "\u62FF\u4E9B\u4E0A\u597D\u7684\u6728\u6599\u6765\u3002",
  "#xinfu_xingzhao2": "\u7CBE\u6311\u7EC6\u9009\uFF0C\u65B9\u80FD\u6210\u767E\u5E74\u4E4B\u8BA1\u3002",
  "#xz_xunxun1": "\u8BA9\u6211\u5148\u63A2\u4ED6\u4E00\u63A2\u3002",
  "#xz_xunxun2": "\u8239\uFF0C\u4E5F\u4E0D\u662F\u4E00\u5929\u5C31\u80FD\u9020\u51FA\u6765\u7684\u3002",
  "#xf_tangzi:die": "\u5077\u5DE5\u51CF\u6599\uFF0C\u8981\u4E0D\u5F97\u554A\u2026\u2026",
  "#xinfu_dianhu1": "\u5C31\u7528\u4F60\uFF0C\u7ED9\u6211\u519B\u796D\u65D7\uFF01",
  "#xinfu_dianhu2": "\u9884\u5219\u7ACB\uFF0C\u4E0D\u9884\u5219\u5E9F\uFF01",
  "#xinfu_jianji1": "\u5BC6\u8BA1\u4EA4\u4E8E\u5C06\u519B\uFF0C\u53EF\u89E3\u71C3\u7709\u4E4B\u56F0\u3002",
  "#xinfu_jianji2": "\u9526\u4E0A\u6DFB\u82B1\uFF0C\u4E0D\u5982\u96EA\u4E2D\u9001\u70AD\u3002",
  "#xf_huangquan:die": "\u9B4F\u738B\u539A\u5F85\u4E8E\u6211\uFF0C\u964D\u9B4F\u53C8\u6709\u4F55\u9519\uFF1F",
  "#xinfu_lianpian1": "\u5FC3\u65E0\u65C1\u9A9B\uFF0C\u65AD\u800C\u6562\u884C\uFF01",
  "#xinfu_lianpian2": "\u9700\u6301\u7EED\u6295\u5165\uFF0C\u65B9\u6709\u56DE\u62A5\u3002",
  "#xf_sufei:die": "\u6050\u4E0D\u80FD\u518D\u4E0E\u5174\u9738\u5144\u2026\u2026\u5E76\u80A9\u594B\u6218\u4E86\u2026\u2026",
  "#pingjian1": "\u8BC6\u4EBA\u8BFB\u5FC3\uFF0C\u8BC4\u8350\u63A8\u8FBE\u3002",
  "#pingjian2": "\u6708\u65E6\u96C5\u8BC4\uFF0C\u8BD5\u8BBA\u5929\u4E0B\u3002",
  "#xushao:die": "\u5B88\u8282\u597D\u803B\uFF0C\u4E0D\u53EF\u9021\u5DE1\u2026\u2026",
  "#xpchijie1": "\u6B64\u6218\u4E0D\u5728\u6025\uFF0C\u8BF7\u4EF2\u8FBE\u660E\u4E86\u3002",
  "#xpchijie2": "\u6301\u8282\u963B\u6218\uFF0C\u5949\u5E1D\u8D50\u8BCF\u3002",
  "#yinju1": "\u636E\u7406\u76F4\u8C0F\uFF0C\u543E\u4EBA\u81E3\u672C\u5206\u3002",
  "#yinju2": "\u8FC1\u5F99\u4E4B\u8BA1\uFF0C\u5371\u6D89\u4E07\u6C11\u3002",
  "#xinpi:die": "\u5931\u6C11\u5FC3\uFF0C\u4E14\u65E0\u98DF\u2026\u2026",
  "#lslixun1": "\u5229\u6B32\u718F\u5FC3\uFF0C\u8D22\u6743\u4FDD\u547D\u3002",
  "#lslixun2": "\u5229\u76CA\u5F53\u524D\uFF0C\u5C82\u4E0D\u5FC3\u52A8\uFF1F",
  "#lskuizhu1": "\u4E0E\u541B\u540C\u8C0B\uFF0C\u8D60\u541B\u91D1\u73E0\u3002",
  "#lskuizhu2": "\u91D1\u73E0\u71A0\u71A0\uFF0C\u90FD\u5F52\u5C06\u519B\u4E86\u3002",
  "#lisu:die": "\u91D1\u94F6\u73E0\u5B9D\u518D\u591A\uFF0C\u4E5F\u96BE\u4E70\u547D\u554A\u2026\u2026",
  "#songshu1": "\u79F0\u9882\u8700\u6C49\uFF0C\u4EE5\u8868\u8BDA\u5FC3\u3002",
  "#songshu2": "\u5434\u8700\u4E24\u548C\uFF0C\u65B9\u53EF\u5B89\u7A33\u3002",
  "#sibian1": "\u5F18\u96C5\u4E4B\u7D20\uFF0C\u82F1\u79C0\u4E4B\u5FB7\u3002",
  "#sibian2": "\u624D\u85FB\u4FCA\u8302\uFF0C\u8FA8\u601D\u5982\u6D8C\u3002",
  "#zhangwen:die": "\u66A8\u8273\u8FC7\u9519\uFF0C\u5F3A\u7275\u543E\u7F6A\u2026\u2026",
  "#spjiedao1": "\u6211\u8FD9\u5927\u5200\uFF0C\u53EF\u662F\u4E0D\u770B\u60C5\u9762\u7684\u3002",
  "#spjiedao2": "\u622A\u5934\u5927\u5200\u7684\u5A01\u529B\uFF0C\u4F60\u6765\u5C1D\u5C1D\uFF1F",
  "#mangyachang:die": "\u9EC4\u9AA0\u9A6C\u4E5F\u8DD1\u4E0D\u5FEB\u4E86\u2026\u2026",
  "#biaozhao1": "\u5B59\u7B56\u5B9C\u52A0\u8D35\u5BA0\uFF0C\u987B\u53EC\u8FD8\u4EAC\u9091\uFF01",
  "#biaozhao2": "\u6B64\u4EBA\u6709\u7978\u60A3\u4E4B\u50CF\uFF0C\u671B\u4E1E\u76F8\u614E\u4E4B\u3002",
  "#yechou1": "\u4F1A\u6709\u4EBA\u66FF\u6211\u62A5\u4EC7\u7684\uFF01",
  "#yechou2": "\u6211\u7684\u95E8\u5BA2\uFF0C\u662F\u4E0D\u4F1A\u653E\u8FC7\u4F60\u7684\uFF01",
  "#xugong:die": "\u7EC8\u7A76\u2026\u2026\u8FD8\u662F\u88AB\u5176\u6240\u5BB3\u2026\u2026",
  "#yanjiao1": "\u6027\u77DC\u4E25\u6559\uFF0C\u660E\u4E8E\u6559\u8BAD\u3002",
  "#yanjiao2": "\u4F1A\u867D\u7AE5\u7A1A\uFF0C\u52E4\u89C1\u89C4\u8BF2\u3002",
  "#xingshen1": "\u5C45\u4E0A\u4E0D\u9A84\uFF0C\u5236\u8282\u8C28\u5EA6\u3002",
  "#xingshen2": "\u541B\u5B50\u4E4B\u884C\uFF0C\u7686\u79EF\u5C0F\u4EE5\u81F4\u9AD8\u5927\u3002",
  "#zhangchangpu:die": "\u6211\u8FD8\u662F\u5C0F\u770B\u4E86\uFF0C\u5B59\u6C0F\u7684\u4F0E\u4FE9\u2026\u2026",
  "#xiying1": "\u6B64\u756A\u82E5\u529F\u4E0D\u80FD\u6210\uFF0C\u6211\u519B\u6050\u96BE\u4EE5\u518D\u6218\u3002",
  "#xiying2": "\u901F\u88AD\u66F9\u8425\uFF0C\u4EE5\u89E3\u4E4C\u5DE2\u4E4B\u96BE\uFF01",
  "#gaolan:die": "\u90ED\u56FE\u5C0F\u8F88\u4E4B\u8BA1\u2026\u2026\u8BEF\u519B\u5450\uFF01",
  "#gangzhi1": "\u6B7B\u4FBF\u6B7B\uFF0C\u964D\uFF1F\u65AD\u4E0D\u80FD\u964D\uFF01",
  "#gangzhi2": "\u53EA\u6068\u7BAD\u652F\u592A\u5C11\uFF0C\u4E0D\u80FD\u5C04\u6740\u6C5D\u7B49\uFF01",
  "#beizhan1": "\u4ECA\u4F10\u66F9\u6C0F\uFF0C\u8B6C\u5982\u8986\u624B\u4E4B\u4E3E\u3002",
  "#beizhan2": "\u5341\uFF0C\u5219\u56F4\u4E4B\uFF1B\u4E94\uFF0C\u5219\u653B\u4E4B\uFF01",
  "#sp_shenpei:die": "\u543E\u541B\u5728\u5317\uFF0C\u4F46\u6C42\u9762\u5317\u800C\u4EA1\u2026\u2026",
  "#fenglve1": "\u6C5D\u80FD\u6BD4\u5F97\u4E0A\u6211\u5BB6\u4E3B\u516C\u5417\uFF1F",
  "#fenglve2": "\u5C06\u519B\u6709\u8BA9\u8D24\u4E4B\u540D\u800C\u8EAB\u5B89\u4E8E\u6CF0\u5C71\u4E5F\uFF0C\u5B9E\u4E43\u4E0A\u7B56\u3002",
  "#mouzhi1": "\u5B98\u6E21\u51B3\u6218\uFF0C\u8881\u516C\u5FC5\u80DC\u800C\u66F9\u6C0F\u5FC5\u8D25\u3002",
  "#mouzhi2": "\u543E\u65E2\u8F85\u4F50\u8881\u516C\uFF0C\u5B9A\u4E0D\u4F1A\u4F7F\u5176\u8986\u5DE2\u3002",
  "#xunchen:die": "\u543E\u6B32\u8D74\u6B7B\uFF0C\u65AD\u4E0D\u505A\u80CC\u4E3B\u4E4B\u4E8B\u2026\u2026",
  "#yuanlve1": "\u82E5\u4E0D\u5F15\u5175\u6551\u4E4C\u5DE2\uFF0C\u5219\u4E3B\u516C\u5371\u77E3\uFF01",
  "#yuanlve2": "\u6B64\u756A\u653B\u4E4B\u4E0D\u7834\uFF0C\u543E\u5C5E\u5C3D\u6210\u4FD8\u864F\u3002",
  "#sp_zhanghe:die": "\u8881\u516C\u4E0D\u542C\u543E\u4E4B\u8A00\uFF0C\u4E43\u81F3\u4ECA\u65E5\u2026\u2026",
  "#spshicai1": "\u4E3B\u516C\u4E0D\u542C\u543E\u4E4B\u8A00\uFF0C\u5B9E\u4E43\u969C\u76EE\u4E0D\u89C1\u6CF0\u5C71\u4E5F\uFF01",
  "#spshicai2": "\u9063\u8F7B\u9A91\u4EE5\u88AD\u8BB8\u90FD\uFF0C\u5927\u4E8B\u53EF\u6210\u3002",
  "#sp_xuyou:die": "\u6211\u519B\u4E4B\u6240\u4EE5\u8D25\uFF0C\u7686\u56E0\u5C14\u7B49\u6307\u6325\u4E0D\u5F53\uFF01",
  "#cangchu1": "\u654C\u88AD\uFF01\u901F\u5EA6\u6574\u519B\uFF0C\u575A\u5B88\u8425\u5BE8\uFF01",
  "#cangchu2": "\u8881\u516C\u6240\u6258\uFF0C\u743C\uFF0C\u5FC5\u5F53\u6B7B\u5B88\uFF01",
  "#sushou1": "\u543E\u519B\u4E4B\u6240\u5B88\uFF0C\u4E3A\u91CD\u4E2D\u4E4B\u91CD\uFF0C\u5C14\u7B49\u3001\u5207\u83AB\u61C8\u6020\uFF01",
  "#sushou2": "\u4ECA\u591C\uFF0C\u9700\u518D\u52A0\u5F3A\u5DE1\u903B\uFF0C\u4E0D\u8981\u51FA\u4E86\u5DEE\u6C60\u3002",
  "#liangying1": "\u654C\u88AD\uFF01\u901F\u5EA6\u6574\u519B\uFF0C\u575A\u5B88\u8425\u5BE8\uFF01",
  "#chunyuqiong:die": "\u5B50\u8FDC\u8001\u8D3C\uFF0C\u543E\u6B7B\u5F53\u8FFD\u6C5D\u4E4B\u9B42\uFF01",
  "#liehou1": "\u8BC6\u65F6\u52A1\u8005\u4E3A\u4FCA\u6770\u3002",
  "#liehou2": "\u5144\u5F1F\u9F50\u5FC3\uFF0C\u5176\u5229\u65AD\u91D1\uFF01",
  "#qigong1": "\u6253\u864E\u4EB2\u5144\u5F1F\uFF01",
  "#qigong2": "\u4E1E\u76F8\u6709\u4EE4\uFF0C\u5C14\u6562\u4E0D\u4ECE\uFF1F",
  "#lvkuanglvxiang:die": "\u6B64\u5904\u53EF\u662F\u65B0\u91CE\u2026\u2026",
  "#dcnuchen1": "\u89E6\u5173\u67D0\u4E4B\u9006\u9CDE\u8005\uFF0C\u6740\u65E0\u8D66\uFF01",
  "#dcnuchen2": "\u5929\u4E0B\u788C\u788C\u4E4B\u8F88\uFF0C\u5B89\u6562\u5C0F\u89D1\u5173\u67D0\uFF1F\uFF01",
  "#dczuojian1": "\u5173\u7FBD\u8005\uFF0C\u5218\u5907\u4E4B\u67AD\u5C06\uFF0C\u5B9C\u9664\u4E4B\u3002",
  "#dczuojian2": "\u4E3B\u516C\u867D\u975E\u8D75\u7B80\u5B50\uFF0C\u7136\u67D0\u53EF\u4E3A\u5468\u820D\u3002",
  "#longdan_tongyuan": "\u80FD\u8FDB\u80FD\u9000\uFF0C\u65B9\u663E\u540D\u5C06\u672C\u8272\u3002",
  "#ocongjian_tongyuan": "\u5BDF\u8A00\u7EB3\u8C0F\uFF0C\u5B89\u8EAB\u7ACB\u547D\u4E4B\u9053\u4E5F\u3002",
  "#chuanyun": "\u543E\u67AA\u6240\u81F3\uFF0C\u4EBA\u9A6C\u4FF1\u4EA1\uFF01",
  "#zhangu1": "\u5B64\u519B\u594B\u6218\uFF0C\u72EC\u7834\u4F17\u5C06\u3002",
  "#zhangu2": "\u96C4\u72EE\u640F\u5154\uFF0C\u4F55\u987B\u63F4\u4E4E\uFF1F",
  "#bmcanshi1": "\u662F\u4F60\uFF0C\u5728\u53EC\u5524\u6211\u5417\uFF1F",
  "#bmcanshi2": "\u8FD9\u7247\u571F\u5730\u7684\u4EBA\uFF0C\u771F\u662F\u592A\u6709\u8DA3\u4E86\u3002",
  "#starruijun1": "\u4E09\u519B\u593A\u9510\uFF0C\u52BF\u4E0D\u53EF\u6321\u3002",
  "#starruijun2": "\u58EB\u5982\u94A2\u950B\uFF0C\u53EF\u7834\u4E09\u5C5E\u4E4B\u7532\u3002",
  "#stargangyi1": "\u4E0D\u89C1\u72FC\u5C45\u80E5\uFF0C\u4F55\u59A8\u9A6C\u9769\u88F9\u5C38\u3002",
  "#stargangyi2": "\u65E2\u65E0\u529F\uFF0C\u4E0D\u53D7\u7984\u3002",
  "#star_sunjian:die": "\u8EAB\u6000\u5B9D\u5668\uFF0C\u5FC5\u53D7\u7FA4\u72FC\u89CA\u89CE\u2026\u2026",
  "#starjiaohao1": "\u8EAB\u867D\u4E3A\u78A7\u7389\uFF0C\u624B\u4E0D\u6020\u951F\u94FB\uFF01",
  "#starjiaohao2": "\u7AD9\u4F4F\uFF01\u4E14\u4E0E\u672C\u59D1\u5A18\u5206\u4E2A\u9AD8\u4E0B\uFF01",
  "#starsaying1": "\u5029\u5F71\u6620\u6C5F\u6C40\uFF0C\u5DFE\u5E3C\u72B9\u98D2\u723D\uFF01",
  "#starsaying2": "\u6211\u6709\u4E00\u88AD\u7EA2\u8896\uFF0C\u6B32\u63FE\u82F1\u96C4\u6CEA\uFF01",
  "#star_sunshangxiang:die": "\u79CB\u98CE\u51B7\uFF0C\u6C5F\u6C34\u5BD2\u2026\u2026"
};
const characterSort = {
  sp2_tianliang: ["duji"],
  sp2_tiantong: ["sp_taishici"],
  sp2_tianxiang: ["lvdai", "liuyao"],
  sp2_qisha: ["re_zhangliang"],
  sp2_whlw: ["lijue", "zhangji", "fanchou", "guosi", "duanwei", "liangxing", "zhangheng", "tangji", "niufu", "dongxie", "liqueguosi"],
  sp2_zltx: ["lvkai", "zhanggong", "weiwenzhugezhi", "beimihu"],
  sp2_longzhou: ["xf_tangzi", "xf_huangquan", "xf_sufei", "sp_liuqi"],
  sp2_zizouqi: ["mangyachang", "xugong", "zhangchangpu", "cuilie"],
  sp2_sbfm: ["lisu", "xinpi", "zhangwen"],
  sp2_guandu: ["sp_zhanghe", "xunchen", "sp_shenpei", "gaolan", "lvkuanglvxiang", "chunyuqiong", "sp_xuyou", "xinping", "hanmeng"],
  sp2_qihuan: ["zhaozhong", "re_hejin", "fengfang", "mushun"],
  sp2_binglin: ["re_niujin", "sp_mifangfushiren", "licaiwei", "dc_zhaoyan", "shiyi", "sunlang", "sunhuan", "dc_mengda", "dc_zhaoy\u01CEn", "wangwei", "liyixiejing"],
  sp2_danqi: ["dufuren", "qinyilu", "bianxi", "dc_huban", "dc_hujinding", "gu\u0101nning", "dc_jsp_guanyu"],
  sp2_fenghuo: ["re_nanhualaoxian", "tongyuan", "zhangning", "re_pangdegong"],
  sp2_huangjin: ["liuhong", "zhujun", "re_hansui", "xushao"],
  sp2_fadong: ["ol_dingyuan", "wangrong", "re_quyi", "hanfu"],
  sp2_xuzhou: ["caobao", "re_taoqian", "caosong", "zhangmiao", "qiuliju"],
  sp2_zhongyuan: ["re_hucheer", "re_zoushi", "caoanmin", "re_dongcheng"],
  sp2_xiaohu: ["haomeng", "yanfuren", "yanrou", "dc_zhuling"],
  sp2_qunxiong: ["dc_yanxiang", "chezhou", "hansong", "matie"],
  sp2_tianshu: ["star_zhangrang", "star_yuanshu", "star_dongzhuo", "star_yuanshao"],
  sp2_yuheng: ["star_caoren", "star_zhangchunhua", "star_jiangwan", "star_zhanghe"],
  sp2_kaiyang: ["star_sunjian", "star_taishici", "star_xiahouba"],
  sp2_yaoguang: ["star_sunshangxiang", "star_dingfeng", "star_wenchou", "star_yanliang"],
  sp2_tianxuan: ["star_xunyu", "star_fazheng", "star_zhangzhao", "star_zhangsong", "star_zhugejin"],
  sp2_waitforsort: ["caobuxing", "re_maliang", "dc_jikang"]
};
const characterSortTranslate = {
  sp2_tianliang: "\u661F\u706B\u71CE\u539F\xB7\u5929\u6881",
  sp2_tiantong: "\u661F\u706B\u71CE\u539F\xB7\u5929\u540C",
  sp2_tianxiang: "\u661F\u706B\u71CE\u539F\xB7\u5929\u76F8",
  sp2_qisha: "\u661F\u706B\u71CE\u539F\xB7\u4E03\u6740",
  sp2_longzhou: "\u6D3B\u52A8\u573A\xB7\u540C\u821F\u5171\u6D4E",
  sp2_guandu: "\u6D3B\u52A8\u573A\xB7\u5B98\u6E21\u4E4B\u6218",
  sp2_whlw: "\u5357\u5F81\u5317\u6218\xB7\u6587\u548C\u4E71\u6B66",
  sp2_zltx: "\u5357\u5F81\u5317\u6218\xB7\u9010\u9E7F\u5929\u4E0B",
  sp2_zizouqi: "\u5357\u5F81\u5317\u6218\xB7\u98DF\u7984\u5C3D\u5FE0",
  sp2_sbfm: "\u5357\u5F81\u5317\u6218\xB7\u4E0A\u5175\u4F10\u8C0B",
  sp2_qihuan: "\u5357\u5F81\u5317\u6218\xB7\u621A\u5BA6\u4E4B\u4E89",
  sp2_binglin: "\u5357\u5F81\u5317\u6218\xB7\u5175\u4E34\u57CE\u4E0B",
  sp2_fenghuo: "\u5357\u5F81\u5317\u6218\xB7\u70FD\u706B\u8FDE\u5929",
  sp2_danqi: "\u5357\u5F81\u5317\u6218\xB7\u5343\u91CC\u5355\u9A91",
  sp2_xiaohu: "\u6B66\u5C06\u5217\u4F20\xB7\u8653\u864E\u60B2\u6B4C",
  sp2_qunxiong: "\u6B66\u5C06\u5217\u4F20\xB7\u7FA4\u96C4\u4F3A\u52A8",
  sp2_zhongyuan: "\u6B66\u5C06\u5217\u4F20\xB7\u4E2D\u539F\u72FC\u70DF",
  sp2_huangjin: "\u6B66\u5C06\u5217\u4F20\xB7\u9EC4\u5DFE\u4E4B\u4E71",
  sp2_fadong: "\u6B66\u5C06\u5217\u4F20\xB7\u8BF8\u4FAF\u4F10\u8463",
  sp2_xuzhou: "\u6B66\u5C06\u5217\u4F20\xB7\u5F90\u5DDE\u98CE\u4E91",
  sp2_tianshu: "\u661F\u6CB3\u7480\u74A8\xB7\u5929\u67A2",
  sp2_yuheng: "\u661F\u6CB3\u7480\u74A8\xB7\u7389\u8861",
  sp2_kaiyang: "\u661F\u6CB3\u7480\u74A8\xB7\u5F00\u9633",
  sp2_yaoguang: "\u661F\u6CB3\u7480\u74A8\xB7\u7476\u5149",
  sp2_tianxuan: "\u661F\u6CB3\u7480\u74A8\xB7\u5929\u7487",
  sp2_waitforsort: "\u7B49\u5F85\u5206\u5305"
};
game.import("character", function() {
  return {
    name: "sp2",
    connect: true,
    character: { ...characters },
    characterSort: {
      sp2: characterSort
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
